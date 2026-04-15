import { useState } from 'react'
import './App.css'
import Home from './pages/Home' 
import { ToastContainer, toast } from 'react-toastify';

function App() {

  return (
    <>
      <Home />
      <ToastContainer position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"/>
    </>
  )
}

export default App
