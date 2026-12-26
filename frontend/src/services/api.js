
import axios from 'axios';

const API = axios.create({
    baseURL: 'https://tasknest-backend-jfmn.onrender.com/api'
});

export default API;

