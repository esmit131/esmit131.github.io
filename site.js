document.querySelectorAll('a.zoom').forEach(a=>a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||!window.HTMLDialogElement)return;
  e.preventDefault();
  const d=document.createElement('dialog'),img=a.querySelector('img').cloneNode(),b=document.createElement('button');
  b.textContent='Close';d.className='viewer';d.append(b,img);document.body.append(d);
  d.addEventListener('click',ev=>{if(ev.target!==img)d.close()});
  d.addEventListener('close',()=>d.remove());d.showModal();
}));
const f=document.getElementById('demo');
if(f)f.addEventListener('submit',e=>{e.preventDefault();
  document.getElementById('status').textContent='Nothing was sent. This form is a placeholder, so please email jawamencad@gmail.com.';});
