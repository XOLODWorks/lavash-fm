function playersTransitionChoice(t) {
  return new Promise(resolve => {
    const owner = !!document.querySelector('meta[name="lavash-dev-route"]');
    const dialog = document.createElement('dialog');
    dialog.id = 'playersTransition';
    dialog.setAttribute('aria-labelledby', 'playersTransitionTitle');
    dialog.setAttribute('aria-describedby', 'playersTransitionInfo');
    const make = (tag, text, name) => {
      const el = document.createElement(tag);
      if (text) el.textContent = text;
      if (name) el.className = name;
      return el;
    };
    const css = make('style', `
      #playersTransition {
        --sp:clamp(16px,5vw,24px); box-sizing:border-box; position:fixed;
        inset:0; margin:auto; width:min(400px,calc(100% - 32px));
        max-width:100%; max-height:calc(100vh - 36px);
        max-height:calc(100dvh - 36px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));
        overflow:auto; overscroll-behavior:contain; padding:0;
        border:1px solid #66536c; border-radius:18px; color:#fff3d9;
        background:#2b2435; box-shadow:0 7px 0 #120f19,0 18px 50px #0f091d80;
        font:inherit; text-align:left; overflow-wrap:anywhere;
      }
      #playersTransition::backdrop {background:rgba(13,10,20,.81)}
      #playersTransition .save-body {padding:var(--sp);display:grid;gap:12px}
      #playersTransition .save-tag {display:flex;align-items:center;gap:10px;color:#ffda73;font-size:12px;font-weight:800;line-height:1.3;letter-spacing:1.3px}
      #playersTransition svg {width:26px;height:26px;flex:none;shape-rendering:crispEdges}
      #playersTransition h2 {margin:3px 0 0;font-family:inherit;font-size:clamp(23px,6.4vw,28px);font-weight:800;line-height:1.13;letter-spacing:-.5px;text-wrap:balance;outline:none}
      #playersTransition p {margin:0;color:#e5daea;font-size:16px;line-height:1.45}
      #playersTransition .save-actions {display:grid;gap:12px;margin-top:6px}
      #playersTransition button {display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;min-width:0;min-height:50px;margin:0;border-radius:10px;padding:12px 10px;white-space:normal;overflow-wrap:anywhere;text-align:center;font-size:16px;font-weight:750;line-height:1.25;border:1px solid #766580;background:#3a3046;color:#fff0d4}
      #playersTransition .save-start {background:#ffd35b;border-color:#ffdf8b;color:#291b23;box-shadow:0 3px 0 #bb772a}
      #playersTransition button:focus-visible {outline:2px solid #a4e3ae;outline-offset:3px}
      #playersTransition button:active {transform:translateY(2px);box-shadow:none}
      #playersTransition .save-help {padding:14px;background:#221d2c;border-radius:10px}
      #playersTransition .save-help p {font-size:15px;line-height:1.42}
      #playersTransition .save-help p+p {margin-top:10px}
      #playersTransition .save-contact {display:block;margin-top:5px;font-size:15px;line-height:1.4;color:#ffda73;user-select:text;-webkit-user-select:text}
      #playersTransition .save-link {border:0;background:transparent;font-size:15px;min-height:44px;color:#ffda73}
      @media (max-height:440px){#playersTransition .save-body{gap:9px;padding:14px 16px}#playersTransition .save-tag{display:none}#playersTransition .save-actions{gap:10px;margin-top:2px}}
    `);
    const body = make('div', '', 'save-body');
    const tag = make('div', t('ЛАВАШ FM  /  ПРОГРЕСС','LAVASH FM  /  PROGRESS'), 'save-tag');
    const icon = document.createElementNS('http://www.w3.org/2000/svg','svg');
    icon.setAttribute('viewBox','0 0 16 16');
    icon.setAttribute('aria-hidden','true');
    for (const [fill,d] of [['#eda13b','M1 2H13V4H15V15H1Z'],['#ffda73','M1 1H12V3H14V14H1Z'],['#49334b','M4 1H11V6H4ZM3 9H12V14H3Z'],['#fff3d9','M8 2H10V5H8ZM4 10H11V14H4Z'],['#bea1b0','M5 11H10V12H5Z']]) {
      const path = document.createElementNS(icon.namespaceURI,'path');
      path.setAttribute('fill',fill);
      path.setAttribute('d',d);
      icon.append(path);
    }
    tag.prepend(icon);
    const title = make('h2', t('Сохранять прогресс?', 'Save your progress?'));
    title.id = 'playersTransitionTitle';
    title.tabIndex = -1;
    title.autofocus = true;
    const info = make('p', t('Новая игра начнётся с нуля. Продолжить можно на любом устройстве с тем же аккаунтом Telegram.', 'No save here yet. Start fresh to continue on another device with the same Telegram account.'));
    info.id = 'playersTransitionInfo';
    const actions = make('div', '', 'save-actions');
    const fresh = make('button', t('Начать новое сохранение','Start a new save'), 'save-start');
    const more = make('button', t('Как перенести прогресс?','How do I move an old save?'), owner ? 'save-guide' : 'save-link');
    const help = make('div', '', 'save-help');
    help.id = 'playersTransitionHelp';
    help.hidden = true;
    help.append(
      make('p',t('Старый прогресс не переносится автоматически. Если прежняя игра ещё открыта, скачай копию в разделе «Настройки → Резервная копия прогресса».','Old saves do not transfer automatically. If the old game is still open, download a copy under Settings → Progress backup.')),
      make('p',t('Для проверки и переноса напиши в XOLOD Works, даже если копии нет.','Ask XOLOD Works to check your save and help with the transfer, even if you have no backup.')),
      make('span','xolodworks@gmail.com','save-contact'));
    more.setAttribute('aria-expanded','false');
    more.setAttribute('aria-controls',help.id);
    const label = more.textContent;
    more.onclick = () => {
      help.hidden = !help.hidden;
      more.textContent = help.hidden ? label : t('Скрыть подсказку','Hide instructions');
      more.setAttribute('aria-expanded',String(!help.hidden));
      if (!help.hidden) help.scrollIntoView({block:'nearest'});
      else dialog.scrollTop = 0;
    };
    let start = false;
    function finish(choice) {
      if (!dialog.open) return;
      start = choice;
      dialog.close();
    }
    fresh.onclick = () => finish(true);
    fresh.type = more.type = 'button';
    actions.append(fresh);
    if (!owner) {
      const temp = make('button', t('Играть временно','Play temporarily'));
      temp.type = 'button';
      temp.onclick = () => finish(false);
      actions.append(temp);
    }
    actions.append(more);
    body.append(tag,title,info,actions,help);
    dialog.append(css,body);
    dialog.addEventListener('cancel',event => {event.preventDefault();finish(false)});
    dialog.addEventListener('close',()=>{dialog.remove();resolve(start)}, {once:true});
    document.body.append(dialog);
    try {dialog.showModal()} catch {dialog.remove();resolve(false)}
  });
}

