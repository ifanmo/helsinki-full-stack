import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Togglable from './Togglable'
import BlogForm from './BlogForm'
import { Table } from 'react-bootstrap'

const Blogs = ({ blogs }) => {
  if (!blogs) {
    return null
  }

  const blogFormRef = useRef()

  return (
    <div>
      <h1>Blogs</h1>
      <Togglable buttonLabel='New Blog' ref={blogFormRef}>
        <BlogForm />
      </Togglable>
      <br />
      <Table striped>
        <tbody>
          {blogs
            .sort((a, b) => a.likes - b.likes)
            .map((blog) => (
              <tr key={blog.id}>
                <td>
                  <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
                </td>
                <td>
                  {blog.author ? blog.author : 'no author'}
                </td>
              </tr>
            ))}
        </tbody>
      </Table>
    </div>
  )
}

export default Blogs
