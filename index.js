let menu = document.getElementById('list-option');
let list = document.getElementById('list');
menu.addEventListener('click', ()=>{
    list.style.display = 'block';
})
menu.addEventListener('dblclick', ()=>{
    list.style.display = 'none';
})