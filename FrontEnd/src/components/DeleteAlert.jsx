import React from "react";

const DeleteAlert = ({ content, onDelete }) => {
  return (
    <div>
      <p>{content}</p>
      <div className="flex justify-end mt-6">
        <button
          onClick={onDelete}
          type="button"
          className="bg-red-500 px-2 py-1 text-white hover:bg-red-600 cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default DeleteAlert;
