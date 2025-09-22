import { useMemo, useState } from "react";
import BaseCheckbox from "@/components/base/BaseCheckbox";
import BaseButton from "@/components/base/BaseButton";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import { add, completeOrUncomplete, remove } from "@/features/note/noteSlice";
import NoteItem from "@/components/Note";
import ModalCreateNote from "@/components/ModalCreateNote";
import { AnimatePresence, motion } from "framer-motion";
import type { BodyCreateNoteItem } from "@/types";

export default function Home() {
  const [completeFilter, setCompleteFilter] = useState(false);
  const [visibilityModal, setVisibilityModal] = useState(false);
  const noteList = useSelector((state: RootState) => state.note);
  const dispatch = useDispatch();

  const addItem = (body: BodyCreateNoteItem) => {
    dispatch(
      add({
        id: new Date().getTime(),
        createdAt: new Date().toISOString(),
        complete: false,
        ...body,
      })
    );
  };

  const completeOrUncompleteItem = (id: number) => {
    dispatch(completeOrUncomplete(id));
  };

  const removeItem = (id: number) => {
    dispatch(remove(id));
  };

  const filteredTodoList = useMemo(() => {
    if (!completeFilter) return noteList;
    return noteList.filter((note) => note.complete === completeFilter);
  }, [noteList, completeFilter]);

  return (
    <>
      <div className="container">
        <div className="flex mb-6">
          <BaseButton
            className="mr-10"
            onClick={() => setVisibilityModal(true)}
          >
            Добавить
          </BaseButton>
          <BaseCheckbox
            value={completeFilter}
            onChange={(e) => setCompleteFilter(e)}
            label="Только выполненные"
          ></BaseCheckbox>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <AnimatePresence>
            {filteredTodoList.map((item, index) => {
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.2, ease: "easeOut" },
                  }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="flex"
                >
                  <NoteItem
                    item={item}
                    onClickRemove={() => removeItem(index)}
                    onClickComplete={() => completeOrUncompleteItem(index)}
                    className="flex-1"
                  ></NoteItem>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {visibilityModal && (
        <ModalCreateNote
          onClose={() => setVisibilityModal(false)}
          addItem={(body) => addItem(body)}
        />
      )}
    </>
  );
}
