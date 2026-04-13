import React from 'react'

const GetColors = (status) => {
    switch (status) {
    case "Pending":
      return "text-red-500";
    case "Completed":
      return "text-green-500";
    case "In Progress":
      return "text-yellow-500";
    default:
      return "text-gray-500";

    }
  
}

export default GetColors
