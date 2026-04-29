const URL = "http://localhost:3000/alumnos";

// 1. Cargar la lista al iniciar
document.addEventListener("DOMContentLoaded", obtenerAlumnos);

async function obtenerAlumnos() {
    try {
        const respuesta = await fetch(URL);
        const alumnos = await respuesta.json();
        renderizarTabla(alumnos);
    } catch (error) {
        console.error("Error al cargar:", error);
    }
}


function renderizarTabla(alumnos) {
    const cuerpoTabla = document.getElementById("cuerpo-tabla");
    if (cuerpoTabla) {
        cuerpoTabla.innerHTML = ""; 
        alumnos.forEach(alumno => {
            cuerpoTabla.innerHTML += `
                <tr>
                    <td>${alumno.nombre}</td>
                    <td>${alumno.apellido}</td>
                    <td>${alumno.edad}</td>
                    <td>${alumno.email}</td>
                    <td>${alumno.comision}</td>
                    <td>
                        <button onclick="prepararEdicion('${alumno.id}', '${alumno.nombre}', '${alumno.apellido}', ${alumno.edad}, '${alumno.email}', '${alumno.comision}')">Editar</button>
                        <button onclick="eliminarAlumno('${alumno.id}')">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    }
}

// 3. AGREGAR ALUMNO 
const formulario = document.getElementById('alumno-form');
formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('alumno-id').value; // Vemos si hay un ID guardado
    const alumnoData = {
        nombre: document.getElementById('nombre').value,
        apellido: document.getElementById('apellido').value,
        edad: parseInt(document.getElementById('edad').value),
        email: document.getElementById('email').value,
        comision: document.getElementById('comision').value,
        activo: true
    };

    try {
        let respuesta;
        
        if (id) {
            // SI HAY ID: Estamos editando un alumno existente (PUT)
            respuesta = await fetch(`${URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(alumnoData)
            });
        } else {
            // SI NO HAY ID: Estamos creando uno nuevo (POST)
            respuesta = await fetch(URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(alumnoData)
            });
        }

        if (respuesta.ok) {
            alert(id ? "Alumno actualizado con éxito" : "Alumno guardado con éxito"); // [cite: 37]
            formulario.reset();
            document.getElementById('alumno-id').value = ""; // Limpiamos el ID
            document.getElementById('btn-guardar').innerText = "Guardar Alumno"; // Volvemos el botón a la normalidad
            obtenerAlumnos(); // Refrescamos la tabla
        }
    } catch (error) {
        alert("Hubo un error en la operación"); // [cite: 37]
    }
});

// 4. ELIMINAR ALUMNO 
async function eliminarAlumno(id) {
    if (confirm("¿Estás seguro?")) {
        try {
            await fetch(`${URL}/${id}`, { method: 'DELETE' });
            obtenerAlumnos();
        } catch (error) {
            alert("Error al eliminar");
        }
    }
}

function prepararEdicion(id, nombre, apellido, edad, email, comision) {
    
    document.getElementById('alumno-id').value = id;
    document.getElementById('nombre').value = nombre;
    document.getElementById('apellido').value = apellido;
    document.getElementById('edad').value = edad;
    document.getElementById('email').value = email;
    document.getElementById('comision').value = comision;

    
    document.getElementById('btn-guardar').innerText = "Actualizar Datos";
    
    
    window.scrollTo(0, 0);
}