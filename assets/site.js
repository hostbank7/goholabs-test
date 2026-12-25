{
const $=i=>document.getElementById(i);
const jp='NVMe 500GB + HDD 300GB×2',P={'일본 전용서버':[['Starter','600,000','CPU|8코어','메모리|32GB','저장공간|'+jp,'모델|Xeon E5-2667v4','제공|공인 IP 1개, 원격 접속, 운영체제 설치'],['Business','850,000','CPU|16코어','메모리|64GB','저장공간|'+jp,'모델|Xeon E5-2667v4 2개','제공|공인 IP 1개, 원격 접속, 24시간 모니터링'],['Enterprise','1,200,000','CPU|28코어','메모리|128GB','저장공간|'+jp,'모델|Xeon E5-2690v4 2개','제공|공인 IP 1개, 원격 접속, 실시간 모니터링']],
'일본 VPS':[['기본','150,000','CPU|2 vCPU','메모리|4GB','저장공간|SSD 100GB'],['표준','200,000','CPU|4 vCPU','메모리|8GB','저장공간|SSD 100GB'],['Professional','250,000','CPU|6 vCPU','메모리|12GB','저장공간|SSD 100GB']],
'국내 전용서버':[['Basic','99,000','CPU|4코어','메모리|16GB','저장공간|SSD 240GB×2','모델|Xeon E-2234','회선|100Mbps'],['Standard','159,000','CPU|6코어','메모리|32GB','저장공간|SSD 480GB×2','모델|Xeon E-2276G','회선|200Mbps'],['Premium','259,000','CPU|12코어','메모리|64GB','저장공간|SSD 960GB×2','모델|Xeon Silver 4214','회선|500Mbps']],
'국내 VPS':[['Basic','16,500','CPU|2 vCPU','메모리|2GB','저장공간|SSD 40GB','트래픽|월 1TB','전용 IP|1개'],['Standard','33,000','CPU|4 vCPU','메모리|4GB','저장공간|SSD 80GB','트래픽|월 2TB','전용 IP|1개'],['Premium','66,000','CPU|8 vCPU','메모리|8GB','저장공간|SSD 160GB','트래픽|월 4TB','전용 IP|2개']],
'웹호스팅':[['라이트','5,500','저장공간|SSD 1GB','트래픽|하루 5GB','이메일|10개','DB|1개','백업|하루 1회'],['스탠다드','11,000','저장공간|SSD 5GB','트래픽|하루 30GB','이메일|50개','DB|5개','백업|하루 1회'],['프리미엄','22,000','저장공간|SSD 20GB','트래픽|하루 100GB','이메일|무제한','DB|무제한','백업|실시간']]};
document.querySelectorAll('[data-plans]').forEach(box=>{const full=box.dataset.plans==='full';
box.innerHTML=`<div class="tabs" role="tablist">${Object.keys(P).map(k=>`<button role="tab" type="button">${k}</button>`).join('')}</div><div class="plans" role="tabpanel"></div><p style="margin-top:14px;color:var(--mut)">모든 요금은 부가세 별도입니다.</p>`;
const show=k=>{[...box.firstChild.children].forEach(b=>b.setAttribute('aria-selected',b.textContent===k));
box.children[1].innerHTML=P[k].map(([n,w,...s])=>`<div class="plan"><h3>${n}</h3><p class="price">${w}<small>원 / 월 (부가세 별도)</small></p><dl>${(full?s:s.slice(0,3)).map(x=>{const[a,b]=x.split('|');return`<dt>${a}</dt><dd>${b}</dd>`}).join('')}</dl><a class="btn sub" href="#contact" data-t="서버·호스팅" data-m="${k} ${n} 상담을 원합니다.">이 상품 상담하기</a></div>`).join('')};
box.firstChild.onclick=e=>{const b=e.target.closest('button');if(b)show(b.textContent)};show('일본 전용서버')});
document.querySelectorAll('.stack').forEach(t=>{const h=[...t.rows[0].cells].map(c=>c.textContent);[...t.tBodies[0].rows].forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.l=h[i]))});
if($('fit')){const fit=()=>{const on=[...document.querySelectorAll('#fit input:checked')],h=x=>on.some(i=>i.value===x);
$('fr').textContent=!on.length?'항목을 고르면 여기에 안내가 나옵니다.':h('e')?'헤이즐캐스트를 검토해 볼 만합니다. 지역 간 복제는 상용 에디션이 필요합니다.':h('a')?'헤이즐캐스트를 검토해 볼 만합니다. 실제 효과는 환경 진단과 시험 적용으로 확인하세요.':'간단한 캐시 제품으로도 충분할 수 있습니다. 비용까지 비교해 안내해 드립니다.';
$('fb').dataset.m=on.map(i=>'- '+i.parentNode.textContent.trim()).join('\n')};$('fit').onchange=fit;fit()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-t]');if(a&&$('ty')){$('ty').value=a.dataset.t;if(a.dataset.m)$('tx').value=a.dataset.m}});
const menu=o=>{$('nav').classList.toggle('on',o);$('menu').setAttribute('aria-expanded',$('nav').classList.contains('on'))};
$('menu').onclick=()=>menu();$('nav').onclick=()=>menu(false);
const f=$('f');if(f)f.onsubmit=async e=>{e.preventDefault();const m=$('msg'),b=f.querySelector('button'),say=(t,ok)=>{m.textContent=t;m.className='w'+(ok?' good':'')};
for(const [i,t] of [['co','회사명을 입력해 주세요.'],['nm','담당자 이름을 입력해 주세요.'],['em','이메일을 입력해 주세요.'],['tx','문의 내용을 입력해 주세요.']])if(!$(i).value.trim()){say(t);$(i).focus();return}
if(!$('em').checkValidity()){say('이메일 주소를 확인해 주세요.');$('em').focus();return}
if(!$('pv').checked){say('개인정보 수집·이용에 동의해 주세요.');$('pv').focus();return}
const d=new FormData(f);d.set('type',$('ty').value==='헤이즐캐스트'?'도입 문의':'기타 문의');d.set('message','[상담 분야: '+$('ty').value+']\n'+$('tx').value.trim());
b.disabled=true;say('보내는 중입니다.');
// 서버가 접수했다고 답한 경우에만 완료로 표시한다
const r={},ok=false;b.disabled=false;return say('시험용 화면이라 전송되지 않습니다. 070-8098-4012로 전화해 주세요.');
b.disabled=false;
if(ok){f.reset();say('상담 신청이 접수되었습니다. 확인한 뒤 연락드리겠습니다.',true)}
else say(r.error==='VALIDATION'?'입력한 내용을 다시 확인해 주세요.':r.error==='TOO_MANY_REQUESTS'?'잠시 후 다시 시도해 주세요.':'접수되지 않았습니다. 070-8098-4012로 전화하시거나 ghlb@goholabs.co.kr로 메일을 보내 주세요.')};
// 첫 화면 그림
if($('pic')){
const ox=365,oy=150,q=(x,y,z=0)=>[ox+(x-y)*.866,oy+(x+y)*.5-z].map(v=>+v.toFixed(1)),pg=(a,f)=>`<polygon points="${a.map(p=>p.join()).join(' ')}" fill="${f}"/>`;
const box=(x,y,w,d,h,c,z=0)=>pg([q(x,y+d,z),q(x+w,y+d,z),q(x+w,y+d,z+h),q(x,y+d,z+h)],c[1])+pg([q(x+w,y,z),q(x+w,y+d,z),q(x+w,y+d,z+h),q(x+w,y,z+h)],c[2])+pg([q(x,y,z+h),q(x+w,y,z+h),q(x+w,y+d,z+h),q(x,y+d,z+h)],c[0]);
let s=pg([q(20,20,-46),q(300,20,-46),q(300,300,-46),q(20,300,-46)],'#a5dbd6')+box(0,0,270,270,16,['#ffffff','#8fcfca','#5fb0ae'],-16);
const N=[[28,28],[186,28],[107,107],[28,186],[186,186]],c=n=>q(n[0]+28,n[1]+28);
for(const [i,j] of [[0,1],[0,3],[1,4],[3,4],[0,2],[1,2],[3,2],[4,2]])s+=`<path d="M${c(N[i])}L${c(N[j])}" stroke="#0b7f85" stroke-width="5" stroke-linecap="round"/>`;
[0,1,3,2,4].forEach(i=>{const [x,y]=N[i],m=i==2,h=m?128:92;s+=pg([q(x+56,y+4),q(x+88,y+20),q(x+88,y+66),q(x+56,y+56)],'#0b7f8530')+box(x,y,56,56,h,m?['#ffb097','#ff6a3d','#d94a20']:['#5c86b3','#2a4c74','#082a49']);
for(let k=0;k<(m?5:3);k++){const z=h-22-k*22;s+=pg([q(x+7,y+56,z),q(x+41,y+56,z),q(x+41,y+56,z+9),q(x+7,y+56,z+9)],m?'#ffd9cc':'#c9eeea')+pg([q(x+46,y+56,z),q(x+51,y+56,z),q(x+51,y+56,z+9),q(x+46,y+56,z+9)],m?'#fff':'#ff6a3d')}});
const A='M92 372 C150 400 190 372 252 322',B='M478 372 C530 420 560 424 604 420';
s=`<path d="${A}" fill="none" stroke="#082a49" stroke-width="5"/><path d="${B}" fill="none" stroke="#082a49" stroke-width="3" stroke-dasharray="3 10" stroke-linecap="round"/>`+s;
s+=`<g transform="translate(34 296)"><rect x="6" y="8" width="62" height="112" rx="11" fill="#8fcfca"/><rect width="62" height="112" rx="11" fill="#082a49"/><rect x="5" y="9" width="52" height="94" rx="5" fill="#fff"/><rect x="11" y="18" width="40" height="26" rx="3" fill="#c9eeea"/><rect x="11" y="51" width="40" height="6" rx="3" fill="#8aa3b5"/><rect x="11" y="63" width="27" height="6" rx="3" fill="#8aa3b5"/><rect x="11" y="80" width="40" height="15" rx="4" fill="#ff6a3d"/></g>`;
s+=`<g transform="translate(606 368)"><path d="M0 14v74a42 15 0 0 0 84 0V14z" fill="#2a4c74"/><path d="M56 27v74a42 15 0 0 0 28-13V14z" fill="#082a49"/><ellipse cx="42" cy="14" rx="42" ry="15" fill="#7ea3c7"/><path d="M0 40a42 15 0 0 0 84 0M0 65a42 15 0 0 0 84 0" fill="none" stroke="#c9eeea" stroke-width="3"/></g>`;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)s+=[0,.6,1.2].map(d=>`<circle r="7" fill="#ff6a3d"><animateMotion dur="1.8s" begin="-${d}s" repeatCount="indefinite" path="${A}"/></circle>`).join('')+`<circle r="6" fill="#0b7f85"><animateMotion dur="5s" repeatCount="indefinite" path="${B}"/></circle>`;
s+=`<text x="365" y="32" text-anchor="middle">헤이즐캐스트</text><text class="s" x="365" y="62" text-anchor="middle">메모리에서 바로 응답</text><text x="20" y="455">고객 요청</text><text x="712" y="508" text-anchor="end">데이터베이스는 필요할 때만</text>`;
$('pic').innerHTML=s;
}
}
