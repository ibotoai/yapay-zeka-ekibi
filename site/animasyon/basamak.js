/* basamak: ThreeUI Community (ExpanseField), MIT, github.com/MengTo/threeui */
(()=>{const s=document.createElement("style");s.textContent=".threeui-background{position:absolute;inset:0;width:100%;height:100%;overflow:hidden}.threeui-background canvas{display:block;width:100%;height:100%}";document.head.append(s)})();
(()=>{var m,Se,Et,I,oe,K,Ee,q,Te,ie,ae,Tt,$=Symbol.for("pv"),X={},Z=[],At=/^m(i|n|o|s|text|space)$/,se=Array.isArray,le=Z.slice,D=Object.assign;function H(e){e&&e.parentNode&&e.remove()}function J(e,t,r){var n,a,o,l={},s=arguments.length;for(o in t)o=="key"?n=t[o]:o=="ref"&&typeof e!="function"?a=t[o]:l[o]=t[o];return s>2&&(l.children=s>3?le.call(arguments,2):r),U(e,l,n,a,null)}function U(e,t,r,n,a){var o={type:e,props:t,key:r,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:$,__v:a||++Se,__i:-1,__u:0};return!a&&m.vnode&&m.vnode(o),o}function C(e){return e.children}function P(e,t){this.props=e,this.context=t,this.__g=0}function N(e,t){if(t!=null){for(var r;t<e.__k.length;t++)if((r=e.__k[t])&&r.__e)return r.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&N(e.__,e.__i+1)}function ke(e){(8&e.__g||(e.__g|=8,I.push(e),K++))&&oe==m.debounceRendering||((oe=m.debounceRendering)||queueMicrotask)(Ae)}function Ae(){try{for(var e,t,r,n,a,o,l,s=1;I.length;)if(m.__k&&m.__k(),I.length>s&&I.sort(Ee),e=I.shift(),s=I.length,e&&8&e.__g&&(a=e.__P)&&(n=(t=e.__v).__e,o=[],l=[],(r=D({constructor:$},t)).__v=t.__v+1,m.vnode&&m.vnode(r),ue(a,r,t,e.__n,a.namespaceURI,32&t.__u?[n]:null,o,n||N(t),32&t.__u,l),r.__v=t.__v,r.__.__k[r.__i]=r,Ie(o,r,l),t.__=t.__e=null,r.__e!=n))for(;(r=r.__)&&r.__c&&!r.props.__P;)r.__e=null,r.__k.some(function(u){return u&&(r.__e=u.__e)})}finally{(K=I.length)&&(oe||queueMicrotask)(Ae)}}function Re(e,t,r,n,a,o,l,s,u,d,c){var b,_,i,f,w,h,x,p=n.__k||Z;for(se(t)||(t=[t]),u=Rt(r,t,p,u,h=t.length),b=0;b<h;b++)(i=r.__k[b])!=null&&(_=~i.__i&&p[i.__i]||X,i.__i=b,x=ue(e,i,_,a,o,l,s,u,d,c),f=i.__e,(_.ref!=i.ref||8&_.__u)&&(_.ref&&de(_.ref,null,i,_),i.ref&&c.push(i.ref,i.__c||f,i)),w=w||f,!(4&i.__u)||i.__v&&u&&u==_.__e&&typeof i.type=="function"?typeof i.type=="function"&&x!==void 0?u=x:f&&(u=f.nextSibling):u=Ce(i,u,e,!_.__v),_.__&&(_.__=_.__e=null),i.__u&=-21);return r.__e=w,u}function Rt(e,t,r,n,a){var o,l,s,u,d,c,b,_,i,f=r.length,w=f,h=0,x=0,p=e.__k=Array(a);for(o=0;o<a;o++)(l=t[o])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l!="object"||l.constructor===String?l=p[o]=U(null,l):se(l)?l=p[o]=U(C,{children:l}):l.constructor===$&&l.__b?l=p[o]=U(l.type,l.props,l.key,l.ref,l.__v):p[o]=l,u=o+h,l.__=e,l.__b=e.__b+1,s=null,~(d=l.__i=Ct(l,r,u,w))&&(w--,(s=r[d])&&(s.__u|=2)),s&&s.__v?(l.__u|=16,d==u-1?h--:d==u+1?h++:d!=u&&(d>u?h--:h++,x=1)):(~d||(a>f?h--:a<f&&h++),typeof l.type!="function"&&(l.__u|=4))):p[o]=null;if(x){for(c=[],b=[],o=0;o<a;o++)if((l=p[o])&&16&l.__u){for(h=0,_=c.length;h<_;)c[i=h+_>>1]<l.__i?h=i+1:_=i;c[h]=l.__i,b[o]=h+1}for(h=c.length;o--;)b[o]&&(b[o]==h?h--:p[o].__u|=4)}if(w)for(o=0;o<f;o++)!(s=r[o])||2&s.__u||(s.__e==n&&(n=N(s)),fe(s,s));return n}function Ce(e,t,r,n){var a,o,l,s,u;if(typeof e.type=="function"){if(e.props.__P)return t;if(a=e.__k)for(o=0;o<a.length;o++)(l=a[o])&&(l.__=e,t=Ce(l,t,r,!1));return t}for(t&&!t.parentNode&&(t=N(e))&&!t.parentNode&&(t=null),s=e.__e,u=t;u&&u.nodeType==8;)u=u.nextSibling;for(s!=u&&(!n&&r.moveBefore&&s.parentNode?r.moveBefore(s,t):r.insertBefore(s,t||null)),t=s;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function ce(e,t){return t=t||[],e!=null&&typeof e!="boolean"&&(se(e)?e.some(function(r){ce(r,t)}):t.push(e)),t}function Ct(e,t,r,n){var a,o=e.key,l=e.type,s=t[r],u=s&&!(2&s.__u);if(s===null&&o==null||u&&o==s.key&&l==s.type)return r;if(n>(u?1:0)){for(a=r-1;a>=0;a--)if((s=t[a])&&!(2&s.__u)&&o==s.key&&l==s.type)return a;for(a=r+1;a<t.length;a++)if((s=t[a])&&!(2&s.__u)&&o==s.key&&l==s.type)return a}return-1}function we(e,t,r){r==null&&(r=""),t[0]=="-"?e.setProperty(t,r):e[t]=r}function V(e,t,r,n,a){var o,l;if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof n=="string"&&(e.style.cssText=n=""),n)for(t in n)r&&t in r||we(e.style,t);if(r)for(t in r)n&&r[t]===n[t]||we(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")typeof r!="function"&&(r=null),(e.__e||(e.__e={}))[t]=r,r&&typeof n=="function"||(l=ae[t]||(ae[t]=Bt(t)),(e.__a||(e.__a={}))[t]=ie,o=t!=(t=t.replace(Te,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),r?e.addEventListener(t,l,o):e.removeEventListener(t,l,o));else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=r??"")}catch{}if(typeof r=="function")return;r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r)}}function Bt(e){return function(t){var r=this.__e;if(r){if(r=r[e],t[q]==null)t[q]=ie++;else if(t[q]<this.__a[e])return;return r(m.event?m.event(t):t)}}}function ue(e,t,r,n,a,o,l,s,u,d){var c,b,_,i,f,w,h,x,p,y,g,W,O,A,E,ne,B,L,R=t.type;if(t.constructor!==$)return null;128&r.__u&&(u=32&r.__u,c=r.__c.__z)&&(t.__u|=u,b=o=[],c.nodeType==8?s=Y(c,o):o.push(c),s=o[0]||s),(c=m.__b)&&c(t);e:if(typeof R=="function"){_=l.length;try{if(x=t.props,p=(c=R.prototype)&&c.render,y=(c=R.contextType)&&n[c.__c],g=c?y?y.props.value:c.__:n,(i=r.__c)?(t.__c=i,2&i.__g&&(i.__g|=1)):(p?t.__c=i=new R(x,g):(t.__c=i=new P(x,g),i.constructor=R,i.render=Pt),y&&y.sub(i),i.state||(i.state={}),i.__n=n,i.__g|=8,i.__h=[],i.__k=[]),p&&(i.__s||(i.__s=i.state),R.getDerivedStateFromProps&&(i.__s==i.state&&(i.__s=D({},i.__s)),D(i.__s,R.getDerivedStateFromProps(x,i.__s)))),f=i.props,w=i.state,i.__v=t,r.__c){if(x!==f&&p&&!R.getDerivedStateFromProps&&i.componentWillReceiveProps&&i.componentWillReceiveProps(x,g),t.__v==r.__v&&!(8&i.__g)||!(4&i.__g)&&i.shouldComponentUpdate&&i.shouldComponentUpdate(x,i.__s,g)===!1){t.__v!=r.__v&&(i.props=x,i.state=i.__s,i.__g&=-9),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(T){T&&(T.__=t)}),Z.push.apply(i.__h,i.__k),i.__k=[],i.__h.length&&l.push(i),s=N(r);break e}i.componentWillUpdate&&i.componentWillUpdate(x,i.__s,g),p&&i.componentDidUpdate&&i.__h.push(function(){i.componentDidUpdate(f,w,h)})}else p&&!R.getDerivedStateFromProps&&i.componentWillMount&&i.componentWillMount(),p&&i.componentDidMount&&i.__h.push(i.componentDidMount);i.context=g,i.props=x,i.__P=e,i.__g&=-5,W=m.__r,O=p?1:25;do i.__g&=-9,W&&W(t),c=i.render(i.props,i.state=i.__s,i.context);while(8&i.__g&&--O);p&&(Z.push.apply(i.__h,i.__k),i.__k=[]),i.state=i.__s,i.getChildContext&&(n=D({},n,i.getChildContext())),p&&r.__c&&i.getSnapshotBeforeUpdate&&(h=i.getSnapshotBeforeUpdate(f,w)),A=c&&c.type===C&&c.key==null?c.props.children:c,x.__P&&(c=s,a=(e=x.__P).namespaceURI,u=o=null,r.props&&r.props.__P!=e&&(r.__k.some(function(T){T&&fe(T,T)}),r.__k=null),s=r.__k&&N(r,0)),s=Re(e,A,t,r,n,a,o,l,s,u,d),x.__P&&(t.__e=null,s=c),t.__u&=-161,b&&b.some(H),i.__h.length&&l.push(i),1&i.__g&&(i.__g&=-4)}catch(T){if(l.length=_,t.__v=null,u||o)if(T&&T.then){if(t.__u|=128|u,o){for(~(B=o.indexOf(s||void 0))||(B=o.length);(L=o[B-1])&&L.nodeType==8;)B--;for(;B<o.length;B++)if(L=o[B])if(o[B]=null,E){if(L==ne)break}else{if(L.nodeType!=8)break;L.data.startsWith("$s")&&(ne=Y(E=L))}}if(!E){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;E=s}(c=Y(E=t.__c.__z||(t.__c.__z=E)))?(t.__e=E,s=c):t.__e=s,s=s&&s.nextSibling}else o&&o.some(H);else t.__e=r.__e;t.__k||(t.__k=r.__k||[]),t.__k.some(function(ye){ye&&(ye.__=t)}),T&&T.then||Be(t),(c=r.__c)&&c.__v!=t&&((t.__c=c).__v=t),m.__e(T,t,r)}}else s=t.__e=It(r.__e,t,r,n,a,o,l,u,d,e);return(c=m.diffed)&&c(t),s}function Y(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var r=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))r++;else if(e.data.startsWith("/$s")&&!--r)return e}t&&t.push(e)}}function Be(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(Be))}function Ie(e,t,r){for(var n=0;n<r.length;)de(r[n++],r[n++],r[n++]);m.__c&&m.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(o){o.call(a)})}catch(o){m.__e(o,a.__v)}})}function It(e,t,r,n,a,o,l,s,u,d){var c,b,_,i,f,w,h,x,p=r.props||X,y=t.props,g=t.type;if(g=="svg"?a="http://www.w3.org/2000/svg":g=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),o){for(c=0;c<o.length;c++)if((f=o[c])&&(g?f.localName==g:f.nodeType==3)){e=f,o[c]=null;break}}if(!e){if(x=d.ownerDocument||document,!g)return x.createTextNode(y);e=x.createElementNS(a,g,y.is?y:d),s&&(m.__m&&m.__m(t,o),s=!1),o=null}if(g){if(d=g=="template"&&e.content||e,o=g=="textarea"&&y.defaultValue!=null?null:o&&le.call(d.childNodes),!s&&o)for(p={},c=0;c<e.attributes.length;c++)p[(f=e.attributes[c]).name]=f.value;for(c in p)f=p[c],c=="dangerouslySetInnerHTML"?_=f:c=="children"||c in y||c=="value"&&"defaultValue"in y||c=="checked"&&"defaultChecked"in y||V(e,c,null,f,a);for(c in y)f=y[c],c=="children"?i=f:c=="dangerouslySetInnerHTML"?b=f:c=="value"?w=f:c=="checked"?h=f:s&&typeof f!="function"||p[c]===f||V(e,c,f,p[c],a);b?(s||_&&(b.__html==_.__html||b.__html==e.innerHTML)||(e.innerHTML=b.__html),t.__k=[]):(_&&(e.textContent=""),(g=="foreignObject"||a=="http://www.w3.org/1998/Math/MathML"&&At.test(g))&&(a="http://www.w3.org/1999/xhtml"),Re(d,i,t,r,n,a,o,l,o?o[0]:r.__k&&N(r,0),s,u),o&&o.some(H)),s&&g!="textarea"||(c="value",g=="progress"&&w==null?e.removeAttribute(c):w==null||w===e[c]&&(g!="progress"||w)||V(e,c,w,p[c],a),c="checked",h!=null&&h!=e[c]&&V(e,c,h,p[c],a))}else p===y||s&&e.data==y||(e.data=y);return e}function de(e,t,r,n){try{typeof e=="function"?t?t.__x=e(t)||1:n&&(n=n.__c||n.__e)&&(t=n.__x)&&(n.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(a){m.__e(a,r)}}function fe(e,t,r){var n,a,o,l;if(m.unmount&&m.unmount(e),!(n=e.ref)||n.current&&n.current!=e.__e||de(n,null,t,e),n=e.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(s){m.__e(s,t)}n.__P=n.__n=null}if(n=e.__k)for(l=0;l<n.length;l++)n[l]&&fe(n[l],t,typeof e.type!="function"||r&&!e.props.__P);r||((n=e.__c)&&(n=n.__z)&&(a=Y(n,o=[]))&&(n==e.__e&&o.some(H),H(a),H(n)),H(e.__e)),e.__e=e.__c=e.__=null}function Pt(e,t,r){return this.constructor(e,r)}function pe(e,t){var r,n,a,o;m.__&&m.__(e,t),t.nodeType==9&&(t=t.documentElement),n=(r=e&&32&e.__u)?null:t.__k,t.__k=U(C,{children:[e]}),a=[],o=[],ue(t,t.__k,n||X,X,t.namespaceURI,n?null:t.firstChild?le.call(t.childNodes):null,a,n?n.__e:t.firstChild,r,o),Ie(a,t.__k,o),t.__k.props.children=null}m={__e:function(e,t,r,n){for(var a,o,l;t=t.__;)if((a=t.__c)&&(t=a.__v)&&!(1&a.__g)){a.__g|=4;try{if((l=(o=a.constructor)&&o.getDerivedStateFromError)&&a.setState(o.getDerivedStateFromError(e)),a.componentDidCatch&&(a.componentDidCatch(e,n||{}),l=1),l&&8&a.__g)return void(a.__g|=2)}catch(s){e=s}}throw K=0,e}},Se=0,Et=function(e){return e!=null&&e.constructor===$},P.prototype.setState=function(e,t){var r=this.__s;r&&r!=this.state||(r=this.__s=D({},this.state)),typeof e=="function"&&(e=e(D({},r),this.props)),e&&(D(r,e),this.__v&&(t&&this.__k.push(t),ke(this)))},P.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),ke(this))},P.prototype.render=C,I=[],K=0,Ee=function(e,t){return e.__v.__b-t.__v.__b},q=Symbol(),Te=/(PointerCapture)$|Capture$/i,ie=0,ae={},Tt=0;var We,G,Pe,Lt=Object.is,_e=0,Fe=[],Q=[],S=m,Le=S.__r,He=S.diffed,De=S.__c,Ne=S.unmount;function Oe(e){var t=We++;S.__h&&S.__h(G,t,_e||e),_e=0;var r=G.__H||(G.__H={__:[],__h:[]});return r.__[t]||(r.__[t]={})}function ee(e,t){var r=Oe(3);!S.__s&&$e(r.__H,t)&&(r.__P=!0,r.__=e,r.u=t,G.__H.__h.push(r))}function he(e){return _e=5,te(function(){return{current:e}},[])}function te(e,t){var r=Oe(7);return $e(r.__H,t)&&(r.__=e(),r.__H=t),r.__}function Ue(e){for(var t,r=[],n=function(){try{z(t)}catch(a){e?S.__e(a,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw a},r.push(t))}};t=Q.shift();)n();Q=r}function Ht(){var e;do for(Ue(1);e=Fe.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(z),t.__h.some(me),t.__h=[]}catch(r){t.__h=[],S.__e(r,e.__v)}}while(Q.length)}S.__k=Ue,S.__r=function(e){Le&&Le(e);var t=e.__c,r=t.__H;r&&(G==t?t.__h=[]:(r.__h.some(z),r.__h.some(me)),r.__h=[],r.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})),G=t,We=0},S.diffed=function(e){He&&He(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Ge(Fe.push(t)),t.__H.__.some(function(r){r.u&&(r.__H=r.u)})),G=null},S.__c=function(e,t){t.some(function(r){try{r.__h.some(z),r.__h=r.__h.filter(function(n){return!n.__||me(n)})}catch(n){r.__h=[function(){throw n}]}}),De&&De(e,t)},S.unmount=function(e){Ne&&Ne(e);var t,r,n=e.__c;n&&n.__H&&(n.__H.__.some(function(a){try{if(a.__P&&a.__c){if(r===void 0){for(r=e.__;r&&(!r.__c||!r.__c.__P);)r=r.__;r=r&&r.__c}a.__P=r,Ge(Q.push(a))}else z(a)}catch(o){t=o}}),n.__H=void 0,t&&S.__e(t,n.__v))};var Me=typeof requestAnimationFrame=="function";function Dt(e){var t=function(){clearTimeout(r),Me&&cancelAnimationFrame(n),setTimeout(e)},r=setTimeout(t,35),n=Me&&requestAnimationFrame(t)}function Ge(e){e!=1&&Pe==S.requestAnimationFrame||((Pe=S.requestAnimationFrame)||Dt)(Ht)}function z(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function me(e){e.__c=e.__()}function $e(e,t){return!e||e.length!=t.length||t.some(function(r,n){return!Lt(r,e[n])})}var ze=Object.assign;var Gt=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var Wt=Symbol.for("react.element"),Ft=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Ot=/[A-Z0-9]/g,Ut=typeof document<"u";var $t=function(e){return/fil|che|rad/.test(e)};function qe(e,t,r){return t.__k==null&&(t.textContent=""),pe(e,t),typeof r=="function"&&r(),e?e.__c:null}P.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(P.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var je=m.event;m.event=function(e){return je&&(e=je(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var zt={configurable:!0,get:function(){return this.class}},Ve=m.vnode;m.vnode=function(e){if(typeof e.type=="string")(function(n){var a=n.props,o=n.type,l={},s=o.indexOf("-")==-1;for(var u in a){var d=a[u];if(!(u=="value"&&"defaultValue"in a&&d==null||Ut&&u=="children"&&o=="noscript"||u=="class"||u=="className")){if(u=="style"&&d&&d.constructor==Object){var c=void 0;for(var b in d)typeof d[b]!="number"||Gt.test(b)||(c||(c=d=ze({},d)),d[b]+="px")}else if(u=="defaultValue"&&"value"in a&&a.value==null)u="value";else if(u=="download"&&d===!0)d="";else if(u=="translate"&&d==="no")d=!1;else if(u[0]=="o"&&u[1]=="n"){var _=u.toLowerCase();_=="ondoubleclick"?u="ondblclick":_!="onchange"||o!="input"&&o!="textarea"||$t(a.type)?_=="onfocus"?u="onfocusin":_=="onblur"&&(u="onfocusout"):_=u="oninput",_=="oninput"&&l[u=_]&&(u="oninputCapture")}else s&&u!="children"&&Ft.test(u)?u=u.replace(Ot,"-$&").toLowerCase():d===null&&(d=void 0);l[u]=d}}o=="select"&&(function(i,f){var w=f.defaultValue!=null?f.defaultValue:f.multiple&&Array.isArray(f.value)?f.value:null;w!=null&&(f.value=ce(i.children).forEach(function(h){h.props.selected=f.multiple?w.indexOf(h.props.value)!=-1:w==h.props.value}))})(a,l),a.class&&!a.className?(l.class=a.class,Object.defineProperty(l,"className",zt)):a.className&&(l.class=l.className=a.className),n.props=l})(e);else if(typeof e.type=="function"&&("ref"in e.props&&"prototype"in e.type&&e.type.prototype.render&&(e.ref=e.props.ref,delete e.props.ref),e.type.defaultProps)){var t=ze({},e.props);for(var r in e.type.defaultProps)t[r]===void 0&&(t[r]=e.type.defaultProps[r]);e.props=t}e.ref&&!("ref"in e.props)&&Object.defineProperty(e.props,"ref",{value:e.ref,configurable:!0,writable:!0}),e.$$typeof=Wt,Ve&&Ve(e)};function Ye(e){return!!e.__k&&(pe(null,e),!0)}var Ke="";var Xe="";var Ze="";var Je="";var Qe="";var et=`<!DOCTYPE html>\r
<html lang="en">\r
<head><script>window.gsap=window.ScrollTrigger=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==="then"?undefined:window.gsap,apply:()=>window.gsap})<\/script>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>Issue 01 — Expanse Field</title>\r
    \r
    <!-- Frameworks & Animations -->\r
    \r
    \r
    \r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>\r
    \r
</head>\r
<body class="bg-[#f6f5f4] text-neutral-900 antialiased selection:bg-neutral-900 selection:text-white" \r
      style="font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">\r
\r
    <!-- WebGL Background Context -->\r
    <canvas id="glcanvas" class="fixed inset-0 w-full h-full -z-10 pointer-events-none"></canvas>\r
\r
    <!-- Subtle Diagonal Texture Overlay -->\r
    <div class="fixed inset-0 pointer-events-none -z-10" \r
         style="background-image: repeating-linear-gradient(45deg, rgba(0,0,0,0.015) 0, rgba(0,0,0,0.015) 1px, transparent 1px, transparent 6px);">\r
    </div>\r
\r
    <!-- Global Framed Grid System -->\r
    <div class="fixed inset-4 md:inset-6 pointer-events-none z-50 flex flex-col justify-between mix-blend-difference text-white/50"\r
         style="border: 1px solid rgba(255,255,255,0.15); border-image: linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(255,255,255,0.3), rgba(255,255,255,0.1)) 1;">\r
        \r
        <!-- Corner Brackets -->\r
        <div class="absolute -top-[1px] -left-[1px] w-5 h-5 border-t border-l border-white/60"></div>\r
        <div class="absolute -top-[1px] -right-[1px] w-5 h-5 border-t border-r border-white/60"></div>\r
        <div class="absolute -bottom-[1px] -left-[1px] w-5 h-5 border-b border-l border-white/60"></div>\r
        <div class="absolute -bottom-[1px] -right-[1px] w-5 h-5 border-b border-r border-white/60"></div>\r
\r
        <!-- Structural Guide Lines -->\r
        <div class="absolute left-[33.33%] top-0 bottom-0 w-[1px] bg-white/10 hidden md:block"></div>\r
        <div class="absolute right-[33.33%] top-0 bottom-0 w-[1px] bg-white/10 hidden md:block"></div>\r
    </div>\r
\r
    <!-- Document Content -->\r
    <main class="w-full relative z-10">\r
\r
        <!-- PAGE 01: COVER -->\r
        <section id="cover" class="relative min-h-screen p-6 md:p-12 flex flex-col pt-16 md:pt-24 pb-12">\r
            \r
            <!-- Masthead -->\r
            <header class="flex justify-between items-start mb-16 md:mb-24 relative z-20 mix-blend-difference text-white">\r
                <div class="text-xs uppercase tracking-widest font-medium">Issue Nº 01</div>\r
                <div class="text-xs uppercase tracking-widest font-medium text-right leading-tight">\r
                    Vol. 1 <br>\r
                    <span class="text-white/60">Aura Asset Library</span>\r
                </div>\r
            </header>\r
\r
            <!-- Cover Layout Grid -->\r
            <div class="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-20 h-full items-end pb-12 md:pb-0">\r
                \r
                <!-- Left: Typography -->\r
                <div class="col-span-1 md:col-span-2 flex flex-col justify-end order-2 md:order-1">\r
                    <h1 class="text-6xl md:text-[9vw] leading-[0.8] tracking-tight font-semibold mix-blend-difference text-white uppercase" \r
                        style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">\r
                        Digital<br>Artifacts\r
                    </h1>\r
                    <div class="mt-8 md:mt-12 max-w-sm mix-blend-difference text-white/70">\r
                        <p class="text-sm font-normal leading-relaxed">\r
                            Exploring the intersection of generative environments, raw computational textures, and structured grid systems to establish physical presence in the void.\r
                        </p>\r
                    </div>\r
                </div>\r
\r
                <!-- Right: Featured Asset -->\r
                <div class="col-span-1 flex items-center justify-center md:justify-end order-1 md:order-2 h-full pb-8 md:pb-0">\r
                    <div class="relative w-full max-w-sm aspect-[4/5] p-2 bg-black/5 backdrop-blur-md"\r
                         style="border: 1px solid rgba(255,255,255,0.1); border-image: linear-gradient(to bottom right, rgba(255,255,255,0.4), rgba(255,255,255,0.05)) 1;">\r
                         \r
                         \r
                         <!-- Image Container Corner Details -->\r
                         <div class="absolute top-2 left-2 w-3 h-3 border-t border-l border-white/60 mix-blend-difference"></div>\r
                         <div class="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-white/60 mix-blend-difference"></div>\r
                    </div>\r
                </div>\r
            </div>\r
\r
            <!-- Footer Barcode -->\r
            <div class="mt-auto flex justify-between items-end relative z-20 mix-blend-difference text-white">\r
                <div class="text-xs font-mono uppercase tracking-widest flex items-center gap-3">\r
                    \r
                    <span>978-1-2345-678-0</span>\r
                </div>\r
                <div class="text-[10px] md:text-xs uppercase tracking-widest flex items-center gap-2">\r
                    Scroll \r
                </div>\r
            </div>\r
        </section>\r
\r
        <!-- PAGE 02: ARTICLE SPREAD -->\r
        <section id="page-2" class="relative min-h-screen bg-[#f6f5f4] p-6 md:p-12 flex flex-col justify-center shadow-[0_-20px_50px_rgba(0,0,0,0.1)]">\r
             <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 h-full items-center">\r
                \r
                <!-- Left Figure -->\r
                <div id="figure-img" class="md:col-span-4 flex flex-col justify-between h-full py-12 md:py-24">\r
                    <div class="text-[10px] uppercase tracking-widest font-medium text-neutral-400 mb-6 border-b border-neutral-300 pb-2 inline-block max-w-fit">\r
                        [ Fig. 01 ]\r
                    </div>\r
                    <div class="relative overflow-hidden aspect-[3/4]">\r
                        \r
                    </div>\r
                    <div class="text-[10px] uppercase tracking-widest mt-6 text-neutral-500 flex justify-between">\r
                        <span>Architecture</span>\r
                        <span>001</span>\r
                    </div>\r
                </div>\r
\r
                <!-- Right Editorial Text -->\r
                <div class="md:col-span-8 md:pl-12 pt-8 md:pt-0">\r
                    <div class="text-xs uppercase tracking-widest font-medium text-neutral-400 mb-8 flex items-center gap-2">\r
                         Index Introduction\r
                    </div>\r
                    \r
                    <!-- GSAP Stagger Reveal Target -->\r
                    <div id="stagger-text" class="text-3xl md:text-5xl lg:text-[3.5vw] leading-[1.05] tracking-tight font-medium text-neutral-900">\r
                        The evolution of surface interfaces demands a departure from sterile environments. We look towards raw noise and structured grids to ground logic in physical realism.\r
                    </div>\r
\r
                    <div class="mt-12 md:mt-20 flex flex-col md:flex-row gap-8 md:gap-12 text-sm font-normal text-neutral-600 leading-relaxed border-t border-neutral-200 pt-8">\r
                        <p class="flex-1">\r
                            By manipulating fragments of light through mathematical shaders, we simulate the imperfections of analog film. The resulting grain breathes life into rigid columns, oscillating to mimic a natural rhythm within strict constraints.\r
                        </p>\r
                        <p class="flex-1">\r
                            This intersection of organic distortion and rigid geometry creates a meditative atmosphere. It is not merely a background, but a dynamic environment that continuously responds to time and structure.\r
                        </p>\r
                    </div>\r
                </div>\r
             </div>\r
        </section>\r
\r
    </main>\r
\r
    <!-- Logic & Shaders -->\r
    <script>\r
        document.addEventListener("DOMContentLoaded", () => {\r
            \r
            // -----------------------------------------------------\r
            // 1. WebGL Background Setup (Three.js)\r
            // -----------------------------------------------------\r
            const initWebGL = () => {\r
                const canvas = document.getElementById('glcanvas');\r
                const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });\r
                renderer.setSize(window.innerWidth, window.innerHeight);\r
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
\r
                const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);\r
                const scene = new THREE.Scene();\r
                const geometry = new THREE.PlaneGeometry(2, 2);\r
\r
                const uniforms = {\r
                    u_time: { value: 0.0 },\r
                    u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }\r
                };\r
\r
                const material = new THREE.ShaderMaterial({\r
                    uniforms: uniforms,\r
                    vertexShader: \`\r
                        void main() {\r
                            gl_Position = vec4(position, 1.0);\r
                        }\r
                    \`,\r
                    fragmentShader: \`\r
                        uniform vec2 u_resolution;\r
                        uniform float u_time;\r
\r
                        float random(vec2 st) {\r
                            return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);\r
                        }\r
\r
                        void main() {\r
                            vec2 st = gl_FragCoord.xy / u_resolution.xy;\r
                            float numBars = 11.0;\r
                            float barIndex = floor(st.x * numBars);\r
                            float t = barIndex / (numBars - 1.0);\r
\r
                            // Breathing pulse animation\r
                            float anim = sin(u_time * 0.5 + t * 3.0) * 0.025;\r
\r
                            // Curve for horizon line\r
                            float targetHeight = 0.15 + pow(t, 1.3) * 0.5 + anim;\r
\r
                            // Color gradient: Dark base -> Blue/Pink mid -> Cutoff\r
                            vec3 colorBase = vec3(0.04, 0.04, 0.06);\r
                            vec3 colorMid = mix(vec3(0.1, 0.3, 0.8), vec3(0.8, 0.2, 0.5), st.x);\r
                            vec3 color = mix(colorBase, colorMid, smoothstep(0.1, 0.7, st.y));\r
\r
                            // Stepped horizon cutoff matching body background\r
                            if (st.y > targetHeight) {\r
                                gl_FragColor = vec4(0.965, 0.961, 0.957, 1.0); // #f6f5f4\r
                                return;\r
                            }\r
\r
                            // High-frequency film grain\r
                            float noise = random(st * (u_time * 0.1)) * 0.15;\r
                            gl_FragColor = vec4(color + noise, 1.0);\r
                        }\r
                    \`,\r
                    transparent: true\r
                });\r
\r
                const mesh = new THREE.Mesh(geometry, material);\r
                scene.add(mesh);\r
\r
                const animate = (time) => {\r
                    uniforms.u_time.value = time * 0.001;\r
                    renderer.render(scene, camera);\r
                    requestAnimationFrame(animate);\r
                };\r
                requestAnimationFrame(animate);\r
\r
                window.addEventListener('resize', () => {\r
                    renderer.setSize(window.innerWidth, window.innerHeight);\r
                    uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);\r
                });\r
            };\r
\r
            // -----------------------------------------------------\r
            // 2. GSAP Interactions & Masked Text Reveal\r
            // -----------------------------------------------------\r
            const initGSAP = () => {\r
                gsap.registerPlugin(ScrollTrigger);\r
\r
                // Entry Animation for Cover\r
                const tl = gsap.timeline({ defaults: { ease: "expo.out" } });\r
                tl.fromTo("#cover h1", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 2, delay: 0.2 })\r
                  .fromTo("#cover p", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1.5 }, "-=1.5")\r
                  .fromTo("#cover img", { scale: 1.1, filter: "blur(10px)", opacity: 0 }, { scale: 1, filter: "blur(0px)", opacity: 0.9, duration: 2.5 }, "-=1.8");\r
\r
                // Text Splitter Utility for Masked Reveal\r
                const textElement = document.getElementById('stagger-text');\r
                const words = textElement.innerText.trim().split(' ');\r
                textElement.innerHTML = '';\r
\r
                words.forEach(word => {\r
                    const wordWrap = document.createElement('span');\r
                    // Style inline to avoid external CSS\r
                    wordWrap.style.display = 'inline-block';\r
                    wordWrap.style.overflow = 'hidden';\r
                    wordWrap.style.marginRight = '0.2em';\r
                    wordWrap.style.paddingBottom = '0.1em'; // Prevent clipping bottom of letters\r
                    wordWrap.style.verticalAlign = 'top';\r
\r
                    const innerSpan = document.createElement('span');\r
                    innerSpan.innerText = word;\r
                    innerSpan.style.display = 'inline-block';\r
                    innerSpan.classList.add('reveal-word');\r
\r
                    wordWrap.appendChild(innerSpan);\r
                    textElement.appendChild(wordWrap);\r
                });\r
\r
                // ScrollTrigger: Masked Stagger Reveal\r
                gsap.fromTo('.reveal-word', \r
                    { y: '110%', rotationZ: 4 }, \r
                    {\r
                        y: '0%',\r
                        rotationZ: 0,\r
                        duration: 1.2,\r
                        ease: "power4.out",\r
                        stagger: 0.03,\r
                        scrollTrigger: {\r
                            trigger: '#stagger-text',\r
                            start: "top 85%",\r
                            toggleActions: "play none none reverse"\r
                        }\r
                    }\r
                );\r
\r
                // Subtle Image Parallax on Page 2\r
                gsap.fromTo('#figure-img img', \r
                    { yPercent: -15, scale: 1.1 },\r
                    {\r
                        yPercent: 15,\r
                        scale: 1,\r
                        ease: "none",\r
                        scrollTrigger: {\r
                            trigger: '#page-2',\r
                            start: "top bottom",\r
                            end: "bottom top",\r
                            scrub: true\r
                        }\r
                    }\r
                );\r
            };\r
\r
            // Initialize\r
            initWebGL();\r
            initGSAP();\r
        });\r
    <\/script>\r
</body>\r
</html>`;var tt="";var rt="";var nt="";var ot="";var at="";var it="";var st="";var lt="";var ct="";var ut="";var dt="";var ft="";var pt="";var _t="";var mt="";var j="";var ht="";var gt="";var vt="";var bt="";var xt="";var yt="";var br=Symbol.for("pv"),xr=0;function ge(e,t,r,n,a,o){t||(t={});var l,s,u=t;if("ref"in u&&typeof e!="function")for(s in u={},t)s=="ref"?l=t[s]:u[s]=t[s];var d={type:e,props:u,key:r,ref:l,__k:null,__:null,__b:0,__e:null,__c:null,constructor:br,__v:--xr,__i:-1,__u:0};return(a||o)&&(d.__source=a,d.__self=o),m.vnode&&m.vnode(d),d}var yr=`<svg viewBox="0 0 512 512" aria-hidden="true">
  <defs>
    <mask id="threeui-intro-cut" maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512">
      <rect width="512" height="512" fill="#000"/>
      <circle cx="256" cy="256" r="208" fill="#fff"/>
      <g fill="none" stroke="#000" stroke-linecap="round" stroke-width="28">
        <path d="M36 178C112 252 184 264 260 196C336 128 404 114 482 180"/>
        <path d="M36 292C112 366 184 378 260 310C336 242 404 228 482 294"/>
      </g>
    </mask>
  </defs>
  <rect width="512" height="512" fill="#f5f5f7" mask="url(#threeui-intro-cut)"/>
</svg>`,kr=`<svg width="1600" height="300" viewBox="0 0 1600 300" fill="none" xmlns="http://www.w3.org/2000/svg">
  <text x="800" y="235" text-anchor="middle" fill="#F4F4F0" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="240" font-weight="900" letter-spacing="-8">SHADERS</text>
</svg>`,F={mode:"dark",hue:0,saturation:1,brightness:1},wr={"rising-diagonal":{title:"Twelve Works in Slow Orbit",headline:["TWELVE WORKS","IN SLOW ORBIT"],headlineWidths:[1846,2e3],axis:25.5,phase:93,direction:1,field:"matte",palette:["#e9e5dd","#20232a","#c25a43","#2f5b4e","#d6cfc2","#3a4763","#dda45c","#14161a","#a7b3a4","#f3f1ec","#5a6670","#8c4b3f"],ink:{dark:["#8d949c","#ffffff","#20232a"],light:["#6b7280","#111827","#e9e5dd"]},type:{font:"sans",weight:"400",headlineSize:1.15,tracking:.1},motion:{spring:!0,ease:.42}},"falling-diagonal":{title:"Signal Lost, Image Holding",headline:["SIGNAL LOST","IMAGE HOLDING"],headlineWidths:[1622,1917],axis:-25.5,phase:87,direction:-1,field:"glitch",palette:["#0b0b12","#ff2f6d","#00e6ff","#13f28a","#f2f2f8","#7a1bff","#101018","#ff7a1a","#141a2e","#e01f52","#1a1a26","#0ac2d8"],ink:{dark:["#ff2f6d","#f2f2f8","#0b0b12"],light:["#c81049","#111827","#f2f2f8"]},type:{font:"sans",weight:"700",headlineSize:1.2,tracking:0},motion:{spring:!1,ease:.12}},"horizontal-sweep":{title:"Prints from the Flat Files",headline:["PRINTS FROM","THE FLAT FILES"],headlineWidths:[1506,1917],axis:0,phase:90,direction:1,field:"riso",palette:["#e0b64a","#b1512a","#6d7638","#ecdfc2","#2f6b66","#8a3a2b","#d69b3e","#3c4630","#c06e3a","#e6d3a8","#546d76","#7a4726"],ink:{dark:["#e0b64a","#f4e9d2","#6d2a16"],light:["#8a3a2b","#2b2018","#e0b64a"]},type:{font:"oldstyle",weight:"700",headlineSize:1.2,tracking:.03},motion:{spring:!1,ease:.9}},"vertical-loop":{title:"One Wall, Twelve Plates",headline:["ONE WALL","TWELVE PLATES"],headlineWidths:[1132,1840],axis:90,phase:0,direction:-1,field:"halftone",palette:["#12110f","#f2efe8","#1c1b18","#e4e0d7","#2b2a26","#d6d1c6","#0a0a09","#faf8f3","#1f1e1a","#eae6dd","#161513","#c0402c"],ink:{dark:["#c0402c","#f2efe8","#12110f"],light:["#c0402c","#12110f","#e4e0d7"]},type:{font:"didone",weight:"400",headlineSize:1.25,tracking:.06},motion:{spring:!1,ease:.55}}},Sr={serif:'"Times New Roman",Times,"Liberation Serif","Nimbus Roman",serif',didone:'Didot,"Bodoni 72","Bodoni MT","Playfair Display",Georgia,serif',oldstyle:'"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif',sans:'"Helvetica Neue",Helvetica,"Inter",Arial,system-ui,sans-serif'};var Er={...F,variant:"rising-diagonal"};function Tr(e,t){let r=t==="light"?"#f4f7fb":"#111318",n=t==="light"?["#60a5fa","#3b82f6","#2563eb"]:["#2563eb","#1d4ed8","#1e40af"];return e.replace("<title>Uploading — glowing border microinteraction</title>","<title>Thinking — glowing border microinteraction</title>").replace("<style>",`<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300&display=swap" rel="stylesheet">
<style>`).replaceAll("#1d1d1d",r).replace("var word = 'Uploading'","var word = 'Thinking'").replace(`var FONT = '300 100px -apple-system, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Inter, system-ui, "Segoe UI", Roboto, sans-serif';`,`var FONT = '300 100px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';`).replace(`      if(glyphs[i].ch === 'g') doubleStoreyG(c);
      else{`,"      {").replace("grd.addColorStop(0, '#2e3242');",`grd.addColorStop(0, '${n[0]}');`).replace("grd.addColorStop(0.55, '#2b2f3c');",`grd.addColorStop(0.55, '${n[1]}');`).replace("grd.addColorStop(1, '#272c36');",`grd.addColorStop(1, '${n[2]}');`).replaceAll("rgb(83,92,135)","rgb(219,234,254)").replaceAll("rgb(97,106,150)","rgb(239,246,255)").replace("rgb(133,141,189)","rgb(255,255,255)").replace("  var CX = 1024 - 22, CY = 1024 + 11.5;   /* button centre in the source recording */",`  var SCL = 0.49;                          /* hero button -> normal button */
  var CX = (1024 - 22)/SCL, CY = (1024 + 11.5)/SCL;`).replace("    k = S*dpr/REF;","    k = S*dpr/REF*SCL;").replace("  var PW = 976, PH = 345, PR = 100;","  var PW = 1010, PH = 345, PR = 100;").replace("  var TXT_W = 778, TXT_CAP = 120, TXT_BASE = 1093;",`  var TXT_W = 450, TXT_CAP = 79, TXT_BASE = CY + 38;
  var BR_R = 13, BR_SP = 40, BR_GAP = 78;   /* braille dot radius, cell pitch, gap to label */
  var BR_W = BR_SP + 2*BR_R, BR_SHIFT = (BR_W + BR_GAP)/2;
  /* the terminal 'dots' spinner, as raised-dot masks: bit 0..2 = left column top->bottom, 3..5 = right */
  var BRAILLE = [0x0B,0x19,0x39,0x38,0x3C,0x34,0x26,0x27,0x07,0x0F];
  var BR_STEPS = 30;                        /* three full spinner cycles per lap, so the loop still joins */`).replace("  var glyphs = [], fontPx = 169, tracking = 0, textX = 0;","  var glyphs = [], fontPx = 169, tracking = 0, textX = 0, brailleX = 0;").replace("    textX = (CX + 4)*k - TXT_W*k/2 + lead;",`    textX = (CX + 4)*k - TXT_W*k/2 + lead + BR_SHIFT*k;
    brailleX = (CX + 4)*k - (BR_W + BR_GAP + TXT_W)*k/2 + BR_R*k;`).replace("  function label(c, ph){",`  /* the spinner is drawn as dots rather than braille glyphs, so it never depends
     on a system face carrying the U+28xx block */
  function braille(c, ph){
    var mask = BRAILLE[Math.floor(ph*BR_STEPS) % BRAILLE.length];
    var cy = (CY - 1.5)*k, r = BR_R*k, sp = BR_SP*k;
    for(var b=0;b<6;b++){
      var on = (mask >> b) & 1;
      c.beginPath();
      c.arc(brailleX + (b < 3 ? 0 : sp), cy + ((b % 3) - 1)*sp, on ? r : r*0.7, 0, Math.PI*2);
      c.fillStyle = on ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.16)';
      c.fill();
    }
  }

  function label(c, ph){`).replace(`    plate(ctx);
    label(ctx, ph);`,`    plate(ctx);
    braille(ctx, ph);
    label(ctx, ph);`)}function Ar(e,t){return t!=="dark"?e:e.replace("from-black/10 via-black/20 to-black/10","from-white/[0.16] via-white/[0.07] to-white/[0.16]").replace("text-black/60","text-white/70").replace("text-slate-600","text-slate-200").replace('stroke="#666"','stroke="#e5e7eb"').replace("hover:bg-slate-50","hover:bg-white/10")}function Rr(e,t){return t!=="light"?e:e.replaceAll("#fffa","#111a").replaceAll("#fffd","#111d").replaceAll("#fff4","#1114").replaceAll("#fff3","#1113").replaceAll("#fff2","#1112")}var Cr=/function buildLabels\(\)\{[\s\S]*?\n\}\n\nfunction resize/,Br=/function buildHead\(\)\{[\s\S]*?\n\}\n\nfunction buildLabels/,Ir=/function lin\(x,x0,y0,x1,y1,stops\)\{[\s\S]*?\n\];\n\nfunction roundRectPath/,Pr=/    \/\* film grain \*\/\n[\s\S]*?\n    x\.restore\(\);\n    front\.push\(c\);/,Lr=/var t0 = performance\.now\(\), tNow = 0, playing = true;[\s\S]*?window\.__play = function\(\)\{ t0 = performance\.now\(\) - tNow\*1000; playing = true; \};/,Hr=`function buildHead(){
  headLayer = mkc(Math.max(1,W), Math.max(1,H));
  var x = headLayer.getContext('2d');
  if (x.letterSpacing !== undefined) x.letterSpacing = (HEAD_TRACK*HEAD_CAP*HEAD_SIZE*K).toFixed(2)+'px';
  if (HEAD_STYLE === 'riso'){
    var off = 0.055*HEAD_CAP*HEAD_SIZE*K;
    headPass(x, off, off, HEAD_SHADOW);
  }
  headPass(x, 0, 0, null);
  if (HEAD_STYLE === 'glitch') headGlitch(x);
}

/* one setting of the two headline lines, optionally displaced and forced to
   a single colour, so a style can stack passes into its treatment */
function headPass(x, dx, dy, tint){
  for (var i=0;i<HEAD.length;i++){
    var h = HEAD[i];
    fitText(x, h.s, SANS, HEAD_WEIGHT, HEAD_CAP*HEAD_SIZE*K, d2sx(1481) + dx,
            d2sy(HEAD_MID + (h.top - HEAD_MID)*HEAD_SIZE) + dy, h.w*HEAD_SIZE*K, tint || h.fill);
  }
}

/* the headline as a picture that lost its signal: a few rows slip sideways
   and two colour channels sit out of register behind the letterforms */
function headGlitch(x){
  var w = headLayer.width, h = headLayer.height, i;
  var snap = mkc(w,h);
  snap.getContext('2d').drawImage(headLayer,0,0);
  var r = rng(0x2E51);
  var top = d2sy(HEAD_MID) - HEAD_CAP*HEAD_SIZE*K*2.1, span = HEAD_CAP*HEAD_SIZE*K*4.2;
  for (i=0;i<7;i++){
    var sy = Math.round(top + r()*span);
    var sh = Math.round((0.03 + r()*0.11)*HEAD_CAP*HEAD_SIZE*K);
    var dx = Math.round((r()-0.5)*0.08*w);
    x.clearRect(0,sy,w,sh);
    x.drawImage(snap, 0,sy,w,sh, dx,sy,w,sh);
  }
  var ghost = function(color){
    var g = mkc(w,h), gx = g.getContext('2d');
    gx.drawImage(snap,0,0);
    gx.globalCompositeOperation = 'source-in';
    gx.fillStyle = color; gx.fillRect(0,0,w,h);
    return g;
  };
  var off = 0.05*HEAD_CAP*HEAD_SIZE*K;
  x.save();
  /* the ghosts go under the letterforms, so the headline stays readable */
  x.globalCompositeOperation = 'destination-over';
  x.globalAlpha = 0.9;
  x.drawImage(ghost(HEAD_GHOST[0]), -off, 0);
  x.drawImage(ghost(HEAD_GHOST[1]), off, 0);
  x.restore();
}

function buildLabels`,Dr=`function fill(x,style){ x.fillStyle = style; x.fillRect(0,0,TS,TS); }

function rgbOf(hex){
  var v = parseInt(hex.slice(1),16);
  return [(v>>16)&255,(v>>8)&255,v&255];
}
function mixRGB(a,b,t){
  return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t];
}
function cssRGB(c){
  return 'rgb('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+')';
}
function luma(c){ return (c[0]*0.299 + c[1]*0.587 + c[2]*0.114)/255; }

/* value noise on a 64x64 lattice, smoothstep-interpolated and wrapped */
function noiseField(seed){
  var g = new Float32Array(4096), r = rng(seed), i;
  for (i=0;i<4096;i++) g[i] = r();
  return function(x,y){
    var x0 = Math.floor(x), y0 = Math.floor(y);
    var fx = x - x0, fy = y - y0;
    fx = fx*fx*(3-2*fx); fy = fy*fy*(3-2*fy);
    var ra = (y0 & 63)*64, rb = ((y0+1) & 63)*64, ca = x0 & 63, cb = (x0+1) & 63;
    var a = g[ra+ca], b = g[ra+cb], c = g[rb+ca], d = g[rb+cb];
    return a + (b-a)*fx + (c-a)*fy + (a-b-c+d)*fx*fy;
  };
}
function fbm(n,x,y,oct){
  var v = 0, amp = 0.5, f = 1, tot = 0, i;
  for (i=0;i<oct;i++){ v += amp*n(x*f,y*f); tot += amp; amp *= 0.5; f *= 2; }
  return v/tot;
}
function grain(x, alpha){
  x.save();
  x.globalCompositeOperation = 'overlay';
  x.globalAlpha = alpha;
  x.fillStyle = x.createPattern(grainTile,'repeat');
  x.fillRect(0,0,TS,TS);
  x.restore();
}

/* paint a low-resolution field, then blow it up over the whole tile: smooth
   for a matte plate, nearest wherever the noise has to keep its edges */
function fieldBuffer(N, shade){
  var buf = mkc(N,N), bx = buf.getContext('2d'), d = bx.createImageData(N,N), px, py, o, c;
  for (py=0;py<N;py++){
    for (px=0;px<N;px++){
      c = shade((px+0.5)/N, (py+0.5)/N, px, py);
      o = (py*N+px)*4;
      d.data[o] = c[0]|0; d.data[o+1] = c[1]|0; d.data[o+2] = c[2]|0;
      d.data[o+3] = c.length > 3 ? c[3]|0 : 255;
    }
  }
  bx.putImageData(d,0,0);
  return buf;
}
function blowUp(x, buf, smooth, alpha){
  x.save();
  x.imageSmoothingEnabled = smooth;
  if (alpha !== undefined) x.globalAlpha = alpha;
  x.drawImage(buf, 0, 0, TS, TS);
  x.restore();
}

/* matte — a museum plate: flat colour, one slow rise of noise across it,
   and grain fine enough to read as the surface rather than as an effect */
function paintMatte(x, base, i){
  var n = noiseField(0x2C41 + i*9176);
  var hi = mixRGB(base,[255,255,255],0.13), lo = mixRGB(base,[0,0,0],0.15);
  blowUp(x, fieldBuffer(160, function(u,v){
    var s = 0.5 + (fbm(n, u*6.5, v*6.5, 5) - 0.5)*1.9 + (v - 0.5)*0.07;
    s = s < 0 ? 0 : s > 1 ? 1 : s;
    return s < 0.5 ? mixRGB(lo, base, s*2) : mixRGB(base, hi, (s-0.5)*2);
  }), true);
  grain(x, 0.1);
}

/* glitch — a plate that lost the signal: flat blocks torn out of the
   neighbouring colours, rows slipped sideways, two channels off register */
function paintGlitch(x, base, i){
  var r = rng(0x51B7 + i*30011), k;
  fill(x, cssRGB(base));
  for (k=0;k<4;k++){
    x.fillStyle = cssRGB(rgbOf(PLATES[(i + 1 + ((r()*5)|0)) % PLATES.length]));
    x.fillRect(Math.round((r()-0.2)*TS), Math.round(r()*TS),
               Math.round((0.2 + r()*0.55)*TS), Math.round((0.04 + r()*0.2)*TS));
  }
  blowUp(x, fieldBuffer(64, function(){
    var w = r() < 0.5 ? 250 : 6;
    return [w,w,w, r() < 0.2 ? 200 : 0];
  }), false, 0.5);
  /* rows slip sideways, each one wrapped so no edge is ever left empty */
  var snap = mkc(TS,TS);
  snap.getContext('2d').drawImage(x.canvas,0,0);
  for (k=0;k<11;k++){
    var y0 = Math.round(r()*TS), h = Math.round((0.01 + r()*0.06)*TS);
    var dx = Math.round((r()-0.5)*0.36*TS);
    x.clearRect(0,y0,TS,h);
    x.drawImage(snap, 0,y0,TS,h, dx,y0,TS,h);
    x.drawImage(snap, 0,y0,TS,h, dx + (dx < 0 ? TS : -TS),y0,TS,h);
  }
  var channel = function(color){
    var g = mkc(TS,TS), gx = g.getContext('2d');
    gx.drawImage(x.canvas,0,0);
    gx.globalCompositeOperation = 'multiply';
    gx.fillStyle = color; gx.fillRect(0,0,TS,TS);
    return g;
  };
  var red = channel('#ff3050'), cyan = channel('#30e0ff');
  x.save();
  x.globalCompositeOperation = 'lighter';
  x.globalAlpha = 0.3;
  x.drawImage(red, -0.022*TS, 0);
  x.drawImage(cyan, 0.022*TS, 0);
  x.restore();
  x.save();
  x.fillStyle = 'rgba(0,0,0,0.22)';
  for (k=0;k<TS;k+=4) x.fillRect(0,k,TS,1);
  x.restore();
  grain(x, 0.24);
}

/* riso — the printed plate: a lit corner and a noise field quantised to
   three tones through an ordered dither, then scanlines and heavy grain */
var BAYER = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function paintRiso(x, base, i){
  var n = noiseField(0x77A3 + i*15731), k;
  var lo = mixRGB(base,[24,14,6],0.66), hi = mixRGB(base,[255,238,196],0.5);
  var cx = 0.22 + (i % 3)*0.28, cy = 0.2 + ((i/3)|0)*0.2;
  blowUp(x, fieldBuffer(100, function(u,v,px,py){
    var d = Math.sqrt((u-cx)*(u-cx) + (v-cy)*(v-cy));
    var s = (1 - d*1.25)*0.72 + fbm(n, u*3.2, v*3.2, 3)*0.52 - 0.1;
    var band = Math.floor(s*2.4 + (BAYER[(py & 3)*4 + (px & 3)] + 0.5)/16);
    return band <= 0 ? lo : band === 1 ? base : hi;
  }), false);
  x.save();
  x.fillStyle = 'rgba(28,14,4,0.18)';
  for (k=0;k<TS;k+=6) x.fillRect(0,k,TS,2);
  x.restore();
  grain(x, 0.22);
}

/* halftone — one ink on one stock, shaded only by the size of the dots on
   a screen rotated a few degrees further for every tile */
function paintHalftone(x, base, i){
  var n = noiseField(0x3F19 + i*21467), gx, gy;
  fill(x, cssRGB(base));
  var dot = luma(base) > 0.5 ? mixRGB(base,[0,0,0],0.88) : mixRGB(base,[255,255,255],0.9);
  var pitch = TS/30, a = (17 + (i % 4)*9)*Math.PI/180;
  var ca = Math.cos(a), sa = Math.sin(a), span = Math.ceil(TS/pitch);
  x.save();
  x.fillStyle = cssRGB(dot);
  x.translate(TS/2, TS/2);
  x.rotate(a);
  for (gy=-span;gy<=span;gy++){
    for (gx=-span;gx<=span;gx++){
      var wx = gx*pitch, wy = gy*pitch;
      var u = (wx*ca - wy*sa)/TS + 0.5, v = (wx*sa + wy*ca)/TS + 0.5;
      if (u < -0.1 || u > 1.1 || v < -0.1 || v > 1.1) continue;
      var s = fbm(n, u*2.7, v*2.7, 4)*0.95 + (0.55 - v)*0.5;
      var rad = pitch*0.66*(s < 0 ? 0 : s > 1 ? 1 : s);
      if (rad < 0.4) continue;
      x.beginPath(); x.arc(wx, wy, rad, 0, Math.PI*2); x.fill();
    }
  }
  x.restore();
  grain(x, 0.12);
}

var PAINTERS = { matte: paintMatte, glitch: paintGlitch, riso: paintRiso, halftone: paintHalftone };
var ART = (function(){
  var painter = PAINTERS[FIELD] || paintMatte, list = [], i;
  for (i=0;i<PLATES.length;i++){
    list.push((function(index){
      return function(x){ painter(x, rgbOf(PLATES[index]), index); };
    })(i));
  }
  return list;
})();

function roundRectPath`,Nr=`var tNow = 0, playing = true, hovering = false, rate = 0, vel = 0, settled = false, last = performance.now();

function setHover(state){
  if (hovering === state) return;
  hovering = state; settled = false;
  /* the host cannot see the pointer arrive over this frame, so tell it — it is
     the one that will see the pointer leave again */
  if (state && window.parent !== window){
    try { window.parent.postMessage({ threeuiPointerOver: true }, '*'); } catch (error) {}
  }
}
var root = document.documentElement;
root.addEventListener('pointerenter', function(){ setHover(true); });
root.addEventListener('pointermove',  function(){ setHover(true); });
root.addEventListener('pointerdown',  function(){ setHover(true); });
root.addEventListener('pointerleave', function(){ setHover(false); });
root.addEventListener('pointercancel',function(){ setHover(false); });
window.addEventListener('blur', function(){ setHover(false); });

function frame(now){
  var dt = Math.min(0.05, Math.max(0, (now - last)/1000));
  last = now;
  if (playing){
    if (SPRING){
      vel += (((hovering ? 1 : 0) - rate)*SPRING_K - vel*SPRING_D)*dt;
      rate += vel*dt;
    } else {
      rate += ((hovering ? 1 : 0) - rate) * (1 - Math.exp(-dt/EASE));
    }
    if (Math.abs(rate) > 0.0004 || Math.abs(vel) > 0.0004){
      tNow = ((tNow + dt*rate) % DUR + DUR) % DUR;
      render(tNow); settled = false;
    } else if (!settled){
      rate = 0; vel = 0; render(tNow); settled = true;
    }
  }
  requestAnimationFrame(frame);
}

/* font family, weight, and headline size arrive live so a control tick never
   rebuilds the document and repaints the twelve tile textures */
window.addEventListener('message', function(event){
  var runtime = event.data && event.data.threeuiRuntime;
  if (!runtime) return;
  if (typeof runtime.font === 'string') SANS = runtime.font;
  if (typeof runtime.weight === 'string') HEAD_WEIGHT = runtime.weight;
  if (typeof runtime.headlineSize === 'number' && runtime.headlineSize > 0){
    HEAD_SIZE = Math.max(0.6, Math.min(1.8, runtime.headlineSize));
  }
  if (typeof runtime.hover === 'number') setHover(runtime.hover > 0);
  buildHead(); settled = false; render(tNow);
});

window.addEventListener('resize', function(){ resize(); settled = false; render(tNow); });
resize();
render(tNow);
requestAnimationFrame(frame);

window.__DUR = DUR;
window.__seek = function(t){
  tNow = ((t % DUR) + DUR) % DUR;
  playing = false;
  render(tNow);
};
window.__play = function(){ last = performance.now(); playing = true; settled = false; };`;function Mr(e,t,r){let n=t==="light"?"#f4f7fb":"#000000",a=t==="light"?r.ink.light:r.ink.dark,o=Sr[r.type.font];return e.replace("<title>New Grainient Collection Added — motion</title>",`<title>${r.title} — motion</title>`).replace("html,body{margin:0;height:100%;background:#000;overflow:hidden}",`html,body{margin:0;height:100%;background:${n};overflow:hidden}`).replace("axis: 25.5,",`axis: ${r.axis},`).replace("phase: 93",`phase: ${r.phase}`).replace("  tile: 346,            /* tile side in ring units (R = a)               */",`  tile: 346,            /* tile width in ring units (R = a)              */
  aspect: 0.75,         /* tile height / width — a 4:3 landscape crop    */`).replace("  roundRectPath(ctx, TS, TS, TS*RING.radius);","  roundRectPath(ctx, TS, TS*RING.aspect, TS*RING.aspect*RING.radius);").replace(`var CAP = 142;          /* headline cap height */
var SMALL = 22;         /* small-label cap height */`,`var HEAD_CAP = 142;     /* authored headline cap height */
var HEAD_MID = 1093;    /* authored vertical centre of the two-line block */
var HEAD_SIZE = ${r.type.headlineSize};   /* headline size multiplier */
var HEAD_WEIGHT = '${r.type.weight}'; /* headline weight */
var HEAD_TRACK = ${r.type.tracking};   /* headline tracking, in cap heights */
var HEAD_STYLE = '${r.field}';
var HEAD_SHADOW = '${a[2]}';  /* riso: the plate under the ink */
var HEAD_GHOST = ['#ff2f6d','#00e6ff'];  /* glitch: the two channel ghosts */
var PLATES = ${JSON.stringify(r.palette)};
var FIELD = '${r.field}';       /* which painter shades the plates */
var EASE = ${r.motion.ease};        /* seconds for the orbit to reach hover speed */
var SPRING = ${r.motion.spring?1:0}, SPRING_K = 26, SPRING_D = 5.7;`).replace(`var SANS = '"Helvetica Neue",Helvetica,"Inter",Arial,system-ui,sans-serif';`,`var SANS = '${o}';`).replace("{ s:'NEW GRAINIENT',    top:930,  w:1370, fill:'#d0d0d0' }",`{ s:'${r.headline[0]}', top:930,  w:${r.headlineWidths[0]}, fill:'${a[0]}' }`).replace("{ s:'COLLECTION ADDED', top:1114, w:1775, fill:'#ffffff' }",`{ s:'${r.headline[1]}', top:1114, w:${r.headlineWidths[1]}, fill:'${a[1]}' }`).replace(' * Tile artwork — eleven grainy gradient "wallpapers"'," * Tile artwork — twelve flat plates under a procedural noise field").replace(Ir,Dr).replace(Pr,`    /* each field painter lays its own grain, at the weight its style wants */
    front.push(c);`).replace("y.fillStyle = 'rgba(6,8,18,0.75)';","y.fillStyle = 'rgba(10,12,24,0.45)';").replace(Br,Hr).replace(Cr,`function buildLabels(){
  /* the launch poster's corner marks and flanking notes are dropped; the
     layer stays so the compositing order below is untouched */
  labelLayer = mkc(1,1);
}

function resize`).replace("var spin = (t/DUR)*Math.PI*2;",`var spin = (t/DUR)*Math.PI*2*${r.direction};`).replace(`ctx.fillStyle = '#000';
  ctx.fillRect(0,0,W,H);`,`ctx.fillStyle = '${n}';
  ctx.fillRect(0,0,W,H);`).replace(Lr,Nr)}function Gr(e,t){let r=t==="light"?"[[8, 10, 15], [40, 48, 62], [85, 96, 116]]":"[[255, 255, 255], [226, 232, 240], [191, 205, 225]]";return e.replace("<title>Epilude — Footer</title>","<title>Shaders Particle Wordmark</title>").replace("aspect-ratio: 8.541554959785524;","aspect-ratio: 5.333333333333333;").replace(/var WORDMARK =[\s\S]*?"<\/svg>";/,`var WORDMARK = ${JSON.stringify(kr)};`).replace("var PALETTE = [[255, 255, 255], [226, 232, 240], [191, 205, 225]];",`var PALETTE = ${r};`).replace("a: 0.04 + 0.95 * band * Math.pow(flake, 1.8)","a: 0.14 + 0.86 * band * Math.pow(flake, 1.8)")}function Wr(e,t){let r=t==="light"?"#f4f7fb":"#000",n=t==="light"?"#172033":"#E8EEE9",a=t==="light"?"#536076":"#c9d4cc",o=t==="light"?"#315efb":"#7080ff";return e.replace("<title>Supreme Radio — Graphic Identity</title>","<title>ThreeUI — Audio Wordmark</title>").replaceAll("supreme radio","ThreeUI").replaceAll("#EA3927",o).replaceAll("#E8EEE9",n).replaceAll("#E3EDE5",n).replaceAll("#c9d4cc",a).replaceAll("#000",r).replace("var DUR = 20;","var DUR = 4.7;")}var v={expanse:{title:"Expanse Field shader background",source:et,background:"#07080b",targets:[{selector:"#glcanvas",role:"background"}]},starfield:{title:"Imaginie star portal",source:ut,background:"#0d0a12",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#0d0a12",invertBackground:!0},targets:[{selector:"#ambient-starfield",role:"background"},{selector:"#portal-stars",role:"background"},{selector:".holo-btn",role:"button"}]},performanceGaugesTachometer:{title:"Tachometer diagnostic gauge",source:j,background:"#000000",targets:[{selector:"#gauge-tachometer",role:"visual",fit:"contain-square"}]},performanceGaugesSpeedometer:{title:"Speedometer diagnostic gauge",source:j,background:"#000000",targets:[{selector:"#gauge-speedometer",role:"visual",fit:"contain-square"}]},performanceGaugesBoost:{title:"Turbo boost diagnostic gauge",source:j,background:"#000000",targets:[{selector:"#gauge-boost",role:"visual",fit:"contain-square"}]},performanceGaugesPower:{title:"EV power diagnostic gauge",source:j,background:"#000000",targets:[{selector:"#gauge-power",role:"visual",fit:"contain-square"}]},logicCore:{title:"Logic Core isometric field",source:ht,background:"#050505",targets:[{selector:"#three-canvas-container",role:"background"}]},ignition:{title:"Ignition Button shader button",source:lt,background:"#f0ede7",theme:{nativeMode:"light",lightBackground:"#f0ede7",darkBackground:"#121316",invertBackground:!0},targets:[{selector:"#bg-gl",role:"background"},{selector:"#btn",role:"button"}]},induction:{title:"Induction Button kinetic button",source:vt,background:"#050505",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#050505",invertBackground:!0},targets:[{selector:"#bg-canvas",role:"background"},{selector:"#btn",role:"button"}]},aetherisLabs:{title:"Aetheris Labs plasma button",source:Ke,background:"#020614",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#020614",invertBackground:!0},targets:[{selector:"#bg-gl",role:"background"},{selector:"#btn",role:"button"}]},tactile:{title:"Nexus tactile fluidics button",source:dt,background:"#03090d",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#03090d",invertBackground:!0},targets:[{selector:"#bg-canvas",role:"background"},{selector:"#btn",role:"button"}]},thinking:{title:"Thinking Button canvas animation",source:mt,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},transformSource:Tr,targets:[{selector:"#stage",role:"button"}]},slidingTextCta:{title:"Sliding Text CTA button",source:pt,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},floatingDotsCta:{title:"Floating Dots CTA button",source:tt,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},launchButton:{title:"Gradient Launch button",source:ct,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},dotBorderButton:{title:"Dot Border button",source:Ze,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},transformSource:Rr,targets:[{selector:".component-wrapper .btn-wrapper",role:"button",preserveTransform:!0}]},gradientCta:{title:"Gradient CTA button",source:it,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},spinningBorderButton:{title:"Spinning Border button",source:_t,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},glassmorphismCta:{title:"Glassmorphism CTA button",source:ot,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper a",role:"button",preserveTransform:!0}]},generateButton:{title:"Generate button",source:nt,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper .btn-wrapper",role:"button",preserveTransform:!0}]},gradientPillButton:{title:"Gradient Pill button",source:st,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},transformSource:Ar,targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},gradientBeamCta:{title:"Gradient Beam CTA button",source:at,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},threeUIIntro:{title:"ThreeUI chromatic wordmark intro",source:Je,background:"#000000",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#000000",invertBackground:!0},targets:[{selector:"#stage",role:"background"}],hiddenTargets:[".sr"],introWordmark:{sceneSelector:"#comp .scene:first-child",text:"ThreeUI",fontSize:130,endTime:1.7,holdTime:1.1,logoSvg:yr}},particleWordmark:{title:"Shaders particle wordmark",source:Qe,background:"#0c0c0d",theme:{lightBackground:"#f4f7fb",darkBackground:"#0c0c0d"},transformSource:Gr,targets:[{selector:"#storm",role:"visual",fit:"wide-wordmark"}]},audioWordmark:{title:"ThreeUI audio wordmark",source:Xe,background:"#000000",theme:{lightBackground:"#f4f7fb",darkBackground:"#000000"},transformSource:Wr,targets:[{selector:"#stage",role:"visual",fit:"portrait-stage",preserveTransform:!0}]},galleryHeading:{title:"Gallery Heading canvas animation",source:rt,background:"#000000",theme:{lightBackground:"#f4f7fb",darkBackground:"#000000"},transformSource:(e,t)=>Mr(e,t,wr[Er.variant]),targets:[{selector:"#stage",role:"background"}]},dimensional:{title:"Vanguard dimensional architecture",source:bt,background:"#050608",targets:[{selector:"#webgl-canvas",role:"background"}]},cloud:{title:"Strata cloud migration field",source:gt,background:"#071010",targets:[{selector:"#c",role:"background"}]},vertex9:{title:"Vertex 9 global data field",source:xt,background:"#050505",targets:[{selector:"#webgl-canvas",role:"background"}]},topology:{title:"Nexus topology field",source:ft,background:"#070707",targets:[{selector:"#animationCanvas",role:"background"}]},voidField:{title:"Void Field shader background",source:yt,background:"#030305",targets:[{selector:"#webgl-canvas",role:"background"}]}};function ve(e,t,r){return Math.min(r,Math.max(t,e))}function kt(e,t){return e.theme?.[`${t}Background`]??e.background}function Fr(e,t){let r=kt(e,t),n=e.theme?.invertBackground===!0&&e.theme.nativeMode!==t,a=e.transformSource?.(e.source,t)??e.source,o=JSON.stringify(e.targets).replace(/</g,"\\u003c"),l=JSON.stringify(e.hiddenTargets??[]).replace(/</g,"\\u003c"),s=JSON.stringify(e.introWordmark??null).replace(/</g,"\\u003c"),u=JSON.stringify(t),d=n?"filter: invert(1) hue-rotate(180deg) saturate(.92) brightness(1.02) !important;":"",c=e.introWordmark?`${e.introWordmark.sceneSelector} .tx { font-size: ${e.introWordmark.fontSize}px !important; }`:"",b=`<style data-threeui-focus>
html, body { width: 100% !important; height: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: ${r} !important; color-scheme: ${t} !important; }
body { position: relative !important; display: flex !important; align-items: center !important; justify-content: center !important; }
body > * { visibility: hidden !important; }
body[data-threeui-ready] > [data-threeui-role] { visibility: visible !important; }
[data-threeui-residual] { display: none !important; }
[data-threeui-hidden] { display: none !important; }
[data-threeui-role="background"] { position: fixed !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; z-index: 0 !important; opacity: 1 !important; pointer-events: none !important; ${d} }
[data-threeui-role="background"][data-threeui-fit="contain-square"] { position: absolute !important; top: 50% !important; right: auto !important; bottom: auto !important; left: 50% !important; width: min(100vw, 100vh) !important; height: min(100vw, 100vh) !important; aspect-ratio: 1 / 1 !important; transform: translate(-50%, -50%) !important; }
[data-threeui-role="button"] { position: relative !important; z-index: 2 !important; opacity: 1 !important; flex: none !important; }
[data-threeui-role="button"]:not([data-threeui-preserve-transform]) { transform: none !important; }
[data-threeui-role="visual"] { position: relative !important; z-index: 1 !important; width: min(100%, 1040px) !important; max-width: 1040px !important; max-height: 100% !important; margin: auto !important; padding: 24px !important; overflow: auto !important; opacity: 1 !important; filter: none !important; }
[data-threeui-role="visual"]:not([data-threeui-preserve-transform]) { transform: none !important; }
[data-threeui-role="visual"][data-threeui-fit="contain-square"] { flex: none !important; width: min(calc(100vw - 32px), calc(100vh - 32px)) !important; max-width: none !important; height: min(calc(100vw - 32px), calc(100vh - 32px)) !important; max-height: none !important; aspect-ratio: 1 / 1 !important; padding: 0 !important; overflow: hidden !important; }
[data-threeui-role="visual"][data-threeui-fit="wide-wordmark"] { width: min(calc(100vw - 48px), 1180px) !important; max-width: calc(100vw - 48px) !important; height: auto !important; max-height: none !important; aspect-ratio: 16 / 3 !important; padding: 0 !important; overflow: hidden !important; }
[data-threeui-role="visual"][data-threeui-fit="portrait-stage"] { position: absolute !important; top: 50% !important; right: auto !important; bottom: auto !important; left: 50% !important; width: 1080px !important; max-width: none !important; height: 1350px !important; max-height: none !important; padding: 0 !important; overflow: hidden !important; transform-origin: center !important; }
${c}
</style>`,_=`<script data-threeui-focus>
(function () {
  document.documentElement.dataset.sfMode = ${u};
  var isolated = false;
  function isolate() {
    if (isolated) return;
    var specs = ${o};
    var hiddenSelectors = ${l};
    var introWordmark = ${s};
    var roots = [];
    hiddenSelectors.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (element) {
        element.setAttribute('data-threeui-hidden', '');
        element.setAttribute('aria-hidden', 'true');
        if ('inert' in element) element.inert = true;
      });
    });
    specs.forEach(function (spec) {
      var element = document.querySelector(spec.selector);
      if (!element) return;
      element.setAttribute('data-threeui-role', spec.role);
      if (spec.fit) element.setAttribute('data-threeui-fit', spec.fit);
      if (spec.preserveTransform) element.setAttribute('data-threeui-preserve-transform', '');
      if (!roots.some(function (root) { return root.contains(element); })) roots.push(element);
    });
    if (introWordmark) {
      var introScene = document.querySelector(introWordmark.sceneSelector);
      var introText = introScene && introScene.querySelector('.tx');
      var introMark = introText && introText.querySelector('.mark');
      if (introText && introMark) {
        introMark.innerHTML = introWordmark.logoSvg;
        var introCharacters = Array.from(introText.children).filter(function (element) { return element !== introMark; });
        introCharacters.forEach(function (element, index) {
          element.textContent = introWordmark.text[index] === ' ' ? ' ' : (introWordmark.text[index] || '');
          element.style.display = index < introWordmark.text.length ? 'inline-block' : 'none';
        });
      }
      var introReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var introStartedAt = performance.now();
      function renderIntroWordmark(now) {
        if (typeof window.__seek !== 'function') return;
        if (introReducedMotion) {
          window.__seek(introWordmark.endTime);
          return;
        }
        var introCycle = introWordmark.endTime + introWordmark.holdTime;
        var introTime = ((now - introStartedAt) / 1000) % introCycle;
        window.__seek(Math.min(introTime, introWordmark.endTime));
        requestAnimationFrame(renderIntroWordmark);
      }
      requestAnimationFrame(renderIntroWordmark);
    }
    if (!roots.length) return;
    isolated = true;
    roots.forEach(function (root) {
      var placeholderLink = root.matches('a[href="#"]') ? root : root.querySelector('a[href="#"]');
      if (placeholderLink) placeholderLink.addEventListener('click', function (event) { event.preventDefault(); });
      document.body.appendChild(root);
    });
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
<\/script>`;return a.replace(/<\/head>/i,`${b}</head>`).replace(/<\/body>/i,`${_}</body>`)}function Or({definition:e,mode:t=F.mode,hue:r=F.hue,saturation:n=F.saturation,brightness:a=F.brightness,runtime:o,trackPointerHover:l,className:s,style:u}){let d=he(null),c=t==="light"?"light":"dark",b=kt(e,c),_=te(()=>Fr(e,c),[e,c]),i=ve(r,-180,180),f=ve(n,0,2),w=ve(a,.35,1.65),h=i===0&&f===1&&w===1?void 0:`hue-rotate(${i}deg) saturate(${f}) brightness(${w})`;ee(()=>{let p=d.current;if(!l||!p)return;let y=!1,g=()=>{y&&(y=!1,p.contentWindow?.postMessage({threeuiRuntime:{hover:0}},"*"))},W=A=>{A.source===p.contentWindow&&A.data?.threeuiPointerOver&&(y=!0)},O=A=>{if(!y)return;let E=p.getBoundingClientRect();(A.clientX<E.left||A.clientX>E.right||A.clientY<E.top||A.clientY>E.bottom)&&g()};return window.addEventListener("message",W),window.addEventListener("pointermove",O,!0),p.addEventListener("pointerleave",g),document.addEventListener("mouseleave",g),window.addEventListener("blur",g),()=>{window.removeEventListener("message",W),window.removeEventListener("pointermove",O,!0),p.removeEventListener("pointerleave",g),document.removeEventListener("mouseleave",g),window.removeEventListener("blur",g)}},[l]);let x=o?JSON.stringify(o):null;return ee(()=>{let p=d.current;if(!p||!x)return;let y=()=>p.contentWindow?.postMessage({threeuiRuntime:JSON.parse(x)},"*");return y(),p.addEventListener("load",y),()=>p.removeEventListener("load",y)},[x,_]),ge("iframe",{ref:d,className:s,"data-mode":c,title:e.title,srcDoc:_,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:b,filter:h,...u}})}function k(e){return function(r){return ge(Or,{...r,definition:e})}}var be=k(v.expanse),wo=k(v.starfield),So={tachometer:v.performanceGaugesTachometer,speedometer:v.performanceGaugesSpeedometer,boost:v.performanceGaugesBoost,power:v.performanceGaugesPower},Eo={...F,variant:"tachometer"};var To=k(v.logicCore),Ao=k(v.ignition),Ro=k(v.induction),Co=k(v.aetherisLabs),Bo=k(v.tactile),Io=k(v.thinking);var Po=k(v.slidingTextCta),Lo=k(v.floatingDotsCta),Ho=k(v.launchButton),Do=k(v.dotBorderButton),No=k(v.gradientCta),Mo=k(v.spinningBorderButton),Go=k(v.glassmorphismCta),Wo=k(v.generateButton),Fo=k(v.gradientPillButton),Oo=k(v.gradientBeamCta),Uo=k(v.threeUIIntro),$o=k(v.particleWordmark),zo=k(v.audioWordmark);var jo=k(v.dimensional),Vo=k(v.cloud),qo=k(v.vertex9),Yo=k(v.topology),Ko=k(v.voidField);function wt(e){return{render:function(t){qe(t,e)},unmount:function(){Ye(e)}}}var Ur="basamak",$r={},re={taban:325},zr=e=>e===void 0||e===""?void 0:isNaN(+e)?e:+e,St={ton:"hue",doygunluk:"saturation",parlaklik:"brightness",hiz:"speed",mod:"mode"},jr=e=>{let t=/^#?([0-9a-f]{6})$/i.exec((e||"").trim());if(!t)return;let r=parseInt(t[1],16),n=(r>>16)/255,a=(r>>8&255)/255,o=(r&255)/255,l=Math.max(n,a,o),s=l-Math.min(n,a,o);if(!(s<.04))return 60*(l===n?((a-o)/s+6)%6:l===a?(o-n)/s+2:(n-a)/s+4)},xe=matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll(`[data-animasyon="${Ur}"]`).forEach(e=>{if(e.dataset.kuruldu)return;e.dataset.kuruldu="1",getComputedStyle(e).position==="static"&&(e.style.position="relative"),e.style.overflow="hidden",re.foto||(e.setAttribute("aria-hidden","true"),e.style.pointerEvents="none");let t={...$r},r=jr(e.dataset.renk);r!==void 0&&(re.metal?(t.tintHue=r,t.tintAmount=.8):re.taban!==void 0&&(t.hue=(r-re.taban+540)%360-180));for(let s in St){let u=zr(e.dataset[s]);u!==void 0&&(t[St[s]]=u)}let n=null,a=null,o=()=>{n||xe.matches||(a=document.createElement("div"),a.style.cssText="position:absolute;inset:0;opacity:0;transition:opacity .8s",e.prepend(a),n=wt(a),n.render(J(be,t)),a.querySelectorAll("iframe").forEach(s=>s.tabIndex=-1),setTimeout(()=>{a&&(a.style.opacity=1)},250))},l=()=>{n&&(n.unmount(),a.remove(),n=a=null)};new IntersectionObserver(s=>s[s.length-1].isIntersecting?o():l(),{rootMargin:"200px"}).observe(e),xe.addEventListener("change",()=>{xe.matches&&l()})});})();
