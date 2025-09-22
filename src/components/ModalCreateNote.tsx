import { AnimatePresence, motion } from "framer-motion";
import BaseButton from "./base/BaseButton";
import type { BodyCreateNoteItem } from "@/types";
import { useForm, Controller } from "react-hook-form";
import BaseInput from "@/components/base/BaseInput";

type Props = {
  onClose: () => void;
  addItem: (body: BodyCreateNoteItem) => void;
};

export default function ModalCreateNoteItem({ onClose, addItem }: Props) {
  const createItem = ({ title, description }: BodyCreateNoteItem) => {
    addItem({
      title,
      description,
    });
    onClose();
  };

  const { control, handleSubmit } = useForm<BodyCreateNoteItem>();

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/50 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-white rounded-2xl shadow-xl p-6 w-150"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
        >
          <h2 className="text-lg font-semibold mb-4">Добавление заметки</h2>
          <Controller
            name="title"
            control={control}
            rules={{
              required: "Обязательное поле",
              minLength: { value: 6, message: "Минимум 6 символов" },
            }}
            render={({ field, fieldState }) => (
              <BaseInput
                value={field.value || ""}
                onChange={field.onChange}
                error={fieldState.error?.message}
                label="Заголовок"
                className="mb-4"
              ></BaseInput>
            )}
          />
          <Controller
            name="description"
            control={control}
            rules={{
              required: "Обязательное поле",
              minLength: { value: 10, message: "Минимум 10 символов" },
            }}
            render={({ field, fieldState }) => (
              <BaseInput
                value={field.value || ""}
                onChange={field.onChange}
                error={fieldState.error?.message}
                label="Описание"
                className="mb-6"
              ></BaseInput>
            )}
          />
          <div className="flex justify-between">
            <BaseButton onClick={handleSubmit(createItem)}>Добавить</BaseButton>
            <BaseButton onClick={() => onClose()} variant="outline">
              Закрыть
            </BaseButton>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
