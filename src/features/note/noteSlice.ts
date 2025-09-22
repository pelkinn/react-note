import { createSlice } from "@reduxjs/toolkit";
import type { INoteItem } from "@/types";

const initialState: INoteItem[] = JSON.parse(
  localStorage.getItem("notes") || "[]"
);

const noteSlice = createSlice({
  name: "note",
  initialState,
  reducers: {
    add(state, { payload }: { payload: INoteItem }) {
      state.push(payload);
      localStorage.setItem("notes", JSON.stringify(state));
    },
    remove(state, { payload }: { payload: number }) {
      state.splice(payload, 1);
      localStorage.setItem("notes", JSON.stringify(state));
    },
    completeOrUncomplete(state, { payload }: { payload: number }) {
      state[payload].complete = !state[payload].complete;
      localStorage.setItem("notes", JSON.stringify(state));
    },
  },
});

export const { add, remove, completeOrUncomplete } = noteSlice.actions;
export default noteSlice.reducer;
