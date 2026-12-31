(function(){
  // Linha real O Pescador (etiquetas enviadas em 18/10/2026). Indicação por espécie/ambiente ainda a confirmar.
  // Catálogo (mesma lista e numeração da tabela de códigos de barras, 05/12/2026).
  // Código = 6092180799 + categoria (2) + produto (2). Massas usam as fotos montadas; o resto usa imagem provisória.
  const BASE='6092180799';
  const ESS=['Camarão','Alho','Bacon','Banana','Banana e mel','Jenipapo','Goiaba','Panetone','Jaca','4 leite','Jaca e mel','Chocolate','Chocotone','Maracujá','Milho'];
  // [código, slug, nome da categoria, modelo do título ({n} = produto), produtos]
  const CAT=[
    ['01','racoes-furadinha','Rações furadinha','Ração furadinha {n}',['Milho','Quatro leite','Maracujá','Beijinho','Bacon','Jaca','Alho','Banana e mel','Manga','Camarão','Panetone','Goiaba','Vermelha']],
    ['02','racoes-oleosas','Rações furadinha oleosas','Ração furadinha oleosa {n}',['Bacon','Alho','Camarão']],
    ['03','massas','Massa para pesca','Massa {n}',[['Panetone','panetone'],['Banana e Mel','banana-e-mel'],['4 Leites','4-leites'],['Chocotone','chocotone'],['Jaca','jaca'],['Jacatone','jacatone'],['Maracujá','maracuja'],['Maracujá e Mel','maracuja-e-mel'],['Jaca e Mel','jaca-e-mel']]],
    ['04','desidratadas','Desidratadas','{n} desidratada',['Pele de frango','Tripa de frango','Sambiquira de frango','Pele de frango vermelha','Tripa de frango vermelha','Sambiquira de frango vermelha']],
    ['05','nozes','Nozes','{n}',['Nozes pote 100g']],
    ['06','azedos','Azedos','Azedo de {n}',['Milho','Coco']],
    ['07','essencia-100ml','Essência 100ml','Essência {n} 100ml',ESS],
    ['08','essencia-200ml','Essência 200ml','Essência {n} 200ml',ESS],
    ['09','moidas-aquamil','Rações moídas Aquamil','Ração moída Aquamil {n}',['P 22% de proteína','P 28% de proteína','P 32% de proteína Pró']],
    ['10','moidas-guabitec','Rações moídas Guabitec','Ração moída Guabitec {n}',['P 25% de proteína','P 28% de proteína','P 32% de proteína','P 36% de proteína','P 40% de proteína','P 45% de proteína','P 55% de proteína']],
    ['11','sevas','Sevas','{n}',['Leite de bezerro','Farelo de arroz','Farelo de soja','Ração de coelho','Ração de coelho com melaço de cana','Quirera de milho fina','Quirera de milho grossa']],
    ['12','racoes','Rações','{n}',['Ração Aquamil furadinha']]
  ];
  const slug=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/%/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const P=[];
  CAT.forEach(([cc,cs,cn,tpl,items])=>items.forEach((it,i)=>{
    const massa=Array.isArray(it),name=massa?it[0]:it;
    P.push({id:massa?it[1]:cs+'-'+slug(name),name,title:tpl.replace('{n}',name),cat:cs,catName:cn,code:BASE+cc+String(i+1).padStart(2,'0'),photo:massa});
  }));
  // títulos que não seguem o modelo da categoria
  const TIT={'desidratadas-pele-de-frango-vermelha':'Pele de frango desidratada vermelha','desidratadas-tripa-de-frango-vermelha':'Tripa de frango desidratada vermelha','desidratadas-sambiquira-de-frango-vermelha':'Sambiquira de frango desidratada vermelha','nozes-nozes-pote-100g':'Nozes para pesca','racoes-racao-aquamil-furadinha':'Ração furadinha Aquamil P 22% de proteína'};
  P.forEach(p=>{if(TIT[p.id])p.title=TIT[p.id];});
  const MASSAS=P.filter(p=>p.cat==='massas');
  const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
  // Imagem provisória (tapume) até chegarem as fotos reais
  const tapume=p=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 600"><rect x="6" y="6" width="458" height="588" rx="28" fill="#F3E7D3" stroke="#A5844F" stroke-width="3" stroke-dasharray="14 10"/><g fill="none" stroke="#A5844F" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity=".55"><path d="M165 190 h140 l18 40 v170 a20 20 0 0 1 -20 20 h-136 a20 20 0 0 1 -20 -20 v-170 z"/><path d="M175 190 v-22 h120 v22"/><path d="M200 300 c20-28 50-28 70 0 c-20 28-50 28-70 0 z M270 300 l22-16 v32 z"/></g><text x="235" y="480" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="28" font-weight="700" fill="#6B5432">FOTO EM BREVE</text><text x="235" y="520" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="22" fill="#8A7350">${esc(p.catName)}</text></svg>`);
  // Fotos já prontas dos produtos que não são massa (o resto segue com tapume).
  // Padrão (05/12/2026): foto sem fundo, WebP transparente 940x1200 (proporção 47:60).
  const FOTO={'racoes-furadinha-quatro-leite':'assets/img/racao-furadinha-4-leites.webp','racoes-furadinha-milho':'assets/img/racao-furadinha-milho.webp','racoes-furadinha-maracuja':'assets/img/racao-furadinha-maracuja.webp','racoes-furadinha-bacon':'assets/img/racao-furadinha-bacon.webp','racoes-furadinha-beijinho':'assets/img/racao-furadinha-beijinho.webp','racoes-furadinha-jaca':'assets/img/racao-furadinha-jaca.webp','racoes-furadinha-banana-e-mel':'assets/img/racao-furadinha-banana-e-mel.webp','racoes-furadinha-goiaba':'assets/img/racao-furadinha-goiaba.webp','racoes-furadinha-manga':'assets/img/racao-furadinha-manga.webp','racoes-furadinha-camarao':'assets/img/racao-furadinha-camarao.webp','racoes-furadinha-alho':'assets/img/racao-furadinha-alho.webp','racoes-furadinha-panetone':'assets/img/racao-furadinha-panetone.webp','racoes-furadinha-vermelha':'assets/img/racao-furadinha-vermelha.webp','racoes-oleosas-bacon':'assets/img/racao-furadinha-oleosa-bacon.webp','racoes-oleosas-alho':'assets/img/racao-furadinha-oleosa-alho.webp','racoes-oleosas-camarao':'assets/img/racao-furadinha-oleosa-camarao.webp','desidratadas-pele-de-frango':'assets/img/desidratada-pele-de-frango.webp','desidratadas-pele-de-frango-vermelha':'assets/img/desidratada-pele-de-frango-vermelha.webp','desidratadas-tripa-de-frango':'assets/img/desidratada-tripa-de-frango.webp','desidratadas-tripa-de-frango-vermelha':'assets/img/desidratada-tripa-de-frango-vermelha.webp','desidratadas-sambiquira-de-frango':'assets/img/desidratada-sambiquira-de-frango.webp','desidratadas-sambiquira-de-frango-vermelha':'assets/img/desidratada-sambiquira-de-frango-vermelha.webp','nozes-nozes-pote-100g':'assets/img/nozes-pote-100g.webp','moidas-guabitec-p-25-de-proteina':'assets/img/racao-moida-guabitec-p25.webp','moidas-guabitec-p-28-de-proteina':'assets/img/racao-moida-guabitec-p28.webp','moidas-guabitec-p-32-de-proteina':'assets/img/racao-moida-guabitec-p32.webp','moidas-guabitec-p-36-de-proteina':'assets/img/racao-moida-guabitec-p36.webp','moidas-guabitec-p-40-de-proteina':'assets/img/racao-moida-guabitec-p40.webp','moidas-guabitec-p-45-de-proteina':'assets/img/racao-moida-guabitec-p45.webp','moidas-guabitec-p-55-de-proteina':'assets/img/racao-moida-guabitec-p55.webp','moidas-aquamil-p-22-de-proteina':'assets/img/racao-aquamil-moida-p22.webp','moidas-aquamil-p-28-de-proteina':'assets/img/racao-aquamil-moida-p28.webp','moidas-aquamil-p-32-de-proteina-pro':'assets/img/racao-aquamil-moida-p32-pro.webp','racoes-racao-aquamil-furadinha':'assets/img/racao-aquamil-furadinha-p22.webp'};
  const img=p=>p.photo
    ?`<img class="pimg" src="assets/img/${p.id}.webp" alt="Massa para pesca O Pescador sabor ${esc(p.name)}, pacotes de 500 g e 1 kg" loading="lazy">`
    :FOTO[p.id]
    ?`<img class="pimg" src="${FOTO[p.id]}" alt="${esc(p.title)} O Pescador, ${p.cat==='desidratadas'||p.cat==='nozes'?'pote':p.cat.startsWith('moidas-')||p.cat==='racoes'?'pacote':'frasco'} com etiqueta" loading="lazy">`
    :`<img class="pimg" src="${tapume(p)}" alt="${esc(p.title)}: imagem provisória, foto em breve" loading="lazy" style="filter:none;transform:none;rotate:none">`;
  const card=p=>`<a class="pcard" href="#produto-${p.id}">${img(p)}<div class="meta"><small>${p.photo?'O Pescador · 500 g e 1 kg · validade 12 meses':'O Pescador'}</small><h3>${esc(p.title)}</h3><small>${esc(p.catName)}</small><span class="arrow"><svg><use href="#arr"/></svg></span></div></a>`;
  // destaques da home (massas com foto)
  document.querySelectorAll('img[data-bag]').forEach(el=>{const p=['maracuja','chocotone','banana-e-mel','panetone','4-leites','jaca'].map(id=>P.find(x=>x.id===id))[+el.dataset.bag];el.src='assets/img/'+p.id+'.webp';el.alt='Massa O Pescador sabor '+p.name;});

  const FAM=[['','Todos'],...CAT.map(c=>[c[1],c[2]])];
  const state={fam:'',current:'chocotone'};
  const match=p=>!state.fam||p.cat===state.fam;
  const groupHead=c=>`<h3 style="grid-column:1/-1;margin:18px 0 -8px;font-size:22px;border-bottom:1px solid var(--line);padding-bottom:8px">${esc(c[2])}</h3>`;
  function renderGrids(){
    document.querySelectorAll('[data-products]').forEach(g=>{
      const m=g.dataset.products;let list;
      if(m==='related'){const cur=P.find(p=>p.id===state.current)||P[0];list=P.filter(p=>p.cat===cur.cat&&p.id!==cur.id);if(list.length<3)list=list.concat(MASSAS.filter(p=>p.id!==cur.id&&!list.includes(p)));list=list.slice(0,3);}
      else if(m==='home'){list=(state.fam?P.filter(match):MASSAS).slice(0,6);}
      else{
        list=P.filter(match);
        document.getElementById('count').textContent=list.length+' de '+P.length+' produtos';
        if(!state.fam){g.innerHTML=CAT.map(c=>groupHead(c)+P.filter(p=>p.cat===c[1]).map(card).join('')).join('');return;}
      }
      g.innerHTML=list.map(card).join('');
    });
  }
  function renderPills(){
    document.querySelectorAll('[data-pills]').forEach(box=>{
      box.innerHTML=FAM.map(([v,l])=>`<button type="button" class="pill-f" data-v="${v}" aria-pressed="${state.fam===v}"><svg><use href="#fish"/></svg>${esc(l)}</button>`).join('');
    });
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('.pill-f');if(b){state.fam=b.dataset.v;renderPills();renderGrids();}
  });

  // Curva de transição também nas páginas internas
  const curve=document.querySelector('.hero .curve').outerHTML;
  document.querySelectorAll('[data-curve]').forEach(h=>h.insertAdjacentHTML('beforeend',curve));

  document.querySelectorAll('[data-quotes]').forEach(q=>{q.innerHTML=['Pescador esportivo','Pesqueiro parceiro','Loja revendedora'].map(t=>`<div class="quote"><span class="q">“</span><p>Espaço reservado para depoimento real, publicado com autorização do autor.</p><div class="who"><span class="avatar"></span><div><b>[Nome]</b><span>${t} · [cidade/UF]</span></div></div></div>`).join('')});

  const CH=[['WhatsApp comercial','(19) 99255-4061',''],['Instagram','@pescadorloja',''],['E-mail','contato@[dominio].com.br','a enviar']];
  document.querySelectorAll('[data-channels]').forEach(c=>{c.innerHTML=CH.map(([k,v,t])=>`<div class="channel"><div><small>${k}</small><b>${v}</b></div>${t?`<span class="tbd">${t}</span>`:''}</div>`).join('')});

  const UF='AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
  document.querySelectorAll('[data-uf]').forEach(s=>s.insertAdjacentHTML('beforeend',UF.map(u=>`<option>${u}</option>`).join('')));

  document.querySelectorAll('[data-form]').forEach(f=>f.addEventListener('submit',e=>{
    e.preventDefault();f.querySelector('.form-msg').textContent='Protótipo: dados validados, envio não conectado.';
  }));

  function renderProduct(id){
    const p=P.find(x=>x.id===id)||P[0];state.current=p.id;
    const TBD='[a confirmar com o fabricante] <span class="tbd">a confirmar</span>';
    document.getElementById('pdCrumb').textContent=p.title;
    document.getElementById('pdName').textContent=p.title;
    document.getElementById('pdRelTitle').textContent=p.photo?'Outras massas':'Mais em '+p.catName;
    const rows=p.photo?[
      ['Categoria',esc(p.catName)],['Apresentação','Pacotes de 500 g e 1 kg'],['Sabor',esc(p.name)],
      ['Ingredientes','Ração de peixe, farinhas especiais, essências, corante, atrativos'],
      ['Validade','12 meses a partir da data de fabricação'],
      ['Armazenamento','Manter em local seco e arejado, ao abrigo da luz solar direta'],
      ['Espécies e ambientes',TBD]
    ]:p.cat==='desidratadas'&&FOTO[p.id]?[
      ['Categoria',esc(p.catName)],['Produto',esc(p.title)],['Apresentação','Pote de 250 ml com 140 g'],
      ['Ingredientes',esc(p.name.replace(' vermelha',''))+' desidratada'+(p.name.includes('vermelha')?' e corante':'')],
      ['Indicação','Peixes carnívoros'],['Validade','1 ano'],['Armazenamento','Conservar em local fresco e arejado']
    ]:p.cat==='moidas-guabitec'?[
      ['Categoria',esc(p.catName)],['Produto',esc(p.title)],['Apresentação','Pacote de 1 kg'],
      ['Ingredientes','Ração de peixe moída ('+esc(p.name.match(/\d+%/)[0])+' de proteína bruta), farinhas especiais, minerais e conservantes'],
      ['Validade','12 meses'],['Armazenamento','Manter em local seco e arejado, ao abrigo da luz solar direta']
    ]:p.cat==='moidas-aquamil'||p.id==='racoes-racao-aquamil-furadinha'?[
      ['Categoria',esc(p.catName)],['Produto',esc(p.title)],['Apresentação','Pacote de 1 kg'],
      ['Ingredientes','Ração de peixe '+(p.cat==='racoes'?'extrusada furadinha':p.name.includes('Pró')?'moída linha Pró':'moída')+' ('+esc(p.title.match(/\d+%/)[0])+' de proteína bruta), farinhas especiais, minerais e conservantes'],
      ['Validade','12 meses'],['Armazenamento','Manter em local seco e arejado, ao abrigo da luz solar direta']
    ]:p.id==='nozes-nozes-pote-100g'?[
      ['Categoria',esc(p.catName)],['Produto','Nozes para pesca'],['Apresentação','Pote com 100 g'],
      ['Ingredientes','Nozes'],['Indicação','Peixes carnívoros'],['Validade','1 ano'],['Armazenamento','Conservar em local fresco e arejado']
    ]:['racoes-furadinha-quatro-leite','racoes-furadinha-milho','racoes-furadinha-maracuja','racoes-furadinha-bacon','racoes-furadinha-beijinho','racoes-furadinha-jaca','racoes-furadinha-banana-e-mel','racoes-furadinha-goiaba','racoes-furadinha-manga','racoes-furadinha-camarao','racoes-furadinha-alho','racoes-furadinha-panetone','racoes-furadinha-vermelha','racoes-oleosas-bacon','racoes-oleosas-alho','racoes-oleosas-camarao'].includes(p.id)?[
      ['Categoria',esc(p.catName)],['Produto',esc(p.name)],['Apresentação','Frasco PET com 140 g'],
      ['Ingredientes','Ração de peixe, farinhas especiais, essências, corante, atrativos'],
      ['Validade','1 ano'],['Armazenamento','Conservar em local fresco e arejado']
    ]:[
      ['Categoria',esc(p.catName)],['Produto',esc(p.name)],['Apresentação',TBD],['Validade',TBD]
    ];
    rows.push(['Código do produto',`<span style="font-family:Consolas,monospace">${p.code}</span>`],['Fabricante','Pescador Massas e Essências · CNPJ 60.921.807/0001-99'],['Atenção','Impróprio para consumo humano']);
    document.getElementById('pdSpecs').innerHTML=rows.map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join('');
    document.getElementById('pdPrep').style.display=p.photo?'':'none';
    if(p.photo){
      document.getElementById('pdLine').textContent='Massa para pesca · pacotes de 500 g e 1 kg · validade 12 meses';
      document.getElementById('pdDesc').textContent='Massa O Pescador sabor '+p.name+', feita com ração de peixe, farinhas especiais, essências e atrativos. [Descrição de uso e diferenciais a escrever com o fabricante.]';
      document.getElementById('pdMain').innerHTML=img(p)+'<span class="note-ph">Foto montada a partir da etiqueta real</span>';
      document.getElementById('pdChips').innerHTML=['500 g','1 kg','Validade 12 meses'].map(s=>`<span class="chip">${esc(s)}</span>`).join('');
    }else{
      document.getElementById('pdLine').textContent=p.catName;
      document.getElementById('pdDesc').textContent=p.title+', da linha O Pescador. [Descrição, apresentação e indicação de uso a escrever com o fabricante.]';
      document.getElementById('pdMain').innerHTML=img(p)+`<span class="note-ph">${FOTO[p.id]?'Foto ilustrativa com a etiqueta real':'Imagem provisória · foto em breve'}</span>`;
      document.getElementById('pdChips').innerHTML=[p.catName].map(s=>`<span class="chip">${esc(s)}</span>`).join('');
    }
    document.getElementById('pdWa').href='https://wa.me/5519992554061?text='+encodeURIComponent('Olá! Quero saber mais sobre o produto '+p.title+' (O Pescador).');
  }

  const nav=document.getElementById('mainNav'),mb=document.getElementById('menuBtn');
  mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
  function route(){
    const h=(location.hash||'#inicio').slice(1);let view=h;
    if(h.startsWith('produto-')){view='produto';renderProduct(h.slice(8));}
    if(!document.querySelector(`[data-view="${view}"]`))view='inicio';
    document.querySelectorAll('[data-view]').forEach(s=>s.classList.toggle('on',s.dataset.view===view));
    const key=view==='produto'?'produtos':view;
    nav.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    nav.classList.remove('open');mb.setAttribute('aria-expanded','false');
    renderGrids();window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',route);
  renderPills();route();
})();
