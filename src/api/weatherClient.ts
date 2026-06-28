import { API_CONFIG } from "@/config/api";
import axios from "axios";

export const weatherClient = axios.create({
  baseURL: API_CONFIG.WEATHER_BASE_URL,
});
