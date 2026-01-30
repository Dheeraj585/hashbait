import React, { useState } from 'react';

function App() {
 
  const [taskInput, setTaskInput] = useState('');
  
  const [todoList, setTodoList] = useState([]);

  
  const addTask = () => {
    if (taskInput.trim() === '') {
      alert("Please enter a task!");
      return;
    }

    
    const newTask = {
      id: Date.now(), 
      text: taskInput
    };

    
    const updatedList = [...todoList, newTask].sort((a, b) => 
      a.text.toLowerCase().localeCompare(b.text.toLowerCase())
    );

    setTodoList(updatedList);
    setTaskInput('');
  };


  const deleteTask = (id) => {
    const filteredList = todoList.filter(task => task.id !== id);
    setTodoList(filteredList);
  };

 
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Todo List</h1>
      
   <input 
        type="text" 
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Enter a new task..."
      />
      
   
      <button onClick={addTask} style={{ marginLeft: '10px' }}>
        Add Task
      </button>

      <hr />

      
      <ul>
        {todoList.map((task) => (
          <li key={task.id} style={{ marginBottom: '10px' }}>
            {task.text} 
            <button 
              onClick={() => deleteTask(task.id)} 
              style={{ marginLeft: '20px', color: 'red' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {todoList.length > 0 && (
        <p>Total Tasks: {todoList.length}</p>
      )}
    </div>
  );
}

export default App;