import axios from "axios";

const api = axios.create({
  baseURL: "https://saira-api-endpoint-c8e3bmd0bdcbdcag.z01.azurefd.net/api",
});
 
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
 
  
  return config;
});

export default api;