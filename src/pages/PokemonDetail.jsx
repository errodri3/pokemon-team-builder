import { useState, useEffect } from 'react'
import { supabase } from '../client'
import { useParams, useNavigate } from 'react-router-dom'

function PokemonDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [pokemon, setPokemon] = useState(null)
  const [sprite, setSprite] = useState(null)

  async function fetchSprite(name) {
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`)
      const data = await res.json()
      setSprite(data.sprites.other['official-artwork'].front_default)
    } catch {
      setSprite(null)
    }
  }

  useEffect(() => {
  async function fetchPokemon() {
    setPokemon(null)
    setSprite(null)

    const { data, error } = await supabase
      .from('pokemon')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.log('Error:', error)
    } else {
      setPokemon(data)
      fetchSprite(data.name)
    }
  }

  fetchPokemon()
}, [id])

  if (!pokemon) return <p style={{ color: 'white', padding: '40px' }}>Loading...</p>

  const typeColors = {
    Fire: '#ff6b35',
    Water: '#4fc3f7',
    Grass: '#81c784',
    Electric: '#ffd54f',
    Psychic: '#f48fb1',
    Normal: '#bcaaa4',
    Fighting: '#ef9a9a',
    Ghost: '#ce93d8'
  }
  const typeColor = typeColors[pokemon.type] || '#888'

  function getSpeedMessage() {
    if (pokemon.speed >= 100) return "This Pokémon is blazing fast! ⚡"
    if (pokemon.speed >= 70) return "Pretty speedy, not bad! 💨"
    if (pokemon.speed >= 40) return "Average speed, could be faster 😐"
    return "This one is pretty slow... 🐢"
  }

  return (
    <div style={{ textAlign: 'center', paddingTop: '20px' }}>

      <h1 style={{ fontSize: '2.5rem', textTransform: 'capitalize' }}>
        {pokemon.name}
      </h1>

      {sprite && (
        <img
          src={sprite}
          alt={pokemon.name}
          style={{ width: '200px', height: '200px', marginBottom: '20px' }}
        />
      )}

      <div style={{
        background: '#333',
        borderRadius: '12px',
        padding: '30px',
        maxWidth: '400px',
        margin: '0 auto',
        border: `3px solid ${typeColor}`
      }}>
        <h2>Stats:</h2>
        <p><strong>Type:</strong> <span style={{ color: typeColor }}>{pokemon.type}</span></p>
        <p><strong>Speed:</strong> {pokemon.speed} mph</p>
        <p><strong>Specialty:</strong> {pokemon.specialty}</p>
        <p style={{ marginTop: '20px', color: '#aaa', fontStyle: 'italic' }}>
          {getSpeedMessage()}
        </p>
      </div>

      <div style={{ marginTop: '30px', display: 'flex', gap: '16px', justifyContent: 'center' }}>
        <button
          onClick={() => navigate(`/edit/${pokemon.id}`)}
          style={{
            padding: '10px 24px',
            background: '#e63946',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Edit Pokémon
        </button>

        <button
          onClick={() => navigate('/gallery')}
          style={{
            padding: '10px 24px',
            background: '#555',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Back to Team
        </button>
      </div>

    </div>
  )
}

export default PokemonDetail