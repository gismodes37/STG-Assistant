# Utilizar la imagen oficial de Nginx basada en Alpine Linux para mayor ligereza
FROM nginx:alpine

# Etiqueta de mantenimiento
LABEL maintainer="PCSupport-STG"

# Copiar los archivos del bot al directorio por defecto de Nginx
# Esto incluye: bot.js, bot.css, index.html, preview.png y README.md
COPY . /usr/share/nginx/html/

# Exponer el puerto 80 interno
EXPOSE 80

# El comando por defecto de la imagen de nginx ya inicia el servidor
