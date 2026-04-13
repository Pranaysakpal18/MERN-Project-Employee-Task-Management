import React, { useState } from "react";
import AuthLayout from "../../components/AuthLayout";
import { IoPeopleSharp } from "react-icons/io5";
import { FaEyeSlash } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import { validateEmail } from "../../utils/helper";
import axiosInstance from "../../utils/axiosInstance";
import { useDispatch, useSelector } from "react-redux";
import {
  signInFailure,
  signInStart,
  signInSuccess,
} from "../../redux/Slice/userSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);

  const { loading } = useSelector((state) => state.user);

  const HandleSubmit = async (e) => {
    e.preventDefault(); // Please Read About this.
    console.log("Form Submitted");

    if (!validateEmail(email)) {
      setError("Please Enter Valid Email Address");
      return;
    }

    if (!password) {
      setError("Please enter Password");
      return;
    }

    setError(null);

    //Login Api Call
    try {
      dispatch(signInStart());

      const response = await axiosInstance.post("/auth/sign-in", {
        email,
        password,
      });
      console.log(response.data);

      if (response.data.role === "admin") {
        dispatch(signInSuccess(response.data));
        navigate("/admin/dashboard");
      } else {
        dispatch(signInSuccess(response.data));
        navigate("/user/dashboard");
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
        dispatch(signInFailure(error.response.data.message));
      } else {
        setError("Something Went Wrong Please Try Again");
        dispatch(signInFailure("Something went wrong Please Try Again"));
      }
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
          {/* Gradient top border*/}
          <div className="h-2 bg-linear-to-r from-blue-600 to-blue-400"></div>

          <div className="p-8">
            {/* Logo And Title */}
            <div className="text-center mb-8">
              <div className="flex justify-center">
                <div className="bg-blue-100 p-3 rounded-full">
                  <IoPeopleSharp className="text-4xl text-blue-600" />
                </div>
              </div>

              <h1 className="mt-4 font-bold text-2xl">LOGIN DASHBOARD</h1>
              <p className="mt-2 font-light text-sm">
                Manage Your Project Efficiently
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={HandleSubmit} className="space-y-6">
              <div className="flex flex-col mb-4">
                <label
                  className="mb-1 font-semibold text-gray-600"
                  htmlFor="email"
                >
                  EMAIL ADDRESS
                </label>
                <input
                  className="w-full px-3 py-2 border border-gray-400 focus:outline-none"
                  type="text"
                  placeholder="abc@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col mb-5">
                <label
                  className="mb-1 font-semibold text-gray-600"
                  htmlFor="password"
                >
                  PASSWORD
                </label>{" "}
                {/* Read About This*/}
                <div className="relative">
                  <input
                    className="w-full px-3 py-2 border border-gray-400 focus:outline-none focus:border-blue-500"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    placeholder="•••••"
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute hover:text-gray-400 inset-y-0 flex items-center pr-3 ml-88 focus:border-blue-500"
                  >
                    {showPassword ? <FaEyeSlash /> : <IoEyeSharp />}
                  </button>
                </div>
              </div>

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <button
                className="w-full bg-blue-600 text-white p-2 cursor-pointer hover:bg-blue-800"
                type="submit"
                disabled={loading}
              >
                {loading ? "LOADING" : "LOG IN"}
              </button>
            </form>
            <div className="mt-4 text-center">
              <p>
                Don't Have Account ?
                <Link className="text-blue-500 ml-2" to={"/signup"}>
                  sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;
