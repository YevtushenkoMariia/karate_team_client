import axios from "axios";
import { authStorage } from "@/shared/services/authStorage";
import { USER_UPDATED_EVENT } from "@/shared/constants/auth.constants";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      authStorage.clear();
      window.dispatchEvent(new Event(USER_UPDATED_EVENT));
    }

    return Promise.reject(error);
  },
);

export default api;
