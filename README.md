# Pruebas de rendimiento con k6

Scripts basados en la **Guía práctica k6** usando la API: **https://test-api.k6.io**

## Requisitos

- [k6](https://k6.io/docs/getting-started/installation/) instalado

### Instalar k6 en Windows

```powershell
# Con winget
winget install k6 --source winget

# Con Chocolatey
choco install k6

# O descargar el instalador MSI
# https://dl.k6.io/msi/k6-latest-amd64.msi
```

Comprueba la instalación: `k6 version`

## Scripts

| Archivo         | Descripción                                      |
|-----------------|--------------------------------------------------|
| `actividad1.js` | GET básico a `/public/crocodiles/`               |
| `actividad2.js` | Login JWT + GET a `/my/crocodiles/`              |
| `actividad3.js` | Escenarios: carga estable, rampa y pico         |
| `actividad4.js` | Métricas personalizadas + export JSON            |
| `actividad5.js` | CRUD completo: crear, leer, actualizar, eliminar  |

## Cómo ejecutar

Con **k6** en el PATH:

```bash
# Actividad 1 - GET básico
k6 run actividad1.js

# Actividad 2 - Con autenticación (usa usuario demo por defecto)
k6 run actividad2.js
# Con tus credenciales:
k6 run -e USERNAME=tu@email.com -e PASSWORD=tupassword actividad2.js

# Actividad 3 - Escenarios (~3 min)
k6 run actividad3.js

# Actividad 4 - Exportar resultados a JSON
k6 run --out json=resultados.json actividad4.js

# Actividad 5 - CRUD completo
k6 run actividad5.js
```

Con **npm** (si k6 está instalado):

```bash
npm run actividad1
npm run actividad2
npm run actividad3
npm run actividad4
npm run actividad4:export   # genera resultados.json
npm run actividad5
```

## Credenciales demo (Actividad 2 y 5)

- **Usuario:** `test@loadimpact.com`
- **Contraseña:** `1234`

Puedes registrarte gratis en https://test-api.k6.io y usar tus propias credenciales con las variables de entorno `USERNAME` y `PASSWORD`.

## API de práctica

- Base: `https://test-api.k6.io`
- Endpoints públicos (sin auth): `/public/crocodiles/`, `/public/crocodiles/{id}/`
- Login: `POST /auth/token/login/` → devuelve JWT en `access`
- Privados (con JWT): `/my/crocodiles/` (GET, POST, PUT, DELETE)
