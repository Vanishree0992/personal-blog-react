import { useEffect } from "react";

export default function PostList({ posts }) {
  useEffect(() => {
    if (posts.length > 0) {
      document.title = posts[0].title + " | Blog";
    } else {
      document.title = "Personal Blog";
    }
  }, [posts]);

  return (
    <div className="space-y-4">
      {posts.map((post, index) => (
        <div
          key={index}
          className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow hover:scale-[1.01] transition"
        >
          <h3 className="text-lg font-bold text-blue-600 dark:text-yellow-400">
            {post.title}
          </h3>
          <p className="text-sm text-gray-500 mb-2">{post.date}</p>
          <p>{post.content}</p>
        </div>
      ))}
      {posts.length === 0 && (
        <p className="text-center text-gray-500 dark:text-gray-400">
          No posts yet. Create your first blog post above!
        </p>
      )}
    </div>
  );
}
