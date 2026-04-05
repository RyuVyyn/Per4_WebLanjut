import React, { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

const TodoItem = ({ todo }) => {
  const { toggleTodo, deleteTodo } = useContext(TodoContext);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px',
      borderBottom: '1px solid #eee',
      backgroundColor: '#fafafa',
      marginBottom: '8px',
      borderRadius: '4px'
    }}>
      <span style={{ 
        textDecoration: todo.isCompleted ? 'line-through' : 'none',
        color: todo.isCompleted ? '#aaa' : '#333',
        flex: 1,
        fontSize: '16px'
      }}>
        {todo.text}
      </span>
      
      <div style={{ display: 'flex', gap: '8px' }}>
        <button 
          onClick={() => toggleTodo(todo.id)}
          style={{
            padding: '6px 12px',
            backgroundColor: todo.isCompleted ? '#ff9800' : '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {todo.isCompleted ? 'Batal' : 'Selesai'}
        </button>
        <button 
          onClick={() => deleteTodo(todo.id)}
          style={{
            padding: '6px 12px',
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Hapus
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
