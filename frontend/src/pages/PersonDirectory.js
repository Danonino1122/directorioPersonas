import React, { useState, useEffect } from 'react';
import { personService } from '../services/authService';

const PersonDirectory = () => {
  const [persons, setPersons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    position: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadPersons();
  }, []);

  const loadPersons = async () => {
    try {
      setLoading(true);
      const data = await personService.getAll();
      setPersons(data);
    } catch (error) {
      console.error('Error cargando personas:', error);
      setError('Error al cargar las personas');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validaciones
    if (!formData.name || !formData.email || !formData.phone || !formData.department || !formData.position) {
      setError('Todos los campos son requeridos');
      return;
    }

    try {
      if (editingId) {
        await personService.update(editingId, formData);
        setSuccess('Persona actualizada correctamente');
      } else {
        await personService.create(formData);
        setSuccess('Persona agregada correctamente');
      }
      
      setShowForm(false);
      setFormData({ name: '', email: '', phone: '', department: '', position: '' });
      setEditingId(null);
      loadPersons();

      // Limpiar mensaje de éxito después de 3 segundos
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error guardando persona:', error);
      setError(error.response?.data?.message || 'Error al guardar la persona');
    }
  };

  const handleEdit = (person) => {
    setFormData({
      name: person.name,
      email: person.email,
      phone: person.phone,
      department: person.department,
      position: person.position
    });
    setEditingId(person._id);
    setShowForm(true);
    setError('');
    setSuccess('');
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta persona?')) {
      try {
        await personService.delete(id);
        setSuccess('Persona eliminada correctamente');
        loadPersons();
        setTimeout(() => setSuccess(''), 3000);
      } catch (error) {
        console.error('Error eliminando persona:', error);
        setError('Error al eliminar la persona');
      }
    }
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', phone: '', department: '', position: '' });
    setEditingId(null);
    setShowForm(false);
    setError('');
    setSuccess('');
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.loading}>🔄 Cargando directorio...</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1>👥 Directorio de Personas</h1>
          <p style={styles.subtitle}>Gestiona los contactos de tu organización</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          style={styles.addButton}
        >
          ➕ Agregar Persona
        </button>
      </div>

      {error && (
        <div style={styles.error}>
          ⚠️ {error}
        </div>
      )}

      {success && (
        <div style={styles.success}>
          ✅ {success}
        </div>
      )}

      {showForm && (
        <div style={styles.formOverlay}>
          <div style={styles.formContainer}>
            <h2>{editingId ? '✏️ Editar Persona' : '👤 Agregar Nueva Persona'}</h2>
            
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Nombre completo *</label>
                <input
                  type="text"
                  placeholder="Ej: Juan Pérez"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Email *</label>
                <input
                  type="email"
                  placeholder="Ej: juan@empresa.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Teléfono *</label>
                <input
                  type="tel"
                  placeholder="Ej: +1 234 567 8900"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Departamento *</label>
                <input
                  type="text"
                  placeholder="Ej: Ventas, IT, Recursos Humanos"
                  value={formData.department}
                  onChange={(e) => setFormData({...formData, department: e.target.value})}
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Cargo *</label>
                <input
                  type="text"
                  placeholder="Ej: Gerente, Desarrollador, Analista"
                  value={formData.position}
                  onChange={(e) => setFormData({...formData, position: e.target.value})}
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formButtons}>
                <button type="submit" style={styles.saveButton}>
                  {editingId ? '💾 Actualizar' : '💾 Guardar'}
                </button>
                <button 
                  type="button" 
                  onClick={resetForm}
                  style={styles.cancelButton}
                >
                  ❌ Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {persons.length === 0 ? (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>📭</div>
          <h3>No hay personas en el directorio</h3>
          <p>Comienza agregando la primera persona a tu directorio.</p>
          <button 
            onClick={() => setShowForm(true)}
            style={styles.addButton}
          >
            ➕ Agregar Primera Persona
          </button>
        </div>
      ) : (
        <div style={styles.grid}>
          {persons.map(person => (
            <div key={person._id} style={styles.card}>
              <div style={styles.cardHeader}>
                <h3 style={styles.cardTitle}>{person.name}</h3>
                <span style={styles.cardBadge}>{person.department}</span>
              </div>
              
              <div style={styles.cardContent}>
                <p style={styles.cardText}>
                  <span style={styles.cardLabel}>📧 Email:</span> 
                  {person.email}
                </p>
                <p style={styles.cardText}>
                  <span style={styles.cardLabel}>📞 Teléfono:</span> 
                  {person.phone}
                </p>
                <p style={styles.cardText}>
                  <span style={styles.cardLabel}>💼 Cargo:</span> 
                  {person.position}
                </p>
                {person.createdBy && (
                  <p style={styles.cardText}>
                    <span style={styles.cardLabel}>👤 Creado por:</span> 
                    {person.createdBy.name}
                  </p>
                )}
              </div>

              <div style={styles.cardActions}>
                <button 
                  onClick={() => handleEdit(person)}
                  style={styles.editButton}
                  title="Editar persona"
                >
                  ✏️ Editar
                </button>
                <button 
                  onClick={() => handleDelete(person._id)}
                  style={styles.deleteButton}
                  title="Eliminar persona"
                >
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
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
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    gap: '1rem'
  },
  subtitle: {
    color: '#7f8c8d',
    marginTop: '0.5rem'
  },
  addButton: {
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    whiteSpace: 'nowrap'
  },
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '50vh'
  },
  loading: {
    fontSize: '1.25rem',
    color: '#666'
  },
  error: {
    backgroundColor: '#fee',
    color: '#c53030',
    padding: '1rem',
    borderRadius: '8px',
    marginBottom: '1.5rem',
    border: '1px solid #fed7d7'
  },
  success: {
    backgroundColor: '#f0fff4',
    color: '#2d7d32',
    padding: '1rem',
    borderRadius: '8px',
    marginBottom: '1.5rem',
    border: '1px solid #c3e6cb'
  },
  formOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '1rem'
  },
  formContainer: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '12px',
    width: '100%',
    maxWidth: '500px',
    maxHeight: '90vh',
    overflowY: 'auto'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column'
  },
  label: {
    fontWeight: '600',
    marginBottom: '0.5rem',
    color: '#2c3e50'
  },
  input: {
    padding: '0.75rem',
    border: '2px solid #e8eeef',
    borderRadius: '6px',
    fontSize: '1rem',
    transition: 'all 0.3s ease'
  },
  formButtons: {
    display: 'flex',
    gap: '1rem',
    marginTop: '1rem'
  },
  saveButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    flex: 1,
    transition: 'all 0.3s ease'
  },
  cancelButton: {
    backgroundColor: '#95a5a6',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    flex: 1,
    transition: 'all 0.3s ease'
  },
  emptyState: {
    textAlign: 'center',
    padding: '4rem 2rem',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  emptyIcon: {
    fontSize: '4rem',
    marginBottom: '1rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '1.5rem'
  },
  card: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    border: '1px solid #e0e0e0',
    transition: 'all 0.3s ease'
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1rem'
  },
  cardTitle: {
    margin: 0,
    color: '#2c3e50',
    fontSize: '1.25rem',
    fontWeight: '600'
  },
  cardBadge: {
    backgroundColor: '#e8f4fd',
    color: '#3498db',
    padding: '0.25rem 0.75rem',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '600'
  },
  cardContent: {
    marginBottom: '1.5rem'
  },
  cardText: {
    margin: '0.75rem 0',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.5rem'
  },
  cardLabel: {
    fontWeight: '600',
    color: '#2c3e50',
    minWidth: '100px'
  },
  cardActions: {
    display: 'flex',
    gap: '0.75rem'
  },
  editButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '500',
    flex: 1,
    transition: 'all 0.3s ease'
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '500',
    flex: 1,
    transition: 'all 0.3s ease'
  }
};

// Efectos hover
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = `
    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 15px rgba(0,0,0,0.2);
    }
    button:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    }
    input:focus {
      border-color: #3498db !important;
      box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1) !important;
    }
  `;
  document.head.appendChild(style);
});

export default PersonDirectory;