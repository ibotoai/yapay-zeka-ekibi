/* isik-halkasi: ThreeUI Community (PortalFieldCollection), MIT, github.com/MengTo/threeui */
(()=>{const s=document.createElement("style");s.textContent=".threeui-background{position:absolute;inset:0;width:100%;height:100%;overflow:hidden}.threeui-background canvas{display:block;width:100%;height:100%}";document.head.append(s)})();
(()=>{var an=Object.defineProperty;var f=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(o){throw r=[o],o}};var ye=(e,t)=>{for(var r in t)an(e,r,{get:t[r],enumerable:!0})};var E=f(()=>{});function ne(e){e&&e.parentNode&&e.remove()}function se(e,t,r){var o,n,a,s={},i=arguments.length;for(a in t)a=="key"?o=t[a]:a=="ref"&&typeof e!="function"?n=t[a]:s[a]=t[a];return i>2&&(s.children=i>3?Ue.call(arguments,2):r),fe(e,s,o,n,null)}function fe(e,t,r,o,n){var a={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:me,__v:n||++_t,__i:-1,__u:0};return!n&&b.vnode&&b.vnode(a),a}function K(e){return e.children}function Z(e,t){this.props=e,this.context=t,this.__g=0}function ie(e,t){if(t!=null){for(var r;t<e.__k.length;t++)if((r=e.__k[t])&&r.__e)return r.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&ie(e.__,e.__i+1)}function ht(e){(8&e.__g||(e.__g|=8,te.push(e),Ee++))&&He==b.debounceRendering||((He=b.debounceRendering)||queueMicrotask)(xt)}function xt(){try{for(var e,t,r,o,n,a,s,i=1;te.length;)if(b.__k&&b.__k(),te.length>i&&te.sort(vt),e=te.shift(),i=te.length,e&&8&e.__g&&(n=e.__P)&&(o=(t=e.__v).__e,a=[],s=[],(r=ae({constructor:me},t)).__v=t.__v+1,b.vnode&&b.vnode(r),Ve(n,r,t,e.__n,n.namespaceURI,32&t.__u?[o]:null,a,o||ie(t),32&t.__u,s),r.__v=t.__v,r.__.__k[r.__i]=r,kt(a,r,s),t.__=t.__e=null,r.__e!=o))for(;(r=r.__)&&r.__c&&!r.props.__P;)r.__e=null,r.__k.some(function(l){return l&&(r.__e=l.__e)})}finally{(Ee=te.length)&&(He||queueMicrotask)(xt)}}function yt(e,t,r,o,n,a,s,i,l,d,c){var h,g,u,p,w,_,v,m=o.__k||Te;for(We(t)||(t=[t]),l=un(r,t,m,l,_=t.length),h=0;h<_;h++)(u=r.__k[h])!=null&&(g=~u.__i&&m[u.__i]||Ae,u.__i=h,v=Ve(e,u,g,n,a,s,i,l,d,c),p=u.__e,(g.ref!=u.ref||8&g.__u)&&(g.ref&&qe(g.ref,null,u,g),u.ref&&c.push(u.ref,u.__c||p,u)),w=w||p,!(4&u.__u)||u.__v&&l&&l==g.__e&&typeof u.type=="function"?typeof u.type=="function"&&v!==void 0?l=v:p&&(l=p.nextSibling):l=wt(u,l,e,!g.__v),g.__&&(g.__=g.__e=null),u.__u&=-21);return r.__e=w,l}function un(e,t,r,o,n){var a,s,i,l,d,c,h,g,u,p=r.length,w=p,_=0,v=0,m=e.__k=Array(n);for(a=0;a<n;a++)(s=t[a])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=m[a]=fe(null,s):We(s)?s=m[a]=fe(K,{children:s}):s.constructor===me&&s.__b?s=m[a]=fe(s.type,s.props,s.key,s.ref,s.__v):m[a]=s,l=a+_,s.__=e,s.__b=e.__b+1,i=null,~(d=s.__i=dn(s,r,l,w))&&(w--,(i=r[d])&&(i.__u|=2)),i&&i.__v?(s.__u|=16,d==l-1?_--:d==l+1?_++:d!=l&&(d>l?_--:_++,v=1)):(~d||(n>p?_--:n<p&&_++),typeof s.type!="function"&&(s.__u|=4))):m[a]=null;if(v){for(c=[],h=[],a=0;a<n;a++)if((s=m[a])&&16&s.__u){for(_=0,g=c.length;_<g;)c[u=_+g>>1]<s.__i?_=u+1:g=u;c[_]=s.__i,h[a]=_+1}for(_=c.length;a--;)h[a]&&(h[a]==_?_--:m[a].__u|=4)}if(w)for(a=0;a<p;a++)!(i=r[a])||2&i.__u||(i.__e==o&&(o=ie(i)),Ye(i,i));return o}function wt(e,t,r,o){var n,a,s,i,l;if(typeof e.type=="function"){if(e.props.__P)return t;if(n=e.__k)for(a=0;a<n.length;a++)(s=n[a])&&(s.__=e,t=wt(s,t,r,!1));return t}for(t&&!t.parentNode&&(t=ie(e))&&!t.parentNode&&(t=null),i=e.__e,l=t;l&&l.nodeType==8;)l=l.nextSibling;for(i!=l&&(!o&&r.moveBefore&&i.parentNode?r.moveBefore(i,t):r.insertBefore(i,t||null)),t=i;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function ze(e,t){return t=t||[],e!=null&&typeof e!="boolean"&&(We(e)?e.some(function(r){ze(r,t)}):t.push(e)),t}function dn(e,t,r,o){var n,a=e.key,s=e.type,i=t[r],l=i&&!(2&i.__u);if(i===null&&a==null||l&&a==i.key&&s==i.type)return r;if(o>(l?1:0)){for(n=r-1;n>=0;n--)if((i=t[n])&&!(2&i.__u)&&a==i.key&&s==i.type)return n;for(n=r+1;n<t.length;n++)if((i=t[n])&&!(2&i.__u)&&a==i.key&&s==i.type)return n}return-1}function gt(e,t,r){r==null&&(r=""),t[0]=="-"?e.setProperty(t,r):e[t]=r}function we(e,t,r,o,n){var a,s;if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||gt(e.style,t);if(r)for(t in r)o&&r[t]===o[t]||gt(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")typeof r!="function"&&(r=null),(e.__e||(e.__e={}))[t]=r,r&&typeof o=="function"||(s=Ge[t]||(Ge[t]=pn(t)),(e.__a||(e.__a={}))[t]=$e,a=t!=(t=t.replace(bt,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),r?e.addEventListener(t,s,a):e.removeEventListener(t,s,a));else{if(n=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=r??"")}catch{}if(typeof r=="function")return;r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r)}}function pn(e){return function(t){var r=this.__e;if(r){if(r=r[e],t[Se]==null)t[Se]=$e++;else if(t[Se]<this.__a[e])return;return r(b.event?b.event(t):t)}}}function Ve(e,t,r,o,n,a,s,i,l,d){var c,h,g,u,p,w,_,v,m,y,x,R,F,k,T,z,D,G,L=t.type;if(t.constructor!==me)return null;128&r.__u&&(l=32&r.__u,c=r.__c.__z)&&(t.__u|=l,h=a=[],c.nodeType==8?i=ke(c,a):a.push(c),i=a[0]||i),(c=b.__b)&&c(t);e:if(typeof L=="function"){g=s.length;try{if(v=t.props,m=(c=L.prototype)&&c.render,y=(c=L.contextType)&&o[c.__c],x=c?y?y.props.value:c.__:o,(u=r.__c)?(t.__c=u,2&u.__g&&(u.__g|=1)):(m?t.__c=u=new L(v,x):(t.__c=u=new Z(v,x),u.constructor=L,u.render=mn),y&&y.sub(u),u.state||(u.state={}),u.__n=o,u.__g|=8,u.__h=[],u.__k=[]),m&&(u.__s||(u.__s=u.state),L.getDerivedStateFromProps&&(u.__s==u.state&&(u.__s=ae({},u.__s)),ae(u.__s,L.getDerivedStateFromProps(v,u.__s)))),p=u.props,w=u.state,u.__v=t,r.__c){if(v!==p&&m&&!L.getDerivedStateFromProps&&u.componentWillReceiveProps&&u.componentWillReceiveProps(v,x),t.__v==r.__v&&!(8&u.__g)||!(4&u.__g)&&u.shouldComponentUpdate&&u.shouldComponentUpdate(v,u.__s,x)===!1){t.__v!=r.__v&&(u.props=v,u.state=u.__s,u.__g&=-9),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(M){M&&(M.__=t)}),Te.push.apply(u.__h,u.__k),u.__k=[],u.__h.length&&s.push(u),i=ie(r);break e}u.componentWillUpdate&&u.componentWillUpdate(v,u.__s,x),m&&u.componentDidUpdate&&u.__h.push(function(){u.componentDidUpdate(p,w,_)})}else m&&!L.getDerivedStateFromProps&&u.componentWillMount&&u.componentWillMount(),m&&u.componentDidMount&&u.__h.push(u.componentDidMount);u.context=x,u.props=v,u.__P=e,u.__g&=-5,R=b.__r,F=m?1:25;do u.__g&=-9,R&&R(t),c=u.render(u.props,u.state=u.__s,u.context);while(8&u.__g&&--F);m&&(Te.push.apply(u.__h,u.__k),u.__k=[]),u.state=u.__s,u.getChildContext&&(o=ae({},o,u.getChildContext())),m&&r.__c&&u.getSnapshotBeforeUpdate&&(_=u.getSnapshotBeforeUpdate(p,w)),k=c&&c.type===K&&c.key==null?c.props.children:c,v.__P&&(c=i,n=(e=v.__P).namespaceURI,l=a=null,r.props&&r.props.__P!=e&&(r.__k.some(function(M){M&&Ye(M,M)}),r.__k=null),i=r.__k&&ie(r,0)),i=yt(e,k,t,r,o,n,a,s,i,l,d),v.__P&&(t.__e=null,i=c),t.__u&=-161,h&&h.some(ne),u.__h.length&&s.push(u),1&u.__g&&(u.__g&=-4)}catch(M){if(s.length=g,t.__v=null,l||a)if(M&&M.then){if(t.__u|=128|l,a){for(~(D=a.indexOf(i||void 0))||(D=a.length);(G=a[D-1])&&G.nodeType==8;)D--;for(;D<a.length;D++)if(G=a[D])if(a[D]=null,T){if(G==z)break}else{if(G.nodeType!=8)break;G.data.startsWith("$s")&&(z=ke(T=G))}}if(!T){for(;i&&i.nodeType==8&&i.nextSibling;)i=i.nextSibling;T=i}(c=ke(T=t.__c.__z||(t.__c.__z=T)))?(t.__e=T,i=c):t.__e=i,i=i&&i.nextSibling}else a&&a.some(ne);else t.__e=r.__e;t.__k||(t.__k=r.__k||[]),t.__k.some(function(ee){ee&&(ee.__=t)}),M&&M.then||St(t),(c=r.__c)&&c.__v!=t&&((t.__c=c).__v=t),b.__e(M,t,r)}}else i=t.__e=fn(r.__e,t,r,o,n,a,s,l,d,e);return(c=b.diffed)&&c(t),i}function ke(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var r=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))r++;else if(e.data.startsWith("/$s")&&!--r)return e}t&&t.push(e)}}function St(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(St))}function kt(e,t,r){for(var o=0;o<r.length;)qe(r[o++],r[o++],r[o++]);b.__c&&b.__c(t,e),e.some(function(n){try{e=n.__h,n.__h=[],e.some(function(a){a.call(n)})}catch(a){b.__e(a,n.__v)}})}function fn(e,t,r,o,n,a,s,i,l,d){var c,h,g,u,p,w,_,v,m=r.props||Ae,y=t.props,x=t.type;if(x=="svg"?n="http://www.w3.org/2000/svg":x=="math"?n="http://www.w3.org/1998/Math/MathML":n||(n="http://www.w3.org/1999/xhtml"),a){for(c=0;c<a.length;c++)if((p=a[c])&&(x?p.localName==x:p.nodeType==3)){e=p,a[c]=null;break}}if(!e){if(v=d.ownerDocument||document,!x)return v.createTextNode(y);e=v.createElementNS(n,x,y.is?y:d),i&&(b.__m&&b.__m(t,a),i=!1),a=null}if(x){if(d=x=="template"&&e.content||e,a=x=="textarea"&&y.defaultValue!=null?null:a&&Ue.call(d.childNodes),!i&&a)for(m={},c=0;c<e.attributes.length;c++)m[(p=e.attributes[c]).name]=p.value;for(c in m)p=m[c],c=="dangerouslySetInnerHTML"?g=p:c=="children"||c in y||c=="value"&&"defaultValue"in y||c=="checked"&&"defaultChecked"in y||we(e,c,null,p,n);for(c in y)p=y[c],c=="children"?u=p:c=="dangerouslySetInnerHTML"?h=p:c=="value"?w=p:c=="checked"?_=p:i&&typeof p!="function"||m[c]===p||we(e,c,p,m[c],n);h?(i||g&&(h.__html==g.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[]):(g&&(e.textContent=""),(x=="foreignObject"||n=="http://www.w3.org/1998/Math/MathML"&&cn.test(x))&&(n="http://www.w3.org/1999/xhtml"),yt(d,u,t,r,o,n,a,s,a?a[0]:r.__k&&ie(r,0),i,l),a&&a.some(ne)),i&&x!="textarea"||(c="value",x=="progress"&&w==null?e.removeAttribute(c):w==null||w===e[c]&&(x!="progress"||w)||we(e,c,w,m[c],n),c="checked",_!=null&&_!=e[c]&&we(e,c,_,m[c],n))}else m===y||i&&e.data==y||(e.data=y);return e}function qe(e,t,r,o){try{typeof e=="function"?t?t.__x=e(t)||1:o&&(o=o.__c||o.__e)&&(t=o.__x)&&(o.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(n){b.__e(n,r)}}function Ye(e,t,r){var o,n,a,s;if(b.unmount&&b.unmount(e),!(o=e.ref)||o.current&&o.current!=e.__e||qe(o,null,t,e),o=e.__c){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){b.__e(i,t)}o.__P=o.__n=null}if(o=e.__k)for(s=0;s<o.length;s++)o[s]&&Ye(o[s],t,typeof e.type!="function"||r&&!e.props.__P);r||((o=e.__c)&&(o=o.__z)&&(n=ke(o,a=[]))&&(o==e.__e&&a.some(ne),ne(n),ne(o)),ne(e.__e)),e.__e=e.__c=e.__=null}function mn(e,t,r){return this.constructor(e,r)}function Ke(e,t){var r,o,n,a;b.__&&b.__(e,t),t.nodeType==9&&(t=t.documentElement),o=(r=e&&32&e.__u)?null:t.__k,t.__k=fe(K,{children:[e]}),n=[],a=[],Ve(t,t.__k,o||Ae,Ae,t.namespaceURI,o?null:t.firstChild?Ue.call(t.childNodes):null,n,o?o.__e:t.firstChild,r,a),kt(n,t.__k,a),t.__k.props.children=null}var b,_t,sn,te,He,Ee,vt,Se,bt,$e,Ge,ln,me,Ae,Te,cn,We,Ue,ae,ce=f(()=>{E();me=Symbol.for("pv"),Ae={},Te=[],cn=/^m(i|n|o|s|text|space)$/,We=Array.isArray,Ue=Te.slice,ae=Object.assign;b={__e:function(e,t,r,o){for(var n,a,s;t=t.__;)if((n=t.__c)&&(t=n.__v)&&!(1&n.__g)){n.__g|=4;try{if((s=(a=n.constructor)&&a.getDerivedStateFromError)&&n.setState(a.getDerivedStateFromError(e)),n.componentDidCatch&&(n.componentDidCatch(e,o||{}),s=1),s&&8&n.__g)return void(n.__g|=2)}catch(i){e=i}}throw Ee=0,e}},_t=0,sn=function(e){return e!=null&&e.constructor===me},Z.prototype.setState=function(e,t){var r=this.__s;r&&r!=this.state||(r=this.__s=ae({},this.state)),typeof e=="function"&&(e=e(ae({},r),this.props)),e&&(ae(r,e),this.__v&&(t&&this.__k.push(t),ht(this)))},Z.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),ht(this))},Z.prototype.render=K,te=[],Ee=0,vt=function(e,t){return e.__v.__b-t.__v.__b},Se=Symbol(),bt=/(PointerCapture)$|Capture$/i,$e=0,Ge={},ln=0});function Fe(e){var t=Mt++;B.__h&&B.__h(q,t,Ce||e),Ce=0;var r=q.__H||(q.__H={__:[],__h:[]});return r.__[t]||(r.__[t]={})}function Je(e){return Ce=1,Pt(Dt,e)}function Pt(e,t,r){var o,n=Fe(2);return n.t=e,n.__c||(n.__=[r?r(t):Dt(void 0,t),function(a){var s=(n.__N||n.__)[0],i=n.t(s,a);je(s,i)||(n.__N=[i,n.__[1]],n.__c.setState({}))}],n.__c=q,q.__f||(q.__f=!0,q.shouldComponentUpdate=(o=q.shouldComponentUpdate,function(a,s,i){var l=this.__H;if(!l)return!0;var d=!1,c=this.props!=a;if(l.__.some(function(g){g.__N&&(d=!0,je(g.__[0],g.__N[0])||(c=!0))}),o){var h=o.call(this,a,s,i);return d?h||c:h}return!d||c}))),n.__}function j(e,t){var r=Fe(3);!B.__s&&It(r.__H,t)&&(r.__P=!0,r.__=e,r.u=t,q.__H.__h.push(r))}function W(e){return Ce=5,re(function(){return{current:e}},[])}function re(e,t){var r=Fe(7);return It(r.__H,t)&&(r.__=e(),r.__H=t),r.__}function Bt(){for(var e=Fe(11),t=q.__v;!e.__;){var r=t.__c||t,o=r.__m||!t.__&&(r.__m=["P0",0]);o&&(e.__=o[0]+"-"+o[1]++),t=t.__}return e.__}function Ot(e){for(var t,r=[],o=function(){try{he(t)}catch(n){e?B.__e(n,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw n},r.push(t))}};t=Re.shift();)o();Re=r}function hn(){var e;do for(Ot(1);e=Nt.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(he),t.__h.some(Xe),t.__h=[]}catch(r){t.__h=[],B.__e(r,e.__v)}}while(Re.length)}function gn(e){var t=function(){clearTimeout(r),Ft&&cancelAnimationFrame(o),setTimeout(e)},r=setTimeout(t,35),o=Ft&&requestAnimationFrame(t)}function Lt(e){e!=1&&Et==B.requestAnimationFrame||((Et=B.requestAnimationFrame)||gn)(hn)}function he(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function Xe(e){e.__c=e.__()}function It(e,t){return!e||e.length!=t.length||t.some(function(r,o){return!je(r,e[o])})}function Dt(e,t){return typeof t=="function"?t(e):t}var Mt,q,Et,je,Ce,Nt,Re,B,At,Tt,Ct,Rt,Ft,Ze=f(()=>{E();ce();je=Object.is,Ce=0,Nt=[],Re=[],B=b,At=B.__r,Tt=B.diffed,Ct=B.__c,Rt=B.unmount;B.__k=Ot,B.__r=function(e){At&&At(e);var t=e.__c,r=t.__H;r&&(q==t?t.__h=[]:(r.__h.some(he),r.__h.some(Xe)),r.__h=[],r.__.some(function(o){o.__N&&(o.__=o.__N),o.u=o.__N=void 0})),q=t,Mt=0},B.diffed=function(e){Tt&&Tt(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Lt(Nt.push(t)),t.__H.__.some(function(r){r.u&&(r.__H=r.u)})),q=null},B.__c=function(e,t){t.some(function(r){try{r.__h.some(he),r.__h=r.__h.filter(function(o){return!o.__||Xe(o)})}catch(o){r.__h=[function(){throw o}]}}),Ct&&Ct(e,t)},B.unmount=function(e){Rt&&Rt(e);var t,r,o=e.__c;o&&o.__H&&(o.__H.__.some(function(n){try{if(n.__P&&n.__c){if(r===void 0){for(r=e.__;r&&(!r.__c||!r.__c.__P);)r=r.__;r=r&&r.__c}n.__P=r,Lt(Re.push(n))}else he(n)}catch(a){t=a}}),o.__H=void 0,t&&B.__e(t,o.__v))};Ft=typeof requestAnimationFrame=="function"});function $t(e,t,r){return t.__k==null&&(t.textContent=""),Ke(e,t),typeof r=="function"&&r(),e?e.__c:null}function Wt(e,t,r){if(e){var o=e.__c&&e.__c.__H;o&&(o.__.forEach(function(n){n.__P!=null&&(typeof n.__c=="function"&&n.__c(),n.__c=n.__H=void 0)}),o.__h=e.__c.__h=[]),typeof e.type=="string"&&(e.__u|=8),(e=Qe({constructor:An},e)).__c!=null&&(e.__c.__P==r&&(e.__c.__P=t),e.__c.__g|=4,e.__c=e.ref=null),e.__k=e.__k&&e.__k.map(function(n){return Wt(n,t,r)})}return e}function Ut(e,t,r){return e&&r&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(o){return Ut(o,t,r)}),e.__c&&e.__c.__P==t&&(e.__e&&r.appendChild(e.__e),e.__c.__g|=4,e.__c.__P=r)),e}function Tn(){function e(){this.__u=0,this.i=null,this.__b=null}return(function(){var t=b.__e;b.__e=function(o,n,a,s){if(o&&o.then){for(var i,l=n;l=l.__;)if((i=l.__c)&&i.__c)return a&&!a.__c&&(n.__c.__H=void 0),i.__c(o,n)}t(o,n,a,s)};var r=b.unmount;b.unmount=function(o){var n=o.__c;n&&n.__R&&n.__R(),r&&r(o)}})(),(e.prototype=new Z).__c=function(t,r){var o=this,n=r.__c;this.i==null&&(this.i=[]),this.i.push(n);var a=!1,s=function(){!a&&o.__P&&(a=!0,n.__R=null,l())};n.__R=s;var i=n.__P;n.__P=null;var l=function(){if(!--o.__u){if(o.state.__a){var d=o.state.__a;o.__v.__k[0]=Ut(d,d.__c.__P,d.__c.__O)}var c;for(o.setState({__a:o.__b=null});c=o.i.pop();)c.__n&&(c.__P=i,c.forceUpdate())}};this.__u++||32&r.__u||this.setState({__a:this.__b=this.__v.__k[0]}),t.then(s,s)},e.prototype.componentWillUnmount=function(){this.i=[],this.state.__a&&(this.__v.__k[0]=this.state.__a)},e.prototype.render=function(t,r){if(this.__m||(this.__m=[Bt(),0]),this.__b){if(this.__v.__k){var o=document.createElement("div"),n=this.__v.__k[0].__c;this.__v.__k[0]=Wt(this.__b,o,n.__O=n.__P)}this.__b=null}return[se(K,null,r.__a?null:t.children),r.__a&&se(K,null,t.fallback)]},e}function de(e){var t,r,o,n=null;function a(s){if(t||(t=e()).then(function(i){i&&(n=i.default||i),o=!0},function(i){r=i,o=!0}),r)throw r;if(!o)throw t;return n?se(n,s):null}return a.displayName="Lazy",a}function zt(e){return!!e.__k&&(Ke(null,e),!0)}var Qe,bn,xn,yn,wn,Sn,kn,Ht,En,Gt,An,ue,oe=f(()=>{E();ce();ce();Ze();Ze();Qe=Object.assign,bn=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/,xn=Symbol.for("react.element"),yn=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,wn=/[A-Z0-9]/g,Sn=typeof document<"u",kn=function(e){return/fil|che|rad/.test(e)};Z.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(Z.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});Ht=b.event;b.event=function(e){return Ht&&(e=Ht(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};En={configurable:!0,get:function(){return this.class}},Gt=b.vnode;b.vnode=function(e){if(typeof e.type=="string")(function(o){var n=o.props,a=o.type,s={},i=a.indexOf("-")==-1;for(var l in n){var d=n[l];if(!(l=="value"&&"defaultValue"in n&&d==null||Sn&&l=="children"&&a=="noscript"||l=="class"||l=="className")){if(l=="style"&&d&&d.constructor==Object){var c=void 0;for(var h in d)typeof d[h]!="number"||bn.test(h)||(c||(c=d=Qe({},d)),d[h]+="px")}else if(l=="defaultValue"&&"value"in n&&n.value==null)l="value";else if(l=="download"&&d===!0)d="";else if(l=="translate"&&d==="no")d=!1;else if(l[0]=="o"&&l[1]=="n"){var g=l.toLowerCase();g=="ondoubleclick"?l="ondblclick":g!="onchange"||a!="input"&&a!="textarea"||kn(n.type)?g=="onfocus"?l="onfocusin":g=="onblur"&&(l="onfocusout"):g=l="oninput",g=="oninput"&&s[l=g]&&(l="oninputCapture")}else i&&l!="children"&&yn.test(l)?l=l.replace(wn,"-$&").toLowerCase():d===null&&(d=void 0);s[l]=d}}a=="select"&&(function(u,p){var w=p.defaultValue!=null?p.defaultValue:p.multiple&&Array.isArray(p.value)?p.value:null;w!=null&&(p.value=ze(u.children).forEach(function(_){_.props.selected=p.multiple?w.indexOf(_.props.value)!=-1:w==_.props.value}))})(n,s),n.class&&!n.className?(s.class=n.class,Object.defineProperty(s,"className",En)):n.className&&(s.class=s.className=n.className),o.props=s})(e);else if(typeof e.type=="function"&&("ref"in e.props&&"prototype"in e.type&&e.type.prototype.render&&(e.ref=e.props.ref,delete e.props.ref),e.type.defaultProps)){var t=Qe({},e.props);for(var r in e.type.defaultProps)t[r]===void 0&&(t[r]=e.type.defaultProps[r]);e.props=t}e.ref&&!("ref"in e.props)&&Object.defineProperty(e.props,"ref",{value:e.ref,configurable:!0,writable:!0}),e.$$typeof=xn,Gt&&Gt(e)};An=Symbol.for("pv");ue=Tn()});function A(e,t,r,o,n,a){t||(t={});var s,i,l=t;if("ref"in l&&typeof e!="function")for(i in l={},t)i=="ref"?s=t[i]:l[i]=t[i];var d={type:e,props:l,key:r,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Cn,__v:--Rn,__i:-1,__u:0};return(n||a)&&(d.__source=n,d.__self=a),b.vnode&&b.vnode(d),d}var Cn,Rn,X=f(()=>{E();ce();ce();Cn=Symbol.for("pv"),Rn=0});var qt,Vt=f(()=>{qt=""});var Kt,Yt=f(()=>{Kt=""});var Xt,jt=f(()=>{Xt=""});var Zt,Jt=f(()=>{Zt=""});var er,Qt=f(()=>{er=`<!DOCTYPE html>\r
<html lang="en">\r
<head><script>window.gsap=window.ScrollTrigger=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==="then"?undefined:window.gsap,apply:()=>window.gsap})<\/script>\r
    <meta charset="UTF-8">\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0">\r
    <title>AEON // Portal</title>\r
    \r
    \r
    \r
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"><\/script>\r
    \r
    \r
\r
    \r
</head>\r
<body style="\r
    --bg-base: #020202; \r
    --bg-surface-1: rgba(255, 255, 255, 0.015); \r
    --bg-surface-2: rgba(255, 255, 255, 0.04); \r
    --bg-surface-3: rgba(255, 255, 255, 0.08);\r
    --text-primary: #F4F4F5; \r
    --text-secondary: #A3A3A3; \r
    --text-accent: #020202; \r
    --text-tech: #666666;\r
    --bg-accent: #F4F4F5; \r
    --bg-accent-active: #22C55E;\r
    --border-glow: rgba(255, 255, 255, 0.08);\r
    --glow-color: 255, 255, 255;\r
    background-color: var(--bg-base); \r
    color: var(--text-primary);\r
    transition: background-color 0.8s cubic-bezier(0.16, 1, 0.3, 1), color 0.8s cubic-bezier(0.16, 1, 0.3, 1);\r
" class="font-['Inter'] min-h-screen overflow-hidden flex items-center justify-center antialiased selection:bg-[var(--bg-surface-3)] selection:text-[var(--text-primary)]">\r
\r
    <!-- Ambient Background -->\r
    <div id="webgl-container" class="absolute inset-0 z-0 pointer-events-none opacity-80 mix-blend-screen"></div>\r
\r
    <!-- Structural Framing -->\r
    <div class="fixed inset-4 lg:inset-8 pointer-events-none z-0 border border-[var(--border-glow)] hidden lg:block transition-colors duration-700">\r
        <!-- Corner Registration Marks -->\r
        <div class="absolute -top-[1px] -left-[1px] w-3 h-3 border-t border-l border-[var(--text-secondary)] transition-colors duration-500"></div>\r
        <div class="absolute -top-[1px] -right-[1px] w-3 h-3 border-t border-r border-[var(--text-secondary)] transition-colors duration-500"></div>\r
        <div class="absolute -bottom-[1px] -left-[1px] w-3 h-3 border-b border-l border-[var(--text-secondary)] transition-colors duration-500"></div>\r
        <div class="absolute -bottom-[1px] -right-[1px] w-3 h-3 border-b border-r border-[var(--text-secondary)] transition-colors duration-500"></div>\r
        \r
        <!-- Precision Grid Lines -->\r
        <div class="absolute top-0 bottom-0 left-1/3 w-[1px] bg-gradient-to-b from-transparent via-[var(--border-glow)] to-transparent opacity-20"></div>\r
        <div class="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--border-glow)] to-transparent opacity-10"></div>\r
    </div>\r
\r
    <!-- Interface Controls -->\r
    <div class="absolute top-6 lg:top-12 right-6 lg:right-12 z-20 flex items-center gap-6">\r
        <div class="font-['JetBrains_Mono'] text-xs text-[var(--text-tech)] tracking-widest uppercase transition-colors duration-500 hidden sm:block">SYS-2.9</div>\r
        <button id="themeToggleBtn" class="h-8 px-4 border border-[var(--border-glow)] bg-[var(--bg-surface-1)] hover:bg-[var(--bg-surface-2)] text-[var(--text-primary)] backdrop-blur-md flex items-center gap-2 transition-all duration-300 text-xs font-light tracking-wide rounded-sm">\r
            \r
            <span id="themeText">DARK</span>\r
        </button>\r
    </div>\r
\r
    <!-- Metadata Labels -->\r
    <div class="absolute top-12 left-8 lg:top-16 lg:left-16 z-10 font-['JetBrains_Mono'] text-xs tracking-widest text-[var(--text-tech)] uppercase transition-colors duration-500 hidden sm:block">\r
        NEURAL.NET // ACTIVE\r
    </div>\r
    <div style="transform: translateY(-50%) rotate(90deg); transform-origin: center right;" class="absolute top-1/2 right-8 lg:right-12 z-10 font-['JetBrains_Mono'] text-xs tracking-widest text-[var(--text-tech)] uppercase flex items-center gap-4 transition-colors duration-500 hidden xl:flex">\r
        <span class="opacity-40">[</span>\r
        <span>PRT</span>\r
        <span class="opacity-40">=</span>\r
        <span>ECHO-9</span>\r
        <span class="opacity-40">]</span>\r
    </div>\r
\r
    <!-- Remixed Layout: Typographic Hero + Interactive Section -->\r
    <div class="relative z-10 w-full max-w-[1440px] min-h-screen flex flex-col lg:flex-row items-center justify-center lg:justify-between px-6 lg:px-24 py-24 gap-16 lg:gap-8">\r
        \r
        <!-- Hero Section -->\r
        <div class="w-full lg:w-1/2 flex flex-col gap-6 lg:pr-12">\r
            <div class="font-['JetBrains_Mono'] text-xs text-[var(--text-secondary)] tracking-widest uppercase flex items-center gap-3">\r
                <div class="w-1.5 h-1.5 rounded-full bg-[var(--bg-accent-active)] animate-pulse"></div>\r
                <span class="block overflow-hidden"><span class="block masked-word translate-y-full opacity-0">Authorization Pending</span></span>\r
            </div>\r
            \r
            <h1 class="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tighter font-extralight leading-[0.95] text-[var(--text-primary)] uppercase">\r
                <span class="block overflow-hidden pb-2"><span class="block masked-word translate-y-full opacity-0">Establish</span></span>\r
                <span class="block overflow-hidden pb-2"><span class="block masked-word translate-y-full opacity-0">Connection</span></span>\r
            </h1>\r
            \r
            <p class="text-sm lg:text-base font-extralight text-[var(--text-secondary)] leading-relaxed max-w-md mt-4">\r
                <span class="block overflow-hidden"><span class="block masked-word translate-y-full opacity-0">Restricted network sector. Verify your identity via biometric uplink to access the centralized mainframe and quantum datasets.</span></span>\r
            </p>\r
        </div>\r
\r
        <!-- Second Section (Interactive Card) -->\r
        <div class="w-full max-w-[420px] lg:w-1/2 flex justify-center lg:justify-end">\r
            \r
            <!-- Structural Shell with Gradient Border -->\r
            <div class="relative w-full rounded-sm p-[1px] bg-gradient-to-br from-[var(--border-glow)] via-transparent to-[var(--border-glow)] group">\r
                \r
                <div class="w-full rounded-sm bg-[var(--bg-surface-1)] backdrop-blur-2xl p-8 lg:p-10 flex flex-col gap-8 transition-colors duration-500 shadow-2xl shadow-black/40">\r
                    \r
                    <!-- Card Header -->\r
                    <div class="flex flex-col gap-2">\r
                        <div class="font-['JetBrains_Mono'] text-xs text-[var(--text-primary)] border border-[var(--border-glow)] bg-[var(--bg-surface-2)] px-3 py-1 self-start mb-2 tracking-widest uppercase rounded-sm transition-colors duration-500">IDENTITY.CHECK</div>\r
                        <h2 class="text-2xl tracking-tight font-light text-[var(--text-primary)]">\r
                            <span class="block overflow-hidden"><span class="block masked-word translate-y-full opacity-0">Authentication</span></span>\r
                        </h2>\r
                    </div>\r
\r
                    <!-- Alternate Methods Grid -->\r
                    <div class="grid grid-cols-3 gap-3">\r
                        <button class="h-12 rounded-sm bg-[var(--bg-surface-2)] hover:bg-[var(--text-primary)] text-[var(--text-primary)] hover:text-[var(--text-accent)] flex items-center justify-center transition-all duration-300 border border-[var(--border-glow)] group/btn" aria-label="Biometric Scan">\r
                            \r
                        </button>\r
                        <button class="h-12 rounded-sm bg-[var(--bg-surface-2)] hover:bg-[var(--text-primary)] text-[var(--text-primary)] hover:text-[var(--text-accent)] flex items-center justify-center transition-all duration-300 border border-[var(--border-glow)] group/btn" aria-label="Hardware Token">\r
                            \r
                        </button>\r
                        <button class="h-12 rounded-sm bg-[var(--bg-surface-2)] hover:bg-[var(--text-primary)] text-[var(--text-primary)] hover:text-[var(--text-accent)] flex items-center justify-center transition-all duration-300 border border-[var(--border-glow)] group/btn" aria-label="Neural Passkey">\r
                            \r
                        </button>\r
                    </div>\r
\r
                    <!-- Divider -->\r
                    <div class="flex items-center gap-4 text-[var(--text-tech)] font-['JetBrains_Mono'] text-xs tracking-widest uppercase">\r
                        <div class="flex-1 h-[1px] bg-[var(--border-glow)] transition-colors duration-500"></div>\r
                        <span>FALLBACK PROTOCOL</span>\r
                        <div class="flex-1 h-[1px] bg-[var(--border-glow)] transition-colors duration-500"></div>\r
                    </div>\r
\r
                    <!-- Input Fields -->\r
                    <div class="flex flex-col gap-5">\r
                        <div class="relative flex flex-col gap-2">\r
                            <label class="font-['JetBrains_Mono'] text-xs font-light text-[var(--text-secondary)] uppercase tracking-widest transition-colors duration-500">AGENT_ALIAS</label>\r
                            <input type="text" placeholder="agent.name@aeon.net" autocomplete="username" class="w-full px-4 h-12 border border-[var(--border-glow)] outline-none rounded-sm bg-[var(--bg-surface-1)] text-[var(--text-primary)] font-['Inter'] text-sm transition-all duration-300 focus:bg-[var(--bg-surface-2)] focus:border-[var(--text-secondary)] placeholder-[var(--text-tech)] font-light">\r
                        </div>\r
                        <div class="relative flex flex-col gap-2">\r
                            <label class="font-['JetBrains_Mono'] text-xs font-light text-[var(--text-secondary)] uppercase tracking-widest transition-colors duration-500">ACCESS_CODE</label>\r
                            <input type="password" placeholder="••••••••••••" autocomplete="current-password" class="w-full px-4 h-12 border border-[var(--border-glow)] outline-none rounded-sm bg-[var(--bg-surface-1)] text-[var(--text-primary)] font-['Inter'] text-sm transition-all duration-300 focus:bg-[var(--bg-surface-2)] focus:border-[var(--text-secondary)] placeholder-[var(--text-tech)] font-light">\r
                        </div>\r
                    </div>\r
\r
                    <!-- Primary Action -->\r
                    <button class="h-14 mt-4 rounded-sm bg-[var(--bg-accent)] text-[var(--text-accent)] font-medium text-xs tracking-widest uppercase flex items-center justify-center gap-3 transition-all duration-500 hover:bg-[var(--bg-accent-active)] hover:text-white group/submit relative overflow-hidden">\r
                        <span class="relative z-10 flex items-center gap-2">\r
                            INITIATE LINK \r
                            \r
                        </span>\r
                    </button>\r
\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
\r
    <script>\r
        // GSAP Masked Reveal Directive\r
        document.addEventListener("DOMContentLoaded", () => {\r
            gsap.registerPlugin(ScrollTrigger);\r
            \r
            gsap.to(".masked-word", {\r
                y: "0%",\r
                opacity: 1,\r
                duration: 1.2,\r
                ease: "power4.out",\r
                stagger: 0.1,\r
                delay: 0.1\r
            });\r
        });\r
\r
        // Theme Toggling Logic\r
        const body = document.body;\r
        const themeBtn = document.getElementById('themeToggleBtn');\r
        const themeIcon = document.getElementById('themeIcon');\r
        const themeText = document.getElementById('themeText');\r
        let isDark = true;\r
\r
        const themes = {\r
            dark: {\r
                '--bg-base': '#020202',\r
                '--bg-surface-1': 'rgba(255, 255, 255, 0.015)',\r
                '--bg-surface-2': 'rgba(255, 255, 255, 0.04)',\r
                '--bg-surface-3': 'rgba(255, 255, 255, 0.08)',\r
                '--text-primary': '#F4F4F5',\r
                '--text-secondary': '#A3A3A3',\r
                '--text-accent': '#020202',\r
                '--text-tech': '#666666',\r
                '--bg-accent': '#F4F4F5',\r
                '--bg-accent-active': '#22C55E',\r
                '--border-glow': 'rgba(255, 255, 255, 0.08)',\r
                '--glow-color': '255, 255, 255',\r
                shaderCore: '#FFFFFF',\r
                shaderFringe: '#1e3a8a'\r
            },\r
            light: {\r
                '--bg-base': '#F4F4F5',\r
                '--bg-surface-1': 'rgba(0, 0, 0, 0.02)',\r
                '--bg-surface-2': 'rgba(0, 0, 0, 0.05)',\r
                '--bg-surface-3': 'rgba(0, 0, 0, 0.1)',\r
                '--text-primary': '#020202',\r
                '--text-secondary': '#666666',\r
                '--text-accent': '#FFFFFF',\r
                '--text-tech': '#A3A3A3',\r
                '--bg-accent': '#020202',\r
                '--bg-accent-active': '#16A34A',\r
                '--border-glow': 'rgba(0, 0, 0, 0.08)',\r
                '--glow-color': '0, 0, 0',\r
                shaderCore: '#020202',\r
                shaderFringe: '#94a3b8'\r
            }\r
        };\r
\r
        themeBtn.addEventListener('click', () => {\r
            isDark = !isDark;\r
            const currentTheme = isDark ? themes.dark : themes.light;\r
\r
            for (const [key, value] of Object.entries(currentTheme)) {\r
                if (key.startsWith('--')) {\r
                    body.style.setProperty(key, value);\r
                }\r
            }\r
\r
            if (isDark) {\r
                themeIcon.setAttribute('icon', 'solar:moon-linear');\r
                themeText.textContent = 'DARK';\r
            } else {\r
                themeIcon.setAttribute('icon', 'solar:sun-linear');\r
                themeText.textContent = 'LIGHT';\r
            }\r
\r
            if (typeof material !== 'undefined') {\r
                material.uniforms.u_colorCore.value = new THREE.Color(currentTheme.shaderCore);\r
                material.uniforms.u_colorFringe.value = new THREE.Color(currentTheme.shaderFringe);\r
                material.uniforms.u_isLightMode.value = isDark ? 0.0 : 1.0;\r
            }\r
        });\r
\r
        // Ambient WebGL Background\r
        const container = document.getElementById('webgl-container');\r
        const scene = new THREE.Scene();\r
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);\r
        camera.position.z = 1;\r
\r
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });\r
        renderer.setSize(window.innerWidth, window.innerHeight);\r
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));\r
        container.appendChild(renderer.domElement);\r
