import { useEffect } from 'react'
import blogService from './services/blogs'
import LoginForm from './components/LoginForm'
import Blogs from './components/Blogs'
import Blog from './components/Blog'
import NavigationBar from './components/NavigationBar'
import UserBlogs from './components/UserBlogs'
import Notification from './components/Notification'
import Users from './components/Users'
import loginService from './services/login'
import { useNotificationDispatch } from './NotificationContext'
import { useUserDispatch, useUserValue } from './UserContext'
import { useQuery } from '@tanstack/react-query'
import { getUsers } from './services/users'
import { getBlogs } from './services/blogs'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom'

const App = () => {
  const dispatch = useNotificationDispatch()
  const userDispatch = useUserDispatch()
  
  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedInBlogAppUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      userDispatch({ type: 'ADD', payload: user })
      blogService.setToken(user.token)
    }
  }, [])

  const loginUser = (userObject) => {
    loginService
      .login(userObject)
      .then((returnedUser) => {
        userDispatch({ type: 'ADD', payload: returnedUser })
        window.localStorage.setItem(
          'loggedInBlogAppUser',
          JSON.stringify(returnedUser)
        )
        blogService.setToken(returnedUser.token)
        
      })
      .catch((error) => {
        dispatch({
          type: 'SHOW',
          payload: {
            message: 'Incorrect Username or Password',
            messageType: 'error',
          },
        })
        setTimeout(() => {
          dispatch({ type: 'CLEAR' })
        }, 3000)
      })
  }

  const logoutUser = () => {
    window.localStorage.removeItem('loggedBlogAppUser')
    userDispatch({ type: 'CLEAR' })
  }

  const user = useUserValue()

  const usersQuery = useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
  })


  if (usersQuery.isError) {
    return <div>Users are not available due to problems with the server</div>
  }

  if (usersQuery.isLoading) {
    return <div>loading data...</div>
  }

  const users = usersQuery.data

  const blogsQuery = useQuery({
    queryKey: ['blogs'],
    queryFn: getBlogs,
  })


  if (blogsQuery.isError) {
    return <div>Blogs are not available due to problems with the server</div>
  }

  if (blogsQuery.isLoading) {
    return <div>loading data...</div>
  }

  const blogs = blogsQuery.data

  return (
    
    <div className='container'>
      <Notification />
        <Router>
          <NavigationBar user={user} logoutUser={logoutUser}/>
          <br />
          <Routes>
            <Route path='/login' element={ <LoginForm loginUser={loginUser}/>} />
            <Route path='/blogs' element={ user ? <Blogs blogs={blogs}/> : <Navigate replace to="/login" /> }/>
            <Route path='/blogs/:id' element={<Blog blogs={blogs} />}/>
            <Route path='/users' element={<Users users={users} />}/>
            <Route path='/users/:id' element={<UserBlogs users ={users} blogs={blogs}/>}/>
            
          </Routes>
        </Router>
    </div>
    
  )
}

export default App
