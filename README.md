# Repositorio de Ensayos TFG YD22

Web estatica para publicar y consultar el repositorio de ensayos del TFG:

**Prestaciones y diagnostico termodinamico de motor diesel ensayado con diferentes mezclas de queroseno de aviacion fosil con combustible 100% renovable.**

## Estructura

```text
.
├── index.html
├── catalogo.html
├── resultados.html
├── metodologia.html
├── contacto.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── data/
│   ├── inventory.js
│   └── inventory.json
└── assets/
    └── img/
```

## Uso local

Abre `index.html` directamente en el navegador. La navegacion entre paginas funciona sin servidor.

La pagina `contacto.html` incluye un formulario estatico que genera un correo `mailto:` dirigido a:

```text
pablo.hernandez10@alu.uclm.es
```

GitHub Pages no envia correos por si mismo; el envio se realiza desde el cliente de correo del usuario.

## Publicacion en GitHub Pages

1. Sube esta carpeta a un repositorio de GitHub.
2. En `Settings > Pages`, selecciona la rama principal y la carpeta raiz.
3. La web no necesita instalacion, build ni dependencias externas.

## Fuente de datos

El inventario operativo esta en `data/inventory.js`; `data/inventory.json` deja un resumen reutilizable. Se ha preparado a partir de:

```text
C:/Users/2face/OneDrive - Universidad de Castilla-La Mancha/Escritorio/Codex/TFGPAblo1312/Excel de IndiCom/Repositorio Ensayos
```

Resumen detectado:

- 1917 archivos indexados.
- 813 archivos Excel.
- 795 figuras PNG.
- 244 matrices MATLAB.
- 63 figuras MATLAB.

Las imagenes incluidas en `assets/img` son copias representativas desde la carpeta final del TFG.
