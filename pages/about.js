document.addEventListener('DOMContentLoaded', () => {
    const catgHim = document.querySelector(".catgHim");
    const catgHer = document.querySelector(".catgHer");
    const embedElement = document.getElementById('pdfEmbed');

    catgHim.addEventListener('click', () => {
     
        catgHim.classList.add('clickedCat');
        catgHer.classList.remove('clickedCat');
        embedElement.setAttribute('src', '../static/files/Project-Synopsis.pdf');
    
    });

    catgHer.addEventListener('click', () => {

      
        catgHer.classList.add('clickedCat');
        catgHim.classList.remove('clickedCat');
        embedElement.setAttribute('src', '../static/files/Project-Report.pdf');
     
    });

});
