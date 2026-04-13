import { MdDashboardCustomize } from "react-icons/md";
import { MdManageHistory } from "react-icons/md";
import { IoMdCreate } from "react-icons/io";
import { IoPeople } from "react-icons/io5";
import { IoLogOut } from "react-icons/io5";

export const SIDE_MENU_DATA=[
    {
        id:1,
        label:"DashBoard",
        icon:MdDashboardCustomize,
        path:"/admin/dashboard"

    },
    {
        id:2,
        label:"Manage Task",
        icon:MdManageHistory,
        path:"/admin/managetask"

    },
    {
        id:3,
        label:"Create Task",
        icon:IoMdCreate,
        path:"/admin/createtask"

    },
    {
        id:4,
        label:"Team Members",
        icon:IoPeople,
        path:"/admin/manageuser"

    },
    {
        id:5,
        label:"Log Out",
        icon:IoLogOut,
        path:"logout"

    },
]



export const USER_SIDE_MENU_DATA =[
    {
        id:1,
        label:"DashBoard",
        icon:MdDashboardCustomize,
        path:"/user/dashboard"

    },
    {
        id:2,
        label:"My Tasks",
        icon:MdManageHistory,
        path:"/user/tasks"

    },
    {
        id:3,
        label:"Log Out",
        icon:IoLogOut,
        path:"logout"

    },
]


export const PRIORITY_DATA=[
    {label:"Low",value:"low"},
    {label:"High",value:"high"},
    {label:"Medium",value:"medium"},
]

export const STATUS_DATA=[
    {label:"Pending",value:"pending"},
    {label:"In Progress",value:"in progress"},
    {label:"Completed",value:"completed"},
]