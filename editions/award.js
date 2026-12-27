import {$,$$,icon,stage,show,story,certificate,original,scrollToSection} from './core.js'

const awardData={
  name:'周凯',english:'ZHOU KAI',title:'世界最优秀男人奖',origin:'愚人节特别会议',
  reason:'以表彰他在连续三十三年相信自己这件事上，表现出的非凡毅力。',
  seal:'本人批准',edition:'33 CONSECUTIVE WINS',ink:'#302b22',accent:'#a07831',paper:'#fffaf0',brand:'THE BEST MAN'
}
const print = () => certificate(awardData)
const hearings = [
  ['评审委员会授奖词','本委员会谨将 2026 年度世界最优秀男人奖授予周凯，以表彰他在长期缺乏外部证据的情况下，仍能坚持独立判断。','查阅评审依据'],
  ['关于独立判断的说明','提名人、候选人、评委会主席分别在三份文件上签了字。\n经笔迹鉴定，三人均为周凯。','调取回避记录'],
  ['回避制度已严格执行','表决时，周凯先生主动离开了会场。\n会场随即因无人出席宣布休会。\n三分钟后，他以法定人数的身份回来了。','查看唯一的反对意见'],
  ['“你给自己发奖干嘛？”','答辩人沉默了一会儿。\n“当年想跟一个姑娘说我挺好的，怕她不信，就做了个网站。后来觉得她更好，又做了一个。”','签发今年的证书']
]
const years=[
  [1994,'首度当选','其余候选人要求重新计票。主办方表示，等找到第二张选票后立即安排。'],
  [2022,'第二十九次当选','据当年公报，已有 31,415,926 位女性表示周凯是个好人。统计部门至今无法解释数据为什么这么像圆周率。'],
  [2023,'第三十次当选','刻字师傅提出提前刻好未来十年的奖杯。评委会严厉批评了他，并要求按二十年报价。'],
  [2024,'第三十一次当选','历史上第一次出现平票。两张选票分别写着“周凯”和“Zhou Kai”，经翻译后顺利解决。'],
  [2025,'第三十二次当选','为避免结果过于可预测，委员会首次引入盲评。参评材料中隐去了名字，保留了网址。'],
  [2026,'第三十三次当选','经复核，周凯以一票优势胜出。落选者提出异议，称自己直到颁奖后才知道可以报名。']
]
const news=[
  ['2026.04.01','关于公布 2026 年度世界最优秀男人奖评选结果的公告','本届共收到有效提名一份，无效提名一份。无效原因是候选人将同一封邮件分别发送到了收件箱和抄送栏。\n\n经评审，周凯当选。为便利公众监督，即日起接受独立复核。'],
  ['2026.03.31','关于进一步规范利益回避制度的补充说明','评委不得与候选人有亲属关系。经查，本届评委与候选人系同一人，双方并非亲属，符合规定。'],
  ['2026.03.28','关于公开征集新一届评委的通知','新评委应有独立判断能力，须能在不接受任何暗示的情况下，准确写出“周凯”两个字。\n\n报名方式为当面告知。由于本人也在报名，暂时没有人接待。']
]

function recount() {
  show(`<div class="micro">INDEPENDENT REVIEW · 2026</div>
    <h2 id="dialog-title">公众复核表决</h2>
    <p class="prose">你是否同意将本年度世界最优秀男人奖授予周凯？本轮表决为匿名模拟，结果仅在本页显示。</p>
    <div class="review-choices"><button class="dialog-action">同意</button><button class="dialog-action">反对</button><button class="dialog-action">弃权</button></div>`)
  const results=[
    ['一致通过','你的一票使独立评委人数首次达到一人。主席终于可以松开一直举着的那只手了。'],
    ['反对意见已全文收录','系统发现，这是本奖项设立以来首次有人认真阅读复核表。经研究，授予你“世界最有主见的人”称号。\n\n周凯的奖暂不受影响。两个奖不冲突。'],
    ['评委集体回避','由于唯一一位独立评委决定弃权，原评委周凯不得不含泪恢复自己的表决权。']
  ]
  $$('.review-choices button').forEach((b,i)=>b.onclick=()=>{
    const [title,body]=results[i]
    show(`<div class="micro">${b.textContent}票 · 1</div><h2 id="dialog-title">${title}</h2><p class="prose">${body}</p><button id="again" class="dialog-action">重新表决</button> <button id="read" class="quiet-action">查看授奖词</button>`)
    $('#again').onclick=recount; $('#read').onclick=()=>story(hearings,print)
  })
}
function bulletin(index) {
  const [date,title,text]=news[index]
  show(`<div class="micro">公报　/　${date}</div><h2 id="dialog-title">${title}</h2><p class="prose">${text}</p><button class="dialog-action" id="review">申请复核</button>`)
  $('#review').onclick=recount
}

