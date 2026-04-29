import React from 'react'

const User = ( { user } ) => {
  return (
    <div>name: {user.name} blogCount: {user.blogs.length} </div>
  )
}

export default User