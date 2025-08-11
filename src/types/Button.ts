import {
  type ReactNode,
  type ButtonHTMLAttributes,
  type MouseEventHandler,
} from 'react';

export type ButtonVariant = 'green' | 'red';

export type ButtonProps = {
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  variant?: ButtonVariant;
} & ButtonHTMLAttributes<HTMLButtonElement>;