export function award() {
  stage.innerHTML=`
  <header class="g-head line">
    <button class="g-brand line" data-go="stage"><img src="assets/emblem.svg" alt=""><span>THE BEST MAN<small>WORLD AWARDS</small></span></button>
    <nav class="line"><button class="active" data-go="stage">年度揭晓</button><button data-go="history">历届得主</button><button data-go="news">奖项公告</button><button data-go="committee">评审委员会</button></nav>
  </header>
  <section class="g-hero">
    <div class="g-art"></div>
    <div class="g-motes" aria-hidden="true">${Array.from({length:26},(_,i)=>`<i style="--x:${(47*i+8)%100}%;--d:-${i*.71}s;--t:${6+i%7}s"></i>`).join('')}</div>
    <div class="g-copy appear">
      <div class="g-year center"><span></span>2026<span></span></div>
      <h1>世界最优秀男人奖</h1>
      <div class="g-kicker">THE BEST MAN IN THE WORLD</div>
      <div class="g-divider center"><i></i><b></b><i></i></div>
      <div class="g-recipient center"><span>年度获奖者</span></div>
      <div class="g-name center"><b>周凯</b><span>ZHOU KAI</span></div>
      <div class="g-actions center">
        <button id="citation" class="center">${icon('mail')}宣读授奖词</button>
        <button id="print" class="center">${icon('prize')}获奖证书</button>
      </div>
    </div>
  </section>
  <section id="news" class="g-news">
    <div class="g-lead line"><h2>最新公告</h2>
      <button class="line" data-news="0"><time>${news[0][0]}</time><span>${news[0][1]}</span></button>
      <button id="expand" class="line" aria-expanded="false">${icon('plus')}<span>全部公告</span></button></div>
    <div class="g-more" hidden>${news.slice(1).map(([date,title],i)=>`<button class="line" data-news="${i+1}"><time>${date}</time>${title}</button>`).join('')}</div>
  </section>
  <section class="g-section" id="history">
    <div class="g-small">LAUREATES</div><h2>历届获奖者</h2>
    <nav class="g-years">${years.map(([year])=>`<button>${year}</button>`).join('')}</nav>
    <div class="g-record" aria-live="polite"></div>
  </section>
  <section class="g-section" id="committee">
    <div class="g-small">THE COMMITTEE</div><h2>评审委员会</h2>
    <p>本奖创立于 1893 年，每年只授予一人。现任提名人、评审主席、监票人及网站维护人员经反复协商，决定仅报销一张回程车票。</p>
    <button class="g-plain" id="appeal">申请独立复核</button>
  </section>
  <footer class="g-foot spread"><span>THE BEST MAN　·　四月一日特别企划</span><a href="https://thebestman.top/">2022 原版</a></footer>`
  $('#citation').onclick=()=>story(hearings,print)
  $('#print').onclick=print
  $('#appeal').onclick=recount
  $$('[data-go]').forEach(b=>b.onclick=()=>scrollToSection(b.dataset.go))
  $$('[data-news]').forEach(b=>b.onclick=()=>bulletin(+b.dataset.news))
  $('#expand').onclick=()=>{
    const more=$('.g-more')
    more.hidden=!more.hidden
    $('#expand').setAttribute('aria-expanded',!more.hidden)
    $('#expand span').textContent=more.hidden?'全部公告':'收起公告'
  }
  const tabs=$$('.g-years button')
  const select=index=>{
    tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
    const [year,title,text]=years[index]
    $('.g-record').innerHTML=`<div class="appear"><h3>周凯　<small>${title}</small></h3><p>${text}</p>${year===2022?'<button class="g-plain" id="original">查看当年证书</button>':''}</div>`
    if(year===2022) $('#original').onclick=original
  }
  tabs.forEach((b,i)=>b.onclick=()=>select(i))
  select(1)
}
