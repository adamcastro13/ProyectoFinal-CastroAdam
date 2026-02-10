// ===============================================
// GESTIÓN DE DATOS Y LOCALSTORAGE
// ===============================================

function inicializarProductos() {
    const productosGuardados = localStorage.getItem('productos');
    if (productosGuardados) {
        return JSON.parse(productosGuardados);
    } else {
        guardarProductos(productos);
        return productos;
    }
}

// Guardar productos en localStorage
function guardarProductos(productosArray) {
    localStorage.setItem('productos', JSON.stringify(productosArray));
}

// Obtener movimientos desde localStorage
function obtenerMovimientos() {
    const movimientos = localStorage.getItem('movimientos');
    return movimientos ? JSON.parse(movimientos) : [];
}

// Guardar movimientos en localStorage
function guardarMovimientos(movimientos) {
    localStorage.setItem('movimientos', JSON.stringify(movimientos));
}

// Registrar un nuevo movimiento
function registrarMovimiento(tipo, producto, cantidad) {
    const movimientos = obtenerMovimientos();
    const nuevoMovimiento = {
        id: Date.now(),
        tipo: tipo, // 'venta' o 'ingreso'
        productoId: producto.id,
        productoNombre: producto.titulo,
        cantidad: cantidad,
        fecha: new Date().toISOString(),
        stockAnterior: producto.stock,
        stockNuevo: tipo === 'venta' ? producto.stock - cantidad : producto.stock + cantidad
    };
    
    movimientos.push(nuevoMovimiento);
    guardarMovimientos(movimientos);
    return nuevoMovimiento;
}

// ===============================================
// VARIABLES GLOBALES
// ===============================================

let productosActuales = inicializarProductos();
let filtroActivo = 'todos'; // 'todos', 'bajoStock'

// ===============================================
// RENDERIZADO DE PRODUCTOS
// ===============================================

