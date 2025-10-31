// Muestra la imagen en grande al hacer click (simple lightbox)
document.addEventListener('click', function(e){
  if(e.target.tagName === 'IMG' && e.target.closest('.gallery')){
    const src = e.target.src;
    const overlay = document.createElement('div');
    overlay.style = 'position:fixed;inset:0;background:rgba(0,0,0,0.8);display:flex;align-items:center;justify-content:center;z-index:9999';
    const img = document.createElement('img');
    img.src = src;
    img.style = 'max-width:90%;max-height:90%;box-shadow:0 4px 20px rgba(0,0,0,0.5);border-radius:6px';
    overlay.appendChild(img);
    overlay.addEventListener('click', ()=> overlay.remove());
    document.body.appendChild(overlay);
  }
});