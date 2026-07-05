# Pasos para usar Node con TypeScript con Nodemon (con pnpm)

Más información - [Docs Oficiales](https://nodejs.org/en/learn/getting-started/nodejs-with-typescript)

1. Instalar todas las dependencias de desarrollo necesarias:
```
pnpm add -D typescript @types/node ts-node nodemon rimraf
```

2. Inicializar el archivo de configuración de TypeScript ( Se puede configurar al gusto)
```
pnpm tsc --init --outDir dist/ --rootDir src
```

3. **Opcional** - Para traspilar el código, se puede usar este comando
```
pnpm tsc
pnpm tsc --watch
```

4. Crear archivo de configuración de Nodemon - **nodemon.json**
```
{
  "watch": ["src"],
  "ext": ".ts,.js",
  "ignore": [],
  "exec": "ts-node ./src/app.ts"
}
```

5. Crear script para correr en desarrollo en el **package.json**
```
  "dev": "nodemon"
```
Para correr el proyecto en desarrollo:
```bash
pnpm dev      # (Equivale a npm run dev, se puede omitir el "run")
# o también:
pnpm run dev
```

6. Crear scripts en el package.json para construir e iniciar en producción
```
   "build": "rimraf ./dist && tsc",
   "start": "pnpm build && node dist/app.js"
```
Para correr en producción:
```bash
pnpm start
```
