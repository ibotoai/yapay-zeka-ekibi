/* altin-agac: ThreeUI Community (GenerativeTree), MIT, github.com/MengTo/threeui */
(()=>{const s=document.createElement("style");s.textContent=".threeui-background{position:absolute;inset:0;width:100%;height:100%;overflow:hidden}.threeui-background canvas{display:block;width:100%;height:100%}";document.head.append(s)})();
(()=>{var h,Te,et,A,te,X,Se,V,Ce,re,ne,tt,W=Symbol.for("pv"),q={},Y=[],nt=/^m(i|n|o|s|text|space)$/,oe=Array.isArray,ae=Y.slice,O=Object.assign;function D(t){t&&t.parentNode&&t.remove()}function Z(t,e,n){var a,r,o,c={},s=arguments.length;for(o in e)o=="key"?a=e[o]:o=="ref"&&typeof t!="function"?r=e[o]:c[o]=e[o];return s>2&&(c.children=s>3?ae.call(arguments,2):n),I(t,c,a,r,null)}function I(t,e,n,a,r){var o={type:t,props:e,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:W,__v:r||++Te,__i:-1,__u:0};return!r&&h.vnode&&h.vnode(o),o}function S(t){return t.children}function P(t,e){this.props=t,this.context=e,this.__g=0}function H(t,e){if(e!=null){for(var n;e<t.__k.length;e++)if((n=t.__k[e])&&n.__e)return n.__e;if(typeof t.type!="function"||t.props.__P)return null}return t.__&&H(t.__,t.__i+1)}function ke(t){(8&t.__g||(t.__g|=8,A.push(t),X++))&&te==h.debounceRendering||((te=h.debounceRendering)||queueMicrotask)(Ae)}function Ae(){try{for(var t,e,n,a,r,o,c,s=1;A.length;)if(h.__k&&h.__k(),A.length>s&&A.sort(Se),t=A.shift(),s=A.length,t&&8&t.__g&&(r=t.__P)&&(a=(e=t.__v).__e,o=[],c=[],(n=O({constructor:W},e)).__v=e.__v+1,h.vnode&&h.vnode(n),se(r,n,e,t.__n,r.namespaceURI,32&e.__u?[a]:null,o,a||H(e),32&e.__u,c),n.__v=e.__v,n.__.__k[n.__i]=n,De(o,n,c),e.__=e.__e=null,n.__e!=a))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(l){return l&&(n.__e=l.__e)})}finally{(X=A.length)&&(te||queueMicrotask)(Ae)}}function Pe(t,e,n,a,r,o,c,s,l,_,u){var g,f,i,p,y,m,v,d=a.__k||Y;for(oe(e)||(e=[e]),l=rt(n,e,d,l,m=e.length),g=0;g<m;g++)(i=n.__k[g])!=null&&(f=~i.__i&&d[i.__i]||q,i.__i=g,v=se(t,i,f,r,o,c,s,l,_,u),p=i.__e,(f.ref!=i.ref||8&f.__u)&&(f.ref&&ce(f.ref,null,i,f),i.ref&&u.push(i.ref,i.__c||p,i)),y=y||p,!(4&i.__u)||i.__v&&l&&l==f.__e&&typeof i.type=="function"?typeof i.type=="function"&&v!==void 0?l=v:p&&(l=p.nextSibling):l=Re(i,l,t,!f.__v),f.__&&(f.__=f.__e=null),i.__u&=-21);return n.__e=y,l}function rt(t,e,n,a,r){var o,c,s,l,_,u,g,f,i,p=n.length,y=p,m=0,v=0,d=t.__k=Array(r);for(o=0;o<r;o++)(c=e[o])!=null&&typeof c!="boolean"&&typeof c!="function"?(typeof c!="object"||c.constructor===String?c=d[o]=I(null,c):oe(c)?c=d[o]=I(S,{children:c}):c.constructor===W&&c.__b?c=d[o]=I(c.type,c.props,c.key,c.ref,c.__v):d[o]=c,l=o+m,c.__=t,c.__b=t.__b+1,s=null,~(_=c.__i=ot(c,n,l,y))&&(y--,(s=n[_])&&(s.__u|=2)),s&&s.__v?(c.__u|=16,_==l-1?m--:_==l+1?m++:_!=l&&(_>l?m--:m++,v=1)):(~_||(r>p?m--:r<p&&m++),typeof c.type!="function"&&(c.__u|=4))):d[o]=null;if(v){for(u=[],g=[],o=0;o<r;o++)if((c=d[o])&&16&c.__u){for(m=0,f=u.length;m<f;)u[i=m+f>>1]<c.__i?m=i+1:f=i;u[m]=c.__i,g[o]=m+1}for(m=u.length;o--;)g[o]&&(g[o]==m?m--:d[o].__u|=4)}if(y)for(o=0;o<p;o++)!(s=n[o])||2&s.__u||(s.__e==a&&(a=H(s)),ue(s,s));return a}function Re(t,e,n,a){var r,o,c,s,l;if(typeof t.type=="function"){if(t.props.__P)return e;if(r=t.__k)for(o=0;o<r.length;o++)(c=r[o])&&(c.__=t,e=Re(c,e,n,!1));return e}for(e&&!e.parentNode&&(e=H(t))&&!e.parentNode&&(e=null),s=t.__e,l=e;l&&l.nodeType==8;)l=l.nextSibling;for(s!=l&&(!a&&n.moveBefore&&s.parentNode?n.moveBefore(s,e):n.insertBefore(s,e||null)),e=s;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function ie(t,e){return e=e||[],t!=null&&typeof t!="boolean"&&(oe(t)?t.some(function(n){ie(n,e)}):e.push(t)),e}function ot(t,e,n,a){var r,o=t.key,c=t.type,s=e[n],l=s&&!(2&s.__u);if(s===null&&o==null||l&&o==s.key&&c==s.type)return n;if(a>(l?1:0)){for(r=n-1;r>=0;r--)if((s=e[r])&&!(2&s.__u)&&o==s.key&&c==s.type)return r;for(r=n+1;r<e.length;r++)if((s=e[r])&&!(2&s.__u)&&o==s.key&&c==s.type)return r}return-1}function Ee(t,e,n){n==null&&(n=""),e[0]=="-"?t.setProperty(e,n):t[e]=n}function z(t,e,n,a,r){var o,c;if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof a=="string"&&(t.style.cssText=a=""),a)for(e in a)n&&e in n||Ee(t.style,e);if(n)for(e in n)a&&n[e]===a[e]||Ee(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")typeof n!="function"&&(n=null),(t.__e||(t.__e={}))[e]=n,n&&typeof a=="function"||(c=ne[e]||(ne[e]=at(e)),(t.__a||(t.__a={}))[e]=re,o=e!=(e=e.replace(Ce,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),n?t.addEventListener(e,c,o):t.removeEventListener(e,c,o));else{if(r=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=n??"")}catch{}if(typeof n=="function")return;n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n)}}function at(t){return function(e){var n=this.__e;if(n){if(n=n[t],e[V]==null)e[V]=re++;else if(e[V]<this.__a[t])return;return n(h.event?h.event(e):e)}}}function se(t,e,n,a,r,o,c,s,l,_){var u,g,f,i,p,y,m,v,d,w,b,ee,ye,be,R,we,C,M,T=e.type;if(e.constructor!==W)return null;128&n.__u&&(l=32&n.__u,u=n.__c.__z)&&(e.__u|=l,g=o=[],u.nodeType==8?s=j(u,o):o.push(u),s=o[0]||s),(u=h.__b)&&u(e);e:if(typeof T=="function"){f=c.length;try{if(v=e.props,d=(u=T.prototype)&&u.render,w=(u=T.contextType)&&a[u.__c],b=u?w?w.props.value:u.__:a,(i=n.__c)?(e.__c=i,2&i.__g&&(i.__g|=1)):(d?e.__c=i=new T(v,b):(e.__c=i=new P(v,b),i.constructor=T,i.render=st),w&&w.sub(i),i.state||(i.state={}),i.__n=a,i.__g|=8,i.__h=[],i.__k=[]),d&&(i.__s||(i.__s=i.state),T.getDerivedStateFromProps&&(i.__s==i.state&&(i.__s=O({},i.__s)),O(i.__s,T.getDerivedStateFromProps(v,i.__s)))),p=i.props,y=i.state,i.__v=e,n.__c){if(v!==p&&d&&!T.getDerivedStateFromProps&&i.componentWillReceiveProps&&i.componentWillReceiveProps(v,b),e.__v==n.__v&&!(8&i.__g)||!(4&i.__g)&&i.shouldComponentUpdate&&i.shouldComponentUpdate(v,i.__s,b)===!1){e.__v!=n.__v&&(i.props=v,i.state=i.__s,i.__g&=-9),e.__e=n.__e,e.__k=n.__k,e.__k.some(function(k){k&&(k.__=e)}),Y.push.apply(i.__h,i.__k),i.__k=[],i.__h.length&&c.push(i),s=H(n);break e}i.componentWillUpdate&&i.componentWillUpdate(v,i.__s,b),d&&i.componentDidUpdate&&i.__h.push(function(){i.componentDidUpdate(p,y,m)})}else d&&!T.getDerivedStateFromProps&&i.componentWillMount&&i.componentWillMount(),d&&i.componentDidMount&&i.__h.push(i.componentDidMount);i.context=b,i.props=v,i.__P=t,i.__g&=-5,ee=h.__r,ye=d?1:25;do i.__g&=-9,ee&&ee(e),u=i.render(i.props,i.state=i.__s,i.context);while(8&i.__g&&--ye);d&&(Y.push.apply(i.__h,i.__k),i.__k=[]),i.state=i.__s,i.getChildContext&&(a=O({},a,i.getChildContext())),d&&n.__c&&i.getSnapshotBeforeUpdate&&(m=i.getSnapshotBeforeUpdate(p,y)),be=u&&u.type===S&&u.key==null?u.props.children:u,v.__P&&(u=s,r=(t=v.__P).namespaceURI,l=o=null,n.props&&n.props.__P!=t&&(n.__k.some(function(k){k&&ue(k,k)}),n.__k=null),s=n.__k&&H(n,0)),s=Pe(t,be,e,n,a,r,o,c,s,l,_),v.__P&&(e.__e=null,s=u),e.__u&=-161,g&&g.some(D),i.__h.length&&c.push(i),1&i.__g&&(i.__g&=-4)}catch(k){if(c.length=f,e.__v=null,l||o)if(k&&k.then){if(e.__u|=128|l,o){for(~(C=o.indexOf(s||void 0))||(C=o.length);(M=o[C-1])&&M.nodeType==8;)C--;for(;C<o.length;C++)if(M=o[C])if(o[C]=null,R){if(M==we)break}else{if(M.nodeType!=8)break;M.data.startsWith("$s")&&(we=j(R=M))}}if(!R){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;R=s}(u=j(R=e.__c.__z||(e.__c.__z=R)))?(e.__e=R,s=u):e.__e=s,s=s&&s.nextSibling}else o&&o.some(D);else e.__e=n.__e;e.__k||(e.__k=n.__k||[]),e.__k.some(function(xe){xe&&(xe.__=e)}),k&&k.then||Me(e),(u=n.__c)&&u.__v!=e&&((e.__c=u).__v=e),h.__e(k,e,n)}}else s=e.__e=it(n.__e,e,n,a,r,o,c,l,_,t);return(u=h.diffed)&&u(e),s}function j(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var n=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))n++;else if(t.data.startsWith("/$s")&&!--n)return t}e&&e.push(t)}}function Me(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(Me))}function De(t,e,n){for(var a=0;a<n.length;)ce(n[a++],n[a++],n[a++]);h.__c&&h.__c(e,t),t.some(function(r){try{t=r.__h,r.__h=[],t.some(function(o){o.call(r)})}catch(o){h.__e(o,r.__v)}})}function it(t,e,n,a,r,o,c,s,l,_){var u,g,f,i,p,y,m,v,d=n.props||q,w=e.props,b=e.type;if(b=="svg"?r="http://www.w3.org/2000/svg":b=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),o){for(u=0;u<o.length;u++)if((p=o[u])&&(b?p.localName==b:p.nodeType==3)){t=p,o[u]=null;break}}if(!t){if(v=_.ownerDocument||document,!b)return v.createTextNode(w);t=v.createElementNS(r,b,w.is?w:_),s&&(h.__m&&h.__m(e,o),s=!1),o=null}if(b){if(_=b=="template"&&t.content||t,o=b=="textarea"&&w.defaultValue!=null?null:o&&ae.call(_.childNodes),!s&&o)for(d={},u=0;u<t.attributes.length;u++)d[(p=t.attributes[u]).name]=p.value;for(u in d)p=d[u],u=="dangerouslySetInnerHTML"?f=p:u=="children"||u in w||u=="value"&&"defaultValue"in w||u=="checked"&&"defaultChecked"in w||z(t,u,null,p,r);for(u in w)p=w[u],u=="children"?i=p:u=="dangerouslySetInnerHTML"?g=p:u=="value"?y=p:u=="checked"?m=p:s&&typeof p!="function"||d[u]===p||z(t,u,p,d[u],r);g?(s||f&&(g.__html==f.__html||g.__html==t.innerHTML)||(t.innerHTML=g.__html),e.__k=[]):(f&&(t.textContent=""),(b=="foreignObject"||r=="http://www.w3.org/1998/Math/MathML"&&nt.test(b))&&(r="http://www.w3.org/1999/xhtml"),Pe(_,i,e,n,a,r,o,c,o?o[0]:n.__k&&H(n,0),s,l),o&&o.some(D)),s&&b!="textarea"||(u="value",b=="progress"&&y==null?t.removeAttribute(u):y==null||y===t[u]&&(b!="progress"||y)||z(t,u,y,d[u],r),u="checked",m!=null&&m!=t[u]&&z(t,u,m,d[u],r))}else d===w||s&&t.data==w||(t.data=w);return t}function ce(t,e,n,a){try{typeof t=="function"?e?e.__x=t(e)||1:a&&(a=a.__c||a.__e)&&(e=a.__x)&&(a.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(r){h.__e(r,n)}}function ue(t,e,n){var a,r,o,c;if(h.unmount&&h.unmount(t),!(a=t.ref)||a.current&&a.current!=t.__e||ce(a,null,e,t),a=t.__c){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(s){h.__e(s,e)}a.__P=a.__n=null}if(a=t.__k)for(c=0;c<a.length;c++)a[c]&&ue(a[c],e,typeof t.type!="function"||n&&!t.props.__P);n||((a=t.__c)&&(a=a.__z)&&(r=j(a,o=[]))&&(a==t.__e&&o.some(D),D(r),D(a)),D(t.__e)),t.__e=t.__c=t.__=null}function st(t,e,n){return this.constructor(t,n)}function le(t,e){var n,a,r,o;h.__&&h.__(t,e),e.nodeType==9&&(e=e.documentElement),a=(n=t&&32&t.__u)?null:e.__k,e.__k=I(S,{children:[t]}),r=[],o=[],se(e,e.__k,a||q,q,e.namespaceURI,a?null:e.firstChild?ae.call(e.childNodes):null,r,a?a.__e:e.firstChild,n,o),De(r,e.__k,o),e.__k.props.children=null}h={__e:function(t,e,n,a){for(var r,o,c;e=e.__;)if((r=e.__c)&&(e=r.__v)&&!(1&r.__g)){r.__g|=4;try{if((c=(o=r.constructor)&&o.getDerivedStateFromError)&&r.setState(o.getDerivedStateFromError(t)),r.componentDidCatch&&(r.componentDidCatch(t,a||{}),c=1),c&&8&r.__g)return void(r.__g|=2)}catch(s){t=s}}throw X=0,t}},Te=0,et=function(t){return t!=null&&t.constructor===W},P.prototype.setState=function(t,e){var n=this.__s;n&&n!=this.state||(n=this.__s=O({},this.state)),typeof t=="function"&&(t=t(O({},n),this.props)),t&&(O(n,t),this.__v&&(e&&this.__k.push(e),ke(this)))},P.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),ke(this))},P.prototype.render=S,A=[],X=0,Se=function(t,e){return t.__v.__b-e.__v.__b},V=Symbol(),Ce=/(PointerCapture)$|Capture$/i,re=0,ne={},tt=0;var $e,E,Oe,_e=Object.is,U=0,Ue=[],J=[],x=h,He=x.__r,Ne=x.diffed,Le=x.__c,Fe=x.unmount;function fe(t){var e=$e++;x.__h&&x.__h(E,e,U||t),U=0;var n=E.__H||(E.__H={__:[],__h:[]});return n.__[e]||(n.__[e]={})}function K(t){return U=1,Be(Ve,t)}function Be(t,e,n){var a,r=fe(2);return r.t=t,r.__c||(r.__=[n?n(e):Ve(void 0,e),function(o){var c=(r.__N||r.__)[0],s=r.t(c,o);_e(c,s)||(r.__N=[s,r.__[1]],r.__c.setState({}))}],r.__c=E,E.__f||(E.__f=!0,E.shouldComponentUpdate=(a=E.shouldComponentUpdate,function(o,c,s){var l=this.__H;if(!l)return!0;var _=!1,u=this.props!=o;if(l.__.some(function(f){f.__N&&(_=!0,_e(f.__[0],f.__N[0])||(u=!0))}),a){var g=a.call(this,o,c,s);return _?g||u:g}return!_||u}))),r.__}function B(t,e){var n=fe(3);!x.__s&&ze(n.__H,e)&&(n.__P=!0,n.__=t,n.u=e,E.__H.__h.push(n))}function de(t){return U=5,G(function(){return{current:t}},[])}function G(t,e){var n=fe(7);return ze(n.__H,e)&&(n.__=t(),n.__H=e),n.__}function he(t,e){return U=8,G(function(){return t},e)}function Ge(t){for(var e,n=[],a=function(){try{$(e)}catch(r){t?x.__e(r,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw r},n.push(e))}};e=J.shift();)a();J=n}function ct(){var t;do for(Ge(1);t=Ue.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some($),e.__h.some(pe),e.__h=[]}catch(n){e.__h=[],x.__e(n,t.__v)}}while(J.length)}x.__k=Ge,x.__r=function(t){He&&He(t);var e=t.__c,n=e.__H;n&&(E==e?e.__h=[]:(n.__h.some($),n.__h.some(pe)),n.__h=[],n.__.some(function(a){a.__N&&(a.__=a.__N),a.u=a.__N=void 0})),E=e,$e=0},x.diffed=function(t){Ne&&Ne(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&We(Ue.push(e)),e.__H.__.some(function(n){n.u&&(n.__H=n.u)})),E=null},x.__c=function(t,e){e.some(function(n){try{n.__h.some($),n.__h=n.__h.filter(function(a){return!a.__||pe(a)})}catch(a){n.__h=[function(){throw a}]}}),Le&&Le(t,e)},x.unmount=function(t){Fe&&Fe(t);var e,n,a=t.__c;a&&a.__H&&(a.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=t.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n=n&&n.__c}r.__P=n,We(J.push(r))}else $(r)}catch(o){e=o}}),a.__H=void 0,e&&x.__e(e,a.__v))};var Ie=typeof requestAnimationFrame=="function";function ut(t){var e=function(){clearTimeout(n),Ie&&cancelAnimationFrame(a),setTimeout(t)},n=setTimeout(e,35),a=Ie&&requestAnimationFrame(e)}function We(t){t!=1&&Oe==x.requestAnimationFrame||((Oe=x.requestAnimationFrame)||ut)(ct)}function $(t){var e=t.__c;typeof e=="function"&&(t.__c=void 0,e())}function pe(t){t.__c=t.__()}function ze(t,e){return!t||t.length!=e.length||e.some(function(n,a){return!_e(n,t[a])})}function Ve(t,e){return typeof e=="function"?e(t):e}var je=Object.assign;var pt=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;var ft=Symbol.for("react.element"),dt=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,ht=/[A-Z0-9]/g,mt=typeof document<"u";var gt=function(t){return/fil|che|rad/.test(t)};function Ye(t,e,n){return e.__k==null&&(e.textContent=""),le(t,e),typeof n=="function"&&n(),t?t.__c:null}P.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(t){Object.defineProperty(P.prototype,t,{configurable:!0,get:function(){return this["UNSAFE_"+t]},set:function(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}})});var Xe=h.event;h.event=function(t){return Xe&&(t=Xe(t)),t.persist=function(){},t.isPropagationStopped=function(){return this.cancelBubble},t.isDefaultPrevented=function(){return this.defaultPrevented},t.nativeEvent=t};var vt={configurable:!0,get:function(){return this.class}},qe=h.vnode;h.vnode=function(t){if(typeof t.type=="string")(function(a){var r=a.props,o=a.type,c={},s=o.indexOf("-")==-1;for(var l in r){var _=r[l];if(!(l=="value"&&"defaultValue"in r&&_==null||mt&&l=="children"&&o=="noscript"||l=="class"||l=="className")){if(l=="style"&&_&&_.constructor==Object){var u=void 0;for(var g in _)typeof _[g]!="number"||pt.test(g)||(u||(u=_=je({},_)),_[g]+="px")}else if(l=="defaultValue"&&"value"in r&&r.value==null)l="value";else if(l=="download"&&_===!0)_="";else if(l=="translate"&&_==="no")_=!1;else if(l[0]=="o"&&l[1]=="n"){var f=l.toLowerCase();f=="ondoubleclick"?l="ondblclick":f!="onchange"||o!="input"&&o!="textarea"||gt(r.type)?f=="onfocus"?l="onfocusin":f=="onblur"&&(l="onfocusout"):f=l="oninput",f=="oninput"&&c[l=f]&&(l="oninputCapture")}else s&&l!="children"&&dt.test(l)?l=l.replace(ht,"-$&").toLowerCase():_===null&&(_=void 0);c[l]=_}}o=="select"&&(function(i,p){var y=p.defaultValue!=null?p.defaultValue:p.multiple&&Array.isArray(p.value)?p.value:null;y!=null&&(p.value=ie(i.children).forEach(function(m){m.props.selected=p.multiple?y.indexOf(m.props.value)!=-1:y==m.props.value}))})(r,c),r.class&&!r.className?(c.class=r.class,Object.defineProperty(c,"className",vt)):r.className&&(c.class=c.className=r.className),a.props=c})(t);else if(typeof t.type=="function"&&("ref"in t.props&&"prototype"in t.type&&t.type.prototype.render&&(t.ref=t.props.ref,delete t.props.ref),t.type.defaultProps)){var e=je({},t.props);for(var n in t.type.defaultProps)e[n]===void 0&&(e[n]=t.type.defaultProps[n]);t.props=e}t.ref&&!("ref"in t.props)&&Object.defineProperty(t.props,"ref",{value:t.ref,configurable:!0,writable:!0}),t.$$typeof=ft,qe&&qe(t)};function Ze(t){return!!t.__k&&(le(null,t),!0)}var Je=`<!DOCTYPE html>\r
<html lang="en">\r
<head><script>window.gsap=window.ScrollTrigger=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==="then"?undefined:window.gsap,apply:()=>window.gsap})<\/script>\r
<meta charset="UTF-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1.0">\r
<title>Generative Branching Tree</title>\r
<style>\r
  * { margin: 0; padding: 0; box-sizing: border-box; }\r
  html, body { width: 100%; height: 100%; overflow: hidden; background: #0a0a0a; }\r
  canvas { display: block; width: 100vw; height: 100vh; }\r
  .label {\r
    position: fixed;\r
    top: 20px;\r
    left: 24px;\r
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;\r
    font-size: 11px;\r
    font-weight: 500;\r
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
<div class="label">04 / Generative Tree</div>\r
<canvas id="canvas"></canvas>\r
<script>\r
(function() {\r
  const canvas = document.getElementById('canvas');\r
  const ctx = canvas.getContext('2d');\r
  let W, H;\r
\r
  // --- Utilities ---\r
  function lerp(a, b, t) { return a + (b - a) * t; }\r
  function rand(lo, hi) { return Math.random() * (hi - lo) + lo; }\r
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }\r
  function smoothstep(a, b, t) {\r
    t = Math.max(0, Math.min(1, (t - a) / (b - a)));\r
    return t * t * (3 - 2 * t);\r
  }\r
\r
  // --- Configuration ---\r
  let MAX_DEPTH = 10;\r
  let GROWTH_SPEED_BASE = 0.006;\r
  const HOLD_DURATION = 400;\r
  const FADE_DURATION = 180;\r
  const WAIT_DURATION = 80;\r
\r
  // --- Pre-rendered particle sprite (soft dot) ---\r
  let particleSprite;\r
  function initParticleSprite() {\r
    particleSprite = document.createElement('canvas');\r
    particleSprite.width = 32;\r
    particleSprite.height = 32;\r
    const pctx = particleSprite.getContext('2d');\r
    const g = pctx.createRadialGradient(16, 16, 0, 16, 16, 16);\r
    g.addColorStop(0, 'rgba(230, 200, 155, 1)');\r
    g.addColorStop(0.3, 'rgba(215, 175, 130, 0.5)');\r
    g.addColorStop(1, 'rgba(200, 150, 100, 0)');\r
    pctx.fillStyle = g;\r
    pctx.fillRect(0, 0, 32, 32);\r
  }\r
\r
  function resize() {\r
    W = canvas.width = window.innerWidth;\r
    H = canvas.height = window.innerHeight;\r
    initParticleSprite();\r
  }\r
  window.addEventListener('resize', resize);\r
  resize();\r
\r
  // --- Particle system ---\r
  const PARTICLE_COUNT = 50;\r
  let particles = [];\r
\r
  function createParticle(fullRandom) {\r
    return {\r
      x: rand(W * 0.15, W * 0.85),\r
      y: fullRandom ? rand(H * 0.1, H * 0.9) : rand(H * 0.5, H),\r
      vx: rand(-0.12, 0.12),\r
      vy: rand(-0.35, -0.06),\r
      size: rand(0.6, 2.2),\r
      alpha: rand(0.04, 0.2),\r
      phase: rand(0, Math.PI * 2),\r
      freq: rand(0.0004, 0.0015),\r
      life: fullRandom ? rand(0, 1) : 0,\r
      lifeSpeed: rand(0.0006, 0.0025),\r
    };\r
  }\r
\r
  function initParticles() {\r
    particles = [];\r
    for (let i = 0; i < PARTICLE_COUNT; i++) {\r
      particles.push(createParticle(true));\r
    }\r
  }\r
\r
  function updateParticles(time) {\r
    for (let i = 0; i < particles.length; i++) {\r
      const p = particles[i];\r
      p.x += p.vx + Math.sin(time * p.freq + p.phase) * 0.25;\r
      p.y += p.vy;\r
      p.life += p.lifeSpeed;\r
      if (p.life > 1 || p.y < -10 || p.x < -10 || p.x > W + 10) {\r
        particles[i] = createParticle(false);\r
      }\r
    }\r
  }\r
\r
  function drawParticles(drawCtx, globalAlpha) {\r
    for (const p of particles) {\r
      const lifeFade = p.life < 0.15 ? p.life / 0.15\r
                     : p.life > 0.8 ? (1 - p.life) / 0.2\r
                     : 1;\r
      const a = p.alpha * lifeFade * globalAlpha;\r
      if (a < 0.004) continue;\r
      const s = p.size * 3;\r
      drawCtx.globalAlpha = a;\r
      drawCtx.drawImage(particleSprite, p.x - s, p.y - s, s * 2, s * 2);\r
    }\r
    drawCtx.globalAlpha = 1;\r
  }\r
\r
  // --- Color palette (warm sienna → amber → golden at tips) ---\r
  const PALETTE = [\r
    { r: 78, g: 45, b: 14 },    // deep sienna\r
    { r: 125, g: 76, b: 28 },   // warm bark\r
    { r: 172, g: 118, b: 50 },  // rich amber\r
    { r: 205, g: 158, b: 82 },  // warm gold\r
    { r: 218, g: 182, b: 108 }, // golden\r
    { r: 215, g: 195, b: 135 }, // warm golden-cream at tips\r
  ];\r
\r
  function colorForDepth(depth, hueShift) {\r
    const t = depth / MAX_DEPTH;\r
    const idx = t * (PALETTE.length - 1);\r
    const i0 = Math.floor(idx);\r
    const i1 = Math.min(PALETTE.length - 1, i0 + 1);\r
    const f = idx - i0;\r
    let r = lerp(PALETTE[i0].r, PALETTE[i1].r, f);\r
    let g = lerp(PALETTE[i0].g, PALETTE[i1].g, f);\r
    let b = lerp(PALETTE[i0].b, PALETTE[i1].b, f);\r
\r
    // Per-branch hue variation (stronger at outer depths)\r
    // hueShift -1..1: negative = olive/green shift, positive = warm rose shift\r
    if (hueShift !== undefined) {\r
      const strength = t * t * 22;\r
      r += hueShift * strength * 1.0;   // positive = rosier\r
      g += hueShift * strength * -0.5;  // positive = less green\r
      b += hueShift * strength * -0.15; // keep blue minimal\r
    }\r
\r
    return { r, g, b };\r
  }\r
\r
  // --- Branch data ---\r
  let allBranches = [];\r
  let treeAlpha = 1;\r
  let treeState = 'growing';\r
  let holdTimer = 0, fadeTimer = 0, waitTimer = 0;\r
  const _pad = parseFloat(new URLSearchParams(location.search).get('p')) || 1;\r
\r
  function createTree() {\r
    allBranches = [];\r
\r
    const trunkLen = H * rand(0.23, 0.28) / _pad;\r
    const trunkThick = Math.max(8, W * 0.015) / _pad;\r
    const trunkAngle = -Math.PI / 2 + rand(-0.05, 0.05);\r
\r
    const approxTreeH = trunkLen * 3.5;\r
    const baseY = _pad > 1 ? (H + approxTreeH) / 2 : H + trunkThick * 0.5;\r
\r
    allBranches.push({\r
      x0: W / 2 + rand(-W * 0.03, W * 0.03),\r
      y0: baseY,\r
      angle: trunkAngle,\r
      length: trunkLen,\r
      thickness: trunkThick,\r
      depth: 0,\r
      growthProgress: 0,\r
      growthSpeed: GROWTH_SPEED_BASE * rand(0.9, 1.1),\r
      children: [],\r
      spawned: false,\r
      swayPhase: rand(0, Math.PI * 2),\r
      swayAmp: 0.0008,\r
      curvature: rand(-0.015, 0.015),\r
      colorShift: rand(-8, 8),\r
      hueShift: 0,\r
      parent: null,\r
      // Pre-computed stroke variation for painterly rendering\r
      strokeSeeds: [rand(-1,1), rand(-1,1), rand(-1,1), rand(-1,1), rand(-1,1)],\r
      tipDots: [],\r
    });\r
\r
    treeState = 'growing';\r
    holdTimer = fadeTimer = waitTimer = 0;\r
    treeAlpha = 1;\r
    initParticles();\r
  }\r
\r
  function spawnChildren(parent) {\r
    if (parent.depth >= MAX_DEPTH) return;\r
\r
    let numChildren;\r
    if (parent.depth < 1) numChildren = 2 + (Math.random() < 0.35 ? 1 : 0);\r
    else if (parent.depth < 3) numChildren = 2 + (Math.random() < 0.4 ? 1 : 0);\r
    else numChildren = Math.random() < 0.25 ? 3 : 2;\r
\r
    // Progressive pruning: more aggressive at outer depths for airy canopy\r
    const pruneChance = parent.depth <= 3 ? 0 : parent.depth <= 5 ? 0.1 : parent.depth <= 7 ? 0.22 : 0.35;\r
    if (Math.random() < pruneChance) numChildren = Math.max(1, numChildren - 1);\r
\r
    const spread = parent.depth < 2 ? rand(0.32, 0.48) : rand(0.38, 0.6);\r
\r
    for (let i = 0; i < numChildren; i++) {\r
      let angleOffset;\r
      if (numChildren === 1) {\r
        angleOffset = rand(-0.25, 0.25);\r
      } else if (numChildren === 2) {\r
        angleOffset = (i === 0 ? -1 : 1) * rand(0.18, spread);\r
      } else {\r
        angleOffset = (i - 1) * spread + rand(-0.1, 0.1);\r
      }\r
\r
      const childAngle = parent.angle + angleOffset;\r
      const lengthFactor = rand(0.58, 0.76);\r
      const thickFactor = rand(0.48, 0.67);\r
\r
      const ep = getBranchEnd(parent, 1, 0);\r
\r
      // Pre-compute tip dots for terminal branches only\r
      const tipDots = [];\r
      const childDepth = parent.depth + 1;\r
      if (childDepth >= MAX_DEPTH) {\r
        const count = Math.random() < 0.4 ? 2 : 1;\r
        for (let d = 0; d < count; d++) {\r
          tipDots.push({\r
            ox: rand(-2, 2),\r
            oy: rand(-2, 2),\r
            size: rand(0.8, 1.6),\r
            alpha: rand(0.08, 0.2),\r
          });\r
        }\r
      }\r
\r
      const child = {\r
        x0: ep.x,\r
        y0: ep.y,\r
        angle: childAngle,\r
        length: parent.length * lengthFactor,\r
        thickness: Math.max(0.4, parent.thickness * thickFactor),\r
        depth: childDepth,\r
        growthProgress: 0,\r
        growthSpeed: GROWTH_SPEED_BASE * rand(1.0, 1.5) * (1 + parent.depth * 0.1),\r
        children: [],\r
        spawned: false,\r
        swayPhase: rand(0, Math.PI * 2),\r
        swayAmp: 0.0018 * (parent.depth + 1) * rand(0.7, 1.3),\r
        curvature: rand(-0.04, 0.04) * (1 + parent.depth * 0.12),\r
        colorShift: rand(-12, 12),\r
        hueShift: Math.max(-1, Math.min(1, parent.hueShift + rand(-0.35, 0.35))),\r
        parent: parent,\r
        strokeSeeds: [rand(-1,1), rand(-1,1), rand(-1,1), rand(-1,1), rand(-1,1)],\r
        tipDots: tipDots,\r
      };\r
\r
      parent.children.push(child);\r
      allBranches.push(child);\r
    }\r
  }\r
\r
  // --- Sway (multi-frequency wind + mouse wind + shake) ---\r
  function getSwayAngle(branch, time) {\r
    let total = 0;\r
    let b = branch;\r
    let depth = 0;\r
    while (b) {\r
      const a = b.swayAmp;\r
      total += Math.sin(time * 0.0005 + b.swayPhase) * a;\r
      total += Math.sin(time * 0.0003 + b.swayPhase * 1.7) * a * 0.6;\r
      total += Math.sin(time * 0.00012 + b.swayPhase * 0.4) * a * 0.35;\r
      depth++;\r
      b = b.parent;\r
    }\r
    // Mouse wind: deeper branches bend more\r
    if (mouseActive) {\r
      total += windForce * 0.04 * depth;\r
    }\r
    // Shake: rapid oscillation that decays\r
    if (shakeAmount > 0.01) {\r
      total += Math.sin(time * 0.015 + branch.swayPhase * 3) * shakeAmount * 0.06 * depth;\r
    }\r
    return total;\r
  }\r
\r
  function getBranchEnd(branch, progress, time) {\r
    const sway = getSwayAngle(branch, time);\r
    const angle = branch.angle + sway;\r
    const len = branch.length * progress;\r
    const perpX = -Math.sin(angle);\r
    const perpY = Math.cos(angle);\r
    const curveOff = branch.curvature * len;\r
    return {\r
      x: branch.x0 + Math.cos(angle) * len + perpX * curveOff,\r
      y: branch.y0 + Math.sin(angle) * len + perpY * curveOff,\r
    };\r
  }\r
\r
  function recalcPositions(time) {\r
    for (const b of allBranches) {\r
      if (b.parent) {\r
        const pe = getBranchEnd(b.parent, 1, time);\r
        b.x0 = pe.x;\r
        b.y0 = pe.y;\r
      }\r
    }\r
  }\r
\r
  function updateBranches(time) {\r
    let allDone = true;\r
    for (const b of allBranches) {\r
      if (b.growthProgress < 1) {\r
        b.growthProgress = Math.min(1, b.growthProgress + b.growthSpeed);\r
        allDone = false;\r
      }\r
      // Overlapping growth: spawn children at 65%\r
      if (b.growthProgress >= 0.65 && !b.spawned) {\r
        b.spawned = true;\r
        spawnChildren(b);\r
      }\r
    }\r
    return allDone;\r
  }\r
\r
  // --- Branch drawing (multi-stroke painterly) ---\r
  function drawBranch(drawCtx, b, time) {\r
    if (b.growthProgress <= 0) return;\r
\r
    const sway = getSwayAngle(b, time);\r
    const angle = b.angle + sway;\r
    const progress = easeOutCubic(b.growthProgress);\r
    const len = b.length * progress;\r
\r
    const x1 = b.x0;\r
    const y1 = b.y0;\r
\r
    // Perpendicular direction\r
    const perpX = -Math.sin(angle);\r
    const perpY = Math.cos(angle);\r
\r
    // Cubic bezier control points with natural curvature\r
    const curveOff = b.curvature * len * 1.4;\r
    const cpx1 = x1 + Math.cos(angle) * len * 0.33 + perpX * curveOff * 0.4;\r
    const cpy1 = y1 + Math.sin(angle) * len * 0.33 + perpY * curveOff * 0.4;\r
    const cpx2 = x1 + Math.cos(angle) * len * 0.66 + perpX * curveOff * 0.85;\r
    const cpy2 = y1 + Math.sin(angle) * len * 0.66 + perpY * curveOff * 0.85;\r
    const x2 = x1 + Math.cos(angle) * len + perpX * curveOff * 0.7;\r
    const y2 = y1 + Math.sin(angle) * len + perpY * curveOff * 0.7;\r
\r
    const col = colorForDepth(b.depth, b.hueShift);\r
    // Alpha falloff at outer depths for graceful canopy edge\r
    const depthT = b.depth / MAX_DEPTH;\r
    const baseAlpha = b.depth <= 1 ? 0.95\r
                    : b.depth <= 5 ? lerp(0.92, 0.7, depthT)\r
                    : lerp(0.7, 0.35, (depthT - 0.5) * 2);\r
\r
    // Determine stroke count by depth for performance\r
    const strokeCount = b.depth < 3 ? 5 : (b.depth < 6 ? 3 : 2);\r
    const thickBase = b.thickness;\r
    const thickTaper = lerp(thickBase, thickBase * 0.3, progress);\r
\r
    for (let s = 0; s < strokeCount; s++) {\r
      // Deterministic offset from pre-computed seeds\r
      const seed = b.strokeSeeds[s] || 0;\r
      const normalizedS = strokeCount > 1 ? (s / (strokeCount - 1) - 0.5) : 0;\r
\r
      // Perpendicular offset for multi-stroke spread\r
      const offsetAmt = normalizedS * thickBase * 0.35 + seed * thickBase * 0.08;\r
      const ox = perpX * offsetAmt;\r
      const oy = perpY * offsetAmt;\r
\r
      // Color variation per stroke (darker on one side, lighter on other)\r
      const shift = normalizedS * 22 + b.colorShift * 0.3;\r
      const r = Math.max(0, Math.min(255, col.r + shift));\r
      const g = Math.max(0, Math.min(255, col.g + shift * 0.65));\r
      const bb = Math.max(0, Math.min(255, col.b + shift * 0.4));\r
\r
      // Core stroke is full opacity, flanking strokes are softer\r
      const isCore = s === Math.floor(strokeCount / 2);\r
      const alpha = baseAlpha * (isCore ? 1.0 : 0.5);\r
      const thick = thickTaper * (isCore ? 1.0 : lerp(0.65, 0.45, Math.abs(normalizedS)));\r
\r
      drawCtx.beginPath();\r
      drawCtx.moveTo(x1 + ox, y1 + oy);\r
      drawCtx.bezierCurveTo(\r
        cpx1 + ox, cpy1 + oy,\r
        cpx2 + ox, cpy2 + oy,\r
        x2 + ox, y2 + oy\r
      );\r
      drawCtx.strokeStyle = \`rgba(\${r | 0}, \${g | 0}, \${bb | 0}, \${alpha})\`;\r
      drawCtx.lineWidth = thick;\r
      drawCtx.lineCap = 'round';\r
      drawCtx.stroke();\r
    }\r
\r
    // Soft ambient glow on mid-to-deep branches\r
    if (b.depth >= 4 && b.depth < MAX_DEPTH - 1 && b.growthProgress > 0.8) {\r
      const glowAlpha = smoothstep(0.8, 1.0, b.growthProgress) * 0.06 * (b.depth / MAX_DEPTH);\r
      const glowR = Math.max(4, thickBase * 2);\r
      const grd = drawCtx.createRadialGradient(x2, y2, 0, x2, y2, glowR);\r
      grd.addColorStop(0, \`rgba(\${Math.min(255,col.r+30)|0}, \${Math.min(255,col.g+20)|0}, \${Math.min(255,col.b+15)|0}, \${glowAlpha})\`);\r
      grd.addColorStop(0.5, \`rgba(\${col.r|0}, \${col.g|0}, \${col.b|0}, \${glowAlpha * 0.25})\`);\r
      grd.addColorStop(1, \`rgba(\${col.r|0}, \${col.g|0}, \${col.b|0}, 0)\`);\r
      drawCtx.fillStyle = grd;\r
      drawCtx.beginPath();\r
      drawCtx.arc(x2, y2, glowR, 0, Math.PI * 2);\r
      drawCtx.fill();\r
    }\r
\r
    // Delicate luminous tips (inherit branch color)\r
    if (b.tipDots.length > 0 && b.growthProgress > 0.92) {\r
      const tipFade = smoothstep(0.92, 1.0, b.growthProgress);\r
      // Brighten the branch color for the tip glow\r
      const tr = Math.min(255, col.r * 1.3 + 30);\r
      const tg2 = Math.min(255, col.g * 1.3 + 25);\r
      const tb = Math.min(255, col.b * 1.2 + 20);\r
      for (const dot of b.tipDots) {\r
        const dx = x2 + dot.ox;\r
        const dy = y2 + dot.oy;\r
        const da = tipFade * dot.alpha;\r
        const ds = dot.size;\r
\r
        const tg = drawCtx.createRadialGradient(dx, dy, 0, dx, dy, ds * 2);\r
        tg.addColorStop(0, \`rgba(\${tr|0}, \${tg2|0}, \${tb|0}, \${da * 0.6})\`);\r
        tg.addColorStop(0.5, \`rgba(\${col.r|0}, \${col.g|0}, \${col.b|0}, \${da * 0.15})\`);\r
        tg.addColorStop(1, \`rgba(\${col.r|0}, \${col.g|0}, \${col.b|0}, 0)\`);\r
        drawCtx.fillStyle = tg;\r
        drawCtx.beginPath();\r
        drawCtx.arc(dx, dy, ds * 2, 0, Math.PI * 2);\r
        drawCtx.fill();\r
      }\r
    }\r
  }\r
\r
  // --- Scene ---\r
  function drawScene(time) {\r
    ctx.clearRect(0, 0, W, H);\r
\r
    // Background\r
    ctx.fillStyle = '#0a0a0a';\r
    ctx.fillRect(0, 0, W, H);\r
\r
    // Ambient canopy glow (warm halo behind tree crown)\r
    if (treeAlpha > 0.05) {\r
      const cx = W / 2, cy = H * 0.38;\r
      const canopyGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, H * 0.42);\r
      canopyGlow.addColorStop(0, \`rgba(60, 36, 12, \${0.2 * treeAlpha})\`);\r
      canopyGlow.addColorStop(0.5, \`rgba(35, 20, 8, \${0.08 * treeAlpha})\`);\r
      canopyGlow.addColorStop(1, 'rgba(10, 10, 10, 0)');\r
      ctx.fillStyle = canopyGlow;\r
      ctx.fillRect(0, 0, W, H);\r
    }\r
\r
    // Ground glow\r
    if (treeAlpha > 0.05) {\r
      const groundGrad = ctx.createRadialGradient(W / 2, H, 0, W / 2, H, H * 0.3);\r
      groundGrad.addColorStop(0, \`rgba(70, 42, 12, \${0.1 * treeAlpha})\`);\r
      groundGrad.addColorStop(1, 'rgba(10, 10, 10, 0)');\r
      ctx.fillStyle = groundGrad;\r
      ctx.fillRect(0, H * 0.55, W, H * 0.45);\r
    }\r
\r
    recalcPositions(time);\r
\r
    // Draw branches\r
    ctx.save();\r
    ctx.globalAlpha = treeAlpha;\r
    for (const b of allBranches) {\r
      drawBranch(ctx, b, time);\r
    }\r
    ctx.restore();\r
\r
    // Particles\r
    updateParticles(time);\r
    ctx.save();\r
    drawParticles(ctx, treeAlpha);\r
    ctx.restore();\r
\r
    // Vignette\r
    const vigGrad = ctx.createRadialGradient(W / 2, H / 2, W * 0.3, W / 2, H / 2, W * 0.78);\r
    vigGrad.addColorStop(0, 'rgba(10, 10, 10, 0)');\r
    vigGrad.addColorStop(1, 'rgba(4, 4, 4, 0.3)');\r
    ctx.fillStyle = vigGrad;\r
    ctx.fillRect(0, 0, W, H);\r
  }\r
\r
  // --- State machine ---\r
  function frame(time) {\r
    // Decay shake\r
    if (shakeAmount > 0.01) shakeAmount *= 0.95;\r
    else shakeAmount = 0;\r
\r
    switch (treeState) {\r
      case 'growing': {\r
        const done = updateBranches(time);\r
        drawScene(time);\r
        if (done) {\r
          treeState = 'holding';\r
          holdTimer = 0;\r
        }\r
        break;\r
      }\r
      case 'holding': {\r
        drawScene(time);\r
        holdTimer++;\r
        if (holdTimer >= HOLD_DURATION) {\r
          treeState = 'fading';\r
          fadeTimer = 0;\r
        }\r
        break;\r
      }\r
      case 'fading': {\r
        fadeTimer++;\r
        treeAlpha = Math.max(0, 1 - fadeTimer / FADE_DURATION);\r
        drawScene(time);\r
        if (fadeTimer >= FADE_DURATION) {\r
          treeState = 'waiting';\r
          waitTimer = 0;\r
        }\r
        break;\r
      }\r
      case 'waiting': {\r
        ctx.clearRect(0, 0, W, H);\r
        ctx.fillStyle = '#0a0a0a';\r
        ctx.fillRect(0, 0, W, H);\r
        waitTimer++;\r
        if (waitTimer >= WAIT_DURATION) {\r
          createTree();\r
        }\r
        break;\r
      }\r
    }\r
    if (running) requestAnimationFrame(frame);\r
  }\r
\r
  // --- Visibility pause ---\r
  let running = true;\r
  function startLoop() {\r
    if (!running) { running = true; requestAnimationFrame(frame); }\r
  }\r
\r
  document.addEventListener('visibilitychange', function() {\r
    if (document.hidden) { running = false; }\r
    else startLoop();\r
  });\r
\r
  // Mouse: move to push the tree with wind, click to shake it\r
  var mouseX = W / 2, mouseY = H / 2, mouseActive = false;\r
  var windForce = 0; // -1 to 1, based on mouse x relative to tree\r
  var shakeAmount = 0;\r
\r
  canvas.addEventListener('mousemove', function(e) {\r
    mouseX = e.clientX; mouseY = e.clientY; mouseActive = true;\r
    windForce = (mouseX - W / 2) / (W / 2); // -1 left, +1 right\r
  });\r
  canvas.addEventListener('mouseleave', function() { mouseActive = false; windForce = 0; });\r
  canvas.addEventListener('click', function() { shakeAmount = 1.0; });\r
  canvas.addEventListener('touchstart', function(e) {\r
    e.preventDefault(); mouseActive = true;\r
    mouseX = e.touches[0].clientX; mouseY = e.touches[0].clientY;\r
    windForce = (mouseX - W / 2) / (W / 2);\r
    shakeAmount = 1.0;\r
  }, { passive: false });\r
  canvas.addEventListener('touchmove', function(e) {\r
    e.preventDefault(); mouseX = e.touches[0].clientX; mouseY = e.touches[0].clientY;\r
    windForce = (mouseX - W / 2) / (W / 2);\r
  }, { passive: false });\r
  canvas.addEventListener('touchend', function() { mouseActive = false; windForce = 0; });\r
\r
  createTree();\r
  requestAnimationFrame(frame);\r
\r
  window.addEventListener('message', function(e) {\r
    if (e.data && e.data.type === 'param') {\r
      switch (e.data.name) {\r
        case 'GROWTH_SPEED_BASE': GROWTH_SPEED_BASE = e.data.value; break;\r
        case 'MAX_DEPTH': MAX_DEPTH = Math.round(e.data.value); break;\r
      }\r
    }\r
  });\r
})();\r
<\/script>\r
\r
</body>\r
</html>\r
`;var bt=Symbol.for("pv"),wt=0;function me(t,e,n,a,r,o){e||(e={});var c,s,l=e;if("ref"in l&&typeof t!="function")for(s in l={},e)s=="ref"?c=e[s]:l[s]=e[s];var _={type:t,props:l,key:n,ref:c,__k:null,__:null,__b:0,__e:null,__c:null,constructor:bt,__v:--wt,__i:-1,__u:0};return(r||o)&&(_.__source=r,_.__self=o),h.vnode&&h.vnode(_),_}var L={speed:1,size:1,particleAmount:1,opacity:1,hue:0,saturation:1,brightness:1};function F(t,e,n){return Math.min(n,Math.max(e,t))}function xt(t,e){let n=Math.max(0,Math.round(50*F(e,0,2))),a=1/F(t,.65,1.5);return Je.replace(/<script[^>]+cloudflareinsights\.com[^>]*><\/script>/gi,"").replace("</head>",`<style data-generative-tree-focus>
html, body, canvas { width: 100%; height: 100%; margin: 0; overflow: hidden; background: #0a0a0a; }
.label { display: none !important; }
</style><script data-generative-tree-controls>
(function () {
  var nativeFrame = window.requestAnimationFrame.bind(window);
  var clock = { last: null, time: null };
  window.__GENERATIVE_TREE_CONTROLS = { speed: 1, paused: false };
  window.requestAnimationFrame = function (callback) {
    return nativeFrame(function (realTime) {
      var state = window.__GENERATIVE_TREE_CONTROLS;
      if (clock.last === null) {
        clock.last = realTime;
        clock.time = realTime;
      } else {
        if (!state.paused) clock.time += (realTime - clock.last) * state.speed;
        clock.last = realTime;
      }
      callback(clock.time);
    });
  };
  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'generative-tree-controls') return;
    var next = event.data.controls || {};
    if (Number.isFinite(next.speed)) {
      window.__GENERATIVE_TREE_CONTROLS.speed = Math.max(0, Math.min(3, next.speed));
    }
    window.__GENERATIVE_TREE_CONTROLS.paused = Boolean(next.paused);
  });
})();
<\/script></head>`).replace("const PARTICLE_COUNT = 50;",`const PARTICLE_COUNT = ${n};`).replace("const _pad = parseFloat(new URLSearchParams(location.search).get('p')) || 1;",`const _pad = ${a.toFixed(4)};`).replace(`function frame(time) {
    // Decay shake`,`function frame(time) {
    if (window.__GENERATIVE_TREE_CONTROLS.paused) { requestAnimationFrame(frame); return; }

    // Decay shake`).replace("b.growthProgress = Math.min(1, b.growthProgress + b.growthSpeed);","b.growthProgress = Math.min(1, b.growthProgress + b.growthSpeed * window.__GENERATIVE_TREE_CONTROLS.speed);").replace("holdTimer++;","holdTimer += window.__GENERATIVE_TREE_CONTROLS.speed;").replace("fadeTimer++;","fadeTimer += window.__GENERATIVE_TREE_CONTROLS.speed;").replace("waitTimer++;","waitTimer += window.__GENERATIVE_TREE_CONTROLS.speed;").replace(`  createTree();
  requestAnimationFrame(frame);`,`  function startTreeWhenSized() {
    resize();
    if (W <= 0 || H <= 0) {
      requestAnimationFrame(startTreeWhenSized);
      return;
    }
    createTree();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(startTreeWhenSized);`)}function ge({speed:t=L.speed,size:e=L.size,particleAmount:n=L.particleAmount,opacity:a=L.opacity,hue:r=L.hue,saturation:o=L.saturation,brightness:c=L.brightness,className:s="",style:l}){let _=de(null),[u,g]=K(!0),[f,i]=K(()=>typeof document>"u"||!document.hidden),p=F(t,0,3),y=!u||!f||p===0,m=G(()=>xt(e,n),[n,e]),v=he(()=>{_.current?.contentWindow?.postMessage({type:"generative-tree-controls",controls:{speed:p,paused:y}},"*")},[y,p]);return B(()=>{let d=_.current;if(!d||typeof IntersectionObserver>"u")return;let w=new IntersectionObserver(([b])=>g(b?.isIntersecting??!0));return w.observe(d),()=>w.disconnect()},[]),B(()=>{if(typeof document>"u")return;let d=()=>i(!document.hidden);return document.addEventListener("visibilitychange",d),()=>document.removeEventListener("visibilitychange",d)},[]),B(()=>{v()},[v,m]),me("div",{className:`threeui-background generative-tree${s?` ${s}`:""}`,style:{background:"#0a0a0a",pointerEvents:"auto",...l},children:me("iframe",{ref:_,title:"Generative Tree background",srcDoc:m,sandbox:"allow-scripts",onLoad:v,"aria-hidden":"true",tabIndex:-1,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",border:0,background:"#0a0a0a",opacity:F(a,.05,1),filter:`hue-rotate(${F(r,-180,180)}deg) saturate(${F(o,0,2)}) brightness(${F(c,.35,1.8)})`}})})}function Ke(t){return{render:function(e){Ye(e,t)},unmount:function(){Ze(t)}}}var kt="altin-agac",Et={},Q={taban:32},Tt=t=>t===void 0||t===""?void 0:isNaN(+t)?t:+t,Qe={ton:"hue",doygunluk:"saturation",parlaklik:"brightness",hiz:"speed",mod:"mode"},St=t=>{let e=/^#?([0-9a-f]{6})$/i.exec((t||"").trim());if(!e)return;let n=parseInt(e[1],16),a=(n>>16)/255,r=(n>>8&255)/255,o=(n&255)/255,c=Math.max(a,r,o),s=c-Math.min(a,r,o);if(!(s<.04))return 60*(c===a?((r-o)/s+6)%6:c===r?(o-a)/s+2:(a-r)/s+4)},ve=matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll(`[data-animasyon="${kt}"]`).forEach(t=>{if(t.dataset.kuruldu)return;t.dataset.kuruldu="1",getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.style.overflow="hidden",Q.foto||(t.setAttribute("aria-hidden","true"),t.style.pointerEvents="none");let e={...Et},n=St(t.dataset.renk);n!==void 0&&(Q.metal?(e.tintHue=n,e.tintAmount=.8):Q.taban!==void 0&&(e.hue=(n-Q.taban+540)%360-180));for(let s in Qe){let l=Tt(t.dataset[s]);l!==void 0&&(e[Qe[s]]=l)}let a=null,r=null,o=()=>{a||ve.matches||(r=document.createElement("div"),r.style.cssText="position:absolute;inset:0;opacity:0;transition:opacity .8s",t.prepend(r),a=Ke(r),a.render(Z(ge,e)),r.querySelectorAll("iframe").forEach(s=>s.tabIndex=-1),setTimeout(()=>{r&&(r.style.opacity=1)},250))},c=()=>{a&&(a.unmount(),r.remove(),a=r=null)};new IntersectionObserver(s=>s[s.length-1].isIntersecting?o():c(),{rootMargin:"200px"}).observe(t),ve.addEventListener("change",()=>{ve.matches&&c()})});})();
