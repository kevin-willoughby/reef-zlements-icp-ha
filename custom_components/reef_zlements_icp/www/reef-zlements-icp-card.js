var jt=Object.defineProperty;var Bt=Object.getOwnPropertyDescriptor;var b=(n,e,t,s)=>{for(var r=s>1?void 0:s?Bt(e,t):e,i=n.length-1,o;i>=0;i--)(o=n[i])&&(r=(s?o(e,t,r):o(r))||r);return s&&r&&jt(e,t,r),r};var K=globalThis,J=K.ShadowRoot&&(K.ShadyCSS===void 0||K.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,rt=Symbol(),$t=new WeakMap,D=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==rt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(J&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=$t.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&$t.set(t,e))}return e}toString(){return this.cssText}},bt=n=>new D(typeof n=="string"?n:n+"",void 0,rt),nt=(n,...e)=>{let t=n.length===1?n[0]:e.reduce((s,r,i)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+n[i+1],n[0]);return new D(t,n,rt)},_t=(n,e)=>{if(J)n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),r=K.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=t.cssText,n.appendChild(s)}},it=J?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return bt(t)})(n):n;var{is:Vt,defineProperty:qt,getOwnPropertyDescriptor:Wt,getOwnPropertyNames:Ft,getOwnPropertySymbols:It,getPrototypeOf:Gt}=Object,X=globalThis,xt=X.trustedTypes,Kt=xt?xt.emptyScript:"",Jt=X.reactiveElementPolyfillSupport,z=(n,e)=>n,L={toAttribute(n,e){switch(e){case Boolean:n=n?Kt:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},Y=(n,e)=>!Vt(n,e),yt={attribute:!0,type:String,converter:L,reflect:!1,useDefault:!1,hasChanged:Y};Symbol.metadata??=Symbol("metadata"),X.litPropertyMetadata??=new WeakMap;var w=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=yt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),r=this.getPropertyDescriptor(e,s,t);r!==void 0&&qt(this.prototype,e,r)}}static getPropertyDescriptor(e,t,s){let{get:r,set:i}=Wt(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:r,set(o){let l=r?.call(this);i?.call(this,o),this.requestUpdate(e,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??yt}static _$Ei(){if(this.hasOwnProperty(z("elementProperties")))return;let e=Gt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(z("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(z("properties"))){let t=this.properties,s=[...Ft(t),...It(t)];for(let r of s)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,r]of t)this.elementProperties.set(s,r)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let r=this._$Eu(t,s);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let r of s)t.unshift(it(r))}else e!==void 0&&t.push(it(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _t(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,s);if(r!==void 0&&s.reflect===!0){let i=(s.converter?.toAttribute!==void 0?s.converter:L).toAttribute(t,s.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let s=this.constructor,r=s._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let i=s.getPropertyOptions(r),o=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:L;this._$Em=r;let l=o.fromAttribute(t,i.type);this[r]=l??this._$Ej?.get(r)??l,this._$Em=null}}requestUpdate(e,t,s,r=!1,i){if(e!==void 0){let o=this.constructor;if(r===!1&&(i=this[e]),s??=o.getPropertyOptions(e),!((s.hasChanged??Y)(i,t)||s.useDefault&&s.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:r,wrapped:i},o){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),i!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[r,i]of s){let{wrapped:o}=i,l=this[r];o!==!0||this._$AL.has(r)||l===void 0||this.C(r,void 0,i,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[z("elementProperties")]=new Map,w[z("finalized")]=new Map,Jt?.({ReactiveElement:w}),(X.reactiveElementVersions??=[]).push("2.1.2");var pt=globalThis,wt=n=>n,Q=pt.trustedTypes,At=Q?Q.createPolicy("lit-html",{createHTML:n=>n}):void 0,Mt="$lit$",k=`lit$${Math.random().toFixed(9).slice(2)}$`,Ot="?"+k,Xt=`<${Ot}>`,M=document,B=()=>M.createComment(""),V=n=>n===null||typeof n!="object"&&typeof n!="function",ut=Array.isArray,Yt=n=>ut(n)||typeof n?.[Symbol.iterator]=="function",ot=`[ 	
\f\r]`,j=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,kt=/-->/g,St=/>/g,P=RegExp(`>|${ot}(?:([^\\s"'>=/]+)(${ot}*=${ot}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Et=/'/g,Pt=/"/g,Tt=/^(?:script|style|textarea|title)$/i,mt=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),m=mt(1),T=mt(2),he=mt(3),O=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Ct=new WeakMap,C=M.createTreeWalker(M,129);function Rt(n,e){if(!ut(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return At!==void 0?At.createHTML(e):e}var Qt=(n,e)=>{let t=n.length-1,s=[],r,i=e===2?"<svg>":e===3?"<math>":"",o=j;for(let l=0;l<t;l++){let c=n[l],d,g,a=-1,h=0;for(;h<c.length&&(o.lastIndex=h,g=o.exec(c),g!==null);)h=o.lastIndex,o===j?g[1]==="!--"?o=kt:g[1]!==void 0?o=St:g[2]!==void 0?(Tt.test(g[2])&&(r=RegExp("</"+g[2],"g")),o=P):g[3]!==void 0&&(o=P):o===P?g[0]===">"?(o=r??j,a=-1):g[1]===void 0?a=-2:(a=o.lastIndex-g[2].length,d=g[1],o=g[3]===void 0?P:g[3]==='"'?Pt:Et):o===Pt||o===Et?o=P:o===kt||o===St?o=j:(o=P,r=void 0);let f=o===P&&n[l+1].startsWith("/>")?" ":"";i+=o===j?c+Xt:a>=0?(s.push(d),c.slice(0,a)+Mt+c.slice(a)+k+f):c+k+(a===-2?l:f)}return[Rt(n,i+(n[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},q=class n{constructor({strings:e,_$litType$:t},s){let r;this.parts=[];let i=0,o=0,l=e.length-1,c=this.parts,[d,g]=Qt(e,t);if(this.el=n.createElement(d,s),C.currentNode=this.el.content,t===2||t===3){let a=this.el.content.firstChild;a.replaceWith(...a.childNodes)}for(;(r=C.nextNode())!==null&&c.length<l;){if(r.nodeType===1){if(r.hasAttributes())for(let a of r.getAttributeNames())if(a.endsWith(Mt)){let h=g[o++],f=r.getAttribute(a).split(k),$=/([.?@])?(.*)/.exec(h);c.push({type:1,index:i,name:$[2],strings:f,ctor:$[1]==="."?lt:$[1]==="?"?ct:$[1]==="@"?dt:H}),r.removeAttribute(a)}else a.startsWith(k)&&(c.push({type:6,index:i}),r.removeAttribute(a));if(Tt.test(r.tagName)){let a=r.textContent.split(k),h=a.length-1;if(h>0){r.textContent=Q?Q.emptyScript:"";for(let f=0;f<h;f++)r.append(a[f],B()),C.nextNode(),c.push({type:2,index:++i});r.append(a[h],B())}}}else if(r.nodeType===8)if(r.data===Ot)c.push({type:2,index:i});else{let a=-1;for(;(a=r.data.indexOf(k,a+1))!==-1;)c.push({type:7,index:i}),a+=k.length-1}i++}}static createElement(e,t){let s=M.createElement("template");return s.innerHTML=e,s}};function U(n,e,t=n,s){if(e===O)return e;let r=s!==void 0?t._$Co?.[s]:t._$Cl,i=V(e)?void 0:e._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(n),r._$AT(n,t,s)),s!==void 0?(t._$Co??=[])[s]=r:t._$Cl=r),r!==void 0&&(e=U(n,r._$AS(n,e.values),r,s)),e}var at=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,r=(e?.creationScope??M).importNode(t,!0);C.currentNode=r;let i=C.nextNode(),o=0,l=0,c=s[0];for(;c!==void 0;){if(o===c.index){let d;c.type===2?d=new W(i,i.nextSibling,this,e):c.type===1?d=new c.ctor(i,c.name,c.strings,this,e):c.type===6&&(d=new ht(i,this,e)),this._$AV.push(d),c=s[++l]}o!==c?.index&&(i=C.nextNode(),o++)}return C.currentNode=M,r}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},W=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,r){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=U(this,e,t),V(e)?e===p||e==null||e===""?(this._$AH!==p&&this._$AR(),this._$AH=p):e!==this._$AH&&e!==O&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Yt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==p&&V(this._$AH)?this._$AA.nextSibling.data=e:this.T(M.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,r=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=q.createElement(Rt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===r)this._$AH.p(t);else{let i=new at(r,this),o=i.u(this.options);i.p(t),this.T(o),this._$AH=i}}_$AC(e){let t=Ct.get(e.strings);return t===void 0&&Ct.set(e.strings,t=new q(e)),t}k(e){ut(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,r=0;for(let i of e)r===t.length?t.push(s=new n(this.O(B()),this.O(B()),this,this.options)):s=t[r],s._$AI(i),r++;r<t.length&&(this._$AR(s&&s._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=wt(e).nextSibling;wt(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},H=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,r,i){this.type=1,this._$AH=p,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=p}_$AI(e,t=this,s,r){let i=this.strings,o=!1;if(i===void 0)e=U(this,e,t,0),o=!V(e)||e!==this._$AH&&e!==O,o&&(this._$AH=e);else{let l=e,c,d;for(e=i[0],c=0;c<i.length-1;c++)d=U(this,l[s+c],t,c),d===O&&(d=this._$AH[c]),o||=!V(d)||d!==this._$AH[c],d===p?e=p:e!==p&&(e+=(d??"")+i[c+1]),this._$AH[c]=d}o&&!r&&this.j(e)}j(e){e===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},lt=class extends H{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===p?void 0:e}},ct=class extends H{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==p)}},dt=class extends H{constructor(e,t,s,r,i){super(e,t,s,r,i),this.type=5}_$AI(e,t=this){if((e=U(this,e,t,0)??p)===O)return;let s=this._$AH,r=e===p&&s!==p||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,i=e!==p&&(s===p||r);r&&this.element.removeEventListener(this.name,this,s),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ht=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){U(this,e)}};var Zt=pt.litHtmlPolyfillSupport;Zt?.(q,W),(pt.litHtmlVersions??=[]).push("3.3.3");var Nt=(n,e,t)=>{let s=t?.renderBefore??e,r=s._$litPart$;if(r===void 0){let i=t?.renderBefore??null;s._$litPart$=r=new W(e.insertBefore(B(),i),i,void 0,t??{})}return r._$AI(n),r};var gt=globalThis,S=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Nt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return O}};S._$litElement$=!0,S.finalized=!0,gt.litElementHydrateSupport?.({LitElement:S});var te=gt.litElementPolyfillSupport;te?.({LitElement:S});(gt.litElementVersions??=[]).push("4.2.2");var Ut=n=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(n,e)}):customElements.define(n,e)};var ee={attribute:!0,type:String,converter:L,reflect:!1,hasChanged:Y},se=(n=ee,e,t)=>{let{kind:s,metadata:r}=t,i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),s==="setter"&&((n=Object.create(n)).wrapped=!0),i.set(t.name,n),s==="accessor"){let{name:o}=t;return{set(l){let c=e.get.call(this);e.set.call(this,l),this.requestUpdate(o,c,n,!0,l)},init(l){return l!==void 0&&this.C(o,void 0,n,l),l}}}if(s==="setter"){let{name:o}=t;return function(l){let c=this[o];e.call(this,l),this.requestUpdate(o,c,n,!0,l)}}throw Error("Unsupported decorator location: "+s)};function Z(n){return(e,t)=>typeof t=="object"?se(n,e,t):((s,r,i)=>{let o=r.hasOwnProperty(i);return r.constructor.createProperty(i,s),o?Object.getOwnPropertyDescriptor(r,i):void 0})(n,e,t)}function _(n){return Z({...n,state:!0,attribute:!1})}var Ht=["Base Parameters","Organics","Macro Elements","Trace Element","Nutrients","Pollutants"];function et(n,e,t,s=!1){if(n===null||e===null||t===null)return"unknown";if(n>=e&&n<=t)return"ok";if(s&&n<e)return"low";let r=t-e||Math.abs(t)||1;return(n<e?e-n:n-t)/r<=.25?"warn":"bad"}function re(n){return typeof n=="string"&&/^[\w\s%.,()#-]+$/.test(n)&&n.includes("%")?n:null}function ne(n,e){let s=n.split(",").map(l=>l.trim()).filter(l=>l&&!/deg$/.test(l)).map((l,c)=>{let d=l.match(/^(\w+)(?:\s+([\d.]+)%)?$/),g=d?d[1]:"",a=d&&d[2]!==void 0?Number(d[2]):c===0?0:100;return{color:g,at:a}}),r=l=>l==="green"?"ok":l==="yellow"?"warn":l==="red"?"bad":"unknown",i=s[0],o=s[s.length-1];for(let l of s)l.at<=e&&(i=l);for(let l=s.length-1;l>=0;l--)s[l].at>e&&(o=s[l]);return i.at>e?r(i.color):o.at<=e?r(o.color):e-i.at<=o.at-e?r(i.color):r(o.color)}function F(n){return n.gradient&&n.healthPct!==null?ne(n.gradient,n.healthPct):et(n.value,n.min,n.max,n.lod)}function x(n,e=5){return n===null||Number.isNaN(n)?"-":String(parseFloat(n.toPrecision(e)))}function R(n,e={day:"numeric",month:"short",year:"numeric"}){return(typeof n=="number"?new Date(n):new Date(n.length<=10?n+"T12:00:00":n)).toLocaleDateString(void 0,e)}function ie(n,e,t){if(!n)return t;let s=String(n),r=`ICP ${e??""} `;return e&&s.startsWith(r)?s.slice(r.length):s}function I(n){return typeof n=="number"&&Number.isFinite(n)?n:null}var v=class extends S{constructor(){super(...arguments);this._collapsed=new Set(["Pollutants"]);this._onlyOut=!1;this._range="all";this._series=null;this._seriesError="";this._hover=null;this._showAll=!1}setConfig(t){this._config=t,t.tank&&(this._tank=t.tank)}getCardSize(){return 12}static getStubConfig(){return{type:"custom:reef-zlements-icp-card"}}_elements(){let t=[];if(!this.hass)return t;for(let[s,r]of Object.entries(this.hass.states)){if(!r||!s.startsWith("sensor."))continue;let i=r.attributes;if(i.below_detection_limit===void 0||i.set_point===void 0||!i.group)continue;let o=r.state==="unknown"||r.state==="unavailable"?null:Number(r.state);t.push({id:s,name:ie(i.friendly_name,i.tank,s),symbol:String(i.symbol??""),group:String(i.group),tank:String(i.tank??""),unit:String(i.unit_of_measurement??""),value:o===null||Number.isNaN(o)?null:o,lod:!!i.below_detection_limit,min:I(i.set_point_min),max:I(i.set_point_max),desired:I(i.desired_value),setPoint:String(i.set_point??""),prevValue:I(i.previous_value),prevDate:i.previous_test_date??null,testDate:String(i.test_date??""),barcode:String(i.barcode??""),gradient:re(i.health_gradient),healthPct:I(i.health_position_pct)})}return t}_tanks(t){return[...new Set(t.map(s=>s.tank))].sort()}async _loadSeries(t){if(!(!this.hass||this._seriesFor===t)){this._seriesFor=t,this._series=null,this._seriesError="";try{let s=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:"2015-01-01T00:00:00Z",statistic_ids:[t],period:"day",types:["mean"]});if(this._seriesFor!==t)return;this._series=(s[t]??[]).filter(r=>r.mean!==null).map(r=>({t:r.start,v:r.mean})).sort((r,i)=>r.t-i.t)}catch(s){this._seriesFor===t&&(this._seriesError=String(s?.message??s))}}}_open(t){this._selected=t.id,this._hover=null,this._showAll=!1,this._loadSeries(t.id)}_back(){this._selected=void 0,this._seriesFor=void 0,this._series=null}render(){let t=this._elements();if(!this._config||!this.hass)return m``;if(!t.length)return m`<ha-card><div class="empty">No Reef Zlements ICP sensors found. Install and set up the
        <b>Reef Zlements ICP</b> integration (v0.1.1 or newer).</div></ha-card>`;let s=this._tanks(t),r=this._tank&&s.includes(this._tank)?this._tank:s[0],i=t.filter(o=>o.tank===r);if(this._selected){let o=i.find(l=>l.id===this._selected);if(o)return m`<ha-card>${this._detail(o)}</ha-card>`}return m`<ha-card>${this._overview(i,s,r)}</ha-card>`}_overview(t,s,r){let i=t.map(a=>F(a)),o=i.filter(a=>a==="warn"||a==="bad"||a==="low").length,l=i.filter(a=>a==="ok").length,c=t[0]?.testDate,d=new Map;for(let a of t){if(this._onlyOut){let h=F(a);if(h==="ok"||h==="unknown")continue}d.has(a.group)||d.set(a.group,[]),d.get(a.group).push(a)}let g=[...d.keys()].sort((a,h)=>{let f=Ht.indexOf(a),$=Ht.indexOf(h);return(f<0?99:f)-($<0?99:$)});return m`
      <div class="head">
        <div>
          <div class="title">${this._config?.title??"ICP"} · ${r}</div>
          <div class="sub">${c?"Tested "+R(c):""}</div>
        </div>
        <div class="chips">
          <span class="chip ok">${l} in range</span>
          <button class="chip ${o?"warn":"ok"} ${this._onlyOut?"on":""}"
            @click=${()=>this._onlyOut=!this._onlyOut}
            title="Show only elements outside their set point range">${o} outside</button>
        </div>
      </div>
      ${s.length>1?m`<div class="tabs">${s.map(a=>m`<button class=${a===r?"on":""}
            @click=${()=>this._tank=a}>${a}</button>`)}</div>`:p}
      <div class="row colhead"><span></span><span>Element</span><span class="targetcol">Target</span><span class="barhead">Health</span>
        <span class="valhead">Result</span><span class="prevcol">Previous</span><span class="deltacell">Change</span></div>
      <div class="cols">${g.map(a=>{let h=d.get(a).sort(($,E)=>$.name.localeCompare(E.name)),f=this._collapsed.has(a)&&!this._onlyOut;return m`
          <div class="group" @click=${()=>this._toggle(a)}>
            <span class="chev">${f?"\u25B8":"\u25BE"}</span>${a}<span class="count">${h.length}</span>
          </div>
          ${f?p:h.map($=>this._row($))}`})}</div>
    `}_toggle(t){let s=new Set(this._collapsed);s.has(t)?s.delete(t):s.add(t),this._collapsed=s}_delta(t){if(t.value===null||t.prevValue===null)return p;let s=t.value-t.prevValue;return Math.abs(s)<1e-9?m`<span class="delta">=</span>`:m`<span class="delta">${s>0?"\u25B2":"\u25BC"} ${x(Math.abs(s),3)}</span>`}_bar(t){if(t.gradient&&t.healthPct!==null){let l=Math.max(0,Math.min(100,t.healthPct));return m`<div class="hbar" style="background-image:linear-gradient(${t.gradient})">
        <div class="pin" style="left:${l}%"></div></div>`}if(t.min===null||t.max===null||t.value===null)return p;let s=t.max-t.min||Math.abs(t.max)||1,r=t.min-s*.6,i=t.max+s*.6,o=l=>Math.max(0,Math.min(100,(l-r)/(i-r)*100));return m`<div class="bar"><div class="band" style="left:${o(t.min)}%;width:${o(t.max)-o(t.min)}%"></div>
      <div class="mark ${F(t)}" style="left:${o(t.value)}%"></div></div>`}_row(t){let s=F(t);return m`
      <div class="row" @click=${()=>this._open(t)}>
        <span class="dot ${s}"></span>
        <span class="name">${t.name}<span class="sym">${t.symbol}</span>
          <span class="target">${t.setPoint?"Target "+t.setPoint:""}</span></span>
        <span class="targetcol">${t.setPoint}</span>
        ${this._bar(t)}
        <span class="val">${t.lod?"< LOD":x(t.value)}<span class="unit"> ${t.lod?"":t.unit}</span></span>
        <span class="prevcol" title=${t.prevDate?"Previous test "+R(t.prevDate):""}>${t.prevValue===null?"":t.lod&&t.prevValue===0?"< LOD":x(t.prevValue)+" "+t.unit}</span>
        <span class="deltacell">${this._delta(t)}</span>
      </div>`}_inRange(t){if(this._range==="all"||!t.length)return t;let s=t[t.length-1].t,r=this._range==="6m"?183:365;return t.filter(i=>i.t>=s-r*864e5)}_detail(t){let s=F(t),r=this._series?this._inRange(this._series):[],i=t.value!==null&&t.prevValue!==null?t.value-t.prevValue:null;return m`
      <div class="detail"><div class="dhead">
        <button class="back" @click=${()=>this._back()} title="Back">‹</button>
        <div>
          <div class="title">${t.name} <span class="sym">${t.symbol}</span></div>
          <div class="sub">${t.group} · tested ${R(t.testDate)}</div>
        </div>
      </div>
      <div class="big">
        <span class="dot ${s} lg"></span>
        <span class="bigval">${t.lod?"< LOD":x(t.value)}</span><span class="bigunit">${t.lod?"":t.unit}</span>
      </div>
      <div class="detailbar">${this._bar(t)}<div class="barlabels"><span>low</span><span>${t.setPoint?"target "+t.setPoint:""}</span><span>high</span></div></div>
      <div class="facts">
        <div><span class="k">Set point</span><span>${t.setPoint||"-"}</span></div>
        ${t.desired!==null?m`<div><span class="k">Desired</span><span>${x(t.desired)} ${t.unit}</span></div>`:p}
        <div><span class="k">Previous test</span><span>${t.prevValue===null?"-":m`${x(t.prevValue)} ${t.unit} <span class="sub">(${t.prevDate?R(t.prevDate):""})</span>`}</span></div>
        ${i!==null?m`<div><span class="k">Change</span><span>${i>0?"\u25B2":i<0?"\u25BC":"="}
          ${x(Math.abs(i),3)} ${t.unit}</span></div>`:p}
      </div>
      <div class="rangebtns">
        ${["6m","1y","all"].map(o=>m`<button class=${this._range===o?"on":""}
          @click=${()=>{this._range=o,this._hover=null}}>${o==="6m"?"6 months":o==="1y"?"1 year":"All"}</button>`)}
      </div>
      ${this._seriesError?m`<div class="empty">Couldn't load history: ${this._seriesError}</div>`:this._series===null?m`<div class="empty">Loading history…</div>`:r.length<2?m`<div class="empty">Not enough history yet (${r.length} test${r.length===1?"":"s"}).
                The integration is still backfilling, or statistics aren't imported.</div>`:m`${this._chart(t,r)}${this._table(t,r)}`}
      </div>
    `}_chart(t,s){let g=s.map(u=>u.v),a=Math.min(...g),h=Math.max(...g),f=h-a||Math.abs(h)||1;t.min!==null&&t.max!==null&&(t.max-t.min<=f*6?(a=Math.min(a,t.min),h=Math.max(h,t.max)):(a=Math.min(a,t.min),h=Math.max(h,Math.min(t.max,h+f*2))));let $=(h-a||1)*.1;a-=$,h+=$,g.every(u=>u>=0)&&a<0&&(a=0);let E=s[0].t,ft=s[s.length-1].t||E+1,N=u=>52+(u-E)/(ft-E||1)*574,A=u=>12+(1-(u-a)/(h-a))*228,Dt=Array.from({length:5},(u,y)=>a+(h-a)*y/4),vt=Array.from({length:5},(u,y)=>E+(ft-E)*y/4),zt=s.map((u,y)=>`${y?"L":"M"}${N(u.t).toFixed(1)},${A(u.v).toFixed(1)}`).join(" "),G=this._hover!==null?s[this._hover]:s[s.length-1],Lt=et(G.v,t.min,t.max,t.lod&&G.v===0),st=u=>Math.max(12,Math.min(240,A(u)));return m`
      <div class="hover"><span class="dot ${Lt}"></span><b>${x(G.v)} ${t.unit}</b>
        <span class="sub"> · ${R(G.t)}</span></div>
      <svg viewBox="0 0 ${640} ${270}" class="chart" @pointermove=${u=>this._onMove(u,s,N)}
        @pointerleave=${()=>this._hover=null}>
        ${t.min!==null&&t.max!==null?T`<rect x=${52} y=${st(t.max)} width=${574} height=${Math.max(0,st(t.min)-st(t.max))} class="bandrect"/>`:p}
        ${Dt.map(u=>T`<line x1=${52} x2=${626} y1=${A(u)} y2=${A(u)} class="grid"/>
          <text x=${46} y=${A(u)+4} class="ytxt" text-anchor="end">${x(u,3)}</text>`)}
        ${vt.map((u,y)=>T`<text x=${N(u)} y=${262} class="xtxt"
          text-anchor=${y===0?"start":y===vt.length-1?"end":"middle"}>${R(u,{month:"short",year:"2-digit"})}</text>`)}
        ${t.desired!==null&&t.desired>=a&&t.desired<=h?T`<line x1=${52} x2=${626} y1=${A(t.desired)} y2=${A(t.desired)} class="desired"/>`:p}
        <path d=${zt} class="line"/>
        ${s.map((u,y)=>T`<circle cx=${N(u.t)} cy=${A(u.v)} r=${y===(this._hover??s.length-1)?5:3}
          class="pt ${et(u.v,t.min,t.max)}"/>`)}
        ${this._hover!==null?T`<line x1=${N(s[this._hover].t)} x2=${N(s[this._hover].t)} y1=${12} y2=${240} class="cross"/>`:p}
      </svg>
      <div class="legend"><span class="swatch band"></span>Set point range${t.desired!==null?m` <span class="swatch des"></span>Desired`:p}</div>`}_onMove(t,s,r){let o=t.currentTarget.getBoundingClientRect(),l=(t.clientX-o.left)/o.width*640,c=0,d=1/0;s.forEach((g,a)=>{let h=Math.abs(r(g.t)-l);h<d&&(d=h,c=a)}),this._hover=c}_table(t,s){let r=[...s].reverse(),i=this._showAll?r:r.slice(0,8);return m`
      <div class="tbl">
        ${i.map(o=>{let l=s.indexOf(o),c=l>0?s[l-1].v:null,d=c===null?null:o.v-c;return m`<div class="trow"><span class="dot ${et(o.v,t.min,t.max)}"></span>
            <span class="tdate">${R(o.t)}</span>
            <span class="tval">${x(o.v)} ${t.unit}</span>
            <span class="delta">${d===null?"":Math.abs(d)<1e-9?"=":(d>0?"\u25B2 ":"\u25BC ")+x(Math.abs(d),3)}</span></div>`})}
        ${r.length>8?m`<button class="more" @click=${()=>this._showAll=!this._showAll}>
          ${this._showAll?"Show fewer":`Show all ${r.length} tests`}</button>`:p}
      </div>`}};v.styles=nt`
    :host { display: block; }
    ha-card { display: block; container-type: inline-size; padding: 12px 16px 16px; --ok: var(--success-color, #43a047); --warn: var(--warning-color, #ffa600); --bad: var(--error-color, #db4437); --low: #5c9ce6; }
    .group { break-after: avoid; break-inside: avoid; }
    .row { break-inside: avoid; }
    .detail { max-width: 980px; }
    .empty { padding: 24px 8px; color: var(--secondary-text-color); text-align: center; }
    .head, .dhead { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 8px; }
    .dhead { justify-content: flex-start; }
    .title { font-size: 1.25rem; font-weight: 500; }
    .sub { color: var(--secondary-text-color); font-size: .85rem; font-weight: 400; }
    .chips { display: flex; gap: 6px; }
    .chip { border: 1px solid var(--divider-color); background: none; color: var(--primary-text-color); border-radius: 14px; padding: 3px 10px; font-size: .8rem; font-family: inherit; }
    button.chip { cursor: pointer; }
    .chip.ok { border-color: var(--ok); } .chip.warn { border-color: var(--warn); }
    .chip.on { background: var(--warn); color: #000; }
    .tabs, .rangebtns { display: flex; gap: 6px; margin: 6px 0; }
    .tabs button, .rangebtns button, .more { border: 1px solid var(--divider-color); background: none; color: var(--primary-text-color); border-radius: 14px; padding: 3px 12px; cursor: pointer; font-family: inherit; font-size: .8rem; }
    .tabs button.on, .rangebtns button.on { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: var(--primary-color); }
    .group { margin-top: 10px; padding: 6px 0; font-weight: 500; border-bottom: 1px solid var(--divider-color); cursor: pointer; user-select: none; }
    .group .chev { display: inline-block; width: 1.1em; color: var(--secondary-text-color); }
    .group .count { color: var(--secondary-text-color); font-weight: 400; font-size: .8rem; margin-left: 8px; }
    .row { display: grid; grid-template-columns: 12px minmax(130px, 1.7fr) minmax(70px, 1fr) minmax(70px, auto) 58px; align-items: center; gap: 10px; padding: 8px 2px; cursor: pointer; border-bottom: 1px solid color-mix(in srgb, var(--divider-color) 50%, transparent); }
    .row:hover { background: color-mix(in srgb, var(--primary-color) 7%, transparent); }
    .name { min-width: 0; overflow-wrap: anywhere; line-height: 1.25; font-weight: 600; }
    .target { display: block; color: var(--secondary-text-color); font-size: .7rem; margin-top: 1px; font-weight: 400; }
    .hbar { position: relative; height: 8px; border-radius: 4px; }
    .pin { position: absolute; top: -4px; width: 4px; height: 16px; margin-left: -2px; border-radius: 2px; background: var(--primary-text-color); box-shadow: 0 0 0 1.5px var(--card-background-color, #fff); }
    .detailbar { margin: 10px 4px 6px; }
    .detailbar .hbar { height: 12px; border-radius: 6px; }
    .detailbar .pin { top: -5px; height: 22px; width: 5px; margin-left: -2.5px; }
    .barlabels { display: flex; justify-content: space-between; color: var(--secondary-text-color); font-size: .7rem; margin-top: 8px; }
    .sym { color: var(--primary-color); font-size: .75rem; margin-left: 6px; font-weight: 500; }
    .val { text-align: right; font-variant-numeric: tabular-nums; font-weight: 500; white-space: nowrap; }
    .unit { color: var(--secondary-text-color); font-weight: 400; font-size: .8rem; }
    .deltacell { text-align: right; }
    .delta { color: var(--secondary-text-color); font-size: .75rem; font-variant-numeric: tabular-nums; margin-left: auto; }
    .dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; background: var(--disabled-text-color, #999); }
    .dot.ok { background: var(--ok); } .dot.warn { background: var(--warn); } .dot.bad { background: var(--bad); } .dot.low { background: var(--low); }
    .dot.lg { width: 16px; height: 16px; }
    .bar { position: relative; height: 6px; border-radius: 3px; background: color-mix(in srgb, var(--divider-color) 70%, transparent); }
    .bar .band { position: absolute; top: 0; bottom: 0; background: color-mix(in srgb, var(--ok) 35%, transparent); border-radius: 3px; }
    .bar .mark { position: absolute; top: -3px; width: 4px; height: 12px; margin-left: -2px; border-radius: 2px; background: var(--disabled-text-color, #999); }
    .mark.ok { background: var(--ok); } .mark.warn { background: var(--warn); } .mark.bad { background: var(--bad); } .mark.low { background: var(--low); }
    .back { border: none; background: none; font-size: 2rem; line-height: 1; cursor: pointer; color: var(--primary-text-color); padding: 0 8px 4px 0; }
    .big { display: flex; align-items: baseline; gap: 10px; margin: 6px 0 2px; }
    .bigval { font-size: 2.4rem; font-weight: 500; font-variant-numeric: tabular-nums; }
    .bigunit { color: var(--secondary-text-color); }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 6px 16px; margin: 8px 0 10px; }
    .facts .k { display: block; color: var(--secondary-text-color); font-size: .75rem; }
    .chart { width: 100%; height: auto; touch-action: none; }
    .bandrect { fill: color-mix(in srgb, var(--ok) 20%, transparent); }
    .grid { stroke: var(--divider-color); stroke-width: 1; }
    .ytxt, .xtxt { fill: var(--secondary-text-color); font-size: 11px; }
    .line { fill: none; stroke: var(--primary-color); stroke-width: 2; stroke-linejoin: round; }
    .pt { fill: var(--primary-color); stroke: var(--card-background-color, #fff); stroke-width: 1.5; }
    .pt.ok { fill: var(--ok); } .pt.warn { fill: var(--warn); } .pt.bad { fill: var(--bad); } .pt.low { fill: var(--low); }
    .desired { stroke: var(--ok); stroke-dasharray: 4 4; stroke-width: 1; }
    .cross { stroke: var(--secondary-text-color); stroke-dasharray: 3 3; stroke-width: 1; }
    .hover { margin: 4px 0; min-height: 1.4em; display: flex; align-items: center; gap: 8px; }
    .legend { display: flex; align-items: center; gap: 6px; color: var(--secondary-text-color); font-size: .75rem; }
    .swatch { display: inline-block; width: 14px; height: 8px; margin-left: 8px; }
    .swatch.band { background: color-mix(in srgb, var(--ok) 35%, transparent); margin-left: 0; }
    .swatch.des { border-top: 1px dashed var(--ok); height: 0; }
    .tbl { margin-top: 12px; }
    .trow { display: grid; grid-template-columns: 12px 1fr auto 70px; gap: 10px; align-items: center; padding: 5px 2px; border-bottom: 1px solid color-mix(in srgb, var(--divider-color) 50%, transparent); }
    .tval { font-variant-numeric: tabular-nums; font-weight: 500; text-align: right; }
    .more { margin-top: 8px; }
    .targetcol, .prevcol, .colhead { display: none; }
    .colhead { color: var(--secondary-text-color); font-size: .75rem; text-transform: uppercase; letter-spacing: .04em; cursor: default; border-bottom: 1px solid var(--divider-color); }
    .colhead:hover { background: none; }
    .colhead .targetcol, .colhead .prevcol { font-size: .75rem; }
    .valhead { text-align: right; }
    .targetcol { color: var(--secondary-text-color); font-size: .85rem; }
    .prevcol { text-align: right; color: var(--secondary-text-color); font-size: .9rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
    @container (min-width: 820px) {
      .row { grid-template-columns: 12px minmax(220px, 1.5fr) minmax(130px, .9fr) minmax(200px, 2fr) 130px 130px 80px; gap: 16px; }
      .targetcol, .prevcol { display: block; }
      .colhead { display: grid; padding: 10px 2px 6px; }
      .target { display: none; }
      .row .bar { display: block; }
      .name { white-space: nowrap; }
    }
    @media (max-width: 480px) { .row { grid-template-columns: 12px 1fr auto 52px; } .row .bar { display: none; } }
  `,b([Z({attribute:!1})],v.prototype,"hass",2),b([_()],v.prototype,"_config",2),b([_()],v.prototype,"_tank",2),b([_()],v.prototype,"_selected",2),b([_()],v.prototype,"_collapsed",2),b([_()],v.prototype,"_onlyOut",2),b([_()],v.prototype,"_range",2),b([_()],v.prototype,"_series",2),b([_()],v.prototype,"_seriesError",2),b([_()],v.prototype,"_hover",2),b([_()],v.prototype,"_showAll",2),v=b([Ut("reef-zlements-icp-card")],v);window.customCards=window.customCards||[];window.customCards.push({type:"reef-zlements-icp-card",name:"Reef Zlements ICP",description:"Latest ICP results by group; click an element for the previous test and a trend line."});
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