function renderizarProductos(productosParaMostrar) {
    const contenedor = document.getElementById('listadoProductos');
    
    if (productosParaMostrar.length === 0) {
        contenedor.innerHTML = `
            <div class="mensaje-vacio">
                <p>😕 No se encontraron productos</p>
            </div>
        `;
        return;
    }
    
    contenedor.innerHTML = productosParaMostrar.map(producto => {
        const bajoStock = producto.stock <= producto.stockMinimo;
        const porcentajeStock = (producto.stock / (producto.stockMinimo * 3)) * 100;
        
        return `
            <div class="producto-card ${bajoStock ? 'bajo-stock' : ''}">
                <div class="producto-imagen">
                    <img src="${producto.imagen}" alt="${producto.titulo}">
                    ${bajoStock ? '<span class="badge-alerta">⚠️ Bajo Stock</span>' : ''}
                </div>
                <div class="producto-info">
                    <h3 class="producto-titulo">${producto.titulo}</h3>
                    <p class="producto-ean">EAN: ${producto.ean}</p>
                    <div class="stock-indicator">
                        <div class="stock-bar">
                            <div class="stock-fill ${bajoStock ? 'low' : ''}" style="width: ${Math.min(porcentajeStock, 100)}%"></div>
                        </div>
                        <p class="stock-text">
                            <strong>${producto.stock}</strong> unidades
                            <span class="stock-minimo">(mín: ${producto.stockMinimo})</span>
                        </p>
                    </div>
                    <button class="btn btn-small" onclick="verDetalleProducto(${producto.id})">
                        Ver Historial
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// ===============================================
// FUNCIONES DE FILTRADO Y BÚSQUEDA
// ===============================================

function filtrarProductos(termino) {
    const terminoLower = termino.toLowerCase();
    return productosActuales.filter(producto => 
        producto.titulo.toLowerCase().includes(terminoLower) ||
        producto.ean.includes(terminoLower)
    );
}

function obtenerProductosBajoStock() {
    return productosActuales.filter(producto => producto.stock <= producto.stockMinimo);
}

function aplicarFiltros() {
    const buscador = document.getElementById('buscador');
    const termino = buscador.value.trim();
    
    let productosFiltrados;
    
    if (termino !== '') {
        productosFiltrados = filtrarProductos(termino);
    } else if (filtroActivo === 'bajoStock') {
        productosFiltrados = obtenerProductosBajoStock();
    } else {
        productosFiltrados = productosActuales;
    }
    
    renderizarProductos(productosFiltrados);
}

// ===============================================
// ESTADÍSTICAS DEL PANEL
// ===============================================

function actualizarEstadisticas() {
    const totalProductos = productosActuales.length;
    const productosBajoStock = obtenerProductosBajoStock().length;
    
    // Movimientos de hoy
    const hoy = new Date().toDateString();
    const movimientos = obtenerMovimientos();
    const movimientosHoy = movimientos.filter(mov => {
        const fechaMov = new Date(mov.fecha).toDateString();
        return fechaMov === hoy;
    }).length;
    
    document.getElementById('totalProductos').textContent = totalProductos;
    document.getElementById('totalBajoStock').textContent = productosBajoStock;
    document.getElementById('movimientosHoy').textContent = movimientosHoy;
}

// ===============================================
// HISTORIAL DE MOVIMIENTOS
// ===============================================

function renderizarHistorial(movimientosFiltrados = null) {
    const contenedor = document.getElementById('listaMovimientos');
    const movimientos = movimientosFiltrados || obtenerMovimientos();
    
    // Ordenar por fecha descendente (más reciente primero)
    const movimientosOrdenados = [...movimientos].sort((a, b) => 
        new Date(b.fecha) - new Date(a.fecha)
    );
    
    if (movimientosOrdenados.length === 0) {
        contenedor.innerHTML = `
            <div class="mensaje-vacio">
                <p>📭 No hay movimientos registrados</p>
            </div>
        `;
        return;
    }
    
    contenedor.innerHTML = movimientosOrdenados.map(mov => {
        const fecha = new Date(mov.fecha);
        const fechaFormateada = fecha.toLocaleDateString('es-AR');
        const horaFormateada = fecha.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
        
        return `
            <div class="movimiento-item ${mov.tipo}">
                <div class="movimiento-icon">
                    ${mov.tipo === 'venta' ? '🛒' : '📦'}
                </div>
                <div class="movimiento-info">
                    <h4>${mov.productoNombre}</h4>
                    <p class="movimiento-detalle">
                        ${mov.tipo === 'venta' ? 'Venta' : 'Ingreso'} de 
                        <strong>${mov.cantidad}</strong> unidades
                    </p>
                    <p class="movimiento-stock">
                        Stock: ${mov.stockAnterior} → ${mov.stockNuevo}
                    </p>
                </div>
                <div class="movimiento-fecha">
                    <span class="fecha">${fechaFormateada}</span>
                    <span class="hora">${horaFormateada}</span>
                </div>
            </div>
        `;
    }).join('');
}

function verDetalleProducto(productoId) {
    const producto = productosActuales.find(p => p.id === productoId);
    if (!producto) return;
    
    const movimientos = obtenerMovimientos();
    const movimientosProducto = movimientos.filter(m => m.productoId === productoId);
    
    if (movimientosProducto.length === 0) {
        alert(`No hay movimientos registrados para ${producto.titulo}`);
        return;
    }
    
    renderizarHistorial(movimientosProducto);
    
    // Scroll al historial
    document.querySelector('.historial-container').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// ===============================================
// EVENT LISTENERS
// ===============================================

document.addEventListener('DOMContentLoaded', () => {
    // Renderizado inicial
    renderizarProductos(productosActuales);
    actualizarEstadisticas();
    renderizarHistorial();
    
    // Buscador en tiempo real
    const buscador = document.getElementById('buscador');
    buscador.addEventListener('input', () => {
        filtroActivo = 'todos';
        aplicarFiltros();
    });
    
    // Filtro de bajo stock
    const botonBajoStock = document.getElementById('botonFiltrarBajoStock');
    botonBajoStock.addEventListener('click', () => {
        filtroActivo = 'bajoStock';
        buscador.value = '';
        aplicarFiltros();
        
        // Feedback visual
        botonBajoStock.classList.add('active');
        setTimeout(() => botonBajoStock.classList.remove('active'), 200);
    });
    
    // Botón mostrar todos
    const botonMostrarTodos = document.getElementById('botonMostrarTodos');
    botonMostrarTodos.addEventListener('click', () => {
        filtroActivo = 'todos';
        buscador.value = '';
        aplicarFiltros();
    });
    
    // Ver todo el historial
    const botonVerTodo = document.getElementById('verTodoHistorial');
    botonVerTodo.addEventListener('click', () => {
        renderizarHistorial();
    });
    
    // Limpiar historial
    const botonLimpiar = document.getElementById('limpiarHistorial');
    botonLimpiar.addEventListener('click', () => {
        if (confirm('¿Estás seguro de que deseas eliminar todo el historial? Esta acción no se puede deshacer.')) {
            localStorage.removeItem('movimientos');
            renderizarHistorial();
            actualizarEstadisticas();
        }
    });
    
    // Actualizar datos si volvemos de otra página
    window.addEventListener('focus', () => {
        productosActuales = inicializarProductos();
        aplicarFiltros();
        actualizarEstadisticas();
        renderizarHistorial();
    });
});
