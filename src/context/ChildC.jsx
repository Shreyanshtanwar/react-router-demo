import React from 'react'
import ChildD from './ChildD'

const ChildC = (props) => {
  return (
    <>
    <ChildD name = {props.name}/>
    </>
  )
}

export default ChildC