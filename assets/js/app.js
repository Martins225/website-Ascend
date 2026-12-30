
const products = [
{id:"smartwatch-pro",name:"Smartwatch Pro",price:"₦89,900",category:"Wearables",desc:"AMOLED display • health tracking • notifications",image:"https://images.unsplash.com/photo-1777496410128-926b2d0083f9?auto=format&fit=crop&w=1000&q=85",affiliate:"#"},
{id:"mini-projector",name:"Mini HD Projector",price:"₦145,000",category:"Entertainment",desc:"Portable projection • HDMI • USB",image:"https://images.pexels.com/photos/6192127/pexels-photo-6192127.jpeg?auto=compress&cs=tinysrgb&w=1200",affiliate:"#"},
{id:"earbuds-x",name:"Wireless Earbuds X",price:"₦54,900",category:"Audio",desc:"ENC microphone • charging case • Bluetooth",image:"https://images.unsplash.com/photo-1757168120889-4317e57a4849?auto=format&fit=crop&w=1000&q=85",affiliate:"#"},
{id:"powerbank-20k",name:"20,000mAh Power Bank",price:"₦62,500",category:"Power",desc:"Dual USB • USB-C • LED indicator",image:"https://images.unsplash.com/photo-1760708825913-65a50b3dc39b?auto=format&fit=crop&w=1000&q=85",affiliate:"#"},
{id:"usb-hub",name:"7-in-1 USB-C Hub",price:"₦49,900",category:"Computer Accessories",desc:"HDMI • USB 3.0 • SD card",image:"https://images.unsplash.com/photo-1760376789478-c1023d2dc007?auto=format&fit=crop&w=1000&q=85",affiliate:"#"},
{id:"action-camera",name:"4K Action Camera",price:"₦119,900",category:"Cameras",desc:"4K recording • wide angle • compact",image:"https://images.unsplash.com/photo-1772650713966-206cecbecaa6?auto=format&fit=crop&w=1000&q=85",affiliate:"#"},
{id:"portable-fan",name:"Rechargeable Portable Fan",price:"₦31,500",category:"Portable Electronics",desc:"Multi-speed • rechargeable • quiet",image:"https://unsplash.com/photos/RNQA0_f1ASI/download?force=true",affiliate:"#"},
{id:"bluetooth-speaker",name:"Bluetooth Speaker Max",price:"₦74,900",category:"Audio",desc:"Deep bass • wireless • portable",image:"https://images.unsplash.com/photo-1790013339698-d2f999a638eb?auto=format&fit=crop&w=1000&q=85",affiliate:"#"},
{id:"tablet-keyboard",name:"Tablet Keyboard Case",price:"₦68,000",category:"Computer Accessories",desc:"Wireless keyboard • protective case",image:"https://images.unsplash.com/photo-1788945894376-fc46f71d17da?auto=format&fit=crop&w=1000&q=85",affiliate:"#"},
{id:"ring-light",name:"LED Ring Light Kit",price:"₦42,500",category:"Creator Gear",desc:"Adjustable brightness • tripod",image:"https://images.unsplash.com/photo-1771444700441-6e8bc12f16d6?auto=format&fit=crop&w=1000&q=85",affiliate:"#"},
{id:"car-charger",name:"Fast Car Charger",price:"₦27,900",category:"Power",desc:"USB-C PD • dual port",image:"https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1000&q=85",affiliate:"#"},
{id:"streaming-stick",name:"4K Streaming Stick",price:"₦58,900",category:"Entertainment",desc:"4K streaming • Wi-Fi • voice remote",image:"https://images.pexels.com/photos/6192127/pexels-photo-6192127.jpeg?auto=compress&cs=tinysrgb&w=1200",affiliate:"#"},
{id:"smart-scale",name:"Smart Body Scale",price:"₦36,900",category:"Smart Devices",desc:"Bluetooth • body metrics • app support",image:"https://images.unsplash.com/photo-1522844990619-4951c40f7eda?auto=format&fit=crop&w=1000&q=85",affiliate:"#"},
{id:"dashcam",name:"Full HD Dash Cam",price:"₦96,500",category:"Cameras",desc:"Loop recording • night mode",image:"https://images.unsplash.com/photo-1772650713966-206cecbecaa6?auto=format&fit=crop&w=1000&q=85",affiliate:"#"},
{id:"gps-tracker",name:"Compact GPS Tracker",price:"₦71,900",category:"Smart Devices",desc:"Location tracking • compact design",image:"https://images.unsplash.com/photo-1754821305530-8e3c7b8deda2?auto=format&fit=crop&w=1000&q=85",affiliate:"#"},
{id:"laptop-stand",name:"Aluminium Laptop Stand",price:"₦39,900",category:"Computer Accessories",desc:"Foldable • ergonomic viewing",image:"https://images.unsplash.com/photo-1708200216317-84160f5e8db0?auto=format&fit=crop&w=1000&q=85",affiliate:"#"},
{id:"mechanical-keyboard",name:"Mechanical Keyboard",price:"₦84,900",category:"Computer Accessories",desc:"Mechanical switches • RGB",image:"https://images.unsplash.com/photo-1651609236271-b7d6f8f52ef6?auto=format&fit=crop&w=1000&q=85",affiliate:"#"},
{id:"portable-monitor",name:"15.6-inch Portable Monitor",price:"₦219,000",category:"Computer Accessories",desc:"Full HD • USB-C • travel ready",image:"https://images.unsplash.com/photo-1708200216317-84160f5e8db0?auto=format&fit=crop&w=1000&q=85",affiliate:"#"}
];

