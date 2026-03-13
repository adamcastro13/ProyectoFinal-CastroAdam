# Simulador de Gestión de Stock y Ventas

Proyecto final desarrollado en JavaScript que simula un sistema simple de gestión de productos y registro de ventas.  
Permite visualizar productos, registrar ventas, actualizar stock y guardar el historial de movimientos.

Este proyecto fue desarrollado como entrega final del curso de **CODERHOUSE JAVASCRIPT**.

---

## Objetivo del proyecto

Crear un simulador interactivo que represente un flujo de trabajo real utilizando JavaScript.

El sistema simula un pequeño entorno de gestión de inventario donde se pueden:

- visualizar productos disponibles
- registrar ventas
- actualizar el stock automáticamente
- almacenar historial de movimientos
- mostrar estadísticas y últimas ventas

---

## Funcionalidades principales

- Carga de productos desde un archivo **JSON** mediante `fetch()`
- Visualización dinámica de productos en el HTML
- Registro de ventas con validación de stock
- Actualización automática del stock disponible
- Registro de movimientos (ventas)
- Historial guardado en **localStorage**
- Visualización de últimas ventas realizadas
- Alertas y notificaciones utilizando **SweetAlert2**
- Interfaz interactiva con manipulación del DOM

---

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Fetch API
- LocalStorage
- SweetAlert2 

---
## Estructura del proyecto
ProyectoFinal-Castro Joseph Adam
│
├── index.html
├── simulador.js
├── productos.js (versión inicial de productos)
│
├── data
│ └── productos.json
│
├── css
│ └── styles.css
│
└── README.md


## Flujo de funcionamiento

1. La aplicación carga los productos desde un archivo `productos.json`.
2. Los productos se renderizan dinámicamente en la interfaz.
3. El usuario selecciona un producto.
4. Ingresa la cantidad a vender.
5. El sistema valida:
   - que haya producto seleccionado
   - que la cantidad sea válida
   - que haya stock suficiente
6. Se registra la venta.
7. El stock se actualiza automáticamente.
8. Se guarda el movimiento en **localStorage**.
9. Se muestran las últimas ventas realizadas.

---

## Ejemplo de movimiento registrado

```json
{
  "id": 1710000000000,
  "tipo": "venta",
  "productoId": 3,
  "productoNombre": "Auriculares Bluetooth",
  "cantidad": 2,
  "fecha": "2026-03-13T20:00:00.000Z"
}

## Como ejecutar el proyecto

Descargar el repositorio o el archivo .zip

- Abrir la carpeta del proyecto

- Ejecutar el archivo:

index.html

No requiere instalación de dependencias.