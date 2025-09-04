# CREaciones Bioplanet - Página Web

Una página web moderna y sostenible para CREaciones Bioplanet, inspirada en el diseño de Marine Serre.

## 🚀 Stack Tecnológico

- **Framework**: Next.js 14 con App Router
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Estado y Datos**: TanStack Query (React Query)
- **Backend**: Supabase (Base de datos, autenticación, almacenamiento)
- **Iconos**: Lucide React

## 📋 Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 18 o superior)
- [npm](https://www.npmjs.com/) o [yarn](https://yarnpkg.com/)

## 🛠️ Instalación

1. **Clona el repositorio**:
   ```bash
   git clone <url-del-repositorio>
   cd creaciones-bioplanet
   ```

2. **Instala las dependencias**:
   ```bash
   npm install
   # o
   yarn install
   ```

3. **Configura las variables de entorno**:
   Crea un archivo `.env.local` en la raíz del proyecto:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase
   ```

4. **Ejecuta el servidor de desarrollo**:
   ```bash
   npm run dev
   # o
   yarn dev
   ```

5. **Abre tu navegador**:
   Navega a [http://localhost:3000](http://localhost:3000)

## 🗂️ Estructura del Proyecto

```
src/
├── app/                 # Next.js App Router
│   ├── globals.css     # Estilos globales
│   ├── layout.tsx      # Layout principal
│   └── page.tsx        # Página principal
├── components/         # Componentes reutilizables
│   ├── Header.tsx      # Navegación principal
│   ├── HeroSection.tsx # Sección hero
│   ├── ProductCard.tsx # Tarjeta de producto
│   ├── ProductGrid.tsx # Grid de productos
│   ├── Footer.tsx      # Pie de página
│   └── QueryProvider.tsx # Proveedor de React Query
├── lib/               # Utilidades y configuración
│   └── supabaseClient.ts # Cliente de Supabase
└── services/          # Servicios de API
    └── api.ts         # Funciones de API
```

## 🎨 Características

### Diseño Responsivo
- Diseño adaptativo para móviles, tablets y desktop
- Navegación móvil con menú hamburguesa
- Grid de productos responsive

### Funcionalidades
- **Navegación**: Menú principal con categorías
- **Productos**: Grid de productos con hover effects
- **Búsqueda**: Icono de búsqueda (preparado para implementar)
- **Carrito**: Icono de carrito (preparado para implementar)
- **Favoritos**: Funcionalidad de favoritos en productos
- **Sostenibilidad**: Sección dedicada a la misión sostenible

### Optimizaciones
- **Imágenes**: Optimizadas con Next.js Image
- **Performance**: Lazy loading y caching con TanStack Query
- **SEO**: Metadatos optimizados
- **Accesibilidad**: Navegación por teclado y lectores de pantalla

## 🗄️ Base de Datos (Supabase)

### Tablas Requeridas

#### `products`
```sql
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  category VARCHAR NOT NULL,
  image_url TEXT NOT NULL,
  sizes TEXT[] DEFAULT '{}',
  in_stock BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### `categories`
```sql
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR NOT NULL,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🚀 Despliegue

### Vercel (Recomendado)
1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno en Vercel
3. Despliega automáticamente

### Otros Proveedores
- Netlify
- Railway
- Heroku

## 📝 Scripts Disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Construir para producción
- `npm run start` - Servidor de producción
- `npm run lint` - Ejecutar ESLint

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Contacto

CREaciones Bioplanet - [info@creacionesbioplanet.com](mailto:info@creacionesbioplanet.com)

---

Desarrollado con ❤️ para el futuro sostenible del planeta.
