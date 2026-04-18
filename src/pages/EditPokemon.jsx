import { useState, useEffect } from 'react'
import { supabase } from '../client'
import { useParams, useNavigate } from 'react-router-dom'

function EditPokemon() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    speed: '',
    specialty: ''
  })

  useEffect(() => {
    async function fetchPokemon() {
      const { data, error } = await supabase
        .from('pokemon')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        console.log('Error:', error)
      } else {
        // Pre-fill the form with the current values
        setFormData({
          name: data.name,
          type: data.type,
          speed: data.speed,
          specialty: data.specialty
        })
      }
    }

    fetchPokemon()
  }, [id])

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  async function handleUpdate() {
    if (!formData.name || !formData.type || !formData.speed || !formData.specialty) {
      alert('Please fill out all fields!')
      return
    }

    const { error } = await supabase
      .from('pokemon')
      .update({
        name: formData.name,
        type: formData.type,
        speed: Number(formData.speed),
        specialty: formData.specialty
      })
      .eq('id', id)

    if (error) {
      console.log('Error:', error)
      alert('Something went wrong!')
    } else {
      navigate(`/pokemon/${id}`)
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(`Are you sure you want to delete ${formData.name}?`)
    if (!confirmed) return

    const { error } = await supabase
      .from('pokemon')
      .delete()
      .eq('id', id)

    if (error) {
      console.log('Error:', error)
      alert('Something went wrong!')
    } else {
      navigate('/gallery')
    }
  }

  return (
    <div style={{ textAlign: 'center', paddingTop: '20px' }}>

      <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
        Update Your Pokémon!
      </h1>

      <p style={{ color: '#aaa', marginBottom: '30px' }}>
        Current: {formData.name}, Speed: {formData.speed}, Type: {formData.type}
      </p>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '20px',
        flexWrap: 'wrap',
        maxWidth: '800px',
        margin: '0 auto'
      }}>

        {/* Name */}
        <div style={cardStyle}>
          <h3>Name:</h3>
          <input
            name="name"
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
            value={formData.speed}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        {/* Type */}
        <div style={cardStyle}>
          <h3>Type:</h3>
          {['Fire', 'Water', 'Grass', 'Electric', 'Psychic', 'Normal', 'Fighting', 'Ghost'].map(type => (
            <label key={type} style={{ display: 'block', marginBottom: '4px', cursor: 'pointer' }}>
              <input
                type="radio"
                name="type"
                value={type}
                checked={formData.type === type}
                onChange={handleChange}
              /> {type}
            </label>
          ))}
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

      {/* Buttons */}
      <div style={{ marginTop: '30px', display: 'flex', gap: '16px', justifyContent: 'center' }}>
        <button onClick={handleUpdate} style={saveButtonStyle}>
          Save Changes
        </button>

        <button onClick={handleDelete} style={deleteButtonStyle}>
          Delete Pokémon
        </button>

        <button onClick={() => navigate(`/pokemon/${id}`)} style={backButtonStyle}>
          Cancel
        </button>
      </div>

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

const saveButtonStyle = {
  padding: '10px 24px',
  background: '#2a9d8f',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '1rem'
}

const deleteButtonStyle = {
  padding: '10px 24px',
  background: '#e63946',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '1rem'
}

const backButtonStyle = {
  padding: '10px 24px',
  background: '#555',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '1rem'
}

export default EditPokemon