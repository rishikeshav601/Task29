import React from 'react'

const Task4 = () => {
    const sayHello = (name) => {
        alert (`Hello , ${name} !`) ;
    }
  return (
        <button onClick={() => sayHello("John")}>Click here</button>
    )
}

export default Task4
