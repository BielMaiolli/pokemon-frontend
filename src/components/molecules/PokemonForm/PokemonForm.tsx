import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/atoms/Input';
import { Button } from '@/components/atoms/Button';
import { Pokemon, CreatePokemonDto } from '@/types/pokemon';
import './PokemonForm.css';

// Schema de validação com Zod
const pokemonSchema = z.object({
  name: z.string()
    .min(1, 'Nome é obrigatório')
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(50, 'Nome deve ter no máximo 50 caracteres'),
  type: z.string()
    .min(1, 'Tipo é obrigatório')
    .min(3, 'Tipo deve ter pelo menos 3 caracteres'),
  level: z.number()
    .min(1, 'Nível mínimo é 1')
    .max(100, 'Nível máximo é 100'),
});

interface PokemonFormProps {
  pokemon?: Pokemon;
  onSubmit: (data: CreatePokemonDto) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export const PokemonForm: React.FC<PokemonFormProps> = ({
  pokemon,
  onSubmit,
  onCancel,
  isSubmitting = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreatePokemonDto>({
    resolver: zodResolver(pokemonSchema),
    defaultValues: pokemon ? {
      name: pokemon.name,
      type: pokemon.type,
      level: pokemon.level,
    } : {
      name: '',
      type: '',
      level: 1,
    },
  });

  const handleFormSubmit = async (data: CreatePokemonDto) => {
    try {
      await onSubmit(data);
      if (!pokemon) { // Se não está editando, limpa o form
        reset();
      }
    } catch (error) {
      console.error('Erro no formulário:', error);
    }
  };

  return (
    <div className="pokemon-form-container">
      <h2 className="form-title">
        {pokemon ? 'Editar Pokemon' : 'Novo Pokemon'}
      </h2>
      
      <form onSubmit={handleSubmit(handleFormSubmit)} className="pokemon-form">
        <Input
          label="Nome"
          name="name"
          placeholder="Digite o nome do Pokemon"
          register={register}
          error={errors.name?.message}
          required
        />

        <Input
          label="Tipo"
          name="type"
          placeholder="Ex: Fogo, Água, Elétrico..."
          register={register}
          error={errors.type?.message}
          required
        />

        <Input
          label="Nível"
          name="level"
          type="number"
          placeholder="1-100"
          register={(name: any) => register(name, { valueAsNumber: true})}
          error={errors.level?.message}
          required
        />

        <div className="form-actions">
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {pokemon ? 'Atualizar' : 'Criar'}
          </Button>
        </div>
      </form>
    </div>
  );
};