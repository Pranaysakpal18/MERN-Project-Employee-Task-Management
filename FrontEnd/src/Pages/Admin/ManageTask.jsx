import React, { useEffect, useState } from "react";
import DashBoardLayout from "../../components/DashBoardLayout";
import axiosInstance from "../../utils/axiosInstance";
import { Navigate, useNavigate } from "react-router-dom";
import TaskStatusTabs from "../../components/TaskStatusTabs";
import { MdCloudDownload } from "react-icons/md";
import TaskCard from "../../components/TaskCard";
import toast from "react-hot-toast";

const ManageTask = () => {
  const [alltask, setAllTasks] = useState([]);
  const [tabs, setTabs] = useState([]);
  const [filterStatus, setFilterStatus] = useState("All");

  const navigate = useNavigate();

  console.log(tabs);

  const GetAllTaks = async () => {
    try {
      const response = await axiosInstance.get("/tasks", {
        params: {
          status: filterStatus === "All" ? "" : filterStatus,
        },
      });
      if (response?.data) {
        setAllTasks(
          response.data?.tasks?.length > 0 ? response.data.tasks : [],
        );
      }

      const statusSummary = response.data?.statusSummary || {};

      const statusArray = [
        { label: "All", count: statusSummary.all || 0 },
        { label: "Pending", count: statusSummary.pendingTasks || 0 },
        { label: "In Progress", count: statusSummary.inProgressTasks || 0 },
        { label: "Completed", count: statusSummary.completedTasks || 0 },
      ];

      setTabs(statusArray);
    } catch (error) {
      console.log("Error to fetching Tasks", error);
    }
  };

  const handleClick = (taskData) => {
    navigate("/admin/createtask", { state: { taskId: taskData._id } });
  };

  const handleDownloadReport = async () => {
    try {
      const response = await axiosInstance.get("/exel/export/tasks", {
        responseType: "blob",
      });

      //Create a url for the blob
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");

      link.href = url;

      link.setAttribute("download", "tasks_details.xlsx");
      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success("Downloading...");
    } catch (error) {
      console.log(error);
      toast.error("Error Downloading Report Try Again");
    }
  };

  useEffect(() => {
    GetAllTaks(filterStatus);
    return () => {};
  }, [filterStatus]);

  return (
    <DashBoardLayout activeMenu={"Manage Task"}>
      <div className="my-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
          <div className="flex items-center justify-between gap-4 w-full md:w-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              My Tasks
            </h2>

            <button
              onClick={handleDownloadReport}
              className="md:hidden px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium shadow-sm hover:shadow-md"
              type="button"
            >
              Download
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <TaskStatusTabs
              tabs={tabs}
              activeTab={filterStatus}
              setActiveTab={setFilterStatus}
            />

            <button
              onClick={handleDownloadReport}
              className="hidden md:flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-200 font-medium shadow-md active:scale-95 cursor-pointer"
            >
              <MdCloudDownload className="text-2xl" /> Download Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {alltask.length ===0 ? (
            <div className="col-span-full text-center py-10">
              <p className="text-gray-500">No Task found.</p>

            </div>

          ):(
            alltask?.map((item, index) => (
            <TaskCard
              key={item._id}
              title={item.title}
              description={item.description}
              priority={item.priority}
              status={item.status}
              progress={item.progress}
              createdAt={item.createdAt}
              dueDate={item.dueDate}
              assignedTo={item.assignedTo?.map((item) => item.profileImageUrl)}
              attachments={item.attachments?.length || 0}
              completedTodoCount={item.completedTodoCount || 0}
              todoChecklist={item.todochecklist || []}
              onClick={() => handleClick(item)}
            />
          ))

          )}
          
        </div>
      </div>
    </DashBoardLayout>
  );
};

export default ManageTask;
