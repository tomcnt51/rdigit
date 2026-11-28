const KEY='rdigit';
const DEF_EFFECT=()=>({name:'',appear:'direct',n:3,trig:['tap','tap','tap','tap','tap','tap'],finale:'none',shot:''});
function load(){let d;try{d=JSON.parse(localStorage.getItem(KEY))}catch(e){}
d=d||{};d.g=Object.assign({fun:true,hide:false,ind:true,delay:0.5},d.g);
d.slots=d.slots||[];while(d.slots.length<10)d.slots.push(null);d.active=d.active||0;return d}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d));return true}catch(e){return false}}