const productDetails = {"smartwatch-pro": ["A smart wearable designed to keep useful information close to your wrist. Check notifications, track supported activities and view health-related metrics offered by the device.", ["AMOLED display", "Activity and health tracking features", "Call and app notifications", "Bluetooth connectivity"]], "mini-projector": ["A compact projector for enjoying films, presentations and other content on a larger surface. Check the seller's listing for supported resolution, brightness and device compatibility.", ["Portable design", "HDMI and USB connections", "Suitable for compatible media devices", "Check projection size and brightness with seller"]], "earbuds-x": ["Wireless earbuds for listening to music, videos and calls without a cable connection. The charging case helps keep the earbuds powered while travelling.", ["Bluetooth wireless connection", "ENC microphone feature", "Portable charging case", "Compact in-ear design"]], "powerbank-20k": ["A portable battery for charging compatible phones and other USB devices when a wall outlet is unavailable. Actual charging speed depends on the connected device and cable.", ["20,000mAh stated capacity", "Dual USB output", "USB-C connection", "LED battery indicator"]], "usb-hub": ["Expand the connectivity of a compatible USB-C laptop or tablet with a single multi-port hub. Confirm your device supports the required USB-C video and data functions.", ["7-in-1 hub design", "HDMI output", "USB 3.0 ports", "SD card connectivity"]], "action-camera": ["A compact camera intended for capturing action, travel and outdoor footage. Review the merchant's listing for included accessories, waterproof rating and recording options.", ["4K recording capability as listed", "Wide-angle capture", "Compact portable body", "Check accessories and waterproof rating"]], "portable-fan": ["A rechargeable fan for personal cooling at home, at work or while travelling. Runtime and charging time depend on the selected speed and battery specification.", ["Rechargeable operation", "Multiple speed settings", "Portable design", "Quiet operation as listed"]], "bluetooth-speaker": ["A portable wireless speaker for listening to music from compatible phones, tablets and other Bluetooth devices.", ["Bluetooth wireless audio", "Portable design", "Deep-bass sound profile as listed", "Suitable for compatible phones and tablets"]], "tablet-keyboard": ["A keyboard case that combines typing convenience with protection for a compatible tablet. Check the exact tablet model and dimensions before ordering.", ["Wireless keyboard", "Protective case design", "Tablet stand functionality where supported", "Confirm model compatibility"]], "ring-light": ["A lighting kit for video calls, content creation, product photography and live streaming. Adjust the light position and brightness to suit your setup.", ["Adjustable brightness", "Tripod included as listed", "Useful for creators and video calls", "Adjustable positioning"]], "car-charger": ["A compact vehicle charger for powering compatible phones and accessories during journeys. Charging speed depends on the charger, cable and device.", ["USB-C Power Delivery support as listed", "Dual-port design", "For compatible vehicle power sockets", "Check device fast-charging compatibility"]], "streaming-stick": ["A streaming device that connects to a compatible display to access supported online entertainment services. Apps and subscriptions may be subject to regional availability.", ["4K streaming support as listed", "Wi-Fi connectivity", "Voice remote feature", "Check TV and service compatibility"]], "smart-scale": ["A connected body scale that can sync supported measurements to a companion mobile app. Readings are estimates and should be used as general wellness information.", ["Bluetooth connectivity", "Companion app support", "Body metric estimates", "Check app and phone compatibility"]], "dashcam": ["A dashboard camera for recording journeys and providing a record of road events. Check the seller's listing for memory-card requirements, mounting accessories and power options.", ["Full HD recording", "Loop recording feature", "Night mode as listed", "Check memory-card compatibility"]], "gps-tracker": ["A compact tracking device designed to help locate compatible assets. Check whether the model requires a SIM card, subscription or companion app before purchase.", ["Compact design", "Location tracking feature", "Check network and app requirements", "Review subscription or SIM requirements"]], "laptop-stand": ["An adjustable support that raises a laptop for a more comfortable viewing position and a tidier desk setup. Confirm laptop size and weight compatibility.", ["Aluminium construction", "Foldable design", "Ergonomic viewing position", "Check supported laptop size"]], "mechanical-keyboard": ["A mechanical keyboard for typing and gaming, with individual mechanical switches and RGB lighting. Switch type and layout may vary by seller or version.", ["Mechanical switches", "RGB lighting", "For compatible computers", "Check layout and switch type"]], "portable-monitor": ["A slim external display for extending a compatible laptop, phone or gaming setup. Confirm your device supports video output over USB-C or use the required connection.", ["15.6-inch display size", "Full HD resolution", "USB-C connectivity", "Portable travel-ready design"]]};
function affiliateButton(p, label="Check retailer") {
 if (!p.affiliate || p.affiliate === "#") return `<span class="btn disabled" aria-disabled="true" title="Add your approved affiliate URL in assets/js/app.js">Affiliate link needed</span>`;
 return `<a class="btn alt" target="_blank" rel="sponsored nofollow noopener" href="${p.affiliate}">${label}</a>`;
}
function renderProducts(target, list=products){
 const el=document.querySelector(target); if(!el)return;
 if(!list.length){el.innerHTML='<div class="empty-state"><strong>No matching gadgets found.</strong><p>Try another product name or category.</p><a class="btn" href="shop.html">Browse all products</a></div>';return;}
 el.innerHTML=list.map(p=>`<article class="card">
  <a class="card-image" href="product.html?id=${p.id}" data-view-product="${p.id}" aria-label="View details for ${p.name}">
   <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='assets/images/${p.id}.svg'">
   <span class="image-badge">${p.category}</span>
  </a>
  <div class="card-body"><span class="tag">${p.category}</span>
   <h3><a href="product.html?id=${p.id}" data-view-product="${p.id}">${p.name}</a></h3>
   <div class="price">${p.price}</div><small class="price-note">Indicative price · confirm with retailer</small><p class="muted">${p.desc}</p>
   <div class="actions"><a class="btn" href="product.html?id=${p.id}" data-view-product="${p.id}">Quick View</a>${affiliateButton(p,"Visit retailer")}</div>
  </div></article>`).join("");
}
function productMatches(p, query){
 const q=query.trim().toLowerCase();
 return !q || [p.name,p.category,p.desc,p.id].join(" ").toLowerCase().includes(q);
}
function showSearchResults(query){
 const url=new URL('shop.html',location.href); if(query.trim())url.searchParams.set('q',query.trim()); location.href=url.href;
}
function setupGlobalSearch(){
 document.querySelectorAll('.global-search').forEach(form=>{
  const input=form.querySelector('input');
  form.addEventListener('submit',e=>{e.preventDefault();showSearchResults(input.value);});
  const suggest=form.querySelector('.search-suggestions');
  input.addEventListener('input',()=>{
   const q=input.value.trim(); if(!suggest)return;
   if(!q){suggest.hidden=true;suggest.innerHTML='';return;}
   const matches=products.filter(p=>productMatches(p,q)).slice(0,5);
   suggest.innerHTML=matches.length?matches.map(p=>`<a href="product.html?id=${p.id}" data-view-product="${p.id}"><img src="${p.image}" alt=""><span><b>${p.name}</b><small>${p.category}</small></span><strong>${p.price}</strong></a>`).join(''):'<p class="suggest-empty">No matching products. Press Enter to search all.</p>';
   suggest.hidden=false;
  });
  document.addEventListener('click',e=>{if(!form.contains(e.target)&&suggest)suggest.hidden=true;});
  input.addEventListener('keydown',e=>{if(e.key==='Escape'&&suggest)suggest.hidden=true;});
 });
}
function getCollection(){
 const page=location.pathname.split('/').pop();
 if(page==='index.html'||page==='')return products.slice(0,8);
 if(page==='deals.html')return products.filter(p=>['powerbank-20k','earbuds-x','smartwatch-pro','bluetooth-speaker','portable-fan','usb-hub'].includes(p.id));
 if(page==='new-arrivals.html')return products.slice(-6).reverse();
 if(page==='brands.html')return products.filter(p=>['smartwatch-pro','earbuds-x','bluetooth-speaker','mechanical-keyboard','action-camera','portable-monitor'].includes(p.id));
 if(page==='shop.html'){
  const params=new URLSearchParams(location.search), q=params.get('q')||'', cat=params.get('category')||'';
  const search=document.querySelector('#search'); if(search&&q)search.value=q;
  return products.filter(p=>productMatches(p,q)&&(!cat||p.category.toLowerCase()===cat.toLowerCase()));
 }
 return products;
}

