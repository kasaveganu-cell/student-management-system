import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001/students",
});

export default API;