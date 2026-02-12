import React from 'react'
import { useState } from 'react';

const Hook1 = () =>{

  // ... rest of your code
    let count = 0;
    function increase(){
        if(count<20){
            setCount(count + 1)
        }
    }
    function decrease(){
        if(count > 0){
            setCount(count - 1)
        }   
    }

  return (
    <>
    <div className='h-screen bg-gray-800 flex justify-center item-center'> 
        <div className='bg-white text-center space-y-8 px-28 rounded-2xl py-12'>
            <h1 className='text-4xl'>Count= {count}</h1>
            <div className='flex space-x-4 justify-center'>
                <button onClick={increase} className='bg-green-600 hover:bg-green-500 rounded-2xl font-bold text-xl px-7 py-2'>Faaaa +{" "}</button>
                <button onClick={decrease} className='bg-red-600 hover:bg-red-500 rounded-2xl font-bold text-xl px-7 py-2'>Decrement -{" "}</button>
            </div>

        </div>
    </div>
    </>
  );
};

export default Hook1 