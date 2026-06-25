import axios from 'axios';

// Ganti IP di bawah dengan IP Laptop teman Anda (cek via 'ipconfig' di CMD/Terminal backend)
const api = axios.create({
  baseURL: 'http://192.168.43.16:8000/api', 
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
});

export default api;