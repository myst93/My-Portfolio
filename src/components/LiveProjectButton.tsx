interface LiveProjectButtonProps {
  href?: string;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  target?: string;
  rel?: string;
}

export default function LiveProjectButton({
  href,
  className = '',
  onClick,
  target = '_blank',
  rel = 'noopener noreferrer',
}: LiveProjectButtonProps) {
  const baseStyles = `inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={baseStyles}
      >
        Live Project
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={baseStyles}
    >
      Live Project
    </button>
  );
}

