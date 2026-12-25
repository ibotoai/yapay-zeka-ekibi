/* yildiz-agi: ThreeUI Community (ConstellationField), MIT, github.com/MengTo/threeui */
(()=>{const s=document.createElement("style");s.textContent=".threeui-background{position:absolute;inset:0;width:100%;height:100%;overflow:hidden}.threeui-background canvas{display:block;width:100%;height:100%}";document.head.append(s)})();
(()=>{var h,Pe,Rt,W,pe,te,Te,Q,Re,_e,de,$t,K=Symbol.for("pv"),ne={},re=[],Dt=/^m(i|n|o|s|text|space)$/,fe=Array.isArray,he=re.slice,G=Object.assign;function j(e){e&&e.parentNode&&e.remove()}function oe(e,t,n){var a,r,o,i={},s=arguments.length;for(o in t)o=="key"?a=t[o]:o=="ref"&&typeof e!="function"?r=t[o]:i[o]=t[o];return s>2&&(i.children=s>3?he.call(arguments,2):n),Y(e,i,a,r,null)}function Y(e,t,n,a,r){var o={type:e,props:t,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:K,__v:r||++Pe,__i:-1,__u:0};return!r&&h.vnode&&h.vnode(o),o}function R(e){return e.children}function B(e,t){this.props=e,this.context=t,this.__g=0}function V(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&V(e.__,e.__i+1)}function Ae(e){(8&e.__g||(e.__g|=8,W.push(e),te++))&&pe==h.debounceRendering||((pe=h.debounceRendering)||queueMicrotask)($e)}function $e(){try{for(var e,t,n,a,r,o,i,s=1;W.length;)if(h.__k&&h.__k(),W.length>s&&W.sort(Te),e=W.shift(),s=W.length,e&&8&e.__g&&(r=e.__P)&&(a=(t=e.__v).__e,o=[],i=[],(n=G({constructor:K},t)).__v=t.__v+1,h.vnode&&h.vnode(n),ge(r,n,t,e.__n,r.namespaceURI,32&t.__u?[a]:null,o,a||V(t),32&t.__u,i),n.__v=t.__v,n.__.__k[n.__i]=n,Ie(o,n,i),t.__=t.__e=null,n.__e!=a))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(c){return c&&(n.__e=c.__e)})}finally{(te=W.length)&&(pe||queueMicrotask)($e)}}function De(e,t,n,a,r,o,i,s,c,p,u){var g,_,l,d,x,m,v,f=a.__k||re;for(fe(t)||(t=[t]),c=Wt(n,t,f,c,m=t.length),g=0;g<m;g++)(l=n.__k[g])!=null&&(_=~l.__i&&f[l.__i]||ne,l.__i=g,v=ge(e,l,_,r,o,i,s,c,p,u),d=l.__e,(_.ref!=l.ref||8&_.__u)&&(_.ref&&ve(_.ref,null,l,_),l.ref&&u.push(l.ref,l.__c||d,l)),x=x||d,!(4&l.__u)||l.__v&&c&&c==_.__e&&typeof l.type=="function"?typeof l.type=="function"&&v!==void 0?c=v:d&&(c=d.nextSibling):c=We(l,c,e,!_.__v),_.__&&(_.__=_.__e=null),l.__u&=-21);return n.__e=x,c}function Wt(e,t,n,a,r){var o,i,s,c,p,u,g,_,l,d=n.length,x=d,m=0,v=0,f=e.__k=Array(r);for(o=0;o<r;o++)(i=t[o])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i!="object"||i.constructor===String?i=f[o]=Y(null,i):fe(i)?i=f[o]=Y(R,{children:i}):i.constructor===K&&i.__b?i=f[o]=Y(i.type,i.props,i.key,i.ref,i.__v):f[o]=i,c=o+m,i.__=e,i.__b=e.__b+1,s=null,~(p=i.__i=Bt(i,n,c,x))&&(x--,(s=n[p])&&(s.__u|=2)),s&&s.__v?(i.__u|=16,p==c-1?m--:p==c+1?m++:p!=c&&(p>c?m--:m++,v=1)):(~p||(r>d?m--:r<d&&m++),typeof i.type!="function"&&(i.__u|=4))):f[o]=null;if(v){for(u=[],g=[],o=0;o<r;o++)if((i=f[o])&&16&i.__u){for(m=0,_=u.length;m<_;)u[l=m+_>>1]<i.__i?m=l+1:_=l;u[m]=i.__i,g[o]=m+1}for(m=u.length;o--;)g[o]&&(g[o]==m?m--:f[o].__u|=4)}if(x)for(o=0;o<d;o++)!(s=n[o])||2&s.__u||(s.__e==a&&(a=V(s)),xe(s,s));return a}function We(e,t,n,a){var r,o,i,s,c;if(typeof e.type=="function"){if(e.props.__P)return t;if(r=e.__k)for(o=0;o<r.length;o++)(i=r[o])&&(i.__=e,t=We(i,t,n,!1));return t}for(t&&!t.parentNode&&(t=V(e))&&!t.parentNode&&(t=null),s=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(s!=c&&(!a&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function me(e,t){return t=t||[],e!=null&&typeof e!="boolean"&&(fe(e)?e.some(function(n){me(n,t)}):t.push(e)),t}function Bt(e,t,n,a){var r,o=e.key,i=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&o==null||c&&o==s.key&&i==s.type)return n;if(a>(c?1:0)){for(r=n-1;r>=0;r--)if((s=t[r])&&!(2&s.__u)&&o==s.key&&i==s.type)return r;for(r=n+1;r<t.length;r++)if((s=t[r])&&!(2&s.__u)&&o==s.key&&i==s.type)return r}return-1}function Le(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function Z(e,t,n,a,r){var o,i;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof a=="string"&&(e.style.cssText=a=""),a)for(t in a)n&&t in n||Le(e.style,t);if(n)for(t in n)a&&n[t]===a[t]||Le(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof a=="function"||(i=de[t]||(de[t]=It(t)),(e.__a||(e.__a={}))[t]=_e,o=t!=(t=t.replace(Re,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,i,o):e.removeEventListener(t,i,o));else{if(r=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function It(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[Q]==null)t[Q]=_e++;else if(t[Q]<this.__a[e])return;return n(h.event?h.event(t):t)}}}function ge(e,t,n,a,r,o,i,s,c,p){var u,g,_,l,d,x,m,v,f,b,y,D,z,H,O,U,L,P,M=t.type;if(t.constructor!==K)return null;128&n.__u&&(c=32&n.__u,u=n.__c.__z)&&(t.__u|=c,g=o=[],u.nodeType==8?s=ee(u,o):o.push(u),s=o[0]||s),(u=h.__b)&&u(t);e:if(typeof M=="function"){_=i.length;try{if(v=t.props,f=(u=M.prototype)&&u.render,b=(u=M.contextType)&&a[u.__c],y=u?b?b.props.value:u.__:a,(l=n.__c)?(t.__c=l,2&l.__g&&(l.__g|=1)):(f?t.__c=l=new M(v,y):(t.__c=l=new B(v,y),l.constructor=M,l.render=Ht),b&&b.sub(l),l.state||(l.state={}),l.__n=a,l.__g|=8,l.__h=[],l.__k=[]),f&&(l.__s||(l.__s=l.state),M.getDerivedStateFromProps&&(l.__s==l.state&&(l.__s=G({},l.__s)),G(l.__s,M.getDerivedStateFromProps(v,l.__s)))),d=l.props,x=l.state,l.__v=t,n.__c){if(v!==d&&f&&!M.getDerivedStateFromProps&&l.componentWillReceiveProps&&l.componentWillReceiveProps(v,y),t.__v==n.__v&&!(8&l.__g)||!(4&l.__g)&&l.shouldComponentUpdate&&l.shouldComponentUpdate(v,l.__s,y)===!1){t.__v!=n.__v&&(l.props=v,l.state=l.__s,l.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(k){k&&(k.__=t)}),re.push.apply(l.__h,l.__k),l.__k=[],l.__h.length&&i.push(l),s=V(n);break e}l.componentWillUpdate&&l.componentWillUpdate(v,l.__s,y),f&&l.componentDidUpdate&&l.__h.push(function(){l.componentDidUpdate(d,x,m)})}else f&&!M.getDerivedStateFromProps&&l.componentWillMount&&l.componentWillMount(),f&&l.componentDidMount&&l.__h.push(l.componentDidMount);l.context=y,l.props=v,l.__P=e,l.__g&=-5,D=h.__r,z=f?1:25;do l.__g&=-9,D&&D(t),u=l.render(l.props,l.state=l.__s,l.context);while(8&l.__g&&--z);f&&(re.push.apply(l.__h,l.__k),l.__k=[]),l.state=l.__s,l.getChildContext&&(a=G({},a,l.getChildContext())),f&&n.__c&&l.getSnapshotBeforeUpdate&&(m=l.getSnapshotBeforeUpdate(d,x)),H=u&&u.type===R&&u.key==null?u.props.children:u,v.__P&&(u=s,r=(e=v.__P).namespaceURI,c=o=null,n.props&&n.props.__P!=e&&(n.__k.some(function(k){k&&xe(k,k)}),n.__k=null),s=n.__k&&V(n,0)),s=De(e,H,t,n,a,r,o,i,s,c,p),v.__P&&(t.__e=null,s=u),t.__u&=-161,g&&g.some(j),l.__h.length&&i.push(l),1&l.__g&&(l.__g&=-4)}catch(k){if(i.length=_,t.__v=null,c||o)if(k&&k.then){if(t.__u|=128|c,o){for(~(L=o.indexOf(s||void 0))||(L=o.length);(P=o[L-1])&&P.nodeType==8;)L--;for(;L<o.length;L++)if(P=o[L])if(o[L]=null,O){if(P==U)break}else{if(P.nodeType!=8)break;P.data.startsWith("$s")&&(U=ee(O=P))}}if(!O){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;O=s}(u=ee(O=t.__c.__z||(t.__c.__z=O)))?(t.__e=O,s=u):t.__e=s,s=s&&s.nextSibling}else o&&o.some(j);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(q){q&&(q.__=t)}),k&&k.then||Be(t),(u=n.__c)&&u.__v!=t&&((t.__c=u).__v=t),h.__e(k,t,n)}}else s=t.__e=zt(n.__e,t,n,a,r,o,i,c,p,e);return(u=h.diffed)&&u(t),s}function ee(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function Be(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Be))}function Ie(e,t,n){for(var a=0;a<n.length;)ve(n[a++],n[a++],n[a++]);h.__c&&h.__c(t,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(o){o.call(r)})}catch(o){h.__e(o,r.__v)}})}function zt(e,t,n,a,r,o,i,s,c,p){var u,g,_,l,d,x,m,v,f=n.props||ne,b=t.props,y=t.type;if(y=="svg"?r="http://www.w3.org/2000/svg":y=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),o){for(u=0;u<o.length;u++)if((d=o[u])&&(y?d.localName==y:d.nodeType==3)){e=d,o[u]=null;break}}if(!e){if(v=p.ownerDocument||document,!y)return v.createTextNode(b);e=v.createElementNS(r,y,b.is?b:p),s&&(h.__m&&h.__m(t,o),s=!1),o=null}if(y){if(p=y=="template"&&e.content||e,o=y=="textarea"&&b.defaultValue!=null?null:o&&he.call(p.childNodes),!s&&o)for(f={},u=0;u<e.attributes.length;u++)f[(d=e.attributes[u]).name]=d.value;for(u in f)d=f[u],u=="dangerouslySetInnerHTML"?_=d:u=="children"||u in b||u=="value"&&"defaultValue"in b||u=="checked"&&"defaultChecked"in b||Z(e,u,null,d,r);for(u in b)d=b[u],u=="children"?l=d:u=="dangerouslySetInnerHTML"?g=d:u=="value"?x=d:u=="checked"?m=d:s&&typeof d!="function"||f[u]===d||Z(e,u,d,f[u],r);g?(s||_&&(g.__html==_.__html||g.__html==e.innerHTML)||(e.innerHTML=g.__html),t.__k=[]):(_&&(e.textContent=""),(y=="foreignObject"||r=="http://www.w3.org/1998/Math/MathML"&&Dt.test(y))&&(r="http://www.w3.org/1999/xhtml"),De(p,l,t,n,a,r,o,i,o?o[0]:n.__k&&V(n,0),s,c),o&&o.some(j)),s&&y!="textarea"||(u="value",y=="progress"&&x==null?e.removeAttribute(u):x==null||x===e[u]&&(y!="progress"||x)||Z(e,u,x,f[u],r),u="checked",m!=null&&m!=e[u]&&Z(e,u,m,f[u],r))}else f===b||s&&e.data==b||(e.data=b);return e}function ve(e,t,n,a){try{typeof e=="function"?t?t.__x=e(t)||1:a&&(a=a.__c||a.__e)&&(t=a.__x)&&(a.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(r){h.__e(r,n)}}function xe(e,t,n){var a,r,o,i;if(h.unmount&&h.unmount(e),!(a=e.ref)||a.current&&a.current!=e.__e||ve(a,null,t,e),a=e.__c){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(s){h.__e(s,t)}a.__P=a.__n=null}if(a=e.__k)for(i=0;i<a.length;i++)a[i]&&xe(a[i],t,typeof e.type!="function"||n&&!e.props.__P);n||((a=e.__c)&&(a=a.__z)&&(r=ee(a,o=[]))&&(a==e.__e&&o.some(j),j(r),j(a)),j(e.__e)),e.__e=e.__c=e.__=null}function Ht(e,t,n){return this.constructor(e,n)}function ye(e,t){var n,a,r,o;h.__&&h.__(e,t),t.nodeType==9&&(t=t.documentElement),a=(n=e&&32&e.__u)?null:t.__k,t.__k=Y(R,{children:[e]}),r=[],o=[],ge(t,t.__k,a||ne,ne,t.namespaceURI,a?null:t.firstChild?he.call(t.childNodes):null,r,a?a.__e:t.firstChild,n,o),Ie(r,t.__k,o),t.__k.props.children=null}h={__e:function(e,t,n,a){for(var r,o,i;t=t.__;)if((r=t.__c)&&(t=r.__v)&&!(1&r.__g)){r.__g|=4;try{if((i=(o=r.constructor)&&o.getDerivedStateFromError)&&r.setState(o.getDerivedStateFromError(e)),r.componentDidCatch&&(r.componentDidCatch(e,a||{}),i=1),i&&8&r.__g)return void(r.__g|=2)}catch(s){e=s}}throw te=0,e}},Pe=0,Rt=function(e){return e!=null&&e.constructor===K},B.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=G({},this.state)),typeof e=="function"&&(e=e(G({},n),this.props)),e&&(G(n,e),this.__v&&(t&&this.__k.push(t),Ae(this)))},B.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Ae(this))},B.prototype.render=R,W=[],te=0,Te=function(e,t){return e.__v.__b-t.__v.__b},Q=Symbol(),Re=/(PointerCapture)$|Capture$/i,_e=0,de={},$t=0;var Ye,A,ze,be=Object.is,ae=0,Ke=[],ie=[],S=h,He=S.__r,Ue=S.diffed,je=S.__c,Ge=S.unmount;function Se(e){var t=Ye++;S.__h&&S.__h(A,t,ae||e),ae=0;var n=A.__H||(A.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function Ce(e){return ae=1,Xe(Qe,e)}function Xe(e,t,n){var a,r=Se(2);return r.t=e,r.__c||(r.__=[n?n(t):Qe(void 0,t),function(o){var i=(r.__N||r.__)[0],s=r.t(i,o);be(i,s)||(r.__N=[s,r.__[1]],r.__c.setState({}))}],r.__c=A,A.__f||(A.__f=!0,A.shouldComponentUpdate=(a=A.shouldComponentUpdate,function(o,i,s){var c=this.__H;if(!c)return!0;var p=!1,u=this.props!=o;if(c.__.some(function(_){_.__N&&(p=!0,be(_.__[0],_.__N[0])||(u=!0))}),a){var g=a.call(this,o,i,s);return p?g||u:g}return!p||u}))),r.__}function se(e,t){var n=Se(3);!S.__s&&Ze(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,A.__H.__h.push(n))}function ke(e){return ae=5,le(function(){return{current:e}},[])}function le(e,t){var n=Se(7);return Ze(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Je(e){for(var t,n=[],a=function(){try{X(t)}catch(r){e?S.__e(r,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw r},n.push(t))}};t=ie.shift();)a();ie=n}function Ut(){var e;do for(Je(1);e=Ke.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(X),t.__h.some(we),t.__h=[]}catch(n){t.__h=[],S.__e(n,e.__v)}}while(ie.length)}S.__k=Je,S.__r=function(e){He&&He(e);var t=e.__c,n=t.__H;n&&(A==t?t.__h=[]:(n.__h.some(X),n.__h.some(we)),n.__h=[],n.__.some(function(a){a.__N&&(a.__=a.__N),a.u=a.__N=void 0})),A=t,Ye=0},S.diffed=function(e){Ue&&Ue(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&qe(Ke.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),A=null},S.__c=function(e,t){t.some(function(n){try{n.__h.some(X),n.__h=n.__h.filter(function(a){return!a.__||we(a)})}catch(a){n.__h=[function(){throw a}]}}),je&&je(e,t)},S.unmount=function(e){Ge&&Ge(e);var t,n,a=e.__c;a&&a.__H&&(a.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}r.__P=n,qe(ie.push(r))}else X(r)}catch(o){t=o}}),a.__H=void 0,t&&S.__e(t,a.__v))};var Ve=typeof requestAnimationFrame=="function";function jt(e){var t=function(){clearTimeout(n),Ve&&cancelAnimationFrame(a),setTimeout(e)},n=setTimeout(t,35),a=Ve&&requestAnimationFrame(t)}function qe(e){e!=1&&ze==S.requestAnimationFrame||((ze=S.requestAnimationFrame)||jt)(Ut)}function X(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function we(e){e.__c=e.__()}function Ze(e,t){return!e||e.length!=t.length||t.some(function(n,a){return!be(n,e[a])})}function Qe(e,t){return typeof t=="function"?t(e):t}var et=Object.assign;var qt=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var Yt=Symbol.for("react.element"),Kt=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Xt=/[A-Z0-9]/g,Jt=typeof document<"u";var Zt=function(e){return/fil|che|rad/.test(e)};function rt(e,t,n){return t.__k==null&&(t.textContent=""),ye(e,t),typeof n=="function"&&n(),e?e.__c:null}B.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(B.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var tt=h.event;h.event=function(e){return tt&&(e=tt(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var Qt={configurable:!0,get:function(){return this.class}},nt=h.vnode;h.vnode=function(e){if(typeof e.type=="string")(function(a){var r=a.props,o=a.type,i={},s=o.indexOf("-")==-1;for(var c in r){var p=r[c];if(!(c=="value"&&"defaultValue"in r&&p==null||Jt&&c=="children"&&o=="noscript"||c=="class"||c=="className")){if(c=="style"&&p&&p.constructor==Object){var u=void 0;for(var g in p)typeof p[g]!="number"||qt.test(g)||(u||(u=p=et({},p)),p[g]+="px")}else if(c=="defaultValue"&&"value"in r&&r.value==null)c="value";else if(c=="download"&&p===!0)p="";else if(c=="translate"&&p==="no")p=!1;else if(c[0]=="o"&&c[1]=="n"){var _=c.toLowerCase();_=="ondoubleclick"?c="ondblclick":_!="onchange"||o!="input"&&o!="textarea"||Zt(r.type)?_=="onfocus"?c="onfocusin":_=="onblur"&&(c="onfocusout"):_=c="oninput",_=="oninput"&&i[c=_]&&(c="oninputCapture")}else s&&c!="children"&&Kt.test(c)?c=c.replace(Xt,"-$&").toLowerCase():p===null&&(p=void 0);i[c]=p}}o=="select"&&(function(l,d){var x=d.defaultValue!=null?d.defaultValue:d.multiple&&Array.isArray(d.value)?d.value:null;x!=null&&(d.value=me(l.children).forEach(function(m){m.props.selected=d.multiple?x.indexOf(m.props.value)!=-1:x==m.props.value}))})(r,i),r.class&&!r.className?(i.class=r.class,Object.defineProperty(i,"className",Qt)):r.className&&(i.class=i.className=r.className),a.props=i})(e);else if(typeof e.type=="function"&&("ref"in e.props&&"prototype"in e.type&&e.type.prototype.render&&(e.ref=e.props.ref,delete e.props.ref),e.type.defaultProps)){var t=et({},e.props);for(var n in e.type.defaultProps)t[n]===void 0&&(t[n]=e.type.defaultProps[n]);e.props=t}e.ref&&!("ref"in e.props)&&Object.defineProperty(e.props,"ref",{value:e.ref,configurable:!0,writable:!0}),e.$$typeof=Yt,nt&&nt(e)};function ot(e){return!!e.__k&&(ye(null,e),!0)}var at=`<!DOCTYPE html>\r
<html lang="en">\r
<head><script>window.gsap=window.ScrollTrigger=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==="then"?undefined:window.gsap,apply:()=>window.gsap})<\/script>\r
    <meta charset="UTF-8" />\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\r
    <title>Lumira - Advanced Analytics</title>\r
    \r
    \r
    <!-- GSAP for Masked Reveal -->\r
    \r
    \r
</head>\r
\r
<body class="relative min-h-screen overflow-x-hidden flex flex-col font-sans text-[#F2F4FB] bg-[#070914] selection:bg-[#7FC4FF]/30 selection:text-[#7FC4FF]">\r
\r
    <!-- WebGL Constellation Canvas Shell & Depth Overlay -->\r
    <div class="fixed inset-0 -z-20 pointer-events-none bg-[radial-gradient(ellipse_at_center,_#0E1222_0%,_#070914_100%)]"></div>\r
    <div class="fixed inset-0 -z-10 pointer-events-none">\r
        <canvas id="constellationCanvas" class="w-full h-full"></canvas>\r
    </div>\r
    <div class="fixed inset-0 -z-10 pointer-events-none bg-gradient-to-b from-transparent via-[#0E1222]/40 to-[#070914] opacity-80"></div>\r
\r
    <!-- Header (Elevated Glassy UI) -->\r
    <nav class="w-full relative z-20 bg-[#0E1222]/40 backdrop-blur-md border-b border-[#1C2236] shadow-[0_2px_8px_rgba(0,0,0,0.30)]">\r
        <div class="flex justify-between items-center py-5 px-6 md:px-12 max-w-[90rem] mx-auto">\r
            \r
            <!-- Brand -->\r
            <div class="flex items-center gap-2 text-[#F2F4FB]">\r
                <div class="relative h-8 w-8 bg-transparent border border-[#1C2236] flex items-center justify-center rounded-md" style="box-shadow: 0 2px 8px rgba(0,0,0,0.30);">\r
                    <span class="h-2 w-2 rounded-full bg-[#E6C879]" style="box-shadow: 0 0 12px rgba(230,200,121,0.6);"></span>\r
                </div>\r
                <span class="text-xl font-thin tracking-tight uppercase ml-1">Lumira</span>\r
            </div>\r
\r
            <div class="hidden md:flex items-center gap-10 text-xs font-normal uppercase text-[#9AA3BC] tracking-widest">\r
                <a href="#" class="hover:text-[#F2F4FB] transition-colors hover:shadow-[0_0_8px_rgba(127,196,255,0.4)]">Features</a>\r
                <a href="#" class="hover:text-[#F2F4FB] transition-colors hover:shadow-[0_0_8px_rgba(127,196,255,0.4)]">Use Cases</a>\r
                <a href="#" class="hover:text-[#F2F4FB] transition-colors hover:shadow-[0_0_8px_rgba(127,196,255,0.4)]">Developers</a>\r
                <a href="#" class="hover:text-[#F2F4FB] transition-colors hover:shadow-[0_0_8px_rgba(127,196,255,0.4)]">Pricing</a>\r
            </div>\r
\r
            <!-- Gradient Border Shell CTA -->\r
            <div class="p-[1px] rounded-full bg-gradient-to-br from-[#E6C879]/30 to-transparent">\r
                <a href="#" class="block bg-[#0E1222]/80 backdrop-blur-sm text-[#E6C879] px-6 py-2.5 rounded-full text-xs font-normal uppercase tracking-widest hover:bg-[#E6C879] hover:text-[#0E1222] transition-colors">\r
                    Get Access\r
                </a>\r
            </div>\r
        </div>\r
    </nav>\r
\r
    <!-- Main Content -->\r
    <main class="flex-grow flex flex-col items-center justify-center relative z-10 px-6 pt-24 pb-28 md:pt-32 lg:pt-40">\r
\r
        <div class="max-w-5xl mx-auto w-full flex flex-col items-center text-center">\r
\r
            <!-- Trust Indicators -->\r
            <div class="flex items-center gap-4 mb-12 fade-in-up" style="opacity: 0; transform: translateY(24px); transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1);">\r
                <div class="flex -space-x-3">\r
                    \r
                    \r
                    \r
                </div>\r
\r
                <div class="flex flex-col items-start gap-1">\r
                    <div class="flex items-center text-[#E6C879] text-lg">\r
                        \r
                        \r
                        \r
                        \r
                        \r
                    </div>\r
                    <span class="text-xs font-normal uppercase text-[#9AA3BC] tracking-widest">Trusted by 10,000+ data teams</span>\r
                </div>\r
            </div>\r
\r
            <!-- Headline (Ultralight System Display - GSAP Masked Reveal) -->\r
            <h1 class="masked-reveal text-5xl md:text-7xl lg:text-8xl font-thin tracking-tight text-[#F2F4FB] text-center leading-tight max-w-5xl cursor-default">\r
                Uncover hidden patterns<br />with intelligent analytics\r
            </h1>\r
\r
            <!-- Subheadline (GSAP Masked Reveal) -->\r
            <p class="masked-reveal mt-8 text-lg md:text-xl text-[#9AA3BC] max-w-2xl font-normal leading-relaxed">\r
                Lumira synthesizes complex datasets, disparate sources, and endless metrics into actionable, automated insights that guide your decisions.\r
            </p>\r
\r
            <!-- Chunky CTAs to Refined Border Shells -->\r
            <div class="flex flex-col sm:flex-row items-center gap-6 mt-14 w-full justify-center fade-in-up" style="opacity: 0; transform: translateY(24px); transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1) 0.5s;">\r
                \r
                <div class="p-[1px] rounded-full bg-gradient-to-br from-[#E6C879]/40 to-transparent w-full sm:w-auto" style="box-shadow: 0 16px 40px rgba(0,0,0,0.36);">\r
                    <a href="#" class="w-full sm:w-auto bg-[#E6C879] text-[#0E1222] px-12 py-4 rounded-full font-medium text-xs uppercase tracking-widest hover:bg-[#E6C879]/90 transition-colors flex items-center justify-center">\r
                        Get Access\r
                    </a>\r
                </div>\r
\r
                <div class="p-[1px] rounded-full bg-gradient-to-br from-[#E6C879]/16 to-transparent w-full sm:w-auto" style="box-shadow: 0 2px 8px rgba(0,0,0,0.30);">\r
                    <a href="#" class="w-full sm:w-auto bg-[#0E1222]/60 backdrop-blur-md text-[#F2F4FB] px-10 py-4 rounded-full font-medium text-xs uppercase tracking-widest hover:bg-[#1C2236]/80 transition-colors flex items-center justify-center gap-2 group">\r
                        Explore Demo\r
                        \r
                    </a>\r
                </div>\r
\r
            </div>\r
        </div>\r
\r
        <!-- Logos Section -->\r
        <div class="w-full mt-28 md:mt-32 max-w-6xl mx-auto flex flex-col items-center fade-in-up" style="opacity: 0; transform: translateY(24px); transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1) 0.6s;">\r
            <p class="text-xs font-normal text-[#5C668A] mb-12 tracking-widest uppercase">Powering data-driven enterprises</p>\r
\r
            <div class="flex flex-wrap justify-center items-center gap-10 md:gap-16">\r
\r
                <div class="flex items-center gap-2 text-xl font-thin text-[#9AA3BC] hover:text-[#7FC4FF] hover:shadow-[0_0_12px_rgba(127,196,255,0.2)] transition-all cursor-default">\r
                    \r
                    Quantus\r
                </div>\r
\r
                <div class="flex items-center gap-2 text-lg font-thin text-[#9AA3BC] hover:text-[#7FC4FF] hover:shadow-[0_0_12px_rgba(127,196,255,0.2)] transition-all cursor-default">\r
                    \r
                    NexusData\r
                </div>\r
\r
                <div class="flex items-center gap-2 text-xl font-thin text-[#9AA3BC] hover:text-[#7FC4FF] hover:shadow-[0_0_12px_rgba(127,196,255,0.2)] transition-all cursor-default">\r
                    OmniStream\r
                </div>\r
\r
                <div class="flex items-center gap-2 text-lg font-thin text-[#9AA3BC] hover:text-[#7FC4FF] hover:shadow-[0_0_12px_rgba(127,196,255,0.2)] transition-all cursor-default">\r
                    \r
                    Veridian\r
                </div>\r
\r
                <div class="flex items-center gap-2 text-lg font-thin text-[#9AA3BC] hover:text-[#7FC4FF] hover:shadow-[0_0_12px_rgba(127,196,255,0.2)] transition-all cursor-default">\r
                    \r
                    ApexMetrics\r
                </div>\r
\r
                <div class="hidden lg:flex items-center gap-2 text-xl font-thin text-[#9AA3BC] hover:text-[#7FC4FF] hover:shadow-[0_0_12px_rgba(127,196,255,0.2)] transition-all cursor-default">\r
                    Zenith\r
                </div>\r
\r
            </div>\r
        </div>\r
\r
    </main>\r
\r
    <script>\r
        // WebGL Drifting Nodes & Network Logic\r
        const canvas = document.getElementById('constellationCanvas');\r
        const ctx = canvas.getContext('2d');\r
        let width, height;\r
        let nodes = [];\r
        const LINK = 160; \r
        const MAX_NODES = window.innerWidth < 768 ? 40 : 85;\r
        let pointer = { x: -1000, y: -1000 };\r
\r
        function resize() {\r
            const dpr = Math.min(window.devicePixelRatio || 1, 2);\r
            width = window.innerWidth;\r
            height = window.innerHeight;\r
            canvas.width = Math.max(1, Math.floor(width * dpr));\r
            canvas.height = Math.max(1, Math.floor(height * dpr));\r
            canvas.style.width = width + 'px';\r
            canvas.style.height = height + 'px';\r
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);\r
            ctx.imageSmoothingEnabled = false;\r
        }\r
        \r
        window.addEventListener('resize', () => {\r
            resize();\r
            initNodes();\r
        });\r
        resize();\r
\r
        function initNodes() {\r
            nodes = [];\r
            for(let i=0; i<MAX_NODES; i++) {\r
                nodes.push({\r
                    x: Math.random() * width,\r
                    y: Math.random() * height,\r
                    vx: (Math.random() - 0.5) * 0.3,\r
                    vy: (Math.random() - 0.5) * 0.3,\r
                    radius: Math.random() * 2.4 + 1.8\r
                });\r
            }\r
        }\r
        initNodes();\r
\r
        // Pointer gravity tracker\r
        document.addEventListener('mousemove', e => {\r
            pointer.x = e.clientX;\r
            pointer.y = e.clientY;\r
        });\r
\r
        // Clear pointer on leave\r
        document.addEventListener('mouseleave', () => {\r
            pointer.x = -1000;\r
            pointer.y = -1000;\r
        });\r
\r
        function dist(a, b) {\r
            return Math.hypot(a.x - b.x, a.y - b.y);\r
        }\r
\r
        // Render Loop\r
        function animateCanvas() {\r
            ctx.clearRect(0, 0, width, height);\r
            ctx.lineCap = 'butt';\r
            ctx.lineJoin = 'miter';\r
            \r
            // Draw Links first so nodes sit crisp on top\r
            ctx.strokeStyle = '#E6C879';\r
            ctx.lineWidth = 1;\r
            for (let i = 0; i < nodes.length; i++) {\r
                for (let j = i + 1; j < nodes.length; j++) {\r
                    const d = dist(nodes[i], nodes[j]);\r
                    if (d < LINK) {\r
                        ctx.globalAlpha = 0.22 + (1 - d/LINK) * 0.55;\r
                        ctx.beginPath();\r
                        ctx.moveTo(nodes[i].x, nodes[i].y);\r
                        ctx.lineTo(nodes[j].x, nodes[j].y);\r
                        ctx.stroke();\r
                    }\r
                }\r
            }\r
\r
            nodes.forEach(node => {\r
                node.x += node.vx;\r
                node.y += node.vy;\r
                \r
                // Bounce off edges\r
                if(node.x < 0 || node.x > width) node.vx *= -1;\r
                if(node.y < 0 || node.y > height) node.vy *= -1;\r
\r
                // Gentle Pointer gravity\r
                const pd = dist(node, pointer);\r
                if(pd < 220) {\r
                    node.x -= (node.x - pointer.x) * 0.005;\r
                    node.y -= (node.y - pointer.y) * 0.005;\r
                }\r
                \r
                // Draw Node (Pale Gold) — core + soft halo so particles read at retina scale\r
                const pulse = 0.78 + Math.sin(Date.now() * 0.001 + node.x) * 0.22;\r
                ctx.fillStyle = '#E6C879';\r
                ctx.globalAlpha = pulse * 0.28;\r
                ctx.beginPath();\r
                ctx.arc(node.x, node.y, node.radius * 2.4, 0, Math.PI * 2);\r
                ctx.fill();\r
                ctx.globalAlpha = pulse;\r
                ctx.beginPath();\r
                ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);\r
                ctx.fill();\r
            });\r
\r
            ctx.globalAlpha = 1;\r
            requestAnimationFrame(animateCanvas);\r
        }\r
        \r
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r
        if (!prefersReducedMotion) {\r
            animateCanvas();\r
        }\r
\r
        // --- Intersection Observer for structural fade-ins ---\r
        document.addEventListener('DOMContentLoaded', () => {\r
            const observer = new IntersectionObserver((entries) => {\r
                entries.forEach(entry => {\r
                    if (entry.isIntersecting) {\r
                        entry.target.style.opacity = '1';\r
                        entry.target.style.transform = 'translateY(0)';\r
                        observer.unobserve(entry.target);\r
                    }\r
                });\r
            }, { threshold: 0.1 });\r
\r
            document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));\r
        });\r
\r
        // --- GSAP Masked Staggered Word Reveal ---\r
        document.addEventListener('DOMContentLoaded', () => {\r
            if (typeof gsap !== 'undefined' && !prefersReducedMotion) {\r
                gsap.registerPlugin(ScrollTrigger);\r
                \r
                const revealElements = document.querySelectorAll('.masked-reveal');\r
                \r
                revealElements.forEach(el => {\r
                    // Non-destructive split that respects <br> tags\r
                    const html = el.innerHTML;\r
                    const fragments = html.split(/(<br\\s*\\/?>|\\s+)/);\r
                    el.innerHTML = '';\r
                    \r
                    fragments.forEach(frag => {\r
                        if (/<br/i.test(frag)) {\r
                            el.appendChild(document.createElement('br'));\r
                        } else if (frag.trim() !== '') {\r
                            const wrapper = document.createElement('span');\r
                            wrapper.style.cssText = 'overflow: hidden; display: inline-block; vertical-align: bottom; padding-top: 0.1em; margin-top: -0.1em;';\r
                            \r
                            const inner = document.createElement('span');\r
                            inner.className = 'reveal-word';\r
                            inner.style.cssText = 'display: inline-block; transform: translateY(110%); will-change: transform;';\r
                            inner.innerHTML = frag;\r
                            \r
                            wrapper.appendChild(inner);\r
                            el.appendChild(wrapper);\r
                        } else {\r
                            // Preserve spaces\r
                            el.appendChild(document.createTextNode(frag));\r
                        }\r
                    });\r
\r
                    // Trigger the animation\r
                    gsap.to(el.querySelectorAll('.reveal-word'), {\r
                        y: '0%',\r
                        duration: 1.2,\r
                        ease: 'power4.out',\r
                        stagger: 0.04,\r
                        scrollTrigger: {\r
                            trigger: el,\r
                            start: 'top 90%',\r
                        }\r
                    });\r
                });\r
            }\r
        });\r
    <\/script>\r
</body>\r
</html>`;var it="";var st="";var lt="";var ct="";var ut="";var pt="";var ce="";var dt="";var _t="";var ft="";var ht="";var mt="";var gt="";var vt="";var xt="";var yt="";var bt="";var xn=Symbol.for("pv"),yn=0;function J(e,t,n,a,r,o){t||(t={});var i,s,c=t;if("ref"in c&&typeof e!="function")for(s in c={},t)s=="ref"?i=t[s]:c[s]=t[s];var p={type:e,props:c,key:n,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:xn,__v:--yn,__i:-1,__u:0};return(r||o)&&(p.__source=r,p.__self=o),h.vnode&&h.vnode(p),p}var N={mode:"dark",speed:1,size:1,gap:2,length:1,density:1,strokeWidth:1,opacity:1,hue:0,saturation:1,brightness:1},E="#eef1f6";function T(e,t,n){return Math.min(n,Math.max(t,e))}function F(e,t,n=1){return Math.max(n,Math.round(e*t))}function bn(e){return e==="cylinders"||e==="sphere"?e:"cube"}function $(e,t=3){let n=Number(e).toFixed(t);return n.includes(".")?n:`${n}.0`}function wn(e,t="dark"){return e==null?t:e==="light"||e===1||e==="1"?"light":"dark"}function wt(){if(typeof document>"u"||typeof window>"u")return"dark";let e=document.documentElement,t=e.dataset.scheme??e.dataset.theme;return t==="light"||t==="dark"?t:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function Sn(e){let[t,n]=Ce(wt);return se(()=>{if(!e||typeof document>"u"||typeof window>"u")return;let a=document.documentElement,r=window.matchMedia("(prefers-color-scheme: dark)"),o=()=>n(wt()),i=new MutationObserver(o);return i.observe(a,{attributes:!0,attributeFilter:["data-scheme","data-theme"]}),r.addEventListener("change",o),o(),()=>{i.disconnect(),r.removeEventListener("change",o)}},[e]),t}function St(e,t){return typeof e=="function"?e(t):e}var Fe=`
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
`;function Ne(e,{mode:t}){let n=e.replaceAll("time += 0.015;","time += 0.015 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return t==="light"&&(n=n.replaceAll("ctx.fillStyle = '#020804';",`ctx.fillStyle = '${E}';`).replaceAll("rgba(52,211,153,","rgba(4,120,87,")),n}var w={constellationField:{title:"Constellation Field",source:at,supportsMode:!0,background:e=>e==="light"?E:"#070914",targets:[{selector:"#constellationCanvas",role:"background"}],patch(e,{size:t,length:n,density:a,strokeWidth:r,mode:o}){let i=e.replace("const LINK = 160;",`const LINK = ${Math.round(160*n)};`).replace("const MAX_NODES = window.innerWidth < 768 ? 40 : 85;",`const MAX_NODES = window.innerWidth < 768 ? ${F(40,a,8)} : ${F(85,a,12)};`).replace("radius: Math.random() * 2.4 + 1.8",`radius: (Math.random() * 2.4 + 1.8) * ${t}`).replace("ctx.lineWidth = 1;",`ctx.lineWidth = ${Number(Math.max(.25,r).toFixed(2))};`).replace("node.x += node.vx;","node.x += node.vx * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("node.y += node.vy;","node.y += node.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return o==="light"&&(i=i.replace("ctx.strokeStyle = '#E6C879';","ctx.strokeStyle = '#8B6914';").replace("ctx.fillStyle = '#E6C879';","ctx.fillStyle = '#8B6914';")),i}},particleDrift:{title:"Particle Drift",source:it,supportsMode:!0,background:e=>e==="light"?E:"#030509",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:n,density:a,mode:r}){let o=Math.round(120*n),i=r==="light"?.22:.15,s=e.replace("Array.from({ length: 90 })",`Array.from({ length: ${F(90,a,12)} })`).replace("Array.from({ length: 25 })",`Array.from({ length: ${F(25,a,4)} })`).replace("length: Math.random() * 100 + 50,",`length: (Math.random() * 100 + 50) * ${n},`).replace("n.y += n.vy; // Slow drift","n.y += n.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1); // Slow drift").replace("b.y -= b.speed;","b.y -= b.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("if(d < 120) {",`if(d < ${o}) {`).replace("0.15 * (1 - d/120)",`${i} * (1 - d/${o})`).replace("ctx.lineWidth = 1.5;",`ctx.lineWidth = ${Number((1.5*t).toFixed(2))};`);return r==="light"&&(s=s.replaceAll("rgba(96, 165, 250,","rgba(37, 99, 235,").replaceAll("rgba(156, 163, 175,","rgba(36, 48, 68,").replace("ctx.fillStyle = dist < 180 ? '#60A5FA' : 'rgba(36, 48, 68, 0.4)';","ctx.fillStyle = dist < 180 ? '#2563EB' : 'rgba(36, 48, 68, 0.55)';")),s}},particleNetwork:{title:"Particle Network",source:st,supportsMode:!0,background:e=>e==="light"?E:"#05070d",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:n,density:a,mode:r}){let o=e.replace("const particleCount = 200;",`const particleCount = ${F(200,a,40)};`).replace("this.length = Math.random() * 2 + 0.5;",`this.length = (Math.random() * 2 + 0.5) * ${n};`).replace("this.z -= this.speed;","this.z -= this.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("const fov = 300;",`const fov = ${Math.round(300/Math.max(.4,t))};`);return r==="light"&&(o=o.replace("ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';","ctx.fillStyle = 'rgba(238, 241, 246, 0.55)';").replace("const hue = Math.random() > 0.5 ? '200, 220, 255' : '106, 157, 237';","const hue = Math.random() > 0.5 ? '36, 48, 68' : '37, 99, 235';")),o}},fluxVortex:{title:"Flux Vortex",source:lt,background:"#050505",targets:[{selector:"#webgl-canvas",role:"background"}],patch(e,{size:t,density:n}){return e.replace("const vortexCount = 9500;",`const vortexCount = ${F(9500,n,1200)};`).replace("const particlesCount = 300;",`const particlesCount = ${F(300,n,40)};`).replace("size: 0.006, // Smaller dots requested",`size: ${Number((.006*t).toFixed(4))}, // Smaller dots requested`).replace("size: 0.008,",`size: ${Number((.008*t).toFixed(4))},`)}},portalField:{title:"Portal Field",source:ct,background:"#05060a",targets:[{selector:"#webgl-container",role:"background"}],patch(e,{size:t,length:n}){return e.replace("float d1 = sdArc(st, center, 0.6, 0.02, 0.15);",`float d1 = sdArc(st, center, ${$(.6*n,3)}, ${$(.02*t,4)}, 0.15);`).replace("float d2 = sdArc(st, center, 0.65, 0.06, 0.2);",`float d2 = sdArc(st, center, ${$(.65*n,3)}, ${$(.06*t,4)}, 0.2);`)}},flowField:{title:"Flow Field",source:ut,background:"#0a0a0a",targets:[{selector:"#canvas",role:"background"}],patch(e,{size:t,length:n,density:a}){return e.replace(/<script defer src="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js[^>]*><\/script>/,"").replace("const PARTICLE_COUNT = 2500;",`const PARTICLE_COUNT = ${F(2500,a,300)};`).replace("let NOISE_SCALE = 0.0025;",`let NOISE_SCALE = ${Number((.0025/n).toFixed(6))};`).replace("time += 0.0008;","time += 0.0008 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("let vx = Math.cos(angle) * p.speed * SPEED;","let vx = Math.cos(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("let vy = Math.sin(angle) * p.speed * SPEED;","let vy = Math.sin(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("ctx.lineWidth = p.size;",`ctx.lineWidth = p.size * ${Number(t.toFixed(3))};`)}},amberHalftone:{title:"Amber Halftone",source:pt,supportsMode:!0,background:e=>e==="light"?E:"#0A0A0A",targets:[{selector:"#webgl-halftone",role:"background"}],patch(e,{size:t,length:n,density:a,mode:r}){let o=Number((.085/Math.max(.25,a)).toFixed(4)),i=Math.max(12,Math.ceil(2.8/o)),s=Number((9*t).toFixed(2)),c=Number((6*n).toFixed(2)),p=e.replace("const gridSize = 20;",`const gridSize = ${i};`).replace("positions.push(x * 0.15, y * 0.15, 0);",`positions.push(x * ${o}, y * ${o}, 0);`).replace("float animatedScale = scale * (sin(dist * 6.0 - time * 2.5) * 0.5 + 0.5);",`float animatedScale = scale * (sin(dist * ${$(c,2)} - time * 2.5) * 0.5 + 0.5);`).replace("gl_PointSize = animatedScale * 5.0;",`gl_PointSize = animatedScale * ${$(s,2)};`).replace("material.uniforms.time.value = clock.getElapsedTime();","material.uniforms.time.value = clock.getElapsedTime() * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return r==="light"&&(p=p.replace("renderer.setClearColor(0x0A0A0A, 1);","renderer.setClearColor(0xeef1f6, 1);").replace("color1: { value: new THREE.Color(0xFBBF24) },","color1: { value: new THREE.Color(0xB45309) },").replace("color2: { value: new THREE.Color(0xFFFFFF) }","color2: { value: new THREE.Color(0x1a1f2a) }")),p}},diagnosticsLayers:{title:"Layered Planes",source:ce,supportsMode:!0,background:e=>e==="light"?E:"#020804",targets:[{selector:"#main-container article:nth-of-type(1) .flex-grow",role:"ui",width:"360px"}],focusCss:Fe,patch:Ne},diagnosticsNodes:{title:"Node Cubes",source:ce,supportsMode:!0,background:e=>e==="light"?E:"#020804",targets:[{selector:"#main-container article:nth-of-type(2) .flex-grow",role:"ui",width:"360px"}],focusCss:Fe,patch:Ne},diagnosticsFlow:{title:"Flowing Mesh",source:ce,supportsMode:!0,background:e=>e==="light"?E:"#020804",targets:[{selector:"#main-container article:nth-of-type(3) .flex-grow",role:"ui",width:"360px"}],focusCss:Fe,patch:Ne},signalParticles:{title:"Signal Particles",source:dt,supportsMode:!0,background:e=>e==="light"?E:"#0a0a0a",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:n,mode:a}){let r=e.replace("const spacing = 16;",`const spacing = ${Math.max(6,Math.round(16/Math.max(.35,n)))};`).replace("const dotRadius = 1.5;",`const dotRadius = ${Number((1.5*t).toFixed(2))};`).replace("time += 0.02;","time += 0.02 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return a==="light"&&(r=r.replace("ctx.fillStyle = '#3b82f6'; // Blue highlight","ctx.fillStyle = '#1d4ed8'; // Blue highlight").replace("ctx.fillStyle = '#8b5cf6'; // Purple highlight","ctx.fillStyle = '#5b21b6'; // Purple highlight").replace("ctx.fillStyle = `rgba(148, 163, 184, ${alpha})`;","ctx.fillStyle = `rgba(36, 48, 68, ${alpha})`;")),r}},skeuomorphicToggle:{title:"Skeuomorphic Toggle",source:_t,supportsMode:!0,defaultMode:"auto",background:e=>e==="light"?"#f8fafc":"#0b1220",targets:[{selector:"#skeuomorphic-toggle",role:"ui",width:"192px"}],focusCss:`
#skeuomorphic-toggle {
  width: 12rem !important;
  height: 4rem !important;
  margin: auto !important;
  overflow: visible !important;
  max-height: none !important;
}
`,patch(e,{mode:t}){return t!=="dark"?e:e.replace("var ON_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px), linear-gradient(180deg, #dbeafe 0%, #93c5fd 100%)';","var ON_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.035) 2px, rgba(255,255,255,0.035) 4px), linear-gradient(180deg, #1e3a8a 0%, #172554 100%)';").replace("var OFF_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px), linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 100%)';","var OFF_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.025) 2px, rgba(255,255,255,0.025) 4px), linear-gradient(180deg, #1e293b 0%, #0f172a 100%)';").replace("var ON_SHADOW = 'inset 0 4px 8px rgba(0,0,0,0.1), inset 0 -2px 4px rgba(255,255,255,0.7), 0 0 0 6px rgba(239, 246, 255, 0.8), 0 0 25px 5px rgba(96, 165, 250, 0.4)';","var ON_SHADOW = 'inset 0 5px 10px rgba(0,0,0,0.52), inset 0 -2px 4px rgba(147,197,253,0.24), 0 0 0 6px rgba(15,23,42,0.96), 0 0 26px 5px rgba(59,130,246,0.42)';").replace("var OFF_SHADOW = 'inset 0 4px 8px rgba(0,0,0,0.12), inset 0 -2px 4px rgba(255,255,255,0.55), 0 0 0 6px rgba(241, 245, 249, 0.9), 0 0 18px 2px rgba(148, 163, 184, 0.25)';","var OFF_SHADOW = 'inset 0 5px 10px rgba(0,0,0,0.56), inset 0 -2px 4px rgba(148,163,184,0.12), 0 0 0 6px rgba(15,23,42,0.96), 0 0 18px 2px rgba(30,64,175,0.2)';").replace("var ON_BORDER = '#60a5fa';","var ON_BORDER = '#3b82f6';").replace("var OFF_BORDER = '#94a3b8';","var OFF_BORDER = '#334155';").replace("background: linear-gradient(180deg, #ffffff 0%, #f4f8ff 100%);","background: linear-gradient(180deg, #e2e8f0 0%, #94a3b8 100%);").replace("border: 1px solid #e0edfa;","border: 1px solid #64748b;")}},matrixField:{title:"Matrix Field",source:ft,background:"#000000",targets:[{selector:"#glcanvas",role:"background"}],patch(e,{size:t,length:n}){return e.replace("float intensity = 0.006;",`float intensity = ${$(.006*t*n,5)};`)}},gatewayFlow:{title:"Gateway Flow",source:ht,supportsMode:!0,background:e=>e==="light"?E:"#000000",targets:[{selector:"#flow-canvas",role:"background"}],patch(e,{size:t,density:n,mode:a}){let r=e.replace("const numPaths = 80;",`const numPaths = ${F(80,n,12)};`).replace("p.t += p.speed;","p.t += p.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 1.2;",`ctx.lineWidth = ${Number((1.2*t).toFixed(2))};`);return a==="light"&&(r=r.replace("ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';","ctx.strokeStyle = 'rgba(26, 31, 42, 0.4)';").replace("ctx.fillStyle = `rgba(255, 255, 255, 0.7)`;","ctx.fillStyle = `rgba(26, 31, 42, 0.75)`;")),r}},connectivityGraph:{title:"Connectivity Graph",source:mt,supportsMode:!0,defaultMode:"light",background:e=>e==="light"?"#c4d9ef":"#0a1220",targets:[{selector:"#networkCanvas",role:"background"}],patch(e,{size:t,length:n,density:a,mode:r}){let o=e.replace("const particleCount = window.innerWidth < 768 ? 150 : 400;",`const particleCount = window.innerWidth < 768 ? ${F(150,a,30)} : ${F(400,a,60)};`).replace("this.maxLength = 20 + Math.random() * 180;",`this.maxLength = (20 + Math.random() * 180) * ${n};`).replace("this.distance += this.speed;","this.distance += this.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 0.5 + (distRatio * 2);",`ctx.lineWidth = (0.5 + (distRatio * 2)) * ${t};`);return r==="dark"&&(o=o.replace("const lightness = 15 + (distRatio * 35);","const lightness = 58 + (distRatio * 28);").replace("const tailColor = `hsla(${hue}, 90%, ${Math.max(5, lightness - 15)}%, ${this.alpha * 0.05})`;","const tailColor = `hsla(${hue}, 90%, ${Math.max(40, lightness - 15)}%, ${this.alpha * 0.08})`;")),o}},interfaceLines:{title:"Interface Lines",source:gt,supportsMode:!0,background:e=>e==="light"?E:"#050505",targets:[{selector:"#bg-canvas",role:"background"}],patch(e,{size:t,length:n,density:a,mode:r}){let o=Math.round(120*n),i=e.replace("const numParticles = window.innerWidth < 640 ? 30 : 70;",`const numParticles = window.innerWidth < 640 ? ${F(30,a,8)} : ${F(70,a,12)};`).replace("p.x += p.vx;","p.x += p.vx * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("p.y += p.vy;","p.y += p.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("if (dist < 120)",`if (dist < ${o})`).replace("ctx.lineWidth = 1;",`ctx.lineWidth = ${Number((1*t).toFixed(2))};`);return r==="light"?i=i.replace("ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 + (1 - dist / 120) * 0.42})`;",`ctx.strokeStyle = \`rgba(26, 31, 42, \${0.28 + (1 - dist / ${o}) * 0.42})\`;`).replace("ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';","ctx.fillStyle = 'rgba(26, 31, 42, 0.85)';"):i=i.replace("ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 + (1 - dist / 120) * 0.42})`;",`ctx.strokeStyle = \`rgba(255, 255, 255, \${0.28 + (1 - dist / ${o}) * 0.42})\`;`),i}},wireframeForms:{title:"Wireframe Forms",source:vt,supportsMode:!0,background:e=>e==="light"?E:"#050505",targets:[{selector:"main",role:"ui",width:"1040px"}],focusCss:`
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
`,patch(e,{variant:t,size:n,length:a,mode:r}){let o=bn(t),i={cube:"<!-- Section 01: Hypercube -->",cylinders:"<!-- Section 02: Logic Cylinders -->",sphere:"<!-- Section 03: Esoteric Sphere -->"}[o],s=e.replace(`${i}
        <div class="group`,`${i}
        <div data-wireframe-selected="${o}" class="group`).replace("this.angleY += 0.005;","this.angleY += 0.005 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("this.angleX += 0.002;","this.angleX += 0.002 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("const s = 80;",`const s = ${Math.round(80*a)};`).replace("const r = 70;",`const r = ${Math.round(70*a)};`).replace("const s = 50; ",`const s = ${Math.round(50*a)}; `).replace("this.ctx.lineWidth = 0.8;",`this.ctx.lineWidth = ${Number((.8*n).toFixed(2))};`);return r==="light"&&(s=s.replace("this.ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.4})`;","this.ctx.strokeStyle = `rgba(26, 31, 42, ${alpha * 0.45})`;").replace("this.ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;","this.ctx.fillStyle = `rgba(26, 31, 42, ${alpha})`;")),s}},defenseLines:{title:"Defense Lines",source:xt,supportsMode:!0,background:e=>e==="light"?"#f4ecec":"#120303",targets:[{selector:"#bg-canvas",role:"background"}],patch(e,{size:t,length:n,density:a,mode:r}){let o=e.replace("const particleCount = window.innerWidth < 768 ? 40 : 100;",`const particleCount = window.innerWidth < 768 ? ${F(40,a,8)} : ${F(100,a,16)};`).replace("baseLength: Math.random() * 80 + 20,",`baseLength: (Math.random() * 80 + 20) * ${n},`).replace("p.y -= p.speedY * 1.5 * (1 + centerProximity * 0.5);","p.y -= p.speedY * 1.5 * (1 + centerProximity * 0.5) * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 0.5;",`ctx.lineWidth = ${Number((.5*t).toFixed(2))};`);return r==="light"&&(o=o.replaceAll("rgba(220, 38, 38, 0)","rgba(153, 27, 27, 0)").replace("grad.addColorStop(0.5, `rgba(255, ${38 + brightness}, ${38 + brightness}, ${currentOpacity})`);","grad.addColorStop(0.5, `rgba(185, ${20 + brightness * 0.55}, ${20 + brightness * 0.55}, ${currentOpacity})`);")),o}},overrideGrid:{title:"Override Grid",source:yt,supportsMode:!0,background:e=>e==="light"?E:"#050505",targets:[{selector:"#grid-canvas",role:"background"}],patch(e,{size:t,gap:n,mode:a}){let r=Math.max(8,Math.round(t)),o=Math.max(0,Math.round(n)),i=e.replace("const blockSize = 48;",`const blockSize = ${r};`).replace("const blockGap = 2;",`const blockGap = ${o};`).replace("time += 0.04;","time += 0.04 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return a==="light"&&(i=i.replace("ctx.fillStyle = `rgba(249, 115, 22, ${alpha})`;","ctx.fillStyle = `rgba(194, 65, 12, ${alpha * 1.35})`;")),i}},topoField:{title:"Topo Field",source:bt,supportsMode:!0,background:e=>e==="light"?E:"#000000",targets:[{selector:"#topo-canvas",role:"background"}],patch(e,{length:t,density:n,mode:a}){let r=e.replace("float noiseScale = 1.4;",`float noiseScale = ${$(1.4*t,3)};`).replace("float numBands = 10.0;",`float numBands = ${$(10*n,2)};`);return a==="light"&&(r=r.replace("gridLines = clamp(gridLines, 0.0, 1.0) * 0.12;","gridLines = clamp(gridLines, 0.0, 1.0) * 0.55;").replace("float topoLines = smoothstep(0.02, 0.00, triangleWave) * 0.45;","float topoLines = smoothstep(0.03, 0.00, triangleWave) * 0.95;").replace(`vec3 color = vec3(0.0);
                    color += vec3(1.0) * gridLines;
                    color += vec3(1.0) * topoLines;`,`vec3 paper = vec3(0.933, 0.945, 0.965);
                    vec3 ink = vec3(0.12, 0.14, 0.18);
                    float lines = clamp(gridLines + topoLines, 0.0, 1.0);
                    vec3 color = mix(paper, ink, lines);`)),r}}};function Cn(e,t){let n=t.mode,a=St(e.background,n),r=JSON.stringify(e.targets).replace(/</g,"\\u003c"),o=JSON.stringify({mode:n,speed:t.speed,size:t.size,gap:t.gap,length:t.length,density:t.density,strokeWidth:t.strokeWidth,opacity:t.opacity}).replace(/</g,"\\u003c"),i=e.patch?e.patch(e.source,{variant:t.variant,size:t.size,gap:t.gap,length:t.length,density:t.density,strokeWidth:t.strokeWidth,mode:n}):e.source,s=`<style data-threeui-focus>
html, body { width: 100% !important; height: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: ${a} !important; }
body { position: relative !important; display: flex !important; align-items: center !important; justify-content: center !important; }
body > * { visibility: hidden !important; }
body[data-threeui-ready] > [data-threeui-role] { visibility: visible !important; }
[data-threeui-residual] { display: none !important; }
[data-threeui-role="background"] { position: fixed !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; z-index: 0 !important; opacity: 1 !important; pointer-events: none !important; }
[data-threeui-role="ui"] { position: relative !important; z-index: 1 !important; width: min(calc(100% - 32px), var(--threeui-target-width, 1040px)) !important; max-width: none !important; max-height: calc(100% - 32px) !important; margin: auto !important; overflow: auto !important; opacity: 1 !important; transform: none !important; filter: none !important; flex: none !important; box-sizing: border-box !important; }
${e.focusCss??""}
</style>`,c=`<script data-threeui-controls>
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
<\/script>`;return i.replace(/<head([^>]*)>/i,`<head$1>${c}${s}`).replace(/<\/body>/i,`${p}</body>`)}function kn({definition:e,variant:t="cube",mode:n,speed:a=N.speed,size:r=N.size,gap:o=N.gap,length:i=N.length,density:s=N.density,strokeWidth:c=N.strokeWidth,opacity:p=N.opacity,hue:u=N.hue,saturation:g=N.saturation,brightness:_=N.brightness,className:l,style:d}){let x=ke(null),m=n??e.defaultMode??N.mode,v=Sn(m==="auto"),f=m==="auto"?v:wn(m,N.mode),b=St(e.background,f),y=T(a,0,3),D=T(r,.05,200),z=T(o,0,64),H=T(i,.35,2.5),O=T(s,.25,2.5),U=T(c,.25,8),L=T(p,.05,1),P=T(u,-180,180),M=T(g,0,2),k=T(_,.35,1.65),q=le(()=>Cn(e,{variant:t,mode:f,speed:N.speed,size:D,gap:z,length:H,density:O,strokeWidth:U,opacity:N.opacity}),[e,f,O,z,H,D,U,t]);se(()=>{let Me=x.current?.contentWindow;Me&&Me.postMessage({type:"threeui-controls",controls:{mode:f,speed:y,size:D,gap:z,length:H,density:O,strokeWidth:U,opacity:L}},"*")},[f,O,z,H,L,D,y,U,q]);let Tt=P===0&&M===1&&k===1?void 0:`hue-rotate(${P}deg) saturate(${M}) brightness(${k})`;return J("iframe",{ref:x,className:l,title:e.title,srcDoc:q,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:b,filter:Tt,...d}})}function C(e){return function(n){return J(kn,{...n,definition:e})}}var Ct=C(w.constellationField),kt=C(w.particleDrift),Ft=C(w.particleNetwork),Wr=C(w.fluxVortex),Br=C(w.portalField),Ir=C(w.flowField),zr=C(w.amberHalftone),Hr={layers:w.diagnosticsLayers,nodes:w.diagnosticsNodes,flow:w.diagnosticsFlow},Ur={...N,variant:"layers"};var jr=C(w.signalParticles),Gr=C(w.skeuomorphicToggle),Vr=C(w.matrixField),Nt=C(w.gatewayFlow),Et=C(w.connectivityGraph),Ot=C(w.interfaceLines),qr=C(w.wireframeForms),Mt=C(w.defenseLines),Yr=C(w.overrideGrid),At=C(w.topoField);var Fn={"constellation-field":Ct,"particle-drift":kt,"particle-network":Ft,"gateway-flow":Nt,"connectivity-graph":Et,"interface-lines":Ot,"defense-lines":Mt,"topo-field":At};function Ee({variant:e="constellation-field",...t}){let n=Fn[e];return J(n,{...t})}function Lt(e){return{render:function(t){rt(t,e)},unmount:function(){ot(e)}}}var Nn="yildiz-agi",En={},ue={taban:44},On=e=>e===void 0||e===""?void 0:isNaN(+e)?e:+e,Pt={ton:"hue",doygunluk:"saturation",parlaklik:"brightness",hiz:"speed",mod:"mode"},Mn=e=>{let t=/^#?([0-9a-f]{6})$/i.exec((e||"").trim());if(!t)return;let n=parseInt(t[1],16),a=(n>>16)/255,r=(n>>8&255)/255,o=(n&255)/255,i=Math.max(a,r,o),s=i-Math.min(a,r,o);if(!(s<.04))return 60*(i===a?((r-o)/s+6)%6:i===r?(o-a)/s+2:(a-r)/s+4)},Oe=matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll(`[data-animasyon="${Nn}"]`).forEach(e=>{if(e.dataset.kuruldu)return;e.dataset.kuruldu="1",getComputedStyle(e).position==="static"&&(e.style.position="relative"),e.style.overflow="hidden",ue.foto||(e.setAttribute("aria-hidden","true"),e.style.pointerEvents="none");let t={...En},n=Mn(e.dataset.renk);n!==void 0&&(ue.metal?(t.tintHue=n,t.tintAmount=.8):ue.taban!==void 0&&(t.hue=(n-ue.taban+540)%360-180));for(let s in Pt){let c=On(e.dataset[s]);c!==void 0&&(t[Pt[s]]=c)}let a=null,r=null,o=()=>{a||Oe.matches||(r=document.createElement("div"),r.style.cssText="position:absolute;inset:0;opacity:0;transition:opacity .8s",e.prepend(r),a=Lt(r),a.render(oe(Ee,t)),r.querySelectorAll("iframe").forEach(s=>s.tabIndex=-1),setTimeout(()=>{r&&(r.style.opacity=1)},250))},i=()=>{a&&(a.unmount(),r.remove(),a=r=null)};new IntersectionObserver(s=>s[s.length-1].isIntersecting?o():i(),{rootMargin:"200px"}).observe(e),Oe.addEventListener("change",()=>{Oe.matches&&i()})});})();
