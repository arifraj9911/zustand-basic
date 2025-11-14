import { create } from "zustand";
import { persist } from "zustand/middleware";

type PostProps = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type StoreProps = {
  count: number;
  inc: () => void;
  dec: () => void;
  fetchPost: () => Promise<void>;
  reset: () => void;
  data: PostProps[];
};

export const useCouterStore = create<StoreProps>()(
  persist(
    (set) => ({
      count: 0,
      data: [],
      inc: () => set((state) => ({ count: state.count + 1 })),
      dec: () => set((state) => ({ count: state.count - 1 })),
      fetchPost: async () => {
        try {
          const res = await fetch("https://jsonplaceholder.typicode.com/posts");
          if (!res.ok) throw Error("Response Error!");
          const post = await res.json();
          console.log("fetch by zustand store", post);
          set({ data: post });
        } catch (error) {
          console.log("Failed to fetch!", error);
        }
      },
      reset: () => set({ count: 0 }),
    }),
    { name: "counter-storage" }
  )
);
