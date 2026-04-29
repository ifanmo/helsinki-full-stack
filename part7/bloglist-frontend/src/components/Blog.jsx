import { useQueryClient, useMutation } from '@tanstack/react-query'
import { useNotificationDispatch } from '../NotificationContext'
import { updateBlog, deleteBlog } from '../services/blogs'
import { useParams, useNavigate } from 'react-router-dom'
import Comments from './Comments'
import CommentForm from './CommentForm'

const Blog = ({ blogs }) => {
  if (!blogs) {
    return null
  }

  const dispatch = useNotificationDispatch()

  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const id = useParams().id
  const blog = blogs.find((b) => b.id === id)

  const updateBlogMutation = useMutation({
    mutationFn: updateBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
      dispatch({
        type: 'SHOW',
        payload: { message: 'Blog Was Updated', messageType: 'success' },
      })
      setTimeout(() => {
        dispatch({ type: 'CLEAR' })
      }, 3000)
    },
  })

  const deleteBlogMutation = useMutation({
    mutationFn: deleteBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
      navigate('/blogs')
      dispatch({
        type: 'SHOW',
        payload: { message: 'Blog was Deleted', messageType: 'success' },
      })
      setTimeout(() => {
        dispatch({ type: 'CLEAR' })
      }, 3000)
    },
  })

  const likePost = () => {
    updateBlogMutation.mutate({ ...blog, likes: blog.likes + 1 })
  }

  const removeBlog = () => {
    deleteBlogMutation.mutate(blog)
  }

  return (
    <div>
      <h1>
        {blog.title} {blog.author}
      </h1>
      <p>{blog.url}</p>
      <p>{blog.likes} likes</p>
      <p>added by {blog.user.name}</p>
      <br />
      <button type="button" class="btn btn-light" onClick={likePost}>Like</button>
      <button type="button" class="btn btn-dark" onClick={removeBlog}>Delete</button>
      <Comments blog={blog} />
    </div>
  )
}

export default Blog
