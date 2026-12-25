/* alev: ThreeUI Community (HalftoneFlow), MIT, github.com/MengTo/threeui */
(()=>{const s=document.createElement("style");s.textContent=".threeui-background{position:absolute;inset:0;width:100%;height:100%;overflow:hidden}.threeui-background canvas{display:block;width:100%;height:100%}";document.head.append(s)})();
(()=>{var d,be,tt,P,K,V,xe,z,we,Q,X,nt,U=Symbol.for("pv"),j={},q=[],ot=/^m(i|n|o|s|text|space)$/,ee=Array.isArray,te=q.slice,N=Object.assign;function R(e){e&&e.parentNode&&e.remove()}function G(e,t,n){var o,i,r,l={},s=arguments.length;for(r in t)r=="key"?o=t[r]:r=="ref"&&typeof e!="function"?i=t[r]:l[r]=t[r];return s>2&&(l.children=s>3?te.call(arguments,2):n),I(e,l,o,i,null)}function I(e,t,n,o,i){var r={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:U,__v:i||++be,__i:-1,__u:0};return!i&&d.vnode&&d.vnode(r),r}function E(e){return e.children}function T(e,t){this.props=e,this.context=t,this.__g=0}function F(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&F(e.__,e.__i+1)}function ve(e){(8&e.__g||(e.__g|=8,P.push(e),V++))&&K==d.debounceRendering||((K=d.debounceRendering)||queueMicrotask)(ke)}function ke(){try{for(var e,t,n,o,i,r,l,s=1;P.length;)if(d.__k&&d.__k(),P.length>s&&P.sort(xe),e=P.shift(),s=P.length,e&&8&e.__g&&(i=e.__P)&&(o=(t=e.__v).__e,r=[],l=[],(n=N({constructor:U},t)).__v=t.__v+1,d.vnode&&d.vnode(n),oe(i,n,t,e.__n,i.namespaceURI,32&t.__u?[o]:null,r,o||F(t),32&t.__u,l),n.__v=t.__v,n.__.__k[n.__i]=n,Pe(r,n,l),t.__=t.__e=null,n.__e!=o))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(c){return c&&(n.__e=c.__e)})}finally{(V=P.length)&&(K||queueMicrotask)(ke)}}function Se(e,t,n,o,i,r,l,s,c,_,u){var g,p,a,f,y,h,v,m=o.__k||q;for(ee(t)||(t=[t]),c=rt(n,t,m,c,h=t.length),g=0;g<h;g++)(a=n.__k[g])!=null&&(p=~a.__i&&m[a.__i]||j,a.__i=g,v=oe(e,a,p,i,r,l,s,c,_,u),f=a.__e,(p.ref!=a.ref||8&p.__u)&&(p.ref&&re(p.ref,null,a,p),a.ref&&u.push(a.ref,a.__c||f,a)),y=y||f,!(4&a.__u)||a.__v&&c&&c==p.__e&&typeof a.type=="function"?typeof a.type=="function"&&v!==void 0?c=v:f&&(c=f.nextSibling):c=Ee(a,c,e,!p.__v),p.__&&(p.__=p.__e=null),a.__u&=-21);return n.__e=y,c}function rt(e,t,n,o,i){var r,l,s,c,_,u,g,p,a,f=n.length,y=f,h=0,v=0,m=e.__k=Array(i);for(r=0;r<i;r++)(l=t[r])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l!="object"||l.constructor===String?l=m[r]=I(null,l):ee(l)?l=m[r]=I(E,{children:l}):l.constructor===U&&l.__b?l=m[r]=I(l.type,l.props,l.key,l.ref,l.__v):m[r]=l,c=r+h,l.__=e,l.__b=e.__b+1,s=null,~(_=l.__i=it(l,n,c,y))&&(y--,(s=n[_])&&(s.__u|=2)),s&&s.__v?(l.__u|=16,_==c-1?h--:_==c+1?h++:_!=c&&(_>c?h--:h++,v=1)):(~_||(i>f?h--:i<f&&h++),typeof l.type!="function"&&(l.__u|=4))):m[r]=null;if(v){for(u=[],g=[],r=0;r<i;r++)if((l=m[r])&&16&l.__u){for(h=0,p=u.length;h<p;)u[a=h+p>>1]<l.__i?h=a+1:p=a;u[h]=l.__i,g[r]=h+1}for(h=u.length;r--;)g[r]&&(g[r]==h?h--:m[r].__u|=4)}if(y)for(r=0;r<f;r++)!(s=n[r])||2&s.__u||(s.__e==o&&(o=F(s)),ie(s,s));return o}function Ee(e,t,n,o){var i,r,l,s,c;if(typeof e.type=="function"){if(e.props.__P)return t;if(i=e.__k)for(r=0;r<i.length;r++)(l=i[r])&&(l.__=e,t=Ee(l,t,n,!1));return t}for(t&&!t.parentNode&&(t=F(e))&&!t.parentNode&&(t=null),s=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(s!=c&&(!o&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function ne(e,t){return t=t||[],e!=null&&typeof e!="boolean"&&(ee(e)?e.some(function(n){ne(n,t)}):t.push(e)),t}function it(e,t,n,o){var i,r=e.key,l=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&r==null||c&&r==s.key&&l==s.type)return n;if(o>(c?1:0)){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&r==s.key&&l==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&r==s.key&&l==s.type)return i}return-1}function ye(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function $(e,t,n,o,i){var r,l;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||ye(e.style,t);if(n)for(t in n)o&&n[t]===o[t]||ye(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof o=="function"||(l=X[t]||(X[t]=at(t)),(e.__a||(e.__a={}))[t]=Q,r=t!=(t=t.replace(we,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,l,r):e.removeEventListener(t,l,r));else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function at(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[z]==null)t[z]=Q++;else if(t[z]<this.__a[e])return;return n(d.event?d.event(t):t)}}}function oe(e,t,n,o,i,r,l,s,c,_){var u,g,p,a,f,y,h,v,m,x,b,Z,de,he,A,me,C,L,S=t.type;if(t.constructor!==U)return null;128&n.__u&&(c=32&n.__u,u=n.__c.__z)&&(t.__u|=c,g=r=[],u.nodeType==8?s=B(u,r):r.push(u),s=r[0]||s),(u=d.__b)&&u(t);e:if(typeof S=="function"){p=l.length;try{if(v=t.props,m=(u=S.prototype)&&u.render,x=(u=S.contextType)&&o[u.__c],b=u?x?x.props.value:u.__:o,(a=n.__c)?(t.__c=a,2&a.__g&&(a.__g|=1)):(m?t.__c=a=new S(v,b):(t.__c=a=new T(v,b),a.constructor=S,a.render=lt),x&&x.sub(a),a.state||(a.state={}),a.__n=o,a.__g|=8,a.__h=[],a.__k=[]),m&&(a.__s||(a.__s=a.state),S.getDerivedStateFromProps&&(a.__s==a.state&&(a.__s=N({},a.__s)),N(a.__s,S.getDerivedStateFromProps(v,a.__s)))),f=a.props,y=a.state,a.__v=t,n.__c){if(v!==f&&m&&!S.getDerivedStateFromProps&&a.componentWillReceiveProps&&a.componentWillReceiveProps(v,b),t.__v==n.__v&&!(8&a.__g)||!(4&a.__g)&&a.shouldComponentUpdate&&a.shouldComponentUpdate(v,a.__s,b)===!1){t.__v!=n.__v&&(a.props=v,a.state=a.__s,a.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(k){k&&(k.__=t)}),q.push.apply(a.__h,a.__k),a.__k=[],a.__h.length&&l.push(a),s=F(n);break e}a.componentWillUpdate&&a.componentWillUpdate(v,a.__s,b),m&&a.componentDidUpdate&&a.__h.push(function(){a.componentDidUpdate(f,y,h)})}else m&&!S.getDerivedStateFromProps&&a.componentWillMount&&a.componentWillMount(),m&&a.componentDidMount&&a.__h.push(a.componentDidMount);a.context=b,a.props=v,a.__P=e,a.__g&=-5,Z=d.__r,de=m?1:25;do a.__g&=-9,Z&&Z(t),u=a.render(a.props,a.state=a.__s,a.context);while(8&a.__g&&--de);m&&(q.push.apply(a.__h,a.__k),a.__k=[]),a.state=a.__s,a.getChildContext&&(o=N({},o,a.getChildContext())),m&&n.__c&&a.getSnapshotBeforeUpdate&&(h=a.getSnapshotBeforeUpdate(f,y)),he=u&&u.type===E&&u.key==null?u.props.children:u,v.__P&&(u=s,i=(e=v.__P).namespaceURI,c=r=null,n.props&&n.props.__P!=e&&(n.__k.some(function(k){k&&ie(k,k)}),n.__k=null),s=n.__k&&F(n,0)),s=Se(e,he,t,n,o,i,r,l,s,c,_),v.__P&&(t.__e=null,s=u),t.__u&=-161,g&&g.some(R),a.__h.length&&l.push(a),1&a.__g&&(a.__g&=-4)}catch(k){if(l.length=p,t.__v=null,c||r)if(k&&k.then){if(t.__u|=128|c,r){for(~(C=r.indexOf(s||void 0))||(C=r.length);(L=r[C-1])&&L.nodeType==8;)C--;for(;C<r.length;C++)if(L=r[C])if(r[C]=null,A){if(L==me)break}else{if(L.nodeType!=8)break;L.data.startsWith("$s")&&(me=B(A=L))}}if(!A){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;A=s}(u=B(A=t.__c.__z||(t.__c.__z=A)))?(t.__e=A,s=u):t.__e=s,s=s&&s.nextSibling}else r&&r.some(R);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(ge){ge&&(ge.__=t)}),k&&k.then||Ce(t),(u=n.__c)&&u.__v!=t&&((t.__c=u).__v=t),d.__e(k,t,n)}}else s=t.__e=st(n.__e,t,n,o,i,r,l,c,_,e);return(u=d.diffed)&&u(t),s}function B(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function Ce(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Ce))}function Pe(e,t,n){for(var o=0;o<n.length;)re(n[o++],n[o++],n[o++]);d.__c&&d.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(r){r.call(i)})}catch(r){d.__e(r,i.__v)}})}function st(e,t,n,o,i,r,l,s,c,_){var u,g,p,a,f,y,h,v,m=n.props||j,x=t.props,b=t.type;if(b=="svg"?i="http://www.w3.org/2000/svg":b=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),r){for(u=0;u<r.length;u++)if((f=r[u])&&(b?f.localName==b:f.nodeType==3)){e=f,r[u]=null;break}}if(!e){if(v=_.ownerDocument||document,!b)return v.createTextNode(x);e=v.createElementNS(i,b,x.is?x:_),s&&(d.__m&&d.__m(t,r),s=!1),r=null}if(b){if(_=b=="template"&&e.content||e,r=b=="textarea"&&x.defaultValue!=null?null:r&&te.call(_.childNodes),!s&&r)for(m={},u=0;u<e.attributes.length;u++)m[(f=e.attributes[u]).name]=f.value;for(u in m)f=m[u],u=="dangerouslySetInnerHTML"?p=f:u=="children"||u in x||u=="value"&&"defaultValue"in x||u=="checked"&&"defaultChecked"in x||$(e,u,null,f,i);for(u in x)f=x[u],u=="children"?a=f:u=="dangerouslySetInnerHTML"?g=f:u=="value"?y=f:u=="checked"?h=f:s&&typeof f!="function"||m[u]===f||$(e,u,f,m[u],i);g?(s||p&&(g.__html==p.__html||g.__html==e.innerHTML)||(e.innerHTML=g.__html),t.__k=[]):(p&&(e.textContent=""),(b=="foreignObject"||i=="http://www.w3.org/1998/Math/MathML"&&ot.test(b))&&(i="http://www.w3.org/1999/xhtml"),Se(_,a,t,n,o,i,r,l,r?r[0]:n.__k&&F(n,0),s,c),r&&r.some(R)),s&&b!="textarea"||(u="value",b=="progress"&&y==null?e.removeAttribute(u):y==null||y===e[u]&&(b!="progress"||y)||$(e,u,y,m[u],i),u="checked",h!=null&&h!=e[u]&&$(e,u,h,m[u],i))}else m===x||s&&e.data==x||(e.data=x);return e}function re(e,t,n,o){try{typeof e=="function"?t?t.__x=e(t)||1:o&&(o=o.__c||o.__e)&&(t=o.__x)&&(o.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(i){d.__e(i,n)}}function ie(e,t,n){var o,i,r,l;if(d.unmount&&d.unmount(e),!(o=e.ref)||o.current&&o.current!=e.__e||re(o,null,t,e),o=e.__c){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(s){d.__e(s,t)}o.__P=o.__n=null}if(o=e.__k)for(l=0;l<o.length;l++)o[l]&&ie(o[l],t,typeof e.type!="function"||n&&!e.props.__P);n||((o=e.__c)&&(o=o.__z)&&(i=B(o,r=[]))&&(o==e.__e&&r.some(R),R(i),R(o)),R(e.__e)),e.__e=e.__c=e.__=null}function lt(e,t,n){return this.constructor(e,n)}function ae(e,t){var n,o,i,r;d.__&&d.__(e,t),t.nodeType==9&&(t=t.documentElement),o=(n=e&&32&e.__u)?null:t.__k,t.__k=I(E,{children:[e]}),i=[],r=[],oe(t,t.__k,o||j,j,t.namespaceURI,o?null:t.firstChild?te.call(t.childNodes):null,i,o?o.__e:t.firstChild,n,r),Pe(i,t.__k,r),t.__k.props.children=null}d={__e:function(e,t,n,o){for(var i,r,l;t=t.__;)if((i=t.__c)&&(t=i.__v)&&!(1&i.__g)){i.__g|=4;try{if((l=(r=i.constructor)&&r.getDerivedStateFromError)&&i.setState(r.getDerivedStateFromError(e)),i.componentDidCatch&&(i.componentDidCatch(e,o||{}),l=1),l&&8&i.__g)return void(i.__g|=2)}catch(s){e=s}}throw V=0,e}},be=0,tt=function(e){return e!=null&&e.constructor===U},T.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=N({},this.state)),typeof e=="function"&&(e=e(N({},n),this.props)),e&&(N(n,e),this.__v&&(t&&this.__k.push(t),ve(this)))},T.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),ve(this))},T.prototype.render=E,P=[],V=0,xe=function(e,t){return e.__v.__b-t.__v.__b},z=Symbol(),we=/(PointerCapture)$|Capture$/i,Q=0,X={},nt=0;var He,W,Te,ut=Object.is,Ae=0,We=[],Y=[],w=d,Le=w.__r,Re=w.diffed,Ne=w.__c,Fe=w.unmount;function ct(e){var t=He++;w.__h&&w.__h(W,t,Ae||e),Ae=0;var n=W.__H||(W.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function le(e,t){var n=ct(7);return pt(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Ie(e){for(var t,n=[],o=function(){try{O(t)}catch(i){e?w.__e(i,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw i},n.push(t))}};t=Y.shift();)o();Y=n}function _t(){var e;do for(Ie(1);e=We.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(O),t.__h.some(se),t.__h=[]}catch(n){t.__h=[],w.__e(n,e.__v)}}while(Y.length)}w.__k=Ie,w.__r=function(e){Le&&Le(e);var t=e.__c,n=t.__H;n&&(W==t?t.__h=[]:(n.__h.some(O),n.__h.some(se)),n.__h=[],n.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})),W=t,He=0},w.diffed=function(e){Re&&Re(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&De(We.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),W=null},w.__c=function(e,t){t.some(function(n){try{n.__h.some(O),n.__h=n.__h.filter(function(o){return!o.__||se(o)})}catch(o){n.__h=[function(){throw o}]}}),Ne&&Ne(e,t)},w.unmount=function(e){Fe&&Fe(e);var t,n,o=e.__c;o&&o.__H&&(o.__H.__.some(function(i){try{if(i.__P&&i.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}i.__P=n,De(Y.push(i))}else O(i)}catch(r){t=r}}),o.__H=void 0,t&&w.__e(t,o.__v))};var Me=typeof requestAnimationFrame=="function";function ft(e){var t=function(){clearTimeout(n),Me&&cancelAnimationFrame(o),setTimeout(e)},n=setTimeout(t,35),o=Me&&requestAnimationFrame(t)}function De(e){e!=1&&Te==w.requestAnimationFrame||((Te=w.requestAnimationFrame)||ft)(_t)}function O(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function se(e){e.__c=e.__()}function pt(e,t){return!e||e.length!=t.length||t.some(function(n,o){return!ut(n,e[o])})}var Ue=Object.assign;var mt=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var gt=Symbol.for("react.element"),vt=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,yt=/[A-Z0-9]/g,bt=typeof document<"u";var xt=function(e){return/fil|che|rad/.test(e)};function ze(e,t,n){return t.__k==null&&(t.textContent=""),ae(e,t),typeof n=="function"&&n(),e?e.__c:null}T.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(T.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var Oe=d.event;d.event=function(e){return Oe&&(e=Oe(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var wt={configurable:!0,get:function(){return this.class}},$e=d.vnode;d.vnode=function(e){if(typeof e.type=="string")(function(o){var i=o.props,r=o.type,l={},s=r.indexOf("-")==-1;for(var c in i){var _=i[c];if(!(c=="value"&&"defaultValue"in i&&_==null||bt&&c=="children"&&r=="noscript"||c=="class"||c=="className")){if(c=="style"&&_&&_.constructor==Object){var u=void 0;for(var g in _)typeof _[g]!="number"||mt.test(g)||(u||(u=_=Ue({},_)),_[g]+="px")}else if(c=="defaultValue"&&"value"in i&&i.value==null)c="value";else if(c=="download"&&_===!0)_="";else if(c=="translate"&&_==="no")_=!1;else if(c[0]=="o"&&c[1]=="n"){var p=c.toLowerCase();p=="ondoubleclick"?c="ondblclick":p!="onchange"||r!="input"&&r!="textarea"||xt(i.type)?p=="onfocus"?c="onfocusin":p=="onblur"&&(c="onfocusout"):p=c="oninput",p=="oninput"&&l[c=p]&&(c="oninputCapture")}else s&&c!="children"&&vt.test(c)?c=c.replace(yt,"-$&").toLowerCase():_===null&&(_=void 0);l[c]=_}}r=="select"&&(function(a,f){var y=f.defaultValue!=null?f.defaultValue:f.multiple&&Array.isArray(f.value)?f.value:null;y!=null&&(f.value=ne(a.children).forEach(function(h){h.props.selected=f.multiple?y.indexOf(h.props.value)!=-1:y==h.props.value}))})(i,l),i.class&&!i.className?(l.class=i.class,Object.defineProperty(l,"className",wt)):i.className&&(l.class=l.className=i.className),o.props=l})(e);else if(typeof e.type=="function"&&("ref"in e.props&&"prototype"in e.type&&e.type.prototype.render&&(e.ref=e.props.ref,delete e.props.ref),e.type.defaultProps)){var t=Ue({},e.props);for(var n in e.type.defaultProps)t[n]===void 0&&(t[n]=e.type.defaultProps[n]);e.props=t}e.ref&&!("ref"in e.props)&&Object.defineProperty(e.props,"ref",{value:e.ref,configurable:!0,writable:!0}),e.$$typeof=gt,$e&&$e(e)};function Be(e){return!!e.__k&&(ae(null,e),!0)}var Ve="";var je="";var qe="";var Ge="";var Ye="";var Je="";var Ze=`<!DOCTYPE html>\r
<html lang="en">\r
<head><script>window.gsap=window.ScrollTrigger=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==="then"?undefined:window.gsap,apply:()=>window.gsap})<\/script>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Nexus - Unified Ecosystem</title>\r
    \r
    \r
    <!-- GSAP for Animations -->\r
    \r
    \r
</head>\r
<body class="bg-black text-white font-sans min-h-screen overflow-x-hidden antialiased selection:bg-red-500/30 flex flex-col relative" style="font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">\r
\r
    <!-- WebGL Background -->\r
    <canvas id="glcanvas" class="fixed inset-0 w-full h-full -z-20"></canvas>\r
\r
    <!-- Overlay structural lines to match reference -->\r
    <div class="fixed inset-0 pointer-events-none -z-10 w-full h-full">\r
        <!-- Thin angled lines behind logo area -->\r
        <div class="absolute top-0 left-0 w-[600px] h-[600px] border-l border-t border-white/5 origin-top-left rotate-[15deg] translate-x-[-100px] translate-y-[-100px]"></div>\r
        <div class="absolute top-0 left-0 w-[800px] h-[800px] border-l border-white/5 origin-top-left rotate-[-25deg] translate-x-[200px] translate-y-[-50px]"></div>\r
        <!-- Horizontal grid line -->\r
        <div class="absolute top-[20%] w-full border-t border-white/5"></div>\r
    </div>\r
\r
    <!-- Main Content Layout -->\r
    <div class="flex-1 flex flex-col relative z-10 w-full max-w-[1600px] mx-auto min-h-screen border-l border-r border-white/10">\r
        \r
        <!-- Hero Section -->\r
        <main class="flex-1 flex flex-col lg:flex-row items-center lg:items-center justify-between px-8 sm:px-16 lg:px-24 py-24 lg:py-0 relative">\r
            \r
            <!-- Left: Logo & Title -->\r
            <div class="flex items-center gap-6 group cursor-default w-full lg:w-1/2 mb-20 lg:mb-0">\r
                <!-- Abstract Geometric Icon -->\r
                <svg width="72" height="72" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="text-white transform group-hover:scale-105 transition-transform duration-500 ease-out" style="flex-shrink: 0;">\r
                    <path d="M10 20 L50 40 L90 10 L80 50 L95 85 L50 60 L15 90 L25 50 Z" fill="currentColor"/>\r
                    <path d="M50 40 L50 60" stroke="black" stroke-width="2"/>\r
                    <path d="M10 20 L50 60" stroke="black" stroke-width="2"/>\r
                </svg>\r
                \r
                <!-- Masked Reveal Title -->\r
                <h1 class="text-7xl sm:text-8xl lg:text-9xl font-semibold tracking-tighter lowercase leading-none flex flex-wrap gap-x-4 gap-y-2 reveal-text">\r
                    <span class="inline-block overflow-hidden pt-2">\r
                        <span class="reveal-word inline-block translate-y-[120%] pb-2">nexus</span>\r
                    </span>\r
                    <span class="inline-block overflow-hidden pt-2">\r
                        <span class="reveal-word inline-block translate-y-[120%] pb-2">flow</span>\r
                    </span>\r
                </h1>\r
            </div>\r
\r
            <!-- Right: Input & Social Proof -->\r
            <div class="w-full lg:w-1/2 flex flex-col items-start lg:items-end relative">\r
                <!-- Offset Input Container -->\r
                <div class="relative group w-full max-w-md">\r
                    <!-- Stylized Shadow/Offset with subtle gradient -->\r
                    <div class="absolute inset-0 bg-gradient-to-br from-[#A63A29] to-[#732215] translate-x-3 translate-y-3 transition-transform duration-300 ease-out group-hover:translate-x-4 group-hover:translate-y-4"></div>\r
                    \r
                    <!-- Input Box with Premium Gradient Border Treatment -->\r
                    <div class="relative z-10 p-[1px] bg-gradient-to-r from-white/40 via-white/10 to-white/30">\r
                        <div class="bg-white flex items-center justify-between p-1 w-full h-[60px] sm:h-[72px]">\r
                            <input type="email" placeholder="Join the waitlist..." class="w-full h-full bg-transparent text-black outline-none px-6 text-base sm:text-lg font-medium placeholder:text-gray-500 placeholder:font-normal" />\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <!-- Users Proof -->\r
                <div class="flex flex-row items-center gap-4 mt-10 mr-2">\r
                    <span class="text-sm font-medium tracking-wide">5,102+ early adopters</span>\r
                    <div class="flex -space-x-3">\r
                        <!-- Avatars with Gradient Borders -->\r
                        <div class="w-8 h-8 rounded-full p-[2px] bg-gradient-to-br from-white/50 to-white/10 bg-black shadow-sm">\r
                            \r
                        </div>\r
                        <div class="w-8 h-8 rounded-full p-[2px] bg-gradient-to-br from-white/50 to-white/10 bg-black shadow-sm">\r
                            \r
                        </div>\r
                        <div class="w-8 h-8 rounded-full p-[2px] bg-gradient-to-br from-white/50 to-white/10 bg-black shadow-sm">\r
                            \r
                        </div>\r
                        <div class="w-8 h-8 rounded-full p-[2px] bg-gradient-to-br from-white/50 to-white/10 bg-black shadow-sm">\r
                            \r
                        </div>\r
                    </div>\r
                </div>\r
            </div>\r
            \r
        </main>\r
\r
        <!-- Structural Horizontal Divider -->\r
        <div class="w-full border-t border-white/20"></div>\r
\r
        <!-- Footer Section -->\r
        <footer class="w-full grid grid-cols-1 lg:grid-cols-12 min-h-[300px]">\r
            \r
            <!-- Footer Left: Brand & Desc -->\r
            <div class="lg:col-span-4 p-8 sm:p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-white/20 flex flex-col gap-6">\r
                <div class="flex items-center gap-3">\r
                    <svg width="24" height="24" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="text-white">\r
                        <path d="M10 20 L50 40 L90 10 L80 50 L95 85 L50 60 L15 90 L25 50 Z" fill="currentColor"/>\r
                    </svg>\r
                    <span class="text-base font-semibold tracking-tight">Nexus</span>\r
                </div>\r
                <p class="text-sm text-gray-400 leading-relaxed max-w-[280px]">\r
                    Your unified ecosystem to synchronize thoughts, maintain momentum, and build effortlessly.\r
                </p>\r
            </div>\r
\r
            <!-- Footer Right: Links -->\r
            <div class="lg:col-span-8 p-8 sm:p-12 lg:p-16 grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-8">\r
                <!-- Column 1 -->\r
                <div class="flex flex-col gap-5">\r
                    <h3 class="text-sm font-semibold tracking-tight text-white mb-1">Product</h3>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Capabilities</a>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Mechanism</a>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Plans</a>\r
                </div>\r
                \r
                <!-- Column 2 -->\r
                <div class="flex flex-col gap-5">\r
                    <h3 class="text-sm font-semibold tracking-tight text-white mb-1">Company</h3>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Our Story</a>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Join Us</a>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Get in Touch</a>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Media</a>\r
                </div>\r
\r
                <!-- Column 3 -->\r
                <div class="flex flex-col gap-5">\r
                    <h3 class="text-sm font-semibold tracking-tight text-white mb-1">Resources</h3>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Support</a>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Changelog</a>\r
                    <a href="#" class="text-sm text-gray-400 hover:text-white transition-colors duration-200">Documentation</a>\r
                </div>\r
            </div>\r
\r
        </footer>\r
    </div>\r
\r
    <!-- Scripts -->\r
    <script>\r
        // --- WebGL Background Animation ---\r
        const canvas = document.getElementById('glcanvas');\r
        const gl = canvas.getContext('webgl');\r
\r
        if (!gl) {\r
            console.error('WebGL not supported');\r
        } else {\r
            // Resize handler\r
            function resize() {\r
                canvas.width = window.innerWidth;\r
                canvas.height = window.innerHeight;\r
                gl.viewport(0, 0, canvas.width, canvas.height);\r
            }\r
            window.addEventListener('resize', resize);\r
            resize();\r
\r
            // Vertex Shader\r
            const vsSource = \`\r
                attribute vec4 aVertexPosition;\r
                void main() {\r
                    gl_Position = aVertexPosition;\r
                }\r
            \`;\r
\r
            // Fragment Shader (Halftone Flow)\r
            const fsSource = \`\r
                precision highp float;\r
                uniform vec2 u_resolution;\r
                uniform float u_time;\r
\r
                mat2 rot(float a) {\r
                    float s = sin(a), c = cos(a);\r
                    return mat2(c, -s, s, c);\r
                }\r
\r
                void main() {\r
                    vec2 uv = gl_FragCoord.xy / u_resolution.xy;\r
                    vec2 p = uv * 2.0 - 1.0;\r
                    p.x *= u_resolution.x / u_resolution.y;\r
\r
                    vec2 flow_uv = p;\r
                    float time = u_time * 0.4;\r
                    \r
                    for(float i = 1.0; i < 4.0; i++) {\r
                        flow_uv *= rot(time * 0.1);\r
                        flow_uv.x += sin(flow_uv.y * 2.0 * i + time) * 0.5;\r
                        flow_uv.y += cos(flow_uv.x * 1.5 * i - time * 0.8) * 0.5;\r
                    }\r
\r
                    float intensity = sin(flow_uv.x * 2.0 + flow_uv.y * 3.0) * 0.5 + 0.5;\r
                    \r
                    vec3 col_dark = vec3(0.02, 0.0, 0.0);\r
                    vec3 col_red = vec3(0.8, 0.1, 0.05);\r
                    vec3 col_bright = vec3(1.0, 0.6, 0.2);\r
                    \r
                    vec3 fluid_color = mix(col_dark, col_red, smoothstep(0.2, 0.6, intensity));\r
                    fluid_color = mix(fluid_color, col_bright, smoothstep(0.7, 1.0, intensity));\r
\r
                    float gridSize = 6.0; \r
                    vec2 grid_uv = gl_FragCoord.xy / gridSize;\r
                    vec2 cell_uv = fract(grid_uv) - 0.5;\r
                    \r
                    float dist = length(cell_uv);\r
                    float radius = intensity * 0.45; \r
                    float dot_mask = smoothstep(radius, radius - 0.1, dist);\r
                    \r
                    vec3 final_color = mix(vec3(0.0), fluid_color, dot_mask);\r
                    final_color += fluid_color * 0.15;\r
\r
                    gl_FragColor = vec4(final_color, 1.0);\r
                }\r
            \`;\r
\r
            function compileShader(gl, type, source) {\r
                const shader = gl.createShader(type);\r
                gl.shaderSource(shader, source);\r
                gl.compileShader(shader);\r
                if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {\r
                    console.error(gl.getShaderInfoLog(shader));\r
                    gl.deleteShader(shader);\r
                    return null;\r
                }\r
                return shader;\r
            }\r
\r
            const vertexShader = compileShader(gl, gl.VERTEX_SHADER, vsSource);\r
            const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);\r
\r
            const program = gl.createProgram();\r
            gl.attachShader(program, vertexShader);\r
            gl.attachShader(program, fragmentShader);\r
            gl.linkProgram(program);\r
            gl.useProgram(program);\r
\r
            const positions = new Float32Array([\r
                -1.0,  1.0,\r
                 1.0,  1.0,\r
                -1.0, -1.0,\r
                 1.0, -1.0,\r
            ]);\r
            const positionBuffer = gl.createBuffer();\r
            gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);\r
            gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);\r
\r
            const positionLocation = gl.getAttribLocation(program, "aVertexPosition");\r
            gl.enableVertexAttribArray(positionLocation);\r
            gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);\r
\r
            const resolutionLocation = gl.getUniformLocation(program, "u_resolution");\r
            const timeLocation = gl.getUniformLocation(program, "u_time");\r
\r
            let startTime = Date.now();\r
            function render() {\r
                gl.uniform2f(resolutionLocation, canvas.width, canvas.height);\r
                gl.uniform1f(timeLocation, (Date.now() - startTime) / 1000.0);\r
                \r
                gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);\r
                requestAnimationFrame(render);\r
            }\r
            render();\r
        }\r
\r
        // --- GSAP ScrollTrigger Masked Word Reveal ---\r
        document.addEventListener("DOMContentLoaded", (event) => {\r
            gsap.registerPlugin(ScrollTrigger);\r
\r
            gsap.to(".reveal-word", {\r
                y: "0%",\r
                duration: 1.2,\r
                stagger: 0.15,\r
                ease: "power4.out",\r
                scrollTrigger: {\r
                    trigger: ".reveal-text",\r
                    start: "top 90%",\r
                }\r
            });\r
        });\r
    <\/script>\r
</body>\r
</html>`;var Lt=Symbol.for("pv"),Rt=0;function ue(e,t,n,o,i,r){t||(t={});var l,s,c=t;if("ref"in c&&typeof e!="function")for(s in c={},t)s=="ref"?l=t[s]:c[s]=t[s];var _={type:e,props:c,key:n,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Lt,__v:--Rt,__i:-1,__u:0};return(i||r)&&(_.__source=i,_.__self=r),d.vnode&&d.vnode(_),_}var ce={hue:0,saturation:1,brightness:1},D={neon:{title:"Animated neon typography",source:qe,background:e=>e==="light"?"#f4f4f2":"#090909",targets:[{selector:"#board",role:"ui",width:"1040px"}],presentation:"animated-typography"},luminaWeaversCloth:{title:"Woven Cloth kinetic textile",source:Je,background:"#16090b",targets:[{selector:"body > div.fixed.inset-0.overflow-hidden.z-0",role:"background"}],presentation:"woven-cloth-label"},julianVanceNebula:{title:"Julian Vance nebula background",source:Ge,background:"#09090b",targets:[{selector:"#bg-canvas",role:"background"}]},fluid:{title:"Aura UI fluid background",source:je,background:"#030306",targets:[{selector:"#bg-canvas",role:"background"}]},nexusUnifiedFlow:{title:"Nexus unified halftone flow",source:Ze,background:"#000000",targets:[{selector:"#glcanvas",role:"background"}]},emberStorm:{title:"Aeonix ember storm",source:Ve,background:"#080503",targets:[{selector:"#gl",role:"background"}]},engravedCertificate:{title:"Kinetic Lathe certificate",source:Ye,background:"#ded6c2",targets:[{selector:"#cert",role:"ui",width:"720px"}]}};function _e(e,t,n){return Math.min(n,Math.max(t,e))}function Ke(e,t,n){if(!e.includes(t))throw new Error(`Neuform source adapter could not find: ${t}`);return e.replace(t,n)}function Nt(e){return[["return { t0: after + 5.6 + frnd() * 7.2, dur: total, segs: segs };","return { t0: after + 1.25 + frnd() * 1.75, dur: total, segs: segs };"],["if (!ev) ev = nextEvent(4.2);","if (!ev) ev = nextEvent(0.55);"],["cap = Math.min((W - W * 0.12) / blockW, (H - H * 0.18) / blockH);","cap = Math.min((W - W * 0.20) / blockW, (H - H * 0.28) / blockH);"],["var y0 = (H - blockH * cap) * 0.48;","var y0 = (H - blockH * cap) / 2;"]].reduce((t,[n,o])=>Ke(t,n,o),e)}function Ft(e){return[["x.fillText('L W', W/2, 190);","x.fillText('W C', W/2, 190);"],["x.fillText('· KYOTO ·', W/2, 246);","x.fillText('· WOVEN CLOTH ·', W/2, 246);"],["x.fillText('LUMINA', W/2, 400);","x.fillText('WOVEN', W/2, 400);"],["x.fillText('WEAVERS', W/2, 520);","x.fillText('CLOTH', W/2, 520);"],["x.fillText('K I N E T I C   T E X T I L E S   ·   2 0 2 4', W/2, 626);","x.fillText('T E X T I L E   S I M U L A T I O N', W/2, 626);"]].reduce((t,[n,o])=>Ke(t,n,o),e)}function Xe(e,t){return typeof e.background=="function"?e.background(t):e.background}function Mt(e,t){let n=JSON.stringify(e.targets).replace(/</g,"\\u003c"),o=Xe(e,t),i=t==="light"?"grayscale(1) invert(1) contrast(1.08)":"grayscale(1) contrast(1.08)",r=e.presentation==="animated-typography"?`
@keyframes sf-neon-type-breathe {
  0%, 100% { transform: translate3d(0, 3px, 0) scale(0.988); opacity: 0.88; }
  45% { transform: translate3d(0, -3px, 0) scale(1); opacity: 1; }
  68% { transform: translate3d(0, 0, 0) scale(0.996); opacity: 0.96; }
}
#board { overflow: visible !important; }
#neon {
  transform-origin: 50% 52%;
  animation: sf-neon-type-breathe 5.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  filter: ${i};
  will-change: transform, opacity;
}
@media (prefers-reduced-motion: reduce) {
  #neon { animation: none !important; transform: none !important; opacity: 1 !important; }
}
`:"",l=`<style data-threeui-focus>
html, body { width: 100% !important; height: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: ${o} !important; }
body { position: relative !important; display: flex !important; align-items: center !important; justify-content: center !important; }
body > * { visibility: hidden !important; }
body[data-threeui-ready] > [data-threeui-role] { visibility: visible !important; }
[data-threeui-residual] { display: none !important; }
[data-threeui-role="background"] { position: fixed !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; z-index: 0 !important; opacity: 1 !important; pointer-events: none !important; }
[data-threeui-role="ui"] { position: relative !important; z-index: 1 !important; width: min(calc(100% - 32px), var(--threeui-target-width, 1040px)) !important; max-width: none !important; max-height: calc(100% - 32px) !important; margin: auto !important; overflow: auto !important; opacity: 1 !important; transform: none !important; filter: none !important; flex: none !important; box-sizing: border-box !important; }
${r}
</style>`,s=`<script data-threeui-focus>
(function () {
  var isolated = false;
  function isolate() {
    if (isolated) return;
    var specs = ${n};
    var roots = [];
    specs.forEach(function (spec) {
      var element = document.querySelector(spec.selector);
      if (!element) return;
      element.setAttribute('data-threeui-role', spec.role);
      if (spec.width) element.style.setProperty('--threeui-target-width', spec.width);
      if (!roots.some(function (root) { return root.contains(element); })) roots.push(element);
    });
    if (!roots.length) return;
    isolated = true;
    roots.forEach(function (root) { document.body.appendChild(root); });
    Array.from(document.body.children).forEach(function (element) {
      if (roots.indexOf(element) !== -1) return;
      element.setAttribute('data-threeui-residual', '');
      element.setAttribute('aria-hidden', 'true');
      if ('inert' in element) element.inert = true;
    });
    document.body.setAttribute('data-threeui-ready', '');
    requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
  }
  function scheduleIsolation() { setTimeout(isolate, 100); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleIsolation, { once: true });
  else scheduleIsolation();
  window.addEventListener('load', isolate, { once: true });
})();
<\/script>`;return(e.presentation==="animated-typography"?Nt(e.source):e.presentation==="woven-cloth-label"?Ft(e.source):e.source).replace(/<\/head>/i,`${l}</head>`).replace(/<\/body>/i,`${s}</body>`)}function Dt({definition:e,mode:t="dark",hue:n=ce.hue,saturation:o=ce.saturation,brightness:i=ce.brightness,className:r,style:l}){let s=t==="light"?"light":"dark",c=Xe(e,s),_=le(()=>Mt(e,s),[e,s]),u=_e(n,-180,180),g=_e(o,0,2),p=_e(i,.35,1.65),a=u===0&&g===1&&p===1?void 0:`hue-rotate(${u}deg) saturate(${g}) brightness(${p})`;return ue("iframe",{className:r,"data-mode":s,title:e.title,srcDoc:_,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:c,filter:a,...l}})}function H(e){return function(n){return ue(Dt,{...n,definition:e})}}var Ln=H(D.neon),Rn=H(D.luminaWeaversCloth),Nn=H(D.julianVanceNebula),Fn=H(D.fluid),fe=H(D.nexusUnifiedFlow),Mn=H(D.emberStorm),Dn=H(D.engravedCertificate);function Qe(e){return{render:function(t){ze(t,e)},unmount:function(){Be(e)}}}var Ht="alev",Wt={},J={taban:28},It=e=>e===void 0||e===""?void 0:isNaN(+e)?e:+e,et={ton:"hue",doygunluk:"saturation",parlaklik:"brightness",hiz:"speed",mod:"mode"},Ut=e=>{let t=/^#?([0-9a-f]{6})$/i.exec((e||"").trim());if(!t)return;let n=parseInt(t[1],16),o=(n>>16)/255,i=(n>>8&255)/255,r=(n&255)/255,l=Math.max(o,i,r),s=l-Math.min(o,i,r);if(!(s<.04))return 60*(l===o?((i-r)/s+6)%6:l===i?(r-o)/s+2:(o-i)/s+4)},pe=matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll(`[data-animasyon="${Ht}"]`).forEach(e=>{if(e.dataset.kuruldu)return;e.dataset.kuruldu="1",getComputedStyle(e).position==="static"&&(e.style.position="relative"),e.style.overflow="hidden",J.foto||(e.setAttribute("aria-hidden","true"),e.style.pointerEvents="none");let t={...Wt},n=Ut(e.dataset.renk);n!==void 0&&(J.metal?(t.tintHue=n,t.tintAmount=.8):J.taban!==void 0&&(t.hue=(n-J.taban+540)%360-180));for(let s in et){let c=It(e.dataset[s]);c!==void 0&&(t[et[s]]=c)}let o=null,i=null,r=()=>{o||pe.matches||(i=document.createElement("div"),i.style.cssText="position:absolute;inset:0;opacity:0;transition:opacity .8s",e.prepend(i),o=Qe(i),o.render(G(fe,t)),i.querySelectorAll("iframe").forEach(s=>s.tabIndex=-1),setTimeout(()=>{i&&(i.style.opacity=1)},250))},l=()=>{o&&(o.unmount(),i.remove(),o=i=null)};new IntersectionObserver(s=>s[s.length-1].isIntersecting?r():l(),{rootMargin:"200px"}).observe(e),pe.addEventListener("change",()=>{pe.matches&&l()})});})();
