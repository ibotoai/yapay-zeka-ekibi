/* altin-damar: ThreeUI Community (FlowField), MIT, github.com/MengTo/threeui */
(()=>{const s=document.createElement("style");s.textContent=".threeui-background{position:absolute;inset:0;width:100%;height:100%;overflow:hidden}.threeui-background canvas{display:block;width:100%;height:100%}";document.head.append(s)})();
(()=>{var m,Le,Nt,z,ue,ee,Te,Z,Ae,_e,pe,Mt,X=Symbol.for("pv"),te={},ne=[],Ot=/^m(i|n|o|s|text|space)$/,de=Array.isArray,fe=ne.slice,B=Object.assign;function U(e){e&&e.parentNode&&e.remove()}function re(e,t,n){var i,r,o,a={},s=arguments.length;for(o in t)o=="key"?i=t[o]:o=="ref"&&typeof e!="function"?r=t[o]:a[o]=t[o];return s>2&&(a.children=s>3?fe.call(arguments,2):n),Y(e,a,i,r,null)}function Y(e,t,n,i,r){var o={type:e,props:t,key:n,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:X,__v:r||++Le,__i:-1,__u:0};return!r&&m.vnode&&m.vnode(o),o}function A(e){return e.children}function j(e,t){this.props=e,this.context=t,this.__g=0}function G(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&G(e.__,e.__i+1)}function Pe(e){(8&e.__g||(e.__g|=8,z.push(e),ee++))&&ue==m.debounceRendering||((ue=m.debounceRendering)||queueMicrotask)($e)}function $e(){try{for(var e,t,n,i,r,o,a,s=1;z.length;)if(m.__k&&m.__k(),z.length>s&&z.sort(Te),e=z.shift(),s=z.length,e&&8&e.__g&&(r=e.__P)&&(i=(t=e.__v).__e,o=[],a=[],(n=B({constructor:X},t)).__v=t.__v+1,m.vnode&&m.vnode(n),he(r,n,t,e.__n,r.namespaceURI,32&t.__u?[i]:null,o,i||G(t),32&t.__u,a),n.__v=t.__v,n.__.__k[n.__i]=n,We(o,n,a),t.__=t.__e=null,n.__e!=i))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(l){return l&&(n.__e=l.__e)})}finally{(ee=z.length)&&(ue||queueMicrotask)($e)}}function De(e,t,n,i,r,o,a,s,l,p,u){var g,d,c,_,v,h,y,f=i.__k||ne;for(de(t)||(t=[t]),l=Et(n,t,f,l,h=t.length),g=0;g<h;g++)(c=n.__k[g])!=null&&(d=~c.__i&&f[c.__i]||te,c.__i=g,y=he(e,c,d,r,o,a,s,l,p,u),_=c.__e,(d.ref!=c.ref||8&d.__u)&&(d.ref&&ge(d.ref,null,c,d),c.ref&&u.push(c.ref,c.__c||_,c)),v=v||_,!(4&c.__u)||c.__v&&l&&l==d.__e&&typeof c.type=="function"?typeof c.type=="function"&&y!==void 0?l=y:_&&(l=_.nextSibling):l=ze(c,l,e,!d.__v),d.__&&(d.__=d.__e=null),c.__u&=-21);return n.__e=v,l}function Et(e,t,n,i,r){var o,a,s,l,p,u,g,d,c,_=n.length,v=_,h=0,y=0,f=e.__k=Array(r);for(o=0;o<r;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a!="object"||a.constructor===String?a=f[o]=Y(null,a):de(a)?a=f[o]=Y(A,{children:a}):a.constructor===X&&a.__b?a=f[o]=Y(a.type,a.props,a.key,a.ref,a.__v):f[o]=a,l=o+h,a.__=e,a.__b=e.__b+1,s=null,~(p=a.__i=Pt(a,n,l,v))&&(v--,(s=n[p])&&(s.__u|=2)),s&&s.__v?(a.__u|=16,p==l-1?h--:p==l+1?h++:p!=l&&(p>l?h--:h++,y=1)):(~p||(r>_?h--:r<_&&h++),typeof a.type!="function"&&(a.__u|=4))):f[o]=null;if(y){for(u=[],g=[],o=0;o<r;o++)if((a=f[o])&&16&a.__u){for(h=0,d=u.length;h<d;)u[c=h+d>>1]<a.__i?h=c+1:d=c;u[h]=a.__i,g[o]=h+1}for(h=u.length;o--;)g[o]&&(g[o]==h?h--:f[o].__u|=4)}if(v)for(o=0;o<_;o++)!(s=n[o])||2&s.__u||(s.__e==i&&(i=G(s)),ye(s,s));return i}function ze(e,t,n,i){var r,o,a,s,l;if(typeof e.type=="function"){if(e.props.__P)return t;if(r=e.__k)for(o=0;o<r.length;o++)(a=r[o])&&(a.__=e,t=ze(a,t,n,!1));return t}for(t&&!t.parentNode&&(t=G(e))&&!t.parentNode&&(t=null),s=e.__e,l=t;l&&l.nodeType==8;)l=l.nextSibling;for(s!=l&&(!i&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function me(e,t){return t=t||[],e!=null&&typeof e!="boolean"&&(de(e)?e.some(function(n){me(n,t)}):t.push(e)),t}function Pt(e,t,n,i){var r,o=e.key,a=e.type,s=t[n],l=s&&!(2&s.__u);if(s===null&&o==null||l&&o==s.key&&a==s.type)return n;if(i>(l?1:0)){for(r=n-1;r>=0;r--)if((s=t[r])&&!(2&s.__u)&&o==s.key&&a==s.type)return r;for(r=n+1;r<t.length;r++)if((s=t[r])&&!(2&s.__u)&&o==s.key&&a==s.type)return r}return-1}function Re(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function J(e,t,n,i,r){var o,a;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof i=="string"&&(e.style.cssText=i=""),i)for(t in i)n&&t in n||Re(e.style,t);if(n)for(t in n)i&&n[t]===i[t]||Re(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof i=="function"||(a=pe[t]||(pe[t]=Rt(t)),(e.__a||(e.__a={}))[t]=_e,o=t!=(t=t.replace(Ae,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,a,o):e.removeEventListener(t,a,o));else{if(r=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function Rt(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[Z]==null)t[Z]=_e++;else if(t[Z]<this.__a[e])return;return n(m.event?m.event(t):t)}}}function he(e,t,n,i,r,o,a,s,l,p){var u,g,d,c,_,v,h,y,f,b,x,D,W,I,O,H,R,L,E=t.type;if(t.constructor!==X)return null;128&n.__u&&(l=32&n.__u,u=n.__c.__z)&&(t.__u|=l,g=o=[],u.nodeType==8?s=Q(u,o):o.push(u),s=o[0]||s),(u=m.__b)&&u(t);e:if(typeof E=="function"){d=a.length;try{if(y=t.props,f=(u=E.prototype)&&u.render,b=(u=E.contextType)&&i[u.__c],x=u?b?b.props.value:u.__:i,(c=n.__c)?(t.__c=c,2&c.__g&&(c.__g|=1)):(f?t.__c=c=new E(y,x):(t.__c=c=new j(y,x),c.constructor=E,c.render=Tt),b&&b.sub(c),c.state||(c.state={}),c.__n=i,c.__g|=8,c.__h=[],c.__k=[]),f&&(c.__s||(c.__s=c.state),E.getDerivedStateFromProps&&(c.__s==c.state&&(c.__s=B({},c.__s)),B(c.__s,E.getDerivedStateFromProps(y,c.__s)))),_=c.props,v=c.state,c.__v=t,n.__c){if(y!==_&&f&&!E.getDerivedStateFromProps&&c.componentWillReceiveProps&&c.componentWillReceiveProps(y,x),t.__v==n.__v&&!(8&c.__g)||!(4&c.__g)&&c.shouldComponentUpdate&&c.shouldComponentUpdate(y,c.__s,x)===!1){t.__v!=n.__v&&(c.props=y,c.state=c.__s,c.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(C){C&&(C.__=t)}),ne.push.apply(c.__h,c.__k),c.__k=[],c.__h.length&&a.push(c),s=G(n);break e}c.componentWillUpdate&&c.componentWillUpdate(y,c.__s,x),f&&c.componentDidUpdate&&c.__h.push(function(){c.componentDidUpdate(_,v,h)})}else f&&!E.getDerivedStateFromProps&&c.componentWillMount&&c.componentWillMount(),f&&c.componentDidMount&&c.__h.push(c.componentDidMount);c.context=x,c.props=y,c.__P=e,c.__g&=-5,D=m.__r,W=f?1:25;do c.__g&=-9,D&&D(t),u=c.render(c.props,c.state=c.__s,c.context);while(8&c.__g&&--W);f&&(ne.push.apply(c.__h,c.__k),c.__k=[]),c.state=c.__s,c.getChildContext&&(i=B({},i,c.getChildContext())),f&&n.__c&&c.getSnapshotBeforeUpdate&&(h=c.getSnapshotBeforeUpdate(_,v)),I=u&&u.type===A&&u.key==null?u.props.children:u,y.__P&&(u=s,r=(e=y.__P).namespaceURI,l=o=null,n.props&&n.props.__P!=e&&(n.__k.some(function(C){C&&ye(C,C)}),n.__k=null),s=n.__k&&G(n,0)),s=De(e,I,t,n,i,r,o,a,s,l,p),y.__P&&(t.__e=null,s=u),t.__u&=-161,g&&g.some(U),c.__h.length&&a.push(c),1&c.__g&&(c.__g&=-4)}catch(C){if(a.length=d,t.__v=null,l||o)if(C&&C.then){if(t.__u|=128|l,o){for(~(R=o.indexOf(s||void 0))||(R=o.length);(L=o[R-1])&&L.nodeType==8;)R--;for(;R<o.length;R++)if(L=o[R])if(o[R]=null,O){if(L==H)break}else{if(L.nodeType!=8)break;L.data.startsWith("$s")&&(H=Q(O=L))}}if(!O){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;O=s}(u=Q(O=t.__c.__z||(t.__c.__z=O)))?(t.__e=O,s=u):t.__e=s,s=s&&s.nextSibling}else o&&o.some(U);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(q){q&&(q.__=t)}),C&&C.then||je(t),(u=n.__c)&&u.__v!=t&&((t.__c=u).__v=t),m.__e(C,t,n)}}else s=t.__e=Lt(n.__e,t,n,i,r,o,a,l,p,e);return(u=m.diffed)&&u(t),s}function Q(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function je(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(je))}function We(e,t,n){for(var i=0;i<n.length;)ge(n[i++],n[i++],n[i++]);m.__c&&m.__c(t,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(o){o.call(r)})}catch(o){m.__e(o,r.__v)}})}function Lt(e,t,n,i,r,o,a,s,l,p){var u,g,d,c,_,v,h,y,f=n.props||te,b=t.props,x=t.type;if(x=="svg"?r="http://www.w3.org/2000/svg":x=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),o){for(u=0;u<o.length;u++)if((_=o[u])&&(x?_.localName==x:_.nodeType==3)){e=_,o[u]=null;break}}if(!e){if(y=p.ownerDocument||document,!x)return y.createTextNode(b);e=y.createElementNS(r,x,b.is?b:p),s&&(m.__m&&m.__m(t,o),s=!1),o=null}if(x){if(p=x=="template"&&e.content||e,o=x=="textarea"&&b.defaultValue!=null?null:o&&fe.call(p.childNodes),!s&&o)for(f={},u=0;u<e.attributes.length;u++)f[(_=e.attributes[u]).name]=_.value;for(u in f)_=f[u],u=="dangerouslySetInnerHTML"?d=_:u=="children"||u in b||u=="value"&&"defaultValue"in b||u=="checked"&&"defaultChecked"in b||J(e,u,null,_,r);for(u in b)_=b[u],u=="children"?c=_:u=="dangerouslySetInnerHTML"?g=_:u=="value"?v=_:u=="checked"?h=_:s&&typeof _!="function"||f[u]===_||J(e,u,_,f[u],r);g?(s||d&&(g.__html==d.__html||g.__html==e.innerHTML)||(e.innerHTML=g.__html),t.__k=[]):(d&&(e.textContent=""),(x=="foreignObject"||r=="http://www.w3.org/1998/Math/MathML"&&Ot.test(x))&&(r="http://www.w3.org/1999/xhtml"),De(p,c,t,n,i,r,o,a,o?o[0]:n.__k&&G(n,0),s,l),o&&o.some(U)),s&&x!="textarea"||(u="value",x=="progress"&&v==null?e.removeAttribute(u):v==null||v===e[u]&&(x!="progress"||v)||J(e,u,v,f[u],r),u="checked",h!=null&&h!=e[u]&&J(e,u,h,f[u],r))}else f===b||s&&e.data==b||(e.data=b);return e}function ge(e,t,n,i){try{typeof e=="function"?t?t.__x=e(t)||1:i&&(i=i.__c||i.__e)&&(t=i.__x)&&(i.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(r){m.__e(r,n)}}function ye(e,t,n){var i,r,o,a;if(m.unmount&&m.unmount(e),!(i=e.ref)||i.current&&i.current!=e.__e||ge(i,null,t,e),i=e.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(s){m.__e(s,t)}i.__P=i.__n=null}if(i=e.__k)for(a=0;a<i.length;a++)i[a]&&ye(i[a],t,typeof e.type!="function"||n&&!e.props.__P);n||((i=e.__c)&&(i=i.__z)&&(r=Q(i,o=[]))&&(i==e.__e&&o.some(U),U(r),U(i)),U(e.__e)),e.__e=e.__c=e.__=null}function Tt(e,t,n){return this.constructor(e,n)}function ve(e,t){var n,i,r,o;m.__&&m.__(e,t),t.nodeType==9&&(t=t.documentElement),i=(n=e&&32&e.__u)?null:t.__k,t.__k=Y(A,{children:[e]}),r=[],o=[],he(t,t.__k,i||te,te,t.namespaceURI,i?null:t.firstChild?fe.call(t.childNodes):null,r,i?i.__e:t.firstChild,n,o),We(r,t.__k,o),t.__k.props.children=null}m={__e:function(e,t,n,i){for(var r,o,a;t=t.__;)if((r=t.__c)&&(t=r.__v)&&!(1&r.__g)){r.__g|=4;try{if((a=(o=r.constructor)&&o.getDerivedStateFromError)&&r.setState(o.getDerivedStateFromError(e)),r.componentDidCatch&&(r.componentDidCatch(e,i||{}),a=1),a&&8&r.__g)return void(r.__g|=2)}catch(s){e=s}}throw ee=0,e}},Le=0,Nt=function(e){return e!=null&&e.constructor===X},j.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=B({},this.state)),typeof e=="function"&&(e=e(B({},n),this.props)),e&&(B(n,e),this.__v&&(t&&this.__k.push(t),Pe(this)))},j.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Pe(this))},j.prototype.render=A,z=[],ee=0,Te=function(e,t){return e.__v.__b-t.__v.__b},Z=Symbol(),Ae=/(PointerCapture)$|Capture$/i,_e=0,pe={},Mt=0;var Ye,P,Ie,xe=Object.is,oe=0,Xe=[],ie=[],S=m,He=S.__r,Ue=S.diffed,Be=S.__c,Ge=S.unmount;function we(e){var t=Ye++;S.__h&&S.__h(P,t,oe||e),oe=0;var n=P.__H||(P.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function Se(e){return oe=1,Ke(Qe,e)}function Ke(e,t,n){var i,r=we(2);return r.t=e,r.__c||(r.__=[n?n(t):Qe(void 0,t),function(o){var a=(r.__N||r.__)[0],s=r.t(a,o);xe(a,s)||(r.__N=[s,r.__[1]],r.__c.setState({}))}],r.__c=P,P.__f||(P.__f=!0,P.shouldComponentUpdate=(i=P.shouldComponentUpdate,function(o,a,s){var l=this.__H;if(!l)return!0;var p=!1,u=this.props!=o;if(l.__.some(function(d){d.__N&&(p=!0,xe(d.__[0],d.__N[0])||(u=!0))}),i){var g=i.call(this,o,a,s);return p?g||u:g}return!p||u}))),r.__}function ae(e,t){var n=we(3);!S.__s&&Ze(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,P.__H.__h.push(n))}function ke(e){return oe=5,se(function(){return{current:e}},[])}function se(e,t){var n=we(7);return Ze(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Je(e){for(var t,n=[],i=function(){try{K(t)}catch(r){e?S.__e(r,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw r},n.push(t))}};t=ie.shift();)i();ie=n}function At(){var e;do for(Je(1);e=Xe.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(K),t.__h.some(be),t.__h=[]}catch(n){t.__h=[],S.__e(n,e.__v)}}while(ie.length)}S.__k=Je,S.__r=function(e){He&&He(e);var t=e.__c,n=t.__H;n&&(P==t?t.__h=[]:(n.__h.some(K),n.__h.some(be)),n.__h=[],n.__.some(function(i){i.__N&&(i.__=i.__N),i.u=i.__N=void 0})),P=t,Ye=0},S.diffed=function(e){Ue&&Ue(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&qe(Xe.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),P=null},S.__c=function(e,t){t.some(function(n){try{n.__h.some(K),n.__h=n.__h.filter(function(i){return!i.__||be(i)})}catch(i){n.__h=[function(){throw i}]}}),Be&&Be(e,t)},S.unmount=function(e){Ge&&Ge(e);var t,n,i=e.__c;i&&i.__H&&(i.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}r.__P=n,qe(ie.push(r))}else K(r)}catch(o){t=o}}),i.__H=void 0,t&&S.__e(t,i.__v))};var Ve=typeof requestAnimationFrame=="function";function $t(e){var t=function(){clearTimeout(n),Ve&&cancelAnimationFrame(i),setTimeout(e)},n=setTimeout(t,35),i=Ve&&requestAnimationFrame(t)}function qe(e){e!=1&&Ie==S.requestAnimationFrame||((Ie=S.requestAnimationFrame)||$t)(At)}function K(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function be(e){e.__c=e.__()}function Ze(e,t){return!e||e.length!=t.length||t.some(function(n,i){return!xe(n,e[i])})}function Qe(e,t){return typeof t=="function"?t(e):t}var et=Object.assign;var jt=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var Wt=Symbol.for("react.element"),It=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Ht=/[A-Z0-9]/g,Ut=typeof document<"u";var Bt=function(e){return/fil|che|rad/.test(e)};function rt(e,t,n){return t.__k==null&&(t.textContent=""),ve(e,t),typeof n=="function"&&n(),e?e.__c:null}j.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(j.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var tt=m.event;m.event=function(e){return tt&&(e=tt(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var Gt={configurable:!0,get:function(){return this.class}},nt=m.vnode;m.vnode=function(e){if(typeof e.type=="string")(function(i){var r=i.props,o=i.type,a={},s=o.indexOf("-")==-1;for(var l in r){var p=r[l];if(!(l=="value"&&"defaultValue"in r&&p==null||Ut&&l=="children"&&o=="noscript"||l=="class"||l=="className")){if(l=="style"&&p&&p.constructor==Object){var u=void 0;for(var g in p)typeof p[g]!="number"||jt.test(g)||(u||(u=p=et({},p)),p[g]+="px")}else if(l=="defaultValue"&&"value"in r&&r.value==null)l="value";else if(l=="download"&&p===!0)p="";else if(l=="translate"&&p==="no")p=!1;else if(l[0]=="o"&&l[1]=="n"){var d=l.toLowerCase();d=="ondoubleclick"?l="ondblclick":d!="onchange"||o!="input"&&o!="textarea"||Bt(r.type)?d=="onfocus"?l="onfocusin":d=="onblur"&&(l="onfocusout"):d=l="oninput",d=="oninput"&&a[l=d]&&(l="oninputCapture")}else s&&l!="children"&&It.test(l)?l=l.replace(Ht,"-$&").toLowerCase():p===null&&(p=void 0);a[l]=p}}o=="select"&&(function(c,_){var v=_.defaultValue!=null?_.defaultValue:_.multiple&&Array.isArray(_.value)?_.value:null;v!=null&&(_.value=me(c.children).forEach(function(h){h.props.selected=_.multiple?v.indexOf(h.props.value)!=-1:v==h.props.value}))})(r,a),r.class&&!r.className?(a.class=r.class,Object.defineProperty(a,"className",Gt)):r.className&&(a.class=a.className=r.className),i.props=a})(e);else if(typeof e.type=="function"&&("ref"in e.props&&"prototype"in e.type&&e.type.prototype.render&&(e.ref=e.props.ref,delete e.props.ref),e.type.defaultProps)){var t=et({},e.props);for(var n in e.type.defaultProps)t[n]===void 0&&(t[n]=e.type.defaultProps[n]);e.props=t}e.ref&&!("ref"in e.props)&&Object.defineProperty(e.props,"ref",{value:e.ref,configurable:!0,writable:!0}),e.$$typeof=Wt,nt&&nt(e)};function ot(e){return!!e.__k&&(ve(null,e),!0)}var it="";var at="";var st="";var ct="";var lt="";var ut=`<!DOCTYPE html>\r
<html lang="en">\r
<head><script>window.gsap=window.ScrollTrigger=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==="then"?undefined:window.gsap,apply:()=>window.gsap})<\/script>\r
<meta charset="UTF-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1.0">\r
<title>Flow Field with Particle Trails</title>\r
<style>\r
  * { margin: 0; padding: 0; box-sizing: border-box; }\r
  html, body { width: 100%; height: 100%; overflow: hidden; background: #0a0a0a; }\r
  canvas { display: block; width: 100vw; height: 100vh; }\r
  .label {\r
    position: fixed;\r
    top: 20px;\r
    left: 24px;\r
    font-family: 'SF Mono', 'Fira Code', 'Cascadia Code', monospace;\r
    font-size: 11px;\r
    letter-spacing: 0.15em;\r
    text-transform: uppercase;\r
    color: rgba(200, 149, 108, 0.5);\r
    z-index: 10;\r
    pointer-events: none;\r
    user-select: none;\r
  }\r
</style>\r
</head>\r
<body>\r
<div class="label">Flow Field</div>\r
<canvas id="canvas"></canvas>\r
<script>\r
// ─────────────────────────────────────────────\r
// Simplex Noise (compact implementation)\r
// Based on Stefan Gustavson's simplex noise\r
// ─────────────────────────────────────────────\r
const SimplexNoise = (function() {\r
  const F2 = 0.5 * (Math.sqrt(3) - 1);\r
  const G2 = (3 - Math.sqrt(3)) / 6;\r
  const F3 = 1 / 3;\r
  const G3 = 1 / 6;\r
\r
  const grad3 = [\r
    [1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],\r
    [1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],\r
    [0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]\r
  ];\r
\r
  function SimplexNoise(seed) {\r
    this.perm = new Uint8Array(512);\r
    this.permMod12 = new Uint8Array(512);\r
    const p = new Uint8Array(256);\r
    // Seed-based permutation\r
    seed = seed || Math.random() * 65536;\r
    for (let i = 0; i < 256; i++) p[i] = i;\r
    for (let i = 255; i > 0; i--) {\r
      seed = (seed * 16807 + 0) % 2147483647;\r
      const j = seed % (i + 1);\r
      const tmp = p[i];\r
      p[i] = p[j];\r
      p[j] = tmp;\r
    }\r
    for (let i = 0; i < 512; i++) {\r
      this.perm[i] = p[i & 255];\r
      this.permMod12[i] = this.perm[i] % 12;\r
    }\r
  }\r
\r
  SimplexNoise.prototype.noise2D = function(xin, yin) {\r
    const perm = this.perm, permMod12 = this.permMod12;\r
    let n0, n1, n2;\r
    const s = (xin + yin) * F2;\r
    const i = Math.floor(xin + s);\r
    const j = Math.floor(yin + s);\r
    const t = (i + j) * G2;\r
    const X0 = i - t, Y0 = j - t;\r
    const x0 = xin - X0, y0 = yin - Y0;\r
    let i1, j1;\r
    if (x0 > y0) { i1 = 1; j1 = 0; }\r
    else { i1 = 0; j1 = 1; }\r
    const x1 = x0 - i1 + G2, y1 = y0 - j1 + G2;\r
    const x2 = x0 - 1 + 2 * G2, y2 = y0 - 1 + 2 * G2;\r
    const ii = i & 255, jj = j & 255;\r
    let t0 = 0.5 - x0*x0 - y0*y0;\r
    if (t0 < 0) n0 = 0;\r
    else { t0 *= t0; const gi = permMod12[ii + perm[jj]]; n0 = t0 * t0 * (grad3[gi][0]*x0 + grad3[gi][1]*y0); }\r
    let t1 = 0.5 - x1*x1 - y1*y1;\r
    if (t1 < 0) n1 = 0;\r
    else { t1 *= t1; const gi = permMod12[ii + i1 + perm[jj + j1]]; n1 = t1 * t1 * (grad3[gi][0]*x1 + grad3[gi][1]*y1); }\r
    let t2 = 0.5 - x2*x2 - y2*y2;\r
    if (t2 < 0) n2 = 0;\r
    else { t2 *= t2; const gi = permMod12[ii + 1 + perm[jj + 1]]; n2 = t2 * t2 * (grad3[gi][0]*x2 + grad3[gi][1]*y2); }\r
    return 70 * (n0 + n1 + n2);\r
  };\r
\r
  SimplexNoise.prototype.noise3D = function(xin, yin, zin) {\r
    const perm = this.perm, permMod12 = this.permMod12;\r
    let n0, n1, n2, n3;\r
    const s = (xin + yin + zin) * F3;\r
    const i = Math.floor(xin + s), j = Math.floor(yin + s), k = Math.floor(zin + s);\r
    const t = (i + j + k) * G3;\r
    const X0 = i - t, Y0 = j - t, Z0 = k - t;\r
    const x0 = xin - X0, y0 = yin - Y0, z0 = zin - Z0;\r
    let i1, j1, k1, i2, j2, k2;\r
    if (x0 >= y0) {\r
      if (y0 >= z0) { i1=1;j1=0;k1=0;i2=1;j2=1;k2=0; }\r
      else if (x0 >= z0) { i1=1;j1=0;k1=0;i2=1;j2=0;k2=1; }\r
      else { i1=0;j1=0;k1=1;i2=1;j2=0;k2=1; }\r
    } else {\r
      if (y0 < z0) { i1=0;j1=0;k1=1;i2=0;j2=1;k2=1; }\r
      else if (x0 < z0) { i1=0;j1=1;k1=0;i2=0;j2=1;k2=1; }\r
      else { i1=0;j1=1;k1=0;i2=1;j2=1;k2=0; }\r
    }\r
    const x1 = x0 - i1 + G3, y1 = y0 - j1 + G3, z1 = z0 - k1 + G3;\r
    const x2 = x0 - i2 + 2*G3, y2 = y0 - j2 + 2*G3, z2 = z0 - k2 + 2*G3;\r
    const x3 = x0 - 1 + 3*G3, y3 = y0 - 1 + 3*G3, z3 = z0 - 1 + 3*G3;\r
    const ii = i & 255, jj = j & 255, kk = k & 255;\r
    let t0 = 0.6 - x0*x0 - y0*y0 - z0*z0;\r
    if (t0 < 0) n0 = 0;\r
    else { t0 *= t0; const gi = permMod12[ii+perm[jj+perm[kk]]]; n0 = t0*t0*(grad3[gi][0]*x0+grad3[gi][1]*y0+grad3[gi][2]*z0); }\r
    let t1 = 0.6 - x1*x1 - y1*y1 - z1*z1;\r
    if (t1 < 0) n1 = 0;\r
    else { t1 *= t1; const gi = permMod12[ii+i1+perm[jj+j1+perm[kk+k1]]]; n1 = t1*t1*(grad3[gi][0]*x1+grad3[gi][1]*y1+grad3[gi][2]*z1); }\r
    let t2 = 0.6 - x2*x2 - y2*y2 - z2*z2;\r
    if (t2 < 0) n2 = 0;\r
    else { t2 *= t2; const gi = permMod12[ii+i2+perm[jj+j2+perm[kk+k2]]]; n2 = t2*t2*(grad3[gi][0]*x2+grad3[gi][1]*y2+grad3[gi][2]*z2); }\r
    let t3 = 0.6 - x3*x3 - y3*y3 - z3*z3;\r
    if (t3 < 0) n3 = 0;\r
    else { t3 *= t3; const gi = permMod12[ii+1+perm[jj+1+perm[kk+1]]]; n3 = t3*t3*(grad3[gi][0]*x3+grad3[gi][1]*y3+grad3[gi][2]*z3); }\r
    return 32 * (n0 + n1 + n2 + n3);\r
  };\r
\r
  return SimplexNoise;\r
})();\r
\r
// ─────────────────────────────────────────────\r
// Flow Field Renderer\r
// ─────────────────────────────────────────────\r
(function() {\r
  const canvas = document.getElementById('canvas');\r
  const ctx = canvas.getContext('2d');\r
  const noise = new SimplexNoise(42);\r
  const dpr = window.devicePixelRatio || 1;\r
\r
  let W, H;\r
\r
  function resize() {\r
    W = window.innerWidth;\r
    H = window.innerHeight;\r
    canvas.width = W * dpr;\r
    canvas.height = H * dpr;\r
    canvas.style.width = W + 'px';\r
    canvas.style.height = H + 'px';\r
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
    // Fill with background on resize to avoid flash\r
    ctx.fillStyle = '#0a0a0a';\r
    ctx.fillRect(0, 0, W, H);\r
  }\r
\r
  window.addEventListener('resize', resize);\r
  resize();\r
\r
  // ── Mouse tracking ──\r
  const mouse = { x: -9999, y: -9999, active: false };\r
  window.addEventListener('mousemove', function(e) {\r
    mouse.x = e.clientX;\r
    mouse.y = e.clientY;\r
    mouse.active = true;\r
  });\r
  window.addEventListener('mouseleave', function() {\r
    mouse.active = false;\r
  });\r
\r
  // ── Color palette ──\r
  // Warm tones: amber, gold, coral, with variations\r
  const palette = [\r
    { r: 200, g: 149, b: 108 }, // amber  #c8956c\r
    { r: 212, g: 165, b: 116 }, // gold   #d4a574\r
    { r: 224, g: 120, b: 80  }, // coral  #e07850\r
    { r: 190, g: 130, b: 90  }, // dark amber\r
    { r: 230, g: 180, b: 140 }, // light gold\r
    { r: 210, g: 100, b: 70  }, // deep coral\r
    { r: 180, g: 160, b: 120 }, // muted gold\r
  ];\r
\r
  function lerpColor(a, b, t) {\r
    return {\r
      r: a.r + (b.r - a.r) * t,\r
      g: a.g + (b.g - a.g) * t,\r
      b: a.b + (b.b - a.b) * t\r
    };\r
  }\r
\r
  function getColor(noiseVal) {\r
    // Map noise [-1,1] to palette index\r
    const t = (noiseVal + 1) * 0.5; // 0..1\r
    const idx = t * (palette.length - 1);\r
    const i = Math.floor(idx);\r
    const f = idx - i;\r
    const a = palette[Math.min(i, palette.length - 1)];\r
    const b = palette[Math.min(i + 1, palette.length - 1)];\r
    return lerpColor(a, b, f);\r
  }\r
\r
  // ── Particles ──\r
  const PARTICLE_COUNT = 2500;\r
  let NOISE_SCALE = 0.0025;\r
  let SPEED = 1.2;\r
  const MOUSE_RADIUS = 150;\r
  const MOUSE_FORCE = 2.5;\r
\r
  const particles = [];\r
\r
  function createParticle() {\r
    return {\r
      x: Math.random() * W,\r
      y: Math.random() * H,\r
      speed: 0.4 + Math.random() * 1.0,\r
      alpha: 0.15 + Math.random() * 0.55,\r
      size: 0.5 + Math.random() * 1.5\r
    };\r
  }\r
\r
  for (let i = 0; i < PARTICLE_COUNT; i++) {\r
    particles.push(createParticle());\r
  }\r
\r
  // ── Animation ──\r
  let time = 0;\r
\r
  function draw() {\r
    // Fade previous frame with dark overlay — creates trailing effect\r
    ctx.fillStyle = 'rgba(10, 10, 10, 0.03)';\r
    ctx.fillRect(0, 0, W, H);\r
\r
    time += 0.0008;\r
\r
    for (let i = 0; i < PARTICLE_COUNT; i++) {\r
      const p = particles[i];\r
\r
      // Sample noise field at particle position with time evolution\r
      const nx = p.x * NOISE_SCALE;\r
      const ny = p.y * NOISE_SCALE;\r
      const angle = noise.noise3D(nx, ny, time) * Math.PI * 2;\r
\r
      // Secondary noise for color variation\r
      const colorNoise = noise.noise3D(nx * 1.5 + 100, ny * 1.5 + 100, time * 0.5);\r
\r
      // Velocity from flow field\r
      let vx = Math.cos(angle) * p.speed * SPEED;\r
      let vy = Math.sin(angle) * p.speed * SPEED;\r
\r
      // Mouse interaction — gentle push away\r
      if (mouse.active) {\r
        const dx = p.x - mouse.x;\r
        const dy = p.y - mouse.y;\r
        const dist = Math.sqrt(dx * dx + dy * dy);\r
        if (dist < MOUSE_RADIUS && dist > 0) {\r
          const force = (1 - dist / MOUSE_RADIUS) * MOUSE_FORCE;\r
          vx += (dx / dist) * force;\r
          vy += (dy / dist) * force;\r
        }\r
      }\r
\r
      // Store previous position for line drawing\r
      const px = p.x;\r
      const py = p.y;\r
\r
      // Update position\r
      p.x += vx;\r
      p.y += vy;\r
\r
      // Draw particle trail segment\r
      const color = getColor(colorNoise);\r
      ctx.beginPath();\r
      ctx.moveTo(px, py);\r
      ctx.lineTo(p.x, p.y);\r
      ctx.strokeStyle = 'rgba(' + Math.round(color.r) + ',' + Math.round(color.g) + ',' + Math.round(color.b) + ',' + p.alpha + ')';\r
      ctx.lineWidth = p.size;\r
      ctx.stroke();\r
\r
      // Respawn if offscreen\r
      if (p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) {\r
        p.x = Math.random() * W;\r
        p.y = Math.random() * H;\r
      }\r
    }\r
\r
    requestAnimationFrame(draw);\r
  }\r
\r
  // Initial fill\r
  ctx.fillStyle = '#0a0a0a';\r
  ctx.fillRect(0, 0, W, H);\r
\r
  requestAnimationFrame(draw);\r
\r
  window.addEventListener('message', function(e) {\r
    if (e.data && e.data.type === 'param') {\r
      switch (e.data.name) {\r
        case 'SPEED': SPEED = e.data.value; break;\r
        case 'NOISE_SCALE': NOISE_SCALE = e.data.value; break;\r
      }\r
    }\r
  });\r
})();\r
<\/script>\r
\r
</body>\r
</html>\r
`;var pt="";var ce="";var _t="";var dt="";var ft="";var mt="";var ht="";var gt="";var yt="";var vt="";var xt="";var bt="";var pn=Symbol.for("pv"),_n=0;function Ce(e,t,n,i,r,o){t||(t={});var a,s,l=t;if("ref"in l&&typeof e!="function")for(s in l={},t)s=="ref"?a=t[s]:l[s]=t[s];var p={type:e,props:l,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:pn,__v:--_n,__i:-1,__u:0};return(r||o)&&(p.__source=r,p.__self=o),m.vnode&&m.vnode(p),p}var N={mode:"dark",speed:1,size:1,gap:2,length:1,density:1,strokeWidth:1,opacity:1,hue:0,saturation:1,brightness:1},M="#eef1f6";function T(e,t,n){return Math.min(n,Math.max(t,e))}function F(e,t,n=1){return Math.max(n,Math.round(e*t))}function dn(e){return e==="cylinders"||e==="sphere"?e:"cube"}function $(e,t=3){let n=Number(e).toFixed(t);return n.includes(".")?n:`${n}.0`}function fn(e,t="dark"){return e==null?t:e==="light"||e===1||e==="1"?"light":"dark"}function wt(){if(typeof document>"u"||typeof window>"u")return"dark";let e=document.documentElement,t=e.dataset.scheme??e.dataset.theme;return t==="light"||t==="dark"?t:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function mn(e){let[t,n]=Se(wt);return ae(()=>{if(!e||typeof document>"u"||typeof window>"u")return;let i=document.documentElement,r=window.matchMedia("(prefers-color-scheme: dark)"),o=()=>n(wt()),a=new MutationObserver(o);return a.observe(i,{attributes:!0,attributeFilter:["data-scheme","data-theme"]}),r.addEventListener("change",o),o(),()=>{a.disconnect(),r.removeEventListener("change",o)}},[e]),t}function St(e,t){return typeof e=="function"?e(t):e}var Fe=`
[data-threeui-role="ui"].flex-grow {
  flex: none !important;
  width: min(calc(100% - 32px), var(--threeui-target-width, 360px)) !important;
  height: auto !important;
  min-height: 0 !important;
  max-height: calc(100% - 32px) !important;
  aspect-ratio: 1 / 1 !important;
  margin: 0 !important;
  overflow: hidden !important;
}
[data-threeui-role="ui"] > canvas {
  position: absolute !important;
  inset: 0 !important;
  width: 100% !important;
  height: 100% !important;
}
`;function Ne(e,{mode:t}){let n=e.replaceAll("time += 0.015;","time += 0.015 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return t==="light"&&(n=n.replaceAll("ctx.fillStyle = '#020804';",`ctx.fillStyle = '${M}';`).replaceAll("rgba(52,211,153,","rgba(4,120,87,")),n}var w={constellationField:{title:"Constellation Field",source:it,supportsMode:!0,background:e=>e==="light"?M:"#070914",targets:[{selector:"#constellationCanvas",role:"background"}],patch(e,{size:t,length:n,density:i,strokeWidth:r,mode:o}){let a=e.replace("const LINK = 160;",`const LINK = ${Math.round(160*n)};`).replace("const MAX_NODES = window.innerWidth < 768 ? 40 : 85;",`const MAX_NODES = window.innerWidth < 768 ? ${F(40,i,8)} : ${F(85,i,12)};`).replace("radius: Math.random() * 2.4 + 1.8",`radius: (Math.random() * 2.4 + 1.8) * ${t}`).replace("ctx.lineWidth = 1;",`ctx.lineWidth = ${Number(Math.max(.25,r).toFixed(2))};`).replace("node.x += node.vx;","node.x += node.vx * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("node.y += node.vy;","node.y += node.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return o==="light"&&(a=a.replace("ctx.strokeStyle = '#E6C879';","ctx.strokeStyle = '#8B6914';").replace("ctx.fillStyle = '#E6C879';","ctx.fillStyle = '#8B6914';")),a}},particleDrift:{title:"Particle Drift",source:at,supportsMode:!0,background:e=>e==="light"?M:"#030509",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:n,density:i,mode:r}){let o=Math.round(120*n),a=r==="light"?.22:.15,s=e.replace("Array.from({ length: 90 })",`Array.from({ length: ${F(90,i,12)} })`).replace("Array.from({ length: 25 })",`Array.from({ length: ${F(25,i,4)} })`).replace("length: Math.random() * 100 + 50,",`length: (Math.random() * 100 + 50) * ${n},`).replace("n.y += n.vy; // Slow drift","n.y += n.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1); // Slow drift").replace("b.y -= b.speed;","b.y -= b.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("if(d < 120) {",`if(d < ${o}) {`).replace("0.15 * (1 - d/120)",`${a} * (1 - d/${o})`).replace("ctx.lineWidth = 1.5;",`ctx.lineWidth = ${Number((1.5*t).toFixed(2))};`);return r==="light"&&(s=s.replaceAll("rgba(96, 165, 250,","rgba(37, 99, 235,").replaceAll("rgba(156, 163, 175,","rgba(36, 48, 68,").replace("ctx.fillStyle = dist < 180 ? '#60A5FA' : 'rgba(36, 48, 68, 0.4)';","ctx.fillStyle = dist < 180 ? '#2563EB' : 'rgba(36, 48, 68, 0.55)';")),s}},particleNetwork:{title:"Particle Network",source:st,supportsMode:!0,background:e=>e==="light"?M:"#05070d",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:n,density:i,mode:r}){let o=e.replace("const particleCount = 200;",`const particleCount = ${F(200,i,40)};`).replace("this.length = Math.random() * 2 + 0.5;",`this.length = (Math.random() * 2 + 0.5) * ${n};`).replace("this.z -= this.speed;","this.z -= this.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("const fov = 300;",`const fov = ${Math.round(300/Math.max(.4,t))};`);return r==="light"&&(o=o.replace("ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';","ctx.fillStyle = 'rgba(238, 241, 246, 0.55)';").replace("const hue = Math.random() > 0.5 ? '200, 220, 255' : '106, 157, 237';","const hue = Math.random() > 0.5 ? '36, 48, 68' : '37, 99, 235';")),o}},fluxVortex:{title:"Flux Vortex",source:ct,background:"#050505",targets:[{selector:"#webgl-canvas",role:"background"}],patch(e,{size:t,density:n}){return e.replace("const vortexCount = 9500;",`const vortexCount = ${F(9500,n,1200)};`).replace("const particlesCount = 300;",`const particlesCount = ${F(300,n,40)};`).replace("size: 0.006, // Smaller dots requested",`size: ${Number((.006*t).toFixed(4))}, // Smaller dots requested`).replace("size: 0.008,",`size: ${Number((.008*t).toFixed(4))},`)}},portalField:{title:"Portal Field",source:lt,background:"#05060a",targets:[{selector:"#webgl-container",role:"background"}],patch(e,{size:t,length:n}){return e.replace("float d1 = sdArc(st, center, 0.6, 0.02, 0.15);",`float d1 = sdArc(st, center, ${$(.6*n,3)}, ${$(.02*t,4)}, 0.15);`).replace("float d2 = sdArc(st, center, 0.65, 0.06, 0.2);",`float d2 = sdArc(st, center, ${$(.65*n,3)}, ${$(.06*t,4)}, 0.2);`)}},flowField:{title:"Flow Field",source:ut,background:"#0a0a0a",targets:[{selector:"#canvas",role:"background"}],patch(e,{size:t,length:n,density:i}){return e.replace(/<script defer src="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js[^>]*><\/script>/,"").replace("const PARTICLE_COUNT = 2500;",`const PARTICLE_COUNT = ${F(2500,i,300)};`).replace("let NOISE_SCALE = 0.0025;",`let NOISE_SCALE = ${Number((.0025/n).toFixed(6))};`).replace("time += 0.0008;","time += 0.0008 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("let vx = Math.cos(angle) * p.speed * SPEED;","let vx = Math.cos(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("let vy = Math.sin(angle) * p.speed * SPEED;","let vy = Math.sin(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("ctx.lineWidth = p.size;",`ctx.lineWidth = p.size * ${Number(t.toFixed(3))};`)}},amberHalftone:{title:"Amber Halftone",source:pt,supportsMode:!0,background:e=>e==="light"?M:"#0A0A0A",targets:[{selector:"#webgl-halftone",role:"background"}],patch(e,{size:t,length:n,density:i,mode:r}){let o=Number((.085/Math.max(.25,i)).toFixed(4)),a=Math.max(12,Math.ceil(2.8/o)),s=Number((9*t).toFixed(2)),l=Number((6*n).toFixed(2)),p=e.replace("const gridSize = 20;",`const gridSize = ${a};`).replace("positions.push(x * 0.15, y * 0.15, 0);",`positions.push(x * ${o}, y * ${o}, 0);`).replace("float animatedScale = scale * (sin(dist * 6.0 - time * 2.5) * 0.5 + 0.5);",`float animatedScale = scale * (sin(dist * ${$(l,2)} - time * 2.5) * 0.5 + 0.5);`).replace("gl_PointSize = animatedScale * 5.0;",`gl_PointSize = animatedScale * ${$(s,2)};`).replace("material.uniforms.time.value = clock.getElapsedTime();","material.uniforms.time.value = clock.getElapsedTime() * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return r==="light"&&(p=p.replace("renderer.setClearColor(0x0A0A0A, 1);","renderer.setClearColor(0xeef1f6, 1);").replace("color1: { value: new THREE.Color(0xFBBF24) },","color1: { value: new THREE.Color(0xB45309) },").replace("color2: { value: new THREE.Color(0xFFFFFF) }","color2: { value: new THREE.Color(0x1a1f2a) }")),p}},diagnosticsLayers:{title:"Layered Planes",source:ce,supportsMode:!0,background:e=>e==="light"?M:"#020804",targets:[{selector:"#main-container article:nth-of-type(1) .flex-grow",role:"ui",width:"360px"}],focusCss:Fe,patch:Ne},diagnosticsNodes:{title:"Node Cubes",source:ce,supportsMode:!0,background:e=>e==="light"?M:"#020804",targets:[{selector:"#main-container article:nth-of-type(2) .flex-grow",role:"ui",width:"360px"}],focusCss:Fe,patch:Ne},diagnosticsFlow:{title:"Flowing Mesh",source:ce,supportsMode:!0,background:e=>e==="light"?M:"#020804",targets:[{selector:"#main-container article:nth-of-type(3) .flex-grow",role:"ui",width:"360px"}],focusCss:Fe,patch:Ne},signalParticles:{title:"Signal Particles",source:_t,supportsMode:!0,background:e=>e==="light"?M:"#0a0a0a",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:n,mode:i}){let r=e.replace("const spacing = 16;",`const spacing = ${Math.max(6,Math.round(16/Math.max(.35,n)))};`).replace("const dotRadius = 1.5;",`const dotRadius = ${Number((1.5*t).toFixed(2))};`).replace("time += 0.02;","time += 0.02 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return i==="light"&&(r=r.replace("ctx.fillStyle = '#3b82f6'; // Blue highlight","ctx.fillStyle = '#1d4ed8'; // Blue highlight").replace("ctx.fillStyle = '#8b5cf6'; // Purple highlight","ctx.fillStyle = '#5b21b6'; // Purple highlight").replace("ctx.fillStyle = `rgba(148, 163, 184, ${alpha})`;","ctx.fillStyle = `rgba(36, 48, 68, ${alpha})`;")),r}},skeuomorphicToggle:{title:"Skeuomorphic Toggle",source:dt,supportsMode:!0,defaultMode:"auto",background:e=>e==="light"?"#f8fafc":"#0b1220",targets:[{selector:"#skeuomorphic-toggle",role:"ui",width:"192px"}],focusCss:`
#skeuomorphic-toggle {
  width: 12rem !important;
  height: 4rem !important;
  margin: auto !important;
  overflow: visible !important;
  max-height: none !important;
}
`,patch(e,{mode:t}){return t!=="dark"?e:e.replace("var ON_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px), linear-gradient(180deg, #dbeafe 0%, #93c5fd 100%)';","var ON_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.035) 2px, rgba(255,255,255,0.035) 4px), linear-gradient(180deg, #1e3a8a 0%, #172554 100%)';").replace("var OFF_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px), linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 100%)';","var OFF_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.025) 2px, rgba(255,255,255,0.025) 4px), linear-gradient(180deg, #1e293b 0%, #0f172a 100%)';").replace("var ON_SHADOW = 'inset 0 4px 8px rgba(0,0,0,0.1), inset 0 -2px 4px rgba(255,255,255,0.7), 0 0 0 6px rgba(239, 246, 255, 0.8), 0 0 25px 5px rgba(96, 165, 250, 0.4)';","var ON_SHADOW = 'inset 0 5px 10px rgba(0,0,0,0.52), inset 0 -2px 4px rgba(147,197,253,0.24), 0 0 0 6px rgba(15,23,42,0.96), 0 0 26px 5px rgba(59,130,246,0.42)';").replace("var OFF_SHADOW = 'inset 0 4px 8px rgba(0,0,0,0.12), inset 0 -2px 4px rgba(255,255,255,0.55), 0 0 0 6px rgba(241, 245, 249, 0.9), 0 0 18px 2px rgba(148, 163, 184, 0.25)';","var OFF_SHADOW = 'inset 0 5px 10px rgba(0,0,0,0.56), inset 0 -2px 4px rgba(148,163,184,0.12), 0 0 0 6px rgba(15,23,42,0.96), 0 0 18px 2px rgba(30,64,175,0.2)';").replace("var ON_BORDER = '#60a5fa';","var ON_BORDER = '#3b82f6';").replace("var OFF_BORDER = '#94a3b8';","var OFF_BORDER = '#334155';").replace("background: linear-gradient(180deg, #ffffff 0%, #f4f8ff 100%);","background: linear-gradient(180deg, #e2e8f0 0%, #94a3b8 100%);").replace("border: 1px solid #e0edfa;","border: 1px solid #64748b;")}},matrixField:{title:"Matrix Field",source:ft,background:"#000000",targets:[{selector:"#glcanvas",role:"background"}],patch(e,{size:t,length:n}){return e.replace("float intensity = 0.006;",`float intensity = ${$(.006*t*n,5)};`)}},gatewayFlow:{title:"Gateway Flow",source:mt,supportsMode:!0,background:e=>e==="light"?M:"#000000",targets:[{selector:"#flow-canvas",role:"background"}],patch(e,{size:t,density:n,mode:i}){let r=e.replace("const numPaths = 80;",`const numPaths = ${F(80,n,12)};`).replace("p.t += p.speed;","p.t += p.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 1.2;",`ctx.lineWidth = ${Number((1.2*t).toFixed(2))};`);return i==="light"&&(r=r.replace("ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';","ctx.strokeStyle = 'rgba(26, 31, 42, 0.4)';").replace("ctx.fillStyle = `rgba(255, 255, 255, 0.7)`;","ctx.fillStyle = `rgba(26, 31, 42, 0.75)`;")),r}},connectivityGraph:{title:"Connectivity Graph",source:ht,supportsMode:!0,defaultMode:"light",background:e=>e==="light"?"#c4d9ef":"#0a1220",targets:[{selector:"#networkCanvas",role:"background"}],patch(e,{size:t,length:n,density:i,mode:r}){let o=e.replace("const particleCount = window.innerWidth < 768 ? 150 : 400;",`const particleCount = window.innerWidth < 768 ? ${F(150,i,30)} : ${F(400,i,60)};`).replace("this.maxLength = 20 + Math.random() * 180;",`this.maxLength = (20 + Math.random() * 180) * ${n};`).replace("this.distance += this.speed;","this.distance += this.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 0.5 + (distRatio * 2);",`ctx.lineWidth = (0.5 + (distRatio * 2)) * ${t};`);return r==="dark"&&(o=o.replace("const lightness = 15 + (distRatio * 35);","const lightness = 58 + (distRatio * 28);").replace("const tailColor = `hsla(${hue}, 90%, ${Math.max(5, lightness - 15)}%, ${this.alpha * 0.05})`;","const tailColor = `hsla(${hue}, 90%, ${Math.max(40, lightness - 15)}%, ${this.alpha * 0.08})`;")),o}},interfaceLines:{title:"Interface Lines",source:gt,supportsMode:!0,background:e=>e==="light"?M:"#050505",targets:[{selector:"#bg-canvas",role:"background"}],patch(e,{size:t,length:n,density:i,mode:r}){let o=Math.round(120*n),a=e.replace("const numParticles = window.innerWidth < 640 ? 30 : 70;",`const numParticles = window.innerWidth < 640 ? ${F(30,i,8)} : ${F(70,i,12)};`).replace("p.x += p.vx;","p.x += p.vx * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("p.y += p.vy;","p.y += p.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("if (dist < 120)",`if (dist < ${o})`).replace("ctx.lineWidth = 1;",`ctx.lineWidth = ${Number((1*t).toFixed(2))};`);return r==="light"?a=a.replace("ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 + (1 - dist / 120) * 0.42})`;",`ctx.strokeStyle = \`rgba(26, 31, 42, \${0.28 + (1 - dist / ${o}) * 0.42})\`;`).replace("ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';","ctx.fillStyle = 'rgba(26, 31, 42, 0.85)';"):a=a.replace("ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 + (1 - dist / 120) * 0.42})`;",`ctx.strokeStyle = \`rgba(255, 255, 255, \${0.28 + (1 - dist / ${o}) * 0.42})\`;`),a}},wireframeForms:{title:"Wireframe Forms",source:yt,supportsMode:!0,background:e=>e==="light"?M:"#050505",targets:[{selector:"main",role:"ui",width:"1040px"}],focusCss:`
main {
  display: flex !important;
  flex-direction: row !important;
  flex-wrap: wrap !important;
  align-items: center !important;
  justify-content: center !important;
  gap: clamp(1rem, 3vw, 2.5rem) !important;
  height: auto !important;
  min-height: 0 !important;
  padding: 1.5rem !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  grid-template-columns: none !important;
}
main > .absolute { display: none !important; }
main > .group {
  height: auto !important;
  min-height: 0 !important;
  padding: 0 !important;
  overflow: visible !important;
  background: transparent !important;
  flex: 0 0 auto !important;
  width: min(72vw, 480px) !important;
}
main > .group:not([data-wireframe-selected]) { display: none !important; }
main > .group > :not([data-wireframe-visual]) { display: none !important; }
main > .group > [data-wireframe-visual] {
  padding: 0 !important;
  flex-grow: 0 !important;
  width: 100% !important;
  aspect-ratio: 1 !important;
}
main > .group > [data-wireframe-visual] > :not(canvas) { display: none !important; }
#canvas1, #canvas2, #canvas3 {
  width: 100% !important;
  max-width: none !important;
  height: 100% !important;
  opacity: 1 !important;
  mix-blend-mode: normal !important;
}
`,patch(e,{variant:t,size:n,length:i,mode:r}){let o=dn(t),a={cube:"<!-- Section 01: Hypercube -->",cylinders:"<!-- Section 02: Logic Cylinders -->",sphere:"<!-- Section 03: Esoteric Sphere -->"}[o],s=e.replace(`${a}
        <div class="group`,`${a}
        <div data-wireframe-selected="${o}" class="group`).replace("this.angleY += 0.005;","this.angleY += 0.005 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("this.angleX += 0.002;","this.angleX += 0.002 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("const s = 80;",`const s = ${Math.round(80*i)};`).replace("const r = 70;",`const r = ${Math.round(70*i)};`).replace("const s = 50; ",`const s = ${Math.round(50*i)}; `).replace("this.ctx.lineWidth = 0.8;",`this.ctx.lineWidth = ${Number((.8*n).toFixed(2))};`);return r==="light"&&(s=s.replace("this.ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.4})`;","this.ctx.strokeStyle = `rgba(26, 31, 42, ${alpha * 0.45})`;").replace("this.ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;","this.ctx.fillStyle = `rgba(26, 31, 42, ${alpha})`;")),s}},defenseLines:{title:"Defense Lines",source:vt,supportsMode:!0,background:e=>e==="light"?"#f4ecec":"#120303",targets:[{selector:"#bg-canvas",role:"background"}],patch(e,{size:t,length:n,density:i,mode:r}){let o=e.replace("const particleCount = window.innerWidth < 768 ? 40 : 100;",`const particleCount = window.innerWidth < 768 ? ${F(40,i,8)} : ${F(100,i,16)};`).replace("baseLength: Math.random() * 80 + 20,",`baseLength: (Math.random() * 80 + 20) * ${n},`).replace("p.y -= p.speedY * 1.5 * (1 + centerProximity * 0.5);","p.y -= p.speedY * 1.5 * (1 + centerProximity * 0.5) * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 0.5;",`ctx.lineWidth = ${Number((.5*t).toFixed(2))};`);return r==="light"&&(o=o.replaceAll("rgba(220, 38, 38, 0)","rgba(153, 27, 27, 0)").replace("grad.addColorStop(0.5, `rgba(255, ${38 + brightness}, ${38 + brightness}, ${currentOpacity})`);","grad.addColorStop(0.5, `rgba(185, ${20 + brightness * 0.55}, ${20 + brightness * 0.55}, ${currentOpacity})`);")),o}},overrideGrid:{title:"Override Grid",source:xt,supportsMode:!0,background:e=>e==="light"?M:"#050505",targets:[{selector:"#grid-canvas",role:"background"}],patch(e,{size:t,gap:n,mode:i}){let r=Math.max(8,Math.round(t)),o=Math.max(0,Math.round(n)),a=e.replace("const blockSize = 48;",`const blockSize = ${r};`).replace("const blockGap = 2;",`const blockGap = ${o};`).replace("time += 0.04;","time += 0.04 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return i==="light"&&(a=a.replace("ctx.fillStyle = `rgba(249, 115, 22, ${alpha})`;","ctx.fillStyle = `rgba(194, 65, 12, ${alpha * 1.35})`;")),a}},topoField:{title:"Topo Field",source:bt,supportsMode:!0,background:e=>e==="light"?M:"#000000",targets:[{selector:"#topo-canvas",role:"background"}],patch(e,{length:t,density:n,mode:i}){let r=e.replace("float noiseScale = 1.4;",`float noiseScale = ${$(1.4*t,3)};`).replace("float numBands = 10.0;",`float numBands = ${$(10*n,2)};`);return i==="light"&&(r=r.replace("gridLines = clamp(gridLines, 0.0, 1.0) * 0.12;","gridLines = clamp(gridLines, 0.0, 1.0) * 0.55;").replace("float topoLines = smoothstep(0.02, 0.00, triangleWave) * 0.45;","float topoLines = smoothstep(0.03, 0.00, triangleWave) * 0.95;").replace(`vec3 color = vec3(0.0);
                    color += vec3(1.0) * gridLines;
                    color += vec3(1.0) * topoLines;`,`vec3 paper = vec3(0.933, 0.945, 0.965);
                    vec3 ink = vec3(0.12, 0.14, 0.18);
                    float lines = clamp(gridLines + topoLines, 0.0, 1.0);
                    vec3 color = mix(paper, ink, lines);`)),r}}};function hn(e,t){let n=t.mode,i=St(e.background,n),r=JSON.stringify(e.targets).replace(/</g,"\\u003c"),o=JSON.stringify({mode:n,speed:t.speed,size:t.size,gap:t.gap,length:t.length,density:t.density,strokeWidth:t.strokeWidth,opacity:t.opacity}).replace(/</g,"\\u003c"),a=e.patch?e.patch(e.source,{variant:t.variant,size:t.size,gap:t.gap,length:t.length,density:t.density,strokeWidth:t.strokeWidth,mode:n}):e.source,s=`<style data-threeui-focus>
html, body { width: 100% !important; height: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: ${i} !important; }
body { position: relative !important; display: flex !important; align-items: center !important; justify-content: center !important; }
body > * { visibility: hidden !important; }
body[data-threeui-ready] > [data-threeui-role] { visibility: visible !important; }
[data-threeui-residual] { display: none !important; }
[data-threeui-role="background"] { position: fixed !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; z-index: 0 !important; opacity: 1 !important; pointer-events: none !important; }
[data-threeui-role="ui"] { position: relative !important; z-index: 1 !important; width: min(calc(100% - 32px), var(--threeui-target-width, 1040px)) !important; max-width: none !important; max-height: calc(100% - 32px) !important; margin: auto !important; overflow: auto !important; opacity: 1 !important; transform: none !important; filter: none !important; flex: none !important; box-sizing: border-box !important; }
${e.focusCss??""}
</style>`,l=`<script data-threeui-controls>
(function () {
  var controls = ${o};
  window.__SF_CONTROLS = controls;
  var origin = performance.now();
  var virtual = 0;
  var last = origin;
  var performanceNow = performance.now.bind(performance);
  var dateNow = Date.now.bind(Date);
  var dateOrigin = dateNow();
  performance.now = function () {
    var real = performanceNow();
    virtual += (real - last) * (controls.speed || 1);
    last = real;
    return origin + virtual;
  };
  Date.now = function () {
    return dateOrigin + (performance.now() - origin);
  };
  var raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = function (callback) {
    return raf(function () {
      callback(performance.now());
    });
  };
  function applyVisual() {
    var opacity = controls.opacity == null ? 1 : controls.opacity;
    var size = controls.size == null ? 1 : controls.size;
    Array.prototype.forEach.call(document.querySelectorAll('[data-threeui-role]'), function (element) {
      element.style.opacity = String(opacity);
      if (element.getAttribute('data-threeui-role') === 'ui') {
        element.style.transform = 'scale(' + size + ')';
        element.style.transformOrigin = 'center center';
      }
    });
  }
  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'threeui-controls') return;
    var next = event.data.controls || {};
    Object.keys(next).forEach(function (key) { controls[key] = next[key]; });
    applyVisual();
  });
  window.__SF_APPLY_CONTROLS = applyVisual;
})();
<\/script>`,p=`<script data-threeui-focus>
(function () {
  var isolated = false;
  function isolate() {
    if (isolated) return;
    var specs = ${r};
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
    if (window.__SF_APPLY_CONTROLS) window.__SF_APPLY_CONTROLS();
    requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
  }
  function scheduleIsolation() { setTimeout(isolate, 100); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleIsolation, { once: true });
  else scheduleIsolation();
  window.addEventListener('load', isolate, { once: true });
})();
<\/script>`;return a.replace(/<head([^>]*)>/i,`<head$1>${l}${s}`).replace(/<\/body>/i,`${p}</body>`)}function gn({definition:e,variant:t="cube",mode:n,speed:i=N.speed,size:r=N.size,gap:o=N.gap,length:a=N.length,density:s=N.density,strokeWidth:l=N.strokeWidth,opacity:p=N.opacity,hue:u=N.hue,saturation:g=N.saturation,brightness:d=N.brightness,className:c,style:_}){let v=ke(null),h=n??e.defaultMode??N.mode,y=mn(h==="auto"),f=h==="auto"?y:fn(h,N.mode),b=St(e.background,f),x=T(i,0,3),D=T(r,.05,200),W=T(o,0,64),I=T(a,.35,2.5),O=T(s,.25,2.5),H=T(l,.25,8),R=T(p,.05,1),L=T(u,-180,180),E=T(g,0,2),C=T(d,.35,1.65),q=se(()=>hn(e,{variant:t,mode:f,speed:N.speed,size:D,gap:W,length:I,density:O,strokeWidth:H,opacity:N.opacity}),[e,f,O,W,I,D,H,t]);ae(()=>{let Ee=v.current?.contentWindow;Ee&&Ee.postMessage({type:"threeui-controls",controls:{mode:f,speed:x,size:D,gap:W,length:I,density:O,strokeWidth:H,opacity:R}},"*")},[f,O,W,I,R,D,x,H,q]);let Ft=L===0&&E===1&&C===1?void 0:`hue-rotate(${L}deg) saturate(${E}) brightness(${C})`;return Ce("iframe",{ref:v,className:c,title:e.title,srcDoc:q,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:b,filter:Ft,..._}})}function k(e){return function(n){return Ce(gn,{...n,definition:e})}}var Or=k(w.constellationField),Er=k(w.particleDrift),Pr=k(w.particleNetwork),Rr=k(w.fluxVortex),Lr=k(w.portalField),Me=k(w.flowField),Tr=k(w.amberHalftone),Ar={layers:w.diagnosticsLayers,nodes:w.diagnosticsNodes,flow:w.diagnosticsFlow},$r={...N,variant:"layers"};var Dr=k(w.signalParticles),zr=k(w.skeuomorphicToggle),jr=k(w.matrixField),Wr=k(w.gatewayFlow),Ir=k(w.connectivityGraph),Hr=k(w.interfaceLines),Ur=k(w.wireframeForms),Br=k(w.defenseLines),Gr=k(w.overrideGrid),Vr=k(w.topoField);function kt(e){return{render:function(t){rt(t,e)},unmount:function(){ot(e)}}}var yn="altin-damar",vn={},le={taban:24},xn=e=>e===void 0||e===""?void 0:isNaN(+e)?e:+e,Ct={ton:"hue",doygunluk:"saturation",parlaklik:"brightness",hiz:"speed",mod:"mode"},bn=e=>{let t=/^#?([0-9a-f]{6})$/i.exec((e||"").trim());if(!t)return;let n=parseInt(t[1],16),i=(n>>16)/255,r=(n>>8&255)/255,o=(n&255)/255,a=Math.max(i,r,o),s=a-Math.min(i,r,o);if(!(s<.04))return 60*(a===i?((r-o)/s+6)%6:a===r?(o-i)/s+2:(i-r)/s+4)},Oe=matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll(`[data-animasyon="${yn}"]`).forEach(e=>{if(e.dataset.kuruldu)return;e.dataset.kuruldu="1",getComputedStyle(e).position==="static"&&(e.style.position="relative"),e.style.overflow="hidden",le.foto||(e.setAttribute("aria-hidden","true"),e.style.pointerEvents="none");let t={...vn},n=bn(e.dataset.renk);n!==void 0&&(le.metal?(t.tintHue=n,t.tintAmount=.8):le.taban!==void 0&&(t.hue=(n-le.taban+540)%360-180));for(let s in Ct){let l=xn(e.dataset[s]);l!==void 0&&(t[Ct[s]]=l)}let i=null,r=null,o=()=>{i||Oe.matches||(r=document.createElement("div"),r.style.cssText="position:absolute;inset:0;opacity:0;transition:opacity .8s",e.prepend(r),i=kt(r),i.render(re(Me,t)),r.querySelectorAll("iframe").forEach(s=>s.tabIndex=-1),setTimeout(()=>{r&&(r.style.opacity=1)},250))},a=()=>{i&&(i.unmount(),r.remove(),i=r=null)};new IntersectionObserver(s=>s[s.length-1].isIntersecting?o():a(),{rootMargin:"200px"}).observe(e),Oe.addEventListener("change",()=>{Oe.matches&&a()})});})();
