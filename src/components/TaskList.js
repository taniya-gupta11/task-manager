import React from "react";

function TaskList({ tasks, deleteTask, toggleTask }) {
  return (
    <div>
      {tasks.length === 0 && <p>No tasks yet</p>}

      {tasks.map((task) => (
        <div key={task.id} style={{ marginBottom: "10px" }}>
          <span
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              marginRight: "10px"
            }}
          >
            {task.text}
          </span>

          <button onClick={() => toggleTask(task.id)}>✔</button>
          <button onClick={() => deleteTask(task.id)}>❌</button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
