import { useState } from 'react'
import { supabase } from '../client'
import { useNavigate } from 'react-router-dom'

// Which types are allowed for each category
const categoryTypes = {
  Starter: ['Fire', 'Water', 'Grass'],
  Legendary: ['Psychic', 'Electric', 'Ghost'],
  Common: ['Normal', 'Fighting'],
  'Pseudo-Legendary': ['Fire', 'Psychic', 'Fighting', 'Ghost']
}

function CreatePokemon() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    type: '',
    speed: '',
    specialty: ''
  })

  function handleChange(e) {
    // If category changes, reset the type since old type might not be allowed
    if (e.target.name === 'category') {
      setFormData({ ...formData, category: e.target.value, type: '' })
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value })
    }
  }

  async function handleSubmit() {
    if (!formData.name || !formData.category || !formData.type || !formData.speed || !formData.specialty) {
      alert('Please fill out all fields!')
      return
    }

    const { error } = await supabase
      .from('pokemon')
      .insert([{
        name: formData.name,
        category: formData.category,
        type: formData.type,
        speed: Number(formData.speed),
        specialty: formData.specialty
      }])

    if (error) {
      console.log('Error:', error)
      alert('Something went wrong!')
    } else {
      navigate('/gallery')
    }
  }

  // Get the allowed types based on selected category
  const allowedTypes = formData.category ? categoryTypes[formData.category] : []

  return (
    <div style={{ textAlign: 'center', paddingTop: '20px' }}>

      <h1 style={{ fontSize: '2.5rem', marginBottom: '30px' }}>
        Add a New Pokémon
      </h1>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '20px',
        flexWrap: 'wrap',
        maxWidth: '900px',
        margin: '0 auto'
      }}>

        {/* Name */}
        <div style={cardStyle}>
          <h3>Name:</h3>
          <input
            name="name"
            placeholder="Enter Pokémon name"
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        {/* Speed */}
        <div style={cardStyle}>
          <h3>Speed:</h3>
          <input
            name="speed"
            type="number"
            placeholder="Enter speed (e.g. 90)"
            value={formData.speed}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        {/* Category -- pick this FIRST */}
        <div style={cardStyle}>
          <h3>Category:</h3>
          {Object.keys(categoryTypes).map(cat => (
            <label key={cat} style={{ display: 'block', marginBottom: '4px', cursor: 'pointer' }}>
              <input
                type="radio"
                name="category"
                value={cat}
                checked={formData.category === cat}
                onChange={handleChange}
              /> {cat}
            </label>
          ))}
        </div>

        {/* Type -- only shows allowed types based on category */}
        <div style={cardStyle}>
          <h3>Type:</h3>
          {formData.category === '' ? (
            <p style={{ color: '#aaa', fontSize: '0.9rem' }}>Pick a category first!</p>
          ) : (
            allowedTypes.map(type => (
              <label key={type} style={{ display: 'block', marginBottom: '4px', cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="type"
                  value={type}
                  checked={formData.type === type}
                  onChange={handleChange}
                /> {type}
              </label>
            ))
          )}
        </div>

        {/* Specialty */}
        <div style={cardStyle}>
          <h3>Specialty:</h3>
          {['Attack', 'Defense', 'Speed', 'Support', 'Balanced'].map(spec => (
            <label key={spec} style={{ display: 'block', marginBottom: '4px', cursor: 'pointer' }}>
              <input
                type="radio"
                name="specialty"
                value={spec}
                checked={formData.specialty === spec}
                onChange={handleChange}
              /> {spec}
            </label>
          ))}
        </div>

      </div>

      <button onClick={handleSubmit} style={buttonStyle}>
        Create Pokémon!
      </button>

    </div>
  )
}

const cardStyle = {
  background: '#333',
  padding: '20px',
  borderRadius: '10px',
  minWidth: '180px',
  textAlign: 'left'
}

const inputStyle = {
  background: '#222',
  color: 'white',
  border: '1px solid #555',
  padding: '8px',
  borderRadius: '6px',
  width: '100%',
  marginTop: '8px'
}

const buttonStyle = {
  marginTop: '30px',
  padding: '12px 30px',
  fontSize: '1.1rem',
  background: '#e63946',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer'
}

export default CreatePokemon