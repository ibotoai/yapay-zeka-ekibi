/* sivi-metal: ThreeUI Community (LiquidFormBackground), MIT, github.com/MengTo/threeui */
(()=>{const s=document.createElement("style");s.textContent=".threeui-background{position:absolute;inset:0;width:100%;height:100%;overflow:hidden}.threeui-background canvas{display:block;width:100%;height:100%}";document.head.append(s)})();
(()=>{var m,ye,Ze,T,J,X,ge,W,xe,te,ee,Ke,O=Symbol.for("pv"),Y={},G=[],Qe=/^m(i|n|o|s|text|space)$/,ne=Array.isArray,oe=G.slice,F=Object.assign;function M(t){t&&t.parentNode&&t.remove()}function Z(t,e,n){var o,_,r,a={},i=arguments.length;for(r in e)r=="key"?o=e[r]:r=="ref"&&typeof t!="function"?_=e[r]:a[r]=e[r];return i>2&&(a.children=i>3?oe.call(arguments,2):n),H(t,a,o,_,null)}function H(t,e,n,o,_){var r={type:t,props:e,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:O,__v:_||++ye,__i:-1,__u:0};return!_&&m.vnode&&m.vnode(r),r}function R(t){return t.children}function D(t,e){this.props=t,this.context=e,this.__g=0}function N(t,e){if(e!=null){for(var n;e<t.__k.length;e++)if((n=t.__k[e])&&n.__e)return n.__e;if(typeof t.type!="function"||t.props.__P)return null}return t.__&&N(t.__,t.__i+1)}function ve(t){(8&t.__g||(t.__g|=8,T.push(t),X++))&&J==m.debounceRendering||((J=m.debounceRendering)||queueMicrotask)(be)}function be(){try{for(var t,e,n,o,_,r,a,i=1;T.length;)if(m.__k&&m.__k(),T.length>i&&T.sort(ge),t=T.shift(),i=T.length,t&&8&t.__g&&(_=t.__P)&&(o=(e=t.__v).__e,r=[],a=[],(n=F({constructor:O},e)).__v=e.__v+1,m.vnode&&m.vnode(n),_e(_,n,e,t.__n,_.namespaceURI,32&e.__u?[o]:null,r,o||N(e),32&e.__u,a),n.__v=e.__v,n.__.__k[n.__i]=n,Ee(r,n,a),e.__=e.__e=null,n.__e!=o))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(c){return c&&(n.__e=c.__e)})}finally{(X=T.length)&&(J||queueMicrotask)(be)}}function ke(t,e,n,o,_,r,a,i,c,s,l){var g,f,u,p,y,v,x,d=o.__k||G;for(ne(e)||(e=[e]),c=Je(n,e,d,c,v=e.length),g=0;g<v;g++)(u=n.__k[g])!=null&&(f=~u.__i&&d[u.__i]||Y,u.__i=g,x=_e(t,u,f,_,r,a,i,c,s,l),p=u.__e,(f.ref!=u.ref||8&f.__u)&&(f.ref&&ue(f.ref,null,u,f),u.ref&&l.push(u.ref,u.__c||p,u)),y=y||p,!(4&u.__u)||u.__v&&c&&c==f.__e&&typeof u.type=="function"?typeof u.type=="function"&&x!==void 0?c=x:p&&(c=p.nextSibling):c=we(u,c,t,!f.__v),f.__&&(f.__=f.__e=null),u.__u&=-21);return n.__e=y,c}function Je(t,e,n,o,_){var r,a,i,c,s,l,g,f,u,p=n.length,y=p,v=0,x=0,d=t.__k=Array(_);for(r=0;r<_;r++)(a=e[r])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a!="object"||a.constructor===String?a=d[r]=H(null,a):ne(a)?a=d[r]=H(R,{children:a}):a.constructor===O&&a.__b?a=d[r]=H(a.type,a.props,a.key,a.ref,a.__v):d[r]=a,c=r+v,a.__=t,a.__b=t.__b+1,i=null,~(s=a.__i=et(a,n,c,y))&&(y--,(i=n[s])&&(i.__u|=2)),i&&i.__v?(a.__u|=16,s==c-1?v--:s==c+1?v++:s!=c&&(s>c?v--:v++,x=1)):(~s||(_>p?v--:_<p&&v++),typeof a.type!="function"&&(a.__u|=4))):d[r]=null;if(x){for(l=[],g=[],r=0;r<_;r++)if((a=d[r])&&16&a.__u){for(v=0,f=l.length;v<f;)l[u=v+f>>1]<a.__i?v=u+1:f=u;l[v]=a.__i,g[r]=v+1}for(v=l.length;r--;)g[r]&&(g[r]==v?v--:d[r].__u|=4)}if(y)for(r=0;r<p;r++)!(i=n[r])||2&i.__u||(i.__e==o&&(o=N(i)),ie(i,i));return o}function we(t,e,n,o){var _,r,a,i,c;if(typeof t.type=="function"){if(t.props.__P)return e;if(_=t.__k)for(r=0;r<_.length;r++)(a=_[r])&&(a.__=t,e=we(a,e,n,!1));return e}for(e&&!e.parentNode&&(e=N(t))&&!e.parentNode&&(e=null),i=t.__e,c=e;c&&c.nodeType==8;)c=c.nextSibling;for(i!=c&&(!o&&n.moveBefore&&i.parentNode?n.moveBefore(i,e):n.insertBefore(i,e||null)),e=i;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function re(t,e){return e=e||[],t!=null&&typeof t!="boolean"&&(ne(t)?t.some(function(n){re(n,e)}):e.push(t)),e}function et(t,e,n,o){var _,r=t.key,a=t.type,i=e[n],c=i&&!(2&i.__u);if(i===null&&r==null||c&&r==i.key&&a==i.type)return n;if(o>(c?1:0)){for(_=n-1;_>=0;_--)if((i=e[_])&&!(2&i.__u)&&r==i.key&&a==i.type)return _;for(_=n+1;_<e.length;_++)if((i=e[_])&&!(2&i.__u)&&r==i.key&&a==i.type)return _}return-1}function he(t,e,n){n==null&&(n=""),e[0]=="-"?t.setProperty(e,n):t[e]=n}function B(t,e,n,o,_){var r,a;if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof o=="string"&&(t.style.cssText=o=""),o)for(e in o)n&&e in n||he(t.style,e);if(n)for(e in n)o&&n[e]===o[e]||he(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")typeof n!="function"&&(n=null),(t.__e||(t.__e={}))[e]=n,n&&typeof o=="function"||(a=ee[e]||(ee[e]=tt(e)),(t.__a||(t.__a={}))[e]=te,r=e!=(e=e.replace(xe,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),n?t.addEventListener(e,a,r):t.removeEventListener(e,a,r));else{if(_=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n)}}function tt(t){return function(e){var n=this.__e;if(n){if(n=n[t],e[W]==null)e[W]=te++;else if(e[W]<this.__a[t])return;return n(m.event?m.event(e):e)}}}function _e(t,e,n,o,_,r,a,i,c,s){var l,g,f,u,p,y,v,x,d,k,h,P,j,I,C,U,E,A,w=e.type;if(e.constructor!==O)return null;128&n.__u&&(c=32&n.__u,l=n.__c.__z)&&(e.__u|=c,g=r=[],l.nodeType==8?i=q(l,r):r.push(l),i=r[0]||i),(l=m.__b)&&l(e);e:if(typeof w=="function"){f=a.length;try{if(x=e.props,d=(l=w.prototype)&&l.render,k=(l=w.contextType)&&o[l.__c],h=l?k?k.props.value:l.__:o,(u=n.__c)?(e.__c=u,2&u.__g&&(u.__g|=1)):(d?e.__c=u=new w(x,h):(e.__c=u=new D(x,h),u.constructor=w,u.render=ot),k&&k.sub(u),u.state||(u.state={}),u.__n=o,u.__g|=8,u.__h=[],u.__k=[]),d&&(u.__s||(u.__s=u.state),w.getDerivedStateFromProps&&(u.__s==u.state&&(u.__s=F({},u.__s)),F(u.__s,w.getDerivedStateFromProps(x,u.__s)))),p=u.props,y=u.state,u.__v=e,n.__c){if(x!==p&&d&&!w.getDerivedStateFromProps&&u.componentWillReceiveProps&&u.componentWillReceiveProps(x,h),e.__v==n.__v&&!(8&u.__g)||!(4&u.__g)&&u.shouldComponentUpdate&&u.shouldComponentUpdate(x,u.__s,h)===!1){e.__v!=n.__v&&(u.props=x,u.state=u.__s,u.__g&=-9),e.__e=n.__e,e.__k=n.__k,e.__k.some(function(b){b&&(b.__=e)}),G.push.apply(u.__h,u.__k),u.__k=[],u.__h.length&&a.push(u),i=N(n);break e}u.componentWillUpdate&&u.componentWillUpdate(x,u.__s,h),d&&u.componentDidUpdate&&u.__h.push(function(){u.componentDidUpdate(p,y,v)})}else d&&!w.getDerivedStateFromProps&&u.componentWillMount&&u.componentWillMount(),d&&u.componentDidMount&&u.__h.push(u.componentDidMount);u.context=h,u.props=x,u.__P=t,u.__g&=-5,P=m.__r,j=d?1:25;do u.__g&=-9,P&&P(e),l=u.render(u.props,u.state=u.__s,u.context);while(8&u.__g&&--j);d&&(G.push.apply(u.__h,u.__k),u.__k=[]),u.state=u.__s,u.getChildContext&&(o=F({},o,u.getChildContext())),d&&n.__c&&u.getSnapshotBeforeUpdate&&(v=u.getSnapshotBeforeUpdate(p,y)),I=l&&l.type===R&&l.key==null?l.props.children:l,x.__P&&(l=i,_=(t=x.__P).namespaceURI,c=r=null,n.props&&n.props.__P!=t&&(n.__k.some(function(b){b&&ie(b,b)}),n.__k=null),i=n.__k&&N(n,0)),i=ke(t,I,e,n,o,_,r,a,i,c,s),x.__P&&(e.__e=null,i=l),e.__u&=-161,g&&g.some(M),u.__h.length&&a.push(u),1&u.__g&&(u.__g&=-4)}catch(b){if(a.length=f,e.__v=null,c||r)if(b&&b.then){if(e.__u|=128|c,r){for(~(E=r.indexOf(i||void 0))||(E=r.length);(A=r[E-1])&&A.nodeType==8;)E--;for(;E<r.length;E++)if(A=r[E])if(r[E]=null,C){if(A==U)break}else{if(A.nodeType!=8)break;A.data.startsWith("$s")&&(U=q(C=A))}}if(!C){for(;i&&i.nodeType==8&&i.nextSibling;)i=i.nextSibling;C=i}(l=q(C=e.__c.__z||(e.__c.__z=C)))?(e.__e=C,i=l):e.__e=i,i=i&&i.nextSibling}else r&&r.some(M);else e.__e=n.__e;e.__k||(e.__k=n.__k||[]),e.__k.some(function(de){de&&(de.__=e)}),b&&b.then||Se(e),(l=n.__c)&&l.__v!=e&&((e.__c=l).__v=e),m.__e(b,e,n)}}else i=e.__e=nt(n.__e,e,n,o,_,r,a,c,s,t);return(l=m.diffed)&&l(e),i}function q(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var n=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))n++;else if(t.data.startsWith("/$s")&&!--n)return t}e&&e.push(t)}}function Se(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(Se))}function Ee(t,e,n){for(var o=0;o<n.length;)ue(n[o++],n[o++],n[o++]);m.__c&&m.__c(e,t),t.some(function(_){try{t=_.__h,_.__h=[],t.some(function(r){r.call(_)})}catch(r){m.__e(r,_.__v)}})}function nt(t,e,n,o,_,r,a,i,c,s){var l,g,f,u,p,y,v,x,d=n.props||Y,k=e.props,h=e.type;if(h=="svg"?_="http://www.w3.org/2000/svg":h=="math"?_="http://www.w3.org/1998/Math/MathML":_||(_="http://www.w3.org/1999/xhtml"),r){for(l=0;l<r.length;l++)if((p=r[l])&&(h?p.localName==h:p.nodeType==3)){t=p,r[l]=null;break}}if(!t){if(x=s.ownerDocument||document,!h)return x.createTextNode(k);t=x.createElementNS(_,h,k.is?k:s),i&&(m.__m&&m.__m(e,r),i=!1),r=null}if(h){if(s=h=="template"&&t.content||t,r=h=="textarea"&&k.defaultValue!=null?null:r&&oe.call(s.childNodes),!i&&r)for(d={},l=0;l<t.attributes.length;l++)d[(p=t.attributes[l]).name]=p.value;for(l in d)p=d[l],l=="dangerouslySetInnerHTML"?f=p:l=="children"||l in k||l=="value"&&"defaultValue"in k||l=="checked"&&"defaultChecked"in k||B(t,l,null,p,_);for(l in k)p=k[l],l=="children"?u=p:l=="dangerouslySetInnerHTML"?g=p:l=="value"?y=p:l=="checked"?v=p:i&&typeof p!="function"||d[l]===p||B(t,l,p,d[l],_);g?(i||f&&(g.__html==f.__html||g.__html==t.innerHTML)||(t.innerHTML=g.__html),e.__k=[]):(f&&(t.textContent=""),(h=="foreignObject"||_=="http://www.w3.org/1998/Math/MathML"&&Qe.test(h))&&(_="http://www.w3.org/1999/xhtml"),ke(s,u,e,n,o,_,r,a,r?r[0]:n.__k&&N(n,0),i,c),r&&r.some(M)),i&&h!="textarea"||(l="value",h=="progress"&&y==null?t.removeAttribute(l):y==null||y===t[l]&&(h!="progress"||y)||B(t,l,y,d[l],_),l="checked",v!=null&&v!=t[l]&&B(t,l,v,d[l],_))}else d===k||i&&t.data==k||(t.data=k);return t}function ue(t,e,n,o){try{typeof t=="function"?e?e.__x=t(e)||1:o&&(o=o.__c||o.__e)&&(e=o.__x)&&(o.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(_){m.__e(_,n)}}function ie(t,e,n){var o,_,r,a;if(m.unmount&&m.unmount(t),!(o=t.ref)||o.current&&o.current!=t.__e||ue(o,null,e,t),o=t.__c){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){m.__e(i,e)}o.__P=o.__n=null}if(o=t.__k)for(a=0;a<o.length;a++)o[a]&&ie(o[a],e,typeof t.type!="function"||n&&!t.props.__P);n||((o=t.__c)&&(o=o.__z)&&(_=q(o,r=[]))&&(o==t.__e&&r.some(M),M(_),M(o)),M(t.__e)),t.__e=t.__c=t.__=null}function ot(t,e,n){return this.constructor(t,n)}function ae(t,e){var n,o,_,r;m.__&&m.__(t,e),e.nodeType==9&&(e=e.documentElement),o=(n=t&&32&t.__u)?null:e.__k,e.__k=H(R,{children:[t]}),_=[],r=[],_e(e,e.__k,o||Y,Y,e.namespaceURI,o?null:e.firstChild?oe.call(e.childNodes):null,_,o?o.__e:e.firstChild,n,r),Ee(_,e.__k,r),e.__k.props.children=null}m={__e:function(t,e,n,o){for(var _,r,a;e=e.__;)if((_=e.__c)&&(e=_.__v)&&!(1&_.__g)){_.__g|=4;try{if((a=(r=_.constructor)&&r.getDerivedStateFromError)&&_.setState(r.getDerivedStateFromError(t)),_.componentDidCatch&&(_.componentDidCatch(t,o||{}),a=1),a&&8&_.__g)return void(_.__g|=2)}catch(i){t=i}}throw X=0,t}},ye=0,Ze=function(t){return t!=null&&t.constructor===O},D.prototype.setState=function(t,e){var n=this.__s;n&&n!=this.state||(n=this.__s=F({},this.state)),typeof t=="function"&&(t=t(F({},n),this.props)),t&&(F(n,t),this.__v&&(e&&this.__k.push(e),ve(this)))},D.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),ve(this))},D.prototype.render=R,T=[],X=0,ge=function(t,e){return t.__v.__b-e.__v.__b},W=Symbol(),xe=/(PointerCapture)$|Capture$/i,te=0,ee={},Ke=0;var Me,z,Ce,rt=Object.is,se=0,Fe=[],K=[],S=m,Ae=S.__r,Re=S.diffed,Pe=S.__c,Te=S.unmount;function Ne(t){var e=Me++;S.__h&&S.__h(z,e,se||t),se=0;var n=z.__H||(z.__H={__:[],__h:[]});return n.__[e]||(n.__[e]={})}function le(t,e){var n=Ne(3);!S.__s&&Ie(n.__H,e)&&(n.__P=!0,n.__=t,n.u=e,z.__H.__h.push(n))}function $(t){return se=5,ze(function(){return{current:t}},[])}function ze(t,e){var n=Ne(7);return Ie(n.__H,e)&&(n.__=t(),n.__H=e),n.__}function Ue(t){for(var e,n=[],o=function(){try{V(e)}catch(_){t?S.__e(_,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw _},n.push(e))}};e=K.shift();)o();K=n}function _t(){var t;do for(Ue(1);t=Fe.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(V),e.__h.some(ce),e.__h=[]}catch(n){e.__h=[],S.__e(n,t.__v)}}while(K.length)}S.__k=Ue,S.__r=function(t){Ae&&Ae(t);var e=t.__c,n=e.__H;n&&(z==e?e.__h=[]:(n.__h.some(V),n.__h.some(ce)),n.__h=[],n.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})),z=e,Me=0},S.diffed=function(t){Re&&Re(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&Le(Fe.push(e)),e.__H.__.some(function(n){n.u&&(n.__H=n.u)})),z=null},S.__c=function(t,e){e.some(function(n){try{n.__h.some(V),n.__h=n.__h.filter(function(o){return!o.__||ce(o)})}catch(o){n.__h=[function(){throw o}]}}),Pe&&Pe(t,e)},S.unmount=function(t){Te&&Te(t);var e,n,o=t.__c;o&&o.__H&&(o.__H.__.some(function(_){try{if(_.__P&&_.__c){if(n===void 0){for(n=t.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}_.__P=n,Le(K.push(_))}else V(_)}catch(r){e=r}}),o.__H=void 0,e&&S.__e(e,o.__v))};var De=typeof requestAnimationFrame=="function";function ut(t){var e=function(){clearTimeout(n),De&&cancelAnimationFrame(o),setTimeout(t)},n=setTimeout(e,35),o=De&&requestAnimationFrame(e)}function Le(t){t!=1&&Ce==S.requestAnimationFrame||((Ce=S.requestAnimationFrame)||ut)(_t)}function V(t){var e=t.__c;typeof e=="function"&&(t.__c=void 0,e())}function ce(t){t.__c=t.__()}function Ie(t,e){return!t||t.length!=e.length||e.some(function(n,o){return!rt(n,t[o])})}var He=Object.assign;var st=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var ct=Symbol.for("react.element"),lt=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,ft=/[A-Z0-9]/g,pt=typeof document<"u";var mt=function(t){return/fil|che|rad/.test(t)};function $e(t,e,n){return e.__k==null&&(e.textContent=""),ae(t,e),typeof n=="function"&&n(),t?t.__c:null}D.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(t){Object.defineProperty(D.prototype,t,{configurable:!0,get:function(){return this["UNSAFE_"+t]},set:function(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}})});var Oe=m.event;m.event=function(t){return Oe&&(t=Oe(t)),t.persist=function(){},t.isPropagationStopped=function(){return this.cancelBubble},t.isDefaultPrevented=function(){return this.defaultPrevented},t.nativeEvent=t};var dt={configurable:!0,get:function(){return this.class}},Ve=m.vnode;m.vnode=function(t){if(typeof t.type=="string")(function(o){var _=o.props,r=o.type,a={},i=r.indexOf("-")==-1;for(var c in _){var s=_[c];if(!(c=="value"&&"defaultValue"in _&&s==null||pt&&c=="children"&&r=="noscript"||c=="class"||c=="className")){if(c=="style"&&s&&s.constructor==Object){var l=void 0;for(var g in s)typeof s[g]!="number"||st.test(g)||(l||(l=s=He({},s)),s[g]+="px")}else if(c=="defaultValue"&&"value"in _&&_.value==null)c="value";else if(c=="download"&&s===!0)s="";else if(c=="translate"&&s==="no")s=!1;else if(c[0]=="o"&&c[1]=="n"){var f=c.toLowerCase();f=="ondoubleclick"?c="ondblclick":f!="onchange"||r!="input"&&r!="textarea"||mt(_.type)?f=="onfocus"?c="onfocusin":f=="onblur"&&(c="onfocusout"):f=c="oninput",f=="oninput"&&a[c=f]&&(c="oninputCapture")}else i&&c!="children"&&lt.test(c)?c=c.replace(ft,"-$&").toLowerCase():s===null&&(s=void 0);a[c]=s}}r=="select"&&(function(u,p){var y=p.defaultValue!=null?p.defaultValue:p.multiple&&Array.isArray(p.value)?p.value:null;y!=null&&(p.value=re(u.children).forEach(function(v){v.props.selected=p.multiple?y.indexOf(v.props.value)!=-1:y==v.props.value}))})(_,a),_.class&&!_.className?(a.class=_.class,Object.defineProperty(a,"className",dt)):_.className&&(a.class=a.className=_.className),o.props=a})(t);else if(typeof t.type=="function"&&("ref"in t.props&&"prototype"in t.type&&t.type.prototype.render&&(t.ref=t.props.ref,delete t.props.ref),t.type.defaultProps)){var e=He({},t.props);for(var n in t.type.defaultProps)e[n]===void 0&&(e[n]=t.type.defaultProps[n]);t.props=e}t.ref&&!("ref"in t.props)&&Object.defineProperty(t.props,"ref",{value:t.ref,configurable:!0,writable:!0}),t.$$typeof=ct,Ve&&Ve(t)};function je(t){return!!t.__k&&(ae(null,t),!0)}var Be=`
attribute vec2 a_pos;
void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }
`,We=`
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_morph;
uniform float u_noise_scale;
uniform float u_mouse_amount;
uniform float u_metal;
uniform float u_camera;

#define MAX_STEPS 70
#define MAX_DIST 20.0
#define SURF_DIST 0.002

vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}

float map(vec3 p, float t) {
  float radius = 1.8;
  float morph = snoise(p * (0.8 * u_noise_scale) + t * 0.1) * 0.2;
  morph += snoise(p * (1.5 * u_noise_scale) - t * 0.05 + 10.0) * 0.08;
  morph += snoise(p * (3.0 * u_noise_scale) + t * 0.02) * 0.02;
  return length(p) - radius + morph * u_morph;
}

vec3 calcNormal(vec3 p, float t) {
  vec2 e = vec2(0.002, 0.0);
  return normalize(vec3(
    map(p+e.xyy, t) - map(p-e.xyy, t),
    map(p+e.yxy, t) - map(p-e.yxy, t),
    map(p+e.yyx, t) - map(p-e.yyx, t)
  ));
}

vec3 envLighting(vec3 rd, vec2 mouse) {
  vec3 col = vec3(0.03, 0.03, 0.03);
  vec3 keyDir = normalize(vec3(0.5 + mouse.x, 1.0 + mouse.y * 0.5, 1.2));
  float key = pow(max(dot(rd, keyDir), 0.0), 12.0);
  col += vec3(0.95, 0.93, 0.9) * key * 1.5;
  vec3 rimDir = normalize(vec3(-0.8, -0.2, -1.0));
  float rim = pow(max(dot(rd, rimDir), 0.0), 6.0);
  col += vec3(0.4, 0.42, 0.45) * rim * 0.8;
  vec3 fillDir = normalize(vec3(-1.0, 0.5, 0.5));
  float fill = pow(max(dot(rd, fillDir), 0.0), 3.0);
  col += vec3(0.2, 0.2, 0.2) * fill * 0.6;
  float panel = exp(-pow((rd.y - 0.2) * 4.0, 2.0)) * smoothstep(-0.5, 0.5, rd.z);
  col += vec3(0.15) * panel;
  return col;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);
  float t = u_time * 0.8;
  vec2 m = u_mouse * u_mouse_amount;
  vec3 ro = vec3(0.0, 0.0, u_camera);
  vec3 lookAt = vec3(m.x, m.y, 0.0);
  vec3 fwd = normalize(lookAt - ro);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), fwd));
  vec3 up = cross(fwd, right);
  vec3 rd = normalize(fwd + uv.x * right + uv.y * up);
  vec3 bgCol = mix(vec3(0.02), vec3(0.05), length(uv) * 0.5);
  vec3 col = bgCol;
  float d = 0.0;
  for(int i=0; i<MAX_STEPS; i++) {
    vec3 p = ro + rd * d;
    float ds = map(p, t);
    d += ds;
    if(d > MAX_DIST || abs(ds) < SURF_DIST) break;
  }
  if(d < MAX_DIST) {
    vec3 p = ro + rd * d;
    vec3 n = calcNormal(p, t);
    vec3 ref = reflect(rd, n);
    float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 4.0);
    fresnel = mix(0.4, 1.0, fresnel);
    vec3 env = envLighting(ref, u_mouse);
    col = env * fresnel * 1.8 * u_metal;
    vec3 lightPos = normalize(vec3(0.5 + u_mouse.x, 1.0, 1.0));
    float spec = pow(max(dot(ref, lightPos), 0.0), 60.0);
    col += vec3(1.0) * spec * 2.0 * u_metal;
    float disp = map(p, t) - (length(p) - 1.8);
    col *= mix(0.7, 1.0, smoothstep(-0.1, 0.1, disp));
  }
  float bloom = exp(-length(uv) * 2.5);
  col += vec3(0.02, 0.02, 0.02) * bloom;
  col = col / (col + 0.5);
  col = pow(col, vec3(1.0/2.2));
  gl_FragColor = vec4(col, 1.0);
}
`;var vt=Symbol.for("pv"),ht=0;function fe(t,e,n,o,_,r){e||(e={});var a,i,c=e;if("ref"in c&&typeof t!="function")for(i in c={},e)i=="ref"?a=e[i]:c[i]=e[i];var s={type:t,props:c,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:vt,__v:--ht,__i:-1,__u:0};return(_||r)&&(s.__source=_,s.__self=r),m.vnode&&m.vnode(s),s}var qe={speed:1,morph:1,noiseScale:1,mouseAmount:.15,metal:1,camera:5.5,tintHue:220,tintAmount:0};function Xe(t,e,n){let o=t.createShader(e);if(!o)throw new Error("Unable to create Velox shader");if(t.shaderSource(o,n),t.compileShader(o),!t.getShaderParameter(o,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(o)??"Velox shader compilation failed");return o}function pe({className:t="",...e}){let n=$(null),o=$(null),_=$({...qe,...e});_.current={...qe,...e},le(()=>{let i=n.current,c=o.current;if(!i||!c)return;let s=c.getContext("webgl",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!s)return;let l=Xe(s,s.VERTEX_SHADER,Be),g=Xe(s,s.FRAGMENT_SHADER,We),f=s.createProgram();if(!f)return;if(s.attachShader(f,l),s.attachShader(f,g),s.linkProgram(f),!s.getProgramParameter(f,s.LINK_STATUS))throw new Error(s.getProgramInfoLog(f)??"Velox program link failed");s.useProgram(f);let u=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,u),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),s.STATIC_DRAW);let p=s.getAttribLocation(f,"a_pos");s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);let y={resolution:s.getUniformLocation(f,"u_res"),time:s.getUniformLocation(f,"u_time"),mouse:s.getUniformLocation(f,"u_mouse"),morph:s.getUniformLocation(f,"u_morph"),noiseScale:s.getUniformLocation(f,"u_noise_scale"),mouseAmount:s.getUniformLocation(f,"u_mouse_amount"),metal:s.getUniformLocation(f,"u_metal"),camera:s.getUniformLocation(f,"u_camera")},v=0,x=0,d=0,k=0,h=0,P=!0,j=performance.now(),I=()=>{let w=i.getBoundingClientRect(),b=Math.min(window.devicePixelRatio||1,1.5);c.width=Math.max(1,Math.round(w.width*b)),c.height=Math.max(1,Math.round(w.height*b)),s.viewport(0,0,c.width,c.height)},C=w=>{let b=c.getBoundingClientRect();v=(w.clientX-b.left)/Math.max(1,b.width)*2-1,x=-((w.clientY-b.top)/Math.max(1,b.height)*2-1)},U=w=>{let b=_.current;d+=(v-d)*.05,k+=(x-k)*.05,s.uniform2f(y.resolution,c.width,c.height),s.uniform1f(y.time,(w-j)*.001*b.speed),s.uniform2f(y.mouse,d,k),s.uniform1f(y.morph,b.morph),s.uniform1f(y.noiseScale,b.noiseScale),s.uniform1f(y.mouseAmount,b.mouseAmount),s.uniform1f(y.metal,b.metal),s.uniform1f(y.camera,b.camera),s.drawArrays(s.TRIANGLE_STRIP,0,4),h=P&&!document.hidden?requestAnimationFrame(U):0},E=new ResizeObserver(I),A=new IntersectionObserver(([w])=>{P=w?.isIntersecting??!0,P&&!h&&(h=requestAnimationFrame(U)),!P&&h&&(cancelAnimationFrame(h),h=0)});return E.observe(i),A.observe(i),c.addEventListener("pointermove",C,{passive:!0}),I(),h=requestAnimationFrame(U),()=>{h&&cancelAnimationFrame(h),E.disconnect(),A.disconnect(),c.removeEventListener("pointermove",C),s.deleteBuffer(u),s.deleteShader(l),s.deleteShader(g),s.deleteProgram(f)}},[]);let r=_.current,a=r.tintAmount>0?` sepia(${r.tintAmount}) saturate(${1+r.tintAmount*5}) hue-rotate(${r.tintHue-35}deg)`:"";return fe("div",{ref:n,className:`threeui-background liquid-form${t?` ${t}`:""}`,children:fe("canvas",{ref:o,style:{filter:a.trim()||void 0}})})}function Ye(t){return{render:function(e){$e(e,t)},unmount:function(){je(t)}}}var yt="sivi-metal",gt={},Q={metal:!0},xt=t=>t===void 0||t===""?void 0:isNaN(+t)?t:+t,Ge={ton:"hue",doygunluk:"saturation",parlaklik:"brightness",hiz:"speed",mod:"mode"},bt=t=>{let e=/^#?([0-9a-f]{6})$/i.exec((t||"").trim());if(!e)return;let n=parseInt(e[1],16),o=(n>>16)/255,_=(n>>8&255)/255,r=(n&255)/255,a=Math.max(o,_,r),i=a-Math.min(o,_,r);if(!(i<.04))return 60*(a===o?((_-r)/i+6)%6:a===_?(r-o)/i+2:(o-_)/i+4)},me=matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll(`[data-animasyon="${yt}"]`).forEach(t=>{if(t.dataset.kuruldu)return;t.dataset.kuruldu="1",getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.style.overflow="hidden",Q.foto||(t.setAttribute("aria-hidden","true"),t.style.pointerEvents="none");let e={...gt},n=bt(t.dataset.renk);n!==void 0&&(Q.metal?(e.tintHue=n,e.tintAmount=.8):Q.taban!==void 0&&(e.hue=(n-Q.taban+540)%360-180));for(let i in Ge){let c=xt(t.dataset[i]);c!==void 0&&(e[Ge[i]]=c)}let o=null,_=null,r=()=>{o||me.matches||(_=document.createElement("div"),_.style.cssText="position:absolute;inset:0;opacity:0;transition:opacity .8s",t.prepend(_),o=Ye(_),o.render(Z(pe,e)),_.querySelectorAll("iframe").forEach(i=>i.tabIndex=-1),setTimeout(()=>{_&&(_.style.opacity=1)},250))},a=()=>{o&&(o.unmount(),_.remove(),o=_=null)};new IntersectionObserver(i=>i[i.length-1].isIntersecting?r():a(),{rootMargin:"200px"}).observe(t),me.addEventListener("change",()=>{me.matches&&a()})});})();
