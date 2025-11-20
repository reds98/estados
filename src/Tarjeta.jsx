import React from "react";
import { useState } from "react";

function Tarjeta({precio}) {

    const [cantidad, setCantidad] = useState(1);
    const incrementar = () => {
        setCantidad(cantidad + 1);
    }
    const decrementar = () => {
        if (cantidad > 0) {
            setCantidad(cantidad - 1);
        }
    }
    return (
        <div>
            <h2>Tarjeta de Producto</h2>
           {
            precio > 3000 ? <p>Producto VIP</p>
            : null
           }
           {
            cantidad > 5 ? <p>El producto tiene envio gratis</p>
            : null
           }
            <h3>Precio {precio}</h3>

            <h3>Cantidad: {cantidad}</h3>
            <button onClick={incrementar}>+</button>
            <button onClick={decrementar}>-</button>
        </div>
    )
}

export default Tarjeta;