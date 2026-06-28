import type { HeightResult } from '../types';

function compute(v: number, s: number): number {
  return 7.6 - 8.3 * s - 3 * v;
}

function isValidHeight(h: number): boolean {
  return h >= -1 && h <= 15;
}

export function decodeAndCalculate(rawData: string): HeightResult {
  try {
    const startMarker = 'ImJvZHki';
    const startIndex = rawData.indexOf(startMarker);
    if (startIndex !== -1) {
      let b64 = rawData.substring(startIndex).replace(/-/g, '+').replace(/_/g, '/');
      const pad = b64.length % 4;
      if (pad) b64 += '='.repeat(4 - pad);
      const txt = atob(b64);
      const hMatch = txt.match(/eigh/i);
      if (!hMatch) return { success: false, error: 'Could not parse height from QR data.' };
      const hIdx = hMatch.index!;
      const hNum = txt.substring(hIdx).match(/(-?\d*\.?\d+|-?\d+\.?\d*)/);
      if (!hNum) return { success: false, error: 'Could not extract height value.' };
      const height = parseFloat(hNum[1]);
      const sMatch = txt.match(/scale/i);
      if (!sMatch) return { success: false, error: 'Could not find scale in QR data.' };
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
      if (scale === undefined) return { success: false, error: 'Could not parse scale from QR data.' };
      return computeAndPackage(height, scale);
    }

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
      return { success: false, error: 'Invalid base64 encoding in QR data.' };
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

    if (height !== null && scale !== null) return computeAndPackage(height, scale);
    return {
      success: false,
      error: height !== null || scale !== null
        ? 'Incomplete QR data: found height or scale but not both.'
        : 'Could not decode QR data: no recognizable height or scale values.',
    };
  } catch {
    return { success: false, error: 'Unexpected error while decoding QR data.' };
  }
}

function computeAndPackage(height: number, scale: number): HeightResult {
  const current = compute(height, scale);
  if (!isValidHeight(current)) {
    return {
      success: false,
      error: `Height ${current.toFixed(2)} is outside the valid range (−1 to 15). Make sure this is an Outfit QR code.`,
    };
  }
  return { success: true, data: { scale, height_raw: height } };
}
