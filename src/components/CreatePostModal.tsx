import { useState, useEffect } from "react";
import type { Tag } from "../types";
import { blogApi } from "../services/api";
import "./CreatePostModal.css";

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string, content: string, tagIds: number[]) => void;
}

const CreatePostModal = ({
  isOpen,
  onClose,
  onSubmit,
}: CreatePostModalProps) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedTagIds, setSelectedTagIds] = useState<number[]>([]);
  const [availableTags, setAvailableTags] = useState<Tag[]>([]);
  const [newTagName, setNewTagName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingTags, setIsLoadingTags] = useState(false);
  const [isCreatingTag, setIsCreatingTag] = useState(false);

  useEffect(() => {
    // Reset form and fetch tags when modal opens
    if (isOpen) {
      setTitle("");
      setContent("");
      setSelectedTagIds([]);
      setNewTagName("");
      setIsSubmitting(false);
      fetchTags();
    }
  }, [isOpen]);

  const fetchTags = async () => {
    setIsLoadingTags(true);
    try {
      const tags = await blogApi.getTags();
      setAvailableTags(tags);
    } catch (error) {
      console.error("Failed to fetch tags:", error);
    } finally {
      setIsLoadingTags(false);
    }
  };

  const handleCreateTag = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newTagName.trim()) {
      alert("Please enter a tag name");
      return;
    }

    // Check if tag already exists
    const existingTag = availableTags.find(
      (tag) => tag.name.toLowerCase() === newTagName.trim().toLowerCase()
    );

    if (existingTag) {
      alert("This tag already exists!");
      // Auto-select the existing tag
      if (!selectedTagIds.includes(existingTag.id)) {
        setSelectedTagIds([...selectedTagIds, existingTag.id]);
      }
      setNewTagName("");
      return;
    }

    setIsCreatingTag(true);
    try {
      const newTag = await blogApi.createTag({ name: newTagName.trim() });
      setAvailableTags([...availableTags, newTag]);
      setSelectedTagIds([...selectedTagIds, newTag.id]);
      setNewTagName("");
    } catch (error) {
      console.error("Failed to create tag:", error);
      alert("Failed to create tag. Please try again.");
    } finally {
      setIsCreatingTag(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(title.trim(), content.trim(), selectedTagIds);
      onClose();
    } catch (error) {
      console.error("Failed to create post:", error);
      alert("Failed to create post. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleTag = (tagId: number) => {
    setSelectedTagIds((prev) =>
      prev.includes(tagId)
        ? prev.filter((id) => id !== tagId)
        : [...prev, tagId]
    );
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create New Post</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter post title..."
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your post content..."
              rows={10}
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label>Tags</label>
            <div className="tag-selector">
              {isLoadingTags ? (
                <div className="loading-tags">Loading tags...</div>
              ) : (
                availableTags.map((tag) => (
                  <button
                    key={tag.id}
                    type="button"
                    className={`tag-option ${
                      selectedTagIds.includes(tag.id) ? "selected" : ""
                    }`}
                    onClick={() => toggleTag(tag.id)}
                    disabled={isSubmitting}
                  >
                    #{tag.name}
                  </button>
                ))
              )}
            </div>

            <div className="create-tag-section">
              <input
                type="text"
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
                placeholder="Create new tag..."
                disabled={isSubmitting || isCreatingTag}
                className="new-tag-input"
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleCreateTag(e);
                  }
                }}
              />
              <button
                type="button"
                className="btn-create-tag"
                onClick={handleCreateTag}
                disabled={isSubmitting || isCreatingTag || !newTagName.trim()}
              >
                {isCreatingTag ? "..." : "+ Add Tag"}
              </button>
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating..." : "Create Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePostModal;
