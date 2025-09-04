import React from 'react'

const Task8 = () => {
    const fruits=['banana', 'apple', 'melon']
  return (
    <ul>
        {fruits.map((fruit, index)=>(
            <li key={index}>{fruit}</li>
        ))}
    </ul>
  )
}

export default Task8
