import { use, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import TaskName from "./components/taskName";

function App() {
  const [tasks, setTasks] = useState([
    "Reading Books",
    "Writing Notes",
    "Go to Park",
  ]);
  const [completedTask, setCompletedTask] = useState([]);
  const [newTask, setNewTask] = useState("");

  function handleInput(e) {
    // console.log(newTask);
    setNewTask(e.target.value);
  }
  function addTask() {
    if (!newTask.trim()) return;
    setTasks((prev) => [...prev, newTask]);
    setNewTask("");
  }
  function deleteTask(TaskName) {
    setTasks(tasks.filter((task) => task != TaskName));
    console.log(newTask);
  }
  function completeTask(TaskName) {
    setCompletedTask((prev) => [...prev, TaskName]);
    setTasks((prev) => prev.filter((task) => task !== TaskName));
  }
  return (
    <div className="mainApp">
      <div className="todo-box">
        <h1 className="display-6">To-Do List</h1>

        <div className="inp-btn">
          <input
            className="form-control"
            type="text"
            placeholder="Add a new task..."
            value = {newTask}
            onChange={(e) => handleInput(e)}
          />
          <button className="btn btn-primary" onClick={() => addTask()}>
            Add
          </button>
        </div>
        <div className="tasks">
          <h6>Ongoing</h6>
          <ul className="tasks-list">
            {tasks.map((task, index) => (
              <TaskName
                TaskName={task}
                key={index}
                deleteTask={deleteTask}
                completeTask={completeTask}
                isCompleted={false}
              />
            ))}
          </ul>
          <hr />
          <h6>Completed</h6>
          <ul className="tasks-list">
            {completedTask.map((task, index) => (
              <TaskName
                TaskName={task}
                key={index}
                deleteTask={deleteTask}
                completeTask={completeTask}
                isCompleted={true}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
