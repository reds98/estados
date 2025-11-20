import React from "react";
import { useState } from "react";

function Banner() {


    const [precio, setPrecio] = useState(100);
    const [nombre,setNombre]= useState("Producto A");
    const [descuento,setDescuento]= useState(true);
    const [etiquetas,setEtiquetas]= useState(["Nuevo","Oferta"]);
    const [user,setUser]= useState({id:1, nombre:"Juan", premium:true});


    const incrementar = () => {
       setPrecio(precio + 10);
       console.log(precio);
        console.log("Incrementar");
    }
    
    const cambiarNombre = () => {
        if (nombre === "Producto A") {
            setNombre("Producto B");
        } else {
            setNombre("Producto A");
        }
    }

    return (
        <div>
            <h2>Welcome to the Banner Component!</h2>
            <h3>nombre {nombre}</h3>
            <p>El precio es: {precio}</p>
            <button onClick={cambiarNombre}>Cambiar Nombre</button>
            <button onClick={incrementar}>Incrementar</button>
        </div>
    );
}

export default Banner;