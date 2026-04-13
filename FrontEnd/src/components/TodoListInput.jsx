import React, { useState } from "react";
import { AiFillDelete } from "react-icons/ai";
import { IoMdAddCircle } from "react-icons/io";

const TodoListInput = ({ todoList, setTodoList }) => {
  const [option, setOption] = useState("");

  const handleDeleteOption = (index) => {
    const updatedArray = todoList.filter((_, i) => i !== index);
    setTodoList(updatedArray);
  };

  const handleAddOption = () => {
    if (option.trim() !== "") {
      setTodoList([...todoList, option.trim()]);
      setOption("");
    }
  };

  return (
    <div>
      {todoList.map((item, index) => (
        <div
          key={index}
          className="flex items-center justify-between bg-gray-50 border-gray-100 px-3 py-2 rounded-md mb-3 mt-2"
        >
          <p className="text-sm text-black">
            <span className="text-sm text-gray-400 font-semibold mr-2">
              {index < 9 ? `0${index + 1}` : index + 1}
            </span>
            {item}
          </p>
          <button
            type="button"
            className="cursor-pointer"
            onClick={() => handleDeleteOption(index)}
          >
            <AiFillDelete className="text-red-600 text-md" />
          </button>
        </div>
      ))}

      <div className="mt-1">
        <input
          type="text"
          placeholder="Add New Todo"
          value={option}
          onChange={(e) => setOption(e.target.value)}
          className="px-3 py-2 w-full border border-gray-300 outline-none bg-white"
        />
      </div>

      <div className="flex justify-end mt-2">
        <button
          type="button"
          onClick={handleAddOption}
          className="bg-blue-500 px-3 py-2 text-white hover:bg-blue-600 flex items-center gap-2 rounded-md"
        >
          <IoMdAddCircle />
          <span>ADD TODO</span>
        </button>
      </div>
    </div>
  );
};

export default TodoListInput;
