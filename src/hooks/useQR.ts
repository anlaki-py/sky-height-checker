import { useRef, useCallback, useState } from 'react';
import { scanQR } from '../lib/qr';
import { decodeAndCalculate } from '../lib/height';
import type { HeightData } from '../types';

interface UseQRReturn {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  result: HeightData | null;
  error: string | null;
  loading: boolean;
  processFile: (file: File) => void;
  processURL: (url: string) => void;
}

export function useQR(): UseQRReturn {
  const [result, setResult] = useState<HeightData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const processFile = useCallback(async (file: File) => {
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const signal = ctrl.signal;

    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file.');
      return;
    }
    const maxSize = 20 * 1024 * 1024;
    if (file.size > maxSize) {
      setError('Image is too large. Maximum size is 20 MB.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      if (signal.aborted) return;
      const img = new Image();
      img.onload = async () => {
        if (signal.aborted) return;
        const canvas = canvasRef.current;
        if (!canvas) { setLoading(false); return; }
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) { setLoading(false); return; }
        const data = await scanQR(canvas, ctx, img);
        if (data) {
          const res = decodeAndCalculate(data);
          if (res.success) {
            setResult(res.data);
          } else {
            setError(res.error);
          }
        } else {
          setError("No QR code found in image. Make sure it's the Outfit QR (not friend invite).");
        }
        setLoading(false);
      };
      img.onerror = () => {
        if (signal.aborted) return;
        setError('Failed to load image.');
        setLoading(false);
      };
      if (e.target?.result) {
        img.src = e.target.result as string;
      }
    };
    reader.onerror = () => {
      if (signal.aborted) return;
      setError('Failed to read file.');
      setLoading(false);
    };
    reader.readAsDataURL(file);
  }, []);

  const processURL = useCallback((raw: string) => {
    const input = raw.trim();
    if (!input) {
      setError('Input is empty.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);

    const res = decodeAndCalculate(input);
    if (res.success) {
      setResult(res.data);
    } else {
      setError(res.error);
    }
    setLoading(false);
  }, []);

  return { canvasRef, result, error, loading, processFile, processURL };
}
