import { useNavigate } from 'react-router-dom'  
function Sidebar() {
  const navigate = useNavigate()
  return (
    <div className="border-end p-3"
  style={{
    width: "25%",
    minWidth: "200px",
    height: "100vh",
    overflowY: "auto",
    backgroundColor: "#fff",
  }}>
      <div className='sidebar postion-fixed d-flex flex-column gap-3'>
          <img className="logo-text"src=".\assets\5a4e432a2da5ad73df7efe7a.png" />
          <div><i className="bi bi-house-door"></i>Home</div>
          <div><i className="bi bi-search-heart"></i>Search</div>
          <div><i className="bi bi-file-play"></i>Reels</div>
          <div><i className="bi bi-plus-square-dotted"></i>Create</div>
          <div><i className="bi bi-chat"></i>Messages</div>
          <div><i className="bi bi-bell-fill"></i>Notifications</div>
          <div onClick={()=>navigate(`/profile`)}><i className="bi bi-person-fill"></i>Profile</div>
      </div>
       <div className='bottom_icons position-fixed bottom-0 d-flex flex-column gap-3 mb-3'>
          <div><i className="bi bi-threads"></i>Threads</div>
          <div><i className="bi bi-gear"></i>Settings</div>
      </div>
    </div>
    
  )
}
// function searchtab() {
//     return(
//       <>
//       <Sidebar style={{width:"10%"}}/>
//       <div>
//         <h1>Search</h1>
//         <input type="text" placeholder="Search..." className="form-control" />
//         <linear className="my-3" />
//         <h3>Results</h3>
//       </div>
//       </>
//     )
//   }

export default Sidebar