# Vende - Sistema de Facturación y Gestión de Documentos

Este proyecto es una implementación de un sistema de gestión de productos utilizando una arquitectura de microservicios con un backend en NestJS y un frontend en Vue.js.

## Arquitectura

El sistema consta de dos componentes principales:

- **`ms-products`**: Un microservicio backend desarrollado con NestJS que expone una API RESTful para las operaciones CRUD (Crear, Leer, Actualizar, Eliminar) de productos.
- **`products-front`**: Una Single Page Application (SPA) desarrollada con Vue 3 y Composition API para interactuar con el microservicio y gestionar los productos desde una interfaz de usuario.

## Características

- **Backend (NestJS)**:
  - Endpoints CRUD para productos.
  - Validación de datos de entrada (`class-validator`, `class-transformer`).
  - Documentación automática de la API con Swagger (`/api`).
  - Pruebas unitarias con Jest con una cobertura superior al 80% en la lógica de negocio.
  - Dockerizado para un despliegue sencillo.

- **Frontend (Vue 3)**:
  - Listado y visualización de productos.
  - Formulario para crear y editar productos.
  - Gestión de estado centralizada con Pinia.
  - Enrutamiento con Vue Router.
  - Pruebas unitarias de componentes y stores con Vitest.
  - Dockerizado para servir con Nginx.

- **Orquestación**:
  - Archivo `docker-compose.yml` para levantar todo el entorno con un solo comando.

## Requisitos Previos

- Node.js (v18 o superior)
- npm (v9 o superior)
- Docker y Docker Compose

## Estructura del Proyecto

```
/vende
├── docker-compose.yml
├── ms-products/         # Microservicio NestJS
│   ├── Dockerfile
│   ├── src/
│   └── ...
├── products-front/      # Aplicación Vue 3
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── src/
│   └── ...
└── README.md
```

## Cómo Empezar

### Opción 1: Usando Docker (Recomendado)

Esta es la forma más sencilla de ejecutar la aplicación, ya que gestiona todas las dependencias y configuraciones.

1.  **Clona el repositorio** (o asegúrate de tener la estructura de archivos proporcionada).

2.  **Levanta los servicios con Docker Compose**:
    Desde el directorio raíz (`/`), ejecuta el siguiente comando:
    ```bash
    docker-compose up --build
    ```

3.  **Accede a la aplicación**:
    - **Frontend**: Abre tu navegador y visita [http://localhost:80](http://localhost:80)
    - **Backend API (Swagger)**: Abre tu navegador y visita [http://localhost:3000/api](http://localhost:3000/api)

### Opción 2: Ejecución Manual

Si prefieres ejecutar cada servicio por separado sin Docker.

#### Backend (`ms-products`)

1.  **Navega al directorio del microservicio**:
    ```bash
    cd ms-products
    ```

2.  **Instala las dependencias**:
    ```bash
    npm install
    ```

3.  **Inicia el servidor de desarrollo**:
    ```bash
    npm run start:dev
    ```
    El backend estará corriendo en `http://localhost:3000`.

#### Frontend (`products-front`)

1.  **Navega al directorio del frontend**:
    ```bash
    cd products-front
    ```

2.  **Instala las dependencias**:
    ```bash
    npm install
    ```

3.  **Inicia el servidor de desarrollo**:
    ```bash
    npm run dev
    ```
    El frontend estará disponible en la URL que indique Vite (generalmente `http://localhost:5173`).

## Ejecución de Pruebas

### Pruebas del Backend

1.  **Navega al directorio del microservicio**:
    ```bash
    cd ms-products
    ```

2.  **Ejecuta las pruebas unitarias y de cobertura**:
    ```bash
    npm run test -- --coverage
    ```
    Los resultados de la cobertura se mostrarán en la consola y se generará un reporte en la carpeta `coverage/`.

### Pruebas del Frontend

1.  **Navega al directorio del frontend**:
    ```bash
    cd vende/products-front
    ```

2.  **Ejecuta las pruebas unitarias y de cobertura**:
    ```bash
    npm run test:coverage
    ```
    Los resultados se mostrarán en la consola y se generará un reporte en la carpeta `coverage/`.

