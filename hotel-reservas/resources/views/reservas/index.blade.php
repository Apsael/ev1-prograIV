@extends('layouts.app')

@section('title', 'Listado de reservas')

@section('content')
<div class="page-head">
    <div>
        <p class="eyebrow">Reservas</p>
        <h1 class="page-title">Listado de reservas</h1>
        <p class="page-lead">Consulta las reservas registradas y crea nuevas desde recepción o desde el celular del huésped.</p>
    </div>
    <a class="btn btn-primary" href="{{ route('reservas.create') }}">Nueva reserva</a>
</div>

<section class="panel">
    <div class="panel-toolbar">
        <div class="field field-inline">
            <label class="label" for="filtroTipo">Tipo de habitación</label>
            <select id="filtroTipo" class="input input-select">
                <option value="todas">Todas</option>
                <option value="individual">1 Persona (180 Bs)</option>
                <option value="doble">Doble (260 Bs)</option>
                <option value="familiar">Familiar 5 personas (420 Bs)</option>
            </select>
        </div>
        <p class="muted" id="resumenConteo">0 reservas</p>
    </div>

    <div class="table-wrap">
        <table class="table">
            <thead>
                <tr>
                    <th>Huésped</th>
                    <th>Entrada</th>
                    <th>Salida</th>
                    <th class="num">Noches</th>
                    <th class="num">Total</th>
                </tr>
            </thead>
            <tbody id="tablaReservas">
                <!-- filas generadas por JS -->
            </tbody>
            <tfoot>
                <tr>
                    <td colspan="4" class="total-label">Total general</td>
                    <td class="num total-value" id="totalGeneral">0 Bs</td>
                </tr>
            </tfoot>
        </table>
        <div id="estadoVacio" class="empty-state" hidden>
            <p class="empty-title">No hay reservas para mostrar</p>
            <p class="muted">Crea la primera reserva con el botón "Nueva reserva".</p>
        </div>
    </div>
    <p class="table-note"><span class="badge-hoy">Entra hoy</span> Las reservas con ingreso en la fecha de hoy se marcan en el listado.</p>
</section>
@endsection

@push('scripts')
<script src="{{ asset('js/storage.js') }}"></script>
<script src="{{ asset('js/index.js') }}"></script>
@endpush
