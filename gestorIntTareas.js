let listaDeTareas = [];

let agregarOtraTarea = true;

do {
    let nuevaTarea = prompt("Ingresa una Nueva Tarea a la lista")
    if (nuevaTarea && nuevaTarea.trim() !== "") {
    listaDeTareas.push(nuevaTarea.trim());
    console.log(`"${nuevaTarea.trim()}" ha sido añadida a la lista. `);
    } else if (nuevaTarea === null) {
        console.log("Tarea omitida");
    }

    agregarOtraTarea = confirm("¿Deseas agregar otra tarea a la lista?");
    } while (agregarOtraTarea)

    console.log("\nLISTA DE TAREAS PENDIENTES")
    
    if (listaDeTareas.length === 0) {
        console.log("No hay tareas nuevas")
    } else {
        for (let i = 0 ; i < listaDeTareas.length; i++) {
            console.log(`${i + 1}. ${listaDeTareas[i]}`);
        }
    }
