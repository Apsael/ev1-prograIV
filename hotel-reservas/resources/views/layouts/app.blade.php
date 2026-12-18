<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Reservas') - Hotel</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ asset('css/app.css') }}">
</head>
<body>
    <div class="page">
        <header class="site-header">
            <div class="container header-inner">
                <div class="brand">
                    <span class="brand-mark" aria-hidden="true"></span>
                    <div>
                        <p class="brand-name">Hotel Aurora</p>
                        <p class="brand-sub">Registro de reservas</p>
                    </div>
                </div>
            </div>
        </header>

        <main class="container main-content">
            @yield('content')
        </main>

        <footer class="site-footer">
            <div class="container">
                <p>Uso interno de recepción. Los datos se guardan en este dispositivo.</p>
            </div>
        </footer>
    </div>
    @stack('scripts')
</body>
</html>
