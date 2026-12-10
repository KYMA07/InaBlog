import axios from "axios";

export const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const dummy = axios.create({
  baseURL: "https://dummyjson.com",
});
