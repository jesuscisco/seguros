# CISCO Seguros — Next.js + Tailwind CSS

Sitio comercial responsive para CISCO Seguros, orientado a generar solicitudes de asesoría de personas, familias y empresas.

## Requisitos
- Node.js 20.9 o superior
- npm

## Instalación
```bash
npm install
npm run dev
```
Abre http://localhost:3000

## Compilar para producción
```bash
npm run build
npm start
```

## Configuración importante
- El WhatsApp está definido en `app/page.tsx` en la constante `WHATSAPP`, en formato internacional sin `+`: `526621680616`.
- El logotipo original está en `public/logo-cisco.png`.
- Los datos del formulario se preparan en un mensaje y se envían a WhatsApp; este ejemplo no guarda prospectos en una base de datos ni integra un CRM.
- Antes de publicar, reemplaza el texto provisional del aviso de privacidad por el aviso integral aplicable, confirma los datos y autorización del agente, y valida el uso de marcas/logotipos de aseguradoras.

## Estructura
```text
cisco-nextjs/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
│   └── logo-cisco.png
├── next-env.d.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```
