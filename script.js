// ❄️ GENERAR NIEVE
for (let i = 0; i < 120; i++) {
    let copo = document.createElement("div");
    copo.classList.add("nieve");
    copo.innerHTML = "❄";

    copo.style.left = Math.random() * window.innerWidth + "px";
    copo.style.animationDuration = (Math.random() * 5 + 3) + "s";
    copo.style.opacity = Math.random();

    document.body.appendChild(copo);
}

// LOGIN
function entrar(){
    let u=document.getElementById("usuario").value;
    let p=document.getElementById("password").value;

    if(u==="admin" && p==="1234"){
        login.style.display="none";
        app.style.display="block";
        cargarAlumnos();
        cargarCalificaciones();
    } else alert("Error");
}

// NAVEGACIÓN
function mostrar(sec){
    document.querySelectorAll(".seccion").forEach(s=>s.classList.remove("activa"));
    document.getElementById(sec).classList.add("activa");
}

// REGISTRAR
function registrar(){
    let nombre=document.getElementById("nombre").value;
    let grupo=document.getElementById("grupo").value;

    let alumnos=JSON.parse(localStorage.getItem("alumnos"))||[];
    alumnos.push({nombre,grupo});
    localStorage.setItem("alumnos",JSON.stringify(alumnos));

    cargarAlumnos();
    alert("Alumno agregado");
}

// MOSTRAR ALUMNOS
function cargarAlumnos(){
    let tabla=document.getElementById("tablaAlumnos");
    let alumnos=JSON.parse(localStorage.getItem("alumnos"))||[];

    tabla.innerHTML="<tr><th>Nombre</th><th>Grupo</th><th>Acciones</th></tr>";

    alumnos.forEach((a,i)=>{
        tabla.innerHTML+=`
        <tr>
        <td>${a.nombre}</td>
        <td>${a.grupo}</td>
        <td>
        <button onclick="editar(${i})">Editar</button>
        <button onclick="eliminar(${i})">Eliminar</button>
        </td>
        </tr>`;
    });
}

// EDITAR
function editar(i){
    let alumnos=JSON.parse(localStorage.getItem("alumnos"));
    let nuevoNombre=prompt("Nuevo nombre:", alumnos[i].nombre);
    let nuevoGrupo=prompt("Nuevo grupo:", alumnos[i].grupo);

    if(nuevoNombre && nuevoGrupo){
        alumnos[i]={nombre:nuevoNombre,grupo:nuevoGrupo};
        localStorage.setItem("alumnos",JSON.stringify(alumnos));
        cargarAlumnos();
    }
}

// ELIMINAR
function eliminar(i){
    let alumnos=JSON.parse(localStorage.getItem("alumnos"));
    alumnos.splice(i,1);
    localStorage.setItem("alumnos",JSON.stringify(alumnos));
    cargarAlumnos();
}

// CALIFICACIONES
function guardarCalificacion(){
    let nombre=document.getElementById("alumnoCal").value;
    let cal=parseFloat(document.getElementById("calificacion").value);

    let calificaciones=JSON.parse(localStorage.getItem("calificaciones"))||[];
    calificaciones.push({nombre,cal});
    localStorage.setItem("calificaciones",JSON.stringify(calificaciones));

    cargarCalificaciones();
}

// MOSTRAR CALIFICACIONES
function cargarCalificaciones(){
    let tabla=document.getElementById("tablaCalificaciones");
    let datos=JSON.parse(localStorage.getItem("calificaciones"))||[];

    tabla.innerHTML="<tr><th>Nombre</th><th>Calificación</th><th>Acción</th></tr>";

    let suma=0;

    datos.forEach((c,i)=>{
        suma+=c.cal;

        tabla.innerHTML+=`
        <tr>
        <td>${c.nombre}</td>
        <td>${c.cal}</td>
        <td><button onclick="eliminarCal(${i})">Eliminar</button></td>
        </tr>`;
    });

    let promedio=datos.length? (suma/datos.length).toFixed(2):0;

    tabla.innerHTML+=`
    <tr>
    <td><b>PROMEDIO</b></td>
    <td colspan="2"><b>${promedio}</b></td>
    </tr>`;
}

// ELIMINAR CALIFICACIÓN
function eliminarCal(i){
    let datos=JSON.parse(localStorage.getItem("calificaciones"));
    datos.splice(i,1);
    localStorage.setItem("calificaciones",JSON.stringify(datos));
    cargarCalificaciones();
}