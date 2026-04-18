import { useState, useEffect } from 'react'
import { supabase } from '../client'
import { useNavigate } from 'react-router-dom'

function Gallery() {
  const navigate = useNavigate()
  const [pokemon, setPokemon] = useState([])

  async function fetchPokemon() {
    const { data, error } = await supabase
      .from('pokemon')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.log('Error:', error)
    } else {
      setPokemon(data)
    }
  }

  useEffect(() => {
    async function loadPokemon() {
      await fetchPokemon()
    }
    loadPokemon()
  }, [])

  if (pokemon.length === 0) {
    return (
      <div style={{ textAlign: 'center', paddingTop: '60px' }}>
        <h1 style={{ fontSize: '2.5rem' }}>Your Pokémon Team!</h1>
        <p style={{ color: '#aaa', marginTop: '20px' }}>You haven't added any Pokémon yet!</p>
        <button
          onClick={() => navigate('/create')}
          style={buttonStyle}
        >
          Add one here!
        </button>
      </div>
    )
  }

  const battlePower = getBattlePower(pokemon)
  const tier = getPowerTier(battlePower)

  return (
    <div style={{ textAlign: 'center' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Your Pokémon Team!</h1>

      {/* Power tier banner */}
      <div style={{
        background: tier.banner,
        borderRadius: '8px',
        padding: '12px',
        maxWidth: '700px',
        margin: '0 auto 20px auto'
      }}>
        <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: 'bold' }}>{tier.label}</p>
        <p style={{ margin: '4px 0 0 0', color: '#eee', fontSize: '0.9rem' }}>
          Battle Power: {battlePower}/100 — {tier.message}
        </p>
      </div>

      <StatsPanel pokemon={pokemon} />

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '20px',
        maxWidth: '900px',
        margin: '0 auto',
        padding: '10px',
        borderRadius: '12px',
        border: tier.border,
        background: tier.background
      }}>
        {pokemon.map(p => (
          <PokemonCard key={p.id} pokemon={p} navigate={navigate} />
        ))}
      </div>
    </div>
  )
}

function getBattlePower(pokemon) {
  if (pokemon.length === 0) return 0

  const avgSpeed = pokemon.reduce((sum, p) => sum + p.speed, 0) / pokemon.length
  const speedScore = Math.round((avgSpeed / 150) * 40)

  const attackCount = pokemon.filter(p => p.specialty === 'Attack' || p.specialty === 'Speed').length
  const specialtyScore = Math.round((attackCount / pokemon.length) * 30)

  const legendaryCount = pokemon.filter(p => p.category === 'Legendary').length
  const legendaryScore = Math.round((legendaryCount / pokemon.length) * 30)

  return speedScore + specialtyScore + legendaryScore
}

function getPowerTier(score) {
  if (score >= 90) return {
    label: '🌟 Legendary Team!',
    border: '3px solid transparent',
    background: 'linear-gradient(#1a1a1a, #1a1a1a) padding-box, linear-gradient(90deg, red, orange, yellow, green, blue, purple) border-box',
    banner: '#9b59b6',
    message: 'Your team is absolutely unstoppable!'
  }
  if (score >= 70) return {
    label: '🏆 Elite Team!',
    border: '3px solid #ffd700',
    background: '#1a1a1a',
    banner: '#f39c12',
    message: 'Your team is seriously powerful!'
  }
  if (score >= 40) return {
    label: '⚔️ Decent Team',
    border: '3px solid #aaa',
    background: '#1a1a1a',
    banner: '#666',
    message: 'Not bad, but there is room to improve!'
  }
  return {
    label: '🌱 Beginner Team',
    border: '3px solid #444',
    background: '#1a1a1a',
    banner: '#333',
    message: 'Keep training, you will get there!'
  }
}