function ensureProductModal(){
 if(document.querySelector("#productModal")) return;
 const modal=document.createElement("div");
 modal.id="productModal"; modal.className="product-modal"; modal.setAttribute("aria-hidden","true");
 modal.innerHTML=`<div class="product-modal-backdrop" data-close-modal></div>
 <section class="product-modal-panel" role="dialog" aria-modal="true" aria-labelledby="modalProductName">
  <button class="modal-close" type="button" aria-label="Close product details" data-close-modal>&times;</button>
  <div id="modalProductContent"></div>
 </section>`;
 document.body.appendChild(modal);
 modal.addEventListener("click",e=>{if(e.target.closest("[data-close-modal]")) closeProductModal();});
 document.addEventListener("keydown",e=>{if(e.key==="Escape") closeProductModal();});
}
function openProductModal(id){
 const p=products.find(x=>x.id===id); if(!p)return;
 ensureProductModal();
 const modal=document.querySelector("#productModal");
 const info=productDetails[p.id]||[p.desc,["See the retailer's listing for full specifications","Check compatibility before purchase"]];
 const content=document.querySelector("#modalProductContent");
 content.innerHTML=`<div class="modal-product-layout">
  <div class="modal-product-image"><img src="${p.image}" alt="${p.name}"></div>
  <div class="modal-product-info"><span class="tag">${p.category}</span><h2 id="modalProductName">${p.name}</h2>
   <div class="price">${p.price}</div><small class="price-note">Indicative price · confirm with retailer</small><p>${info[0]}</p>
   <h3>Product highlights</h3><ul class="features">${info[1].map(x=>`<li>${x}</li>`).join("")}</ul>
   <p class="modal-note">Product details and prices may change. Visit the retailer's page to confirm the latest information before purchasing.</p>
   <div class="actions">${affiliateButton(p,"Visit retailer") }
   <a class="btn alt" href="product.html?id=${p.id}">Full Details</a></div>
  </div></div>`;
 modal.classList.add("show"); modal.setAttribute("aria-hidden","false"); document.body.classList.add("modal-open");
 modal.querySelector(".modal-close").focus();
}
function closeProductModal(){
 const modal=document.querySelector("#productModal"); if(!modal)return;
 modal.classList.remove("show"); modal.setAttribute("aria-hidden","true"); document.body.classList.remove("modal-open");
}

