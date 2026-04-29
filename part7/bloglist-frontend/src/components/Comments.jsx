import React from 'react'
import { getComments } from '../services/comments'
import { useQuery } from '@tanstack/react-query'
import CommentForm from './CommentForm'
import { ListGroup } from 'react-bootstrap'

const Comments = ({ blog }) => {
  if (!blog) {
    return null
  }

  const commentsQuery = useQuery({
    queryKey: ['comments'],
    queryFn: () => getComments(blog),
  })

  if (commentsQuery.isError) {
    return <div>Blogs are not available due to problems with the server</div>
  }

  if (commentsQuery.isLoading) {
    return <div>loading data...</div>
  }

  const comments = commentsQuery.data

  return (
    <div>
      <CommentForm blog={blog} />
      <h2>Comments</h2>
      <ListGroup>
        {comments.map((comment) => (
          <ListGroup.Item key={comment.id}>{comment.comment}</ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  )
}

export default Comments
