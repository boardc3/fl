import { Link } from 'react-router-dom';
import type { ComponentPropsWithoutRef } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'white';

type ButtonBaseProps = {
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  showArrow?: boolean;
};

type ButtonAsLink = ButtonBaseProps &
  ComponentPropsWithoutRef<typeof Link> & { to: string; href?: never };

type ButtonAsAnchor = ButtonBaseProps &
  ComponentPropsWithoutRef<'a'> & { href: string; to?: never };

type ButtonAsButton = ButtonBaseProps &
  Omit<ComponentPropsWithoutRef<'button'>, 'children'> & { to?: never; href?: never };

type ButtonProps = ButtonAsLink | ButtonAsAnchor | ButtonAsButton;

const variants: Record<ButtonVariant, string> = {
  primary:
    'group/btn relative overflow-hidden border border-foxlane-charcoal/90 bg-transparent text-foxlane-charcoal shadow-none before:absolute before:inset-0 before:z-0 before:origin-left before:scale-x-0 before:bg-foxlane-orange before:transition-transform before:duration-500 before:ease-luxury hover:border-foxlane-orange hover:text-white hover:shadow-glow hover:before:scale-x-100 active:scale-[0.98]',
  secondary:
    'group/btn bg-foxlane-orange text-white border border-foxlane-orange shadow-glow transition-all duration-500 ease-luxury hover:bg-foxlane-orange-dark hover:border-foxlane-orange-dark hover:shadow-glow-lg active:scale-[0.98]',
  ghost:
    'group/btn border border-white/50 bg-white/5 text-white backdrop-blur-md transition-all duration-500 ease-luxury hover:border-white hover:bg-white/15 hover:shadow-[0_8px_32px_rgba(0,0,0,0.2)] active:scale-[0.98]',
  white:
    'group/btn border border-white bg-white text-foxlane-charcoal shadow-luxury transition-all duration-500 ease-luxury hover:bg-foxlane-cream hover:shadow-luxury-lg active:scale-[0.98]',
};

const baseStyles =
  'relative z-10 inline-flex items-center justify-center gap-3 px-9 py-4 font-sans text-[11px] font-semibold uppercase tracking-[0.22em]';

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className="transition-transform duration-500 ease-luxury group-hover/btn:translate-x-1"
    >
      <path
        d="M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ButtonContent({
  children,
  showArrow,
}: {
  children: React.ReactNode;
  showArrow?: boolean;
}) {
  return (
    <span className="relative z-10 inline-flex items-center gap-3">
      {children}
      {showArrow && <ArrowIcon />}
    </span>
  );
}

export function Button({
  variant = 'primary',
  children,
  className = '',
  showArrow = true,
  ...props
}: ButtonProps) {
  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if ('to' in props && props.to) {
    const { to, ...rest } = props;
    return (
      <Link to={to} className={classes} {...rest}>
        <ButtonContent showArrow={showArrow}>{children}</ButtonContent>
      </Link>
    );
  }

  if ('href' in props && props.href) {
    const { href, ...rest } = props;
    return (
      <a href={href} className={classes} {...rest}>
        <ButtonContent showArrow={showArrow}>{children}</ButtonContent>
      </a>
    );
  }

  const { type = 'button', ...buttonProps } = props as ButtonAsButton;

  return (
    <button type={type} className={classes} {...buttonProps}>
      <ButtonContent showArrow={showArrow}>{children}</ButtonContent>
    </button>
  );
}
