// Builds each .gallery from its data-files list (names separated by |).
// If an image isn't in /images yet, a dashed placeholder shows the file name to add.
document.querySelectorAll('.gallery').forEach(g=>{
  g.dataset.files.split('|').forEach(f=>{
    const img=new Image();
    img.loading='lazy';
    img.alt=f.replace(/\.\w+$/,'');
    img.src='images/'+encodeURIComponent(f);
    img.onerror=()=>{
      const d=document.createElement('div');
      d.className='ph';
      d.style.aspectRatio=g.classList.contains('logos')?'1':'3/2';
      d.textContent='Add images/'+f;
      img.replaceWith(d);
    };
    g.appendChild(img);
  });
});
