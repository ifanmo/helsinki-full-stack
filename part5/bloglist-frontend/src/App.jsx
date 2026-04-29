import { useState, useEffect, useRef } from "react";
import Blog from "./components/Blog";
import blogService from "./services/blogs";
import LoginForm from "./components/LoginForm";
import BlogForm from "./components/BlogForm";
import Notification from "./components/Notification";
import loginService from "./services/login";
import Togglable from "./components/Togglable";

const App = () => {
  const [blogs, setBlogs] = useState([]);
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    blogService.getAll().then((blogs) => {
      blogs.sort((a, b) => a.likes - b.likes)
      setBlogs(blogs)});
  }, [blogs]);

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem("loggedInBlogAppUser");
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON);
      setUser(user);
      blogService.setToken(user.token);
    }
  }, []);

  const loginUser = (userObject) => {
    loginService
      .login(userObject)
      .then((returnedUser) => {
        setUser(returnedUser);
        window.localStorage.setItem(
          "loggedInBlogAppUser",
          JSON.stringify(returnedUser)
        );
        blogService.setToken(returnedUser.token);
      })
      .catch((error) => {
        setError(true);
        setMessage("Wrong username or password");
        setTimeout(() => {
          setMessage(null);
          setError(false);
        }, 3000);
      });
  };

  const blogFormRef = useRef()

  const createBlog = (blogObject) => {
    blogFormRef.current.toggleVisibility()
    blogService
    .create(blogObject)
    .then((returnedBlog) => {
      setBlogs(blogs.concat(returnedBlog));
      setMessage(
        `A new blog ${returnedBlog.title} was added`
      );
      setTimeout(() => {
        setMessage(null);
      }, 3000);
    });
  };

  const updateLikes = (id, blogObject) => {
    blogService.update(id, blogObject).then((returnedBlog) => {
      setBlogs(blogs.map(blog => blog.id === returnedBlog.id ? returnedBlog : blog))
    })
  }

  const deleteBlog = (id, title) => {
    if (window.confirm(`Delete ${title}`)) {
      blogService.deleteItem(id)
      .then((deletedBlog) => {
        setBlogs(blogs.filter((blog) => blog.id !== deletedBlog.id))
        setMessage(`Blog was deleted`)
        setTimeout(() => {
          setMessage(null)
        }, 3000)
      })
      .catch(err => console.log(err))
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem("loggedBlogAppUser");
    setUser(null);
  };

  return (
    <div>
      <Notification message={message} error={error} />
      {!user && (
        <div>
          <h2>Log in to the application</h2>
          <LoginForm loginUser={loginUser} />
        </div>
      )}
      {user && (
        <div>
          <h1>Blogs</h1>
          <p>{user.name} logged in</p>
          <button onClick={handleLogout}>Logout</button>
          <br />
          <Togglable buttonLabel='New Blog' ref={blogFormRef}>
            <BlogForm createBlog={createBlog} />
          </Togglable>
          <br />
          {blogs.map((blog) => (
            <Blog key={blog.id} blog={blog} updateLikes={updateLikes} deleteBlog={deleteBlog} />
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
