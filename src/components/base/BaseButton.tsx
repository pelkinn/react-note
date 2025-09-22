import type { ReactEventHandler, ReactNode } from "react";

type Variant = "primary" | "outline";

type Props = {
  children: ReactNode;
  onClick?: ReactEventHandler;
  className?: string;
  variant?: Variant;
};

export default function BaseButton({
  children,
  onClick,
  className,
  variant = "primary",
}: Props) {
  const variantClasses = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "text-blue border-1 border-blue-600  hover:bg-blue-100",
  };
  return (
    <button
      className={` rounded-lg px-4 py-2 text-sm font-medium shadow-sm cursor-pointer ${className} ${variantClasses[variant]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
