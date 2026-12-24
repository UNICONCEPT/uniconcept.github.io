const WA="21655637833",EMAIL="contact@uniconcept.tn";
const OFFERS=[
["Pack Découverte","5,400 DT / colis","1 à 100 colis/mois · -10% · Retour 2,700 DT"],
["Pack Business","4,400 DT / colis","101 à 500 colis/mois · -20% · Retour 1,600 DT"],
["Pack Pro","3,500 DT / colis","+500 colis/mois · -30% · Retour gratuit"],
["Colis lourd / encombrant","10–15 DT TTC","5 à 30 kg : électroménager, cartons, équipements"],
["Marchandises Grand Tunis","Dès 35 DT TTC","Véhicule complet, porte-à-porte direct"],
["Transport inter-régions","Sur devis","Affrètement dédié, 24 gouvernorats"]];
let chosen=null,clientType="—";
function setClient(t){clientType=t;recap();document.getElementById("choix").scrollIntoView({behavior:"smooth"})}
const box=document.getElementById("choices");
OFFERS.forEach((o,i)=>{const b=document.createElement("button");b.className="choice"+(i<3?" pack pack"+(i+1):"");
const d=o[2].split("·").map(s=>s.trim());
b.innerHTML=i<3?`<div class="pack-name"><span>Pack</span> ${o[0].replace("Pack ","")}</div><div class="badge">${d[1]}</div><div class="price">${o[1]}</div><p class="vol">${d[0]}</p><p>${d[2]}</p>`
:`<h3>${o[0]}</h3><div class="price">${o[1]}</div><p>${o[2]}</p>`;
b.onclick=()=>{chosen=o;document.querySelectorAll(".choice").forEach((c,j)=>c.classList.toggle("selected",j===i));recap();
document.getElementById("parcours").scrollIntoView({behavior:"smooth"})};box.appendChild(b)});
const v=id=>document.getElementById(id).value.trim();
function rows(){return[["Client",clientType],["Formule",chosen?chosen[0]:"À choisir ci-dessus"],["Tarif",chosen?chosen[1]:"—"],
["Trajet",(v("depart")||"—")+" → "+(v("destination")||"—")],
["Date / horaire",(v("date")||"À convenir")+" · "+v("horaire")],
["Chargement",v("charge")+(v("quantite")?" · "+v("quantite"):"")],
["Inclus",[...document.querySelectorAll(".opt.free:checked")].map(o=>o.value).join(", ")||"—"],
["Suppléments",[...document.querySelectorAll(".opt.paid:checked")].map(o=>o.value).join(", ")||"Aucun"],
["Nom / Société",v("nom")||"—"],["Téléphone",v("telephone")||"—"],["Détails",v("details")||"—"]]}
function recap(){document.getElementById("recap").innerHTML=rows().map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join("")}
document.querySelectorAll("#form input,#form select,#form textarea").forEach(e=>e.addEventListener("input",recap));recap();
function valid(){if(!chosen){alert("Choisissez d'abord votre formule.");document.getElementById("choix").scrollIntoView({behavior:"smooth"});return false}
for(const id of["depart","destination","nom","telephone"])if(!v(id)){alert("Merci de remplir départ, destination, nom et téléphone.");return false}
if(!document.getElementById("confirm").checked){alert("Cochez la case de validation.");return false}return true}
function msg(){return "Bonjour UNICONCEPT,\n\nJe valide ma demande :\n"+rows().map(r=>r[0]+" : "+r[1]).join("\n")+"\n\nMerci de confirmer tarif final et disponibilité."}
function sendWA(){if(valid())open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg()),"_blank")}
function sendEmail(){if(valid())location.href="mailto:"+EMAIL+"?subject="+encodeURIComponent("Validation demande UNICONCEPT")+"&body="+encodeURIComponent(msg())}
