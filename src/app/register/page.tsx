"use client";
import {useState} from "react";
import { tokenStore } from "@/utils/store.js";
import axios from "axios";

const Register = () => {
  const [formData, setFormData] = useState({});
  const store = tokenStore();
  const handleFormData = (field : string, value : string) => {
    setFormData(prevState => ({
      ...prevState,
      [field]: value
    }));
  };

  const handleRegister = async () => {
    try {
      const data = await axios.post('https://ilkinibadov.com/api/v1/auth/signup', formData);
      store.setAccessToken(data.accessToken);
      store.setRefreshToken(data.refreshToken);
    } catch (error) {
      console.error('Login error:', error);
    }
  }

  return (
    <div className="w-full h-screen flex justify-center items-center text-2xl font-bold">
      <div className="border-[1px] flex-col gap-4 p-4 flex">
        <input placeholder="Email" className="border-[1px]" type="email" onChange={(e) => {
          handleFormData("email", e.target.value);
        }}/>
        <input placeholder="Password" className="border-[1px]" type="password" onChange={(e) => {
          handleFormData("password", e.target.value);
        }} />
        <input placeholder="FirstName" className="border-[1px]" type="text" onChange={(e) => {
          handleFormData("firstName", e.target.value);
        }} />
        <input placeholder="LastName" className="border-[1px]" type="text" onChange={(e) => {
          handleFormData("lastName", e.target.value);
        }} />
        <button
          onClick={() => {
            handleRegister();
            console.log(formData);
          }}
        >
          Click
        </button>
      </div>
    </div>
  );
};

export default Register;
