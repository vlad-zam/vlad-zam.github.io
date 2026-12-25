const featuredClip = ['vlad','Один аватар. Три языка','00:22']
const avatarClips = [
  ['medicine','Медицина','00:39'],
  ['lights','Как светит фара','00:44'],
  ['six-sotok','Шесть соток','00:33','Кейс Антона Чупина для строителя'],
  ['demo','Как я снимаюсь без камеры','00:42'],
  ['avatar-example','Один аватар, три ниши','00:43']
]
const generativeClips = [
  ['snow-globe','Снежный шар','01:04','Пример генеративного формата · EN'],
  ['lift','Лифт на двоих','00:22'],
  ['wardrobe','Один гардероб, два размера','00:20'],
  ['style','Смена образа','00:11'],
  ['scales','Что показывают весы','00:50'],
  ['broadway','Превращение на Бродвее','00:18']
]
const filmClips = [
  ['fishing','Рыбаки','00:29'],
  ['finish','До финиша','00:53'],
  ['kinder','Маленький сюрприз','00:33'],
  ['chess','Партия среди руин','00:25'],
  ['home','Дорога домой','00:24']
]
const clips = [featuredClip]
const $ = s => document.querySelector(s)
const modal = $('dialog'), player = $('video')
let current = 0
function addGallery(selector,entries){
  const gallery=$(selector)
  entries.forEach(entry=>{
    const [file,title,length,credit]=entry
    const b=document.createElement('button')
    b.className='clip'
    b.dataset.clip=clips.push(entry)-1
    b.setAttribute('aria-label','Смотреть «'+title+'», '+length+(credit?', '+credit:''))
    b.innerHTML='<span class="still"><img src="images/'+file+'.jpg" alt="" loading="lazy"><span class="play"></span><small>'+length+'</small></span><span class="title">'+title+'</span>'
    if(credit){
      const label=document.createElement('span')
      label.className='clip-credit'
      label.textContent=credit
      b.append(label)
    }
    gallery.append(b)
  })
}
addGallery('#avatars .gallery',avatarClips)
addGallery('#ai .gallery',generativeClips)
addGallery('#films .gallery',filmClips)
function show(index){
  current=(index+clips.length)%clips.length
  const [file,title,,credit]=clips[current]
  $('#clip-name').textContent=credit?title+' / '+credit:title
  $('#count').textContent=(current+1)+' / '+clips.length
  if(!modal.open)modal.showModal()
  player.src='video/'+file+'.mp4'
  player.play().catch(()=>{})
}
document.querySelectorAll('[data-clip]').forEach(b=>b.onclick=()=>show(Number(b.dataset.clip)))
$('.prev').onclick=()=>show(current-1)
$('.next').onclick=()=>show(current+1)
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{player.pause();player.removeAttribute('src');player.load()}
modal.onkeydown=e=>{
  if(e.target===player)return
  if(e.key==='ArrowRight')show(current+1)
  if(e.key==='ArrowLeft')show(current-1)
}
const menu=$('.menu'),nav=$('nav')
function toggle(on){
  menu.setAttribute('aria-expanded',String(on))
  nav.classList.toggle('open',on)
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
