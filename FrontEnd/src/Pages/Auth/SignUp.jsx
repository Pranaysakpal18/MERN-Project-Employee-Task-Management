import React, { useState } from "react";
import AuthLayout from "../../components/AuthLayout";
import { IoPeopleSharp } from "react-icons/io5";
import { FaEyeSlash } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import { validateEmail } from "../../utils/helper";
import ProfilePhotoSelector from "../../components/ProfilePhotoSelector";
import axiosInstance from "../../utils/axiosInstance";

import uploadImage from "../../utils/uploadImage";

const SignUp = () => {
  const navigate=useNavigate()
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [profilePic, setProfilePic] = useState(null);
  const [adminInviteToken, setAdminInviteToken] = useState("");
  const [showAdminInviteToken, setShowAdminInviteToken] = useState(false);

  const HandleSubmit = async (e) => {
    e.preventDefault(); // Please Read About this.

    let profileImageUrl=""

    if (!fullname) {
      setError("Please Enter Full Name");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please Enter Valid Email Address");
      return;
    }

    if (!password) {
      setError("Please enter Password");
      return;
    }

    setError(null);

    //SignUp Api Call
    try {
      //upload Profile Pic If Present
      if(profilePic){
        const imageUploadResponse=await uploadImage(profilePic)
        profileImageUrl=imageUploadResponse.imageUrl || ""

      }


      const response = await axiosInstance.post("/auth/sign-up", {
        name: fullname,
        email,
        password,
        profileImageUrl,
        adminJoinCode: adminInviteToken,
      });

      if(response.data){
        navigate("/login")
      }
      console.log("Sign up Successfully", response.data);
    } catch (error) {
      console.log("Full Signup error:",error);
      console.log("Error response:",error?.response);
      console.log("error data:",error?.response?.data)
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        setError(error.response.data.message)
      }else{
        setError(error.message || "Something Wnt Wrong")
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

              <h1 className="mt-4 font-bold text-2xl">JOIN PROJECT FLOW</h1>
              <p className="mt-2 font-light text-sm">
                Start managing your project efficiently
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={HandleSubmit} className="space-y-6">
              <ProfilePhotoSelector
                image={profilePic}
                setImage={setProfilePic}
              />

              <div className="flex flex-col mb-4">
                <label
                  className="mb-1 font-semibold text-gray-600"
                  htmlFor="email"
                >
                  FULL NAME
                </label>
                <input
                  id="fullname"
                  className="w-full px-3 py-2 border border-gray-400 focus:outline-none"
                  type="text"
                  placeholder="Enter Your Name"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col mb-4">
                <label
                  className="mb-1 font-semibold text-gray-600"
                  htmlFor="email"
                >
                  EMAIL ADDRESS
                </label>
                <input
                  className="w-full px-3 py-2 border border-gray-400 focus:outline-none"
                  type="email"
                  placeholder="abc@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col mb-4">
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

              <div className="flex flex-col mb-4">
                <label
                  className="mb-1 font-semibold text-gray-600"
                  htmlFor="email"
                >
                  ADMIN INVITE TOKEN
                </label>
                <div className="relative">
                  <input
                    className="w-full px-3 py-2 border border-gray-400 focus:outline-none focus:border-blue-500"
                    type={showAdminInviteToken ? "text" : "password"}
                    placeholder="•••••"
                    value={adminInviteToken}
                    onChange={(e) => setAdminInviteToken(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowAdminInviteToken(!showAdminInviteToken)
                    }
                    className="absolute hover:text-gray-400 inset-y-0 flex items-center pr-3 ml-88 focus:border-blue-500"
                  >
                    {showAdminInviteToken ? <FaEyeSlash /> : <IoEyeSharp />}
                  </button>
                </div>
              </div>

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <button
                className="w-full bg-blue-600 text-white p-2 cursor-pointer hover:bg-blue-800 uppercase"
                type="submit"
              >
                Sign up
              </button>
            </form>
            <div className="mt-4 text-center">
              <p>
                Already have an account ?
                <Link className="text-blue-500 ml-2" to={"/login"}>
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default SignUp;
