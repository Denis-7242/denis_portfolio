document.addEventListener('DOMContentLoaded',()=>{
  const menuBtn=document.getElementById('menuBtn');
  const nav=document.getElementById('nav');
  menuBtn.addEventListener('click',()=>{
    nav.style.display=nav.style.display==='flex'?'none':'flex';
    nav.style.flexDirection='column';nav.style.background='rgba(0,0,0,0.8)';nav.style.padding='1rem';
  });
  const roles=['Software Engineer','Full-stack Web Developer','Mobile App Developer (Flutter & Kotlin)','Cyber Security Enthusiast'];
  let i=0,j=0,forward=true;const el=document.getElementById('typed');
  function type(){if(!el)return;const word=roles[i];el.textContent=word.slice(0,j);
    if(forward){j++;if(j===word.length){forward=false;setTimeout(type,1000);return;}}else{j--;if(j===0){forward=true;i=(i+1)%roles.length;}}
    setTimeout(type,100);}
  type();
});