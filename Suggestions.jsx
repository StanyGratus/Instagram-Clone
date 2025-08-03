import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Suggestions() {
    const Navigate = useNavigate()
   const [profile, setProfile] = useState([])
   const [suggestions, setSuggestions] = useState([])
     useEffect(() => {
           fetch('http://localhost:4000/profile').then((data1) => data1.json()).then((data1) => {
               setProfile(data1);
           }).catch((err) => {
               console.error("Error fetching posts:", err);
           });

            fetch('http://localhost:4000/suggestions').then((data1) => data1.json()).then((data1) => {
               setSuggestions(data1);
           }).catch((err) => {
               console.error("Error fetching posts:", err);
           });
   },[])
   const handlefollow=async(id,username)=>{
        axios.post('http://localhost:4000/followers',{"id":id, "username":username})
        .then(alert("followed successfully"))
        .catch(err=>console.error("Error following:", err))
        setSuggestions(suggestions.filter(suggestion => suggestion.id !== id))
        // Optionally, you can also update the profile state to reflect the new follower count
   }
  return (

    <div className="suggestions border-start p-3 w-75"
  style={{
    width: "20%",
    minWidth: "200px",
    height: "100vh",
    overflowY: "auto",
    backgroundColor: "#fff",
  }}>
      <div className='d-flex' onClick={()=>Navigate(`/profile`)}>
          <img src={profile.profilePic} alt="" className='dp rounded-circle'style={{width: "40px", height: "40px", objectFit:"cover", cursor:"pointer"}} />
          <h5 style={{marginLeft:"12px",marginTop:"18px", cursor:"pointer"}}>{profile.username}</h5>
          <p className='switch'>Switch</p>
          {/* <p className="bio">{profile.bio}</p> */}
      </div>
      <div className='d-flex' style={{marginTop:"20px"}}>
        <p>Suggested for you</p>
        <b className='ms-auto'>See all</b>
      </div>
      {suggestions.length > 0 ? (
        <div className='my-3'>
            {suggestions.map((suggestion)=>(
                <div className="my-10"key={suggestions.id}>
                    <div className='d-flex'>
                       <div className="circle-image-wrapper"> <img src={suggestion.profilePic} alt={"suggested"} className=' dp rounded-circle'style={{width: "40px", height: "40px", objectFit:"cover", cursor:"pointer"}} /></div>
                        <h5 style={{marginLeft:"12px",marginTop:"18px", fontSize:"medium", cursor:"pointer"}}>{suggestion.username}</h5>
                        <h5 onClick={()=>{handlefollow(suggestion.id,suggestion.username);

                        }}className='followbtn ms-auto text-primary'>Follow</h5>
                    </div>
                </div>
            ))}
            <p style={{marginTop:"30px"}}>© 2025 Instagram from Meta</p>
        </div>
    ) : (
        <div>
            Loading Suggestions.....
        </div>
        )
    }
    </div>
  )
}

export default Suggestions