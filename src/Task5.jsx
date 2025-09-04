import React from 'react'

const Task5 = () => {
    const handleChange = (e) => {
        console.log("input value", e.target.value)
    } 
  return <input type="text" onClick={handleChange} placeholder='type your msg'/>
}

export default Task5
