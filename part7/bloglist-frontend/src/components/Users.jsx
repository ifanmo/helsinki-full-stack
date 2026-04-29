import React from 'react'

import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom'
import { Table } from 'react-bootstrap'

const Users = ( { users }) => {

  if(!users) {
    return null
  }
  
  return (
    <div>
      <h1>Users</h1>
      <Table striped>
        <thead>
          <th scope='col'></th>
          <th scope='col'>Blogs Created</th>
        </thead>
        <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td><Link to={`/users/${user.id}`}>{user.name}</Link></td>
            <td>{user.blogs.length}</td>
          </tr>
        ))}
        </tbody>
      </Table>
    </div>
  )
}

export default Users
