import { useState } from "react"; // importa el hook useState de react para manejar el estado dentro del componente
import reactLogo from "./assets/react.svg"; // importa el logo de react
import viteLogo from "/vite.svg"; // importa el logo de vite
import "./App.css"; // importa los estilos CSS para este componente
import { useEffect } from "react"; // Importa el hook useEffect de react para ejecutar codigo despues de renderizar el codigo.
import axios from "axios"; // importa la biblioteca Axios para peticiones http para las API

// Define el componente principal de la aplicación, una función de React.
function App() {
  // Define una variable de estado 'user' (que contendrá la lista de usuarios) y
  // su función actualizadora 'setUsers'. Inicializa 'user' como un array vacío.
  const [user, setUsers] = useState([]);

  // Define una función asíncrona para obtener los datos de los usuarios de la API.
  const getUsers = async () => {
    // Hace una petición GET a la API externa (jsonplaceholder) usando Axios.
    // 'await' espera a que la promesa de la petición se resuelva.
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );
    // Muestra la respuesta completa de la API en la consola del navegador.
    console.log(response);
    // Actualiza el estado 'user' con la lista de usuarios recibida (response.data).
    setUsers(response.data);
  };

  // Hook 'useEffect' para ejecutar código una vez que el componente se monta.
  useEffect(() => {
    // Llama a la función getUsers para cargar los datos cuando el componente se inicia.
    getUsers();
    // El array de dependencias vacío '[]' asegura que esta función se ejecute solo una vez.
  }, []);

  // Procesa el array 'user' usando el método 'map' para crear un array de elementos JSX.
  const HTMLusers = user.map((user) => {
    return (
      // Contenedor principal de la tarjeta de usuario.
      // 'key' es esencial en React para identificar elementos de la lista.
      <div key={user.id} className="user-card">
        {/*// Título de la tarjeta (nombre del usuario).*/}
        <h2 className="card-title">{user.name}</h2>

        {/** Parrafo para mostrar el contenido del correo */}
        <p className="card-info">
          {/** Etiquesta para el campo */}
          <span className="info-label">**Correo:**</span>
          {/** Enlace para el correo electronico */}
          <a href={`mailto:${user.email}`} className="card-link">
            {user.email}
          </a>
        </p>

        {/** Parrafo para mostrar el nombre del usuario al que esta escogido */}
        <p className="card-info">
          <span className="info-label">Usuario:</span> {user.username}
        </p>

        {/** Parrafo para mostrar la ciudad de la persona escogida*/}
        <p className="card-info">
          <span className="info-label">Ciudad:</span> {user.address.city}
        </p>

        {/** Parrafo para mostrar el telefono de la persona escogida*/}
        <p className="card-info">
          <span className="info-label">Teléfono:</span> {user.phone}
        </p>
      </div>
    );
  });

  return (
    <>
      {/* Contenedor principal de la aplicación.*/}
      <div>
        {/* Titulo principal de la Aplicacion */}
        <h1 className="main-title">
          Axios | Llamada a una API | Direcctorio de Usuarios
        </h1>

        {/* Seccion que contendra el grid de los usuarios */}
        <section className="users-container">
          {/* Renderizado Condicional: Si el array 'user' está vacío (longitud 0)...*/}
          {user.length === 0 ? (
            <p className="loading-message">Cargando usuarios...</p>
          ) : (
            HTMLusers
          )}
        </section>

        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
