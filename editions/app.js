import {start} from './core.js'
import {award} from './award.js'
import {press,sale} from './specials.js'
import {ballot} from './ballot.js'
import {arcade} from './arcade.js'

start('THE BEST MAN','https://thebestman.top/',[
  {id:'award',title:'世界最优秀男人奖',desc:'黑金典礼 · 复核连任结果',mount:award,color:'#080706',pos:'95%'},
  {id:'press',title:'环球晚报',desc:'号外 · 在发布会上追问周凯',mount:press,color:'#f3efe3'},
  {id:'ballot',title:'星际计票中心',desc:'转动地球 · 发起跨星球投票',mount:ballot,color:'#051315',art:'svg'},
  {id:'arcade',title:'连冠保卫战',desc:'像素街机 · 接奖杯，躲好人卡',mount:arcade,color:'#117eac'},
  {id:'sale',title:'春季拍卖会',desc:'为周凯的自信举牌竞价',mount:sale,color:'#faf9f5'}
])
