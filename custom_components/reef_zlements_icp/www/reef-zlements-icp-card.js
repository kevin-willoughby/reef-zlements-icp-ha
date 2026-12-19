var Vt=Object.defineProperty;var Bt=Object.getOwnPropertyDescriptor;var b=(n,e,t,s)=>{for(var r=s>1?void 0:s?Bt(e,t):e,i=n.length-1,o;i>=0;i--)(o=n[i])&&(r=(s?o(e,t,r):o(r))||r);return s&&r&&Vt(e,t,r),r};var J=globalThis,X=J.ShadowRoot&&(J.ShadyCSS===void 0||J.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,nt=Symbol(),$t=new WeakMap,z=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==nt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(X&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=$t.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&$t.set(t,e))}return e}toString(){return this.cssText}},_t=n=>new z(typeof n=="string"?n:n+"",void 0,nt),it=(n,...e)=>{let t=n.length===1?n[0]:e.reduce((s,r,i)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+n[i+1],n[0]);return new z(t,n,nt)},xt=(n,e)=>{if(X)n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),r=J.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=t.cssText,n.appendChild(s)}},ot=X?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return _t(t)})(n):n;var{is:Wt,defineProperty:qt,getOwnPropertyDescriptor:Ft,getOwnPropertyNames:It,getOwnPropertySymbols:Gt,getPrototypeOf:Kt}=Object,Y=globalThis,yt=Y.trustedTypes,Jt=yt?yt.emptyScript:"",Xt=Y.reactiveElementPolyfillSupport,H=(n,e)=>n,j={toAttribute(n,e){switch(e){case Boolean:n=n?Jt:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},Q=(n,e)=>!Wt(n,e),wt={attribute:!0,type:String,converter:j,reflect:!1,useDefault:!1,hasChanged:Q};Symbol.metadata??=Symbol("metadata"),Y.litPropertyMetadata??=new WeakMap;var w=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=wt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),r=this.getPropertyDescriptor(e,s,t);r!==void 0&&qt(this.prototype,e,r)}}static getPropertyDescriptor(e,t,s){let{get:r,set:i}=Ft(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:r,set(o){let a=r?.call(this);i?.call(this,o),this.requestUpdate(e,a,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??wt}static _$Ei(){if(this.hasOwnProperty(H("elementProperties")))return;let e=Kt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(H("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(H("properties"))){let t=this.properties,s=[...It(t),...Gt(t)];for(let r of s)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,r]of t)this.elementProperties.set(s,r)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let r=this._$Eu(t,s);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let r of s)t.unshift(ot(r))}else e!==void 0&&t.push(ot(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return xt(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,s);if(r!==void 0&&s.reflect===!0){let i=(s.converter?.toAttribute!==void 0?s.converter:j).toAttribute(t,s.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let s=this.constructor,r=s._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let i=s.getPropertyOptions(r),o=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:j;this._$Em=r;let a=o.fromAttribute(t,i.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,s,r=!1,i){if(e!==void 0){let o=this.constructor;if(r===!1&&(i=this[e]),s??=o.getPropertyOptions(e),!((s.hasChanged??Q)(i,t)||s.useDefault&&s.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:r,wrapped:i},o){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),i!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[r,i]of s){let{wrapped:o}=i,a=this[r];o!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,i,a)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[H("elementProperties")]=new Map,w[H("finalized")]=new Map,Xt?.({ReactiveElement:w}),(Y.reactiveElementVersions??=[]).push("2.1.2");var ut=globalThis,kt=n=>n,Z=ut.trustedTypes,At=Z?Z.createPolicy("lit-html",{createHTML:n=>n}):void 0,Ot="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,Tt="?"+S,Yt=`<${Tt}>`,M=document,V=()=>M.createComment(""),B=n=>n===null||typeof n!="object"&&typeof n!="function",mt=Array.isArray,Qt=n=>mt(n)||typeof n?.[Symbol.iterator]=="function",at=`[ 	
\f\r]`,L=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,St=/-->/g,Et=/>/g,P=RegExp(`>|${at}(?:([^\\s"'>=/]+)(${at}*=${at}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Pt=/'/g,Ct=/"/g,Rt=/^(?:script|style|textarea|title)$/i,gt=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),m=gt(1),T=gt(2),pe=gt(3),O=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Mt=new WeakMap,C=M.createTreeWalker(M,129);function Nt(n,e){if(!mt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return At!==void 0?At.createHTML(e):e}var Zt=(n,e)=>{let t=n.length-1,s=[],r,i=e===2?"<svg>":e===3?"<math>":"",o=L;for(let a=0;a<t;a++){let c=n[a],d,f,l=-1,h=0;for(;h<c.length&&(o.lastIndex=h,f=o.exec(c),f!==null);)h=o.lastIndex,o===L?f[1]==="!--"?o=St:f[1]!==void 0?o=Et:f[2]!==void 0?(Rt.test(f[2])&&(r=RegExp("</"+f[2],"g")),o=P):f[3]!==void 0&&(o=P):o===P?f[0]===">"?(o=r??L,l=-1):f[1]===void 0?l=-2:(l=o.lastIndex-f[2].length,d=f[1],o=f[3]===void 0?P:f[3]==='"'?Ct:Pt):o===Ct||o===Pt?o=P:o===St||o===Et?o=L:(o=P,r=void 0);let u=o===P&&n[a+1].startsWith("/>")?" ":"";i+=o===L?c+Yt:l>=0?(s.push(d),c.slice(0,l)+Ot+c.slice(l)+S+u):c+S+(l===-2?a:u)}return[Nt(n,i+(n[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},W=class n{constructor({strings:e,_$litType$:t},s){let r;this.parts=[];let i=0,o=0,a=e.length-1,c=this.parts,[d,f]=Zt(e,t);if(this.el=n.createElement(d,s),C.currentNode=this.el.content,t===2||t===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(r=C.nextNode())!==null&&c.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let l of r.getAttributeNames())if(l.endsWith(Ot)){let h=f[o++],u=r.getAttribute(l).split(S),$=/([.?@])?(.*)/.exec(h);c.push({type:1,index:i,name:$[2],strings:u,ctor:$[1]==="."?ct:$[1]==="?"?dt:$[1]==="@"?ht:U}),r.removeAttribute(l)}else l.startsWith(S)&&(c.push({type:6,index:i}),r.removeAttribute(l));if(Rt.test(r.tagName)){let l=r.textContent.split(S),h=l.length-1;if(h>0){r.textContent=Z?Z.emptyScript:"";for(let u=0;u<h;u++)r.append(l[u],V()),C.nextNode(),c.push({type:2,index:++i});r.append(l[h],V())}}}else if(r.nodeType===8)if(r.data===Tt)c.push({type:2,index:i});else{let l=-1;for(;(l=r.data.indexOf(S,l+1))!==-1;)c.push({type:7,index:i}),l+=S.length-1}i++}}static createElement(e,t){let s=M.createElement("template");return s.innerHTML=e,s}};function N(n,e,t=n,s){if(e===O)return e;let r=s!==void 0?t._$Co?.[s]:t._$Cl,i=B(e)?void 0:e._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(n),r._$AT(n,t,s)),s!==void 0?(t._$Co??=[])[s]=r:t._$Cl=r),r!==void 0&&(e=N(n,r._$AS(n,e.values),r,s)),e}var lt=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,r=(e?.creationScope??M).importNode(t,!0);C.currentNode=r;let i=C.nextNode(),o=0,a=0,c=s[0];for(;c!==void 0;){if(o===c.index){let d;c.type===2?d=new q(i,i.nextSibling,this,e):c.type===1?d=new c.ctor(i,c.name,c.strings,this,e):c.type===6&&(d=new pt(i,this,e)),this._$AV.push(d),c=s[++a]}o!==c?.index&&(i=C.nextNode(),o++)}return C.currentNode=M,r}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},q=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,r){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=N(this,e,t),B(e)?e===p||e==null||e===""?(this._$AH!==p&&this._$AR(),this._$AH=p):e!==this._$AH&&e!==O&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Qt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==p&&B(this._$AH)?this._$AA.nextSibling.data=e:this.T(M.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,r=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=W.createElement(Nt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===r)this._$AH.p(t);else{let i=new lt(r,this),o=i.u(this.options);i.p(t),this.T(o),this._$AH=i}}_$AC(e){let t=Mt.get(e.strings);return t===void 0&&Mt.set(e.strings,t=new W(e)),t}k(e){mt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,r=0;for(let i of e)r===t.length?t.push(s=new n(this.O(V()),this.O(V()),this,this.options)):s=t[r],s._$AI(i),r++;r<t.length&&(this._$AR(s&&s._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=kt(e).nextSibling;kt(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},U=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,r,i){this.type=1,this._$AH=p,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=p}_$AI(e,t=this,s,r){let i=this.strings,o=!1;if(i===void 0)e=N(this,e,t,0),o=!B(e)||e!==this._$AH&&e!==O,o&&(this._$AH=e);else{let a=e,c,d;for(e=i[0],c=0;c<i.length-1;c++)d=N(this,a[s+c],t,c),d===O&&(d=this._$AH[c]),o||=!B(d)||d!==this._$AH[c],d===p?e=p:e!==p&&(e+=(d??"")+i[c+1]),this._$AH[c]=d}o&&!r&&this.j(e)}j(e){e===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ct=class extends U{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===p?void 0:e}},dt=class extends U{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==p)}},ht=class extends U{constructor(e,t,s,r,i){super(e,t,s,r,i),this.type=5}_$AI(e,t=this){if((e=N(this,e,t,0)??p)===O)return;let s=this._$AH,r=e===p&&s!==p||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,i=e!==p&&(s===p||r);r&&this.element.removeEventListener(this.name,this,s),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},pt=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){N(this,e)}};var te=ut.litHtmlPolyfillSupport;te?.(W,q),(ut.litHtmlVersions??=[]).push("3.3.3");var Ut=(n,e,t)=>{let s=t?.renderBefore??e,r=s._$litPart$;if(r===void 0){let i=t?.renderBefore??null;s._$litPart$=r=new q(e.insertBefore(V(),i),i,void 0,t??{})}return r._$AI(n),r};var ft=globalThis,E=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ut(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return O}};E._$litElement$=!0,E.finalized=!0,ft.litElementHydrateSupport?.({LitElement:E});var ee=ft.litElementPolyfillSupport;ee?.({LitElement:E});(ft.litElementVersions??=[]).push("4.2.2");var Dt=n=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(n,e)}):customElements.define(n,e)};var se={attribute:!0,type:String,converter:j,reflect:!1,hasChanged:Q},re=(n=se,e,t)=>{let{kind:s,metadata:r}=t,i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),s==="setter"&&((n=Object.create(n)).wrapped=!0),i.set(t.name,n),s==="accessor"){let{name:o}=t;return{set(a){let c=e.get.call(this);e.set.call(this,a),this.requestUpdate(o,c,n,!0,a)},init(a){return a!==void 0&&this.C(o,void 0,n,a),a}}}if(s==="setter"){let{name:o}=t;return function(a){let c=this[o];e.call(this,a),this.requestUpdate(o,c,n,!0,a)}}throw Error("Unsupported decorator location: "+s)};function tt(n){return(e,t)=>typeof t=="object"?re(n,e,t):((s,r,i)=>{let o=r.hasOwnProperty(i);return r.constructor.createProperty(i,s),o?Object.getOwnPropertyDescriptor(r,i):void 0})(n,e,t)}function _(n){return tt({...n,state:!0,attribute:!1})}var zt=["Base Parameters","Organics","Macro Elements","Trace Element","Nutrients","Pollutants"];function st(n,e,t,s=!1){if(n===null||e===null||t===null)return"unknown";if(n>=e&&n<=t)return"ok";if(s&&n<e)return"low";let r=t-e||Math.abs(t)||1;return(n<e?e-n:n-t)/r<=.25?"warn":"bad"}function ne(n){return typeof n=="string"&&/^[\w\s%.,()#-]+$/.test(n)&&n.includes("%")?n:null}function ie(n,e){let s=n.split(",").map(a=>a.trim()).filter(a=>a&&!/deg$/.test(a)).map((a,c)=>{let d=a.match(/^(\w+)(?:\s+([\d.]+)%)?$/),f=d?d[1]:"",l=d&&d[2]!==void 0?Number(d[2]):c===0?0:100;return{color:f,at:l}}),r=a=>a==="green"?"ok":a==="yellow"?"warn":a==="red"?"bad":"unknown",i=s[0],o=s[s.length-1];for(let a of s)a.at<=e&&(i=a);for(let a=s.length-1;a>=0;a--)s[a].at>e&&(o=s[a]);return i.at>e?r(i.color):o.at<=e?r(o.color):e-i.at<=o.at-e?r(i.color):r(o.color)}function F(n){return n.gradient&&n.healthPct!==null?ie(n.gradient,n.healthPct):st(n.value,n.min,n.max,n.lod)}function x(n,e=5){return n===null||Number.isNaN(n)?"-":String(parseFloat(n.toPrecision(e)))}function k(n,e={day:"numeric",month:"short",year:"numeric"}){return(typeof n=="number"?new Date(n):new Date(n.length<=10?n+"T12:00:00":n)).toLocaleDateString(void 0,e)}function oe(n,e,t){if(!n)return t;let s=String(n),r=`ICP ${e??""} `;return e&&s.startsWith(r)?s.slice(r.length):s}function I(n){return typeof n=="number"&&Number.isFinite(n)?n:null}var v=class extends E{constructor(){super(...arguments);this._collapsed=new Set(["Pollutants"]);this._onlyOut=!1;this._range="all";this._series=null;this._seriesError="";this._hover=null;this._showAll=!1;this._refreshing=!1;this._refreshError="";this._hostW=800}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(t=>{let s=Math.round(t[0].contentRect.width);s&&Math.abs(s-this._hostW)>8&&(this._hostW=s)}),this._ro.observe(this)}disconnectedCallback(){this._ro?.disconnect(),super.disconnectedCallback()}setConfig(t){this._config=t,t.tank&&(this._tank=t.tank)}getCardSize(){return 12}static getStubConfig(){return{type:"custom:reef-zlements-icp-card"}}_elements(){let t=[];if(!this.hass)return t;for(let[s,r]of Object.entries(this.hass.states)){if(!r||!s.startsWith("sensor."))continue;let i=r.attributes;if(i.below_detection_limit===void 0||i.set_point===void 0||!i.group)continue;let o=r.state==="unknown"||r.state==="unavailable"?null:Number(r.state);t.push({id:s,name:oe(i.friendly_name,i.tank,s),symbol:String(i.symbol??""),group:String(i.group),tank:String(i.tank??""),unit:String(i.unit_of_measurement??""),value:o===null||Number.isNaN(o)?null:o,lod:!!i.below_detection_limit,min:I(i.set_point_min),max:I(i.set_point_max),desired:I(i.desired_value),setPoint:String(i.set_point??""),prevValue:I(i.previous_value),prevDate:i.previous_test_date??null,testDate:String(i.test_date??""),barcode:String(i.barcode??""),gradient:ne(i.health_gradient),histId:String(i.history_statistic_id??s),lastChecked:i.last_checked??null,healthPct:I(i.health_position_pct)})}return t}_tanks(t){return[...new Set(t.map(s=>s.tank))].sort()}async _loadSeries(t){if(!(!this.hass||this._seriesFor===t)){this._seriesFor=t,this._series=null,this._seriesError="";try{let s=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:"2015-01-01T00:00:00Z",statistic_ids:[t],period:"day",types:["mean"]});if(this._seriesFor!==t)return;this._series=(s[t]??[]).filter(r=>r.mean!==null).map(r=>({t:r.start,v:r.mean})).sort((r,i)=>r.t-i.t)}catch(s){this._seriesFor===t&&(this._seriesError=String(s?.message??s))}}}_refreshEntity(){return Object.values(this.hass?.states??{}).find(t=>t&&t.entity_id.startsWith("button.")&&t.attributes.icp_refresh)?.entity_id}async _refresh(){let t=this._refreshEntity();if(!(!t||!this.hass||this._refreshing)){this._refreshing=!0,this._refreshError="";try{await this.hass.callService("button","press",{entity_id:t}),this._seriesFor=void 0}catch(s){this._refreshError=String(s?.message??s)}finally{this._refreshing=!1}}}_refreshButton(t){return this._refreshEntity()?m`<button class="refresh" ?disabled=${this._refreshing} @click=${()=>this._refresh()}
      title="Check the Reef Zlements site for new results">${this._refreshing?"Checking\u2026":"\u21BB Refresh"}</button>
      ${t?m`<span class="sub checked">checked ${k(t,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</span>`:p}
      ${this._refreshError?m`<span class="sub err">${this._refreshError}</span>`:p}`:p}_open(t){this._selected=t.id,this._hover=null,this._showAll=!1,this._loadSeries(t.histId)}_back(){this._selected=void 0,this._seriesFor=void 0,this._series=null}render(){let t=this._elements();if(!this._config||!this.hass)return m``;if(!t.length)return m`<ha-card><div class="empty">No Reef Zlements ICP sensors found. Install and set up the
        <b>Reef Zlements ICP</b> integration (v0.1.1 or newer).</div></ha-card>`;let s=this._tanks(t),r=this._tank&&s.includes(this._tank)?this._tank:s[0],i=t.filter(o=>o.tank===r);if(this._selected){let o=i.find(a=>a.id===this._selected);if(o)return m`<ha-card>${this._detail(o)}</ha-card>`}return m`<ha-card>${this._overview(i,s,r)}</ha-card>`}_overview(t,s,r){let i=t.map(l=>F(l)),o=i.filter(l=>l==="warn"||l==="bad"||l==="low").length,a=i.filter(l=>l==="ok").length,c=t[0]?.testDate,d=new Map;for(let l of t){if(this._onlyOut){let h=F(l);if(h==="ok"||h==="unknown")continue}d.has(l.group)||d.set(l.group,[]),d.get(l.group).push(l)}let f=[...d.keys()].sort((l,h)=>{let u=zt.indexOf(l),$=zt.indexOf(h);return(u<0?99:u)-($<0?99:$)});return m`
      <div class="head">
        <div>
          <div class="title">${this._config?.title??"ICP"} · ${r}</div>
          <div class="sub">${c?"Tested "+k(c):""}</div>
        </div>
        <div class="chips">
          ${this._refreshButton(t[0]?.lastChecked??null)}
          <span class="chip ok">${a} in range</span>
          <button class="chip ${o?"warn":"ok"} ${this._onlyOut?"on":""}"
            @click=${()=>this._onlyOut=!this._onlyOut}
            title="Show only elements outside their set point range">${o} outside</button>
        </div>
      </div>
      ${s.length>1?m`<div class="tabs">${s.map(l=>m`<button class=${l===r?"on":""}
            @click=${()=>this._tank=l}>${l}</button>`)}</div>`:p}
      <div class="row colhead"><span></span><span class="namehead">Element</span><span class="targetcol">Target</span><span class="barhead">Health</span>
        <span class="valhead">Result</span><span class="prevcol">Previous</span><span class="deltacell">Change</span></div>
      <div class="cols">${f.map(l=>{let h=d.get(l).sort(($,G)=>$.name.localeCompare(G.name)),u=this._collapsed.has(l)&&!this._onlyOut;return m`
          <div class="group" @click=${()=>this._toggle(l)}>
            <span class="chev">${u?"\u25B8":"\u25BE"}</span>${l}<span class="count">${h.length}</span>
          </div>
          ${u?p:h.map($=>this._row($))}`})}</div>
    `}_toggle(t){let s=new Set(this._collapsed);s.has(t)?s.delete(t):s.add(t),this._collapsed=s}_delta(t){if(t.value===null||t.prevValue===null)return p;let s=t.value-t.prevValue;return Math.abs(s)<1e-9?m`<span class="delta">=</span>`:m`<span class="delta">${s>0?"\u25B2":"\u25BC"} ${x(Math.abs(s),3)}</span>`}_bar(t){if(t.gradient&&t.healthPct!==null){let a=Math.max(0,Math.min(100,t.healthPct));return m`<div class="hbar" style="background-image:linear-gradient(${t.gradient})">
        <div class="pin" style="left:${a}%"></div></div>`}if(t.min===null||t.max===null||t.value===null)return p;let s=t.max-t.min||Math.abs(t.max)||1,r=t.min-s*.6,i=t.max+s*.6,o=a=>Math.max(0,Math.min(100,(a-r)/(i-r)*100));return m`<div class="bar"><div class="band" style="left:${o(t.min)}%;width:${o(t.max)-o(t.min)}%"></div>
      <div class="mark ${F(t)}" style="left:${o(t.value)}%"></div></div>`}_row(t){let s=F(t);return m`
      <div class="row" @click=${()=>this._open(t)}>
        <span class="dot ${s}"></span>
        <span class="name">${t.name}<span class="sym">${t.symbol}</span>
          <span class="target">${t.setPoint?"Target "+t.setPoint:""}</span></span>
        <span class="targetcol">${t.setPoint}</span>
        ${this._bar(t)}
        <span class="val">${t.lod?"< LOD":x(t.value)}<span class="unit"> ${t.lod?"":t.unit}</span></span>
        <span class="prevcol ${t.prevValue===null?"none":""}" title=${t.prevDate?"Previous test "+k(t.prevDate):""}>${t.prevValue===null?"":t.lod&&t.prevValue===0?"< LOD":x(t.prevValue)+" "+t.unit}<span class="pd">${t.prevDate?" \xB7 "+k(t.prevDate,{day:"numeric",month:"short"}):""}</span></span>
        <span class="deltacell">${this._delta(t)}</span>
      </div>`}_inRange(t){if(this._range==="all"||!t.length)return t;let s=t[t.length-1].t,r=this._range==="6m"?183:365;return t.filter(i=>i.t>=s-r*864e5)}_detail(t){let s=F(t),r=this._series?this._inRange(this._series):[],i=t.value!==null&&t.prevValue!==null?t.value-t.prevValue:null;return m`
      <div class="detail"><div class="dhead">
        <button class="back" @click=${()=>this._back()} title="Back">‹</button>
        <div>
          <div class="title">${t.name} <span class="sym">${t.symbol}</span></div>
          <div class="sub">${t.group} · tested ${k(t.testDate)}</div>
        </div>
      </div>
      <div class="dgrid">
        <div class="dleft">
          <div class="big">
            <span class="dot ${s} lg"></span>
            <span class="bigval">${t.lod?"< LOD":x(t.value)}</span><span class="bigunit">${t.lod?"":t.unit}</span>
          </div>
          <div class="detailbar">${this._bar(t)}<div class="barlabels"><span>low</span><span>${t.setPoint?"target "+t.setPoint:""}</span><span>high</span></div></div>
          <div class="facts">
            <div><span class="k">Set point</span><span>${t.setPoint||"-"}</span></div>
            ${t.desired!==null?m`<div><span class="k">Desired</span><span>${x(t.desired)} ${t.unit}</span></div>`:p}
            <div><span class="k">Previous test</span><span>${t.prevValue===null?"-":m`${x(t.prevValue)} ${t.unit} <span class="sub">(${t.prevDate?k(t.prevDate):""})</span>`}</span></div>
            ${i!==null?m`<div><span class="k">Change</span><span>${i>0?"\u25B2":i<0?"\u25BC":"="}
              ${x(Math.abs(i),3)} ${t.unit}</span></div>`:p}
          </div>
        </div>
        <div class="dright">
          <div class="rangebtns">
            ${["6m","1y","all"].map(o=>m`<button class=${this._range===o?"on":""}
              @click=${()=>{this._range=o,this._hover=null}}>${o==="6m"?"6 months":o==="1y"?"1 year":"All"}</button>`)}
          </div>
          ${this._seriesError?m`<div class="empty">Couldn't load history: ${this._seriesError}</div>`:this._series===null?m`<div class="empty">Loading history…</div>`:r.length<2?m`<div class="empty">Not enough history yet (${r.length} test${r.length===1?"":"s"}).
                    The integration is still backfilling, or statistics aren't imported.</div>`:this._chart(t,r)}
        </div>
      </div>
      ${r.length>=2?this._table(t,r):p}
      </div>
    `}_chart(t,s){let r=this._hostW>=820,i=Math.max(320,r?this._hostW-380-32-40:this._hostW-40),o=r?360:270,a=52,c=14,d=12,f=30,l=s.map(g=>g.v),h=Math.min(...l),u=Math.max(...l),$=u-h||Math.abs(u)||1;t.min!==null&&t.max!==null&&(t.max-t.min<=$*6?(h=Math.min(h,t.min),u=Math.max(u,t.max)):(h=Math.min(h,t.min),u=Math.max(u,Math.min(t.max,u+$*2))));let G=(u-h||1)*.1;h-=G,u+=G,l.every(g=>g>=0)&&h<0&&(h=0);let D=s[0].t,vt=s[s.length-1].t||D+1,R=g=>a+(g-D)/(vt-D||1)*(i-a-c),A=g=>d+(1-(g-h)/(u-h))*(o-d-f),Ht=Array.from({length:5},(g,y)=>h+(u-h)*y/4),bt=Array.from({length:5},(g,y)=>D+(vt-D)*y/4),jt=s.map((g,y)=>`${y?"L":"M"}${R(g.t).toFixed(1)},${A(g.v).toFixed(1)}`).join(" "),K=this._hover!==null?s[this._hover]:s[s.length-1],Lt=st(K.v,t.min,t.max,t.lod&&K.v===0),rt=g=>Math.max(d,Math.min(o-f,A(g)));return m`
      <div class="hover"><span class="dot ${Lt}"></span><b>${x(K.v)} ${t.unit}</b>
        <span class="sub"> · ${k(K.t)}</span></div>
      <svg viewBox="0 0 ${i} ${o}" class="chart" @pointermove=${g=>this._onMove(g,s,R,i)}
        @pointerleave=${()=>this._hover=null}>
        ${t.min!==null&&t.max!==null?T`<rect x=${a} y=${rt(t.max)} width=${i-a-c} height=${Math.max(0,rt(t.min)-rt(t.max))} class="bandrect"/>`:p}
        ${Ht.map(g=>T`<line x1=${a} x2=${i-c} y1=${A(g)} y2=${A(g)} class="grid"/>
          <text x=${a-6} y=${A(g)+4} class="ytxt" text-anchor="end">${x(g,3)}</text>`)}
        ${bt.map((g,y)=>T`<text x=${R(g)} y=${o-8} class="xtxt"
          text-anchor=${y===0?"start":y===bt.length-1?"end":"middle"}>${k(g,{month:"short",year:"2-digit"})}</text>`)}
        ${t.desired!==null&&t.desired>=h&&t.desired<=u?T`<line x1=${a} x2=${i-c} y1=${A(t.desired)} y2=${A(t.desired)} class="desired"/>`:p}
        <path d=${jt} class="line"/>
        ${s.map((g,y)=>T`<circle cx=${R(g.t)} cy=${A(g.v)} r=${y===(this._hover??s.length-1)?5:3}
          class="pt ${st(g.v,t.min,t.max)}"/>`)}
        ${this._hover!==null?T`<line x1=${R(s[this._hover].t)} x2=${R(s[this._hover].t)} y1=${d} y2=${o-f} class="cross"/>`:p}
      </svg>
      <div class="legend"><span class="swatch band"></span>Set point range${t.desired!==null?m` <span class="swatch des"></span>Desired`:p}</div>`}_onMove(t,s,r,i){let a=t.currentTarget.getBoundingClientRect(),c=(t.clientX-a.left)/a.width*i,d=0,f=1/0;s.forEach((l,h)=>{let u=Math.abs(r(l.t)-c);u<f&&(f=u,d=h)}),this._hover=d}_table(t,s){let r=[...s].reverse(),i=this._showAll?r:r.slice(0,10);return m`
      <div class="tbl">
        <div class="trow thead"><span></span><span>Test date</span><span class="tval">Result</span><span class="tprev">Previous</span><span class="delta">Change</span></div>
        ${i.map(o=>{let a=s.indexOf(o),c=a>0?s[a-1].v:null,d=c===null?null:o.v-c;return m`<div class="trow"><span class="dot ${st(o.v,t.min,t.max)}"></span>
            <span class="tdate">${k(o.t)}</span>
            <span class="tval">${x(o.v)} ${t.unit}</span>
            <span class="tprev">${c===null?"":x(c)+" "+t.unit}</span>
            <span class="delta">${d===null?"":Math.abs(d)<1e-9?"=":(d>0?"\u25B2 ":"\u25BC ")+x(Math.abs(d),3)}</span></div>`})}
        ${r.length>10?m`<button class="more" @click=${()=>this._showAll=!this._showAll}>
          ${this._showAll?"Show fewer":`Show all ${r.length} tests`}</button>`:p}
      </div>`}};v.styles=it`
    :host { display: block; }
    ha-card { display: block; container-type: inline-size; padding: 12px 16px 16px; --ok: var(--success-color, #43a047); --warn: var(--warning-color, #ffa600); --bad: var(--error-color, #db4437); --low: #5c9ce6; }
    .group { break-after: avoid; break-inside: avoid; }
    .row { break-inside: avoid; }
    .detail { max-width: 980px; }
    .tprev { display: none; text-align: right; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .thead { color: var(--secondary-text-color); font-size: .75rem; text-transform: uppercase; letter-spacing: .04em; display: none !important; }
    .empty { padding: 24px 8px; color: var(--secondary-text-color); text-align: center; }
    .head, .dhead { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 8px; }
    .dhead { justify-content: flex-start; }
    .title { font-size: 1.25rem; font-weight: 500; }
    .sub { color: var(--secondary-text-color); font-size: .85rem; font-weight: 400; }
    .chips { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: flex-end; }
    .refresh { border: 1px solid var(--primary-color); background: none; color: var(--primary-color); border-radius: 14px; padding: 3px 12px; cursor: pointer; font-family: inherit; font-size: .8rem; }
    .refresh:disabled { opacity: .6; cursor: default; }
    .checked { margin-right: 6px; }
    .err { color: var(--error-color, #db4437); }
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
    .name { min-width: 0; overflow-wrap: break-word; line-height: 1.25; font-weight: 600; }
    .sym { white-space: nowrap; }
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
    .pd { display: none; }
    .colhead { color: var(--secondary-text-color); font-size: .75rem; text-transform: uppercase; letter-spacing: .04em; cursor: default; border-bottom: 1px solid var(--divider-color); }
    .colhead:hover { background: none; }
    .colhead .targetcol, .colhead .prevcol { font-size: .75rem; }
    .valhead { text-align: right; }
    .targetcol { color: var(--secondary-text-color); font-size: .85rem; }
    .prevcol { text-align: right; color: var(--secondary-text-color); font-size: .9rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
    @container (min-width: 820px) {
      .detail { max-width: none; }
      .dgrid { display: grid; grid-template-columns: 380px minmax(0, 1fr); gap: 32px; align-items: start; }
      .dleft .facts { grid-template-columns: 1fr 1fr; }
      .dright .rangebtns { margin-top: 0; }
      .trow { grid-template-columns: 12px 1fr 170px 170px 100px; gap: 16px; }
      .tprev { display: block; }
      .thead { display: grid !important; }
      /* wide order: Element | Result | Previous | Change | Target | Health (DOM order is kept for the narrow layout) */
      .row { grid-template-columns: 12px minmax(220px, 1.1fr) 150px 150px 90px minmax(130px, .8fr) minmax(200px, 1.6fr); gap: 16px; }
      .name, .namehead { order: 1; }
      .val, .valhead { order: 2; }
      .prevcol { order: 3; }
      .deltacell { order: 4; text-align: right; }
      .targetcol { order: 5; padding-left: 24px; }
      .row .bar, .row .hbar, .barhead { order: 6; }
      .targetcol, .prevcol { display: block; }
      .colhead { display: grid; padding: 10px 2px 6px; }
      .target { display: none; }
      .row .bar { display: block; }
      .name { white-space: nowrap; }
    }
    /* phone / narrow card: name, value and change on one line, the health bar full width underneath */
    @container (max-width: 560px) {
      .row { grid-template-columns: 12px minmax(0, 1fr) auto 64px; column-gap: 10px; row-gap: 8px; padding: 10px 2px; }
      .row .hbar, .row .bar { grid-column: 2 / -1; order: 9; }
      .val { text-align: right; line-height: 1.15; }
      .prevcol { display: block; grid-column: 2 / -1; order: 8; text-align: left; font-size: .75rem; margin-top: -2px; }
      .prevcol::before { content: "Previous "; }
      .prevcol .pd { display: inline; }
      .prevcol.none { display: none; }
      .val .unit { display: block; font-size: .72rem; }
      .row { grid-template-columns: 12px minmax(0, 1fr) auto auto; }
      .head { flex-wrap: wrap; }
    }
  `,b([tt({attribute:!1})],v.prototype,"hass",2),b([_()],v.prototype,"_config",2),b([_()],v.prototype,"_tank",2),b([_()],v.prototype,"_selected",2),b([_()],v.prototype,"_collapsed",2),b([_()],v.prototype,"_onlyOut",2),b([_()],v.prototype,"_range",2),b([_()],v.prototype,"_series",2),b([_()],v.prototype,"_seriesError",2),b([_()],v.prototype,"_hover",2),b([_()],v.prototype,"_showAll",2),b([_()],v.prototype,"_refreshing",2),b([_()],v.prototype,"_refreshError",2),b([_()],v.prototype,"_hostW",2),v=b([Dt("reef-zlements-icp-card")],v);window.customCards=window.customCards||[];window.customCards.push({type:"reef-zlements-icp-card",name:"Reef Zlements ICP",description:"Latest ICP results by group; click an element for the previous test and a trend line."});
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
