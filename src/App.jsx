// import Wrapper from './Components/Wrapper'
import React, { useState } from 'react'
// import { Color } from './hooks/Color' 
import Image from './hooks/Image'
// import Hook1 from './hooks/Hook1'
import Hook2 from './hooks/Hook2'
import ChildA from './context/ChildA'
import Home from './pages/Home'
import About from './pages/About'
import Context from './pages/Context'
import Services from './pages/Services'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Navbar from './Components/Navbar'


const App = () => {
  const [name, setName] = useState("Hello")

  return (
    <>
      {/* <Image/> */}
      {/* <ChildA name = {"Shreyansh"}/> */}
      <div className='h-auto w-full flex justify-center items-center flex-col'>
        {/* <Hook2/> */}
        <BrowserRouter>
          <Navbar/>
            <Routes>
              <Route path='/' element={<Home/>}/>
              <Route path='/about' element={<About/>}/>
              <Route path='/context' element={<Context/>}/>
              <Route path='/services' element={<Services/>}/>
            </Routes>
        </BrowserRouter>
        
      </div>
    </>
  )
}

export default App