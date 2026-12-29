'use strict';{
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I=p=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`; // tracés Lucide
const IC={back:I('<path d="m15 18-6-6 6-6"/>'),next:I('<path d="m9 18 6-6-6-6"/>'),plus:I('<path d="M5 12h14M12 5v14"/>'),minus:I('<path d="M5 12h14"/>'),check:I('<path d="M20 6 9 17l-5-5"/>'),trash:I('<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/>'),x:I('<path d="M18 6 6 18M6 6l12 12"/>'),edit:I('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),find:I('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),cam:I('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>'),img:I('<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>')};
const ENV=['Plafond','Murs','Portes','Poignées de porte','Sols','Siphon'];
// Équipements par zone, dans l'ordre de fréquence.
// clé : [nom, équipements courants, équipements plus rares, noms proposés]
const FROID='Étagères|Évaporateur|Échelle|Armoire négative|Armoire positive|Congélateur bahut',FROID2='Réfrigérateur|Table inox|Poubelle|Caisses de transport|Sonde de température';
const VEST='Casiers|Lavabo|WC|Douche|Poubelle',VEST2='Sèche-mains|Portant à linge|Étagères';
const TY={
rec:['Réception','Table inox|Sonde de température|Balance|Chariots|Poubelle|Lave-mains|Diable|Transpalette|Réfrigérateur|Étagères','Échelle|Plan de travail|Machine à café|Caisses de transport'],
dec:['Décartonnage, déboîtage','Plan de travail|Ouvre-boîte|Lave-mains|Poubelle|Chariots|Bac de plonge','Conteneur poubelle|Armoire à couteaux|Robot coupe|Échelle|Sonde de température'],
cfp:['Chambre froide positive',FROID,FROID2,'Fruits et légumes|BOF|Viande|Produits laitiers|Produits finis'],
cfj:['Chambre froide jour',FROID,FROID2],
cfn:['Chambre froide négative','Étagères|Évaporateur','Clayettes|Échelle|Armoire négative|Congélateur bahut|Sonde de température|Cellule de refroidissement'],
cel:['Cellule de refroidissement','Cellule de refroidissement|Sonde de température','Chariots|Échelle'],
eco:['Réserve sèche, économat','Étagères|Échelle','Plan de travail|Petit matériel|Chariots|Réfrigérateur|Congélateur|Congélateur bahut|Armoire positive|Meuble froid'],
leg:['Légumerie','Bac de plonge|Plan de travail|Éplucheuse|Essoreuse|Coupe-légumes|Poubelle|Lave-mains|Ouvre-boîte|Table de déboîtage|Robot, mixeur|Échelle|Étagères','Chariots|Bac de lavage|Réfrigérateur|Parmentière|Table inox|Meuble froid|Congélateur'],
prf:['Préparation froide','Plan de travail|Poubelle|Lave-mains|Batteur|Planche à découper|Balance|Robot, mixeur|Trancheur|Armoire à couteaux|Réfrigérateur|Bac de plonge|Chariots|Hachoir|Armoire positive|Cellule de refroidissement|Échelle','Cutter|Évaporateur|Frigo produits entamés|Table inox|Étagères|Robot coupe|Meuble froid|Congélateur|Évier'],
prc:['Préparation chaude','Plan de travail|Poubelle|Hotte et filtres|Four|Sauteuse, marmite|Friteuse|Lave-mains|Cellule de refroidissement|Chariots|Armoire à couteaux|Meuble chaud|Bain-marie|Armoire chaude|Batteur|Bac de plonge|Réfrigérateur|Piano de cuisson|Frigo produits entamés|Armoire positive|Étagères|Plancha','Échelle|Coupe-légumes|Micro-onde|Balance|Robot, mixeur|Plaque de cuisson|Salamandre|Planche à découper|Cuiseur à pâtes|Meuble froid'],
pat:['Pâtisserie','Plan de travail|Batteur|Four|Robot, mixeur|Cellule de refroidissement|Étagères','Table inox|Lave-mains|Poubelle|Balance|Réfrigérateur|Échelle'],
plb:['Plonge batterie','Bac de plonge|Poubelle|Chariots|Étagères|Lave-mains|Échelle|Lave-batterie|Zone de dérochage','Plan de travail|Évier|Granuldisk|Hotte et filtres|Armoire'],
lav:['Laverie, plonge automatique','Chariots|Lave-vaisselle|Tunnel de lavage|Zone de dérochage|Table de débarrassage|Poubelle|Lave-mains|Bac de plonge|Hotte et filtres|Étagères','Plan de travail|Lave-batterie|Armoire|Bac de lavage|Poubelle de tri|Conteneur compost|Échelle|Évier|Meuble à couverts'],
slf:['Self, distribution','Micro-onde|Vitrine froide|Bain-marie|Meuble chaud|Meuble froid|Réfrigérateur|Tables|Chaises|Fontaine à eau|Poubelle|Chariots|Meuble à couverts|Meuble à plateaux|Meuble à verres|Lave-mains|Échelle','Plaque vitrocéramique|Trancheur à pain|Table de débarrassage|Machine à café|Plan de travail|Salade bar|Vitrine chaude|Machine à pain|Armoire chaude|Poubelle de tri|Évier','Maternelle|Primaire|Collège|Lycée'],
sal:['Salle de restauration','Tables|Chaises|Micro-onde|Fontaine à eau|Bain-marie|Réfrigérateur|Poubelle|Chariots|Vitrine froide','Machine à café|Poubelle de tri|Table de tri|Échelle|Distributeur à plateaux|Meuble froid|Meuble chaud|Meuble à condiments|Salade bar|Évier'],
off:['Office','Lave-mains|Poubelle|Réfrigérateur|Plan de travail|Chariots|Bac de plonge|Échelle|Étagères|Armoire chaude','Trancheur à pain|Monte-charge|Sonde de température|Balance|Micro-onde|Machine à café|Meuble chaud|Évier'],
caf:['Cafétéria','Plan de travail|Machine à café|Fontaine à eau|Poubelle|Réfrigérateur|Micro-onde|Friteuse|Four|Meuble froid|Meuble chaud|Étagères|Armoire négative','Tables|Chaises|Congélateur bahut|Armoire positive|Évier|Échelle|Hotte et filtres|Plancha|Grill à panini|Vitrine froide|Vitrine chaude|Bac de plonge'],
prof:['Salle des professeurs','Tables|Chaises|Micro-onde|Machine à café|Poubelle|Fontaine à eau|Meuble chaud','Réfrigérateur|Vitrine froide|Meuble froid|Bain-marie|Meuble à condiments|Échelle|Salade bar|Évier'],
bur:['Bureau du chef','Tables|Chaises|Armoire|Poubelle','Étagères|Matériel informatique'],
vh:['Vestiaire homme',VEST,VEST2],
vf:['Vestiaire femme',VEST,VEST2],
wc:['Sanitaires','WC|Lavabo|Lave-mains|Poubelle|Douche','Urinoirs|Sèche-mains|Étagères|Casiers','Homme|Femme|Mixte|Élèves'],
pau:['Salle de pause','Tables|Chaises|Micro-onde|Machine à café|Poubelle','Réfrigérateur|Casiers|Évier'],
pe:['Local produits d\'entretien','Étagères|Armoire','Lave-mains|Chariots'],
dch:['Local déchets','Conteneur poubelle|Étagères','Poubelle de tri|Poubelle|Table de tri|Chariots'],
mat:['Local de stockage','Étagères|Échelle|Chariots','Armoire|Plan de travail|Armoire à couteaux|Robot, mixeur|Réfrigérateur|Petit matériel'],
lin:['Local linge','Armoire|Étagères','Casiers|Portant à linge'],
coul:['Couloir','Étagères|Réfrigérateur|Échelle|Poubelle','Lave-mains|Armoire négative|Plan de travail|Machine à café|Casiers'],
mc:['Monte-charge','Parois intérieures',''],
veh:['Véhicule de livraison','Parois intérieures|Caisses de transport','Chariots'],
lib:['Autre zone','Poubelle|Étagères|Plan de travail|Lave-mains|Chariots|Échelle','Tables|Chaises|Armoire|Réfrigérateur|Table inox']};
const GR=[['Réception et stockage','rec dec cfp cfn cfj cel eco'],['Préparation et plonge','leg prf prc pat plb lav'],['Service','slf sal caf off prof'],['Personnel','bur vh vf wc pau'],['Locaux','pe dch mat lin coul mc veh']];
// une zone écrite à la main reçoit les équipements de la bonne famille (le premier mot reconnu gagne)
const RE=[['veh',/vehicule|camion/],['mc',/monte.?charge/],['cel',/cellule/],['dec',/decarton|deboit/],['cfn',/negati|congel/],['cfj',/froide.*jour/],['dch',/dechet|poubelle|tri$|conteneur/],['cfp',/chambre froide|stockage froid|stockage fl\b|refriger|frigo|bocal|produits? (laitier|fini)|\bbof\b|boucherie/],['rec',/reception|livraison|envoi|depart|quai|allotis/],['vf',/vestiaire.*(femme|dame|fille)/],['vh',/vestiaire/],['wc',/sanitaire|toilette|\bwc\b|w\.c|douche|salle de bain/],['pe',/entretien|menage|chimi/],['eco',/reserve|economat|epicerie|boisson/],['leg',/legumerie/],['prof',/prof|reunion|enseignant/],['pau',/pause|repos/],['pat',/patisserie|boulang/],['prf',/prepa.*(froid|entree)|zone froide/],['prc',/prepa|cuisson|grillade|cuisine|production|plats? chaud/],['plb',/batterie|plonge manuelle/],['lav',/laverie|lavage|plonge|vaisselle|debarras/],['prf',/mise en bouche|traiteur/],['caf',/cafet|snack|sandwich|bistrot/],['off',/office/],['slf',/self|distribution|buffet/],['sal',/restaura|refectoir|repas|salle a manger|(grande|petite) salle/],['bur',/bureau/],['lin',/linge|lingerie|buanderie/],['mat',/stockage|rangement|materiel|export|technique|local/],['coul',/couloir|circulation|degagement/]];
const DET={'Ouvre-boîte':['Manuel','Électrique']};
const SITE=[['num','Numéro du site','text','numeric'],['nom','Nom du site'],['ville','Ville'],['par','Votre prénom et nom'],['date','Date de la visite','date']];
const SQ=['Centrale de désinfection','Monobrosse'];
const ESSAI=document.documentElement.hasAttribute('data-essai'),KEY=ESSAI?'visite-pdn-essai':'visite-pdn',app=$('app');
let S,undo,tm,seq=0,sure=null,pdf=null,find='',inst=null,last='';
const uid=p=>p+Date.now().toString(36)+(seq++)+Math.random().toString(36).slice(2,5);
const plural=(n,a,b)=>n+' '+(n>1?b||a+'s':a);
const flat=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const today=()=>{const d=new Date();return[d.getFullYear(),d.getMonth()+1,d.getDate()].map(v=>String(v).padStart(2,'0')).join('-')};
const fr=d=>(d||'').split('-').reverse().join('/');
const mk=(k,nom)=>({id:uid('z'),k,nom:nom||TY[k][0],env:[...ENV],eq:[],d:{},ph:[],note:'',ok:false});
const V=()=>S.v.find(v=>v.id===S.cur);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){return false}};
const name=v=>[v.site.num,v.site.nom].map(x=>x?.trim()).filter(Boolean).join(' ')||'Visite sans nom';
/* photos : gardées dans le téléphone (IndexedDB) */
const mem=new Map(),urls=new Map();
const idb=new Promise(r=>{try{const q=indexedDB.open('visite-pdn-photos',1);q.onupgradeneeded=()=>q.result.createObjectStore('p');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(e){r(null)}});
const tx=async(m,f)=>{const d=await idb;if(!d)return null;return new Promise(r=>{try{const q=f(d.transaction('p',m).objectStore('p'));q.onsuccess=()=>r(q.result??true);q.onerror=()=>r(null)}catch(e){r(null)}})};
const blobOf=async id=>{if(mem.has(id))return mem.get(id);const b=await tx('readonly',s=>s.get(id));if(b?.buf){const o=new Blob([b.buf],{type:'image/jpeg'});mem.set(id,o);return o}return null};
const urlOf=async id=>{if(urls.has(id))return urls.get(id);const b=await blobOf(id);if(!b)return'';const u=URL.createObjectURL(b);urls.set(id,u);return u};
async function shrink(file){let im;try{im=await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){im=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=URL.createObjectURL(file)})}
 const k=Math.min(1,1500/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
 return new Promise((r,j)=>c.toBlob(b=>b?r({b,w:c.width,h:c.height}):j(),'image/jpeg',.75))}
const fill=()=>document.querySelectorAll('img[data-p]').forEach(async i=>{const u=await urlOf(i.dataset.p);if(u)i.src=u});
const sweep=async()=>{const k=await tx('readonly',s=>s.getAllKeys());if(!Array.isArray(k))return;const u=new Set(S.v.flatMap(v=>v.z.flatMap(z=>z.ph.map(p=>p.id))));for(const id of k)if(!u.has(id))await tx('readwrite',s=>s.delete(id))};
/* contenu */
const seen=z=>z.eq;
/* ce qui manque : chaque élément porte le champ à ouvrir */
const DN={'Ouvre-boîte':'Ouvre-boîte manuel ou électrique'};
const bare=z=>!z.eq.length&&!z.vide;
const dmiss=z=>seen(z).filter(e=>DET[e]&&!z.d[e]?.trim());
const holes=z=>{const o=dmiss(z).map(e=>[DN[e],'d:'+e]);if(z.ok&&bare(z))o.push(['Aucun équipement coché','eq']);return o.length||z.ok?o:[['Zone à valider','']]};
const sholes=v=>SITE.filter(([k])=>!v.site[k]?.trim()).map(([k,l])=>[l,'s:'+k]);
const qholes=v=>[...SQ.filter(q=>v.sq[q]==null).map(q=>[q,'q:'+q]),...(v.sq[SQ[0]]===1&&!v.site.reg?.trim()?[['Réglage de la centrale','s:reg']]:[])];
const txt=h=>h.map(x=>x[0]).join(', ');
const JS={d:x=>`[data-o="${CSS.escape(x)}"]`,s:x=>'#s-'+x,q:x=>`[data-s="${CSS.escape(x)}"][data-v="1"]`,eq:()=>'#eq',n:()=>'#znom'};
/* empreinte du contenu envoyé : si elle change, la visite est à renvoyer */
const print=v=>JSON.stringify([SITE.map(([k])=>v.site[k]||''),v.site.reg||'',SQ.map(q=>v.sq[q]??null),v.relu||'',v.z.map(z=>[z.id,z.nom,z.ok,!!z.vide,[...z.env].sort(),[...z.eq].sort(),Object.keys(DET).map(e=>z.d[e]||''),z.note,z.ph.map(p=>p.id)])]);
const stale=v=>!!v.sent&&v.sig!==print(v);
const when=t=>new Date(t).toLocaleString('fr-FR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
const banner=v=>v.err?`<div class="warn"><b>Envoi non abouti</b><p>La visite est gardée sur ce téléphone, mais elle n'est pas partie.</p></div>`:stale(v)?`<div class="warn"><b>Modifiée après l'envoi, à renvoyer</b><p>La version envoyée le ${when(v.sent)} n'est plus à jour.</p></div>`:'';
let jump=null,ask=null,then='visite',busy=false;
const nph=v=>v.z.reduce((a,z)=>a+z.ph.length,0);
const eqs=z=>seen(z).map(e=>e+(z.d[e]?.trim()?' ('+z.d[e].trim()+')':DET[e]?' (à préciser : '+DET[e].join(' ou ').toLowerCase()+')':'')).join(', ');
const siteLines=v=>[...SQ.map(q=>[q,v.sq[q]==null?'à préciser':v.sq[q]?'oui':'non']),...(v.sq[SQ[0]]===1?[['Réglage de la centrale',v.site.reg?.trim()?v.site.reg.replace(/\s*%\s*$/,'')+' %':'à préciser']]:[]),['Relu avec',v.relu.trim()||'non précisé']];
const zoneLines=z=>{const no=ENV.filter(e=>!z.env.includes(e));return[['Surfaces',ENV.filter(e=>z.env.includes(e)).join(', ')||'aucune'],['Équipements',eqs(z)?eqs(z)+(z.vide?', aucun autre (confirmé)':''):z.vide?'aucun (confirmé)':'aucun'],...(no.length?[['Non présent',no.join(', ')]]:[]),...(z.note.trim()?[['Remarque',z.note.trim()]]:[])]};
const recap=v=>[`Visite PDN ${name(v)}, ${v.site.ville||'(ville ?)'}`,`Le ${fr(v.site.date)||'(date ?)'}${v.site.par?.trim()?' par '+v.site.par.trim():''}`,...siteLines(v).map(l=>l[0]+' : '+l[1]),...v.z.flatMap(z=>['',z.nom.toUpperCase()+(z.ok?'':' (zone non validée)'),...zoneLines(z).map(l=>l[0]+' : '+l[1]),...(z.ph.length?['Photos : '+z.ph.length]:[])])].join('\n');
/* reconnaissance des noms de zones et d'équipements */
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
const ident=t=>RE.find(r=>r[1].test(flat(t)))?.[0]||'lib';
const fam=k=>({vh:'v',vf:'v',cfp:'c',cfj:'c'})[k]||k;
const nrm=t=>flat(t).replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,' ').trim().split(' ').map(w=>w.length>3?w.replace(/[sx]$/,''):w).join(' ');
const VOC=[...new Set(Object.values(TY).flatMap(t=>[...t[1].split('|'),...t[2].split('|')]).filter(Boolean)),...ENV];
const SYN={'frigo':'Réfrigérateur','frigidaire':'Réfrigérateur','frigo produit entame':'Frigo produits entamés','lave main':'Lave-mains','poste de lavage des main':'Lave-mains','hotte':'Hotte et filtres','filtre':'Hotte et filtres','sauteuse':'Sauteuse, marmite','marmite':'Sauteuse, marmite','robot':'Robot, mixeur','mixeur':'Robot, mixeur','piano':'Piano de cuisson','fourneau':'Piano de cuisson','micro onde':'Micro-onde','microonde':'Micro-onde','micro ondes':'Micro-onde','toilette':'WC','cuvette':'WC','cafetiere':'Machine à café','percolateur':'Machine à café','fontaine':'Fontaine à eau','cellule':'Cellule de refroidissement','sonde':'Sonde de température','thermometre':'Sonde de température','bahut':'Congélateur bahut','etuve':'Armoire chaude','vitrine refrigeree':'Vitrine froide','casier':'Casiers','vestiaire':'Casiers','tire palette':'Transpalette','lave linge':'Lave-linge','grille et siphon':'Siphon','poignee':'Poignées de porte','eplucheuse a legume':'Éplucheuse','coupe legume':'Coupe-légumes','derochage':'Zone de dérochage','tunnel':'Tunnel de lavage','bac':'Bac de plonge','evier':'Évier','conteneur':'Conteneur poubelle','container':'Conteneur poubelle','machine a laver':'Lave-vaisselle','plaque':'Plaque de cuisson','plaque a induction':'Plaque de cuisson','gastro':'Étagères'};
delete SYN.gastro;
const KEYS=[...new Map([...VOC.map(e=>[nrm(e),e]),...Object.entries(SYN).map(([k,e])=>[nrm(k),e])])].sort((a,b)=>b[0].length-a[0].length);
const STOP=/^(deu|petit|petite|grand|grande|gro|grosse|plusieur|de|du|des|d|la|le|les|l|un|une|et|a|au|aux|en|avec|il|y|ai|est|deux|troi|quatre|cinq|six|\d+)$/;
/* « four, friteuse et plancha » : coche ce qui est connu, ajoute le reste tel quel */
const parse=(txt,z)=>{const own=lists(z).all,add=[];let left=[];for(const seg of txt.split(/[,;\n]|\set\s/i)){let s=' '+nrm(seg)+' ',n=0;if(!s.trim())continue;for(const[k,e]of KEYS)if(s.includes(' '+k+' ')){s=s.replace(' '+k+' ',' ');n++;add.push(e)}
 if(/ table /.test(s)){s=s.replace(' table ',' ');n++;add.push(own.includes('Tables')||!own.includes('Table inox')?'Tables':'Table inox')}
 const rest=s.trim().split(' ').filter(w=>w&&!STOP.test(w));if(!n)add.push(cap(seg.trim()));else if(rest.length)left.push(rest.join(' '))}return{add:[...new Set(add)],left:left.join(', ')}};
