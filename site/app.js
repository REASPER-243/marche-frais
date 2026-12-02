const KEYS = { cart: 'mf-cart', stock: 'mf-stock', added: 'mf-added', orders: 'mf-orders', customer: 'mf-customer', checkout: 'mf-checkout', drivers: 'mf-daily-drivers', commune: 'mf-commune' };
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const memoryStorage = new Map();
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { try { return JSON.parse(memoryStorage.get(key)) ?? fallback; } catch { return fallback; } } };
const write = (key, value) => { const data=JSON.stringify(value); try { localStorage.setItem(key,data); } catch { memoryStorage.set(key,data); } };
const money = amount => `${new Intl.NumberFormat('fr-FR').format(Math.round(amount || 0))} FC`;
const safe = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const shortCategory = category => ({'Fruits et légumes':'FRUITS & LÉGUMES','Poissons et produits de la mer':'POISSONS & MER','Viandes et volailles':'VIANDES & VOLAILLES','Céréales et produits agricoles':'CÉRÉALES & RÉCOLTES','Produits frais et congelés':'FRAIS & CONGELÉS','Autres produits alimentaires':'AUTRES PRODUITS'}[category] || category.toUpperCase());
let selectedCommune = read(KEYS.commune, '');
let demoVendors = [];
let products = [];
let cart = read(KEYS.cart, {}), stockOverrides = read(KEYS.stock, {}), orders = read(KEYS.orders, []), customer = read(KEYS.customer, null);
let checkoutDraft = read(KEYS.checkout, {name:customer?.name||'',phone:customer?.phone||'',address:'',distance:5,courier:'moto',payment:'M-Pesa (simulation)',note:''});
let driverRegistrations = read(KEYS.drivers, []);
let activeCategory = 'Tous', currentOrder = null, toastTimer, kinshasaMap = null, mapMarkers = [];
const COURIERS = [
  {id:'moto', name:'Moto Express', driver:'Livreur démo 01', vehicle:'Moto de livraison', icon:'🛵', base:1200, perKm:650, extraStop:500, suitability:'Petites commandes'},
  {id:'tricycle', name:'Frais Express', driver:'Livreur démo 02', vehicle:'Tricycle isotherme', icon:'🛺', base:2200, perKm:850, extraStop:700, suitability:'Produits frais'},
  {id:'cold', name:'Chaîne froide', driver:'Livreur démo 03', vehicle:'Camionnette frigorifique', icon:'🚚', base:4500, perKm:1200, extraStop:1000, suitability:'Frais et congelés'}
];
const DEMO_DELIVERY_MS = 150000;
const MAP_PLACES = [
  {id:'zando',type:'market',name:'Grand Marché de Kinshasa (Zando)',commune:'Gombe / Kinshasa',lat:-4.31029,lng:15.31252,address:'Centre-ville, secteur du Grand Marché.',precision:'Repère de marché OpenStreetMap.',source:'https://mapcarta.com/W467008508',sourceLabel:'Repère OSM',demoProducts:['Poisson capitaine','Farine de manioc','Poulet fermier'],vendors:['Poissons du Fleuve (démo)','Saveurs du Congo (démo)']},
  {id:'zigida',type:'market',name:'Marché Somba Zigida',commune:'Commune de Kinshasa',lat:-4.32778,lng:15.31715,address:'Avenues Dima et Plateau, secteur Pende / Boyoma.',precision:'Repère de marché OpenStreetMap.',source:'https://mapcarta.com/fr/W129297270',sourceLabel:'Repère OSM',demoProducts:['Tomates','Piments','Pommes de terre'],vendors:['Étal de Zigida (démo)','Produits frais Dima (démo)']},
  {id:'gambela',type:'market',name:'Marché Gambela',commune:'Kasa-Vubu',lat:-4.33583,lng:15.31028,address:'Avenue Gambela, commune de Kasa-Vubu.',precision:'Coordonnée publique du marché.',source:'https://fr.wikipedia.org/wiki/March%C3%A9_Gambela',sourceLabel:'Fiche du marché',demoProducts:['Bananes plantain','Haricots rouges','Poisson salé'],vendors:['Chez Maman Grâce (démo)','Étals Gambela (démo)']},
  {id:'liberte',type:'market',name:'Marché de la Liberté',commune:'Masina, Quartier 1',lat:-4.39250,lng:15.38389,address:'Commune de Masina, quartier 1.',precision:'Coordonnée publique du marché.',source:'https://fr.wikipedia.org/wiki/March%C3%A9_de_la_Libert%C3%A9',sourceLabel:'Fiche du marché',demoProducts:['Riz de Kongo','Avocats mûrs','Poulet fermier'],vendors:['Coopérative Tshangu (démo)','Étals Liberté (démo)']},
  {id:'matete',type:'market',name:'Marché de Matete',commune:'Matete',lat:-4.39226,lng:15.34724,address:'Marché municipal de Matete.',precision:'Emprise du marché provenant d’OpenStreetMap.',source:'https://cd.geoview.info/marche_de_matete%2C20466709519w',sourceLabel:'Fiche OSM',demoProducts:['Avocats mûrs','Tomates fraîches','Haricots rouges'],vendors:['Chez Maman Grâce (démo)','Ferme Matete (démo)']},
  {id:'delvaux',type:'market',name:'Marché de Delvaux',commune:'Ngaliema, Binza-Delvaux',lat:-4.38047,lng:15.26020,address:'Secteur Binza-Delvaux, le long de la Route de Matadi.',precision:'Coordonnée publiée pour la zone du marché.',source:'https://ijssass.com/index.php/ijssass/article/download/193/299/721',sourceLabel:'Étude de localisation',demoProducts:['Légumes de saison','Poisson salé','Farine de manioc'],vendors:['Étals Delvaux (démo)','Marché Ouest (démo)']},
  {id:'ngolu',type:'cold',name:'Chambre Froide NGOLU',commune:'Kinshasa, quartier Pende',lat:-4.32745,lng:15.31755,address:'Av. Dima n°100, Q/Pende. Référence publiée : marché Zigida.',precision:'Épingle indicative près de Zigida; adresse publique à confirmer sur place.',source:'https://www.chambrefroidengolu.com/contact',sourceLabel:'Adresse publiée par NGOLU',demoProducts:['Poissons surgelés','Viandes et volailles','Produits frais'],vendors:['Service froid NGOLU']},
  {id:'elikya',type:'cold',name:'Chambre Froide Elikya P',commune:'Limete, quartier Industriel',lat:-4.35949,lng:15.34218,address:'2e Rue Limete / Industriel, n°276 petit boulevard.',precision:'Point placé au repère du quartier industriel; pas au bâtiment exact.',source:'https://lintervieweur.cd/2023/11/14/rdc-la-chambre-froide-elikya-p-innove-dans-le-secteur-des-surgeles-en-vivres-frais-et-vivres-secs-a-kinshasa/',sourceLabel:'Adresse signalée',demoProducts:['Poulet','Poisson','Riz et huile'],vendors:['Chambre froide Elikya P']},
  {id:'glalaemma',type:'cold',name:'Chambre froide Glalaemma',commune:'Ngaliema, Delvaux',lat:-4.38065,lng:15.26000,address:'Marché Delvaux, avenue Kasa-Vubu n°5 (adresse publiée).',precision:'Repère indicatif du marché Delvaux; vérifier l’adresse avant déplacement.',source:'https://www.kinparisservices.com/menus',sourceLabel:'Adresse publiée',demoProducts:['Produits surgelés','Poissons','Viandes'],vendors:['Chambre froide Glalaemma']},
  {id:'mdb',type:'cold',name:'MDB Service',commune:'Limete, quartier Industriel',lat:-4.35920,lng:15.34270,address:'15e Rue, quartier Industriel, Limete (adresse de secteur).',precision:'Point de quartier, numéro de parcelle non retrouvé.',source:'https://wise.cd/kinshasa-la-chambre-froide-mdb-service-surclasse-la-concurrence-en-proposant-a-la-population-les-meilleurs-qualites-et-les-meilleurs-prix',sourceLabel:'Adresse signalée',demoProducts:['Vivres frais','Produits surgelés'],vendors:['MDB Service']},
  {id:'solution',type:'cold',name:'Chambre Froide La Solution',commune:'N’djili, Quartier 6',lat:-4.39430,lng:15.41050,address:'Quartier 6, commune de N’djili (adresse de quartier).',precision:'Repère approximatif au centre du quartier, pas au bâtiment exact.',source:'https://dpvisit.app/supermarches/chambre-froide-la-solution-ndjili/',sourceLabel:'Fiche de quartier',demoProducts:['Produits frais et surgelés'],vendors:['Chambre Froide La Solution']},
  {id:'dimercia',type:'cold',name:'Dimercia Services Holding',commune:'Limete, zone industrielle',lat:-4.35980,lng:15.34170,address:'Site principal déclaré en zone industrielle de Limete.',precision:'Zone générale, l’entreprise ne publie pas de parcelle précise sur la page consultée.',source:'https://www.dimerciaservicesholding.com/detail_services.php?k=Mzk%3D',sourceLabel:'Site de l’entreprise',demoProducts:['Solutions de chambre froide','Transport frigorifique'],vendors:['Prestataire de chaîne du froid']},
  {id:'vendor-matete',type:'demo',name:'Chez Maman Grâce · VENDEUSE DÉMO',commune:'Matete',lat:-4.39245,lng:15.34755,address:'Étal fictif placé au repère du marché de Matete.',precision:'Vendeur et produits entièrement fictifs, position approximative.',demoProducts:['Bananes plantain','Tomates fraîches','Haricots rouges','Farine de manioc'],vendors:['Chez Maman Grâce (démo)']},
  {id:'vendor-ngaliema',type:'demo',name:'Ferme Ngaliema · VENDEUR DÉMO',commune:'Ngaliema',lat:-4.3260,lng:15.2455,address:'Repère fictif de la commune de Ngaliema.',precision:'Vendeur, adresse et produits inventés pour la démonstration.',demoProducts:['Tomates fraîches','Avocats mûrs'],vendors:['Ferme Ngaliema (démo)']},
  {id:'vendor-zando',type:'demo',name:'Poissons du Fleuve · VENDEUR DÉMO',commune:'Gombe, près du Grand Marché',lat:-4.3110,lng:15.3130,address:'Étal fictif au repère du Grand Marché.',precision:'Vendeur et produits fictifs; position indicative.',demoProducts:['Poisson capitaine'],vendors:['Poissons du Fleuve (démo)']},
  {id:'vendor-limete',type:'demo',name:'Élevage Mama Nono · VENDEUSE DÉMO',commune:'Limete',lat:-4.3555,lng:15.3330,address:'Repère fictif dans la commune de Limete.',precision:'Vendeur, adresse et produits inventés pour la démonstration.',demoProducts:['Poulet fermier'],vendors:['Élevage Mama Nono (démo)']},
  {id:'vendor-kingabwa',type:'demo',name:'Coopérative Kongo · VENDEUR DÉMO',commune:'Kingabwa',lat:-4.3370,lng:15.3550,address:'Repère fictif dans le secteur de Kingabwa.',precision:'Vendeur, adresse et produits inventés pour la démonstration.',demoProducts:['Riz de Kongo','Haricots rouges'],vendors:['Coopérative Kongo (démo)']},
  {id:'vendor-bandal',type:'demo',name:'Saveurs du Congo · VENDEUR DÉMO',commune:'Bandalungwa',lat:-4.3400,lng:15.2780,address:'Repère fictif dans la commune de Bandalungwa.',precision:'Vendeur, adresse et produits inventés pour la démonstration.',demoProducts:['Miel de forêt'],vendors:['Saveurs du Congo (démo)']}
];
const availableProducts = () => products.map(p => ({...p, stock: Number(stockOverrides[p.id] ?? p.stock)}));
function loadCommuneCatalog(commune) {
  selectedCommune = MF_CATALOG.communes.includes(commune) ? commune : '';
  const catalog = selectedCommune ? MF_CATALOG.forCommune(selectedCommune) : {vendors:[],offers:[]};
  demoVendors = catalog.vendors;
  const addedHere = read(KEYS.added, []).filter(product => product.location === selectedCommune);
  products = [...catalog.offers, ...addedHere];
  const validIds = new Set(products.map(product => product.id));
  cart = Object.fromEntries(Object.entries(cart).filter(([id]) => validIds.has(id)));
  write(KEYS.cart, cart);
  write(KEYS.commune, selectedCommune);
}
function applyCommune(commune) {
  if (!MF_CATALOG.communes.includes(commune)) return showToast('Choisis une commune de Kinshasa dans la liste.');
  if (selectedCommune && selectedCommune !== commune && unitsInCart() > 0) {
    $('#commune-select').value = selectedCommune;
    return showToast('Vide ton panier avant de changer de commune.');
  }
  loadCommuneCatalog(commune);
  activeCategory = 'Tous';
  $('#search-input').value = '';
  $$('.category-chip').forEach(chip => chip.classList.toggle('active', chip.dataset.category === 'Tous'));
  renderAll();
  $('#marche').scrollIntoView({behavior:'smooth',block:'start'});
  showToast(`Marché de ${commune} sélectionné : 30 vendeurs démo et 180 offres.`);
}
function renderCommuneDirectory() {
  $('#commune-market-wrap').hidden = !selectedCommune;
  $('#commune-prompt').hidden = Boolean(selectedCommune);
  $('#commune-select').value = selectedCommune;
  if (!selectedCommune) return;
  $('#market-title').innerHTML = `Le marché de ${safe(selectedCommune)}<span class="heading-dot">.</span>`;
  $('#commune-offer-summary').textContent = `30 vendeurs fictifs · 180 offres · 6 catégories · prix en FC`;
  $('#vendor-directory-title').textContent = `Les 30 vendeurs de ${selectedCommune}`;
  $('#vendor-directory-subtitle').textContent = 'Boutiques, étals et chambres froides fictifs, créés pour la démonstration.';
  $('#commune-vendors').innerHTML = demoVendors.map(vendor => `<article class="vendor-directory-card"><span>${safe(vendor.emoji)}</span><div><strong>${safe(vendor.name)}</strong><small>${safe(vendor.kind)} · ${safe(vendor.address)}</small></div><b>Démo</b></article>`).join('');
}
const productById = id => availableProducts().find(p => p.id === id);
const unitsInCart = () => Object.values(cart).reduce((sum, qty) => sum + Number(qty || 0), 0);
const cartEntries = () => Object.entries(cart).map(([id, qty]) => ({product:productById(id), qty:Number(qty)})).filter(row => row.product && row.qty > 0);
const cartGroups = () => { const groups = new Map(); cartEntries().forEach(row => { const key=row.product.seller; if(!groups.has(key)) groups.set(key,[]); groups.get(key).push(row); }); return groups; };
const registeredCouriers = () => driverRegistrations.map(profile=>{const base=COURIERS.find(courier=>courier.id===profile.vehicleType)||COURIERS[0];return {...base,id:profile.id,name:profile.name,driver:`Livreur journalier · ${profile.zone}`,zone:profile.zone};});
const availableCouriers = () => [...COURIERS,...registeredCouriers()];
const courierById = id => availableCouriers().find(courier=>courier.id===id) || COURIERS[0];
const validDistance = value => Math.max(1,Math.min(40,Math.round(Number(value)||1)));
const deliveryQuote = (courierId,distance,stops) => { const c=courierById(courierId), km=validDistance(distance), extra=Math.max(0,Number(stops||1)-1); return c.base+c.perKm*km+c.extraStop*extra; };
function saveCheckoutDraft() {
  if($('#checkout-name')) checkoutDraft={name:$('#checkout-name').value.trim(),phone:$('#checkout-phone').value.trim(),address:$('#delivery-address').value.trim(),distance:validDistance($('#delivery-distance').value),courier:$('#delivery-courier').value||checkoutDraft.courier,payment:$('#payment-method').value,note:$('#order-note').value.trim(),mode:$('input[name="delivery-mode"]:checked')?.value||'delivery'};
  write(KEYS.checkout,checkoutDraft);
}
function showToast(message) { const el=$('#toast'); el.textContent=message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),2800); }
function setView(name) {
  $$('.view').forEach(view => { const active=view.id===`view-${name}`; view.classList.toggle('active',active); view.hidden=!active; });
  $$('.nav-link').forEach(link=>link.classList.toggle('active',link.dataset.viewLink===name));
  if(name==='customer') renderCustomer(); if(name==='seller') renderSeller(); if(name==='admin') renderAdmin(); if(name==='couriers') renderCouriers(); if(name==='drivers') renderDrivers();
  window.scrollTo({top:0,behavior:'smooth'});
}
function getFilteredProducts() {
  const query=$('#search-input').value.trim().toLocaleLowerCase('fr');
  let list=availableProducts().filter(p=>(activeCategory==='Tous'||p.category===activeCategory) && (!query||`${p.name} ${p.seller} ${p.location} ${p.category}`.toLocaleLowerCase('fr').includes(query)));
  const sort=$('#sort-select').value; if(sort==='price-asc') list.sort((a,b)=>a.price-b.price); if(sort==='price-desc') list.sort((a,b)=>b.price-a.price);
  return list;
}
function renderProducts() {
  const grid=$('#product-grid'), template=$('#product-card-template'), list=getFilteredProducts(); grid.replaceChildren();
  if (!selectedCommune) return;
  list.forEach(p=>{
    const card=template.content.firstElementChild.cloneNode(true), img=$('.product-image',card), placeholder=$('.image-placeholder',card), offers=availableProducts().filter(o=>o.name===p.name).length;
    img.alt=p.imageAlt||p.name; img.onerror=()=>{img.hidden=true; placeholder.classList.remove('has-image'); placeholder.textContent=p.emoji;}; img.onload=()=>{placeholder.classList.add('has-image');};
    if(p.image) img.src=p.image; else {img.hidden=true; placeholder.textContent=p.emoji;}
    const badge=$('.product-badge',card); badge.textContent=p.badge||''; badge.hidden=!p.badge;
    $('.product-category',card).textContent=shortCategory(p.category); $('.product-name',card).textContent=p.name; $('.seller-name',card).textContent=p.seller; $('.seller-location',card).textContent=`· ${p.location}`;
    $('.product-price',card).innerHTML=`${money(p.price)} <small>/ ${safe(p.unit)}</small>`;
    const photoCredit=$('.photo-credit',card);
    photoCredit.href=p.imagePage||'#'; photoCredit.textContent=`Photo : ${p.imageCredit||'illustration'}`; photoCredit.hidden=!p.imageCredit;
    const priceReference=$('.price-reference',card);
    if(p.priceSourceDetail){priceReference.innerHTML=`Repère public : ${money(p.benchmarkPrice)} · <a href="${safe(p.priceSourceDetail.url)}" target="_blank" rel="noreferrer">${safe(p.priceSourceDetail.label)}</a>`;}
    else {priceReference.textContent='Prix indicatif de démonstration';}
    $('.product-stock',card).textContent=p.stock>0?`${p.stock} ${p.unit==='pièce'?'disponibles':'en stock'}`:'Rupture de stock';
    const compare=$('.compare-button',card); compare.hidden=offers<2; compare.addEventListener('click',()=>openComparison(p.name));
    const add=$('.add-button',card); add.disabled=p.stock<1; add.setAttribute('aria-label',`Ajouter ${p.name} au panier`); add.addEventListener('click',()=>addToCart(p.id));
    grid.append(card);
  });
  $('#empty-products').classList.toggle('hidden',list.length>0); $('#all-count').textContent=availableProducts().length;
  $$('[data-category-count]').forEach(count=>count.textContent=availableProducts().filter(product=>product.category===count.dataset.categoryCount).length);
  $('#market-feedback').textContent=$('#search-input').value.trim()?`${list.length} résultat${list.length===1?'':'s'} pour « ${$('#search-input').value.trim()} »`:'';
}
function addToCart(id) { if(!selectedCommune) return showToast('Choisis d’abord une commune pour remplir ton panier.'); const product=productById(id); if(!product||product.stock<1) return showToast('Ce produit n’est plus disponible.'); const next=(cart[id]||0)+1; if(next>product.stock) return showToast('La quantité disponible est atteinte.'); cart[id]=next; write(KEYS.cart,cart); renderCart(); openCart(); showToast(`${product.name} ajouté au panier. Le panier est ouvert.`); }
function changeQuantity(id,delta) { const p=productById(id); if(!p)return; const next=(cart[id]||0)+delta; if(next<=0) delete cart[id]; else if(next<=p.stock) cart[id]=next; else showToast('La quantité disponible est atteinte.'); write(KEYS.cart,cart); renderCart(); }
function initCheckout() {
  $('#delivery-courier').innerHTML=availableCouriers().map(c=>`<option value="${safe(c.id)}">${safe(c.icon)} ${safe(c.name)} · ${safe(c.vehicle)}</option>`).join('');
  $('#checkout-name').value=checkoutDraft.name||''; $('#checkout-phone').value=checkoutDraft.phone||''; $('#delivery-address').value=checkoutDraft.address||'';
  $('#delivery-distance').value=validDistance(checkoutDraft.distance); $('#delivery-courier').value=courierById(checkoutDraft.courier).id;
  $('#payment-method').value=[...$('#payment-method').options].some(o=>o.value===checkoutDraft.payment)?checkoutDraft.payment:'M-Pesa (simulation)'; $('#order-note').value=checkoutDraft.note||'';
  $$('input[name="delivery-mode"]').forEach(input=>input.checked=input.value===(checkoutDraft.mode||'delivery'));
  ['#checkout-name','#checkout-phone','#delivery-address','#delivery-distance','#delivery-courier','#payment-method','#order-note'].forEach(selector=>$(selector).addEventListener('input',()=>{saveCheckoutDraft();renderCart();}));
  ['#delivery-courier','#payment-method'].forEach(selector=>$(selector).addEventListener('change',()=>{saveCheckoutDraft();renderCart();}));
  $('#payment-method').addEventListener('change',()=>{$('#payment-note').textContent=$('#payment-method').value==='Paiement sur place'?'Paiement à remettre au livreur ou au vendeur au retrait. Cette démo ne collecte aucun argent.':'Simulation seulement : aucun compte Mobile Money n’est contacté et aucun débit n’est effectué.';});
  $('#payment-method').addEventListener('change',()=>{$('#checkout-button').textContent=$('#payment-method').value==='Paiement sur place'?'Confirmer · paiement sur place':'Payer en démo et commander';});
  $('#delivery-distance').addEventListener('change',()=>{$('#delivery-distance').value=validDistance($('#delivery-distance').value);saveCheckoutDraft();renderCart();});
  $('#payment-method').dispatchEvent(new Event('change'));
}
function renderCart() {
  const count=unitsInCart();
  $('#cart-count').textContent=count; $('#cart-fab-count').textContent=count;
  $('#cart-commune-note').textContent=selectedCommune?`Ton panier est réservé aux boutiques de ${selectedCommune}.`:'Choisis une commune avant d’ajouter des articles.';
  $('#cart-commune-note').classList.toggle('has-commune',Boolean(selectedCommune));
  const lines=$('#cart-lines'), groups=cartGroups(); lines.replaceChildren();
  $('#cart-empty').classList.toggle('hidden',unitsInCart()>0); $('#checkout-options').classList.toggle('hidden',unitsInCart()===0);
  groups.forEach((rows,seller)=>{
    const section=document.createElement('section'); section.className='cart-vendor-group';
    section.innerHTML=`<div class="cart-vendor-heading"><strong>${safe(seller)}</strong><span>${rows.length} produit${rows.length===1?'':'s'}</span></div>`;
    rows.forEach(({product:p,qty})=>{ const row=document.createElement('div'); row.className='cart-line'; const image=p.image?`<img src="${safe(p.image)}" alt="" onerror="this.remove()">`:''; row.innerHTML=`<div class="cart-line-image"><span>${safe(p.emoji)}</span>${image}</div><div class="cart-line-main"><strong>${safe(p.name)}</strong><small>${money(p.price)} / ${safe(p.unit)}</small><div class="quantity-control"><button type="button" data-minus="${safe(p.id)}" aria-label="Retirer une unité">−</button><span>${qty}</span><button type="button" data-plus="${safe(p.id)}" aria-label="Ajouter une unité">+</button></div></div><div class="cart-line-price">${money(p.price*qty)}</div>`; section.append(row); });
    lines.append(section);
  });
  $$('[data-minus]',lines).forEach(button=>button.addEventListener('click',()=>changeQuantity(button.dataset.minus,-1)));
  $$('[data-plus]',lines).forEach(button=>button.addEventListener('click',()=>changeQuantity(button.dataset.plus,1)));
  const subtotal=cartEntries().reduce((sum,{product,qty})=>sum+product.price*qty,0), deliveryMode=$('input[name="delivery-mode"]:checked')?.value||'delivery';
  const delivery=unitsInCart()===0||deliveryMode==='pickup'?0:deliveryQuote($('#delivery-courier').value||checkoutDraft.courier,$('#delivery-distance').value||checkoutDraft.distance,groups.size);
  $('#cart-subtotal').textContent=money(subtotal); $('#cart-delivery').textContent=money(delivery); $('#cart-total').textContent=money(subtotal+delivery); $('#checkout-button').disabled=unitsInCart()===0;
  const pickup=deliveryMode==='pickup'; $('#address-field').classList.toggle('hidden',pickup); $('#delivery-fields').classList.toggle('hidden',pickup);
  if($('#distance-note')) $('#distance-note').textContent=`Tarif démo : frais de base + tarif/km × ${validDistance($('#delivery-distance').value||checkoutDraft.distance)} km${groups.size>1?` + arrêts de ${groups.size} boutiques`:''}. Durée de livraison démo : 2 min 30, quelle que soit la distance.`;
}
function openCart() {
  if(!selectedCommune){closeCart();$('#commune-picker').scrollIntoView({behavior:'smooth',block:'center'});$('#commune-select').focus({preventScroll:true});return showToast('Choisis ta commune pour commencer ton marché.');}
  $('#drawer-backdrop').hidden=false; $('#cart-drawer').classList.add('open'); $('#cart-drawer').setAttribute('aria-hidden','false'); document.body.classList.add('locked');
}
function closeCart() { $('#cart-drawer').classList.remove('open'); $('#cart-drawer').setAttribute('aria-hidden','true'); $('#drawer-backdrop').hidden=true; document.body.classList.remove('locked'); }
function openComparison(name) {
  const offers=availableProducts().filter(p=>p.name===name).sort((a,b)=>a.price-b.price); $('#compare-title').textContent=name;
  $('#compare-content').innerHTML=offers.map(p=>`<article class="compare-offer"><div class="compare-offer-image"><span>${safe(p.emoji)}</span>${p.image?`<img src="${safe(p.image)}" alt="" onerror="this.remove()">`:''}</div><div class="compare-offer-main"><strong>${safe(p.seller)}</strong><small>${safe(p.location)} · ${p.stock} disponible${p.stock===1?'':'s'}</small></div><div class="compare-offer-price">${money(p.price)}<small>par ${safe(p.unit)}</small></div><button class="compare-add" type="button" data-compare-add="${safe(p.id)}">Ajouter</button></article>`).join('');
  $$('[data-compare-add]').forEach(button=>button.addEventListener('click',()=>{addToCart(button.dataset.compareAdd); $('#compare-modal').close(); openCart();})); $('#compare-modal').showModal();
}
function buildOrder() {
  const entries=cartEntries(); if(!entries.length) return null;
  for(const {product,qty} of entries) if(qty>product.stock) return showToast(`Stock insuffisant pour ${product.name}.`),null;
  saveCheckoutDraft();
  const deliveryMode=$('input[name="delivery-mode"]:checked')?.value||'delivery', address=checkoutDraft.address;
  if(!checkoutDraft.name) { $('#checkout-name').focus(); return showToast('Saisis le nom du destinataire.'); }
  if(checkoutDraft.phone.replace(/\D/g,'').length<8) { $('#checkout-phone').focus(); return showToast('Saisis un numéro de téléphone de démonstration valide.'); }
  if(deliveryMode==='delivery'&&!address) { $('#delivery-address').focus(); return showToast('Ajoute une adresse ou choisis le retrait.'); }
  const groups=cartGroups(), suborders=[]; let suborderNumber=0;
  groups.forEach((rows,seller)=>{ const subtotal=rows.reduce((sum,row)=>sum+row.product.price*row.qty,0), commission=Math.round(subtotal*.05); suborders.push({id:`S${++suborderNumber}`,seller,location:rows[0].product.location,items:rows.map(({product,qty})=>({id:product.id,name:product.name,qty,unit:product.unit,price:product.price,emoji:product.emoji})),subtotal,commission,payout:subtotal-commission,status:'À préparer'}); });
  const subtotal=suborders.reduce((sum,sub)=>sum+sub.subtotal,0), courier=deliveryMode==='delivery'?courierById($('#delivery-courier').value||checkoutDraft.courier):null, distanceKm=deliveryMode==='delivery'?validDistance($('#delivery-distance').value||checkoutDraft.distance):0;
  const delivery=deliveryMode==='delivery'?deliveryQuote(courier.id,distanceKm,suborders.length):0, payment=$('#payment-method').value;
  const onlinePayment=payment!=='Paiement sur place';
  const demoDelivery=deliveryMode==='delivery'?{startedAt:Date.now(),durationMs:DEMO_DELIVERY_MS,phaseIndex:1,nearNotified:false}:null;
  const order={id:`MF-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`,date:new Date().toISOString(),commune:selectedCommune,status:deliveryMode==='delivery'?'Préparation en cours · démo':onlinePayment?'Paiement démo accepté · commande reçue':'Commande reçue · paiement sur place',method:deliveryMode==='delivery'?'Livraison à domicile':'Retrait chez les vendeurs',deliveryMode,address:deliveryMode==='delivery'?address:'Retrait auprès de chaque boutique',customer:checkoutDraft.name,phone:checkoutDraft.phone,payment,paymentStatus:onlinePayment?`Paiement ${payment.replace(' (simulation)','')} simulé et accepté pour ${money(subtotal+delivery)} · aucun débit réel`:'Paiement à régler au livreur ou au vendeur au retrait',note:checkoutDraft.note,subtotal,delivery,total:subtotal+delivery,commission:suborders.reduce((sum,sub)=>sum+sub.commission,0),suborders,trackingStep:1,courier:courier?{id:courier.id,name:courier.name,driver:courier.driver,vehicle:courier.vehicle,distanceKm,fee:delivery}:null,demoDelivery};
  entries.forEach(({product,qty})=>{stockOverrides[product.id]=Math.max(0,product.stock-qty);}); write(KEYS.stock,stockOverrides); orders.unshift(order); write(KEYS.orders,orders); cart={}; write(KEYS.cart,cart); currentOrder=order; renderAll(); closeCart(); showReceipt(order); return order;
}
function showReceipt(order) {
  $('#receipt-title').textContent=order.payment==='Paiement sur place'?'Commande confirmée !':'Paiement démo accepté !';
  $('#receipt-modal .modal-description').textContent=order.payment==='Paiement sur place'?'La commande générale est créée. Le règlement sera simulé au moment du retrait ou de la livraison.':'Le paiement de démonstration est indiqué comme accepté. Aucun compte n’a été contacté et aucun argent n’a été débité.';
  const mask=order.phone?`•••• ${safe(order.phone.replace(/\D/g,'').slice(-4))}`:'';
  const route=order.courier?`${safe(order.courier.name)} · ${safe(order.courier.driver)} · ${safe(order.courier.vehicle)} · ${order.courier.distanceKm} km · ${money(order.courier.fee)}`:'Retrait séparé auprès des boutiques';
  const eta=order.demoDelivery?`<div class="delivery-live" data-demo-eta="${safe(order.id)}"><strong data-demo-status></strong><span data-demo-countdown></span>${deliveryRouteMarkup(order)}<p data-demo-reminder hidden></p></div>`:'';
  $('#receipt-content').innerHTML=`<div class="receipt-order-id">Commande générale ${safe(order.id)} · ${safe(order.commune||'Kinshasa')} · ${safe(order.method)}</div><div class="receipt-customer"><strong>${safe(order.customer)}</strong>${mask?` · ${mask}`:''}<br><small>${safe(order.address)}</small>${order.courier?`<br><small class="receipt-driver">🚚 Livreur : ${route}</small>`:''}</div>${eta}${order.suborders.map(sub=>`<div class="receipt-seller"><div class="receipt-seller-top"><strong>${safe(sub.seller)}</strong><strong>${money(sub.subtotal)}</strong></div><small>${sub.items.map(item=>`${item.qty} × ${safe(item.name)}`).join(' · ')}<br>Commission vendeur (5 %) : ${money(sub.commission)} · Revenu démo : ${money(sub.payout)}</small></div>`).join('')}<div class="receipt-totals"><div class="price-line"><span>Sous-total produits</span><strong>${money(order.subtotal)}</strong></div><div class="price-line"><span>Transport (estimation démo)</span><strong>${money(order.delivery)}</strong></div><div class="price-line total-line"><span>Total commande</span><strong>${money(order.total)}</strong></div><div class="price-line"><span>Paiement</span><strong>${safe(order.payment)}</strong></div><p class="payment-note">${safe(order.paymentStatus)}.</p>${order.note?`<p class="receipt-note"><b>Note vendeur :</b> ${safe(order.note)}</p>`:''}</div>`;
  updateDemoEtaElements(); $('#receipt-modal').showModal();
}
function demoPhaseFor(order,now=Date.now()) {
  const elapsed=Math.max(0,now-Number(order.demoDelivery?.startedAt||now));
  if(elapsed<30000)return {index:1,trackingStep:1,status:'Préparation en cours · démo'};
  if(elapsed<60000)return {index:2,trackingStep:2,status:'Colis prêt · livreur attribué · démo'};
  if(elapsed<120000)return {index:3,trackingStep:3,status:'En route · démo'};
  if(elapsed<DEMO_DELIVERY_MS)return {index:4,trackingStep:3,status:'Livreur proche de l’adresse · démo'};
  return {index:5,trackingStep:4,status:'Livrée · démo'};
}
function formatDemoTime(milliseconds) {
  const total=Math.ceil(Math.max(0,milliseconds)/1000),minutes=Math.floor(total/60),seconds=String(total%60).padStart(2,'0');
  return minutes?`${minutes} min ${seconds} s`:`${total} s`;
}
function demoRouteProgress(order,now=Date.now()) {
  const elapsed=Math.max(0,now-Number(order.demoDelivery?.startedAt||now));
  if(elapsed<30000)return 6+(elapsed/30000)*17;
  if(elapsed<60000)return 23+((elapsed-30000)/30000)*19;
  if(elapsed<120000)return 42+((elapsed-60000)/60000)*42;
  if(elapsed<DEMO_DELIVERY_MS)return 84+((elapsed-120000)/(DEMO_DELIVERY_MS-120000))*10;
  return 94;
}
function deliveryRouteMarkup(order) {
  const commune=safe(order.commune||'Kinshasa');
  return `<div class="delivery-route" aria-label="Parcours de livraison de ${commune} à l’adresse du client"><div class="route-track" data-route-progress style="--route-progress:6%"><span class="route-fill"></span><span class="route-stop route-origin">🧺</span><span class="route-stop route-destination">⌂</span><b class="route-vehicle" aria-hidden="true">🛵</b></div><div class="route-captions"><span><strong>Marché de ${commune}</strong><small>Préparation des vendeurs</small></span><span><strong>Ton adresse</strong><small>Arrivée estimée en 2 min 30</small></span></div></div>`;
}
function updateDemoEtaElements(now=Date.now()) {
  $$('[data-demo-eta]').forEach(element=>{
    const order=orders.find(item=>item.id===element.dataset.demoEta); if(!order?.demoDelivery)return;
    const remaining=Math.max(0,Number(order.demoDelivery.startedAt)+Number(order.demoDelivery.durationMs||DEMO_DELIVERY_MS)-now);
    const phase=demoPhaseFor(order,now),status=$('[data-demo-status]',element),countdown=$('[data-demo-countdown]',element),reminder=$('[data-demo-reminder]',element);
    if(status)status.textContent=order.status||phase.status;
    if(countdown)countdown.textContent=remaining>0?`Livraison estimée dans ${formatDemoTime(remaining)}`:'Colis livré';
    $('[data-route-progress]',element)?.style.setProperty('--route-progress',`${Math.round(demoRouteProgress(order,now))}%`);
    element.classList.toggle('is-complete',phase.index===5);
    if(reminder){reminder.hidden=phase.index!==4;reminder.textContent=`🔔 Rappel démo : ${order.courier?.driver||order.courier?.name||'Le livreur'} est près de ton adresse.`;}
  });
}
function syncDemoDeliveries(now=Date.now()) {
  let changed=false,arrivalNotice='';
  orders.forEach(order=>{
    if(order.deliveryMode!=='delivery'||!order.demoDelivery?.startedAt)return;
    const phase=demoPhaseFor(order,now),demo=order.demoDelivery;
    if(demo.phaseIndex!==phase.index||order.trackingStep!==phase.trackingStep||order.status!==phase.status){
      demo.phaseIndex=phase.index; order.trackingStep=phase.trackingStep; order.status=phase.status;
      if(phase.index>=2)order.suborders.forEach(sub=>sub.status='Prête');
      if(phase.index===5)order.paymentStatus=order.payment==='Paiement sur place'?'Paiement sur place simulé comme reçu · aucun argent collecté':'Paiement de démonstration accepté · aucun débit réel';
      changed=true;
    }
    if(phase.index===4&&!demo.nearNotified){demo.nearNotified=true;arrivalNotice=`🔔 Rappel démo : ${order.courier?.driver||order.courier?.name||'Le livreur'} est près de l’adresse.`;changed=true;}
  });
  if(changed){write(KEYS.orders,orders);renderAll();}
  updateDemoEtaElements(now);
  if(arrivalNotice)showToast(arrivalNotice);
}
function updateOrderStage(order,step) {
  order.trackingStep=step;
  if(step===2) { order.status=order.deliveryMode==='pickup'?'Prête au retrait · démo':'Prête pour le livreur · démo'; order.suborders.forEach(sub=>sub.status='Prête'); }
  if(step===3) order.status='En route · démo';
  if(step===4) { order.status=order.deliveryMode==='pickup'?'Retirée · démo':'Livrée · démo'; order.paymentStatus=order.payment==='Paiement sur place'?'Paiement sur place simulé comme reçu · aucun argent collecté':'Paiement de démonstration accepté · aucun débit réel'; }
  write(KEYS.orders,orders); renderAll(); if(!$('#view-couriers').hidden) renderCourierOrders();
}
function markSuborderReady(orderId,subId) {
  const order=orders.find(item=>item.id===orderId); if(!order)return;
  const sub=order.suborders.find(item=>item.id===subId); if(!sub)return; sub.status='Prête';
  if(order.suborders.every(item=>item.status==='Prête')) updateOrderStage(order,2); else { write(KEYS.orders,orders); renderAll(); }
  showToast(order.trackingStep===2?'Tous les vendeurs ont préparé la commande.':'Sous-commande marquée prête.');
}
function renderOrderCards(container,list) {
  container.replaceChildren(); const template=$('#order-card-template');
  list.forEach(order=>{
    const card=template.content.firstElementChild.cloneNode(true); $('.order-id',card).textContent=order.id; $('.order-status',card).textContent=order.status||'Commande reçue · démo';
    $('.order-vendors',card).textContent=order.suborders.map(s=>s.seller).join(' · '); $('.order-date',card).textContent=`${new Date(order.date).toLocaleDateString('fr-FR')} · ${order.commune?`${order.commune} · `:''}${order.method}`; $('.order-total',card).textContent=money(order.total);
    const automatic=Boolean(order.demoDelivery)&&order.deliveryMode==='delivery',step=Number(order.trackingStep||1),first=order.payment==='Paiement sur place'?'Commande reçue':'Paiement démo',labels=automatic?['Commande','Préparation','Prête','En route','Proche','Livrée']:order.deliveryMode==='pickup'?[first,'Préparation','Prête au retrait','Retirée']:[first,'Préparation','En route','Livrée'];
    const phaseIndex=automatic?demoPhaseFor(order).index:step;
    $('.order-tracking',card).innerHTML=labels.map((label,index)=>{const done=automatic?phaseIndex>=index:step>index;return `<span class="tracking-node ${done?'done':''} ${automatic&&phaseIndex===index?'current':''}"><i class="tracking-step"></i><small>${label}</small></span>`;}).join('');
    const detail=document.createElement('p'); detail.className='order-detail-note'; detail.textContent=order.courier?`${order.courier.name} · ${order.courier.driver||''} · ${order.courier.vehicle||''} · ${order.courier.distanceKm} km · transport ${money(order.delivery)} · ${order.payment}`:`${order.payment} · ${order.paymentStatus}`; card.append(detail);
    if(automatic){const live=document.createElement('div');live.className='delivery-live';live.dataset.demoEta=order.id;live.innerHTML=`<strong data-demo-status></strong><span data-demo-countdown></span>${deliveryRouteMarkup(order)}<p data-demo-reminder hidden></p>`;card.append(live);}
    container.append(card);
  });
  updateDemoEtaElements();
}
function visiblePlaces(filter='all') { return MAP_PLACES.filter(place=>filter==='all'||(filter==='market'&&place.type==='market')||(filter==='cold'&&place.type==='cold')||(filter==='demo'&&place.type==='demo')); }
function placeColor(type) { return type==='market'?'#477b3c':type==='cold'?'#2685a8':'#d99b36'; }
function placePopup(place) {
  return `<div class="map-popup"><strong>${safe(place.name)}</strong><small>${safe(place.commune)} · ${safe(place.address)}</small><p>${safe(place.precision)}</p><b>Produits / services :</b><small>${place.demoProducts.map(safe).join(' · ')}</small>${place.source?`<a href="${safe(place.source)}" target="_blank" rel="noreferrer">${safe(place.sourceLabel)} ↗</a>`:''}</div>`;
}
function focusMapPlace(id) { const place=MAP_PLACES.find(p=>p.id===id); if(!place||!kinshasaMap)return; kinshasaMap.setView([place.lat,place.lng],15,{animate:true}); const marker=mapMarkers.find(m=>m.place.id===id); marker?.layer.openPopup(); }
function renderMap(filter='all') {
  if(!window.L) { $('#map-fallback').textContent='Impossible de charger la carte. Vérifie la connexion Internet.'; return; }
  if(!kinshasaMap) {
    kinshasaMap=L.map('kinshasa-map',{scrollWheelZoom:false}).setView([-4.342,15.322],11);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>'}).addTo(kinshasaMap);
    $('#map-fallback').hidden=true;
  }
  mapMarkers.forEach(marker=>marker.layer.remove()); mapMarkers=[];
  const places=visiblePlaces(filter);
  places.forEach(place=>{const layer=L.circleMarker([place.lat,place.lng],{radius:8,color:'#fff',weight:2,fillColor:placeColor(place.type),fillOpacity:.95}).addTo(kinshasaMap).bindPopup(placePopup(place));mapMarkers.push({place,layer});});
  $('#map-location-list').innerHTML=places.map(place=>`<button class="map-location-item" type="button" data-map-place="${safe(place.id)}"><span class="map-location-dot" style="--place-color:${placeColor(place.type)}"></span><span><strong>${safe(place.name)}</strong><small>${safe(place.commune)} · ${safe(place.demoProducts.slice(0,2).join(', '))}</small></span><b>↗</b></button>`).join('');
  $$('.map-filter').forEach(button=>button.classList.toggle('active',button.dataset.mapFilter===filter));
  requestAnimationFrame(()=>kinshasaMap.invalidateSize());
}
function renderCourierTariffs() {
  const distance=validDistance($('#courier-quote-distance').value),stops=Number($('#courier-quote-stops').value||1);
  $('#courier-tariff-grid').innerHTML=COURIERS.map(c=>`<article class="courier-tariff-card"><span class="courier-vehicle-icon">${c.icon}</span><div class="courier-tariff-title"><strong>${safe(c.name)}</strong><small>${safe(c.driver)} · ${safe(c.vehicle)}</small></div><b>${money(deliveryQuote(c.id,distance,stops))}</b><small>Base ${money(c.base)} + ${money(c.perKm)}/km + arrêts supplémentaires</small><span class="courier-fit">${safe(c.suitability)}</span></article>`).join('');
}
function renderDrivers() {
  driverRegistrations=read(KEYS.drivers,driverRegistrations);
  const demoCards=COURIERS.map(c=>`<article class="daily-driver-card"><span class="driver-vehicle-mark">${c.icon}</span><div><strong>${safe(c.driver)}</strong><small>${safe(c.vehicle)} · disponible en démo</small></div><span class="driver-status">Prêt</span></article>`);
  const registeredCards=driverRegistrations.map(profile=>{const courier=registeredCouriers().find(item=>item.id===profile.id);return `<article class="daily-driver-card"><span class="driver-vehicle-mark">${courier?.icon||'🛵'}</span><div><strong>${safe(profile.name)}</strong><small>${safe(profile.zone)} · ${safe(courier?.vehicle||'Véhicule')} · livreur journalier</small></div><span class="driver-status registered">Inscrit aujourd’hui</span></article>`;});
  $('#driver-registration-count').textContent=driverRegistrations.length;
  $('#driver-roster').innerHTML=[...registeredCards,...demoCards].join('');
}
function refreshCheckoutCouriers(preselect='') {
  const select=$('#delivery-courier'); if(!select)return;
  const previous=preselect||select.value||checkoutDraft.courier;
  select.innerHTML=availableCouriers().map(c=>`<option value="${safe(c.id)}">${safe(c.icon)} ${safe(c.name)} · ${safe(c.vehicle)}</option>`).join('');
  select.value=availableCouriers().some(c=>c.id===previous)?previous:COURIERS[0].id;
}
function renderCourierOrders() {
  const container=$('#courier-orders'),deliveries=orders.filter(order=>order.deliveryMode==='delivery'&&order.trackingStep<4); container.replaceChildren();
  $('#courier-empty').classList.toggle('hidden',deliveries.length>0);
  deliveries.forEach(order=>{
    const automatic=Boolean(order.demoDelivery),ready=order.suborders.every(sub=>sub.status==='Prête'),article=document.createElement('article'); article.className='courier-order-card';
    article.innerHTML=`<div class="courier-order-head"><div><span class="order-id">${safe(order.id)}</span><h3>${safe(order.customer)}</h3><small>${safe(order.address)}</small></div><span class="status-pill">${safe(order.status)}</span></div><div class="courier-order-info"><span>${safe(order.courier?.name||'Livreur non choisi')} · ${safe(order.courier?.driver||'')} · ${safe(order.courier?.vehicle||'')} · ${Number(order.courier?.distanceKm||0)} km</span><strong>${money(order.delivery)} transport</strong></div><div class="courier-vendor-stops">${order.suborders.map(sub=>`<span class="vendor-stop ${sub.status==='Prête'?'ready':''}">${sub.status==='Prête'?'✓':'•'} ${safe(sub.seller)} · ${safe(sub.location)}</span>${!automatic&&sub.status!=='Prête'&&order.trackingStep===1?`<button class="vendor-ready-button" type="button" data-sub-ready="${safe(order.id)}|${safe(sub.id)}">Simuler : ${safe(sub.seller)} a préparé</button>`:''}`).join('')}</div>`;
    if(automatic){article.insertAdjacentHTML('beforeend',`<div class="delivery-live" data-demo-eta="${safe(order.id)}"><strong data-demo-status></strong><span data-demo-countdown></span>${deliveryRouteMarkup(order)}<p data-demo-reminder hidden></p></div><p class="courier-hint">Le statut avance automatiquement. La distance ne change pas la durée de démonstration de 2 min 30.</p>`);}
    else {
      if(order.trackingStep===1) article.insertAdjacentHTML('beforeend',`<p class="courier-hint">${ready?'Tous les vendeurs ont terminé. Le livreur peut partir.':'En attente de préparation par tous les vendeurs.'}</p>`);
      const action=document.createElement('button'); action.type='button'; action.className='primary-button small-button';
      if(order.trackingStep<2) { action.textContent='En attente des vendeurs'; action.disabled=true; }
      else if(order.trackingStep===2) { action.textContent='Confirmer le départ du livreur'; action.addEventListener('click',()=>updateOrderStage(order,3)); }
      else { action.textContent='Confirmer la livraison'; action.addEventListener('click',()=>updateOrderStage(order,4)); }
      article.append(action);
    }
    container.append(article);
  });
  updateDemoEtaElements();
}
function renderCouriers() {
  $('#courier-today').textContent=new Intl.DateTimeFormat('fr-FR',{weekday:'long',day:'numeric',month:'long'}).format(new Date());
  renderMap($$('.map-filter.active')[0]?.dataset.mapFilter||'all'); renderCourierTariffs(); renderCourierOrders();
}
function renderCustomer() {
  $('#customer-name').textContent=customer?.name||'Visiteur du marché'; $('#customer-avatar').textContent=customer?.name?.trim()?.[0]?.toLocaleUpperCase('fr')||'M'; $('#customer-contact').textContent=customer?.phone||'Aucun compte enregistré sur cet appareil.'; $('#customer-account-action').textContent=customer?'Modifier mon profil démo':'Créer mon compte démo';
  const container=$('#customer-orders'); renderOrderCards(container,orders); $('#customer-empty').classList.toggle('hidden',orders.length>0);
}
function renderSeller() {
  const sellerName=demoVendors[0]?.name||'Primeur de démonstration';
  $('#seller-demo-name').textContent=sellerName; $('#seller-demo-location').textContent=`${selectedCommune||'Kinshasa'} · Boutique fictive de démonstration`;
  $('#seller-profile-name').textContent=sellerName; $('#seller-profile-location').textContent=selectedCommune||'Aucune commune choisie';
  const mine=availableProducts().filter(p=>p.seller===sellerName), mySubs=orders.flatMap(o=>o.suborders.filter(s=>s.seller===sellerName).map(s=>({...s,orderId:o.id,date:o.date,method:o.method,deliveryMode:o.deliveryMode,trackingStep:o.trackingStep,demoDelivery:o.demoDelivery})));
  const revenue=mySubs.reduce((sum,s)=>sum+s.subtotal,0), commission=mySubs.reduce((sum,s)=>sum+s.commission,0);
  $('#seller-stats').innerHTML=`<article class="stat-card"><span>Produits actifs</span><strong>${mine.length}</strong></article><article class="stat-card"><span>Sous-commandes reçues</span><strong>${mySubs.length}</strong></article><article class="stat-card"><span>Ventes brutes · démo</span><strong>${money(revenue)}</strong></article><article class="stat-card"><span>Revenu après 5 %</span><strong>${money(revenue-commission)}</strong></article>`;
  $('#seller-products').innerHTML=mine.length?mine.map(p=>`<div class="seller-product-row"><div class="mini-product-image"><span>${safe(p.emoji)}</span>${p.image?`<img src="${safe(p.image)}" alt="" onerror="this.remove()">`:''}</div><div class="seller-product-main"><strong>${safe(p.name)}</strong><small>${money(p.price)} / ${safe(p.unit)} · ${safe(shortCategory(p.category))}</small></div><div class="stock-control"><button type="button" data-stock-delta="-1" data-id="${safe(p.id)}" aria-label="Diminuer le stock">−</button><strong>${p.stock}</strong><button type="button" data-stock-delta="1" data-id="${safe(p.id)}" aria-label="Augmenter le stock">+</button></div></div>`).join(''):'<p class="section-subtitle">Aucun produit dans cette boutique pour le moment.</p>';
  $$('[data-stock-delta]').forEach(button=>button.addEventListener('click',()=>{const p=productById(button.dataset.id),next=Math.max(0,p.stock+Number(button.dataset.stockDelta)); stockOverrides[p.id]=next; write(KEYS.stock,stockOverrides); renderAll();}));
  $('#seller-order-count').textContent=mySubs.length; $('#seller-orders').innerHTML=mySubs.length?mySubs.map(s=>`<article class="seller-order-item"><div class="seller-order-item-top"><strong>${safe(s.orderId)}</strong><span class="status-pill">${safe(s.status)}</span></div><small>${new Date(s.date).toLocaleDateString('fr-FR')} · ${safe(s.method)}<br>${s.items.map(i=>`${i.qty} × ${safe(i.name)}`).join(' · ')}</small><div class="vendor-amount">Ventes : ${money(s.subtotal)} · Commission : ${money(s.commission)} · Net : ${money(s.payout)}</div>${!s.demoDelivery&&s.status!=='Prête'?`<button class="outline-button small-button" type="button" data-sub-ready="${safe(s.orderId)}|${safe(s.id)}">Marquer ma sous-commande prête</button>`:s.deliveryMode==='pickup'&&s.trackingStep===2?`<button class="outline-button small-button" type="button" data-pickup-done="${safe(s.orderId)}">Confirmer le retrait</button>`:''}</article>`).join(''):'<p class="section-subtitle">Les nouvelles commandes apparaîtront ici.</p>';
}
function renderAdmin() {
  const all=availableProducts(), vendors=[...new Set(all.map(p=>p.seller))], total=orders.reduce((sum,o)=>sum+o.subtotal,0), fees=orders.reduce((sum,o)=>sum+o.commission,0);
  $('#admin-stats').innerHTML=`<article class="stat-card"><span>Vendeurs de démonstration</span><strong>${vendors.length}</strong></article><article class="stat-card"><span>Produits au catalogue</span><strong>${all.length}</strong></article><article class="stat-card"><span>Commandes démo</span><strong>${orders.length}</strong></article><article class="stat-card"><span>Commissions calculées · 5 %</span><strong>${money(fees)}</strong></article>`;
  $('#admin-vendors').innerHTML=vendors.map(name=>{const p=all.find(x=>x.seller===name);return `<div class="admin-vendor-row"><span class="admin-vendor-mark">${safe(name.split(' ').slice(0,2).map(w=>w[0]).join('').toUpperCase())}</span><span><strong>${safe(name)}</strong><small>${safe(p.location)} · ${all.filter(x=>x.seller===name).length} produit(s)</small></span></div>`;}).join('');
  $('#admin-orders').innerHTML=orders.length?orders.slice(0,5).map(o=>`<article class="seller-order-item"><div class="seller-order-item-top"><strong>${safe(o.id)}</strong><span class="status-pill">${safe(o.status)}</span></div><small>${safe(o.customer)} · ${new Date(o.date).toLocaleDateString('fr-FR')}<br>${o.suborders.length} vendeur(s) · ${safe(o.method)}</small><div class="vendor-amount">${money(o.total)} total · Commission plateforme : ${money(o.commission)}</div></article>`).join(''):'<p class="section-subtitle">Les commandes de démonstration apparaîtront ici.</p>';
}
function renderTrackingShortcut() { const active=orders.filter(order=>order.deliveryMode==='delivery'&&order.trackingStep<4).length; $('#tracking-shortcut-count').textContent=active?`${active} en cours`:'Mes commandes'; }
function renderAll() { renderCommuneDirectory(); renderProducts(); renderCart(); renderTrackingShortcut(); if(!$('#view-customer').hidden) renderCustomer(); if(!$('#view-seller').hidden) renderSeller(); if(!$('#view-admin').hidden) renderAdmin(); if(!$('#view-couriers').hidden) renderCouriers(); if(!$('#view-drivers').hidden) renderDrivers(); }
function openAccount() { $('#account-name').value=customer?.name||''; $('#account-phone').value=customer?.phone||''; $('#account-modal').showModal(); }
function compressPhoto(file) { return new Promise((resolve,reject)=>{const reader=new FileReader(); reader.onerror=reject; reader.onload=()=>{const image=new Image(); image.onerror=reject; image.onload=()=>{const scale=Math.min(1,800/Math.max(image.width,image.height)),canvas=document.createElement('canvas'); canvas.width=Math.round(image.width*scale); canvas.height=Math.round(image.height*scale); canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height); resolve(canvas.toDataURL('image/jpeg',.78));}; image.src=reader.result;}; reader.readAsDataURL(file);}); }

