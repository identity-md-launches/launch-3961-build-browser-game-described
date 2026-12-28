(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var av={exports:{}},cc={},lv={exports:{}},it={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ka=Symbol.for("react.element"),Oy=Symbol.for("react.portal"),ky=Symbol.for("react.fragment"),By=Symbol.for("react.strict_mode"),zy=Symbol.for("react.profiler"),Hy=Symbol.for("react.provider"),Gy=Symbol.for("react.context"),Vy=Symbol.for("react.forward_ref"),Wy=Symbol.for("react.suspense"),Xy=Symbol.for("react.memo"),qy=Symbol.for("react.lazy"),gm=Symbol.iterator;function Yy(n){return n===null||typeof n!="object"?null:(n=gm&&n[gm]||n["@@iterator"],typeof n=="function"?n:null)}var uv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},cv=Object.assign,hv={};function Mo(n,e,t){this.props=n,this.context=e,this.refs=hv,this.updater=t||uv}Mo.prototype.isReactComponent={};Mo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Mo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function fv(){}fv.prototype=Mo.prototype;function Ud(n,e,t){this.props=n,this.context=e,this.refs=hv,this.updater=t||uv}var Fd=Ud.prototype=new fv;Fd.constructor=Ud;cv(Fd,Mo.prototype);Fd.isPureReactComponent=!0;var vm=Array.isArray,dv=Object.prototype.hasOwnProperty,Od={current:null},pv={key:!0,ref:!0,__self:!0,__source:!0};function mv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)dv.call(e,i)&&!pv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ka,type:n,key:s,ref:o,props:r,_owner:Od.current}}function $y(n,e){return{$$typeof:Ka,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function kd(n){return typeof n=="object"&&n!==null&&n.$$typeof===Ka}function Ky(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var _m=/\/+/g;function Nc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Ky(""+n.key):e.toString(36)}function ru(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Ka:case Oy:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Nc(o,0):i,vm(r)?(t="",n!=null&&(t=n.replace(_m,"$&/")+"/"),ru(r,e,t,"",function(u){return u})):r!=null&&(kd(r)&&(r=$y(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(_m,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",vm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Nc(s,a);o+=ru(s,e,t,l,r)}else if(l=Yy(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Nc(s,a++),o+=ru(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function nl(n,e,t){if(n==null)return n;var i=[],r=0;return ru(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Zy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Rn={current:null},su={transition:null},Jy={ReactCurrentDispatcher:Rn,ReactCurrentBatchConfig:su,ReactCurrentOwner:Od};function gv(){throw Error("act(...) is not supported in production builds of React.")}it.Children={map:nl,forEach:function(n,e,t){nl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return nl(n,function(){e++}),e},toArray:function(n){return nl(n,function(e){return e})||[]},only:function(n){if(!kd(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};it.Component=Mo;it.Fragment=ky;it.Profiler=zy;it.PureComponent=Ud;it.StrictMode=By;it.Suspense=Wy;it.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jy;it.act=gv;it.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=cv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Od.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)dv.call(e,l)&&!pv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Ka,type:n.type,key:r,ref:s,props:i,_owner:o}};it.createContext=function(n){return n={$$typeof:Gy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Hy,_context:n},n.Consumer=n};it.createElement=mv;it.createFactory=function(n){var e=mv.bind(null,n);return e.type=n,e};it.createRef=function(){return{current:null}};it.forwardRef=function(n){return{$$typeof:Vy,render:n}};it.isValidElement=kd;it.lazy=function(n){return{$$typeof:qy,_payload:{_status:-1,_result:n},_init:Zy}};it.memo=function(n,e){return{$$typeof:Xy,type:n,compare:e===void 0?null:e}};it.startTransition=function(n){var e=su.transition;su.transition={};try{n()}finally{su.transition=e}};it.unstable_act=gv;it.useCallback=function(n,e){return Rn.current.useCallback(n,e)};it.useContext=function(n){return Rn.current.useContext(n)};it.useDebugValue=function(){};it.useDeferredValue=function(n){return Rn.current.useDeferredValue(n)};it.useEffect=function(n,e){return Rn.current.useEffect(n,e)};it.useId=function(){return Rn.current.useId()};it.useImperativeHandle=function(n,e,t){return Rn.current.useImperativeHandle(n,e,t)};it.useInsertionEffect=function(n,e){return Rn.current.useInsertionEffect(n,e)};it.useLayoutEffect=function(n,e){return Rn.current.useLayoutEffect(n,e)};it.useMemo=function(n,e){return Rn.current.useMemo(n,e)};it.useReducer=function(n,e,t){return Rn.current.useReducer(n,e,t)};it.useRef=function(n){return Rn.current.useRef(n)};it.useState=function(n){return Rn.current.useState(n)};it.useSyncExternalStore=function(n,e,t){return Rn.current.useSyncExternalStore(n,e,t)};it.useTransition=function(){return Rn.current.useTransition()};it.version="18.3.1";lv.exports=it;var oa=lv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qy=oa,jy=Symbol.for("react.element"),eS=Symbol.for("react.fragment"),tS=Object.prototype.hasOwnProperty,nS=Qy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,iS={key:!0,ref:!0,__self:!0,__source:!0};function vv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)tS.call(e,i)&&!iS.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:jy,type:n,key:s,ref:o,props:r,_owner:nS.current}}cc.Fragment=eS;cc.jsx=vv;cc.jsxs=vv;av.exports=cc;var _v=av.exports;const ou={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},rS="arcade-sdk",sS="arcade-host",xv=2,Xh=/^[a-z][a-z0-9-]{1,23}$/,yv=4096;let au={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:ou,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},xm=!1,qh=new Set,Yh="",$h=null,aa=!1,Kh=null,Zo=!1,lu="",Jo=null;function ts(n){window.parent!==window&&window.parent.postMessage({ns:rS,v:xv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==sS||e.v!==xv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(qh=new Set(e.owned.filter(t=>typeof t=="string"&&Xh.test(t))),typeof e.saved=="string"&&e.saved.length<=yv&&(Yh=e.saved),Zo=e.store===!0,lu=typeof e.coin=="string"&&Xh.test(e.coin)?e.coin:"",Jo==null||Jo(),Jo=null):e.type==="continue"&&aa&&$h?(aa=!1,$h()):e.type==="pause"&&Kh&&Kh())});function oS(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Jo=()=>{window.clearTimeout(t),e()},ts({type:"hello"})})}const un={ready(){xm||(xm=!0,ts({type:"ready"}))},gameplayStart(){aa=!1,ts({type:"gameplayStart"})},gameOver(n,e){aa=!e,ts({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){au=n},owns(n){return qh.has(n)},setOwnedForPreview(n){qh=new Set(n.filter(e=>Xh.test(e)))},onContinue(n){$h=n},onPause(n){Kh=n},hasStore(){return Zo},hasContinue(){return Zo&&lu!==""},openStore(){Zo&&ts({type:"store"})},offerContinue(){Zo&&lu&&aa&&ts({type:"store",item:lu})},loadSaved(){return Yh},save(n){n.length>yv||(Yh=n,ts({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...au,stats:{...au.stats},camera:[...au.camera]}),writable:!1,configurable:!1});var Sv={exports:{}},jn={},Mv={exports:{}},Ev={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(H,O){var Y=H.length;H.push(O);e:for(;0<Y;){var K=Y-1>>>1,ue=H[K];if(0<r(ue,O))H[K]=O,H[Y]=ue,Y=K;else break e}}function t(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var O=H[0],Y=H.pop();if(Y!==O){H[0]=Y;e:for(var K=0,ue=H.length,ze=ue>>>1;K<ze;){var j=2*(K+1)-1,me=H[j],Re=j+1,we=H[Re];if(0>r(me,Y))Re<ue&&0>r(we,me)?(H[K]=we,H[Re]=Y,K=Re):(H[K]=me,H[j]=Y,K=j);else if(Re<ue&&0>r(we,Y))H[K]=we,H[Re]=Y,K=Re;else break e}}return O}function r(H,O){var Y=H.sortIndex-O.sortIndex;return Y!==0?Y:H.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,f=3,p=!1,g=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(H){for(var O=t(u);O!==null;){if(O.callback===null)i(u);else if(O.startTime<=H)i(u),O.sortIndex=O.expirationTime,e(l,O);else break;O=t(u)}}function S(H){if(y=!1,x(H),!g)if(t(l)!==null)g=!0,J(A);else{var O=t(u);O!==null&&z(S,O.startTime-H)}}function A(H,O){g=!1,y&&(y=!1,d(M),M=-1),p=!0;var Y=f;try{for(x(O),h=t(l);h!==null&&(!(h.expirationTime>O)||H&&!L());){var K=h.callback;if(typeof K=="function"){h.callback=null,f=h.priorityLevel;var ue=K(h.expirationTime<=O);O=n.unstable_now(),typeof ue=="function"?h.callback=ue:h===t(l)&&i(l),x(O)}else i(l);h=t(l)}if(h!==null)var ze=!0;else{var j=t(u);j!==null&&z(S,j.startTime-O),ze=!1}return ze}finally{h=null,f=Y,p=!1}}var T=!1,_=null,M=-1,P=5,R=-1;function L(){return!(n.unstable_now()-R<P)}function k(){if(_!==null){var H=n.unstable_now();R=H;var O=!0;try{O=_(!0,H)}finally{O?G():(T=!1,_=null)}}else T=!1}var G;if(typeof m=="function")G=function(){m(k)};else if(typeof MessageChannel<"u"){var I=new MessageChannel,V=I.port2;I.port1.onmessage=k,G=function(){V.postMessage(null)}}else G=function(){v(k,0)};function J(H){_=H,T||(T=!0,G())}function z(H,O){M=v(function(){H(n.unstable_now())},O)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(H){H.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,J(A))},n.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<H?Math.floor(1e3/H):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(H){switch(f){case 1:case 2:case 3:var O=3;break;default:O=f}var Y=f;f=O;try{return H()}finally{f=Y}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(H,O){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var Y=f;f=H;try{return O()}finally{f=Y}},n.unstable_scheduleCallback=function(H,O,Y){var K=n.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?K+Y:K):Y=K,H){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=Y+ue,H={id:c++,callback:O,priorityLevel:H,startTime:Y,expirationTime:ue,sortIndex:-1},Y>K?(H.sortIndex=Y,e(u,H),t(l)===null&&H===t(u)&&(y?(d(M),M=-1):y=!0,z(S,Y-K))):(H.sortIndex=ue,e(l,H),g||p||(g=!0,J(A))),H},n.unstable_shouldYield=L,n.unstable_wrapCallback=function(H){var O=f;return function(){var Y=f;f=O;try{return H.apply(this,arguments)}finally{f=Y}}}})(Ev);Mv.exports=Ev;var aS=Mv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lS=oa,Jn=aS;function he(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var wv=new Set,Sa={};function _s(n,e){oo(n,e),oo(n+"Capture",e)}function oo(n,e){for(Sa[n]=e,n=0;n<e.length;n++)wv.add(e[n])}var ar=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zh=Object.prototype.hasOwnProperty,uS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ym={},Sm={};function cS(n){return Zh.call(Sm,n)?!0:Zh.call(ym,n)?!1:uS.test(n)?Sm[n]=!0:(ym[n]=!0,!1)}function hS(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function fS(n,e,t,i){if(e===null||typeof e>"u"||hS(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Cn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var on={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){on[n]=new Cn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];on[e]=new Cn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){on[n]=new Cn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){on[n]=new Cn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){on[n]=new Cn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){on[n]=new Cn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){on[n]=new Cn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){on[n]=new Cn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){on[n]=new Cn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Bd=/[\-:]([a-z])/g;function zd(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Bd,zd);on[e]=new Cn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Bd,zd);on[e]=new Cn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Bd,zd);on[e]=new Cn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){on[n]=new Cn(n,1,!1,n.toLowerCase(),null,!1,!1)});on.xlinkHref=new Cn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){on[n]=new Cn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Hd(n,e,t,i){var r=on.hasOwnProperty(e)?on[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(fS(e,t,r,i)&&(t=null),i||r===null?cS(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var fr=lS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,il=Symbol.for("react.element"),ks=Symbol.for("react.portal"),Bs=Symbol.for("react.fragment"),Gd=Symbol.for("react.strict_mode"),Jh=Symbol.for("react.profiler"),Tv=Symbol.for("react.provider"),Av=Symbol.for("react.context"),Vd=Symbol.for("react.forward_ref"),Qh=Symbol.for("react.suspense"),jh=Symbol.for("react.suspense_list"),Wd=Symbol.for("react.memo"),Mr=Symbol.for("react.lazy"),bv=Symbol.for("react.offscreen"),Mm=Symbol.iterator;function Lo(n){return n===null||typeof n!="object"?null:(n=Mm&&n[Mm]||n["@@iterator"],typeof n=="function"?n:null)}var Ut=Object.assign,Ic;function Qo(n){if(Ic===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Ic=e&&e[1]||""}return`
`+Ic+n}var Dc=!1;function Uc(n,e){if(!n||Dc)return"";Dc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Dc=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Qo(n):""}function dS(n){switch(n.tag){case 5:return Qo(n.type);case 16:return Qo("Lazy");case 13:return Qo("Suspense");case 19:return Qo("SuspenseList");case 0:case 2:case 15:return n=Uc(n.type,!1),n;case 11:return n=Uc(n.type.render,!1),n;case 1:return n=Uc(n.type,!0),n;default:return""}}function ef(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Bs:return"Fragment";case ks:return"Portal";case Jh:return"Profiler";case Gd:return"StrictMode";case Qh:return"Suspense";case jh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Av:return(n.displayName||"Context")+".Consumer";case Tv:return(n._context.displayName||"Context")+".Provider";case Vd:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Wd:return e=n.displayName||null,e!==null?e:ef(n.type)||"Memo";case Mr:e=n._payload,n=n._init;try{return ef(n(e))}catch{}}return null}function pS(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ef(e);case 8:return e===Gd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function zr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Rv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function mS(n){var e=Rv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function rl(n){n._valueTracker||(n._valueTracker=mS(n))}function Cv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Rv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Au(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function tf(n,e){var t=e.checked;return Ut({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Em(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=zr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Pv(n,e){e=e.checked,e!=null&&Hd(n,"checked",e,!1)}function nf(n,e){Pv(n,e);var t=zr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?rf(n,e.type,t):e.hasOwnProperty("defaultValue")&&rf(n,e.type,zr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function wm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function rf(n,e,t){(e!=="number"||Au(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var jo=Array.isArray;function Js(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+zr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function sf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(he(91));return Ut({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Tm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(he(92));if(jo(t)){if(1<t.length)throw Error(he(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:zr(t)}}function Lv(n,e){var t=zr(e.value),i=zr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Am(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Nv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function of(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Nv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var sl,Iv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(sl=sl||document.createElement("div"),sl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=sl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ma(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var la={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},gS=["Webkit","ms","Moz","O"];Object.keys(la).forEach(function(n){gS.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),la[e]=la[n]})});function Dv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||la.hasOwnProperty(n)&&la[n]?(""+e).trim():e+"px"}function Uv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Dv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var vS=Ut({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function af(n,e){if(e){if(vS[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(he(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(he(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(he(61))}if(e.style!=null&&typeof e.style!="object")throw Error(he(62))}}function lf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var uf=null;function Xd(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var cf=null,Qs=null,js=null;function bm(n){if(n=Qa(n)){if(typeof cf!="function")throw Error(he(280));var e=n.stateNode;e&&(e=mc(e),cf(n.stateNode,n.type,e))}}function Fv(n){Qs?js?js.push(n):js=[n]:Qs=n}function Ov(){if(Qs){var n=Qs,e=js;if(js=Qs=null,bm(n),e)for(n=0;n<e.length;n++)bm(e[n])}}function kv(n,e){return n(e)}function Bv(){}var Fc=!1;function zv(n,e,t){if(Fc)return n(e,t);Fc=!0;try{return kv(n,e,t)}finally{Fc=!1,(Qs!==null||js!==null)&&(Bv(),Ov())}}function Ea(n,e){var t=n.stateNode;if(t===null)return null;var i=mc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(he(231,e,typeof t));return t}var hf=!1;if(ar)try{var No={};Object.defineProperty(No,"passive",{get:function(){hf=!0}}),window.addEventListener("test",No,No),window.removeEventListener("test",No,No)}catch{hf=!1}function _S(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var ua=!1,bu=null,Ru=!1,ff=null,xS={onError:function(n){ua=!0,bu=n}};function yS(n,e,t,i,r,s,o,a,l){ua=!1,bu=null,_S.apply(xS,arguments)}function SS(n,e,t,i,r,s,o,a,l){if(yS.apply(this,arguments),ua){if(ua){var u=bu;ua=!1,bu=null}else throw Error(he(198));Ru||(Ru=!0,ff=u)}}function xs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Hv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Rm(n){if(xs(n)!==n)throw Error(he(188))}function MS(n){var e=n.alternate;if(!e){if(e=xs(n),e===null)throw Error(he(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Rm(r),n;if(s===i)return Rm(r),e;s=s.sibling}throw Error(he(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(he(189))}}if(t.alternate!==i)throw Error(he(190))}if(t.tag!==3)throw Error(he(188));return t.stateNode.current===t?n:e}function Gv(n){return n=MS(n),n!==null?Vv(n):null}function Vv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Vv(n);if(e!==null)return e;n=n.sibling}return null}var Wv=Jn.unstable_scheduleCallback,Cm=Jn.unstable_cancelCallback,ES=Jn.unstable_shouldYield,wS=Jn.unstable_requestPaint,Bt=Jn.unstable_now,TS=Jn.unstable_getCurrentPriorityLevel,qd=Jn.unstable_ImmediatePriority,Xv=Jn.unstable_UserBlockingPriority,Cu=Jn.unstable_NormalPriority,AS=Jn.unstable_LowPriority,qv=Jn.unstable_IdlePriority,hc=null,ki=null;function bS(n){if(ki&&typeof ki.onCommitFiberRoot=="function")try{ki.onCommitFiberRoot(hc,n,void 0,(n.current.flags&128)===128)}catch{}}var wi=Math.clz32?Math.clz32:PS,RS=Math.log,CS=Math.LN2;function PS(n){return n>>>=0,n===0?32:31-(RS(n)/CS|0)|0}var ol=64,al=4194304;function ea(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Pu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ea(a):(s&=o,s!==0&&(i=ea(s)))}else o=t&~r,o!==0?i=ea(o):s!==0&&(i=ea(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-wi(e),r=1<<t,i|=n[t],e&=~r;return i}function LS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function NS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-wi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=LS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function df(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Yv(){var n=ol;return ol<<=1,!(ol&4194240)&&(ol=64),n}function Oc(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Za(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-wi(e),n[e]=t}function IS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-wi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Yd(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-wi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var _t=0;function $v(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Kv,$d,Zv,Jv,Qv,pf=!1,ll=[],Nr=null,Ir=null,Dr=null,wa=new Map,Ta=new Map,Tr=[],DS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Pm(n,e){switch(n){case"focusin":case"focusout":Nr=null;break;case"dragenter":case"dragleave":Ir=null;break;case"mouseover":case"mouseout":Dr=null;break;case"pointerover":case"pointerout":wa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ta.delete(e.pointerId)}}function Io(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Qa(e),e!==null&&$d(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function US(n,e,t,i,r){switch(e){case"focusin":return Nr=Io(Nr,n,e,t,i,r),!0;case"dragenter":return Ir=Io(Ir,n,e,t,i,r),!0;case"mouseover":return Dr=Io(Dr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return wa.set(s,Io(wa.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ta.set(s,Io(Ta.get(s)||null,n,e,t,i,r)),!0}return!1}function jv(n){var e=ss(n.target);if(e!==null){var t=xs(e);if(t!==null){if(e=t.tag,e===13){if(e=Hv(t),e!==null){n.blockedOn=e,Qv(n.priority,function(){Zv(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function uu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=mf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);uf=i,t.target.dispatchEvent(i),uf=null}else return e=Qa(t),e!==null&&$d(e),n.blockedOn=t,!1;e.shift()}return!0}function Lm(n,e,t){uu(n)&&t.delete(e)}function FS(){pf=!1,Nr!==null&&uu(Nr)&&(Nr=null),Ir!==null&&uu(Ir)&&(Ir=null),Dr!==null&&uu(Dr)&&(Dr=null),wa.forEach(Lm),Ta.forEach(Lm)}function Do(n,e){n.blockedOn===e&&(n.blockedOn=null,pf||(pf=!0,Jn.unstable_scheduleCallback(Jn.unstable_NormalPriority,FS)))}function Aa(n){function e(r){return Do(r,n)}if(0<ll.length){Do(ll[0],n);for(var t=1;t<ll.length;t++){var i=ll[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Nr!==null&&Do(Nr,n),Ir!==null&&Do(Ir,n),Dr!==null&&Do(Dr,n),wa.forEach(e),Ta.forEach(e),t=0;t<Tr.length;t++)i=Tr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Tr.length&&(t=Tr[0],t.blockedOn===null);)jv(t),t.blockedOn===null&&Tr.shift()}var eo=fr.ReactCurrentBatchConfig,Lu=!0;function OS(n,e,t,i){var r=_t,s=eo.transition;eo.transition=null;try{_t=1,Kd(n,e,t,i)}finally{_t=r,eo.transition=s}}function kS(n,e,t,i){var r=_t,s=eo.transition;eo.transition=null;try{_t=4,Kd(n,e,t,i)}finally{_t=r,eo.transition=s}}function Kd(n,e,t,i){if(Lu){var r=mf(n,e,t,i);if(r===null)Yc(n,e,i,Nu,t),Pm(n,i);else if(US(r,n,e,t,i))i.stopPropagation();else if(Pm(n,i),e&4&&-1<DS.indexOf(n)){for(;r!==null;){var s=Qa(r);if(s!==null&&Kv(s),s=mf(n,e,t,i),s===null&&Yc(n,e,i,Nu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Yc(n,e,i,null,t)}}var Nu=null;function mf(n,e,t,i){if(Nu=null,n=Xd(i),n=ss(n),n!==null)if(e=xs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Hv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Nu=n,null}function e_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(TS()){case qd:return 1;case Xv:return 4;case Cu:case AS:return 16;case qv:return 536870912;default:return 16}default:return 16}}var Rr=null,Zd=null,cu=null;function t_(){if(cu)return cu;var n,e=Zd,t=e.length,i,r="value"in Rr?Rr.value:Rr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return cu=r.slice(n,1<i?1-i:void 0)}function hu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function ul(){return!0}function Nm(){return!1}function ei(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ul:Nm,this.isPropagationStopped=Nm,this}return Ut(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ul)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ul)},persist:function(){},isPersistent:ul}),e}var Eo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jd=ei(Eo),Ja=Ut({},Eo,{view:0,detail:0}),BS=ei(Ja),kc,Bc,Uo,fc=Ut({},Ja,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qd,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Uo&&(Uo&&n.type==="mousemove"?(kc=n.screenX-Uo.screenX,Bc=n.screenY-Uo.screenY):Bc=kc=0,Uo=n),kc)},movementY:function(n){return"movementY"in n?n.movementY:Bc}}),Im=ei(fc),zS=Ut({},fc,{dataTransfer:0}),HS=ei(zS),GS=Ut({},Ja,{relatedTarget:0}),zc=ei(GS),VS=Ut({},Eo,{animationName:0,elapsedTime:0,pseudoElement:0}),WS=ei(VS),XS=Ut({},Eo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),qS=ei(XS),YS=Ut({},Eo,{data:0}),Dm=ei(YS),$S={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},KS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ZS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function JS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=ZS[n])?!!e[n]:!1}function Qd(){return JS}var QS=Ut({},Ja,{key:function(n){if(n.key){var e=$S[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=hu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?KS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qd,charCode:function(n){return n.type==="keypress"?hu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?hu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),jS=ei(QS),eM=Ut({},fc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Um=ei(eM),tM=Ut({},Ja,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qd}),nM=ei(tM),iM=Ut({},Eo,{propertyName:0,elapsedTime:0,pseudoElement:0}),rM=ei(iM),sM=Ut({},fc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),oM=ei(sM),aM=[9,13,27,32],jd=ar&&"CompositionEvent"in window,ca=null;ar&&"documentMode"in document&&(ca=document.documentMode);var lM=ar&&"TextEvent"in window&&!ca,n_=ar&&(!jd||ca&&8<ca&&11>=ca),Fm=" ",Om=!1;function i_(n,e){switch(n){case"keyup":return aM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function r_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var zs=!1;function uM(n,e){switch(n){case"compositionend":return r_(e);case"keypress":return e.which!==32?null:(Om=!0,Fm);case"textInput":return n=e.data,n===Fm&&Om?null:n;default:return null}}function cM(n,e){if(zs)return n==="compositionend"||!jd&&i_(n,e)?(n=t_(),cu=Zd=Rr=null,zs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return n_&&e.locale!=="ko"?null:e.data;default:return null}}var hM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function km(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!hM[n.type]:e==="textarea"}function s_(n,e,t,i){Fv(i),e=Iu(e,"onChange"),0<e.length&&(t=new Jd("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ha=null,ba=null;function fM(n){g_(n,0)}function dc(n){var e=Vs(n);if(Cv(e))return n}function dM(n,e){if(n==="change")return e}var o_=!1;if(ar){var Hc;if(ar){var Gc="oninput"in document;if(!Gc){var Bm=document.createElement("div");Bm.setAttribute("oninput","return;"),Gc=typeof Bm.oninput=="function"}Hc=Gc}else Hc=!1;o_=Hc&&(!document.documentMode||9<document.documentMode)}function zm(){ha&&(ha.detachEvent("onpropertychange",a_),ba=ha=null)}function a_(n){if(n.propertyName==="value"&&dc(ba)){var e=[];s_(e,ba,n,Xd(n)),zv(fM,e)}}function pM(n,e,t){n==="focusin"?(zm(),ha=e,ba=t,ha.attachEvent("onpropertychange",a_)):n==="focusout"&&zm()}function mM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return dc(ba)}function gM(n,e){if(n==="click")return dc(e)}function vM(n,e){if(n==="input"||n==="change")return dc(e)}function _M(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ai=typeof Object.is=="function"?Object.is:_M;function Ra(n,e){if(Ai(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Zh.call(e,r)||!Ai(n[r],e[r]))return!1}return!0}function Hm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Gm(n,e){var t=Hm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Hm(t)}}function l_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?l_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function u_(){for(var n=window,e=Au();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Au(n.document)}return e}function ep(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function xM(n){var e=u_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&l_(t.ownerDocument.documentElement,t)){if(i!==null&&ep(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Gm(t,s);var o=Gm(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var yM=ar&&"documentMode"in document&&11>=document.documentMode,Hs=null,gf=null,fa=null,vf=!1;function Vm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;vf||Hs==null||Hs!==Au(i)||(i=Hs,"selectionStart"in i&&ep(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),fa&&Ra(fa,i)||(fa=i,i=Iu(gf,"onSelect"),0<i.length&&(e=new Jd("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Hs)))}function cl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Gs={animationend:cl("Animation","AnimationEnd"),animationiteration:cl("Animation","AnimationIteration"),animationstart:cl("Animation","AnimationStart"),transitionend:cl("Transition","TransitionEnd")},Vc={},c_={};ar&&(c_=document.createElement("div").style,"AnimationEvent"in window||(delete Gs.animationend.animation,delete Gs.animationiteration.animation,delete Gs.animationstart.animation),"TransitionEvent"in window||delete Gs.transitionend.transition);function pc(n){if(Vc[n])return Vc[n];if(!Gs[n])return n;var e=Gs[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in c_)return Vc[n]=e[t];return n}var h_=pc("animationend"),f_=pc("animationiteration"),d_=pc("animationstart"),p_=pc("transitionend"),m_=new Map,Wm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Xr(n,e){m_.set(n,e),_s(e,[n])}for(var Wc=0;Wc<Wm.length;Wc++){var Xc=Wm[Wc],SM=Xc.toLowerCase(),MM=Xc[0].toUpperCase()+Xc.slice(1);Xr(SM,"on"+MM)}Xr(h_,"onAnimationEnd");Xr(f_,"onAnimationIteration");Xr(d_,"onAnimationStart");Xr("dblclick","onDoubleClick");Xr("focusin","onFocus");Xr("focusout","onBlur");Xr(p_,"onTransitionEnd");oo("onMouseEnter",["mouseout","mouseover"]);oo("onMouseLeave",["mouseout","mouseover"]);oo("onPointerEnter",["pointerout","pointerover"]);oo("onPointerLeave",["pointerout","pointerover"]);_s("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));_s("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));_s("onBeforeInput",["compositionend","keypress","textInput","paste"]);_s("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));_s("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));_s("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ta="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),EM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ta));function Xm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,SS(i,e,void 0,n),n.currentTarget=null}function g_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Xm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Xm(r,a,u),s=l}}}if(Ru)throw n=ff,Ru=!1,ff=null,n}function wt(n,e){var t=e[Mf];t===void 0&&(t=e[Mf]=new Set);var i=n+"__bubble";t.has(i)||(v_(e,n,2,!1),t.add(i))}function qc(n,e,t){var i=0;e&&(i|=4),v_(t,n,i,e)}var hl="_reactListening"+Math.random().toString(36).slice(2);function Ca(n){if(!n[hl]){n[hl]=!0,wv.forEach(function(t){t!=="selectionchange"&&(EM.has(t)||qc(t,!1,n),qc(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[hl]||(e[hl]=!0,qc("selectionchange",!1,e))}}function v_(n,e,t,i){switch(e_(e)){case 1:var r=OS;break;case 4:r=kS;break;default:r=Kd}t=r.bind(null,e,t,n),r=void 0,!hf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Yc(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ss(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}zv(function(){var u=s,c=Xd(t),h=[];e:{var f=m_.get(n);if(f!==void 0){var p=Jd,g=n;switch(n){case"keypress":if(hu(t)===0)break e;case"keydown":case"keyup":p=jS;break;case"focusin":g="focus",p=zc;break;case"focusout":g="blur",p=zc;break;case"beforeblur":case"afterblur":p=zc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Im;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=HS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=nM;break;case h_:case f_:case d_:p=WS;break;case p_:p=rM;break;case"scroll":p=BS;break;case"wheel":p=oM;break;case"copy":case"cut":case"paste":p=qS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Um}var y=(e&4)!==0,v=!y&&n==="scroll",d=y?f!==null?f+"Capture":null:f;y=[];for(var m=u,x;m!==null;){x=m;var S=x.stateNode;if(x.tag===5&&S!==null&&(x=S,d!==null&&(S=Ea(m,d),S!=null&&y.push(Pa(m,S,x)))),v)break;m=m.return}0<y.length&&(f=new p(f,g,null,t,c),h.push({event:f,listeners:y}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==uf&&(g=t.relatedTarget||t.fromElement)&&(ss(g)||g[lr]))break e;if((p||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=u,g=g?ss(g):null,g!==null&&(v=xs(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=u),p!==g)){if(y=Im,S="onMouseLeave",d="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(y=Um,S="onPointerLeave",d="onPointerEnter",m="pointer"),v=p==null?f:Vs(p),x=g==null?f:Vs(g),f=new y(S,m+"leave",p,t,c),f.target=v,f.relatedTarget=x,S=null,ss(c)===u&&(y=new y(d,m+"enter",g,t,c),y.target=x,y.relatedTarget=v,S=y),v=S,p&&g)t:{for(y=p,d=g,m=0,x=y;x;x=Ms(x))m++;for(x=0,S=d;S;S=Ms(S))x++;for(;0<m-x;)y=Ms(y),m--;for(;0<x-m;)d=Ms(d),x--;for(;m--;){if(y===d||d!==null&&y===d.alternate)break t;y=Ms(y),d=Ms(d)}y=null}else y=null;p!==null&&qm(h,f,p,y,!1),g!==null&&v!==null&&qm(h,v,g,y,!0)}}e:{if(f=u?Vs(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var A=dM;else if(km(f))if(o_)A=vM;else{A=mM;var T=pM}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(A=gM);if(A&&(A=A(n,u))){s_(h,A,t,c);break e}T&&T(n,f,u),n==="focusout"&&(T=f._wrapperState)&&T.controlled&&f.type==="number"&&rf(f,"number",f.value)}switch(T=u?Vs(u):window,n){case"focusin":(km(T)||T.contentEditable==="true")&&(Hs=T,gf=u,fa=null);break;case"focusout":fa=gf=Hs=null;break;case"mousedown":vf=!0;break;case"contextmenu":case"mouseup":case"dragend":vf=!1,Vm(h,t,c);break;case"selectionchange":if(yM)break;case"keydown":case"keyup":Vm(h,t,c)}var _;if(jd)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else zs?i_(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(n_&&t.locale!=="ko"&&(zs||M!=="onCompositionStart"?M==="onCompositionEnd"&&zs&&(_=t_()):(Rr=c,Zd="value"in Rr?Rr.value:Rr.textContent,zs=!0)),T=Iu(u,M),0<T.length&&(M=new Dm(M,n,null,t,c),h.push({event:M,listeners:T}),_?M.data=_:(_=r_(t),_!==null&&(M.data=_)))),(_=lM?uM(n,t):cM(n,t))&&(u=Iu(u,"onBeforeInput"),0<u.length&&(c=new Dm("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=_))}g_(h,e)})}function Pa(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Iu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ea(n,t),s!=null&&i.unshift(Pa(n,s,r)),s=Ea(n,e),s!=null&&i.push(Pa(n,s,r))),n=n.return}return i}function Ms(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function qm(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Ea(t,s),l!=null&&o.unshift(Pa(t,l,a))):r||(l=Ea(t,s),l!=null&&o.push(Pa(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var wM=/\r\n?/g,TM=/\u0000|\uFFFD/g;function Ym(n){return(typeof n=="string"?n:""+n).replace(wM,`
`).replace(TM,"")}function fl(n,e,t){if(e=Ym(e),Ym(n)!==e&&t)throw Error(he(425))}function Du(){}var _f=null,xf=null;function yf(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Sf=typeof setTimeout=="function"?setTimeout:void 0,AM=typeof clearTimeout=="function"?clearTimeout:void 0,$m=typeof Promise=="function"?Promise:void 0,bM=typeof queueMicrotask=="function"?queueMicrotask:typeof $m<"u"?function(n){return $m.resolve(null).then(n).catch(RM)}:Sf;function RM(n){setTimeout(function(){throw n})}function $c(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Aa(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Aa(e)}function Ur(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Km(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var wo=Math.random().toString(36).slice(2),Fi="__reactFiber$"+wo,La="__reactProps$"+wo,lr="__reactContainer$"+wo,Mf="__reactEvents$"+wo,CM="__reactListeners$"+wo,PM="__reactHandles$"+wo;function ss(n){var e=n[Fi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[lr]||t[Fi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Km(n);n!==null;){if(t=n[Fi])return t;n=Km(n)}return e}n=t,t=n.parentNode}return null}function Qa(n){return n=n[Fi]||n[lr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Vs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(he(33))}function mc(n){return n[La]||null}var Ef=[],Ws=-1;function qr(n){return{current:n}}function At(n){0>Ws||(n.current=Ef[Ws],Ef[Ws]=null,Ws--)}function Et(n,e){Ws++,Ef[Ws]=n.current,n.current=e}var Hr={},vn=qr(Hr),Dn=qr(!1),hs=Hr;function ao(n,e){var t=n.type.contextTypes;if(!t)return Hr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Un(n){return n=n.childContextTypes,n!=null}function Uu(){At(Dn),At(vn)}function Zm(n,e,t){if(vn.current!==Hr)throw Error(he(168));Et(vn,e),Et(Dn,t)}function __(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(he(108,pS(n)||"Unknown",r));return Ut({},t,i)}function Fu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Hr,hs=vn.current,Et(vn,n),Et(Dn,Dn.current),!0}function Jm(n,e,t){var i=n.stateNode;if(!i)throw Error(he(169));t?(n=__(n,e,hs),i.__reactInternalMemoizedMergedChildContext=n,At(Dn),At(vn),Et(vn,n)):At(Dn),Et(Dn,t)}var Qi=null,gc=!1,Kc=!1;function x_(n){Qi===null?Qi=[n]:Qi.push(n)}function LM(n){gc=!0,x_(n)}function Yr(){if(!Kc&&Qi!==null){Kc=!0;var n=0,e=_t;try{var t=Qi;for(_t=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Qi=null,gc=!1}catch(r){throw Qi!==null&&(Qi=Qi.slice(n+1)),Wv(qd,Yr),r}finally{_t=e,Kc=!1}}return null}var Xs=[],qs=0,Ou=null,ku=0,si=[],oi=0,fs=null,er=1,tr="";function ns(n,e){Xs[qs++]=ku,Xs[qs++]=Ou,Ou=n,ku=e}function y_(n,e,t){si[oi++]=er,si[oi++]=tr,si[oi++]=fs,fs=n;var i=er;n=tr;var r=32-wi(i)-1;i&=~(1<<r),t+=1;var s=32-wi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,er=1<<32-wi(e)+r|t<<r|i,tr=s+n}else er=1<<s|t<<r|i,tr=n}function tp(n){n.return!==null&&(ns(n,1),y_(n,1,0))}function np(n){for(;n===Ou;)Ou=Xs[--qs],Xs[qs]=null,ku=Xs[--qs],Xs[qs]=null;for(;n===fs;)fs=si[--oi],si[oi]=null,tr=si[--oi],si[oi]=null,er=si[--oi],si[oi]=null}var Kn=null,Xn=null,Rt=!1,yi=null;function S_(n,e){var t=ai(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Qm(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Kn=n,Xn=Ur(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Kn=n,Xn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=fs!==null?{id:er,overflow:tr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=ai(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Kn=n,Xn=null,!0):!1;default:return!1}}function wf(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Tf(n){if(Rt){var e=Xn;if(e){var t=e;if(!Qm(n,e)){if(wf(n))throw Error(he(418));e=Ur(t.nextSibling);var i=Kn;e&&Qm(n,e)?S_(i,t):(n.flags=n.flags&-4097|2,Rt=!1,Kn=n)}}else{if(wf(n))throw Error(he(418));n.flags=n.flags&-4097|2,Rt=!1,Kn=n}}}function jm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Kn=n}function dl(n){if(n!==Kn)return!1;if(!Rt)return jm(n),Rt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!yf(n.type,n.memoizedProps)),e&&(e=Xn)){if(wf(n))throw M_(),Error(he(418));for(;e;)S_(n,e),e=Ur(e.nextSibling)}if(jm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(he(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Xn=Ur(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Xn=null}}else Xn=Kn?Ur(n.stateNode.nextSibling):null;return!0}function M_(){for(var n=Xn;n;)n=Ur(n.nextSibling)}function lo(){Xn=Kn=null,Rt=!1}function ip(n){yi===null?yi=[n]:yi.push(n)}var NM=fr.ReactCurrentBatchConfig;function Fo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(he(309));var i=t.stateNode}if(!i)throw Error(he(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(he(284));if(!t._owner)throw Error(he(290,n))}return n}function pl(n,e){throw n=Object.prototype.toString.call(e),Error(he(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function e0(n){var e=n._init;return e(n._payload)}function E_(n){function e(d,m){if(n){var x=d.deletions;x===null?(d.deletions=[m],d.flags|=16):x.push(m)}}function t(d,m){if(!n)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function i(d,m){for(d=new Map;m!==null;)m.key!==null?d.set(m.key,m):d.set(m.index,m),m=m.sibling;return d}function r(d,m){return d=Br(d,m),d.index=0,d.sibling=null,d}function s(d,m,x){return d.index=x,n?(x=d.alternate,x!==null?(x=x.index,x<m?(d.flags|=2,m):x):(d.flags|=2,m)):(d.flags|=1048576,m)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,m,x,S){return m===null||m.tag!==6?(m=nh(x,d.mode,S),m.return=d,m):(m=r(m,x),m.return=d,m)}function l(d,m,x,S){var A=x.type;return A===Bs?c(d,m,x.props.children,S,x.key):m!==null&&(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Mr&&e0(A)===m.type)?(S=r(m,x.props),S.ref=Fo(d,m,x),S.return=d,S):(S=_u(x.type,x.key,x.props,null,d.mode,S),S.ref=Fo(d,m,x),S.return=d,S)}function u(d,m,x,S){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=ih(x,d.mode,S),m.return=d,m):(m=r(m,x.children||[]),m.return=d,m)}function c(d,m,x,S,A){return m===null||m.tag!==7?(m=us(x,d.mode,S,A),m.return=d,m):(m=r(m,x),m.return=d,m)}function h(d,m,x){if(typeof m=="string"&&m!==""||typeof m=="number")return m=nh(""+m,d.mode,x),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case il:return x=_u(m.type,m.key,m.props,null,d.mode,x),x.ref=Fo(d,null,m),x.return=d,x;case ks:return m=ih(m,d.mode,x),m.return=d,m;case Mr:var S=m._init;return h(d,S(m._payload),x)}if(jo(m)||Lo(m))return m=us(m,d.mode,x,null),m.return=d,m;pl(d,m)}return null}function f(d,m,x,S){var A=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return A!==null?null:a(d,m,""+x,S);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case il:return x.key===A?l(d,m,x,S):null;case ks:return x.key===A?u(d,m,x,S):null;case Mr:return A=x._init,f(d,m,A(x._payload),S)}if(jo(x)||Lo(x))return A!==null?null:c(d,m,x,S,null);pl(d,x)}return null}function p(d,m,x,S,A){if(typeof S=="string"&&S!==""||typeof S=="number")return d=d.get(x)||null,a(m,d,""+S,A);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case il:return d=d.get(S.key===null?x:S.key)||null,l(m,d,S,A);case ks:return d=d.get(S.key===null?x:S.key)||null,u(m,d,S,A);case Mr:var T=S._init;return p(d,m,x,T(S._payload),A)}if(jo(S)||Lo(S))return d=d.get(x)||null,c(m,d,S,A,null);pl(m,S)}return null}function g(d,m,x,S){for(var A=null,T=null,_=m,M=m=0,P=null;_!==null&&M<x.length;M++){_.index>M?(P=_,_=null):P=_.sibling;var R=f(d,_,x[M],S);if(R===null){_===null&&(_=P);break}n&&_&&R.alternate===null&&e(d,_),m=s(R,m,M),T===null?A=R:T.sibling=R,T=R,_=P}if(M===x.length)return t(d,_),Rt&&ns(d,M),A;if(_===null){for(;M<x.length;M++)_=h(d,x[M],S),_!==null&&(m=s(_,m,M),T===null?A=_:T.sibling=_,T=_);return Rt&&ns(d,M),A}for(_=i(d,_);M<x.length;M++)P=p(_,d,M,x[M],S),P!==null&&(n&&P.alternate!==null&&_.delete(P.key===null?M:P.key),m=s(P,m,M),T===null?A=P:T.sibling=P,T=P);return n&&_.forEach(function(L){return e(d,L)}),Rt&&ns(d,M),A}function y(d,m,x,S){var A=Lo(x);if(typeof A!="function")throw Error(he(150));if(x=A.call(x),x==null)throw Error(he(151));for(var T=A=null,_=m,M=m=0,P=null,R=x.next();_!==null&&!R.done;M++,R=x.next()){_.index>M?(P=_,_=null):P=_.sibling;var L=f(d,_,R.value,S);if(L===null){_===null&&(_=P);break}n&&_&&L.alternate===null&&e(d,_),m=s(L,m,M),T===null?A=L:T.sibling=L,T=L,_=P}if(R.done)return t(d,_),Rt&&ns(d,M),A;if(_===null){for(;!R.done;M++,R=x.next())R=h(d,R.value,S),R!==null&&(m=s(R,m,M),T===null?A=R:T.sibling=R,T=R);return Rt&&ns(d,M),A}for(_=i(d,_);!R.done;M++,R=x.next())R=p(_,d,M,R.value,S),R!==null&&(n&&R.alternate!==null&&_.delete(R.key===null?M:R.key),m=s(R,m,M),T===null?A=R:T.sibling=R,T=R);return n&&_.forEach(function(k){return e(d,k)}),Rt&&ns(d,M),A}function v(d,m,x,S){if(typeof x=="object"&&x!==null&&x.type===Bs&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case il:e:{for(var A=x.key,T=m;T!==null;){if(T.key===A){if(A=x.type,A===Bs){if(T.tag===7){t(d,T.sibling),m=r(T,x.props.children),m.return=d,d=m;break e}}else if(T.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Mr&&e0(A)===T.type){t(d,T.sibling),m=r(T,x.props),m.ref=Fo(d,T,x),m.return=d,d=m;break e}t(d,T);break}else e(d,T);T=T.sibling}x.type===Bs?(m=us(x.props.children,d.mode,S,x.key),m.return=d,d=m):(S=_u(x.type,x.key,x.props,null,d.mode,S),S.ref=Fo(d,m,x),S.return=d,d=S)}return o(d);case ks:e:{for(T=x.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){t(d,m.sibling),m=r(m,x.children||[]),m.return=d,d=m;break e}else{t(d,m);break}else e(d,m);m=m.sibling}m=ih(x,d.mode,S),m.return=d,d=m}return o(d);case Mr:return T=x._init,v(d,m,T(x._payload),S)}if(jo(x))return g(d,m,x,S);if(Lo(x))return y(d,m,x,S);pl(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,m!==null&&m.tag===6?(t(d,m.sibling),m=r(m,x),m.return=d,d=m):(t(d,m),m=nh(x,d.mode,S),m.return=d,d=m),o(d)):t(d,m)}return v}var uo=E_(!0),w_=E_(!1),Bu=qr(null),zu=null,Ys=null,rp=null;function sp(){rp=Ys=zu=null}function op(n){var e=Bu.current;At(Bu),n._currentValue=e}function Af(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function to(n,e){zu=n,rp=Ys=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Nn=!0),n.firstContext=null)}function ui(n){var e=n._currentValue;if(rp!==n)if(n={context:n,memoizedValue:e,next:null},Ys===null){if(zu===null)throw Error(he(308));Ys=n,zu.dependencies={lanes:0,firstContext:n}}else Ys=Ys.next=n;return e}var os=null;function ap(n){os===null?os=[n]:os.push(n)}function T_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,ap(e)):(t.next=r.next,r.next=t),e.interleaved=t,ur(n,i)}function ur(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Er=!1;function lp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function A_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function rr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Fr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,ct&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,ur(n,t)}return r=i.interleaved,r===null?(e.next=e,ap(i)):(e.next=r.next,r.next=e),i.interleaved=e,ur(n,t)}function fu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Yd(n,t)}}function t0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Hu(n,e,t,i){var r=n.updateQueue;Er=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,y=a;switch(f=e,p=t,y.tag){case 1:if(g=y.payload,typeof g=="function"){h=g.call(p,h,f);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=y.payload,f=typeof g=="function"?g.call(p,h,f):g,f==null)break e;h=Ut({},h,f);break e;case 2:Er=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ps|=o,n.lanes=o,n.memoizedState=h}}function n0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(he(191,r));r.call(i)}}}var ja={},Bi=qr(ja),Na=qr(ja),Ia=qr(ja);function as(n){if(n===ja)throw Error(he(174));return n}function up(n,e){switch(Et(Ia,e),Et(Na,n),Et(Bi,ja),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:of(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=of(e,n)}At(Bi),Et(Bi,e)}function co(){At(Bi),At(Na),At(Ia)}function b_(n){as(Ia.current);var e=as(Bi.current),t=of(e,n.type);e!==t&&(Et(Na,n),Et(Bi,t))}function cp(n){Na.current===n&&(At(Bi),At(Na))}var Lt=qr(0);function Gu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Zc=[];function hp(){for(var n=0;n<Zc.length;n++)Zc[n]._workInProgressVersionPrimary=null;Zc.length=0}var du=fr.ReactCurrentDispatcher,Jc=fr.ReactCurrentBatchConfig,ds=0,Dt=null,qt=null,Qt=null,Vu=!1,da=!1,Da=0,IM=0;function cn(){throw Error(he(321))}function fp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ai(n[t],e[t]))return!1;return!0}function dp(n,e,t,i,r,s){if(ds=s,Dt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,du.current=n===null||n.memoizedState===null?OM:kM,n=t(i,r),da){s=0;do{if(da=!1,Da=0,25<=s)throw Error(he(301));s+=1,Qt=qt=null,e.updateQueue=null,du.current=BM,n=t(i,r)}while(da)}if(du.current=Wu,e=qt!==null&&qt.next!==null,ds=0,Qt=qt=Dt=null,Vu=!1,e)throw Error(he(300));return n}function pp(){var n=Da!==0;return Da=0,n}function Ni(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qt===null?Dt.memoizedState=Qt=n:Qt=Qt.next=n,Qt}function ci(){if(qt===null){var n=Dt.alternate;n=n!==null?n.memoizedState:null}else n=qt.next;var e=Qt===null?Dt.memoizedState:Qt.next;if(e!==null)Qt=e,qt=n;else{if(n===null)throw Error(he(310));qt=n,n={memoizedState:qt.memoizedState,baseState:qt.baseState,baseQueue:qt.baseQueue,queue:qt.queue,next:null},Qt===null?Dt.memoizedState=Qt=n:Qt=Qt.next=n}return Qt}function Ua(n,e){return typeof e=="function"?e(n):e}function Qc(n){var e=ci(),t=e.queue;if(t===null)throw Error(he(311));t.lastRenderedReducer=n;var i=qt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((ds&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Dt.lanes|=c,ps|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ai(i,e.memoizedState)||(Nn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Dt.lanes|=s,ps|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function jc(n){var e=ci(),t=e.queue;if(t===null)throw Error(he(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ai(s,e.memoizedState)||(Nn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function R_(){}function C_(n,e){var t=Dt,i=ci(),r=e(),s=!Ai(i.memoizedState,r);if(s&&(i.memoizedState=r,Nn=!0),i=i.queue,mp(N_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||Qt!==null&&Qt.memoizedState.tag&1){if(t.flags|=2048,Fa(9,L_.bind(null,t,i,r,e),void 0,null),jt===null)throw Error(he(349));ds&30||P_(t,e,r)}return r}function P_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Dt.updateQueue,e===null?(e={lastEffect:null,stores:null},Dt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function L_(n,e,t,i){e.value=t,e.getSnapshot=i,I_(e)&&D_(n)}function N_(n,e,t){return t(function(){I_(e)&&D_(n)})}function I_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ai(n,t)}catch{return!0}}function D_(n){var e=ur(n,1);e!==null&&Ti(e,n,1,-1)}function i0(n){var e=Ni();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ua,lastRenderedState:n},e.queue=n,n=n.dispatch=FM.bind(null,Dt,n),[e.memoizedState,n]}function Fa(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Dt.updateQueue,e===null?(e={lastEffect:null,stores:null},Dt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function U_(){return ci().memoizedState}function pu(n,e,t,i){var r=Ni();Dt.flags|=n,r.memoizedState=Fa(1|e,t,void 0,i===void 0?null:i)}function vc(n,e,t,i){var r=ci();i=i===void 0?null:i;var s=void 0;if(qt!==null){var o=qt.memoizedState;if(s=o.destroy,i!==null&&fp(i,o.deps)){r.memoizedState=Fa(e,t,s,i);return}}Dt.flags|=n,r.memoizedState=Fa(1|e,t,s,i)}function r0(n,e){return pu(8390656,8,n,e)}function mp(n,e){return vc(2048,8,n,e)}function F_(n,e){return vc(4,2,n,e)}function O_(n,e){return vc(4,4,n,e)}function k_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function B_(n,e,t){return t=t!=null?t.concat([n]):null,vc(4,4,k_.bind(null,e,n),t)}function gp(){}function z_(n,e){var t=ci();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&fp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function H_(n,e){var t=ci();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&fp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function G_(n,e,t){return ds&21?(Ai(t,e)||(t=Yv(),Dt.lanes|=t,ps|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Nn=!0),n.memoizedState=t)}function DM(n,e){var t=_t;_t=t!==0&&4>t?t:4,n(!0);var i=Jc.transition;Jc.transition={};try{n(!1),e()}finally{_t=t,Jc.transition=i}}function V_(){return ci().memoizedState}function UM(n,e,t){var i=kr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},W_(n))X_(e,t);else if(t=T_(n,e,t,i),t!==null){var r=wn();Ti(t,n,i,r),q_(t,e,i)}}function FM(n,e,t){var i=kr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(W_(n))X_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ai(a,o)){var l=e.interleaved;l===null?(r.next=r,ap(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=T_(n,e,r,i),t!==null&&(r=wn(),Ti(t,n,i,r),q_(t,e,i))}}function W_(n){var e=n.alternate;return n===Dt||e!==null&&e===Dt}function X_(n,e){da=Vu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function q_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Yd(n,t)}}var Wu={readContext:ui,useCallback:cn,useContext:cn,useEffect:cn,useImperativeHandle:cn,useInsertionEffect:cn,useLayoutEffect:cn,useMemo:cn,useReducer:cn,useRef:cn,useState:cn,useDebugValue:cn,useDeferredValue:cn,useTransition:cn,useMutableSource:cn,useSyncExternalStore:cn,useId:cn,unstable_isNewReconciler:!1},OM={readContext:ui,useCallback:function(n,e){return Ni().memoizedState=[n,e===void 0?null:e],n},useContext:ui,useEffect:r0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,pu(4194308,4,k_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return pu(4194308,4,n,e)},useInsertionEffect:function(n,e){return pu(4,2,n,e)},useMemo:function(n,e){var t=Ni();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Ni();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=UM.bind(null,Dt,n),[i.memoizedState,n]},useRef:function(n){var e=Ni();return n={current:n},e.memoizedState=n},useState:i0,useDebugValue:gp,useDeferredValue:function(n){return Ni().memoizedState=n},useTransition:function(){var n=i0(!1),e=n[0];return n=DM.bind(null,n[1]),Ni().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Dt,r=Ni();if(Rt){if(t===void 0)throw Error(he(407));t=t()}else{if(t=e(),jt===null)throw Error(he(349));ds&30||P_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,r0(N_.bind(null,i,s,n),[n]),i.flags|=2048,Fa(9,L_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Ni(),e=jt.identifierPrefix;if(Rt){var t=tr,i=er;t=(i&~(1<<32-wi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Da++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=IM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},kM={readContext:ui,useCallback:z_,useContext:ui,useEffect:mp,useImperativeHandle:B_,useInsertionEffect:F_,useLayoutEffect:O_,useMemo:H_,useReducer:Qc,useRef:U_,useState:function(){return Qc(Ua)},useDebugValue:gp,useDeferredValue:function(n){var e=ci();return G_(e,qt.memoizedState,n)},useTransition:function(){var n=Qc(Ua)[0],e=ci().memoizedState;return[n,e]},useMutableSource:R_,useSyncExternalStore:C_,useId:V_,unstable_isNewReconciler:!1},BM={readContext:ui,useCallback:z_,useContext:ui,useEffect:mp,useImperativeHandle:B_,useInsertionEffect:F_,useLayoutEffect:O_,useMemo:H_,useReducer:jc,useRef:U_,useState:function(){return jc(Ua)},useDebugValue:gp,useDeferredValue:function(n){var e=ci();return qt===null?e.memoizedState=n:G_(e,qt.memoizedState,n)},useTransition:function(){var n=jc(Ua)[0],e=ci().memoizedState;return[n,e]},useMutableSource:R_,useSyncExternalStore:C_,useId:V_,unstable_isNewReconciler:!1};function _i(n,e){if(n&&n.defaultProps){e=Ut({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function bf(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ut({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var _c={isMounted:function(n){return(n=n._reactInternals)?xs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=wn(),r=kr(n),s=rr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Fr(n,s,r),e!==null&&(Ti(e,n,r,i),fu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=wn(),r=kr(n),s=rr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Fr(n,s,r),e!==null&&(Ti(e,n,r,i),fu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=wn(),i=kr(n),r=rr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Fr(n,r,i),e!==null&&(Ti(e,n,i,t),fu(e,n,i))}};function s0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ra(t,i)||!Ra(r,s):!0}function Y_(n,e,t){var i=!1,r=Hr,s=e.contextType;return typeof s=="object"&&s!==null?s=ui(s):(r=Un(e)?hs:vn.current,i=e.contextTypes,s=(i=i!=null)?ao(n,r):Hr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=_c,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function o0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&_c.enqueueReplaceState(e,e.state,null)}function Rf(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},lp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ui(s):(s=Un(e)?hs:vn.current,r.context=ao(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(bf(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&_c.enqueueReplaceState(r,r.state,null),Hu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function ho(n,e){try{var t="",i=e;do t+=dS(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function eh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Cf(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var zM=typeof WeakMap=="function"?WeakMap:Map;function $_(n,e,t){t=rr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){qu||(qu=!0,Bf=i),Cf(n,e)},t}function K_(n,e,t){t=rr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Cf(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Cf(n,e),typeof i!="function"&&(Or===null?Or=new Set([this]):Or.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function a0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new zM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=e1.bind(null,n,e,t),e.then(n,n))}function l0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function u0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=rr(-1,1),e.tag=2,Fr(t,e,1))),t.lanes|=1),n)}var HM=fr.ReactCurrentOwner,Nn=!1;function En(n,e,t,i){e.child=n===null?w_(e,null,t,i):uo(e,n.child,t,i)}function c0(n,e,t,i,r){t=t.render;var s=e.ref;return to(e,r),i=dp(n,e,t,i,s,r),t=pp(),n!==null&&!Nn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,cr(n,e,r)):(Rt&&t&&tp(e),e.flags|=1,En(n,e,i,r),e.child)}function h0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!wp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Z_(n,e,s,i,r)):(n=_u(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Ra,t(o,i)&&n.ref===e.ref)return cr(n,e,r)}return e.flags|=1,n=Br(s,i),n.ref=e.ref,n.return=e,e.child=n}function Z_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Ra(s,i)&&n.ref===e.ref)if(Nn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Nn=!0);else return e.lanes=n.lanes,cr(n,e,r)}return Pf(n,e,t,i,r)}function J_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Et(Ks,Hn),Hn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Et(Ks,Hn),Hn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Et(Ks,Hn),Hn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Et(Ks,Hn),Hn|=i;return En(n,e,r,t),e.child}function Q_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Pf(n,e,t,i,r){var s=Un(t)?hs:vn.current;return s=ao(e,s),to(e,r),t=dp(n,e,t,i,s,r),i=pp(),n!==null&&!Nn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,cr(n,e,r)):(Rt&&i&&tp(e),e.flags|=1,En(n,e,t,r),e.child)}function f0(n,e,t,i,r){if(Un(t)){var s=!0;Fu(e)}else s=!1;if(to(e,r),e.stateNode===null)mu(n,e),Y_(e,t,i),Rf(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=ui(u):(u=Un(t)?hs:vn.current,u=ao(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&o0(e,o,i,u),Er=!1;var f=e.memoizedState;o.state=f,Hu(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Dn.current||Er?(typeof c=="function"&&(bf(e,t,c,i),l=e.memoizedState),(a=Er||s0(e,t,a,i,f,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,A_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:_i(e.type,a),o.props=u,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=ui(l):(l=Un(t)?hs:vn.current,l=ao(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&o0(e,o,i,l),Er=!1,f=e.memoizedState,o.state=f,Hu(e,i,o,r);var g=e.memoizedState;a!==h||f!==g||Dn.current||Er?(typeof p=="function"&&(bf(e,t,p,i),g=e.memoizedState),(u=Er||s0(e,t,u,i,f,g,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Lf(n,e,t,i,s,r)}function Lf(n,e,t,i,r,s){Q_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Jm(e,t,!1),cr(n,e,s);i=e.stateNode,HM.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=uo(e,n.child,null,s),e.child=uo(e,null,a,s)):En(n,e,a,s),e.memoizedState=i.state,r&&Jm(e,t,!0),e.child}function j_(n){var e=n.stateNode;e.pendingContext?Zm(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Zm(n,e.context,!1),up(n,e.containerInfo)}function d0(n,e,t,i,r){return lo(),ip(r),e.flags|=256,En(n,e,t,i),e.child}var Nf={dehydrated:null,treeContext:null,retryLane:0};function If(n){return{baseLanes:n,cachePool:null,transitions:null}}function ex(n,e,t){var i=e.pendingProps,r=Lt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Et(Lt,r&1),n===null)return Tf(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Sc(o,i,0,null),n=us(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=If(t),e.memoizedState=Nf,n):vp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return GM(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Br(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Br(a,s):(s=us(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?If(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Nf,i}return s=n.child,n=s.sibling,i=Br(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function vp(n,e){return e=Sc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function ml(n,e,t,i){return i!==null&&ip(i),uo(e,n.child,null,t),n=vp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function GM(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=eh(Error(he(422))),ml(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Sc({mode:"visible",children:i.children},r,0,null),s=us(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&uo(e,n.child,null,o),e.child.memoizedState=If(o),e.memoizedState=Nf,s);if(!(e.mode&1))return ml(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(he(419)),i=eh(s,i,void 0),ml(n,e,o,i)}if(a=(o&n.childLanes)!==0,Nn||a){if(i=jt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,ur(n,r),Ti(i,n,r,-1))}return Ep(),i=eh(Error(he(421))),ml(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=t1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Xn=Ur(r.nextSibling),Kn=e,Rt=!0,yi=null,n!==null&&(si[oi++]=er,si[oi++]=tr,si[oi++]=fs,er=n.id,tr=n.overflow,fs=e),e=vp(e,i.children),e.flags|=4096,e)}function p0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Af(n.return,e,t)}function th(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function tx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(En(n,e,i.children,t),i=Lt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&p0(n,t,e);else if(n.tag===19)p0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Et(Lt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Gu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),th(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Gu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}th(e,!0,t,null,s);break;case"together":th(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function mu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function cr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ps|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(he(153));if(e.child!==null){for(n=e.child,t=Br(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Br(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function VM(n,e,t){switch(e.tag){case 3:j_(e),lo();break;case 5:b_(e);break;case 1:Un(e.type)&&Fu(e);break;case 4:up(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Et(Bu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Et(Lt,Lt.current&1),e.flags|=128,null):t&e.child.childLanes?ex(n,e,t):(Et(Lt,Lt.current&1),n=cr(n,e,t),n!==null?n.sibling:null);Et(Lt,Lt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return tx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Et(Lt,Lt.current),i)break;return null;case 22:case 23:return e.lanes=0,J_(n,e,t)}return cr(n,e,t)}var nx,Df,ix,rx;nx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Df=function(){};ix=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,as(Bi.current);var s=null;switch(t){case"input":r=tf(n,r),i=tf(n,i),s=[];break;case"select":r=Ut({},r,{value:void 0}),i=Ut({},i,{value:void 0}),s=[];break;case"textarea":r=sf(n,r),i=sf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Du)}af(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Sa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Sa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&wt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};rx=function(n,e,t,i){t!==i&&(e.flags|=4)};function Oo(n,e){if(!Rt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function hn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function WM(n,e,t){var i=e.pendingProps;switch(np(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return hn(e),null;case 1:return Un(e.type)&&Uu(),hn(e),null;case 3:return i=e.stateNode,co(),At(Dn),At(vn),hp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(dl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,yi!==null&&(Gf(yi),yi=null))),Df(n,e),hn(e),null;case 5:cp(e);var r=as(Ia.current);if(t=e.type,n!==null&&e.stateNode!=null)ix(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(he(166));return hn(e),null}if(n=as(Bi.current),dl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Fi]=e,i[La]=s,n=(e.mode&1)!==0,t){case"dialog":wt("cancel",i),wt("close",i);break;case"iframe":case"object":case"embed":wt("load",i);break;case"video":case"audio":for(r=0;r<ta.length;r++)wt(ta[r],i);break;case"source":wt("error",i);break;case"img":case"image":case"link":wt("error",i),wt("load",i);break;case"details":wt("toggle",i);break;case"input":Em(i,s),wt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},wt("invalid",i);break;case"textarea":Tm(i,s),wt("invalid",i)}af(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&fl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&fl(i.textContent,a,n),r=["children",""+a]):Sa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&wt("scroll",i)}switch(t){case"input":rl(i),wm(i,s,!0);break;case"textarea":rl(i),Am(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Du)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Nv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Fi]=e,n[La]=i,nx(n,e,!1,!1),e.stateNode=n;e:{switch(o=lf(t,i),t){case"dialog":wt("cancel",n),wt("close",n),r=i;break;case"iframe":case"object":case"embed":wt("load",n),r=i;break;case"video":case"audio":for(r=0;r<ta.length;r++)wt(ta[r],n);r=i;break;case"source":wt("error",n),r=i;break;case"img":case"image":case"link":wt("error",n),wt("load",n),r=i;break;case"details":wt("toggle",n),r=i;break;case"input":Em(n,i),r=tf(n,i),wt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ut({},i,{value:void 0}),wt("invalid",n);break;case"textarea":Tm(n,i),r=sf(n,i),wt("invalid",n);break;default:r=i}af(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Uv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Iv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Ma(n,l):typeof l=="number"&&Ma(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Sa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&wt("scroll",n):l!=null&&Hd(n,s,l,o))}switch(t){case"input":rl(n),wm(n,i,!1);break;case"textarea":rl(n),Am(n);break;case"option":i.value!=null&&n.setAttribute("value",""+zr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Js(n,!!i.multiple,s,!1):i.defaultValue!=null&&Js(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Du)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return hn(e),null;case 6:if(n&&e.stateNode!=null)rx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(he(166));if(t=as(Ia.current),as(Bi.current),dl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Fi]=e,(s=i.nodeValue!==t)&&(n=Kn,n!==null))switch(n.tag){case 3:fl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&fl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Fi]=e,e.stateNode=i}return hn(e),null;case 13:if(At(Lt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Rt&&Xn!==null&&e.mode&1&&!(e.flags&128))M_(),lo(),e.flags|=98560,s=!1;else if(s=dl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(he(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(he(317));s[Fi]=e}else lo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;hn(e),s=!1}else yi!==null&&(Gf(yi),yi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Lt.current&1?Yt===0&&(Yt=3):Ep())),e.updateQueue!==null&&(e.flags|=4),hn(e),null);case 4:return co(),Df(n,e),n===null&&Ca(e.stateNode.containerInfo),hn(e),null;case 10:return op(e.type._context),hn(e),null;case 17:return Un(e.type)&&Uu(),hn(e),null;case 19:if(At(Lt),s=e.memoizedState,s===null)return hn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Oo(s,!1);else{if(Yt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Gu(n),o!==null){for(e.flags|=128,Oo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Et(Lt,Lt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Bt()>fo&&(e.flags|=128,i=!0,Oo(s,!1),e.lanes=4194304)}else{if(!i)if(n=Gu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Oo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Rt)return hn(e),null}else 2*Bt()-s.renderingStartTime>fo&&t!==1073741824&&(e.flags|=128,i=!0,Oo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Bt(),e.sibling=null,t=Lt.current,Et(Lt,i?t&1|2:t&1),e):(hn(e),null);case 22:case 23:return Mp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Hn&1073741824&&(hn(e),e.subtreeFlags&6&&(e.flags|=8192)):hn(e),null;case 24:return null;case 25:return null}throw Error(he(156,e.tag))}function XM(n,e){switch(np(e),e.tag){case 1:return Un(e.type)&&Uu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return co(),At(Dn),At(vn),hp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return cp(e),null;case 13:if(At(Lt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(he(340));lo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return At(Lt),null;case 4:return co(),null;case 10:return op(e.type._context),null;case 22:case 23:return Mp(),null;case 24:return null;default:return null}}var gl=!1,mn=!1,qM=typeof WeakSet=="function"?WeakSet:Set,Ie=null;function $s(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Ft(n,e,i)}else t.current=null}function Uf(n,e,t){try{t()}catch(i){Ft(n,e,i)}}var m0=!1;function YM(n,e){if(_f=Lu,n=u_(),ep(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,f=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++u===r&&(a=o),f===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(xf={focusedElem:n,selectionRange:t},Lu=!1,Ie=e;Ie!==null;)if(e=Ie,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ie=n;else for(;Ie!==null;){e=Ie;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var y=g.memoizedProps,v=g.memoizedState,d=e.stateNode,m=d.getSnapshotBeforeUpdate(e.elementType===e.type?y:_i(e.type,y),v);d.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(he(163))}}catch(S){Ft(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,Ie=n;break}Ie=e.return}return g=m0,m0=!1,g}function pa(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Uf(e,t,s)}r=r.next}while(r!==i)}}function xc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Ff(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function sx(n){var e=n.alternate;e!==null&&(n.alternate=null,sx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Fi],delete e[La],delete e[Mf],delete e[CM],delete e[PM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function ox(n){return n.tag===5||n.tag===3||n.tag===4}function g0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||ox(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Of(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Du));else if(i!==4&&(n=n.child,n!==null))for(Of(n,e,t),n=n.sibling;n!==null;)Of(n,e,t),n=n.sibling}function kf(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(kf(n,e,t),n=n.sibling;n!==null;)kf(n,e,t),n=n.sibling}var nn=null,xi=!1;function mr(n,e,t){for(t=t.child;t!==null;)ax(n,e,t),t=t.sibling}function ax(n,e,t){if(ki&&typeof ki.onCommitFiberUnmount=="function")try{ki.onCommitFiberUnmount(hc,t)}catch{}switch(t.tag){case 5:mn||$s(t,e);case 6:var i=nn,r=xi;nn=null,mr(n,e,t),nn=i,xi=r,nn!==null&&(xi?(n=nn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):nn.removeChild(t.stateNode));break;case 18:nn!==null&&(xi?(n=nn,t=t.stateNode,n.nodeType===8?$c(n.parentNode,t):n.nodeType===1&&$c(n,t),Aa(n)):$c(nn,t.stateNode));break;case 4:i=nn,r=xi,nn=t.stateNode.containerInfo,xi=!0,mr(n,e,t),nn=i,xi=r;break;case 0:case 11:case 14:case 15:if(!mn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Uf(t,e,o),r=r.next}while(r!==i)}mr(n,e,t);break;case 1:if(!mn&&($s(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Ft(t,e,a)}mr(n,e,t);break;case 21:mr(n,e,t);break;case 22:t.mode&1?(mn=(i=mn)||t.memoizedState!==null,mr(n,e,t),mn=i):mr(n,e,t);break;default:mr(n,e,t)}}function v0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new qM),e.forEach(function(i){var r=n1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function pi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:nn=a.stateNode,xi=!1;break e;case 3:nn=a.stateNode.containerInfo,xi=!0;break e;case 4:nn=a.stateNode.containerInfo,xi=!0;break e}a=a.return}if(nn===null)throw Error(he(160));ax(s,o,r),nn=null,xi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Ft(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)lx(e,n),e=e.sibling}function lx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(pi(e,n),Ri(n),i&4){try{pa(3,n,n.return),xc(3,n)}catch(y){Ft(n,n.return,y)}try{pa(5,n,n.return)}catch(y){Ft(n,n.return,y)}}break;case 1:pi(e,n),Ri(n),i&512&&t!==null&&$s(t,t.return);break;case 5:if(pi(e,n),Ri(n),i&512&&t!==null&&$s(t,t.return),n.flags&32){var r=n.stateNode;try{Ma(r,"")}catch(y){Ft(n,n.return,y)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Pv(r,s),lf(a,o);var u=lf(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?Uv(r,h):c==="dangerouslySetInnerHTML"?Iv(r,h):c==="children"?Ma(r,h):Hd(r,c,h,u)}switch(a){case"input":nf(r,s);break;case"textarea":Lv(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Js(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?Js(r,!!s.multiple,s.defaultValue,!0):Js(r,!!s.multiple,s.multiple?[]:"",!1))}r[La]=s}catch(y){Ft(n,n.return,y)}}break;case 6:if(pi(e,n),Ri(n),i&4){if(n.stateNode===null)throw Error(he(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(y){Ft(n,n.return,y)}}break;case 3:if(pi(e,n),Ri(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Aa(e.containerInfo)}catch(y){Ft(n,n.return,y)}break;case 4:pi(e,n),Ri(n);break;case 13:pi(e,n),Ri(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(yp=Bt())),i&4&&v0(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(mn=(u=mn)||c,pi(e,n),mn=u):pi(e,n),Ri(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Ie=n,c=n.child;c!==null;){for(h=Ie=c;Ie!==null;){switch(f=Ie,p=f.child,f.tag){case 0:case 11:case 14:case 15:pa(4,f,f.return);break;case 1:$s(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(y){Ft(i,t,y)}}break;case 5:$s(f,f.return);break;case 22:if(f.memoizedState!==null){x0(h);continue}}p!==null?(p.return=f,Ie=p):x0(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Dv("display",o))}catch(y){Ft(n,n.return,y)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(y){Ft(n,n.return,y)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:pi(e,n),Ri(n),i&4&&v0(n);break;case 21:break;default:pi(e,n),Ri(n)}}function Ri(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(ox(t)){var i=t;break e}t=t.return}throw Error(he(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ma(r,""),i.flags&=-33);var s=g0(n);kf(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=g0(n);Of(n,a,o);break;default:throw Error(he(161))}}catch(l){Ft(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function $M(n,e,t){Ie=n,ux(n)}function ux(n,e,t){for(var i=(n.mode&1)!==0;Ie!==null;){var r=Ie,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||gl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||mn;a=gl;var u=mn;if(gl=o,(mn=l)&&!u)for(Ie=r;Ie!==null;)o=Ie,l=o.child,o.tag===22&&o.memoizedState!==null?y0(r):l!==null?(l.return=o,Ie=l):y0(r);for(;s!==null;)Ie=s,ux(s),s=s.sibling;Ie=r,gl=a,mn=u}_0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ie=s):_0(n)}}function _0(n){for(;Ie!==null;){var e=Ie;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:mn||xc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!mn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:_i(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&n0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}n0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&Aa(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(he(163))}mn||e.flags&512&&Ff(e)}catch(f){Ft(e,e.return,f)}}if(e===n){Ie=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ie=t;break}Ie=e.return}}function x0(n){for(;Ie!==null;){var e=Ie;if(e===n){Ie=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ie=t;break}Ie=e.return}}function y0(n){for(;Ie!==null;){var e=Ie;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{xc(4,e)}catch(l){Ft(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ft(e,r,l)}}var s=e.return;try{Ff(e)}catch(l){Ft(e,s,l)}break;case 5:var o=e.return;try{Ff(e)}catch(l){Ft(e,o,l)}}}catch(l){Ft(e,e.return,l)}if(e===n){Ie=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ie=a;break}Ie=e.return}}var KM=Math.ceil,Xu=fr.ReactCurrentDispatcher,_p=fr.ReactCurrentOwner,li=fr.ReactCurrentBatchConfig,ct=0,jt=null,Wt=null,sn=0,Hn=0,Ks=qr(0),Yt=0,Oa=null,ps=0,yc=0,xp=0,ma=null,Ln=null,yp=0,fo=1/0,Ji=null,qu=!1,Bf=null,Or=null,vl=!1,Cr=null,Yu=0,ga=0,zf=null,gu=-1,vu=0;function wn(){return ct&6?Bt():gu!==-1?gu:gu=Bt()}function kr(n){return n.mode&1?ct&2&&sn!==0?sn&-sn:NM.transition!==null?(vu===0&&(vu=Yv()),vu):(n=_t,n!==0||(n=window.event,n=n===void 0?16:e_(n.type)),n):1}function Ti(n,e,t,i){if(50<ga)throw ga=0,zf=null,Error(he(185));Za(n,t,i),(!(ct&2)||n!==jt)&&(n===jt&&(!(ct&2)&&(yc|=t),Yt===4&&Ar(n,sn)),Fn(n,i),t===1&&ct===0&&!(e.mode&1)&&(fo=Bt()+500,gc&&Yr()))}function Fn(n,e){var t=n.callbackNode;NS(n,e);var i=Pu(n,n===jt?sn:0);if(i===0)t!==null&&Cm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Cm(t),e===1)n.tag===0?LM(S0.bind(null,n)):x_(S0.bind(null,n)),bM(function(){!(ct&6)&&Yr()}),t=null;else{switch($v(i)){case 1:t=qd;break;case 4:t=Xv;break;case 16:t=Cu;break;case 536870912:t=qv;break;default:t=Cu}t=vx(t,cx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function cx(n,e){if(gu=-1,vu=0,ct&6)throw Error(he(327));var t=n.callbackNode;if(no()&&n.callbackNode!==t)return null;var i=Pu(n,n===jt?sn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=$u(n,i);else{e=i;var r=ct;ct|=2;var s=fx();(jt!==n||sn!==e)&&(Ji=null,fo=Bt()+500,ls(n,e));do try{QM();break}catch(a){hx(n,a)}while(!0);sp(),Xu.current=s,ct=r,Wt!==null?e=0:(jt=null,sn=0,e=Yt)}if(e!==0){if(e===2&&(r=df(n),r!==0&&(i=r,e=Hf(n,r))),e===1)throw t=Oa,ls(n,0),Ar(n,i),Fn(n,Bt()),t;if(e===6)Ar(n,i);else{if(r=n.current.alternate,!(i&30)&&!ZM(r)&&(e=$u(n,i),e===2&&(s=df(n),s!==0&&(i=s,e=Hf(n,s))),e===1))throw t=Oa,ls(n,0),Ar(n,i),Fn(n,Bt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(he(345));case 2:is(n,Ln,Ji);break;case 3:if(Ar(n,i),(i&130023424)===i&&(e=yp+500-Bt(),10<e)){if(Pu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){wn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Sf(is.bind(null,n,Ln,Ji),e);break}is(n,Ln,Ji);break;case 4:if(Ar(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-wi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Bt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*KM(i/1960))-i,10<i){n.timeoutHandle=Sf(is.bind(null,n,Ln,Ji),i);break}is(n,Ln,Ji);break;case 5:is(n,Ln,Ji);break;default:throw Error(he(329))}}}return Fn(n,Bt()),n.callbackNode===t?cx.bind(null,n):null}function Hf(n,e){var t=ma;return n.current.memoizedState.isDehydrated&&(ls(n,e).flags|=256),n=$u(n,e),n!==2&&(e=Ln,Ln=t,e!==null&&Gf(e)),n}function Gf(n){Ln===null?Ln=n:Ln.push.apply(Ln,n)}function ZM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ai(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ar(n,e){for(e&=~xp,e&=~yc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-wi(e),i=1<<t;n[t]=-1,e&=~i}}function S0(n){if(ct&6)throw Error(he(327));no();var e=Pu(n,0);if(!(e&1))return Fn(n,Bt()),null;var t=$u(n,e);if(n.tag!==0&&t===2){var i=df(n);i!==0&&(e=i,t=Hf(n,i))}if(t===1)throw t=Oa,ls(n,0),Ar(n,e),Fn(n,Bt()),t;if(t===6)throw Error(he(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,is(n,Ln,Ji),Fn(n,Bt()),null}function Sp(n,e){var t=ct;ct|=1;try{return n(e)}finally{ct=t,ct===0&&(fo=Bt()+500,gc&&Yr())}}function ms(n){Cr!==null&&Cr.tag===0&&!(ct&6)&&no();var e=ct;ct|=1;var t=li.transition,i=_t;try{if(li.transition=null,_t=1,n)return n()}finally{_t=i,li.transition=t,ct=e,!(ct&6)&&Yr()}}function Mp(){Hn=Ks.current,At(Ks)}function ls(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,AM(t)),Wt!==null)for(t=Wt.return;t!==null;){var i=t;switch(np(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Uu();break;case 3:co(),At(Dn),At(vn),hp();break;case 5:cp(i);break;case 4:co();break;case 13:At(Lt);break;case 19:At(Lt);break;case 10:op(i.type._context);break;case 22:case 23:Mp()}t=t.return}if(jt=n,Wt=n=Br(n.current,null),sn=Hn=e,Yt=0,Oa=null,xp=yc=ps=0,Ln=ma=null,os!==null){for(e=0;e<os.length;e++)if(t=os[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}os=null}return n}function hx(n,e){do{var t=Wt;try{if(sp(),du.current=Wu,Vu){for(var i=Dt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Vu=!1}if(ds=0,Qt=qt=Dt=null,da=!1,Da=0,_p.current=null,t===null||t.return===null){Yt=1,Oa=e,Wt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=sn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=l0(o);if(p!==null){p.flags&=-257,u0(p,o,a,s,e),p.mode&1&&a0(s,u,e),e=p,l=u;var g=e.updateQueue;if(g===null){var y=new Set;y.add(l),e.updateQueue=y}else g.add(l);break e}else{if(!(e&1)){a0(s,u,e),Ep();break e}l=Error(he(426))}}else if(Rt&&a.mode&1){var v=l0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),u0(v,o,a,s,e),ip(ho(l,a));break e}}s=l=ho(l,a),Yt!==4&&(Yt=2),ma===null?ma=[s]:ma.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=$_(s,l,e);t0(s,d);break e;case 1:a=l;var m=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Or===null||!Or.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=K_(s,a,e);t0(s,S);break e}}s=s.return}while(s!==null)}px(t)}catch(A){e=A,Wt===t&&t!==null&&(Wt=t=t.return);continue}break}while(!0)}function fx(){var n=Xu.current;return Xu.current=Wu,n===null?Wu:n}function Ep(){(Yt===0||Yt===3||Yt===2)&&(Yt=4),jt===null||!(ps&268435455)&&!(yc&268435455)||Ar(jt,sn)}function $u(n,e){var t=ct;ct|=2;var i=fx();(jt!==n||sn!==e)&&(Ji=null,ls(n,e));do try{JM();break}catch(r){hx(n,r)}while(!0);if(sp(),ct=t,Xu.current=i,Wt!==null)throw Error(he(261));return jt=null,sn=0,Yt}function JM(){for(;Wt!==null;)dx(Wt)}function QM(){for(;Wt!==null&&!ES();)dx(Wt)}function dx(n){var e=gx(n.alternate,n,Hn);n.memoizedProps=n.pendingProps,e===null?px(n):Wt=e,_p.current=null}function px(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=XM(t,e),t!==null){t.flags&=32767,Wt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Yt=6,Wt=null;return}}else if(t=WM(t,e,Hn),t!==null){Wt=t;return}if(e=e.sibling,e!==null){Wt=e;return}Wt=e=n}while(e!==null);Yt===0&&(Yt=5)}function is(n,e,t){var i=_t,r=li.transition;try{li.transition=null,_t=1,jM(n,e,t,i)}finally{li.transition=r,_t=i}return null}function jM(n,e,t,i){do no();while(Cr!==null);if(ct&6)throw Error(he(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(he(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(IS(n,s),n===jt&&(Wt=jt=null,sn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||vl||(vl=!0,vx(Cu,function(){return no(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=li.transition,li.transition=null;var o=_t;_t=1;var a=ct;ct|=4,_p.current=null,YM(n,t),lx(t,n),xM(xf),Lu=!!_f,xf=_f=null,n.current=t,$M(t),wS(),ct=a,_t=o,li.transition=s}else n.current=t;if(vl&&(vl=!1,Cr=n,Yu=r),s=n.pendingLanes,s===0&&(Or=null),bS(t.stateNode),Fn(n,Bt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(qu)throw qu=!1,n=Bf,Bf=null,n;return Yu&1&&n.tag!==0&&no(),s=n.pendingLanes,s&1?n===zf?ga++:(ga=0,zf=n):ga=0,Yr(),null}function no(){if(Cr!==null){var n=$v(Yu),e=li.transition,t=_t;try{if(li.transition=null,_t=16>n?16:n,Cr===null)var i=!1;else{if(n=Cr,Cr=null,Yu=0,ct&6)throw Error(he(331));var r=ct;for(ct|=4,Ie=n.current;Ie!==null;){var s=Ie,o=s.child;if(Ie.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Ie=u;Ie!==null;){var c=Ie;switch(c.tag){case 0:case 11:case 15:pa(8,c,s)}var h=c.child;if(h!==null)h.return=c,Ie=h;else for(;Ie!==null;){c=Ie;var f=c.sibling,p=c.return;if(sx(c),c===u){Ie=null;break}if(f!==null){f.return=p,Ie=f;break}Ie=p}}}var g=s.alternate;if(g!==null){var y=g.child;if(y!==null){g.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}Ie=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ie=o;else e:for(;Ie!==null;){if(s=Ie,s.flags&2048)switch(s.tag){case 0:case 11:case 15:pa(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Ie=d;break e}Ie=s.return}}var m=n.current;for(Ie=m;Ie!==null;){o=Ie;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Ie=x;else e:for(o=m;Ie!==null;){if(a=Ie,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:xc(9,a)}}catch(A){Ft(a,a.return,A)}if(a===o){Ie=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,Ie=S;break e}Ie=a.return}}if(ct=r,Yr(),ki&&typeof ki.onPostCommitFiberRoot=="function")try{ki.onPostCommitFiberRoot(hc,n)}catch{}i=!0}return i}finally{_t=t,li.transition=e}}return!1}function M0(n,e,t){e=ho(t,e),e=$_(n,e,1),n=Fr(n,e,1),e=wn(),n!==null&&(Za(n,1,e),Fn(n,e))}function Ft(n,e,t){if(n.tag===3)M0(n,n,t);else for(;e!==null;){if(e.tag===3){M0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Or===null||!Or.has(i))){n=ho(t,n),n=K_(e,n,1),e=Fr(e,n,1),n=wn(),e!==null&&(Za(e,1,n),Fn(e,n));break}}e=e.return}}function e1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=wn(),n.pingedLanes|=n.suspendedLanes&t,jt===n&&(sn&t)===t&&(Yt===4||Yt===3&&(sn&130023424)===sn&&500>Bt()-yp?ls(n,0):xp|=t),Fn(n,e)}function mx(n,e){e===0&&(n.mode&1?(e=al,al<<=1,!(al&130023424)&&(al=4194304)):e=1);var t=wn();n=ur(n,e),n!==null&&(Za(n,e,t),Fn(n,t))}function t1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),mx(n,t)}function n1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(he(314))}i!==null&&i.delete(e),mx(n,t)}var gx;gx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Dn.current)Nn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Nn=!1,VM(n,e,t);Nn=!!(n.flags&131072)}else Nn=!1,Rt&&e.flags&1048576&&y_(e,ku,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;mu(n,e),n=e.pendingProps;var r=ao(e,vn.current);to(e,t),r=dp(null,e,i,n,r,t);var s=pp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Un(i)?(s=!0,Fu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,lp(e),r.updater=_c,e.stateNode=r,r._reactInternals=e,Rf(e,i,n,t),e=Lf(null,e,i,!0,s,t)):(e.tag=0,Rt&&s&&tp(e),En(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(mu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=r1(i),n=_i(i,n),r){case 0:e=Pf(null,e,i,n,t);break e;case 1:e=f0(null,e,i,n,t);break e;case 11:e=c0(null,e,i,n,t);break e;case 14:e=h0(null,e,i,_i(i.type,n),t);break e}throw Error(he(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),Pf(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),f0(n,e,i,r,t);case 3:e:{if(j_(e),n===null)throw Error(he(387));i=e.pendingProps,s=e.memoizedState,r=s.element,A_(n,e),Hu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ho(Error(he(423)),e),e=d0(n,e,i,t,r);break e}else if(i!==r){r=ho(Error(he(424)),e),e=d0(n,e,i,t,r);break e}else for(Xn=Ur(e.stateNode.containerInfo.firstChild),Kn=e,Rt=!0,yi=null,t=w_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(lo(),i===r){e=cr(n,e,t);break e}En(n,e,i,t)}e=e.child}return e;case 5:return b_(e),n===null&&Tf(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,yf(i,r)?o=null:s!==null&&yf(i,s)&&(e.flags|=32),Q_(n,e),En(n,e,o,t),e.child;case 6:return n===null&&Tf(e),null;case 13:return ex(n,e,t);case 4:return up(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=uo(e,null,i,t):En(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),c0(n,e,i,r,t);case 7:return En(n,e,e.pendingProps,t),e.child;case 8:return En(n,e,e.pendingProps.children,t),e.child;case 12:return En(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Et(Bu,i._currentValue),i._currentValue=o,s!==null)if(Ai(s.value,o)){if(s.children===r.children&&!Dn.current){e=cr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=rr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Af(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(he(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Af(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}En(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,to(e,t),r=ui(r),i=i(r),e.flags|=1,En(n,e,i,t),e.child;case 14:return i=e.type,r=_i(i,e.pendingProps),r=_i(i.type,r),h0(n,e,i,r,t);case 15:return Z_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),mu(n,e),e.tag=1,Un(i)?(n=!0,Fu(e)):n=!1,to(e,t),Y_(e,i,r),Rf(e,i,r,t),Lf(null,e,i,!0,n,t);case 19:return tx(n,e,t);case 22:return J_(n,e,t)}throw Error(he(156,e.tag))};function vx(n,e){return Wv(n,e)}function i1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(n,e,t,i){return new i1(n,e,t,i)}function wp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function r1(n){if(typeof n=="function")return wp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Vd)return 11;if(n===Wd)return 14}return 2}function Br(n,e){var t=n.alternate;return t===null?(t=ai(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function _u(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")wp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Bs:return us(t.children,r,s,e);case Gd:o=8,r|=8;break;case Jh:return n=ai(12,t,e,r|2),n.elementType=Jh,n.lanes=s,n;case Qh:return n=ai(13,t,e,r),n.elementType=Qh,n.lanes=s,n;case jh:return n=ai(19,t,e,r),n.elementType=jh,n.lanes=s,n;case bv:return Sc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Tv:o=10;break e;case Av:o=9;break e;case Vd:o=11;break e;case Wd:o=14;break e;case Mr:o=16,i=null;break e}throw Error(he(130,n==null?n:typeof n,""))}return e=ai(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function us(n,e,t,i){return n=ai(7,n,i,e),n.lanes=t,n}function Sc(n,e,t,i){return n=ai(22,n,i,e),n.elementType=bv,n.lanes=t,n.stateNode={isHidden:!1},n}function nh(n,e,t){return n=ai(6,n,null,e),n.lanes=t,n}function ih(n,e,t){return e=ai(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function s1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Oc(0),this.expirationTimes=Oc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Oc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Tp(n,e,t,i,r,s,o,a,l){return n=new s1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ai(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},lp(s),n}function o1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ks,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function _x(n){if(!n)return Hr;n=n._reactInternals;e:{if(xs(n)!==n||n.tag!==1)throw Error(he(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Un(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(he(171))}if(n.tag===1){var t=n.type;if(Un(t))return __(n,t,e)}return e}function xx(n,e,t,i,r,s,o,a,l){return n=Tp(t,i,!0,n,r,s,o,a,l),n.context=_x(null),t=n.current,i=wn(),r=kr(t),s=rr(i,r),s.callback=e??null,Fr(t,s,r),n.current.lanes=r,Za(n,r,i),Fn(n,i),n}function Mc(n,e,t,i){var r=e.current,s=wn(),o=kr(r);return t=_x(t),e.context===null?e.context=t:e.pendingContext=t,e=rr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Fr(r,e,o),n!==null&&(Ti(n,r,o,s),fu(n,r,o)),o}function Ku(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function E0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Ap(n,e){E0(n,e),(n=n.alternate)&&E0(n,e)}function a1(){return null}var yx=typeof reportError=="function"?reportError:function(n){console.error(n)};function bp(n){this._internalRoot=n}Ec.prototype.render=bp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(he(409));Mc(n,e,null,null)};Ec.prototype.unmount=bp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ms(function(){Mc(null,n,null,null)}),e[lr]=null}};function Ec(n){this._internalRoot=n}Ec.prototype.unstable_scheduleHydration=function(n){if(n){var e=Jv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Tr.length&&e!==0&&e<Tr[t].priority;t++);Tr.splice(t,0,n),t===0&&jv(n)}};function Rp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function wc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function w0(){}function l1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Ku(o);s.call(u)}}var o=xx(e,i,n,0,null,!1,!1,"",w0);return n._reactRootContainer=o,n[lr]=o.current,Ca(n.nodeType===8?n.parentNode:n),ms(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Ku(l);a.call(u)}}var l=Tp(n,0,!1,null,null,!1,!1,"",w0);return n._reactRootContainer=l,n[lr]=l.current,Ca(n.nodeType===8?n.parentNode:n),ms(function(){Mc(e,l,t,i)}),l}function Tc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Ku(o);a.call(l)}}Mc(e,o,n,r)}else o=l1(t,e,n,r,i);return Ku(o)}Kv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ea(e.pendingLanes);t!==0&&(Yd(e,t|1),Fn(e,Bt()),!(ct&6)&&(fo=Bt()+500,Yr()))}break;case 13:ms(function(){var i=ur(n,1);if(i!==null){var r=wn();Ti(i,n,1,r)}}),Ap(n,1)}};$d=function(n){if(n.tag===13){var e=ur(n,134217728);if(e!==null){var t=wn();Ti(e,n,134217728,t)}Ap(n,134217728)}};Zv=function(n){if(n.tag===13){var e=kr(n),t=ur(n,e);if(t!==null){var i=wn();Ti(t,n,e,i)}Ap(n,e)}};Jv=function(){return _t};Qv=function(n,e){var t=_t;try{return _t=n,e()}finally{_t=t}};cf=function(n,e,t){switch(e){case"input":if(nf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=mc(i);if(!r)throw Error(he(90));Cv(i),nf(i,r)}}}break;case"textarea":Lv(n,t);break;case"select":e=t.value,e!=null&&Js(n,!!t.multiple,e,!1)}};kv=Sp;Bv=ms;var u1={usingClientEntryPoint:!1,Events:[Qa,Vs,mc,Fv,Ov,Sp]},ko={findFiberByHostInstance:ss,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},c1={bundleType:ko.bundleType,version:ko.version,rendererPackageName:ko.rendererPackageName,rendererConfig:ko.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:fr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Gv(n),n===null?null:n.stateNode},findFiberByHostInstance:ko.findFiberByHostInstance||a1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _l=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_l.isDisabled&&_l.supportsFiber)try{hc=_l.inject(c1),ki=_l}catch{}}jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=u1;jn.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Rp(e))throw Error(he(200));return o1(n,e,null,t)};jn.createRoot=function(n,e){if(!Rp(n))throw Error(he(299));var t=!1,i="",r=yx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Tp(n,1,!1,null,null,t,!1,i,r),n[lr]=e.current,Ca(n.nodeType===8?n.parentNode:n),new bp(e)};jn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(he(188)):(n=Object.keys(n).join(","),Error(he(268,n)));return n=Gv(e),n=n===null?null:n.stateNode,n};jn.flushSync=function(n){return ms(n)};jn.hydrate=function(n,e,t){if(!wc(e))throw Error(he(200));return Tc(null,n,e,!0,t)};jn.hydrateRoot=function(n,e,t){if(!Rp(n))throw Error(he(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=yx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=xx(e,null,n,1,t??null,r,!1,s,o),n[lr]=e.current,Ca(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Ec(e)};jn.render=function(n,e,t){if(!wc(e))throw Error(he(200));return Tc(null,n,e,!1,t)};jn.unmountComponentAtNode=function(n){if(!wc(n))throw Error(he(40));return n._reactRootContainer?(ms(function(){Tc(null,null,n,!1,function(){n._reactRootContainer=null,n[lr]=null})}),!0):!1};jn.unstable_batchedUpdates=Sp;jn.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!wc(t))throw Error(he(200));if(n==null||n._reactInternals===void 0)throw Error(he(38));return Tc(n,e,t,!1,i)};jn.version="18.3.1-next-f1338f8080-20240426";function Sx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Sx)}catch(n){console.error(n)}}Sx(),Sv.exports=jn;var h1=Sv.exports,Mx,T0=h1;Mx=T0.createRoot,T0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cp="187",f1=0,A0=1,d1=2,xu=1,Ex=2,na=3,Gr=0,Tn=1,Vn=2,cs=0,va=1,Zu=2,b0=3,R0=4,p1=5,Os=100,m1=101,g1=102,v1=103,_1=104,x1=200,y1=201,S1=202,M1=203,wx=204,Tx=205,E1=206,w1=207,T1=208,A1=209,b1=210,R1=211,C1=212,P1=213,L1=214,Vf=0,Wf=1,Ju=2,ka=3,Xf=4,qf=5,Yf=6,$f=7,Ac=0,N1=1,I1=2,sr=0,Pp=1,Lp=2,Np=3,bc=4,Ip=5,Dp=6,Up=7,Ax=300,po=301,Ba=302,rh=303,sh=304,za=1e3,nr=1001,Kf=1002,rn=1003,D1=1004,xl=1005,In=1006,oh=1007,Pr=1008,Wn=1009,bx=1010,Rx=1011,Ha=1012,Fp=1013,Hi=1014,Mi=1015,An=1016,Op=1017,kp=1018,mo=1020,Cx=35902,Px=35899,Lx=1021,Nx=1022,Oi=1023,Vr=1026,Lr=1027,Bp=1028,zp=1029,gs=1030,Hp=1031,Gp=1033,yu=33776,Su=33777,Mu=33778,Eu=33779,Zf=35840,Jf=35841,Qf=35842,jf=35843,ed=36196,td=37492,nd=37496,id=37488,rd=37489,Qu=37490,sd=37491,od=37808,ad=37809,ld=37810,ud=37811,cd=37812,hd=37813,fd=37814,dd=37815,pd=37816,md=37817,gd=37818,vd=37819,_d=37820,xd=37821,yd=36492,Sd=36494,Md=36495,Ed=36283,wd=36284,ju=36285,Td=36286,U1=3200,go=0,F1=1,ji="",Pn="srgb",ec="srgb-linear",tc="linear",mt="srgb",ah=7680,O1=519,k1=512,B1=513,z1=514,Ix=515,H1=516,G1=517,Dx=518,Ux=519,V1=35044,nc=35048,C0="300 es",Ei=2e3,Ga=2001;function W1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ic(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function X1(){const n=ic("canvas");return n.style.display="block",n}const P0={};function L0(...n){const e="THREE."+n.shift();console.log(e,...n)}function Fx(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $e(...n){n=Fx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ht(...n){n=Fx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function io(...n){const e=n.join(" ");e in P0||(P0[e]=!0,$e(...n))}function q1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Y1={[Vf]:Vf,[Ju]:Yf,[Xf]:Xf,[ka]:qf,[Wf]:Wf,[Yf]:Ju,[$f]:$f,[qf]:ka};class ys{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lh=Math.PI/180,rc=180/Math.PI;function To(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function $1(n,e){return(n%e+e)%e}function uh(n,e,t){return(1-t)*n+t*e}function K1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Z1(n,e){if(e.constructor===Float32Array)return n;const t=Vp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function J1(n,e){if(e.constructor===Float32Array)return n;const t=Vp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const om=class om{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};om.prototype.isVector2=!0;let ae=om;class Ao{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3];if(h!==y||l!==f||u!==p||c!==g){let v=l*f+u*p+c*g+h*y;v<0&&(f=-f,p=-p,g=-g,y=-y,v=-v);let d=1-a;if(v<.9995){const m=Math.acos(v),x=Math.sin(m);d=Math.sin(d*m)/x,a=Math.sin(a*m)/x,l=l*d+f*a,u=u*d+p*a,c=c*d+g*a,h=h*d+y*a}else{l=l*d+f*a,u=u*d+p*a,c=c*d+g*a,h=h*d+y*a;const m=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=m,u*=m,c*=m,h*=m}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+c*h+l*p-u*f,e[t+1]=l*g+c*f+u*h-a*p,e[t+2]=u*g+c*p+a*f-l*h,e[t+3]=c*g-a*h-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*c*h+u*p*g,this._y=u*p*h-f*c*g,this._z=u*c*g+f*p*h,this._w=u*c*h-f*p*g;break;case"YXZ":this._x=f*c*h+u*p*g,this._y=u*p*h-f*c*g,this._z=u*c*g-f*p*h,this._w=u*c*h+f*p*g;break;case"ZXY":this._x=f*c*h-u*p*g,this._y=u*p*h+f*c*g,this._z=u*c*g+f*p*h,this._w=u*c*h-f*p*g;break;case"ZYX":this._x=f*c*h-u*p*g,this._y=u*p*h+f*c*g,this._z=u*c*g-f*p*h,this._w=u*c*h+f*p*g;break;case"YZX":this._x=f*c*h+u*p*g,this._y=u*p*h+f*c*g,this._z=u*c*g-f*p*h,this._w=u*c*h-f*p*g;break;case"XZY":this._x=f*c*h-u*p*g,this._y=u*p*h-f*c*g,this._z=u*c*g+f*p*h,this._w=u*c*h+f*p*g;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const am=class am{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(N0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(N0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ch.copy(this).projectOnVector(e),this.sub(ch)}reflect(e){return this.sub(ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};am.prototype.isVector3=!0;let F=am;const ch=new F,N0=new Ao,lm=class lm{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],p=i[5],g=i[8],y=r[0],v=r[3],d=r[6],m=r[1],x=r[4],S=r[7],A=r[2],T=r[5],_=r[8];return s[0]=o*y+a*m+l*A,s[3]=o*v+a*x+l*T,s[6]=o*d+a*S+l*_,s[1]=u*y+c*m+h*A,s[4]=u*v+c*x+h*T,s[7]=u*d+c*S+h*_,s[2]=f*y+p*m+g*A,s[5]=f*v+p*x+g*T,s[8]=f*d+p*S+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,f=a*l-c*s,p=u*s-o*l,g=t*h+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=h*y,e[1]=(r*u-c*i)*y,e[2]=(a*i-r*o)*y,e[3]=f*y,e[4]=(c*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(i*l-u*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return io("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(e,t)),this}rotate(e){return io("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-e)),this}translate(e,t){return io("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lm.prototype.isMatrix3=!0;let Ke=lm;const hh=new Ke,I0=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),D0=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Q1(){const n={enabled:!0,workingColorSpace:ec,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===mt&&(r.r=or(r.r),r.g=or(r.g),r.b=or(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(r.r=ro(r.r),r.g=ro(r.g),r.b=ro(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ji?tc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ec]:{primaries:e,whitePoint:i,transfer:tc,toXYZ:I0,fromXYZ:D0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:I0,fromXYZ:D0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}const at=Q1();function or(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Es;class j1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Es===void 0&&(Es=ic("canvas")),Es.width=e.width,Es.height=e.height;const r=Es.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Es}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ic("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=or(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(or(t[i]/255)*255):t[i]=or(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eE=0;class Wp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eE++}),this.uuid=To(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(fh(r[o].image)):s.push(fh(r[o]))}else s=fh(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function fh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?j1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}let tE=0;const dh=new F;class gn extends ys{constructor(e=gn.DEFAULT_IMAGE,t=gn.DEFAULT_MAPPING,i=nr,r=nr,s=In,o=Pr,a=Oi,l=Wn,u=gn.DEFAULT_ANISOTROPY,c=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tE++}),this.uuid=To(),this.name="",this.source=new Wp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ax)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case za:e.x=e.x-Math.floor(e.x);break;case nr:e.x=e.x<0?0:1;break;case Kf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case za:e.y=e.y-Math.floor(e.y);break;case nr:e.y=e.y<0?0:1;break;case Kf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Ax;gn.DEFAULT_ANISOTROPY=1;const um=class um{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],f=l[1],p=l[5],g=l[9],y=l[2],v=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-v)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+v)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(u+1)/2,S=(p+1)/2,A=(d+1)/2,T=(c+f)/4,_=(h+y)/4,M=(g+v)/4;return x>S&&x>A?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=T/i,s=_/i):S>A?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=T/r,s=M/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=_/s,r=M/s),this.set(i,r,s,t),this}let m=Math.sqrt((v-g)*(v-g)+(h-y)*(h-y)+(f-c)*(f-c));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(h-y)/m,this.z=(f-c)/m,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};um.prototype.isVector4=!0;let Nt=um;class nE extends ys{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new gn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Wp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends nE{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ox extends gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class iE extends gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const uc=class uc{constructor(e,t,i,r,s,o,a,l,u,c,h,f,p,g,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,f,p,g,y,v)}set(e,t,i,r,s,o,a,l,u,c,h,f,p,g,y,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=c,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=y,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/ws.setFromMatrixColumn(e,0).length(),s=1/ws.setFromMatrixColumn(e,1).length(),o=1/ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*c,p=o*h,g=a*c,y=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+g*u,t[5]=f-y*u,t[9]=-a*l,t[2]=y-f*u,t[6]=g+p*u,t[10]=o*l}else if(e.order==="YXZ"){const f=l*c,p=l*h,g=u*c,y=u*h;t[0]=f+y*a,t[4]=g*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*c,p=l*h,g=u*c,y=u*h;t[0]=f-y*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*c,t[9]=y-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*c,p=o*h,g=a*c,y=a*h;t[0]=l*c,t[4]=g*u-p,t[8]=f*u+y,t[1]=l*h,t[5]=y*u+f,t[9]=p*u-g,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*u,g=a*l,y=a*u;t[0]=l*c,t[4]=y-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*h+g,t[10]=f-y*h}else if(e.order==="XZY"){const f=o*l,p=o*u,g=a*l,y=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=f*h+y,t[5]=o*c,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*c,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rE,e,sE)}lookAt(e,t,i){const r=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),gr.crossVectors(i,Bn),gr.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),gr.crossVectors(i,Bn)),gr.normalize(),yl.crossVectors(Bn,gr),r[0]=gr.x,r[4]=yl.x,r[8]=Bn.x,r[1]=gr.y,r[5]=yl.y,r[9]=Bn.y,r[2]=gr.z,r[6]=yl.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],p=i[13],g=i[2],y=i[6],v=i[10],d=i[14],m=i[3],x=i[7],S=i[11],A=i[15],T=r[0],_=r[4],M=r[8],P=r[12],R=r[1],L=r[5],k=r[9],G=r[13],I=r[2],V=r[6],J=r[10],z=r[14],H=r[3],O=r[7],Y=r[11],K=r[15];return s[0]=o*T+a*R+l*I+u*H,s[4]=o*_+a*L+l*V+u*O,s[8]=o*M+a*k+l*J+u*Y,s[12]=o*P+a*G+l*z+u*K,s[1]=c*T+h*R+f*I+p*H,s[5]=c*_+h*L+f*V+p*O,s[9]=c*M+h*k+f*J+p*Y,s[13]=c*P+h*G+f*z+p*K,s[2]=g*T+y*R+v*I+d*H,s[6]=g*_+y*L+v*V+d*O,s[10]=g*M+y*k+v*J+d*Y,s[14]=g*P+y*G+v*z+d*K,s[3]=m*T+x*R+S*I+A*H,s[7]=m*_+x*L+S*V+A*O,s[11]=m*M+x*k+S*J+A*Y,s[15]=m*P+x*G+S*z+A*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],f=e[10],p=e[14],g=e[3],y=e[7],v=e[11],d=e[15],m=l*p-u*f,x=a*p-u*h,S=a*f-l*h,A=o*p-u*c,T=o*f-l*c,_=o*h-a*c;return t*(y*m-v*x+d*S)-i*(g*m-v*A+d*T)+r*(g*x-y*A+d*_)-s*(g*S-y*T+v*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],f=e[10],p=e[11],g=e[12],y=e[13],v=e[14],d=e[15],m=t*a-i*o,x=t*l-r*o,S=t*u-s*o,A=i*l-r*a,T=i*u-s*a,_=r*u-s*l,M=c*y-h*g,P=c*v-f*g,R=c*d-p*g,L=h*v-f*y,k=h*d-p*y,G=f*d-p*v,I=m*G-x*k+S*L+A*R-T*P+_*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/I;return e[0]=(a*G-l*k+u*L)*V,e[1]=(r*k-i*G-s*L)*V,e[2]=(y*_-v*T+d*A)*V,e[3]=(f*T-h*_-p*A)*V,e[4]=(l*R-o*G-u*P)*V,e[5]=(t*G-r*R+s*P)*V,e[6]=(v*S-g*_-d*x)*V,e[7]=(c*_-f*S+p*x)*V,e[8]=(o*k-a*R+u*M)*V,e[9]=(i*R-t*k-s*M)*V,e[10]=(g*T-y*S+d*m)*V,e[11]=(h*S-c*T-p*m)*V,e[12]=(a*P-o*L-l*M)*V,e[13]=(t*L-i*P+r*M)*V,e[14]=(y*x-g*A-v*m)*V,e[15]=(c*A-h*x+f*m)*V,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,f=s*u,p=s*c,g=s*h,y=o*c,v=o*h,d=a*h,m=l*u,x=l*c,S=l*h,A=i.x,T=i.y,_=i.z;return r[0]=(1-(y+d))*A,r[1]=(p+S)*A,r[2]=(g-x)*A,r[3]=0,r[4]=(p-S)*T,r[5]=(1-(f+d))*T,r[6]=(v+m)*T,r[7]=0,r[8]=(g+x)*_,r[9]=(v-m)*_,r[10]=(1-(f+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ws.set(r[0],r[1],r[2]).length();const a=ws.set(r[4],r[5],r[6]).length(),l=ws.set(r[8],r[9],r[10]).length();s<0&&(o=-o),mi.copy(this);const u=1/o,c=1/a,h=1/l;return mi.elements[0]*=u,mi.elements[1]*=u,mi.elements[2]*=u,mi.elements[4]*=c,mi.elements[5]*=c,mi.elements[6]*=c,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,t.setFromRotationMatrix(mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Ei,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let g,y;if(l)g=s/(o-s),y=o*s/(o-s);else if(a===Ei)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Ga)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ei,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,y;if(l)g=1/(o-s),y=o/(o-s);else if(a===Ei)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===Ga)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};uc.prototype.isMatrix4=!0;let xt=uc;const ws=new F,mi=new xt,rE=new F(0,0,0),sE=new F(1,1,1),gr=new F,yl=new F,Bn=new F,U0=new xt,F0=new Ao;class Gi{constructor(e=0,t=0,i=0,r=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return U0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(U0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return F0.setFromEuler(this),this.setFromQuaternion(F0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class kx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let oE=0;const O0=new F,Ts=new Ao,qi=new xt,Sl=new F,Bo=new F,aE=new F,lE=new Ao,k0=new F(1,0,0),B0=new F(0,1,0),z0=new F(0,0,1),H0={type:"added"},uE={type:"removed"},As={type:"childadded",child:null},ph={type:"childremoved",child:null};class Ot extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oE++}),this.uuid=To(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new F,t=new Gi,i=new Ao,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ke}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(k0,e)}rotateY(e){return this.rotateOnAxis(B0,e)}rotateZ(e){return this.rotateOnAxis(z0,e)}translateOnAxis(e,t){return O0.copy(e).applyQuaternion(this.quaternion),this.position.add(O0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(k0,e)}translateY(e){return this.translateOnAxis(B0,e)}translateZ(e){return this.translateOnAxis(z0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Sl.copy(e):Sl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Bo,Sl,this.up):qi.lookAt(Sl,Bo,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),Ts.setFromRotationMatrix(qi),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(H0),As.child=e,this.dispatchEvent(As),As.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uE),ph.child=e,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(H0),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,aE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,lE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ot.DEFAULT_UP=new F(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class kt extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cE={type:"move"};class mh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const y of e.hand.values()){const v=t.getJointPose(y,i),d=this._getHandJoint(u,y);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),p=.02,g=.005;u.inputState.pinching&&f>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},Ml={h:0,s:0,l:0};function gh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class De{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=at.workingColorSpace){if(e=$1(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=gh(o,s,e+1/3),this.g=gh(o,s,e),this.b=gh(o,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=Pn){function i(s){s!==void 0&&parseFloat(s)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){const i=Bx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return at.workingToColorSpace(dn.copy(this),e),Math.round(nt(dn.r*255,0,255))*65536+Math.round(nt(dn.g*255,0,255))*256+Math.round(nt(dn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(dn.copy(this),t);const i=dn.r,r=dn.g,s=dn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Pn){at.workingToColorSpace(dn.copy(this),e);const t=dn.r,i=dn.g,r=dn.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(Ml);const i=uh(vr.h,Ml.h,t),r=uh(vr.s,Ml.s,t),s=uh(vr.l,Ml.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new De;De.NAMES=Bx;class Xp{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=i}clone(){return new Xp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class qp extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const gi=new F,Yi=new F,vh=new F,$i=new F,bs=new F,Rs=new F,G0=new F,_h=new F,xh=new F,yh=new F,Sh=new Nt,Mh=new Nt,Eh=new Nt;class Si{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),gi.subVectors(e,t),r.cross(gi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){gi.subVectors(r,t),Yi.subVectors(i,t),vh.subVectors(e,t);const o=gi.dot(gi),a=gi.dot(Yi),l=gi.dot(vh),u=Yi.dot(Yi),c=Yi.dot(vh),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(u*l-a*c)*f,g=(o*c-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Sh.setScalar(0),Mh.setScalar(0),Eh.setScalar(0),Sh.fromBufferAttribute(e,t),Mh.fromBufferAttribute(e,i),Eh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Sh,s.x),o.addScaledVector(Mh,s.y),o.addScaledVector(Eh,s.z),o}static isFrontFacing(e,t,i,r){return gi.subVectors(i,t),Yi.subVectors(e,t),gi.cross(Yi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),gi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Si.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;bs.subVectors(r,i),Rs.subVectors(s,i),_h.subVectors(e,i);const l=bs.dot(_h),u=Rs.dot(_h);if(l<=0&&u<=0)return t.copy(i);xh.subVectors(e,r);const c=bs.dot(xh),h=Rs.dot(xh);if(c>=0&&h<=c)return t.copy(r);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(bs,o);yh.subVectors(e,s);const p=bs.dot(yh),g=Rs.dot(yh);if(g>=0&&p<=g)return t.copy(s);const y=p*u-l*g;if(y<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(Rs,a);const v=c*g-p*h;if(v<=0&&h-c>=0&&p-g>=0)return G0.subVectors(s,r),a=(h-c)/(h-c+(p-g)),t.copy(r).addScaledVector(G0,a);const d=1/(v+y+f);return o=y*d,a=f*d,t.copy(i).addScaledVector(bs,o).addScaledVector(Rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class $r{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(s,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),El.copy(i.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zo),wl.subVectors(this.max,zo),Cs.subVectors(e.a,zo),Ps.subVectors(e.b,zo),Ls.subVectors(e.c,zo),_r.subVectors(Ps,Cs),xr.subVectors(Ls,Ps),Jr.subVectors(Cs,Ls);let t=[0,-_r.z,_r.y,0,-xr.z,xr.y,0,-Jr.z,Jr.y,_r.z,0,-_r.x,xr.z,0,-xr.x,Jr.z,0,-Jr.x,-_r.y,_r.x,0,-xr.y,xr.x,0,-Jr.y,Jr.x,0];return!wh(t,Cs,Ps,Ls,wl)||(t=[1,0,0,0,1,0,0,0,1],!wh(t,Cs,Ps,Ls,wl))?!1:(Tl.crossVectors(_r,xr),t=[Tl.x,Tl.y,Tl.z],wh(t,Cs,Ps,Ls,wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ki=[new F,new F,new F,new F,new F,new F,new F,new F],vi=new F,El=new $r,Cs=new F,Ps=new F,Ls=new F,_r=new F,xr=new F,Jr=new F,zo=new F,wl=new F,Tl=new F,Qr=new F;function wh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Qr.fromArray(n,s);const a=r.x*Math.abs(Qr.x)+r.y*Math.abs(Qr.y)+r.z*Math.abs(Qr.z),l=e.dot(Qr),u=t.dot(Qr),c=i.dot(Qr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Vt=new F,Al=new ae;let hE=0;class Zn extends ys{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=V1,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=e!==void 0?Vp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Al.fromBufferAttribute(this,t),Al.applyMatrix3(e),this.setXY(t,Al.x,Al.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Z1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):J1(e,this.array)}}class zx extends Zn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Hx extends Zn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class lt extends Zn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const fE=new $r,Ho=new F,Th=new F;class bo{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):fE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);const t=Ho.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ho,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(Th)),this.expandByPoint(Ho.copy(e.center).sub(Th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let dE=0;const ni=new xt,Ah=new Ot,Ns=new F,zn=new $r,Go=new $r,Jt=new F;class Xt extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dE++}),this.uuid=To(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W1(e)?Hx:zx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return Ah.lookAt(e),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $r);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(zn.min,Go.min),zn.expandByPoint(Jt),Jt.addVectors(zn.max,Go.max),zn.expandByPoint(Jt)):(zn.expandByPoint(Go.min),zn.expandByPoint(Go.max))}zn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Jt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Jt.fromBufferAttribute(a,u),l&&(Ns.fromBufferAttribute(e,u),Jt.add(Ns)),r=Math.max(r,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new F,l[P]=new F;const c=new F,h=new F,f=new F,p=new ae,g=new ae,y=new ae,v=new F,d=new F;function m(P,R,L){u[P]=u[R]=u[L]=1,c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,L),p.fromBufferAttribute(s,P),g.fromBufferAttribute(s,R),y.fromBufferAttribute(s,L),h.sub(c),f.sub(c),g.sub(p),y.sub(p);const k=1/(g.x*y.y-y.x*g.y);isFinite(k)&&(v.copy(h).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(k),d.copy(f).multiplyScalar(g.x).addScaledVector(h,-y.x).multiplyScalar(k),a[P].add(v),a[R].add(v),a[L].add(v),l[P].add(d),l[R].add(d),l[L].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,R=x.length;P<R;++P){const L=x[P],k=L.start,G=L.count;for(let I=k,V=k+G;I<V;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const S=new F,A=new F,T=new F,_=new F;function M(P){T.fromBufferAttribute(r,P),_.copy(T);const R=a[P];S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),A.crossVectors(_,R);const k=A.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,k)}for(let P=0,R=i.count;P<R;++P)u[P]&&M(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new F,s=new F,o=new F,a=new F,l=new F,u=new F,c=new F,h=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),y=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,v),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c);let p=0,g=0;for(let y=0,v=l.length;y<v;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*c;for(let d=0;d<c;d++)f[g++]=u[p++]}return new Zn(f,c,h)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const f=u[c],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let f=0,p=h.length;f<p;f++)c.push(h[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bh=new F,pE=new F,mE=new Ke;class wr{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=bh.subVectors(i,t).cross(pE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(bh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||mE.getNormalMatrix(e),r=this.coplanarPoint(bh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let gE=0;class dr extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gE++}),this.uuid=To(),this.name="",this.type="Material",this.blending=va,this.side=Gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wx,this.blendDst=Tx,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=O1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ah,this.stencilZFail=ah,this.stencilZPass=ah,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Zi=new F,Rh=new F,bl=new F,Rl=new F;class Gx{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Rh.copy(e).add(t).multiplyScalar(.5),bl.copy(t).sub(e).normalize(),Rl.copy(this.origin).sub(Rh);const s=e.distanceTo(t)*.5,o=-this.direction.dot(bl),a=Rl.dot(this.direction),l=-Rl.dot(bl),u=Rl.lengthSq(),c=Math.abs(1-o*o);let h,f,p,g;if(c>0)if(h=o*l-a,f=o*a-l,g=s*c,h>=0)if(f>=-g)if(f<=g){const y=1/c;h*=y,f*=y,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Rh).addScaledVector(bl,f),p}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);const i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,g=t.x-o.x,y=t.y-o.y,v=t.z-o.z,d=i.x-o.x,m=i.y-o.y,x=i.z-o.z,S=Math.abs(l),A=Math.abs(u),T=Math.abs(c);let _,M,P,R,L,k,G,I,V,J,z,H;if(S>=A&&S>=T?(P=l,k=h,V=g,H=d,l>=0?(_=u,M=c,R=f,L=p,G=y,I=v,J=m,z=x):(_=c,M=u,R=p,L=f,G=v,I=y,J=x,z=m)):A>=T?(P=u,k=f,V=y,H=m,u>=0?(_=c,M=l,R=p,L=h,G=v,I=g,J=x,z=d):(_=l,M=c,R=h,L=p,G=g,I=v,J=d,z=x)):(P=c,k=p,V=v,H=x,c>=0?(_=l,M=u,R=h,L=f,G=g,I=y,J=d,z=m):(_=u,M=l,R=f,L=h,G=y,I=g,J=m,z=d)),P===0)return null;const O=_/P,Y=M/P,K=1/P,ue=R-O*k,ze=L-Y*k,j=G-O*V,me=I-Y*V,Re=J-O*H,we=z-Y*H,Se=Re*me-we*j,He=ue*we-ze*Re,dt=j*ze-me*ue;if(r){if(Se<0||He<0||dt<0)return null}else if((Se<0||He<0||dt<0)&&(Se>0||He>0||dt>0))return null;const Ve=Se+He+dt;if(Ve===0)return null;const Je=K*(Se*k+He*V+dt*H);return(Ve>0?Je<0:Je>0)?null:this.at(Je/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zi extends dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const V0=new xt,jr=new Gx,Cl=new bo,W0=new F,Pl=new F,Ll=new F,Nl=new F,Ch=new F,Il=new F,X0=new F,Dl=new F;class Tt extends Ot{constructor(e=new Xt,t=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Il.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(Ch.fromBufferAttribute(h,e),o?Il.addScaledVector(Ch,c):Il.addScaledVector(Ch.sub(t),c))}t.add(Il)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(s),jr.copy(e.ray).recast(e.near),!(Cl.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Cl,W0)===null||jr.origin.distanceToSquared(W0)>(e.far-e.near)**2))&&(V0.copy(s).invert(),jr.copy(e.ray).applyMatrix4(V0),!(i.boundingBox!==null&&jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){const v=f[g],d=o[v.materialIndex],m=Math.max(v.start,p.start),x=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let S=m,A=x;S<A;S+=3){const T=a.getX(S),_=a.getX(S+1),M=a.getX(S+2);r=Ul(this,d,e,i,u,c,h,T,_,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let v=g,d=y;v<d;v+=3){const m=a.getX(v),x=a.getX(v+1),S=a.getX(v+2);r=Ul(this,o,e,i,u,c,h,m,x,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){const v=f[g],d=o[v.materialIndex],m=Math.max(v.start,p.start),x=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let S=m,A=x;S<A;S+=3){const T=S,_=S+1,M=S+2;r=Ul(this,d,e,i,u,c,h,T,_,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let v=g,d=y;v<d;v+=3){const m=v,x=v+1,S=v+2;r=Ul(this,o,e,i,u,c,h,m,x,S),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function vE(n,e,t,i,r,s,o,a){let l;if(e.side===Tn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Gr,a),l===null)return null;Dl.copy(a),Dl.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Dl);return u<t.near||u>t.far?null:{distance:u,point:Dl.clone(),object:n}}function Ul(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Pl),n.getVertexPosition(l,Ll),n.getVertexPosition(u,Nl);const c=vE(n,e,t,i,Pl,Ll,Nl,X0);if(c){const h=new F;Si.getBarycoord(X0,Pl,Ll,Nl,h),r&&(c.uv=Si.getInterpolatedAttribute(r,a,l,u,h,new ae)),s&&(c.uv1=Si.getInterpolatedAttribute(s,a,l,u,h,new ae)),o&&(c.normal=Si.getInterpolatedAttribute(o,a,l,u,h,new F),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new F,materialIndex:0};Si.getNormal(Pl,Ll,Nl,f.normal),c.face=f,c.barycoord=h}return c}class Vx extends gn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=rn,c=rn,h,f){super(null,o,a,l,u,c,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class q0 extends Zn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Is=new xt,Y0=new xt,Fl=[],$0=new $r,_E=new xt,Vo=new Tt,Wo=new bo;class Ad extends Tt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new q0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,_E)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $r),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Is),$0.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union($0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Is),Wo.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(i),e.ray.intersectsSphere(Wo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Is),Y0.multiplyMatrices(i,Is),Vo.matrixWorld=Y0,Vo.raycast(e,Fl);for(let o=0,a=Fl.length;o<a;o++){const l=Fl[o];l.instanceId=s,l.object=this,t.push(l)}Fl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new q0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vx(new Float32Array(r*this.count),r,this.count,Bp,Mi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const es=new bo,xE=new ae(.5,.5),Ol=new F;class Va{constructor(e=new wr,t=new wr,i=new wr,r=new wr,s=new wr,o=new wr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],f=s[6],p=s[7],g=s[8],y=s[9],v=s[10],d=s[11],m=s[12],x=s[13],S=s[14],A=s[15];if(r[0].setComponents(u-o,p-c,d-g,A-m).normalize(),r[1].setComponents(u+o,p+c,d+g,A+m).normalize(),r[2].setComponents(u+a,p+h,d+y,A+x).normalize(),r[3].setComponents(u-a,p-h,d-y,A-x).normalize(),i)r[4].setComponents(l,f,v,S).normalize(),r[5].setComponents(u-l,p-f,d-v,A-S).normalize();else if(r[4].setComponents(u-l,p-f,d-v,A-S).normalize(),t===Ei)r[5].setComponents(u+l,p+f,d+v,A+S).normalize();else if(t===Ga)r[5].setComponents(l,f,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const t=xE.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ol.x=r.normal.x>0?e.max.x:e.min.x,Ol.y=r.normal.y>0?e.max.y:e.min.y,Ol.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ol)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const K0=new xt;class Yp{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];K0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Va),i[r].setFromProjectionMatrix(K0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Va),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Yp().copy(this)}}class Wx extends dr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Z0=new xt,bd=new Gx,kl=new bo,Bl=new F;class yE extends Ot{constructor(e=new Xt,t=new Wx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(r),kl.radius+=s,e.ray.intersectsSphere(kl)===!1)return;Z0.copy(r).invert(),bd.copy(e.ray).applyMatrix4(Z0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,y=p;g<y;g++){const v=u.getX(g);Bl.fromBufferAttribute(h,v),J0(Bl,v,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,y=p;g<y;g++)Bl.fromBufferAttribute(h,g),J0(Bl,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function J0(n,e,t,i,r,s,o){const a=bd.distanceSqToPoint(n);if(a<t){const l=new F;bd.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Xx extends gn{constructor(e=[],t=po,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qx extends gn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vo extends gn{constructor(e,t,i=Hi,r,s,o,a=rn,l=rn,u,c=Vr,h=1){if(c!==Vr&&c!==Lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Yx extends vo{constructor(e,t=Hi,i=po,r,s,o=rn,a=rn,l,u=Vr){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class $x extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ss extends Xt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2));function g(y,v,d,m,x,S,A,T,_,M,P){const R=S/_,L=A/M,k=S/2,G=A/2,I=T/2,V=_+1,J=M+1;let z=0,H=0;const O=new F;for(let Y=0;Y<J;Y++){const K=Y*L-G;for(let ue=0;ue<V;ue++){const ze=ue*R-k;O[y]=ze*m,O[v]=K*x,O[d]=I,u.push(O.x,O.y,O.z),O[y]=0,O[v]=0,O[d]=T>0?1:-1,c.push(O.x,O.y,O.z),h.push(ue/_),h.push(1-Y/M),z+=1}}for(let Y=0;Y<M;Y++)for(let K=0;K<_;K++){const ue=f+K+V*Y,ze=f+K+V*(Y+1),j=f+(K+1)+V*(Y+1),me=f+(K+1)+V*Y;l.push(ue,ze,me),l.push(ze,j,me),H+=6}a.addGroup(p,H,P),p+=H,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class $p extends Xt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,h=Math.PI/2*e,f=t,p=2*h+f,g=i*2+s,y=r+1,v=new F,d=new F;for(let m=0;m<=g;m++){let x=0,S=0,A=0,T=0;if(m<=i){const P=m/i,R=P*Math.PI/2;S=-c-e*Math.cos(R),A=e*Math.sin(R),T=-e*Math.cos(R),x=P*h}else if(m<=i+s){const P=(m-i)/s;S=-c+P*t,A=e,T=0,x=h+P*f}else{const P=(m-i-s)/i,R=P*Math.PI/2;S=c+e*Math.sin(R),A=e*Math.cos(R),T=e*Math.sin(R),x=h+f+P*h}const _=Math.max(0,Math.min(1,x/p));let M=0;m===0?M=.5/r:m===g&&(M=-.5/r);for(let P=0;P<=r;P++){const R=P/r,L=R*Math.PI*2,k=Math.sin(L),G=Math.cos(L);d.x=-A*G,d.y=S,d.z=A*k,a.push(d.x,d.y,d.z),v.set(-A*G,T,A*k),v.normalize(),l.push(v.x,v.y,v.z),u.push(R+M,_)}if(m>0){const P=(m-1)*y;for(let R=0;R<r;R++){const L=P+R,k=P+R+1,G=m*y+R,I=m*y+R+1;o.push(L,k,G),o.push(k,I,G)}}}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $p(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Rc extends Xt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new F,c=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zs extends Xt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],f=[],p=[];let g=0;const y=[],v=i/2;let d=0;m(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(p,2));function m(){const S=new F,A=new F;let T=0;const _=(t-e)/i;for(let M=0;M<=s;M++){const P=[],R=M/s,L=R*(t-e)+e;for(let k=0;k<=r;k++){const G=k/r,I=G*l+a,V=Math.sin(I),J=Math.cos(I);A.x=L*V,A.y=-R*i+v,A.z=L*J,h.push(A.x,A.y,A.z),S.set(V,_,J).normalize(),f.push(S.x,S.y,S.z),p.push(G,1-R),P.push(g++)}y.push(P)}for(let M=0;M<r;M++)for(let P=0;P<s;P++){const R=y[P][M],L=y[P+1][M],k=y[P+1][M+1],G=y[P][M+1];(e>0||P!==0)&&(c.push(R,L,G),T+=3),(t>0||P!==s-1)&&(c.push(L,k,G),T+=3)}u.addGroup(d,T,0),d+=T}function x(S){const A=g,T=new ae,_=new F;let M=0;const P=S===!0?e:t,R=S===!0?1:-1;for(let k=1;k<=r;k++)h.push(0,v*R,0),f.push(0,R,0),p.push(.5,.5),g++;const L=g;for(let k=0;k<=r;k++){const I=k/r*l+a,V=Math.cos(I),J=Math.sin(I);_.x=P*J,_.y=v*R,_.z=P*V,h.push(_.x,_.y,_.z),f.push(0,R,0),T.x=V*.5+.5,T.y=J*.5*R+.5,p.push(T.x,T.y),g++}for(let k=0;k<r;k++){const G=A+k,I=L+k;S===!0?c.push(I,I+1,G):c.push(I+1,I,G),M+=3}u.addGroup(d,M,S===!0?1:2),d+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],f=i[r+1]-c,p=(o-c)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ae:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new F,r=[],s=[],o=[],a=new F,l=new xt;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new F)}s[0]=new F,o[0]=new F;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(nt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(nt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Kp extends Vi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=u-this.aY;l=f*c-p*h+this.aX,u=f*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class SE extends Kp{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Zp(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let f=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;f*=c,p*=c,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Q0=new F,j0=new F,Ph=new Zp,Lh=new Zp,Nh=new Zp;class ME extends Vi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(j0.subVectors(r[0],r[1]).add(r[0]),u=j0);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Q0.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Q0),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(c),p);y<1e-4&&(y=1),g<1e-4&&(g=y),v<1e-4&&(v=y),Ph.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,g,y,v),Lh.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,g,y,v),Nh.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,g,y,v)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),Lh.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),Nh.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return i.set(Ph.calc(l),Lh.calc(l),Nh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function eg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function EE(n,e){const t=1-n;return t*t*e}function wE(n,e){return 2*(1-n)*n*e}function TE(n,e){return n*n*e}function _a(n,e,t,i){return EE(n,e)+wE(n,t)+TE(n,i)}function AE(n,e){const t=1-n;return t*t*t*e}function bE(n,e){const t=1-n;return 3*t*t*n*e}function RE(n,e){return 3*(1-n)*n*n*e}function CE(n,e){return n*n*n*e}function xa(n,e,t,i,r){return AE(n,e)+bE(n,t)+RE(n,i)+CE(n,r)}class Kx extends Vi{constructor(e=new ae,t=new ae,i=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ae){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(xa(e,r.x,s.x,o.x,a.x),xa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class PE extends Vi{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(xa(e,r.x,s.x,o.x,a.x),xa(e,r.y,s.y,o.y,a.y),xa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zx extends Vi{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class LE extends Vi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jx extends Vi{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(_a(e,r.x,s.x,o.x),_a(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class NE extends Vi{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(_a(e,r.x,s.x,o.x),_a(e,r.y,s.y,o.y),_a(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qx extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(eg(a,l.x,u.x,c.x,h.x),eg(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ae().fromArray(r))}return this}}var Rd=Object.freeze({__proto__:null,ArcCurve:SE,CatmullRomCurve3:ME,CubicBezierCurve:Kx,CubicBezierCurve3:PE,EllipseCurve:Kp,LineCurve:Zx,LineCurve3:LE,QuadraticBezierCurve:Jx,QuadraticBezierCurve3:NE,SplineCurve:Qx});class IE extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rd[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Rd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class tg extends IE{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Zx(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Jx(this.currentPoint.clone(),new ae(e,t),new ae(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Kx(this.currentPoint.clone(),new ae(e,t),new ae(i,r),new ae(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Qx(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new Kp(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}let sc=class extends tg{constructor(e){super(e),this.uuid=To(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new tg().fromJSON(r))}return this}};function DE(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=jx(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=BE(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let f=t;f<r;f+=t){const p=n[f],g=n[f+1];p<a&&(a=p),g<l&&(l=g),p>c&&(c=p),g>h&&(h=g)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Wa(s,o,t,a,l,u,0),o}function jx(n,e,t,i,r){let s;if(r===ZE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=ng(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=ng(o/i|0,n[o],n[o+1],s);return s&&_o(s,s.next)&&(qa(s),s=s.next),s}function vs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(_o(t,t.next)||It(t.prev,t,t.next)===0)){if(qa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Wa(n,e,t,i,r,s,o){if(!n)return;!o&&s&&WE(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?FE(n,i,r,s):UE(n)){e.push(l.i,n.i,u.i),qa(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=OE(vs(n),e),Wa(n,e,t,i,r,s,2)):o===2&&kE(n,e,t,i,r,s):Wa(vs(n),e,t,i,r,s,1);break}}}function UE(n){const e=n.prev,t=n,i=n.next;if(It(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),f=Math.max(r,s,o),p=Math.max(a,l,u);let g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=f&&g.y>=h&&g.y<=p&&ia(r,a,s,l,o,u,g.x,g.y)&&It(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function FE(n,e,t,i){const r=n.prev,s=n,o=n.next;if(It(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,f=o.y,p=Math.min(a,l,u),g=Math.min(c,h,f),y=Math.max(a,l,u),v=Math.max(c,h,f),d=Cd(p,g,e,t,i),m=Cd(y,v,e,t,i);let x=n.prevZ,S=n.nextZ;for(;x&&x.z>=d&&S&&S.z<=m;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&ia(a,c,l,h,u,f,x.x,x.y)&&It(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=p&&S.x<=y&&S.y>=g&&S.y<=v&&S!==r&&S!==o&&ia(a,c,l,h,u,f,S.x,S.y)&&It(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=d;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=v&&x!==r&&x!==o&&ia(a,c,l,h,u,f,x.x,x.y)&&It(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=m;){if(S.x>=p&&S.x<=y&&S.y>=g&&S.y<=v&&S!==r&&S!==o&&ia(a,c,l,h,u,f,S.x,S.y)&&It(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function OE(n,e){let t=n;do{const i=t.prev,r=t.next.next;!_o(i,r)&&ty(i,t,t.next,r)&&Xa(i,r)&&Xa(r,i)&&(e.push(i.i,t.i,r.i),qa(t),qa(t.next),t=n=r),t=t.next}while(t!==n);return vs(t)}function kE(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&YE(o,a)){let l=ny(o,a);o=vs(o,o.next),l=vs(l,l.next),Wa(o,e,t,i,r,s,0),Wa(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function BE(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=jx(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(qE(u))}r.sort(zE);for(let s=0;s<r.length;s++)t=HE(r[s],t);return t}function zE(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function HE(n,e){const t=GE(n,e);if(!t)return e;const i=ny(t,n);return vs(i,i.next),vs(t,t.next)}function GE(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(_o(n,t))return t;do{if(_o(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&ey(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);Xa(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&VE(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function VE(n,e){return It(n.prev,n,e.prev)<0&&It(e.next,n,n.next)<0}function WE(n,e,t,i){let r=n;do r.z===0&&(r.z=Cd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,XE(r)}function XE(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Cd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function qE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ey(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ia(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&ey(n,e,t,i,r,s,o,a)}function YE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!$E(n,e)&&(Xa(n,e)&&Xa(e,n)&&KE(n,e)&&(It(n.prev,n,e.prev)||It(n,e.prev,e))||_o(n,e)&&It(n.prev,n,n.next)>0&&It(e.prev,e,e.next)>0)}function It(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function _o(n,e){return n.x===e.x&&n.y===e.y}function ty(n,e,t,i){const r=Hl(It(n,e,t)),s=Hl(It(n,e,i)),o=Hl(It(t,i,n)),a=Hl(It(t,i,e));return!!(r!==s&&o!==a||r===0&&zl(n,t,e)||s===0&&zl(n,i,e)||o===0&&zl(t,n,i)||a===0&&zl(t,e,i))}function zl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Hl(n){return n>0?1:n<0?-1:0}function $E(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ty(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Xa(n,e){return It(n.prev,n,n.next)<0?It(n,e,n.next)>=0&&It(n,n.prev,e)>=0:It(n,e,n.prev)<0||It(n,n.next,e)<0}function KE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ny(n,e){const t=Pd(n.i,n.x,n.y),i=Pd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function ng(n,e,t,i){const r=Pd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ZE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class JE{static triangulate(e,t,i=2){return DE(e,t,i)}}class ir{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return ir.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];ig(e),rg(i,e);let o=e.length;t.forEach(ig);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,rg(i,t[l]);const a=JE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function ig(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function rg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Jp extends Xt{constructor(e=new sc([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new lt(r,3)),this.setAttribute("uv",new lt(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:QE;let x,S=!1,A,T,_,M;if(d){x=d.getSpacedPoints(c),S=!0,f=!1;const re=d.isCatmullRomCurve3?d.closed:!1;A=d.computeFrenetFrames(c,re),T=new F,_=new F,M=new F}f||(v=0,p=0,g=0,y=0);const P=a.extractPoints(u);let R=P.shape;const L=P.holes;if(!ir.isClockWise(R)){R=R.reverse();for(let re=0,ve=L.length;re<ve;re++){const _e=L[re];ir.isClockWise(_e)&&(L[re]=_e.reverse())}}function G(re){const _e=10000000000000001e-36;let ce=re[0];for(let Me=1;Me<=re.length;Me++){const qe=Me%re.length,Be=re[qe],Qe=Be.x-ce.x,je=Be.y-ce.y,rt=Qe*Qe+je*je,U=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(ce.x),Math.abs(ce.y)),Ct=_e*U*U;if(rt<=Ct){re.splice(qe,1),Me--;continue}ce=Be}}G(R),L.forEach(G);const I=L.length,V=R;for(let re=0;re<I;re++){const ve=L[re];R=R.concat(ve)}function J(re,ve,_e){return ve||ht("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ve,_e)}const z=R.length;function H(re,ve,_e){let ce,Me,qe;const Be=re.x-ve.x,Qe=re.y-ve.y,je=_e.x-re.x,rt=_e.y-re.y,U=Be*Be+Qe*Qe,Ct=Be*rt-Qe*je;if(Math.abs(Ct)>Number.EPSILON){const Ye=Math.sqrt(U),pt=Math.sqrt(je*je+rt*rt),Ee=ve.x-Qe/Ye,vt=ve.y+Be/Ye,Le=_e.x-rt/pt,We=_e.y+je/pt,b=((Le-Ee)*rt-(We-vt)*je)/(Be*rt-Qe*je);ce=Ee+Be*b-re.x,Me=vt+Qe*b-re.y;const E=ce*ce+Me*Me;if(E<=2)return new ae(ce,Me);qe=Math.sqrt(E/2)}else{let Ye=!1;Be>Number.EPSILON?je>Number.EPSILON&&(Ye=!0):Be<-Number.EPSILON?je<-Number.EPSILON&&(Ye=!0):Math.sign(Qe)===Math.sign(rt)&&(Ye=!0),Ye?(ce=-Qe,Me=Be,qe=Math.sqrt(U)):(ce=Be,Me=Qe,qe=Math.sqrt(U/2))}return new ae(ce/qe,Me/qe)}const O=[];for(let re=0,ve=V.length,_e=ve-1,ce=re+1;re<ve;re++,_e++,ce++)_e===ve&&(_e=0),ce===ve&&(ce=0),O[re]=H(V[re],V[_e],V[ce]);const Y=[];let K,ue=O.concat();for(let re=0,ve=I;re<ve;re++){const _e=L[re];K=[];for(let ce=0,Me=_e.length,qe=Me-1,Be=ce+1;ce<Me;ce++,qe++,Be++)qe===Me&&(qe=0),Be===Me&&(Be=0),K[ce]=H(_e[ce],_e[qe],_e[Be]);Y.push(K),ue=ue.concat(K)}let ze;if(v===0)ze=ir.triangulateShape(V,L);else{const re=[],ve=[];for(let _e=0;_e<v;_e++){const ce=_e/v,Me=p*Math.cos(ce*Math.PI/2),qe=g*Math.sin(ce*Math.PI/2)+y;for(let Be=0,Qe=V.length;Be<Qe;Be++){const je=J(V[Be],O[Be],qe);He(je.x,je.y,-Me),ce===0&&re.push(je)}for(let Be=0,Qe=I;Be<Qe;Be++){const je=L[Be];K=Y[Be];const rt=[];for(let U=0,Ct=je.length;U<Ct;U++){const Ye=J(je[U],K[U],qe);He(Ye.x,Ye.y,-Me),ce===0&&rt.push(Ye)}ce===0&&ve.push(rt)}}ze=ir.triangulateShape(re,ve)}const j=ze.length,me=g+y;for(let re=0;re<z;re++){const ve=f?J(R[re],ue[re],me):R[re];S?(_.copy(A.normals[0]).multiplyScalar(ve.x),T.copy(A.binormals[0]).multiplyScalar(ve.y),M.copy(x[0]).add(_).add(T),He(M.x,M.y,M.z)):He(ve.x,ve.y,0)}for(let re=1;re<=c;re++)for(let ve=0;ve<z;ve++){const _e=f?J(R[ve],ue[ve],me):R[ve];S?(_.copy(A.normals[re]).multiplyScalar(_e.x),T.copy(A.binormals[re]).multiplyScalar(_e.y),M.copy(x[re]).add(_).add(T),He(M.x,M.y,M.z)):He(_e.x,_e.y,h/c*re)}for(let re=v-1;re>=0;re--){const ve=re/v,_e=p*Math.cos(ve*Math.PI/2),ce=g*Math.sin(ve*Math.PI/2)+y;for(let Me=0,qe=V.length;Me<qe;Me++){const Be=J(V[Me],O[Me],ce);He(Be.x,Be.y,h+_e)}for(let Me=0,qe=L.length;Me<qe;Me++){const Be=L[Me];K=Y[Me];for(let Qe=0,je=Be.length;Qe<je;Qe++){const rt=J(Be[Qe],K[Qe],ce);S?He(rt.x,rt.y+x[c-1].y,x[c-1].x+_e):He(rt.x,rt.y,h+_e)}}}Re(),we();function Re(){const re=r.length/3;if(f){let ve=0,_e=z*ve;for(let ce=0;ce<j;ce++){const Me=ze[ce];dt(Me[2]+_e,Me[1]+_e,Me[0]+_e)}ve=c+v*2,_e=z*ve;for(let ce=0;ce<j;ce++){const Me=ze[ce];dt(Me[0]+_e,Me[1]+_e,Me[2]+_e)}}else{for(let ve=0;ve<j;ve++){const _e=ze[ve];dt(_e[2],_e[1],_e[0])}for(let ve=0;ve<j;ve++){const _e=ze[ve];dt(_e[0]+z*c,_e[1]+z*c,_e[2]+z*c)}}i.addGroup(re,r.length/3-re,0)}function we(){const re=r.length/3;let ve=0;Se(V,ve),ve+=V.length;for(let _e=0,ce=L.length;_e<ce;_e++){const Me=L[_e];Se(Me,ve),ve+=Me.length}i.addGroup(re,r.length/3-re,1)}function Se(re,ve){let _e=re.length;for(;--_e>=0;){const ce=_e;let Me=_e-1;Me<0&&(Me=re.length-1);for(let qe=0,Be=c+v*2;qe<Be;qe++){const Qe=z*qe,je=z*(qe+1),rt=ve+ce+Qe,U=ve+Me+Qe,Ct=ve+Me+je,Ye=ve+ce+je;Ve(rt,U,Ct,Ye)}}}function He(re,ve,_e){l.push(re),l.push(ve),l.push(_e)}function dt(re,ve,_e){Je(re),Je(ve),Je(_e);const ce=r.length/3,Me=m.generateTopUV(i,r,ce-3,ce-2,ce-1);Xe(Me[0]),Xe(Me[1]),Xe(Me[2])}function Ve(re,ve,_e,ce){Je(re),Je(ve),Je(ce),Je(ve),Je(_e),Je(ce);const Me=r.length/3,qe=m.generateSideWallUV(i,r,Me-6,Me-3,Me-2,Me-1);Xe(qe[0]),Xe(qe[1]),Xe(qe[3]),Xe(qe[1]),Xe(qe[2]),Xe(qe[3])}function Je(re){r.push(l[re*3+0]),r.push(l[re*3+1]),r.push(l[re*3+2])}function Xe(re){s.push(re.x),s.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return jE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Rd[r.type]().fromJSON(r)),new Jp(i,e.options)}}const QE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new ae(s,o),new ae(a,l),new ae(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],f=e[r*3],p=e[r*3+1],g=e[r*3+2],y=e[s*3],v=e[s*3+1],d=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new ae(o,1-l),new ae(u,1-h),new ae(f,1-g),new ae(y,1-d)]:[new ae(a,1-l),new ae(c,1-h),new ae(p,1-g),new ae(v,1-d)]}};function jE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Qp extends Xt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=nt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,h=new F,f=new ae,p=new F,g=new F,y=new F;let v=0,d=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,p.x=d*1,p.y=-v,p.z=d*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:v=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,p.x=d*1,p.y=-v,p.z=d*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let m=0;m<=t;m++){const x=i+m*c*r,S=Math.sin(x),A=Math.cos(x);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*S,h.y=e[T].y,h.z=e[T].x*A,o.push(h.x,h.y,h.z),f.x=m/t,f.y=T/(e.length-1),a.push(f.x,f.y);const _=l[3*T+0]*S,M=l[3*T+1],P=l[3*T+0]*A;u.push(_,M,P)}}for(let m=0;m<t;m++)for(let x=0;x<e.length-1;x++){const S=x+m*e.length,A=S,T=S+e.length,_=S+e.length+1,M=S+1;s.push(A,T,M),s.push(_,M,T)}this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("uv",new lt(a,2)),this.setAttribute("normal",new lt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qp(e.points,e.segments,e.phiStart,e.phiLength)}}class qn extends Xt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,f=t/l,p=[],g=[],y=[],v=[];for(let d=0;d<c;d++){const m=d*f-o;for(let x=0;x<u;x++){const S=x*h-s;g.push(S,-m,0),y.push(0,0,1),v.push(x/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<a;m++){const x=m+u*d,S=m+u*(d+1),A=m+1+u*(d+1),T=m+1+u*d;p.push(x,S,T),p.push(S,A,T)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.width,e.height,e.widthSegments,e.heightSegments)}}class jp extends Xt{constructor(e=new sc([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(s,3)),this.setAttribute("uv",new lt(o,2));function u(c){const h=r.length/3,f=c.extractPoints(t);let p=f.shape;const g=f.holes;ir.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,d=g.length;v<d;v++){const m=g[v];ir.isClockWise(m)===!0&&(g[v]=m.reverse())}const y=ir.triangulateShape(p,g);for(let v=0,d=g.length;v<d;v++){const m=g[v];p=p.concat(m)}for(let v=0,d=p.length;v<d;v++){const m=p[v];r.push(m.x,m.y,0),s.push(0,0,1),o.push(m.x,m.y)}for(let v=0,d=y.length;v<d;v++){const m=y[v],x=m[0]+h,S=m[1]+h,A=m[2]+h;i.push(x,S,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return ew(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new jp(i,e.curveSegments)}}function ew(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class em extends Xt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],f=new F,p=new F,g=new F;for(let y=0;y<=i;y++){const v=o+y/i*a;for(let d=0;d<=r;d++){const m=d/r*s;p.x=(e+t*Math.cos(v))*Math.cos(m),p.y=(e+t*Math.cos(v))*Math.sin(m),p.z=t*Math.sin(v),u.push(p.x,p.y,p.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),g.subVectors(p,f).normalize(),c.push(g.x,g.y,g.z),h.push(d/r),h.push(y/i)}}for(let y=1;y<=i;y++)for(let v=1;v<=r;v++){const d=(r+1)*y+v-1,m=(r+1)*(y-1)+v-1,x=(r+1)*(y-1)+v,S=(r+1)*y+v;l.push(d,m,S),l.push(m,x,S)}this.setIndex(l),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new em(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function xo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(sg(r))r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(sg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Mn(n){const e={};for(let t=0;t<n.length;t++){const i=xo(n[t]);for(const r in i)e[r]=i[r]}return e}function sg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function tw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function iy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Ya={clone:xo,merge:Mn};var nw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends dr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nw,this.fragmentShader=iw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=tw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(r.value);break;case"v2":this.uniforms[i].value=new ae().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(r.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ry extends Yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $n extends dr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rw extends $n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return io('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){io('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class sw extends dr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new De(16777215),this.specular=new De(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Ac,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class og extends dr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new De(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class ow extends dr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Ac,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class aw extends dr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lw extends dr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Cc extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class sy extends Cc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ih=new xt,ag=new F,lg=new F;class oy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;ag.setFromMatrixPosition(e.matrixWorld),t.position.copy(ag),lg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Ih.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ih,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Ga||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Ih)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Gl=new F,Vl=new Ao,Ci=new F;class ay extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gl,Vl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Gl,Vl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const yr=new F,ug=new ae,cg=new ae;class Gn extends ay{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=rc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(lh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rc*2*Math.atan(Math.tan(lh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,t){return this.getViewBounds(e,ug,cg),t.subVectors(cg,ug)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(lh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class uw extends oy{constructor(){super(new Gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=rc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class cw extends Cc{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new uw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class tm extends ay{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class hw extends oy{constructor(){super(new tm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ld extends Cc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new hw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ds=-90,Us=1;class Nd extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Gn(Ds,Us,e,t);r.layers=this.layers,this.add(r);const s=new Gn(Ds,Us,e,t);s.layers=this.layers,this.add(s);const o=new Gn(Ds,Us,e,t);o.layers=this.layers,this.add(o);const a=new Gn(Ds,Us,e,t);a.layers=this.layers,this.add(a);const l=new Gn(Ds,Us,e,t);l.layers=this.layers,this.add(l);const u=new Gn(Ds,Us,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class fw extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class dw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=pw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function pw(){this._document.hidden===!1&&this.reset()}function hg(n,e,t,i){const r=mw(i);switch(t){case Lx:return n*e;case Bp:return n*e/r.components*r.byteLength;case zp:return n*e/r.components*r.byteLength;case gs:return n*e*2/r.components*r.byteLength;case Hp:return n*e*2/r.components*r.byteLength;case Nx:return n*e*3/r.components*r.byteLength;case Oi:return n*e*4/r.components*r.byteLength;case Gp:return n*e*4/r.components*r.byteLength;case yu:case Su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mu:case Eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jf:case jf:return Math.max(n,16)*Math.max(e,8)/4;case Zf:case Qf:return Math.max(n,8)*Math.max(e,8)/2;case ed:case td:case id:case rd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nd:case Qu:case sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case od:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ad:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ld:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ud:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case cd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case dd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case md:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _d:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case yd:case Sd:case Md:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ed:case wd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ju:case Td:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mw(n){switch(n){case Wn:case bx:return{byteLength:1,components:1};case Ha:case Rx:case An:return{byteLength:2,components:1};case Op:case kp:return{byteLength:2,components:4};case Hi:case Fp:case Mi:return{byteLength:4,components:1};case Cx:case Px:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cp}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ly(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function gw(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],y=h[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,h[f]=y)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const y=h[p];n.bufferSubData(u,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var vw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_w=`#ifdef USE_ALPHAHASH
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
#endif`,xw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ew=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ww=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tw=`#ifdef USE_BATCHING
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
#endif`,Aw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pw=`#ifdef USE_IRIDESCENCE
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
#endif`,Lw=`#ifdef USE_BUMPMAP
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
#endif`,Nw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Iw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ow=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zw=`#define PI 3.141592653589793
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
} // validated`,Hw=`vec3 transformedNormal = objectNormal;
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
#endif`,Gw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ww=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$w=`#ifdef USE_ENVMAP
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
#endif`,Kw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zw=`#ifdef USE_ENVMAP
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
#endif`,Jw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qw=`#ifdef USE_ENVMAP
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
#endif`,jw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,lT=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,uT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dT=`PhysicalMaterial material;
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
#endif`,pT=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mT=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,vT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_T=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,xT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ST=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ET=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,AT=`#if defined( USE_POINTS_UV )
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
#endif`,bT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,CT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,PT=`#if defined( USE_MORPHCOLORS )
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
#endif`,LT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NT=`#ifdef USE_MORPHTARGETS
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
#endif`,IT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,UT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,FT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,BT=`#ifdef USE_NORMALMAP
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
#endif`,zT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,GT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,WT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,YT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$T=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,KT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ZT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,JT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,QT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tA=`float getShadowMask() {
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
}`,nA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iA=`#ifdef USE_SKINNING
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
#endif`,rA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sA=`#ifdef USE_SKINNING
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
#endif`,oA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cA=`#ifdef USE_TRANSMISSION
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
#endif`,hA=`#ifdef USE_TRANSMISSION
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
#endif`,fA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vA=`uniform sampler2D t2D;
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
}`,_A=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MA=`#include <common>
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
}`,EA=`#if DEPTH_PACKING == 3200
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
}`,wA=`#define DISTANCE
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
}`,TA=`#define DISTANCE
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
}`,AA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RA=`uniform float scale;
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
}`,CA=`uniform vec3 diffuse;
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
}`,PA=`#include <common>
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
}`,LA=`uniform vec3 diffuse;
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
}`,NA=`#define LAMBERT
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
}`,IA=`#define LAMBERT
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
}`,DA=`#define MATCAP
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
}`,UA=`#define MATCAP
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
}`,FA=`#define NORMAL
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
}`,OA=`#define NORMAL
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
}`,kA=`#define PHONG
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
}`,BA=`#define PHONG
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
}`,zA=`#define STANDARD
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
}`,HA=`#define STANDARD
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
}`,GA=`#define TOON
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
}`,VA=`#define TOON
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
}`,WA=`uniform float size;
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
}`,XA=`uniform vec3 diffuse;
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
}`,qA=`#include <common>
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
}`,YA=`uniform vec3 color;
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
}`,$A=`uniform float rotation;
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
}`,KA=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:vw,alphahash_pars_fragment:_w,alphamap_fragment:xw,alphamap_pars_fragment:yw,alphatest_fragment:Sw,alphatest_pars_fragment:Mw,aomap_fragment:Ew,aomap_pars_fragment:ww,batching_pars_vertex:Tw,batching_vertex:Aw,begin_vertex:bw,beginnormal_vertex:Rw,bsdfs:Cw,iridescence_fragment:Pw,bumpmap_pars_fragment:Lw,clipping_planes_fragment:Nw,clipping_planes_pars_fragment:Iw,clipping_planes_pars_vertex:Dw,clipping_planes_vertex:Uw,color_fragment:Fw,color_pars_fragment:Ow,color_pars_vertex:kw,color_vertex:Bw,common:zw,defaultnormal_vertex:Hw,displacementmap_pars_vertex:Gw,displacementmap_vertex:Vw,emissivemap_fragment:Ww,emissivemap_pars_fragment:Xw,colorspace_fragment:qw,colorspace_pars_fragment:Yw,envmap_fragment:$w,envmap_common_pars_fragment:Kw,envmap_pars_fragment:Zw,envmap_pars_vertex:Jw,envmap_physical_pars_fragment:lT,envmap_vertex:Qw,fog_vertex:jw,fog_pars_vertex:eT,fog_fragment:tT,fog_pars_fragment:nT,gradientmap_pars_fragment:iT,lightmap_pars_fragment:rT,lights_lambert_fragment:sT,lights_lambert_pars_fragment:oT,lights_pars_begin:aT,lights_toon_fragment:uT,lights_toon_pars_fragment:cT,lights_phong_fragment:hT,lights_phong_pars_fragment:fT,lights_physical_fragment:dT,lights_physical_pars_fragment:pT,lights_fragment_begin:mT,lights_fragment_maps:gT,lights_fragment_end:vT,lightprobes_pars_fragment:_T,logdepthbuf_fragment:xT,logdepthbuf_pars_fragment:yT,logdepthbuf_pars_vertex:ST,logdepthbuf_vertex:MT,map_fragment:ET,map_pars_fragment:wT,map_particle_fragment:TT,map_particle_pars_fragment:AT,metalnessmap_fragment:bT,metalnessmap_pars_fragment:RT,morphinstance_vertex:CT,morphcolor_vertex:PT,morphnormal_vertex:LT,morphtarget_pars_vertex:NT,morphtarget_vertex:IT,normal_fragment_begin:DT,normal_fragment_maps:UT,normal_pars_fragment:FT,normal_pars_vertex:OT,normal_vertex:kT,normalmap_pars_fragment:BT,clearcoat_normal_fragment_begin:zT,clearcoat_normal_fragment_maps:HT,clearcoat_pars_fragment:GT,iridescence_pars_fragment:VT,opaque_fragment:WT,packing:XT,premultiplied_alpha_fragment:qT,project_vertex:YT,dithering_fragment:$T,dithering_pars_fragment:KT,roughnessmap_fragment:ZT,roughnessmap_pars_fragment:JT,shadowmap_pars_fragment:QT,shadowmap_pars_vertex:jT,shadowmap_vertex:eA,shadowmask_pars_fragment:tA,skinbase_vertex:nA,skinning_pars_vertex:iA,skinning_vertex:rA,skinnormal_vertex:sA,specularmap_fragment:oA,specularmap_pars_fragment:aA,tonemapping_fragment:lA,tonemapping_pars_fragment:uA,transmission_fragment:cA,transmission_pars_fragment:hA,uv_pars_fragment:fA,uv_pars_vertex:dA,uv_vertex:pA,worldpos_vertex:mA,background_vert:gA,background_frag:vA,backgroundCube_vert:_A,backgroundCube_frag:xA,cube_vert:yA,cube_frag:SA,depth_vert:MA,depth_frag:EA,distance_vert:wA,distance_frag:TA,equirect_vert:AA,equirect_frag:bA,linedashed_vert:RA,linedashed_frag:CA,meshbasic_vert:PA,meshbasic_frag:LA,meshlambert_vert:NA,meshlambert_frag:IA,meshmatcap_vert:DA,meshmatcap_frag:UA,meshnormal_vert:FA,meshnormal_frag:OA,meshphong_vert:kA,meshphong_frag:BA,meshphysical_vert:zA,meshphysical_frag:HA,meshtoon_vert:GA,meshtoon_frag:VA,points_vert:WA,points_frag:XA,shadow_vert:qA,shadow_frag:YA,sprite_vert:$A,sprite_frag:KA},Ce={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Ii={basic:{uniforms:Mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Mn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Mn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new De(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Mn([Ce.points,Ce.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Mn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Mn([Ce.common,Ce.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Mn([Ce.sprite,Ce.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Mn([Ce.common,Ce.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Mn([Ce.lights,Ce.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ii.physical={uniforms:Mn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const Wl={r:0,b:0,g:0},ZA=new xt,uy=new Ke;uy.set(-1,0,0,0,1,0,0,0,1);function JA(n,e,t,i,r,s){const o=new De(0);let a=r===!0?0:1,l,u,c=null,h=0,f=null;function p(m){let x=m.isScene===!0?m.background:null;if(x&&x.isTexture){const S=m.backgroundBlurriness>0;x=e.get(x,S)}return x}function g(m){let x=!1;const S=p(m);S===null?v(o,a):S&&S.isColor&&(v(S,1),x=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(m,x){const S=p(x);S&&S.isCubeTexture?(u===void 0&&(u=new Tt(new Ss(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:xo(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ZA.makeRotationFromEuler(x.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(uy),u.material.toneMapped=at.getTransfer(S.colorSpace)!==mt,(c!==S||h!==S.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=S,h=S.version,f=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Tt(new qn(2,2),new Yn({name:"BackgroundMaterial",uniforms:xo(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=at.getTransfer(S.colorSpace)!==mt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||h!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=S,h=S.version,f=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,x){m.getRGB(Wl,iy(n)),t.buffers.color.setClear(Wl.r,Wl.g,Wl.b,x,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,x=1){o.set(m),a=x,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,v(o,a)},render:g,addToRenderList:y,dispose:d}}function QA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(L,k,G,I,V){let J=!1;const z=h(L,I,G,k);s!==z&&(s=z,u(s.object)),J=p(L,I,G,V),J&&g(L,I,G,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,S(L,k,G,I),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function u(L){return n.bindVertexArray(L)}function c(L){return n.deleteVertexArray(L)}function h(L,k,G,I){const V=I.wireframe===!0;let J=i[k.id];J===void 0&&(J={},i[k.id]=J);const z=L.isInstancedMesh===!0?L.id:0;let H=J[z];H===void 0&&(H={},J[z]=H);let O=H[G.id];O===void 0&&(O={},H[G.id]=O);let Y=O[V];return Y===void 0&&(Y=f(l()),O[V]=Y),Y}function f(L){const k=[],G=[],I=[];for(let V=0;V<t;V++)k[V]=0,G[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:G,attributeDivisors:I,object:L,attributes:{},index:null}}function p(L,k,G,I){const V=s.attributes,J=k.attributes;let z=0;const H=G.getAttributes();for(const O in H)if(H[O].location>=0){const K=V[O];let ue=J[O];if(ue===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor)),K===void 0||K.attribute!==ue||ue&&K.data!==ue.data)return!0;z++}return s.attributesNum!==z||s.index!==I}function g(L,k,G,I){const V={},J=k.attributes;let z=0;const H=G.getAttributes();for(const O in H)if(H[O].location>=0){let K=J[O];K===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(K=L.instanceColor));const ue={};ue.attribute=K,K&&K.data&&(ue.data=K.data),V[O]=ue,z++}s.attributes=V,s.attributesNum=z,s.index=I}function y(){const L=s.newAttributes;for(let k=0,G=L.length;k<G;k++)L[k]=0}function v(L){d(L,0)}function d(L,k){const G=s.newAttributes,I=s.enabledAttributes,V=s.attributeDivisors;G[L]=1,I[L]===0&&(n.enableVertexAttribArray(L),I[L]=1),V[L]!==k&&(n.vertexAttribDivisor(L,k),V[L]=k)}function m(){const L=s.newAttributes,k=s.enabledAttributes;for(let G=0,I=k.length;G<I;G++)k[G]!==L[G]&&(n.disableVertexAttribArray(G),k[G]=0)}function x(L,k,G,I,V,J,z){z===!0?n.vertexAttribIPointer(L,k,G,V,J):n.vertexAttribPointer(L,k,G,I,V,J)}function S(L,k,G,I){y();const V=I.attributes,J=G.getAttributes(),z=k.defaultAttributeValues;for(const H in J){const O=J[H];if(O.location>=0){let Y=V[H];if(Y===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){const K=Y.normalized,ue=Y.itemSize,ze=e.get(Y);if(ze===void 0)continue;const j=ze.buffer,me=ze.type,Re=ze.bytesPerElement,we=me===n.INT||me===n.UNSIGNED_INT||Y.gpuType===Fp;if(Y.isInterleavedBufferAttribute){const Se=Y.data,He=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,dt=Y.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ve=0;Ve<O.locationSize;Ve++)d(O.location+Ve,Se.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ve=0;Ve<O.locationSize;Ve++)v(O.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Ve=0;Ve<O.locationSize;Ve++)x(O.location+Ve,ue/O.locationSize,me,K,He*Re,(dt+ue/O.locationSize*Ve)*Re,we)}else{if(Y.isInstancedBufferAttribute){for(let Se=0;Se<O.locationSize;Se++)d(O.location+Se,Y.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Se=0;Se<O.locationSize;Se++)v(O.location+Se);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Se=0;Se<O.locationSize;Se++)x(O.location+Se,ue/O.locationSize,me,K,ue*Re,ue/O.locationSize*Se*Re,we)}}else if(z!==void 0){const K=z[H];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(O.location,K);break;case 3:n.vertexAttrib3fv(O.location,K);break;case 4:n.vertexAttrib4fv(O.location,K);break;default:n.vertexAttrib1fv(O.location,K)}}}}m()}function A(){P();for(const L in i){const k=i[L];for(const G in k){const I=k[G];for(const V in I){const J=I[V];for(const z in J)c(J[z].object),delete J[z];delete I[V]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;const k=i[L.id];for(const G in k){const I=k[G];for(const V in I){const J=I[V];for(const z in J)c(J[z].object),delete J[z];delete I[V]}}delete i[L.id]}function _(L){for(const k in i){const G=i[k];for(const I in G){const V=G[I];if(V[L.id]===void 0)continue;const J=V[L.id];for(const z in J)c(J[z].object),delete J[z];delete V[L.id]}}}function M(L){for(const k in i){const G=i[k],I=L.isInstancedMesh===!0?L.id:0,V=G[I];if(V!==void 0){for(const J in V){const z=V[J];for(const H in z)c(z[H].object),delete z[H];delete V[J]}delete G[I],Object.keys(G).length===0&&delete i[k]}}}function P(){R(),o=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:v,disableUnusedAttributes:m}}function jA(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function eb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Oi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const M=_===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Wn&&_!==Mi&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&($e("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:S,maxSamples:A,samples:T}}function tb(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new wr,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,y=h.clipIntersection,v=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!v)s?c(null):u();else{const m=s?0:i,x=m*4;let S=d.clippingState||null;l.value=S,S=c(g,f,x,p);for(let A=0;A!==x;++A)S[A]=t[A];d.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,p,g){const y=h!==null?h.length:0;let v=null;if(y!==0){if(v=l.value,g!==!0||v===null){const d=p+y*4,m=f.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<d)&&(v=new Float32Array(d));for(let x=0,S=p;x!==y;++x,S+=4)o.copy(h[x]).applyMatrix4(m,a),o.normal.toArray(v,S),v[S+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}class nm extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Xx(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ss(5,5,5),s=new Yn({name:"CubemapFromEquirect",uniforms:xo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:cs});s.uniforms.tEquirect.value=t;const o=new Tt(r,s),a=t.minFilter;return t.minFilter===Pr&&(t.minFilter=In),new Nd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const fg=256,nb=3,ib=20,cy=256,hy=16,rb=3,sb=new F,ob=new De;class $a{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Nd(1,10,null),this._boxMesh=new Tt(new Ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=sb}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(ob));const v=new Nd(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fg,K1(e))}_fromTexture(e,t){e.mapping===po||e.mapping===Ba?this._setSize(e.image.length===0?fg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=dg(e,!1,!1),i=Math.log2(e)-nb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=dg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===po||e.mapping===Ba?(this._cubemapMaterial===null&&(this._cubemapMaterial=mg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ab(),this._integrationMaterial=lb());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/hy);for(let o=0;o<=i;o++){const a=$a.lodToRoughness(o,i);if(o>i-rb)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(cy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ub());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function dg(n,e,t){return new nm(n,{minFilter:Pr,generateMipmaps:e,type:An,colorSpace:ec,depthBuffer:t})}function el(n,e,t){return new Yn({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:Tn,blending:cs,depthTest:!1,depthWrite:!1})}function ab(){return el("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cy}u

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
	`)}function lb(){return el("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hy}},`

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
	`)}function ub(){return el("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ib}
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
	`)}function pg(){return el("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mg(){return el("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===rh||p===sh)if(e.has(f)){const g=e.get(f).texture;return a(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const y=new nm(g.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",u),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===rh||p===sh,y=p===po||p===Ba;if(g||y){let v=t.get(f);const d=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new $a(n)),v=g?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{const m=f.image;return g&&m&&m.height>0||y&&m&&l(m)?(i===null&&(i=new $a(n)),v=g?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",c),v.texture):null}}}return f}function a(f,p){return p===rh?f.mapping=po:p===sh&&(f.mapping=Ba),f}function l(f){let p=0;const g=6;for(let y=0;y<g;y++)f[y]!==void 0&&p++;return p===g}function u(f){const p=f.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function c(f){const p=f.target;p.removeEventListener("dispose",c);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function hb(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&io("WebGLRenderer: "+i+" extension not supported."),r}}}function fb(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const y=s.get(g);y&&(e.remove(y),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function c(g){const y=g.attributes;for(const v in y)e.update(y[v],n.ARRAY_BUFFER)}function h(g){const y=g.index,v=g.attributes.position;let d=0;if(v===void 0)return;const m=y!==null?y.array.length:v.array.length/3-1,x=v.count>=65535?Hx:zx,S=new x(Math.ceil(m/3)*6,1),A=S.array;if(y!==null){const _=y.array;d=y.version;for(let M=0,P=0;M<m;M+=3){const R=_[M+0],L=_[M+1],k=_[M+2];A[P++]=R,A[P++]=L,A[P++]=L,A[P++]=k,A[P++]=k,A[P++]=R}}else{d=v.version;for(let _=0,M=0;_<m;_+=3){const P=_+0,R=_+1,L=_+2;A[M++]=P,A[M++]=R,A[M++]=R,A[M++]=L,A[M++]=L,A[M++]=P}}S.version=d;const T=s.get(g);T&&e.remove(T),s.set(g,S)}function f(g){const y=s.get(g);if(y){const v=g.index;v!==null&&y.version<v.version&&h(g)}else h(g);return s.get(g)}function p(){for(const g in r){const y=r[g].deref();y!==void 0&&l(y)}}return{get:u,update:c,getWireframeAttribute:f,dispose:p}}function db(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function u(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*o,p),t.update(f,i,p))}function c(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let y=0;for(let v=0;v<p;v++)y+=f[v];t.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function pb(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function mb(n,e,t){const i=new WeakMap,r=new Nt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let R=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var p=R;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let S=0;g===!0&&(S=1),y===!0&&(S=2),v===!0&&(S=3);let A=a.attributes.position.count*S,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const _=new Float32Array(A*T*4*h),M=new Ox(_,A,T,h);M.type=Mi,M.needsUpdate=!0;const P=S*4;for(let L=0;L<h;L++){const k=d[L],G=m[L],I=x[L],V=A*T*4*L;for(let J=0;J<k.count;J++){const z=J*P;g===!0&&(r.fromBufferAttribute(k,J),_[V+z+0]=r.x,_[V+z+1]=r.y,_[V+z+2]=r.z,_[V+z+3]=0),y===!0&&(r.fromBufferAttribute(G,J),_[V+z+4]=r.x,_[V+z+5]=r.y,_[V+z+6]=r.z,_[V+z+7]=0),v===!0&&(r.fromBufferAttribute(I,J),_[V+z+8]=r.x,_[V+z+9]=r.y,_[V+z+10]=r.z,_[V+z+11]=I.itemSize===4?r.w:1)}}f={count:h,texture:M,size:new ae(A,T)},i.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<u.length;v++)g+=u[v];const y=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function gb(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const vb={[Pp]:"LINEAR_TONE_MAPPING",[Lp]:"REINHARD_TONE_MAPPING",[Np]:"CINEON_TONE_MAPPING",[bc]:"ACES_FILMIC_TONE_MAPPING",[Dp]:"AGX_TONE_MAPPING",[Up]:"NEUTRAL_TONE_MAPPING",[Ip]:"CUSTOM_TONE_MAPPING"};function _b(n,e,t,i,r,s){const o=new bn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Xt;c.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new lt([0,2,0,0,2,0],2));const h=new ry({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Tt(c,h),p=new tm(-1,1,1,-1,0,1);let g=null,y=null,v=!1,d,m=null,x=[],S=!1;this.setSize=function(A,T){o.setSize(A,T),a!==null&&a.setSize(A,T),l!==null&&l.setSize(A,T);for(let _=0;_<x.length;_++){const M=x[_];M.setSize&&M.setSize(A,T)}},this.setEffects=function(A){x=A,S=x.length>0&&x[0].isRenderPass===!0;const T=o.width,_=o.height;x.length>0&&a===null&&(a=new bn(T,_,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new bn(T,_,{type:An,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&x.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&u===null&&(u=new vo(T,_),s===!0&&(u.format=Lr,u.type=mo)),o.dispose(),o.depthTexture=M?u:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<x.length;P++){const R=x[P];R.setSize&&R.setSize(T,_),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(A,T){if(v||A.toneMapping===sr&&x.length===0)return!1;if(m=T,T!==null){const _=T.width,M=T.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return S===!1&&A.setRenderTarget(o),d=A.toneMapping,A.toneMapping=sr,!0},this.hasRenderPass=function(){return S},this.end=function(A,T){A.toneMapping=d,v=!0;let _=o,M=a;for(let P=0;P<x.length;P++){const R=x[P];R.enabled!==!1&&(R.render(A,M,_,T),R.needsSwap!==!1&&(_=M,M=M===a?l:a))}if(g!==A.outputColorSpace||y!==A.toneMapping){g=A.outputColorSpace,y=A.toneMapping,h.defines={},at.getTransfer(g)===mt&&(h.defines.SRGB_TRANSFER="");const P=vb[y];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(m),A.render(f,p),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const fy=new gn,dy=new vo(1,1),py=new Yx(1),my=new Ox,gy=new iE,vy=new Xx,gg=[],vg=[],_g=new Float32Array(16),xg=new Float32Array(9),yg=new Float32Array(4);function Ro(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=gg[r];if(s===void 0&&(s=new Float32Array(r),gg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pc(n,e){let t=vg[e];t===void 0&&(t=new Int32Array(e),vg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function yb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function Sb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function Mb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function Eb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;yg.set(i),n.uniformMatrix2fv(this.addr,!1,yg),Kt(t,i)}}function wb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;xg.set(i),n.uniformMatrix3fv(this.addr,!1,xg),Kt(t,i)}}function Tb(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;_g.set(i),n.uniformMatrix4fv(this.addr,!1,_g),Kt(t,i)}}function Ab(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function bb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function Rb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function Cb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function Pb(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Lb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function Nb(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function Ib(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function Lc(n){return n.version===0&&(n.compareFunction=Ux,n.needsUpdate=!0),n}function Db(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Lc(dy):s=fy,t.setTexture2D(e||s,r)}function Ub(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||gy,r)}function Fb(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Lc(py):s=vy,t.setTextureCube(e||s,r)}function Ob(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||my,r)}function kb(n){switch(n){case 5126:return xb;case 35664:return yb;case 35665:return Sb;case 35666:return Mb;case 35674:return Eb;case 35675:return wb;case 35676:return Tb;case 5124:case 35670:return Ab;case 35667:case 35671:return bb;case 35668:case 35672:return Rb;case 35669:case 35673:return Cb;case 5125:return Pb;case 36294:return Lb;case 36295:return Nb;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Ub;case 35680:case 36300:case 36308:case 36293:return Fb;case 36289:case 36303:case 36311:case 36292:return Ob}}function Bb(n,e){n.uniform1fv(this.addr,e)}function zb(n,e){const t=Ro(e,this.size,2);n.uniform2fv(this.addr,t)}function Hb(n,e){const t=Ro(e,this.size,3);n.uniform3fv(this.addr,t)}function Gb(n,e){const t=Ro(e,this.size,4);n.uniform4fv(this.addr,t)}function Vb(n,e){const t=Ro(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wb(n,e){const t=Ro(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xb(n,e){const t=Ro(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qb(n,e){n.uniform1iv(this.addr,e)}function Yb(n,e){n.uniform2iv(this.addr,e)}function $b(n,e){n.uniform3iv(this.addr,e)}function Kb(n,e){n.uniform4iv(this.addr,e)}function Zb(n,e){n.uniform1uiv(this.addr,e)}function Jb(n,e){n.uniform2uiv(this.addr,e)}function Qb(n,e){n.uniform3uiv(this.addr,e)}function jb(n,e){n.uniform4uiv(this.addr,e)}function eR(n,e,t){const i=this.cache,r=e.length,s=Pc(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Lc(dy):o=fy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function tR(n,e,t){const i=this.cache,r=e.length,s=Pc(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||gy,s[o])}function nR(n,e,t){const i=this.cache,r=e.length,s=Pc(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Lc(py):o=vy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function iR(n,e,t){const i=this.cache,r=e.length,s=Pc(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||my,s[o])}function rR(n){switch(n){case 5126:return Bb;case 35664:return zb;case 35665:return Hb;case 35666:return Gb;case 35674:return Vb;case 35675:return Wb;case 35676:return Xb;case 5124:case 35670:return qb;case 35667:case 35671:return Yb;case 35668:case 35672:return $b;case 35669:case 35673:return Kb;case 5125:return Zb;case 36294:return Jb;case 36295:return Qb;case 36296:return jb;case 35678:case 36198:case 36298:case 36306:case 35682:return eR;case 35679:case 36299:case 36307:return tR;case 35680:case 36300:case 36308:case 36293:return nR;case 36289:case 36303:case 36311:case 36292:return iR}}class sR{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kb(t.type)}}class oR{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rR(t.type)}}class aR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Dh=/(\w+)(\])?(\[|\.)?/g;function Sg(n,e){n.seq.push(e),n.map[e.id]=e}function lR(n,e,t){const i=n.name,r=i.length;for(Dh.lastIndex=0;;){const s=Dh.exec(i),o=Dh.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Sg(t,u===void 0?new sR(a,n,e):new oR(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new aR(a),Sg(t,h)),t=h}}}class wu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);lR(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Mg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const uR=37297;let cR=0;function hR(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Eg=new Ke;function fR(n){at._getMatrix(Eg,at.workingColorSpace,n);const e=`mat3( ${Eg.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case tc:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function wg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+hR(n.getShaderSource(e),a)}else return s}function dR(n,e){const t=fR(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const pR={[Pp]:"Linear",[Lp]:"Reinhard",[Np]:"Cineon",[bc]:"ACESFilmic",[Dp]:"AgX",[Up]:"Neutral",[Ip]:"Custom"};function mR(n,e){const t=pR[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xl=new F;function gR(){at.getLuminanceCoefficients(Xl);const n=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vR(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function _R(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function xR(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ra(n){return n!==""}function Tg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ag(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(n){return n.replace(yR,SR)}function SR(n,e){const t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Id(t)}const MR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bg(n){return n.replace(MR,ER)}function ER(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Rg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const wR={[xu]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};function TR(n){return wR[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const AR={[Ba]:"ENVMAP_MODE_REFRACTION"};function bR(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":AR[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const RR={[Ac]:"ENVMAP_BLENDING_MULTIPLY",[N1]:"ENVMAP_BLENDING_MIX",[I1]:"ENVMAP_BLENDING_ADD"};function CR(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":RR[n.combine]||"ENVMAP_BLENDING_NONE"}function PR(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=TR(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=bR(t),h=CR(t),f=vR(t),p=_R(s),g=r.createProgram();let y,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ra).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ra).join(`
`),v.length>0&&(v+=`
`)):(y=[Rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),v=[Rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==sr?"#define TONE_MAPPING":"",t.toneMapping!==sr?tt.tonemapping_pars_fragment:"",t.toneMapping!==sr?mR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,dR("linearToOutputTexel",t.outputColorSpace),gR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),o=Id(o),o=Tg(o,t),o=Ag(o,t),a=Id(a),a=Tg(a,t),a=Ag(a,t),o=bg(o),a=bg(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",t.glslVersion===C0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===C0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=d+y+o,x=d+v+a,S=Mg(r,r.VERTEX_SHADER,m),A=Mg(r,r.FRAGMENT_SHADER,x);r.attachShader(g,S),r.attachShader(g,A),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(R){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(g)||"",k=r.getShaderInfoLog(S)||"",G=r.getShaderInfoLog(A)||"",I=L.trim(),V=k.trim(),J=G.trim();let z=!0,H=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,S,A);else{const O=wg(r,S,"vertex"),Y=wg(r,A,"fragment");ht("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+O+`
`+Y)}else I!==""?$e("WebGLProgram: Program Info Log:",I):(V===""||J==="")&&(H=!1);H&&(R.diagnostics={runnable:z,programLog:I,vertexShader:{log:V,prefix:y},fragmentShader:{log:J,prefix:v}})}r.deleteShader(S),r.deleteShader(A),_=new wu(r,g),M=xR(r,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(g,uR)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cR++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}let LR=0;class NR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new IR(e),t.set(e,i)),i}}class IR{constructor(e){this.id=LR++,this.code=e,this.usedTimes=0}}function DR(n){return n===gs||n===Qu||n===ju}function UR(n,e,t,i,r,s){const o=new kx,a=new NR,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,M,P,R,L,k){const G=R.fog,I=L.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||V,J),H=f[_.type];let O=i.precision;_.precision!==null&&(O=i.getMaxPrecision(_.precision),O!==_.precision&&$e("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));const Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=Y!==void 0?Y.length:0;let ue=0;I.morphAttributes.position!==void 0&&(ue=1),I.morphAttributes.normal!==void 0&&(ue=2),I.morphAttributes.color!==void 0&&(ue=3);let ze,j,me,Re;if(H){const de=Ii[H];ze=de.vertexShader,j=de.fragmentShader}else{ze=_.vertexShader,j=_.fragmentShader;const de=a.getVertexShaderStage(_),et=a.getFragmentShaderStage(_);a.update(_,de,et),me=de.id,Re=et.id}const we=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),He=L.isInstancedMesh===!0,dt=L.isBatchedMesh===!0,Ve=!!_.map,Je=!!_.matcap,Xe=!!z,re=Xe&&z.isPMREMTexture===!0,ve=!!_.aoMap,_e=!!_.lightMap,ce=!!_.bumpMap&&_.wireframe===!1,Me=!!_.normalMap,qe=!!_.displacementMap,Be=!!_.emissiveMap,Qe=!!_.metalnessMap,je=!!_.roughnessMap,rt=_.anisotropy>0,U=_.clearcoat>0,Ct=_.diffuseRoughness>0,Ye=_.dispersion>0,pt=_.retroreflectivity>0,Ee=_.iridescence>0,vt=_.sheen>0,Le=_.transmission>0,We=rt&&!!_.anisotropyMap,b=U&&!!_.clearcoatMap,E=U&&!!_.clearcoatNormalMap,W=U&&!!_.clearcoatRoughnessMap,oe=Ct&&!!_.diffuseRoughnessMap,ie=Ee&&!!_.iridescenceMap,ge=Ee&&!!_.iridescenceThicknessMap,xe=vt&&!!_.sheenColorMap,ee=vt&&!!_.sheenRoughnessMap,ne=!!_.specularMap,fe=!!_.specularColorMap,C=!!_.specularIntensityMap,te=Le&&!!_.transmissionMap,Q=Le&&!!_.thicknessMap,ye=!!_.gradientMap,pe=!!_.alphaMap,N=_.alphaTest>0,$=!!_.alphaHash,se=!!_.extensions;let B=sr;_.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(B=n.toneMapping);const le=re?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ue={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:ze,fragmentShader:j,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:Re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:dt,batchingColor:dt&&L._colorsTexture!==null,instancing:He,instancingColor:He&&L.instanceColor!==null,instancingMorph:He&&L.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ve,matcap:Je,envMap:Xe,envMapMode:Xe&&z.mapping,envMapPMREM:re,envMapMaxLod:re?le.length-1:null,envMapSize:re?le[0].width:null,aoMap:ve,lightMap:_e,bumpMap:ce,normalMap:Me,displacementMap:qe,emissiveMap:Be,normalMapObjectSpace:Me&&_.normalMapType===F1,normalMapTangentSpace:Me&&_.normalMapType===go,packedNormalMap:Me&&_.normalMapType===go&&DR(_.normalMap.format),metalnessMap:Qe,roughnessMap:je,anisotropy:rt,anisotropyMap:We,clearcoat:U,clearcoatMap:b,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Ct,diffuseRoughnessMap:oe,dispersion:Ye,retroreflection:pt,iridescence:Ee,iridescenceMap:ie,iridescenceThicknessMap:ge,sheen:vt,sheenColorMap:xe,sheenRoughnessMap:ee,specularMap:ne,specularColorMap:fe,specularIntensityMap:C,transmission:Le,transmissionMap:te,thicknessMap:Q,gradientMap:ye,opaque:_.transparent===!1&&_.blending===va&&_.alphaToCoverage===!1,alphaMap:pe,alphaTest:N,alphaHash:$,combine:_.combine,mapUv:Ve&&p(_.map.channel),aoMapUv:ve&&p(_.aoMap.channel),lightMapUv:_e&&p(_.lightMap.channel),bumpMapUv:ce&&p(_.bumpMap.channel),normalMapUv:Me&&p(_.normalMap.channel),displacementMapUv:qe&&p(_.displacementMap.channel),emissiveMapUv:Be&&p(_.emissiveMap.channel),metalnessMapUv:Qe&&p(_.metalnessMap.channel),roughnessMapUv:je&&p(_.roughnessMap.channel),anisotropyMapUv:We&&p(_.anisotropyMap.channel),clearcoatMapUv:b&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(_.sheenRoughnessMap.channel),specularMapUv:ne&&p(_.specularMap.channel),specularColorMapUv:fe&&p(_.specularColorMap.channel),specularIntensityMapUv:C&&p(_.specularIntensityMap.channel),transmissionMapUv:te&&p(_.transmissionMap.channel),thicknessMapUv:Q&&p(_.thicknessMap.channel),alphaMapUv:pe&&p(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Me||rt),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Ve||pe),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ue,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:k.filter(de=>de.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:B,decodeVideoTexture:Ve&&_.map.isVideoTexture===!0&&at.getTransfer(_.map.colorSpace)===mt,decodeVideoTextureEmissive:Be&&_.emissiveMap.isVideoTexture===!0&&at.getTransfer(_.emissiveMap.colorSpace)===mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Vn,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:se&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&_.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function y(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)M.push(P),M.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(v(M,_),d(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function v(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function d(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function m(_){const M=f[_.type];let P;if(M){const R=Ii[M];P=Ya.clone(R.uniforms)}else P=_.uniforms;return P}function x(_,M){let P=c.get(M);return P!==void 0?++P.usedTimes:(P=new PR(n,M,_,r),u.push(P),c.set(M,P)),P}function S(_){if(--_.usedTimes===0){const M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:m,acquireProgram:x,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:T}}function FR(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function OR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Cg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,g,y,v,d){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:p,material:g,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:v,group:d},n[e]=m):(m.id=f.id,m.object=f,m.geometry=p,m.material=g,m.materialVariant=o(f),m.groupOrder=y,m.renderOrder=f.renderOrder,m.z=v,m.group=d),e++,m}function l(f,p,g,y,v,d,m){m.reversedDepth===!0&&(v=-v);const x=a(f,p,g,y,v,d);g.transmission>0?i.push(x):g.transparent===!0?r.push(x):t.push(x)}function u(f,p,g,y,v,d){const m=a(f,p,g,y,v,d);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function c(f,p){t.length>1&&t.sort(f||OR),i.length>1&&i.sort(p||Cg),r.length>1&&r.sort(p||Cg)}function h(){for(let f=e,p=n.length;f<p;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function kR(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Pg,n.set(i,[o])):r>=s.length?(o=new Pg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function BR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new De};break;case"SpotLight":t={position:new F,direction:new F,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function zR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let HR=0;function GR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function VR(n){const e=new BR,t=zR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new F);const r=new F,s=new xt,o=new xt;function a(u){let c=0,h=0,f=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,g=0,y=0,v=0,d=0,m=0,x=0,S=0,A=0,T=0,_=0,M=0,P=0,R=0;u.sort(GR);for(let k=0,G=u.length;k<G;k++){const I=u[k],V=I.color,J=I.intensity,z=I.distance;let H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===gs?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)c+=V.r*J,h+=V.g*J,f+=V.b*J;else if(I.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(I.sh.coefficients[O],J);R++}else if(I.isSunLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Y=I.shadow,K=t.get(I);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=H;const ue=Y.getViewportCount();for(let ze=0;ze<ue;ze++)i.sunShadowMatrix[y+ze]=Y.getMatrix(ze),i.sunShadowCascade[y+ze]=Y._cascadeData[ze];y+=ue,g++}i.sun[p]=O,p++}else if(I.isDirectionalLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Y=I.shadow,K=t.get(I);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.directionalShadow[v]=K,i.directionalShadowMap[v]=H,i.directionalShadowMatrix[v]=I.shadow.matrix,A++}i.directional[v]=O,v++}else if(I.isSpotLight){const O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(V).multiplyScalar(J),O.distance=z,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,i.spot[m]=O;const Y=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,Y.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[m]=Y.matrix,I.castShadow){const K=t.get(I);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.spotShadow[m]=K,i.spotShadowMap[m]=H,_++}m++}else if(I.isRectAreaLight){const O=e.get(I);O.color.copy(V).multiplyScalar(J),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=O,x++}else if(I.isPointLight){const O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){const Y=I.shadow,K=t.get(I);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,K.shadowCameraNear=Y.camera.near,K.shadowCameraFar=Y.camera.far,i.pointShadow[d]=K,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=I.shadow.matrix,T++}i.point[d]=O,d++}else if(I.isHemisphereLight){const O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(J),O.groundColor.copy(I.groundColor).multiplyScalar(J),i.hemi[S]=O,S++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const L=i.hash;(L.sunLength!==p||L.directionalLength!==v||L.pointLength!==d||L.spotLength!==m||L.rectAreaLength!==x||L.hemiLength!==S||L.numSunShadows!==g||L.numDirectionalShadows!==A||L.numPointShadows!==T||L.numSpotShadows!==_||L.numSpotMaps!==M||L.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=v,i.spot.length=m,i.rectArea.length=x,i.point.length=d,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,L.sunLength=p,L.directionalLength=v,L.pointLength=d,L.spotLength=m,L.rectAreaLength=x,L.hemiLength=S,L.numSunShadows=g,L.numDirectionalShadows=A,L.numPointShadows=T,L.numSpotShadows=_,L.numSpotMaps=M,L.numLightProbes=R,i.version=HR++)}function l(u,c){let h=0,f=0,p=0,g=0,y=0,v=0;const d=c.matrixWorldInverse;for(let m=0,x=u.length;m<x;m++){const S=u[m];if(S.isSunLight){const A=i.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(d),h++}else if(S.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),f++}else if(S.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(d),g++}else if(S.isRectAreaLight){const A=i.rectArea[y];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),o.identity(),s.copy(S.matrixWorld),s.premultiply(d),o.extractRotation(s),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){const A=i.point[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){const A=i.hemi[v];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function Lg(n){const e=new VR(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function WR(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Lg(n),e.set(r,[a])):s>=o.length?(a=new Lg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const XR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qR=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,YR=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],$R=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ng=new xt,Xo=new F,Uh=new F;function KR(n,e,t){let i=new Va;const r=new ae,s=new ae,o=new Nt,a=new aw,l=new lw,u={},c=t.maxTextureSize,h={[Gr]:Tn,[Tn]:Gr,[Vn]:Vn},f=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:XR,fragmentShader:qR}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Xt;g.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Tt(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let d=this.type;this.render=function(T,_,M){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===Ex&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xu);const P=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(cs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=d!==this.type;G&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=T.length;I<V;I++){const J=T[I],z=J.shadow;if(z===void 0){$e("WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const H=z.getFrameExtents();r.multiply(H),s.copy(z.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/H.x),r.x=s.x*H.x,z.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/H.y),r.y=s.y*H.y,z.mapSize.y=s.y));const O=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||G===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===na){if(J.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new bn(r.x,r.y,{format:gs,type:An,minFilter:In,magFilter:In,generateMipmaps:!1}),z.map.texture.name=J.name+".shadowMap",z.map.depthTexture=new vo(r.x,r.y,Mi),z.map.depthTexture.name=J.name+".shadowMapDepth",z.map.depthTexture.format=Vr,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn}else J.isPointLight?(z.map=new nm(r.x),z.map.depthTexture=new Yx(r.x,Hi)):(z.map=new bn(r.x,r.y),z.map.depthTexture=new vo(r.x,r.y,Hi)),z.map.depthTexture.name=J.name+".shadowMap",z.map.depthTexture.format=Vr,this.type===xu?(z.map.depthTexture.compareFunction=O?Dx:Ix,z.map.depthTexture.minFilter=In,z.map.depthTexture.magFilter=In):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();J.isPointLight!==!0&&z.updateMatrices(J,M);const K=z.camera.layers.mask&4294967294?z.camera.layers:M.layers;for(let ue=0;ue<Y;ue++){const ze=z.getCamera(ue);if(J.isPointLight){const j=z.camera,me=z.matrix,Re=J.distance||j.far;Re!==j.far&&(j.far=Re,j.updateProjectionMatrix()),Xo.setFromMatrixPosition(J.matrixWorld),j.position.copy(Xo),Uh.copy(j.position),Uh.add(YR[ue]),j.up.copy($R[ue]),j.lookAt(Uh),j.updateMatrixWorld(),me.makeTranslation(-Xo.x,-Xo.y,-Xo.z),Ng.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ng,j.coordinateSystem,j.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,ue),n.clear();else{ue===0&&(n.setRenderTarget(z.map),n.clear());const j=z.getViewport(ue);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),k.viewport(o)}i=z.getFrustum(ue),S(_,M,ze,J,K,this.type)}z.isPointLightShadow!==!0&&this.type===na&&m(z,M),z.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(P,R,L)};function m(T,_){const M=e.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new bn(r.x,r.y,{format:gs,type:An}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,M,f,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,M,p,y,null)}function x(T,_,M,P){let R=null;const L=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)R=L;else if(R=M.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const k=R.uuid,G=_.uuid;let I=u[k];I===void 0&&(I={},u[k]=I);let V=I[G];V===void 0&&(V=R.clone(),I[G]=V,_.addEventListener("dispose",A)),R=V}if(R.visible=_.visible,R.wireframe=_.wireframe,P===na?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const k=n.properties.get(R);k.light=M}return R}function S(T,_,M,P,R,L){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===na)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const I=e.update(T),V=T.material;if(Array.isArray(V)){const J=I.groups;for(let z=0,H=J.length;z<H;z++){const O=J[z],Y=V[O.materialIndex];if(Y&&Y.visible){const K=x(T,Y,P,L);T.onBeforeShadow(n,T,_,M,I,K,O),n.renderBufferDirect(M,null,I,K,T,O),T.onAfterShadow(n,T,_,M,I,K,O)}}}else if(V.visible){const J=x(T,V,P,L);T.onBeforeShadow(n,T,_,M,I,J,null),n.renderBufferDirect(M,null,I,J,T,null),T.onAfterShadow(n,T,_,M,I,J,null)}}const G=T.children;for(let I=0,V=G.length;I<V;I++)S(G[I],_,M,P,R,L)}function A(T){T.target.removeEventListener("dispose",A);for(const M in u){const P=u[M],R=T.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function ZR(n,e){function t(){let C=!1;const te=new Nt;let Q=null;const ye=new Nt(0,0,0,0);return{setMask:function(pe){Q!==pe&&!C&&(n.colorMask(pe,pe,pe,pe),Q=pe)},setLocked:function(pe){C=pe},setClear:function(pe,N,$,se,B){B===!0&&(pe*=se,N*=se,$*=se),te.set(pe,N,$,se),ye.equals(te)===!1&&(n.clearColor(pe,N,$,se),ye.copy(te))},reset:function(){C=!1,Q=null,ye.set(-1,0,0,0)}}}function i(){let C=!1,te=!1,Q=null,ye=null,pe=null;return{setReversed:function(N){if(te!==N){const $=e.get("EXT_clip_control");N?$.clipControlEXT($.LOWER_LEFT_EXT,$.ZERO_TO_ONE_EXT):$.clipControlEXT($.LOWER_LEFT_EXT,$.NEGATIVE_ONE_TO_ONE_EXT),te=N;const se=pe;pe=null,this.setClear(se)}},getReversed:function(){return te},setTest:function(N){N?Se(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(N){Q!==N&&!C&&(n.depthMask(N),Q=N)},setFunc:function(N){if(te&&(N=Y1[N]),ye!==N){switch(N){case Vf:n.depthFunc(n.NEVER);break;case Wf:n.depthFunc(n.ALWAYS);break;case Ju:n.depthFunc(n.LESS);break;case ka:n.depthFunc(n.LEQUAL);break;case Xf:n.depthFunc(n.EQUAL);break;case qf:n.depthFunc(n.GEQUAL);break;case Yf:n.depthFunc(n.GREATER);break;case $f:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=N}},setLocked:function(N){C=N},setClear:function(N){pe!==N&&(pe=N,te&&(N=1-N),n.clearDepth(N))},reset:function(){C=!1,Q=null,ye=null,pe=null,te=!1}}}function r(){let C=!1,te=null,Q=null,ye=null,pe=null,N=null,$=null,se=null,B=null;return{setTest:function(le){C||(le?Se(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(le){te!==le&&!C&&(n.stencilMask(le),te=le)},setFunc:function(le,Ue,de){(Q!==le||ye!==Ue||pe!==de)&&(n.stencilFunc(le,Ue,de),Q=le,ye=Ue,pe=de)},setOp:function(le,Ue,de){(N!==le||$!==Ue||se!==de)&&(n.stencilOp(le,Ue,de),N=le,$=Ue,se=de)},setLocked:function(le){C=le},setClear:function(le){B!==le&&(n.clearStencil(le),B=le)},reset:function(){C=!1,te=null,Q=null,ye=null,pe=null,N=null,$=null,se=null,B=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},f={},p=new WeakMap,g=[],y=null,v=!1,d=null,m=null,x=null,S=null,A=null,T=null,_=null,M=new De(0,0,0),P=0,R=!1,L=null,k=null,G=null,I=null,V=null;const J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,H=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=H>=1):O.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=H>=2);let Y=null,K={};const ue=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),j=new Nt().fromArray(ue),me=new Nt().fromArray(ze);function Re(C,te,Q,ye){const pe=new Uint8Array(4),N=n.createTexture();n.bindTexture(C,N),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $=0;$<Q;$++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(te+$,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return N}const we={};we[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(n.DEPTH_TEST),o.setFunc(ka),ce(!1),Me(A0),Se(n.CULL_FACE),ve(cs);function Se(C){c[C]!==!0&&(n.enable(C),c[C]=!0)}function He(C){c[C]!==!1&&(n.disable(C),c[C]=!1)}function dt(C,te){return f[C]!==te?(n.bindFramebuffer(C,te),f[C]=te,C===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=te),C===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Ve(C,te){let Q=g,ye=!1;if(C){Q=p.get(te),Q===void 0&&(Q=[],p.set(te,Q));const pe=C.textures;if(Q.length!==pe.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let N=0,$=pe.length;N<$;N++)Q[N]=n.COLOR_ATTACHMENT0+N;Q.length=pe.length,ye=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ye=!0);ye&&n.drawBuffers(Q)}function Je(C){return y!==C?(n.useProgram(C),y=C,!0):!1}const Xe={[Os]:n.FUNC_ADD,[m1]:n.FUNC_SUBTRACT,[g1]:n.FUNC_REVERSE_SUBTRACT};Xe[v1]=n.MIN,Xe[_1]=n.MAX;const re={[x1]:n.ZERO,[y1]:n.ONE,[S1]:n.SRC_COLOR,[wx]:n.SRC_ALPHA,[b1]:n.SRC_ALPHA_SATURATE,[T1]:n.DST_COLOR,[E1]:n.DST_ALPHA,[M1]:n.ONE_MINUS_SRC_COLOR,[Tx]:n.ONE_MINUS_SRC_ALPHA,[A1]:n.ONE_MINUS_DST_COLOR,[w1]:n.ONE_MINUS_DST_ALPHA,[R1]:n.CONSTANT_COLOR,[C1]:n.ONE_MINUS_CONSTANT_COLOR,[P1]:n.CONSTANT_ALPHA,[L1]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(C,te,Q,ye,pe,N,$,se,B,le){if(C===cs){v===!0&&(He(n.BLEND),v=!1);return}if(v===!1&&(Se(n.BLEND),v=!0),C!==p1){if(C!==d||le!==R){if((m!==Os||A!==Os)&&(n.blendEquation(n.FUNC_ADD),m=Os,A=Os),le)switch(C){case va:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zu:n.blendFunc(n.ONE,n.ONE);break;case b0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case R0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ht("WebGLState: Invalid blending: ",C);break}else switch(C){case va:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case b0:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case R0:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",C);break}x=null,S=null,T=null,_=null,M.set(0,0,0),P=0,d=C,R=le}return}pe=pe||te,N=N||Q,$=$||ye,(te!==m||pe!==A)&&(n.blendEquationSeparate(Xe[te],Xe[pe]),m=te,A=pe),(Q!==x||ye!==S||N!==T||$!==_)&&(n.blendFuncSeparate(re[Q],re[ye],re[N],re[$]),x=Q,S=ye,T=N,_=$),(se.equals(M)===!1||B!==P)&&(n.blendColor(se.r,se.g,se.b,B),M.copy(se),P=B),d=C,R=!1}function _e(C,te){C.side===Vn?He(n.CULL_FACE):Se(n.CULL_FACE);let Q=C.side===Tn;te&&(Q=!Q),ce(Q),C.blending===va&&C.transparent===!1?ve(cs):ve(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),s.setMask(C.colorWrite);const ye=C.stencilWrite;a.setTest(ye),ye&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Be(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(C){L!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),L=C)}function Me(C){C!==f1?(Se(n.CULL_FACE),C!==k&&(C===A0?n.cullFace(n.BACK):C===d1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),k=C}function qe(C){C!==G&&(z&&n.lineWidth(C),G=C)}function Be(C,te,Q){C?(Se(n.POLYGON_OFFSET_FILL),(I!==te||V!==Q)&&(I=te,V=Q,o.getReversed()&&(te=-te,Q=-Q),n.polygonOffset(te,Q))):He(n.POLYGON_OFFSET_FILL)}function Qe(C){C?Se(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function je(C){C===void 0&&(C=n.TEXTURE0+J-1),Y!==C&&(n.activeTexture(C),Y=C)}function rt(C,te,Q){Q===void 0&&(Y===null?Q=n.TEXTURE0+J-1:Q=Y);let ye=K[Q];ye===void 0&&(ye={type:void 0,texture:void 0},K[Q]=ye),(ye.type!==C||ye.texture!==te)&&(Y!==Q&&(n.activeTexture(Q),Y=Q),n.bindTexture(C,te||we[C]),ye.type=C,ye.texture=te)}function U(){const C=K[Y];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Ct(){try{n.compressedTexImage2D(...arguments)}catch(C){ht("WebGLState:",C)}}function Ye(){try{n.compressedTexImage3D(...arguments)}catch(C){ht("WebGLState:",C)}}function pt(){try{n.texSubImage2D(...arguments)}catch(C){ht("WebGLState:",C)}}function Ee(){try{n.texSubImage3D(...arguments)}catch(C){ht("WebGLState:",C)}}function vt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){ht("WebGLState:",C)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(C){ht("WebGLState:",C)}}function We(){try{n.texStorage2D(...arguments)}catch(C){ht("WebGLState:",C)}}function b(){try{n.texStorage3D(...arguments)}catch(C){ht("WebGLState:",C)}}function E(){try{n.texImage2D(...arguments)}catch(C){ht("WebGLState:",C)}}function W(){try{n.texImage3D(...arguments)}catch(C){ht("WebGLState:",C)}}function oe(C){return h[C]!==void 0?h[C]:n.getParameter(C)}function ie(C,te){h[C]!==te&&(n.pixelStorei(C,te),h[C]=te)}function ge(C){j.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),j.copy(C))}function xe(C){me.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),me.copy(C))}function ee(C,te){let Q=u.get(te);Q===void 0&&(Q=new WeakMap,u.set(te,Q));let ye=Q.get(C);ye===void 0&&(ye=n.getUniformBlockIndex(te,C.name),n.uniformBlockBinding(te,ye,ye),Q.set(C,ye))}function ne(C,te,Q){const pe=u.get(te).get(C);l[pe]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,Q),l[pe]=Q)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},Y=null,K={},f={},l={},p=new WeakMap,g=[],y=null,v=!1,d=null,m=null,x=null,S=null,A=null,T=null,_=null,M=new De(0,0,0),P=0,R=!1,L=null,k=null,G=null,I=null,V=null,j.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Se,disable:He,bindFramebuffer:dt,drawBuffers:Ve,useProgram:Je,setBlending:ve,setMaterial:_e,setFlipSided:ce,setCullFace:Me,setLineWidth:qe,setPolygonOffset:Be,setScissorTest:Qe,activeTexture:je,bindTexture:rt,unbindTexture:U,compressedTexImage2D:Ct,compressedTexImage3D:Ye,texImage2D:E,texImage3D:W,pixelStorei:ie,getParameter:oe,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:We,texStorage3D:b,texSubImage2D:pt,texSubImage3D:Ee,compressedTexSubImage2D:vt,compressedTexSubImage3D:Le,scissor:ge,viewport:xe,reset:fe}}function JR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ae,c=new WeakMap,h=new Set;let f;const p=new WeakMap,g=new Set,y=new FinalizationRegistry(b=>g.delete(b));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(b,E){return v?new OffscreenCanvas(b,E):ic("canvas")}function m(b,E,W){let oe=1;const ie=We(b);if((ie.width>W||ie.height>W)&&(oe=W/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const ge=Math.floor(oe*ie.width),xe=Math.floor(oe*ie.height);f===void 0&&(f=d(ge,xe));const ee=E?d(ge,xe):f;return ee.width=ge,ee.height=xe,ee.getContext("2d").drawImage(b,0,0,ge,xe),$e("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ge+"x"+xe+")."),ee}else return"data"in b&&$e("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),b;return b}function x(b){return b.generateMipmaps}function S(b){n.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(b,E,W,oe,ie,ge=!1){if(b!==null){if(n[b]!==void 0)return n[b];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let xe;oe&&(xe=e.get("EXT_texture_norm16"),xe||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=E;if(E===n.RED&&(W===n.FLOAT&&(ee=n.R32F),W===n.HALF_FLOAT&&(ee=n.R16F),W===n.UNSIGNED_BYTE&&(ee=n.R8),W===n.UNSIGNED_SHORT&&xe&&(ee=xe.R16_EXT),W===n.SHORT&&xe&&(ee=xe.R16_SNORM_EXT)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.R8UI),W===n.UNSIGNED_SHORT&&(ee=n.R16UI),W===n.UNSIGNED_INT&&(ee=n.R32UI),W===n.BYTE&&(ee=n.R8I),W===n.SHORT&&(ee=n.R16I),W===n.INT&&(ee=n.R32I)),E===n.RG&&(W===n.FLOAT&&(ee=n.RG32F),W===n.HALF_FLOAT&&(ee=n.RG16F),W===n.UNSIGNED_BYTE&&(ee=n.RG8),W===n.UNSIGNED_SHORT&&xe&&(ee=xe.RG16_EXT),W===n.SHORT&&xe&&(ee=xe.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RG8UI),W===n.UNSIGNED_SHORT&&(ee=n.RG16UI),W===n.UNSIGNED_INT&&(ee=n.RG32UI),W===n.BYTE&&(ee=n.RG8I),W===n.SHORT&&(ee=n.RG16I),W===n.INT&&(ee=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),W===n.UNSIGNED_INT&&(ee=n.RGB32UI),W===n.BYTE&&(ee=n.RGB8I),W===n.SHORT&&(ee=n.RGB16I),W===n.INT&&(ee=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),W===n.UNSIGNED_INT&&(ee=n.RGBA32UI),W===n.BYTE&&(ee=n.RGBA8I),W===n.SHORT&&(ee=n.RGBA16I),W===n.INT&&(ee=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_SHORT&&xe&&(ee=xe.RGB16_EXT),W===n.SHORT&&xe&&(ee=xe.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),E===n.RGBA){const ne=ge?tc:at.getTransfer(ie);W===n.FLOAT&&(ee=n.RGBA32F),W===n.HALF_FLOAT&&(ee=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ee=ne===mt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&xe&&(ee=xe.RGBA16_EXT),W===n.SHORT&&xe&&(ee=xe.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(b,E){let W;return b?E===null||E===Hi||E===mo?W=n.DEPTH24_STENCIL8:E===Mi?W=n.DEPTH32F_STENCIL8:E===Ha&&(W=n.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Hi||E===mo?W=n.DEPTH_COMPONENT24:E===Mi?W=n.DEPTH_COMPONENT32F:E===Ha&&(W=n.DEPTH_COMPONENT16),W}function M(b,E){return x(b)===!0||b.isFramebufferTexture&&b.minFilter!==rn&&b.minFilter!==In?Math.log2(Math.max(E.width,E.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?E.mipmaps.length:1}function P(b){const E=new WeakRef(b);i.get(b).__ref=E,g.add(E),y.register(b,E,E)}function R(b){const E=i.get(b).__ref;E!==void 0&&(g.delete(E),y.unregister(E))}function L(b){G(b.target)}function k(b){I(b.target)}function G(b){b.removeEventListener("dispose",L),R(b),J(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&h.delete(b)}function I(b){b.removeEventListener("dispose",k),R(b),H(b)}function V(){for(const b of g){const E=b.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):G(E))}g.clear(),h.clear()}function J(b){const E=i.get(b);if(E.__webglInit===void 0)return;const W=b.source,oe=p.get(W);if(oe){const ie=oe[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&z(b),Object.keys(oe).length===0&&p.delete(W)}i.remove(b)}function z(b){const E=i.get(b);n.deleteTexture(E.__webglTexture);const W=b.source,oe=p.get(W);delete oe[E.__cacheKey],o.memory.textures--}function H(b){const E=i.get(b);E.__depthDisposeCallback&&E.__depthDisposeCallback();const W=b.depthTexture;if(W&&W.renderTarget===b&&G(W),b.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let ge=0;ge<E.__webglFramebuffer[ie].length;ge++)n.deleteFramebuffer(E.__webglFramebuffer[ie][ge]);else n.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)n.deleteFramebuffer(E.__webglFramebuffer[ie]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const oe=b.textures;for(let ie=0,ge=oe.length;ie<ge;ie++){const xe=i.get(oe[ie]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(oe[ie])}i.remove(b)}let O=0;function Y(){O=0}function K(){return O}function ue(b){O=b}function ze(){const b=O;return b>=r.maxTextures&&$e("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,b}function j(b){const E=[];return E.push(b.wrapS),E.push(b.wrapT),E.push(b.wrapR||0),E.push(b.magFilter),E.push(b.minFilter),E.push(b.anisotropy),E.push(b.internalFormat),E.push(b.format),E.push(b.type),E.push(b.generateMipmaps),E.push(b.mipmapsAutoUpdate),E.push(b.premultiplyAlpha),E.push(b.flipY),E.push(b.unpackAlignment),E.push(b.colorSpace),E.join()}function me(b,E){const W=i.get(b);if(b.isVideoTexture&&vt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&W.__version!==b.version){const oe=b.image;if(oe===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(W,b,E);return}}else b.isExternalTexture&&(W.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function Re(b,E){const W=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&W.__version!==b.version){_e(W,b,E);return}else b.isExternalTexture&&(W.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function we(b,E){const W=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&W.__version!==b.version){_e(W,b,E);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function Se(b,E){const W=i.get(b);if(b.version>0&&W.__version!==b.version){ce(W,b,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}const He={[za]:n.REPEAT,[nr]:n.CLAMP_TO_EDGE,[Kf]:n.MIRRORED_REPEAT},dt={[rn]:n.NEAREST,[D1]:n.NEAREST_MIPMAP_NEAREST,[xl]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[oh]:n.LINEAR_MIPMAP_NEAREST,[Pr]:n.LINEAR_MIPMAP_LINEAR},Ve={[k1]:n.NEVER,[Ux]:n.ALWAYS,[B1]:n.LESS,[Ix]:n.LEQUAL,[z1]:n.EQUAL,[Dx]:n.GEQUAL,[H1]:n.GREATER,[G1]:n.NOTEQUAL};function Je(b,E){if(E.type===Mi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===In||E.magFilter===oh||E.magFilter===xl||E.magFilter===Pr||E.minFilter===In||E.minFilter===oh||E.minFilter===xl||E.minFilter===Pr)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,He[E.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,He[E.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,He[E.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,dt[E.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,dt[E.minFilter]),E.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,Ve[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===rn||E.minFilter!==xl&&E.minFilter!==Pr||E.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Xe(b,E){let W=!1;b.__webglInit===void 0&&(b.__webglInit=!0,E.addEventListener("dispose",L),P(E));const oe=E.source;let ie=p.get(oe);ie===void 0&&(ie={},p.set(oe,ie));const ge=j(E);if(ge!==b.__cacheKey){ie[ge]===void 0&&(ie[ge]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[ge].usedTimes++;const xe=ie[b.__cacheKey];xe!==void 0&&(ie[b.__cacheKey].usedTimes--,xe.usedTimes===0&&z(E)),b.__cacheKey=ge,b.__webglTexture=ie[ge].texture}return W}function re(b,E,W){return Math.floor(Math.floor(b/W)/E)}function ve(b,E,W,oe){const ge=b.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,oe,E.data);else{ge.sort((C,te)=>C.start-te.start);let xe=0;for(let C=1;C<ge.length;C++){const te=ge[xe],Q=ge[C],ye=te.start+te.count,pe=re(Q.start,E.width,4),N=re(te.start,E.width,4);Q.start<=ye+1&&pe===N&&re(Q.start+Q.count-1,E.width,4)===pe?te.count=Math.max(te.count,Q.start+Q.count-te.start):(++xe,ge[xe]=Q)}ge.length=xe+1;const ee=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let C=0,te=ge.length;C<te;C++){const Q=ge[C],ye=Math.floor(Q.start/4),pe=Math.ceil(Q.count/4),N=ye%E.width,$=Math.floor(ye/E.width),se=pe,B=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,N),t.pixelStorei(n.UNPACK_SKIP_ROWS,$),t.texSubImage2D(n.TEXTURE_2D,0,N,$,se,B,W,oe,E.data)}b.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function _e(b,E,W){let oe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=n.TEXTURE_3D);const ie=Xe(b,E),ge=E.source;t.bindTexture(oe,b.__webglTexture,n.TEXTURE0+W);const xe=i.get(ge);if(ge.version!==xe.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const B=at.getPrimaries(at.workingColorSpace),le=E.colorSpace===ji?null:at.getPrimaries(E.colorSpace),Ue=E.colorSpace===ji||B===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ne=m(E.image,!1,r.maxTextureSize);ne=Le(E,ne);const fe=s.convert(E.format,E.colorSpace),C=s.convert(E.type);let te=T(E.internalFormat,fe,C,E.normalized,E.colorSpace,E.isVideoTexture);Je(oe,E);let Q;const ye=E.mipmaps,pe=E.isVideoTexture!==!0,N=xe.__version===void 0||ie===!0,$=ge.dataReady,se=M(E,ne);if(E.isDepthTexture)te=_(E.format===Lr,E.type),N&&(pe?t.texStorage2D(n.TEXTURE_2D,1,te,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,te,ne.width,ne.height,0,fe,C,null));else if(E.isDataTexture)if(ye.length>0){pe&&N&&t.texStorage2D(n.TEXTURE_2D,se,te,ye[0].width,ye[0].height);for(let B=0,le=ye.length;B<le;B++)Q=ye[B],pe?$&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,Q.width,Q.height,fe,C,Q.data):t.texImage2D(n.TEXTURE_2D,B,te,Q.width,Q.height,0,fe,C,Q.data);E.generateMipmaps=!1}else pe?(N&&t.texStorage2D(n.TEXTURE_2D,se,te,ne.width,ne.height),$&&ve(E,ne,fe,C)):t.texImage2D(n.TEXTURE_2D,0,te,ne.width,ne.height,0,fe,C,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pe&&N&&t.texStorage3D(n.TEXTURE_2D_ARRAY,se,te,ye[0].width,ye[0].height,ne.depth);for(let B=0,le=ye.length;B<le;B++)if(Q=ye[B],E.format!==Oi)if(fe!==null)if(pe){if($)if(E.layerUpdates.size>0){const Ue=hg(Q.width,Q.height,E.format,E.type);for(const de of E.layerUpdates){const et=Q.data.subarray(de*Ue/Q.data.BYTES_PER_ELEMENT,(de+1)*Ue/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,de,Q.width,Q.height,1,fe,et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,0,Q.width,Q.height,ne.depth,fe,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,B,te,Q.width,Q.height,ne.depth,0,Q.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,0,Q.width,Q.height,ne.depth,fe,C,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,B,te,Q.width,Q.height,ne.depth,0,fe,C,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{pe&&N&&t.texStorage2D(n.TEXTURE_2D,se,te,ye[0].width,ye[0].height);for(let B=0,le=ye.length;B<le;B++)Q=ye[B],E.format!==Oi?fe!==null?pe?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,B,0,0,Q.width,Q.height,fe,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,B,te,Q.width,Q.height,0,Q.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?$&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,Q.width,Q.height,fe,C,Q.data):t.texImage2D(n.TEXTURE_2D,B,te,Q.width,Q.height,0,fe,C,Q.data)}else if(E.isDataArrayTexture)if(pe){if(N&&t.texStorage3D(n.TEXTURE_2D_ARRAY,se,te,ne.width,ne.height,ne.depth),$)if(E.layerUpdates.size>0){const B=hg(ne.width,ne.height,E.format,E.type);for(const le of E.layerUpdates){const Ue=ne.data.subarray(le*B/ne.data.BYTES_PER_ELEMENT,(le+1)*B/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,ne.width,ne.height,1,fe,C,Ue)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,fe,C,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ne.width,ne.height,ne.depth,0,fe,C,ne.data);else if(E.isData3DTexture)pe?(N&&t.texStorage3D(n.TEXTURE_3D,se,te,ne.width,ne.height,ne.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,fe,C,ne.data)):t.texImage3D(n.TEXTURE_3D,0,te,ne.width,ne.height,ne.depth,0,fe,C,ne.data);else if(E.isFramebufferTexture){if(N)if(pe)t.texStorage2D(n.TEXTURE_2D,se,te,ne.width,ne.height);else{let B=ne.width,le=ne.height;for(let Ue=0;Ue<se;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,te,B,le,0,fe,C,null),B>>=1,le>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){const B=n.canvas;if(B.hasAttribute("layoutsubtree")||B.setAttribute("layoutsubtree","true"),ne.parentNode!==B){B.appendChild(ne),h.add(E),B.onpaint=le=>{const Ue=le.changedElements;for(const de of h)Ue.includes(de.image)&&(de.needsUpdate=!0)},B.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ne);else{const Ue=n.RGBA,de=n.RGBA,et=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ue,de,et,ne)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ye.length>0){if(pe&&N){const B=We(ye[0]);t.texStorage2D(n.TEXTURE_2D,se,te,B.width,B.height)}for(let B=0,le=ye.length;B<le;B++)Q=ye[B],pe?$&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,fe,C,Q):t.texImage2D(n.TEXTURE_2D,B,te,fe,C,Q);E.generateMipmaps=!1}else if(pe){if(N){const B=We(ne);t.texStorage2D(n.TEXTURE_2D,se,te,B.width,B.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,C,ne)}else t.texImage2D(n.TEXTURE_2D,0,te,fe,C,ne);x(E)&&E.mipmapsAutoUpdate===!0&&S(oe),xe.__version=ge.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function ce(b,E,W){if(E.image.length!==6)return;const oe=Xe(b,E),ie=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+W);const ge=i.get(ie);if(ie.version!==ge.__version||oe===!0){t.activeTexture(n.TEXTURE0+W);const xe=at.getPrimaries(at.workingColorSpace),ee=E.colorSpace===ji?null:at.getPrimaries(E.colorSpace),ne=E.colorSpace===ji||xe===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const fe=E.isCompressedTexture||E.image[0].isCompressedTexture,C=E.image[0]&&E.image[0].isDataTexture,te=[];for(let de=0;de<6;de++)!fe&&!C?te[de]=m(E.image[de],!0,r.maxCubemapSize):te[de]=C?E.image[de].image:E.image[de],te[de]=Le(E,te[de]);const Q=te[0],ye=s.convert(E.format,E.colorSpace),pe=s.convert(E.type);let N=T(E.internalFormat,ye,pe,E.normalized,E.colorSpace);const $=E.isVideoTexture!==!0,se=ge.__version===void 0||oe===!0,B=ie.dataReady;let le=M(E,Q);Je(n.TEXTURE_CUBE_MAP,E);let Ue;if(E.isDepthTexture){if(N=_(E.format===Lr,E.type),se)if($)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,N,Q.width,Q.height);else for(let de=0;de<6;de++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,N,Q.width,Q.height,0,ye,pe,null)}else if(fe){$&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,le,N,Q.width,Q.height);for(let de=0;de<6;de++){Ue=te[de].mipmaps;for(let et=0;et<Ue.length;et++){const St=Ue[et];E.format!==Oi?ye!==null?$?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et,0,0,St.width,St.height,ye,St.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et,N,St.width,St.height,0,St.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et,0,0,St.width,St.height,ye,pe,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et,N,St.width,St.height,0,ye,pe,St.data)}}}else{if(Ue=E.mipmaps,$&&se){Ue.length>0&&le++;const de=We(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,le,N,de.width,de.height)}for(let de=0;de<6;de++)if(C){$?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,te[de].width,te[de].height,ye,pe,te[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,N,te[de].width,te[de].height,0,ye,pe,te[de].data);for(let et=0;et<Ue.length;et++){const bt=Ue[et].image[de].image;$?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et+1,0,0,bt.width,bt.height,ye,pe,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et+1,N,bt.width,bt.height,0,ye,pe,bt.data)}}else{$?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ye,pe,te[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,N,ye,pe,te[de]);for(let et=0;et<Ue.length;et++){const St=Ue[et];$?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et+1,0,0,ye,pe,St.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et+1,N,ye,pe,St.image[de])}}}x(E)&&E.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ge.__version=ie.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function Me(b,E,W,oe,ie,ge){const xe=s.convert(W.format,W.colorSpace),ee=s.convert(W.type),ne=T(W.internalFormat,xe,ee,W.normalized,W.colorSpace),fe=i.get(E),C=i.get(W);if(C.__renderTarget=E,!fe.__hasExternalTextures){const te=Math.max(1,E.width>>ge),Q=Math.max(1,E.height>>ge);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ge,ne,te,Q,E.depth,0,xe,ee,null):t.texImage2D(ie,ge,ne,te,Q,0,xe,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),Ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ie,C.__webglTexture,0,pt(E)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ie,C.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(b,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,b),E.depthBuffer){const oe=E.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,ge=_(E.stencilBuffer,ie),xe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ee(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(E),ge,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(E),ge,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ge,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,b)}else{const oe=E.textures;for(let ie=0;ie<oe.length;ie++){const ge=oe[ie],xe=s.convert(ge.format,ge.colorSpace),ee=s.convert(ge.type),ne=T(ge.internalFormat,xe,ee,ge.normalized,ge.colorSpace);Ee(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(E),ne,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(E),ne,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ne,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(b,E,W){const oe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(E.depthTexture);ie.__renderTarget=E;const ge=oe?E.depthTexture.image[0]:E.depthTexture.image;(!ie.__webglTexture||ge.width!==E.width||ge.height!==E.height)&&(ge.width=E.width,ge.height=E.height,E.depthTexture.needsUpdate=!0),oe?Se(E.depthTexture,0):me(E.depthTexture,0);const xe=ie.__webglTexture,ee=pt(E),ne=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,fe=E.depthTexture.format===Lr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Vr)Ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ne,xe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ne,xe,0);else if(E.depthTexture.format===Lr)Ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ne,xe,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ne,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(b){const E=i.get(b),W=b.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==b.depthTexture){const oe=b.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){const ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=oe}if(b.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let oe=0;oe<6;oe++)Be(E.__webglFramebuffer[oe],b,oe);else b.texture.mipmaps.length>0?Be(E.__webglFramebuffer[0],b,0):Be(E.__webglFramebuffer,b,0);else if(W){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=n.createRenderbuffer(),qe(E.__webglDepthbuffer[oe],b,!1);else{const ie=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=E.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ge)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),qe(E.__webglDepthbuffer,b,!1);else{const ie=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(b,E,W){const oe=i.get(b);E!==void 0&&Me(oe.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Qe(b)}function rt(b){const E=b.texture,W=i.get(b),oe=i.get(E);b.addEventListener("dispose",k),P(b);const ie=b.textures,ge=b.isWebGLCubeRenderTarget===!0,xe=ie.length>1;if(xe||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=E.version,o.memory.textures++),ge){W.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0){W.__webglFramebuffer[ee]=[];for(let ne=0;ne<E.mipmaps.length;ne++)W.__webglFramebuffer[ee][ne]=n.createFramebuffer()}else W.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let ee=0;ee<E.mipmaps.length;ee++)W.__webglFramebuffer[ee]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(xe)for(let ee=0,ne=ie.length;ee<ne;ee++){const fe=i.get(ie[ee]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&Ee(b)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){const ne=ie[ee];W.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);const fe=s.convert(ne.format,ne.colorSpace),C=s.convert(ne.type),te=T(ne.internalFormat,fe,C,ne.normalized,ne.colorSpace,b.isXRRenderTarget===!0),Q=pt(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,te,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(W.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),Je(n.TEXTURE_CUBE_MAP,E);for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)Me(W.__webglFramebuffer[ee][ne],b,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else Me(W.__webglFramebuffer[ee],b,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);x(E)?S(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let ee=0,ne=ie.length;ee<ne;ee++){const fe=ie[ee],C=i.get(fe);let te=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(te=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,C.__webglTexture),Je(te,fe),Me(W.__webglFramebuffer,b,fe,n.COLOR_ATTACHMENT0+ee,te,0),x(fe)&&S(te)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ee=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,oe.__webglTexture),Je(ee,E),E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)Me(W.__webglFramebuffer[ne],b,E,n.COLOR_ATTACHMENT0,ee,ne);else Me(W.__webglFramebuffer,b,E,n.COLOR_ATTACHMENT0,ee,0);x(E)?S(ee):E.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Qe(b)}function U(b){const E=b.textures;for(let W=0,oe=E.length;W<oe;W++){const ie=E[W];if(x(ie)&&ie.mipmapsAutoUpdate===!0){const ge=A(b),xe=i.get(ie).__webglTexture;t.bindTexture(ge,xe),S(ge),t.unbindTexture()}}}const Ct=[];function Ye(b){if(b.samples>0){if(Ee(b)===!1){const E=b.textures,W=b.width,oe=b.height;let ie=n.COLOR_BUFFER_BIT;const ge=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(b),ee=E.length>1;if(ee)for(let fe=0;fe<E.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let fe=0;fe<E.length;fe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);const C=i.get(E[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,W,oe,0,0,W,oe,ie,n.NEAREST),l===!0&&(Ct.length=0,Ct.push(n.COLOR_ATTACHMENT0+fe),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Ct.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let fe=0;fe<E.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);const C=i.get(E[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,C,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){const E=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function pt(b){return Math.min(r.maxSamples,b.samples)}function Ee(b){const E=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function vt(b){const E=o.render.frame;c.get(b)!==E&&(c.set(b,E),b.update())}function Le(b,E){const W=b.colorSpace,oe=b.format,ie=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||W!==ec&&W!==ji&&(at.getTransfer(W)===mt?(oe!==Oi||ie!==Wn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",W)),E}function We(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=ze,this.resetTextureUnits=Y,this.getTextureUnits=K,this.setTextureUnits=ue,this.setTexture2D=me,this.setTexture2DArray=Re,this.setTexture3D=we,this.setTextureCube=Se,this.rebindTextures=je,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Ee,this.dispose=V}function QR(n,e){function t(i,r=ji){let s;const o=at.getTransfer(r);if(i===Wn)return n.UNSIGNED_BYTE;if(i===Op)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Px)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bx)return n.BYTE;if(i===Rx)return n.SHORT;if(i===Ha)return n.UNSIGNED_SHORT;if(i===Fp)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===An)return n.HALF_FLOAT;if(i===Lx)return n.ALPHA;if(i===Nx)return n.RGB;if(i===Oi)return n.RGBA;if(i===Vr)return n.DEPTH_COMPONENT;if(i===Lr)return n.DEPTH_STENCIL;if(i===Bp)return n.RED;if(i===zp)return n.RED_INTEGER;if(i===gs)return n.RG;if(i===Hp)return n.RG_INTEGER;if(i===Gp)return n.RGBA_INTEGER;if(i===yu||i===Su||i===Mu||i===Eu)if(o===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===yu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Su)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Eu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===yu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Su)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Eu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zf||i===Jf||i===Qf||i===jf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Zf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ed||i===td||i===nd||i===id||i===rd||i===Qu||i===sd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ed||i===td)return o===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===nd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===id)return s.COMPRESSED_R11_EAC;if(i===rd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Qu)return s.COMPRESSED_RG11_EAC;if(i===sd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===od||i===ad||i===ld||i===ud||i===cd||i===hd||i===fd||i===dd||i===pd||i===md||i===gd||i===vd||i===_d||i===xd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===od)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ad)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ld)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ud)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===md)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_d)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yd||i===Sd||i===Md)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===yd)return o===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Md)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ed||i===wd||i===ju||i===Td)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ed)return s.COMPRESSED_RED_RGTC1_EXT;if(i===wd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ju)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Td)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const jR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eC=`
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

}`;class tC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new $x(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Yn({vertexShader:jR,fragmentShader:eC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nC extends ys{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,f=null,p=null,g=null;const y=typeof XRWebGLBinding<"u",v=new tC,d={},m=t.getContextAttributes();let x=null,S=null;const A=[],T=[],_=new ae;let M=null,P=null;const R=new Gn;R.viewport=new Nt;const L=new Gn;L.viewport=new Nt;const k=[R,L],G=new fw;let I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let me=A[j];return me===void 0&&(me=new mh,A[j]=me),me.getTargetRaySpace()},this.getControllerGrip=function(j){let me=A[j];return me===void 0&&(me=new mh,A[j]=me),me.getGripSpace()},this.getHand=function(j){let me=A[j];return me===void 0&&(me=new mh,A[j]=me),me.getHandSpace()};function J(j){const me=T.indexOf(j.inputSource);if(me===-1)return;const Re=A[me];Re!==void 0&&(Re.update(j.inputSource,j.frame,u||o),Re.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",H);for(let j=0;j<A.length;j++){const me=T[j];me!==null&&(T[j]=null,A[j].disconnect(me))}I=null,V=null,v.reset();for(const j in d)delete d[j];if(e.setRenderTarget(x),p=null,f=null,h=null,r=null,S=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),P!==null){const j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",z),r.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,we=null,Se=null;m.depth&&(Se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=m.stencil?Lr:Vr,we=m.stencil?mo:Hi);const He={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(He),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new bn(f.textureWidth,f.textureHeight,{format:Oi,type:Wn,depthTexture:new vo(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Re),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new bn(p.framebufferWidth,p.framebufferHeight,{format:Oi,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),ze.setContext(r),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(j){for(let me=0;me<j.removed.length;me++){const Re=j.removed[me],we=T.indexOf(Re);we>=0&&(T[we]=null,A[we].disconnect(Re))}for(let me=0;me<j.added.length;me++){const Re=j.added[me];let we=T.indexOf(Re);if(we===-1){for(let He=0;He<A.length;He++)if(He>=T.length){T.push(Re),we=He;break}else if(T[He]===null){T[He]=Re,we=He;break}if(we===-1)break}const Se=A[we];Se&&Se.connect(Re)}}function O(j,me){me===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(me.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let me=j.near,Re=j.far;v.texture!==null&&(v.depthNear>0&&(me=v.depthNear),v.depthFar>0&&(Re=v.depthFar)),G.near=L.near=R.near=me,G.far=L.far=R.far=Re,(I!==G.near||V!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),I=G.near,V=G.far),G.layers.mask=j.layers.mask|6,R.layers.mask=G.layers.mask&-5,L.layers.mask=G.layers.mask&-3;const we=j.parent,Se=G.cameras;O(G,we);for(let He=0;He<Se.length;He++)O(Se[He],we);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),Y(j,G,we)};function Y(j,me,Re){Re===null?j.matrix.copy(me.matrixWorld):(j.matrix.copy(Re.matrixWorld),j.matrix.invert(),j.matrix.multiply(me.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(me.projectionMatrix),j.projectionMatrixInverse.copy(me.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=rc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(G)},this.getCameraTexture=function(j){return d[j]};let K=null;function ue(j,me){if(c=me.getViewerPose(u||o),g=me,c!==null){const Re=c.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let we=!1;Re.length!==G.cameras.length&&(G.cameras.length=0,we=!0);for(let Ve=0;Ve<Re.length;Ve++){const Je=Re[Ve];let Xe=null;if(p!==null)Xe=p.getViewport(Je);else{const ve=h.getViewSubImage(f,Je);Xe=ve.viewport,Ve===0&&(e.setRenderTargetTextures(S,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(S))}let re=k[Ve];re===void 0&&(re=new Gn,re.layers.enable(Ve),re.viewport=new Nt,k[Ve]=re),re.matrix.fromArray(Je.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Je.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ve===0&&(G.matrix.copy(re.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),we===!0&&G.cameras.push(re)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();const Ve=h.getDepthInformation(Re[0]);Ve&&Ve.isValid&&Ve.texture&&v.init(Ve,r.renderState)}if(Se&&Se.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let Ve=0;Ve<Re.length;Ve++){const Je=Re[Ve].camera;if(Je){let Xe=d[Je];Xe||(Xe=new $x,d[Je]=Xe);const re=h.getCameraImage(Je);Xe.sourceTexture=re}}}}for(let Re=0;Re<A.length;Re++){const we=T[Re],Se=A[Re];we!==null&&Se!==void 0&&Se.update(we,me,u||o)}K&&K(j,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),g=null}const ze=new ly;ze.setAnimationLoop(ue),this.setAnimationLoop=function(j){K=j},this.dispose=function(){}}}const iC=new xt,_y=new Ke;_y.set(-1,0,0,0,1,0,0,0,1);function rC(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,iy(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,m,x,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),h(v,d)):d.isMeshPhongMaterial?(s(v,d),c(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),f(v,d),d.isMeshPhysicalMaterial&&p(v,d,S)):d.isMeshMatcapMaterial?(s(v,d),g(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),y(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,m,x):d.isSpriteMaterial?u(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Tn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Tn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const m=e.get(d),x=m.envMap,S=m.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(iC.makeRotationFromEuler(S)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(_y),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,m,x){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*m,v.scale.value=x*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function f(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,m){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Tn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,d){d.matcap&&(v.matcap.value=d.matcap)}function y(v,d){const m=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function sC(n,e,t,i){let r={},s={};function o(m,x){const S=x.program;i.uniformBlockBinding(m,S,r[m.id])}function a(m,x){let S=r[m.id];S===void 0&&(g(m),S=l(m),r[m.id]=S,m.addEventListener("dispose",v));const A=x.program;i.updateUBOMapping(m,A);const T=e.render.frame;s[m.id]!==T&&(u(m),s[m.id]=T)}function l(m){const x=n.createBuffer(),S=m.__size,A=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function u(m){const x=r[m.id],S=m.uniforms,A=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let T=0,_=S.length;T<_;T++){const M=S[T];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)c(M[P],T,P,A);else c(M,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(m,x,S,A){if(f(m,x,S,A)===!0){const T=m.__offset,_=m.value;if(Array.isArray(_)){let M=0;for(let P=0;P<_.length;P++){const R=_[P],L=y(R,!0);h(R,m.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,m.__data)}}function h(m,x,S){typeof m=="number"||typeof m=="boolean"?x[S]=m:m.isMatrix3?(x[S]=m.elements[0],x[S+1]=m.elements[1],x[S+2]=m.elements[2],x[S+3]=0,x[S+4]=m.elements[3],x[S+5]=m.elements[4],x[S+6]=m.elements[5],x[S+7]=0,x[S+8]=m.elements[6],x[S+9]=m.elements[7],x[S+10]=m.elements[8],x[S+11]=0):ArrayBuffer.isView(m)?x.set(m.subarray(0,x.length-S),S):m.toArray(x,S)}function f(m,x,S,A){const T=m.value,_=x+"_"+S;if(Array.isArray(T)){A[_]===void 0&&(A[_]=[]);const M=A[_];let P=!1;for(let R=0;R<T.length;R++)p(T[R],M,R)===!0&&(P=!0);return P}return p(T,A,_)}function p(m,x,S){if(x[S]===void 0)return typeof m=="number"||typeof m=="boolean"?x[S]=m:ArrayBuffer.isView(m)?x[S]=m.slice():x[S]=m.clone(),!0;{const A=x[S];if(typeof m=="number"||typeof m=="boolean"){if(A!==m)return x[S]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(A.equals(m)===!1)return A.copy(m),!0}}return!1}function g(m){const x=m.uniforms;let S=0;const A=16;for(let _=0,M=x.length;_<M;_++){const P=Array.isArray(x[_])?x[_]:[x[_]];for(let R=0,L=P.length;R<L;R++){const k=P[R],G=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(x[_])||Array.isArray(k.value);let V=S;for(let z=0,H=G.length;z<H;z++){const O=G[z],Y=y(O,I),K=S%A,ue=K%Y.boundary,ze=K+ue;S+=ue,ze!==0&&A-ze<Y.storage&&(S+=A-ze),z===0&&(V=S),S+=Y.storage}const J=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new J((S-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}const T=S%A;return T>0&&(S+=A-T),m.__size=S,m.__cache={},this}function y(m,x){const S={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(S.boundary=4,S.storage=4):m.isVector2?(S.boundary=8,S.storage=8):m.isVector3||m.isColor?(S.boundary=16,S.storage=12):m.isVector4?(S.boundary=16,S.storage=16):m.isMatrix3?(S.boundary=16,S.storage=48):m.isMatrix4?(S.boundary=16,S.storage=64):m.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(S.boundary=16,S.storage=m.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",m),x===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function v(m){const x=m.target;x.removeEventListener("dispose",v),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:d}}const oC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function aC(){return Pi===null&&(Pi=new Vx(oC,16,16,gs,An),Pi.name="DFG_LUT",Pi.minFilter=In,Pi.magFilter=In,Pi.wrapS=nr,Pi.wrapT=nr,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class lC{constructor(e={}){const{canvas:t=X1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Wn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const y=p,v=new Set([Gp,Hp,zp]),d=new Set([Wn,Hi,Ha,mo,Op,kp]),m=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let A=null,T=null;const _=[],M=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,k=null,G=null,I=null,V=null;this._outputColorSpace=Pn;let J=0,z=0,H=null,O=-1,Y=null;const K=new Nt,ue=new Nt;let ze=null;const j=new De(0);let me=0,Re=t.width,we=t.height,Se=1,He=null,dt=null;const Ve=new Nt(0,0,Re,we),Je=new Nt(0,0,Re,we);let Xe=!1;const re=new Va,ve=new Yp;let _e=!1,ce=!1;const Me=new xt,qe=new F,Be=new Nt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let je=!1;function rt(){return H===null?Se:1}let U=i;function Ct(w,D){return t.getContext(w,D)}let Ye,pt,Ee,vt,Le,We,b,E,W,oe,ie,ge,xe,ee,ne,fe,C,te,Q,ye,pe,N,$;try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cp}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",de,!1),U===null){const D="webgl2";if(U=Ct(D,w),U===null)throw Ct(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(w){throw t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ht("WebGLRenderer: "+w.message),w}function se(){Ye=new hb(U),Ye.init(),pe=new QR(U,Ye),pt=new eb(U,Ye,e,pe),Ee=new ZR(U,Ye),pt.reversedDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),G=U.createFramebuffer(),I=U.createFramebuffer(),V=U.createFramebuffer(),vt=new pb(U),Le=new FR,We=new JR(U,Ye,Ee,Le,pt,pe,vt),b=new cb(R),E=new gw(U),N=new QA(U,E),W=new fb(U,E,vt,N),oe=new gb(U,W,E,N,vt),te=new mb(U,pt,We),ne=new tb(Le),ie=new UR(R,b,Ye,pt,N,ne),ge=new rC(R,Le),xe=new kR,ee=new WR(Ye),C=new JA(R,b,Ee,oe,g,l),fe=new KR(R,oe,pt),$=new sC(U,vt,pt,Ee),Q=new jA(U,Ye,vt),ye=new db(U,Ye,vt),vt.programs=ie.programs,R.capabilities=pt,R.extensions=Ye,R.properties=Le,R.renderLists=xe,R.shadowMap=fe,R.state=Ee,R.info=vt}y!==Wn&&(P=new _b(y,t.width,t.height,a,r,s));const B=new nC(R,U);this.xr=B,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=Ye.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ye.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(w){w!==void 0&&(Se=w,this.setSize(Re,we,!1))},this.getSize=function(w){return w.set(Re,we)},this.setSize=function(w,D,Z=!0){if(B.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=w,we=D,t.width=Math.floor(w*Se),t.height=Math.floor(D*Se),Z===!0&&(t.style.width=w+"px",t.style.height=D+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(Re*Se,we*Se).floor()},this.setDrawingBufferSize=function(w,D,Z){Re=w,we=D,Se=Z,t.width=Math.floor(w*Z),t.height=Math.floor(D*Z),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(y===Wn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(K)},this.getViewport=function(w){return w.copy(Ve)},this.setViewport=function(w,D,Z,X){w.isVector4?Ve.set(w.x,w.y,w.z,w.w):Ve.set(w,D,Z,X),Ee.viewport(K.copy(Ve).multiplyScalar(rt()).round())},this.getScissor=function(w){return w.copy(Je)},this.setScissor=function(w,D,Z,X){w.isVector4?Je.set(w.x,w.y,w.z,w.w):Je.set(w,D,Z,X),Ee.scissor(ue.copy(Je).multiplyScalar(rt()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(w){Ee.setScissorTest(Xe=w)},this.setOpaqueSort=function(w){He=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,Z=!0){let X=0;if(w){let q=!1;if(H!==null){const Ae=H.texture.format;q=v.has(Ae)}if(q){const Ae=H.texture.type,Fe=d.has(Ae),Te=C.getClearColor(),Pe=C.getClearAlpha(),Ge=Te.r,Ze=Te.g,st=Te.b;Fe?(m[0]=Ge,m[1]=Ze,m[2]=st,m[3]=Pe,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=Ge,x[1]=Ze,x[2]=st,x[3]=Pe,U.clearBufferiv(U.COLOR,0,x))}else X|=U.COLOR_BUFFER_BIT}D&&(X|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",de,!1),C.dispose(),xe.dispose(),ee.dispose(),We.dispose(),Le.dispose(),b.dispose(),oe.dispose(),W.dispose(),N.dispose(),$.dispose(),ie.dispose(),B.dispose(),B.removeEventListener("sessionstart",Wi),B.removeEventListener("sessionend",bi),Ht.stop()};function le(w){w.preventDefault(),L0("WebGLRenderer: Context Lost."),L=!0}function Ue(){L0("WebGLRenderer: Context Restored."),L=!1;const w=vt.autoReset,D=fe.enabled,Z=fe.autoUpdate,X=fe.needsUpdate,q=fe.type;se(),vt.autoReset=w,fe.enabled=D,fe.autoUpdate=Z,fe.needsUpdate=X,fe.type=q}function de(w){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function et(w){const D=w.target;D.removeEventListener("dispose",et),St(D)}function St(w){bt(w),Le.remove(w)}function bt(w){const D=Le.get(w).programs;D!==void 0&&(D.forEach(function(Z){ie.releaseProgram(Z)}),w.isShaderMaterial&&ie.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,Z,X,q,Ae){D===null&&(D=Qe);const Fe=q.isMesh&&q.matrixWorld.determinantAffine()<0,Te=Dy(w,D,Z,X,q);Ee.setMaterial(X,Fe);let Pe=Z.index,Ge=1;if(X.wireframe===!0){if(Pe=W.getWireframeAttribute(Z),Pe===void 0)return;Ge=2}const Ze=Z.drawRange,st=Z.attributes.position;let Oe=Ze.start*Ge,ot=(Ze.start+Ze.count)*Ge;Ae!==null&&(Oe=Math.max(Oe,Ae.start*Ge),ot=Math.min(ot,(Ae.start+Ae.count)*Ge)),Pe!==null?(Oe=Math.max(Oe,0),ot=Math.min(ot,Pe.count)):st!=null&&(Oe=Math.max(Oe,0),ot=Math.min(ot,st.count));const Gt=ot-Oe;if(Gt<0||Gt===1/0)return;N.setup(q,X,Te,Z,Pe);let Mt,yt=Q;if(Pe!==null&&(Mt=E.get(Pe),yt=ye,yt.setIndex(Mt)),q.isMesh)X.wireframe===!0?(Ee.setLineWidth(X.wireframeLinewidth*rt()),yt.setMode(U.LINES)):yt.setMode(U.TRIANGLES);else if(q.isLine){let an=X.linewidth;an===void 0&&(an=1),Ee.setLineWidth(an*rt()),q.isLineSegments?yt.setMode(U.LINES):q.isLineLoop?yt.setMode(U.LINE_LOOP):yt.setMode(U.LINE_STRIP)}else q.isPoints?yt.setMode(U.POINTS):q.isSprite&&yt.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))yt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const an=q._multiDrawStarts,ke=q._multiDrawCounts,xn=q._multiDrawCount,ft=Pe?E.get(Pe).bytesPerElement:1,Kr=Le.get(X).currentProgram.getUniforms();for(let ln=0;ln<xn;ln++)Kr.setValue(U,"_gl_DrawID",ln),yt.render(an[ln]/ft,ke[ln])}else if(q.isInstancedMesh)yt.renderInstances(Oe,Gt,q.count);else if(Z.isInstancedBufferGeometry){const an=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ke=Math.min(Z.instanceCount,an);yt.renderInstances(Oe,Gt,ke)}else yt.render(Oe,Gt)};function zt(w,D,Z,X){k!==null&&w.isNodeMaterial&&k.setObject(X,w),_e===!0&&ne.setState(w,Z,!1),w.transparent===!0&&w.side===Vn&&w.forceSinglePass===!1?(w.side=Tn,w.needsUpdate=!0,Po(w,D,X),w.side=Gr,w.needsUpdate=!0,Po(w,D,X),w.side=Vn):Po(w,D,X)}this.compile=function(w,D,Z=null){Z===null&&(Z=w),k!==null&&k.renderStart(w,D,Z),T=ee.get(Z),T.init(D),M.push(T),Z.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),w!==Z&&w.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),ce=this.localClippingEnabled,_e=ne.init(this.clippingPlanes,ce),_e===!0&&ne.setGlobalState(this.clippingPlanes,D),k!==null&&fe.render(T.state.shadowsArray,Z,D);const X=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ae=q.material;if(Ae)if(Array.isArray(Ae))for(let Fe=0;Fe<Ae.length;Fe++){const Te=Ae[Fe];zt(Te,Z,D,q),X.add(Te)}else zt(Ae,Z,D,q),X.add(Ae)}),T=M.pop(),k!==null&&k.renderEnd(),X},this.compileAsync=function(w,D,Z=null){const X=this.compile(w,D,Z);return new Promise(q=>{function Ae(){if(X.forEach(function(Fe){const Pe=Le.get(Fe).currentProgram;(Pe===void 0||Pe.isReady())&&X.delete(Fe)}),X.size===0){q(w);return}setTimeout(Ae,10)}Ye.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let _n=null;function On(w){_n&&_n(w)}function Wi(){Ht.stop()}function bi(){Ht.start()}const Ht=new ly;Ht.setAnimationLoop(On),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(w){_n=w,B.setAnimationLoop(w),w===null?Ht.stop():Ht.start()},B.addEventListener("sessionstart",Wi),B.addEventListener("sessionend",bi),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(w,D);const Z=B.enabled===!0&&B.isPresenting===!0,X=P!==null&&(H===null||Z)&&P.begin(R,H);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(D),D=B.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,D,H),T=ee.get(w,M.length),T.init(D),T.state.textureUnits=We.getTextureUnits(),M.push(T),Me.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ve.setFromArrayCamera(D):re.setFromProjectionMatrix(Me,Ei,D.reversedDepth),ce=this.localClippingEnabled,_e=ne.init(this.clippingPlanes,ce),A=xe.get(w,_.length),A.init(),_.push(A),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){const Fe=R.xr.getDepthSensingMesh();Fe!==null&&kn(Fe,D,-1/0,R.sortObjects)}kn(w,D,0,R.sortObjects),A.finish(),k!==null&&k.updateLights(T.state.lightsArray),R.sortObjects===!0&&A.sort(He,dt),je=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,je&&C.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),_e===!0&&ne.beginShadows();const q=T.state.shadowsArray;if(fe.render(q,w,D),_e===!0&&ne.endShadows(),(X&&P.hasRenderPass())===!1){const Fe=A.opaque,Te=A.transmissive;if(T.setupLights(),D.isArrayCamera){const Pe=D.cameras;if(Te.length>0)for(let Ge=0,Ze=Pe.length;Ge<Ze;Ge++){const st=Pe[Ge];ti(Fe,Te,w,st)}je&&C.render(w);for(let Ge=0,Ze=Pe.length;Ge<Ze;Ge++){const st=Pe[Ge];hi(A,w,st,st.viewport)}}else Te.length>0&&ti(Fe,Te,w,D),je&&C.render(w),hi(A,w,D)}H!==null&&z===0&&(We.updateMultisampleRenderTarget(H),We.updateRenderTargetMipmap(H)),X&&P.end(R),w.isScene===!0&&w.onAfterRender(R,w,D),N.resetDefaultState(),O=-1,Y=null,M.pop(),M.length>0?(T=M[M.length-1],We.setTextureUnits(T.state.textureUnits),_e===!0&&ne.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,k!==null&&k.renderEnd()};function kn(w,D,Z,X){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){const Fe=D.isArrayCamera?ve:re;if(!w.frustumCulled||w.intersectsFrustum(Fe)){X&&Be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Me);const Te=oe.update(w),Pe=w.material;Pe.visible&&A.push(w,Te,Pe,Z,Be.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){const Fe=D.isArrayCamera?ve:re;if(!w.frustumCulled||w.intersectsFrustum(Fe)){const Te=oe.update(w),Pe=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Be.copy(w.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Be.copy(Te.boundingSphere.center)),Be.applyMatrix4(w.matrixWorld).applyMatrix4(Me)),Array.isArray(Pe)){const Ge=Te.groups;for(let Ze=0,st=Ge.length;Ze<st;Ze++){const Oe=Ge[Ze],ot=Pe[Oe.materialIndex];ot&&ot.visible&&A.push(w,Te,ot,Z,Be.z,Oe,D)}}else Pe.visible&&A.push(w,Te,Pe,Z,Be.z,null,D)}}}const Ae=w.children;for(let Fe=0,Te=Ae.length;Fe<Te;Fe++)kn(Ae[Fe],D,Z,X)}function hi(w,D,Z,X){const{opaque:q,transmissive:Ae,transparent:Fe}=w;T.setupLightsView(Z),_e===!0&&ne.setGlobalState(R.clippingPlanes,Z),X&&Ee.viewport(K.copy(X)),q.length>0&&fi(q,D,Z),Ae.length>0&&fi(Ae,D,Z),Fe.length>0&&fi(Fe,D,Z),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function ti(w,D,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){const Oe=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new bn(1,1,{generateMipmaps:!0,type:Oe?An:Wn,minFilter:Pr,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}const Ae=T.state.transmissionRenderTarget[X.id],Fe=X.viewport||K;Ae.setSize(Fe.z*R.transmissionResolutionScale,Fe.w*R.transmissionResolutionScale);const Te=R.getRenderTarget(),Pe=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(j),me=R.getClearAlpha(),me<1&&R.setClearColor(16777215,.5),R.clear(),je&&C.render(Z);const Ze=R.toneMapping;R.toneMapping=sr;const st=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),_e===!0&&ne.setGlobalState(R.clippingPlanes,X),fi(w,Z,X),We.updateMultisampleRenderTarget(Ae),We.updateRenderTargetMipmap(Ae),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let ot=0,Gt=D.length;ot<Gt;ot++){const Mt=D[ot],{object:yt,geometry:an,material:ke,group:xn}=Mt;if(ke.side===Vn&&yt.layers.test(X.layers)){const ft=ke.side;ke.side=Tn,ke.needsUpdate=!0,cm(yt,Z,X,an,ke,xn),ke.side=ft,ke.needsUpdate=!0,Oe=!0}}Oe===!0&&(We.updateMultisampleRenderTarget(Ae),We.updateRenderTargetMipmap(Ae))}R.setRenderTarget(Te,Pe,Ge),R.setClearColor(j,me),st!==void 0&&(X.viewport=st),R.toneMapping=Ze}function fi(w,D,Z){const X=D.isScene===!0?D.overrideMaterial:null;for(let q=0,Ae=w.length;q<Ae;q++){const Fe=w[q],{object:Te,geometry:Pe,group:Ge}=Fe;let Ze=Fe.material;Ze.allowOverride===!0&&X!==null&&(Ze=X),Te.layers.test(Z.layers)&&cm(Te,D,Z,Pe,Ze,Ge)}}function cm(w,D,Z,X,q,Ae){k!==null&&q.isNodeMaterial&&k.setObject(w,q),w.onBeforeRender(R,D,Z,X,q,Ae),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(R,D,Z,X,w,Ae),q.transparent===!0&&q.side===Vn&&q.forceSinglePass===!1?(q.side=Tn,q.needsUpdate=!0,R.renderBufferDirect(Z,D,X,q,w,Ae),q.side=Gr,q.needsUpdate=!0,R.renderBufferDirect(Z,D,X,q,w,Ae),q.side=Vn):R.renderBufferDirect(Z,D,X,q,w,Ae),w.onAfterRender(R,D,Z,X,q,Ae)}function hm(w){let D=0;for(const Z of w)Z.texture!==null&&D++;return D}function Po(w,D,Z){D.isScene!==!0&&(D=Qe);const X=Le.get(w),q=T.state.lights,Ae=T.state.shadowsArray,Fe=q.state.version,Te=ie.getParameters(w,q.state,Ae,D,Z,T.state.lightProbeGridArray),Pe=ie.getProgramCacheKey(Te);let Ge=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,X.fog=D.fog;const Ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=b.get(w.envMap||X.environment,Ze),X.envMapRotation=X.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ge===void 0&&(w.addEventListener("dispose",et),Ge=new Map,X.programs=Ge,X.programVariants=new Map);let st=Ge.get(Pe);if(st!==void 0){if(X.currentProgram===st&&X.lightsStateVersion===Fe)return dm(w,Te),st}else Te.uniforms=ie.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,Z,Te),w.onBeforeCompile(Te,R),st=ie.acquireProgram(Te,Pe),Ge.set(Pe,st),X.uniforms=Te.uniforms;const Oe=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=ne.uniform),dm(w,Te),X.needsLights=Fy(w),X.lightsStateVersion=Fe,X.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.lightProbe.value=q.state.probe,Oe.sunLights.value=q.state.sun,Oe.sunLightShadows.value=q.state.sunShadow,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.sunShadowMatrix.value=q.state.sunShadowMatrix,Oe.sunShadowCascade.value=q.state.sunShadowCascade,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=hm(T.state.lightProbeGridArray),X.currentProgram=st,X.uniformsList=null,st}function Iy(w,D,Z,X,q){const Ae=Le.get(w),Fe=Ae.currentProgram.id+","+X+","+q;let Te=Ae.programVariants.get(Fe);return Te===void 0?(Te=Po(w,D,Z),Ae.programVariants.set(Fe,Te)):(Ae.currentProgram=Te,Ae.uniformsList=null,Ae.outputColorSpace=X,Ae.toneMapping=q),Te}function fm(w){if(w.uniformsList===null){const D=w.currentProgram.getUniforms();w.uniformsList=wu.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function dm(w,D){const Z=Le.get(w);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function Dy(w,D,Z,X,q){D.isScene!==!0&&(D=Qe),We.resetTextureUnits();const Ae=D.fog,Fe=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?D.environment:null,Te=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:at.workingColorSpace,Pe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ge=b.get(X.envMap||Fe,Pe),Ze=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,st=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Oe=!!Z.morphAttributes.position,ot=!!Z.morphAttributes.normal,Gt=!!Z.morphAttributes.color;let Mt=sr;X.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Mt=R.toneMapping);const yt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,an=yt!==void 0?yt.length:0,ke=Le.get(X),xn=T.state.lights;if(_e===!0&&(ce===!0||w!==Y)){const Pt=w===Y&&X.id===O;ne.setState(X,w,Pt)}let ft=!1,Kr=!1;X.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==xn.state.version||q.isBatchedMesh&&ke.batching===!1||!q.isBatchedMesh&&ke.batching===!0||q.isBatchedMesh&&ke.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&ke.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&ke.instancing===!1||!q.isInstancedMesh&&ke.instancing===!0||q.isSkinnedMesh&&ke.skinning===!1||!q.isSkinnedMesh&&ke.skinning===!0||q.isInstancedMesh&&ke.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ke.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ke.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ke.instancingMorph===!1&&q.morphTexture!==null||ke.envMap!==Ge||X.fog===!0&&ke.fog!==Ae||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ne.numPlanes||ke.numIntersection!==ne.numIntersection)||ke.vertexAlphas!==Ze||ke.vertexTangents!==st||ke.morphTargets!==Oe||ke.morphNormals!==ot||ke.morphColors!==Gt||ke.morphTargetsCount!==an||ke.numLightProbeGrids!==hm(T.state.lightProbeGridArray)?ft=!0:(ke.outputColorSpace!==Te||ke.toneMapping!==Mt)&&(Kr=!0):(ft=!0,ke.__version=X.version);let ln=ke.currentProgram;(ft===!0||Kr===!0)&&(ln=Kr===!0?Iy(X,D,q,Te,Mt):Po(X,D,q),k&&X.isNodeMaterial&&k.onUpdateProgram(X,ln,ke));let tl=!1,pr=!1,Zr=!1;const ut=ln.getUniforms(),en=ke.uniforms;if(Ee.useProgram(ln.program)&&(tl=!0,pr=!0,Zr=!0),X.id!==O&&(O=X.id,pr=!0),tl||Y!==w){Ee.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ut.setValue(U,"projectionMatrix",w.projectionMatrix),ut.setValue(U,"viewMatrix",w.matrixWorldInverse);const Zt=ut.map.cameraPosition;Zt!==void 0&&Zt.setValue(U,qe.setFromMatrixPosition(w.matrixWorld)),pt.logarithmicDepthBuffer&&ut.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ut.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),Y!==w&&(Y=w,pr=!0,Zr=!0)}if(ke.needsLights&&(xn.state.sunShadowMap.length>0&&ut.setValue(U,"sunShadowMap",xn.state.sunShadowMap,We),xn.state.directionalShadowMap.length>0&&ut.setValue(U,"directionalShadowMap",xn.state.directionalShadowMap,We),xn.state.spotShadowMap.length>0&&ut.setValue(U,"spotShadowMap",xn.state.spotShadowMap,We),xn.state.pointShadowMap.length>0&&ut.setValue(U,"pointShadowMap",xn.state.pointShadowMap,We)),q.isSkinnedMesh){ut.setOptional(U,q,"bindMatrix"),ut.setOptional(U,q,"bindMatrixInverse");const Pt=q.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ut.setValue(U,"boneTexture",Pt.boneTexture,We))}q.isBatchedMesh&&(ut.setOptional(U,q,"batchingTexture"),ut.setValue(U,"batchingTexture",q._matricesTexture,We),ut.setOptional(U,q,"batchingIdTexture"),ut.setValue(U,"batchingIdTexture",q._indirectTexture,We),ut.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&ut.setValue(U,"batchingColorTexture",q._colorsTexture,We));const di=Z.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&te.update(q,Z,ln),(pr||ke.receiveShadow!==q.receiveShadow)&&(ke.receiveShadow=q.receiveShadow,ut.setValue(U,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&D.environment!==null&&(en.envMapIntensity.value=D.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=aC()),pr){if(ut.setValue(U,"toneMappingExposure",R.toneMappingExposure),ke.needsLights&&Uy(en,Zr),Ae&&X.fog===!0&&ge.refreshFogUniforms(en,Ae),ge.refreshMaterialUniforms(en,X,Se,we,T.state.transmissionRenderTarget[w.id]),ke.needsLights&&ke.numLightProbeGrids>0){const Pt=S;let Zt=0;for(const Xi of T.state.lightProbeGridArray)Xi.texture!==null&&(Pt.textures[Zt]=Xi.texture,Pt.min[Zt]=Xi.boundingBox.min,Pt.max[Zt]=Xi.boundingBox.max,Pt.resolution[Zt]=Xi.resolution,Zt++);for(const Xi in Pt)Pt[Xi].length=Zt;en.probesSH.value=Pt.textures,en.probesMin.value=Pt.min,en.probesMax.value=Pt.max,en.probesResolution.value=Pt.resolution}wu.upload(U,fm(ke),en,We)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(wu.upload(U,fm(ke),en,We),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ut.setValue(U,"center",q.center),ut.setValue(U,"modelViewMatrix",q.modelViewMatrix),ut.setValue(U,"normalMatrix",q.normalMatrix),ut.setValue(U,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){const Pt=X.uniformsGroups;for(let Zt=0,Xi=Pt.length;Zt<Xi;Zt++){const mm=Pt[Zt];$.update(mm,ln),$.bind(mm,ln)}}return ln}function Uy(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Fy(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,D,Z){const X=Le.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Le.get(w.texture).__webglTexture=D,Le.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){const Z=Le.get(w);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,Z=0){H=w,J=D,z=Z;let X=null,q=!1,Ae=!1;if(w){const Te=Le.get(w);if(Te.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(U.FRAMEBUFFER,Te.__webglFramebuffer),K.copy(w.viewport),ue.copy(w.scissor),ze=w.scissorTest,Ee.viewport(K),Ee.scissor(ue),Ee.setScissorTest(ze),O=-1;return}else if(Te.__webglFramebuffer===void 0)We.setupRenderTarget(w);else if(Te.__hasExternalTextures)We.rebindTextures(w,Le.get(w.texture).__webglTexture,Le.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ze=w.depthTexture;if(Te.__boundDepthTexture!==Ze){if(Ze!==null&&Le.has(Ze)&&(w.width!==Ze.image.width||w.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(w)}}const Pe=w.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Ae=!0);const Ge=Le.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ge[D])?X=Ge[D][Z]:X=Ge[D],q=!0):w.samples>0&&We.useMultisampledRTT(w)===!1?X=Le.get(w).__webglMultisampledFramebuffer:Array.isArray(Ge)?X=Ge[Z]:X=Ge,K.copy(w.viewport),ue.copy(w.scissor),ze=w.scissorTest}else K.copy(Ve).multiplyScalar(Se).floor(),ue.copy(Je).multiplyScalar(Se).floor(),ze=Xe;if(Z!==0&&(X=G),Ee.bindFramebuffer(U.FRAMEBUFFER,X)&&Ee.drawBuffers(w,X),Ee.viewport(K),Ee.scissor(ue),Ee.setScissorTest(ze),q){const Te=Le.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,Te.__webglTexture,Z)}else if(Ae){const Te=D;for(let Pe=0;Pe<w.textures.length;Pe++){const Ge=Le.get(w.textures[Pe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Pe,Ge.__webglTexture,Z,Te)}}else if(w!==null&&Z!==0){const Te=Le.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Te.__webglTexture,Z)}O=-1};function pm(w){const D=Le.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=pt.textureFormatReadable(w.format),D.__typeReadable=pt.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,Z,X,q,Ae,Fe,Te=0){if(!(w&&w.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){Ee.bindFramebuffer(U.FRAMEBUFFER,Pe);try{const Ge=w.textures[Te],Ze=Ge.format,st=Ge.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Te);const Oe=pm(Ge);if(Oe.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-X&&Z>=0&&Z<=w.height-q&&U.readPixels(D,Z,X,q,pe.convert(Ze),pe.convert(st),Ae)}finally{const Ge=H!==null?Le.get(H).__webglFramebuffer:null;Ee.bindFramebuffer(U.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(w,D,Z,X,q,Ae,Fe,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Le.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(D>=0&&D<=w.width-X&&Z>=0&&Z<=w.height-q){Ee.bindFramebuffer(U.FRAMEBUFFER,Pe);const Ge=w.textures[Te],Ze=Ge.format,st=Ge.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Te);const Oe=pm(Ge);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.bufferData(U.PIXEL_PACK_BUFFER,Ae.byteLength,U.STREAM_READ),U.readPixels(D,Z,X,q,pe.convert(Ze),pe.convert(st),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const Gt=H!==null?Le.get(H).__webglFramebuffer:null;Ee.bindFramebuffer(U.FRAMEBUFFER,Gt);const Mt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await q1(U,Mt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ot),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ae),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ot),U.deleteSync(Mt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,Z=0){const X=Math.pow(2,-Z),q=Math.floor(w.image.width*X),Ae=Math.floor(w.image.height*X),Fe=D!==null?D.x:0,Te=D!==null?D.y:0;We.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Fe,Te,q,Ae),Ee.unbindTexture()},this.copyTextureToTexture=function(w,D,Z=null,X=null,q=0,Ae=0){let Fe,Te,Pe,Ge,Ze,st,Oe,ot,Gt;const Mt=w.isCompressedTexture?w.mipmaps[Ae]:w.image;if(Z!==null)Fe=Z.max.x-Z.min.x,Te=Z.max.y-Z.min.y,Pe=Z.isBox3?Z.max.z-Z.min.z:1,Ge=Z.min.x,Ze=Z.min.y,st=Z.isBox3?Z.min.z:0;else{const ut=Math.pow(2,-q);Fe=Math.floor(Mt.width*ut),Te=Math.floor(Mt.height*ut),w.isDataArrayTexture?Pe=Mt.depth:w.isData3DTexture?Pe=Math.floor(Mt.depth*ut):Pe=1,Ge=0,Ze=0,st=0}X!==null?(Oe=X.x,ot=X.y,Gt=X.z):(Oe=0,ot=0,Gt=0);const yt=pe.convert(D.format),an=pe.convert(D.type);let ke;D.isData3DTexture?(We.setTexture3D(D,0),ke=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(We.setTexture2DArray(D,0),ke=U.TEXTURE_2D_ARRAY):(We.setTexture2D(D,0),ke=U.TEXTURE_2D),Ee.activeTexture(U.TEXTURE0),Ee.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),Ee.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Ee.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);const xn=Ee.getParameter(U.UNPACK_ROW_LENGTH),ft=Ee.getParameter(U.UNPACK_IMAGE_HEIGHT),Kr=Ee.getParameter(U.UNPACK_SKIP_PIXELS),ln=Ee.getParameter(U.UNPACK_SKIP_ROWS),tl=Ee.getParameter(U.UNPACK_SKIP_IMAGES);Ee.pixelStorei(U.UNPACK_ROW_LENGTH,Mt.width),Ee.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Mt.height),Ee.pixelStorei(U.UNPACK_SKIP_PIXELS,Ge),Ee.pixelStorei(U.UNPACK_SKIP_ROWS,Ze),Ee.pixelStorei(U.UNPACK_SKIP_IMAGES,st);const pr=w.isDataArrayTexture||w.isData3DTexture,Zr=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){const ut=Le.get(w),en=Le.get(D),di=Le.get(ut.__renderTarget),Pt=Le.get(en.__renderTarget);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,di.__webglFramebuffer),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Zt=0;Zt<Pe;Zt++)pr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.get(w).__webglTexture,q,st+Zt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.get(D).__webglTexture,Ae,Gt+Zt)),U.blitFramebuffer(Ge,Ze,Ge+Fe,Ze+Te,Oe,ot,Oe+Fe,ot+Te,U.DEPTH_BUFFER_BIT,U.NEAREST);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Le.has(w)){const ut=Le.get(w),en=Le.get(D);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,I),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let di=0;di<Pe;di++)pr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ut.__webglTexture,q,st+di):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ut.__webglTexture,q),Zr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,en.__webglTexture,Ae,Gt+di):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,en.__webglTexture,Ae),q!==0?U.blitFramebuffer(Ge,Ze,Ge+Fe,Ze+Te,Oe,ot,Oe+Fe,ot+Te,U.COLOR_BUFFER_BIT,U.NEAREST):Zr?U.copyTexSubImage3D(ke,Ae,Oe,ot,Gt+di,Ge,Ze,Fe,Te):U.copyTexSubImage2D(ke,Ae,Oe,ot,Ge,Ze,Fe,Te);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Zr?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(ke,Ae,Oe,ot,Gt,Fe,Te,Pe,yt,an,Mt.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(ke,Ae,Oe,ot,Gt,Fe,Te,Pe,yt,Mt.data):U.texSubImage3D(ke,Ae,Oe,ot,Gt,Fe,Te,Pe,yt,an,Mt):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ae,Oe,ot,Fe,Te,yt,an,Mt.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ae,Oe,ot,Mt.width,Mt.height,yt,Mt.data):U.texSubImage2D(U.TEXTURE_2D,Ae,Oe,ot,Fe,Te,yt,an,Mt);Ee.pixelStorei(U.UNPACK_ROW_LENGTH,xn),Ee.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ft),Ee.pixelStorei(U.UNPACK_SKIP_PIXELS,Kr),Ee.pixelStorei(U.UNPACK_SKIP_ROWS,ln),Ee.pixelStorei(U.UNPACK_SKIP_IMAGES,tl),Ae===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(ke),Ee.unbindTexture()},this.initRenderTarget=function(w){Le.get(w).__webglFramebuffer===void 0&&We.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?We.setTextureCube(w,0):w.isData3DTexture?We.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?We.setTexture2DArray(w,0):We.setTexture2D(w,0),Ee.unbindTexture()},this.resetState=function(){J=0,z=0,H=null,Ee.reset(),N.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const qo=new F;function ii(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;qo.copy(e),qo[i]=0,qo.normalize();const u=.5*o/(o+a),c=1-qo.angleTo(n)/l;return Math.sign(qo[t])===1?c*u:a/(o+a)+u+u*(1-c)}class br extends Ss{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new F,u=new F,c=new F(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,y=new F,v=.5/o;for(let d=0,m=0;d<h.length;d+=3,m+=2)switch(l.fromArray(h,d),u.copy(l),u.x-=Math.sign(u.x)*v,u.y-=Math.sign(u.y)*v,u.z-=Math.sign(u.z)*v,u.normalize(),h[d+0]=c.x*Math.sign(l.x)+u.x*s,h[d+1]=c.y*Math.sign(l.y)+u.y*s,h[d+2]=c.z*Math.sign(l.z)+u.z*s,f[d+0]=u.x,f[d+1]=u.y,f[d+2]=u.z,Math.floor(d/g)){case 0:y.set(1,0,0),p[m+0]=ii(y,u,"z","y",s,i),p[m+1]=1-ii(y,u,"y","z",s,t);break;case 1:y.set(-1,0,0),p[m+0]=1-ii(y,u,"z","y",s,i),p[m+1]=1-ii(y,u,"y","z",s,t);break;case 2:y.set(0,1,0),p[m+0]=1-ii(y,u,"x","z",s,e),p[m+1]=ii(y,u,"z","x",s,i);break;case 3:y.set(0,-1,0),p[m+0]=1-ii(y,u,"x","z",s,e),p[m+1]=1-ii(y,u,"z","x",s,i);break;case 4:y.set(0,0,1),p[m+0]=1-ii(y,u,"x","y",s,e),p[m+1]=1-ii(y,u,"y","x",s,t);break;case 5:y.set(0,0,-1),p[m+0]=ii(y,u,"x","y",s,e),p[m+1]=1-ii(y,u,"y","x",s,t);break}}static fromJSON(e){return new br(e.width,e.height,e.depth,e.segments,e.radius)}}const Ne={mat:"#24403f",matGrid:"#3d6160",matRule:"#54807d",wood:"#4a2f20",woodDark:"#24140c",woodLight:"#7a5438",paperFront:"#f2e2c4",paperBack:"#7faac6",paperEdge:"#8f8672",ink:"#0d0f18",crease:"#1c3468",creaseStiff:"#8d8573",stiff:"#0d0f18",stamp:"#cf3127",held:"#c77b12",pointer:"#fffaf0",pointerEdge:"#14201f",lamp:"#fff0d8",sky:"#c9dbe6",window:"#8fb4d8",night:"#0b0f12",brass:"#c9a050",steel:"#b9c0c4",bone:"#e6d8b8",glaze:"#5f8a86",tea:"#7a3d12",handle:"#5b3420",pencil:"#2f5d7c",bottle:"#142232",moth:"#d9c7a0",spark:"#ffc46b",dust:"#ffe9c8"};function Wr(n){let e=n;return()=>(e=e*16807%2147483647,e/2147483647)}function Qn(n,e,t,i){const r=n.canvas2d(e,e),s=r.getContext("2d");s&&t(s,e);const o=new qx(r);return o.colorSpace=i?Pn:ji,o.anisotropy=4,o}function Ig(n,e,t,i,r,s){const o=Wr(t);n.lineCap="round";for(let a=0;a<i;a+=1){const l=o()*e,u=o()*e,c=o()*Math.PI*2,h=6+o()*26,f=(o()-.5)*14;n.strokeStyle=o()<.5?r:s,n.lineWidth=.6+o()*1.1,n.beginPath(),n.moveTo(l,u),n.quadraticCurveTo(l+Math.cos(c)*h*.5+f,u+Math.sin(c)*h*.5-f,l+Math.cos(c)*h,u+Math.sin(c)*h),n.stroke()}}function uC(n,e){n.fillStyle="rgba(150, 120, 80, 0.055)";for(let t=0;t<e;t+=8)n.fillRect(0,t,e,2)}function cC(n,e){const t=e/12;n.lineWidth=2;for(let i=0;i*t*.25<e+t;i+=1)for(let r=i%2===0?0:t/2;r<=e+t;r+=t){const s=i*t*.25;n.fillStyle=Ne.paperBack,n.beginPath(),n.arc(r,s,t/2,Math.PI,Math.PI*2),n.fill(),n.strokeStyle="rgba(235, 246, 252, 0.3)";for(const o of[.48,.33,.18])n.beginPath(),n.arc(r,s,t*o,Math.PI,Math.PI*2),n.stroke()}}function hC(n){const e=(t,i,r,s,o)=>Qn(n,1024,(a,l)=>{a.fillStyle=t,a.fillRect(0,0,l,l),o(a,l),Ig(a,l,i,2600,r,s)},!0);return{front:e(Ne.paperFront,11,"rgba(120, 100, 70, 0.10)","rgba(255, 255, 255, 0.35)",uC),back:e(Ne.paperBack,23,"rgba(40, 70, 95, 0.13)","rgba(255, 255, 255, 0.22)",cC),relief:Qn(n,1024,(t,i)=>{t.fillStyle="#808080",t.fillRect(0,0,i,i),Ig(t,i,11,4200,"rgba(60, 60, 60, 0.35)","rgba(210, 210, 210, 0.35)")},!1)}}function fC(n,e){const t=(s,o,a,l)=>{const u=o/e,c=u*.42,h=Math.max(1,o/680);s.fillStyle=a;for(let f=1;f<e;f+=1)s.fillRect(f*u-h/2,c,h,o-c*2),s.fillRect(c,f*u-h/2,o-c*2,h);s.strokeStyle=l,s.lineWidth=h*1.8,s.strokeRect(c,c,o-c*2,o-c*2),s.fillStyle=l;for(let f=5;f<e*10-4;f+=1){const p=f%10===0?.2:f%5===0?.14:.08,g=f*u/10-h/2;s.fillRect(g,c-p*u,h,p*u),s.fillRect(g,o-c,h,p*u),s.fillRect(c-p*u,g,p*u,h),s.fillRect(o-c,g,p*u,h)}},i=(s,o,a,l,u)=>{const c=Wr(5);for(let h=0;h<a;h+=1)s.fillStyle=c()<.5?l:u,s.fillRect(c()*o,c()*o,1+c()*2,1+c()*2)},r=(s,o,a)=>{const l=Wr(41);s.strokeStyle=a;for(let u=0;u<46;u+=1){const c=l()*o,h=l()*o,f=Math.floor(l()*4)*(Math.PI/4)+(l()-.5)*.12,p=o*(.03+l()*.14);s.lineWidth=o/1024*(.5+l()*.7),s.beginPath(),s.moveTo(c,h),s.lineTo(c+Math.cos(f)*p,h+Math.sin(f)*p),s.stroke()}};return{colour:Qn(n,2048,(s,o)=>{s.fillStyle=Ne.mat,s.fillRect(0,0,o,o),i(s,o,52e3,"rgba(0, 0, 0, 0.12)","rgba(255, 255, 255, 0.04)"),r(s,o,"rgba(190, 220, 215, 0.13)"),t(s,o,Ne.matGrid,Ne.matRule)},!0),relief:Qn(n,1024,(s,o)=>{s.fillStyle="#808080",s.fillRect(0,0,o,o),i(s,o,22e3,"rgba(0, 0, 0, 0.35)","rgba(255, 255, 255, 0.3)"),r(s,o,"rgba(0, 0, 0, 0.6)"),t(s,o,"#a8a8a8","#b8b8b8")},!1)}}function xy(n){for(const e of[n.map,n.bumpMap])e.wrapS=za,e.wrapT=za;return n}function dC(n){const t=(i,r,s,o,a,l)=>{i.fillStyle=s,i.fillRect(0,0,r,r);const u=Wr(19),c=r/4;for(let h=0;h<4;h+=1){i.save(),i.beginPath(),i.rect(0,h*c,r,c),i.clip(),i.globalAlpha=.05+u()*.22,i.fillStyle=u()<.5?o:a,i.fillRect(0,h*c,r,c);const f=u()*Math.PI*2,p=c*(.02+u()*.06);for(let y=0;y<90;y+=1){const v=(h+u())*c;i.globalAlpha=.05+u()*.2,i.strokeStyle=u()<.62?o:a,i.lineWidth=.6+u()*2.6,i.beginPath();for(let d=0;d<=r;d+=16){const m=d/r*Math.PI*2,x=v+Math.sin(m+f)*p+Math.sin(m*3+f*2+v*.02)*p*.35;d===0?i.moveTo(d,x):i.lineTo(d,x)}i.stroke()}i.globalAlpha=1,i.fillStyle=l,i.fillRect(0,h*c,r,3);const g=u()*r;i.fillRect(g,h*c,3,c),i.restore()}};return xy({map:Qn(n,1024,(i,r)=>t(i,r,Ne.wood,Ne.woodDark,Ne.woodLight,"rgba(8, 4, 2, 0.85)"),!0),bumpMap:Qn(n,1024,(i,r)=>t(i,r,"#808080","#303030","#c0c0c0","#000000"),!1)})}function pn(n,e,t,i,r){const s=(o,a,l,u)=>{o.fillStyle=l,o.fillRect(0,0,a,a);const c=Wr(t);for(const h of["#000000","#ffffff"]){o.fillStyle=h;for(let f=0;f<700;f+=1){o.globalAlpha=c()*u;const p=1+c()*i;o.fillRect(c()*(a+p)-p,c()*a,p,1+c()*1.6)}}o.globalAlpha=1};return xy({map:Qn(n,256,(o,a)=>s(o,a,e,r),!0),bumpMap:Qn(n,256,(o,a)=>s(o,a,"#808080",.5),!1)})}function pC(n){const e=n.canvas2d(1024,128),t=e.getContext("2d");if(t){t.fillStyle=Ne.steel,t.fillRect(0,0,1024,128);const r=Wr(8);for(let s=0;s<900;s+=1){const o=r()<.5?40:255;t.fillStyle=`rgba(${o}, ${o}, ${o}, ${(r()*.12).toFixed(3)})`,t.fillRect(r()*1024-100,r()*128,60+r()*240,1)}t.fillStyle="#1b2226";for(let s=0;s<=100;s+=1){const o=s%10===0?44:s%5===0?32:20,a=12+s*10;t.fillRect(a-1,0,2,o),s%2===0&&t.fillRect(a-1,128-o*.7,2,o*.7)}}const i=new qx(e);return i.colorSpace=Pn,i.anisotropy=4,i}function yy(n,e){return Qn(n,128,(t,i)=>{const r=i/2,s=t.createRadialGradient(r,r,0,r,r,r);s.addColorStop(0,"rgba(255, 255, 255, 1)"),s.addColorStop(e,"rgba(255, 255, 255, 0.75)"),s.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=s,t.fillRect(0,0,i,i)},!0)}function mC(n){return Qn(n,256,(e,t)=>{const i=t/2,r=e.createRadialGradient(i,i,i*.72,i,i,i);r.addColorStop(0,"rgba(255, 255, 255, 0)"),r.addColorStop(.62,"rgba(255, 255, 255, 0.95)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=r,e.fillRect(0,0,t,t)},!0)}function gC(n){return Qn(n,128,(e,t)=>{e.fillStyle=Ne.moth,e.fillRect(0,0,t,t);const i=Wr(61);for(let r=0;r<700;r+=1)e.fillStyle=i()<.6?"rgba(90, 60, 30, 0.16)":"rgba(255, 250, 235, 0.25)",e.fillRect(i()*t,i()*t,4+i()*9,1);e.strokeStyle="rgba(84, 56, 32, 0.6)",e.lineWidth=5;for(const r of[.62,.86])e.beginPath(),e.arc(0,t*.5,t*r,-1.2,1.2),e.stroke();e.fillStyle="rgba(52, 34, 22, 0.85)",e.beginPath(),e.arc(t*.6,t*.4,t*.07,0,Math.PI*2),e.fill()},!0)}function Sy(n,e,t){const i=Wr(77);n.globalCompositeOperation="destination-out";for(let r=0;r<t;r+=1)n.fillStyle=`rgba(0, 0, 0, ${(.25+i()*.6).toFixed(2)})`,n.beginPath(),n.arc(i()*e,i()*e,.5+i()*1.8,0,Math.PI*2),n.fill();n.globalCompositeOperation="source-over"}function vC(n){return Qn(n,256,(e,t)=>{const i=t/2;e.strokeStyle=Ne.stamp,e.lineWidth=t*.055,e.beginPath(),e.arc(i,i,t*.365,0,Math.PI*2),e.stroke(),e.fillStyle=Ne.stamp;for(let r=0;r<4;r+=1)e.save(),e.translate(i,i),e.rotate(r*Math.PI/2),e.fillRect(-t*.0275,-t*.49,t*.055,t*.12),e.restore();Sy(e,t,260)},!0)}function My(n){return Qn(n,512,(e,t)=>{const i=t/2;e.fillStyle=Ne.stamp,e.beginPath();for(let r=0;r<=96;r+=1){const s=r/96*Math.PI*2,o=t*(.455+.02*Math.cos(s*16));e.lineTo(i+Math.cos(s)*o,i+Math.sin(s)*o)}e.fill(),e.strokeStyle=Ne.paperFront,e.lineWidth=t*.02,e.beginPath(),e.arc(i,i,t*.385,0,Math.PI*2),e.stroke(),e.lineWidth=t*.085,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t*.33,t*.52),e.lineTo(t*.455,t*.645),e.lineTo(t*.69,t*.375),e.stroke(),Sy(e,t,420)},!0)}class _C{constructor(e,t){this.kit=e,this.environment=t,this.soft=yy(e,.45),this.dark=new zi({map:this.soft,color:0,transparent:!0,opacity:.55,depthWrite:!1}),this.brass=this.surface(pn(e,Ne.brass,31,120,.12),.46,.85)}surface(e,t,i=0){const r=new $n({map:e.map,bumpMap:e.bumpMap,bumpScale:.5,roughness:t,metalness:i});return i>.5&&(r.envMap=this.environment,r.envMapIntensity=.85),r}solid(e,t){const i=new Tt(e,t);return i.castShadow=!0,i.receiveShadow=!0,i}turned(e,t){const i=this.solid(new Qp(e.map(([r,s])=>new ae(r,s)),48),t);return i.rotation.x=Math.PI/2,i}patch(e,t){const i=new Tt(new qn(e*1.35,t*1.35),this.dark);return i.position.set(.05,-.07,.004),i}cup(){const e=new kt,t=this.surface(pn(this.kit,Ne.glaze,47,3,.35),.36);t.side=Vn;const i=this.turned([[0,.03],[.5,.03],[.62,.05],[1,.17],[1.04,.2],[1,.21],[.6,.1],[0,.09]],t),r=this.turned([[0,.1],[.38,.1],[.42,.16],[.58,.4],[.68,.8],[.7,.96],[.67,.98],[.64,.94],[.6,.76],[.5,.4],[0,.3]],t),s=this.solid(new em(.24,.065,12,28),t);s.rotation.x=Math.PI/2,s.position.set(.83,0,.6);const o=this.solid(new Rc(.635,48),this.surface(pn(this.kit,Ne.tea,12,30,.08),.34));o.castShadow=!1,o.position.z=.84;const a=[];for(let l=0;l<6;l+=1){const u=new Tt(new qn(1,1),new zi({map:this.soft,color:Ne.sky,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));u.renderOrder=40,a.push(u),e.add(u)}return e.add(this.patch(2.3,2.3),i,r,s,o),{group:e,steam:a}}rule(){const e=new kt,t=this.surface({map:pC(this.kit),bumpMap:pn(this.kit,Ne.steel,3,160,.2).bumpMap},.62,.45);return t.color.set(Ne.steel).multiplyScalar(.8),e.add(this.patch(5.3,.7),this.solid(new br(5,.56,.06,2,.02).translate(0,0,.04),t)),e}folder(){var s;const e=new kt,t=new sc;t.moveTo(-1.45,-.2),t.lineTo(.8,-.24),t.quadraticCurveTo(1.45,-.2,1.62,.02),t.quadraticCurveTo(1.35,.22,.8,.24),t.lineTo(-1.45,.2),t.quadraticCurveTo(-1.68,0,-1.45,-.2);const i=this.surface(pn(this.kit,Ne.bone,71,40,.1),.38);(s=i.map)==null||s.repeat.set(.4,.8);const r=new Jp(t,{depth:.04,bevelEnabled:!0,bevelThickness:.04,bevelSize:.05,bevelSegments:4,curveSegments:14});return e.add(this.patch(3.4,.7),this.solid(r.translate(0,0,.05),i)),e}pencil(){const e=new kt,t=(a,l)=>a.rotateZ(-Math.PI/2).translate(l,0,.13),i=this.surface(pn(this.kit,Ne.pencil,9,60,.12),.35),r=this.surface(pn(this.kit,Ne.bone,15,50,.2),.8),s=this.surface(pn(this.kit,Ne.ink,16,6,.2),.5),o=t(new Zs(.13,.13,3.1,6),0);return e.add(this.patch(4.2,.4),this.solid(o.toNonIndexed(),i),this.solid(t(new Zs(.035,.13,.42,24),1.76),r),this.solid(t(new Zs(.004,.035,.12,16),2.03),s),this.solid(t(new Zs(.137,.137,.2,24),-1.62),this.brass)),e}bottle(){const e=new kt,t=this.surface(pn(this.kit,Ne.bottle,21,4,.12),.3);t.envMap=this.environment,t.envMapIntensity=.8;const i=this.solid(new br(1.15,1.15,.7,5,.18).translate(0,0,.36),t),r=this.turned([[.36,.68],[.38,.8],[.34,.84]],t),s=this.turned([[.38,.76],[.4,.78],[.4,.94],[.39,.98],[.3,1.02],[0,1.02]],this.brass),o=this.turned([[.13,1],[.13,1.06],[.1,1.11],[0,1.12]],this.brass);return e.add(this.patch(1.35,1.35),i,r,s,o),e}stamp(){const e=new kt,t=this.surface(pn(this.kit,Ne.handle,88,70,.3),.32),i=this.patch(1.6,1.6);return e.add(i,this.turned([[0,.02],[.7,.02],[.72,.05],[.72,.16],[.68,.2],[0,.2]],this.surface(pn(this.kit,Ne.bottle,90,8,.2),.85)),this.turned([[.7,.2],[.74,.22],[.74,.36],[.7,.39],[.3,.42]],this.brass),this.turned([[.5,.4],[.46,.5],[.26,.72],[.22,.95],[.28,1.15],[.43,1.35],[.46,1.55],[.38,1.76],[.2,1.88],[0,1.91]],t)),{group:e,patch:i}}pile(e){const t=new kt,i=this.surface(pn(this.kit,Ne.paperFront,34,14,.1),.86),r=this.surface(pn(this.kit,Ne.woodLight,52,90,.25),.55),s=new Ad(new br(.98,.98,.05,2,.02),i,e),o=new Ad(new qn(.42,.42),new $n({map:My(this.kit),transparent:!0,roughness:.6,depthWrite:!1}),e);s.castShadow=!0,s.receiveShadow=!0,o.receiveShadow=!0;const a=new Ot,l=new De;for(let h=0;h<e;h+=1)a.rotation.z=Math.sin(h*12.9)*.22,a.position.set(Math.sin(h*7.1)*.05,Math.cos(h*5.3)*.05,.13+h*.056),a.updateMatrix(),s.setMatrixAt(h,a.matrix),s.setColorAt(h,l.set(h%3===1?Ne.sky:Ne.pointer)),a.position.z+=.028,a.updateMatrix(),o.setMatrixAt(h,a.matrix);const u=this.solid(new br(1.5,1.5,.06,2,.03).translate(0,0,.05),r);t.add(this.patch(1.7,1.7),u,s,o);for(const[h,f,p,g]of[[0,.72,1.5,.08],[0,-.72,1.5,.08],[.72,0,.08,1.5],[-.72,0,.08,1.5]])t.add(this.solid(new br(p,g,.24,2,.03).translate(h,f,.13),r));const c=h=>{s.count=h,o.count=h,s.visible=h>0,o.visible=h>0};return c(0),{group:t,show:c}}moth(){const e=new kt,t=new sc;t.moveTo(0,.05),t.quadraticCurveTo(.2,.34,.5,.3),t.quadraticCurveTo(.52,.05,.32,-.02),t.quadraticCurveTo(.42,-.24,.22,-.3),t.quadraticCurveTo(.05,-.28,0,-.08);const i=new jp(t,10),r=i.getAttribute("position"),s=i.getAttribute("uv");for(let f=0;f<r.count;f+=1)s.setXY(f,r.getX(f)/.52,r.getY(f)/.68+.5);const o=gC(this.kit),a=new $n({map:o,bumpMap:o,bumpScale:.4,roughness:.95,side:Vn}),l=f=>{const p=new kt,g=this.solid(i,a);return g.scale.x=f,p.position.z=.09,p.add(g),e.add(p),p},u=[l(1),l(-1)],c=this.surface(pn(this.kit,Ne.handle,63,5,.4),1),h=this.solid(new $p(.045,.26,6,12),c);return h.position.z=.09,e.add(h),{group:e,wings:u}}}const ql=-.03,Fh=[{side:-1,out:1.5,along:-.35,turn:.5},{side:1,out:.6,along:-2,turn:-.7,tall:-.9},{side:-1,out:1.45,along:2.3,turn:.9,tall:-2.1},{side:1,out:2.1,along:-1.9,turn:-2.4,tall:3.6}],tn={down:.34,up:.5,home:1.15},Yl=n=>{const e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};class xC{constructor(e,t,i){this.kit=e,this.group=new kt,this.things=[],this.toolHome=new F,this.mothFrom=new F,this.mothTo=new F,this.perch=0,this.flight=1,this.restless=12,this.clock=0,this.settled=!1,this.pressing=null;const r=new _C(e,t),s=r.cup();this.steam=s.steam,this.tool=r.stamp(),this.pile=r.pile(i),this.moth=r.moth(),this.stand(r.rule(),{side:-1,out:.75,along:-.15,turn:Math.PI/2+.03}),this.stand(s.group,{side:-1,out:2.75,along:-1.5,turn:2.5}),this.stand(r.pencil(),{side:-1,out:2.1,along:1.5,turn:1.25,wideOnly:!0}),this.stand(this.tool.group,{side:1,out:1.15,along:1.55,turn:0,tall:2.3}),this.stand(r.bottle(),{side:1,out:2.75,along:2,turn:.2,tall:2.9}),this.stand(this.pile.group,{side:1,out:1.35,along:-.45,turn:.06,tall:.75}),this.stand(r.folder(),{side:1,out:2.95,along:-.5,turn:1.75,tall:.9}),this.group.add(this.moth.group)}get tray(){return this.pile.group.position}filed(e){this.pile.show(e)}press(e,t){this.pressing={at:e,height:t,clock:0}}startle(){this.kit.reducedMotion||this.flight<1||(this.perch=(this.perch+1)%Fh.length,this.flight=0,this.restless=14+Math.random()*12,this.mothFrom.copy(this.moth.group.position))}stand(e,t){this.group.add(e),this.things.push({group:e,berth:t})}update(e,t,i){const r=this.kit.reducedMotion;this.clock+=e;const s=this.settled&&!r?1-Math.exp(-7*e):1;for(const{group:o,berth:a}of this.things){o.visible=!(i&&a.wideOnly);const l=this.where(a,t,i),u=o===this.tool.group?this.toolHome:o.position;u.x+=(l.x-u.x)*s,u.y+=(l.y-u.y)*s,u.z=ql,o.rotation.z=a.turn+(i?Math.PI/2:0)}this.moveTool(e),this.moveMoth(e,this.where(Fh[this.perch],t,i),s),this.steam.forEach((o,a)=>{const l=r?(a+.5)/this.steam.length:(this.clock*.16+a/this.steam.length)%1,u=a*2.4+l*1.8;o.position.set(Math.cos(u)*.42*(.3+l),Math.sin(u)*.42*(.3+l),.95+l*2),o.scale.set(.35+l*1.5,.3+l*.8,1),o.rotation.z=u,o.material.opacity=Math.sin(l*Math.PI)*.09}),this.settled=!0}where(e,t,i){return i?{x:e.tall??e.along,y:e.side>0?t.top+e.out:t.bottom-e.out}:{x:e.side>0?t.right+e.out:t.left-e.out,y:e.along}}moveTool(e){const{group:t,patch:i}=this.tool;t.position.copy(this.toolHome),i.visible=this.pressing===null;const r=this.pressing;if(!r)return;if(r.clock+=e,r.clock>=tn.home||this.kit.reducedMotion){this.pressing=null,i.visible=!0;return}const s=r.clock,o=s<tn.up?Yl(s/(tn.down*.72)):1-Yl((s-tn.up-.08)/(tn.home-tn.up-.08)),a=2.1,l=s<tn.down?s<tn.down*.62?Yl(s/(tn.down*.62))*a:a*(1-((s-tn.down*.62)/(tn.down*.38))**2):s<tn.up?0:Math.sin(Math.PI*Math.min(1,(s-tn.up)/(tn.home-tn.up)*.92+.08))*a*.8;t.position.x+=(r.at.x-this.toolHome.x)*o,t.position.y+=(r.at.y-this.toolHome.y)*o,t.position.z=ql+r.height*o+Math.max(0,l)}moveMoth(e,t,i){const{group:r,wings:s}=this.moth;this.restless-=e,this.restless<=0&&this.startle();let o=.12+Math.max(0,Math.sin(this.clock*.9))**12*.9;if(this.flight<1){this.flight=Math.min(1,this.flight+e/1.5);const a=Yl(this.flight);this.mothTo.set(t.x,t.y,ql),r.position.lerpVectors(this.mothFrom,this.mothTo,a),r.position.z+=Math.sin(Math.PI*a)*2.2;const l=Math.sin(this.flight*17)*.3*Math.sin(Math.PI*a);r.position.x+=l,r.position.y+=Math.cos(this.flight*13)*.3*Math.sin(Math.PI*a);const u=Math.atan2(this.mothTo.y-this.mothFrom.y,this.mothTo.x-this.mothFrom.x)-Math.PI/2;r.rotation.z=u+l*2,o=.5+Math.sin(this.clock*46)*.85}else{r.position.set(r.position.x+(t.x-r.position.x)*i,r.position.y+(t.y-r.position.y)*i,ql);const a=Fh[this.perch].turn;r.rotation.z+=(a-r.rotation.z)*Math.min(1,e*3)}this.kit.reducedMotion&&(o=.15),s[0].rotation.y=-o,s[1].rotation.y=o}}const $l={low:24,medium:70,high:130},Oh=160,kh=120,Dg=5,ri=n=>(Math.random()-.5)*2*n;class yC{constructor(e){this.kit=e,this.group=new kt,this.sparks=[],this.nextSpark=0,this.scraps=[],this.nextScrap=0,this.ripples=[],this.nextRipple=0,this.clock=0;const t=yy(e,.2),i=(c,h,f,p)=>{const g=new Xt,y=new Zn(new Float32Array(c*3),3),v=new Zn(new Float32Array(c*3),3);y.setUsage(nc),v.setUsage(nc),g.setAttribute("position",y),p&&g.setAttribute("color",v);const d=new Wx({map:t,size:h,opacity:f,color:p?16777215:Ne.dust,vertexColors:p,transparent:!0,depthWrite:!1,blending:Zu,fog:!1}),m=new yE(g,d);return m.frustumCulled=!1,m.renderOrder=50,this.group.add(m),{cloud:m,places:y,colours:v}},r=i($l.high,.075,.34,!1);this.motes=r.cloud,this.motePlaces=r.places;for(let c=0;c<$l.high;c+=1)r.places.setXYZ(c,ri(9),ri(8),.4+Math.random()*6);const s=i(Oh,.1,1,!0);this.sparkPoints=s.cloud,this.sparkPlaces=s.places,this.sparkColours=s.colours;for(let c=0;c<Oh;c+=1)this.sparks.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,full:1,r:0,g:0,b:0});const o=pn(e,Ne.pointer,55,12,.12);this.scrapMesh=new Ad(new qn(.15,.1),new $n({map:o.map,bumpMap:o.bumpMap,roughness:.85,side:Vn}),kh),this.scrapMesh.castShadow=!0,this.scrapMesh.frustumCulled=!1;const a=new De,l=[Ne.paperFront,Ne.paperBack,Ne.brass,Ne.pointer];for(let c=0;c<kh;c+=1){const h=new Ot;h.scale.setScalar(0),h.updateMatrix(),this.scrapMesh.setMatrixAt(c,h.matrix),this.scrapMesh.setColorAt(c,a.set(l[c%l.length])),this.scraps.push({at:h,vx:0,vy:0,vz:0,spin:new F(ri(7),ri(7),ri(5)),life:0,floor:0})}this.scrapMesh.visible=!1,this.group.add(this.scrapMesh);const u=mC(e);for(let c=0;c<Dg;c+=1){const h=new Tt(new qn(1,1),new zi({map:u,transparent:!0,depthWrite:!1,fog:!1}));h.renderOrder=45,h.visible=!1,this.group.add(h),this.ripples.push({mesh:h,life:0,reach:1})}}spark(e,t,i,r,s,o,a){const l=this.sparks[this.nextSpark];this.nextSpark=(this.nextSpark+1)%Oh;const u=Math.random()*Math.PI*2,c=i*(.35+Math.random()*.65);l.x=e.x,l.y=e.y,l.z=t,l.vx=Math.cos(u)*c,l.vy=Math.sin(u)*c,l.vz=r*(.4+Math.random()*.8),l.full=a*(.6+Math.random()*.4),l.life=l.full,l.r=s.r*o,l.g=s.g*o,l.b=s.b*o}puff(e,t){if(this.kit.reducedMotion)return;const i=new De(Ne.dust),r=this.kit.quality==="low"?1:3;for(const[s,o]of e.slice(0,14))for(let a=0;a<r;a+=1){const l=Math.random();this.spark({x:s.x+(o.x-s.x)*l,y:s.y+(o.y-s.y)*l},t,.9,.5,i,.55,.7)}}dot(e,t){if(this.ripple(e,t,2.4,Ne.stamp,2.2),this.kit.reducedMotion)return;const i=new De(Ne.spark);for(let r=0;r<14;r+=1)this.spark(e,t+.05,2.4,1.6,i,2.6,.7)}sealed(e,t){if(this.ripple(e,t,4.6,Ne.spark,1.7),this.ripple(e,t,3,Ne.stamp,2.4),this.kit.reducedMotion)return;const i=new De(Ne.spark);for(let s=0;s<40;s+=1)this.spark(e,t+.05,4.4,2.4,i,3,1);const r=this.kit.quality==="low"?14:34;for(let s=0;s<r;s+=1){const o=Math.random()*Math.PI*2,a=1.6+Math.random()*3;this.scrap({x:e.x+Math.cos(o)*.6,y:e.y+Math.sin(o)*.6},t+.1,Math.cos(o)*a,Math.sin(o)*a,2.5+Math.random()*3,t)}}shower(e,t,i){this.kit.reducedMotion||Math.random()>e*14||this.scrap({x:t.x+ri(i),y:t.y+ri(i)},6,ri(.4),ri(.4),0,.15)}ripple(e,t,i,r,s){const o=this.ripples[this.nextRipple];this.nextRipple=(this.nextRipple+1)%Dg,o.life=1,o.reach=i,o.mesh.position.set(e.x,e.y,t+.03),o.mesh.material.color.set(r).multiplyScalar(this.kit.reducedMotion?1:s)}scrap(e,t,i,r,s,o){const a=this.scraps[this.nextScrap];this.nextScrap=(this.nextScrap+1)%kh,a.at.position.set(e.x,e.y,t),a.at.rotation.set(ri(3),ri(3),ri(3)),a.vx=i,a.vy=r,a.vz=s,a.life=3.2,a.floor=o}update(e){const t=this.kit.reducedMotion;if(this.clock+=e,this.motes.geometry.setDrawRange(0,$l[this.kit.quality]),!t){const s=this.motePlaces;for(let o=0;o<$l[this.kit.quality];o+=1){let a=s.getX(o)+Math.sin(this.clock*.3+o)*.11*e+.05*e;const l=s.getY(o)+Math.cos(this.clock*.23+o*1.7)*.12*e;let u=s.getZ(o)+Math.sin(this.clock*.19+o*.6)*.1*e;a>9&&(a-=18),(u<.3||u>7)&&(u=Math.min(7,Math.max(.3,u))),s.setXYZ(o,a,l,u)}s.needsUpdate=!0}let i=!1;this.sparks.forEach((s,o)=>{if(s.life>0){i=!0,s.life-=e;const l=Math.exp(-2.6*e);s.vx*=l,s.vy*=l,s.vz=s.vz*l-1.2*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z=Math.max(.02,s.z+s.vz*e)}const a=Math.max(0,s.life/s.full);this.sparkPlaces.setXYZ(o,s.x,s.y,s.z),this.sparkColours.setXYZ(o,s.r*a,s.g*a,s.b*a)}),this.sparkPoints.visible=i,i&&(this.sparkPlaces.needsUpdate=!0,this.sparkColours.needsUpdate=!0);let r=!1;this.scraps.forEach((s,o)=>{if(s.life<=0)return;r=!0,s.life-=e;const{at:a}=s;if(a.position.z<=s.floor+.03)a.position.z=s.floor+.03,a.rotation.set(0,0,a.rotation.z);else{const u=Math.exp(-1.7*e);s.vx*=u,s.vy*=u,s.vz=Math.max(-1.9,s.vz-7*e),a.position.x+=(s.vx+Math.sin(this.clock*5+o)*.4)*e,a.position.y+=(s.vy+Math.cos(this.clock*4+o)*.3)*e,a.position.z+=s.vz*e,a.rotation.x+=s.spin.x*e,a.rotation.y+=s.spin.y*e,a.rotation.z+=s.spin.z*e}a.scale.setScalar(Math.min(1,Math.max(0,s.life)/.5)),a.updateMatrix(),this.scrapMesh.setMatrixAt(o,a.matrix)}),this.scrapMesh.visible=r,r&&(this.scrapMesh.instanceMatrix.needsUpdate=!0);for(const s of this.ripples){s.life=Math.max(0,s.life-e*1.7),s.mesh.visible=s.life>0;const o=1-s.life;s.mesh.scale.setScalar(t?1.3:.8+(s.reach-.8)*(1-(1-o)**3)),s.mesh.material.opacity=s.life**1.4*.8}}}const Ug=32;class SC{constructor(){this.camera=new Gn(Ug,1,1,80),this.scale=.01,this.box={left:-3,right:3,bottom:-3,top:3},this.width=1,this.height=1,this.middle={x:0,y:0},this.settled=!1}jump(){this.settled=!1}aim(e,t,i,r,s){const o=this.settled?1-Math.exp(-7*s):1;this.settled=!0;const a=(c,h)=>c+(h-c)*o;this.box={left:a(this.box.left,e.left),right:a(this.box.right,e.right),bottom:a(this.box.bottom,e.bottom),top:a(this.box.top,e.top)},this.width=t,this.height=i;const l=Math.max(40,r.right-r.left),u=Math.max(40,r.bottom-r.top);this.scale=Math.max((this.box.right-this.box.left)/l,(this.box.top-this.box.bottom)/u),this.middle={x:(this.box.left+this.box.right)/2-((r.left+r.right)/2-t/2)*this.scale,y:(this.box.bottom+this.box.top)/2+((r.top+r.bottom)/2-i/2)*this.scale},this.camera.position.set(this.middle.x,this.middle.y,this.scale*i/2/Math.tan(Ug*Math.PI/360)),this.camera.lookAt(this.middle.x,this.middle.y,0)}toView(e){return{x:this.width/2+(e.x-this.middle.x)/this.scale,y:this.height/2-(e.y-this.middle.y)/this.scale}}}const Tu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Co{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const MC=new tm(-1,1,1,-1,0,1);class EC extends Xt{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}}const wC=new EC;class im{constructor(e){this._mesh=new Tt(wC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,MC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ey extends Co{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Yn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ya.clone(e.uniforms),this.material=new Yn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new im(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Fg extends Co{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class TC extends Co{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class AC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ae);this._width=i.width,this._height=i.height,t=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ey(Tu),this.copyPass.material.blending=cs,this.timer=new dw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Fg!==void 0&&(o instanceof Fg?i=!0:o instanceof TC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Kl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class bC extends Co{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ya.clone(Kl.uniforms),this.material=new ry({name:Kl.name,uniforms:this.uniforms,vertexShader:Kl.vertexShader,fragmentShader:Kl.fragmentShader}),this._fsQuad=new im(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Pp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Lp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Np?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Up?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ip&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class RC extends Co{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new De}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const CC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class yo extends Co{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(s,o,{type:An,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new bn(s,o,{type:An,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new bn(s,o,{type:An,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=CC;this.highPassUniforms=Ya.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ae(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ya.clone(Tu.uniforms),this.blendMaterial=new Yn({uniforms:this.copyUniforms,vertexShader:Tu.vertexShader,fragmentShader:Tu.fragmentShader,premultipliedAlpha:!0,blending:Zu,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new zi,this._fsQuad=new im(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ae(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=yo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=yo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Yn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Yn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}yo.BlurDirectionX=new ae(1,0);yo.BlurDirectionY=new ae(0,1);const PC={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vAt; void main() { vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse;
    varying vec2 vAt;
    const float MOST = 16.0;
    float held(float n) { return n > 0.0 ? min(n, MOST) : (n <= 0.0 ? 0.0 : MOST); }
    vec3 at(vec2 off) {
      vec4 c = texture2D(tDiffuse, vAt + off);
      return vec3(held(c.r), held(c.g), held(c.b));
    }
    void main() {
      vec3 c = at(vec2(0.0));
      if (max(c.r, max(c.g, c.b)) >= MOST) {
        vec2 px = 2.0 / vec2(textureSize(tDiffuse, 0));
        c = min(min(at(vec2(px.x, 0.0)), at(vec2(-px.x, 0.0))), min(at(vec2(0.0, px.y)), at(vec2(0.0, -px.y))));
      }
      gl_FragColor = vec4(min(c, vec3(6.0)), 1.0);
    }`};class LC{constructor(e,t,i){this.kit=e,this.scene=t,this.camera=i,this.composer=null,this.bloom=null,this.size=new ae,this.now=new ae,this.made="low"}render(e){var r;const{quality:t}=this.kit;if(t!==this.made&&this.drop(),t==="low"){e.render(this.scene,this.camera);return}e.getDrawingBufferSize(this.now);const i=this.composer??this.make(e,t);this.now.equals(this.size)||(this.size.copy(this.now),i.setSize(this.size.x,this.size.y),t==="medium"&&((r=this.bloom)==null||r.setSize(this.size.x/2,this.size.y/2))),i.render()}make(e,t){const i=new bn(this.now.x,this.now.y,{type:An,samples:t==="high"?4:2}),r=new AC(e,i);return this.bloom=new yo(this.now.clone(),.32,.5,1.3),r.addPass(new RC(this.scene,this.camera)),r.addPass(new Ey(PC)),r.addPass(this.bloom),r.addPass(new bC),this.composer=r,this.made=t,this.size.set(0,0),r}drop(){var e,t;(e=this.bloom)==null||e.dispose(),(t=this.composer)==null||t.dispose(),this.composer=null,this.bloom=null,this.made=this.kit.quality}}const Li=[{name:"Corner to corner",size:4,creases:[[2,0,2,4],[0,2,4,2]],dots:[{x:.5,y:3.5}],stamp:[3.5,.5],best:2,hint:"The side you point at turns over. The stamp stays where it is."},{name:"First things first",size:4,creases:[[1,0,1,4],[2,0,2,4],[0,3,4,3]],dots:[{x:.5,y:3.5},{x:1.5,y:2.5}],stamp:[2.5,3.5],best:3,hint:"A fold goes through every layer, so each layer needs a crease there. Order matters."},{name:"Three to one",size:4,creases:[[1,0,1,4],[2,0,2,4],[3,0,3,4],[0,1,4,1],[0,3,4,3]],dots:[{x:.5,y:1.5},{x:1.5,y:.5},{x:3.5,y:.5}],stamp:[2.5,1.5],best:3,hint:"Three dots, three folds. Make each fold carry as much as it can."},{name:"The long way round",size:5,creases:[[1,0,1,5],[2,0,2,5],[4,0,4,5],[0,1,5,1],[0,3,5,3]],dots:[{x:3.5,y:3.5},{x:4.5,y:2.5}],stamp:[2.5,2.5],best:4,hint:"Folding the stamp side over can be the way to bring a dot back to it."},{name:"On the slant",size:5,creases:[[0,0,5,5],[1,0,1,5],[0,2,5,2],[3,0,3,5],[0,4,5,4]],dots:[{x:.5,y:.5},{x:.5,y:4.5},{x:1.5,y:3.5}],stamp:[4.5,.5],best:4,news:"A slanted crease joins the straight ones. Folded, it turns a row into a column.",hint:"The slanted crease swaps left and right for top and bottom."},{name:"Windows",size:5,holes:[[2,1],[2,3]],creases:[[1,0,1,5],[0,2,5,2],[0,3,5,3],[3,0,3,1],[3,2,3,3],[3,4,3,5],[2,0,2,1],[2,4,2,5],[4,0,4,5]],dots:[{x:3.5,y:2.5},{x:4.5,y:1.5}],stamp:[1.5,2.5],best:4,news:"New: holes. Where there is no paper, a fold needs no crease.",hint:"A crease broken by a hole still folds: the gap is no paper at all."},{name:"Both sides",size:6,creases:[[1,0,1,6],[2,0,2,6],[4,0,4,6],[0,1,6,1],[0,3,6,3],[0,4,6,4]],dots:[{x:3.5,y:2.5,face:"back"},{x:3.5,y:3.5},{x:4.5,y:2.5}],stamp:[2.5,2.5],best:4,news:"New: printed on both sides. A faint dot is on the back: turn it over to show its ink.",hint:"Every dot must lie on the stamp ink up. A back dot needs an odd number of turns."},{name:"Cross windows",size:6,holes:[[2,2],[3,3]],creases:[[1,0,1,6],[2,0,2,2],[2,3,2,6],[4,0,4,3],[4,4,4,6],[0,2,6,2],[0,4,6,4],[0,5,6,5]],dots:[{x:.5,y:5.5},{x:5.5,y:2.5}],stamp:[.5,1.5],best:5,hint:"Each piece of a broken crease folds once the hole lines up with the gap."},{name:"Into the middle",size:6,holes:[[2,2],[3,3]],creases:[[1,0,1,6],[2,0,2,2],[2,3,2,6],[4,0,4,3],[4,4,4,6],[0,2,6,2],[0,4,6,4],[0,5,6,5]],dots:[{x:.5,y:1.5,face:"back"},{x:.5,y:2.5},{x:5.5,y:5.5}],stamp:[3.5,1.5],best:5,hint:"The same windows, a new stamp, and a dot on the back. Count the turns each dot makes."},{name:"The last sheet",size:6,holes:[[3,2],[2,3]],creases:[[1,0,1,6],[2,0,2,3],[2,4,2,6],[3,0,3,2],[3,3,3,6],[5,0,5,6],[0,1,6,1],[0,2,3,2],[4,2,6,2],[0,4,6,4]],dots:[{x:.5,y:.5},{x:.5,y:5.5,face:"back"},{x:2.5,y:.5}],stamp:[4.5,.5],best:6,hint:"Holes, broken creases and both faces. Plan from the stamp backwards."}],Og={size:4,creases:[[0,4,4,0],[0,0,4,4]],dots:[{x:.9,y:2},{x:2,y:3.1}]},NC={x:1.1,y:0},Zl=Math.SQRT1_2,kg=[{line:{nx:Zl,ny:Zl,d:0},side:-1},{line:{nx:Zl,ny:-Zl,d:0},side:-1}];function rs(n){return{x:n.stamp[0]-n.size/2,y:n.stamp[1]-n.size/2}}const gt=1e-4,Bg={a:1,b:0,c:0,d:1,x:0,y:0};function rm(n,e){const t=Math.hypot(e.x-n.x,e.y-n.y);let i=-(e.y-n.y)/t,r=(e.x-n.x)/t;return(i<-gt||Math.abs(i)<=gt&&r<0)&&(i=-i,r=-r),{nx:i,ny:r,d:i*n.x+r*n.y}}function wy(n){const e=t=>String(Math.round(t*500)+0);return`${e(n.nx)}:${e(n.ny)}:${e(n.d)}`}function So(n,e){return n.nx*e.x+n.ny*e.y-n.d}function hr(n,e){return-n.ny*e.x+n.nx*e.y}function Di(n,e,t=0){return{x:n.nx*(n.d+t)-n.ny*e,y:n.ny*(n.d+t)+n.nx*e}}function oc(n,e){return{x:n.a*e.x+n.b*e.y+n.x,y:n.c*e.x+n.d*e.y+n.y}}function IC(n,e){const{nx:t,ny:i,d:r}=e,s=1-2*t*t,o=-2*t*i,a=1-2*i*i;return{a:s*n.a+o*n.c,b:s*n.b+o*n.d,x:s*n.x+o*n.y+2*r*t,c:o*n.a+a*n.c,d:o*n.b+a*n.d,y:o*n.x+a*n.y+2*r*i}}function Ty(n){return n.a*n.d-n.b*n.c<0}function ac(n,e,t){return{x:n.x+(e.x-n.x)*t,y:n.y+(e.y-n.y)*t}}function Ay(n,e,t=gt){let i=!1,r=!1;for(let s=0;s<n.length;s+=1){const o=n[s],a=n[(s+1)%n.length],l=Math.hypot(a.x-o.x,a.y-o.y)||1,u=((a.x-o.x)*(e.y-o.y)-(a.y-o.y)*(e.x-o.x))/l;u>t&&(i=!0),u<-t&&(r=!0)}return!(i&&r)}function DC(n,e,t){let i=0,r=1;for(let s=0;s<n.length;s+=1){const o=n[s],a=n[(s+1)%n.length],l=Math.hypot(a.x-o.x,a.y-o.y)||1,u=p=>((a.x-o.x)*(p.y-o.y)-(a.y-o.y)*(p.x-o.x))/l,c=u(e),h=u(t);if(c<-gt&&h<-gt)return null;if(Math.abs(h-c)<gt*.01)continue;const f=c/(c-h);c<-gt?i=Math.max(i,f):h<-gt&&(r=Math.min(r,f))}return r-i<gt?null:[ac(e,t,i),ac(e,t,r)]}function sa(n){const e=[...n].sort((i,r)=>i.from-r.from),t=[];for(const i of e){const r=t[t.length-1];r&&i.from<=r.to+.001?t[t.length-1]={from:r.from,to:Math.max(r.to,i.to)}:t.push(i)}return t}function UC(n,e){const t=[];let i=n.from;for(const r of e)if(!(r.to<=i)){if(r.from>=n.to)break;r.from>i+.001&&t.push({from:i,to:r.from}),i=Math.max(i,r.to)}return n.to>i+.001&&t.push({from:i,to:n.to}),t}class FC{constructor(e){this.kit=e,this.ctx=e.hud.canvas.getContext("2d")}clear(){var e;(e=this.ctx)==null||e.clearRect(0,0,this.kit.hud.canvas.width,this.kit.hud.canvas.height)}draw(e,t,i){const{ctx:r}=this;if(!r)return;this.clear();const{free:s}=this.kit.hud.layout();r.save(),r.beginPath(),r.rect(s.left,s.top,s.right-s.left,s.bottom-s.top),r.clip(),r.lineCap="round",r.lineJoin="round";const{hold:o}=t;if(o){const{line:u,span:c,foldable:h}=o.crease,f=hr(u,t.at),p=f+.5<c.to-.45?.5:-.5,g=Math.min(c.to-.45,Math.max(c.from+.45,f+p)),y=(v,d)=>e.toView(Di(u,g+d,v*o.side));if(h)this.arrow(r,y(.62,0),y(0,.36),y(-.62,0));else{const v=o.crease.stiff[0],d=e.toView(Di(u,v?(v.from+v.to)/2:g));this.stroke(r,()=>{r.moveTo(d.x-8,d.y-8),r.lineTo(d.x+8,d.y+8),r.moveTo(d.x+8,d.y-8),r.lineTo(d.x-8,d.y+8)})}}const a=e.toView(t.at),l=i?7:10;this.stroke(r,()=>{r.moveTo(a.x+l,a.y),r.arc(a.x,a.y,l,0,Math.PI*2)}),r.fillStyle=Ne.pointer,r.beginPath(),r.arc(a.x,a.y,i?4:2.5,0,Math.PI*2),r.fill(),r.restore()}arrow(e,t,i,r){const s=Math.atan2(r.y-i.y,r.x-i.x);this.stroke(e,()=>{e.moveTo(t.x,t.y),e.quadraticCurveTo(i.x,i.y,r.x,r.y),e.moveTo(r.x-Math.cos(s-.55)*12,r.y-Math.sin(s-.55)*12),e.lineTo(r.x,r.y),e.lineTo(r.x-Math.cos(s+.55)*12,r.y-Math.sin(s+.55)*12)})}stroke(e,t){for(const[i,r]of[[Ne.pointerEdge,6],[Ne.pointer,3]])e.strokeStyle=i,e.lineWidth=r,e.beginPath(),t(),e.stroke()}}function by(n){const e=n.size/2,t=(s,o)=>({x:s-e,y:o-e}),i=[],r=n.holes??[];if(r.length===0)i.push({outline:[t(0,0),t(n.size,0),t(n.size,n.size),t(0,n.size)],edges:["rim","rim","rim","rim"],at:Bg,layer:0});else{const s=(a,l)=>a>=0&&l>=0&&a<n.size&&l<n.size&&!r.some(([u,c])=>u===a&&c===l),o=(a,l)=>s(a,l)?"seam":"rim";for(let a=0;a<n.size;a+=1)for(let l=0;l<n.size;l+=1)s(l,a)&&i.push({outline:[t(l,a),t(l+1,a),t(l+1,a+1),t(l,a+1)],edges:[o(l,a-1),o(l+1,a),o(l,a+1),o(l-1,a)],at:Bg,layer:0})}return{pieces:i,creases:n.creases.map(([s,o,a,l])=>({from:t(s,o),to:t(a,l)})),dots:n.dots.map(s=>({...t(s.x,s.y),face:s.face??"front"}))}}function so(n){return n.outline.map(e=>oc(n.at,e))}function zg(n,e,t){const i=n.outline.length,r=so(n).map(a=>So(e,a)*t);if(r.every(a=>a<gt))return null;const s=[],o=[];for(let a=0;a<i;a+=1){const l=(a+1)%i,u=r[a],c=r[l],h=Math.abs(u)<gt&&Math.abs(c)<gt;u>-gt&&(s.push(n.outline[a]),u<gt&&c<-gt?o.push("fold"):o.push(h&&n.edges[a]==="seam"?"fold":n.edges[a])),(u>gt&&c<-gt||u<-gt&&c>gt)&&(s.push(ac(n.outline[a],n.outline[l],u/(u-c))),o.push(u>0?"fold":n.edges[a]))}return s.length<3?null:{outline:s,edges:o,at:n.at,layer:n.layer}}function Hg(n){return n.reduce((e,t)=>Math.max(e,t.layer),0)}function Ry(n,e){const t=[],i=[],r=e.side===1?-1:1;for(const s of n.pieces){const o=zg(s,e.line,e.side),a=zg(s,e.line,r);o&&i.push(o),a&&t.push(a)}return{still:t,moving:i,hinge:(Hg(t)+Hg(i)+1)/2}}function Cy(n,e){const{still:t,moving:i,hinge:r}=Ry(n,e),s=i.map(o=>({...o,at:IC(o.at,e.line),layer:Math.round(r*2)-o.layer}));return{...n,pieces:[...t,...s]}}function Py(n,e){const t=[];for(const i of n.creases){const r=DC(e.outline,i.from,i.to);if(!r)continue;const s=rm(r[0],r[1]);e.outline.some((a,l)=>e.edges[l]!=="seam"&&Math.abs(So(s,a))<gt&&Math.abs(So(s,e.outline[(l+1)%e.outline.length]))<gt)||t.push([oc(e.at,r[0]),oc(e.at,r[1])])}return t}function OC(n,e){const t=so(n),i=t.map(a=>So(e,a)),r=[];let s=!1;for(let a=0;a<t.length;a+=1){const l=(a+1)%t.length;Math.abs(i[a])<gt&&r.push(hr(e,t[a])),Math.abs(i[a])<gt&&Math.abs(i[l])<gt&&n.edges[a]==="seam"&&(s=!0),(i[a]>gt&&i[l]<-gt||i[a]<-gt&&i[l]>gt)&&r.push(hr(e,ac(t[a],t[l],i[a]/(i[a]-i[l]))))}return!(i.some(a=>a>gt)&&i.some(a=>a<-gt))&&!s||r.length<2?null:{from:Math.min(...r),to:Math.max(...r)}}function lc(n){const e=new Map,t=[];for(const r of n.pieces){const s=new Map;for(const[o,a]of Py(n,r)){const l=rm(o,a),u=wy(l),c=hr(l,o),h=hr(l,a),f={from:Math.min(c,h),to:Math.max(c,h)},p=e.get(u)??{line:l,parts:[]};p.parts.push(f),e.set(u,p),s.set(u,[...s.get(u)??[],f])}t.push(s)}const i=[];for(const[r,{line:s,parts:o}]of e){const a=[],l=[];if(n.pieces.forEach((c,h)=>{const f=OC(c,s);f&&(l.push(f),a.push(...UC(f,sa(t[h].get(r)??[]))))}),l.length===0)continue;const u=sa(l);i.push({key:r,line:s,creased:sa(o),stiff:sa(a),span:{from:u[0].from,to:u[u.length-1].to},foldable:a.length===0})}return i}function Ly(n,e){for(const t of n)if(Ay(t.outline,e))return{p:oc(t.at,e),layer:t.layer,inkUp:e.face==="front"!==Ty(t.at)};return null}function Gg(n,e){return n.dots.map(t=>{const i=Ly(n.pieces,t);return i===null||Math.hypot(i.p.x-e.x,i.p.y-e.y)>=.01?"off":i.inkUp?"up":"down"})}function Bh(n){const e={left:1/0,right:-1/0,bottom:1/0,top:-1/0};for(const t of n.pieces)for(const i of so(t))e.left=Math.min(e.left,i.x),e.right=Math.max(e.right,i.x),e.bottom=Math.min(e.bottom,i.y),e.top=Math.max(e.top,i.y);return e}const kC=.46,BC=.32,Vg=.13;class Wg{constructor(e){this.level=e,this.turns=[],this.moves=[],this.shelved=[],this.sheet=by(e),this.lines=lc(this.sheet)}get folds(){return this.moves.length}get onStamp(){return Gg(this.sheet,rs(this.level)).filter(e=>e==="up").length}get faceDown(){return Gg(this.sheet,rs(this.level)).filter(e=>e==="down").length}get solved(){return this.onStamp===this.sheet.dots.length}get canUndo(){return this.moves.length>0||this.shelved.length>0}fold(e){const t={fold:e,before:this.sheet,after:Cy(this.sheet,e)};this.moves.push(t),this.shelved=[],this.turns.push({fold:e,flat:t.before,back:!1,seconds:kC}),this.lie(t.after)}undo(){const e=this.moves.pop();if(e)return this.turns.push({fold:e.fold,flat:e.before,back:!0,seconds:BC}),this.lie(e.before),!0;if(this.shelved.length===0)return!1;this.moves=this.shelved,this.shelved=[];for(const t of this.moves)this.turns.push({fold:t.fold,flat:t.before,back:!1,seconds:Vg});return this.lie(this.moves[this.moves.length-1].after),!0}restart(){if(this.moves.length===0)return!1;this.shelved=this.moves,this.moves=[];for(const e of[...this.shelved].reverse())this.turns.push({fold:e.fold,flat:e.before,back:!0,seconds:Vg});return this.lie(this.shelved[0].before),!0}lie(e){this.sheet=e,this.lines=lc(e)}}const zC=1/.0024,HC=1.35/.006,GC=300,VC=1.5;class WC{constructor(){this.at={x:0,y:0},this.hold=null,this.dragged=0,this.ready=!0,this.wait=0}reset(e){this.at=e,this.hold=null,this.ready=!1,this.wait=0}update(e,t,i,r,s){const o=t.device==="touch"?HC:t.device==="gamepad"?GC:zC,a=t.look.x*o,l=t.look.y*o;this.dragged+=Math.hypot(a,l),(a!==0||l!==0)&&(this.at={x:this.at.x+a*s,y:this.at.y+l*s});const u=Math.hypot(t.move.x,t.move.y);this.wait-=e,u<.3?(this.ready=!0,this.wait=0):u>.55&&(this.ready||this.wait<=0)&&(this.wait=this.ready?.42:.2,this.ready=!1,this.step({x:t.move.x/u,y:t.move.y/u},i));const c=.12;this.at={x:Math.min(r.right-c,Math.max(r.left+c,this.at.x)),y:Math.min(r.top-c,Math.max(r.bottom+c,this.at.y))},this.grab(i)}grab(e){let t=null,i=VC;for(const s of e){const o=So(s.line,this.at),a=hr(s.line,this.at),l=Math.max(s.span.from-a,a-s.span.to,0),u=Math.hypot(o,l)+(s.foldable?0:.12);if(u>=i)continue;i=u;const c=this.hold,h=Math.abs(o)<.03&&c&&c.crease.key===s.key?c.side:o>=0?1:-1;t={crease:s,side:h}}const r=this.hold;t&&r&&t.crease===r.crease&&t.side===r.side||(this.hold=t)}step(e,t){let i=null,r=1/0;for(const s of t)for(const o of[1,-1]){const{from:a,to:l}=s.span,u=(a+l)/2,c=Math.min(l-.3,Math.max(a+.3,hr(s.line,this.at)));for(const h of[u,c,(a+u)/2,(l+u)/2]){const f=Di(s.line,h,o*.24);if(t.some(x=>x!==s&&Math.abs(So(x.line,f))<.26)||this.hold&&this.hold.crease.key===s.key&&this.hold.side===o)continue;const g=f.x-this.at.x,y=f.y-this.at.y,v=g*e.x+y*e.y,d=Math.abs(g*e.y-y*e.x);if(v<.08||d>v*2.2)continue;const m=v+d*1.8;m<r&&(r=m,i=f)}}i&&(this.at=i)}fold(){return this.hold&&this.hold.crease.foldable?{line:this.hold.crease.line,side:this.hold.side}:null}}const Jl=.3;function ya(n,e){return(e.x-n.at.x)*n.out.x+(e.y-n.at.y)*n.out.y}function Xg(n,e){const t=[];return n.forEach((i,r)=>{const s=n[(r+1)%n.length],o=e(i.p),a=e(s.p);if(o>=-1e-6&&t.push(i),o>1e-6&&a<-1e-6||o<-1e-6&&a>1e-6){const l=o/(o-a),u=(c,h)=>({x:c.x+(h.x-c.x)*l,y:c.y+(h.y-c.y)*l});t.push({p:u(i.p,s.p),uv:u(i.uv,s.uv)})}}),t}function XC(n,e){const t=n.map(o=>ya(e,o.p)),i=Math.floor(Math.min(...t)/Jl+1e-4),r=Math.ceil(Math.max(...t)/Jl-1e-4);if(r-i<=1)return[[...n]];const s=[];for(let o=i;o<r;o+=1){const a=Xg(Xg(n,l=>ya(e,l)-o*Jl),l=>(o+1)*Jl-ya(e,l));a.length>2&&s.push(a)}return s}const qC=n=>{const e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function YC(n,e,t,i,r,s){const o=s*Math.PI,a=qC((s-.04)/.26),l=Math.sin(o)*(.2*(1-a)-.13*a),{at:u,out:c,run:h,z:f}=r;for(let p=0;p<n.length;p+=3){const g=n[p]-u.x,y=n[p+1]-u.y,v=g*c.x+y*c.y,d=g*h.x+y*h.y,m=n[p+2]-f,x=o+l*v,S=Math.sin(x),A=Math.cos(x),T=Math.abs(l)>1e-4,_=(T?(S-Math.sin(o))/l:v*A)-m*S,M=(T?(Math.cos(o)-A)/l:v*S)+m*A;t[p]=u.x+h.x*d+c.x*_,t[p+1]=u.y+h.y*d+c.y*_,t[p+2]=f+M;const P=e[p+2];i[p]=-c.x*S*P,i[p+1]=-c.y*S*P,i[p+2]=A*P}}function $C(n){const e=new qp,t=[],i=(o,a,l,u,c=Gr)=>{const h=new Tt(new Ss(...l),new zi({color:new De(o).multiplyScalar(a),side:c}));h.position.set(...u),e.add(h),t.push(h)};i(Ne.wood,.45,[24,24,24],[0,0,6],Tn),i(Ne.sky,.55,[16,16,.2],[0,0,14]),i(Ne.lamp,14,[3,3,.4],[-4,5,10]);for(const o of[-2.6,2.6])for(const a of[4,8.6])i(Ne.window,5,[.2,4.6,4],[11,o,a]);const r=new $a(n.renderer),s=r.fromScene(e).texture;r.dispose();for(const o of t)o.geometry.dispose(),o.material.dispose();return s}const Ql=84,Yo=10,zh=.14,jl=-.03,Ui=new F(-5,6.5,13),KC=Ui.clone(),qg=3;class ZC{constructor(e){this.kit=e,this.scene=new qp,this.fog=new Xp(Ne.night,16,26),this.mat=new kt,this.matGoal=0,this.glow=0,this.sealGlow=0;const{scene:t}=this;t.background=new De(Ne.night),t.fog=this.fog,this.environment=$C(e),t.environment=this.environment,t.environmentIntensity=.14;const i=dC(e);for(const f of[i.map,i.bumpMap])f.repeat.set(Ql/13,Ql/13);const r=new Tt(new qn(Ql,Ql),new $n({map:i.map,bumpMap:i.bumpMap,bumpScale:1.6,roughness:.5}));r.position.z=jl-zh,r.receiveShadow=!0,t.add(r);const s=fC(e,Yo),o=new Tt(new br(Yo+.06,Yo+.06,zh,3,.06),new $n({color:Ne.mat,bumpMap:s.relief,bumpScale:.5,roughness:.9}));o.position.z=jl-zh/2-.004,o.castShadow=!0,o.receiveShadow=!0;const a=new Tt(new qn(Yo,Yo),new $n({map:s.colour,bumpMap:s.relief,bumpScale:.7,roughness:.78}));a.position.z=jl,a.receiveShadow=!0,this.mat.add(o,a),t.add(this.mat),this.lamp=new cw(Ne.lamp,qg,0,.7,1,0),this.lamp.position.copy(Ui),this.lamp.target.position.set(0,0,0),this.lamp.castShadow=!0,this.lamp.shadow.camera.near=5,this.lamp.shadow.camera.far=26,this.lamp.shadow.bias=-2e-4,this.lamp.shadow.normalBias=.012,this.lamp.shadow.radius=3,t.add(this.lamp,this.lamp.target);const l=new Ld(Ne.window,.35);l.position.set(9,-3,6),t.add(l,new sy(Ne.sky,Ne.mat,.62));const u=vC(e),c=new qn(1,1),h=(f,p)=>new $n({map:f,bumpMap:f,bumpScale:.4,roughness:p,transparent:!0,depthWrite:!1,emissiveMap:f,emissive:Ne.stamp,emissiveIntensity:0});this.printed=new Tt(c,h(u,.7)),this.printed.position.z=jl+.01,this.printed.receiveShadow=!0,this.through=new Tt(c,h(u,.85)),this.through.renderOrder=20,this.seal=new Tt(new qn(1.5,1.5),h(My(e),.55)),this.seal.renderOrder=30,this.seal.visible=!1,t.add(this.printed,this.through,this.seal),this.setQuality()}setQuality(){var t;const e=this.kit.quality==="low"?1024:2048;this.lamp.shadow.mapSize.x!==e&&(this.lamp.shadow.mapSize.set(e,e),(t=this.lamp.shadow.map)==null||t.dispose(),this.lamp.shadow.map=null)}alignTo(e){this.matGoal=e%2*.5}setStamp(e){this.seal.visible=!1,this.printed.position.set(e.x,e.y,this.printed.position.z),this.through.position.set(e.x,e.y,0)}setPaper(e,t,i){this.through.material.depthTest=t,this.through.position.z=e+.01,this.through.material.opacity=i}setSeal(e,t,i){this.seal.visible=!0,this.seal.position.set(e.x,e.y,t),this.seal.scale.setScalar(i),this.seal.rotation.z=-.16}flash(e){this.glow=Math.max(this.glow,e)}flashSeal(){this.sealGlow=1,this.glow=Math.max(this.glow,1.2)}tick(e,t,i){this.fog.near=t*1.01,this.fog.far=t*1.8,this.glow=Math.max(0,this.glow-e*2.2),this.sealGlow=Math.max(0,this.sealGlow-e*1.1);const r=this.kit.reducedMotion,s=r?0:this.glow;this.lamp.intensity=qg*(1+.2*s);for(const c of[this.printed,this.through])c.scale.setScalar(1+.22*s),c.material.emissiveIntensity=.12+1.6*s*s;this.seal.material.emissiveIntensity=.1+(r?0:1.7*this.sealGlow**2);const o=r?1:1-Math.exp(-6*e),a=this.mat.position.x+(this.matGoal-this.mat.position.x)*o;this.mat.position.set(a,a,0);const l=r?1:1-Math.exp(-3*e),{target:u}=this.lamp;u.position.set(u.position.x+(i.x-u.position.x)*l,u.position.y+(i.y-u.position.y)*l,0),Ui.copy(KC).add(u.position),this.lamp.position.copy(Ui)}}const Sn=.012,eu=.3,Hh=.125,Yg=.13;class Fs{constructor(e){this.hinge=e,this.points=[],this.normals=[],this.uvs=[],this.colours=[]}add(e,t,i,r,s,o){this.points.push(e.x,e.y,t),this.normals.push(0,0,i),this.uvs.push(r.x,r.y),this.colours.push(s.r,s.g,s.b,o)}polygon(e,t,i,r,s=1,o=e){const a=e.map((l,u)=>({p:l,uv:o[u]}));for(const l of this.hinge?XC(a,this.hinge):[a])for(let u=1;u+1<l.length;u+=1){const c=i>0?[0,u,u+1]:[0,u+1,u];for(const h of c)this.add(l[h].p,t,i,l[h].uv,r,s)}}disc(e,t,i,r,s,o,a){const l=[];for(let u=0;u<a;u+=1){const c=u/a*Math.PI*2;l.push({x:e.x+Math.cos(c)*t,y:e.y+Math.sin(c)*t})}this.polygon(l,i,r,s,o)}ring(e,t,i,r,s,o,a,l){const u=(c,h)=>({x:e.x+Math.cos(c/l*Math.PI*2)*h,y:e.y+Math.sin(c/l*Math.PI*2)*h});for(let c=0;c<l;c+=1)this.polygon([u(c,i),u(c,t),u(c+1,t),u(c+1,i)],r,s,o,a)}build(){if(this.points.length===0)return null;const e=new Xt;return e.setAttribute("position",new lt(this.points,3)),e.setAttribute("normal",new lt(this.normals,3)),e.setAttribute("uv",new lt(this.uvs,2)),e.setAttribute("color",new lt(this.colours,4)),e}}const $g=new De(1,1,1),Kg=new De(0,0,0),Gh=new De(Ne.ink),Zg=new De(Ne.paperEdge),JC=new De(Ne.crease),QC=new De(Ne.creaseStiff),jC=new De(Ne.stiff),e2=new De(Ne.held);class t2{constructor(e){this.kit=e,this.group=new kt,this.height=0,this.still=new kt,this.flap=new kt,this.built=[],this.showing=null,this.hinge=null,this.bending=[],this.castFrom=null;const t=hC(e),i=(s,o)=>new $n({map:s,bumpMap:t.relief,bumpScale:.8,roughness:o,emissiveMap:s,emissive:16777215,emissiveIntensity:.12}),r=pn(e,"#ffffff",29,10,.16);for(const s of[r.map,r.bumpMap])s.repeat.set(.7,.7);this.front=i(t.front,.86),this.back=i(t.back,.74),this.rim=new $n({map:r.map,bumpMap:r.bumpMap,bumpScale:.4,vertexColors:!0,roughness:.9,transparent:!0,depthWrite:!1}),this.print=new rw({map:r.map,bumpMap:r.bumpMap,bumpScale:.3,vertexColors:!0,roughness:1,specularIntensity:.12,transparent:!0,depthWrite:!1}),this.shade=new zi({vertexColors:!0,transparent:!0,depthWrite:!1}),this.flapShade=new zi({vertexColors:!0,transparent:!0,depthWrite:!1}),this.cast=new Tt(new Xt,new zi({color:0,transparent:!0,opacity:.3,depthFunc:Ju,side:Vn})),this.cast.frustumCulled=!1,this.cast.renderOrder=6,this.cast.visible=!1,this.group.add(this.still,this.flap,this.cast)}show(e){var c,h,f,p;const t=this.showing;if(t&&t.sheet===e.sheet&&t.lines===e.lines&&t.held===e.held&&((c=t.fold)==null?void 0:c.line)===((h=e.fold)==null?void 0:h.line)&&((f=t.fold)==null?void 0:f.side)===((p=e.fold)==null?void 0:p.side))return;this.showing=e,this.clear();const{sheet:i,fold:r}=e;if(this.height=Ny(i),!r){this.fill(this.still,i.pieces,e,this.shade,null);return}const{still:s,moving:o,hinge:a}=Ry(i,r),{line:l,side:u}=r;this.hinge={at:Di(l,0),out:{x:l.nx*u,y:l.ny*u},run:{x:-l.ny,y:l.nx},z:a*Sn},this.fill(this.still,s,e,this.shade,null),this.fill(this.flap,o,e,this.flapShade,this.hinge),e.held&&this.markHeld(e.held),this.lift(0)}lift(e){const{hinge:t}=this;if(!t)return;for(const r of this.bending)YC(r.flat,r.up,r.places,r.facing,t,e),r.geometry.getAttribute("position").needsUpdate=!0,r.geometry.getAttribute("normal").needsUpdate=!0;const i=Math.min(e,1-e);if(this.flapShade.opacity=Math.max(0,1-i*40),this.cast.visible=this.kit.quality==="low"&&i>.01&&this.castFrom!==null,this.cast.visible&&this.castFrom){const r=this.height+.004,{places:s}=this.castFrom,o=this.cast.geometry.getAttribute("position");for(let a=0;a<o.count;a+=1){const l=(Ui.z-r)/(Ui.z-Math.max(r,s[a*3+2]));o.setXYZ(a,Ui.x+(s[a*3]-Ui.x)*l,Ui.y+(s[a*3+1]-Ui.y)*l,r)}o.needsUpdate=!0,this.cast.material.opacity=Math.min(1,i*8)*.32}}landing(e,t){const{line:i,side:r}=t,s={at:Di(i,0),out:{x:-i.nx*r,y:-i.ny*r}},o=[],a=e.pieces.reduce((l,u)=>Math.max(l,u.layer),0);for(const l of e.pieces){if(l.layer!==a)continue;const u=so(l);u.forEach((c,h)=>{const f=u[(h+1)%u.length];l.edges[h]!=="seam"&&Math.max(ya(s,c),ya(s,f))>.05&&o.push([c,f])})}return o}clear(){this.still.clear(),this.flap.clear();for(const e of this.built)e.dispose();this.built.length=0,this.bending.length=0,this.hinge=null,this.castFrom=null,this.cast.visible=!1}put(e,t,i,r,s){const o=t.build();if(!o)return;this.built.push(o);const a=new Tt(o,i);if(a.renderOrder=r,a.castShadow=s,a.receiveShadow=i!==this.shade&&i!==this.flapShade,e.add(a),e!==this.flap)return;a.frustumCulled=!1;const l=new Float32Array(o.getAttribute("position").array),u=new Float32Array(o.getAttribute("normal").array);o.setAttribute("position",new Zn(l,3).setUsage(nc)),o.setAttribute("normal",new Zn(u,3).setUsage(nc));const c={geometry:o,flat:l.slice(),up:u.slice(),places:l,facing:u};this.bending.push(c),!(i!==this.front||this.kit.quality!=="low")&&(this.castFrom=c,this.cast.geometry.dispose(),this.cast.geometry=new Xt,this.cast.geometry.setAttribute("position",new Zn(new Float32Array(l.length),3)))}fill(e,t,i,r,s){if(t.length===0)return;const o=new Fs(s),a=new Fs(s),l=new Fs(s),u=new Fs(null);let c=1/0,h=0;for(const g of t){const y=g.layer*Sn;c=Math.min(c,y),h=Math.max(h,y+Sn*.4);const v=Ty(g.at);let d=so(g),m=g.outline.map(S=>({x:S.x/6+.5,y:S.y/6+.5})),x=[...g.edges];v&&(d=d.reverse(),m=m.reverse(),x=x.slice(0,-1).reverse().concat(x[x.length-1])),(v?a:o).polygon(d,y+Sn*.4,1,$g,1,m),(v?o:a).polygon(d,y,-1,$g,1,m),d.forEach((S,A)=>{if(x[A]==="seam")return;const T=d[(A+1)%d.length],_=Math.hypot(T.x-S.x,T.y-S.y)||1,M={x:(T.y-S.y)/_,y:-(T.x-S.x)/_},P=K=>({x:K.x-M.x*.02,y:K.y-M.y*.02}),R=x[A]==="fold"?.5:.75,L=[S,T,P(T),P(S)];l.polygon(L,y+Sn*.5,1,Zg,R),l.polygon(L,y-Sn*.1,-1,Zg,R);const k=Yg*(.55+.45*(M.x*.6-M.y*.8)),G=K=>({x:K.x+M.x*k,y:K.y+M.y*k}),I=y-Sn*.35,V=[[S,.42],[G(S),0],[G(T),0],[S,.42],[G(T),0],[T,.42]];for(const[K,ue]of V)u.add(K,I,1,K,Kg,ue);const J=d[(A+2)%d.length],z=Math.hypot(J.x-T.x,J.y-T.y)||1,H={x:(J.y-T.y)/z,y:-(J.x-T.x)/z},O=Yg*(.55+.45*(H.x*.6-H.y*.8)),Y=[[T,.42],[G(T),0],[{x:T.x+H.x*O,y:T.y+H.y*O},0]];for(const[K,ue]of Y)u.add(K,I,1,K,Kg,ue)})}const f=new Fs(s),p=[[h+Sn*.3,1],[c-Sn*.3,-1]];this.printCreases(f,t,i,p),this.printDots(f,t,i.sheet,p),this.put(e,u,r,1,!1),this.put(e,o,this.front,0,!0),this.put(e,a,this.back,0,!0),this.put(e,l,this.rim,2,!1),this.put(e,f,this.print,3,!1)}markHeld(e){const t=new Fs(null);for(const i of e.creased)Jg(e.line,i,.042,r=>t.disc(r,.042,this.height+Sn,1,e2,1,10));this.put(this.still,t,this.print,4,!1)}printCreases(e,t,i,r){const s=new Map;for(const a of t)for(const[l,u]of Py(i.sheet,a)){const c=rm(l,u),h=wy(c),f=s.get(h)??{line:c,parts:[]},p=hr(c,l),g=hr(c,u);f.parts.push({from:Math.min(p,g),to:Math.max(p,g)}),s.set(h,f)}for(const[a,{line:l,parts:u}]of s){const c=i.lines.find(g=>g.key===a),h=c?c.foldable:!0,f=h?.03:.022,p=h?JC:QC;for(const g of sa(u))Jg(l,g,f,y=>{for(const[v,d]of r)e.disc(y,f,v,d,p,1,8)})}const{held:o}=i;if(o)for(const a of o.stiff){const l=u=>[Di(o.line,a.from+.04,-u),Di(o.line,a.from+.04,u),Di(o.line,a.to-.04,u),Di(o.line,a.to-.04,-u)];for(const[u,c]of r)e.polygon(n2(l(.035)),u+c*Sn*.1,c,jC,1)}}printDots(e,t,i,r){for(const s of i.dots){const o=Ly(t,s);if(!o)continue;const a=(l,u)=>(u?l.layer>o.layer:l.layer<o.layer)&&Ay(so(l),o.p);for(const[l,u]of r){const c=u>0;o.inkUp===c&&!t.some(f=>a(f,c))?e.disc(o.p,eu,l+u*Sn*.2,u,Gh,1,40):(e.disc(o.p,eu,l+u*Sn*.15,u,Gh,.42,40),e.ring(o.p,eu,eu*.86,l+u*Sn*.2,u,Gh,.7,40))}}}}function Ny(n){return(n.pieces.reduce((e,t)=>Math.max(e,t.layer),0)+1)*Sn}function Jg(n,e,t,i){for(let r=Math.ceil((e.from+t)/Hh-.5);(r+.5)*Hh<e.to-t;r+=1)i(Di(n,(r+.5)*Hh))}function n2(n){let e=0;return n.forEach((t,i)=>{const r=n[(i+1)%n.length];e+=t.x*r.y-t.y*r.x}),e<0?n.reverse():n}const Sr=[[110,164.81,196,261.63,329.63,392,523.25],[87.31,174.61,220,261.63,329.63,440,523.25],[130.81,164.81,196,293.66,329.63,392,587.33],[98,146.83,220,246.94,293.66,440,493.88]],$o=9.6,Qg=.6;class i2{constructor(e){this.kit=e,this.chord=-1,this.chordLeft=0,this.beatLeft=.4,this.beat=0,this.drip=.2,this.last=3,this.depth=0;const{ctx:t,out:i}=e.audio;this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const r=this.noise.getChannelData(0);for(let h=0;h<r.length;h+=1)r[h]=Math.random()*2-1;this.foley=t.createGain(),this.foley.gain.value=1,this.foley.connect(i),this.music=t.createGain(),this.music.gain.value=.8;const s=t.createDelay(1);s.delayTime.value=Qg*.75;const o=t.createGain();o.gain.value=.34;const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=1500,this.music.connect(i),this.music.connect(s),s.connect(a),a.connect(o),o.connect(s),o.connect(i),this.rain=t.createGain(),this.rain.gain.value=.02,this.rain.connect(i),this.loop("bandpass",2400,.4,this.rain,.8);const l=t.createGain();l.gain.value=.045,l.connect(i),this.loop("lowpass",260,.5,l,1);const u=t.createOscillator();u.frequency.value=.07;const c=t.createGain();c.gain.value=.007,u.connect(c),c.connect(this.rain.gain),u.start()}loop(e,t,i,r,s){const{ctx:o}=this.kit.audio,a=o.createBufferSource();a.buffer=this.noise,a.loop=!0,a.playbackRate.value=s;const l=o.createBiquadFilter();l.type=e,l.frequency.value=t,l.Q.value=i,a.connect(l),l.connect(r),a.start()}setDepth(e){this.depth=e}update(e){if(this.kit.audio.ctx.state!=="running")return;if(this.drip-=e,this.drip<=0&&(this.drip=.08+Math.random()*.5,this.tick(1500+Math.random()*2600,.006+Math.random()*.012,Math.random()*1.6-.8)),this.chordLeft-=e,this.chordLeft<=0){this.chordLeft=$o,this.chord=(this.chord+1)%Sr.length,this.beat=0,this.beatLeft=0;const s=Sr[this.chord];for(const[o,a]of[[1,.03],[2,.026],[3,.022],[4,.014]])this.pad(s[o],a);this.pluck(s[0],.15,0,2.6)}if(this.beatLeft-=e,this.beatLeft>0)return;this.beatLeft+=Qg;const t=this.beat%4===0;if(this.beat+=1,Math.random()>(t?.75:.3)+this.depth*.22)return;const i=Math.floor(Math.random()*5)-2;this.last=Math.min(6,Math.max(2,this.last+(i===0?1:i)));const r=Sr[Math.max(0,this.chord)];this.pluck(r[this.last],.075+(t?.025:0),Math.random()*.02),t&&Math.random()<.4&&this.pluck(r[Math.max(1,this.last-2)],.05,.03)}touch(e){this.rub(.05,.05,3400,5200,0,e),this.tick(2100,.03,e)}turn(e,t,i){const r=Math.max(.12,e);this.rub(r,.17,t?2600:900,t?800:3e3,0,i);const s=Math.round(r*22);for(let o=0;o<s;o+=1){const a=(o+Math.random())/s;this.rub(.012+Math.random()*.02,.05+.09*Math.sin(a*Math.PI),2600+Math.random()*3200,1800+Math.random()*1500,a*r*.9,i)}}land(e,t){const i=Math.min(e,14);this.rub(.07,.34,1700-i*50,500,0,t),this.thump(158-i*5,.24,0,t),this.rub(.17,.075,2200,5200,.07,t)}stiff(e){this.thump(112,.24,0,e),this.thump(94,.2,.09,e);for(let t=0;t<4;t+=1)this.rub(.02,.1,1900,1200,t*.04,e)}none(){this.thump(130,.13,0,0)}dot(e,t){const i=Sr[Math.max(0,this.chord)];this.tick(900,.12,t);for(let r=0;r<e;r+=1)this.pluck(i[Math.min(6,3+r)]*2,.17,.03+r*.09,1.9)}solved(e,t){this.rub(e,.09,500,1500,0,t),this.thump(88,.6,e,t),this.thump(190,.24,e,t),this.rub(.09,.4,900,300,e,t),this.rub(.12,.1,1500,700,e+.16,t);const i=Sr[Math.max(0,this.chord)];[1,2,3,4,5,6].forEach((r,s)=>this.pluck(i[r]*2,.16,e+.14+s*.085,2.2))}finale(){this.chord=2,this.chordLeft=$o,Sr[2].forEach((e,t)=>this.pluck(e,.17,t*.16,3.4)),Sr[2].slice(3).forEach((e,t)=>this.pluck(e*2,.12,1.3+t*.16,3));for(const e of[1,2,3,4])this.pad(Sr[2][e],.045)}sheet(){this.rub(.42,.15,700,2400,0,0),this.thump(120,.1,.4,0)}file(e){this.rub(.4,.13,2e3,700,0,e*.4),this.thump(140,.16,.42,e)}panned(e){const t=this.kit.audio.ctx.createStereoPanner();return t.pan.value=Math.min(.8,Math.max(-.8,e)),t.connect(this.foley),t}rub(e,t,i,r,s,o){const{ctx:a}=this.kit.audio,l=a.currentTime+s,u=a.createBufferSource();u.buffer=this.noise;const c=a.createBiquadFilter();c.type="bandpass",c.Q.value=.8,c.frequency.setValueAtTime(i,l),c.frequency.exponentialRampToValueAtTime(r,l+e);const h=a.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(t,l+e*.35),h.gain.exponentialRampToValueAtTime(1e-4,l+e),u.connect(c),c.connect(h),h.connect(this.panned(o)),u.start(l,Math.random()*1.4,e+.02)}thump(e,t,i,r){const{ctx:s}=this.kit.audio,o=s.currentTime+i,a=s.createOscillator();a.type="sine",a.frequency.setValueAtTime(e,o),a.frequency.exponentialRampToValueAtTime(e*.55,o+.14);const l=s.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(t,o+.004),l.gain.exponentialRampToValueAtTime(1e-4,o+.2),a.connect(l),l.connect(this.panned(r)),a.start(o),a.stop(o+.22)}tick(e,t,i){const{ctx:r}=this.kit.audio,s=r.currentTime,o=r.createOscillator();o.type="sine",o.frequency.setValueAtTime(e,s),o.frequency.exponentialRampToValueAtTime(e*.6,s+.03);const a=r.createGain();a.gain.setValueAtTime(t,s),a.gain.exponentialRampToValueAtTime(1e-4,s+.045),o.connect(a),a.connect(this.panned(i)),o.start(s),o.stop(s+.06)}pad(e,t){const{ctx:i}=this.kit.audio,r=i.currentTime,s=r+$o+2.4,o=i.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(420,r),o.frequency.linearRampToValueAtTime(950,r+$o*.5),o.frequency.linearRampToValueAtTime(420,s);const a=i.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(t,r+3),a.gain.setValueAtTime(t,r+$o-.8),a.gain.linearRampToValueAtTime(1e-4,s),o.connect(a),a.connect(this.music);for(const l of[-5,6]){const u=i.createOscillator();u.type="triangle",u.frequency.value=e,u.detune.value=l,u.connect(o),u.start(r),u.stop(s+.05)}}pluck(e,t,i,r=1.5){const{ctx:s}=this.kit.audio,o=s.currentTime+i;for(const[a,l,u]of[[1,1,r],[3.98,.16,.25]]){const c=s.createOscillator();c.type="sine",c.frequency.value=e*a;const h=s.createGain();h.gain.setValueAtTime(1e-4,o),h.gain.exponentialRampToValueAtTime(t*l,o+.008),h.gain.exponentialRampToValueAtTime(1e-4,o+u),c.connect(h),h.connect(this.music),c.start(o),c.stop(o+u+.05)}}}const jg=.55,ev=.5,tv=2.5,r2=.16,s2=.035,o2=.09,nv=.28,a2=.3,l2=24,Ko=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2,tu=n=>Math.min(1,Math.max(0,n)),u2={keyboard:"Point at one side of a dotted crease, then click to fold it. Or use the arrow keys and F.",touch:"Drag to point at one side of a dotted crease, then tap Fold.",gamepad:"Use a stick to point at one side of a dotted crease, then pull the right trigger."};class c2{constructor(e){this.kit=e,this.framing=new SC,this.pointer=new WC,this.index=0,this.play=new Wg(Li[0]),this.stage="arriving",this.clock=0,this.turnClock=0,this.lift=0,this.liftedFrom=0,this.room={left:-3,right:3,bottom:-3,top:3},this.sealed=!1,this.lastHold=null,this.pressing=!1,this.pressedFor=0,this.waiting=null,this.finished=!1,this.solved=0,this.score=0,this.folds=0,this.undos=0,this.restarts=0,this.over=0,this.hinted=!1,this.told=null,this.shownOnStamp=0,this.nudge=0,this.tall=!1,this.demoClock=0,this.table=new ZC(e),this.paper=new t2(e),this.overlay=new FC(e),this.sound=new i2(e),this.scene=this.table.scene,this.camera=this.framing.camera,this.clutter=new xC(e,this.table.environment,Li.length),this.effects=new yC(e),this.glow=new LC(e,this.scene,this.camera),this.scene.add(this.paper.group,this.clutter.group,this.effects.group);let t=by(Og);const i=[];for(const r of kg)i.push({sheet:t,lines:lc(t),fold:r}),t=Cy(t,r);i.push({sheet:t,lines:lc(t),fold:null}),this.demo=i}start(){this.table.setQuality(),this.finished=!1,this.solved=0,this.score=0,this.folds=0,this.undos=0,this.restarts=0,this.over=0,this.told=null,this.framing.jump(),this.clutter.filed(0),this.lay(0)}lay(e){this.index=e;const t=Li[e];this.play=new Wg(t),this.stage="arriving",this.clock=0,this.turnClock=0,this.lift=0,this.pressing=!1,this.waiting=null,this.hinted=!1,this.shownOnStamp=0,this.pointer.reset({x:.35,y:-t.size/4}),this.table.alignTo(t.size),this.table.setStamp(rs(t));const i=t.dots.length===1?"the dot":`${t.dots.length} dots`;this.kit.hud.objective(`Sheet ${e+1} of ${Li.length}: ${i} onto the stamp, ink up`),e>0&&this.kit.hud.say(`${t.name}. ${t.news??`It can be done in ${t.best} folds.`}`,t.news?9:4),this.nudge=0,this.sealed=!1,this.sound.setDepth(e/(Li.length-1)),this.sound.sheet()}update(e,t){if(this.sound.update(e),this.clock+=e,this.stage==="arriving"&&this.clock>=(this.kit.reducedMotion?0:jg)&&(this.stage="playing",this.clock=0),this.stage==="playing"?this.playing(e,t):this.waiting=null,this.stage==="stamped"){!this.sealed&&this.clock>=(this.kit.reducedMotion?0:tn.down)&&this.strike();const i=t.pressed("primary")&&this.clock>.9;(this.clock>tv||i)&&this.next()}this.stage==="leaving"&&this.clock>=(this.kit.reducedMotion?0:ev)&&(this.clutter.filed(this.solved),this.lay(this.index+1)),this.frame(e),this.show(e),this.clutter.update(e,this.room,this.tall),this.effects.update(e),this.readouts(),this.stage==="playing"&&this.play.turns.length===0?this.overlay.draw(this.framing,this.pointer,this.pressing):this.overlay.clear()}playing(e,t){const{play:i,pointer:r}=this;this.told!==t.device&&this.index===0&&this.folds===0&&(this.told=t.device,this.kit.hud.say(u2[t.device],600));const s=r.hold;if(r.update(e,t,i.lines,this.framing.box,this.framing.scale),i.turns.length===0&&r.hold&&r.hold!==s&&r.hold.crease.key!==(s==null?void 0:s.crease.key)&&this.sound.touch(this.pan(r.at)),t.pressed("primary")&&(this.pressing=!0,this.pressedFor=0,r.dragged=0),this.pressedFor+=e,this.pressing&&!t.held("primary")&&(this.pressing=!1,(r.dragged<l2||this.pressedFor<a2)&&(this.waiting="primary")),t.pressed("secondary")&&(this.waiting="secondary"),t.pressed("use")&&(this.waiting="use"),i.turns.length>0){this.turning(e);return}const o=this.waiting;this.waiting=null,o==="primary"?this.foldHere():o==="secondary"?i.undo()?this.undos+=1:(this.sound.none(),this.kit.hud.say("The sheet is flat. There is no fold to undo.",3)):o==="use"&&(i.restart()?(this.restarts+=1,this.kit.hud.say("Sheet laid flat. Undo brings your folds back.",4)):(this.sound.none(),this.kit.hud.say("The sheet is already flat.",3))),i.turns.length>0&&this.beginTurn()}foldHere(){const e=this.pointer.fold();if(!e){this.pointer.hold?(this.sound.stiff(this.pan(this.pointer.at)),this.nudge=nv):this.sound.none(),this.kit.hud.say(this.pointer.hold?"A layer here has no crease, so this line will not fold yet.":"Point closer to a dotted crease to fold it.",4);return}this.folds+=1,this.play.fold(e),this.hinted||(this.hinted=!0,this.kit.hud.say(Li[this.index].hint,9))}beginTurn(){const e=this.play.turns[0];this.liftedFrom=e.back?0:this.lift,this.turnClock=0,this.sound.turn(e.seconds,e.back,this.pan(this.pointer.at))}pan(e){const{width:t}=this.kit.hud.layout();return this.framing.toView(e).x/t*2-1}turning(e){const{turns:t}=this.play;if(this.turnClock+=this.kit.reducedMotion?10:e,this.turnClock<t[0].seconds)return;const i=t.shift();if(this.lift=0,t.length>0){this.beginTurn();return}const r=rs(this.play.level),{sheet:s}=this.play,o=this.topOf(s);i&&(this.sound.land(s.pieces.length,this.pan(this.pointer.at)),i.back||this.effects.puff(this.paper.landing(s,i.fold),o));const a=this.play.onStamp;if(a>this.shownOnStamp&&(this.sound.dot(a,this.pan(r)),this.table.flash(.7),this.effects.dot(r,o)),this.shownOnStamp=a,this.play.solved){this.stampIt();return}const l=this.play.faceDown;l>0&&i&&!i.back&&this.kit.hud.say(l===1?"A dot is on the stamp with its ink face down. Turn it over to count it.":`${l} dots are on the stamp with their ink face down. Turn them over to count them.`,5)}stampIt(){const{play:e}=this,t=Math.max(0,e.folds-e.level.best);this.stage="stamped",this.clock=0,this.pressing=!1,this.solved+=1,this.over+=t,this.score+=Math.max(400,1e3-t*100);const i=rs(e.level);this.sealed=!1,this.sound.solved(this.kit.reducedMotion?.01:tn.down,this.pan(i)),this.kit.reducedMotion||this.clutter.press(i,this.topOf(e.sheet)),this.kit.hud.say(t===0?`Stamped in ${e.folds} folds, the fewest there are.`:`Stamped in ${e.folds} folds. It can be done in ${e.level.best}.`,tv+.4)}strike(){this.sealed=!0,this.table.flashSeal(),this.effects.sealed(rs(this.play.level),this.topOf(this.play.sheet)),this.clutter.startle()}topOf(e){return Ny(e)+.02}next(){if(this.index+1<Li.length){this.stage="leaving",this.clock=0,this.sound.file(this.pan(this.clutter.tray));return}this.finished||(this.finished=!0,this.overlay.clear(),this.sound.finale(),this.kit.end({won:!0,title:"Every sheet stamped",reason:this.over===0?"You brought every dot to the stamp in the fewest folds there are.":"You brought every dot to the stamp. Fewer folds on a sheet score more.",results:[{label:"Sheets stamped",value:`${this.solved} of ${Li.length}`},{label:"Folds over the fewest",value:String(this.over)},{label:"Folds made",value:String(this.folds)},{label:"Folds undone",value:String(this.undos)},{label:"Restarts",value:String(this.restarts)}]}))}frame(e){const t=this.kit.hud.layout(),i=this.play.level.size/2+.55,r=Bh(this.play.sheet),s={left:Math.min(-i,r.left-.4),right:Math.max(i,r.right+.4),bottom:Math.min(-i,r.bottom-.4),top:Math.max(i,r.top+.4)};this.room=s,this.tall=t.height>t.width;const o=t.shape==="wide"?12:4,a={left:t.free.left+o,right:t.free.right-o,top:t.free.top+o,bottom:t.free.bottom-o};this.kit.reducedMotion&&this.framing.jump(),this.framing.aim(s,t.width,t.height,a,e)}show(e){const{play:t,paper:i,table:r}=this,s=t.turns[0];if(s){const o=tu(this.turnClock/s.seconds);i.show({sheet:s.flat,lines:t.lines,fold:s.fold,held:null}),i.lift(s.back?1-Ko(o):this.liftedFrom+(1-this.liftedFrom)*Ko(o))}else{const o=this.stage==="playing"?this.pointer.fold():null,a=this.stage==="playing"&&this.pointer.hold?this.pointer.hold.crease:null,l=this.lastHold===this.pointer.hold;this.lastHold=this.pointer.hold,l||(this.lift=0),i.show({sheet:t.sheet,lines:t.lines,fold:o,held:a});const u=o?this.pressing?o2:s2:0;this.lift=this.kit.reducedMotion?0:this.lift+(u-this.lift)*(1-Math.exp(-16*e)),o&&i.lift(this.lift)}this.carry(e),r.tick(e,this.camera.position.z,this.middle()),r.setPaper(i.height,s!==void 0||this.stage==="stamped",this.stage==="leaving"?0:.92)}middle(){return{x:(this.room.left+this.room.right)/2,y:(this.room.bottom+this.room.top)/2}}carry(e){const{group:t}=this.paper,i=this.kit.reducedMotion,r=rs(this.play.level);if(t.scale.setScalar(1),t.rotation.z=0,this.nudge=Math.max(0,this.nudge-e),t.position.set(i?0:Math.sin(this.nudge*60)*.06*(this.nudge/nv),0,0),!i&&this.stage==="arriving"){const o=(1-tu(this.clock/jg))**3,{height:a}=this.kit.hud.layout();t.position.y=-o*(this.framing.scale*a/2+this.play.level.size),t.position.z=o*1.4,t.rotation.z=o*.35}let s=1;if(!i&&this.stage==="leaving"){const o=Ko(tu(this.clock/ev)),{tray:a}=this.clutter;s=1+(r2-1)*o;const l=Bh(this.play.sheet),u={x:(l.left+l.right)/2,y:(l.bottom+l.top)/2};t.scale.setScalar(s),t.position.set(u.x+(a.x-u.x)*o-s*u.x,u.y+(a.y-u.y)*o-s*u.y,Math.sin(o*Math.PI)*1.2+o*.3)}this.sealed&&this.table.setSeal({x:t.position.x+r.x*s,y:t.position.y+r.y*s},t.position.z+(this.paper.height+.02)*s,s)}readouts(){const{hud:e}=this.kit;e.counter("dots","On the stamp",`${this.play.turns.length>0?this.shownOnStamp:this.play.onStamp}/${this.play.sheet.dots.length}`),e.counter("folds","Folds",`${this.play.folds} (fewest ${this.play.level.best})`),e.counter("score","Score",String(this.score))}besideCard(e,t,i){const{width:r,height:s}=this.kit.hud.layout(),o=r>s,a=o?{left:r*.46,right:r,top:0,bottom:s}:{left:0,right:r,top:0,bottom:Math.max(s*.2,(s-t)/2)},l=Bh(e),u=o?1:.3;this.tall=!o,this.room={left:l.left-.5,right:l.right+.5,bottom:l.bottom-.5,top:l.top+.5},this.framing.aim({left:l.left-u,right:l.right+u,bottom:l.bottom-u,top:l.top+u},r,s,a,i)}idle(e){if(this.sound.update(e),this.effects.update(e),this.clutter.update(e,this.room,this.tall),this.table.tick(e,this.camera.position.z,this.middle()),this.finished){this.kit.reducedMotion&&this.framing.jump(),this.besideCard(this.play.sheet,510,e),this.effects.shower(e,{x:this.camera.position.x,y:this.camera.position.y},7);return}this.demoClock+=e;const t=1.5,i=kg.length,r=this.kit.reducedMotion?0:this.demoClock/t%(i*2+1.5),s=Math.floor(r),o=tu((r-s)*1.7),a=s>=i,l=s>=i*2?0:a?i*2-1-s:s,u=this.demo[l];this.table.setStamp(NC),this.table.alignTo(Og.size),this.paper.group.position.set(0,0,0),this.paper.group.rotation.z=0,this.paper.group.scale.setScalar(1),this.clutter.filed(3);const c=s>=i*2?0:a?1-Ko(o):Ko(o);this.paper.show({sheet:u.sheet,lines:u.lines,fold:c>0?u.fold:null,held:null}),c>0&&this.paper.lift(c),this.table.setPaper(this.paper.height,c>0&&c<1,.92),this.framing.jump(),this.besideCard(this.demo[0].sheet,390,e)}render(e){this.glow.render(e)}snapshot(){const{play:e}=this;return{score:this.score,progress:this.solved/Li.length,health:1,stats:{level:this.index+1,levels:Li.length,moves:e.folds,fewestMoves:e.level.best,totalMoves:this.folds,undos:this.undos,restarts:this.restarts,dots:e.sheet.dots.length,dotsOnStamp:e.onStamp,creasesFoldable:e.lines.filter(t=>t.foldable).length}}}}const h2={title:"Crease",tagline:"A paper folding puzzle",briefing:"Fold the sheet along its dotted creases until every ink dot lies on the red stamp, ink side up. Ten sheets, no clock, and any fold can be undone.",theme:{accent:Ne.stamp,ink:"#f7f3ea",surface:"#16201f"},actions:{primary:"Fold",secondary:"Undo",use:"Restart"},setup:n=>new c2(n)},f2=["primary","secondary","jump","dash","use"],iv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],rv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},nu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},d2={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Vh=56,p2=.16;class m2{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Vh);this.stickVector={x:s/a*(l/Vh),y:-o/a*(l/Vh)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)nu[g]&&a.add(nu[g]);for(const g of this.tapped)nu[g]&&a.add(nu[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const y=A=>Math.abs(g.axes[A]??0)>p2?g.axes[A]:0,v=y(0),d=y(1),m=y(2),x=y(3);let S=v!==0||d!==0||m!==0||x!==0;i+=v,r-=d,s+=m*2.6*e,o-=x*1.8*e;for(const[A,T]of Object.entries(d2))(f=g.buttons[Number(A)])!=null&&f.pressed&&(a.add(T),S=!0);(p=g.buttons[9])!=null&&p.pressed&&(u=!0),S&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const g2=[],Wh={items:g2},sv=Wh==null?void 0:Wh.items,sm=(Array.isArray(sv)?sv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),v2=new Set(sm.map(n=>n.id)),ov=sm.some(n=>n.kind==="coin"),iu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},_2={low:1,medium:1.5,high:2},x2={low:1e6,medium:16e5,high:16e5},Dd=new Set,yn=n=>(n&&Dd.size<4e3&&Dd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Dd],writable:!1,configurable:!1});function be(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function y2(n,e){var pe;await oS();let t={...iu},i={},r=0;try{const N=JSON.parse(un.loadSaved()||"{}");if(N&&typeof N=="object"){const $=N.settings||{};t={volume:typeof $.volume=="number"?Math.min(1,Math.max(0,$.volume)):iu.volume,sensitivity:typeof $.sensitivity=="number"?Math.min(3,Math.max(.2,$.sensitivity)):iu.sensitivity,invertY:$.invertY===!0,quality:["low","medium","high"].includes($.quality)?$.quality:iu.quality,reducedMotion:typeof $.reducedMotion=="boolean"?$.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},N.store&&typeof N.store=="object"&&(i=N.store),typeof N.best=="number"&&Number.isFinite(N.best)&&(r=Math.max(0,Math.floor(N.best)))}}catch{}const s=()=>un.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=be("canvas",{id:"toki-view",tabindex:0}),c=be("canvas",{id:"toki-hud-canvas"}),h=be("div",{class:"toki-objective"}),f=be("div",{class:"toki-meters"}),p=be("div",{class:"toki-counters"}),g=be("div",{class:"toki-say",role:"status"}),y=be("div",{class:"toki-crosshair",hidden:!0}),v=be("div",{class:"toki-say-room"},[g]),d=be("div",{id:"toki-hud"},[h,f,p,v,y]),m=be("div",{class:"toki-safe"}),x=be("div",{class:"toki-stick",hidden:!0},[be("div",{class:"toki-knob"})]),S=be("div",{class:"toki-touch-buttons",hidden:!0}),A=be("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>je()}),T=be("div",{id:"toki-screen",hidden:!0}),_=be("div",{id:"toki-shell"},[u,c,d,x,S,A,T,m]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const M=new lC({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});M.shadowMap.enabled=t.quality!=="low",M.shadowMap.type=Ex,M.toneMapping=bc,M.info.autoReset=!1;let P=1,R=0,L=!1;const k=()=>{const N=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),$=Math.sqrt(x2[t.quality]/N),se=Math.min(window.devicePixelRatio||1,_2[t.quality],$)*P;Math.abs(se-M.getPixelRatio())>.01&&M.setPixelRatio(se)};k();const G=new AudioContext,I=G.createGain(),V=G.createAnalyser();V.fftSize=512,I.gain.value=t.volume,I.connect(V),V.connect(G.destination);const J=new Float32Array(V.fftSize);let z=0;const H=new Map,O=new Map;let Y=0,K=null,ue=!1;const ze=[],j=()=>{const N=_.getBoundingClientRect(),$=e.clientWidth||1,se=e.clientHeight||1,B=ti=>{const fi=ti.getBoundingClientRect();return fi.width<1||fi.height<1?null:Object.freeze({left:Math.floor(fi.left-N.left),top:Math.floor(fi.top-N.top),right:Math.ceil(fi.right-N.left),bottom:Math.ceil(fi.bottom-N.top)})},le=window.getComputedStyle(m),Ue=ti=>Math.max(0,Math.round(parseFloat(ti)||0)),de=Object.freeze({top:Ue(le.paddingTop),right:Ue(le.paddingRight),bottom:Ue(le.paddingBottom),left:Ue(le.paddingLeft)}),et=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),St=B(h),bt=B(f),zt=B(p),_n=B(v),On=B(S),Wi=B(A);let bi=de.left,Ht=de.top,kn=$-de.right,hi=se-de.bottom;for(const ti of[St,Wi,zt,bt,_n])ti&&(ti.top+ti.bottom<se?Ht=Math.max(Ht,ti.bottom):hi=Math.min(hi,ti.top));return On&&On.top<hi&&On.bottom>Ht&&((On.left-bi)*(hi-Ht)>=(kn-bi)*(On.top-Ht)?kn=Math.min(kn,On.left):hi=On.top),kn=Math.max(bi,kn),hi=Math.max(Ht,hi),Object.freeze({width:$,height:se,shape:et==="upright"||et==="short"?et:"wide",touch:!A.hidden,inset:de,objective:St,meters:bt,counters:zt,say:_n,actions:On,pause:Wi,free:Object.freeze({left:bi,top:Ht,right:kn,bottom:hi})})},me={layout(){return K??(K=j())},onLayout(N){typeof N=="function"&&ze.length<8&&ze.push(N)},objective(N){h.textContent!==N&&(K=null),h.textContent=yn(N),h.hidden=!N},meter(N,$,se){let B=H.get(N);if(se===null){B==null||B.row.remove(),H.delete(N),K=null;return}if(!B){K=null;const le=be("div",{class:"toki-meter-fill"}),Ue=be("div",{class:"toki-meter"},[be("span",{text:yn($)}),be("div",{class:"toki-meter-track"},[le])]);f.append(Ue),B={row:Ue,fill:le},H.set(N,B)}B.fill.style.width=`${Math.round(Math.min(1,Math.max(0,se))*100)}%`},counter(N,$,se){let B=O.get(N);if(se===null){B==null||B.row.remove(),O.delete(N),K=null;return}if(!B){K=null;const le=be("strong"),Ue=be("div",{class:"toki-counter"},[be("span",{text:yn($)}),le]);p.append(Ue),B={row:Ue,value:le},O.set(N,B)}B.value.textContent!==se&&((B.value.textContent||"").length!==se.length&&(K=null),B.value.textContent=yn(se))},say(N,$=4){g.textContent=yn(N),g.hidden=!N,K=null,window.clearTimeout(Y),N&&(Y=window.setTimeout(()=>{g.hidden=!0,K=null},$*1e3))},crosshair(N){y.hidden=!N},canvas:c},Re=()=>{var N;me.objective("");for(const $ of[...H.keys()])me.meter($,"",null);for(const $ of[...O.keys()])me.counter($,"",null);me.say(""),me.crosshair(!1),(N=c.getContext("2d"))==null||N.clearRect(0,0,c.width,c.height)};let we=a?"preview":"title",Se=!1,He={title:"",reason:"",results:[],newBest:!1};const dt=(N,$)=>typeof N=="string"||typeof N=="number"?String(N).replace(/\s+/g," ").trim().slice(0,$):"",Ve={renderer:M,audio:{ctx:G,out:I},hud:me,owns:N=>v2.has(N)&&un.owns(N),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(N,$){const se=document.createElement("canvas");return se.width=Math.max(1,Math.min(4096,Math.floor(N))),se.height=Math.max(1,Math.min(4096,Math.floor($))),se},end(N){if(we!=="playing")return;we="ended",Se=!!(N!=null&&N.won),Xe.releaseAll(),_e();const $=Math.max(0,Math.floor(ce.snapshot().score||0)),se=(Array.isArray(N==null?void 0:N.results)?N.results:[]).slice(0,6).map(le=>({label:dt(le==null?void 0:le.label,24),value:dt(le==null?void 0:le.value,24)})).filter(le=>le.label&&le.value),B=$>r;B&&(r=$,s()),He={title:dt(N==null?void 0:N.title,40),reason:dt(N==null?void 0:N.reason,160),results:se,newBest:B},un.gameOver($,Se),oe("ended")},store:{get:N=>i[N],set(N,$){N.length>32||Object.keys(i).length>=16&&!(N in i)||(i[N]=typeof $=="string"?$.slice(0,120):$,s())}}};if(a){const N=(o.get("preview")||"").split(",").filter(Boolean);un.setOwnedForPreview(N),d.hidden=!0;const $=new qp;$.background=new De(1645345),$.add(new sy(14673663,2105898,1.1));const se=new Ld(16777215,2.4);se.position.set(3,5,4),se.castShadow=!0,$.add(se);const B=new Ld(10467327,1.2);B.position.set(-4,2,-3),$.add(B);const le=new Tt(new Rc(1.6,48),new $n({color:2369070,roughness:.9}));le.rotation.x=-Math.PI/2,le.receiveShadow=!0,$.add(le);const Ue=n.preview?n.preview(Ve,N):new kt,de=new $r().setFromObject(Ue),et=de.getSize(new F),St=de.getCenter(new F),bt=1.5/Math.max(et.x,et.y,et.z,.001),zt=new kt;Ue.position.sub(St),zt.add(Ue),zt.scale.setScalar(bt),zt.position.y=et.y*bt/2+.02,$.add(zt);const _n=new Gn(38,1,.1,50);_n.position.set(2.1,1.5,2.6),_n.lookAt(0,.7,0);const On=()=>{const Ht=e.clientWidth||1,kn=e.clientHeight||1;M.setSize(Ht,kn,!1),_n.aspect=Ht/kn,_n.updateProjectionMatrix()};new ResizeObserver(On).observe(e),On();let Wi=0;const bi=Ht=>{l||(zt.rotation.y=Ht*6e-4),M.info.reset(),M.render($,_n),Wi+=1,un.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Wi,runSeconds:0,fps:0,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:!0,look:ou,audioPeak:0,camera:[_n.position.x,_n.position.y,_n.position.z],yaw:0,pitch:0,device:"keyboard"}),Wi===3&&un.ready(),window.requestAnimationFrame(bi)};window.requestAnimationFrame(bi);return}const Je=f2.filter(N=>typeof n.actions[N]=="string"),Xe=new m2({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{we==="playing"?je():we==="paused"&&Ye==="pause"&&rt()},onTouch:()=>{pt=!0,Ee()},onStick:N=>{x.hidden=!N,N&&(x.style.left=`${N.x}px`,x.style.top=`${N.y}px`,x.firstElementChild.style.transform=`translate(${N.dx}px, ${N.dy}px)`)}});for(const N of Je){const $=be("button",{type:"button",class:`toki-touch toki-touch-${N}`,text:yn(n.actions[N])}),se=B=>le=>{le.preventDefault(),Xe.setTouchAction(N,B)};$.addEventListener("pointerdown",se(!0));for(const B of["pointerup","pointercancel","pointerleave"])$.addEventListener(B,se(!1));S.append($)}let re=!1;const ve=()=>{var N;if(Xe.device==="keyboard")try{const $=u.requestPointerLock();(N=$==null?void 0:$.catch)==null||N.call($,()=>{})}catch{}},_e=()=>{document.pointerLockElement&&document.exitPointerLock(),re=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?re=!0:re&&we==="playing"&&(re=!1,je())}),document.addEventListener("visibilitychange",()=>{document.hidden&&we==="playing"&&je()}),u.addEventListener("pointerdown",N=>{window.focus(),we==="playing"&&N.pointerType==="mouse"&&ve()});const ce=n.setup(Ve),Me={};for(const N of n.options||[])Me[N.id]=((pe=N.choices[0])==null?void 0:pe.id)??"";let qe=0,Be=0;const Qe=()=>{Re(),Xe.releaseAll(),ce.start({...Me}),qe=0,Be=0,z=0,we="playing",oe(null),G.resume(),un.gameplayStart(),ve(),L=!1,R=0},je=()=>{we==="playing"&&(we="paused",Xe.releaseAll(),_e(),G.suspend(),oe("pause"))},rt=()=>{we==="paused"&&(we="playing",oe(null),G.resume(),ve())},U=()=>{Re(),we="title",G.resume(),oe("title")};un.onPause(()=>je()),un.onContinue(()=>{we!=="ended"||Se||!ov||!ce.resume||(Xe.releaseAll(),ce.resume(),we="playing",oe(null),G.resume())}),window.addEventListener("keydown",N=>{N.code!=="Enter"||N.repeat||Ye!=="title"&&Ye!=="ended"&&Ye!=="pause"||(N.preventDefault(),Ye==="pause"?rt():Qe())});const Ct=N=>{var $;N&&(window.parent===window||($=navigator.userActivation)!=null&&$.hasBeenActive)&&N.focus({preventScroll:!0})};let Ye=null,pt=!1;function Ee(){const N=pt&&Ye===null;S.hidden===N&&(K=null,ue=!0),S.hidden=!N,A.hidden=!N}let vt="title";const Le=(N,$,se,B=!1)=>be("button",{id:N,type:"button",class:B?"toki-button toki-primary":"toki-button",text:$,onclick:se}),We=(N,$,se,B)=>be("div",{class:"toki-field"},[be("span",{class:"toki-label",text:N}),be("div",{class:"toki-segmented",role:"group","aria-label":N},$.map(le=>be("button",{type:"button",class:"toki-segment","aria-pressed":String(se()===le.id),text:le.label,onclick:()=>{B(le.id),oe(Ye)}})))]),b=(N,$,se,B,le,Ue)=>{const de=be("input",{type:"range",min:$,max:se,step:B,value:le,"aria-label":N,oninput:()=>{Ue(Number(de.value)),s()}});return be("label",{class:"toki-field"},[be("span",{class:"toki-label",text:N}),de])},E=(N,$,se)=>{const B=be("input",{type:"checkbox","aria-label":N,oninput:()=>{se(B.checked),s()}});return B.checked=$,be("label",{class:"toki-field toki-toggle"},[be("span",{class:"toki-label",text:N}),B])},W=()=>sm.length>0&&un.hasStore()?Le("toki-store","Store",()=>un.openStore()):null;function oe(N){if(Ye=N,Ee(),T.hidden=N===null,T.dataset.screen=N??"",d.hidden=we!=="playing"&&we!=="paused",K=null,N===null){T.replaceChildren(),Ct(u);return}let $;if(N==="title")$=be("div",{class:"toki-panel toki-title"},[be("h1",{text:yn(n.title)}),be("p",{class:"toki-tagline",text:yn(n.tagline)}),be("p",{class:"toki-briefing",text:yn(n.briefing)}),...(n.options||[]).map(se=>We(yn(se.label),se.choices.map(B=>({id:B.id,label:yn(B.label)})),()=>Me[se.id],B=>{Me[se.id]=B})),be("div",{class:"toki-row"},[Le("toki-play","Play",Qe,!0),W(),Le("toki-settings","Settings",()=>{vt="title",oe("settings")}),Le("toki-controls","Controls",()=>{vt="title",oe("controls")})])]);else if(N==="pause")$=be("div",{class:"toki-panel"},[be("h2",{text:"Paused"}),be("div",{class:"toki-column"},[Le("toki-resume","Resume",rt,!0),W(),Le("toki-settings","Settings",()=>{vt="pause",oe("settings")}),Le("toki-controls","Controls",()=>{vt="pause",oe("controls")}),Le("toki-restart","Restart",Qe),Le("toki-title","Quit to title",U)])]);else if(N==="ended"){const se=Math.max(0,Math.floor(ce.snapshot().score||0)),B=le=>le.toLocaleString("en-US");$=be("div",{class:`toki-panel toki-ended ${Se?"toki-won":"toki-lost"}`},[be("p",{class:"toki-tagline",text:Se?"Run complete":"Run over"}),be("h2",{text:yn(He.title)||(Se?"You made it":"Not this time")}),He.reason?be("p",{class:"toki-briefing",text:yn(He.reason)}):null,be("div",{class:"toki-scoreline"},[be("div",{class:"toki-score"},[be("span",{class:"toki-label",text:"Score"}),be("strong",{text:B(se)})]),be("div",{class:"toki-score toki-best"},[be("span",{class:"toki-label",text:He.newBest?"New best":"Best"}),be("strong",{text:B(Math.max(r,se))})])]),He.results.length?be("dl",{class:"toki-results"},He.results.flatMap(le=>[be("dt",{text:yn(le.label)}),be("dd",{text:yn(le.value)})])):null,be("div",{class:"toki-row"},[Le("toki-again","Play again",Qe,!0),!Se&&ov&&ce.resume&&un.hasContinue()?Le("toki-continue","Continue",()=>un.offerContinue()):null,W(),Le("toki-title","Title",U)])])}else if(N==="settings")$=be("div",{class:"toki-panel"},[be("h2",{text:"Settings"}),b("Volume",0,1,.05,t.volume,se=>{t.volume=se,I.gain.value=se}),b("Look sensitivity",.2,3,.1,t.sensitivity,se=>{t.sensitivity=se}),E("Invert look up and down",t.invertY,se=>{t.invertY=se}),We("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,se=>{t.quality=se,M.shadowMap.enabled=se!=="low",P=1,L=!1,R=0,k(),s()}),E("Reduce motion",t.reducedMotion,se=>{t.reducedMotion=se}),be("div",{class:"toki-row"},[Le("toki-back","Back",()=>oe(vt),!0)])]);else{const se=[["Move",iv[0][1],"Left stick"],["Look",iv[1][1],"Right stick"],...Je.map(B=>[n.actions[B],rv[B].keyboard,rv[B].controller]),["Pause","Esc or P","Start"]];$=be("div",{class:"toki-panel"},[be("h2",{text:"Controls"}),be("table",{class:"toki-table"},[be("thead",{},[be("tr",{},[be("th",{text:""}),be("th",{text:"Keyboard and mouse"}),be("th",{text:"Controller"})])]),be("tbody",{},se.map(([B,le,Ue])=>be("tr",{},[be("th",{text:B}),be("td",{text:le}),be("td",{text:Ue})])))]),be("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),be("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),be("div",{class:"toki-row"},[Le("toki-back","Back",()=>oe(vt),!0)])])}T.replaceChildren($),T.scrollTop=0,Ct($.querySelector(".toki-primary"))}const ie=()=>{var se;const N=e.clientWidth||1,$=e.clientHeight||1;k(),M.setSize(N,$,!1),ce.camera.aspect=N/$,ce.camera.updateProjectionMatrix(),c.width=N,c.height=$,K=null,ue=!0,(se=ce.resize)==null||se.call(ce,N,$)};new ResizeObserver(ie).observe(e),ie();const ge=new F,xe=new F;let ee=ou;const ne=()=>{const N=ce.scene,$={...ou,environment:N.environment!==null,fog:N.fog!==null,post:typeof ce.render=="function"};return N.traverseVisible(se=>{if(se instanceof Cc){$.lights+=1,se.castShadow&&($.shadowLights+=1);return}if(!(se instanceof Tt))return;$.meshes+=1,se.castShadow&&($.casters+=1);const B=Array.isArray(se.material)?se.material[0]:se.material;B&&(B instanceof $n?($.lit+=1,(B.map||B.bumpMap||B.normalMap||B.roughnessMap)&&($.textured+=1),(B.bumpMap||B.normalMap)&&($.relief+=1),($.environment||B.envMap)&&($.reflecting+=1)):B instanceof ow||B instanceof sw||B instanceof og?($.lit+=1,(B.map||B.bumpMap||B.normalMap)&&($.textured+=1),(B.bumpMap||B.normalMap)&&($.relief+=1),!(B instanceof og)&&B.envMap&&($.reflecting+=1)):B instanceof zi?$.unlit+=1:$.custom+=1)}),$},fe=[];let C=performance.now(),te=0,Q=0;const ye=N=>{var St;const $=(N-C)/1e3;C=N;const se=Math.min(Math.max($,0),1/20);if(Q+=1,ue){ue=!1;const bt=me.layout();for(const zt of ze)zt(bt)}we==="playing"?(Xe.beginFrame(se),ce.update(se,Xe),qe+=1,Be+=se):(we==="title"||we==="ended")&&((St=ce.idle)==null||St.call(ce,se)),M.info.reset(),ce.render?ce.render(M):M.render(ce.scene,ce.camera);const B=$>.25;we!=="paused"&&!B&&(fe.push($),fe.length>90&&fe.shift());const le=fe.reduce((bt,zt)=>bt+zt,0)/Math.max(1,fe.length),Ue=le>0?1/le:0;if(Q%6===0&&G.state==="running"){V.getFloatTimeDomainData(J);let bt=0;for(let zt=0;zt<J.length;zt+=1)bt+=J[zt]*J[zt];z=Math.max(z,Math.sqrt(bt/J.length))}if(B)te=0;else if(we!=="paused"&&fe.length>=45&&!L){if(R>0)Ue<R*1.1&&(L=!0,P=1,k(),fe.length=0),R=0,te=0;else if(te=Ue<50?te+$:0,te>1.5&&P>.5){const bt=P===1;bt&&(R=Ue),P=Math.max(.5,P*(bt?.7:.85)),k(),te=0,fe.length=0}}(Q===2||Q%60===0)&&(ee=ne());const de=ce.snapshot();ce.camera.getWorldPosition(xe),ce.camera.getWorldDirection(ge);const et={phase:we,score:Math.max(0,Math.floor(de.score||0)),progress:Math.min(1,Math.max(0,de.progress||0)),health:Math.min(1,Math.max(0,de.health??1)),stats:de.stats||{},tick:qe,runSeconds:Be,fps:Ue,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:M.shadowMap.enabled,look:ee,audioPeak:z,camera:[xe.x,xe.y,xe.z],yaw:Math.atan2(ge.x,ge.z),pitch:Math.asin(Math.max(-1,Math.min(1,ge.y))),device:Xe.device};un.report(et),Q===2&&un.ready(),window.requestAnimationFrame(ye)};oe("title"),window.requestAnimationFrame(ye)}function S2(){const n=oa.useRef(null),e=oa.useRef(!1);return oa.useEffect(()=>{e.current||!n.current||(e.current=!0,y2(h2,n.current))},[]),_v.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Mx(document.getElementById("root")).render(_v.jsx(S2,{}));
