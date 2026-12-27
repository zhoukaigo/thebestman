import {$,$$,stage,show,icon,overlay} from './core.js'

const qa=[
  ['你是否在赛前就知道结果？','我也是今天下午六点，跟大家一起在网站上看到的。','记者追问是谁更新了网站。周凯低头研究了三分钟话筒。'],
  ['三千多万张好人卡从哪来的？','我方始终严格执行实名制，每一张都是写给周凯本人的。','记者问是否有重复计数。他说，每次拒绝对他来说都是一次全新的体验。'],
  ['如何看待终身成就奖的提议？','我坚决反对。这样明年就没有正当理由再买一套西装了。','财务处证实，三十三年的西装实际上是同一套。'],
  ['你最想感谢哪位评委？','邹家璐。','记者提醒她从未担任评委。周凯说，嗯，所以她那一票才最难拿。']
]
export function press(){
  stage.innerHTML=`<div class="paper">
    <header class="p-meta spread"><b>THE DAILY GLOBE　/　特别号外</b><time>二〇二六年四月一日　星期三</time></header>
    <div class="p-mast"><span>创刊于一八九三年<br>每日出版一份</span><h1>环球晚报</h1><span>独家报道<br>仅印一份</span></div>
    <div class="p-rubric spread"><span>国际新闻　/　人物专访</span><b>THE DAILY GLOBE</b><span>零售价　一枚硬币</span></div>
    <article>
      <figure><img src="assets/press.webp" alt="举起奖杯的背影与新闻摄影记者，黑白情景插图"><figcaption>图为获奖者向记者展示第三十三座奖杯。　<small>情景配图</small></figcaption></figure>
      <div class="p-story">
        <div class="p-tag">号外</div>
        <h2>又是周凯！<br>本报决定明年<br>直接用旧稿</h2>
        <h3>世界最优秀男人奖连续三十三年未易主</h3>
        <p><b>本报讯</b>　昨日本报编辑部发生一起严重事故。实习生误将去年的获奖报道发往印刷厂，直至报纸售罄，竟无一人发现。</p>
        <p>经核对，全文仅有两处错误。其一，年份。其二，文末的“明年或有悬念”。</p>
        <button class="p-ask">进入记者提问席</button>
        <div class="p-status" aria-live="polite">新闻发布会记录　·　共四问</div>
      </div>
    </article>
    <footer class="spread"><b>更正启事</b><p>昨日头版将“众望所归”误印为“自我感觉良好”。经与本人确认，均可。</p></footer>
  </div>`
  const seen=new Set()
  function ask(){
    show(`<div class="micro">环球晚报　/　记者席</div><h2 id="dialog-title">请向周凯提问</h2>
      <div class="p-questions">${qa.map(([q],i)=>`<button class="spread">${q}${seen.has(i)?icon('check'):icon('plus')}</button>`).join('')}</div>`)
    $$('.p-questions button').forEach((button,i)=>button.onclick=()=>{
      seen.add(i)
      $('.p-status').textContent=seen.size===4?'采访结束。速记员要求匿名。':`已记录 ${seen.size} / 4 条回答`
      const [question,answer,note]=qa[i]
      show(`<div class="micro">现场速记　/　周凯答记者问</div><h2 id="dialog-title">${question}</h2>
      <blockquote class="p-quote">“${answer}”</blockquote>
      <p class="prose">${note}</p><button class="dialog-action" id="another">${seen.size===4?'结束采访':'继续追问'}</button>`)
      $('#another').onclick=seen.size===4?()=>overlay.close():ask
    })
  }
  $('.p-ask').onclick=ask
}

const rivals=['后排戴墨镜的先生','电话委托人 Z','戴假胡子的先生']
export function sale(){
  let turn=0, price=1
  stage.innerHTML=`<header class="s-head line">KAI’S <span>春季特别拍卖</span></header>
    <div class="s-grid">
      <figure><img src="assets/sale.webp" alt="以剥开果皮的金香蕉表现周凯的自信"><figcaption class="spread"><span>LOT 033　/　唯一一件</span><button id="magnify" class="line">${icon('plus')}查看大图</button></figcaption></figure>
      <article class="s-info">
        <div class="s-label">当代艺术 · 2026 春拍</div>
        <h1>周凯的自信</h1>
        <em>Unshakable, 1994–2026</em>
        <p>纯金外壳，内部成分不明。历经三十三届评选、无数质疑及三千多万张好人卡，品相完好，甚至略有膨胀。</p>
        <button class="s-detail">查阅品相报告</button>
        <section class="s-bid" aria-live="polite"></section>
        <small>趣味模拟场 · 掌声为竞价单位，不涉及真实交易</small>
      </article>
    </div>`
  $('#magnify').onclick=()=>show('<h2 id="dialog-title">LOT 033</h2><img class="s-full" src="assets/sale.webp" alt="金香蕉藏品细节">')
  $('.s-detail').onclick=()=>show(`<div class="micro">CONDITION REPORT</div><h2 id="dialog-title">表面无明显谦虚痕迹</h2><p class="prose">尺寸　随在场人数增加而增大。\n来源　艺术家本人坚称与生俱来。\n保养　每日一句“你真厉害”。\n瑕疵　遇到邹家璐本人，偶尔会变成结巴。\n\n买家须自备足够大的房间安置本藏品。</p>`)
  const bid=$('.s-bid')
  const end=won=>{
    bid.innerHTML=`<div class="s-hammer appear">落槌成交 · ${price} 次掌声</div>
    <p>${won?'恭喜，你拍下了这份自信。周凯说他一点儿也不担心，他随时能再长出一份。':'成交人摘下了墨镜，撕掉假胡子，挂断电话。原来，三个竞价人都是周凯。'}</p>
    <button class="s-raise" id="auction-reset">重新开拍</button>`
    $('#auction-reset').onclick=()=>{turn=0;price=1;update()}
  }
  function update(){
    bid.innerHTML=`<div class="s-label">${turn?'当前叫价':'起拍价'}</div>
      <div class="s-price appear">${price} <span>次掌声</span></div>
      <div class="s-log">${turn?`${rivals[turn-1]}加了 ${[2,5,10][turn-1]} 次掌声。`:'拍卖师正在等待第一位举牌人。'}</div>
      <div class="s-buttons line"><button class="s-raise">举牌 +${[1,5,10,20][turn]}</button><button class="s-pass">放弃竞价</button></div>`
    $('.s-raise').onclick=()=>{
      price += [1,5,10,20][turn]
      if(turn===3) return end(true)
      price += [2,5,10][turn++]
      update()
    }
    $('.s-pass').onclick=()=>{if(!turn)price+=1;end(false)}
  }
  update()
}
