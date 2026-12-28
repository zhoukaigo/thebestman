import {$,$$,stage,overlay,show,icon,original,certificate,scrollToSection} from './core.js'
import {unlock,bindNote,medal} from './epilogue.js'

const exhibits=[
  ['历届获奖名册','1994 — 2026','1994　周凯　　1995　周凯　　1996　周凯\n1997 至 2021　同上，详见附件\n2022　周凯　　2023　同上　　2024　同上\n2025　同上　　2026　待审\n\n附注　打印机检修时发现，档案处有一枚单独刻着“同上”的公章。其余姓名栏的宽度仅容纳两个汉字。'],
  ['社会评价抽样表','附件 02　/　统计处','好人卡原始计数　31,415,926 张\n披露的样本量　　31,415,926 人\n退回的空白问卷　31,415,925 份\n\n背面有一段被橡皮擦过的算式。\n圆周率 × 一千万，向下取整。\n\n唯一填好的问卷在“愿意和他单独吃饭吗”一栏写的是“哪天？”'],
  ['评委会开支明细','附件 03　/　财务处','宴会厅租赁　　已退\n九位评委差旅　已退\n两张电影票　　自费\n一束小雏菊　　自费\n\n发票抬头从“世界最优秀男人奖”改为“个人”。退款理由只有六个字，“别吓着人家了”。']
]
const witnesses=[
 ['评审秘书长','“三十二年来，所有提名人都获得了完全相同的参评机会。我们每年都重新排版。”',0,'“第一年我们确实收到了两份名单。一份叫周凯，另一份叫凯周。后来发现他把复写纸放反了。”','除去本人，历届最有力的对手是谁？','“去年有个人把名字写在背面。我们翻过来，是他的签名。”'],
 ['独立统计师','“我们走访了三千多万人。大部分受访者认为，周先生是个好人。”',1,'“我问老板预算是多少。他说，要有 π 那么多。我以为是个精度要求。”','把空白问卷剔除，还剩多少有效票？','“一张。她想知道是哪天，他把问卷供起来了，至今没敢回。”'],
 ['周凯　被提名人','“我筹办典礼，只是想让世界上每一个人都能看见我的名字。”',2,'“最早订了三千个座位。后来想，就算坐满了，我也只会盯着一个位置看。”','为什么没有直接问她？','“做网站可以先在本地试一百遍。约她出去，好像只有一次上线的机会。”']
]
const orders=[
 ['维持提名','世界最优秀男人奖','印章盖下去了。三十三次连任成立。书记员请他致辞，他朝空座位练了三遍“那周五呢”。','连任有效'],
 ['撤销评选','最佳虚构统计奖','三十二座奖杯全部回炉，铸成一枚硬币。正面写着“约她”，反面写着“今天约她”。他扔了三次才认命。','原判撤销'],
 ['变更奖项','年度最迂回告白奖','本庭将奖杯改判为一把双人伞。交付时他问保质期多久，她从旁听席说，“看你下次还绕多远。”','改判生效']
]
export function review(){
 const record=new Map()
 let round=0,pressed=false,decision
 stage.innerHTML=`<header class="second-head court-head">${medal}<div><h1>世界卓越奖理事会</h1><small>WORLD COUNCIL OF EXCELLENCE</small></div><nav class="line"><button id="charter">理事会章程</button><button id="old">历史公报</button></nav></header>
 <section class="chamber"><div class="appear"><div class="line eyebrow"><i></i> 特别审查庭　/　公告第 033 号</div>
 <h2>周凯的第 33 座奖杯，<br><em>暂缓颁发。</em></h2>
 <p>因获奖名单连续三十二年未发生变动，理事会首次启动独立审查。现邀请你担任本案的首席陪审员。</p>
 <div class="action-group"><button class="story-btn major" id="join">${icon("prize")}进入听证会</button><button id="inspect" class="story-btn">${icon('scroll')}查阅证物</button></div></div></section>
 <div class="case-strip"><div>审理时间<b>2026.04.01　18:00</b></div><div>涉案奖项<b>世界最优秀男人奖</b></div><div>审理方式<b>公开听证</b></div><div>案件状态<b id="court-status">等待裁决</b></div></div>
 <section id="room"><aside><span class="eyebrow">EVIDENCE　/　03</span><h2>证物目录</h2>
 ${exhibits.map(([label],i)=>`<button class="spread" data-e="${i}"><span>0${i+1}　${label}</span></button>`).join('')}
 <button id="proof" class="line">${icon('prize')}查看 2022 年证书</button></aside>
 <article id="speech" aria-live="polite"></article></section>
 <div class="mobile-extra"><button id="rules-link">理事会章程</button><button id="archive-link">历史公报</button></div><footer class="spread"><span>© 1893 – 2026　世界卓越奖理事会</span>愚人节虚构听证</footer>`
 $('#old').onclick=$('#proof').onclick=original
 $('#charter').onclick=()=>show(`<div class="micro">存档本　/　1893</div><h2 id="dialog-title">回避制度补充条款</h2><p class="prose">第十七条　评委与候选人为同一人时，须回避。<br><br>第十八条　如全体评委均应回避，本年度改由群众投票。<br><br>第十九条　群众人数不足两人时，允许群众先想一想，再回答。</p>`)
 $('#rules-link').onclick=$('#charter').onclick
 $('#archive-link').onclick=original
 $('#join').onclick=()=>scrollToSection('speech')
 $('#inspect').onclick=()=>scrollToSection('room')
 function exhibit(i){
   const [name,sub,body]=exhibits[i],ok=i===witnesses[round]?.[2]
   const canUse=round<3&&!pressed
   show(`<div class="micro">证物 0${i+1}　/　${sub}</div><h2 id="dialog-title">${name}</h2><p class="prose">${body}</p><button class="dialog-action" id="cite">${canUse?'用这份证物质询':'收回卷宗'}</button><p id="aside-reply" role="status"></p>`)
   $('#cite').onclick=()=>{
     if(canUse&&!ok){$('#aside-reply').textContent=['证人说，这份材料无法证明提名流程存在问题。请核对往届名单。','统计师要求你出示原始样本量。','他坚持称这些都是组委会的事。得查查他自己花了什么钱。'][round];return}
     overlay.close()
     if(canUse){pressed=true;render();scrollToSection('speech')}
   }
 }
 $$('[data-e]').forEach((b,i)=>b.onclick=()=>exhibit(i))
 function render(){
  const el=$('#speech')
  if(round===3){
   el.innerHTML=`<div class="eyebrow">FINAL ORDER　/　附加证词 ${record.size} 份</div><h2>请签发你的裁决</h2>
    <p>共确认一位候选人，一张有效问卷，两张电影票。${record.size===3?'书记员另附了一张纸条。旁听席的女士说，周五有空。':'法庭尊重你未继续追问的部分，现将已知事实交付裁决。'}</p>
    ${orders.map(([t,name],i)=>`<button class="order spread" data-order="${i}"><b>${t}</b> ${name}</button>`).join('')}`
   $$('[data-order]').forEach((b,i)=>b.onclick=()=>{decision=orders[i];round++;render()})
  }else if(round===4){
   const [_,name,end,seal]=decision
   $('#court-status').textContent=seal
   el.innerHTML=`<div class="eyebrow">裁决书　·　033 / ${seal}</div><h2>${name}</h2><p>${end}</p><div class="action-group"><button class="dialog-action" id="doc">${icon('prize')}签发纪念证书</button><button class="quiet-action" id="again">再审一次</button></div>${unlock('review')}`
   $('#doc').onclick=()=>certificate({name:'周凯',english:'ZHOU KAI',title:name,origin:'首席陪审员签发',reason:'收录 '+record.size+' 份补充证词，经特别审查庭裁定，特颁此证。',seal,edition:'NO. 033',ink:'#15312c',accent:'#976c35',paper:'#fbf8eb',brand:'THE BEST MAN'})
   $('#again').onclick=()=>{record.clear();round=0;pressed=false;$('#court-status').textContent='等待裁决';render()}
   bindNote('review')
  }else{
   const [who,claim,,reply,q,a]=witnesses[round]
   el.innerHTML=`<div class="eyebrow">证人席　/　0${round+1} OF 03</div><h2>${who}</h2>
    <p>${pressed?reply:claim}</p>${!pressed?`<b>选择一份证物，反驳这段证词</b><div class="action-group">${[1,2,0].map(i=>`<button class="story-btn" data-use="${i}">${exhibits[i][0]}</button>`).join('')}</div>`:`<blockquote>${record.has(round)?a:`<button id="ask">追问　/　${q}</button>`}</blockquote><button class="dialog-action" id="next-w">${round===2?'进入裁决':'传下一位证人'}</button>`}`
   $$('[data-use]').forEach(b=>b.onclick=()=>exhibit(+b.dataset.use))
   if($('#ask'))$('#ask').onclick=()=>{record.set(round,a);render()}
   if(pressed)$('#next-w').onclick=()=>{pressed=false;round++;render();scrollToSection('speech')}
  }
 }
 render()
}
