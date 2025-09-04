# 🚀 Guía MCP para Supabase - CREaciones Bioplanet

## ¿Qué es MCP?

**MCP (Model Context Protocol)** es un protocolo que permite a los modelos de IA interactuar directamente con bases de datos y servicios externos. En nuestro caso, nos permitirá:

- ✅ Consultar productos en tiempo real
- ✅ Agregar nuevos productos
- ✅ Actualizar información existente
- ✅ Gestionar categorías
- ✅ Analizar datos de ventas

## 📋 Configuración Paso a Paso

### 1. Crear cuenta en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Crea una cuenta gratuita
3. Crea un nuevo proyecto
4. Anota las credenciales:
   - **Project URL**
   - **Anon Key**
   - **Service Role Key**

### 2. Ejecutar el script de configuración

```bash
# Instalar dependencias necesarias
npm install @supabase/supabase-js

# Ejecutar el script de configuración
node setup-supabase.js
```

### 3. Seguir las instrucciones del script

El script te pedirá:
- 📋 **SUPABASE_URL**: La URL de tu proyecto
- 🔑 **SUPABASE_ANON_KEY**: La clave anónima
- 🔐 **SUPABASE_SERVICE_ROLE_KEY**: La clave de servicio

### 4. Verificar la configuración

El script creará automáticamente:
- ✅ Tablas `categories` y `products`
- ✅ Categorías de ejemplo
- ✅ Productos de ejemplo
- ✅ Archivo `.env.local`
- ✅ Configuración MCP actualizada

## 🛠️ Uso del MCP

### Comandos disponibles:

```bash
# Consultar todos los productos
"Muéstrame todos los productos de la tienda"

# Filtrar por categoría
"Muéstrame solo los productos de la categoría mujeres"

# Agregar nuevo producto
"Agrega un nuevo producto: Camiseta Verde, $95,000, categoría mujeres"

# Actualizar producto
"Actualiza el precio de la Camiseta Sostenible a $92,000"

# Consultar stock
"¿Cuáles productos están agotados?"

# Estadísticas
"Muéstrame estadísticas de productos por categoría"
```

### Ejemplos de uso:

#### 📊 Consultar productos
```
Usuario: "Muéstrame todos los productos disponibles"
IA: [MCP consulta la base de datos y muestra los productos]
```

#### ➕ Agregar producto
```
Usuario: "Agrega un nuevo producto: Vestido de Verano, $120,000, categoría mujeres"
IA: [MCP inserta el producto en la base de datos]
```

#### 📈 Análisis de datos
```
Usuario: "¿Cuál es el producto más caro?"
IA: [MCP consulta y analiza los precios]
```

## 🔧 Configuración Avanzada

### Variables de entorno (.env.local)

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima
SUPABASE_SERVICE_ROLE_KEY=tu_clave_de_servicio

# MCP Configuration
SUPABASE_URL=tu_url_de_supabase
SUPABASE_ANON_KEY=tu_clave_anonima
SUPABASE_SERVICE_ROLE_KEY=tu_clave_de_servicio
```

### Estructura de la base de datos

#### Tabla `categories`
```sql
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Tabla `products`
```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  category_id INTEGER REFERENCES categories(id),
  category VARCHAR(100),
  in_stock BOOLEAN DEFAULT true,
  sizes TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🎯 Beneficios del MCP

### Para el desarrollo:
- ✅ **Desarrollo más rápido**: No necesitas crear APIs manualmente
- ✅ **Consultas naturales**: Pregunta en lenguaje natural
- ✅ **Actualizaciones en tiempo real**: Cambios inmediatos en la base de datos
- ✅ **Análisis automático**: Estadísticas y insights automáticos

### Para el negocio:
- ✅ **Gestión de inventario**: Consulta stock en tiempo real
- ✅ **Análisis de ventas**: Estadísticas automáticas
- ✅ **Actualización rápida**: Agregar productos sin código
- ✅ **Reportes inteligentes**: Informes automáticos

## 🚨 Solución de problemas

### Error: "No se puede conectar a Supabase"
- ✅ Verifica las credenciales en `.env.local`
- ✅ Asegúrate de que el proyecto esté activo en Supabase
- ✅ Verifica la conectividad a internet

### Error: "Tabla no encontrada"
- ✅ Ejecuta el script de configuración completo
- ✅ Verifica que las tablas se crearon correctamente
- ✅ Revisa los permisos en Supabase

### Error: "Permisos insuficientes"
- ✅ Usa la Service Role Key para operaciones de escritura
- ✅ Configura las políticas de seguridad en Supabase
- ✅ Verifica los permisos de la tabla

## 📞 Soporte

Si tienes problemas con la configuración:

1. **Revisa los logs** del script de configuración
2. **Verifica las credenciales** en Supabase
3. **Consulta la documentación** de Supabase
4. **Contacta al equipo** de desarrollo

---

## 🎉 ¡Listo para usar!

Una vez configurado, podrás:
- 🛍️ Gestionar productos desde el chat
- 📊 Obtener análisis automáticos
- 🔄 Actualizar información en tiempo real
- 📈 Generar reportes inteligentes

¡Tu tienda CREaciones Bioplanet ahora tiene superpoderes de IA! ✨
