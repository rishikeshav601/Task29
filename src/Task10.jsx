import React, { useState } from 'react'

const Task10 = () => {
    const [page, setPage] = useState("Home") ;
  return (
    <div>
        <button onClick={() => setPage("Home")}>Home</button>
        <button onClick={() => setPage("About")}>About</button>
        <h2>{page === "Home" ? "Home page" : "About page"}</h2>
    </div>
  )
}

export default Task10
