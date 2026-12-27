import {$,$$,stage,canvasLoop,reduced,show,overlay} from './core.js'

// Coarse silhouettes for the rotating dot display. These are decorative, not a map.
const outlines=[
  [[-168,66],[-155,71],[-130,69],[-113,73],[-98,69],[-80,74],[-55,52],[-65,46],[-82,26],[-97,28],[-86,16],[-78,8],[-92,14],[-105,19],[-118,33],[-124,49],[-139,59],[-161,55]],
  [[-81,8],[-69,12],[-49,3],[-35,-5],[-42,-23],[-55,-36],[-65,-55],[-72,-51],[-76,-19],[-82,-4]],
  [[-53,60],[-73,77],[-30,83],[-18,72],[-32,64]],
  [[-17,16],[-7,35],[9,37],[28,32],[34,27],[44,11],[51,11],[42,-6],[38,-19],[28,-35],[17,-34],[11,-15],[10,3],[-6,5]],
  [[-9,36],[-10,44],[7,54],[6,59],[28,71],[36,63],[63,69],[102,77],[141,70],[180,68],[163,56],[149,58],[135,49],[126,39],[121,24],[107,18],[106,9],[100,15],[103,2],[95,14],[87,23],[77,7],[68,23],[57,26],[50,16],[44,13],[35,31],[29,39],[21,36],[14,44],[1,42]],
  [[112,-22],[130,-11],[138,-17],[145,-11],[154,-27],[148,-39],[133,-32],[116,-35]],
  [[129,31],[142,45],[145,43],[138,34]],[[102,1],[116,-5],[130,-8],[121,-10],[105,-6]],
  [[110,5],[119,6],[117,-4],[110,-3]],[[131,-2],[150,-6],[145,-10],[133,-7]],
  [[-8,50],[-4,59],[2,52]],[[47,-13],[50,-14],[47,-26],[44,-21]]
]
function land(lon,lat){
  return outlines.some(shape=>{
    let isInside=false
    shape.forEach(([x,y],i)=>{
      const [a,b]=shape[(i+1)%shape.length]
      if((y>lat)!==(b>lat)&&lon<(a-x)*(lat-y)/(b-y)+x) isInside=!isInside
    })
    return isInside
  })
}
let world
function globe(canvas){
  if(!world){
    world=[]
    for(let v=-80;v<=83;v+=2){
      const lat=v*Math.PI/180, radius=Math.cos(lat)
      for(let u=-180;u<180;u+=2/radius) {
        const continent=land(u,v)
        if(continent||Math.abs(v%14)<1)world.push([u*Math.PI/180,Math.sin(lat),radius,continent])
      }
    }
  }
  let angle=-1.72,grab,previous=0
  canvas.onpointerdown=e=>{grab=e.clientX;canvas.setPointerCapture(e.pointerId)}
  canvas.onpointermove=e=>{if(grab==null)return;angle+=(e.clientX-grab)*.009;grab=e.clientX}
  canvas.onlostpointercapture=()=>{grab=null}
  canvas.onkeydown=e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.15:.15}
  }
  return canvasLoop(canvas,(c,w,h,t)=>{
    const r=Math.min(w,h)*.35
    if(grab==null&&!reduced.matches) angle+=Math.min(40,t-previous)*.0001
    previous=t
    c.clearRect(0,0,w,h);c.save();c.translate(w/2,h/2);c.rotate(-.23)
    const halo=c.createRadialGradient(0,0,0,0,0,1.32*r)
    for(const [p,color] of [[0,'#061a20'],[.6,'#05262a'],[.746,'#137570'],[.758,'#44edc8'],[.765,'#124948'],[1,'#081b2000']])halo.addColorStop(p,color)
    c.fillStyle=halo;c.fillRect(-r*1.4,-r*1.4,r*2.8,r*2.8)
    c.strokeStyle='#6deed93d';c.lineWidth=.9
    for(let i=0;i<12;i++){
      c.beginPath();c.ellipse(0,0,Math.abs(Math.sin(angle+i*Math.PI/12))*r,r,0,0,2*Math.PI);c.stroke()
    }
    for (const [lon,y,scale,onLand] of world) {
      const z=Math.cos(lon+angle)*scale
      if(z<=0) continue
      const x=Math.sin(lon+angle)*scale*r
      c.fillStyle=onLand?'#84ffdf':'#459c9c'
      c.globalAlpha=onLand?.4+.6*z:.6
      const size=Math.max(.85,r*(onLand?.012:.006))
      c.fillRect(x-size/2,-y*r,size,size)
    }
    c.globalAlpha=1
    for(let i=0;i<3;i++){
      const a=i*.82-.7, b=reduced.matches?i*1.7:t*.00048+i*1.7
      c.save();c.rotate(a)
      c.strokeStyle=i?'#8cfdf65e':'#a2ffd988'
      c.setLineDash(i===2?[4,6]:[]);c.beginPath();c.ellipse(0,0,r*1.36,r*.51,0,0,Math.PI*2);c.stroke()
      c.fillStyle=i===1?'#eddb67':'#bbffef';c.shadowColor=c.fillStyle;c.shadowBlur=14
      c.beginPath();c.arc(Math.cos(b)*r*1.36,Math.sin(b)*r*.51,4.1,0,Math.PI*2);c.fill();c.restore()
    }
    c.restore()
  })
}

