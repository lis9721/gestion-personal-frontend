# Frontend — Gestión de personal (Expo / React Native)

Consume los tres microservicios del backend: autenticación, gestión y reportes.

## Ejecutar
1. `npm install` y luego `npx expo install --fix` (alinea las versiones con el SDK).
2. Copia `.env.example` a `.env` y escribe las direcciones de los servicios.
3. Inicia los tres servicios y ejecuta `npx expo start --web` (o `npx expo start` para el móvil).

## Qué incluye
- **Autenticación**: registro, verificación con código, reenvío, login, Google y Facebook (canje del código en `POST /api/auth/oauth/token`).
- **Personas**: listar, crear, editar y eliminar; teléfonos y perfiles sociales por persona.
- **Redes sociales**: crear, editar y eliminar (muestra el 409 si tiene perfiles).
- **Reporte**: descarga del PDF (versión web).

## OAuth
En el servicio de autenticación, `APP_REDIRECT_URL` debe apuntar a esta app:
- Web: la dirección donde corre (por ejemplo `http://localhost:8081`).
- Móvil: `miapp://auth` (el esquema ya está en `app.json`).
Además, `CORS_ORIGIN` de los tres servicios debe permitir el origen de la app web.

## Estructura
```
App.jsx                      Raíz: proveedor de sesión + navegación
src/
  theme/        colors.js (paleta)
  components/   Btn, Field, Card, Chip, Msg, Layout · personas/ (PersonaCard, TelefonosSection, PerfilesSection)
  hooks/        useRun (errores), useOAuthReturn (regreso de Google/Facebook)
  services/     http.js + un servicio por recurso (auth, persona, telefono, red, perfil, reporte)
  context/      AuthContext (cuenta y token)
  navigation/   AuthStack (sin sesión), AppTabs (con sesión)
  screens/      auth/ · personas/ · redes/ · reportes/
```

## Paleta
rose quartz `#f9d8e1`, antique rose `#d0b3ab`, misty blue `#abbdce`, dark mulberry `#561532`, dark cherry `#4c0220`, midnight plum `#1f092a`.
