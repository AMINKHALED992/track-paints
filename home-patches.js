(()=>{const A=["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNjAgMjAwIj48cmVjdCB3aWR0aD0iMzYwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2ViZTZmNSIvPjxwYXRoIGQ9Ik02MCAzOGgyNDB2MTMwSDYweiIgZmlsbD0iI2ZiZmFmOCIgc3Ryb2tlPSIjYjhhZWNiIi8+PC9zdmc+","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNjAgMjAwIj48cmVjdCB3aWR0aD0iMzYwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2YwZTlkYyIvPjxyZWN0IHg9Ijg1IiB5PSI0OCIgd2lkdGg9IjE5MCIgaGVpZ2h0PSIxMTUiIGZpbGw9IiNlN2Q5YzgiIHN0cm9rZT0iI2I5YWE5OCIvPjxwYXRoIGQ9Ik0xMDMgNjVoMTU0djg1SDEwM3oiIGZpbGw9IiNjYmRjZGQiLz48Y2lyY2xlIGN4PSIyNDAiIGN5PSI2MyIgcj0iMTAiIGZpbGw9IiNlOWQyYTkiLz48L3N2Zz4=","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNjAgMjAwIj48cmVjdCB3aWR0aD0iMzYwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2U4ZWVmMCIvPjxwYXRoIGQ9Ik02MyA4NyAxODAgMzBsMTE3IDU3djkxSDYzeiIgZmlsbD0iI2Y0ZWVlNSIgc3Ryb2tlPSIjODc5OTlkIi8+PHBhdGggZD0iTTUwIDkxTDE4MCAyM2wxMzAgNjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzliODk3ZCIgc3Ryb2tlLXdpZHRoPSIxMiIvPjxjaXJjbGUgY3g9IjI4MiIgY3k9IjU3IiByPSIxMiIgZmlsbD0iI2VlZDdhNyIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNjAgMjAwIj48cmVjdCB3aWR0aD0iMzYwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2U5ZWVmMCIvPjxwYXRoIGQ9Ik01NCAxNjAgMTI0IDQ5bDY5IDExMXpNMTkzIDE2MCAyNTggNTlsNTggMTAxeiIgZmlsbD0iI2Y4ZjVlYyIgc3Ryb2tlPSIjOTNhMWE0Ii8+PGNpcmNsZSBjeD0iMjgzIiBjeT0iMzgiIHI9IjEzIiBmaWxsPSIjZjBkOWFkIi8+PC9zdmc+","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNjAgMjAwIj48cmVjdCB3aWR0aD0iMzYwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2VlZTlmMCIvPjxwYXRoIGQ9Ik03MCAxNjEgMTE5IDcybDY0IDg5em0xMTMgMCA0Ny0xMTMgNjQgMTEzeiIgZmlsbD0iI2U4ZDliZiIgc3Ryb2tlPSIjOWQ4ZjlkIi8+PGNpcmNsZSBjeD0iMTcyIiBjeT0iODIiIHI9IjI4IiBmaWxsPSIjZDhjOWU3Ii8+PGNpcmNsZSBjeD0iMTcyIiBjeT0iODIiIHI9IjE0IiBmaWxsPSIjZjRlZWU3Ii8+PC9zdmc+"],H="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1NjAgMzQwIj48cmVjdCB3aWR0aD0iNTYwIiBoZWlnaHQ9IjM0MCIgcng9IjMwIiBmaWxsPSIjZjJlZGY1Ii8+PHBhdGggZD0iTTcwIDI0Mmg0MTAiIHN0cm9rZT0iI2Q3Y2NkOSIgc3Ryb2tlLXdpZHRoPSI0Ii8+PHBhdGggZD0iTTExNSAyMjhWODhoMzI4djE0MCIgZmlsbD0iI2Y4ZjVmMCIgc3Ryb2tlPSIjYzliZWNmIiBzdHJva2Utd2lkdGg9IjQiLz48cGF0aCBkPSJNMTQ2IDEwOGgxMzZ2ODhIMTQ2eiIgZmlsbD0iI2RjZTllNyIvPjxwYXRoIGQ9Ik0zNTMgMTk2YzE2LTU1IDI3LTkxIDQzLTExNiAxMi0xOCAyNi0yMCAzMy04IDcgMTItMiAyNy0xMyAzNi0xNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYmJhZWQ0IiBzdHJva2Utd2lkdGg9IjE1Ii8+PGNpcmNsZSBjeD0iNDM1IiBjeT0iNzciIHI9IjE4IiBmaWxsPSIjZTlkN2FjIi8+PC9zdmc+";let link=document.createElement("link");link.rel="stylesheet";link.href="patch.css";document.head.append(link);function f(){let app=document.querySelector("#app");if(!app)return;let logo=app.querySelector(".hero .lgo.big");if(logo){let h=logo.closest(".hero");h.style.setProperty("--wm",getComputedStyle(logo).backgroundImage);h.classList.add("wm");logo.parentElement.remove()}app.querySelectorAll(".two .tile").forEach(a=>{let i=(a.getAttribute("href")||"").includes("داخلي");a.style.backgroundImage='url("'+(window.TILE_ART?.[i?1:2]||A[i?1:2])+'")'});app.querySelectorAll("section .tiles .tile").forEach((a,i)=>{let ids=[0,5,6,12,14],im=window.IM||{};a.style.backgroundImage='url("'+(im[ids[i]]||A[i])+'")'});let b=document.querySelector("#bk svg");if(b&&!b.dataset.cart)b.outerHTML='<svg data-cart="1" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2a2 2 0 002 1.6h8.7a2 2 0 001.9-1.4L22 8H6"/><circle cx="10" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/></svg>'}new MutationObserver(f).observe(document.body,{childList:true,subtree:true});f()})();


