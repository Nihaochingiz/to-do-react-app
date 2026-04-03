import React from "react";

const TaskItem = ({ task, onDelete, onToggle }) => {
  return (
    <li className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="task-checkbox"
      />
      <span className={task.completed ? "completed" : ""}>{task.text}</span>
      <button onClick={() => onDelete(task.id)} className="delete-btn">
        Удалить
      </button>
    </li>
  );
};

export default TaskItem;
