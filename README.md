# Registro de Pagos — interfaz web

Interfaz estática de Registro de Pagos, alojada con GitHub Pages.

Los datos de participantes y pagos no están en este repositorio. El acceso requiere autenticación y autorización en Supabase, con Row Level Security. La clave publicable incluida en JavaScript identifica la API; no concede permisos administrativos.

El proyecto fuente, documentación de mantenimiento y pruebas permanecen en el repositorio privado registro-pagos. Este repositorio contiene únicamente la interfaz compilada, sus recursos y el manifiesto PWA.

## iPhone

Abre el sitio en Safari y usa Compartir → Añadir a pantalla de inicio. Inicia sesión con la cuenta autorizada. Requiere internet para consultar y guardar pagos.

## Actualizaciones

Desde el proyecto privado ejecuta npm ci y npm run build. Publica solamente el contenido de dist en este repositorio. Conserva .nojekyll. Nunca incluyas .env.local, claves administrativas, respaldos o listados de participantes.
