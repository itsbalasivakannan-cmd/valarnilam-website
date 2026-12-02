(() => {
const translations = {
en: {
nav:["Home","Properties","About","Why us","Contact us"],
heroEyebrow:"A BETTER PLACE TO BEGIN", heroTitle:"Find a place<br>to <em>grow.</em>",
heroCopy:"Thoughtfully selected land and homes for the life you're building.",
explore:"Explore properties ↗", talk:"Talk to our team →",
welcome:"WELCOME TO VALARNILAM", introTitle:"More than land.<br><em>A foundation for life.</em>",
introCopy:"Property choices should feel informed, not overwhelming. We focus on clear conversations, helpful guidance and options that match what matters to you.",
propEyebrow:"EXPLORE OPPORTUNITIES", propTitle:"Featured properties", propSub:"Find the space that feels right<br>for your next move.",
filters:["All properties","Plots","Houses","Land"],
statementEyebrow:"A MORE PERSONAL PROPERTY JOURNEY", statementTitle:"Good decisions<br>start with <em>clarity.</em>",
whyEyebrow:"THE VALARNILAM APPROACH", whyTitle:"Built around your needs",
contactEyebrow:"LET'S FIND YOUR PLACE", contactTitle:"Your next move<br>starts with a <em>hello.</em>",
contactCopy:"Tell us what you're looking for. Our team will get back to you.",
labels:["Your name","Phone number","I'm interested in","A little more about what you need"],
options:["Buying a plot","Buying a house","Land enquiry","General enquiry"],send:"Send enquiry ↗",
placeholders:["Enter your name","Your mobile number","Preferred area, budget or questions (optional)"],
phoneLabel:"PHONE / WHATSAPP", locationLabel:"LOCATION", note:"Your enquiry will open in WhatsApp. Please press Send there.",
cardEnquire:"Enquire ↗"
},
ta: {
nav:["முகப்பு","சொத்துகள்","எங்களைப் பற்றி","ஏன் நாங்கள்","தொடர்புக்கு"],
heroEyebrow:"உங்கள் புதிய தொடக்கத்திற்கான இடம்", heroTitle:"உங்கள் இடத்தைத் தேர்ந்தெடுங்கள்<br><em>வளர்ச்சிக்காக.</em>",
heroCopy:"உங்கள் எதிர்காலத்திற்கான மனைகள் மற்றும் வீடுகளை நம்பிக்கையுடன் தேர்வு செய்யுங்கள்.",
explore:"சொத்துகளைப் பாருங்கள் ↗", talk:"எங்களைத் தொடர்பு கொள்ளுங்கள் →",
welcome:"VALARNILAM-க்கு வரவேற்கிறோம்", introTitle:"நிலத்தை விட மேலானது.<br><em>வாழ்க்கைக்கான அடித்தளம்.</em>",
introCopy:"சொத்து வாங்கும் முடிவு தெளிவாகவும் எளிமையாகவும் இருக்க வேண்டும். உங்கள் தேவைக்கு ஏற்ற வழிகாட்டுதலையும் தகவல்களையும் வழங்குவதே எங்கள் நோக்கம்.",
propEyebrow:"வாய்ப்புகளை ஆராயுங்கள்", propTitle:"முக்கிய சொத்துகள்", propSub:"உங்கள் அடுத்த கனவுக்கு ஏற்ற<br>இடத்தைக் கண்டறியுங்கள்.",
filters:["அனைத்தும்","மனைகள்","வீடுகள்","நிலம்"],
statementEyebrow:"உங்களுக்கான தனிப்பட்ட சொத்து பயணம்", statementTitle:"சரியான முடிவுகள்<br><em>தெளிவில் தொடங்கும்.</em>",
whyEyebrow:"VALARNILAM அணுகுமுறை", whyTitle:"உங்கள் தேவைகளை மையமாகக் கொண்டு",
contactEyebrow:"உங்கள் இடத்தைக் கண்டறிவோம்", contactTitle:"உங்கள் அடுத்த முயற்சி<br>ஒரு <em>வணக்கத்தில்</em> தொடங்கட்டும்.",
contactCopy:"உங்களுக்கு என்ன தேவை என்பதைப் பகிருங்கள். எங்கள் குழு உங்களைத் தொடர்புகொள்ளும்.",
labels:["உங்கள் பெயர்","தொலைபேசி எண்","உங்களுக்கு தேவையானது","மேலும் விவரங்கள்"],
options:["மனை வாங்க","வீடு வாங்க","நிலம் தொடர்பான விசாரணை","பொதுவான விசாரணை"],send:"விசாரணையை அனுப்புங்கள் ↗",
placeholders:["உங்கள் பெயரை உள்ளிடுங்கள்","உங்கள் கைபேசி எண்","விருப்பமான பகுதி, பட்ஜெட் அல்லது கேள்விகள்"],
phoneLabel:"தொலைபேசி / WHATSAPP", locationLabel:"இடம்", note:"உங்கள் விசாரணை WhatsApp-ல் திறக்கும். அங்கே Send அழுத்தவும்.",
cardEnquire:"விசாரிக்கவும் ↗"
}};
let lang="en";
const $=(s)=>document.querySelector(s), $$=(s)=>[...document.querySelectorAll(s)];
function translate(){
 const t=translations[lang];
 const nav=$$("#nav a"); nav.forEach((e,i)=>{if(t.nav[i])e.textContent=t.nav[i]});
 const set=(s,v)=>{const e=$(s);if(e)e.innerHTML=v};
 set(".hero .eyebrow",t.heroEyebrow);set(".hero h1",t.heroTitle);set(".hero-copy",t.heroCopy);
 const heroBtns=$$(".hero-actions a");if(heroBtns[0])heroBtns[0].innerHTML=t.explore.replace(" ↗",' <span>↗</span>');if(heroBtns[1])heroBtns[1].innerHTML=t.talk.replace(" →",' <span>→</span>');
 set(".intro .eyebrow",t.welcome);set(".intro h2",t.introTitle);set(".intro-copy",t.introCopy);
 const ph=$$(".properties .eyebrow");if(ph[0])ph[0].textContent=t.propEyebrow;set(".properties h2",t.propTitle);
 const ps=$$(".section-heading > p");if(ps[0])ps[0].innerHTML=t.propSub;
 $$(".filters button").forEach((e,i)=>e.textContent=t.filters[i]||e.textContent);
 const statement=$$(".statement .eyebrow");if(statement[0])statement[0].textContent=t.statementEyebrow;set(".statement h2",t.statementTitle);
 const why=$$(".why .eyebrow");if(why[0])why[0].textContent=t.whyEyebrow;set(".why h2",t.whyTitle);
 const contact=$$(".contact .eyebrow");if(contact[0])contact[0].textContent=t.contactEyebrow;set(".contact h2",t.contactTitle);
 const cp=$$(".contact-copy > p");if(cp[1])cp[1].textContent=t.contactCopy;
 $$(".enquiry-form label").forEach((e,i)=>e.textContent=t.labels[i]||e.textContent);
 $$("#interest option").forEach((e,i)=>e.textContent=t.options[i]||e.textContent);
 const btn=$('.enquiry-form button');if(btn)btn.innerHTML=t.send.replace(" ↗",' <span>↗</span>');
 const inputs=$$("#name,#phone,#message");inputs.forEach((e,i)=>e.placeholder=t.placeholders[i]||e.placeholder);
 const details=$$(".contact-detail span");if(details[0])details[0].textContent=t.phoneLabel;if(details[1])details[1].textContent=t.locationLabel;
 const note=$("#formNote");if(note)note.textContent=t.note;
 $$(".property-link").forEach(e=>e.textContent=t.cardEnquire);
 $("#langToggle").textContent=lang==="en"?"தமிழ்":"English";
 document.documentElement.lang=lang==="ta"?"ta":"en";
}
$("#langToggle").addEventListener("click",()=>{lang=lang==="en"?"ta":"en";translate()});
const observer=new MutationObserver(()=>{ $$(".property-link").forEach(e=>e.textContent=translations[lang].cardEnquire); });
const grid=$("#propertyGrid");if(grid)observer.observe(grid,{childList:true,subtree:true});
translate();
})();