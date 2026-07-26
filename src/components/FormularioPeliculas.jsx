import { useEffect } from "react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./FormularioPeliculas.css"

function FormularioPeliculas({Onguardar}){

    const location = useLocation();
    const navigate = useNavigate();

    const peliRecuperada = location.state?.pelicula || null;

    const [titulo, setTitulo] = useState("");
    const [genero, setGenero] = useState("");
    const [views, setViews] = useState("");
    const [director, setDirector] = useState(""); 

    const [errores, setErrores] = useState({});

    useEffect(() => {
        if (peliRecuperada) {
            setTitulo(peliRecuperada.titulo);
            setGenero(peliRecuperada.genero);
            setViews(peliRecuperada.views);
            setDirector(peliRecuperada.director);
        } else {
            setTitulo("");
            setGenero("");
            setViews("");
            setDirector("");
        }

        setErrores({});
    }, [peliRecuperada]);

    const validarFormulario = () => {
        let erroresActivos = {};

        if (!titulo || titulo.trim() === '') {
            erroresActivos.titulo = "El título no puede contener solo espacios en blanco.";
        }

        if (!director || director.trim() === '') {
            erroresActivos.director = "Se debe agregar el nombre del director de la pelicula";
        }

        return erroresActivos;
    };

    function manejarGuardar() {
        const erroresActivos = validarFormulario();

        if (Object.keys(erroresActivos).length > 0) {
            setErrores(erroresActivos);
            return;
        }

        setErrores({});

        const pelicula = {
            id: peliRecuperada !== null && peliRecuperada !== undefined ? peliRecuperada.id : Date.now(),
            titulo: titulo,
            genero: genero,
            director: director,
            views: Number(views),
        };

        Onguardar(pelicula);
        navigate("/");
    }

    function manejarCancelar() {
        navigate("/");
    }

    return(

        <div className="formulario-card">
            {/* Encabezado */}
            <div className="formulario-header">
                <h2>Información de la Película</h2>
                <span className="formulario-subtitulo">Configuración de la información</span>
            </div>

            <div className="formulario-body">
                <div className="formulario-grid">
                
                {/* TÍTULO */}
                <div className="form-group">
                    <label>Título de la Película:</label>
                    <input
                    type="text"
                    className={errores.titulo ? "input-error" : ""}
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    placeholder="Ej. Rápidos y Furiosos"
                    />
                    {errores.titulo && (
                    <span className="mensaje-error">⚠ {errores.titulo}</span>
                    )}
                </div>

                {/* GÉNERO */}
                <div className="form-group">
                    <label>Género de la película:</label>
                    <select
                    value={genero}
                    onChange={(e) => setGenero(e.target.value)}
                    >
                    <option value="" disabled>-- Selecciona una opción --</option>
                    <option value="Acción">Acción</option>
                    <option value="Terror">Terror</option>
                    <option value="Comedia">Comedia</option>
                    <option value="Romance">Romance</option>
                    <option value="Fantasía">Fantasía</option>
                    </select>
                </div>

                {/* DIRECTOR */}
                <div className="form-group">
                    <label>Director de la Película:</label>
                    <input
                    type="text"
                    className={errores.director ? "input-error" : ""}
                    value={director}
                    onChange={(e) => setDirector(e.target.value)}
                    placeholder="Ej. Christopher Nolan"
                    />
                    {errores.director && (
                    <span className="mensaje-error">⚠ {errores.director}</span>
                    )}
                </div>

                {/* VIEWS */}
                <div className="form-group">
                    <label>Views de la película:</label>
                    <input
                    type="number"
                    value={views}
                    onChange={(e) => setViews(e.target.value)}
                    placeholder="Ej. 2000"
                    />
                </div>

                </div>

                {/* ACCIONES */}
                <div className="formulario-acciones">
                <button className="btn-guardar" onClick={manejarGuardar}>
                    <span>Guardar</span>
                </button>
                <button className="btn-cancelar" onClick={manejarCancelar}>
                    <span>Cancelar</span>
                </button>
                </div>
            </div>
            </div>
    )
}

export default FormularioPeliculas;