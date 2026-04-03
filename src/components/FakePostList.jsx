import React, { useState, useEffect } from "react";
import axios from "axios";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState("");

  const loadData = () => {
    setLoading(true);
    setPosts([]);

    axios.get("https://dummyjson.com/posts")
      .then(res => {
        setPosts(res.data.posts);
        setTime(new Date().toLocaleTimeString());
        setLoading(false);
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <button onClick={loadData}>Refresh</button>

      <p>Last updated: {time}</p>

      {loading && <p>Loading...</p>}

      {posts.map(post => (
        <div key={post.id}>
          <p>{post.title}</p>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default FakePostList;