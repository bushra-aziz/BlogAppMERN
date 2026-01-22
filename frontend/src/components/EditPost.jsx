import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api';
import '../App.css';

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await API.get(`/posts/${id}`);

        const { title, content, author } = res.data;
        setFormData({ title, content, author });

        setError('');
      } catch (err) {
        console.error(err);
        setError('Post not found');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/posts/${id}`, formData);
      alert('Post updated successfully!');
      navigate('/');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || 'Update failed');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await API.delete(`/posts/${id}`);
      alert('Post deleted successfully!');
      navigate('/');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || 'Delete failed');
    }
  };

  if (loading) {
    return <div className="form-container"><h2>Loading post...</h2></div>;
  }

  return (
    <div className="form-container">
      <h1>Edit Post</h1>

      {error && (
        <div style={{ color: 'red', marginBottom: '20px' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Title"
          required
        />

        <textarea
          name="content"
          rows="8"
          value={formData.content}
          onChange={handleChange}
          placeholder="Content"
          required
        />

        <input
          name="author"
          value={formData.author}
          onChange={handleChange}
          placeholder="Author"
          required
        />

        <div className="form-actions">
          <button type="submit" className="btn-submit">
            Update Post
          </button>

          <button
            type="button"
            onClick={handleDelete}
            className="btn-delete"
          >
            Delete
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditPost;
