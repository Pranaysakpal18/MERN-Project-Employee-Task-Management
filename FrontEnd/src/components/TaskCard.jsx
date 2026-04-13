import React from "react";
import GetColors from "./GetColors";


const TaskCard = ({
  title,
  description,
  priority,
  status,
  createdAt,
  dueDate,
  assignedTo = [],
  attachments =[],
  completedTodoCount,
  todoChecklist = [],
  onClick,
}) => {
    
    



  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-md p-4 border border-gray-200 cursor-pointer hover:shadow-lg transition"
    >
      <div className="flex items-start justify-between">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>

        <span
          className={`text-xs px-2 py-1 rounded-full ${
            priority === "High"
              ? "bg-red-100 text-red-600"
              : priority === "Medium"
                ? "bg-yellow-100 text-yellow-600"
                : "bg-green-100 text-green-600"
          }`}
        >
          {priority}
        </span>
      </div>

      <p className="text-sm text-gray-600 mt-2 line-clamp-2">{description}</p>

      <div className="mt-3 flex justify-between text-sm text-gray-500 font-semibold">
        <span className={GetColors(status)}>Status: {status}</span>
        <span>
          {completedTodoCount}/{todoChecklist.length} Done
        </span>
      </div>

      <div className="mt-2 text-sm text-gray-500">
        <p>Created: {new Date(createdAt).toLocaleDateString()}</p>
        <p>Due: {new Date(dueDate).toLocaleDateString()}</p>
      </div>


      <div className="mt-3 flex items-center justify-between">
        <div className="flex -space-x-2">
          {assignedTo.slice(0, 3).map((img, index) => (
            <img
              key={index}
              src={img}
              alt="user"
              className="w-8 h-8 rounded-full border-2 border-white object-cover"
            />
          ))}
        </div>

        <span className="text-sm text-gray-500">
          Attachments: {attachments}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;
