import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Login from './Pages/Auth/Login'
import SignUp from './Pages/Auth/SignUp'
import DashBoard from './Pages/Admin/DashBoard'
import ManageTask from './Pages/Admin/ManageTask'
import ManageUsers from './Pages/Admin/ManageUsers'
import CreateTask from './Pages/Admin/CreateTask'
import PrivateRoute from './Routes/PrivateRoute'
import MyTasks from './user/MyTasks'
import UserDashboard from './user/UserDashboard'
import TaskDetails from './user/TaskDetails'
import { useSelector } from 'react-redux'
import{ Toaster } from 'react-hot-toast';

const App = () => {
  return (
    <div>
    

      <BrowserRouter>
      <Routes>

        //Default Route
        <Route path='/' element={<Login/>}/>

        //Public Routes
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<SignUp/>}/>


        //Private Routes
      <Route element={<PrivateRoute allowedRoles={["admin"]}/>}>
      <Route path='/admin/dashboard' element={<DashBoard/>}/>
      <Route path="/admin/managetask" element={<ManageTask/>}/>

      <Route path='/admin/manageuser' element={<ManageUsers/>}/>

      <Route path='/admin/createtask' element={<CreateTask/>}/>
      </Route>

       {/* Use Routes*/}
       <Route element={<PrivateRoute allowedRoles={["user"]}/>}>
       <Route path='/user/dashboard' element={<UserDashboard/>}/>
       <Route path='/user/tasks' element={<MyTasks/>}/>
       <Route path='/user/task/:id' element={<TaskDetails/>}/>


       </Route>


       {/*Defaul Route */}
       <Route path='/' element={<Root/>}/>




      </Routes>
      
      </BrowserRouter>
       <Toaster/>
       </div>
      
    
  )
}

export default App




const Root=()=>{
  const {currentUser,loading}=useSelector((state)=>state.user)

  if(!currentUser){
    return <Navigate to={"/login"}/>
  }


  return currentUser.role ==="admin" ? (
    <Navigate to={"/admin/dashboard"}/>
  ) :(
    <Navigate to={"/user/dashboard"}/>
  )
}

