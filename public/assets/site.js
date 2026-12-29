(() => {
  const menuButton=document.querySelector('[data-menu-toggle]');
  const nav=document.querySelector('[data-nav]');
  if(menuButton&&nav){
    const close=()=>{menuButton.setAttribute('aria-expanded','false');nav.classList.remove('open')};
    menuButton.addEventListener('click',()=>{
      const next=menuButton.getAttribute('aria-expanded')!=='true';
      menuButton.setAttribute('aria-expanded',String(next));nav.classList.toggle('open',next);
    });
    nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',close));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuButton.getAttribute('aria-expanded')==='true'){close();menuButton.focus()}});
    window.matchMedia('(min-width:801px)').addEventListener('change',e=>{if(e.matches)close()});
  }
  const filters=[...document.querySelectorAll('[data-filter]')],items=[...document.querySelectorAll('[data-gallery-item]')];
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    const wanted=btn.dataset.filter;
    filters.forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));
    items.forEach(item=>item.hidden=wanted!=='All'&&item.dataset.category!==wanted);
  }));
  const modal=document.querySelector('[data-lightbox]');
  if(modal&&typeof modal.showModal==='function'){
    let previous=null;
    const picture=modal.querySelector('[data-lightbox-image]');
    const text=modal.querySelector('[data-lightbox-caption]');
    document.querySelectorAll('[data-gallery-open]').forEach(link=>link.addEventListener('click',e=>{
      e.preventDefault();const thumbnail=link.querySelector('img');if(!thumbnail)return;
      previous=link;picture.src=link.getAttribute('href');picture.alt=thumbnail.alt;
      text.textContent=link.closest('figure')?.querySelector('figcaption strong')?.textContent||thumbnail.alt;
      modal.showModal();
    }));
    modal.querySelector('[data-close]').addEventListener('click',()=>modal.close());
    modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
    modal.addEventListener('close',()=>{picture.removeAttribute('src');previous?.focus()});
  }
  const q=new URLSearchParams(location.search);
  for(const [param,selector] of [['programme','[data-registration-topic]'],['interest','[data-enquiry-topic]']]){
    const select=document.querySelector(selector);
    if(select&&q.has(param)&&[...select.options].some(x=>x.value===q.get(param)))select.value=q.get(param);
  }
  document.querySelectorAll('[data-disabled-form]').forEach(form=>form.addEventListener('submit',e=>e.preventDefault()));
  document.documentElement.classList.add('js-ready');
})();
