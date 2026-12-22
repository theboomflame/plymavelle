(() => {
  const stage=document.querySelector('#viewport'),model=document.querySelector('#model');
  if(!stage || !model)return;
  const get=id=>document.getElementById(id);
  const catalog={
   mailer:{name:'Mailer box',copy:'A corrugated box for shipping products directly to customers.',min:'100 units',use:'Direct-to-customer orders',link:'Plan a mailer run'},
   carton:{name:'Folding carton',copy:'A lightweight paperboard box for products displayed on a shelf.',min:'250 units',use:'Retail shelves and gifting',link:'Plan a carton run'},
   sleeve:{name:'Paper sleeve',copy:'An open-ended paper band that fits around a box or tray you already use.',min:'250 units',use:'Existing boxes and trays',link:'Plan a sleeve run'}
  };
  let x=-23,y=-33,drag=null;
  function draw(){model.style.setProperty('--x',x+'deg');model.style.setProperty('--y',y+'deg');}
  function reset(){x=-23;y=-33;draw();}
  function turn(tx,ty){x=Math.max(-75,Math.min(75,x+tx));y=(y+ty)%360;draw();}
  const opts=[...document.querySelectorAll('[data-shape-select]')];
  opts.forEach(b=>b.addEventListener('click',()=>{
    const key=b.dataset.shapeSelect,s=catalog[key]; if(!s)return;
    opts.forEach(o=>o.setAttribute('aria-pressed',String(o===b)));
    model.dataset.shape=key;get('model-name').textContent=s.name;
    for(const [id,text] of [['model-description',s.copy],['model-minimum',s.min],['model-use',s.use]]){const detail=get(id);if(detail)detail.textContent=text;}
    get('model-link').textContent=s.link;get('model-link').href='/planner.html?format='+key;
    reset();
  }));
  stage.addEventListener('pointerdown',e=>{if(e.button!==0||drag)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};stage.setPointerCapture(e.pointerId);});
  stage.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;turn(dy*.42,dx*.56);drag.x=e.clientX;drag.y=e.clientY;});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(type,e=>{if(e.pointerId===drag?.id)drag=null;});
  stage.addEventListener('keydown',e=>{
    const delta={ArrowLeft:[0,-15],ArrowRight:[0,15],ArrowUp:[-15,0],ArrowDown:[15,0]}[e.key];
    if(delta){e.preventDefault();turn(...delta);}
  });
  document.querySelectorAll('[data-turn]').forEach(b=>b.addEventListener('click',()=>turn(0,Number(b.dataset.turn)*30)));
  get('reset-view').addEventListener('click',reset);
  reset();
})();
