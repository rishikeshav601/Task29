import React from 'react'

const Task7 = () => {
    const numbers=[1,2,3,4,5]
  return (
    <ul>
        {numbers.map((num) =>(
            <li key={num}>{num}</li>
        ))}
    </ul>
  )
}

export default Task7
