document.addEventListener('DOMContentLoaded', () => {
    const catgHim = document.querySelector(".catgHim");
    const catgHer = document.querySelector(".catgHer");
    const himBtn = document.querySelector(".himBtn");
    const herBtn = document.querySelector(".herBtn");
    
    const productCard = document.querySelectorAll('.productCard')

    const bestSellerCatg = document.querySelectorAll('.bestSellerCatg')
    const catgCard = document.querySelectorAll('.catgCard')
    
    catgHim.addEventListener('click', () => {
        
        catgHim.classList.add('clickedCat');
        catgHer.classList.remove('clickedCat');
        herBtn.classList.add('hidden');
        himBtn.classList.remove('hidden');
    });

    catgHer.addEventListener('click', () => {

        
        catgHer.classList.add('clickedCat');
        catgHim.classList.remove('clickedCat');
        himBtn.classList.add('hidden');
        herBtn.classList.remove('hidden');
    });

    productCard.forEach(function(card) {
        card.addEventListener('click', function() {
            // Handle the click event here
            console.log('Product card clicked!');
            window.location.href = 'pages/product.html'; 
        });
    });
    
    bestSellerCatg.forEach(function(card) {
        card.addEventListener('click', function() {
            // Handle the click event here
            console.log('Product card clicked!');
            window.location.href = 'pages/productList.html'; 
        });
    });

    catgCard.forEach(function(card) {
        card.addEventListener('click', function() {
            // Handle the click event here
            console.log('Product card clicked!');
            window.location.href = 'pages/productList.html'; 
        });
    });

});
