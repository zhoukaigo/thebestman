import {$,$$,stage} from './core.js'
import {unlock,bindNote} from './epilogue.js'
const news=[
 ['连任预期已被提前计入','媒体提前拿到了周凯第 33 次获奖通稿。离揭晓还有七分钟，要不要承认是自己写的？',['声明系独立第三方撰写',18,-2,'第三方指三点钟的自己。观众短暂相信了时差。'],['公开草稿的修改记录',-9,2,'有人发现文档里删得最多的一个字是“我”，恢复最多的是“她”。']],
 ['样本披露触发问询','分析师指出，31,415,926 张好人卡与圆周率高度相关。电话会议已经接通。',['宣布再发 2,718,281 张',26,-3,'市场热烈欢迎自然常数，随后开始追问虚数部分。'],['注销全部空白问卷',-21,3,'只剩一张有效票。分析师看了背面的“哪天？”之后，悄悄取消了卖出建议。']],
 ['主要持有人要求退出','周凯本人提交了辞呈。附件里没有理由，只有一张周五晚上的电影排片表。',['启动强制挽留计划',14,-1,'为激励周凯，理事会向周凯授予了另一个周凯。两人正在互相谦让。'],['批准带薪约会',-6,2,'线上会议里出现了一声极轻的“好耶”。会议纪要将其归入一次性收益。']],
 ['盘中突发一条未读消息','在场所有人都听到了振动声。屏幕亮起，邹家璐发来“你忙完了吗”。',['将消息列作重大利好',38,-4,'发言人称需求旺盛。她看见新闻，撤回了正在输入的第二句话。'],['暂停发布会，先回她',-15,4,'周凯只打了“嗯”。两秒后又补了十四个字。打字期间，本指数停止更新。']],
 ['收盘前的最后一笔','账上的现金仅够两张电影票，或者一块写着“全球第一”的铜牌。',['买下那块铜牌',20,-2,'三十三块铜牌叠在一起，他终于够到了书架最高层的伞。'],['买七排中间两张',-12,3,'凭证没有报销。座位中间的扶手居然可以掀起来，本项未计入估值。']]
]
const history=[71,83,82,87,78,85,89,100,90,105,98,111,101,94,96,100]
export function index(){
 let prices=[...history],trust=0,feed=[]
 function chart(){
   const min=Math.min(...prices)-10,max=Math.max(...prices)+12
   const y=v=>273-250*(v-min)/(max-min)
   let bars='',lines=''
   for(let i=0;i<6;i++){
     const v=min+(max-min)*i/5
     lines+=`<path stroke="#2a3b44" d="M0 ${y(v)}H625"/><text x="638" y="${y(v)+5}" fill="#81a1ad" font-size="14">${Math.round(v)}</text>`
   }
   prices.slice(1).forEach((v,i)=>{
    const x=17+30*i,o=prices[i],a=y(v),b=y(o),color=v>=o?'#46dfb1':'#ff795e'
    bars+=`<g fill="${color}"><path stroke="${color}" stroke-width="2" d="M${x} ${Math.min(a,b)-5-i%8}V${Math.max(a,b)+6+i%11}"/><rect x="${x-8}" y="${Math.min(a,b)}" width="16" height="${Math.max(2,Math.abs(a-b))}"/><rect x="${x-8}" y="${350-Math.min(50,12+Math.abs(o-v)*1.6)}" width="16" height="80" opacity=".23"/></g>`
   })
   return `<svg viewBox="0 0 684 350" role="img" aria-label="指数从 100 点变动到 ${prices.at(-1)} 点">${lines}${bars}<path stroke="#bba268" stroke-dasharray="5 5" d="M452 4V350"/></svg>`
 }
 function draw(){
  const value=prices.at(-1),i=feed.length,current=news[i],diff=value-100
  const end=trust>=6?['终止上市，改为两人持有','他亲自关掉了大屏幕。后来有人到电影院做尽调，发现两人合用一桶爆米花，成本降低一半。']:trust<=-5?['历史新高，零人接盘','他在招待会上宣布创下个人纪录。回家时，后座上放着去年那块铜牌。他想了半天，还是给铜牌系了安全带。']:['自信业务正式分拆','一半自信用于上台，一半用来问“你吃了吗”。目前后者已获得一笔晚餐邀约，前者尚未盈利。']
  stage.innerHTML=`<header class="second-head"><b>KAIX<span> / </span></b><h1>人气交易所</h1></header>
  <div class="tape">${['好人卡　−99.9%','体面　+2.17%','电影票　+52.0%','情商　停牌','勇气　−1.03%','散场时间　18:07'].map(s=>`<span>${s}</span>`).join('')}</div>
  <section class="exchange"><div class="chart-view"><div class="spread"><h2>周凯自信指数</h2><span>模拟行情　ZK.033</span></div>
    <div class="price ${diff<0?'down':''}">${value}.00 <small>${diff>=0?'+':''}${diff}.00%</small></div>
    ${chart()}<div class="spread graph-caption"><span>17:45</span><span>虚线后为你的决策</span><span>18:07</span></div>
    <div class="spread confidence"><span>公众信任</span><meter min="-12" max="14" value="${trust}"></meter><b>${trust>0?'+':''}${trust}</b></div></div>
   <aside><div class="eyebrow">${current?'突发快讯　/　0'+(i+1)+' OF 05':'收盘公告　/　18:07'}</div>
    <h3>${(current||end)[0]}</h3><p>${(current||end)[1]}</p>
    ${current?current.slice(2).map(([txt],j)=>`<button data-trade="${j}" class="spread">${txt} <span>↗</span></button>`).join(''):`${unlock('index')}<button id="ipo">重新开盘　↻</button>`}
    </aside></section>
   <div class="wire"><h3>滚动简报</h3>${[...feed].reverse().concat(['理事会任命你为发言人。你的每个回应都会改变自信指数和公众信任。']).map((s,j)=>`<div><time>18:0${[0,1,2,4,6,7][i-j]}</time><span>${s}</span></div>`).join('')}</div>`
  $$('[data-trade]').forEach((b,j)=>b.onclick=()=>{
    const [,move,t,note]=current[2+j]
    trust+=t;prices.push(value+move);feed.push(note);draw()
  })
  if(!current){bindNote('index');$('#ipo').onclick=index}
 }
 draw()
}
