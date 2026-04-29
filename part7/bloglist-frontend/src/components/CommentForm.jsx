import { postComment } from '../services/comments'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNotificationDispatch } from '../NotificationContext'
import { useState } from 'react'
import { Form, Button, Alert } from 'react-bootstrap'

const CommentForm = ({ blog }) => {
  const [comment, setComment] = useState('')
  const queryClient = useQueryClient()
  const dispatch = useNotificationDispatch()

  if (!blog) {
    return null
  }

  const newCommentMutation = useMutation({
    mutationFn: postComment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments'] })
      dispatch({
        type: 'SHOW',
        payload: { message: 'Comment Was Added', messageType: 'success' },
      })
      setTimeout(() => {
        dispatch({ type: 'CLEAR' })
      }, 3000)
    },
    onError: (error) => {
        console.log(error)
    }
  })

  const handleCommentSubmission = async (event) => {
    event.preventDefault()
    const newComment = { comment: comment}
    const objectToSave = { newComment: newComment, blog: blog }
    newCommentMutation.mutate( objectToSave )
    setComment('')
  }
  return (
    <div>
      <Form onSubmit={handleCommentSubmission}>
              <Form.Group className='mb-3'>
                <Form.Label column={true}>comment</Form.Label>
                <Form.Control
                  type="text"
                  name="comment"
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                />
              </Form.Group>
              
              <Button variant="primary" type="submit">
                add comment
              </Button>
        </Form>
    </div>
  )
}

export default CommentForm
