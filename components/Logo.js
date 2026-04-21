export default function Logo({ size = 'md', white = false }) {
  const sizes = {
    sm: { box: 'h-8 w-8', text: 'text-base' },
    md: { box: 'h-10 w-10', text: 'text-lg' },
    lg: { box: 'h-14 w-14', text: 'text-2xl' },
  }[size];
  return (
    <div className="flex items-center gap-2.5">
      <div className={`${sizes.box} rounded-xl bg-gradient-to-br from-brand-500 via-brand-600 to-brand-800 flex items-center justify-center shadow-soft`}>
        <svg viewBox="0 0 24 24" className="h-3/5 w-3/5 text-white" fill="currentColor" aria-hidden="true">
          <path d="M12 2.5c-2.8 0-5 2.2-5 5v3c0 .6-.4 1-1 1H5c-1.1 0-2 .9-2 2v2c0 2.2 1.8 4 4 4h1v1c0 .6.4 1 1 1s1-.4 1-1v-1h3c1.1 0 2-.9 2-2v-1c0-1.7 1.3-3 3-3h.5c.8 0 1.5-.7 1.5-1.5S19.8 11 19 11h-.5c-2.8 0-5 2.2-5 5v.5h-1v-1c0-3.3-2.7-6-6-6V7.5C6.5 5.6 8.1 4 10 4s3.5 1.6 3.5 3.5V9c0 .6.4 1 1 1s1-.4 1-1V7.5c0-2.8-2.2-5-5-5z"/>
        </svg>
      </div>
      <span className={`font-extrabold tracking-tight ${sizes.text} ${white ? 'text-white' : 'text-brand-700'}`}>
        PsiHub
      </span>
    </div>
  );
}
