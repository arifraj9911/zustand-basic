/* eslint-disable @typescript-eslint/no-explicit-any */
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useCouterStore } from "./store/store";
import { useEffect } from "react";
import { usePostStore } from "./store/postStore";

const getCount = () => {
  const counts = useCouterStore.getState().count;
  console.log("counts", counts);
};

function App() {
  const { count, inc, dec, fetchPost, reset, data } = useCouterStore();
  const { posts, loading, error, getPosts, createPost } = usePostStore();

  useEffect(() => {
    getCount();
    fetchPost();
    getPosts();
  }, []);

  // console.log(posts);

  const handlePostSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const userId = Number((form.elements.namedItem("userId") as HTMLInputElement)?.value ?? 0);
    const id = Number((form.elements.namedItem("id") as HTMLInputElement)?.value ?? 0);
    const title = (form.elements.namedItem("title") as HTMLInputElement)?.value ?? "";
    const body = (form.elements.namedItem("body") as HTMLInputElement)?.value ?? "";

    const postInfo = { userId, id, title, body };
    console.log("post info", postInfo);
    await createPost(postInfo);
    // getPosts();
  };

  if (loading) return <p>Loading Post...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <form
        onSubmit={handlePostSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: "10px",
        }}
      >
        <input
          name="userId"
          type="number"
          placeholder="userId"
          style={{ border: "1px solid green", padding: "10px" }}
        />
        <input
          name="id"
          type="number"
          placeholder="id"
          style={{ border: "1px solid green", padding: "10px" }}
        />
        <input
          name="title"
          type="text"
          placeholder="title"
          style={{ border: "1px solid green", padding: "10px" }}
        />
        <input
          name="body"
          type="text"
          placeholder="body"
          style={{ border: "1px solid green", padding: "10px" }}
        />
        <input
          type="submit"
          style={{ background: "purple", padding: "12px" }}
        />
      </form>
      <div className="card">
        <p>count is: {count}</p>
        <p>Total post: {data.length} </p>
        <button onClick={inc}>increment</button>
        <button onClick={dec}>decrement</button>
        <button onClick={fetchPost}>Fetch Post Data</button>
        <button onClick={reset}>reset</button>
        <div
          style={{
            border: "2px solid red",
            padding: "10px",
            display: "grid",
            gridTemplateColumns: "repeat(2,1fr)",
            gap: "10px",
          }}
        >
          {posts?.map((post) => (
            <div key={post.id}>
              <h1>Title: {post.title}</h1>
              <p>Description : {post.body}</p>
            </div>
          ))}
        </div>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
