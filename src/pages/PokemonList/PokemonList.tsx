import React, { useState, useEffect } from 'react';
import { pokemonService } from '@/services/apiService';
import { Pokemon, CreatePokemonDto, UpdatePokemonDto } from '@/types/pokemon';
import { PokemonCard } from '@/components/molecules/PokemonCard';
import { PokemonForm } from '@/components/molecules/PokemonForm';
import { Button } from '@/components/atoms/Button';
import { Loading } from '@/components/atoms/Loading';
import './PokemonList.css';

export const PokemonList: React.FC = () => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPokemon, setEditingPokemon] = useState<Pokemon | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Carregar lista de Pokemon
  const loadPokemons = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await pokemonService.getAll();
      setPokemons(data);
    } catch (error) {
      console.error('Erro ao carregar Pokemon:', error);
      setError('Erro ao carregar a lista de Pokemon');
    } finally {
      setLoading(false);
    }
  };

  // Carregar Pokemon no mount
  useEffect(() => {
    loadPokemons();
  }, []);

  // Criar Pokemon
  const handleCreate = async (data: CreatePokemonDto) => {
    try {
      setSubmitting(true);
      const newPokemon = await pokemonService.create(data);
      setPokemons(prev => [newPokemon, ...prev]);
      setShowForm(false);
      alert('Pokemon criado com sucesso!');
    } catch (error) {
      console.error('Erro ao criar Pokemon:', error);
      alert('Erro ao criar Pokemon');
    } finally {
      setSubmitting(false);
    }
  };

  // Atualizar Pokemon
  const handleUpdate = async (data: UpdatePokemonDto) => {
    if (!editingPokemon) return;

    try {
      setSubmitting(true);
      const updatedPokemon = await pokemonService.update(editingPokemon.id, data);
      setPokemons(prev =>
        prev.map(p => p.id === editingPokemon.id ? updatedPokemon : p)
      );
      setEditingPokemon(null);
      alert('Pokemon atualizado com sucesso!');
    } catch (error) {
      console.error('Erro ao atualizar Pokemon:', error);
      alert('Erro ao atualizar Pokemon');
    } finally {
      setSubmitting(false);
    }
  };

  // Deletar Pokemon
  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este Pokemon?')) return;

    try {
      setDeletingId(id);
      await pokemonService.delete(id);
      setPokemons(prev => prev.filter(p => p.id !== id));
      alert('Pokemon excluído com sucesso!');
    } catch (error) {
      console.error('Erro ao excluir Pokemon:', error);
      alert('Erro ao excluir Pokemon');
    } finally {
      setDeletingId(null);
    }
  };

  // Abrir formulário de edição
  const handleEdit = (pokemon: Pokemon) => {
    setEditingPokemon(pokemon);
    setShowForm(false);
  };

  // Cancelar operações
  const handleCancel = () => {
    setShowForm(false);
    setEditingPokemon(null);
  };

  if (loading) {
    return <Loading message="Carregando Pokemon..." />;
  }

  return (
    <div className="pokemon-list-container">
      <header className="page-header">
        <h1>Pokemon CRUD</h1>
        <p>Gerencie sua coleção de Pokemon</p>
      </header>

      {error && (
        <div className="error-banner">
          {error}
          <Button onClick={loadPokemons} variant="secondary">
            Tentar novamente
          </Button>
        </div>
      )}

      {/* Botão Novo Pokemon */}
      {!showForm && !editingPokemon && (
        <div className="actions-bar">
          <Button
            onClick={() => setShowForm(true)}
            variant="primary"
          >
            Novo Pokemon
          </Button>
          <Button
            onClick={loadPokemons}
            variant="secondary"
          >
            Atualizar Lista
          </Button>
        </div>
      )}

      {/* Formulário de Criação */}
      {showForm && (
        <PokemonForm
          onSubmit={handleCreate}
          onCancel={handleCancel}
          isSubmitting={submitting}
        />
      )}

      {/* Formulário de Edição */}
      {editingPokemon && (
        <PokemonForm
          pokemon={editingPokemon}
          onSubmit={handleUpdate}
          onCancel={handleCancel}
          isSubmitting={submitting}
        />
      )}

      {/* Lista de Pokemon */}
      <div className="pokemon-grid">
        {pokemons.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum Pokemon encontrado</p>
            <Button onClick={() => setShowForm(true)}>
              Criar Primeiro Pokemon
            </Button>
          </div>
        ) : (
          pokemons.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              onEdit={handleEdit}
              onDelete={handleDelete}
              isDeleting={deletingId === pokemon.id}
            />
          ))
        )}
      </div>
    </div>
  );
};