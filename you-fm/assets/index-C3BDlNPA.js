import{T as Uo,C as ot,S as Ze,L as Ie,a as No,V as ne,M as gt,b as Je,Q as qt,c as Qt,d as Le,R as Bo,P as Po,e as Re,f as re,O as Xe,g as Jt,h as eo,i as Ue,G as be,j as ve,k as z,B as ae,I as Me,l as De,m as _t,n as _o,o as So,p as Ae,q as Wo,r as Ho,s as jo,t as St,u as Ne,W as Do,v as Yo,A as et,w as Vo,x as to,y as Eo,z as oo,D as je,E as Go,F as xt,H as Ko,J as Xo,K as Ro,N as go,U as Zo,X as $o,Y as qo,Z as Qo,_ as Jo,$ as en,a0 as xo,a1 as tn,a2 as on}from"./three-BuMHxkwo.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))n(t);new MutationObserver(t=>{for(const r of t)if(r.type==="childList")for(const f of r.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&n(f)}).observe(document,{childList:!0,subtree:!0});function o(t){const r={};return t.integrity&&(r.integrity=t.integrity),t.referrerPolicy&&(r.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?r.credentials="include":t.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(t){if(t.ep)return;t.ep=!0;const r=o(t);fetch(t.href,r)}})();const Ct={targetFpsMobile:30,targetFpsDesktop:60,mobileDprCap:1.75,desktopDprCap:2,maxTextureAnisotropy:4},X={bgDeep:1182244,deskGrain:2561595,plinthDark:1577003,brass:13148760,keyChassis:1577003,keyRaised:2366013,keyBevel:3878239,keyWell:854040,preampChassis:1314596,roseCrimson:13112866,roseDeep:6227474,roseEmissive:16723787,roseStem:2247224,terracotta:8140344,defaultAccent:"#e11d48",defaultAccentHot:"#ff8a3d",defaultAccentDeep:"#4c0519",lights:{hemiSky:8088516,hemiGround:2232878,hemiIntensity:.88,key:14078719,keyIntensity:1.05,moon:13093631,moonIntensity:2.2,moonDistance:7.5,moonDecay:2,tube:16735022,tubeIntensity:2,tubeDistance:5.5,tubeDecay:2},spines:[3874138,2825812,6036812,1978972,7215931,2310738,8012836],spineFoil:14137855},Qe=[{id:"drift",label:"DRIFT"},{id:"wave",label:"WAVE"},{id:"bloom",label:"BLOOM"},{id:"aurora",label:"AURORA"},{id:"stardust",label:"STARDUST"},{id:"pulse",label:"PULSE"}],Gt=["studio","particles","ascii"],nn={studio:"Studio",particles:"Particles",ascii:"ASCII"};function sn(){if(typeof window>"u")return!1;const s=navigator.userAgent||"",e=/Android|iPhone|iPad|iPod|Mobile|Silk|Kindle|BlackBerry|Opera Mini|IEMobile/i.test(s),o=window.matchMedia?.("(pointer: coarse)").matches??!1,n=Math.min(window.innerWidth||9999,window.screen?.width||9999)<=900;return e||o&&n}function an({onStateChange:s,onEnded:e,onBeat:o,onError:n}={}){const t=document.createElement("audio");t.preload="metadata",t.playsInline=!0,t.setAttribute("playsinline",""),t.volume=.85;const r=new Map,f=new Map;let a=null,d=null,i=0,u=0,g=0,P=!1,C=0,y=0,l=!1,c=0;const b={bass:0,mid:.06,playing:!1,beat:!1},_=()=>{s?.({playing:!t.paused&&!t.ended,currentTime:L(),duration:Z(),volume:t.volume,loop:t.loop})};t.addEventListener("play",_),t.addEventListener("pause",_),t.addEventListener("loadedmetadata",_),t.addEventListener("durationchange",_),t.addEventListener("volumechange",_),t.addEventListener("timeupdate",()=>{l||_()}),t.addEventListener("ended",()=>{_(),t.loop||e?.()}),t.addEventListener("error",()=>{n?.(t.error),_()});async function A(T){if(!T?.envelopeUrl)return null;if(r.has(T.id))return r.get(T.id);if(f.has(T.id))return f.get(T.id);const j=fetch(T.envelopeUrl).then(O=>O.ok?O.json():null).then(O=>O&&Array.isArray(O.bass)&&Array.isArray(O.mid)&&O.hz>0?(r.set(T.id,O),O):null).catch(()=>null).finally(()=>f.delete(T.id));return f.set(T.id,j),j}async function m(T){Array.isArray(T)&&await Promise.all(T.map(j=>A(j)))}async function p(T,{autoplay:j=!1}={}){const O=++i;if(a=T,d=r.get(T.id)??null,y=Number.isFinite(T.durationSec)?T.durationSec:0,P=!1,l=!1,C=0,u=0,t.paused||t.pause(),t.src=T.audioUrl,d||A(T).then(D=>{O===i&&a?.id===T.id&&(d=D)}),O!==i)return!1;if(!j)return _(),!0;try{return await t.play(),O!==i?(t.pause(),!1):(_(),!0)}catch(D){return D?.name!=="AbortError"&&_(),!1}}async function x(){if(!a)return!1;const T=i;try{return await t.play(),T!==i?(t.pause(),!1):(_(),!0)}catch{return _(),!1}}function M(){t.pause(),_()}function H(){return t.paused||t.ended?x():(M(),Promise.resolve(!1))}function v(T){l=!0;const j=Z();c=j>0?Math.max(0,Math.min(j,T)):Math.max(0,T)}function k(T){l=!0;const j=Z();c=j>0?Math.max(0,Math.min(j,T)):Math.max(0,T)}function w(){l&&(l=!1,W(c))}function W(T){const j=Z();if(!Number.isFinite(T))return;const O=j>0?Math.max(0,Math.min(j,T)):Math.max(0,T);O<C-1&&(P=!1),a?.dropTimeSec!=null&&O<a.dropTimeSec-.5&&(P=!1);try{t.currentTime=O}catch{}C=O,_()}function U(T){Number.isFinite(T)&&(t.volume=Math.max(0,Math.min(1,T)))}function $(T){t.loop=!!T,_()}function E(){return $(!t.loop),t.loop}function L(){return l?c:Number.isFinite(t.currentTime)?t.currentTime:0}function Z(){return Number.isFinite(t.duration)&&t.duration>0?t.duration:y}function F(T){if(!(!t.paused&&!t.ended))return u*=.85,b.bass=u,b.mid=.06,b.playing=!1,b.beat=!1,b;const O=L();O<C-1&&(P=!1),C=O;let D=.25,R=.22;const B=d;if(B&&B.bass.length>0&&B.mid.length>0){const le=Math.max(0,O*B.hz),ce=Math.min(Math.floor(le),B.bass.length-1),ee=Math.min(ce+1,B.bass.length-1),G=le-ce,de=B.bass[ce]??0,N=B.bass[ee]??de,V=B.mid[ce]??0,I=B.mid[ee]??V;D=(de*(1-G)+N*G)/99,R=(V*(1-G)+I*G)/99}let Y=!1;D>.78&&D-u>.16&&T-g>450&&(Y=!0,g=T,o?.({type:"beat",strength:D}));const ue=a?.dropTimeSec;return ue!=null&&!P&&Math.abs(O-ue)<=.15&&(P=!0,Y=!0,g=T,o?.({type:"drop",strength:1})),u=D,b.bass=D,b.mid=R,b.playing=!0,b.beat=Y,b}function Q(){i+=1,M(),t.src="",t.load(),r.clear(),f.clear()}return{audio:t,preloadEnvelopes:m,selectTrack:p,loadTrack:p,play:x,pause:M,togglePlay:H,beginScrub:v,updateScrub:k,commitScrub:w,seek:W,setVolume:U,setLoop:$,toggleLoop:E,getCurrentTime:L,getDuration:Z,getVolume:()=>t.volume,isLoop:()=>t.loop,isPlaying:()=>!t.paused&&!t.ended,isSeeking:()=>l,getSwitchToken:()=>i,sampleLevels:F,dispose:Q}}function rn(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d"),o=e.createRadialGradient(128,128,18,128,128,128);o.addColorStop(0,"#c9a25e"),o.addColorStop(1,"#261420"),e.fillStyle=o,e.fillRect(0,0,256,256);const n=new ot(s);return n.colorSpace=Ze,n}function ln({anisotropy:s=4}={}){const e=new Uo;e.setCrossOrigin("anonymous");const o=rn(),n=new Map;let t=[],r=0;function f(y){return n.has(y.id)?Promise.resolve(n.get(y.id)):new Promise(l=>{e.load(y.coverUrl,c=>{c.colorSpace=Ze,c.minFilter=Ie,c.magFilter=Ie,c.generateMipmaps=!1,c.anisotropy=s;const b=()=>{n.set(y.id,c),l(c)};typeof c.image?.decode=="function"?c.image.decode().then(b,b):b()},void 0,()=>l(o))})}async function a(y="./playlist.json"){const l=await fetch(y);if(!l.ok)throw new Error(`Failed to fetch playlist.json (HTTP ${l.status})`);const c=await l.json();if(!c||!Array.isArray(c.tracks)||c.tracks.length===0)throw new Error("Playlist contains no tracks");return t=c.tracks,r=0,await Promise.all(t.map(b=>f(b))),t}function d(){return t[r]??null}function i(y){return n.get(y)??o}function u(y){return t.length===0?null:(r=(y%t.length+t.length)%t.length,t[r])}function g(){return u(r+1)}function P(y=0){return y>3?{action:"restart",track:d()}:{action:"switch",track:u(r-1)}}function C(){for(const y of n.values())y.dispose();n.clear(),o.dispose()}return{loadPlaylist:a,loadTextureForTrack:f,getTracks:()=>t,getActiveIndex:()=>r,getActiveTrack:d,getCoverTexture:i,setIndex:u,nextTrack:g,prevTrack:P,dispose:C}}const wo={type:"change"},no={type:"start"},ko={type:"end"},zt=new Bo,yo=new Po,cn=Math.cos(70*Re.DEG2RAD),Pe=new ne,Ee=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kt=1e-6;class un extends No{constructor(e,o=null){super(e,o),this.state=me.NONE,this.enabled=!0,this.target=new ne,this.cursor=new ne,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gt.ROTATE,MIDDLE:gt.DOLLY,RIGHT:gt.PAN},this.touches={ONE:Je.ROTATE,TWO:Je.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new ne,this._lastQuaternion=new qt,this._lastTargetPosition=new ne,this._quat=new qt().setFromUnitVectors(e.up,new ne(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qt,this._sphericalDelta=new Qt,this._scale=1,this._panOffset=new ne,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new ne,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=dn.bind(this),this._onPointerDown=pn.bind(this),this._onPointerUp=hn.bind(this),this._onContextMenu=yn.bind(this),this._onMouseWheel=vn.bind(this),this._onKeyDown=gn.bind(this),this._onTouchStart=xn.bind(this),this._onTouchMove=wn.bind(this),this._onMouseDown=fn.bind(this),this._onMouseMove=mn.bind(this),this._interceptControlDown=bn.bind(this),this._interceptControlUp=Mn.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(wo),this.update(),this.state=me.NONE}update(e=null){const o=this.object.position;Pe.copy(o).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,t=this.maxAzimuthAngle;isFinite(n)&&isFinite(t)&&(n<-Math.PI?n+=Ee:n>Math.PI&&(n-=Ee),t<-Math.PI?t+=Ee:t>Math.PI&&(t-=Ee),n<=t?this._spherical.theta=Math.max(n,Math.min(t,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+t)/2?Math.max(n,this._spherical.theta):Math.min(t,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const f=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=f!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),o.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let f=null;if(this.object.isPerspectiveCamera){const a=Pe.length();f=this._clampDistance(a*this._scale);const d=a-f;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),r=!!d}else if(this.object.isOrthographicCamera){const a=new ne(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=d!==this.object.zoom;const i=new ne(this._mouse.x,this._mouse.y,0);i.unproject(this.object),this.object.position.sub(i).add(a),this.object.updateMatrixWorld(),f=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;f!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position):(zt.origin.copy(this.object.position),zt.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zt.direction))<cn?this.object.lookAt(this.target):(yo.setFromNormalAndCoplanarPoint(this.object.up,this.target),zt.intersectPlane(yo,this.target))))}else if(this.object.isOrthographicCamera){const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),f!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Kt||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kt||this._lastTargetPosition.distanceToSquared(this.target)>Kt?(this.dispatchEvent(wo),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ee/60*this.autoRotateSpeed*e:Ee/60/60*this.autoRotateSpeed}_getZoomScale(e){const o=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*o)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,o){Pe.setFromMatrixColumn(o,0),Pe.multiplyScalar(-e),this._panOffset.add(Pe)}_panUp(e,o){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(o,1):(Pe.setFromMatrixColumn(o,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(e),this._panOffset.add(Pe)}_pan(e,o){const n=this.domElement;if(this.object.isPerspectiveCamera){const t=this.object.position;Pe.copy(t).sub(this.target);let r=Pe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*o*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(o*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,o){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),t=e-n.left,r=o-n.top,f=n.width,a=n.height;this._mouse.x=t/f*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const o=this.domElement;this._rotateLeft(Ee*this._rotateDelta.x/o.clientHeight),this._rotateUp(Ee*this._rotateDelta.y/o.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let o=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Ee*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),o=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Ee*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),o=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Ee*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),o=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Ee*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),o=!0;break}o&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const o=this._getSecondPointerPosition(e),n=.5*(e.pageX+o.x),t=.5*(e.pageY+o.y);this._rotateStart.set(n,t)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const o=this._getSecondPointerPosition(e),n=.5*(e.pageX+o.x),t=.5*(e.pageY+o.y);this._panStart.set(n,t)}}_handleTouchStartDolly(e){const o=this._getSecondPointerPosition(e),n=e.pageX-o.x,t=e.pageY-o.y,r=Math.sqrt(n*n+t*t);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),t=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(t,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const o=this.domElement;this._rotateLeft(Ee*this._rotateDelta.x/o.clientHeight),this._rotateUp(Ee*this._rotateDelta.y/o.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const o=this._getSecondPointerPosition(e),n=.5*(e.pageX+o.x),t=.5*(e.pageY+o.y);this._panEnd.set(n,t)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const o=this._getSecondPointerPosition(e),n=e.pageX-o.x,t=e.pageY-o.y,r=Math.sqrt(n*n+t*t);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const f=(e.pageX+o.x)*.5,a=(e.pageY+o.y)*.5;this._updateZoomParameters(f,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let o=0;o<this._pointers.length;o++)if(this._pointers[o]==e.pointerId){this._pointers.splice(o,1);return}}_isTrackingPointer(e){for(let o=0;o<this._pointers.length;o++)if(this._pointers[o]==e.pointerId)return!0;return!1}_trackPointer(e){let o=this._pointerPositions[e.pointerId];o===void 0&&(o=new Le,this._pointerPositions[e.pointerId]=o),o.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const o=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[o]}_customWheelEvent(e){const o=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(o){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function pn(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function dn(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function hn(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ko),this.state=me.NONE;break;case 1:const e=this._pointers[0],o=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:o.x,pageY:o.y});break}}function fn(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=me.DOLLY;break;case gt.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=me.ROTATE}break;case gt.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(no)}function mn(s){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function vn(s){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(s.preventDefault(),this.dispatchEvent(no),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(ko))}function gn(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function xn(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Je.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=me.TOUCH_ROTATE;break;case Je.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case Je.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=me.TOUCH_DOLLY_PAN;break;case Je.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(no)}function wn(s){switch(this._trackPointer(s),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=me.NONE}}function yn(s){this.enabled!==!1&&s.preventDefault()}function bn(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mn(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const S={wall:{pos:[0,2.5,-2.55]},clock:{pos:[0,1.32,-2.38],size:[.98,.36,.12]},preamp:{pos:[-1.18,.26,-1.68],size:[.84,.52,.56]},shelf:{pos:[0,1.93,-2.26],size:[3.9,.1,.56],spineCount:30,spineSpanX:3.44},moonLamp:{pos:[1.34,.62,-1.66],radius:.43},plinth:{pos:[0,.11,.02],size:[3.4,.22,2.28]},platter:{pos:[-.22,.27,-.02],radius:1.38,strobeRadius:1.41,strobeCount:72,vinylTopY:.325,coverInnerR:.06,coverOuterR:.72},tonearm:{pivot:[1.42,.4,-.78],armLength:1.48,liftPitch:-.14},console:{pos:[0,.145,1.62],size:[3.4,.27,.52],tiltRad:32*Math.PI/180,keys:[{id:"prev",x:-1.16,w:.42,d:.23},{id:"play",x:-.58,w:.6,d:.23},{id:"next",x:0,w:.42,d:.23},{id:"fx",x:.5,w:.42,d:.23},{id:"loop",x:1,w:.42,d:.23}],volKnob:{x:1.41,z:.025,radius:.108,arcRadius:.155},scrub:{centerX:-.18,length:2.38,z:-.145}}},Ke={enableDamping:!0,dampingFactor:.065,enablePan:!1,minPolarAngle:Re.degToRad(24),maxPolarAngle:Re.degToRad(62),minAzimuthAngle:Re.degToRad(-48),maxAzimuthAngle:Re.degToRad(48)};function bo(s,e,o,n,t=1,r=null,f=null){const a=o/Math.max(n,1);s.fov=38,s.aspect=a,s.updateProjectionMatrix();let d=0,i=.72*t,u=-.35*t,g=0,P=6.2*t,C=7.25*t,y=5.4*t,l=12.2*t;if(a<=.65){const c=Re.degToRad(s.fov),b=2*Math.atan(Math.tan(c/2)*a),_=1.88*t*1.04/Math.tan(b/2),A=3.45*t*.5/(Math.tan(c/2)*.86),m=Math.max(_,A),p=Re.degToRad(37.5);i=.25*t,u=(-.84-(.5-a)*.4)*t,g=0,P=i+m*Math.cos(p),C=u+m*Math.sin(p),y=m*.68,l=m*1.32}e.target.set(d,i,u),s.position.set(g,P,C),e.minDistance=y,e.maxDistance=l,e.update(),r&&r.set(g,P,C),f&&f.set(d,i,u)}new ne;new ne;new ne;const wt=new re;new re;const J=new Xe,ft=new Le;function Pt(s,e,o){return s<e?e:s>o?o:s}function Tn(s,e,o){return s+(e-s)*o}function tt(s,e,o,n){return Tn(s,e,1-Math.exp(-o*n))}function Ot(s){if(!Number.isFinite(s)||s<0)return"0:00";const e=Math.floor(s),o=Math.floor(e/60),n=e%60;return`${o}:${String(n).padStart(2,"0")}`}function Lo(s){let e=s>>>0;return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Ut(s,{repeatX:e=1,repeatY:o=1,anisotropy:n=4}={}){const t=new ot(s);return t.colorSpace=Ze,t.wrapS=e>1?Jt:eo,t.wrapT=o>1?Jt:eo,t.repeat.set(e,o),t.anisotropy=n,t}function Mo({repeatX:s=1,repeatY:e=1,anisotropy:o=4}={}){const t=document.createElement("canvas");t.width=512,t.height=512;const r=t.getContext("2d",{alpha:!1}),f=Lo(4217);r.fillStyle="#1a0f29",r.fillRect(0,0,512,512);for(let a=0;a<512;a++){const d=Math.sin(a*.045)*14+Math.sin(a*.12)*5,i=Math.sin((a+d)*.22)*.5+.5,u=Math.floor(24+i*18+(f()-.5)*3),g=Math.floor(14+i*10+(f()-.5)*2),P=Math.floor(38+i*24+(f()-.5)*4);r.fillStyle=`rgb(${u},${g},${P})`,r.fillRect(0,a,512,1)}for(let a=0;a<150;a++){const d=f()*512;r.strokeStyle=a%6===0?`rgba(110, 74, 152, ${.09+f()*.12})`:`rgba(12, 6, 22, ${.22+f()*.26})`,r.lineWidth=.8+f()*1.8,r.beginPath(),r.moveTo(0,d);for(let i=32;i<=512;i+=32)r.lineTo(i,d+Math.sin(i*.014+a)*6+(f()-.5)*1.8);r.stroke()}r.fillStyle="rgba(10, 5, 18, 0.32)";for(let a=128;a<512;a+=128)r.fillRect(0,a,512,2);return Ut(t,{repeatX:s,repeatY:e,anisotropy:o})}function An({anisotropy:s=4}={}){const o=document.createElement("canvas");o.width=256,o.height=256;const n=o.getContext("2d",{alpha:!1}),t=Lo(9911),r=n.createLinearGradient(0,0,256,256);r.addColorStop(0,"#a88342"),r.addColorStop(.5,"#dfbd7c"),r.addColorStop(1,"#926f34"),n.fillStyle=r,n.fillRect(0,0,256,256);for(let f=0;f<360;f++){const a=t()*256;n.fillStyle=t()>.5?"rgba(255,244,210,0.09)":"rgba(60,40,12,0.09)",n.fillRect(0,a,256,1)}return Ut(o,{anisotropy:s})}function lt(s,{anisotropy:e=4}={}){const n=document.createElement("canvas");n.width=160,n.height=160;const t=n.getContext("2d",{alpha:!0});t.clearRect(0,0,160,160),t.fillStyle="#f8f6ff",t.strokeStyle="#f8f6ff",t.lineCap="round",t.lineJoin="round";const r=()=>{t.beginPath(),t.moveTo(58,42),t.lineTo(116,80),t.lineTo(58,118),t.closePath(),t.fill()},f=()=>{t.beginPath(),t.roundRect(52,42,20,76,4),t.roundRect(88,42,20,76,4),t.fill()},a=()=>{t.beginPath(),t.roundRect(44,44,12,72,3),t.fill(),t.beginPath(),t.moveTo(114,44),t.lineTo(62,80),t.lineTo(114,116),t.closePath(),t.fill()},d=()=>{t.beginPath(),t.roundRect(104,44,12,72,3),t.fill(),t.beginPath(),t.moveTo(46,44),t.lineTo(98,80),t.lineTo(46,116),t.closePath(),t.fill()},i=()=>{t.beginPath();const g=80,P=80;for(let C=0;C<8;C++){const y=C*Math.PI/4-Math.PI/2,l=C%2===0?44:14,c=g+Math.cos(y)*l,b=P+Math.sin(y)*l;C===0?t.moveTo(c,b):t.lineTo(c,b)}t.closePath(),t.fill()},u=g=>{t.strokeStyle=g?"#d8fff0":"#eadcf8",t.fillStyle=g?"#d8fff0":"#eadcf8",t.lineWidth=11,t.beginPath(),t.moveTo(32,72),t.lineTo(32,58),t.arcTo(32,42,48,42,16),t.lineTo(106,42),t.stroke(),t.beginPath(),t.moveTo(98,25),t.lineTo(124,42),t.lineTo(98,59),t.closePath(),t.fill(),t.beginPath(),t.moveTo(128,88),t.lineTo(128,102),t.arcTo(128,118,112,118,16),t.lineTo(54,118),t.stroke(),t.beginPath(),t.moveTo(62,101),t.lineTo(36,118),t.lineTo(62,135),t.closePath(),t.fill(),g?(t.fillStyle="#52f2ba",t.beginPath(),t.arc(80,80,9,0,Math.PI*2),t.fill()):(t.strokeStyle="#ff5c7c",t.lineWidth=12,t.beginPath(),t.moveTo(32,128),t.lineTo(128,32),t.stroke())};switch(s){case"prev":a();break;case"play":r();break;case"pause":f();break;case"next":d();break;case"fx":i();break;case"loop_on":u(!0);break;case"loop_off":u(!1);break;default:r()}return Ut(n,{anisotropy:e})}function To(s,{width:e=128,height:o=40,color:n="#dfc48c",anisotropy:t=4}={}){const r=document.createElement("canvas");r.width=e,r.height=o;const f=r.getContext("2d",{alpha:!0});return f.clearRect(0,0,e,o),f.font='700 26px ui-monospace, "SF Mono", Menlo, Consolas, monospace',f.textAlign="center",f.textBaseline="middle",f.fillStyle=n,f.fillText(s,e/2,o/2+1),Ut(r,{anisotropy:t})}const Cn=["SUN","MON","TUE","WED","THU","FRI","SAT"],Pn=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];function _n({anisotropy:s=4}={}){const e=document.createElement("canvas");e.width=512,e.height=192;const o=e.getContext("2d",{alpha:!1}),n=new ot(e);n.colorSpace=Ze,n.minFilter=Ie,n.magFilter=Ie,n.generateMipmaps=!1,n.anisotropy=s;let t=-1,r="";function f(i){const u=new Date(i),g=Math.floor(i/1e3),P=Cn[u.getDay()],C=Pn[u.getMonth()],y=String(u.getDate()).padStart(2,"0"),l=u.getFullYear(),c=u.getHours(),b=c>=12?"PM":"AM",_=String(c%12||12).padStart(2,"0"),A=String(u.getMinutes()).padStart(2,"0"),m=String(u.getSeconds()).padStart(2,"0"),p=`${P} · ${C} ${y}, ${l}`;r=`${p} ${_}:${A}:${m} ${b}`,o.fillStyle="#0d0b14",o.fillRect(0,0,512,192),o.strokeStyle="rgba(200, 162, 88, 0.34)",o.lineWidth=3,o.strokeRect(6,6,500,180),o.textAlign="center",o.textBaseline="middle",o.shadowBlur=0,o.font='700 30px "Inter", system-ui, -apple-system, sans-serif',o.fillStyle="rgba(235, 224, 255, 0.94)",o.fillText(p,256,52),o.fillStyle="rgba(200, 162, 88, 0.16)",o.fillRect(28,79,456,2);const x=(g&1)===0?1:.34;o.font='700 78px "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace',o.fillStyle="#ffe6b8",o.shadowColor="rgba(255, 165, 68, 0.55)",o.shadowBlur=14,o.fillText(_,86,128),o.fillText(A,210,128),o.fillText(m,334,128),o.fillStyle=`rgba(255, 210, 130, ${x})`,o.fillText(":",148,122),o.fillText(":",272,122),o.font='700 28px "Inter", system-ui, sans-serif',o.shadowBlur=8,o.fillStyle="#e6c07b",o.fillText(b,444,138),o.shadowBlur=0,n.needsUpdate=!0}function a(i=Date.now(),u=!0){if(!u)return!1;const g=Math.floor(i/1e3);return g===t?!1:(t=g,f(i),!0)}function d(){t=-1,a(Date.now(),!0)}return f(Date.now()),t=Math.floor(Date.now()/1e3),{texture:n,update:a,forceRedraw:d,getLastDisplay:()=>r,getLastSec:()=>t,dispose:()=>n.dispose()}}const Ye=`
float safePow(float x, float e) {
  return pow(max(x, 0.0), e);
}
`,so=`
uniform float uTime;
uniform float uHasRipples;
uniform vec4 uRipples[8]; // xyz = world/local hit point, w = triggerTimeSec (< 0 inactive)

