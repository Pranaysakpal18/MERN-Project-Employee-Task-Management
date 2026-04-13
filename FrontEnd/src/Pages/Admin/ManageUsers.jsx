import React, { useEffect, useState } from "react";
import DashBoardLayout from "../../components/DashBoardLayout";
import axiosInstance from "../../utils/axiosInstance";
import { FaFileAlt } from "react-icons/fa";
import UserCard from "../../components/UserCard";
import toast from "react-hot-toast"

const ManageUsers = () => {
  const [allUsers, setAllUsers] = useState([]);

  const getAllUsers = async () => {
    try {
      const response = await axiosInstance.get("/users/get-users");

      if (response.data?.length > 0) {
        setAllUsers(response.data);
      }
      console.log(response.data);
    } catch (error) {
      console.log("Something Wrong", error);
    }
  };

  const DownloadReport = async() => {
    try {
      const response=await axiosInstance.get("/exel/export/users",{
        responseType:"blob",
      })

      //Create a url for the blob
      const url=window.URL.createObjectURL(new Blob([response.data]))
      const link=document.createElement("a")

      link.href=url

      link.setAttribute("download","user_details.xlsx")
      document.body.appendChild(link)

      link.click()

      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      toast.success("Downloading...")
    } catch (error) {
      console.log(error)
      toast.error("Error Downloading Report Try Again")
      
    }
  };

  useEffect(() => {
    getAllUsers();

    return () => {};
  }, []);

  return (
    <DashBoardLayout activeMenu={"Team Members"}>
      <div className="flex justify-between items-center mt-4">
        <div>
          <h2 className="text-center text-2xl font-bold mt-2">Team Members</h2>
        </div>

        <div className="flex flex-row">
           <button onClick={DownloadReport} className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 cursor-pointer">
      <span>Download Report</span>
      <FaFileAlt />
    </button>
        </div>
        
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {allUsers?.map((user)=>(
          <UserCard key={user._id} userInfo={user}/>
        ))}
      </div>
    </DashBoardLayout>
  );
};

export default ManageUsers;
