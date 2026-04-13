import React, { useRef, useState } from "react";
import { IoIosCamera } from "react-icons/io";
import { MdDelete } from "react-icons/md";

const ProfilePhotoSelector = ({ image, setImage }) => {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const onChooseFile = () => {
    inputRef.current.click();
  };

  const handleRemoveImg = () => {
    alert("Are You Want To Delete ProfilePhoto");
    setImage(null);
    setPreviewUrl(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);

      const preview = URL.createObjectURL(file);
      setPreviewUrl(preview);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative mb-4">
        <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden cursor-pointer border hover:border-blue-400" onClick={onChooseFile}>
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Profile Pic"
              className="w-full h-full object-cover"
            />
          ) : (
            <IoIosCamera className="text-3xl text-gray-400" />
          )}
        </div>
        {!image ? (
          <button
            type="button"
            className="absolute bottom-1 -right-1 bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors"
            onClick={onChooseFile}
          >
            {" "}
            <IoIosCamera className="text-sm text-white" />
          </button>
        ) : (
          <button
            type="button"
            className="absolute bottom-1 -right-1 bg-red-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors"
            onClick={handleRemoveImg}
          >
            <MdDelete />
          </button>
        )}
      </div>

      <input
        type="file"
        ref={inputRef}
        onChange={handleImageChange}
        accept="image/*"
        className="hidden"
      />
    </div>
  );
};

export default ProfilePhotoSelector;
