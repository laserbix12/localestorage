document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Obtención de Elementos del DOM (Ajustados a los IDs del HTML) ---
    const form = document.getElementById('registro-form');
    
    // Inputs del formulario
    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    const edadInput = document.getElementById('edad');

    // Botones
    const guardarBtn = document.getElementById('guardar-btn');
    const verBtn = document.getElementById('ver-btn');
    const limpiarFormBtn = document.getElementById('limpiar-form-btn');
    const borrarDatosBtn = document.getElementById('borrar-datos-btn'); // El HTML tenía "Ver Datos" aquí, asumimos que es para Borrar.

    // Elementos del panel de visualización
    const displayNombre = document.getElementById('display-nombre');
    const displayEmail = document.getElementById('display-email');
    const displayEdad = document.getElementById('display-edad');
    const mensajeNoDatos = document.getElementById('mensaje-no-datos');
    
    const STORAGE_KEY = 'userDataRegistro'; // Clave para LocalStorage

    // --- Funciones de Utilidad ---

    // Función para mostrar/actualizar los datos en el panel inferior
    function mostrarDatosPanel() {
        const datos = localStorage.getItem(STORAGE_KEY);
        
        if (datos) {
            const usuario = JSON.parse(datos);
            displayNombre.textContent = usuario.nombre;
            displayEmail.textContent = usuario.email;
            displayEdad.textContent = usuario.edad;
            mensajeNoDatos.textContent = ''; // Limpia el mensaje si hay datos
        } else {
            displayNombre.textContent = '';
            displayEmail.textContent = '';
            displayEdad.textContent = '';
            mensajeNoDatos.textContent = 'No hay datos guardados.';
        }
    }
    
    // Función para limpiar solo los campos del formulario
    function limpiarFormulario() {
        form.reset();
        // Nota: Como el HTML no tiene spans de error definidos, no se limpian aquí.
    }


    // --- 2. Funcionalidad de Guardado (Manejador de submit) ---
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita el envío por defecto

        // Validaciones básicas (se asume que el HTML maneja 'required' y 'min')
        if (!nombreInput.value.trim() || !emailInput.value.trim() || !edadInput.value.trim()) {
             alert('Por favor, complete todos los campos.');
             return;
        }

        const userData = {
            nombre: nombreInput.value.trim(),
            email: emailInput.value.trim(),
            edad: edadInput.value.trim()
        };

        // Guarda los datos en el Local Storage
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));

        alert('¡Datos de usuario guardados!');
        
        // 1. Limpiar el formulario después de guardar
        limpiarFormulario(); 
        
        // 2. Mostrar los datos guardados en el panel inferior
        mostrarDatosPanel(); 
    });

    // --- 3. Ver Datos (Muestra en el panel inferior, sin cargar en inputs) ---
    verBtn.addEventListener('click', () => {
        mostrarDatosPanel();
        alert('Mostrando los datos guardados en el panel inferior.');
    });

    // --- 4. Limpiar Formulario ---
    limpiarFormBtn.addEventListener('click', limpiarFormulario);

    // --- 5. Borrar Datos (Elimina datos y actualiza el panel) ---
    borrarDatosBtn.addEventListener('click', () => {
        if (confirm('¿Estás seguro de que quieres borrar los datos guardados?')) {
            localStorage.removeItem(STORAGE_KEY);
            alert('Datos de usuario eliminados.');
            mostrarDatosPanel(); // Limpia la visualización del panel
            limpiarFormulario(); // Limpia los inputs por si tenían datos cargados
        }
    });

    // --- Inicialización ---
    // Muestra los datos guardados en el panel al cargar la página (si existen)
    mostrarDatosPanel();
});