export interface INoteItem {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  complete: boolean;
}

export type BodyCreateNoteItem = Omit<
  INoteItem,
  "id" | "createdAt" | "complete"
>;
