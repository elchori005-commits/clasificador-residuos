
import { useState } from 'react';
import './App.css';
export default function App() {
  const [residuo, setResiduo] = useState('');
  const [pantalla, setPantalla] = useState('inicio');

  function confirmarDeposito() {
    setResiduo('');
    setPantalla('gracias');
  
    setTimeout(() => {
      setPantalla('inicio');
    }, 4000);
  }
  if (pantalla === 'inicio') {
    return (
      <main className="bienvenida">
        <span className="icono-grande">♻️</span>
        <h1>Bienvenido</h1>
        <p>Ayúdanos a cuidar nuestro campus</p>
  
        <button onClick={() => setPantalla('clasificar')}>
          Comenzar
        </button>
      </main>
    );
  }
  
  if (pantalla === 'gracias') {
    return (
      <main className="agradecimiento">
        <span className="icono-grande">🌱</span>
        <h1>¡Gracias por reciclar!</h1>
        <p>Tu acción contribuye al medioambiente.</p>
        <p>Regresando al inicio...</p>
      </main>
    );
  }
  
  return (
    <main>
      <h1>Clasifica tus residuos</h1>
      <p>Selecciona el tipo de residuo</p>

      
<button onClick={() => setResiduo('Aprovechables')}>
  <span className="icono">♻️</span>
  <strong>Aprovechables</strong>
  <small>Papel, plástico, vidrio y cartón limpios</small>
</button>


      
<button onClick={() => setResiduo('No aprovechables')}>
  <span className="icono">🗑️</span>
  <strong>No aprovechables</strong>
  <small>Servilletas usadas, papeles contaminados y empaques sucios</small>
</button>


      
<button onClick={() => setResiduo('Orgánicos')}>
  <span className="icono">🍃</span>
  <strong>Orgánicos</strong>
  <small>Restos de alimentos, frutas y verduras</small>
</button>


<div className="canecas">
  {['Aprovechables', 'No aprovechables', 'Orgánicos'].map(
    (tipo, index) => (
      <div className={`caneca caneca-${index}`} key={tipo}>
        <div className={`tapa ${residuo === tipo ? 'abierta' : ''}`} />
        <div className="cuerpo">
          {tipo}
        </div>
      </div>
    )
  )}
</div>

      {residuo && (
        <div>
          <h2>Compartimiento abierto</h2>
          <p>{residuo}</p>
          <button onClick={confirmarDeposito}>
  Confirmar depósito y cerrar
</button>
        </div>
      )}
    </main>
  );
}
