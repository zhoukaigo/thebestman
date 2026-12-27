import {archive} from './epilogue.js'
import {review} from './review.js'
import {studio} from './studio.js'
import {desk} from './desk.js'
import {index} from './index.js'
import {summit} from './summit.js'
import {start} from './core.js'
import {award} from './award.js'
import {press,sale} from './specials.js'
import {ballot} from './ballot.js'
import {arcade} from './arcade.js'

start('THE BEST MAN','https://thebestman.top/',[
  {id:'review',title:'复审听证会',desc:'查阅证物，质询三位证人，签署裁决',mount:review,color:'#122929',pos:'74%'},
  {id:'studio',title:'直播事故',desc:'接管四路机位，决定七分钟播什么',mount:studio,color:'#101217'},
  {id:'desk',title:'凌晨的桌面',desc:'还原旧电脑里那份消失的网页',mount:desk,color:'#336696',pos:'50%',art:'svg'},
  {id:'index',title:'周凯自信指数',desc:'一场由你掌舵的声誉危机',mount:index,color:'#101824',pos:'50%',art:'svg'},
  {id:'summit',title:'登顶计划',desc:'背着奖杯，挑选一条上山的路',mount:summit,color:'#15293a',pos:'70%'},
  {id:'award',title:'世界最优秀男人奖',desc:'黑金典礼 · 复核连任结果',mount:award,color:'#080706',pos:'95%'},
  {id:'press',title:'环球晚报',desc:'号外 · 在发布会上追问周凯',mount:press,color:'#f3efe3'},
  {id:'ballot',title:'星际计票中心',desc:'转动地球 · 发起跨星球投票',mount:ballot,color:'#051315',art:'svg'},
  {id:'arcade',title:'连冠保卫战',desc:'像素街机 · 接奖杯，躲好人卡',mount:arcade,color:'#117eac'},
  {id:'sale',title:'春季拍卖会',desc:'为周凯的自信举牌竞价',mount:sale,color:'#faf9f5'}
],archive)
