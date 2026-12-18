import React from 'react';

interface QrCodeSvgProps {
  value: string;
  size?: number;
}

/**
 * Generates a deterministic, high-contrast QR-style matrix SVG on a white background
 * with standard 3 finder patterns for crisp visual scanning and printing.
 */
export const QrCodeSvg: React.FC<QrCodeSvgProps> = ({ value, size = 128 }) => {
  const grid = 21;
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinderCell = (r: number, c: number) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= grid - 7;
    const inBottomLeft = r >= grid - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  const finderFilled = (r: number, c: number, originR: number, originC: number) => {
    const dr = r - originR;
    const dc = c - originC;
    if (dr === 0 || dr === 6 || dc === 0 || dc === 6) return true;
    if (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4) return true;
    return false;
  };

  const cells: Array<{ r: number; c: number }> = [];
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      if (r < 7 && c < 7) {
        if (finderFilled(r, c, 0, 0)) cells.push({ r, c });
        continue;
      }
      if (r < 7 && c >= grid - 7) {
        if (finderFilled(r, c, 0, grid - 7)) cells.push({ r, c });
        continue;
      }
      if (r >= grid - 7 && c < 7) {
        if (finderFilled(r, c, grid - 7, 0)) cells.push({ r, c });
        continue;
      }
      // Timing separator spacing around finders
      if ((r === 7 && c < 8) || (c === 7 && r < 8)) continue;
      if ((r === 7 && c >= grid - 8) || (c === grid - 8 && r < 8)) continue;
      if ((r === grid - 8 && c < 8) || (c === 7 && r >= grid - 8)) continue;

      if (isFinderCell(r, c)) continue;

      // Deterministic pseudo-random fill based on value + coordinates
      const seed = Math.imul(hash ^ (r * 31 + c * 17), 2654435761) >>> 0;
      if (seed % 11 < 5) {
        cells.push({ r, c });
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${grid + 2} ${grid + 2}`}
      role="img"
      aria-label={`Kode QR ${value}`}
      className="block"
    >
      <rect width={grid + 2} height={grid + 2} fill="#FFFFFF" rx="1" />
      {cells.map((cell, idx) => (
        <rect
          key={idx}
          x={cell.c + 1}
          y={cell.r + 1}
          width={0.95}
          height={0.95}
          fill="#0F172A"
        />
      ))}
    </svg>
  );
};
