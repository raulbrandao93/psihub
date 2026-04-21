'use client';

export function BarChart({ data, height = 140, accent = 'brand' }) {
  const max = Math.max(...data.map((d) => d.value));
  const colors = {
    brand: 'from-brand-400 to-brand-600',
    peach: 'from-peach-200 to-peach-300',
    red: 'from-rose-300 to-rose-500',
  };
  return (
    <div className="w-full">
      <div className="flex items-end gap-2" style={{ height }}>
        {data.map((d, i) => (
          <div key={i} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2">
            <div
              className={`w-full rounded-t-lg bg-gradient-to-b ${colors[accent]} transition-all duration-500`}
              style={{ height: `${(d.value / max) * 100}%`, minHeight: 4 }}
              title={`${d.label}: ${d.value}`}
            />
            <span className="text-[11px] font-medium text-ink-soft">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LineChart({ data, height = 140 }) {
  const max = Math.max(...data.map((d) => d.value));
  const min = Math.min(...data.map((d) => d.value));
  const range = Math.max(1, max - min);
  const w = 600;
  const h = height;
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((d.value - min) / range) * (h - 20) - 10;
    return [x, y];
  });
  const path = points.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ');
  const area = `${path} L${w},${h} L0,${h} Z`;
  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lg" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#8558dc" stopOpacity="0.35" />
            <stop offset="1" stopColor="#8558dc" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#lg)" />
        <path d={path} stroke="#6b46c1" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {points.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3.5" fill="#fff" stroke="#6b46c1" strokeWidth="2" />
        ))}
      </svg>
      <div className="mt-2 flex justify-between text-[11px] font-medium text-ink-soft">
        {data.map((d) => <span key={d.label}>{d.label}</span>)}
      </div>
    </div>
  );
}

export function Donut({ value = 72, label = 'Taxa', accent = '#6b46c1', size = 110 }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  const off = c - (value / 100) * c;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r={r} stroke="#e3e8f9" strokeWidth="10" fill="none" />
        <circle
          cx="50" cy="50" r={r}
          stroke={accent} strokeWidth="10" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={off}
          fill="none"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-bold text-ink">{value}%</span>
        <span className="text-[10px] uppercase tracking-wider text-ink-soft">{label}</span>
      </div>
    </div>
  );
}
