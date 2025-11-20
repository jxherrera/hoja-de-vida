import React, { useState } from 'react';
import './App.css';

function App() {
  const [isEditing, setIsEditing] = useState(false);

  const [cvData, setCvData] = useState({
    fullName: "Josue Herrera",
    title: "Desarrollador de Software",
    email: "jxherrera@puce.edu.ec",
    phone: "+593 963 543 194",
    summary: "Soy un desarrollador con experiencia en html. css, javascript y react.",
    experience: "Desarrollador Frontend en MINTEL\n- Desarrollador Frontend en SCOUTECUADOR.\n- Practicante en PUCE",
    education: "Tecnico superior en desarrollo de software - Pontifica universidad catolica del ecuador."
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCvData({
      ...cvData,
      [name]: value
    });
  };

  return (
    <div className="cv-container">
      <button 
        className={`btn-action ${isEditing ? 'save' : ''}`} 
        onClick={() => setIsEditing(!isEditing)}
      >
        {isEditing ? 'Guardar Cambios' : 'Editar Hoja de Vida'}
      </button>

      <header className="header">
        {isEditing ? (
          <>
            <label>Nombre Completo:</label>
            <input 
              type="text" 
              name="fullName" 
              value={cvData.fullName} 
              onChange={handleChange} 
            />
            <label>Título Profesional:</label>
            <input 
              type="text" 
              name="title" 
              value={cvData.title} 
              onChange={handleChange} 
            />
          </>
        ) : (
          <>
            <h1>{cvData.fullName}</h1>
            <h3>{cvData.title}</h3>
          </>
        )}
      </header>

      <section className="section">
        <h2>Contacto</h2>
        {isEditing ? (
          <>
            <label>Email:</label>
            <input type="email" name="email" value={cvData.email} onChange={handleChange} />
            <label>Teléfono:</label>
            <input type="text" name="phone" value={cvData.phone} onChange={handleChange} />
          </>
        ) : (
          <p><strong>Email:</strong> {cvData.email} | <strong>Teléfono:</strong> {cvData.phone}</p>
        )}
      </section>

      <section className="section">
        <h2>Perfil Profesional</h2>
        {isEditing ? (
          <textarea 
            name="summary" 
            value={cvData.summary} 
            onChange={handleChange} 
          />
        ) : (
          <p>{cvData.summary}</p>
        )}
      </section>

      <section className="section">
        <h2>Experiencia Laboral</h2>
        {isEditing ? (
          <textarea 
            name="experience" 
            value={cvData.experience} 
            onChange={handleChange} 
          />
        ) : (

          <p style={{ whiteSpace: 'pre-line' }}>{cvData.experience}</p>
        )}
      </section>

      <section className="section">
        <h2>Educación</h2>
        {isEditing ? (
          <textarea 
            name="education" 
            value={cvData.education} 
            onChange={handleChange} 
          />
        ) : (
          <p style={{ whiteSpace: 'pre-line' }}>{cvData.education}</p>
        )}
      </section>
    </div>
  );
}

export default App;