import { render, screen } from '@testing-library/react'
import Blog from './Blog'
import userEvent from '@testing-library/user-event'

describe('when blog is loaded ', () => {

    test('renders title and author, but not url and likes by default', () => {
        const blog = {
            title: 'New Blog',
            author: 'Ifan',
            url: 'myblog.com',
            likes: 5
        }
    
        render(<Blog blog={blog} />)
    
        const title = screen.queryByText('New Blog')
        expect(title).toBeDefined()
    
        const author = screen.queryByText('Ifan')
        expect(author).toBeDefined()
    
        const url = screen.queryByText('myblog.com')
        expect(url).toBeNull()
        
        const likes = screen.queryByText('6')
        expect(likes).toBeNull()
        
    })

    test('renders url and likes when toggle button clicked', async () => {
        const blog = {
            title: 'New Blog',
            author: 'Ifan',
            url: 'myblog.com',
            likes: 5
        }
    
        const mockHandler = vi.fn()
    
        render(<Blog blog={blog} toggleDetails={mockHandler}/>)
    
        const user = userEvent.setup()
        const button = screen.getByText('Show')
        await user.click(button)
    
        const url = screen.queryByText('myblog.com')
        expect(url).toBeDefined()
        
        const likes = screen.queryByText('6')
        expect(likes).toBeDefined()
    
    })
})

test('if the like button is clicked twice, the event handler is called twice', async () => {
    const blog = {
        title: 'New Blog',
        author: 'Ifan',
        url: 'myblog.com',
        likes: 5
    }
    const updateLikes = vi.fn()
    render(<Blog blog={blog} updateLikes={updateLikes}/>)

    const user = userEvent.setup()
    
    const showButton = screen.getByText('Show')
    await user.click(showButton)
    
    const likeButton = screen.getByText('Like')
    await user.click(likeButton)
    await user.click(likeButton)

    expect(updateLikes).toBeCalledTimes(2)
    

})


