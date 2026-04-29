const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const middleware = require('../utils/middleware')
const commentsRouter = require('./comments')

blogsRouter.get('/', async (request, response) => {
  const blogs = await Blog.find({}).populate('user', { username: 1, name: 1 }).populate('comments', { comment: 1})
  return response.json(blogs)
})

blogsRouter.get('/:id', async (request, response) => {
  const blog = await Blog.findById(request.params.id)

  if (blog) {
    return response.json(blog)
  } else {
    return response.status(404).end()
  }
})

blogsRouter.post('/', middleware.userExtractor, async (request, response) => {
  const body = request.body

  const user = request.user

  const blog = new Blog({
    title: body.title,
    author: body.author,
    url: body.url,
    likes: body.likes,
    user: user.id,
  })

  const savedBlog = await blog.save()
  user.blogs = user.blogs.concat(savedBlog._id)
  await user.save()

  return response.status(201).json(savedBlog)
})

blogsRouter.put('/:id', middleware.userExtractor, (request, response, next) => {
  const body = request.body
  const user = request.user

  Blog.findByIdAndUpdate(
    request.params.id,
    {
      $set: {
        title: body.title,
        author: body.author,
        url: body.url,
        likes: body.likes,
        user: user.id,
      },
    },
    { new: true }
  )
    .then((updatedBlog) => {
      if (updatedBlog) {
        return response.json(updatedBlog)
      } else {
        return response.status(404).end()
      }
    })
    .catch((error) => next(error))
})

blogsRouter.delete('/:id', middleware.userExtractor, async (request, response) => {
  const user = request.user

  const blog = await Blog.findById(request.params.id)

  if (!(blog.user.toString() === user.id)) {
    response
      .status(401)
      .json({ error: 'you do not have permission to delete this' })
  }

  await Blog.findByIdAndDelete(request.params.id)
  return response.status(204).end()
})

blogsRouter.use('/:id/comments', commentsRouter)

module.exports = blogsRouter
