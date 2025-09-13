import axios from 'axios';
import React, { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Signup = () => {

  const [username,setUserName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate()

  const handleRegister=async(e)=>{
    e.preventDefault();
    try{
      const {data} = await axios.post("http://localhost:4001/user/signup",{
        username,
        email,
        password
      },{
        withCredentials:true
      })
      console.log(data);
      toast.success(data.message||"User registered successfull.");
      localStorage.setItem("jwt",data.token);
      navigate("/login");
      setUserName("");
      setEmail("");
      setPassword("");
    }catch(err){
      const errorMessage =
      err.response?.data?.error ||
      err.response?.data?.message ||
      "Something went wrong. Please try again.";

      const finalMessage = Array.isArray(errorMessage)
      ? errorMessage.join(", ")
      : errorMessage;

    toast.error(finalMessage);
    }
  }

  return (
    <div>
      <div className='flex h-screen items-center  justify-center bg-gray-100'>
        <div className='w-full max-w-md p-8 bg-white rounded-lg shadow-lg'>
          <h1 className='text-2xl font-semibold mb-5 text-center'>Sign Up.</h1>
          <form onSubmit={handleRegister}>
            {/* for username */}
            <div className="mb-4 ">
              <label className='block mb-2 font-semibold'>Username</label>
              <input className='w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500'
               type="text"
               placeholder='Type username'
               value={username}
               onChange={(e)=>setUserName(e.target.value)}/>
            </div>
            <div className="mb-4 ">
              {/*  or email */}
              <label className='block mb-2 font-semibold'>Email</label>
              <input className='w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500' 
              type="email" 
              placeholder='Type email'
              value={email}
              onChange={(e)=>setEmail(e.target.value)}/>
            </div>
            {/* for password */}
            <div className="mb-4 ">
              <label >Password</label>
              <input className='w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500'
               type="password"
               placeholder='Type password'
               value={password}
               onChange={(e)=>setPassword(e.target.value)}/>
            </div>
            <button type='submit' className='w-full p-3 bg-blue-600 text-white hover:bg-blue-900 duration-300 rounded-xl font-semibold'>SignUp</button>
            <p className='mt-4 text-center text-gray-600'>Already have an account? <Link to="/login" className='text-blue-600 hover:underline'>Login</Link></p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Signup
