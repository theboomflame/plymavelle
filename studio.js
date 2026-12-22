const products={mailer:{name:"Mailer box",base:212,min:100},carton:{name:"Folding carton",base:113,min:250},sleeve:{name:"Paper sleeve",base:68,min:250}};
function quote(format,count,size,print,timing){
 const p=products[format]; if(!Number.isInteger(count)||count<p.min||count>10000)return null;
 const factor={small:.85,standard:1,large:1.28}[size], volume=count>=1000?.75:count>=500?.88:1;
 const each=Math.round((p.base*factor+{plain:0,one:27,full:49}[print])*volume);
 const setup={plain:0,one:6500,full:10500}[print],rush=timing==="rush";
 const total=each*count+setup;
 return {each,setup,total:rush?Math.round(total*1.2):total,time:rush?"5–8 business days":"10–15 business days"};
}
if(typeof module!=="undefined")module.exports={quote};
if(typeof document!=="undefined"){
 const el=id=>document.getElementById(id), f=el("form"), gbp=new Intl.NumberFormat("en-GB",{style:"currency",currency:"GBP"}), money=n=>gbp.format(n/100);
 let data;
 function render(){
 const d=new FormData(f); const format=d.get("format"),p=products[format],q=el("quantity"),n=q.valueAsNumber;
 const size=el("size"), print=el("print"), timing=el("timing");
 q.min=p.min; el("minimum").textContent="Minimum: "+p.min.toLocaleString("en-GB")+" units.";
 const r=quote(format,n,size.value,print.value,timing.value);
 el("validation").hidden=!!r; el("validation").textContent=r?"":"Enter a whole number between "+p.min+" and 10,000."; q.setAttribute("aria-invalid",String(!r)); el("download").disabled=!r;
 el("spec").textContent=p.name; el("amount").textContent=r?money(r.total):"Not available";
 el("unit").textContent=r?money(r.each):"—";el("setup").textContent=r?money(r.setup):"—"; el("time").textContent=r?r.time:"—";
 data=r?["Plymavelle | Sample packaging brief","Sample packaging estimate. Values are illustrative.","","Format: "+p.name,"Quantity: "+n,"Size: "+size.selectedOptions[0].text,"Finish: "+print.selectedOptions[0].text,"Estimated unit price: "+money(r.each),"Print setup: "+money(r.setup),"Rush surcharge: "+(timing.value==="rush"?"20%":"None"),"Estimated total: "+money(r.total)+" (shipping and tax excluded)","Estimated production: "+r.time,"","This file is not a quote or order. Nothing has been sent."].join("\n"):null;
 }
 f.addEventListener("input",()=>{render();el("message").textContent="No details needed. Nothing is sent.";});
 f.addEventListener("reset",()=>setTimeout(()=>{render();el("message").textContent="Sample settings restored.";},0));
 f.addEventListener("submit",e=>e.preventDefault());
 const preset=new URLSearchParams(window.location.search).get("format");
 if(["mailer","carton","sleeve"].includes(preset)){
   const radio=f.querySelector('input[value="'+preset+'"]'); if(radio)radio.checked=true;
 }
 el("download").addEventListener("click",()=>{if(!data)return;const url=URL.createObjectURL(new Blob([data],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=url;a.download="plymavelle-packaging-specification.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);el("message").textContent="Specification downloaded. Nothing was sent.";});
 render();
}