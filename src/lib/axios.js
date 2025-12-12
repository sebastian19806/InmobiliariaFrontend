import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:4000", // tu backend
  withCredentials: true, // importante para cookies
});

export default instance;
