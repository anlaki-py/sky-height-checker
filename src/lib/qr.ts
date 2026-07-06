function luminance(r: number, g: number, b: number): number {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function applyContrast(src: ImageData, dst: Uint8ClampedArray, contrast: number, brightness: number): ImageData {
  const f = (259 * (contrast + 255)) / (255 * (259 - contrast));
  for (let i = 0; i < dst.length; i += 4) {
    const g = f * (luminance(src.data[i], src.data[i + 1], src.data[i + 2]) - 128) + 128 + brightness;
    const clamped = Math.max(0, Math.min(255, g));
    dst[i] = dst[i + 1] = dst[i + 2] = clamped;
    dst[i + 3] = 255;
  }
  return new ImageData(dst as unknown as Uint8ClampedArray<ArrayBuffer>, src.width, src.height);
}

function binarize(src: ImageData, dst: Uint8ClampedArray, thresh: number): ImageData {
  for (let i = 0; i < dst.length; i += 4) {
    const v = luminance(src.data[i], src.data[i + 1], src.data[i + 2]) > thresh ? 255 : 0;
    dst[i] = dst[i + 1] = dst[i + 2] = v;
    dst[i + 3] = 255;
  }
  return new ImageData(dst as unknown as Uint8ClampedArray<ArrayBuffer>, src.width, src.height);
}

function newBufferLike(src: ImageData): Uint8ClampedArray {
  return new Uint8ClampedArray(src.data.length);
}

export async function scanQR(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
): Promise<string | null> {
  const { default: jsQR } = await import('jsqr');
  const scales = [0.5, 0.75, 1.0, 1.25, 1.5];

  for (const s of scales) {
    const w = Math.round(img.width * s);
    const h = Math.round(img.height * s);
    canvas.width = w;
    canvas.height = h;
    ctx.drawImage(img, 0, 0, w, h);
    const orig = ctx.getImageData(0, 0, w, h);

    const passes: ((d: ImageData) => ImageData)[] = [
      (d) => d,
      (d) => applyContrast(d, newBufferLike(d), 50, 0),
      (d) => binarize(d, newBufferLike(d), 128),
      (d) => binarize(d, newBufferLike(d), 100),
    ];

    for (const p of passes) {
      const pd = p(orig);
      const code = jsQR(pd.data, pd.width, pd.height, {
        inversionAttempts: 'dontInvert',
      });
      if (code?.data) return code.data;
    }

    if (s === 1.0) {
      const fallbackPasses: ((d: ImageData) => ImageData)[] = [
        (d) => applyContrast(d, newBufferLike(d), 80, -20),
        (d) => binarize(d, newBufferLike(d), 150),
      ];
      for (const p of fallbackPasses) {
        const pd = p(orig);
        const code = jsQR(pd.data, pd.width, pd.height, {
          inversionAttempts: 'attemptBoth',
        });
        if (code?.data) return code.data;
      }
    }
  }

  return null;
}
