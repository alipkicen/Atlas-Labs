import { useLoader } from '../hooks/useLoader.js';

export default function Loader() {
  const { pct, hide, removed } = useLoader();

  if (removed) return null;

  return (
    <div id="loader" className={hide ? 'hide' : ''}>
      <img src="/assets/logo.png" className="ld-mark" alt="Atlas logo" />
      <div className="ld-track">
        <div className="ld-fill" id="ldFill" style={{ width: pct + '%' }}></div>
        <div className="ld-glow" id="ldGlow" style={{ opacity: pct > 2 ? 1 : 0 }}></div>
      </div>
      <div className="ld-pct" id="ldPct">{pct}%</div>
    </div>
  );
}
