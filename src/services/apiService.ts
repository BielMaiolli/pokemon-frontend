import axios from 'axios';
import { Pokemon, CreatePokemonDto, UpdatePokemonDto } from '@/types/pokemon';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para log de requests (desenvolvimento)
api.interceptors.request.use((config) => {
  console.log(`🚀 ${config.method?.toUpperCase()} ${config.url}`);
  return config;
});

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const pokemonService = {
  // GET /pokemon
  getAll: async (): Promise<Pokemon[]> => {
    const response = await api.get<Pokemon[]>('/pokemon');
    return response.data;
  },

  // GET /pokemon/:id
  getById: async (id: string): Promise<Pokemon> => {
    const response = await api.get<Pokemon>(`/pokemon/${id}`);
    return response.data;
  },

  // POST /pokemon
  create: async (data: CreatePokemonDto): Promise<Pokemon> => {
    const payload = {
      ...data,
      hp: 50,
      attack: 10,
      defense: 10
    };

  const response = await api.post<Pokemon>('/pokemon', payload);
  return response.data;
},

  // PUT /pokemon/:id
  update: async (id: string, data: UpdatePokemonDto): Promise<Pokemon> => {
    const response = await api.put<Pokemon>(`/pokemon/${id}`, data);
    return response.data;
  },

  // DELETE /pokemon/:id
  delete: async (id: string): Promise<void> => {
    await api.delete(`/pokemon/${id}`);
  },
};

export default api;