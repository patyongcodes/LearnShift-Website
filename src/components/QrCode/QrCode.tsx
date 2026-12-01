import QRCode from 'qrcode';
import { useMemo } from 'react';

import { isPlaceholder } from '../../config/links';
import './QrCode.css';

type Props = {
  value: string;
  /** Accessible description, e.g. "QR code for the teacher web app". */
  label: string;
  /** Shown instead of a code while the link is still a placeholder. */
  pendingText: string;
  size?: number;
};

/**
 * QR code drawn as SVG rectangles (one per run of dark modules), so it stays
 * sharp at any size. Placeholder links never get a scannable code.
 */
export function QrCode({ value, label, pendingText, size = 168 }: Props) {
  const pending = isPlaceholder(value);
  const runs = useMemo(() => {
    if (pending) return null;
    const qr = QRCode.create(value, { errorCorrectionLevel: 'M' });
    const n = qr.modules.size;
    const out: [number, number, number][] = [];
    for (let y = 0; y < n; y++) {
      let x = 0;
      while (x < n) {
        if (!qr.modules.get(y, x)) {
          x++;
          continue;
        }
        const start = x;
        while (x < n && qr.modules.get(y, x)) x++;
        out.push([start, y, x - start]);
      }
    }
    return { n, out };
  }, [value, pending]);

  if (!runs) {
    return (
      <div className="qr qr--pending" style={{ width: size, height: size }}>
        <span>{pendingText}</span>
      </div>
    );
  }
  const q = 2; // quiet zone in modules
  return (
    <div className="qr" style={{ width: size, height: size }}>
      <svg viewBox={`${-q} ${-q} ${runs.n + q * 2} ${runs.n + q * 2}`} role="img" aria-label={label} shapeRendering="crispEdges">
        <rect x={-q} y={-q} width={runs.n + q * 2} height={runs.n + q * 2} fill="#ffffff" />
        {runs.out.map(([x, y, w]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={1} fill="#111318" />
        ))}
      </svg>
    </div>
  );
}
