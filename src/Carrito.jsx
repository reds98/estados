import React from "react";

function Carrito({cantidad, nombre}) {
  return (
    <div>
      <h2>Este es el componente Carrito</h2>
        <p>Producto: {nombre}</p>
        <p>Cantidad: {cantidad}</p>
    </div>
  );
}

export default Carrito;