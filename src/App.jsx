import Header from "./components/Header";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";
import useLocalStorage from "./hooks/useLocalStorage";

function App() {
  const [posts, setPosts] = useLocalStorage("blogPosts", []);

  const addPost = (post) => {
    setPosts([post, ...posts]);
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <Header />
      <PostForm addPost={addPost} />
      <PostList posts={posts} />
    </div>
  );
}

export default App;
