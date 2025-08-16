import React from "react";

let ComponenteTres = ({ titulo }) => {
  return (
    <div className="componente-tres">
      <p className="componente-tres-subtitulo">Componente Tres</p>
      <h3 className="componente-tres-titulo">{titulo}</h3>
    </div>
  );
}   

export default ComponenteTres;