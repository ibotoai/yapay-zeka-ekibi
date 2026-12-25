/* isik-huzmesi: ThreeUI Community (LaserCollection), MIT, github.com/MengTo/threeui */
(()=>{const s=document.createElement("style");s.textContent=".threeui-background{position:absolute;inset:0;width:100%;height:100%;overflow:hidden}.threeui-background canvas{display:block;width:100%;height:100%}";document.head.append(s)})();
(()=>{var kr=Object.defineProperty;var w=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(n){throw r=[n],n}};var Ye=(e,t)=>{for(var r in t)kr(e,r,{get:t[r],enumerable:!0})};var S=w(()=>{});function Q(e){e&&e.parentNode&&e.remove()}function te(e,t,r){var n,o,a,s={},c=arguments.length;for(a in t)a=="key"?n=t[a]:a=="ref"&&typeof e!="function"?o=t[a]:s[a]=t[a];return c>2&&(s.children=c>3?Le.call(arguments,2):r),se(e,s,n,o,null)}function se(e,t,r,n,o){var a={type:e,props:t,key:r,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ce,__v:o||++Je,__i:-1,__u:0};return!o&&h.vnode&&h.vnode(a),a}function B(e){return e.children}function G(e,t){this.props=e,this.context=t,this.__g=0}function ee(e,t){if(t!=null){for(var r;t<e.__k.length;t++)if((r=e.__k[t])&&r.__e)return r.__e;if(typeof e.type!="function"||e.props.__P)return null}return e.__&&ee(e.__,e.__i+1)}function Xe(e){(8&e.__g||(e.__g|=8,X.push(e),de++))&&ke==h.debounceRendering||((ke=h.debounceRendering)||queueMicrotask)(et)}function et(){try{for(var e,t,r,n,o,a,s,c=1;X.length;)if(h.__k&&h.__k(),X.length>c&&X.sort(Qe),e=X.shift(),c=X.length,e&&8&e.__g&&(o=e.__P)&&(n=(t=e.__v).__e,a=[],s=[],(r=Z({constructor:ce},t)).__v=t.__v+1,h.vnode&&h.vnode(r),Me(o,r,t,e.__n,o.namespaceURI,32&t.__u?[n]:null,a,n||ee(t),32&t.__u,s),r.__v=t.__v,r.__.__k[r.__i]=r,ot(a,r,s),t.__=t.__e=null,r.__e!=n))for(;(r=r.__)&&r.__c&&!r.props.__P;)r.__e=null,r.__k.some(function(u){return u&&(r.__e=u.__e)})}finally{(de=X.length)&&(ke||queueMicrotask)(et)}}function tt(e,t,r,n,o,a,s,c,u,_,i){var g,m,l,p,x,f,v,d=n.__k||he;for(Ee(t)||(t=[t]),u=Lr(r,t,d,u,f=t.length),g=0;g<f;g++)(l=r.__k[g])!=null&&(m=~l.__i&&d[l.__i]||me,l.__i=g,v=Me(e,l,m,o,a,s,c,u,_,i),p=l.__e,(m.ref!=l.ref||8&m.__u)&&(m.ref&&Oe(m.ref,null,l,m),l.ref&&i.push(l.ref,l.__c||p,l)),x=x||p,!(4&l.__u)||l.__v&&u&&u==m.__e&&typeof l.type=="function"?typeof l.type=="function"&&v!==void 0?u=v:p&&(u=p.nextSibling):u=rt(l,u,e,!m.__v),m.__&&(m.__=m.__e=null),l.__u&=-21);return r.__e=x,u}function Lr(e,t,r,n,o){var a,s,c,u,_,i,g,m,l,p=r.length,x=p,f=0,v=0,d=e.__k=Array(o);for(a=0;a<o;a++)(s=t[a])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s!="object"||s.constructor===String?s=d[a]=se(null,s):Ee(s)?s=d[a]=se(B,{children:s}):s.constructor===ce&&s.__b?s=d[a]=se(s.type,s.props,s.key,s.ref,s.__v):d[a]=s,u=a+f,s.__=e,s.__b=e.__b+1,c=null,~(_=s.__i=Nr(s,r,u,x))&&(x--,(c=r[_])&&(c.__u|=2)),c&&c.__v?(s.__u|=16,_==u-1?f--:_==u+1?f++:_!=u&&(_>u?f--:f++,v=1)):(~_||(o>p?f--:o<p&&f++),typeof s.type!="function"&&(s.__u|=4))):d[a]=null;if(v){for(i=[],g=[],a=0;a<o;a++)if((s=d[a])&&16&s.__u){for(f=0,m=i.length;f<m;)i[l=f+m>>1]<s.__i?f=l+1:m=l;i[f]=s.__i,g[a]=f+1}for(f=i.length;a--;)g[a]&&(g[a]==f?f--:d[a].__u|=4)}if(x)for(a=0;a<p;a++)!(c=r[a])||2&c.__u||(c.__e==n&&(n=ee(c)),Re(c,c));return n}function rt(e,t,r,n){var o,a,s,c,u;if(typeof e.type=="function"){if(e.props.__P)return t;if(o=e.__k)for(a=0;a<o.length;a++)(s=o[a])&&(s.__=e,t=rt(s,t,r,!1));return t}for(t&&!t.parentNode&&(t=ee(e))&&!t.parentNode&&(t=null),c=e.__e,u=t;u&&u.nodeType==8;)u=u.nextSibling;for(c!=u&&(!n&&r.moveBefore&&c.parentNode?r.moveBefore(c,t):r.insertBefore(c,t||null)),t=c;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Ne(e,t){return t=t||[],e!=null&&typeof e!="boolean"&&(Ee(e)?e.some(function(r){Ne(r,t)}):t.push(e)),t}function Nr(e,t,r,n){var o,a=e.key,s=e.type,c=t[r],u=c&&!(2&c.__u);if(c===null&&a==null||u&&a==c.key&&s==c.type)return r;if(n>(u?1:0)){for(o=r-1;o>=0;o--)if((c=t[o])&&!(2&c.__u)&&a==c.key&&s==c.type)return o;for(o=r+1;o<t.length;o++)if((c=t[o])&&!(2&c.__u)&&a==c.key&&s==c.type)return o}return-1}function Ke(e,t,r){r==null&&(r=""),t[0]=="-"?e.setProperty(t,r):e[t]=r}function _e(e,t,r,n,o){var a,s;if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof n=="string"&&(e.style.cssText=n=""),n)for(t in n)r&&t in r||Ke(e.style,t);if(r)for(t in r)n&&r[t]===n[t]||Ke(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")typeof r!="function"&&(r=null),(e.__e||(e.__e={}))[t]=r,r&&typeof n=="function"||(s=Ce[t]||(Ce[t]=Mr(t)),(e.__a||(e.__a={}))[t]=Fe,a=t!=(t=t.replace(Ze,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),r?e.addEventListener(t,s,a):e.removeEventListener(t,s,a));else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{return void(e[t]=r??"")}catch{}if(typeof r=="function")return;r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r)}}function Mr(e){return function(t){var r=this.__e;if(r){if(r=r[e],t[pe]==null)t[pe]=Fe++;else if(t[pe]<this.__a[e])return;return r(h.event?h.event(t):t)}}}function Me(e,t,r,n,o,a,s,c,u,_){var i,g,m,l,p,x,f,v,d,y,b,W,I,U,M,q,F,$,A=t.type;if(t.constructor!==ce)return null;128&r.__u&&(u=32&r.__u,i=r.__c.__z)&&(t.__u|=u,g=a=[],i.nodeType==8?c=fe(i,a):a.push(i),c=a[0]||c),(i=h.__b)&&i(t);e:if(typeof A=="function"){m=s.length;try{if(v=t.props,d=(i=A.prototype)&&i.render,y=(i=A.contextType)&&n[i.__c],b=i?y?y.props.value:i.__:n,(l=r.__c)?(t.__c=l,2&l.__g&&(l.__g|=1)):(d?t.__c=l=new A(v,b):(t.__c=l=new G(v,b),l.constructor=A,l.render=Rr),y&&y.sub(l),l.state||(l.state={}),l.__n=n,l.__g|=8,l.__h=[],l.__k=[]),d&&(l.__s||(l.__s=l.state),A.getDerivedStateFromProps&&(l.__s==l.state&&(l.__s=Z({},l.__s)),Z(l.__s,A.getDerivedStateFromProps(v,l.__s)))),p=l.props,x=l.state,l.__v=t,r.__c){if(v!==p&&d&&!A.getDerivedStateFromProps&&l.componentWillReceiveProps&&l.componentWillReceiveProps(v,b),t.__v==r.__v&&!(8&l.__g)||!(4&l.__g)&&l.shouldComponentUpdate&&l.shouldComponentUpdate(v,l.__s,b)===!1){t.__v!=r.__v&&(l.props=v,l.state=l.__s,l.__g&=-9),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(k){k&&(k.__=t)}),he.push.apply(l.__h,l.__k),l.__k=[],l.__h.length&&s.push(l),c=ee(r);break e}l.componentWillUpdate&&l.componentWillUpdate(v,l.__s,b),d&&l.componentDidUpdate&&l.__h.push(function(){l.componentDidUpdate(p,x,f)})}else d&&!A.getDerivedStateFromProps&&l.componentWillMount&&l.componentWillMount(),d&&l.componentDidMount&&l.__h.push(l.componentDidMount);l.context=b,l.props=v,l.__P=e,l.__g&=-5,W=h.__r,I=d?1:25;do l.__g&=-9,W&&W(t),i=l.render(l.props,l.state=l.__s,l.context);while(8&l.__g&&--I);d&&(he.push.apply(l.__h,l.__k),l.__k=[]),l.state=l.__s,l.getChildContext&&(n=Z({},n,l.getChildContext())),d&&r.__c&&l.getSnapshotBeforeUpdate&&(f=l.getSnapshotBeforeUpdate(p,x)),U=i&&i.type===B&&i.key==null?i.props.children:i,v.__P&&(i=c,o=(e=v.__P).namespaceURI,u=a=null,r.props&&r.props.__P!=e&&(r.__k.some(function(k){k&&Re(k,k)}),r.__k=null),c=r.__k&&ee(r,0)),c=tt(e,U,t,r,n,o,a,s,c,u,_),v.__P&&(t.__e=null,c=i),t.__u&=-161,g&&g.some(Q),l.__h.length&&s.push(l),1&l.__g&&(l.__g&=-4)}catch(k){if(s.length=m,t.__v=null,u||a)if(k&&k.then){if(t.__u|=128|u,a){for(~(F=a.indexOf(c||void 0))||(F=a.length);($=a[F-1])&&$.nodeType==8;)F--;for(;F<a.length;F++)if($=a[F])if(a[F]=null,M){if($==q)break}else{if($.nodeType!=8)break;$.data.startsWith("$s")&&(q=fe(M=$))}}if(!M){for(;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;M=c}(i=fe(M=t.__c.__z||(t.__c.__z=M)))?(t.__e=M,c=i):t.__e=c,c=c&&c.nextSibling}else a&&a.some(Q);else t.__e=r.__e;t.__k||(t.__k=r.__k||[]),t.__k.some(function(Y){Y&&(Y.__=t)}),k&&k.then||nt(t),(i=r.__c)&&i.__v!=t&&((t.__c=i).__v=t),h.__e(k,t,r)}}else c=t.__e=Or(r.__e,t,r,n,o,a,s,u,_,e);return(i=h.diffed)&&i(t),c}function fe(e,t){if(e&&e.nodeType==8&&e.data.startsWith("$s"))for(var r=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith("$s"))r++;else if(e.data.startsWith("/$s")&&!--r)return e}t&&t.push(e)}}function nt(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(nt))}function ot(e,t,r){for(var n=0;n<r.length;)Oe(r[n++],r[n++],r[n++]);h.__c&&h.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(a){a.call(o)})}catch(a){h.__e(a,o.__v)}})}function Or(e,t,r,n,o,a,s,c,u,_){var i,g,m,l,p,x,f,v,d=r.props||me,y=t.props,b=t.type;if(b=="svg"?o="http://www.w3.org/2000/svg":b=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),a){for(i=0;i<a.length;i++)if((p=a[i])&&(b?p.localName==b:p.nodeType==3)){e=p,a[i]=null;break}}if(!e){if(v=_.ownerDocument||document,!b)return v.createTextNode(y);e=v.createElementNS(o,b,y.is?y:_),c&&(h.__m&&h.__m(t,a),c=!1),a=null}if(b){if(_=b=="template"&&e.content||e,a=b=="textarea"&&y.defaultValue!=null?null:a&&Le.call(_.childNodes),!c&&a)for(d={},i=0;i<e.attributes.length;i++)d[(p=e.attributes[i]).name]=p.value;for(i in d)p=d[i],i=="dangerouslySetInnerHTML"?m=p:i=="children"||i in y||i=="value"&&"defaultValue"in y||i=="checked"&&"defaultChecked"in y||_e(e,i,null,p,o);for(i in y)p=y[i],i=="children"?l=p:i=="dangerouslySetInnerHTML"?g=p:i=="value"?x=p:i=="checked"?f=p:c&&typeof p!="function"||d[i]===p||_e(e,i,p,d[i],o);g?(c||m&&(g.__html==m.__html||g.__html==e.innerHTML)||(e.innerHTML=g.__html),t.__k=[]):(m&&(e.textContent=""),(b=="foreignObject"||o=="http://www.w3.org/1998/Math/MathML"&&Er.test(b))&&(o="http://www.w3.org/1999/xhtml"),tt(_,l,t,r,n,o,a,s,a?a[0]:r.__k&&ee(r,0),c,u),a&&a.some(Q)),c&&b!="textarea"||(i="value",b=="progress"&&x==null?e.removeAttribute(i):x==null||x===e[i]&&(b!="progress"||x)||_e(e,i,x,d[i],o),i="checked",f!=null&&f!=e[i]&&_e(e,i,f,d[i],o))}else d===y||c&&e.data==y||(e.data=y);return e}function Oe(e,t,r,n){try{typeof e=="function"?t?t.__x=e(t)||1:n&&(n=n.__c||n.__e)&&(t=n.__x)&&(n.__x=null,typeof t=="function"?t():e(null)):e.current=t}catch(o){h.__e(o,r)}}function Re(e,t,r){var n,o,a,s;if(h.unmount&&h.unmount(e),!(n=e.ref)||n.current&&n.current!=e.__e||Oe(n,null,t,e),n=e.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(c){h.__e(c,t)}n.__P=n.__n=null}if(n=e.__k)for(s=0;s<n.length;s++)n[s]&&Re(n[s],t,typeof e.type!="function"||r&&!e.props.__P);r||((n=e.__c)&&(n=n.__z)&&(o=fe(n,a=[]))&&(n==e.__e&&a.some(Q),Q(o),Q(n)),Q(e.__e)),e.__e=e.__c=e.__=null}function Rr(e,t,r){return this.constructor(e,r)}function Pe(e,t){var r,n,o,a;h.__&&h.__(e,t),t.nodeType==9&&(t=t.documentElement),n=(r=e&&32&e.__u)?null:t.__k,t.__k=se(B,{children:[e]}),o=[],a=[],Me(t,t.__k,n||me,me,t.namespaceURI,n?null:t.firstChild?Le.call(t.childNodes):null,o,n?n.__e:t.firstChild,r,a),ot(o,t.__k,a),t.__k.props.children=null}var h,Je,Cr,X,ke,de,Qe,pe,Ze,Fe,Ce,Fr,ce,me,he,Er,Ee,Le,Z,oe=w(()=>{S();ce=Symbol.for("pv"),me={},he=[],Er=/^m(i|n|o|s|text|space)$/,Ee=Array.isArray,Le=he.slice,Z=Object.assign;h={__e:function(e,t,r,n){for(var o,a,s;t=t.__;)if((o=t.__c)&&(t=o.__v)&&!(1&o.__g)){o.__g|=4;try{if((s=(a=o.constructor)&&a.getDerivedStateFromError)&&o.setState(a.getDerivedStateFromError(e)),o.componentDidCatch&&(o.componentDidCatch(e,n||{}),s=1),s&&8&o.__g)return void(o.__g|=2)}catch(c){e=c}}throw de=0,e}},Je=0,Cr=function(e){return e!=null&&e.constructor===ce},G.prototype.setState=function(e,t){var r=this.__s;r&&r!=this.state||(r=this.__s=Z({},this.state)),typeof e=="function"&&(e=e(Z({},r),this.props)),e&&(Z(r,e),this.__v&&(t&&this.__k.push(t),Xe(this)))},G.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Xe(this))},G.prototype.render=B,X=[],de=0,Qe=function(e,t){return e.__v.__b-t.__v.__b},pe=Symbol(),Ze=/(PointerCapture)$|Capture$/i,Fe=0,Ce={},Fr=0});function ye(e){var t=pt++;L.__h&&L.__h(D,t,ge||e),ge=0;var r=D.__H||(D.__H={__:[],__h:[]});return r.__[t]||(r.__[t]={})}function $e(e){return ge=1,dt(vt,e)}function dt(e,t,r){var n,o=ye(2);return o.t=e,o.__c||(o.__=[r?r(t):vt(void 0,t),function(a){var s=(o.__N||o.__)[0],c=o.t(s,a);Ae(s,c)||(o.__N=[c,o.__[1]],o.__c.setState({}))}],o.__c=D,D.__f||(D.__f=!0,D.shouldComponentUpdate=(n=D.shouldComponentUpdate,function(a,s,c){var u=this.__H;if(!u)return!0;var _=!1,i=this.props!=a;if(u.__.some(function(m){m.__N&&(_=!0,Ae(m.__[0],m.__N[0])||(i=!0))}),n){var g=n.call(this,a,s,c);return _?g||i:g}return!_||i}))),o.__}function re(e,t){var r=ye(3);!L.__s&&gt(r.__H,t)&&(r.__P=!0,r.__=e,r.u=t,D.__H.__h.push(r))}function K(e){return ge=5,be(function(){return{current:e}},[])}function be(e,t){var r=ye(7);return gt(r.__H,t)&&(r.__=e(),r.__H=t),r.__}function mt(){for(var e=ye(11),t=D.__v;!e.__;){var r=t.__c||t,n=r.__m||!t.__&&(r.__m=["P0",0]);n&&(e.__=n[0]+"-"+n[1]++),t=t.__}return e.__}function ht(e){for(var t,r=[],n=function(){try{le(t)}catch(o){e?L.__e(o,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw o},r.push(t))}};t=ve.shift();)n();ve=r}function Pr(){var e;do for(ht(1);e=ft.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(le),t.__h.some(Te),t.__h=[]}catch(r){t.__h=[],L.__e(r,e.__v)}}while(ve.length)}function Ar(e){var t=function(){clearTimeout(r),ut&&cancelAnimationFrame(n),setTimeout(e)},r=setTimeout(t,35),n=ut&&requestAnimationFrame(t)}function _t(e){e!=1&&at==L.requestAnimationFrame||((at=L.requestAnimationFrame)||Ar)(Pr)}function le(e){var t=e.__c;typeof t=="function"&&(e.__c=void 0,t())}function Te(e){e.__c=e.__()}function gt(e,t){return!e||e.length!=t.length||t.some(function(r,n){return!Ae(r,e[n])})}function vt(e,t){return typeof t=="function"?t(e):t}var pt,D,at,Ae,ge,ft,ve,L,it,st,ct,lt,ut,De=w(()=>{S();oe();Ae=Object.is,ge=0,ft=[],ve=[],L=h,it=L.__r,st=L.diffed,ct=L.__c,lt=L.unmount;L.__k=ht,L.__r=function(e){it&&it(e);var t=e.__c,r=t.__H;r&&(D==t?t.__h=[]:(r.__h.some(le),r.__h.some(Te)),r.__h=[],r.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})),D=t,pt=0},L.diffed=function(e){st&&st(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&_t(ft.push(t)),t.__H.__.some(function(r){r.u&&(r.__H=r.u)})),D=null},L.__c=function(e,t){t.some(function(r){try{r.__h.some(le),r.__h=r.__h.filter(function(n){return!n.__||Te(n)})}catch(n){r.__h=[function(){throw n}]}}),ct&&ct(e,t)},L.unmount=function(e){lt&&lt(e);var t,r,n=e.__c;n&&n.__H&&(n.__H.__.some(function(o){try{if(o.__P&&o.__c){if(r===void 0){for(r=e.__;r&&(!r.__c||!r.__c.__P);)r=r.__;r=r&&r.__c}o.__P=r,_t(ve.push(o))}else le(o)}catch(a){t=a}}),n.__H=void 0,t&&L.__e(t,n.__v))};ut=typeof requestAnimationFrame=="function"});function xt(e,t,r){return t.__k==null&&(t.textContent=""),Pe(e,t),typeof r=="function"&&r(),e?e.__c:null}function wt(e,t,r){if(e){var n=e.__c&&e.__c.__H;n&&(n.__.forEach(function(o){o.__P!=null&&(typeof o.__c=="function"&&o.__c(),o.__c=o.__H=void 0)}),n.__h=e.__c.__h=[]),typeof e.type=="string"&&(e.__u|=8),(e=ze({constructor:Vr},e)).__c!=null&&(e.__c.__P==r&&(e.__c.__P=t),e.__c.__g|=4,e.__c=e.ref=null),e.__k=e.__k&&e.__k.map(function(o){return wt(o,t,r)})}return e}function St(e,t,r){return e&&r&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(n){return St(n,t,r)}),e.__c&&e.__c.__P==t&&(e.__e&&r.appendChild(e.__e),e.__c.__g|=4,e.__c.__P=r)),e}function qr(){function e(){this.__u=0,this.i=null,this.__b=null}return(function(){var t=h.__e;h.__e=function(n,o,a,s){if(n&&n.then){for(var c,u=o;u=u.__;)if((c=u.__c)&&c.__c)return a&&!a.__c&&(o.__c.__H=void 0),c.__c(n,o)}t(n,o,a,s)};var r=h.unmount;h.unmount=function(n){var o=n.__c;o&&o.__R&&o.__R(),r&&r(n)}})(),(e.prototype=new G).__c=function(t,r){var n=this,o=r.__c;this.i==null&&(this.i=[]),this.i.push(o);var a=!1,s=function(){!a&&n.__P&&(a=!0,o.__R=null,u())};o.__R=s;var c=o.__P;o.__P=null;var u=function(){if(!--n.__u){if(n.state.__a){var _=n.state.__a;n.__v.__k[0]=St(_,_.__c.__P,_.__c.__O)}var i;for(n.setState({__a:n.__b=null});i=n.i.pop();)i.__n&&(i.__P=c,i.forceUpdate())}};this.__u++||32&r.__u||this.setState({__a:this.__b=this.__v.__k[0]}),t.then(s,s)},e.prototype.componentWillUnmount=function(){this.i=[],this.state.__a&&(this.__v.__k[0]=this.state.__a)},e.prototype.render=function(t,r){if(this.__m||(this.__m=[mt(),0]),this.__b){if(this.__v.__k){var n=document.createElement("div"),o=this.__v.__k[0].__c;this.__v.__k[0]=wt(this.__b,n,o.__O=o.__P)}this.__b=null}return[te(B,null,r.__a?null:t.children),r.__a&&te(B,null,t.fallback)]},e}function Ie(e){var t,r,n,o=null;function a(s){if(t||(t=e()).then(function(c){c&&(o=c.default||c),n=!0},function(c){r=c,n=!0}),r)throw r;if(!n)throw t;return o?te(o,s):null}return a.displayName="Lazy",a}function kt(e){return!!e.__k&&(Pe(null,e),!0)}var ze,Dr,zr,Wr,Ir,Ur,Br,yt,Hr,bt,Vr,We,ae=w(()=>{S();oe();oe();De();De();ze=Object.assign,Dr=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/,zr=Symbol.for("react.element"),Wr=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Ir=/[A-Z0-9]/g,Ur=typeof document<"u",Br=function(e){return/fil|che|rad/.test(e)};G.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(e){Object.defineProperty(G.prototype,e,{configurable:!0,get:function(){return this["UNSAFE_"+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});yt=h.event;h.event=function(e){return yt&&(e=yt(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};Hr={configurable:!0,get:function(){return this.class}},bt=h.vnode;h.vnode=function(e){if(typeof e.type=="string")(function(n){var o=n.props,a=n.type,s={},c=a.indexOf("-")==-1;for(var u in o){var _=o[u];if(!(u=="value"&&"defaultValue"in o&&_==null||Ur&&u=="children"&&a=="noscript"||u=="class"||u=="className")){if(u=="style"&&_&&_.constructor==Object){var i=void 0;for(var g in _)typeof _[g]!="number"||Dr.test(g)||(i||(i=_=ze({},_)),_[g]+="px")}else if(u=="defaultValue"&&"value"in o&&o.value==null)u="value";else if(u=="download"&&_===!0)_="";else if(u=="translate"&&_==="no")_=!1;else if(u[0]=="o"&&u[1]=="n"){var m=u.toLowerCase();m=="ondoubleclick"?u="ondblclick":m!="onchange"||a!="input"&&a!="textarea"||Br(o.type)?m=="onfocus"?u="onfocusin":m=="onblur"&&(u="onfocusout"):m=u="oninput",m=="oninput"&&s[u=m]&&(u="oninputCapture")}else c&&u!="children"&&Wr.test(u)?u=u.replace(Ir,"-$&").toLowerCase():_===null&&(_=void 0);s[u]=_}}a=="select"&&(function(l,p){var x=p.defaultValue!=null?p.defaultValue:p.multiple&&Array.isArray(p.value)?p.value:null;x!=null&&(p.value=Ne(l.children).forEach(function(f){f.props.selected=p.multiple?x.indexOf(f.props.value)!=-1:x==f.props.value}))})(o,s),o.class&&!o.className?(s.class=o.class,Object.defineProperty(s,"className",Hr)):o.className&&(s.class=s.className=o.className),n.props=s})(e);else if(typeof e.type=="function"&&("ref"in e.props&&"prototype"in e.type&&e.type.prototype.render&&(e.ref=e.props.ref,delete e.props.ref),e.type.defaultProps)){var t=ze({},e.props);for(var r in e.type.defaultProps)t[r]===void 0&&(t[r]=e.type.defaultProps[r]);e.props=t}e.ref&&!("ref"in e.props)&&Object.defineProperty(e.props,"ref",{value:e.ref,configurable:!0,writable:!0}),e.$$typeof=zr,bt&&bt(e)};Vr=Symbol.for("pv");We=qr()});function z(e,t,r,n,o,a){t||(t={});var s,c,u=t;if("ref"in u&&typeof e!="function")for(c in u={},t)c=="ref"?s=t[c]:u[c]=t[c];var _={type:e,props:u,key:r,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Gr,__v:--jr,__i:-1,__u:0};return(o||a)&&(_.__source=o,_.__self=a),h.vnode&&h.vnode(_),_}var Gr,jr,ne=w(()=>{S();oe();oe();Gr=Symbol.for("pv"),jr=0});var Ft,Ct=w(()=>{Ft=""});var Lt,Et=w(()=>{Lt=""});var Mt,Nt=w(()=>{Mt=""});var Rt,Ot=w(()=>{Rt=""});var At,Pt=w(()=>{At=""});var $t,Tt=w(()=>{$t=""});var zt,Dt=w(()=>{zt=""});var xe,Wt=w(()=>{xe=""});var Ut,It=w(()=>{Ut=""});var Ht,Bt=w(()=>{Ht=""});var qt,Vt=w(()=>{qt=""});var jt,Gt=w(()=>{jt=""});var Xt,Yt=w(()=>{Xt=""});var Jt,Kt=w(()=>{Jt=""});var Zt,Qt=w(()=>{Zt=""});var tr,er=w(()=>{tr=""});var nr,rr=w(()=>{nr=""});var ar,or=w(()=>{ar=""});var _r={};Ye(_r,{AmberHalftone:()=>Sn,ConnectivityGraph:()=>Nn,ConstellationField:()=>gn,DIAGNOSTICS_PANEL_DEFAULTS:()=>ur,DefenseLines:()=>Rn,DiagnosticsPanel:()=>kn,FlowField:()=>wn,FluxVortex:()=>bn,GatewayFlow:()=>Ln,InterfaceLines:()=>Mn,MatrixField:()=>En,NEUFORM_BATCH_DEFAULTS:()=>O,OverrideGrid:()=>Pn,ParticleDrift:()=>vn,ParticleNetwork:()=>yn,PortalField:()=>xn,SignalParticles:()=>Cn,SkeuomorphicToggle:()=>Fn,TopoField:()=>An,WireframeForms:()=>On});function V(e,t,r){return Math.min(r,Math.max(t,e))}function P(e,t,r=1){return Math.max(r,Math.round(e*t))}function fn(e){return e==="cylinders"||e==="sphere"?e:"cube"}function j(e,t=3){let r=Number(e).toFixed(t);return r.includes(".")?r:`${r}.0`}function dn(e,t="dark"){return e==null?t:e==="light"||e===1||e==="1"?"light":"dark"}function ir(){if(typeof document>"u"||typeof window>"u")return"dark";let e=document.documentElement,t=e.dataset.scheme??e.dataset.theme;return t==="light"||t==="dark"?t:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function mn(e){let[t,r]=$e(ir);return re(()=>{if(!e||typeof document>"u"||typeof window>"u")return;let n=document.documentElement,o=window.matchMedia("(prefers-color-scheme: dark)"),a=()=>r(ir()),s=new MutationObserver(a);return s.observe(n,{attributes:!0,attributeFilter:["data-scheme","data-theme"]}),o.addEventListener("change",a),a(),()=>{s.disconnect(),o.removeEventListener("change",a)}},[e]),t}function cr(e,t){return typeof e=="function"?e(t):e}function Be(e,{mode:t}){let r=e.replaceAll("time += 0.015;","time += 0.015 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return t==="light"&&(r=r.replaceAll("ctx.fillStyle = '#020804';",`ctx.fillStyle = '${T}';`).replaceAll("rgba(52,211,153,","rgba(4,120,87,")),r}function hn(e,t){let r=t.mode,n=cr(e.background,r),o=JSON.stringify(e.targets).replace(/</g,"\\u003c"),a=JSON.stringify({mode:r,speed:t.speed,size:t.size,gap:t.gap,length:t.length,density:t.density,strokeWidth:t.strokeWidth,opacity:t.opacity}).replace(/</g,"\\u003c"),s=e.patch?e.patch(e.source,{variant:t.variant,size:t.size,gap:t.gap,length:t.length,density:t.density,strokeWidth:t.strokeWidth,mode:r}):e.source,c=`<style data-threeui-focus>
html, body { width: 100% !important; height: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: ${n} !important; }
body { position: relative !important; display: flex !important; align-items: center !important; justify-content: center !important; }
body > * { visibility: hidden !important; }
body[data-threeui-ready] > [data-threeui-role] { visibility: visible !important; }
[data-threeui-residual] { display: none !important; }
[data-threeui-role="background"] { position: fixed !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; z-index: 0 !important; opacity: 1 !important; pointer-events: none !important; }
[data-threeui-role="ui"] { position: relative !important; z-index: 1 !important; width: min(calc(100% - 32px), var(--threeui-target-width, 1040px)) !important; max-width: none !important; max-height: calc(100% - 32px) !important; margin: auto !important; overflow: auto !important; opacity: 1 !important; transform: none !important; filter: none !important; flex: none !important; box-sizing: border-box !important; }
${e.focusCss??""}
</style>`,u=`<script data-threeui-controls>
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
<\/script>`,_=`<script data-threeui-focus>
(function () {
  var isolated = false;
  function isolate() {
    if (isolated) return;
    var specs = ${o};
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
<\/script>`;return s.replace(/<head([^>]*)>/i,`<head$1>${u}${c}`).replace(/<\/body>/i,`${_}</body>`)}function lr({definition:e,variant:t="cube",mode:r,speed:n=O.speed,size:o=O.size,gap:a=O.gap,length:s=O.length,density:c=O.density,strokeWidth:u=O.strokeWidth,opacity:_=O.opacity,hue:i=O.hue,saturation:g=O.saturation,brightness:m=O.brightness,className:l,style:p}){let x=K(null),f=r??e.defaultMode??O.mode,v=mn(f==="auto"),d=f==="auto"?v:dn(f,O.mode),y=cr(e.background,d),b=V(n,0,3),W=V(o,.05,200),I=V(a,0,64),U=V(s,.35,2.5),M=V(c,.25,2.5),q=V(u,.25,8),F=V(_,.05,1),$=V(i,-180,180),A=V(g,0,2),k=V(m,.35,1.65),Y=be(()=>hn(e,{variant:t,mode:d,speed:O.speed,size:W,gap:I,length:U,density:M,strokeWidth:q,opacity:O.opacity}),[e,d,M,I,U,W,q,t]);re(()=>{let ie=x.current?.contentWindow;ie&&ie.postMessage({type:"threeui-controls",controls:{mode:d,speed:b,size:W,gap:I,length:U,density:M,strokeWidth:q,opacity:F}},"*")},[d,M,I,U,F,W,b,q,Y]);let ue=$===0&&A===1&&k===1?void 0:`hue-rotate(${$}deg) saturate(${A}) brightness(${k})`;return z("iframe",{ref:x,className:l,title:e.title,srcDoc:Y,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:y,filter:ue,...p}})}function N(e){return function(r){return z(lr,{...r,definition:e})}}function kn({variant:e=ur.variant,...t}){let r=sr[e]??sr.layers;return z(lr,{...t,definition:r})}var O,T,Ue,C,gn,vn,yn,bn,xn,wn,Sn,sr,ur,Cn,Fn,En,Ln,Nn,Mn,On,Rn,Pn,An,pr=w(()=>{"use strict";S();ae();Ct();Et();Nt();Ot();Pt();Tt();Dt();Wt();It();Bt();Vt();Gt();Yt();Kt();Qt();er();rr();or();ne();O={mode:"dark",speed:1,size:1,gap:2,length:1,density:1,strokeWidth:1,opacity:1,hue:0,saturation:1,brightness:1},T="#eef1f6";Ue=`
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
`;C={constellationField:{title:"Constellation Field",source:Ft,supportsMode:!0,background:e=>e==="light"?T:"#070914",targets:[{selector:"#constellationCanvas",role:"background"}],patch(e,{size:t,length:r,density:n,strokeWidth:o,mode:a}){let s=e.replace("const LINK = 160;",`const LINK = ${Math.round(160*r)};`).replace("const MAX_NODES = window.innerWidth < 768 ? 40 : 85;",`const MAX_NODES = window.innerWidth < 768 ? ${P(40,n,8)} : ${P(85,n,12)};`).replace("radius: Math.random() * 2.4 + 1.8",`radius: (Math.random() * 2.4 + 1.8) * ${t}`).replace("ctx.lineWidth = 1;",`ctx.lineWidth = ${Number(Math.max(.25,o).toFixed(2))};`).replace("node.x += node.vx;","node.x += node.vx * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("node.y += node.vy;","node.y += node.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return a==="light"&&(s=s.replace("ctx.strokeStyle = '#E6C879';","ctx.strokeStyle = '#8B6914';").replace("ctx.fillStyle = '#E6C879';","ctx.fillStyle = '#8B6914';")),s}},particleDrift:{title:"Particle Drift",source:Lt,supportsMode:!0,background:e=>e==="light"?T:"#030509",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:r,density:n,mode:o}){let a=Math.round(120*r),s=o==="light"?.22:.15,c=e.replace("Array.from({ length: 90 })",`Array.from({ length: ${P(90,n,12)} })`).replace("Array.from({ length: 25 })",`Array.from({ length: ${P(25,n,4)} })`).replace("length: Math.random() * 100 + 50,",`length: (Math.random() * 100 + 50) * ${r},`).replace("n.y += n.vy; // Slow drift","n.y += n.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1); // Slow drift").replace("b.y -= b.speed;","b.y -= b.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("if(d < 120) {",`if(d < ${a}) {`).replace("0.15 * (1 - d/120)",`${s} * (1 - d/${a})`).replace("ctx.lineWidth = 1.5;",`ctx.lineWidth = ${Number((1.5*t).toFixed(2))};`);return o==="light"&&(c=c.replaceAll("rgba(96, 165, 250,","rgba(37, 99, 235,").replaceAll("rgba(156, 163, 175,","rgba(36, 48, 68,").replace("ctx.fillStyle = dist < 180 ? '#60A5FA' : 'rgba(36, 48, 68, 0.4)';","ctx.fillStyle = dist < 180 ? '#2563EB' : 'rgba(36, 48, 68, 0.55)';")),c}},particleNetwork:{title:"Particle Network",source:Mt,supportsMode:!0,background:e=>e==="light"?T:"#05070d",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:r,density:n,mode:o}){let a=e.replace("const particleCount = 200;",`const particleCount = ${P(200,n,40)};`).replace("this.length = Math.random() * 2 + 0.5;",`this.length = (Math.random() * 2 + 0.5) * ${r};`).replace("this.z -= this.speed;","this.z -= this.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("const fov = 300;",`const fov = ${Math.round(300/Math.max(.4,t))};`);return o==="light"&&(a=a.replace("ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';","ctx.fillStyle = 'rgba(238, 241, 246, 0.55)';").replace("const hue = Math.random() > 0.5 ? '200, 220, 255' : '106, 157, 237';","const hue = Math.random() > 0.5 ? '36, 48, 68' : '37, 99, 235';")),a}},fluxVortex:{title:"Flux Vortex",source:Rt,background:"#050505",targets:[{selector:"#webgl-canvas",role:"background"}],patch(e,{size:t,density:r}){return e.replace("const vortexCount = 9500;",`const vortexCount = ${P(9500,r,1200)};`).replace("const particlesCount = 300;",`const particlesCount = ${P(300,r,40)};`).replace("size: 0.006, // Smaller dots requested",`size: ${Number((.006*t).toFixed(4))}, // Smaller dots requested`).replace("size: 0.008,",`size: ${Number((.008*t).toFixed(4))},`)}},portalField:{title:"Portal Field",source:At,background:"#05060a",targets:[{selector:"#webgl-container",role:"background"}],patch(e,{size:t,length:r}){return e.replace("float d1 = sdArc(st, center, 0.6, 0.02, 0.15);",`float d1 = sdArc(st, center, ${j(.6*r,3)}, ${j(.02*t,4)}, 0.15);`).replace("float d2 = sdArc(st, center, 0.65, 0.06, 0.2);",`float d2 = sdArc(st, center, ${j(.65*r,3)}, ${j(.06*t,4)}, 0.2);`)}},flowField:{title:"Flow Field",source:$t,background:"#0a0a0a",targets:[{selector:"#canvas",role:"background"}],patch(e,{size:t,length:r,density:n}){return e.replace(/<script defer src="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js[^>]*><\/script>/,"").replace("const PARTICLE_COUNT = 2500;",`const PARTICLE_COUNT = ${P(2500,n,300)};`).replace("let NOISE_SCALE = 0.0025;",`let NOISE_SCALE = ${Number((.0025/r).toFixed(6))};`).replace("time += 0.0008;","time += 0.0008 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("let vx = Math.cos(angle) * p.speed * SPEED;","let vx = Math.cos(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("let vy = Math.sin(angle) * p.speed * SPEED;","let vy = Math.sin(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);").replace("ctx.lineWidth = p.size;",`ctx.lineWidth = p.size * ${Number(t.toFixed(3))};`)}},amberHalftone:{title:"Amber Halftone",source:zt,supportsMode:!0,background:e=>e==="light"?T:"#0A0A0A",targets:[{selector:"#webgl-halftone",role:"background"}],patch(e,{size:t,length:r,density:n,mode:o}){let a=Number((.085/Math.max(.25,n)).toFixed(4)),s=Math.max(12,Math.ceil(2.8/a)),c=Number((9*t).toFixed(2)),u=Number((6*r).toFixed(2)),_=e.replace("const gridSize = 20;",`const gridSize = ${s};`).replace("positions.push(x * 0.15, y * 0.15, 0);",`positions.push(x * ${a}, y * ${a}, 0);`).replace("float animatedScale = scale * (sin(dist * 6.0 - time * 2.5) * 0.5 + 0.5);",`float animatedScale = scale * (sin(dist * ${j(u,2)} - time * 2.5) * 0.5 + 0.5);`).replace("gl_PointSize = animatedScale * 5.0;",`gl_PointSize = animatedScale * ${j(c,2)};`).replace("material.uniforms.time.value = clock.getElapsedTime();","material.uniforms.time.value = clock.getElapsedTime() * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return o==="light"&&(_=_.replace("renderer.setClearColor(0x0A0A0A, 1);","renderer.setClearColor(0xeef1f6, 1);").replace("color1: { value: new THREE.Color(0xFBBF24) },","color1: { value: new THREE.Color(0xB45309) },").replace("color2: { value: new THREE.Color(0xFFFFFF) }","color2: { value: new THREE.Color(0x1a1f2a) }")),_}},diagnosticsLayers:{title:"Layered Planes",source:xe,supportsMode:!0,background:e=>e==="light"?T:"#020804",targets:[{selector:"#main-container article:nth-of-type(1) .flex-grow",role:"ui",width:"360px"}],focusCss:Ue,patch:Be},diagnosticsNodes:{title:"Node Cubes",source:xe,supportsMode:!0,background:e=>e==="light"?T:"#020804",targets:[{selector:"#main-container article:nth-of-type(2) .flex-grow",role:"ui",width:"360px"}],focusCss:Ue,patch:Be},diagnosticsFlow:{title:"Flowing Mesh",source:xe,supportsMode:!0,background:e=>e==="light"?T:"#020804",targets:[{selector:"#main-container article:nth-of-type(3) .flex-grow",role:"ui",width:"360px"}],focusCss:Ue,patch:Be},signalParticles:{title:"Signal Particles",source:Ut,supportsMode:!0,background:e=>e==="light"?T:"#0a0a0a",targets:[{selector:"#particle-canvas",role:"background"}],patch(e,{size:t,length:r,mode:n}){let o=e.replace("const spacing = 16;",`const spacing = ${Math.max(6,Math.round(16/Math.max(.35,r)))};`).replace("const dotRadius = 1.5;",`const dotRadius = ${Number((1.5*t).toFixed(2))};`).replace("time += 0.02;","time += 0.02 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return n==="light"&&(o=o.replace("ctx.fillStyle = '#3b82f6'; // Blue highlight","ctx.fillStyle = '#1d4ed8'; // Blue highlight").replace("ctx.fillStyle = '#8b5cf6'; // Purple highlight","ctx.fillStyle = '#5b21b6'; // Purple highlight").replace("ctx.fillStyle = `rgba(148, 163, 184, ${alpha})`;","ctx.fillStyle = `rgba(36, 48, 68, ${alpha})`;")),o}},skeuomorphicToggle:{title:"Skeuomorphic Toggle",source:Ht,supportsMode:!0,defaultMode:"auto",background:e=>e==="light"?"#f8fafc":"#0b1220",targets:[{selector:"#skeuomorphic-toggle",role:"ui",width:"192px"}],focusCss:`
#skeuomorphic-toggle {
  width: 12rem !important;
  height: 4rem !important;
  margin: auto !important;
  overflow: visible !important;
  max-height: none !important;
}
`,patch(e,{mode:t}){return t!=="dark"?e:e.replace("var ON_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px), linear-gradient(180deg, #dbeafe 0%, #93c5fd 100%)';","var ON_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.035) 2px, rgba(255,255,255,0.035) 4px), linear-gradient(180deg, #1e3a8a 0%, #172554 100%)';").replace("var OFF_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px), linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 100%)';","var OFF_BG = 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.025) 2px, rgba(255,255,255,0.025) 4px), linear-gradient(180deg, #1e293b 0%, #0f172a 100%)';").replace("var ON_SHADOW = 'inset 0 4px 8px rgba(0,0,0,0.1), inset 0 -2px 4px rgba(255,255,255,0.7), 0 0 0 6px rgba(239, 246, 255, 0.8), 0 0 25px 5px rgba(96, 165, 250, 0.4)';","var ON_SHADOW = 'inset 0 5px 10px rgba(0,0,0,0.52), inset 0 -2px 4px rgba(147,197,253,0.24), 0 0 0 6px rgba(15,23,42,0.96), 0 0 26px 5px rgba(59,130,246,0.42)';").replace("var OFF_SHADOW = 'inset 0 4px 8px rgba(0,0,0,0.12), inset 0 -2px 4px rgba(255,255,255,0.55), 0 0 0 6px rgba(241, 245, 249, 0.9), 0 0 18px 2px rgba(148, 163, 184, 0.25)';","var OFF_SHADOW = 'inset 0 5px 10px rgba(0,0,0,0.56), inset 0 -2px 4px rgba(148,163,184,0.12), 0 0 0 6px rgba(15,23,42,0.96), 0 0 18px 2px rgba(30,64,175,0.2)';").replace("var ON_BORDER = '#60a5fa';","var ON_BORDER = '#3b82f6';").replace("var OFF_BORDER = '#94a3b8';","var OFF_BORDER = '#334155';").replace("background: linear-gradient(180deg, #ffffff 0%, #f4f8ff 100%);","background: linear-gradient(180deg, #e2e8f0 0%, #94a3b8 100%);").replace("border: 1px solid #e0edfa;","border: 1px solid #64748b;")}},matrixField:{title:"Matrix Field",source:qt,background:"#000000",targets:[{selector:"#glcanvas",role:"background"}],patch(e,{size:t,length:r}){return e.replace("float intensity = 0.006;",`float intensity = ${j(.006*t*r,5)};`)}},gatewayFlow:{title:"Gateway Flow",source:jt,supportsMode:!0,background:e=>e==="light"?T:"#000000",targets:[{selector:"#flow-canvas",role:"background"}],patch(e,{size:t,density:r,mode:n}){let o=e.replace("const numPaths = 80;",`const numPaths = ${P(80,r,12)};`).replace("p.t += p.speed;","p.t += p.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 1.2;",`ctx.lineWidth = ${Number((1.2*t).toFixed(2))};`);return n==="light"&&(o=o.replace("ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';","ctx.strokeStyle = 'rgba(26, 31, 42, 0.4)';").replace("ctx.fillStyle = `rgba(255, 255, 255, 0.7)`;","ctx.fillStyle = `rgba(26, 31, 42, 0.75)`;")),o}},connectivityGraph:{title:"Connectivity Graph",source:Xt,supportsMode:!0,defaultMode:"light",background:e=>e==="light"?"#c4d9ef":"#0a1220",targets:[{selector:"#networkCanvas",role:"background"}],patch(e,{size:t,length:r,density:n,mode:o}){let a=e.replace("const particleCount = window.innerWidth < 768 ? 150 : 400;",`const particleCount = window.innerWidth < 768 ? ${P(150,n,30)} : ${P(400,n,60)};`).replace("this.maxLength = 20 + Math.random() * 180;",`this.maxLength = (20 + Math.random() * 180) * ${r};`).replace("this.distance += this.speed;","this.distance += this.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 0.5 + (distRatio * 2);",`ctx.lineWidth = (0.5 + (distRatio * 2)) * ${t};`);return o==="dark"&&(a=a.replace("const lightness = 15 + (distRatio * 35);","const lightness = 58 + (distRatio * 28);").replace("const tailColor = `hsla(${hue}, 90%, ${Math.max(5, lightness - 15)}%, ${this.alpha * 0.05})`;","const tailColor = `hsla(${hue}, 90%, ${Math.max(40, lightness - 15)}%, ${this.alpha * 0.08})`;")),a}},interfaceLines:{title:"Interface Lines",source:Jt,supportsMode:!0,background:e=>e==="light"?T:"#050505",targets:[{selector:"#bg-canvas",role:"background"}],patch(e,{size:t,length:r,density:n,mode:o}){let a=Math.round(120*r),s=e.replace("const numParticles = window.innerWidth < 640 ? 30 : 70;",`const numParticles = window.innerWidth < 640 ? ${P(30,n,8)} : ${P(70,n,12)};`).replace("p.x += p.vx;","p.x += p.vx * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("p.y += p.vy;","p.y += p.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("if (dist < 120)",`if (dist < ${a})`).replace("ctx.lineWidth = 1;",`ctx.lineWidth = ${Number((1*t).toFixed(2))};`);return o==="light"?s=s.replace("ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 + (1 - dist / 120) * 0.42})`;",`ctx.strokeStyle = \`rgba(26, 31, 42, \${0.28 + (1 - dist / ${a}) * 0.42})\`;`).replace("ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';","ctx.fillStyle = 'rgba(26, 31, 42, 0.85)';"):s=s.replace("ctx.strokeStyle = `rgba(255, 255, 255, ${0.28 + (1 - dist / 120) * 0.42})`;",`ctx.strokeStyle = \`rgba(255, 255, 255, \${0.28 + (1 - dist / ${a}) * 0.42})\`;`),s}},wireframeForms:{title:"Wireframe Forms",source:Zt,supportsMode:!0,background:e=>e==="light"?T:"#050505",targets:[{selector:"main",role:"ui",width:"1040px"}],focusCss:`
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
`,patch(e,{variant:t,size:r,length:n,mode:o}){let a=fn(t),s={cube:"<!-- Section 01: Hypercube -->",cylinders:"<!-- Section 02: Logic Cylinders -->",sphere:"<!-- Section 03: Esoteric Sphere -->"}[a],c=e.replace(`${s}
        <div class="group`,`${s}
        <div data-wireframe-selected="${a}" class="group`).replace("this.angleY += 0.005;","this.angleY += 0.005 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("this.angleX += 0.002;","this.angleX += 0.002 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("const s = 80;",`const s = ${Math.round(80*n)};`).replace("const r = 70;",`const r = ${Math.round(70*n)};`).replace("const s = 50; ",`const s = ${Math.round(50*n)}; `).replace("this.ctx.lineWidth = 0.8;",`this.ctx.lineWidth = ${Number((.8*r).toFixed(2))};`);return o==="light"&&(c=c.replace("this.ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.4})`;","this.ctx.strokeStyle = `rgba(26, 31, 42, ${alpha * 0.45})`;").replace("this.ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;","this.ctx.fillStyle = `rgba(26, 31, 42, ${alpha})`;")),c}},defenseLines:{title:"Defense Lines",source:tr,supportsMode:!0,background:e=>e==="light"?"#f4ecec":"#120303",targets:[{selector:"#bg-canvas",role:"background"}],patch(e,{size:t,length:r,density:n,mode:o}){let a=e.replace("const particleCount = window.innerWidth < 768 ? 40 : 100;",`const particleCount = window.innerWidth < 768 ? ${P(40,n,8)} : ${P(100,n,16)};`).replace("baseLength: Math.random() * 80 + 20,",`baseLength: (Math.random() * 80 + 20) * ${r},`).replace("p.y -= p.speedY * 1.5 * (1 + centerProximity * 0.5);","p.y -= p.speedY * 1.5 * (1 + centerProximity * 0.5) * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("ctx.lineWidth = 0.5;",`ctx.lineWidth = ${Number((.5*t).toFixed(2))};`);return o==="light"&&(a=a.replaceAll("rgba(220, 38, 38, 0)","rgba(153, 27, 27, 0)").replace("grad.addColorStop(0.5, `rgba(255, ${38 + brightness}, ${38 + brightness}, ${currentOpacity})`);","grad.addColorStop(0.5, `rgba(185, ${20 + brightness * 0.55}, ${20 + brightness * 0.55}, ${currentOpacity})`);")),a}},overrideGrid:{title:"Override Grid",source:nr,supportsMode:!0,background:e=>e==="light"?T:"#050505",targets:[{selector:"#grid-canvas",role:"background"}],patch(e,{size:t,gap:r,mode:n}){let o=Math.max(8,Math.round(t)),a=Math.max(0,Math.round(r)),s=e.replace("const blockSize = 48;",`const blockSize = ${o};`).replace("const blockGap = 2;",`const blockGap = ${a};`).replace("time += 0.04;","time += 0.04 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);");return n==="light"&&(s=s.replace("ctx.fillStyle = `rgba(249, 115, 22, ${alpha})`;","ctx.fillStyle = `rgba(194, 65, 12, ${alpha * 1.35})`;")),s}},topoField:{title:"Topo Field",source:ar,supportsMode:!0,background:e=>e==="light"?T:"#000000",targets:[{selector:"#topo-canvas",role:"background"}],patch(e,{length:t,density:r,mode:n}){let o=e.replace("float noiseScale = 1.4;",`float noiseScale = ${j(1.4*t,3)};`).replace("float numBands = 10.0;",`float numBands = ${j(10*r,2)};`);return n==="light"&&(o=o.replace("gridLines = clamp(gridLines, 0.0, 1.0) * 0.12;","gridLines = clamp(gridLines, 0.0, 1.0) * 0.55;").replace("float topoLines = smoothstep(0.02, 0.00, triangleWave) * 0.45;","float topoLines = smoothstep(0.03, 0.00, triangleWave) * 0.95;").replace(`vec3 color = vec3(0.0);
                    color += vec3(1.0) * gridLines;
                    color += vec3(1.0) * topoLines;`,`vec3 paper = vec3(0.933, 0.945, 0.965);
                    vec3 ink = vec3(0.12, 0.14, 0.18);
                    float lines = clamp(gridLines + topoLines, 0.0, 1.0);
                    vec3 color = mix(paper, ink, lines);`)),o}}};gn=N(C.constellationField),vn=N(C.particleDrift),yn=N(C.particleNetwork),bn=N(C.fluxVortex),xn=N(C.portalField),wn=N(C.flowField),Sn=N(C.amberHalftone),sr={layers:C.diagnosticsLayers,nodes:C.diagnosticsNodes,flow:C.diagnosticsFlow},ur={...O,variant:"layers"};Cn=N(C.signalParticles),Fn=N(C.skeuomorphicToggle),En=N(C.matrixField),Ln=N(C.gatewayFlow),Nn=N(C.connectivityGraph),Mn=N(C.interfaceLines),On=N(C.wireframeForms),Rn=N(C.defenseLines),Pn=N(C.overrideGrid),An=N(C.topoField)});var fr,dr,mr=w(()=>{"use strict";S();fr=`
attribute vec2 a_position;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`,dr=`
precision highp float;

uniform vec2 u_resolution;
uniform vec2 u_pointer;
uniform float u_time;
uniform float u_variant;
uniform float u_size;
uniform float u_length;
uniform float u_density;
uniform float u_hue;
uniform float u_saturation;
uniform float u_brightness;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float result = 0.0;
  float weight = 0.54;
  for (int i = 0; i < 4; i++) {
    result += valueNoise(p) * weight;
    p = mat2(1.62, 1.21, -1.21, 1.62) * p + 9.13;
    weight *= 0.48;
  }
  return result;
}

vec3 hsv2rgb(vec3 c) {
  vec3 p = abs(fract(c.xxx + vec3(0.0, 0.6666667, 0.3333333)) * 6.0 - 3.0);
  return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y);
}

vec3 accent(float baseHue, float saturationScale) {
  float hue = fract(baseHue + u_hue / 360.0);
  return hsv2rgb(vec3(hue, clamp(u_saturation * saturationScale, 0.0, 1.0), 1.0));
}

vec2 laserProfile(float distanceToLine, float coreWidth, float glowWidth) {
  float core = exp(-pow(distanceToLine / max(coreWidth, 0.0002), 2.0));
  float glow = exp(-pow(distanceToLine / max(glowWidth, 0.001), 1.25));
  return vec2(core, glow);
}

vec3 atmosphericBlade(vec2 p) {
  float drift = sin(u_time * 0.21) * 0.025;
  float center = u_pointer.x * 0.16 + drift;
  float tilt = u_pointer.x * 0.055 + sin(u_time * 0.13) * 0.018;
  float distanceToBeam = abs(p.x - center - p.y * tilt);
  float verticalMask = 1.0 - smoothstep(0.68 * u_length, 1.35 * u_length, abs(p.y));
  vec2 beam = laserProfile(distanceToBeam, 0.0028 * u_size, 0.052 * u_size);

  vec2 fogUv = vec2(p.x * 3.4, p.y * 2.15 - u_time * 0.075);
  fogUv.x += sin(p.y * 3.2 - u_time * 0.17) * 0.18;
  float fogNoise = fbm(fogUv + u_pointer * 0.35);
  float fogEnvelope = exp(-pow(distanceToBeam / (0.24 * u_size), 1.35));
  float fog = smoothstep(0.34, 0.78, fogNoise) * fogEnvelope * u_density * verticalMask;

  float mirageDistance = abs(abs(p.x - center + p.y * tilt * 0.35) - 0.105 * u_length);
  vec2 mirage = laserProfile(mirageDistance, 0.0011 * u_size, 0.016 * u_size);
  float mirageMask = (1.0 - smoothstep(0.08, 1.2, abs(p.y))) * (0.35 + 0.65 * fogNoise);

  vec3 tint = accent(0.43, 0.82);
  vec3 color = vec3(0.0025, 0.004, 0.006);
  color += tint * fog * 0.34;
  color += tint * beam.y * verticalMask * (0.48 + 0.06 * sin(u_time * 1.1));
  color += mix(tint, vec3(1.0), 0.88) * beam.x * verticalMask * 1.65;
  color += tint * mirage.y * mirageMask * 0.12 * u_density;
  color += vec3(0.8, 0.98, 0.9) * mirage.x * mirageMask * 0.35 * u_density;

  float contact = exp(-length(vec2((p.x - center) * 2.5, p.y + 0.77 * u_length)) * 7.0);
  color += tint * contact * 0.45;
  return color;
}

vec3 vanishingArray(vec2 p) {
  vec2 origin = vec2(u_pointer.x * 0.16, 0.12 + u_pointer.y * 0.075);
  vec2 q = p - origin;
  float radius = length(q);
  float angle = atan(q.y, q.x);
  float spokeCount = floor(11.0 + u_density * 10.0);
  float angularDistance = abs(sin(angle * spokeCount));
  float spoke = exp(-angularDistance * max(radius, 0.06) / (0.0075 * u_size));
  float reach = smoothstep(0.035, 0.16, radius) * (1.0 - smoothstep(0.42 * u_length, 1.55 * u_length, radius));
  float lowerField = 1.0 - smoothstep(-0.12, 0.22, q.y);
  float upperField = smoothstep(0.02, 0.52, q.y) * 0.48;
  float fieldMask = max(lowerField, upperField);

  float carrier = 0.55 + 0.45 * sin(radius * 16.0 - u_time * 4.1 + angle * 2.0);
  carrier = pow(max(carrier, 0.0), 7.0);
  float rail = spoke * reach * fieldMask;
  float railCore = pow(rail, 2.1);

  float ringPhase = abs(sin((radius * 13.0 - u_time * 1.5) / max(u_length, 0.35)));
  float rings = exp(-ringPhase / (0.035 * u_size)) * (1.0 - smoothstep(0.1, 1.2, radius)) * lowerField;
  float horizon = exp(-abs(q.y) / (0.0035 * u_size)) * (1.0 - smoothstep(0.12, 1.15, abs(q.x)));

  vec3 violet = accent(0.70, 0.78);
  vec3 amber = accent(0.055, 0.84);
  vec3 railTint = mix(violet, amber, 0.5 + 0.5 * sin(angle * 3.0));
  vec3 color = vec3(0.004, 0.0035, 0.009);
  color += railTint * rail * (0.24 + carrier * 0.72);
  color += mix(railTint, vec3(1.0), 0.9) * railCore * (0.52 + carrier * 0.92);
  color += violet * rings * 0.14 * u_density;
  color += vec3(0.82, 0.9, 1.0) * horizon * 0.38;
  color += violet * exp(-radius * 15.0) * 0.95;
  return color;
}

vec3 prismAperture(vec2 p) {
  vec2 center = u_pointer * vec2(0.12, 0.08);
  vec2 q = p - center;
  float breathing = 0.46 * u_length + sin(u_time * 0.72) * 0.012;
  float warp = (fbm(q * 3.2 + vec2(0.0, -u_time * 0.08)) - 0.5) * 0.025 * u_density;
  float diamond = abs(q.x * 0.82) + abs(q.y) - breathing - warp;
  float innerDiamond = abs(q.x * 0.82) + abs(q.y) - breathing * 0.66 + warp * 0.45;
  vec2 outer = laserProfile(abs(diamond), 0.0024 * u_size, 0.046 * u_size);
  vec2 inner = laserProfile(abs(innerDiamond), 0.0012 * u_size, 0.018 * u_size);

  float edgeMask = 1.0 - smoothstep(0.25, 1.18, length(q));
  float perimeterPhase = sin((q.x - q.y) * 15.0 - u_time * 3.3);
  float packets = pow(max(perimeterPhase, 0.0), 10.0) * outer.y;
  float axisX = exp(-abs(q.x) / (0.002 * u_size)) * (1.0 - smoothstep(0.04, breathing, abs(q.y)));
  float axisY = exp(-abs(q.y) / (0.002 * u_size)) * (1.0 - smoothstep(0.04, breathing, abs(q.x)));

  float redFringe = exp(-pow(abs(diamond - 0.011 * u_size) / (0.011 * u_size), 1.4));
  float blueFringe = exp(-pow(abs(diamond + 0.011 * u_size) / (0.011 * u_size), 1.4));
  vec3 tint = accent(0.79, 0.8);
  vec3 color = vec3(0.004, 0.0025, 0.007);
  color += tint * outer.y * edgeMask * 0.5;
  color += mix(tint, vec3(1.0), 0.9) * outer.x * edgeMask * 1.5;
  color += tint * inner.y * edgeMask * 0.18 * u_density;
  color += vec3(1.0) * inner.x * edgeMask * 0.48 * u_density;
  color += accent(0.98, 0.92) * redFringe * 0.13;
  color += accent(0.54, 0.9) * blueFringe * 0.16;
  color += vec3(0.92, 0.96, 1.0) * (axisX + axisY) * 0.2;
  color += tint * packets * 0.85;
  color += tint * exp(-length(q) * 9.0) * 0.22;
  return color;
}

vec3 halftoneRelay(vec2 p) {
  float center = 0.29 + u_pointer.x * 0.12;
  float bend = sin(p.y * 2.1 - u_time * 0.25) * 0.018;
  float mainDistance = abs(p.x - center - bend);
  float relayDistance = abs(p.x - center + 0.075 * u_length + bend * 0.45);
  vec2 mainBeam = laserProfile(mainDistance, 0.0022 * u_size, 0.072 * u_size);
  vec2 relayBeam = laserProfile(relayDistance, 0.0012 * u_size, 0.025 * u_size);

  vec2 fogUv = vec2(p.x * 3.0, p.y * 2.5 - u_time * 0.1);
  float fogNoise = fbm(fogUv + vec2(sin(u_time * 0.16), 0.0));
  float fog = smoothstep(0.28, 0.78, fogNoise) * exp(-mainDistance * 9.5 / u_size) * u_density;

  float dotScale = mix(9.0, 4.5, clamp((u_density - 0.25) / 2.25, 0.0, 1.0));
  vec2 dotCell = fract(gl_FragCoord.xy / dotScale) - 0.5;
  float dot = 1.0 - smoothstep(0.08, 0.34, length(dotCell));
  float dotMask = dot * smoothstep(0.08, 0.68, fog + mainBeam.y * 0.65);

  float pulse = pow(max(0.0, sin(p.y * 9.0 - u_time * 4.0)), 12.0);
  float horizontalRelay = exp(-abs(p.y + 0.34 - u_pointer.y * 0.08) / (0.0024 * u_size));
  horizontalRelay *= 1.0 - smoothstep(0.1, 1.05 * u_length, abs(p.x - center));

  vec3 tint = accent(0.54, 0.84);
  vec3 color = vec3(0.002, 0.005, 0.009);
  color += tint * fog * 0.24;
  color += tint * mainBeam.y * 0.54;
  color += mix(tint, vec3(1.0), 0.9) * mainBeam.x * 1.48;
  color += tint * relayBeam.y * 0.2;
  color += vec3(0.78, 0.95, 1.0) * relayBeam.x * 0.5;
  color += tint * dotMask * (0.3 + pulse * 0.42);
  color += mix(tint, vec3(1.0), 0.8) * horizontalRelay * (0.22 + pulse * 0.58);
  return color;
}

void main() {
  vec2 p = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  vec3 color;

  if (u_variant < 0.5) {
    color = atmosphericBlade(p);
  } else if (u_variant < 1.5) {
    color = vanishingArray(p);
  } else if (u_variant < 2.5) {
    color = prismAperture(p);
  } else {
    color = halftoneRelay(p);
  }

  float vignette = 1.0 - smoothstep(0.24, 1.45, length(p * vec2(0.72, 0.88)));
  color *= 0.55 + vignette * 0.45;
  color *= u_brightness;
  color = color / (color + vec3(0.72));
  color = pow(max(color, vec3(0.0)), vec3(0.82));
  gl_FragColor = vec4(color, 1.0);
}
`});var vr={};Ye(vr,{LASER_VARIANT_DEFAULTS:()=>we,LaserVariants:()=>Tn});function J(e,t,r){return Math.min(r,Math.max(t,e))}function gr(e,t,r){let n=e.createShader(t);if(!n)throw new Error("Unable to create Laser shader");if(e.shaderSource(n,r),e.compileShader(n),!e.getShaderParameter(n,e.COMPILE_STATUS)){let o=e.getShaderInfoLog(n)??"Laser shader compilation failed";throw e.deleteShader(n),new Error(o)}return n}function Tn({className:e="",style:t,...r}){let n=K(null),o=K(null),a=K(()=>{}),s=K({...we,...r});s.current={...we,...r},re(()=>{let u=n.current,_=o.current;if(!u||!_)return;let i=_.getContext("webgl",{alpha:!1,antialias:!1,powerPreference:"high-performance",premultipliedAlpha:!1});if(!i)return;let g=gr(i,i.VERTEX_SHADER,fr),m=gr(i,i.FRAGMENT_SHADER,dr),l=i.createProgram();if(!l){i.deleteShader(g),i.deleteShader(m);return}if(i.attachShader(l,g),i.attachShader(l,m),i.linkProgram(l),!i.getProgramParameter(l,i.LINK_STATUS)){let R=i.getProgramInfoLog(l)??"Laser program link failed";throw i.deleteProgram(l),i.deleteShader(g),i.deleteShader(m),new Error(R)}let p=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,p),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),i.STATIC_DRAW),i.useProgram(l);let x=i.getAttribLocation(l,"a_position");i.enableVertexAttribArray(x),i.vertexAttribPointer(x,2,i.FLOAT,!1,0,0);let f={resolution:i.getUniformLocation(l,"u_resolution"),pointer:i.getUniformLocation(l,"u_pointer"),time:i.getUniformLocation(l,"u_time"),variant:i.getUniformLocation(l,"u_variant"),size:i.getUniformLocation(l,"u_size"),length:i.getUniformLocation(l,"u_length"),density:i.getUniformLocation(l,"u_density"),hue:i.getUniformLocation(l,"u_hue"),saturation:i.getUniformLocation(l,"u_saturation"),brightness:i.getUniformLocation(l,"u_brightness")},v=window.matchMedia("(prefers-reduced-motion: reduce)"),d=v.matches,y=0,b=!0,W=0,I=0,U=0,M=0,q=performance.now(),F=R=>{let E=s.current,Sr=E.variant in hr?E.variant:we.variant;U+=(W-U)*(d?1:.055),M+=(I-M)*(d?1:.055),i.useProgram(l),i.uniform2f(f.resolution,_.width,_.height),i.uniform2f(f.pointer,U,M),i.uniform1f(f.time,d?2.75:(R-q)*.001*J(E.speed,0,3)),i.uniform1f(f.variant,hr[Sr]),i.uniform1f(f.size,J(E.size,.35,2.5)),i.uniform1f(f.length,J(E.length,.35,2.5)),i.uniform1f(f.density,J(E.density,.25,2.5)),i.uniform1f(f.hue,J(E.hue,-180,180)),i.uniform1f(f.saturation,J(E.saturation,0,2)),i.uniform1f(f.brightness,J(E.brightness,.35,1.65)),i.drawArrays(i.TRIANGLES,0,6)},$=()=>{!d&&b&&!document.hidden&&!y&&(y=window.requestAnimationFrame(A))};function A(R){y=0,F(R),$()}let k=()=>{if(d||!b||document.hidden){y&&window.cancelAnimationFrame(y),y=0,F(performance.now());return}$()};a.current=()=>F(performance.now());let Y=()=>{let R=u.getBoundingClientRect(),E=Math.min(window.devicePixelRatio||1,1.5);_.width=Math.max(1,Math.round(R.width*E)),_.height=Math.max(1,Math.round(R.height*E)),i.viewport(0,0,_.width,_.height),F(performance.now())},ue=R=>{let E=u.getBoundingClientRect();W=(R.clientX-E.left)/Math.max(1,E.width)*2-1,I=-((R.clientY-E.top)/Math.max(1,E.height)*2-1),d&&F(performance.now())},ie=()=>{W=0,I=0,d&&F(performance.now())},qe=R=>{d=R.matches,k()},Ge=new ResizeObserver(Y),je=new IntersectionObserver(([R])=>{b=R?.isIntersecting??!0,k()});return Ge.observe(u),je.observe(u),u.addEventListener("pointermove",ue,{passive:!0}),u.addEventListener("pointerleave",ie,{passive:!0}),document.addEventListener("visibilitychange",k),v.addEventListener("change",qe),Y(),k(),()=>{y&&window.cancelAnimationFrame(y),Ge.disconnect(),je.disconnect(),u.removeEventListener("pointermove",ue),u.removeEventListener("pointerleave",ie),document.removeEventListener("visibilitychange",k),v.removeEventListener("change",qe),a.current=()=>{},i.deleteBuffer(p),i.deleteShader(g),i.deleteShader(m),i.deleteProgram(l)}},[]),re(()=>{a.current()},[r.variant,r.speed,r.size,r.length,r.density,r.hue,r.saturation,r.brightness]);let c=J(s.current.opacity,.05,1);return z("div",{ref:n,className:`threeui-background laser-variant${e?` ${e}`:""}`,style:{background:"#020305",...t},children:z("canvas",{ref:o,"aria-hidden":"true",style:{opacity:c,pointerEvents:"none"}})})}var we,hr,yr=w(()=>{"use strict";S();ae();mr();ne();we={variant:"atmospheric-blade",speed:1,size:1,length:1,density:1,opacity:1,hue:0,saturation:1,brightness:1},hr={"atmospheric-blade":0,"vanishing-array":1,"prism-aperture":2,"halftone-relay":3}});S();S();S();ae();ne();var $n=Ie(()=>Promise.resolve().then(()=>(pr(),_r)).then(e=>({default:e.MatrixField}))),Dn=Ie(()=>Promise.resolve().then(()=>(yr(),vr)).then(e=>({default:e.LaserVariants}))),br=z("div",{className:"threeui-background laser-variant"});function He({variant:e="matrix-field",...t}){return e!=="matrix-field"?z(We,{fallback:br,children:z(Dn,{...t,variant:e})}):z(We,{fallback:br,children:z($n,{...t})})}ae();S();ae();function xr(e){return{render:function(t){xt(t,e)},unmount:function(){kt(e)}}}var zn="isik-huzmesi",Wn={variant:"atmospheric-blade"},Se={taban:158},In=e=>e===void 0||e===""?void 0:isNaN(+e)?e:+e,wr={ton:"hue",doygunluk:"saturation",parlaklik:"brightness",hiz:"speed",mod:"mode"},Un=e=>{let t=/^#?([0-9a-f]{6})$/i.exec((e||"").trim());if(!t)return;let r=parseInt(t[1],16),n=(r>>16)/255,o=(r>>8&255)/255,a=(r&255)/255,s=Math.max(n,o,a),c=s-Math.min(n,o,a);if(!(c<.04))return 60*(s===n?((o-a)/c+6)%6:s===o?(a-n)/c+2:(n-o)/c+4)},Ve=matchMedia("(prefers-reduced-motion: reduce)");document.querySelectorAll(`[data-animasyon="${zn}"]`).forEach(e=>{if(e.dataset.kuruldu)return;e.dataset.kuruldu="1",getComputedStyle(e).position==="static"&&(e.style.position="relative"),e.style.overflow="hidden",Se.foto||(e.setAttribute("aria-hidden","true"),e.style.pointerEvents="none");let t={...Wn},r=Un(e.dataset.renk);r!==void 0&&(Se.metal?(t.tintHue=r,t.tintAmount=.8):Se.taban!==void 0&&(t.hue=(r-Se.taban+540)%360-180));for(let c in wr){let u=In(e.dataset[c]);u!==void 0&&(t[wr[c]]=u)}let n=null,o=null,a=()=>{n||Ve.matches||(o=document.createElement("div"),o.style.cssText="position:absolute;inset:0;opacity:0;transition:opacity .8s",e.prepend(o),n=xr(o),n.render(te(He,t)),o.querySelectorAll("iframe").forEach(c=>c.tabIndex=-1),setTimeout(()=>{o&&(o.style.opacity=1)},250))},s=()=>{n&&(n.unmount(),o.remove(),n=o=null)};new IntersectionObserver(c=>c[c.length-1].isIntersecting?a():s(),{rootMargin:"200px"}).observe(e),Ve.addEventListener("change",()=>{Ve.matches&&s()})});})();
