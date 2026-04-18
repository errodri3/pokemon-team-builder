import { Link, Outlet, useLocation } from 'react-router-dom'
import './App.css'

function App() {
  const location = useLocation()

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>

      {/* Sidebar */}
      <nav style={{
        width: '140px',
        background: 'linear-gradient(180deg, #cc0000 0%, #990000 50%, #1a1a1a 100%)',
        padding: '20px 10px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        boxShadow: '4px 0 12px rgba(0,0,0,0.5)',
        position: 'relative'
      }}>

        {/* Pokéball logo at top */}
        <div style={{ marginBottom: '20px', textAlign: 'center' }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'linear-gradient(180deg, white 50%, #cc0000 50%)',
            border: '3px solid #333',
            position: 'relative',
            margin: '0 auto 8px auto'
          }}>
            <div style={{
              position: 'absolute',
              width: '100%',
              height: '4px',
              background: '#333',
              top: '50%',
              transform: 'translateY(-50%)'
            }} />
            <div style={{
              position: 'absolute',
              width: '14px',
              height: '14px',
              background: 'white',
              border: '3px solid #333',
              borderRadius: '50%',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)'
            }} />
          </div>
          <p style={{ color: 'white', fontSize: '0.7rem', fontWeight: 'bold' }}>POKÉMON</p>
        </div>

        {/* Nav links */}
        {[
          { to: '/', label: 'Home' },
          { to: '/create', label: 'Add Pokémon' },
          { to: '/gallery', label: 'My Team' }
        ].map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            style={{
              color: 'white',
              textDecoration: 'none',
              padding: '10px 12px',
              borderRadius: '8px',
              width: '100%',
              textAlign: 'center',
              fontSize: '0.9rem',
              fontWeight: 'bold',
              background: location.pathname === to ? 'rgba(255,255,255,0.25)' : 'transparent',
              border: location.pathname === to ? '1px solid rgba(255,255,255,0.4)' : '1px solid transparent',
              transition: 'all 0.2s'
            }}
          >
            {label}
          </Link>
        ))}

        {/* Bottom decoration */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          fontSize: '1.5rem'
        }}>
          ⚡
        </div>

      </nav>

      {/* Main content */}
      <main style={{
        flex: 1,
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        color: 'white',
        padding: '40px',
        minHeight: '100vh'
      }}>
        <Outlet />
      </main>

    </div>
  )
}

export default App