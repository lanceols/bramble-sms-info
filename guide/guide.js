const groups=[...document.querySelectorAll('details')];
const empty=document.querySelector('#empty'),note=document.querySelector('#note');
document.querySelector('input').addEventListener('input',e=>{
 const term=e.target.value.trim().toLowerCase();
 groups.forEach((g,i)=>{
  const hit=g.querySelector('summary').textContent.toLowerCase().includes(term);
  for(const a of g.querySelectorAll('article,aside')) a.hidden=!hit&&!a.textContent.toLowerCase().includes(term);
  g.hidden=!g.querySelector('article:not([hidden]),aside:not([hidden])');
  g.open=term?!g.hidden:i===0;
 });
 empty.hidden=groups.some(g=>!g.hidden);
});
let timer;
for(const b of document.querySelectorAll('article button')) b.onclick=async()=>{
 const text=b.querySelector('span').textContent;
 let ok=false;
 try{
  if(navigator.clipboard){await navigator.clipboard.writeText(text);ok=true}
  else{
   const t=document.createElement('textarea');
   t.value=text;t.style.position='fixed';t.style.top='0';t.readOnly=true;
   document.body.append(t);
   try{t.select();t.setSelectionRange(0,text.length);ok=document.execCommand('copy')}finally{t.remove();b.focus({preventScroll:true})}
  }
 }catch{}
 if(!ok){window.prompt('Copy this text to send to Bramble',text);return}
 note.textContent='Copied. Paste into Messages to send.';
 clearTimeout(timer);timer=setTimeout(()=>note.textContent='',2800)
};
