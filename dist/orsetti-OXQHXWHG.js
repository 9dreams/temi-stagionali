import{a as D,c as H}from"./chunk-35EUV4S3.js";var L=(t,e)=>t+Math.random()*(e-t),x=t=>new Promise(e=>setTimeout(e,t)),u="#9c6531",v="#7d4f24",M="#e8c39e";function W(){return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 130" overflow="visible" aria-hidden="true">
  <g class="b-heart" opacity="0">
    <path d="M60 20c-3-6-12-6-12 1 0 6 12 12 12 12s12-6 12-12c0-7-9-7-12-1z" fill="#e74c3c"/>
  </g>
  <g class="b-snowball" opacity="0">
    <circle cx="96" cy="70" r="7" fill="#fff"/>
    <circle cx="94" cy="68" r="2.4" fill="#e6eef5"/>
  </g>
  <ellipse cx="60" cy="128" rx="44" ry="34" fill="${u}"/>
  <ellipse cx="60" cy="130" rx="26" ry="20" fill="${M}" opacity=".55"/>
  <path d="M30 96c10 9 50 9 60 0l3 10c-14 10-52 10-66 0z" fill="#c0392b"/>
  <path d="M74 100l8 22-9 2-5-21z" fill="#c0392b"/>
  <path d="M75 108l6-2m-4 9 6-2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  <path d="M36 101h6m8 2h6m8-1h6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="33" cy="38" r="11" fill="${u}"/>
  <circle cx="33" cy="38" r="6" fill="${M}"/>
  <circle cx="87" cy="38" r="11" fill="${u}"/>
  <circle cx="87" cy="38" r="6" fill="${M}"/>
  <circle cx="60" cy="64" r="32" fill="${u}"/>
  <g class="b-hat">
    <path d="M31 46C36 22 60 8 84 12c10 2 18 10 20 22l-8 3c-2-8-6-13-12-14 4 8 6 16 6 22z" fill="#c0392b"/>
    <path d="M84 23c4 8 6 16 6 22l-8 1c0-7-1-14-4-20z" fill="#a93226"/>
    <rect x="26" y="40" width="68" height="12" rx="6" fill="#fff" transform="rotate(-6 60 46)"/>
    <circle cx="101" cy="37" r="7" fill="#fff"/>
  </g>
  <ellipse cx="41" cy="73" rx="6" ry="3.6" fill="#f3a6a6" opacity=".65"/>
  <ellipse cx="79" cy="73" rx="6" ry="3.6" fill="#f3a6a6" opacity=".65"/>
  <g class="b-eyes">
    <circle cx="48" cy="61" r="3.6" fill="#2b1a10"/>
    <circle cx="72" cy="61" r="3.6" fill="#2b1a10"/>
    <circle cx="49.3" cy="59.7" r="1.2" fill="#fff"/>
    <circle cx="73.3" cy="59.7" r="1.2" fill="#fff"/>
  </g>
  <ellipse cx="60" cy="76" rx="15" ry="11" fill="${M}"/>
  <ellipse cx="60" cy="71" rx="5.2" ry="3.8" fill="#3b2314"/>
  <path class="b-mouth" d="M60 74.5c-1 4-6 5.5-8 2.5M60 74.5c1 4 6 5.5 8 2.5" stroke="#3b2314" stroke-width="1.7" fill="none" stroke-linecap="round"/>
  <g class="b-gift" opacity="0">
    <rect x="44" y="88" width="32" height="24" rx="3" fill="#27ae60"/>
    <rect x="57" y="88" width="6" height="24" fill="#f1c40f"/>
    <rect x="44" y="96" width="32" height="6" fill="#f1c40f"/>
    <path d="M60 88c-6-9-15-5-10 0zM60 88c6-9 15-5 10 0z" fill="#f1c40f"/>
  </g>
  <ellipse cx="25" cy="110" rx="10" ry="8.5" fill="${v}"/>
  <g class="b-arm">
    <path d="M86 112c6-6 9-14 10-22" stroke="${u}" stroke-width="15" stroke-linecap="round" fill="none"/>
    <ellipse cx="97" cy="86" rx="9.5" ry="10.5" fill="${v}"/>
  </g>
</svg>`}function C(t){let e=document.createElement("div");e.className="ts-orsetto",e.style.cssText=`position:fixed;bottom:0;width:${t}px;height:${t*1.08}px;z-index:36;pointer-events:none;transform:translateY(105%)`,e.innerHTML=W();let o=e.querySelector("svg");o.style.cssText="width:100%;height:100%;display:block;pointer-events:auto;cursor:pointer;overflow:visible";let r=(n,d)=>{let w=o.querySelector(n);return w.style.transformBox="view-box",w.style.transformOrigin=d,w};return{el:e,svg:o,arm:r(".b-arm","86px 112px"),eyes:r(".b-eyes","60px 61px"),hat:r(".b-hat","60px 46px"),gift:r(".b-gift","60px 100px"),heart:r(".b-heart","60px 26px"),snowball:r(".b-snowball","96px 70px")}}function c(t,e,o){return typeof t.animate!="function"?Promise.resolve():t.animate(e,{fill:"forwards",easing:"ease-in-out",...o}).finished.catch(()=>{})}var S=(t,e="18%",o=900)=>c(t.el,[{transform:"translateY(105%)"},{transform:`translateY(${e})`}],{duration:o,easing:"cubic-bezier(.34,1.4,.64,1)"}),E=(t,e="18%",o=650)=>c(t.el,[{transform:`translateY(${e})`},{transform:"translateY(105%)"}],{duration:o,easing:"ease-in"}),b=t=>c(t.eyes,[{transform:"scaleY(1)"},{transform:"scaleY(.1)"},{transform:"scaleY(1)"}],{duration:220}),R=(t,e=3)=>c(t.arm,[{transform:"rotate(0deg)"},...Array.from({length:e},()=>[{transform:"rotate(-28deg)"},{transform:"rotate(6deg)"}]).flat(),{transform:"rotate(0deg)"}],{duration:380*e}),B={async saluto(t){await S(t),await x(250),await Promise.all([R(t,3),x(500).then(()=>b(t))]),await x(400),await b(t),await x(300),await E(t)},async regalo(t){t.gift.setAttribute("opacity","1"),await S(t,"14%"),await c(t.gift,[{transform:"translateY(0)"},{transform:"translateY(-6px)"},{transform:"translateY(0)"}],{duration:500}),t.heart.setAttribute("opacity","1"),await Promise.all([c(t.heart,[{transform:"translateY(0) scale(.4)",opacity:0},{transform:"translateY(-14px) scale(1)",opacity:1,offset:.3},{transform:"translateY(-46px) scale(1.1)",opacity:0}],{duration:1800,easing:"ease-out"}),x(700).then(()=>b(t))]),await x(300),await E(t,"14%")},async cucu(t){await S(t,"52%",1100),await c(t.el,[{transform:"translateY(52%) rotate(0deg)"},{transform:"translateY(52%) rotate(-8deg)"},{transform:"translateY(52%) rotate(8deg)"},{transform:"translateY(52%) rotate(0deg)"}],{duration:1600}),await c(t.el,[{transform:"translateY(52%)"},{transform:"translateY(105%)"}],{duration:180,easing:"ease-in"}),await x(900),await S(t,"18%",700),await R(t,2),await b(t),await E(t)},async pallaDiNeve(t){await S(t),t.snowball.setAttribute("opacity","1"),await Promise.all([c(t.arm,[{transform:"rotate(0deg)"},{transform:"rotate(18deg)"},{transform:"rotate(-40deg)"},{transform:"rotate(0deg)"}],{duration:700}),c(t.snowball,[{transform:"translate(0,0)"},{transform:"translate(-4px,-120px)",offset:.5,easing:"ease-in"},{transform:"translate(-30px,-34px)"}],{duration:1500,easing:"ease-out"})]),await Promise.all([c(t.hat,[{transform:"rotate(0)"},{transform:"rotate(-10deg) translateY(-3px)"},{transform:"rotate(4deg)"},{transform:"rotate(0)"}],{duration:500}),c(t.snowball,[{transform:"translate(-30px,-34px) scale(1)",opacity:1},{transform:"translate(-30px,-30px) scale(1.8)",opacity:0}],{duration:400}),b(t)]),await x(500),await b(t),await x(300),await E(t)}};function I(){return`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" overflow="visible" aria-hidden="true">
  <g class="s-leg-back"><ellipse cx="24" cy="60" rx="6" ry="4" fill="${v}"/></g>
  <ellipse cx="27" cy="45" rx="13" ry="14" fill="${u}"/>
  <ellipse cx="29" cy="48" rx="7" ry="8" fill="${M}" opacity=".6"/>
  <g class="s-leg-front"><ellipse cx="33" cy="60" rx="6" ry="4" fill="${v}"/></g>
  <path d="M16 35c6 4 16 4 22 0l1 5c-8 4-16 4-24 0z" fill="#c0392b"/>
  <path d="M18 38l-5 9 4 2 4-9z" fill="#c0392b"/>
  <circle cx="18" cy="13" r="5" fill="${u}"/>
  <circle cx="37" cy="12" r="5" fill="${u}"/>
  <circle cx="27" cy="22" r="13" fill="${u}"/>
  <path d="M15 14c3-10 13-14 22-9 3 2 6 6 7 10l-4 1c-1-3-3-5-5-6 1 3 2 6 2 8z" fill="#c0392b"/>
  <rect x="13" y="12" width="26" height="5" rx="2.5" fill="#fff" transform="rotate(-6 26 14)"/>
  <circle cx="44" cy="16" r="3.2" fill="#fff"/>
  <g class="s-eyes"><circle cx="30" cy="21" r="1.7" fill="#2b1a10"/><circle cx="37" cy="21" r="1.7" fill="#2b1a10"/></g>
  <ellipse cx="36" cy="27" rx="6" ry="4.5" fill="${M}"/>
  <ellipse cx="38" cy="25.5" rx="2.2" ry="1.6" fill="#3b2314"/>
  <ellipse cx="25" cy="27" rx="2.6" ry="1.6" fill="#f3a6a6" opacity=".7"/>
  <g class="s-shovel">
    <path d="M30 40L52 58" stroke="#8e5b2e" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M47 54l12 4 3 6-14 0-4-7z" fill="#95a5a6" stroke="#7f8c8d" stroke-width="1"/>
    <ellipse cx="33" cy="42" rx="4.6" ry="4" fill="${v}"/>
    <ellipse cx="42" cy="50" rx="4.4" ry="3.8" fill="${v}"/>
  </g>
</svg>`}function U(t,e){return new Promise(o=>{let r=window.innerWidth<768?46:56,n=document.createElement("div");n.className="ts-orsetto",n.style.cssText=`position:absolute;left:0;top:0;width:${r}px;height:${r}px;z-index:36;pointer-events:none;opacity:0`,n.innerHTML=I();let d=n.querySelector("svg");d.style.cssText="width:100%;height:100%;display:block;overflow:visible";let w=d.querySelector(".s-leg-back"),$=d.querySelector(".s-leg-front"),p=d.querySelector(".s-shovel"),a=d.querySelector(".s-eyes");a.style.transformBox="view-box",a.style.transformOrigin="33px 21px",document.body.appendChild(n);let s=Math.random()<.5?1:-1,m=30*(r/64),h=6,g=s>0?h:e.width-h,k=s>0?e.width-h-m:h+m,f=t.push(e,s),y="arrive",i=0,Y=0,z=0;function T(q=0,A=1){let l=e.docLeft+g-r/2,F=e.docTop-r+2-q;n.style.opacity=String(A),n.style.transform=`translate(${l}px, ${F}px) scaleX(${s})`}function O(q){let A=z?Math.min((q-z)/16.67,3):1;if(z=q,i+=A,Y=t.isVisible(e)?0:Y+A,Y>20&&y!=="leave"&&(y="leave",i=0),y==="arrive"){let l=Math.min(1,i/30);T((1-l)*26+Math.sin(l*Math.PI)*6,l),l>=1&&(y="walk",i=0)}else if(y==="walk"){g+=s*.55*A;let l=Math.sin(i*.25);$.setAttribute("transform",`translate(0 ${Math.min(0,l*2.2)})`),w.setAttribute("transform",`translate(0 ${Math.min(0,-l*2.2)})`),p.setAttribute("transform",`translate(${Math.abs(l)*.8} 0)`);let F=f.advance(g+s*m);T(Math.abs(l)*.8),(F||s>0&&g>=k||s<0&&g<=k)&&(f.finish(),y="rest",i=0)}else if(y==="rest"){$.removeAttribute("transform"),w.removeAttribute("transform");let l=i>25&&i<31;a.style.transform=l?"scaleY(.15)":"",T(i>40?Math.sin((i-40)/16*Math.PI)*8:0),i>56&&(y="leave",i=0)}else{let l=Math.min(1,i/35);if(T(l*30,1-l),l>=1){e.pile&&f.finish(!1),n.remove(),o();return}}requestAnimationFrame(O)}requestAnimationFrame(O)})}function _(t=null,e={busy:!1,enabled:!0,gen:0},o=!1){let r=!0,n=null,d=0;function w(a,s){let{w:P}=H(),m=90,h=Math.max(m,P-s-12);a.el.style.left=`${Math.round(L(m,h))}px`}async function $(a,s=!1){if(!s&&(e.busy||!r||document.hidden))return p();let P=e.gen,m=()=>{e.gen===P&&(e.busy=!1)},h=t?t.candidates(window.innerWidth,window.innerHeight):[];if(a==="spalatore"||!a&&h.length&&Math.random()<.85){if(h.length)return e.busy=!0,await U(t,h[Math.floor(Math.random()*h.length)]),m(),p();if(a==="spalatore")return p()}let g=window.innerWidth<768;if(!a&&Date.now()-d<(g?7e4:45e3))return p();d=Date.now(),e.busy=!0;let k=window.innerWidth<768?92:128,f=C(k);w(f,k),D(f.el);let y=!1;f.svg.addEventListener("click",()=>{y=!0,f.el.getAnimations().forEach(z=>z.cancel()),c(f.el,[{transform:"translateY(18%)"},{transform:"translateY(4%)"},{transform:"translateY(105%)"}],{duration:600}).then(()=>f.el.remove())},{once:!0});let i=Object.keys(B),Y=B[a]??B[i[Math.floor(Math.random()*i.length)]];try{await Y(f)}catch{}y||f.el.remove(),m(),p()}function p(a=!1){if(clearTimeout(n),!r)return;let s=a?o?2500:L(6e3,1e4):L(17e3,23e3);n=setTimeout($,s)}return p(!0),{setEnabled(a){r=a,r?p(!0):(clearTimeout(n),document.querySelectorAll(".ts-orsetto").forEach(s=>s.remove()))},showNow:a=>$(a,!0),scenes:[...Object.keys(B),"spalatore"]}}export{_ as startBears};
