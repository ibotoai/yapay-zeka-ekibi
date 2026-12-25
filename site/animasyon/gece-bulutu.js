/* gece-bulutu: ThreeUI Community (NebulaBackground), MIT, github.com/MengTo/threeui */
(()=>{const s=document.createElement("style");s.textContent=".threeui-background{position:absolute;inset:0;width:100%;height:100%;overflow:hidden}.threeui-background canvas{display:block;width:100%;height:100%}";document.head.append(s)})();
(()=>{var d,ye,tt,T,X,V,xe,z,we,Q,Z,nt,O=Symbol.for("pv"),B={},q=[],ot=/^m(i|n|o|s|text|space)$/,ee=Array.isArray,te=q.slice,A=Object.assign;function H(e){e&&e.parentNode&&e.remove()}function G(e,t,n){var o,a,r,l={},s=arguments.length;for(r in t)r=="key"?o=t[r]:r=="ref"&&typeof e!="function"?a=t[r]:l[r]=t[r];return s>2&&(l.children=s>3?te.call(arguments,2):n),L(e,l,o,a,null)}function L(e,t,n,o,a){var r={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:O,__v:a||++ye,__i:-1,__u:0};return!a&&d.vnode&&d.vnode(r),r}function C(e){return e.children}function P(e,t){this.props=e,this.context=t,this.__g=0}function M(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&M(e.__,e.__i+1)}function ve(e){(8&e.__g||(e.__g|=8,T.push(e),V++))&&X==d.debounceRendering||((X=d.debounceRendering)||queueMicrotask)(ke)}function ke(){try{for(var e,t,n,o,a,r,l,s=1;T.length;)if(d.__k&&d.__k(),T.length>s&&T.sort(xe),e=T.shift(),s=T.length,e&&8&e.__g&&(a=e.__P)&&(o=(t=e.__v).__e,r=[],l=[],(n=A({constructor:O},t)).__v=t.__v+1,d.vnode&&d.vnode(n),oe(a,n,t,e.__n,a.namespaceURI,32&t.__u?[o]:null,r,o||M(t),32&t.__u,l),n.__v=t.__v,n.__.__k[n.__i]=n,Te(r,n,l),t.__=t.__e=null,n.__e!=o))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(u){return u&&(n.__e=u.__e)})}finally{(V=T.length)&&(X||queueMicrotask)(ke)}}function Ee(e,t,n,o,a,r,l,s,u,_,c){var g,p,i,f,b,m,v,h=o.__k||q;for(ee(t)||(t=[t]),u=rt(n,t,h,u,m=t.length),g=0;g<m;g++)(i=n.__k[g])!=null&&(p=~i.__i&&h[i.__i]||B,i.__i=g,v=oe(e,i,p,a,r,l,s,u,_,c),f=i.__e,(p.ref!=i.ref||8&p.__u)&&(p.ref&&re(p.ref,null,i,p),i.ref&&c.push(i.ref,i.__c||f,i)),b=b||f,!(4&i.__u)||i.__v&&u&&u==p.__e&&typeof i.type=="function"?typeof i.type=="function"&&v!==void 0?u=v:f&&(u=f.nextSibling):u=Ce(i,u,e,!p.__v),p.__&&(p.__=p.__e=null),i.__u&=-21);return n.__e=b,u}function rt(e,t,n,o,a){var r,l,s,u,_,c,g,p,i,f=n.length,b=f,m=0,v=0,h=e.__k=Array(a);for(r=0;r<a;r++)(l=t[r])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l!="object"||l.constructor===String?l=h[r]=L(null,l):ee(l)?l=h[r]=L(C,{children:l}):l.constructor===O&&l.__b?l=h[r]=L(l.type,l.props,l.key,l.ref,l.__v):h[r]=l,u=r+m,l.__=e,l.__b=e.__b+1,s=null,~(_=l.__i=at(l,n,u,b))&&(b--,(s=n[_])&&(s.__u|=2)),s&&s.__v?(l.__u|=16,_==u-1?m--:_==u+1?m++:_!=u&&(_>u?m--:m++,v=1)):(~_||(a>f?m--:a<f&&m++),typeof l.type!="function"&&(l.__u|=4))):h[r]=null;if(v){for(c=[],g=[],r=0;r<a;r++)if((l=h[r])&&16&l.__u){for(m=0,p=c.length;m<p;)c[i=m+p>>1]<l.__i?m=i+1:p=i;c[m]=l.__i,g[r]=m+1}for(m=c.length;r--;)g[r]&&(g[r]==m?m--:h[r].__u|=4)}if(b)for(r=0;r<f;r++)!(s=n[r])||2&s.__u||(s.__e==o&&(o=M(s)),ae(s,s));return o}function Ce(e,t,n,o){var a,r,l,s,u;if(typeof e.type=="function"){if(e.props.__P)return t;if(a=e.__k)for(r=0;r<a.length;r++)(l=a[r])&&(l.__=e,t=Ce(l,t,n,!1));return t}for(t&&!t.parentNode&&(t=M(e))&&!t.parentNode&&(t=null),s=e.__e,u=t;u&&u.nodeType==8;)u=u.nextSibling;for(s!=u&&(!o&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function ne(e,t){return t=t||[],e!=null&&typeof e!="boolean"&&(ee(e)?e.some(function(n){ne(n,t)}):t.push(e)),t}function at(e,t,n,o){var a,r=e.key,l=e.type,s=t[n],u=s&&!(2&s.__u);if(s===null&&r==null||u&&r==s.key&&l==s.type)return n;if(o>(u?1:0)){for(a=n-1;a>=0;a--)if((s=t[a])&&!(2&s.__u)&&r==s.key&&l==s.type)return a;for(a=n+1;a<t.length;a++)if((s=t[a])&&!(2&s.__u)&&r==s.key&&l==s.type)return a}return-1}function be(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function j(e,t,n,o,a){var r,l;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||be(e.style,t);if(n)for(t in n)o&&n[t]===o[t]||be(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof o=="function"||(l=Z[t]||(Z[t]=it(t)),(e.__a||(e.__a={}))[t]=Q,r=t!=(t=t.replace(we,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,l,r):e.removeEventListener(t,l,r));else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function it(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[z]==null)t[z]=Q++;else if(t[z]<this.__a[e])return;return n(d.event?d.event(t):t)}}}function oe(e,t,n,o,a,r,l,s,u,_){var c,g,p,i,f,b,m,v,h,x,y,K,de,me,N,he,S,R,E=t.type;if(t.constructor!==O)return null;128&n.__u&&(u=32&n.__u,c=n.__c.__z)&&(t.__u|=u,g=r=[],c.nodeType==8?s=$(c,r):r.push(c),s=r[0]||s),(c=d.__b)&&c(t);e:if(typeof E=="function"){p=l.length;try{if(v=t.props,h=(c=E.prototype)&&c.render,x=(c=E.contextType)&&o[c.__c],y=c?x?x.props.value:c.__:o,(i=n.__c)?(t.__c=i,2&i.__g&&(i.__g|=1)):(h?t.__c=i=new E(v,y):(t.__c=i=new P(v,y),i.constructor=E,i.render=lt),x&&x.sub(i),i.state||(i.state={}),i.__n=o,i.__g|=8,i.__h=[],i.__k=[]),h&&(i.__s||(i.__s=i.state),E.getDerivedStateFromProps&&(i.__s==i.state&&(i.__s=A({},i.__s)),A(i.__s,E.getDerivedStateFromProps(v,i.__s)))),f=i.props,b=i.state,i.__v=t,n.__c){if(v!==f&&h&&!E.getDerivedStateFromProps&&i.componentWillReceiveProps&&i.componentWillReceiveProps(v,y),t.__v==n.__v&&!(8&i.__g)||!(4&i.__g)&&i.shouldComponentUpdate&&i.shouldComponentUpdate(v,i.__s,y)===!1){t.__v!=n.__v&&(i.props=v,i.state=i.__s,i.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(k){k&&(k.__=t)}),q.push.apply(i.__h,i.__k),i.__k=[],i.__h.length&&l.push(i),s=M(n);break e}i.componentWillUpdate&&i.componentWillUpdate(v,i.__s,y),h&&i.componentDidUpdate&&i.__h.push(function(){i.componentDidUpdate(f,b,m)})}else h&&!E.getDerivedStateFromProps&&i.componentWillMount&&i.componentWillMount(),h&&i.componentDidMount&&i.__h.push(i.componentDidMount);i.context=y,i.props=v,i.__P=e,i.__g&=-5,K=d.__r,de=h?1:25;do i.__g&=-9,K&&K(t),c=i.render(i.props,i.state=i.__s,i.context);while(8&i.__g&&--de);h&&(q.push.apply(i.__h,i.__k),i.__k=[]),i.state=i.__s,i.getChildContext&&(o=A({},o,i.getChildContext())),h&&n.__c&&i.getSnapshotBeforeUpdate&&(m=i.getSnapshotBeforeUpdate(f,b)),me=c&&c.type===C&&c.key==null?c.props.children:c,v.__P&&(c=s,a=(e=v.__P).namespaceURI,u=r=null,n.props&&n.props.__P!=e&&(n.__k.some(function(k){k&&ae(k,k)}),n.__k=null),s=n.__k&&M(n,0)),s=Ee(e,me,t,n,o,a,r,l,s,u,_),v.__P&&(t.__e=null,s=c),t.__u&=-161,g&&g.some(H),i.__h.length&&l.push(i),1&i.__g&&(i.__g&=-4)}catch(k){if(l.length=p,t.__v=null,u||r)if(k&&k.then){if(t.__u|=128|u,r){for(~(S=r.indexOf(s||void 0))||(S=r.length);(R=r[S-1])&&R.nodeType==8;)S--;for(;S<r.length;S++)if(R=r[S])if(r[S]=null,N){if(R==he)break}else{if(R.nodeType!=8)break;R.data.startsWith("$s")&&(he=$(N=R))}}if(!N){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;N=s}(c=$(N=t.__c.__z||(t.__c.__z=N)))?(t.__e=N,s=c):t.__e=s,s=s&&s.nextSibling}else r&&r.some(H);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(ge){ge&&(ge.__=t)}),k&&k.then||Se(t),(c=n.__c)&&c.__v!=t&&((t.__c=c).__v=t),d.__e(k,t,n)}}else s=t.__e=st(n.__e,t,n,o,a,r,l,u,_,e);return(c=d.diffed)&&c(t),s}function $(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function Se(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Se))}function Te(e,t,n){for(var o=0;o<n.length;)re(n[o++],n[o++],n[o++]);d.__c&&d.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(r){r.call(a)})}catch(r){d.__e(r,a.__v)}})}function st(e,t,n,o,a,r,l,s,u,_){var c,g,p,i,f,b,m,v,h=n.props||B,x=t.props,y=t.type;if(y=="svg"?a="http://www.w3.org/2000/svg":y=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),r){for(c=0;c<r.length;c++)if((f=r[c])&&(y?f.localName==y:f.nodeType==3)){e=f,r[c]=null;break}}if(!e){if(v=_.ownerDocument||document,!y)return v.createTextNode(x);e=v.createElementNS(a,y,x.is?x:_),s&&(d.__m&&d.__m(t,r),s=!1),r=null}if(y){if(_=y=="template"&&e.content||e,r=y=="textarea"&&x.defaultValue!=null?null:r&&te.call(_.childNodes),!s&&r)for(h={},c=0;c<e.attributes.length;c++)h[(f=e.attributes[c]).name]=f.value;for(c in h)f=h[c],c=="dangerouslySetInnerHTML"?p=f:c=="children"||c in x||c=="value"&&"defaultValue"in x||c=="checked"&&"defaultChecked"in x||j(e,c,null,f,a);for(c in x)f=x[c],c=="children"?i=f:c=="dangerouslySetInnerHTML"?g=f:c=="value"?b=f:c=="checked"?m=f:s&&typeof f!="function"||h[c]===f||j(e,c,f,h[c],a);g?(s||p&&(g.__html==p.__html||g.__html==e.innerHTML)||(e.innerHTML=g.__html),t.__k=[]):(p&&(e.textContent=""),(y=="foreignObject"||a=="http://www.w3.org/1998/Math/MathML"&&ot.test(y))&&(a="http://www.w3.org/1999/xhtml"),Ee(_,i,t,n,o,a,r,l,r?r[0]:n.__k&&M(n,0),s,u),r&&r.some(H)),s&&y!="textarea"||(c="value",y=="progress"&&b==null?e.removeAttribute(c):b==null||b===e[c]&&(y!="progress"||b)||j(e,c,b,h[c],a),c="checked",m!=null&&m!=e[c]&&j(e,c,m,h[c],a))}else h===x||s&&e.data==x||(e.data=x);return e}function re(e,t,n,o){try{typeof e=="function"?t?t.__x=e(t)||1:o&&(o=o.__c||o.__e)&&(t=o.__x)&&(o.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(a){d.__e(a,n)}}function ae(e,t,n){var o,a,r,l;if(d.unmount&&d.unmount(e),!(o=e.ref)||o.current&&o.current!=e.__e||re(o,null,t,e),o=e.__c){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(s){d.__e(s,t)}o.__P=o.__n=null}if(o=e.__k)for(l=0;l<o.length;l++)o[l]&&ae(o[l],t,typeof e.type!="function"||n&&!e.props.__P);n||((o=e.__c)&&(o=o.__z)&&(a=$(o,r=[]))&&(o==e.__e&&r.some(H),H(a),H(o)),H(e.__e)),e.__e=e.__c=e.__=null}function lt(e,t,n){return this.constructor(e,n)}function ie(e,t){var n,o,a,r;d.__&&d.__(e,t),t.nodeType==9&&(t=t.documentElement),o=(n=e&&32&e.__u)?null:t.__k,t.__k=L(C,{children:[e]}),a=[],r=[],oe(t,t.__k,o||B,B,t.namespaceURI,o?null:t.firstChild?te.call(t.childNodes):null,a,o?o.__e:t.firstChild,n,r),Te(a,t.__k,r),t.__k.props.children=null}d={__e:function(e,t,n,o){for(var a,r,l;t=t.__;)if((a=t.__c)&&(t=a.__v)&&!(1&a.__g)){a.__g|=4;try{if((l=(r=a.constructor)&&r.getDerivedStateFromError)&&a.setState(r.getDerivedStateFromError(e)),a.componentDidCatch&&(a.componentDidCatch(e,o||{}),l=1),l&&8&a.__g)return void(a.__g|=2)}catch(s){e=s}}throw V=0,e}},ye=0,tt=function(e){return e!=null&&e.constructor===O},P.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=A({},this.state)),typeof e=="function"&&(e=e(A({},n),this.props)),e&&(A(n,e),this.__v&&(t&&this.__k.push(t),ve(this)))},P.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),ve(this))},P.prototype.render=C,T=[],V=0,xe=function(e,t){return e.__v.__b-t.__v.__b},z=Symbol(),we=/(PointerCapture)$|Capture$/i,Q=0,Z={},nt=0;var Ie,D,Pe,ct=Object.is,Ne=0,De=[],J=[],w=d,Re=w.__r,He=w.diffed,Ae=w.__c,Me=w.unmount;function ut(e){var t=Ie++;w.__h&&w.__h(D,t,Ne||e),Ne=0;var n=D.__H||(D.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function le(e,t){var n=ut(7);return pt(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Le(e){for(var t,n=[],o=function(){try{U(t)}catch(a){e?w.__e(a,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw a},n.push(t))}};t=J.shift();)o();J=n}function _t(){var e;do for(Le(1);e=De.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(U),t.__h.some(se),t.__h=[]}catch(n){t.__h=[],w.__e(n,e.__v)}}while(J.length)}w.__k=Le,w.__r=function(e){Re&&Re(e);var t=e.__c,n=t.__H;n&&(D==t?t.__h=[]:(n.__h.some(U),n.__h.some(se)),n.__h=[],n.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})),D=t,Ie=0},w.diffed=function(e){He&&He(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Fe(De.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),D=null},w.__c=function(e,t){t.some(function(n){try{n.__h.some(U),n.__h=n.__h.filter(function(o){return!o.__||se(o)})}catch(o){n.__h=[function(){throw o}]}}),Ae&&Ae(e,t)},w.unmount=function(e){Me&&Me(e);var t,n,o=e.__c;o&&o.__H&&(o.__H.__.some(function(a){try{if(a.__P&&a.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}a.__P=n,Fe(J.push(a))}else U(a)}catch(r){t=r}}),o.__H=void 0,t&&w.__e(t,o.__v))};var We=typeof requestAnimationFrame=="function";function ft(e){var t=function(){clearTimeout(n),We&&cancelAnimationFrame(o),setTimeout(e)},n=setTimeout(t,35),o=We&&requestAnimationFrame(t)}function Fe(e){e!=1&&Pe==w.requestAnimationFrame||((Pe=w.requestAnimationFrame)||ft)(_t)}function U(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function se(e){e.__c=e.__()}function pt(e,t){return!e||e.length!=t.length||t.some(function(n,o){return!ct(n,e[o])})}var Oe=Object.assign;var ht=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var gt=Symbol.for("react.element"),vt=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,bt=/[A-Z0-9]/g,yt=typeof document<"u";var xt=function(e){return/fil|che|rad/.test(e)};function ze(e,t,n){return t.__k==null&&(t.textContent=""),ie(e,t),typeof n=="function"&&n(),e?e.__c:null}P.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(P.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var Ue=d.event;d.event=function(e){return Ue&&(e=Ue(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var wt={configurable:!0,get:function(){return this.class}},je=d.vnode;d.vnode=function(e){if(typeof e.type=="string")(function(o){var a=o.props,r=o.type,l={},s=r.indexOf("-")==-1;for(var u in a){var _=a[u];if(!(u=="value"&&"defaultValue"in a&&_==null||yt&&u=="children"&&r=="noscript"||u=="class"||u=="className")){if(u=="style"&&_&&_.constructor==Object){var c=void 0;for(var g in _)typeof _[g]!="number"||ht.test(g)||(c||(c=_=Oe({},_)),_[g]+="px")}else if(u=="defaultValue"&&"value"in a&&a.value==null)u="value";else if(u=="download"&&_===!0)_="";else if(u=="translate"&&_==="no")_=!1;else if(u[0]=="o"&&u[1]=="n"){var p=u.toLowerCase();p=="ondoubleclick"?u="ondblclick":p!="onchange"||r!="input"&&r!="textarea"||xt(a.type)?p=="onfocus"?u="onfocusin":p=="onblur"&&(u="onfocusout"):p=u="oninput",p=="oninput"&&l[u=p]&&(u="oninputCapture")}else s&&u!="children"&&vt.test(u)?u=u.replace(bt,"-$&").toLowerCase():_===null&&(_=void 0);l[u]=_}}r=="select"&&(function(i,f){var b=f.defaultValue!=null?f.defaultValue:f.multiple&&Array.isArray(f.value)?f.value:null;b!=null&&(f.value=ne(i.children).forEach(function(m){m.props.selected=f.multiple?b.indexOf(m.props.value)!=-1:b==m.props.value}))})(a,l),a.class&&!a.className?(l.class=a.class,Object.defineProperty(l,"className",wt)):a.className&&(l.class=l.className=a.className),o.props=l})(e);else if(typeof e.type=="function"&&("ref"in e.props&&"prototype"in e.type&&e.type.prototype.render&&(e.ref=e.props.ref,delete e.props.ref),e.type.defaultProps)){var t=Oe({},e.props);for(var n in e.type.defaultProps)t[n]===void 0&&(t[n]=e.type.defaultProps[n]);e.props=t}e.ref&&!("ref"in e.props)&&Object.defineProperty(e.props,"ref",{value:e.ref,configurable:!0,writable:!0}),e.$$typeof=gt,je&&je(e)};function $e(e){return!!e.__k&&(ie(null,e),!0)}var Ve="";var Be="";var qe="";var Ge=`<!DOCTYPE html>\r
<html lang="en">\r
<head><script>window.gsap=window.ScrollTrigger=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==="then"?undefined:window.gsap,apply:()=>window.gsap})<\/script>\r
<meta charset="UTF-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1.0">\r
<title>Julian Vance — Digital Craftsman</title>\r
\r
\r
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>\r
\r
\r
\r
\r
\r
</head>\r
<body class="bg-[#09090b] text-white antialiased bg-fixed" style="font-family:'Inter',ui-sans-serif,system-ui,sans-serif;">\r
\r
  <!-- WebGL Nebula Background -->\r
  <canvas id="bg-canvas" class="fixed inset-0 w-full h-full pointer-events-none" style="z-index:0;"></canvas>\r
\r
  <!-- Grain overlay -->\r
  <div class="fixed inset-0 pointer-events-none" style="z-index:1; opacity:0.08; mix-blend-mode:overlay; background-image:url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22/%3E%3C/filter%3E%3Crect width=%22200%22 height=%22200%22 filter=%22url(%23n)%22/%3E%3C/svg%3E');"></div>\r
\r
  <!-- Soft readability vignette -->\r
  <div class="fixed inset-0 pointer-events-none" style="z-index:1; background:radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(9,9,11,0.65) 100%);"></div>\r
\r
  <!-- Page -->\r
  <main class="relative flex flex-col justify-between" style="z-index:10; min-height:140vh;">\r
\r
    <!-- Header containing Nav, CTA, Tagline, and Subheading -->\r
    <header class="px-6 sm:px-12 pt-8 sm:pt-10 flex flex-col gap-10 sm:gap-14">\r
      \r
      <!-- Header Navigation & CTA -->\r
      <div class="flex items-center justify-between w-full">\r
        <nav aria-label="Primary navigation" class="flex items-center gap-5 sm:gap-8 text-xs sm:text-sm font-medium uppercase tracking-widest text-neutral-300">\r
          <span class="inline-flex overflow-hidden"><a href="#" class="header-word inline-block will-change-transform hover:text-indigo-400 transition-colors" style="transition-duration:150ms;">Work</a></span>\r
          <span class="inline-flex overflow-hidden"><a href="#" class="header-word inline-block will-change-transform hover:text-indigo-400 transition-colors" style="transition-duration:150ms;">Experiments</a></span>\r
          <span class="inline-flex overflow-hidden"><a href="#" class="header-word inline-block will-change-transform hover:text-indigo-400 transition-colors" style="transition-duration:150ms;">Journal</a></span>\r
        </nav>\r
\r
        <div class="inline-flex overflow-hidden rounded-full p-[1px] bg-gradient-to-r from-indigo-500/40 via-purple-500/40 to-indigo-500/40 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)] header-word will-change-transform">\r
          <a href="#" class="px-4 py-1.5 sm:px-5 sm:py-2 rounded-full bg-gradient-to-b from-[#2a2a2e] to-[#09090b] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),inset_0_-1px_1px_rgba(0,0,0,0.6)] text-xs sm:text-sm font-medium text-white hover:from-[#323236] hover:to-[#121216] transition-colors flex items-center gap-1.5 sm:gap-2 drop-shadow-sm">\r
            Start Project\r
            \r
          </a>\r
        </div>\r
      </div>\r
\r
      <!-- Tagline & Subheading -->\r
      <div class="flex flex-col gap-3">\r
        <p id="tagline-container" class="text-xs sm:text-sm font-light text-neutral-200 leading-relaxed max-w-xs">\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">Creative</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">developer,</span></span>\r
          <br>\r
          <em style="font-family:'Newsreader',serif;" class="italic">\r
            <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">crafting</span></span>\r
            <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">digital</span></span>\r
            <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">spaces</span></span>\r
            <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">with</span></span>\r
            <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">intent,</span></span>\r
          </em>\r
          <br>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">merging</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">form</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">and</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="tagline-word inline-block will-change-transform">function.</span></span>\r
        </p>\r
\r
        <p id="subheading-container" class="text-xs sm:text-sm font-light text-neutral-400 leading-relaxed max-w-sm mt-2">\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">Specializing</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">in</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">kinetic</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">interfaces</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">and</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">highly</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">interactive</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">web</span></span>\r
          <span class="inline-flex overflow-hidden pb-0.5 -mb-0.5"><span class="subheading-word inline-block will-change-transform">experiences.</span></span>\r
        </p>\r
      </div>\r
    </header>\r
\r
    <!-- Giant name -->\r
    <section aria-label="Introduction" class="flex-1 flex items-end sm:items-center">\r
      <h1 class="w-full flex flex-col lg:flex-row lg:items-baseline lg:justify-between px-6 sm:px-12 gap-2 lg:gap-8 select-none tracking-tight">\r
        <span class="block overflow-hidden pb-2 lg:pb-6">\r
          <span id="name-first" class="block font-normal text-neutral-100 will-change-transform" style="font-size:clamp(4rem,16vw,15rem); line-height:0.95;">Julian</span>\r
        </span>\r
        <span class="block overflow-visible">\r
          <span class="block overflow-hidden pb-4 lg:pb-8 -mb-4 lg:-mb-8">\r
            <span id="name-last" class="block italic pr-2 will-change-transform" style="font-family:'Newsreader',serif; font-weight:300; font-size:clamp(4.25rem,17vw,16rem); line-height:0.95; background:linear-gradient(100deg,#818cf8 0%,#c084fc 45%,#e2e8f0 80%); -webkit-background-clip:text; background-clip:text; color:transparent;">Vance<span style="background:linear-gradient(100deg,#cbd5e1,#f1f5f9); -webkit-background-clip:text; background-clip:text; color:transparent;">.</span></span>\r
          </span>\r
        </span>\r
      </h1>\r
    </section>\r
\r
    <!-- Bottom bar with Gradient Border -->\r
    <footer class="relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent">\r
      <div class="flex flex-col sm:flex-row items-center sm:items-center justify-between px-6 sm:px-12 py-5 sm:py-6 gap-4 sm:gap-0">\r
\r
        <div class="flex items-center gap-2 text-xs sm:text-sm font-medium uppercase" style="letter-spacing:0.1em;">\r
          <span class="inline-flex overflow-hidden"></span>\r
          <span class="inline-flex overflow-hidden"><span class="footer-word inline-block will-change-transform">V8.0</span></span>\r
        </div>\r
\r
        <nav aria-label="Social links" class="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium uppercase text-neutral-200" style="letter-spacing:0.1em;">\r
          <a href="#" class="hover:text-indigo-400 transition-colors inline-flex overflow-hidden" style="transition-duration:150ms;">\r
            <span class="footer-word inline-block will-change-transform">Github</span>\r
          </a>\r
          <span class="text-neutral-600 font-light inline-flex overflow-hidden">\r
            <span class="footer-word inline-block will-change-transform">/</span>\r
          </span>\r
          <a href="#" class="hover:text-indigo-400 transition-colors inline-flex overflow-hidden" style="transition-duration:150ms;">\r
            <span class="footer-word inline-block will-change-transform">Twitter</span>\r
          </a>\r
          <span class="text-neutral-600 font-light inline-flex overflow-hidden">\r
            <span class="footer-word inline-block will-change-transform">/</span>\r
          </span>\r
          <a href="#" class="hover:text-indigo-400 transition-colors inline-flex overflow-hidden" style="transition-duration:150ms;">\r
            <span class="footer-word inline-block will-change-transform">LinkedIn</span>\r
          </a>\r
        </nav>\r
\r
        <nav aria-label="Secondary links" class="flex items-center gap-5 sm:gap-8 text-xs sm:text-sm font-medium uppercase" style="letter-spacing:0.1em;">\r
          <a href="#" class="hover:text-indigo-400 transition-colors inline-flex overflow-hidden" style="transition-duration:150ms;">\r
            <span class="footer-word inline-block will-change-transform">Home</span>\r
          </a>\r
          <a href="#" class="hover:text-indigo-400 transition-colors inline-flex overflow-hidden" style="transition-duration:150ms;">\r
            <span class="footer-word inline-block will-change-transform">Archive</span>\r
          </a>\r
          <a href="#" class="hover:text-indigo-400 transition-colors inline-flex overflow-hidden" style="transition-duration:150ms;">\r
            <span class="footer-word inline-block will-change-transform">Contact</span>\r
          </a>\r
        </nav>\r
\r
      </div>\r
    </footer>\r
  </main>\r
\r
  <script>\r
    // ---------- WebGL indigo nebula background ----------\r
    (function () {\r
      const canvas = document.getElementById('bg-canvas');\r
      const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: false });\r
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
      renderer.setSize(window.innerWidth, window.innerHeight);\r
\r
      const scene = new THREE.Scene();\r
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);\r
\r
      const uniforms = {\r
        u_time: { value: 0 },\r
        u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },\r
        u_mouse: { value: new THREE.Vector2(0.5, 0.5) }\r
      };\r
\r
      const fragmentShader = \`\r
        precision highp float;\r
        uniform float u_time;\r
        uniform vec2 u_resolution;\r
        uniform vec2 u_mouse;\r
\r
        vec3 mod289(vec3 x){return x - floor(x*(1.0/289.0))*289.0;}\r
        vec2 mod289(vec2 x){return x - floor(x*(1.0/289.0))*289.0;}\r
        vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}\r
        float snoise(vec2 v){\r
          const vec4 C = vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);\r
          vec2 i = floor(v + dot(v, C.yy));\r
          vec2 x0 = v - i + dot(i, C.xx);\r
          vec2 i1 = (x0.x > x0.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);\r
          vec4 x12 = x0.xyxy + C.xxzz;\r
          x12.xy -= i1;\r
          i = mod289(i);\r
          vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));\r
          vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);\r
          m = m*m; m = m*m;\r
          vec3 x = 2.0 * fract(p * C.www) - 1.0;\r
          vec3 h = abs(x) - 0.5;\r
          vec3 ox = floor(x + 0.5);\r
          vec3 a0 = x - ox;\r
          m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);\r
          vec3 g;\r
          g.x = a0.x * x0.x + h.x * x0.y;\r
          g.yz = a0.yz * x12.xz + h.yz * x12.yw;\r
          return 130.0 * dot(m, g);\r
        }\r
        float fbm(vec2 p){\r
          float v = 0.0; float a = 0.55;\r
          for(int i=0;i<4;i++){ v += a*snoise(p); p *= 2.05; a *= 0.5; }\r
          return v;\r
        }\r
\r
        void main(){\r
          vec2 uv = gl_FragCoord.xy / u_resolution.xy;\r
          vec2 p = uv;\r
          p.x *= u_resolution.x / u_resolution.y;\r
\r
          float t = u_time * 0.05;\r
          vec2 drift = (u_mouse - 0.5) * 0.12;\r
\r
          // warp coordinates for fluid motion\r
          vec2 st = p * 0.85 + drift;\r
          st += vec2(fbm(st + t), fbm(st - t)) * 0.35;\r
\r
          vec3 col = vec3(0.005, 0.005, 0.012); // deep zinc base\r
\r
          // main indigo mass, weighted to the right / upper-right\r
          vec2 c1 = vec2(u_resolution.x / u_resolution.y * 0.62, 0.85) + drift;\r
          float d1 = length(p - c1);\r
          float n1 = fbm(st * 1.4 + t * 2.0);\r
          float mass = smoothstep(1.15, 0.05, d1 + n1 * 0.32);\r
\r
          // vertical sweeping tongue of light\r
          float tongue = smoothstep(0.55, 0.02, abs(p.x - (u_resolution.x/u_resolution.y*0.58) - n1*0.22)) * smoothstep(1.2, 0.1, abs(uv.y - 0.55));\r
\r
          // secondary far-right glow\r
          vec2 c2 = vec2(u_resolution.x / u_resolution.y * 1.05, 0.5);\r
          float d2 = length(p - c2);\r
          float mass2 = smoothstep(0.9, 0.0, d2 + fbm(st*1.1 - t)*0.25);\r
\r
          vec3 deepIndigo = vec3(0.05, 0.02, 0.15);\r
          vec3 purple = vec3(0.2, 0.1, 0.6);\r
          vec3 hotViolet = vec3(0.5, 0.3, 1.0);\r
\r
          col = mix(col, deepIndigo, clamp(mass*0.9 + mass2*0.7, 0.0, 1.0));\r
          col = mix(col, purple, clamp(mass*mass*1.1 + mass2*0.55, 0.0, 1.0));\r
          col += hotViolet * tongue * mass * 0.85;\r
\r
          // breathing pulse\r
          float pulse = 0.92 + 0.08 * sin(u_time * 0.4);\r
          col *= pulse;\r
\r
          // vignette\r
          float vig = smoothstep(1.6, 0.35, length(uv - vec2(0.45, 0.5)));\r
          col *= mix(0.55, 1.0, vig);\r
\r
          // keep left side dark for the sans name\r
          col *= mix(0.35, 1.0, smoothstep(0.0, 0.55, uv.x));\r
\r
          gl_FragColor = vec4(col, 1.0);\r
        }\r
      \`;\r
\r
      const material = new THREE.ShaderMaterial({\r
        uniforms: uniforms,\r
        vertexShader: 'void main(){ gl_Position = vec4(position, 1.0); }',\r
        fragmentShader: fragmentShader\r
      });\r
\r
      scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));\r
\r
      const mouseTarget = { x: 0.5, y: 0.5 };\r
      window.addEventListener('pointermove', function (e) {\r
        mouseTarget.x = e.clientX / window.innerWidth;\r
        mouseTarget.y = 1.0 - e.clientY / window.innerHeight;\r
      });\r
\r
      window.addEventListener('resize', function () {\r
        renderer.setSize(window.innerWidth, window.innerHeight);\r
        uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);\r
      });\r
\r
      const clock = new THREE.Clock();\r
      (function animate() {\r
        requestAnimationFrame(animate);\r
        uniforms.u_time.value = clock.getElapsedTime();\r
        uniforms.u_mouse.value.x += (mouseTarget.x - uniforms.u_mouse.value.x) * 0.03;\r
        uniforms.u_mouse.value.y += (mouseTarget.y - uniforms.u_mouse.value.y) * 0.03;\r
        renderer.render(scene, camera);\r
      })();\r
    })();\r
\r
    // ---------- GSAP entrance choreography & ScrollTrigger ----------\r
    (function () {\r
      gsap.registerPlugin(ScrollTrigger);\r
\r
      gsap.set('#name-first, #name-last', { yPercent: 110 });\r
      gsap.set('.header-word, .tagline-word, .subheading-word, .footer-word', { yPercent: 110 });\r
\r
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });\r
\r
      // Header Navigation and CTA reveal immediately on load, followed by the Name\r
      tl.to('.header-word', { yPercent: 0, duration: 1.0, stagger: 0.04 }, 0.1)\r
        .to('#name-first', { yPercent: 0, duration: 1.4 }, 0.2)\r
        .to('#name-last', { yPercent: 0, duration: 1.4 }, 0.38);\r
\r
      // Masked staggered word reveal on scroll (Tagline)\r
      gsap.to('.tagline-word', {\r
        scrollTrigger: {\r
          trigger: '#tagline-container',\r
          start: 'top 95%'\r
        },\r
        yPercent: 0,\r
        duration: 1.0,\r
        stagger: 0.04,\r
        ease: 'power4.out'\r
      });\r
\r
      // Masked staggered word reveal on scroll (Subheading)\r
      gsap.to('.subheading-word', {\r
        scrollTrigger: {\r
          trigger: '#subheading-container',\r
          start: 'top 95%'\r
        },\r
        yPercent: 0,\r
        duration: 1.0,\r
        stagger: 0.03,\r
        ease: 'power4.out'\r
      });\r
\r
      // Masked staggered word reveal on scroll (Footer)\r
      gsap.to('.footer-word', {\r
        scrollTrigger: {\r
          trigger: 'footer',\r
          start: 'top 95%'\r
        },\r
        yPercent: 0,\r
        duration: 0.9,\r
        stagger: 0.03,\r
        ease: 'power4.out'\r
      });\r
    })();\r
  <\/script>\r
</body>\r
</html>`;var Je="";var Ye="";var Ke="";var Rt=Symbol.for("pv"),Ht=0;function ce(e,t,n,o,a,r){t||(t={});var l,s,u=t;if("ref"in u&&typeof e!="function")for(s in u={},t)s=="ref"?l=t[s]:u[s]=t[s];var _={type:e,props:u,key:n,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Rt,__v:--Ht,__i:-1,__u:0};return(a||r)&&(_.__source=a,_.__self=r),d.vnode&&d.vnode(_),_}var ue={hue:0,saturation:1,brightness:1},F={neon:{title:"Animated neon typography",source:qe,background:e=>e==="light"?"#f4f4f2":"#090909",targets:[{selector:"#board",role:"ui",width:"1040px"}],presentation:"animated-typography"},luminaWeaversCloth:{title:"Woven Cloth kinetic textile",source:Ye,background:"#16090b",targets:[{selector:"body > div.fixed.inset-0.overflow-hidden.z-0",role:"background"}],presentation:"woven-cloth-label"},julianVanceNebula:{title:"Julian Vance nebula background",source:Ge,background:"#09090b",targets:[{selector:"#bg-canvas",role:"background"}]},fluid:{title:"Aura UI fluid background",source:Be,background:"#030306",targets:[{selector:"#bg-canvas",role:"background"}]},nexusUnifiedFlow:{title:"Nexus unified halftone flow",source:Ke,background:"#000000",targets:[{selector:"#glcanvas",role:"background"}]},emberStorm:{title:"Aeonix ember storm",source:Ve,background:"#080503",targets:[{selector:"#gl",role:"background"}]},engravedCertificate:{title:"Kinetic Lathe certificate",source:Je,background:"#ded6c2",targets:[{selector:"#cert",role:"ui",width:"720px"}]}};function _e(e,t,n){return Math.min(n,Math.max(t,e))}function Xe(e,t,n){if(!e.includes(t))throw new Error(`Neuform source adapter could not find: ${t}`);return e.replace(t,n)}function At(e){return[["return { t0: after + 5.6 + frnd() * 7.2, dur: total, segs: segs };","return { t0: after + 1.25 + frnd() * 1.75, dur: total, segs: segs };"],["if (!ev) ev = nextEvent(4.2);","if (!ev) ev = nextEvent(0.55);"],["cap = Math.min((W - W * 0.12) / blockW, (H - H * 0.18) / blockH);","cap = Math.min((W - W * 0.20) / blockW, (H - H * 0.28) / blockH);"],["var y0 = (H - blockH * cap) * 0.48;","var y0 = (H - blockH * cap) / 2;"]].reduce((t,[n,o])=>Xe(t,n,o),e)}function Mt(e){return[["x.fillText('L W', W/2, 190);","x.fillText('W C', W/2, 190);"],["x.fillText('· KYOTO ·', W/2, 246);","x.fillText('· WOVEN CLOTH ·', W/2, 246);"],["x.fillText('LUMINA', W/2, 400);","x.fillText('WOVEN', W/2, 400);"],["x.fillText('WEAVERS', W/2, 520);","x.fillText('CLOTH', W/2, 520);"],["x.fillText('K I N E T I C   T E X T I L E S   ·   2 0 2 4', W/2, 626);","x.fillText('T E X T I L E   S I M U L A T I O N', W/2, 626);"]].reduce((t,[n,o])=>Xe(t,n,o),e)}function Ze(e,t){return typeof e.background=="function"?e.background(t):e.background}function Wt(e,t){let n=JSON.stringify(e.targets).replace(/</g,"\\u003c"),o=Ze(e,t),a=t==="light"?"grayscale(1) invert(1) contrast(1.08)":"grayscale(1) contrast(1.08)",r=e.presentation==="animated-typography"?`
@keyframes sf-neon-type-breathe {
  0%, 100% { transform: translate3d(0, 3px, 0) scale(0.988); opacity: 0.88; }
  45% { transform: translate3d(0, -3px, 0) scale(1); opacity: 1; }
  68% { transform: translate3d(0, 0, 0) scale(0.996); opacity: 0.96; }
}
#board { overflow: visible !important; }
#neon {
  transform-origin: 50% 52%;
  animation: sf-neon-type-breathe 5.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  filter: ${a};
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
<\/script>`;return(e.presentation==="animated-typography"?At(e.source):e.presentation==="woven-cloth-label"?Mt(e.source):e.source).replace(/<\/head>/i,`${l}</head>`).replace(/<\/body>/i,`${s}</body>`)}function Ft({definition:e,mode:t="dark",hue:n=ue.hue,saturation:o=ue.saturation,brightness:a=ue.brightness,className:r,style:l}){let s=t==="light"?"light":"dark",u=Ze(e,s),_=le(()=>Wt(e,s),[e,s]),c=_e(n,-180,180),g=_e(o,0,2),p=_e(a,.35,1.65),i=c===0&&g===1&&p===1?void 0:`hue-rotate(${c}deg) saturate(${g}) brightness(${p})`;return ce("iframe",{className:r,"data-mode":s,title:e.title,srcDoc:_,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:u,filter:i,...l}})}function I(e){return function(n){return ce(Ft,{...n,definition:e})}}var Rn=I(F.neon),Hn=I(F.luminaWeaversCloth),fe=I(F.julianVanceNebula),An=I(F.fluid),Mn=I(F.nexusUnifiedFlow),Wn=I(F.emberStorm),Fn=I(F.engravedCertificate);function Qe(e){return{render:function(t){ze(t,e)},unmount:function(){$e(e)}}}var It="gece-bulutu",Dt={},Y={taban:256},Lt=e=>e===void 0||e===""?void 0:isNaN(+e)?e:+e,et={ton:"hue",doygunluk:"saturation",parlaklik:"brightness",hiz:"speed",mod:"mode"},Ot=e=>{let t=/^#?([0-9a-f]{6})$/i.exec((e||"").trim());if(!t)return;let n=parseInt(t[1],16),o=(n>>16)/255,a=(n>>8&255)/255,r=(n&255)/255,l=Math.max(o,a,r),s=l-Math.min(o,a,r);if(!(s<.04))return 60*(l===o?((a-r)/s+6)%6:l===a?(r-o)/s+2:(o-a)/s+4)},pe=matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll(`[data-animasyon="${It}"]`).forEach(e=>{if(e.dataset.kuruldu)return;e.dataset.kuruldu="1",getComputedStyle(e).position==="static"&&(e.style.position="relative"),e.style.overflow="hidden",Y.foto||(e.setAttribute("aria-hidden","true"),e.style.pointerEvents="none");let t={...Dt},n=Ot(e.dataset.renk);n!==void 0&&(Y.metal?(t.tintHue=n,t.tintAmount=.8):Y.taban!==void 0&&(t.hue=(n-Y.taban+540)%360-180));for(let s in et){let u=Lt(e.dataset[s]);u!==void 0&&(t[et[s]]=u)}let o=null,a=null,r=()=>{o||pe.matches||(a=document.createElement("div"),a.style.cssText="position:absolute;inset:0;opacity:0;transition:opacity .8s",e.prepend(a),o=Qe(a),o.render(G(fe,t)),a.querySelectorAll("iframe").forEach(s=>s.tabIndex=-1),setTimeout(()=>{a&&(a.style.opacity=1)},250))},l=()=>{o&&(o.unmount(),a.remove(),o=a=null)};new IntersectionObserver(s=>s[s.length-1].isIntersecting?r():l(),{rootMargin:"200px"}).observe(e),pe.addEventListener("change",()=>{pe.matches&&l()})});})();
