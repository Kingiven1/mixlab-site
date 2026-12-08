import { asset } from '../lib/content';

// The official Mix Lab wordmark (cream, transparent) — one file, used everywhere.
// Replace /public/img/mix-lab-logo.png with updated artwork (same name) and
// every page updates. Wide mark: ~3.42:1.
export default function Logo({ height = 48, style }) {
  return (
    <img
      src={asset('/img/mix-lab-logo.png')}
      alt="The Mix Lab"
      width={Math.round(height * 3.42)}
      height={height}
      style={{ height, width: 'auto', display: 'block', ...style }}
    />
  );
}
