import React from 'react'
import Stories from './Stories'
import Posts from './Posts'

function Feed() {
  return (
    <div  className="p-3"
  style={{
    width: "100%",
    minWidth: "300px",
    height: "100vh",
    overflowY: "auto",
  }}>
        <Stories/>
        <Posts/>
    </div>
  )
}

export default Feed