// ===============================================
// GESTIÓN DE DATOS
// ===============================================

function obtenerProductos() {
    const productosGuardados = localStorage.getItem('productos');
    return productosGuardados ? JSON.parse(productosGuardados) : productos;
}

function guardarProductos(productosArray) {
    localStorage.setItem('productos', JSON.stringify(productosArray));
}

function obtenerMovimientos() {
    const movimientos = localStorage.getItem('movimientos');
    return movimientos ? JSON.parse(movimientos) : [];
}

function guardarMovimientos(movimientos) {
    localStorage.setItem('movimientos', JSON.stringify(movimientos));
}

// ===============================================
// VARIABLES GLOBALES
// ===============================================

let productosActuales = obtenerProductos();
let productoSeleccionado = null;
let ultimasVentas = [];

// ===============================================
// CARGAR PRODUCTOS EN EL SELECT
// ===============================================

function cargarProductosEnSelect() {
    const select = document.getElementById('selectProductos');
    
    // Ordenar productos alfabéticamente
    const productosOrdenados = [...productosActuales].sort((a, b) => 
        a.titulo.localeCompare(b.titulo)
    );
    
    // Generar opciones
    productosOrdenados.forEach(producto => {
        const option = document.createElement('option');
        option.value = producto.id;
        option.textContent = `${producto.titulo} - Stock: ${producto.stock}`;
        
        // Deshabilitar si no hay stock
        if (producto.stock === 0) {
            option.disabled = true;
            option.textContent += ' (Sin stock)';
        }
        
        select.appendChild(option);
    });
}

// ===============================================
// PREVIEW DEL PRODUCTO SELECCIONADO
// ===============================================

function mostrarPreviewProducto(productoId) {
    const producto = productosActuales.find(p => p.id === parseInt(productoId));
    
    if (!producto) {
        ocultarPreview();
        return;
    }
    
    productoSeleccionado = producto;
    
    const preview = document.getElementById('productoPreview');
    const imagen = document.getElementById('previewImagen');
    const titulo = document.getElementById('previewTitulo');
    const ean = document.getElementById('previewEan');
    const stock = document.getElementById('previewStock');
    
    imagen.src = producto.imagen;
    imagen.alt = producto.titulo;
    titulo.textContent = producto.titulo;
    ean.textContent = producto.ean;
    stock.textContent = producto.stock;
    
    // Aplicar clase de advertencia si stock es bajo
    if (producto.stock <= producto.stockMinimo) {
        stock.classList.add('stock-bajo');
    } else {
        stock.classList.remove('stock-bajo');
    }
    
    preview.style.display = 'flex';
}

function ocultarPreview() {
    const preview = document.getElementById('productoPreview');
    preview.style.display = 'none';
    productoSeleccionado = null;
}

// ===============================================
// VALIDACIÓN Y REGISTRO DE VENTA
// ===============================================

function validarVenta(cantidad) {
    const errores = [];
    
    if (!productoSeleccionado) {
        errores.push('Debes seleccionar un producto');
    }
    
    if (!cantidad || cantidad <= 0) {
        errores.push('La cantidad debe ser mayor a 0');
    }
    
    if (productoSeleccionado && cantidad > productoSeleccionado.stock) {
        errores.push(`Stock insuficiente. Solo hay ${productoSeleccionado.stock} unidades disponibles`);
    }
    
    return errores;
}

function registrarVenta() {
    const inputCantidad = document.getElementById('inputCantidad');
    const cantidad = parseInt(inputCantidad.value);
    
    // Validar
    const errores = validarVenta(cantidad);
    
    if (errores.length > 0) {
        mostrarMensaje(errores.join('. '), 'error');
        return;
    }
    
    // Actualizar stock del producto
    const indiceProducto = productosActuales.findIndex(p => p.id === productoSeleccionado.id);
    productosActuales[indiceProducto].stock -= cantidad;
    
    // Guardar en localStorage
    guardarProductos(productosActuales);
    
    // Registrar movimiento
    const movimientos = obtenerMovimientos();
    const nuevoMovimiento = {
        id: Date.now(),
        tipo: 'venta',
        productoId: productoSeleccionado.id,
        productoNombre: productoSeleccionado.titulo,
        cantidad: cantidad,
        fecha: new Date().toISOString(),
        stockAnterior: productoSeleccionado.stock + cantidad,
        stockNuevo: productoSeleccionado.stock
    };
    
    movimientos.push(nuevoMovimiento);
    guardarMovimientos(movimientos);
    
    // Agregar a últimas ventas
    ultimasVentas.unshift({
        producto: productoSeleccionado.titulo,
        cantidad: cantidad,
        fecha: new Date(),
        stockRestante: productoSeleccionado.stock
    });
    
    // Limitar a las últimas 5 ventas
    if (ultimasVentas.length > 5) {
        ultimasVentas.pop();
    }
    
    // Actualizar interfaz
    mostrarMensaje(`✅ Venta registrada: ${cantidad} x ${productoSeleccionado.titulo}`, 'success');
    actualizarProductoEnSelect(productoSeleccionado.id);
    mostrarPreviewProducto(productoSeleccionado.id);
    renderizarUltimasVentas();
    
    // Limpiar cantidad
    inputCantidad.value = '1';
    
    // Verificar alerta de stock bajo
    if (productoSeleccionado.stock <= productoSeleccionado.stockMinimo) {
        setTimeout(() => {
            mostrarMensaje(`⚠️ Advertencia: ${productoSeleccionado.titulo} tiene stock bajo (${productoSeleccionado.stock} unidades)`, 'warning');
        }, 2000);
    }
}

