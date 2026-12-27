import {$,$$,stage,show} from './core.js'
import {unlock,bindNote} from './epilogue.js'
const climb=[
 ['大本营',3200,'赞助商要他带一座九公斤的奖杯上山，证明“世界第一”名副其实。队医建议先把底座拧下来。',['完整背上去',24,1,'奖杯在每一步都敲他的后脑勺，像个很有礼貌的债主。'],['只带刻字铭牌',9,0,'他把奖杯留给了营地的厨师。当天每人分到两大杯热汤。']],
 ['碎石坡',4680,'风吹走了官方摄影师的手套。前面是日照金山，回去捡就赶不上全队唯一一次合影。',['留下拍合影',12,1,'洗出来的照片完美记录了十四个人，和最边上那只冻红的手。'],['折返捡手套',23,0,'合影里少了一个人。摄影师在背面写，“照片外面还有个挺好的人。”']],
 ['风口',5910,'卫星电话剩最后两分钟。直播间有三万名观众，私人线路里有一条来自山下的语音。',['接直播间',17,1,'他宣布自己离天只有一步。观众问能不能把镜头往左挪一点，他挡着山了。'],['听她的留言',8,0,'“别给我摘星星。回来的时候，帮我把晾在山脚的围巾拿一下。”他反复听了两遍。']],
 ['北山脊',6910,'领队给出两条路线。直上可以赶上全球直播，绕到背风面能看到整座山的影子落在村子里。',['追上镜头',28,1,'万千观众同时听见了他的喘气声。事后有品牌找他代言空气。'],['沿影子慢慢绕',18,0,'山的影子像一把巨大的伞。伞尖正好指着山下那间亮灯的小屋。']],
 ['最后一段',7510,'还有九十米。随身对讲机忽然接到山脚的信号。“周凯，火锅开了。你到底还回不回来？”',['登顶再回话',23,1,'他张嘴准备发表获奖感言，话筒只录到四个字。“给我留肉！”'],['立刻往回走',3,0,'全队第一次看见有人下山这么积极。领队对着他的背影宣布，本次冲顶最快纪录诞生。']]
]
export function summit(){
 let step=-1,energy=100,glory=0,log=[]
 function draw(){
  const ended=step===5,top=ended&&log[4].up&&energy>0
  const result=energy<=0?['在距顶峰九十米处收工','奖杯太重，周凯把它倒扣在雪里，当了张凳子。摄影师拍下他坐着跟山脚通话的背影，拿到了年度人物奖。']:
    top?(glory>=4?['山巅的独家专访','他如愿成了全世界站得最高的获奖者。信号不太好。等他说完三千字的感谢名单，对面只听见第一声“喂”。']:['最后九十米','从山顶往下看，聚光灯比一颗盐粒还小。他没举奖杯，朝山脚挥了挥手。后来收到一张糊成一团的照片，配字“看到你了”。']):
    ['主动放弃第一名','公报上写，因不可抗力退出。记者追问是什么不可抗力。他想了想，“一个人请我回去吃饭。她知道我不吃香菜。”']
  const node=climb[step]
  const choices=step<0?'<button class="story-btn major" id="begin">开始远征　↗</button>':ended?`<button class="story-btn major" id="retry">再登一次</button>`:
    node.slice(3).map(([s,c],i)=>`<button class="story-btn ${i?'':'major'}" data-route="${i}">${s}　−${c}</button>`).join('')
  const pos=[[15,91],[79,76],[120,70],[174,50],[210,29],[260,10]]
  const loc=top?5:Math.max(0,Math.min(step,4))
  const map=`<svg viewBox="0 0 285 113" role="img" aria-label="远征路线图"><path d="M0 106L59 50 94 78 149 32 177 55 245 13 282 61" fill="none" stroke="#b5d5ff55" stroke-width="1.5"/><polyline points="${pos.join(' ')}" fill="none" stroke="#eff7ffb8" stroke-dasharray="4 5"/><polyline points="${pos.slice(0,loc+1).join(' ')}" fill="none" stroke="#ff9c51" stroke-width="2"/>${pos.map(([x,y],k)=>`<circle cx="${x}" cy="${y}" r="${k===loc?6:3}" fill="${k<=loc?'#ff994d':'white'}"/>`).join('')}</svg>`
  stage.innerHTML=`<div class="altitude"><header class="second-head"><svg width="41" height="34" viewBox="0 0 44 33" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M2 30L17 6 31 30ZM21 12L27 3 43 30H31"/></svg><h1>PEAK / 7600</h1></header>
   <div class="summit-layout"><div class="appear"><div class="eyebrow">${step<0?'EXPEDITION 033　/　周凯远征队':ended?'远征结案　/　'+(top?'7600':'7510')+' M':'CAMP 0'+(step+1)+'　/　'+node[1]+' M　/　体力 '+energy}</div>
   <h2>${step<0?'把世界第一，<br>背上世界之巅。':ended?result[0]:node[0]}</h2>
   ${step>0&&!ended?`<p class="previous">${log.at(-1).note}</p>`:''}
   <p>${step<0?'为了一张获奖照，周凯背上了九公斤重的荣誉。五个路口，100 点体力，你替他决定哪些东西值得带到山顶。':ended?result[1]:node[2]}</p>
   <div class="action-group">${choices}<button id="exp-log">${log.length?'查看手记　'+log.length:'远征简报'} ↗</button></div>${ended?unlock('summit'):''}</div>
    <figure>${map}<figcaption class="spread"><span>3,200 m</span><span>7,600 m</span></figcaption></figure></div></div>`
  $('#exp-log').onclick=()=>show(`<div class="micro">EXPEDITION LOG　·　04 / 01</div><h2 id="dialog-title">周凯的远征手记</h2>
   <p class="prose">${log.length?log.map(({text,note},i)=>climb[i][0]+'　/　'+text+'\n'+note).join('\n\n'):'本次远征由周凯个人出资，虚构山峰海拔 7600 米。每次选择都会消耗相应体力。体力耗尽即停止冲顶。\n\n行李清单里有一项被偷偷划掉了。山顶用的自拍杆，双人款。'}</p>`)
  if(step<0)$('#begin').onclick=()=>{step++;draw()}
  else if(ended){bindNote('summit');$('#retry').onclick=summit}
  else $$('[data-route]').forEach((b,i)=>b.onclick=()=>{
   const [text,cost,up,note]=node[3+i];energy-=cost;glory+=up;log.push({text,up,note})
   step++;draw()
  })
 }
 draw()
}
