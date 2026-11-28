const KEY='rdigit3';
const DEF_STEP=()=>({type:'digit',appear:'direct',trig:'tap',ind:true,indDur:1,delay:0.5});
const DEF_EFFECT=()=>({name:'',steps:[DEF_STEP()],home:false,shot:'',sleep:false});
function load(){let d;try{d=JSON.parse(localStorage.getItem(KEY))}catch(e){}
d=d||{};d.g=Object.assign({hide:false},d.g);
d.slots=d.slots||[];while(d.slots.length<10)d.slots.push(null);d.active=d.active||0;return d}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d));return true}catch(e){return false}}
