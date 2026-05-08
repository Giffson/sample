let div = document.querySelector('.box');
let isDragging = false;
let offsetX, offsetY;

const mouseDown = (e) => {
    isDragging = true;
    offsetX = e.clientX - div.offsetLeft;
    offsetY = e.clientY - div.offsetTop;
    console.log('note is clicked')

}

const mouseUp = () => {
    isDragging = false;
    console.log('dragging stopped')
}

const mouseMove = (e) => {
    if (isDragging) {
        div.style.left = e.clientX - offsetX + 'px'
        div.style.top = e.clientY - offsetY + 'px'
    }
}


div.addEventListener('mousedown', mouseDown);
document.addEventListener('mouseup', mouseUp);
document.addEventListener('mousemove', mouseMove);