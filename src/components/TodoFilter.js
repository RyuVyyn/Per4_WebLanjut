import React, { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

const TodoFilter = () => {
  const { filter, changeFilter } = useContext(TodoContext);

  const buttonStyle = (activeFilter) => ({
    padding: '8px 16px',
    marginRight: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    cursor: 'pointer',
    backgroundColor: filter === activeFilter ? '#008CBA' : '#f9f9f9',
    color: filter === activeFilter ? 'white' : 'black',
  });

  return (
    <div style={{ marginBottom: '20px' }}>
      <button 
        style={buttonStyle("ALL")} 
        onClick={() => changeFilter("ALL")}
      >
        Semua
      </button>
      <button 
        style={buttonStyle("COMPLETED")} 
        onClick={() => changeFilter("COMPLETED")}
      >
        Selesai
      </button>
      <button 
        style={buttonStyle("PENDING")} 
        onClick={() => changeFilter("PENDING")}
      >
        Belum
      </button>
    </div>
  );
};

export default TodoFilter;
