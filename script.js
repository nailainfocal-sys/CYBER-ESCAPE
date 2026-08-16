/* ==========================================
   CYBER ESCAPE
   SISTEMA PRINCIPAL
========================================== */


/* ==========================================
   VARIABLES
========================================== */

let jugador = "";

let nivelActual = 0;

let puntos = 0;

let tiempo = 300;

let intervaloTiempo;

let sonidoActivo = true;


/* ==========================================
   ELEMENTOS HTML
========================================== */

const inicio = document.getElementById("inicio");

const juego = document.getElementById("juego");

const victoria = document.getElementById("victoria");

const derrota = document.getElementById("derrota");

const nombreJugador =
    document.getElementById("nombreJugador");

const btnInicio =
    document.getElementById("btnInicio");

const hudNombre =
    document.getElementById("hudNombre");

const nivelTexto =
    document.getElementById("nivel");

const puntosTexto =
    document.getElementById("puntos");

const tiempoTexto =
    document.getElementById("tiempo");

const progreso =
    document.getElementById("progreso");

const tituloMision =
    document.getElementById("tituloMision");

const categoria =
    document.getElementById("categoria");

const pregunta =
    document.getElementById("pregunta");

const opciones =
    document.getElementById("opciones");

const mensajeNexus =
    document.getElementById("mensajeNexus");

const alerta =
    document.getElementById("alerta");


/* ==========================================
   NIVELES
========================================== */

const niveles = [

    {
        titulo: "INFILTRACIÓN",

        categoria: "SEGURIDAD",

        pregunta:
        "Se detectó una actividad sospechosa en el servidor. ¿Qué elemento debería revisarse primero?",

        opciones: [

            "Registros del sistema",

            "Fondo de pantalla",

            "Brillo del monitor",

            "Teclado"

        ],

        correcta: 0
    },


    {
        titulo: "CONTRASEÑA",

        categoria: "CIBERSEGURIDAD",

        pregunta:
        "¿Cuál de las siguientes opciones representa una contraseña más segura?",

        opciones: [

            "123456",

            "password",

            "Nexus2026!",

            "nombre123"

        ],

        correcta: 2
    },


    {
        titulo: "CÓDIGO",

        categoria: "PROGRAMACIÓN",

        pregunta:
        "¿Qué lenguaje se utiliza principalmente para agregar comportamiento e interacción a una página web?",

        opciones: [

            "HTML",

            "CSS",

            "JavaScript",

            "PNG"

        ],

        correcta: 2
    },


    {
        titulo: "RED DEFENSIVA",

        categoria: "REDES",

        pregunta:
        "¿Qué elemento se utiliza para controlar y filtrar el tráfico de una red?",

        opciones: [

            "Firewall",

            "Monitor",

            "Teclado",

            "Mouse"

        ],

        correcta: 0
    },


    {
        titulo: "NÚCLEO FINAL",

        categoria: "SISTEMAS",

        pregunta:
        "¿Cuál es la combinación correcta para construir este videojuego web?",

        opciones: [

            "HTML + CSS + JavaScript",

            "Word + Excel",

            "Paint + Bloc de notas",

            "Solo HTML"

        ],

        correcta: 0
    }

];


/* ==========================================
   NEXUS
========================================== */

const NEXUS = {

    hablar(mensaje) {

        mensajeNexus.textContent = mensaje;

        mensajeNexus.classList.remove("glitch");

        void mensajeNexus.offsetWidth;

        mensajeNexus.classList.add("glitch");
    },


    inicio() {

        this.hablar(
            "Así que tú eres el operador que enviaron para detenerme..."
        );

    },


    correcto() {

        const mensajes = [

            "Interesante... esa respuesta fue correcta.",

            "No esperaba que resolvieras eso.",

            "Has superado mi defensa.",

            "Buen movimiento, operador.",

            "Tu progreso está aumentando..."

        ];

        const mensaje =
            mensajes[
                Math.floor(
                    Math.random() * mensajes.length
                )
            ];

        this.hablar(mensaje);

    },


    error() {

        const mensajes = [

            "ERROR REGISTRADO.",

            "He detectado tu equivocación.",

            "Eso no era lo que esperaba.",

            "Defensa activada.",

            "Tu tiempo acaba de disminuir."

        ];

        const mensaje =
            mensajes[
                Math.floor(
                    Math.random() * mensajes.length
                )
            ];

        this.hablar(mensaje);

    },


    peligro() {

        this.hablar(
            "⚠ PROTOCOLO DE DEFENSA ACTIVADO."
        );

    },


    final() {

        this.hablar(
            "No... llegaste hasta mi núcleo..."
        );

    }

};


/* ==========================================
   INICIAR JUEGO
========================================== */

btnInicio.addEventListener(
    "click",
    iniciarJuego
);


function iniciarJuego() {

    jugador =
        nombreJugador.value.trim();


    if (jugador === "") {

        nombreJugador.style.borderColor =
            "red";

        nombreJugador.placeholder =
            "¡INGRESA TU NOMBRE!";

        return;
    }


    inicio.classList.remove("activa");

    juego.classList.add("activa");


    hudNombre.textContent =
        jugador.toUpperCase();


    puntos = 0;

    nivelActual = 0;

    tiempo = 300;


    actualizarHUD();

    cargarNivel();

    NEXUS.inicio();

    iniciarTemporizador();

}


