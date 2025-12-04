import { useState } from 'react'
import TestController from './modules/test/test.controller';
import './App.css'

function App() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [res, setRes] = useState(0);
  
  const handleSend = async () => {
      if (!a || !b) {
          alert("Favor de ingresar datos válidos");
      } else {
          try {
              await TestController.callAPI(a, b);
          } catch (error) {
              console.error(error);
              alert("Error al llamar la API");
          }
      }
  }

  return (
    <>
      <nav className='navbar navbar-expand-lg bg-body-tertiary'>
        <div className="container-fluid">
          <span>Miguel Angel Sotelo Contreras 10D</span>
        </div>
      </nav>

      <div className="container mt-5">
        <h2>Formulario para suma de 2 números</h2>

        <hr />
        <input type="number" className='form-control mt-1' onChange={(e) => setA(e.target.value)} placeholder='Número 1'/>
        <input type="number" className='form-control mt-1' onChange={(e) => setB(e.target.value)} placeholder='Número 2'/>
        <button className="btn btn-primary" onClick={handleSend}>Enviar</button>
      </div>
    </>
  )
}

export default App
