
import type { MouseEvent } from "react";

export type Todo = {
    id: number;
    text: string;
}

type TodoItemProps = {
    todo: Todo; 
    onDelete: (id: number) => void;
}
export default function TodoItem({todo, onDelete}: TodoItemProps){
    const handleDelete = (e: MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        onDelete(todo.id);
    };
    return (
        <li>
            <span>{todo.text}</span>
            <button onClick={handleDelete}> Eliminar </button>
        </li>
    )
}