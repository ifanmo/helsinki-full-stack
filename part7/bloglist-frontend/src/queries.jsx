import { useQuery } from '@tanstack/react-query'
import { getUsers } from './services/users'
import { getBlogs } from './services/blogs' 

export const getAllUsers = () => {
  const usersQuery = useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
  })

  console.log(JSON.parse(JSON.stringify(usersQuery)))

  if (usersQuery.isError) {
    return <div>Users are not available due to problems with the server</div>
  }

  if (usersQuery.isLoading) {
    return <div>loading data...</div>
  }

  return usersQuery.data
}

export const getAllBlogs = () => {
  const blogsQuery = useQuery({
    queryKey: ['blogs'],
    queryFn: getBlogs,
  })

  console.log(JSON.parse(JSON.stringify(blogsQuery)))

  if (blogsQuery.isError) {
    return <div>Blogs are not available due to problems with the server</div>
  }

  if (blogsQuery.isLoading) {
    return <div>loading data...</div>
  }

  return blogsQuery.data
}
