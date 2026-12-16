var W=["pecore","stella","pastori","gesu","magi"],I=(t,l)=>t+Math.random()*(l-t),J=(t,l,r)=>Math.max(l,Math.min(r,t)),ht=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,B=["#e8bf98","#d9a77c","#a8714a","#7a4b2c"];function pt(t,l,r){return new Promise(o=>{let c=0,i=n=>{let s=c?Math.min((n-c)/16.67,3):1;if(c=n,t.gen!==l||r(s)===!1)return o();requestAnimationFrame(i)};requestAnimationFrame(i)})}function Q(t,l){let r=document.createElement("div");r.className="ts-attore ts-presepe",r.setAttribute("aria-hidden","true"),r.style.cssText=`position:fixed;left:0;top:0;pointer-events:none;${l}`,r.innerHTML=t;let o=r.querySelector("svg");return o&&(o.style.cssText="width:100%;height:100%;display:block;overflow:visible"),document.body.appendChild(r),r}var V=(t,l,r,o,c,i=3.2)=>`<path class="x-leg" data-p="${c}" style="transform-origin:${t}px ${l}px" d="M${t} ${l}V${r}" stroke="${o}" stroke-width="${i}" stroke-linecap="round"/>`;function xt(){let t="#f3efe6",l="#ddd5c6";return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 52">
  <ellipse cx="37" cy="50" rx="24" ry="2.4" fill="#000" opacity=".28"/>
  ${V(27,36,49,"#2f2622",1)}${V(52,36,49,"#2f2622",0)}
  <g fill="${t}">
    <circle cx="12" cy="27" r="4" fill="${l}"/>
    <circle cx="20" cy="27" r="9"/><circle cx="30" cy="20" r="10"/><circle cx="42" cy="19" r="10"/>
    <circle cx="52" cy="25" r="9"/><circle cx="21" cy="34" r="7" fill="${l}"/>
    <circle cx="32" cy="33" r="10" fill="${l}"/><circle cx="46" cy="33" r="9" fill="${l}"/>
    <circle cx="30" cy="27" r="9"/><circle cx="43" cy="27" r="9"/>
  </g>
  ${V(22,36,49,"#3b302a",0)}${V(47,36,49,"#3b302a",1)}
  <g class="x-head" style="transform-origin:54px 22px">
    <ellipse cx="62" cy="27" rx="7.5" ry="10.5" transform="rotate(-28 62 27)" fill="#3b302a"/>
    <ellipse cx="54" cy="21" rx="5.5" ry="2.6" transform="rotate(-25 54 21)" fill="#2f2622"/>
    <circle cx="58" cy="17" r="4.5" fill="${t}"/><circle cx="63" cy="15.5" r="3.6" fill="${t}"/>
    <circle cx="63.5" cy="24" r="1.5" fill="#fff"/><circle cx="64" cy="24" r=".75" fill="#111"/>
    <path d="M66 34.5q2 1 3.5-.5" stroke="#1d1714" stroke-width="1" fill="none" stroke-linecap="round"/>
  </g>
</svg>`}var yt=[{tunic:"#8a6a45",cloak:"#5f7a4a",cloth:"#d9c7a3",band:"#8b3a3a",beard:"#5b4636",skin:B[1],staff:!0},{tunic:"#6f7f8f",cloak:"#a0623a",cloth:"#efe4cc",band:"#3f5e8c",beard:"#8f8a84",skin:B[0],lamb:!0},{tunic:"#b0874a",cloak:"#7b4a3a",cloth:"#c9b48c",band:"#2e7d4f",beard:null,skin:B[2],staff:!0,small:!0}];function ut(t){let l=t.lamb?`<g>
      <circle cx="13" cy="35" r="5" fill="#ece7dc"/><circle cx="19" cy="31.5" r="5.5" fill="#f3efe6"/>
      <circle cx="31" cy="31.5" r="5.5" fill="#f3efe6"/><circle cx="37" cy="35" r="5" fill="#ece7dc"/>
      <ellipse cx="42" cy="35" rx="3.6" ry="4.4" fill="#3b302a"/><circle cx="43" cy="34" r=".8" fill="#fff"/>
      <path d="M11 39v6M15 39v6M36 39v6" stroke="#3b302a" stroke-width="1.8" stroke-linecap="round"/>
    </g>`:"",r=t.lamb?`<path d="M33 41q4-2 3-6" stroke="${t.tunic}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="36" cy="35.5" r="2.6" fill="${t.skin}"/>`:`<path d="M31 42q5 6 9 9" stroke="${t.tunic}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="40.5" cy="51" r="2.6" fill="${t.skin}"/>`,o=t.staff?'<g class="x-staff" style="transform-origin:41px 88px"><path d="M41 88V24q0-8-6-8t-5.5 6" stroke="#8a6236" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>':"";return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 92">
  <ellipse cx="26" cy="90" rx="14" ry="2.4" fill="#000" opacity=".28"/>
  ${V(22,70,87,"#5b3d29",0,4)}${V(29,70,87,"#6b4a33",1,4)}
  <g class="x-body" style="transform-origin:26px 88px">
    <path d="M15 38Q12 58 12 74h26q0-16-3-36z" fill="${t.tunic}"/>
    <path d="M14 36q-6 20-1 36h7q-3-20 4-34z" fill="${t.cloak}"/>
    <rect x="13" y="54" width="24" height="3" fill="#4a3220"/>
    <circle cx="26" cy="27" r="8" fill="${t.skin}"/>
    ${t.beard?`<path d="M19 28q7 14 14 0q-7 5-14 0z" fill="${t.beard}"/>`:""}
    <path d="M17 27q-1-13 9-14q10 1 9 14l1 8q-3-11-10-12q-7 1-10 12z" fill="${t.cloth}"/>
    <path d="M18 20q8-5 16 0" stroke="${t.band}" stroke-width="2.2" fill="none"/>
    <circle cx="30.5" cy="27" r="1.1" fill="#2a1a10"/>
    ${l}
    ${r}
  </g>
  ${o}
</svg>`}var gt=[{robe:"#b8323a",cape:"#6f1f2a",skin:B[0],beard:"#f1ede4",gift:"chest"},{robe:"#2e7d4f",cape:"#d3a95f",skin:B[1],beard:null,gift:"jar"},{robe:"#6c3f9e",cape:"#e8a33d",skin:B[3],beard:"#2a1d16",gift:"censer"}];function mt(t){return t==="chest"?'<rect x="40" y="47" width="13" height="9" rx="1.5" fill="#d4a017" stroke="#8a6410" stroke-width="1"/><path d="M40 47q6.5-6 13 0z" fill="#f1c40f" stroke="#8a6410" stroke-width="1"/><circle cx="46.5" cy="51" r="1.4" fill="#c0392b"/>':t==="jar"?'<path d="M43 44h7l-1 3q4 3 3 7t-5.5 4.5q-4.5-.5-5.5-4.5t3-7z" fill="#e5c896" stroke="#9a7a3c" stroke-width="1"/><rect x="43" y="42" width="7" height="2.5" rx="1" fill="#9a7a3c"/>':'<path d="M46.5 40v5" stroke="#9a7a3c" stroke-width="1"/><circle cx="46.5" cy="50" r="5.5" fill="#d9b25a" stroke="#8a6410" stroke-width="1"/><path d="M41 50h11" stroke="#8a6410" stroke-width="1"/><path d="M45 43q2-3 0-5M48 42q2-3 0-5" stroke="#cfd6dd" stroke-width="1" fill="none" opacity=".8"/>'}function wt(t){return`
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
    ${mt(t.gift)}
    <circle cx="42" cy="53" r="2.6" fill="${t.skin}"/>
  </g>
</svg>`}function bt(t,l){let r=`
    <g>
      <path d="M66 121q-11 19-14 61h42q-3-22-10-32q-2-18-6-29z" fill="#3d6bb3"/>
      <path d="M66 123q7-6 13 0l1 9q-7-4-14 0z" fill="#f4f0e6"/>
      <circle cx="73" cy="131" r="6.5" fill="${B[0]}"/>
      <path d="M65 128q1-12 9-12q8 0 9 12l1 8q-2-11-10-11q-8 0-10 11z" fill="#f4f0e6"/>
      <path d="M64 130q2-17 10-17q9 0 10 17q-3-12-10-12q-7 0-10 12z" fill="#2f5796"/>
      <path d="M79 148q5-6 6-11" stroke="#3d6bb3" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="85" cy="137" r="2.4" fill="${B[0]}"/>
      <circle cx="76.5" cy="131" r=".9" fill="#2a1a10"/>
    </g>`,o=`
    <g>
      <path d="M192 98v84" stroke="#8a6236" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M168 124q-5 30-6 58h30q-1-30-6-58z" fill="#7b5a3a"/>
      <path d="M166 122q-6 30-4 60h8q-1-30 6-56z" fill="#c4964a"/>
      <circle cx="177" cy="114" r="7.5" fill="${B[1]}"/>
      <path d="M170 115q7 15 14 0q-7 5-14 0z" fill="#6b5544"/>
      <path d="M168 115q-1-12 9-13q10 1 9 13l1 8q-3-11-10-11q-7 1-10 11z" fill="#a8925f"/>
      <path d="M184 133q5 3 8 1" stroke="#7b5a3a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="191.5" cy="134" r="2.4" fill="${B[1]}"/>
      <circle cx="173.5" cy="114.5" r=".9" fill="#2a1a10"/>
    </g>`,c=`
    <g class="x-baby">
      <circle cx="113" cy="148" r="11" fill="url(#tsPresepeHalo)"/>
      <circle cx="113" cy="148" r="7.5" fill="none" stroke="#ffd166" stroke-width="1.6" opacity=".9"/>
      <ellipse cx="124" cy="152" rx="11.5" ry="5.2" fill="#fbf7ef"/>
      <path d="M118 148.5v7M124 147v10M130 148.5v7" stroke="#e3d9c5" stroke-width="1"/>
      <circle cx="113" cy="149.5" r="4.6" fill="${B[0]}"/>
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
  ${t?r+o:""}
  <path d="M102 174l-5 10M138 174l5 10M106 174l-2 10M134 174l2 10" stroke="#6b4628" stroke-width="3" stroke-linecap="round"/>
  <path d="M96 156h48l-6 18h-36z" fill="#8a5a33"/>
  <path d="M99 162h42M101 168h38" stroke="#6b4628" stroke-width="1.2"/>
  <path d="M93 158q6-9 12-3q6-8 12-2q6-8 12-2q6-8 12-2l3 9z" fill="#e2b84f"/>
  <path d="M97 156l-4-6M108 155l2-7M121 154l-3-7M132 155l3-7M142 156l4-5" stroke="#c99a35" stroke-width="1.2" stroke-linecap="round"/>
  ${l?c:""}
  <rect x="22" y="70" width="12" height="116" rx="2" fill="#7a5232"/>
  <rect x="206" y="70" width="12" height="116" rx="2" fill="#7a5232"/>
  <path d="M26 76v104M210 76v104" stroke="#5e3d24" stroke-width="1.2"/>
  <path d="M0 84L120 14l120 70v11L120 28L0 95z" fill="#c79a45"/>
  <path d="M14 82l6 8M34 70l6 9M54 59l6 9M74 47l6 9M94 36l6 9M146 36l-6 9M166 47l-6 9M186 59l-6 9M206 70l-6 9M226 82l-6 8" stroke="#9c7430" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M-1 83L120 12l121 71" stroke="#f4f7fb" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="30" cy="70" r="3.2" fill="#f4f7fb"/><circle cx="62" cy="52" r="2.6" fill="#f4f7fb"/><circle cx="176" cy="51" r="3" fill="#f4f7fb"/><circle cx="214" cy="70" r="2.4" fill="#f4f7fb"/>
</svg>`}var Mt=`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 20" preserveAspectRatio="none">
  <path d="M0 7Q8 3 17 6T35 5T52 7T70 4T86 6T100 5V20H0z" fill="#eef3f8"/>
  <path d="M0 12Q10 9 22 11T46 10T70 12T100 10V20H0z" fill="#dfe8f1"/>
</svg>`;function Z(t,l,r,o){let c=Q(t,`width:${l}px;height:${r}px;z-index:${o};will-change:transform`);return{el:c,w:l,h:r,legs:[...c.querySelectorAll(".x-leg")],body:c.querySelector(".x-body"),head:c.querySelector(".x-head"),staff:c.querySelector(".x-staff"),x:0,y:0,dir:1,clock:I(0,50),feet:c.querySelector(".x-leg")?.tagName==="ellipse"}}function _(t,l=0){t.el.style.transform=`translate(${t.x}px, ${t.y-t.h-l}px) scaleX(${t.dir})`}function tt(t,l,r,o=22,c=!1){t.clock+=l*r;let i=Math.sin(t.clock);return t.legs.forEach(n=>{let s=n.dataset.p==="0"?i:-i;n.style.transform=c?`translateX(${s*3.5}px)`:`rotate(${s*o}deg)`}),t.staff&&(t.staff.style.transform=`rotate(${i*4}deg)`),Math.abs(i)}function et(t){t.legs.forEach(l=>{l.style.transform=""}),t.staff&&(t.staff.style.transform="")}function kt(t){if(t.jump>0)return;t.jump=1;let l=t.el.getBoundingClientRect(),r=document.createElement("div");r.className="ts-attore ts-presepe",r.textContent="Beee!",r.style.cssText=`position:fixed;left:${l.left+l.width*(t.dir>0?.75:.25)}px;top:${l.top-6}px;z-index:38;pointer-events:none;transform:translate(-50%,-100%);font:600 13px/1 Inter,system-ui,sans-serif;color:#1a1210;background:#fff;border-radius:999px;padding:5px 9px;box-shadow:0 3px 8px rgba(0,0,0,.35)`,document.body.appendChild(r),r.animate?.([{opacity:0,transform:"translate(-50%,-80%)"},{opacity:1,transform:"translate(-50%,-100%)",offset:.15},{opacity:1,offset:.8},{opacity:0,transform:"translate(-50%,-130%)"}],{duration:1400}).finished.then(()=>r.remove(),()=>r.remove())}function vt(){let t=document.createElement("canvas");t.className="ts-attore ts-presepe",t.setAttribute("aria-hidden","true");let l=Math.min(window.devicePixelRatio||1,2);t.width=window.innerWidth*l,t.height=window.innerHeight*l,t.style.cssText=`position:fixed;left:0;top:0;width:${window.innerWidth}px;height:${window.innerHeight}px;z-index:38;pointer-events:none`,document.body.appendChild(t);let r=t.getContext("2d");return r.scale(l,l),{canvas:t,ctx:r}}function $t(t,l,r,o,c,i){let n=t.createRadialGradient(l,r,0,l,r,o*3.2);n.addColorStop(0,`rgba(255,250,230,${i})`),n.addColorStop(.25,`rgba(255,214,120,${.55*i})`),n.addColorStop(1,"rgba(255,214,120,0)"),t.fillStyle=n,t.beginPath(),t.arc(l,r,o*3.2,0,Math.PI*2),t.fill(),t.save(),t.translate(l,r),t.rotate(c),t.fillStyle=`rgba(255,248,225,${i})`,t.beginPath();for(let s=0;s<16;s++){let v=s*Math.PI/8,C=s%4===0?o*1.9:s%2===0?o*.9:o*.28;t.lineTo(Math.cos(v)*C,Math.sin(v)*C)}t.closePath(),t.fill(),t.restore()}async function rt(t,l,r){let o=e=>r.includes(e),c=window.innerWidth<768,i=c?.62:1,n=window.innerWidth,s=window.innerHeight,v=o("stella")||o("pastori")||o("gesu")||o("magi"),C=o("pastori")||o("gesu")||o("magi"),E=[],q=Math.round(24*i),$=Q(Mt,`top:auto;bottom:0;width:100%;height:${q}px;z-index:36;opacity:0;transition:opacity 1s`);E.push($);let b=s-q*.4,w=null,M=n,d=Math.round(240*i*1.1),f=Math.round(192*i*1.1);v&&(M=n-d-(c?6:18),w=Q(bt(C,o("gesu")),`width:${d}px;height:${f}px;z-index:36;opacity:0;transform:translate(${M}px, ${s-f+24}px);transition:opacity 1.2s, transform 1.2s ease-out`),E.push(w)),requestAnimationFrame(()=>{$.style.opacity="1",w&&(w.style.opacity="1",w.style.transform=`translate(${M}px, ${s-f+2}px)`)});let a=[];if(o("pecore")){let e=c?2:3,u=[10,(v?M+10*i:n)-62*i];for(let h=0;h<e;h++){let p=i*.85*I(.88,1.05),x=Z(xt(),72*p,52*p,37),y=v||Math.random()<.5;x.dir=y?1:-1,x.x=y?-x.w-h*90*i:n+h*90*i,x.y=b+I(-4,3)*i,x.mode="walk",x.target=I(u[0],u[1]),x.timer=0,x.jump=0,x.area=u,x.el.style.pointerEvents="auto",x.el.style.cursor="pointer",x.el.addEventListener("click",()=>kt(x)),a.push(x),E.push(x.el)}}let z=[];if(v){let u=M+12*i,h=(p,x,y,O,P)=>{let H=Z(p,x*O,y*O,37);H.dir=1,H.x=-H.w-10,H.y=b+1,H.stopX=u-H.w,u-=H.w*.82,H.delay=P,H.arrived=!1,z.push(H),E.push(H.el)};if(o("pastori")&&yt.slice(0,c?2:3).forEach((p,x)=>h(ut(p),50,92,i*(p.small?.72:.85),60+x*55)),o("magi")){u-=8*i;let p=o("pastori")?260:60;gt.forEach((x,y)=>h(wt(x),56,98,i*.88,p+y*60))}z.forEach(p=>{p.speed=Math.max(1.1*i+.3,(p.stopX-p.x)/600),_(p)})}a.forEach(e=>_(e));let k=null;if(o("stella")&&w){let{canvas:e,ctx:u}=vt();E.push(e);let h={x:I(n*.04,n*.18),y:Math.max(c?90:120,s*.16)},p={x:M+d/2,y:s-f-(c?34:56)},x={x:(h.x+p.x)/2,y:Math.min(h.y,p.y)-s*.12};k={canvas:e,ctx:u,from:h,to:p,ctrl:x,t:0,delay:40,trail:[],sparks:[],beam:0,done:!1}}let A=w?.querySelector(".x-baby"),T=w?.querySelector(".x-light"),L=0,g=v?480:0,m=0,R=!v,N=1300,K=(e,u)=>({x:(1-u)*(1-u)*e.from.x+2*u*(1-u)*e.ctrl.x+u*u*e.to.x,y:(1-u)*(1-u)*e.from.y+2*u*(1-u)*e.ctrl.y+u*u*e.to.y});function ct(e,u,h){e.jump>0&&(e.jump=Math.max(0,e.jump-u/40));let p=e.jump>0?Math.sin(e.jump*Math.PI)*18*i:0;if(h&&e.mode!=="exit"&&(e.mode="exit",e.dir=e.x+e.w/2<n/2?-1:1,e.head&&(e.head.style.transform="")),e.mode==="walk"||e.mode==="exit"){let x=e.mode==="exit"?e.dir>0?n+20:-e.w-20:e.target;e.dir=x>e.x?1:-1;let y=.75*(i+.2)*u;e.x+=e.dir*Math.min(y,Math.abs(x-e.x));let O=tt(e,u,.2,20)*1.5;return _(e,O+p),e.mode==="walk"&&Math.abs(x-e.x)<1&&(e.mode=Math.random()<.7?"graze":"pause",e.timer=e.mode==="graze"?I(150,260):I(50,110),et(e)),e.mode!=="exit"||e.x>-e.w-10&&e.x<n+10}if(e.timer-=u,e.clock+=u,e.mode==="graze"&&e.head){let x=J(Math.min(e.clock*.04,e.timer*.04),0,1),y=x>.9?Math.sin(e.clock*.5)*4:0;e.head.style.transform=`translate(${2*x}px, ${9*x}px) rotate(${55*x+y}deg)`,x>.9&&Math.random()<.025*u&&ft(e)}if(_(e,p),e.timer<=0){e.head&&(e.head.style.transform=""),e.mode="walk",e.clock=0;let x=I(e.area[0],e.area[1]);Math.abs(x-e.x)<60*i&&(x=J(e.x+(Math.random()<.5?-1:1)*I(80,200)*i,e.area[0],e.area[1])),e.target=x}return!0}function ft(e){let u=e.dir>0?e.x+e.w*.78:e.x+e.w*.22;for(let h=0;h<3;h++){let p=document.createElement("div");p.className="ts-attore ts-presepe";let x=I(2.5,4.5)*(i+.3);p.style.cssText=`position:fixed;left:${u+I(-4,4)}px;top:${e.y-4}px;width:${x}px;height:${x}px;border-radius:50%;background:#f4f7fb;z-index:38;pointer-events:none`,document.body.appendChild(p),E.push(p),p.animate?.([{transform:"translate(0,0)",opacity:1},{transform:`translate(${I(-8,8)}px, ${I(-14,-6)}px)`,opacity:0}],{duration:I(500,800),easing:"ease-out"}).finished.then(()=>p.remove(),()=>p.remove())}}function dt(e,u){let{ctx:h}=e;if(h.clearRect(0,0,n,s),e.delay>0){e.delay-=u;return}e.done||(e.t=Math.min(1,e.t+u/420),e.t>=1&&(e.done=!0));let p=K(e,ht(e.t));e.trail.push(p);let x=e.done?Math.max(0,e.trail.length-1):46;for(;e.trail.length>x;)e.trail.shift();if(!e.done&&Math.random()<.7*u&&e.sparks.push({x:p.x+I(-4,4),y:p.y+I(-4,4),vx:I(-.3,.3),vy:I(-.1,.5),life:I(40,70),max:70}),h.globalCompositeOperation="lighter",e.done&&(e.beam=Math.min(1,e.beam+u/90)),e.beam>0){let O=s-f+24*i,P=h.createLinearGradient(0,p.y,0,O+60*i);P.addColorStop(0,`rgba(255,226,150,${.26*e.beam})`),P.addColorStop(1,"rgba(255,226,150,0)"),h.fillStyle=P,h.beginPath(),h.moveTo(p.x-4,p.y),h.lineTo(p.x+4,p.y),h.lineTo(M+d*.8,O+60*i),h.lineTo(M+d*.2,O+60*i),h.closePath(),h.fill()}h.lineCap="round";for(let O=1;O<e.trail.length;O++){let P=O/e.trail.length;h.strokeStyle=`rgba(255,${200+40*P},${120+90*P},${.5*P})`,h.lineWidth=(1+9*P)*(i+.2),h.beginPath(),h.moveTo(e.trail[O-1].x,e.trail[O-1].y),h.lineTo(e.trail[O].x,e.trail[O].y),h.stroke()}for(let O=e.sparks.length-1;O>=0;O--){let P=e.sparks[O];P.x+=P.vx*u,P.y+=P.vy*u,P.life-=u,h.fillStyle=`rgba(255,236,190,${Math.max(0,P.life/P.max)})`,h.beginPath(),h.arc(P.x,P.y,1.6,0,Math.PI*2),h.fill(),P.life<=0&&e.sparks.splice(O,1)}let y=e.done?1+Math.sin(L*.08)*.12:1;$t(h,p.x,p.y,9*(i+.25)*y,L*.004,1),h.globalCompositeOperation="source-over"}try{await pt(t,l,e=>{L+=e;let u=R&&L>N,h=!1;a.forEach(y=>{y.gone||(ct(y,e,u)?h=!0:(y.gone=!0,y.el.style.display="none"))});let p=!1;z.forEach(y=>{if(y.delay>0){y.delay-=e,p=!0;return}if(y.arrived)y.body&&y.bow<1&&(y.bow=Math.min(1,y.bow+e/70),y.body.style.transform=`rotate(${Math.sin(y.bow*Math.PI)*9}deg)`);else{y.x=Math.min(y.stopX,y.x+y.speed*e);let O=tt(y,e,.17,18,y.feet)*2;_(y,O),p=!0,y.x>=y.stopX&&(y.arrived=!0,y.bow=0,et(y),_(y))}}),k&&dt(k,e);let x=!k||k.done;return T&&(T.style.opacity=String(.35+(k?k.beam:1)*.55)),A&&(A.style.opacity=String(.85+Math.sin(L*.06)*.15)),R?!u||h?!0:(m||($.style.opacity="0"),m+=e,m<60):p||!x||L<120?!0:g>0?(g-=e,!0):(m||E.forEach(y=>{y.style.transition="opacity 1.2s",y.style.opacity="0"}),m+=e,m<75)})}finally{E.forEach(e=>e.remove())}}var S=(t,l)=>t+Math.random()*(l-t),X=t=>t[Math.floor(Math.random()*t.length)];var U=t=>1-(1-t)*(1-t),D=()=>window.innerWidth<768,qt=12;function G(t,l,r){return new Promise(o=>{let c=0,i=n=>{let s=c?Math.min((n-c)/16.67,3):1;if(c=n,t.gen!==l||r(s)===!1)return o();requestAnimationFrame(i)};requestAnimationFrame(i)})}function Y(t,l){let r=document.createElement("div");r.className="ts-attore",r.setAttribute("aria-hidden","true"),r.style.cssText=l,r.innerHTML=t;let o=r.querySelector("svg");return o&&(o.style.cssText="width:100%;height:100%;display:block;overflow:visible"),document.body.appendChild(r),r}var F=document.createElement("div");F.setAttribute("aria-hidden","true");F.style.cssText="position:absolute;left:0;top:0;width:0;height:0;z-index:34";var j=[];function at(){F.isConnected||document.body.appendChild(F)}var zt=new Set(["DIV","SECTION","MAIN","ARTICLE","ASIDE","FOOTER","BODY","HTML"]);function St(t){if(!t||!zt.has(t.tagName)||t.closest("header, nav, a, button, label, [data-no-regali]")||[...t.childNodes].some(r=>r.nodeType===3&&r.textContent.trim()))return!1;let l=getComputedStyle(t);return!(l.backgroundImage!=="none"||l.position==="fixed"||l.position==="sticky")}function Tt(t,l,r){for(let o of[.08,.5,.92])for(let c of[.08,.5,.92]){let i=document.elementsFromPoint(t+r*o,l+r*c).find(n=>!n.closest(".ts-orsetto")&&!(n.closest(".ts-attore")&&!n.closest(".ts-pacco")));if(!i||i.closest(".ts-pacco")||!St(i))return!1}return!0}function st(t,l,r){let o=window.innerWidth,c=window.innerHeight;for(let i=0;i<90;i++){let n=S(16,o-t-16),s=S(c*l,Math.max(c*l,c*r-t));if(!(n<80&&s+t>c-80)&&Tt(n,s,t))return{x:n,y:s}}return null}function Et(t,l){for(at(),t.classList.add("ts-pacco"),t.style.pointerEvents="auto",t.style.cursor="pointer",t.addEventListener("click",()=>l(t),{once:!0}),j.push(t);j.length>qt;){let r=j.shift();r.animate?.([{opacity:1},{opacity:0}],{duration:600}).finished.then(()=>r.remove(),()=>r.remove())}}var lt=window.innerWidth;window.addEventListener("resize",()=>{Math.abs(window.innerWidth-lt)<40||(lt=window.innerWidth,j.splice(0).forEach(t=>t.remove()))},{passive:!0});function Ct(t){t.querySelector(".x-lid")?.animate?.([{transform:"translate(0,0) rotate(0)"},{transform:"translate(8px,-30px) rotate(25deg)",opacity:0}],{duration:600,easing:"ease-out",fill:"forwards"});let r=t.getBoundingClientRect();for(let c=0;c<8;c++){let i=document.createElement("div");i.textContent=X(["\u2726","\u2727","\u2605"]),i.style.cssText=`position:fixed;left:${r.left+r.width/2}px;top:${r.top+r.height/3}px;z-index:37;pointer-events:none;font-size:${S(10,18)}px;color:${X(["#ffd166","#fff","#ff8fb1","#8ecbff"])}`,document.body.appendChild(i);let n=S(-Math.PI,0),s=S(30,70);i.animate?.([{transform:"translate(-50%,-50%) scale(.4)",opacity:1},{transform:`translate(calc(-50% + ${Math.cos(n)*s}px), calc(-50% + ${Math.sin(n)*s}px)) scale(1)`,opacity:0}],{duration:800,easing:"ease-out"}).finished.then(()=>i.remove(),()=>i.remove())}t.animate?.([{opacity:1},{opacity:0}],{duration:700,delay:250,fill:"forwards"}).finished.then(()=>t.remove(),()=>t.remove());let o=j.indexOf(t);o>=0&&j.splice(o,1)}var Lt=[["#c0392b","#f1c40f"],["#27ae60","#f5f0e6"],["#2c6fb7","#f1c40f"],["#8e44ad","#f5f0e6"],["#d3a95f","#8b3a3a"],["#f5f0e6","#c0392b"],["#16a085","#e74c3c"]];function At(){let[t,l]=X(Lt);return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true">
  <rect x="12" y="38" width="76" height="58" rx="4" fill="${t}"/>
  <path d="M56 38h28a4 4 0 0 1 4 4v50a4 4 0 0 1-4 4H56z" fill="#000" opacity=".12"/>
  <rect x="44" y="38" width="12" height="58" fill="${l}"/>
  <g class="x-lid">
    <rect x="6" y="26" width="88" height="16" rx="4" fill="${t}"/>
    <rect x="6" y="36" width="88" height="6" fill="#000" opacity=".1"/>
    <rect x="44" y="26" width="12" height="16" fill="${l}"/>
    <path d="M50 27c-8-16-30-18-26-4 3 8 18 6 26 4zM50 27c8-16 30-18 26-4-3 8-18 6-26 4z" fill="${l}"/>
    <circle cx="50" cy="26" r="5" fill="${l}"/>
  </g>
</svg>`}var Ot=["#c0392b","#27ae60","#2c6fb7","#8e44ad"];function Pt(){return`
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
  <path d="M34 30h34v34c0 6 4 8 12 12 8 4 9 18-4 19-10 1-20-5-30-11-8-5-12-10-12-18z" fill="${X(Ot)}"/>
  <path d="M68 76c8 2 12 8 8 15-4 4-10 3-14 1 4-4 6-10 6-16z" fill="#fff" opacity=".85"/>
  <path d="M34 55c0 6 2 10 6 12 2-6 0-10-6-12z" fill="#fff" opacity=".85"/>
  <rect x="30" y="20" width="42" height="14" rx="5" fill="#fff"/>
  <path d="M33 25h36M33 29h36" stroke="#e6eef5" stroke-width="1.2"/>
</svg>`}function nt(t,l,{html:r,size:o,from:c,spot:i,duration:n,spin:s,roll:v}){at();let C=window.scrollX,E=window.scrollY,q=document.createElement("div");q.className="ts-attore",q.style.cssText=`position:absolute;left:0;top:0;width:${o}px;height:${o}px;pointer-events:none;will-change:transform`,q.innerHTML=r,q.querySelector("svg").style.cssText="width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 6px 8px rgba(0,0,0,.45))",F.appendChild(q);let $={x:c.x+C,y:c.y+E},b=!i,w=i?{x:i.x+C+o/2,y:i.y+E+o/2}:{x:$.x+S(-160,160),y:E+window.innerHeight+o*2},M=S(-8,8),d=Math.min($.y,w.y)-120,f=0,a=(z,k,A,T)=>{q.style.transform=`translate(${z-o/2}px, ${k-o/2}px) rotate(${T}deg) scale(${A})`};return G(t,l,z=>{f=Math.min(1,f+z/n);let k,A,T;if(v){let g={x:$.x+(w.x-$.x)*.55,y:w.y};if(f<.55){let m=f/.55;k=$.x+(g.x-$.x)*m,A=$.y+(g.y-$.y)*m*m,T=s*m*90}else{let m=U((f-.55)/.45);k=g.x+(w.x-g.x)*m,A=w.y-Math.abs(Math.sin(m*Math.PI*2))*14*(1-m),T=s*(90+270*m)+M*m}}else{let g=f;k=$.x+(w.x-$.x)*g,A=(1-g)*(1-g)*$.y+2*g*(1-g)*d+g*g*w.y,T=s*360*U(g)+M*2*g}let L=.2+.8*U(f);return a(k,A,L,T),f<1?!0:(b?q.remove():(q.animate?.([{transform:q.style.transform+" scale(1.08, .9)"},{transform:q.style.transform}],{duration:260,easing:"ease-out"}),Et(q,Ct)),!1)})}function it(t,l){return`
  <g class="x-deer" transform="translate(${t} 52)">
    <path d="M-20 -2c4-9 30-10 36-2 3 4 2 9-3 11-10 3-26 3-32-1-3-2-3-5-1-8z" fill="#8d5a3b"/>
    <path d="M10 -4c2-8 6-14 10-18l6 4c-3 5-6 10-8 16z" fill="#8d5a3b"/>
    <ellipse cx="27" cy="-21" rx="9" ry="6" fill="#8d5a3b"/>
    <circle cx="36" cy="-20" r="${l?3.6:2.4}" fill="${l?"#e74c3c":"#3b2314"}"/>
    <circle cx="27" cy="-23" r="1.3" fill="#1a1210"/>
    <path d="M22 -26l-3-8m0 0l-5-3m5 3l1-6M26 -27l2-9m0 0l4-4m-4 4l-3-4" stroke="#d9b38c" stroke-width="2" stroke-linecap="round" fill="none"/>
    <path d="M-20 0l-5-3" stroke="#8d5a3b" stroke-width="3" stroke-linecap="round"/>
    <g class="x-legs-a"><path d="M-14 6l-4 14M10 6l6 13" stroke="#6b4329" stroke-width="3" stroke-linecap="round"/></g>
    <g class="x-legs-b"><path d="M-8 7l3 14M4 7l-2 14" stroke="#7a4d31" stroke-width="3" stroke-linecap="round"/></g>
    <path d="M-6 -6h14" stroke="#c0392b" stroke-width="3"/>
    <circle cx="2" cy="-6" r="2" fill="#f1c40f"/>
  </g>`}function It(){let t=[["#27ae60","#f1c40f",22,30,22],["#2c6fb7","#f5f0e6",40,24,26],["#8e44ad","#f1c40f",60,32,18],["#c0392b","#f5f0e6",30,14,16],["#d3a95f","#8b3a3a",50,10,16]].map(([l,r,o,c,i])=>`<rect x="${o}" y="${c}" width="${i}" height="${i}" rx="2" fill="${l}"/><rect x="${o+i/2-2}" y="${c}" width="4" height="${i}" fill="${r}"/><rect x="${o}" y="${c+i/2-2}" width="${i}" height="4" fill="${r}"/>`).join("");return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 110" aria-hidden="true">
  <path d="M112 62C150 58 168 48 186 48M112 66c40-4 80-14 122-14" stroke="#e8d3a4" stroke-width="1.4" fill="none"/>
  ${it(190,!1)}
  ${it(255,!0)}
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
</svg>`}async function Rt(t,l){let r=D(),o=r?.62:1,c=300*o,i=110*o,n=Math.random()<.5?1:-1,s=window.innerWidth,v=window.innerHeight,C=Y(It(),`position:fixed;left:0;top:0;width:${c}px;height:${i}px;z-index:37;pointer-events:none;will-change:transform`),E=C.querySelectorAll(".x-legs-a"),q=C.querySelectorAll(".x-legs-b"),$=C.querySelectorAll(".x-deer"),b=[...$].map(T=>T.getAttribute("transform")),w=v*(r?.17:.15),M=n>0?-c-20:s+20,d=n>0?s+20:-c-20,f=(r?2.1:3)*n,a=0,z=Math.round(r?S(2,3):S(2,4)),k=Array.from({length:z},()=>S(s*.12,s*.88)).sort((T,L)=>(T-L)*n),A=[];await G(t,l,T=>{a+=T,M+=f*T;let L=w+Math.sin(a*.05)*10*o;C.style.transform=`translate(${M}px, ${L}px) scaleX(${n})`;let g=Math.sin(a*.35);E.forEach(R=>R.setAttribute("transform",`rotate(${g*18})`)),q.forEach(R=>R.setAttribute("transform",`rotate(${-g*18})`)),$.forEach((R,N)=>R.setAttribute("transform",`${b[N]} translate(0 ${Math.sin(a*.35+N)*2})`));let m=n>0?M+45*o:M+c-45*o;for(;k.length&&(n>0?m>=k[0]:m<=k[0]);){k.shift();let R=Math.random()<.28,N=r?R?S(64,84):S(32,50):R?S(90,125):S(40,66);A.push(nt(t,l,{html:At(),size:N,from:{x:m,y:L+40*o},spot:st(N,.32,.95),duration:S(95,130),spin:n,roll:!0}))}return n>0?M<d:M>d}),C.remove(),await Promise.all(A)}function Ht(){return`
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
</svg>`}async function Bt(t,l){let r=D(),o=r?72:100,c=window.innerWidth,i=window.innerHeight,n=Math.round(S(Math.max(110,c*.12),c-o)),s=Y("",`position:fixed;left:${n-2}px;top:0;width:4px;height:0;z-index:36;pointer-events:none;border-radius:2px;background:repeating-linear-gradient(160deg,#d8b170 0 5px,#a47a3f 5px 9px);box-shadow:0 0 3px rgba(0,0,0,.4)`),v=Y(Ht(),`position:fixed;left:${n-o/2}px;top:0;width:${o}px;height:${o*1.5}px;z-index:36;pointer-events:auto;cursor:pointer;will-change:transform`),C=(g,m)=>{let R=v.querySelector(g);return R.style.transformBox="view-box",R.style.transformOrigin=m,R},E=C(".x-arm-l","34px 60px"),q=C(".x-arm-r","66px 60px"),$=C(".x-leg-l","42px 112px"),b=C(".x-leg-r","58px 112px"),w=C(".x-head","50px 50px"),M=Y("Oh oh oh!",`position:fixed;left:0;top:0;z-index:37;pointer-events:none;padding:4px 10px;border-radius:12px;background:#fff;color:#8b3a3a;font:700 ${r?12:14}px/1.2 Inter,system-ui,sans-serif;white-space:nowrap;opacity:0;box-shadow:0 4px 12px rgba(0,0,0,.35);transition:opacity .3s`),d=0;await G(t,l,g=>(d=Math.min(i,d+26*g),s.style.height=`${d}px`,d<i));let f=i+10,a=i*S(.32,.48),z=0,k="climb",A=0,T=!1;v.addEventListener("click",()=>T=!0,{once:!0});let L=()=>{v.style.transform=`translate(0, ${f}px)`,M.style.transform=`translate(${n+(n>c-140?-o*1.4:o*.45)}px, ${f-10}px)`};await G(t,l,g=>{if(z+=g,T&&k!=="slide"&&(k="slide",M.style.opacity="0"),k==="climb"){let m=Math.sin(z*.12);f-=(.35+1.5*Math.max(0,Math.abs(m)))*g*(r?.8:1),E.style.transform=`translateY(${-m*5}px)`,q.style.transform=`translateY(${m*5}px)`,$.style.transform=`rotate(${m*10}deg)`,b.style.transform=`rotate(${-m*10}deg)`,f<=a&&(k="wave",z=0)}else if(k==="wave"){E.style.transform="",$.style.transform="",b.style.transform="";let m=z>15&&z<135;q.style.transform=m?`rotate(${55+Math.sin(z*.25)*22}deg)`:"",w.style.transform=`rotate(${Math.sin(z*.06)*6}deg)`,M.style.opacity=z>20&&z<140?"1":"0",z>165&&(k="slide",z=0)}else if(q.style.transform="",w.style.transform="",A+=.35*g,f+=A*g,f>i+20)return!1;return L(),!0}),v.remove(),M.remove(),await G(t,l,g=>(d=Math.max(0,d-30*g),s.style.height=`${d}px`,d>0)),s.remove(),v.remove(),M.remove()}var Nt=["#ffd166","#ff5d5d","#ffffff","#6ee7a1","#ff8fb1","#8ecbff","#e5c896"],Wt=["#d98e04","#d62828","#7b5ea7","#1f9d55","#d6336c","#1c7ed6","#b7862b"];async function Xt(t,l){let r=D(),o=Math.min(window.devicePixelRatio||1,2),c=window.innerWidth,i=window.innerHeight,n=document.createElement("canvas");n.className="ts-attore",n.setAttribute("aria-hidden","true"),n.width=Math.round(c*o),n.height=Math.round(i*o),n.style.cssText="position:fixed;inset:0;width:100%;height:100%;z-index:34;pointer-events:none",document.body.appendChild(n);let s=n.getContext("2d");s.setTransform(o,0,0,o,0,0);let v=.06,E=Array.from({length:r?6:9},(d,f)=>f===0?0:S(0,330)).sort((d,f)=>d-f),q=[],$=[],b=[],w=0;function M(d){let f=X(["sfera","sfera","anello","salice"]),a=t.light?Wt:Nt,z=f==="salice"?[a[0],a[6]]:[X(a),X(a)],k=Math.round((r?55:90)*(f==="anello"?.7:1));for(let A=0;A<k;A++){let T=A/k*Math.PI*2+S(-.05,.05),L=(f==="anello"?3.6:S(.8,4.2)*(f==="salice"?.85:1))*(r?.75:1),g=f==="salice"?S(110,150):S(60,95);$.push({x:d.x,y:d.y,px:d.x,py:d.y,vx:Math.cos(T)*L,vy:Math.sin(T)*L,life:g,max:g,color:z[A%2],heavy:f==="salice",twinkle:Math.random()<.3})}b.push({x:d.x,y:d.y,life:14})}await G(t,l,d=>{for(w+=d;E.length&&E[0]<=w;){E.shift();let f=S(c*.12,c*.88),a=S(Math.max(130,i*.18),i*.5);q.push({x:f,y:i+4,vx:S(-.4,.4),vy:-Math.sqrt(2*v*(i-a)),trail:[]})}s.clearRect(0,0,c,i),s.globalCompositeOperation=t.light?"source-over":"lighter";for(let f=q.length-1;f>=0;f--){let a=q[f];a.trail.push([a.x,a.y]),a.trail.length>10&&a.trail.shift(),a.x+=a.vx*d,a.y+=a.vy*d,a.vy+=v*d,s.strokeStyle="rgba(255, 220, 160, 0.7)",s.lineWidth=2,s.beginPath(),s.moveTo(a.trail[0][0],a.trail[0][1]),s.lineTo(a.x,a.y),s.stroke(),a.vy>=-.4&&(M(a),q.splice(f,1))}for(let f=b.length-1;f>=0;f--){let a=b[f];a.life-=d;let z=s.createRadialGradient(a.x,a.y,0,a.x,a.y,70);z.addColorStop(0,`rgba(255,240,210,${.3*(a.life/14)})`),z.addColorStop(1,"rgba(255,240,210,0)"),s.fillStyle=z,s.fillRect(a.x-70,a.y-70,140,140),a.life<=0&&b.splice(f,1)}for(let f=$.length-1;f>=0;f--){let a=$[f];a.px=a.x,a.py=a.y;let z=Math.pow(a.heavy?.975:.965,d);a.vx*=z,a.vy=a.vy*z+(a.heavy?.045:.03)*d,a.x+=a.vx*d,a.y+=a.vy*d,a.life-=d;let k=Math.max(0,a.life/a.max);a.twinkle&&a.life<a.max*.5&&(k*=Math.random()<.5?.2:1),s.globalAlpha=k,s.strokeStyle=a.color,s.lineWidth=2.4,s.lineCap="round",s.beginPath(),s.moveTo(a.x-(a.x-a.px)*2.5,a.y-(a.y-a.py)*2.5),s.lineTo(a.x,a.y),s.stroke(),a.life<=0&&$.splice(f,1)}return s.globalAlpha=1,s.globalCompositeOperation="source-over",!!(E.length||q.length||$.length||b.length)}),n.remove()}function Gt(){return`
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
</svg>`}async function jt(t,l){let r=D(),o=r?76:108,c=o*1.25,i=window.innerWidth,n=window.innerHeight,s=Math.random()<.5?1:-1,v=Y(Gt(),`position:fixed;left:0;top:0;width:${o}px;height:${c}px;z-index:36;pointer-events:none;will-change:transform`),C=(T,L)=>{let g=v.querySelector(T);return g.style.transformBox="view-box",g.style.transformOrigin=L,g},E=C(".x-foot-l","50px 146px"),q=C(".x-foot-r","70px 146px"),$=C(".x-arm","76px 70px"),b=C(".x-head","60px 56px"),w=s>0?-o:i,M=s>0?i+10:-o-10,d=n-c+2,f=r?2:3,a=Array.from({length:f},(T,L)=>i*(.18+.64*(L+S(.15,.85))/f)).sort((T,L)=>(T-L)*s),z=0,k=0,A=[];await G(t,l,T=>{z+=T;let L=w+o/2,g=0;if(k>0){k-=T;let m=1-k/60;if($.style.transform=`rotate(${-Math.sin(Math.min(1,m*1.6)*Math.PI)*120}deg)`,b.style.transform="rotate(-6deg)",m>.45&&!v.dataset.thrown){v.dataset.thrown="1";let R=Math.random()<.25,N=r?R?S(64,80):S(38,54):R?S(90,115):S(48,72),K={x:L+s*o*.3,y:d+c*.45};A.push(nt(t,l,{html:Pt(),size:N,from:K,spot:st(N,.25,(n-c-20)/n),duration:S(75,95),spin:s,roll:!1}))}k<=0&&($.style.transform="",b.style.transform="",delete v.dataset.thrown)}else{w+=(r?.9:1.15)*s*T;let m=Math.sin(z*.16);g=Math.abs(m)*3,E.style.transform=`translateX(${m*6}px) translateY(${Math.min(0,m)*3}px)`,q.style.transform=`translateX(${-m*6}px) translateY(${Math.min(0,-m)*3}px)`,b.style.transform=`rotate(${m*2}deg)`,a.length&&(s>0?L>=a[0]:L<=a[0])&&(a.shift(),k=60)}return v.style.transform=`translate(${w}px, ${d-g}px) scaleX(${s})`,s>0?w<M:w>M}),v.remove(),await Promise.all(A)}var ot={slitta:Rt,babbo:Bt,fuochi:Xt,befana:jt};function Vt(t,l,r=""){let o=W.filter(b=>t.includes(b)),c=W.includes(r)?o.filter(b=>W.indexOf(b)<=W.indexOf(r)):null;c&&(r="presepe");let i=c||o,n={...ot};o.length&&(n.presepe=(b,w)=>{let M=i;return i=o,rt(b,w,M)});let s=t.filter(b=>ot[b]).concat(o.length?["presepe"]:[]),v=null,C=null,E=!0;function q(){if(clearTimeout(v),!l.enabled||!s.length)return;let b=E?r?2500:S(14e3,2e4):S(3e4,5e4);v=setTimeout(()=>$(),b)}async function $(b=null,w=!1){if(!w&&(l.busy||!l.enabled||document.hidden)){clearTimeout(v),v=setTimeout(()=>$(),4e3);return}let M=b;if(!M&&E&&r&&(M=r),!M){let f=s.length>1?s.filter(a=>a!==C):s;f.includes("presepe")&&(f=f.concat(["presepe","presepe"])),M=X(f)}if(E=!1,C=M,!n[M])return q();l.busy=!0;let d=l.gen;try{await n[M](l,d)}catch{}document.querySelectorAll(".ts-attore:not(.ts-pacco)").forEach(f=>{!f.closest(".ts-pacco")&&f.parentElement===document.body&&f.remove()}),l.gen===d&&(l.busy=!1),q()}return q(),{setEnabled(b){F.style.display=b?"":"none",b?(E=!0,q()):(clearTimeout(v),document.querySelectorAll(".ts-attore").forEach(w=>{w.classList.contains("ts-pacco")||w.remove()}))},showNow:(b,w="")=>(b==="presepe"&&W.includes(w)&&(i=W.slice(0,W.indexOf(w)+1)),$(b,!0)),numbers:s,destroy(){j.splice(0).forEach(b=>b.remove()),F.remove()}}}export{Vt as startChristmasExtras};
