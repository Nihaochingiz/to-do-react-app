import React, { useState } from "react";

const AddTask = ({ onAdd }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() !== "") {
      onAdd(input);
      setInput("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-task">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Добавить новую задачу..."
        className="task-input"
      />
      <button type="submit" className="add-btn">
        Добавить
      </button>
    </form>
  );
};

export default AddTask;
