import axios from "axios";
import { API_CONFIG } from "../config/api";

export const cityByGeoClient = axios.create({
  baseURL: API_CONFIG.CITY_BY_GEO_BASE_URL,
});
