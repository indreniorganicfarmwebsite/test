const PHONE='9779856027599';const wa=(msg)=>`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
const products=[
{name:'Microgreens mix',cat:'Microgreens & sprouts',desc:'A colourful young-greens mix for salads, sandwiches and nourishing bowls.',img:'assets/products/microgreens-mix.webp'},
{name:'Fresh sprouts',cat:'Microgreens & sprouts',desc:'Crisp young sprouts for bowls, sandwiches and salads.',img:'assets/products/sprouts.webp'},
{name:'Farm-fresh eggs',cat:'Farm eggs',desc:'Fresh eggs gathered at the farm. Ask us about today’s availability and tray prices.',img:'assets/products/farm-eggs.webp'},
{name:'Rosemary',cat:'Culinary herbs',desc:'Fragrant, needle-leaved rosemary sprigs for roasting and marinades.',img:'assets/products/rosemary.webp'},
{name:'Basil',cat:'Culinary herbs',desc:'Fresh, broad basil leaves for pesto, salads and everyday cooking.',img:'assets/products/basil.webp'},
{name:'Mint',cat:'Culinary herbs',desc:'Fresh mint leaves for drinks, salads and chutneys.',img:'assets/products/mint.webp'},
{name:'Oregano',cat:'Culinary herbs',desc:'Fresh oregano leaves for sauces, vegetables and seasoning.',img:'assets/products/oregano.webp'},
{name:'Thyme',cat:'Culinary herbs',desc:'Fine thyme sprigs with small aromatic leaves for soups and roasting.',img:'assets/products/thyme.webp'},
{name:'Red leaf lettuce',cat:'Lettuce & leafy greens',desc:'Ruffled red and green leaves that bring colour and crunch to salads.',img:'assets/products/red-leaf-lettuce.webp'},
{name:'Green leaf lettuce',cat:'Lettuce & leafy greens',desc:'Crisp, frilly green leaves for salads, wraps and everyday meals.',img:'assets/products/green-leaf-lettuce.webp'},
{name:'Rocket leaf (arugula)',cat:'Lettuce & leafy greens',desc:'Distinctively lobed rocket leaves with a peppery bite.',img:'assets/products/rocket-leaf.webp'},
{name:'Kale',cat:'Lettuce & leafy greens',desc:'Curly kale leaves for salads, sautés and smoothies.',img:'assets/products/kale.webp'}
];
const card=p=>`<article class="product"><img loading="lazy" src="${p.img}" alt="Fresh ${p.name} from Indreni Organic Farm"><div class="inside"><span class="tag">${p.cat}</span><h3>${p.name}</h3><p>${p.desc}</p><a class="text-link" target="_blank" rel="noopener" href="${wa('Namaste Indreni Organic Farm, I am interested in '+p.name+'. Please share current availability and price.')}">Enquire about this ↗</a></div></article>`;
const featured=document.querySelector('#featured');if(featured)featured.innerHTML=products.map(card).join('');
const all=document.querySelector('#all-products');if(all){const categories=['All',...new Set(products.map(p=>p.cat))];let active='All',query='';const draw=()=>{const shown=products.filter(p=>(active==='All'||p.cat===active)&&(p.name+' '+p.desc+' '+p.cat).toLowerCase().includes(query));all.innerHTML=shown.length?shown.map(card).join(''):'<p>No matching products. Try another search or contact us for the latest harvest.</p>'};const filters=document.querySelector('#filters');filters.innerHTML=categories.map(c=>`<button type="button" class="${c===active?'active':''}" data-cat="${c}">${c}</button>`).join('');filters.addEventListener('click',e=>{if(e.target.dataset.cat){active=e.target.dataset.cat;filters.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.cat===active));draw()}});document.querySelector('#product-search').addEventListener('input',e=>{query=e.target.value.toLowerCase();draw()});draw()}
const menu=document.querySelector('.menu'),nav=document.querySelector('.nav');if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}))}
document.querySelectorAll('[data-order]').forEach(a=>a.href=wa('Namaste, I would like to enquire about Indreni Organic Farm and Homestay. Please share details.'));
const topBtn=document.querySelector('.to-top');if(topBtn){window.addEventListener('scroll',()=>topBtn.classList.toggle('show',window.scrollY>450),{passive:true});topBtn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}))}
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
