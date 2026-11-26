function configureNavigation(){
  const links=[...document.querySelectorAll('.sidebar a.nav')];
  const sections=new Map(links.map(link=>[link.getAttribute('href'),document.querySelector(link.getAttribute('href'))]));
  const activate=hash=>{links.forEach(link=>{const selected=link.getAttribute('href')===hash;link.classList.toggle('active',selected);link.setAttribute('aria-current',selected?'page':'false');});};
  links.forEach(link=>link.addEventListener('click',event=>{
    const hash=link.getAttribute('href'),target=sections.get(hash);
    if(!target)return;
    event.preventDefault();activate(hash);
    target.scrollIntoView({behavior:'smooth',block:'start'});
    history.replaceState(null,'',hash);
  }));
  if(sections.has(location.hash))activate(location.hash);
}

document.addEventListener('DOMContentLoaded',()=>{configureNavigation();});
