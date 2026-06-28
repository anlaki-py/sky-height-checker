import jsQR from 'jsqr';

function preprocess(imgData: ImageData, contrast: number, brightness: number): ImageData {
  const d = new Uint8ClampedArray(imgData.data);
  const f = (259 * (contrast + 255)) / (255 * (259 - contrast));
  for (let i = 0; i < d.length; i += 4) {
    let g = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    g = f * (g - 128) + 128 + brightness;
    g = Math.max(0, Math.min(255, g));
    d[i] = d[i + 1] = d[i + 2] = g;
  }
  return new ImageData(d, imgData.width, imgData.height);
}

function binarize(imgData: ImageData, thresh: number): ImageData {
  const d = new Uint8ClampedArray(imgData.data);
  for (let i = 0; i < d.length; i += 4) {
    const g = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
    const v = g > thresh ? 255 : 0;
    d[i] = d[i + 1] = d[i + 2] = v;
  }
  return new ImageData(d, imgData.width, imgData.height);
}

export function scanQR(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
): string | null {
  const scales = [0.5, 0.75, 1.0];

  for (const s of scales) {
    canvas.width = img.width * s;
    canvas.height = img.height * s;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const orig = ctx.getImageData(0, 0, canvas.width, canvas.height);

    // Fast passes — don't invert
    const fastPasses: ((d: ImageData) => ImageData)[] = [
      (d) => d,
      (d) => preprocess(d, 50, 0),
      (d) => binarize(d, 128),
      (d) => binarize(d, 100),
    ];

    for (const p of fastPasses) {
      const pd = p(orig);
      const code = jsQR(pd.data, pd.width, pd.height, {
        inversionAttempts: 'dontInvert',
      });
      if (code && code.data) return code.data;
    }

    // Slower fallback — try inversion, only at 1.0 scale
    if (s === 1.0) {
      const fallbackPasses: ((d: ImageData) => ImageData)[] = [
        (d) => preprocess(d, 80, -20),
        (d) => binarize(d, 150),
      ];
      for (const p of fallbackPasses) {
        const pd = p(orig);
        const code = jsQR(pd.data, pd.width, pd.height, {
          inversionAttempts: 'attemptBoth',
        });
        if (code && code.data) return code.data;
      }
    }
  }

  return null;
}
