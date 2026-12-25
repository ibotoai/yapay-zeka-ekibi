/* isinlar: ThreeUI Community (ConnectivityGraph), MIT, github.com/MengTo/threeui */
(()=>{const s=document.createElement("style");s.textContent=".threeui-background{position:absolute;inset:0;width:100%;height:100%;overflow:hidden}.threeui-background canvas{display:block;width:100%;height:100%}";document.head.append(s)})();
(()=>{var h,Le,Nt,I,ue,ee,Re,Z,Te,de,pe,Ot,X=Symbol.for("pv"),te={},ne=[],Mt=/^m(i|n|o|s|text|space)$/,_e=Array.isArray,fe=ne.slice,j=Object.assign;function U(e){e&&e.parentNode&&e.remove()}function re(e,t,n){var i,r,o,a={},s=arguments.length;for(o in t)o=="key"?i=t[o]:o=="ref"&&typeof e!="function"?r=t[o]:a[o]=t[o];return s>2&&(a.children=s>3?fe.call(arguments,2):n),Y(e,a,i,r,null)}function Y(e,t,n,i,r){var o={type:e,props:t,key:n,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:X,__v:r||++Le,__i:-1,__u:0};return!r&&h.vnode&&h.vnode(o),o}function T(e){return e.children}function W(e,t){this.props=e,this.context=t,this.__g=0}function G(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&G(e.__,e.__i+1)}function Pe(e){(8&e.__g||(e.__g|=8,I.push(e),ee++))&&ue==h.debounceRendering||((ue=h.debounceRendering)||queueMicrotask)(Ae)}function Ae(){try{for(var e,t,n,i,r,o,a,s=1;I.length;)if(h.__k&&h.__k(),I.length>s&&I.sort(Re),e=I.shift(),s=I.length,e&&8&e.__g&&(r=e.__P)&&(i=(t=e.__v).__e,o=[],a=[],(n=j({constructor:X},t)).__v=t.__v+1,h.vnode&&h.vnode(n),me(r,n,t,e.__n,r.namespaceURI,32&t.__u?[i]:null,o,i||G(t),32&t.__u,a),n.__v=t.__v,n.__.__k[n.__i]=n,ze(o,n,a),t.__=t.__e=null,n.__e!=i))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(c){return c&&(n.__e=c.__e)})}finally{(ee=I.length)&&(ue||queueMicrotask)(Ae)}}function De(e,t,n,i,r,o,a,s,c,p,u){var g,_,l,d,b,m,v,f=i.__k||ne;for(_e(t)||(t=[t]),c=Et(n,t,f,c,m=t.length),g=0;g<m;g++)(l=n.__k[g])!=null&&(_=~l.__i&&f[l.__i]||te,l.__i=g,v=me(e,l,_,r,o,a,s,c,p,u),d=l.__e,(_.ref!=l.ref||8&_.__u)&&(_.ref&&ge(_.ref,null,l,_),l.ref&&u.push(l.ref,l.__c||d,l)),b=b||d,!(4&l.__u)||l.__v&&c&&c==_.__e&&typeof l.type=="function"?typeof l.type=="function"&&v!==void 0?c=v:d&&(c=d.nextSibling):c=Ie(l,c,e,!_.__v),_.__&&(_.__=_.__e=null),l.__u&=-21);return n.__e=b,c}function Et(e,t,n,i,r){var o,a,s,c,p,u,g,_,l,d=n.length,b=d,m=0,v=0,f=e.__k=Array(r);for(o=0;o<r;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a!="object"||a.constructor===String?a=f[o]=Y(null,a):_e(a)?a=f[o]=Y(T,{children:a}):a.constructor===X&&a.__b?a=f[o]=Y(a.type,a.props,a.key,a.ref,a.__v):f[o]=a,c=o+m,a.__=e,a.__b=e.__b+1,s=null,~(p=a.__i=Pt(a,n,c,b))&&(b--,(s=n[p])&&(s.__u|=2)),s&&s.__v?(a.__u|=16,p==c-1?m--:p==c+1?m++:p!=c&&(p>c?m--:m++,v=1)):(~p||(r>d?m--:r<d&&m++),typeof a.type!="function"&&(a.__u|=4))):f[o]=null;if(v){for(u=[],g=[],o=0;o<r;o++)if((a=f[o])&&16&a.__u){for(m=0,_=u.length;m<_;)u[l=m+_>>1]<a.__i?m=l+1:_=l;u[m]=a.__i,g[o]=m+1}for(m=u.length;o--;)g[o]&&(g[o]==m?m--:f[o].__u|=4)}if(b)for(o=0;o<d;o++)!(s=n[o])||2&s.__u||(s.__e==i&&(i=G(s)),ve(s,s));return i}function Ie(e,t,n,i){var r,o,a,s,c;if(typeof e.type=="function"){if(e.props.__P)return t;if(r=e.__k)for(o=0;o<r.length;o++)(a=r[o])&&(a.__=e,t=Ie(a,t,n,!1));return t}for(t&&!t.parentNode&&(t=G(e))&&!t.parentNode&&(t=null),s=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(s!=c&&(!i&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function he(e,t){return t=t||[],e!=null&&typeof e!="boolean"&&(_e(e)?e.some(function(n){he(n,t)}):t.push(e)),t}function Pt(e,t,n,i){var r,o=e.key,a=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&o==null||c&&o==s.key&&a==s.type)return n;if(i>(c?1:0)){for(r=n-1;r>=0;r--)if((s=t[r])&&!(2&s.__u)&&o==s.key&&a==s.type)return r;for(r=n+1;r<t.length;r++)if((s=t[r])&&!(2&s.__u)&&o==s.key&&a==s.type)return r}return-1}function $e(e,t,n){n==null&&(n=""),t[0]=="-"?e.setProperty(t,n):e[t]=n}function J(e,t,n,i,r){var o,a;if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof i=="string"&&(e.style.cssText=i=""),i)for(t in i)n&&t in n||$e(e.style,t);if(n)for(t in n)i&&n[t]===i[t]||$e(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")typeof n!="function"&&(n=null),(e.__e||(e.__e={}))[t]=n,n&&typeof i=="function"||(a=pe[t]||(pe[t]=$t(t)),(e.__a||(e.__a={}))[t]=de,o=t!=(t=t.replace(Te,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),n?e.addEventListener(t,a,o):e.removeEventListener(t,a,o));else{if(r=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n)}}function $t(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[Z]==null)t[Z]=de++;else if(t[Z]<this.__a[e])return;return n(h.event?h.event(t):t)}}}function me(e,t,n,i,r,o,a,s,c,p){var u,g,_,l,d,b,m,v,f,y,x,D,z,H,M,B,$,L,E=t.type;if(t.constructor!==X)return null;128&n.__u&&(c=32&n.__u,u=n.__c.__z)&&(t.__u|=c,g=o=[],u.nodeType==8?s=Q(u,o):o.push(u),s=o[0]||s),(u=h.__b)&&u(t);e:if(typeof E=="function"){_=a.length;try{if(v=t.props,f=(u=E.prototype)&&u.render,y=(u=E.contextType)&&i[u.__c],x=u?y?y.props.value:u.__:i,(l=n.__c)?(t.__c=l,2&l.__g&&(l.__g|=1)):(f?t.__c=l=new E(v,x):(t.__c=l=new W(v,x),l.constructor=E,l.render=Rt),y&&y.sub(l),l.state||(l.state={}),l.__n=i,l.__g|=8,l.__h=[],l.__k=[]),f&&(l.__s||(l.__s=l.state),E.getDerivedStateFromProps&&(l.__s==l.state&&(l.__s=j({},l.__s)),j(l.__s,E.getDerivedStateFromProps(v,l.__s)))),d=l.props,b=l.state,l.__v=t,n.__c){if(v!==d&&f&&!E.getDerivedStateFromProps&&l.componentWillReceiveProps&&l.componentWillReceiveProps(v,x),t.__v==n.__v&&!(8&l.__g)||!(4&l.__g)&&l.shouldComponentUpdate&&l.shouldComponentUpdate(v,l.__s,x)===!1){t.__v!=n.__v&&(l.props=v,l.state=l.__s,l.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(C){C&&(C.__=t)}),ne.push.apply(l.__h,l.__k),l.__k=[],l.__h.length&&a.push(l),s=G(n);break e}l.componentWillUpdate&&l.componentWillUpdate(v,l.__s,x),f&&l.componentDidUpdate&&l.__h.push(function(){l.componentDidUpdate(d,b,m)})}else f&&!E.getDerivedStateFromProps&&l.componentWillMount&&l.componentWillMount(),f&&l.componentDidMount&&l.__h.push(l.componentDidMount);l.context=x,l.props=v,l.__P=e,l.__g&=-5,D=h.__r,z=f?1:25;do l.__g&=-9,D&&D(t),u=l.render(l.props,l.state=l.__s,l.context);while(8&l.__g&&--z);f&&(ne.push.apply(l.__h,l.__k),l.__k=[]),l.state=l.__s,l.getChildContext&&(i=j({},i,l.getChildContext())),f&&n.__c&&l.getSnapshotBeforeUpdate&&(m=l.getSnapshotBeforeUpdate(d,b)),H=u&&u.type===T&&u.key==null?u.props.children:u,v.__P&&(u=s,r=(e=v.__P).namespaceURI,c=o=null,n.props&&n.props.__P!=e&&(n.__k.some(function(C){C&&ve(C,C)}),n.__k=null),s=n.__k&&G(n,0)),s=De(e,H,t,n,i,r,o,a,s,c,p),v.__P&&(t.__e=null,s=u),t.__u&=-161,g&&g.some(U),l.__h.length&&a.push(l),1&l.__g&&(l.__g&=-4)}catch(C){if(a.length=_,t.__v=null,c||o)if(C&&C.then){if(t.__u|=128|c,o){for(~($=o.indexOf(s||void 0))||($=o.length);(L=o[$-1])&&L.nodeType==8;)$--;for(;$<o.length;$++)if(L=o[$])if(o[$]=null,M){if(L==B)break}else{if(L.nodeType!=8)break;L.data.startsWith("$s")&&(B=Q(M=L))}}if(!M){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;M=s}(u=Q(M=t.__c.__z||(t.__c.__z=M)))?(t.__e=M,s=u):t.__e=s,s=s&&s.nextSibling}else o&&o.some(U);else t.__e=n.__e;t.__k||(t.__k=n.__k||[]),t.__k.some(function(q){q&&(q.__=t)}),C&&C.then||We(t),(u=n.__c)&&u.__v!=t&&((t.__c=u).__v=t),h.__e(C,t,n)}}else s=t.__e=Lt(n.__e,t,n,i,r,o,a,c,p,e);return(u=h.diffed)&&u(t),s}function Q(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))n++;else if(e.data.startsWith("/$s")&&!--n)return e}t&&t.push(e)}}function We(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(We))}function ze(e,t,n){for(var i=0;i<n.length;)ge(n[i++],n[i++],n[i++]);h.__c&&h.__c(t,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(o){o.call(r)})}catch(o){h.__e(o,r.__v)}})}function Lt(e,t,n,i,r,o,a,s,c,p){var u,g,_,l,d,b,m,v,f=n.props||te,y=t.props,x=t.type;if(x=="svg"?r="http://www.w3.org/2000/svg":x=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),o){for(u=0;u<o.length;u++)if((d=o[u])&&(x?d.localName==x:d.nodeType==3)){e=d,o[u]=null;break}}if(!e){if(v=p.ownerDocument||document,!x)return v.createTextNode(y);e=v.createElementNS(r,x,y.is?y:p),s&&(h.__m&&h.__m(t,o),s=!1),o=null}if(x){if(p=x=="template"&&e.content||e,o=x=="textarea"&&y.defaultValue!=null?null:o&&fe.call(p.childNodes),!s&&o)for(f={},u=0;u<e.attributes.length;u++)f[(d=e.attributes[u]).name]=d.value;for(u in f)d=f[u],u=="dangerouslySetInnerHTML"?_=d:u=="children"||u in y||u=="value"&&"defaultValue"in y||u=="checked"&&"defaultChecked"in y||J(e,u,null,d,r);for(u in y)d=y[u],u=="children"?l=d:u=="dangerouslySetInnerHTML"?g=d:u=="value"?b=d:u=="checked"?m=d:s&&typeof d!="function"||f[u]===d||J(e,u,d,f[u],r);g?(s||_&&(g.__html==_.__html||g.__html==e.innerHTML)||(e.innerHTML=g.__html),t.__k=[]):(_&&(e.textContent=""),(x=="foreignObject"||r=="http://www.w3.org/1998/Math/MathML"&&Mt.test(x))&&(r="http://www.w3.org/1999/xhtml"),De(p,l,t,n,i,r,o,a,o?o[0]:n.__k&&G(n,0),s,c),o&&o.some(U)),s&&x!="textarea"||(u="value",x=="progress"&&b==null?e.removeAttribute(u):b==null||b===e[u]&&(x!="progress"||b)||J(e,u,b,f[u],r),u="checked",m!=null&&m!=e[u]&&J(e,u,m,f[u],r))}else f===y||s&&e.data==y||(e.data=y);return e}function ge(e,t,n,i){try{typeof e=="function"?t?t.__x=e(t)||1:i&&(i=i.__c||i.__e)&&(t=i.__x)&&(i.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(r){h.__e(r,n)}}function ve(e,t,n){var i,r,o,a;if(h.unmount&&h.unmount(e),!(i=e.ref)||i.current&&i.current!=e.__e||ge(i,null,t,e),i=e.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(s){h.__e(s,t)}i.__P=i.__n=null}if(i=e.__k)for(a=0;a<i.length;a++)i[a]&&ve(i[a],t,typeof e.type!="function"||n&&!e.props.__P);n||((i=e.__c)&&(i=i.__z)&&(r=Q(i,o=[]))&&(i==e.__e&&o.some(U),U(r),U(i)),U(e.__e)),e.__e=e.__c=e.__=null}function Rt(e,t,n){return this.constructor(e,n)}function be(e,t){var n,i,r,o;h.__&&h.__(e,t),t.nodeType==9&&(t=t.documentElement),i=(n=e&&32&e.__u)?null:t.__k,t.__k=Y(T,{children:[e]}),r=[],o=[],me(t,t.__k,i||te,te,t.namespaceURI,i?null:t.firstChild?fe.call(t.childNodes):null,r,i?i.__e:t.firstChild,n,o),ze(r,t.__k,o),t.__k.props.children=null}h={__e:function(e,t,n,i){for(var r,o,a;t=t.__;)if((r=t.__c)&&(t=r.__v)&&!(1&r.__g)){r.__g|=4;try{if((a=(o=r.constructor)&&o.getDerivedStateFromError)&&r.setState(o.getDerivedStateFromError(e)),r.componentDidCatch&&(r.componentDidCatch(e,i||{}),a=1),a&&8&r.__g)return void(r.__g|=2)}catch(s){e=s}}throw ee=0,e}},Le=0,Nt=function(e){return e!=null&&e.constructor===X},W.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=j({},this.state)),typeof e=="function"&&(e=e(j({},n),this.props)),e&&(j(n,e),this.__v&&(t&&this.__k.push(t),Pe(this)))},W.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Pe(this))},W.prototype.render=T,I=[],ee=0,Re=function(e,t){return e.__v.__b-t.__v.__b},Z=Symbol(),Te=/(PointerCapture)$|Capture$/i,de=0,pe={},Ot=0;var Ye,P,He,xe=Object.is,oe=0,Xe=[],ie=[],S=h,Be=S.__r,Ue=S.diffed,je=S.__c,Ge=S.unmount;function we(e){var t=Ye++;S.__h&&S.__h(P,t,oe||e),oe=0;var n=P.__H||(P.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function Se(e){return oe=1,Ke(Qe,e)}function Ke(e,t,n){var i,r=we(2);return r.t=e,r.__c||(r.__=[n?n(t):Qe(void 0,t),function(o){var a=(r.__N||r.__)[0],s=r.t(a,o);xe(a,s)||(r.__N=[s,r.__[1]],r.__c.setState({}))}],r.__c=P,P.__f||(P.__f=!0,P.shouldComponentUpdate=(i=P.shouldComponentUpdate,function(o,a,s){var c=this.__H;if(!c)return!0;var p=!1,u=this.props!=o;if(c.__.some(function(_){_.__N&&(p=!0,xe(_.__[0],_.__N[0])||(u=!0))}),i){var g=i.call(this,o,a,s);return p?g||u:g}return!p||u}))),r.__}function ae(e,t){var n=we(3);!S.__s&&Ze(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,P.__H.__h.push(n))}function ke(e){return oe=5,se(function(){return{current:e}},[])}function se(e,t){var n=we(7);return Ze(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Je(e){for(var t,n=[],i=function(){try{K(t)}catch(r){e?S.__e(r,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw r},n.push(t))}};t=ie.shift();)i();ie=n}function Tt(){var e;do for(Je(1);e=Xe.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(K),t.__h.some(ye),t.__h=[]}catch(n){t.__h=[],S.__e(n,e.__v)}}while(ie.length)}S.__k=Je,S.__r=function(e){Be&&Be(e);var t=e.__c,n=t.__H;n&&(P==t?t.__h=[]:(n.__h.some(K),n.__h.some(ye)),n.__h=[],n.__.some(function(i){i.__N&&(i.__=i.__N),i.u=i.__N=void 0})),P=t,Ye=0},S.diffed=function(e){Ue&&Ue(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&qe(Xe.push(t)),t.__H.__.some(function(n){n.u&&(n.__H=n.u)})),P=null},S.__c=function(e,t){t.some(function(n){try{n.__h.some(K),n.__h=n.__h.filter(function(i){return!i.__||ye(i)})}catch(i){n.__h=[function(){throw i}]}}),je&&je(e,t)},S.unmount=function(e){Ge&&Ge(e);var t,n,i=e.__c;i&&i.__H&&(i.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}r.__P=n,qe(ie.push(r))}else K(r)}catch(o){t=o}}),i.__H=void 0,t&&S.__e(t,i.__v))};var Ve=typeof requestAnimationFrame=="function";function At(e){var t=function(){clearTimeout(n),Ve&&cancelAnimationFrame(i),setTimeout(e)},n=setTimeout(t,35),i=Ve&&requestAnimationFrame(t)}function qe(e){e!=1&&He==S.requestAnimationFrame||((He=S.requestAnimationFrame)||At)(Tt)}function K(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function ye(e){e.__c=e.__()}function Ze(e,t){return!e||e.length!=t.length||t.some(function(n,i){return!xe(n,e[i])})}function Qe(e,t){return typeof t=="function"?t(e):t}var et=Object.assign;var Wt=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var zt=Symbol.for("react.element"),Ht=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Bt=/[A-Z0-9]/g,Ut=typeof document<"u";var jt=function(e){return/fil|che|rad/.test(e)};function rt(e,t,n){return t.__k==null&&(t.textContent=""),be(e,t),typeof n=="function"&&n(),e?e.__c:null}W.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(W.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var tt=h.event;h.event=function(e){return tt&&(e=tt(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var Gt={configurable:!0,get:function(){return this.class}},nt=h.vnode;h.vnode=function(e){if(typeof e.type=="string")(function(i){var r=i.props,o=i.type,a={},s=o.indexOf("-")==-1;for(var c in r){var p=r[c];if(!(c=="value"&&"defaultValue"in r&&p==null||Ut&&c=="children"&&o=="noscript"||c=="class"||c=="className")){if(c=="style"&&p&&p.constructor==Object){var u=void 0;for(var g in p)typeof p[g]!="number"||Wt.test(g)||(u||(u=p=et({},p)),p[g]+="px")}else if(c=="defaultValue"&&"value"in r&&r.value==null)c="value";else if(c=="download"&&p===!0)p="";else if(c=="translate"&&p==="no")p=!1;else if(c[0]=="o"&&c[1]=="n"){var _=c.toLowerCase();_=="ondoubleclick"?c="ondblclick":_!="onchange"||o!="input"&&o!="textarea"||jt(r.type)?_=="onfocus"?c="onfocusin":_=="onblur"&&(c="onfocusout"):_=c="oninput",_=="oninput"&&a[c=_]&&(c="oninputCapture")}else s&&c!="children"&&Ht.test(c)?c=c.replace(Bt,"-$&").toLowerCase():p===null&&(p=void 0);a[c]=p}}o=="select"&&(function(l,d){var b=d.defaultValue!=null?d.defaultValue:d.multiple&&Array.isArray(d.value)?d.value:null;b!=null&&(d.value=he(l.children).forEach(function(m){m.props.selected=d.multiple?b.indexOf(m.props.value)!=-1:b==m.props.value}))})(r,a),r.class&&!r.className?(a.class=r.class,Object.defineProperty(a,"className",Gt)):r.className&&(a.class=a.className=r.className),i.props=a})(e);else if(typeof e.type=="function"&&("ref"in e.props&&"prototype"in e.type&&e.type.prototype.render&&(e.ref=e.props.ref,delete e.props.ref),e.type.defaultProps)){var t=et({},e.props);for(var n in e.type.defaultProps)t[n]===void 0&&(t[n]=e.type.defaultProps[n]);e.props=t}e.ref&&!("ref"in e.props)&&Object.defineProperty(e.props,"ref",{value:e.ref,configurable:!0,writable:!0}),e.$$typeof=zt,nt&&nt(e)};function ot(e){return!!e.__k&&(be(null,e),!0)}var it="";var at="";var st="";var lt="";var ct="";var ut="";var pt="";var le="";var dt="";var _t="";var ft="";var ht="";var mt=`<!DOCTYPE html>\r
<html lang="en">\r
<head><script>window.gsap=window.ScrollTrigger=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==="then"?undefined:window.gsap,apply:()=>window.gsap})<\/script>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Global Connectivity Nexus</title>\r
    \r
    \r
    \r
    \r
</head>\r
<body class="font-sans antialiased text-blue-950 min-h-screen flex flex-col" style="background: linear-gradient(180deg, rgba(240,244,248,0.92) 0%, rgba(225,234,244,0.92) 40%, rgba(196,217,239,0.92) 80%, rgba(166,200,234,0.92) 100%), none center/cover no-repeat fixed; background-blend-mode: normal;">\r
\r
    <!-- Main Structural Container -->\r
    <div class="max-w-6xl mx-auto w-full flex-grow flex flex-col border-x border-transparent relative bg-white/20 backdrop-blur-[2px]" style="border-image: linear-gradient(to bottom, rgba(147,197,253,0.1), rgba(147,197,253,0.7), rgba(147,197,253,0.1)) 1;">\r
        \r
        <!-- Top Corner Squares -->\r
        <div class="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
        <div class="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
\r
        <!-- Header Section -->\r
        <header class="pt-24 pb-20 px-6 text-center border-b border-transparent relative z-10" style="border-image: linear-gradient(to right, rgba(147,197,253,0.1), rgba(147,197,253,0.7), rgba(147,197,253,0.1)) 1;">\r
            <h1 id="reveal-title" class="text-5xl md:text-6xl font-normal tracking-tight text-blue-950 max-w-3xl mx-auto leading-tight">\r
                The nexus of <br> global connectivity\r
            </h1>\r
            \r
            <!-- Header Bottom Corner Squares -->\r
            <div class="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
            <div class="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
        </header>\r
\r
        <!-- Stats Section -->\r
        <section class="border-b border-transparent relative z-10 bg-white/10" style="border-image: linear-gradient(to right, rgba(147,197,253,0.1), rgba(147,197,253,0.7), rgba(147,197,253,0.1)) 1;">\r
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-blue-300/40 text-center">\r
                \r
                <div class="flex flex-col items-center justify-center space-y-3 py-14 px-6 relative">\r
                    <div class="text-4xl font-normal text-blue-950 tracking-tight">150+</div>\r
                    <div class="text-sm text-blue-800/70 max-w-[160px] leading-relaxed">\r
                        countries integrated worldwide\r
                    </div>\r
                    <!-- Internal Grid Intersection Square -->\r
                    <div class="hidden lg:block absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
                </div>\r
\r
                <div class="flex flex-col items-center justify-center space-y-3 py-14 px-6 relative">\r
                    <div class="text-4xl font-normal text-blue-800/90 tracking-tight">\r
                        <span class="text-blue-500/80 font-light mr-1">$</span>3.1T\r
                    </div>\r
                    <div class="text-sm text-blue-800/70 max-w-[160px] leading-relaxed">\r
                        annual transfer volume\r
                    </div>\r
                    <!-- Internal Grid Intersection Square -->\r
                    <div class="hidden lg:block absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
                </div>\r
\r
                <div class="flex flex-col items-center justify-center space-y-3 py-14 px-6 relative">\r
                    <div class="text-4xl font-normal text-blue-800/80 tracking-tight">99.999%</div>\r
                    <div class="text-sm text-blue-800/70 max-w-[160px] leading-relaxed">\r
                        infrastructure reliability\r
                    </div>\r
                    <!-- Internal Grid Intersection Square -->\r
                    <div class="hidden lg:block absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
                </div>\r
\r
                <div class="flex flex-col items-center justify-center space-y-3 py-14 px-6">\r
                    <div class="text-4xl font-normal text-blue-700/80 tracking-tight">850M+</div>\r
                    <div class="text-sm text-blue-800/70 max-w-[160px] leading-relaxed">\r
                        verified digital identities\r
                    </div>\r
                </div>\r
\r
            </div>\r
            \r
            <!-- Stats Bottom Corner Squares -->\r
            <div class="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
            <div class="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
        </section>\r
\r
        <!-- Animation Section -->\r
        <main class="flex-grow relative overflow-hidden min-h-[500px]">\r
            \r
            <!-- Controls -->\r
            <div class="absolute top-6 right-6 flex gap-2 z-20">\r
                <button id="pauseBtn" class="w-8 h-8 flex items-center justify-center bg-white/40 hover:bg-white/60 backdrop-blur-md border border-blue-300/40 rounded text-blue-800 transition-all cursor-pointer" aria-label="Pause animation">\r
                    \r
                </button>\r
                <button class="w-8 h-8 flex items-center justify-center bg-white/40 hover:bg-white/60 backdrop-blur-md border border-blue-300/40 rounded text-blue-800 transition-all cursor-pointer" aria-label="Settings">\r
                    \r
                </button>\r
            </div>\r
\r
            <!-- Canvas Container -->\r
            <canvas id="networkCanvas" class="absolute inset-0 w-full h-full block z-0"></canvas>\r
            \r
            <!-- Bottom Corner Squares -->\r
            <div class="absolute -bottom-[3px] -left-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
            <div class="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-blue-400/70 z-20"></div>\r
        </main>\r
    </div>\r
\r
    <script>\r
        // Background Canvas Animation\r
        const canvas = document.getElementById('networkCanvas');\r
        const ctx = canvas.getContext('2d', { alpha: true });\r
        let width, height;\r
        let particles = [];\r
        let isPlaying = true;\r
        let animationFrameId;\r
\r
        function resize() {\r
            width = canvas.clientWidth;\r
            height = canvas.clientHeight;\r
            canvas.width = width * window.devicePixelRatio;\r
            canvas.height = height * window.devicePixelRatio;\r
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio);\r
            initParticles();\r
        }\r
\r
        class Particle {\r
            constructor() {\r
                this.reset(true);\r
            }\r
\r
            reset(initial = false) {\r
                this.angle = Math.PI + (Math.random() * Math.PI); \r
                if (Math.random() > 0.3) {\r
                    this.angle = Math.PI * 1.25 + (Math.random() * Math.PI * 0.5);\r
                }\r
\r
                this.speed = 0.5 + Math.random() * 2.5;\r
                this.distance = initial ? Math.random() * (height * 1.2) : Math.random() * 50;\r
                this.maxLength = 20 + Math.random() * 180;\r
                this.length = 0;\r
                this.alpha = 0;\r
            }\r
\r
            update() {\r
                this.distance += this.speed;\r
                this.length = Math.min(this.maxLength, this.distance * 0.8);\r
                \r
                const normalizedDist = this.distance / (height * 1.2);\r
                this.alpha = Math.min(1, this.distance / 100) * Math.max(0, 1 - normalizedDist);\r
\r
                if (this.distance > height * 1.5) {\r
                    this.reset();\r
                }\r
            }\r
\r
            draw() {\r
                const originX = width / 2;\r
                const originY = height + 50;\r
\r
                const startX = originX + Math.cos(this.angle) * this.distance;\r
                const startY = originY + Math.sin(this.angle) * this.distance;\r
                const endX = originX + Math.cos(this.angle) * (this.distance + this.length);\r
                const endY = originY + Math.sin(this.angle) * (this.distance + this.length);\r
\r
                const distRatio = Math.min(1, this.distance / height);\r
                const hue = 220 + (distRatio * 15);\r
                const lightness = 15 + (distRatio * 35);\r
                \r
                const color = \`hsla(\${hue}, 90%, \${lightness}%, \${this.alpha})\`;\r
                const tailColor = \`hsla(\${hue}, 90%, \${Math.max(5, lightness - 15)}%, \${this.alpha * 0.05})\`;\r
\r
                ctx.beginPath();\r
                const gradient = ctx.createLinearGradient(startX, startY, endX, endY);\r
                gradient.addColorStop(0, tailColor);\r
                gradient.addColorStop(1, color);\r
                \r
                ctx.moveTo(startX, startY);\r
                ctx.lineTo(endX, endY);\r
                ctx.strokeStyle = gradient;\r
                ctx.lineWidth = 0.5 + (distRatio * 2);\r
                ctx.stroke();\r
\r
                ctx.beginPath();\r
                ctx.arc(endX, endY, 0.5 + (distRatio * 1.5), 0, Math.PI * 2);\r
                ctx.fillStyle = \`hsla(\${hue}, 100%, \${lightness + 20}%, \${this.alpha * 1.5})\`;\r
                ctx.fill();\r
            }\r
        }\r
\r
        function initParticles() {\r
            particles = [];\r
            const particleCount = window.innerWidth < 768 ? 150 : 400;\r
            for(let i=0; i<particleCount; i++) {\r
                particles.push(new Particle());\r
            }\r
        }\r
\r
        function animate() {\r
            if (!isPlaying) return;\r
            ctx.clearRect(0, 0, width, height);\r
            particles.forEach(p => {\r
                p.update();\r
                p.draw();\r
            });\r
            animationFrameId = requestAnimationFrame(animate);\r
        }\r
\r
        window.addEventListener('resize', () => {\r
            cancelAnimationFrame(animationFrameId);\r
            resize();\r
            if(isPlaying) animate();\r
        });\r
\r
        resize();\r
        animate();\r
\r
        const pauseBtn = document.getElementById('pauseBtn');\r
        pauseBtn.addEventListener('click', () => {\r
            isPlaying = !isPlaying;\r
            if (isPlaying) {\r
                pauseBtn.innerHTML = '';\r
                animate();\r
            } else {\r
                pauseBtn.innerHTML = '';\r
                cancelAnimationFrame(animationFrameId);\r
            }\r
        });\r
\r
        // GSAP Masked Text Reveal\r
        document.addEventListener("DOMContentLoaded", (event) => {\r
            gsap.registerPlugin(ScrollTrigger);\r
            \r
            const titleEl = document.getElementById('reveal-title');\r
            if (titleEl) {\r
                const lines = titleEl.innerHTML.split(/<br\\s*\\/?>/i);\r
                titleEl.innerHTML = '';\r
                \r
                lines.forEach((line, index) => {\r
                    const words = line.split(' ');\r
                    words.forEach((word) => {\r
                        if (word.trim() !== '') {\r
                            const wrapper = document.createElement('span');\r
                            wrapper.className = 'inline-block overflow-hidden align-bottom';\r
                            wrapper.style.paddingBottom = '0.1em'; \r
                            wrapper.style.marginBottom = '-0.1em';\r
                            \r
                            const inner = document.createElement('span');\r
                            inner.className = 'inline-block reveal-text';\r
                            inner.style.transform = 'translateY(110%)';\r
                            inner.innerHTML = word;\r
                            \r
                            wrapper.appendChild(inner);\r
                            titleEl.appendChild(wrapper);\r
                            titleEl.appendChild(document.createTextNode(' '));\r
                        }\r
                    });\r
                    if (index < lines.length - 1) {\r
                        titleEl.appendChild(document.createElement('br'));\r
                    }\r
                });\r
\r
                gsap.to('.reveal-text', {\r
                    y: 0,\r
                    ease: 'power4.out',\r
                    duration: 1.2,\r
                    stagger: 0.08,\r
                    scrollTrigger: {\r
                        trigger: '#reveal-title',\r
                        start: 'top 90%',\r
                    }\r
                });\r
            }\r
        });\r
    <\/script>\r
</body>\r
</html>`;var gt="";var vt="";var bt="";var xt="";var yt="";var pn=Symbol.for("pv"),dn=0;function Ce(e,t,n,i,r,o){t||(t={});var a,s,c=t;if("ref"in c&&typeof e!="function")for(s in c={},t)s=="ref"?a=t[s]:c[s]=t[s];var p={type:e,props:c,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:pn,__v:--dn,__i:-1,__u:0};return(r||o)&&(p.__source=r,p.__self=o),h.vnode&&h.vnode(p),p}var N={mode:"dark",speed:1,size:1,gap:2,length:1,density:1,strokeWidth:1,opacity:1,hue:0,saturation:1,brightness:1},O="#eef1f6";function R(e,t,n){return Math.min(n,Math.max(t,e))}function F(e,t,n=1){return Math.max(n,Math.round(e*t))}function _n(e){return e==="cylinders"||e==="sphere"?e:"cube"}function A(e,t=3){let n=Number(e).toFixed(t);return n.includes(".")?n:`${n}.0`}function fn(e,t="dark"){return e==null?t:e==="light"||e===1||e==="1"?"light":"dark"}function wt(){if(typeof document>"u"||typeof window>"u")return"dark";let e=document.documentElement,t=e.dataset.scheme??e.dataset.theme;return t==="light"||t==="dark"?t:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function hn(e){let[t,n]=Se(wt);return ae(()=>{if(!e||typeof document>"u"||typeof window>"u")return;let i=document.documentElement,r=window.matchMedia("(prefers-color-scheme: dark)"),o=()=>n(wt()),a=new MutationObserver(o);return a.observe(i,{attributes:!0,attributeFilter:["data-scheme","data-theme"]}),r.addEventListener("change",o),o(),()=>{a.disconnect(),r.removeEventListener("change",o)}},[e]),t}function St(e,t){return typeof e=="function"?e(t):e}var Fe=`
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
`;function Ne(e,{mode:t}){let n=e.replaceAll("time += 0.015;","time += 0.015 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return t==="light"&&(n=n.replaceAll("ctx.fillStyle = '#020804';",`ctx.fillStyle = '${O}';`).replaceAll("rgba(52,211,153,","rgba(4,120,87,")),n}var w={constellationField:{title:"Constellation Field",source:it,supportsMode:!0,background:e=>e==="light"?O:"#070914",targets:[{selector:"#constellationCanvas",role:"background"}],patch(e,{size:t,length:n,density:i,strokeWidth:r,mode:o}){let a=e.replace("const LINK = 160;",`const LINK = ${Math.round(160*n)};`).replace("const MAX_NODES = window.innerWidth < 768 ? 40 : 85;",`const MAX_NODES = window.innerWidth < 768 ? ${F(40,i,8)} : ${F(85,i,12)};`).replace("radius: Math.random() * 2.4 + 1.8",`radius: (Math.random() * 2.4 + 1.8) * ${t}`).replace("ctx.lineWidth = 1;",`ctx.lineWidth = ${Number(Math.max(.25,r).toFixed(2))};`).replace("node.x += node.vx;","node.x += node.vx * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("node.y += node.vy;","node.y += node.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return o==="light"&&(a=a.replace("ctx.strokeStyle = '#E6C879';","ctx.strokeStyle = '#8B6914';").replace("ctx.fillStyle = '#E6C879';","ctx.fillStyle = '#8B6914';")),a}},particleDrift:{title:"Particle Drift",source:at,supportsMode:!0,background:e=>e==="light"?O:"#030509",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:n,density:i,mode:r}){let o=Math.round(120*n),a=r==="light"?.22:.15,s=e.replace("Array.from({ length: 90 })",`Array.from({ length: ${F(90,i,12)} })`).replace("Array.from({ length: 25 })",`Array.from({ length: ${F(25,i,4)} })`).replace("length: Math.random() * 100 + 50,",`length: (Math.random() * 100 + 50) * ${n},`).replace("n.y += n.vy; // Slow drift","n.y += n.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1); // Slow drift").replace("b.y -= b.speed;","b.y -= b.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("if(d < 120) {",`if(d < ${o}) {`).replace("0.15 * (1 - d/120)",`${a} * (1 - d/${o})`).replace("ctx.lineWidth = 1.5;",`ctx.lineWidth = ${Number((1.5*t).toFixed(2))};`);return r==="light"&&(s=s.replaceAll("rgba(96, 165, 250,","rgba(37, 99, 235,").replaceAll("rgba(156, 163, 175,","rgba(36, 48, 68,").replace("ctx.fillStyle = dist < 180 ? '#60A5FA' : 'rgba(36, 48, 68, 0.4)';","ctx.fillStyle = dist < 180 ? '#2563EB' : 'rgba(36, 48, 68, 0.55)';")),s}},particleNetwork:{title:"Particle Network",source:st,supportsMode:!0,background:e=>e==="light"?O:"#05070d",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:n,density:i,mode:r}){let o=e.replace("const particleCount = 200;",`const particleCount = ${F(200,i,40)};`).replace("this.length = Math.random() * 2 + 0.5;",`this.length = (Math.random() * 2 + 0.5) * ${n};`).replace("this.z -= this.speed;","this.z -= this.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("const fov = 300;",`const fov = ${Math.round(300/Math.max(.4,t))};`);return r==="light"&&(o=o.replace("ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';","ctx.fillStyle = 'rgba(238, 241, 246, 0.55)';").replace("const hue = Math.random() > 0.5 ? '200, 220, 255' : '106, 157, 237';","const hue = Math.random() > 0.5 ? '36, 48, 68' : '37, 99, 235';")),o}},fluxVortex:{title:"Flux Vortex",source:lt,background:"#050505",targets:[{selector:"#webgl-canvas",role:"background"}],patch(e,{size:t,density:n}){return e.replace("const vortexCount = 9500;",`const vortexCount = ${F(9500,n,1200)};`).replace("const particlesCount = 300;",`const particlesCount = ${F(300,n,40)};`).replace("size: 0.006, // Smaller dots requested",`size: ${Number((.006*t).toFixed(4))}, // Smaller dots requested`).replace("size: 0.008,",`size: ${Number((.008*t).toFixed(4))},`)}},portalField:{title:"Portal Field",source:ct,background:"#05060a",targets:[{selector:"#webgl-container",role:"background"}],patch(e,{size:t,length:n}){return e.replace("float d1 = sdArc(st, center, 0.6, 0.02, 0.15);",`float d1 = sdArc(st, center, ${A(.6*n,3)}, ${A(.02*t,4)}, 0.15);`).replace("float d2 = sdArc(st, center, 0.65, 0.06, 0.2);",`float d2 = sdArc(st, center, ${A(.65*n,3)}, ${A(.06*t,4)}, 0.2);`)}},flowField:{title:"Flow Field",source:ut,background:"#0a0a0a",targets:[{selector:"#canvas",role:"background"}],patch(e,{size:t,length:n,density:i}){return e.replace(/<script defer src="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js[^>]*><\/script>/,"").replace("const PARTICLE_COUNT = 2500;",`const PARTICLE_COUNT = ${F(2500,i,300)};`).replace("let NOISE_SCALE = 0.0025;",`let NOISE_SCALE = ${Number((.0025/n).toFixed(6))};`).replace("time += 0.0008;","time += 0.0008 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("let vx = Math.cos(angle) * p.speed * SPEED;","let vx = Math.cos(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("let vy = Math.sin(angle) * p.speed * SPEED;","let vy = Math.sin(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("ctx.lineWidth = p.size;",`ctx.lineWidth = p.size * ${Number(t.toFixed(3))};`)}},amberHalftone:{title:"Amber Halftone",source:pt,supportsMode:!0,background:e=>e==="light"?O:"#0A0A0A",targets:[{selector:"#webgl-halftone",role:"background"}],patch(e,{size:t,length:n,density:i,mode:r}){let o=Number((.085/Math.max(.25,i)).toFixed(4)),a=Math.max(12,Math.ceil(2.8/o)),s=Number((9*t).toFixed(2)),c=Number((6*n).toFixed(2)),p=e.replace("const gridSize = 20;",`const gridSize = ${a};`).replace("positions.push(x * 0.15, y * 0.15, 0);",`positions.push(x * ${o}, y * ${o}, 0);`).replace("float animatedScale = scale * (sin(dist * 6.0 - time * 2.5) * 0.5 + 0.5);",`float animatedScale = scale * (sin(dist * ${A(c,2)} - time * 2.5) * 0.5 + 0.5);`).replace("gl_PointSize = animatedScale * 5.0;",`gl_PointSize = animatedScale * ${A(s,2)};`).replace("material.uniforms.time.value = clock.getElapsedTime();","material.uniforms.time.value = clock.getElapsedTime() * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return r==="light"&&(p=p.replace("renderer.setClearColor(0x0A0A0A, 1);","renderer.setClearColor(0xeef1f6, 1);").replace("color1: { value: new THREE.Color(0xFBBF24) },","color1: { value: new THREE.Color(0xB45309) },").replace("color2: { value: new THREE.Color(0xFFFFFF) }","color2: { value: new THREE.Color(0x1a1f2a) }")),p}},diagnosticsLayers:{title:"Layered Planes",source:le,supportsMode:!0,background:e=>e==="light"?O:"#020804",targets:[{selector:"#main-container article:nth-of-type(1) .flex-grow",role:"ui",width:"360px"}],focusCss:Fe,patch:Ne},diagnosticsNodes:{title:"Node Cubes",source:le,supportsMode:!0,background:e=>e==="light"?O:"#020804",targets:[{selector:"#main-container article:nth-of-type(2) .flex-grow",role:"ui",width:"360px"}],focusCss:Fe,patch:Ne},diagnosticsFlow:{title:"Flowing Mesh",source:le,supportsMode:!0,background:e=>e==="light"?O:"#020804",targets:[{selector:"#main-container article:nth-of-type(3) .flex-grow",role:"ui",width:"360px"}],focusCss:Fe,patch:Ne},signalParticles:{title:"Signal Particles",source:dt,supportsMode:!0,background:e=>e==="light"?O:"#0a0a0a",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:n,mode:i}){let r=e.replace("const spacing = 16;",`const spacing = ${Math.max(6,Math.round(16/Math.max(.35,n)))};`).replace("const dotRadius = 1.5;",`const dotRadius = ${Number((1.5*t).toFixed(2))};`).replace("time += 0.02;","time += 0.02 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return i==="light"&&(r=r.replace("ctx.fillStyle = '#3b82f6'; // Blue highlight","ctx.fillStyle = '#1d4ed8'; // Blue highlight").replace("ctx.fillStyle = '#8b5cf6'; // Purple highlight","ctx.fillStyle = '#5b21b6'; // Purple highlight").replace("ctx.fillStyle = `rgba(148, 163, 184, ${alpha})`;","ctx.fillStyle = `rgba(36, 48, 68, ${alpha})`;")),r}},skeuomorphicToggle:{title:"Skeuomorphic Toggle",source:_t,supportsMode:!0,defaultMode:"auto",background:e=>e==="light"?"#f8fafc":"#0b1220",targets:[{selector:"#skeuomorphic-toggle",role:"ui",width:"192px"}],focusCss:`
#skeuomorphic-toggle {
  width: 12rem !important;
  height: 4rem !important;
  margin: auto !important;
  overflow: visible !important;
  max-height: none !important;
}
`,patch(e,{mode:t}){return t!=="dark"?e:e.replace("var ON_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px), linear-gradient(180deg, #dbeafe 0%, #93c5fd 100%)';","var ON_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.035) 2px, rgba(255,255,255,0.035) 4px), linear-gradient(180deg, #1e3a8a 0%, #172554 100%)';").replace("var OFF_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px), linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 100%)';","var OFF_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.025) 2px, rgba(255,255,255,0.025) 4px), linear-gradient(180deg, #1e293b 0%, #0f172a 100%)';").replace("var ON_SHADOW = 'inset 0 4px 8px rgba(0,0,0,0.1), inset 0 -2px 4px rgba(255,255,255,0.7), 0 0 0 6px rgba(239, 246, 255, 0.8), 0 0 25px 5px rgba(96, 165, 250, 0.4)';","var ON_SHADOW = 'inset 0 5px 10px rgba(0,0,0,0.52), inset 0 -2px 4px rgba(147,197,253,0.24), 0 0 0 6px rgba(15,23,42,0.96), 0 0 26px 5px rgba(59,130,246,0.42)';").replace("var OFF_SHADOW = 'inset 0 4px 8px rgba(0,0,0,0.12), inset 0 -2px 4px rgba(255,255,255,0.55), 0 0 0 6px rgba(241, 245, 249, 0.9), 0 0 18px 2px rgba(148, 163, 184, 0.25)';","var OFF_SHADOW = 'inset 0 5px 10px rgba(0,0,0,0.56), inset 0 -2px 4px rgba(148,163,184,0.12), 0 0 0 6px rgba(15,23,42,0.96), 0 0 18px 2px rgba(30,64,175,0.2)';").replace("var ON_BORDER = '#60a5fa';","var ON_BORDER = '#3b82f6';").replace("var OFF_BORDER = '#94a3b8';","var OFF_BORDER = '#334155';").replace("background: linear-gradient(180deg, #ffffff 0%, #f4f8ff 100%);","background: linear-gradient(180deg, #e2e8f0 0%, #94a3b8 100%);").replace("border: 1px solid #e0edfa;","border: 1px solid #64748b;")}},matrixField:{title:"Matrix Field",source:ft,background:"#000000",targets:[{selector:"#glcanvas",role:"background"}],patch(e,{size:t,length:n}){return e.replace("float intensity = 0.006;",`float intensity = ${A(.006*t*n,5)};`)}},gatewayFlow:{title:"Gateway Flow",source:ht,supportsMode:!0,background:e=>e==="light"?O:"#000000",targets:[{selector:"#flow-canvas",role:"background"}],patch(e,{size:t,density:n,mode:i}){let r=e.replace("const numPaths = 80;",`const numPaths = ${F(80,n,12)};`).replace("p.t += p.speed;","p.t += p.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 1.2;",`ctx.lineWidth = ${Number((1.2*t).toFixed(2))};`);return i==="light"&&(r=r.replace("ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';","ctx.strokeStyle = 'rgba(26, 31, 42, 0.4)';").replace("ctx.fillStyle = `rgba(255, 255, 255, 0.7)`;","ctx.fillStyle = `rgba(26, 31, 42, 0.75)`;")),r}},connectivityGraph:{title:"Connectivity Graph",source:mt,supportsMode:!0,defaultMode:"light",background:e=>e==="light"?"#c4d9ef":"#0a1220",targets:[{selector:"#networkCanvas",role:"background"}],patch(e,{size:t,length:n,density:i,mode:r}){let o=e.replace("const particleCount = window.innerWidth < 768 ? 150 : 400;",`const particleCount = window.innerWidth < 768 ? ${F(150,i,30)} : ${F(400,i,60)};`).replace("this.maxLength = 20 + Math.random() * 180;",`this.maxLength = (20 + Math.random() * 180) * ${n};`).replace("this.distance += this.speed;","this.distance += this.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 0.5 + (distRatio * 2);",`ctx.lineWidth = (0.5 + (distRatio * 2)) * ${t};`);return r==="dark"&&(o=o.replace("const lightness = 15 + (distRatio * 35);","const lightness = 58 + (distRatio * 28);").replace("const tailColor = `hsla(${hue}, 90%, ${Math.max(5, lightness - 15)}%, ${this.alpha * 0.05})`;","const tailColor = `hsla(${hue}, 90%, ${Math.max(40, lightness - 15)}%, ${this.alpha * 0.08})`;")),o}},interfaceLines:{title:"Interface Lines",source:gt,supportsMode:!0,background:e=>e==="light"?O:"#050505",targets:[{selector:"#bg-canvas",role:"background"}],patch(e,{size:t,length:n,density:i,mode:r}){let o=Math.round(120*n),a=e.replace("const numParticles = window.innerWidth < 640 ? 30 : 70;",`const numParticles = window.innerWidth < 640 ? ${F(30,i,8)} : ${F(70,i,12)};`).replace("p.x += p.vx;","p.x += p.vx * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("p.y += p.vy;","p.y += p.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("if (dist < 120)",`if (dist < ${o})`).replace("ctx.lineWidth = 1;",`ctx.lineWidth = ${Number((1*t).toFixed(2))};`);return r==="light"?a=a.replace("ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 + (1 - dist / 120) * 0.42})`;",`ctx.strokeStyle = \`rgba(26, 31, 42, \${0.28 + (1 - dist / ${o}) * 0.42})\`;`).replace("ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';","ctx.fillStyle = 'rgba(26, 31, 42, 0.85)';"):a=a.replace("ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 + (1 - dist / 120) * 0.42})`;",`ctx.strokeStyle = \`rgba(255, 255, 255, \${0.28 + (1 - dist / ${o}) * 0.42})\`;`),a}},wireframeForms:{title:"Wireframe Forms",source:vt,supportsMode:!0,background:e=>e==="light"?O:"#050505",targets:[{selector:"main",role:"ui",width:"1040px"}],focusCss:`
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
`,patch(e,{variant:t,size:n,length:i,mode:r}){let o=_n(t),a={cube:"<!-- Section 01: Hypercube -->",cylinders:"<!-- Section 02: Logic Cylinders -->",sphere:"<!-- Section 03: Esoteric Sphere -->"}[o],s=e.replace(`${a}
        <div class="group`,`${a}
        <div data-wireframe-selected="${o}" class="group`).replace("this.angleY += 0.005;","this.angleY += 0.005 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("this.angleX += 0.002;","this.angleX += 0.002 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("const s = 80;",`const s = ${Math.round(80*i)};`).replace("const r = 70;",`const r = ${Math.round(70*i)};`).replace("const s = 50; ",`const s = ${Math.round(50*i)}; `).replace("this.ctx.lineWidth = 0.8;",`this.ctx.lineWidth = ${Number((.8*n).toFixed(2))};`);return r==="light"&&(s=s.replace("this.ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.4})`;","this.ctx.strokeStyle = `rgba(26, 31, 42, ${alpha * 0.45})`;").replace("this.ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;","this.ctx.fillStyle = `rgba(26, 31, 42, ${alpha})`;")),s}},defenseLines:{title:"Defense Lines",source:bt,supportsMode:!0,background:e=>e==="light"?"#f4ecec":"#120303",targets:[{selector:"#bg-canvas",role:"background"}],patch(e,{size:t,length:n,density:i,mode:r}){let o=e.replace("const particleCount = window.innerWidth < 768 ? 40 : 100;",`const particleCount = window.innerWidth < 768 ? ${F(40,i,8)} : ${F(100,i,16)};`).replace("baseLength: Math.random() * 80 + 20,",`baseLength: (Math.random() * 80 + 20) * ${n},`).replace("p.y -= p.speedY * 1.5 * (1 + centerProximity * 0.5);","p.y -= p.speedY * 1.5 * (1 + centerProximity * 0.5) * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 0.5;",`ctx.lineWidth = ${Number((.5*t).toFixed(2))};`);return r==="light"&&(o=o.replaceAll("rgba(220, 38, 38, 0)","rgba(153, 27, 27, 0)").replace("grad.addColorStop(0.5, `rgba(255, ${38 + brightness}, ${38 + brightness}, ${currentOpacity})`);","grad.addColorStop(0.5, `rgba(185, ${20 + brightness * 0.55}, ${20 + brightness * 0.55}, ${currentOpacity})`);")),o}},overrideGrid:{title:"Override Grid",source:xt,supportsMode:!0,background:e=>e==="light"?O:"#050505",targets:[{selector:"#grid-canvas",role:"background"}],patch(e,{size:t,gap:n,mode:i}){let r=Math.max(8,Math.round(t)),o=Math.max(0,Math.round(n)),a=e.replace("const blockSize = 48;",`const blockSize = ${r};`).replace("const blockGap = 2;",`const blockGap = ${o};`).replace("time += 0.04;","time += 0.04 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return i==="light"&&(a=a.replace("ctx.fillStyle = `rgba(249, 115, 22, ${alpha})`;","ctx.fillStyle = `rgba(194, 65, 12, ${alpha * 1.35})`;")),a}},topoField:{title:"Topo Field",source:yt,supportsMode:!0,background:e=>e==="light"?O:"#000000",targets:[{selector:"#topo-canvas",role:"background"}],patch(e,{length:t,density:n,mode:i}){let r=e.replace("float noiseScale = 1.4;",`float noiseScale = ${A(1.4*t,3)};`).replace("float numBands = 10.0;",`float numBands = ${A(10*n,2)};`);return i==="light"&&(r=r.replace("gridLines = clamp(gridLines, 0.0, 1.0) * 0.12;","gridLines = clamp(gridLines, 0.0, 1.0) * 0.55;").replace("float topoLines = smoothstep(0.02, 0.00, triangleWave) * 0.45;","float topoLines = smoothstep(0.03, 0.00, triangleWave) * 0.95;").replace(`vec3 color = vec3(0.0);
                    color += vec3(1.0) * gridLines;
                    color += vec3(1.0) * topoLines;`,`vec3 paper = vec3(0.933, 0.945, 0.965);
                    vec3 ink = vec3(0.12, 0.14, 0.18);
                    float lines = clamp(gridLines + topoLines, 0.0, 1.0);
                    vec3 color = mix(paper, ink, lines);`)),r}}};function mn(e,t){let n=t.mode,i=St(e.background,n),r=JSON.stringify(e.targets).replace(/</g,"\\u003c"),o=JSON.stringify({mode:n,speed:t.speed,size:t.size,gap:t.gap,length:t.length,density:t.density,strokeWidth:t.strokeWidth,opacity:t.opacity}).replace(/</g,"\\u003c"),a=e.patch?e.patch(e.source,{variant:t.variant,size:t.size,gap:t.gap,length:t.length,density:t.density,strokeWidth:t.strokeWidth,mode:n}):e.source,s=`<style data-threeui-focus>
html, body { width: 100% !important; height: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: ${i} !important; }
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
<\/script>`;return a.replace(/<head([^>]*)>/i,`<head$1>${c}${s}`).replace(/<\/body>/i,`${p}</body>`)}function gn({definition:e,variant:t="cube",mode:n,speed:i=N.speed,size:r=N.size,gap:o=N.gap,length:a=N.length,density:s=N.density,strokeWidth:c=N.strokeWidth,opacity:p=N.opacity,hue:u=N.hue,saturation:g=N.saturation,brightness:_=N.brightness,className:l,style:d}){let b=ke(null),m=n??e.defaultMode??N.mode,v=hn(m==="auto"),f=m==="auto"?v:fn(m,N.mode),y=St(e.background,f),x=R(i,0,3),D=R(r,.05,200),z=R(o,0,64),H=R(a,.35,2.5),M=R(s,.25,2.5),B=R(c,.25,8),$=R(p,.05,1),L=R(u,-180,180),E=R(g,0,2),C=R(_,.35,1.65),q=se(()=>mn(e,{variant:t,mode:f,speed:N.speed,size:D,gap:z,length:H,density:M,strokeWidth:B,opacity:N.opacity}),[e,f,M,z,H,D,B,t]);ae(()=>{let Ee=b.current?.contentWindow;Ee&&Ee.postMessage({type:"threeui-controls",controls:{mode:f,speed:x,size:D,gap:z,length:H,density:M,strokeWidth:B,opacity:$}},"*")},[f,M,z,H,$,D,x,B,q]);let Ft=L===0&&E===1&&C===1?void 0:`hue-rotate(${L}deg) saturate(${E}) brightness(${C})`;return Ce("iframe",{ref:b,className:l,title:e.title,srcDoc:q,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:y,filter:Ft,...d}})}function k(e){return function(n){return Ce(gn,{...n,definition:e})}}var Mr=k(w.constellationField),Er=k(w.particleDrift),Pr=k(w.particleNetwork),$r=k(w.fluxVortex),Lr=k(w.portalField),Rr=k(w.flowField),Tr=k(w.amberHalftone),Ar={layers:w.diagnosticsLayers,nodes:w.diagnosticsNodes,flow:w.diagnosticsFlow},Dr={...N,variant:"layers"};var Ir=k(w.signalParticles),Wr=k(w.skeuomorphicToggle),zr=k(w.matrixField),Hr=k(w.gatewayFlow),Oe=k(w.connectivityGraph),Br=k(w.interfaceLines),Ur=k(w.wireframeForms),jr=k(w.defenseLines),Gr=k(w.overrideGrid),Vr=k(w.topoField);function kt(e){return{render:function(t){rt(t,e)},unmount:function(){ot(e)}}}var vn="isinlar",bn={},ce={taban:228},xn=e=>e===void 0||e===""?void 0:isNaN(+e)?e:+e,Ct={ton:"hue",doygunluk:"saturation",parlaklik:"brightness",hiz:"speed",mod:"mode"},yn=e=>{let t=/^#?([0-9a-f]{6})$/i.exec((e||"").trim());if(!t)return;let n=parseInt(t[1],16),i=(n>>16)/255,r=(n>>8&255)/255,o=(n&255)/255,a=Math.max(i,r,o),s=a-Math.min(i,r,o);if(!(s<.04))return 60*(a===i?((r-o)/s+6)%6:a===r?(o-i)/s+2:(i-r)/s+4)},Me=matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll(`[data-animasyon="${vn}"]`).forEach(e=>{if(e.dataset.kuruldu)return;e.dataset.kuruldu="1",getComputedStyle(e).position==="static"&&(e.style.position="relative"),e.style.overflow="hidden",ce.foto||(e.setAttribute("aria-hidden","true"),e.style.pointerEvents="none");let t={...bn},n=yn(e.dataset.renk);n!==void 0&&(ce.metal?(t.tintHue=n,t.tintAmount=.8):ce.taban!==void 0&&(t.hue=(n-ce.taban+540)%360-180));for(let s in Ct){let c=xn(e.dataset[s]);c!==void 0&&(t[Ct[s]]=c)}let i=null,r=null,o=()=>{i||Me.matches||(r=document.createElement("div"),r.style.cssText="position:absolute;inset:0;opacity:0;transition:opacity .8s",e.prepend(r),i=kt(r),i.render(re(Oe,t)),r.querySelectorAll("iframe").forEach(s=>s.tabIndex=-1),setTimeout(()=>{r&&(r.style.opacity=1)},250))},a=()=>{i&&(i.unmount(),r.remove(),i=r=null)};new IntersectionObserver(s=>s[s.length-1].isIntersecting?o():a(),{rootMargin:"200px"}).observe(e),Me.addEventListener("change",()=>{Me.matches&&a()})});})();
