// URL base da API. Em desenvolvimento (localhost / Live Server) usa o backend local;
// em produção usa a URL do backend hospedado.
// >>> Troque PRODUCTION_API_URL pela URL real do seu backend (Render, Railway, etc.)
const PRODUCTION_API_URL = 'https://ecospending-api.onrender.com';

const API_BASE_URL = ['localhost', '127.0.0.1'].includes(window.location.hostname)
  ? 'http://localhost:3000'
  : PRODUCTION_API_URL;
