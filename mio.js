const menu = document.querySelector('#menu')
const nav = document.querySelector('nav')
function toggle(open) {
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
  menu.textContent = open ? '閉じる　×' : '目次　☰'
}
menu.onclick = () => toggle(!nav.classList.contains('open'))
nav.onclick = () => toggle(false)
const toc = document.querySelector('details')
if(toc){
  const mobile = matchMedia('(max-width:960px)')
  toc.open = !mobile.matches
  mobile.onchange = () => toc.open = !mobile.matches
  toc.onclick = e => {if(mobile.matches && e.target.closest('a')) toc.open=false}
  const size = document.querySelector('#size')
  size.onclick = () => {
    const anchor = [...document.querySelectorAll(".chapter-head, article p, article blockquote")].find(el=>el.getBoundingClientRect().bottom>75)
    const before = anchor?.getBoundingClientRect().top
    size.textContent = document.querySelector('article').classList.toggle('large') ? '標準に戻す' : '文字を大きく'
    if(anchor) window.scrollBy(0,anchor.getBoundingClientRect().top-before)
  }
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    toggle(false)
    if(toc) toc.open=false
  }
})
