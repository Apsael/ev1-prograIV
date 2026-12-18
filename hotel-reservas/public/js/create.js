/**
 * Lógica del formulario de nueva reserva.
 * Valida los campos, calcula noches/total y guarda en localStorage.
 */
(function () {
    'use strict';

    var store = window.ReservaStore;

    var form = document.getElementById('reservaForm');
    var huesped = document.getElementById('huesped');
    var tipoDocumento = document.getElementById('tipoDocumento');
    var numeroDocumento = document.getElementById('numeroDocumento');
    var correo = document.getElementById('correo');
    var tipoHabitacion = document.getElementById('tipoHabitacion');
    var cantidadPersonas = document.getElementById('cantidadPersonas');
    var fechaEntrada = document.getElementById('fechaEntrada');
    var fechaSalida = document.getElementById('fechaSalida');
    var resumenNoches = document.getElementById('resumenNoches');
    var resumenTotal = document.getElementById('resumenTotal');
    var formFeedback = document.getElementById('formFeedback');

    var errors = {
        huesped: document.getElementById('err-huesped'),
        documento: document.getElementById('err-documento'),
        correo: document.getElementById('err-correo'),
        cantidad: document.getElementById('err-cantidad'),
        entrada: document.getElementById('err-entrada'),
        salida: document.getElementById('err-salida')
    };

    function setMinDates() {
        var today = store.todayISO();
        fechaEntrada.min = today;
        if (!fechaEntrada.value) {
            fechaEntrada.value = today;
        }
        syncSalidaMin();
    }

    function syncSalidaMin() {
        var entrada = fechaEntrada.value || store.todayISO();
        var minSalida = addDays(entrada, 1);
        var maxSalida = addDays(entrada, 30);
        fechaSalida.min = minSalida;
        fechaSalida.max = maxSalida;
        if (!fechaSalida.value || fechaSalida.value <= entrada) {
            fechaSalida.value = minSalida;
        }
        if (fechaSalida.value > maxSalida) {
            fechaSalida.value = maxSalida;
        }
    }

    function addDays(iso, days) {
        var d = store.parseISODate(iso);
        d.setDate(d.getDate() + days);
        var y = d.getFullYear();
        var m = String(d.getMonth() + 1).padStart(2, '0');
        var day = String(d.getDate()).padStart(2, '0');
        return y + '-' + m + '-' + day;
    }

    function clearErrors() {
        Object.keys(errors).forEach(function (k) { errors[k].textContent = ''; });
        formFeedback.textContent = '';
        formFeedback.className = 'form-feedback';
    }

    function showError(key, msg) {
        if (errors[key]) errors[key].textContent = msg;
    }

    function getPrecioNoche() {
        var opt = tipoHabitacion.options[tipoHabitacion.selectedIndex];
        return Number(opt.getAttribute('data-precio')) || 0;
    }

    function updateResumen() {
        var entrada = fechaEntrada.value;
        var salida = fechaSalida.value;
        if (!entrada || !salida) {
            resumenNoches.textContent = '-';
            resumenTotal.textContent = '-';
            return;
        }
        var noches = store.diffNights(entrada, salida);
        if (noches > 0 && noches <= 30) {
            resumenNoches.textContent = noches + (noches === 1 ? ' noche' : ' noches');
            resumenTotal.textContent = store.formatMoney(noches * getPrecioNoche());
        } else {
            resumenNoches.textContent = '-';
            resumenTotal.textContent = '-';
        }
    }

    function syncCapacityHint() {
        // La capacidad máxima del campo es 5 según la especificación.
        cantidadPersonas.max = '5';
        if (Number(cantidadPersonas.value) > 5) {
            cantidadPersonas.value = '5';
        }
        if (Number(cantidadPersonas.value) < 1) {
            cantidadPersonas.value = '1';
        }
    }

    function validate() {
        clearErrors();
        var ok = true;
        var nombre = huesped.value.trim();
        var doc = numeroDocumento.value.trim();
        var mail = correo.value.trim();
        var entrada = fechaEntrada.value;
        var salida = fechaSalida.value;
        var cantidad = Number(cantidadPersonas.value);
        var room = store.getRoomInfo(tipoHabitacion.value);
        var today = store.todayISO();

        if (nombre.length < 3 || nombre.length > 60) {
            showError('huesped', 'El nombre debe tener entre 3 y 60 caracteres.');
            ok = false;
        }

        if (!doc) {
            showError('documento', 'El número de documento es obligatorio.');
            ok = false;
        } else if (!/^[A-Za-z0-9.\-]{4,20}$/.test(doc)) {
            showError('documento', 'Ingresa un número de documento válido (4 a 20 caracteres).');
            ok = false;
        }

        if (!mail) {
            showError('correo', 'El correo electrónico es obligatorio.');
            ok = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
            showError('correo', 'Ingresa un correo electrónico válido.');
            ok = false;
        }

        if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 5) {
            showError('cantidad', 'La cantidad de personas debe ser un número entre 1 y 5.');
            ok = false;
        }

        if (!entrada) {
            showError('entrada', 'La fecha de entrada es obligatoria.');
            ok = false;
        } else if (entrada < today) {
            showError('entrada', 'La fecha de entrada no puede ser anterior a hoy.');
            ok = false;
        }

        if (!salida) {
            showError('salida', 'La fecha de salida es obligatoria.');
            ok = false;
        } else if (entrada && salida <= entrada) {
            showError('salida', 'La fecha de salida debe ser posterior a la entrada.');
            ok = false;
        } else if (entrada) {
            var noches = store.diffNights(entrada, salida);
            if (noches > 30) {
                showError('salida', 'La estadía máxima es de 30 noches.');
                ok = false;
            }
        }

        return ok;
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!validate()) {
            formFeedback.textContent = 'Revisa los campos marcados antes de guardar.';
            formFeedback.className = 'form-feedback is-error';
            return;
        }

        var reserva = {
            id: store.generateId(),
            huesped: huesped.value.trim(),
            tipoDocumento: tipoDocumento.value,
            numeroDocumento: numeroDocumento.value.trim(),
            correo: correo.value.trim(),
            tipoHabitacion: tipoHabitacion.value,
            precioNoche: getPrecioNoche(),
            cantidadPersonas: Number(cantidadPersonas.value),
            fechaEntrada: fechaEntrada.value,
            fechaSalida: fechaSalida.value,
            creadoEn: new Date().toISOString()
        };

        store.addReserva(reserva);
        // Redirigir al listado actualizado
        window.location.href = form.getAttribute('data-index-url') || '/';
    }

    // Configurar URL de retorno desde el atributo data o por defecto
    var indexUrl = document.querySelector('a.btn-secondary');
    if (indexUrl) {
        form.setAttribute('data-index-url', indexUrl.getAttribute('href'));
    }

    function syncDocumentoInputMode() {
        if (tipoDocumento.value === 'Pasaporte') {
            numeroDocumento.setAttribute('inputmode', 'text');
            numeroDocumento.setAttribute('placeholder', 'Número de pasaporte');
        } else {
            numeroDocumento.setAttribute('inputmode', 'numeric');
            numeroDocumento.setAttribute('placeholder', 'Número de cédula');
        }
    }

    tipoDocumento.addEventListener('change', syncDocumentoInputMode);

    fechaEntrada.addEventListener('change', function () {
        syncSalidaMin();
        updateResumen();
    });
    fechaSalida.addEventListener('change', updateResumen);
    tipoHabitacion.addEventListener('change', function () {
        syncCapacityHint();
        updateResumen();
    });
    cantidadPersonas.addEventListener('input', function () {
        // mantener dentro de rango mientras escribe
        if (cantidadPersonas.value !== '' && Number(cantidadPersonas.value) > 5) {
            cantidadPersonas.value = '5';
        }
    });

    form.addEventListener('submit', handleSubmit);

    setMinDates();
    syncCapacityHint();
    syncDocumentoInputMode();
    updateResumen();
})();
