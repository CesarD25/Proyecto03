"use strict";

import { saveForm, getFormById} from "./firebase.js";

const mostrarFormularioContacto = () => {
    const boton = document.getElementById('formulario');

    if (boton) {
        boton.addEventListener('click', (event) => {
            event.preventDefault();

            if (document.getElementById('form-contacto-creado')) return;

            const divPadre = boton.parentElement;

            const htmlFormulario = `
                <div id="form-contacto-creado" class="mt-8 max-w-lg mx-auto bg-gray-800 p-8 rounded-lg fade-in-up">
                    <h3 class="text-2xl font-bold text-white mb-6 text-center">Contáctanos</h3>
                    
                    <form id="form">
                        <div class="mb-5">
                            <label class="block text-amber-500 text-sm font-bold mb-2">Tu Correo</label>
                            <input id="mail" type="email" class="w-full px-4 py-3 bg-gray-900 text-white rounded " placeholder="ejemplo@correo.com" required>
                        </div>
                        
                        <div class="mb-5">
                            <label class="block text-amber-500 text-sm font-bold mb-2">Mensaje</label>
                            <textarea id="mensaje" rows="4" class="w-full px-4 py-3 bg-gray-900 text-white rounded " placeholder="¿En qué podemos ayudarte?"></textarea>
                        </div>
                        
                        <button type="submit" class="w-full bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold py-3 px-4 rounded transition duration-300">
                            Enviar Mensaje
                        </button>
                    </form>
                </div>
            `;
            divPadre.insertAdjacentHTML('afterend', htmlFormulario);
            enableForm();
        });
    }
};

let enableForm = () => {
    const form = document.getElementById("form");    
    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            
            const correo = document.getElementById("mail").value;
            const msg = document.getElementById("mensaje").value;
            const m = correo + ": " + msg;
            
            saveForm(m)
                .then((response) => {
                    if (response.status) {
                        form.reset();

                        verificarEnvio(response.id);
                    } else {
                        alert("Error al guardar");
                    }
                })
                .catch((error) => {
                    console.error("Error en el proceso:", error);
                });
        });
    }
};

const mostrarNotificacionVisual = (correo) => {
    console.log("Intentando mostrar notificación..."); // DEBUG 1

    const notificacionExistente = document.getElementById('confirmacion');
    if (notificacionExistente) notificacionExistente.remove();

    const htmlNotificacion = `
        <div id="confirmacion" class="fixed right-5 bottom-5 flex items-center w-full max-w-xs p-4 space-x-4 text-gray-500 bg-gray-800 divide-x divide-gray-200 rounded-lg z-[9999]" role="alert">
            <div class="flex w-full items-center">
                <div class="inline-flex items-center justify-center flex-shrink-0 w-8 h-8 text-green-500 bg-green-100 rounded-lg">
                    <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z"/>
                    </svg>
                </div>
                <div class="ms-3 text-sm font-normal flex-grow">
                    <span class="mb-1 text-sm font-semibold text-white block">¡Envío Exitoso!</span>
                    <div class="mb-2 text-gray-600">Enviado por: <span class="text-amber-500 font-bold">${correo}</span></div>
                </div>
                <button type="button" id="btn-cerrar-notif" class="ms-auto -mx-1.5 -my-1.5 p-1.5 inline-flex items-center justify-center w-8 h-8 text-gray-400 bg-white rounded-lg hover:text-gray-900 hover:bg-gray-100">
                    <svg class="w-3 h-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/></svg>
                </button>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', htmlNotificacion);
    console.log("Notificación insertada en el DOM"); // DEBUG 2

    // Re-agregamos el evento de cerrar
    const btn = document.getElementById('btn-cerrar-notif');
    if(btn){
        btn.addEventListener('click', () => {
            document.getElementById('confirmacion').remove();
        });
    }
};

const verificarEnvio = (id) => {
    console.log("Verificando ID:", id); // DEBUG 3
    
    getFormById(id).then((data) => {
        console.log("Datos recibidos de Firebase:", data); // DEBUG 4
        
        if (data) {
            // Aseguramos que data.msg existe y es string antes de hacer split
            if (data.msg && typeof data.msg === 'string') {
                const soloCorreo = data.msg.split(": ")[0];
                mostrarNotificacionVisual(soloCorreo);
            } else {
                console.error("El formato del mensaje no es válido:", data.msg);
            }
        }
    }).catch((error) => {
        console.error("Error verificando envío:", error);
    });
};

(() => {
    mostrarFormularioContacto();
})();


