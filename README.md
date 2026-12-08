# BarberShop Calamani

Sistema web de gestión y reservas para BarberShop Calamani. La aplicación
incluye información sobre servicios y barberos, un formulario de reservas y
modelos de análisis del sistema.

**Sitio web publicado:** [Abrir BarberShop Calamani](https://cesarmonasterios.github.io/barbershop-calamani/)

GitHub Pages sirve la versión estática de presentación. La vista Administrador
muestra directamente las fases, diagramas y recursos, sin formulario de inicio
de sesión. La gestión operativa de reservas y los datos de clientes requieren
desplegar el backend Node.js y PostgreSQL.

## Estructura

- `web/index.html`: punto de entrada de la aplicación.
- `web/css/styles.css`: estilos adaptables a celulares, tabletas y escritorio.
- `web/js/model.js`: datos, disponibilidad, validaciones y almacenamiento local.
- `web/js/App.js`: composición de la página y navegación por rol.
- `web/js/components/`: componentes React por función, incluidos tarjetas,
  secciones, reservas, diagramas, acceso y recursos del proyecto.
- `web/js/main.js`: punto de entrada React.
- `web/images/diagramas/`: diagramas UML y de análisis.
- `server/src/`: API Node.js separada en rutas, controladores, servicios,
  autenticación y acceso a PostgreSQL.
- `server/index.js`: inicio del servidor Node.js.

La aplicación web usa módulos ES nativos, React y las fuentes de Google mediante
CDN. El CSS y las clases visuales existentes se mantienen en
`web/css/styles.css`.

## Vistas por rol

- **Cliente:** servicios, barberos, sucursales, reservas y consulta de una cita
  con su código y cédula.
- **Administrador:** acceso público de presentación a las fases, diagramas y
  materiales del proyecto. El panel con datos personales y gestión de citas no
  se ofrece en GitHub Pages sin un backend autenticado.

## Ejecutar el sitio web

Desde la carpeta raíz del proyecto, instala las dependencias e inicia la web:

```powershell
npm install --prefix server
npm start
```

La aplicación estará disponible en <http://localhost:3000>. El servidor también
expone la API de reservas en la misma dirección. Usa `npm run dev` para iniciar
el modo de desarrollo con reinicio automático.

## Configurar la API

1. Crea la base de datos, ejecuta `server/schema.sql`, copia
   `server/.env.example` a `server/.env` y configura `DATABASE_URL`. Si ya
   tienes la base creada, ejecuta `server/migrations/001_admin_account.sql`.
   Reemplaza usuario, clave, host, puerto y nombre de base en la URL de ejemplo;
   codifica como URL cualquier carácter especial de la contraseña.
2. Inicia el servidor en desarrollo con `npm start`. Si aún no hay una cuenta,
   el panel mostrará el formulario para crearla. La primera cuenta se guarda en
   PostgreSQL con la contraseña derivada mediante scrypt y la sesión se inicia
   automáticamente. Después, el formulario cambia a inicio de sesión.
3. En producción, el alta inicial está deshabilitada por defecto. Habilita
   `ADMIN_SETUP_ENABLED=true` temporalmente, restringe el acceso al servicio
   mientras se registra la cuenta y vuelve a deshabilitarla después.
4. Configura las credenciales de WhatsApp Business si vas a enviar avisos.

### Publicar la web y la API juntas en Render

`render.yaml` despliega un único servidor Node.js que sirve la web y la API en
el mismo dominio. Crea el servicio como Blueprint en Render y configura
`DATABASE_URL` con una base PostgreSQL alojada en internet. No se necesita
GitHub Pages ni la variable `BARBERSHOP_API_URL` en este modo. La base local
de tu computadora no estará disponible desde Render.

Para publicar el sitio en GitHub Pages y permitir reservas y acceso
administrativo desde otros dispositivos:

1. Crea una base PostgreSQL gratuita en Neon y ejecuta `server/schema.sql`
   desde su SQL Editor. Usa la cadena de conexión de Neon como `DATABASE_URL`
   del servicio Node. Se recomienda no usar la base gratuita de Render para
   datos que quieras conservar: su documentación indica que expira a los 30
   días.
2. Despliega el backend Node.js en Render usando `render.yaml` (plan Free).
   Si el servicio ya existe, verifica que `FRONTEND_ORIGIN` sea
   `https://cesarmonasterios.github.io`.
3. En GitHub, abre **Settings → Secrets and variables → Actions → Variables**
   y crea la variable `BARBERSHOP_API_URL` con la URL pública del backend
   (por ejemplo, `https://tu-servicio.onrender.com`, sin `/` al final).
4. Vuelve a ejecutar **Deploy website to GitHub Pages**. El flujo inserta la URL
   al preparar los archivos estáticos. Si la variable falta, el panel muestra
   instrucciones en vez de intentar interpretar la página HTML de GitHub como
   una respuesta JSON.
5. El primer registro administrativo en producción requiere habilitar
   temporalmente `ADMIN_SETUP_ENABLED=true` en el servicio, registrar la cuenta
   y deshabilitarlo de nuevo. Cada teléfono inicia su propia sesión, que vence
   a las 8 horas.

El servicio Free de Render puede tardar alrededor de un minuto en despertar
después de 15 minutos sin tráfico. GitHub Pages sigue sirviendo la página
estática mientras la API despierta.

No publiques el archivo `.env` ni credenciales. `.gitignore` excluye estos
archivos; el ejemplo de configuración no contiene credenciales activas.
