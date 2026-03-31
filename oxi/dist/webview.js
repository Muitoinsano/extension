var yt=Object.defineProperty;var At=Object.getOwnPropertyDescriptor;var A=(r,t,e,s)=>{for(var i=s>1?void 0:s?At(t,e):t,n=r.length-1,o;n>=0;n--)(o=r[n])&&(i=(s?o(t,e,i):o(i))||i);return s&&i&&yt(t,e,i),i};var L=globalThis,I=L.ShadowRoot&&(L.ShadyCSS===void 0||L.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,et=Symbol(),tt=new WeakMap,j=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==et)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(I&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=tt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&tt.set(e,t))}return t}toString(){return this.cssText}},st=r=>new j(typeof r=="string"?r:r+"",void 0,et);var it=(r,t)=>{if(I)r.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=L.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,r.appendChild(s)}},W=I?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return st(e)})(r):r;var{is:bt,defineProperty:Et,getOwnPropertyDescriptor:St,getOwnPropertyNames:Ct,getOwnPropertySymbols:xt,getPrototypeOf:wt}=Object,$=globalThis,rt=$.trustedTypes,Pt=rt?rt.emptyScript:"",Ut=$.reactiveElementPolyfillSupport,U=(r,t)=>r,R={toAttribute(r,t){switch(t){case Boolean:r=r?Pt:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},z=(r,t)=>!bt(r,t),nt={attribute:!0,type:String,converter:R,reflect:!1,useDefault:!1,hasChanged:z};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),$.litPropertyMetadata??($.litPropertyMetadata=new WeakMap);var m=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=nt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&Et(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:n}=St(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let c=i?.call(this);n?.call(this,o),this.requestUpdate(t,c,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??nt}static _$Ei(){if(this.hasOwnProperty(U("elementProperties")))return;let t=wt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(U("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(U("properties"))){let e=this.properties,s=[...Ct(e),...xt(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(W(i))}else t!==void 0&&e.push(W(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return it(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let n=(s.converter?.toAttribute!==void 0?s.converter:R).toAttribute(e,s.type);this._$Em=t,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let n=s.getPropertyOptions(i),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:R;this._$Em=i;let c=o.fromAttribute(e,n.type);this[i]=c??this._$Ej?.get(i)??c,this._$Em=null}}requestUpdate(t,e,s,i=!1,n){if(t!==void 0){let o=this.constructor;if(i===!1&&(n=this[t]),s??(s=o.getPropertyOptions(t)),!((s.hasChanged??z)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:n},o){s&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,o??e??this[t]),n!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,n]of s){let{wrapped:o}=n,c=this[i];o!==!0||this._$AL.has(i)||c===void 0||this.C(i,void 0,n,c)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};m.elementStyles=[],m.shadowRootOptions={mode:"open"},m[U("elementProperties")]=new Map,m[U("finalized")]=new Map,Ut?.({ReactiveElement:m}),($.reactiveElementVersions??($.reactiveElementVersions=[])).push("2.1.2");var O=globalThis,ot=r=>r,B=O.trustedTypes,at=B?B.createPolicy("lit-html",{createHTML:r=>r}):void 0,ut="$lit$",v=`lit$${Math.random().toFixed(9).slice(2)}$`,ft="?"+v,Rt=`<${ft}>`,S=document,N=()=>S.createComment(""),T=r=>r===null||typeof r!="object"&&typeof r!="function",X=Array.isArray,Mt=r=>X(r)||typeof r?.[Symbol.iterator]=="function",F=`[ 	
\f\r]`,M=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ct=/-->/g,lt=/>/g,b=RegExp(`>|${F}(?:([^\\s"'>=/]+)(${F}*=${F}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ht=/'/g,dt=/"/g,gt=/^(?:script|style|textarea|title)$/i,Y=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),f=Y(1),Bt=Y(2),Vt=Y(3),C=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),pt=new WeakMap,E=S.createTreeWalker(S,129);function mt(r,t){if(!X(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return at!==void 0?at.createHTML(t):t}var Ot=(r,t)=>{let e=r.length-1,s=[],i,n=t===2?"<svg>":t===3?"<math>":"",o=M;for(let c=0;c<e;c++){let a=r[c],h,d,l=-1,u=0;for(;u<a.length&&(o.lastIndex=u,d=o.exec(a),d!==null);)u=o.lastIndex,o===M?d[1]==="!--"?o=ct:d[1]!==void 0?o=lt:d[2]!==void 0?(gt.test(d[2])&&(i=RegExp("</"+d[2],"g")),o=b):d[3]!==void 0&&(o=b):o===b?d[0]===">"?(o=i??M,l=-1):d[1]===void 0?l=-2:(l=o.lastIndex-d[2].length,h=d[1],o=d[3]===void 0?b:d[3]==='"'?dt:ht):o===dt||o===ht?o=b:o===ct||o===lt?o=M:(o=b,i=void 0);let g=o===b&&r[c+1].startsWith("/>")?" ":"";n+=o===M?a+Rt:l>=0?(s.push(h),a.slice(0,l)+ut+a.slice(l)+v+g):a+v+(l===-2?c:g)}return[mt(r,n+(r[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},q=class r{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let n=0,o=0,c=t.length-1,a=this.parts,[h,d]=Ot(t,e);if(this.el=r.createElement(h,s),E.currentNode=this.el.content,e===2||e===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(i=E.nextNode())!==null&&a.length<c;){if(i.nodeType===1){if(i.hasAttributes())for(let l of i.getAttributeNames())if(l.endsWith(ut)){let u=d[o++],g=i.getAttribute(l).split(v),D=/([.?@])?(.*)/.exec(u);a.push({type:1,index:n,name:D[2],strings:g,ctor:D[1]==="."?Q:D[1]==="?"?G:D[1]==="@"?J:w}),i.removeAttribute(l)}else l.startsWith(v)&&(a.push({type:6,index:n}),i.removeAttribute(l));if(gt.test(i.tagName)){let l=i.textContent.split(v),u=l.length-1;if(u>0){i.textContent=B?B.emptyScript:"";for(let g=0;g<u;g++)i.append(l[g],N()),E.nextNode(),a.push({type:2,index:++n});i.append(l[u],N())}}}else if(i.nodeType===8)if(i.data===ft)a.push({type:2,index:n});else{let l=-1;for(;(l=i.data.indexOf(v,l+1))!==-1;)a.push({type:7,index:n}),l+=v.length-1}n++}}static createElement(t,e){let s=S.createElement("template");return s.innerHTML=t,s}};function x(r,t,e=r,s){if(t===C)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,n=T(t)?void 0:t._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(r),i._$AT(r,e,s)),s!==void 0?(e._$Co??(e._$Co=[]))[s]=i:e._$Cl=i),i!==void 0&&(t=x(r,i._$AS(r,t.values),i,s)),t}var K=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??S).importNode(e,!0);E.currentNode=i;let n=E.nextNode(),o=0,c=0,a=s[0];for(;a!==void 0;){if(o===a.index){let h;a.type===2?h=new H(n,n.nextSibling,this,t):a.type===1?h=new a.ctor(n,a.name,a.strings,this,t):a.type===6&&(h=new Z(n,this,t)),this._$AV.push(h),a=s[++c]}o!==a?.index&&(n=E.nextNode(),o++)}return E.currentNode=S,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},H=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=x(this,t,e),T(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==C&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Mt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&T(this._$AH)?this._$AA.nextSibling.data=t:this.T(S.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=q.createElement(mt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let n=new K(i,this),o=n.u(this.options);n.p(e),this.T(o),this._$AH=n}}_$AC(t){let e=pt.get(t.strings);return e===void 0&&pt.set(t.strings,e=new q(t)),e}k(t){X(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let n of t)i===e.length?e.push(s=new r(this.O(N()),this.O(N()),this,this.options)):s=e[i],s._$AI(n),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=ot(t).nextSibling;ot(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},w=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,n){this.type=1,this._$AH=p,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=n,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=p}_$AI(t,e=this,s,i){let n=this.strings,o=!1;if(n===void 0)t=x(this,t,e,0),o=!T(t)||t!==this._$AH&&t!==C,o&&(this._$AH=t);else{let c=t,a,h;for(t=n[0],a=0;a<n.length-1;a++)h=x(this,c[s+a],e,a),h===C&&(h=this._$AH[a]),o||(o=!T(h)||h!==this._$AH[a]),h===p?t=p:t!==p&&(t+=(h??"")+n[a+1]),this._$AH[a]=h}o&&!i&&this.j(t)}j(t){t===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Q=class extends w{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===p?void 0:t}},G=class extends w{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==p)}},J=class extends w{constructor(t,e,s,i,n){super(t,e,s,i,n),this.type=5}_$AI(t,e=this){if((t=x(this,t,e,0)??p)===C)return;let s=this._$AH,i=t===p&&s!==p||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==p&&(s===p||i);i&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Z=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){x(this,t)}};var Nt=O.litHtmlPolyfillSupport;Nt?.(q,H),(O.litHtmlVersions??(O.litHtmlVersions=[])).push("3.3.2");var _t=(r,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let n=e?.renderBefore??null;s._$litPart$=i=new H(t.insertBefore(N(),n),n,void 0,e??{})}return i._$AI(r),i};var k=globalThis,y=class extends m{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=_t(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return C}};y._$litElement$=!0,y.finalized=!0,k.litElementHydrateSupport?.({LitElement:y});var Tt=k.litElementPolyfillSupport;Tt?.({LitElement:y});(k.litElementVersions??(k.litElementVersions=[])).push("4.2.2");var $t=r=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(r,t)}):customElements.define(r,t)};var qt={attribute:!0,type:String,converter:R,reflect:!1,hasChanged:z},Ht=(r=qt,t,e)=>{let{kind:s,metadata:i}=e,n=globalThis.litPropertyMetadata.get(i);if(n===void 0&&globalThis.litPropertyMetadata.set(i,n=new Map),s==="setter"&&((r=Object.create(r)).wrapped=!0),n.set(e.name,r),s==="accessor"){let{name:o}=e;return{set(c){let a=t.get.call(this);t.set.call(this,c),this.requestUpdate(o,a,r,!0,c)},init(c){return c!==void 0&&this.C(o,void 0,r,c),c}}}if(s==="setter"){let{name:o}=e;return function(c){let a=this[o];t.call(this,c),this.requestUpdate(o,a,r,!0,c)}}throw Error("Unsupported decorator location: "+s)};function vt(r){return(t,e)=>typeof e=="object"?Ht(r,t,e):((s,i,n)=>{let o=i.hasOwnProperty(n);return i.constructor.createProperty(n,s),o?Object.getOwnPropertyDescriptor(i,n):void 0})(r,t,e)}function P(r){return vt({...r,state:!0,attribute:!1})}var _=class extends y{constructor(){super(...arguments);this._loading=!0;this._language="pt-br"}t(e){return{not_connected:{"pt-br":"N\xE3o Conectado",en:"Not Connected"},unknown_plan:{"pt-br":"Plano Desconhecido",en:"Unknown Plan"},reset:{"pt-br":"Renova em:",en:"Reset:"},no_quota:{"pt-br":"Sem dados de cota dispon\xEDveis",en:"No quota data available"},unlimited_premium:{"pt-br":"Chat Premium Ilimitado",en:"Unlimited Premium Chat"},premium_quota:{"pt-br":"Cota Premium",en:"Premium Quota"},burn_rate:{"pt-br":"An\xE1lise de Consumo",en:"Burn Rate Analysis"},daily_avg:{"pt-br":"M\xE9dia Di\xE1ria:",en:"Daily Avg:"},daily_unit:{"pt-br":"/ dia",en:"/ day"},insufficient_data:{"pt-br":"Dados hist\xF3ricos insuficientes.",en:"Insufficient historic data."},refreshing_collects:{"pt-br":" Atualizar periodicamente coleta dados.",en:" Refreshing periodically collects data."},refresh:{"pt-br":"Atualizar",en:"Refresh"},retry:{"pt-br":"Tentar novamente",en:"Retry"}}[e]?.[this._language]||e}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener("message",this.handleMessage.bind(this))}disconnectedCallback(){window.removeEventListener("message",this.handleMessage.bind(this)),super.disconnectedCallback()}handleMessage(e){let s=e.data;s.type==="update"?(this._data=s.data,this._history=s.history,s.language&&(this._language=s.language),this._loading=!1,this._error=void 0):s.type==="language_update"?(this._language=s.language,this.requestUpdate()):s.type==="loading"?this._loading=!0:s.type==="error"&&(this._error=s.error,this._loading=!1)}getPremiumQuota(){return!this._data||!this._data.quota_snapshots?void 0:Object.values(this._data.quota_snapshots).find(s=>s.quota_id==="premium_interactions")}renderUserInfo(){let e=this._data?.github_email||this.t("not_connected"),s=this._data?.copilot_plan||this.t("unknown_plan"),i=new Date(this._data?.quota_reset_date_utc||Date.now()).toLocaleDateString();return f`
      <div class="user-info-card" style="position: relative;">
        <div class="user-header" style="padding-right: 50px;">
          <div class="user-profile-info">
            <span class="codicon codicon-github"></span>
            <span class="user-email">${e}</span>
          </div>
          <span class="tier-badge">${s}</span>
        </div>
        <div class="user-row">
          <span class="user-label">${this.t("reset")}</span>
          <span class="user-value">${i}</span>
        </div>
      </div>
    `}renderArcGauge(){let e=this.getPremiumQuota();if(!e)return f`<div class="pies-container">${this.t("no_quota")}</div>`;if(e.unlimited)return f`
      <div class="pies-container style-semi-arc">
        <div class="gauge-container">
            <div class="gauge-info">
              <span class="gauge-label">${this.t("unlimited_premium")}</span>
            </div>
            <div class="gauge-value" style="color: var(--vscode-charts-green)">∞</div>
        </div>
      </div>`;let s=e.entitlement,i=e.quota_remaining,n=s-i,c=Math.PI*40,a=s>0?n/s:0,h=c-c*a,d=i<0,l="var(--vscode-charts-green)",u=s>0?i/s:0;d||u<.2?l="var(--vscode-charts-red)":u<=.5&&(l="var(--vscode-charts-yellow)");let g=(u*100).toFixed(1);return f`
      <div class="pies-container style-semi-arc">
        <div class="gauge-container">
          <div class="gauge-visual">
            <svg class="gauge-svg" viewBox="0 0 100 60">
              <!-- Path from left (-40) to right (40) via a top (-40) arc using rx=40, ry=40 -->
              <path class="gauge-track-bg" d="M 10,50 A 40,40 0 0,1 90,50" />
              <path class="gauge-fill" d="M 10,50 A 40,40 0 0,1 90,50" 
                    style="stroke-dasharray: ${c}; stroke-dashoffset: ${h}; stroke: ${l};" />
            </svg>
            <div class="gauge-center-text">
              <div class="gauge-value" style="color: ${l}">${g}%</div>
            </div>
          </div>
          <div class="gauge-info">
            <span class="gauge-label">${this.t("premium_quota")}<br/><span style="font-weight: normal; opacity: 0.8">${n} / ${s}</span></span>
          </div>
        </div>
      </div>
    `}renderActionCard(){let e=this._history?.prediction,s=this._history?.totalSnapshots||0;return f`
      <div class="action-card">
        <div class="action-label">
          <span class="codicon codicon-graph"></span> ${this.t("burn_rate")}
        </div>
        
        ${e!=null?f`
          <div class="trend-container">
            <div class="trend-row">
              <span class="trend-label">${this.t("daily_avg")}</span>
              <span class="trend-value">${e} ${this.t("daily_unit")}</span>
            </div>
          </div>
        `:f`
          <div style="font-size: 0.8rem; opacity: 0.7; padding: 4px 0;">
            ${this.t("insufficient_data")}${s<2?this.t("refreshing_collects"):""}
          </div>
        `}
      </div>

      <div class="action-card" style="box-shadow: none; border: none; background: transparent; padding: 0;">
        <div class="action-buttons">
          <button class="action-btn" @click="${()=>this.sendCommand("refresh")}">
            <span class="codicon codicon-refresh"></span> ${this.t("refresh")}
          </button>
        </div>
      </div>
    `}sendCommand(e,s){let i=acquireVsCodeApi();e==="setLanguage"?i.postMessage({command:e,language:s}):i.postMessage({command:e})}render(){return this._loading&&!this._data?f`
        <div class="loading">
          <span class="codicon codicon-loading spin"></span> 
        </div>
      `:this._error?f`
        <div style="padding: 12px; color: var(--vscode-charts-red)">
          <span class="codicon codicon-error"></span> ${this._error}
          <br/><br/>
          <button class="action-btn" @click="${()=>this.sendCommand("refresh")}">${this.t("retry")}</button>
        </div>
      `:f`
      ${this.renderUserInfo()}
      ${this.renderArcGauge()}
      ${this.renderActionCard()}
    `}};A([P()],_.prototype,"_loading",2),A([P()],_.prototype,"_error",2),A([P()],_.prototype,"_data",2),A([P()],_.prototype,"_history",2),A([P()],_.prototype,"_language",2),_=A([$t("app-sidebar")],_);export{_ as AppSidebar};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/lit-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/custom-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/property.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/state.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/event-options.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/base.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-all.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-async.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
