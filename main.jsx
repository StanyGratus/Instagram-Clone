import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ViewStory from './viewstory.jsx'
import Profile from './Profile.jsx'
import Account from './Account.jsx'
import Following from './Following.jsx'
const router=createBrowserRouter([
  {
    path: '/',
    element: <App />
  },
  {
    path: '/story/:id/:tot',
    element: <ViewStory/>
  },
  {
    path: '/profile',
    element: <Profile/>
  },
  {
    path: '/accounts/edit',
    element: <Account/>
  },{
    path:'/accounts/following',
    element: <Following/>
  }
])
createRoot(document.getElementById('root')).render(
    <RouterProvider router={router}/>
)
