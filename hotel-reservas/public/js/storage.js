/**
 * Capa de almacenamiento en localStorage para las reservas.
 * Las reservas se guardan como un arreglo JSON bajo la clave "hotel_reservas".
 */
(function (window) {
    'use strict';

    var STORAGE_KEY = 'hotel_reservas';

    var ROOM_TYPES = {
        individual: { label: '1 Persona', precio: 180, capacidad: 1 },
        doble: { label: 'Doble', precio: 260, capacidad: 2 },
        familiar: { label: 'Familiar (5 personas)', precio: 420, capacidad: 5 }
    };

    function loadReservas() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return [];
            var parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            return [];
        }
    }

    function saveReservas(reservas) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(reservas));
    }

    function addReserva(reserva) {
        var reservas = loadReservas();
        reservas.push(reserva);
        saveReservas(reservas);
        return reserva;
    }

    function generateId() {
        return 'r_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
    }

    function todayISO() {
        var d = new Date();
        var y = d.getFullYear();
        var m = String(d.getMonth() + 1).padStart(2, '0');
        var day = String(d.getDate()).padStart(2, '0');
        return y + '-' + m + '-' + day;
    }

    function parseISODate(iso) {
        var parts = iso.split('-');
        return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    }

    function diffNights(entradaISO, salidaISO) {
        var a = parseISODate(entradaISO);
        var b = parseISODate(salidaISO);
        var ms = b.getTime() - a.getTime();
        return Math.round(ms / (1000 * 60 * 60 * 24));
    }

    function formatDate(iso) {
        if (!iso) return '';
        var p = iso.split('-');
        return p[2] + '/' + p[1] + '/' + p[0];
    }

    function formatMoney(amount) {
        return Number(amount).toLocaleString('es-BO') + ' Bs';
    }

    function getRoomInfo(tipo) {
        return ROOM_TYPES[tipo] || { label: tipo, precio: 0, capacidad: 5 };
    }

    window.ReservaStore = {
        ROOM_TYPES: ROOM_TYPES,
        loadReservas: loadReservas,
        saveReservas: saveReservas,
        addReserva: addReserva,
        generateId: generateId,
        todayISO: todayISO,
        parseISODate: parseISODate,
        diffNights: diffNights,
        formatDate: formatDate,
        formatMoney: formatMoney,
        getRoomInfo: getRoomInfo
    };
})(window);
