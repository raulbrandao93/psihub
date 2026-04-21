import Image from 'next/image';

export default function Logo({ size = 'md', white = false, stacked = false }) {
  const dims = {
    sm: stacked ? { w: 56, h: 40 } : { w: 96, h: 32 },
    md: stacked ? { w: 80, h: 56 } : { w: 120, h: 40 },
    lg: stacked ? { w: 140, h: 100 } : { w: 180, h: 60 },
    xl: { w: 240, h: 160 },
  }[size];

  return (
    <div className={`inline-flex items-center ${white ? 'brightness-0 invert' : ''}`}>
      <Image
        src="/logo.png"
        alt="PsiHub"
        width={dims.w * 2}
        height={dims.h * 2}
        style={{ width: dims.w, height: 'auto', objectFit: 'contain' }}
        priority
      />
    </div>
  );
}
