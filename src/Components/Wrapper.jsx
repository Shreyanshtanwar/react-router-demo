import React from "react"

const Wrapper = ({children}) => {
  return (
    <>
    <div className='h-screen bg-gray-800 flex justify-center item-center'>
        <div className='bg-white text-center space-y-8 px-28 rounded-2xl py-12'>
            {children}
        </div>
    </div>
    </>
  )
}

export default Wrapper