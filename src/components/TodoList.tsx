import { useState } from "react";
import type { ChangeEvent, KeyboardEvent, MouseEvent } from "react";
import TodoItem from "./TodoItem";
import type {Todo} from "./TodoItem";


type TodoListProps = {
    title: string;
}

export default function TodoList({title}: TodoListProps){
    const [todos, setTodos] = useState<Todo[]>([]);
    const [input, setInput] = useState<string>("");

    const handleChange = (e: ChangeEvent<HTMLInputElement>) =>{
        setInput(e.target.value);
    }

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) =>{
        if(e.key === "Enter") addTodo();
    }

    const handleClick = (e: MouseEvent<HTMLButtonElement>) =>{
        e.preventDefault();
        addTodo();
    }

    const handleDelete = (id: number) => {
        setTodos((prev) => prev.filter((t) => t.id !== id));
    }

    const addTodo = () => {
        const textoLimpio = input.trim();
        if (!textoLimpio) return;

        const newTodo: Todo = {id: Date.now(), text: textoLimpio};
        setTodos((prev) => [...prev, newTodo]);
        setInput("");
    }
    return(
    <div>
        <h2>{title}</h2>
        <input type="text" placeholder="Escribí tu tarea" value={input} onChange={handleChange} onKeyDown={handleKeyDown}/>
        <br/>
        <button onClick={handleClick}> Agregar tarea </button>
        {todos.length > 0 ? (
            <ul>
                {todos.map((t) => (
                    <TodoItem key={t.id} todo={t} onDelete={handleDelete} />
                ))}
            </ul>
        ) : (
            <p>
                No hay tareas por ahora
            </p>
        )}
    </div>
    );
}