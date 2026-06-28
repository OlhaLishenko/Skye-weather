import axios from "axios";
import { API_CONFIG } from "../config/api";

export const locationClient = axios.create({
  baseURL: API_CONFIG.COORDS_BASE_URL,
});
