import { FileDown } from 'lucide-react';
import { RESUME_URL } from '../data/skills';

interface ResumeButtonProps {
  className?: string;
  variant?: 'primary' | 'outline' | 'ghost';
  text?: string;
}

export default function ResumeButton({
  className = '',
  variant = 'outline',
  text = 'Download Resume',
}: ResumeButtonProps) {
  if (variant === 'primary') {
    return (
      <a
        href={RESUME_URL}
        target="_blank"
        rel="noopener noreferrer"
        download="Parth_Resume.pdf"
        className={`inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] ${className}`}
        style={{
          background:
            'linear-gradient(123deg, #18011F 7%, #7621B0 45%, #BE4C00 100%)',
          boxShadow:
            '0px 4px 15px rgba(118, 33, 176, 0.4), inset 0px 0px 8px rgba(255, 255, 255, 0.3)',
          outline: '1px solid rgba(255, 255, 255, 0.4)',
          outlineOffset: '-2px',
        }}
      >
        <FileDown size={18} />
        <span>{text}</span>
      </a>
    );
  }

  if (variant === 'ghost') {
    return (
      <a
        href={RESUME_URL}
        target="_blank"
        rel="noopener noreferrer"
        download="Parth_Resume.pdf"
        className={`inline-flex items-center gap-2 text-[#D7E2EA] opacity-75 transition-all duration-200 hover:opacity-100 hover:text-white uppercase tracking-wider text-xs sm:text-sm font-medium ${className}`}
      >
        <FileDown size={16} />
        <span>{text}</span>
      </a>
    );
  }

  // Outline variant (default)
  return (
    <a
      href={RESUME_URL}
      target="_blank"
      rel="noopener noreferrer"
      download="Parth_Resume.pdf"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA] border border-[#D7E2EA]/30 bg-[#0C0C0C]/80 backdrop-blur-sm transition-all duration-300 hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA]/70 hover:text-white hover:scale-[1.02] active:scale-[0.98] ${className}`}
    >
      <FileDown size={16} className="text-[#D7E2EA]" />
      <span>{text}</span>
    </a>
  );
}