/* équipements affichés : courants, déjà ajoutés par vous dans ce type de zone, puis le reste sur demande */
let open=null;
const lists=z=>{const t=TY[z.k],A=t[1].split('|'),B=t[2]?t[2].split('|'):[],ap=Object.keys(S.ap?.[fam(z.k)]||{}).filter(e=>!A.includes(e)),P=[...A,...ap],R=B.filter(e=>!P.includes(e)),sel=z.eq.filter(e=>!P.includes(e)&&!R.includes(e)),full=open===z.id;return{all:[...P,...R],show:[...P,...(full?R:R.filter(e=>z.eq.includes(e))),...sel],more:full?0:R.filter(e=>!z.eq.includes(e)).length}};
const learn=z=>{if(z.k==='lib')return;const t=TY[z.k],m=(S.ap??={})[fam(z.k)]??={};for(const e in m)if(!z.eq.includes(e)&&--m[e]<1)delete m[e];for(const e of z.eq)if(!t[1].split('|').includes(e)&&!DET[e])m[e]=5};
/* PDF */
const W1=s=>String(s).normalize('NFC').replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/œ/g,'oe').replace(/Œ/g,'OE').replace(/[–—]/g,'-').replace(/…/g,'...').replace(/\u202f|\u2009/g,' ').replace(/[^\x09\x0a\x20-\x7e\xa0-\xff]/g,'');
async function makePdf(v){const d=new window.jspdf.jsPDF({unit:'mm',format:'a4',compress:true}),L=15,R=195,B=280;let y=0,lost=0;
 const need=h=>{if(y+h>B){d.addPage();y=18}},font=(b,s,c)=>{d.setFont('helvetica',b?'bold':'normal');d.setFontSize(s);d.setTextColor(...c)},K=[16,33,45],G=[80,97,110],O=[168,67,0],BL=[6,56,104];
 const line=(k,t,hot)=>{font(1,10.5,hot?O:G);const lab=W1(k)+' : ',x=L+d.getTextWidth(lab);font(0,10.5,hot?O:K);const first=d.splitTextToSize(W1(t),R-x),one=first[0]||'',rest=W1(t).slice(one.length).replace(/^\s+/,''),more=rest?d.splitTextToSize(rest,R-L):[];need(5);font(1,10.5,hot?O:G);d.text(lab,L,y);font(0,10.5,hot?O:K);d.text(one,x,y);y+=5;for(const m of more){need(5);d.text(m,L,y);y+=5}y+=.8};
 d.setFillColor(...BL);const ti=(font(1,20,[255,255,255]),d.splitTextToSize(W1(name(v)),R-L)),hh=27+ti.length*8;d.rect(0,0,210,hh,'F');font(0,11,[213,232,245]);d.text('BHE  |  Relevé de visite PDN',L,14);font(1,20,[255,255,255]);d.text(ti,L,23);font(0,11,[213,232,245]);d.text(W1([v.site.ville?.trim(),fr(v.site.date),v.site.par?.trim()].filter(Boolean).join('  |  ')),L,hh-6,{maxWidth:R-L});
 y=hh+10;siteLines(v).forEach(l=>line(l[0],l[1],l[1]==='à préciser'));line('Contenu',plural(v.z.length,'zone')+', '+plural(nph(v),'photo'));
 for(const z of v.z){need(z.ph.length?60:36);y+=5;d.setDrawColor(204,215,222);d.line(L,y-3,R,y-3);y+=4;font(1,14,BL);const h=d.splitTextToSize(W1(z.nom)+(z.ok?'':'  (zone non validée)'),R-L);d.text(h,L,y);y+=h.length*6+1;zoneLines(z).forEach(l=>line(...l));
  let row=[];const flush=()=>{if(!row.length)return;const H=Math.max(...row.map(i=>i.h));need(H+4);row.forEach((i,n)=>d.addImage(i.a,'JPEG',L+n*92,y,i.w,i.h,undefined,'NONE'));y+=H+4;row=[]};
  if(z.ph.length)y+=1;for(const p of z.ph){const b=await blobOf(p.id);if(!b){lost++;continue}const k=Math.min(88/p.w,80/p.h);row.push({a:new Uint8Array(await b.arrayBuffer()),w:p.w*k,h:p.h*k});if(row.length===2)flush()}flush()}
 const n=d.getNumberOfPages();for(let i=1;i<=n;i++){d.setPage(i);font(0,9,G);d.text(W1(name(v))+'  |  page '+i+' sur '+n,L,290)}
 d.setProperties({title:'Visite PDN '+W1(name(v))});const fn='Visite_PDN_'+flat(name(v)).replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,50)+'_'+(v.site.date||today())+'.pdf';
 return{file:new File([d.output('blob')],fn,{type:'application/pdf'}),pages:n,lost}}
