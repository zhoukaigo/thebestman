import {institute} from './institute.js'
import {review} from './review.js'
import {studio} from './studio.js'
import {desk} from './desk.js'
import {index} from './index.js'
import {summit} from './summit.js'
import {$, overlay, stage} from './core.js'
import {award} from './award.js'
import {press,sale} from './specials.js'
import {ballot} from './ballot.js'
import {arcade} from './arcade.js'

// The ceremony is the public homepage. Older bookmarks keep their own routes.
const routes = [
  {id:'gala',title:'年度颁授典礼',mount:()=>institute('gala'),color:'#281415'},
  {id:'council',title:'理事会公告',mount:()=>institute('council'),color:'#fffefa'},
  {id:'jury',title:'评审委员会年报',mount:()=>institute('jury'),color:'#f9f8f4'},
  {id:'register',title:'数字档案馆',mount:()=>institute('register'),color:'#f8f6ee'},
  {id:'media',title:'新闻中心',mount:()=>institute('media'),color:'#fff'},
  {id:'review',title:'复审听证会',mount:review,color:'#122929'},
  {id:'studio',title:'直播事故',mount:studio,color:'#101217'},
  {id:'desk',title:'凌晨的桌面',mount:desk,color:'#336696'},
  {id:'index',title:'周凯自信指数',mount:index,color:'#101824'},
  {id:'summit',title:'登顶计划',mount:summit,color:'#15293a'},
  {id:'award',title:'世界最优秀男人奖',mount:award,color:'#080706'},
  {id:'press',title:'环球晚报',mount:press,color:'#f3efe3'},
  {id:'ballot',title:'星际计票中心',mount:ballot,color:'#051315'},
  {id:'arcade',title:'连冠保卫战',mount:arcade,color:'#117eac'},
  {id:'sale',title:'春季拍卖会',mount:sale,color:'#faf9f5'},
]

let leave
function route() {
  overlay.close()
  leave?.()
  const id = location.hash.slice(1).split('/')[0]
  const page = routes.find(entry => entry.id === id) || routes[0]
  document.body.className = page.id
  document.title = page.title + ' · THE BEST MAN'
  $('meta[name="theme-color"]').content = page.color
  stage.replaceChildren()
  stage.className = ''
  leave = page.mount()
  window.scrollTo(0, 0)
}

window.addEventListener('hashchange', route)
route()
