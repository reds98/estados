import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Banner from './Banner'
import Producto from './Producto'
import Carrito from './Carrito'
import Tarjeta from './Tarjeta'

function App() {


  
  return (
    <>
        <h1>Esto es una pagina de compras</h1>
        <Tarjeta precio={1000} />
         <Tarjeta precio={5000} />

    </>
  )
}

export default App
