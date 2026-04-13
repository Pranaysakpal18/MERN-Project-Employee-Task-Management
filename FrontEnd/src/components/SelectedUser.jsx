
import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import { HiUsers } from "react-icons/hi2";
import Modal from "./Modal";
import AvtarGroup from "./AvtarGroup";

const SelectedUser = ({ SelectedUsers, SetSelectedUser }) => {
  const [allUsers, setAllUsers] = useState([]);
  const [isModelOpen, setIsModelOpen] = useState(false);
  const [tempSelectedUser, setTempSelectedUser] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  //Now We use Getall user Api Call
  const getAllUsers = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/users/get-users");

      if (response.data?.length > 0) {
        setAllUsers(response.data || []);
      }
    } catch (error) {
      console.log(error);
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError("Failed to fetch users");
      }
    } finally {
      setLoading(false);
    }
  };

  const toggleUserSelection = (userId) => {
    setTempSelectedUser((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  };

  const handleAssign = () => {
    SetSelectedUser(tempSelectedUser);
    setIsModelOpen(false);
  };

  const selectedUserAvatars = allUsers
    .filter((user) => SelectedUsers.includes(user._id))
    .map((user) => user.profileImageUrl);

  useEffect(() => {
    getAllUsers();
    return () => {};
  }, []);

  
  useEffect(() => {
  setTempSelectedUser(SelectedUsers || []);
}, [SelectedUsers]);

  return (
    <div>
      {selectedUserAvatars.length === 0 && (
        <button
          onClick={() => setIsModelOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors duration-200 shadow-md cursor-pointer"
          type="button"
        >
          <HiUsers className="text-lg" /> Add Members
        </button>
      )}

      {
        selectedUserAvatars.length >0 && (
          <div className="cursor-pointer" onClick={()=>setIsModelOpen(true)}>
            <AvtarGroup avatars={selectedUserAvatars} maxVisible={3}/>
          </div>
        )
      }

      <Modal
        isOpen={isModelOpen}
        onClose={() => setIsModelOpen(false)}
        title={"Select User"}
      >
        {/* <div className="space-y-4 h-[60vh] overflow-y-auto">
          {allUsers?.map((user) => (
            <div key={user._id} className="flex gap-8 border-b border-gray-100 mb-2">
              <img
                className="h-10 w-10 rounded-full border border-gray-300"
                src={user?.profileImageUrl || "/default-avatar.png"}
                alt="User"
              />
              <div className="flex-1">
                <p className="font-medium text-gray-800">{user?.name}</p>
                <p>{user?.email}</p>
              </div>

              <input type="checkbox"
              checked={tempSelectedUser.includes(user._id)}
              onChange={()=>toggleUserSelection(user._id)}
              className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded-sm outline-none mr-4"
              
              />
              
            </div>
          ))}
        </div> */}
        <div className="space-y-4 h-[60vh] overflow-y-auto">
  {allUsers?.map((user) => (
    <div key={user._id} className="flex gap-8 border-b border-gray-100 mb-2">
      {user?.profileImageUrl ? (
        <img
          className="h-10 w-10 rounded-full border border-gray-300 object-cover"
          src={user.profileImageUrl}
          alt="User"
        />
      ) : (
        <div className="h-10 w-10 rounded-full border border-gray-300 bg-gray-200 flex items-center justify-center text-sm font-semibold">
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>
      )}

      <div className="flex-1">
        <p className="font-medium text-gray-800">{user?.name}</p>
        <p>{user?.email}</p>
      </div>

      <input
        type="checkbox"
        checked={tempSelectedUser.includes(user._id)}
        onChange={() => toggleUserSelection(user._id)}
        className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded-sm outline-none mr-4"
      />
    </div>
  ))}
</div>

        <div className="flex justify-end gap-4 pt-4">
          <button onClick={()=>setIsModelOpen(false)} className="bg-gray-200 px-4 py-2 rounded-sm hover:bg-gray-300">CANCEL</button>
          <button onClick={handleAssign} className="bg-blue-600 text-white px-4 py-2 rounded-sm">DONE</button>
        </div>


      </Modal>
    </div>
  );
};

export default SelectedUser;
