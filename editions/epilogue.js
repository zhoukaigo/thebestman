import {$,$$,read,save,show,overlay,icon} from './core.js'
const pieces = {
  review:['18:00','书记员的笔录','周凯在签收栏里写了一个“邹”，划掉，改成自己的名字。'],
  studio:['18:01','导播间弃用的声音','有人在耳机里小声问，“如果她没看直播，我能不能先走？”'],
  desk:['18:02','未保存的草稿','网页上线后，他把浏览器窗口缩到聊天框那么大。'],
  index:['18:04','最后一份报价','分析员问他最希望上涨的是什么。他说，聊天窗口上那个未读数字。'],
  summit:['18:07','登山队失物单','山脚等他的那个人只带了一把伞。有人贴心地在失物单上写着“够两个人用”。']
}
const storyTitles={"review":"复审听证会","studio":"直播事故","desk":"凌晨的桌面","index":"周凯自信指数","summit":"登顶计划"}
const storage='seven.minutes.'+Object.keys(pieces)[0]
const found=new Set(read(storage,[]).filter(id=>Object.prototype.hasOwnProperty.call(pieces,id)))
export const archive={
  count:()=>found.size,
  open:()=>viewNote([...found].at(-1))
}
export function unlock(id){
  found.add(id)
  save(storage,[...found])
  return `<button class="evidence-link line" id="recovered">${icon('mail')} 失落片段　${pieces[id][0]}　·　${found.size}/5</button>`
}
export function bindNote(id){
  $('#recovered').onclick=()=>viewNote(id)
}
function viewNote(id){
  const [time,source,text]=pieces[id]
  show(`<div class="micro">消失的七分钟　/　${time}</div><h2 id="dialog-title">${source}</h2><p class="prose">${text}</p>
    <div class="note-list">${Object.entries(pieces).map(([key,[t,label]])=>`<${found.has(key)?'button':'a'} data-piece="${key}" ${found.has(key)?'':'href="#'+key+'"'} class="spread"><time>${t}</time><span>${found.has(key)?label:'前往「'+storyTitles[key]+'」'}</span></${found.has(key)?'button':'a'}>`).join('')}</div>
    <button class="dialog-action" id="bonus">第六幕　/　侧门的两个人</button><button class="quiet-action" id="truth">谁改了标题？</button>`,'note-dialog')
  $$('.note-list button').forEach(b=>b.onclick=()=>viewNote(b.dataset.piece))
  $$('.note-list a').forEach(a=>a.onclick=()=>overlay.close())
  $('#truth').onclick=truth
  $('#bonus').onclick=()=>finalScene(id)
}
export function truth(){
  show(`<div class="micro">原始记录　/　北京时间</div><h2 id="dialog-title">那半小时，是真的。</h2>
    <p class="prose">2022 年 4 月 8 日凌晨，女版网站第一次提交。正文已经把奖颁给邹家璐，网页标签上却还写着男版的名字。</p>
    <div class="real-diff"><p>02:49:26　THE BEST MAN</p><p>03:19:35　THE BEST <mark>WO</mark>MAN</p></div>
    <p class="prose">两次提交，间隔 30 分 09 秒。\n\n那七分钟是我们编的。留下来的这两行代码倒很像一句情书。一个人想把全世界最好的头衔送给另一个人，只好把自己的名字先从上面挪开。</p>
    <a target="_blank" rel="noopener" href="https://github.com/zhoukaigo/thebestwoman/commit/0229d09682c434cadd423f5620e6bc6b31761af4" class="dialog-action">查看那次真实修改</a>`,'note-dialog')
}


export function quarter(image,i){
  return `background-image:url('assets/${image}.webp');background-position:${i%2*100}% ${Math.floor(i/2)*100}%`
}
export const medal=`<svg width="52" height="52" viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
 <circle cx="30" cy="30" r="28"/><circle cx="30" cy="30" r="24.5" stroke-dasharray="1 2"/>
 <path d="M13 25l17-10 17 10zM14 42h32M11 45h38M19 28v11m3-11v11m6-11v11m4-11v11m6-11v11m3-11v11M15 28h30M15 39h30"/><circle cx="30" cy="21" r="1.3"/></svg>`


// The two sites exchange no data. The phrases can also be exchanged aloud.
const password='七排中间'
const counterword='一起走吧'
function finalScene(id){
 const collected=found.size===5
 const unlocked=collected||crossOpen||read(storage+'.side-door',false)
 const side='他'
 show(`<div class="micro">18:07　/　第六幕</div><h2 id="dialog-title">侧门的两个人</h2>
  <p class="prose">他举着花站在门里，右手摁住门把手。外面的人好像也想开门。两边一起使劲，谁也没能走出去。</p>
  <div class="real-diff">${side}的暗号　<strong>${password}</strong></div>
  ${unlocked?`<p class="prose">${side==='他'?'他的':'她的'}那半句，终于等到了回音。</p>
  <div id="two-lines"><p>她　票买在哪儿了？</p><p>他　七排中间。</p>
  <p>她　怎么只有一张？</p><p>他　还有一张，在我手里。</p>
  <p>她　那你倒是把手松开啊。</p></div>
  <p class="prose">门边的保安终于看不下去了。他从里面走过来，把门往左一推。<br><br>是扇移门。<br><br>“一起走吧。”</p>
  <button class="dialog-action" id="last-scene">片尾 · 看真实的两行代码</button>`:
  `<p class="prose">两人还在门的两边用力。集齐本站五个片段，或者在这里写下另一站第六幕的暗号，就能打开这扇门。</p>
   <form id="pass" class="line"><input id="response" maxlength="8" required placeholder="另一半的四个字" aria-label="另一站暗号" autocomplete="off"><button class="dialog-action">开门</button></form>
   <p role="status" id="response-status"></p>
   <button id="turn-page" class="quiet-action">继续收集　${found.size}/5</button>`}`)
 if(unlocked){$('#last-scene').onclick=truth;return}
 $('#turn-page').onclick=()=>viewNote(id)
 $('#pass').onsubmit=e=>{
   e.preventDefault()
   if($('#response').value.replace(/[，。！\s]/g,'')!==counterword){
     $('#response-status').textContent='门还是纹丝不动。去另一站的任意一个故事结尾，点开失落片段，再看第六幕。'
     return
   }
   crossOpen=true
   save(storage+'.side-door',true)
   finalScene(id)
 }
}
let crossOpen=false
