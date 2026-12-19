// URL pública usada para montar o image_url retornado pela API.
// Ex.: APP_URL=http://192.168.0.109:3333 para testar no celular pela rede local.
export const APP_URL = (process.env.APP_URL || 'http://localhost:3333').replace(/\/+$/, '');

export const PORT = Number(process.env.PORT) || 3333;

// Origens permitidas no CORS, separadas por vírgula. Padrão: qualquer origem.
export const CORS_ORIGIN = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map(origin => origin.trim())
    : '*';
