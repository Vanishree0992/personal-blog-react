import { useState } from "react";

export default function PostForm({ addPost }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return;
    addPost({ title, content, date: new Date().toLocaleString() });
    setTitle("");
    setContent("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 mb-6"
    >
      <h2 className="text-xl font-semibold mb-4">Create a New Post</h2>
      <input
        type="text"
        placeholder="Post Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-3 mb-4 rounded-lg border dark:border-gray-700 bg-gray-50 dark:bg-gray-700"
      />
      <textarea
        placeholder="Post Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full p-3 mb-4 rounded-lg border dark:border-gray-700 bg-gray-50 dark:bg-gray-700"
        rows="4"
      />
      <button
        type="submit"
        className="px-6 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
      >
        Add Post
      </button>
    </form>
  );
}
