
# Facturación Admin - Order Flow

Portal de administración para la gestión y monitoreo de pedidos, clientes, planes, beneficios y más. Construido con Next.js, Prisma, TailwindCSS y MUI.

## Características principales
- Autenticación y gestión de usuarios
- Panel de administración con dashboard y módulos: clientes, planes, beneficios, preguntas frecuentes, links, navegación, configuración, etc.
- API RESTful con rutas en `app/api/*`
- Base de datos MySQL gestionada con Prisma ORM
- Estilos con TailwindCSS y componentes MUI
- Migraciones y modelos SQL de ejemplo en `data/sql/`

## Estructura del proyecto
```
app/
  dashboard/        # Módulos administrativos
  api/              # Endpoints REST
  components/       # Componentes reutilizables
  login/            # Página de login
data/sql/           # Scripts SQL de ejemplo
lib/prisma.ts       # Configuración de Prisma
prisma/schema.prisma# Modelos de base de datos
public/             # Archivos estáticos
types/              # Tipos TypeScript
```

## Instalación y uso
1. Instala las dependencias:
  ```bash
  npm install
  ```
2. Configura la base de datos en `.env` (variable `DATABASE_URL` para MySQL)
3. Ejecuta migraciones y genera el cliente Prisma:
  ```bash
  npx prisma migrate dev
  npx prisma generate
  ```
4. Inicia el servidor de desarrollo:
  ```bash
  npm run dev
  ```
5. Accede a [http://localhost:3000](http://localhost:3000)

## Scripts útiles
- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Genera Prisma Client y build de Next.js
- `npm run start` - Inicia la app en producción
- `npm run lint` - Linting

## Principales dependencias
- next, react, @mui/material, @emotion/react, @prisma/client, tailwindcss, bcryptjs, jsonwebtoken, zod, react-toastify

## Prisma ORM
Modelos definidos en `prisma/schema.prisma`. Ejemplos de uso:
```bash
npx prisma studio         # Navegar datos
npx prisma migrate dev    # Migraciones
npx prisma db pull        # Sincronizar con BD existente
npx prisma db push        # Actualizar BD desde schema
```

## TailwindCSS
Configurado en `tailwind.config.ts` y `postcss.config.mjs`.

## Notas adicionales
- Los scripts SQL en `data/sql/` pueden usarse para poblar la base de datos con datos de ejemplo.
- El archivo `lib/prisma.ts` gestiona la instancia global de Prisma Client.

---
Proyecto desarrollado por anibal317.

