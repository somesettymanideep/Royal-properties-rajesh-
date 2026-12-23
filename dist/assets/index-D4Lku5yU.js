var Fb=Object.defineProperty;var Bb=(o,t,i)=>t in o?Fb(o,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[t]=i;var je=(o,t,i)=>Bb(o,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Oh={exports:{}},xl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cv;function Hb(){if(Cv)return xl;Cv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var g in l)g!=="key"&&(u[g]=l[g])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return xl.Fragment=t,xl.jsx=i,xl.jsxs=i,xl}var Dv;function Gb(){return Dv||(Dv=1,Oh.exports=Hb()),Oh.exports}var f=Gb(),Ph={exports:{}},dt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lv;function Vb(){if(Lv)return dt;Lv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),T=Symbol.iterator;function E(U){return U===null||typeof U!="object"?null:(U=T&&U[T]||U["@@iterator"],typeof U=="function"?U:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,y={};function A(U,J,_e){this.props=U,this.context=J,this.refs=y,this.updater=_e||C}A.prototype.isReactComponent={},A.prototype.setState=function(U,J){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,J,"setState")},A.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function I(){}I.prototype=A.prototype;function P(U,J,_e){this.props=U,this.context=J,this.refs=y,this.updater=_e||C}var F=P.prototype=new I;F.constructor=P,b(F,A.prototype),F.isPureReactComponent=!0;var L=Array.isArray;function M(){}var D={H:null,A:null,T:null,S:null},j=Object.prototype.hasOwnProperty;function G(U,J,_e){var Me=_e.ref;return{$$typeof:o,type:U,key:J,ref:Me!==void 0?Me:null,props:_e}}function Y(U,J){return G(U.type,J,U.props)}function ae(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function W(U){var J={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(_e){return J[_e]})}var ue=/\/+/g;function oe(U,J){return typeof U=="object"&&U!==null&&U.key!=null?W(""+U.key):J.toString(36)}function Z(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(M,M):(U.status="pending",U.then(function(J){U.status==="pending"&&(U.status="fulfilled",U.value=J)},function(J){U.status==="pending"&&(U.status="rejected",U.reason=J)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function B(U,J,_e,Me,be){var He=typeof U;(He==="undefined"||He==="boolean")&&(U=null);var at=!1;if(U===null)at=!0;else switch(He){case"bigint":case"string":case"number":at=!0;break;case"object":switch(U.$$typeof){case o:case t:at=!0;break;case v:return at=U._init,B(at(U._payload),J,_e,Me,be)}}if(at)return be=be(U),at=Me===""?"."+oe(U,0):Me,L(be)?(_e="",at!=null&&(_e=at.replace(ue,"$&/")+"/"),B(be,J,_e,"",function(Lt){return Lt})):be!=null&&(ae(be)&&(be=Y(be,_e+(be.key==null||U&&U.key===be.key?"":(""+be.key).replace(ue,"$&/")+"/")+at)),J.push(be)),1;at=0;var Se=Me===""?".":Me+":";if(L(U))for(var Ge=0;Ge<U.length;Ge++)Me=U[Ge],He=Se+oe(Me,Ge),at+=B(Me,J,_e,He,be);else if(Ge=E(U),typeof Ge=="function")for(U=Ge.call(U),Ge=0;!(Me=U.next()).done;)Me=Me.value,He=Se+oe(Me,Ge++),at+=B(Me,J,_e,He,be);else if(He==="object"){if(typeof U.then=="function")return B(Z(U),J,_e,Me,be);throw J=String(U),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return at}function $(U,J,_e){if(U==null)return U;var Me=[],be=0;return B(U,Me,"","",function(He){return J.call(_e,He,be++)}),Me}function ne(U){if(U._status===-1){var J=U._result,_e=J();_e.then(function(Me){(U._status===0||U._status===-1)&&(U._status=1,U._result=Me,_e.status===void 0&&(_e.status="fulfilled",_e.value=Me))},function(Me){(U._status===0||U._status===-1)&&(U._status=2,U._result=Me,_e.status===void 0&&(_e.status="rejected",_e.reason=Me))}),U._status===-1&&(U._status=0,U._result=_e)}if(U._status===1)return U._result.default;throw U._result}var de=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function Ae(U){var J=D.T,_e={};_e.types=J!==null?J.types:null,D.T=_e;try{var Me=U(),be=D.S;be!==null&&be(_e,Me),typeof Me=="object"&&Me!==null&&typeof Me.then=="function"&&Me.then(M,de)}catch(He){de(He)}finally{J!==null&&_e.types!==null&&(J.types=_e.types),D.T=J}}function ke(U){var J=D.T;if(J!==null){var _e=J.types;_e===null?J.types=[U]:_e.indexOf(U)===-1&&_e.push(U)}else Ae(ke.bind(null,U))}var ft={map:$,forEach:function(U,J,_e){$(U,function(){J.apply(this,arguments)},_e)},count:function(U){var J=0;return $(U,function(){J++}),J},toArray:function(U){return $(U,function(J){return J})||[]},only:function(U){if(!ae(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return dt.Activity=x,dt.Children=ft,dt.Component=A,dt.Fragment=i,dt.Profiler=l,dt.PureComponent=P,dt.StrictMode=s,dt.Suspense=p,dt.ViewTransition=S,dt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=D,dt.__COMPILER_RUNTIME={__proto__:null,c:function(U){return D.H.useMemoCache(U)}},dt.addTransitionType=ke,dt.cache=function(U){return function(){return U.apply(null,arguments)}},dt.cacheSignal=function(){return null},dt.cloneElement=function(U,J,_e){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var Me=b({},U.props),be=U.key;if(J!=null)for(He in J.key!==void 0&&(be=""+J.key),J)!j.call(J,He)||He==="key"||He==="__self"||He==="__source"||He==="ref"&&J.ref===void 0||(Me[He]=J[He]);var He=arguments.length-2;if(He===1)Me.children=_e;else if(1<He){for(var at=Array(He),Se=0;Se<He;Se++)at[Se]=arguments[Se+2];Me.children=at}return G(U.type,be,Me)},dt.createContext=function(U){return U={$$typeof:h,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:u,_context:U},U},dt.createElement=function(U,J,_e){var Me,be={},He=null;if(J!=null)for(Me in J.key!==void 0&&(He=""+J.key),J)j.call(J,Me)&&Me!=="key"&&Me!=="__self"&&Me!=="__source"&&(be[Me]=J[Me]);var at=arguments.length-2;if(at===1)be.children=_e;else if(1<at){for(var Se=Array(at),Ge=0;Ge<at;Ge++)Se[Ge]=arguments[Ge+2];be.children=Se}if(U&&U.defaultProps)for(Me in at=U.defaultProps,at)be[Me]===void 0&&(be[Me]=at[Me]);return G(U,He,be)},dt.createRef=function(){return{current:null}},dt.forwardRef=function(U){return{$$typeof:g,render:U}},dt.isValidElement=ae,dt.lazy=function(U){return{$$typeof:v,_payload:{_status:-1,_result:U},_init:ne}},dt.memo=function(U,J){return{$$typeof:m,type:U,compare:J===void 0?null:J}},dt.startTransition=Ae,dt.unstable_useCacheRefresh=function(){return D.H.useCacheRefresh()},dt.use=function(U){return D.H.use(U)},dt.useActionState=function(U,J,_e){return D.H.useActionState(U,J,_e)},dt.useCallback=function(U,J){return D.H.useCallback(U,J)},dt.useContext=function(U){return D.H.useContext(U)},dt.useDebugValue=function(){},dt.useDeferredValue=function(U,J){return D.H.useDeferredValue(U,J)},dt.useEffect=function(U,J){return D.H.useEffect(U,J)},dt.useEffectEvent=function(U){return D.H.useEffectEvent(U)},dt.useId=function(){return D.H.useId()},dt.useImperativeHandle=function(U,J,_e){return D.H.useImperativeHandle(U,J,_e)},dt.useInsertionEffect=function(U,J){return D.H.useInsertionEffect(U,J)},dt.useLayoutEffect=function(U,J){return D.H.useLayoutEffect(U,J)},dt.useMemo=function(U,J){return D.H.useMemo(U,J)},dt.useOptimistic=function(U,J){return D.H.useOptimistic(U,J)},dt.useReducer=function(U,J,_e){return D.H.useReducer(U,J,_e)},dt.useRef=function(U){return D.H.useRef(U)},dt.useState=function(U){return D.H.useState(U)},dt.useSyncExternalStore=function(U,J,_e){return D.H.useSyncExternalStore(U,J,_e)},dt.useTransition=function(){return D.H.useTransition()},dt.version="19.3.1",dt}var Uv;function op(){return Uv||(Uv=1,Ph.exports=Vb()),Ph.exports}var ot=op(),Ih={exports:{}},vl={},zh={exports:{}},Fh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ov;function kb(){return Ov||(Ov=1,(function(o){function t(Z,B){var $=Z.length;Z.push(B);e:for(;0<$;){var ne=$-1>>>1,de=Z[ne];if(0<l(de,B))Z[ne]=B,Z[$]=de,$=ne;else break e}}function i(Z){return Z.length===0?null:Z[0]}function s(Z){if(Z.length===0)return null;var B=Z[0],$=Z.pop();if($!==B){Z[0]=$;e:for(var ne=0,de=Z.length,Ae=de>>>1;ne<Ae;){var ke=2*(ne+1)-1,ft=Z[ke],U=ke+1,J=Z[U];if(0>l(ft,$))U<de&&0>l(J,ft)?(Z[ne]=J,Z[U]=$,ne=U):(Z[ne]=ft,Z[ke]=$,ne=ke);else if(U<de&&0>l(J,$))Z[ne]=J,Z[U]=$,ne=U;else break e}}return B}function l(Z,B){var $=Z.sortIndex-B.sortIndex;return $!==0?$:Z.id-B.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,g=h.now();o.unstable_now=function(){return h.now()-g}}var p=[],m=[],v=1,x=null,S=3,T=!1,E=!1,C=!1,b=!1,y=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function P(Z){for(var B=i(m);B!==null;){if(B.callback===null)s(m);else if(B.startTime<=Z)s(m),B.sortIndex=B.expirationTime,t(p,B);else break;B=i(m)}}function F(Z){if(C=!1,P(Z),!E)if(i(p)!==null)E=!0,L||(L=!0,ae());else{var B=i(m);B!==null&&oe(F,B.startTime-Z)}}var L=!1,M=-1,D=5,j=-1;function G(){return b?!0:!(o.unstable_now()-j<D)}function Y(){if(b=!1,L){var Z=o.unstable_now();j=Z;var B=!0;try{e:{E=!1,C&&(C=!1,A(M),M=-1),T=!0;var $=S;try{t:{for(P(Z),x=i(p);x!==null&&!(x.expirationTime>Z&&G());){var ne=x.callback;if(typeof ne=="function"){x.callback=null,S=x.priorityLevel;var de=ne(x.expirationTime<=Z);if(Z=o.unstable_now(),typeof de=="function"){x.callback=de,P(Z),B=!0;break t}x===i(p)&&s(p),P(Z)}else s(p);x=i(p)}if(x!==null)B=!0;else{var Ae=i(m);Ae!==null&&oe(F,Ae.startTime-Z),B=!1}}break e}finally{x=null,S=$,T=!1}B=void 0}}finally{B?ae():L=!1}}}var ae;if(typeof I=="function")ae=function(){I(Y)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,ue=W.port2;W.port1.onmessage=Y,ae=function(){ue.postMessage(null)}}else ae=function(){y(Y,0)};function oe(Z,B){M=y(function(){Z(o.unstable_now())},B)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Z){Z.callback=null},o.unstable_forceFrameRate=function(Z){0>Z||125<Z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<Z?Math.floor(1e3/Z):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(Z){switch(S){case 1:case 2:case 3:var B=3;break;default:B=S}var $=S;S=B;try{return Z()}finally{S=$}},o.unstable_requestPaint=function(){b=!0},o.unstable_runWithPriority=function(Z,B){switch(Z){case 1:case 2:case 3:case 4:case 5:break;default:Z=3}var $=S;S=Z;try{return B()}finally{S=$}},o.unstable_scheduleCallback=function(Z,B,$){var ne=o.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?ne+$:ne):$=ne,Z){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=$+de,Z={id:v++,callback:B,priorityLevel:Z,startTime:$,expirationTime:de,sortIndex:-1},$>ne?(Z.sortIndex=$,t(m,Z),i(p)===null&&Z===i(m)&&(C?(A(M),M=-1):C=!0,oe(F,$-ne))):(Z.sortIndex=de,t(p,Z),E||T||(E=!0,L||(L=!0,ae()))),Z},o.unstable_shouldYield=G,o.unstable_wrapCallback=function(Z){var B=S;return function(){var $=S;S=B;try{return Z.apply(this,arguments)}finally{S=$}}}})(Fh)),Fh}var Pv;function jb(){return Pv||(Pv=1,zh.exports=kb()),zh.exports}var Bh={exports:{}},Hn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iv;function Xb(){if(Iv)return Hn;Iv=1;var o=op();function t(v){var x="https://react.dev/errors/"+v;if(1<arguments.length){x+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)x+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+x+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function g(v,x,S){var T=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:T==null?null:T===h?h:""+T,children:v,containerInfo:x,implementation:S}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,x){if(v==="font")return"";if(typeof x=="string")return x==="use-credentials"?x:""}return Hn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Hn.browser=function(v){return{$$typeof:u,_reason:v}},Hn.createPortal=function(v,x){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!x||x.nodeType!==1&&x.nodeType!==9&&x.nodeType!==11)throw Error(t(299));return g(v,x,null,S)},Hn.flushSync=function(v){var x=p.T,S=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=x,s.p=S,s.d.f()}},Hn.preconnect=function(v,x){typeof v=="string"&&(x?(x=x.crossOrigin,x=typeof x=="string"?x==="use-credentials"?x:"":void 0):x=null,s.d.C(v,x))},Hn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Hn.preinit=function(v,x){if(typeof v=="string"&&x&&typeof x.as=="string"){var S=x.as,T=m(S,x.crossOrigin),E=typeof x.integrity=="string"?x.integrity:void 0,C=typeof x.fetchPriority=="string"?x.fetchPriority:void 0;S==="style"?s.d.S(v,typeof x.precedence=="string"?x.precedence:void 0,{crossOrigin:T,integrity:E,fetchPriority:C}):S==="script"&&s.d.X(v,{crossOrigin:T,integrity:E,fetchPriority:C,nonce:typeof x.nonce=="string"?x.nonce:void 0})}},Hn.preinitModule=function(v,x){if(typeof v=="string")if(typeof x=="object"&&x!==null){if(x.as==null||x.as==="script"){var S=m(x.as,x.crossOrigin);s.d.M(v,{crossOrigin:S,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0})}}else x==null&&s.d.M(v)},Hn.preload=function(v,x){if(typeof v=="string"&&typeof x=="object"&&x!==null&&typeof x.as=="string"){var S=x.as,T=m(S,x.crossOrigin);s.d.L(v,S,{crossOrigin:T,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,type:typeof x.type=="string"?x.type:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0,referrerPolicy:typeof x.referrerPolicy=="string"?x.referrerPolicy:void 0,imageSrcSet:typeof x.imageSrcSet=="string"?x.imageSrcSet:void 0,imageSizes:typeof x.imageSizes=="string"?x.imageSizes:void 0,media:typeof x.media=="string"?x.media:void 0})}},Hn.preloadModule=function(v,x){if(typeof v=="string")if(x){var S=m(x.as,x.crossOrigin);s.d.m(v,{as:typeof x.as=="string"&&x.as!=="script"?x.as:void 0,crossOrigin:S,integrity:typeof x.integrity=="string"?x.integrity:void 0,nonce:typeof x.nonce=="string"?x.nonce:void 0,fetchPriority:typeof x.fetchPriority=="string"?x.fetchPriority:void 0})}else s.d.m(v)},Hn.requestFormReset=function(v){s.d.r(v)},Hn.unstable_batchedUpdates=function(v,x){return v(x)},Hn.useFormState=function(v,x,S){return p.H.useFormState(v,x,S)},Hn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Hn.version="19.3.1",Hn}var zv;function Wb(){if(zv)return Bh.exports;zv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Bh.exports=Xb(),Bh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fv;function qb(){if(Fv)return vl;Fv=1;var o=jb(),t=op(),i=Wb();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function g(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var c=a.return;if(c===null)break;var d=c.alternate;if(d===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===d.child){for(d=c.child;d;){if(d===a)return p(c),e;if(d===r)return p(c),n;d=d.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=d;else{for(var _=!1,w=c.child;w;){if(w===a){_=!0,a=c,r=d;break}if(w===r){_=!0,r=c,a=d;break}w=w.sibling}if(!_){for(w=d.child;w;){if(w===a){_=!0,a=d,r=c;break}if(w===r){_=!0,r=d,a=c;break}w=w.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}function x(e,n,a,r,c,d){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,c,d)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&x(e.child,n,a,r,c,d))return!0;e=e.sibling}return!1}function S(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function T(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function E(e){var n=[null,null],a=S(e);return a===null||C(n,e,a.child,{foundSelf:!1}),n}function C(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(e,n,a.child,r))return!0;a=a.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,A=null;function I(e,n,a){return e===a?!0:e===n?(y=e,!0):!1}function P(e,n,a){return e===a?(A=e,!1):e===n?(A!==null&&(y=e),!0):!1}function F(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function L(e,n,a){for(var r=0,c=e;c;c=a(c))r++;c=0;for(var d=n;d;d=a(d))c++;for(;0<r-c;)e=a(e),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var M=Object.assign,D=Symbol.for("react.element"),j=Symbol.for("react.transitional.element"),G=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),ae=Symbol.for("react.strict_mode"),W=Symbol.for("react.profiler"),ue=Symbol.for("react.consumer"),oe=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),B=Symbol.for("react.suspense"),$=Symbol.for("react.suspense_list"),ne=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),Ae=Symbol.for("react.activity"),ke=Symbol.for("react.legacy_hidden"),ft=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),_e=Symbol.iterator;function Me(e){return e===null||typeof e!="object"?null:(e=_e&&e[_e]||e["@@iterator"],typeof e=="function"?e:null)}var be=Symbol.for("react.client.reference");function He(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===be?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Y:return"Fragment";case W:return"Profiler";case ae:return"StrictMode";case B:return"Suspense";case $:return"SuspenseList";case Ae:return"Activity";case U:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case G:return"Portal";case oe:return e.displayName||"Context";case ue:return(e._context.displayName||"Context")+".Consumer";case Z:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ne:return n=e.displayName||null,n!==null?n:He(e.type)||"Memo";case de:n=e._payload,e=e._init;try{return He(e(n))}catch{}}return null}var at=Array.isArray,Se=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ge=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Lt={pending:!1,data:null,method:null,action:null},St=[],sn=-1;function It(e){return{current:e}}function Ht(e){0>sn||(e.current=St[sn],St[sn]=null,sn--)}function st(e,n){sn++,St[sn]=e.current,e.current=n}var hn=It(null),ln=It(null),mn=It(null),Ln=It(null);function Un(e,n){switch(st(mn,n),st(ln,e),st(hn,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Bx(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Bx(n),e=Hx(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ht(hn),st(hn,e)}function X(){Ht(hn),Ht(ln),Ht(mn)}function Gn(e){var n=e.memoizedState;n!==null&&(Kr._currentValue=n.memoizedState,st(Ln,e)),n=hn.current;var a=Hx(n,e.type);n!==a&&(st(ln,e),st(hn,a))}function Vt(e){ln.current===e&&(Ht(hn),Ht(ln)),Ln.current===e&&(Ht(Ln),Kr._currentValue=Lt)}var Yt,Le;function Zt(e){if(Yt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Yt=n&&n[1]||"",Le=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yt+e+Le}var it=!1;function lt(e,n){if(!e||it)return"";it=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var ve=function(){throw Error()};if(Object.defineProperty(ve.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ve,[])}catch(ze){var q=ze}Reflect.construct(e,[],ve)}else{try{ve.call()}catch(ze){q=ze}ve=!1;try{var se=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ve=!0,new e}finally{ve&&(se!==void 0?Object.defineProperty(e.prototype,"props",se):delete e.prototype.props)}}}else{try{throw Error()}catch(ze){q=ze}(ve=e())&&typeof ve.catch=="function"&&ve.catch(function(){})}}catch(ze){if(ze&&q&&typeof ze.stack=="string")return[ze.stack,q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=r.DetermineComponentFrameRoot(),_=d[0],w=d[1];if(_&&w){var z=_.split(`
`),Q=w.split(`
`);for(c=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;c<Q.length&&!Q[c].includes("DetermineComponentFrameRoot");)c++;if(r===z.length||c===Q.length)for(r=z.length-1,c=Q.length-1;1<=r&&0<=c&&z[r]!==Q[c];)c--;for(;1<=r&&0<=c;r--,c--)if(z[r]!==Q[c]){if(r!==1||c!==1)do if(r--,c--,0>c||z[r]!==Q[c]){var le=`
`+z[r].replace(" at new "," at ");return e.displayName&&le.includes("<anonymous>")&&(le=le.replace("<anonymous>",e.displayName)),le}while(1<=r&&0<=c);break}}}finally{it=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Zt(a):""}function O(e,n){switch(e.tag){case 26:case 27:case 5:return Zt(e.type);case 16:return Zt("Lazy");case 13:return e.child!==n&&n!==null?Zt("Suspense Fallback"):Zt("Suspense");case 19:return Zt("SuspenseList");case 0:case 15:return lt(e.type,!1);case 11:return lt(e.type.render,!1);case 1:return lt(e.type,!0);case 31:return Zt("Activity");case 30:return Zt("ViewTransition");default:return""}}function N(e){try{var n="",a=null;do n+=O(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var te=Object.prototype.hasOwnProperty,Ee=o.unstable_scheduleCallback,xe=o.unstable_cancelCallback,Re=o.unstable_shouldYield,Ue=o.unstable_requestPaint,he=o.unstable_now,pe=o.unstable_getCurrentPriorityLevel,Ce=o.unstable_ImmediatePriority,qe=o.unstable_UserBlockingPriority,H=o.unstable_NormalPriority,me=o.unstable_LowPriority,Te=o.unstable_IdlePriority,we=o.log,Pe=o.unstable_setDisableYieldValue,Oe=null,Ke=null;function ye(e){if(typeof we=="function"&&Pe(e),Ke&&typeof Ke.setStrictMode=="function")try{Ke.setStrictMode(Oe,e)}catch{}}var tt=Math.clz32?Math.clz32:gt,Qe=Math.log,Be=Math.LN2;function gt(e){return e>>>=0,e===0?32:31-(Qe(e)/Be|0)|0}var nn=256,Vn=262144,Rs=4194304;function Ui(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function cr(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var c=0,d=e.suspendedLanes,_=e.pingedLanes;e=e.warmLanes;var w=r&134217727;return w!==0?(r=w&~d,r!==0?c=Ui(r):(_&=w,_!==0?c=Ui(_):a||(a=w&~e,a!==0&&(c=Ui(a))))):(w=r&~d,w!==0?c=Ui(w):_!==0?c=Ui(_):a||(a=r&~e,a!==0&&(c=Ui(a)))),c===0?0:n!==0&&n!==c&&(n&d)===0&&(d=c&-c,a=n&-n,d>=a||d===32&&(a&4194048)!==0)?n:c}function ja(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Eo(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-tt(a),c=1<<r;n|=e[r],a&=~c}return n}function ga(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ur(){var e=Rs;return Rs<<=1,(Rs&62914560)===0&&(Rs=4194304),e}function dr(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Xa(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function fr(e,n,a,r,c,d){var _=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var w=e.entanglements,z=e.expirationTimes,Q=e.hiddenUpdates;for(a=_&~a;0<a;){var le=31-tt(a),ve=1<<le;w[le]=0,z[le]=-1;var q=Q[le];if(q!==null)for(Q[le]=null,le=0;le<q.length;le++){var se=q[le];se!==null&&(se.lane&=-536870913)}a&=~ve}r!==0&&To(e,r,0),d!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=d&~(_&~n))}function To(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-tt(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Ao(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-tt(a),c=1<<r;c&n|e[r]&n&&(e[r]|=n),a&=~c}}function Wa(e,n){var a=n&-n;return a=(a&42)!==0?1:wo(a),(a&(e.suspendedLanes|n))!==0?0:a}function wo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function hr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function No(){var e=Ge.p;return e!==0?e:(e=window.event,e===void 0?32:Mv(e.type))}function Bl(e,n){var a=Ge.p;try{return Ge.p=e,n()}finally{Ge.p=a}}var Oi=Math.random().toString(36).slice(2),En="__reactFiber$"+Oi,On="__reactProps$"+Oi,R="__reactContainer$"+Oi,k="__reactEvents$"+Oi,fe="__reactListeners$"+Oi,ie="__reactHandles$"+Oi,re="__reactResources$"+Oi,Ne="__reactMarker$"+Oi,Xe="__reactLoad$"+Oi;function De(e){delete e[En],delete e[On],delete e[fe],delete e[ie]}function Ie(e){var n;if(n=e[En])return n;for(var a=e.parentNode;a;){if(n=a[R]||a[En]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=iv(e);e!==null;){if(a=e[En])return a;e=iv(e)}return n}e=a,a=e.parentNode}return null}function Je(e){if(e=e[En]||e[R]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function nt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function mt(e){var n=e[re];return n||(n=e[re]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Fe(e){e[Ne]=!0}function _t(e){e[Xe]=void 0}var an=new Set,kt={};function Rt(e,n){cn(e,n),cn(e+"Capture",n)}function cn(e,n){for(kt[e]=n,e=0;e<n.length;e++)an.add(n[e])}var Ye=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Nn={},Ut={};function xa(e){return te.call(Ut,e)?!0:te.call(Nn,e)?!1:Ye.test(e)?Ut[e]=!0:(Nn[e]=!0,!1)}var ct=!1;function Cs(){var e=ct;return ct=!1,e}function li(e,n,a){if(xa(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function _i(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function pt(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function zt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ei(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Jt(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,d=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(_){a=""+_,d.call(this,_)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function un(e){if(!e._valueTracker){var n=ei(e)?"checked":"value";e._valueTracker=Jt(e,n,""+e[n])}}function ci(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=ei(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var Hl=/[\n"\\]/g;function yi(e){return e.replace(Hl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ud(e,n,a,r,c,d,_,w){e.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?e.type=_:e.removeAttribute("type"),n!=null?_==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+zt(n)):e.value!==""+zt(n)&&(e.value=""+zt(n)):_!=="submit"&&_!=="reset"||e.removeAttribute("value"),n!=null?_==="number"&&e.value==n?dd(e,zt(e.value)):dd(e,zt(n)):a!=null?dd(e,zt(a)):r!=null&&e.removeAttribute("value"),c==null&&d!=null&&(e.defaultChecked=!!d),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.name=""+zt(w):e.removeAttribute("name")}function Np(e,n,a,r,c,d,_,w){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.type=d),n!=null||a!=null){if(!(d!=="submit"&&d!=="reset"||n!=null)){un(e);return}a=a!=null?""+zt(a):"",n=n!=null?""+zt(n):a,w||n===e.value||(e.value=n),e.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=w?e.checked:!!r,e.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(e.name=_),un(e)}function dd(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function mr(e,n,a,r){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&r&&(e[a].defaultSelected=!0)}else{for(a=""+zt(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,r&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function Rp(e,n,a){if(n!=null&&(n=""+zt(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+zt(a):""}function Cp(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(at(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=zt(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),un(e)}function pr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var rS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Dp(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||rS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Lp(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",ct=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Dp(e,c,r),ct=!0)}else for(var d in n)n.hasOwnProperty(d)&&Dp(e,d,n[d])}function fd(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var oS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),lS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gl(e){return lS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ki(){}var hd=null;function md(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gr=null,xr=null;function Up(e){var n=Je(e);if(n&&(e=n.stateNode)){var a=e[On]||null;e:switch(e=n.stateNode,n.type){case"input":if(ud(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+yi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var c=r[On]||null;if(!c)throw Error(s(90));ud(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&ci(r)}break e;case"textarea":Rp(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&mr(e,!!a.multiple,n,!1)}}}var pd=!1;function Op(e,n,a){if(pd)return e(n,a);pd=!0;try{var r=e(n);return r}finally{if(pd=!1,(gr!==null||xr!==null)&&(Gc(),gr&&(n=gr,e=xr,xr=gr=null,Up(n),e)))for(n=0;n<e.length;n++)Up(e[n])}}function Ro(e,n){var a=e.stateNode;if(a===null)return null;var r=a[On]||null;if(r===null)return null;a=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),gd=!1;if(va)try{var Co={};Object.defineProperty(Co,"passive",{get:function(){gd=!0}}),window.addEventListener("test",Co,Co),window.removeEventListener("test",Co,Co)}catch{gd=!1}var qa=null,xd=null,Vl=null;function Pp(){if(Vl)return Vl;var e,n=xd,a=n.length,r,c="value"in qa?qa.value:qa.textContent,d=c.length;for(e=0;e<a&&n[e]===c[e];e++);var _=a-e;for(r=1;r<=_&&n[a-r]===c[d-r];r++);return Vl=c.slice(e,1<r?1-r:void 0)}function kl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function jl(){return!0}function Ip(){return!1}function qn(e){function n(a,r,c,d,_){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=d,this.target=_,this.currentTarget=null;for(var w in e)e.hasOwnProperty(w)&&(a=e[w],this[w]=a?a(d):d[w]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?jl:Ip,this.isPropagationStopped=Ip,this}return M(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=jl)},persist:function(){},isPersistent:jl}),n}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xl=qn(Ya),Do=M({},Ya,{view:0,detail:0}),cS=qn(Do),vd,_d,Lo,Wl=M({},Do,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Lo&&(Lo&&e.type==="mousemove"?(vd=e.screenX-Lo.screenX,_d=e.screenY-Lo.screenY):_d=vd=0,Lo=e),vd)},movementY:function(e){return"movementY"in e?e.movementY:_d}}),zp=qn(Wl),uS=M({},Wl,{dataTransfer:0}),dS=qn(uS),fS=M({},Do,{relatedTarget:0}),yd=qn(fS),hS=M({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),mS=qn(hS),pS=M({},Ya,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),gS=qn(pS),xS=M({},Ya,{data:0}),Fp=qn(xS),vS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_S={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function SS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=yS[e])?!!n[e]:!1}function Sd(){return SS}var bS=M({},Do,{key:function(e){if(e.key){var n=vS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=kl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?_S[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sd,charCode:function(e){return e.type==="keypress"?kl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?kl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),MS=qn(bS),ES=M({},Wl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bp=qn(ES),TS=M({},Ya,{submitter:0}),AS=qn(TS),wS=M({},Do,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sd}),NS=qn(wS),RS=M({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),CS=qn(RS),DS=M({},Wl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),LS=qn(DS),US=M({},Ya,{newState:0,oldState:0,source:0}),OS=qn(US),PS=[9,13,27,32],bd=va&&"CompositionEvent"in window,Uo=null;va&&"documentMode"in document&&(Uo=document.documentMode);var IS=va&&"TextEvent"in window&&!Uo,Hp=va&&(!bd||Uo&&8<Uo&&11>=Uo),Gp=" ",Vp=!1;function kp(e,n){switch(e){case"keyup":return PS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var vr=!1;function zS(e,n){switch(e){case"compositionend":return jp(n);case"keypress":return n.which!==32?null:(Vp=!0,Gp);case"textInput":return e=n.data,e===Gp&&Vp?null:e;default:return null}}function FS(e,n){if(vr)return e==="compositionend"||!bd&&kp(e,n)?(e=Pp(),Vl=xd=qa=null,vr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Hp&&n.locale!=="ko"?null:n.data;default:return null}}var BS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xp(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!BS[e.type]:n==="textarea"}function Wp(e,n,a,r){gr?xr?xr.push(r):xr=[r]:gr=r,n=qc(n,"onChange"),0<n.length&&(a=new Xl("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Oo=null,Po=null;function HS(e){Ux(e,0)}function ql(e){var n=nt(e);if(ci(n))return e}function qp(e,n){if(e==="change")return n}var Yp=!1;if(va){var Md;if(va){var Ed="oninput"in document;if(!Ed){var Zp=document.createElement("div");Zp.setAttribute("oninput","return;"),Ed=typeof Zp.oninput=="function"}Md=Ed}else Md=!1;Yp=Md&&(!document.documentMode||9<document.documentMode)}function Kp(){Oo&&(Oo.detachEvent("onpropertychange",Qp),Po=Oo=null)}function Qp(e){if(e.propertyName==="value"&&ql(Po)){var n=[];Wp(n,Po,e,md(e)),Op(HS,n)}}function GS(e,n,a){e==="focusin"?(Kp(),Oo=n,Po=a,Oo.attachEvent("onpropertychange",Qp)):e==="focusout"&&Kp()}function VS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ql(Po)}function kS(e,n){if(e==="click")return ql(n)}function jS(e,n){if(e==="input"||e==="change")return ql(n)}function XS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ui=typeof Object.is=="function"?Object.is:XS;function Io(e,n){if(ui(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!te.call(n,c)||!ui(e[c],n[c]))return!1}return!0}function Td(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Jp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $p(e,n){var a=Jp(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Jp(a)}}function eg(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?eg(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function tg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Td(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Td(e.document)}return n}function Ad(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var WS=va&&"documentMode"in document&&11>=document.documentMode,_r=null,wd=null,zo=null,Nd=!1;function ng(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Nd||_r==null||_r!==Td(r)||(r=_r,"selectionStart"in r&&Ad(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),zo&&Io(zo,r)||(zo=r,r=qc(wd,"onSelect"),0<r.length&&(n=new Xl("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=_r)))}function Ds(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var yr={animationend:Ds("Animation","AnimationEnd"),animationiteration:Ds("Animation","AnimationIteration"),animationstart:Ds("Animation","AnimationStart"),transitionrun:Ds("Transition","TransitionRun"),transitionstart:Ds("Transition","TransitionStart"),transitioncancel:Ds("Transition","TransitionCancel"),transitionend:Ds("Transition","TransitionEnd")},Rd={},ig={};va&&(ig=document.createElement("div").style,"AnimationEvent"in window||(delete yr.animationend.animation,delete yr.animationiteration.animation,delete yr.animationstart.animation),"TransitionEvent"in window||delete yr.transitionend.transition);function Ls(e){if(Rd[e])return Rd[e];if(!yr[e])return e;var n=yr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in ig)return Rd[e]=n[a];return e}var ag=Ls("animationend"),sg=Ls("animationiteration"),rg=Ls("animationstart"),qS=Ls("transitionrun"),YS=Ls("transitionstart"),ZS=Ls("transitioncancel"),og=Ls("transitionend"),lg=new Map,Cd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Cd.push("scrollEnd");function Pi(e,n){lg.set(e,n),Rt(n,[e])}var KS=0;function _a(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Bi.identifierPrefix;var a=KS++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function cg(e){if(e==null||typeof e=="string")return e;var n=null,a=Hr;if(a!==null)for(var r=0;r<a.length;r++){var c=e[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function ya(e,n){return e=cg(e),n=cg(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Yl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Si=[],Sr=0,Dd=0;function Zl(){for(var e=Sr,n=Dd=Sr=0;n<e;){var a=Si[n];Si[n++]=null;var r=Si[n];Si[n++]=null;var c=Si[n];Si[n++]=null;var d=Si[n];if(Si[n++]=null,r!==null&&c!==null){var _=r.pending;_===null?c.next=c:(c.next=_.next,_.next=c),r.pending=c}d!==0&&ug(a,c,d)}}function Kl(e,n,a,r){Si[Sr++]=e,Si[Sr++]=n,Si[Sr++]=a,Si[Sr++]=r,Dd|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ld(e,n,a,r){return Kl(e,n,a,r),Ql(e)}function Us(e,n){return Kl(e,null,null,n),Ql(e)}function ug(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var c=!1,d=e.return;d!==null;)d.childLanes|=a,r=d.alternate,r!==null&&(r.childLanes|=a),d.tag===22&&(e=d.stateNode,e===null||e._visibility&1||(c=!0)),e=d,d=d.return;return e.tag===3?(d=e.stateNode,c&&n!==null&&(c=31-tt(a),e=d.hiddenUpdates,r=e[c],r===null?e[c]=[n]:r.push(n),n.lane=a|536870912),d):null}function Ql(e){if(50<sl)throw sl=0,Hc=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var br={};function QS(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(e,n,a,r){return new QS(e,n,a,r)}function Ud(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Sa(e,n){var a=e.alternate;return a===null?(a=ti(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function dg(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Jl(e,n,a,r,c,d){var _=0;if(r=e,typeof r=="function")Ud(r)&&(_=1);else if(typeof r=="string")_=Tb(e,a,hn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(r){case Ae:return e=ti(31,a,n,c),e.elementType=Ae,e.lanes=d,e;case Y:return Os(a.children,c,d,n);case ae:_=8,c|=24;break;case W:return e=ti(12,a,n,c|2),e.elementType=W,e.lanes=d,e;case B:return e=ti(13,a,n,c),e.elementType=B,e.lanes=d,e;case $:return e=ti(19,a,n,c),e.elementType=$,e.lanes=d,e;case ke:case U:return e=c|32,e=ti(30,a,n,e),e.elementType=U,e.lanes=d,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case oe:_=10;break e;case ue:_=9;break e;case Z:_=11;break e;case ne:_=14;break e;case de:_=16,r=null;break e}_=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=ti(_,a,n,c),n.elementType=e,n.type=r,n.lanes=d,n}function Os(e,n,a,r){return e=ti(7,e,r,n),e.lanes=a,e}function Od(e,n,a){return e=ti(6,e,null,n),e.lanes=a,e}function fg(e){var n=ti(18,null,null,0);return n.stateNode=e,n}function Pd(e,n,a){return n=ti(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var hg=new WeakMap;function bi(e,n){if(typeof e=="object"&&e!==null){var a=hg.get(e);return a!==void 0?a:(n={value:e,source:n,stack:N(n)},hg.set(e,n),n)}return{value:e,source:n,stack:N(n)}}var Mr=[],Er=0,$l=null,Fo=0,Mi=[],Ei=0,Za=null,Qi=1,Ji="";function ba(e,n){Mr[Er++]=Fo,Mr[Er++]=$l,$l=e,Fo=n}function mg(e,n,a){Mi[Ei++]=Qi,Mi[Ei++]=Ji,Mi[Ei++]=Za,Za=e;var r=Qi;e=Ji;var c=32-tt(r)-1;r&=~(1<<c),a+=1;var d=32-tt(n)+c;if(30<d){var _=c-c%5;d=(r&(1<<_)-1).toString(32),r>>=_,c-=_,Qi=1<<32-tt(n)+c|a<<c|r,Ji=d+e}else Qi=1<<d|a<<c|r,Ji=e}function ec(e){e.return!==null&&(ba(e,1),mg(e,1,0))}function Id(e){for(;e===$l;)$l=Mr[--Er],Mr[Er]=null,Fo=Mr[--Er],Mr[Er]=null;for(;e===Za;)Za=Mi[--Ei],Mi[Ei]=null,Ji=Mi[--Ei],Mi[Ei]=null,Qi=Mi[--Ei],Mi[Ei]=null}function pg(e,n){Mi[Ei++]=Qi,Mi[Ei++]=Ji,Mi[Ei++]=Za,Qi=n.id,Ji=n.overflow,Za=e}var Rn=null,en=null,Mt=!1,Ka=null,Ti=!1,zd=Error(s(519));function Qa(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Bo(bi(n,e)),zd}function gg(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[En]=e,n[On]=r,a){case"dialog":Tt("cancel",n),Tt("close",n);break;case"iframe":case"object":case"embed":Tt("load",n);break;case"video":case"audio":for(a=0;a<ol.length;a++)Tt(ol[a],n);break;case"source":Tt("error",n);break;case"img":case"image":case"link":Tt("error",n),Tt("load",n);break;case"details":Tt("toggle",n);break;case"input":Tt("invalid",n),Np(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Tt("invalid",n);break;case"textarea":Tt("invalid",n),Cp(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||zx(n.textContent,a)?(r.popover!=null&&(Tt("beforetoggle",n),Tt("toggle",n)),r.onScroll!=null&&Tt("scroll",n),r.onScrollEnd!=null&&Tt("scrollend",n),r.onClick!=null&&(n.onclick=Ki),n=!0):n=!1,n||Qa(e,!0)}function tc(e){for(Rn=e.return;Rn;)switch(Rn.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:Rn=Rn.return}}function Tr(e){if(e!==Rn)return!1;if(!Mt)return tc(e),Mt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||mh(e.type,e.memoizedProps)),a=!a),a&&en&&Qa(e),tc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));en=nv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));en=nv(e)}else n===27?(n=en,hs(e.type)?(e=Mh,Mh=null,en=e):en=n):en=Rn?wi(e.stateNode.nextSibling):null;return!0}function Ps(){en=Rn=null,Mt=!1}function Fd(){var e=Ka;return e!==null&&(ai===null?ai=e:ai.push.apply(ai,e),Ka=null),e}function Bo(e){Ka===null?Ka=[e]:Ka.push(e)}var Bd=It(null),Is=null,Ma=null;function Ja(e,n,a){st(Bd,n._currentValue),n._currentValue=a}function Ea(e){e._currentValue=Bd.current,Ht(Bd)}function nc(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Hd(e,n,a,r){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var d=c.dependencies;if(d!==null){var _=c.child;d=d.firstContext;e:for(;d!==null;){var w=d;d=c;for(var z=0;z<n.length;z++)if(w.context===n[z]){d.lanes|=a,w=d.alternate,w!==null&&(w.lanes|=a),nc(d.return,a,e),r||(_=null);break e}d=w.next}}else if(c.tag===18){if(_=c.return,_===null)throw Error(s(341));_.lanes|=a,d=_.alternate,d!==null&&(d.lanes|=a),nc(_,a,e),_=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,_=c.alternate,_!==null&&(_.lanes|=a),nc(c.return,a,e),_=c.child,_=_!==null?_.sibling:null):_=c.child;if(_!==null)_.return=c;else for(_=c;_!==null;){if(_===e){_=null;break}if(c=_.sibling,c!==null){c.return=_.return,_=c;break}_=_.return}c=_}}function zs(e,n,a,r){e=null;for(var c=n,d=!1;c!==null;){if(!d){if((c.flags&524288)!==0)d=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var _=c.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var w=c.type;ui(c.pendingProps.value,_.value)||(e!==null?e.push(w):e=[w])}}else if(c===Ln.current){if(_=c.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(Kr):e=[Kr])}c=c.return}return e!==null&&Hd(n,e,a,r),n.flags|=262144,e!==null}function ic(e){for(e=e.firstContext;e!==null;){if(!ui(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Fs(e){Is=e,Ma=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pn(e){return xg(Is,e)}function ac(e,n){return Is===null&&Fs(e),xg(e,n)}function xg(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ma===null){if(e===null)throw Error(s(308));Ma=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ma=Ma.next=n;return a}var JS=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},$S=o.unstable_scheduleCallback,e1=o.unstable_NormalPriority,_n={$$typeof:oe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Gd(){return{controller:new JS,data:new Map,refCount:0}}function Ho(e){e.refCount--,e.refCount===0&&$S(e1,function(){e.controller.abort()})}function vg(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var Go=null;function t1(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Vo=null,Vd=0,Bs=0,Ar=null;function n1(e,n){if(Vo===null){var a=Vo=[];Vd=0,Bs=sh(),Ar={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Vd++,n.then(_g,_g),n}function _g(){if(--Vd===0&&(Go=null,Vo!==null)){Ar!==null&&(Ar.status="fulfilled");var e=Vo;Vo=null,Bs=0,Ar=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function i1(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var yg=Se.S;Se.S=function(e,n){if(fx=he(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n1(e,n),Go!==null)for(var a=jr;a!==null;)vg(a,Go),a=a.next;if(a=e.types,a!==null){for(var r=jr;r!==null;)vg(r,a),r=r.next;if(Bs!==0){r=Go,r===null&&(r=Go=[]);for(var c=0;c<a.length;c++){var d=a[c];r.indexOf(d)===-1&&r.push(d)}}}yg!==null&&yg(e,n)};var Hs=It(null);function kd(){var e=Hs.current;return e!==null?e:$t.pooledCache}function sc(e,n){n===null?st(Hs,Hs.current):st(Hs,n.pool)}function Sg(){var e=kd();return e===null?null:{parent:_n._currentValue,pool:e}}var wr=Error(s(460)),jd=Error(s(474)),rc=Error(s(542)),oc={then:function(){}};function bg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Mg(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Ki,Ki),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Tg(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(Ki,Ki);else{if(e=$t,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Tg(e),e}throw Vs=n,wr}}function Gs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Vs=a,wr):a}}var Vs=null;function Eg(){if(Vs===null)throw Error(s(459));var e=Vs;return Vs=null,e}function Tg(e){if(e===wr||e===rc)throw Error(s(483))}var Nr=null,ko=0;function lc(e){var n=ko;return ko+=1,Nr===null&&(Nr=[]),Mg(Nr,e,n)}function $a(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function cc(e,n){throw n.$$typeof===D?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Ag(e){function n(K,V){if(e){var ee=K.deletions;ee===null?(K.deletions=[V],K.flags|=16):ee.push(V)}}function a(K,V){if(!e)return null;for(;V!==null;)n(K,V),V=V.sibling;return null}function r(K){for(var V=new Map;K!==null;)K.key===null?V.set(K.index,K):V.set(K.key,K),K=K.sibling;return V}function c(K,V){return K=Sa(K,V),K.index=0,K.sibling=null,K}function d(K,V,ee){return K.index=ee,e?(ee=K.alternate,ee!==null?(ee=ee.index,ee<V?(K.flags|=2,V):ee):(K.flags|=134217730,V)):(K.flags|=1048576,V)}function _(K){return e&&K.alternate===null&&(K.flags|=134217730),K}function w(K,V,ee,ge){return V===null||V.tag!==6?(V=Od(ee,K.mode,ge),V.return=K,V):(V=c(V,ee),V.return=K,V)}function z(K,V,ee,ge){var We=ee.type;return We===Y?(K=le(K,V,ee.props.children,ge,ee.key),$a(K,ee),K):V!==null&&(V.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===de&&Gs(We)===V.type)?(V=c(V,ee.props),$a(V,ee),V.return=K,V):(V=Jl(ee.type,ee.key,ee.props,null,K.mode,ge),$a(V,ee),V.return=K,V)}function Q(K,V,ee,ge){return V===null||V.tag!==4||V.stateNode.containerInfo!==ee.containerInfo||V.stateNode.implementation!==ee.implementation?(V=Pd(ee,K.mode,ge),V.return=K,V):(V=c(V,ee.children||[]),V.return=K,V)}function le(K,V,ee,ge,We){return V===null||V.tag!==7?(V=Os(ee,K.mode,ge,We),V.return=K,V):(V=c(V,ee),V.return=K,V)}function ve(K,V,ee){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Od(""+V,K.mode,ee),V.return=K,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case j:return ee=Jl(V.type,V.key,V.props,null,K.mode,ee),$a(ee,V),ee.return=K,ee;case G:return V=Pd(V,K.mode,ee),V.return=K,V;case de:return V=Gs(V),ve(K,V,ee)}if(at(V)||Me(V))return V=Os(V,K.mode,ee,null),V.return=K,V;if(typeof V.then=="function")return ve(K,lc(V),ee);if(V.$$typeof===oe)return ve(K,ac(K,V),ee);cc(K,V)}return null}function q(K,V,ee,ge){var We=V!==null?V.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint")return We!==null?null:w(K,V,""+ee,ge);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case j:return ee.key===We?z(K,V,ee,ge):null;case G:return ee.key===We?Q(K,V,ee,ge):null;case de:return ee=Gs(ee),q(K,V,ee,ge)}if(at(ee)||Me(ee))return We!==null?null:le(K,V,ee,ge,null);if(typeof ee.then=="function")return q(K,V,lc(ee),ge);if(ee.$$typeof===oe)return q(K,V,ac(K,ee),ge);cc(K,ee)}return null}function se(K,V,ee,ge,We){if(typeof ge=="string"&&ge!==""||typeof ge=="number"||typeof ge=="bigint")return K=K.get(ee)||null,w(V,K,""+ge,We);if(typeof ge=="object"&&ge!==null){switch(ge.$$typeof){case j:return K=K.get(ge.key===null?ee:ge.key)||null,z(V,K,ge,We);case G:return K=K.get(ge.key===null?ee:ge.key)||null,Q(V,K,ge,We);case de:return ge=Gs(ge),se(K,V,ee,ge,We)}if(at(ge)||Me(ge))return K=K.get(ee)||null,le(V,K,ge,We,null);if(typeof ge.then=="function")return se(K,V,ee,lc(ge),We);if(ge.$$typeof===oe)return se(K,V,ee,ac(V,ge),We);cc(V,ge)}return null}function ze(K,V,ee,ge){for(var We=null,wt=null,et=V,rt=V=0,bn=null;et!==null&&rt<ee.length;rt++){et.index>rt?(bn=et,et=null):bn=et.sibling;var Ot=q(K,et,ee[rt],ge);if(Ot===null){et===null&&(et=bn);break}e&&et&&Ot.alternate===null&&n(K,et),V=d(Ot,V,rt),wt===null?We=Ot:wt.sibling=Ot,wt=Ot,et=bn}if(rt===ee.length)return a(K,et),Mt&&ba(K,rt),We;if(et===null){for(;rt<ee.length;rt++)et=ve(K,ee[rt],ge),et!==null&&(V=d(et,V,rt),wt===null?We=et:wt.sibling=et,wt=et);return Mt&&ba(K,rt),We}for(et=r(et);rt<ee.length;rt++)bn=se(et,K,rt,ee[rt],ge),bn!==null&&(e&&(Ot=bn.alternate,Ot!==null&&et.delete(Ot.key===null?rt:Ot.key)),V=d(bn,V,rt),wt===null?We=bn:wt.sibling=bn,wt=bn);return e&&et.forEach(function(vs){return n(K,vs)}),Mt&&ba(K,rt),We}function Ze(K,V,ee,ge){if(ee==null)throw Error(s(151));for(var We=null,wt=null,et=V,rt=V=0,bn=null,Ot=ee.next();et!==null&&!Ot.done;rt++,Ot=ee.next()){et.index>rt?(bn=et,et=null):bn=et.sibling;var vs=q(K,et,Ot.value,ge);if(vs===null){et===null&&(et=bn);break}e&&et&&vs.alternate===null&&n(K,et),V=d(vs,V,rt),wt===null?We=vs:wt.sibling=vs,wt=vs,et=bn}if(Ot.done)return a(K,et),Mt&&ba(K,rt),We;if(et===null){for(;!Ot.done;rt++,Ot=ee.next())Ot=ve(K,Ot.value,ge),Ot!==null&&(V=d(Ot,V,rt),wt===null?We=Ot:wt.sibling=Ot,wt=Ot);return Mt&&ba(K,rt),We}for(et=r(et);!Ot.done;rt++,Ot=ee.next())Ot=se(et,K,rt,Ot.value,ge),Ot!==null&&(e&&(bn=Ot.alternate,bn!==null&&et.delete(bn.key===null?rt:bn.key)),V=d(Ot,V,rt),wt===null?We=Ot:wt.sibling=Ot,wt=Ot);return e&&et.forEach(function(zb){return n(K,zb)}),Mt&&ba(K,rt),We}function vt(K,V,ee,ge){if(typeof ee=="object"&&ee!==null&&ee.type===Y&&ee.key===null&&ee.props.ref===void 0&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case j:e:{for(var We=ee.key;V!==null;){if(V.key===We){if(We=ee.type,We===Y){if(V.tag===7){a(K,V.sibling),ge=c(V,ee.props.children),$a(ge,ee),ge.return=K,K=ge;break e}}else if(V.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===de&&Gs(We)===V.type){a(K,V.sibling),ge=c(V,ee.props),$a(ge,ee),ge.return=K,K=ge;break e}a(K,V);break}else n(K,V);V=V.sibling}ee.type===Y?(ge=Os(ee.props.children,K.mode,ge,ee.key),$a(ge,ee),ge.return=K,K=ge):(ge=Jl(ee.type,ee.key,ee.props,null,K.mode,ge),$a(ge,ee),ge.return=K,K=ge)}return _(K);case G:e:{for(We=ee.key;V!==null;){if(V.key===We)if(V.tag===4&&V.stateNode.containerInfo===ee.containerInfo&&V.stateNode.implementation===ee.implementation){a(K,V.sibling),ge=c(V,ee.children||[]),ge.return=K,K=ge;break e}else{a(K,V);break}else n(K,V);V=V.sibling}ge=Pd(ee,K.mode,ge),ge.return=K,K=ge}return _(K);case de:return ee=Gs(ee),vt(K,V,ee,ge)}if(at(ee))return ze(K,V,ee,ge);if(Me(ee)){if(We=Me(ee),typeof We!="function")throw Error(s(150));return ee=We.call(ee),Ze(K,V,ee,ge)}if(typeof ee.then=="function")return vt(K,V,lc(ee),ge);if(ee.$$typeof===oe)return vt(K,V,ac(K,ee),ge);cc(K,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint"?(ee=""+ee,V!==null&&V.tag===6?(a(K,V.sibling),ge=c(V,ee),ge.return=K,K=ge):(a(K,V),ge=Od(ee,K.mode,ge),ge.return=K,K=ge),_(K)):a(K,V)}return function(K,V,ee,ge){try{ko=0;var We=vt(K,V,ee,ge);return Nr=null,We}catch(et){if(et===wr||et===rc)throw et;var wt=ti(29,et,null,K.mode);return wt.lanes=ge,wt.return=K,wt}finally{}}}var ks=Ag(!0),wg=Ag(!1),es=!1;function Xd(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Wd(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ts(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ns(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Ft&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Ql(e),ug(e,null,a),n}return Kl(e,r,n,a),Ql(e)}function jo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Ao(e,a)}}function qd(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,d=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};d===null?c=d=_:d=d.next=_,a=a.next}while(a!==null);d===null?c=d=n:d=d.next=n}else c=d=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:d,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Yd=!1;function Xo(){if(Yd){var e=Ar;if(e!==null)throw e}}function Wo(e,n,a,r){Yd=!1;var c=e.updateQueue;es=!1;var d=c.firstBaseUpdate,_=c.lastBaseUpdate,w=c.shared.pending;if(w!==null){c.shared.pending=null;var z=w,Q=z.next;z.next=null,_===null?d=Q:_.next=Q,_=z;var le=e.alternate;le!==null&&(le=le.updateQueue,w=le.lastBaseUpdate,w!==_&&(w===null?le.firstBaseUpdate=Q:w.next=Q,le.lastBaseUpdate=z))}if(d!==null){var ve=c.baseState;_=0,le=Q=z=null,w=d;do{var q=w.lane&-536870913,se=q!==w.lane;if(se?(At&q)===q:(r&q)===q){q!==0&&q===Bs&&(Yd=!0),le!==null&&(le=le.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});e:{var ze=e,Ze=w;q=n;var vt=a;switch(Ze.tag){case 1:if(ze=Ze.payload,typeof ze=="function"){ve=ze.call(vt,ve,q);break e}ve=ze;break e;case 3:ze.flags=ze.flags&-65537|128;case 0:if(ze=Ze.payload,q=typeof ze=="function"?ze.call(vt,ve,q):ze,q==null)break e;ve=M({},ve,q);break e;case 2:es=!0}}q=w.callback,q!==null&&(e.flags|=64,se&&(e.flags|=8192),se=c.callbacks,se===null?c.callbacks=[q]:se.push(q))}else se={lane:q,tag:w.tag,payload:w.payload,callback:w.callback,next:null},le===null?(Q=le=se,z=ve):le=le.next=se,_|=q;if(w=w.next,w===null){if(w=c.shared.pending,w===null)break;se=w,w=se.next,se.next=null,c.lastBaseUpdate=se,c.shared.pending=null}}while(!0);le===null&&(z=ve),c.baseState=z,c.firstBaseUpdate=Q,c.lastBaseUpdate=le,d===null&&(c.shared.lanes=0),cs|=_,e.lanes=_,e.memoizedState=ve}}function Ng(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function Rg(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Ng(a[e],n)}var is=It(null),uc=It(0);function Cg(e,n){e=Ra,st(uc,e),st(is,n),Ra=e|n.baseLanes}function Zd(){st(uc,Ra),st(is,is.current)}function Kd(){Ra=uc.current,Ht(is),Ht(uc)}var In=It(null),kn=null;function as(e){var n=e.alternate;st(zn,zn.current&1),st(In,e),kn===null&&(n===null||is.current!==null||n.memoizedState!==null)&&(kn=e)}function Qd(e){st(zn,zn.current),st(In,e),kn===null&&(kn=e)}function Dg(e){e.tag===22?(st(zn,zn.current),st(In,e),kn===null&&(kn=e)):ss()}function ss(){st(zn,zn.current),st(In,In.current)}function di(e){Ht(In),kn===e&&(kn=null),Ht(zn)}var zn=It(0);function qo(e,n){st(In,In.current),st(zn,n)}function Jd(e){Ht(zn),Ht(In),kn===e&&(kn=null)}function dc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Sh(a)||bh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ta=0,xt=null,Kt=null,yn=null,fc=!1,Rr=!1,js=!1,hc=0,Yo=0,Cr=null,a1=0;function pn(){throw Error(s(321))}function $d(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!ui(e[a],n[a]))return!1;return!0}function ef(e,n,a,r,c,d){return Ta=d,xt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Se.H=e===null||e.memoizedState===null?m0:p0,js=!1,d=a(r,c),js=!1,Rr&&(d=Ug(n,a,r,c)),Lg(e),d}function Lg(e){Se.H=yc;var n=Kt!==null&&Kt.next!==null;if(Ta=0,yn=Kt=xt=null,fc=!1,Yo=0,Cr=null,n)throw Error(s(300));e===null||Sn||(e=e.dependencies,e!==null&&ic(e)&&(Sn=!0))}function Ug(e,n,a,r){xt=e;var c=0;do{if(Rr&&(Cr=null),Yo=0,Rr=!1,25<=c)throw Error(s(301));if(c+=1,yn=Kt=null,e.updateQueue!=null){var d=e.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}Se.H=f1,d=n(a,r)}while(Rr);return d}function s1(){var e=Se.H,n=e.useState()[0];return n=typeof n.then=="function"?Zo(n):n,e=e.useState()[0],(Kt!==null?Kt.memoizedState:null)!==e&&(xt.flags|=1024),n}function tf(){var e=hc!==0;return hc=0,e}function nf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function af(e){if(fc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}fc=!1}Ta=0,yn=Kt=xt=null,Rr=!1,Yo=hc=0,Cr=null}function Yn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return yn===null?xt.memoizedState=yn=e:yn=yn.next=e,yn}function vn(){if(Kt===null){var e=xt.alternate;e=e!==null?e.memoizedState:null}else e=Kt.next;var n=yn===null?xt.memoizedState:yn.next;if(n!==null)yn=n,Kt=e;else{if(e===null)throw xt.alternate===null?Error(s(467)):Error(s(310));Kt=e,e={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},yn===null?xt.memoizedState=yn=e:yn=yn.next=e}return yn}function mc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Zo(e){var n=Yo;return Yo+=1,Cr===null&&(Cr=[]),e=Mg(Cr,e,n),n=xt,(yn===null?n.memoizedState:yn.next)===null&&(n=n.alternate,Se.H=n===null||n.memoizedState===null?m0:p0),e}function pc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Zo(e);if(e.$$typeof===J)return;if(e.$$typeof===oe)return Pn(e)}throw Error(s(438,String(e)))}function sf(e){var n=null,a=xt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=xt.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=mc(),xt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=ft;return n.index++,a}function Aa(e,n){return typeof n=="function"?n(e):n}function gc(e){var n=vn();return rf(n,Kt,e)}function rf(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=e.baseQueue,d=r.pending;if(d!==null){if(c!==null){var _=c.next;c.next=d.next,d.next=_}n.baseQueue=c=d,r.pending=null}if(d=e.baseState,c===null)e.memoizedState=d;else{n=c.next;var w=_=null,z=null,Q=n,le=!1;do{var ve=Q.lane&-536870913;if(ve!==Q.lane?(At&ve)===ve:(Ta&ve)===ve){var q=Q.revertLane;if(q===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),ve===Bs&&(le=!0);else if((Ta&q)===q){Q=Q.next,q===Bs&&(le=!0);continue}else ve={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},z===null?(w=z=ve,_=d):z=z.next=ve,xt.lanes|=q,cs|=q;ve=Q.action,js&&a(d,ve),d=Q.hasEagerState?Q.eagerState:a(d,ve)}else q={lane:ve,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},z===null?(w=z=q,_=d):z=z.next=q,xt.lanes|=ve,cs|=ve;Q=Q.next}while(Q!==null&&Q!==n);if(z===null?_=d:z.next=w,!ui(d,e.memoizedState)&&(Sn=!0,le&&(a=Ar,a!==null)))throw a;e.memoizedState=d,e.baseState=_,e.baseQueue=z,r.lastRenderedState=d}return c===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function of(e){var n=vn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,c=a.pending,d=n.memoizedState;if(c!==null){a.pending=null;var _=c=c.next;do d=e(d,_.action),_=_.next;while(_!==c);ui(d,n.memoizedState)||(Sn=!0),n.memoizedState=d,n.baseQueue===null&&(n.baseState=d),a.lastRenderedState=d}return[d,r]}function Og(e,n,a){var r=xt,c=vn(),d=Mt;if(d){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!ui((Kt||c).memoizedState,a);if(_&&(c.memoizedState=a,Sn=!0),c=c.queue,uf(zg.bind(null,r,c,e),[e]),e=c.getSnapshot!==n||_||yn!==null&&(yn.memoizedState.tag&1)!==0,Dr(e?9:8,{destroy:void 0},Ig.bind(null,r,c,a,n),null),e){if(r.flags|=2048,$t===null)throw Error(s(349));d||(Ta&127)!==0||Pg(r,n,a)}return a}function Pg(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=xt.updateQueue,n===null?(n=mc(),xt.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Ig(e,n,a,r){n.value=a,n.getSnapshot=r,Fg(n)&&Bg(e)}function zg(e,n,a){return a(function(){Fg(n)&&Bg(e)})}function Fg(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!ui(e,a)}catch{return!0}}function Bg(e){var n=Us(e,2);n!==null&&si(n,e,2)}function lf(e){var n=Yn();if(typeof e=="function"){var a=e;if(e=a(),js){ye(!0);try{a()}finally{ye(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:e},n}function Hg(e,n,a,r){return e.baseState=a,rf(e,Kt,typeof r=="function"?r:Aa)}function r1(e,n,a,r,c){if(_c(e))throw Error(s(485));if(e=n.action,e!==null){var d={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){d.listeners.push(_)}};Se.T!==null?a(!0):d.isTransition=!1,r(d),a=n.pending,a===null?(d.next=n.pending=d,Gg(n,d)):(d.next=a.next,n.pending=a.next=d)}}function Gg(e,n){var a=n.action,r=n.payload,c=e.state;if(n.isTransition){var d=Se.T,_={};_.types=d!==null?d.types:null,Se.T=_;try{var w=a(c,r),z=Se.S;z!==null&&z(_,w),Vg(e,n,w)}catch(Q){cf(e,n,Q)}finally{d!==null&&_.types!==null&&(d.types=_.types),Se.T=d}}else try{d=a(c,r),Vg(e,n,d)}catch(Q){cf(e,n,Q)}}function Vg(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){kg(e,n,r)},function(r){return cf(e,n,r)}):kg(e,n,a)}function kg(e,n,a){n.status="fulfilled",n.value=a,jg(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Gg(e,a)))}function cf(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,jg(n),n=n.next;while(n!==r)}e.action=null}function jg(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Xg(e,n){return n}function Wg(e,n){if(Mt){var a=$t.formState;if(a!==null){e:{var r=xt;if(Mt){if(en){t:{for(var c=en,d=Ti;c.nodeType!==8;){if(!d){c=null;break t}if(c=wi(c.nextSibling),c===null){c=null;break t}}d=c.data,c=d==="F!"||d==="F"?c:null}if(c){en=wi(c.nextSibling),r=c.data==="F!";break e}}Qa(r)}r=!1}r&&(n=a[0])}}return a=Yn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xg,lastRenderedState:n},a.queue=r,a=d0.bind(null,xt,r),r.dispatch=a,r=lf(!1),d=pf.bind(null,xt,!1,r.queue),r=Yn(),c={state:n,dispatch:null,action:e,pending:null},r.queue=c,a=r1.bind(null,xt,c,d,a),c.dispatch=a,r.memoizedState=e,[n,a,!1]}function qg(e){var n=vn();return Yg(n,Kt,e)}function Yg(e,n,a){if(n=rf(e,n,Xg)[0],e=gc(Aa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Zo(n)}catch(_){throw _===wr?rc:_}else r=n;n=vn();var c=n.queue,d=c.dispatch;return a!==n.memoizedState&&(xt.flags|=2048,Dr(9,{destroy:void 0},o1.bind(null,c,a),null)),[r,d,e]}function o1(e,n){e.action=n}function Zg(e){var n=vn(),a=Kt;if(a!==null)return Yg(n,a,e);vn(),n=n.memoizedState,a=vn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Dr(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=xt.updateQueue,n===null&&(n=mc(),xt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function Kg(){return vn().memoizedState}function xc(e,n,a,r){var c=Yn();xt.flags|=e,c.memoizedState=Dr(1|n,{destroy:void 0},a,r===void 0?null:r)}function vc(e,n,a,r){var c=vn();r=r===void 0?null:r;var d=c.memoizedState.inst;Kt!==null&&r!==null&&$d(r,Kt.memoizedState.deps)?c.memoizedState=Dr(n,d,a,r):(xt.flags|=e,c.memoizedState=Dr(1|n,d,a,r))}function Qg(e,n){xc(8390656,8,e,n)}function uf(e,n){vc(2048,8,e,n)}function l1(e){xt.flags|=4;var n=xt.updateQueue;if(n===null)n=mc(),xt.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Jg(e){var n=vn().memoizedState;return l1({ref:n,nextImpl:e}),function(){if((Ft&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function $g(e,n){return vc(4,2,e,n)}function e0(e,n){return vc(4,4,e,n)}function t0(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function n0(e,n,a){a=a!=null?a.concat([e]):null,vc(4,4,t0.bind(null,n,e),a)}function df(){}function i0(e,n){var a=vn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&$d(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function a0(e,n){var a=vn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&$d(n,r[1]))return r[0];if(r=e(),js){ye(!0);try{e()}finally{ye(!1)}}return a.memoizedState=[r,n],r}function ff(e,n,a){return a===void 0||(Ta&1073741824)!==0&&(At&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=mx(),xt.lanes|=e,cs|=e,a)}function s0(e,n,a,r){return ui(a,n)?a:is.current!==null?(e=ff(e,a,r),ui(e,n)||(Sn=!0),e):(Ta&106)===0||(Ta&1073741824)!==0&&(At&261930)===0?(Sn=!0,e.memoizedState=a):(e=mx(),xt.lanes|=e,cs|=e,n)}function r0(e,n,a,r,c){var d=Ge.p;Ge.p=d!==0&&8>d?d:8;var _=Se.T,w={};w.types=_!==null?_.types:null,Se.T=w,pf(e,!1,n,a);try{var z=c(),Q=Se.S;if(Q!==null&&Q(w,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var le=i1(z,r);Ko(e,n,le,pi(e))}else Ko(e,n,r,pi(e))}catch(ve){Ko(e,n,{then:function(){},status:"rejected",reason:ve},pi())}finally{Ge.p=d,_!==null&&w.types!==null&&(_.types=w.types),Se.T=_}}function c1(){}function hf(e,n,a,r){if(e.tag!==5)throw Error(s(476));var c=o0(e).queue;r0(e,c,n,Lt,a===null?c1:function(){return l0(e),a(r)})}function o0(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Lt,baseState:Lt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:Lt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function l0(e){var n=o0(e);n.next===null&&(n=e.alternate.memoizedState),Ko(e,n.next.queue,{},pi())}function mf(){return Pn(Kr)}function c0(){return vn().memoizedState}function u0(){return vn().memoizedState}function u1(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=pi();e=ts(a);var r=ns(n,e,a);r!==null&&(si(r,n,a),jo(r,n,a)),n={cache:Gd()},e.payload=n;return}n=n.return}}function d1(e,n,a){var r=pi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},_c(e)?f0(n,a):(a=Ld(e,n,a,r),a!==null&&(si(a,e,r),h0(a,n,r)))}function d0(e,n,a){var r=pi();Ko(e,n,a,r)}function Ko(e,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(_c(e))f0(n,c);else{var d=e.alternate;if(e.lanes===0&&(d===null||d.lanes===0)&&(d=n.lastRenderedReducer,d!==null))try{var _=n.lastRenderedState,w=d(_,a);if(c.hasEagerState=!0,c.eagerState=w,ui(w,_))return Kl(e,n,c,0),$t===null&&Zl(),!1}catch{}finally{}if(a=Ld(e,n,c,r),a!==null)return si(a,e,r),h0(a,n,r),!0}return!1}function pf(e,n,a,r){if(r={lane:2,revertLane:sh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},_c(e)){if(n)throw Error(s(479))}else n=Ld(e,a,r,2),n!==null&&si(n,e,2)}function _c(e){var n=e.alternate;return e===xt||n!==null&&n===xt}function f0(e,n){Rr=fc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function h0(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Ao(e,a)}}var yc={readContext:Pn,use:pc,useCallback:pn,useContext:pn,useEffect:pn,useImperativeHandle:pn,useLayoutEffect:pn,useInsertionEffect:pn,useMemo:pn,useReducer:pn,useRef:pn,useState:pn,useDebugValue:pn,useDeferredValue:pn,useTransition:pn,useSyncExternalStore:pn,useId:pn,useHostTransitionStatus:pn,useFormState:pn,useActionState:pn,useOptimistic:pn,useMemoCache:pn,useCacheRefresh:pn,useEffectEvent:pn},m0={readContext:Pn,use:pc,useCallback:function(e,n){return Yn().memoizedState=[e,n===void 0?null:n],e},useContext:Pn,useEffect:Qg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,xc(4194308,4,t0.bind(null,n,e),a)},useLayoutEffect:function(e,n){return xc(4194308,4,e,n)},useInsertionEffect:function(e,n){xc(4,2,e,n)},useMemo:function(e,n){var a=Yn();n=n===void 0?null:n;var r=e();if(js){ye(!0);try{e()}finally{ye(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Yn();if(a!==void 0){var c=a(n);if(js){ye(!0);try{a(n)}finally{ye(!1)}}}else c=n;return r.memoizedState=r.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},r.queue=e,e=e.dispatch=d1.bind(null,xt,e),[r.memoizedState,e]},useRef:function(e){var n=Yn();return e={current:e},n.memoizedState=e},useState:function(e){e=lf(e);var n=e.queue,a=d0.bind(null,xt,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:df,useDeferredValue:function(e,n){var a=Yn();return ff(a,e,n)},useTransition:function(){var e=lf(!1);return e=r0.bind(null,xt,e.queue,!0,!1),Yn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=xt,c=Yn();if(Mt){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),$t===null)throw Error(s(349));(At&127)!==0||Pg(r,n,a)}c.memoizedState=a;var d={value:a,getSnapshot:n};return c.queue=d,Qg(zg.bind(null,r,d,e),[e]),r.flags|=2048,Dr(9,{destroy:void 0},Ig.bind(null,r,d,a,n),null),a},useId:function(){var e=Yn(),n=$t.identifierPrefix;if(Mt){var a=Ji,r=Qi;a=(r&~(1<<32-tt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=hc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=a1++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:mf,useFormState:Wg,useActionState:Wg,useOptimistic:function(e){var n=Yn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=pf.bind(null,xt,!0,a),a.dispatch=n,[e,n]},useMemoCache:sf,useCacheRefresh:function(){return Yn().memoizedState=u1.bind(null,xt)},useEffectEvent:function(e){var n=Yn(),a={impl:e};return n.memoizedState=a,function(){if((Ft&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},p0={readContext:Pn,use:pc,useCallback:i0,useContext:Pn,useEffect:uf,useImperativeHandle:n0,useInsertionEffect:$g,useLayoutEffect:e0,useMemo:a0,useReducer:gc,useRef:Kg,useState:function(){return gc(Aa)},useDebugValue:df,useDeferredValue:function(e,n){var a=vn();return s0(a,Kt.memoizedState,e,n)},useTransition:function(){var e=gc(Aa)[0],n=vn().memoizedState;return[typeof e=="boolean"?e:Zo(e),n]},useSyncExternalStore:Og,useId:c0,useHostTransitionStatus:mf,useFormState:qg,useActionState:qg,useOptimistic:function(e,n){var a=vn();return Hg(a,Kt,e,n)},useMemoCache:sf,useCacheRefresh:u0,useEffectEvent:Jg},f1={readContext:Pn,use:pc,useCallback:i0,useContext:Pn,useEffect:uf,useImperativeHandle:n0,useInsertionEffect:$g,useLayoutEffect:e0,useMemo:a0,useReducer:of,useRef:Kg,useState:function(){return of(Aa)},useDebugValue:df,useDeferredValue:function(e,n){var a=vn();return Kt===null?ff(a,e,n):s0(a,Kt.memoizedState,e,n)},useTransition:function(){var e=of(Aa)[0],n=vn().memoizedState;return[typeof e=="boolean"?e:Zo(e),n]},useSyncExternalStore:Og,useId:c0,useHostTransitionStatus:mf,useFormState:Zg,useActionState:Zg,useOptimistic:function(e,n){var a=vn();return Kt!==null?Hg(a,Kt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:sf,useCacheRefresh:u0,useEffectEvent:Jg};function gf(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:M({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var xf={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=pi(),c=ts(r);c.payload=n,a!=null&&(c.callback=a),n=ns(e,c,r),n!==null&&(si(n,e,r),jo(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=pi(),c=ts(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=ns(e,c,r),n!==null&&(si(n,e,r),jo(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=pi(),r=ts(a);r.tag=2,n!=null&&(r.callback=n),n=ns(e,r,a),n!==null&&(si(n,e,a),jo(n,e,a))}};function g0(e,n,a,r,c,d,_){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,d,_):n.prototype&&n.prototype.isPureReactComponent?!Io(a,r)||!Io(c,d):!0}function x0(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&xf.enqueueReplaceState(n,n.state,null)}function Xs(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=M({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function v0(e){Yl(e)}function _0(e){console.error(e)}function y0(e){Yl(e)}function Sc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function S0(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function vf(e,n,a){return a=ts(a),a.tag=3,a.payload={element:null},a.callback=function(){Sc(e,n)},a}function b0(e){return e=ts(e),e.tag=3,e}function M0(e,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var d=r.value;e.payload=function(){return c(d)},e.callback=function(){S0(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(e.callback=function(){S0(n,a,r),typeof c!="function"&&(us===null?us=new Set([this]):us.add(this));var w=r.stack;this.componentDidCatch(r.value,{componentStack:w!==null?w:""})})}function h1(e,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&zs(n,a,c,!0),a=In.current,a!==null){switch(a.tag){case 31:case 13:case 19:return kn===null?Vc():a.alternate===null&&gn===0&&(gn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===oc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),nh(e,r,c)),!1;case 22:return a.flags|=65536,r===oc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),nh(e,r,c)),!1}throw Error(s(435,a.tag))}return nh(e,r,c),Vc(),!1}if(Mt)return n=In.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==zd&&(e=Error(s(422),{cause:r}),Bo(bi(e,a)))):(r!==zd&&(n=Error(s(423),{cause:r}),Bo(bi(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,r=bi(r,a),c=vf(e.stateNode,r,c),qd(e,c),gn!==4&&(gn=2)),!1;var d=Error(s(520),{cause:r});if(d=bi(d,a),al===null?al=[d]:al.push(d),gn!==4&&(gn=2),n===null)return!0;r=bi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=vf(a.stateNode,r,e),qd(a,e),!1;case 1:if(n=a.type,d=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(us===null||!us.has(d))))return a.flags|=65536,c&=-c,a.lanes|=c,c=b0(c),M0(c,e,a,r),qd(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var _f=Error(s(461)),Sn=!1;function Tn(e,n,a,r){n.child=e===null?wg(n,null,a,r):ks(n,e.child,a,r)}function E0(e,n,a,r,c){a=a.render;var d=n.ref;if("ref"in r){var _={};for(var w in r)w!=="ref"&&(_[w]=r[w])}else _=r;return Fs(n),r=ef(e,n,a,_,d,c),w=tf(),e!==null&&!Sn?(nf(e,n,c),wa(e,n,c)):(Mt&&w&&ec(n),n.flags|=1,Tn(e,n,r,c),n.child)}function T0(e,n,a,r,c){if(e===null){var d=a.type;return typeof d=="function"&&!Ud(d)&&d.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=d,A0(e,n,d,r,c)):(e=Jl(a.type,null,r,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(d=e.child,!wf(e,c)){var _=d.memoizedProps;if(a=a.compare,a=a!==null?a:Io,a(_,r)&&e.ref===n.ref)return wa(e,n,c)}return n.flags|=1,e=Sa(d,r),e.ref=n.ref,e.return=n,n.child=e}function A0(e,n,a,r,c){if(e!==null){var d=e.memoizedProps;if(Io(d,r)&&e.ref===n.ref)if(Sn=!1,n.pendingProps=r=d,wf(e,c))(e.flags&131072)!==0&&(Sn=!0);else return n.lanes=e.lanes,wa(e,n,c)}return yf(e,n,a,r,c)}function w0(e,n,a,r){var c=r.children,d=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(d=d!==null?d.baseLanes|a:a,e!==null){for(r=n.child=e.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~d}else r=0,n.child=null;return N0(e,n,d,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&sc(n,d!==null?d.cachePool:null),d!==null?Cg(n,d):Zd(),Dg(n);else return r=n.lanes=536870912,N0(e,n,d!==null?d.baseLanes|a:a,a,r)}else d!==null?(sc(n,d.cachePool),Cg(n,d),ss(),n.memoizedState=null):(e!==null&&sc(n,null),Zd(),ss());return Tn(e,n,c,a),n.child}function Qo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function N0(e,n,a,r,c){var d=kd();return d=d===null?null:{parent:_n._currentValue,pool:d},n.memoizedState={baseLanes:a,cachePool:d},e!==null&&sc(n,null),Zd(),Dg(n),e!==null&&zs(e,n,r,!0),n.childLanes=c,null}function bc(e,n){return n=Mc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function R0(e,n,a){return ks(n,e.child,null,a),e=bc(n,n.pendingProps),e.flags|=2,di(n),n.memoizedState=null,e}function m1(e,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Mt){if(r.mode==="hidden")return e=bc(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Qo(null,e);if(Qd(n),(e=en)?(e=tv(e,Ti),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Za!==null?{id:Qi,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},a=fg(e),a.return=n,n.child=a,Rn=n,en=null)):e=null,e===null)throw Qa(n);return n.lanes=536870912,null}return bc(n,r)}var d=e.memoizedState;if(d!==null){var _=d.dehydrated;if(Qd(n),c)if(n.flags&256)n.flags&=-257,n=R0(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(Sn||zs(e,n,a,!1),c=(a&e.childLanes)!==0,Sn||c){if(is.current===null){if(r=$t,r!==null&&(_=Wa(r,a),_!==0&&_!==d.retryLane))throw d.retryLane=_,Us(e,_),si(r,e,_),_f;Vc()}n=R0(e,n,a)}else e=d.treeContext,en=wi(_.nextSibling),Rn=n,Mt=!0,Ka=null,Ti=!1,e!==null&&pg(n,e),n=bc(n,r),n.flags|=134221824;return n}return e=Sa(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Lr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function yf(e,n,a,r,c){return Fs(n),a=ef(e,n,a,r,void 0,c),r=tf(),e!==null&&!Sn?(nf(e,n,c),wa(e,n,c)):(Mt&&r&&ec(n),n.flags|=1,Tn(e,n,a,c),n.child)}function C0(e,n,a,r,c,d){return Fs(n),n.updateQueue=null,a=Ug(n,r,a,c),Lg(e),r=tf(),e!==null&&!Sn?(nf(e,n,d),wa(e,n,d)):(Mt&&r&&ec(n),n.flags|=1,Tn(e,n,a,d),n.child)}function D0(e,n,a,r,c){if(Fs(n),n.stateNode===null){var d=br,_=a.contextType;typeof _=="object"&&_!==null&&(d=Pn(_)),d=new a(r,d),n.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=xf,n.stateNode=d,d._reactInternals=n,d=n.stateNode,d.props=r,d.state=n.memoizedState,d.refs={},Xd(n),_=a.contextType,d.context=typeof _=="object"&&_!==null?Pn(_):br,d.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(gf(n,a,_,r),d.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(_=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),_!==d.state&&xf.enqueueReplaceState(d,d.state,null),Wo(n,r,d,c),Xo(),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){d=n.stateNode;var w=n.memoizedProps,z=Xs(a,w);d.props=z;var Q=d.context,le=a.contextType;_=br,typeof le=="object"&&le!==null&&(_=Pn(le));var ve=a.getDerivedStateFromProps;le=typeof ve=="function"||typeof d.getSnapshotBeforeUpdate=="function",w=n.pendingProps!==w,le||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(w||Q!==_)&&x0(n,d,r,_),es=!1;var q=n.memoizedState;d.state=q,Wo(n,r,d,c),Xo(),Q=n.memoizedState,w||q!==Q||es?(typeof ve=="function"&&(gf(n,a,ve,r),Q=n.memoizedState),(z=es||g0(n,a,z,r,q,Q,_))?(le||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(n.flags|=4194308)):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),d.props=r,d.state=Q,d.context=_,r=z):(typeof d.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{d=n.stateNode,Wd(e,n),_=n.memoizedProps,le=Xs(a,_),d.props=le,ve=n.pendingProps,q=d.context,Q=a.contextType,z=br,typeof Q=="object"&&Q!==null&&(z=Pn(Q)),w=a.getDerivedStateFromProps,(Q=typeof w=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(_!==ve||q!==z)&&x0(n,d,r,z),es=!1,q=n.memoizedState,d.state=q,Wo(n,r,d,c),Xo();var se=n.memoizedState;_!==ve||q!==se||es||e!==null&&e.dependencies!==null&&ic(e.dependencies)?(typeof w=="function"&&(gf(n,a,w,r),se=n.memoizedState),(le=es||g0(n,a,le,r,q,se,z)||e!==null&&e.dependencies!==null&&ic(e.dependencies))?(Q||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(r,se,z),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(r,se,z)),typeof d.componentDidUpdate=="function"&&(n.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof d.componentDidUpdate!="function"||_===e.memoizedProps&&q===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&q===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=se),d.props=r,d.state=se,d.context=z,r=le):(typeof d.componentDidUpdate!="function"||_===e.memoizedProps&&q===e.memoizedState||(n.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&q===e.memoizedState||(n.flags|=1024),r=!1)}return d=r,Lr(e,n),r=(n.flags&128)!==0,d||r?(d=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:d.render(),n.flags|=1,e!==null&&r?(n.child=ks(n,e.child,null,c),n.child=ks(n,null,a,c)):Tn(e,n,a,c),n.memoizedState=d.state,e=n.child):e=wa(e,n,c),e}function L0(e,n,a,r){return Ps(),n.flags|=256,Tn(e,n,a,r),n.child}var Sf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function bf(e){return{baseLanes:e,cachePool:Sg()}}function Mf(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=mi),e}function U0(e,n,a){var r=n.pendingProps,c=!1,d=(n.flags&128)!==0,_;if((_=d)||(_=e!==null&&e.memoizedState===null?!1:(zn.current&2)!==0),_&&(c=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,e===null){if(Mt){if(c?as(n):ss(),(e=en)?(e=tv(e,Ti),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Za!==null?{id:Qi,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},a=fg(e),a.return=n,n.child=a,Rn=n,en=null)):e=null,e===null)throw Qa(n);return bh(e)?n.lanes=32:n.lanes=536870912,null}return d=r.children,r=r.fallback,c?(ss(),c=n.mode,d=Mc({mode:"hidden",children:d},c),r=Os(r,c,a,null),d.return=n,r.return=n,d.sibling=r,n.child=d,r=n.child,r.memoizedState=bf(a),r.childLanes=Mf(e,_,a),n.memoizedState=Sf,Qo(null,r)):(as(n),Ef(n,d))}var w=e.memoizedState;if(w!==null){var z=w.dehydrated;if(z!==null)return p1(e,n,d,_,r,z,w,a)}return c?(ss(),c=r.fallback,d=n.mode,w=e.child,z=w.sibling,r=Sa(w,{mode:"hidden",children:r.children}),r.subtreeFlags=w.subtreeFlags&1206910976,z!==null?c=Sa(z,c):(c=Os(c,d,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Qo(null,r),r=n.child,c=e.child.memoizedState,c===null?c=bf(a):(d=c.cachePool,d!==null?(w=_n._currentValue,d=d.parent!==w?{parent:w,pool:w}:d):d=Sg(),c={baseLanes:c.baseLanes|a,cachePool:d}),r.memoizedState=c,r.childLanes=Mf(e,_,a),n.memoizedState=Sf,Qo(e.child,r)):(as(n),a=e.child,e=a.sibling,a=Sa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(_=n.deletions,_===null?(n.deletions=[e],n.flags|=16):_.push(e)),n.child=a,n.memoizedState=null,a)}function Ef(e,n){return n=Mc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Mc(e,n){return e=ti(22,e,null,n),e.lanes=0,e}function Ec(e,n,a){return ks(n,e.child,null,a),e=Ef(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function p1(e,n,a,r,c,d,_,w){if(a)return n.flags&256?(as(n),n.flags&=-257,Ec(e,n,w)):n.memoizedState!==null?(ss(),n.child=e.child,n.flags|=128,null):(ss(),d=c.fallback,_=n.mode,c=Mc({mode:"visible",children:c.children},_),d=Os(d,_,w,null),d.flags|=2,c.return=n,d.return=n,c.sibling=d,n.child=c,ks(n,e.child,null,w),c=n.child,c.memoizedState=bf(w),c.childLanes=Mf(e,r,w),n.memoizedState=Sf,Qo(null,c));if(as(n),bh(d)){if(r=d.nextSibling&&d.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Bo({value:c,source:null,stack:null})),Ec(e,n,w)}if(Sn||zs(e,n,w,!1),r=(w&e.childLanes)!==0,Sn||r){if(is.current!==null)return Ec(e,n,w);if(r=$t,r!==null&&(c=Wa(r,w),c!==0&&c!==_.retryLane))throw _.retryLane=c,Us(e,c),si(r,e,c),_f;return Sh(d)||Vc(),Ec(e,n,w)}return Sh(d)?(n.flags|=192,n.child=e.child,null):(e=_.treeContext,en=wi(d.nextSibling),Rn=n,Mt=!0,Ka=null,Ti=!1,e!==null&&pg(n,e),n=Ef(n,c.children),n.flags|=134221824,n)}function O0(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),nc(e.return,n,a)}function P0(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&dc(a)===null&&(n=e),e=e.sibling}return n}function Tc(e,n,a,r,c,d){var _=e.memoizedState;_===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:d}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=c,_.treeForkCount=d)}function Tf(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Af(e,n,a){var r=n.pendingProps,c=r.revealOrder,d=r.tail;r=r.children;var _=zn.current;if(n.flags&128)return qo(n,_),null;var w=(_&2)!==0;if(w?(_=_&1|2,n.flags|=128):_&=1,qo(n,_),c==="backwards"&&e!==null?(Tf(e),Tn(e,n,r,a),Tf(e)):Tn(e,n,r,a),r=Mt?Fo:0,!w&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&O0(e,a,n);else if(e.tag===19)O0(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=P0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Tf(n)),Tc(n,!0,c,null,d,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&dc(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}Tc(n,!0,a,null,d,r);break;case"together":Tc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=P0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Tc(n,!1,c,a,d,r)}return n.child}function I0(e,n,a){var r=n.pendingProps;return Ja(n,n.type,r.value),Tn(e,n,r.children,a),n.child}function wa(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),cs|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(zs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Sa(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Sa(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function wf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&ic(e)))}function g1(e,n,a){switch(n.tag){case 3:Un(n,n.stateNode.containerInfo),Ja(n,_n,e.memoizedState.cache),Ps();break;case 27:case 5:Gn(n);break;case 4:Un(n,n.stateNode.containerInfo);break;case 10:Ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Qd(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return as(n),n.flags|=128,null;r=zs(e,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?U0(e,n,a):(as(n),e=wa(e,n,a),e!==null?e.sibling:null)}as(n);break;case 19:if(n.flags&128)return Af(e,n,a);if(c=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(zs(e,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Af(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),qo(n,zn.current),r)break;return null;case 22:return n.lanes=0,w0(e,n,a,n.pendingProps);case 24:Ja(n,_n,e.memoizedState.cache)}return wa(e,n,a)}function z0(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)Sn=!0;else{if(!wf(e,a)&&(n.flags&128)===0)return Sn=!1,g1(e,n,a);Sn=(e.flags&131072)!==0}else Sn=!1,Mt&&(n.flags&1048576)!==0&&mg(n,Fo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(e=Gs(n.elementType),n.type=e,typeof e=="function")Ud(e)?(r=Xs(e,r),n.tag=1,n=D0(null,n,e,r,a)):(n.tag=0,n=yf(null,n,e,r,a));else{if(e!=null){var c=e.$$typeof;if(c===Z){n.tag=11,n=E0(null,n,e,r,a);break e}else if(c===ne){n.tag=14,n=T0(null,n,e,r,a);break e}else if(c===oe){n.tag=10,n.type=e,n=I0(null,n,a);break e}}throw n=He(e)||e,Error(s(306,n,""))}}return n;case 0:return yf(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Xs(r,n.pendingProps),D0(e,n,r,c,a);case 3:e:{if(Un(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var d=n.memoizedState;c=d.element,Wd(e,n),Wo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Ja(n,_n,r),r!==d.cache&&Hd(n,[_n],a,!0),Xo(),r=_.element,d.isDehydrated)if(d={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=d,n.memoizedState=d,n.flags&256){n=L0(e,n,r,a);break e}else if(r!==c){c=bi(Error(s(424)),n),Bo(c),n=L0(e,n,r,a);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(en=wi(e.firstChild),Rn=n,Mt=!0,Ka=null,Ti=!0,a=wg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ps(),r===c){n=wa(e,n,a);break e}Tn(e,n,r,a)}n=n.child}return n;case 26:return Lr(e,n),e===null?(a=lv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Mt||(n.stateNode=Gx(n.type,n.pendingProps,mn.current,n)):n.memoizedState=lv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Gn(n),e===null&&Mt&&(r=n.stateNode=av(n.type,n.pendingProps,mn.current),Rn=n,Ti=!0,c=en,hs(n.type)?(Mh=c,en=wi(r.firstChild)):en=c),Tn(e,n,n.pendingProps.children,a),Lr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Mt&&((c=r=en)&&(r=ub(r,n.type,n.pendingProps,Ti),r!==null?(n.stateNode=r,Rn=n,en=wi(r.firstChild),Ti=!1,c=!0):c=!1),c||Qa(n)),Gn(n),c=n.type,d=n.pendingProps,_=e!==null?e.memoizedProps:null,r=d.children,mh(c,d)?r=null:_!==null&&mh(c,_)&&(n.flags|=32),n.memoizedState!==null&&(c=ef(e,n,s1,null,null,a),Kr._currentValue=c),Lr(e,n),Tn(e,n,r,a),n.child;case 6:return e===null&&Mt&&((e=a=en)&&(a=db(a,n.pendingProps,Ti),a!==null?(n.stateNode=a,Rn=n,en=null,e=!0):e=!1),e||Qa(n)),null;case 13:return U0(e,n,a);case 4:return Un(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=ks(n,null,r,a):Tn(e,n,r,a),n.child;case 11:return E0(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Lr(e,n),Tn(e,n,r,a),n.child;case 8:return Tn(e,n,n.pendingProps.children,a),n.child;case 12:return Tn(e,n,n.pendingProps.children,a),n.child;case 10:return I0(e,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Fs(n),c=Pn(c),r=r(c),n.flags|=1,Tn(e,n,r,a),n.child;case 14:return T0(e,n,n.type,n.pendingProps,a);case 15:return A0(e,n,n.type,n.pendingProps,a);case 19:return Af(e,n,a);case 31:return m1(e,n,a);case 22:return w0(e,n,a,n.pendingProps);case 24:return Fs(n),r=Pn(_n),e===null?(c=kd(),c===null&&(c=$t,d=Gd(),c.pooledCache=d,d.refCount++,d!==null&&(c.pooledCacheLanes|=a),c=d),n.memoizedState={parent:r,cache:c},Xd(n),Ja(n,_n,c)):((e.lanes&a)!==0&&(Wd(e,n),Wo(n,null,null,a),Xo()),c=e.memoizedState,d=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ja(n,_n,r)):(r=d.cache,Ja(n,_n,r),r!==c.cache&&Hd(n,[_n],a,!0))),Tn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:Mt&&ec(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Lr(e,n),Tn(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Na(e){e.flags|=4}function Nf(e,n,a,r,c){var d;if((d=(e.mode&32)!==0)&&(d=a===null?fv(n,r):fv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),d){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(vx())e.flags|=8192;else throw Vs=oc,jd}else e.flags&=-16777217}function F0(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!hv(n))if(vx())e.flags|=8192;else throw Vs=oc,jd}function Ac(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?ur():536870912,e.lanes|=n,zr|=n)}function Jo(e,n){if(!Mt)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function tn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function x1(e,n,a){var r=n.pendingProps;switch(Id(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tn(n),null;case 1:return tn(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ea(_n),X(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Tr(n)?Na(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Fd())),tn(n),null;case 26:var c=n.type,d=n.memoizedState;return e===null?(Na(n),d!==null?(tn(n),F0(n,d)):(tn(n),Nf(n,c,null,r,a))):d?d!==e.memoizedState?(Na(n),tn(n),F0(n,d)):(tn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Na(n),tn(n),Nf(n,c,e,r,a)),null;case 27:if(Vt(n),a=mn.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Na(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return tn(n),n.subtreeFlags&=-33554433,null}e=hn.current,Tr(n)?gg(n):(e=av(c,r,a),n.stateNode=e,Na(n))}return tn(n),n.subtreeFlags&=-33554433,null;case 5:if(Vt(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Na(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return tn(n),n.subtreeFlags&=-33554433,null}if(d=hn.current,Tr(n))gg(n);else{var _=cl(mn.current);switch(d){case 1:d=_.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:d=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":d=_.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":d=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":d=_.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?d.multiple=!0:r.size&&(d.size=r.size);break;default:d=typeof r.is=="string"?_.createElement(c,{is:r.is}):_.createElement(c)}}d[En]=n,d[On]=r;e:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)d.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break e;for(;_.sibling===null;){if(_.return===null||_.return===n)break e;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=d;e:switch(Bn(d,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Na(n)}}return tn(n),n.subtreeFlags&=-33554433,Nf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Na(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=mn.current,Tr(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,c=Rn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}e[En]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||zx(e.nodeValue,a)),e||Qa(n,!0)}else e=cl(e).createTextNode(r),e[En]=n,n.stateNode=e}return tn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Tr(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[En]=n}else Ps(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),e=!1}else a=Fd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(di(n),n):(di(n),null);if((n.flags&128)!==0)throw Error(s(558))}return tn(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=Tr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[En]=n}else Ps(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),c=!1}else c=Fd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(di(n),n):(di(n),null)}return di(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),d=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(d=r.memoizedState.cachePool.pool),d!==c&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Ac(n,n.updateQueue),tn(n),null);case 4:return X(),e===null&&ch(n.stateNode.containerInfo),n.flags|=67108864,tn(n),null;case 10:return Ea(n.type),tn(n),null;case 19:if(Jd(n),r=n.memoizedState,r===null)return tn(n),null;if(c=(n.flags&128)!==0,d=r.rendering,d===null)if(c)Jo(r,!1);else{if(gn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(d=dc(e),d!==null){for(n.flags|=128,Jo(r,!1),e=d.updateQueue,n.updateQueue=e,Ac(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)dg(a,e),a=a.sibling;return qo(n,zn.current&1|2),Mt&&ba(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&he()>Fc&&(n.flags|=128,c=!0,Jo(r,!1),n.lanes=4194304)}else{if(!c)if(e=dc(d),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,Ac(n,e),Jo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!d.alternate&&!Mt)return tn(n),null}else 2*he()-r.renderingStartTime>Fc&&a!==536870912&&(n.flags|=128,c=!0,Jo(r,!1),n.lanes=4194304);r.isBackwards?(d.sibling=n.child,n.child=d):(e=r.last,e!==null?e.sibling=d:n.child=d,r.last=d)}if(r.tail!==null){e=r.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=he(),e.sibling=null,d=zn.current,d=c?d&1|2:d&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Mt?qo(n,d):(a=d,st(In,n),st(zn,a),kn===null&&(kn=n)),Mt&&ba(n,r.treeForkCount),e}return tn(n),null;case 22:case 23:return di(n),Kd(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(tn(n),n.subtreeFlags&6&&(n.flags|=8192)):tn(n),a=n.updateQueue,a!==null&&Ac(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&Ht(Hs),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ea(_n),tn(n),null;case 25:return null;case 30:return n.flags|=33554432,tn(n),null}throw Error(s(156,n.tag))}function v1(e,n){switch(Id(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ea(_n),X(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Vt(n),null;case 31:if(n.memoizedState!==null){if(di(n),n.alternate===null)throw Error(s(340));Ps()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(di(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ps()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Jd(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return X(),null;case 10:return Ea(n.type),null;case 22:case 23:return di(n),Kd(),e!==null&&Ht(Hs),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ea(_n),null;case 25:return null;default:return null}}function B0(e,n){switch(Id(n),n.tag){case 3:Ea(_n),X();break;case 26:case 27:case 5:Vt(n);break;case 4:X();break;case 31:n.memoizedState!==null&&di(n);break;case 13:di(n);break;case 19:Jd(n);break;case 10:Ea(n.type);break;case 22:case 23:di(n),Kd(),e!==null&&Ht(Hs);break;case 24:Ea(_n)}}function $o(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&e)===e){r=void 0;var d=a.create,_=a.inst;r=d(),_.destroy=r}a=a.next}while(a!==c)}}catch(w){Xt(n,n.return,w)}}function rs(e,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var d=c.next;r=d;do{if((r.tag&e)===e){var _=r.inst,w=_.destroy;if(w!==void 0){_.destroy=void 0,c=n;var z=a,Q=w;try{Q()}catch(le){Xt(c,z,le)}}}r=r.next}while(r!==d)}}catch(le){Xt(n,n.return,le)}}function H0(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Rg(n,a)}catch(r){Xt(e,e.return,r)}}}function G0(e,n,a){a.props=Xs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Xt(e,n,r)}}function $i(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var c=e.stateNode,d=_a(e.memoizedProps,c);(c.ref===null||c.ref.name!==d)&&(c.ref=Yx(d)),r=c.ref;break;case 7:if(e.stateNode===null){var _=new gi(e);x(e.child,!1,lb,_,void 0,void 0),e.stateNode=_}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(w){Xt(e,n,w)}}function Fn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Xt(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Xt(e,n,c)}else a.current=null}function wc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)ev(e.stateNode,n[a])}function V0(e){for(var n=e.return;n!==null&&(Cf(n)&&ev(e.stateNode,n.stateNode),!Rf(n));)n=n.return}function el(e){for(var n=e.return;n!==null&&(Cf(n)&&cb(e.stateNode,n.stateNode),!Rf(n));)n=n.return}function Rf(e){return e.tag===5||e.tag===3||e.tag===27}function Cf(e){return e&&e.tag===7&&e.stateNode!==null}function Df(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break e;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Xt(e,e.return,c)}}function Lf(e,n,a){try{var r=e.stateNode;j1(r,e.type,a,n),r[On]=n}catch(c){Xt(e,e.return,c)}}function k0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hs(e.type)||e.tag===4}function Uf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||k0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hs(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Of(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ki)),wc(e,r),ct=!0;else if(c!==4&&(c===27&&(wc(e,r),r=null,hs(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(Of(e,n,a,r),e=e.sibling;e!==null;)Of(e,n,a,r),e=e.sibling}function Nc(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),wc(e,r),ct=!0;else if(c!==4&&(c===27&&(wc(e,r),r=null,hs(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Nc(e,n,a,r),e=e.sibling;e!==null;)Nc(e,n,a,r),e=e.sibling}function j0(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Bn(n,r,a),n[En]=e,n[On]=a}catch(d){Xt(e,e.return,d)}}var Rc=!1,fi=null;function X0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Rc=!0)}var ea=null;function W0(){var e=ea;return ea=null,e}var ni=0;function Ur(e,n,a,r,c){return ni=0,q0(e.child,n,a,r,c)}function q0(e,n,a,r,c){for(var d=!1;e!==null;){if(e.tag===5){var _=e.stateNode;if(r!==null){var w=xh(_);r.push(w),w.view&&(d=!0)}else d||xh(_).view&&(d=!0);Rc=!0,Wx(_,ni===0?n:n+"_"+ni,a),ni++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||q0(e.child,n,a,r,c)&&(d=!0));e=e.sibling}return d}function ta(e,n){for(;e!==null;)e.tag===5?qx(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||ta(e.child,n)),e=e.sibling}function Cc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Cc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ya(n.default,n.share),n!=="none"&&(Ur(e,a,n,null,!1)||ta(e.child,!1))}e=e.sibling}}function Pf(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,c=_a(r,a),d=ya(r.default,a.paired?r.share:r.enter);d!=="none"?Ur(e,c,d,null,!1)?(Cc(e),a.paired||n||Gr(e,r.onEnter)):ta(e.child,!1):Cc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Pf(e,n),e=e.sibling;else Cc(e)}function If(e){if(fi!==null&&fi.size!==0){var n=fi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var d=ya(a.default,a.share);if(d!=="none"&&(Ur(e,r,d,null,!1)?(d=e.stateNode,c.paired=d,d.paired=c,Gr(e,a.onShare)):ta(e.child,!1)),n.delete(r),n.size===0)break}}}If(e)}e=e.sibling}}}function zf(e){if(e.tag===30){var n=e.memoizedProps,a=_a(n,e.stateNode),r=fi!==null?fi.get(a):void 0,c=ya(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Ur(e,a,c,null,!1)?r!==void 0?(c=e.stateNode,r.paired=c,c.paired=r,fi.delete(a),Gr(e,n.onShare)):Gr(e,n.onExit):ta(e.child,!1)),fi!==null&&If(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)zf(e),e=e.sibling;else fi!==null&&If(e)}function Y0(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=_a(n,e.stateNode);n=ya(n.default,n.update),e.flags&=-5,n!=="none"&&Ur(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Y0(e);e=e.sibling}}function Ff(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,ta(e.child,!1))}Ff(e)}e=e.sibling}}function Dc(e){if(e.tag===30)e.stateNode.paired=null,ta(e.child,!1),Ff(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Dc(e),e=e.sibling;else Ff(e)}function Z0(e){for(e=e.child;e!==null;)e.tag===30?ta(e.child,!1):(e.subtreeFlags&33554432)!==0&&Z0(e),e=e.sibling}function Bf(e,n,a,r,c,d,_){for(var w=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(d!==null&&ni<d.length){var Q=d[ni],le=xh(z);(Q.view||le.view)&&(w=!0);var ve;if(ve=(e.flags&4)===0)if(le.clip)ve=!0;else{ve=Q.rect;var q=le.rect;ve=ve.y!==q.y||ve.x!==q.x||ve.height!==q.height||ve.width!==q.width}ve&&(e.flags|=4),le.abs?le=!Q.abs:(Q=Q.rect,le=le.rect,le=Q.height!==le.height||Q.width!==le.width),le&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Wx(z,ni===0?a:a+"_"+ni,c),w&&(e.flags&4)!==0||(ea===null&&(ea=[]),ea.push(z,ni===0?r:r+"_"+ni,n.memoizedProps)),ni++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?e.flags|=n.flags&32:Bf(e,n.child,a,r,c,d,_)&&(w=!0));n=n.sibling}return w}function K0(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,c=_a(a,r),d=ya(a.default,a.update),_;_=e.memoizedState,e.memoizedState=null,r=e;var w=e.child;ni=0,c=Bf(r,w,c,c,d,_,!1),(e.flags&4)!==0&&c&&Gr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&K0(e);e=e.sibling}}var Cn=!1,Gt=!1,na=!1,Hf=!1,Q0=typeof WeakSet=="function"?WeakSet:Set,Dn=null,ia=!1,tl=!1,Lc=!1,Gf=!1;function _1(e,n,a){if(e=e.containerInfo,fh=Qr,e=tg(e),Ad(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var d=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break e}var w=0,z=-1,Q=-1,le=0,ve=0,q=e,se=null;t:for(;;){for(var ze;q!==r||d!==0&&q.nodeType!==3||(z=w+d),q!==_||c!==0&&q.nodeType!==3||(Q=w+c),q.nodeType===3&&(w+=q.nodeValue.length),(ze=q.firstChild)!==null;)se=q,q=ze;for(;;){if(q===e)break t;if(se===r&&++le===d&&(z=w),se===_&&++ve===c&&(Q=w),(ze=q.nextSibling)!==null)break;q=se,se=q.parentNode}q=ze}r=z===-1||Q===-1?null:{start:z,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(hh={focusedElem:e,selectionRange:r},Qr=!1,a=(a&335544064)===a,Dn=n,n=a?9270:1024;Dn!==null;){if(e=Dn,a&&(r=e.deletions,r!==null))for(d=0;d<r.length;d++)a&&zf(r[d]);if(e.alternate===null&&(e.flags&2)!==0)a&&X0(e),Uc(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&zf(r),Uc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&X0(e),Uc(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,Dn=r):(a&&Y0(e),Uc(a))}}fi=null}function Uc(e){for(;Dn!==null;){var n=Dn,a=e,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var d=n.stateNode;try{var _=Xs(n.type,c);a=d.getSnapshotBeforeUpdate(_,r),d.__reactInternalSnapshotBeforeUpdate=a}catch(w){Xt(n,n.return,w)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)yh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":yh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=_a(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=ya(c.default,c.update),c!=="none"&&Ur(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Dn=r;break}Dn=n.return}}function J0(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:aa(e,a),r&4&&$o(5,a);break;case 1:if(aa(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(_){Xt(a,a.return,_)}else{var c=Xs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(_){Xt(a,a.return,_)}}r&64&&H0(a),r&512&&$i(a,a.return);break;case 3:if(aa(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Rg(e,n)}catch(_){Xt(a,a.return,_)}}break;case 27:n===null&&r&4&&j0(a);case 26:case 5:aa(e,a),n===null&&r&4&&Df(a),r&512&&$i(a,a.return);break;case 12:aa(e,a);break;case 31:aa(e,a),r&4&&nx(e,a);break;case 13:aa(e,a),r&4&&ix(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=D1.bind(null,a),fb(e,a))));break;case 22:if(r=a.memoizedState!==null||Cn,!r){var d=n!==null&&n.memoizedState!==null||Gt;n=Cn,c=Gt,Cn=r,(Gt=d)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Fi(e,a,r)):aa(e,a),Cn=n,Gt=c}break;case 30:aa(e,a),r&512&&$i(a,a.return);break;case 7:r&512&&$i(a,a.return);default:aa(e,a)}}function Vf(e,n){for(e=e.child;e!==null;)$0(e,n),e=e.sibling}function $0(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=e.stateNode,d=e.memoizedProps.style,_=d!=null&&d.hasOwnProperty("display")?d.display:null;c.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(z){Xt(e,e.return,z)}kf(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,ct=!0}catch(z){Xt(e,e.return,z)}break;case 18:try{var w=e.stateNode;n?Xx(w,!0):Xx(e.stateNode,!1)}catch(z){Xt(e,e.return,z)}break;case 22:case 23:e.memoizedState===null&&Vf(e,n);break;default:Vf(e,n)}}function kf(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,r=n;switch(a.tag){case 4:$0(a,r);break e;case 22:a.memoizedState===null&&kf(a,r);break e;default:kf(a,r)}}e=e.sibling}}function ex(e){var n=e.alternate;n!==null&&(e.alternate=null,ex(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&De(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var rn=null,ii=!1;function Ii(e,n,a){for(a=a.child;a!==null;)tx(e,n,a),a=a.sibling}function tx(e,n,a){if(Ke&&typeof Ke.onCommitFiberUnmount=="function")try{Ke.onCommitFiberUnmount(Oe,a)}catch{}switch(a.tag){case 26:Gt||Fn(a,n),Ii(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Gt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Gt||Fn(a,n),el(a);var r=rn,c=ii;hs(a.type)&&(rn=a.stateNode,ii=!1),Ii(e,n,a),sv(a.stateNode,a.type,a.memoizedProps),rn=r,ii=c;break;case 5:Gt||Fn(a,n),el(a);case 6:if(a.tag===6&&el(a),r=rn,c=ii,rn=null,Ii(e,n,a),rn=r,ii=c,rn!==null)if(ii)try{(rn.nodeType===9?rn.body:rn.nodeName==="HTML"?rn.ownerDocument.body:rn).removeChild(a.stateNode),ct=!0}catch(d){Xt(a,n,d)}else try{rn.removeChild(a.stateNode),ct=!0}catch(d){Xt(a,n,d)}break;case 18:rn!==null&&(ii?(e=rn,jx(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Jr(e)):jx(rn,a.stateNode));break;case 4:r=rn,c=ii,rn=a.stateNode.containerInfo,ii=!0,Ii(e,n,a),rn=r,ii=c;break;case 0:case 11:case 14:case 15:rs(2,a,n),Gt||rs(4,a,n),Ii(e,n,a);break;case 1:Gt||(Fn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&G0(a,n,r)),Ii(e,n,a);break;case 21:Ii(e,n,a);break;case 22:Gt=(r=Gt)||a.memoizedState!==null,Ii(e,n,a),Gt=r;break;case 30:Fn(a,n),Ii(e,n,a);break;case 7:Gt||Fn(a,n),Ii(e,n,a);break;default:Ii(e,n,a)}}function nx(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Jr(e)}catch(a){Xt(n,n.return,a)}}}function ix(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Jr(e)}catch(a){Xt(n,n.return,a)}}function y1(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Q0),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Q0),n;default:throw Error(s(435,e.tag))}}function Oc(e,n){var a=y1(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=L1.bind(null,e,r);r.then(c,c)}})}function Zn(e,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var d=r[c],_=e,w=n,z=w;e:for(;z!==null;){switch(z.tag){case 27:if(hs(z.type)){rn=z.stateNode,ii=!1;break e}break;case 5:rn=z.stateNode,ii=!1;break e;case 3:case 4:rn=z.stateNode.containerInfo,ii=!0;break e}z=z.return}if(rn===null)throw Error(s(160));tx(_,w,d),rn=null,ii=!1,_=d.alternate,_!==null&&(_.return=null),d.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)ax(n,e,a),n=n.sibling}var zi=null;function ax(e,n,a){var r=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var d=0;d<r.length;d++){var _=r[d];_.ref.impl=_.nextImpl}Zn(n,e,a),Kn(e),c&4&&(rs(3,e,e.return),$o(3,e),rs(5,e,e.return));break;case 1:Zn(n,e,a),Kn(e),c&512&&(Gt||r===null||Fn(r,r.return)),c&64&&Cn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(d=zi,Zn(n,e,a),Kn(e),c&512&&(Gt||r===null||Fn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Cn)e.stateNode=Gx(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,a=e.memoizedProps,c=d.ownerDocument||d;t:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Ne]||r[En]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Bn(r,n,a),r[En]=e,Fe(r),n=r;break e;case"link":if(d=dv("link","href",c).get(n+(a.href||""))){for(_=0;_<d.length;_++)if(r=d[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){d.splice(_,1);break t}}r=c.createElement(n),Bn(r,n,a),c.head.appendChild(r);break;case"meta":if(d=dv("meta","content",c).get(n+(a.content||""))){for(_=0;_<d.length;_++)if(r=d[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){d.splice(_,1);break t}}r=c.createElement(n),Bn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[En]=e,Fe(r),n=r}e.stateNode=n}else Cn||wh(d,e.type,e.stateNode);else e.stateNode=uv(d,a,e.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Gt||n.parentNode.removeChild(n)):c.count--,a===null?Cn||wh(d,e.type,e.stateNode):uv(d,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Lf(e,e.memoizedProps,r.memoizedProps);break;case 27:Zn(n,e,a),Kn(e),c&512&&(Gt||r===null||Fn(r,r.return)),r!==null&&c&4&&Lf(e,e.memoizedProps,r.memoizedProps);break;case 5:if(d=na,na=!1,Zn(n,e,a),na=d,Kn(e),c&512&&(Gt||r===null||Fn(r,r.return)),e.flags&32){n=e.stateNode;try{pr(n,""),ct=!0}catch(le){Xt(e,e.return,le)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,Lf(e,n,r!==null?r.memoizedProps:n)),c&1024&&(Hf=!0);break;case 6:if(Zn(n,e,a),Kn(e),c&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,ct=!0}catch(le){Xt(e,e.return,le)}}break;case 3:if(ct=!1,Zc=null,d=zi,zi=ul(n.containerInfo),Zn(n,e,a),zi=d,Kn(e),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Jr(n.containerInfo)}catch(le){Xt(e,e.return,le)}Hf&&(Hf=!1,sx(e)),ct=!1;break;case 4:c=na,na=Cn,r=Cs(),d=zi,zi=ul(e.stateNode.containerInfo),Zn(n,e,a),Kn(e),zi=d,ct&&tl&&(Lc=!0),ct=r,na=c;break;case 12:Zn(n,e,a),Kn(e);break;case 31:Zn(n,e,a),Kn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Oc(e,n)));break;case 13:Zn(n,e,a),Kn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(zc=he()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Oc(e,n)));break;case 22:d=e.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var w=Cn,z=Gt,Q=na;Cn=w||d,na=Q||d,Gt=z||_,Zn(n,e,a),Gt=z,na=Q,Cn=w,Kn(e),c&8192&&(n=e.stateNode,n._visibility=d?n._visibility&-2:n._visibility|1,!d||r===null||_||Cn||Gt||(n=_||Gt,a=Cn,r=Gt,Cn=d||Cn,Gt=n,os(e,2),Cn=a,Gt=r),!d&&na||Vf(e,d)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Oc(e,a))));break;case 19:Zn(n,e,a),Kn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Oc(e,n)));break;case 30:c&512&&(Gt||r===null||Fn(r,r.return)),c=Cs(),d=tl,_=(a&335544064)===a,w=e.memoizedProps,tl=_&&ya(w.default,w.update)!=="none",Zn(n,e,a),Kn(e),_&&r!==null&&ct&&(e.flags|=4),tl=d,ct=c;break;case 21:break;case 7:c&512&&(Gt||r===null||Fn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Zn(n,e,a),Kn(e)}}function Kn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(k0(r)){a=r;break}r=r.return}r=null;for(var c=e.return;c!==null;){if(Cf(c)){var d=c.stateNode;r===null?r=[d]:r.push(d)}if(Rf(c))break;c=c.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var w=a.stateNode,z=Uf(e);Nc(e,z,w,_);break;case 5:var Q=a.stateNode;a.flags&32&&(pr(Q,""),a.flags&=-33);var le=Uf(e);Nc(e,le,Q,_);break;case 3:case 4:var ve=a.stateNode.containerInfo,q=Uf(e);Of(e,q,ve,_);break;default:throw Error(s(161))}}catch(se){Xt(e,e.return,se)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function sx(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;sx(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Qr=!0,n.reset(),Qr=!1),e=e.sibling}}function Or(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)rx(n,e),n=n.sibling;else K0(n)}function rx(e,n){var a=e.alternate;if(a===null)Pf(e,!1);else switch(e.tag){case 3:if(Gf=ia=!1,W0(),Or(n,e),!ia&&!Lc){if(e=ea,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var c=e[r+1];qx(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Gf=!0}ea=null;break;case 5:Or(n,e);break;case 4:r=ia,ia=!1,Or(n,e),ia&&(Lc=!0),ia=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Pf(e,!1):Or(n,e));break;case 30:r=ia,c=W0(),ia=!1,Or(n,e),ia&&(e.flags|=4);var d=e.memoizedProps,_=e.stateNode;n=_a(d,_),_=_a(a.memoizedProps,_);var w=ya(d.default,d.update);w==="none"?n=!1:(d=a.memoizedState,a.memoizedState=null,a=e.child,ni=0,n=Bf(e,a,n,_,w,d,!0),ni!==(d===null?0:d.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Gr(e,e.memoizedProps.onUpdate),ea=c):c!==null&&(c.push.apply(c,ea),ea=c),ia=(e.flags&32)!==0?!0:r;break;default:Or(n,e)}}function aa(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)J0(e,n.alternate,n),n=n.sibling}function os(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:rs(4,a,a.return),os(a,r);break;case 1:Fn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&G0(a,a.return,c),os(a,r);break;case 27:(r&2)!==0&&sv(a.stateNode,a.type,a.memoizedProps);case 5:Fn(a,a.return),a.tag!==5&&a.tag!==27||el(a),os(a,r);break;case 6:el(a);break;case 26:Fn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Gt||c.parentNode.removeChild(c),os(a,r);break;case 22:a.memoizedState===null&&os(a,r);break;case 30:Fn(a,a.return),os(a,r);break;case 7:Fn(a,a.return);default:os(a,r)}e=e.sibling}}function Fi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=e,d=n,_=d.flags,w=(a&1)!==0;switch(d.tag){case 0:case 11:case 15:Fi(c,d,a),$o(4,d);break;case 1:if(Fi(c,d,a),r=d,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(le){Xt(r,r.return,le)}if(r=d,c=r.updateQueue,c!==null){var z=r.stateNode;try{var Q=c.shared.hiddenCallbacks;if(Q!==null)for(c.shared.hiddenCallbacks=null,c=0;c<Q.length;c++)Ng(Q[c],z)}catch(le){Xt(r,r.return,le)}}w&&_&64&&H0(d),$i(d,d.return);break;case 27:(a&2)!==0&&j0(d);case 5:d.tag!==5&&d.tag!==27||V0(d),Fi(c,d,a),w&&r===null&&_&4&&Df(d),$i(d,d.return);break;case 6:V0(d);break;case 26:z=d.stateNode,d.memoizedState!==null||z===null||Cn||wh(ul(z.ownerDocument),d.type,z),Fi(c,d,a),w&&r===null&&_&4&&Df(d),$i(d,d.return);break;case 12:Fi(c,d,a);break;case 31:Fi(c,d,a),w&&_&4&&nx(c,d);break;case 13:Fi(c,d,a),w&&_&4&&ix(c,d);break;case 22:d.memoizedState===null&&Fi(c,d,a),$i(d,d.return);break;case 30:Fi(c,d,a),$i(d,d.return);break;case 7:$i(d,d.return);default:Fi(c,d,a)}n=n.sibling}}function jf(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Ho(a))}function Xf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Ho(e))}function Ai(e,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)ox(e,n,a,r),n=n.sibling;else c&&Z0(n)}function ox(e,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Dc(n);var d=n.flags;switch(n.tag){case 0:case 11:case 15:Ai(e,n,a,r),d&2048&&$o(9,n);break;case 1:Ai(e,n,a,r);break;case 3:Ai(e,n,a,r),c&&Gf&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),d&2048&&(d=null,n.alternate!==null&&(d=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==d&&(n.refCount++,d!=null&&Ho(d)));break;case 12:if(d&2048){Ai(e,n,a,r),d=n.stateNode;try{var _=n.memoizedProps,w=_.id,z=_.onPostCommit;typeof z=="function"&&z(w,n.alternate===null?"mount":"update",d.passiveEffectDuration,-0)}catch(Q){Xt(n,n.return,Q)}}else Ai(e,n,a,r);break;case 31:Ai(e,n,a,r);break;case 13:Ai(e,n,a,r);break;case 23:break;case 22:_=n.stateNode,w=n.alternate,n.memoizedState!==null?(c&&w!==null&&w.memoizedState===null&&Dc(w),_._visibility&2?Ai(e,n,a,r):nl(e,n)):(c&&w!==null&&w.memoizedState!==null&&Dc(n),_._visibility&2?Ai(e,n,a,r):(_._visibility|=2,Pr(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),d&2048&&jf(w,n);break;case 24:Ai(e,n,a,r),d&2048&&Xf(n.alternate,n);break;case 30:c&&(d=n.alternate,d!==null&&(ta(d.child,!0),ta(n.child,!0))),Ai(e,n,a,r);break;default:Ai(e,n,a,r)}}function Pr(e,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var d=e,_=n,w=a,z=r,Q=_.flags;switch(_.tag){case 0:case 11:case 15:Pr(d,_,w,z,c),$o(8,_);break;case 23:break;case 22:var le=_.stateNode;_.memoizedState!==null?le._visibility&2?Pr(d,_,w,z,c):nl(d,_):(le._visibility|=2,Pr(d,_,w,z,c)),c&&Q&2048&&jf(_.alternate,_);break;case 24:Pr(d,_,w,z,c),c&&Q&2048&&Xf(_.alternate,_);break;default:Pr(d,_,w,z,c)}n=n.sibling}}function nl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,c=r.flags;switch(r.tag){case 22:nl(a,r),c&2048&&jf(r.alternate,r);break;case 24:nl(a,r),c&2048&&Xf(r.alternate,r);break;default:nl(a,r)}n=n.sibling}}var Ws=8192;function qs(e,n,a){if(e.subtreeFlags&Ws)for(e=e.child;e!==null;)lx(e,n,a),e=e.sibling}function lx(e,n,a){switch(e.tag){case 26:qs(e,n,a),e.flags&Ws&&(e.memoizedState!==null?Ab(a,zi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&pv(a,e)));break;case 5:qs(e,n,a),e.flags&Ws&&(e=e.stateNode,(n&335544128)===n&&pv(a,e));break;case 3:case 4:var r=zi;zi=ul(e.stateNode.containerInfo),qs(e,n,a),zi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ws,Ws=16777216,qs(e,n,a),Ws=r):qs(e,n,a));break;case 30:if((e.flags&Ws)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var c=e.stateNode;c.paired=null,fi===null&&(fi=new Map),fi.set(r,c)}qs(e,n,a);break;default:qs(e,n,a)}}function cx(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function il(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Dn=r,dx(r,e)}cx(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ux(e),e=e.sibling}function ux(e){switch(e.tag){case 0:case 11:case 15:il(e),e.flags&2048&&rs(9,e,e.return);break;case 3:il(e);break;case 12:il(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Pc(e)):il(e);break;default:il(e)}}function Pc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Dn=r,dx(r,e)}cx(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:rs(8,n,n.return),Pc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Pc(n));break;default:Pc(n)}e=e.sibling}}function dx(e,n){for(;Dn!==null;){var a=Dn;switch(a.tag){case 0:case 11:case 15:rs(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ho(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Dn=r;else e:for(a=e;Dn!==null;){r=Dn;var c=r.sibling,d=r.return;if(ex(r),r===a){Dn=null;break e}if(c!==null){c.return=d,Dn=c;break e}Dn=d}}}var S1={getCacheForType:function(e){var n=Pn(_n),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Pn(_n).controller.signal}},b1=typeof WeakMap=="function"?WeakMap:Map,Ft=0,$t=null,Et=null,At=0,jt=0,hi=null,ls=!1,Ir=!1,Wf=!1,Ra=0,gn=0,cs=0,Ys=0,Ic=0,mi=0,zr=0,al=null,ai=null,qf=!1,zc=0,fx=0,Fc=1/0,Bc=null,us=null,dn=0,Bi=null,Zs=null,sa=0,Yf=0,Zf=null,hx=null,Fr=null,Br=null,Hr=null,sl=0,Hc=null;function pi(){return(Ft&2)!==0&&At!==0?At&-At:Se.T!==null?sh():No()}function mx(){if(mi===0)if((At&536870912)===0||Mt){var e=Vn;Vn<<=1,(Vn&3932160)===0&&(Vn=262144),mi=e}else mi=536870912;return e=In.current,e!==null&&(e.flags|=32),mi}function Gr(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=Yx(_a(e.memoizedProps,a))),Br===null&&(Br=[]),Br.push(n.bind(null,r))}}function si(e,n,a){(e===$t&&(jt===2||jt===9)||e.cancelPendingCommit!==null)&&(Vr(e,0),ds(e,At,mi,!1)),Xa(e,a),((Ft&2)===0||e!==$t)&&(e===$t&&((Ft&2)===0&&(Ys|=a),gn===4&&ds(e,At,mi,!1)),ra(e))}function px(e,n,a){if((Ft&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||ja(e,n),c=r?T1(e,n):Qf(e,n,!0),d=r;do{if(c===0){Ir&&!r&&ds(e,n,0,!1);break}else{if(a=e.current.alternate,d&&!M1(a)){c=Qf(e,n,!1),d=!1;continue}if(c===2){if(d=n,e.errorRecoveryDisabledLanes&d)var _=0;else _=e.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;e:{var w=e;c=al;var z=w.current.memoizedState.isDehydrated;if(z&&(Vr(w,_).flags|=256),_=Qf(w,_,!1),_!==2&&_!==6){if(Wf&&!z){w.errorRecoveryDisabledLanes|=d,Ys|=d,c=4;break e}d=ai,ai=c,d!==null&&(ai===null?ai=d:ai.push.apply(ai,d))}c=_}if(d=!1,c!==2)continue}}if(c===1){Vr(e,0),ds(e,n,0,!0);break}e:{switch(r=e,d=c,d){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ds(r,n,mi,!ls);break e;case 2:ai=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=zc+300-he(),10<c)){if(ds(r,n,mi,!ls),cr(r,0,!0)!==0)break e;sa=n,r.timeoutHandle=gh(gx.bind(null,r,a,ai,Bc,qf,n,mi,Ys,zr,ls,d,"Throttled",-0,0),c);break e}gx(r,a,ai,Bc,qf,n,mi,Ys,zr,ls,d,null,-0,0)}}break}while(!0);ra(e)}function gx(e,n,a,r,c,d,_,w,z,Q,le,ve,q,se){e.timeoutHandle=-1;var ze=n.subtreeFlags,Ze=(d&335544064)===d;if(ve=null,(Ze||ze&8192||(ze&16785408)===16785408)&&(ve={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ki},fi=null,lx(n,d,ve),Ze&&(ze=ve,Ze=e.containerInfo,Ze=(Ze.nodeType===9?Ze:Ze.ownerDocument).__reactViewTransition,Ze!=null&&(ze.count++,ze.waitingForViewTransition=!0,ze=hl.bind(ze),Ze.finished.then(ze,ze))),ze=(d&62914560)===d?zc-he():(d&4194048)===d?fx-he():0,ze=wb(ve,ze),ze!==null)){sa=d,e.cancelPendingCommit=ze(Ex.bind(null,e,n,d,a,r,c,_,w,z,Q,le,ve,null,q,se)),ds(e,d,_,!Q);return}Ex(e,n,d,a,r,c,_,w,z,Q,le,ve)}function M1(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],d=c.getSnapshot;c=c.value;try{if(!ui(d(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ds(e,n,a,r){n=Eo(e,n),n&=~Ic,n&=~Ys,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var c=n;0<c;){var d=31-tt(c),_=1<<d;r[d]=-1,c&=~_}a!==0&&To(e,a,n)}function Gc(){return(Ft&6)===0?(rl(0),!1):!0}function Kf(){if(Et!==null){if(jt===0)var e=Et.return;else e=Et,Ma=Is=null,af(e),Nr=null,ko=0,e=Et;for(;e!==null;)B0(e.alternate,e),e=e.return;Et=null}}function Vr(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,q1(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),sa=0,Kf(),$t=e,Et=a=Sa(e.current,null),At=n,jt=0,hi=null,ls=!1,Ir=ja(e,n),Wf=!1,zr=mi=Ic=Ys=cs=gn=0,ai=al=null,qf=!1,Ra=Eo(e,n),Zl(),a}function xx(e,n){xt=null,Se.H=yc,n===wr||n===rc?(n=Eg(),jt=3):n===jd?(n=Eg(),jt=4):jt=n===_f?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,hi=n,Et===null&&(gn=1,Sc(e,bi(n,e.current)))}function vx(){var e=In.current;return e===null?!0:(At&4194048)===At?kn===null:(At&62914560)===At||(At&536870912)!==0?e===kn:!1}function _x(){var e=Se.H;return Se.H=yc,e===null?yc:e}function yx(){var e=Se.A;return Se.A=S1,e}function Vc(){gn=4,ls||(At&4194048)!==At&&In.current!==null||(Ir=!0),(cs&134217727)===0&&(Ys&134217727)===0||$t===null||ds($t,At,mi,!1)}function Qf(e,n,a){var r=Ft;Ft|=2;var c=_x(),d=yx();($t!==e||At!==n)&&(Bc=null,Vr(e,n)),n=!1;var _=gn;e:do try{if(jt!==0&&Et!==null){var w=Et,z=hi;switch(jt){case 8:Kf(),_=6;break e;case 3:case 2:case 9:case 6:In.current===null&&(n=!0);var Q=jt;if(jt=0,hi=null,kr(e,w,z,Q),a&&Ir){_=0;break e}break;default:Q=jt,jt=0,hi=null,kr(e,w,z,Q)}}E1(),_=gn;break}catch(le){xx(e,le)}while(!0);return n&&e.shellSuspendCounter++,Ma=Is=null,Ft=r,Se.H=c,Se.A=d,Et===null&&($t=null,At=0,Zl()),_}function E1(){for(;Et!==null;)Sx(Et)}function T1(e,n){var a=Ft;Ft|=2;var r=_x(),c=yx();$t!==e||At!==n?(Bc=null,Fc=he()+500,Vr(e,n)):Ir=ja(e,n);e:do try{if(jt!==0&&Et!==null){n=Et;var d=hi;t:switch(jt){case 1:jt=0,hi=null,kr(e,n,d,1);break;case 2:case 9:if(bg(d)){jt=0,hi=null,bx(n);break}n=function(){jt!==2&&jt!==9||$t!==e||(jt=7),ra(e)},d.then(n,n);break e;case 3:jt=7;break e;case 4:jt=5;break e;case 7:bg(d)?(jt=0,hi=null,bx(n)):(jt=0,hi=null,kr(e,n,d,7));break;case 5:var _=null;switch(Et.tag){case 26:_=Et.memoizedState;case 5:case 27:var w=Et;if(_?hv(_):w.stateNode.complete){jt=0,hi=null;var z=w.sibling;if(z!==null)Et=z;else{var Q=w.return;Q!==null?(Et=Q,kc(Q)):Et=null}break t}}jt=0,hi=null,kr(e,n,d,5);break;case 6:jt=0,hi=null,kr(e,n,d,6);break;case 8:Kf(),gn=6;break e;default:throw Error(s(462))}}A1();break}catch(le){xx(e,le)}while(!0);return Ma=Is=null,Se.H=r,Se.A=c,Ft=a,Et!==null?0:($t=null,At=0,Zl(),gn)}function A1(){for(;Et!==null&&!Re();)Sx(Et)}function Sx(e){var n=z0(e.alternate,e,Ra);e.memoizedProps=e.pendingProps,n===null?kc(e):Et=n}function bx(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=C0(a,n,n.pendingProps,n.type,void 0,At);break;case 11:n=C0(a,n,n.pendingProps,n.type.render,n.ref,At);break;case 5:af(n);var r=n;r===Rn&&(Mt?(tc(r),r.tag===5&&r.stateNode!=null&&(en=r.stateNode)):(tc(r),Mt=!0));default:B0(a,n),n=Et=dg(n,Ra),n=z0(a,n,Ra)}e.memoizedProps=e.pendingProps,n===null?kc(e):Et=n}function kr(e,n,a,r){Ma=Is=null,af(n),Nr=null,ko=0;var c=n.return;try{if(h1(e,c,n,a,At)){gn=1,Sc(e,bi(a,e.current)),Et=null;return}}catch(d){if(c!==null)throw Et=c,d;gn=1,Sc(e,bi(a,e.current)),Et=null;return}n.flags&32768?(Mt||r===1?e=!0:Ir||(At&536870912)!==0?e=!1:(ls=e=!0,(r===2||r===9||r===3||r===6)&&(r=In.current,r!==null&&r.tag===13&&(r.flags|=16384))),Mx(n,e)):kc(n)}function kc(e){var n=e;do{if((n.flags&32768)!==0){Mx(n,ls);return}e=n.return;var a=x1(n.alternate,n,Ra);if(a!==null){Et=a;return}if(n=n.sibling,n!==null){Et=n;return}Et=n=e}while(n!==null);gn===0&&(gn=5)}function Mx(e,n){do{var a=v1(e.alternate,e);if(a!==null){a.flags&=32767,Et=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Et=e;return}Et=e=a}while(e!==null);gn=6,Et=null}function Ex(e,n,a,r,c,d,_,w,z,Q,le,ve){e.cancelPendingCommit=null;do jc();while(dn!==0);if((Ft&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===$t&&(Et=$t=null,At=0),Zs=n,Bi=e,sa=a,Zf=c,hx=r,w1(e,n,a,_,w,z,ve)}}function w1(e,n,a,r,c,d,_){var w=n.lanes|n.childLanes;if(Yf=w,w|=Dd,fr(e,a,w,r,c,d),Br=null,(a&335544064)===a?(Hr=t1(e),r=10262):(Hr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,U1(H,function(){return th(),null})):(e.callbackNode=null,e.callbackPriority=0),Rc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Se.T,Se.T=null,c=Ge.p,Ge.p=2,d=Ft,Ft|=4;try{_1(e,n,a)}finally{Ft=d,Ge.p=c,Se.T=r}}dn=1,Rc?Fr=$1(_,e.containerInfo,Hr,Jf,$f,R1,eh,th,N1):(Jf(),$f(),eh())}function N1(e){if(dn!==0){var n=Bi.onRecoverableError;n(e,{componentStack:null})}}function R1(){dn===3&&(dn=0,rx(Zs,Bi),dn=4)}function Jf(){if(dn===1){dn=0;var e=Bi,n=Zs,a=sa,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Se.T,Se.T=null;var c=Ge.p;Ge.p=2;var d=Ft;Ft|=4;try{tl=Lc=!1,ax(n,e,a),a=hh;var _=tg(e.containerInfo),w=a.focusedElem,z=a.selectionRange;if(_!==w&&w&&w.ownerDocument&&eg(w.ownerDocument.documentElement,w)){if(z!==null&&Ad(w)){var Q=z.start,le=z.end;if(le===void 0&&(le=Q),"selectionStart"in w)w.selectionStart=Q,w.selectionEnd=Math.min(le,w.value.length);else{var ve=w.ownerDocument||document,q=ve&&ve.defaultView||window;if(q.getSelection){var se=q.getSelection(),ze=w.textContent.length,Ze=Math.min(z.start,ze),vt=z.end===void 0?Ze:Math.min(z.end,ze);!se.extend&&Ze>vt&&(_=vt,vt=Ze,Ze=_);var K=$p(w,Ze),V=$p(w,vt);if(K&&V&&(se.rangeCount!==1||se.anchorNode!==K.node||se.anchorOffset!==K.offset||se.focusNode!==V.node||se.focusOffset!==V.offset)){var ee=ve.createRange();ee.setStart(K.node,K.offset),se.removeAllRanges(),Ze>vt?(se.addRange(ee),se.extend(V.node,V.offset)):(ee.setEnd(V.node,V.offset),se.addRange(ee))}}}}for(ve=[],se=w;se=se.parentNode;)se.nodeType===1&&ve.push({element:se,left:se.scrollLeft,top:se.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<ve.length;w++){var ge=ve[w];ge.element.scrollLeft=ge.left,ge.element.scrollTop=ge.top}}Qr=!!fh,hh=fh=null}finally{Ft=d,Ge.p=c,Se.T=r}}e.current=n,dn=2}}function $f(){if(dn===2){dn=0;var e=Bi,n=Zs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Se.T,Se.T=null;var r=Ge.p;Ge.p=2;var c=Ft;Ft|=4;try{J0(e,n.alternate,n)}finally{Ft=c,Ge.p=r,Se.T=a}}dn=3}}function eh(){if(dn===4||dn===3){dn=0;var e=Fr;Fr=null,Ue();var n=Bi,a=Zs,r=sa,c=hx,d=(r&335544064)===r?10262:10256;if((a.subtreeFlags&d)!==0||(a.flags&d)!==0?dn=5:(dn=0,Zs=Bi=null,Tx(n,n.pendingLanes)),d=n.pendingLanes,d===0&&(us=null),hr(r),a=a.stateNode,Ke&&typeof Ke.onCommitFiberRoot=="function")try{Ke.onCommitFiberRoot(Oe,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Se.T,d=Ge.p,Ge.p=2,Se.T=null;try{for(var _=n.onRecoverableError,w=0;w<c.length;w++){var z=c[w];_(z.value,{componentStack:z.stack})}}finally{Se.T=a,Ge.p=d}}if(c=Br,_=Hr,Hr=null,c!==null&&(Br=null,_===null&&(_=[]),e!==null))for(z=0;z<c.length;z++)a=(0,c[z])(_),a!==void 0&&e.finished.finally(a);(sa&3)!==0&&jc(),ra(n),d=n.pendingLanes,(r&261930)!==0&&(d&42)!==0?n===Hc?sl++:(sl=0,Hc=n):(sl=0,Hc=null),rl(0)}}function Tx(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Ho(n)))}function jc(){return Fr!==null&&(Fr.skipTransition(),Fr=null),Jf(),$f(),eh(),th()}function th(){if(dn!==5)return!1;var e=Bi,n=Yf;Yf=0;var a=hr(sa),r=Se.T,c=Ge.p;try{Ge.p=32>a?32:a,Se.T=null,a=Zf,Zf=null;var d=Bi,_=sa;if(dn=0,Zs=Bi=null,sa=0,(Ft&6)!==0)throw Error(s(331));var w=Ft;if(Ft|=4,ux(d.current),ox(d,d.current,_,a),Ft=w,rl(0,!1),Ke&&typeof Ke.onPostCommitFiberRoot=="function")try{Ke.onPostCommitFiberRoot(Oe,d)}catch{}return!0}finally{Ge.p=c,Se.T=r,Tx(e,n)}}function Ax(e,n,a){n=bi(a,n),n=vf(e.stateNode,n,2),e=ns(e,n,2),e!==null&&(Xa(e,2),ra(e))}function Xt(e,n,a){if(e.tag===3)Ax(e,e,a);else for(;n!==null;){if(n.tag===3){Ax(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(us===null||!us.has(r))){e=bi(a,e),a=b0(2),r=ns(n,a,2),r!==null&&(M0(a,r,n,e),Xa(r,2),ra(r));break}}n=n.return}}function nh(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new b1;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Wf=!0,c.add(a),e=C1.bind(null,e,n,a),n.then(e,e))}function C1(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,$t===e&&(At&a)===a&&((gn===4||gn===3&&(At&62914560)===At&&300>he()-zc)&&(Ft&2)===0?Vr(e,0):Ic|=a,zr===At&&(zr=0)),ra(e)}function wx(e,n){n===0&&(n=ur()),e=Us(e,n),e!==null&&(Xa(e,n),ra(e))}function D1(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),wx(e,a)}function L1(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),wx(e,a)}function U1(e,n){return Ee(e,n)}var jr=null,Xr=null,ih=!1,Xc=!1,ah=!1,fs=0;function ra(e){e!==Xr&&e.next===null&&(Xr===null?jr=Xr=e:Xr=Xr.next=e),Xc=!0,ih||(ih=!0,P1())}function rl(e,n){if(!ah&&Xc){ah=!0;do for(var a=!1,r=jr;r!==null;){if(e!==0){var c=r.pendingLanes;if(c===0)var d=0;else{var _=r.suspendedLanes,w=r.pingedLanes;d=(1<<31-tt(42|e)+1)-1,d&=c&~(_&~w),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(a=!0,Dx(r,d))}else d=At,d=cr(r,r===$t?d:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(d&3)===0||ja(r,d)||(a=!0,Dx(r,d));r=r.next}while(a);ah=!1}}function O1(){Nx()}function Nx(){Xc=ih=!1;var e=0;fs!==0&&W1()&&(e=fs);for(var n=he(),a=null,r=jr;r!==null;){var c=r.next,d=Rx(r,n);d===0?(r.next=null,a===null?jr=c:a.next=c,c===null&&(Xr=a)):(a=r,(e!==0||(d&3)!==0)&&(Xc=!0)),r=c}dn!==0&&dn!==5||rl(e),fs!==0&&(fs=0)}function Rx(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,c=e.expirationTimes,d=e.pendingLanes&-62914561;0<d;){var _=31-tt(d),w=1<<_,z=c[_];z===-1?((w&a)===0||(w&r)!==0)&&(c[_]=ga(w,n)):z<=n&&(e.expiredLanes|=w),d&=~w}if(n=$t,a=At,a=cr(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(jt===2||jt===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&xe(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||ja(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&xe(r),hr(a)){case 2:case 8:a=qe;break;case 32:a=H;break;case 268435456:a=Te;break;default:a=H}return r=Cx.bind(null,e),a=Ee(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&xe(r),e.callbackPriority=2,e.callbackNode=null,2}function Cx(e,n){if(dn!==0&&dn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(jc()&&e.callbackNode!==a)return null;var r=At;return r=cr(e,e===$t?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(px(e,r,n),Rx(e,he()),e.callbackNode!=null&&e.callbackNode===a?Cx.bind(null,e):null)}function Dx(e,n){if(jc())return null;px(e,n,!0)}function P1(){Y1(function(){(Ft&6)!==0?Ee(Ce,O1):Nx()})}function sh(){if(fs===0){var e=Bs;e===0&&(e=nn,nn<<=1,(nn&261888)===0&&(nn=256)),fs=e}return fs}function Lx(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Gl(e)}function I1(e,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var d=Lx((c[On]||null).action),_=r.submitter;_&&(n=(n=_[On]||null)?Lx(n.formAction):_.getAttribute("formAction"),n!==null&&(d=n,_=null));var w=new Xl("action","action",null,r,c);e.push({event:w,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(fs!==0){var z=new FormData(c,_);hf(a,{pending:!0,data:z,method:c.method,action:d},null,z)}}else typeof d=="function"&&(w.preventDefault(),z=new FormData(c,_),hf(a,{pending:!0,data:z,method:c.method,action:d},d,z))},currentTarget:c}]})}}for(var rh=0;rh<Cd.length;rh++){var oh=Cd[rh],z1=oh.toLowerCase(),F1=oh[0].toUpperCase()+oh.slice(1);Pi(z1,"on"+F1)}Pi(ag,"onAnimationEnd"),Pi(sg,"onAnimationIteration"),Pi(rg,"onAnimationStart"),Pi("dblclick","onDoubleClick"),Pi("focusin","onFocus"),Pi("focusout","onBlur"),Pi(qS,"onTransitionRun"),Pi(YS,"onTransitionStart"),Pi(ZS,"onTransitionCancel"),Pi(og,"onTransitionEnd"),cn("onMouseEnter",["mouseout","mouseover"]),cn("onMouseLeave",["mouseout","mouseover"]),cn("onPointerEnter",["pointerout","pointerover"]),cn("onPointerLeave",["pointerout","pointerover"]),Rt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Rt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Rt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Rt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Rt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Rt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ol="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),B1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ol));function Ux(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],c=r.event;r=r.listeners;e:{var d=void 0;if(n)for(var _=r.length-1;0<=_;_--){var w=r[_],z=w.instance,Q=w.currentTarget;if(w=w.listener,z!==d&&c.isPropagationStopped())break e;d=w,c.currentTarget=Q;try{d(c)}catch(le){Yl(le)}c.currentTarget=null,d=z}else for(_=0;_<r.length;_++){if(w=r[_],z=w.instance,Q=w.currentTarget,w=w.listener,z!==d&&c.isPropagationStopped())break e;d=w,c.currentTarget=Q;try{d(c)}catch(le){Yl(le)}c.currentTarget=null,d=z}}}}function Tt(e,n){var a=n[k];a===void 0&&(a=n[k]=new Set);var r=e+"__bubble";a.has(r)||(Ox(n,e,2,!1),a.add(r))}function lh(e,n,a){var r=0;n&&(r|=4),Ox(a,e,r,n)}var Wc="_reactListening"+Math.random().toString(36).slice(2);function ch(e){if(!e[Wc]){e[Wc]=!0,an.forEach(function(a){a!=="selectionchange"&&(B1.has(a)||lh(a,!1,e),lh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Wc]||(n[Wc]=!0,lh("selectionchange",!1,n))}}function Ox(e,n,a,r){switch(Mv(n)){case 2:var c=Db;break;case 8:c=Lb;break;default:c=Rh}a=c.bind(null,n,a,e),c=void 0,!gd||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function uh(e,n,a,r,c){var d=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var w=r.stateNode.containerInfo;if(w===c)break;if(_===4)for(_=r.return;_!==null;){var z=_.tag;if((z===3||z===4)&&_.stateNode.containerInfo===c)return;_=_.return}for(;w!==null;){if(_=Ie(w),_===null)return;if(z=_.tag,z===5||z===6||z===26||z===27){r=d=_;continue e}w=w.parentNode}}r=r.return}Op(function(){var Q=d,le=md(a),ve=[];e:{var q=lg.get(e);if(q!==void 0){var se=Xl,ze=e;switch(e){case"keypress":if(kl(a)===0)break e;case"keydown":case"keyup":se=MS;break;case"focusin":ze="focus",se=yd;break;case"focusout":ze="blur",se=yd;break;case"beforeblur":case"afterblur":se=yd;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":se=zp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":se=dS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":se=NS;break;case ag:case sg:case rg:se=mS;break;case og:se=CS;break;case"scroll":case"scrollend":se=cS;break;case"wheel":se=LS;break;case"copy":case"cut":case"paste":se=gS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":se=Bp;break;case"submit":se=AS;break;case"toggle":case"beforetoggle":se=OS}var Ze=(n&4)!==0,vt=!Ze&&(e==="scroll"||e==="scrollend"),K=Ze?q!==null?q+"Capture":null:q;Ze=[];for(var V=Q,ee;V!==null;){var ge=V;if(ee=ge.stateNode,ge=ge.tag,ge!==5&&ge!==26&&ge!==27||ee===null||K===null||(ge=Ro(V,K),ge!=null&&Ze.push(ll(V,ge,ee))),vt)break;V=V.return}0<Ze.length&&(q=new se(q,ze,null,a,le),ve.push({event:q,listeners:Ze}))}}if((n&7)===0){e:{if(se=e==="mouseover"||e==="pointerover",q=e==="mouseout"||e==="pointerout",se&&a!==hd&&(ze=a.relatedTarget||a.fromElement)&&(Ie(ze)||ze[R]))break e;(q||se)&&(ze=le.window===le?le:(se=le.ownerDocument)?se.defaultView||se.parentWindow:window,q?(se=a.relatedTarget||a.toElement,q=Q,se=se?Ie(se):null,se!==null&&(vt=u(se),Ze=se.tag,se!==vt||Ze!==5&&Ze!==27&&Ze!==6)&&(se=null)):(q=null,se=Q),q!==se&&(Ze=zp,ge="onMouseLeave",K="onMouseEnter",V="mouse",(e==="pointerout"||e==="pointerover")&&(Ze=Bp,ge="onPointerLeave",K="onPointerEnter",V="pointer"),vt=q==null?ze:nt(q),ee=se==null?ze:nt(se),ze=new Ze(ge,V+"leave",q,a,le),ze.target=vt,ze.relatedTarget=ee,ge=null,Ie(le)===Q&&(Ze=new Ze(K,V+"enter",se,a,le),Ze.target=ee,Ze.relatedTarget=vt,ge=Ze),vt=ge,Ze=q&&se?L(q,se,H1):null,q!==null&&Px(ve,ze,q,Ze,!1),se!==null&&vt!==null&&Px(ve,vt,se,Ze,!0)))}e:{if(q=Q?nt(Q):window,se=q.nodeName&&q.nodeName.toLowerCase(),se==="select"||se==="input"&&q.type==="file")var We=qp;else if(Xp(q))if(Yp)We=jS;else{We=VS;var wt=GS}else se=q.nodeName,!se||se.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?Q&&fd(Q.elementType)&&(We=qp):We=kS;if(We&&(We=We(e,Q))){Wp(ve,We,a,le);break e}wt&&wt(e,q,Q)}switch(wt=Q?nt(Q):window,e){case"focusin":(Xp(wt)||wt.contentEditable==="true")&&(_r=wt,wd=Q,zo=null);break;case"focusout":zo=wd=_r=null;break;case"mousedown":Nd=!0;break;case"contextmenu":case"mouseup":case"dragend":Nd=!1,ng(ve,a,le);break;case"selectionchange":if(WS)break;case"keydown":case"keyup":ng(ve,a,le)}var et;if(bd)e:{switch(e){case"compositionstart":var rt="onCompositionStart";break e;case"compositionend":rt="onCompositionEnd";break e;case"compositionupdate":rt="onCompositionUpdate";break e}rt=void 0}else vr?kp(e,a)&&(rt="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(rt="onCompositionStart");rt&&(Hp&&a.locale!=="ko"&&(vr||rt!=="onCompositionStart"?rt==="onCompositionEnd"&&vr&&(et=Pp()):(qa=le,xd="value"in qa?qa.value:qa.textContent,vr=!0)),wt=qc(Q,rt),0<wt.length&&(rt=new Fp(rt,e,null,a,le),ve.push({event:rt,listeners:wt}),et?rt.data=et:(et=jp(a),et!==null&&(rt.data=et)))),(et=IS?zS(e,a):FS(e,a))&&(rt=qc(Q,"onBeforeInput"),0<rt.length&&(wt=new Fp("onBeforeInput","beforeinput",null,a,le),ve.push({event:wt,listeners:rt}),wt.data=et)),I1(ve,e,Q,a,le)}Ux(ve,n)})}function ll(e,n,a){return{instance:e,listener:n,currentTarget:a}}function qc(e,n){for(var a=n+"Capture",r=[];e!==null;){var c=e,d=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||d===null||(c=Ro(e,a),c!=null&&r.unshift(ll(e,c,d)),c=Ro(e,n),c!=null&&r.push(ll(e,c,d))),e.tag===3)return r;e=e.return}return[]}function H1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Px(e,n,a,r,c){for(var d=n._reactName,_=[];a!==null&&a!==r;){var w=a,z=w.alternate,Q=w.stateNode;if(w=w.tag,z!==null&&z===r)break;w!==5&&w!==26&&w!==27||Q===null||(z=Q,c?(Q=Ro(a,d),Q!=null&&_.unshift(ll(a,Q,z))):c||(Q=Ro(a,d),Q!=null&&_.push(ll(a,Q,z)))),a=a.return}_.length!==0&&e.push({event:n,listeners:_})}var G1=/\r\n?/g,V1=/\u0000|\uFFFD/g;function Ix(e){return(typeof e=="string"?e:""+e).replace(G1,`
`).replace(V1,"")}function zx(e,n){return n=Ix(n),Ix(e)===n}function Wt(e,n,a,r,c,d){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||pr(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&pr(e,""+r);else return;break;case"className":_i(e,"class",r);break;case"tabIndex":_i(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":_i(e,a,r);break;case"style":Lp(e,r,d);return;case"data":if(n!=="object"){_i(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Gl(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(a==="formAction"?(n!=="input"&&Wt(e,n,"name",c.name,c,null),Wt(e,n,"formEncType",c.formEncType,c,null),Wt(e,n,"formMethod",c.formMethod,c,null),Wt(e,n,"formTarget",c.formTarget,c,null)):(Wt(e,n,"encType",c.encType,c,null),Wt(e,n,"method",c.method,c,null),Wt(e,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Gl(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Ki);return;case"onScroll":r!=null&&Tt("scroll",e);return;case"onScrollEnd":r!=null&&Tt("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(d!=null?d.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Gl(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Tt("beforetoggle",e),Tt("toggle",e),li(e,"popover",r);break;case"xlinkActuate":pt(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":pt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":pt(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":pt(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":pt(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":pt(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":pt(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":pt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":pt(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":li(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=oS.get(a)||a,li(e,a,r);else return}ct=!0}function dh(e,n,a,r,c,d){switch(a){case"style":Lp(e,r,d);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(d!=null?d.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")pr(e,r);else if(typeof r=="number"||typeof r=="bigint")pr(e,""+r);else return;break;case"onScroll":r!=null&&Tt("scroll",e);return;case"onScrollEnd":r!=null&&Tt("scrollend",e);return;case"onClick":r!=null&&(e.onclick=Ki);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!kt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),d=a.slice(2,c?a.length-7:void 0),n=e[On]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(d,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(d,r,c);break e}ct=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):li(e,a,r)}return}ct=!0}function Bn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Tt("error",e),Tt("load",e);var r=!1,c=!1,d;for(d in a)if(a.hasOwnProperty(d)){var _=a[d];if(_!=null)switch(d){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Wt(e,n,d,_,a,null)}}c&&Wt(e,n,"srcSet",a.srcSet,a,null),r&&Wt(e,n,"src",a.src,a,null);return;case"input":Tt("invalid",e);var w=d=_=c=null,z=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var le=a[r];if(le!=null)switch(r){case"name":c=le;break;case"type":_=le;break;case"checked":z=le;break;case"defaultChecked":Q=le;break;case"value":d=le;break;case"defaultValue":w=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(s(137,n));break;default:Wt(e,n,r,le,a,null)}}Np(e,d,w,z,Q,_,c,!1);return;case"select":Tt("invalid",e),r=_=d=null;for(c in a)if(a.hasOwnProperty(c)&&(w=a[c],w!=null))switch(c){case"value":d=w;break;case"defaultValue":_=w;break;case"multiple":r=w;default:Wt(e,n,c,w,a,null)}n=d,a=_,e.multiple=!!r,n!=null?mr(e,!!r,n,!1):a!=null&&mr(e,!!r,a,!0);return;case"textarea":Tt("invalid",e),d=c=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(w=a[_],w!=null))switch(_){case"value":r=w;break;case"defaultValue":c=w;break;case"children":d=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(s(91));break;default:Wt(e,n,_,w,a,null)}Cp(e,r,c,d);return;case"option":for(z in a)if(a.hasOwnProperty(z)&&(r=a[z],r!=null))switch(z){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Wt(e,n,z,r,a,null)}return;case"dialog":Tt("beforetoggle",e),Tt("toggle",e),Tt("cancel",e),Tt("close",e);break;case"iframe":case"object":Tt("load",e);break;case"video":case"audio":for(r=0;r<ol.length;r++)Tt(ol[r],e);break;case"image":Tt("error",e),Tt("load",e);break;case"details":Tt("toggle",e);break;case"embed":case"source":case"link":Tt("error",e),Tt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Wt(e,n,Q,r,a,null)}return;default:if(fd(n)){for(le in a)a.hasOwnProperty(le)&&(r=a[le],r!==void 0&&dh(e,n,le,r,a,void 0));return}}for(w in a)a.hasOwnProperty(w)&&(r=a[w],r!=null&&Wt(e,n,w,r,a,null))}var k1={};function j1(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,d=null,_=null,w=null,z=null,Q=null,le=null;for(se in a){var ve=a[se];if(a.hasOwnProperty(se)&&ve!=null)switch(se){case"checked":break;case"value":break;case"defaultValue":z=ve;default:r.hasOwnProperty(se)||Wt(e,n,se,null,r,ve)}}for(var q in r){var se=r[q];if(ve=a[q],r.hasOwnProperty(q)&&(se!=null||ve!=null))switch(q){case"type":se!==ve&&(ct=!0),d=se;break;case"name":se!==ve&&(ct=!0),c=se;break;case"checked":se!==ve&&(ct=!0),Q=se;break;case"defaultChecked":se!==ve&&(ct=!0),le=se;break;case"value":se!==ve&&(ct=!0),_=se;break;case"defaultValue":se!==ve&&(ct=!0),w=se;break;case"children":case"dangerouslySetInnerHTML":if(se!=null)throw Error(s(137,n));break;default:se!==ve&&Wt(e,n,q,se,r,ve)}}ud(e,_,w,z,Q,le,d,c);return;case"select":se=_=w=q=null;for(d in a)if(z=a[d],a.hasOwnProperty(d)&&z!=null)switch(d){case"value":break;case"multiple":se=z;default:r.hasOwnProperty(d)||Wt(e,n,d,null,r,z)}for(c in r)if(d=r[c],z=a[c],r.hasOwnProperty(c)&&(d!=null||z!=null))switch(c){case"value":d!==z&&(ct=!0),q=d;break;case"defaultValue":d!==z&&(ct=!0),w=d;break;case"multiple":d!==z&&(ct=!0),_=d;default:d!==z&&Wt(e,n,c,d,r,z)}n=w,a=_,r=se,q!=null?mr(e,!!a,q,!1):!!r!=!!a&&(n!=null?mr(e,!!a,n,!0):mr(e,!!a,a?[]:"",!1));return;case"textarea":se=q=null;for(w in a)if(c=a[w],a.hasOwnProperty(w)&&c!=null&&!r.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:Wt(e,n,w,null,r,c)}for(_ in r)if(c=r[_],d=a[_],r.hasOwnProperty(_)&&(c!=null||d!=null))switch(_){case"value":c!==d&&(ct=!0),q=c;break;case"defaultValue":c!==d&&(ct=!0),se=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==d&&Wt(e,n,_,c,r,d)}Rp(e,q,se);return;case"option":for(var ze in a)if(q=a[ze],a.hasOwnProperty(ze)&&q!=null&&!r.hasOwnProperty(ze))switch(ze){case"selected":e.selected=!1;break;default:Wt(e,n,ze,null,r,q)}for(z in r)if(q=r[z],se=a[z],r.hasOwnProperty(z)&&q!==se&&(q!=null||se!=null))switch(z){case"selected":q!==se&&(ct=!0),e.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:Wt(e,n,z,q,r,se)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ze in a)q=a[Ze],a.hasOwnProperty(Ze)&&q!=null&&!r.hasOwnProperty(Ze)&&Wt(e,n,Ze,null,r,q);for(Q in r)if(q=r[Q],se=a[Q],r.hasOwnProperty(Q)&&q!==se&&(q!=null||se!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(s(137,n));break;default:Wt(e,n,Q,q,r,se)}return;default:if(fd(n)){for(var vt in a)q=a[vt],a.hasOwnProperty(vt)&&q!==void 0&&!r.hasOwnProperty(vt)&&dh(e,n,vt,void 0,r,q);for(le in r)q=r[le],se=a[le],!r.hasOwnProperty(le)||q===se||q===void 0&&se===void 0||dh(e,n,le,q,r,se);return}}for(var K in a)q=a[K],a.hasOwnProperty(K)&&q!=null&&!r.hasOwnProperty(K)&&Wt(e,n,K,null,r,q);for(ve in r)q=r[ve],se=a[ve],!r.hasOwnProperty(ve)||q===se||q==null&&se==null||Wt(e,n,ve,q,r,se)}function Fx(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function X1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],d=c.transferSize,_=c.initiatorType,w=c.duration;if(d&&w&&Fx(_)){for(_=0,w=c.responseEnd,r+=1;r<a.length;r++){var z=a[r],Q=z.startTime;if(Q>w)break;var le=z.transferSize,ve=z.initiatorType;le&&Fx(ve)&&(z=z.responseEnd,_+=le*(z<w?1:(w-Q)/(z-Q)))}if(--r,n+=8*(d+_)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var fh=null,hh=null;function cl(e){return e.nodeType===9?e:e.ownerDocument}function Bx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Hx(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Gx(e,n,a,r){return a=cl(a).createElement(e),a[En]=r,a[On]=n,Bn(a,e,n),Fe(a),a}function mh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ph=null;function W1(){var e=window.event;return e&&e.type==="popstate"?e===ph?!1:(ph=e,!0):(ph=null,!1)}var gh=typeof setTimeout=="function"?setTimeout:void 0,q1=typeof clearTimeout=="function"?clearTimeout:void 0,Vx=typeof Promise=="function"?Promise:void 0,kx=typeof requestAnimationFrame=="function"?requestAnimationFrame:gh,Y1=typeof queueMicrotask=="function"?queueMicrotask:typeof Vx<"u"?function(e){return Vx.resolve(null).then(e).catch(Z1)}:gh;function Z1(e){setTimeout(function(){throw e})}function hs(e){return e==="head"}function jx(e,n){var a=n,r=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(c),Jr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Eh(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Eh(a);for(var d=a.firstChild;d;){var _=d.nextSibling,w=d.nodeName;d[Ne]||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&d.rel.toLowerCase()==="stylesheet"||a.removeChild(d),d=_}}else a==="body"&&Eh(e.ownerDocument.body);a=c}while(a);Jr(n)}function Xx(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function Wx(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var d=n[c];0<d.width&&0<d.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function qx(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function K1(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function xh(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return K1(n,a,e)}function Q1(e){return e.documentElement.clientHeight}function J1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function $1(e,n,a,r,c,d,_,w,z){var Q=n.nodeType===9?n:n.ownerDocument;try{var le=Q.startViewTransition({update:function(){var q=Q.defaultView,se=q.navigation&&q.navigation.transition,ze=Q.fonts.status;r();var Ze=[];if(ze==="loaded"&&(Q1(Q),Q.fonts.status==="loading"&&Ze.push(Q.fonts.ready)),ze=Ze.length,e!==null)for(var vt=e.suspenseyImages,K=0,V=0;V<vt.length;V++){var ee=vt[V];if(!ee.complete){var ge=ee.getBoundingClientRect();if(0<ge.bottom&&0<ge.right&&ge.top<q.innerHeight&&ge.left<q.innerWidth){if(K+=mv(ee),K>Kc){Ze.length=ze;break}ee=new Promise(J1.bind(ee)),Ze.push(ee)}}}if(0<Ze.length)return q=Promise.race([Promise.all(Ze),new Promise(function(We){return setTimeout(We,500)})]).then(c,c),(se?Promise.allSettled([se.finished,q]):q).then(d,d);if(c(),se)return se.finished.then(d,d);d()},types:a});Q.__reactViewTransition=le;var ve=[];return le.ready.then(function(){for(var q=Q.documentElement.getAnimations({subtree:!0}),se=0;se<q.length;se++){var ze=q[se],Ze=ze.effect,vt=Ze.pseudoElement;if(vt!=null&&vt.startsWith("::view-transition")){ve.push(ze),ze=Ze.getKeyframes();for(var K=vt=void 0,V=!0,ee=0;ee<ze.length;ee++){var ge=ze[ee],We=ge.width;if(vt===void 0)vt=We;else if(vt!==We){V=!1;break}if(We=ge.height,K===void 0)K=We;else if(K!==We){V=!1;break}delete ge.width,delete ge.height,ge.transform==="none"&&delete ge.transform}V&&vt!==void 0&&K!==void 0&&(Ze.setKeyframes(ze),V=getComputedStyle(Ze.target,Ze.pseudoElement),V.width!==vt||V.height!==K)&&(V=ze[0],V.width=vt,V.height=K,V=ze[ze.length-1],V.width=vt,V.height=K,Ze.setKeyframes(ze))}}_()},function(q){Q.__reactViewTransition===le&&(Q.__reactViewTransition=null);try{if(typeof q=="object"&&q!==null)switch(q.name){case"InvalidStateError":(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null)}q!==null&&z(q)}finally{r(),c(),_()}}),le.finished.finally(function(){for(var q=0;q<ve.length;q++)ve[q].cancel();Q.__reactViewTransition===le&&(Q.__reactViewTransition=null),w()}),le}catch{return r(),c(),_(),null}}function Ks(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Ks.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:M({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Ks.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var d=a[c].effect;d!==null&&d.target===e&&d.pseudoElement===n&&r.push(a[c])}return r},Ks.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Yx(e){return{name:e,group:new Ks("group",e),imagePair:new Ks("image-pair",e),old:new Ks("old",e),new:new Ks("new",e)}}function gi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(e,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var d=this._eventListeners;if(Kx(d,e,n,a)===-1){var _=this,w=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(w=function(z){_.removeEventListener(e,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(c=_.removeEventListener.bind(_,e,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Wr(a),d.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:w,cleanup:c}),x(this._fragmentFiber.child,!1,eb,e,w,r)}this._eventListeners=d}};function eb(e,n,a,r){return b(e).addEventListener(n,a,r),!1}gi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=Kx(r,e,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var d=c.cleanup;c=Wr(c.optionsOrUseCapture),x(this._fragmentFiber.child,!1,tb,e,a,c),r.splice(n,1),d!==null&&d()}};function tb(e,n,a,r){return b(e).removeEventListener(n,a,r),!1}function Wr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Zx(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Kx(e,n,a,r){if(e.length===0)return-1;r=Zx(r);for(var c=0;c<e.length;c++){var d=e[c];if(d.type===n&&d.listener===a&&Zx(d.optionsOrUseCapture)===r)return c}return-1}gi.prototype.dispatchEvent=function(e){var n=S(this._fragmentFiber);if(n===null)return!0;n=b(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var d=a[c];r.addEventListener(d.type,d.attachedListener,Wr(d.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(c=0;c<a.length;c++)d=a[c],r.removeEventListener(d.type,d.attachedListener,Wr(d.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},gi.prototype.focus=function(e){x(this._fragmentFiber.child,!0,Qx,e,void 0,void 0)};function Qx(e,n){return e.tag===6?!1:(e=b(e),hb(e,n))}gi.prototype.focusLast=function(e){var n=[];x(this._fragmentFiber.child,!0,vh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Qx(n[a],e);a--);};function vh(e,n){return n.push(e),!1}gi.prototype.blur=function(){var e=S(this._fragmentFiber);e!==null&&(e=b(e),e=cl(e).activeElement,e!==null&&x(this._fragmentFiber.child,!1,nb,e,void 0,void 0))};function nb(e,n){return e.tag===6?!1:(e=b(e),e===n||e.contains(n)?(n.blur(),!0):!1)}gi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),x(this._fragmentFiber.child,!1,ib,e,void 0,void 0)};function ib(e,n){return e.tag===6||(e=b(e),n.observe(e)),!1}gi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),x(this._fragmentFiber.child,!1,ab,e,void 0,void 0);for(var a=n=0;a<Hi.length;a++){var r=Hi[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Hi[n++]=r}Hi.length=n}};function ab(e,n){return e.tag===6||(e=b(e),n.unobserve(e)),!1}var Hi=[],_h=!1;function sb(e,n,a){Hi.push({fragmentInstance:e,observer:n,instance:a}),_h||(_h=!0,mb(function(){_h=!1;var r=Hi;Hi=[];for(var c=0;c<r.length;c++){var d=r[c];d.observer.unobserve(d.instance)}}))}gi.prototype.getClientRects=function(){var e=[];return x(this._fragmentFiber.child,!1,rb,e,void 0,void 0),e};function rb(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=b(e),n.push.apply(n,e.getClientRects());return!1}gi.prototype.getRootNode=function(e){var n=S(this._fragmentFiber);return n===null?this:b(n).getRootNode(e)},gi.prototype.compareDocumentPosition=function(e){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];x(this._fragmentFiber.child,!1,vh,a,void 0,void 0);var r=b(n);if(a.length===0){if(a=r,T(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=b(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=b(a[0]),c=b(a[a.length-1]);var d=T(this._fragmentFiber)?n.parentElement:r;if(d==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=d.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,d=d.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(e),w=c.compareDocumentPosition(e),z=_&Node.DOCUMENT_POSITION_CONTAINED_BY||w&Node.DOCUMENT_POSITION_CONTAINED_BY;return w=r&&d&&_&Node.DOCUMENT_POSITION_FOLLOWING&&w&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||d&&c===e||z||w?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!d&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||ob(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function ob(e,n,a,r,c){var d=Ie(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!d)e:{for(;d!==null;){if(d.tag===7&&(d===n||d.alternate===n)){a=!0;break e}d=d.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(d===null)return d=c.ownerDocument,c===d||c===d.documentElement||c===d.body;e:{for(d=n,n=S(n);d!==null;){if(!(d.tag!==5&&d.tag!==3&&d.tag!==27||d!==n&&d.alternate!==n)){d=!0;break e}d=d.return}d=!1}return d}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!d)&&!(n=d===a)&&(n=L(a,d,F),n===null?n=!1:(x(n,!0,I,d,a),d=y,y=null,n=d!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!d)&&!(n=d===r)&&(n=L(r,d,F),n===null?n=!1:(x(n,!0,P,d,r),d=y,A=y=null,n=d!==null)),n):!1}function Jx(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];x(this._fragmentFiber.child,!1,vh,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Jx(e,a);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=b(c),Jx(c,a)):b(c).scrollIntoView(e),r+=a?-1:1}};function lb(e,n){return e=b(e),$x(e,n),!1}function $x(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function ev(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.addEventListener(c.type,c.attachedListener,Wr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(d){for(var _=0,w=0;w<Hi.length;w++){var z=Hi[w];(z.fragmentInstance!==n||z.observer!==d||z.instance!==e)&&(Hi[_++]=z)}Hi.length=_,d.observe(e)}),$x(e,n))}function cb(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.removeEventListener(c.type,c.attachedListener,Wr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(d){typeof d.rootMargin=="string"?sb(n,d,e):d.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function yh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":yh(a),De(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function ub(e,n,a,r){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Ne])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(d=e.getAttribute("rel"),d==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(d!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(d=e.getAttribute("src"),(d!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&d&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var d=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===d)return e}else return e;if(e=wi(e.nextSibling),e===null)break}return null}function db(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=wi(e.nextSibling),e===null))return null;return e}function tv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=wi(e.nextSibling),e===null))return null;return e}function Sh(e){return e.data==="$?"||e.data==="$~"}function bh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function fb(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function wi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Mh=null;function nv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return wi(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function iv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function hb(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function mb(e){kx(function(){kx(function(n){return e(n)})})}function av(e,n,a){switch(n=cl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function sv(e,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Wt(e,n,r,null,k1,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ki&&(e.onclick=null),De(e)}function Eh(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);De(e)}var Ni=new Map,rv=new Set;function ul(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ca=Ge.d;Ge.d={f:pb,r:gb,D:xb,C:vb,L:_b,m:yb,X:bb,S:Sb,M:Mb};function pb(){var e=Ca.f(),n=Gc();return e||n}function gb(e){var n=Je(e);n!==null&&n.tag===5&&n.type==="form"?l0(n):Ca.r(e)}var qr=typeof document>"u"?null:document;function ov(e,n,a){var r=qr;if(r&&typeof n=="string"&&n){var c=yi(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),rv.has(c)||(rv.add(c),e={rel:e,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Bn(n,"link",e),Fe(n),r.head.appendChild(n)))}}function xb(e){Ca.D(e),ov("dns-prefetch",e,null)}function vb(e,n){Ca.C(e,n),ov("preconnect",e,n)}function _b(e,n,a){Ca.L(e,n,a);var r=qr;if(r&&e&&n){var c='link[rel="preload"][as="'+yi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+yi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+yi(a.imageSizes)+'"]')):c+='[href="'+yi(e)+'"]';var d=c;switch(n){case"style":d=Yr(e);break;case"script":d=Zr(e)}if(!(Ni.has(d)||(e=M({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Ni.set(d,e),r.querySelector(c)!==null||n==="style"&&r.querySelector(dl(d))||n==="script"&&r.querySelector(fl(d))))){var _=r.createElement("link");Bn(_,"link",e),n==="style"&&(_[Xe]=!0,_.onload=_.onerror=function(){_t(_)}),Fe(_),r.head.appendChild(_)}}}function yb(e,n){Ca.m(e,n);var a=qr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+yi(r)+'"][href="'+yi(e)+'"]',d=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Zr(e)}if(!Ni.has(d)&&(e=M({rel:"modulepreload",href:e},n),Ni.set(d,e),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(fl(d)))return}r=a.createElement("link"),Bn(r,"link",e),Fe(r),a.head.appendChild(r)}}}function Sb(e,n,a){Ca.S(e,n,a);var r=qr;if(r&&e){var c=mt(r).hoistableStyles,d=Yr(e);n=n||"default";var _=c.get(d);if(!_){var w={loading:0,preload:null};if(_=r.querySelector(dl(d)))w.loading=5;else{e=M({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Ni.get(d))&&Th(e,a);var z=_=r.createElement("link");Fe(z),Bn(z,"link",e),z._p=new Promise(function(Q,le){z.onload=Q,z.onerror=le}),z.addEventListener("load",function(){w.loading|=1}),z.addEventListener("error",function(){w.loading|=2}),w.loading|=4,Yc(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:w},c.set(d,_)}}}function bb(e,n){Ca.X(e,n);var a=qr;if(a&&e){var r=mt(a).hoistableScripts,c=Zr(e),d=r.get(c);d||(d=a.querySelector(fl(c)),d||(e=M({src:e,async:!0},n),(n=Ni.get(c))&&Ah(e,n),d=a.createElement("script"),Fe(d),Bn(d,"link",e),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},r.set(c,d))}}function Mb(e,n){Ca.M(e,n);var a=qr;if(a&&e){var r=mt(a).hoistableScripts,c=Zr(e),d=r.get(c);d||(d=a.querySelector(fl(c)),d||(e=M({src:e,async:!0,type:"module"},n),(n=Ni.get(c))&&Ah(e,n),d=a.createElement("script"),Fe(d),Bn(d,"link",e),a.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},r.set(c,d))}}function lv(e,n,a,r){var c=(c=mn.current)?ul(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Yr(a.href),n=mt(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Yr(a.href);var d=mt(c).hoistableStyles,_=d.get(e);if(_||(c=c.ownerDocument||c,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(e,_),(d=c.querySelector(dl(e)))?d._p||(_.instance=d,_.state.loading=5):(d=Ni.get(e),d||(d={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ni.set(e,d)),Eb(c,e,d,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Zr(a),n=mt(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Yr(e){return'href="'+yi(e)+'"'}function dl(e){return'link[rel="stylesheet"]['+e+"]"}function cv(e){return M({},e,{"data-precedence":e.precedence,precedence:null})}function Eb(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Xe]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[Xe]=!0,n.onload=n.onerror=_t.bind(null,n),Bn(n,"link",a),Fe(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Zr(e){return'[src="'+yi(e)+'"]'}function fl(e){return"script[async]"+e}function uv(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+yi(a.href)+'"]');if(r)return n.instance=r,Fe(r),r;var c=M({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Fe(r),Bn(r,"style",c),Yc(r,a.precedence,e),n.instance=r;case"stylesheet":c=Yr(a.href);var d=e.querySelector(dl(c));if(d)return n.state.loading|=4,n.instance=d,Fe(d),d;r=cv(a),(c=Ni.get(c))&&Th(r,c),d=(e.ownerDocument||e).createElement("link"),Fe(d);var _=d;return _._p=new Promise(function(w,z){_.onload=w,_.onerror=z}),Bn(d,"link",r),n.state.loading|=4,Yc(d,a.precedence,e),n.instance=d;case"script":return d=Zr(a.src),(c=e.querySelector(fl(d)))?(n.instance=c,Fe(c),c):(r=a,(c=Ni.get(d))&&(r=M({},a),Ah(r,c)),e=e.ownerDocument||e,c=e.createElement("script"),Fe(c),Bn(c,"link",r),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Yc(r,a.precedence,e));return n.instance}function Yc(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,d=c,_=0;_<r.length;_++){var w=r[_];if(w.dataset.precedence===n)d=w;else if(d!==c)break}d?d.parentNode.insertBefore(e,d.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Th(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Ah(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Zc=null;function dv(e,n,a){if(Zc===null){var r=new Map,c=Zc=new Map;c.set(a,r)}else c=Zc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var d=a[c];if(!(d[Ne]||d[En]||e==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var _=d.getAttribute(n)||"";_=e+_;var w=r.get(_);w?w.push(d):r.set(_,[d])}}return r}function wh(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function Tb(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function fv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function hv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function mv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function pv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=mv(n),e.suspenseyImages.push(n)),e=Nb.bind(e),n.decode().then(e,e))}function Ab(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Yr(r.href),d=n.querySelector(dl(c));if(d){n=d._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=hl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=d,Fe(d);return}d=n.ownerDocument||n,r=cv(r),(c=Ni.get(c))&&Th(r,c),d=d.createElement("link"),Fe(d);var _=d;_._p=new Promise(function(w,z){_.onload=w,_.onerror=z}),Bn(d,"link",r),a.instance=d}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=hl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Kc=0;function wb(e,n){return e.stylesheets&&e.count===0&&Jc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Jc(e,e.stylesheets),e.unsuspend){var d=e.unsuspend;e.unsuspend=null,d()}},6e4+n);0<e.imgBytes&&Kc===0&&(Kc=62500*X1());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Jc(e,e.stylesheets),e.unsuspend)){var d=e.unsuspend;e.unsuspend=null,d()}},(e.imgBytes>Kc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function gv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Jc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function hl(){this.count--,gv(this)}function Nb(){this.imgCount--,gv(this)}var Qc=null;function Jc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Qc=new Map,n.forEach(Rb,e),Qc=null,hl.call(e))}function Rb(e,n){if(!(n.state.loading&4)){var a=Qc.get(e);if(a)var r=a.get(null);else{a=new Map,Qc.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<c.length;d++){var _=c[d];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}c=n.instance,_=c.getAttribute("data-precedence"),d=a.get(_)||r,d===r&&a.set(null,c),a.set(_,c),this.count++,r=hl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),d?d.parentNode.insertBefore(c,d.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var Kr={$$typeof:oe,Provider:null,Consumer:null,_currentValue:Lt,_currentValue2:Lt,_threadCount:0};function Cb(e,n,a,r,c,d,_,w,z){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=dr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=dr(0),this.hiddenUpdates=dr(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=d,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function xv(e,n,a,r,c,d,_,w,z,Q,le,ve){return e=new Cb(e,n,a,_,z,Q,le,ve,w),n=1,d===!0&&(n|=24),d=ti(3,null,null,n),e.current=d,d.stateNode=e,n=Gd(),n.refCount++,e.pooledCache=n,n.refCount++,d.memoizedState={element:r,isDehydrated:a,cache:n},Xd(d),e}function vv(e){return e?(e=br,e):br}function _v(e,n,a,r,c,d){c=vv(c),r.context===null?r.context=c:r.pendingContext=c,r=ts(n),r.payload={element:a},d=d===void 0?null:d,d!==null&&(r.callback=d),a=ns(e,r,n),a!==null&&(si(a,e,n),jo(a,e,n))}function yv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Nh(e,n){yv(e,n),(e=e.alternate)&&yv(e,n)}function Sv(e){if(e.tag===13||e.tag===31){var n=Us(e,67108864);n!==null&&si(n,e,67108864),Nh(e,67108864)}}function bv(e){if(e.tag===13||e.tag===31){var n=pi();n=wo(n);var a=Us(e,n);a!==null&&si(a,e,n),Nh(e,n)}}var Qr=!0;function Db(e,n,a,r){var c=Se.T;Se.T=null;var d=Ge.p;try{Ge.p=2,Rh(e,n,a,r)}finally{Ge.p=d,Se.T=c}}function Lb(e,n,a,r){var c=Se.T;Se.T=null;var d=Ge.p;try{Ge.p=8,Rh(e,n,a,r)}finally{Ge.p=d,Se.T=c}}function Rh(e,n,a,r){if(Qr){var c=Ch(r);if(c===null)uh(e,n,r,$c,a),Ev(e,r);else if(Ob(c,e,n,a,r))r.stopPropagation();else if(Ev(e,r),n&4&&-1<Ub.indexOf(e)){for(;c!==null;){var d=Je(c);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var _=Ui(d.pendingLanes);if(_!==0){var w=d;for(w.pendingLanes|=2,w.entangledLanes|=2;_;){var z=1<<31-tt(_);w.entanglements[1]|=z,_&=~z}ra(d),(Ft&6)===0&&(Fc=he()+500,rl(0))}}break;case 31:case 13:w=Us(d,2),w!==null&&si(w,d,2),Gc(),Nh(d,2)}if(d=Ch(r),d===null&&uh(e,n,r,$c,a),d===c)break;c=d}c!==null&&r.stopPropagation()}else uh(e,n,r,null,a)}}function Ch(e){return e=md(e),Dh(e)}var $c=null;function Dh(e){if($c=null,e=Ie(e),e!==null){var n=u(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=g(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return $c=e,null}function Mv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(pe()){case Ce:return 2;case qe:return 8;case H:case me:return 32;case Te:return 268435456;default:return 32}default:return 32}}var Lh=!1,ms=null,ps=null,gs=null,ml=new Map,pl=new Map,xs=[],Ub="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ev(e,n){switch(e){case"focusin":case"focusout":ms=null;break;case"dragenter":case"dragleave":ps=null;break;case"mouseover":case"mouseout":gs=null;break;case"pointerover":case"pointerout":ml.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":pl.delete(n.pointerId)}}function gl(e,n,a,r,c,d){return e===null||e.nativeEvent!==d?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:d,targetContainers:[c]},n!==null&&(n=Je(n),n!==null&&Sv(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function Ob(e,n,a,r,c){switch(n){case"focusin":return ms=gl(ms,e,n,a,r,c),!0;case"dragenter":return ps=gl(ps,e,n,a,r,c),!0;case"mouseover":return gs=gl(gs,e,n,a,r,c),!0;case"pointerover":var d=c.pointerId;return ml.set(d,gl(ml.get(d)||null,e,n,a,r,c)),!0;case"gotpointercapture":return d=c.pointerId,pl.set(d,gl(pl.get(d)||null,e,n,a,r,c)),!0}return!1}function Tv(e){var n=Ie(e.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,Bl(e.priority,function(){bv(a)});return}}else if(n===31){if(n=g(a),n!==null){e.blockedOn=n,Bl(e.priority,function(){bv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function eu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Ch(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);hd=r,a.target.dispatchEvent(r),hd=null}else return n=Je(a),n!==null&&Sv(n),e.blockedOn=a,!1;n.shift()}return!0}function Av(e,n,a){eu(e)&&a.delete(n)}function Pb(){Lh=!1,ms!==null&&eu(ms)&&(ms=null),ps!==null&&eu(ps)&&(ps=null),gs!==null&&eu(gs)&&(gs=null),ml.forEach(Av),pl.forEach(Av)}function tu(e,n){e.blockedOn===n&&(e.blockedOn=null,Lh||(Lh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Pb)))}var nu=null;function wv(e){nu!==e&&(nu=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){nu===e&&(nu=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],c=e[n+2];if(typeof r!="function"){if(Dh(r||a)===null)continue;break}var d=Je(a);d!==null&&(e.splice(n,3),n-=3,hf(d,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Jr(e){function n(z){return tu(z,e)}ms!==null&&tu(ms,e),ps!==null&&tu(ps,e),gs!==null&&tu(gs,e),ml.forEach(n),pl.forEach(n);for(var a=0;a<xs.length;a++){var r=xs[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xs.length&&(a=xs[0],a.blockedOn===null);)Tv(a),a.blockedOn===null&&xs.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],d=a[r+1],_=c[On]||null;if(typeof d=="function")_||wv(a);else if(_){var w=null;if(d&&d.hasAttribute("formAction")){if(c=d,_=d[On]||null)w=_.formAction;else if(Dh(c)!==null)continue}else w=_.action;typeof w=="function"?a[r+1]=w:(a.splice(r,3),r-=3),wv(a)}}}function Nv(){function e(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(_){return c=_})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Uh(e){this._internalRoot=e}iu.prototype.render=Uh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=pi();_v(a,r,e,n,null,null)},iu.prototype.unmount=Uh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;_v(e.current,2,null,e,null,null),Gc(),n[R]=null}};function iu(e){this._internalRoot=e}iu.prototype.unstable_scheduleHydration=function(e){if(e){var n=No();e={blockedOn:null,target:e,priority:n};for(var a=0;a<xs.length&&n!==0&&n<xs[a].priority;a++);xs.splice(a,0,e),a===0&&Tv(e)}};var Rv=t.version;if(Rv!=="19.3.1")throw Error(s(527,Rv,"19.3.1"));Ge.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var Ib={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Se,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var au=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!au.isDisabled&&au.supportsFiber)try{Oe=au.inject(Ib),Ke=au}catch{}}return vl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",c=v0,d=_0,_=y0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(d=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=xv(e,1,!1,null,null,a,r,null,c,d,_,Nv),e[R]=n.current,ch(e),new Uh(n)},vl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,c="",d=v0,_=_0,w=y0,z=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(d=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(w=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=xv(e,1,!0,n,a??null,r,c,z,d,_,w,Nv),n.context=vv(null),a=n.current,r=pi(),r=wo(r),c=ts(r),c.callback=null,ns(a,c,r),a=r,n.current.lanes=a,Xa(n,a),ra(n),e[R]=n.current,ch(e),new iu(n)},vl.version="19.3.1",vl}var Bv;function Yb(){if(Bv)return Ih.exports;Bv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Ih.exports=qb(),Ih.exports}var Zb=Yb(),Hv="1.3.32";function ay(o,t,i){return Math.max(o,Math.min(t,i))}function Kb(o,t,i){return(1-i)*o+i*t}function Qb(o,t,i,s){return Kb(o,t,1-Math.exp(-i*s))}function Gv(o,t){return(o%t+t)%t}const Jb=.05;var $b=class{constructor(){je(this,"isRunning",!1);je(this,"value",0);je(this,"from",0);je(this,"to",0);je(this,"currentTime",0);je(this,"lerp");je(this,"duration");je(this,"easing");je(this,"onUpdate")}advance(o){var i;if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=o;const s=ay(0,this.currentTime/this.duration,1);t=s>=1;const l=t?1:this.easing(s);this.value=this.from+(this.to-this.from)*l}else this.lerp?(this.value=Qb(this.value,this.to,this.lerp*60,o),Math.abs(this.to-this.value)<Jb&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),(i=this.onUpdate)==null||i.call(this,this.value,t)}stop(){this.isRunning=!1}fromTo(o,t,{lerp:i,duration:s,easing:l,onStart:u,onUpdate:h}){this.from=this.value=o,this.to=t,this.lerp=i,this.duration=s,this.easing=l,this.currentTime=0,this.isRunning=!0,u==null||u(),this.onUpdate=h}};function eM(o,t){let i;return function(...s){clearTimeout(i),i=setTimeout(()=>{i=void 0,o.apply(this,s)},t)}}var tM=class{constructor(o,t,{autoResize:i=!0,debounce:s=250}={}){je(this,"wrapper");je(this,"content");je(this,"width",0);je(this,"height",0);je(this,"scrollHeight",0);je(this,"scrollWidth",0);je(this,"debouncedResize");je(this,"wrapperResizeObserver");je(this,"contentResizeObserver");je(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});je(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});je(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=o,this.content=t,i&&(this.debouncedResize=eM(this.resize,s),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var o,t;(o=this.wrapperResizeObserver)==null||o.disconnect(),(t=this.contentResizeObserver)==null||t.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},sy=class{constructor(){je(this,"events",{})}emit(o,...t){var s;const i=this.events[o]||[];for(let l=0,u=i.length;l<u;l++)(s=i[l])==null||s.call(i,...t)}on(o,t){return this.events[o]?this.events[o].push(t):this.events[o]=[t],()=>{var i;this.events[o]=(i=this.events[o])==null?void 0:i.filter(s=>t!==s)}}off(o,t){var i;this.events[o]=(i=this.events[o])==null?void 0:i.filter(s=>t!==s)}destroy(){this.events={}}};const Vv=40,nM=.875,iM=new Set(["button","checkbox","image","reset","submit"]);function aM(o,t){return o instanceof HTMLElement?o.matches("button, summary")||o instanceof HTMLInputElement&&iM.has(o.type)?t===" ":o.isContentEditable||o.matches("input, textarea, select, video, audio, embed, object")||o.localName.includes("-")&&!o.shadowRoot:!1}function sM({key:o,shiftKey:t},i,s,l){if(t&&o!==" ")return;const u=i*nM;if(o==="ArrowUp")return{deltaX:0,deltaY:-40};if(o==="ArrowDown")return{deltaX:0,deltaY:Vv};if(o==="ArrowLeft")return{deltaX:-40,deltaY:0};if(o==="ArrowRight")return{deltaX:Vv,deltaY:0};if(o==="PageUp")return{deltaX:0,deltaY:-u};if(o==="PageDown")return{deltaX:0,deltaY:u};if(o===" ")return{deltaX:0,deltaY:t?-u:u};if(o==="Home")return{deltaX:0,deltaY:-s};if(o==="End")return{deltaX:0,deltaY:l-s}}const rM=100/6,_s={passive:!1};function kv(o,t){return o===1?rM:o===2?t:1}var oM=class{constructor(o,t={wheelMultiplier:1,touchMultiplier:1}){je(this,"element");je(this,"options");je(this,"touchStart",{x:0,y:0});je(this,"lastDelta",{x:0,y:0});je(this,"window",{width:0,height:0});je(this,"emitter",new sy);je(this,"onTouchStart",o=>{const{clientX:t,clientY:i}=o.targetTouches?o.targetTouches[0]:o;this.touchStart.x=t,this.touchStart.y=i,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:o})});je(this,"onTouchMove",o=>{const{clientX:t,clientY:i}=o.targetTouches?o.targetTouches[0]:o,s=-(t-this.touchStart.x)*this.options.touchMultiplier,l=-(i-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=i,this.lastDelta={x:s,y:l},this.emitter.emit("scroll",{deltaX:s,deltaY:l,event:o})});je(this,"onTouchEnd",o=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:o})});je(this,"onWheel",o=>{const{deltaMode:t}=o;let{deltaX:i,deltaY:s}=o;const l=kv(t,this.window.width),u=kv(t,this.window.height);i*=l,s*=u,i*=this.options.wheelMultiplier,s*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:o})});je(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=o,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,_s),this.element.addEventListener("touchstart",this.onTouchStart,_s),this.element.addEventListener("touchmove",this.onTouchMove,_s),this.element.addEventListener("touchend",this.onTouchEnd,_s)}on(o,t){return this.emitter.on(o,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,_s),this.element.removeEventListener("touchstart",this.onTouchStart,_s),this.element.removeEventListener("touchmove",this.onTouchMove,_s),this.element.removeEventListener("touchend",this.onTouchEnd,_s)}};const jv=o=>Math.min(1,1.001-2**(-10*o)),_l=new WeakMap;var lM=class ry{constructor({wrapper:t=window,content:i=document.documentElement,eventsTarget:s=t,smoothWheel:l=!0,syncTouch:u=!1,syncTouchLerp:h=.075,touchInertiaExponent:g=1.7,duration:p,easing:m,lerp:v=.1,infinite:x=!1,orientation:S="vertical",gestureOrientation:T=S==="horizontal"?"both":"vertical",touchMultiplier:E=1,wheelMultiplier:C=1,autoResize:b=!0,prevent:y,virtualScroll:A,overscroll:I=!0,autoRaf:P=!1,anchors:F=!1,autoToggle:L=!1,allowNestedScroll:M=!1,__experimental__naiveDimensions:D=!1,naiveDimensions:j=D,stopInertiaOnNavigate:G=!1,respectReducedMotion:Y=!0,smoothKeyboard:ae=!1}={}){je(this,"_isScrolling",!1);je(this,"_isStopped",!1);je(this,"_isLocked",!1);je(this,"_isManuallyLocked",!1);je(this,"_preventNextNativeScrollEvent",!1);je(this,"_resetVelocityTimeout",null);je(this,"_rafId",null);je(this,"_isDraggingSelection",!1);je(this,"_pressedNode",null);je(this,"nestedInstances",new Set);je(this,"_nestedSweepFrame",0);je(this,"_adopter",null);je(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));je(this,"isTouching");je(this,"isIos");je(this,"time",0);je(this,"userData",{});je(this,"lastVelocity",0);je(this,"velocity",0);je(this,"direction",0);je(this,"options");je(this,"targetScroll");je(this,"animatedScroll");je(this,"animate",new $b);je(this,"emitter",new sy);je(this,"dimensions");je(this,"virtualScroll");je(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});je(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});je(this,"onTransitionEnd",t=>{var i;(i=t.propertyName)!=null&&i.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});je(this,"onClick",t=>{const i=t.composedPath().flatMap(l=>{if(!(l instanceof HTMLAnchorElement&&l.href))return[];try{return[new URL(l.href)]}catch{return[]}}),s=new URL(window.location.href);if(this.options.anchors){const l=i.find(u=>s.host===u.host&&s.pathname===u.pathname&&u.hash);if(l){const u=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:h}=l,g=document.getElementById(h.slice(1))?h:h.replace(/(?:%[\da-f]{2})+/gi,p=>{try{return decodeURIComponent(p)}catch{return p}});this.scrollTo(g,u);return}}if(this.options.stopInertiaOnNavigate&&i.some(l=>s.host===l.host&&s.pathname!==l.pathname)){this.internalReset();return}});je(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});je(this,"onPress",t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))});je(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});je(this,"onKeyDown",t=>{var u;if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let i=t.composedPath();if(aM(i[0],t.key))return;const s=(u=this._pressedNode)==null?void 0:u.deref();if(i[0]===document.body&&(s!=null&&s.isConnected)){i=[];for(let h=s;h;h=h.parentNode??h.host??null)i.push(h)}if(!i.includes(this.rootElement)||this.prefersReducedMotion)return;const l=sM(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Gv(this.targetScroll,this.limit):this.targetScroll,this.limit);l&&this.onVirtualScroll({...l,event:t},i)});je(this,"onVirtualScroll",(t,i=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;const{deltaX:s,deltaY:l,event:u}=t;if(this.emitter.emit("virtual-scroll",{deltaX:s,deltaY:l,event:u}),u.ctrlKey||u.lenisStopPropagation)return;const h=u.type.includes("touch"),g=u.type.includes("wheel"),p=u.type==="keydown";if(h&&this.isIos&&(u.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(u)),this._isDraggingSelection)){u.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=u.type==="touchstart"||u.type==="touchmove";const m=s===0&&l===0;if(this.options.syncTouch&&h&&u.type==="touchstart"&&m&&!this.isStopped&&!this.isLocked){this.internalReset();return}const v=this.options.gestureOrientation==="vertical"&&l===0||this.options.gestureOrientation==="horizontal"&&s===0,x=this.options.allowNestedScroll==="smooth";if(m||v&&!x)return;const S=Math.abs(s)>=Math.abs(l)?"horizontal":"vertical";if(this._adopter&&S!==(this.isHorizontal?"horizontal":"vertical"))return;const T=i.slice(0,i.indexOf(this.rootElement)),E=this.options.prevent,C=L=>{var M,D,j,G,Y,ae;return typeof E=="function"&&(E==null?void 0:E(L))||((M=L.hasAttribute)==null?void 0:M.call(L,"data-lenis-prevent"))||S==="vertical"&&((D=L.hasAttribute)==null?void 0:D.call(L,"data-lenis-prevent-vertical"))||S==="horizontal"&&((j=L.hasAttribute)==null?void 0:j.call(L,"data-lenis-prevent-horizontal"))||h&&((G=L.hasAttribute)==null?void 0:G.call(L,"data-lenis-prevent-touch"))||g&&((Y=L.hasAttribute)==null?void 0:Y.call(L,"data-lenis-prevent-wheel"))||p&&((ae=L.hasAttribute)==null?void 0:ae.call(L,"data-lenis-prevent-keyboard"))},b=T.find(L=>L instanceof HTMLElement&&(C(L)||(this.options.allowNestedScroll||p)&&this.hasNestedScroll(L,{deltaX:s,deltaY:l})));if(b){x&&(g&&this.options.smoothWheel||h&&this.options.syncTouch)&&!T.slice(T.indexOf(b)).some(L=>L instanceof HTMLElement&&C(L))&&this.isNestedAdoptable(b)&&this.adoptNestedScroller(b,t);return}if(v)return;const y=this.options.syncTouch&&h||this.options.smoothWheel&&g||p,A=!y&&u.type==="touchmove"&&!u.cancelable;if(this.isStopped||this.isLocked&&!A){u.cancelable&&u.preventDefault();return}if(!y){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),u.lenisStopPropagation=!0;return}let I=l;this.options.gestureOrientation==="both"?I=Math.abs(l)>Math.abs(s)?l:s:this.options.gestureOrientation==="horizontal"&&(I=s),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?I:l)>0||this.animatedScroll===this.limit&&(this._adopter?I:l)<0))&&(u.lenisStopPropagation=!0),u.cancelable&&u.preventDefault();const P=h&&this.options.syncTouch,F=h&&u.type==="touchend";F&&(I=Math.sign(I)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+I,{programmatic:!1,...P?{lerp:F?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});je(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});je(this,"raf",t=>{const i=this.time||t;if(this.time=t,this.animate.advance((t-i)*.001),this.nestedInstances.size>0){for(const s of this.nestedInstances)s.time=i,s.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Hv,window.lenis||(window.lenis={}),window.lenis.version=Hv,S==="horizontal"&&(window.lenis.horizontal=!0),u===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof p=="number"&&typeof m!="function"?m=jv:typeof m=="function"&&typeof p!="number"&&(p=1),this.options={wrapper:t,content:i,eventsTarget:s,smoothWheel:l,syncTouch:u,syncTouchLerp:h,touchInertiaExponent:g,duration:p,easing:m,lerp:v,infinite:x,gestureOrientation:T,orientation:S,touchMultiplier:E,wheelMultiplier:C,autoResize:b,prevent:y,virtualScroll:A,overscroll:I,autoRaf:P,anchors:F,autoToggle:L,allowNestedScroll:M,naiveDimensions:j,stopInertiaOnNavigate:G,respectReducedMotion:Y,smoothKeyboard:ae},this.dimensions=new tM(t,i,{autoResize:b}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new oM(s,{touchMultiplier:E,wheelMultiplier:C}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),_l.set(this.rootElement,this)}static get(t){return _l.get(t)}destroy(){for(const t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),_l.get(this.rootElement)===this&&_l.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,i){return this.emitter.on(t,i)}off(t,i){return this.emitter.off(t,i)}get overflow(){const t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){const i=window.getSelection();if(!i||i.isCollapsed||i.rangeCount===0)return!1;const s=t.targetTouches[0]??t.changedTouches[0];if(!s)return!1;const l=i.getRangeAt(0).getClientRects();if(l.length===0)return!1;const u=l[0],h=l[l.length-1],g=40,p=Math.hypot(s.clientX-u.left,s.clientY-u.top)<=g,m=Math.hypot(s.clientX-h.right,s.clientY-h.bottom)<=g;return p||m}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:i=0,immediate:s=!1,lock:l=!1,programmatic:u=!0,lerp:h=u?this.options.lerp:void 0,duration:g=u?this.options.duration:void 0,easing:p=u?this.options.easing:void 0,onStart:m,onComplete:v,force:x=!1,userData:S}={}){if(this.prefersReducedMotion&&(u?s=!0:(h=1,g=void 0,p=void 0)),(this.isStopped||this._isLocked)&&!x)return;let T=t,E=i;if(typeof T=="string"&&["top","left","start","#"].includes(T))T=0;else if(typeof T=="string"&&["bottom","right","end"].includes(T))T=this.limit;else{let C=null;if(typeof T=="string"?(C=T.startsWith("#")?document.getElementById(T.slice(1)):document.querySelector(T),C||(T==="#top"?T=0:console.warn("Lenis: Target not found",T))):T instanceof Element&&(C=T),C){if(this.options.wrapper!==window){const F=this.rootElement.getBoundingClientRect();E-=this.isHorizontal?F.left:F.top}const b=C.getBoundingClientRect(),y=getComputedStyle(C),A=this.isHorizontal?Number.parseFloat(y.scrollMarginLeft):Number.parseFloat(y.scrollMarginTop),I=getComputedStyle(this.rootElement),P=this.isHorizontal?Number.parseFloat(I.scrollPaddingLeft):Number.parseFloat(I.scrollPaddingTop);T=(this.isHorizontal?b.left:b.top)+this.animatedScroll-(Number.isNaN(A)?0:A)-(Number.isNaN(P)?0:P)}}if(typeof T=="number"){if(T+=E,this.options.infinite){if(u){this.targetScroll=this.animatedScroll=this.scroll;const C=T-this.animatedScroll;C>this.limit/2?T-=this.limit:C<-this.limit/2&&(T+=this.limit)}}else T=ay(0,T,this.limit);if(T===this.targetScroll){m==null||m(this),v==null||v(this);return}if(this.userData=S??{},s){this.animatedScroll=this.targetScroll=T,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),v==null||v(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}u||(this.targetScroll=T),typeof g=="number"&&typeof p!="function"?p=jv:typeof p=="function"&&typeof g!="number"&&(g=1),this.animate.fromTo(this.animatedScroll,T,{duration:g,easing:p,lerp:h,onStart:()=>{l&&(this.isLocked=!0),this.isScrolling="smooth",m==null||m(this)},onUpdate:(C,b)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=C-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=C,this.setScroll(this.scroll),u&&(this.targetScroll=C),b||this.emit(),b&&(this.internalReset(),this.emit(),v==null||v(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(_l.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,i){var m;const s=getComputedStyle(t),l=["auto","overlay","scroll"].includes(s.overflowX)&&t.scrollWidth>t.clientWidth,u=["auto","overlay","scroll"].includes(s.overflowY)&&t.scrollHeight>t.clientHeight,h=l&&!u?"horizontal":"vertical",g=(m=window.lenis)==null?void 0:m.horizontal,p=new ry({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:h,gestureOrientation:h,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});p._adopter=this,window.lenis&&(window.lenis.horizontal=g),this.nestedInstances.add(p),i.event.type.includes("touch")&&(p.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,p.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,p.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,p.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),p.onVirtualScroll(i)}hasNestedScroll(t,{deltaX:i,deltaY:s}){const l=Date.now();t._lenis||(t._lenis={});const u=t._lenis;let h,g,p,m,v,x,S,T,E,C;if(l-(u.time??0)>2e3){u.time=Date.now();const M=window.getComputedStyle(t);if(u.computedStyle=M,h=["auto","overlay","scroll"].includes(M.overflowX),g=["auto","overlay","scroll"].includes(M.overflowY),v=["auto"].includes(M.overscrollBehaviorX),x=["auto"].includes(M.overscrollBehaviorY),u.hasOverflowX=h,u.hasOverflowY=g,!(h||g))return!1;S=t.scrollWidth,T=t.scrollHeight,E=t.clientWidth,C=t.clientHeight,p=S>E,m=T>C,u.isScrollableX=p,u.isScrollableY=m,u.scrollWidth=S,u.scrollHeight=T,u.clientWidth=E,u.clientHeight=C,u.hasOverscrollBehaviorX=v,u.hasOverscrollBehaviorY=x}else p=u.isScrollableX,m=u.isScrollableY,h=u.hasOverflowX,g=u.hasOverflowY,S=u.scrollWidth,T=u.scrollHeight,E=u.clientWidth,C=u.clientHeight,v=u.hasOverscrollBehaviorX,x=u.hasOverscrollBehaviorY;if(!(h&&p||g&&m))return!1;const b=Math.abs(i)>=Math.abs(s)?"horizontal":"vertical";let y,A,I,P,F,L;if(b==="horizontal")y=Math.round(t.scrollLeft),A=S-E,I=i,P=h,F=p,L=v;else if(b==="vertical")y=Math.round(t.scrollTop),A=T-C,I=s,P=g,F=m,L=x;else return!1;return!L&&(y>=A||y<=0)?!0:(I>0?y<A:y>0)&&P&&F}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?Gv(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(const t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};const Qt={name:"Royal Properties",tagline:"Building a better tomorrow with premium real estate solutions.",phone:"+91 93878 79999",hours:"Mon – Sat: 9 AM – 7 PM",email:"info@realestate.com",emailNote:"We reply within 24 hrs",addressLine1:"123 Business Street,",addressLine2:"Vijayawada – 520001",fullAddress:"123 Business Street, Vijayawada – 520001",mapUrl:"https://www.google.com/maps/search/?api=1&query=MG+Road+Vijayawada+Andhra+Pradesh+520001",mapEmbedUrl:"https://maps.google.com/maps?q=Vijayawada%2C%20Andhra%20Pradesh%20520001&t=&z=13&ie=UTF8&iwloc=&output=embed"},su=[{id:"slide-1",eyebrow:"BUILDING A BETTER TOMORROW",headlineStart:"Discover Spaces.",headlineAccent:"Experience Exceptional",headlineEnd:"Living.",description:"Explore premium residential and commercial properties in the most promising locations. We help you find the right property with confidence, transparency, and trust.",image:"./images/slide-one-banner.webp",imageAlt:"Royal Properties hero banner one",primaryCta:"Explore Properties",secondaryCta:"Contact Us"},{id:"slide-2",eyebrow:"BUILDING A BETTER TOMORROW",headlineStart:"Discover Spaces.",headlineAccent:"Experience Exceptional",headlineEnd:"Living.",description:"Explore premium residential and commercial properties in the most promising locations. We help you find the right property with confidence, transparency, and trust.",image:"./images/slide-two-image.webp",imageAlt:"Royal Properties hero banner two",primaryCta:"Explore Properties",secondaryCta:"Contact Us"},{id:"slide-3",eyebrow:"BUILDING A BETTER TOMORROW",headlineStart:"Discover Spaces.",headlineAccent:"Experience Exceptional",headlineEnd:"Living.",description:"Explore premium residential and commercial properties in the most promising locations. We help you find the right property with confidence, transparency, and trust.",image:"./images/slide-three.webp",imageAlt:"Royal Properties hero banner three",primaryCta:"Explore Properties",secondaryCta:"Contact Us"}],cM=[{value:2500,suffix:"+",label:"Happy Customers",icon:"customers"},{value:120,suffix:"+",label:"Properties Delivered",icon:"properties"},{value:22,suffix:"+",label:"Years of Excellence",icon:"years"},{value:3,suffix:"",label:"Key Markets",icon:"markets"}],uM=[{title:"Premium Quality",description:"Handpicked architectural developments built to enduring standards.",icon:"quality"},{title:"Transparent Dealings",description:"Clear titles, honest advisory, and complete regulatory diligence.",icon:"transparency"},{title:"Customer-First Approach",description:"Tailored guidance from initial discovery through seamless handover.",icon:"customer"},{title:"Long-Term Value",description:"Prime locations positioned for sustained appreciation and lifestyle comfort.",icon:"value"}],dM=[{id:"Residential",title:"Residential Properties",subtitle:"Luxury villas, apartments, and independent houses designed for refined living.",ctaLabel:"Explore Residential",image:"./images/resendital-properties.webp",imageAlt:"Luxury modern residential villa illuminated at dusk",highlights:["Gated Villas","Sky Apartments","Independent Homes"]},{id:"Commercial",title:"Commercial Properties",subtitle:"Office spaces, commercial buildings, and high-visibility retail properties.",ctaLabel:"Explore Commercial",image:"./images/commerical-properties.webp",imageAlt:"Contemporary glass commercial office tower at golden hour",highlights:["Grade-A Offices","Retail Plazas","Business Suites"]},{id:"Open Plots",title:"Open Plots",subtitle:"Residential plots, investment land, and premium master-planned layouts.",ctaLabel:"Explore Plots",image:"./images/open-plots.webp",imageAlt:"Aerial view of a landscaped master-planned residential open plot layout",highlights:["CRDA & HMDA Layouts","Corner Plots","Investment Land"]}],fM=[{id:"vijayawada-guntur",code:"MARKET 01",name:"Vijayawada – Guntur",locationValue:"Vijayawada–Guntur",description:"High-potential residential and commercial property opportunities across Andhra Pradesh’s rapidly growing capital region.",highlights:["Riverside & Highway Corridors","Villa Enclaves & Layouts"],image:"./images/vijayawada-prakasam-barrage.webp",imageAlt:"Scenic view of Prakasam Barrage in Vijayawada over the Krishna River"},{id:"hyderabad",code:"MARKET 02",name:"Hyderabad",locationValue:"Hyderabad",description:"Modern residential communities and premier commercial developments in one of India’s most dynamic real estate destinations.",highlights:["High-Growth Urban Corridors","Commercial & Luxury Living"],image:"./images/hyderabad.webp",imageAlt:"Iconic photograph of Hyderabad city skyline and landmarks"}],yl=[{id:"ramesh",name:"Ramesh Kumar",role:"Home Buyer",market:"Vijayawada",rating:5,quote:"A truly professional team. They helped us find our dream home with complete ease, honest advice, and crystal-clear documentation from day one.",image:"./images/client-ramesh.webp"},{id:"priya",name:"Priya Sharma",role:"Property Investor",market:"Hyderabad",rating:5,quote:"Excellent service and a completely transparent process. Their market insights in Hyderabad helped me make a confident long-term investment. Highly recommend!",image:"./images/client-priya.webp"},{id:"suresh",name:"Suresh Babu",role:"Business Owner",market:"Vijayawada – Guntur",rating:5,quote:"Great experience! Best real estate partner in Vijayawada. They understood our commercial requirements immediately and delivered an ideal location.",image:"./images/client-suresh.webp"},{id:"ananya",name:"Ananya Reddy",role:"Villa Owner",market:"Hyderabad",rating:5,quote:"From our very first consultation to handover, every detail felt thoughtful and trustworthy. The team made purchasing our family villa effortless.",image:"./images/client-priya.webp"}],hM=["Under ₹50 Lakhs","₹50 Lakhs – ₹1 Crore","₹1 Crore – ₹2.5 Crore","₹2.5 Crore – ₹5 Crore","₹5 Crore+"],mM=[{text:"22+ Years of Real Estate Experience"},{text:"2,500+ Happy Customers"},{text:"120+ Properties Delivered"},{text:"3 Key Markets Covered"},{text:"Recognized for Excellence in Real Estate Services"}],pM=[{title:"Real Estate Excellence Award",year:"2020",icon:"trophy"},{title:"Trusted Brand of the Year",year:"2021",icon:"gem"},{title:"Customer Choice Award",year:"2022",icon:"handshake"},{title:"Industry Leadership Award",year:"2024",icon:"award"}],Dl=[{id:"sree-fortune-green-fields",category:"Residential",categoryLabel:"Residential Properties",title:"Sree Fortune Green Fields",tagline:"A Breath of Luxury, A Touch of Green",developer:"Sree Fortune Infra and Developers",description:"Ultra luxury triplex villas & villaments in a 4.5-acre gated community at KLU Road, Tadepalli, Guntur.",image:"./images/main-image.webp",imageAlt:"Sree Fortune Green Fields main project view",location:"Vijayawada–Guntur",fullAddress:"KLU Road, Tadepalli, Guntur – 522 501",corporateOffice:"6th Floor, Hotel Sree Fortune Grand, Prathuru Road, Tadepalli, Guntur – 522 501",phones:["+91 93878 79999"],consultant:"SRK Consultancy — Plot No. 56, KP Nagar, Benz Circle, Vijayawada (B. Raja Sekhar Reddy)",highlights:["4.5 Acres Gated Community","45 Luxury Triplex Villas","12 Exclusive Villaments","Clubhouse & Rooftop Pool"],overview:"Set across a beautifully planned 4.5-acre green enclave on KLU Road, Tadepalli, Sree Fortune Green Fields is a serene boutique community blending contemporary architecture with lush avenue plantations. With only 45 triplex villas (East & West facing) and 12 expansive 3 BHK villaments, every home guarantees privacy, natural light, wide 40' & 30' internal roads, a grand clubhouse with rooftop infinity swimming pool, and effortless connectivity to NH-16, KL University, Vijayawada, and Amaravati.",projectStats:[{label:"Gated Community",value:"4.5 Acres"},{label:"Triplex Villas",value:"45 Units"},{label:"Luxury Villaments",value:"12 Units"},{label:"Main / Internal Roads",value:"40' / 30' Wide"}],gallery:[{src:"./images/main-image.webp",caption:"Sree Fortune Green Fields — Main View"},{src:"./images/Masterplan.webp",caption:"Sree Fortune Green Fields — Master Plan"},{src:"./images/east-facing-villa.webp",caption:"East Facing Triplex Villa"},{src:"./images/west-facing-villa.webp",caption:"West Facing Triplex Villa"}],configurations:[{name:"East Facing Triplex Villa",facing:"East",plotSize:"240 Sq. yds.",builtUpArea:"4,115 sft.",breakdown:[{label:"Ground Floor Area",value:"1,514 sft."},{label:"First Floor Area",value:"1,201 sft."},{label:"Second Floor Area",value:"1,400 sft."},{label:"Total Built-up Area",value:"4,115 sft."}],features:["30' Wide Road Frontage","2-Car Covered Parking","Lift Provision","Home Theater & Bar Lounge","Dry & Wet Kitchens, Store & Utility","Deck Area, Puja, Study & Open Terrace"]},{name:"West Facing Triplex Villa",facing:"West",plotSize:"240 Sq. yds.",builtUpArea:"4,115 sft.",breakdown:[{label:"Ground Floor Area",value:"1,514 sft."},{label:"First Floor Area",value:"1,201 sft."},{label:"Second Floor Area",value:"1,400 sft."},{label:"Total Built-up Area",value:"4,115 sft."}],features:["30' Wide Road Frontage","2-Car Covered Parking","Lift Provision","Home Theater & Bar Lounge","Master Bedrooms with Walk-in Wardrobes","Covered Sit-Out & Open Terrace"]},{name:"East Facing Triplex Villa",facing:"East",plotSize:"204 Sq. yds.",builtUpArea:"3,411 sft.",breakdown:[{label:"Ground Floor Area",value:"1,264 sft."},{label:"First Floor Area",value:"1,160 sft."},{label:"Second Floor Area",value:"987 sft."},{label:"Total Built-up Area",value:"3,411 sft."}],features:["Private Lift Provision","Home Theater & Family Living / Gym","Walk-in Wardrobes & Wide Balconies","Puja Room & Open Terrace"]},{name:"West Facing Triplex Villa",facing:"West",plotSize:"204 Sq. yds.",builtUpArea:"3,411 sft.",breakdown:[{label:"Ground Floor Area",value:"1,264 sft."},{label:"First Floor Area",value:"1,160 sft."},{label:"Second Floor Area",value:"987 sft."},{label:"Total Built-up Area",value:"3,411 sft."}],features:["Private Lift Provision","Home Theater & Family Living / Gym","Deck Area & Wide Balconies","Puja Room & Open Terrace"]},{name:"East Facing Triplex Villa",facing:"East",plotSize:"164 Sq. yds.",builtUpArea:"2,513 sft.",breakdown:[{label:"Ground Floor Area",value:"961 sft."},{label:"First Floor Area",value:"869 sft."},{label:"Second Floor Area",value:"683 sft."},{label:"Total Built-up Area",value:"2,513 sft."}],features:["Smart Triplex Layout","Home Theater & Family Living","4' Wide Balcony & Open Terrace","Puja Room & Covered Parking"]},{name:"West Facing Triplex Villa",facing:"West",plotSize:"171 Sq. yds.",builtUpArea:"2,700 sft.",breakdown:[{label:"Ground Floor Area",value:"1,009 sft."},{label:"First Floor Area",value:"908 sft."},{label:"Second Floor Area",value:"783 sft."},{label:"Total Built-up Area",value:"2,700 sft."}],features:["Smart Triplex Layout","Home Theater & Family Living / Gym","Sit-Out, Puja & Open Terrace","Covered Parking & Walk-in Dressing"]},{name:"Luxury 3 BHK Villament — Flat 01 & 02",facing:"East",plotSize:"Typical Floor Plan",builtUpArea:"4,270.017 sft.",breakdown:[{label:"Flat No. 01 (East · 3 BHK)",value:"4,270.017 sft."},{label:"Flat No. 02 (East · 3 BHK)",value:"4,270.017 sft."}],features:["12 Exclusive Boutique Units","Private Home Theater & Grand Living Room","Walk-in Wardrobes in Bedrooms","6' to 7' Wide Balconies & Private Lawn / Sit-Out","Puja Room, Store & Utility Wash"]}],masterPlanLegend:["Entrance / Exit","Avenue Plantation","Multiple Sitting Area","Open Gym","Lawn","Rooftop Swimming Pool","Club House","Amphitheater","Box Cricket","Villaments","Children's Play Area","Walking / Sitting Area","Basketball Court"],amenities:[{title:"Clubhouse Amenities",items:["Multi Purpose Hall","Reception & Guest Lounge","Maintenance Office","Fully-Equipped Gym","Yoga / Aerobics Desk","Supermarket (Provision)","Spa (Provision)","Saloon (Provision)","Basketball Court","Multi Purpose Room","Business Lounge","Amphitheater","Terrace Swimming Pool","Indoor Games","Library","Kids Zone","100% DG Back-up"]},{title:"Outdoor & Wellness",items:["Cricket Net / Box Cricket","Basketball Hoop","Toddlers Play Area","Swings for Kids","Designer Landscape & Avenue Plantation","Meditation / Healing Gardens","Wellness Centre with Spa, Steam & Sauna","Tree-lined Jogging & Walking Track","Rooftop Infinity Swimming Pool"]}],specifications:[{label:"Structure",value:"RCC-framed structure."},{label:"Walls",value:"Red Brick masonry for peripheral and internal walls."},{label:"Plastering & Painting",value:"Internal walls with smooth plaster finish and emulsion paint. External walls with water-proof plaster and exterior grade emulsion paint."},{label:"Doors",value:"Main Door: Veneer finish with solid wood frame and designer flush door shutter / Veneer doors."},{label:"Flooring",value:"Vitrified tiles for foyer, living, dining and granite for staircase. Vitrified tiles / flamed granite for kitchen and utility area. Wooden laminate or vitrified tiles for all bedrooms and family room. Anti-skid ceramic tiles for balcony and toilets."},{label:"Kitchen",value:"Water point & power provisions."},{label:"Windows",value:"Three-track UPVC shutters with clear glass."},{label:"Bathroom",value:"Ceramic glazed tiles dado up to 8 feet height. White EWC and washbasin with granite. CP fittings and accessories."},{label:"Plumbing",value:"Premium quality CP fittings. Premium quality PVC drainage & storm water pipes."},{label:"Electrical",value:"Concealed wiring with PVC insulated copper wires and modular switches. Power outlets and light points up to 8 KW for all villas. Backup power up to 8 KW to all villas and common services. TV and telephone points in living, family and all bedrooms. ELCB and individual meters for all villas. Provision for AC in all rooms."},{label:"Lifts",value:"Provision for lift for added convenience. Customer needs to fix the lift as per their requirement / brand priority."},{label:"Back-up",value:"100% DG Back-up."}],proximity:[{category:"Connectivity",items:[{time:"02 min",place:"NH 16 Chennai–Kolkata Highway"},{time:"07 min",place:"Central Bus Stand"},{time:"10 min",place:"Vijayawada Railway Station"},{time:"10 min",place:"Mangalagiri IT Park"},{time:"20 min",place:"High Court"},{time:"20 min",place:"Amaravathi"},{time:"20 min",place:"Assembly & Secretariat"},{time:"25 min",place:"Airport"},{time:"25 min",place:"HOD & Commissionerate Offices"}]},{category:"Shopping & Entertainment",items:[{time:"02 min",place:"D-Mart"},{time:"02 min",place:"Ratnadeep Super Market"},{time:"03 min",place:"Ushodaya Super Market"},{time:"08 min",place:"Besant Road"},{time:"08 min",place:"PVP Mall & Cinepolis"},{time:"10 min",place:"Trendset Mall & Capital Cinemas"},{time:"10 min",place:"LEPL Inox Cinemas"}]},{category:"Quality Education",items:[{time:"02 min",place:"KL University"},{time:"02 min",place:"Aravinda School"},{time:"05 min",place:"AIMEE International School"},{time:"05 min",place:"Geethanjali School"},{time:"10 min",place:"NRI Medical College"},{time:"15 min",place:"Nagarjuna University"},{time:"20 min",place:"SRM & VIT Universities"}]},{category:"Multi-Speciality Hospitals",items:[{time:"02 min",place:"Manipal Hospital"},{time:"06 min",place:"AIIMS Hospital"},{time:"10 min",place:"NRI Hospital"}]}],previousProjects:["Sree Fortune Grand","Sree Fortune Homes","Sree Srinivasa Conventions","PR Heights","Sunny Medows","Sree Fortune Heights","Sree Fortune Smart Homes"]}],gM=[{title:"Prime Locations",icon:"trophy"},{title:"Trusted & Transparent",icon:"shield"},{title:"High Appreciation",icon:"trending"},{title:"Dedicated Support",icon:"handshake"}];/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),vM=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,s)=>s?s.toUpperCase():i.toLowerCase()),Xv=o=>{const t=vM(o);return t.charAt(0).toUpperCase()+t.slice(1)},oy=(...o)=>o.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim(),_M=o=>{for(const t in o)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var yM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SM=ot.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:h,...g},p)=>ot.createElement("svg",{ref:p,...yM,width:t,height:t,stroke:o,strokeWidth:s?Number(i)*24/Number(t):i,className:oy("lucide",l),...!u&&!_M(g)&&{"aria-hidden":"true"},...g},[...h.map(([m,v])=>ot.createElement(m,v)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $e=(o,t)=>{const i=ot.forwardRef(({className:s,...l},u)=>ot.createElement(SM,{ref:u,iconNode:t,className:oy(`lucide-${xM(Xv(o))}`,`lucide-${o}`,s),...l}));return i.displayName=Xv(o),i};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bM=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3",key:"irtipd"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",key:"1qyhux"}],["path",{d:"M5 18v2",key:"ppbyun"}],["path",{d:"M19 18v2",key:"gy7782"}]],MM=$e("armchair",bM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EM=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],ly=$e("arrow-left",EM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TM=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Wn=$e("arrow-right",TM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AM=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],wM=$e("arrow-up",AM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NM=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],cy=$e("award",NM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RM=[["path",{d:"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5",key:"1u7htd"}],["path",{d:"M15 12h.01",key:"1k8ypt"}],["path",{d:"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1",key:"11xh7x"}],["path",{d:"M9 12h.01",key:"157uk2"}]],Wv=$e("baby",RM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CM=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],DM=$e("book-open",CM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LM=[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]],UM=$e("briefcase",LM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]],Ll=$e("building-2",OM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PM=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],uy=$e("chevron-down",PM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IM=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],zM=$e("chevron-right",IM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],As=$e("circle-check",FM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}]],qv=$e("circle-dot",BM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],GM=$e("clock",HM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],kM=$e("compass",VM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]],XM=$e("crown",jM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"M11 20H2",key:"nlcfvz"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z",key:"au4z13"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14",key:"74r1mk"}],["path",{d:"M14 12h.01",key:"1jfl7z"}],["path",{d:"M22 20h-3",key:"vhrsz"}]],qM=$e("door-open",WM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z",key:"9m4mmf"}],["path",{d:"m2.5 21.5 1.4-1.4",key:"17g3f0"}],["path",{d:"m20.1 3.9 1.4-1.4",key:"1qn309"}],["path",{d:"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z",key:"1t2c92"}],["path",{d:"m9.6 14.4 4.8-4.8",key:"6umqxw"}]],Yv=$e("dumbbell",YM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],KM=$e("external-link",ZM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],JM=$e("eye",QM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1",key:"3pnvol"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["path",{d:"M12 10v12",key:"6ubwww"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z",key:"9hd38g"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z",key:"ufn41s"}]],eE=$e("flower-2",$M);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]],Zv=$e("footprints",tE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nE=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],iE=$e("gamepad-2",nE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aE=[["path",{d:"M6 3h12l4 6-10 13L2 9Z",key:"1pcd5k"}],["path",{d:"M11 3 8 9l4 13 4-13-3-6",key:"1fcu3u"}],["path",{d:"M2 9h20",key:"16fsjt"}]],lp=$e("gem",aE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],rE=$e("graduation-cap",sE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oE=[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3",key:"efffak"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",key:"9pr0kb"}],["path",{d:"m21 3 1 11h-2",key:"1tisrp"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",key:"1uvwmv"}],["path",{d:"M3 4h8",key:"1ep09j"}]],sd=$e("handshake",oE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lE=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}],["path",{d:"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27",key:"1uw2ng"}]],cE=$e("heart-pulse",lE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uE=[["path",{d:"M12 6v4",key:"16clxf"}],["path",{d:"M14 14h-4",key:"esezmu"}],["path",{d:"M14 18h-4",key:"16mqa2"}],["path",{d:"M14 8h-4",key:"z8ypaz"}],["path",{d:"M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2",key:"b1k337"}],["path",{d:"M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18",key:"16g51d"}]],dE=$e("hospital",uE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fE=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]],nr=$e("house",fE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hE=[["path",{d:"M10 18v-7",key:"wt116b"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z",key:"1m329m"}],["path",{d:"M14 18v-7",key:"vav6t3"}],["path",{d:"M18 18v-7",key:"aexdmj"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M6 18v-7",key:"1ivflk"}]],mE=$e("landmark",hE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z",key:"1pdavp"}],["path",{d:"M20.054 15.987H3.946",key:"14rxg9"}]],gE=$e("laptop",pE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xE=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],vE=$e("layout-grid",xE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _E=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],pm=$e("mail",_E);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yE=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Yi=$e("map-pin",yE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SE=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],bE=$e("maximize-2",SE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ME=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],EE=$e("menu",ME);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TE=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],gm=$e("phone",TE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AE=[["path",{d:"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"rib7q0"}],["path",{d:"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"1ymkrd"}]],wE=$e("quote",AE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NE=[["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M8.12 8.12 12 12",key:"1alkpv"}],["path",{d:"M20 4 8.12 15.88",key:"xgtan2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M14.8 14.8 20 20",key:"ptml3r"}]],RE=$e("scissors",NE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CE=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],DE=$e("send",CE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LE=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],cp=$e("shield-check",LE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UE=[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]],OE=$e("shopping-bag",UE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PE=[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]],IE=$e("shopping-cart",PE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2",key:"1y1vjs"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9",key:"yxxnd0"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9",key:"1p4y9e"}]],FE=$e("smile",zE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BE=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3",key:"1dgpiv"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",key:"xacw8m"}],["path",{d:"M4 18v2",key:"jwo5n2"}],["path",{d:"M20 18v2",key:"1ar1qi"}],["path",{d:"M12 4v9",key:"oqhhn3"}]],HE=$e("sofa",BE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GE=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],VE=$e("sparkles",GE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kE=[["path",{d:"M7 20h10",key:"e6iznv"}],["path",{d:"M10 20c5.5-2.5.8-6.4 3-10",key:"161w41"}],["path",{d:"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z",key:"9gtqwd"}],["path",{d:"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z",key:"bkxnd2"}]],jE=$e("sprout",kE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XE=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],WE=$e("star",XE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],YE=$e("target",qE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZE=[["path",{d:"M2 10s3-3 3-8",key:"3xiif0"}],["path",{d:"M22 10s-3-3-3-8",key:"ioaa5q"}],["path",{d:"M10 2c0 4.4-3.6 8-8 8",key:"16fkpi"}],["path",{d:"M14 2c0 4.4 3.6 8 8 8",key:"b9eulq"}],["path",{d:"M2 10s2 2 2 5",key:"1au1lb"}],["path",{d:"M22 10s-2 2-2 5",key:"qi2y5e"}],["path",{d:"M8 15h8",key:"45n4r"}],["path",{d:"M2 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1",key:"1vsc2m"}],["path",{d:"M14 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1",key:"hrha4u"}]],Kv=$e("theater",ZE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KE=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1",key:"1v71zp"}],["path",{d:"m9 15-1-1",key:"1yrq24"}],["path",{d:"m15 15 1-1",key:"1t0d6s"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z",key:"1p0hjs"}],["path",{d:"m8 19-2 3",key:"13i0xs"}],["path",{d:"m16 19 2 3",key:"xo31yx"}]],QE=$e("train-front",KE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JE=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z",key:"1l6gj6"}],["path",{d:"M7 16v6",key:"1a82de"}],["path",{d:"M13 19v3",key:"13sx9i"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5",key:"1sj9kv"}]],Qv=$e("trees",JE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $E=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],e2=$e("trending-up",$E);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t2=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],Ul=$e("trophy",t2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n2=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],i2=$e("users",n2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a2=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]],Jv=$e("waves",a2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s2=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],dy=$e("x",s2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r2=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],o2=$e("zap",r2);function fy({className:o="h-12",variant:t="default"}){return t==="white"?f.jsx("span",{className:"inline-flex items-center justify-center",children:f.jsx("img",{src:"./images/Royal-Properties-Transparent-Logo.webp",alt:"Royal Properties Rajesh — Your Address. Your Legacy.",className:`${o} w-auto object-contain brightness-0 invert`})}):f.jsx("span",{className:"inline-flex items-center justify-center",children:f.jsx("img",{src:"./images/Royal-Properties-Transparent-Logo.webp",alt:"Royal Properties Rajesh — Your Address. Your Legacy.",className:`${o} w-auto object-contain`})})}function l2({currentPage:o,onNavigate:t,onSelectEnquiry:i,onSelectPropertyFilter:s}){const[l,u]=ot.useState(!1),[h,g]=ot.useState(!1),[p,m]=ot.useState(!1);ot.useEffect(()=>{const P=()=>{u(window.scrollY>36)};return P(),window.addEventListener("scroll",P,{passive:!0}),()=>window.removeEventListener("scroll",P)},[]);const v=(P,F)=>{g(!1),m(!1),t(P,F)},x=l||h,S=o==="home",T=S?`bg-white border-b border-gold/25 ${x?"shadow-card py-2.5":"py-3"}`:x?"bg-[#00234B] shadow-luxury border-b border-gold/25 py-2.5":"bg-transparent py-4",E=P=>S?P?"text-[#C5984E]":"text-navy hover:text-[#C5984E]":P?"text-gold-soft":"text-ivory hover:text-gold-soft",C=S?"bg-[#C5984E]":"bg-gold-soft",b=S?"rounded-xl border border-gold/30 bg-white p-2 shadow-luxury":"rounded-xl border border-gold/30 bg-[#00234B] p-2 shadow-luxury",y=S?"flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium text-navy hover:bg-gold/15 hover:text-[#C5984E] transition-colors":"flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium text-ivory/90 hover:bg-gold/15 hover:text-gold-soft transition-colors",A=S?"border-t border-gold/25 bg-white px-5 pb-6 pt-4 lg:hidden":"border-t border-gold/25 bg-[#00234B] px-5 pb-6 pt-4 lg:hidden",I=P=>S?P?"bg-gold/15 text-[#C5984E]":"text-navy hover:bg-gold/10":P?"bg-gold/15 text-gold-soft":"text-ivory hover:bg-ivory/10";return f.jsxs("header",{className:`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${T}`,children:[f.jsxs("div",{className:"mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8",children:[f.jsx("button",{type:"button",onClick:()=>v("home","hero"),className:"group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md","aria-label":"Go to Royal Properties Home",children:f.jsx(fy,{variant:S?"default":"white",className:"h-14 sm:h-16 transition-transform duration-300 group-hover:scale-105"})}),f.jsxs("nav",{className:"hidden lg:flex items-center gap-7","aria-label":"Primary Navigation",children:[f.jsxs("button",{type:"button",onClick:()=>v("home","hero"),className:`relative text-sm font-semibold tracking-wide transition-colors ${E(o==="home")}`,children:["Home",o==="home"&&f.jsx("span",{className:`absolute -bottom-1.5 left-0 right-0 h-0.5 ${C}`})]}),f.jsxs("button",{type:"button",onClick:()=>v("about"),className:`relative text-sm font-semibold tracking-wide transition-colors ${E(o==="about")}`,children:["About Us",o==="about"&&f.jsx("span",{className:`absolute -bottom-1.5 left-0 right-0 h-0.5 ${C}`})]}),f.jsxs("button",{type:"button",onClick:()=>s("All"),className:`relative text-sm font-semibold tracking-wide transition-colors ${E(o==="properties")}`,children:["Our Properties",o==="properties"&&f.jsx("span",{className:`absolute -bottom-1.5 left-0 right-0 h-0.5 ${C}`})]}),f.jsxs("div",{className:"relative",onMouseEnter:()=>m(!0),onMouseLeave:()=>m(!1),children:[f.jsxs("button",{type:"button",onClick:()=>v("home","markets"),className:`inline-flex items-center gap-1 text-sm font-semibold tracking-wide transition-colors py-1 ${E(!1)}`,children:["Our Markets",f.jsx(uy,{className:`h-3.5 w-3.5 ${S?"text-[#C5984E]":"text-gold-soft"} transition-transform duration-200 ${p?"rotate-180":""}`})]}),p&&f.jsx("div",{className:"absolute left-0 top-full pt-2 w-56",children:f.jsx("div",{className:b,children:[{label:"Vijayawada – Guntur",value:"Vijayawada–Guntur"},{label:"Hyderabad",value:"Hyderabad"}].map(P=>f.jsxs("button",{type:"button",onClick:()=>{m(!1),i(void 0,P.value)},className:y,children:[f.jsx("span",{children:P.label}),f.jsx(Wn,{className:"h-3.5 w-3.5 opacity-70"})]},P.value))})})]}),f.jsxs("button",{type:"button",onClick:()=>v("contact"),className:`relative text-sm font-semibold tracking-wide transition-colors ${E(o==="contact")}`,children:["Contact",o==="contact"&&f.jsx("span",{className:`absolute -bottom-1.5 left-0 right-0 h-0.5 ${C}`})]})]}),f.jsxs("div",{className:"flex items-center gap-3",children:[f.jsxs("button",{type:"button",onClick:()=>v("contact","contact-form"),className:"hidden sm:inline-flex items-center gap-2 rounded-full bg-[#C5984E] px-5 py-2.5 text-sm font-semibold text-navy shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy",children:[f.jsx("span",{children:"Get in Touch"}),f.jsx(Wn,{className:"h-4 w-4"})]}),f.jsx("button",{type:"button",onClick:()=>g(P=>!P),className:`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gold/40 lg:hidden hover:bg-gold/15 transition-colors ${S?"text-navy":"text-ivory"}`,"aria-label":h?"Close navigation menu":"Open navigation menu","aria-expanded":h,children:h?f.jsx(dy,{className:"h-5 w-5"}):f.jsx(EE,{className:"h-5 w-5"})})]})]}),h&&f.jsx("div",{className:A,children:f.jsxs("nav",{className:"flex flex-col space-y-1","aria-label":"Mobile Navigation",children:[f.jsx("button",{type:"button",onClick:()=>v("home","hero"),className:`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${I(o==="home")}`,children:"Home"}),f.jsx("button",{type:"button",onClick:()=>v("about"),className:`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${I(o==="about")}`,children:"About Us"}),f.jsx("button",{type:"button",onClick:()=>{g(!1),s("All")},className:`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${I(o==="properties")}`,children:"Our Properties"}),f.jsx("button",{type:"button",onClick:()=>v("home","markets"),className:`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${I(!1)}`,children:"Our Markets"}),f.jsx("button",{type:"button",onClick:()=>v("contact"),className:`rounded-lg px-4 py-3 text-left text-base font-medium transition-colors ${I(o==="contact")}`,children:"Contact"}),f.jsx("div",{className:"pt-3",children:f.jsxs("button",{type:"button",onClick:()=>v("contact","contact-form"),className:"flex w-full items-center justify-center gap-2 rounded-full bg-[#C5984E] px-5 py-3 text-sm font-semibold text-navy shadow-gold transition-colors hover:bg-gold-light",children:[f.jsx("span",{children:"Get in Touch"}),f.jsx(Wn,{className:"h-4 w-4"})]})})]})})]})}function c2({onNavigate:o,onSelectPropertyFilter:t}){return f.jsxs("footer",{className:"bg-[#00234B] text-ivory border-t-2 border-solid border-[#C5984E]",children:[f.jsx("div",{className:"mx-auto max-w-7xl px-5 py-16 sm:px-8",children:f.jsxs("div",{className:"grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12",children:[f.jsxs("div",{className:"lg:col-span-4 lg:pr-8",children:[f.jsx(fy,{className:"h-20",variant:"white"}),f.jsxs("p",{className:"mt-5 max-w-xs text-sm leading-relaxed text-ivory/75",children:[Qt.tagline," Trusted residential, commercial, and open plot advisory across Andhra Pradesh & Telangana."]}),f.jsx("div",{className:"mt-6 flex items-center gap-3",children:[{name:"Facebook",href:"https://www.facebook.com/people/Royal-Properties-Rajesh/61596865166584/",svg:f.jsx("path",{d:"M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"})},{name:"LinkedIn",href:"https://linkedin.com",svg:f.jsx("path",{d:"M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z"})},{name:"YouTube",href:"https://www.youtube.com/@Royalpropertiesrajesh/shorts",svg:f.jsx("path",{d:"M21.58 7.19a2.51 2.51 0 0 0-1.77-1.78C18.25 5 12 5 12 5s-6.25 0-7.81.41a2.51 2.51 0 0 0-1.77 1.78A26.18 26.18 0 0 0 2 12a26.18 26.18 0 0 0 .42 4.81 2.51 2.51 0 0 0 1.77 1.78C5.75 19 12 19 12 19s6.25 0 7.81-.41a2.51 2.51 0 0 0 1.77-1.78A26.18 26.18 0 0 0 22 12a26.18 26.18 0 0 0-.42-4.81zM10 15V9l5.2 3L10 15z"})},{name:"Instagram",href:"https://www.instagram.com/royal_properties_rajesh/",svg:f.jsx("path",{d:"M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-.326-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm7.85-10.41a1.44 1.44 0 1 1-1.44-1.44 1.44 1.44 0 0 1 1.44 1.44z"})}].map(i=>f.jsx("a",{href:i.href,target:"_blank",rel:"noreferrer","aria-label":i.name,className:"inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold text-navy transition-all duration-200 hover:bg-gold-soft hover:-translate-y-0.5",children:f.jsx("svg",{viewBox:"0 0 24 24",className:"h-4 w-4 fill-current","aria-hidden":"true",children:i.svg})},i.name))})]}),f.jsxs("div",{className:"lg:col-span-3",children:[f.jsx("h3",{className:"font-sans text-sm font-semibold tracking-wider text-gold-soft uppercase",children:"Quick Links"}),f.jsxs("ul",{className:"mt-4 space-y-2.5 text-sm text-ivory/75",children:[f.jsx("li",{children:f.jsx("button",{type:"button",onClick:()=>o("home","hero"),className:"hover:text-gold-soft transition-colors",children:"Home"})}),f.jsx("li",{children:f.jsx("button",{type:"button",onClick:()=>o("about"),className:"hover:text-gold-soft transition-colors",children:"About Us"})}),f.jsx("li",{children:f.jsx("button",{type:"button",onClick:()=>t("All"),className:"hover:text-gold-soft transition-colors",children:"Our Properties"})}),f.jsx("li",{children:f.jsx("button",{type:"button",onClick:()=>o("home","markets"),className:"hover:text-gold-soft transition-colors",children:"Our Markets"})}),f.jsx("li",{children:f.jsx("button",{type:"button",onClick:()=>o("home","testimonials"),className:"hover:text-gold-soft transition-colors",children:"Testimonials"})}),f.jsx("li",{children:f.jsx("button",{type:"button",onClick:()=>o("contact"),className:"hover:text-gold-soft transition-colors",children:"Contact"})})]})]}),f.jsxs("div",{className:"lg:col-span-2",children:[f.jsx("h3",{className:"font-sans text-sm font-semibold tracking-wider text-gold-soft uppercase",children:"Our Properties"}),f.jsx("ul",{className:"mt-4 space-y-2.5 text-sm text-ivory/75",children:["Residential","Commercial","Open Plots"].map(i=>f.jsx("li",{children:f.jsx("button",{type:"button",onClick:()=>t(i),className:"hover:text-gold-soft transition-colors",children:i})},i))})]}),f.jsxs("div",{className:"lg:col-span-3",children:[f.jsx("h3",{className:"font-sans text-sm font-semibold tracking-wider text-gold-soft uppercase",children:"Contact Us"}),f.jsxs("ul",{className:"mt-4 space-y-3.5 text-sm text-ivory/80",children:[f.jsxs("li",{className:"flex items-start gap-2.5",children:[f.jsx(gm,{className:"mt-0.5 h-4 w-4 shrink-0 text-gold-soft"}),f.jsx("a",{href:`tel:${Qt.phone.replace(/\s+/g,"")}`,className:"hover:text-gold-soft",children:Qt.phone})]}),f.jsxs("li",{className:"flex items-start gap-2.5",children:[f.jsx(pm,{className:"mt-0.5 h-4 w-4 shrink-0 text-gold-soft"}),f.jsx("a",{href:`mailto:${Qt.email}`,className:"hover:text-gold-soft break-all",children:Qt.email})]}),f.jsxs("li",{className:"flex items-start gap-2.5",children:[f.jsx(Yi,{className:"mt-0.5 h-4 w-4 shrink-0 text-gold-soft"}),f.jsxs("span",{children:[Qt.addressLine1,f.jsx("br",{}),Qt.addressLine2]})]})]})]})]})}),f.jsx("div",{className:"border-t border-gold/25 bg-[#00234B]",children:f.jsxs("div",{className:"mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs text-ivory/65 md:flex-row sm:px-8",children:[f.jsxs("p",{children:["© ",new Date().getFullYear()," ",Qt.name,". All Rights Reserved."]}),f.jsxs("p",{className:"text-center",children:["Designed and Developed by"," ",f.jsx("a",{href:"http://ayrondigitalsolutions.com/",target:"_blank",rel:"noopener noreferrer",className:"font-semibold text-gold-soft transition-colors hover:underline",children:"Ayrondigitalsolutions"})]}),f.jsxs("div",{className:"flex items-center gap-4",children:[f.jsx("a",{href:"#privacy",onClick:i=>{i.preventDefault(),o("contact")},className:"hover:text-gold-soft transition-colors",children:"Privacy Policy"}),f.jsx("span",{className:"h-3 w-px bg-gold/40","aria-hidden":"true"}),f.jsx("a",{href:"#terms",onClick:i=>{i.preventDefault(),o("contact")},className:"hover:text-gold-soft transition-colors",children:"Terms & Conditions"})]})]})})]})}const u2=[{name:"Facebook",href:"https://www.facebook.com/people/Royal-Properties-Rajesh/61596865166584/",bgClass:"bg-[#1877F2]",icon:f.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",className:"h-5 w-5","aria-hidden":"true",children:f.jsx("path",{d:"M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"})})},{name:"Instagram",href:"https://www.instagram.com/royal_properties_rajesh/",bgClass:"bg-[linear-gradient(45deg,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)]",icon:f.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:"h-5 w-5","aria-hidden":"true",children:[f.jsx("rect",{x:"2.5",y:"2.5",width:"19",height:"19",rx:"5",ry:"5"}),f.jsx("path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"}),f.jsx("line",{x1:"17.5",y1:"6.5",x2:"17.51",y2:"6.5"})]})},{name:"LinkedIn",href:"https://linkedin.com",bgClass:"bg-[#0A66C2]",icon:f.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",className:"h-5 w-5","aria-hidden":"true",children:f.jsx("path",{d:"M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z"})})},{name:"YouTube",href:"https://www.youtube.com/@Royalpropertiesrajesh/shorts",bgClass:"bg-[#FF0000]",icon:f.jsx("svg",{viewBox:"0 0 24 24",fill:"currentColor",className:"h-5 w-5","aria-hidden":"true",children:f.jsx("path",{d:"M21.58 7.19a2.51 2.51 0 0 0-1.77-1.78C18.25 5 12 5 12 5s-6.25 0-7.81.41a2.51 2.51 0 0 0-1.77 1.78A26.18 26.18 0 0 0 2 12a26.18 26.18 0 0 0 .42 4.81 2.51 2.51 0 0 0 1.77 1.78C5.75 19 12 19 12 19s6.25 0 7.81-.41a2.51 2.51 0 0 0 1.77-1.78A26.18 26.18 0 0 0 22 12a26.18 26.18 0 0 0-.42-4.81zM10 15V9l5.2 3L10 15z"})})}];function d2({currentPage:o}){const[t,i]=ot.useState(o!=="home");return ot.useEffect(()=>{if(o!=="home"){i(!0);return}const s=()=>{const l=document.getElementById("hero"),u=l?Math.max(l.offsetHeight-140,220):350;i(window.scrollY>u)};return s(),window.addEventListener("scroll",s,{passive:!0}),window.addEventListener("resize",s,{passive:!0}),()=>{window.removeEventListener("scroll",s),window.removeEventListener("resize",s)}},[o]),f.jsx("aside",{"aria-label":"Social Media Links",className:`fixed left-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-start gap-1.5 transition-all duration-300 ease-out sm:flex ${t?"translate-x-0 opacity-100 pointer-events-auto":"-translate-x-full opacity-0 pointer-events-none"}`,children:u2.map(s=>f.jsxs("a",{href:s.href,target:"_blank",rel:"noopener noreferrer","aria-label":s.name,className:`group flex h-11 w-fit items-center overflow-hidden rounded-r-xl ${s.bgClass} text-white shadow-md transition-all duration-300 ease-out hover:pr-4 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gold`,children:[f.jsx("span",{className:"flex h-11 w-11 shrink-0 items-center justify-center",children:s.icon}),f.jsx("span",{className:"max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 ease-out group-hover:max-w-[110px] group-hover:opacity-100",children:s.name})]},s.name))})}function f2(){const[o,t]=ot.useState(!1);ot.useEffect(()=>{const s=()=>{t(window.scrollY>300)};return s(),window.addEventListener("scroll",s,{passive:!0}),()=>window.removeEventListener("scroll",s)},[]);const i=()=>{window.scrollTo({top:0,behavior:"smooth"})};return f.jsxs("div",{className:"fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6",children:[f.jsx("button",{type:"button",onClick:i,"aria-label":"Scroll to top",className:`flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-[#00234B] text-gold-soft shadow-luxury transition-all duration-300 hover:bg-gold hover:text-navy hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${o?"translate-y-0 opacity-100 pointer-events-auto":"translate-y-3 opacity-0 pointer-events-none"}`,children:f.jsx(wM,{className:"h-5 w-5"})}),f.jsx("a",{href:"https://wa.me/919387879999",target:"_blank",rel:"noopener noreferrer","aria-label":"Chat on WhatsApp (+91 93878 79999)",title:"Chat with us on WhatsApp",className:"flex h-14 w-14 items-center justify-center rounded-full shadow-luxury transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold",children:f.jsx("img",{src:"./images/WhatsApp-Icon.png",alt:"WhatsApp",decoding:"async",className:"h-14 w-14 object-contain"})})]})}const h2={up:"reveal-up",left:"reveal-left",right:"reveal-right",scale:"reveal-scale"};function yt({children:o,className:t="",delayMs:i=0,variant:s="up"}){const l=ot.useRef(null),[u,h]=ot.useState(!1);return ot.useEffect(()=>{const g=l.current;if(!g)return;const p=new IntersectionObserver(m=>{m.forEach(v=>{v.isIntersecting&&(h(!0),p.unobserve(v.target))})},{threshold:.12,rootMargin:"0px 0px -36px 0px"});return p.observe(g),()=>p.disconnect()},[]),f.jsx("div",{ref:l,style:{transitionDelay:`${i}ms`},className:`reveal-base ${h2[s]} ${u?"reveal-visible":""} ${t}`,children:o})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const up="188",m2=0,$v=1,p2=2,Fu=1,g2=2,wl=3,ir=0,oi=1,da=2,ho=0,Cl=1,xm=2,e_=3,t_=4,x2=5,fo=100,v2=101,_2=102,y2=103,S2=104,b2=200,M2=201,E2=202,T2=203,hy=204,my=205,A2=206,w2=207,N2=208,R2=209,C2=210,D2=211,L2=212,U2=213,O2=214,vm=0,_m=1,ym=2,Ol=3,Sm=4,bm=5,Mm=6,Em=7,py=0,P2=1,I2=2,Ha=0,gy=1,xy=2,vy=3,_y=4,yy=5,Sy=6,by=7,My=300,ws=301,ar=302,Bu=303,Hu=304,Tm=1e3,Fa=1001,Am=1002,xn=1003,Hh=1004,n_=1005,ri=1006,z2=1007,po=1008,Di=1009,Ey=1010,Ty=1011,Pl=1012,dp=1013,ma=1014,Wi=1015,pa=1016,fp=1017,hp=1018,go=1020,Ay=35902,wy=35899,Ny=1021,Ry=1022,fa=1023,ka=1026,Ia=1027,Cy=1028,mp=1029,sr=1030,pp=1031,gp=1033,Gu=33776,Vu=33777,ku=33778,ju=33779,wm=35840,Nm=35841,Rm=35842,Cm=35843,Dm=36196,Lm=37492,Um=37496,Om=37488,Pm=37489,qu=37490,Im=37491,zm=37808,Fm=37809,Bm=37810,Hm=37811,Gm=37812,Vm=37813,km=37814,jm=37815,Xm=37816,Wm=37817,qm=37818,Ym=37819,Zm=37820,Km=37821,Qm=36492,Jm=36494,$m=36495,ep=36283,tp=36284,Yu=36285,np=36286,F2=3200,i_=0,B2=1,Ts="",Ci="srgb",Zu="srgb-linear",Ku="linear",qt="srgb",Gh=7680,H2=519,G2=512,V2=513,k2=514,Dy=515,j2=516,X2=517,Ly=518,Uy=519,W2=35044,a_="300 es",qi=2e3,Qu=2001;function q2(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ju(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Y2(){const o=Ju("canvas");return o.style.display="block",o}const s_={};function r_(...o){const t="THREE."+o.shift();console.log(t,...o)}function Oy(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ut(...o){o=Oy(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Bt(...o){o=Oy(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function Ba(...o){const t=o.join(" ");t in s_||(s_[t]=!0,ut(...o))}function Z2(o,t,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const K2={[vm]:vm,[ym]:Mm,[Sm]:Sm,[Ol]:bm,[_m]:_m,[Mm]:ym,[Em]:Em,[bm]:Ol};class lr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,t);t.target=null}}}const jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xu=Math.PI/180,ip=180/Math.PI;function Il(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(jn[o&255]+jn[o>>8&255]+jn[o>>16&255]+jn[o>>24&255]+"-"+jn[t&255]+jn[t>>8&255]+"-"+jn[t>>16&15|64]+jn[t>>24&255]+"-"+jn[i&63|128]+jn[i>>8&255]+"-"+jn[i>>16&255]+jn[i>>24&255]+jn[s&255]+jn[s>>8&255]+jn[s>>16&255]+jn[s>>24&255]).toLowerCase()}function Nt(o,t,i){return Math.max(t,Math.min(i,o))}function Q2(o,t){return(o%t+t)%t}function Vh(o,t,i){return(1-i)*o+i*t}function ap(o){return Math.pow(2,Math.floor(Math.log2(o)))}function xp(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function J2(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;const i=xp(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function $2(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;const i=xp(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const Ep=class Ep{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Nt(this.x,t.x,i.x),this.y=Nt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Nt(this.x,t,i),this.y=Nt(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Nt(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Nt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-t.x,h=this.y-t.y;return this.x=u*s-h*l+t.x,this.y=u*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ep.prototype.isVector2=!0;let Dt=Ep;class _o{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,u,h,g){let p=s[l+0],m=s[l+1],v=s[l+2],x=s[l+3],S=u[h+0],T=u[h+1],E=u[h+2],C=u[h+3];if(x!==C||p!==S||m!==T||v!==E){let b=p*S+m*T+v*E+x*C;b<0&&(S=-S,T=-T,E=-E,C=-C,b=-b);let y=1-g;if(b<.9995){const A=Math.acos(b),I=Math.sin(A);y=Math.sin(y*A)/I,g=Math.sin(g*A)/I,p=p*y+S*g,m=m*y+T*g,v=v*y+E*g,x=x*y+C*g}else{p=p*y+S*g,m=m*y+T*g,v=v*y+E*g,x=x*y+C*g;const A=1/Math.sqrt(p*p+m*m+v*v+x*x);p*=A,m*=A,v*=A,x*=A}}t[i]=p,t[i+1]=m,t[i+2]=v,t[i+3]=x}static multiplyQuaternionsFlat(t,i,s,l,u,h){const g=s[l],p=s[l+1],m=s[l+2],v=s[l+3],x=u[h],S=u[h+1],T=u[h+2],E=u[h+3];return t[i]=g*E+v*x+p*T-m*S,t[i+1]=p*E+v*S+m*x-g*T,t[i+2]=m*E+v*T+g*S-p*x,t[i+3]=v*E-g*x-p*S-m*T,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,u=t._z,h=t._order,g=Math.cos,p=Math.sin,m=g(s/2),v=g(l/2),x=g(u/2),S=p(s/2),T=p(l/2),E=p(u/2);switch(h){case"XYZ":this._x=S*v*x+m*T*E,this._y=m*T*x-S*v*E,this._z=m*v*E+S*T*x,this._w=m*v*x-S*T*E;break;case"YXZ":this._x=S*v*x+m*T*E,this._y=m*T*x-S*v*E,this._z=m*v*E-S*T*x,this._w=m*v*x+S*T*E;break;case"ZXY":this._x=S*v*x-m*T*E,this._y=m*T*x+S*v*E,this._z=m*v*E+S*T*x,this._w=m*v*x-S*T*E;break;case"ZYX":this._x=S*v*x-m*T*E,this._y=m*T*x+S*v*E,this._z=m*v*E-S*T*x,this._w=m*v*x+S*T*E;break;case"YZX":this._x=S*v*x+m*T*E,this._y=m*T*x+S*v*E,this._z=m*v*E-S*T*x,this._w=m*v*x-S*T*E;break;case"XZY":this._x=S*v*x-m*T*E,this._y=m*T*x-S*v*E,this._z=m*v*E+S*T*x,this._w=m*v*x+S*T*E;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],u=i[8],h=i[1],g=i[5],p=i[9],m=i[2],v=i[6],x=i[10],S=s+g+x;if(S>0){const T=.5/Math.sqrt(S+1);this._w=.25/T,this._x=(v-p)*T,this._y=(u-m)*T,this._z=(h-l)*T}else if(s>g&&s>x){const T=2*Math.sqrt(1+s-g-x);this._w=(v-p)/T,this._x=.25*T,this._y=(l+h)/T,this._z=(u+m)/T}else if(g>x){const T=2*Math.sqrt(1+g-s-x);this._w=(u-m)/T,this._x=(l+h)/T,this._y=.25*T,this._z=(p+v)/T}else{const T=2*Math.sqrt(1+x-s-g);this._w=(h-l)/T,this._x=(u+m)/T,this._y=(p+v)/T,this._z=.25*T}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Nt(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,u=t._z,h=t._w,g=i._x,p=i._y,m=i._z,v=i._w;return this._x=s*v+h*g+l*m-u*p,this._y=l*v+h*p+u*g-s*m,this._z=u*v+h*m+s*p-l*g,this._w=h*v-s*g-l*p-u*m,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,u=t._z,h=t._w,g=this.dot(t);g<0&&(s=-s,l=-l,u=-u,h=-h,g=-g);let p=1-i;if(g<.9995){const m=Math.acos(g),v=Math.sin(m);p=Math.sin(p*m)/v,i=Math.sin(i*m)/v,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+h*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+h*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Tp=class Tp{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(o_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(o_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=t.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,u=t.x,h=t.y,g=t.z,p=t.w,m=2*(h*l-g*s),v=2*(g*i-u*l),x=2*(u*s-h*i);return this.x=i+p*m+h*x-g*v,this.y=s+p*v+g*m-u*x,this.z=l+p*x+u*v-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Nt(this.x,t.x,i.x),this.y=Nt(this.y,t.y,i.y),this.z=Nt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Nt(this.x,t,i),this.y=Nt(this.y,t,i),this.z=Nt(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Nt(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,u=t.z,h=i.x,g=i.y,p=i.z;return this.x=l*p-u*g,this.y=u*h-s*p,this.z=s*g-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return kh.copy(this).projectOnVector(t),this.sub(kh)}reflect(t){return this.sub(kh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Nt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tp.prototype.isVector3=!0;let ce=Tp;const kh=new ce,o_=new _o,Ap=class Ap{constructor(t,i,s,l,u,h,g,p,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,h,g,p,m)}set(t,i,s,l,u,h,g,p,m){const v=this.elements;return v[0]=t,v[1]=l,v[2]=g,v[3]=i,v[4]=u,v[5]=p,v[6]=s,v[7]=h,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,h=s[0],g=s[3],p=s[6],m=s[1],v=s[4],x=s[7],S=s[2],T=s[5],E=s[8],C=l[0],b=l[3],y=l[6],A=l[1],I=l[4],P=l[7],F=l[2],L=l[5],M=l[8];return u[0]=h*C+g*A+p*F,u[3]=h*b+g*I+p*L,u[6]=h*y+g*P+p*M,u[1]=m*C+v*A+x*F,u[4]=m*b+v*I+x*L,u[7]=m*y+v*P+x*M,u[2]=S*C+T*A+E*F,u[5]=S*b+T*I+E*L,u[8]=S*y+T*P+E*M,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],g=t[5],p=t[6],m=t[7],v=t[8];return i*h*v-i*g*m-s*u*v+s*g*p+l*u*m-l*h*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],g=t[5],p=t[6],m=t[7],v=t[8],x=v*h-g*m,S=g*p-v*u,T=m*u-h*p,E=i*x+s*S+l*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=x*C,t[1]=(l*m-v*s)*C,t[2]=(g*s-l*h)*C,t[3]=S*C,t[4]=(v*i-l*p)*C,t[5]=(l*u-g*i)*C,t[6]=T*C,t[7]=(s*p-m*i)*C,t[8]=(h*i-s*u)*C,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,u,h,g){const p=Math.cos(u),m=Math.sin(u);return this.set(s*p,s*m,-s*(p*h+m*g)+h+t,-l*m,l*p,-l*(-m*h+p*g)+g+i,0,0,1),this}scale(t,i){return Ba("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jh.makeScale(t,i)),this}rotate(t){return Ba("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jh.makeRotation(-t)),this}translate(t,i){return Ba("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ap.prototype.isMatrix3=!0;let ht=Ap;const jh=new ht,l_=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),c_=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eT(){const o={enabled:!0,workingColorSpace:Zu,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===qt&&(l.r=Ga(l.r),l.g=Ga(l.g),l.b=Ga(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===qt&&(l.r=mo(l.r),l.g=mo(l.g),l.b=mo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ts?Ku:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Zu]:{primaries:t,whitePoint:s,transfer:Ku,toXYZ:l_,fromXYZ:c_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:t,whitePoint:s,transfer:qt,toXYZ:l_,fromXYZ:c_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),o}const Ct=eT();function Ga(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function mo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let $r;class tT{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{$r===void 0&&($r=Ju("canvas")),$r.width=t.width,$r.height=t.height;const l=$r.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=$r}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Ju("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=Ga(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ga(i[s]/255)*255):i[s]=Ga(i[s]);return{data:i,width:t.width,height:t.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nT=0;class vp{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nT++}),this.uuid=Il(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,g=l.length;h<g;h++)l[h].isDataTexture?u.push(Xh(l[h].image)):u.push(Xh(l[h]))}else u=Xh(l);s.url=u}return i||(t.images[this.uuid]=s),s}}function Xh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?tT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}let iT=0;const Wh=new ce;class Jn extends lr{constructor(t=Jn.DEFAULT_IMAGE,i=Jn.DEFAULT_MAPPING,s=Fa,l=Fa,u=ri,h=po,g=fa,p=Di,m=Jn.DEFAULT_ANISOTROPY,v=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iT++}),this.uuid=Il(),this.name="",this.source=new vp(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=m,this.format=g,this.internalFormat=null,this.type=p,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wh).x}get height(){return this.source.getSize(Wh).y}get depth(){return this.source.getSize(Wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){ut(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ut(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==My)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tm:t.x=t.x-Math.floor(t.x);break;case Fa:t.x=t.x<0?0:1;break;case Am:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tm:t.y=t.y-Math.floor(t.y);break;case Fa:t.y=t.y<0?0:1;break;case Am:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=My;Jn.DEFAULT_ANISOTROPY=1;const wp=class wp{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const i=Nt(t.w,-1,1);this.w=2*Math.acos(i);const s=Math.sqrt(1-i*i);return s<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/s,this.y=t.y/s,this.z=t.z/s),this}setAxisAngleFromRotationMatrix(t){let i,s,l,u;const p=t.elements,m=p[0],v=p[4],x=p[8],S=p[1],T=p[5],E=p[9],C=p[2],b=p[6],y=p[10];if(Math.abs(v-S)<.01&&Math.abs(x-C)<.01&&Math.abs(E-b)<.01){if(Math.abs(v+S)<.1&&Math.abs(x+C)<.1&&Math.abs(E+b)<.1&&Math.abs(m+T+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const I=(m+1)/2,P=(T+1)/2,F=(y+1)/2,L=(v+S)/4,M=(x+C)/4,D=(E+b)/4;return I>P&&I>F?I<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(I),l=L/s,u=M/s):P>F?P<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(P),s=L/l,u=D/l):F<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(F),s=M/u,l=D/u),this.set(s,l,u,i),this}let A=Math.sqrt((b-E)*(b-E)+(x-C)*(x-C)+(S-v)*(S-v));return Math.abs(A)<.001&&(A=1),this.x=(b-E)/A,this.y=(x-C)/A,this.z=(S-v)/A,this.w=Math.acos((m+T+y-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Nt(this.x,t.x,i.x),this.y=Nt(this.y,t.y,i.y),this.z=Nt(this.z,t.z,i.z),this.w=Nt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Nt(this.x,t,i),this.y=Nt(this.y,t,i),this.z=Nt(this.z,t,i),this.w=Nt(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Nt(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wp.prototype.isVector4=!0;let on=wp;class aT extends lr{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new on(0,0,t,i),this.scissorTest=!1,this.viewport=new on(0,0,t,i),this.textures=[];const l=s.count;for(let u=0;u<l;u++)this.textures[u]=new Jn({width:t,height:i,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let u=0,h=this.textures.length;u<h;u++){const g=this.textures[u],p=g.images?g.images[0]:g.image;p.width=t,p.height=i,p.depth=s,g.isData3DTexture!==!0&&(g.isArrayTexture=p.depth>1)}const l=this._depthTexture;this.textures.length===0&&l!==null&&l.renderTarget===this&&(l.image.width=t,l.image.height=i,l.image.depth=s),this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new vp(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ha extends aT{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class Py extends Jn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=xn,this.minFilter=xn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sT extends Jn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=xn,this.minFilter=xn,this.wrapR=Fa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const ad=class ad{constructor(t,i,s,l,u,h,g,p,m,v,x,S,T,E,C,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,h,g,p,m,v,x,S,T,E,C,b)}set(t,i,s,l,u,h,g,p,m,v,x,S,T,E,C,b){const y=this.elements;return y[0]=t,y[4]=i,y[8]=s,y[12]=l,y[1]=u,y[5]=h,y[9]=g,y[13]=p,y[2]=m,y[6]=v,y[10]=x,y[14]=S,y[3]=T,y[7]=E,y[11]=C,y[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ad().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/eo.setFromMatrixColumn(t,0).length(),u=1/eo.setFromMatrixColumn(t,1).length(),h=1/eo.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,u=t.z,h=Math.cos(s),g=Math.sin(s),p=Math.cos(l),m=Math.sin(l),v=Math.cos(u),x=Math.sin(u);if(t.order==="XYZ"){const S=h*v,T=h*x,E=g*v,C=g*x;i[0]=p*v,i[4]=-p*x,i[8]=m,i[1]=T+E*m,i[5]=S-C*m,i[9]=-g*p,i[2]=C-S*m,i[6]=E+T*m,i[10]=h*p}else if(t.order==="YXZ"){const S=p*v,T=p*x,E=m*v,C=m*x;i[0]=S+C*g,i[4]=E*g-T,i[8]=h*m,i[1]=h*x,i[5]=h*v,i[9]=-g,i[2]=T*g-E,i[6]=C+S*g,i[10]=h*p}else if(t.order==="ZXY"){const S=p*v,T=p*x,E=m*v,C=m*x;i[0]=S-C*g,i[4]=-h*x,i[8]=E+T*g,i[1]=T+E*g,i[5]=h*v,i[9]=C-S*g,i[2]=-h*m,i[6]=g,i[10]=h*p}else if(t.order==="ZYX"){const S=h*v,T=h*x,E=g*v,C=g*x;i[0]=p*v,i[4]=E*m-T,i[8]=S*m+C,i[1]=p*x,i[5]=C*m+S,i[9]=T*m-E,i[2]=-m,i[6]=g*p,i[10]=h*p}else if(t.order==="YZX"){const S=h*p,T=h*m,E=g*p,C=g*m;i[0]=p*v,i[4]=C-S*x,i[8]=E*x+T,i[1]=x,i[5]=h*v,i[9]=-g*v,i[2]=-m*v,i[6]=T*x+E,i[10]=S-C*x}else if(t.order==="XZY"){const S=h*p,T=h*m,E=g*p,C=g*m;i[0]=p*v,i[4]=-x,i[8]=m*v,i[1]=S*x+C,i[5]=h*v,i[9]=T*x-E,i[2]=E*x-T,i[6]=g*v,i[10]=C*x+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rT,t,oT)}lookAt(t,i,s){const l=this.elements;return xi.subVectors(t,i),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),ys.crossVectors(s,xi),ys.lengthSq()===0&&(Math.abs(s.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),ys.crossVectors(s,xi)),ys.normalize(),ru.crossVectors(xi,ys),l[0]=ys.x,l[4]=ru.x,l[8]=xi.x,l[1]=ys.y,l[5]=ru.y,l[9]=xi.y,l[2]=ys.z,l[6]=ru.z,l[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,h=s[0],g=s[4],p=s[8],m=s[12],v=s[1],x=s[5],S=s[9],T=s[13],E=s[2],C=s[6],b=s[10],y=s[14],A=s[3],I=s[7],P=s[11],F=s[15],L=l[0],M=l[4],D=l[8],j=l[12],G=l[1],Y=l[5],ae=l[9],W=l[13],ue=l[2],oe=l[6],Z=l[10],B=l[14],$=l[3],ne=l[7],de=l[11],Ae=l[15];return u[0]=h*L+g*G+p*ue+m*$,u[4]=h*M+g*Y+p*oe+m*ne,u[8]=h*D+g*ae+p*Z+m*de,u[12]=h*j+g*W+p*B+m*Ae,u[1]=v*L+x*G+S*ue+T*$,u[5]=v*M+x*Y+S*oe+T*ne,u[9]=v*D+x*ae+S*Z+T*de,u[13]=v*j+x*W+S*B+T*Ae,u[2]=E*L+C*G+b*ue+y*$,u[6]=E*M+C*Y+b*oe+y*ne,u[10]=E*D+C*ae+b*Z+y*de,u[14]=E*j+C*W+b*B+y*Ae,u[3]=A*L+I*G+P*ue+F*$,u[7]=A*M+I*Y+P*oe+F*ne,u[11]=A*D+I*ae+P*Z+F*de,u[15]=A*j+I*W+P*B+F*Ae,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[12],h=t[1],g=t[5],p=t[9],m=t[13],v=t[2],x=t[6],S=t[10],T=t[14],E=t[3],C=t[7],b=t[11],y=t[15],A=p*T-m*S,I=g*T-m*x,P=g*S-p*x,F=h*T-m*v,L=h*S-p*v,M=h*x-g*v;return i*(C*A-b*I+y*P)-s*(E*A-b*F+y*L)+l*(E*I-C*F+y*M)-u*(E*P-C*L+b*M)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[1],h=t[5],g=t[9],p=t[2],m=t[6],v=t[10];return i*(h*v-g*m)-s*(u*v-g*p)+l*(u*m-h*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],g=t[5],p=t[6],m=t[7],v=t[8],x=t[9],S=t[10],T=t[11],E=t[12],C=t[13],b=t[14],y=t[15],A=i*g-s*h,I=i*p-l*h,P=i*m-u*h,F=s*p-l*g,L=s*m-u*g,M=l*m-u*p,D=v*C-x*E,j=v*b-S*E,G=v*y-T*E,Y=x*b-S*C,ae=x*y-T*C,W=S*y-T*b,ue=A*W-I*ae+P*Y+F*G-L*j+M*D;if(ue===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const oe=1/ue;return t[0]=(g*W-p*ae+m*Y)*oe,t[1]=(l*ae-s*W-u*Y)*oe,t[2]=(C*M-b*L+y*F)*oe,t[3]=(S*L-x*M-T*F)*oe,t[4]=(p*G-h*W-m*j)*oe,t[5]=(i*W-l*G+u*j)*oe,t[6]=(b*P-E*M-y*I)*oe,t[7]=(v*M-S*P+T*I)*oe,t[8]=(h*ae-g*G+m*D)*oe,t[9]=(s*G-i*ae-u*D)*oe,t[10]=(E*L-C*P+y*A)*oe,t[11]=(x*P-v*L-T*A)*oe,t[12]=(g*j-h*Y-p*D)*oe,t[13]=(i*Y-s*j+l*D)*oe,t[14]=(C*I-E*F-b*A)*oe,t[15]=(v*F-x*I+S*A)*oe,this}scale(t){const i=this.elements,s=t.x,l=t.y,u=t.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=t.x,g=t.y,p=t.z,m=u*h,v=u*g;return this.set(m*h+s,m*g-l*p,m*p+l*g,0,m*g+l*p,v*g+s,v*p-l*h,0,m*p-l*g,v*p+l*h,u*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,u,h){return this.set(1,s,u,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,u=i._x,h=i._y,g=i._z,p=i._w,m=u+u,v=h+h,x=g+g,S=u*m,T=u*v,E=u*x,C=h*v,b=h*x,y=g*x,A=p*m,I=p*v,P=p*x,F=s.x,L=s.y,M=s.z;return l[0]=(1-(C+y))*F,l[1]=(T+P)*F,l[2]=(E-I)*F,l[3]=0,l[4]=(T-P)*L,l[5]=(1-(S+y))*L,l[6]=(b+A)*L,l[7]=0,l[8]=(E+I)*M,l[9]=(b-A)*M,l[10]=(1-(S+C))*M,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let h=eo.set(l[0],l[1],l[2]).length();const g=eo.set(l[4],l[5],l[6]).length(),p=eo.set(l[8],l[9],l[10]).length();u<0&&(h=-h),Gi.copy(this);const m=1/h,v=1/g,x=1/p;return Gi.elements[0]*=m,Gi.elements[1]*=m,Gi.elements[2]*=m,Gi.elements[4]*=v,Gi.elements[5]*=v,Gi.elements[6]*=v,Gi.elements[8]*=x,Gi.elements[9]*=x,Gi.elements[10]*=x,i.setFromRotationMatrix(Gi),s.x=h,s.y=g,s.z=p,this}makePerspective(t,i,s,l,u,h,g=qi,p=!1){const m=this.elements,v=2*u/(i-t),x=2*u/(s-l),S=(i+t)/(i-t),T=(s+l)/(s-l);let E,C;if(p)E=u/(h-u),C=h*u/(h-u);else if(g===qi)E=-(h+u)/(h-u),C=-2*h*u/(h-u);else if(g===Qu)E=-h/(h-u),C=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+g);return m[0]=v,m[4]=0,m[8]=S,m[12]=0,m[1]=0,m[5]=x,m[9]=T,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=C,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,u,h,g=qi,p=!1){const m=this.elements,v=2/(i-t),x=2/(s-l),S=-(i+t)/(i-t),T=-(s+l)/(s-l);let E,C;if(p)E=1/(h-u),C=h/(h-u);else if(g===qi)E=-2/(h-u),C=-(h+u)/(h-u);else if(g===Qu)E=-1/(h-u),C=-u/(h-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+g);return m[0]=v,m[4]=0,m[8]=0,m[12]=S,m[1]=0,m[5]=x,m[9]=0,m[13]=T,m[2]=0,m[6]=0,m[10]=E,m[14]=C,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};ad.prototype.isMatrix4=!0;let fn=ad;const eo=new ce,Gi=new fn,rT=new ce(0,0,0),oT=new ce(1,1,1),ys=new ce,ru=new ce,xi=new ce,u_=new fn,d_=new _o;class rr{constructor(t=0,i=0,s=0,l=rr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,u=l[0],h=l[4],g=l[8],p=l[1],m=l[5],v=l[9],x=l[2],S=l[6],T=l[10];switch(i){case"XYZ":this._y=Math.asin(Nt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,T),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(S,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(g,T),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-x,u),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-x,T),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Nt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(S,T),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Nt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-x,u)):(this._x=0,this._y=Math.atan2(g,T));break;case"XZY":this._z=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,m),this._y=Math.atan2(g,u)):(this._x=Math.atan2(-v,T),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return u_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(u_,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return d_.setFromEuler(this),this.setFromQuaternion(d_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rr.DEFAULT_ORDER="XYZ";class Iy{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lT=0;const f_=new ce,to=new _o,Da=new fn,ou=new ce,Sl=new ce,cT=new ce,uT=new _o,h_=new ce(1,0,0),m_=new ce(0,1,0),p_=new ce(0,0,1),g_={type:"added"},dT={type:"removed"},no={type:"childadded",child:null},qh={type:"childremoved",child:null};let Yh=!0,Zh=!0;class Zi extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lT++}),this.uuid=Il(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zi.DEFAULT_UP.clone();const t=new ce,i=new rr,s=new _o,l=new ce(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new fn},normalMatrix:{value:new ht}}),this.matrix=new fn,this.matrixWorld=new fn,this.matrixAutoUpdate=Yh,this.matrixWorldAutoUpdate=Zh,this.matrixWorldNeedsUpdate=!1,this.layers=new Iy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return to.setFromAxisAngle(t,i),this.quaternion.multiply(to),this}rotateOnWorldAxis(t,i){return to.setFromAxisAngle(t,i),this.quaternion.premultiply(to),this}rotateX(t){return this.rotateOnAxis(h_,t)}rotateY(t){return this.rotateOnAxis(m_,t)}rotateZ(t){return this.rotateOnAxis(p_,t)}translateOnAxis(t,i){return f_.copy(t).applyQuaternion(this.quaternion),this.position.add(f_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(h_,t)}translateY(t){return this.translateOnAxis(m_,t)}translateZ(t){return this.translateOnAxis(p_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Da.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?ou.copy(t):ou.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Da.lookAt(Sl,ou,this.up):Da.lookAt(ou,Sl,this.up),this.quaternion.setFromRotationMatrix(Da),l&&(Da.extractRotation(l.matrixWorld),to.setFromRotationMatrix(Da),this.quaternion.premultiply(to.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(g_),no.child=t,this.dispatchEvent(no),no.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(dT),qh.child=t,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Da.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Da.multiply(t.parent.matrixWorld)),t.applyMatrix4(Da),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(g_),no.child=t,this.dispatchEvent(no),no.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,t,cT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,uT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1)===!0&&(s=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let h=0,g=u.length;h<g;h++)u[h].updateWorldMatrix(!1,!0,s)}return s}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,l.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(l.count=this.count),this.isInstancedMesh&&(l.type="InstancedMesh",l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(l.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(g=>({...g,boundingBox:g.boundingBox?g.boundingBox.toJSON():void 0,boundingSphere:g.boundingSphere?g.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(g=>({...g})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(g,p){return g[p.uuid]===void 0&&(g[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(t.geometries,this.geometry);const g=this.geometry.parameters;if(g!==void 0&&g.shapes!==void 0){const p=g.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const x=p[m];u(t.shapes,x)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const g=[];for(let p=0,m=this.material.length;p<m;p++)g.push(u(t.materials,this.material[p]));l.material=g}else l.material=u(t.materials,this.material);if(this.children.length>0){l.children=[];for(let g=0;g<this.children.length;g++)l.children.push(this.children[g].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let g=0;g<this.animations.length;g++){const p=this.animations[g];l.animations.push(u(t.animations,p))}}if(i){const g=h(t.geometries),p=h(t.materials),m=h(t.textures),v=h(t.images),x=h(t.shapes),S=h(t.skeletons),T=h(t.animations),E=h(t.nodes);g.length>0&&(s.geometries=g),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),x.length>0&&(s.shapes=x),S.length>0&&(s.skeletons=S),T.length>0&&(s.animations=T),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(g){const p=[];for(const m in g){const v=g[m];delete v.metadata,p.push(v)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ba('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ba('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ba('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ba('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zh=t}}Zi.DEFAULT_UP=new ce(0,1,0);class Nl extends Zi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fT={type:"move"};class Kh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ce,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ce),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ce,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ce,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,u=null,h=null;const g=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const C of t.hand.values()){const b=i.getJointPose(C,s),y=this._getHandJoint(m,C);b!==null&&(y.matrix.fromArray(b.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=b.radius),y.visible=b!==null}const v=m.joints["index-finger-tip"],x=m.joints["thumb-tip"],S=v.position.distanceTo(x.position),T=.02,E=.005;m.inputState.pinching&&S>T+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&S<=T-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));g!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(g.matrix.fromArray(l.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,l.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(l.linearVelocity)):g.hasLinearVelocity=!1,l.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(l.angularVelocity)):g.hasAngularVelocity=!1,this.dispatchEvent(fT)))}return g!==null&&(g.visible=l!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new Nl;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const zy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function Qh(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Pt{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ct.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Ct.workingColorSpace){return this.r=t,this.g=i,this.b=s,Ct.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Ct.workingColorSpace){if(t=Q2(t,1),i=Nt(i,0,1),s=Nt(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=Qh(h,u,t+1/3),this.g=Qh(h,u,t),this.b=Qh(h,u,t-1/3)}return Ct.colorSpaceToWorking(this,l),this}setStyle(t,i=Ci){function s(u){u!==void 0&&parseFloat(u)<1&&ut("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const h=l[1],g=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(g))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(g))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(g))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:ut("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Ci){const s=zy[t.toLowerCase()];return s!==void 0?this.setHex(s,i):ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ga(t.r),this.g=Ga(t.g),this.b=Ga(t.b),this}copyLinearToSRGB(t){return this.r=mo(t.r),this.g=mo(t.g),this.b=mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ci){return Ct.workingToColorSpace(Xn.copy(this),t),Math.round(Nt(Xn.r*255,0,255))*65536+Math.round(Nt(Xn.g*255,0,255))*256+Math.round(Nt(Xn.b*255,0,255))}getHexString(t=Ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ct.workingColorSpace){Ct.workingToColorSpace(Xn.copy(this),i);const s=Xn.r,l=Xn.g,u=Xn.b,h=Math.max(s,l,u),g=Math.min(s,l,u);let p,m;const v=(g+h)/2;if(g===h)p=0,m=0;else{const x=h-g;switch(m=v<=.5?x/(h+g):x/(2-h-g),h){case s:p=(l-u)/x+(l<u?6:0);break;case l:p=(u-s)/x+2;break;case u:p=(s-l)/x+4;break}p/=6}return t.h=p,t.s=m,t.l=v,t}getRGB(t,i=Ct.workingColorSpace){return Ct.workingToColorSpace(Xn.copy(this),i),t.r=Xn.r,t.g=Xn.g,t.b=Xn.b,t}getStyle(t=Ci){Ct.workingToColorSpace(Xn.copy(this),t);const i=Xn.r,s=Xn.g,l=Xn.b;return t!==Ci?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+i,Vi.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Vi),t.getHSL(Qs),Vi.s===0&&(Vi.h=Qs.h),Qs.s===0&&(Qs.h=Vi.h);const s=Vh(Vi.h,Qs.h,i),l=Vh(Vi.s,Qs.s,i),u=Vh(Vi.l,Qs.l,i);return this.setHSL(s,l,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,u=t.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new Pt;Pt.NAMES=zy;class hT extends Zi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rr,this.environmentIntensity=1,this.environmentRotation=new rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const ki=new ce,La=new ce,Jh=new ce,Ua=new ce,io=new ce,ao=new ce,x_=new ce,$h=new ce,em=new ce,tm=new ce,nm=new on,im=new on,am=new on;class za{constructor(t=new ce,i=new ce,s=new ce){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),ki.subVectors(t,i),l.cross(ki);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(t,i,s,l,u){ki.subVectors(l,i),La.subVectors(s,i),Jh.subVectors(t,i);const h=ki.dot(ki),g=ki.dot(La),p=ki.dot(Jh),m=La.dot(La),v=La.dot(Jh),x=h*m-g*g;if(x===0)return u.set(0,0,0),null;const S=1/x,T=(m*p-g*v)*S,E=(h*v-g*p)*S;return u.set(1-T-E,E,T)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Ua)===null?!1:Ua.x>=0&&Ua.y>=0&&Ua.x+Ua.y<=1}static getInterpolation(t,i,s,l,u,h,g,p){return this.getBarycoord(t,i,s,l,Ua)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Ua.x),p.addScaledVector(h,Ua.y),p.addScaledVector(g,Ua.z),p)}static getInterpolatedAttribute(t,i,s,l,u,h){return nm.setScalar(0),im.setScalar(0),am.setScalar(0),nm.fromBufferAttribute(t,i),im.fromBufferAttribute(t,s),am.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(nm,u.x),h.addScaledVector(im,u.y),h.addScaledVector(am,u.z),h}static isFrontFacing(t,i,s,l){return ki.subVectors(s,i),La.subVectors(t,i),ki.cross(La).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),La.subVectors(this.a,this.b),ki.cross(La).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return za.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return za.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,u){return za.getInterpolation(t,this.a,this.b,this.c,i,s,l,u)}containsPoint(t){return za.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return za.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,u=this.c;let h,g;io.subVectors(l,s),ao.subVectors(u,s),$h.subVectors(t,s);const p=io.dot($h),m=ao.dot($h);if(p<=0&&m<=0)return i.copy(s);em.subVectors(t,l);const v=io.dot(em),x=ao.dot(em);if(v>=0&&x<=v)return i.copy(l);const S=p*x-v*m;if(S<=0&&p>=0&&v<=0&&p-v>0)return h=p/(p-v),i.copy(s).addScaledVector(io,h);tm.subVectors(t,u);const T=io.dot(tm),E=ao.dot(tm);if(E>=0&&T<=E)return i.copy(u);const C=T*m-p*E;if(C<=0&&m>=0&&E<=0)return g=m/(m-E),i.copy(s).addScaledVector(ao,g);const b=v*E-T*x;if(b<=0&&x-v>=0&&T-E>=0)return x_.subVectors(u,l),g=(x-v)/(x-v+(T-E)),i.copy(l).addScaledVector(x_,g);const y=1/(b+C+S);return h=C*y,g=S*y,i.copy(s).addScaledVector(io,h).addScaledVector(ao,g)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class zl{constructor(t=new ce(1/0,1/0,1/0),i=new ce(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(ji.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(ji.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=ji.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let h=0,g=u.count;h<g;h++)t.isMesh===!0?t.getVertexPosition(h,ji):ji.fromBufferAttribute(u,h),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lu.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),lu.copy(s.boundingBox)),lu.applyMatrix4(t.matrixWorld),this.union(lu)}const l=t.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(bl),cu.subVectors(this.max,bl),so.subVectors(t.a,bl),ro.subVectors(t.b,bl),oo.subVectors(t.c,bl),!sm(mT,so,ro,oo,cu)))return!1;Ss.subVectors(ro,so),bs.subVectors(oo,ro),Js.subVectors(so,oo);let i=[0,-Ss.z,Ss.y,0,-bs.z,bs.y,0,-Js.z,Js.y,Ss.z,0,-Ss.x,bs.z,0,-bs.x,Js.z,0,-Js.x,-Ss.y,Ss.x,0,-bs.y,bs.x,0,-Js.y,Js.x,0];return sm(i,so,ro,oo,cu)?(uu.crossVectors(Ss,bs),i=[uu.x,uu.y,uu.z],sm(i,so,ro,oo,cu)):!1}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Oa=[new ce,new ce,new ce,new ce,new ce,new ce,new ce,new ce],ji=new ce,lu=new zl,so=new ce,ro=new ce,oo=new ce,Ss=new ce,bs=new ce,Js=new ce,bl=new ce,cu=new ce,uu=new ce,$s=new ce,mT=[1,0,0,0,1,0,0,0,1];function sm(o,t,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){$s.fromArray(o,u);const g=l.x*Math.abs($s.x)+l.y*Math.abs($s.y)+l.z*Math.abs($s.z),p=t.dot($s),m=i.dot($s),v=s.dot($s);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>g)return!1}return!0}const Mn=new ce,du=new Dt;let pT=0;class Va extends lr{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pT++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=W2,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=t!==void 0?xp(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)du.fromBufferAttribute(this,i),du.applyMatrix3(t),this.setXY(i,du.x,du.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Mn.fromBufferAttribute(this,i),Mn.applyMatrix3(t),this.setXYZ(i,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)Mn.fromBufferAttribute(this,i),Mn.applyMatrix4(t),this.setXYZ(i,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Mn.fromBufferAttribute(this,i),Mn.applyNormalMatrix(t),this.setXYZ(i,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Mn.fromBufferAttribute(this,i),Mn.transformDirection(t),this.setXYZ(i,Mn.x,Mn.y,Mn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,u){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):J2(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):$2(t,this.array)}}class Fy extends Va{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class By extends Va{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class $n extends Va{constructor(t,i,s){super(new Float32Array(t),i,s)}}const gT=new zl,Ml=new ce,rm=new ce;class Fl{constructor(t=new ce,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):gT.setFromPoints(t).getCenter(s);let l=0;for(let u=0,h=t.length;u<h;u++)l=Math.max(l,s.distanceToSquared(t[u]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ml.subVectors(t,this.center);const i=Ml.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ml,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rm.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ml.copy(t.center).add(rm)),this.expandByPoint(Ml.copy(t.center).sub(rm))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let xT=0;const Ri=new fn,om=new Zi,lo=new ce,vi=new zl,El=new zl,oa=new ce,fu=new ce,hu=new ce;class Li extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xT++}),this.uuid=Il(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(q2(t)?By:Fy)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new ht().getNormalMatrix(t);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,i,s){return Ri.makeTranslation(t,i,s),this.applyMatrix4(Ri),this}scale(t,i,s){return Ri.makeScale(t,i,s),this.applyMatrix4(Ri),this}lookAt(t){return om.lookAt(t),om.updateMatrix(),this.applyMatrix4(om.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=t.length;l<u;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new $n(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const u=t[l];i.setXYZ(l,u.x,u.y,u.z||0)}t.length>i.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zl);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ce(-1/0,-1/0,-1/0),new ce(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];vi.setFromBufferAttribute(u),this.morphTargetsRelative?(fu.addVectors(this.boundingBox.min,vi.min),hu.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(fu),this.boundingBox.expandByPoint(hu)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fl);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ce,1/0);return}if(t){const s=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),i)for(let u=0,h=i.length;u<h;u++){const g=i[u];El.setFromBufferAttribute(g),this.morphTargetsRelative?(fu.addVectors(vi.min,El.min),hu.addVectors(vi.max,El.max),vi.expandByPoint(fu),vi.expandByPoint(hu)):(vi.expandByPoint(El.min),vi.expandByPoint(El.max))}vi.getCenter(s);let l=0;for(let u=0,h=t.count;u<h;u++)oa.fromBufferAttribute(t,u),l=Math.max(l,s.distanceToSquared(oa));if(i)for(let u=0,h=i.length;u<h;u++){const g=i[u],p=this.morphTargetsRelative;for(let m=0,v=g.count;m<v;m++)oa.fromBufferAttribute(g,m),p&&(lo.fromBufferAttribute(t,m),oa.add(lo)),l=Math.max(l,s.distanceToSquared(oa))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new Va(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const g=[],p=[],m=new Uint8Array(s.count);for(let j=0;j<s.count;j++)g[j]=new ce,p[j]=new ce;const v=new ce,x=new ce,S=new ce,T=new Dt,E=new Dt,C=new Dt,b=new ce,y=new ce;function A(j,G,Y){m[j]=m[G]=m[Y]=1,v.fromBufferAttribute(s,j),x.fromBufferAttribute(s,G),S.fromBufferAttribute(s,Y),T.fromBufferAttribute(u,j),E.fromBufferAttribute(u,G),C.fromBufferAttribute(u,Y),x.sub(v),S.sub(v),E.sub(T),C.sub(T);const ae=1/(E.x*C.y-C.x*E.y);isFinite(ae)&&(b.copy(x).multiplyScalar(C.y).addScaledVector(S,-E.y).multiplyScalar(ae),y.copy(S).multiplyScalar(E.x).addScaledVector(x,-C.x).multiplyScalar(ae),g[j].add(b),g[G].add(b),g[Y].add(b),p[j].add(y),p[G].add(y),p[Y].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let j=0,G=I.length;j<G;++j){const Y=I[j],ae=Y.start,W=Y.count;for(let ue=ae,oe=Math.min(t.count,ae+W);ue<oe;ue+=3)A(t.getX(ue+0),t.getX(ue+1),t.getX(ue+2))}const P=new ce,F=new ce,L=new ce,M=new ce;function D(j){L.fromBufferAttribute(l,j),M.copy(L);const G=g[j];P.copy(G),P.sub(L.multiplyScalar(L.dot(G))).normalize(),P.lengthSq()===0&&(Math.abs(M.x)<.9?P.set(1,0,0):P.set(0,1,0),P.crossVectors(M,P).normalize()),F.crossVectors(M,G);const ae=F.dot(p[j])<0?-1:1;h.setXYZW(j,P.x,P.y,P.z,ae)}for(let j=0,G=s.count;j<G;++j)m[j]&&D(j);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Va(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,T=s.count;S<T;S++)s.setXYZ(S,0,0,0);const l=new ce,u=new ce,h=new ce,g=new ce,p=new ce,m=new ce,v=new ce,x=new ce;if(t)for(let S=0,T=t.count;S<T;S+=3){const E=t.getX(S+0),C=t.getX(S+1),b=t.getX(S+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),v.subVectors(h,u),x.subVectors(l,u),v.cross(x),g.fromBufferAttribute(s,E),p.fromBufferAttribute(s,C),m.fromBufferAttribute(s,b),g.add(v),p.add(v),m.add(v),s.setXYZ(E,g.x,g.y,g.z),s.setXYZ(C,p.x,p.y,p.z),s.setXYZ(b,m.x,m.y,m.z)}else for(let S=0,T=i.count;S<T;S+=3)l.fromBufferAttribute(i,S+0),u.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,u),x.subVectors(l,u),v.cross(x),s.setXYZ(S+0,v.x,v.y,v.z),s.setXYZ(S+1,v.x,v.y,v.z),s.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)oa.fromBufferAttribute(t,i),oa.normalize(),t.setXYZ(i,oa.x,oa.y,oa.z)}toNonIndexed(){function t(g,p){const m=g.array,v=g.itemSize,x=g.normalized,S=new m.constructor(p.length*v);let T=0,E=0;for(let C=0,b=p.length;C<b;C++){g.isInterleavedBufferAttribute?T=p[C]*g.data.stride+g.offset:T=p[C]*v;for(let y=0;y<v;y++)S[E++]=m[T++]}return new Va(S,v,x)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Li,s=this.index.array,l=this.attributes;for(const g in l){const p=l[g],m=t(p,s);i.setAttribute(g,m)}const u=this.morphAttributes;for(const g in u){const p=[],m=u[g];for(let v=0,x=m.length;v<x;v++){const S=m[v],T=t(S,s);p.push(T)}i.morphAttributes[g]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let g=0,p=h.length;g<p;g++){const m=h[g];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let x=0,S=m.length;x<S;x++){const T=m[x];v.push(T.toJSON(t.data))}v.length>0&&(l[p]=v,u=!0)}u&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const g=this.boundingSphere;return g!==null&&(t.data.boundingSphere=g.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const u=t.morphAttributes;for(const m in u){const v=[],x=u[m];for(let S=0,T=x.length;S<T;S++)v.push(x[S].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,v=h.length;m<v;m++){const x=h[m];this.addGroup(x.start,x.count,x.materialIndex)}const g=t.boundingBox;g!==null&&(this.boundingBox=g.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lm=new ce,vT=new ce,_T=new ht;class Es{constructor(t=new ce(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=lm.subVectors(s,i).cross(vT.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(lm),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const h=-(t.start.dot(this.normal)+this.constant)/u;return s===!0&&(h<0||h>1)?null:i.copy(t.start).addScaledVector(l,h)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||_T.getNormalMatrix(t),l=this.coplanarPoint(lm).applyMatrix4(t),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let yT=0;class yo extends lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yT++}),this.uuid=Il(),this.name="",this.type="Material",this.blending=Cl,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hy,this.blendDst=my,this.blendEquation=fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Ol,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=H2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gh,this.stencilZFail=Gh,this.stencilZPass=Gh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){ut(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ut(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const g in u){const p=u[g];delete p.metadata,h.push(p)}return h}if(i){const u=l(t.textures),h=l(t.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new Es().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Dt().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Pa=new ce,cm=new ce,mu=new ce,pu=new ce;class _p{constructor(t=new ce,i=new ce(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pa)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Pa.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Pa.copy(this.origin).addScaledVector(this.direction,i),Pa.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){cm.copy(t).add(i).multiplyScalar(.5),mu.copy(i).sub(t).normalize(),pu.copy(this.origin).sub(cm);const u=t.distanceTo(i)*.5,h=-this.direction.dot(mu),g=pu.dot(this.direction),p=-pu.dot(mu),m=pu.lengthSq(),v=Math.abs(1-h*h);let x,S,T,E;if(v>0)if(x=h*p-g,S=h*g-p,E=u*v,x>=0)if(S>=-E)if(S<=E){const C=1/v;x*=C,S*=C,T=x*(x+h*S+2*g)+S*(h*x+S+2*p)+m}else S=u,x=Math.max(0,-(h*S+g)),T=-x*x+S*(S+2*p)+m;else S=-u,x=Math.max(0,-(h*S+g)),T=-x*x+S*(S+2*p)+m;else S<=-E?(x=Math.max(0,-(-h*u+g)),S=x>0?-u:Math.min(Math.max(-u,-p),u),T=-x*x+S*(S+2*p)+m):S<=E?(x=0,S=Math.min(Math.max(-u,-p),u),T=S*(S+2*p)+m):(x=Math.max(0,-(h*u+g)),S=x>0?u:Math.min(Math.max(-u,-p),u),T=-x*x+S*(S+2*p)+m);else S=h>0?-u:u,x=Math.max(0,-(h*S+g)),T=-x*x+S*(S+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,x),l&&l.copy(cm).addScaledVector(mu,S),T}intersectSphere(t,i){if(t.radius<0)return null;Pa.subVectors(t.center,this.origin);const s=Pa.dot(this.direction),l=Pa.dot(Pa)-s*s,u=t.radius*t.radius;if(l>u)return null;const h=Math.sqrt(u-l),g=s-h,p=s+h;return p<0?null:g<0?this.at(p,i):this.at(g,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,u,h,g,p;const m=1/this.direction.x,v=1/this.direction.y,x=1/this.direction.z,S=this.origin;return m>=0?(s=(t.min.x-S.x)*m,l=(t.max.x-S.x)*m):(s=(t.max.x-S.x)*m,l=(t.min.x-S.x)*m),v>=0?(u=(t.min.y-S.y)*v,h=(t.max.y-S.y)*v):(u=(t.max.y-S.y)*v,h=(t.min.y-S.y)*v),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),x>=0?(g=(t.min.z-S.z)*x,p=(t.max.z-S.z)*x):(g=(t.max.z-S.z)*x,p=(t.min.z-S.z)*x),s>p||g>l)||((g>s||s!==s)&&(s=g),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Pa)!==null}intersectTriangle(t,i,s,l,u){const h=this.origin,g=this.direction,p=g.x,m=g.y,v=g.z,x=t.x-h.x,S=t.y-h.y,T=t.z-h.z,E=i.x-h.x,C=i.y-h.y,b=i.z-h.z,y=s.x-h.x,A=s.y-h.y,I=s.z-h.z,P=Math.abs(p),F=Math.abs(m),L=Math.abs(v);let M,D,j,G,Y,ae,W,ue,oe,Z,B,$;if(P>=F&&P>=L?(j=p,ae=x,oe=E,$=y,p>=0?(M=m,D=v,G=S,Y=T,W=C,ue=b,Z=A,B=I):(M=v,D=m,G=T,Y=S,W=b,ue=C,Z=I,B=A)):F>=L?(j=m,ae=S,oe=C,$=A,m>=0?(M=v,D=p,G=T,Y=x,W=b,ue=E,Z=I,B=y):(M=p,D=v,G=x,Y=T,W=E,ue=b,Z=y,B=I)):(j=v,ae=T,oe=b,$=I,v>=0?(M=p,D=m,G=x,Y=S,W=E,ue=C,Z=y,B=A):(M=m,D=p,G=S,Y=x,W=C,ue=E,Z=A,B=y)),j===0)return null;const ne=M/j,de=D/j,Ae=1/j,ke=G-ne*ae,ft=Y-de*ae,U=W-ne*oe,J=ue-de*oe,_e=Z-ne*$,Me=B-de*$,be=_e*J-Me*U,He=ke*Me-ft*_e,at=U*ft-J*ke;if(l){if(be<0||He<0||at<0)return null}else if((be<0||He<0||at<0)&&(be>0||He>0||at>0))return null;const Se=be+He+at;if(Se===0)return null;const Ge=Ae*(be*ae+He*oe+at*$);return(Se>0?Ge<0:Ge>0)?null:this.at(Ge/Se,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Hy extends yo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.combine=py,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const v_=new fn,er=new _p,gu=new Fl,__=new ce,xu=new ce,vu=new ce,_u=new ce,y_=new ce,S_=new ce,b_=new ce,yu=new Dt,Su=new Dt,bu=new Dt,um=new on,Mu=new on,M_=new ce,Eu=new ce;class Ns extends Zi{constructor(t=new Li,i=new Hy){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const g=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[g]=u}}}}getVertexPosition(t,i){return this.getVertexAttribute("position",t,i)}getVertexAttribute(t,i,s){const l=this.geometry,u=l.attributes[t],h=l.morphAttributes[t],g=l.morphTargetsRelative;s.fromBufferAttribute(u,i);const p=this.morphTargetInfluences;if(h&&p){Mu.setScalar(0);for(let m=0,v=h.length;m<v;m++){const x=p[m];x!==0&&(um.fromBufferAttribute(h[m],i),g?Mu.addScaledVector(um,x):Mu.addScaledVector(um.sub(s),x))}s.add(Mu)}return s}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),gu.copy(s.boundingSphere),gu.applyMatrix4(u),er.copy(t.ray).recast(t.near),!(gu.containsPoint(er.origin)===!1&&(er.intersectSphere(gu,__)===null||er.origin.distanceToSquared(__)>(t.far-t.near)**2))&&(v_.copy(u).invert(),er.copy(t.ray).applyMatrix4(v_),!(s.boundingBox!==null&&er.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,er)))}_computeIntersections(t,i,s){let l;const u=this.geometry,h=this.material,g=u.index,p=u.attributes.position,m=u.attributes.uv,v=u.attributes.uv1,x=u.attributes.normal,S=u.groups,T=u.drawRange;if(g!==null)if(Array.isArray(h))for(let E=0,C=S.length;E<C;E++){const b=S[E],y=h[b.materialIndex],A=Math.max(b.start,T.start),I=Math.min(g.count,Math.min(b.start+b.count,T.start+T.count));for(let P=A,F=I;P<F;P+=3){const L=g.getX(P),M=g.getX(P+1),D=g.getX(P+2);l=Tu(this,y,t,s,m,v,x,L,M,D),l&&(l.faceIndex=Math.floor(P/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const E=Math.max(0,T.start),C=Math.min(g.count,T.start+T.count);for(let b=E,y=C;b<y;b+=3){const A=g.getX(b),I=g.getX(b+1),P=g.getX(b+2);l=Tu(this,h,t,s,m,v,x,A,I,P),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,C=S.length;E<C;E++){const b=S[E],y=h[b.materialIndex],A=Math.max(b.start,T.start),I=Math.min(p.count,Math.min(b.start+b.count,T.start+T.count));for(let P=A,F=I;P<F;P+=3){const L=P,M=P+1,D=P+2;l=Tu(this,y,t,s,m,v,x,L,M,D),l&&(l.faceIndex=Math.floor(P/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const E=Math.max(0,T.start),C=Math.min(p.count,T.start+T.count);for(let b=E,y=C;b<y;b+=3){const A=b,I=b+1,P=b+2;l=Tu(this,h,t,s,m,v,x,A,I,P),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}}}function ST(o,t,i,s,l,u,h,g){let p;if(t.side===oi?p=s.intersectTriangle(h,u,l,!0,g):p=s.intersectTriangle(l,u,h,t.side===ir,g),p===null)return null;Eu.copy(g),Eu.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Eu);return m<i.near||m>i.far?null:{distance:m,point:Eu.clone(),object:o}}function Tu(o,t,i,s,l,u,h,g,p,m){o.getVertexAttribute("position",g,xu),o.getVertexAttribute("position",p,vu),o.getVertexAttribute("position",m,_u);const v=ST(o,t,i,s,xu,vu,_u,M_);if(v){const x=new ce;za.getBarycoord(M_,xu,vu,_u,x),l&&(o.getVertexAttribute("uv",g,yu),o.getVertexAttribute("uv",p,Su),o.getVertexAttribute("uv",m,bu),v.uv=new Dt().addScaledVector(yu,x.x).addScaledVector(Su,x.y).addScaledVector(bu,x.z)),u&&(o.getVertexAttribute("uv1",g,yu),o.getVertexAttribute("uv1",p,Su),o.getVertexAttribute("uv1",m,bu),v.uv1=new Dt().addScaledVector(yu,x.x).addScaledVector(Su,x.y).addScaledVector(bu,x.z)),h&&(o.getVertexAttribute("normal",g,y_),o.getVertexAttribute("normal",p,S_),o.getVertexAttribute("normal",m,b_),v.normal=new ce().addScaledVector(y_,x.x).addScaledVector(S_,x.y).addScaledVector(b_,x.z),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const S={a:g,b:p,c:m,normal:new ce,materialIndex:0};za.getNormal(xu,vu,_u,S.normal),v.face=S,v.barycoord=x}return v}class bT extends Jn{constructor(t=null,i=1,s=1,l,u,h,g,p,m=xn,v=xn,x,S){super(null,h,g,p,m,v,l,u,x,S),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const tr=new Fl,MT=new Dt(.5,.5),Au=new ce;class $u{constructor(t=new Es,i=new Es,s=new Es,l=new Es,u=new Es,h=new Es){this.planes=[t,i,s,l,u,h]}set(t,i,s,l,u,h){const g=this.planes;return g[0].copy(t),g[1].copy(i),g[2].copy(s),g[3].copy(l),g[4].copy(u),g[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=qi,s=!1){const l=this.planes,u=t.elements,h=u[0],g=u[1],p=u[2],m=u[3],v=u[4],x=u[5],S=u[6],T=u[7],E=u[8],C=u[9],b=u[10],y=u[11],A=u[12],I=u[13],P=u[14],F=u[15];if(l[0].setComponents(m-h,T-v,y-E,F-A).normalize(),l[1].setComponents(m+h,T+v,y+E,F+A).normalize(),l[2].setComponents(m+g,T+x,y+C,F+I).normalize(),l[3].setComponents(m-g,T-x,y-C,F-I).normalize(),s)l[4].setComponents(p,S,b,P).normalize(),l[5].setComponents(m-p,T-S,y-b,F-P).normalize();else if(l[4].setComponents(m-p,T-S,y-b,F-P).normalize(),i===qi)l[5].setComponents(m+p,T+S,y+b,F+P).normalize();else if(i===Qu)l[5].setComponents(p,S,b,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),tr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){tr.center.set(0,0,0);const i=MT.distanceTo(t.center);return tr.radius=.7071067811865476+i,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Au.x=l.normal.x>0?t.max.x:t.min.x,Au.y=l.normal.y>0?t.max.y:t.min.y,Au.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Au)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const E_=new fn;class yp{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];E_.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[l]===void 0&&(s[l]=new $u),s[l].setFromProjectionMatrix(E_,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new $u),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new yp().copy(this)}}class Gy extends yo{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ed=new ce,td=new ce,T_=new fn,Tl=new _p,wu=new Fl,dm=new ce,A_=new ce;class ET extends Zi{constructor(t=new Li,i=new Gy){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,u=i.count;l<u;l++)ed.fromBufferAttribute(i,l-1),td.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=ed.distanceTo(td);t.setAttribute("lineDistance",new $n(s,1))}else ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,u=t.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),wu.copy(s.boundingSphere),wu.applyMatrix4(l),wu.radius+=u,t.ray.intersectsSphere(wu)===!1)return;T_.copy(l).invert(),Tl.copy(t.ray).applyMatrix4(T_);const g=u/l.getMaxScaleOnAxis(),p=g*g,m=this.isLineSegments?2:1,v=s.index,S=s.attributes.position;if(v!==null){const T=Math.max(0,h.start),E=Math.min(v.count,h.start+h.count);for(let C=T,b=E-1;C<b;C+=m){const y=v.getX(C),A=v.getX(C+1),I=Nu(this,t,Tl,p,y,A,C);I&&i.push(I)}if(this.isLineLoop){const C=v.getX(E-1),b=v.getX(T),y=Nu(this,t,Tl,p,C,b,E-1);y&&i.push(y)}}else{const T=Math.max(0,h.start),E=Math.min(S.count,h.start+h.count);for(let C=T,b=E-1;C<b;C+=m){const y=Nu(this,t,Tl,p,C,C+1,C);y&&i.push(y)}if(this.isLineLoop){const C=Nu(this,t,Tl,p,E-1,T,E-1);C&&i.push(C)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const g=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[g]=u}}}}}function Nu(o,t,i,s,l,u,h){const g=o.geometry.attributes.position;if(ed.fromBufferAttribute(g,l),td.fromBufferAttribute(g,u),i.distanceSqToSegment(ed,td,dm,A_)>s)return;dm.applyMatrix4(o.matrixWorld);const m=t.ray.origin.distanceTo(dm);if(!(m<t.near||m>t.far))return{distance:m,point:A_.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const w_=new ce,N_=new ce;class TT extends ET{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let l=0,u=i.count;l<u;l+=2)w_.fromBufferAttribute(i,l),N_.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+w_.distanceTo(N_);t.setAttribute("lineDistance",new $n(s,1))}else ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vy extends yo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const R_=new fn,sp=new _p,Ru=new Fl,Cu=new ce;class AT extends Zi{constructor(t=new Li,i=new Vy){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,u=t.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ru.copy(s.boundingSphere),Ru.applyMatrix4(l),Ru.radius+=u,t.ray.intersectsSphere(Ru)===!1)return;R_.copy(l).invert(),sp.copy(t.ray).applyMatrix4(R_);const g=u/l.getMaxScaleOnAxis(),p=g*g,m=s.index,x=s.attributes.position;if(m!==null){const S=Math.max(0,h.start),T=Math.min(m.count,h.start+h.count);for(let E=S,C=T;E<C;E++){const b=m.getX(E);Cu.fromBufferAttribute(x,b),C_(Cu,b,p,l,t,i,this)}}else{const S=Math.max(0,h.start),T=Math.min(x.count,h.start+h.count);for(let E=S,C=T;E<C;E++)Cu.fromBufferAttribute(x,E),C_(Cu,E,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const g=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[g]=u}}}}}function C_(o,t,i,s,l,u,h){const g=sp.distanceSqToPoint(o);if(g<i){const p=new ce;sp.closestPointToPoint(o,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;u.push({distance:m,distanceToRay:Math.sqrt(g),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:h})}}class ky extends Jn{constructor(t=[],i=ws,s,l,u,h,g,p,m,v){super(t,i,s,l,u,h,g,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xo extends Jn{constructor(t,i,s=ma,l,u,h,g=xn,p=xn,m,v=ka,x=1){if(v!==ka&&v!==Ia)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:t,height:i,depth:x};super(S,l,u,h,g,p,v,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vp(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class jy extends xo{constructor(t,i=ma,s=ws,l,u,h=xn,g=xn,p,m=ka){const v={width:t,height:t,depth:1},x=[v,v,v,v,v,v];super(t,t,i,s,l,u,h,g,p,m),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Xy extends Jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class So extends Li{constructor(t=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const g=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const p=[],m=[],v=[],x=[];let S=0,T=0;E("z","y","x",-1,-1,s,i,t,h,u,0),E("z","y","x",1,-1,s,i,-t,h,u,1),E("x","z","y",1,1,t,s,i,l,h,2),E("x","z","y",1,-1,t,s,-i,l,h,3),E("x","y","z",1,-1,t,i,s,l,u,4),E("x","y","z",-1,-1,t,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new $n(m,3)),this.setAttribute("normal",new $n(v,3)),this.setAttribute("uv",new $n(x,2));function E(C,b,y,A,I,P,F,L,M,D,j){const G=P/M,Y=F/D,ae=P/2,W=F/2,ue=L/2,oe=M+1,Z=D+1;let B=0,$=0;const ne=new ce;for(let de=0;de<Z;de++){const Ae=de*Y-W;for(let ke=0;ke<oe;ke++){const ft=ke*G-ae;ne[C]=ft*A,ne[b]=Ae*I,ne[y]=ue,m.push(ne.x,ne.y,ne.z),ne[C]=0,ne[b]=0,ne[y]=L>0?1:-1,v.push(ne.x,ne.y,ne.z),x.push(ke/M),x.push(1-de/D),B+=1}}for(let de=0;de<D;de++)for(let Ae=0;Ae<M;Ae++){const ke=S+Ae+oe*de,ft=S+Ae+oe*(de+1),U=S+(Ae+1)+oe*(de+1),J=S+(Ae+1)+oe*de;p.push(ke,ft,J),p.push(ft,U,J),$+=6}g.addGroup(T,$,j),T+=$,S+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new So(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}const Du=new ce,Lu=new ce,fm=new ce,Uu=new za;class wT extends Li{constructor(t=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:i},t!==null){const l=Math.pow(10,4),u=Math.cos(Xu*i),h=t.getIndex(),g=t.getAttribute("position"),p=h?h.count:g.count,m=[0,0,0],v=["a","b","c"],x=new Array(3),S=new Map,T=[];for(let E=0;E<p;E+=3){h?(m[0]=h.getX(E),m[1]=h.getX(E+1),m[2]=h.getX(E+2)):(m[0]=E,m[1]=E+1,m[2]=E+2);const{a:C,b,c:y}=Uu;if(C.fromBufferAttribute(g,m[0]),b.fromBufferAttribute(g,m[1]),y.fromBufferAttribute(g,m[2]),Uu.getNormal(fm),x[0]=`${Math.round(C.x*l)},${Math.round(C.y*l)},${Math.round(C.z*l)}`,x[1]=`${Math.round(b.x*l)},${Math.round(b.y*l)},${Math.round(b.z*l)}`,x[2]=`${Math.round(y.x*l)},${Math.round(y.y*l)},${Math.round(y.z*l)}`,!(x[0]===x[1]||x[1]===x[2]||x[2]===x[0]))for(let A=0;A<3;A++){const I=(A+1)%3,P=x[A],F=x[I],L=Uu[v[A]],M=Uu[v[I]],D=`${P}_${F}`,j=`${F}_${P}`,G=S.get(j);G?(fm.dot(G.normal)<=u&&(T.push(L.x,L.y,L.z),T.push(M.x,M.y,M.z)),S.set(j,null)):S.has(D)||S.set(D,{index0:m[A],index1:m[I],normal:fm.clone()})}}for(const E of S.values())if(E){const{index0:C,index1:b}=E;Du.fromBufferAttribute(g,C),Lu.fromBufferAttribute(g,b),T.push(Du.x,Du.y,Du.z),T.push(Lu.x,Lu.y,Lu.z)}this.setAttribute("position",new $n(T,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class rd extends Li{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const u=t/2,h=i/2,g=Math.floor(s),p=Math.floor(l),m=g+1,v=p+1,x=t/g,S=i/p,T=[],E=[],C=[],b=[];for(let y=0;y<v;y++){const A=y*S-h;for(let I=0;I<m;I++){const P=I*x-u;E.push(P,-A,0),C.push(0,0,1),b.push(I/g),b.push(1-y/p)}}for(let y=0;y<p;y++)for(let A=0;A<g;A++){const I=A+m*y,P=A+m*(y+1),F=A+1+m*(y+1),L=A+1+m*y;T.push(I,P,L),T.push(P,F,L)}this.setIndex(T),this.setAttribute("position",new $n(E,3)),this.setAttribute("normal",new $n(C,3)),this.setAttribute("uv",new $n(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rd(t.width,t.height,t.widthSegments,t.heightSegments)}}class Sp extends Li{constructor(t=.5,i=1,s=32,l=1,u=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:u,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const g=[],p=[],m=[],v=[];let x=t;const S=(i-t)/l,T=new ce,E=new Dt;for(let C=0;C<=l;C++){for(let b=0;b<=s;b++){const y=u+b/s*h;T.x=x*Math.cos(y),T.y=x*Math.sin(y),p.push(T.x,T.y,T.z),m.push(0,0,1),E.x=(T.x/i+1)/2,E.y=(T.y/i+1)/2,v.push(E.x,E.y)}x+=S}for(let C=0;C<l;C++){const b=C*(s+1);for(let y=0;y<s;y++){const A=y+b,I=A,P=A+s+1,F=A+s+2,L=A+1;g.push(I,P,L),g.push(P,F,L)}}this.setIndex(g),this.setAttribute("position",new $n(p,3)),this.setAttribute("normal",new $n(m,3)),this.setAttribute("uv",new $n(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sp(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}function vo(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(D_(l))l.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(D_(l[0])){const u=[];for(let h=0,g=l.length;h<g;h++)u[h]=l[h].clone();t[i][s]=u}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Qn(o){const t={};for(let i=0;i<o.length;i++){const s=vo(o[i]);for(const l in s)t[l]=s[l]}return t}function D_(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function NT(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function Wy(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ct.workingColorSpace}const RT={clone:vo,merge:Qn};var CT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,DT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class or extends yo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=CT,this.fragmentShader=DT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vo(t.uniforms),this.uniformsGroups=NT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Pt().setHex(l.value);break;case"v2":this.uniforms[s].value=new Dt().fromArray(l.value);break;case"v3":this.uniforms[s].value=new ce().fromArray(l.value);break;case"v4":this.uniforms[s].value=new on().fromArray(l.value);break;case"m3":this.uniforms[s].value=new ht().fromArray(l.value);break;case"m4":this.uniforms[s].value=new fn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class LT extends or{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class UT extends yo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=F2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class OT extends yo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ou=new ce,Pu=new _o,la=new ce;class qy extends Zi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fn,this.projectionMatrix=new fn,this.projectionMatrixInverse=new fn,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ou,Pu,la),la.x===1&&la.y===1&&la.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ou,Pu,la.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){const l=super.updateWorldMatrix(t,i,s);return this.matrixWorld.decompose(Ou,Pu,la),la.x===1&&la.y===1&&la.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ou,Pu,la.set(1,1,1)).invert(),l}clone(){return new this.constructor().copy(this)}}const Ms=new ce,L_=new Dt,U_=new Dt;class Xi extends qy{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=ip*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ip*2*Math.atan(Math.tan(Xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,i){return this.getViewBounds(t,L_,U_),i.subVectors(U_,L_)}setViewOffset(t,i,s,l,u,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Xu*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;u+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const g=this.filmOffset;g!==0&&(u+=t*g/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class PT extends qy{constructor(t=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-t,h=s+t,g=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,h=u+m*this.view.width,g-=v*this.view.offsetY,p=g-v*this.view.height}this.projectionMatrix.makeOrthographic(u,h,g,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const co=-90,uo=1;class bp extends Zi{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Xi(co,uo,t,i);l.layers=this.layers,this.add(l);const u=new Xi(co,uo,t,i);u.layers=this.layers,this.add(u);const h=new Xi(co,uo,t,i);h.layers=this.layers,this.add(h);const g=new Xi(co,uo,t,i);g.layers=this.layers,this.add(g);const p=new Xi(co,uo,t,i);p.layers=this.layers,this.add(p);const m=new Xi(co,uo,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,g,p]=i;for(const m of i)this.remove(m);if(t===qi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),g.up.set(0,1,0),g.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Qu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),g.up.set(0,-1,0),g.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,h,g,p,m,v]=this.children,x=t.getRenderTarget(),S=t.getActiveCubeFace(),T=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const C=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let b=!1;t.isWebGLRenderer===!0?b=t.state.buffers.depth.getReversed():b=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,u),t.setRenderTarget(s,1,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,2,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,g),t.setRenderTarget(s,3,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,4,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),s.texture.mipmapsAutoUpdate=C,t.setRenderTarget(s,5,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,v),t.setRenderTarget(x,S,T),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class IT extends Xi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class zT{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ut("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}function O_(o,t,i,s){const l=FT(s);switch(i){case Ny:return o*t;case Cy:return o*t/l.components*l.byteLength;case mp:return o*t/l.components*l.byteLength;case sr:return o*t*2/l.components*l.byteLength;case pp:return o*t*2/l.components*l.byteLength;case Ry:return o*t*3/l.components*l.byteLength;case fa:return o*t*4/l.components*l.byteLength;case gp:return o*t*4/l.components*l.byteLength;case Gu:case Vu:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case ku:case ju:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Nm:case Cm:return Math.max(o,16)*Math.max(t,8)/4;case wm:case Rm:return Math.max(o,8)*Math.max(t,8)/2;case Dm:case Lm:case Om:case Pm:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Um:case qu:case Im:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case zm:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Fm:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Bm:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Hm:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Gm:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Vm:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case km:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case jm:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Xm:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Wm:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case qm:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Ym:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Zm:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Km:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Qm:case Jm:case $m:return Math.ceil(o/4)*Math.ceil(t/4)*16;case ep:case tp:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Yu:case np:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function FT(o){switch(o){case Di:case Ey:return{byteLength:1,components:1};case Pl:case Ty:case pa:return{byteLength:2,components:1};case fp:case hp:return{byteLength:2,components:4};case ma:case dp:case Wi:return{byteLength:4,components:1};case Ay:case wy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:up}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=up);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yy(){let o=null,t=!1,i=null,s=null;function l(u,h){s=o.requestAnimationFrame(l),i(u,h)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function BT(o){const t=new WeakMap;function i(p,m){const v=p.array,x=p.usage,S=v.byteLength,T=o.createBuffer();o.bindBuffer(m,T),o.bufferData(m,v,x),p.onUploadCallback();let E;if(v instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&v instanceof Float16Array)E=o.HALF_FLOAT;else if(v instanceof Uint16Array)E=o.UNSIGNED_SHORT;else if(v instanceof Int16Array)E=o.SHORT;else if(v instanceof Uint32Array)E=o.UNSIGNED_INT;else if(v instanceof Int32Array)E=o.INT;else if(v instanceof Int8Array)E=o.BYTE;else if(v instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:T,type:E,bytesPerElement:v.BYTES_PER_ELEMENT,version:p.version,size:S}}function s(p,m,v){const x=m.array,S=m.updateRanges;if(o.bindBuffer(v,p),S.length===0)o.bufferSubData(v,0,x);else{S.sort(l);let T=0;for(let E=1;E<S.length;E++){const C=S[T],b=S[E];b.start<=C.start+C.count+1?C.count=Math.max(C.count,b.start+b.count-C.start):(++T,S[T]=b)}S.length=T+1;for(let E=0,C=S.length;E<C;E++){const b=S[E];o.bufferSubData(v,b.start*x.BYTES_PER_ELEMENT,x,b.start,b.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(p,m){return p.start-m.start}function u(p){return p.isInterleavedBufferAttribute&&(p=p.data),t.get(p)}function h(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=t.get(p);m&&(o.deleteBuffer(m.buffer),t.delete(p))}function g(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const x=t.get(p);(!x||x.version<p.version)&&t.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const v=t.get(p);if(v===void 0)t.set(p,i(p,m));else if(v.version<p.version){if(v.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(v.buffer,p,m),v.version=p.version}}return{get:u,remove:h,update:g}}var HT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,VT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,XT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,qT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ZT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,QT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$T=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,eA=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tA=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,nA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,aA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,oA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,cA=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,uA=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,dA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pA="gl_FragColor = linearToOutputTexel( gl_FragColor );",gA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,vA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_A=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,SA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,MA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,EA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,TA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,AA=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,RA=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,CA=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,DA=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,LA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,UA=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,OA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,PA=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,IA=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,zA=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,FA=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,BA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,HA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,GA=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,VA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ZA=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,KA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,QA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,JA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$A=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ew=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,nw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,aw=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ow=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lw=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,cw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,pw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_w=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,bw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ew=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Tw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Aw=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ww=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nw=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Rw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ow=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Pw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Iw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Fw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vw=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ww=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Yw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Zw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qw=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$w=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,e3=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t3=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i3=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,a3=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s3=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,r3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,o3=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c3=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,u3=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d3=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,m3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,p3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,x3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,v3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bt={alphahash_fragment:HT,alphahash_pars_fragment:GT,alphamap_fragment:VT,alphamap_pars_fragment:kT,alphatest_fragment:jT,alphatest_pars_fragment:XT,aomap_fragment:WT,aomap_pars_fragment:qT,batching_pars_vertex:YT,batching_vertex:ZT,begin_vertex:KT,beginnormal_vertex:QT,bsdfs:JT,iridescence_fragment:$T,bumpmap_pars_fragment:eA,clipping_planes_fragment:tA,clipping_planes_pars_fragment:nA,clipping_planes_pars_vertex:iA,clipping_planes_vertex:aA,color_fragment:sA,color_pars_fragment:rA,color_pars_vertex:oA,color_vertex:lA,common:cA,defaultnormal_vertex:uA,displacementmap_pars_vertex:dA,displacementmap_vertex:fA,emissivemap_fragment:hA,emissivemap_pars_fragment:mA,colorspace_fragment:pA,colorspace_pars_fragment:gA,envmap_fragment:xA,envmap_common_pars_fragment:vA,envmap_pars_fragment:_A,envmap_pars_vertex:yA,envmap_physical_pars_fragment:DA,envmap_vertex:SA,fog_vertex:bA,fog_pars_vertex:MA,fog_fragment:EA,fog_pars_fragment:TA,gradientmap_pars_fragment:AA,lightmap_pars_fragment:wA,lights_lambert_fragment:NA,lights_lambert_pars_fragment:RA,lights_pars_begin:CA,lights_toon_fragment:LA,lights_toon_pars_fragment:UA,lights_phong_fragment:OA,lights_phong_pars_fragment:PA,lights_physical_fragment:IA,lights_physical_pars_fragment:zA,lights_fragment_begin:FA,lights_fragment_maps:BA,lights_fragment_end:HA,lightprobes_pars_fragment:GA,logdepthbuf_fragment:VA,logdepthbuf_pars_fragment:kA,logdepthbuf_pars_vertex:jA,logdepthbuf_vertex:XA,map_fragment:WA,map_pars_fragment:qA,map_particle_fragment:YA,map_particle_pars_fragment:ZA,metalnessmap_fragment:KA,metalnessmap_pars_fragment:QA,morphinstance_vertex:JA,morphcolor_vertex:$A,morphnormal_vertex:ew,morphtarget_pars_vertex:tw,morphtarget_vertex:nw,normal_fragment_begin:iw,normal_fragment_maps:aw,normal_pars_fragment:sw,normal_pars_vertex:rw,normal_vertex:ow,normalmap_pars_fragment:lw,clearcoat_normal_fragment_begin:cw,clearcoat_normal_fragment_maps:uw,clearcoat_pars_fragment:dw,iridescence_pars_fragment:fw,opaque_fragment:hw,packing:mw,premultiplied_alpha_fragment:pw,project_vertex:gw,dithering_fragment:xw,dithering_pars_fragment:vw,roughnessmap_fragment:_w,roughnessmap_pars_fragment:yw,shadowmap_pars_fragment:Sw,shadowmap_pars_vertex:bw,shadowmap_vertex:Mw,shadowmask_pars_fragment:Ew,skinbase_vertex:Tw,skinning_pars_vertex:Aw,skinning_vertex:ww,skinnormal_vertex:Nw,specularmap_fragment:Rw,specularmap_pars_fragment:Cw,tonemapping_fragment:Dw,tonemapping_pars_fragment:Lw,transmission_fragment:Uw,transmission_pars_fragment:Ow,uv_pars_fragment:Pw,uv_pars_vertex:Iw,uv_vertex:zw,worldpos_vertex:Fw,background_vert:Bw,background_frag:Hw,backgroundCube_vert:Gw,backgroundCube_frag:Vw,cube_vert:kw,cube_frag:jw,depth_vert:Xw,depth_frag:Ww,distance_vert:qw,distance_frag:Yw,equirect_vert:Zw,equirect_frag:Kw,linedashed_vert:Qw,linedashed_frag:Jw,meshbasic_vert:$w,meshbasic_frag:e3,meshlambert_vert:t3,meshlambert_frag:n3,meshmatcap_vert:i3,meshmatcap_frag:a3,meshnormal_vert:s3,meshnormal_frag:r3,meshphong_vert:o3,meshphong_frag:l3,meshphysical_vert:c3,meshphysical_frag:u3,meshtoon_vert:d3,meshtoon_frag:f3,points_vert:h3,points_frag:m3,shadow_vert:p3,shadow_frag:g3,sprite_vert:x3,sprite_frag:v3};class Mp extends ha{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new ky(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new So(5,5,5),u=new or({name:"CubemapFromEquirect",uniforms:vo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:oi,blending:ho});u.uniforms.tEquirect.value=i;const h=new Ns(l,u),g=i.minFilter;return i.minFilter===po&&(i.minFilter=ri),new bp(1,10,this).update(t,h),i.minFilter=g,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const u=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(u)}}class Zy{constructor(t,i){this._renderer=t,this._name=i,this._cubeCamera=new bp(1,10,null),this._boxMesh=new Ns(new So(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,i){let s;return t.mapping===ws||t.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=I_(this._name)),s=this._cubemapMaterial,s.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=P_(this._name)),s=this._equirectMaterial),s.uniforms.envMap.value=t,this.render(i,0,s),i}render(t,i,s){const l=this._boxMesh,u=this._cubeCamera;l.material=s,u.renderTarget=t,u.activeMipmapLevel=i;const h=t.width>>i;t.viewport.set(0,0,h,h),u.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=P_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function nd(o,t,i){return new Mp(o,{minFilter:po,generateMipmaps:t,type:pa,colorSpace:Zu,depthBuffer:i})}function bo(o,t,i){return new or({name:o,uniforms:t,vertexShader:bt.cube_vert,fragmentShader:i,side:oi,blending:ho,depthTest:!1,depthWrite:!1})}function P_(o){return bo(o+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function I_(o){return bo(o+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const _3=256,z_=256,y3=512;class S3{constructor(t){this._cubeMapGenerator=new Zy(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,i,s=null){const l=i*9-1,u=(l<0?Math.max(l+1,0):Math.pow(2,l))/64,h=Math.min(Math.max(ap(6/u),16),_3),g=Math.min(2*h,z_),p=2/g,m=2/h,v=Math.max(Math.sqrt(Math.max(u*u-m*m/3-p*p/6,0)),.25*m);s!==null&&s.width!==h&&(s.dispose(),s=null),s===null&&(s=nd(h,!1,!1),s.texture.minFilter=ri);const x=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=b3());const S=this._blurMaterial.uniforms;return S.envMap.value=x.texture,S.falloff.value=-.5/(v*v),S.level.value=Math.log2(x.width/g),S.sourceSize.value=g,S.radius.value=h>16?Math.ceil(4*v/p):0,this._cubeMapGenerator.render(s,0,this._blurMaterial),s}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const i=t.image,l=t.mapping===ws||t.mapping===ar?i[0].width||i[0].image.width:i.width/8,u=Math.min(Math.max(ap(l),z_),y3);return this._sourceTarget!==null&&this._sourceTarget.width!==u&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nd(u,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function b3(){return bo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Ve={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},ua={basic:{uniforms:Qn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Qn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Qn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Qn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Qn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Pt(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Qn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Qn([Ve.points,Ve.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Qn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Qn([Ve.common,Ve.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Qn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Qn([Ve.sprite,Ve.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:Qn([Ve.common,Ve.displacementmap,{referencePosition:{value:new ce},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:Qn([Ve.lights,Ve.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};ua.physical={uniforms:Qn([ua.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};const Iu={r:0,b:0,g:0},M3=new fn,Ky=new ht;Ky.set(-1,0,0,0,1,0,0,0,1);function E3(o,t,i,s,l,u){const h=new Pt(0);let g=l===!0?0:1,p,m,v=null,x=0,S=null,T=new WeakMap,E=null;function C(F){let L=F.isScene===!0?F.background:null;if(L&&L.isTexture){const M=L.mapping;(M===ws||M===ar||M===Bu||M===Hu)&&F.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=b(F):L=t.get(L)}return L}function b(F){const L=F.background;let M=T.get(F);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},T.set(F,M));const D=F.backgroundBlurriness;if(M.texture!==L||M.version!==L.pmremVersion||M.blurriness!==D){const j=L.image;if(!(j&&(L.isCubeTexture===!0?j.length===6&&j.includes(void 0)===!1:j.height>0)))return null;E===null&&(E=new S3(o)),M.renderTarget=E.fromTexture(L,D,M.renderTarget),M.texture!==L&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),L.addEventListener("dispose",M.onTextureDispose),M.texture=L),M.version=L.pmremVersion,M.blurriness=D}return M.renderTarget.texture}function y(F){let L=!1;const M=C(F);M===null?I(h,g):M&&M.isColor&&(I(M,1),L=!0);const D=o.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,u):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(o.autoClear||L)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function A(F,L){const M=C(L);M&&M.isCubeTexture?(m===void 0&&(m=new Ns(new So(1,1,1),new or({name:"BackgroundCubeMaterial",uniforms:vo(ua.backgroundCube.uniforms),vertexShader:ua.backgroundCube.vertexShader,fragmentShader:ua.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(D,j,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=M,m.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(M3.makeRotationFromEuler(L.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(Ky),m.material.toneMapped=Ct.getTransfer(M.colorSpace)!==qt,(v!==M||x!==M.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,v=M,x=M.version,S=o.toneMapping),m.layers.enableAll(),F.unshift(m,m.geometry,m.material,0,0,null)):M&&M.isTexture&&(p===void 0&&(p=new Ns(new rd(2,2),new or({name:"BackgroundMaterial",uniforms:vo(ua.background.uniforms),vertexShader:ua.background.vertexShader,fragmentShader:ua.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=M,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.toneMapped=Ct.getTransfer(M.colorSpace)!==qt,M.matrixAutoUpdate===!0&&M.updateMatrix(),p.material.uniforms.uvTransform.value.copy(M.matrix),(v!==M||x!==M.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,v=M,x=M.version,S=o.toneMapping),p.layers.enableAll(),F.unshift(p,p.geometry,p.material,0,0,null))}function I(F,L){F.getRGB(Iu,Wy(o)),i.buffers.color.setClear(Iu.r,Iu.g,Iu.b,L,u)}function P(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),T=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return h},setClearColor:function(F,L=1){h.set(F),g=L,I(h,g)},getClearAlpha:function(){return g},setClearAlpha:function(F){g=F,I(h,g)},render:y,addToRenderList:A,dispose:P}}function T3(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=S(null);let u=l,h=!1;function g(Y,ae,W,ue,oe){let Z=!1;const B=x(Y,ue,W,ae);u!==B&&(u=B,m(u.object)),Z=T(Y,ue,W,oe),Z&&E(Y,ue,W,oe),oe!==null&&t.update(oe,o.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,P(Y,ae,W,ue),oe!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(oe).buffer))}function p(){return o.createVertexArray()}function m(Y){return o.bindVertexArray(Y)}function v(Y){return o.deleteVertexArray(Y)}function x(Y,ae,W,ue){const oe=ue.wireframe===!0;let Z=s[ae.id];Z===void 0&&(Z={},s[ae.id]=Z);const B=Y.isInstancedMesh===!0?Y.id:0;let $=Z[B];$===void 0&&($={},Z[B]=$);let ne=$[W.id];ne===void 0&&(ne={},$[W.id]=ne);let de=ne[oe];return de===void 0&&(de=S(p()),ne[oe]=de),de}function S(Y){const ae=[],W=[],ue=[];for(let oe=0;oe<i;oe++)ae[oe]=0,W[oe]=0,ue[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ae,enabledAttributes:W,attributeDivisors:ue,object:Y,attributes:{},index:null}}function T(Y,ae,W,ue){const oe=u.attributes,Z=ae.attributes;let B=0;const $=W.getAttributes();for(const ne in $)if($[ne].location>=0){const Ae=oe[ne];let ke=Z[ne];if(ke===void 0&&(ne==="instanceMatrix"&&Y.instanceMatrix&&(ke=Y.instanceMatrix),ne==="instanceColor"&&Y.instanceColor&&(ke=Y.instanceColor)),Ae===void 0||Ae.attribute!==ke||ke&&Ae.data!==ke.data)return!0;B++}return u.attributesNum!==B||u.index!==ue}function E(Y,ae,W,ue){const oe={},Z=ae.attributes;let B=0;const $=W.getAttributes();for(const ne in $)if($[ne].location>=0){let Ae=Z[ne];Ae===void 0&&(ne==="instanceMatrix"&&Y.instanceMatrix&&(Ae=Y.instanceMatrix),ne==="instanceColor"&&Y.instanceColor&&(Ae=Y.instanceColor));const ke={};ke.attribute=Ae,Ae&&Ae.data&&(ke.data=Ae.data),oe[ne]=ke,B++}u.attributes=oe,u.attributesNum=B,u.index=ue}function C(){const Y=u.newAttributes;for(let ae=0,W=Y.length;ae<W;ae++)Y[ae]=0}function b(Y){y(Y,0)}function y(Y,ae){const W=u.newAttributes,ue=u.enabledAttributes,oe=u.attributeDivisors;W[Y]=1,ue[Y]===0&&(o.enableVertexAttribArray(Y),ue[Y]=1),oe[Y]!==ae&&(o.vertexAttribDivisor(Y,ae),oe[Y]=ae)}function A(){const Y=u.newAttributes,ae=u.enabledAttributes;for(let W=0,ue=ae.length;W<ue;W++)ae[W]!==Y[W]&&(o.disableVertexAttribArray(W),ae[W]=0)}function I(Y,ae,W,ue,oe,Z,B){B===!0?o.vertexAttribIPointer(Y,ae,W,oe,Z):o.vertexAttribPointer(Y,ae,W,ue,oe,Z)}function P(Y,ae,W,ue){C();const oe=ue.attributes,Z=W.getAttributes(),B=ae.defaultAttributeValues;for(const $ in Z){const ne=Z[$];if(ne.location>=0){let de=oe[$];if(de===void 0&&($==="instanceMatrix"&&Y.instanceMatrix&&(de=Y.instanceMatrix),$==="instanceColor"&&Y.instanceColor&&(de=Y.instanceColor)),de!==void 0){const Ae=de.normalized,ke=de.itemSize,ft=t.get(de);if(ft===void 0)continue;const U=ft.buffer,J=ft.type,_e=ft.bytesPerElement,Me=J===o.INT||J===o.UNSIGNED_INT||de.gpuType===dp;if(de.isInterleavedBufferAttribute){const be=de.data,He=be.isInterleavedBuffer===!0?be.stride:be.itemSize,at=de.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Se=0;Se<ne.locationSize;Se++)y(ne.location+Se,be.meshPerAttribute);Y.isInstancedMesh!==!0&&ue._maxInstanceCount===void 0&&(ue._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Se=0;Se<ne.locationSize;Se++)b(ne.location+Se);o.bindBuffer(o.ARRAY_BUFFER,U);for(let Se=0;Se<ne.locationSize;Se++)I(ne.location+Se,ke/ne.locationSize,J,Ae,He*_e,(at+ke/ne.locationSize*Se)*_e,Me)}else{if(de.isInstancedBufferAttribute){for(let be=0;be<ne.locationSize;be++)y(ne.location+be,de.meshPerAttribute);Y.isInstancedMesh!==!0&&ue._maxInstanceCount===void 0&&(ue._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let be=0;be<ne.locationSize;be++)b(ne.location+be);o.bindBuffer(o.ARRAY_BUFFER,U);for(let be=0;be<ne.locationSize;be++)I(ne.location+be,ke/ne.locationSize,J,Ae,ke*_e,ke/ne.locationSize*be*_e,Me)}}else if(B!==void 0){const Ae=B[$];if(Ae!==void 0)switch(Ae.length){case 2:o.vertexAttrib2fv(ne.location,Ae);break;case 3:o.vertexAttrib3fv(ne.location,Ae);break;case 4:o.vertexAttrib4fv(ne.location,Ae);break;default:o.vertexAttrib1fv(ne.location,Ae)}}}}A()}function F(){j();for(const Y in s){const ae=s[Y];for(const W in ae){const ue=ae[W];for(const oe in ue){const Z=ue[oe];for(const B in Z)v(Z[B].object),delete Z[B];delete ue[oe]}}delete s[Y]}}function L(Y){if(s[Y.id]===void 0)return;const ae=s[Y.id];for(const W in ae){const ue=ae[W];for(const oe in ue){const Z=ue[oe];for(const B in Z)v(Z[B].object),delete Z[B];delete ue[oe]}}delete s[Y.id]}function M(Y){for(const ae in s){const W=s[ae];for(const ue in W){const oe=W[ue];if(oe[Y.id]===void 0)continue;const Z=oe[Y.id];for(const B in Z)v(Z[B].object),delete Z[B];delete oe[Y.id]}}}function D(Y){for(const ae in s){const W=s[ae],ue=Y.isInstancedMesh===!0?Y.id:0,oe=W[ue];if(oe!==void 0){for(const Z in oe){const B=oe[Z];for(const $ in B)v(B[$].object),delete B[$];delete oe[Z]}delete W[ue],Object.keys(W).length===0&&delete s[ae]}}}function j(){G(),h=!0,u!==l&&(u=l,m(u.object))}function G(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:g,reset:j,resetDefaultState:G,dispose:F,releaseStatesOfGeometry:L,releaseStatesOfObject:D,releaseStatesOfProgram:M,initAttributes:C,enableAttribute:b,disableUnusedAttributes:A}}function A3(o,t,i){let s;function l(p){s=p}function u(p,m){o.drawArrays(s,p,m),i.update(m,s,1)}function h(p,m,v){v!==0&&(o.drawArraysInstanced(s,p,m,v),i.update(m,s,v))}function g(p,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,v);let S=0;for(let T=0;T<v;T++)S+=m[T];i.update(S,s,1)}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=g}function w3(o,t,i,s){let l;function u(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(M){return!(M!==fa&&s.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function g(M){const D=M===pa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Di&&M!==Wi&&!D&&s.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(M){if(M==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(ut("WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const x=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),S=i.logarithmicDepthBuffer===!0&&x===!1;i.reversedDepthBuffer===!0&&x===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&x===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const T=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),b=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),A=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),I=o.getParameter(o.MAX_VARYING_VECTORS),P=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=o.getParameter(o.MAX_SAMPLES),L=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:g,precision:m,logarithmicDepthBuffer:S,reversedDepthBuffer:x,maxTextures:T,maxVertexTextures:E,maxTextureSize:C,maxCubemapSize:b,maxAttributes:y,maxVertexUniforms:A,maxVaryings:I,maxFragmentUniforms:P,maxSamples:F,samples:L}}function N3(o){const t=this;let i=null,s=0,l=!1,u=!1;const h=new Es,g=new ht,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(x,S){const T=x.length!==0||S||s!==0||l;return l=S,s=x.length,T},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(x,S){i=v(x,S,0)},this.setState=function(x,S,T){const E=x.clippingPlanes,C=x.clipIntersection,b=x.clipShadows,y=o.get(x);if(!l||E===null||E.length===0||u&&!b)u?v(null):m();else{const A=u?0:s,I=A*4;let P=y.clippingState||null;p.value=P,P=v(E,S,I,T);for(let F=0;F!==I;++F)P[F]=i[F];y.clippingState=P,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=A}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(x,S,T,E){const C=x!==null?x.length:0;let b=null;if(C!==0){if(b=p.value,E!==!0||b===null){const y=T+C*4,A=S.matrixWorldInverse;g.getNormalMatrix(A),(b===null||b.length<y)&&(b=new Float32Array(y));for(let I=0,P=T;I!==C;++I,P+=4)h.copy(x[I]).applyMatrix4(A,g),h.normal.toArray(b,P),b[P+3]=h.constant}p.value=b,p.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,b}}const F_=256,R3=3,C3=20,Qy=256,Jy=16,D3=3,L3=new ce,U3=new Pt;class id{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zy(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,u={}){const{size:h=256,position:g=L3}=u,p=this._renderer;this._setSize(h);const m=this._allocateTarget(),v=this._getSourceTarget(!0);i>0&&(v.texture.mipmapsAutoUpdate=!1);const x=p.autoClear,S=p.autoClearColor,T=p.autoClearDepth,E=p.autoClearStencil,C=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,C===null&&(t.background=p.getClearColor(U3));const b=new bp(s,l,v);return b.position.copy(g),b.update(p,t),p.autoClear=x,p.autoClearColor=S,p.autoClearDepth=T,p.autoClearStencil=E,t.background=C,i>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(F_,ap(t))}_fromTexture(t,i){t.mapping===ws||t.mapping===ar?this._setSize(t.image.length===0?F_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=nd(t,!1,!1),s=Math.log2(t)-R3;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=nd(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=O3(),this._integrationMaterial=P3());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/Jy);for(let h=0;h<=s;h++){const g=id.lodToRoughness(h,s);if(h>s-D3)u.roughness.value=g,this._cubeMapGenerator.render(t,h,this._integrationMaterial);else{const p=g>0?Math.log2(i)+.5*Math.log2(6/(Qy*Math.pow(g,4)))+.5:0;l.roughness.value=g,l.lodBias.value=p,this._cubeMapGenerator.render(t,h,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=I3());const s=this._blurMaterial,l=s.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._cubeMapGenerator.render(t,0,s),l.envMap.value=t.texture,this._cubeMapGenerator.render(u,0,s)}}function O3(){return bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function P3(){return bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jy}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function I3(){return bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function z3(o){let t=new WeakMap,i=new WeakMap,s=null;function l(S,T=!1){return S==null?null:T?h(S):u(S)}function u(S){if(S&&S.isTexture){const T=S.mapping;if(T===Bu||T===Hu)if(t.has(S)){const E=t.get(S).texture;return g(E,S.mapping)}else{const E=S.image;if(E&&E.height>0){const C=new Mp(E.height);return C.fromEquirectangularTexture(o,S),t.set(S,C),S.addEventListener("dispose",m),g(C.texture,S.mapping)}else return null}}return S}function h(S){if(S&&S.isTexture&&S.isPMREMTexture!==!0){const T=S.mapping,E=T===Bu||T===Hu,C=T===ws||T===ar;if(E||C){let b=i.get(S);const y=b!==void 0?b.texture.pmremVersion:0;if(S.isRenderTargetTexture&&S.pmremVersion!==y)return s===null&&(s=new id(o)),b=E?s.fromEquirectangular(S,b):s.fromCubemap(S,b),b.texture.pmremVersion=S.pmremVersion,i.set(S,b),b.texture;if(b!==void 0)return b.texture;{const A=S.image;return E&&A&&A.height>0||C&&A&&p(A)?(s===null&&(s=new id(o)),b=E?s.fromEquirectangular(S):s.fromCubemap(S),b.texture.pmremVersion=S.pmremVersion,i.set(S,b),S.addEventListener("dispose",v),b.texture):null}}}return S}function g(S,T){return T===Bu?S.mapping=ws:T===Hu&&(S.mapping=ar),S}function p(S){let T=0;const E=6;for(let C=0;C<E;C++)S[C]!==void 0&&T++;return T===E}function m(S){const T=S.target;T.removeEventListener("dispose",m);const E=t.get(T);E!==void 0&&(t.delete(T),E.dispose())}function v(S){const T=S.target;T.removeEventListener("dispose",v);const E=i.get(T);E!==void 0&&(i.delete(T),E.dispose())}function x(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:x}}function F3(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Ba("WebGLRenderer: "+s+" extension not supported."),l}}}function B3(o,t,i,s){const l={},u=new WeakMap,h=new FinalizationRegistry(E=>delete l[E]);function g(E){p(E.target)}function p(E){E.index!==null&&t.remove(E.index);for(const b in E.attributes)t.remove(E.attributes[b]);E.removeEventListener("dispose",g),delete l[E.id],h.unregister(E);const C=u.get(E);C&&(t.remove(C),u.delete(E)),s.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,i.memory.geometries--}function m(E,C){return l[C.id]!==void 0||(C.addEventListener("dispose",g),l[C.id]=new WeakRef(C),h.register(C,C.id,C),i.memory.geometries++),C}function v(E){const C=E.attributes;for(const b in C)t.update(C[b],o.ARRAY_BUFFER)}function x(E){const C=E.index,b=E.attributes.position;let y=0;if(b===void 0)return;const A=C!==null?C.count:b.count-1,I=b.count>=65535?By:Fy,P=new I(Math.ceil(A/3)*6,1),F=P.array;if(C!==null){const M=C.array;y=C.version;for(let D=0,j=0;D<A;D+=3){const G=M[D+0],Y=M[D+1],ae=M[D+2];F[j++]=G,F[j++]=Y,F[j++]=Y,F[j++]=ae,F[j++]=ae,F[j++]=G}}else{y=b.version;for(let M=0,D=0;M<A;M+=3){const j=M+0,G=M+1,Y=M+2;F[D++]=j,F[D++]=G,F[D++]=G,F[D++]=Y,F[D++]=Y,F[D++]=j}}P.version=y;const L=u.get(E);L&&t.remove(L),u.set(E,P)}function S(E){const C=u.get(E);if(C){const b=E.index;b!==null&&C.version<b.version&&x(E)}else x(E);return u.get(E)}function T(){for(const E in l){const C=l[E].deref();C!==void 0&&p(C)}}return{get:m,update:v,getWireframeAttribute:S,dispose:T}}function H3(o,t,i){let s;function l(x){s=x}let u,h;function g(x){u=x.type,h=x.bytesPerElement}function p(x,S){o.drawElements(s,S,u,x*h),i.update(S,s,1)}function m(x,S,T){T!==0&&(o.drawElementsInstanced(s,S,u,x*h,T),i.update(S,s,T))}function v(x,S,T){if(T===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,u,x,0,T);let C=0;for(let b=0;b<T;b++)C+=S[b];i.update(C,s,1)}this.setMode=l,this.setIndex=g,this.render=p,this.renderInstances=m,this.renderMultiDraw=v}function G3(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,g){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=g*(u/3);break;case o.LINES:i.lines+=g*(u/2);break;case o.LINE_STRIP:i.lines+=g*(u-1);break;case o.LINE_LOOP:i.lines+=g*u;break;case o.POINTS:i.points+=g*u;break;default:Bt("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function V3(o,t,i){const s=new WeakMap,l=new on;function u(h,g,p){const m=h.morphTargetInfluences,v=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,x=v!==void 0?v.length:0;let S=s.get(g);if(S===void 0||S.count!==x){let G=function(){D.dispose(),s.delete(g),g.removeEventListener("dispose",G)};var T=G;S!==void 0&&S.texture.dispose();const E=g.morphAttributes.position!==void 0,C=g.morphAttributes.normal!==void 0,b=g.morphAttributes.color!==void 0,y=g.morphAttributes.position||[],A=g.morphAttributes.normal||[],I=g.morphAttributes.color||[];let P=0;E===!0&&(P=1),C===!0&&(P=2),b===!0&&(P=3);let F=g.attributes.position.count*P,L=1;F>t.maxTextureSize&&(L=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const M=new Float32Array(F*L*4*x),D=new Py(M,F,L,x);D.type=Wi,D.needsUpdate=!0;const j=P*4;for(let Y=0;Y<x;Y++){const ae=y[Y],W=A[Y],ue=I[Y],oe=F*L*4*Y;for(let Z=0;Z<ae.count;Z++){const B=Z*j;E===!0&&(l.fromBufferAttribute(ae,Z),M[oe+B+0]=l.x,M[oe+B+1]=l.y,M[oe+B+2]=l.z,M[oe+B+3]=0),C===!0&&(l.fromBufferAttribute(W,Z),M[oe+B+4]=l.x,M[oe+B+5]=l.y,M[oe+B+6]=l.z,M[oe+B+7]=0),b===!0&&(l.fromBufferAttribute(ue,Z),M[oe+B+8]=l.x,M[oe+B+9]=l.y,M[oe+B+10]=l.z,M[oe+B+11]=ue.itemSize===4?l.w:1)}}S={count:x,texture:D,size:new Dt(F,L)},s.set(g,S),g.addEventListener("dispose",G)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let b=0;b<m.length;b++)E+=m[b];const C=g.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",C),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:u}}function k3(o,t,i,s,l){let u=new WeakMap;function h(m){const v=l.render.frame,x=m.geometry,S=t.get(m,x);if(u.get(S)!==v&&(t.update(S),u.set(S,v)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==v&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),u.set(m,v))),m.isSkinnedMesh){const T=m.skeleton;u.get(T)!==v&&(T.update(),u.set(T,v))}return S}function g(){u=new WeakMap}function p(m){const v=m.target;v.removeEventListener("dispose",p),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:h,dispose:g}}const j3={[gy]:"LINEAR_TONE_MAPPING",[xy]:"REINHARD_TONE_MAPPING",[vy]:"CINEON_TONE_MAPPING",[_y]:"ACES_FILMIC_TONE_MAPPING",[Sy]:"AGX_TONE_MAPPING",[by]:"NEUTRAL_TONE_MAPPING",[yy]:"CUSTOM_TONE_MAPPING"};function X3(o,t,i,s,l,u){const h=new ha(t,i,{type:o,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let g=null,p=null,m=null;const v=new Li;v.setAttribute("position",new $n([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new $n([0,2,0,0,2,0],2));const x=new LT({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),S=new Ns(v,x),T=new PT(-1,1,1,-1,0,1);let E=null,C=null,b=!1,y,A=null,I=[],P=!1,F=performance.now();this.setSize=function(L,M){h.setSize(L,M),g!==null&&g.setSize(L,M),p!==null&&p.setSize(L,M);for(let D=0;D<I.length;D++){const j=I[D];j.setSize&&j.setSize(L,M)}},this.setEffects=function(L){I=L,P=I.length>0&&I[0].isRenderPass===!0;const M=h.width,D=h.height;I.length>0&&g===null&&(g=new ha(M,D,{type:pa,depthBuffer:!1,stencilBuffer:!1}),p=new ha(M,D,{type:pa,depthBuffer:!1,stencilBuffer:!1}));const j=l===!0&&I.some(G=>G.needsDepthTexture===!0);j!==(h.depthTexture!==null)&&(j===!0&&m===null&&(m=new xo(M,D),u===!0&&(m.format=Ia,m.type=go)),h.dispose(),h.depthTexture=j?m:null,h.resolveDepthBuffer=j,h.storeMultisampledDepthBuffer=j);for(let G=0;G<I.length;G++){const Y=I[G];Y.setSize&&Y.setSize(M,D),j&&Y.needsDepthTexture===!0&&Y.setDepthTexture&&Y.setDepthTexture(m)}},this.begin=function(L,M){if(b||L.toneMapping===Ha&&I.length===0)return!1;if(A=M,M!==null){const D=M.width,j=M.height;(h.width!==D||h.height!==j)&&this.setSize(D,j)}return P===!1&&L.setRenderTarget(h),y=L.toneMapping,L.toneMapping=Ha,!0},this.hasRenderPass=function(){return P},this.end=function(L){L.toneMapping=y,b=!0;const M=performance.now(),D=(M-F)/1e3;F=M;let j=h,G=g;for(let Y=0;Y<I.length;Y++){const ae=I[Y];ae.enabled!==!1&&(ae.render(L,G,j,D),ae.needsSwap!==!1&&(j=G,G=G===g?p:g))}if(E!==L.outputColorSpace||C!==L.toneMapping){E=L.outputColorSpace,C=L.toneMapping,x.defines={},Ct.getTransfer(E)===qt&&(x.defines.SRGB_TRANSFER="");const Y=j3[C];Y&&(x.defines[Y]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=j.texture,L.setRenderTarget(A),L.render(S,T),A=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){h.dispose(),g!==null&&g.dispose(),p!==null&&p.dispose(),m!==null&&m.dispose(),v.dispose(),x.dispose()}}const $y=new Jn,eS=new xo(1,1),tS=new jy(1),nS=new Py,iS=new sT,aS=new ky,B_=[],H_=[],G_=new Float32Array(16),V_=new Float32Array(9),k_=new Float32Array(4);function Mo(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let u=B_[l];if(u===void 0&&(u=new Float32Array(l),B_[l]=u),t!==0){s.toArray(u,0);for(let h=1,g=0;h!==t;++h)g+=i,o[h].toArray(u,g)}return u}function An(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function wn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function od(o,t){let i=H_[t];i===void 0&&(i=new Int32Array(t),H_[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function W3(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function q3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(An(i,t))return;o.uniform2fv(this.addr,t),wn(i,t)}}function Y3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(An(i,t))return;o.uniform3fv(this.addr,t),wn(i,t)}}function Z3(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(An(i,t))return;o.uniform4fv(this.addr,t),wn(i,t)}}function K3(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(An(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),wn(i,t)}else{if(An(i,s))return;k_.set(s),o.uniformMatrix2fv(this.addr,!1,k_),wn(i,s)}}function Q3(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(An(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),wn(i,t)}else{if(An(i,s))return;V_.set(s),o.uniformMatrix3fv(this.addr,!1,V_),wn(i,s)}}function J3(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(An(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),wn(i,t)}else{if(An(i,s))return;G_.set(s),o.uniformMatrix4fv(this.addr,!1,G_),wn(i,s)}}function $3(o,t){const i=this.cache;t=Number(t),i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function eN(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(An(i,t))return;o.uniform2iv(this.addr,t),wn(i,t)}}function tN(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(An(i,t))return;o.uniform3iv(this.addr,t),wn(i,t)}}function nN(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(An(i,t))return;o.uniform4iv(this.addr,t),wn(i,t)}}function iN(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function aN(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(An(i,t))return;o.uniform2uiv(this.addr,t),wn(i,t)}}function sN(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(An(i,t))return;o.uniform3uiv(this.addr,t),wn(i,t)}}function rN(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(An(i,t))return;o.uniform4uiv(this.addr,t),wn(i,t)}}function ld(o){return o.version===0&&(o.compareFunction=Uy,o.needsUpdate=!0),o}function oN(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?u=ld(eS):u=$y,i.setTexture2D(t||u,l)}function lN(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||iS,l)}function cN(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_CUBE_SHADOW?u=ld(tS):u=aS,i.setTextureCube(t||u,l)}function uN(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||nS,l)}function dN(o){switch(o){case 5126:return W3;case 35664:return q3;case 35665:return Y3;case 35666:return Z3;case 35674:return K3;case 35675:return Q3;case 35676:return J3;case 5124:case 35670:return $3;case 35667:case 35671:return eN;case 35668:case 35672:return tN;case 35669:case 35673:return nN;case 5125:return iN;case 36294:return aN;case 36295:return sN;case 36296:return rN;case 35678:case 36198:case 36298:case 36306:case 35682:return oN;case 35679:case 36299:case 36307:return lN;case 35680:case 36300:case 36308:case 36293:return cN;case 36289:case 36303:case 36311:case 36292:return uN}}function fN(o,t){o.uniform1fv(this.addr,t)}function hN(o,t){const i=Mo(t,this.size,2);o.uniform2fv(this.addr,i)}function mN(o,t){const i=Mo(t,this.size,3);o.uniform3fv(this.addr,i)}function pN(o,t){const i=Mo(t,this.size,4);o.uniform4fv(this.addr,i)}function gN(o,t){const i=Mo(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function xN(o,t){const i=Mo(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function vN(o,t){const i=Mo(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function _N(o,t){o.uniform1iv(this.addr,t)}function yN(o,t){o.uniform2iv(this.addr,t)}function SN(o,t){o.uniform3iv(this.addr,t)}function bN(o,t){o.uniform4iv(this.addr,t)}function MN(o,t){o.uniform1uiv(this.addr,t)}function EN(o,t){o.uniform2uiv(this.addr,t)}function TN(o,t){o.uniform3uiv(this.addr,t)}function AN(o,t){o.uniform4uiv(this.addr,t)}function wN(o,t,i){const s=this.cache,l=t.length,u=od(i,l);An(s,u)||(o.uniform1iv(this.addr,u),wn(s,u));let h;this.type===o.SAMPLER_2D_SHADOW?h=ld(eS):h=$y;for(let g=0;g!==l;++g)i.setTexture2D(t[g]||h,u[g])}function NN(o,t,i){const s=this.cache,l=t.length,u=od(i,l);An(s,u)||(o.uniform1iv(this.addr,u),wn(s,u));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||iS,u[h])}function RN(o,t,i){const s=this.cache,l=t.length,u=od(i,l);An(s,u)||(o.uniform1iv(this.addr,u),wn(s,u));let h;this.type===o.SAMPLER_CUBE_SHADOW?h=ld(tS):h=aS;for(let g=0;g!==l;++g)i.setTextureCube(t[g]||h,u[g])}function CN(o,t,i){const s=this.cache,l=t.length,u=od(i,l);An(s,u)||(o.uniform1iv(this.addr,u),wn(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||nS,u[h])}function DN(o){switch(o){case 5126:return fN;case 35664:return hN;case 35665:return mN;case 35666:return pN;case 35674:return gN;case 35675:return xN;case 35676:return vN;case 5124:case 35670:return _N;case 35667:case 35671:return yN;case 35668:case 35672:return SN;case 35669:case 35673:return bN;case 5125:return MN;case 36294:return EN;case 36295:return TN;case 36296:return AN;case 35678:case 36198:case 36298:case 36306:case 35682:return wN;case 35679:case 36299:case 36307:return NN;case 35680:case 36300:case 36308:case 36293:return RN;case 36289:case 36303:case 36311:case 36292:return CN}}class LN{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=dN(i.type)}}class UN{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=DN(i.type)}}class ON{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const g=l[u];g.setValue(t,i[g.id],s)}}}const hm=/(\w+)(\])?(\[|\.)?/g;function j_(o,t){o.seq.push(t),o.map[t.id]=t}function PN(o,t,i){const s=o.name,l=s.length;for(hm.lastIndex=0;;){const u=hm.exec(s),h=hm.lastIndex;let g=u[1];const p=u[2]==="]",m=u[3];if(p&&(g=g|0),m===void 0||m==="["&&h+2===l){j_(i,m===void 0?new LN(g,o,t):new UN(g,o,t));break}else{let x=i.map[g];x===void 0&&(x=new ON(g),j_(i,x)),i=x}}}class Wu{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const g=t.getActiveUniform(i,h),p=t.getUniformLocation(i,g.name);PN(g,p,this)}const l=[],u=[];for(const h of this.seq)h.type===t.SAMPLER_2D_SHADOW||h.type===t.SAMPLER_CUBE_SHADOW||h.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(h):u.push(h);l.length>0&&(this.seq=l.concat(u))}setValue(t,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let u=0,h=i.length;u!==h;++u){const g=i[u],p=s[g.id];p.needsUpdate!==!1&&g.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,u=t.length;l!==u;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function X_(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const IN=37297;let zN=0;function FN(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let h=l;h<u;h++){const g=h+1;s.push(`${g===t?">":" "} ${g}: ${i[h]}`)}return s.join(`
`)}const W_=new ht;function BN(o){Ct._getMatrix(W_,Ct.workingColorSpace,o);const t=`mat3( ${W_.elements.map(i=>i.toFixed(4))} )`;switch(Ct.getTransfer(o)){case Ku:return[t,"LinearTransferOETF"];case qt:return[t,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function q_(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),u=(o.getShaderInfoLog(t)||"").trim();if(s&&u==="")return"";const h=/ERROR: 0:(\d+)/.exec(u);if(h){const g=parseInt(h[1]);return i.toUpperCase()+`

`+u+`

`+FN(o.getShaderSource(t),g)}else return u}function HN(o,t){const i=BN(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const GN={[gy]:"Linear",[xy]:"Reinhard",[vy]:"Cineon",[_y]:"ACESFilmic",[Sy]:"AgX",[by]:"Neutral",[yy]:"Custom"};function VN(o,t){const i=GN[t];return i===void 0?(ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const zu=new ce;function kN(){Ct.getLuminanceCoefficients(zu);const o=zu.x.toFixed(4),t=zu.y.toFixed(4),i=zu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jN(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rl).join(`
`)}function XN(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function WN(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(t,l),h=u.name;let g=1;u.type===o.FLOAT_MAT2&&(g=2),u.type===o.FLOAT_MAT3&&(g=3),u.type===o.FLOAT_MAT4&&(g=4),i[h]={type:u.type,location:o.getAttribLocation(t,h),locationSize:g}}return i}function Rl(o){return o!==""}function Y_(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Z_(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qN=/^[ \t]*#include +<([\w\d./]+)>/gm;function rp(o){return o.replace(qN,YN)}function YN(o,t){const i=bt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rp(i)}const ZN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K_(o){return o.replace(ZN,KN)}function KN(o,t,i,s){let l="";for(let u=parseInt(t);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Q_(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const QN={[Fu]:"SHADOWMAP_TYPE_PCF",[wl]:"SHADOWMAP_TYPE_VSM"};function JN(o){return QN[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $N={[ar]:"ENVMAP_MODE_REFRACTION"};function eR(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":$N[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const tR={[py]:"ENVMAP_BLENDING_MULTIPLY",[P2]:"ENVMAP_BLENDING_MIX",[I2]:"ENVMAP_BLENDING_ADD"};function nR(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":tR[o.combine]||"ENVMAP_BLENDING_NONE"}function iR(o,t,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,g=i.fragmentShader;const p=JN(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=eR(i),x=nR(i),S=jN(i),T=XN(u),E=l.createProgram();let C,b,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(C=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Rl).join(`
`),C.length>0&&(C+=`
`),b=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Rl).join(`
`),b.length>0&&(b+=`
`)):(C=[Q_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rl).join(`
`),b=[Q_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+x:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ha?"#define TONE_MAPPING":"",i.toneMapping!==Ha?bt.tonemapping_pars_fragment:"",i.toneMapping!==Ha?VN("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,HN("linearToOutputTexel",i.outputColorSpace),kN(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Rl).join(`
`)),h=rp(h),h=Y_(h,i),h=Z_(h,i),g=rp(g),g=Y_(g,i),g=Z_(g,i),h=K_(h),g=K_(g),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,C=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,b=["#define varying in",i.glslVersion===a_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===a_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const A=y+C+h,I=y+b+g,P=X_(l,l.VERTEX_SHADER,A),F=X_(l,l.FRAGMENT_SHADER,I);l.attachShader(E,P),l.attachShader(E,F),i.index0AttributeName!==void 0?l.bindAttribLocation(E,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(E,0,"position"),l.linkProgram(E);function L(G){if(o.debug.checkShaderErrors){const Y=l.getProgramInfoLog(E)||"",ae=l.getShaderInfoLog(P)||"",W=l.getShaderInfoLog(F)||"",ue=Y.trim(),oe=ae.trim(),Z=W.trim();let B=!0,$=!0;if(l.getProgramParameter(E,l.LINK_STATUS)===!1)if(B=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,E,P,F);else{const ne=q_(l,P,"vertex"),de=q_(l,F,"fragment");Bt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(E,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+ue+`
`+ne+`
`+de)}else ue!==""?ut("WebGLProgram: Program Info Log:",ue):(oe===""||Z==="")&&($=!1);$&&(G.diagnostics={runnable:B,programLog:ue,vertexShader:{log:oe,prefix:C},fragmentShader:{log:Z,prefix:b}})}l.deleteShader(P),l.deleteShader(F),M=new Wu(l,E),D=WN(l,E)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let D;this.getAttributes=function(){return D===void 0&&L(this),D};let j=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=l.getProgramParameter(E,IN)),j},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=zN++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=P,this.fragmentShader=F,this}let aR=0;class sR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new rR(t),i.set(t,s)),s}}class rR{constructor(t){this.id=aR++,this.code=t,this.usedTimes=0}}function oR(o){return o===sr||o===qu||o===Yu}function lR(o,t,i,s,l,u){const h=new Iy,g=new sR,p=new Set,m=[],v=new Map,x=s.logarithmicDepthBuffer,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(M){return p.add(M),M===0?"uv":`uv${M}`}function E(M,D,j,G,Y,ae){const W=G.fog,ue=Y.geometry,oe=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?G.environment:null,Z=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,B=t.get(M.envMap||oe,Z),$=S[M.type];let ne=s.precision;M.precision!==null&&(ne=s.getMaxPrecision(M.precision),ne!==M.precision&&ut("WebGLProgram.getParameters:",M.precision,"not supported, using",ne,"instead."));const de=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Ae=de!==void 0?de.length:0;let ke=0;ue.morphAttributes.position!==void 0&&(ke=1),ue.morphAttributes.normal!==void 0&&(ke=2),ue.morphAttributes.color!==void 0&&(ke=3);let ft,U,J,_e;if($){const Be=ua[$];ft=Be.vertexShader,U=Be.fragmentShader}else{ft=M.vertexShader,U=M.fragmentShader;const Be=g.getVertexShaderStage(M),gt=g.getFragmentShaderStage(M);g.update(M,Be,gt),J=Be.id,_e=gt.id}const Me=o.getRenderTarget(),be=o.state.buffers.depth.getReversed(),He=Y.isInstancedMesh===!0,at=Y.isBatchedMesh===!0,Se=!!M.map,Ge=!!M.matcap,Lt=!!B,St=Lt&&B.isPMREMTexture===!0,sn=!!M.aoMap,It=!!M.lightMap,Ht=!!M.bumpMap&&M.wireframe===!1,st=!!M.normalMap,hn=!!M.displacementMap,ln=!!M.emissiveMap,mn=!!M.metalnessMap,Ln=!!M.roughnessMap,Un=M.anisotropy>0,X=M.clearcoat>0,Gn=M.diffuseRoughness>0,Vt=M.dispersion>0,Yt=M.retroreflectivity>0,Le=M.iridescence>0,Zt=M.sheen>0,it=M.transmission>0,lt=Un&&!!M.anisotropyMap,O=X&&!!M.clearcoatMap,N=X&&!!M.clearcoatNormalMap,te=X&&!!M.clearcoatRoughnessMap,Ee=Gn&&!!M.diffuseRoughnessMap,xe=Le&&!!M.iridescenceMap,Re=Le&&!!M.iridescenceThicknessMap,Ue=Zt&&!!M.sheenColorMap,he=Zt&&!!M.sheenRoughnessMap,pe=!!M.specularMap,Ce=!!M.specularColorMap,qe=!!M.specularIntensityMap,H=it&&!!M.transmissionMap,me=it&&!!M.thicknessMap,Te=!!M.gradientMap,we=!!M.alphaMap,Pe=M.alphaTest>0,Oe=!!M.alphaHash,Ke=!!M.extensions;let ye=Ha;M.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ye=o.toneMapping);const tt=St?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Qe={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:ft,fragmentShader:U,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:_e,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:ne,batching:at,batchingColor:at&&Y._colorsTexture!==null,instancing:He,instancingColor:He&&Y.instanceColor!==null,instancingMorph:He&&Y.morphTexture!==null,outputColorSpace:Me===null?o.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Se,matcap:Ge,envMap:Lt,envMapMode:Lt&&B.mapping,envMapPMREM:St,envMapMaxLod:St?tt.length-1:null,envMapSize:St?tt[0].width:null,aoMap:sn,lightMap:It,bumpMap:Ht,normalMap:st,displacementMap:hn,emissiveMap:ln,normalMapObjectSpace:st&&M.normalMapType===B2,normalMapTangentSpace:st&&M.normalMapType===i_,packedNormalMap:st&&M.normalMapType===i_&&oR(M.normalMap.format),metalnessMap:mn,roughnessMap:Ln,anisotropy:Un,anisotropyMap:lt,clearcoat:X,clearcoatMap:O,clearcoatNormalMap:N,clearcoatRoughnessMap:te,diffuseRoughness:Gn,diffuseRoughnessMap:Ee,dispersion:Vt,retroreflection:Yt,iridescence:Le,iridescenceMap:xe,iridescenceThicknessMap:Re,sheen:Zt,sheenColorMap:Ue,sheenRoughnessMap:he,specularMap:pe,specularColorMap:Ce,specularIntensityMap:qe,transmission:it,transmissionMap:H,thicknessMap:me,gradientMap:Te,opaque:M.transparent===!1&&M.blending===Cl&&M.alphaToCoverage===!1,alphaMap:we,alphaTest:Pe,alphaHash:Oe,combine:M.combine,mapUv:Se&&T(M.map.channel),aoMapUv:sn&&T(M.aoMap.channel),lightMapUv:It&&T(M.lightMap.channel),bumpMapUv:Ht&&T(M.bumpMap.channel),normalMapUv:st&&T(M.normalMap.channel),displacementMapUv:hn&&T(M.displacementMap.channel),emissiveMapUv:ln&&T(M.emissiveMap.channel),metalnessMapUv:mn&&T(M.metalnessMap.channel),roughnessMapUv:Ln&&T(M.roughnessMap.channel),anisotropyMapUv:lt&&T(M.anisotropyMap.channel),clearcoatMapUv:O&&T(M.clearcoatMap.channel),clearcoatNormalMapUv:N&&T(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&T(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&T(M.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&T(M.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&T(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&T(M.sheenColorMap.channel),sheenRoughnessMapUv:he&&T(M.sheenRoughnessMap.channel),specularMapUv:pe&&T(M.specularMap.channel),specularColorMapUv:Ce&&T(M.specularColorMap.channel),specularIntensityMapUv:qe&&T(M.specularIntensityMap.channel),transmissionMapUv:H&&T(M.transmissionMap.channel),thicknessMapUv:me&&T(M.thicknessMap.channel),alphaMapUv:we&&T(M.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(st||Un),vertexNormals:!!ue.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ue.attributes.uv&&(Se||we),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||ue.attributes.normal===void 0&&st===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:be,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:ue.attributes.position!==void 0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:ke,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbeGrids:ae.filter(Be=>Be.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:M.dithering,shadowMapEnabled:o.shadowMap.enabled&&j.length>0,shadowMapType:o.shadowMap.type,toneMapping:ye,decodeVideoTexture:Se&&M.map.isVideoTexture===!0&&Ct.getTransfer(M.map.colorSpace)===qt,decodeVideoTextureEmissive:ln&&M.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(M.emissiveMap.colorSpace)===qt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===da,flipSided:M.side===oi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ke&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&M.extensions.multiDraw===!0||at)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qe.vertexUv1s=p.has(1),Qe.vertexUv2s=p.has(2),Qe.vertexUv3s=p.has(3),p.clear(),Qe}function C(M){const D=[];if(M.shaderID?D.push(M.shaderID):(D.push(M.customVertexShaderID),D.push(M.customFragmentShaderID)),M.defines!==void 0)for(const j in M.defines)D.push(j),D.push(M.defines[j]);return M.isRawShaderMaterial===!1&&(b(D,M),y(D,M)),D.push(M.customProgramCacheKey),D.join()}function b(M,D){M.push(D.precision),M.push(D.outputColorSpace),M.push(D.envMapMode),M.push(D.envMapPMREM),M.push(D.envMapMaxLod),M.push(D.envMapSize),M.push(D.mapUv),M.push(D.alphaMapUv),M.push(D.lightMapUv),M.push(D.aoMapUv),M.push(D.bumpMapUv),M.push(D.normalMapUv),M.push(D.displacementMapUv),M.push(D.emissiveMapUv),M.push(D.metalnessMapUv),M.push(D.roughnessMapUv),M.push(D.anisotropyMapUv),M.push(D.clearcoatMapUv),M.push(D.clearcoatNormalMapUv),M.push(D.clearcoatRoughnessMapUv),M.push(D.diffuseRoughnessMapUv),M.push(D.iridescenceMapUv),M.push(D.iridescenceThicknessMapUv),M.push(D.sheenColorMapUv),M.push(D.sheenRoughnessMapUv),M.push(D.specularMapUv),M.push(D.specularColorMapUv),M.push(D.specularIntensityMapUv),M.push(D.transmissionMapUv),M.push(D.thicknessMapUv),M.push(D.combine),M.push(D.fogExp2),M.push(D.sizeAttenuation),M.push(D.morphTargetsCount),M.push(D.numSunLights),M.push(D.numDirLights),M.push(D.numPointLights),M.push(D.numSpotLights),M.push(D.numSpotLightMaps),M.push(D.numHemiLights),M.push(D.numRectAreaLights),M.push(D.numSunLightShadows),M.push(D.numDirLightShadows),M.push(D.numPointLightShadows),M.push(D.numSpotLightShadows),M.push(D.numSpotLightShadowsWithMaps),M.push(D.numLightProbeGrids),M.push(D.shadowMapType),M.push(D.toneMapping),M.push(D.numClippingPlanes),M.push(D.numClipIntersection),M.push(D.depthPacking)}function y(M,D){h.disableAll(),D.instancing&&h.enable(0),D.instancingColor&&h.enable(1),D.instancingMorph&&h.enable(2),D.matcap&&h.enable(3),D.envMap&&h.enable(4),D.normalMapObjectSpace&&h.enable(5),D.normalMapTangentSpace&&h.enable(6),D.clearcoat&&h.enable(7),D.iridescence&&h.enable(8),D.alphaTest&&h.enable(9),D.vertexColors&&h.enable(10),D.vertexAlphas&&h.enable(11),D.vertexUv1s&&h.enable(12),D.vertexUv2s&&h.enable(13),D.vertexUv3s&&h.enable(14),D.vertexTangents&&h.enable(15),D.anisotropy&&h.enable(16),D.alphaHash&&h.enable(17),D.batching&&h.enable(18),D.dispersion&&h.enable(19),D.retroreflection&&h.enable(24),D.diffuseRoughness&&h.enable(25),D.batchingColor&&h.enable(20),D.gradientMap&&h.enable(21),D.packedNormalMap&&h.enable(22),D.vertexNormals&&h.enable(23),M.push(h.mask),h.disableAll(),D.fog&&h.enable(0),D.useFog&&h.enable(1),D.flatShading&&h.enable(2),D.logarithmicDepthBuffer&&h.enable(3),D.reversedDepthBuffer&&h.enable(4),D.skinning&&h.enable(5),D.morphTargets&&h.enable(6),D.morphNormals&&h.enable(7),D.morphColors&&h.enable(8),D.premultipliedAlpha&&h.enable(9),D.shadowMapEnabled&&h.enable(10),D.doubleSided&&h.enable(11),D.flipSided&&h.enable(12),D.useDepthPacking&&h.enable(13),D.dithering&&h.enable(14),D.transmission&&h.enable(15),D.sheen&&h.enable(16),D.opaque&&h.enable(17),D.pointsUvs&&h.enable(18),D.decodeVideoTexture&&h.enable(19),D.decodeVideoTextureEmissive&&h.enable(20),D.alphaToCoverage&&h.enable(21),D.numLightProbeGrids>0&&h.enable(22),D.hasPositionAttribute&&h.enable(23),M.push(h.mask)}function A(M){const D=S[M.type];let j;if(D){const G=ua[D];j=RT.clone(G.uniforms)}else j=M.uniforms;return j}function I(M,D){let j=v.get(D);return j!==void 0?++j.usedTimes:(j=new iR(o,D,M,l),m.push(j),v.set(D,j)),j}function P(M){if(--M.usedTimes===0){const D=m.indexOf(M);m[D]=m[m.length-1],m.pop(),v.delete(M.cacheKey),M.destroy()}}function F(M){g.remove(M)}function L(){g.dispose()}return{getParameters:E,getProgramCacheKey:C,getUniforms:A,acquireProgram:I,releaseProgram:P,releaseShaderCache:F,programs:m,dispose:L}}function cR(){let o=new WeakMap;function t(h){return o.has(h)}function i(h){let g=o.get(h);return g===void 0&&(g={},o.set(h,g)),g}function s(h){o.delete(h)}function l(h,g,p){o.get(h)[g]=p}function u(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:u}}function uR(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function J_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function $_(){const o=[];let t=0;const i=[],s=[],l=[];function u(){t=0,i.length=0,s.length=0,l.length=0}function h(S){let T=0;return S.isInstancedMesh&&(T+=2),S.isSkinnedMesh&&(T+=1),T}function g(S,T,E,C,b,y){let A=o[t];return A===void 0?(A={id:S.id,object:S,geometry:T,material:E,materialVariant:h(S),groupOrder:C,renderOrder:S.renderOrder,z:b,group:y},o[t]=A):(A.id=S.id,A.object=S,A.geometry=T,A.material=E,A.materialVariant=h(S),A.groupOrder=C,A.renderOrder=S.renderOrder,A.z=b,A.group=y),t++,A}function p(S,T,E,C,b,y,A){A.reversedDepth===!0&&(b=-b);const I=g(S,T,E,C,b,y);E.transmission>0?s.push(I):E.transparent===!0?l.push(I):i.push(I)}function m(S,T,E,C,b,y){const A=g(S,T,E,C,b,y);E.transmission>0?s.unshift(A):E.transparent===!0?l.unshift(A):i.unshift(A)}function v(S,T){i.length>1&&i.sort(S||uR),s.length>1&&s.sort(T||J_),l.length>1&&l.sort(T||J_)}function x(){for(let S=t,T=o.length;S<T;S++){const E=o[S];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:p,unshift:m,finish:x,sort:v}}function dR(){let o=new WeakMap;function t(s,l){const u=o.get(s);let h;return u===void 0?(h=new $_,o.set(s,[h])):l>=u.length?(h=new $_,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function fR(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new ce,color:new Pt};break;case"SpotLight":i={position:new ce,direction:new ce,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ce,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ce,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":i={color:new Pt,position:new ce,halfWidth:new ce,halfHeight:new ce};break}return o[t.id]=i,i}}}function hR(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let mR=0;function pR(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function gR(o){const t=new fR,i=hR(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},l=new ce,u=new fn,h=new fn;function g(m){let v=0,x=0,S=0,T=0,E=0,C=0,b=0,y=0,A=0,I=0,P=0,F=0,L=0,M=0,D=0,j=0;m.sort(pR);for(let Y=0,ae=m.length;Y<ae;Y++){const W=m[Y],ue=W.color,oe=W.intensity,Z=W.distance;let B=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===sr?B=W.shadow.map.texture:B=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)v+=ue.r*oe,x+=ue.g*oe,S+=ue.b*oe;else if(W.isSunLight){const $=t.get(W);if($.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const ne=W.shadow,de=i.get(W);de.shadowIntensity=ne.intensity,de.shadowBias=ne.bias,de.shadowNormalBias=ne.normalBias,de.shadowRadius=ne.radius,de.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),s.sunShadow[E]=de,s.sunShadowMap[E]=B;const Ae=ne.getViewportCount();for(let ke=0;ke<Ae;ke++)s.sunShadowMatrix[C+ke]=ne.getMatrix(ke),s.sunShadowCascade[C+ke]=ne._cascadeData[ke];C+=Ae,E++}s.sun[T]=$,T++}else if(W.isDirectionalLight){const $=t.get(W);if($.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){const ne=W.shadow,de=i.get(W);de.shadowIntensity=ne.intensity,de.shadowBias=ne.bias,de.shadowNormalBias=ne.normalBias,de.shadowRadius=ne.radius,de.shadowMapSize=ne.mapSize,s.directionalShadow[b]=de,s.directionalShadowMap[b]=B,s.directionalShadowMatrix[b]=W.shadow.matrix,F++}s.directional[b]=$,b++}else if(W.isSpotLight){const $=t.get(W);$.position.setFromMatrixPosition(W.matrixWorld),$.color.copy(ue).multiplyScalar(oe),$.distance=Z,$.coneCos=Math.cos(W.angle),$.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),$.decay=W.decay,s.spot[A]=$;const ne=W.shadow;if(W.map&&(s.spotLightMap[D]=W.map,D++,ne.updateMatrices(W),W.castShadow&&j++),s.spotLightMatrix[A]=ne.matrix,W.castShadow){const de=i.get(W);de.shadowIntensity=ne.intensity,de.shadowBias=ne.bias,de.shadowNormalBias=ne.normalBias,de.shadowRadius=ne.radius,de.shadowMapSize=ne.mapSize,s.spotShadow[A]=de,s.spotShadowMap[A]=B,M++}A++}else if(W.isRectAreaLight){const $=t.get(W);$.color.copy(ue).multiplyScalar(oe),$.halfWidth.set(W.width*.5,0,0),$.halfHeight.set(0,W.height*.5,0),s.rectArea[I]=$,I++}else if(W.isPointLight){const $=t.get(W);if($.color.copy(W.color).multiplyScalar(W.intensity),$.distance=W.distance,$.decay=W.decay,W.castShadow){const ne=W.shadow,de=i.get(W);de.shadowIntensity=ne.intensity,de.shadowBias=ne.bias,de.shadowNormalBias=ne.normalBias,de.shadowRadius=ne.radius,de.shadowMapSize=ne.mapSize,de.shadowCameraNear=ne.camera.near,de.shadowCameraFar=ne.camera.far,s.pointShadow[y]=de,s.pointShadowMap[y]=B,s.pointShadowMatrix[y]=W.shadow.matrix,L++}s.point[y]=$,y++}else if(W.isHemisphereLight){const $=t.get(W);$.skyColor.copy(W.color).multiplyScalar(oe),$.groundColor.copy(W.groundColor).multiplyScalar(oe),s.hemi[P]=$,P++}}I>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ve.LTC_FLOAT_1,s.rectAreaLTC2=Ve.LTC_FLOAT_2):(s.rectAreaLTC1=Ve.LTC_HALF_1,s.rectAreaLTC2=Ve.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=x,s.ambient[2]=S;const G=s.hash;(G.sunLength!==T||G.directionalLength!==b||G.pointLength!==y||G.spotLength!==A||G.rectAreaLength!==I||G.hemiLength!==P||G.numSunShadows!==E||G.numDirectionalShadows!==F||G.numPointShadows!==L||G.numSpotShadows!==M||G.numSpotMaps!==D)&&(s.sun.length=T,s.directional.length=b,s.spot.length=A,s.rectArea.length=I,s.point.length=y,s.hemi.length=P,s.sunShadow.length=E,s.sunShadowMap.length=E,s.sunShadowMatrix.length=C,s.sunShadowCascade.length=C,s.directionalShadow.length=F,s.directionalShadowMap.length=F,s.directionalShadowMatrix.length=F,s.pointShadow.length=L,s.pointShadowMap.length=L,s.pointShadowMatrix.length=L,s.spotShadow.length=M,s.spotShadowMap.length=M,s.spotLightMatrix.length=M+D-j,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=j,G.sunLength=T,G.directionalLength=b,G.pointLength=y,G.spotLength=A,G.rectAreaLength=I,G.hemiLength=P,G.numSunShadows=E,G.numDirectionalShadows=F,G.numPointShadows=L,G.numSpotShadows=M,G.numSpotMaps=D,s.version=mR++)}function p(m,v){let x=0,S=0,T=0,E=0,C=0,b=0;const y=v.matrixWorldInverse;for(let A=0,I=m.length;A<I;A++){const P=m[A];if(P.isSunLight){const F=s.sun[x];F.direction.setFromMatrixPosition(P.matrixWorld),F.direction.transformDirection(y),x++}else if(P.isDirectionalLight){const F=s.directional[S];F.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),F.direction.sub(l),F.direction.transformDirection(y),S++}else if(P.isSpotLight){const F=s.spot[E];F.position.setFromMatrixPosition(P.matrixWorld),F.position.applyMatrix4(y),F.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),F.direction.sub(l),F.direction.transformDirection(y),E++}else if(P.isRectAreaLight){const F=s.rectArea[C];F.position.setFromMatrixPosition(P.matrixWorld),F.position.applyMatrix4(y),h.identity(),u.copy(P.matrixWorld),u.premultiply(y),h.extractRotation(u),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),F.halfWidth.applyMatrix4(h),F.halfHeight.applyMatrix4(h),C++}else if(P.isPointLight){const F=s.point[T];F.position.setFromMatrixPosition(P.matrixWorld),F.position.applyMatrix4(y),T++}else if(P.isHemisphereLight){const F=s.hemi[b];F.direction.setFromMatrixPosition(P.matrixWorld),F.direction.transformDirection(y),b++}}}return{setup:g,setupView:p,state:s}}function ey(o){const t=new gR(o),i=[],s=[],l=[];function u(x){v.camera=x,i.length=0,s.length=0,l.length=0}function h(x){x.isLightProbeGrid?l.push(x):i.push(x)}function g(x){s.push(x)}function p(){t.setup(i),l.sort((x,S)=>x.priority-S.priority||x.id-S.id)}function m(x){t.setupView(i,x)}const v={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:v,setupLights:p,setupLightsView:m,pushLight:h,pushShadow:g}}function xR(o){let t=new WeakMap;function i(l,u=0){const h=t.get(l);let g;return h===void 0?(g=new ey(o),t.set(l,[g])):u>=h.length?(g=new ey(o),h.push(g)):g=h[u],g}function s(){t=new WeakMap}return{get:i,dispose:s}}const vR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_R=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yR=[new ce(1,0,0),new ce(-1,0,0),new ce(0,1,0),new ce(0,-1,0),new ce(0,0,1),new ce(0,0,-1)],SR=[new ce(0,-1,0),new ce(0,-1,0),new ce(0,0,1),new ce(0,0,-1),new ce(0,-1,0),new ce(0,-1,0)],ty=new fn,Al=new ce,mm=new ce;function bR(o,t,i){let s=new $u;const l=new Dt,u=new Dt,h=new on,g=new UT,p=new OT,m={},v=i.maxTextureSize,x={[ir]:oi,[oi]:ir,[da]:da},S=new or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:vR,fragmentShader:_R}),T=S.clone();T.defines.HORIZONTAL_PASS=1;const E=new Li;E.setAttribute("position",new Va(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Ns(E,S),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fu;let y=this.type;this.render=function(L,M,D){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||L.length===0)return;this.type===g2&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fu);const j=o.getRenderTarget(),G=o.getActiveCubeFace(),Y=o.getActiveMipmapLevel(),ae=o.state;ae.setBlending(ho),ae.buffers.depth.getReversed()===!0?ae.buffers.color.setClear(0,0,0,0):ae.buffers.color.setClear(1,1,1,1),ae.buffers.depth.setTest(!0),ae.setScissorTest(!1);const W=y!==this.type;W&&M.traverse(function(ue){ue.material&&(Array.isArray(ue.material)?ue.material.forEach(oe=>oe.needsUpdate=!0):ue.material.needsUpdate=!0)});for(let ue=0,oe=L.length;ue<oe;ue++){const Z=L[ue],B=Z.shadow;if(B===void 0){ut("WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;l.copy(B.mapSize);const $=B.getFrameExtents();l.multiply($),u.copy(B.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(u.x=Math.floor(v/$.x),l.x=u.x*$.x,B.mapSize.x=u.x),l.y>v&&(u.y=Math.floor(v/$.y),l.y=u.y*$.y,B.mapSize.y=u.y));const ne=o.state.buffers.depth.getReversed();if(B.camera._reversedDepth=ne,B.map===null||W===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===wl){if(Z.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ha(l.x,l.y,{format:sr,type:pa,minFilter:ri,magFilter:ri,generateMipmaps:!1}),B.map.texture.name=Z.name+".shadowMap",B.map.depthTexture=new xo(l.x,l.y,Wi),B.map.depthTexture.name=Z.name+".shadowMapDepth",B.map.depthTexture.format=ka,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xn,B.map.depthTexture.magFilter=xn}else Z.isPointLight?(B.map=new Mp(l.x),B.map.depthTexture=new jy(l.x,ma)):(B.map=new ha(l.x,l.y),B.map.depthTexture=new xo(l.x,l.y,ma)),B.map.depthTexture.name=Z.name+".shadowMap",B.map.depthTexture.format=ka,this.type===Fu?(B.map.depthTexture.compareFunction=ne?Ly:Dy,B.map.depthTexture.minFilter=ri,B.map.depthTexture.magFilter=ri):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xn,B.map.depthTexture.magFilter=xn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==l.x||B.map.height!==l.y)&&B.map.setSize(l.x,l.y);const de=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Z.isPointLight!==!0&&B.updateMatrices(Z,D);const Ae=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:D.layers;for(let ke=0;ke<de;ke++){const ft=B.getCamera(ke);if(Z.isPointLight){const U=B.camera,J=B.matrix,_e=Z.distance||U.far;_e!==U.far&&(U.far=_e,U.updateProjectionMatrix()),Al.setFromMatrixPosition(Z.matrixWorld),U.position.copy(Al),mm.copy(U.position),mm.add(yR[ke]),U.up.copy(SR[ke]),U.lookAt(mm),U.updateMatrixWorld(),J.makeTranslation(-Al.x,-Al.y,-Al.z),ty.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),B._frustum.setFromProjectionMatrix(ty,U.coordinateSystem,U.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)o.setRenderTarget(B.map,ke),o.clear();else{ke===0&&(o.setRenderTarget(B.map),o.clear());const U=B.getViewport(ke);h.set(u.x*U.x,u.y*U.y,u.x*U.z,u.y*U.w),ae.viewport(h)}s=B.getFrustum(ke),P(M,D,ft,Z,Ae,this.type)}B.isPointLightShadow!==!0&&this.type===wl&&A(B,D),B.needsUpdate=!1}y=this.type,b.needsUpdate=!1,o.setRenderTarget(j,G,Y)};function A(L,M){const D=t.update(C);S.defines.VSM_SAMPLES!==L.blurSamples&&(S.defines.VSM_SAMPLES=L.blurSamples,T.defines.VSM_SAMPLES=L.blurSamples,S.needsUpdate=!0,T.needsUpdate=!0),L.mapPass===null?L.mapPass=new ha(l.x,l.y,{format:sr,type:pa}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),S.uniforms.shadow_pass.value=L.map.depthTexture,S.uniforms.resolution.value.set(L.map.width,L.map.height),S.uniforms.radius.value=L.radius,o.setRenderTarget(L.mapPass),o.clear(),o.renderBufferDirect(M,null,D,S,C,null),T.uniforms.shadow_pass.value=L.mapPass.texture,T.uniforms.resolution.value.set(L.map.width,L.map.height),T.uniforms.radius.value=L.radius,o.setRenderTarget(L.map),o.clear(),o.renderBufferDirect(M,null,D,T,C,null)}function I(L,M,D,j){let G=null;const Y=D.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(Y!==void 0)G=Y;else if(G=D.isPointLight===!0?p:g,o.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const ae=G.uuid,W=M.uuid;let ue=m[ae];ue===void 0&&(ue={},m[ae]=ue);let oe=ue[W];oe===void 0&&(oe=G.clone(),ue[W]=oe,M.addEventListener("dispose",F)),G=oe}if(G.visible=M.visible,G.wireframe=M.wireframe,j===wl?G.side=M.shadowSide!==null?M.shadowSide:M.side:G.side=M.shadowSide!==null?M.shadowSide:x[M.side],G.alphaMap=M.alphaMap,G.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,G.map=M.map,G.clipShadows=M.clipShadows,G.clippingPlanes=M.clippingPlanes,G.clipIntersection=M.clipIntersection,G.displacementMap=M.displacementMap,G.displacementScale=M.displacementScale,G.displacementBias=M.displacementBias,G.wireframeLinewidth=M.wireframeLinewidth,G.linewidth=M.linewidth,D.isPointLight===!0&&G.isMeshDistanceMaterial===!0){const ae=o.properties.get(G);ae.light=D}return G}function P(L,M,D,j,G,Y){if(L.visible===!1)return;if(L.layers.test(G)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&Y===wl)&&(!L.frustumCulled||L.intersectsFrustum(s))){L.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,L.matrixWorld);const ue=t.update(L),oe=L.material;if(Array.isArray(oe)){const Z=ue.groups;for(let B=0,$=Z.length;B<$;B++){const ne=Z[B],de=oe[ne.materialIndex];if(de&&de.visible){const Ae=I(L,de,j,Y);L.onBeforeShadow(o,L,M,D,ue,Ae,ne),o.renderBufferDirect(D,null,ue,Ae,L,ne),L.onAfterShadow(o,L,M,D,ue,Ae,ne)}}}else if(oe.visible){const Z=I(L,oe,j,Y);L.onBeforeShadow(o,L,M,D,ue,Z,null),o.renderBufferDirect(D,null,ue,Z,L,null),L.onAfterShadow(o,L,M,D,ue,Z,null)}}const W=L.children;for(let ue=0,oe=W.length;ue<oe;ue++)P(W[ue],M,D,j,G,Y)}function F(L){L.target.removeEventListener("dispose",F);for(const D in m){const j=m[D],G=L.target.uuid;G in j&&(j[G].dispose(),delete j[G])}}}function MR(o,t){function i(){let H=!1;const me=new on;let Te=null;const we=new on(0,0,0,0);return{setMask:function(Pe){Te!==Pe&&!H&&(o.colorMask(Pe,Pe,Pe,Pe),Te=Pe)},setLocked:function(Pe){H=Pe},setClear:function(Pe,Oe,Ke,ye,tt){tt===!0&&(Pe*=ye,Oe*=ye,Ke*=ye),me.set(Pe,Oe,Ke,ye),we.equals(me)===!1&&(o.clearColor(Pe,Oe,Ke,ye),we.copy(me))},reset:function(){H=!1,Te=null,we.set(-1,0,0,0)}}}function s(){let H=!1,me=!1,Te=null,we=null,Pe=null;return{setReversed:function(Oe){if(me!==Oe){const Ke=t.get("EXT_clip_control");Oe?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),me=Oe;const ye=Pe;Pe=null,this.setClear(ye)}},getReversed:function(){return me},setTest:function(Oe){Oe?be(o.DEPTH_TEST):He(o.DEPTH_TEST)},setMask:function(Oe){Te!==Oe&&!H&&(o.depthMask(Oe),Te=Oe)},setFunc:function(Oe){if(me&&(Oe=K2[Oe]),we!==Oe){switch(Oe){case vm:o.depthFunc(o.NEVER);break;case _m:o.depthFunc(o.ALWAYS);break;case ym:o.depthFunc(o.LESS);break;case Ol:o.depthFunc(o.LEQUAL);break;case Sm:o.depthFunc(o.EQUAL);break;case bm:o.depthFunc(o.GEQUAL);break;case Mm:o.depthFunc(o.GREATER);break;case Em:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}we=Oe}},setLocked:function(Oe){H=Oe},setClear:function(Oe){Pe!==Oe&&(Pe=Oe,me&&(Oe=1-Oe),o.clearDepth(Oe))},reset:function(){H=!1,Te=null,we=null,Pe=null,me=!1}}}function l(){let H=!1,me=null,Te=null,we=null,Pe=null,Oe=null,Ke=null,ye=null,tt=null;return{setTest:function(Qe){H||(Qe?be(o.STENCIL_TEST):He(o.STENCIL_TEST))},setMask:function(Qe){me!==Qe&&!H&&(o.stencilMask(Qe),me=Qe)},setFunc:function(Qe,Be,gt){(Te!==Qe||we!==Be||Pe!==gt)&&(o.stencilFunc(Qe,Be,gt),Te=Qe,we=Be,Pe=gt)},setOp:function(Qe,Be,gt){(Oe!==Qe||Ke!==Be||ye!==gt)&&(o.stencilOp(Qe,Be,gt),Oe=Qe,Ke=Be,ye=gt)},setLocked:function(Qe){H=Qe},setClear:function(Qe){tt!==Qe&&(o.clearStencil(Qe),tt=Qe)},reset:function(){H=!1,me=null,Te=null,we=null,Pe=null,Oe=null,Ke=null,ye=null,tt=null}}}const u=new i,h=new s,g=new l;let p={};const m=new WeakMap;let v={},x={},S={},T=new WeakMap,E=[],C=null,b=!1,y=null,A=null,I=null,P=null,F=null,L=null,M=null,D=new Pt(0,0,0),j=0,G=!1,Y=null,ae=null,W=null,ue=null,oe=null;const Z=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,$=0;const ne=o.getParameter(o.VERSION);ne.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(ne)[1]),B=$>=1):ne.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),B=$>=2);let de=null,Ae={};const ke=o.getParameter(o.SCISSOR_BOX),ft=o.getParameter(o.VIEWPORT),U=new on().fromArray(ke),J=new on().fromArray(ft);function _e(H,me,Te,we){const Pe=new Uint8Array(4),Oe=o.createTexture();o.bindTexture(H,Oe),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ke=0;Ke<Te;Ke++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(me,0,o.RGBA,1,1,we,0,o.RGBA,o.UNSIGNED_BYTE,Pe):o.texImage2D(me+Ke,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Pe);return Oe}const Me={};Me[o.TEXTURE_2D]=_e(o.TEXTURE_2D,o.TEXTURE_2D,1),Me[o.TEXTURE_CUBE_MAP]=_e(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[o.TEXTURE_2D_ARRAY]=_e(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Me[o.TEXTURE_3D]=_e(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),g.setClear(0),be(o.DEPTH_TEST),h.setFunc(Ol),st(!1),hn($v),be(o.CULL_FACE),It(ho);function be(H){v[H]!==!0&&(o.enable(H),v[H]=!0)}function He(H){v[H]!==!1&&(o.disable(H),v[H]=!1)}function at(H,me){return H===o.FRAMEBUFFER?S[o.DRAW_FRAMEBUFFER]===me&&S[o.READ_FRAMEBUFFER]===me?!1:(o.bindFramebuffer(o.FRAMEBUFFER,me),S[o.DRAW_FRAMEBUFFER]=me,S[o.READ_FRAMEBUFFER]=me,!0):S[H]===me?!1:(o.bindFramebuffer(H,me),S[H]=me,!0)}function Se(H){return H===o.FRAMEBUFFER&&(H=o.DRAW_FRAMEBUFFER),S[H]||null}function Ge(H,me){let Te=E,we=!1;if(H){Te=T.get(me),Te===void 0&&(Te=[],T.set(me,Te));const Pe=H.textures;if(Te.length!==Pe.length||Te[0]!==o.COLOR_ATTACHMENT0){for(let Oe=0,Ke=Pe.length;Oe<Ke;Oe++)Te[Oe]=o.COLOR_ATTACHMENT0+Oe;Te.length=Pe.length,we=!0}}else Te[0]!==o.BACK&&(Te[0]=o.BACK,we=!0);we&&o.drawBuffers(Te)}function Lt(H){return C!==H?(o.useProgram(H),C=H,!0):!1}const St={[fo]:o.FUNC_ADD,[v2]:o.FUNC_SUBTRACT,[_2]:o.FUNC_REVERSE_SUBTRACT};St[y2]=o.MIN,St[S2]=o.MAX;const sn={[b2]:o.ZERO,[M2]:o.ONE,[E2]:o.SRC_COLOR,[hy]:o.SRC_ALPHA,[C2]:o.SRC_ALPHA_SATURATE,[N2]:o.DST_COLOR,[A2]:o.DST_ALPHA,[T2]:o.ONE_MINUS_SRC_COLOR,[my]:o.ONE_MINUS_SRC_ALPHA,[R2]:o.ONE_MINUS_DST_COLOR,[w2]:o.ONE_MINUS_DST_ALPHA,[D2]:o.CONSTANT_COLOR,[L2]:o.ONE_MINUS_CONSTANT_COLOR,[U2]:o.CONSTANT_ALPHA,[O2]:o.ONE_MINUS_CONSTANT_ALPHA};function It(H,me,Te,we,Pe,Oe,Ke,ye,tt,Qe){if(H===ho){b===!0&&(He(o.BLEND),b=!1);return}if(b===!1&&(be(o.BLEND),b=!0),H!==x2){if(H!==y||Qe!==G){if((A!==fo||F!==fo)&&(o.blendEquation(o.FUNC_ADD),A=fo,F=fo),Qe)switch(H){case Cl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case xm:o.blendFunc(o.ONE,o.ONE);break;case e_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case t_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Bt("WebGLState: Invalid blending: ",H);break}else switch(H){case Cl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case xm:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case e_:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case t_:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",H);break}I=null,P=null,L=null,M=null,D.set(0,0,0),j=0,y=H,G=Qe}return}Pe=Pe||me,Oe=Oe||Te,Ke=Ke||we,(me!==A||Pe!==F)&&(o.blendEquationSeparate(St[me],St[Pe]),A=me,F=Pe),(Te!==I||we!==P||Oe!==L||Ke!==M)&&(o.blendFuncSeparate(sn[Te],sn[we],sn[Oe],sn[Ke]),I=Te,P=we,L=Oe,M=Ke),(ye.equals(D)===!1||tt!==j)&&(o.blendColor(ye.r,ye.g,ye.b,tt),D.copy(ye),j=tt),y=H,G=!1}function Ht(H,me){H.side===da?He(o.CULL_FACE):be(o.CULL_FACE);let Te=H.side===oi;me&&(Te=!Te),st(Te),H.blending===Cl&&H.transparent===!1?It(ho):It(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),h.setFunc(H.depthFunc),h.setTest(H.depthTest),h.setMask(H.depthWrite),u.setMask(H.colorWrite);const we=H.stencilWrite;g.setTest(we),we&&(g.setMask(H.stencilWriteMask),g.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),g.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),mn(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?be(o.SAMPLE_ALPHA_TO_COVERAGE):He(o.SAMPLE_ALPHA_TO_COVERAGE)}function st(H){Y!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),Y=H)}function hn(H){H!==m2?(be(o.CULL_FACE),H!==ae&&(H===$v?o.cullFace(o.BACK):H===p2?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):He(o.CULL_FACE),ae=H}function ln(H){H!==W&&(B&&o.lineWidth(H),W=H)}function mn(H,me,Te){H?(be(o.POLYGON_OFFSET_FILL),(ue!==me||oe!==Te)&&(ue=me,oe=Te,h.getReversed()&&(me=-me,Te=-Te),o.polygonOffset(me,Te))):He(o.POLYGON_OFFSET_FILL)}function Ln(H){H?be(o.SCISSOR_TEST):He(o.SCISSOR_TEST)}function Un(H){H===void 0&&(H=o.TEXTURE0+Z-1),de!==H&&(o.activeTexture(H),de=H)}function X(H,me,Te){Te===void 0&&(de===null?Te=o.TEXTURE0+Z-1:Te=de);let we=Ae[Te];we===void 0&&(we={type:void 0,texture:void 0},Ae[Te]=we),(we.type!==H||we.texture!==me)&&(de!==Te&&(o.activeTexture(Te),de=Te),o.bindTexture(H,me||Me[H]),we.type=H,we.texture=me)}function Gn(){const H=Ae[de];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Vt(){try{o.compressedTexImage2D(...arguments)}catch(H){Bt("WebGLState:",H)}}function Yt(){try{o.compressedTexImage3D(...arguments)}catch(H){Bt("WebGLState:",H)}}function Le(){try{o.texSubImage2D(...arguments)}catch(H){Bt("WebGLState:",H)}}function Zt(){try{o.texSubImage3D(...arguments)}catch(H){Bt("WebGLState:",H)}}function it(){try{o.compressedTexSubImage2D(...arguments)}catch(H){Bt("WebGLState:",H)}}function lt(){try{o.compressedTexSubImage3D(...arguments)}catch(H){Bt("WebGLState:",H)}}function O(){try{o.texStorage2D(...arguments)}catch(H){Bt("WebGLState:",H)}}function N(){try{o.texStorage3D(...arguments)}catch(H){Bt("WebGLState:",H)}}function te(){try{o.texImage2D(...arguments)}catch(H){Bt("WebGLState:",H)}}function Ee(){try{o.texImage3D(...arguments)}catch(H){Bt("WebGLState:",H)}}function xe(H){return x[H]!==void 0?x[H]:o.getParameter(H)}function Re(H,me){x[H]!==me&&(o.pixelStorei(H,me),x[H]=me)}function Ue(H){U.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),U.copy(H))}function he(H){J.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),J.copy(H))}function pe(H,me){let Te=m.get(me);Te===void 0&&(Te=new WeakMap,m.set(me,Te));let we=Te.get(H);we===void 0&&(we=o.getUniformBlockIndex(me,H.name),o.uniformBlockBinding(me,we,we),Te.set(H,we))}function Ce(H,me,Te){const Pe=m.get(me).get(H);p[Pe]!==Te&&(o.bindBufferBase(o.UNIFORM_BUFFER,Pe,Te),p[Pe]=Te)}function qe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),v={},x={},de=null,Ae={},S={},p={},T=new WeakMap,E=[],C=null,b=!1,y=null,A=null,I=null,P=null,F=null,L=null,M=null,D=new Pt(0,0,0),j=0,G=!1,Y=null,ae=null,W=null,ue=null,oe=null,U.set(0,0,o.canvas.width,o.canvas.height),J.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),g.reset()}return{buffers:{color:u,depth:h,stencil:g},enable:be,disable:He,bindFramebuffer:at,getBoundFramebuffer:Se,drawBuffers:Ge,useProgram:Lt,setBlending:It,setMaterial:Ht,setFlipSided:st,setCullFace:hn,setLineWidth:ln,setPolygonOffset:mn,setScissorTest:Ln,activeTexture:Un,bindTexture:X,unbindTexture:Gn,compressedTexImage2D:Vt,compressedTexImage3D:Yt,texImage2D:te,texImage3D:Ee,pixelStorei:Re,getParameter:xe,updateUBOMapping:pe,uniformBlockBinding:Ce,texStorage2D:O,texStorage3D:N,texSubImage2D:Le,texSubImage3D:Zt,compressedTexSubImage2D:it,compressedTexSubImage3D:lt,scissor:Ue,viewport:he,reset:qe}}function ER(o,t,i,s,l,u,h){const g=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Dt,v=new WeakMap,x=new Set;let S;const T=new WeakMap,E=new Set,C=new FinalizationRegistry(O=>E.delete(O));let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(O,N){return b?new OffscreenCanvas(O,N):Ju("canvas")}function A(O,N,te){let Ee=1;const xe=lt(O);if((xe.width>te||xe.height>te)&&(Ee=te/Math.max(xe.width,xe.height)),Ee<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const Re=Math.floor(Ee*xe.width),Ue=Math.floor(Ee*xe.height);S===void 0&&(S=y(Re,Ue));const he=N?y(Re,Ue):S;return he.width=Re,he.height=Ue,he.getContext("2d").drawImage(O,0,0,Re,Ue),ut("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+Re+"x"+Ue+")."),he}else return"data"in O&&ut("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),O;return O}function I(O){return O.type===Wi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function P(O){o.generateMipmap(O)}function F(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(O,N,te,Ee,xe,Re=!1){if(O!==null){if(o[O]!==void 0)return o[O];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Ue;Ee&&(Ue=t.get("EXT_texture_norm16"),Ue||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=N;if(N===o.RED&&(te===o.FLOAT&&(he=o.R32F),te===o.HALF_FLOAT&&(he=o.R16F),te===o.UNSIGNED_BYTE&&(he=o.R8),te===o.UNSIGNED_SHORT&&Ue&&(he=Ue.R16_EXT),te===o.SHORT&&Ue&&(he=Ue.R16_SNORM_EXT)),N===o.RED_INTEGER&&(te===o.UNSIGNED_BYTE&&(he=o.R8UI),te===o.UNSIGNED_SHORT&&(he=o.R16UI),te===o.UNSIGNED_INT&&(he=o.R32UI),te===o.BYTE&&(he=o.R8I),te===o.SHORT&&(he=o.R16I),te===o.INT&&(he=o.R32I)),N===o.RG&&(te===o.FLOAT&&(he=o.RG32F),te===o.HALF_FLOAT&&(he=o.RG16F),te===o.UNSIGNED_BYTE&&(he=o.RG8),te===o.UNSIGNED_SHORT&&Ue&&(he=Ue.RG16_EXT),te===o.SHORT&&Ue&&(he=Ue.RG16_SNORM_EXT)),N===o.RG_INTEGER&&(te===o.UNSIGNED_BYTE&&(he=o.RG8UI),te===o.UNSIGNED_SHORT&&(he=o.RG16UI),te===o.UNSIGNED_INT&&(he=o.RG32UI),te===o.BYTE&&(he=o.RG8I),te===o.SHORT&&(he=o.RG16I),te===o.INT&&(he=o.RG32I)),N===o.RGB_INTEGER&&(te===o.UNSIGNED_BYTE&&(he=o.RGB8UI),te===o.UNSIGNED_SHORT&&(he=o.RGB16UI),te===o.UNSIGNED_INT&&(he=o.RGB32UI),te===o.BYTE&&(he=o.RGB8I),te===o.SHORT&&(he=o.RGB16I),te===o.INT&&(he=o.RGB32I)),N===o.RGBA_INTEGER&&(te===o.UNSIGNED_BYTE&&(he=o.RGBA8UI),te===o.UNSIGNED_SHORT&&(he=o.RGBA16UI),te===o.UNSIGNED_INT&&(he=o.RGBA32UI),te===o.BYTE&&(he=o.RGBA8I),te===o.SHORT&&(he=o.RGBA16I),te===o.INT&&(he=o.RGBA32I)),N===o.RGB&&(te===o.UNSIGNED_SHORT&&Ue&&(he=Ue.RGB16_EXT),te===o.SHORT&&Ue&&(he=Ue.RGB16_SNORM_EXT),te===o.UNSIGNED_INT_5_9_9_9_REV&&(he=o.RGB9_E5),te===o.UNSIGNED_INT_10F_11F_11F_REV&&(he=o.R11F_G11F_B10F)),N===o.RGBA){const pe=Re?Ku:Ct.getTransfer(xe);te===o.FLOAT&&(he=o.RGBA32F),te===o.HALF_FLOAT&&(he=o.RGBA16F),te===o.UNSIGNED_BYTE&&(he=pe===qt?o.SRGB8_ALPHA8:o.RGBA8),te===o.UNSIGNED_SHORT&&Ue&&(he=Ue.RGBA16_EXT),te===o.SHORT&&Ue&&(he=Ue.RGBA16_SNORM_EXT),te===o.UNSIGNED_SHORT_4_4_4_4&&(he=o.RGBA4),te===o.UNSIGNED_SHORT_5_5_5_1&&(he=o.RGB5_A1)}return(he===o.R16F||he===o.R32F||he===o.RG16F||he===o.RG32F||he===o.RGBA16F||he===o.RGBA32F)&&t.get("EXT_color_buffer_float"),he}function M(O,N){let te;return O?N===null||N===ma||N===go?te=o.DEPTH24_STENCIL8:N===Wi?te=o.DEPTH32F_STENCIL8:N===Pl&&(te=o.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===ma||N===go?te=o.DEPTH_COMPONENT24:N===Wi?te=o.DEPTH_COMPONENT32F:N===Pl&&(te=o.DEPTH_COMPONENT16),te}function D(O,N){return I(O)===!0||O.isFramebufferTexture&&O.minFilter!==xn&&O.minFilter!==ri?Math.log2(Math.max(N.width,N.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?N.mipmaps.length:1}function j(O){const N=new WeakRef(O);s.get(O).__ref=N,E.add(N),C.register(O,N,N)}function G(O){const N=s.get(O).__ref;N!==void 0&&(E.delete(N),C.unregister(N))}function Y(O){W(O.target)}function ae(O){ue(O.target)}function W(O){O.removeEventListener("dispose",Y),G(O),Z(O),O.isVideoTexture&&v.delete(O),O.isHTMLTexture&&x.delete(O)}function ue(O){O.removeEventListener("dispose",ae),G(O),$(O)}function oe(){for(const O of E){const N=O.deref();N!==void 0&&(N.isRenderTarget===!0?ue(N):W(N))}E.clear(),x.clear()}function Z(O){const N=s.get(O);if(N.__webglInit===void 0)return;const te=O.source,Ee=T.get(te);if(Ee){const xe=Ee[N.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&B(O),Object.keys(Ee).length===0&&T.delete(te)}s.remove(O)}function B(O){const N=s.get(O);o.deleteTexture(N.__webglTexture);const te=O.source,Ee=T.get(te);delete Ee[N.__cacheKey],h.memory.textures--}function $(O){const N=s.get(O);N.__depthDisposeCallback&&N.__depthDisposeCallback();const te=O.depthTexture;if(te&&te.renderTarget===O&&W(te),O.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(N.__webglFramebuffer[xe]))for(let Re=0;Re<N.__webglFramebuffer[xe].length;Re++)o.deleteFramebuffer(N.__webglFramebuffer[xe][Re]);else o.deleteFramebuffer(N.__webglFramebuffer[xe]);N.__webglDepthbuffer&&o.deleteRenderbuffer(N.__webglDepthbuffer[xe])}else{if(Array.isArray(N.__webglFramebuffer))for(let xe=0;xe<N.__webglFramebuffer.length;xe++)o.deleteFramebuffer(N.__webglFramebuffer[xe]);else o.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&o.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&o.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let xe=0;xe<N.__webglColorRenderbuffer.length;xe++)N.__webglColorRenderbuffer[xe]&&o.deleteRenderbuffer(N.__webglColorRenderbuffer[xe]);N.__webglDepthRenderbuffer&&o.deleteRenderbuffer(N.__webglDepthRenderbuffer)}const Ee=O.textures;for(let xe=0,Re=Ee.length;xe<Re;xe++){const Ue=s.get(Ee[xe]);Ue.__webglTexture&&(o.deleteTexture(Ue.__webglTexture),h.memory.textures--),s.remove(Ee[xe])}s.remove(O)}let ne=0;function de(){ne=0}function Ae(){return ne}function ke(O){ne=O}function ft(){const O=ne;return O>=l.maxTextures&&ut("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+l.maxTextures),ne+=1,O}function U(O){const N=[];return N.push(O.wrapS),N.push(O.wrapT),N.push(O.wrapR||0),N.push(O.magFilter),N.push(O.minFilter),N.push(O.anisotropy),N.push(O.internalFormat),N.push(O.format),N.push(O.type),N.push(O.generateMipmaps),N.push(O.mipmapsAutoUpdate),N.push(O.premultiplyAlpha),N.push(O.flipY),N.push(O.unpackAlignment),N.push(O.colorSpace),N.join()}function J(O,N){const te=s.get(O);if(O.isVideoTexture&&Zt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&te.__version!==O.version){const Ee=O.image;if(Ee===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{It(te,O,N);return}}else O.isExternalTexture&&(te.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,te.__webglTexture,o.TEXTURE0+N)}function _e(O,N){const te=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&te.__version!==O.version){It(te,O,N);return}else O.isExternalTexture&&(te.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,te.__webglTexture,o.TEXTURE0+N)}function Me(O,N){const te=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&te.__version!==O.version){It(te,O,N);return}i.bindTexture(o.TEXTURE_3D,te.__webglTexture,o.TEXTURE0+N)}function be(O,N){const te=s.get(O);if(O.version>0&&te.__version!==O.version){Ht(te,O,N);return}i.bindTexture(o.TEXTURE_CUBE_MAP,te.__webglTexture,o.TEXTURE0+N)}const He={[Tm]:o.REPEAT,[Fa]:o.CLAMP_TO_EDGE,[Am]:o.MIRRORED_REPEAT},at={[xn]:o.NEAREST,[Hh]:o.NEAREST_MIPMAP_NEAREST,[n_]:o.NEAREST_MIPMAP_LINEAR,[ri]:o.LINEAR,[z2]:o.LINEAR_MIPMAP_NEAREST,[po]:o.LINEAR_MIPMAP_LINEAR},Se={[G2]:o.NEVER,[Uy]:o.ALWAYS,[V2]:o.LESS,[Dy]:o.LEQUAL,[k2]:o.EQUAL,[Ly]:o.GEQUAL,[j2]:o.GREATER,[X2]:o.NOTEQUAL};function Ge(O,N){let te=N.magFilter,Ee=N.minFilter;if(N.type===Wi&&N.format!==ka&&N.format!==Ia&&t.has("OES_texture_float_linear")===!1&&((te!==xn||Ee!==xn&&Ee!==Hh)&&Ba("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=xn,Ee=Ee!==xn&&Ee!==ri&&N.mipmaps.length>0?Hh:xn),o.texParameteri(O,o.TEXTURE_WRAP_S,He[N.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,He[N.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,He[N.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,at[te]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,at[Ee]),N.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Se[N.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===xn||N.minFilter!==n_&&N.minFilter!==po||N.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||s.get(N).__currentAnisotropy){const xe=t.get("EXT_texture_filter_anisotropic");o.texParameterf(O,xe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,l.getMaxAnisotropy())),s.get(N).__currentAnisotropy=N.anisotropy}}}function Lt(O,N){let te=!1;O.__webglInit===void 0&&(O.__webglInit=!0,N.addEventListener("dispose",Y),j(N));const Ee=N.source;let xe=T.get(Ee);xe===void 0&&(xe={},T.set(Ee,xe));const Re=U(N);if(Re!==O.__cacheKey){xe[Re]===void 0&&(xe[Re]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,te=!0),xe[Re].usedTimes++;const Ue=xe[O.__cacheKey];Ue!==void 0&&(xe[O.__cacheKey].usedTimes--,Ue.usedTimes===0&&B(N)),O.__cacheKey=Re,O.__webglTexture=xe[Re].texture}return te}function St(O,N,te){return Math.floor(Math.floor(O/te)/N)}function sn(O,N,te,Ee){const Re=O.updateRanges;if(Re.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,N.width,N.height,te,Ee,N.data);else{Re.sort((qe,H)=>qe.start-H.start);let Ue=0;for(let qe=1;qe<Re.length;qe++){const H=Re[Ue],me=Re[qe],Te=H.start+H.count,we=St(me.start,N.width,4),Pe=St(H.start,N.width,4);me.start<=Te+1&&we===Pe&&St(me.start+me.count-1,N.width,4)===we?H.count=Math.max(H.count,me.start+me.count-H.start):(++Ue,Re[Ue]=me)}Re.length=Ue+1;const he=i.getParameter(o.UNPACK_ROW_LENGTH),pe=i.getParameter(o.UNPACK_SKIP_PIXELS),Ce=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,N.width);for(let qe=0,H=Re.length;qe<H;qe++){const me=Re[qe],Te=Math.floor(me.start/4),we=Math.ceil(me.count/4),Pe=Te%N.width,Oe=Math.floor(Te/N.width),Ke=we,ye=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(o.UNPACK_SKIP_ROWS,Oe),i.texSubImage2D(o.TEXTURE_2D,0,Pe,Oe,Ke,ye,te,Ee,N.data)}O.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,he),i.pixelStorei(o.UNPACK_SKIP_PIXELS,pe),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ce)}}function It(O,N,te){let Ee=o.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(Ee=o.TEXTURE_2D_ARRAY),N.isData3DTexture&&(Ee=o.TEXTURE_3D);const xe=Lt(O,N),Re=N.source;i.bindTexture(Ee,O.__webglTexture,o.TEXTURE0+te);const Ue=s.get(Re);if(Re.version!==Ue.__version||xe===!0){if(i.activeTexture(o.TEXTURE0+te),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){const ye=Ct.getPrimaries(Ct.workingColorSpace),tt=N.colorSpace===Ts?null:Ct.getPrimaries(N.colorSpace),Qe=N.colorSpace===Ts||ye===tt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,N.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}i.pixelStorei(o.UNPACK_ALIGNMENT,N.unpackAlignment);let pe=A(N.image,!1,l.maxTextureSize);pe=it(N,pe);const Ce=u.convert(N.format,N.colorSpace),qe=u.convert(N.type);let H=L(N.internalFormat,Ce,qe,N.normalized,N.colorSpace,N.isVideoTexture);Ge(Ee,N);let me;const Te=N.mipmaps,we=N.isVideoTexture!==!0,Pe=Ue.__version===void 0||xe===!0,Oe=Re.dataReady,Ke=D(N,pe);if(N.isDepthTexture)H=M(N.format===Ia,N.type),Pe&&(we?i.texStorage2D(o.TEXTURE_2D,1,H,pe.width,pe.height):i.texImage2D(o.TEXTURE_2D,0,H,pe.width,pe.height,0,Ce,qe,null));else if(N.isDataTexture)if(Te.length>0){we&&Pe&&i.texStorage2D(o.TEXTURE_2D,Ke,H,Te[0].width,Te[0].height);for(let ye=0,tt=Te.length;ye<tt;ye++)me=Te[ye],we?Oe&&i.texSubImage2D(o.TEXTURE_2D,ye,0,0,me.width,me.height,Ce,qe,me.data):i.texImage2D(o.TEXTURE_2D,ye,H,me.width,me.height,0,Ce,qe,me.data);N.generateMipmaps=!1}else we?(Pe&&i.texStorage2D(o.TEXTURE_2D,Ke,H,pe.width,pe.height),Oe&&sn(N,pe,Ce,qe)):i.texImage2D(o.TEXTURE_2D,0,H,pe.width,pe.height,0,Ce,qe,pe.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){we&&Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ke,H,Te[0].width,Te[0].height,pe.depth);for(let ye=0,tt=Te.length;ye<tt;ye++)if(me=Te[ye],N.format!==fa)if(Ce!==null)if(we){if(Oe)if(N.layerUpdates.size>0){const Qe=O_(me.width,me.height,N.format,N.type);for(const Be of N.layerUpdates){const gt=me.data.subarray(Be*Qe/me.data.BYTES_PER_ELEMENT,(Be+1)*Qe/me.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ye,0,0,Be,me.width,me.height,1,Ce,gt)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ye,0,0,0,me.width,me.height,pe.depth,Ce,me.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ye,H,me.width,me.height,pe.depth,0,me.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Oe&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ye,0,0,0,me.width,me.height,pe.depth,Ce,qe,me.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ye,H,me.width,me.height,pe.depth,0,Ce,qe,me.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{we&&Pe&&i.texStorage2D(o.TEXTURE_2D,Ke,H,Te[0].width,Te[0].height);for(let ye=0,tt=Te.length;ye<tt;ye++)me=Te[ye],N.format!==fa?Ce!==null?we?Oe&&i.compressedTexSubImage2D(o.TEXTURE_2D,ye,0,0,me.width,me.height,Ce,me.data):i.compressedTexImage2D(o.TEXTURE_2D,ye,H,me.width,me.height,0,me.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Oe&&i.texSubImage2D(o.TEXTURE_2D,ye,0,0,me.width,me.height,Ce,qe,me.data):i.texImage2D(o.TEXTURE_2D,ye,H,me.width,me.height,0,Ce,qe,me.data)}else if(N.isDataArrayTexture)if(we){if(Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ke,H,pe.width,pe.height,pe.depth),Oe)if(N.layerUpdates.size>0){const ye=O_(pe.width,pe.height,N.format,N.type);for(const tt of N.layerUpdates){const Qe=pe.data.subarray(tt*ye/pe.data.BYTES_PER_ELEMENT,(tt+1)*ye/pe.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,tt,pe.width,pe.height,1,Ce,qe,Qe)}N.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ce,qe,pe.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,H,pe.width,pe.height,pe.depth,0,Ce,qe,pe.data);else if(N.isData3DTexture)we?(Pe&&i.texStorage3D(o.TEXTURE_3D,Ke,H,pe.width,pe.height,pe.depth),Oe&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ce,qe,pe.data)):i.texImage3D(o.TEXTURE_3D,0,H,pe.width,pe.height,pe.depth,0,Ce,qe,pe.data);else if(N.isFramebufferTexture){if(Pe)if(we)i.texStorage2D(o.TEXTURE_2D,Ke,H,pe.width,pe.height);else{let ye=pe.width,tt=pe.height;for(let Qe=0;Qe<Ke;Qe++)i.texImage2D(o.TEXTURE_2D,Qe,H,ye,tt,0,Ce,qe,null),ye>>=1,tt>>=1}}else if(N.isHTMLTexture){if(typeof o.texElementSubImage2D=="function"){const ye=o.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),pe.hasAttribute("drawable")||pe.setAttribute("drawable",""),pe.parentNode!==ye){ye.appendChild(pe),x.add(N),ye.onpaint=gt=>{const nn=gt.changedElements;for(const Vn of x)nn.includes(Vn.image)&&(Vn.needsUpdate=!0)},ye.requestPaint();return}let tt;try{tt=ye.getElementImageDefaultSize(pe)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;ye.requestPaint();return}const Qe=Math.ceil(tt.width),Be=Math.ceil(tt.height);if(Qe===0||Be===0)return;(Pe||O.__width!==Qe||O.__height!==Be)&&(i.texImage2D(o.TEXTURE_2D,0,o.RGBA8,Qe,Be,0,o.RGBA,o.UNSIGNED_BYTE,null),O.__width=Qe,O.__height=Be),o.texElementSubImage2D(o.TEXTURE_2D,0,0,0,pe,{width:Qe,height:Be}),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Te.length>0){if(we&&Pe){const ye=lt(Te[0]);i.texStorage2D(o.TEXTURE_2D,Ke,H,ye.width,ye.height)}for(let ye=0,tt=Te.length;ye<tt;ye++)me=Te[ye],we?Oe&&i.texSubImage2D(o.TEXTURE_2D,ye,0,0,Ce,qe,me):i.texImage2D(o.TEXTURE_2D,ye,H,Ce,qe,me);N.generateMipmaps=!1}else if(we){if(Pe){const ye=lt(pe);i.texStorage2D(o.TEXTURE_2D,Ke,H,ye.width,ye.height)}Oe&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ce,qe,pe)}else i.texImage2D(o.TEXTURE_2D,0,H,Ce,qe,pe);I(N)&&N.mipmapsAutoUpdate===!0&&P(Ee),Ue.__version=Re.version,N.onUpdate&&N.onUpdate(N)}O.__version=N.version}function Ht(O,N,te){if(N.image.length!==6)return;const Ee=Lt(O,N),xe=N.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+te);const Re=s.get(xe);if(xe.version!==Re.__version||Ee===!0){i.activeTexture(o.TEXTURE0+te);const Ue=Ct.getPrimaries(Ct.workingColorSpace),he=N.colorSpace===Ts?null:Ct.getPrimaries(N.colorSpace),pe=N.colorSpace===Ts||Ue===he?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,N.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,N.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Ce=N.isCompressedTexture||N.image[0].isCompressedTexture,qe=N.image[0]&&N.image[0].isDataTexture,H=[];for(let Be=0;Be<6;Be++)!Ce&&!qe?H[Be]=A(N.image[Be],!0,l.maxCubemapSize):H[Be]=qe?N.image[Be].image:N.image[Be],H[Be]=it(N,H[Be]);const me=H[0],Te=u.convert(N.format,N.colorSpace),we=u.convert(N.type);let Pe=L(N.internalFormat,Te,we,N.normalized,N.colorSpace);const Oe=N.isVideoTexture!==!0,Ke=Re.__version===void 0||Ee===!0,ye=xe.dataReady;let tt=D(N,me);Ge(o.TEXTURE_CUBE_MAP,N);let Qe;if(N.isDepthTexture){if(Pe=M(N.format===Ia,N.type),Ke)if(Oe)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Pe,me.width,me.height);else for(let Be=0;Be<6;Be++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Pe,me.width,me.height,0,Te,we,null)}else if(Ce){Oe&&Ke&&i.texStorage2D(o.TEXTURE_CUBE_MAP,tt,Pe,me.width,me.height);for(let Be=0;Be<6;Be++){Qe=H[Be].mipmaps;for(let gt=0;gt<Qe.length;gt++){const nn=Qe[gt];N.format!==fa?Te!==null?Oe?ye&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,0,0,nn.width,nn.height,Te,nn.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,Pe,nn.width,nn.height,0,nn.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ye&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,0,0,nn.width,nn.height,Te,we,nn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,Pe,nn.width,nn.height,0,Te,we,nn.data)}}}else{if(Qe=N.mipmaps,Oe&&Ke){Qe.length>0&&tt++;const Be=lt(H[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,tt,Pe,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(qe){Oe?ye&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,H[Be].width,H[Be].height,Te,we,H[Be].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Pe,H[Be].width,H[Be].height,0,Te,we,H[Be].data);for(let gt=0;gt<Qe.length;gt++){const Vn=Qe[gt].image[Be].image;Oe?ye&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,0,0,Vn.width,Vn.height,Te,we,Vn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,Pe,Vn.width,Vn.height,0,Te,we,Vn.data)}}else{Oe?ye&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Te,we,H[Be]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Pe,Te,we,H[Be]);for(let gt=0;gt<Qe.length;gt++){const nn=Qe[gt];Oe?ye&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,0,0,Te,we,nn.image[Be]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,Pe,Te,we,nn.image[Be])}}}I(N)&&N.mipmapsAutoUpdate===!0&&P(o.TEXTURE_CUBE_MAP),Re.__version=xe.version,N.onUpdate&&N.onUpdate(N)}O.__version=N.version}function st(O,N,te,Ee,xe,Re){const Ue=u.convert(te.format,te.colorSpace),he=u.convert(te.type),pe=L(te.internalFormat,Ue,he,te.normalized,te.colorSpace),Ce=s.get(N),qe=s.get(te);if(qe.__renderTarget=N,!Ce.__hasExternalTextures){const H=Math.max(1,N.width>>Re),me=Math.max(1,N.height>>Re);xe===o.TEXTURE_3D||xe===o.TEXTURE_2D_ARRAY?i.texImage3D(xe,Re,pe,H,me,N.depth,0,Ue,he,null):i.texImage2D(xe,Re,pe,H,me,0,Ue,he,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Le(N)?g.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ee,xe,qe.__webglTexture,0,Yt(N)):(xe===o.TEXTURE_2D||xe>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Ee,xe,qe.__webglTexture,Re),i.bindFramebuffer(o.FRAMEBUFFER,null)}function hn(O,N,te){if(o.bindRenderbuffer(o.RENDERBUFFER,O),N.depthBuffer){const Ee=N.depthTexture,xe=Ee&&Ee.isDepthTexture?Ee.type:null,Re=M(N.stencilBuffer,xe),Ue=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Le(N)?g.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Yt(N),Re,N.width,N.height):te?o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt(N),Re,N.width,N.height):o.renderbufferStorage(o.RENDERBUFFER,Re,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ue,o.RENDERBUFFER,O)}else{const Ee=N.textures;for(let xe=0;xe<Ee.length;xe++){const Re=Ee[xe],Ue=u.convert(Re.format,Re.colorSpace),he=u.convert(Re.type),pe=L(Re.internalFormat,Ue,he,Re.normalized,Re.colorSpace);Le(N)?g.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Yt(N),pe,N.width,N.height):te?o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt(N),pe,N.width,N.height):o.renderbufferStorage(o.RENDERBUFFER,pe,N.width,N.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ln(O,N,te){const Ee=N.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const xe=s.get(N.depthTexture);xe.__renderTarget=N;const Re=Ee?N.depthTexture.image[0]:N.depthTexture.image;(!xe.__webglTexture||Re.width!==N.width||Re.height!==N.height)&&(Re.width=N.width,Re.height=N.height,N.depthTexture.needsUpdate=!0),Ee?be(N.depthTexture,0):J(N.depthTexture,0);const Ue=xe.__webglTexture,he=Yt(N),pe=Ee?o.TEXTURE_CUBE_MAP_POSITIVE_X+te:o.TEXTURE_2D,Ce=N.depthTexture.format===Ia?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(N.depthTexture.format===ka)Le(N)?g.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ce,pe,Ue,0,he):o.framebufferTexture2D(o.FRAMEBUFFER,Ce,pe,Ue,0);else if(N.depthTexture.format===Ia)Le(N)?g.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ce,pe,Ue,0,he):o.framebufferTexture2D(o.FRAMEBUFFER,Ce,pe,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mn(O){const N=s.get(O),te=O.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==O.depthTexture){const Ee=O.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),Ee){const xe=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,Ee.removeEventListener("dispose",xe)};Ee.addEventListener("dispose",xe),N.__depthDisposeCallback=xe}N.__boundDepthTexture=Ee}if(O.depthTexture&&!N.__autoAllocateDepthBuffer)if(te)for(let Ee=0;Ee<6;Ee++)ln(N.__webglFramebuffer[Ee],O,Ee);else O.texture.mipmaps.length>0?ln(N.__webglFramebuffer[0],O,0):ln(N.__webglFramebuffer,O,0);else if(te){N.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(i.bindFramebuffer(o.FRAMEBUFFER,N.__webglFramebuffer[Ee]),N.__webglDepthbuffer[Ee]===void 0)N.__webglDepthbuffer[Ee]=o.createRenderbuffer(),hn(N.__webglDepthbuffer[Ee],O,!1);else{const xe=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Re=N.__webglDepthbuffer[Ee];o.bindRenderbuffer(o.RENDERBUFFER,Re),o.framebufferRenderbuffer(o.FRAMEBUFFER,xe,o.RENDERBUFFER,Re)}}else if(O.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,N.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=o.createRenderbuffer(),hn(N.__webglDepthbuffer,O,!1);else{const xe=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Re=N.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Re),o.framebufferRenderbuffer(o.FRAMEBUFFER,xe,o.RENDERBUFFER,Re)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ln(O,N,te){const Ee=s.get(O);N!==void 0&&st(Ee.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),te!==void 0&&mn(O)}function Un(O){const N=O.texture,te=s.get(O),Ee=s.get(N);O.addEventListener("dispose",ae),j(O);const xe=O.textures,Re=O.isWebGLCubeRenderTarget===!0,Ue=xe.length>1;if(Ue||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=o.createTexture()),Ee.__version=N.version,h.memory.textures++),Re){te.__webglFramebuffer=[];for(let he=0;he<6;he++)if(N.mipmaps.length>0){te.__webglFramebuffer[he]=[];for(let pe=0;pe<N.mipmaps.length;pe++)te.__webglFramebuffer[he][pe]=o.createFramebuffer()}else te.__webglFramebuffer[he]=o.createFramebuffer()}else{if(N.mipmaps.length>0){te.__webglFramebuffer=[];for(let he=0;he<N.mipmaps.length;he++)te.__webglFramebuffer[he]=o.createFramebuffer()}else te.__webglFramebuffer=o.createFramebuffer();if(Ue)for(let he=0,pe=xe.length;he<pe;he++){const Ce=s.get(xe[he]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Le(O)===!1){te.__webglMultisampledFramebuffer=o.createFramebuffer(),te.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let he=0;he<xe.length;he++){const pe=xe[he];te.__webglColorRenderbuffer[he]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,te.__webglColorRenderbuffer[he]);const Ce=u.convert(pe.format,pe.colorSpace),qe=u.convert(pe.type),H=L(pe.internalFormat,Ce,qe,pe.normalized,pe.colorSpace,O.isXRRenderTarget===!0),me=Yt(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,me,H,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+he,o.RENDERBUFFER,te.__webglColorRenderbuffer[he])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(te.__webglDepthRenderbuffer=o.createRenderbuffer(),hn(te.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Re){i.bindTexture(o.TEXTURE_CUBE_MAP,Ee.__webglTexture),Ge(o.TEXTURE_CUBE_MAP,N);for(let he=0;he<6;he++)if(N.mipmaps.length>0)for(let pe=0;pe<N.mipmaps.length;pe++)st(te.__webglFramebuffer[he][pe],O,N,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe);else st(te.__webglFramebuffer[he],O,N,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);I(N)?P(o.TEXTURE_CUBE_MAP):N.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),i.unbindTexture()}else if(Ue){for(let he=0,pe=xe.length;he<pe;he++){const Ce=xe[he],qe=s.get(Ce);let H=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(H=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(H,qe.__webglTexture),Ge(H,Ce),st(te.__webglFramebuffer,O,Ce,o.COLOR_ATTACHMENT0+he,H,0),I(Ce)&&P(H)}i.unbindTexture()}else{let he=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(he=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(he,Ee.__webglTexture),Ge(he,N),N.mipmaps.length>0)for(let pe=0;pe<N.mipmaps.length;pe++)st(te.__webglFramebuffer[pe],O,N,o.COLOR_ATTACHMENT0,he,pe);else st(te.__webglFramebuffer,O,N,o.COLOR_ATTACHMENT0,he,0);I(N)?P(he):N.mipmaps.length>0&&o.texParameteri(he,o.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),i.unbindTexture()}O.depthBuffer&&mn(O)}function X(O){const N=O.textures;for(let te=0,Ee=N.length;te<Ee;te++){const xe=N[te];if(I(xe)&&xe.mipmapsAutoUpdate===!0){const Re=F(O),Ue=s.get(xe).__webglTexture;i.bindTexture(Re,Ue),P(Re),i.unbindTexture()}}}const Gn=[];function Vt(O){if(O.samples>0){if(Le(O)===!1){const N=O.textures,te=O.width,Ee=O.height;let xe=o.COLOR_BUFFER_BIT;const Re=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ue=s.get(O),he=N.length>1;if(he)for(let Ce=0;Ce<N.length;Ce++)i.bindFramebuffer(o.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ce,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ue.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ce,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ce=0;Ce<N.length;Ce++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(xe|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(xe|=o.STENCIL_BUFFER_BIT)),he){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);const qe=s.get(N[Ce]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,qe,0)}o.blitFramebuffer(0,0,te,Ee,0,0,te,Ee,xe,o.NEAREST),p===!0&&(Gn.length=0,Gn.push(o.COLOR_ATTACHMENT0+Ce),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Gn.push(Re),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Gn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),he)for(let Ce=0;Ce<N.length;Ce++){i.bindFramebuffer(o.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ce,o.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ce]);const qe=s.get(N[Ce]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ue.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ce,o.TEXTURE_2D,qe,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&p){const N=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[N])}}}function Yt(O){return Math.min(l.maxSamples,O.samples)}function Le(O){const N=s.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Zt(O){const N=h.render.frame;v.get(O)!==N&&(v.set(O,N),O.update())}function it(O,N){const te=O.colorSpace,Ee=O.format,xe=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||te!==Zu&&te!==Ts&&(Ct.getTransfer(te)===qt?(Ee!==fa||xe!==Di)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",te)),N}function lt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=ft,this.resetTextureUnits=de,this.getTextureUnits=Ae,this.setTextureUnits=ke,this.setTexture2D=J,this.setTexture2DArray=_e,this.setTexture3D=Me,this.setTextureCube=be,this.rebindTextures=Ln,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=mn,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Le,this.dispose=oe}function TR(o,t){function i(s,l=Ts){let u;const h=Ct.getTransfer(l);if(s===Di)return o.UNSIGNED_BYTE;if(s===fp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===hp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Ay)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===wy)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Ey)return o.BYTE;if(s===Ty)return o.SHORT;if(s===Pl)return o.UNSIGNED_SHORT;if(s===dp)return o.INT;if(s===ma)return o.UNSIGNED_INT;if(s===Wi)return o.FLOAT;if(s===pa)return o.HALF_FLOAT;if(s===Ny)return o.ALPHA;if(s===Ry)return o.RGB;if(s===fa)return o.RGBA;if(s===ka)return o.DEPTH_COMPONENT;if(s===Ia)return o.DEPTH_STENCIL;if(s===Cy)return o.RED;if(s===mp)return o.RED_INTEGER;if(s===sr)return o.RG;if(s===pp)return o.RG_INTEGER;if(s===gp)return o.RGBA_INTEGER;if(s===Gu||s===Vu||s===ku||s===ju)if(h===qt)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Gu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Vu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ku)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ju)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Gu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Vu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ku)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ju)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===wm||s===Nm||s===Rm||s===Cm)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===wm)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Nm)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Rm)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Cm)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Dm||s===Lm||s===Um||s===Om||s===Pm||s===qu||s===Im)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Dm||s===Lm)return h===qt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Um)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===Om)return u.COMPRESSED_R11_EAC;if(s===Pm)return u.COMPRESSED_SIGNED_R11_EAC;if(s===qu)return u.COMPRESSED_RG11_EAC;if(s===Im)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===zm||s===Fm||s===Bm||s===Hm||s===Gm||s===Vm||s===km||s===jm||s===Xm||s===Wm||s===qm||s===Ym||s===Zm||s===Km)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(s===zm)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Fm)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Bm)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Hm)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Gm)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Vm)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===km)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===jm)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Xm)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Wm)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===qm)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ym)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Zm)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Km)return h===qt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Qm||s===Jm||s===$m)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(s===Qm)return h===qt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Jm)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===$m)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===ep||s===tp||s===Yu||s===np)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(s===ep)return u.COMPRESSED_RED_RGTC1_EXT;if(s===tp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Yu)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===np)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===go?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const AR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class NR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new Xy(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new or({vertexShader:AR,fragmentShader:wR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ns(new rd(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class RR extends lr{constructor(t,i){super();const s=this;let l=null,u=1,h=null,g="local-floor",p=1,m=null,v=null,x=null,S=null,T=null,E=null;const C=typeof XRWebGLBinding<"u",b=new NR,y={},A=i.getContextAttributes();let I=null,P=null;const F=[],L=[],M=new Dt;let D=null,j=null;const G=new Xi;G.viewport=new on;const Y=new Xi;Y.viewport=new on;const ae=[G,Y],W=new IT;let ue=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let J=F[U];return J===void 0&&(J=new Kh,F[U]=J),J.getTargetRaySpace()},this.getControllerGrip=function(U){let J=F[U];return J===void 0&&(J=new Kh,F[U]=J),J.getGripSpace()},this.getHand=function(U){let J=F[U];return J===void 0&&(J=new Kh,F[U]=J),J.getHandSpace()};function Z(U){const J=L.indexOf(U.inputSource);if(J===-1)return;const _e=F[J];_e!==void 0&&(_e.update(U.inputSource,U.frame,m||h),_e.dispatchEvent({type:U.type,data:U.inputSource}))}function B(){l.removeEventListener("select",Z),l.removeEventListener("selectstart",Z),l.removeEventListener("selectend",Z),l.removeEventListener("squeeze",Z),l.removeEventListener("squeezestart",Z),l.removeEventListener("squeezeend",Z),l.removeEventListener("end",B),l.removeEventListener("inputsourceschange",$);for(let U=0;U<F.length;U++){const J=L[U];J!==null&&(L[U]=null,F[U].disconnect(J))}ue=null,oe=null,b.reset();for(const U in y)delete y[U];if(t.setRenderTarget(I),T=null,S=null,x=null,l=null,P=null,ft.stop(),s.isPresenting=!1,t.setPixelRatio(D),t.setSize(M.width,M.height,!1),j!==null){const U=j.camera;U.fov=j.fov,U.zoom=j.zoom,U.updateProjectionMatrix(),j=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){u=U,s.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){g=U,s.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(U){m=U},this.getBaseLayer=function(){return S!==null?S:T},this.getBinding=function(){return x===null&&C&&(x=new XRWebGLBinding(l,i)),x},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(U){if(l=U,l!==null){if(I=t.getRenderTarget(),l.addEventListener("select",Z),l.addEventListener("selectstart",Z),l.addEventListener("selectend",Z),l.addEventListener("squeeze",Z),l.addEventListener("squeezestart",Z),l.addEventListener("squeezeend",Z),l.addEventListener("end",B),l.addEventListener("inputsourceschange",$),A.xrCompatible!==!0&&await i.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(M),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Me=null,be=null;A.depth&&(be=A.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,_e=A.stencil?Ia:ka,Me=A.stencil?go:ma);const He={colorFormat:i.RGBA8,depthFormat:be,scaleFactor:u};x=this.getBinding(),S=x.createProjectionLayer(He),l.updateRenderState({layers:[S]}),t.setPixelRatio(1),t.setSize(S.textureWidth,S.textureHeight,!1),P=new ha(S.textureWidth,S.textureHeight,{format:fa,type:Di,depthTexture:new xo(S.textureWidth,S.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}else{const _e={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:u};T=new XRWebGLLayer(l,i,_e),l.updateRenderState({baseLayer:T}),t.setPixelRatio(1),t.setSize(T.framebufferWidth,T.framebufferHeight,!1),P=new ha(T.framebufferWidth,T.framebufferHeight,{format:fa,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:T.ignoreDepthValues===!1,resolveStencilBuffer:T.ignoreDepthValues===!1,storeMultisampledDepthBuffer:T.ignoreDepthValues===!1,storeMultisampledStencilBuffer:T.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(g),ft.setContext(l),ft.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function $(U){for(let J=0;J<U.removed.length;J++){const _e=U.removed[J],Me=L.indexOf(_e);Me>=0&&(L[Me]=null,F[Me].disconnect(_e))}for(let J=0;J<U.added.length;J++){const _e=U.added[J];let Me=L.indexOf(_e);if(Me===-1){for(let He=0;He<F.length;He++)if(He>=L.length){L.push(_e),Me=He;break}else if(L[He]===null){L[He]=_e,Me=He;break}if(Me===-1)break}const be=F[Me];be&&be.connect(_e)}}function ne(U,J){J===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(J.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(l===null)return;let J=U.near,_e=U.far;b.texture!==null&&(b.depthNear>0&&(J=b.depthNear),b.depthFar>0&&(_e=b.depthFar)),W.near=Y.near=G.near=J,W.far=Y.far=G.far=_e,(ue!==W.near||oe!==W.far)&&(l.updateRenderState({depthNear:W.near,depthFar:W.far}),ue=W.near,oe=W.far),W.layers.mask=U.layers.mask|6,G.layers.mask=W.layers.mask&-5,Y.layers.mask=W.layers.mask&-3;const Me=U.parent,be=W.cameras;ne(W,Me);for(let He=0;He<be.length;He++)ne(be[He],Me);W.projectionMatrix.copy(G.projectionMatrix),W.projectionMatrixInverse.copy(G.projectionMatrixInverse),j===null&&U.isPerspectiveCamera&&(j={camera:U,fov:U.fov,zoom:U.zoom}),de(U,W,Me)};function de(U,J,_e){_e===null?U.matrix.copy(J.matrixWorld):(U.matrix.copy(_e.matrixWorld),U.matrix.invert(),U.matrix.multiply(J.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(J.projectionMatrix),U.projectionMatrixInverse.copy(J.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=ip*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(S===null&&T===null))return p},this.setFoveation=function(U){p=U,S!==null&&(S.fixedFoveation=U),T!==null&&T.fixedFoveation!==void 0&&(T.fixedFoveation=U)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(W)},this.getCameraTexture=function(U){return y[U]};let Ae=null;function ke(U,J){if(v=J.getViewerPose(m||h),E=J,v!==null){const _e=v.views;T!==null&&(t.setRenderTargetFramebuffer(P,T.framebuffer),t.setRenderTarget(P));let Me=!1;_e.length!==W.cameras.length&&(W.cameras.length=0,Me=!0);for(let Se=0;Se<_e.length;Se++){const Ge=_e[Se];let Lt=null;if(T!==null)Lt=T.getViewport(Ge);else{const sn=x.getViewSubImage(S,Ge);Lt=sn.viewport,Se===0&&(t.setRenderTargetTextures(P,sn.colorTexture,sn.depthStencilTexture),t.setRenderTarget(P))}let St=ae[Se];St===void 0&&(St=new Xi,St.layers.enable(Se),St.viewport=new on,ae[Se]=St),St.matrix.fromArray(Ge.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Ge.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Se===0&&(W.matrix.copy(St.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Me===!0&&W.cameras.push(St)}const be=l.enabledFeatures;if(be&&be.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){x=s.getBinding();const Se=x.getDepthInformation(_e[0]);Se&&Se.isValid&&Se.texture&&b.init(Se,l.renderState)}if(be&&be.includes("camera-access")&&C){t.state.unbindTexture(),x=s.getBinding();for(let Se=0;Se<_e.length;Se++){const Ge=_e[Se].camera;if(Ge){let Lt=y[Ge];Lt||(Lt=new Xy,y[Ge]=Lt);const St=x.getCameraImage(Ge);Lt.sourceTexture=St}}}}for(let _e=0;_e<F.length;_e++){const Me=L[_e],be=F[_e];Me!==null&&be!==void 0&&be.update(Me,J,m||h)}Ae&&Ae(U,J),J.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:J}),E=null}const ft=new Yy;ft.setAnimationLoop(ke),this.setAnimationLoop=function(U){Ae=U},this.dispose=function(){}}}const CR=new fn,sS=new ht;sS.set(-1,0,0,0,1,0,0,0,1);function DR(o,t){function i(b,y){b.matrixAutoUpdate===!0&&b.updateMatrix(),y.value.copy(b.matrix)}function s(b,y){y.color.getRGB(b.fogColor.value,Wy(o)),y.isFog?(b.fogNear.value=y.near,b.fogFar.value=y.far):y.isFogExp2&&(b.fogDensity.value=y.density)}function l(b,y,A,I,P){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?u(b,y):y.isMeshLambertMaterial?(u(b,y),y.envMap&&(b.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(u(b,y),x(b,y)):y.isMeshPhongMaterial?(u(b,y),v(b,y),y.envMap&&(b.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(u(b,y),S(b,y),y.isMeshPhysicalMaterial&&T(b,y,P)):y.isMeshMatcapMaterial?(u(b,y),E(b,y)):y.isMeshDepthMaterial?u(b,y):y.isMeshDistanceMaterial?(u(b,y),C(b,y)):y.isMeshNormalMaterial?u(b,y):y.isLineBasicMaterial?(h(b,y),y.isLineDashedMaterial&&g(b,y)):y.isPointsMaterial?p(b,y,A,I):y.isSpriteMaterial?m(b,y):y.isShadowMaterial?(b.color.value.copy(y.color),b.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function u(b,y){b.opacity.value=y.opacity,y.color&&b.diffuse.value.copy(y.color),y.emissive&&b.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(b.map.value=y.map,i(y.map,b.mapTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,i(y.alphaMap,b.alphaMapTransform)),y.bumpMap&&(b.bumpMap.value=y.bumpMap,i(y.bumpMap,b.bumpMapTransform),b.bumpScale.value=y.bumpScale,y.side===oi&&(b.bumpScale.value*=-1)),y.normalMap&&(b.normalMap.value=y.normalMap,i(y.normalMap,b.normalMapTransform),b.normalScale.value.copy(y.normalScale),y.side===oi&&b.normalScale.value.negate()),y.displacementMap&&(b.displacementMap.value=y.displacementMap,i(y.displacementMap,b.displacementMapTransform),b.displacementScale.value=y.displacementScale,b.displacementBias.value=y.displacementBias),y.emissiveMap&&(b.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,b.emissiveMapTransform)),y.specularMap&&(b.specularMap.value=y.specularMap,i(y.specularMap,b.specularMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest);const A=t.get(y),I=A.envMap,P=A.envMapRotation;I&&(b.envMap.value=I,b.envMapRotation.value.setFromMatrix4(CR.makeRotationFromEuler(P)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(sS),b.reflectivity.value=y.reflectivity,b.ior.value=y.ior,b.refractionRatio.value=y.refractionRatio),y.lightMap&&(b.lightMap.value=y.lightMap,b.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,b.lightMapTransform)),y.aoMap&&(b.aoMap.value=y.aoMap,b.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,b.aoMapTransform))}function h(b,y){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,y.map&&(b.map.value=y.map,i(y.map,b.mapTransform))}function g(b,y){b.dashSize.value=y.dashSize,b.totalSize.value=y.dashSize+y.gapSize,b.scale.value=y.scale}function p(b,y,A,I){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,b.size.value=y.size*A,b.scale.value=I*.5,y.map&&(b.map.value=y.map,i(y.map,b.uvTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,i(y.alphaMap,b.alphaMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest)}function m(b,y){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,b.rotation.value=y.rotation,y.map&&(b.map.value=y.map,i(y.map,b.mapTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,i(y.alphaMap,b.alphaMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest)}function v(b,y){b.specular.value.copy(y.specular),b.shininess.value=Math.max(y.shininess,1e-4)}function x(b,y){y.gradientMap&&(b.gradientMap.value=y.gradientMap)}function S(b,y){b.metalness.value=y.metalness,y.metalnessMap&&(b.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,b.metalnessMapTransform)),b.roughness.value=y.roughness,y.roughnessMap&&(b.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,b.roughnessMapTransform)),y.envMap&&(b.envMapIntensity.value=y.envMapIntensity)}function T(b,y,A){b.ior.value=y.ior,y.diffuseRoughness>0&&(b.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=y.diffuseRoughnessMap,i(y.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),y.sheen>0&&(b.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),b.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(b.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,b.sheenColorMapTransform)),y.sheenRoughnessMap&&(b.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,b.sheenRoughnessMapTransform))),y.clearcoat>0&&(b.clearcoat.value=y.clearcoat,b.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(b.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,b.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(b.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===oi&&b.clearcoatNormalScale.value.negate())),y.dispersion>0&&(b.dispersion.value=y.dispersion),y.retroreflectivity>0&&(b.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(b.iridescence.value=y.iridescence,b.iridescenceIOR.value=y.iridescenceIOR,b.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(b.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,b.iridescenceMapTransform)),y.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),y.transmission>0&&(b.transmission.value=y.transmission,b.transmissionSamplerMap.value=A.texture,b.transmissionSamplerSize.value.set(A.width,A.height),y.transmissionMap&&(b.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,b.transmissionMapTransform)),b.thickness.value=y.thickness,y.thicknessMap&&(b.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=y.attenuationDistance,b.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(b.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(b.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=y.specularIntensity,b.specularColor.value.copy(y.specularColor),y.specularColorMap&&(b.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,b.specularColorMapTransform)),y.specularIntensityMap&&(b.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,b.specularIntensityMapTransform))}function E(b,y){y.matcap&&(b.matcap.value=y.matcap)}function C(b,y){const A=t.get(y).light;b.referencePosition.value.setFromMatrixPosition(A.matrixWorld),b.nearDistance.value=A.shadow.camera.near,b.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function LR(o,t,i,s){let l={},u={};function h(A,I){const P=I.program;s.uniformBlockBinding(A,P,l[A.id])}function g(A,I){let P=l[A.id];P===void 0&&(E(A),P=p(A),l[A.id]=P,A.addEventListener("dispose",b));const F=I.program;s.updateUBOMapping(A,F);const L=t.render.frame;u[A.id]!==L&&(m(A),u[A.id]=L)}function p(A){const I=o.createBuffer(),P=A.__size,F=A.usage;return o.bindBuffer(o.UNIFORM_BUFFER,I),o.bufferData(o.UNIFORM_BUFFER,P,F),o.bindBuffer(o.UNIFORM_BUFFER,null),I}function m(A){const I=l[A.id],P=A.uniforms,F=A.__cache;o.bindBuffer(o.UNIFORM_BUFFER,I);for(let L=0,M=P.length;L<M;L++){const D=P[L];if(Array.isArray(D))for(let j=0,G=D.length;j<G;j++)v(D[j],L,j,F);else v(D,L,0,F)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function v(A,I,P,F){if(S(A,I,P,F)===!0){const L=A.__offset,M=A.value;if(Array.isArray(M)){let D=0;for(let j=0;j<M.length;j++){const G=M[j],Y=C(G,!0);x(G,A.__data,D),D+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else x(M,A.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,L,A.__data)}}function x(A,I,P){typeof A=="number"||typeof A=="boolean"?I[P]=A:A.isMatrix3?(I[P]=A.elements[0],I[P+1]=A.elements[1],I[P+2]=A.elements[2],I[P+3]=0,I[P+4]=A.elements[3],I[P+5]=A.elements[4],I[P+6]=A.elements[5],I[P+7]=0,I[P+8]=A.elements[6],I[P+9]=A.elements[7],I[P+10]=A.elements[8],I[P+11]=0):ArrayBuffer.isView(A)?I.set(A.subarray(0,I.length-P),P):A.toArray(I,P)}function S(A,I,P,F){const L=A.value,M=I+"_"+P;if(Array.isArray(L)){F[M]===void 0&&(F[M]=[]);const D=F[M];let j=!1;for(let G=0;G<L.length;G++)T(L[G],D,G)===!0&&(j=!0);return j}return T(L,F,M)}function T(A,I,P){if(I[P]===void 0)return typeof A=="number"||typeof A=="boolean"?I[P]=A:ArrayBuffer.isView(A)?I[P]=A.slice():I[P]=A.clone(),!0;{const F=I[P];if(typeof A=="number"||typeof A=="boolean"){if(F!==A)return I[P]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(F.equals(A)===!1)return F.copy(A),!0}}return!1}function E(A){const I=A.uniforms;let P=0;const F=16;for(let M=0,D=I.length;M<D;M++){const j=Array.isArray(I[M])?I[M]:[I[M]];for(let G=0,Y=j.length;G<Y;G++){const ae=j[G],W=Array.isArray(ae.value)?ae.value:[ae.value],ue=Array.isArray(I[M])||Array.isArray(ae.value);let oe=P;for(let B=0,$=W.length;B<$;B++){const ne=W[B],de=C(ne,ue),Ae=P%F,ke=Ae%de.boundary,ft=Ae+ke;P+=ke,ft!==0&&F-ft<de.storage&&(P+=F-ft),B===0&&(oe=P),P+=de.storage}const Z=ae.type==="int"?Int32Array:ae.type==="uint"?Uint32Array:Float32Array;ae.__data=new Z((P-oe)/Float32Array.BYTES_PER_ELEMENT),ae.__offset=oe}}const L=P%F;return L>0&&(P+=F-L),A.__size=P,A.__cache={},this}function C(A,I){const P={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(P.boundary=4,P.storage=4):A.isVector2?(P.boundary=8,P.storage=8):A.isVector3||A.isColor?(P.boundary=16,P.storage=12):A.isVector4?(P.boundary=16,P.storage=16):A.isMatrix3?(P.boundary=16,P.storage=48):A.isMatrix4?(P.boundary=16,P.storage=64):A.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(P.boundary=16,P.storage=A.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",A),I===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function b(A){const I=A.target;I.removeEventListener("dispose",b),o.deleteBuffer(l[I.id]),delete l[I.id],delete u[I.id]}function y(){for(const A in l)o.deleteBuffer(l[A]);l={},u={}}return{bind:h,update:g,dispose:y}}const UR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ca=null;function OR(){return ca===null&&(ca=new bT(UR,16,16,sr,pa),ca.name="DFG_LUT",ca.minFilter=ri,ca.magFilter=ri,ca.wrapS=Fa,ca.wrapT=Fa,ca.generateMipmaps=!1,ca.needsUpdate=!0),ca}class PR{constructor(t={}){const{canvas:i=Y2(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:g=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:S=!1,outputBufferType:T=Di}=t;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=h;const C=T,b=new Set([gp,pp,mp]),y=new Set([Di,ma,Pl,go,fp,hp]),A=new Uint32Array(4),I=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]};let F=null,L=null;const M=[],D=[];let j=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ha,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const G=this;let Y=!1,ae=null,W=null,ue=null,oe=null;this._outputColorSpace=Ci;let Z=0,B=0,$=null,ne=-1,de=null;const Ae=new on,ke=new on;let ft=null;const U=new Pt(0);let J=0,_e=i.width,Me=i.height,be=1,He=null,at=null;const Se=new on(0,0,_e,Me),Ge=new on(0,0,_e,Me);let Lt=!1;const St=new $u,sn=new yp;let It=!1,Ht=!1;const st=new fn,hn=new ce,ln=new on,mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ln=!1;function Un(){return $===null?be:1}let X=s;function Gn(R,k){return i.getContext(R,k)}let Vt,Yt,Le,Zt,it,lt,O,N,te,Ee,xe,Re,Ue,he,pe,Ce,qe,H,me,Te,we,Pe,Oe;try{const R={alpha:!0,depth:l,stencil:u,antialias:g,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:x};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${up}`),i.addEventListener("webglcontextlost",tt,!1),i.addEventListener("webglcontextrestored",Qe,!1),i.addEventListener("webglcontextcreationerror",Be,!1),X===null){const k="webgl2";if(X=Gn(k,R),X===null)throw Gn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(R){throw i.removeEventListener("webglcontextlost",tt,!1),i.removeEventListener("webglcontextrestored",Qe,!1),i.removeEventListener("webglcontextcreationerror",Be,!1),Bt("WebGLRenderer: "+R.message),R}function Ke(){Vt=new F3(X),Vt.init(),we=new TR(X,Vt),Yt=new w3(X,Vt,t,we),Le=new MR(X,Vt),Yt.reversedDepthBuffer&&S&&Le.buffers.depth.setReversed(!0),W=X.createFramebuffer(),ue=X.createFramebuffer(),oe=X.createFramebuffer(),Zt=new G3(X),it=new cR,lt=new ER(X,Vt,Le,it,Yt,we,Zt),O=new z3(G),N=new BT(X),Pe=new T3(X,N),te=new B3(X,N,Zt,Pe),Ee=new k3(X,te,N,Pe,Zt),H=new V3(X,Yt,lt),pe=new N3(it),xe=new lR(G,O,Vt,Yt,Pe,pe),Re=new DR(G,it),Ue=new dR,he=new xR(Vt),qe=new E3(G,O,Le,Ee,E,p),Ce=new bR(G,Ee,Yt),Oe=new LR(X,Zt,Yt,Le),me=new A3(X,Vt,Zt),Te=new H3(X,Vt,Zt),Zt.programs=xe.programs,G.capabilities=Yt,G.extensions=Vt,G.properties=it,G.renderLists=Ue,G.shadowMap=Ce,G.state=Le,G.info=Zt}C!==Di&&(j=new X3(C,i.width,i.height,g,l,u));const ye=new RR(G,X);this.xr=ye,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const R=Vt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Vt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(R){R===void 0||R===be||(be=R,this.setSize(_e,Me,!1))},this.getSize=function(R){return R.set(_e,Me)},this.setSize=function(R,k,fe=!0){if(ye.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=R,Me=k,i.width=Math.floor(R*be),i.height=Math.floor(k*be),fe===!0&&(i.style.width=R+"px",i.style.height=k+"px"),j!==null&&j.setSize(i.width,i.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(_e*be,Me*be).floor()},this.setDrawingBufferSize=function(R,k,fe){_e=R,Me=k,be=fe,i.width=Math.floor(R*fe),i.height=Math.floor(k*fe),j!==null&&j.setSize(i.width,i.height),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(C===Di){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}j.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Ae)},this.getViewport=function(R){return R.copy(Se)},this.setViewport=function(R,k,fe,ie){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,k,fe,ie),Le.viewport(Ae.copy(Se).multiplyScalar(Un()).round())},this.getScissor=function(R){return R.copy(Ge)},this.setScissor=function(R,k,fe,ie){R.isVector4?Ge.set(R.x,R.y,R.z,R.w):Ge.set(R,k,fe,ie),Le.scissor(ke.copy(Ge).multiplyScalar(Un()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(R){Le.setScissorTest(Lt=R)},this.setOpaqueSort=function(R){He=R},this.setTransparentSort=function(R){at=R},this.getClearColor=function(R){return R.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,fe=!0){let ie=0;if(R){let re=!1;if($!==null){const Ne=$.texture.format;re=b.has(Ne)}if(re){const Ne=$.texture.type,Xe=y.has(Ne),De=qe.getClearColor(),Ie=qe.getClearAlpha(),Je=De.r,nt=De.g,mt=De.b;Xe?(A[0]=Je,A[1]=nt,A[2]=mt,A[3]=Ie,X.clearBufferuiv(X.COLOR,0,A)):(I[0]=Je,I[1]=nt,I[2]=mt,I[3]=Ie,X.clearBufferiv(X.COLOR,0,I))}else ie|=X.COLOR_BUFFER_BIT}k&&(ie|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(ie|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&X.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),ae=R},this.dispose=function(){i.removeEventListener("webglcontextlost",tt,!1),i.removeEventListener("webglcontextrestored",Qe,!1),i.removeEventListener("webglcontextcreationerror",Be,!1),j!==null&&j.dispose(),qe.dispose(),Ue.dispose(),he.dispose(),lt.dispose(),it.dispose(),O.dispose(),Ee.dispose(),te.dispose(),Pe.dispose(),Oe.dispose(),xe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",ja),ye.removeEventListener("sessionend",Eo),ga.stop()};function tt(R){R.preventDefault(),r_("WebGLRenderer: Context Lost."),Y=!0}function Qe(){r_("WebGLRenderer: Context Restored."),Y=!1;const R=Zt.autoReset,k=Ce.enabled,fe=Ce.autoUpdate,ie=Ce.needsUpdate,re=Ce.type;Ke(),Zt.autoReset=R,Ce.enabled=k,Ce.autoUpdate=fe,Ce.needsUpdate=ie,Ce.type=re}function Be(R){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function gt(R){const k=R.target;k.removeEventListener("dispose",gt),nn(k)}function nn(R){Vn(R),it.remove(R)}function Vn(R){const k=it.get(R).programs;k!==void 0&&(k.forEach(function(fe){xe.releaseProgram(fe)}),(R.isShaderMaterial||R.isNodeMaterial)&&xe.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,fe,ie,re,Ne){k===null&&(k=mn);const Xe=re.isMesh&&re.matrixWorld.determinantAffine()<0,De=Bl(R,k,fe,ie,re);Le.setMaterial(ie,Xe);let Ie=fe.index,Je=1;if(ie.wireframe===!0){if(Ie=te.getWireframeAttribute(fe),Ie===void 0)return;Je=2}const nt=fe.drawRange,mt=fe.attributes.position;let Fe=nt.start*Je,_t=(nt.start+nt.count)*Je;Ne!==null&&(Fe=Math.max(Fe,Ne.start*Je),_t=Math.min(_t,(Ne.start+Ne.count)*Je)),Ie!==null?(Fe=Math.max(Fe,0),_t=Math.min(_t,Ie.count)):mt!=null&&(Fe=Math.max(Fe,0),_t=Math.min(_t,mt.count));const an=_t-Fe;if(an<0||an===1/0)return;Pe.setup(re,ie,De,fe,Ie);let kt,Rt=me;if(Ie!==null&&(kt=N.get(Ie),Rt=Te,Rt.setIndex(kt)),re.isMesh)ie.wireframe===!0?(Le.setLineWidth(ie.wireframeLinewidth*Un()),Rt.setMode(X.LINES)):Rt.setMode(X.TRIANGLES);else if(re.isLine){let cn=ie.linewidth;cn===void 0&&(cn=1),Le.setLineWidth(cn*Un()),re.isLineSegments?Rt.setMode(X.LINES):re.isLineLoop?Rt.setMode(X.LINE_LOOP):Rt.setMode(X.LINE_STRIP)}else re.isPoints?Rt.setMode(X.POINTS):re.isSprite&&Rt.setMode(X.TRIANGLES);if(re.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const cn=re._multiDrawStarts,Ye=re._multiDrawCounts,Nn=re._multiDrawCount,Ut=Ie?N.get(Ie).bytesPerElement:1,xa=it.get(ie).currentProgram.getUniforms();for(let ct=0;ct<Nn;ct++)xa.setValue(X,"_gl_DrawID",ct),Rt.render(cn[ct]/Ut,Ye[ct])}else if(re.isInstancedMesh)Rt.renderInstances(Fe,an,re.count);else if(fe.isInstancedBufferGeometry){const cn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ye=Math.min(fe.instanceCount,cn);Rt.renderInstances(Fe,an,Ye)}else Rt.render(Fe,an)};function Rs(R,k,fe,ie){ae!==null&&R.isNodeMaterial&&ae.setObject(ie,R),It===!0&&pe.setState(R,fe,!1),R.transparent===!0&&R.side===da&&R.forceSinglePass===!1?(R.side=oi,R.needsUpdate=!0,Wa(R,k,ie),R.side=ir,R.needsUpdate=!0,Wa(R,k,ie),R.side=da):Wa(R,k,ie)}this.compile=function(R,k,fe=null){fe===null&&(fe=R),ae!==null&&ae.renderStart(R,k,fe),L=he.get(fe),L.init(k),D.push(L),fe.traverseVisible(function(re){re.isLight&&re.layers.test(k.layers)&&(L.pushLight(re),re.castShadow&&L.pushShadow(re))}),R!==fe&&R.traverseVisible(function(re){re.isLight&&re.layers.test(k.layers)&&(L.pushLight(re),re.castShadow&&L.pushShadow(re))}),L.setupLights(),ae!==null&&ae.updateLights(L.state.lightsArray),Ht=this.localClippingEnabled,It=pe.init(this.clippingPlanes,Ht),It===!0&&pe.setGlobalState(this.clippingPlanes,k),ae!==null&&Ce.render(L.state.shadowsArray,fe,k);const ie=new Set;return R.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const Ne=re.material;if(Ne)if(Array.isArray(Ne))for(let Xe=0;Xe<Ne.length;Xe++){const De=Ne[Xe];Rs(De,fe,k,re),ie.add(De)}else Rs(Ne,fe,k,re),ie.add(Ne)}),L=D.pop(),ae!==null&&ae.renderEnd(),ie},this.compileAsync=function(R,k,fe=null){const ie=this.compile(R,k,fe);return new Promise(re=>{function Ne(){if(ie.forEach(function(Xe){const Ie=it.get(Xe).currentProgram;(Ie===void 0||Ie.isReady())&&ie.delete(Xe)}),ie.size===0){re(R);return}setTimeout(Ne,10)}Vt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Ui=null;function cr(R){Ui&&Ui(R)}function ja(){ga.stop()}function Eo(){ga.start()}const ga=new Yy;ga.setAnimationLoop(cr),typeof self<"u"&&ga.setContext(self),this.setAnimationLoop=function(R){Ui=R,ye.setAnimationLoop(R),R===null?ga.stop():ga.start()},ye.addEventListener("sessionstart",ja),ye.addEventListener("sessionend",Eo),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;ae!==null&&ae.renderStart(R,k);const fe=ye.enabled===!0&&ye.isPresenting===!0,ie=j!==null&&($===null||fe)&&j.begin(G,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(k),k=ye.getCamera()),R.isScene===!0&&R.onBeforeRender(G,R,k,$),L=he.get(R,D.length),L.init(k),L.state.textureUnits=lt.getTextureUnits(),D.push(L),st.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?sn.setFromArrayCamera(k):St.setFromProjectionMatrix(st,qi,k.reversedDepth),Ht=this.localClippingEnabled,It=pe.init(this.clippingPlanes,Ht),F=Ue.get(R,M.length),F.init(),M.push(F),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const Xe=G.xr.getDepthSensingMesh();Xe!==null&&ur(Xe,k,-1/0,G.sortObjects)}ur(R,k,0,G.sortObjects),F.finish(),ae!==null&&ae.updateLights(L.state.lightsArray),G.sortObjects===!0&&F.sort(He,at),Ln=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Ln&&qe.addToRenderList(F,R),this.info.autoReset===!0&&this.info.reset(),It===!0&&pe.beginShadows();const re=L.state.shadowsArray;if(Ce.render(re,R,k),It===!0&&pe.endShadows(),(ie&&j.hasRenderPass())===!1){const Xe=F.opaque,De=F.transmissive;if(L.setupLights(),k.isArrayCamera){const Ie=k.cameras;if(De.length>0)for(let Je=0,nt=Ie.length;Je<nt;Je++){const mt=Ie[Je];Xa(Xe,De,R,mt)}Ln&&qe.render(R);for(let Je=0,nt=Ie.length;Je<nt;Je++){const mt=Ie[Je];dr(F,R,mt,mt.viewport)}}else De.length>0&&Xa(Xe,De,R,k),Ln&&qe.render(R),dr(F,R,k)}$!==null&&B===0&&(lt.updateMultisampleRenderTarget($),lt.updateRenderTargetMipmap($)),ie&&j.end(G),R.isScene===!0&&R.onAfterRender(G,R,k),Pe.resetDefaultState(),ne=-1,de=null,D.pop(),D.length>0?(L=D[D.length-1],lt.setTextureUnits(L.state.textureUnits),It===!0&&pe.setGlobalState(G.clippingPlanes,L.state.camera)):L=null,M.pop(),M.length>0?F=M[M.length-1]:F=null,ae!==null&&ae.renderEnd()};function ur(R,k,fe,ie){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)fe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)L.pushLight(R),R.castShadow&&L.pushShadow(R);else if(R.isSprite){const Xe=k.isArrayCamera?sn:St;if(!R.frustumCulled||R.intersectsFrustum(Xe)){ie&&ln.setFromMatrixPosition(R.matrixWorld).applyMatrix4(st);const De=Ee.update(R),Ie=R.material;Ie.visible&&F.push(R,De,Ie,fe,ln.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){const Xe=k.isArrayCamera?sn:St;if(!R.frustumCulled||R.intersectsFrustum(Xe)){const De=Ee.update(R),Ie=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ln.copy(R.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ln.copy(De.boundingSphere.center)),ln.applyMatrix4(R.matrixWorld).applyMatrix4(st)),Array.isArray(Ie)){const Je=De.groups;for(let nt=0,mt=Je.length;nt<mt;nt++){const Fe=Je[nt],_t=Ie[Fe.materialIndex];_t&&_t.visible&&F.push(R,De,_t,fe,ln.z,Fe,k)}}else Ie.visible&&F.push(R,De,Ie,fe,ln.z,null,k)}}}const Ne=R.children;for(let Xe=0,De=Ne.length;Xe<De;Xe++)ur(Ne[Xe],k,fe,ie)}function dr(R,k,fe,ie){const{opaque:re,transmissive:Ne,transparent:Xe}=R;L.setupLightsView(fe),It===!0&&pe.setGlobalState(G.clippingPlanes,fe),ie&&Le.viewport(Ae.copy(ie)),re.length>0&&fr(re,k,fe),Ne.length>0&&fr(Ne,k,fe),Xe.length>0&&fr(Xe,k,fe),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function Xa(R,k,fe,ie){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[ie.id]===void 0){const Fe=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[ie.id]=new ha(1,1,{generateMipmaps:!0,type:Fe?pa:Di,minFilter:po,samples:Math.max(4,Yt.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}const Ne=L.state.transmissionRenderTarget[ie.id],Xe=ie.viewport||Ae;Ne.setSize(Xe.z*G.transmissionResolutionScale,Xe.w*G.transmissionResolutionScale);const De=G.getRenderTarget(),Ie=G.getActiveCubeFace(),Je=G.getActiveMipmapLevel();G.setRenderTarget(Ne),G.getClearColor(U),J=G.getClearAlpha(),J<1&&G.setClearColor(16777215,.5),G.clear(),Ln&&qe.render(fe);const nt=G.toneMapping;G.toneMapping=Ha;const mt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),L.setupLightsView(ie),It===!0&&pe.setGlobalState(G.clippingPlanes,ie),fr(R,fe,ie),lt.updateMultisampleRenderTarget(Ne),lt.updateRenderTargetMipmap(Ne),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let _t=0,an=k.length;_t<an;_t++){const kt=k[_t],{object:Rt,geometry:cn,material:Ye,group:Nn}=kt;if(Ye.side===da&&Rt.layers.test(ie.layers)){const Ut=Ye.side;Ye.side=oi,Ye.needsUpdate=!0,To(Rt,fe,ie,cn,Ye,Nn),Ye.side=Ut,Ye.needsUpdate=!0,Fe=!0}}Fe===!0&&(lt.updateMultisampleRenderTarget(Ne),lt.updateRenderTargetMipmap(Ne))}G.setRenderTarget(De,Ie,Je),G.setClearColor(U,J),mt!==void 0&&(ie.viewport=mt),G.toneMapping=nt}function fr(R,k,fe){const ie=k.isScene===!0?k.overrideMaterial:null;for(let re=0,Ne=R.length;re<Ne;re++){const Xe=R[re],{object:De,geometry:Ie,group:Je}=Xe;let nt=Xe.material;nt.allowOverride===!0&&ie!==null&&(nt=ie),De.layers.test(fe.layers)&&To(De,k,fe,Ie,nt,Je)}}function To(R,k,fe,ie,re,Ne){ae!==null&&re.isNodeMaterial&&ae.setObject(R,re),R.onBeforeRender(G,k,fe,ie,re,Ne),R.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),re.onBeforeRender(G,k,fe,ie,R,Ne),re.transparent===!0&&re.side===da&&re.forceSinglePass===!1?(re.side=oi,re.needsUpdate=!0,G.renderBufferDirect(fe,k,ie,re,R,Ne),re.side=ir,re.needsUpdate=!0,G.renderBufferDirect(fe,k,ie,re,R,Ne),re.side=da):G.renderBufferDirect(fe,k,ie,re,R,Ne),R.onAfterRender(G,k,fe,ie,re,Ne)}function Ao(R){let k=0;for(const fe of R)fe.texture!==null&&k++;return k}function Wa(R,k,fe){k.isScene!==!0&&(k=mn);const ie=it.get(R),re=L.state.lights,Ne=L.state.shadowsArray,Xe=re.state.version,De=xe.getParameters(R,re.state,Ne,k,fe,L.state.lightProbeGridArray),Ie=xe.getProgramCacheKey(De);let Je=ie.programs;ie.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,ie.fog=k.fog;const nt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ie.envMap=O.get(R.envMap||ie.environment,nt),ie.envMapRotation=ie.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",gt),Je=new Map,ie.programs=Je,ie.programVariants=new Map);let mt=Je.get(Ie);if(mt!==void 0){if(ie.currentProgram===mt&&ie.lightsStateVersion===Xe)return No(R,De),mt}else De.uniforms=xe.getUniforms(R),ae!==null&&R.isNodeMaterial&&ae.build(R,fe,De),R.onBeforeCompile(De,G),mt=xe.acquireProgram(De,Ie),Je.set(Ie,mt),ie.uniforms=De.uniforms;const Fe=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=pe.uniform),No(R,De),ie.needsLights=En(R),ie.lightsStateVersion=Xe,ie.needsLights&&(Fe.ambientLightColor.value=re.state.ambient,Fe.sunLights.value=re.state.sun,Fe.sunLightShadows.value=re.state.sunShadow,Fe.directionalLights.value=re.state.directional,Fe.directionalLightShadows.value=re.state.directionalShadow,Fe.spotLights.value=re.state.spot,Fe.spotLightShadows.value=re.state.spotShadow,Fe.rectAreaLights.value=re.state.rectArea,Fe.ltc_1.value=re.state.rectAreaLTC1,Fe.ltc_2.value=re.state.rectAreaLTC2,Fe.pointLights.value=re.state.point,Fe.pointLightShadows.value=re.state.pointShadow,Fe.hemisphereLights.value=re.state.hemi,Fe.sunShadowMatrix.value=re.state.sunShadowMatrix,Fe.sunShadowCascade.value=re.state.sunShadowCascade,Fe.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Fe.spotLightMatrix.value=re.state.spotLightMatrix,Fe.spotLightMap.value=re.state.spotLightMap,Fe.pointShadowMatrix.value=re.state.pointShadowMatrix),ie.numLightProbeGrids=Ao(L.state.lightProbeGridArray),ie.currentProgram=mt,ie.uniformsList=null,mt}function wo(R,k,fe,ie,re){const Ne=it.get(R),Xe=Ne.currentProgram.id+","+ie+","+re;let De=Ne.programVariants.get(Xe);return De===void 0?(De=Wa(R,k,fe),Ne.programVariants.set(Xe,De)):(Ne.currentProgram=De,Ne.uniformsList=null,Ne.outputColorSpace=ie,Ne.toneMapping=re),De}function hr(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=Wu.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function No(R,k){const fe=it.get(R);fe.outputColorSpace=k.outputColorSpace,fe.batching=k.batching,fe.batchingColor=k.batchingColor,fe.instancing=k.instancing,fe.instancingColor=k.instancingColor,fe.instancingMorph=k.instancingMorph,fe.skinning=k.skinning,fe.morphTargets=k.morphTargets,fe.morphNormals=k.morphNormals,fe.morphColors=k.morphColors,fe.morphTargetsCount=k.morphTargetsCount,fe.numClippingPlanes=k.numClippingPlanes,fe.numIntersection=k.numClipIntersection,fe.vertexAlphas=k.vertexAlphas,fe.vertexTangents=k.vertexTangents,fe.toneMapping=k.toneMapping}function Bl(R,k,fe,ie,re){k.isScene!==!0&&(k=mn),lt.resetTextureUnits();const Ne=k.fog,Xe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?k.environment:null,De=$===null?G.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ct.workingColorSpace,Ie=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Je=O.get(ie.envMap||Xe,Ie),nt=ie.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,mt=!!fe.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Fe=!!fe.morphAttributes.position,_t=!!fe.morphAttributes.normal,an=!!fe.morphAttributes.color;let kt=Ha;ie.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(kt=G.toneMapping);const Rt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,cn=Rt!==void 0?Rt.length:0,Ye=it.get(ie),Nn=L.state.lights;if(It===!0&&(Ht===!0||R!==de)){const Jt=R===de&&ie.id===ne;pe.setState(ie,R,Jt)}let Ut=!1,xa=!1;ie.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Nn.state.version||re.isBatchedMesh&&Ye.batching===!1||!re.isBatchedMesh&&Ye.batching===!0||re.isBatchedMesh&&Ye.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ye.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ye.instancing===!1||!re.isInstancedMesh&&Ye.instancing===!0||re.isSkinnedMesh&&Ye.skinning===!1||!re.isSkinnedMesh&&Ye.skinning===!0||re.isInstancedMesh&&Ye.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ye.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ye.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ye.instancingMorph===!1&&re.morphTexture!==null||Ye.envMap!==Je||ie.fog===!0&&Ye.fog!==Ne||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==pe.numPlanes||Ye.numIntersection!==pe.numIntersection)||Ye.vertexAlphas!==nt||Ye.vertexTangents!==mt||Ye.morphTargets!==Fe||Ye.morphNormals!==_t||Ye.morphColors!==an||Ye.morphTargetsCount!==cn||Ye.numLightProbeGrids!==Ao(L.state.lightProbeGridArray)?Ut=!0:(Ye.outputColorSpace!==De||Ye.toneMapping!==kt)&&(xa=!0):(Ut=!0,Ye.__version=ie.version);let ct=Ye.currentProgram;(Ut===!0||xa===!0)&&(ct=xa===!0?wo(ie,k,re,De,kt):Wa(ie,k,re),ae&&ie.isNodeMaterial&&ae.onUpdateProgram(ie,ct,Ye));let Cs=!1,li=!1,_i=!1;const pt=ct.getUniforms(),zt=Ye.uniforms;if(Le.useProgram(ct.program)&&(Cs=!0,li=!0,_i=!0),ie.id!==ne&&(ne=ie.id,li=!0),Cs||de!==R){Le.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),pt.setValue(X,"projectionMatrix",R.projectionMatrix),pt.setValue(X,"viewMatrix",R.matrixWorldInverse);const un=pt.map.cameraPosition;un!==void 0&&un.setValue(X,hn.setFromMatrixPosition(R.matrixWorld)),Yt.logarithmicDepthBuffer&&pt.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&pt.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),de!==R&&(de=R,li=!0,_i=!0)}if(Ye.needsLights&&(Nn.state.sunShadowMap.length>0&&pt.setValue(X,"sunShadowMap",Nn.state.sunShadowMap,lt),Nn.state.directionalShadowMap.length>0&&pt.setValue(X,"directionalShadowMap",Nn.state.directionalShadowMap,lt),Nn.state.spotShadowMap.length>0&&pt.setValue(X,"spotShadowMap",Nn.state.spotShadowMap,lt),Nn.state.pointShadowMap.length>0&&pt.setValue(X,"pointShadowMap",Nn.state.pointShadowMap,lt)),re.isSkinnedMesh){pt.setOptional(X,re,"bindMatrix"),pt.setOptional(X,re,"bindMatrixInverse");const Jt=re.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),pt.setValue(X,"boneTexture",Jt.boneTexture,lt))}re.isBatchedMesh&&(pt.setOptional(X,re,"batchingTexture"),pt.setValue(X,"batchingTexture",re._matricesTexture,lt),pt.setOptional(X,re,"batchingIdTexture"),pt.setValue(X,"batchingIdTexture",re._indirectTexture,lt),pt.setOptional(X,re,"batchingColorTexture"),re._colorsTexture!==null&&pt.setValue(X,"batchingColorTexture",re._colorsTexture,lt));const ei=fe.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&H.update(re,fe,ct),(li||Ye.receiveShadow!==re.receiveShadow)&&(Ye.receiveShadow=re.receiveShadow,pt.setValue(X,"receiveShadow",re.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&k.environment!==null&&(zt.envMapIntensity.value=k.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=OR()),li){if(pt.setValue(X,"toneMappingExposure",G.toneMappingExposure),Ye.needsLights&&Oi(zt,_i),Ne&&ie.fog===!0&&Re.refreshFogUniforms(zt,Ne),Re.refreshMaterialUniforms(zt,ie,be,Me,L.state.transmissionRenderTarget[R.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){const Jt=P;let un=0;for(const ci of L.state.lightProbeGridArray)ci.texture!==null&&(Jt.textures[un]=ci.texture,Jt.min[un]=ci.boundingBox.min,Jt.max[un]=ci.boundingBox.max,Jt.resolution[un]=ci.resolution,Jt.intensity[un]=ci.intensity,un++);for(const ci in Jt)Jt[ci].length=un;zt.probesSH.value=Jt.textures,zt.probesMin.value=Jt.min,zt.probesMax.value=Jt.max,zt.probesResolution.value=Jt.resolution,zt.probesIntensity.value=Jt.intensity}Wu.upload(X,hr(Ye),zt,lt)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Wu.upload(X,hr(Ye),zt,lt),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&pt.setValue(X,"center",re.center),pt.setValue(X,"modelViewMatrix",re.modelViewMatrix),pt.setValue(X,"normalMatrix",re.normalMatrix),pt.setValue(X,"modelMatrix",re.matrixWorld),ie.uniformsGroups!==void 0){const Jt=ie.uniformsGroups;for(let un=0,ci=Jt.length;un<ci;un++){const Hl=Jt[un];Oe.update(Hl,ct),Oe.bind(Hl,ct)}}return ct}function Oi(R,k){R.ambientLightColor.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function En(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,k,fe){const ie=it.get(R);ie.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),it.get(R.texture).__webglTexture=k,it.get(R.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:fe,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){const fe=it.get(R);fe.__webglFramebuffer=k,fe.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,fe=0){$=R,Z=k,B=fe;let ie=null,re=!1,Ne=!1;if(R){const De=it.get(R);if(De.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(X.FRAMEBUFFER,De.__webglFramebuffer),Ae.copy(R.viewport),ke.copy(R.scissor),ft=R.scissorTest,Le.viewport(Ae),Le.scissor(ke),Le.setScissorTest(ft),ne=-1;return}else if(De.__webglFramebuffer===void 0)lt.setupRenderTarget(R);else if(De.__hasExternalTextures)lt.rebindTextures(R,it.get(R.texture).__webglTexture,it.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const nt=R.depthTexture;if(De.__boundDepthTexture!==nt){if(nt!==null&&it.has(nt)&&(R.width!==nt.image.width||R.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(R)}}const Ie=R.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ne=!0);const Je=it.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Je[k])?ie=Je[k][fe]:ie=Je[k],re=!0):R.samples>0&&lt.useMultisampledRTT(R)===!1?ie=it.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?ie=Je[fe]:ie=Je,Ae.copy(R.viewport),ke.copy(R.scissor),ft=R.scissorTest}else Ae.copy(Se).multiplyScalar(be).round(),ke.copy(Ge).multiplyScalar(be).round(),ft=Lt;if(fe!==0&&(ie=W),Le.bindFramebuffer(X.FRAMEBUFFER,ie)&&Le.drawBuffers(R,ie),Le.viewport(Ae),Le.scissor(ke),Le.setScissorTest(ft),re){const De=it.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+k,De.__webglTexture,fe)}else if(Ne){const De=k;for(let Ie=0;Ie<R.textures.length;Ie++){const Je=it.get(R.textures[Ie]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ie,Je.__webglTexture,fe,De)}}else if(R!==null&&fe!==0){const De=it.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,De.__webglTexture,fe)}ne=-1};function On(R){const k=it.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=Yt.textureFormatReadable(R.format),k.__typeReadable=Yt.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,fe,ie,re,Ne,Xe,De=0){if(!(R&&R.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ie=Ie[Xe]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){const Je=Le.getBoundFramebuffer(X.READ_FRAMEBUFFER);Le.bindFramebuffer(X.READ_FRAMEBUFFER,Ie);try{const nt=R.textures[De],mt=nt.format,Fe=nt.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+De);const _t=On(nt);if(_t.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-ie&&fe>=0&&fe<=R.height-re&&X.readPixels(k,fe,ie,re,we.convert(mt),we.convert(Fe),Ne)}finally{Le.bindFramebuffer(X.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,k,fe,ie,re,Ne,Xe,De=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ie=Ie[Xe]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(k>=0&&k<=R.width-ie&&fe>=0&&fe<=R.height-re){const Je=Le.getBoundFramebuffer(X.READ_FRAMEBUFFER);Le.bindFramebuffer(X.READ_FRAMEBUFFER,Ie);const nt=R.textures[De],mt=nt.format,Fe=nt.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+De);const _t=On(nt);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const an=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,an),X.bufferData(X.PIXEL_PACK_BUFFER,Ne.byteLength,X.STREAM_READ),X.readPixels(k,fe,ie,re,we.convert(mt),we.convert(Fe),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Le.bindFramebuffer(X.READ_FRAMEBUFFER,Je);const kt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Z2(X,kt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,an),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ne),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(an),X.deleteSync(kt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,fe=0){const ie=Math.pow(2,-fe),re=Math.floor(R.image.width*ie),Ne=Math.floor(R.image.height*ie),Xe=k!==null?k.x:0,De=k!==null?k.y:0;lt.setTexture2D(R,0),Le.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,fe,0,0,Xe,De,re,Ne),Le.unbindTexture()},this.copyTextureToTexture=function(R,k,fe=null,ie=null,re=0,Ne=0){let Xe,De,Ie,Je,nt,mt,Fe,_t,an;const kt=R.isCompressedTexture?R.mipmaps[Ne]:R.image;if(fe!==null)Xe=fe.max.x-fe.min.x,De=fe.max.y-fe.min.y,Ie=fe.isBox3?fe.max.z-fe.min.z:1,Je=fe.min.x,nt=fe.min.y,mt=fe.isBox3?fe.min.z:0;else{const pt=Math.pow(2,-re);Xe=Math.floor(R.width*pt),De=Math.floor(R.height*pt),R.isDataArrayTexture?Ie=kt.depth:R.isData3DTexture?Ie=Math.floor(kt.depth*pt):Ie=1,Je=0,nt=0,mt=0}ie!==null?(Fe=ie.x,_t=ie.y,an=ie.z):(Fe=0,_t=0,an=0);const Rt=we.convert(k.format),cn=we.convert(k.type);let Ye;k.isData3DTexture?(lt.setTexture3D(k,0),Ye=X.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(lt.setTexture2DArray(k,0),Ye=X.TEXTURE_2D_ARRAY):(lt.setTexture2D(k,0),Ye=X.TEXTURE_2D),Le.activeTexture(X.TEXTURE0),Le.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,k.flipY),Le.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Le.pixelStorei(X.UNPACK_ALIGNMENT,k.unpackAlignment);const Nn=Le.getParameter(X.UNPACK_ROW_LENGTH),Ut=Le.getParameter(X.UNPACK_IMAGE_HEIGHT),xa=Le.getParameter(X.UNPACK_SKIP_PIXELS),ct=Le.getParameter(X.UNPACK_SKIP_ROWS),Cs=Le.getParameter(X.UNPACK_SKIP_IMAGES);Le.pixelStorei(X.UNPACK_ROW_LENGTH,kt.width),Le.pixelStorei(X.UNPACK_IMAGE_HEIGHT,kt.height),Le.pixelStorei(X.UNPACK_SKIP_PIXELS,Je),Le.pixelStorei(X.UNPACK_SKIP_ROWS,nt),Le.pixelStorei(X.UNPACK_SKIP_IMAGES,mt);const li=R.isDataArrayTexture||R.isData3DTexture,_i=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){const pt=it.get(R),zt=it.get(k),ei=it.get(pt.__renderTarget),Jt=it.get(zt.__renderTarget);Le.bindFramebuffer(X.READ_FRAMEBUFFER,ei.__webglFramebuffer),Le.bindFramebuffer(X.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let un=0;un<Ie;un++)li&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,it.get(R).__webglTexture,re,mt+un),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,it.get(k).__webglTexture,Ne,an+un)),X.blitFramebuffer(Je,nt,Je+Xe,nt+De,Fe,_t,Fe+Xe,_t+De,X.DEPTH_BUFFER_BIT,X.NEAREST);Le.bindFramebuffer(X.READ_FRAMEBUFFER,null),Le.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(re!==0||R.isRenderTargetTexture||it.has(R)){const pt=it.get(R),zt=it.get(k);Le.bindFramebuffer(X.READ_FRAMEBUFFER,ue),Le.bindFramebuffer(X.DRAW_FRAMEBUFFER,oe);for(let ei=0;ei<Ie;ei++)li?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,pt.__webglTexture,re,mt+ei):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,pt.__webglTexture,re),_i?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,zt.__webglTexture,Ne,an+ei):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,zt.__webglTexture,Ne),re!==0?X.blitFramebuffer(Je,nt,Je+Xe,nt+De,Fe,_t,Fe+Xe,_t+De,X.COLOR_BUFFER_BIT,X.NEAREST):_i?X.copyTexSubImage3D(Ye,Ne,Fe,_t,an+ei,Je,nt,Xe,De):X.copyTexSubImage2D(Ye,Ne,Fe,_t,Je,nt,Xe,De);Le.bindFramebuffer(X.READ_FRAMEBUFFER,null),Le.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else _i?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Ye,Ne,Fe,_t,an,Xe,De,Ie,Rt,cn,kt.data):k.isCompressedArrayTexture?X.compressedTexSubImage3D(Ye,Ne,Fe,_t,an,kt.width,kt.height,Ie,Rt,kt.data):X.texSubImage3D(Ye,Ne,Fe,_t,an,Xe,De,Ie,Rt,cn,kt):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ne,Fe,_t,Xe,De,Rt,cn,kt.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ne,Fe,_t,kt.width,kt.height,Rt,kt.data):X.texSubImage2D(X.TEXTURE_2D,Ne,Fe,_t,Xe,De,Rt,cn,kt);Le.pixelStorei(X.UNPACK_ROW_LENGTH,Nn),Le.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ut),Le.pixelStorei(X.UNPACK_SKIP_PIXELS,xa),Le.pixelStorei(X.UNPACK_SKIP_ROWS,ct),Le.pixelStorei(X.UNPACK_SKIP_IMAGES,Cs),Ne===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&X.generateMipmap(Ye),Le.unbindTexture()},this.initRenderTarget=function(R){it.get(R).__webglFramebuffer===void 0&&lt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?lt.setTextureCube(R,0):R.isData3DTexture?lt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?lt.setTexture2DArray(R,0):lt.setTexture2D(R,0),Le.unbindTexture()},this.resetState=function(){Z=0,B=0,$=null,Le.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ct._getUnpackColorSpace()}}function IR({className:o="",density:t="hero"}){const i=ot.useRef(null);return ot.useEffect(()=>{const s=i.current;if(!s||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let l;try{l=new PR({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return}const u=s.clientWidth||window.innerWidth,h=s.clientHeight||600;l.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),l.setSize(u,h),l.setClearColor(0,0),s.appendChild(l.domElement);const g=new hT,p=new Xi(48,u/h,.1,100);p.position.set(0,0,12);const m=new Pt("#C5984E"),v=new Pt("#FAF4E7"),x=new Nl;x.position.set(t==="hero"?3.8:4.2,-1.2,-1.5),g.add(x);const S=[],T=[];(t==="hero"?[{x:-1.6,z:.4,w:1.4,h:4.8,d:1.4,op:.24},{x:.3,z:-.6,w:1.9,h:6.4,d:1.9,op:.3},{x:2.3,z:.2,w:1.3,h:4.1,d:1.3,op:.22},{x:-.3,z:1.2,w:1.1,h:3.1,d:1.1,op:.18}]:[{x:-1,z:0,w:1.5,h:4.4,d:1.5,op:.22},{x:1.1,z:-.4,w:1.8,h:5.4,d:1.8,op:.26}]).forEach(B=>{const $=new So(B.w,B.h,B.d),ne=new wT($),de=new Gy({color:m,transparent:!0,opacity:B.op}),Ae=new TT(ne,de);Ae.position.set(B.x,B.h/2-2.6,B.z),x.add(Ae),S.push($,ne),T.push(de)});const C=new Sp(2.6,2.64,64),b=new Hy({color:m,side:da,transparent:!0,opacity:t==="hero"?.18:.14}),y=new Ns(C,b);y.rotation.x=Math.PI*.38,y.position.set(t==="hero"?3.8:4.2,.4,-2.5),g.add(y),S.push(C),T.push(b);const A=t==="hero"?75:40,I=new Float32Array(A*3),P=new Float32Array(A),F=new Float32Array(A*3);for(let B=0;B<A;B++){I[B*3]=(Math.random()-.5)*20,I[B*3+1]=(Math.random()-.5)*11,I[B*3+2]=(Math.random()-.5)*8,P[B]=.002+Math.random()*.0045;const $=B%3===0?v:m;F[B*3]=$.r,F[B*3+1]=$.g,F[B*3+2]=$.b}const L=new Li;L.setAttribute("position",new Va(I,3)),L.setAttribute("color",new Va(F,3));const M=new Vy({size:t==="hero"?.085:.075,vertexColors:!0,transparent:!0,opacity:.58,depthWrite:!1,blending:xm}),D=new AT(L,M);g.add(D),S.push(L),T.push(M);const j={x:0,y:0,targetX:0,targetY:0},G=B=>{j.targetX=B.clientX/window.innerWidth*2-1,j.targetY=-(B.clientY/window.innerHeight)*2+1};window.addEventListener("mousemove",G,{passive:!0});let Y=window.scrollY;const ae=()=>{Y=window.scrollY};window.addEventListener("scroll",ae,{passive:!0});const W=()=>{if(!s)return;const B=s.clientWidth||window.innerWidth,$=s.clientHeight||600;p.aspect=B/$,p.updateProjectionMatrix(),l.setSize(B,$)};window.addEventListener("resize",W,{passive:!0});let ue=0;const oe=new zT,Z=()=>{ue=requestAnimationFrame(Z);const B=oe.getElapsedTime();j.x+=(j.targetX-j.x)*.04,j.y+=(j.targetY-j.y)*.04;const $=Math.min(Y*7e-4,.9);x.rotation.y=B*.065+j.x*.2+$,x.rotation.x=j.y*.08,x.position.y=-1.2+Math.sin(B*.5)*.14-$*.6,y.rotation.z=B*.08,y.rotation.y=j.x*.15;const ne=L.getAttribute("position");for(let de=0;de<A;de++){let Ae=ne.getY(de)+P[de];Ae>5.8&&(Ae=-5.8),ne.setY(de,Ae)}ne.needsUpdate=!0,D.rotation.y=B*.015+j.x*.05,l.render(g,p)};return Z(),()=>{cancelAnimationFrame(ue),window.removeEventListener("mousemove",G),window.removeEventListener("scroll",ae),window.removeEventListener("resize",W),S.forEach(B=>B.dispose()),T.forEach(B=>B.dispose()),l.dispose(),l.domElement.parentNode===s&&s.removeChild(l.domElement)}},[t]),f.jsx("div",{ref:i,className:`pointer-events-none absolute inset-0 overflow-hidden ${o}`,"aria-hidden":"true"})}function cd({eyebrow:o,headline:t,description:i,buttonLabel:s,onAction:l,image:u="./images/cta-banner.webp",imageClassName:h="h-full w-full object-cover object-center"}){return f.jsxs("section",{className:"relative overflow-hidden bg-navy",children:[f.jsx("div",{className:"absolute inset-0",children:f.jsx("img",{src:u,alt:"Luxury city skyline illuminated at twilight",loading:"lazy",decoding:"async",className:h})}),f.jsx(IR,{density:"banner",className:"z-[1]"}),f.jsx("div",{className:"pointer-events-none absolute bottom-8 left-8 hidden h-20 w-20 border-b border-l border-gold/30 lg:block","aria-hidden":"true"}),f.jsx("div",{className:"relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24",children:f.jsxs(yt,{variant:"left",className:"max-w-2xl",children:[o&&f.jsxs("div",{className:"mb-4 flex items-center gap-3",children:[f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"}),f.jsx("span",{className:"text-xs font-semibold tracking-[0.26em] text-gold-soft uppercase",children:o})]}),f.jsx("h2",{className:"font-serif text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-5xl",children:t}),f.jsx("p",{className:"mt-4 max-w-xl text-base leading-relaxed text-ivory/80",children:i}),f.jsx("div",{className:"mt-8",children:f.jsxs("button",{type:"button",onClick:l,className:"group inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory",children:[f.jsx("span",{children:s}),f.jsx(Wn,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"})]})})]})})]})}const zR=[{question:"Which locations does Royal Properties serve?",answer:"We specialize in high-growth residential, commercial, and open plot opportunities across Vijayawada, Guntur (including Tadepalli & Amaravati corridors), and Hyderabad."},{question:"Are all listed properties legally verified and transparent?",answer:"Yes. Every property we recommend undergoes careful verification of titles, approvals, and developer credentials so you can invest with complete confidence and zero hidden surprises."},{question:"Can I schedule a guided site visit before making a decision?",answer:"Absolutely. Simply fill out the consultation form on this page and our advisory team will arrange a personalized, no-obligation site tour at a time that works best for you."},{question:"What types of properties do you offer?",answer:"Our portfolio covers ultra-luxury triplex villas, exclusive 3 BHK villaments, premium apartments, Grade-A commercial spaces, and clear-title open plots suited for both end-use and long-term investment."},{question:"Do you assist with home loans and documentation?",answer:"Yes. From initial shortlisting and negotiation to bank loan coordination, agreement review, and registration support, our team stays with you at every step of the journey."},{question:"Is the initial property consultation free?",answer:"Yes, our initial consultation is completely complimentary. Share your goals, budget, and preferred location, and our experts will tailor recommendations specifically to your needs."}];function FR(){const[o,t]=ot.useState(0),[i,s]=ot.useState(!1),[l,u]=ot.useState({fullName:"",phone:"",email:"",interest:"Residential Properties",location:"Vijayawada–Guntur",message:""}),h=g=>{g.preventDefault(),!(!l.fullName.trim()||!l.phone.trim())&&s(!0)};return f.jsx("section",{id:"faqs-consultation",className:"border-t border-gold/20 bg-ivory-deep/45 py-20 sm:py-28",children:f.jsx("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:f.jsxs("div",{className:"grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:items-start",children:[f.jsxs(yt,{variant:"left",className:"lg:col-span-6",children:[f.jsxs("div",{className:"mb-3 flex items-center gap-3",children:[f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"}),f.jsx("span",{className:"text-xs font-semibold tracking-[0.24em] text-gold uppercase",children:"Frequently Asked Questions"})]}),f.jsxs("h2",{className:"font-serif text-3xl font-semibold text-navy sm:text-4xl",children:["Clear Answers for ",f.jsx("span",{className:"italic font-medium text-gold",children:"Confident"})," Decisions"]}),f.jsx("p",{className:"mt-3 max-w-xl text-sm leading-relaxed text-navy/75 sm:text-base",children:"Everything you need to know about buying, investing, and scheduling a consultation with Royal Properties."}),f.jsx("div",{className:"mt-8 space-y-3.5",children:zR.map((g,p)=>{const m=o===p;return f.jsx(yt,{variant:"left",delayMs:p*70,children:f.jsxs("div",{className:`overflow-hidden rounded-2xl border transition-all duration-300 ${m?"border-gold/60 bg-ivory-card shadow-card":"border-gold/25 bg-ivory-card/80 hover:border-gold/45"}`,children:[f.jsxs("button",{type:"button",onClick:()=>t(m?-1:p),"aria-expanded":m,className:"flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6",children:[f.jsx("span",{className:"font-serif text-lg font-semibold leading-snug text-navy sm:text-[1.18rem]",children:g.question}),f.jsx("span",{className:`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${m?"bg-gold text-navy rotate-180":"bg-gold/15 text-gold"}`,children:f.jsx(uy,{className:"h-4 w-4"})})]}),f.jsx("div",{className:`grid transition-all duration-300 ease-in-out ${m?"grid-rows-[1fr] opacity-100":"grid-rows-[0fr] opacity-0"}`,children:f.jsx("div",{className:"overflow-hidden",children:f.jsx("p",{className:"border-t border-gold/15 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-navy/80 sm:px-6",children:g.answer})})})]})},g.question)})})]}),f.jsx(yt,{variant:"right",delayMs:120,className:"lg:col-span-6",children:f.jsxs("div",{className:"rounded-3xl border border-gold/35 bg-[#00234B] p-7 text-ivory shadow-luxury sm:p-9",children:[f.jsxs("div",{className:"mb-3 flex items-center gap-3",children:[f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"}),f.jsx("span",{className:"text-xs font-semibold tracking-[0.24em] text-gold-soft uppercase",children:"Free Consultation"})]}),f.jsx("h3",{className:"font-serif text-3xl font-semibold text-ivory sm:text-[2.15rem]",children:"Book a Consultation"}),f.jsx("p",{className:"mt-2 text-sm leading-relaxed text-ivory/75",children:"Tell us what you are looking for and our property advisor will reach out with tailored options."}),i?f.jsxs("div",{className:"mt-8 rounded-2xl border border-gold/35 bg-white/[0.06] p-8 text-center",children:[f.jsx(As,{className:"mx-auto h-12 w-12 text-gold-soft"}),f.jsxs("h4",{className:"mt-4 font-serif text-2xl font-semibold text-ivory",children:["Thank You, ",l.fullName,"!"]}),f.jsxs("p",{className:"mt-2 text-sm text-ivory/80",children:["Your consultation request has been received. Our team will contact you shortly on"," ",f.jsx("span",{className:"font-semibold text-gold-soft",children:l.phone}),"."]}),f.jsx("button",{type:"button",onClick:()=>{s(!1),u({fullName:"",phone:"",email:"",interest:"Residential Properties",location:"Vijayawada–Guntur",message:""})},className:"mt-6 rounded-full border border-gold/50 px-6 py-2.5 text-sm font-semibold text-gold-soft transition-colors hover:bg-gold hover:text-navy",children:"Submit Another Request"})]}):f.jsxs("form",{onSubmit:h,className:"mt-6 space-y-4",children:[f.jsxs("div",{className:"grid grid-cols-1 gap-4 sm:grid-cols-2",children:[f.jsxs("div",{children:[f.jsx("label",{htmlFor:"faq-full-name",className:"mb-1.5 block text-xs font-semibold tracking-wide text-gold-soft uppercase",children:"Full Name *"}),f.jsx("input",{id:"faq-full-name",type:"text",required:!0,value:l.fullName,onChange:g=>u(p=>({...p,fullName:g.target.value})),placeholder:"Your full name",className:"w-full rounded-xl border border-gold/30 bg-white/[0.06] px-4 py-3 text-sm text-ivory placeholder:text-ivory/45 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"})]}),f.jsxs("div",{children:[f.jsx("label",{htmlFor:"faq-phone",className:"mb-1.5 block text-xs font-semibold tracking-wide text-gold-soft uppercase",children:"Phone Number *"}),f.jsx("input",{id:"faq-phone",type:"tel",required:!0,value:l.phone,onChange:g=>u(p=>({...p,phone:g.target.value})),placeholder:"+91 XXXXX XXXXX",className:"w-full rounded-xl border border-gold/30 bg-white/[0.06] px-4 py-3 text-sm text-ivory placeholder:text-ivory/45 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"})]})]}),f.jsxs("div",{children:[f.jsx("label",{htmlFor:"faq-email",className:"mb-1.5 block text-xs font-semibold tracking-wide text-gold-soft uppercase",children:"Email Address"}),f.jsx("input",{id:"faq-email",type:"email",value:l.email,onChange:g=>u(p=>({...p,email:g.target.value})),placeholder:"you@example.com",className:"w-full rounded-xl border border-gold/30 bg-white/[0.06] px-4 py-3 text-sm text-ivory placeholder:text-ivory/45 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"})]}),f.jsxs("div",{className:"grid grid-cols-1 gap-4 sm:grid-cols-2",children:[f.jsxs("div",{children:[f.jsx("label",{htmlFor:"faq-interest",className:"mb-1.5 block text-xs font-semibold tracking-wide text-gold-soft uppercase",children:"Property Interest"}),f.jsxs("select",{id:"faq-interest",value:l.interest,onChange:g=>u(p=>({...p,interest:g.target.value})),className:"w-full rounded-xl border border-gold/30 bg-[#042c5c] px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold",children:[f.jsx("option",{value:"Residential Properties",children:"Residential Properties"}),f.jsx("option",{value:"Commercial Properties",children:"Commercial Properties"}),f.jsx("option",{value:"Open Plots",children:"Open Plots"}),f.jsx("option",{value:"General Enquiry",children:"General Enquiry"})]})]}),f.jsxs("div",{children:[f.jsx("label",{htmlFor:"faq-location",className:"mb-1.5 block text-xs font-semibold tracking-wide text-gold-soft uppercase",children:"Preferred Location"}),f.jsxs("select",{id:"faq-location",value:l.location,onChange:g=>u(p=>({...p,location:g.target.value})),className:"w-full rounded-xl border border-gold/30 bg-[#042c5c] px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold",children:[f.jsx("option",{value:"Vijayawada–Guntur",children:"Vijayawada – Guntur"}),f.jsx("option",{value:"Tadepalli",children:"Tadepalli (KLU Road)"}),f.jsx("option",{value:"Hyderabad",children:"Hyderabad"})]})]})]}),f.jsxs("div",{children:[f.jsx("label",{htmlFor:"faq-message",className:"mb-1.5 block text-xs font-semibold tracking-wide text-gold-soft uppercase",children:"Your Requirements"}),f.jsx("textarea",{id:"faq-message",rows:3,value:l.message,onChange:g=>u(p=>({...p,message:g.target.value})),placeholder:"Share your preferred budget, unit type, or timeline...",className:"w-full resize-none rounded-xl border border-gold/30 bg-white/[0.06] px-4 py-3 text-sm text-ivory placeholder:text-ivory/45 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"})]}),f.jsxs("button",{type:"submit",className:"group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C5984E] px-7 py-3.5 text-sm font-semibold text-navy shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory",children:[f.jsx("span",{children:"Request Free Consultation"}),f.jsx(Wn,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"})]})]})]})})]})})})}function BR({target:o,suffix:t}){const[i,s]=ot.useState(0),[l,u]=ot.useState(!1),h=ot.useRef(null);return ot.useEffect(()=>{const g=h.current;if(!g)return;const p=new IntersectionObserver(m=>{m[0].isIntersecting&&(u(!0),p.disconnect())},{threshold:.35});return p.observe(g),()=>p.disconnect()},[]),ot.useEffect(()=>{if(!l)return;const g=1400,p=performance.now();let m=0;const v=x=>{const S=Math.min((x-p)/g,1),T=1-Math.pow(1-S,3);s(Math.round(T*o)),S<1&&(m=requestAnimationFrame(v))};return m=requestAnimationFrame(v),()=>cancelAnimationFrame(m)},[l,o]),f.jsxs("span",{ref:h,className:"tabular-nums",children:[i.toLocaleString(),t]})}function HR({onNavigate:o,onSelectEnquiry:t}){const[i,s]=ot.useState(0),[l,u]=ot.useState(0);ot.useEffect(()=>{if(su.length<=1)return;const m=window.setInterval(()=>{u(v=>(v+1)%su.length)},6e3);return()=>window.clearInterval(m)},[]);const h=[0,1,2].map(m=>yl[(i+m)%yl.length]),g=m=>{switch(m){case"customers":return f.jsx(nr,{className:"h-7 w-7 text-[#FAF4E7]",strokeWidth:1.65});case"properties":return f.jsx(Ll,{className:"h-7 w-7 text-[#FAF4E7]",strokeWidth:1.65});case"years":return f.jsx(sd,{className:"h-7 w-7 text-[#FAF4E7]",strokeWidth:1.65});case"markets":return f.jsx(Yi,{className:"h-7 w-7 text-[#FAF4E7]",strokeWidth:1.65})}},p=m=>{switch(m){case"quality":return f.jsx(XM,{className:"h-5 w-5 text-gold",strokeWidth:1.7});case"transparency":return f.jsx(cp,{className:"h-5 w-5 text-gold",strokeWidth:1.7});case"customer":return f.jsx(i2,{className:"h-5 w-5 text-gold",strokeWidth:1.7});case"value":return f.jsx(lp,{className:"h-5 w-5 text-gold",strokeWidth:1.7})}};return f.jsxs("div",{className:"bg-ivory",children:[f.jsxs("section",{id:"hero","aria-label":"Hero Banner Carousel",className:"relative w-full overflow-hidden bg-navy pt-[76px] sm:pt-[88px]",children:[f.jsx("div",{className:"relative w-full",children:su.map((m,v)=>f.jsx("img",{src:m.image,alt:m.imageAlt,"aria-hidden":l!==v,loading:v===0?"eager":"lazy",decoding:"async",fetchPriority:v===0?"high":"low",className:`${v===0?"relative block":"absolute inset-0"} h-auto w-full transition-opacity duration-[1200ms] ease-in-out ${l===v?"z-[1] opacity-100":"z-0 opacity-0"}`},m.id))}),f.jsx("div",{className:"pointer-events-auto absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 sm:bottom-5 lg:bottom-11",children:su.map((m,v)=>f.jsx("button",{type:"button",onClick:()=>u(v),"aria-label":`Go to slide ${v+1}`,"aria-current":l===v?"true":void 0,className:`h-2 rounded-full transition-all duration-500 ${l===v?"w-7 bg-gold shadow-gold":"w-2 bg-ivory/60 hover:bg-ivory"}`},m.id))})]}),f.jsx("section",{"aria-label":"Company Statistics",className:"relative z-20 mt-6 mx-auto max-w-7xl px-5 sm:px-8 lg:-mt-8",children:f.jsx(yt,{children:f.jsx("div",{className:"grid grid-cols-2 divide-y divide-gold/25 overflow-hidden rounded-2xl border border-gold/25 bg-ivory-card shadow-card sm:divide-y-0 lg:grid-cols-4",children:cM.map((m,v)=>f.jsxs("div",{className:`flex flex-col items-center justify-center gap-3 px-5 py-7 text-center sm:flex-row sm:text-left sm:py-8 ${v>0?"lg:border-l lg:border-gold/30":""} ${v===1?"sm:border-l sm:border-gold/30 lg:border-l":""} ${v===3?"sm:border-l sm:border-gold/30":""} ${v>=2?"sm:border-t sm:border-gold/25 lg:border-t-0":""}`,children:[f.jsx("div",{className:"flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-[#C5984E] p-3",children:g(m.icon)}),f.jsxs("div",{children:[f.jsx("div",{className:"font-serif text-3xl font-bold leading-none text-navy sm:text-[2.1rem]",children:f.jsx(BR,{target:m.value,suffix:m.suffix})}),f.jsx("div",{className:"mt-1.5 text-xs font-medium tracking-wide text-navy/75 sm:text-sm",children:m.label})]})]},m.label))})})}),f.jsx("section",{id:"about",className:"ivory-editorial-bg py-20 sm:py-28",children:f.jsxs("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:[f.jsxs("div",{className:"grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14",children:[f.jsx(yt,{variant:"left",className:"lg:col-span-5",children:f.jsxs("div",{className:"relative mx-auto max-w-md lg:max-w-none",children:[f.jsx("div",{className:"pointer-events-none absolute -bottom-4 -right-4 h-full w-full rounded-2xl border border-gold/55","aria-hidden":"true"}),f.jsx("div",{className:"pointer-events-none absolute -left-3 -top-3 h-20 w-20 rounded-tl-2xl border-l-2 border-t-2 border-gold","aria-hidden":"true"}),f.jsxs("div",{className:"relative overflow-hidden rounded-2xl shadow-luxury",children:[f.jsx("img",{src:"./images/about-us-image.webp",alt:"Royal Properties — Your Trusted Partner in Real Estate",loading:"lazy",decoding:"async",className:"aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105 lg:aspect-[5/4]"}),f.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent"})]}),f.jsx("div",{className:"absolute -bottom-6 left-5 rounded-xl border border-gold/50 bg-navy px-5 py-3.5 text-ivory shadow-luxury sm:left-7",children:f.jsxs("div",{className:"flex items-center gap-3",children:[f.jsx(cy,{className:"h-6 w-6 text-gold-soft",strokeWidth:1.65}),f.jsxs("div",{children:[f.jsx("div",{className:"font-serif text-2xl font-semibold leading-none text-gold-soft",children:"22+ Years"}),f.jsx("div",{className:"mt-1 text-[11px] font-medium tracking-wider text-ivory/80 uppercase",children:"Of Excellence"})]})]})})]})}),f.jsxs(yt,{variant:"right",delayMs:120,className:"lg:col-span-7 pt-4 lg:pt-0 lg:pl-4",children:[f.jsxs("div",{className:"mb-3 flex items-center gap-3",children:[f.jsx("span",{className:"text-xs font-semibold tracking-[0.26em] text-gold uppercase",children:"ABOUT US"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsx("h2",{className:"font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl lg:text-[2.9rem]",children:"Your Trusted Partner in Real Estate"}),f.jsx("p",{className:"mt-5 text-base leading-relaxed text-navy/80",children:"Founded with a vision to elevate property advisory, Royal Properties connects families, entrepreneurs, and investors with thoughtfully selected residential, commercial, and land opportunities."}),f.jsx("p",{className:"mt-4 text-base leading-relaxed text-navy/75",children:"Every engagement is grounded in uncompromising quality, transparent documentation, and unwavering commitment to customer satisfaction—ensuring you invest with clarity and lasting confidence."}),f.jsx("div",{className:"mt-8",children:f.jsxs("button",{type:"button",onClick:()=>o("about"),className:"group inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-navy shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5",children:[f.jsx("span",{children:"Discover Our Story"}),f.jsx(Wn,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"})]})})]})]}),f.jsx("div",{className:"mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4",children:uM.map((m,v)=>f.jsx(yt,{variant:v%2===0?"left":"right",delayMs:v*90,children:f.jsxs("div",{className:"group h-full rounded-2xl border border-gold/25 bg-ivory-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-card",children:[f.jsx("div",{className:"inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-ivory transition-colors duration-300 group-hover:bg-navy",children:f.jsx("span",{className:"transition-colors duration-300 group-hover:[&_svg]:text-gold-soft",children:p(m.icon)})}),f.jsx("h3",{className:"mt-4 font-serif text-xl font-semibold text-navy",children:m.title}),f.jsx("p",{className:"mt-2 text-sm leading-relaxed text-navy/70",children:m.description})]})},m.title))})]})}),f.jsx("section",{id:"properties",className:"py-20 sm:py-24 bg-ivory-deep/45 border-t border-gold/15",children:f.jsxs("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:[f.jsxs(yt,{className:"text-center",children:[f.jsxs("div",{className:"mb-3 flex items-center justify-center gap-3",children:[f.jsx("span",{className:"gold-eyebrow-rule-left","aria-hidden":"true"}),f.jsx("span",{className:"text-xs font-semibold tracking-[0.26em] text-gold uppercase",children:"OUR PROPERTIES"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsx("h2",{className:"font-serif text-3xl font-semibold text-navy sm:text-4xl lg:text-[2.75rem]",children:"Explore Properties That Match Your Vision"}),f.jsx("p",{className:"mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-navy/75 sm:text-base",children:"Curated categories tailored for refined family living, growing enterprises, and high-potential land investments."})]}),f.jsx("div",{className:"mt-12 grid grid-cols-1 gap-7 md:grid-cols-3",children:dM.map((m,v)=>f.jsx(yt,{variant:v===0?"left":v===2?"right":"up",delayMs:v*100,className:"h-full",children:f.jsxs("button",{type:"button",onClick:()=>t(m.id),className:"group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-gold/25 bg-navy text-left shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-gold hover:shadow-luxury focus:outline-none focus-visible:ring-2 focus-visible:ring-gold",children:[f.jsx("div",{className:"h-56 w-full overflow-hidden",children:f.jsx("img",{src:m.image,alt:m.imageAlt,className:"h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"})}),f.jsxs("div",{className:"flex flex-1 flex-col justify-between p-6",children:[f.jsxs("div",{children:[f.jsx("div",{className:"mb-3 flex flex-wrap gap-2",children:m.highlights.map(x=>f.jsx("span",{className:"rounded-full border border-gold-soft/45 bg-navy-soft/80 px-2.5 py-0.5 text-[11px] font-medium text-ivory/90",children:x},x))}),f.jsx("h3",{className:"font-serif text-2xl font-semibold text-ivory sm:text-[1.7rem]",children:m.title}),f.jsx("p",{className:"mt-1.5 text-sm leading-relaxed text-ivory/80",children:m.subtitle})]}),f.jsxs("div",{className:"mt-5 flex items-center justify-between border-t border-gold/35 pt-4",children:[f.jsxs("span",{className:"inline-flex items-center gap-2 text-sm font-semibold text-gold-soft",children:[f.jsx(Yi,{className:"h-4 w-4 text-gold-soft"}),f.jsx("span",{children:m.ctaLabel})]}),f.jsx("span",{className:"inline-flex h-9 w-9 items-center justify-center rounded-full bg-ivory text-navy transition-all duration-300 group-hover:bg-gold group-hover:text-navy",children:f.jsx(Wn,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"})})]})]})]})},m.id))})]})}),f.jsxs("section",{id:"markets",className:"relative overflow-hidden bg-navy py-20 sm:py-24 text-ivory",children:[f.jsx("div",{className:"pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl","aria-hidden":"true"}),f.jsxs("div",{className:"relative mx-auto max-w-7xl px-5 sm:px-8",children:[f.jsxs(yt,{className:"text-center",children:[f.jsxs("div",{className:"mb-3 flex items-center justify-center gap-3",children:[f.jsx("span",{className:"gold-eyebrow-rule-left","aria-hidden":"true"}),f.jsx("span",{className:"text-xs font-semibold tracking-[0.26em] text-gold-soft uppercase",children:"OUR MARKETS"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsx("h2",{className:"font-serif text-3xl font-semibold text-ivory sm:text-4xl lg:text-[2.75rem]",children:"Present Across Promising Real Estate Markets"})]}),f.jsxs("div",{className:"mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch",children:[f.jsx("div",{className:"grid grid-cols-1 gap-7 md:grid-cols-2 lg:col-span-9",children:fM.map((m,v)=>f.jsx(yt,{delayMs:v*100,className:"h-full",children:f.jsxs("div",{className:"group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/30 bg-navy-soft/60 transition-all duration-300 hover:border-gold",children:[f.jsx("div",{className:"relative h-60 overflow-hidden",children:f.jsx("img",{src:m.image,alt:m.imageAlt,className:"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"})}),f.jsxs("div",{className:"flex flex-1 flex-col justify-between p-6",children:[f.jsxs("div",{children:[f.jsx("span",{className:"inline-block rounded-full border border-gold-soft/45 bg-navy/80 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-gold-soft",children:m.code}),f.jsxs("div",{className:"mt-3 flex items-center gap-2 text-ivory",children:[f.jsx(Yi,{className:"h-5 w-5 text-gold-soft"}),f.jsx("h3",{className:"font-serif text-2xl font-semibold",children:m.name})]}),f.jsx("p",{className:"mt-2 text-sm leading-relaxed text-ivory/80",children:m.description}),f.jsx("ul",{className:"mt-4 space-y-1.5",children:m.highlights.map(x=>f.jsxs("li",{className:"flex items-center gap-2 text-xs font-medium text-gold-soft",children:[f.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-gold-soft"}),f.jsx("span",{children:x})]},x))})]}),f.jsx("div",{className:"mt-6",children:f.jsxs("button",{type:"button",onClick:()=>t(void 0,m.locationValue),className:"inline-flex items-center gap-2 text-sm font-semibold text-gold-soft hover:text-ivory transition-colors",children:[f.jsx("span",{children:"Explore Market"}),f.jsx(Wn,{className:"h-4 w-4 transition-transform group-hover:translate-x-1"})]})})]})]})},m.id))}),f.jsxs(yt,{delayMs:200,className:"flex flex-col justify-center rounded-2xl border border-gold/25 bg-navy-deep/70 p-7 lg:col-span-3 lg:border-l-2 lg:border-l-gold",children:[f.jsx("p",{className:"text-xs font-semibold tracking-[0.22em] text-gold-soft uppercase",children:"Regional Footprint"}),f.jsx("p",{className:"mt-4 font-serif text-2xl leading-snug text-ivory",children:"Connecting buyers to high-growth urban corridors."}),f.jsx("p",{className:"mt-3 text-sm leading-relaxed text-ivory/75",children:"Expanding our footprint to bring the finest residential, commercial, and land opportunities across Andhra Pradesh and Telangana."}),f.jsx("div",{className:"mt-7",children:f.jsxs("button",{type:"button",onClick:()=>o("contact","contact-form"),className:"inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy shadow-gold transition-all hover:bg-gold-light",children:[f.jsx("span",{children:"Explore Markets"}),f.jsx(Wn,{className:"h-4 w-4"})]})})]})]})]})]}),f.jsx("section",{id:"testimonials",className:"ivory-editorial-bg py-20 sm:py-24",children:f.jsxs("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:[f.jsxs(yt,{className:"flex flex-col items-center justify-between gap-6 md:flex-row md:items-end",children:[f.jsxs("div",{className:"text-center md:text-left",children:[f.jsxs("div",{className:"mb-3 flex items-center justify-center gap-3 md:justify-start",children:[f.jsx("span",{className:"text-xs font-semibold tracking-[0.26em] text-gold uppercase",children:"TESTIMONIALS"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsx("h2",{className:"font-serif text-3xl font-semibold text-navy sm:text-4xl lg:text-[2.75rem]",children:"What Our Clients Say"})]}),f.jsxs("div",{className:"flex items-center gap-2.5",children:[f.jsx("button",{type:"button",onClick:()=>s(m=>(m-1+yl.length)%yl.length),"aria-label":"Previous testimonials",className:"inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 bg-ivory-card text-navy transition-all hover:bg-gold hover:text-navy",children:f.jsx(ly,{className:"h-4 w-4"})}),f.jsx("button",{type:"button",onClick:()=>s(m=>(m+1)%yl.length),"aria-label":"Next testimonials",className:"inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 bg-ivory-card text-navy transition-all hover:bg-gold hover:text-navy",children:f.jsx(Wn,{className:"h-4 w-4"})})]})]}),f.jsx("div",{className:"mt-12 grid grid-cols-1 gap-6 md:grid-cols-3",children:h.map((m,v)=>f.jsx(yt,{variant:v===0?"left":v===2?"right":"up",delayMs:v*100,className:"h-full",children:f.jsxs("article",{className:"flex h-full flex-col justify-between rounded-2xl border border-gold/25 bg-ivory-card p-7 shadow-card transition-all duration-300 hover:border-gold/60",children:[f.jsxs("div",{children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsx(wE,{className:"h-8 w-8 text-gold/75",strokeWidth:1.5}),f.jsx("div",{className:"flex items-center gap-0.5","aria-label":`${m.rating} out of 5 stars`,children:Array.from({length:m.rating}).map((x,S)=>f.jsx(WE,{className:"h-4 w-4 fill-gold text-gold"},S))})]}),f.jsxs("p",{className:"mt-5 text-sm leading-relaxed text-navy/80 sm:text-[0.95rem]",children:["“",m.quote,"”"]})]}),f.jsxs("div",{className:"mt-7 flex items-center gap-3.5 border-t border-gold/20 pt-5",children:[f.jsx("img",{src:m.image,alt:m.name,className:"h-12 w-12 rounded-full border-2 border-gold/45 object-cover"}),f.jsxs("div",{children:[f.jsx("div",{className:"font-serif text-lg font-semibold leading-tight text-navy",children:m.name}),f.jsxs("div",{className:"mt-0.5 text-xs font-medium text-gold",children:[m.role," · ",m.market]})]})]})]})},`${m.id}-${i}`))})]})}),f.jsx(FR,{}),f.jsx(cd,{eyebrow:"LET'S GROW TOGETHER",headline:"Find Your Perfect Property Today",description:"Your next property investment starts with the right decision. Connect with our team and discover opportunities that match your vision.",buttonLabel:"Contact Our Team",onAction:()=>o("contact","contact-form")})]})}const GR=[{id:"xAc2T4v4SiU",title:"Royal Properties Reel 1"},{id:"D0Y2ImoYQTU",title:"Royal Properties Reel 2"},{id:"iQVlV1AUEv0",title:"Royal Properties Reel 3"}];function VR({icon:o}){const t=()=>{switch(o){case"trophy":return f.jsx(Ul,{className:"h-8 w-8 text-gold",strokeWidth:1.65});case"gem":return f.jsx(lp,{className:"h-8 w-8 text-gold",strokeWidth:1.65});case"handshake":return f.jsx(sd,{className:"h-8 w-8 text-gold",strokeWidth:1.65});case"award":return f.jsx(cy,{className:"h-8 w-8 text-gold",strokeWidth:1.65})}};return f.jsxs("div",{className:"relative mx-auto flex h-24 w-28 items-center justify-center",children:[f.jsxs("svg",{viewBox:"0 0 120 90",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"absolute inset-0 h-full w-full text-gold/80","aria-hidden":"true",children:[f.jsx("path",{d:"M44 76C26 68 18 50 22 30C24 20 29 14 35 10",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"}),["M23 58C15 55 13 48 16 44C21 47 24 52 23 58Z","M21 44C13 39 13 31 17 28C22 33 23 39 21 44Z","M24 30C18 24 20 17 25 15C28 21 28 26 24 30Z","M30 68C25 72 19 71 17 66C23 64 28 64 30 68Z","M29 53C28 46 31 41 35 41C35 47 33 52 29 53Z","M29 38C30 31 33 27 37 28C36 33 33 37 29 38Z"].map((i,s)=>f.jsx("path",{d:i,fill:"currentColor",opacity:"0.82"},`l-${s}`)),f.jsx("path",{d:"M76 76C94 68 102 50 98 30C96 20 91 14 85 10",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"}),["M97 58C105 55 107 48 104 44C99 47 96 52 97 58Z","M99 44C107 39 107 31 103 28C98 33 97 39 99 44Z","M96 30C102 24 100 17 95 15C92 21 92 26 96 30Z","M90 68C95 72 101 71 103 66C97 64 92 64 90 68Z","M91 53C92 46 89 41 85 41C85 47 87 52 91 53Z","M91 38C90 31 87 27 83 28C84 33 87 37 91 38Z"].map((i,s)=>f.jsx("path",{d:i,fill:"currentColor",opacity:"0.82"},`r-${s}`))]}),f.jsx("div",{className:"relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-gold/10",children:f.jsx(t,{})})]})}function kR({onNavigate:o}){return f.jsxs("div",{className:"bg-ivory",children:[f.jsxs("section",{className:"relative flex min-h-[460px] items-center overflow-hidden bg-navy pt-28 pb-16 sm:min-h-[520px]",children:[f.jsx("div",{className:"absolute inset-0",children:f.jsx("img",{src:"./images/contact-banner-image.webp",alt:"Luxury modern villa glowing in warm gold at twilight",decoding:"async",className:"h-full w-full object-cover object-center"})}),f.jsx("div",{className:"relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8",children:f.jsxs("div",{className:"max-w-2xl",children:[f.jsxs("div",{className:"mb-4 flex items-center gap-3",children:[f.jsx("span",{className:"text-xs font-semibold tracking-[0.26em] text-gold-soft uppercase",children:"ABOUT US"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsxs("h1",{className:"font-serif text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-[4rem]",children:["Building Dreams",f.jsx("br",{}),"with ",f.jsx("span",{className:"italic font-medium text-gold-soft",children:"Trust & Excellence"})]}),f.jsx("p",{className:"mt-5 max-w-xl text-base leading-relaxed text-white sm:text-lg",children:"We are committed to delivering premium real estate solutions with integrity, transparency and a customer-first approach."})]})})]}),f.jsx("section",{className:"ivory-editorial-bg py-16 sm:py-24",children:f.jsxs("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:[f.jsxs("div",{className:"grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-8",children:[f.jsx(yt,{variant:"left",className:"flex items-center justify-center lg:col-span-4",children:f.jsxs("div",{className:"relative w-full max-w-sm",children:[f.jsx("div",{className:"pointer-events-none absolute -inset-2 rounded-2xl border border-gold/55 -rotate-1","aria-hidden":"true"}),f.jsx("div",{className:"pointer-events-none absolute -bottom-3 -left-3 h-24 w-24 rounded-bl-2xl border-b-2 border-l-2 border-gold","aria-hidden":"true"}),f.jsx("div",{className:"relative overflow-hidden rounded-2xl bg-navy shadow-luxury",children:f.jsx("img",{src:"./images/profile-image.webp",alt:"Rajesh Kumar — Founder & Visionary of Royal Properties",loading:"lazy",decoding:"async",className:"aspect-[4/5] w-full object-cover object-top"})})]})}),f.jsxs(yt,{variant:"up",delayMs:100,className:"flex flex-col justify-center lg:col-span-4 lg:px-2",children:[f.jsxs("div",{className:"mb-2 flex items-center gap-3",children:[f.jsx("span",{className:"text-xs font-semibold tracking-[0.22em] text-gold uppercase",children:"Founder & Visionary"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsx("h2",{className:"font-serif text-4xl font-semibold text-navy sm:text-[2.6rem]",children:"Rajesh Kumar"}),f.jsx("p",{className:"mt-1 text-base font-medium text-navy/85",children:"A Passionate Real Estate Professional"}),f.jsx("p",{className:"mt-5 text-sm leading-relaxed text-navy/75 sm:text-[0.95rem]",children:"With over 22 years of experience in real estate, Rajesh Kumar has been a driving force in creating value through property investments. His deep market knowledge, commitment to quality, and customer-centric approach have earned the trust of thousands of clients across the region."}),f.jsx("p",{className:"mt-4 text-sm leading-relaxed text-navy/75 sm:text-[0.95rem]",children:"Under his leadership, our company continues to grow, innovate, and set new benchmarks in the real estate industry."}),f.jsxs("div",{className:"mt-6",children:[f.jsx("span",{className:"font-signature text-4xl text-gold select-none",children:"Rajesh Kumar"}),f.jsx("div",{className:"mt-1 h-px w-44 bg-gradient-to-r from-gold/70 to-transparent"})]})]}),f.jsx(yt,{variant:"right",delayMs:180,className:"lg:col-span-4",children:f.jsxs("div",{className:"relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold/30 bg-ivory-deep/65 p-7 shadow-card sm:p-8",children:[f.jsxs("div",{className:"flex items-center gap-3 border-b border-gold/30 pb-4",children:[f.jsx("div",{className:"inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold",children:f.jsx(Ul,{className:"h-6 w-6",strokeWidth:1.7})}),f.jsx("h3",{className:"font-serif text-3xl font-semibold text-navy",children:"Achievements"})]}),f.jsx("ul",{className:"relative z-10 mt-6 space-y-4",children:mM.map(t=>f.jsxs("li",{className:"flex items-start gap-3",children:[f.jsx(As,{className:"mt-0.5 h-5 w-5 shrink-0 fill-gold text-ivory"}),f.jsx("span",{className:"text-sm font-medium leading-snug text-navy/85",children:t.text})]},t.text))}),f.jsx("svg",{viewBox:"0 0 320 90",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:"pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full text-gold/15","aria-hidden":"true",children:f.jsx("path",{d:"M0 90V58H24V40H42V62H56V26H78V90H94V44H116V18H136V90H150V36H172V54H188V12H214V90H230V48H256V30H278V60H296V42H320V90H0Z",fill:"currentColor"})})]})})]}),f.jsxs(yt,{delayMs:100,className:"mt-16",children:[f.jsxs("div",{className:"mb-8 text-center",children:[f.jsxs("div",{className:"flex items-center justify-center gap-3",children:[f.jsx("span",{className:"gold-eyebrow-rule-left","aria-hidden":"true"}),f.jsx("span",{className:"text-xs font-semibold tracking-[0.24em] text-gold uppercase",children:"Our Journey"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsx("h2",{className:"mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl",children:"The Story Behind Royal Properties Rajesh"})]}),f.jsx("div",{className:"mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3",children:GR.map((t,i)=>f.jsx(yt,{variant:i===0?"left":i===2?"right":"up",delayMs:i*110,children:f.jsx("div",{className:"overflow-hidden rounded-2xl border border-gold/35 bg-navy shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-luxury",children:f.jsx("div",{className:"aspect-[9/16] w-full",children:f.jsx("iframe",{src:`https://www.youtube.com/embed/${t.id}?rel=0&modestbranding=1`,title:t.title,loading:"lazy",allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",allowFullScreen:!0,className:"h-full w-full border-0"})})})},t.id))})]}),f.jsx(yt,{delayMs:100,className:"mt-14",children:f.jsxs("div",{className:"grid grid-cols-1 divide-y divide-gold/35 overflow-hidden rounded-2xl border border-gold/30 bg-navy text-ivory shadow-luxury md:grid-cols-2 md:divide-x md:divide-y-0",children:[f.jsxs("div",{className:"flex items-start gap-5 p-8 sm:p-10",children:[f.jsx("div",{className:"inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-soft",children:f.jsx(JM,{className:"h-8 w-8",strokeWidth:1.6})}),f.jsxs("div",{children:[f.jsx("h3",{className:"font-serif text-3xl font-semibold text-ivory",children:"Our Vision"}),f.jsx("p",{className:"mt-2.5 text-sm leading-relaxed text-ivory/80 sm:text-[0.95rem]",children:"To be a leading real estate partner, known for innovation, trust and creating long-term value for our clients and communities."})]})]}),f.jsxs("div",{className:"flex items-start gap-5 p-8 sm:p-10",children:[f.jsx("div",{className:"inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-soft",children:f.jsx(YE,{className:"h-8 w-8",strokeWidth:1.6})}),f.jsxs("div",{children:[f.jsx("h3",{className:"font-serif text-3xl font-semibold text-ivory",children:"Our Mission"}),f.jsx("p",{className:"mt-2.5 text-sm leading-relaxed text-ivory/80 sm:text-[0.95rem]",children:"To deliver premium properties, provide transparent dealings, and ensure customer satisfaction through professional service and ethical practices."})]})]})]})})]})}),f.jsx("section",{className:"border-t border-gold/20 bg-ivory-deep/35 py-16 sm:py-24",children:f.jsxs("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:[f.jsxs(yt,{className:"text-center",children:[f.jsxs("div",{className:"flex items-center justify-center gap-4",children:[f.jsx("span",{className:"gold-eyebrow-rule-left","aria-hidden":"true"}),f.jsx("h2",{className:"font-serif text-3xl font-semibold text-navy sm:text-4xl lg:text-[2.75rem]",children:"Our Awards"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsx("p",{className:"mt-2 text-sm text-navy/75 sm:text-base",children:"A Journey of Trust, Recognized with Prestigious Awards"})]}),f.jsx("div",{className:"mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4",children:pM.map((t,i)=>f.jsx(yt,{delayMs:i*80,children:f.jsxs("div",{className:"group flex h-full flex-col items-center justify-between rounded-2xl border border-gold/25 bg-ivory-card px-6 py-8 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/60",children:[f.jsx("div",{className:"transition-transform duration-300 group-hover:scale-105",children:f.jsx(VR,{icon:t.icon})}),f.jsxs("div",{className:"mt-4",children:[f.jsx("h3",{className:"font-sans text-base font-semibold leading-snug text-navy",children:t.title}),f.jsxs("p",{className:"mt-1 text-sm font-medium text-gold",children:["(",t.year,")"]})]})]})},t.title))})]})}),f.jsx(cd,{headline:"Let's Build a Better Tomorrow Together",description:"Partner with us for your next real estate investment.",buttonLabel:"Contact Us",onAction:()=>o("contact","contact-form")})]})}const jR=[{label:"All Properties",value:"All"},{label:"Residential",value:"Residential"},{label:"Commercial",value:"Commercial"},{label:"Open Plots",value:"Open Plots"}];function XR({onNavigate:o,onViewProperty:t,initialFilter:i="All"}){const[s,l]=ot.useState(i),u=s==="All"?Dl:Dl.filter(p=>p.category===s),h=p=>{switch(p){case"Residential":return f.jsx(nr,{className:"h-3.5 w-3.5"});case"Commercial":return f.jsx(Ll,{className:"h-3.5 w-3.5"});case"Open Plots":return f.jsx(Yi,{className:"h-3.5 w-3.5"})}},g=p=>{switch(p){case"trophy":return f.jsx(Ul,{className:"h-8 w-8 text-gold-soft",strokeWidth:1.65});case"shield":return f.jsx(cp,{className:"h-8 w-8 text-gold-soft",strokeWidth:1.65});case"trending":return f.jsx(e2,{className:"h-8 w-8 text-gold-soft",strokeWidth:1.65});case"handshake":return f.jsx(sd,{className:"h-8 w-8 text-gold-soft",strokeWidth:1.65})}};return f.jsxs("div",{className:"bg-ivory",children:[f.jsxs("section",{className:"relative flex min-h-[460px] items-center overflow-hidden bg-navy pt-28 pb-16 sm:min-h-[520px]",children:[f.jsx("div",{className:"absolute inset-0",children:f.jsx("img",{src:"./images/contact-banner-image.webp",alt:"Luxury modern villa glowing in warm gold at twilight",decoding:"async",className:"h-full w-full object-cover object-center"})}),f.jsx("div",{className:"relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8",children:f.jsxs("div",{className:"max-w-2xl",children:[f.jsxs("div",{className:"mb-4 flex items-center gap-3",children:[f.jsx("span",{className:"text-xs font-semibold tracking-[0.26em] text-gold-soft uppercase",children:"OUR PROPERTIES"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsxs("h1",{className:"font-serif text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-[4rem]",children:["Explore Properties",f.jsx("br",{}),"That Match ",f.jsx("span",{className:"italic font-medium text-gold-soft",children:"Your Vision"})]}),f.jsx("p",{className:"mt-5 max-w-xl text-base leading-relaxed text-white sm:text-lg",children:"Discover premium residential, commercial and open plot options in the best locations."})]})})]}),f.jsx("section",{id:"property-catalog",className:"ivory-editorial-bg py-16 sm:py-24",children:f.jsxs("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:[f.jsxs("div",{className:"flex items-center justify-center gap-4",children:[f.jsx("span",{className:"hidden h-px flex-1 max-w-[140px] bg-gold/40 sm:block","aria-hidden":"true"}),f.jsx("div",{role:"tablist","aria-label":"Filter properties by category",className:"flex flex-wrap items-center justify-center gap-2.5",children:jR.map(p=>{const m=s===p.value;return f.jsx("button",{type:"button",role:"tab","aria-selected":m,onClick:()=>l(p.value),className:`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200 ${m?"bg-navy text-ivory shadow-card":"border border-gold/30 bg-ivory-card text-navy hover:border-gold hover:text-gold"}`,children:p.label},p.value)})}),f.jsx("span",{className:"hidden h-px flex-1 max-w-[140px] bg-gold/40 sm:block","aria-hidden":"true"})]}),u.length>0?f.jsx("div",{className:"mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3",children:u.map((p,m)=>f.jsx(yt,{delayMs:m*65,children:f.jsxs("article",{className:"group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/25 bg-ivory-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-luxury",children:[f.jsxs("div",{className:"relative",children:[f.jsx("div",{className:"h-56 overflow-hidden",children:f.jsx("img",{src:p.image,alt:p.imageAlt,className:"h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"})}),f.jsx("div",{className:"absolute -bottom-4 left-5",children:f.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold-soft px-4 py-1.5 text-xs font-semibold text-navy shadow-sm",children:[h(p.category),f.jsx("span",{children:p.categoryLabel})]})})]}),f.jsxs("div",{className:"flex flex-1 flex-col justify-between px-6 pb-6 pt-8",children:[f.jsxs("div",{children:[f.jsx("h2",{className:"font-serif text-2xl font-semibold text-navy",children:p.title}),f.jsx("p",{className:"mt-2 text-sm leading-relaxed text-navy/75",children:p.description})]}),f.jsxs("div",{className:"mt-5 pt-3 border-t border-gold/15 flex items-center justify-between",children:[f.jsxs("button",{type:"button",onClick:()=>t(p.id),className:"group/link inline-flex items-center gap-2 border-b border-gold pb-0.5 text-sm font-semibold text-navy transition-colors hover:text-gold",children:[f.jsx("span",{children:"Explore Details"}),f.jsx(Wn,{className:"h-4 w-4 text-gold transition-transform duration-200 group-hover/link:translate-x-1"})]}),f.jsxs("span",{className:"inline-flex items-center gap-1 text-xs font-medium text-navy/60",children:[f.jsx(Yi,{className:"h-3.5 w-3.5 text-gold"}),f.jsx("span",{children:p.location})]})]})]})]})},p.id))}):f.jsxs("div",{className:"mx-auto mt-12 max-w-xl rounded-2xl border border-gold/25 bg-ivory-card px-8 py-12 text-center shadow-card",children:[f.jsx("h2",{className:"font-serif text-2xl font-semibold text-navy",children:"Coming Soon"}),f.jsxs("p",{className:"mt-2 text-sm leading-relaxed text-navy/75",children:["New ",s.toLowerCase()," listings are being curated. Contact our team for upcoming opportunities."]}),f.jsxs("button",{type:"button",onClick:()=>o("contact","contact-form"),className:"mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-navy shadow-gold transition-colors hover:bg-gold-light",children:[f.jsx("span",{children:"Enquire Now"}),f.jsx(Wn,{className:"h-4 w-4"})]})]})]})}),f.jsx("section",{className:"bg-navy py-14 text-ivory sm:py-16",children:f.jsxs("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:[f.jsx(yt,{className:"text-center",children:f.jsxs("div",{className:"flex items-center justify-center gap-4",children:[f.jsx("span",{className:"h-px w-16 sm:w-32 bg-gradient-to-l from-gold/80 to-transparent","aria-hidden":"true"}),f.jsx("h2",{className:"font-serif text-2xl font-semibold text-ivory sm:text-3xl",children:"Our Key Advantages"}),f.jsx("span",{className:"h-px w-16 sm:w-32 bg-gradient-to-r from-gold/80 to-transparent","aria-hidden":"true"})]})}),f.jsx("div",{className:"mt-10 grid grid-cols-2 divide-y divide-gold/25 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-gold/40",children:gM.map((p,m)=>f.jsx(yt,{delayMs:m*70,children:f.jsxs("div",{className:"flex flex-col items-center justify-center gap-3 px-4 py-6 text-center",children:[g(p.icon),f.jsx("span",{className:"text-sm font-medium tracking-wide text-ivory/90 sm:text-base",children:p.title})]})},p.title))})]})}),f.jsx(cd,{headline:"Ready to Find Your Perfect Property?",description:"Get in touch with our team for personalized assistance.",buttonLabel:"Contact Us",onAction:()=>o("contact","contact-form")})]})}function WR(o){return o.plotSize.includes("240")?"240":o.plotSize.includes("204")?"204":o.plotSize.includes("164")||o.plotSize.includes("171")?"164-171":"Villaments"}function qR({property:o,onBack:t,onSelectEnquiry:i}){var b;const s=o.gallery&&o.gallery.length>0?o.gallery:[{src:o.image,caption:o.title}],[l,u]=ot.useState(0),[h,g]=ot.useState(!1),[p,m]=ot.useState("All"),v=s[l]??s[0],x=((b=o.configurations)==null?void 0:b.filter(y=>p==="All"||WR(y)===p))??[],S=()=>{switch(o.category){case"Residential":return f.jsx(nr,{className:"h-3.5 w-3.5"});case"Commercial":return f.jsx(Ll,{className:"h-3.5 w-3.5"});case"Open Plots":return f.jsx(Yi,{className:"h-3.5 w-3.5"})}},T=y=>{const A=y.toLowerCase();return A.includes("shopping")?f.jsx(OE,{className:"h-5 w-5 text-gold"}):A.includes("education")?f.jsx(rE,{className:"h-5 w-5 text-gold"}):A.includes("hospital")?f.jsx(dE,{className:"h-5 w-5 text-gold"}):f.jsx(QE,{className:"h-5 w-5 text-gold"})},E=y=>{const A=y.toLowerCase();return A.includes("entrance")?f.jsx(qM,{className:"h-4 w-4 text-ivory"}):A.includes("avenue")||A.includes("plantation")?f.jsx(Qv,{className:"h-4 w-4 text-ivory"}):A.includes("multiple sitting")?f.jsx(MM,{className:"h-4 w-4 text-ivory"}):A.includes("gym")?f.jsx(Yv,{className:"h-4 w-4 text-ivory"}):A.includes("lawn")?f.jsx(jE,{className:"h-4 w-4 text-ivory"}):A.includes("pool")||A.includes("swimming")?f.jsx(Jv,{className:"h-4 w-4 text-ivory"}):A.includes("club")?f.jsx(Ll,{className:"h-4 w-4 text-ivory"}):A.includes("amphitheater")?f.jsx(Kv,{className:"h-4 w-4 text-ivory"}):A.includes("cricket")?f.jsx(Ul,{className:"h-4 w-4 text-ivory"}):A.includes("villament")?f.jsx(nr,{className:"h-4 w-4 text-ivory"}):A.includes("children")||A.includes("play")?f.jsx(Wv,{className:"h-4 w-4 text-ivory"}):A.includes("walking")?f.jsx(Zv,{className:"h-4 w-4 text-ivory"}):A.includes("basket")?f.jsx(qv,{className:"h-4 w-4 text-ivory"}):f.jsx(As,{className:"h-4 w-4 text-ivory"})},C=y=>{const A=y.toLowerCase();return A.includes("multi purpose hall")?f.jsx(mE,{className:"h-4 w-4 text-gold"}):A.includes("reception")||A.includes("guest lounge")?f.jsx(HE,{className:"h-4 w-4 text-gold"}):A.includes("maintenance")||A.includes("office")?f.jsx(UM,{className:"h-4 w-4 text-gold"}):A.includes("gym")?f.jsx(Yv,{className:"h-4 w-4 text-gold"}):A.includes("yoga")||A.includes("aerobics")?f.jsx(cE,{className:"h-4 w-4 text-gold"}):A.includes("supermarket")?f.jsx(IE,{className:"h-4 w-4 text-gold"}):A.includes("saloon")||A.includes("salon")?f.jsx(RE,{className:"h-4 w-4 text-gold"}):A.includes("spa")||A.includes("wellness")?f.jsx(VE,{className:"h-4 w-4 text-gold"}):A.includes("basket")?f.jsx(qv,{className:"h-4 w-4 text-gold"}):A.includes("multi purpose room")?f.jsx(vE,{className:"h-4 w-4 text-gold"}):A.includes("business lounge")?f.jsx(gE,{className:"h-4 w-4 text-gold"}):A.includes("amphitheater")?f.jsx(Kv,{className:"h-4 w-4 text-gold"}):A.includes("pool")||A.includes("swimming")?f.jsx(Jv,{className:"h-4 w-4 text-gold"}):A.includes("indoor games")?f.jsx(iE,{className:"h-4 w-4 text-gold"}):A.includes("library")?f.jsx(DM,{className:"h-4 w-4 text-gold"}):A.includes("kids")||A.includes("toddler")?f.jsx(Wv,{className:"h-4 w-4 text-gold"}):A.includes("dg")||A.includes("back-up")?f.jsx(o2,{className:"h-4 w-4 text-gold"}):A.includes("cricket")?f.jsx(Ul,{className:"h-4 w-4 text-gold"}):A.includes("swing")?f.jsx(FE,{className:"h-4 w-4 text-gold"}):A.includes("landscape")||A.includes("avenue")||A.includes("plantation")?f.jsx(Qv,{className:"h-4 w-4 text-gold"}):A.includes("meditation")||A.includes("healing")?f.jsx(eE,{className:"h-4 w-4 text-gold"}):A.includes("jogging")||A.includes("walking")?f.jsx(Zv,{className:"h-4 w-4 text-gold"}):f.jsx(As,{className:"h-4 w-4 text-gold"})};return f.jsxs("div",{className:"bg-ivory",children:[f.jsxs("section",{className:"relative flex min-h-[460px] items-end overflow-hidden bg-navy pt-28 pb-14 sm:min-h-[540px] sm:pb-16",children:[f.jsxs("div",{className:"absolute inset-0",children:[f.jsx("img",{src:v.src,alt:o.imageAlt,className:"h-full w-full object-cover object-center"}),f.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/35"}),f.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/45 to-transparent"})]}),f.jsxs("div",{className:"relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8",children:[f.jsxs("button",{type:"button",onClick:t,className:"mb-6 inline-flex items-center gap-2 rounded-full border border-gold-soft/50 bg-navy/60 px-4 py-2 text-xs font-semibold tracking-wide text-ivory backdrop-blur-sm transition-colors hover:border-gold hover:text-gold-soft",children:[f.jsx(ly,{className:"h-3.5 w-3.5"}),f.jsx("span",{children:"Back to Properties"})]}),f.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[f.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold text-navy",children:[S(),f.jsx("span",{children:o.categoryLabel})]}),o.developer&&f.jsxs("span",{className:"rounded-full border border-gold/45 bg-navy/65 px-3.5 py-1 text-xs font-medium text-gold-soft backdrop-blur-sm",children:["By ",o.developer]})]}),f.jsx("h1",{className:"mt-4 max-w-4xl font-serif text-4xl font-semibold leading-tight text-ivory sm:text-5xl lg:text-[3.75rem]",children:o.title}),o.tagline&&f.jsx("p",{className:"mt-2 font-serif text-xl italic text-gold-soft sm:text-2xl",children:o.tagline}),f.jsx("div",{className:"mt-4 flex flex-wrap items-center gap-5 text-sm text-ivory/85",children:f.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[f.jsx(Yi,{className:"h-4 w-4 text-gold-soft"}),f.jsx("span",{children:o.fullAddress??o.location})]})}),f.jsx("div",{className:"mt-7 flex flex-wrap items-center gap-3",children:f.jsxs("button",{type:"button",onClick:()=>i(o.category,o.location),className:"group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5",children:[f.jsx("span",{children:"Schedule a Site Visit"}),f.jsx(Wn,{className:"h-4 w-4 transition-transform group-hover:translate-x-1"})]})})]})]}),o.projectStats&&o.projectStats.length>0&&f.jsx("section",{className:"relative z-20 mx-auto -mt-8 max-w-7xl px-5 sm:px-8",children:f.jsx("div",{className:"grid grid-cols-2 divide-y divide-gold/25 overflow-hidden rounded-2xl border border-gold/30 bg-ivory-card shadow-card sm:divide-y-0 lg:grid-cols-4 lg:divide-x",children:o.projectStats.map(y=>f.jsxs("div",{className:"px-6 py-6 text-center",children:[f.jsx("div",{className:"font-serif text-2xl font-bold text-navy sm:text-3xl",children:y.value}),f.jsx("div",{className:"mt-1 text-xs font-medium tracking-wider text-navy/70 uppercase",children:y.label})]},y.label))})}),f.jsx("section",{className:"ivory-editorial-bg py-16 sm:py-24",children:f.jsx("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:f.jsxs("div",{className:"grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12",children:[f.jsxs(yt,{className:"lg:col-span-7",children:[f.jsx("div",{className:"overflow-hidden rounded-2xl border border-gold/30 bg-navy shadow-luxury",children:f.jsxs("div",{className:"group relative aspect-[16/10] w-full overflow-hidden",children:[f.jsx("img",{src:v.src,alt:v.caption,className:"h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"}),f.jsx("button",{type:"button",onClick:()=>g(!0),"aria-label":"Open fullscreen image",className:"absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy/75 text-ivory backdrop-blur-sm transition-colors hover:bg-gold hover:text-navy",children:f.jsx(bE,{className:"h-4 w-4"})}),f.jsx("div",{className:"absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 via-navy/35 to-transparent px-5 pb-4 pt-10",children:f.jsx("p",{className:"text-sm font-medium text-ivory",children:v.caption})})]})}),s.length>1&&f.jsx("div",{className:"mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4",children:s.map((y,A)=>{const I=A===l;return f.jsx("button",{type:"button",onClick:()=>u(A),className:`group overflow-hidden rounded-xl border-2 transition-all ${I?"border-gold shadow-gold":"border-transparent opacity-75 hover:opacity-100"}`,children:f.jsx("img",{src:y.src,alt:y.caption,className:"aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-105"})},y.src)})})]}),f.jsxs(yt,{delayMs:80,className:"lg:col-span-5",children:[f.jsxs("div",{className:"mb-3 flex items-center gap-3",children:[f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"}),f.jsx("span",{className:"text-xs font-semibold tracking-[0.24em] text-gold uppercase",children:"Project Overview"})]}),f.jsx("h2",{className:"font-serif text-3xl font-semibold text-navy sm:text-4xl",children:"Designed Around Nature & Modern Luxury"}),f.jsx("p",{className:"mt-4 text-sm leading-relaxed text-navy/80 sm:text-base",children:o.overview}),f.jsx("div",{className:"mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2",children:o.highlights.map(y=>f.jsxs("div",{className:"flex items-center gap-2.5 rounded-xl border border-gold/25 bg-ivory-card px-3.5 py-2.5 text-sm font-medium text-navy",children:[f.jsx(As,{className:"h-4 w-4 shrink-0 text-gold"}),f.jsx("span",{children:y})]},y))}),(o.fullAddress||o.corporateOffice||o.consultant)&&f.jsxs("div",{className:"mt-7 rounded-2xl border border-gold/30 bg-ivory-card p-5 shadow-card",children:[o.fullAddress&&f.jsxs("div",{className:"pb-3.5 border-b border-gold/20",children:[f.jsx("div",{className:"text-[11px] font-semibold tracking-wider text-gold uppercase",children:"Site Address"}),f.jsx("p",{className:"mt-1 text-sm text-navy",children:o.fullAddress})]}),o.corporateOffice&&f.jsxs("div",{className:`py-3.5 ${o.consultant?"border-b border-gold/20":""}`,children:[f.jsx("div",{className:"text-[11px] font-semibold tracking-wider text-gold uppercase",children:"Corporate Office"}),f.jsx("p",{className:"mt-1 text-sm text-navy",children:o.corporateOffice})]}),o.consultant&&f.jsxs("div",{className:"pt-3.5",children:[f.jsx("div",{className:"text-[11px] font-semibold tracking-wider text-gold uppercase",children:"Architectural & Structural Consultant"}),f.jsx("p",{className:"mt-1 text-xs leading-relaxed text-navy/80",children:o.consultant})]})]})]})]})})}),o.configurations&&o.configurations.length>0&&f.jsx("section",{className:"bg-navy py-16 text-ivory sm:py-24",children:f.jsxs("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:[f.jsxs(yt,{className:"text-center",children:[f.jsxs("div",{className:"mb-3 flex items-center justify-center gap-3",children:[f.jsx("span",{className:"gold-eyebrow-rule-left","aria-hidden":"true"}),f.jsx("span",{className:"text-xs font-semibold tracking-[0.24em] text-gold-soft uppercase",children:"Floor Plans & Areas"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsx("h2",{className:"font-serif text-3xl font-semibold text-ivory sm:text-4xl",children:"Villa & Villament Configurations"})]}),f.jsx("div",{className:"mt-8 flex flex-wrap items-center justify-center gap-2.5",children:[{label:"All Units",value:"All"},{label:"240 Sq. yds.",value:"240"},{label:"204 Sq. yds.",value:"204"},{label:"164 & 171 Sq. yds.",value:"164-171"},{label:"3 BHK Villaments",value:"Villaments"}].map(y=>{const A=p===y.value;return f.jsx("button",{type:"button",onClick:()=>m(y.value),className:`rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all sm:text-sm ${A?"bg-gold text-navy shadow-gold":"border border-gold/40 bg-transparent text-ivory/85 hover:border-gold hover:text-gold-soft"}`,children:y.label},y.value)})}),f.jsx("div",{className:"mt-10 grid grid-cols-1 gap-6 md:grid-cols-2",children:x.map(y=>f.jsxs("div",{className:"flex flex-col rounded-2xl border border-gold/30 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-gold/60",children:[f.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-3",children:[f.jsxs("div",{children:[f.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold-soft",children:[f.jsx(kM,{className:"h-3.5 w-3.5"}),f.jsxs("span",{children:[y.facing," Facing"]})]}),f.jsx("h3",{className:"mt-3 font-serif text-2xl font-semibold text-ivory",children:y.name})]}),f.jsxs("div",{className:"text-right",children:[f.jsx("div",{className:"text-xs font-medium text-ivory/65 uppercase",children:y.plotSize}),f.jsx("div",{className:"font-serif text-2xl font-bold text-gold-soft",children:y.builtUpArea})]})]}),y.breakdown&&y.breakdown.length>0&&f.jsx("div",{className:"mt-5 overflow-hidden rounded-xl border border-gold/20",children:y.breakdown.map((A,I)=>f.jsxs("div",{className:`flex items-center justify-between px-4 py-2.5 text-sm ${I===y.breakdown.length-1?"bg-gold/15 font-semibold text-gold-soft":I%2===0?"bg-white/[0.03] text-ivory/85":"bg-transparent text-ivory/85"}`,children:[f.jsx("span",{children:A.label}),f.jsx("span",{className:"tabular-nums",children:A.value})]},A.label))}),f.jsx("ul",{className:"mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2",children:y.features.map(A=>f.jsxs("li",{className:"flex items-start gap-2 text-xs leading-relaxed text-ivory/80 sm:text-sm",children:[f.jsx(As,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"}),f.jsx("span",{children:A})]},A))})]},`${y.name}-${y.plotSize}`))})]})}),(o.masterPlanLegend&&o.masterPlanLegend.length>0||o.amenities&&o.amenities.length>0)&&f.jsx("section",{className:"border-t border-gold/15 bg-[#00234B] py-16 text-ivory sm:py-24",children:f.jsxs("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:[o.masterPlanLegend&&o.masterPlanLegend.length>0&&f.jsx(yt,{children:f.jsxs("div",{className:"rounded-2xl border border-gold/30 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8",children:[f.jsxs("div",{className:"mb-3 flex items-center gap-3",children:[f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"}),f.jsx("span",{className:"text-xs font-semibold tracking-[0.24em] text-gold-soft uppercase",children:"Master Plan Highlights"})]}),f.jsx("h2",{className:"font-serif text-3xl font-semibold text-ivory",children:"13-Point Community Layout"}),f.jsx("div",{className:"mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4",children:o.masterPlanLegend.map(y=>f.jsxs("div",{className:"flex items-center gap-3 rounded-xl border border-gold/20 bg-white/[0.03] px-4 py-3 transition-colors hover:border-gold/50",children:[f.jsx("span",{className:"inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold",children:E(y)}),f.jsx("span",{className:"text-sm font-medium text-ivory/90",children:y})]},y))})]})}),o.amenities&&o.amenities.length>0&&f.jsx("div",{className:"mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2",children:o.amenities.map((y,A)=>f.jsx(yt,{variant:A%2===0?"left":"right",delayMs:A*100,children:f.jsxs("div",{className:"h-full rounded-2xl border border-gold/30 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8",children:[f.jsx("h3",{className:"font-serif text-2xl font-semibold text-ivory sm:text-3xl",children:y.title}),f.jsx("div",{className:"mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2",children:y.items.map(I=>f.jsxs("div",{className:"flex items-center gap-3 rounded-xl border border-gold/20 bg-white/[0.03] px-3.5 py-2.5 text-sm font-medium text-ivory/90 transition-colors hover:border-gold/50",children:[f.jsx("span",{className:"inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold/20",children:C(I)}),f.jsx("span",{children:I})]},I))})]})},y.title))})]})}),o.specifications&&o.specifications.length>0&&f.jsx("section",{className:"border-t border-gold/15 bg-[#00234B] py-16 text-ivory sm:py-24",children:f.jsxs("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:[f.jsxs(yt,{className:"text-center",children:[f.jsxs("div",{className:"mb-3 flex items-center justify-center gap-3",children:[f.jsx("span",{className:"gold-eyebrow-rule-left","aria-hidden":"true"}),f.jsx("span",{className:"text-xs font-semibold tracking-[0.24em] text-gold-soft uppercase",children:"Build Quality"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsx("h2",{className:"font-serif text-3xl font-semibold text-ivory sm:text-4xl",children:"Technical Specifications"})]}),f.jsx("div",{className:"mt-10 grid grid-cols-1 gap-5 md:grid-cols-2",children:o.specifications.map((y,A)=>f.jsx(yt,{variant:A%2===0?"left":"right",delayMs:A%2*100,children:f.jsxs("div",{className:"h-full rounded-2xl border border-gold/30 bg-white/[0.04] p-5 backdrop-blur-sm transition-colors hover:border-gold/60",children:[f.jsx("h3",{className:"text-xs font-bold tracking-[0.18em] text-gold-soft uppercase",children:y.label}),f.jsx("p",{className:"mt-2 text-sm leading-relaxed text-ivory/85",children:y.value})]})},y.label))})]})}),o.proximity&&o.proximity.length>0&&f.jsx("section",{className:"border-t border-gold/15 bg-[#00234B] py-16 text-ivory sm:py-24",children:f.jsxs("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:[f.jsxs(yt,{className:"text-center",children:[f.jsxs("div",{className:"mb-3 flex items-center justify-center gap-3",children:[f.jsx("span",{className:"gold-eyebrow-rule-left","aria-hidden":"true"}),f.jsx("span",{className:"text-xs font-semibold tracking-[0.24em] text-gold-soft uppercase",children:"Location Advantage"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsx("h2",{className:"font-serif text-3xl font-semibold text-ivory sm:text-4xl",children:"Proximity & Connectivity"})]}),f.jsx("div",{className:"mt-10 grid grid-cols-1 gap-6 md:grid-cols-2",children:o.proximity.map((y,A)=>f.jsx(yt,{variant:A%2===0?"left":"right",delayMs:A%2*110,children:f.jsxs("div",{className:"h-full rounded-2xl border border-gold/30 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-gold/60",children:[f.jsxs("div",{className:"flex items-center gap-3 border-b border-gold/20 pb-3.5",children:[f.jsx("div",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-gold/20",children:T(y.category)}),f.jsx("h3",{className:"font-serif text-2xl font-semibold text-ivory",children:y.category})]}),f.jsx("ul",{className:"mt-4 divide-y divide-gold/15",children:y.items.map(I=>f.jsxs("li",{className:"flex items-center justify-between gap-4 py-2.5 text-sm",children:[f.jsx("span",{className:"text-ivory/85",children:I.place}),f.jsx("span",{className:"shrink-0 rounded-full bg-gold/20 px-3 py-0.5 text-xs font-semibold text-gold-soft tabular-nums",children:I.time})]},`${y.category}-${I.place}`))})]})},y.category))})]})}),f.jsx(cd,{eyebrow:"BOOK A PRIVATE TOUR",headline:`Interested in ${o.title}?`,description:"Connect with our team for availability, floor plans, pricing, and a guided site visit.",buttonLabel:"Enquire Now",onAction:()=>i(o.category,o.location)}),h&&f.jsxs("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-navy/90 p-4 backdrop-blur-sm",role:"dialog","aria-modal":"true",onClick:()=>g(!1),children:[f.jsx("button",{type:"button",onClick:()=>g(!1),"aria-label":"Close fullscreen image",className:"absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold text-navy transition-colors hover:bg-gold-light",children:f.jsx(dy,{className:"h-5 w-5"})}),f.jsxs("div",{className:"max-w-5xl",onClick:y=>y.stopPropagation(),children:[f.jsx("img",{src:v.src,alt:v.caption,className:"max-h-[82vh] w-auto rounded-2xl border border-gold/40 object-contain shadow-luxury"}),f.jsx("p",{className:"mt-3 text-center text-sm text-ivory/85",children:v.caption})]})]})]})}function YR({onNavigate:o,onViewProperty:t,defaultInterest:i="",defaultLocation:s=""}){const[l,u]=ot.useState({fullName:"",phone:"",email:"",interestedIn:i,preferredLocation:s,budget:"",message:""}),[h,g]=ot.useState({}),[p,m]=ot.useState(!1);ot.useEffect(()=>{u(E=>({...E,interestedIn:i||E.interestedIn,preferredLocation:s||E.preferredLocation}))},[i,s]);const v=()=>{const E={};return l.fullName.trim()||(E.fullName="Please enter your full name."),l.phone.replace(/[^\d]/g,"").length<10&&(E.phone="Please enter a valid 10-digit phone number."),/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.email.trim())||(E.email="Please enter a valid email address."),l.interestedIn||(E.interestedIn="Please select a property category."),l.preferredLocation||(E.preferredLocation="Please select your preferred market."),l.message.trim().length<10&&(E.message="Please share a brief note (at least 10 characters)."),E},x=E=>{E.preventDefault();const C=v();g(C),Object.keys(C).length===0&&m(!0)},S=()=>{m(!1),g({}),u({fullName:"",phone:"",email:"",interestedIn:"",preferredLocation:"",budget:"",message:""})},T=(E,C)=>{u(b=>({...b,[E]:C})),h[E]&&g(b=>({...b,[E]:void 0}))};return f.jsxs("div",{className:"bg-ivory contact-page-gold",children:[f.jsxs("section",{className:"relative flex min-h-[430px] items-center overflow-hidden bg-navy pt-28 pb-16 sm:min-h-[470px]",children:[f.jsx("div",{className:"absolute inset-0",children:f.jsx("img",{src:"./images/contact-banner-image.webp",alt:"Luxury modern villa overlooking a calm river and skyline at twilight",className:"h-full w-full object-cover object-center"})}),f.jsx("div",{className:"relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8",children:f.jsxs("div",{className:"max-w-2xl",children:[f.jsxs("div",{className:"mb-4 flex items-center gap-3",children:[f.jsx("span",{className:"text-xs font-semibold tracking-[0.26em] text-gold-soft uppercase",children:"GET IN TOUCH"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsxs("h1",{className:"font-serif text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-[3.9rem]",children:["Let's Find Your ",f.jsx("span",{className:"italic font-medium text-gold-soft",children:"Perfect"})," ","Property."]}),f.jsx("p",{className:"mt-4 max-w-xl text-base leading-relaxed text-white sm:text-lg",children:"Our team is ready to help you explore the right property opportunities."}),f.jsxs("nav",{"aria-label":"Breadcrumb",className:"mt-7 inline-flex items-center gap-2 rounded-full border border-gold-soft/45 bg-navy/60 px-4 py-2 text-xs font-medium text-ivory/85 backdrop-blur-sm",children:[f.jsxs("button",{type:"button",onClick:()=>o("home","hero"),className:"inline-flex items-center gap-1.5 hover:text-gold-soft transition-colors",children:[f.jsx(nr,{className:"h-3.5 w-3.5 text-gold-soft"}),f.jsx("span",{children:"Home"})]}),f.jsx(zM,{className:"h-3.5 w-3.5 text-gold-soft/80"}),f.jsx("span",{className:"text-gold-soft",children:"Contact"})]})]})})]}),f.jsx("section",{"aria-label":"Contact Information",className:"relative z-20 -mt-9 mx-auto max-w-7xl px-5 sm:px-8",children:f.jsx(yt,{children:f.jsxs("div",{className:"grid grid-cols-1 divide-y divide-gold/25 overflow-hidden rounded-2xl border border-gold/25 bg-ivory-card shadow-card sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4",children:[f.jsxs("div",{className:"flex items-start gap-4 p-6",children:[f.jsx("div",{className:"inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C5984E] text-[#FAF4E7] border border-[#C5984E]",children:f.jsx(gm,{className:"h-5 w-5",strokeWidth:1.75})}),f.jsxs("div",{children:[f.jsx("h2",{className:"font-sans text-sm font-semibold text-navy",children:"Call Us"}),f.jsx("a",{href:`tel:${Qt.phone.replace(/\s+/g,"")}`,className:"mt-1 block text-sm font-medium text-navy/85 hover:text-gold transition-colors",children:Qt.phone}),f.jsxs("p",{className:"mt-0.5 flex items-center gap-1 text-xs text-navy/60",children:[f.jsx(GM,{className:"h-3 w-3 text-gold"}),f.jsx("span",{children:Qt.hours})]})]})]}),f.jsxs("div",{className:"flex items-start gap-4 p-6 sm:border-l sm:border-gold/25",children:[f.jsx("div",{className:"inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C5984E] text-[#FAF4E7] border border-[#C5984E]",children:f.jsx(pm,{className:"h-5 w-5",strokeWidth:1.75})}),f.jsxs("div",{children:[f.jsx("h2",{className:"font-sans text-sm font-semibold text-navy",children:"Email Us"}),f.jsx("a",{href:`mailto:${Qt.email}`,className:"mt-1 block text-sm font-medium text-navy/85 hover:text-gold transition-colors break-all",children:Qt.email}),f.jsx("p",{className:"mt-0.5 text-xs text-navy/60",children:Qt.emailNote})]})]}),f.jsxs("div",{className:"flex items-start gap-4 p-6 sm:border-t sm:border-gold/25 lg:border-t-0 lg:border-l",children:[f.jsx("div",{className:"inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C5984E] text-[#FAF4E7] border border-[#C5984E]",children:f.jsx(Yi,{className:"h-5 w-5",strokeWidth:1.75})}),f.jsxs("div",{children:[f.jsx("h2",{className:"font-sans text-sm font-semibold text-navy",children:"Visit Us"}),f.jsxs("p",{className:"mt-1 text-sm text-navy/85 leading-snug",children:[Qt.addressLine1,f.jsx("br",{}),Qt.addressLine2]})]})]}),f.jsxs("div",{className:"flex items-start gap-4 p-6 sm:border-t sm:border-l sm:border-gold/25 lg:border-t-0",children:[f.jsx("div",{className:"inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C5984E] text-[#FAF4E7] border border-[#C5984E]",children:f.jsx(Ll,{className:"h-5 w-5",strokeWidth:1.75})}),f.jsxs("div",{children:[f.jsx("h2",{className:"font-sans text-sm font-semibold text-navy",children:"Our Markets"}),f.jsxs("p",{className:"mt-1 text-sm text-navy/85 leading-snug",children:["Vijayawada – Guntur",f.jsx("br",{}),"Hyderabad"]})]})]})]})})}),Dl.length>0&&f.jsx("section",{"aria-label":"Our Active Property",className:"bg-[#FAF4E7] pt-16 sm:pt-20",children:f.jsx("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:f.jsxs(yt,{children:[f.jsxs("div",{className:"mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between",children:[f.jsxs("div",{children:[f.jsxs("div",{className:"mb-2 flex items-center gap-3",children:[f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"}),f.jsx("span",{className:"text-xs font-semibold tracking-[0.24em] text-gold uppercase",children:"Active Listing"})]}),f.jsx("h2",{className:"font-serif text-3xl font-semibold text-navy sm:text-4xl",children:"Our Featured Property"})]}),f.jsxs("button",{type:"button",onClick:()=>o("properties"),className:"inline-flex items-center gap-1.5 self-start text-sm font-semibold text-navy transition-colors hover:text-gold sm:self-auto",children:[f.jsx("span",{children:"View All Properties"}),f.jsx(Wn,{className:"h-4 w-4 text-gold"})]})]}),f.jsx("div",{className:"space-y-6",children:Dl.map(E=>f.jsxs("article",{className:"group grid grid-cols-1 overflow-hidden rounded-2xl border border-gold/30 bg-ivory-card shadow-card transition-all duration-300 hover:border-gold/60 hover:shadow-luxury lg:grid-cols-12",children:[f.jsxs("button",{type:"button",onClick:()=>t(E.id),"aria-label":`View details for ${E.title}`,className:"relative block overflow-hidden text-left lg:col-span-5",children:[f.jsx("img",{src:E.image,alt:E.imageAlt,loading:"lazy",decoding:"async",className:"h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 lg:h-full"}),f.jsxs("span",{className:"absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold text-navy shadow-sm",children:[f.jsx(nr,{className:"h-3.5 w-3.5"}),f.jsx("span",{children:E.categoryLabel})]})]}),f.jsxs("div",{className:"flex flex-col justify-between p-6 sm:p-8 lg:col-span-7",children:[f.jsxs("div",{children:[f.jsx("div",{className:"flex flex-wrap items-center gap-3 text-xs font-medium text-navy/65",children:f.jsxs("span",{className:"inline-flex items-center gap-1",children:[f.jsx(Yi,{className:"h-3.5 w-3.5 text-gold"}),f.jsx("span",{children:E.fullAddress??E.location})]})}),f.jsx("button",{type:"button",onClick:()=>t(E.id),className:"mt-2 block text-left",children:f.jsx("h3",{className:"font-serif text-2xl font-semibold text-navy transition-colors hover:text-gold sm:text-3xl",children:E.title})}),E.tagline&&f.jsx("p",{className:"mt-1 font-serif text-lg italic text-gold",children:E.tagline}),f.jsx("p",{className:"mt-3 text-sm leading-relaxed text-navy/80 sm:text-base",children:E.description}),f.jsx("div",{className:"mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2",children:E.highlights.slice(0,4).map(C=>f.jsxs("div",{className:"flex items-center gap-2 text-xs font-medium text-navy/85 sm:text-sm",children:[f.jsx(As,{className:"h-4 w-4 shrink-0 text-gold"}),f.jsx("span",{children:C})]},C))})]}),f.jsx("div",{className:"mt-6 flex flex-wrap items-center gap-4 border-t border-gold/20 pt-5",children:f.jsxs("button",{type:"button",onClick:()=>t(E.id),className:"group/btn inline-flex items-center gap-2 rounded-full bg-[#C5984E] px-6 py-2.5 text-sm font-semibold text-navy shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5",children:[f.jsx("span",{children:"Explore Details"}),f.jsx(Wn,{className:"h-4 w-4 transition-transform group-hover/btn:translate-x-1"})]})})]})]},E.id))})]})})}),f.jsx("section",{id:"contact-form",className:"bg-[#FAF4E7] py-20 sm:py-24",children:f.jsx("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:f.jsxs("div",{className:"grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch",children:[f.jsx(yt,{variant:"left",className:"lg:col-span-5",children:f.jsxs("div",{className:"relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gold/30 bg-navy p-8 text-ivory shadow-luxury sm:p-10",children:[f.jsx("img",{src:"./images/contact-building.webp",alt:"Modern luxury residential architecture illuminated at dusk",className:"absolute inset-0 h-full w-full object-cover opacity-45"}),f.jsx("div",{className:"absolute inset-0 bg-gradient-to-b from-navy/95 via-navy/85 to-navy/90"}),f.jsxs("div",{className:"relative z-10",children:[f.jsxs("div",{className:"mb-3 flex items-center gap-3",children:[f.jsx("span",{className:"text-xs font-semibold tracking-[0.26em] text-gold-soft uppercase",children:"LET'S CONNECT"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsx("h2",{className:"font-serif text-3xl font-semibold leading-tight text-ivory sm:text-4xl",children:"Tell Us What You're Looking For"}),f.jsx("p",{className:"mt-4 text-sm leading-relaxed text-ivory/80 sm:text-base",children:"Whether you are buying, selling, or investing, our real estate experts are here to guide you with the best options and professional advice."}),f.jsx("ul",{className:"mt-8 space-y-4",children:[{icon:nr,label:"Expert Guidance"},{icon:sd,label:"Transparent Process"},{icon:cp,label:"Trusted Partnership"},{icon:lp,label:"Long-Term Value"}].map(E=>f.jsxs("li",{className:"flex items-center gap-3.5",children:[f.jsx("span",{className:"inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-soft/45 bg-navy/70 text-gold-soft",children:f.jsx(E.icon,{className:"h-4 w-4",strokeWidth:1.75})}),f.jsx("span",{className:"text-sm font-medium text-ivory",children:E.label})]},E.label))})]}),f.jsxs("div",{className:"relative z-10 mt-10 border-t border-gold/30 pt-6",children:[f.jsx("p",{className:"text-xs font-semibold tracking-[0.2em] text-gold-soft uppercase",children:"Direct Advisory Desk"}),f.jsx("p",{className:"mt-2 text-sm text-ivory/85",children:Qt.fullAddress}),f.jsxs("p",{className:"mt-1 text-sm text-ivory/80",children:[Qt.phone," · ",Qt.email]})]})]})}),f.jsx(yt,{variant:"right",delayMs:100,className:"lg:col-span-7",children:f.jsxs("div",{className:"h-full rounded-2xl border border-gold/30 bg-ivory-card p-7 shadow-card sm:p-10",children:[f.jsxs("div",{className:"flex items-center gap-3",children:[f.jsx("h2",{className:"font-serif text-3xl font-semibold text-navy sm:text-[2.2rem]",children:"Send Us a Message"}),f.jsx("span",{className:"gold-eyebrow-rule hidden sm:inline-block","aria-hidden":"true"})]}),p?f.jsxs("div",{className:"mt-8 rounded-2xl border border-gold/40 bg-ivory p-8 text-center",children:[f.jsx("div",{className:"mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold",children:f.jsx(As,{className:"h-9 w-9",strokeWidth:1.65})}),f.jsxs("h3",{className:"mt-5 font-serif text-3xl font-semibold text-navy",children:["Thank You, ",l.fullName]}),f.jsxs("p",{className:"mx-auto mt-3 max-w-md text-sm leading-relaxed text-navy/75 sm:text-base",children:["Your enquiry for"," ",f.jsx("span",{className:"font-semibold text-navy",children:l.interestedIn})," in"," ",f.jsx("span",{className:"font-semibold text-navy",children:l.preferredLocation})," has been received. Our property advisor will reach out within 24 hours."]}),f.jsxs("div",{className:"mt-7 flex flex-wrap items-center justify-center gap-3",children:[f.jsx("button",{type:"button",onClick:S,className:"rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-navy shadow-gold transition-colors hover:bg-gold-light",children:"Send Another Enquiry"}),f.jsx("button",{type:"button",onClick:()=>o("home","hero"),className:"rounded-full border border-navy/25 px-6 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-gold hover:text-gold",children:"Back to Home"})]})]}):f.jsxs("form",{onSubmit:x,noValidate:!0,className:"mt-7 space-y-5",children:[f.jsxs("div",{className:"grid grid-cols-1 gap-5 sm:grid-cols-2",children:[f.jsxs("div",{children:[f.jsxs("label",{htmlFor:"fullName",className:"mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase",children:["Full Name ",f.jsx("span",{className:"text-gold",children:"*"})]}),f.jsx("input",{id:"fullName",type:"text",value:l.fullName,onChange:E=>T("fullName",E.target.value),placeholder:"Enter your name",className:"luxury-input","aria-invalid":!!h.fullName}),h.fullName&&f.jsx("p",{className:"mt-1.5 text-xs font-medium text-gold-dark",children:h.fullName})]}),f.jsxs("div",{children:[f.jsxs("label",{htmlFor:"phone",className:"mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase",children:["Phone Number ",f.jsx("span",{className:"text-gold",children:"*"})]}),f.jsx("input",{id:"phone",type:"tel",value:l.phone,onChange:E=>T("phone",E.target.value),placeholder:"Enter your phone number",className:"luxury-input","aria-invalid":!!h.phone}),h.phone&&f.jsx("p",{className:"mt-1.5 text-xs font-medium text-gold-dark",children:h.phone})]}),f.jsxs("div",{children:[f.jsxs("label",{htmlFor:"email",className:"mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase",children:["Email Address ",f.jsx("span",{className:"text-gold",children:"*"})]}),f.jsx("input",{id:"email",type:"email",value:l.email,onChange:E=>T("email",E.target.value),placeholder:"Enter your email address",className:"luxury-input","aria-invalid":!!h.email}),h.email&&f.jsx("p",{className:"mt-1.5 text-xs font-medium text-gold-dark",children:h.email})]}),f.jsxs("div",{children:[f.jsxs("label",{htmlFor:"interestedIn",className:"mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase",children:["Interested In ",f.jsx("span",{className:"text-gold",children:"*"})]}),f.jsxs("select",{id:"interestedIn",value:l.interestedIn,onChange:E=>T("interestedIn",E.target.value),className:"luxury-input","aria-invalid":!!h.interestedIn,children:[f.jsx("option",{value:"",children:"Select Option"}),f.jsx("option",{value:"Residential",children:"Residential"}),f.jsx("option",{value:"Commercial",children:"Commercial"}),f.jsx("option",{value:"Open Plots",children:"Open Plots"})]}),h.interestedIn&&f.jsx("p",{className:"mt-1.5 text-xs font-medium text-gold-dark",children:h.interestedIn})]}),f.jsxs("div",{children:[f.jsxs("label",{htmlFor:"preferredLocation",className:"mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase",children:["Preferred Location ",f.jsx("span",{className:"text-gold",children:"*"})]}),f.jsxs("select",{id:"preferredLocation",value:l.preferredLocation,onChange:E=>T("preferredLocation",E.target.value),className:"luxury-input","aria-invalid":!!h.preferredLocation,children:[f.jsx("option",{value:"",children:"Select Location"}),f.jsx("option",{value:"Vijayawada–Guntur",children:"Vijayawada – Guntur"}),f.jsx("option",{value:"Hyderabad",children:"Hyderabad"})]}),h.preferredLocation&&f.jsx("p",{className:"mt-1.5 text-xs font-medium text-gold-dark",children:h.preferredLocation})]}),f.jsxs("div",{children:[f.jsx("label",{htmlFor:"budget",className:"mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase",children:"Budget Range"}),f.jsxs("select",{id:"budget",value:l.budget,onChange:E=>T("budget",E.target.value),className:"luxury-input",children:[f.jsx("option",{value:"",children:"Select Budget"}),hM.map(E=>f.jsx("option",{value:E,children:E},E))]})]})]}),f.jsxs("div",{children:[f.jsxs("label",{htmlFor:"message",className:"mb-1.5 block text-xs font-semibold tracking-wide text-navy uppercase",children:["Message ",f.jsx("span",{className:"text-gold",children:"*"})]}),f.jsx("textarea",{id:"message",rows:4,value:l.message,onChange:E=>T("message",E.target.value),placeholder:"Tell us about your preferred property type, timeline, or any questions...",className:"luxury-input resize-none","aria-invalid":!!h.message}),h.message&&f.jsx("p",{className:"mt-1.5 text-xs font-medium text-gold-dark",children:h.message})]}),f.jsxs("button",{type:"submit",className:"group flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C5984E] px-7 py-3.5 text-sm font-semibold text-navy shadow-gold transition-all duration-300 hover:bg-gold-light hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy",children:[f.jsx(DE,{className:"h-4 w-4"}),f.jsx("span",{children:"Submit Enquiry"}),f.jsx(Wn,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"})]})]})]})})]})})}),f.jsx("section",{id:"office-map",className:"border-t border-gold/20 bg-[#FAF4E7] py-20",children:f.jsxs("div",{className:"mx-auto max-w-7xl px-5 sm:px-8",children:[f.jsxs(yt,{className:"text-center",children:[f.jsxs("div",{className:"mb-3 flex items-center justify-center gap-3",children:[f.jsx("span",{className:"gold-eyebrow-rule-left","aria-hidden":"true"}),f.jsx("span",{className:"text-xs font-semibold tracking-[0.26em] text-gold uppercase",children:"VISIT US"}),f.jsx("span",{className:"gold-eyebrow-rule","aria-hidden":"true"})]}),f.jsx("h2",{className:"font-serif text-3xl font-semibold text-navy sm:text-4xl",children:"Our Office Location"}),f.jsx("p",{className:"mt-2 text-sm text-navy/70 sm:text-base",children:"Visit our office for a personal discussion with our advisory team."})]}),f.jsx(yt,{delayMs:100,className:"mt-10",children:f.jsxs("div",{className:"grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12",children:[f.jsx("div",{className:"overflow-hidden rounded-2xl border border-gold/35 bg-ivory-card shadow-card lg:col-span-8",children:f.jsx("iframe",{title:"Royal Properties Office Location in Vijayawada",src:Qt.mapEmbedUrl,className:"h-[340px] w-full border-0 sm:h-[380px]",loading:"lazy",referrerPolicy:"no-referrer-when-downgrade",allowFullScreen:!0})}),f.jsxs("div",{className:"flex flex-col justify-center rounded-2xl border border-gold/30 bg-ivory-card p-7 shadow-card lg:col-span-4",children:[f.jsxs("div",{className:"space-y-5",children:[f.jsxs("div",{className:"flex items-start gap-3.5",children:[f.jsx(Yi,{className:"mt-0.5 h-5 w-5 shrink-0 text-gold"}),f.jsxs("div",{children:[f.jsx("div",{className:"text-xs font-semibold tracking-wider text-gold uppercase",children:"Head Office"}),f.jsxs("p",{className:"mt-1 text-sm font-medium text-navy leading-relaxed",children:[Qt.addressLine1,f.jsx("br",{}),Qt.addressLine2]})]})]}),f.jsxs("div",{className:"flex items-start gap-3.5",children:[f.jsx(gm,{className:"mt-0.5 h-5 w-5 shrink-0 text-gold"}),f.jsxs("div",{children:[f.jsx("div",{className:"text-xs font-semibold tracking-wider text-gold uppercase",children:"Phone"}),f.jsx("a",{href:`tel:${Qt.phone.replace(/\s+/g,"")}`,className:"mt-1 block text-sm font-medium text-navy hover:text-gold",children:Qt.phone}),f.jsxs("p",{className:"text-xs text-navy/65",children:["(",Qt.hours,")"]})]})]}),f.jsxs("div",{className:"flex items-start gap-3.5",children:[f.jsx(pm,{className:"mt-0.5 h-5 w-5 shrink-0 text-gold"}),f.jsxs("div",{children:[f.jsx("div",{className:"text-xs font-semibold tracking-wider text-gold uppercase",children:"Email"}),f.jsx("a",{href:`mailto:${Qt.email}`,className:"mt-1 block text-sm font-medium text-navy hover:text-gold",children:Qt.email})]})]})]}),f.jsx("div",{className:"mt-8",children:f.jsxs("a",{href:Qt.mapUrl,target:"_blank",rel:"noreferrer",className:"inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-ivory transition-all hover:bg-gold",children:[f.jsx("span",{children:"Get Directions"}),f.jsx(KM,{className:"h-4 w-4"})]})})]})]})})]})})]})}function ny(){const o=window.location.hash;return o==="#contact"?"contact":o==="#about-page"?"about":o==="#properties-page"||o.startsWith("#property/")?"properties":"home"}function iy(){const o=window.location.hash;return o.startsWith("#property/")&&o.slice(10)||null}function ZR(){const[o,t]=ot.useState(ny),[i,s]=ot.useState(iy),[l,u]=ot.useState(""),[h,g]=ot.useState(""),[p,m]=ot.useState("All"),v=ot.useRef(null);ot.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const b=new lM({duration:1.15,easing:I=>Math.min(1,1.001-Math.pow(2,-10*I)),smoothWheel:!0,touchMultiplier:1.5});v.current=b;let y=0;const A=I=>{b.raf(I),y=requestAnimationFrame(A)};return y=requestAnimationFrame(A),()=>{cancelAnimationFrame(y),b.destroy(),v.current=null}},[]),ot.useEffect(()=>{const b=()=>{t(ny()),s(iy())};return window.addEventListener("hashchange",b),()=>window.removeEventListener("hashchange",b)},[]);const x=ot.useCallback((b,y)=>{t(b),s(null),b==="contact"?window.history.replaceState(null,"","#contact"):b==="about"?window.history.replaceState(null,"","#about-page"):b==="properties"?window.history.replaceState(null,"","#properties-page"):window.history.replaceState(null,"",y?`#${y}`:"#home");const A=v.current;y?window.setTimeout(()=>{const I=document.getElementById(y);I?A?A.scrollTo(I,{offset:-72,duration:1.05}):I.scrollIntoView({behavior:"smooth",block:"start"}):A?A.scrollTo(0,{immediate:!0}):window.scrollTo({top:0,behavior:"smooth"})},60):A?A.scrollTo(0,{immediate:!0}):window.scrollTo({top:0,behavior:"smooth"})},[]),S=ot.useCallback((b,y)=>{b&&u(b),y&&g(y),x("contact","contact-form")},[x]),T=ot.useCallback(b=>{m(b),s(null),x("properties")},[x]),E=ot.useCallback(b=>{t("properties"),s(b),window.history.replaceState(null,"",`#property/${b}`);const y=v.current;y?y.scrollTo(0,{immediate:!0}):window.scrollTo({top:0,behavior:"smooth"})},[]),C=i?Dl.find(b=>b.id===i)??null:null;return f.jsxs("div",{className:"min-h-screen bg-ivory text-navy flex flex-col",children:[f.jsx(l2,{currentPage:o,onNavigate:x,onSelectEnquiry:S,onSelectPropertyFilter:T}),f.jsxs("main",{className:"flex-1 page-transition",children:[o==="home"&&f.jsx(HR,{onNavigate:x,onSelectEnquiry:S}),o==="about"&&f.jsx(kR,{onNavigate:x}),o==="properties"&&(C?f.jsx(qR,{property:C,onBack:()=>x("properties"),onSelectEnquiry:S}):f.jsx(XR,{onNavigate:x,onSelectEnquiry:S,onViewProperty:E,initialFilter:p},p)),o==="contact"&&f.jsx(YR,{onNavigate:x,onViewProperty:E,defaultInterest:l,defaultLocation:h})]},`${o}-${p}-${i??"list"}`),f.jsx(c2,{onNavigate:x,onSelectEnquiry:S,onSelectPropertyFilter:T}),f.jsx(d2,{currentPage:o}),f.jsx(f2,{})]})}Zb.createRoot(document.getElementById("root")).render(f.jsx(ot.StrictMode,{children:f.jsx(ZR,{})}));
