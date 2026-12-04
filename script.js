document.addEventListener('DOMContentLoaded', function() {
    
    // Inicializar componentes de Materialize (Carrusel y Modales)
    const carruseles = document.querySelectorAll('.carousel');
    M.Carousel.init(carruseles, {
        fullWidth: true,
        indicators: true
    });

    const modales = document.querySelectorAll('.modal');
    M.Modal.init(modales);

    // FUNCIONALIDAD 1: Ventanas emergentes dinámicas para las soluciones
    const datosSoluciones = {
        seguridad: {
            titulo: "Eje 1: Seguridad y Control Perimetral en el Plantel",
            descripcion: "Implementación de protocolos de revisión preventiva en accesos, iluminación en zonas perimetrales del CECyTEM y coordinación con seguridad pública municipal para erradicar puntos de venta cercanos a la escuela."
        },
        psicologia: {
            titulo: "Eje 2: Atención Psicológica y Tutorías Confidenciales",
            descripcion: "Creación de un buzón seguro y citas confidenciales con orientación educativa para atender casos de ansiedad, depresión, problemas familiares o presión social antes de que deriven en consumo."
        },
        talleres: {
            titulo: "Eje 3: Talleres Científicos y Alternativas Saludables",
            descripcion: "Conferencias impartidas por especialistas de salud sobre el daño real en el cerebro adolescente (especialmente por marihuana e inhalables), acompañadas de torneos deportivos y clubes culturales."
        }
    };

    const botonesSolucion = document.querySelectorAll('.btn-solucion');
    const modalDinamico = document.getElementById('modal-dinamico');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalDescripcion = document.getElementById('modal-descripcion');

    botonesSolucion.forEach(boton => {
        boton.addEventListener('click', function() {
            const tipo = this.getAttribute('data-tipo');
            const info = datosSoluciones[tipo];

            if (info) {
                modalTitulo.textContent = info.titulo;
                modalDescripcion.textContent = info.descripcion;
                
                // Abrir la ventana modal mediante la API de Materialize
                const instanciaModal = M.Modal.getInstance(modalDinamico);
                instanciaModal.open();
            }
        });
    });

    // FUNCIONALIDAD 2: Evaluador rápido de entorno y recomendaciones
    const formEvaluacion = document.getElementById('form-evaluacion');
    const cajaResultado = document.getElementById('resultado-test');

    formEvaluacion.addEventListener('submit', function(evento) {
        evento.preventDefault(); // Evita que la página se recargue

        // Obtener valores seleccionados
        const p1 = parseInt(document.querySelector('input[name="p1"]:checked').value);
        const p2 = parseInt(document.querySelector('input[name="p2"]:checked').value);
        const p3 = parseInt(document.querySelector('input[name="p3"]:checked').value);

        const puntajeTotal = p1 + p2 + p3;

        // Limpiar clases previas
        cajaResultado.className = 'card-panel white-text';

        if (puntajeTotal <= 1) {
            cajaResultado.classList.add('green', 'darken-2');
            cajaResultado.innerHTML = '<h5><i class="material-icons left">check_circle</i>Entorno Protector Sólido</h5><p>Cuentas con buenos factores de protección. Sigue manteniendo la comunicación con tu familia y apoya a tus compañeros compartiendo información veraz.</p>';
        } else if (puntajeTotal <= 4) {
            cajaResultado.classList.add('orange', 'darken-3');
            cajaResultado.innerHTML = '<h5><i class="material-icons left">info</i>Alerta Preventiva</h5><p>Existen algunos factores de estrés o presión social. Te recomendamos acercarte a tutorías escolares o participar en actividades deportivas para canalizar el estrés.</p>';
        } else {
            cajaResultado.classList.add('red', 'darken-2');
            cajaResultado.innerHTML = '<h5><i class="material-icons left">priority_high</i>Se Recomienda Apoyo Cercano</h5><p>No tienes que enfrentar esto solo. Acércate de forma confidencial al departamento de orientación de tu plantel o llama sin costo a la Línea de la Vida (800 911 2000).</p>';
        }

        cajaResultado.classList.remove('hide');
    });

    
    // FUNCIONALIDAD 3: Notificación Toast de contacto inmediato
    const btnAyuda = document.getElementById('btn-alerta-ayuda');
    btnAyuda.addEventListener('click', function() {
        M.toast({
            html: '<span><i class="material-icons left">phone_in_talk</i>Línea de la Vida 24/7: <strong>800 911 2000</strong> (Gratuita y confidencial)</span>',
            classes: 'rounded teal darken-2',
            displayLength: 6000
        });
    });
});