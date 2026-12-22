interface LogoProps {
  className?: string;
  showText?: boolean;
  variant?: 'default' | 'white';
}

export function Logo({ className = 'h-12', variant = 'default' }: LogoProps) {
  if (variant === 'white') {
    return (
      <span className="inline-flex items-center justify-center">
        <img
          src="./images/Royal-Properties-Transparent-Logo.webp"
          alt="Royal Properties Rajesh — Your Address. Your Legacy."
          className={`${className} w-auto object-contain brightness-0 invert`}
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center justify-center">
      <img
        src="./images/Royal-Properties-Transparent-Logo.webp"
        alt="Royal Properties Rajesh — Your Address. Your Legacy."
        className={`${className} w-auto object-contain`}
      />
    </span>
  );
}
