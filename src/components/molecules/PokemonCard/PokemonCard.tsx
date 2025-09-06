import React from 'react';
import { Pokemon } from '@/types/pokemon';
import { Button } from '@/components/atoms/Button';
import './PokemonCard.css';

interface PokemonCardProps {
  pokemon: Pokemon;
  onEdit: (pokemon: Pokemon) => void;
  onDelete: (id: string) => void;
  isDeleting?: boolean;
}

export const PokemonCard: React.FC<PokemonCardProps> = ({
  pokemon,
  onEdit,
  onDelete,
  isDeleting = false,
}) => {
  return (
    <div className="pokemon-card">
      <div className="pokemon-header">
        <h3 className="pokemon-name">{pokemon.name}</h3>
        <span className="pokemon-level">Nível {pokemon.level}</span>
      </div>
      
      <div className="pokemon-info">
        <p className="pokemon-type">
          <strong>Tipo:</strong> {pokemon.type}
        </p>
        <p className="pokemon-id">
          <strong>ID:</strong> {pokemon.id}
        </p>
      </div>

      <div className="pokemon-actions">
        <Button
          variant="secondary"
          onClick={() => onEdit(pokemon)}
        >
          Editar
        </Button>
        <Button
          variant="danger"
          onClick={() => onDelete(pokemon.id)}
          loading={isDeleting}
          disabled={isDeleting}
        >
          Excluir
        </Button>
      </div>
    </div>
  );
};