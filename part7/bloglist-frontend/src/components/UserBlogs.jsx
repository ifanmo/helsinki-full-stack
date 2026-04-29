import React from 'react'
import { useParams } from 'react-router-dom'
import { ListGroup } from 'react-bootstrap'

const UserBlogs = ({ users, blogs }) => {

  const id = useParams().id
  
  const user = users.find(u => u.id === id)

  if (!user) {
    return null
  }

  return (
    <div>
      <h1>{user.name}</h1>
      <h2>added blogs</h2>
      <ListGroup>
        {blogs
          .filter((blog) => blog.user.id === id)
          .map((blog) => (
            <ListGroup.Item key={blog.id}>{blog.title}</ListGroup.Item>
          ))}
      </ListGroup>
    </div>
  )
}

export default UserBlogs
