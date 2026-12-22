(()=>{"use strict";const ae="https://xolodworks.github.io",F="https://lavash-fm-stars-owner.xolodworks.workers.dev",A=g=>Number.isSafeInteger(g)&&g>=0,_=g=>typeof g=="string"&&g.length>0&&g.length<=160;window.startLavashStars=g=>{if(location.origin!==ae)return null;const I=window.Telegram?.WebApp,T=I?.initData,L=I?.initDataUnsafe?.user?.id,R=window.LavashSaveScope?.key("");if(!Number.isSafeInteger(L)||L<1||typeof T!="string"||!T||!R||window.LavashTelegramSave?.starsScope?.(I,L)!==R)return null;if(g!==4||typeof window.createLavashInvoice!="function"||window.createLavashInvoice.protocol!==4)return window.LavashStarsNeedsReload=!0,null;const G=new URLSearchParams(T).get("auth_date"),B=/^\d{10}$/.test(G??"")?(Number(G)+301)*1e3:null,t=()=>I===window.Telegram?.WebApp&&I.initData===T&&I.initDataUnsafe?.user?.id===L&&window.LavashTelegramSave?.starsScope?.(I,L)===R,x=R+"stars-wallet-consent.v1";let a=window.LavashTelegramSave.walletForLaunch?.(I,L)===true,m=0;let S=!1,n=null,l=null,k=null,r=a?"checking":"consent",H=new Set,u=null,p=!1,Q=0,W;const M=2e3;let P=null,O=null,N=0,U;const X=new Set,D=new Map(LavashWallet.skins.map(e=>["skin:"+e.id,e.price]));D.set("plates",LavashWallet.platesPrice);const d=()=>window.dispatchEvent(new Event("lavash-stars-state")),b=()=>r==="expired"||a&&r!=="denied"&&B!==null&&Date.now()>=B,f=()=>t()&&a&&S&&!b(),ie=()=>f()&&!p&&r==="ready"&&n?.sales===!0,E=e=>!!(t()&&!b()&&n?.items.has(e)),V=()=>t()&&!b()&&n?n.coins:null;function j(e){!t()||r==="expired"||e!==401&&e!==403||(S=!1,r=e===401?"expired":k?"uncertain":"denied",clearTimeout(W),clearTimeout(U),n=null,l=null,d())}function y(){return!t()||!b()?!1:(j(401),!0)}function J(){clearTimeout(W),!(!t()||!a||B===null||y())&&(W=setTimeout(J,Math.min(B-Date.now(),2147483647)))}function Y(e){clearTimeout(U),U=setTimeout(()=>{document.hidden||v()},e)}function Z(){window.LavashTelegramSave.forgetEntry?.();delete window.LavashTelegramSave.walletForLaunch;a=!1,m++,S=!1,n=null,l=null,r="consent",u=null,clearTimeout(W),clearTimeout(U),N=0,observedFirstCredit=false,lastCreditId=null,remoteReceipt=null,d()}window.addEventListener("storage",e=>{a&&e.storageArea===localStorage&&e.key===x&&e.newValue!=="yes"&&Z()});function se(){if(!t()||!a)return!1;try{if(localStorage.removeItem(x),localStorage.getItem(x)!==null)return!1}catch{return!1}return Z(),!0}async function K(e,o){const i=m;if(!t()||!a||y()||e!=="balance"&&!S)throw Error("Wallet unavailable");const c=await fetch(F+"/stars/"+e,{method:"POST",credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer",headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(6e3),body:JSON.stringify({account:L,initData:T,...o})});if(!t()||!a||i!==m||y())throw Error("Session changed");if(j(c.status),e==="balance"&&c.status===429){const s=c.headers.get("Retry-After"),q=/^\d+$/.test(s??"")?Number(s):0,C=Number.isSafeInteger(q)&&q>0?Math.min(q*1e3,2147483647):M;N=Date.now()+C,Y(C)}if(!c.ok)throw Error("Wallet request failed");const h=await c.json();if(t()&&a&&i===m&&!y())await syncMixed(h.progressTag);if(!t()||!a||i!==m||y()||e!=="balance"&&!S)throw Error("Session changed");return h}function oe(e,o){if(!A(e?.coins)||!Array.isArray(e.items)||e.items.length>D.size)throw Error("Invalid balance");const i=new Set,c=new Set;for(const s of e.items){if(!D.has(s?.sku)||!A(s.paid)||s.paid===0||s.paid>D.get(s.sku)||c.has(s.sku))throw Error("Invalid entitlement");c.add(s.sku),s.paid===D.get(s.sku)&&i.add(s.sku)}if(!o)return{coins:e.coins,items:i,held:null,sales:!1,refund:null};if(!A(e.held)||typeof e.sales!="boolean")throw Error("Balance contract unavailable");const h=e.refund;if(h!==void 0&&(!_(h?.id)||!A(h.coins)||!h.coins||!A(h.stars)||!h.stars))throw Error("Invalid refund");return{coins:e.coins,items:i,held:e.held,sales:e.sales,refund:h??null,topup:parseBalanceCredit(e.topup)}}
function parseBalanceCredit(value){if(value===void 0)return null;if(!/^[a-f0-9]{32}$/.test(value?.id??"")||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(value?.orderId??"")||!A(value.coins)||!value.coins)throw Error("Invalid credit notice");return value}
// Seed an unseen device with the initial snapshot. A later change is a new event.
let firstWalletRead=true;
function observeRefund(event){
  if(firstWalletRead){
    firstWalletRead=false;
    const initialized=R+"stars-refund-initialized.v1";
    try {
      if(localStorage.getItem(initialized)!=="1"){
        if(event){X.add(event.id);localStorage.setItem(te(event.id),"1")}
        localStorage.setItem(initialized,"1");
      }
    }catch{if(event)X.add(event.id)}
  }
  if(event)P=event.id;
}
const ee=()=>JSON.stringify([r,n?.coins,n?.held,n?.sales,n?.refund,n?.topup,[...n?.items??[]].sort(),l,k]);function $(e="balance",o,i=!1){if(!t()||!a||y()||p)return Promise.resolve(!1);if(u)return e==="balance"?u:Promise.resolve(!1);if(e==="balance"){if(Date.now()<N)return Promise.resolve(!1);N=0}const c=m,h=ee(),s=S,q=P;return Q=Date.now(),u=(async()=>{try{const C=await K(e,o);return!t()||!a||c!==m?!1:(n=oe(C,e==="balance"),e==="balance"&&(S=!0,O=Date.now(),clearTimeout(U),observeCredit(n.topup),observeRefund(n.refund)),H=n.items,l&&!E("skin:"+l)&&(l=null),o&&!E(o.sku)?(r="uncertain",!1):(k=null,r="ready",!0))}catch{return c!==m||(n=null,t()&&r!=="expired"&&r!=="denied"&&(r=k?"uncertain":"offline")),!1}})().finally(()=>{c===m&&(u=null,(!i||h!==ee())&&d(),(!s||q!==P)&&f()&&w.view().pending&&!w.topUp()&&w.check())}),i||d(),u}function v(){return $()}function le(){const e=Date.now()-O;if(O!==null&&e>=0&&e<M&&r==="ready"&&n?.refund&&n.coins===0&&n.held===0&&!n.items.size){Y(M);return}return v()}let mixedTag=null;
async function syncMixed(tag) {
  if (!tag || tag===mixedTag) return;
  if (!await window.LavashTelegramSave.refreshWalletProgress?.()) throw Error("Save changed");
  mixedTag=tag;
}
async function ce(e,o,paid=o) {
  if(y()||!f()||u||p||k||r!=="ready"||!A(paid)||paid===0||paid>o||V()<paid||D.get(e)!==o||E(e))return false;
  if(paid===o){
    k=e;
    const ok=await $("spend",{sku:e,paid:o});
    if(ok)await v();
    return ok&&E(e);
  }
  if(V()!==paid)return false;
  const session=m;
  p=true;
  d();
  let version;
  try{
    version=await window.LavashTelegramSave.mixedVersion?.(o-paid);
  }catch{return false}
  finally{p=false;d()}
  if(!version||session!==m||!t()||!f()||V()!==paid||r!=="ready"||u||k||E(e))return false;
  k=e;
  const ok=await $("spend",{sku:e,paid,...version});
  // An interrupted reply is ambiguous. Only the balance endpoint may resolve it.
  if(t()&&f())await v();
  return (ok||r==="ready")&&E(e);
}

function z(){if(!t()){n=null,l=null,d();return}y()||!a||document.hidden||u||p||!["ready","offline","uncertain"].includes(r)||!N&&Date.now()-Q<(r==="ready"?1e4:3e4)||$("balance",void 0,!0).then(e=>{e&&w.view().pending&&!w.topUp()&&w.check()})}const w=window.createLavashInvoice({app:I,scope:R,account:L,initData:T,active:t,consent:f,canBuy:ie,sessionFailed:j,endpoint:F,change:d,balance:async()=>await v()?V():null,refundId:()=>P,refundBalance:le});
let observedFirstCredit=false,lastCreditId=null,remoteReceipt=null;
function observeCredit(credit){
  if(!observedFirstCredit){observedFirstCredit=true;lastCreditId=credit?.id??null;return}
  if(!credit){remoteReceipt=null;return}
  if(credit.id!==lastCreditId){lastCreditId=credit.id;remoteReceipt=credit}
}
function walletTopUp(){
  if(!f())return null;
  const local=w.topUp();
  if(local)return local;
  if(!remoteReceipt||n?.topup?.id!==remoteReceipt.id||w.view().pending)return null;
  return {...remoteReceipt,balance:n.coins};
}
function acknowledgeWalletTopUp(){
  const receipt=walletTopUp();
  if(!receipt)return;
  const local=w.topUp();
  if(remoteReceipt?.orderId===receipt.orderId)remoteReceipt=null;
  if(local)return w.acknowledge();
  d();
}
async function ue(){if(y()||!f())throw Error("Wallet unavailable");return(await K("history")).purchases}async function ne(e,o){if(y()||!f()||!_(o)||p)throw Error("Wallet unavailable");p=!0,d();try{u&&await u;const i=await K("refund/"+e,{id:o});if(i?.state!==(e==="request"?"pending":"cancelled"))throw Error("Unknown refund state");return i}finally{n=null,p=!1,f()?await v():d()}}const te=e=>R+"stars-refund-seen.v2."+e;function re(){const e=f()?n?.refund:null;if(!e||X.has(e.id))return null;try{return localStorage.getItem(te(e.id))==="1"?null:e}catch{return null}}return window.addEventListener("online",()=>{!document.hidden&&["offline","uncertain"].includes(r)&&v()}),window.addEventListener("focus",z),window.addEventListener("pageshow",z),document.addEventListener("visibilitychange",z),a&&(J(),v()),{protocol:4,active:t,owns:E,spend:ce,refresh:v,syncVisible:z,connected:f,history:ue,requestRefund:e=>ne("request",e),cancelRefund:e=>ne("cancel",e),invoice:w,topUp:walletTopUp,acknowledgeTopUp:acknowledgeWalletTopUp,refundNotice:re,acknowledgeRefund(e){if(re()?.id===e){X.add(e);try{localStorage.setItem(te(e),"1")}catch{}d()}},possiblyBought:e=>t()&&(!n||b())&&H.has(e),withdrawConsent:se,consent(){if(!(!t()||a||p||w.view().busy)){a=!0;r="checking",J(),v()}},view:()=>({coins:V(),held:t()&&!b()?n?.held??null:null,busy:t()&&!!(u||p),pending:t()&&!b()?k:null,status:t()?b()?"expired":r:"denied",consented:t()&&a,authorized:f()}),equip(e){E("skin:"+e)&&(l=e,d())},earnedEquipped(){l!==null&&(l=null,d())},equipped:e=>l!==null&&E("skin:"+l)?l:e}},window.startLavashStars.protocol=4})();
