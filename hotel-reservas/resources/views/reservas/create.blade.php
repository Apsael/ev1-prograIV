@extends('layouts.app')

@section('title', 'Nueva reserva')

@section('content')
<div class="page-head">
    <div>
        <p class="eyebrow">Nueva reserva</p>
        <h1 class="page-title">Registrar reserva</h1>
        <p class="page-lead">Completa los datos del huésped. Los campos están pensados para usarse fácil desde el celular.</p>
    </div>
    <a class="btn btn-secondary" href="{{ route('reservas.index') }}">Volver al listado</a>
</div>

<section class="panel panel-form">
    <form id="reservaForm" class="form" novalidate>
        <div class="field">
            <label class="label" for="huesped">Huésped <span class="req">*</span></label>
            <input class="input" type="text" id="huesped" name="huesped" required minlength="3" maxlength="60"
                   autocomplete="name" placeholder="Nombre completo" />
            <p class="hint">Entre 3 y 60 caracteres.</p>
            <p class="error" id="err-huesped" aria-live="polite"></p>
        </div>

        <div class="field">
            <span class="label">Documento <span class="req">*</span></span>
            <div class="doc-row">
                <div class="doc-type">
                    <label class="label sr-only" for="tipoDocumento">Tipo de documento</label>
                    <select class="input input-select" id="tipoDocumento" name="tipoDocumento" required>
                        <option value="CI">Cédula (CI)</option>
                        <option value="Pasaporte">Pasaporte</option>
                    </select>
                </div>
                <div class="doc-num">
                    <label class="label sr-only" for="numeroDocumento">Número de documento</label>
                    <input class="input" type="text" id="numeroDocumento" name="numeroDocumento" required
                           inputmode="numeric" autocomplete="off" placeholder="Número de documento" />
                </div>
            </div>
            <p class="error" id="err-documento" aria-live="polite"></p>
        </div>

        <div class="field">
            <label class="label" for="correo">Correo electrónico <span class="req">*</span></label>
            <input class="input" type="email" id="correo" name="correo" required
                   inputmode="email" autocomplete="email" placeholder="nombre@correo.com" />
            <p class="error" id="err-correo" aria-live="polite"></p>
        </div>

        <div class="field">
            <label class="label" for="tipoHabitacion">Tipo de habitación <span class="req">*</span></label>
            <select class="input input-select" id="tipoHabitacion" name="tipoHabitacion" required>
                <option value="individual" data-precio="180">1 Persona - 180 Bs por noche</option>
                <option value="doble" data-precio="260">Doble - 260 Bs por noche</option>
                <option value="familiar" data-precio="420">Familiar (5 personas) - 420 Bs por noche</option>
            </select>
        </div>

        <div class="field">
            <label class="label" for="cantidadPersonas">Cantidad de personas <span class="req">*</span></label>
            <input class="input" type="number" id="cantidadPersonas" name="cantidadPersonas" required
                   min="1" max="5" step="1" inputmode="numeric" value="1" />
            <p class="hint">Máximo 5 personas.</p>
            <p class="error" id="err-cantidad" aria-live="polite"></p>
        </div>

        <div class="field">
            <label class="label" for="fechaEntrada">Fecha de entrada <span class="req">*</span></label>
            <input class="input" type="date" id="fechaEntrada" name="fechaEntrada" required />
            <p class="hint">Desde hoy en adelante.</p>
            <p class="error" id="err-entrada" aria-live="polite"></p>
        </div>

        <div class="field">
            <label class="label" for="fechaSalida">Fecha de salida <span class="req">*</span></label>
            <input class="input" type="date" id="fechaSalida" name="fechaSalida" required />
            <p class="hint">Después de la entrada. Máximo 30 noches.</p>
            <p class="error" id="err-salida" aria-live="polite"></p>
        </div>

        <div class="resumen-reserva" id="resumenReserva" aria-live="polite">
            <div class="resumen-row">
                <span>Noches</span>
                <strong id="resumenNoches">-</strong>
            </div>
            <div class="resumen-row">
                <span>Total estimado</span>
                <strong id="resumenTotal">-</strong>
            </div>
        </div>

        <p class="form-feedback" id="formFeedback" aria-live="polite"></p>

        <div class="form-actions">
            <button type="submit" class="btn btn-primary btn-block">Guardar reserva</button>
        </div>
    </form>
</section>
@endsection

@push('scripts')
<script src="{{ asset('js/storage.js') }}"></script>
<script src="{{ asset('js/create.js') }}"></script>
@endpush
