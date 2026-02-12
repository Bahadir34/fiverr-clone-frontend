import axios from "axios";
import { config } from "../config/environment";

const api = axios.create({
  baseURL: config.API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // need to set as true if you wanna use cookies for data transfer through client side and server side
});

export default api;
