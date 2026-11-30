// Builds each .gallery from its data-files list (names separated by |).
// If an image isn't in /images yet, a dashed placeholder shows the file name to add.
// Clicking an image opens it full size in a viewer (arrow keys / Esc work too).
const dlg=document.createElement('dialog');
dlg.className='lightbox';
dlg.setAttribute('aria-label','Image viewer');
dlg.innerHTML='<button class="lb-close" aria-label="Close">&times;</button><button class="lb-prev" aria-label="Previous image">&#8249;</button><img alt=""><button class="lb-next" aria-label="Next image">&#8250;</button>';
document.body.appendChild(dlg);
const big=dlg.querySelector('img');
let list=[],idx=0;
function show(i){
  idx=(i+list.length)%list.length;
  big.src=list[idx].src;
  big.alt=list[idx].alt;
  const many=list.length>1;
  dlg.querySelector('.lb-prev').hidden=!many;
  dlg.querySelector('.lb-next').hidden=!many;
}
function openViewer(g,img){
  list=[...g.querySelectorAll('img')];
  show(list.indexOf(img));
  dlg.showModal();
}
dlg.querySelector('.lb-close').onclick=()=>dlg.close();
dlg.querySelector('.lb-prev').onclick=e=>{e.stopPropagation();show(idx-1)};
dlg.querySelector('.lb-next').onclick=e=>{e.stopPropagation();show(idx+1)};
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target===big)dlg.close()});
dlg.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft')show(idx-1);
  if(e.key==='ArrowRight')show(idx+1);
});
dlg.addEventListener('close',()=>{big.removeAttribute('src')});

document.querySelectorAll('.gallery').forEach(g=>{
  g.dataset.files.split('|').forEach(f=>{
    const img=new Image();
    img.loading='lazy';
    img.alt=f.replace(/\.\w+$/,'');
    img.src='images/'+encodeURIComponent(f);
    img.tabIndex=0;
    img.setAttribute('role','button');
    img.title='Click to enlarge';
    img.addEventListener('click',()=>openViewer(g,img));
    img.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();openViewer(g,img)}
    });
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

// Sends forms to Formspree without leaving the page, then shows the thank-you message.
document.querySelectorAll('form[data-ajax]').forEach(form=>{
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const btn=form.querySelector('button');
    const status=form.nextElementSibling;
    const error=form.parentNode.querySelector('.form-error');
    error.hidden=true;
    btn.disabled=true;
    try{
      const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
      if(!r.ok)throw new Error(r.status);
      form.hidden=true;
      status.hidden=false;
      status.tabIndex=-1;
      status.focus();
    }catch(err){
      error.hidden=false;
      btn.disabled=false;
    }
  });
});