// ===============================================
// ACTUALIZAR SELECT DESPUÉS DE UNA VENTA
// ===============================================

function actualizarProductoEnSelect(productoId) {
    const select = document.getElementById('selectProductos');
    const producto = productosActuales.find(p => p.id === productoId);
    
    if (!producto) return;
    
    // Encontrar la opción y actualizarla
    Array.from(select.options).forEach(option => {
        if (parseInt(option.value) === productoId) {
            option.textContent = `${producto.titulo} - Stock: ${producto.stock}`;
            
            if (producto.stock === 0) {
                option.disabled = true;
                option.textContent += ' (Sin stock)';
            }
        }
    });
}

// ===============================================
// MENSAJES DE FEEDBACK
// ===============================================

function mostrarMensaje(texto, tipo) {
    const mensajeDiv = document.getElementById('mensaje');
    mensajeDiv.textContent = texto;
    mensajeDiv.className = `mensaje ${tipo}`;
    mensajeDiv.style.display = 'block';
    
    // Ocultar después de 4 segundos
    setTimeout(() => {
        mensajeDiv.style.display = 'none';
    }, 4000);
}

// ===============================================
// RENDERIZAR ÚLTIMAS VENTAS
// ===============================================

function renderizarUltimasVentas() {
    const lista = document.getElementById('listaSimulacion');
    
    if (ultimasVentas.length === 0) {
        lista.innerHTML = '<li class="venta-vacia">No hay ventas registradas aún</li>';
        return;
    }
    
    lista.innerHTML = ultimasVentas.map(venta => {
        const hora = venta.fecha.toLocaleTimeString('es-AR', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        return `
            <li class="venta-item">
                <div class="venta-info">
                    <strong>${venta.producto}</strong>
                    <span class="venta-cantidad">Cantidad: ${venta.cantidad}</span>
                </div>
                <div class="venta-meta">
                    <span class="venta-hora">${hora}</span>
                    <span class="venta-stock">Stock restante: ${venta.stockRestante}</span>
                </div>
            </li>
        `;
    }).join('');
}

// ===============================================
// EVENT LISTENERS
// ===============================================

document.addEventListener('DOMContentLoaded', () => {
    // Cargar productos en el select
    cargarProductosEnSelect();
    
    // Renderizar ventas iniciales (vacío)
    renderizarUltimasVentas();
    
    // Evento: cambio en el select de productos
    const selectProductos = document.getElementById('selectProductos');
    selectProductos.addEventListener('change', (e) => {
        const productoId = e.target.value;
        
        if (productoId) {
            mostrarPreviewProducto(productoId);
        } else {
            ocultarPreview();
        }
    });
    
    // Evento: validar cantidad en tiempo real
    const inputCantidad = document.getElementById('inputCantidad');
    inputCantidad.addEventListener('input', (e) => {
        const cantidad = parseInt(e.target.value);
        
        if (productoSeleccionado && cantidad > productoSeleccionado.stock) {
            inputCantidad.classList.add('input-error');
        } else {
            inputCantidad.classList.remove('input-error');
        }
    });
    
    // Evento: registrar venta
    const botonRegistrar = document.getElementById('botonRegistrarVenta');
    botonRegistrar.addEventListener('click', registrarVenta);
    
    // Evento: Enter en el input de cantidad
    inputCantidad.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            registrarVenta();
        }
    });
    
    // Actualizar productos si volvemos de otra página
    window.addEventListener('focus', () => {
        productosActuales = obtenerProductos();
        
        // Recargar select
        const select = document.getElementById('selectProductos');
        const valorSeleccionado = select.value;
        select.innerHTML = '<option value="">Seleccionar producto...</option>';
        cargarProductosEnSelect();
        
        // Restaurar selección si todavía existe
        if (valorSeleccionado) {
            select.value = valorSeleccionado;
            mostrarPreviewProducto(valorSeleccionado);
        }
    });
});
