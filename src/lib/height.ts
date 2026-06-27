import type { HeightResult } from '../types';

export function calculateStats(height: number, scale: number): { error: true } | HeightResult {
  const currentHeight = 7.6 - (8.3 * scale) - (3 * height);
  if (currentHeight < -1 || currentHeight > 15) return { error: true };
  const tallestHeight = 7.6 - (8.3 * scale) - (3 * -2.0);
  const shortestHeight = 7.6 - (8.3 * scale) - (3 * 2.0);
  return {
    current: currentHeight,
    tallest: tallestHeight,
    shortest: shortestHeight,
    scale,
    height_raw: height,
  };
}

export function decodeAndCalculate(rawData: string): { error: true } | HeightResult {
  try {
    const startMarker = 'ImJvZHki';
    const startIndex = rawData.indexOf(startMarker);
    if (startIndex !== -1) {
      let b64 = rawData.substring(startIndex).replace(/-/g, '+').replace(/_/g, '/');
      const pad = b64.length % 4;
      if (pad) b64 += '='.repeat(4 - pad);
      const txt = atob(b64);
      const hMatch = txt.match(/eigh/i);
      if (!hMatch) return { error: true };
      const hIdx = hMatch.index!;
      const hNum = txt.substring(hIdx).match(/(-?\d*\.?\d+|-?\d+\.?\d*)/);
      if (!hNum) return { error: true };
      const height = parseFloat(hNum[1]);
      const sMatch = txt.match(/scale/i);
      if (!sMatch) return { error: true };
      const sSub = txt.substring(sMatch.index! + sMatch[0].length);
      const nums = sSub.match(/(-?\d+\.?\d*(?:[eE][-+]?\d+)?)/g) || [];
      let scale: number | undefined;
      for (const c of nums) {
        const v = parseFloat(c);
        if (c.includes('.') || /[eE]/.test(c)) {
          scale = v;
          break;
        } else if (Math.abs(v) >= 1000) {
          scale = v / 1e9;
          break;
        }
      }
      if (scale === undefined) return { error: true };
      return calculateStats(height, scale);
    }

    // Method B: standard o= base64
    let b64 = rawData;
    const oIdx = b64.indexOf('o=');
    if (oIdx !== -1) b64 = b64.substring(oIdx + 2);
    b64 = b64.replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64.length % 4;
    if (pad) b64 += '='.repeat(4 - pad);
    let txt: string;
    try {
      txt = atob(b64);
    } catch {
      return { error: true };
    }

    let height: number | null = null;
    let scale: number | null = null;

    const sAnchor = txt.match(/["']s/i);
    if (sAnchor) {
      const ai = sAnchor.index!;
      const afterS = txt.substring(ai + sAnchor[0].length);
      const cands = afterS.match(/(-?\d+\.?\d*(?:[eE][-+]?\d+)?)/g) || [];
      for (const c of cands) {
        const v = parseFloat(c);
        if (c.includes('.') || /[eE]/.test(c)) {
          scale = v;
          break;
        } else if (Math.abs(v) >= 1000) {
          scale = v / 1e9;
          break;
        }
      }
      const beforeS = txt.substring(0, ai);
      const floats = [...beforeS.matchAll(/(-?\d+\.\d+(?:[eE][-+]?\d+)?)/g)];
      if (floats.length) {
        height = parseFloat(floats[floats.length - 1][1]);
      } else {
        const anys = [...beforeS.matchAll(/(-?\d+(?:\.\d+)?)/g)];
        if (anys.length) height = parseFloat(anys[anys.length - 1][1]);
      }
    }

    if (scale === null) {
      const sk = txt.match(/["']?s["']?\s*:/i);
      if (sk) {
        const sub = txt.substring(sk.index! + sk[0].length);
        const m = sub.match(/[^\d-]*(-?\d+\.?\d*(?:[eE][-+]?\d+)?)/);
        if (m) {
          const v = parseFloat(m[1]);
          scale = Math.abs(v) >= 1000 ? v / 1e9 : v;
        }
      }
    }
    if (height === null) {
      const hk = txt.match(/["']?h["']?\s*:/i);
      if (hk) {
        const sub = txt.substring(hk.index! + hk[0].length);
        const m = sub.match(/[^\d-]*(-?\d+\.?\d*(?:[eE][-+]?\d+)?)/);
        if (m) height = parseFloat(m[1]);
      } else {
        const sm = txt.match(/^(-?\d+\.?\d*(?:[eE][-+]?\d+)?)/);
        if (sm) height = parseFloat(sm[1]);
      }
    }

    if (height !== null && scale !== null) return calculateStats(height, scale);
    if (height !== null || scale !== null) return { error: true };
    return { error: true };
  } catch {
    return { error: true };
  }
}