float sampleVinylGlint(vec2 xz, float rMin, float rMax) {
  if (uHasRipples < 0.5) return 0.0;
  float r = length(xz);
  if (r < rMin || r > rMax) return 0.0;
  float glint = 0.0;
  for (int i = 0; i < 8; i++) {
    vec4 rp = uRipples[i];
    if (rp.w < 0.0) continue;
    float age = uTime - rp.w;
    if (age < 0.0 || age > 1.8) continue;
    float d = distance(xz, rp.xz);
    float rFront = age * 0.62;
    float ring = exp(-safePow((d - rFront) * 32.0, 2.0));
    float atten = exp(-age * 2.1);
    glint += ring * atten;
  }
  return min(glint, 1.4);
}
`;function Sn(){const s=`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,e=`
    ${Ye}
    uniform vec3 uTopColor;
    uniform vec3 uBottomColor;
    uniform vec3 uAccentColor;
    uniform float uBass;
    uniform float uTime;
    varying vec2 vUv;

    void main() {
      float grad = smoothstep(0.05, 0.92, vUv.y);
      vec3 col = mix(uBottomColor, uTopColor, grad);

      // Architectural vertical ribbed acoustic slats
      float rib = sin(vUv.x * 260.0) * 0.5 + 0.5;
      float slatShade = mix(0.84, 1.10, smoothstep(0.24, 0.86, rib));
      col *= slatShade;

      // Subtle violet + Material You uplight behind clock & platter
      vec2 center = vec2(0.5, 0.30);
      vec2 d = (vUv - center) * vec2(1.42, 1.28);
      float halo = exp(-dot(d, d) * 7.8);
      float pulse = 0.94 + 0.06 * sin(uTime * 0.7) + uBass * 0.14;
      col += mix(vec3(0.28, 0.16, 0.52), uAccentColor, 0.28) * halo * 0.52 * pulse;

      // Warm ruby-amber vacuum tube spill (left)
      vec2 tubeD = (vUv - vec2(0.41, 0.15)) * vec2(3.2, 2.5);
      col += vec3(0.85, 0.26, 0.14) * exp(-dot(tubeD, tubeD) * 4.4) * (0.28 + uBass * 0.10);

      // Cool pearl-lavender moon halo (right)
      vec2 moonD = (vUv - vec2(0.59, 0.19)) * vec2(2.6, 2.0);
      col += vec3(0.52, 0.50, 0.88) * exp(-dot(moonD, moonD) * 3.8) * 0.34;

      // Soft studio edge vignette
      vec2 vig = vUv * 2.0 - 1.0;
      float vigMask = 1.0 - smoothstep(0.64, 1.38, length(vig * vec2(0.95, 1.05)));
      col *= mix(0.56, 1.0, vigMask);

      gl_FragColor = vec4(col, 1.0);
    }
  `;return new Ue({precision:"highp",uniforms:{uTopColor:{value:new re("#1e1138")},uBottomColor:{value:new re("#120a24")},uAccentColor:{value:new re("#e11d48")},uBass:{value:0},uTime:{value:0}},vertexShader:s,fragmentShader:e,depthWrite:!0})}function Dn(s){const e=`
    uniform float uMorph;
    uniform float uBass;
    uniform float uTime;
    varying vec2 vUv;
    varying float vRipple;

    void main() {
      vUv = uv;
      vec3 pos = position;
      vec2 p = uv - 0.5;
      float r = length(p) * 2.0;

      float morphEnv = sin(uMorph * 3.14159265);
      float morphWave = morphEnv > 0.001
        ? sin(r * 16.0 - uMorph * 12.0 + uTime * 2.2) * morphEnv
        : 0.0;
      float breath = sin(r * 10.0 - uTime * 2.4) * (0.002 + uBass * 0.006);

      pos.z += morphWave * 0.052 * (0.35 + 0.65 * r) + breath;

      vRipple = morphWave;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,o=`
    ${Ye}
    uniform sampler2D uCoverA;
    uniform sampler2D uCoverB;
    uniform float uMorph;
    uniform float uBass;
    uniform vec3 uAccentColor;
    uniform float uSpinSpeed;
    varying vec2 vUv;
    varying float vRipple;

    void main() {
      vec2 p = vUv - 0.5;
      float r2 = dot(p, p);
      float r = sqrt(r2) * 2.0;

      vec3 col;
      float morphEnv = 0.0;
      if (uMorph > 0.001 && uMorph < 0.999) {
        morphEnv = sin(uMorph * 3.14159265);
        // Single sin/cos shared across both swirl directions (half the trig!)
        float swirl = morphEnv * (1.2 - r * 0.62) * 1.19;
        float s = sin(swirl);
        float c = cos(swirl);
        float wavePush = sin(r * 18.0 - uMorph * 10.5) * morphEnv * 0.024;
        vec2 dir = r > 0.001 ? (p * (2.0 / r)) : vec2(0.0);
        vec2 pA = p + dir * wavePush;
        vec2 pB = p - dir * wavePush;

        vec2 uvA = clamp(vec2(pA.x * c - pA.y * s, pA.x * s + pA.y * c) + 0.5, 0.0, 1.0);
        vec2 uvB = clamp(vec2(pB.x * c + pB.y * s, -pB.x * s + pB.y * c) + 0.5, 0.0, 1.0);

        vec3 colA = texture2D(uCoverA, uvA).rgb;
        vec3 colB = texture2D(uCoverB, uvB).rgb;
        col = mix(colA, colB, smoothstep(0.32, 0.68, uMorph));
      } else {
        col = texture2D(uCoverA, clamp(vUv, 0.0, 1.0)).rgb;
      }

      // Algebraic cos(2*ang + 0.8) — ZERO atan() or cos() per pixel!
      float invR2 = 1.0 / max(r2, 1e-6);
      float c2 = (p.x * p.x - p.y * p.y) * invR2;
      float s2 = (2.0 * p.x * p.y) * invR2;
      float specCos = c2 * 0.6967067 - s2 * 0.7173561; // cos(0.8), sin(0.8)
      float groove = sin(r * 170.0) * 0.5 + 0.5;
      float spec = safePow(max(0.0, specCos), 6.0) * 0.06;
      col += vec3(0.95, 0.92, 1.0) * (groove * 0.012 + spec * (0.35 + 0.65 * uSpinSpeed));

      if (morphEnv > 0.001) {
        float crest = max(0.0, vRipple) * morphEnv;
        col += uAccentColor * (crest * 0.36);
      }

      float outerRim = smoothstep(0.93, 1.0, r);
      float innerRim = 1.0 - smoothstep(0.08, 0.14, r);
      col = mix(col, vec3(0.78, 0.64, 0.35), max(outerRim * (0.48 + uBass * 0.14), innerRim * 0.58));

      col = clamp(col * 0.96, 0.0, 0.98);
      gl_FragColor = vec4(col, 1.0);
    }
  `;return new Ue({precision:"highp",uniforms:{uCoverA:{value:s},uCoverB:{value:s},uMorph:{value:0},uBass:{value:0},uTime:{value:0},uAccentColor:{value:new re("#e11d48")},uSpinSpeed:{value:0}},vertexShader:e,fragmentShader:o})}const En=.85;function Rn({walnutTex:s,brassTex:e,initialCoverTex:o,sharedRipples:n}){const t=new be;t.name="turntable";const r=new ve({map:s,color:16777215,roughness:.42,metalness:.08}),f=new ve({map:e,color:X.brass,roughness:.24,metalness:.85}),a=new ve({color:1445926,roughness:.28,metalness:.52}),[d,i,u]=S.plinth.pos,[g,P,C]=S.plinth.size,y=new z(new ae(g,P,C),r);y.position.set(d,i+.02,u),t.add(y);const l=new z(new ae(g-.14,.018,C-.14),new ve({color:1248290,roughness:.3,metalness:.32}));l.position.set(d,i+.02+P*.5+.008,u),t.add(l);const c=new z(new ae(g+.026,.022,C+.026),f);c.position.set(d,i+.02-P*.28,u),t.add(c);const b=new Me(new ae(.14,P+.012,.14),f,4),_=new Me(new De(.11,.13,.045,18),a,4);let A=0;for(const I of[-1,1])for(const K of[-1,1])J.rotation.set(0,0,0),J.scale.set(1,1,1),J.position.set(d+I*(g*.5-.05),i+.02,u+K*(C*.5-.05)),J.updateMatrix(),b.setMatrixAt(A,J.matrix),J.position.set(d+I*(g*.5-.28),.022,u+K*(C*.5-.26)),J.updateMatrix(),_.setMatrixAt(A,J.matrix),A++;b.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0,t.add(b,_);const[m,p,x]=S.platter.pos,M=new be;M.position.set(m,p,x),t.add(M);const H=new z(new _t(S.platter.radius+.042,.02,12,72),f);H.rotation.x=Math.PI/2,H.position.y=-.012,M.add(H);const v=new be;M.add(v);const k=new z(new De(S.platter.radius,S.platter.radius+.02,.06,72),a);k.position.y=.015,v.add(k);const w=new Ue({precision:"highp",uniforms:{uTime:{value:0},uHasRipples:{value:0},uKick:{value:0},uDriftActive:{value:1},uOrbPos:{value:new ne(m+1.08,S.platter.vinylTopY,x)},uAccent:{value:new re(X.defaultAccent)},uAccentHot:{value:new re(X.defaultAccentHot)},uRipples:n},vertexShader:`
      varying vec2 vLocalXZ;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vLocalXZ = position.xz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      ${Ye}
      ${so}
      uniform float uKick;
      uniform float uDriftActive;
      uniform vec3 uOrbPos;
      uniform vec3 uAccent;
      uniform vec3 uAccentHot;
      varying vec2 vLocalXZ;
      varying vec3 vWorldPos;

      void main() {
        vec2 p = vLocalXZ;
        float r = length(p);

        // Deep obsidian midnight vinyl base with crisp micro-grooves
        float grooves = sin(r * 210.0) * 0.5 + 0.5;
        vec3 col = mix(vec3(0.035, 0.024, 0.06), vec3(0.085, 0.062, 0.13), grooves);

        // Algebraic anisotropic studio specular band — ZERO atan() or cos() per pixel!
        vec2 pDir = r > 0.0001 ? (p / r) : vec2(1.0, 0.0);
        float aniso = safePow(abs(pDir.x * 0.8525245 - pDir.y * 0.5226872), 5.0);
        col += vec3(0.24, 0.20, 0.36) * aniso * (0.45 + 0.55 * grooves);

        // DRIFT orb concentric metallic-silver & jewel groove ripples (skipped when DRIFT inactive!)
        vec2 plCenter = vec2(${m.toFixed(2)}, ${x.toFixed(2)});
        vec2 relWorld = vWorldPos.xz - plCenter;
        if (uDriftActive > 0.01) {
          float rWorld = length(relWorld);
          float grooveBand = smoothstep(0.71, 0.76, rWorld) * (1.0 - smoothstep(1.33, 1.38, rWorld));
          float orbDist = distance(vWorldPos.xz, uOrbPos.xz);
          float orbRipple = sin(orbDist * 26.0 - uTime * 8.5) * exp(-orbDist * 2.2) * uDriftActive;
          float kickWave = sin(rWorld * 18.0 - uTime * 7.0) * uKick * 0.35 * uDriftActive;
          float rimGlow = max(0.0, orbRipple + kickWave) * grooveBand;
          col += mix(vec3(0.75, 0.78, 0.94), uAccent, 0.65) * rimGlow * 0.42;
          col += uAccentHot * exp(-orbDist * 5.2) * uDriftActive * 0.28 * grooveBand;
        }

        // Tight glossy specular fingertip touch rings strictly clipped to r in [0.72, 1.38]!
        float glint = sampleVinylGlint(relWorld, 0.72, 1.38);
        if (glint > 0.001) {
          col += mix(vec3(0.95, 0.92, 1.0), uAccentHot, 0.45) * glint * 0.62;
        }

        // Subtle groove rim line
        float edge = smoothstep(1.33, 1.38, r);
        col = mix(col, uAccent * 0.55, edge * 0.45);

        gl_FragColor = vec4(col, 1.0);
      }
    `}),W=new _o(S.platter.radius-.015,72);W.rotateX(-Math.PI/2);const U=new z(W,w);U.position.y=.055,U.userData={isVinyl:!0},v.add(U);const $=new z(new _t(S.platter.coverOuterR+.014,.012,10,64),f);$.rotation.x=Math.PI/2,$.position.y=.057,v.add($);const E=Dn(o),L=new z(new So(S.platter.coverInnerR,S.platter.coverOuterR,64,4),E);L.rotation.x=-Math.PI/2,L.position.y=.058,L.userData={isVinyl:!0},v.add(L);const Z=new z(new De(.066,.075,.024,24),f);Z.position.y=.066,v.add(Z);const F=new z(new De(.018,.022,.076,16),f);F.position.y=.092,v.add(F);const Q=S.platter.strobeCount,T=new Me(new ae(.02,.016,.02),new Ae({color:16777215}),Q);for(let I=0;I<Q;I++){const K=I/Q*Math.PI*2;J.position.set(Math.cos(K)*S.platter.strobeRadius,.016,Math.sin(K)*S.platter.strobeRadius),J.rotation.set(0,-K,0),J.scale.set(1,1,1),J.updateMatrix(),T.setMatrixAt(I,J.matrix),T.setColorAt(I,wt.setHex(I%2===0?16766870:13148760))}T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0),M.add(T);let j=0,O=!1,D=0,R=o,B=null,Y=0,ue=-1,le=!0;const ce=new re(X.defaultAccent),ee=new re(16766870);function G(I){I&&(O&&B?(E.uniforms.uCoverA.value=B,R=B):E.uniforms.uCoverA.value=R,B=I,E.uniforms.uCoverB.value=I,E.uniforms.uMorph.value=0,O=!0,D=0)}function de(I){I&&(R=I,B=null,O=!1,E.uniforms.uCoverA.value=I,E.uniforms.uCoverB.value=I,E.uniforms.uMorph.value=0)}function N(I,K){ce.set(I),w.uniforms.uAccent.value.copy(ce),w.uniforms.uAccentHot.value.set(K),E.uniforms.uAccentColor.value.copy(ce),le=!0}function V(I,K,{playing:ie,bass:se,kickEnv:we,orbPos:te,driftActive:ye,hasRipples:_e=0}){if(j=tt(j,ie?1.18:0,ie?3.8:3.2,I),ie?v.rotation.y-=j*I:Math.abs(v.rotation.y)>5e-4&&(v.rotation.y=tt(v.rotation.y,0,2.5,I)),w.uniforms.uTime.value=K,w.uniforms.uHasRipples.value=_e,w.uniforms.uKick.value=we,w.uniforms.uDriftActive.value=ye,te&&w.uniforms.uOrbPos.value.copy(te),E.uniforms.uTime.value=K,E.uniforms.uBass.value=se,E.uniforms.uSpinSpeed.value=j/1.18,O){D+=I;const ze=Math.min(1,D/En);E.uniforms.uMorph.value=ze,ze>=1&&(O=!1,R=B??R,B=null,E.uniforms.uCoverA.value=R,E.uniforms.uCoverB.value=R,E.uniforms.uMorph.value=0)}const Ve=ie?.033:.14;if(le||K-ue>=Ve){le=!1,ue=K,Y+=(ie?12+se*8:1.6)*Ve;const ze=ie?.55+we*.45:.4;for(let Fe=0;Fe<Q;Fe++){const nt=.5+.5*Math.sin(Fe*.35-Y);wt.copy(Fe%3===0?ce:ee).multiplyScalar(Math.min(1.15,(.35+nt*.65)*ze+.25)),T.setColorAt(Fe,wt)}T.instanceColor&&(T.instanceColor.needsUpdate=!0)}}return{group:t,vinylHitTargets:[U,L],triggerCoverMorph:G,setImmediateCover:de,setAccentColor:N,getVinylAngle:()=>v.rotation.y,update:V}}function kn({brassTex:s}){const e=new be;e.name="tonearm";const[o,n,t]=S.tonearm.pivot,[r,,f]=S.platter.pos,a=S.tonearm.armLength,d=Math.hypot(o-r,t-f),i=Math.atan2(r-o,f-t);e.position.set(o,.22,t);const u=new ve({map:s,color:13148760,roughness:.22,metalness:.86}),g=new ve({color:1446180,roughness:.26,metalness:.48}),P=new z(new De(.19,.22,.07,24),g);P.position.y=.035,e.add(P);const C=new z(new De(.135,.165,.08,24),u);C.position.y=.1,e.add(C);const y=new z(new De(.025,.032,.16,12),u);y.position.set(-.22,.08,.46),e.add(y);const l=new be;l.position.y=n-.22,e.add(l);const c=new z(new ae(.19,.035,.12),g);c.position.y=-.025,l.add(c);for(const L of[-.085,.085]){const Z=new z(new ae(.028,.11,.085),g);Z.position.set(L,.02,0),l.add(Z);const F=new z(new De(.022,.022,.02,14),u);F.rotation.z=Math.PI/2,F.position.set(L+Math.sign(L)*.018,.03,0),l.add(F)}const b=new be;b.position.y=.03,l.add(b);const _=new z(new De(.068,.068,.13,20),u);_.rotation.x=Math.PI/2,_.position.set(0,0,-.24),b.add(_);const A=new Wo([new ne(0,0,-.18),new ne(0,0,.08),new ne(-.07,0,.5),new ne(.05,0,.96),new ne(0,-.01,1.3)]);b.add(new z(new Ho(A,30,.02,12,!1),u));const m=new be;m.position.set(0,-.014,1.34),m.rotation.y=.34,b.add(m);const p=new z(new ae(.092,.028,.22),g);p.position.set(0,0,.07),m.add(p);const x=new z(new ae(.07,.01,.014),u);x.position.set(.065,.014,.08),x.rotation.z=.35,m.add(x);const M=new z(new ae(.066,.044,.095),u);M.position.set(0,-.032,.11),m.add(M);const H=new z(new jo(.012,.038,8),new Ae({color:16770232}));H.rotation.x=Math.PI,H.position.set(0,-.066,.14),m.add(H);function v(L){const Z=d,F=a,Q=Math.max(-1,Math.min(1,(Z*Z+F*F-L*L)/(2*Z*F))),T=Math.acos(Q);return i+T}let k=v(1.52),w=S.tonearm.liftPitch,W=0,U=!1;l.rotation.y=k,b.rotation.x=w;function $(){U=!0,W=0}function E(L,{playing:Z,progress:F=0}){let Q=v(1.52),T=S.tonearm.liftPitch;if(Z){const j=1.3-Math.max(0,Math.min(1,F))*.52;Q=v(j),T=-.02}U&&(W+=L,W<.3?(T=S.tonearm.liftPitch,Q=k):W<.66?T=S.tonearm.liftPitch:U=!1),k=tt(k,Q,6.2,L),w=tt(w,T,7.2,L),l.rotation.y=k,b.rotation.x=w}return{group:e,triggerCue:$,yawForRadius:v,update:E}}function Ln({brassTex:s,anisotropy:e=4}){const o=new be;o.name="tubePreamp";const[n,t,r]=S.preamp.pos,[f,a,d]=S.preamp.size;o.position.set(n,t,r);const i=new ve({color:X.preampChassis,roughness:.32,metalness:.42}),u=new ve({map:s,color:X.brass,roughness:.24,metalness:.85});o.add(new z(new ae(f,a,d),i));const g=new z(new ae(f+.03,.02,d+.03),u);g.position.y=a*.5+.005,o.add(g);const P=new ve({color:16768964,emissive:16735022,emissiveIntensity:.22,transparent:!0,opacity:.22,roughness:.12,metalness:.15}),C=new Ae({color:16777215}),y=new Me(new De(.068,.074,.065,16),u,4),l=new Me(new De(.017,.021,.17,10),C,4),c=new Me(new De(.052,.058,.26,16),P,4),b=new Me(new St(.052,16,10,0,Math.PI*2,0,Math.PI*.5),P,4);for(let E=0;E<4;E++){const L=-.26+E*.173;J.rotation.set(0,0,0),J.scale.set(1,1,1),J.position.set(L,a*.5+.032,-.05),J.updateMatrix(),y.setMatrixAt(E,J.matrix),J.position.set(L,a*.5+.175,-.05),J.updateMatrix(),l.setMatrixAt(E,J.matrix),l.setColorAt(E,wt.setHex(E%2===0?16731438:16751165)),J.position.set(L,a*.5+.2,-.05),J.updateMatrix(),c.setMatrixAt(E,J.matrix),J.position.set(L,a*.5+.33,-.05),J.updateMatrix(),b.setMatrixAt(E,J.matrix)}y.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),c.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,o.add(y,l,c,b);const _=document.createElement("canvas");_.width=256,_.height=128;const A=_.getContext("2d",{alpha:!1}),m=new ot(_);m.colorSpace=Ze,m.minFilter=Ie,m.magFilter=Ie,m.generateMipmaps=!1,m.anisotropy=e;const p=new z(new Ne(.68,.2),new Ae({map:m}));p.position.set(0,0,d*.5+.012),o.add(p);const x=new z(new ae(.73,.24,.02),u);x.position.set(0,0,d*.5+.002),o.add(x);let M=0,H=0,v=-999,k=-999;function w(E,L){A.fillStyle="#0d0916",A.fillRect(0,0,256,128);const Z=(F,Q,T,j)=>{A.font="700 16px ui-monospace, Menlo, monospace",A.fillStyle="rgba(255, 224, 178, 0.85)",A.textBaseline="middle",A.fillText(j,12,F+18);const O=16,D=40,R=11,B=2,Y=Math.round(Q*O),ue=Math.min(O-1,Math.floor(T*O));for(let le=0;le<O;le++){const ce=D+le*(R+B),ee=le<Y||T>.05&&le===ue;let G="#ff3a28";le<9?G="#ffd066":le<13&&(G="#ff7b29"),A.fillStyle=ee?G:"rgba(255, 160, 100, 0.14)",A.fillRect(ce,F,R,36)}};Z(20,E,M,"L"),Z(72,L,H,"R"),m.needsUpdate=!0}w(.18,.14);function W(E,L,Z,{bass:F,mid:Q,playing:T}){if(Z-k>=50){k=Z;for(let D=0;D<4;D++){const R=.85+.15*Math.sin(L*3.1+D*1.4)+(T?F*.25:0);wt.setRGB(Math.min(1,1*R),Math.min(1,(D%2===0?.3:.56)*R),Math.min(1,.18*R)),l.setColorAt(D,wt)}l.instanceColor&&(l.instanceColor.needsUpdate=!0)}const j=T?Math.min(1,F*1.08+.12):.1+.04*Math.sin(L*1.6),O=T?Math.min(1,Q*1.08+.1):.08+.04*Math.cos(L*1.4);M=j>=M?j:Math.max(j,M-E*.38),H=O>=H?O:Math.max(O,H-E*.38),Z-v>=66.67&&(v=Z,w(j,O))}function U(){v=-999,k=-999,w(M,H)}function $(){m.dispose()}return{group:o,forceRedraw:U,update:W,dispose:$}}function In(){const e=document.createElement("canvas");e.width=256,e.height=256;const o=e.getContext("2d"),n=o.createRadialGradient(256/2,256/2,16,256/2,256/2,256/2);n.addColorStop(0,"rgba(218, 222, 255, 0.72)"),n.addColorStop(.45,"rgba(176, 178, 240, 0.28)"),n.addColorStop(1,"rgba(130, 118, 210, 0.0)"),o.fillStyle=n,o.fillRect(0,0,256,256);const t=new ot(e);return t.colorSpace=Ze,t.generateMipmaps=!1,t.minFilter=Ie,t}function Ao(s,e){const o=new to,n=new Eo(-1,1,1,-1,0,1),t=new Ue({precision:"highp",depthTest:!1,depthWrite:!1,uniforms:{uCoreColor:{value:new re("#d8daf0")},uMariaColor:{value:new re("#9e9ec0")}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uCoreColor;
      uniform vec3 uMariaColor;
      varying vec2 vUv;

      float hash3(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      float noise3(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
              mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
              mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
      }

      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise3(p);
          p *= 2.06;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        // Exact Three.js SphereGeometry equirectangular mapping -> continuous 3D unit vector
        float phi = vUv.x * 6.28318530718;
        float theta = (1.0 - vUv.y) * 3.14159265359;
        float sinT = sin(theta);
        vec3 np = normalize(vec3(-cos(phi) * sinT, cos(theta), sin(phi) * sinT));

        float maria = fbm(np * 3.1 + vec3(1.2, 0.7, 2.4));
        float fine = fbm(np * 9.5 + vec3(4.1, -1.8, 0.5));

        vec3 cp = np * 4.6;
        vec3 ci = floor(cp);
        vec3 cf = fract(cp) - 0.5;
        float craterMask = 0.0;
        float rnd = hash3(ci);
        if (rnd > 0.42) {
          vec3 off = vec3(hash3(ci + 3.1), hash3(ci + 7.4), hash3(ci + 11.2)) - 0.5;
          float d = length(cf - off * 0.35);
          float bowl = smoothstep(0.36, 0.14, d);
          float rim = smoothstep(0.42, 0.32, d) - smoothstep(0.32, 0.22, d);
          craterMask = bowl * 0.26 - rim * 0.14;
        }

        vec3 albedo = mix(uMariaColor, uCoreColor, smoothstep(0.30, 0.72, maria));
        albedo = albedo * (0.9 + fine * 0.18 - craterMask);
        gl_FragColor = vec4(albedo, 1.0);
      }
    `}),r=new z(new Ne(2,2),t);o.add(r);const f=s.getRenderTarget();s.setRenderTarget(e),s.render(o,n),s.setRenderTarget(f),r.geometry.dispose(),t.dispose()}function zn({brassTex:s,renderer:e}){const o=new be;o.name="moonLamp";const[n,t,r]=S.moonLamp.pos,f=S.moonLamp.radius;o.position.set(n,t,r);const a=new Do(512,256,{samples:0,depthBuffer:!1,stencilBuffer:!1,minFilter:Ie,magFilter:Ie,wrapS:Jt,wrapT:eo});a.texture.generateMipmaps=!1,e&&Ao(e,a);const d=new Ue({precision:"highp",toneMapped:!1,uniforms:{tAlbedo:{value:a.texture},uLightDir:{value:new ne(-.35,.55,.76).normalize()},uRimColor:{value:new re("#c7caff")},uPulse:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      ${Ye}
      uniform sampler2D tAlbedo;
      uniform vec3 uLightDir;
      uniform vec3 uRimColor;
      uniform float uPulse;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDir;

      void main() {
        vec3 albedo = texture2D(tAlbedo, vUv).rgb;
        vec3 n = normalize(vNormalW);
        float ndl = dot(n, normalize(uLightDir));
        float wrap = max(0.0, (ndl + 0.62) / 1.62);
        float ndv = clamp(dot(n, normalize(vViewDir)), 0.0, 1.0);
        float fresnel = safePow(1.0 - ndv, 2.35);

        vec3 col = albedo * (0.76 + wrap * 0.36 + uPulse * 0.10) + uRimColor * fresnel * 0.48;
        gl_FragColor = vec4(col, 1.0);
      }
    `}),i=new z(new St(f,36,28),d);o.add(i);const u=In(),g=new Yo({map:u,transparent:!0,opacity:.34,depthWrite:!1,blending:et}),P=new Vo(g);P.scale.set(f*4.4,f*4.4,1),P.position.set(0,0,-f*.25),o.add(P);const C=new ve({map:s,color:13148760,metalness:.85,roughness:.24}),y=new z(new _t(.31,.02,10,28),C);y.rotation.x=Math.PI/2,y.position.y=-.35,o.add(y);const l=new De(.017,.024,.3,10),c=new Me(l,C,3),b=new Xe;for(let x=0;x<3;x++){const M=x/3*Math.PI*2+.4;b.position.set(Math.cos(M)*.25,-.47,Math.sin(M)*.25),b.rotation.set(Math.sin(M)*.22,0,-Math.cos(M)*.22),b.updateMatrix(),c.setMatrixAt(x,b.matrix)}c.instanceMatrix.needsUpdate=!0,o.add(c);function _(x){d.uniforms.uRimColor.value.set(x)}function A(x){x&&Ao(x,a)}function m(x,M,H){i.rotation.y+=x*.035,d.uniforms.uPulse.value=Math.sin(M*1.1)*.2+H*.35,g.opacity=.3+Math.sin(M*.9)*.04+H*.08}function p(){a.dispose(),u.dispose(),g.dispose(),d.dispose(),l.dispose()}return{group:o,setRimColor:_,rebake:A,update:m,dispose:p}}function Fn({brassTex:s,anisotropy:e=4}){const o=new be;o.name="consoleKeys";const[n,t,r]=S.console.pos,[f,a,d]=S.console.size;o.position.set(n,t,r),o.rotation.x=S.console.tiltRad;const i=new ve({color:X.keyChassis,roughness:.34,metalness:.3}),u=new ve({color:X.keyWell,roughness:.55,metalness:.12}),g=new ve({map:s,color:X.brass,roughness:.24,metalness:.85}),P=new z(new ae(f,a,d),i);P.position.set(0,-.02,0),o.add(P);const C=new z(new ae(f+.02,.016,.022),g);C.position.set(0,a*.5-.004,-d*.5-.005),o.add(C);const y=new Ae({color:X.defaultAccent}),l=new z(new ae(f-.1,.007,.012),y);l.position.set(0,a*.5-.002,d*.5+.002),o.add(l);const c=a*.5,b={prev:lt("prev",{anisotropy:e}),play:lt("play",{anisotropy:e}),pause:lt("pause",{anisotropy:e}),next:lt("next",{anisotropy:e}),fx:lt("fx",{anisotropy:e}),loop_on:lt("loop_on",{anisotropy:e}),loop_off:lt("loop_off",{anisotropy:e})},_=new ve({color:X.keyRaised,roughness:.26,metalness:.22}),A=new ve({color:X.keyBevel,roughness:.28,metalness:.35}),m=[],p=new Map,x=new re(X.defaultAccent),M=S.console.keys,H=.092,v=.052,k=c+.024,w=new ae(1,1,1),W=new Me(w,u,M.length),U=new Me(w,A,M.length),$=new Ae({color:16777215}),E=new Me(w,$,M.length),L=new Xe,Z=new re;M.forEach((q,Te)=>{L.position.set(q.x,c-.004,H),L.rotation.set(0,0,0),L.scale.set(q.w+.055,.018,q.d+.055),L.updateMatrix(),W.setMatrixAt(Te,L.matrix),L.position.set(q.x,k+v*.5-.01,H),L.scale.set(q.w+.01,.014,q.d+.01),L.updateMatrix(),U.setMatrixAt(Te,L.matrix),L.position.set(q.x,k-v*.5+.009,H),L.scale.set(q.w+.028,.016,q.d+.028),L.updateMatrix(),E.setMatrixAt(Te,L.matrix),E.setColorAt(Te,q.id==="play"||q.id==="fx"?x:Z.setHex(7033497));const Ce=new be;Ce.position.set(q.x,k,H);const Be=new z(new ae(q.w,v,q.d),_);Be.userData={controlType:"button",keyId:q.id},Ce.add(Be),m.push(Be);const Se=q.id==="loop"?b.loop_off:b[q.id],he=new Ae({map:Se,transparent:!0,depthWrite:!1}),ke=q.id==="play"?.145:.13,We=new z(new Ne(ke,ke),he);We.rotation.x=-Math.PI/2,We.position.set(0,v*.5+.003,0),We.userData={controlType:"button",keyId:q.id},Ce.add(We),m.push(We),o.add(Ce),p.set(q.id,{idx:Te,cfg:q,group:Ce,baseY:k,iconMat:he,pressDepth:0})}),W.instanceMatrix.needsUpdate=!0,U.instanceMatrix.needsUpdate=!0,E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),o.add(W,U,E);const F=S.console.scrub.length,Q=S.console.scrub.centerX,T=S.console.scrub.z,j=new z(new ae(F+.05,.018,.072),u);j.position.set(Q,c+.005,T),o.add(j);const O=new z(new ae(F+.18,.12,.18),new Ae({visible:!1}));O.position.set(Q,c+.036,T),O.userData={controlType:"fader"},o.add(O),m.push(O);const D=new Ae({color:x.clone()}),R=new z(new ae(F,.016,.024),D);R.position.set(Q-F*.5,c+.018,T),o.add(R);const B=new z(new ae(.074,.052,.09),g);B.position.set(Q-F*.5,c+.032,T),B.userData={controlType:"fader"},o.add(B),m.push(B);const Y=new be;Y.position.set(Q,c+.026,T);const ue=new z(new ae(.02,.044,.082),new Ae({color:16770744}));Y.add(ue);const le=To("DROP",{width:128,height:40,color:"#ffe6b8",anisotropy:e}),ce=new z(new Ne(.18,.056),new Ae({map:le,transparent:!0,depthWrite:!1}));ce.rotation.x=-Math.PI/2,ce.position.set(0,.008,-.064),Y.add(ce),o.add(Y);const ee=new be;ee.position.set(S.console.volKnob.x,c+.016,S.console.volKnob.z),o.add(ee);const G=15,de=new ae(.016,.014,.036),N=new Ae({color:16777215}),V=new Me(de,N,G),I=new Xe,K=new re;for(let q=0;q<G;q++){const Te=q/(G-1),Ce=-Math.PI*.75+Te*Math.PI*1.5;I.position.set(Math.sin(Ce)*S.console.volKnob.arcRadius,.004,-Math.cos(Ce)*S.console.volKnob.arcRadius),I.rotation.set(0,-Ce,0),I.scale.set(1,1,1),I.updateMatrix(),V.setMatrixAt(q,I.matrix),V.setColorAt(q,x)}V.instanceMatrix.needsUpdate=!0,V.instanceColor&&(V.instanceColor.needsUpdate=!0),ee.add(V);const ie=new be;ee.add(ie);const se=new z(new De(S.console.volKnob.radius,S.console.volKnob.radius+.012,.088,24),g);se.position.y=.044,se.userData={controlType:"knob"},ie.add(se),m.push(se);const we=new z(new De(.078,.078,.012,24),_);we.position.y=.088,we.userData={controlType:"knob"},ie.add(we),m.push(we);const te=new z(new ae(.02,.014,.056),new Ae({color:16316159}));te.position.set(0,.094,-.04),ie.add(te);const ye=new z(new De(.18,.18,.15,16),new Ae({visible:!1}));ye.position.y=.05,ye.userData={controlType:"knob"},ee.add(ye),m.push(ye);const _e=To("VOL",{width:128,height:40,color:"#e6d8ff",anisotropy:e}),ge=new z(new Ne(.16,.048),new Ae({map:_e,transparent:!0,depthWrite:!1}));ge.rotation.x=-Math.PI/2,ge.position.set(0,.008,.145),ee.add(ge);const Ve=new ne;let ze=null,Fe=null,nt=-1,yt=-1,bt=-999,Mt=!0,$e=!0;function Dt(q){const Te=p.get(q);Te&&(Te.pressDepth=1)}function Et(q){x.set(q),y.color.copy(x),D.color.copy(x),Mt=!0,$e=!0}function Oe(q){Ve.copy(q),o.worldToLocal(Ve);const Te=Q-F*.5;return Pt((Ve.x-Te)/F,0,1)}function Rt(q,{playing:Te,loop:Ce,volume:Be,progress:Se,dropFraction:he}){const ke=p.get("play"),We=p.get("fx"),qe=p.get("loop");Te!==ze&&(ze=Te,ke&&(ke.iconMat.map=Te?b.pause:b.play,ke.iconMat.needsUpdate=!0),$e=!0),Ce!==Fe&&(Fe=Ce,qe&&(qe.iconMat.map=Ce?b.loop_on:b.loop_off,qe.iconMat.needsUpdate=!0),$e=!0),$e&&($e=!1,ke&&(Z.copy(x).multiplyScalar(Te?1.15:.72),E.setColorAt(ke.idx,Z)),We&&E.setColorAt(We.idx,x),qe&&(Z.setHex(Ce?4120744:7033497),E.setColorAt(qe.idx,Z)),E.instanceColor&&(E.instanceColor.needsUpdate=!0));let ut=!1;for(const xe of p.values())if(xe.pressDepth>.001){xe.pressDepth=tt(xe.pressDepth,0,18,q);const st=xe.pressDepth*.018;xe.group.position.y=xe.baseY-st,L.position.set(xe.cfg.x,xe.baseY+v*.5-.01-st,H),L.rotation.set(0,0,0),L.scale.set(xe.cfg.w+.01,.014,xe.cfg.d+.01),L.updateMatrix(),U.setMatrixAt(xe.idx,L.matrix),ut=!0}ut&&(U.instanceMatrix.needsUpdate=!0);const pt=Pt(Se,0,1);if(Math.abs(pt-yt)>2e-4){yt=pt;const xe=Math.max(.016,F*pt);R.scale.x=xe/F,R.position.x=Q-F*.5+xe*.5,B.position.x=Q-F*.5+F*pt}he!==bt&&(bt=he,he!=null&&Number.isFinite(he)&&he>0&&he<1?(Y.visible=!0,Y.position.x=Q-F*.5+F*he):Y.visible=!1);const Tt=Pt(Be,0,1),kt=Math.PI*.75-Tt*Math.PI*1.5;Math.abs(ie.rotation.y-kt)>.001&&(ie.rotation.y=tt(ie.rotation.y,kt,16,q));const dt=Math.round(Tt*G);if(Mt||dt!==nt){Mt=!1,nt=dt;for(let xe=0;xe<G;xe++)K.copy(x).multiplyScalar(xe<dt?1:.22),V.setColorAt(xe,K);V.instanceColor&&(V.instanceColor.needsUpdate=!0)}}return{group:o,interactiveMeshes:m,pulseKey:Dt,setAccentColor:Et,scrubFractionFromWorldPoint:Oe,update:Rt}}const mt=28,Ft=.135;function On(){const e=document.createElement("canvas");e.width=128,e.height=128;const o=e.getContext("2d"),n=o.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);n.addColorStop(0,"rgba(255, 255, 255, 0.92)"),n.addColorStop(.42,"rgba(255, 190, 140, 0.42)"),n.addColorStop(1,"rgba(255, 80, 110, 0.0)"),o.fillStyle=n,o.fillRect(0,0,128,128);const t=new ot(e);return t.colorSpace=Ze,t.generateMipmaps=!1,t.minFilter=Ie,t}function Un(){const s=new be;s.name="driftOrbFx";const[e,,o]=S.platter.pos,n=S.platter.vinylTopY,t=new Ue({precision:"highp",transparent:!0,uniforms:{uTime:{value:0},uKick:{value:0},uAlpha:{value:1},uAccentDeep:{value:new re(X.defaultAccentDeep)},uAccent:{value:new re(X.defaultAccent)},uAccentHot:{value:new re(X.defaultAccentHot)}},vertexShader:`
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vObjPos;
      void main() {
        vObjPos = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      ${Ye}
      uniform float uTime;
      uniform float uKick;
      uniform float uAlpha;
      uniform vec3 uAccentDeep;
      uniform vec3 uAccent;
      uniform vec3 uAccentHot;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vObjPos;

      void main() {
        vec3 n = normalize(vNormalW);
        vec3 v = normalize(vViewDir);
        float ndotv = clamp(dot(n, v), 0.0, 1.0);

        // Molten swirling core inside translucent jewel shell
        float swirl = sin(vObjPos.x * 6.0 + uTime * 2.4 + cos(vObjPos.z * 5.0 - uTime * 1.8)) * 0.5 + 0.5;
        float coreMask = safePow(ndotv, 1.35);
        vec3 inner = mix(uAccent, uAccentHot, clamp(swirl * 0.72 + uKick * 0.42, 0.0, 1.0));
        vec3 col = mix(uAccentDeep, inner, coreMask);

        // Bright glass Fresnel rim
        float fresnel = safePow(1.0 - ndotv, 2.6);
        col += mix(uAccentHot, vec3(1.0, 0.96, 1.0), 0.55) * fresnel * (0.95 + uKick * 0.35);

        // Dual studio specular highlights
        vec3 l1 = normalize(vec3(0.45, 0.85, 0.65));
        vec3 l2 = normalize(vec3(-0.7, 0.5, -0.4));
        float s1 = safePow(max(dot(n, normalize(l1 + v)), 0.0), 42.0);
        float s2 = safePow(max(dot(n, normalize(l2 + v)), 0.0), 22.0);
        col += vec3(1.0, 0.98, 1.0) * (s1 * 1.15 + s2 * 0.45);

        float alpha = (0.86 + fresnel * 0.14) * uAlpha;
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}),r=new z(new St(Ft,24,18),t);s.add(r);const f=(mt+1)*2,a=new Float32Array(f*3),d=new Float32Array(f*2),i=[];for(let w=0;w<=mt;w++){const W=w/mt;if(d[w*4]=W,d[w*4+1]=0,d[w*4+2]=W,d[w*4+3]=1,w<mt){const U=w*2;i.push(U,U+1,U+2,U+1,U+3,U+2)}}const u=new oo,g=new je(a,3);g.setUsage(Go),u.setAttribute("position",g),u.setAttribute("uv",new je(d,2)),u.setIndex(i);const P=new Ue({precision:"highp",transparent:!0,depthWrite:!1,blending:et,side:xt,uniforms:{uTime:{value:0},uKick:{value:0},uAlpha:{value:1},uAccent:{value:new re(X.defaultAccent)},uAccentHot:{value:new re(X.defaultAccentHot)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Ye}
      uniform float uTime;
      uniform float uKick;
      uniform float uAlpha;
      uniform vec3 uAccent;
      uniform vec3 uAccentHot;
      varying vec2 vUv;
      void main() {
        float edgeY = sin(vUv.y * 3.14159265);
        float taper = safePow(1.0 - vUv.x, 1.45);
        float vein = sin(vUv.x * 24.0 - uTime * 7.5 + sin(vUv.y * 8.0) * 1.6) * 0.5 + 0.5;
        vec3 col = mix(uAccent, uAccentHot, clamp(vein * 0.78 + (1.0 - vUv.x) * 0.35 + uKick * 0.25, 0.0, 1.0));
        float alpha = edgeY * taper * (0.48 + vein * 0.34 + uKick * 0.2) * uAlpha;
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}),C=new z(u,P);C.frustumCulled=!1,s.add(C);const y=On(),l=new Ae({map:y,color:X.defaultAccentHot,transparent:!0,opacity:.72,depthWrite:!1,blending:et}),c=new z(new Ne(.62,.62),l);c.rotation.x=-Math.PI/2,c.position.y=n+.008,s.add(c);let b=.65,_=1.08,A=0;const m=new ne(e+1.08,n+Ft,o),p=new ne,x=new qt;function M(w,W,U){t.uniforms.uAccent.value.set(w),t.uniforms.uAccentHot.value.set(W),t.uniforms.uAccentDeep.value.set(U),P.uniforms.uAccent.value.set(w),P.uniforms.uAccentHot.value.set(W),l.color.set(W)}function H(w){if(!w){A=Math.min(2.6,A+1.2);return}let U=Math.atan2(w.z-o,w.x-e)-b;for(;U>Math.PI;)U-=Math.PI*2;for(;U<-Math.PI;)U+=Math.PI*2;A=Math.max(-2.2,Math.min(2.8,A+U*1.45))}function v(w,W,{playing:U,kickEnv:$,modeAlpha:E,dissolve:L}){const Z=1-Re.smoothstep(L,0,.45),F=E*Z;s.visible=F>.01&&L<=.55;const Q=U?1.05+$*.72:.42;A*=Math.exp(-3.4*w);const T=Q+A;b+=T*w,_=1.09+Math.sin(W*.7)*.14,_=Math.max(.92,Math.min(1.26,_));const j=m.x,O=m.z,D=e+Math.cos(b)*_,R=o+Math.sin(b)*_,B=1-.14*$,Y=n+Ft*B;m.set(D,Y,R),r.position.copy(m),r.scale.set(1+$*.08,B,1+$*.08);const ue=D-j,le=R-O,ce=Math.hypot(ue,le);ce>1e-5&&(p.set(le/ce,0,-ue/ce),x.setFromAxisAngle(p,ce/Ft),r.quaternion.premultiply(x));const ee=1.15+$*.75;for(let de=0;de<=mt;de++){const N=de/mt,V=b-N*ee,I=_+Math.sin(W*.7-N*.8)*.04,K=(1-N*.86)*(.095+$*.032),ie=e+Math.cos(V)*I,se=o+Math.sin(V)*I,we=Math.cos(V),te=Math.sin(V),ye=n+.015+(1-N)*.025,_e=de*6;a[_e]=ie-we*K,a[_e+1]=ye,a[_e+2]=se-te*K,a[_e+3]=ie+we*K,a[_e+4]=ye,a[_e+5]=se+te*K}g.needsUpdate=!0,c.position.set(D,n+.008,R);const G=1+$*.35;c.scale.set(G,G,1),l.opacity=(.58+$*.32)*F,t.uniforms.uTime.value=W,t.uniforms.uKick.value=$,t.uniforms.uAlpha.value=F,P.uniforms.uTime.value=W,P.uniforms.uKick.value=$,P.uniforms.uAlpha.value=F}function k(){y.dispose(),l.dispose(),t.dispose(),u.dispose(),P.dispose()}return{group:s,setAccentColor:M,nudgeToward:H,getOrbWorldPos:()=>m,update:v,dispose:k}}const Nn=.85,Bn=28;function Wn({sharedRipples:s,pixelRatio:e=1,onModeChange:o}={}){const n=new be;n.name="fxManager";const[t,,r]=S.platter.pos,f=S.platter.vinylTopY,a=Un();n.add(a.group);const d=new So(.74,1.36,64,1);d.rotateX(-Math.PI/2);const i=new Ue({precision:"highp",transparent:!0,depthWrite:!1,blending:et,side:xt,uniforms:{uTime:{value:0},uHasRipples:{value:0},uKick:{value:0},uOpacity:{value:0},uAccent:{value:new re("#e11d48")},uAccentHot:{value:new re("#ff8a3d")},uRipples:s},vertexShader:`
      varying vec3 vWp;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWp = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      ${Ye}
      ${so}
      uniform float uKick;
      uniform float uOpacity;
      uniform vec3 uAccent;
      uniform vec3 uAccentHot;
      varying vec3 vWp;
      void main() {
        vec2 rel = vWp.xz - vec2(${t.toFixed(2)}, ${r.toFixed(2)});
        float r = length(rel);
        float a = atan(rel.y, rel.x);
        float caustic = sin(r * 22.0 - uTime * 3.4 + sin(a * 4.0 + uTime * 1.4) * 1.5) * 0.5 + 0.5;
        float shimmer = safePow(caustic, 2.2);
        float edge = smoothstep(0.74, 0.84, r) * (1.0 - smoothstep(1.24, 1.36, r));
        float glint = sampleVinylGlint(rel, 0.72, 1.38);
        vec3 col = mix(uAccent, uAccentHot, shimmer * 0.75 + 0.15) + vec3(1.0, 0.96, 1.0) * glint * 0.55;
        float alpha = edge * (0.28 + shimmer * 0.36 + uKick * 0.28 + glint * 0.45) * uOpacity;
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}),u=new z(d,i);u.position.set(t,f+.022,r),n.add(u);const g=new Ko;g.moveTo(0,-.085),g.bezierCurveTo(.065,-.055,.072,.035,0,.09),g.bezierCurveTo(-.072,.035,-.065,-.055,0,-.085);const P=new Xo(g,6),C=P.attributes.position;for(let D=0;D<C.count;D++){const R=C.getX(D),B=C.getY(D);C.setZ(D,R*R*5-B*B*2.2)}P.computeVertexNormals();const y=new ve({color:16743840,emissive:14753096,emissiveIntensity:.52,roughness:.38,transparent:!0,opacity:0,side:xt,depthWrite:!1}),l=new Me(P,y,48);n.add(l);const c=new Ue({precision:"highp",transparent:!0,depthWrite:!1,blending:et,side:xt,uniforms:{uTime:{value:0},uMid:{value:0},uOpacity:{value:0},uCyan:{value:new re("#38bdf8")},uPlum:{value:new re("#7c3aed")},uAccent:{value:new re("#e11d48")}},vertexShader:`
      uniform float uTime;
      uniform float uMid;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float arch = sin(uv.x * 3.14159265) * 0.28;
        float wave = sin(uv.x * 8.0 + uTime * 0.85) * 0.10 + cos(uv.x * 13.0 - uTime * 0.6) * 0.05;
        p.y += arch + wave * (0.65 + uMid * 0.55);
        p.z += cos(uv.x * 5.2 - uTime * 0.65) * 0.18;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      ${Ye}
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uCyan;
      uniform vec3 uPlum;
      uniform vec3 uAccent;
      varying vec2 vUv;
      void main() {
        float ex = smoothstep(0.0, 0.12, vUv.x) * (1.0 - smoothstep(0.88, 1.0, vUv.x));
        float ey = smoothstep(0.0, 0.24, vUv.y) * safePow(1.0 - vUv.y, 1.25);
        // Crisp shimmering vertical silk curtains (not a flat spotlight!)
        float fold1 = sin(vUv.x * 18.0 + sin(vUv.y * 4.5 + uTime * 0.6) * 1.3 + uTime * 0.9) * 0.5 + 0.5;
        float fold2 = sin(vUv.x * 31.0 - uTime * 1.2) * 0.5 + 0.5;
        float streaks = safePow(fold1, 2.2) * 0.72 + safePow(fold2, 3.0) * 0.45;
        vec3 lowCol = mix(uCyan, uPlum, smoothstep(0.15, 0.85, vUv.x));
        vec3 col = mix(lowCol, uAccent, smoothstep(0.28, 0.82, vUv.y) * 0.78 + fold2 * 0.18);
        float alpha = ex * ey * (0.18 + streaks * 0.72) * uOpacity;
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}),b=new be;for(let D=0;D<2;D++){const R=new z(new Ne(3.6,1.32,36,8),c);R.position.set(0,1.18+D*.2,-1.62+D*.28),b.add(R)}n.add(b);const _=180,A=new Float32Array(_*3),m=new Float32Array(_),p=new Float32Array(_);for(let D=0;D<_;D++){const R=D*2.39996,B=1.15+D*37%100*.009;A[D*3]=t+Math.cos(R)*B,A[D*3+1]=.14+D*29%100*.017,A[D*3+2]=r+Math.sin(R)*B*.78-.15,m[D]=3.8+D%6*1.4,p[D]=D*.618%1}const x=new oo;x.setAttribute("position",new je(A,3)),x.setAttribute("aSize",new je(m,1)),x.setAttribute("aPhase",new je(p,1));const M=new Ue({precision:"highp",transparent:!0,depthWrite:!1,blending:et,uniforms:{uTime:{value:0},uPixelRatio:{value:e},uMid:{value:0},uOpacity:{value:0},uAccent:{value:new re("#e11d48")}},vertexShader:`
      attribute float aSize;
      attribute float aPhase;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uMid;
      varying float vTw;
      void main() {
        vec3 p = position;
        p.y += sin(uTime * 0.8 + aPhase * 6.28) * 0.06;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float tw = 0.6 + 0.4 * sin(uTime * 2.2 + aPhase * 12.0);
        vTw = tw * (0.85 + uMid * 0.4);
        gl_PointSize = clamp(aSize * uPixelRatio * (4.8 / max(-mv.z, 1.2)), 2.0, 14.0);
      }
    `,fragmentShader:`
      uniform vec3 uAccent;
      uniform float uOpacity;
      varying float vTw;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        if (d > 1.0) discard;
        float core = exp(-d * d * 8.0);
        float rim = exp(-d * d * 2.2) * 0.55;
        vec3 col = mix(uAccent, vec3(1.0, 0.98, 1.0), core);
        gl_FragColor = vec4(col, (core + rim) * vTw * uOpacity);
      }
    `}),H=new Ro(x,M);n.add(H);const v=new Ae({color:14753096,transparent:!0,opacity:0,blending:et,depthWrite:!1}),k=new Me(new _t(1,.016,8,64),v,5);k.position.set(t,f,r),n.add(k);const w=new Float32Array(6);w[0]=1;let W=0,U=!0,$=0;const E=[a.group,u,l,b,H,k];function L(D,{resetAutoTimer:R=!0}={}){return W=(D%Qe.length+Qe.length)%Qe.length,R&&($=0),o?.(Qe[W],U),Qe[W]}function Z(){return U=!U,U&&($=0),o?.(Qe[W],U),U}function F(D,R,B){a.setAccentColor(D,R,B),i.uniforms.uAccent.value.set(D),i.uniforms.uAccentHot.value.set(R),y.color.set(R),y.emissive.set(D),c.uniforms.uAccent.value.set(D),M.uniforms.uAccent.value.set(D),v.color.set(D)}function Q(D){M.uniforms.uPixelRatio.value=D}function T(D,R,{playing:B,mid:Y,kickEnv:ue,dissolve:le,hasRipples:ce=0}){U&&($+=D,$>=Bn&&($=0,L(W+1,{resetAutoTimer:!1})));const ee=1-Re.smoothstep(le,0,.45);for(let G=0;G<6;G++){const de=G===W?1:0;w[G]=tt(w[G],de,1/(Nn*.35),D),w[G]<.01&&de===0&&(w[G]=0),E[G].visible=w[G]>.01&&ee>.01}if(a.update(D,R,{playing:B,kickEnv:ue,modeAlpha:w[0],dissolve:le}),i.uniforms.uTime.value=R,i.uniforms.uHasRipples.value=ce,i.uniforms.uKick.value=ue,i.uniforms.uOpacity.value=w[1]*ee,y.opacity=w[2]*.85*ee,l.visible){for(let G=0;G<48;G++){const de=G/48*Math.PI*2+R*.38,N=1.44+G%4*.09,V=.22+(R*.16+G*.11)%1*.5;J.position.set(t+Math.cos(de)*N,V,r+Math.sin(de)*N),J.rotation.set(R*1.1+G,de,Math.sin(R*1.5+G)*.8);const I=.72+G%3*.18+ue*.2;J.scale.set(I,I,I),J.updateMatrix(),l.setMatrixAt(G,J.matrix)}l.instanceMatrix.needsUpdate=!0}if(c.uniforms.uTime.value=R,c.uniforms.uMid.value=Y,c.uniforms.uOpacity.value=w[3]*ee,M.uniforms.uTime.value=R,M.uniforms.uMid.value=Y,M.uniforms.uOpacity.value=w[4]*ee,v.opacity=w[5]*(.45+ue*.35)*ee,k.visible){for(let G=0;G<5;G++){const de=(R*(.55+ue*.35)+G*.2)%1,N=1.38+de*.47;J.position.set(0,.04+de*.3,0),J.rotation.set(Math.PI*.5,0,0),J.scale.set(N,N,Math.max(.25,1-de*.7)),J.updateMatrix(),k.setMatrixAt(G,J.matrix)}k.instanceMatrix.needsUpdate=!0}}function j(){a.dispose(),d.dispose(),i.dispose(),P.dispose(),y.dispose(),c.dispose(),x.dispose(),M.dispose(),v.dispose()}function O(D){for(let R=0;R<E.length;R++)E[R].visible=D}return{group:n,driftOrbFx:a,setModeIndex:L,toggleAutoCycle:Z,setAccentColor:F,setAllModesVisibleForWarmup:O,nudgeOrb:a.nudgeToward,getOrbWorldPos:a.getOrbWorldPos,getDriftActiveWeight:()=>w[0],getActiveModeIndex:()=>W,getActiveMode:()=>Qe[W],isAutoCycle:()=>U,updatePixelRatio:Q,update:T,dispose:j}}const ct={vinyl:9e3,chassis:6500,moon:3e3,roses:2500,shelf:3e3},vt=ct.vinyl+ct.chassis+ct.moon+ct.roses+ct.shelf;function Hn(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function jn({initialCoverTex:s,sharedRipples:e,pixelRatio:o=1}){const n=Hn(20270116),t=new Float32Array(vt*3),r=new Float32Array(vt*3),f=new Float32Array(vt*2),a=new Float32Array(vt),d=new Float32Array(vt),i=new re;let u=0;const g=(N,V,I,K,ie,se=0,we=0)=>{const te=u*3;t[te]=N,t[te+1]=V,t[te+2]=I,i.setHex(K),r[te]=i.r,r[te+1]=i.g,r[te+2]=i.b,f[u*2]=se,f[u*2+1]=we,a[u]=ie,d[u]=n(),u++},[P,C,y]=S.platter.pos;for(let N=0;N<ct.vinyl;N++){const V=Math.sqrt(n())*S.platter.radius,I=n()*Math.PI*2,K=Math.cos(I)*V,ie=Math.sin(I)*V,se=V<=S.platter.coverOuterR&&V>=S.platter.coverInnerR,we=.5+K/(S.platter.coverOuterR*2),te=.5-ie/(S.platter.coverOuterR*2);g(K,C+.06,ie,se?16777215:3877464,se?1:1.5,we,te)}const[l,c,b]=S.plinth.pos,[_,A,m]=S.plinth.size;for(let N=0;N<4200;N++){const V=n();let I=l+(n()-.5)*_,K=c+(n()-.5)*A,ie=b+(n()-.5)*m;V<.55?K=c+A*.5+.02:V<.8?ie=b+m*.5:I=l+(n()>.5?_*.5:-_*.5);const se=n()<.16?X.brass:n()<.55?X.plinthDark:X.deskGrain;g(I,K,ie,se,0)}const[p,x,M]=S.console.pos,[H,v,k]=S.console.size,w=Math.cos(S.console.tiltRad),W=Math.sin(S.console.tiltRad);for(let N=0;N<2300;N++){const V=(n()-.5)*H,I=v*.5+(n()<.3?.03:0),K=(n()-.5)*k,ie=x+I*w-K*W,se=M+I*W+K*w,we=n()<.25?X.brass:X.keyBevel;g(p+V,ie,se,we,0)}const[U,$,E]=S.moonLamp.pos,L=S.moonLamp.radius;for(let N=0;N<ct.moon;N++){const V=n()*2-1,I=n()*Math.PI*2,K=Math.sqrt(Math.max(0,1-V*V));g(U+K*Math.cos(I)*L,$+V*L,E+K*Math.sin(I)*L,n()<.32?14211824:10395328,2)}const Z=1.92,F=-.58;for(let N=0;N<1100;N++){const V=n()*.38,I=.14+V*.18,K=n()*Math.PI*2;g(Z+Math.cos(K)*I,V,F+Math.sin(K)*I,X.terracotta,3)}for(let N=0;N<1400;N++){const V=Math.pow(n(),.65)*.22,I=n()*Math.PI*2,K=.52+(n()-.35)*.2;g(Z+Math.cos(I)*V,K,F+Math.sin(I)*V,N%3===0?X.roseEmissive:X.roseCrimson,3)}const[Q,T,j]=S.shelf.pos,[O,D,R]=S.shelf.size;for(let N=0;N<800;N++)g(Q+(n()-.5)*O,T+(n()-.5)*D,j+(n()-.5)*R,X.deskGrain,4);for(let N=0;N<2200;N++){const V=N%S.shelf.spineCount,I=V/(S.shelf.spineCount-1),K=-3.44*.5+I*S.shelf.spineSpanX+(n()-.5)*.08,ie=T+D*.5+n()*.84,se=j+(n()-.5)*.38,we=N%19===0?X.spineFoil:X.spines[V%X.spines.length];g(K,ie,se,we,4)}const B=new oo;B.setAttribute("position",new je(t,3)),B.setAttribute("aColor",new je(r,3)),B.setAttribute("aUv",new je(f,2)),B.setAttribute("aGroup",new je(a,1)),B.setAttribute("aSeed",new je(d,1));const Y=new Ue({precision:"highp",uniforms:{uTime:{value:0},uHasRipples:{value:0},uDissolve:{value:0},uVinylAngle:{value:0},uBass:{value:0},uMid:{value:0},uPixelRatio:{value:o},uCoverTex:{value:s},uAccent:{value:new re(X.defaultAccent)},uRipples:e},vertexShader:`
      ${Ye}
      ${so}
      attribute vec3 aColor;
      attribute vec2 aUv;
      attribute float aGroup;
      attribute float aSeed;
      uniform float uDissolve;
      uniform float uVinylAngle;
      uniform float uBass;
      uniform float uMid;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying vec2 vUv;
      varying float vIsCover;
      varying float vAlpha;

      void main() {
        vec3 p = position;
        float isVinyl = step(0.8, aGroup) * (1.0 - step(1.8, aGroup));
        vIsCover = step(0.8, aGroup) * (1.0 - step(1.2, aGroup));

        if (isVinyl > 0.5) {
          float s = sin(uVinylAngle);
          float c = cos(uVinylAngle);
          vec2 rot = vec2(p.x * c - p.z * s, p.x * s + p.z * c);
          p.x = rot.x + ${P.toFixed(2)};
          p.z = rot.y + ${y.toFixed(2)};
        }

        // Gentle 3D swirl morph + bass breathing
        float swirl = (1.0 - uDissolve) * 1.45;
        float ang = aSeed * 6.283185 + uTime * 0.55;
        p.x += sin(ang + p.y * 2.1) * (0.014 + uMid * 0.016 + swirl * 0.30);
        p.y += cos(ang * 1.3 + p.x * 1.8) * (0.016 + uBass * 0.025 + swirl * 0.24);
        p.z += sin(ang * 0.8 + p.x * 2.4) * (0.012 + swirl * 0.20);

        // Vinyl-only touch ripple scatter clipped strictly inside platter radius
        vec2 rel = p.xz - vec2(${P.toFixed(2)}, ${y.toFixed(2)});
        float glint = sampleVinylGlint(rel, 0.0, 1.38);
        p.y += glint * 0.14;
        p.x += sin(aSeed * 43.0) * glint * 0.05;
        p.z += cos(aSeed * 37.0) * glint * 0.05;

        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float depth = max(-mv.z, 1.2);
        gl_PointSize = clamp((3.0 + aSeed * 2.2 + glint * 1.8 + uBass * 0.8) * uPixelRatio * (4.8 / depth), 1.6, 12.0);

        vColor = aColor * (1.28 + glint * 0.45);
        vUv = aUv;
        vAlpha = smoothstep(0.02, 0.25, uDissolve);
      }
    `,fragmentShader:`
      uniform sampler2D uCoverTex;
      uniform vec3 uAccent;
      varying vec3 vColor;
      varying vec2 vUv;
      varying float vIsCover;
      varying float vAlpha;

      void main() {
        if (vAlpha < 0.01) discard;
        float d = length(gl_PointCoord - 0.5) * 2.0;
        if (d > 1.0) discard;
        float soft = exp(-d * d * 3.8);
        vec3 col = vIsCover > 0.5
          ? texture2D(uCoverTex, clamp(vUv, 0.0, 1.0)).rgb * 1.18
          : mix(vColor, uAccent, 0.08);
        gl_FragColor = vec4(col, soft * vAlpha * 0.94);
      }
    `,transparent:!0,depthWrite:!1,blending:et}),ue=new Ro(B,Y);ue.frustumCulled=!1,ue.visible=!1;function le(N){N&&(Y.uniforms.uCoverTex.value=N)}function ce(N){Y.uniforms.uAccent.value.set(N)}function ee(N){Y.uniforms.uPixelRatio.value=N}function G(N,V,I,K,ie,se=0){ue.visible=V>.01,Y.uniforms.uTime.value=N,Y.uniforms.uHasRipples.value=se,Y.uniforms.uDissolve.value=V,Y.uniforms.uVinylAngle.value=I,Y.uniforms.uBass.value=K,Y.uniforms.uMid.value=ie}function de(){B.dispose(),Y.dispose()}return{points:ue,pointCount:vt,setCoverTexture:le,setAccentColor:ce,updatePixelRatio:ee,update:G,dispose:de}}const Xt=" .:-=+*#%@";function Yn(){const e=document.createElement("canvas");e.width=Xt.length*8,e.height=8;const o=e.getContext("2d",{alpha:!1});o.fillStyle="#000000",o.fillRect(0,0,e.width,e.height),o.fillStyle="#ffffff",o.font="bold 8px monospace",o.textAlign="center",o.textBaseline="middle";for(let t=0;t<Xt.length;t++)o.fillText(Xt[t],t*8+8/2,8/2+.5);const n=new ot(e);return n.minFilter=go,n.magFilter=go,n.generateMipmaps=!1,n}function Vn({width:s,height:e,isMobile:o}){const n=o?.5:.75,t=o?7:8;let r=2,f=2;const a=new Do(2,2,{samples:0,stencilBuffer:!1,depthBuffer:!0,minFilter:Ie,magFilter:Ie}),d=Yn(),i=new to,u=new Eo(-1,1,1,-1,0,1),g=new Ue({precision:"highp",uniforms:{tScene:{value:a.texture},tAtlas:{value:d},uResolution:{value:new Le(Math.max(2,s),Math.max(2,e))},uCellSize:{value:t},uBgColor:{value:new re("#120a24")}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      ${Ye}
      uniform sampler2D tScene;
      uniform sampler2D tAtlas;
      uniform vec2 uResolution;
      uniform float uCellSize;
      uniform vec3 uBgColor;
      varying vec2 vUv;

      void main() {
        vec2 cells = max(vec2(1.0), floor(uResolution / uCellSize));
        vec2 cellIdx = floor(vUv * cells);
        vec2 cellUv = fract(vUv * cells);
        vec2 sampleUv = (cellIdx + 0.5) / cells;

        vec3 col = texture2D(tScene, sampleUv).rgb;
        float luma = dot(col, vec3(0.299, 0.587, 0.114));
        float boosted = safePow(luma, 0.66) * 1.32;
        float glyphIdx = floor(clamp(boosted, 0.0, 0.999) * 10.0);
        float atlasU = (glyphIdx + cellUv.x) / 10.0;
        float mask = texture2D(tAtlas, vec2(atlasU, cellUv.y)).r;

        vec3 tint = clamp(vec3(
          safePow(col.r, 0.74),
          safePow(col.g, 0.74),
          safePow(col.b, 0.74)
        ) * 1.44, 0.0, 1.0);
        vec3 outCol = mix(uBgColor, tint, mask);
        gl_FragColor = vec4(outCol, 1.0);
      }
    `,depthWrite:!1,depthTest:!1}),P=new z(new Ne(2,2),g);i.add(P);function C(b,_){const A=Math.max(2,Math.floor(b)),m=Math.max(2,Math.floor(_)),p=Math.max(2,Math.floor(A*n)),x=Math.max(2,Math.floor(m*n));(Math.abs(p-r)>=2||Math.abs(x-f)>=2)&&(r=p,f=x,a.setSize(r,f)),g.uniforms.uResolution.value.set(A,m)}C(s,e);function y(b){const _=b.getRenderTarget();b.setRenderTarget(null);const A=b.getContext();A.colorMask(!1,!1,!1,!1),b.render(i,u),A.colorMask(!0,!0,!0,!0),b.setRenderTarget(_)}function l(b,_,A){b.setRenderTarget(a),b.clear(),b.render(_,A),b.setRenderTarget(null),b.render(i,u)}function c(){a.dispose(),d.dispose(),P.geometry.dispose(),g.dispose()}return{rtScale:n,rtSamples:a.samples,cellSize:t,getRtSize:()=>[r,f],precompile:y,resize:C,render:l,dispose:c}}const Co=8,Zt=[1.84,0,-.45];function Gn(){const s=document.createElement("canvas");s.width=4,s.height=128;const e=s.getContext("2d"),o=e.createLinearGradient(0,0,0,128);o.addColorStop(0,"rgba(18, 10, 36, 0.0)"),o.addColorStop(.28,"rgba(18, 10, 36, 0.88)"),o.addColorStop(1,"rgba(18, 10, 36, 1.0)"),e.fillStyle=o,e.fillRect(0,0,4,128);const n=new ot(s);return n.colorSpace=Ze,n.generateMipmaps=!1,n.minFilter=Ie,n}function Kn({walnutTex:s,brassTex:e}){const o=new be;o.name="shelfAndSpines";const[n,t,r]=S.shelf.pos,[f,a,d]=S.shelf.size,i=new ve({map:s,color:16777215,roughness:.44,metalness:.08}),u=new z(new ae(f,a,d),i);u.position.set(n,t,r),o.add(u);const g=new ve({map:e,color:X.brass,roughness:.28,metalness:.82}),P=new z(new ae(f+.02,.018,.022),g);P.position.set(n,t+a*.5+.004,r+d*.5),o.add(P);const C=S.shelf.spineCount,y=S.shelf.spineSpanX,l=.78,c=new ae(.086,l,.36),b=new ae(.048,.026,.012),_=new ve({color:16777215,roughness:.62,metalness:.08}),A=new Ae({color:X.spineFoil}),m=new Me(c,_,C),p=[];for(let w=0;w<C;w++)(w%2===0||w%5===0)&&p.push(w);const x=new Me(b,A,p.length),M=new Xe,H=new re,v=t+a*.5;let k=0;for(let w=0;w<C;w++){const W=w/(C-1),U=-y*.5+W*y,$=.9+w*37%10*.016,E=w===13||w===24?.065:w===6?-.045:0,L=r-.04+(w%3-1)*.018;M.position.set(U,v+l*$*.5,L),M.rotation.set(0,0,E),M.scale.set(1,$,1),M.updateMatrix(),m.setMatrixAt(w,M.matrix),m.setColorAt(w,H.setHex(X.spines[w%X.spines.length])),(w%2===0||w%5===0)&&(M.position.set(U,v+l*$*(.24+w%3*.24),r+.145+(w%3-1)*.018),M.rotation.set(0,0,E),M.scale.set(1,1,1),M.updateMatrix(),x.setMatrixAt(k++,M.matrix))}return m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),x.instanceMatrix.needsUpdate=!0,o.add(m,x),o}function Xn(){const s=new be;s.name="crimsonRoses",s.position.set(Zt[0],Zt[1],Zt[2]);const e=new ve({color:X.terracotta,roughness:.68,metalness:.06}),o=new z(new De(.16,.125,.34,20),e);o.position.y=.17,s.add(o);const n=new z(new _t(.16,.022,10,20),e);n.rotation.x=Math.PI/2,n.position.y=.34,s.add(n);const t=new z(new _o(.15,16),new ve({color:1444888,roughness:.95}));t.rotation.x=-Math.PI/2,t.position.y=.325,s.add(t);const r=new ve({color:X.roseStem,roughness:.65}),f=new St(.055,8,6);f.scale(1.6,.28,.75);const a=new ve({color:X.roseCrimson,emissive:X.roseEmissive,emissiveIntensity:.18,roughness:.52,side:xt}),d=new ve({color:X.roseDeep,emissive:X.roseEmissive,emissiveIntensity:.14,roughness:.48,side:xt}),i=new St(.058,10,8,0,Math.PI*1.15,.1,Math.PI*.68),u=[{x:0,y:.56,z:.02,s:1.12},{x:-.1,y:.48,z:.08,s:.96},{x:.1,y:.5,z:-.05,s:.94},{x:-.04,y:.46,z:-.1,s:.88}],g=new Me(new De(.011,.014,1,8),r,u.length),P=new Me(f,r,u.length),C=new Me(i,a,u.length*6),y=new Me(i,d,u.length*5),l=new Xe,c=new Xe,b=new Xe;let _=0,A=0;return u.forEach((m,p)=>{const x=m.y-.3;l.position.set(m.x*.6,.3+x*.5,m.z*.6),l.rotation.set(m.z*1.1,0,-m.x*1.2),l.scale.set(1,x,1),l.updateMatrix(),g.setMatrixAt(p,l.matrix),l.position.set(m.x*1.35+(p%2===0?.04:-.04),.38+p*.025,m.z*1.25),l.rotation.set(.3,p*1.4,p%2===0?-.45:.45),l.scale.set(1,1,1),l.updateMatrix(),P.setMatrixAt(p,l.matrix),c.position.set(m.x,m.y,m.z),c.rotation.set(0,0,0),c.scale.setScalar(m.s),c.updateMatrix();for(let M=0;M<2;M++){const H=M===0?6:5;for(let v=0;v<H;v++){const k=v/H*Math.PI*2+M*.55;b.rotation.set(M===0?.48:.25,k,.15),b.position.set(Math.cos(k)*(M===0?.036:.016),M*.018,Math.sin(k)*(M===0?.036:.016)),b.scale.set(1,1,1),b.updateMatrix(),l.matrix.multiplyMatrices(c.matrix,b.matrix),M===0?C.setMatrixAt(_++,l.matrix):y.setMatrixAt(A++,l.matrix)}}}),g.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,s.add(g,P,C,y),s}function Zn({brassTex:s,clockTexture:e}){const o=new be;o.name="liveBrassClock";const[n,t,r]=S.clock.pos,[f,a,d]=S.clock.size;o.position.set(n,t,r);const i=new ve({color:1445414,roughness:.34,metalness:.42}),u=new ve({map:s,color:X.brass,roughness:.24,metalness:.85}),g=new z(new ae(f,a,d),i);o.add(g);const P=.026,C=new Me(new ae(1,1,1),u,4),y=new Xe;y.position.set(0,a*.5+P*.35,0),y.scale.set(f+.04,P,d+.02),y.updateMatrix(),C.setMatrixAt(0,y.matrix),y.position.set(0,-a*.5-P*.35,0),y.updateMatrix(),C.setMatrixAt(1,y.matrix),y.position.set(-f*.5-P*.35,0,0),y.scale.set(P,a+P*1.4,d+.02),y.updateMatrix(),C.setMatrixAt(2,y.matrix),y.position.set(f*.5+P*.35,0,0),y.updateMatrix(),C.setMatrixAt(3,y.matrix),C.instanceMatrix.needsUpdate=!0,o.add(C);const l=new Ae({map:e,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),c=new z(new Ne(f-.02,a-.02),l);return c.position.z=d*.5+.008,c.renderOrder=2,o.add(c),{clockGroup:o,liveClockMesh:c}}function $n({container:s,isMobile:e,initialCoverTex:o,allCoverTextures:n=[],onControlKey:t,onVolumeChange:r,onScrubStart:f,onScrubMove:a,onScrubCommit:d,onPauseAudio:i,onFxStateChange:u,onCameraMoved:g,getFrameState:P}){const C=Math.max(s.clientWidth||window.innerWidth,1),y=Math.max(s.clientHeight||window.innerHeight,1),l=document.createElement("canvas");l.style.width="100%",l.style.height="100%",l.style.display="block",l.style.touchAction="none",l.style.overscrollBehavior="none",s.appendChild(l);const c=new Zo({canvas:l,antialias:!0,alpha:!1,depth:!0,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"}),b=e?Ct.mobileDprCap:Ct.desktopDprCap;let _=Math.min(window.devicePixelRatio||1,b);c.setPixelRatio(_),c.setSize(C,y,!1),c.setClearColor(X.bgDeep,1),c.toneMapping=$o,c.outputColorSpace=Ze,c.shadowMap.enabled=!1;const A=Math.min(Ct.maxTextureAnisotropy,c.capabilities.getMaxAnisotropy()),m=new to;m.background=new re(X.bgDeep),m.fog=new qo(X.bgDeep,.045);const p=new Qo(38,C/y,.1,60),x=new ne,M=new ne,H=[];for(let h=0;h<Co;h++)H.push(new on(0,0,0,-999));const v={value:H};let k=0,w=0,W=-1;const U=Mo({repeatX:5,repeatY:5,anisotropy:A}),$=Mo({repeatX:1,repeatY:1,anisotropy:A}),E=An({anisotropy:A}),L=Gn(),Z=_n({anisotropy:A}),F=new be;F.name="solidStudioGroup",m.add(F);const Q=new Ne(16,12);Q.rotateX(-Math.PI/2);const T=new ve({map:U,color:16777215,roughness:.42,metalness:.08}),j=new z(Q,T);j.position.set(0,0,3.2),F.add(j);const O=new Ae({map:L,transparent:!0,depthWrite:!1}),D=new z(new Ne(16,4.6),O);D.rotation.x=-Math.PI/2,D.position.set(0,.004,1.9+2.3),D.renderOrder=1,F.add(D);const R=Sn(),B=new z(new Ne(15.2,5.2),R);B.position.set(S.wall.pos[0],S.wall.pos[1],S.wall.pos[2]),F.add(B);const Y=X.lights;m.add(new Jo(Y.hemiSky,Y.hemiGround,Y.hemiIntensity));const ue=new en(Y.key,Y.keyIntensity);ue.position.set(2.4,6.2,3.4),m.add(ue);const le=new xo(Y.moon,Y.moonIntensity,Y.moonDistance,Y.moonDecay);le.position.set(...S.moonLamp.pos),m.add(le);const ce=new xo(Y.tube,Y.tubeIntensity,Y.tubeDistance,Y.tubeDecay);ce.position.set(S.preamp.pos[0],.88,S.preamp.pos[2]+.22),m.add(ce);const ee=Rn({walnutTex:$,brassTex:E,initialCoverTex:o,sharedRipples:v});F.add(ee.group);const G=kn({brassTex:E});F.add(G.group);const de=Ln({brassTex:E,anisotropy:A});F.add(de.group);const N=zn({brassTex:E,renderer:c});F.add(N.group);const V=Kn({walnutTex:$,brassTex:E});F.add(V);const I=Xn();F.add(I);const{clockGroup:K,liveClockMesh:ie}=Zn({brassTex:E,clockTexture:Z.texture});m.add(K);const se=Fn({brassTex:E,anisotropy:A});m.add(se.group);const we=new z(new ae(S.plinth.size[0],.2,.44),new ve({color:X.plinthDark,roughness:.4,metalness:.14}));we.position.set(0,.1,1.34),F.add(we);const te=Wn({sharedRipples:v,pixelRatio:_,onModeChange:u});m.add(te.group);const ye=jn({initialCoverTex:o,sharedRipples:v,pixelRatio:_});m.add(ye.points);const _e=Vn({width:C,height:y,isMobile:e}),ge=new un(p,l);ge.enableDamping=Ke.enableDamping,ge.dampingFactor=Ke.dampingFactor,ge.enablePan=Ke.enablePan,ge.minPolarAngle=Ke.minPolarAngle,ge.maxPolarAngle=Ke.maxPolarAngle,ge.minAzimuthAngle=Ke.minAzimuthAngle,ge.maxAzimuthAngle=Ke.maxAzimuthAngle,ge.touches={ONE:Je.ROTATE,TWO:Je.DOLLY_PAN},bo(p,ge,C,y,1,x,M);for(let h=0;h<n.length;h++)n[h]&&c.initTexture(n[h]);function Ve(){const h=ye.points.visible,oe=c.getContext();ye.points.visible=!0,te.setAllModesVisibleForWarmup(!0),c.setRenderTarget(null),oe.colorMask(!1,!1,!1,!1),c.render(m,p),oe.colorMask(!0,!0,!0,!0),ye.points.visible=h,te.setAllModesVisibleForWarmup(!1),te.driftOrbFx.group.visible=!0,_e.precompile(c),c.clear()}Ve();let ze=!1,Fe=0;const nt=new ne,yt=new ne;function bt(){ze=!1}ge.addEventListener("start",bt);function Mt(){nt.copy(p.position),yt.copy(ge.target),Fe=0,ze=!0}const $e=new ne,Dt=new ne;function Et(){const h=p.position.distanceTo(x);$e.subVectors(x,M).normalize(),Dt.subVectors(p.position,ge.target).normalize();const oe=Re.radToDeg(Math.acos(Pt($e.dot(Dt),-1,1)));return h<=.2&&oe<=3}let Oe=0;const[Rt,,q]=S.platter.pos;function Te(h){if(!h)return!1;const oe=h.x-Rt,fe=h.z-q;return Math.hypot(oe,fe)>S.platter.radius?!1:(H[k].set(oe,0,fe,Oe),k=(k+1)%Co,w+=1,W=Oe+1.85,te.nudgeOrb(h),!0)}const Ce=new tn,Be=new Map;let Se=null,he=null,ke=!1;const We=new Po().setFromNormalAndCoplanarPoint(new ne(0,Math.cos(S.console.tiltRad),Math.sin(S.console.tiltRad)),new ne(0,S.console.pos[1]+.14,S.console.pos[2])),qe=new ne;function ut(h,oe,fe){const pe=l.getBoundingClientRect();if(pe.width<=0||pe.height<=0)return null;ft.x=(h-pe.left)/pe.width*2-1,ft.y=-((oe-pe.top)/pe.height)*2+1,Ce.setFromCamera(ft,p);const He=Ce.intersectObjects(fe,!1);return He.length>0?He[0]:null}function pt(h,oe){const fe=ut(h,oe,ee.vinylHitTargets);return fe&&Math.hypot(fe.point.x-Rt,fe.point.z-q)<=S.platter.radius?fe.point.clone():null}function Tt(h){h&&(h.type==="fader"&&d?.(),l.releasePointerCapture?.(h.pointerId))}function kt(h){h&&(h.type==="button"&&h.keyId?t?.(h.keyId):h.type==="fader"&&d?.(),l.releasePointerCapture?.(h.pointerId))}function dt(h){if(bt(),Be.set(h.pointerId,{x:h.clientX,y:h.clientY}),Be.size>=2){he&&(Tt(he),he=null),Se=null,ge.enabled=!0;return}const oe=ut(h.clientX,h.clientY,se.interactiveMeshes);if(oe){const{controlType:pe,keyId:He}=oe.object.userData||{};if(pe==="button"||pe==="fader"||pe==="knob"){if(ge.enabled=!1,h.stopPropagation(),l.setPointerCapture?.(h.pointerId),pe==="button"&&He)he={type:"button",keyId:He,pointerId:h.pointerId},se.pulseKey(He);else if(pe==="fader")he={type:"fader",pointerId:h.pointerId},f?.(se.scrubFractionFromWorldPoint(oe.point));else if(pe==="knob"){const It=P?.();he={type:"knob",pointerId:h.pointerId,startX:h.clientX,startY:h.clientY,startVol:It?.volume??.85}}return}}const fe=pt(h.clientX,h.clientY);Se={id:h.pointerId,x:h.clientX,y:h.clientY,t:performance.now(),hitVinylPoint:fe}}function xe(h){if(Se&&h.pointerId===Se.id&&Math.hypot(h.clientX-Se.x,h.clientY-Se.y)>=8&&(Se=null),he&&he.pointerId===h.pointerId){if(he.type==="fader"){const oe=ut(h.clientX,h.clientY,se.interactiveMeshes);if(oe&&oe.object.userData?.controlType==="fader")a?.(se.scrubFractionFromWorldPoint(oe.point));else{const fe=l.getBoundingClientRect();ft.x=(h.clientX-fe.left)/fe.width*2-1,ft.y=-((h.clientY-fe.top)/fe.height)*2+1,Ce.setFromCamera(ft,p),Ce.ray.intersectPlane(We,qe)&&a?.(se.scrubFractionFromWorldPoint(qe))}}else if(he.type==="knob"){const oe=h.clientX-he.startX,fe=he.startY-h.clientY;r?.(Pt(he.startVol+(oe*.0045+fe*.006),0,1))}}}function st(h){Be.delete(h.pointerId),Se&&h.pointerId===Se.id&&h.type==="pointerup"&&performance.now()-Se.t<250&&Se.hitVinylPoint&&Te(Se.hitVinylPoint),Se?.id===h.pointerId&&(Se=null),he&&(h.pointerId===he.pointerId||Be.size===0)&&(h.type==="pointerup"?kt(he):Tt(he),he=null,ge.enabled=!0)}l.addEventListener("pointerdown",dt,{capture:!0}),l.addEventListener("pointermove",xe,{capture:!0}),l.addEventListener("pointerup",st,{capture:!0}),l.addEventListener("pointercancel",st,{capture:!0});function Io(h){h&&(te.setAccentColor(h.accent,h.accentHot,h.accentDeep),ee.setAccentColor(h.accent,h.accentHot),se.setAccentColor(h.accent),N.setRimColor(h.accentHot),R.uniforms.uAccentColor.value.set(h.accent),ye.setAccentColor(h.accent))}let ht="studio",Ge=0;function zo(h){return ht=h==="particles"||h==="ascii"?h:"studio",ht}function io(){const h=Math.max(s.clientWidth||window.innerWidth,1),oe=Math.max(s.clientHeight||window.innerHeight,1);_=Math.min(window.devicePixelRatio||1,b),c.setPixelRatio(_),c.setSize(h,oe,!1),te.updatePixelRatio(_),ye.updatePixelRatio(_),_e.resize(h,oe),ke?(p.aspect=h/oe,p.updateProjectionMatrix()):bo(p,ge,h,oe,1,x,M)}window.addEventListener("resize",io);let Lt=!1;function ao(h){h.preventDefault(),Lt=!0}function ro(){Lt=!1,N.rebake(c),Z.forceRedraw(),de.forceRedraw();for(let h=0;h<n.length;h++)n[h]&&c.initTexture(n[h]);Ve(),Ht()}l.addEventListener("webglcontextlost",ao,!1),l.addEventListener("webglcontextrestored",ro,!1);const lo=new ne,co=new ne,Nt=new Qt;function Fo(){const h=(oe,fe,pe)=>(lo.set(oe,fe,pe).project(p),(1-lo.y)*.5*100);return co.copy(p.position).sub(ge.target),Nt.setFromVector3(co),{polarDeg:Re.radToDeg(Nt.phi),azimuthDeg:Re.radToDeg(Nt.theta),clockCenterYPercent:h(0,S.clock.pos[1],S.clock.pos[2]),plinthFrontYPercent:h(0,.22,1.34),consoleFrontYPercent:h(0,.02,1.88),consoleTopYPercent:h(0,.3,1.4),camDistFromHero:p.position.distanceTo(x)}}const uo=1e3/(e?Ct.targetFpsMobile:Ct.targetFpsDesktop);let it=0,At=!1,at=0,po=0,rt=0;function ho(h,oe){if(Oe+=h,po+=1,ze){Fe+=h;const mo=Math.min(1,Fe/.52),vo=1-Math.pow(1-mo,3);p.position.lerpVectors(nt,x,vo),ge.target.lerpVectors(yt,M,vo),mo>=1&&(ze=!1)}ge.update();const fe=!Et();fe!==ke&&(ke=fe,g?.(fe));const pe=P?.(oe)??{playing:!1,loop:!1,volume:.85,progress:0,dropFraction:null,bass:0,mid:.08},He=Math.max(0,Math.min(1,(pe.bass-.55)/.37)),It=He*He*(3-2*He);rt=It>rt?rt+(It-rt)*Math.min(1,h*20):rt*Math.exp(-6*h);const jt=ht==="particles"?1:0;Ge=tt(Ge,jt,6,h),Math.abs(Ge-jt)<.015&&(Ge=jt),F.visible=Ge<.94;const Yt=Ge<=.55;K.visible=Yt,ie.visible=Yt,Z.update(Date.now(),Yt&&!document.hidden),R.uniforms.uBass.value=pe.bass,R.uniforms.uTime.value=Oe,N.update(h,Oe,pe.bass),de.update(h,Oe,oe,pe),G.update(h,pe),se.update(h,pe);const Vt=Oe<=W?1:0;te.update(h,Oe,{playing:pe.playing,mid:pe.mid,kickEnv:rt,dissolve:Ge,hasRipples:Vt}),ee.update(h,Oe,{playing:pe.playing,bass:pe.bass,kickEnv:rt,orbPos:te.getOrbWorldPos(),driftActive:te.getDriftActiveWeight(),hasRipples:Vt}),ye.update(Oe,Ge,ee.getVinylAngle(),pe.bass,pe.mid,Vt),ht==="ascii"?_e.render(c,m,p):c.render(m,p)}function Bt(h){if(At){it=0;return}if(it=requestAnimationFrame(Bt),document.hidden||Lt)return;if(at===0){at=h,ho(.016,h);return}if(e&&h-at<33.33-1.5||!e&&h-at<uo-1.5)return;const oe=(h-at)/1e3;at=h;const fe=Math.min(Math.max(oe,.001),.05);ho(fe,h)}function Wt(){At=!0,it&&(cancelAnimationFrame(it),it=0)}function Ht(){At&&(At=!1,at=0,it=requestAnimationFrame(Bt))}window.__youFmPause=()=>{Wt(),i?.()};function fo(){document.hidden?window.__youFmPause():Ht()}document.addEventListener("visibilitychange",fo),it=requestAnimationFrame(Bt);function Oo(){Wt(),ge.dispose(),window.removeEventListener("resize",io),document.removeEventListener("visibilitychange",fo),l.removeEventListener("pointerdown",dt,{capture:!0}),l.removeEventListener("pointermove",xe,{capture:!0}),l.removeEventListener("pointerup",st,{capture:!0}),l.removeEventListener("pointercancel",st,{capture:!0}),l.removeEventListener("webglcontextlost",ao),l.removeEventListener("webglcontextrestored",ro),te.dispose(),N.dispose(),de.dispose(),ye.dispose(),_e.dispose(),U.dispose(),$.dispose(),E.dispose(),L.dispose(),Z.dispose(),c.dispose(),l.remove()}return{setRenderMode:zo,getRenderMode:()=>ht,setFxModeIndex:te.setModeIndex,toggleAutoCycle:te.toggleAutoCycle,isAutoCycle:te.isAutoCycle,getFxMode:te.getActiveMode,getFxModeIndex:te.getActiveModeIndex,setAccentPalette:Io,resetCameraToHero:Mt,isAtHeroView:Et,triggerCue:G.triggerCue,triggerCoverMorph:h=>{ee.triggerCoverMorph(h),ye.setCoverTexture(h)},setImmediateCover:h=>{ee.setImmediateCover(h),ye.setCoverTexture(h)},triggerVinylTapAtWorld:(h,oe,fe)=>Te(new ne(h,oe,fe)),pulseKey:se.pulseKey,pause:Wt,resume:Ht,dispose:Oo,getStats:()=>({targetMs:uo,isMobile:e,antialias:c.getContext().getContextAttributes()?.antialias??!1,dpr:c.getPixelRatio(),anisotropy:A,toneMapping:c.toneMapping,renderMode:ht,dissolve:Ge,asciiRtScale:_e.rtScale,asciiRtSamples:_e.rtSamples,asciiRtSize:_e.getRtSize(),particleCount:ye.pointCount,drawCalls:c.info.render.calls,triangles:c.info.render.triangles,geometries:c.info.memory.geometries,textures:c.info.memory.textures,frameCount:po,paused:At,contextLost:Lt,ripplesTriggered:w,clockDisplay:Z.getLastDisplay(),clockLastSec:Z.getLastSec(),clockVisible:K.visible,driftVisible:te.driftOrbFx.group.visible,framing:Fo(),orbitActive:ke,camPos:[p.position.x,p.position.y,p.position.z],orbitLimits:{minPolarDeg:Re.radToDeg(Ke.minPolarAngle),maxPolarDeg:Re.radToDeg(Ke.maxPolarAngle)},tonearmClearance:Math.hypot(S.tonearm.pivot[0]-S.platter.pos[0],S.tonearm.pivot[2]-S.platter.pos[2])-S.platter.radius})}}function qn({root:s,source:e,onExit:o,onCycleRenderMode:n,onCycleFx:t,onToggleAutoFx:r,onResetCamera:f,onSelectTrack:a}){const d=document.createElement("header");d.className="hud-top";const i=document.createElement("button");i.type="button",e==="exp5"?(i.className="hud-pill exit-pill",i.textContent="Done ✨",i.setAttribute("aria-label","Complete experience")):(i.className="hud-pill exit-pill exit-arrow",i.textContent="←",i.setAttribute("aria-label","Close")),i.addEventListener("click",()=>o?.()),d.appendChild(i);const u=document.createElement("div");u.className="hud-top-right";const g=document.createElement("button");g.type="button",g.id="renderModeBtn",g.className="hud-pill mode-pill",g.setAttribute("aria-label","Switch render mode"),g.textContent="Studio",g.addEventListener("click",()=>n?.());const P=document.createElement("div");P.className="hud-fx-group is-accent",P.id="fxAutoBtn";const C=document.createElement("button");C.type="button",C.className="hud-fx-main",C.setAttribute("aria-label","Cycle 3D FX mode"),C.textContent="✦ DRIFT",C.addEventListener("click",()=>t?.());const y=document.createElement("button");y.type="button",y.id="fxAutoToggle",y.className="hud-fx-auto is-auto",y.setAttribute("aria-label","Toggle auto-cycle FX"),y.textContent="AUTO",y.addEventListener("click",T=>{T.stopPropagation(),r?.()}),P.append(C,y);const l=document.createElement("button");l.type="button",l.id="tracklistBtn",l.className="hud-pill",l.setAttribute("aria-label","Open tracklist"),l.textContent="♫ 1/5";const c=document.createElement("button");c.type="button",c.id="cameraResetBtn",c.className="hud-pill hud-reset-btn is-hidden",c.setAttribute("aria-label","Reset camera view"),c.textContent="↺",c.addEventListener("click",()=>f?.()),u.append(g,P,l,c),d.appendChild(u),s.appendChild(d);const b=document.createElement("div");b.className="hud-toast",s.appendChild(b);let _=0;function A(T,j=1700){b.textContent=T,b.classList.add("visible"),clearTimeout(_),_=setTimeout(()=>b.classList.remove("visible"),j)}const m=document.createElement("div");m.className="drawer-scrim";const p=document.createElement("aside");p.className="tracklist-drawer",p.setAttribute("aria-label","Tracklist");const x=document.createElement("div");x.className="drawer-handle",p.appendChild(x);const M=document.createElement("div");M.className="drawer-header";const H=document.createElement("h2");H.className="drawer-title",H.textContent="PLAYLIST";const v=document.createElement("button");v.type="button",v.className="drawer-close",v.setAttribute("aria-label","Close playlist"),v.textContent="×",M.append(H,v),p.appendChild(M);const k=document.createElement("div");k.className="drawer-list",p.appendChild(k),s.append(m,p);let w=!1,W=[];function U(T){w=!!T,m.classList.toggle("open",w),p.classList.toggle("open",w)}l.addEventListener("click",()=>U(!w)),m.addEventListener("click",()=>U(!1)),v.addEventListener("click",()=>U(!1));function $(T,j=0){k.innerHTML="",W=T.map((O,D)=>{const R=document.createElement("button");R.type="button",R.className=D===j?"track-row active":"track-row",R.dataset.trackIndex=String(D);const B=document.createElement("img");B.className="track-thumb",B.src=O.coverUrl,B.alt=O.title,B.width=44,B.height=44,B.loading="eager";const Y=document.createElement("div");Y.className="track-info";const ue=document.createElement("div");ue.className="track-title",ue.textContent=O.title;const le=document.createElement("div");le.className="track-sub",le.textContent=O.artist;const ce=document.createElement("div");ce.className="track-mood",ce.textContent=O.mood,Y.append(ue,le,ce);const ee=document.createElement("span");return ee.className="track-dur",ee.textContent=Ot(O.durationSec),R.append(B,Y,ee),R.addEventListener("click",()=>{U(!1),a?.(D)}),k.appendChild(R),R}),E(j,T.length)}function E(T,j){l.textContent=`♫ ${T+1}/${Math.max(j,1)}`,W.forEach((O,D)=>O.classList.toggle("active",D===T))}function L(T){g.textContent=nn[T]??"Studio"}function Z(T,j){C.textContent=`✦ ${T.label}`,P.classList.add("is-accent"),y.classList.toggle("is-auto",!!j),y.textContent=j?"AUTO":"∞"}function F(T){c.classList.toggle("is-hidden",!T)}function Q(){clearTimeout(_),d.remove(),b.remove(),m.remove(),p.remove()}return{populateTracks:$,updateTrackBadge:E,updateRenderMode:L,updateFxState:Z,setCameraResetVisible:F,setDrawerOpen:U,isDrawerOpen:()=>w,showToast:A,getExitHref:()=>e==="exp5"?"krishnaapp://complete/exp5":"krishnaapp://close",dispose:Q}}function Qn({root:s}){const e=document.createElement("section");e.className="lyrics-dock",e.setAttribute("aria-live","polite");const o=document.createElement("div");o.className="ambient-plaque";const n=document.createElement("h1");n.className="ambient-title";const t=document.createElement("p");t.className="ambient-artist";const r=document.createElement("div");r.className="ambient-meta-pill",o.append(n,t,r);const f=document.createElement("div");f.className="lyrics-stage";const a=document.createElement("p");a.className="lyric-line prev";const d=document.createElement("p");d.className="lyric-line active";const i=document.createElement("p");i.className="lyric-line next",f.append(a,d,i),e.append(o,f),s.appendChild(e);let u=null,g=-2,P="",C=[];function y(A){return!!(A&&A.lyricsVerified!==!1&&Array.isArray(A.lyrics)&&A.lyrics.length>0)}function l(A){if(d.textContent="",C=[],!A)return;const m=Array.isArray(A.words)?A.words:[],p=Number.isFinite(A.endSec)?A.endSec:A.timeSec+3.5;if(m.length===0){d.textContent=A.text||"";return}m.forEach((x,M)=>{const H=document.createElement("span");H.className="lyric-word",H.textContent=x.w,d.appendChild(H),M<m.length-1&&d.appendChild(document.createTextNode(" "));const v=M+1<m.length?m[M+1].t:p;C.push({el:H,t:x.t,endT:Math.max(x.t+.1,v),state:0})})}function c(A){u=A,g=-2,P="",C=[];const m=y(A);o.style.display=m?"none":"",f.style.display=m?"":"none",!m&&A?(n.textContent=A.title,t.textContent=A.artist,r.textContent=`${A.mood} · 0:00 / ${Ot(A.durationSec)}`):m&&(a.textContent="",d.textContent="",i.textContent="")}function b(A,m,{playing:p=!1}={}){if(!u)return;if(!y(u)){const v=`${u.mood} · ${Ot(A)} / ${Ot(m)}`;v!==P&&(P=v,r.textContent=v);return}const x=u.lyrics;let M=0;for(let v=0;v<x.length&&A>=x[v].timeSec;v++)M=v;M!==g&&(g=M,a.textContent=M>0?x[M-1].text:"",i.textContent=M+1<x.length?x[M+1].text:"",l(x[M]));const H=!p&&A<(x[0]?.timeSec??0);for(let v=0;v<C.length;v++){const k=C[v],w=H?1:A>=k.endT?2:A>=k.t?3:0;if(w!==k.state){k.state=w;const W=k.el.classList;W.toggle("is-preview",w===1),W.toggle("is-sung",w===2),W.toggle("is-current",w===3)}}}function _(){e.remove()}return{setTrack:c,update:b,dispose:_}}function Jn(s,e,o){s/=255,e/=255,o/=255;const n=Math.max(s,e,o),t=Math.min(s,e,o),r=n-t,f=(n+t)/2;let a=0,d=0;if(r!==0)switch(d=r/(1-Math.abs(2*f-1)),n){case s:a=((e-o)/r+(e<o?6:0))*60;break;case e:a=((o-s)/r+2)*60;break;default:a=((s-e)/r+4)*60;break}return[a,d*100,f*100]}function $t(s,e,o){const n=e/100,t=o/100,r=i=>(i+s/30)%12,f=n*Math.min(t,1-t),a=i=>t-f*Math.max(-1,Math.min(r(i)-3,Math.min(9-r(i),1))),d=i=>Math.round(i*255).toString(16).padStart(2,"0");return`#${d(a(0))}${d(a(8))}${d(a(4))}`}function es(){const s=document.createElement("canvas");s.width=16,s.height=16;const e=s.getContext("2d",{willReadFrequently:!0}),o=268;function n(a,d=!1){const i=d?347:(a%360+360)%360,u=$t(i,78,d?52:64),g=$t((i+28)%360,92,68),P=$t(i,82,18),C=`hsla(${Math.round(i)}, 46%, 18%, 0.72)`,y=`hsla(${Math.round(i)}, 42%, 9%, 0.90)`,l=`hsla(${Math.round(i)}, 82%, 62%, 0.24)`,c=`hsla(${Math.round(i)}, 88%, 72%, 0.56)`;return{hue:i,accent:u,accentHot:g,accentDeep:P,accentSoft:l,surfaceTint:C,surfaceDeep:y,rimGlow:c,onAccent:"#ffffff"}}function t(a){const d=document.documentElement.style;return d.setProperty("--md-accent",a.accent),d.setProperty("--md-accent-soft",a.accentSoft),d.setProperty("--md-surface-tint",a.surfaceTint),d.setProperty("--md-surface-deep",a.surfaceDeep),d.setProperty("--md-rim-glow",a.rimGlow),d.setProperty("--md-on-accent",a.onAccent),a}function r(a,d=""){try{e.clearRect(0,0,16,16),e.drawImage(a,0,0,16,16);const i=e.getImageData(0,0,16,16).data,u=new Float32Array(12),g=new Float32Array(12);let P=0;for(let c=0;c<i.length;c+=4){const[b,_,A]=Jn(i[c],i[c+1],i[c+2]);if(A<8||A>90||_<22)continue;P+=1;const m=_/100,p=m*m*Math.max(0,1-Math.abs(A-50)/48),x=Math.floor(b/30)%12;u[x]+=p,g[x]+=b*p}let C=-1,y=.25;for(let c=0;c<12;c++)u[c]>y&&(y=u[c],C=c);if(P<24||C<0){const c=d.includes("line-without-a-hook");return n(c?347:o,c)}let l=g[C]/Math.max(u[C],1e-4);return l>=8&&l<=26&&(l=d.includes("ik-kudi")?28:352),n(l,!1)}catch{return n(o)}}function f(a){return new Promise(d=>{if(!a){d(t(n(o)));return}const i=new Image;i.crossOrigin="anonymous",i.onload=()=>d(t(r(i,a))),i.onerror=()=>d(t(n(o))),i.src=a})}return{extractFromImage:r,extractFromUrl:f,applyTokens:t,applyDefault:()=>t(n(347,!0)),buildPaletteFromHue:n}}async function ts(){const s=document.getElementById("app");if(!s)return;const e=document.createElement("div");e.id="studio-canvas-host",s.appendChild(e);const n=new URLSearchParams(window.location.search).get("source")??"music_tab",t=sn(),r=es(),f=new Map;let a=r.applyDefault();const d=ln({anisotropy:4});let i=null,u=null,g=null,P=null,C=0,y={bass:0,mid:.06,playing:!1};const l={playing:!1,loop:!1,volume:.85,progress:0,dropFraction:null,bass:0,mid:.06};function c(){window.__youFmPause?.();const p=n==="exp5"?"krishnaapp://complete/exp5":"krishnaapp://close";window.location.href=p}g=qn({root:s,source:n,onExit:c,onCycleRenderMode:()=>{C=(C+1)%Gt.length;const p=Gt[C];i?.setRenderMode(p),g.updateRenderMode(p)},onCycleFx:()=>{if(!i)return;const p=i.getFxModeIndex()+1;i.setFxModeIndex(p,{resetAutoTimer:!0})},onToggleAutoFx:()=>{if(!i)return;const p=i.toggleAutoCycle();g.showToast(p?"Auto FX ON (28s)":"Auto FX OFF",1300)},onResetCamera:()=>i?.resetCameraToHero(),onSelectTrack:p=>A(p,{autoplay:u?.isPlaying()??!0})}),P=Qn({root:s}),u=an({onEnded:()=>{const p=d.nextTrack();p&&_(p,{autoplay:!0,morph:!0,advanceFx:i?.isAutoCycle()})},onError:()=>{g.showToast("Audio unavailable right now")}});function b(p){if(!p)return;let x=f.get(p.id);if(!x){const M=d.getCoverTexture(p.id);if(M?.image)x=r.extractFromImage(M.image,p.coverUrl),f.set(p.id,x);else return}x!==a&&(a=x,r.applyTokens(x),i?.setAccentPalette(x))}function _(p,{autoplay:x=!0,morph:M=!0,advanceFx:H=!1}={}){if(!p)return;g.updateTrackBadge(d.getActiveIndex(),d.getTracks().length),P.setTrack(p);const v=d.getCoverTexture(p.id);M?i?.triggerCoverMorph(v):i?.setImmediateCover(v),x&&i?.triggerCue(),H&&i&&i.setFxModeIndex(i.getFxModeIndex()+1,{resetAutoTimer:!0}),b(p),u.selectTrack(p,{autoplay:x})}function A(p,{autoplay:x=!0}={}){const M=d.setIndex(p);M&&_(M,{autoplay:x,morph:!0,advanceFx:i?.isAutoCycle()})}function m(p){switch(p){case"play":{const x=u.isPlaying();u.togglePlay(),x||i?.triggerCue();break}case"prev":{const x=d.prevTrack(u.getCurrentTime());x.action==="restart"?(u.seek(0),i?.triggerCue()):x.track&&_(x.track,{autoplay:!0,morph:!0,advanceFx:i?.isAutoCycle()});break}case"next":{const x=d.nextTrack();x&&_(x,{autoplay:!0,morph:!0,advanceFx:i?.isAutoCycle()});break}case"fx":i&&i.setFxModeIndex(i.getFxModeIndex()+1,{resetAutoTimer:!0});break;case"loop":{const x=u.toggleLoop();g.showToast(x?"Loop ON":"Loop OFF",1300);break}}}window.addEventListener("keydown",p=>{p.target instanceof HTMLInputElement||p.target instanceof HTMLTextAreaElement||(p.code==="Space"?(p.preventDefault(),i?.pulseKey("play"),m("play")):p.code==="ArrowLeft"?(p.preventDefault(),p.shiftKey?u.seek(u.getCurrentTime()-5):(i?.pulseKey("prev"),m("prev"))):p.code==="ArrowRight"?(p.preventDefault(),p.shiftKey?u.seek(u.getCurrentTime()+5):(i?.pulseKey("next"),m("next"))):p.key.toLowerCase()==="f"?(i?.pulseKey("fx"),m("fx")):p.key.toLowerCase()==="l"?(i?.pulseKey("loop"),m("loop")):p.key==="Escape"&&g.isDrawerOpen()&&g.setDrawerOpen(!1))});try{const p=await d.loadPlaylist("./playlist.json"),x=p[0],M=p.map(v=>d.getCoverTexture(v.id)),H=M[0];for(let v=0;v<p.length;v++){const k=p[v],w=M[v];w?.image&&f.set(k.id,r.extractFromImage(w.image,k.coverUrl))}u.preloadEnvelopes(p),i=$n({container:e,isMobile:t,initialCoverTex:H,allCoverTextures:M,onControlKey:m,onVolumeChange:v=>u.setVolume(v),onScrubStart:v=>{const k=u.getDuration();k>0&&u.beginScrub(v*k)},onScrubMove:v=>{const k=u.getDuration();k>0&&u.updateScrub(v*k)},onScrubCommit:()=>{u.commitScrub()},onPauseAudio:()=>u.pause(),onFxStateChange:(v,k)=>g.updateFxState(v,k),onCameraMoved:v=>g.setCameraResetVisible(v),getFrameState:v=>{y=u.sampleLevels(v);const k=u.getCurrentTime(),w=u.getDuration(),W=d.getActiveTrack(),U=W?.dropTimeSec!=null&&w>0?W.dropTimeSec/w:null;return P.update(k,w,y),l.playing=y.playing,l.loop=u.isLoop(),l.volume=u.getVolume(),l.progress=w>0?k/w:0,l.dropFraction=U,l.bass=y.bass,l.mid=y.mid,l}}),i.setAccentPalette(a),g.populateTracks(p,0),g.updateFxState(Qe[0],!0),g.updateRenderMode("studio"),_(x,{autoplay:!1,morph:!1,advanceFx:!1}),window.__youFmDebug={getSource:()=>n,getExitHref:()=>g.getExitHref(),getAccent:()=>getComputedStyle(document.documentElement).getPropertyValue("--md-accent").trim(),getPalette:()=>a,getTrackIndex:()=>d.getActiveIndex(),getTracks:()=>d.getTracks().map(v=>({id:v.id,title:v.title,artist:v.artist,mood:v.mood,lyricsVerified:v.lyricsVerified,lyricsCount:v.lyrics?.length??0})),getRenderMode:()=>i.getRenderMode(),setRenderMode:v=>{C=Math.max(0,Gt.indexOf(v)),i.setRenderMode(v),g.updateRenderMode(v)},getFxMode:()=>i.getFxMode(),isAutoFx:()=>i.isAutoCycle(),setFx:v=>i.setFxModeIndex(v,{resetAutoTimer:!0}),toggleAutoFx:()=>i.toggleAutoCycle(),resetCamera:()=>i.resetCameraToHero(),isAtHeroView:()=>i.isAtHeroView(),pressKey:v=>{i.pulseKey(v),m(v)},selectTrack:v=>A(v,{autoplay:!1}),seek:v=>u.seek(v),beginScrub:v=>u.beginScrub(v),commitScrub:()=>u.commitScrub(),isSeeking:()=>u.isSeeking(),triggerVinylTap:(v=-.22,k=.33,w=.92)=>i.triggerVinylTapAtWorld(v,k,w),getAudioElementCount:()=>document.querySelectorAll("audio").length,getSwitchToken:()=>u.getSwitchToken(),getStats:()=>i.getStats(),isLoop:()=>u.isLoop(),isPlaying:()=>u.isPlaying(),toggleDrawer:v=>g.setDrawerOpen(v)}}catch(p){console.error("[you-fm] Bootstrap failed:",p),g.showToast("Could not load studio playlist",4e3)}}ts();
