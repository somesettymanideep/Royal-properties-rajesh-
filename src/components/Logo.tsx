interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className = 'h-12' }: LogoProps) {
  return (
    <span className="inline-flex items-center justify-center rounded-[6px] bg-white px-2 py-1 shadow-sm">
      <img
        src="/images/royal-properties-logo.png"
        alt="Royal Properties Rajesh — Your Address. Your Legacy."
        className={`${className} w-auto object-contain rounded-[6px]`}
      />
    </span>
  );
}
