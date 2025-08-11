import { type ButtonVariant, type ButtonProps } from '../../types/Button';

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  green:
    'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500 text-white',
  red: 'bg-red-600 hover:bg-red-700 focus:ring-red-500 text-white',
};

const Button = ({
  children,
  className = '',
  onClick,
  variant = 'green',
  ...props
}: ButtonProps) => {
  const base =
    'inline-flex items-center justify-center rounded-md  py-2 text-sm font-medium text-white shadow-sm  focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variantClasses = VARIANT_STYLES[variant];

  return (
    <>
      <button
        className={`${base} ${variantClasses} ${className}`}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    </>
  );
};

export default Button;
