# STG-Assistant: Agente IA Plug-and-Play

Este es un componente de Chatbot inteligente, modular y ultra-reutilizable, diseñado con una estética **Cyberpunk Premium** y efectos avanzados de **Glassmorphism**.

![Previsualización del Bot](preview.png)

## ✨ Características Premium
- 🤖 **Auto-Instalable:** El script inyecta automáticamente el HTML y gestiona sus propias dependencias.
- 💎 **Cristalería Avanzada:** Efectos de desenfoque y capas optimizados para un look moderno.
- ⚡ **Lógica Inteligente:** Respuestas inmediatas basadas en palabras clave y sugerencias dinámicas.
- 🎨 **Variables Protegidas:** Usa el prefijo `--stg-bot-` para garantizar compatibilidad total con cualquier sitio web.
- 📱 **Mobile First:** Interfaz optimizada para una experiencia fluida en smartphones.

## 🚀 Instalación Ultra Rápida (Solo 1 Paso)

Para integrar el asistente en cualquier sitio web, simplemente añade la carpeta `/bot` a tu proyecto e incluye el script al final de tu documento HTML:

```html
<script src="bot/bot.js"></script>
```

*El script se encargará automáticamente de cargar los estilos, fuentes e iconos necesarios.*

## 🛠️ Personalización Avanzada
Si deseas ajustar la identidad visual del bot para que coincida con tu marca, puedes modificar las variables en la parte superior de `bot.css`:

```css
:root {
  --stg-bot-cyan: #00f5f4;    /* Color de acento principal */
  --stg-bot-violet: #8b5cf6;  /* Color base del gradiente */
  --stg-bot-radius: 24px;     /* Redondeo de las esquinas */
}
```

## 🐳 Despliegue con Docker

Si prefieres ejecutar el asistente de forma aislada, puedes usar Docker:

1. **Construir y levantar:**
   ```bash
   docker-compose up -d
   ```
2. **Acceder:**
   El bot estará disponible en `http://localhost:8093`

---
Desarrollado por **PCSupport-STG**


