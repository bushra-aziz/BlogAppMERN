import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';

const PostList = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    API.get('/posts')
      .then(res => setPosts(res.data))
      .catch(err => console.error('Fetch posts error:', err));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await API.delete(`/posts/${id}`);
      setPosts(posts.filter(post => post._id !== id));
    } catch (err) {
      alert('Error deleting post');
      console.error(err);
    }
  };

  return (
    <div className="posts-container">
      <h1>Blog Posts</h1>

      <Link to="/create" className="btn-create">
        + New Post
      </Link>

      <div className="posts-grid">
        {posts.map(post => (
          <div key={post._id} className="post-card">
            <h3>{post.title}</h3>

            <p className="post-content">
              {post.content.length > 150
                ? post.content.substring(0, 150) + '...'
                : post.content}
            </p>

            <span className="post-author">By {post.author}</span>

            <div className="post-actions">
              <Link to={`/edit/${post._id}`} className="btn-edit">
                Edit
              </Link>

              <button
                onClick={() => handleDelete(post._id)}
                className="btn-delete"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostList;
