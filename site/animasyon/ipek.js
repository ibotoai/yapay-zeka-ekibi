/* ipek: ThreeUI Community (FluidFieldBackground), MIT, github.com/MengTo/threeui */
(()=>{const s=document.createElement("style");s.textContent=".threeui-background{position:absolute;inset:0;width:100%;height:100%;overflow:hidden}.threeui-background canvas{display:block;width:100%;height:100%}";document.head.append(s)})();
(()=>{var d,be,tt,S,Y,B,ye,z,we,Q,X,nt,I=Symbol.for("pv"),V={},q=[],rt=/^m(i|n|o|s|text|space)$/,ee=Array.isArray,te=q.slice,R=Object.assign;function N(e){e&&e.parentNode&&e.remove()}function G(e,t,n){var r,i,o,l={},s=arguments.length;for(o in t)o=="key"?r=t[o]:o=="ref"&&typeof e!="function"?i=t[o]:l[o]=t[o];return s>2&&(l.children=s>3?te.call(arguments,2):n),L(e,l,r,i,null)}function L(e,t,n,r,i){var o={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:I,__v:i||++be,__i:-1,__u:0};return!i&&d.vnode&&d.vnode(o),o}function E(e){return e.children}function T(e,t){this.props=e,this.context=t,this.__g=0}function H(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&H(e.__,e.__i+1)}function ge(e){(8&e.__g||(e.__g|=8,S.push(e),B++))&&Y==d.debounceRendering||((Y=d.debounceRendering)||queueMicrotask)(ke)}function ke(){try{for(var e,t,n,r,i,o,l,s=1;S.length;)if(d.__k&&d.__k(),S.length>s&&S.sort(ye),e=S.shift(),s=S.length,e&&8&e.__g&&(i=e.__P)&&(r=(t=e.__v).__e,o=[],l=[],(n=R({constructor:I},t)).__v=t.__v+1,d.vnode&&d.vnode(n),re(i,n,t,e.__n,i.namespaceURI,32&t.__u?[r]:null,o,r||H(t),32&t.__u,l),n.__v=t.__v,n.__.__k[n.__i]=n,Se(o,n,l),t.__=t.__e=null,n.__e!=r))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(c){return c&&(n.__e=c.__e)})}finally{(B=S.length)&&(Y||queueMicrotask)(ke)}}function Ae(e,t,n,r,i,o,l,s,c,u,_){var m,f,a,p,v,x,g,h=r.__k||q;for(ee(t)||(t=[t]),c=ot(n,t,h,c,x=t.length),m=0;m<x;m++)(a=n.__k[m])!=null&&(f=~a.__i&&h[a.__i]||V,a.__i=m,g=re(e,a,f,i,o,l,s,c,u,_),p=a.__e,(f.ref!=a.ref||8&f.__u)&&(f.ref&&oe(f.ref,null,a,f),a.ref&&_.push(a.ref,a.__c||p,a)),v=v||p,!(4&a.__u)||a.__v&&c&&c==f.__e&&typeof a.type=="function"?typeof a.type=="function"&&g!==void 0?c=g:p&&(c=p.nextSibling):c=Ee(a,c,e,!f.__v),f.__&&(f.__=f.__e=null),a.__u&=-21);return n.__e=v,c}function ot(e,t,n,r,i){var o,l,s,c,u,_,m,f,a,p=n.length,v=p,x=0,g=0,h=e.__k=Array(i);for(o=0;o<i;o++)(l=t[o])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l!="object"||l.constructor===String?l=h[o]=L(null,l):ee(l)?l=h[o]=L(E,{children:l}):l.constructor===I&&l.__b?l=h[o]=L(l.type,l.props,l.key,l.ref,l.__v):h[o]=l,c=o+x,l.__=e,l.__b=e.__b+1,s=null,~(u=l.__i=it(l,n,c,v))&&(v--,(s=n[u])&&(s.__u|=2)),s&&s.__v?(l.__u|=16,u==c-1?x--:u==c+1?x++:u!=c&&(u>c?x--:x++,g=1)):(~u||(i>p?x--:i<p&&x++),typeof l.type!="function"&&(l.__u|=4))):h[o]=null;if(g){for(_=[],m=[],o=0;o<i;o++)if((l=h[o])&&16&l.__u){for(x=0,f=_.length;x<f;)_[a=x+f>>1]<l.__i?x=a+1:f=a;_[x]=l.__i,m[o]=x+1}for(x=_.length;o--;)m[o]&&(m[o]==x?x--:h[o].__u|=4)}if(v)for(o=0;o<p;o++)!(s=n[o])||2&s.__u||(s.__e==r&&(r=H(s)),ie(s,s));return r}function Ee(e,t,n,r){var i,o,l,s,c;if(typeof e.type=="function"){if(e.props.__P)return t;if(i=e.__k)for(o=0;o<i.length;o++)(l=i[o])&&(l.__=e,t=Ee(l,t,n,!1));return t}for(t&&!t.parentNode&&(t=H(e))&&!t.parentNode&&(t=null),s=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(s!=c&&(!r&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function ne(e,t){return t=t||[],e!=null&&typeof e!="boolean"&&(ee(e)?e.some(function(n){ne(n,t)}):t.push(e)),t}function it(e,t,n,r){var i,o=e.key,l=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&o==null||c&&o==s.key&&l==s.type)return n;if(r>(c?1:0)){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&o==s.key&&l==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&o==s.key&&l==s.type)return i}return-1}function ve(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function U(e,t,n,r,i){var o,l;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof r=="string"&&(e.style.cssText=r=""),r)for(t in r)n&&t in n||ve(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||ve(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof r=="function"||(l=X[t]||(X[t]=at(t)),(e.__a||(e.__a={}))[t]=Q,o=t!=(t=t.replace(we,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,l,o):e.removeEventListener(t,l,o));else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function at(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[z]==null)t[z]=Q++;else if(t[z]<this.__a[e])return;return n(d.event?d.event(t):t)}}}function re(e,t,n,r,i,o,l,s,c,u){var _,m,f,a,p,v,x,g,h,y,b,K,de,xe,P,he,C,D,A=t.type;if(t.constructor!==I)return null;128&n.__u&&(c=32&n.__u,_=n.__c.__z)&&(t.__u|=c,m=o=[],_.nodeType==8?s=$(_,o):o.push(_),s=o[0]||s),(_=d.__b)&&_(t);e:if(typeof A=="function"){f=l.length;try{if(g=t.props,h=(_=A.prototype)&&_.render,y=(_=A.contextType)&&r[_.__c],b=_?y?y.props.value:_.__:r,(a=n.__c)?(t.__c=a,2&a.__g&&(a.__g|=1)):(h?t.__c=a=new A(g,b):(t.__c=a=new T(g,b),a.constructor=A,a.render=lt),y&&y.sub(a),a.state||(a.state={}),a.__n=r,a.__g|=8,a.__h=[],a.__k=[]),h&&(a.__s||(a.__s=a.state),A.getDerivedStateFromProps&&(a.__s==a.state&&(a.__s=R({},a.__s)),R(a.__s,A.getDerivedStateFromProps(g,a.__s)))),p=a.props,v=a.state,a.__v=t,n.__c){if(g!==p&&h&&!A.getDerivedStateFromProps&&a.componentWillReceiveProps&&a.componentWillReceiveProps(g,b),t.__v==n.__v&&!(8&a.__g)||!(4&a.__g)&&a.shouldComponentUpdate&&a.shouldComponentUpdate(g,a.__s,b)===!1){t.__v!=n.__v&&(a.props=g,a.state=a.__s,a.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(k){k&&(k.__=t)}),q.push.apply(a.__h,a.__k),a.__k=[],a.__h.length&&l.push(a),s=H(n);break e}a.componentWillUpdate&&a.componentWillUpdate(g,a.__s,b),h&&a.componentDidUpdate&&a.__h.push(function(){a.componentDidUpdate(p,v,x)})}else h&&!A.getDerivedStateFromProps&&a.componentWillMount&&a.componentWillMount(),h&&a.componentDidMount&&a.__h.push(a.componentDidMount);a.context=b,a.props=g,a.__P=e,a.__g&=-5,K=d.__r,de=h?1:25;do a.__g&=-9,K&&K(t),_=a.render(a.props,a.state=a.__s,a.context);while(8&a.__g&&--de);h&&(q.push.apply(a.__h,a.__k),a.__k=[]),a.state=a.__s,a.getChildContext&&(r=R({},r,a.getChildContext())),h&&n.__c&&a.getSnapshotBeforeUpdate&&(x=a.getSnapshotBeforeUpdate(p,v)),xe=_&&_.type===E&&_.key==null?_.props.children:_,g.__P&&(_=s,i=(e=g.__P).namespaceURI,c=o=null,n.props&&n.props.__P!=e&&(n.__k.some(function(k){k&&ie(k,k)}),n.__k=null),s=n.__k&&H(n,0)),s=Ae(e,xe,t,n,r,i,o,l,s,c,u),g.__P&&(t.__e=null,s=_),t.__u&=-161,m&&m.some(N),a.__h.length&&l.push(a),1&a.__g&&(a.__g&=-4)}catch(k){if(l.length=f,t.__v=null,c||o)if(k&&k.then){if(t.__u|=128|c,o){for(~(C=o.indexOf(s||void 0))||(C=o.length);(D=o[C-1])&&D.nodeType==8;)C--;for(;C<o.length;C++)if(D=o[C])if(o[C]=null,P){if(D==he)break}else{if(D.nodeType!=8)break;D.data.startsWith("$s")&&(he=$(P=D))}}if(!P){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;P=s}(_=$(P=t.__c.__z||(t.__c.__z=P)))?(t.__e=P,s=_):t.__e=s,s=s&&s.nextSibling}else o&&o.some(N);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(me){me&&(me.__=t)}),k&&k.then||Ce(t),(_=n.__c)&&_.__v!=t&&((t.__c=_).__v=t),d.__e(k,t,n)}}else s=t.__e=st(n.__e,t,n,r,i,o,l,c,u,e);return(_=d.diffed)&&_(t),s}function $(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function Ce(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Ce))}function Se(e,t,n){for(var r=0;r<n.length;)oe(n[r++],n[r++],n[r++]);d.__c&&d.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i)})}catch(o){d.__e(o,i.__v)}})}function st(e,t,n,r,i,o,l,s,c,u){var _,m,f,a,p,v,x,g,h=n.props||V,y=t.props,b=t.type;if(b=="svg"?i="http://www.w3.org/2000/svg":b=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o){for(_=0;_<o.length;_++)if((p=o[_])&&(b?p.localName==b:p.nodeType==3)){e=p,o[_]=null;break}}if(!e){if(g=u.ownerDocument||document,!b)return g.createTextNode(y);e=g.createElementNS(i,b,y.is?y:u),s&&(d.__m&&d.__m(t,o),s=!1),o=null}if(b){if(u=b=="template"&&e.content||e,o=b=="textarea"&&y.defaultValue!=null?null:o&&te.call(u.childNodes),!s&&o)for(h={},_=0;_<e.attributes.length;_++)h[(p=e.attributes[_]).name]=p.value;for(_ in h)p=h[_],_=="dangerouslySetInnerHTML"?f=p:_=="children"||_ in y||_=="value"&&"defaultValue"in y||_=="checked"&&"defaultChecked"in y||U(e,_,null,p,i);for(_ in y)p=y[_],_=="children"?a=p:_=="dangerouslySetInnerHTML"?m=p:_=="value"?v=p:_=="checked"?x=p:s&&typeof p!="function"||h[_]===p||U(e,_,p,h[_],i);m?(s||f&&(m.__html==f.__html||m.__html==e.innerHTML)||(e.innerHTML=m.__html),t.__k=[]):(f&&(e.textContent=""),(b=="foreignObject"||i=="http://www.w3.org/1998/Math/MathML"&&rt.test(b))&&(i="http://www.w3.org/1999/xhtml"),Ae(u,a,t,n,r,i,o,l,o?o[0]:n.__k&&H(n,0),s,c),o&&o.some(N)),s&&b!="textarea"||(_="value",b=="progress"&&v==null?e.removeAttribute(_):v==null||v===e[_]&&(b!="progress"||v)||U(e,_,v,h[_],i),_="checked",x!=null&&x!=e[_]&&U(e,_,x,h[_],i))}else h===y||s&&e.data==y||(e.data=y);return e}function oe(e,t,n,r){try{typeof e=="function"?t?t.__x=e(t)||1:r&&(r=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(i){d.__e(i,n)}}function ie(e,t,n){var r,i,o,l;if(d.unmount&&d.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||oe(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(s){d.__e(s,t)}r.__P=r.__n=null}if(r=e.__k)for(l=0;l<r.length;l++)r[l]&&ie(r[l],t,typeof e.type!="function"||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(i=$(r,o=[]))&&(r==e.__e&&o.some(N),N(i),N(r)),N(e.__e)),e.__e=e.__c=e.__=null}function lt(e,t,n){return this.constructor(e,n)}function ae(e,t){var n,r,i,o;d.__&&d.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=L(E,{children:[e]}),i=[],o=[],re(t,t.__k,r||V,V,t.namespaceURI,r?null:t.firstChild?te.call(t.childNodes):null,i,r?r.__e:t.firstChild,n,o),Se(i,t.__k,o),t.__k.props.children=null}d={__e:function(e,t,n,r){for(var i,o,l;t=t.__;)if((i=t.__c)&&(t=i.__v)&&!(1&i.__g)){i.__g|=4;try{if((l=(o=i.constructor)&&o.getDerivedStateFromError)&&i.setState(o.getDerivedStateFromError(e)),i.componentDidCatch&&(i.componentDidCatch(e,r||{}),l=1),l&&8&i.__g)return void(i.__g|=2)}catch(s){e=s}}throw B=0,e}},be=0,tt=function(e){return e!=null&&e.constructor===I},T.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=R({},this.state)),typeof e=="function"&&(e=e(R({},n),this.props)),e&&(R(n,e),this.__v&&(t&&this.__k.push(t),ge(this)))},T.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),ge(this))},T.prototype.render=E,S=[],B=0,ye=function(e,t){return e.__v.__b-t.__v.__b},z=Symbol(),we=/(PointerCapture)$|Capture$/i,Q=0,X={},nt=0;var Fe,W,Te,_t=Object.is,Pe=0,We=[],Z=[],w=d,De=w.__r,Ne=w.diffed,Re=w.__c,He=w.unmount;function ct(e){var t=Fe++;w.__h&&w.__h(W,t,Pe||e),Pe=0;var n=W.__H||(W.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function le(e,t){var n=ct(7);return ft(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Le(e){for(var t,n=[],r=function(){try{O(t)}catch(i){e?w.__e(i,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw i},n.push(t))}};t=Z.shift();)r();Z=n}function ut(){var e;do for(Le(1);e=We.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(O),t.__h.some(se),t.__h=[]}catch(n){t.__h=[],w.__e(n,e.__v)}}while(Z.length)}w.__k=Le,w.__r=function(e){De&&De(e);var t=e.__c,n=t.__H;n&&(W==t?t.__h=[]:(n.__h.some(O),n.__h.some(se)),n.__h=[],n.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})),W=t,Fe=0},w.diffed=function(e){Ne&&Ne(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&je(We.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),W=null},w.__c=function(e,t){t.some(function(n){try{n.__h.some(O),n.__h=n.__h.filter(function(r){return!r.__||se(r)})}catch(r){n.__h=[function(){throw r}]}}),Re&&Re(e,t)},w.unmount=function(e){He&&He(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(i){try{if(i.__P&&i.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}i.__P=n,je(Z.push(i))}else O(i)}catch(o){t=o}}),r.__H=void 0,t&&w.__e(t,r.__v))};var Me=typeof requestAnimationFrame=="function";function pt(e){var t=function(){clearTimeout(n),Me&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=Me&&requestAnimationFrame(t)}function je(e){e!=1&&Te==w.requestAnimationFrame||((Te=w.requestAnimationFrame)||pt)(ut)}function O(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function se(e){e.__c=e.__()}function ft(e,t){return!e||e.length!=t.length||t.some(function(n,r){return!_t(n,e[r])})}var Ie=Object.assign;var ht=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var mt=Symbol.for("react.element"),gt=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,vt=/[A-Z0-9]/g,bt=typeof document<"u";var yt=function(e){return/fil|che|rad/.test(e)};function ze(e,t,n){return t.__k==null&&(t.textContent=""),ae(e,t),typeof n=="function"&&n(),e?e.__c:null}T.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(T.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var Oe=d.event;d.event=function(e){return Oe&&(e=Oe(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var wt={configurable:!0,get:function(){return this.class}},Ue=d.vnode;d.vnode=function(e){if(typeof e.type=="string")(function(r){var i=r.props,o=r.type,l={},s=o.indexOf("-")==-1;for(var c in i){var u=i[c];if(!(c=="value"&&"defaultValue"in i&&u==null||bt&&c=="children"&&o=="noscript"||c=="class"||c=="className")){if(c=="style"&&u&&u.constructor==Object){var _=void 0;for(var m in u)typeof u[m]!="number"||ht.test(m)||(_||(_=u=Ie({},u)),u[m]+="px")}else if(c=="defaultValue"&&"value"in i&&i.value==null)c="value";else if(c=="download"&&u===!0)u="";else if(c=="translate"&&u==="no")u=!1;else if(c[0]=="o"&&c[1]=="n"){var f=c.toLowerCase();f=="ondoubleclick"?c="ondblclick":f!="onchange"||o!="input"&&o!="textarea"||yt(i.type)?f=="onfocus"?c="onfocusin":f=="onblur"&&(c="onfocusout"):f=c="oninput",f=="oninput"&&l[c=f]&&(c="oninputCapture")}else s&&c!="children"&&gt.test(c)?c=c.replace(vt,"-$&").toLowerCase():u===null&&(u=void 0);l[c]=u}}o=="select"&&(function(a,p){var v=p.defaultValue!=null?p.defaultValue:p.multiple&&Array.isArray(p.value)?p.value:null;v!=null&&(p.value=ne(a.children).forEach(function(x){x.props.selected=p.multiple?v.indexOf(x.props.value)!=-1:v==x.props.value}))})(i,l),i.class&&!i.className?(l.class=i.class,Object.defineProperty(l,"className",wt)):i.className&&(l.class=l.className=i.className),r.props=l})(e);else if(typeof e.type=="function"&&("ref"in e.props&&"prototype"in e.type&&e.type.prototype.render&&(e.ref=e.props.ref,delete e.props.ref),e.type.defaultProps)){var t=Ie({},e.props);for(var n in e.type.defaultProps)t[n]===void 0&&(t[n]=e.type.defaultProps[n]);e.props=t}e.ref&&!("ref"in e.props)&&Object.defineProperty(e.props,"ref",{value:e.ref,configurable:!0,writable:!0}),e.$$typeof=mt,Ue&&Ue(e)};function $e(e){return!!e.__k&&(ae(null,e),!0)}var Be="";var Ve=`<!doctype html>\r
<html lang="en"><head><script>window.gsap=window.ScrollTrigger=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==="then"?undefined:window.gsap,apply:()=>window.gsap})<\/script>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Aura UI Builder</title>\r
    \r
    <!-- Fonts -->\r
    \r
    \r
    <!-- Tailwind CSS -->\r
    \r
    \r
    <!-- Iconify -->\r
    \r
    \r
    <!-- GSAP -->\r
    \r
    \r
    \r
    <!-- Three.js -->\r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>\r
<style id="all-fonts-style-font-geist">.font-geist { font-family: 'Geist', sans-serif !important; }</style></head>\r
<body class="antialiased min-h-screen flex flex-col relative overflow-x-hidden bg-[#030305] text-white selection:bg-[#2640D9]/40 selection:text-white" style="font-family: 'Inter', sans-serif;">\r
\r
    <!-- WebGL Background Canvas Layer -->\r
    <canvas id="bg-canvas" class="fixed inset-0 z-0 pointer-events-none w-full h-full"></canvas>\r
    \r
    <!-- Texture Layer: Grain Overlay -->\r
    <div class="fixed inset-0 z-0 pointer-events-none opacity-[0.08]" style="mix-blend-mode: overlay; background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E');"></div>\r
    \r
    <!-- Texture Layer: Blueprint Grid -->\r
    <div class="fixed inset-0 z-0 pointer-events-none opacity-20" style="background-image: repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 12px);"></div>\r
\r
    <!-- Navigation -->\r
    <nav class="w-full flex items-center justify-between py-6 px-8 relative z-10">\r
        <div class="flex items-center gap-8">\r
            <a href="#" class="flex items-center gap-2 text-[#EDEDED] font-normal font-geist">\r
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">\r
                    <path d="M0 0H16V8H8L16 16H0V0Z" fill="white"></path>\r
                </svg>\r
                Aura\r
            </a>\r
            <div class="hidden md:flex items-center gap-6 text-sm text-[#A3A3A3] font-light">\r
                <a href="#" class="hover:text-[#EDEDED] transition-colors font-geist">Product</a>\r
                <a href="#" class="hover:text-[#EDEDED] transition-colors font-geist">Integrations</a>\r
                <a href="#" class="hover:text-[#EDEDED] transition-colors font-geist">Resources</a>\r
                <a href="#" class="hover:text-[#EDEDED] transition-colors font-geist">Enterprise</a>\r
                <a href="#" class="hover:text-[#EDEDED] transition-colors font-geist">Pricing</a>\r
            </div>\r
        </div>\r
        <div>\r
            <div class="w-8 h-8 rounded-full bg-[#2640D9] flex items-center justify-center text-xs text-white font-normal shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.2),0px_1px_0px_0px_rgba(25,28,33,0.04),0px_0px_0px_1px_rgba(25,28,33,0.12)] font-geist">\r
                AL\r
            </div>\r
        </div>\r
    </nav>\r
\r
    <!-- Main Content -->\r
    <main class="flex-grow flex flex-col items-center pt-24 px-4 relative z-10 w-full max-w-[1400px] mx-auto">\r
        \r
        <!-- Hero Text -->\r
        <div class="text-center mb-12 max-w-2xl">\r
            <h1 id="hero-title" class="text-5xl md:text-6xl font-normal tracking-tight leading-tight mb-4 flex flex-col items-center justify-center">\r
                <div class="flex flex-wrap justify-center gap-[0.25em]">\r
                    <span class="inline-block overflow-hidden align-bottom text-white"><span class="reveal-text inline-block translate-y-full font-geist font-light tracking-tighter">The</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom text-white"><span class="reveal-text inline-block translate-y-full font-geist font-light tracking-tighter">intelligent</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom text-white"><span class="reveal-text inline-block translate-y-full font-geist font-light tracking-tighter">design</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom text-white"><span class="reveal-text inline-block translate-y-full font-geist font-light tracking-tighter">system</span></span>\r
                </div>\r
                <div class="flex flex-wrap justify-center gap-[0.25em] text-[#A3A3A3]">\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-text inline-block translate-y-full font-geist font-light tracking-tighter">for</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-text inline-block translate-y-full font-geist font-light tracking-tighter">industry-leading</span></span>\r
                    <span class="inline-block overflow-hidden align-bottom"><span class="reveal-text inline-block translate-y-full font-geist font-light tracking-tighter">creators</span></span>\r
                </div>\r
            </h1>\r
            <p class="text-lg text-[#A3A3A3] font-light opacity-0 font-geist" id="hero-subtitle">\r
                Architect and scale beautiful digital experiences with absolute control.\r
            </p>\r
        </div>\r
\r
        <!-- Glowing Prompt Box -->\r
        <div class="w-full max-w-3xl relative mb-8 group" id="prompt-container">\r
            <!-- Atmospheric Glow -->\r
            <div class="absolute -inset-1 bg-gradient-to-r from-[#2640D9] via-[#6633E6] to-[#2640D9] rounded-2xl blur-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-700"></div>\r
            \r
            <!-- Premium Surface with Border Gradient -->\r
            <div class="relative p-[1px] rounded-[18px] bg-gradient-to-b from-[#6633E6] via-[#2640D9] to-[#030305] shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)]">\r
                \r
                <div class="bg-gradient-to-b from-[#0A0A14] to-[#030305] rounded-[17px] flex flex-col overflow-hidden" style="box-shadow: inset 0 2px 10px rgba(102,51,230,0.1), inset 0 -4px 10px rgba(0,0,0,0.8);">\r
                    \r
                    <textarea class="w-full bg-transparent text-[#EDEDED] placeholder:text-[#A3A3A3]/50 p-6 min-h-[140px] resize-none outline-none text-lg font-light" placeholder="Create a minimalist dashboard for a next-gen crypto wallet..."></textarea>\r
\r
                    <div class="flex items-center justify-between px-4 py-3 border-t border-[#2640D9]/30 bg-[#030305]/80 backdrop-blur-sm">\r
                        \r
                        <button class="flex items-center gap-2 text-sm text-[#A3A3A3] hover:text-white transition-colors px-2 py-1 rounded-md hover:bg-white/5 font-light font-geist">\r
                            Model v4\r
                            \r
                        </button>\r
\r
                        <button class="w-8 h-8 rounded-full bg-[#2640D9] flex items-center justify-center text-white hover:bg-[#3B54E6] transition-colors shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.2),0px_1px_0px_0px_rgba(25,28,33,0.04),0px_0px_0px_1px_rgba(25,28,33,0.12)]">\r
                            \r
                        </button>\r
                    </div>\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- Suggestion Pills -->\r
        <div class="flex flex-wrap justify-center gap-3 mb-16 opacity-0" id="suggestion-pills">\r
            <button class="px-4 py-2 rounded-full border border-[#262626] bg-[#161616]/50 text-sm text-[#A3A3A3] hover:text-white hover:border-[#A3A3A3]/50 transition-all backdrop-blur-md font-light font-geist">Build a SaaS landing page</button>\r
            <button class="px-4 py-2 rounded-full border border-[#262626] bg-[#161616]/50 text-sm text-[#A3A3A3] hover:text-white hover:border-[#A3A3A3]/50 transition-all backdrop-blur-md font-light font-geist">Draft a mobile app UI</button>\r
            <button class="px-4 py-2 rounded-full border border-[#262626] bg-[#161616]/50 text-sm text-[#A3A3A3] hover:text-white hover:border-[#A3A3A3]/50 transition-all backdrop-blur-md font-light font-geist">Design a newsletter template</button>\r
            <button class="px-4 py-2 rounded-full border border-[#262626] bg-[#161616]/50 text-sm text-[#A3A3A3] hover:text-white hover:border-[#A3A3A3]/50 transition-all backdrop-blur-md font-light font-geist">Write API documentation</button>\r
        </div>\r
\r
        <a href="#mock-app" class="flex items-center gap-2 text-sm text-[#A3A3A3] hover:text-white transition-colors mb-12 opacity-0 font-light font-geist" id="explore-link">\r
            Explore the builder\r
            \r
        </a>\r
\r
        <!-- Mock App Interface -->\r
        <div id="mock-app" class="w-full mt-8 rounded-t-2xl overflow-hidden flex flex-col shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)] min-h-[600px] opacity-0 translate-y-12 bg-gradient-to-b from-[#161616cc] to-[#0c0c0ce6] backdrop-blur-[12px] border-t border-t-white/10 border-x border-x-white/5 border-b border-b-black/50" style="box-shadow: inset 0 1px 0 0 rgba(255,255,255,0.05);">\r
            \r
            <header class="h-14 border-b border-[#262626] flex items-center justify-between px-4 bg-[#111111]">\r
                <div class="flex items-center gap-2">\r
                    <button class="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm text-white font-light bg-gradient-to-b from-[#262626] to-[#161616] border-t border-t-[#3a3a3a] border-b border-b-black border-x border-x-[#222] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.5)] transition-all duration-100 active:bg-[#111] active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] active:border-t-[#111] font-geist">\r
                        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">\r
                            <path d="M0 0H16V8H8L16 16H0V0Z" fill="currentColor"></path>\r
                        </svg>\r
                        Environment\r
                        \r
                    </button>\r
                    <div class="w-[1px] h-4 bg-[#262626] mx-2"></div>\r
                    <div class="flex items-center gap-1">\r
                        <button class="w-8 h-8 flex items-center justify-center text-[#A3A3A3] hover:text-white hover:bg-[#161616] rounded-md transition-colors"></button>\r
                        <button class="w-8 h-8 flex items-center justify-center text-[#A3A3A3] hover:text-white hover:bg-[#161616] rounded-md transition-colors"></button>\r
                        <button class="w-8 h-8 flex items-center justify-center text-[#A3A3A3] hover:text-white hover:bg-[#161616] rounded-md transition-colors"></button>\r
                        <button class="w-8 h-8 flex items-center justify-center text-[#A3A3A3] hover:text-white hover:bg-[#161616] rounded-md transition-colors"></button>\r
                    </div>\r
                </div>\r
\r
                <div class="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 text-sm text-[#A3A3A3] font-light">\r
                    <span class="text-white font-geist">Draft</span>\r
                    <span class="font-geist">·</span>\r
                    <span class="flex items-center gap-1 bg-[#222] px-2 py-0.5 rounded text-xs font-geist"> main</span>\r
                </div>\r
\r
                <div class="flex items-center gap-3">\r
                    <div class="flex items-center -space-x-2 mr-2">\r
                        \r
                        \r
                        <div class="w-7 h-7 rounded-full border border-[#111] bg-[#222] flex items-center justify-center text-xs text-[#A3A3A3] z-10 font-light font-geist">+12</div>\r
                    </div>\r
                    <button class="w-8 h-8 flex items-center justify-center text-[#A3A3A3] bg-[#222] rounded-md hover:text-white transition-colors shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)]"></button>\r
                    <button class="px-3 py-1.5 rounded-md text-sm text-white font-light bg-gradient-to-b from-[#262626] to-[#161616] border-t border-t-[#3a3a3a] border-b border-b-black border-x border-x-[#222] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.5)] transition-all duration-100 active:bg-[#111] active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] active:border-t-[#111] font-geist">Export</button>\r
                    <button class="px-4 py-1.5 rounded-md bg-[#2640D9] hover:bg-[#3B54E6] text-sm text-white font-normal shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.2),0px_1px_0px_0px_rgba(25,28,33,0.04),0px_0px_0px_1px_rgba(25,28,33,0.12)] transition-colors font-geist">Publish</button>\r
                </div>\r
            </header>\r
\r
            <div class="flex-grow flex bg-[#0A0A0A]">\r
                <aside class="w-64 border-r border-[#262626] flex flex-col bg-[#111111]">\r
                    <div class="flex items-center p-2 border-b border-[#262626] text-xs font-light">\r
                        <button class="px-3 py-1.5 bg-[#222] text-white rounded shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] font-geist">Pages</button>\r
                        <button class="px-3 py-1.5 text-[#A3A3A3] hover:text-white font-geist">Layers</button>\r
                        <button class="px-3 py-1.5 text-[#A3A3A3] hover:text-white font-geist">Assets</button>\r
                    </div>\r
                    <div class="p-3">\r
                        <div class="relative bg-[#0a0a0a] shadow-[inset_0_2px_4px_rgba(0,0,0,0.5),inset_0_0_0_1px_#222] rounded-md flex items-center px-3 py-1.5 mb-4">\r
                            \r
                            <input type="text" placeholder="Search..." class="bg-transparent w-full pl-6 text-sm text-white placeholder:text-[#A3A3A3] outline-none font-light">\r
                        </div>\r
                        \r
                        <div class="flex items-center justify-between text-xs font-normal text-white mb-2 px-1 font-geist">\r
                            Pages\r
                            <button class="text-[#A3A3A3] hover:text-white"></button>\r
                        </div>\r
                        \r
                        <div class="space-y-0.5">\r
                            <div class="flex items-center gap-2 px-2 py-1.5 bg-[#222] rounded-md text-sm text-white cursor-pointer shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] font-light font-geist">\r
                                \r
                                Home\r
                            </div>\r
                            <div class="flex items-center gap-2 px-2 py-1.5 text-sm text-[#A3A3A3] hover:text-white cursor-pointer font-light font-geist">\r
                                \r
                                \r
                                /components\r
                            </div>\r
                            <div class="flex items-center gap-2 px-2 py-1.5 pl-8 text-sm text-[#A3A3A3] hover:text-white cursor-pointer font-light font-geist">\r
                                \r
                                Active Projects\r
                            </div>\r
                        </div>\r
                    </div>\r
                </aside>\r
\r
                <div class="flex-grow flex flex-col items-center p-8 overflow-hidden relative">\r
                    <div class="w-full max-w-4xl flex items-center justify-between bg-[#161616] border border-[#262626] rounded-t-lg px-4 py-2 border-b-0 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06)] bg-gradient-to-b from-[#262626] to-[#161616] border-t-[#3a3a3a] border-x-[#222]">\r
                        <div class="flex items-center gap-2 text-xs text-[#A3A3A3] font-light">\r
                            \r
                            <span class="text-white font-geist">Desktop</span>\r
                            <span class="font-geist">1440</span>\r
                        </div>\r
                        <button class="w-6 h-6 flex items-center justify-center text-[#A3A3A3] hover:text-white bg-[#222] rounded shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]"></button>\r
                    </div>\r
\r
                    <div class="w-full max-w-4xl flex-grow border border-t-0 border-[#262626] bg-black relative overflow-hidden flex flex-col">\r
                        <div class="flex items-center justify-between p-6">\r
                            <div class="text-white font-normal text-sm tracking-tight font-geist">Aura™</div>\r
                            <div class="flex gap-6 text-xs text-[#A3A3A3] font-light">\r
                                <span class="hover:text-white cursor-pointer font-geist">Product</span>\r
                                <span class="hover:text-white cursor-pointer font-geist">Services</span>\r
                                <span class="hover:text-white cursor-pointer font-geist">About</span>\r
                                <span class="hover:text-white cursor-pointer font-geist">Help</span>\r
                            </div>\r
                            <div class="text-xs text-white border-b border-white pb-0.5 cursor-pointer font-light font-geist">Contact</div>\r
                        </div>\r
\r
                        <div class="flex-grow flex items-center justify-center relative">\r
                            <h2 class="text-[12vw] leading-none text-white absolute bottom-0 translate-y-1/4 font-geist font-light tracking-tighter">AURA</h2>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <aside class="w-80 border-l border-[#262626] flex flex-col bg-[#111111]">\r
                    <div class="flex items-center p-2 border-b border-[#262626] text-xs font-light">\r
                        <button class="px-3 py-1.5 bg-[#222] text-white rounded shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] font-geist">Copilot</button>\r
                        <button class="px-3 py-1.5 text-[#A3A3A3] hover:text-white font-geist">Properties</button>\r
                    </div>\r
                    \r
                    <div class="p-4 space-y-4">\r
                        <div class="flex items-center gap-2">\r
                            <div class="flex-grow flex items-center justify-between px-3 py-2 rounded-md cursor-pointer text-sm text-white shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06)] bg-gradient-to-b from-[#262626] to-[#161616] border-t border-t-[#3a3a3a] border-b border-b-black border-x border-x-[#222] font-light font-geist">\r
                                Add Navigation Bar\r
                                \r
                            </div>\r
                            <button class="w-9 h-9 flex items-center justify-center rounded-md text-[#A3A3A3] hover:text-white shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06)] bg-gradient-to-b from-[#262626] to-[#161616] border-t border-t-[#3a3a3a] border-b border-b-black border-x border-x-[#222]"></button>\r
                        </div>\r
\r
                        <div class="bg-[#1A1A1A] rounded-xl border border-[#262626] p-4 flex flex-col gap-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),_0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048)]">\r
                            <p class="text-sm text-[#EDEDED] leading-relaxed font-light font-geist">\r
                                Generate an animated hero section and craft a short tagline for Aura.\r
                            </p>\r
                            \r
                            <div class="flex items-center justify-between mt-2">\r
                                <div class="flex items-center gap-2">\r
                                    <div class="w-10 h-10 rounded bg-[#222] border border-[#262626] overflow-hidden">\r
                                        \r
                                    </div>\r
                                    <div class="w-10 h-10 rounded bg-[#222] border border-[#262626] overflow-hidden">\r
                                        \r
                                    </div>\r
                                    <div class="w-10 h-10 rounded bg-[#222] border border-[#262626] overflow-hidden">\r
                                        \r
                                    </div>\r
                                </div>\r
                                <button class="w-7 h-7 flex items-center justify-center rounded-full bg-[#2A2A2A] text-[#A3A3A3] hover:text-white transition-colors">\r
                                    \r
                                </button>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </aside>\r
            </div>\r
        </div>\r
    </main>\r
\r
    <script>\r
        // GSAP Animations with ScrollTrigger for masked reveal\r
        document.addEventListener("DOMContentLoaded", () => {\r
            gsap.registerPlugin(ScrollTrigger);\r
\r
            const tl = gsap.timeline({\r
                scrollTrigger: {\r
                    trigger: '#hero-title',\r
                    start: 'top 85%'\r
                }\r
            });\r
\r
            tl.to('.reveal-text', {\r
                y: '0%',\r
                duration: 1,\r
                ease: 'power4.out',\r
                stagger: 0.05\r
            });\r
\r
            tl.to('#hero-subtitle', {\r
                opacity: 1,\r
                duration: 0.8,\r
                ease: 'power2.out'\r
            }, "-=0.6");\r
\r
            tl.fromTo('#prompt-container', \r
                { opacity: 0, scale: 0.95, y: 20 },\r
                { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'back.out(1.2)' },\r
                "-=0.4"\r
            );\r
\r
            tl.to('#suggestion-pills', {\r
                opacity: 1,\r
                duration: 0.5\r
            }, "-=0.2");\r
            \r
            tl.fromTo('#suggestion-pills button',\r
                { opacity: 0, y: 10 },\r
                { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: 'power2.out' },\r
                "-=0.5"\r
            );\r
\r
            tl.to('#explore-link', {\r
                opacity: 1,\r
                duration: 0.5\r
            }, "-=0.2");\r
\r
            gsap.to('#mock-app', {\r
                scrollTrigger: {\r
                    trigger: '#mock-app',\r
                    start: 'top 85%',\r
                    end: 'top 50%',\r
                    scrub: 1,\r
                },\r
                opacity: 1,\r
                y: 0,\r
                duration: 1,\r
                ease: 'power3.out'\r
            });\r
        });\r
\r
        // WebGL Dynamic Fluid Fragment Shader Background\r
        const canvas = document.querySelector('#bg-canvas');\r
        const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false });\r
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
        renderer.setSize(window.innerWidth, window.innerHeight);\r
\r
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);\r
        const scene = new THREE.Scene();\r
\r
        const geometry = new THREE.PlaneGeometry(2, 2);\r
\r
        const vertexShader = \`\r
            void main() {\r
                gl_Position = vec4(position, 1.0);\r
            }\r
        \`;\r
\r
        const fragmentShader = \`\r
            uniform float u_time;\r
            uniform vec2 u_resolution;\r
\r
            // Compact 2D Simplex Noise\r
            vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }\r
            vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }\r
            vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }\r
            \r
            float snoise(vec2 v) {\r
                const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);\r
                vec2 i  = floor(v + dot(v, C.yy));\r
                vec2 x0 = v -   i + dot(i, C.xx);\r
                vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);\r
                vec4 x12 = x0.xyxy + C.xxzz;\r
                x12.xy -= i1;\r
                i = mod289(i);\r
                vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));\r
                vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);\r
                m = m*m;\r
                m = m*m;\r
                vec3 x = 2.0 * fract(p * C.www) - 1.0;\r
                vec3 h = abs(x) - 0.5;\r
                vec3 ox = floor(x + 0.5);\r
                vec3 a0 = x - ox;\r
                m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);\r
                vec3 g;\r
                g.x  = a0.x  * x0.x  + h.x  * x0.y;\r
                g.yz = a0.yz * x12.xz + h.yz * x12.yw;\r
                return 130.0 * dot(m, g);\r
            }\r
\r
            void main() {\r
                vec2 uv = gl_FragCoord.xy / u_resolution.xy;\r
                uv.x *= u_resolution.x / u_resolution.y;\r
\r
                vec3 baseColor = vec3(0.012, 0.012, 0.02);\r
                vec2 st = uv * 0.7;\r
                st += vec2(snoise(st + u_time * 0.05), snoise(st - u_time * 0.05)) * 0.3;\r
\r
                float beam = smoothstep(0.1, 0.8, snoise(vec2(st.x + st.y * 1.5 - u_time * 0.15, u_time * 0.02)));\r
                vec3 glow = mix(vec3(0.15, 0.25, 0.85), vec3(0.4, 0.2, 0.9), snoise(uv * 1.5 + u_time * 0.1) * 0.5 + 0.5);\r
\r
                gl_FragColor = vec4(baseColor + (glow * beam * 0.7), 1.0);\r
            }\r
        \`;\r
\r
        const uniforms = {\r
            u_time: { value: 0.0 },\r
            u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }\r
        };\r
\r
        const material = new THREE.ShaderMaterial({\r
            vertexShader: vertexShader,\r
            fragmentShader: fragmentShader,\r
            uniforms: uniforms\r
        });\r
\r
        const mesh = new THREE.Mesh(geometry, material);\r
        scene.add(mesh);\r
\r
        const clock = new THREE.Clock();\r
        function animate() {\r
            uniforms.u_time.value = clock.getElapsedTime();\r
            renderer.render(scene, camera);\r
            requestAnimationFrame(animate);\r
        }\r
        animate();\r
\r
        window.addEventListener('resize', () => {\r
            renderer.setSize(window.innerWidth, window.innerHeight);\r
            uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);\r
        });\r
    <\/script>\r
\r
</body></html>`;var qe="";var Ge="";var Ze="";var Je="";var Ke="";var Dt=Symbol.for("pv"),Nt=0;function _e(e,t,n,r,i,o){t||(t={});var l,s,c=t;if("ref"in c&&typeof e!="function")for(s in c={},t)s=="ref"?l=t[s]:c[s]=t[s];var u={type:e,props:c,key:n,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Dt,__v:--Nt,__i:-1,__u:0};return(i||o)&&(u.__source=i,u.__self=o),d.vnode&&d.vnode(u),u}var ce={hue:0,saturation:1,brightness:1},j={neon:{title:"Animated neon typography",source:qe,background:e=>e==="light"?"#f4f4f2":"#090909",targets:[{selector:"#board",role:"ui",width:"1040px"}],presentation:"animated-typography"},luminaWeaversCloth:{title:"Woven Cloth kinetic textile",source:Je,background:"#16090b",targets:[{selector:"body > div.fixed.inset-0.overflow-hidden.z-0",role:"background"}],presentation:"woven-cloth-label"},julianVanceNebula:{title:"Julian Vance nebula background",source:Ge,background:"#09090b",targets:[{selector:"#bg-canvas",role:"background"}]},fluid:{title:"Aura UI fluid background",source:Ve,background:"#030306",targets:[{selector:"#bg-canvas",role:"background"}]},nexusUnifiedFlow:{title:"Nexus unified halftone flow",source:Ke,background:"#000000",targets:[{selector:"#glcanvas",role:"background"}]},emberStorm:{title:"Aeonix ember storm",source:Be,background:"#080503",targets:[{selector:"#gl",role:"background"}]},engravedCertificate:{title:"Kinetic Lathe certificate",source:Ze,background:"#ded6c2",targets:[{selector:"#cert",role:"ui",width:"720px"}]}};function ue(e,t,n){return Math.min(n,Math.max(t,e))}function Ye(e,t,n){if(!e.includes(t))throw new Error(`Neuform source adapter could not find: ${t}`);return e.replace(t,n)}function Rt(e){return[["return { t0: after + 5.6 + frnd() * 7.2, dur: total, segs: segs };","return { t0: after + 1.25 + frnd() * 1.75, dur: total, segs: segs };"],["if (!ev) ev = nextEvent(4.2);","if (!ev) ev = nextEvent(0.55);"],["cap = Math.min((W - W * 0.12) / blockW, (H - H * 0.18) / blockH);","cap = Math.min((W - W * 0.20) / blockW, (H - H * 0.28) / blockH);"],["var y0 = (H - blockH * cap) * 0.48;","var y0 = (H - blockH * cap) / 2;"]].reduce((t,[n,r])=>Ye(t,n,r),e)}function Ht(e){return[["x.fillText('L W', W/2, 190);","x.fillText('W C', W/2, 190);"],["x.fillText('· KYOTO ·', W/2, 246);","x.fillText('· WOVEN CLOTH ·', W/2, 246);"],["x.fillText('LUMINA', W/2, 400);","x.fillText('WOVEN', W/2, 400);"],["x.fillText('WEAVERS', W/2, 520);","x.fillText('CLOTH', W/2, 520);"],["x.fillText('K I N E T I C   T E X T I L E S   ·   2 0 2 4', W/2, 626);","x.fillText('T E X T I L E   S I M U L A T I O N', W/2, 626);"]].reduce((t,[n,r])=>Ye(t,n,r),e)}function Xe(e,t){return typeof e.background=="function"?e.background(t):e.background}function Mt(e,t){let n=JSON.stringify(e.targets).replace(/</g,"\\u003c"),r=Xe(e,t),i=t==="light"?"grayscale(1) invert(1) contrast(1.08)":"grayscale(1) contrast(1.08)",o=e.presentation==="animated-typography"?`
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
html, body { width: 100% !important; height: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: ${r} !important; }
body { position: relative !important; display: flex !important; align-items: center !important; justify-content: center !important; }
body > * { visibility: hidden !important; }
body[data-threeui-ready] > [data-threeui-role] { visibility: visible !important; }
[data-threeui-residual] { display: none !important; }
[data-threeui-role="background"] { position: fixed !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; z-index: 0 !important; opacity: 1 !important; pointer-events: none !important; }
[data-threeui-role="ui"] { position: relative !important; z-index: 1 !important; width: min(calc(100% - 32px), var(--threeui-target-width, 1040px)) !important; max-width: none !important; max-height: calc(100% - 32px) !important; margin: auto !important; overflow: auto !important; opacity: 1 !important; transform: none !important; filter: none !important; flex: none !important; box-sizing: border-box !important; }
${o}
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
<\/script>`;return(e.presentation==="animated-typography"?Rt(e.source):e.presentation==="woven-cloth-label"?Ht(e.source):e.source).replace(/<\/head>/i,`${l}</head>`).replace(/<\/body>/i,`${s}</body>`)}function jt({definition:e,mode:t="dark",hue:n=ce.hue,saturation:r=ce.saturation,brightness:i=ce.brightness,className:o,style:l}){let s=t==="light"?"light":"dark",c=Xe(e,s),u=le(()=>Mt(e,s),[e,s]),_=ue(n,-180,180),m=ue(r,0,2),f=ue(i,.35,1.65),a=_===0&&m===1&&f===1?void 0:`hue-rotate(${_}deg) saturate(${m}) brightness(${f})`;return _e("iframe",{className:o,"data-mode":s,title:e.title,srcDoc:u,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:c,filter:a,...l}})}function F(e){return function(n){return _e(jt,{...n,definition:e})}}var Dn=F(j.neon),Nn=F(j.luminaWeaversCloth),Rn=F(j.julianVanceNebula),pe=F(j.fluid),Hn=F(j.nexusUnifiedFlow),Mn=F(j.emberStorm),jn=F(j.engravedCertificate);function Qe(e){return{render:function(t){ze(t,e)},unmount:function(){$e(e)}}}var Ft="ipek",Wt={},J={taban:240},Lt=e=>e===void 0||e===""?void 0:isNaN(+e)?e:+e,et={ton:"hue",doygunluk:"saturation",parlaklik:"brightness",hiz:"speed",mod:"mode"},It=e=>{let t=/^#?([0-9a-f]{6})$/i.exec((e||"").trim());if(!t)return;let n=parseInt(t[1],16),r=(n>>16)/255,i=(n>>8&255)/255,o=(n&255)/255,l=Math.max(r,i,o),s=l-Math.min(r,i,o);if(!(s<.04))return 60*(l===r?((i-o)/s+6)%6:l===i?(o-r)/s+2:(r-i)/s+4)},fe=matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll(`[data-animasyon="${Ft}"]`).forEach(e=>{if(e.dataset.kuruldu)return;e.dataset.kuruldu="1",getComputedStyle(e).position==="static"&&(e.style.position="relative"),e.style.overflow="hidden",J.foto||(e.setAttribute("aria-hidden","true"),e.style.pointerEvents="none");let t={...Wt},n=It(e.dataset.renk);n!==void 0&&(J.metal?(t.tintHue=n,t.tintAmount=.8):J.taban!==void 0&&(t.hue=(n-J.taban+540)%360-180));for(let s in et){let c=Lt(e.dataset[s]);c!==void 0&&(t[et[s]]=c)}let r=null,i=null,o=()=>{r||fe.matches||(i=document.createElement("div"),i.style.cssText="position:absolute;inset:0;opacity:0;transition:opacity .8s",e.prepend(i),r=Qe(i),r.render(G(pe,t)),i.querySelectorAll("iframe").forEach(s=>s.tabIndex=-1),setTimeout(()=>{i&&(i.style.opacity=1)},250))},l=()=>{r&&(r.unmount(),i.remove(),r=i=null)};new IntersectionObserver(s=>s[s.length-1].isIntersecting?o():l(),{rootMargin:"200px"}).observe(e),fe.addEventListener("change",()=>{fe.matches&&l()})});})();
