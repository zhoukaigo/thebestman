import {$,stage,read,save,canvasLoop,reduced,overlay} from './core.js'

// Deliberately small sprites. Pixel size is scaled to the playfield.
const player=[
  '....kkkkkkk....',
  '...kkkkkkbkk...',
  '..kkbbkkkkkkk..',
  '..kkkkkkkkkkk..',
  '..kksskkssskk..',
  '..kswwsswwssk..',
  '.kswkwwwwkwssk.',
  '.ksskkssskkssk.',
  '..kspssssspssk.',
  '...kssmmmssk...',
  '..kkkssssskkk..',
  '.kskbbwrrwbbksk',
  '.kkkbbbrwbbbkkk',
  '...kbbbybbbk...',
  '...kbbbybbbk...',
  '...kkkkkkkkk...',
  '...kbbkkbbk....',
  '..kkkk..kkkk...'
]
const trophy=[
  '..kkkkkkkkk..','kkkywwyyyykkk','kysywyyyygyyk',
  'kgkywyyyygkgk','.kkgyyyygkkk.','...kgggggk...',
  '....kgygk....','.....kyk.....','....kkykk....',
  '...kyyyyyk...','..kkkkkkkkk..'
]
const card=[
  'kkkkkkkkkkkkkk','krrrrrrrrrrrrk','krwwwwwwwwwwrk',
  'krwwrrwwrrwwrk','krwrrrrrrrrwrk','krwwrrrrrrwwrk',
  'krwwwrrrrwwwrk','krwwwwrrwwwwrk','krrrrrrrrrrrrk',
  'kkkkkkkkkkkkkk'
]
const palette={k:'#191733',s:'#ffc48c',w:'#fffce7',b:'#343865',r:'#fc4161',y:'#ffda27',g:'#db7323',p:'#fa8667',m:'#a43a4d'}
function paint(c,rows,x,y,unit){
  const left=Math.floor(x-rows[0].length*unit/2), top=Math.floor(y-rows.length*unit)
  rows.forEach((row,j)=>[...row].forEach((v,i)=>{
    if(v==='.')return
    c.fillStyle=palette[v];c.fillRect(left+i*unit,top+j*unit,unit,unit)
  }))
}
export function arcade(){
  const recordKey='thebestman.arcade.record'
  let best=read(recordKey,0), playing=false, paused=false, score, time, prev, next, combo, count
  let pos=.5, aim=.5, items=[],effects=[]
  const keys=new Set()
  stage.innerHTML=`<section class="a-field">
    <header>THE BEST MAN　/　ARCADE</header>
    <canvas aria-label="控制像素周凯接奖杯的游戏区域"></canvas>
    <div class="a-hud" hidden><b id="points"></b><b id="clock"></b><button id="pause">暂停</button></div>
    <div class="a-panel"><strong>THE BEST MAN</strong><h1>连冠保卫战</h1>
    <div class="a-rules"><p>接住奖杯，躲开粉色好人卡。</p><p>左右滑动或用方向键移动周凯，限时 20 秒。</p></div>
    <button id="play">开始挑战</button><div id="best">最高分　${best}</div></div>
    <footer>奖杯 +10　·　好人卡 −5　·　连击有奖励</footer>
  </section>`
  const canvas=$('.a-field canvas'), hud=$('.a-hud'), panel=$('.a-panel')
  function update(){
    $('#points').textContent='得分 '+score+'　×'+combo
    $('#clock').textContent=Math.ceil(time)+' 秒'
  }
  function begin(){
    score=0;time=20;next=.2;count=combo=0;items=[];effects=[];playing=true;paused=false;prev=0
    pos=aim=.5;panel.hidden=true;hud.hidden=false;$('#pause').textContent='暂停';update()
  }
  function finish(){
    playing=false;best=Math.max(best,score);save(recordKey,best)
    hud.hidden=true;panel.hidden=false
    $('.a-panel strong').textContent=`${score} 分 · 接住 ${count} 座奖杯`
    $('.a-panel h1').textContent=score>=150?'卫冕成功':score>=80?'险胜一票':'紧急补选'
    $('.a-rules').textContent=score>=150?'主办方已加急采购第二个奖杯柜。':score>=80?'计票员周凯拒绝透露关键一票的来源。':'评委建议再给自己一次机会。'
    $('#play').textContent='再来一局';$('#best').textContent='最高分　'+best
  }
  function pause(){
    if(!playing)return
    paused=!paused;prev=0;keys.clear()
    $('#pause').textContent=paused?'继续':'暂停'
    if(paused){panel.hidden=false;$('.a-panel h1').textContent='已暂停';$('.a-panel strong').textContent='TIME OUT'
      $('.a-rules').textContent='周凯正在后台整理领结。';$('#play').textContent='继续挑战'}
    else panel.hidden=true
  }
  $('#play').onclick=()=>paused?pause():begin()
  $('#pause').onclick=pause
  const steer=e=>{
    const r=canvas.getBoundingClientRect()
    aim=(e.clientX-r.left)/r.width
  }
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);steer(e)}
  canvas.onpointermove=e=>{if(e.buttons||e.pointerType==='mouse')steer(e)}
  const controller=new AbortController(), options={signal:controller.signal}
  window.addEventListener('keydown',e=>{
    if(overlay.open||!playing)return
    if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();keys.add(e.key)}
    if(e.code==='KeyP'&&!e.repeat)pause()
  },options)
  window.addEventListener('keyup',e=>keys.delete(e.key),options)
  window.addEventListener('blur',()=>{keys.clear();if(playing&&!paused)pause()},options)
  const clamp=(x,a,b)=>Math.min(Math.max(x,a),b)
  const stop=canvasLoop(canvas,(c,w,h,t)=>{
    const dt=prev?Math.min(.05,(t-prev)/1000):0
    prev=t
    if(paused)return
    const unit=clamp(Math.round(Math.min(w/105,h/140)),3,6), floor=h*.875, width=unit*15
    c.clearRect(0,0,w,h)
    if(playing){
      time=Math.max(0,time-dt)
      if(keys.size) aim=pos+((+keys.has('ArrowRight'))-(+keys.has('ArrowLeft')))*dt*1.15
      pos=clamp(pos+clamp(aim-pos,-dt*2,dt*2),width*.5/w,1-width*.5/w)
      next-=dt
      if(next<=0){
        const bad=Math.random()<.29
        items.push({x:.075+Math.random()*.85,y:0,speed:.36+(20-time)*.012+Math.random()*.07,bad})
        next=.35+time*.009
      }
      items=items.filter(item=>{
        item.y+=dt*item.speed
        const x=item.x*w,y=item.y*h
        if(y>floor-17*unit&&y<floor+4*unit&&Math.abs(x-pos*w)<unit*11){
          if(item.bad)combo=0
          else{combo++;count++}
          const delta=item.bad?-5:10+Math.min(5,combo-1)*2
          score=Math.max(0,score+delta)
          effects.push({value:delta>0?'+'+delta:String(delta),x,y,life:.55})
          return false
        }
        if(y>floor+5*unit){if(!item.bad)combo=0;return false}
        paint(c,item.bad?card:trophy,x,y,Math.max(3,unit-1))
        return true
      })
      effects=effects.filter(a=>{
        a.life-=dt;a.y-=dt*95;c.globalAlpha=Math.min(1,Math.max(0,a.life*3))
        c.font='bold 26px monospace';c.lineWidth=5;c.strokeStyle='#281a43';c.fillStyle=a.value[0]==='+'?'#fff573':'#ffa9d0'
        c.strokeText(a.value,a.x-18,a.y);c.fillText(a.value,a.x-18,a.y);c.globalAlpha=1
        return a.life>0
      })
      update()
      if(time<=0)finish()
    }
    const bob=reduced.matches?0:Math.floor(t/280)%2*unit
    paint(c,player,pos*w,floor-bob,unit)
  })
  return ()=>{controller.abort();stop()}
}
