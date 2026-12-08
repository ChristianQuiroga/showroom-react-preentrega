# Showroom | Casa Cuero

Aplicación de comercio electrónico desarrollada como proyecto final del curso de React. Permite consultar productos, ver sus detalles, administrar el catálogo y los cupones, y gestionar un carrito de compras.

## Funcionalidades

- Inicio y catálogo conectados a Cloud Firestore.
- Listado de productos y vista de detalle.
- Administración de productos: crear, consultar, editar y eliminar.
- Formulario de productos con validaciones, stock por talle y vista previa de imagen. Las imágenes pueden cargarse a ImgBB o indicarse mediante una URL o ruta disponible para la aplicación.
- Carrito global con Context API: agregar productos, ajustar cantidades, quitar artículos y vaciar el carrito.
- Registro, inicio y cierre de sesión con Firebase Authentication.
- Rutas de administración protegidas por rol.
- Administración de cupones: crear, consultar y eliminar.
- Sección Nosotros con lectura del equipo desde Firestore.
- Interfaz adaptable a distintos tamaños de pantalla.

## Tecnologías

- React y React DOM
- Vite
- React Router
- Firebase Authentication y Cloud Firestore
- Bootstrap y React-Bootstrap
- styled-components
- React Icons y React Helmet
- CSS Modules
- ImgBB para la carga opcional de imágenes desde archivos

## Requisitos previos

- Node.js y npm, en versiones compatibles con Vite.
- Un proyecto de Firebase con Cloud Firestore y el proveedor Correo electrónico/contraseña habilitados en Authentication.
- Una cuenta y una API key de ImgBB solo si se van a cargar imágenes desde archivos.

## Instalación y ejecución local

Cloná el repositorio e instalá las dependencias:

~~~bash
git clone https://github.com/ChristianQuiroga/showroom-react-preentrega.git
cd showroom-react-preentrega
npm install
~~~

### Variables de entorno

Vite lee distintos archivos según el modo:

- `npm run dev` usa `.env.development`.
- `npm run build` usa `.env.production`.
- `npm run preview` muestra la compilación creada por `npm run build`; las variables ya quedaron incorporadas durante esa compilación.

En una instalación nueva, copiá `.env.example` para crear los archivos que necesites:

~~~bash
cp .env.example .env.development
cp .env.example .env.production
~~~

Completá las variables correspondientes en cada archivo. Para desarrollo local, alcanza con configurar `.env.development`. Para compilar localmente, configurá también `.env.production`. En Vercel o Netlify, cargá las variables en la configuración del sitio y volvé a desplegar después de modificarlas. No publiques ni subas archivos `.env` al repositorio.

Variables utilizadas:

| Variable | Uso |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | Configuración del cliente web de Firebase |
| `VITE_FIREBASE_AUTH_DOMAIN` | Dominio de autenticación de Firebase |
| `VITE_FIREBASE_PROJECT_ID` | Identificador del proyecto Firebase |
| `VITE_FIREBASE_STORAGE_BUCKET` | Bucket de Firebase |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Identificador de mensajería de Firebase |
| `VITE_FIREBASE_APP_ID` | Identificador de la aplicación web de Firebase |
| `VITE_IMGBB_API_KEY` | Carga opcional de imágenes desde archivos |

Iniciá el servidor local:

~~~bash
npm run dev
~~~

Vite mostrará en la terminal la dirección local para abrir la aplicación.

## Comandos disponibles

| Comando | Uso |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run lint` | Ejecuta ESLint. |
| `npm run build` | Genera la compilación de producción en `dist/`. |
| `npm run preview` | Sirve localmente la última compilación de `dist/`. |

Para revisar una compilación local:

~~~bash
npm run build
npm run preview
~~~

## Rutas

| Ruta | Pantalla | Acceso |
| --- | --- | --- |
| `/` | Inicio | Público |
| `/productos` | Catálogo | Público |
| `/producto/:id` | Detalle del producto | Público |
| `/nosotros` | Equipo | Público |
| `/contacto` | Contacto | Público |
| `/carrito` | Carrito de compras | Público |
| `/login` | Inicio de sesión | Público |
| `/registro` | Registro | Público |
| `/perfil` | Perfil de usuario | Requiere autenticación |
| `/alta` | Alta de productos | Administrador |
| `/admin/productos` | Gestión de productos | Administrador |
| `/admin/cupones` | Gestión de cupones | Administrador |

## Datos de Firebase

La aplicación utiliza estas colecciones y documentos de Cloud Firestore:

| Colección o documento | Uso |
| --- | --- |
| `productos` | Catálogo de productos |
| `contadores/productos` | Contador para asignar identificadores consecutivos a productos |
| `equipo` | Perfiles que se muestran en Nosotros |
| `cupones` | Cupones administrados desde el panel |
| `usuarios/{uid}` | Perfil y rol asociado al usuario de Firebase Authentication |

Las cuentas y contraseñas se gestionan en Firebase Authentication. La colección usuarios contiene el perfil y el rol de cada cuenta. Si el perfil no existe, la aplicación trata a la cuenta como usuario común. El acceso a las pantallas administrativas requiere el rol admin en el perfil correspondiente.

## Seguridad

Las rutas protegidas de React controlan qué pantallas muestra la aplicación, pero no reemplazan las reglas de seguridad de Firestore. Configurá las reglas para permitir las lecturas necesarias y limitar las escrituras a las operaciones y usuarios autorizados. Verificá las reglas del proyecto Firebase antes de publicar.

Las variables con prefijo `VITE_` se incluyen en el código del navegador. No coloques contraseñas, claves privadas ni credenciales de Firebase Admin en ellas. La clave de ImgBB también se usa desde el navegador y no debe considerarse un secreto. Los archivos `.env.development` y `.env.production` están excluidos del repositorio mediante `.gitignore`.

## Preparación para el despliegue

1. Ejecutá `npm run lint` y corregí los errores informados.
2. Ejecutá `npm run build` y confirmá que se genere `dist/`.
3. Revisá la compilación con `npm run preview`.

### Vercel

- Directorio raíz: raíz del repositorio.
- Comando de build: `npm run build`.
- Directorio de salida: `dist`.
- `vercel.json` reescribe las rutas de React Router hacia `index.html`, para que las rutas internas también funcionen al recargar.
- Cargá las variables `VITE_FIREBASE_*` y, si vas a subir imágenes desde archivos, `VITE_IMGBB_API_KEY` en la configuración del proyecto.

### Netlify

- Base directory: raíz del repositorio.
- Build command: `npm run build`.
- Publish directory: `dist`.
- `public/_redirects` ya configura el fallback a `index.html` para las rutas de React Router.
- Cargá las mismas variables `VITE_FIREBASE_*` y, opcionalmente, `VITE_IMGBB_API_KEY` en la configuración del sitio.

### Pasos comunes

1. En Firebase Authentication, agregá el dominio publicado a los dominios autorizados.
2. Confirmá que las reglas de Firestore permitan las lecturas necesarias y limiten las escrituras a las operaciones y usuarios autorizados.
3. Revisá el sitio en pantallas pequeñas, tablet y escritorio, y probá las rutas principales.
4. Recargá rutas internas como `/productos`, `/contacto` y `/perfil` desde el hosting para comprobar el fallback.

## Compatibilidad antes de entregar

Revisá la aplicación en navegadores actuales como Chrome, Firefox y Edge. En cada uno, comprobá la navegación, el catálogo, el detalle, el carrito, el inicio de sesión y las pantallas administrativas con la cuenta correspondiente.
