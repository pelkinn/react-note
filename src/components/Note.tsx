import type { INoteItem } from "@/types";
import { CheckIcon, TrashIcon } from "@heroicons/react/20/solid";
import type { ReactEventHandler } from "react";

type Props = {
  item: INoteItem;
  onClickRemove: ReactEventHandler;
  onClickComplete: ReactEventHandler;
  className?: string;
};

export default function NoteItem({
  item,
  onClickComplete,
  onClickRemove,
  className,
}: Props) {
  return (
    <div
      className={`rounded-md border-1 border-black p-4 flex flex-col  min-h-80 ${className}`}
    >
      <p className="text-xl text-center mb-4">{item.title}</p>
      <p className="text-center mb-6">{item.description}</p>
      <div className="flex justify-between items-center mt-auto">
        <p className="text-xs">{new Date(item.createdAt).toLocaleString()}</p>
        <div className="flex">
          <button
            className={`p-2 rounded-full transition-colors cursor-pointer border border-1 border-green-500 hover:opacity-75 mr-2 ${
              item.complete && "bg-green-500 border-green-500"
            }`}
            onClick={onClickComplete}
          >
            <CheckIcon
              className={`w-5 h-5 text-green-500 ${
                item.complete && "text-white"
              }`}
            />
          </button>

          <button
            className="p-2 rounded-full hover:opacity-75 transition-colors cursor-pointer border border-1 border-red-500"
            onClick={onClickRemove}
          >
            <TrashIcon className="w-5 h-5 text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
}