function StatsPanel({ pokemon }) {
  const avgSpeed = Math.round(
    pokemon.reduce((sum, p) => sum + p.speed, 0) / pokemon.length
  )

  const typeCounts = {}
  pokemon.forEach(p => {
    typeCounts[p.type] = (typeCounts[p.type] || 0) + 1
  })
  const mostCommonType = Object.keys(typeCounts).sort((a, b) => typeCounts[b] - typeCounts[a])[0]

  const specCounts = {}
  pokemon.forEach(p => {
    specCounts[p.specialty] = (specCounts[p.specialty] || 0) + 1
  })
  const mostCommonSpec = Object.keys(specCounts).sort((a, b) => specCounts[b] - specCounts[a])[0]

  const typeBreakdown = Object.entries(typeCounts).map(([type, count]) => ({
    type,
    percent: Math.round((count / pokemon.length) * 100)
  }))

  return (
    <div style={{
      background: '#222',
      border: '2px solid #444',
      borderRadius: '12px',
      padding: '20px',
      maxWidth: '700px',
      margin: '0 auto 40px auto',
      textAlign: 'left'
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '16px' }}>📊 Team Stats</h2>

      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '16px' }}>

        <div style={statBoxStyle}>
          <p style={statLabelStyle}>Total Pokémon</p>
          <p style={statValueStyle}>{pokemon.length}</p>
        </div>

        <div style={statBoxStyle}>
          <p style={statLabelStyle}>Avg Speed</p>
          <p style={statValueStyle}>{avgSpeed} mph</p>
        </div>

        <div style={statBoxStyle}>
          <p style={statLabelStyle}>Top Type</p>
          <p style={statValueStyle}>{mostCommonType}</p>
        </div>

        <div style={statBoxStyle}>
          <p style={statLabelStyle}>Top Specialty</p>
          <p style={statValueStyle}>{mostCommonSpec}</p>
        </div>

      </div>

      <div style={{ marginTop: '16px' }}>
        <p style={{ color: '#aaa', marginBottom: '8px' }}>Type Breakdown:</p>
        {typeBreakdown.map(({ type, percent }) => (
          <div key={type} style={{ marginBottom: '6px' }}>
            <span style={{ color: '#ddd', marginRight: '8px', minWidth: '80px', display: 'inline-block' }}>{type}</span>
            <div style={{ display: 'inline-block', background: '#444', borderRadius: '4px', width: '200px', height: '12px', verticalAlign: 'middle' }}>
              <div style={{ background: '#e63946', width: `${percent}%`, height: '100%', borderRadius: '4px' }} />
            </div>
            <span style={{ color: '#aaa', marginLeft: '8px' }}>{percent}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function PokemonCard({ pokemon, navigate }) {
  const [sprite, setSprite] = useState(null)

  useEffect(() => {
    async function fetchSprite() {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon.name.toLowerCase()}`)
        const data = await res.json()
        setSprite(data.sprites.front_default)
      } catch {
        setSprite(null)
      }
    }
    fetchSprite()
  }, [pokemon.name])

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
  const borderColor = typeColors[pokemon.type] || '#888'

  return (
    <div
      onClick={() => navigate(`/pokemon/${pokemon.id}`)}
      style={{
        background: '#333',
        borderRadius: '12px',
        padding: '16px',
        border: `3px solid ${borderColor}`,
        cursor: 'pointer',
        transition: 'transform 0.2s',
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      {sprite
        ? <img src={sprite} alt={pokemon.name} style={{ width: '96px', height: '96px' }} />
        : <div style={{ width: '96px', height: '96px', margin: '0 auto', background: '#555', borderRadius: '50%' }} />
      }

      <p><strong>Name:</strong> {pokemon.name}</p>
      <p><strong>Speed:</strong> {pokemon.speed} mph</p>
      <p><strong>Type:</strong> {pokemon.type}</p>

      <button
        onClick={e => { e.stopPropagation(); navigate(`/edit/${pokemon.id}`) }}
        style={buttonStyle}
      >
        Edit
      </button>
    </div>
  )
}

const buttonStyle = {
  marginTop: '12px',
  padding: '8px 20px',
  background: '#e63946',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer'
}

const statBoxStyle = {
  background: '#333',
  borderRadius: '8px',
  padding: '12px 20px',
  textAlign: 'center',
  minWidth: '120px'
}

const statLabelStyle = {
  color: '#aaa',
  fontSize: '0.85rem',
  margin: '0 0 4px 0'
}

const statValueStyle = {
  color: 'white',
  fontSize: '1.3rem',
  fontWeight: 'bold',
  margin: 0
}

export default Gallery