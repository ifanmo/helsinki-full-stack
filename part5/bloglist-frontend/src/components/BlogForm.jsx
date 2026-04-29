import React from 'react'
import { useState } from 'react'
import PropTypes from 'prop-types'


const BlogForm = ({ createBlog }) => {

    const[title, setTitle] = useState('')
    const[author, setAuthor] = useState('')
    const[url, setUrl] = useState('')

    const handleBlogSubmission = async(event) => {
        event.preventDefault()
        createBlog({
            title,
            author,
            url
        })
        setTitle('')
        setAuthor('')
        setUrl('')
    } 
    
    return (
    <div className='formDiv'>
    <h2>Create New</h2>
      <form onSubmit={handleBlogSubmission}>
        <div>
          Title
          <input
          data-testid='title'
            type='text'
            value={title}
            name='Title'
            id='title-input'
            onChange={event => setTitle(event.target.value)}
          />
        </div>
        <div>
          Author
          <input
          data-testid='author'
            type='text'
            value={author}
            name='Author'
            id='author-input'
            onChange={event => setAuthor(event.target.value)}
          />
        </div>
        <div>
          Url
          <input
          data-testid='url'
            type='text'
            value={url}
            name='Url'
            id='url-input'
            onChange={event => setUrl(event.target.value)}
          />
        </div>
        <button type='submit'>Create</button>
      </form>
    </div>
  )
}

BlogForm.propTypes = {
  createBlog: PropTypes.func.isRequired
}

export default BlogForm