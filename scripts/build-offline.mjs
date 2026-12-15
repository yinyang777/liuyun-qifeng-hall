import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const publicImagesDir = path.join(projectRoot, 'public', 'images');
const tmpOutDir = path.join(projectRoot, '.offline-build-tmp');
const outputHtmlPath = path.resolve(
  projectRoot,
  '..',
  '琉韵齐风-双语云端展厅（离线双击版）.html',
);

const MAX_EDGE = 1500;
const JPEG_QUALITY = 82;

function compressImageToDataUri(filePath) {
  const psScript = `
param([string]$InputPath, [int]$MaxEdge, [long]$Quality)
Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile($InputPath)
try {
  $w = $img.Width
  $h = $img.Height
  $scale = 1.0
  if ($w -gt $MaxEdge -or $h -gt $MaxEdge) {
    if ($w -ge $h) {
      $scale = $MaxEdge / [double]$w
    } else {
      $scale = $MaxEdge / [double]$h
    }
  }
  $nw = [Math]::Max(1, [int][Math]::Round($w * $scale))
  $nh = [Math]::Max(1, [int][Math]::Round($h * $scale))

  $bmp = New-Object System.Drawing.Bitmap($nw, $nh, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
  try {
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    try {
      $g.Clear([System.Drawing.Color]::FromArgb(18, 32, 39))
      $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
      $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
      $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
      $g.DrawImage($img, 0, 0, $nw, $nh)
    } finally {
      $g.Dispose()
    }

    $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' } | Select-Object -First 1
    $encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, $Quality)

    $ms = New-Object System.IO.MemoryStream
    try {
      $bmp.Save($ms, $jpegCodec, $encParams)
      $bytes = $ms.ToArray()
      $b64 = [Convert]::ToBase64String($bytes)
      Write-Output "$w|$h|$nw|$nh|$($bytes.Length)|$b64"
    } finally {
      $ms.Dispose()
      $encParams.Dispose()
    }
  } finally {
    $bmp.Dispose()
  }
} finally {
  $img.Dispose()
}
`;

  const tmpPsPath = path.join(tmpOutDir, '_compress.ps1');
  fs.writeFileSync(tmpPsPath, psScript, 'utf8');

  const raw = execFileSync(
    'powershell',
    [
      '-NoProfile',
      '-ExecutionPolicy',
      'Bypass',
      '-File',
      tmpPsPath,
      '-InputPath',
      filePath,
      '-MaxEdge',
      String(MAX_EDGE),
      '-Quality',
      String(JPEG_QUALITY),
    ],
    { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 },
  ).trim();

  const parts = raw.split('|');
  if (parts.length < 6) {
    throw new Error(`Image compression output malformed for ${filePath}`);
  }
  const [origW, origH, newW, newH, byteLen, b64] = parts;
  return {
    origW: Number(origW),
    origH: Number(origH),
    newW: Number(newW),
    newH: Number(newH),
    byteLen: Number(byteLen),
    dataUri: `data:image/jpeg;base64,${b64}`,
  };
}

function escapeInlineScript(jsCode) {
  return jsCode.replace(/<\/script/gi, '<\\/script');
}