/* morceaux d'écran */
const top=(t,to)=>`<header class="top"><div class="w"><button data-go="${to}" aria-label="Retour">${IC.back}</button><h2 tabindex="-1">${E(t)}</h2></div></header>`;
const foot=h=>`<div class="foot"><div class="w">${h}</div></div>`;
const yn=(q,v,at)=>`<div class="q"><span>${E(q)}</span><div class="yn" role="group" aria-label="${E(q)}"><button ${at} data-v="1" aria-pressed="${v===1}">Oui</button><button ${at} data-v="0" aria-pressed="${v===0}">Non</button></div></div>`;
const cell=(d,e,on)=>`<button data-${d}="${E(e)}" aria-pressed="${on}"><i>${IC.check}</i><span>${E(e)}</span></button>`;
const visit=v=>sure===v.id?`<div class="vr ask" role="alertdialog" aria-label="Supprimer ${E(name(v))}"><p tabindex="-1"><b>Supprimer ${E(name(v))} ?</b>${v.z.length?` ${plural(v.z.length,'zone')}${nph(v)?', '+plural(nph(v),'photo'):''}`:''}</p><div class="bar"><button data-a="nodel">Garder</button><button class="p" data-a="rmv" data-id="${v.id}">Supprimer</button></div></div>`:`<div class="vr"><button class="row" data-a="openv" data-id="${v.id}"><span><b>${E(name(v))}</b><small>${v.err?'<span class="m">Envoi non abouti, à renvoyer</span>':stale(v)?'<span class="m">Modifiée après l\'envoi, à renvoyer</span>':v.sent?'Envoyée le '+when(v.sent):fr(v.site.date)+', '+plural(v.z.length,'zone')+(nph(v)?', '+plural(nph(v),'photo'):'')}</small></span></button><button class="del" data-a="askv" data-id="${v.id}" aria-label="Supprimer ${E(name(v))}">${IC.trash}</button></div>`;
const alone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ios=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const install=()=>alone()||ESSAI?'':`<details><summary>Installer sur le téléphone${IC.next}</summary>${inst?`<button data-a="install">Installer l'application</button>`:ios()?`<p>Dans Safari : Partager, puis « Sur l'écran d'accueil ».</p>`:`<p>Dans Chrome : menu à trois points, puis « Installer l'application ».</p>`}</details>`;
/* dessin de l'accueil : les pièces se remplissent quand on y passe, les suivantes restent à découvrir */
const plan=`<svg class="plan" viewBox="0 0 375 212" role="img" aria-label="Plan d'une cuisine : réception, chambre froide, préparation chaude et plonge batterie"><path fill="#0d4a82" d="M-6 104h172v114H-6zM-6-6h172V96H-6zM174-6h164v132H174z"/><g fill="none" stroke="#50b0d1" stroke-width="2.5" stroke-dasharray="3 8" stroke-linecap="round" opacity=".8"><path d="M176 136h160v90H176zM347-6h50v232h-50z"/></g><path d="M124 100h32M170 38v32M236 130h32" stroke="#0d4a82" stroke-width="10"/><path d="M140 214V54h106" fill="none" stroke="#ff8c13" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><g fill="#fff"><circle cx="140" cy="156" r="13"/><circle cx="140" cy="54" r="13"/></g><path d="m134 156 4 5 8-9M134 54l4 5 8-9" fill="none" stroke="#063868" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="256" cy="54" r="19" fill="#ff8c13" opacity=".3"/><circle cx="256" cy="54" r="12" fill="#ff8c13" stroke="#fff" stroke-width="4"/><g fill="#fff" font-family="Archivo,Arial,sans-serif" font-size="15" font-weight="600"><text x="20" y="200">Réception</text><text x="20" y="84">Chambre froide</text><text x="188" y="114">Préparation chaude</text><text x="188" y="200" fill="#8fd0e6">Plonge batterie</text></g></svg>`;
const pickList=v=>{const q=find.trim(),f=flat(q),hit=k=>!f||flat(TY[k][0]).includes(f),b=k=>{const c=v.z.filter(z=>z.k===k).length;return`<button data-a="addz" data-k="${k}"><span>${TY[k][0]}</span>${c?`<em aria-label="${c} déjà relevée${c>1?'s':''}">${c}</em>`:''}</button>`},r=ident(q);
 return(f?`<button class="free" data-a="addlib">${IC.plus}<span><b>Ajouter « ${E(cap(q))} »</b><small>${r==='lib'?'Équipements courants':'Équipements : '+E(TY[r][0].toLowerCase())}</small></span></button>`:'')+GR.map(([g,ks])=>{const l=ks.split(' ').filter(hit);return l.length?`<h3 class="gh">${g}</h3><div class="g pick">${l.map(b).join('')}</div>`:''}).join('')};
