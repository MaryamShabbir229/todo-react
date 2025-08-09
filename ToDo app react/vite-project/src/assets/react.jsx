import React, { useState } from 'react';
import styles from './TodoApp.module.css';

const TodoApp = () => {
  const [inputValue, setInputValue] = useState("");
  const [addItems, setAddItems] = useState([]);
  const [editIndex, setEditIndex] = useState(null); // To track which item is being edited

  const addTasks = () => {
    if (inputValue.trim() === "") return;

    if (editIndex !== null) {
      // Update task
      const updatedItems = [...addItems];
      updatedItems[editIndex] = inputValue;
      setAddItems(updatedItems);
      setEditIndex(null);
    } else {
      // Add new task
      setAddItems([...addItems, inputValue]);
    }

    setInputValue(""); // Clear input field
  };

  const deleteTask = (index) => {
    const updatedItems = addItems.filter((_, i) => i !== index);
    setAddItems(updatedItems);
    setEditIndex(null);
    setInputValue("");
  };

  const editTask = (index) => {
    setInputValue(addItems[index]);
    setEditIndex(index);
  };

  const deleteAll = () => {
    setAddItems([]);
    setEditIndex(null);
    setInputValue("");
  };

  return (
    <div className={styles.maindiv}>
      <div>
        <h1 className={styles.head}>Todo Application</h1>
      </div>

      <div className={styles.secdiv}>
        <input
          type="text"
          className={styles.input}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        <button onClick={addTasks} className={styles.btn}>
          {editIndex !== null ? "Update" : "Add"} Item
        </button>
        <button onClick={deleteAll} className={styles.btn}>Delete All</button>
      </div>

      <ul>
        {addItems.map((item, index) => (
          <li key={index}>
            {item}
            <button
              onClick={() => editTask(index)}
              className={styles.btn}
              style={{ marginLeft: '10px' }}
            >
              Edit
            </button>
            <button
              onClick={() => deleteTask(index)}
              className={styles.btn}
              style={{ marginLeft: '5px' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;