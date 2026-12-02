const properties = [
 {type:"plot",tag:"Residential plot",title:"Garden View Plots",location:"Add area • Tamil Nadu",price:"Price on request",size:"Choose your preferred size",image:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80"},
 {type:"house",tag:"Independent house",title:"A Home to Call Yours",location:"Add area • Tamil Nadu",price:"Price on request",size:"Property details on enquiry",image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"},
 {type:"land",tag:"Land opportunity",title:"Open Land Opportunity",location:"Add area • Tamil Nadu",price:"Price on request",size:"Land extent on enquiry",image:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80"}
];
const grid=document.getElementById("propertyGrid");
function render(filter="all"){
 grid.innerHTML="";
 properties.filter(p=>filter==="all"||p.type===filter).forEach(p=>{
  const card=document.createElement("article");card.className="property-card";
  card.innerHTML=`<div class="property-photo" style="background-image:url('${p.image}')"><span class="property-tag">${p.tag}</span></div><div class="property-info"><h3>${p.title}</h3><p class="property-location">⌖ ${p.location}</p><div class="property-bottom"><span class="property-price">${p.price}</span><a class="property-link" href="#contact" data-property="${p.title}">Enquire ↗</a></div></div>`;
  grid.appendChild(card);
 });
}
render();
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");btn.classList.add("active");render(btn.dataset.filter)}));
const nav=document.getElementById("nav"),toggle=document.getElementById("menuToggle");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",open?"true":"false");toggle.textContent=open?"×":"☰"});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
const cfg=window.VALARNILAM_CONFIG||{};
document.getElementById("contactPhone").textContent=cfg.whatsappNumber?("+"+cfg.whatsappNumber):"Add your number in config.js";
document.getElementById("contactLocation").textContent=cfg.location||"Add your business location";
const wa=(msg)=>`https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(msg)}`;
const float=document.getElementById("whatsappFloat");
if(cfg.whatsappNumber){float.href=wa("Hello VALARNILAM, I would like to enquire about your properties.");float.target="_blank";float.rel="noopener"}
document.getElementById("enquiryForm").addEventListener("submit",e=>{
 e.preventDefault();const d=new FormData(e.target);
 const message=`Hello VALARNILAM!%0AName: ${d.get("name")}%0APhone: ${d.get("phone")}%0AInterest: ${d.get("interest")}%0AMessage: ${d.get("message")||"Not specified"}`;
 const note=document.getElementById("formNote");
 if(!cfg.whatsappNumber){note.textContent="Please add your WhatsApp number in config.js first. Then this form will send enquiries to WhatsApp.";return}
 window.open(wa(decodeURIComponent(message.replaceAll("%0A","\n"))),"_blank","noopener");
 note.textContent="WhatsApp opened with your enquiry. Please press Send in WhatsApp.";
});
document.addEventListener("click",e=>{const link=e.target.closest("[data-property]");if(link){document.getElementById("interest").value=link.dataset.property.includes("House")?"Buying a house":link.dataset.property.includes("Plots")?"Buying a plot":"Land enquiry"}});
