import React from "react";

function TaskName({ TaskName,deleteTask,completeTask,isCompleted}) {
  return (
    <>
      <li className="list">
        {TaskName}
        {!isCompleted && (
        <div className="btns w-40 mr-5 d-flex justify-content-end">
          <button
            className="btn btn-sm btn-success"
            onClick={() => completeTask(TaskName)}
          >
            Complete
          </button>
          <button
            className="btn btn-sm btn-danger"
            onClick={() => deleteTask(TaskName)}
          >
            Delete
          </button>
        </div>
      )}
      </li>
    </>
  );
}
export default TaskName;
