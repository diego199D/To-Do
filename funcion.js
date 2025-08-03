document.addEventListener("DOMContentLoaded", () => {

    const agregarBtn = document.getElementById("agregar");
    agregarBtn.onclick = insertarTarea;

    function insertarTarea(){
          const textoTarea = document.getElementById("input").value;  
          if(textoTarea != ""){
            const nuevaTarea = document.createElement("li");
            nuevaTarea.textContent = textoTarea;
            //creamos el botoncito eliminar
            let eliminarBtn = document.createElement("button");
            eliminarBtn.textContent = "eliminar";
            eliminarBtn.onclick = function(){eliminar(nuevaTarea)};
            //agregamos a la lista y el boton:
            nuevaTarea.appendChild(eliminarBtn);
            document.getElementById("cajaLista").appendChild(nuevaTarea);            
            document.getElementById("input").value = "";
          }else{
            alert("ingrese una nueva tarea primero");
          }
    }

    function eliminar(tarea){
        let desecho = document.getElementById("cajaListaComplete");
        const limpiarBtn = tarea.querySelector("button");
        limpiarBtn.remove();
        desecho.appendChild(tarea);
    }









});