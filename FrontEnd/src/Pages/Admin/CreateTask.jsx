import React, { useEffect, useState } from "react";
import DashBoardLayout from "../../components/DashBoardLayout";
import { useLocation, useNavigate } from "react-router-dom";
import { MdDelete } from "react-icons/md";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import SelectedUser from "../../components/SelectedUser";
import TodoListInput from "../../components/TodoListInput";
import Addattachement from "../../components/Addattachement";
import axiosInstance from "../../utils/axiosInstance";
import moment from "moment";
import toast from "react-hot-toast";
import Modal from "../../components/Modal";
import DeleteAlert from "../../components/DeleteAlert";

const CreateTask = () => {
  const location = useLocation();
  const { taskId } = location.state || {};
  const navigate = useNavigate();
  const [openDeleteAlert, setOpenDeleteAlert] = useState(false);
  const [error, setError] = useState("");

  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
    priority: "Low",
    dueDate: null,
    assignedTo: [],
    todoCheckList: [],
    attachments: [],
  });

  const [currentTask, setCurrentTask] = useState(null);
  const [loading, setLoading] = useState(false);

  //handleValueChange in this we used prevData because we donot want to touch Prev Data (Bina Chhede)
  const handleValueChange = (key, value) => {
    setTaskData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  //reset Data
  const ClearData = () => {
    setTaskData({
      title: "",
      description: "",
      priority: "Low",
      dueDate: null,
      assignedTo: [],
      todoCheckList: [],
      attachments: [],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!taskData.title.trim()) {
      setError("Title is required");
      return;
    }
    if (!taskData.description.trim()) {
      setError("description is required");
      return;
    }
    if (!taskData.dueDate) {
      setError("dueDate is required");
      return;
    }
    if (taskData.assignedTo?.length === 0) {
      setError("Task Not assigned to any member");
      return;
    }
    if (taskData.todoCheckList?.length === 0) {
      setError("add Atlest one todo Task!");
      return;
    }

    if (taskId) {
      await updateTask();
      return;
    }
    createTask();
  };

  //create Task
  const createTask = async () => {
    try {
      const todolist = taskData.todoCheckList?.map((item) => ({
        text: item,
        completed: false,
      }));
      const response = await axiosInstance.post("/tasks/create", {
        ...taskData,
        dueDate: new Date(taskData.dueDate).toISOString(),
        todoCheckList: todolist,
      });
      toast.success("Task Created Successfully!");
      ClearData();
      console.log(response.data);
    } catch (error) {
      console.log(error);
      setError(error?.response?.data?.message || "Something went wrong");
      toast.error("error creating Task!");
    }
  };

  //Update Task
  const updateTask = async () => {
    try {
      const todolist = taskData.todoCheckList?.map((item) => {
        const prevTodoChecklist = currentTask?.todoCheckList || [];
        const matchedTask = prevTodoChecklist.find(
          (task) => task.text === item,
        );

        return {
          text: item,
          completed: matchedTask ? matchedTask.completed : false,
        };
      });

      const response = await axiosInstance.put(`/tasks/${taskId}`, {
        ...taskData,
        dueDate: new Date(taskData.dueDate).toISOString(),
        todoCheckList: todolist,
      });
      console.log(response.data);
      toast.success("Task Update Successfully!");
      navigate("/admin/managetask");
    } catch (error) {
      console.log(error);
      setError(error?.response?.data?.message || "Task update failed");
    }
  };

  //get Task Info By Id
  const getTaskDetailsById = async () => {
    try {
      const response = await axiosInstance.get(`/tasks/${taskId}`);

      if (response.data) {
        const taskInfo = response.data;

        setCurrentTask(taskInfo);

        setTaskData((prevState) => ({
          ...prevState,
          title: taskInfo?.title,
          description: taskInfo?.description,
          priority: taskInfo?.priority,
          dueDate: taskInfo?.dueDate
            ? moment(taskInfo.dueDate).format("YYYY-MM-DD")
            : null,
          assignedTo: taskInfo?.assignedTo?.map((item) => item?._id) || [],
          todoCheckList:
            taskInfo?.todoCheckList?.map((item) => item?.text) || [],
          attachments: taskInfo?.attachments || [],
        }));
      }
    } catch (error) {
      console.log(error);
    }
  };

  //Delete Task By Id
  const DeleteTask = async () => {
    try {
      await axiosInstance.delete(`/tasks/${taskId}`);
      setOpenDeleteAlert(false);
      toast.success("Task Delete Successfully");
      navigate("/admin/manageTask");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (taskId) {
      getTaskDetailsById(taskId);
    }
    return () => {};
  }, [taskId]);

  return (
    <DashBoardLayout activeMenu={"Create Task"}>
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {taskId ? "Update Task" : "Create New Task"}
            </h2>

            {taskId && (
              <button
                onClick={() => setOpenDeleteAlert(true)}
                className="flex items-center gap-2 text-red-600 hover:text-red-800 cursor-pointer"
              >
                Delete Task <MdDelete />
              </button>
            )}
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/*For Task Title */}
              <div>
                <label className="block mb-2">
                  Task Name <span className="text-red-400">*</span>
                </label>
                <input
                  className="w-full px-2 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
                  type="text"
                  placeholder="Task Name"
                  value={taskData.title}
                  onChange={(e) => handleValueChange("title", e.target.value)}
                />
              </div>

              {/*For Description */}
              <div>
                <label className="block mb-2">Description</label>
                <textarea
                  className="w-full px-2 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
                  rows={4}
                  placeholder="Enter Task Description"
                  value={taskData.description}
                  onChange={(e) =>
                    handleValueChange("description", e.target.value)
                  }
                />
              </div>

              {/*For Priority And Due Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="mb-2">Priority</label>
                  <select
                    value={taskData.priority}
                    onChange={(e) =>
                      handleValueChange("priority", e.target.value)
                    }
                    className="w-full px-2 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
                  >
                    <option value="High">High</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                  </select>
                </div>

                <div className="relative">
                  <label className="mb-2">Due Date</label>
                  <div>
                    <DatePicker
                      selected={
                        taskData?.dueDate ? new Date(taskData.dueDate) : null
                      }
                      onChange={(date) => handleValueChange("dueDate", date)}
                      minDate={new Date()}
                      placeholderText="Select Due Date"
                      className="w-full px-2 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-2 block">assign To</label>
                <SelectedUser
                  SelectedUsers={taskData.assignedTo}
                  SetSelectedUser={(value) =>
                    handleValueChange("assignedTo", value)
                  }
                />
              </div>

              <div className="mt-3">
                <label className="block">TODO checkList</label>
                <TodoListInput
                  todoList={taskData?.todoCheckList}
                  setTodoList={(value) =>
                    handleValueChange("todoCheckList", value)
                  }
                />
              </div>

              <div className="mt-3">
                <label className="block">ADD Attachement</label>
                <Addattachement
                  addattachment={taskData?.attachments}
                  setaddattchments={(value) =>
                    handleValueChange("attachments", value)
                  }
                />
              </div>

              <div className="">
                <button
                  type="submit"
                  className="bg-green-600 w-full py-2 text-white hover:bg-green-700 cursor-pointer"
                >
                  {taskId ? "UPDATE TASK" : "CREATE TASK"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <Modal
        isOpen={openDeleteAlert}
        onClose={() => setOpenDeleteAlert(false)}
        title={"Delete Task"}
      >
        <DeleteAlert content="Are You Sure To Delete this Task" onDelete={()=>DeleteTask()}/>
      </Modal>
    </DashBoardLayout>
  );
};

export default CreateTask;
