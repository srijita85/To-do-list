import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo }) {
    return (
        <div className="todo-list">
            {todos.length === 0 ? (
                <p style={{ textAlign: "center" }}>No tasks yet 😴</p>
            ) : (
                todos.map((todo) => (
                    <TodoItem key={todo._id} todo={todo} deleteTodo={deleteTodo} />
                ))
            )}
        </div>
    );
}

export default TodoList;