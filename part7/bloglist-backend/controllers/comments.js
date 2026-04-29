const commentsRouter = require('express').Router({ mergeParams: true })
const Comment = require('../models/comment')
const Blog = require('../models/blog')

commentsRouter.get('/', async (request, response) => {
    const blog = await Blog.findById(request.params.id)
  const blogs = await Comment.find({ blog: blog }).populate('blog', { comment: 1 })
  return response.json(blogs)
})

commentsRouter.post('/', async (request, response) => {
  const body = request.body

  const blog = await Blog.findById(request.params.id)

  const comment = new Comment({
    comment: body.comment,
    blog: blog.id
  })

  const savedComment = await comment.save()
  blog.comments = blog.comments.concat(savedComment._id)
  await blog.save()

  return response.status(201).json(savedComment)
})

module.exports = commentsRouter