function escapeInlineStyle(cssCode) {
  return cssCode.replace(/<\/style/gi, '<\\/style');
}

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function main() {
  console.log('[build-offline] 1/4 Building classic IIFE JS + CSS bundle with Vite...');
  fs.rmSync(tmpOutDir, { recursive: true, force: true });
  fs.mkdirSync(tmpOutDir, { recursive: true });

  try {
    await build({
      root: projectRoot,
      configFile: false,
      publicDir: false,
      plugins: [react(), tailwindcss()],
      define: {
        'process.env.NODE_ENV': JSON.stringify('production'),
      },
      build: {
        outDir: tmpOutDir,
        emptyOutDir: true,
        sourcemap: false,
        cssCodeSplit: false,
        assetsInlineLimit: 100 * 1024 * 1024,
        minify: 'esbuild',
        lib: {
          entry: path.join(projectRoot, 'src', 'main.tsx'),
          name: 'LiuyunQifengOfflineApp',
          formats: ['iife'],
          fileName: () => 'bundle.iife.js',
        },
        rollupOptions: {
          output: {
            inlineDynamicImports: true,
            assetFileNames: (assetInfo) => {
              if (assetInfo.name && assetInfo.name.endsWith('.css')) {
                return 'bundle.css';
              }
              return 'asset-[name][extname]';
            },
          },
        },
      },
      logLevel: 'warn',
    });

    const jsPath = path.join(tmpOutDir, 'bundle.iife.js');
    const cssPath = path.join(tmpOutDir, 'bundle.css');
    if (!fs.existsSync(jsPath) || !fs.existsSync(cssPath)) {
      throw new Error('Expected bundle.iife.js and bundle.css were not produced.');
    }

    let jsCode = fs.readFileSync(jsPath, 'utf8');
    let cssCode = fs.readFileSync(cssPath, 'utf8');

    console.log(
      `[build-offline] Bundle sizes -> JS: ${formatKB(Buffer.byteLength(jsCode))}, CSS: ${formatKB(Buffer.byteLength(cssCode))}`,
    );

    console.log(
      `[build-offline] 2/4 Compressing public/images/* (maxEdge=${MAX_EDGE}px, JPEG q=${JPEG_QUALITY})...`,
    );
    const imageFiles = fs
      .readdirSync(publicImagesDir)
      .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
      .sort();

    let totalOrigBytes = 0;
    let totalCompressedBytes = 0;

    for (const fileName of imageFiles) {
      const fullPath = path.join(publicImagesDir, fileName);
      const origBytes = fs.statSync(fullPath).size;
      totalOrigBytes += origBytes;

      const res = compressImageToDataUri(fullPath);
      totalCompressedBytes += res.byteLen;

      const relRef = `./images/${fileName}`;
      const escapedRef = relRef.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const refRegex = new RegExp(escapedRef, 'g');

      const jsMatches = (jsCode.match(refRegex) || []).length;
      const cssMatches = (cssCode.match(refRegex) || []).length;

      jsCode = jsCode.replace(refRegex, () => res.dataUri);
      cssCode = cssCode.replace(refRegex, () => res.dataUri);

      console.log(
        `  - ${fileName}: ${res.origW}x${res.origH} (${formatKB(origBytes)}) -> ${res.newW}x${res.newH} (${formatKB(res.byteLen)}) [replaced ${jsMatches + cssMatches} refs]`,
      );
    }

    console.log(
      `[build-offline] Images total: ${formatKB(totalOrigBytes)} -> ${formatKB(totalCompressedBytes)} raw JPEG`,
    );

    console.log('[build-offline] 3/4 Assembling self-contained single HTML...');
    const indexTemplate = fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8');

    // 移除 Vite 开发/模块入口脚本，插入内联样式与普通 classic IIFE 脚本
    let finalHtml = indexTemplate.replace(
      /<script\s+type="module"\s+src="\/src\/main\.tsx"\s*><\/script>/i,
      '',
    );

    finalHtml = finalHtml.replace(
      /<\/head>/i,
      () => `    <style>\n${escapeInlineStyle(cssCode)}\n    </style>\n  </head>`,
    );

    finalHtml = finalHtml.replace(
      /<\/body>/i,
      () => `    <script>\n${escapeInlineScript(jsCode)}\n    </script>\n  </body>`,
    );

    fs.writeFileSync(outputHtmlPath, finalHtml, 'utf8');

    console.log('[build-offline] 4/4 Running self-containment & safety checks...');
    const finalBytes = fs.statSync(outputHtmlPath).size;
    const checks = {
      hasModuleScript: /<script[^>]*type\s*=\s*["']module["']/i.test(finalHtml),
      hasRemainingImagePath: /\.\/images\//.test(finalHtml),
      hasForbiddenCdn: /(fonts\.googleapis\.com|fonts\.gstatic\.com|unpkg\.com|jsdelivr\.net|cdnjs\.cloudflare\.com|unsplash\.com)/i.test(
        finalHtml,
      ),
      hasInlineDataImages: (finalHtml.match(/data:image\/jpeg;base64,/g) || []).length,
    };

    if (checks.hasModuleScript) {
      throw new Error('Safety check failed: <script type="module"> found in offline HTML!');
    }
    if (checks.hasRemainingImagePath) {
      throw new Error('Safety check failed: Unreplaced ./images/ reference found in offline HTML!');
    }
    if (checks.hasForbiddenCdn) {
      throw new Error('Safety check failed: Forbidden external CDN domain found in offline HTML!');
    }

    console.log(`[build-offline] SUCCESS!`);
    console.log(`  Output : ${outputHtmlPath}`);
    console.log(`  Size   : ${(finalBytes / (1024 * 1024)).toFixed(2)} MB (${finalBytes} bytes)`);
    console.log(`  Images : ${checks.hasInlineDataImages} inline base64 image occurrences`);
  } finally {
    fs.rmSync(tmpOutDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error('[build-offline] FAILED:', err);
  process.exit(1);
});
