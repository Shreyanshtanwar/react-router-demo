import React, { useState } from 'react'
import img from '../assets/image.jpeg'
import image2 from '../assets/image2.jpg'
import Button from '../utility/Button'

const Image = () => {
    const [photo, setPhoto] = useState(img)
  return (
    <div className='flex flex-col justify-center items-center py-15 gap-5 bg-amber-300'>
        <img src={photo} className='w-100' />
        <Button name={"Change Image 1"} onClick={()=> setPhoto(photo === img ? image2 : img)} audio="/Faaa.mp4"/>
        <Button name={"Change Image 2"} onClick={()=> setPhoto(photo === img ? image2 : img)} audio="/Baigen.mp4"/>
    </div>
  )
}

export default Image