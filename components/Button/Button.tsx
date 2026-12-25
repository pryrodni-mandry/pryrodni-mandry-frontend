import Link from 'next/link';
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from 'react';
import css from './Button.module.css';

type ButtonVariant = 'primary' | 'secondary';

type BaseProps = {
  variant?: ButtonVariant;
  iconOnly?: boolean;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: never;
  };

type ButtonAsLink = BaseProps &
  Omit<ComponentProps<typeof Link>, keyof BaseProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button({
  variant = 'primary',
  iconOnly = false,
  fullWidth = false,
  className,
  ...rest
}: ButtonProps) {
  const classes = [
    css.button,
    css[variant],
    iconOnly && css.iconOnly,
    fullWidth && css.fullWidth,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (rest.href !== undefined) {
    return <Link {...rest} className={classes} />;
  }

  return <button type="button" {...rest} className={classes} />;
}