/* ===== Customer service: WhatsApp 01060123666 (basket, footer, contact) ===== */
(()=>{
const NUM='01060123666',WANUM='201060123666';
const waURL=t=>'https://wa.me/'+WANUM+(t?'?text='+encodeURIComponent(t):'');
const WICO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2A9.8 9.8 0 003.5 17L2 22l5.1-1.4A9.8 9.8 0 1012 2.2zm0 1.7a8.1 8.1 0 010 16.2 8.1 8.1 0 01-4.2-1.2l-.4-.2-2.6.7.7-2.5-.2-.4A8.1 8.1 0 0112 3.9z"/><path d="M9 7.9c-.2 0-.5.1-.7.4-.3.3-.8 1-.8 1.9 0 1 .7 2.1 1.1 2.7.5.7 1.9 2.4 4 3.2 1.4.6 1.9.5 2.3.4.5-.1 1.3-.6 1.5-1.1.2-.5.2-1 .1-1.1l-.5-.3-1.5-.7c-.2-.1-.4-.1-.5.1l-.6.8c-.1.2-.3.2-.5.1-.6-.2-1.4-.6-2.1-1.3-.6-.6-1-1.3-1.1-1.6-.1-.2 0-.3.1-.4l.4-.5c.1-.2.1-.3 0-.5l-.7-1.6c-.1-.3-.3-.3-.5-.3z"/></svg>';
function quoteText(){
  try{if(typeof window.msgText==='function'){const t=window.msgText();if(t&&t.trim())return t}}catch(e){}
  const l=[];
  document.querySelectorAll('#bkl .bki').forEach(el=>{const n=el.querySelector('.tx b'),s=el.querySelector('select');const nm=n?n.textContent.trim():'';if(nm)l.push((l.length+1)+'. '+nm+(s&&s.value?' - '+s.value:''))});
  return 'السلام عليكم، عايز عرض سعر للمنتجات دي:\n'+l.join('\n')+'\nشكرا.'
}
function wireBasket(){
  const go=document.getElementById('bkgo'),f=document.querySelector('#bkp .bkf');
  if(!go||!f)return;
  if(go.textContent.indexOf('واتساب')<0)go.textContent='إرسال على واتساب';
  if(!f.querySelector('.wasvc')){
    const d=document.createElement('div');d.className='wasvc';
    d.innerHTML='<span>خدمة العملاء على واتساب</span><a href="'+waURL('')+'" target="_blank" rel="noopener" dir="ltr">'+NUM+'</a>';
    go.after(d)
  }
  if(go.dataset.wa)return;go.dataset.wa='1';
  go.onclick=async()=>{
    if(go.disabled)return;
    const t=quoteText(),url=waURL(t);
    window.open(url,'_blank','noopener');
    let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){}
    const n=document.getElementById('bkn');
    if(!n)return;
    n.innerHTML='واتساب اتفتح على رقم خدمة العملاء ومعاه قائمة الطلب جاهزة، اضغط <b>إرسال</b> في المحادثة.'+(ok?'<br><small>الرسالة اتنسخت كمان لو حبيت تلصقها بنفسك.</small>':'')+'<textarea readonly aria-label="قائمة الطلب"></textarea><a class="wafb" href="'+url+'" target="_blank" rel="noopener">لو واتساب ما اتفتحش، اضغط هنا</a>';
    const ta=n.querySelector('textarea');if(ta)ta.value=t;
    n.classList.add('show');n.scrollIntoView({block:'nearest'});
    if(!ok&&ta){ta.focus();ta.select()}
  }
}
function wireFooter(){
  const ft=document.getElementById('ft');if(!ft)return;
  const cols=ft.querySelectorAll('div'),col=cols[cols.length-1];
  if(!col||col.querySelector('.wabtn'))return;
  const a=document.createElement('a');a.className='fbbtn wabtn';a.href=waURL('');a.target='_blank';a.rel='noopener';
  a.innerHTML=WICO+'<span>خدمة العملاء على واتساب</span>';
  const fb=col.querySelector('.ft-fb');
  if(fb)fb.after(a);else col.appendChild(a);
  const num=document.createElement('span');num.className='wanum';num.dir='ltr';num.textContent=NUM;
  a.after(num)
}
function wireQuote(){
  document.querySelectorAll('.qbox').forEach(q=>{
    if(q.querySelector('.wabtn'))return;
    const fb=q.querySelector('.fbbtn');
    const a=document.createElement('a');a.className='fbbtn wabtn';a.href=waURL('');a.target='_blank';a.rel='noopener';
    a.innerHTML=WICO+'<span>اطلب عرض سعر على واتساب</span>';
    if(fb)fb.after(a);else q.appendChild(a);
    const p=q.querySelector('p');
    if(p&&p.textContent.indexOf('فيسبوك')>=0)p.textContent='الأسعار حسب الكمية والعبوة. تواصل معنا على واتساب خدمة العملاء '+NUM+' أو على صفحة الفيسبوك وفريقنا يرد عليك.'
  })
}
function wire(){wireBasket();wireFooter();wireQuote()}
wire();
new MutationObserver(()=>{wireFooter();wireQuote()}).observe(document.body,{childList:true,subtree:true});
})();