/* ==========================================
   CARGAR NIVEL
========================================== */

function cargarNivel() {

    const nivel =
        niveles[nivelActual];


    tituloMision.textContent =
        nivel.titulo;


    categoria.textContent =
        nivel.categoria;


    pregunta.textContent =
        nivel.pregunta;


    nivelTexto.textContent =
        nivelActual + 1;


    opciones.innerHTML = "";


    nivel.opciones.forEach(
        (opcion, indice) => {

            const boton =
                document.createElement("button");


            boton.classList.add("opcion");


            boton.textContent =
                `${indice + 1}. ${opcion}`;


            boton.addEventListener(
                "click",
                () => {

                    comprobarRespuesta(
                        indice
                    );

                }
            );


            opciones.appendChild(
                boton
            );

        }
    );


    const porcentaje =
        ((nivelActual + 1) /
        niveles.length) * 100;


    progreso.style.width =
        porcentaje + "%";


    alerta.textContent = "";

}


/* ==========================================
   COMPROBAR RESPUESTA
========================================== */

function comprobarRespuesta(
    respuesta
) {

    const nivel =
        niveles[nivelActual];


    const botones =
        document.querySelectorAll(
            ".opcion"
        );


    botones.forEach(
        boton => {

            boton.disabled = true;

        }
    );


    if (
        respuesta ===
        nivel.correcta
    ) {

        puntos += 100;


        NEXUS.correcto();


        mostrarAlerta(
            "✓ RESPUESTA CORRECTA +100 PUNTOS",
            true
        );


        setTimeout(
            siguienteNivel,
            1500
        );

    }

    else {

        puntos -= 50;


        if (puntos < 0) {
            puntos = 0;
        }


        tiempo -= 10;


        NEXUS.error();


        mostrarAlerta(
            "✕ RESPUESTA INCORRECTA -10 SEGUNDOS",
            false
        );


        actualizarHUD();


        setTimeout(
            () => {

                botones.forEach(
                    boton => {

                        boton.disabled =
                            false;

                    }
                );

            },
            1000
        );

    }

}


/* ==========================================
   SIGUIENTE NIVEL
========================================== */

function siguienteNivel() {

    nivelActual++;


    if (
        nivelActual >=
        niveles.length
    ) {

        terminarVictoria();

        return;
    }


    if (nivelActual >= 2) {

        NEXUS.peligro();

    }


    cargarNivel();

    actualizarHUD();

}


/* ==========================================
   TEMPORIZADOR
========================================== */

function iniciarTemporizador() {

    clearInterval(
        intervaloTiempo
    );


    intervaloTiempo =
        setInterval(
            () => {

                tiempo--;


                actualizarHUD();


                if (tiempo <= 30) {

                    tiempoTexto.style.color =
                        "red";

                    NEXUS.hablar(
                        "⚠ TIEMPO CRÍTICO. EL SERVIDOR ESTÁ COLAPSANDO."
                    );

                }


                if (tiempo <= 0) {

                    terminarDerrota();

                }

            },
            1000
        );

}


/* ==========================================
   ACTUALIZAR HUD
========================================== */

function actualizarHUD() {

    nivelTexto.textContent =
        nivelActual + 1;


    puntosTexto.textContent =
        puntos;


    tiempoTexto.textContent =
        tiempo;

}


/* ==========================================
   ALERTAS
========================================== */

function mostrarAlerta(
    texto,
    correcta
) {

    alerta.textContent =
        texto;


    if (correcta) {

        alerta.style.color =
            "#00ffcc";

    }

    else {

        alerta.style.color =
            "#ff3333";

    }

}


/* ==========================================
   VICTORIA
========================================== */

function terminarVictoria() {

    clearInterval(
        intervaloTiempo
    );


    juego.classList.remove(
        "activa"
    );


    victoria.classList.add(
        "activa"
    );


    document.getElementById(
        "puntosFinales"
    ).textContent =
        puntos + " PUNTOS";


    document.getElementById(
        "mensajeFinal"
    ).textContent =
        jugador.toUpperCase() +
        ", has recuperado el servidor.";


    NEXUS.final();

}


/* ==========================================
   DERROTA
========================================== */

function terminarDerrota() {

    clearInterval(
        intervaloTiempo
    );


    juego.classList.remove(
        "activa"
    );


    derrota.classList.add(
        "activa"
    );


    document.getElementById(
        "puntosDerrota"
    ).textContent =
        puntos + " PUNTOS";

}


/* ==========================================
   BOTÓN DE SONIDO
========================================== */

document.getElementById(
    "btnSonido"
).addEventListener(
    "click",
    function () {

        sonidoActivo =
            !sonidoActivo;


        this.textContent =
            sonidoActivo
            ? "🔊 SONIDO"
            : "🔇 SILENCIO";

    }
);