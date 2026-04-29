import React from 'react'
import { Link } from 'react-router-dom'
import { Navbar, Nav } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { use } from 'react'

const NavigationBar = ({ user, logoutUser }) => {

  const navigate = useNavigate()

  const padding = {
    padding: 5
  }

  const handleLogout = () => {
    logoutUser()
    navigate('/login')
  }
  
  return (
      <Navbar collapseOnSelect expand='lg' bg='dark' variant='dark'>
        <Navbar.Toggle aria-controls='responsive-navbar-nav' />
        <Navbar.Collapse id='responsive-navbar-nav'>
          <Nav className='me-auto'>
            <Nav.Link href='#' as='span'>
              <Link style={padding} to='/blogs'>
                blogs
              </Link>
            </Nav.Link>
            <Nav.Link href='#' as='span'>
              <Link style={padding} to='/users'>
                users
              </Link>
            </Nav.Link>
            <Nav.Link href='#' as='span'>
              {user ? (
                <em style={padding}>{user.username} logged in <button onClick={handleLogout}>Logout</button></em>
              ) : (
                <Link style={padding} to='/login'>
                  login
                </Link>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>
  )
}

export default NavigationBar
