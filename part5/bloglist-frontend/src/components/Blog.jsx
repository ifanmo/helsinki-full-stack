import { useState } from "react";

const Blog = ({ blog, updateLikes, deleteBlog }) => {
  const [showDetails, setShowDetails] = useState(false);

  const toggleDetails = () => {
    setShowDetails((prev) => !prev);
  };

  const likePost = async () => {

    updateLikes(blog.id, {
      user: blog.user,
      likes: blog.likes + 1,
      author: blog.author,
      title: blog.title,
      url: blog.url,
    });
  };

  const removeBlog = () => {
    deleteBlog(blog.id, blog.author)
  }

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: "solid",
    borderWidth: 1,
    marginBottom: 5,
  };

  return showDetails ? (
    <div style={blogStyle} className="blog">
      {blog.title}
      {blog.author}
      <button onClick={toggleDetails}>Hide</button>
      <br />
      Url: {blog.url}
      <br />
      Likes: {blog.likes}
      <button onClick={likePost}>Like</button>
      <button onClick={removeBlog}>Delete</button>
    </div>
  ) : (
    <div style={blogStyle} className="blog">
      {blog.title}
      {blog.author}
      <button onClick={toggleDetails}>Show</button>
    </div>
  );
};

export default Blog;
