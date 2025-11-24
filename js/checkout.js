// Este archivo maneja la lógica del proceso de pago.

document.addEventListener('DOMContentLoaded', function() {
    const checkoutForm = document.getElementById('checkout-form');
    const totalAmount = document.getElementById('total-amount');
    const paymentButton = document.getElementById('payment-button');

    // Simulación de carga del total desde el carrito
    const cartTotal = 100; // Este valor debería ser dinámico
    totalAmount.textContent = `S/ ${cartTotal.toFixed(2)}`;

    // Manejo del envío del formulario de pago
    checkoutForm.addEventListener('submit', function(event) {
        event.preventDefault();
        processPayment();
    });

    function processPayment() {
        // Aquí se puede agregar la lógica para procesar el pago
        alert('Procesando el pago...');
        
        // Simulación de éxito en el pago
        setTimeout(() => {
            alert('Pago realizado con éxito!');
            // Redirigir a la página de confirmación o a la tienda
            window.location.href = 'index.html';
        }, 2000);
    }
});