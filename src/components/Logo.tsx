interface LogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  size?: 'default' | 'large';
}

const Logo = ({ variant = 'dark', compact = false, size = 'default' }: LogoProps) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#172B45]';
  const subColor = variant === 'light' ? 'text-white/50' : 'text-[#5b6b82]';
  const large = size === 'large';

  return (
    <span className={`flex items-center ${large ? 'gap-3' : 'gap-2.5'}`}>
      {/* Official NextGen Scholars emblem */}
      <img
        src="/images/nextgen-logo.png"
        alt="NextGen Scholars Academy"
        className={`${large ? 'w-[52px] h-[52px] sm:w-[62px] sm:h-[62px]' : 'w-10 h-10 sm:w-11 sm:h-11'} rounded-full object-contain bg-white shadow-sm flex-shrink-0`}
      />

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`${large ? 'text-[19px] sm:text-[25px]' : 'text-base sm:text-lg'} font-semibold tracking-tight ${textColor}`}>
            NextGen Scholars
          </span>
          <span className={`${large ? 'text-[9.5px] sm:text-[11px]' : 'text-[8px] sm:text-[9px]'} font-mono tracking-[0.28em] uppercase mt-1 ${subColor}`}>
            Academy Private Limited
          </span>
        </span>
      )}
    </span>
  );
};

export default Logo;
