import React, { useEffect, useState } from "react";

function TodoApp() {
    const [inputValue, setInputValue] = useState("");
    const [todos, setTodos] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

    // Add or Update Todo
    const addTodos = () => {
        if (inputValue.trim() === "") {
            alert("Please enter a todo item");
            return;
        }

        if (editIndex !== null) {
            const tempTodo = [...todos];
            tempTodo[editIndex] = inputValue;
            setTodos(tempTodo);
            setEditIndex(null);
        } else {
            setTodos([...todos, inputValue]);
        }
        setInputValue("");
    };

    // Delete Todo
    const deleteTodos = (idx) => {
        const tempTodo = [...todos];
        tempTodo.splice(idx, 1);
        setTodos(tempTodo);
    };

    // Start Edit Mode
    const startEdit = (idx) => {
        setInputValue(todos[idx]);
        setEditIndex(idx);
    };

    useEffect(() => {
        console.log("Todos updated:", todos);
    }, [todos]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 flex items-center justify-center p-5">
            <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-lg">
                <h1 className="text-2xl font-bold text-center text-blue-700 mb-6">
                    📝 Todo Application
                </h1>

                {/* Input Section */}
                <div className="flex gap-2 mb-4">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Enter a todo item"
                        className="flex-grow border border-gray-300 rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <button
                        onClick={addTodos}
                        className={`px-4 py-2 rounded-lg font-semibold text-white ${editIndex !== null
                            ? "bg-green-500 hover:bg-green-600"
                            : "bg-blue-500 hover:bg-blue-600"
                            } transition`}
                    >
                        {editIndex !== null ? "Update" : "Add"}
                    </button>
                </div>

                {/* Todo List */}
                {todos.length === 0 ? (
                    <p className="text-center text-gray-500">No todos yet. Add one!</p>
                ) : (
                    <ul className="space-y-2">
                        {todos.map((todo, idx) => (
                            <li
                                key={idx}
                                className="flex justify-between items-center bg-blue-50 border border-blue-200 rounded-lg px-3 py-2"
                            >
                                <span className="text-gray-700">{todo}</span>
                                <div className="space-x-2">
                                    <button
                                        onClick={() => startEdit(idx)}
                                        className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg text-sm transition"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => deleteTodos(idx)}
                                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm transition"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default TodoApp;
