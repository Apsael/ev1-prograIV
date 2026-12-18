# Hotel Aurora - Sistema de Reservas

Aplicación web pequeña para registrar reservas de hotel. Está construida con Laravel (arquitectura MVC) y guarda los datos en el navegador mediante `localStorage` (sin base de datos).

## Contexto

Un hotel recibe reservas por mensajes y la administradora las anotaba en una planilla. Esta aplicación permite:
- Que la recepcionista registre reservas desde recepción.
- Que los huéspedes puedan reservar desde su celular.

La interfaz es limpia y minimalista (sin menús), y el formulario está diseñado para móvil: una sola columna, botones grandes y teclado adecuado en cada campo (`email`, `numeric`, selector de fecha).

## Requisitos implementados

### Formulario de reserva
- **Huésped**: texto, obligatorio (3 a 60 caracteres).
- **Tipo y número de documento**: lista (Cédula o Pasaporte) + número obligatorio.
- **Correo electrónico**: obligatorio, con validación de formato.
- **Tipo de habitación** (lista):
  - 1 Persona - 180 Bs por noche
  - Doble - 260 Bs por noche
  - Familiar (5 personas) - 420 Bs por noche
- **Cantidad de personas**: número entre 1 y 5.
- **Fecha de entrada**: desde hoy en adelante, con selector de fecha (`input type="date"`).
- **Fecha de salida**: posterior a la entrada, máximo 30 noches.

### Listado de reservas
- Tabla con columnas: **Huésped**, **Entrada**, **Salida**, **Noches**, **Total** (noches x precio).
- Las reservas que **entran hoy** se distinguen a simple vista (borde lateral y etiqueta "Entra hoy", no solo color).
- **Filtro por tipo de habitación**.
- **Total general** al pie de la tabla.
- Navegación: desde el listado se llega al formulario y al guardar se vuelve al listado actualizado.

## Tecnologías

- **PHP 8.2** + **Laravel 12** (estructura MVC, rutas, controlador, vistas Blade).
- **HTML5 / CSS3** (diseño responsivo, mobile-first para el formulario).
- **JavaScript (vanilla)** para la lógica de almacenamiento, validación y renderizado.
- **localStorage** como almacenamiento en memoria del navegador (sin base de datos).

## Estructura del proyecto

```text
hotel-reservas/
├── app/
│   └── Http/
│       └── Controllers/
│           └── ReservaController.php   # Controlador (index, create)
├── routes/
│   └── web.php                         # Rutas de la aplicación
├── resources/
│   └── views/
│       ├── layouts/
│       │   └── app.blade.php           # Layout base
│       └── reservas/
│           ├── index.blade.php         # Vista listado
│           └── create.blade.php        # Vista formulario
├── public/
│   ├── css/
│   │   └── app.css                     # Estilos (minimalista, responsivo)
│   └── js/
│       ├── storage.js                  # Capa de acceso a localStorage
│       ├── index.js                    # Lógica del listado (filtro, total)
│       └── create.js                   # Lógica del formulario (validación, guardado)
└── docs/
    └── screenshots/                    # Capturas de pantalla
```

## Cómo ejecutar

Requisitos: PHP 8.2+, Composer.

```bash
cd hotel-reservas
composer install
cp .env.example .env
php artisan key:generate
php artisan serve
```

Abrir en el navegador: **http://127.0.0.1:8000**

> Nota: Las reservas se guardan en `localStorage` del navegador. Si se limpia el almacenamiento del navegador o se usa otro dispositivo/navegador, los datos no estarán.

## Capturas

### Listado de reservas (vacío)
![Listado vacío](docs/screenshots/listado-vacio.png)

### Formulario de registro (escritorio)
![Formulario escritorio](docs/screenshots/formulario-desktop.png)

### Formulario de registro (móvil)
![Formulario móvil](docs/screenshots/formulario-mobile.png)

### Listado de reservas con datos
Se observa el filtro por tipo de habitación, el marcado "Entra hoy" en las reservas del día, el cálculo de noches/total y el total general al pie.

![Listado con reservas](docs/screenshots/listado-reservas.png)

## Notas de diseño

- **Sin base de datos**: se usa `localStorage` para cumplir el requisito de almacenamiento en memoria del lado cliente.
- **MVC**: las rutas apuntan al controlador, que renderiza las vistas Blade; la lógica de datos vive en JavaScript del lado cliente.
- **Móvil**: formulario en una sola columna, campos con `inputmode`/`type` apropiados (email, numeric, date), botones de altura cómoda (52px en móvil) y fuente de 16px en inputs para evitar zoom automático en iOS.
- **"Entra hoy" sin depender solo del color**: la fila se distingue con una etiqueta visible ("Entra hoy"), un borde lateral y un fondo neutro muy suave.
