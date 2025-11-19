document.addEventListener('DOMContentLoaded', () => {
    const productCard = document.querySelectorAll('.productCard')

    productCard.forEach(function(card) {
        card.addEventListener('click', function() {
            // Handle the click event here
            console.log('Product card clicked!');
            window.location.href = 'product.html'; 
        });
    });
     
});