function productPage(){
 const id=new URLSearchParams(location.search).get("id"); const p=products.find(x=>x.id===id)||products[0];
 document.title=p.name+" | WEBSITE ASCEND";
 document.querySelector("#detail").innerHTML=`<div><img src="${p.image}" alt="${p.name}"></div><div><span class="tag">${p.category}</span><h1>${p.name}</h1><div class="price">${p.price}</div><small class="price-note">Indicative price · confirm with retailer</small><p>${p.desc}. Product specifications, availability and retailer pricing should be confirmed on the merchant’s listing before purchase.</p><h3>How to use</h3><ul class="features"><li>Read the manufacturer's instructions before first use.</li><li>Charge or connect the device as specified by the manufacturer.</li><li>Use the controls or companion app according to the product manual.</li><li>Store safely and keep firmware/software updated where applicable.</li></ul><div class="actions">${affiliateButton(p,"Visit retailer") }<span class="btn disabled" aria-disabled="true" title="Add your WhatsApp number before publishing">WhatsApp number needed</span></div></div>`;
 renderProducts("#recommended",products.filter(x=>x.category===p.category&&x.id!==p.id).slice(0,4));
}
document.addEventListener("click",e=>{
 const trigger=e.target.closest("[data-view-product]");
 if(trigger){e.preventDefault();openProductModal(trigger.dataset.viewProduct);}
});
document.addEventListener("DOMContentLoaded",()=>{
 const menu=document.querySelector(".hamb"), links=document.querySelector(".links");
 if(menu&&links)menu.onclick=()=>{const open=links.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));};
 if(document.querySelector("#productGrid"))renderProducts("#productGrid",getCollection());
 if(document.querySelector("#detail"))productPage();
 setupGlobalSearch();
 const localSearch=document.querySelector("#search");
 if(localSearch)localSearch.addEventListener("input",e=>renderProducts("#productGrid",products.filter(p=>productMatches(p,e.target.value))));
 document.querySelectorAll('[data-category]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();location.href='shop.html?category='+encodeURIComponent(link.dataset.category);}));
});
