import {create} from "zustand";

export const useTodo = create((set) => ({
    todo: [],
    addTodo: (name, desc) => set((state) => ({
        todo: [
            ...state.todo,
            {
                id: Date.now(),
                name: name,
                desc: desc,
            }
        ]
    })),
    removeTodo: (id) => set((state) => ({
        todo: state.todo.filter((t) => t.id !== id)
    }))
}))