import React from "react";

const StatCard = ({ label, count, status }) => {
  const getStatusByColor = () => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";

      case "in-progress":
        return "bg-blue-100 text-blue-800";

      case "completed":
        return "bg-green-100 text-green-800";

      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  return (
    <div
      className={`flex flex-1 text-[10px] font-medium ${getStatusByColor()} px-4 py-0.5 rounded-lg items-center gap-1`}
    >
        <span className="text-[12px] font-semibold">{count}</span> {" "}
        <span>{label}</span>
    </div>
  );
};

export default StatCard;
