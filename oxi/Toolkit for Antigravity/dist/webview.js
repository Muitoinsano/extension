var qt=Object.defineProperty;var zt=Object.getOwnPropertyDescriptor;var a=(o,t,e,s)=>{for(var i=s>1?void 0:s?zt(t,e):t,n=o.length-1,r;n>=0;n--)(r=o[n])&&(i=(s?r(t,e,i):r(i))||i);return s&&i&&qt(t,e,i),i};var Y=globalThis,K=Y.ShadowRoot&&(Y.ShadyCSS===void 0||Y.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ft=Symbol(),mt=new WeakMap,X=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==ft)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(K&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=mt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&mt.set(e,t))}return t}toString(){return this.cssText}},vt=o=>new X(typeof o=="string"?o:o+"",void 0,ft);var _t=(o,t)=>{if(K)o.adoptedStyleSheets=t.map((e=>e instanceof CSSStyleSheet?e:e.styleSheet));else for(let e of t){let s=document.createElement("style"),i=Y.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,o.appendChild(s)}},st=K?o=>o:o=>o instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return vt(e)})(o):o;var{is:Bt,defineProperty:Vt,getOwnPropertyDescriptor:Ft,getOwnPropertyNames:Gt,getOwnPropertySymbols:Yt,getPrototypeOf:Xt}=Object,Z=globalThis,$t=Z.trustedTypes,Kt=$t?$t.emptyScript:"",Zt=Z.reactiveElementPolyfillSupport,H=(o,t)=>o,D={toAttribute(o,t){switch(t){case Boolean:o=o?Kt:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,t){let e=o;switch(t){case Boolean:e=o!==null;break;case Number:e=o===null?null:Number(o);break;case Object:case Array:try{e=JSON.parse(o)}catch{e=null}}return e}},J=(o,t)=>!Bt(o,t),yt={attribute:!0,type:String,converter:D,reflect:!1,useDefault:!1,hasChanged:J};Symbol.metadata??=Symbol("metadata"),Z.litPropertyMetadata??=new WeakMap;var E=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=yt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&Vt(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:n}=Ft(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:i,set(r){let d=i?.call(this);n?.call(this,r),this.requestUpdate(t,d,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??yt}static _$Ei(){if(this.hasOwnProperty(H("elementProperties")))return;let t=Xt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(H("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(H("properties"))){let e=this.properties,s=[...Gt(e),...Yt(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(st(i))}else t!==void 0&&e.push(st(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise((t=>this.enableUpdating=t)),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach((t=>t(this)))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _t(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach((t=>t.hostConnected?.()))}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach((t=>t.hostDisconnected?.()))}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let n=(s.converter?.toAttribute!==void 0?s.converter:D).toAttribute(e,s.type);this._$Em=t,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let n=s.getPropertyOptions(i),r=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:D;this._$Em=i;let d=r.fromAttribute(e,n.type);this[i]=d??this._$Ej?.get(i)??d,this._$Em=null}}requestUpdate(t,e,s){if(t!==void 0){let i=this.constructor,n=this[t];if(s??=i.getPropertyOptions(t),!((s.hasChanged??J)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(i._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:n},r){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),n!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,n]of s){let{wrapped:r}=n,d=this[i];r!==!0||this._$AL.has(i)||d===void 0||this.C(i,void 0,n,d)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach((s=>s.hostUpdate?.())),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach((e=>e.hostUpdated?.())),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach((e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};E.elementStyles=[],E.shadowRootOptions={mode:"open"},E[H("elementProperties")]=new Map,E[H("finalized")]=new Map,Zt?.({ReactiveElement:E}),(Z.reactiveElementVersions??=[]).push("2.1.1");var ct=globalThis,Q=ct.trustedTypes,bt=Q?Q.createPolicy("lit-html",{createHTML:o=>o}):void 0,Ct="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,kt="?"+S,Jt=`<${kt}>`,R=document,W=()=>R.createComment(""),j=o=>o===null||typeof o!="object"&&typeof o!="function",dt=Array.isArray,Qt=o=>dt(o)||typeof o?.[Symbol.iterator]=="function",it=`[ 	
\f\r]`,N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,At=/-->/g,Et=/>/g,k=RegExp(`>|${it}(?:([^\\s"'>=/]+)(${it}*=${it}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),wt=/'/g,St=/"/g,Tt=/^(?:script|style|textarea|title)$/i,pt=o=>(t,...e)=>({_$litType$:o,strings:t,values:e}),c=pt(1),ge=pt(2),me=pt(3),M=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),xt=new WeakMap,T=R.createTreeWalker(R,129);function Rt(o,t){if(!dt(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return bt!==void 0?bt.createHTML(t):t}var te=(o,t)=>{let e=o.length-1,s=[],i,n=t===2?"<svg>":t===3?"<math>":"",r=N;for(let d=0;d<e;d++){let l=o[d],g,v,h=-1,y=0;for(;y<l.length&&(r.lastIndex=y,v=r.exec(l),v!==null);)y=r.lastIndex,r===N?v[1]==="!--"?r=At:v[1]!==void 0?r=Et:v[2]!==void 0?(Tt.test(v[2])&&(i=RegExp("</"+v[2],"g")),r=k):v[3]!==void 0&&(r=k):r===k?v[0]===">"?(r=i??N,h=-1):v[1]===void 0?h=-2:(h=r.lastIndex-v[2].length,g=v[1],r=v[3]===void 0?k:v[3]==='"'?St:wt):r===St||r===wt?r=k:r===At||r===Et?r=N:(r=k,i=void 0);let b=r===k&&o[d+1].startsWith("/>")?" ":"";n+=r===N?l+Jt:h>=0?(s.push(g),l.slice(0,h)+Ct+l.slice(h)+S+b):l+S+(h===-2?d:b)}return[Rt(o,n+(o[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},q=class o{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let n=0,r=0,d=t.length-1,l=this.parts,[g,v]=te(t,e);if(this.el=o.createElement(g,s),T.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=T.nextNode())!==null&&l.length<d;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Ct)){let y=v[r++],b=i.getAttribute(h).split(S),C=/([.?@])?(.*)/.exec(y);l.push({type:1,index:n,name:C[2],strings:b,ctor:C[1]==="."?nt:C[1]==="?"?rt:C[1]==="@"?at:P}),i.removeAttribute(h)}else h.startsWith(S)&&(l.push({type:6,index:n}),i.removeAttribute(h));if(Tt.test(i.tagName)){let h=i.textContent.split(S),y=h.length-1;if(y>0){i.textContent=Q?Q.emptyScript:"";for(let b=0;b<y;b++)i.append(h[b],W()),T.nextNode(),l.push({type:2,index:++n});i.append(h[y],W())}}}else if(i.nodeType===8)if(i.data===kt)l.push({type:2,index:n});else{let h=-1;for(;(h=i.data.indexOf(S,h+1))!==-1;)l.push({type:7,index:n}),h+=S.length-1}n++}}static createElement(t,e){let s=R.createElement("template");return s.innerHTML=t,s}};function U(o,t,e=o,s){if(t===M)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,n=j(t)?void 0:t._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(o),i._$AT(o,e,s)),s!==void 0?(e._$Co??=[])[s]=i:e._$Cl=i),i!==void 0&&(t=U(o,i._$AS(o,t.values),i,s)),t}var ot=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??R).importNode(e,!0);T.currentNode=i;let n=T.nextNode(),r=0,d=0,l=s[0];for(;l!==void 0;){if(r===l.index){let g;l.type===2?g=new z(n,n.nextSibling,this,t):l.type===1?g=new l.ctor(n,l.name,l.strings,this,t):l.type===6&&(g=new lt(n,this,t)),this._$AV.push(g),l=s[++d]}r!==l?.index&&(n=T.nextNode(),r++)}return T.currentNode=R,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},z=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=U(this,t,e),j(t)?t===u||t==null||t===""?(this._$AH!==u&&this._$AR(),this._$AH=u):t!==this._$AH&&t!==M&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Qt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==u&&j(this._$AH)?this._$AA.nextSibling.data=t:this.T(R.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=q.createElement(Rt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let n=new ot(i,this),r=n.u(this.options);n.p(e),this.T(r),this._$AH=n}}_$AC(t){let e=xt.get(t.strings);return e===void 0&&xt.set(t.strings,e=new q(t)),e}k(t){dt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let n of t)i===e.length?e.push(s=new o(this.O(W()),this.O(W()),this,this.options)):s=e[i],s._$AI(n),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=t.nextSibling;t.remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},P=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,n){this.type=1,this._$AH=u,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=n,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=u}_$AI(t,e=this,s,i){let n=this.strings,r=!1;if(n===void 0)t=U(this,t,e,0),r=!j(t)||t!==this._$AH&&t!==M,r&&(this._$AH=t);else{let d=t,l,g;for(t=n[0],l=0;l<n.length-1;l++)g=U(this,d[s+l],e,l),g===M&&(g=this._$AH[l]),r||=!j(g)||g!==this._$AH[l],g===u?t=u:t!==u&&(t+=(g??"")+n[l+1]),this._$AH[l]=g}r&&!i&&this.j(t)}j(t){t===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},nt=class extends P{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===u?void 0:t}},rt=class extends P{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==u)}},at=class extends P{constructor(t,e,s,i,n){super(t,e,s,i,n),this.type=5}_$AI(t,e=this){if((t=U(this,t,e,0)??u)===M)return;let s=this._$AH,i=t===u&&s!==u||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==u&&(s===u||i);i&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},lt=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){U(this,t)}};var ee=ct.litHtmlPolyfillSupport;ee?.(q,z),(ct.litHtmlVersions??=[]).push("3.3.1");var Mt=(o,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let n=e?.renderBefore??null;s._$litPart$=i=new z(t.insertBefore(W(),n),n,void 0,e??{})}return i._$AI(o),i};var ht=globalThis,m=class extends E{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Mt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return M}};m._$litElement$=!0,m.finalized=!0,ht.litElementHydrateSupport?.({LitElement:m});var se=ht.litElementPolyfillSupport;se?.({LitElement:m});(ht.litElementVersions??=[]).push("4.2.1");var f=o=>(t,e)=>{e!==void 0?e.addInitializer((()=>{customElements.define(o,t)})):customElements.define(o,t)};var ie={attribute:!0,type:String,converter:D,reflect:!1,hasChanged:J},oe=(o=ie,t,e)=>{let{kind:s,metadata:i}=e,n=globalThis.litPropertyMetadata.get(i);if(n===void 0&&globalThis.litPropertyMetadata.set(i,n=new Map),s==="setter"&&((o=Object.create(o)).wrapped=!0),n.set(e.name,o),s==="accessor"){let{name:r}=e;return{set(d){let l=t.get.call(this);t.set.call(this,d),this.requestUpdate(r,l,o)},init(d){return d!==void 0&&this.C(r,void 0,o,d),d}}}if(s==="setter"){let{name:r}=e;return function(d){let l=this[r];t.call(this,d),this.requestUpdate(r,l,o)}}throw Error("Unsupported decorator location: "+s)};function p(o){return(t,e)=>typeof e=="object"?oe(o,t,e):((s,i,n)=>{let r=i.hasOwnProperty(n);return i.constructor.createProperty(n,s),r?Object.getOwnPropertyDescriptor(i,n):void 0})(o,t,e)}function $(o){return p({...o,state:!0,attribute:!1})}function Lt(o){let{centerX:t,centerY:e,radius:s,startAngle:i,endAngle:n}=o,r=i*Math.PI/180,d=n*Math.PI/180,l=t+s*Math.cos(r),g=e-s*Math.sin(r),v=t+s*Math.cos(d),h=e-s*Math.sin(d),b=Math.abs(n-i)>180?1:0;return`M ${l.toFixed(2)} ${g.toFixed(2)} A ${s} ${s} 0 ${b} 1 ${v.toFixed(2)} ${h.toFixed(2)}`}function Ut(o,t){return Math.abs(t)/360*2*Math.PI*o}var ut=({data:o,color:t,label:e})=>{let s=o.hasData?o.remaining:0,i=o.hasData?s.toFixed(0):"N/A",n=o.resetTime||"",r=Ut(36,210),d=r-s/100*r,l=g=>Lt({centerX:50,centerY:40,radius:g,startAngle:195,endAngle:-15});return c`
    <div class="gauge-container style-semi-arc">
      <div class="gauge-visual">
        <svg viewBox="0 0 100 70" class="gauge-svg">
          <path class="gauge-track-bg" d="${l(43)}" />
          <path class="gauge-track-fg" d="${l(43)}" />
          <path class="gauge-separator" d="${l(39.5)}" />
          <path class="gauge-separator" d="${l(32.5)}" />
          <path class="gauge-track-bg" d="${l(29)}" />
          <path class="gauge-track-fg" d="${l(29)}" />
          <path class="gauge-fill" d="${l(36)}" 
            style="stroke: ${t}; color: ${t}; stroke-dasharray: ${r}; stroke-dashoffset: ${d};"
          />
        </svg>
        <div class="gauge-center-text">
          <div class="gauge-value">${i}<span class="gauge-unit">%</span></div>
          <div class="gauge-reset-inner">${n}</div>
        </div>
      </div>

      <div class="gauge-info">
        <div class="gauge-label">${e}</div>
        ${o.subLabel?c`<div class="gauge-sub-label" title="${o.subLabel}">${o.subLabel}</div>`:""}
      </div>
    </div>
  `};var Pt=({data:o,color:t,label:e})=>{let s=o.hasData?o.remaining:0,i=o.hasData?s.toFixed(0):"N/A",n=o.resetTime||"",d=`conic-gradient(${t} 0% ${s}%, rgba(128, 128, 128, 0.15) ${s}% 100%)`;return c`
    <div class="gauge-container style-classic-donut">
      <div class="gauge-visual">
        <div class="pie-ring" style="background: ${d}"></div>
        <div class="gauge-center-text">
          <div class="gauge-value">
            ${i}${o.hasData?c`<span class="gauge-unit">%</span>`:""}
          </div>
        </div>
      </div>
      <div class="gauge-info">
        <div class="gauge-label">${e}</div>
        <div class="gauge-reset-inner">${n}</div>
        ${o.subLabel?c`<div class="gauge-sub-label" title="${o.subLabel}">${o.subLabel}</div>`:""}
      </div>
    </div>
  `};var ne={"semi-arc":ut,"classic-donut":Pt},Ot=o=>ne[o]||ut;var x=class extends m{constructor(){super(...arguments);this.color="#007acc";this.label="";this.gaugeStyle="semi-arc"}createRenderRoot(){return this}render(){return Ot(this.gaugeStyle)({data:{hasData:this.data?.hasData??!1,remaining:this.data?.remaining??0,resetTime:this.data?.resetTime??"",subLabel:this.data?.subLabel},color:this.color,label:this.label})}};a([p({type:Object})],x.prototype,"data",2),a([p({type:String})],x.prototype,"color",2),a([p({type:String})],x.prototype,"label",2),a([p({type:String})],x.prototype,"gaugeStyle",2),x=a([f("quota-pie")],x);var O=class extends m{constructor(){super(...arguments);this.quotas=null;this.gaugeStyle="semi-arc"}createRenderRoot(){return this}render(){let e=this.quotas||[];return c`
      <div class="pies-container">
        ${e.map(s=>c`
          <quota-pie 
            label=${s.label}
            .data=${s}
            .color=${s.themeColor}
            .gaugeStyle=${this.gaugeStyle}
          ></quota-pie>
        `)}
      </div>
    `}};a([p({type:Array})],O.prototype,"quotas",2),a([p({type:String})],O.prototype,"gaugeStyle",2),O=a([f("quota-dashboard")],O);var B=class extends m{constructor(){super(...arguments);this.data=null}createRenderRoot(){return this}render(){if(!this.data||!this.data.buckets||this.data.buckets.length===0)return u;let{buckets:e,maxUsage:s,interval:i,prediction:n}=this.data,r=window.__TRANSLATIONS__,d=Math.max(s,1),l=`Last ${this.data.displayMinutes} min \xB7 ${i}s/bar`;return c`
      <div class="usage-chart">
        <div class="usage-chart-title">
          <span>${r?.usageHistory||"Usage History"}</span>
          <span>${r?.max||"max"}: ${s.toFixed(1)}%</span>
        </div>
        <div class="usage-chart-bars">
          ${e.map(g=>{let h=0,y=[],b=[];if(g.items&&g.items.length>0)for(let G of g.items){let Wt=G.usage/d*30,jt=h,gt=h+Wt;y.push(`${G.color} ${jt}px ${gt}px`),h=gt,b.push(`${G.groupId}: ${G.usage.toFixed(1)}%`)}let C=Math.min(Math.max(3,h),30),Dt=y.length>0?`linear-gradient(to top, ${y.join(", ")})`:"rgba(255, 255, 255, 0.15)",Nt=b.length>0?b.join(`
`):"No usage data";return c`
              <div class="usage-bar" 
                   style="height: ${C}px; background: ${Dt}" 
                   data-tooltip="${Nt}">
              </div>`})}
        </div>
        <div class="usage-legend">
          <div class="timeline-info">${l}</div>
          <div class="prediction-info" style="display: flex; gap: 6px;">
            ${n&&n.usageRate>0?c`
              <span data-tooltip="${r?.usageRateTooltip||"Usage Rate: Average percentage of quota consumed per hour"}">
                🔥${n.usageRate.toFixed(1)}%/h
              </span>
              <span class="legend-sep">·</span>
              <span data-tooltip="${r?.runwayTooltip||"Runway: Estimated remaining time before quota is exhausted"}">
                ⏱️${n.runway}
              </span>
            `:n?c`
              <span data-tooltip="${r?.stableStatusTooltip||"Quota usage status: Stable"}">
                ⏱️Stable
              </span>
            `:u}
          </div>
        </div>
      </div>
    `}};a([p({type:Object})],B.prototype,"data",2),B=a([f("usage-chart")],B);function It(o){let t=o.split(".").pop()?.toLowerCase()||"";return{png:"codicon-symbol-color",jpg:"codicon-symbol-color",jpeg:"codicon-symbol-color",gif:"codicon-symbol-color",svg:"codicon-symbol-color",webp:"codicon-symbol-color",ico:"codicon-symbol-color",ts:"codicon-file-code",tsx:"codicon-file-code",js:"codicon-file-code",jsx:"codicon-file-code",py:"codicon-file-code",java:"codicon-file-code",c:"codicon-file-code",cpp:"codicon-file-code",h:"codicon-file-code",cs:"codicon-file-code",go:"codicon-file-code",rs:"codicon-file-code",rb:"codicon-file-code",php:"codicon-file-code",swift:"codicon-file-code",kt:"codicon-file-code",css:"codicon-file-code",scss:"codicon-file-code",less:"codicon-file-code",html:"codicon-file-code",vue:"codicon-file-code",md:"codicon-markdown",txt:"codicon-file-text",pdf:"codicon-file-pdf",doc:"codicon-file-text",docx:"codicon-file-text",json:"codicon-json",yaml:"codicon-file-code",yml:"codicon-file-code",xml:"codicon-file-code",toml:"codicon-file-code",ini:"codicon-file-code",env:"codicon-file-code",zip:"codicon-file-zip",tar:"codicon-file-zip",gz:"codicon-file-zip",rar:"codicon-file-zip","7z":"codicon-file-zip",log:"codicon-output",sh:"codicon-terminal",bat:"codicon-terminal",ps1:"codicon-terminal"}[t]||"codicon-file"}function Ht(o){return o==="codicon-symbol-color"?"file-icon-media":o.includes("code")?"file-icon-code":o==="codicon-markdown"?"file-icon-md":o==="codicon-json"?"file-icon-json":""}var L=class extends m{constructor(){super(...arguments);this.name="";this.path="";this.selected=!1}createRenderRoot(){return this}_onClick(e){e.stopPropagation(),this.dispatchEvent(new CustomEvent("file-click",{bubbles:!0,composed:!0,detail:{path:this.path}}))}_onDelete(e){e.stopPropagation(),this.dispatchEvent(new CustomEvent("file-delete",{bubbles:!0,composed:!0,detail:{path:this.path}}))}_getIconClass(){let e=It(this.name),s=Ht(e);return`codicon ${e} file-icon ${s}`}render(){let e=this.selected?"selected":"";return c`
      <div class="file ${e}" @click=${this._onClick}>
        <i class="${this._getIconClass()}"></i>
        <span class="file-name">${this.name}</span>
        <div class="file-actions">
          <button class="file-action-btn" title="Delete File" @click=${this._onDelete}>
            <i class="codicon codicon-trash"></i>
          </button>
        </div>
      </div>
    `}};a([p({type:String})],L.prototype,"name",2),a([p({type:String})],L.prototype,"path",2),a([p({type:Boolean,reflect:!0})],L.prototype,"selected",2),L=a([f("file-item")],L);var w=class extends m{constructor(){super(...arguments);this.folderId="";this.label="";this.size="";this.files=[];this.expanded=!1}createRenderRoot(){return this}_onFolderClick(){this.dispatchEvent(new CustomEvent("folder-toggle",{bubbles:!0,composed:!0,detail:{folderId:this.folderId}}))}_onDelete(e){e.stopPropagation(),this.dispatchEvent(new CustomEvent("folder-delete",{bubbles:!0,composed:!0,detail:{folderId:this.folderId}}))}render(){let e=this.expanded?"codicon-chevron-down":"codicon-chevron-right",s=this.expanded?"codicon-folder-opened":"codicon-folder";return c`
      <div class="folder" @click=${this._onFolderClick}>
        <i class="codicon ${e}"></i>
        <i class="codicon ${s} folder-icon"></i>
        <span class="folder-label" title="${this.folderId}">${this.label}</span>
        <span class="folder-size">${this.size}</span>
        <i class="codicon codicon-trash folder-delete" @click=${this._onDelete}></i>
      </div>
      ${this.expanded?c`
        <div class="files-container">
          ${this.files.length>0?this.files.map(i=>c`
                <file-item 
                  .name=${i.name}
                  .path=${i.path}
                ></file-item>
              `):u}
        </div>
      `:u}
    `}};a([p({type:String})],w.prototype,"folderId",2),a([p({type:String})],w.prototype,"label",2),a([p({type:String})],w.prototype,"size",2),a([p({type:Array})],w.prototype,"files",2),a([p({type:Boolean})],w.prototype,"expanded",2),w=a([f("folder-node")],w);var A=class extends m{constructor(){super(...arguments);this.title="";this.stats="";this.collapsed=!0;this.loading=!1;this.folders=[];this.emptyText="No items found"}createRenderRoot(){return this}_onHeaderClick(){this.dispatchEvent(new CustomEvent("toggle",{bubbles:!0,composed:!0}))}render(){let e=this.collapsed?"codicon-chevron-right":"codicon-chevron-down";return c`
      <div class="folder-tree-card">
        <div class="section-header" @click=${this._onHeaderClick}>
          <i class="codicon ${e}"></i>
          <span class="section-title">${this.title}</span>
          <span class="section-stats">${this.loading?"Loading...":this.stats}</span>
        </div>
        <div class="tree-container ${this.collapsed?"hidden":""}">
          ${this._renderContent()}
        </div>
      </div>
    `}_renderContent(){return this.loading?c`<div class="loading"><i class="codicon codicon-loading spin"></i></div>`:this.folders.length===0?c`<div class="empty-state">${this.emptyText}</div>`:this.folders.map(e=>c`
      <folder-node
        .folderId=${e.id}
        .label=${e.label}
        .size=${e.size}
        .files=${e.files}
        ?expanded=${e.expanded}
      ></folder-node>
    `)}};a([p({type:String,reflect:!0})],A.prototype,"title",2),a([p({type:String})],A.prototype,"stats",2),a([p({type:Boolean})],A.prototype,"collapsed",2),a([p({type:Boolean})],A.prototype,"loading",2),a([p({type:Array})],A.prototype,"folders",2),a([p({type:String})],A.prototype,"emptyText",2),A=a([f("folder-tree")],A);var V=class extends m{constructor(){super(...arguments);this.tokenUsage=null}createRenderRoot(){return this}render(){if(!this.tokenUsage)return c``;let{promptCredits:e,flowCredits:s,formatted:i}=this.tokenUsage,n=window.__TRANSLATIONS__||{};return!e&&!s?c``:c`
      <div class="credits-bar">
        <div class="credits-title">AI Credits</div>
        ${e?c`
          <div class="credit-item" data-tooltip="${n.promptTooltip||"Reasoning Credits: Consumed by conversation input and result generation (thinking)."}\nAvailable: ${e.available}\nLimit: ${e.monthly}">
            <span class="credit-label">${n.promptCredits||"Prompt"}</span>
            <span class="credit-value">${i.promptAvailable}/${i.promptMonthly}</span>
            <div class="credit-progress">
              <div class="credit-fill" style="width: ${e.remainingPercentage}%; background: ${this._getColor(e.remainingPercentage)};"></div>
            </div>
          </div>
        `:""}
        ${s?c`
          <div class="credit-item" data-tooltip="${n.flowTooltip||"Execution Credits: Consumed by steps during search, modification, and command execution (operation)."}\nAvailable: ${s.available}\nLimit: ${s.monthly}">
            <span class="credit-label">${n.flowCredits||"Flow"}</span>
            <span class="credit-value">${i.flowAvailable}/${i.flowMonthly}</span>
            <div class="credit-progress">
              <div class="credit-fill" style="width: ${s.remainingPercentage}%; background: ${this._getColor(s.remainingPercentage)};"></div>
            </div>
          </div>
        `:""}
      </div>
    `}_getColor(e){return e<=10?"var(--vscode-charts-red, #f14c4c)":e<=30?"var(--vscode-charts-yellow, #cca700)":"var(--vscode-charts-green, #89d185)"}};a([p({type:Object})],V.prototype,"tokenUsage",2),V=a([f("credits-bar")],V);var F=class extends m{constructor(){super(...arguments);this.user=null}createRenderRoot(){return this}render(){if(!this.user)return c``;let e=this.user.email||"",s=this.user.tier||"";return c`
      <div class="user-info-card">
        <div class="user-header">
          <div class="user-profile-info">
            <i class="codicon codicon-account"></i>
            <span class="user-email">${e||"User"}</span>
          </div>
          ${s?c`<span class="tier-badge">${s}</span>`:""}
        </div>
      </div>
    `}};a([p({type:Object})],F.prototype,"user",2),F=a([f("user-info-card")],F);var re="https://github.com/n2ns/antigravity-panel/issues",ae="https://github.com/n2ns/antigravity-panel",I=class extends m{constructor(){super(...arguments);this.autoAcceptEnabled=!1;this._isCollapsed=!1}connectedCallback(){super.connectedCallback();let e=this._vscode?.getState();e&&e.footerCollapsed!==void 0&&(this._isCollapsed=!!e.footerCollapsed)}createRenderRoot(){return this}get _vscode(){return window.vscodeApi}get _t(){return window.__TRANSLATIONS__||{}}_postMessage(e){this._vscode?.postMessage({type:e})}_toggleAutoAccept(){this._vscode?.postMessage({type:"toggleAutoAccept"})}_toggleCollapse(){this._isCollapsed=!this._isCollapsed;let e=this._vscode?.getState()||{};this._vscode?.setState({...e,footerCollapsed:this._isCollapsed})}_openUrl(e){this._vscode?.postMessage({type:"openUrl",path:e})}render(){return c`
      <!-- Main Action Card -->
      <div class="action-card ${this._isCollapsed?"collapsed":""}">
        <!-- Auto-Accept Toggle Row (Sticky Header for collapse) -->
        <div class="action-row auto-accept-row clickable" 
             @click=${this._toggleCollapse}
             data-tooltip="${this._t.autoAcceptTooltip||"Hands-free Mode: Automatically accept agent suggested edits and terminal commands"}">
          <span class="action-label">
            <i class="codicon codicon-rocket"></i>
            ${this._t.autoAcceptLabel||"Auto-Accept"}
          </span>
          <div class="action-controls">
            <label class="toggle-switch" @click=${e=>e.stopPropagation()}>
              <input type="checkbox" ?checked=${this.autoAcceptEnabled} @click=${()=>this._toggleAutoAccept()}>
              <span class="toggle-slider"></span>
            </label>
            <i class="codicon codicon-chevron-${this._isCollapsed?"down":"up"} collapse-icon"></i>
          </div>
        </div>

        <div class="collapsible-wrapper ${this._isCollapsed?"collapsed":""}">
          <div class="collapsible-content">
            <!-- Quick Tools -->
            <div class="action-row action-buttons">
              <button class="action-btn primary" @click=${()=>this._postMessage("openRules")}>
                <i class="codicon codicon-symbol-ruler"></i>
                <span>${this._t.rules||"Rules"}</span>
              </button>
              <button class="action-btn primary" @click=${()=>this._postMessage("openMcp")}>
                <i class="codicon codicon-plug"></i>
                <span>${this._t.mcp||"MCP"}</span>
              </button>
              <button class="action-btn primary" @click=${()=>this._postMessage("openBrowserAllowlist")}>
                <i class="codicon codicon-globe"></i>
                <span>${this._t.allowlist||"Allowlist"}</span>
              </button>
            </div>

            <!-- Recovery Actions -->
            <div class="action-row action-buttons">
              <button class="action-btn primary" 
                      @click=${()=>this._postMessage("restartLanguageServer")} 
                      data-tooltip="${this._t.restartServiceTooltip||"Restart the background Agent language server"}">
                <i class="codicon codicon-sync"></i>
                <span>Restart</span>
              </button>
              <button class="action-btn primary" 
                      @click=${()=>this._postMessage("restartUserStatusUpdater")} 
                      data-tooltip="${this._t.resetStatusTooltip||"Reset user subscription and quota refresh status"}">
                <i class="codicon codicon-refresh"></i>
                <span>Reset</span>
              </button>
              <button class="action-btn primary" 
                      @click=${()=>this._postMessage("reloadWindow")} 
                      data-tooltip="${this._t.reloadWindowTooltip||"Reload the entire window"}">
                <i class="codicon codicon-window"></i>
                <span>Reload</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="collapsible-wrapper ${this._isCollapsed?"collapsed":""}">
        <div class="collapsible-content">
          <!-- External Links (outside card) -->
          <div class="footer-links">
            <button class="link-btn" @click=${()=>this._openUrl(re)}>
              <i class="codicon codicon-bug"></i>
              <span>${this._t.reportIssue||"Feedback"}</span>
            </button>
            <button class="link-btn" @click=${()=>this._openUrl(ae)}>
              <i class="codicon codicon-star-full" style="color: #e3b341;"></i>
              <span>${this._t.giveStar||"Star"}</span>
            </button>
          </div>

          <div class="sidebar-tagline">For Antigravity. By Antigravity.</div>
        </div>
      </div>
    `}};a([p({type:Boolean})],I.prototype,"autoAcceptEnabled",2),a([$()],I.prototype,"_isCollapsed",2),I=a([f("sidebar-footer")],I);var et=class{constructor(){this._activeTarget=null;this._tooltipEl=this._createTooltipElement(),this._attachListeners()}_createTooltipElement(){let t=document.createElement("div");return t.className="global-tooltip",t.style.position="fixed",t.style.zIndex="10000",t.style.visibility="hidden",t.style.opacity="0",t.style.pointerEvents="none",t.style.transition="opacity 0.15s ease",document.body.appendChild(t),t}_attachListeners(){document.body.addEventListener("mouseover",this._handleMouseOver.bind(this)),document.body.addEventListener("mouseout",this._handleMouseOut.bind(this))}_handleMouseOver(t){let s=t.target.closest("[data-tooltip]");if(!s)return;let i=s.getAttribute("data-tooltip");i&&(this._hideTimeout&&(clearTimeout(this._hideTimeout),this._hideTimeout=void 0),this._activeTarget=s,this._showTooltip(i,s))}_handleMouseOut(t){let s=t.target.closest("[data-tooltip]");s&&s===this._activeTarget&&(this._hideTimeout=window.setTimeout(()=>{this._hideTooltip()},50))}_showTooltip(t,e){this._tooltipEl.textContent=t,this._tooltipEl.style.visibility="visible",this._tooltipEl.style.opacity="1";let s=e.getBoundingClientRect(),i=document.documentElement.clientWidth||document.body.clientWidth,n=s.top-8;this._tooltipEl.style.top=`${n}px`,this._tooltipEl.style.left="10px",this._tooltipEl.style.right="auto",this._tooltipEl.style.width="auto",this._tooltipEl.style.boxSizing="border-box",this._tooltipEl.style.maxWidth=`${i-20}px`,this._tooltipEl.style.transform="translateY(-100%)"}_hideTooltip(){this._tooltipEl.style.opacity="0",this._tooltipEl.style.visibility="hidden",this._activeTarget=null}};var _=class extends m{constructor(){super(...arguments);this._quotas=null;this._chartData=null;this._tasks={title:"Brain",stats:"Loading...",collapsed:!0,folders:[],loading:!0};this._contexts={title:"Code Tracker",stats:"Loading...",collapsed:!0,folders:[],loading:!0};this._gaugeStyle="semi-arc";this._user=null;this._tokenUsage=null;this._showUserInfoCard=!0;this._showCreditsCard=!0;this._cache=null;this._autoAcceptEnabled=!1;this._connectionStatus="detecting";this._failureReason=null;this._uiScale=1;this._vscode=acquireVsCodeApi();this._tooltipManager=null;this._resizeObserver=null;this._handleMessage=e=>{let s=e.data;s.type==="update"&&s.payload&&(this._applyState(s.payload),this._vscode.setState({payload:s.payload}))};this._handleFolderToggle=e=>{this._findTreeTitle(e)==="Brain"?this._vscode.postMessage({type:"toggleTask",taskId:e.detail.folderId}):this._vscode.postMessage({type:"toggleContext",contextId:e.detail.folderId})};this._handleFolderDelete=e=>{this._findTreeTitle(e)==="Brain"?this._vscode.postMessage({type:"deleteTask",taskId:e.detail.folderId}):this._vscode.postMessage({type:"deleteContext",contextId:e.detail.folderId})};this._handleFileClick=e=>{this._vscode.postMessage({type:"openFile",path:e.detail.path}),this.querySelectorAll(".file").forEach(n=>n.classList.remove("selected")),e.target.closest(".file")?.classList.add("selected")};this._handleFileDelete=e=>{this._vscode.postMessage({type:"deleteFile",path:e.detail.path})}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.vscodeApi=this._vscode;let e=this._vscode.getState();e?.payload&&this._applyState(e.payload),window.addEventListener("message",this._handleMessage),this.addEventListener("folder-toggle",this._handleFolderToggle),this.addEventListener("folder-delete",this._handleFolderDelete),this.addEventListener("file-click",this._handleFileClick),this.addEventListener("file-delete",this._handleFileDelete),this._vscode.postMessage({type:"webviewReady"}),this.style.display="flex",this.style.flexDirection="column",this.style.height="100vh",this._setupResizeObserver()}_setupResizeObserver(){let e=()=>{let s=document.body.clientWidth;this.querySelectorAll(".action-buttons").forEach(n=>{s<220?n.classList.add("single-column"):n.classList.remove("single-column")})};e(),this._resizeObserver=new ResizeObserver(()=>e()),this._resizeObserver.observe(document.body),this._tooltipManager=new et}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("message",this._handleMessage),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null)}_applyState(e){if(e.quotas&&(this._quotas=e.quotas),e.chart&&(this._chartData=e.chart),e.cache&&(this._cache=e.cache),e.tasks){let s=e.tasks;this._tasks={title:"Brain",stats:this._cache?.formattedBrain||`${s.folders?.length||0} Tasks`,collapsed:!s.expanded,folders:s.folders||[],loading:!1}}if(e.contexts){let s=e.contexts;this._contexts={title:"Code Tracker",stats:this._cache?.formattedConversations||`${s.folders?.length||0} Projects`,collapsed:!s.expanded,folders:s.folders||[],loading:!1}}e.gaugeStyle&&(this._gaugeStyle=e.gaugeStyle),e.user&&(this._user=e.user),e.tokenUsage&&(this._tokenUsage=e.tokenUsage),e.showUserInfoCard!==void 0&&(this._showUserInfoCard=e.showUserInfoCard),e.showCreditsCard!==void 0&&(this._showCreditsCard=e.showCreditsCard),e.autoAcceptEnabled!==void 0&&(this._autoAcceptEnabled=e.autoAcceptEnabled),e.connectionStatus&&(this._connectionStatus=e.connectionStatus),e.failureReason!==void 0&&(this._failureReason=e.failureReason),e.uiScale!==void 0&&(this._uiScale=e.uiScale,document.documentElement.style.setProperty("--antigravity-font-scale",this._uiScale.toString()))}_findTreeTitle(e){return e.target.closest("folder-tree")?.getAttribute("title")||""}_onToggleTasks(){this._vscode.postMessage({type:"toggleTasks"})}_onToggleContexts(){this._vscode.postMessage({type:"toggleProjects"})}render(){return c`
      <div class="scrollable-content" style="flex: 1; overflow-y: auto; overflow-x: hidden; min-height: 0;">
        ${this._connectionStatus==="detecting"?c`
          <div class="connection-hint info">
            <span class="codicon codicon-loading codicon-modifier-spin"></span>
            <span>Connecting to Antigravity service...</span>
          </div>
        `:u}
        ${this._connectionStatus==="failed"?c`
          <div class="connection-hint">
            <span class="codicon codicon-warning"></span>
            <span>
              ${this._failureReason==="no_process"?c`
                Antigravity IDE language server not running. Ensure Antigravity IDE is active.
              `:this._failureReason==="workspace_mismatch"?c`
                Wrong workspace detected. Reopen folder matching the Antigravity instance.
              `:this._failureReason==="auth_failed"?c`
                Authentication failed. Ensure you're logged into Antigravity IDE.
              `:this._failureReason==="no_port"?c`
                Language server found but port inaccessible.
              `:c`
                Local service not detected.
              `}
              Try 
              <a @click=${()=>this._vscode.postMessage({type:"runDiagnostics"})}>Run Diagnostics</a>, 
              <a @click=${()=>this._vscode.postMessage({type:"restartLanguageServer"})}>${window.__TRANSLATIONS__?.restartService||"Restart Service"}</a>, or 
              <a @click=${()=>this._vscode.postMessage({type:"reloadWindow"})}>${window.__TRANSLATIONS__?.reloadWindow||"Reload Window"}</a>.
            </span>
          </div>
        `:u}
        <quota-dashboard 
          .quotas=${this._quotas} 
          .gaugeStyle=${this._gaugeStyle}
        ></quota-dashboard>
        
        <usage-chart .data=${this._chartData}></usage-chart>
        
        ${this._showCreditsCard?c`
          <credits-bar
            .tokenUsage=${this._tokenUsage}
          ></credits-bar>
        `:u}
        
        ${this._showUserInfoCard?c`
          <user-info-card
            .user=${this._user}
          ></user-info-card>
        `:u}
        
        <folder-tree
          title="${window.__TRANSLATIONS__?.brain||"Brain"}"
          .stats=${this._tasks.stats}
          ?collapsed=${this._tasks.collapsed}
          ?loading=${this._tasks.loading}
          .folders=${this._tasks.folders}
          emptyText="${window.__TRANSLATIONS__?.noTasksFound||"No tasks found"}"
          @toggle=${this._onToggleTasks}
        ></folder-tree>
        
        <folder-tree
          title="${window.__TRANSLATIONS__?.codeTracker||"Code Tracker"}"
          .stats=${this._contexts.stats}
          ?collapsed=${this._contexts.collapsed}
          ?loading=${this._contexts.loading}
          .folders=${this._contexts.folders}
          emptyText="${window.__TRANSLATIONS__?.noCacheFound||"No code context cache"}"
          @toggle=${this._onToggleContexts}
        ></folder-tree>
      </div>

      <sidebar-footer 
        .autoAcceptEnabled=${this._autoAcceptEnabled}
        style="flex-shrink: 0; position: relative; z-index: 10;"
      ></sidebar-footer>

    `}};a([$()],_.prototype,"_quotas",2),a([$()],_.prototype,"_chartData",2),a([$()],_.prototype,"_tasks",2),a([$()],_.prototype,"_contexts",2),a([$()],_.prototype,"_gaugeStyle",2),a([$()],_.prototype,"_user",2),a([$()],_.prototype,"_tokenUsage",2),a([$()],_.prototype,"_showUserInfoCard",2),a([$()],_.prototype,"_showCreditsCard",2),a([$()],_.prototype,"_cache",2),a([$()],_.prototype,"_autoAcceptEnabled",2),a([$()],_.prototype,"_connectionStatus",2),a([$()],_.prototype,"_failureReason",2),a([$()],_.prototype,"_uiScale",2),_=a([f("sidebar-app")],_);document.addEventListener("contextmenu",o=>o.preventDefault());document.addEventListener("mouseover",o=>{let e=o.target.closest("[data-tooltip]");if(e){let s=e.getBoundingClientRect(),i=window.innerWidth,n=180;s.right+n>i?e.setAttribute("data-placement","right"):s.left-n<0?e.setAttribute("data-placement","left"):e.removeAttribute("data-placement")}});
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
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

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
