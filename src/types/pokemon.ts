export interface Pokemon {
  id: string;
  name: string;
  type: string;
  level: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreatePokemonDto {
  name: string;
  type: string;
  level: number;
}

export interface UpdatePokemonDto {
  name?: string;
  type?: string;
  level?: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}