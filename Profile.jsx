import axios from 'axios'
import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Profile() {
    const navigate = useNavigate()
    const [profile, setProfile] = useState(null)
    const [followers, setFollowers] = useState([])
    useEffect(() => {
        axios.get('http://localhost:4000/profile')
        .then(data=>{setProfile(data.data); console.log(data.data)} )
        .catch(err => {
            console.error("Error fetching profile:", err)
        })
        axios.get('http://localhost:4000/following')
        .then(data=>{setFollowers(data.data); console.log(data)} )
        .catch(err => {
            console.error("Error fetching Followers:", err)
        })
    },[])
return (
    <div className='m-5'>
        {profile ? (
            <div>
                <img className="profile rounded-circle" src={profile.profilePic} alt="Profile" />
                <h2 style={{display:"inline", marginLeft:"30px"}}>{profile.username}</h2>
                <div style={{display:"inline", marginLeft:"30px", marginTop:"-30px"}}>
                    <button className='profile_butt' onClick={()=>navigate(`/accounts/edit`)}>Edit Profile</button>
                    <button className='profile_butt'>View Archives</button>
                </div>
                <i className="bi bi-gear" style={{fontSize:"20px", cursor:"pointer"}}></i>
                <div className='profile_stats'>
                    <p style={{marginTop:"20px", fontSize:"22px", cursor:"pointer", display:"inline"}}>0 <p style={{display:"inline"}}>Posts</p></p>
                  <div>  <p style={{marginTop:"20px", fontSize:"22px", display:"inline", marginRight:"7px"}}>0</p>
                    <p style={{marginTop:"20px", fontSize:"22px", cursor:"pointer", display:"inline"}}>Followers</p></div>
                   <div> <p style={{marginTop:"20px", fontSize:"22px", marginRight:"-85px", display:"inline",  marginRight:"7px"}}>{followers.length}</p>
                    <p style={{marginTop:"20px", fontSize:"22px", cursor:"pointer", display:"inline"}} onClick={()=>navigate(`/accounts/following`)}>Following</p></div>
                </div>
                <p style={{marginTop:"1px",marginBottom:"-27px", fontSize:"25px"}}><b>{profile.name}</b></p>
                <p style={{marginTop:"30px",  fontSize:"19px"}}>{profile.bio}</p>
                <hr style={{marginTop:"25px"}}/>
            </div>
        ) : (
            <p>Loading profile...</p>
        )}
    </div>
)
}

export default Profile