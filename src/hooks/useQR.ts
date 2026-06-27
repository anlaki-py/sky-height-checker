import { useRef, useCallback, useState } from 'react';
import { scanQR } from '../lib/qr';
import { decodeAndCalculate } from '../lib/height';
import type { HeightResult } from '../types';

interface UseQRReturn {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  result: HeightResult | null;
  error: string | null;
  loading: boolean;
  processFile: (file: File) => void;
  processURL: (url: string) => void;
  clearResult: () => void;
}

export function useQR(): UseQRReturn {
  const [result, setResult] = useState<HeightResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const processFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;
        const data = scanQR(canvas, ctx, img);
        if (data) {
          const res = decodeAndCalculate(data);
          if ('error' in res) {
            setError('Could not decode. Make sure the QR code is an Outfit QR (not friend invite).');
          } else {
            setResult(res);
          }
        } else {
          setError("No QR code found in image. Make sure it's the Outfit QR (not friend invite).");
        }
        setLoading(false);
      };
      img.onerror = () => {
        setError('Failed to load image.');
        setLoading(false);
      };
      if (e.target?.result) {
        img.src = e.target.result as string;
      }
    };
    reader.onerror = () => {
      setError('Failed to read file.');
      setLoading(false);
    };
    reader.readAsDataURL(file);
  }, []);

  const processURL = useCallback((raw: string) => {
    if (!raw.trim()) {
      setError('Input is empty.');
      return;
    }
    const res = decodeAndCalculate(raw.trim());
    if ('error' in res) {
      setError('Could not decode. Make sure you pasted the full sky.thatg.co/o= link or a valid QR image.');
    } else {
      setResult(res);
      setError(null);
    }
  }, []);

  const clearResult = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { canvasRef, result, error, loading, processFile, processURL, clearResult };
}