$$('[data-view-link]').forEach(button=>button.addEventListener('click',event=>{event.preventDefault();setView(button.dataset.viewLink);}));
$('#open-account').addEventListener('click',openAccount); $('#customer-account-action').addEventListener('click',openAccount);
$('#open-cart').addEventListener('click',openCart); $('#open-cart-floating').addEventListener('click',openCart); $('#close-cart').addEventListener('click',closeCart); $('#drawer-backdrop').addEventListener('click',closeCart); $('#browse-market').addEventListener('click',()=>{closeCart();setView('store');});
$('#choose-commune').addEventListener('click',()=>applyCommune($('#commune-select').value));
$('#change-commune').addEventListener('click',()=>{$('#commune-picker').scrollIntoView({behavior:'smooth',block:'center'});$('#commune-select').focus({preventScroll:true});});
$('#search-form').addEventListener('submit',event=>{event.preventDefault();if(!selectedCommune){$('#commune-picker').scrollIntoView({behavior:'smooth',block:'center'});$('#commune-select').focus({preventScroll:true});return showToast('Choisis une commune avant de rechercher.');}activeCategory='Tous';$$('.category-chip').forEach(chip=>chip.classList.toggle('active',chip.dataset.category==='Tous'));renderProducts();$('#marche').scrollIntoView({behavior:'smooth'});});
$('#search-input').addEventListener('input',renderProducts); $('#sort-select').addEventListener('change',renderProducts);
$('#category-bar').addEventListener('click',event=>{const chip=event.target.closest('[data-category]');if(!chip)return;activeCategory=chip.dataset.category;$$('.category-chip').forEach(item=>item.classList.toggle('active',item===chip));renderProducts();});
$('#reset-filters').addEventListener('click',()=>{$('#search-input').value='';activeCategory='Tous';$$('.category-chip').forEach(chip=>chip.classList.toggle('active',chip.dataset.category==='Tous'));renderProducts();});
$('#checkout-button').addEventListener('click',buildOrder);
$$('input[name="delivery-mode"]').forEach(input=>input.addEventListener('change',()=>{saveCheckoutDraft();renderCart();}));
$$('.map-filter').forEach(button=>button.addEventListener('click',()=>renderMap(button.dataset.mapFilter)));
$('#map-location-list').addEventListener('click',event=>{const button=event.target.closest('[data-map-place]');if(button)focusMapPlace(button.dataset.mapPlace);});
$('#courier-quote-distance').addEventListener('input',renderCourierTariffs); $('#courier-quote-stops').addEventListener('change',renderCourierTariffs);
document.addEventListener('click',event=>{
  const ready=event.target.closest('[data-sub-ready]');
  if(ready){const [orderId,subId]=ready.dataset.subReady.split('|');markSuborderReady(orderId,subId);}
  const pickup=event.target.closest('[data-pickup-done]');
  if(pickup){const order=orders.find(item=>item.id===pickup.dataset.pickupDone);if(order)updateOrderStage(order,4);}
});
$$('[data-close-dialog]').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
$$('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();}));
$('#account-form').addEventListener('submit',event=>{event.preventDefault();customer={name:$('#account-name').value.trim(),phone:$('#account-phone').value.trim()};write(KEYS.customer,customer);$('#account-modal').close();renderCustomer();showToast('Profil de démonstration enregistré sur cet appareil.');});
$('#driver-signup-form').addEventListener('submit',event=>{event.preventDefault();const profile={id:`daily-${Date.now()}`,name:$('#driver-name').value.trim(),phone:$('#driver-phone').value.trim(),zone:$('#driver-zone').value,vehicleType:$('#driver-vehicle-type').value,registeredAt:new Date().toISOString()};driverRegistrations=read(KEYS.drivers,[]);driverRegistrations.unshift(profile);write(KEYS.drivers,driverRegistrations);$('#driver-signup-form').reset();renderDrivers();refreshCheckoutCouriers(profile.id);checkoutDraft.courier=profile.id;write(KEYS.checkout,checkoutDraft);showToast('Inscription démo enregistrée : ce livreur est disponible au panier sur cet appareil.');});
$('#edit-seller-profile').addEventListener('click',()=>{renderSeller();$('#profile-modal').showModal();});
$('#show-add-product').addEventListener('click',()=>$('#product-modal').showModal());
$('#product-form').addEventListener('submit',async event=>{event.preventDefault();const file=$('#new-product-photo').files[0];if(file&&file.size>700*1024)return showToast('Choisis une photo de moins de 700 Ko.');let image='';if(file){try{image=await compressPhoto(file);}catch{return showToast('Impossible de lire cette photo.');}}
  const category=$('#new-product-category').value, emoji=({'Fruits et légumes':'🥬','Poissons et produits de la mer':'🐟','Viandes et volailles':'🍗','Céréales et produits agricoles':'🌾','Produits frais et congelés':'🥛','Autres produits alimentaires':'🍯'})[category];
  if(!selectedCommune)return showToast('Choisis une commune avant d’ajouter un produit.');
  const product={id:`local-${Date.now()}`,name:$('#new-product-name').value.trim(),category,emoji,price:Number($('#new-product-price').value),unit:$('#new-product-unit').value.trim(),stock:Number($('#new-product-stock').value),seller:demoVendors[0]?.name||'Primeur de démonstration',location:selectedCommune,image,imageAlt:$('#new-product-name').value.trim(),badge:'Ajout démo'};
  products.push(product);const added=read(KEYS.added,[]);added.push(product);write(KEYS.added,added);$('#product-form').reset();$('#product-modal').close();renderAll();showToast('Produit ajouté au catalogue de démonstration.');
});
$('#track-order-button').addEventListener('click',()=>{$('#receipt-modal').close();setView('customer');});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&$('#cart-drawer').classList.contains('open'))closeCart();});
MF_CATALOG.communes.forEach(commune=>{const option=document.createElement('option');option.value=commune;option.textContent=commune;$('#commune-select').append(option);});
loadCommuneCatalog(selectedCommune);
initCheckout();
syncDemoDeliveries();
renderAll();
setInterval(syncDemoDeliveries,1000);

