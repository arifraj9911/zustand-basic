/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";
import { api } from "../api/api";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type StorePost = {
  posts: Post[];
  loading: boolean;
  error: any;

  getPosts: () => Promise<void>;
  createPost: (data: Omit<Post, "id">) => Promise<void>;
  //   updatePost: (id: number, data: Partial<Post>) => Promise<void>;
  //   deletePost: (id: number) => Promise<void>;
};

export const usePostStore = create<StorePost>((set) => ({
  posts: [],
  loading: false,
  error: null,

  // fetch
  getPosts: async () => {
    set({ loading: true, error: null });

    try {
      const data = await api.get("http://localhost:5000/posts");
      set({ posts: data.posts, loading: false });
    } catch (error) {
      set({ error: error, loading: false });
    }
  },

  // create post
  createPost: async (data) => {
    set({ loading: true, error: null });
    try {
      const newPost = await api.post("http://localhost:5000/create", data);
      console.log("post is created successfully", newPost);
      set((state) => ({
        posts: [...state.posts, newPost.post],
        loading: false,
      }));
    } catch (error) {
      set({ error: error, loading: false });
    }
  },
}));
