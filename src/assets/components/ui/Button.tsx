import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary";
}

export const Button = ({
  children,
  variant,
  className = "",
  ...props
}: ButtonProps) => {
  const baseClasses =
    "rounded-xl px-6 py-3 text-sm font-bold transition shadow-md cursor-pointer";

  const variants = {
    primary: "bg-orange-500 text-white hover:bg-orange-600",
    secondary: "bg-cyan-600 text-white hover:bg-cyan-700",
  };

  return (
    <button
      className={`${baseClasses} ${variant && variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
