# Frontend — Gestión de personal (Expo / React Native)

Consume los tres microservicios del backend (autenticación, gestión y reportes).

## Ejecutar
1. `npm install` y luego `npx expo install --fix` (alinea las versiones con el SDK).
2. Copia `.env.example` a `.env` y escribe las direcciones de los servicios.
3. Inicia los tres servicios y ejecuta `npx expo start --web` (o `npx expo start` para el móvil).
4. Ejecuta `npm test` para correr las pruebas del frontend.

## Despliegue
En Vercel, configura `EXPO_PUBLIC_AUTH_URL`, `EXPO_PUBLIC_GESTION_URL` y `EXPO_PUBLIC_REPORTES_URL` con las direcciones públicas de los servicios y vuelve a desplegar.

## Qué incluye
- **Autenticación**: registro, verificación con código, reenvío, login, Google y Facebook (canje del código en `POST /api/auth/oauth/token`).
- **Personas**: listar, crear, editar y eliminar; teléfonos y perfiles sociales por persona.
- **Redes sociales**: crear, editar y eliminar (muestra el 409 si tiene perfiles).
- **Reporte**: descarga del PDF (versión web).
- **Mi catálogo**: CRUD de países y platos propios guardados en PostgreSQL (`srv-gestion`).

## OAuth
En el servicio de autenticación, `APP_REDIRECT_URL` debe apuntar a esta app:
- Web: la dirección donde corre (por ejemplo `http://localhost:8081`).
- Móvil: `miapp://auth` (el esquema ya está en `app.json`).
Además, `CORS_ORIGIN` de los tres servicios debe permitir el origen de la app web.

## Estructura
```
app/                         Rutas y navegación con Expo Router
  (auth)/                    Inicio de sesión, registro y verificación
  (tabs)/                    Personas, redes, reportes y menú
components/                  Componentes reutilizables de UI
src/
  context/                    AuthContext (cuenta y token)
  hooks/                      useRun (errores), useOAuthReturn (regreso OAuth)
  screens/                    Pantallas de auth, personas, redes, reportes y comida
  services/                   Cliente HTTP y servicios por recurso
  theme/                      Paleta de colores
  utils/                       Utilidades como PKCE para OAuth
```

## Catálogo propio

La pestaña **Mi catálogo** permite crear, editar y eliminar países y platos propios guardados en PostgreSQL. No modifica los datos de la API externa del profesor. Para habilitarla, ejecutar `main/parametrization/03_food_catalog.sql` en la base de datos usada por `srv-gestion`, desplegar ese servicio y mantener `EXPO_PUBLIC_GESTION_URL` apuntando a su URL.

## Paleta
rose quartz `#f9d8e1`, antique rose `#d0b3ab`, misty blue `#abbdce`, dark mulberry `#561532`, dark cherry `#4c0220`, midnight plum `#1f092a`.
