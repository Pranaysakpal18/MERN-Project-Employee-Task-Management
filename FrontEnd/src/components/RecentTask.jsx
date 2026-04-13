import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import momemt from "moment"

const RecentTask = ({ task }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="p-6 border-b border-gray-200 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">Recent Task</h3>

        <button
          onClick={() => navigate("/admin/managetask")}
          className="flex justify-center items-center p-2 cursor-pointer text-blue-500 hover:text-blue-700"
        >
          See More{" "}
          <span className="ml-2">
            <FaArrowRight />
          </span>
        </button>
      </div>

      <div className="p-8">
        {task?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider uppercase">
                    Task Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider uppercase">
                    Priority
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider uppercase">
                    Created At
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {task.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {item.title}
                        </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${item.status==="Completed" ? "bg-green-500 text-white" : item.status==="In Progress" ?"bg-orange-500 text-white" :"bg-gray-500 text-white"}`}>
                        {item.status}
                        </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                     <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${item.priority==="High" ? "bg-red-500 text-white" : item.priority==="Medium" ?"bg-orange-400 text-white" :"bg-green-500 text-white"}`}>
                        {item.priority}
                        </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {momemt(item.createdAt).format("MMM Do, YYYY")}
                        
                        </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-gray-500 py-8">No recent Task Found</p>
        )}
      </div>
    </div>
  );
};

export default RecentTask;
