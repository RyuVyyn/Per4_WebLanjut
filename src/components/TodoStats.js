import React, { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

const TodoStats = () => {
  const { todos } = useContext(TodoContext);

  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.isCompleted).length;
  const pendingTodos = totalTodos - completedTodos;

  return (
    <div style={{
      padding: '15px',
      backgroundColor: '#eef',
      borderRadius: '8px',
      marginBottom: '20px',
      display: 'flex',
      justifyContent: 'space-around',
      fontSize: '14px',
      fontWeight: 'bold',
      color: '#444'
    }}>
      <span>Total Tugas: {totalTodos}</span>
      <span>Tugas Selesai: {completedTodos}</span>
      <span>Tugas Belum: {pendingTodos}</span>
    </div>
  );
};

export default TodoStats;
