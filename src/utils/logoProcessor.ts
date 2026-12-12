import { useEffect, useState } from 'react';

export const HEADER_LOGO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/Nutmeg_Aerial_Media_Dark_Background_e9bf8a2b.jpg`;

let cachedTransparentUrl: string | null = null;
let cachedPromise: Promise<string> | null = null;

/**
 * Loads the user's black-background logo JPG, removes the pure-black background
 * with smooth edge feathering, trims excessive outer black margin, and caches a
 * crisp transparent PNG data URL for seamless placement in headers, decals, and cards.
 */
export function getTransparentHeaderLogo(): Promise<string> {
  if (cachedTransparentUrl) return Promise.resolve(cachedTransparentUrl);
  if (cachedPromise) return cachedPromise;

  cachedPromise = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(HEADER_LOGO_SRC);
          return;
        }
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        let minX = w;
        let minY = h;
        let maxX = 0;
        let maxY = 0;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = (y * w + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const maxChan = Math.max(r, g, b);

            if (maxChan <= 14) {
              data[idx + 3] = 0;
            } else if (maxChan < 42) {
              const alpha = Math.round(((maxChan - 14) / 28) * 255);
              data[idx + 3] = alpha;
            }

            if (data[idx + 3] > 20) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);

        if (maxX > minX && maxY > minY) {
          const pad = Math.round(Math.min(w, h) * 0.02);
          const cropX = Math.max(0, minX - pad);
          const cropY = Math.max(0, minY - pad);
          const cropW = Math.min(w - cropX, maxX - minX + pad * 2);
          const cropH = Math.min(h - cropY, maxY - minY + pad * 2);

          const outCanvas = document.createElement('canvas');
          outCanvas.width = cropW;
          outCanvas.height = cropH;
          const outCtx = outCanvas.getContext('2d');
          if (outCtx) {
            outCtx.drawImage(canvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
            cachedTransparentUrl = outCanvas.toDataURL('image/png');
            resolve(cachedTransparentUrl);
            return;
          }
        }

        cachedTransparentUrl = canvas.toDataURL('image/png');
        resolve(cachedTransparentUrl);
      } catch {
        resolve(HEADER_LOGO_SRC);
      }
    };
    img.onerror = () => resolve(HEADER_LOGO_SRC);
    img.src = HEADER_LOGO_SRC;
  });

  return cachedPromise;
}

export function useTransparentHeaderLogo(): string {
  const [src, setSrc] = useState<string>(cachedTransparentUrl || HEADER_LOGO_SRC);

  useEffect(() => {
    let mounted = true;
    getTransparentHeaderLogo().then((url) => {
      if (mounted) setSrc(url);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return src;
}
