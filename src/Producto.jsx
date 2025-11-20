import React from "react";
import { useState } from "react";
function Producto({cantidad, setCantidad, nombre}) {

    const incrementar = () => {
        setCantidad(cantidad + 1);
    };

    const decrementar = () => {
        if (cantidad > 0) {
            setCantidad(cantidad - 1);
        }
    };

    return (
        <div>
            <h2>Componente Producto</h2>
            <h2>{nombre}</h2>
            <p>Cantidad: {cantidad}</p>
            <button onClick={incrementar}>+</button>
            <button onClick={decrementar}>-</button>
           
        </div>
    );
}

export default Producto;    