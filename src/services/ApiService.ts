import axios from 'axios';

const api = axios.create({
  baseURL: 'https://mobile.handswork.pro/api',
});

export default api;
