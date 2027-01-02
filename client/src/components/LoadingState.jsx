const STYLES = `
@keyframes sl-lift {
  0%, 100% { transform: translateY(0) rotate(-6deg); }
  50% { transform: translateY(-10px) rotate(6deg); }
}
@keyframes sl-bar {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(250%); }
}
@keyframes sl-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
.sl-loading { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; padding:32px 16px; text-align:center; }
.sl-loading svg { animation: sl-lift 1.1s ease-in-out infinite; }
.sl-loading-text { color: var(--color-on-surface-variant, #94A3B8); font-size: 14px; }
.sl-loading-bar { width:160px; height:4px; border-radius:999px; background:#262B35; overflow:hidden; }
.sl-loading-bar > span { display:block; width:40%; height:100%; border-radius:999px; background:#D4F828; animation: sl-bar 1.2s ease-in-out infinite; }
.sl-skeleton { border-radius:6px; background: linear-gradient(90deg, #1B2029 25%, #262B35 37%, #1B2029 63%); background-size: 400% 100%; animation: sl-shimmer 1.4s ease infinite; }
@media (prefers-reduced-motion: reduce) {
  .sl-loading svg, .sl-loading-bar > span, .sl-skeleton { animation: none; }
}
`;

function Dumbbell() {
  return (
    <svg width="56" height="56" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M9 7H6C4.89543 7 4 7.89543 4 9V13.5C4 14.3284 3.32843 15 2.5 15H2V17H2.5C3.32843 17 4 17.6716 4 18.5V23C4 24.1046 4.89543 25 6 25H9" stroke="#D4F828" strokeWidth="2.75" strokeLinecap="round" />
      <path d="M23 7H26C27.1046 7 28 7.89543 28 9V13.5C28 14.3284 28.6716 15 29.5 15H30V17H29.5C28.6716 17 28 17.6716 28 18.5V23C28 24.1046 27.1046 25 26 25H23" stroke="#D4F828" strokeWidth="2.75" strokeLinecap="round" />
      <path d="M10 16H22" stroke="#D4F828" strokeWidth="2.75" strokeLinecap="round" />
      <rect x="10" y="11" width="3" height="10" rx="1" fill="#D4F828" />
      <rect x="19" y="11" width="3" height="10" rx="1" fill="#D4F828" />
    </svg>
  );
}

// טעינה עם משקולת מונפשת
export default function LoadingState({ text = "טוענים..." }) {
  return (
    <div className="sl-loading" role="status" aria-live="polite">
      <style>{STYLES}</style>
      <Dumbbell />
      <div className="sl-loading-bar"><span /></div>
      <p className="sl-loading-text">{text}</p>
    </div>
  );
}

// שלד טעינה: מלבן מנצנץ שמחליף תוכן שעוד לא הגיע
export function Skeleton({ width = "100%", height = 16, style }) {
  return (
    <>
      <style>{STYLES}</style>
      <div className="sl-skeleton" style={{ width, height, ...style }} aria-hidden="true" />
    </>
  );
}