const planets=[
  ['月球','月球代表申请把地球上的得票数除以六，因为在这里，周凯的话没那么有分量。','申请驳回。票数没有重量。'],
  ['火星','火星代表坚持要看到获奖者的火星居住证明。','秘书处提交了一张聊天截图。他曾连续三个小时不回消息，朋友问他是不是去了火星。证明成立。'],
  ['冥王星','冥王星提出反对。既然自己都可能被取消行星资格，为什么周凯不能被取消参选资格？','经友好协商，双方同意相互承认对方的历史地位。']
]
export function ballot(){
  const votes=new Map()
  stage.innerHTML=`<header class="orbit-head line"><i></i>ORBITAL　/　TBM</header>
   <section class="orbit-main">
     <div class="orbit-scope"><canvas tabindex="0" aria-label="拖动或用左右键旋转地球"></canvas><span>EARTH　·　拖动旋转地球</span></div>
     <article>
       <div class="orbit-status">模拟通讯　/　地球站　·　2026</div>
       <h1>星际计票中心</h1>
       <p>周凯已在地球连任三十三次。为扩大竞争范围，本届评选首次接入地外选区。</p>
       <div class="orbit-count spread"><span>已回传的选票</span><b>00 / 03</b></div>
       <div class="orbit-options">${planets.map(([planet],i)=>`<button class="spread"><strong>${planet}</strong><span>接入频道</span></button>`).join('')}</div>
       <div id="outcome" aria-live="polite"></div>
     </article>
   </section>`
  function transmit(i){
    const [name,motion,reply]=planets[i]
    show(`<div class="micro">INCOMING　/　${name}代表团</div><h2 id="dialog-title">${name}来电</h2>
      <p class="prose">${motion}\n\n地球站回复　${reply}</p>
      <div class="orbit-ballots line"><button class="dialog-action">投给周凯</button><button class="dialog-action">要求换人</button></div>`)
    $$('.orbit-ballots button').forEach((b,v)=>b.onclick=()=>{
      votes.set(i,v===0)
      overlay.close()
      $$('.orbit-options span')[i].textContent=v===0?'已赞成 · 改票':'已反对 · 改票'
      $('.orbit-count b').textContent='0'+votes.size+' / 03'
      if(votes.size===3) {
        const score=[...votes.values()].filter(Boolean).length
        $('#outcome').innerHTML=`<button>公布结果 · ${score} 票赞成　${3-score} 票反对</button>`
        $('#outcome button').onclick=()=>result(score)
        result(score)
      }
    })
  }
  function result(count){
    const verdict=['地球正式退出本次评选，连同本届唯一的候选人一起。周凯宣布，今后将专心保卫地球区冠军。','星际提名落选。秘书处宣布紧急增设“宇宙里最不服输的地球人”奖，周凯亲自到场接受。','两票通过。唯一投反对票的星球，获赠一本厚达三千页的《请再考虑一下》。','全票通过。宇宙深处刚刚传来一条很微弱的信号。“等一下，我还没报上名。”']
    show(`<div class="micro">FINAL TALLY　/　${count} 比 ${3-count}</div><h2 id="dialog-title">${count>1?'周凯成功出线':'周凯止步地球'}</h2><p class="prose">${verdict[count]}</p><button class="dialog-action" id="orbit-replay">重新投票</button>`)
    $('#orbit-replay').onclick=()=>{
      votes.clear();$('.orbit-count b').textContent='00 / 03'
      $$('.orbit-options span').forEach(el=>el.textContent='接入频道')
      $('#outcome').replaceChildren();overlay.close()
    }
  }
  $$('.orbit-options button').forEach((b,i)=>b.onclick=()=>transmit(i))
  return globe($('.orbit-scope canvas'))
}
