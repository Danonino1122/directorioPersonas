import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css'; // Importamos un archivo CSS separado

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🏠 Dashboard</h1>
        <p style={styles.subtitle}>Bienvenido al sistema de directorio</p>
      </div>

      <div style={styles.welcomeCard}>
        <h2>👋 Hola, {user?.name}!</h2>
        <p>Has iniciado sesión correctamente en el sistema de directorio de personas.</p>
        <div style={styles.userInfo}>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Rol:</strong> {user?.role}</p>
        </div>
      </div>

      <div style={styles.cardsGrid}>
        <div style={styles.card}>
          <div style={styles.cardIcon}>📋</div>
          <h3>Gestión de Personas</h3>
          <p>Administra el directorio de personas: agregar, editar, eliminar y ver contactos.</p>
          <Link to="/directory" style={styles.cardButton}>
            Ir al Directorio
          </Link>
        </div>

        <div style={styles.card}>
          <div style={styles.cardIcon}>👥</div>
          <h3>Mi Perfil</h3>
          <p>Gestiona tu información personal y configuración de la cuenta.</p>
          <button style={{...styles.cardButton, backgroundColor: '#95a5a6'}}>
            Ver Perfil
          </button>
        </div>

        <div style={styles.card}>
          <div style={styles.cardIcon}>⚙️</div>
          <h3>Configuración</h3>
          <p>Configura las preferencias del sistema y opciones de visualización.</p>
          <button style={{...styles.cardButton, backgroundColor: '#95a5a6'}}>
            Configurar
          </button>
        </div>
      </div>

      <div style={styles.stats}>
        <div style={styles.statCard}>
          <h4>📊 Estadísticas</h4>
          <p>El sistema está listo para usar</p>
          <ul className="stats-list">
            <li>✅ Autenticación funcionando</li>
            <li>✅ Navegación protegida</li>
            <li>✅ Gestión de usuarios</li>
            <li>✅ CRUD de personas</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
    minHeight: 'calc(100vh - 80px)'
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem'
  },
  title: {
    fontSize: '2.5rem',
    color: '#2c3e50',
    marginBottom: '0.5rem'
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#7f8c8d'
  },
  welcomeCard: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
    textAlign: 'center'
  },
  userInfo: {
    marginTop: '1rem',
    padding: '1rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    textAlign: 'left',
    maxWidth: '300px',
    margin: '1rem auto'
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    marginBottom: '3rem'
  },
  card: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    textAlign: 'center',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
  },
  cardIcon: {
    fontSize: '3rem',
    marginBottom: '1rem'
  },
  cardButton: {
    display: 'inline-block',
    backgroundColor: '#3498db',
    color: 'white',
    padding: '0.75rem 1.5rem',
    borderRadius: '6px',
    textDecoration: 'none',
    marginTop: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease'
  },
  stats: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  statCard: {
    textAlign: 'center'
  }

};

export default Dashboard;