\r
        const geometry = new THREE.PlaneGeometry(2, 2);\r
\r
        const vertexShader = \`\r
            varying vec2 vUv;\r
            void main() {\r
                vUv = uv;\r
                gl_Position = vec4(position, 1.0);\r
            }\r
        \`;\r
\r
        const fragmentShader = \`\r
            uniform float u_time;\r
            uniform vec2 u_resolution;\r
            uniform vec2 u_mouse;\r
            uniform vec3 u_colorCore;\r
            uniform vec3 u_colorFringe;\r
            uniform float u_isLightMode;\r
            varying vec2 vUv;\r
\r
            vec2 hash( vec2 p ) {\r
                p = vec2( dot(p,vec2(127.1,311.7)), dot(p,vec2(269.5,183.3)) );\r
                return -1.0 + 2.0*fract(sin(p)*43758.5453123);\r
            }\r
            float noise( in vec2 p ) {\r
                const float K1 = 0.366025404;\r
                const float K2 = 0.211324865;\r
                vec2 i = floor( p + (p.x+p.y)*K1 );\r
                vec2 a = p - i + (i.x+i.y)*K2;\r
                vec2 o = (a.x>a.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);\r
                vec2 b = a - o + K2;\r
                vec2 c = a - 1.0 + 2.0*K2;\r
                vec3 h = max( 0.5-vec3(dot(a,a), dot(b,b), dot(c,c) ), 0.0 );\r
                vec3 n = h*h*h*h*vec3( dot(a,hash(i+0.0)), dot(b,hash(i+o)), dot(c,hash(i+1.0)));\r
                return dot( n, vec3(70.0) );\r
            }\r
\r
            float sdArc(vec2 p, vec2 center, float radius, float width, float warp) {\r
                p.y += sin(p.x * 2.0 + u_time * 0.3) * warp;\r
                p.x += noise(p * 1.5 + u_time * 0.1) * (warp * 0.8);\r
                float d = length(p - center) - radius;\r
                return abs(d) - width;\r
            }\r
\r
            void main() {\r
                vec2 uv = gl_FragCoord.xy / u_resolution.xy;\r
                vec2 st = uv;\r
                st.x *= u_resolution.x / u_resolution.y;\r
                \r
                vec2 mouseOffset = (u_mouse - 0.5) * 0.05;\r
                st += mouseOffset;\r
\r
                // Center organic form behind the content area\r
                vec2 center = vec2(0.5, 0.5);\r
                \r
                float d1 = sdArc(st, center, 0.6, 0.02, 0.15);\r
                float d2 = sdArc(st, center, 0.65, 0.06, 0.2);\r
                \r
                float coreGlow = exp(-d1 * 30.0);\r
                float fringeGlow = exp(-d2 * 10.0);\r
                float wash = smoothstep(1.5, -0.5, length(st - center)) * 0.15;\r
\r
                vec3 finalColor = vec3(0.0);\r
                finalColor += u_colorCore * coreGlow;\r
                finalColor += u_colorFringe * fringeGlow;\r
                finalColor += u_colorFringe * wash * (sin(u_time * 0.5) * 0.2 + 0.8);\r
\r
                float alpha = clamp(coreGlow + fringeGlow + wash, 0.0, 1.0);\r
                finalColor = vec3(1.0) - exp(-finalColor * 1.5);\r
                \r
                if(u_isLightMode > 0.5) {\r
                    alpha = clamp((coreGlow * 1.2 + fringeGlow + wash * 0.4), 0.0, 0.4);\r
                }\r
\r
                gl_FragColor = vec4(finalColor, alpha * 0.6);\r
            }\r
        \`;\r
\r
        const material = new THREE.ShaderMaterial({\r
            vertexShader,\r
            fragmentShader,\r
            uniforms: {\r
                u_time: { value: 0.0 },\r
                u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },\r
                u_mouse: { value: new THREE.Vector2(0.5, 0.5) },\r
                u_colorCore: { value: new THREE.Color(themes.dark.shaderCore) },\r
                u_colorFringe: { value: new THREE.Color(themes.dark.shaderFringe) },\r
                u_isLightMode: { value: 0.0 }\r
            },\r
            transparent: true,\r
            blending: THREE.AdditiveBlending \r
        });\r
\r
        const mesh = new THREE.Mesh(geometry, material);\r
        scene.add(mesh);\r
\r
        let targetMouse = new THREE.Vector2(0.5, 0.5);\r
        document.addEventListener('mousemove', (e) => {\r
            targetMouse.x = e.clientX / window.innerWidth;\r
            targetMouse.y = 1.0 - (e.clientY / window.innerHeight); \r
        });\r
\r
        const clock = new THREE.Clock();\r
        function animate() {\r
            requestAnimationFrame(animate);\r
            material.uniforms.u_time.value = clock.getElapsedTime();\r
            material.uniforms.u_mouse.value.lerp(targetMouse, 0.03);\r
            renderer.render(scene, camera);\r
        }\r
        animate();\r
\r
        window.addEventListener('resize', () => {\r
            const width = window.innerWidth;\r
            const height = window.innerHeight;\r
            renderer.setSize(width, height);\r
            material.uniforms.u_resolution.value.set(width, height);\r
        });\r
    <\/script>\r
</body>\r
</html>`});var rr,tr=f(()=>{rr=""});var nr,or=f(()=>{nr=""});var Le,ar=f(()=>{Le=""});var sr,ir=f(()=>{sr=""});var cr,lr=f(()=>{cr=""});var dr,ur=f(()=>{dr=""});var fr,pr=f(()=>{fr=""});var hr,mr=f(()=>{hr=""});var _r,gr=f(()=>{_r=""});var br,vr=f(()=>{br=""});var yr,xr=f(()=>{yr=""});var Sr,wr=f(()=>{Sr=""});var Er,kr=f(()=>{Er=""});var rt={};ye(rt,{AmberHalftone:()=>na,ConnectivityGraph:()=>ua,ConstellationField:()=>Zn,DIAGNOSTICS_PANEL_DEFAULTS:()=>Fr,DefenseLines:()=>fa,DiagnosticsPanel:()=>aa,FlowField:()=>oa,FluxVortex:()=>ta,GatewayFlow:()=>ca,InterfaceLines:()=>da,MatrixField:()=>la,NEUFORM_BATCH_DEFAULTS:()=>I,OverrideGrid:()=>ma,ParticleDrift:()=>Qn,ParticleNetwork:()=>ea,PortalField:()=>ra,SignalParticles:()=>ia,SkeuomorphicToggle:()=>sa,TopoField:()=>ha,WireframeForms:()=>pa});function J(e,t,r){return Math.min(r,Math.max(t,e))}function H(e,t,r=1){return Math.max(r,Math.round(e*t))}function Kn(e){return e==="cylinders"||e==="sphere"?e:"cube"}function Q(e,t=3){let r=Number(e).toFixed(t);return r.includes(".")?r:`${r}.0`}function jn(e,t="dark"){return e==null?t:e==="light"||e===1||e==="1"?"light":"dark"}function Ar(){if(typeof document>"u"||typeof window>"u")return"dark";let e=document.documentElement,t=e.dataset.scheme??e.dataset.theme;return t==="light"||t==="dark"?t:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function Xn(e){let[t,r]=Je(Ar);return j(()=>{if(!e||typeof document>"u"||typeof window>"u")return;let o=document.documentElement,n=window.matchMedia("(prefers-color-scheme: dark)"),a=()=>r(Ar()),s=new MutationObserver(a);return s.observe(o,{attributes:!0,attributeFilter:["data-scheme","data-theme"]}),n.addEventListener("change",a),a(),()=>{s.disconnect(),n.removeEventListener("change",a)}},[e]),t}function Cr(e,t){return typeof e=="function"?e(t):e}function tt(e,{mode:t}){let r=e.replaceAll("time += 0.015;","time += 0.015 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return t==="light"&&(r=r.replaceAll("ctx.fillStyle = '#020804';",`ctx.fillStyle = '${U}';`).replaceAll("rgba(52,211,153,","rgba(4,120,87,")),r}function Jn(e,t){let r=t.mode,o=Cr(e.background,r),n=JSON.stringify(e.targets).replace(/</g,"\\u003c"),a=JSON.stringify({mode:r,speed:t.speed,size:t.size,gap:t.gap,length:t.length,density:t.density,strokeWidth:t.strokeWidth,opacity:t.opacity}).replace(/</g,"\\u003c"),s=e.patch?e.patch(e.source,{variant:t.variant,size:t.size,gap:t.gap,length:t.length,density:t.density,strokeWidth:t.strokeWidth,mode:r}):e.source,i=`<style data-threeui-focus>
html, body { width: 100% !important; height: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: ${o} !important; }
body { position: relative !important; display: flex !important; align-items: center !important; justify-content: center !important; }
body > * { visibility: hidden !important; }
body[data-threeui-ready] > [data-threeui-role] { visibility: visible !important; }
[data-threeui-residual] { display: none !important; }
[data-threeui-role="background"] { position: fixed !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; z-index: 0 !important; opacity: 1 !important; pointer-events: none !important; }
[data-threeui-role="ui"] { position: relative !important; z-index: 1 !important; width: min(calc(100% - 32px), var(--threeui-target-width, 1040px)) !important; max-width: none !important; max-height: calc(100% - 32px) !important; margin: auto !important; overflow: auto !important; opacity: 1 !important; transform: none !important; filter: none !important; flex: none !important; box-sizing: border-box !important; }
${e.focusCss??""}
</style>`,l=`<script data-threeui-controls>
(function () {
  var controls = ${a};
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
<\/script>`,d=`<script data-threeui-focus>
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
    if (window.__SF_APPLY_CONTROLS) window.__SF_APPLY_CONTROLS();
    requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
  }
  function scheduleIsolation() { setTimeout(isolate, 100); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleIsolation, { once: true });
  else scheduleIsolation();
  window.addEventListener('load', isolate, { once: true });
})();
<\/script>`;return s.replace(/<head([^>]*)>/i,`<head$1>${l}${i}`).replace(/<\/body>/i,`${d}</body>`)}function Rr({definition:e,variant:t="cube",mode:r,speed:o=I.speed,size:n=I.size,gap:a=I.gap,length:s=I.length,density:i=I.density,strokeWidth:l=I.strokeWidth,opacity:d=I.opacity,hue:c=I.hue,saturation:h=I.saturation,brightness:g=I.brightness,className:u,style:p}){let w=W(null),_=r??e.defaultMode??I.mode,v=Xn(_==="auto"),m=_==="auto"?v:jn(_,I.mode),y=Cr(e.background,m),x=J(o,0,3),R=J(n,.05,200),F=J(a,0,64),k=J(s,.35,2.5),T=J(i,.25,2.5),z=J(l,.25,8),D=J(d,.05,1),G=J(c,-180,180),L=J(h,0,2),M=J(g,.35,1.65),ee=re(()=>Jn(e,{variant:t,mode:m,speed:I.speed,size:R,gap:F,length:k,density:T,strokeWidth:z,opacity:I.opacity}),[e,m,T,F,k,R,z,t]);j(()=>{let be=w.current?.contentWindow;be&&be.postMessage({type:"threeui-controls",controls:{mode:m,speed:x,size:R,gap:F,length:k,density:T,strokeWidth:z,opacity:D}},"*")},[m,T,F,k,D,R,x,z,ee]);let ve=G===0&&L===1&&M===1?void 0:`hue-rotate(${G}deg) saturate(${L}) brightness(${M})`;return A("iframe",{ref:w,className:u,title:e.title,srcDoc:ee,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:y,filter:ve,...p}})}function O(e){return function(r){return A(Rr,{...r,definition:e})}}function aa({variant:e=Fr.variant,...t}){let r=Tr[e]??Tr.layers;return A(Rr,{...t,definition:r})}var I,U,et,N,Zn,Qn,ea,ta,ra,oa,na,Tr,Fr,ia,sa,la,ca,ua,da,pa,fa,ma,ha,ot=f(()=>{"use strict";E();oe();Vt();Yt();jt();Jt();Qt();tr();or();ar();ir();lr();ur();pr();mr();gr();vr();xr();wr();kr();X();I={mode:"dark",speed:1,size:1,gap:2,length:1,density:1,strokeWidth:1,opacity:1,hue:0,saturation:1,brightness:1},U="#eef1f6";et=`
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
`;N={constellationField:{title:"Constellation Field",source:qt,supportsMode:!0,background:e=>e==="light"?U:"#070914",targets:[{selector:"#constellationCanvas",role:"background"}],patch(e,{size:t,length:r,density:o,strokeWidth:n,mode:a}){let s=e.replace("const LINK = 160;",`const LINK = ${Math.round(160*r)};`).replace("const MAX_NODES = window.innerWidth < 768 ? 40 : 85;",`const MAX_NODES = window.innerWidth < 768 ? ${H(40,o,8)} : ${H(85,o,12)};`).replace("radius: Math.random() * 2.4 + 1.8",`radius: (Math.random() * 2.4 + 1.8) * ${t}`).replace("ctx.lineWidth = 1;",`ctx.lineWidth = ${Number(Math.max(.25,n).toFixed(2))};`).replace("node.x += node.vx;","node.x += node.vx * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("node.y += node.vy;","node.y += node.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return a==="light"&&(s=s.replace("ctx.strokeStyle = '#E6C879';","ctx.strokeStyle = '#8B6914';").replace("ctx.fillStyle = '#E6C879';","ctx.fillStyle = '#8B6914';")),s}},particleDrift:{title:"Particle Drift",source:Kt,supportsMode:!0,background:e=>e==="light"?U:"#030509",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:r,density:o,mode:n}){let a=Math.round(120*r),s=n==="light"?.22:.15,i=e.replace("Array.from({ length: 90 })",`Array.from({ length: ${H(90,o,12)} })`).replace("Array.from({ length: 25 })",`Array.from({ length: ${H(25,o,4)} })`).replace("length: Math.random() * 100 + 50,",`length: (Math.random() * 100 + 50) * ${r},`).replace("n.y += n.vy; // Slow drift","n.y += n.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1); // Slow drift").replace("b.y -= b.speed;","b.y -= b.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("if(d < 120) {",`if(d < ${a}) {`).replace("0.15 * (1 - d/120)",`${s} * (1 - d/${a})`).replace("ctx.lineWidth = 1.5;",`ctx.lineWidth = ${Number((1.5*t).toFixed(2))};`);return n==="light"&&(i=i.replaceAll("rgba(96, 165, 250,","rgba(37, 99, 235,").replaceAll("rgba(156, 163, 175,","rgba(36, 48, 68,").replace("ctx.fillStyle = dist < 180 ? '#60A5FA' : 'rgba(36, 48, 68, 0.4)';","ctx.fillStyle = dist < 180 ? '#2563EB' : 'rgba(36, 48, 68, 0.55)';")),i}},particleNetwork:{title:"Particle Network",source:Xt,supportsMode:!0,background:e=>e==="light"?U:"#05070d",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:r,density:o,mode:n}){let a=e.replace("const particleCount = 200;",`const particleCount = ${H(200,o,40)};`).replace("this.length = Math.random() * 2 + 0.5;",`this.length = (Math.random() * 2 + 0.5) * ${r};`).replace("this.z -= this.speed;","this.z -= this.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("const fov = 300;",`const fov = ${Math.round(300/Math.max(.4,t))};`);return n==="light"&&(a=a.replace("ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';","ctx.fillStyle = 'rgba(238, 241, 246, 0.55)';").replace("const hue = Math.random() > 0.5 ? '200, 220, 255' : '106, 157, 237';","const hue = Math.random() > 0.5 ? '36, 48, 68' : '37, 99, 235';")),a}},fluxVortex:{title:"Flux Vortex",source:Zt,background:"#050505",targets:[{selector:"#webgl-canvas",role:"background"}],patch(e,{size:t,density:r}){return e.replace("const vortexCount = 9500;",`const vortexCount = ${H(9500,r,1200)};`).replace("const particlesCount = 300;",`const particlesCount = ${H(300,r,40)};`).replace("size: 0.006, // Smaller dots requested",`size: ${Number((.006*t).toFixed(4))}, // Smaller dots requested`).replace("size: 0.008,",`size: ${Number((.008*t).toFixed(4))},`)}},portalField:{title:"Portal Field",source:er,background:"#05060a",targets:[{selector:"#webgl-container",role:"background"}],patch(e,{size:t,length:r}){return e.replace("float d1 = sdArc(st, center, 0.6, 0.02, 0.15);",`float d1 = sdArc(st, center, ${Q(.6*r,3)}, ${Q(.02*t,4)}, 0.15);`).replace("float d2 = sdArc(st, center, 0.65, 0.06, 0.2);",`float d2 = sdArc(st, center, ${Q(.65*r,3)}, ${Q(.06*t,4)}, 0.2);`)}},flowField:{title:"Flow Field",source:rr,background:"#0a0a0a",targets:[{selector:"#canvas",role:"background"}],patch(e,{size:t,length:r,density:o}){return e.replace(/<script defer src="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js[^>]*><\/script>/,"").replace("const PARTICLE_COUNT = 2500;",`const PARTICLE_COUNT = ${H(2500,o,300)};`).replace("let NOISE_SCALE = 0.0025;",`let NOISE_SCALE = ${Number((.0025/r).toFixed(6))};`).replace("time += 0.0008;","time += 0.0008 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("let vx = Math.cos(angle) * p.speed * SPEED;","let vx = Math.cos(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("let vy = Math.sin(angle) * p.speed * SPEED;","let vy = Math.sin(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("ctx.lineWidth = p.size;",`ctx.lineWidth = p.size * ${Number(t.toFixed(3))};`)}},amberHalftone:{title:"Amber Halftone",source:nr,supportsMode:!0,background:e=>e==="light"?U:"#0A0A0A",targets:[{selector:"#webgl-halftone",role:"background"}],patch(e,{size:t,length:r,density:o,mode:n}){let a=Number((.085/Math.max(.25,o)).toFixed(4)),s=Math.max(12,Math.ceil(2.8/a)),i=Number((9*t).toFixed(2)),l=Number((6*r).toFixed(2)),d=e.replace("const gridSize = 20;",`const gridSize = ${s};`).replace("positions.push(x * 0.15, y * 0.15, 0);",`positions.push(x * ${a}, y * ${a}, 0);`).replace("float animatedScale = scale * (sin(dist * 6.0 - time * 2.5) * 0.5 + 0.5);",`float animatedScale = scale * (sin(dist * ${Q(l,2)} - time * 2.5) * 0.5 + 0.5);`).replace("gl_PointSize = animatedScale * 5.0;",`gl_PointSize = animatedScale * ${Q(i,2)};`).replace("material.uniforms.time.value = clock.getElapsedTime();","material.uniforms.time.value = clock.getElapsedTime() * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return n==="light"&&(d=d.replace("renderer.setClearColor(0x0A0A0A, 1);","renderer.setClearColor(0xeef1f6, 1);").replace("color1: { value: new THREE.Color(0xFBBF24) },","color1: { value: new THREE.Color(0xB45309) },").replace("color2: { value: new THREE.Color(0xFFFFFF) }","color2: { value: new THREE.Color(0x1a1f2a) }")),d}},diagnosticsLayers:{title:"Layered Planes",source:Le,supportsMode:!0,background:e=>e==="light"?U:"#020804",targets:[{selector:"#main-container article:nth-of-type(1) .flex-grow",role:"ui",width:"360px"}],focusCss:et,patch:tt},diagnosticsNodes:{title:"Node Cubes",source:Le,supportsMode:!0,background:e=>e==="light"?U:"#020804",targets:[{selector:"#main-container article:nth-of-type(2) .flex-grow",role:"ui",width:"360px"}],focusCss:et,patch:tt},diagnosticsFlow:{title:"Flowing Mesh",source:Le,supportsMode:!0,background:e=>e==="light"?U:"#020804",targets:[{selector:"#main-container article:nth-of-type(3) .flex-grow",role:"ui",width:"360px"}],focusCss:et,patch:tt},signalParticles:{title:"Signal Particles",source:sr,supportsMode:!0,background:e=>e==="light"?U:"#0a0a0a",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:r,mode:o}){let n=e.replace("const spacing = 16;",`const spacing = ${Math.max(6,Math.round(16/Math.max(.35,r)))};`).replace("const dotRadius = 1.5;",`const dotRadius = ${Number((1.5*t).toFixed(2))};`).replace("time += 0.02;","time += 0.02 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return o==="light"&&(n=n.replace("ctx.fillStyle = '#3b82f6'; // Blue highlight","ctx.fillStyle = '#1d4ed8'; // Blue highlight").replace("ctx.fillStyle = '#8b5cf6'; // Purple highlight","ctx.fillStyle = '#5b21b6'; // Purple highlight").replace("ctx.fillStyle = `rgba(148, 163, 184, ${alpha})`;","ctx.fillStyle = `rgba(36, 48, 68, ${alpha})`;")),n}},skeuomorphicToggle:{title:"Skeuomorphic Toggle",source:cr,supportsMode:!0,defaultMode:"auto",background:e=>e==="light"?"#f8fafc":"#0b1220",targets:[{selector:"#skeuomorphic-toggle",role:"ui",width:"192px"}],focusCss:`
#skeuomorphic-toggle {
  width: 12rem !important;
  height: 4rem !important;
  margin: auto !important;
  overflow: visible !important;
  max-height: none !important;
}
`,patch(e,{mode:t}){return t!=="dark"?e:e.replace("var ON_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px), linear-gradient(180deg, #dbeafe 0%, #93c5fd 100%)';","var ON_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.035) 2px, rgba(255,255,255,0.035) 4px), linear-gradient(180deg, #1e3a8a 0%, #172554 100%)';").replace("var OFF_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px), linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 100%)';","var OFF_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.025) 2px, rgba(255,255,255,0.025) 4px), linear-gradient(180deg, #1e293b 0%, #0f172a 100%)';").replace("var ON_SHADOW = 'inset 0 4px 8px rgba(0,0,0,0.1), inset 0 -2px 4px rgba(255,255,255,0.7), 0 0 0 6px rgba(239, 246, 255, 0.8), 0 0 25px 5px rgba(96, 165, 250, 0.4)';","var ON_SHADOW = 'inset 0 5px 10px rgba(0,0,0,0.52), inset 0 -2px 4px rgba(147,197,253,0.24), 0 0 0 6px rgba(15,23,42,0.96), 0 0 26px 5px rgba(59,130,246,0.42)';").replace("var OFF_SHADOW = 'inset 0 4px 8px rgba(0,0,0,0.12), inset 0 -2px 4px rgba(255,255,255,0.55), 0 0 0 6px rgba(241, 245, 249, 0.9), 0 0 18px 2px rgba(148, 163, 184, 0.25)';","var OFF_SHADOW = 'inset 0 5px 10px rgba(0,0,0,0.56), inset 0 -2px 4px rgba(148,163,184,0.12), 0 0 0 6px rgba(15,23,42,0.96), 0 0 18px 2px rgba(30,64,175,0.2)';").replace("var ON_BORDER = '#60a5fa';","var ON_BORDER = '#3b82f6';").replace("var OFF_BORDER = '#94a3b8';","var OFF_BORDER = '#334155';").replace("background: linear-gradient(180deg, #ffffff 0%, #f4f8ff 100%);","background: linear-gradient(180deg, #e2e8f0 0%, #94a3b8 100%);").replace("border: 1px solid #e0edfa;","border: 1px solid #64748b;")}},matrixField:{title:"Matrix Field",source:dr,background:"#000000",targets:[{selector:"#glcanvas",role:"background"}],patch(e,{size:t,length:r}){return e.replace("float intensity = 0.006;",`float intensity = ${Q(.006*t*r,5)};`)}},gatewayFlow:{title:"Gateway Flow",source:fr,supportsMode:!0,background:e=>e==="light"?U:"#000000",targets:[{selector:"#flow-canvas",role:"background"}],patch(e,{size:t,density:r,mode:o}){let n=e.replace("const numPaths = 80;",`const numPaths = ${H(80,r,12)};`).replace("p.t += p.speed;","p.t += p.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 1.2;",`ctx.lineWidth = ${Number((1.2*t).toFixed(2))};`);return o==="light"&&(n=n.replace("ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';","ctx.strokeStyle = 'rgba(26, 31, 42, 0.4)';").replace("ctx.fillStyle = `rgba(255, 255, 255, 0.7)`;","ctx.fillStyle = `rgba(26, 31, 42, 0.75)`;")),n}},connectivityGraph:{title:"Connectivity Graph",source:hr,supportsMode:!0,defaultMode:"light",background:e=>e==="light"?"#c4d9ef":"#0a1220",targets:[{selector:"#networkCanvas",role:"background"}],patch(e,{size:t,length:r,density:o,mode:n}){let a=e.replace("const particleCount = window.innerWidth < 768 ? 150 : 400;",`const particleCount = window.innerWidth < 768 ? ${H(150,o,30)} : ${H(400,o,60)};`).replace("this.maxLength = 20 + Math.random() * 180;",`this.maxLength = (20 + Math.random() * 180) * ${r};`).replace("this.distance += this.speed;","this.distance += this.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 0.5 + (distRatio * 2);",`ctx.lineWidth = (0.5 + (distRatio * 2)) * ${t};`);return n==="dark"&&(a=a.replace("const lightness = 15 + (distRatio * 35);","const lightness = 58 + (distRatio * 28);").replace("const tailColor = `hsla(${hue}, 90%, ${Math.max(5, lightness - 15)}%, ${this.alpha * 0.05})`;","const tailColor = `hsla(${hue}, 90%, ${Math.max(40, lightness - 15)}%, ${this.alpha * 0.08})`;")),a}},interfaceLines:{title:"Interface Lines",source:_r,supportsMode:!0,background:e=>e==="light"?U:"#050505",targets:[{selector:"#bg-canvas",role:"background"}],patch(e,{size:t,length:r,density:o,mode:n}){let a=Math.round(120*r),s=e.replace("const numParticles = window.innerWidth < 640 ? 30 : 70;",`const numParticles = window.innerWidth < 640 ? ${H(30,o,8)} : ${H(70,o,12)};`).replace("p.x += p.vx;","p.x += p.vx * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("p.y += p.vy;","p.y += p.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("if (dist < 120)",`if (dist < ${a})`).replace("ctx.lineWidth = 1;",`ctx.lineWidth = ${Number((1*t).toFixed(2))};`);return n==="light"?s=s.replace("ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 + (1 - dist / 120) * 0.42})`;",`ctx.strokeStyle = \`rgba(26, 31, 42, \${0.28 + (1 - dist / ${a}) * 0.42})\`;`).replace("ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';","ctx.fillStyle = 'rgba(26, 31, 42, 0.85)';"):s=s.replace("ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 + (1 - dist / 120) * 0.42})`;",`ctx.strokeStyle = \`rgba(255, 255, 255, \${0.28 + (1 - dist / ${a}) * 0.42})\`;`),s}},wireframeForms:{title:"Wireframe Forms",source:br,supportsMode:!0,background:e=>e==="light"?U:"#050505",targets:[{selector:"main",role:"ui",width:"1040px"}],focusCss:`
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
`,patch(e,{variant:t,size:r,length:o,mode:n}){let a=Kn(t),s={cube:"<!-- Section 01: Hypercube -->",cylinders:"<!-- Section 02: Logic Cylinders -->",sphere:"<!-- Section 03: Esoteric Sphere -->"}[a],i=e.replace(`${s}
        <div class="group`,`${s}
        <div data-wireframe-selected="${a}" class="group`).replace("this.angleY += 0.005;","this.angleY += 0.005 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("this.angleX += 0.002;","this.angleX += 0.002 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("const s = 80;",`const s = ${Math.round(80*o)};`).replace("const r = 70;",`const r = ${Math.round(70*o)};`).replace("const s = 50; ",`const s = ${Math.round(50*o)}; `).replace("this.ctx.lineWidth = 0.8;",`this.ctx.lineWidth = ${Number((.8*r).toFixed(2))};`);return n==="light"&&(i=i.replace("this.ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.4})`;","this.ctx.strokeStyle = `rgba(26, 31, 42, ${alpha * 0.45})`;").replace("this.ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;","this.ctx.fillStyle = `rgba(26, 31, 42, ${alpha})`;")),i}},defenseLines:{title:"Defense Lines",source:yr,supportsMode:!0,background:e=>e==="light"?"#f4ecec":"#120303",targets:[{selector:"#bg-canvas",role:"background"}],patch(e,{size:t,length:r,density:o,mode:n}){let a=e.replace("const particleCount = window.innerWidth < 768 ? 40 : 100;",`const particleCount = window.innerWidth < 768 ? ${H(40,o,8)} : ${H(100,o,16)};`).replace("baseLength: Math.random() * 80 + 20,",`baseLength: (Math.random() * 80 + 20) * ${r},`).replace("p.y -= p.speedY * 1.5 * (1 + centerProximity * 0.5);","p.y -= p.speedY * 1.5 * (1 + centerProximity * 0.5) * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 0.5;",`ctx.lineWidth = ${Number((.5*t).toFixed(2))};`);return n==="light"&&(a=a.replaceAll("rgba(220, 38, 38, 0)","rgba(153, 27, 27, 0)").replace("grad.addColorStop(0.5, `rgba(255, ${38 + brightness}, ${38 + brightness}, ${currentOpacity})`);","grad.addColorStop(0.5, `rgba(185, ${20 + brightness * 0.55}, ${20 + brightness * 0.55}, ${currentOpacity})`);")),a}},overrideGrid:{title:"Override Grid",source:Sr,supportsMode:!0,background:e=>e==="light"?U:"#050505",targets:[{selector:"#grid-canvas",role:"background"}],patch(e,{size:t,gap:r,mode:o}){let n=Math.max(8,Math.round(t)),a=Math.max(0,Math.round(r)),s=e.replace("const blockSize = 48;",`const blockSize = ${n};`).replace("const blockGap = 2;",`const blockGap = ${a};`).replace("time += 0.04;","time += 0.04 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return o==="light"&&(s=s.replace("ctx.fillStyle = `rgba(249, 115, 22, ${alpha})`;","ctx.fillStyle = `rgba(194, 65, 12, ${alpha * 1.35})`;")),s}},topoField:{title:"Topo Field",source:Er,supportsMode:!0,background:e=>e==="light"?U:"#000000",targets:[{selector:"#topo-canvas",role:"background"}],patch(e,{length:t,density:r,mode:o}){let n=e.replace("float noiseScale = 1.4;",`float noiseScale = ${Q(1.4*t,3)};`).replace("float numBands = 10.0;",`float numBands = ${Q(10*r,2)};`);return o==="light"&&(n=n.replace("gridLines = clamp(gridLines, 0.0, 1.0) * 0.12;","gridLines = clamp(gridLines, 0.0, 1.0) * 0.55;").replace("float topoLines = smoothstep(0.02, 0.00, triangleWave) * 0.45;","float topoLines = smoothstep(0.03, 0.00, triangleWave) * 0.95;").replace(`vec3 color = vec3(0.0);
                    color += vec3(1.0) * gridLines;
                    color += vec3(1.0) * topoLines;`,`vec3 paper = vec3(0.933, 0.945, 0.965);
                    vec3 ink = vec3(0.12, 0.14, 0.18);
                    float lines = clamp(gridLines + topoLines, 0.0, 1.0);
                    vec3 color = mix(paper, ink, lines);`)),n}}};Zn=O(N.constellationField),Qn=O(N.particleDrift),ea=O(N.particleNetwork),ta=O(N.fluxVortex),ra=O(N.portalField),oa=O(N.flowField),na=O(N.amberHalftone),Tr={layers:N.diagnosticsLayers,nodes:N.diagnosticsNodes,flow:N.diagnosticsFlow},Fr={...I,variant:"layers"};ia=O(N.signalParticles),sa=O(N.skeuomorphicToggle),la=O(N.matrixField),ca=O(N.gatewayFlow),ua=O(N.connectivityGraph),da=O(N.interfaceLines),pa=O(N.wireframeForms),fa=O(N.defenseLines),ma=O(N.overrideGrid),ha=O(N.topoField)});var Mr,Lr=f(()=>{Mr=""});var Pr,Nr=f(()=>{Pr=""});var Or,Br=f(()=>{Or=""});var Dr,Ir=f(()=>{Dr=""});var Gr,Hr=f(()=>{Gr=""});var Wr,$r=f(()=>{Wr=""});var zr,Ur=f(()=>{zr=""});var qr,Vr=f(()=>{qr=""});var Kr,Yr=f(()=>{Kr=""});var Xr,jr=f(()=>{Xr=""});var Zr,Jr=f(()=>{Zr=""});var eo,Qr=f(()=>{eo=""});var ro,to=f(()=>{ro=""});var no,oo=f(()=>{no=""});var io,ao=f(()=>{io=""});var lo,so=f(()=>{lo=""});var uo,co=f(()=>{uo=""});var fo,po=f(()=>{fo=""});var ho,mo=f(()=>{ho=""});var _o,go=f(()=>{_o=""});var bo,vo=f(()=>{bo=""});var ge,xo=f(()=>{ge=""});var wo,yo=f(()=>{wo=""});var ko,So=f(()=>{ko=""});var Ao,Eo=f(()=>{Ao=""});var Co,To=f(()=>{Co=""});var Fo,Ro=f(()=>{Fo=""});var Mo,Lo=f(()=>{Mo=""});var Go={};ye(Go,{AudioWordmark:()=>Ti,CloudField:()=>Fi,DataField:()=>Li,DimensionalField:()=>Ri,DotBorderButton:()=>vi,ExpanseField:()=>ii,FloatingDotsCta:()=>gi,GALLERY_HEADING_DEFAULTS:()=>Be,GALLERY_HEADING_FONTS:()=>Pe,GALLERY_HEADING_VARIANTS:()=>Ne,GALLERY_HEADING_WEIGHTS:()=>Po,GalleryHeading:()=>Ho,GenerateButton:()=>wi,GlassmorphismCta:()=>yi,GradientBeamCta:()=>ki,GradientCollection:()=>Ci,GradientCta:()=>bi,GradientPillButton:()=>Si,IgnitionButton:()=>ui,InductionButton:()=>di,LaunchButton:()=>_i,LogicCoreField:()=>ci,NEUFORM_ISOLATED_DEFAULTS:()=>le,PERFORMANCE_GAUGES_DEFAULTS:()=>Io,ParticleWordmark:()=>Ai,PerformanceGauges:()=>li,PlasmaButton:()=>pi,SlidingTextCta:()=>hi,SpinningBorderButton:()=>xi,StarPortal:()=>si,TactileButton:()=>fi,ThinkingButton:()=>Do,ThreeUIIntro:()=>Ei,TopologyField:()=>Mi,UploadingButton:()=>mi,VoidField:()=>Ni});function qa(e,t){let r=t==="light"?"#f4f7fb":"#111318",o=t==="light"?["#60a5fa","#3b82f6","#2563eb"]:["#2563eb","#1d4ed8","#1e40af"];return e.replace("<title>Uploading — glowing border microinteraction</title>","<title>Thinking — glowing border microinteraction</title>").replace("<style>",`<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300&display=swap" rel="stylesheet">
<style>`).replaceAll("#1d1d1d",r).replace("var word = 'Uploading'","var word = 'Thinking'").replace(`var FONT = '300 100px -apple-system, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Inter, system-ui, "Segoe UI", Roboto, sans-serif';`,`var FONT = '300 100px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';`).replace(`      if(glyphs[i].ch === 'g') doubleStoreyG(c);
      else{`,"      {").replace("grd.addColorStop(0, '#2e3242');",`grd.addColorStop(0, '${o[0]}');`).replace("grd.addColorStop(0.55, '#2b2f3c');",`grd.addColorStop(0.55, '${o[1]}');`).replace("grd.addColorStop(1, '#272c36');",`grd.addColorStop(1, '${o[2]}');`).replaceAll("rgb(83,92,135)","rgb(219,234,254)").replaceAll("rgb(97,106,150)","rgb(239,246,255)").replace("rgb(133,141,189)","rgb(255,255,255)").replace("  var CX = 1024 - 22, CY = 1024 + 11.5;   /* button centre in the source recording */",`  var SCL = 0.49;                          /* hero button -> normal button */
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
    label(ctx, ph);`)}function Ya(e,t){return t!=="dark"?e:e.replace("from-black/10 via-black/20 to-black/10","from-white/[0.16] via-white/[0.07] to-white/[0.16]").replace("text-black/60","text-white/70").replace("text-slate-600","text-slate-200").replace('stroke="#666"','stroke="#e5e7eb"').replace("hover:bg-slate-50","hover:bg-white/10")}function Ka(e,t){return t!=="light"?e:e.replaceAll("#fffa","#111a").replaceAll("#fffd","#111d").replaceAll("#fff4","#1114").replaceAll("#fff3","#1113").replaceAll("#fff2","#1112")}function Bo(e,t,r){let o=t==="light"?"#f4f7fb":"#000000",n=t==="light"?r.ink.light:r.ink.dark,a=Pe[r.type.font];return e.replace("<title>New Grainient Collection Added — motion</title>",`<title>${r.title} — motion</title>`).replace("html,body{margin:0;height:100%;background:#000;overflow:hidden}",`html,body{margin:0;height:100%;background:${o};overflow:hidden}`).replace("axis: 25.5,",`axis: ${r.axis},`).replace("phase: 93",`phase: ${r.phase}`).replace("  tile: 346,            /* tile side in ring units (R = a)               */",`  tile: 346,            /* tile width in ring units (R = a)              */
  aspect: 0.75,         /* tile height / width — a 4:3 landscape crop    */`).replace("  roundRectPath(ctx, TS, TS, TS*RING.radius);","  roundRectPath(ctx, TS, TS*RING.aspect, TS*RING.aspect*RING.radius);").replace(`var CAP = 142;          /* headline cap height */
var SMALL = 22;         /* small-label cap height */`,`var HEAD_CAP = 142;     /* authored headline cap height */
var HEAD_MID = 1093;    /* authored vertical centre of the two-line block */
var HEAD_SIZE = ${r.type.headlineSize};   /* headline size multiplier */
var HEAD_WEIGHT = '${r.type.weight}'; /* headline weight */
var HEAD_TRACK = ${r.type.tracking};   /* headline tracking, in cap heights */
var HEAD_STYLE = '${r.field}';
var HEAD_SHADOW = '${n[2]}';  /* riso: the plate under the ink */
var HEAD_GHOST = ['#ff2f6d','#00e6ff'];  /* glitch: the two channel ghosts */
var PLATES = ${JSON.stringify(r.palette)};
var FIELD = '${r.field}';       /* which painter shades the plates */
var EASE = ${r.motion.ease};        /* seconds for the orbit to reach hover speed */
var SPRING = ${r.motion.spring?1:0}, SPRING_K = 26, SPRING_D = 5.7;`).replace(`var SANS = '"Helvetica Neue",Helvetica,"Inter",Arial,system-ui,sans-serif';`,`var SANS = '${a}';`).replace("{ s:'NEW GRAINIENT',    top:930,  w:1370, fill:'#d0d0d0' }",`{ s:'${r.headline[0]}', top:930,  w:${r.headlineWidths[0]}, fill:'${n[0]}' }`).replace("{ s:'COLLECTION ADDED', top:1114, w:1775, fill:'#ffffff' }",`{ s:'${r.headline[1]}', top:1114, w:${r.headlineWidths[1]}, fill:'${n[1]}' }`).replace(' * Tile artwork — eleven grainy gradient "wallpapers"'," * Tile artwork — twelve flat plates under a procedural noise field").replace(Ja,ti).replace(Za,`    /* each field painter lays its own grain, at the weight its style wants */
    front.push(c);`).replace("y.fillStyle = 'rgba(6,8,18,0.75)';","y.fillStyle = 'rgba(10,12,24,0.45)';").replace(Xa,ei).replace(ja,`function buildLabels(){
  /* the launch poster's corner marks and flanking notes are dropped; the
     layer stays so the compositing order below is untouched */
  labelLayer = mkc(1,1);
}

function resize`).replace("var spin = (t/DUR)*Math.PI*2;",`var spin = (t/DUR)*Math.PI*2*${r.direction};`).replace(`ctx.fillStyle = '#000';
  ctx.fillRect(0,0,W,H);`,`ctx.fillStyle = '${o}';
  ctx.fillRect(0,0,W,H);`).replace(Qa,ri)}function oi(e,t){let r=t==="light"?"[[8, 10, 15], [40, 48, 62], [85, 96, 116]]":"[[255, 255, 255], [226, 232, 240], [191, 205, 225]]";return e.replace("<title>Epilude — Footer</title>","<title>Shaders Particle Wordmark</title>").replace("aspect-ratio: 8.541554959785524;","aspect-ratio: 5.333333333333333;").replace(/var WORDMARK =[\s\S]*?"<\/svg>";/,`var WORDMARK = ${JSON.stringify(Va)};`).replace("var PALETTE = [[255, 255, 255], [226, 232, 240], [191, 205, 225]];",`var PALETTE = ${r};`).replace("a: 0.04 + 0.95 * band * Math.pow(flake, 1.8)","a: 0.14 + 0.86 * band * Math.pow(flake, 1.8)")}function ni(e,t){let r=t==="light"?"#f4f7fb":"#000",o=t==="light"?"#172033":"#E8EEE9",n=t==="light"?"#536076":"#c9d4cc",a=t==="light"?"#315efb":"#7080ff";return e.replace("<title>Supreme Radio — Graphic Identity</title>","<title>ThreeUI — Audio Wordmark</title>").replaceAll("supreme radio","ThreeUI").replaceAll("#EA3927",a).replaceAll("#E8EEE9",o).replaceAll("#E3EDE5",o).replaceAll("#c9d4cc",n).replaceAll("#000",r).replace("var DUR = 20;","var DUR = 4.7;")}function Me(e,t,r){return Math.min(r,Math.max(t,e))}function Oo(e,t){return e.theme?.[`${t}Background`]??e.background}function ai(e,t){let r=Oo(e,t),o=e.theme?.invertBackground===!0&&e.theme.nativeMode!==t,n=e.transformSource?.(e.source,t)??e.source,a=JSON.stringify(e.targets).replace(/</g,"\\u003c"),s=JSON.stringify(e.hiddenTargets??[]).replace(/</g,"\\u003c"),i=JSON.stringify(e.introWordmark??null).replace(/</g,"\\u003c"),l=JSON.stringify(t),d=o?"filter: invert(1) hue-rotate(180deg) saturate(.92) brightness(1.02) !important;":"",c=e.introWordmark?`${e.introWordmark.sceneSelector} .tx { font-size: ${e.introWordmark.fontSize}px !important; }`:"",h=`<style data-threeui-focus>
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
</style>`,g=`<script data-threeui-focus>
(function () {
  document.documentElement.dataset.sfMode = ${l};
  var isolated = false;
  function isolate() {
    if (isolated) return;
    var specs = ${a};
    var hiddenSelectors = ${s};
    var introWordmark = ${i};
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
<\/script>`;return n.replace(/<\/head>/i,`${h}</head>`).replace(/<\/body>/i,`${g}</body>`)}function nt({definition:e,mode:t=le.mode,hue:r=le.hue,saturation:o=le.saturation,brightness:n=le.brightness,runtime:a,trackPointerHover:s,className:i,style:l}){let d=W(null),c=t==="light"?"light":"dark",h=Oo(e,c),g=re(()=>ai(e,c),[e,c]),u=Me(r,-180,180),p=Me(o,0,2),w=Me(n,.35,1.65),_=u===0&&p===1&&w===1?void 0:`hue-rotate(${u}deg) saturate(${p}) brightness(${w})`;j(()=>{let m=d.current;if(!s||!m)return;let y=!1,x=()=>{y&&(y=!1,m.contentWindow?.postMessage({threeuiRuntime:{hover:0}},"*"))},R=k=>{k.source===m.contentWindow&&k.data?.threeuiPointerOver&&(y=!0)},F=k=>{if(!y)return;let T=m.getBoundingClientRect();(k.clientX<T.left||k.clientX>T.right||k.clientY<T.top||k.clientY>T.bottom)&&x()};return window.addEventListener("message",R),window.addEventListener("pointermove",F,!0),m.addEventListener("pointerleave",x),document.addEventListener("mouseleave",x),window.addEventListener("blur",x),()=>{window.removeEventListener("message",R),window.removeEventListener("pointermove",F,!0),m.removeEventListener("pointerleave",x),document.removeEventListener("mouseleave",x),window.removeEventListener("blur",x)}},[s]);let v=a?JSON.stringify(a):null;return j(()=>{let m=d.current;if(!m||!v)return;let y=()=>m.contentWindow?.postMessage({threeuiRuntime:JSON.parse(v)},"*");return y(),m.addEventListener("load",y),()=>m.removeEventListener("load",y)},[v,g]),A("iframe",{ref:d,className:i,"data-mode":c,title:e.title,srcDoc:g,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:h,filter:_,...l}})}function C(e){return function(r){return A(nt,{...r,definition:e})}}function li({variant:e=Io.variant,...t}){let r=No[e]??No.tachometer;return A(nt,{...t,definition:r})}function Ho({variant:e=Be.variant,font:t,weight:r,headlineSize:o,...n}){let a=Ne[e]??Ne[Be.variant],s=re(()=>({...S.galleryHeading,title:`${a.title} canvas animation`,transformSource:(l,d)=>Bo(l,d,a)}),[a]),i=re(()=>{let l=a.type,d=r&&Po.includes(r)?r:l.weight;return{font:(t&&Pe[t])??Pe[l.font],weight:d,headlineSize:Me(o??l.headlineSize,.6,1.8)}},[a,t,o,r]);return A(nt,{...n,definition:s,runtime:i,trackPointerHover:!0})}var za,Va,le,Ne,Pe,Po,Be,ja,Xa,Ja,Za,Qa,ei,ti,ri,S,ii,si,No,Io,ci,ui,di,pi,fi,Do,mi,hi,gi,_i,vi,bi,xi,yi,wi,Si,ki,Ei,Ai,Ti,Ci,Ri,Fi,Li,Mi,Ni,$o=f(()=>{"use strict";E();oe();Lr();Nr();Br();Ir();Hr();$r();Ur();Vr();Yr();jr();Jr();Qr();to();oo();ao();so();co();po();mo();go();vo();xo();yo();So();Eo();To();Ro();Lo();X();za=`<svg viewBox="0 0 512 512" aria-hidden="true">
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
</svg>`,Va=`<svg width="1600" height="300" viewBox="0 0 1600 300" fill="none" xmlns="http://www.w3.org/2000/svg">
  <text x="800" y="235" text-anchor="middle" fill="#F4F4F0" font-family="'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="240" font-weight="900" letter-spacing="-8">SHADERS</text>
</svg>`,le={mode:"dark",hue:0,saturation:1,brightness:1},Ne={"rising-diagonal":{title:"Twelve Works in Slow Orbit",headline:["TWELVE WORKS","IN SLOW ORBIT"],headlineWidths:[1846,2e3],axis:25.5,phase:93,direction:1,field:"matte",palette:["#e9e5dd","#20232a","#c25a43","#2f5b4e","#d6cfc2","#3a4763","#dda45c","#14161a","#a7b3a4","#f3f1ec","#5a6670","#8c4b3f"],ink:{dark:["#8d949c","#ffffff","#20232a"],light:["#6b7280","#111827","#e9e5dd"]},type:{font:"sans",weight:"400",headlineSize:1.15,tracking:.1},motion:{spring:!0,ease:.42}},"falling-diagonal":{title:"Signal Lost, Image Holding",headline:["SIGNAL LOST","IMAGE HOLDING"],headlineWidths:[1622,1917],axis:-25.5,phase:87,direction:-1,field:"glitch",palette:["#0b0b12","#ff2f6d","#00e6ff","#13f28a","#f2f2f8","#7a1bff","#101018","#ff7a1a","#141a2e","#e01f52","#1a1a26","#0ac2d8"],ink:{dark:["#ff2f6d","#f2f2f8","#0b0b12"],light:["#c81049","#111827","#f2f2f8"]},type:{font:"sans",weight:"700",headlineSize:1.2,tracking:0},motion:{spring:!1,ease:.12}},"horizontal-sweep":{title:"Prints from the Flat Files",headline:["PRINTS FROM","THE FLAT FILES"],headlineWidths:[1506,1917],axis:0,phase:90,direction:1,field:"riso",palette:["#e0b64a","#b1512a","#6d7638","#ecdfc2","#2f6b66","#8a3a2b","#d69b3e","#3c4630","#c06e3a","#e6d3a8","#546d76","#7a4726"],ink:{dark:["#e0b64a","#f4e9d2","#6d2a16"],light:["#8a3a2b","#2b2018","#e0b64a"]},type:{font:"oldstyle",weight:"700",headlineSize:1.2,tracking:.03},motion:{spring:!1,ease:.9}},"vertical-loop":{title:"One Wall, Twelve Plates",headline:["ONE WALL","TWELVE PLATES"],headlineWidths:[1132,1840],axis:90,phase:0,direction:-1,field:"halftone",palette:["#12110f","#f2efe8","#1c1b18","#e4e0d7","#2b2a26","#d6d1c6","#0a0a09","#faf8f3","#1f1e1a","#eae6dd","#161513","#c0402c"],ink:{dark:["#c0402c","#f2efe8","#12110f"],light:["#c0402c","#12110f","#e4e0d7"]},type:{font:"didone",weight:"400",headlineSize:1.25,tracking:.06},motion:{spring:!1,ease:.55}}},Pe={serif:'"Times New Roman",Times,"Liberation Serif","Nimbus Roman",serif',didone:'Didot,"Bodoni 72","Bodoni MT","Playfair Display",Georgia,serif',oldstyle:'"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif',sans:'"Helvetica Neue",Helvetica,"Inter",Arial,system-ui,sans-serif'},Po=["400","700"],Be={...le,variant:"rising-diagonal"};ja=/function buildLabels\(\)\{[\s\S]*?\n\}\n\nfunction resize/,Xa=/function buildHead\(\)\{[\s\S]*?\n\}\n\nfunction buildLabels/,Ja=/function lin\(x,x0,y0,x1,y1,stops\)\{[\s\S]*?\n\];\n\nfunction roundRectPath/,Za=/    \/\* film grain \*\/\n[\s\S]*?\n    x\.restore\(\);\n    front\.push\(c\);/,Qa=/var t0 = performance\.now\(\), tNow = 0, playing = true;[\s\S]*?window\.__play = function\(\)\{ t0 = performance\.now\(\) - tNow\*1000; playing = true; \};/,ei=`function buildHead(){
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

function buildLabels`,ti=`function fill(x,style){ x.fillStyle = style; x.fillRect(0,0,TS,TS); }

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

function roundRectPath`,ri=`var tNow = 0, playing = true, hovering = false, rate = 0, vel = 0, settled = false, last = performance.now();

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
window.__play = function(){ last = performance.now(); playing = true; settled = false; };`;S={expanse:{title:"Expanse Field shader background",source:Wr,background:"#07080b",targets:[{selector:"#glcanvas",role:"background"}]},starfield:{title:"Imaginie star portal",source:lo,background:"#0d0a12",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#0d0a12",invertBackground:!0},targets:[{selector:"#ambient-starfield",role:"background"},{selector:"#portal-stars",role:"background"},{selector:".holo-btn",role:"button"}]},performanceGaugesTachometer:{title:"Tachometer diagnostic gauge",source:ge,background:"#000000",targets:[{selector:"#gauge-tachometer",role:"visual",fit:"contain-square"}]},performanceGaugesSpeedometer:{title:"Speedometer diagnostic gauge",source:ge,background:"#000000",targets:[{selector:"#gauge-speedometer",role:"visual",fit:"contain-square"}]},performanceGaugesBoost:{title:"Turbo boost diagnostic gauge",source:ge,background:"#000000",targets:[{selector:"#gauge-boost",role:"visual",fit:"contain-square"}]},performanceGaugesPower:{title:"EV power diagnostic gauge",source:ge,background:"#000000",targets:[{selector:"#gauge-power",role:"visual",fit:"contain-square"}]},logicCore:{title:"Logic Core isometric field",source:wo,background:"#050505",targets:[{selector:"#three-canvas-container",role:"background"}]},ignition:{title:"Ignition Button shader button",source:no,background:"#f0ede7",theme:{nativeMode:"light",lightBackground:"#f0ede7",darkBackground:"#121316",invertBackground:!0},targets:[{selector:"#bg-gl",role:"background"},{selector:"#btn",role:"button"}]},induction:{title:"Induction Button kinetic button",source:Ao,background:"#050505",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#050505",invertBackground:!0},targets:[{selector:"#bg-canvas",role:"background"},{selector:"#btn",role:"button"}]},aetherisLabs:{title:"Aetheris Labs plasma button",source:Mr,background:"#020614",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#020614",invertBackground:!0},targets:[{selector:"#bg-gl",role:"background"},{selector:"#btn",role:"button"}]},tactile:{title:"Nexus tactile fluidics button",source:uo,background:"#03090d",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#03090d",invertBackground:!0},targets:[{selector:"#bg-canvas",role:"background"},{selector:"#btn",role:"button"}]},thinking:{title:"Thinking Button canvas animation",source:bo,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},transformSource:qa,targets:[{selector:"#stage",role:"button"}]},slidingTextCta:{title:"Sliding Text CTA button",source:ho,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},floatingDotsCta:{title:"Floating Dots CTA button",source:zr,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},launchButton:{title:"Gradient Launch button",source:io,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},dotBorderButton:{title:"Dot Border button",source:Or,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},transformSource:Ka,targets:[{selector:".component-wrapper .btn-wrapper",role:"button",preserveTransform:!0}]},gradientCta:{title:"Gradient CTA button",source:eo,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},spinningBorderButton:{title:"Spinning Border button",source:_o,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},glassmorphismCta:{title:"Glassmorphism CTA button",source:Xr,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper a",role:"button",preserveTransform:!0}]},generateButton:{title:"Generate button",source:Kr,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper .btn-wrapper",role:"button",preserveTransform:!0}]},gradientPillButton:{title:"Gradient Pill button",source:ro,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},transformSource:Ya,targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},gradientBeamCta:{title:"Gradient Beam CTA button",source:Zr,background:"#111318",theme:{lightBackground:"#f4f7fb",darkBackground:"#111318"},targets:[{selector:".component-wrapper button",role:"button",preserveTransform:!0}]},threeUIIntro:{title:"ThreeUI chromatic wordmark intro",source:Dr,background:"#000000",theme:{nativeMode:"dark",lightBackground:"#f4f7fb",darkBackground:"#000000",invertBackground:!0},targets:[{selector:"#stage",role:"background"}],hiddenTargets:[".sr"],introWordmark:{sceneSelector:"#comp .scene:first-child",text:"ThreeUI",fontSize:130,endTime:1.7,holdTime:1.1,logoSvg:za}},particleWordmark:{title:"Shaders particle wordmark",source:Gr,background:"#0c0c0d",theme:{lightBackground:"#f4f7fb",darkBackground:"#0c0c0d"},transformSource:oi,targets:[{selector:"#storm",role:"visual",fit:"wide-wordmark"}]},audioWordmark:{title:"ThreeUI audio wordmark",source:Pr,background:"#000000",theme:{lightBackground:"#f4f7fb",darkBackground:"#000000"},transformSource:ni,targets:[{selector:"#stage",role:"visual",fit:"portrait-stage",preserveTransform:!0}]},galleryHeading:{title:"Gallery Heading canvas animation",source:qr,background:"#000000",theme:{lightBackground:"#f4f7fb",darkBackground:"#000000"},transformSource:(e,t)=>Bo(e,t,Ne[Be.variant]),targets:[{selector:"#stage",role:"background"}]},dimensional:{title:"Vanguard dimensional architecture",source:Co,background:"#050608",targets:[{selector:"#webgl-canvas",role:"background"}]},cloud:{title:"Strata cloud migration field",source:ko,background:"#071010",targets:[{selector:"#c",role:"background"}]},vertex9:{title:"Vertex 9 global data field",source:Fo,background:"#050505",targets:[{selector:"#webgl-canvas",role:"background"}]},topology:{title:"Nexus topology field",source:fo,background:"#070707",targets:[{selector:"#animationCanvas",role:"background"}]},voidField:{title:"Void Field shader background",source:Mo,background:"#030305",targets:[{selector:"#webgl-canvas",role:"background"}]}};ii=C(S.expanse),si=C(S.starfield),No={tachometer:S.performanceGaugesTachometer,speedometer:S.performanceGaugesSpeedometer,boost:S.performanceGaugesBoost,power:S.performanceGaugesPower},Io={...le,variant:"tachometer"};ci=C(S.logicCore),ui=C(S.ignition),di=C(S.induction),pi=C(S.aetherisLabs),fi=C(S.tactile),Do=C(S.thinking),mi=Do,hi=C(S.slidingTextCta),gi=C(S.floatingDotsCta),_i=C(S.launchButton),vi=C(S.dotBorderButton),bi=C(S.gradientCta),xi=C(S.spinningBorderButton),yi=C(S.glassmorphismCta),wi=C(S.generateButton),Si=C(S.gradientPillButton),ki=C(S.gradientBeamCta),Ei=C(S.threeUIIntro),Ai=C(S.particleWordmark),Ti=C(S.audioWordmark);Ci=Ho,Ri=C(S.dimensional),Fi=C(S.cloud),Li=C(S.vertex9),Mi=C(S.topology),Ni=C(S.voidField)});var Wo,Uo,zo=f(()=>{"use strict";E();Wo=`
                attribute vec2 position;
                void main() { gl_Position = vec4(position, 0.0, 1.0); }
            `,Uo=`
                precision highp float;
                uniform vec2 u_resolution;
                uniform float u_time;
                uniform vec2 u_mouse;
                uniform float u_strike;

                #define PI 3.14159265359

                float hash(vec2 p) { return fract(sin(dot(p, vec2(23.71, 91.37))) * 41537.1234); }

                // damped-cosine stand-in for the Bessel envelope of a circular mode
                float bess(float x) { return cos(x - 0.785398) / sqrt(1.0 + abs(x)); }

                void main() {
                    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
                    vec2 p = uv * 2.0 - 1.0;
                    p.x *= u_resolution.x / u_resolution.y;
                    p.y += 0.08;

                    vec2 m = u_mouse / u_resolution.xy * 2.0 - 1.0;
                    m.y = -m.y;
                    m.x *= u_resolution.x / u_resolution.y;
                    p -= m * 0.11;

                    float t = u_time * 0.09;
                    float r = length(p);
                    float a = atan(p.y, p.x);

                    // the bell drifts between partials the way a struck bell does
                    float ang = 3.0 + 1.6 * sin(t * 0.37) + sin(t * 0.19 + 1.7);
                    float k   = 3.1 + 1.0 * sin(t * 0.23 + 0.6);

                    float amp = 1.0 + (1.0 - u_strike) * 0.55;
                    float f1 = bess(r * k * PI - t * 2.2) * cos(ang * a + t * 0.5);
                    float f2 = bess(r * k * 1.6 * PI + t * 1.4) * cos((ang * 2.0 + 1.0) * a - t * 0.31);
                    float f = (f1 + f2 * 0.30) * amp;

                    // nodal lines — where the metal stands still
                    float node = 1.0 - smoothstep(0.0, 0.075 + 0.075 * r, abs(f));
                    // antinodes — where it moves, and glows hot
                    float anti = smoothstep(0.40, 0.95, abs(f));

                    // the crown stays quiet — clears a reading zone under the type
                    float open = smoothstep(0.14, 0.92, r);
                    node *= open;
                    anti *= open;

                    vec3 deep   = vec3(0.031, 0.055, 0.051);
                    vec3 patina = vec3(0.306, 0.608, 0.541);
                    vec3 bronze = vec3(0.847, 0.608, 0.247);
                    vec3 ash    = vec3(0.937, 0.914, 0.863);

                    vec3 col = deep;
                    col = mix(col, patina, node * 0.50);
                    col = mix(col, bronze, anti * 0.22);
                    col += ash * pow(node, 3.0) * 0.13;

                    // shock ring travelling out from the strike
                    float ring = smoothstep(0.06, 0.0, abs(r - u_strike * 2.3)) * (1.0 - u_strike);
                    col += mix(bronze, ash, 0.4) * ring * 0.7;

                    col *= mix(0.10, 1.0, smoothstep(2.0, 0.28, r));
                    col += (hash(gl_FragCoord.xy) - 0.5) * 0.022;

                    gl_FragColor = vec4(col, 1.0);
                }
            `});var qo={};ye(qo,{BELL_FIELD_DEFAULTS:()=>at,BellFieldBackground:()=>Pi});function Vo(e,t,r){let o=e.createShader(t);if(!o)throw new Error("Unable to create Bell Field shader");if(e.shaderSource(o,r),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(o)??"Bell Field shader compilation failed");return o}function Pi({className:e="",...t}){let r=W(null),o=W(null),n=W(null),a=W({...at,...t});a.current={...at,...t},j(()=>{let i=r.current,l=o.current,d=n.current;if(!i||!l||!d)return;let c=l.getContext("webgl"),h=d.getContext("2d");if(!c||!h)return;let g=Vo(c,c.VERTEX_SHADER,Wo),u=Vo(c,c.FRAGMENT_SHADER,Uo),p=c.createProgram();if(!p)return;if(c.attachShader(p,g),c.attachShader(p,u),c.linkProgram(p),!c.getProgramParameter(p,c.LINK_STATUS))throw new Error(c.getProgramInfoLog(p)??"Bell Field program link failed");c.useProgram(p);let w=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,w),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,-1,1,1,-1,1]),c.STATIC_DRAW);let _=c.getAttribLocation(p,"position");c.enableVertexAttribArray(_),c.vertexAttribPointer(_,2,c.FLOAT,!1,0,0);let v=c.getUniformLocation(p,"u_resolution"),m=c.getUniformLocation(p,"u_time"),y=c.getUniformLocation(p,"u_mouse"),x=c.getUniformLocation(p,"u_strike"),R=1,F=1,k=1,T=.5,z=.5,D=.5,G=.5,L=0,M=!0,ee=!1,ve=-1e9,be=performance.now(),ct=Array.from({length:58},()=>({x:Math.random(),y:Math.random(),r:.4+Math.random()*1.4,vy:-(.1+Math.random()*.26),vx:(Math.random()-.5)*.08,ph:Math.random()*Math.PI*2,sp:.5+Math.random()*1.4,hot:Math.random()<.36})),ut=()=>{let Y=i.getBoundingClientRect();R=Math.max(1,Y.width),F=Math.max(1,Y.height),k=Math.min(window.devicePixelRatio||1,2),l.width=Math.max(1,Math.round(R*k)),l.height=Math.max(1,Math.round(F*k)),d.width=l.width,d.height=l.height,h.setTransform(k,0,0,k,0,0),c.viewport(0,0,l.width,l.height),c.uniform2f(v,l.width,l.height),ee||(T=D=R*.5,z=G=F*.5,ee=!0),ct.forEach($=>{$.x<=1&&($.x*=R),$.y<=1&&($.y*=F)})},dt=Y=>{let $=i.getBoundingClientRect(),pe=a.current.pointerAmount;D=R*.5+(Y.clientX-$.left-R*.5)*pe,G=F*.5+(Y.clientY-$.top-F*.5)*pe},xe=()=>{ve=performance.now()},rn=window.setTimeout(xe,1700),on=window.setInterval(xe,8200),Ie=Y=>{let $=a.current,pe=Y*.001*$.speed;T+=(D-T)*.04,z+=(G-z)*.04,c.uniform1f(m,(Y-be)*.001*$.speed),c.uniform1f(x,Math.min(1,Math.max(0,(Y-ve)/$.strikeDuration))),c.uniform2f(y,T*k,z*k),c.drawArrays(c.TRIANGLES,0,6),h.clearRect(0,0,R,F);let nn=Math.max(0,Math.min(58,Math.round(58*$.emberAmount)));for(let De=0;De<nn;De+=1){let P=ct[De];P.y+=P.vy*$.speed,P.x+=(P.vx+Math.sin(pe*P.sp*.5+P.ph)*.13)*$.speed,P.y<-4&&(P.y=F+4,P.x=Math.random()*R),P.x<-4&&(P.x=R+4),P.x>R+4&&(P.x=-4);let mt=.5+.5*Math.sin(pe*P.sp+P.ph);h.beginPath(),h.arc(P.x,P.y,P.r,0,Math.PI*2),h.fillStyle=P.hot?`rgba(231, 193, 101, ${.06+mt*.34})`:`rgba(143, 203, 185, ${.04+mt*.24})`,h.fill()}L=M&&!document.hidden?requestAnimationFrame(Ie):0},pt=new ResizeObserver(ut),ft=new IntersectionObserver(([Y])=>{M=Y?.isIntersecting??!0,M&&!L&&(L=requestAnimationFrame(Ie)),!M&&L&&(cancelAnimationFrame(L),L=0)});return pt.observe(i),ft.observe(i),i.addEventListener("pointermove",dt,{passive:!0}),i.addEventListener("pointerdown",xe),ut(),L=requestAnimationFrame(Ie),()=>{L&&cancelAnimationFrame(L),window.clearTimeout(rn),window.clearInterval(on),pt.disconnect(),ft.disconnect(),i.removeEventListener("pointermove",dt),i.removeEventListener("pointerdown",xe),c.deleteBuffer(w),c.deleteShader(g),c.deleteShader(u),c.deleteProgram(p)}},[]);let s=a.current;return A("div",{ref:r,className:`threeui-background bell-field${e?` ${e}`:""}`,style:{background:"#08100f",opacity:s.opacity,filter:`hue-rotate(${s.hue}deg) saturate(${s.saturation}) brightness(${s.brightness})`},children:[A("canvas",{ref:o,style:{zIndex:0}}),A("canvas",{ref:n,style:{zIndex:1,pointerEvents:"none"}})]})}var at,Yo=f(()=>{"use strict";E();oe();zo();X();at={speed:1,pointerAmount:1,strikeDuration:2400,emberAmount:1,brightness:1,opacity:1,hue:0,saturation:1}});var Ko,jo,Xo=f(()=>{"use strict";E();Ko=`
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`,jo=`
                uniform float u_time;
                uniform vec2 u_resolution;
                uniform float u_interactive_fidelity;
                varying vec2 vUv;

                mat2 rotate2d(float _angle){
                    return mat2(cos(_angle),-sin(_angle),
                                sin(_angle),cos(_angle));
                }

                void main() {
                    vec2 p = vUv * 2.0 - 1.0;
                    p.x *= u_resolution.x / u_resolution.y;
                    p = rotate2d(0.55) * p;

                    vec3 color = vec3(0.0);
                    float spread = 0.06 * (0.3 + u_interactive_fidelity * 0.7);

                    for(int i = 0; i < 3; i++) {
                        float offset = float(1 - i) * spread;
                        float y = p.y + offset + (sin(p.x * 2.5 - u_time * 1.5) * 0.12);
                        float wave = smoothstep(0.85, 0.99, sin(y * 6.0 + u_time * 2.0) * 0.5 + 0.5);
                        
                        // Modulating color mixing logic for the violet-indigo theme
                        if(i == 0) color.r += wave * 1.2; 
                        if(i == 1) color.g += wave * 0.5; 
                        if(i == 2) color.b += wave * 1.8; 
                    }

                    float vignette = exp(-length(vUv * 2.0 - 1.0) * 0.8);
                    color *= vignette;

                    gl_FragColor = vec4(color, 1.0);
                }
            `});var Zo={};ye(Zo,{STREAM_CONVERGENCE_DEFAULTS:()=>it,StreamConvergenceBackground:()=>Bi});function Jo(e,t,r){let o=e.createShader(t);if(!o)throw new Error("Unable to create Stream Convergence shader");if(e.shaderSource(o,r),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(o)??"Stream Convergence shader compilation failed");return o}function Bi({className:e="",...t}){let r=W(null),o=W(null),n=W({...it,...t});n.current={...it,...t},j(()=>{let s=r.current,i=o.current;if(!s||!i)return;let l=i.getContext("webgl",{alpha:!0,antialias:!1});if(!l)return;let d=Jo(l,l.VERTEX_SHADER,Ko),c=Jo(l,l.FRAGMENT_SHADER,`precision highp float;
${jo}`),h=l.createProgram();if(!h)return;if(l.attachShader(h,d),l.attachShader(h,c),l.linkProgram(h),!l.getProgramParameter(h,l.LINK_STATUS))throw new Error(l.getProgramInfoLog(h)??"Stream Convergence program link failed");l.useProgram(h);let g=l.createBuffer();l.bindBuffer(l.ARRAY_BUFFER,g),l.bufferData(l.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),l.STATIC_DRAW);let u=l.getAttribLocation(h,"position");l.enableVertexAttribArray(u),l.vertexAttribPointer(u,2,l.FLOAT,!1,0,0);let p=l.getUniformLocation(h,"u_time"),w=l.getUniformLocation(h,"u_resolution"),_=l.getUniformLocation(h,"u_interactive_fidelity"),v=0,m=!0,y=()=>{let k=s.getBoundingClientRect(),T=Math.min(window.devicePixelRatio||1,2);i.width=Math.max(1,Math.round(k.width*T)),i.height=Math.max(1,Math.round(k.height*T)),l.viewport(0,0,i.width,i.height),l.uniform2f(w,i.width,i.height)},x=k=>{let T=n.current;l.uniform1f(p,k*3e-4*T.speed),l.uniform1f(_,T.fidelity),l.drawArrays(l.TRIANGLES,0,6),v=m&&!document.hidden?requestAnimationFrame(x):0},R=new ResizeObserver(y),F=new IntersectionObserver(([k])=>{m=k?.isIntersecting??!0,m&&!v&&(v=requestAnimationFrame(x)),!m&&v&&(cancelAnimationFrame(v),v=0)});return R.observe(s),F.observe(s),y(),v=requestAnimationFrame(x),()=>{v&&cancelAnimationFrame(v),R.disconnect(),F.disconnect(),l.deleteBuffer(g),l.deleteShader(d),l.deleteShader(c),l.deleteProgram(h)}},[]);let a=n.current;return A("div",{ref:r,className:`threeui-background stream-convergence${e?` ${e}`:""}`,children:A("canvas",{ref:o,style:{opacity:a.opacity,filter:`hue-rotate(${a.hue}deg) saturate(${a.saturation}) brightness(${a.brightness})`,transform:`scale(${a.scale})`}})})}var it,Qo=f(()=>{"use strict";E();oe();Xo();X();it={speed:1,fidelity:.5,scale:1,brightness:1,opacity:1,hue:0,saturation:1}});E();E();E();oe();X();var Oi=de(()=>Promise.resolve().then(()=>(ot(),rt)).then(e=>({default:e.PortalField}))),Ii=de(()=>Promise.resolve().then(()=>(ot(),rt)).then(e=>({default:e.FlowField}))),Di=de(()=>Promise.resolve().then(()=>($o(),Go)).then(e=>({default:e.CloudField}))),Hi=de(()=>Promise.resolve().then(()=>(Yo(),qo)).then(e=>({default:e.BellFieldBackground}))),Gi=de(()=>Promise.resolve().then(()=>(Qo(),Zo)).then(e=>({default:e.StreamConvergenceBackground}))),_e=A("div",{className:"threeui-background portal-field"});function st(e){if(e.variant==="flow-field"){let{variant:o,...n}=e;return A(ue,{fallback:_e,children:A(Ii,{...n})})}if(e.variant==="cloud-field"){let{variant:o,...n}=e;return A(ue,{fallback:_e,children:A(Di,{...n})})}if(e.variant==="bell-field"){let{variant:o,...n}=e;return A(ue,{fallback:_e,children:A(Hi,{...n})})}if(e.variant==="stream-convergence"){let{variant:o,...n}=e;return A(ue,{fallback:_e,children:A(Gi,{...n})})}let{variant:t,...r}=e;return A(ue,{fallback:_e,children:A(Oi,{...r})})}oe();E();oe();function en(e){return{render:function(t){$t(t,e)},unmount:function(){zt(e)}}}var $i="isik-halkasi",Wi={variant:"portal-field"},Oe={taban:218},Ui=e=>e===void 0||e===""?void 0:isNaN(+e)?e:+e,tn={ton:"hue",doygunluk:"saturation",parlaklik:"brightness",hiz:"speed",mod:"mode"},zi=e=>{let t=/^#?([0-9a-f]{6})$/i.exec((e||"").trim());if(!t)return;let r=parseInt(t[1],16),o=(r>>16)/255,n=(r>>8&255)/255,a=(r&255)/255,s=Math.max(o,n,a),i=s-Math.min(o,n,a);if(!(i<.04))return 60*(s===o?((n-a)/i+6)%6:s===n?(a-o)/i+2:(o-n)/i+4)},lt=matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll(`[data-animasyon="${$i}"]`).forEach(e=>{if(e.dataset.kuruldu)return;e.dataset.kuruldu="1",getComputedStyle(e).position==="static"&&(e.style.position="relative"),e.style.overflow="hidden",Oe.foto||(e.setAttribute("aria-hidden","true"),e.style.pointerEvents="none");let t={...Wi},r=zi(e.dataset.renk);r!==void 0&&(Oe.metal?(t.tintHue=r,t.tintAmount=.8):Oe.taban!==void 0&&(t.hue=(r-Oe.taban+540)%360-180));for(let i in tn){let l=Ui(e.dataset[i]);l!==void 0&&(t[tn[i]]=l)}let o=null,n=null,a=()=>{o||lt.matches||(n=document.createElement("div"),n.style.cssText="position:absolute;inset:0;opacity:0;transition:opacity .8s",e.prepend(n),o=en(n),o.render(se(st,t)),n.querySelectorAll("iframe").forEach(i=>i.tabIndex=-1),setTimeout(()=>{n&&(n.style.opacity=1)},250))},s=()=>{o&&(o.unmount(),n.remove(),o=n=null)};new IntersectionObserver(i=>i[i.length-1].isIntersecting?a():s(),{rootMargin:"200px"}).observe(e),lt.addEventListener("change",()=>{lt.matches&&s()})});})();
