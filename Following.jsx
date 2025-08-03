import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'

function Following() {
    const [followers, setFollowers] = useState([])
    useEffect(() => {
        axios.get('http://localhost:4000/following')
        .then(data=>{setFollowers(data.data); console.log(data)} )
        .catch(err => {
            console.error("Error fetching Followers:", err)
        })
    },[])
     const handleunfollow=async(id)=>{
        axios.delete(`http://localhost:4000/following/${id}`)
        .then(() => {
            setFollowers(followers.filter(follower => follower.id !== id))
            alert("Unfollowed successfully")
        })
        .catch(err => console.error("Error unfollowing:", err))
    }
  return (
    <div>
        <div style={{marginTop:"50px"}}>
            <h3>Following</h3>
            <hr />
            {followers.length > 0 ? (
                followers.map((follower) => (
                    <div key={follower.id} className='d-flex align-items-center my-2'>
                        {follower.username}
                        <button className='btn btn-outline-primary ms-auto' onClick={()=>handleunfollow(follower.id)}>Unfollow</button>
                    </div>
                ))
            ) : (
                <p>No followers found.</p>
            )}
        </div>
    </div>
  )
}

export default Following