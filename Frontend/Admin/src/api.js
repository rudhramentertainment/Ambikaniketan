import axios from "axios";

const api = axios.create({
      baseURL : "http://localhost:8000/api",
        // baseURL : "https://api.shriambikaniketantrust.org/api",
    withCredentials: true, // ✅ important
});

// Add interceptor to attach token for Safari
api.interceptors.request.use((config) => {
  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isAppleBrowser = isSafari || isIOS;

  if (isAppleBrowser) {
    const token = localStorage.getItem("admin_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

export default api