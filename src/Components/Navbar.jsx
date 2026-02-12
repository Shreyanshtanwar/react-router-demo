import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
    <div className='h-15 w-full bg-blue-900 text-white text-xl flex items-center justify-around gap-10'>
        <div className=''>
            Logo
        </div>
        <div className='flex justify-center items-center gap-15'>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/context">Context</Link>
            <Link to="/services">Services</Link>
            
        </div>
        <button>Sign-in</button>

    </div>

    </>
  )
}

export default Navbar