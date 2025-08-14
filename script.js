document.addEventListener('DOMContentLoaded', function() {
    const colorBox = document.getElementById('color-box');
    const changeBtn = document.getElementById('change-color-btn');
    
    function getRandomColor() {
        return '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    }
    
    function changeColor() {
        const randomColor = getRandomColor();
        colorBox.style.backgroundColor = randomColor;
        colorBox.textContent = `Color: ${randomColor}`;
    }
    
    changeBtn.addEventListener('click', changeColor);
    
    // Set initial color
    changeColor();
});