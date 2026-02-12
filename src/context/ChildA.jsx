import React from 'react'
import ChildB from './ChildB'
import { useContext } from 'react'

const ChildA = (props) => {
  return (
    <>
    <ChildB name = {props.name}/>
    </>
    
  )
}

export default ChildA