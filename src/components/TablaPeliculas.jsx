import "./TablaPeliculas.css";
import React from 'react';
import { useNavigate } from 'react-router-dom';

function TablaPeliculas({ peliculas = [] , onEliminar }) {
  // Obtenemos el número máximo de views
  const maxViews = Math.max(...peliculas.map((pl) => pl.views || 0), 1);
  const navigate = useNavigate();

  function manejarEditar(pl){
    navigate("/editar", {state: {pelicula : pl}});

  }

  return (
    <table className="cinema-table">
      <thead>
        <tr>
          <th>Título</th>
          <th>Género</th>
          <th>Views</th>
          <th>Director</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {peliculas.map((pl) => {
          const porcentaje = Math.round((pl.views / maxViews) * 100);
          
          // Evaluamos si es >= 50% para asignar la clase de color adecuada
          const esPopular = porcentaje >= 50;
          const statusClass = esPopular ? 'high' : 'low';

          return (
            <tr key={pl.id || pl.titulo}>
              <td data-label="Título">{pl.titulo}</td>
              <td data-label="Género">{pl.genero}</td>
              <td data-label="Views">
                <div className="views-cell">
                  {/* Encabezado con número de views y el porcentaje */}
                  <div className="views-info">
                    <span className="views-count">{pl.views.toLocaleString()}</span>
                    <span className={`views-badge ${statusClass}`}>
                      {porcentaje}%
                    </span>
                  </div>
                  
                  {/* Barra de progreso con color dinámico */}
                  <div className="progress-bar-bg">
                    <div 
                      className={`progress-bar-fill ${statusClass}`}
                      style={{ width: `${porcentaje}%` }}
                    ></div>
                  </div>
                </div>
              </td>
                <td data-label="Director">{pl.director}</td>
                <td data-label="Acciones">
                  <div className="actions-cell">
                    <button 
                      className="btn-action btn-edit"
                      onClick={() => manejarEditar(pl)}
                      title="Editar Registro"
                    >
                      ✏️ Editar
                    </button>
                    <button 
                      className="btn-action btn-delete"
                      onClick={() => onEliminar(pl.id)}
                      title="Eliminar Registro"
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default TablaPeliculas;