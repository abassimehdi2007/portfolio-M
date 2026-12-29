const apps=[
['GoLivreur','routes.jpg','account.jpg','Du retrait à la livraison','Le livreur accepte une commande, retrouve les étapes sur Google Maps et confirme la livraison. Son historique conserve la distance et la durée de chaque trajet.','Itinéraire et commande','Connexion et inscription'],
['HydroDay','7.png','8.png','Une journée, verre après verre','Un appui suffit pour ajouter un verre. L’utilisateur ajuste son objectif, programme ses rappels et suit ses progrès sur sept jours en français, en arabe ou en anglais.','Suivi quotidien','Objectifs et bilan hebdomadaire'],
['TintCheck','15.png','16.png','La teinte des vitres en photo','À partir d’une photo, le modèle classe la teinte de la vitre sur le téléphone. Le résultat peut être exporté en PDF. Le taux de transmission lumineuse est simulé à des fins pédagogiques.','Résultat de l’analyse','Guide de prise de vue']]
const el=id=>document.getElementById(id), modal=el('shot').closest('dialog')
let project=0,page=0
const phone=i=>'<img class="screen a'+i+'" src="'+apps[i][1]+'" alt="'+apps[i][0]+'">'
function show(n){
 page=(n+2)%2
 const app=apps[project]
 el('caption').textContent=app[0]+' · '+app[5+page]
 el('shot').src=app[1+page];el('shot').alt=app[5+page]
 el('count').textContent=(page+1)+' / 2'
}
function openGallery(i){project=i;show(0);modal.showModal()}
apps.forEach(([name,img,extra,title,body],i)=>{
 const card=document.createElement('article')
 const pick=document.createElement('button')
 pick.textContent=name;pick.onclick=()=>choose(i);el('picks').append(pick)
 card.innerHTML='<button class="preview bg'+i+'" aria-label="Agrandir les captures de '+name+'"><i>'+phone(i)+'</i><i><img class="screen" alt="" src="'+extra+'"></i></button><div class="projecttext"><small>Android · Kotlin · XML</small><h3>'+name+'</h3><b>'+title+'</b><p>'+body+'</p><button class="gallery">Voir les écrans</button></div>'
 card.querySelectorAll('button').forEach(b=>b.onclick=()=>openGallery(i));el('grid').append(card)
})

function choose(i){
 [...el('grid').children].forEach((card,k)=>{card.hidden=k!==i;el('picks').children[k].setAttribute('aria-pressed',i===k)})
}
choose(0)
el('close').onclick=()=>modal.close()
el('previous').onclick=()=>show(page-1);el('next').onclick=()=>show(page+1)
modal.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')show(page+1)}
modal.onclick=e=>{if(e.target===modal)modal.close()}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const root=document.documentElement
const watcher=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.classList.add('entered');watcher.unobserve(target)}
}),{threshold:.08})
document.querySelectorAll('#grid article,.journey article,.tile,section:not(.hero) h2,details,dl').forEach(e=>{e.classList.add('appear');watcher.observe(e)})
function scrollProgress(){
 el('progress').style.transform='scaleX('+scrollY/Math.max(1,root.scrollHeight-innerHeight)+')'
}
addEventListener('scroll',scrollProgress,{passive:true});scrollProgress()
document.querySelectorAll('.preview').forEach(b=>{
 b.onpointermove=e=>{
 if(reduced.matches||e.pointerType!=='mouse')return
 const r=b.getBoundingClientRect()
 b.style.transform='perspective(900px) rotateY('+((e.clientX-r.left)/r.width-.5)*15+'deg) rotateX('+(0.5-(e.clientY-r.top)/r.height)*14+'deg)'
 }
 b.onpointerleave=()=>b.style.transform=''
})
const theme=el('theme')
function themeLabel(){
 const dark=root.dataset.theme==='dark'
 theme.querySelector('span').textContent=dark?'Clair':'Sombre'
 theme.title=dark?'Passer au mode clair':'Passer au mode sombre'
 theme.setAttribute('aria-label',theme.title)
}
themeLabel()
theme.onclick=()=>{
 const next=root.dataset.theme==='dark'?'light':'dark'
 root.dataset.theme=next
 try{localStorage.setItem('mh-theme',next)}catch{}
 themeLabel()
 if(!reduced.matches)theme.querySelector('svg').animate([{transform:'rotate(-130deg) scale(.6)'},{transform:'rotate(0deg) scale(1)'}],{duration:480,easing:'ease-out'})
}
document.querySelectorAll('h1 span,h1 em').forEach((item,row)=>{
 const word=item.textContent
 item.textContent=''
 for(const [index,char] of [...word].entries()){
 const letter=document.createElement('span')
 letter.className='letter';letter.textContent=char;letter.style.setProperty('--delay',((row*5+index)*48)+'ms');item.append(letter)
 }
})
const art=document.querySelector('.art')
art.onpointermove=e=>{
 if(reduced.matches||e.pointerType!=='mouse')return
 const r=art.getBoundingClientRect()
 art.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*25+'px')
 art.style.setProperty('--y',((e.clientY-r.top)/r.height-.5)*25+'px')
}
art.onpointerleave=()=>{art.style.setProperty('--x','0px');art.style.setProperty('--y','0px')}
el('shot').onload=()=>{
 if(!reduced.matches)el('shot').animate([{opacity:.35,transform:'scale(.97)'},{opacity:1,transform:'none'}],{duration:300})
}
let touch
el('shot').addEventListener('touchstart',e=>touch=e.touches[0].clientX,{passive:true})
el('shot').addEventListener('touchend',e=>{if(Math.abs(e.changedTouches[0].clientX-touch)>45)show(page+1)},{passive:true})
const links=[...document.querySelectorAll('nav div a')]
function highlight(){
 const current=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.5).pop()
 links.forEach(a=>a.classList.toggle('active',a===current))
}
addEventListener('scroll',highlight,{passive:true});highlight()
// 7et email dyalek bin les guillemets bach ywslouk les messages
const EMAIL='mehdiabassi2007@gmail.com'
const form=el('messageForm')
form.onsubmit=async e=>{
 e.preventDefault()
 const status=el('feedback'),submit=form.querySelector('button')
 if(location.protocol==='file:'){status.textContent='Pour envoyer un message, ouvrez la version en ligne du portfolio.';return}
 const body=Object.fromEntries(new FormData(form))
 if(!body.name.trim()||body.message.trim().length<5){status.textContent='Indiquez votre nom et un message de cinq caractères minimum.';return}
 submit.disabled=true;status.textContent='Envoi en cours…'
 if(EMAIL){
 try{
 if(!body.website){
 const r=await fetch('https://formsubmit.co/ajax/'+EMAIL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:body.name,email:body.email,message:body.message,_subject:'Message depuis le portfolio'}),signal:AbortSignal.timeout(18000)})
 if(!r.ok||String((await r.json()).success)!=='true')throw 0
 }
 form.reset();status.textContent='Merci ! Votre message a bien été envoyé.'
 }catch{status.textContent='Envoi non confirmé. Réessayez dans un instant.'}finally{submit.disabled=false}
 return
 }
 try{
 const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(18000)})
 if(r.ok&&(await r.json()).ok){form.reset();status.textContent='Merci ! Votre message a bien été enregistré.'}
 else status.textContent=r.status===429?'Merci de patienter avant un nouvel envoi.':r.status===400?'Vérifiez votre nom, votre adresse et votre message.':'Envoi impossible. Réessayez dans un instant.'
 }catch{status.textContent='Envoi non confirmé. Vérifiez votre connexion.'}finally{submit.disabled=false}
}
