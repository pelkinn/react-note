import type { InputHTMLAttributes, ReactNode } from "react";

type CommonProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange" | "type"
> & {
  prependIcon?: ReactNode;
  placeholder?: string;
  error?: string;
  className?: string;
  label?: string;
};

type TextProps = CommonProps & {
  type?: "text";
  value: string;
  onChange: (v: string) => void;
};

type NumberProps = CommonProps & {
  type: "number";
  value: number;
  onChange: (v: number) => void;
};

type Props = TextProps | NumberProps;

export default function BaseInput(props: Props) {
  const {
    prependIcon,
    type: rawType,
    placeholder = "Введите текст",
    error = "",
    className,
    label,
    ...rest
  } = props;

  const type = rawType ?? "text";

  return (
    <div className={className}>
      {label && <label className="mb-1">{label}</label>}
      <div className="flex items-center border-black rounded-sm border-1 p-2">
        {prependIcon && <div className="mr-3 size-5">{prependIcon}</div>}
        <input
          className="flex-1 focus:outline-none"
          type={type}
          value={rest.value}
          onChange={(e) => {
            if (type === "number") {
              const n = e.currentTarget.valueAsNumber;
              (props as NumberProps).onChange(Number.isNaN(n) ? 0 : n);
            } else {
              (props as TextProps).onChange(e.currentTarget.value);
            }
          }}
          placeholder={placeholder}
        />
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
