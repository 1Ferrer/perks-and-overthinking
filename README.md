# Perks & Overthinking

Blog personal construido con Next.js 14 + App Router.

## Stack
- **Framework**: Next.js 14 (App Router)
- **Contenido**: Markdown (`.md`) con front matter
- **Deploy**: Vercel (gratis)
- **Dominio**: `tuusuario.vercel.app` o dominio propio

## Correr en local

```bash
npm install
npm run dev
# http://localhost:3000
```

## Agregar un post nuevo

Crea un archivo `.md` en `content/posts/`:

```md
---
title: "Título del post"
date: "2026-05-21"
excerpt: "Una línea que resume la idea."
tag: technical   # o: philosophy / thoughts
---

Tu contenido en Markdown aquí.
```

El nombre del archivo se convierte en la URL: `mi-post.md` → `/posts/mi-post`

## Deploy en Vercel

1. Sube este proyecto a un repositorio en GitHub
2. Ve a [vercel.com](https://vercel.com) → "Add New Project"
3. Conecta tu repositorio
4. Vercel detecta Next.js automáticamente → click en Deploy
5. Listo. Tu URL queda como `perks-and-overthinking.vercel.app`

Para cambiar el subdominio: Vercel Dashboard → Settings → Domains.
