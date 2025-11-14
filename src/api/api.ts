/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";

export const api = {
  get: async (url: string) => {
    const res = await axios.get(url);
    return res.data;
  },

  post: async (url: string, data: any) => {
    const res = await axios.post(url, data);
    return res.data;
  },

  update: async (url: string, data: any) => {
    const res = await axios.patch(url, data);
    return res.data;
  },

  delete: async (url: string, id: number) => {
    const res = await axios.patch(url, id);
    return res.data;
  },
};
