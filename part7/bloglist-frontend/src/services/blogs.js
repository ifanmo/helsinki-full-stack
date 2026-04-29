import axios from 'axios'
const baseUrl = '/api/blogs'

let token = null

const setToken = (newToken) => {
  token = `Bearer ${newToken}`
} 

export const getBlogs = () => {
  const request = axios.get(baseUrl)
  return request.then(res => res.data)
}

export const createBlog = newBlog => {
  const config = {
    headers: { Authorization: token}
  }
  const request = axios.post(baseUrl, newBlog, config)
  return request.then(res => res.data)
}

export const updateBlog = (updatedAnecdote) => {
  const config = {
    headers: { Authorization: token }
  }
  const request = axios.put(`${baseUrl}/${updatedAnecdote.id}`, updatedAnecdote, config)
  return request.then(res => res.data)
  
}

export const deleteBlog= (blogToDelete) => {
  const config = {
    headers: { Authorization: token }
  }
  const request = axios.delete(`${baseUrl}/${blogToDelete.id}`, config)
  return request.then(res => res.data)
}

export default { setToken }