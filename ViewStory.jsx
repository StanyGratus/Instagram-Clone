import React from 'react'
import { Link, useParams} from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function ViewStory() {
    const {id,tot}=useParams()
    const [story, setStory] = useState(null)
    const navigate = useNavigate()
    useEffect(() => {
        fetch(`http://localhost:4000/stories/${id}`)
            .then(data => data.json())
            .then(data => {
                setStory(data)
                console.log(data)
            })
            .catch(err => {
                console.log("Error fetching story:", err)
            })
    }, [id])
    if(id>tot || id<1){
        navigate('/')
    }
  return (
    <div>
        {story ? <div className='d-flex justify-content-center align-items-center'>
             <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}><i class="storyarrow bi bi-arrow-left-circle-fill"></i></Link> 
            <div><div style={{ display: "flex", alignItems: "flex-start" }}>
                 <img className="dp rounded-circle" src={story.user.profilePic} alt={story.user.username} style={{display:"inline-block"}}/>
                <h5 style={{display:"inline-block",marginLeft:"12px",marginTop:"18px"}}>{story.user.username}</h5>
            </div>
                 <img className="vh-100 " src={story.image} alt={story.user.username} style={{marginTop:"8px"}}/>  </div>
                <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}`}><i class="storyarrow bi bi-arrow-right-circle-fill"></i></Link> 
        </div> : <p>Loading story...</p>}
    </div> 
  )
}

export default ViewStory