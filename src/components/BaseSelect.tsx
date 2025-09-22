import type { SelectHTMLAttributes } from "react";

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  options: {
    value: string;
    text: string;
  }[];
};

export default function BaseSelect({ options }: Props) {
  return (
    <div>
      <select>
        {options.map((item) => {
          return <option value={item.value}>{item.text}</option>;
        })}
      </select>
    </div>
  );
}
