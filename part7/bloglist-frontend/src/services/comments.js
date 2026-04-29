import axios from 'axios'
const baseUrl = '/api/blogs'

export const getComments = (blog) => {
  const request = axios.get(`${baseUrl}/${blog.id}/comments`)
  return request.then((res) => res.data)
}

export const postComment = ({ newComment, blog }) => {
  const request = axios.post(`${baseUrl}/${blog.id}/comments`, newComment)
  return request.then((res) => res.data)
}
