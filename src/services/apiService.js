import axios from "axios"
const BASE_URL = `https://fakestoreapi.com`
const apiService = axios.create({
    baseURL:BASE_URL,
});
export default apiService;