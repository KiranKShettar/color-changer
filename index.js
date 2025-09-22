redBtn = document.getElementById('redBtn');
greenBtn = document.getElementById('greenBtn');
blueBtn = document.getElementById('blueBtn');
randomBtn = document.getElementById('randomBtn');


redBtn.addEventListener('click',function(){
    document.body.style.backgroundColor="red"
});

greenBtn.addEventListener('click',function(){
    document.body.style.backgroundColor="green"
});

blueBtn.addEventListener('click',function(){
    document.body.style.backgroundColor="blue"
});

function randomColor(){
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

randomBtn.addEventListener('click',function(){
    document.body.style.backgroundColor=randomColor();
});