import{a as _,c as G}from"./chunk-35EUV4S3.js";var j=["pecore","stella","pastori","gesu","magi"],R=(t,o)=>t+Math.random()*(o-t),et=(t,o,l)=>Math.max(o,Math.min(l,t)),xt=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,H=["#e8bf98","#d9a77c","#a8714a","#7a4b2c"];function yt(t,o,l){return new Promise(r=>{let n=0,a=c=>{let s=n?Math.min((c-n)/16.67,3):1;if(n=c,t.gen!==o||l(s)===!1)return r();requestAnimationFrame(a)};requestAnimationFrame(a)})}function Z(t,o){let l=document.createElement("div");l.className="ts-attore ts-presepe",l.setAttribute("aria-hidden","true"),l.style.cssText=`position:fixed;left:0;top:0;pointer-events:none;${o}`,l.innerHTML=t;let r=l.querySelector("svg");return r&&(r.style.cssText="width:100%;height:100%;display:block;overflow:visible"),_(l),l}var K=(t,o,l,r,n,a=3.2)=>`<path class="x-leg" data-p="${n}" style="transform-origin:${t}px ${o}px" d="M${t} ${o}V${l}" stroke="${r}" stroke-width="${a}" stroke-linecap="round"/>`;function ut(){let t="#f3efe6",o="#ddd5c6";return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 52">
  <ellipse cx="37" cy="50" rx="24" ry="2.4" fill="#000" opacity=".28"/>
  ${K(27,36,49,"#2f2622",1)}${K(52,36,49,"#2f2622",0)}
  <g fill="${t}">
    <circle cx="12" cy="27" r="4" fill="${o}"/>
    <circle cx="20" cy="27" r="9"/><circle cx="30" cy="20" r="10"/><circle cx="42" cy="19" r="10"/>
    <circle cx="52" cy="25" r="9"/><circle cx="21" cy="34" r="7" fill="${o}"/>
    <circle cx="32" cy="33" r="10" fill="${o}"/><circle cx="46" cy="33" r="9" fill="${o}"/>
    <circle cx="30" cy="27" r="9"/><circle cx="43" cy="27" r="9"/>
  </g>
  ${K(22,36,49,"#3b302a",0)}${K(47,36,49,"#3b302a",1)}
  <g class="x-head" style="transform-origin:54px 22px">
    <ellipse cx="62" cy="27" rx="7.5" ry="10.5" transform="rotate(-28 62 27)" fill="#3b302a"/>
    <ellipse cx="54" cy="21" rx="5.5" ry="2.6" transform="rotate(-25 54 21)" fill="#2f2622"/>
    <circle cx="58" cy="17" r="4.5" fill="${t}"/><circle cx="63" cy="15.5" r="3.6" fill="${t}"/>
    <circle cx="63.5" cy="24" r="1.5" fill="#fff"/><circle cx="64" cy="24" r=".75" fill="#111"/>
    <path d="M66 34.5q2 1 3.5-.5" stroke="#1d1714" stroke-width="1" fill="none" stroke-linecap="round"/>
  </g>
</svg>`}var mt=[{tunic:"#8a6a45",cloak:"#5f7a4a",cloth:"#d9c7a3",band:"#8b3a3a",beard:"#5b4636",skin:H[1],staff:!0},{tunic:"#6f7f8f",cloak:"#a0623a",cloth:"#efe4cc",band:"#3f5e8c",beard:"#8f8a84",skin:H[0],lamb:!0},{tunic:"#b0874a",cloak:"#7b4a3a",cloth:"#c9b48c",band:"#2e7d4f",beard:null,skin:H[2],staff:!0,small:!0}];function gt(t){let o=t.lamb?`<g>
      <circle cx="13" cy="35" r="5" fill="#ece7dc"/><circle cx="19" cy="31.5" r="5.5" fill="#f3efe6"/>
      <circle cx="31" cy="31.5" r="5.5" fill="#f3efe6"/><circle cx="37" cy="35" r="5" fill="#ece7dc"/>
      <ellipse cx="42" cy="35" rx="3.6" ry="4.4" fill="#3b302a"/><circle cx="43" cy="34" r=".8" fill="#fff"/>
      <path d="M11 39v6M15 39v6M36 39v6" stroke="#3b302a" stroke-width="1.8" stroke-linecap="round"/>
    </g>`:"",l=t.lamb?`<path d="M33 41q4-2 3-6" stroke="${t.tunic}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="36" cy="35.5" r="2.6" fill="${t.skin}"/>`:`<path d="M31 42q5 6 9 9" stroke="${t.tunic}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="40.5" cy="51" r="2.6" fill="${t.skin}"/>`,r=t.staff?'<g class="x-staff" style="transform-origin:41px 88px"><path d="M41 88V24q0-8-6-8t-5.5 6" stroke="#8a6236" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>':"";return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 92">
  <ellipse cx="26" cy="90" rx="14" ry="2.4" fill="#000" opacity=".28"/>
  ${K(22,70,87,"#5b3d29",0,4)}${K(29,70,87,"#6b4a33",1,4)}
  <g class="x-body" style="transform-origin:26px 88px">
    <path d="M15 38Q12 58 12 74h26q0-16-3-36z" fill="${t.tunic}"/>
    <path d="M14 36q-6 20-1 36h7q-3-20 4-34z" fill="${t.cloak}"/>
    <rect x="13" y="54" width="24" height="3" fill="#4a3220"/>
    <circle cx="26" cy="27" r="8" fill="${t.skin}"/>
    ${t.beard?`<path d="M19 28q7 14 14 0q-7 5-14 0z" fill="${t.beard}"/>`:""}
    <path d="M17 27q-1-13 9-14q10 1 9 14l1 8q-3-11-10-12q-7 1-10 12z" fill="${t.cloth}"/>
    <path d="M18 20q8-5 16 0" stroke="${t.band}" stroke-width="2.2" fill="none"/>
    <circle cx="30.5" cy="27" r="1.1" fill="#2a1a10"/>
    ${o}
    ${l}
  </g>
  ${r}
</svg>`}var bt=[{robe:"#b8323a",cape:"#6f1f2a",skin:H[0],beard:"#f1ede4",gift:"chest"},{robe:"#2e7d4f",cape:"#d3a95f",skin:H[1],beard:null,gift:"jar"},{robe:"#6c3f9e",cape:"#e8a33d",skin:H[3],beard:"#2a1d16",gift:"censer"}];function wt(t){return t==="chest"?'<rect x="40" y="47" width="13" height="9" rx="1.5" fill="#d4a017" stroke="#8a6410" stroke-width="1"/><path d="M40 47q6.5-6 13 0z" fill="#f1c40f" stroke="#8a6410" stroke-width="1"/><circle cx="46.5" cy="51" r="1.4" fill="#c0392b"/>':t==="jar"?'<path d="M43 44h7l-1 3q4 3 3 7t-5.5 4.5q-4.5-.5-5.5-4.5t3-7z" fill="#e5c896" stroke="#9a7a3c" stroke-width="1"/><rect x="43" y="42" width="7" height="2.5" rx="1" fill="#9a7a3c"/>':'<path d="M46.5 40v5" stroke="#9a7a3c" stroke-width="1"/><circle cx="46.5" cy="50" r="5.5" fill="#d9b25a" stroke="#8a6410" stroke-width="1"/><path d="M41 50h11" stroke="#8a6410" stroke-width="1"/><path d="M45 43q2-3 0-5M48 42q2-3 0-5" stroke="#cfd6dd" stroke-width="1" fill="none" opacity=".8"/>'}function Mt(t){return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 98">
  <ellipse cx="28" cy="96" rx="16" ry="2.4" fill="#000" opacity=".28"/>
  <ellipse class="x-leg" data-p="0" cx="23" cy="94" rx="5" ry="2.4" fill="#3a2414"/>
  <ellipse class="x-leg" data-p="1" cx="33" cy="94" rx="5" ry="2.4" fill="#4a2c1a"/>
  <g class="x-body" style="transform-origin:28px 94px">
    <path d="M15 34Q6 68 8 93h40q-2-28-9-59z" fill="${t.cape}"/>
    <path d="M19 36q-4 30-4 57h26q0-30-4-57z" fill="${t.robe}"/>
    <path d="M28 40v53M15.5 90h25" stroke="#e5c896" stroke-width="2"/>
    <circle cx="27" cy="26" r="8" fill="${t.skin}"/>
    ${t.beard?`<path d="M20 28q7 15 14 0q-7 5-14 0z" fill="${t.beard}"/>`:""}
    <path d="M19 21v-10l3.5 5 4.5-7 4.5 7 3.5-5v10z" fill="#f1c40f" stroke="#b8860b" stroke-width=".8"/>
    <rect x="18.5" y="19.5" width="17" height="3" rx="1" fill="#e0a800"/>
    <circle cx="23" cy="21" r="1" fill="#c0392b"/><circle cx="27" cy="21" r="1" fill="#2c6fb7"/><circle cx="31" cy="21" r="1" fill="#27ae60"/>
    <circle cx="31" cy="26.5" r="1.1" fill="#1a100a"/>
    <path d="M32 43q6 7 10 9" stroke="${t.robe}" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${wt(t.gift)}
    <circle cx="42" cy="53" r="2.6" fill="${t.skin}"/>
  </g>
</svg>`}function kt(t,o){let l=`
    <g>
      <path d="M66 121q-11 19-14 61h42q-3-22-10-32q-2-18-6-29z" fill="#3d6bb3"/>
      <path d="M66 123q7-6 13 0l1 9q-7-4-14 0z" fill="#f4f0e6"/>
      <circle cx="73" cy="131" r="6.5" fill="${H[0]}"/>
      <path d="M65 128q1-12 9-12q8 0 9 12l1 8q-2-11-10-11q-8 0-10 11z" fill="#f4f0e6"/>
      <path d="M64 130q2-17 10-17q9 0 10 17q-3-12-10-12q-7 0-10 12z" fill="#2f5796"/>
      <path d="M79 148q5-6 6-11" stroke="#3d6bb3" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="85" cy="137" r="2.4" fill="${H[0]}"/>
      <circle cx="76.5" cy="131" r=".9" fill="#2a1a10"/>
    </g>`,r=`
    <g>
      <path d="M192 98v84" stroke="#8a6236" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M168 124q-5 30-6 58h30q-1-30-6-58z" fill="#7b5a3a"/>
      <path d="M166 122q-6 30-4 60h8q-1-30 6-56z" fill="#c4964a"/>
      <circle cx="177" cy="114" r="7.5" fill="${H[1]}"/>
      <path d="M170 115q7 15 14 0q-7 5-14 0z" fill="#6b5544"/>
      <path d="M168 115q-1-12 9-13q10 1 9 13l1 8q-3-11-10-11q-7 1-10 11z" fill="#a8925f"/>
      <path d="M184 133q5 3 8 1" stroke="#7b5a3a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="191.5" cy="134" r="2.4" fill="${H[1]}"/>
      <circle cx="173.5" cy="114.5" r=".9" fill="#2a1a10"/>
    </g>`,n=`
    <g class="x-baby">
      <circle cx="113" cy="148" r="11" fill="url(#tsPresepeHalo)"/>
      <circle cx="113" cy="148" r="7.5" fill="none" stroke="#ffd166" stroke-width="1.6" opacity=".9"/>
      <ellipse cx="124" cy="152" rx="11.5" ry="5.2" fill="#fbf7ef"/>
      <path d="M118 148.5v7M124 147v10M130 148.5v7" stroke="#e3d9c5" stroke-width="1"/>
      <circle cx="113" cy="149.5" r="4.6" fill="${H[0]}"/>
      <path d="M110.5 150.5q1 1 2 0M114 150.5q1 1 2 0" stroke="#5a3a2a" stroke-width=".7" fill="none"/>
    </g>`;return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 192">
  <defs>
    <radialGradient id="tsPresepeHalo"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient>
    <radialGradient id="tsPresepeLight" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="120" cy="187" rx="128" ry="8" fill="#eef3f8"/>
  <path d="M30 72L120 27l90 45v112H30z" fill="#4b3020"/>
  <path d="M48 70v114M66 61v123M84 52v132M102 43v141M138 43v141M156 52v132M174 61v123M192 70v114" stroke="#3b2416" stroke-width="1.4"/>
  <rect class="x-light" x="30" y="60" width="180" height="124" fill="url(#tsPresepeLight)" opacity=".35"/>
  <g>
    <ellipse cx="72" cy="146" rx="30" ry="18" fill="#a8977c"/>
    <path d="M78 116q-12-8-14-18q8 4 16 12zM104 116q12-8 14-18q-8 4-16 12z" fill="#efe6d2"/>
    <ellipse cx="78" cy="117" rx="6" ry="3" transform="rotate(25 78 117)" fill="#a8977c"/>
    <ellipse cx="105" cy="117" rx="6" ry="3" transform="rotate(-25 105 117)" fill="#a8977c"/>
    <ellipse cx="91" cy="124" rx="14" ry="13" fill="#c9b99e"/>
    <ellipse cx="91" cy="136" rx="10" ry="7" fill="#e8ddca"/>
    <circle cx="87" cy="136" r="1.4" fill="#5a4a3a"/><circle cx="95" cy="136" r="1.4" fill="#5a4a3a"/>
    <circle cx="85" cy="122" r="1.6" fill="#1a1210"/><circle cx="97" cy="122" r="1.6" fill="#1a1210"/>
  </g>
  <g>
    <ellipse cx="174" cy="146" rx="28" ry="16" fill="#7f7a76"/>
    <path d="M141 112q-6-18-2-26q6 8 7 24zM157 112q2-19 8-25q2 10-3 25z" fill="#77726e"/>
    <path d="M142 108q-3-10-1-15M158 108q1-10 5-15" stroke="#3f3b38" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="150" cy="122" rx="11" ry="12" fill="#8f8a86"/>
    <ellipse cx="150" cy="136" rx="8.5" ry="8" fill="#cfcac4"/>
    <circle cx="147" cy="137" r="1.2" fill="#3f3b38"/><circle cx="153" cy="137" r="1.2" fill="#3f3b38"/>
    <circle cx="145" cy="120" r="1.5" fill="#1a1210"/><circle cx="155" cy="120" r="1.5" fill="#1a1210"/>
  </g>
  ${t?l+r:""}
  <path d="M102 174l-5 10M138 174l5 10M106 174l-2 10M134 174l2 10" stroke="#6b4628" stroke-width="3" stroke-linecap="round"/>
  <path d="M96 156h48l-6 18h-36z" fill="#8a5a33"/>
  <path d="M99 162h42M101 168h38" stroke="#6b4628" stroke-width="1.2"/>
  <path d="M93 158q6-9 12-3q6-8 12-2q6-8 12-2q6-8 12-2l3 9z" fill="#e2b84f"/>
  <path d="M97 156l-4-6M108 155l2-7M121 154l-3-7M132 155l3-7M142 156l4-5" stroke="#c99a35" stroke-width="1.2" stroke-linecap="round"/>
  ${o?n:""}
  <rect x="22" y="70" width="12" height="116" rx="2" fill="#7a5232"/>
  <rect x="206" y="70" width="12" height="116" rx="2" fill="#7a5232"/>
  <path d="M26 76v104M210 76v104" stroke="#5e3d24" stroke-width="1.2"/>
  <path d="M0 84L120 14l120 70v11L120 28L0 95z" fill="#c79a45"/>
  <path d="M14 82l6 8M34 70l6 9M54 59l6 9M74 47l6 9M94 36l6 9M146 36l-6 9M166 47l-6 9M186 59l-6 9M206 70l-6 9M226 82l-6 8" stroke="#9c7430" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M-1 83L120 12l121 71" stroke="#f4f7fb" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="30" cy="70" r="3.2" fill="#f4f7fb"/><circle cx="62" cy="52" r="2.6" fill="#f4f7fb"/><circle cx="176" cy="51" r="3" fill="#f4f7fb"/><circle cx="214" cy="70" r="2.4" fill="#f4f7fb"/>
</svg>`}var vt=`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 20" preserveAspectRatio="none">
  <path d="M0 7Q8 3 17 6T35 5T52 7T70 4T86 6T100 5V20H0z" fill="#eef3f8"/>
  <path d="M0 12Q10 9 22 11T46 10T70 12T100 10V20H0z" fill="#dfe8f1"/>
</svg>`;function rt(t,o,l,r){let n=Z(t,`width:${o}px;height:${l}px;z-index:${r};will-change:transform`);return{el:n,w:o,h:l,legs:[...n.querySelectorAll(".x-leg")],body:n.querySelector(".x-body"),head:n.querySelector(".x-head"),staff:n.querySelector(".x-staff"),x:0,y:0,dir:1,clock:R(0,50),feet:n.querySelector(".x-leg")?.tagName==="ellipse"}}function D(t,o=0){t.el.style.transform=`translate(${t.x}px, ${t.y-t.h-o}px) scaleX(${t.dir})`}function lt(t,o,l,r=22,n=!1){t.clock+=o*l;let a=Math.sin(t.clock);return t.legs.forEach(c=>{let s=c.dataset.p==="0"?a:-a;c.style.transform=n?`translateX(${s*3.5}px)`:`rotate(${s*r}deg)`}),t.staff&&(t.staff.style.transform=`rotate(${a*4}deg)`),Math.abs(a)}function ot(t){t.legs.forEach(o=>{o.style.transform=""}),t.staff&&(t.staff.style.transform="")}function $t(t){if(t.jump>0)return;t.jump=1;let o=t.el.getBoundingClientRect(),{left:l}=G(),r=document.createElement("div");r.className="ts-attore ts-presepe",r.textContent="Beee!",r.style.cssText=`position:fixed;left:${o.left-l+o.width*(t.dir>0?.75:.25)}px;top:${o.top-6}px;z-index:38;pointer-events:none;transform:translate(-50%,-100%);font:600 13px/1 Inter,system-ui,sans-serif;color:#1a1210;background:#fff;border-radius:999px;padding:5px 9px;box-shadow:0 3px 8px rgba(0,0,0,.35)`,_(r),r.animate?.([{opacity:0,transform:"translate(-50%,-80%)"},{opacity:1,transform:"translate(-50%,-100%)",offset:.15},{opacity:1,offset:.8},{opacity:0,transform:"translate(-50%,-130%)"}],{duration:1400}).finished.then(()=>r.remove(),()=>r.remove())}function qt(t,o){let l=document.createElement("canvas");l.className="ts-attore ts-presepe",l.setAttribute("aria-hidden","true");let r=Math.min(window.devicePixelRatio||1,2);l.width=t*r,l.height=o*r,l.style.cssText=`position:fixed;left:0;top:0;width:${t}px;height:${o}px;z-index:38;pointer-events:none`,_(l);let n=l.getContext("2d");return n.scale(r,r),{canvas:l,ctx:n}}function zt(t,o,l,r,n,a){let c=t.createRadialGradient(o,l,0,o,l,r*3.2);c.addColorStop(0,`rgba(255,250,230,${a})`),c.addColorStop(.25,`rgba(255,214,120,${.55*a})`),c.addColorStop(1,"rgba(255,214,120,0)"),t.fillStyle=c,t.beginPath(),t.arc(o,l,r*3.2,0,Math.PI*2),t.fill(),t.save(),t.translate(o,l),t.rotate(n),t.fillStyle=`rgba(255,248,225,${a})`,t.beginPath();for(let s=0;s<16;s++){let m=s*Math.PI/8,L=s%4===0?r*1.9:s%2===0?r*.9:r*.28;t.lineTo(Math.cos(m)*L,Math.sin(m)*L)}t.closePath(),t.fill(),t.restore()}async function at(t,o,l){let r=e=>l.includes(e),n=window.innerWidth<768,a=n?.62:1,{w:c,h:s}=G(),m=r("stella")||r("pastori")||r("gesu")||r("magi"),L=r("pastori")||r("gesu")||r("magi"),$=[],q=Math.round(24*a),S=Z(vt,`top:auto;bottom:0;width:100%;height:${q}px;z-index:36;opacity:0;transition:opacity 1s`);$.push(S);let b=s-q*.4,w=null,k=c,d=Math.round(240*a*1.1),f=Math.round(192*a*1.1);m&&(k=c-d-(n?6:18),w=Z(kt(L,r("gesu")),`width:${d}px;height:${f}px;z-index:36;opacity:0;transform:translate(${k}px, ${s-f+24}px);transition:opacity 1.2s, transform 1.2s ease-out`),$.push(w)),requestAnimationFrame(()=>{S.style.opacity="1",w&&(w.style.opacity="1",w.style.transform=`translate(${k}px, ${s-f+2}px)`)});let i=[];if(r("pecore")){let e=n?2:3,g=[10,(m?k+10*a:c)-62*a];for(let p=0;p<e;p++){let x=a*.85*R(.88,1.05),y=rt(ut(),72*x,52*x,37),u=m||Math.random()<.5;y.dir=u?1:-1,y.x=u?-y.w-p*90*a:c+p*90*a,y.y=b+R(-4,3)*a,y.mode="walk",y.target=R(g[0],g[1]),y.timer=0,y.jump=0,y.area=g,y.el.style.pointerEvents="auto",y.el.style.cursor="pointer",y.el.addEventListener("click",()=>$t(y)),i.push(y),$.push(y.el)}}let M=[];if(m){let g=k+12*a,p=(x,y,u,A,O)=>{let N=rt(x,y*A,u*A,37);N.dir=1,N.x=-N.w-10,N.y=b+1,N.stopX=g-N.w,g-=N.w*.82,N.delay=O,N.arrived=!1,M.push(N),$.push(N.el)};if(r("pastori")&&mt.slice(0,n?2:3).forEach((x,y)=>p(gt(x),50,92,a*(x.small?.72:.85),60+y*55)),r("magi")){g-=8*a;let x=r("pastori")?260:60;bt.forEach((y,u)=>p(Mt(y),56,98,a*.88,x+u*60))}M.forEach(x=>{x.speed=Math.max(1.1*a+.3,(x.stopX-x.x)/600),D(x)})}i.forEach(e=>D(e));let T=null;if(r("stella")&&w){let{canvas:e,ctx:g}=qt(c,s);$.push(e);let p={x:R(c*.04,c*.18),y:Math.max(n?90:120,s*.16)},x={x:k+d/2,y:s-f-(n?34:56)},y={x:(p.x+x.x)/2,y:Math.min(p.y,x.y)-s*.12};T={canvas:e,ctx:g,from:p,to:x,ctrl:y,t:0,delay:40,trail:[],sparks:[],beam:0,done:!1}}let C=w?.querySelector(".x-baby"),P=w?.querySelector(".x-light"),E=0,h=m?480:0,v=0,I=!m,B=1300,X=(e,g)=>({x:(1-g)*(1-g)*e.from.x+2*g*(1-g)*e.ctrl.x+g*g*e.to.x,y:(1-g)*(1-g)*e.from.y+2*g*(1-g)*e.ctrl.y+g*g*e.to.y});function J(e,g,p){e.jump>0&&(e.jump=Math.max(0,e.jump-g/40));let x=e.jump>0?Math.sin(e.jump*Math.PI)*18*a:0;if(p&&e.mode!=="exit"&&(e.mode="exit",e.dir=e.x+e.w/2<c/2?-1:1,e.head&&(e.head.style.transform="")),e.mode==="walk"||e.mode==="exit"){let y=e.mode==="exit"?e.dir>0?c+20:-e.w-20:e.target;e.dir=y>e.x?1:-1;let u=.75*(a+.2)*g;e.x+=e.dir*Math.min(u,Math.abs(y-e.x));let A=lt(e,g,.2,20)*1.5;return D(e,A+x),e.mode==="walk"&&Math.abs(y-e.x)<1&&(e.mode=Math.random()<.7?"graze":"pause",e.timer=e.mode==="graze"?R(150,260):R(50,110),ot(e)),e.mode!=="exit"||e.x>-e.w-10&&e.x<c+10}if(e.timer-=g,e.clock+=g,e.mode==="graze"&&e.head){let y=et(Math.min(e.clock*.04,e.timer*.04),0,1),u=y>.9?Math.sin(e.clock*.5)*4:0;e.head.style.transform=`translate(${2*y}px, ${9*y}px) rotate(${55*y+u}deg)`,y>.9&&Math.random()<.025*g&&ht(e)}if(D(e,x),e.timer<=0){e.head&&(e.head.style.transform=""),e.mode="walk",e.clock=0;let y=R(e.area[0],e.area[1]);Math.abs(y-e.x)<60*a&&(y=et(e.x+(Math.random()<.5?-1:1)*R(80,200)*a,e.area[0],e.area[1])),e.target=y}return!0}function ht(e){let g=e.dir>0?e.x+e.w*.78:e.x+e.w*.22;for(let p=0;p<3;p++){let x=document.createElement("div");x.className="ts-attore ts-presepe";let y=R(2.5,4.5)*(a+.3);x.style.cssText=`position:fixed;left:${g+R(-4,4)}px;top:${e.y-4}px;width:${y}px;height:${y}px;border-radius:50%;background:#f4f7fb;z-index:38;pointer-events:none`,_(x),$.push(x),x.animate?.([{transform:"translate(0,0)",opacity:1},{transform:`translate(${R(-8,8)}px, ${R(-14,-6)}px)`,opacity:0}],{duration:R(500,800),easing:"ease-out"}).finished.then(()=>x.remove(),()=>x.remove())}}function pt(e,g){let{ctx:p}=e;if(p.clearRect(0,0,c,s),e.delay>0){e.delay-=g;return}e.done||(e.t=Math.min(1,e.t+g/420),e.t>=1&&(e.done=!0));let x=X(e,xt(e.t));e.trail.push(x);let y=e.done?Math.max(0,e.trail.length-1):46;for(;e.trail.length>y;)e.trail.shift();if(!e.done&&Math.random()<.7*g&&e.sparks.push({x:x.x+R(-4,4),y:x.y+R(-4,4),vx:R(-.3,.3),vy:R(-.1,.5),life:R(40,70),max:70}),p.globalCompositeOperation="lighter",e.done&&(e.beam=Math.min(1,e.beam+g/90)),e.beam>0){let A=s-f+24*a,O=p.createLinearGradient(0,x.y,0,A+60*a);O.addColorStop(0,`rgba(255,226,150,${.26*e.beam})`),O.addColorStop(1,"rgba(255,226,150,0)"),p.fillStyle=O,p.beginPath(),p.moveTo(x.x-4,x.y),p.lineTo(x.x+4,x.y),p.lineTo(k+d*.8,A+60*a),p.lineTo(k+d*.2,A+60*a),p.closePath(),p.fill()}p.lineCap="round";for(let A=1;A<e.trail.length;A++){let O=A/e.trail.length;p.strokeStyle=`rgba(255,${200+40*O},${120+90*O},${.5*O})`,p.lineWidth=(1+9*O)*(a+.2),p.beginPath(),p.moveTo(e.trail[A-1].x,e.trail[A-1].y),p.lineTo(e.trail[A].x,e.trail[A].y),p.stroke()}for(let A=e.sparks.length-1;A>=0;A--){let O=e.sparks[A];O.x+=O.vx*g,O.y+=O.vy*g,O.life-=g,p.fillStyle=`rgba(255,236,190,${Math.max(0,O.life/O.max)})`,p.beginPath(),p.arc(O.x,O.y,1.6,0,Math.PI*2),p.fill(),O.life<=0&&e.sparks.splice(A,1)}let u=e.done?1+Math.sin(E*.08)*.12:1;zt(p,x.x,x.y,9*(a+.25)*u,E*.004,1),p.globalCompositeOperation="source-over"}try{await yt(t,o,e=>{E+=e;let g=I&&E>B,p=!1;i.forEach(u=>{u.gone||(J(u,e,g)?p=!0:(u.gone=!0,u.el.style.display="none"))});let x=!1;M.forEach(u=>{if(u.delay>0){u.delay-=e,x=!0;return}if(u.arrived)u.body&&u.bow<1&&(u.bow=Math.min(1,u.bow+e/70),u.body.style.transform=`rotate(${Math.sin(u.bow*Math.PI)*9}deg)`);else{u.x=Math.min(u.stopX,u.x+u.speed*e);let A=lt(u,e,.17,18,u.feet)*2;D(u,A),x=!0,u.x>=u.stopX&&(u.arrived=!0,u.bow=0,ot(u),D(u))}}),T&&pt(T,e);let y=!T||T.done;return P&&(P.style.opacity=String(.35+(T?T.beam:1)*.55)),C&&(C.style.opacity=String(.85+Math.sin(E*.06)*.15)),I?!g||p?!0:(v||(S.style.opacity="0"),v+=e,v<60):x||!y||E<120?!0:h>0?(h-=e,!0):(v||$.forEach(u=>{u.style.transition="opacity 1.2s",u.style.opacity="0"}),v+=e,v<75)})}finally{$.forEach(e=>e.remove())}}var z=(t,o)=>t+Math.random()*(o-t),W=t=>t[Math.floor(Math.random()*t.length)];var tt=t=>1-(1-t)*(1-t),U=()=>window.innerWidth<768,St=12;function V(t,o,l){return new Promise(r=>{let n=0,a=c=>{let s=n?Math.min((c-n)/16.67,3):1;if(n=c,t.gen!==o||l(s)===!1)return r();requestAnimationFrame(a)};requestAnimationFrame(a)})}function Q(t,o){let l=document.createElement("div");l.className="ts-attore",l.setAttribute("aria-hidden","true"),l.style.cssText=o,l.innerHTML=t;let r=l.querySelector("svg");return r&&(r.style.cssText="width:100%;height:100%;display:block;overflow:visible"),_(l),l}var F=document.createElement("div");F.setAttribute("aria-hidden","true");F.style.cssText="position:absolute;left:0;top:0;width:0;height:0;z-index:34";var Y=[];function ct(){F.isConnected||document.body.appendChild(F)}var Tt=new Set(["DIV","SECTION","MAIN","ARTICLE","ASIDE","FOOTER","BODY","HTML"]);function Et(t){if(!t||!Tt.has(t.tagName)||t.closest("header, nav, a, button, label, [data-no-regali]")||[...t.childNodes].some(l=>l.nodeType===3&&l.textContent.trim()))return!1;let o=getComputedStyle(t);return!(o.backgroundImage!=="none"||o.position==="fixed"||o.position==="sticky")}function Ct(t,o,l){for(let r of[.08,.5,.92])for(let n of[.08,.5,.92]){let a=document.elementsFromPoint(t+l*r,o+l*n).find(c=>!c.closest(".ts-orsetto")&&!(c.closest(".ts-attore")&&!c.closest(".ts-pacco")));if(!a||a.closest(".ts-pacco")||!Et(a))return!1}return!0}function ft(t,o,l){let{w:r,h:n,left:a}=G();for(let c=0;c<90;c++){let s=a+z(16,r-t-16),m=z(n*o,Math.max(n*o,n*l-t));if(!(s-a<80&&m+t>n-80)&&Ct(s,m,t))return{x:s,y:m}}return null}function Lt(t,o){for(ct(),t.classList.add("ts-pacco"),t.style.pointerEvents="auto",t.style.cursor="pointer",t.addEventListener("click",()=>o(t),{once:!0}),Y.push(t);Y.length>St;){let l=Y.shift();l.animate?.([{opacity:1},{opacity:0}],{duration:600}).finished.then(()=>l.remove(),()=>l.remove())}}var it=window.innerWidth;window.addEventListener("resize",()=>{Math.abs(window.innerWidth-it)<40||(it=window.innerWidth,Y.splice(0).forEach(t=>t.remove()))},{passive:!0});function At(t){t.querySelector(".x-lid")?.animate?.([{transform:"translate(0,0) rotate(0)"},{transform:"translate(8px,-30px) rotate(25deg)",opacity:0}],{duration:600,easing:"ease-out",fill:"forwards"});let l=t.getBoundingClientRect();for(let n=0;n<8;n++){let a=document.createElement("div");a.textContent=W(["\u2726","\u2727","\u2605"]),a.style.cssText=`position:fixed;left:${l.left+l.width/2}px;top:${l.top+l.height/3}px;z-index:37;pointer-events:none;font-size:${z(10,18)}px;color:${W(["#ffd166","#fff","#ff8fb1","#8ecbff"])}`,document.body.appendChild(a);let c=z(-Math.PI,0),s=z(30,70);a.animate?.([{transform:"translate(-50%,-50%) scale(.4)",opacity:1},{transform:`translate(calc(-50% + ${Math.cos(c)*s}px), calc(-50% + ${Math.sin(c)*s}px)) scale(1)`,opacity:0}],{duration:800,easing:"ease-out"}).finished.then(()=>a.remove(),()=>a.remove())}t.animate?.([{opacity:1},{opacity:0}],{duration:700,delay:250,fill:"forwards"}).finished.then(()=>t.remove(),()=>t.remove());let r=Y.indexOf(t);r>=0&&Y.splice(r,1)}var Pt=[["#c0392b","#f1c40f"],["#27ae60","#f5f0e6"],["#2c6fb7","#f1c40f"],["#8e44ad","#f5f0e6"],["#d3a95f","#8b3a3a"],["#f5f0e6","#c0392b"],["#16a085","#e74c3c"]];function Ot(){let[t,o]=W(Pt);return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true">
  <rect x="12" y="38" width="76" height="58" rx="4" fill="${t}"/>
  <path d="M56 38h28a4 4 0 0 1 4 4v50a4 4 0 0 1-4 4H56z" fill="#000" opacity=".12"/>
  <rect x="44" y="38" width="12" height="58" fill="${o}"/>
  <g class="x-lid">
    <rect x="6" y="26" width="88" height="16" rx="4" fill="${t}"/>
    <rect x="6" y="36" width="88" height="6" fill="#000" opacity=".1"/>
    <rect x="44" y="26" width="12" height="16" fill="${o}"/>
    <path d="M50 27c-8-16-30-18-26-4 3 8 18 6 26 4zM50 27c8-16 30-18 26-4-3 8-18 6-26 4z" fill="${o}"/>
    <circle cx="50" cy="26" r="5" fill="${o}"/>
  </g>
</svg>`}var It=["#c0392b","#27ae60","#2c6fb7","#8e44ad"];function Rt(){return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true">
  <g class="x-lid">
    <path d="M38 22c-2-14 2-20 6-20s6 4 4 8" stroke="#c0392b" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M38 22c-2-14 2-20 6-20s6 4 4 8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="3 4"/>
    <line x1="58" y1="24" x2="62" y2="6" stroke="#f5f0e6" stroke-width="2.5"/>
    <circle cx="62" cy="7" r="7" fill="#ff8fb1"/>
    <path d="M58 7a4 4 0 1 0 8 0" stroke="#fff" stroke-width="1.6" fill="none"/>
    <rect x="44" y="12" width="12" height="9" rx="3" fill="#f1c40f" transform="rotate(-18 50 16)"/>
    <path d="M42 14l-5-3v8zM58 18l5-1-3 7z" fill="#f1c40f"/>
  </g>
  <path d="M34 30h34v34c0 6 4 8 12 12 8 4 9 18-4 19-10 1-20-5-30-11-8-5-12-10-12-18z" fill="${W(It)}"/>
  <path d="M68 76c8 2 12 8 8 15-4 4-10 3-14 1 4-4 6-10 6-16z" fill="#fff" opacity=".85"/>
  <path d="M34 55c0 6 2 10 6 12 2-6 0-10-6-12z" fill="#fff" opacity=".85"/>
  <rect x="30" y="20" width="42" height="14" rx="5" fill="#fff"/>
  <path d="M33 25h36M33 29h36" stroke="#e6eef5" stroke-width="1.2"/>
</svg>`}function dt(t,o,{html:l,size:r,from:n,spot:a,duration:c,spin:s,roll:m}){ct();let L=window.scrollX,$=window.scrollY,q=document.createElement("div");q.className="ts-attore",q.style.cssText=`position:absolute;left:0;top:0;width:${r}px;height:${r}px;pointer-events:none;will-change:transform`,q.innerHTML=l,q.querySelector("svg").style.cssText="width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 6px 8px rgba(0,0,0,.45))",F.appendChild(q);let S={x:n.x+L,y:n.y+$},b=!a,w=a?{x:a.x+L+r/2,y:a.y+$+r/2}:{x:S.x+z(-160,160),y:$+window.innerHeight+r*2},k=z(-8,8),d=Math.min(S.y,w.y)-120,f=0,i=(M,T,C,P)=>{q.style.transform=`translate(${M-r/2}px, ${T-r/2}px) rotate(${P}deg) scale(${C})`};return V(t,o,M=>{f=Math.min(1,f+M/c);let T,C,P;if(m){let h={x:S.x+(w.x-S.x)*.55,y:w.y};if(f<.55){let v=f/.55;T=S.x+(h.x-S.x)*v,C=S.y+(h.y-S.y)*v*v,P=s*v*90}else{let v=tt((f-.55)/.45);T=h.x+(w.x-h.x)*v,C=w.y-Math.abs(Math.sin(v*Math.PI*2))*14*(1-v),P=s*(90+270*v)+k*v}}else{let h=f;T=S.x+(w.x-S.x)*h,C=(1-h)*(1-h)*S.y+2*h*(1-h)*d+h*h*w.y,P=s*360*tt(h)+k*2*h}let E=.2+.8*tt(f);return i(T,C,E,P),f<1?!0:(b?q.remove():(q.animate?.([{transform:q.style.transform+" scale(1.08, .9)"},{transform:q.style.transform}],{duration:260,easing:"ease-out"}),Lt(q,At)),!1)})}function st(t,o){return`
  <g class="x-deer" transform="translate(${t} 52)">
    <path d="M-20 -2c4-9 30-10 36-2 3 4 2 9-3 11-10 3-26 3-32-1-3-2-3-5-1-8z" fill="#8d5a3b"/>
    <path d="M10 -4c2-8 6-14 10-18l6 4c-3 5-6 10-8 16z" fill="#8d5a3b"/>
    <ellipse cx="27" cy="-21" rx="9" ry="6" fill="#8d5a3b"/>
    <circle cx="36" cy="-20" r="${o?3.6:2.4}" fill="${o?"#e74c3c":"#3b2314"}"/>
    <circle cx="27" cy="-23" r="1.3" fill="#1a1210"/>
    <path d="M22 -26l-3-8m0 0l-5-3m5 3l1-6M26 -27l2-9m0 0l4-4m-4 4l-3-4" stroke="#d9b38c" stroke-width="2" stroke-linecap="round" fill="none"/>
    <path d="M-20 0l-5-3" stroke="#8d5a3b" stroke-width="3" stroke-linecap="round"/>
    <g class="x-legs-a"><path d="M-14 6l-4 14M10 6l6 13" stroke="#6b4329" stroke-width="3" stroke-linecap="round"/></g>
    <g class="x-legs-b"><path d="M-8 7l3 14M4 7l-2 14" stroke="#7a4d31" stroke-width="3" stroke-linecap="round"/></g>
    <path d="M-6 -6h14" stroke="#c0392b" stroke-width="3"/>
    <circle cx="2" cy="-6" r="2" fill="#f1c40f"/>
  </g>`}function Bt(){let t=[["#27ae60","#f1c40f",22,30,22],["#2c6fb7","#f5f0e6",40,24,26],["#8e44ad","#f1c40f",60,32,18],["#c0392b","#f5f0e6",30,14,16],["#d3a95f","#8b3a3a",50,10,16]].map(([o,l,r,n,a])=>`<rect x="${r}" y="${n}" width="${a}" height="${a}" rx="2" fill="${o}"/><rect x="${r+a/2-2}" y="${n}" width="4" height="${a}" fill="${l}"/><rect x="${r}" y="${n+a/2-2}" width="${a}" height="4" fill="${l}"/>`).join("");return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 110" aria-hidden="true">
  <path d="M112 62C150 58 168 48 186 48M112 66c40-4 80-14 122-14" stroke="#e8d3a4" stroke-width="1.4" fill="none"/>
  ${st(190,!1)}
  ${st(255,!0)}
  <g class="x-sleigh">
    ${t}
    <path d="M24 48h80c8 0 12-6 14-14l6-16c4-8 14-6 12 2l-8 30c-2 10-10 20-24 20H34c-8 0-12-6-12-12z" fill="#b22a2a"/>
    <path d="M24 52h84" stroke="#d3a95f" stroke-width="3"/>
    <path d="M30 70h70" stroke="#8b1f1f" stroke-width="2"/>
    <path d="M10 92h104c14 0 22-8 22-18" stroke="#d3a95f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M10 92c-8 0-10-10-2-10" stroke="#d3a95f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M34 80v12M96 80v12" stroke="#d3a95f" stroke-width="3"/>
    <g class="x-santa">
      <circle cx="96" cy="36" r="13" fill="#c0392b"/>
      <circle cx="98" cy="18" r="9" fill="#f6d2b8"/>
      <path d="M89 20c0 10 6 15 10 15s8-5 9-12c-4 3-14 3-19-3z" fill="#fff"/>
      <path d="M88 15c2-9 14-12 20-4l-3 3c-4-3-10-3-17 1z" fill="#c0392b"/>
      <path d="M88 13c4-10 14-10 16-14 4 4 0 10-3 12" fill="#c0392b"/>
      <circle cx="104" cy="-1" r="3" fill="#fff"/>
      <rect x="86" y="12" width="22" height="4.5" rx="2.2" fill="#fff"/>
      <circle cx="101" cy="19" r="1.2" fill="#2b1a10"/>
      <path d="M106 38l10 4" stroke="#c0392b" stroke-width="6" stroke-linecap="round"/>
      <circle cx="117" cy="42" r="3.4" fill="#2b2b2b"/>
    </g>
  </g>
</svg>`}async function Nt(t,o){let l=U(),r=l?.62:1,n=300*r,a=110*r,c=Math.random()<.5?1:-1,{w:s,h:m,left:L}=G(),$=Q(Bt(),`position:fixed;left:0;top:0;width:${n}px;height:${a}px;z-index:37;pointer-events:none;will-change:transform`),q=$.querySelectorAll(".x-legs-a"),S=$.querySelectorAll(".x-legs-b"),b=$.querySelectorAll(".x-deer"),w=[...b].map(E=>E.getAttribute("transform")),k=m*(l?.17:.15),d=c>0?-n-20:s+20,f=c>0?s+20:-n-20,i=(l?2.1:3)*c,M=0,T=Math.round(l?z(2,3):z(2,4)),C=Array.from({length:T},()=>z(s*.12,s*.88)).sort((E,h)=>(E-h)*c),P=[];await V(t,o,E=>{M+=E,d+=i*E;let h=k+Math.sin(M*.05)*10*r;$.style.transform=`translate(${d}px, ${h}px) scaleX(${c})`;let v=Math.sin(M*.35);q.forEach(B=>B.setAttribute("transform",`rotate(${v*18})`)),S.forEach(B=>B.setAttribute("transform",`rotate(${-v*18})`)),b.forEach((B,X)=>B.setAttribute("transform",`${w[X]} translate(0 ${Math.sin(M*.35+X)*2})`));let I=c>0?d+45*r:d+n-45*r;for(;C.length&&(c>0?I>=C[0]:I<=C[0]);){C.shift();let B=Math.random()<.28,X=l?B?z(64,84):z(32,50):B?z(90,125):z(40,66);P.push(dt(t,o,{html:Ot(),size:X,from:{x:L+I,y:h+40*r},spot:ft(X,.32,.95),duration:z(95,130),spin:c,roll:!0}))}return c>0?d<f:d>f}),$.remove(),await Promise.all(P)}function Ht(){return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150" aria-hidden="true">
  <g class="x-sack">
    <path d="M10 56c-8 10-8 34 2 44 8 8 24 6 30-4l-6-38c-8-6-18-8-26-2z" fill="#8a5a2b"/>
    <path d="M14 58c4-6 14-8 22-2" stroke="#6b4320" stroke-width="3" fill="none"/>
    <rect x="16" y="44" width="12" height="12" rx="2" fill="#27ae60" transform="rotate(-14 22 50)"/>
    <rect x="21" y="44" width="3" height="12" fill="#f1c40f" transform="rotate(-14 22 50)"/>
  </g>
  <g class="x-leg-l"><path d="M42 112l-8 18" stroke="#c0392b" stroke-width="11" stroke-linecap="round"/><ellipse cx="32" cy="134" rx="8" ry="5" fill="#1d1d1d"/></g>
  <g class="x-leg-r"><path d="M58 112l8 18" stroke="#c0392b" stroke-width="11" stroke-linecap="round"/><ellipse cx="68" cy="134" rx="8" ry="5" fill="#1d1d1d"/></g>
  <path d="M30 70c0-14 10-22 20-22s20 8 20 22v34c0 8-8 12-20 12s-20-4-20-12z" fill="#c0392b"/>
  <path d="M47 50h6v64h-6z" fill="#f5f0e6"/>
  <rect x="30" y="92" width="40" height="7" fill="#1d1d1d"/>
  <rect x="45" y="91" width="10" height="9" rx="1.5" fill="none" stroke="#f1c40f" stroke-width="2"/>
  <path d="M30 108c6 6 34 6 40 0v6c-6 6-34 6-40 0z" fill="#f5f0e6"/>
  <g class="x-arm-l"><path d="M34 60L44 30" stroke="#c0392b" stroke-width="10" stroke-linecap="round"/><circle cx="45" cy="27" r="6" fill="#1d1d1d"/></g>
  <g class="x-arm-r"><path d="M66 60L56 34" stroke="#c0392b" stroke-width="10" stroke-linecap="round"/><circle cx="55" cy="31" r="6" fill="#1d1d1d"/></g>
  <g class="x-head">
    <circle cx="50" cy="40" r="12" fill="#f6d2b8"/>
    <path d="M37 40c0 14 6 22 13 22s13-8 13-22c-4 5-22 5-26 0z" fill="#fff"/>
    <path d="M44 46c2-3 10-3 12 0-3 2-9 2-12 0z" fill="#e8e8e8"/>
    <circle cx="45.5" cy="38" r="1.5" fill="#2b1a10"/>
    <circle cx="54.5" cy="38" r="1.5" fill="#2b1a10"/>
    <circle cx="50" cy="42" r="2.4" fill="#e79b85"/>
    <path d="M38 33c0-12 8-18 16-18 6 0 12 4 14 10l-4 2c-2-4-5-6-8-6 2 4 3 8 3 12z" fill="#c0392b"/>
    <circle cx="66" cy="27" r="4" fill="#fff"/>
    <rect x="36" y="29" width="28" height="6" rx="3" fill="#fff"/>
  </g>
</svg>`}async function Xt(t,o){let l=U(),r=l?72:100,{w:n,h:a}=G(),c=Math.round(z(Math.max(110,n*.12),n-r)),s=Q("",`position:fixed;left:${c-2}px;top:0;width:4px;height:0;z-index:36;pointer-events:none;border-radius:2px;background:repeating-linear-gradient(160deg,#d8b170 0 5px,#a47a3f 5px 9px);box-shadow:0 0 3px rgba(0,0,0,.4)`),m=Q(Ht(),`position:fixed;left:${c-r/2}px;top:0;width:${r}px;height:${r*1.5}px;z-index:36;pointer-events:auto;cursor:pointer;will-change:transform`),L=(h,v)=>{let I=m.querySelector(h);return I.style.transformBox="view-box",I.style.transformOrigin=v,I},$=L(".x-arm-l","34px 60px"),q=L(".x-arm-r","66px 60px"),S=L(".x-leg-l","42px 112px"),b=L(".x-leg-r","58px 112px"),w=L(".x-head","50px 50px"),k=Q("Oh oh oh!",`position:fixed;left:0;top:0;z-index:37;pointer-events:none;padding:4px 10px;border-radius:12px;background:#fff;color:#8b3a3a;font:700 ${l?12:14}px/1.2 Inter,system-ui,sans-serif;white-space:nowrap;opacity:0;box-shadow:0 4px 12px rgba(0,0,0,.35);transition:opacity .3s`),d=0;await V(t,o,h=>(d=Math.min(a,d+26*h),s.style.height=`${d}px`,d<a));let f=a+10,i=a*z(.32,.48),M=0,T="climb",C=0,P=!1;m.addEventListener("click",()=>P=!0,{once:!0});let E=()=>{m.style.transform=`translate(0, ${f}px)`,k.style.transform=`translate(${c+(c>n-140?-r*1.4:r*.45)}px, ${f-10}px)`};await V(t,o,h=>{if(M+=h,P&&T!=="slide"&&(T="slide",k.style.opacity="0"),T==="climb"){let v=Math.sin(M*.12);f-=(.35+1.5*Math.max(0,Math.abs(v)))*h*(l?.8:1),$.style.transform=`translateY(${-v*5}px)`,q.style.transform=`translateY(${v*5}px)`,S.style.transform=`rotate(${v*10}deg)`,b.style.transform=`rotate(${-v*10}deg)`,f<=i&&(T="wave",M=0)}else if(T==="wave"){$.style.transform="",S.style.transform="",b.style.transform="";let v=M>15&&M<135;q.style.transform=v?`rotate(${55+Math.sin(M*.25)*22}deg)`:"",w.style.transform=`rotate(${Math.sin(M*.06)*6}deg)`,k.style.opacity=M>20&&M<140?"1":"0",M>165&&(T="slide",M=0)}else if(q.style.transform="",w.style.transform="",C+=.35*h,f+=C*h,f>a+20)return!1;return E(),!0}),m.remove(),k.remove(),await V(t,o,h=>(d=Math.max(0,d-30*h),s.style.height=`${d}px`,d>0)),s.remove(),m.remove(),k.remove()}var Gt=["#ffd166","#ff5d5d","#ffffff","#6ee7a1","#ff8fb1","#8ecbff","#e5c896"],jt=["#d98e04","#d62828","#7b5ea7","#1f9d55","#d6336c","#1c7ed6","#b7862b"];async function Wt(t,o){let l=U(),r=Math.min(window.devicePixelRatio||1,2),n=window.innerWidth,a=window.innerHeight,c=document.createElement("canvas");c.className="ts-attore",c.setAttribute("aria-hidden","true"),c.width=Math.round(n*r),c.height=Math.round(a*r),c.style.cssText="position:fixed;inset:0;width:100%;height:100%;z-index:34;pointer-events:none",document.body.appendChild(c);let s=c.getContext("2d");s.setTransform(r,0,0,r,0,0);let m=.06,$=Array.from({length:l?6:9},(d,f)=>f===0?0:z(0,330)).sort((d,f)=>d-f),q=[],S=[],b=[],w=0;function k(d){let f=W(["sfera","sfera","anello","salice"]),i=t.light?jt:Gt,M=f==="salice"?[i[0],i[6]]:[W(i),W(i)],T=Math.round((l?55:90)*(f==="anello"?.7:1));for(let C=0;C<T;C++){let P=C/T*Math.PI*2+z(-.05,.05),E=(f==="anello"?3.6:z(.8,4.2)*(f==="salice"?.85:1))*(l?.75:1),h=f==="salice"?z(110,150):z(60,95);S.push({x:d.x,y:d.y,px:d.x,py:d.y,vx:Math.cos(P)*E,vy:Math.sin(P)*E,life:h,max:h,color:M[C%2],heavy:f==="salice",twinkle:Math.random()<.3})}b.push({x:d.x,y:d.y,life:14})}await V(t,o,d=>{for(w+=d;$.length&&$[0]<=w;){$.shift();let f=z(n*.12,n*.88),i=z(Math.max(130,a*.18),a*.5);q.push({x:f,y:a+4,vx:z(-.4,.4),vy:-Math.sqrt(2*m*(a-i)),trail:[]})}s.clearRect(0,0,n,a),s.globalCompositeOperation=t.light?"source-over":"lighter";for(let f=q.length-1;f>=0;f--){let i=q[f];i.trail.push([i.x,i.y]),i.trail.length>10&&i.trail.shift(),i.x+=i.vx*d,i.y+=i.vy*d,i.vy+=m*d,s.strokeStyle="rgba(255, 220, 160, 0.7)",s.lineWidth=2,s.beginPath(),s.moveTo(i.trail[0][0],i.trail[0][1]),s.lineTo(i.x,i.y),s.stroke(),i.vy>=-.4&&(k(i),q.splice(f,1))}for(let f=b.length-1;f>=0;f--){let i=b[f];i.life-=d;let M=s.createRadialGradient(i.x,i.y,0,i.x,i.y,70);M.addColorStop(0,`rgba(255,240,210,${.3*(i.life/14)})`),M.addColorStop(1,"rgba(255,240,210,0)"),s.fillStyle=M,s.fillRect(i.x-70,i.y-70,140,140),i.life<=0&&b.splice(f,1)}for(let f=S.length-1;f>=0;f--){let i=S[f];i.px=i.x,i.py=i.y;let M=Math.pow(i.heavy?.975:.965,d);i.vx*=M,i.vy=i.vy*M+(i.heavy?.045:.03)*d,i.x+=i.vx*d,i.y+=i.vy*d,i.life-=d;let T=Math.max(0,i.life/i.max);i.twinkle&&i.life<i.max*.5&&(T*=Math.random()<.5?.2:1),s.globalAlpha=T,s.strokeStyle=i.color,s.lineWidth=2.4,s.lineCap="round",s.beginPath(),s.moveTo(i.x-(i.x-i.px)*2.5,i.y-(i.y-i.py)*2.5),s.lineTo(i.x,i.y),s.stroke(),i.life<=0&&S.splice(f,1)}return s.globalAlpha=1,s.globalCompositeOperation="source-over",!!($.length||q.length||S.length||b.length)}),c.remove()}function Ft(){return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150" aria-hidden="true">
  <g class="x-broom">
    <path d="M18 34L92 128" stroke="#8e5b2e" stroke-width="4" stroke-linecap="round"/>
    <path d="M6 14c6 2 16 10 20 22l-10 6C10 32 6 22 6 14z" fill="#c9a35a"/>
    <path d="M9 18l12 18M6 24l11 14M13 15l10 18" stroke="#a5813e" stroke-width="1.4"/>
    <path d="M14 34l10-6" stroke="#6b4320" stroke-width="3"/>
  </g>
  <g class="x-sack"><path d="M74 58c14-4 24 6 24 22s-8 26-20 26-14-12-14-26c0-10 2-18 10-22z" fill="#6d5a8a"/><path d="M76 60c4-6 12-6 16-2" stroke="#4e3f66" stroke-width="3" fill="none"/></g>
  <g class="x-foot-l"><ellipse cx="50" cy="146" rx="9" ry="4.5" fill="#2b1d14"/></g>
  <g class="x-foot-r"><ellipse cx="70" cy="146" rx="9" ry="4.5" fill="#2b1d14"/></g>
  <path d="M42 70c-4 26-12 52-14 74h64c-2-22-10-48-14-74z" fill="#3d4f6b"/>
  <rect x="50" y="110" width="12" height="10" fill="#8b3a3a" transform="rotate(-8 56 115)"/>
  <rect x="70" y="124" width="10" height="9" fill="#d3a95f" transform="rotate(10 75 128)"/>
  <path d="M51 111l10 8M71 125l8 7" stroke="#fff" stroke-width="1" stroke-dasharray="2 2"/>
  <path d="M38 62c6-6 38-6 44 0l6 24c-14 6-42 6-56 0z" fill="#6b3b2a"/>
  <path d="M40 64l20 22 20-22" stroke="#4f2a1d" stroke-width="2" fill="none"/>
  <g class="x-arm"><path d="M76 70c8 8 12 16 10 26" stroke="#6b3b2a" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="86" cy="98" r="5" fill="#e2b896"/></g>
  <path d="M46 70c-8 4-14 10-20 18" stroke="#6b3b2a" stroke-width="9" stroke-linecap="round"/>
  <circle cx="25" cy="90" r="5" fill="#e2b896"/>
  <g class="x-head">
    <ellipse cx="60" cy="42" rx="14" ry="15" fill="#e2b896"/>
    <path d="M64 42c10 0 14 4 13 8-4 1-9-1-12-3z" fill="#d9a47f"/>
    <circle cx="55" cy="37.5" r="1.6" fill="#2b1a10"/>
    <circle cx="64" cy="37" r="1.7" fill="#2b1a10"/>
    <path d="M52.5 33.6c1.6-1 3.4-1 5 0M61.6 33.2c1.6-1 3.6-1 5.2 .2" stroke="#9a9a9a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="M56 51c3 2 6 2 9 0" stroke="#7a4b35" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <circle cx="74" cy="47" r="1.6" fill="#7a4b35"/>
    <path d="M42 46c-4-20 10-32 22-30 12 2 18 14 14 24-2-8-8-14-16-14s-16 8-20 20z" fill="#8b3a3a"/>
    <path d="M44 42c2 8 4 14 2 20-6-4-8-12-6-20z" fill="#8b3a3a"/>
    <path d="M44 60l-8 8 10 2z" fill="#8b3a3a"/>
    <circle cx="52" cy="24" r="2" fill="#d3a95f"/><circle cx="66" cy="22" r="2" fill="#d3a95f"/>
    <path d="M48 38c-2 6-4 10-6 12" stroke="#d8d8d8" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>`}async function _t(t,o){let l=U(),r=l?76:108,n=r*1.25,{w:a,h:c,left:s}=G(),m=Math.random()<.5?1:-1,L=Q(Ft(),`position:fixed;left:0;top:0;width:${r}px;height:${n}px;z-index:36;pointer-events:none;will-change:transform`),$=(E,h)=>{let v=L.querySelector(E);return v.style.transformBox="view-box",v.style.transformOrigin=h,v},q=$(".x-foot-l","50px 146px"),S=$(".x-foot-r","70px 146px"),b=$(".x-arm","76px 70px"),w=$(".x-head","60px 56px"),k=m>0?-r:a,d=m>0?a+10:-r-10,f=c-n+2,i=l?2:3,M=Array.from({length:i},(E,h)=>a*(.18+.64*(h+z(.15,.85))/i)).sort((E,h)=>(E-h)*m),T=0,C=0,P=[];await V(t,o,E=>{T+=E;let h=k+r/2,v=0;if(C>0){C-=E;let I=1-C/60;if(b.style.transform=`rotate(${-Math.sin(Math.min(1,I*1.6)*Math.PI)*120}deg)`,w.style.transform="rotate(-6deg)",I>.45&&!L.dataset.thrown){L.dataset.thrown="1";let B=Math.random()<.25,X=l?B?z(64,80):z(38,54):B?z(90,115):z(48,72),J={x:s+h+m*r*.3,y:f+n*.45};P.push(dt(t,o,{html:Rt(),size:X,from:J,spot:ft(X,.25,(c-n-20)/c),duration:z(75,95),spin:m,roll:!1}))}C<=0&&(b.style.transform="",w.style.transform="",delete L.dataset.thrown)}else{k+=(l?.9:1.15)*m*E;let I=Math.sin(T*.16);v=Math.abs(I)*3,q.style.transform=`translateX(${I*6}px) translateY(${Math.min(0,I)*3}px)`,S.style.transform=`translateX(${-I*6}px) translateY(${Math.min(0,-I)*3}px)`,w.style.transform=`rotate(${I*2}deg)`,M.length&&(m>0?h>=M[0]:h<=M[0])&&(M.shift(),C=60)}return L.style.transform=`translate(${k}px, ${f-v}px) scaleX(${m})`,m>0?k<d:k>d}),L.remove(),await Promise.all(P)}var nt={slitta:Nt,babbo:Xt,fuochi:Wt,befana:_t};function Qt(t,o,l=""){let r=j.filter(b=>t.includes(b)),n=j.includes(l)?r.filter(b=>j.indexOf(b)<=j.indexOf(l)):null;n&&(l="presepe");let a=n||r,c={...nt};r.length&&(c.presepe=(b,w)=>{let k=a;return a=r,at(b,w,k)});let s=t.filter(b=>nt[b]).concat(r.length?["presepe"]:[]),m=null,L=null,$=!0;function q(){if(clearTimeout(m),!o.enabled||!s.length)return;let b=$?l?2500:z(14e3,2e4):z(3e4,5e4);m=setTimeout(()=>S(),b)}async function S(b=null,w=!1){if(!w&&(o.busy||!o.enabled||document.hidden)){clearTimeout(m),m=setTimeout(()=>S(),4e3);return}let k=b;if(!k&&$&&l&&(k=l),!k){let f=s.length>1?s.filter(i=>i!==L):s;f.includes("presepe")&&(f=f.concat(["presepe","presepe"])),k=W(f)}if($=!1,L=k,!c[k])return q();o.busy=!0;let d=o.gen;try{await c[k](o,d)}catch{}document.querySelectorAll(".ts-attore:not(.ts-pacco)").forEach(f=>{!f.closest(".ts-pacco")&&f.parentElement!==F&&f.remove()}),o.gen===d&&(o.busy=!1),q()}return q(),{setEnabled(b){F.style.display=b?"":"none",b?($=!0,q()):(clearTimeout(m),document.querySelectorAll(".ts-attore").forEach(w=>{w.classList.contains("ts-pacco")||w.remove()}))},showNow:(b,w="")=>(b==="presepe"&&j.includes(w)&&(a=j.slice(0,j.indexOf(w)+1)),S(b,!0)),numbers:s,destroy(){Y.splice(0).forEach(b=>b.remove()),F.remove()}}}export{Qt as startChristmasExtras};
