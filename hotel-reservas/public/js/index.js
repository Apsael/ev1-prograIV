/**
 * Lógica de la vista de listado de reservas.
 * Lee de localStorage, renderiza la tabla, aplica filtro y calcula el total.
 */
(function () {
    'use strict';

    var store = window.ReservaStore;
    var tbody = document.getElementById('tablaReservas');
    var filtro = document.getElementById('filtroTipo');
    var totalGeneralEl = document.getElementById('totalGeneral');
    var resumenConteo = document.getElementById('resumenConteo');
    var estadoVacio = document.getElementById('estadoVacio');

    function getFiltered() {
        var reservas = store.loadReservas();
        var tipo = filtro.value;
        if (tipo && tipo !== 'todas') {
            reservas = reservas.filter(function (r) { return r.tipoHabitacion === tipo; });
        }
        // Orden: más recientes primero (por fecha de entrada, luego creación)
        reservas.sort(function (a, b) {
            if (a.fechaEntrada === b.fechaEntrada) {
                return (b.creadoEn || '').localeCompare(a.creadoEn || '');
            }
            return a.fechaEntrada < b.fechaEntrada ? 1 : -1;
        });
        return reservas;
    }

    function render() {
        var reservas = getFiltered();
        var hoy = store.todayISO();
        tbody.innerHTML = '';

        var total = 0;
        reservas.forEach(function (r) {
            var noches = store.diffNights(r.fechaEntrada, r.fechaSalida);
            var totalReserva = noches * Number(r.precioNoche);
            total += totalReserva;

            var tr = document.createElement('tr');
            var entraHoy = r.fechaEntrada === hoy;
            if (entraHoy) {
                tr.className = 'row-hoy';
            }

            var tdHuesped = document.createElement('td');
            var nombre = document.createElement('div');
            nombre.className = 'guest-name';
            nombre.textContent = r.huesped;
            tdHuesped.appendChild(nombre);

            var meta = document.createElement('div');
            meta.className = 'guest-meta';
            var room = store.getRoomInfo(r.tipoHabitacion);
            meta.textContent = room.label + ' · ' + r.tipoDocumento + ' ' + r.numeroDocumento;
            tdHuesped.appendChild(meta);

            if (entraHoy) {
                var badge = document.createElement('span');
                badge.className = 'badge-hoy';
                badge.textContent = 'Entra hoy';
                tdHuesped.appendChild(badge);
            }

            var tdEntrada = document.createElement('td');
            tdEntrada.textContent = store.formatDate(r.fechaEntrada);

            var tdSalida = document.createElement('td');
            tdSalida.textContent = store.formatDate(r.fechaSalida);

            var tdNoches = document.createElement('td');
            tdNoches.className = 'num';
            tdNoches.textContent = noches;

            var tdTotal = document.createElement('td');
            tdTotal.className = 'num';
            tdTotal.textContent = store.formatMoney(totalReserva);

            tr.appendChild(tdHuesped);
            tr.appendChild(tdEntrada);
            tr.appendChild(tdSalida);
            tr.appendChild(tdNoches);
            tr.appendChild(tdTotal);
            tbody.appendChild(tr);
        });

        totalGeneralEl.textContent = store.formatMoney(total);
        var count = reservas.length;
        resumenConteo.textContent = count === 1 ? '1 reserva' : count + ' reservas';
        estadoVacio.hidden = count !== 0;
    }

    filtro.addEventListener('change', render);
    render();
})();
