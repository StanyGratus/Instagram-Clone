import React, { useState,useEffect } from 'react'
//import { data } from 'react-router-dom';
import { useNavigate } from 'react-router-dom' 

function Posts() {
    const [posts, setPosts] = useState([]);
    const [selectedPostId, setSelectedPostId] = useState(null);
   // const[users, setUsers] = useState([])
    useEffect(() => {
        fetch('http://localhost:4000/posts').then((data) => data.json()).then((data) => {
            setPosts(data);
        }).catch((err) => {
            console.error("Error fetching posts:", err);
        });
},[])
function viewComments(postId) {
     setSelectedPostId(postId);
}
  return (
   <div className='d-flex justify-content-center' >
    {posts.length > 0 ? (
        <div className='my-3'>
            {posts.map((post)=>(
                <div className="my-10"key={posts.id}>
                    <div className='d-flex'>
                        <img src={post.user.profilePic} alt={post.caption} className='dp rounded-circle'style={{transform:"scale(1.3)"}} />
                        <h5 style={{marginLeft:"12px",marginTop:"18px"}}>{post.user.username}</h5>
                    </div>
                    <img src={post.image} alt={post.caption} className='post' />
                    <div>
                         <div className='d-flex gap-3'style={{marginTop:"10px"}}>
                            <i className="bi bi-heart-fill"style={{transform:"scale(1.3)"}}></i>
                            <i className="bi bi-chat"style={{transform:"scale(1.3)"}}></i>
                            <i className="bi bi-share"style={{transform:"scale(1.3)"}}></i>
                            <i className="bi bi-bookmark" style={{marginLeft:"170px",transform:"scale(1.3)"}}></i>
                        </div>
                        <p>{post.likes} Likes</p>
                        <h5 style={{marginTop:"-10px", fontSize:"large"}}>{post.caption}</h5>
                        <p style={{color:"gray", cursor:"pointer"}} onClick={()=>viewComments(posts.id)}>View all comments</p>
                        <input placeholder='Add a Comment....' className='comment_inp'/>
                        <p>{post.timestamp}</p>
                        <p></p>
                    </div>
                </div>
            ))}
        </div>
    ) : (
        <div>
            Loading posts.....
        </div>
        )
    }
    </div>
  )
}

export default Posts