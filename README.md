# Coquipuntos App 🥥

Aplicación Next.js para redimir coquipuntos con integración a MongoDB.

## Características

- 🥥 Logo de coco animado
- 🔘 Botón para redimir coquipuntos
- 📊 Contador persistente en MongoDB
- ✨ Animaciones bonitas al redimir
- 🎨 Paleta de colores Cocos (naranja, amarillo, marrón)

## Stack Tecnológico

- **Next.js 14** - Framework React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos
- **MongoDB** - Base de datos
- **Mongoose** - ODM para MongoDB

## Instalación

1. Clona el repositorio o navega al directorio del proyecto

2. Instala las dependencias:
```bash
npm install
```

3. Configura las variables de entorno:
   - Copia `.env.local.example` a `.env.local`
   - Agrega tu connection string de MongoDB:
   ```
   MONGODB_URI=tu_connection_string_aqui
   ```

4. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

5. Abre [http://localhost:3000](http://localhost:3000) en tu navegador

## Configuración de MongoDB

### Opción 1: MongoDB Atlas (Cloud)
1. Crea una cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crea un cluster gratuito
3. Obtén tu connection string
4. Agrega la URL a `.env.local`

### Opción 2: MongoDB Local
1. Instala MongoDB localmente
2. Inicia el servidor MongoDB
3. Usa: `mongodb://localhost:27017/coquipuntos`

## Estructura del Proyecto

```
├── app/
│   ├── api/
│   │   └── coquipuntos/
│   │       └── route.ts      # API routes para el contador
│   ├── globals.css           # Estilos globales
│   ├── layout.tsx            # Layout principal
│   └── page.tsx              # Página principal
├── components/
│   └── CoquipuntosButton.tsx # Componente del botón con animaciones
├── lib/
│   └── mongodb.ts            # Conexión a MongoDB
├── models/
│   └── Coquipuntos.ts        # Modelo de datos
└── package.json
```

## Uso

1. Al cargar la aplicación, se muestra el contador actual desde MongoDB
2. Haz clic en "Redimir Coquipuntos" para incrementar el contador
3. Cada clic genera animaciones de celebración
4. El contador se actualiza automáticamente

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter

## Paleta de Colores Cocos

- **Naranja Principal**: `#FF6B35`
- **Naranja Claro**: `#FF8C5A`
- **Naranja Oscuro**: `#E55A2B`
- **Amarillo**: `#FFC107`
- **Amarillo Claro**: `#FFD54F`
- **Amarillo Oscuro**: `#FFA000`
- **Marrón**: `#8B4513`

## Licencia

MIT

