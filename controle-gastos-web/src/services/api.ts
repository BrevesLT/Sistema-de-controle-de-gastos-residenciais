import axios from 'axios';

//Aqui usei o axios para criar uma instância de cliente HTTP com a URL base da API. Isso facilita fazer requisições para a API sem precisar repetir a URL base em cada chamada.
const api = axios.create({
  baseURL: 'http://localhost:5231/api',
});

export default api;