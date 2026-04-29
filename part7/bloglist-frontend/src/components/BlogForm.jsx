import React from 'react'
import { useState } from 'react'
import { useNotificationDispatch } from '../NotificationContext'
import { createBlog } from '../services/blogs'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Form, Button } from 'react-bootstrap'

const BlogForm = () => {
  const dispatch = useNotificationDispatch()
  const queryClient = useQueryClient()

  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const newBlogMutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
      dispatch({
        type: 'SHOW',
        payload: { message: 'New Blog Was Added', messageType: 'success' },
      })
      setTimeout(() => {
        dispatch({ type: 'CLEAR' })
      }, 3000)
    },
  })

  const handleBlogSubmission = async (event) => {
    event.preventDefault()
    newBlogMutation.mutate({ title, author, url, likes: 0 })
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <div className='formDiv'>
      <h2>Create New</h2>
      <Form onSubmit={handleBlogSubmission}>
        <Form.Group className='mb-3'>
          <Form.Label column={true}>title</Form.Label>
          <Form.Control
            type='text'
            name='title'
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </Form.Group>
        <Form.Group className='mb-3'>
          <Form.Label>author</Form.Label>
          <Form.Control
            type='text'
            name='author'
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
          />
        </Form.Group>
        <Form.Group className='mb-3'>
          <Form.Label>url</Form.Label>
          <Form.Control
            type='text'
            name='url'
            value={url}
            onChange={(event) => setUrl(event.target.value)}
          />
        </Form.Group>
        <Button variant='primary' type='submit'>
          create blog
        </Button>
      </Form>
    </div>
  )
}

export default BlogForm
