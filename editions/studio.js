import {$,$$,stage} from './core.js'
import {quarter,bindNote,unlock} from './epilogue.js'

const feeds=['典礼主场','候场室','观众席','后门外']
const cues=[
 ['18:00:00','主持人刚念到“周凯”，提词器黑了。先给个镜头救场。',[
 '颁奖嘉宾缓缓打开空信封。掌声响了第二次，他开始检查夹层。',
 '周凯在练习鞠躬，桌上的提词卡写着“假装意外”。',
 '七排中间，花束旁边放着一张倒扣的票。',
 '下雨了。保安在门外捡到一把伞，丢在了水里。']],
 ['18:01:18','耳返里有人说，获奖者要走。制片人要你找到他。',[
 '主持人宣布周凯即将发表感言。乐队第三次从头奏响入场曲。',
 '他摘了耳返，好像对镜子说了一句“我去接她”。',
 '邻座的阿姨把花往里挪了挪，又空出一个位置。',
 '侧门被推开过一次。地上有两串朝相反方向去的脚印。']],
 ['18:03:41','后台发来的声音没有关。有人问，一人办的奖，有人领吗？',[
 '主持人说，据他所知，目前全球共有两人知道这件事。包括他。',
 '镜子上贴着一份辞职信，辞去的职务是“世界最优秀男人”。',
 '有人从花里抽出一张小卡片。镜头对上焦了。上面写着“如果你来，我就不领了。”',
 '一个女声很近，“师傅，进这个门能看到周凯吗？”']],
 ['18:06:54','最后六秒。台长要求回主场，但有人在四号机后面敲玻璃。',[
 '全场起立。主持人把奖颁给了一段预录的获奖感言。',
 '门关上了。他走前只带走了那束排练用的花。',
 '那张倒扣的票终于被翻过来。背面写着一排字，“你去门口看一下”。',
 '那把伞离开了画面。两个人同时说了声“你怎么从这边来了”。']]
]
export function studio(){
 let log=[],live=0,preview=1,heat=6.1
 function render(){
  const i=log.length,done=i===4
  const end=live===3?(log.includes(2)?['独家画面奖','你留下了空座，也等到了伞下的声音。七分钟末，两个人从侧门悄悄离场。台里决定明年把红毯铺到后门。']:['没有画面的收视冠军','晚间黄金档最长的空镜头。后来有人问，凭什么一把伞比影帝还贵。你给他听了最后三秒。']):live===0?['播出安全奖','总台表扬了这场滴水不漏的直播。十年后观众才从花絮里知道，这是唯一一届没人上台的颁奖礼。']:['最佳悬疑节目','你把结局剪在了故事最痒的地方。第二天，三千名观众申请调阅后门录像。保安说，那是他第一次上班化妆。']
  stage.innerHTML=`<header class="second-head"><span class="tv-logo">TV<span>33</span></span><h1>现场导播台</h1></header>
   <section class="tv"><div class="spread tv-stats"><span><i></i> ${done?'播出结束':'ON AIR'}　${done?'18:07:00':cues[i][0]}</span><span>模拟收视率　<b>${heat.toFixed(1)}%</b></span></div>
   <div class="mixer"><div><div class="pgm quarter" style="${quarter('studio',live)}"><small>PGM　直播　0${live+1}</small><h2>${!i?'第 33 届世界最优秀男人奖 · 现场':cues[i-1][2][live]}</h2></div>
   <div class="mix-log">${Array.from({length:4},(_,k)=>`<button data-log="${k}" ${k<i?'':'disabled'}>0${k+1}　${k<i?feeds[log[k]]:'待切入'}</button>`).join('')}</div></div>
   <div class="controls"><div class="eyebrow">${done?'节目复盘　/　END OF TRANSMISSION':'导演通话　/　CUE 0'+(i+1)}</div>
   <p aria-live="polite">${done?end[0]:cues[i][1]}</p>
   ${done?`<article>${end[1]}</article>${unlock('studio')}<button id="mix-again" class="story-btn">重新导播</button>`:`<div class="views">${feeds.map((name,j)=>`<button class="quarter" data-cam="${j}" style="${quarter('studio',j)}" aria-pressed="${preview===j}"><span>0${j+1}　${name}</span></button>`).join('')}</div>
   <button id="take" class="story-btn major">TAKE　切入${feeds[preview]}　→</button>`}</div></div>
   <div class="tv-bottom">${done?'点击上方片段，回看你的播出记录。':'选择监视器，再按 TAKE 播出。四次切换决定这场直播的结尾。'}</div></section>`
  $$('[data-cam]').forEach((b,j)=>b.onclick=()=>{
    preview=j
    $$('[data-cam]').forEach((el,k)=>el.setAttribute('aria-pressed',k===preview))
    $('#take').textContent='TAKE　切入'+feeds[preview]+'　→'
  })
  $$('[data-log]').forEach((b,j)=>b.onclick=()=>{
    const el=$('.pgm')
    el.style.cssText=quarter('studio',log[j])
    $('small',el).textContent='REPLAY　'+cues[j][0]
    $('h2',el).textContent=cues[j][2][log[j]]
  })
  if(done){bindNote('studio');$('#mix-again').onclick=studio}
  else $('#take').onclick=()=>{
    heat+=preview===live?-1.2:[.5,1.2,2.1,3.7][preview]+i*.6
    live=preview;log.push(live);preview=(live+1)%4;render()
  }
 }
 render()
}
