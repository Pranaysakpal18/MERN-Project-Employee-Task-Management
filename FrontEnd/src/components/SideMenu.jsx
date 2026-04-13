import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signOut } from "../redux/Slice/userSlice";
import { SIDE_MENU_DATA, USER_SIDE_MENU_DATA } from "../utils/data";

const SideMenu = ({ activeMenu }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [sideMenuData, setSideMenuData] = useState([]);

  const { currentUser } = useSelector((state) => state.user);

  const handleClick = (route) => {
    if (route === "logout") {
      handleLogOut();
      return;
    }
    navigate(route);
  };

  const handleLogOut = async () => {
    try {
      const response = await axiosInstance.post("/auth/sign-out");

      if (response.data) {
        dispatch(signOut());
        navigate("/login");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (currentUser) {
      setSideMenuData(
        currentUser?.role === "admin" ? SIDE_MENU_DATA : USER_SIDE_MENU_DATA,
      );
    }

    return () => {};
  }, [currentUser]);

  return (
    <div className="w-64 p-6 h-full flex flex-col lg:border-r lg:border-gray-200">
      <div className="flex flex-col items-center mb-8  border-b-gray-200">
        <div className="w-20 h-20 rounded-full bg-gray-100 overflow-hidden mb-4 border-2 border-blue-200">
          <img
            src={currentUser?.profileImageUrl}
            alt="Profile-Img"
            className="w-full h-full object-cover"
          />
        </div>
        {currentUser?.role === "admin" && (
          <div className="px-2 py-1 border bg-blue-500 text-white font-semibold rounded-2xl mb-1">
            Admin
          </div>
        )}
        <h6 className="text-black">{currentUser?.name || "NAME"}</h6>
        <p>{currentUser?.email}</p>
      </div>

      <div className="flex-1 overscroll-y-auto">
        {sideMenuData.map((item) => (
          <button
            key={item.id}
            className={`w-full flex items-center gap-4 text-[15px] py-3 px-6 mb-3 cursor-pointer ${
              activeMenu === item.label
                ? "text-blue-500 bg-gradient-to-r from-blue-50/40 to-blue-100/50"
                : ""
            }`}
            onClick={()=>handleClick(item.path)}
          >
            <item.icon/>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SideMenu;
