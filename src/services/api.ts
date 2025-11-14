import type { BlogPost } from "../types";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5007";

// Types for API requests and responses
interface CreateBlogRequest {
  title: string;
  content: string;
  tagIds: number[];
}

interface UpdateBlogRequest {
  title: string;
  content: string;
  tagIds: number[];
}

interface CreateCommentRequest {
  author: string;
  content: string;
  blogId?: number;
}

interface UpdateCommentRequest {
  author: string;
  content: string;
}

interface Tag {
  id: number;
  name: string;
}

interface CreateTagRequest {
  name: string;
}

interface UpdateTagRequest {
  name: string;
}

interface Comment {
  id: number;
  author: string;
  content: string;
  blogId: number;
  createdAt: string;
}

export const blogApi = {
  // ==================== BLOG CRUD ENDPOINTS ====================

  // Get all blogs with comments and tags
  async getPosts(): Promise<BlogPost[]> {
    const response = await fetch(`${API_BASE_URL}/api/blog`);
    if (!response.ok) throw new Error("Failed to fetch posts");
    return response.json();
  },

  // Get specific blog by ID
  async getPostById(id: number): Promise<BlogPost> {
    const response = await fetch(`${API_BASE_URL}/api/blog/${id}`);
    if (!response.ok) throw new Error("Failed to fetch post");
    return response.json();
  },

  // Create a new blog
  async createPost(data: CreateBlogRequest): Promise<BlogPost> {
    const response = await fetch(`${API_BASE_URL}/api/blog`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to create post");
    return response.json();
  },

  // Update an existing blog
  async updatePost(id: number, data: UpdateBlogRequest): Promise<BlogPost> {
    const response = await fetch(`${API_BASE_URL}/api/blog/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to update post");
    return response.json();
  },

  // Delete a blog
  async deletePost(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/blog/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete post");
  },

  // ==================== TAG CRUD ENDPOINTS ====================

  // Get all tags
  async getTags(): Promise<Tag[]> {
    const response = await fetch(`${API_BASE_URL}/api/blog/tags`);
    if (!response.ok) throw new Error("Failed to fetch tags");
    return response.json();
  },

  // Get specific tag by ID
  async getTagById(id: number): Promise<Tag> {
    const response = await fetch(`${API_BASE_URL}/api/blog/tags/${id}`);
    if (!response.ok) throw new Error("Failed to fetch tag");
    return response.json();
  },

  // Create a new tag
  async createTag(data: CreateTagRequest): Promise<Tag> {
    const response = await fetch(`${API_BASE_URL}/api/blog/tags`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to create tag");
    return response.json();
  },

  // Update a tag
  async updateTag(id: number, data: UpdateTagRequest): Promise<Tag> {
    const response = await fetch(`${API_BASE_URL}/api/blog/tags/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to update tag");
    return response.json();
  },

  // Delete a tag
  async deleteTag(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/blog/tags/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete tag");
  },

  // ==================== COMMENT CRUD ENDPOINTS ====================

  // Get all comments
  async getComments(): Promise<Comment[]> {
    const response = await fetch(`${API_BASE_URL}/api/blog/comments`);
    if (!response.ok) throw new Error("Failed to fetch comments");
    return response.json();
  },

  // Get specific comment by ID
  async getCommentById(id: number): Promise<Comment> {
    const response = await fetch(`${API_BASE_URL}/api/blog/comments/${id}`);
    if (!response.ok) throw new Error("Failed to fetch comment");
    return response.json();
  },

  // Get all comments for a specific blog
  async getCommentsByBlogId(blogId: number): Promise<Comment[]> {
    const response = await fetch(`${API_BASE_URL}/api/blog/${blogId}/comments`);
    if (!response.ok) throw new Error("Failed to fetch comments for blog");
    return response.json();
  },

  // Create a new comment (method 1 - with BlogId in body)
  async createComment(data: CreateCommentRequest): Promise<Comment> {
    const response = await fetch(`${API_BASE_URL}/api/blog/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to create comment");
    return response.json();
  },

  // Add comment to specific blog (method 2 - BlogId in URL)
  async addCommentToBlog(
    blogId: number,
    author: string,
    content: string
  ): Promise<Comment> {
    const response = await fetch(
      `${API_BASE_URL}/api/blog/${blogId}/comments`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ author, content }),
      }
    );
    if (!response.ok) throw new Error("Failed to add comment");
    return response.json();
  },

  // Update a comment
  async updateComment(
    id: number,
    data: UpdateCommentRequest
  ): Promise<Comment> {
    const response = await fetch(`${API_BASE_URL}/api/blog/comments/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to update comment");
    return response.json();
  },

  // Delete a comment
  async deleteComment(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/blog/comments/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete comment");
  },
};
