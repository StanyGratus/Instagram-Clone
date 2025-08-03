import React, { use } from 'react'
import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Stories() {
  const [stories, setStories] = React.useState([])
  const navigate = useNavigate()
  let tot=0
  useEffect(() => {
    fetch('http://localhost:4000/stories').then(data=>data.json())
    .then(data => {
      setStories(data)
    }).catch(err => {
      console.error("Error fetching stories:", err)
    })
  })
  return (
    <div className='stories-container d-flex'>
     <div className='d-none'> {tot=stories.length}</div>
      <div className='' > <img className='story-dp rounded-circle gradient-border' src=".\assets\Stany.jpg" />
      <p className='text-truncate' style={{width:"50px"}}>My Story</p></div> 
      {stories.length > 0 ? (
        stories.map((story)=>(
          <div key={story.id} className='mx-1' onClick={()=>navigate(`/story/${story.id}/${tot}`)}>
            <div className='gradient-border' >
            <img src={story.user.profilePic} alt={story.name} className='story-dp rounded-circle' /></div>
            <p className='text-truncate' style={{width:"50px"}}>{story.user.username}</p>
          </div>
        ))
      ):(<p>Loading stories...</p>)}
    </div>
  )
}

export default Stories