(()=>{"use strict";if(window.parent!==window){try{window.LavashSaveScope=window.parent.LavashSaveScope}catch{}return}const nt=/^lf_players_([a-f0-9]{24})$/,ot=4096,Ne="lavash-fm.players.telegram.legacy-owner.v1",j=(t,r)=>Object.entries(r).every(([e,i])=>(t[e]||0)>=i),je=t=>{const r={};for(const e of t)for(const[i,a]of Object.entries(e))r[i]=Math.max(r[i]||0,a);return r},it=t=>!Object.entries(t).some(([r,e])=>r==="shift.v1"?Object.entries(e).some(([i,a])=>!["kioskVersion","guest","knifeModel","extra","signalMs"].includes(i)&&!!a):r==="arcade.wallet.v1"?!!(e.coins||e.owned||e.gameAccess):typeof e=="object"?Object.keys(e).length>0:!!e),at=t=>{const{version:r,clock:e,data:i}=JSON.parse(t);if(r!==1||!e||typeof e!="object"||Array.isArray(e)||Object.entries(e).some(([a,o])=>!/^[a-f0-9]{24}$/.test(a)||!Number.isSafeInteger(o)||o<1))throw Error("clock");return{clock:e,data:_e(i)}},_e=t=>window.LavashProgressBackup.readFile(JSON.stringify({format:"lavash-fm-progress",version:1,data:t})),st=(t,r)=>{const e=t.snapshot(r);if(Object.values(e).every(a=>a===null))return null;const i=JSON.parse(t.exportFile(e)).data;return it(i)?null:i},v=(t,r)=>JSON.stringify(t)===JSON.stringify(r);function ct(t,r,e){const i="shift.v1",a=r.data?.[i],o=t?.[i],l=e.data[i];if(!a||!o||!l||!Object.keys(r.clock).length||!j(e.clock,r.clock)||j(r.clock,e.clock))return;const u=a.signalMs??0;if(!(o.signalMs>u)||!(l.signalMs>=u))return;const c={...o,signalMs:a.signalMs};if(v({...t,[i]:c},r.data))return{data:{...e.data,[i]:{...l,signalMs:Math.max(l.signalMs,o.signalMs)}}}}const lt=(t,r,e=!1,i)=>new Promise(a=>{const o=document.createElement("dialog");o.id="backupDialog";const l=document.createElement("h2");l.id="cloudSaveTitle",l.textContent=e?t("Перенести прежний прогресс?","Bring over your previous save?"):t("Выбери сохранение","Choose your save"),o.setAttribute("aria-labelledby",l.id);const u=document.createElement("p");u.textContent=e?t("На этом устройстве есть сохранение без привязки к аккаунту. Перенеси его, если оно твоё.","This device has a save that is not linked to an account. Use it if it belongs to you."):t("Прогресс отличается. Выбери копию для проверки.","Progress differs. Choose a save to review."),o.append(l,u);let c=!1,m=!1;const n=p=>{m||(m=!0,o.close(),o.remove(),a(p))};function V(p,E){if(c||m)return;c=!0;const P=[...o.children],I=document.createElement("h2");I.id=l.id,I.textContent=t("Сделать основной?","Use this save?");const O=document.createElement("p");O.id="saveChoiceSummary",O.textContent=E.textContent,O.style.color="#ffdf94";const G=document.createElement("p");if(G.id="saveChoiceWarning",G.textContent=t("Прогресс из других копий будет заменён.","This will replace progress from other saves."),r.length===2){const w=r.find(k=>k!==p),L=k=>[k.data["shift.v1"]?.served||0,k.data["shift.v1"]?.cash||0,k.data["shift.v1"]?.chapter||0,k.data["arcade.wallet.v1"]?.coins||0],D=L(p),B=[t("Заказы","Orders"),t("Касса","Cash"),t("Главы","Chapters"),t("Коины","Tokens")],b=L(w).map((k,y)=>k>D[y]?B[y]+" −"+(k-D[y]):"").filter(Boolean);b.length&&(G.textContent+=" "+b.join(" · "))}const oe=document.createElement("button"),X=document.createElement("button");oe.type=X.type="button",oe.id="saveChoiceBack",X.id="saveChoiceConfirm",oe.textContent=t("Назад к выбору","Back to saves"),X.textContent=t("Сделать основной","Use this save"),X.style.cssText="background:#ffce65;color:#30242c;font-weight:700",X.disabled=!0;const le=setTimeout(()=>{X.disabled=!1},500),K=()=>d(!1);async function d(w){if(oe.disabled||m||!c)return;oe.disabled=X.disabled=!0,clearTimeout(le),o.removeEventListener("cancel",K),G.textContent=t("Сверяем сохранения…","Checking saves…");let L;try{L=await i()}catch{L=null}if(!L){I.textContent=L===null?t("Не удалось сверить","Could not check saves"):t("Сохранения изменились","Saves have changed"),G.textContent=t("Выбор не применён. Открой игру заново и проверь актуальные копии.","Your choice was not applied. Reopen the game to check the current saves.");const D=document.createElement("button");D.type="button",D.id="saveChoiceRetry",D.textContent=t("Перезапустить и сверить","Restart and check saves"),D.onclick=()=>{D.disabled=!0,ee()},o.replaceChildren(I,G,D),o.setAttribute("aria-describedby",G.id),D.focus();return}if(w){n(p);return}c=!1,o.removeAttribute("aria-describedby"),o.replaceChildren(...P),E.focus()}oe.onclick=K,o.addEventListener("cancel",K),X.onclick=w=>{!c||X.disabled||w.detail>1||d(!0)},o.replaceChildren(I,O,G,oe,X),o.setAttribute("aria-describedby",O.id+" "+G.id),oe.focus({preventScroll:!0}),o.scrollTop=0}function h(p,E){const P=document.createElement("button");P.type="button";const I=E?.data?.["shift.v1"]||{},O=E?.data?.["arcade.wallet.v1"]||{},G=t("Заказы "+(I.served||0)+" · главы "+(I.chapter||0)+"/5 · касса "+(I.cash||0)+" · коины "+(O.coins||0),"Orders "+(I.served||0)+" · chapters "+(I.chapter||0)+"/5 · cash "+(I.cash||0)+" · tokens "+(O.coins||0));P.textContent=E?p+" · "+G:p,P.addEventListener("click",()=>e?n(E):V(E,P)),o.append(P)}for(const[p,E]of r.entries())h(E.label||t("Из Telegram · копия "+(p+1),"From Telegram · copy "+(p+1)),E);e&&h(t("Оставить текущий прогресс","Keep current progress"),null),o.addEventListener("cancel",p=>p.preventDefault()),document.body.append(o),o.showModal()});function ve(t,r,...e){return new Promise((i,a)=>{const o=setTimeout(()=>a(Error("timeout")),2800),l=(u,c)=>{clearTimeout(o),u?a(Error("cloud")):i(c)};try{t[r](...e,l)}catch{l(!0)}})}async function Ve(t){if(!t)return[];const r=(await ve(t,"getKeys")).filter(a=>nt.test(a));if(!r.length)return[];const e=await ve(t,"getItems",r),i=r.map(a=>{const o=at(e[a]);if(!o.clock[nt.exec(a)[1]])throw Error("branch");return o});return i.filter((a,o)=>!i.some((l,u)=>o!==u&&j(l.clock,a.clock)&&!j(a.clock,l.clock)))}function Re(t,r){const e="lavash-fm.players.telegram."+t+".",i=c=>e+c,a=new Set;function o(c,m){try{m(),a.delete(c)}catch(n){throw a.add(c),C("storage"),n}u()}const l={getItem:c=>r.getItem(i(c)),setItem(c,m){r.getItem(i(c))!==String(m)&&o(c,()=>r.setItem(i(c),m))},removeItem(c){r.getItem(i(c))!==null&&o(c,()=>r.removeItem(i(c)))}};let u=()=>{};return{key:i,storage:l,failedKeys:a,onWrite(c){u=c}}}const dt=()=>{const t=new Map;return{getItem:r=>t.get(r)??null,setItem:(r,e)=>t.set(r,String(e)),removeItem:r=>t.delete(r)}},ft=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),t=>t.toString(16).padStart(2,"0")).join("");let ut=!1,q="local",We=()=>{},$=null,ne=!1;function C(t){q=window.LavashSaveScope?.failedKeys?.size?"storage":ne&&t!=="saved"?"temporary":t,We()}let W=!1,be=!1;function Ct(t){if(be)return;be=!0;const r=document.createElement("aside");r.id="pilotAccessLost",r.setAttribute("role","alert"),r.style.cssText="position:sticky;top:var(--tg-content-safe-area-inset-top,0px);z-index:6;display:flex;align-items:center;gap:8px;margin:0 auto;padding:6px 12px;max-width:980px;color:#fff2d7;background:#422d37;border-left:4px solid #ffc665;font:600 14px/1.3 system-ui";const e=document.createElement("span");e.textContent=t("Доступ к серверу теста закрыт. Сервер не сохранил заказ. Проверь копии в настройках.","Test server access closed. The server did not save your order. Check copies in Settings.");const i=document.createElement("button");i.type="button",i.setAttribute("aria-label",t("Скрыть предупреждение","Dismiss warning")),i.textContent="×",i.style.cssText="margin-left:auto;flex:none;width:44px;height:44px;min-height:44px;padding:0;background:#533d48;color:#fff2d7;border:1px solid #b4988f;border-radius:6px;font-size:22px",i.onclick=()=>r.remove(),r.append(e,i),document.querySelector("body > header").after(r),We()}let Ee="";const mt="https://lavash-fm-save.xolodworks.workers.dev/players",Et=mt.startsWith("https:"),Be=t=>JSON.stringify(t,(r,e)=>r==="signalMs"?void 0:e),x="shift.v1",Fe=[18,22,26,32],Je=[8,10,12,14],Dt="work poured pickled stamped knifeMarks contract morningActive morningQueued morningPerk costume visitWait sauce tea neon radio bench pickle stamp hatch wrap purple herb stripe sesame pin bandana foil crown moon snow tiles awning lanterns steam cat cassette".split(" "),It={guest:"ordinary",knifeModel:"classic",extra:-1,sound:!0};function xe(t,r){const e=t?.[x],i=r?.[x];return!e||!i||e.kioskVersion!==4||i.kioskVersion!==4||e.chapter===5||Dt.some(a=>e[a]||i[a])||(e.guest??"ordinary")!=="ordinary"||(i.guest??"ordinary")!=="ordinary"||(e.knifeModel??"classic")!=="classic"||(i.knifeModel??"classic")!=="classic"||(e.extra??-1)!==-1||(i.extra??-1)!==-1||!Number.isSafeInteger(e.served)||!Number.isSafeInteger(e.cash)||i.served!==e.served+1||i.cash!==e.cash+Fe[e.served%Fe.length]||(i.signalMs??0)<(e.signalMs??0)||!v({...t,[x]:null},{...r,[x]:null})?!1:[...new Set([...Object.keys(e),...Object.keys(i)])].every(a=>{if(["cash","served","signalMs"].includes(a))return!0;const o=e[a]??i[a],l=It[a]??(typeof o=="boolean"?!1:typeof o=="string"?"":0);return(e[a]??l)===(i[a]??l)})}function Ot(t,r){const e=r?.[x];if(!e||!Number.isSafeInteger(e.work)||e.work<1||!Number.isSafeInteger(e.served)||e.work>Je[e.served%Je.length])return!1;const i=e.cash+Fe[e.served%Fe.length];return xe(t,{...r,[x]:{...e,work:0,cash:i,served:e.served+1}})}function Lt(t,r,e){const i=t?.[x],a=r?.[x];return i&&a&&xe(e,r)&&i.served===a.served-1&&i.work===Je[i.served%Je.length]&&v({...t,[x]:{...i,work:0,cash:a.cash,served:a.served,signalMs:a.signalMs}},r)}function qe(t){if(!t?.[x])return t;const r={...t[x]};for(const[e,i]of Object.entries({sound:!0,soundChosen:!1,arcadeSkin:0}))r[e]===i&&delete r[e];return{...t,[x]:r}}function Ke(t,r){return!!(t?.[x]&&r?.[x]&&(t[x].signalMs??0)>=(r[x].signalMs??0)&&Be(qe(t))===Be(qe(r)))}function gt(t,r){if(!j(r,t))return null;const e=Object.keys(r).filter(a=>r[a]!==t[a]),i=e[0];return e.length===1&&r[i]===(t[i]||0)+1?i:null}function pe(t,r){return!!(t&&r&&v(t.data,r.data)&&j(t.clock,r.clock)&&j(r.clock,t.clock))}function Xe(t,r){const{base:e,local:i,sent:a}=t;if(!e?.remote||!i||!r.remote||r.deleted||r.generation!==e.generation||!xe(e.remote.data,i.data))return null;const o=gt(e.remote.clock,i.clock);if(!o)return null;if(a&&r.revision===a.revision+1&&pe(r.remote,a.save))return{confirmed:!0};if((r.remote.clock[o]||0)>=i.clock[o])return null;if(r.revision===e.revision&&pe(r.remote,e.remote))return{revision:e.revision,save:{version:1,...i}};const l=gt(e.remote.clock,r.remote.clock);if(r.revision!==e.revision+1||!l||l===o||!xe(e.remote.data,r.remote.data))return null;const u=i.data[x],c=r.remote.data[x],m=c.cash+(u.cash-e.remote.data[x].cash);if(m>1e12||c.served>=1e12)return null;const n={...r.remote.data,[x]:{...c,cash:m,served:c.served+1,signalMs:Math.max(u.signalMs??0,c.signalMs??0)}};return{revision:r.revision,save:{version:1,clock:je([r.remote.clock,i.clock]),data:_e(n)}}}const Mt={...Object.fromEntries("cash served work contractsCompleted contractWork morningServed stamps knife press sauce motor tea neon radio bench wrap purple herb stripe sesame pin bandana foil crown hatch pickle stamp moon snow tiles awning lanterns steam cat cassette classic cleaver breadknife crescent toaster thermos board chapter hiddenLooks decorOff patterns moonPhase snowPower station visitWait knifeMarks".split(" ").map(t=>[t,0])),...Object.fromEntries("poured pickled stamped morningUnlocked morningActive morningQueued morningPerk chefPass".split(" ").map(t=>[t,!1])),guest:"ordinary",knifeModel:"classic",contract:"",costume:"",extra:-1};function De(t,r){if(!t||!r)return t===r;const e=t[x],i=r[x];if(!e||!i)return v(t,r);if(e.work||e.poured||e.pickled||e.stamped||e.knifeMarks||e.extra>=0||(e.signalMs??0)<(i.signalMs??0)||!v({...t,[x]:null},{...r,[x]:null}))return!1;const a={...Mt,escapePass:(i.chapter??0)>0,autoOn:!!i.hatch,radioOn:!!i.radio};return[...new Set([...Object.keys(i),...Object.keys(e)])].every(o=>o==="signalMs"||(Object.hasOwn(i,o)?e[o]===i[o]:Object.hasOwn(a,o)&&e[o]===a[o]))}const $e=(t,r)=>r?pe(t,r):t.data===null&&!Object.keys(t.clock).length;function ht(t,r){const e=t?.[x]?.signalMs??0,i=r[x];return i&&e>(i.signalMs??0)?_e({...r,[x]:{...i,signalMs:e}}):r}function At(t,r,e,i){return!!(r?.data?.[x]&&e?.data?.[x]&&Object.keys(r.clock||{}).length&&pe(e,i)&&j(e.clock,r.clock)&&!j(r.clock,e.clock)&&De(t,r.data)&&De(e.data,e.data))}function Pt(t,r,e){const i=t.initData,a=()=>t===window.Telegram?.WebApp&&t.initData===i&&t.initDataUnsafe?.user?.id===r;let o,l,u,c=0,m,n=!1,V=!1,h=0,p=!1,E=!1,P=null;async function I(d,w={},L=!1){if(!a())throw Error("session");const D=new AbortController,B=setTimeout(()=>D.abort(),3500);try{const b=await fetch(mt+d,{method:"POST",credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer",headers:{"Content-Type":"application/json"},signal:D.signal,body:JSON.stringify({initData:i,account:r,protocol:2,generation:h,...w})});if(b.status===503&&d==="/v1/read"){const N=await b.json();if(L&&["review","pending"].includes(N.error))throw Error("liveReview");if(N.error==="review"){P="review";return}if(N.error==="pending"){if(P="review",!a()||!["delete","restart"].includes(N.action)||!Number.isSafeInteger(N.revision)||N.revision<0||!Number.isSafeInteger(N.generation)||N.generation<0||N.generation>N.revision||N.action==="restart"&&!N.generation)return;o=N.revision,h=N.generation,P=N.action,p=P==="restart";return}}if(W&&b.status===401&&(L||d==="/v1/write")&&(await b.json().catch(()=>null))?.error==="telegram")throw Error("telegram");if(b.status===403&&d==="/v1/write"&&(await b.json())?.error==="access"&&a())throw O(Error("access")),Ct(e),Error("access");if(L&&b.status===403&&(await b.json().catch(()=>null))?.error==="access")throw Error("liveAccess");if(b.status===409){const N=Error("revision");throw W&&d==="/v1/write"&&(N.partialConflict=(await b.json().catch(()=>null))?.error==="conflict"),N}if(b.status!==200)throw Error("network");const k=await b.json(),y=k.generation??0;if(!a()||!Number.isSafeInteger(k.revision)||k.revision<0||!Number.isSafeInteger(y)||y<0||y>k.revision||(y?typeof k.deleted!="boolean"||k.deleted&&k.save!==null:k.revision===0!=(k.save===null)))throw Error("invalid");if(w.confirm&&(k.revision!==w.revision+1||k.save!==null||(w.confirm==="delete"?y!==k.revision||!k.deleted:y!==h||k.deleted)))throw Error("unverified");const F=JSON.stringify(k.save);if(F.length>ot)throw Error("invalid");const ie=k.save===null?null:at(F);if(ie&&(it(ie.data)||!Object.keys(ie.clock).length))throw Error("invalid");if(w.save&&(y!==h||k.revision!==w.revision+1||!ie||!v(ie.data,w.save.data)||!j(ie.clock,w.save.clock)||!j(w.save.clock,ie.clock)))throw Error("unverified");if(L)return{revision:k.revision,generation:y,deleted:!!k.deleted,remote:ie};o=k.revision,h=y,p=!!k.deleted,l=ie}finally{clearTimeout(B)}}function O(d){V=d.partialConflict===!0,u=d.message==="revision"?"serverConflict":d.message==="telegram"?"serverSession":"serverFailed",clearTimeout(m)}const G=I("/v1/read").catch(O);async function oe(){if(u||E||!a())throw Error("session");const d={revision:o,generation:h,remote:l};return await I("/v1/read"),!P&&!p&&a()&&v(d,{revision:o,generation:h,remote:l})}function X(d){if(!l)return d;const w={...l,label:e("С сервера","From server")},L=(B,b)=>j(B.clock,b.clock)&&!j(b.clock,B.clock);if(d.some(B=>L(B,w)||j(B.clock,w.clock)&&v(B.data,w.data)))return d;const D=d.filter(B=>!L(w,B));return n=D.length>0,[...D,w]}async function le(d,w,L,D){if(clearTimeout(m),p||E)return"serverFailed";if(u)return u;if(!d.data||!v(d.data,w)||!Object.keys(d.clock).length)return"local";if(!n&&l&&v(l.data,w))return"synced";if(!n&&l&&Be(l.data)===Be(w))return"timerOnly";if(l&&!j(d.clock,l.clock))return"serverConflict";const B=c-Date.now();if(B>0)return m=setTimeout(L,B),"serverWaiting";c=Date.now()+1e4;try{return D?await D():await I("/v1/write",{revision:o,save:{version:1,clock:d.clock,data:w}}),n=!1,"synced"}catch(b){return O(b),u}}async function K(d,w=!1){if(u||E||!a()||p!==(d==="restart"))throw Error("session");E=!0,clearTimeout(m);try{await I("/v1/"+d,{revision:o,confirm:d}),E=p&&!w,P=null}catch(L){throw O(L),L}}return{ready:G,merge:X,sync:le,change:K,active:a,unchanged:oe,readLatest:()=>I("/v1/read",{},!0),writeLatest:(d,w)=>I("/v1/write",{revision:d,save:w},!0),blockLive:d=>O(Error(d)),useLatest(d,w=!1){w&&V&&u==="serverConflict"&&(V=!1,u=void 0),o=d.revision,l=d.remote},canFinishPartial:()=>V&&u==="serverConflict",resumePartial(){if(!V||u!=="serverConflict"||!a()||E||P||p)throw Error("revision");V=!1,u=void 0,c=Math.max(c,Date.now()+1e4)},get revision(){return o},get pending(){return P},get generation(){return h},get deleted(){return p},get stopping(){return E},get remote(){return l},get blocked(){return u}}}let Ge;function He(t,r,e=!1){return new Promise(i=>{const a=document.createElement("dialog");a.id="backupDialog";const o=document.createElement("h2"),l=document.createElement("p");o.textContent=r?t("Прогресс удалён","Progress deleted"):t("Удалить прогресс?","Delete progress?"),l.textContent=r?t("Начать с нуля или играть без сохранения? Старые копии не загрузятся.","Start fresh or play without saving? Old saves will not load."):t("Удалятся заказы, рекорды и заработанные коины. Купленные коины и оплаченные костюмы останутся на этом аккаунте Telegram. Возврата Stars не будет. Останется отметка удаления. Файлы и офлайн-копии очисти отдельно.","Orders, records and earned tokens will be lost. Purchased tokens and paid outfits stay with this Telegram account. No Stars will be refunded. A deletion marker remains. Clear files and offline copies separately."),e&&(o.textContent=r?t("Завершить новый старт?","Finish starting over?"):t("Завершить удаление?","Finish deleting progress?"),l.textContent=r?t("Связь прервалась. Подтверди новую игру или играй без сохранения.","Connection lost. Confirm a fresh start or play without saving."):t("Удаление прервалось. Подтверди удаление заказов, заработанных коинов и рекордов или играй без сохранения. Покупки за Stars сохранятся.","Deletion was interrupted. Confirm removal of orders, earned tokens and records or play without saving. Stars purchases are kept.")),a.append(o,l);const u=c=>{a.close(),a.remove(),i(c)};for(const c of[!1,!0]){const m=document.createElement("button");m.type="button",m.id=c?"resetConfirm":"resetCancel",m.style.cssText="display:block;width:100%;min-height:44px;margin-top:12px",m.textContent=c?r?t("Начать заново","Start fresh"):t("Удалить прогресс","Delete progress"):r?t("Играть без сохранения","Play without saving"):t("Отмена","Cancel"),e&&!c&&(m.textContent=t("Играть без сохранения","Play without saving")),m.onclick=()=>u(c),a.append(m)}a.oncancel=c=>{c.preventDefault(),u(!1)},document.body.append(a),a.showModal()})}async function vt(t,r,e,i){const a=t.generation,o=Re(r,e).key(""),l=h=>{const p=/^g(\d+)_/.exec(h);return!p||Number(p[1])<a};if(!t.active())throw Error("session");e.setItem(o+"reset",String(a));for(const h of Object.keys(e))h.startsWith(o)&&h!==o+"reset"&&h!==o+"delete-pending"&&l(h.slice(o.length))&&e.removeItem(h);if(!i)return;const u="lf_players_",c="g"+a+"_",m=h=>h.startsWith(u)&&/^(?:g\d+_)?[a-f0-9]{24}$/.test(h.slice(u.length))&&l(h.slice(u.length)),n=(await ve(i,"getKeys")).filter(m);if(n.length){if(!t.active())throw Error("session");if(await ve(i,"removeItems",n),(await ve(i,"getKeys")).some(m))throw Error("cleanup")}const V=h=>u+c+h.slice(u.length);return{getKeys:h=>i.getKeys((p,E)=>h(p,E?.filter(P=>P.startsWith(u+c)).map(P=>u+P.slice((u+c).length)))),getItems:(h,p)=>i.getItems(h.map(V),(E,P)=>p(E,Object.fromEntries(h.map(I=>[I,P?.[V(I)]])))),getItem:(h,p)=>i.getItem(V(h),p),setItem:(h,p,E)=>i.setItem(V(h),p,E)}}function Nt(t,r,e){if(!window.LavashTelegramReady)return;const i={timerOnly:W?e("Прогресс сохранён на сервере. Таймер обновится при следующем действии.","Progress saved on the server. Timer updates with your next action."):e("Сохранено в Telegram · таймер обновится на сервере при следующем действии","Saved in Telegram · server timer updates with your next action"),synced:W?e("Прогресс сохранён на сервере","Progress saved on the server"):e("Прогресс сохранён в Telegram и на сервере","Progress saved in Telegram and on the server"),serverWaiting:W?e("Ожидается сверка с сервером","Server sync pending"):e("Сохранено в Telegram · сервер ожидает синхронизации","Saved in Telegram · server sync pending"),serverFailed:W?e("Сервер не подтвердил запись","Saved on this device, server sync unconfirmed"):e("Сохранено в Telegram · сервер не подтвердил запись","Saved in Telegram · server sync unconfirmed"),serverRefreshSession:e("Не удалось сверить прогресс. Закрой и снова открой игру в Telegram.","Could not check progress. Close and reopen the game in Telegram."),serverRefreshDenied:e("Доступ к серверу теста закрыт. Сверка остановлена.","Test server access closed. Save checks stopped."),serverSession:e("Прогресс сохранён только на устройстве. Закрой и снова открой игру в Telegram для сверки.","Progress is saved on this device only. Close and reopen the game in Telegram to sync."),serverConflict:W?e("На сервере другая версия","Server version differs"):e("Сохранено в Telegram · на сервере другая версия","Saved in Telegram · server version differs"),serverOnly:e("Доступна серверная копия. Запись в Telegram недоступна.","Server copy available. Telegram sync unavailable."),unavailable:e("Сервер недоступен. Проверь подключение.","Server unavailable. Check your connection."),storage:e("Запись на устройстве не удалась. Освободи место и повтори действие.","Device save failed. Free up space and repeat the action."),saved:e("Сохранено в Telegram","Saved in Telegram"),local:e("Только на устройстве","On this device only"),failed:e("Не удалось сохранить в Telegram","Could not save to Telegram"),temporary:ut?e("Удаление не подтверждено. Играешь без сохранения. Открой игру с сетью и разреши сверку.","Deletion unconfirmed. Playing without saving. Reopen online and allow the save check."):e("Временная сессия. Скачай копию до выхода.","Temporary session. Download a backup before leaving."),conflict:e("Есть другая копия в Telegram","Another save exists in Telegram")},a=W?document.getElementById("saved"):null,o=a?document.createElement("span"):null,l=o&&document.querySelector("main .headline");o&&(o.id="pilotSaveStatus",o.setAttribute("role","status"),a.style.display="none",a.after(o));const u=document.createElement("p");u.id="cloudStatus",u.setAttribute("role","status");const c=document.createElement("button");if(c.type="button",c.id="cloudRetry",c.onclick=()=>{c.disabled=!0,$?.()},t.insertBefore(u,r),t.insertBefore(c,r),Ge){const m=document.createElement("button");m.type="button",m.id="cloudDelete",m.textContent=e("Удалить прогресс","Delete progress"),m.style.cssText="min-height:44px;margin:8px 0",m.onclick=async()=>{if(m.disabled=!0,await He(e,!1)&&!be)try{window.LavashTelegramSave.forgetEntry?.();await Ge(),ee()}catch(n){if(n.message==="marker"){m.disabled=!1,u.textContent=e("Не удалось сохранить отметку на устройстве. Удаление не отправлено.","Could not save the marker on this device. Deletion was not sent.");return}u.textContent=e("Удаление не подтверждено. Перезапусти игру для сверки.","Deletion not confirmed. Restart to check.")}else m.disabled=be},r.after(m)}if(window.LavashTelegramSave.requestSync){
      const sync=document.createElement("button");
      sync.id="deviceSync";sync.type="button";
      sync.textContent=e("Сохранить в облаке","Enable cloud saves");
      sync.style.cssText="width:100%;min-height:46px;margin:6px 0 12px;grid-column:1/-1";
      sync.onclick=()=>window.LavashTelegramSave.requestSync();
      t.insertBefore(sync,r);
    }
    We=()=>{if(u.textContent=i[q],c.hidden=!$||q==="saved"||q==="storage",o){const m=W&&q==="serverConflict",n=(m||["serverSession","serverRefreshSession","serverRefreshDenied"].includes(q))&&l;m&&(a.textContent=e("На устройстве. Сервер не подтвердил сверку.","On this device. The server has not confirmed sync.")),n&&o.parentNode!==l.parentNode&&l.before(o),!n&&o.parentNode!==a.parentNode&&a.after(o),o.style.cssText=n?"display:block;margin:8px 0;padding:10px 12px;border-left:3px solid #ffce65;background:#42384a;color:#fff2d7;font-size:14px;line-height:1.4":"",o.textContent!==i[q]&&(o.textContent=i[q])}if(["serverSession","serverRefreshSession","serverRefreshDenied"].includes(q)){c.hidden=!0;const m=document.getElementById("cloudDelete");m&&(m.disabled=!0)}if(W&&q==="failed"&&(u.textContent=e("Не удалось сверить прогресс.","Could not sync progress.")),be){const m=W?e("Новая копия в Telegram не отправлена.","No new copy was sent to Telegram."):q==="serverFailed"||q==="saved"?e("Заказ сохранён на устройстве и в Telegram.","Order saved on this device and in Telegram."):i[q];u.textContent=e("Доступ к серверу теста закрыт. Сервер не сохранил заказ. ","Test server access closed. The server did not save your order. ")+m,c.hidden=!0,c.disabled=!0;const n=document.getElementById("cloudDelete");n&&(n.disabled=!0,n.hidden=!0,n.style.display="none",n.onclick=null);return}q==="temporary"&&Ee&&(u.textContent=Ee),(q==="synced"||q==="serverWaiting"||q==="timerOnly")&&(c.hidden=!0),c.disabled=!1,c.textContent=$===ee?e("Перезапустить и сверить","Restart and check saves"):e("Синхронизировать","Sync now")},We()}const ee=()=>location.reload();function jt(t,r){return new Promise(e=>{const i=document.createElement("dialog");i.id="pilotSdkWait",i.setAttribute("aria-labelledby","pilotSdkWaitTitle"),i.style.cssText="box-sizing:border-box;width:min(440px,calc(100% - 24px));max-height:calc(100dvh - 24px);overflow:auto;margin:auto;padding:16px;border:1px solid #907887;border-radius:12px;color:#fff2d7;background:#302838;";const a=document.createElement("h2");a.id="pilotSdkWaitTitle",a.textContent=r("Telegram ещё открывает игру","Telegram is still opening the game");const o=document.createElement("p");o.textContent=r("Можно подождать или начать временную игру.","You can wait or play a temporary game.");const l=document.createElement("button");l.type="button",l.id="pilotSdkTemporary",l.textContent=r("Играть временно","Play temporarily"),l.autofocus=!0,l.style.cssText="min-height:44px;padding:6px 12px;";let u=!1;const c=m=>{u||(u=!0,i.open&&i.close(),i.remove(),e(m))};l.onclick=()=>c(null),i.oncancel=m=>{m.preventDefault(),c(null)},i.append(a,o,l),document.body.append(i);try{i.showModal()}catch{c(null);return}t.then(c,()=>c(null))})}async function Rt(t,r){if(!t&&window.LavashTelegramLateReady&&typeof m=="function"){const s=await jt(window.LavashTelegramLateReady,r);s&&s.app===window.Telegram?.WebApp&&s.raw===s.app.initData&&s.id===s.app.initDataUnsafe?.user?.id&&(t=s.app)}const e=window.LavashProgressBackup,i=t?.initData&&t?.initDataUnsafe?.user?.id,a=()=>{ne=!0,C("temporary");const s=Re("temporary",dt());typeof m=="function"&&(s.backupImport={allowed:!1}),window.LavashSaveScope=s};if(W=typeof m=="function",!e||!Number.isSafeInteger(i)||i<1){a();return}let o;try{o=window.localStorage,o.getItem(Ne)}catch{o=dt(),ne=!0,C("temporary")}let l=Re(i,o);const u=t.initData;let c=null;async function m(s,f,g){const M=s.initData;if(new URLSearchParams(M).has("start_param"))return!1;// Called after launch and route validation. No Telegram credentials are stored.
const live = () => s===window.Telegram?.WebApp && s.initData===M && s.initDataUnsafe?.user?.id===f;
const scope = window.LavashTelegramSave;
const prefix = l.key('');
const key = () => {
  const gen=Number(o.getItem(prefix+'reset')||0);
  return prefix+(gen>0?'g'+gen+'_':'')+'entryChoice.1a96111348b28231';
};
const current = () => {
  try { return o.getItem(key()); } catch { return null; }
};
scope.forgetEntry = () => {
  if (!live()) return false;
  try { o.removeItem(key()); return o.getItem(key())===null; } catch { return false; }
};
scope.hasEntryChoice = () => live() && ['save','both'].includes(current());
const wallet = () => {
  scope.walletForLaunch=(app,id)=>app===s && id===f && live();
};
delete scope.walletForLaunch;
const closedTest=false;
const prior=current();
if (live() && (prior==='save'||prior==='both') && !o.getItem(l.key('delete-pending'))) {
  if(prior==='both') wallet();
  return true;
}
function permit(withWallet,remember){
  if(withWallet) wallet();
  if(remember) scope.rememberAfterCheck=()=>{
    if(!live()) return;
    try { o.setItem(key(),withWallet?'both':'save'); }catch{}
  };
}
function ask(purchases=false){
  return new Promise(done=>{
  const el=(parent,tag,id,copy)=>{
    const node=document.createElement(tag);
    if(id) node.id=id;
    if(copy) node.textContent=copy;
    parent.append(node);
    return node;
  };
  const mixer=!purchases&&!closedTest&&document.querySelector('#mixDialog[open]');
  const dialog=document.createElement(mixer?'section':'dialog');
  dialog.id='pilotDraft';
  dialog.setAttribute('aria-labelledby','pilotTitle');
  dialog.setAttribute('aria-describedby','pilotInfo');
  el(dialog,'style','',"#pilotDraft {\n  box-sizing:border-box;width:min(400px,calc(100vw - 28px));max-width:100vw;\n  height:fit-content;min-height:0;max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);\n  margin:auto;padding:16px 20px 20px;overflow:hidden;border-radius:14px;\n  background:#2b2435;color:#fff2d7;border:1px solid #a7723c;\n  box-shadow:0 4px #553424,0 14px 36px #0c091870;font:400 15px/1.42 system-ui,sans-serif;\n}\n#pilotDraft[open]{display:flex;flex-direction:column;gap:10px}\n#pilotDraft::backdrop{background:#100d17cf}\n#pilotDraft header,#pilotDraft h2,#pilotDraft article,#pilotDraft label,#pilotDraft span,#pilotDraft b,#pilotDraft small,#pilotDraft p {\n  position:static;margin:0;padding:0;background:transparent;border:0;box-shadow:none;color:inherit;\n  text-align:left;min-width:0;min-height:0;max-width:none;height:auto;letter-spacing:normal;\n}\n#pilotDraft header{display:flex;align-items:center;justify-content:space-between;flex:none;gap:4px}\n#pilotDraft h2{font:800 clamp(19px,5.6vw,23px)/1.12 system-ui;outline:none}\n#pilotDraft button{min-width:44px;min-height:44px;flex:none;margin:0;padding:0;border:0;background:none;box-shadow:none;color:inherit;cursor:pointer}\n#pilotDraft #pilotClose{font:600 25px/1 system-ui;margin-right:-10px;color:#dacde1}\n#pilotDraft article{display:block;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin}\n#pilotDraft #pilotInfo{font:400 14px/1.46 system-ui;color:#e7deec;margin:0 0 12px}\n#pilotDraft label{display:flex;align-items:center;gap:11px;cursor:pointer;min-height:46px;border-top:1px solid #4d4059;padding:9px 0;box-sizing:border-box}\n#pilotDraft input{appearance:auto;position:static;display:block;width:20px;height:20px;flex:none;margin:0;accent-color:#ffce5d;cursor:pointer}\n#pilotDraft b{display:block;font:650 14px/1.32 system-ui}\n#pilotDraft small{display:block;color:#d0c4d7;margin-top:3px;font:400 12px/1.36 system-ui}\n#pilotDraft .privacy-entry{display:block;width:100%;font:550 13px/1.3 system-ui;text-decoration:underline;text-underline-offset:3px;color:#eed7ae}\n#pilotDraft #pilotAllow{font:800 17px/1.2 system-ui;border-radius:8px;background:#ffd05d;color:#302030;min-height:50px;box-shadow:0 3px #c77a38}\n#pilotDraft #pilotAllow:active{transform:translateY(2px);box-shadow:0 1px #c77a38}\n#pilotDraft button:focus-visible,#pilotDraft input:focus-visible{outline:2px solid #96efc2;outline-offset:-2px}\n#mixPrivacy header,#mixPrivacy h2,#mixPrivacy h3,#backupDialog h2,dialog.stars-confirm h2,dialog.stars-confirm h3{background:transparent;box-shadow:none}\n@media(max-width:360px),(max-height:460px){#pilotDraft{padding:10px 14px 14px;gap:5px}#pilotDraft #pilotInfo{font-size:13px;margin-bottom:8px}}\n@media(max-height:380px) and (min-width:500px){#pilotDraft[open]{width:min(580px,96vw);display:grid;grid-template-columns:minmax(0,1fr) 128px;grid-template-rows:auto minmax(0,1fr)}#pilotDraft header{grid-column:1/-1}#pilotDraft article{max-height:calc(100dvh - 112px)}#pilotDraft #pilotAllow{align-self:end}}\n#mixDialog.is-syncing>:not(#pilotDraft){display:none!important}\n#mixDialog.is-syncing{padding:0;width:min(400px,calc(100vw - 28px));background:#2b2435}\n#mixDialog.is-syncing #pilotDraft{grid-column:1/-1;width:100%;max-height:none;border:none;box-shadow:none;overflow:visible}\n#mixDialog.is-syncing #pilotDraft header{background:transparent}\n#mixDialog.is-syncing #pilotDraft article{max-height:none;overflow:visible}\n#mixDialog.is-syncing #pilotDraft #pilotClose{width:44px}\n#mixDialog.is-syncing #pilotDraft input{appearance:auto;width:20px;height:20px}\n");
  const head=el(dialog,'header');
  const title=el(head,'h2','pilotTitle',closedTest?g('Закрытая проверка','Closed test'):purchases?g('Мои покупки','My purchases'):g('Сохранять в облаке?','Save to the cloud?'));
  title.tabIndex=-1;
  const exit=el(head,'button','pilotClose','×');
  exit.type='button';
  exit.setAttribute('aria-label',g('Закрыть без синхронизации','Close without syncing'));
  const body=el(dialog,'article','pilotReading');
  const info=el(body,'p','pilotInfo',purchases?g('XOLOD Works проверит вход в Telegram и по твоему ID загрузит прогресс, купленные коины и костюмы. Это бесплатно. Игра перезагрузится.','XOLOD Works will verify your Telegram login and use your ID to load progress, purchased tokens and outfits. This is free. The game will reload.'):closedTest?g('Нажимая «Играть», ты разрешаешь XOLOD Works проверить вход в Telegram и сохранять прогресс по твоему ID.','By choosing Play, you allow XOLOD Works to verify your Telegram login and save progress using your ID.'):g('Для игры на разных устройствах XOLOD Works проверит вход в Telegram и сохранит прогресс по твоему ID. После подключения игра перезагрузится.','To play across devices, XOLOD Works will verify your Telegram login and sync progress using your ID. The game will reload.'));
  function option(id,label,detail){
    const line=el(body,'label');
    const input=el(line,'input',id);
    input.type='checkbox';input.checked=false;input.autocomplete='off';
    const text=el(line,'span');
    el(text,'b','',label);
    if(detail) el(text,'small','',detail);
    return input;
  }
  const check=purchases?null:option('pilotWallet',g('Показать купленные коины и костюмы','Show purchased tokens and outfits'),g('Проверка бесплатна. Для оплаты Telegram спросит отдельно.','This check is free. Telegram asks separately before you pay.'));
  const remember=option('pilotRemember',g('Запомнить на этом устройстве','Remember on this device'));
  remember.checked=true;
  const policy=window.LavashMix?.privacyButton?.(g,'save',mixer||dialog);
  if(!policy){done(false);return;}
  body.append(policy);
  const play=el(dialog,'button','pilotAllow',closedTest?g('Играть','Play'):purchases?g('Показать покупки','Show purchases'):g('Подключить','Connect'));
  play.type='button';
  function finish(yes){
    if(yes&&live()){
      if(closedTest) permit(check.checked,remember.checked);
      else {
        try{
          const intent=JSON.stringify({at:Date.now(),both:purchases||check.checked,remember:remember.checked});
          sessionStorage.setItem(key()+'.request',intent);
        }catch{
          info.textContent=g('Не удалось подключиться. Проверь доступ к хранилищу устройства.','Unable to connect. Check device storage permissions.');
          return;
        }
      }
    }
    if(mixer){
      mixer.classList.remove('is-syncing');
      mixer.removeEventListener('cancel',back);
      mixer.removeEventListener('close',dismiss);
    }else if(dialog.open)dialog.close();
    dialog.remove();
    if(mixer?.open&&!yes)document.getElementById('deviceSync')?.focus();
    done(yes&&live());
  }
  exit.onclick=()=>finish(false);
  const dismiss=()=>finish(false);
  const back=event=>{event.preventDefault();dismiss();};
  dialog.oncancel=back;
  play.onclick=()=>finish(true);
  if(mixer){
    exit.setAttribute('aria-label',g('Назад в настройки','Back to settings'));
    mixer.classList.add('is-syncing');
    mixer.addEventListener('cancel',back);
    mixer.addEventListener('close',dismiss);
    dialog.setAttribute('open','');
    mixer.append(dialog);
    mixer.scrollTop=0;
    title.focus({preventScroll:true});
    return;
  }
  document.body.append(dialog);
  try { dialog.showModal();title.focus({preventScroll:true}); }catch{dialog.remove();done(false);}
  });
}
if(closedTest) return await ask() && live();
if(!live())return false;
const gen=Number(o.getItem(prefix+'reset')||0);
if(!Number.isSafeInteger(gen)||gen<0)return false;
const device=Re(f+'.g'+gen+'_device',o);
device.backupImport={allowed:false};
scope.deviceProfile=device;
scope.deviceGeneration=gen;
scope.useDevice=()=>{
  delete scope.walletForLaunch;
  delete scope.rememberAfterCheck;
  delete scope.starsScope;
  if(!live()||ne||!e.recover(device.storage,true)){a();return;}
  window.LavashSaveScope=device;
  device.onWrite(()=>C('local'));
  C('local');
  scope.requestSync=async(purchases=false)=>{
    if(!live()||document.getElementById('pilotDraft'))return;
    if(await ask(purchases)&&live())location.reload();
  };
};
try{
  const name=key()+'.request';
  const intent=JSON.parse(sessionStorage.getItem(name)||'null');
  sessionStorage.removeItem(name);
  const age=Date.now()-intent?.at;
  if(intent&&age>=0&&age<30000&&typeof intent.both==='boolean'&&typeof intent.remember==='boolean'){
    permit(intent.both,intent.remember);
    return true;
  }
}catch{}
return false;
}const n=Et&&await m(t,i,r).catch(()=>!1)?Pt(t,i,r):null;n&&await n.ready;
    const pendingChoice=window.LavashTelegramSave.rememberAfterCheck;
    delete window.LavashTelegramSave.rememberAfterCheck;
    const rememberAllowed=n?.active()&&!n.blocked&&!n.deleted&&!ne;
    const V=l.key("reset"),h=l.key("delete-pending"),p=()=>{ut=!0,a()},E=()=>{Ee=r("Состояние прогресса изменилось или недоступно. Перезапусти игру и разреши сверку.","Save status changed or is unavailable. Reopen the game and allow the save check."),$=ee,a()};async function P(){try{return await n.unchanged()}catch{return!1}}let I,O=null;try{if(ne)return p();I=Number(o.getItem(V)||0);const s=o.getItem(h);if(s!==null&&(O=JSON.parse(s),!O||!Number.isSafeInteger(O.revision)||!Number.isSafeInteger(O.generation)||O.generation<0||O.revision<O.generation||!n||n.blocked||!n.active()||n.generation<O.generation))return p()}catch{return p()}if(!n&&window.LavashTelegramSave.useDevice)return window.LavashTelegramSave.useDevice();
    if(typeof m=="function"&&(!n||n.blocked||!n.active())){Ee=n?r("Не удалось проверить прогресс. Временная игра без сохранения. Открой игру снова с интернетом и разреши сверку.","Could not verify progress. Temporary play is not saved. Reopen online and allow the save check."):r("Сверка отключена. Временная игра без сохранения. Чтобы продолжить, открой игру снова и разреши сверку.","Save check skipped. Temporary play is not saved. Reopen and allow the check to continue."),$=ee;const s=document.querySelector?.("main .headline");if(s){const f=document.createElement("p");f.id="pilotTemporary",f.setAttribute("role","status"),f.style.cssText="margin:8px 0;padding:10px 12px;border-left:3px solid #ffce65;background:#42384a;color:#fff2d7;font-size:14px;line-height:1.4",f.textContent=Ee,s.before(f)}return a()}function G(){if(!n.active())throw Error("session");const s=JSON.stringify({revision:n.revision,generation:n.generation});try{const f=o.getItem(h);if(f!==null&&f!==s||(o.setItem(h,s),o.getItem(h)!==s))throw Error()}catch{throw Error("marker")}}const oe=O&&n.generation===O.generation;if(oe&&(n.revision!==O.revision||n.deleted||n.pending&&n.pending!=="delete"))return p();const X=n?.pending||(oe?"delete":null);if(I&&(!n||n.blocked||n.generation<I)){a();return}if(X)try{if(X==="review"||!await He(r,X==="restart",!0))return p();X==="delete"&&G(),await n.change(X,!0)}catch{return p()}if(n?.generation)try{if(c=await vt(n,i,o,c),n.active()&&(O||X==="delete")&&o.removeItem(h),n.deleted){if(!await He(r,!0)){a();return}await n.change("restart")}l=Re(i+".g"+n.generation+"_",o),o.setItem(l.key("legacy-reviewed"),"1")}catch{a();return}n&&!n.blocked&&(Ge=async()=>{G(),await n.change("delete"),await vt(n,i,o,null),n.active()&&o.removeItem(h)});const{storage:le,key:K}=l;if(window.LavashSaveScope=l,!e.recover(le,!0))return;const d=()=>st(e,le),w=s=>e.restore(s,e.snapshot(le),le),L=s=>o.setItem(K("baseline"),JSON.stringify(s)),D=()=>JSON.parse(o.getItem(K("baseline"))||"null")||{clock:{},data:null},B=K("pending-cloud-choice"),b=()=>JSON.parse(o.getItem(B)||"null"),k=r("Копия на этом устройстве","Copy on this device");let y=d(),F=[];if(c&&t.isVersionAtLeast?.("6.9")!==!1)try{F=await Ve(c)}catch{ne||($=ee),C("failed")}const ie=F,N=K("single-kiosk-order"),Ie=()=>{try{return JSON.parse(o.getItem(N)||"null")}catch{return{}}},Qe=()=>n.active()&&!n.blocked&&!n.stopping&&!n.pending&&!n.deleted&&!ne&&!b()&&!l.failedKeys.size&&o.getItem(h)===null&&Number(o.getItem(V)||0)<=n.generation,pt=()=>({revision:n.revision,generation:n.generation,deleted:n.deleted,remote:n.remote}),Wt=s=>o.setItem(N,JSON.stringify(s));function Bt(s,f,g,M){const A=d();if(!Qe()||!Ke(A,f))throw Error("revision");const z=ct(qe(A),{clock:M.remote.clock,data:qe(g)},s.remote)?.data||s.remote.data;v(A,z)||w(z),L(s.remote),n.useLatest(s),o.removeItem(N),v(A,z)||window.dispatchEvent(new StorageEvent("storage",{key:K("lavash-fm.shift.v1")}))}async function Ye(s,f){const g=d(),M=[s?.local?.data,s?.sent?.save.data].find(z=>Ke(g,z));if(!M)throw Error("revision");const A=()=>Qe()&&Ke(d(),g),Q=()=>Bt(f,g,M,s.base);for(let z=0;z<2;z++){if(!A()||!f)throw Error("revision");const Y=Xe(s,f);if(!Y)throw Error("revision");if(Y.confirmed){Q();return}s={...s,sent:Y},Wt(s);try{f=await n.writeLatest(Y.revision,Y.save)}catch(se){if(!A()||!["revision","network","unverified","Failed to fetch"].includes(se.message)&&!["AbortError","TypeError"].includes(se.name))throw se;f=await n.readLatest()}if(Xe(s,f)?.confirmed){Q();return}}throw Error("revision")}let Ze=!1;if(W&&n&&!n.blocked){const s=async()=>{try{const f=Ie();if(!f)return;await Ye(f,pt()),y=d()}catch{}};navigator.locks?.request?await navigator.locks.request(K("cloud-sync"),s):await s()}if(n){if(await n.ready,W){
  if(!await P())return E();
// Only an explicit connection can reach this point. Never replace a nonempty cloud save with a guest session.
const entryService=window.LavashTelegramSave;
const localScope=entryService.deviceProfile;
if(localScope&&entryService.deviceGeneration===n.generation&&!O&&!X&&!n.deleted){
  const deviceData=st(e,localScope.storage);
  const cloudData=n.remote?.data||y;
  if(deviceData&&cloudData&&!v(deviceData,cloudData)){
    const useCloud=await new Promise(resolve=>{
      const dialog=document.createElement('dialog');
      dialog.id='backupDialog';
      const title=document.createElement('h2');
      title.textContent=r('Есть два сохранения','Two saves found');
      const detail=document.createElement('p');
      const orders=data=>data['shift.v1']?.served||0;
      detail.textContent=r(
        'Заказов на устройстве — '+orders(deviceData)+', в профиле — '+orders(cloudData)+'. Копии останутся раздельными. Коины не складываются.',
        'Orders on device — '+orders(deviceData)+', in profile — '+orders(cloudData)+'. The saves stay separate. Tokens are not combined.');
      dialog.append(title,detail);
      const choose=yes=>{dialog.close();dialog.remove();resolve(yes);};
      for(const [yes,label] of [[false,r('Остаться на устройстве','Stay on device')],[true,r('Открыть профиль','Open profile')]]){
        const btn=document.createElement('button');
        btn.type='button';btn.textContent=label;btn.onclick=()=>choose(yes);
        btn.style.cssText='display:block;width:100%;min-height:46px;margin-top:12px;border-radius:8px;font-weight:700';
        dialog.append(btn);
      }
      dialog.oncancel=event=>{event.preventDefault();choose(false);};
      document.body.append(dialog);dialog.showModal();
    });
    if(!useCloud)return entryService.useDevice();
  }
  if(deviceData&&!cloudData&&!n.revision&&!n.generation&&!b()&&!Ie()){
    if(!await P()||d()||!Qe()||!v(st(e,localScope.storage),deviceData))return E();
    w(deviceData);
    y=d();
    if(!v(deviceData,y))return E();
  }
}
  // Portable JSON carries no account, bot or deletion history. Keep export available.
  l.backupImport={allowed:false,verify:P};
  if(n.revision===0&&n.generation===0&&!n.deleted&&!n.remote&&!y){
    if(!await playersTransitionChoice(r))return a();
    if(!await P()||d()||o.getItem(h)!==null||n.pending||n.deleted)return E();
  }
  if(rememberAllowed&&n.active()&&!n.blocked&&!n.deleted&&!ne&&!O&&!o.getItem(h))pendingChoice?.();
}if(!F){!y&&n.remote&&!b()&&w(n.remote.data),ne||($=ee),C(n.remote?"serverOnly":"failed");return}F=n.merge(ie),Ze=F.some(f=>f.label)&&F.length===1;const s=D();y&&s.data&&Object.keys(s.clock).length&&F.every(f=>j(s.clock,f.clock)&&!j(f.clock,s.clock))&&(F=[s],Ze=!0)}if(!F)return;const Oe=D(),et=F.every(s=>v(s.data,F[0]?.data)),te=F[0],Le=je(F.map(s=>s.clock)),Ft=te&&v(y,te.data),ce=b(),ze=ce&&te&&et&&j(te.clock,ce.clock)&&v(te.data,ce.data),tt=ce&&!ze&&j(ce.clock,Le);let ae;if(tt?y||(ae=ce):ze?y||(ae=te):W&&n&&n.active()&&!n.blocked&&!n.stopping&&!n.pending&&!n.deleted&&!ce&&!Ie()&&o.getItem(h)===null&&Number(o.getItem(V)||0)===n.generation&&F.length===1&&At(y,Oe,te,n.remote)?ae={data:ht(y,te.data)}:te&&et&&(Ft||!y||v(y,Oe.data))?ae=te:!ce&&F.length===1&&(ae=ct(y,Oe,te)),!ae&&!tt&&!ze&&te&&(!et||!j(Oe.clock,Le))){const s=F.filter((g,M)=>F.findIndex(A=>v(g.data,A.data))===M),f=y?[{data:y,label:r("На этом устройстве","On this device")},...s.filter(g=>!v(g.data,y))]:s;if(f.length>1){const g=()=>t===window.Telegram?.WebApp&&t.initData===u&&t.initDataUnsafe?.user?.id===i;ae=await lt(r,f,!1,async()=>{if(!g())throw Error("session");const A=await Ve(c);return n&&(!await n.unchanged()||o.getItem(h)!==null||Number(o.getItem(V)||0)!==n.generation)?!1:g()&&v(y,d())&&v(Oe,D())&&v(ce,b())&&A.length===ie.length&&A.every(Q=>ie.some(z=>v(z,Q)))}),ae&&W&&o.removeItem(N)}else ae=f[0]}ae&&!v(y,ae.data)&&(w(ae.data),y=d());const Me=tt?ce:ae&&F.length>1&&!ze?{clock:Le,data:y}:null;!W&&Ze&&!Me&&!ce&&v(y,te.data)&&o.setItem(B,JSON.stringify({clock:Le,data:y})),Me?o.setItem(B,JSON.stringify(Me)):ce&&o.removeItem(B),L({clock:Me?.clock||Le,data:Me?null:te?.data||null});let ue;try{const s=navigator.locks?.request?o:window.sessionStorage;ue=s.getItem(K("writer"))||ft(),s.setItem(K("writer"),ue)}catch{ue=ft()}const wt="lf_players_"+ue;let Se,de=Promise.resolve(),Ae=null,Te=()=>!1;const yt=n?.generation??I;Te=()=>{try{return o.getItem(h)!==null||Number(o.getItem(V)||0)>yt}catch{return!0}};let we=null;async function Jt(s,f){const g=()=>n.canFinishPartial()&&n.active()&&!n.stopping&&!n.pending&&!n.deleted&&!Te()&&!l.failedKeys.size&&!b()&&!Ie()&&Ke(d(),f.data);if(!g())return C("serverConflict");try{const M=await n.readLatest(),A={base:s,local:f};if(!g()||M.revision!==s.revision+1||!Xe(A,M))throw Error("revision");n.resumePartial(),await Ye(A,M),clearTimeout(Se),C("synced")}catch(M){if(!n.active())return;n.blockLive(M.message),$=ee,C(n.blocked)}}async function kt(){if(Te())return;const s=b(),f=D(),g=s?.data||d();if(!g){C("local");return}if(W){const re={...s?.clock||f.clock};if((s||!v(g,f.data))&&(re[ue]=(re[ue]||0)+1),we){if(!s&&v(Ae,g)&&pe(f,we.remote)&&xe(f.data,g)){const ge=we;we=null,await Jt(ge,{clock:re,data:g})}else C("serverConflict");return}const S=pt();if(Ie()){$=ee,C("serverConflict");return}if(!s&&!n.blocked&&$e(f,S.remote)&&De(g,f.data)){C((g[x]?.signalMs??0)>(f.data?.[x]?.signalMs??0)?"timerOnly":"synced");return}const fe=!s&&S.remote&&pe(f,S.remote)&&Qe()&&v(Ae,g)&&xe(f.data,g)?()=>Ye({base:S,local:{clock:re,data:g}},S):void 0,T=await n.sync({clock:re,data:g},g,me,fe);T==="serverConflict"&&n.canFinishPartial()&&n.active()&&pe(f,S.remote)&&Ot(f.data,g)&&(we=S,!v(g,d())&&v(Ae,d())&&Ce()),T==="synced"&&(fe?clearTimeout(Se):L({clock:re,data:g}),s&&v(s,b())&&o.removeItem(B)),(T==="serverConflict"||T==="serverFailed")&&($=ne?null:ee),v(g,d())||n.blocked||fe&&T==="synced"?C(T):Ce();return}if(!s&&v(g,f.data)){C("saved");return}const M=await Ve(c),A=je(M.map(re=>re.clock));if(!s&&M.length&&M.every(re=>v(re.data,g))&&v(g,d())&&!b()){L({clock:A,data:g}),C("saved");return}const Q=s?.clock||f.clock;if(!j(Q,A)||!v(s,b())){ne||($=ee),C("conflict");return}const z=je([Q,A]);z[ue]=(z[ue]||0)+1;const Y=JSON.stringify({version:1,clock:z,data:g});if(Y.length>ot)throw Error("size");if(Te())return;if(await ve(c,"setItem",wt,Y)!==!0)throw Error("write");if(await ve(c,"getItem",wt)!==Y||!v(s,b()))throw Error("verification");L({clock:z,data:g}),s&&o.removeItem(B),v(d(),g)?C("saved"):Ce()}function me(){clearTimeout(Se);const s=()=>navigator.locks?.request?navigator.locks.request(K("cloud-sync"),kt):kt();if(n){const f=async()=>{if(!(n.stopping||!n.active())&&(await s(),!(W||Te())))if(q==="saved"){const g=d(),M=await n.sync(D(),g,me);(M==="serverConflict"||M==="serverFailed")&&($=ne?null:ee),v(g,d())&&C(M)}else n.blocked&&q==="local"&&($=ne?null:ee,C("unavailable"))};return de=de.then(f).catch(()=>C("failed")),de}return de=de.then(s).catch(()=>C("failed")),de}function Ce(){let s="local";if(we&&(s="serverConflict"),W&&n?.blocked==="serverSession"){C("serverSession");return}C(s),clearTimeout(Se),Se=setTimeout(me,900)}$=me,l.onWrite(Ce);function qt(){
// Serialize with normal cloud writes. Do not overwrite a newer local run.
const mixedClean=base=>{const local=d();return v(local,base.data)||De(local,base.data)};
window.LavashTelegramSave.mixedVersion=async amount=>{
  if(!Qe())return null;
  await me();
  const base=D();
  if(!Qe()||!n.revision||!$e(base,n.remote)||!mixedClean(base)||
      !(base.data?.["arcade.wallet.v1"]?.coins>=amount))return null;
  return {revision:n.revision,generation:n.generation};
};
window.LavashTelegramSave.refreshWalletProgress=async()=>{
  if(!Qe())return false;
  const refresh=async()=>{
    if(!Qe())return false;
    const base=D(),previous=n.revision;
    if(!$e(base,n.remote)||!mixedClean(base))return false;
    const latest=await n.readLatest();
    if(!Qe()||n.revision!==previous||!v(base,D())||!mixedClean(base)||
        latest.deleted||latest.generation!==n.generation||latest.revision<previous)return false;
    if(latest.revision===previous)return v(latest.remote,n.remote);
    const updated=latest.remote;
    if(!updated||!j(updated.clock,base.clock)||j(base.clock,updated.clock))return false;
    const merged=ht(d(),updated.data);
    Q=true;
    try {
      e.restore(merged,e.snapshot(le),le);
      L({clock:updated.clock,data:updated.data});
      n.useLatest(latest,true);
      clearTimeout(Se);
      C(v(merged,updated.data)?"synced":"timerOnly");
    } catch {
      n.blockLive("storage");C("storage");return false;
    } finally {Q=false}
    window.dispatchEvent(new StorageEvent("storage",{key:K("lavash-fm.arcade.wallet.v1")}));
    return true;
  };
  const task=de.then(()=>navigator.locks?.request?navigator.locks.request(K("cloud-sync"),refresh):refresh()).catch(()=>false);
  de=task.then(()=>{});
  return task;
};

let g=Date.now(),M=0,A=!1,Q=!1;const z=R=>{const _=R?.["shift.v1"];return _&&(_.work||_.poured||_.pickled||_.stamped||_.knifeMarks||_.extra>=0)},Y=()=>n.active()&&!n.stopping&&!n.pending&&!n.deleted&&!ne&&(!n.blocked&&q!=="serverConflict"||n.canFinishPartial())&&!document.hidden&&navigator.onLine!==!1&&!document.querySelector("dialog[open], .in-story, iframe.story-screen")&&!we&&!l.failedKeys.size&&!Te()&&!b()&&!Ie(),se=()=>{n.blockLive("revision"),$=ee,C("serverConflict")};async function re(){if(!Y())return;const R=D(),_=n.revision;if(!$e(R,n.remote)||!De(d(),R.data))return;M=Date.now()+1e4;let Z;try{Z=await n.readLatest()}catch(ke){if(!n.active())return;ke.message==="telegram"?(n.blockLive("telegram"),C("serverRefreshSession")):ke.message==="liveAccess"?(n.blockLive("access"),C("serverRefreshDenied")):ke.message==="liveReview"&&se();return}if(!Y()||n.revision!==_||!v(R,D())||!$e(R,n.remote))return;const he=e.snapshot(le),Pe=d();if(!De(Pe,R.data))return;if(Z.generation!==yt||Z.deleted||Z.revision<_||Z.revision===_&&!v(Z.remote,n.remote)){se();return}if(Z.revision===_)return;const H=Z.remote;if(!H||!j(H.clock,R.clock)||j(R.clock,H.clock)){se();return}if(z(H.data))return;const ye=ht(Pe,H.data);Q=!0;try{if(e.restore(ye,he,le),L({clock:H.clock,data:H.data}),!n.active())return;n.useLatest(Z,!0),$=me,clearTimeout(Se)}catch{n.blockLive("storage"),C("storage");return}finally{Q=!1}window.dispatchEvent(new StorageEvent("storage",{key:K("lavash-fm.shift.v1")})),C(v(ye,H.data)?"synced":"timerOnly")}function S(){if(A)return de;if(Date.now()<M||!Y())return;A=!0;const R=()=>navigator.locks?.request?navigator.locks.request(K("cloud-sync"),re):re();return de=de.then(R).catch(()=>{}).finally(()=>{A=!1}),de}function U(){g=Date.now()}let fe=d();l.onWrite(()=>{if(!Q){try{const R=d();Lt(fe,R,D().data)&&(Ae=R),fe=R}catch{Ae=null}U(),Ce()}});let T=!1,ge=!1;document.addEventListener("click",R=>{const _=R.target.closest?.("#action,#sceneButton");if(!_||ge||A&&!T||!Y()||z(d()))return;const Z=S();if(!Z||(R.preventDefault(),R.stopImmediatePropagation(),T))return;T=!0;const he=new MouseEvent("click",R);Z.then(()=>{if(T=!1,!(!n.active()||document.hidden||!_.isConnected||document.querySelector("dialog[open], .in-story, iframe.story-screen"))){ge=!0;try{_.dispatchEvent(he)}finally{ge=!1}}})},!0),window.addEventListener("focus",S),window.addEventListener("pageshow",S),document.addEventListener("visibilitychange",()=>{document.hidden||S()}),t.onEvent?.("activated",S),document.addEventListener("pointerdown",U,{passive:!0}),document.addEventListener("keydown",U),setInterval(()=>{Date.now()-g>=3e4&&S()},3e4)}W&&n&&qt(),window.LavashTelegramSave.starsScope=(s,f)=>location.origin==="https://xolodworks.github.io"&&s===t&&f===i&&s.initData===u&&window.LavashSaveScope===l&&n?.active()&&!n.blocked&&!n.stopping&&!n.pending&&!n.deleted&&!be&&!ne?K(""):null,document.addEventListener("visibilitychange",()=>{document.hidden&&me()}),window.addEventListener("pagehide",()=>{me()}),window.addEventListener("online",Ce),me()}window.LavashTelegramSave={prepare:Rt,bind:Nt}})();
