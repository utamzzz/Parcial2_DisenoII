const modos = [
    { nombre: "Battle Royale", descripcion: "Cae en la isla y sobrevive hasta ser el último.", jugadores: "Hasta 100" },
    { nombre: "Creativo", descripcion: "Crea tus propias islas y juegos.", jugadores: "Variable" },
    { nombre: "Escuadrones", descripcion: "Juega en equipo con tus amigos.", jugadores: "4" }
  ];
  
  const contenedorModos = document.getElementById("modos");
  
  for (let i = 0; i < modos.length; i++) {
  
    const columna = document.createElement("div");
    columna.className = "col-12 col-md-4";
  
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta tarjeta-modo";
    tarjeta.setAttribute("title", "Modo " + modos[i].nombre);
    tarjeta.innerHTML = "<h3>" + modos[i].nombre + "</h3>" +
      "<p>" + modos[i].descripcion + "</p>" +
      "<p>Jugadores: " + modos[i].jugadores + "</p>";
  
    columna.appendChild(tarjeta);
    contenedorModos.appendChild(columna);
  }
  
  const tarjetasModo = document.getElementsByClassName("tarjeta-modo");
  
  for (let i = 0; i < tarjetasModo.length; i++) {
    tarjetasModo[i].addEventListener("mouseenter", function () {
      tarjetasModo[i].style.borderColor = "#ffd43b";
    });
  
    tarjetasModo[i].addEventListener("mouseleave", function () {
      tarjetasModo[i].style.borderColor = "#4631c9";
    });
  }
  
  const botonTema = document.querySelector("#boton-tema");
  
  botonTema.onclick = function () {
    if (document.body.className === "tema-claro") {
      document.body.className = "";
      botonTema.innerHTML = "Tema claro";
    } else {
      document.body.className = "tema-claro";
      botonTema.innerHTML = "Tema oscuro";
    }
  };
  
  const formulario = document.getElementById("formulario");
  const mensaje = document.getElementById("mensaje");
  const lista = document.getElementById("lista");
  const botonBorrar = document.getElementById("boton-borrar");
  
  function leerRespuestas() {
    const guardado = localStorage.getItem("encuestas");
  
    if (guardado === null) {
      return [];
    }
    return JSON.parse(guardado);
  }
  
  function guardarRespuestas(respuestas) {
    localStorage.setItem("encuestas", JSON.stringify(respuestas));
  }
  
  function mostrarRespuestas() {
    const respuestas = leerRespuestas();
    lista.innerHTML = ""; 
  
    for (let i = 0; i < respuestas.length; i++) {
      const columna = document.createElement("div");
      columna.className = "col-12 col-md-6";
  
      const tarjeta = document.createElement("div");
      tarjeta.className = "tarjeta";
  
      const titulo = document.createElement("h3");
      titulo.textContent = respuestas[i].usuario;
  
      const arma = document.createElement("p");
      arma.textContent = "Arma favorita: " + respuestas[i].arma;
  
      const temporada = document.createElement("p");
      temporada.textContent = "Temporada favorita: " + respuestas[i].temporada;
  
      const porque = document.createElement("p");
      porque.textContent = "Por qué: " + respuestas[i].porque;
  
      tarjeta.appendChild(titulo);
      tarjeta.appendChild(arma);
      tarjeta.appendChild(temporada);
      tarjeta.appendChild(porque);
      columna.appendChild(tarjeta);
      lista.appendChild(columna);
    }
  
    document.querySelector(".total").innerHTML = respuestas.length;
  }
  
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
  
    const campos = document.querySelectorAll(".campo-encuesta");
    let hayVacios = false;
  
    for (let i = 0; i < campos.length; i++) {
      if (campos[i].value === "") {
        hayVacios = true;
      }
    }
  
    if (hayVacios === true) {
      mensaje.style.color = "red";
      mensaje.innerHTML = "Por favor llena todos los campos.";
      return;
    }
  
    const nueva = {
      usuario: document.getElementById("usuario").value,
      arma: document.getElementById("arma").value,
      temporada: document.getElementById("temporada").value,
      porque: document.getElementById("porque").value
    };
  
    const respuestas = leerRespuestas();
    respuestas.push(nueva);
    guardarRespuestas(respuestas);
  
    mensaje.style.color = "#35e0ff";
    mensaje.innerHTML = "¡Respuesta guardada!";
    formulario.reset();
    mostrarRespuestas();
  });
  
  botonBorrar.addEventListener("click", function () {
    if (confirm("¿Seguro que quieres borrar todas las respuestas?") === false) {
      return;
    }
  
    localStorage.removeItem("encuestas");
    mensaje.style.color = "white";
    mensaje.innerHTML = "Se borraron las respuestas.";
    mostrarRespuestas();
  });
  
  mostrarRespuestas();
