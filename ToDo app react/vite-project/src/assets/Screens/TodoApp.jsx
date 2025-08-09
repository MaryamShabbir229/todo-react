import React, { useState } from 'react';
import styles from './TodoApp.module.css';

const TodoApp = () => {
  const [inputValue, setInputValue] = useState("");
  const [addItems, setAddItems] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addTasks = () => {
    if (inputValue.trim() === "") return;

    if (editIndex !== null) {
      const updatedItems = [...addItems];
      updatedItems[editIndex] = inputValue;
      setAddItems(updatedItems);
      setEditIndex(null);
    } else {
      setAddItems([...addItems, inputValue]);
    }

    setInputValue("");
  };

  const deleteAll = () => {
    setAddItems([]);
  };

  const deleteTask = (index) => {
    setAddItems(addItems.filter((_, i) => i !== index));
  };

  const editTask = (index) => {
    setInputValue(addItems[index]);
    setEditIndex(index);
  };

  return (
    <div className={styles.maindiv}>
      <h1 className={styles.head}>Todo Application</h1>

      <div className={styles.secdiv}>
        <input
          type="text"
          className={styles.input}
          onChange={(e) => setInputValue(e.target.value)}
          value={inputValue}
        />
        <button onClick={addTasks} className={styles.btn}>
          {editIndex !== null ? "Update" : "Add Items"}
        </button>
        <button onClick={deleteAll} className={styles.btn}>Delete All</button>
      </div>

      <ul className={styles.list}>
        {addItems.map((e, i) => (
          <li key={i} style={{ marginTop: "20px" }}>
            {e}
            <button className={styles.btn} style={{ margin: "0 5px 0 20px" }} onClick={() => editTask(i)}>Edit</button>
            <button className={styles.btn} onClick={() => deleteTask(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;
