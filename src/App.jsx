import { useState, useEffect } from 'react';
import './App.css'
import TablaPeliculas from './components/TablaPeliculas.jsx';
import data from './data/peliculas.js'
import FormularioPeliculas from './components/FormularioPeliculas.jsx';

import { BrowserRouter, Route, Routes, Outlet } from 'react-router-dom';

import Navbar from './components/Navbar';


function LayoutConNavbar() {
  return (
    <>
      <Navbar />
      <Outlet /> 
    </>
  );
}

function App() {

  const [peliculas, setPeliculas] = useState(() => {
    const datosGuardados = localStorage.getItem("lista_peliculas");
      if (datosGuardados) {
        const parsed = JSON.parse(datosGuardados);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
      return data;
  });

  const [toast, setToast] = useState({ visible: false, mensaje: "" });

  useEffect(() => {
    localStorage.setItem("lista_peliculas", JSON.stringify(peliculas));
  }, [peliculas]);

  function agregarPelicula(nuevaPelicula){
    setPeliculas([...peliculas, nuevaPelicula]);
    setToast({ visible: true, mensaje: "Pelicula añadida al slot correctamente!" });
  }

  function eliminarPelicula(id){
    const filtrados = peliculas.filter((pl) => pl.id !== id);
    setPeliculas(filtrados); 
    setToast({ visible: true, mensaje: "Pelicula eliminada del registro!" });
  }

  function editarPelicula(peliculaEditada){
    const actualizados = peliculas.map((pl) =>{
      if(pl.id === peliculaEditada.id){
        return peliculaEditada;
      }else{
        return pl;
      }
    });
    setPeliculas(actualizados);
    setToast({ visible: true, mensaje: "¡Datos actualizados con éxito!" });
  }

  function manejarGuardar(pelicula){
    const existe = peliculas.find((pl)=> pl.id === pelicula.id)
    if(existe){
      editarPelicula(pelicula);
    }else{
      agregarPelicula(pelicula);
    }
  }

  return (
    <BrowserRouter>
      
      <Routes>
        <Route element={<LayoutConNavbar />}>
          <Route
            path='/'
            element={
              <TablaPeliculas
                peliculas={peliculas}
                onEliminar={eliminarPelicula}
              />
            }
          />

          <Route
            path='/nuevo'
            element={
              <FormularioPeliculas
                Onguardar={manejarGuardar}
              />
            }
          />

          <Route
            path='/editar'
            element={
              <FormularioPeliculas
                Onguardar={manejarGuardar}
              />
            }
          />
        </Route>

      </Routes>
    </BrowserRouter>
  )

}

export default App;