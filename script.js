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

function configureLaunch(){
  const button=document.getElementById('launchBtn');
  const reset=document.getElementById('resetBtn');
  const output=document.getElementById('launchMsg');
  const count=document.getElementById('missionCount');
  const list=document.querySelector('.mission-list');
  const initialCount=count.innerHTML;
  let timer=null;
  let seconds=10;
  let addedMission=null;
  const resetState=()=>{if(timer!==null){clearInterval(timer);timer=null;}seconds=10;count.innerHTML=initialCount;button.disabled=false;button.textContent='INICIAR NOVA MISSIÓ ↗';output.textContent='';reset.hidden=true;if(addedMission){addedMission.remove();addedMission=null;}};
  button.addEventListener('click',()=>{
    if(timer!==null||button.disabled)return;
    button.disabled=true;reset.hidden=false;seconds=10;
    button.textContent='LLANÇAMENT EN CURS';output.textContent='Compte arrere: '+seconds+' segons';
    timer=setInterval(()=>{
      seconds--;
      if(seconds>0){output.textContent='Compte arrere: '+seconds+' segons';return;}
      clearInterval(timer);timer=null;count.innerHTML='04 <span>↗</span>';
      button.textContent='MISSIÓ LLANÇADA ✓';
      output.textContent='✓ Missió DEMO-04 llançada correctament!';
      addedMission=document.createElement('div');addedMission.className='mission';
      addedMission.innerHTML='<span class="mission-icon">🚀</span><div><strong>DEMO-04</strong><small>Llançament de classe</small></div><span class="status good">ACTIVA</span>';
      list.appendChild(addedMission);
    },1000);
  });
  reset.addEventListener('click',resetState);
}

document.addEventListener('DOMContentLoaded',()=>{configureNavigation();configureLaunch();});
