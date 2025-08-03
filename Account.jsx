import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'

function Account() {
     const [profile, setProfile] = useState(null)
     useEffect(() => {
        axios.get('http://localhost:4000/profile')
        .then(data=>{setProfile(data.data); console.log(data)} )
        .catch(err => {
            console.error("Error fetching profile:", err)
        })},[])
    function HandleOnChange(e){
        setProfile(prev=>({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }
    const handleUpdate=async()=>{
        axios.put('http://localhost:4000/profile', profile)
        .then(console.log("Profile updated successfully"))
        .catch(err=>console.error("Error updating profile:", err))
    }
  return (
    <div style={{margin:"50px"}}>
        <h1>Edit Profile</h1>
        {profile ? (
        <div style={{width:"50%", marginTop:"35px"}}>
             <input
                        type="text"
                        className='form-control my-4'
                        placeholder="Change username"
                        name='username'
                        onChange={HandleOnChange}
                    />
                    <input
                        type="text"
                        className='form-control my-4'
                        placeholder="Change Profile Name"
                        name='name'
                        onChange={HandleOnChange}
                    />
                    <input
                        type="text"
                        className='form-control'
                        placeholder="Change profilePic"
                        name='profilePic'
                        onChange={HandleOnChange}
                    />
                    <input
                        type="text"
                        className='form-control my-4'
                        placeholder="Change bio"
                        name='bio'
                        onChange={HandleOnChange}
                    />
                    <button className='btn btn-primary my-3' onClick={ () => {
                        handleUpdate(); 
                        // Redirect to profile page after update
                        // You can use useNavigate from react-router-dom if needed
                        window.location.href = '/profile'} }>Update
                    </button>
        </div>):(<div>Loading...</div>)}
    </div>
  )
}

export default Account