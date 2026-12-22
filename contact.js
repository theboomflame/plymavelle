document.getElementById('copy-enquiry').addEventListener('click',async()=>{
  const input=document.getElementById('sample-enquiry'),result=document.getElementById('copy-result');
  try{await navigator.clipboard.writeText(input.value);result.textContent='Template copied. Nothing was sent.';}
  catch{input.focus();input.select();result.textContent='Template selected. Use your device’s Copy command.';}
});
