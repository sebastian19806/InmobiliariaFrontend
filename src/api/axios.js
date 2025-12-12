import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000",
  withCredentials: true, // requiere el backend que usa cookies
});

export default api;
