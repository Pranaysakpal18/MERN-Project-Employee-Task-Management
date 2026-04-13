import React from "react";
import StatCard from "./StatCard";

const UserCard = ({ userInfo }) => {
  return (
    <div className="p-2 bg-white rounded-xl shadow-md shadow-gray-100 border border-gray-200/50">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={userInfo?.profileImageUrl}
            alt={userInfo?.name}
            className="h-12 w-12 rounded-full object-cover border-2 border-gray-500"
          />

          <div className="">
            <p className="text-lg font-medium">{userInfo?.name}</p>
            <p className="text-sm text-gray-500">{userInfo?.email}</p>
          </div>
        </div>
      </div>

      <div className="flex items-end gap-3 mt-5">
        <StatCard label="Pending" count={userInfo?.pendingTasks || 0} status="pending"/>
        <StatCard label="In Progress" count={userInfo?.inProgressTask || 0} status="in-Progress"/>
        <StatCard label="Completed" count={userInfo?.completedTask || 0} status="completed"/>
      </div>
    </div>
  );
};

export default UserCard;
