import Sidebar from './Sidebar'
import Feed from './feed'
import Suggestions from './Suggestions'

function App() {
  return (
    <div  className="d-flex flex-row"
  style={{
    height: "100vh",
   // overflow: "hidden",
    width: "100%",
  }}>
        <div className='w-21'><Sidebar/></div>
        <div className='w-50 '><Feed/></div>
        <div className='w-30'><Suggestions/></div>
    </div>
  )
}

export default App