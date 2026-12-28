import {$,$$,stage} from './core.js'
import {truth,unlock,bindNote} from './epilogue.js'
const items=['我的邮件','回收站','网页编辑器','即时消息']
const drawing=[
 '<path fill="#fff3bf" d="M2 9h32v22H2z"/><path fill="#ffdd75" d="M2 30l16-12 16 12M2 9l16 12L34 9"/>',
 '<path fill="#def7fe" d="M6 8h24l-3 26H9z"/><ellipse fill="#7995aa" cx="18" cy="8" rx="12" ry="5"/><path fill="none" stroke="#fff" d="M13 14l1 16m4-16v16m6-16-1 15"/>',
 '<path fill="#d1effd" d="M2 3h31v26H2z"/><path fill="#195cb0" d="M3 5h29v5H3z"/><path fill="none" stroke-width="2" d="M13 14l-5 5 5 5m9-10 5 5-5 5M20 13l-4 12"/>',
 '<path fill="#8aeb5d" d="M4 7h27v18H17l-8 7 1-7H4z"/><path fill="#fff" d="M8 14h18v3H8z"/>'
]
export function desk(){
 let restored=false,patched=false,sent=-1,word='',current=0
 stage.innerHTML=`<div id="desktop"><nav>${items.map((t,i)=>`<button data-file="${i}"><svg viewBox="0 0 36 36" width="44" stroke="#263767" stroke-width="1.4" aria-hidden="true">${drawing[i]}</svg>${t}</button>`).join('')}</nav>
 <div class="win" id="win" hidden><div class="titlebar spread"><b></b><button id="shut" aria-label="关闭窗口">×</button></div><div class="retro-pane"></div></div>
 <div class="taskbar spread"><button id="start-os">◈　开始</button><button id="active-os"></button><time>02:49</time></div></div>`
 const win=$('#win'),bar=$('.titlebar'),pane=$('.retro-pane')
 const action=(text,id)=>`<button id="${id}" class="sys">${text}</button>`
 const go=(id,fn)=>{if($('#'+id))$('#'+id).onclick=fn}
 function open(i){
   current=i
   win.hidden=false;$('.titlebar b').textContent=items[i];$('#active-os').textContent=items[i]
   const body=[
    `<b>未发送　/　给未来的我</b><hr>2022-04-08　02:49<br><br>新网页上线了！把名字念了好几遍，没写错。关浏览器时才发现，最上边那行小字忘了换。<br><br>我把两个字母扔进了<b>回收站</b>。捡回来，把网页标题改对。如果天亮前还能攒够勇气，替我发给她。<br><br>周凯<div>${action('打开回收站','trash')}</div>`,
    restored?`回收站是空的。<br>已还原至 D:&#92;April&#92;letters.txt<div>${action('去编辑网页','edit')}</div>`:`<small>回收站　/　1 个对象　/　2 字节</small><hr><div class="wo-file">WO</div> letters.txt　　删除原因　手滑<br><br>文件预览　<b>WO</b><div>${action('还原文件','restore')}</div>`,
    `<small>thebestwoman　·　index.html</small><hr>
     <div class="retro-code">&lt;title&gt;THE BEST <input aria-label="在 MAN 前插入字母" id="type-wo" maxlength="2">MAN&lt;/title&gt;<br>&lt;h1&gt;世界最优秀女性奖&lt;/h1&gt;<br>&lt;p&gt;邹家璐&lt;/p&gt;</div>
     <p id="terminal">${patched?'已保存。一个新的网页标题诞生了。':restored?'剪贴板　WO　　把它插入标题中高亮的位置。':'缺少文件 letters.txt。去回收站找找。'}</p>
     <div>${!restored?action('回收站','trash'):patched?action('打开即时消息','chat'):action('粘贴 WO','paste')+action('保存预览','commit')}</div>`,
    !patched?`<b>邹家璐　·　离线</b><hr>周凯正在输入……<br>周凯停止了输入。<br><br>草稿中的标题仍然是 THE BEST MAN。<div>${action('修改标题','edit')}</div>`:
    sent<0?`<b>邹家璐　·　在线</b><hr><p>对方的状态突然变绿了。网页已经改好。你准备怎么开口？</p><div>${action('你得奖了','brave')+action('帮忙测个网页？','test')+action('先不发了','wait')}</div>`:
    `<b>邹家璐　·　在线</b><hr>${['我　你得奖了！　thebestwoman.top<br><br>她　谢谢。评委有空吗？想请他吃个饭。<br><br>我　全体评委都有空。','我　帮忙测个网页？<br><br>她　发现一个 bug。我这边领奖以后，没有地方点“我也喜欢你”。<br><br>系统　周凯刚刚截了 9 张图。','系统　你已关闭对话窗口。<br><br>她　睡了吗？我刚找到了一个叫 thebestman 的网站。<br><br>她　那个叫周凯的怎么还没来找我？'][sent]}<div>${action('核对真实提交','git')+action('重玩','reset')}</div>${unlock('desk')}`
   ]
   // Only the chosen conversation counts as an ending.
   pane.innerHTML=body[i]
   if(i===2){
    const input=$('#type-wo');input.value=word;input.disabled=patched||!restored
    input.oninput=()=>word=input.value
   }
   go('trash',()=>open(1));go('restore',()=>{restored=true;open(1)})
   go('edit',()=>open(2));go('paste',()=>{word='WO';open(2)})
   go('commit',()=>{if(word.toUpperCase()!=='WO'){$('#terminal').textContent='标题校验失败。应当得到 THE BEST WOMAN。';return}
    patched=true;word='WO';$('.taskbar time').textContent='03:19';open(2)})
   go('chat',()=>open(3))
   ;['brave','test','wait'].forEach((id,j)=>go(id,()=>{sent=j;open(3)}))
   if(i===3&&sent>=0){go('git',truth);go('reset',desk);bindNote('desk')}
   pane.scrollTop=0
 }
 const hide=()=>{win.hidden=true}
 $('#shut').onclick=hide;$('#start-os').onclick=()=>open(0)
 $('#active-os').onclick=()=>win.hidden?open(current):hide()
 $$('[data-file]').forEach((b,i)=>b.onclick=()=>open(i))
 bar.onpointerdown=e=>{
   if(e.target.closest('button')||innerWidth<740)return
   const r=win.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
   bar.setPointerCapture(e.pointerId)
   bar.onpointermove=ev=>{
    win.style.left=Math.max(0,Math.min(innerWidth-win.offsetWidth,ev.clientX-x))+'px'
    win.style.top=Math.max(0,Math.min(innerHeight-100,ev.clientY-y))+'px'
    win.style.transform='none'
   }
 }
 bar.onlostpointercapture=()=>bar.onpointermove=null
 open(0)
}