const sugg=z=>{const s=nrm(($('xt')?.value||'').split(/[,;]/).pop());return s.length<2?'':VOC.filter(e=>!z.eq.includes(e)&&!ENV.includes(e)&&(' '+nrm(e)).includes(' '+s)).slice(0,4).map(e=>`<button data-a="pickx" data-x="${E(e)}">${E(e)}</button>`).join('')};
const W={
accueil(){const cur=S.v.filter(v=>!v.sent||v.err||stale(v)),old=S.v.filter(v=>!cur.includes(v)),on=cur.find(v=>v.id===S.cur)||cur[0];return`<div class="home"><div class="w"><img class="logo" src="logo.png" width="418" height="276" alt="BHE, Groupe Hedis"><h1 tabindex="-1">Visite PDN</h1></div>${plan}<div class="w">${on?`<button class="p big" data-a="openv" data-id="${on.id}">Reprendre ${E(name(on))}</button><button class="ghost" data-a="new">Commencer une autre visite</button>`:`<button class="p big" data-a="new">Commencer une visite</button>`}</div></div><main class="w" style="padding-bottom:40px">
${cur.length?`<h3 class="hh">À terminer</h3>${cur.map(visit).join('')}`:''}${old.length?`<h3 class="hh">Envoyées</h3>${old.map(visit).join('')}`:''}${install()}${ESSAI?`<p class="ex">Lien d'essai avec une visite fictive. N'y mettez pas de données de clients.</p>`:''}</main>`},
site(v){const f=([k,l,t,m])=>`<label class="i">${l}<input id="s-${k}" data-k="${k}" type="${t||'text'}" ${m?`inputmode="${m}"`:''} autocomplete="off" value="${E(v.site[k])}"></label>`;return top('Le site','visite')+`<main class="w"><div class="f2">${SITE.map(f).join('')}</div><h3 class="hh">Matériel du site</h3>${SQ.map(q=>yn(q,v.sq[q],`data-s="${q}"`)).join('')}${v.sq[SQ[0]]===1?`<label class="i">Réglage de la centrale, en %<input id="s-reg" data-k="reg" inputmode="decimal" autocomplete="off" value="${E(v.site.reg)}"></label>`:''}</main>`+foot(`<button class="p big" data-go="visite">Revenir à la visite</button>`)},
visite(v){const nos=sholes(v).length+qholes(v).length,named=v.site.num?.trim()||v.site.nom?.trim();return`<header class="top"><div class="w"><button data-go="accueil" aria-label="Retour à l'accueil">${IC.back}</button><button class="site" data-go="site"><span><b>${named?E(name(v)):'Nouvelle visite'}</b><small class="${nos?'or':''}">${nos?(named?plural(nos,'réponse')+' à compléter':'Site à renseigner'):E([v.site.ville,fr(v.site.date)].filter(Boolean).join(', '))}</small></span><u>${named?'Modifier':'Remplir'}</u></button></div></header><main><h2 class="sr" tabindex="-1">Visite ${E(name(v))}</h2><div class="w">${banner(v)}</div>
${v.z.length?`<ol class="path">${v.z.map((z,i)=>{const h=holes(z),done=z.ok&&!h.length;return`<li class="${done?'':'todo'}"><button data-go="zone-${z.id}"><i aria-hidden="true">${i+1}</i><span><b>${E(z.nom)}</b><small>${E(seen(z).join(', '))||'Aucun équipement'}</small>${h.length?`<small class="m">${z.ok?E(txt(h)):'À valider'}</small>`:''}</span>${z.ph.length?`<em aria-label="${plural(z.ph.length,'photo')}">${IC.cam}${z.ph.length}</em>`:''}${done?`<span class="v" role="img" aria-label="Validée">${IC.check}</span>`:IC.next}</button></li>`}).join('')}</ol>`:`<p class="none">Aucune zone relevée</p>`}</main>`
+foot(v.z.length?`<div class="bar"><button data-go="fin">${stale(v)||v.err?'Renvoyer':'Terminer'}</button><button class="p" data-a="pick">${IC.plus}Nouvelle zone</button></div>`:`<button class="p big" data-a="pick">${IC.plus}Ajouter une zone</button>`)},
ajout(v){return top('Nouvelle zone','visite')+`<main><div class="w"><div class="find">${IC.find}<input id="find" type="search" enterkeyhint="done" autocomplete="off" aria-label="Chercher une zone ou écrire son nom" placeholder="Chercher ou écrire un nom" value="${E(find)}"></div></div><div id="pick">${pickList(v)}</div></main>`},
zone(v,z){const t=TY[z.k],nm=t[3]?t[3].split('|'):null,base=t[0].split(',')[0].replace(' positive',''),full=n=>base+' '+(n==='BOF'?n:n.charAt(0).toLowerCase()+n.slice(1)),{show,more}=lists(z),like=z.eq.length||z.ok?[]:v.z.filter(q=>q!==z&&fam(q.k)===fam(z.k)&&q.eq.length).slice(-3);
return`<header class="top"><div class="w"><button data-go="visite" aria-label="Retour à la visite">${IC.back}</button><h2 class="sr" tabindex="-1">${E(z.nom)}</h2><input id="znom" class="name" aria-label="Nom de la zone" enterkeyhint="done" autocomplete="off" value="${E(z.nom)}"></div>${nm?`<div class="names" role="group" aria-label="Noms courants">${nm.map(n=>`<button data-n="${E(full(n))}" aria-pressed="${z.nom===full(n)}">${n}</button>`).join('')}</div>`:''}</header><main>
${like.length?`<div class="like"><span>Même équipement que</span>${like.map(q=>`<button data-a="same" data-id="${q.id}">${E(q.nom)}</button>`).join('')}</div>`:''}
${z.ph.length?`<div class="ph">${z.ph.map((p,n)=>`<figure><img data-p="${p.id}" alt="Photo ${n+1}, ${E(z.nom)}"><button data-a="delph" data-id="${p.id}" aria-label="Retirer la photo ${n+1}">${IC.x}</button></figure>`).join('')}</div>`:''}
<div class="gh"><h3>Surfaces</h3><span>Désélectionner si non présent</span></div><div class="g off">${ENV.map(e=>cell('e',e,z.env.includes(e))).join('')}</div>
<div class="gh"><h3 id="eq" tabindex="-1">Équipements</h3><span>${z.eq.length?plural(z.eq.length,'sélectionné'):''}</span></div><div class="g">${show.map(e=>cell('q',e,z.eq.includes(e))).join('')}${more?`<button class="more" data-a="more">${IC.plus}<span>${plural(more,'autre')}</span></button>`:''}</div>
<div class="w">${z.eq.filter(e=>DET[e]).map(e=>`<div class="q"><span>${E(e)}</span><div class="yn" role="group" aria-label="${E(e)}">${DET[e].map(o=>`<button data-o="${E(e)}" data-v="${o}" aria-pressed="${z.d[e]===o}">${o}</button>`).join('')}</div></div>`).join('')}
<div class="add"><input id="xt" aria-label="Écrire ou dicter des équipements" enterkeyhint="done" autocomplete="off" autocapitalize="sentences" placeholder="Écrire ou dicter : four, friteuse…"><button data-a="addx">Ajouter</button></div><div id="sg" class="sg"></div>
<h3 class="hh">Remarque</h3><textarea id="note" aria-label="Remarque" placeholder="Remarque sur la zone">${E(z.note)}</textarea><label class="btn wide">${IC.img}Ajouter des photos de la galerie<input type="file" id="gal" accept="image/*" multiple></label>
<div class="ends"><button class="l" data-a="dup">Dupliquer la zone</button><button class="l" data-a="delz">Retirer la zone</button></div></div></main>`+foot(ask===z.id?`<div role="alertdialog" aria-labelledby="askt"><p id="askt" tabindex="-1" class="askt"><b>Aucun équipement coché.</b> Confirmez-vous qu'il n'y en a pas dans cette zone ?</p><div class="bar"><button data-a="noask">Revenir</button><button class="p" data-a="okvide">Oui, aucun</button></div></div>`:`<div class="bar"><label class="btn cam">${IC.cam}Photo<input type="file" id="cam" accept="image/*" capture="environment"></label><button data-a="ok">Valider</button><button class="p" data-a="okn">Zone suivante</button></div>`)},
fin(v){const m=[...sholes(v),...qholes(v)],zs=v.z.map(z=>[z,holes(z)]).filter(x=>x[1].length),n=m.length+zs.reduce((a,x)=>a+x[1].length,0),li=(to,h,t)=>`<button class="row" data-go="${to}" data-j="${E(h[0][1])}"><span><b>${E(t)}</b><small class="m">${E(txt(h))}</small></span>${IC.next}</button>`;return top('Relire la visite','visite')+`<main class="w">${banner(v)}
<h2 class="big2">${n?plural(n,'point')+' à compléter':v.relu.trim()?'Tout est rempli':'Zones complètes'}</h2>${n?`${m.length?li('site',m,'Le site'):''}${zs.map(([z,h])=>li('zone-'+z.id,h,z.nom)).join('')}`:`<p class="s">${plural(v.z.length,'zone')}, ${plural(nph(v),'photo')}${v.relu.trim()?'.':'. Il reste à indiquer avec qui vous avez relu.'}</p>`}
<label class="i" style="margin-top:22px">Relu avec (nom et fonction)<input id="relu" autocomplete="off" placeholder="Responsable du site" value="${E(v.relu)}"></label>
<details><summary>Voir le récapitulatif${IC.next}</summary><pre>${E(recap(v))}</pre></details>
<div class="ends"><button class="l" data-a="delv">${sure===v.id?'Confirmer la suppression':'Supprimer cette visite'}</button></div></main>`+foot(`<button class="p big" data-go="envoi">Préparer l'envoi</button>`)},
envoi(v){const p=pdf&&pdf.id===v.id?pdf:null,can=p?.file&&navigator.canShare?.({files:[p.file]}),mo=p?.file?(p.file.size/1048576):0;return top('Envoyer la visite','fin')+`<main class="w">${!p?'<div class="start"><h2>Préparation du PDF…</h2><p>Quelques secondes si vous avez beaucoup de photos.</p></div>':p.err?`<div class="warn"><b>Le PDF n'a pas pu être créé</b><p>Votre visite est gardée. Réessayez, ou copiez le texte.</p></div><button class="big" style="margin-top:16px" data-a="retry">Réessayer</button>`:`<div class="file"><span class="pdf">PDF</span><span><b>${E(name(v))}</b><span class="s">${plural(v.z.length,'zone')}${nph(v)?', '+plural(nph(v),'photo'):''}, ${mo<.1?'moins de 0,1':mo.toFixed(1).replace('.',',')}\u00a0Mo</span></span></div>
${p.lost?`<div class="warn"><b>${plural(p.lost,'photo')} introuvable${p.lost>1?'s':''}</b><p>Reprenez-la avant d'envoyer.</p></div>`:''}${mo>20?`<div class="warn"><b>Fichier lourd</b><p>Préférez WhatsApp : certaines messageries refusent plus de 20 Mo.</p></div>`:''}
${ESSAI?`<div class="warn"><b>Lien d'essai</b><p>Ici, vous pouvez seulement enregistrer le PDF. Dans l'application installée, ce bouton ouvre Mail ou WhatsApp avec le PDF joint.</p></div>`:can?``:`<p style="margin-top:20px">Ce navigateur ne sait pas joindre le fichier tout seul. Enregistrez le PDF, puis joignez-le à votre message.</p><a class="btn" href="mailto:?subject=${encodeURIComponent('Visite PDN '+name(v))}">Ouvrir un mail</a><a class="btn" href="https://wa.me/?text=${encodeURIComponent('Visite PDN '+name(v))}" target="_blank" rel="noopener">Ouvrir WhatsApp</a>`}`}
<div class="ends">${p?.file&&can?'<button class="l" data-a="dl">Enregistrer le PDF</button>':''}<button class="l" data-a="copy">Copier le texte</button></div></main>`+(p?.file?foot(can?`${v.err?`<div class="fail" role="alert"><b>La visite n'est pas partie.</b> ${E(v.err.m)}</div>`:''}<button class="p big" data-a="share" ${busy?'disabled':''}>${busy?'Ouverture…':v.err?'Réessayer':stale(v)?'Renvoyer par mail ou WhatsApp':'Envoyer par mail ou WhatsApp'}</button>`:'<button class="p big" data-a="dl">Enregistrer le PDF</button>'):'')},
envoyee(v){return`<div class="done"><div class="w"><i>${IC.check}</i><h2 tabindex="-1">PDF transmis</h2><p>L'envoi se termine dans Mail ou WhatsApp.</p><button class="p big" data-go="accueil">Terminer</button><button class="l" data-go="envoi">Envoyer à nouveau</button></div></div>`}};
async function build(){const v=V(),id=v.id,k=JSON.stringify(v.z)+JSON.stringify([v.site,v.sq,v.relu]);if(pdf?.id===id&&pdf.k===k&&!pdf.err)return;pdf=null;draw(1);let r;try{r={id,k,...await makePdf(v)}}catch(e){console.error(e);r={id,k,err:1}}pdf=r;if(last==='envoi'&&S.cur===id)draw(1)}
/* une vue par #nom, pour que le bouton retour du téléphone marche */
function draw(keep){const h=location.hash.slice(1)||'accueil',v=V();let n=h,z=null;if(h.startsWith('zone-')){z=v?.z.find(q=>q.id===h.slice(5));n=z?'zone':'visite'}if(!Object.hasOwn(W,n)||(!v&&n!=='accueil')||(['fin','envoi','envoyee'].includes(n)&&!v.z.length))n='accueil';if(n==='accueil')S.v=S.v.filter(v=>!blank(v));
 const y=scrollY,same=h===last,last0=last,kx=same&&$('xt')?.value;last=h;app.innerHTML=W[n](v,z);if(kx&&$('xt'))$('xt').value=kx;fill();const from=last0.startsWith('zone-')&&n==='visite'&&app.querySelector(`[data-go="${last0}"]`);if(same||keep)scrollTo(0,y);else if(from)from.scrollIntoView({block:'center'});else{scrollTo(0,0);app.querySelector('h1,h2')?.focus({preventScroll:true})}const fo=app.querySelector('.foot'),mn=app.querySelector('main');if(fo&&mn)mn.style.paddingBottom=fo.offsetHeight+48+'px';$('toast').style.bottom=fo?fo.offsetHeight+12+'px':'calc(16px + env(safe-area-inset-bottom))';if(app.querySelector('.fail,[role=alertdialog]'))$('toast').hidden=true;if(jump){const[a,b]=jump.split(':'),e=app.querySelector(JS[a](b));jump=null;if(e){e.scrollIntoView({block:'center'});e.focus({preventScroll:true})}}if(!save())toast('Mémoire du téléphone pleine : envoyez cette visite avant de fermer.');if(n==='envoi'&&!same)build()}
const go=h=>{sure=null;if(location.hash.slice(1)===h)draw();else location.hash=h};
addEventListener('hashchange',()=>{ask=sure=null;draw()});
const Zc=()=>location.hash.startsWith('#zone-')?V()?.z.find(z=>z.id===location.hash.slice(6)):null;
const snap=()=>{undo=JSON.stringify(S)},toast=(t,u)=>{const b=$('toast');b.firstChild.textContent=t;b.lastChild.hidden=!u;b.hidden=false;clearTimeout(tm);tm=setTimeout(()=>b.hidden=true,u?6000:2200)};
$('toast').lastChild.onclick=()=>{S=JSON.parse(undo);$('toast').hidden=true;draw(1)};
const uniq=n=>{const u=new Set(V().z.map(z=>flat(z.nom)));if(!u.has(flat(n)))return n;let i=2;while(u.has(flat(n+' '+i)))i++;return n+' '+i};
// suppression annulable : les photos ne sont effacées qu'après le délai d'annulation
const rmVisit=v=>{snap();S.v=S.v.filter(q=>q!==v);if(S.cur===v.id)S.cur=null;go('accueil');toast(name(v)+' : supprimée',1);setTimeout(sweep,8000)};
// une visite ouverte où rien n'a été noté n'est pas gardée
const blank=v=>!v.z.length&&!v.sent&&!v.err&&!v.relu.trim()&&!Object.keys(v.sq).length&&['num','nom','ville','reg'].every(k=>!v.site[k]?.trim());
const tg=(a,v)=>a.includes(v)?a.splice(a.indexOf(v),1):a.push(v);
const enter=z=>{V().z.push(z);find='';save();location.replace('#zone-'+z.id)}; // l'écran de choix ne reste pas dans l'historique
const A={
 new(){const v={id:uid('v'),site:{date:today(),par:S.v[0]?.site.par||''},sq:{},relu:'',z:[],sent:0};S.v.unshift(v);S.cur=v.id;navigator.storage?.persist?.().catch(()=>{});go('visite')},
 openv(b){S.cur=b.dataset.id;go('visite')},
 pick(){find='';go('ajout')},
 addz(b){const k=b.dataset.k;enter(mk(k,uniq(TY[k][0])))},
 addlib(){const t=find.trim();if(t)enter(mk(ident(t),uniq(cap(t))))},
 addx(){const z=Zc(),t=$('xt').value.trim();if(!t)return $('xt').focus();const{add,left}=parse(t,z),nw=add.filter(e=>ENV.includes(e)?!z.env.includes(e):!z.eq.includes(e));nw.forEach(e=>(ENV.includes(e)?z.env:z.eq).push(e));z.vide=false;ask=null;draw(1);$('xt').value=left;$('xt').focus({preventScroll:true});toast((nw.length?nw.join(', ')+' : ajouté'+(nw.length>1?'s':''):'Déjà sélectionné')+(left?'. À vérifier : '+left:''))},
 pickx(b){const z=Zc(),i=$('xt'),p=i.value.split(/[,;]/);p.pop();const keep=p.join(',').trim();z.eq.push(b.dataset.x);z.vide=false;ask=null;draw(1);$('xt').value=keep?keep+', ':'';$('xt').focus({preventScroll:true})},
 more(){open=Zc().id;draw(1)},
 same(b){const z=Zc(),q=V().z.find(q=>q.id===b.dataset.id);snap();z.eq=[...q.eq];z.env=[...q.env];z.d={...q.d};draw(1);toast('Repris de '+q.nom,1)},
 delph(b){const z=Zc();snap();z.ph=z.ph.filter(p=>p.id!==b.dataset.id);draw(1);toast('Photo retirée',1)},
 dup(){const v=V(),z=Zc(),c={...JSON.parse(JSON.stringify(z)),id:uid('z'),nom:uniq(z.nom.replace(/ \d+$/,'')),ph:[],note:'',ok:false};v.z.splice(v.z.indexOf(z)+1,0,c);save();jump='n';location.replace('#zone-'+c.id);toast('Copie créée')},
 delz(){const v=V(),z=Zc();snap();v.z=v.z.filter(q=>q!==z);go('visite');toast(z.nom+' : retirée',1)},
 noask(){ask=null;jump='eq';draw(1)},okvide(){Zc().vide=true;ask=null;A.val(then)},
 ok(){A.val('visite')},okn(){A.val('ajout')},
 val(to){const z=Zc();if($('xt').value.trim()){A.addx();if($('xt').value.trim())return}if(bare(z)){ask=z.id;then=to;draw(1);$('askt').focus({preventScroll:true});return}
  z.ok=true;learn(z);find='';go(to);toast(z.nom+' : validée')},
 async copy(){try{await navigator.clipboard.writeText(recap(V()));toast('Texte copié')}catch(e){toast('Copie refusée par le téléphone')}},
 retry(){pdf=null;build()},
 async dl(){if(ESSAI){try{const d=await window.claude?.use('downloads');if(!d)throw 0;await d.save({filename:pdf.file.name,data:pdf.file});toast('PDF enregistré')}catch(e){toast("Le PDF n'a pas été enregistré")}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(pdf.file);a.download=pdf.file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);const v=V();if(!navigator.canShare?.({files:[pdf.file]})){v.sent=Date.now();v.sig=print(v);delete v.err;save()}toast('PDF enregistré dans les téléchargements')},
 async share(){const v=V(),f=pdf?.file;if(busy||!f)return;const sig=print(v);busy=true;
  try{const q=navigator.share({files:[f],title:'Visite PDN '+name(v)});draw(1);await q;busy=false;v.sent=Date.now();v.sig=sig;delete v.err;save();go('envoyee')}
  catch(e){busy=false;if(e.name!=='AbortError')v.err={t:Date.now(),m:"Le téléphone n'a pas pu ouvrir le partage. Elle est gardée. Vous pouvez aussi enregistrer le PDF et le joindre à votre message."};draw(1)}},
 async install(){if(!inst)return;inst.prompt();await inst.userChoice;inst=null;draw(1)},
 askv(b){sure=b.dataset.id;draw(1);app.querySelector('.ask p')?.focus({preventScroll:true});app.querySelector('.ask')?.scrollIntoView({block:'nearest'})},nodel(){sure=null;draw(1)},rmv(b){rmVisit(S.v.find(v=>v.id===b.dataset.id))},
 delv(){const v=V();if(sure!==v.id){sure=v.id;return draw(1)}rmVisit(v)}};
const noundo=()=>{if(!$('toast').hidden&&!$('toast').lastChild.hidden)$('toast').hidden=true};
app.addEventListener('input',noundo);
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;noundo();const d=b.dataset;if(d.go){jump=d.j||null;return go(d.go)}if(d.a)return A[d.a](b);
 const v=V(),z=Zc();let f;if(d.s){v.sq[d.s]=+d.v;f=`[data-s="${CSS.escape(d.s)}"][data-v="${d.v}"]`}else if(!z)return;
 else if(d.e){tg(z.env,d.e);f=`[data-e="${d.e}"]`}else if(d.o){z.d[d.o]=d.v;f=`[data-o="${CSS.escape(d.o)}"][data-v="${d.v}"]`}else if(d.n){z.nom=d.n;f=`[data-n="${CSS.escape(d.n)}"]`}else if(d.q){z.vide=false;ask=null;tg(z.eq,d.q);f=`[data-q="${CSS.escape(d.q)}"]`}else return;
 draw(1);app.querySelector(f)?.focus({preventScroll:true})});
app.addEventListener('input',e=>{const t=e.target,v=V(),z=Zc();if(t.type==='file'||!v)return;if(t.id==='find'){find=t.value;$('pick').innerHTML=pickList(v);return}if(t.dataset.k)v.site[t.dataset.k]=t.value;else if(t.id==='relu')v.relu=t.value;else if(z){if(t.id==='xt'){$('sg').innerHTML=sugg(z);return}if(t.id==='note')z.note=t.value;else if(t.id==='znom'){z.nom=t.value.trim()||TY[z.k][0];app.querySelector('h2').textContent=z.nom}}save()});
// une zone renommée prend les équipements de sa nouvelle famille, sans perdre ce qui est coché
app.addEventListener('focusout',e=>{const z=Zc();if(e.target.id!=='znom'||!z)return;const k=ident(z.nom);if(k!=='lib'&&fam(k)!==fam(z.k)){z.k=k;setTimeout(()=>{if(Zc()!==z)return;const i=document.activeElement?.id;draw(1);i&&$(i)?.focus({preventScroll:true})},300)}});
app.addEventListener('change',async e=>{const t=e.target;if(t.type!=='file')return;const z=Zc(),fs=[...t.files];t.value='';if(!z||!fs.length)return;toast(fs.length>1?'Ajout des photos…':'Ajout de la photo…');let bad=0,vol=0;
 for(const f of fs)try{const{b,w,h}=await shrink(f),id=uid('p');mem.set(id,b);const buf=await b.arrayBuffer();if(!await tx('readwrite',s=>s.put({buf},id)))vol=1;z.ph.push({id,w,h});save()}catch(x){bad++}
 draw(1);const n=fs.length-bad;toast(bad?plural(bad,'photo')+' illisible'+(bad>1?'s':'')+', non ajoutée'+(bad>1?'s':''):vol?'Photo ajoutée. Envoyez la visite avant de fermer : ce téléphone ne la garde pas.':plural(n,'photo ajoutée','photos ajoutées'))});
app.addEventListener('keydown',e=>{if(e.key!=='Enter')return;if(e.target.id==='find'){e.preventDefault();const f=flat(find.trim()),k=Object.keys(TY).find(k=>k!=='lib'&&flat(TY[k][0]).startsWith(f)&&$('pick').querySelectorAll('[data-a=addz]').length===1);f&&(k?A.addz({dataset:{k}}):A.addlib())}else if(e.target.id==='xt')A.addx()});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;if(last==='accueil')draw(1)});
addEventListener('appinstalled',()=>{inst=null;if(last==='accueil')draw(1)});
const demo=()=>{const a=mk('rec'),b=mk('cfp','Chambre froide viande'),c=mk('prc');a.eq=['Table inox','Sonde de température','Balance','Lave-mains'];a.ok=true;b.env=ENV.filter(e=>e!=='Siphon');b.eq=['Étagères','Évaporateur'];b.ok=true;c.eq=['Plan de travail','Hotte et filtres','Four','Friteuse','Lave-mains'];S.vu=1;S.v=[{id:uid('v'),site:{num:'000',nom:'Collège exemple',ville:'Lyon',par:'',date:today()},sq:{},relu:'',z:[a,b,c],sent:0}]};
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S?.v)S={v:[],cur:null};S.v.forEach(v=>{v.z.forEach(z=>{if(!z.r)return;if(z.r.Siphon!==0&&!z.env.includes('Siphon'))z.env.push('Siphon');for(const q in z.r)if(q!=='Siphon'&&z.r[q]===1){const e=q==='Échelles'?'Échelle':q;z.eq.includes(e)||z.eq.push(e)}delete z.r});v.z.forEach(z=>{if(z.x){z.eq=[...new Set([...z.eq,...z.x.map(e=>KEYS.find(([k])=>k===nrm(e))?.[1]||e)])];delete z.x}for(const e in z.d)if(!DET[e]||!DET[e].includes(z.d[e]))delete z.d[e];if(z.k==='dech')z.k='dch';if(!TY[z.k]||z.k==='lib')z.k=ident(z.nom)});if(v.sent&&!v.sig)v.sig=print(v)});if(ESSAI&&!S.v.length&&!S.vu)demo();draw();sweep();
if(!ESSAI&&'serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
}
