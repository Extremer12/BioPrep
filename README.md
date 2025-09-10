# BioPrep - Preparación para Examen de Biología

## Descripción
BioPrep es una aplicación web diseñada para ayudar a los estudiantes a prepararse para el examen de biología. Proporciona recursos interactivos, como mapas conceptuales, flashcards y cuestionarios, para facilitar el aprendizaje y la práctica de los temas clave.

## Estructura del Proyecto
El proyecto está organizado de la siguiente manera:

```
genetica
├── src
│   ├── index.html          # Documento HTML principal de la aplicación
│   ├── styles.css         # Estilos CSS para la aplicación
│   ├── app.js             # Archivo JavaScript principal que inicializa la aplicación
│   ├── components          # Carpeta que contiene componentes reutilizables
│   │   ├── concept-map.js  # Funcionalidad para crear y gestionar mapas conceptuales
│   │   ├── flashcards.js    # Funcionalidad para gestionar flashcards
│   │   └── quiz.js         # Funcionalidad para gestionar cuestionarios
│   ├── data               # Carpeta que contiene datos en formato JSON
│   │   └── topics.json    # Datos sobre los temas de estudio
│   └── libs               # Librerías externas utilizadas en el proyecto
│       ├── cytoscape.min.js # Librería para visualización de gráficos
│       └── d3.min.js      # Librería para visualización de datos
├── package.json           # Archivo de configuración de npm
└── README.md              # Documentación del proyecto
```

## Instalación
Para instalar las dependencias del proyecto, ejecuta el siguiente comando en la raíz del proyecto:

```
npm install
```

## Uso
1. Abre el archivo `src/index.html` en un navegador web para acceder a la aplicación.
2. Utiliza la barra de búsqueda para encontrar temas específicos.
3. Explora los diferentes recursos disponibles, como mapas conceptuales, flashcards y cuestionarios.

## Contribuciones
Las contribuciones son bienvenidas. Si deseas contribuir, por favor sigue estos pasos:
1. Haz un fork del repositorio.
2. Crea una nueva rama (`git checkout -b feature/nueva-funcionalidad`).
3. Realiza tus cambios y haz un commit (`git commit -m 'Añadir nueva funcionalidad'`).
4. Envía un pull request.

## Licencia
Este proyecto está bajo la Licencia MIT. Consulta el archivo LICENSE para más detalles.