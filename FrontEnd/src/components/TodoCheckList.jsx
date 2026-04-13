import React from "react";

const TodoCheckList = ({ isChecked, onChange, text }) => {
  return (
    <div className="flex items-center mt-2">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={onChange}
        className="w-4 h-4 text-blue-500 bg-gray-100 border-gray-300 rounded outline-none cursor-pointer"
      />

      <p className="text-gray-600 ml-3">{text}</p>
    </div>
  );
};

export default TodoCheckList;
