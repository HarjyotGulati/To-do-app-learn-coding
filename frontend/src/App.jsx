import React from 'react'
import Home from './components/Home'
import Login from './components/Login'
import Signup from './components/Signup'
import {Routes, Route, Navigate } from 'react-router-dom'
import Pagenotfound from './components/Pagenotfound'
import toast, { Toaster } from 'react-hot-toast'


const App = () => {
  const token = localStorage.getItem("jwt");
  return (
    <div>
      <Routes>
        <Route path='/' element={token?<Home/>:<Navigate to={"/login"}/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/singup' element={<Signup/>} />
        <Route path='*' element={<Pagenotfound/>} />
      </Routes>
      <Toaster/>
    </div>
  )
}

export default App

