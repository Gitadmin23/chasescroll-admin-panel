import axios, {
    AxiosError,
    AxiosResponse,
    InternalAxiosRequestConfig,
  } from "axios";
import { nullable } from "zod";

  
  
  export const IMAGE_BASE = "";
  export const BASE_URL = "";
  
  
  
  const httpService = axios.create({
    baseURL: BASE_URL,
  });
  
  httpService.interceptors.request.use(
    async (config: InternalAxiosRequestConfig<any>) => {
      const token = localStorage.getItem("token") ?? null;
      if (config.data instanceof FormData) {
        config.headers["Content-Type"] = "multipart/form-data";
        if (token === null) {
          return config;
        }
        config.headers!["authorization"] = `Bearer ${token}`;
  
        return config;
      } else {
        config.headers!["Content-Type"] = "application/json";
        if (token === null) {
          return config;
        }
        config.headers!["authorization"] = `Bearer ${token}`;
        return config;
      }
    }
  );
  
  httpService.interceptors.response.use(
    (response: AxiosResponse<any, any>) => {
      return response;
    },
    async (error: AxiosError<any, any>) => {
      if (!error.response) {
        return Promise.reject(error.message);
      } else {
        return Promise.reject(error.response.data);
      }
    }
  );
  export default httpService;
  