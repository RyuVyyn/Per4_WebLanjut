import React, { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';
import TodoItem from './TodoItem';

const TodoList = () => {
  const { todos, filter } = useContext(TodoContext);

  const filteredTodos = todos.filter((todo) => {
    if (filter === "COMPLETED") return todo.isCompleted;
    if (filter === "PENDING") return !todo.isCompleted;
    return true;
  });

  return (
    <div style={{ marginTop: '20px' }}>
      {filteredTodos.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#888' }}>Tidak ada tugas di kategori ini.</p>
      ) : (
        filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))
      )}
    </div>
  );
};

export default TodoList;
