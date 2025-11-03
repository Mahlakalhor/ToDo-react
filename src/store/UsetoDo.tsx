import { create } from "zustand";

type Todo = {
  todo: {
    id: string;
    title: string;
  }[];
  setTodo: (todo: { id: string; title: string }) => void;
};

export const useTodo = create<Todo>((set) => ({
  todo: [],
  setTodo: (newTodo) =>
    set((state) => ({
      todo: [...state.todo, newTodo],
    })),
}));
