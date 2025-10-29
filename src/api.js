import axios from 'axios';

const api = axios.create({
    baseURL: "https://acesoftech.co.in/API/Blog/"
});

export default api;