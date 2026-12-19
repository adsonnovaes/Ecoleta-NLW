import axios from 'axios';

// Defina EXPO_PUBLIC_API_URL (ver .env.example), por exemplo com o IP da sua
// máquina na rede local para testar no celular.
const api = axios.create({
    baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3333',
    timeout: 10000,
})

export default api;
