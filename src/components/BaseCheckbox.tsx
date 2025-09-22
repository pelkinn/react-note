import { useId, type InputHTMLAttributes } from "react";

type Props = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange"
> & {
  label: string;
  value: boolean;
  onChange: (e: boolean) => void;
};

export default function BaseCheckbox({ value, onChange, label }: Props) {
  const id = useId();

  return (
    <div className="flex items-center">
      <input
        id={id}
        type="checkbox"
        checked={value}
        onChange={(e) => onChange(e.target.checked)}
        className="mr-2"
      />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}
