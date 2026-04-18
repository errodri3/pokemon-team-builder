function Home() {
  return (
    <div style={{ textAlign: 'center', paddingTop: '40px' }}>
      
      <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>
        Welcome to the Pokémon Team Builder!
      </h1>
      
      <p style={{ fontSize: '1.2rem', color: '#aaa', marginBottom: '40px' }}>
        Build your ultimate Pokémon team and send them into battle!
      </p>

      {/* Official Pokemon logo from their website */}
      <img 
        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
        alt="Pikachu"
        style={{ width: '200px' }}
      />

      <p style={{ marginTop: '40px', color: '#aaa' }}>
        Use the sidebar to add Pokémon or view your team!
      </p>

    </div>
  )
}

export default Home