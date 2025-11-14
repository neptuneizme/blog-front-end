import { useState, useEffect } from "react";
import type { BlogPost as BlogPostType } from "./types";
import Header from "./components/Header";
import BlogList from "./components/BlogList";
import CreatePostModal from "./components/CreatePostModal";
import { blogApi } from "./services/api";
import "./App.css";

function App() {
  const [posts, setPosts] = useState<BlogPostType[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPostType[]>([]);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch posts on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const postsData = await blogApi.getPosts();
        setPosts(postsData);
        setFilteredPosts(postsData);
        setError(null);
      } catch (err) {
        setError("Failed to load posts. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddComment = async (
    postId: number,
    author: string,
    content: string
  ) => {
    try {
      const newComment = await blogApi.addCommentToBlog(
        postId,
        author,
        content
      );

      // Update posts with the new comment from the server
      const updatedPosts = posts.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      );
      setPosts(updatedPosts);

      // Update filtered posts if they contain this post
      setFilteredPosts((prev) =>
        prev.map((post) =>
          post.id === postId
            ? { ...post, comments: [...post.comments, newComment] }
            : post
        )
      );
    } catch (err) {
      console.error("Failed to add comment:", err);
      alert("Failed to add comment. Please try again.");
    }
  };

  const handleCreatePost = async (
    title: string,
    content: string,
    tagIds: number[]
  ) => {
    try {
      const newPost = await blogApi.createPost({ title, content, tagIds });

      // Add new post to the beginning of the list
      const updatedPosts = [newPost, ...posts];
      setPosts(updatedPosts);

      // Update filtered posts based on current filter
      if (selectedTag) {
        if (newPost.tags.some((tag) => tag.name === selectedTag)) {
          setFilteredPosts([newPost, ...filteredPosts]);
        }
      } else {
        setFilteredPosts(updatedPosts);
      }
    } catch (err) {
      console.error("Failed to create post:", err);
      throw err; // Re-throw to let modal handle the error
    }
  };

  const handleTagClick = (tag: string) => {
    setSelectedTag(tag);
    // Client-side tag filtering
    const filtered = posts.filter((post) =>
      post.tags.some((t) => t.name === tag)
    );
    setFilteredPosts(filtered);
  };

  const handleClearFilter = () => {
    setSelectedTag(null);
    setFilteredPosts(posts);
  };

  if (loading) {
    return (
      <div className="app">
        <div style={{ textAlign: "center", padding: "50px", fontSize: "18px" }}>
          Loading posts...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div style={{ textAlign: "center", padding: "50px", color: "#e74c3c" }}>
          <p style={{ fontSize: "18px", marginBottom: "10px" }}>{error}</p>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              cursor: "pointer",
              backgroundColor: "#3498db",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Header onAddPost={() => setIsCreateModalOpen(true)} />

      {selectedTag && (
        <div className="filter-banner">
          <span>
            Filtered by: <strong>#{selectedTag}</strong>
          </span>
          <button onClick={handleClearFilter} className="clear-filter-btn">
            ✕ Clear Filter
          </button>
        </div>
      )}

      <BlogList
        posts={filteredPosts}
        onAddComment={handleAddComment}
        onTagClick={handleTagClick}
      />
      <CreatePostModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreatePost}
      />
    </div>
  );
}

export default App;
