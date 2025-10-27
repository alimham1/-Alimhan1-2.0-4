const parent = document.querySelector('.parent_block');
const child = document.querySelector('.child_block');

let leftPos = 0;
let direction = 1; 

function moveBlock() {
  const max = parent.clientWidth - child.offsetWidth;
 
  leftPos += direction * 2;
 
  if (leftPos >= max || leftPos <= 0) {
    direction *= -1;
  }
 
  child.style.left = `${leftPos}px`;

  requestAnimationFrame(moveBlock);
}

moveBlock();
