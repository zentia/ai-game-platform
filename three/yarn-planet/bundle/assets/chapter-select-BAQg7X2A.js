(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,ee=33777,N=33778,P=33779,F=35840,te=35841,ne=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,I=37489,ce=37490,le=37491,ue=37808,de=37809,fe=37810,pe=37811,me=37812,he=37813,ge=37814,_e=37815,ve=37816,ye=37817,be=37818,xe=37819,Se=37820,Ce=37821,we=36492,Te=36494,Ee=36495,De=36283,Oe=36284,ke=36285,Ae=36286,je=2300,L=2301,Me=2302,Ne=2303,Pe=2400,R=2401,Fe=2402,z=3200,Ie=`srgb`,Le=`srgb-linear`,Re=`linear`,ze=`srgb`,Be=7680,Ve=35044,He=35048,Ue=2e3;function We(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ge(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ke(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function qe(){let e=Ke(`canvas`);return e.style.display=`block`,e}var Je={};function Ye(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Xe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ze(...e){let t=e.join(` `);t in Je||(Je[t]=!0,B(...e))}function Qe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var $e={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nt=Math.PI/180,rt=180/Math.PI;function it(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(tt[e&255]+tt[e>>8&255]+tt[e>>16&255]+tt[e>>24&255]+`-`+tt[t&255]+tt[t>>8&255]+`-`+tt[t>>16&15|64]+tt[t>>24&255]+`-`+tt[n&63|128]+tt[n>>8&255]+`-`+tt[n>>16&255]+tt[n>>24&255]+tt[r&255]+tt[r>>8&255]+tt[r>>16&255]+tt[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function at(e,t){return(e%t+t)%t}function ot(e,t,n){return(1-n)*e+n*t}function st(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function ct(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var U=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ut.copy(this).projectOnVector(e),this.sub(ut)}reflect(e){return this.sub(ut.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ut=new W,dt=new lt,G=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ze(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ft.makeScale(e,t)),this}rotate(e){return Ze(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ft.makeRotation(-e)),this}translate(e,t){return Ze(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ft.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ft=new G,pt=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mt=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ht(){let e={enabled:!0,workingColorSpace:Le,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_t(e.r),e.g=_t(e.g),e.b=_t(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vt(e.r),e.g=vt(e.g),e.b=vt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Re:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return Ze(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return Ze(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Le]:{primaries:t,whitePoint:r,transfer:Re,toXYZ:pt,fromXYZ:mt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:pt,fromXYZ:mt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),e}var gt=ht();function _t(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yt,bt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yt===void 0&&(yt=Ke(`canvas`)),yt.width=e.width,yt.height=e.height;let t=yt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=yt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ke(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_t(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_t(t[e]/255)*255):t[e]=_t(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xt=0,St=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xt++}),this.uuid=it(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ct(r[t].image)):e.push(Ct(r[t]))}else e=Ct(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ct(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?bt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var wt=0,Tt=new W,Et=class r extends et{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wt++}),this.uuid=it(),this.name=``,this.source=new St(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Tt).x}get height(){return this.source.getSize(Tt).y}get depth(){return this.source.getSize(Tt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null,Et.DEFAULT_MAPPING=300,Et.DEFAULT_ANISOTROPY=1;var Dt=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ot=class extends et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let r=new Et({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new St(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},kt=class extends Ot{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},At=class extends Et{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},jt=class extends Et{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},K=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Mt.setFromMatrixColumn(e,0).length(),i=1/Mt.setFromMatrixColumn(e,1).length(),a=1/Mt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pt,e,Ft)}lookAt(e,t,n){let r=this.elements;return Rt.subVectors(e,t),Rt.lengthSq()===0&&(Rt.z=1),Rt.normalize(),It.crossVectors(n,Rt),It.lengthSq()===0&&(Math.abs(n.z)===1?Rt.x+=1e-4:Rt.z+=1e-4,Rt.normalize(),It.crossVectors(n,Rt)),It.normalize(),Lt.crossVectors(Rt,It),r[0]=It.x,r[4]=Lt.x,r[8]=Rt.x,r[1]=It.y,r[5]=Lt.y,r[9]=Rt.y,r[2]=It.z,r[6]=Lt.z,r[10]=Rt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],ee=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*ee,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*ee,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*ee,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*ee,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Mt.set(r[0],r[1],r[2]).length(),o=Mt.set(r[4],r[5],r[6]).length(),s=Mt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Nt.copy(this);let c=1/a,l=1/o,u=1/s;return Nt.elements[0]*=c,Nt.elements[1]*=c,Nt.elements[2]*=c,Nt.elements[4]*=l,Nt.elements[5]*=l,Nt.elements[6]*=l,Nt.elements[8]*=u,Nt.elements[9]*=u,Nt.elements[10]*=u,t.setFromRotationMatrix(Nt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ue,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ue,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mt=new W,Nt=new K,Pt=new W(0,0,0),Ft=new W(1,1,1),It=new W,Lt=new W,Rt=new W,zt=new K,Bt=new lt,Vt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bt.setFromEuler(this),this.setFromQuaternion(Bt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vt.DEFAULT_ORDER=`XYZ`;var Ht=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ut=0,Wt=new W,Gt=new lt,Kt=new K,qt=new W,Jt=new W,Yt=new W,Xt=new lt,Zt=new W(1,0,0),Qt=new W(0,1,0),$t=new W(0,0,1),en={type:`added`},tn={type:`removed`},nn={type:`childadded`,child:null},rn={type:`childremoved`,child:null},an=class e extends et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ut++}),this.uuid=it(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new Vt,r=new lt,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new K},normalMatrix:{value:new G}}),this.matrix=new K,this.matrixWorld=new K,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ht,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gt.setFromAxisAngle(e,t),this.quaternion.multiply(Gt),this}rotateOnWorldAxis(e,t){return Gt.setFromAxisAngle(e,t),this.quaternion.premultiply(Gt),this}rotateX(e){return this.rotateOnAxis(Zt,e)}rotateY(e){return this.rotateOnAxis(Qt,e)}rotateZ(e){return this.rotateOnAxis($t,e)}translateOnAxis(e,t){return Wt.copy(e).applyQuaternion(this.quaternion),this.position.add(Wt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zt,e)}translateY(e){return this.translateOnAxis(Qt,e)}translateZ(e){return this.translateOnAxis($t,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qt.copy(e):qt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Jt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kt.lookAt(Jt,qt,this.up):Kt.lookAt(qt,Jt,this.up),this.quaternion.setFromRotationMatrix(Kt),r&&(Kt.extractRotation(r.matrixWorld),Gt.setFromRotationMatrix(Kt),this.quaternion.premultiply(Gt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(en),nn.child=e,this.dispatchEvent(nn),nn.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tn),rn.child=e,this.dispatchEvent(rn),rn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(en),nn.child=e,this.dispatchEvent(nn),nn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jt,e,Yt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jt,Xt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};an.DEFAULT_UP=new W(0,1,0),an.DEFAULT_MATRIX_AUTO_UPDATE=!0,an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=class extends an{constructor(){super(),this.isGroup=!0,this.type=`Group`}},sn={type:`move`},cn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ln={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},dn={h:0,s:0,l:0};function fn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ie){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gt.workingColorSpace){if(e=at(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fn(i,r,e+1/3),this.g=fn(i,r,e),this.b=fn(i,r,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ie){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ie){let n=ln[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_t(e.r),this.g=_t(e.g),this.b=_t(e.b),this}copyLinearToSRGB(e){return this.r=vt(e.r),this.g=vt(e.g),this.b=vt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ie){return gt.workingToColorSpace(pn.copy(this),e),Math.round(H(pn.r*255,0,255))*65536+Math.round(H(pn.g*255,0,255))*256+Math.round(H(pn.b*255,0,255))}getHexString(e=Ie){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(pn.copy(this),t);let n=pn.r,r=pn.g,i=pn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Ie){gt.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,r=pn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(un),this.setHSL(un.h+e,un.s+t,un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(un),e.getHSL(dn);let n=ot(un.h,dn.h,t),r=ot(un.s,dn.s,t),i=ot(un.l,dn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new q;q.NAMES=ln;var mn=class extends an{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vt,this.environmentIntensity=1,this.environmentRotation=new Vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hn=new W,gn=new W,_n=new W,vn=new W,yn=new W,bn=new W,xn=new W,Sn=new W,Cn=new W,wn=new W,Tn=new Dt,En=new Dt,Dn=new Dt,On=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),hn.subVectors(e,t),r.cross(hn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){hn.subVectors(r,t),gn.subVectors(n,t),_n.subVectors(e,t);let a=hn.dot(hn),o=hn.dot(gn),s=hn.dot(_n),c=gn.dot(gn),l=gn.dot(_n),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,vn)!==null&&vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,vn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,vn.x),s.addScaledVector(a,vn.y),s.addScaledVector(o,vn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Tn.setScalar(0),En.setScalar(0),Dn.setScalar(0),Tn.fromBufferAttribute(e,t),En.fromBufferAttribute(e,n),Dn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Tn,i.x),a.addScaledVector(En,i.y),a.addScaledVector(Dn,i.z),a}static isFrontFacing(e,t,n,r){return hn.subVectors(n,t),gn.subVectors(e,t),hn.cross(gn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),hn.cross(gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;yn.subVectors(r,n),bn.subVectors(i,n),Sn.subVectors(e,n);let s=yn.dot(Sn),c=bn.dot(Sn);if(s<=0&&c<=0)return t.copy(n);Cn.subVectors(e,r);let l=yn.dot(Cn),u=bn.dot(Cn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(yn,a);wn.subVectors(e,i);let f=yn.dot(wn),p=bn.dot(wn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(bn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return xn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(xn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(yn,a).addScaledVector(bn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,jn):jn.fromBufferAttribute(r,t),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Mn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Mn.copy(e.boundingBox)),Mn.applyMatrix4(e.matrixWorld),this.union(Mn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zn),Bn.subVectors(this.max,zn),Nn.subVectors(e.a,zn),Pn.subVectors(e.b,zn),Fn.subVectors(e.c,zn),In.subVectors(Pn,Nn),Ln.subVectors(Fn,Pn),Rn.subVectors(Nn,Fn);let t=[0,-In.z,In.y,0,-Ln.z,Ln.y,0,-Rn.z,Rn.y,In.z,0,-In.x,Ln.z,0,-Ln.x,Rn.z,0,-Rn.x,-In.y,In.x,0,-Ln.y,Ln.x,0,-Rn.y,Rn.x,0];return!Un(t,Nn,Pn,Fn,Bn)||(t=[1,0,0,0,1,0,0,0,1],!Un(t,Nn,Pn,Fn,Bn))?!1:(Vn.crossVectors(In,Ln),t=[Vn.x,Vn.y,Vn.z],Un(t,Nn,Pn,Fn,Bn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},An=[new W,new W,new W,new W,new W,new W,new W,new W],jn=new W,Mn=new kn,Nn=new W,Pn=new W,Fn=new W,In=new W,Ln=new W,Rn=new W,zn=new W,Bn=new W,Vn=new W,Hn=new W;function Un(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Hn.fromArray(e,a);let o=i.x*Math.abs(Hn.x)+i.y*Math.abs(Hn.y)+i.z*Math.abs(Hn.z),s=t.dot(Hn),c=n.dot(Hn),l=r.dot(Hn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Wn=new W,Gn=new U,Kn=0,J=class extends et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ve,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix3(e),this.setXY(t,Gn.x,Gn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix3(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=st(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=st(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=st(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=st(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=st(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},qn=class extends J{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Jn=class extends J{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Yn=class extends J{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xn=new kn,Zn=new W,Qn=new W,$n=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Xn.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zn.subVectors(e,this.center);let t=Zn.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Zn,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zn.copy(e.center).add(Qn)),this.expandByPoint(Zn.copy(e.center).sub(Qn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},er=0,tr=new K,nr=new an,rr=new W,ir=new kn,ar=new kn,or=new W,sr=class e extends et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=it(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(We(e)?Jn:qn)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tr.makeRotationFromQuaternion(e),this.applyMatrix4(tr),this}rotateX(e){return tr.makeRotationX(e),this.applyMatrix4(tr),this}rotateY(e){return tr.makeRotationY(e),this.applyMatrix4(tr),this}rotateZ(e){return tr.makeRotationZ(e),this.applyMatrix4(tr),this}translate(e,t,n){return tr.makeTranslation(e,t,n),this.applyMatrix4(tr),this}scale(e,t,n){return tr.makeScale(e,t,n),this.applyMatrix4(tr),this}lookAt(e){return nr.lookAt(e),nr.updateMatrix(),this.applyMatrix4(nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Yn(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ir.setFromBufferAttribute(n),this.morphTargetsRelative?(or.addVectors(this.boundingBox.min,ir.min),this.boundingBox.expandByPoint(or),or.addVectors(this.boundingBox.max,ir.max),this.boundingBox.expandByPoint(or)):(this.boundingBox.expandByPoint(ir.min),this.boundingBox.expandByPoint(ir.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(ir.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ar.setFromBufferAttribute(n),this.morphTargetsRelative?(or.addVectors(ir.min,ar.min),ir.expandByPoint(or),or.addVectors(ir.max,ar.max),ir.expandByPoint(or)):(ir.expandByPoint(ar.min),ir.expandByPoint(ar.max))}ir.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)or.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(or));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)or.fromBufferAttribute(a,t),o&&(rr.fromBufferAttribute(e,t),or.add(rr)),r=Math.max(r,n.distanceToSquared(or))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new J(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let c=new W,l=new W,u=new W,d=new U,f=new U,p=new U,m=new W,h=new W;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new W,y=new W,b=new W,x=new W;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new J(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)or.fromBufferAttribute(e,t),or.normalize(),e.setXYZ(t,or.x,or.y,or.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new J(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},cr=new W,lr=new W,ur=new G,dr=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=cr.subVectors(n,t).cross(lr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(cr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ur.getNormalMatrix(e),r=this.coplanarPoint(cr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fr=0,pr=class extends et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=it(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Be,this.stencilZFail=Be,this.stencilZPass=Be,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new dr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},mr=new W,hr=new W,gr=new W,_r=new W,vr=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,t),mr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hr.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(hr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(gr),o=_r.dot(this.direction),s=-_r.dot(gr),c=_r.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(hr).addScaledVector(gr,d),f}intersectSphere(e,t){if(e.radius<0)return null;mr.subVectors(e.center,this.origin);let n=mr.dot(this.direction),r=mr.dot(mr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,ee;if(y>=b&&y>=x?(w=s,D=u,A=p,ee=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,ee=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,ee=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,te=T-N*D,ne=E-P*D,re=O-N*A,ie=k-P*A,ae=j-N*ee,oe=M-P*ee,se=ae*ie-oe*re,I=te*oe-ne*ae,ce=re*ne-ie*te;if(r){if(se<0||I<0||ce<0)return null}else if((se<0||I<0||ce<0)&&(se>0||I>0||ce>0))return null;let le=se+I+ce;if(le===0)return null;let ue=F*(se*D+I*A+ce*ee);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yr=class extends pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},br=new K,xr=new vr,Sr=new $n,Cr=new W,wr=new W,Tr=new W,Er=new W,Dr=new W,Or=new W,kr=new W,Ar=new W,jr=class extends an{constructor(e=new sr,t=new yr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Or.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Dr.fromBufferAttribute(s,e),a?Or.addScaledVector(Dr,r):Or.addScaledVector(Dr.sub(t),r))}t.add(Or)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(i),xr.copy(e.ray).recast(e.near),!(Sr.containsPoint(xr.origin)===!1&&(xr.intersectSphere(Sr,Cr)===null||xr.origin.distanceToSquared(Cr)>(e.far-e.near)**2))&&(br.copy(i).invert(),xr.copy(e.ray).applyMatrix4(br),(n.boundingBox===null||xr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,xr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Nr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Nr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Nr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Nr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Mr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ar.copy(s),Ar.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ar);return l<n.near||l>n.far?null:{distance:l,point:Ar.clone(),object:e}}function Nr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,wr),e.getVertexPosition(c,Tr),e.getVertexPosition(l,Er);let u=Mr(e,t,n,r,wr,Tr,Er,kr);if(u){let e=new W;On.getBarycoord(kr,wr,Tr,Er,e),i&&(u.uv=On.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=On.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=On.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};On.getNormal(wr,Tr,Er,t.normal),u.face=t,u.barycoord=e}return u}var Pr=class extends Et{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fr=class extends J{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ir=new K,Lr=new K,Rr=[],zr=new kn,Br=new K,Vr=new jr,Hr=new $n,Ur=class extends jr{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Br)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ir),zr.copy(e.boundingBox).applyMatrix4(Ir),this.boundingBox.union(zr)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ir),Hr.copy(e.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),e.ray.intersectsSphere(Hr)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ir),Lr.multiplyMatrices(n,Ir),Vr.matrixWorld=Lr,Vr.raycast(e,Rr);for(let e=0,n=Rr.length;e<n;e++){let n=Rr[e];n.instanceId=i,n.object=this,t.push(n)}Rr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wr=new $n,Gr=new U(.5,.5),Kr=new W,qr=class{constructor(e=new dr,t=new dr,n=new dr,r=new dr,i=new dr,a=new dr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ue,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){return Wr.center.set(0,0,0),Wr.radius=.7071067811865476+Gr.distanceTo(e.center),Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Kr.x=r.normal.x>0?e.max.x:e.min.x,Kr.y=r.normal.y>0?e.max.y:e.min.y,Kr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jr=new K,Yr=class e{constructor(){this.coordinateSystem=Ue,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Jr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new qr),n[e].setFromProjectionMatrix(Jr,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new qr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}};function Xr(e,t){return e-t}function Zr(e,t){return e.z-t.z}function Qr(e,t){return t.z-e.z}var $r=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},ei=new K,ti=new q(1,1,1),ni=new qr,ri=new Yr,ii=new kn,ai=new $n,oi=new W,si=new W,ci=new W,li=new $r,ui=new jr,di=[];function fi(e,t,n=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let i=e.count;for(let a=0;a<i;a++)for(let i=0;i<r;i++)t.setComponent(a+n,i,e.getComponent(a,i))}else t.array.set(e.array,n*r);t.needsUpdate=!0}function pi(e,t){if(e.constructor!==t.constructor){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)t[r]=e[r]}else{let n=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,n))}}var mi=class extends jr{constructor(e,t,n=t*2,r){super(new sr,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Pr(new Float32Array(e*e*4),e,e,w,h);this._matricesTexture=t}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Pr(new Uint32Array(e*e),e,e,O,m);this._indirectTexture=t}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Pr(new Float32Array(e*e*4).fill(1),e,e,w,h);t.colorSpace=gt.workingColorSpace,this._colorsTexture=t}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let{array:i,itemSize:a,normalized:o}=e.getAttribute(r),s=new J(new i.constructor(n*a),a,o);t.setAttribute(r,s)}if(e.getIndex()!==null){let e=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new J(e,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw Error(`THREE.BatchedMesh: All geometries must consistently have "index".`);for(let n in t.attributes){if(!e.hasAttribute(n))throw Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),i=t.getAttribute(n);if(r.itemSize!==i.itemSize||r.normalized!==i.normalized)throw Error(`THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,ei),this.getBoundingBoxAt(r,ii).applyMatrix4(ei),e.union(ii)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,ei),this.getBoundingSphereAt(r,ai).applyMatrix4(ei),e.union(ai)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw Error(`THREE.BatchedMesh: Maximum item count reached.`);let t={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Xr),n=this._availableInstanceIds.shift(),this._instanceInfo[n]=t):(n=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;ei.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let i=this._colorsTexture;return i&&(ti.toArray(i.image.data,n*4),i.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},i=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute(`position`).count:t;let a=e.getIndex();if(a!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?a.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw Error(`THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.`);let o;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Xr),o=this._availableGeometryIds.shift(),i[o]=r):(o=this._geometryCount,this._geometryCount++,i.push(r)),this.setGeometryAt(o,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,o}setGeometryAt(e,t){if(e>=this._geometryCount)throw Error(`THREE.BatchedMesh: Maximum geometry count reached.`);this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,i=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(r&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw Error(`THREE.BatchedMesh: Reserved space not large enough for provided geometry.`);let s=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute(`position`).count;for(let e in n.attributes){let r=t.getAttribute(e),i=n.getAttribute(e);fi(r,i,s);let a=r.itemSize;for(let e=r.count,t=c;e<t;e++){let t=s+e;for(let e=0;e<a;e++)i.setComponent(t,e,0)}i.needsUpdate=!0,i.addUpdateRange(s*a,c*a)}if(r){let e=o.indexStart,n=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let t=0;t<a.count;t++)i.setX(e+t,s+a.getX(t));for(let t=a.count,r=n;t<r;t++)i.setX(e+t,s);i.needsUpdate=!0,i.addUpdateRange(e,o.reservedIndexCount)}return o.start=r?o.indexStart:o.vertexStart,o.count=r?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let t=0,r=n.length;t<r;t++)n[t].active&&n[t].geometryIndex===e&&this.deleteInstance(t);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,r=n.map((e,t)=>t).sort((e,t)=>n[e].vertexStart-n[t].vertexStart),i=this.geometry;for(let a=0,o=n.length;a<o;a++){let o=n[r[a]];if(o.active!==!1){if(i.index!==null){if(o.indexStart!==t){let{indexStart:n,vertexStart:r,reservedIndexCount:a}=o,s=i.index,c=s.array,l=e-r;for(let e=n;e<n+a;e++)c[e]=c[e]+l;s.array.copyWithin(t,n,n+a),s.addUpdateRange(t,a),s.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){let{vertexStart:t,reservedVertexCount:n}=o,r=i.attributes;for(let i in r){let a=r[i],{array:o,itemSize:s}=a;o.copyWithin(e*s,t*s,(t+n)*s),a.addUpdateRange(e*s,n*s),a.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=i.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let e=new kn,t=n.index,i=n.attributes.position;for(let n=r.start,a=r.start+r.count;n<a;n++){let r=n;t&&(r=t.getX(r)),e.expandByPoint(oi.fromBufferAttribute(i,r))}r.boundingBox=e}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let t=new $n;this.getBoundingBoxAt(e,ii),ii.getCenter(t.center);let i=n.index,a=n.attributes.position,o=0;for(let e=r.start,n=r.start+r.count;e<n;e++){let n=e;i&&(n=i.getX(n)),oi.fromBufferAttribute(a,n),o=Math.max(o,t.center.distanceToSquared(oi))}t.radius=Math.sqrt(o),r.boundingSphere=t}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t||(this._instanceInfo[e].visible=t,this._visibilityChanged=!0),this}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Xr);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),i=new Int32Array(e);pi(this._multiDrawCounts,r),pi(this._multiDrawStarts,i),this._multiDrawCounts=r,this._multiDrawStarts=i,this._maxInstanceCount=e;let a=this._indirectTexture,o=this._matricesTexture,s=this._colorsTexture;a.dispose(),this._initIndirectTexture(),pi(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),pi(o.image.data,this._matricesTexture.image.data),s&&(s.dispose(),this._initColorsTexture(),pi(s.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(e=>e.active);if(Math.max(...n.map(e=>e.vertexStart+e.reservedVertexCount))>e)throw Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(e=>e.indexStart+e.reservedIndexCount))>t)throw Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new sr,this._initializeGeometry(r));let i=this.geometry;r.index&&pi(r.index.array,i.index.array);for(let e in r.attributes)pi(r.attributes[e].array,i.attributes[e].array)}raycast(e,t){let n=this._instanceInfo,r=this._geometryInfo,i=this.matrixWorld,a=this.geometry;ui.material=this.material,ui.geometry.index=a.index,ui.geometry.attributes=a.attributes,ui.geometry.boundingBox===null&&(ui.geometry.boundingBox=new kn),ui.geometry.boundingSphere===null&&(ui.geometry.boundingSphere=new $n);for(let a=0,o=n.length;a<o;a++){if(!n[a].visible||!n[a].active)continue;let o=n[a].geometryIndex,s=r[o];ui.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(a,ui.matrixWorld).premultiply(i),this.getBoundingBoxAt(o,ui.geometry.boundingBox),this.getBoundingSphereAt(o,ui.geometry.boundingSphere),ui.raycast(e,di);for(let e=0,n=di.length;e<n;e++){let n=di[e];n.object=this,n.batchId=a,t.push(n)}di.length=0}ui.material=null,ui.geometry.index=null,ui.geometry.attributes={},ui.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this._geometryInfo=e._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox===null?null:e.boundingBox.clone(),boundingSphere:e.boundingSphere===null?null:e.boundingSphere.clone()})),this._instanceInfo=e._instanceInfo.map(e=>({...e})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,r,i){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=r.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,s=1;i.wireframe&&(s=2,o=r.attributes.position.count>65535?4:2);let c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,d=this._geometryInfo,f=this.perObjectFrustumCulled,p=this._indirectTexture,m=p.image.data,h=n.isArrayCamera?ri:ni;f&&(n.isArrayCamera?h.setFromArrayCamera(n):(ei.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),h.setFromProjectionMatrix(ei,n.coordinateSystem,n.reversedDepth)));let g=0;if(this.sortObjects){ei.copy(this.matrixWorld).invert(),oi.setFromMatrixPosition(n.matrixWorld).applyMatrix4(ei),si.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(ei);for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex;this.getMatrixAt(e,ei),this.getBoundingSphereAt(t,ai).applyMatrix4(ei);let n=!1;if(f&&(n=!h.intersectsSphere(ai)),!n){let n=d[t],r=ci.subVectors(ai.center,oi).dot(si);li.push(n.start,n.count,r,e)}}let e=li.list,t=this.customSort;t===null?e.sort(i.transparent?Qr:Zr):t.call(this,e,n);for(let t=0,n=e.length;t<n;t++){let n=e[t];l[g]=n.start*o*s,u[g]=n.count*s,m[g]=n.index,g++}li.reset()}else for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex,n=!1;if(f&&(this.getMatrixAt(e,ei),this.getBoundingSphereAt(t,ai).applyMatrix4(ei),n=!h.intersectsSphere(ai)),!n){let n=d[t];l[g]=n.start*o*s,u[g]=n.count*s,m[g]=e,g++}}p.needsUpdate=!0,this._multiDrawCount=g,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeShadow(e,t,n,r,i,a){this.onBeforeRender(e,null,r,i,a)}},hi=class extends pr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gi=new W,_i=new W,vi=new K,yi=new vr,bi=new $n,xi=new W,Si=new W,Ci=class extends an{constructor(e=new sr,t=new hi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)gi.fromBufferAttribute(t,e-1),_i.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=gi.distanceTo(_i);e.setAttribute(`lineDistance`,new Yn(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bi.copy(n.boundingSphere),bi.applyMatrix4(r),bi.radius+=i,e.ray.intersectsSphere(bi)===!1)return;vi.copy(r).invert(),yi.copy(e.ray).applyMatrix4(vi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=wi(this,e,yi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=wi(this,e,yi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=wi(this,e,yi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=wi(this,e,yi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(gi.fromBufferAttribute(s,i),_i.fromBufferAttribute(s,a),n.distanceSqToSegment(gi,_i,xi,Si)>r)return;xi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(xi);if(!(c<t.near||c>t.far))return{distance:c,point:Si.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ti=new W,Ei=new W,Di=class extends Ci{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ti.fromBufferAttribute(t,e),Ei.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ti.distanceTo(Ei);e.setAttribute(`lineDistance`,new Yn(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Oi=class extends Ci{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ki=class extends pr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ai=new K,ji=new vr,Mi=new $n,Ni=new W,Pi=class extends an{constructor(e=new sr,t=new ki){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mi.copy(n.boundingSphere),Mi.applyMatrix4(r),Mi.radius+=i,e.ray.intersectsSphere(Mi)===!1)return;Ai.copy(r).invert(),ji.copy(e.ray).applyMatrix4(Ai);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ni.fromBufferAttribute(l,n),Fi(Ni,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ni.fromBufferAttribute(l,a),Fi(Ni,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Fi(e,t,n,r,i,a,o){let s=ji.distanceSqToPoint(e);if(s<n){let n=new W;ji.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ii=class extends Et{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Li=class extends Et{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new St(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ri=class extends Li{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zi=class extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bi=class e extends sr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Yn(c,3)),this.setAttribute(`normal`,new Yn(l,3)),this.setAttribute(`uv`,new Yn(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Vi=class e extends sr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Yn(u,3)),this.setAttribute(`normal`,new Yn(d,3)),this.setAttribute(`uv`,new Yn(f,2));function _(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hi=class e extends Vi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ui=class e extends sr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Yn(i,3)),this.setAttribute(`normal`,new Yn(i.slice(),3)),this.setAttribute(`uv`,new Yn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Wi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new K;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gi=class extends Wi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ki=class extends Gi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function qi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ji=new W,Yi=new W,Xi=new qi,Zi=new qi,Qi=new qi,$i=class extends Wi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Yi.subVectors(r[0],r[1]).add(r[0]),c=Yi);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ji.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ji),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Xi.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Zi.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Qi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Xi.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Zi.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Qi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Xi.calc(s),Zi.calc(s),Qi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ea(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ta(e,t){let n=1-e;return n*n*t}function na(e,t){return 2*(1-e)*e*t}function ra(e,t){return e*e*t}function ia(e,t,n,r){return ta(e,t)+na(e,n)+ra(e,r)}function aa(e,t){let n=1-e;return n*n*n*t}function oa(e,t){let n=1-e;return 3*n*n*e*t}function sa(e,t){return 3*(1-e)*e*e*t}function ca(e,t){return e*e*e*t}function la(e,t,n,r,i){return aa(e,t)+oa(e,n)+sa(e,r)+ca(e,i)}var ua=class extends Wi{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(la(e,r.x,i.x,a.x,o.x),la(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends Wi{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(la(e,r.x,i.x,a.x,o.x),la(e,r.y,i.y,a.y,o.y),la(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends Wi{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Wi{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Wi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ia(e,r.x,i.x,a.x),ia(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Wi{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ia(e,r.x,i.x,a.x),ia(e,r.y,i.y,a.y),ia(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ea(o,s.x,c.x,l.x,u.x),ea(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},_a=Object.freeze({__proto__:null,ArcCurve:Ki,CatmullRomCurve3:$i,CubicBezierCurve:ua,CubicBezierCurve3:da,EllipseCurve:Gi,LineCurve:fa,LineCurve3:pa,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ha,SplineCurve:ga}),va=class extends Wi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new _a[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new _a[n.type]().fromJSON(n))}return this}},ya=class extends va{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fa(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ma(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ua(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ga([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Gi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ba=class extends ya{constructor(e){super(e),this.uuid=it(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ya().fromJSON(n))}return this}};function xa(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Sa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=ka(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return wa(a,o,n,s,c,l,0),o}function Sa(e,t,n,r,i){let a;if(i===$a(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Xa(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Xa(i/r|0,e[i],e[i+1],a);return a&&Ha(a,a.next)&&(Za(a),a=a.next),a}function Ca(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ha(n,n.next)||Va(n.prev,n,n.next)===0)){if(Za(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function wa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Pa(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ea(e,r,i,a):Ta(e))t.push(c.i,e.i,l.i),Za(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Da(Ca(e),t),wa(e,t,n,r,i,a,2)):o===2&&Oa(e,t,n,r,i,a):wa(Ca(e),t,n,r,i,a,1);break}}}function Ta(e){let t=e.prev,n=e,r=e.next;if(Va(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&za(i,s,a,c,o,l,m.x,m.y)&&Va(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ea(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Va(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ia(p,m,t,n,r),v=Ia(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&za(s,u,c,d,l,f,y.x,y.y)&&Va(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&za(s,u,c,d,l,f,b.x,b.y)&&Va(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&za(s,u,c,d,l,f,y.x,y.y)&&Va(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&za(s,u,c,d,l,f,b.x,b.y)&&Va(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Da(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ha(r,i)&&Ua(r,n,n.next,i)&&qa(r,i)&&qa(i,r)&&(t.push(r.i,n.i,i.i),Za(n),Za(n.next),n=e=i),n=n.next}while(n!==e);return Ca(n)}function Oa(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ba(o,e)){let s=Ya(o,e);o=Ca(o,o.next),s=Ca(s,s.next),wa(o,t,n,r,i,a,0),wa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ka(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Sa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(La(o))}i.sort(Aa);for(let e=0;e<i.length;e++)n=ja(i[e],n);return n}function Aa(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function ja(e,t){let n=Ma(e,t);if(!n)return t;let r=Ya(n,e);return Ca(r,r.next),Ca(n,n.next)}function Ma(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ha(e,n))return n;do{if(Ha(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ra(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);qa(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Na(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Na(e,t){return Va(e.prev,e,t.prev)<0&&Va(t.next,e,e.next)<0}function Pa(e,t,n,r){let i=e;do i.z===0&&(i.z=Ia(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Fa(i)}function Fa(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ia(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function La(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ra(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function za(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ra(e,t,n,r,i,a,o,s)}function Ba(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ka(e,t)&&(qa(e,t)&&qa(t,e)&&Ja(e,t)&&(Va(e.prev,e,t.prev)||Va(e,t.prev,t))||Ha(e,t)&&Va(e.prev,e,e.next)>0&&Va(t.prev,t,t.next)>0)}function Va(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ha(e,t){return e.x===t.x&&e.y===t.y}function Ua(e,t,n,r){let i=Ga(Va(e,t,n)),a=Ga(Va(e,t,r)),o=Ga(Va(n,r,e)),s=Ga(Va(n,r,t));return!!(i!==a&&o!==s||i===0&&Wa(e,n,t)||a===0&&Wa(e,r,t)||o===0&&Wa(n,e,r)||s===0&&Wa(n,t,r))}function Wa(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ga(e){return e>0?1:e<0?-1:0}function Ka(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ua(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function qa(e,t){return Va(e.prev,e,e.next)<0?Va(e,t,e.next)>=0&&Va(e,e.prev,t)>=0:Va(e,t,e.prev)<0||Va(e,e.next,t)<0}function Ja(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Ya(e,t){let n=Qa(e.i,e.x,e.y),r=Qa(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Xa(e,t,n,r){let i=Qa(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Za(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Qa(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $a(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var eo=class{static triangulate(e,t,n=2){return xa(e,t,n)}},to=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];no(e),ro(n,e);let a=e.length;t.forEach(no);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ro(n,t[e]);let o=eo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function no(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ro(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var io=class e extends sr{constructor(e=new ba([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new Yn(r,3)),this.setAttribute(`uv`,new Yn(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ao:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!to.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];to.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],ee,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];ee=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ee[e]=A(t[e],t[r],t[i]);M.push(ee),N=N.concat(ee)}let P;if(p===0)P=to.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];ee=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],ee[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=to.triangulateShape(e,t)}let F=P.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ee=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],ee[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}ne(),re();function ne(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=P[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=P[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=P[e];oe(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=P[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function re(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){I(e),I(t),I(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ce(o[0]),ce(o[1]),ce(o[2])}function se(e,t,i,a){I(e),I(t),I(a),I(t),I(i),I(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ce(s[0]),ce(s[1]),ce(s[3]),ce(s[1]),ce(s[2]),ce(s[3])}function I(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ce(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return oo(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new _a[i.type]().fromJSON(i)),new e(r,t.options)}},ao={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function oo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var so=class e extends Ui{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},co=class e extends sr{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=H(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Yn(a,3)),this.setAttribute(`uv`,new Yn(o,2)),this.setAttribute(`normal`,new Yn(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},lo=class e extends Ui{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},uo=class e extends sr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Yn(p,3)),this.setAttribute(`normal`,new Yn(m,3)),this.setAttribute(`uv`,new Yn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},fo=class e extends sr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Yn(s,3)),this.setAttribute(`normal`,new Yn(c,3)),this.setAttribute(`uv`,new Yn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},po=class e extends sr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Yn(p,3)),this.setAttribute(`normal`,new Yn(m,3)),this.setAttribute(`uv`,new Yn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},mo=class e extends sr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Yn(c,3)),this.setAttribute(`normal`,new Yn(l,3)),this.setAttribute(`uv`,new Yn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ho(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_o(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_o(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function go(e){let t={};for(let n=0;n<e.length;n++){let r=ho(e[n]);for(let e in r)t[e]=r[e]}return t}function _o(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gt.workingColorSpace}var bo={clone:ho,merge:go},xo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,So=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Co=class extends pr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xo,this.fragmentShader=So,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=vo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Dt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new K().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wo=class extends Co{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},To=class extends pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=z,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eo=class extends pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Do(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Oo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ko=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ao=class extends ko{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pe,endingEnd:Pe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case R:i=e,o=2*t-n;break;case Fe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case R:a=e,s=2*n-t;break;case Fe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},jo=class extends ko{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Mo=class extends ko{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},No=class extends ko{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Io(n,t,g,y,r);i[p]=Po(x,o,_,b,m)}return i}};function Po(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Fo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Io(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Po(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Fo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Lo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Oo(e.settings)&&(n.settings={inTangents:Do(e.settings.inTangents,Array),outTangents:Do(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new No(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case je:t=this.InterpolantFactoryMethodDiscrete;break;case L:t=this.InterpolantFactoryMethodLinear;break;case Me:t=this.InterpolantFactoryMethodSmooth;break;case Ne:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return je;case this.InterpolantFactoryMethodLinear:return L;case this.InterpolantFactoryMethodSmooth:return Me;case this.InterpolantFactoryMethodBezier:return Ne}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Oo(this.settings)&&(Ro(this.settings.inTangents,e),Ro(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ge(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Me,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Oo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ro(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Lo.prototype.ValueTypeName=``,Lo.prototype.TimeBufferType=Float32Array,Lo.prototype.ValueBufferType=Float32Array,Lo.prototype.DefaultInterpolation=L;var zo=class extends Lo{constructor(e,t,n){super(e,t,n)}};zo.prototype.ValueTypeName=`bool`,zo.prototype.ValueBufferType=Array,zo.prototype.DefaultInterpolation=je,zo.prototype.InterpolantFactoryMethodLinear=void 0,zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Lo{constructor(e,t,n,r){super(e,t,n,r)}};Bo.prototype.ValueTypeName=`color`;var Vo=class extends Lo{constructor(e,t,n,r){super(e,t,n,r)}};Vo.prototype.ValueTypeName=`number`;var Ho=class extends ko{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)lt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Uo=class extends Lo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}};Uo.prototype.ValueTypeName=`quaternion`,Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Lo{constructor(e,t,n){super(e,t,n)}};Wo.prototype.ValueTypeName=`string`,Wo.prototype.ValueBufferType=Array,Wo.prototype.DefaultInterpolation=je,Wo.prototype.InterpolantFactoryMethodLinear=void 0,Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Lo{constructor(e,t,n,r){super(e,t,n,r)}};Go.prototype.ValueTypeName=`vector`;var Ko=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qo=class extends Ko{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jo=new K,Yo=new W,Xo=new W,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new K,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yo),Xo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Jo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Jo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qo=new W,$o=new lt,es=new W,ts=class extends an{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new K,this.projectionMatrix=new K,this.projectionMatrixInverse=new K,this.coordinateSystem=Ue,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qo,$o,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,$o,es.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Qo,$o,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,$o,es.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new W,rs=new U,is=new U,as=class extends ts{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rt*2*Math.atan(Math.tan(nt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,rs,is),t.subVectors(is,rs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},os=class extends ts{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ss=class extends Zo{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends Ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new ss}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ls=class extends sr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},us=-90,ds=1,fs=class extends an{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new as(us,ds,e,t);r.layers=this.layers,this.add(r);let i=new as(us,ds,e,t);i.layers=this.layers,this.add(i);let a=new as(us,ds,e,t);a.layers=this.layers,this.add(a);let o=new as(us,ds,e,t);o.layers=this.layers,this.add(o);let s=new as(us,ds,e,t);s.layers=this.layers,this.add(s);let c=new as(us,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ps=class extends as{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ms=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=hs.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function hs(){this._document.hidden===!1&&this.reset()}var gs=`\\[\\]\\.:\\/`,_s=RegExp(`[\\[\\]\\.:\\/]`,`g`),vs=`[^\\[\\]\\.:\\/]`,ys=`[^`+gs.replace(`\\.`,``)+`]`,bs=`((?:WC+[\\/:])*)`.replace(`WC`,vs),xs=`(WCOD+)?`.replace(`WCOD`,ys),Ss=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,vs),Cs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,vs),ws=RegExp(`^`+bs+xs+Ss+Cs+`$`),Ts=[`material`,`materials`,`bones`,`map`],Es=class{constructor(e,t,n){let r=n||Ds.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ds=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_s,``)}static parseTrackName(e){let t=ws.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ts.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;V(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ds.Composite=Es,Ds.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ds.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ds.prototype.GetterByBindingType=[Ds.prototype._getValue_direct,Ds.prototype._getValue_array,Ds.prototype._getValue_arrayElement,Ds.prototype._getValue_toArray],Ds.prototype.SetterByBindingTypeAndVersioning=[[Ds.prototype._setValue_direct,Ds.prototype._setValue_direct_setNeedsUpdate,Ds.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ds.prototype._setValue_array,Ds.prototype._setValue_array_setNeedsUpdate,Ds.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ds.prototype._setValue_arrayElement,Ds.prototype._setValue_arrayElement_setNeedsUpdate,Ds.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ds.prototype._setValue_fromArray,Ds.prototype._setValue_fromArray_setNeedsUpdate,Ds.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Os=new K,ks=class{constructor(e,t,n=0,r=1/0){this.ray=new vr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ht,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Os.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Os),this}intersectObject(e,t=!0,n=[]){return js(e,this,n,t),n.sort(As),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)js(e[r],this,n,t);return n.sort(As),n}};function As(e,t){return e.distance-t.distance}function js(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)js(r[e],t,n,!0)}}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Ms=new W,Ns=new W,Ps=new W,Fs=new W,Is=new W,Ls=new W,Rs=new W,zs=class{constructor(e=new W,t=new W){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Ms.subVectors(e,this.start),Ns.subVectors(this.end,this.start);let n=Ns.dot(Ns);if(n===0)return 0;let r=Ns.dot(Ms)/n;return t&&(r=H(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=Ls,n=Rs){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;Ps.subVectors(c,o),Fs.subVectors(l,s),Is.subVectors(o,s);let u=Ps.dot(Ps),d=Fs.dot(Fs),f=Fs.dot(Is);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.sub(n),t.dot(t);if(u<=r)i=0,a=f/d,a=H(a,0,1);else{let e=Ps.dot(Is);if(d<=r)a=0,i=H(-e/u,0,1);else{let t=Ps.dot(Fs),n=u*d-t*t;i=n===0?0:H((t*f-e*d)/n,0,1),a=(t*i+f)/d,a<0?(a=0,i=H(-e/u,0,1)):a>1&&(a=1,i=H((t-e)/u,0,1))}}return t.copy(o).addScaledVector(Ps,i),n.copy(s).addScaledVector(Fs,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Bs(e,t,n,r){let i=Vs(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case O:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case j:return e*t*4/i.components*i.byteLength;case M:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case re:return Math.max(e,16)*Math.max(t,8)/4;case F:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case we:case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16;case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Vs(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function Hs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Us(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ws={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,lights_fragment_begin:`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Y={common:{diffuse:{value:new q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new W},probesMax:{value:new W},probesResolution:{value:new W}},points:{diffuse:{value:new q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new q(16777215)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},Gs={basic:{uniforms:go([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:Ws.meshbasic_vert,fragmentShader:Ws.meshbasic_frag},lambert:{uniforms:go([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:Ws.meshlambert_vert,fragmentShader:Ws.meshlambert_frag},phong:{uniforms:go([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ws.meshphong_vert,fragmentShader:Ws.meshphong_frag},standard:{uniforms:go([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ws.meshphysical_vert,fragmentShader:Ws.meshphysical_frag},toon:{uniforms:go([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:Ws.meshtoon_vert,fragmentShader:Ws.meshtoon_frag},matcap:{uniforms:go([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:Ws.meshmatcap_vert,fragmentShader:Ws.meshmatcap_frag},points:{uniforms:go([Y.points,Y.fog]),vertexShader:Ws.points_vert,fragmentShader:Ws.points_frag},dashed:{uniforms:go([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ws.linedashed_vert,fragmentShader:Ws.linedashed_frag},depth:{uniforms:go([Y.common,Y.displacementmap]),vertexShader:Ws.depth_vert,fragmentShader:Ws.depth_frag},normal:{uniforms:go([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:Ws.meshnormal_vert,fragmentShader:Ws.meshnormal_frag},sprite:{uniforms:go([Y.sprite,Y.fog]),vertexShader:Ws.sprite_vert,fragmentShader:Ws.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ws.background_vert,fragmentShader:Ws.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:Ws.backgroundCube_vert,fragmentShader:Ws.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ws.cube_vert,fragmentShader:Ws.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ws.equirect_vert,fragmentShader:Ws.equirect_frag},distance:{uniforms:go([Y.common,Y.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ws.distance_vert,fragmentShader:Ws.distance_frag},shadow:{uniforms:go([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:Ws.shadow_vert,fragmentShader:Ws.shadow_frag}};Gs.physical={uniforms:go([Gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:Ws.meshphysical_vert,fragmentShader:Ws.meshphysical_frag};var Ks={r:0,b:0,g:0},qs=new K,Js=new G;Js.set(-1,0,0,0,1,0,0,0,1);function Ys(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new jr(new Bi(1,1,1),new Co({name:`BackgroundCubeMaterial`,uniforms:ho(Gs.backgroundCube.uniforms),vertexShader:Gs.backgroundCube.vertexShader,fragmentShader:Gs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Js),l.material.toneMapped=gt.getTransfer(i.colorSpace)!==ze,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new jr(new uo(2,2),new Co({name:`BackgroundMaterial`,uniforms:ho(Gs.background.uniforms),vertexShader:Gs.background.vertexShader,fragmentShader:Gs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=gt.getTransfer(i.colorSpace)!==ze,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ks,yo(e)),n.buffers.color.setClear(Ks.r,Ks.g,Ks.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Xs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Zs(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Qs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function $s(e){let t=this,n=null,r=0,i=!1,a=!1,o=new dr,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ec=4,tc=6,nc=20,rc=256,ic=new os,ac=new q,oc=null,sc=0,cc=0,lc=!1,uc=new W,dc=new W,fc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=uc}=i;oc=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(oc,sc,cc),this._renderer.xr.enabled=lc,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oc=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:w,colorSpace:Le,depthBuffer:!1},r=mc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=pc(r)),this._blurMaterial=_c(r,e,t),this._ggxMaterial=gc(r,e,t)}return r}_compileMaterial(e){let t=new jr(new sr,e);this._renderer.compile(t,ic)}_sceneToCubeUV(e,t,n,r,i){let a=new as(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(ac),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new jr(new Bi,new yr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(ac),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;hc(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vc());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;hc(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,ic)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-ec?n-d+ec:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,hc(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,ic),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,hc(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,ic)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];hc(t,3*l*(r>this._lodMax-ec?r-this._lodMax+ec:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,ic)}};function pc(e){let t=[],n=[],r=e,i=e-ec+1+tc;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?dc.set(1,r,n):e===1?dc.set(-n,1,-r):e===2?dc.set(-n,r,1):e===3?dc.set(-1,r,-n):e===4?dc.set(-n,-1,r):dc.set(n,r,-1),dc.toArray(l,(e*6+t)*3)}}let u=new sr;u.setAttribute(`position`,new J(c,3)),u.setAttribute(`outputDirection`,new J(l,3)),n.push(new jr(u,null)),r>ec&&r--}return{lodMeshes:n,sizeLods:t}}function mc(e,t,n){let r=new kt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function hc(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function gc(e,t,n){return new Co({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:rc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _c(e,t,n){return new Co({name:`SphericalGaussianBlur`,defines:{SAMPLES:nc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:bc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function vc(){return new Co({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function yc(){return new Co({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function bc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var xc=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ii(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Bi(5,5,5),i=new Co({name:`CubemapFromEquirect`,uniforms:ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new jr(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new fs(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Sc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new xc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new fc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new fc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Cc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ze(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wc(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?Jn:qn)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Tc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Ec(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Dc(e,t,n){let r=new WeakMap,i=new Dt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new At(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new U(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Oc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var kc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ac(e,t,n,r,i,a){let o=new kt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new sr;l.setAttribute(`position`,new Yn([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new Yn([0,2,0,0,2,0],2));let u=new wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new jr(l,u),f=new os(-1,1,1,-1,0,1),p=null,m=null,h=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new kt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new kt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,h=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},gt.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=kc[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(d,f),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var jc=new Et,Mc=new Li(1,1),Nc=new At,Pc=new jt,Fc=new Ii,Ic=[],Lc=[],Rc=new Float32Array(16),zc=new Float32Array(9),Bc=new Float32Array(4);function Vc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ic[i];if(a===void 0&&(a=new Float32Array(i),Ic[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Hc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Uc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Wc(e,t){let n=Lc[t];n===void 0&&(n=new Int32Array(t),Lc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hc(n,t))return;e.uniform2fv(this.addr,t),Uc(n,t)}}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Hc(n,t))return;e.uniform3fv(this.addr,t),Uc(n,t)}}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hc(n,t))return;e.uniform4fv(this.addr,t),Uc(n,t)}}function Yc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Uc(n,t)}else{if(Hc(n,r))return;Bc.set(r),e.uniformMatrix2fv(this.addr,!1,Bc),Uc(n,r)}}function Xc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Uc(n,t)}else{if(Hc(n,r))return;zc.set(r),e.uniformMatrix3fv(this.addr,!1,zc),Uc(n,r)}}function Zc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Uc(n,t)}else{if(Hc(n,r))return;Rc.set(r),e.uniformMatrix4fv(this.addr,!1,Rc),Uc(n,r)}}function Qc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hc(n,t))return;e.uniform2iv(this.addr,t),Uc(n,t)}}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hc(n,t))return;e.uniform3iv(this.addr,t),Uc(n,t)}}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hc(n,t))return;e.uniform4iv(this.addr,t),Uc(n,t)}}function nl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hc(n,t))return;e.uniform2uiv(this.addr,t),Uc(n,t)}}function il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hc(n,t))return;e.uniform3uiv(this.addr,t),Uc(n,t)}}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hc(n,t))return;e.uniform4uiv(this.addr,t),Uc(n,t)}}function ol(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Mc.compareFunction=n.isReversedDepthBuffer()?518:515,a=Mc):a=jc,n.setTexture2D(t||a,i)}function sl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Pc,i)}function cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Fc,i)}function ll(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Nc,i)}function ul(e){switch(e){case 5126:return Gc;case 35664:return Kc;case 35665:return qc;case 35666:return Jc;case 35674:return Yc;case 35675:return Xc;case 35676:return Zc;case 5124:case 35670:return Qc;case 35667:case 35671:return $c;case 35668:case 35672:return el;case 35669:case 35673:return tl;case 5125:return nl;case 36294:return rl;case 36295:return il;case 36296:return al;case 35678:case 36198:case 36298:case 36306:case 35682:return ol;case 35679:case 36299:case 36307:return sl;case 35680:case 36300:case 36308:case 36293:return cl;case 36289:case 36303:case 36311:case 36292:return ll}}function dl(e,t){e.uniform1fv(this.addr,t)}function fl(e,t){let n=Vc(t,this.size,2);e.uniform2fv(this.addr,n)}function pl(e,t){let n=Vc(t,this.size,3);e.uniform3fv(this.addr,n)}function ml(e,t){let n=Vc(t,this.size,4);e.uniform4fv(this.addr,n)}function hl(e,t){let n=Vc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gl(e,t){let n=Vc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _l(e,t){let n=Vc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vl(e,t){e.uniform1iv(this.addr,t)}function yl(e,t){e.uniform2iv(this.addr,t)}function bl(e,t){e.uniform3iv(this.addr,t)}function xl(e,t){e.uniform4iv(this.addr,t)}function Sl(e,t){e.uniform1uiv(this.addr,t)}function Cl(e,t){e.uniform2uiv(this.addr,t)}function wl(e,t){e.uniform3uiv(this.addr,t)}function Tl(e,t){e.uniform4uiv(this.addr,t)}function El(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Mc:jc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Dl(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Pc,a[e])}function Ol(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Fc,a[e])}function kl(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Nc,a[e])}function Al(e){switch(e){case 5126:return dl;case 35664:return fl;case 35665:return pl;case 35666:return ml;case 35674:return hl;case 35675:return gl;case 35676:return _l;case 5124:case 35670:return vl;case 35667:case 35671:return yl;case 35668:case 35672:return bl;case 35669:case 35673:return xl;case 5125:return Sl;case 36294:return Cl;case 36295:return wl;case 36296:return Tl;case 35678:case 36198:case 36298:case 36306:case 35682:return El;case 35679:case 36299:case 36307:return Dl;case 35680:case 36300:case 36308:case 36293:return Ol;case 36289:case 36303:case 36311:case 36292:return kl}}var jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ul(t.type)}},Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Al(t.type)}},Nl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function Fl(e,t){e.seq.push(t),e.map[t.id]=t}function Il(e,t,n){let r=e.name,i=r.length;for(Pl.lastIndex=0;;){let a=Pl.exec(r),o=Pl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Fl(n,l===void 0?new jl(s,e,t):new Ml(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Nl(s),Fl(n,e)),n=e}}}var Ll=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Il(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Rl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var zl=37297,Bl=0;function Vl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Hl=new G;function Ul(e){gt._getMatrix(Hl,gt.workingColorSpace,e);let t=`mat3( ${Hl.elements.map(e=>e.toFixed(4))} )`;switch(gt.getTransfer(e)){case Re:return[t,`LinearTransferOETF`];case ze:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Wl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Vl(e.getShaderSource(t),r)}return i}function Gl(e,t){let n=Ul(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Kl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ql(e,t){let n=Kl[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Jl=new W;function Yl(){return gt.getLuminanceCoefficients(Jl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Jl.x.toFixed(4)}, ${Jl.y.toFixed(4)}, ${Jl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Xl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter($l).join(`
`)}function Zl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ql(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function $l(e){return e!==``}function eu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nu=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(e){return e.replace(nu,au)}var iu=new Map;function au(e,t){let n=Ws[t];if(n===void 0){let e=iu.get(t);if(e!==void 0)n=Ws[e],B(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return ru(n)}var ou=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(e){return e.replace(ou,cu)}function cu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function lu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var uu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function du(e){return uu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var fu={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function pu(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:fu[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var mu={302:`ENVMAP_MODE_REFRACTION`};function hu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:mu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var gu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _u(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:gu[e.combine]||`ENVMAP_BLENDING_NONE`}function vu(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function yu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=du(n),l=pu(n),u=hu(n),d=_u(n),f=vu(n),p=Xl(n),m=Zl(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter($l).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter($l).join(`
`),_.length>0&&(_+=`
`)):(g=[lu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter($l).join(`
`),_=[lu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ws.tonemapping_pars_fragment,n.toneMapping===0?``:ql(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ws.colorspace_pars_fragment,Gl(`linearToOutputTexel`,n.outputColorSpace),Yl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter($l).join(`
`)),o=ru(o),o=eu(o,n),o=tu(o,n),s=ru(s),s=eu(s,n),s=tu(s,n),o=su(o),s=su(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Rl(i,i.VERTEX_SHADER,y),S=Rl(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Wl(i,x,`vertex`),n=Wl(i,S,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Ll(i,h),T=Ql(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,zl)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Bl++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var bu=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Su(e),t.set(e,n)),n}},Su=class{constructor(e){this.id=bu++,this.code=e,this.usedTimes=0}};function Cu(e){return e===1030||e===37490||e===36285}function wu(e,t,n,r,i,a){let o=new Ht,s=new xu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Gs[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),ee=h.isInstancedMesh===!0,N=h.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,te=!!x,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,I=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=le&&!!i.anisotropyMap,_e=ue&&!!i.clearcoatMap,ve=ue&&!!i.clearcoatNormalMap,ye=ue&&!!i.clearcoatRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,Ce=me&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=he&&!!i.transmissionMap,Oe=he&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,je=i.alphaTest>0,L=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:N,batchingColor:N&&h._colorsTexture!==null,instancing:ee,instancingColor:ee&&h.instanceColor!==null,instancingMorph:ee&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapCubeUVHeight:S,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&Cu(i.normalMap.format),metalnessMap:I,roughnessMap:ce,anisotropy:le,anisotropyMap:ge,clearcoat:ue,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:he,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:L,combine:i.combine,mapUv:P&&m(i.map.channel),aoMapUv:ne&&m(i.aoMap.channel),lightMapUv:re&&m(i.lightMap.channel),bumpMapUv:ie&&m(i.bumpMap.channel),normalMapUv:ae&&m(i.normalMap.channel),displacementMapUv:oe&&m(i.displacementMap.channel),emissiveMapUv:se&&m(i.emissiveMap.channel),metalnessMapUv:I&&m(i.metalnessMap.channel),roughnessMapUv:ce&&m(i.roughnessMap.channel),anisotropyMapUv:ge&&m(i.anisotropyMap.channel),clearcoatMapUv:_e&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&m(i.sheenRoughnessMap.channel),specularMapUv:we&&m(i.specularMap.channel),specularColorMapUv:Te&&m(i.specularColorMap.channel),specularIntensityMapUv:Ee&&m(i.specularIntensityMap.channel),transmissionMapUv:De&&m(i.transmissionMap.channel),thicknessMapUv:Oe&&m(i.thicknessMap.channel),alphaMapUv:Ae&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(P||Ae),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&gt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&gt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Gs[t];n=bo.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new yu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Tu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Eu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Du(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ou(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Eu),r.length>1&&r.sort(t||Du),i.length>1&&i.sort(t||Du)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ku(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ou,e.set(t,[i])):n>=r.length?(i=new Ou,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Au(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new q};break;case`SpotLight`:n={position:new W,direction:new W,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function ju(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Mu=0;function Nu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Pu(e){let t=new Au,n=ju(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new K,o=new K;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Nu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Mu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Fu(e){let t=new Pu(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Iu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Fu(e),t.set(n,[a])):r>=i.length?(a=new Fu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Lu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ru=`uniform sampler2D shadow_pass;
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
}`,zu=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Bu=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Vu=new K,Hu=new W,Uu=new W;function Wu(e,t,n){let i=new qr,a=new U,s=new U,c=new Dt,l=new To,u=new Eo,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Co({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:Lu,fragmentShader:Ru}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new sr;y.setAttribute(`position`,new J(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new jr(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new kt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Li(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new xc(a.x),p.map.depthTexture=new Ri(a.x,m)):(p.map=new kt(a.x,a.y),p.map.depthTexture=new Li(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Hu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Hu),Uu.copy(e.position),Uu.add(zu[t]),e.up.copy(Bu[t]),e.lookAt(Uu),e.updateMatrixWorld(),n.makeTranslation(-Hu.x,-Hu.y,-Hu.z),Vu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Vu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new kt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)E(c[e],r,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Gu(e,t){function n(){let t=!1,n=new Dt,r=null,i=new Dt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=$e[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),ee=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),ee=N>=1);let F=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Dt().fromArray(ne),ae=new Dt().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),I(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),I(e.CULL_FACE),me(0);function I(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(I(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?ce(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?ce(e.CULL_FACE):(I(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(ee&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function be(t){t?I(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function Se(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function Ce(){let t=te[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function L(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Me(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function R(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function Fe(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function z(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ie(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,te={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:I,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:L,texImage3D:Me,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:z,uniformBlockBinding:Ie,texStorage2D:Ae,texStorage3D:je,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:R,viewport:Fe,reset:Le}}function Ku(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):Ke(`canvas`)}function T(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.generateMipmaps}function O(e){l.generateMipmap(e)}function k(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function A(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Re:gt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function j(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=e.target;t.removeEventListener(`dispose`,ee),P(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function N(e){let t=e.target;t.removeEventListener(`dispose`,N),te(t)}function P(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&F(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function F(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function te(e){let t=f.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),f.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=f.get(n[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(n[e])}f.remove(e)}let ne=0;function re(){ne=0}function ie(){return ne}function ae(e){ne=e}function oe(){let e=ne;return e>=p.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ne+=1,e}function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(e,t){let n=f.get(e);if(e.isVideoTexture&&L(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ce(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ve(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))}function le(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ve(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function ue(e,t){let n=f.get(e);e.isCubeDepthTexture!==!0&&e.version>0&&n.__version!==e.version?ye(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let de={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},fe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},pe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function me(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,de[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,de[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,de[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,fe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,fe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,pe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function he(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ee));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=se(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&F(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ge(r.start,t.width,4),c=ge(n.start,t.width,4);r.start<=o+1&&s===c&&ge(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ve(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=he(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=gt.getPrimaries(gt.workingColorSpace),n=t.colorSpace===``?null:gt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=T(t.image,!1,p.maxTextureSize);e=Me(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=A(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);me(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=j(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&_e(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Bs(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Bs(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Ne(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Ne(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);D(t)&&O(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n){if(t.image.length!==6)return;let r=he(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=gt.getPrimaries(gt.workingColorSpace),o=t.colorSpace===``?null:gt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=T(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Me(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=A(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);me(l.TEXTURE_CUBE_MAP,t);let C;if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Ne(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}D(t)&&O(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=A(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),je(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ae(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function xe(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=j(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;je(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ae(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ae(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=A(i.internalFormat,a,o,i.normalized,i.colorSpace);je(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ae(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ae(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Se(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);if(i.__renderTarget=t,(!i.__webglTexture||t.depthTexture.image.width!==t.width||t.depthTexture.image.height!==t.height)&&(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),r){if(i.__webglInit===void 0&&(i.__webglInit=!0,t.depthTexture.addEventListener(`dispose`,ee)),i.__webglTexture===void 0){i.__webglTexture=l.createTexture(),d.bindTexture(l.TEXTURE_CUBE_MAP,i.__webglTexture),me(l.TEXTURE_CUBE_MAP,t.depthTexture);let e=m.convert(t.depthTexture.format),n=m.convert(t.depthTexture.type),r;t.depthTexture.format===1026?r=l.DEPTH_COMPONENT24:t.depthTexture.format===1027&&(r=l.DEPTH24_STENCIL8);for(let i=0;i<6;i++)l.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,r,t.width,t.height,0,e,n,null)}}else I(t.depthTexture,0);let a=i.__webglTexture,o=Ae(t),s=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,c=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)je(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else if(t.depthTexture.format===1027)je(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Se(t.__webglFramebuffer[n],e,n);else{let n=e.texture.mipmaps;n&&n.length>0?Se(t.__webglFramebuffer[0],e,0):Se(t.__webglFramebuffer,e,0)}}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),xe(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),xe(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}}d.bindFramebuffer(l.FRAMEBUFFER,null)}function we(e,t,n){let r=f.get(e);t!==void 0&&be(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ce(e)}function Te(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,N);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&je(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=A(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ae(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),xe(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),me(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)be(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else be(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)&&O(l.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),me(o,r),be(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),D(r)&&O(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),me(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)be(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else be(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);D(t)&&O(i),d.unbindTexture()}e.depthBuffer&&Ce(e)}function Ee(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)){let t=k(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),O(t),d.unbindTexture()}}}let De=[],Oe=[];function ke(e){if(e.samples>0){if(je(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer);let c=e.texture.mipmaps;c&&c.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(De.length=0,Oe.length=0,De.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&(De.push(a),Oe.push(a),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,Oe)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,De))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Ae(e){return Math.min(p.maxSamples,e.samples)}function je(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function L(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=oe,this.resetTextureUnits=re,this.getTextureUnits=ie,this.setTextureUnits=ae,this.setTexture2D=I,this.setTexture2DArray=ce,this.setTexture3D=le,this.setTextureCube=ue,this.rebindTextures=we,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=je,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function qu(e,t){function n(n,r=``){let i,a=gt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ju=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yu=`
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

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Co({vertexShader:Ju,fragmentShader:Yu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jr(new uo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Xu,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new U,k=null,A=null,j=new as;j.viewport=new Dt;let M=new as;M.viewport=new Dt;let ee=[j,M],N=new ps,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new cn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new cn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new cn,C[e]=t),t.getHandSpace()};function te(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}P=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new kt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Li(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new kt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let ie=new W,ae=new W;function oe(e,t,n){ie.setFromMatrixPosition(t.matrixWorld),ae.setFromMatrixPosition(n.matrixWorld);let r=ie.distanceTo(ae),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=M.near=j.near=t,N.far=M.far=j.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,M.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;se(N,i);for(let e=0;e<a.length;e++)se(a[e],i);a.length===2?oe(N,j,M):N.projectionMatrix.copy(j.projectionMatrix),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),I(e,N,i)};function I(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ee[n];o===void 0&&(o=new as,o.layers.enable(n),o.viewport=new Dt,ee[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new zi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let ue=new Hs;ue.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},Qu=new K,$u=new G;$u.set(-1,0,0,0,1,0,0,0,1);function ed(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,yo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Qu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply($u),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function td(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return V(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var nd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rd=null;function id(){return rd===null&&(rd=new Pr(nd,16,16,k,g),rd.name=`DFG_LUT`,rd.minFilter=o,rd.magFilter=o,rd.wrapS=t,rd.wrapT=t,rd.generateMipmaps=!1,rd.needsUpdate=!0),rd}var ad=class{constructor(e={}){let{canvas:t=qe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([j,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D=new W,k=null,M=null,ee=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=Ie;let oe=0,se=0,I=null,ce=-1,le=null,ue=new Dt,de=new Dt,fe=null,pe=new q(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new Dt(0,0,he,ge),xe=new Dt(0,0,he,ge),Se=!1,Ce=new qr,we=!1,Te=!1,Ee=new K,De=new W,Oe=new Dt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return I===null?_e:1}let L=n;function Me(e,n){return t.getContext(e,n)}let Ne,Pe,R,Fe,z,Le,Re,ze,Be,Ve,He,We,Ge,Ke,Je,Xe,Ze,$e,et,tt,nt,rt,it;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,ot,!1),t.addEventListener(`webglcontextrestored`,st,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),L===null){let t=`webgl2`;if(L=Me(t,e),L===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}H()}catch(e){throw t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),V(`WebGLRenderer: `+e.message),e}function H(){Ne=new Cc(L),Ne.init(),nt=new qu(L,Ne),Pe=new Qs(L,Ne,e,nt),R=new Gu(L,Ne),Pe.reversedDepthBuffer&&h&&R.buffers.depth.setReversed(!0),re=L.createFramebuffer(),ie=L.createFramebuffer(),ae=L.createFramebuffer(),Fe=new Ec(L),z=new Tu,Le=new Ku(L,Ne,R,z,Pe,nt,Fe),Re=new Sc(F),ze=new Us(L),rt=new Xs(L,ze),Be=new wc(L,ze,Fe,rt),Ve=new Oc(L,Be,ze,rt,Fe),$e=new Dc(L,Pe,Le),Je=new $s(z),He=new wu(F,Re,Ne,Pe,rt,Je),We=new ed(F,z),Ge=new ku,Ke=new Iu(Ne),Ze=new Ys(F,Re,R,Ve,x,s),Xe=new Wu(F,Ve,Pe),it=new td(L,Fe,Pe,R),et=new Zs(L,Ne,Fe),tt=new Tc(L,Ne,Fe),Fe.programs=He.programs,F.capabilities=Pe,F.extensions=Ne,F.properties=z,F.renderLists=Ge,F.shadowMap=Xe,F.state=R,F.info=Fe}S!==1009&&(P=new Ac(S,t.width,t.height,o,r,i));let at=new Zu(F,L);this.xr=at,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){at.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(ue.copy(be).multiplyScalar(_e).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(_e).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=C.has(t)}if(e){let e=I.texture.type,t=w.has(e),n=Ze.getClearColor(),r=Ze.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,L.clearBufferuiv(L.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferiv(L.COLOR,0,E))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ot,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),Ze.dispose(),Ge.dispose(),Ke.dispose(),z.dispose(),Re.dispose(),Ve.dispose(),rt.dispose(),it.dispose(),He.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,pt),at.removeEventListener(`sessionend`,mt),ht.stop()};function ot(e){e.preventDefault(),Ye(`WebGLRenderer: Context Lost.`),te=!0}function st(){Ye(`WebGLRenderer: Context Restored.`),te=!1;let e=Fe.autoReset,t=Xe.enabled,n=Xe.autoUpdate,r=Xe.needsUpdate,i=Xe.type;H(),Fe.autoReset=e,Xe.enabled=t,Xe.autoUpdate=n,Xe.needsUpdate=r,Xe.type=i}function ct(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function U(e){let t=e.target;t.removeEventListener(`dispose`,U),lt(t)}function lt(e){ut(e),z.remove(e)}function ut(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Et(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=et;if(c!==null&&(h=ze.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*je()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*je()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ze.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function dt(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),we===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,St(e,t,r),e.side=0,e.needsUpdate=!0,St(e,t,r),e.side=2):St(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),M=Ke.get(n),M.init(t),N.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),ne!==null&&ne.updateLights(M.state.lightsArray),Te=this.localClippingEnabled,we=Je.init(this.clippingPlanes,Te),we===!0&&Je.setGlobalState(this.clippingPlanes,t),ne!==null&&Xe.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dt(o,n,t,e),r.add(o)}else dt(i,n,t,e),r.add(i)}}),M=N.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let G=null;function ft(e){G&&G(e)}function pt(){ht.stop()}function mt(){ht.start()}let ht=new Hs;ht.setAnimationLoop(ft),typeof self<`u`&&ht.setContext(self),this.setAnimationLoop=function(e){G=e,at.setAnimationLoop(e),e===null?ht.stop():ht.start()},at.addEventListener(`sessionstart`,pt),at.addEventListener(`sessionend`,mt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=P!==null&&(I===null||n)&&P.begin(F,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,I),M=Ke.get(e,N.length),M.init(t),M.state.textureUnits=Le.getTextureUnits(),N.push(M),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ce.setFromProjectionMatrix(Ee,Ue,t.reversedDepth),Te=this.localClippingEnabled,we=Je.init(this.clippingPlanes,Te),k=Ge.get(e,ee.length),k.init(),ee.push(k),at.enabled===!0&&at.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,F.sortObjects)}_t(e,t,0,F.sortObjects),k.finish(),ne!==null&&ne.updateLights(M.state.lightsArray),F.sortObjects===!0&&k.sort(ve,ye),Ae=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ae&&Ze.addToRenderList(k,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),we===!0&&Je.beginShadows();let i=M.state.shadowsArray;if(Xe.render(i,e,t),we===!0&&Je.endShadows(),(r&&P.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];yt(n,r,e,a)}Ae&&Ze.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(k,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Ae&&Ze.render(e),vt(k,e,t)}I!==null&&se===0&&(Le.updateMultisampleRenderTarget(I),Le.updateRenderTargetMipmap(I)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),rt.resetDefaultState(),ce=-1,le=null,N.pop(),N.length>0?(M=N[N.length-1],Le.setTextureUnits(M.state.textureUnits),we===!0&&Je.setGlobalState(F.clippingPlanes,M.state.camera)):M=null,ee.pop(),k=ee.length>0?ee[ee.length-1]:null,ne!==null&&ne.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)M.pushLightProbeGrid(e);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(Ce)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=Ve.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Oe.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(Ce))){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&k.push(e,i,a,n,Oe.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),we===!0&&Je.setGlobalState(F.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new kt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(pe),me=F.getClearAlpha(),me<1&&F.setClearColor(16777215,.5),F.clear(),Ae&&Ze.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),we===!0&&Je.setGlobalState(F.clippingPlanes,r),bt(e,n,r),Le.updateMultisampleRenderTarget(a),Le.updateRenderTargetMipmap(a),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Le.updateMultisampleRenderTarget(a),Le.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(pe,me),p!==void 0&&(r.viewport=p),F.toneMapping=f}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function St(e,t,n){t.isScene!==!0&&(t=ke);let r=z.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Re.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,U),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wt(e,s),d}else s.uniforms=He.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,F),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),wt(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=M.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ll.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wt(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function Et(e,t,n,r,i){t.isScene!==!0&&(t=ke),Le.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?F.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:gt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Re.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=M.state.lights;if(we===!0&&(Te===!0||e!==le)){let t=e===le&&r.id===ce;Je.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=M.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=St(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(R.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==ce&&(ce=r.id,C=!0),v.needsLights){let e=Tt(M.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(L,`projectionMatrix`,e.projectionMatrix),T.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(L,De.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&T.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(L,`sunShadowMap`,y.state.sunShadowMap,Le),y.state.directionalShadowMap.length>0&&T.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,Le),y.state.spotShadowMap.length>0&&T.setValue(L,`spotShadowMap`,y.state.spotShadowMap,Le),y.state.pointShadowMap.length>0&&T.setValue(L,`pointShadowMap`,y.state.pointShadowMap,Le)),i.isSkinnedMesh){T.setOptional(L,i,`bindMatrix`),T.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(L,`boneTexture`,e.boneTexture,Le))}i.isBatchedMesh&&(T.setOptional(L,i,`batchingTexture`),T.setValue(L,`batchingTexture`,i._matricesTexture,Le),T.setOptional(L,i,`batchingIdTexture`),T.setValue(L,`batchingIdTexture`,i._indirectTexture,Le),T.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(L,`batchingColorTexture`,i._colorsTexture,Le));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&$e.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=id()),C){if(T.setValue(L,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&Ot(E,w),a&&r.fog===!0&&We.refreshFogUniforms(E,a),We.refreshMaterialUniforms(E,r,_e,ge,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}Ll.upload(L,Ct(v),E,Le)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ll.upload(L,Ct(v),E,Le),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(L,`center`,i.center),T.setValue(L,`modelViewMatrix`,i.modelViewMatrix),T.setValue(L,`normalMatrix`,i.normalMatrix),T.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,x),it.bind(n,x)}}return x}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)Le.setupRenderTarget(e);else if(o.__hasExternalTextures)Le.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Le.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Le.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).floor(),de.copy(xe).multiplyScalar(_e).floor(),fe=Se;if(n!==0&&(r=re),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(fe),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function jt(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=I===null?null:z.get(I).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=I===null?null:z.get(I).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Qe(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Le.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(Le.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Le.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(Le.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,o,s,f,p,o,s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ie),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,o,s,f,p,o,s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&Le.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Le.setTextureCube(e,0):e.isData3DTexture?Le.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Le.setTexture2DArray(e,0):Le.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){oe=0,se=0,I=null,R.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ue}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}},od=1.25,sd=65535,cd=2**-24,ld=Symbol(`SKIP_GENERATION`),ud={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[ld]:!1};function dd(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function fd(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function pd(e,t){t.set(e)}function md(e,t,n){let r,i;for(let a=0;a<3;a++){let o=a+3;r=e[a],i=t[a],n[a]=r<i?r:i,r=e[o],i=t[o],n[o]=r>i?r:i}}function hd(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function gd(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function _d(e,t){return t[e+15]===sd}function vd(e,t){return t[e+6]}function yd(e,t){return t[e+14]}function bd(e){return e+8}function xd(e,t){return e+t[e+6]*8}function Sd(e,t){return t[e+7]}function Cd(e){return e}function wd(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var Td=32,Ed=(e,t)=>e.candidate-t.candidate,Dd=Array(Td).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Od=new Float32Array(6);function kd(e,t,n,r,i,a){let o=-1,s=0;if(a===0)o=fd(t),o!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)o=fd(e),o!==-1&&(s=Ad(n,r,i,o));else if(a===2){let a=gd(e),c=od*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/Td;if(i<Td/4){let t=[...Dd];t.length=i;let r=0;for(let i=u;i<d;i+=6,r++){let a=t[r];a.candidate=n[i+2*e],a.count=0;let{bounds:o,leftCacheBounds:s,rightCacheBounds:c}=a;for(let e=0;e<3;e++)c[e]=1/0,c[e+3]=-1/0,s[e]=1/0,s[e+3]=-1/0,o[e]=1/0,o[e+3]=-1/0;hd(i,n,o)}t.sort(Ed);let l=i;for(let e=0;e<l;e++){let n=t[e];for(;e+1<l&&t[e+1].candidate===n.candidate;)t.splice(e+1,1),l--}for(let r=u;r<d;r+=6){let i=n[r+2*e];for(let e=0;e<l;e++){let a=t[e];i>=a.candidate?hd(r,n,a.rightCacheBounds):(hd(r,n,a.leftCacheBounds),a.count++)}}for(let n=0;n<l;n++){let r=t[n],l=r.count,u=i-r.count,d=r.leftCacheBounds,f=r.rightCacheBounds,p=0;l!==0&&(p=gd(d)/a);let m=0;u!==0&&(m=gd(f)/a);let h=1+od*(p*l+m*u);h<c&&(o=e,c=h,s=r.candidate)}}else{for(let e=0;e<Td;e++){let t=Dd[e];t.count=0,t.candidate=r+l+e*l;let n=t.bounds;for(let e=0;e<3;e++)n[e]=1/0,n[e+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=Td&&(i=31);let a=Dd[i];a.count++,hd(t,n,a.bounds)}let t=Dd[31];pd(t.bounds,t.rightCacheBounds);for(let e=30;e>=0;e--){let t=Dd[e],n=Dd[e+1];md(t.bounds,n.rightCacheBounds,t.rightCacheBounds)}let f=0;for(let t=0;t<31;t++){let n=Dd[t],r=n.count,l=n.bounds,u=Dd[t+1].rightCacheBounds;r!==0&&(f===0?pd(l,Od):md(l,Od,Od)),f+=r;let d=0,p=0;f!==0&&(d=gd(Od)/a);let m=i-f;m!==0&&(p=gd(u)/a);let h=1+od*(d*f+p*m);h<c&&(o=e,c=h,s=n.candidate)}}}}else console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}function Ad(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}var jd=class{constructor(){this.boundingData=new Float32Array(6)}};function Md(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}var Nd,Pd,Fd,Id,Ld=2**32;function Rd(e){return`count`in e?1:1+Rd(e.left)+Rd(e.right)}function zd(e,t,n){return Nd=new Float32Array(n),Pd=new Uint32Array(n),Fd=new Uint16Array(n),Id=new Uint8Array(n),Bd(e,t)}function Bd(e,t){let n=e/4,r=e/2,i=`count`in t,a=t.boundingData;for(let e=0;e<6;e++)Nd[n+e]=a[e];if(i)return t.buffer?(Id.set(new Uint8Array(t.buffer),e),e+t.buffer.byteLength):(Pd[n+6]=t.offset,Fd[r+14]=t.count,Fd[r+15]=sd,e+32);{let{left:r,right:i,splitAxis:a}=t,o=Bd(e+32,r),s=e/32,c=o/32-s;if(c>Ld)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);return Pd[n+6]=c,Pd[n+7]=a,Bd(o,i)}}function Vd(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d}=i,f=e.primitiveBuffer,p=e.primitiveBufferStride,m=new Float32Array(6),h=!1,g=new jd;return wd(t,n,r,g.boundingData,m),v(g,n,r,m),g;function _(e){d&&d((e-a.offset)/a.count)}function v(e,n,r,i=null,a=0){!h&&a>=o&&(h=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=r>l;if(r<=c&&!d||a>=o)return _(n+r),e.offset=n,e.count=r,e;let g=kd(e.boundingData,i,t,n,r,u),y=g.axis===-1?-1:Md(f,p,t,n,r,g);if(g.axis===-1||y===n||y===n+r){if(!d)return _(n+r),e.offset=n,e.count=r,e;g.axis=Math.max(0,fd(e.boundingData)),y=n+Math.max(1,Math.floor(r/2))}e.splitAxis=g.axis;let b=new jd,x=n,S=y-n;e.left=b,wd(t,x,S,b.boundingData,m),v(b,x,S,m,a+1);let C=new jd,w=y,T=r-S;return e.right=C,wd(t,w,T,C.boundingData,m),v(C,w,T,m,a+1),e}}function Hd(e,t){let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=e.getRootRanges(t.range),i=r[0],a=r[r.length-1],o={offset:i.offset,count:a.offset+a.count-i.offset},s=new Float32Array(6*o.count);s.offset=o.offset,e.computePrimitiveBounds(o.offset,o.count,s),e._roots=r.map(r=>{let i=Vd(e,s,r.offset,r.count,t,o),a=Rd(i),c=new n(32*a);return zd(0,i,c),c})}var Ud=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},Wd=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Gd,Kd,qd=[],Jd=new Ud(()=>new kn);function Yd(e,t,n,r,i,a){Gd=Jd.getPrimitive(),Kd=Jd.getPrimitive(),qd.push(Gd,Kd),Wd.setBuffer(e._roots[t]);let o=Xd(0,e.geometry,n,r,i,a);Wd.clearBuffer(),Jd.releasePrimitive(Gd),Jd.releasePrimitive(Kd),qd.pop(),qd.pop();let s=qd.length;return s>0&&(Kd=qd[s-1],Gd=qd[s-2]),o}function Xd(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=Wd,u=e*2;if(_d(u,c)){let t=vd(e,l),n=yd(u,c);return dd(Cd(e),s,Gd),r(t,n,!1,o,a+e/8,Gd)}{let u=bd(e),d=xd(e,l),f=u,p=d,m,h,g,_;if(i&&(g=Gd,_=Kd,dd(Cd(f),s,g),dd(Cd(p),s,_),m=i(g),h=i(_),h<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=Gd,dd(Cd(f),s,g));let v=_d(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&Xd(f,t,n,r,i,a,o+1);if(b)return!0;_=Kd,dd(Cd(p),s,_);let x=_d(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&Xd(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=Wd,r=e*2;for(;!_d(r,t);)e=bd(e),r=e*2;return vd(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=Wd,r=e*2;for(;!_d(r,t);)e=xd(e,n),r=e*2;return vd(e,n)+yd(r,t)}}}var Zd=new Wd.constructor,Qd=new Wd.constructor,$d=new Ud(()=>new kn),ef=new kn,tf=new kn,nf=new kn,rf=new kn,af=!1;function of(e,t,n,r){if(af)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);af=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new K().copy(n).invert();for(let e=0,t=i.length;e<t;e++){Zd.setBuffer(i[e]),c=0;let t=$d.getPrimitive();dd(Cd(0),Zd.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(Qd.setBuffer(a[e]),o=sf(0,0,n,l,r,s,c,0,0,t),Qd.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if($d.releasePrimitive(t),Zd.clearBuffer(),s+=i[e].byteLength/32,o)break}return af=!1,o}function sf(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=Qd,f=Zd):(d=Zd,f=Qd);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=_d(y,h),S=_d(b,v),C=!1;if(S&&x)C=u?i(vd(t,_),yd(t*2,v),vd(e,m),yd(e*2,h),c,o+t/8,s,a+e/8):i(vd(e,m),yd(e*2,h),vd(t,_),yd(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=$d.getPrimitive();dd(Cd(t),g,l),l.applyMatrix4(n);let d=bd(e),f=xd(e,m);dd(Cd(d),p,ef),dd(Cd(f),p,tf);let h=l.intersectsBox(ef),_=l.intersectsBox(tf);C=h&&sf(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&sf(t,f,r,n,i,o,a,c,s+1,l,!u),$d.releasePrimitive(l)}else{let d=bd(t),f=xd(t,_);dd(Cd(d),g,nf),dd(Cd(f),g,rf);let h=l.intersectsBox(nf),v=l.intersectsBox(rf);if(h&&v)C=sf(e,d,n,r,i,a,o,s,c+1,l,u)||sf(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=sf(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=$d.getPrimitive();t.copy(nf).applyMatrix4(n);let l=bd(e),f=xd(e,m);dd(Cd(l),p,ef),dd(Cd(f),p,tf);let h=t.intersectsBox(ef),g=t.intersectsBox(tf);C=h&&sf(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&sf(d,f,r,n,i,o,a,c,s+1,t,!u),$d.releasePrimitive(t)}}else if(v){if(x)C=sf(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=$d.getPrimitive();t.copy(rf).applyMatrix4(n);let l=bd(e),d=xd(e,m);dd(Cd(l),p,ef),dd(Cd(d),p,tf);let h=t.intersectsBox(ef),g=t.intersectsBox(tf);C=h&&sf(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&sf(f,d,r,n,i,o,a,c,s+1,t,!u),$d.releasePrimitive(t)}}}return C}var cf=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!_d(r,n);)e=bd(e),r=e*2;return vd(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!_d(r,n);)e=xd(e,t),r=e*2;return vd(e,t)+yd(r,n)};let i=(e,r,a)=>{let o=_d(r*2,n);if(!e(a,o,r)&&!o){let n=bd(r),o=xd(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=Sd(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},lf=new kn,uf=new Float32Array(6),df=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...ud,...e},`maxLeafSize`in e&&(console.warn(`BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.`),e={...e,targetLeafSize:e.maxLeafSize}),Hd(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,uf,0);let[e,t,r,u,d,f]=uf;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,uf,0);let[e,t,a,o,s,c]=uf,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*cd,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*cd,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*cd}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t)for(let n=0,r=t.length;n<r;n++)t[n]+=e;else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;_d(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){cf.setBVH(this,t),cf.traverse(e),cf.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(_d(n,i)){let e=vd(t,r),o=yd(n,i);this.writePrimitiveRangeBounds(e,o,uf,0),a.set(uf,t)}else{let e=bd(t),n=xd(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{dd(0,new Float32Array(t),lf),e.union(lf)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=Yd(this,e,n,r,t,c),s)break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return of(this,e,t,r)}};function ff(){return typeof SharedArrayBuffer<`u`}function pf(e){return e.index?e.index.count:e.attributes.position.count}function mf(e){return pf(e)/3}function hf(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function gf(e,t){if(!e.index){let n=e.attributes.position.count,r=hf(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new J(r,1));for(let e=0;e<n;e++)r[e]=e}}function _f(e,t,n){let r=pf(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}function vf(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function yf(e,t,n){let r=_f(e,t,n),i=vf(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=pf(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}function bf(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}var xf=class extends df{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&!ff())throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...ud,...t},t[ld]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=bf(yf(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else gf(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new kn))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:yf(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},Sf=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};Sf.prototype.setFromBox=(function(){let e=new W;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var Cf=(function(){let e=new W,t=new W,n=new W;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),wf=(function(){let e=new U,t=new W,n=new W;return function(r,i,a,o){Cf(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e;e=s<0?r.start:r.end;let l;l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d);return}}})(),Tf=(function(){let e=new W,t=new W,n=new dr,r=new zs;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),Ef=[`x`,`y`,`z`],Df=1e-15,Of=Df*Df;function kf(e){return Math.abs(e)<Df}var Af=class extends On{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new W),this.satBounds=[,,,,].fill().map(()=>new Sf),this.points=[this.a,this.b,this.c],this.plane=new dr,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new zs,this.needsUpdate=!0}intersectsSphere(e){return Tf(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<Df?h<Df||g<Df?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<Df?g<Df?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<Df&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};Af.prototype.closestPointToSegment=(function(){let e=new W,t=new W,n=new zs;return function(r,i=null,a=null){let{start:o,end:s}=r,c=this.points,l,u=1/0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),wf(n,r,e,t),l=e.distanceToSquared(t),l<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),l=o.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),l=s.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),Af.prototype.intersectsTriangle=(function(){let e=new Af,t=new Sf,n=new Sf,r=new W,i=new W,a=new W,o=new W,s=new zs,c=new zs,l=new W,u=new U,d=new U;function f(e,i,a,s){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],s=u[r];if(t.setFromPoints(s,i.points),a.isSeparated(t)||(o.copy(c).cross(s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],s=f[r];if(t.setFromPoints(s,e.points),a.isSeparated(t)||(o.crossVectors(c,s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}return a&&(s||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function p(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function m(e,t,n,r,i,a,o,s,c,l,u){if(i>0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)p(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function h(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return kf(o)?kf(s)?f(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):kf(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function g(e,t,n){let r=t.a;return kf(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function _(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<Of&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}function v(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(kf(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:kf(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?_(e,t,n):h(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<Of&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?_(t,e,n):g(t,e,n);if(t.isDegenerateIntoPoint)return g(e,t,n);if(t.isDegenerateIntoSegment)return h(e,t,n,o)}return function(t,n=null,r=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let o=v(this,t,n,r);if(o!==void 0)return o;let p=this.plane,h=t.plane,g=h.distanceToPoint(this.a),_=h.distanceToPoint(this.b),y=h.distanceToPoint(this.c);kf(g)&&(g=0),kf(_)&&(_=0),kf(y)&&(y=0);let b=g*_,x=g*y;if(b>0&&x>0)return!1;let S=p.distanceToPoint(t.a),C=p.distanceToPoint(t.b),w=p.distanceToPoint(t.c);kf(S)&&(S=0),kf(C)&&(C=0),kf(w)&&(w=0);let T=S*C,E=S*w;if(T>0&&E>0)return!1;i.copy(p.normal),a.copy(h.normal);let D=i.cross(a),O=0,k=Math.abs(D.x),A=Math.abs(D.y);A>k&&(k=A,O=1),Math.abs(D.z)>k&&(O=2);let j=Ef[O],M=this.a[j],ee=this.b[j],N=this.c[j],P=t.a[j],F=t.b[j],te=t.c[j];if(m(this,M,ee,N,b,x,g,_,y,u,s)||m(t,P,F,te,T,E,S,C,w,d,c))return f(this,t,n,r);if(u.y<u.x){let e=u.y;u.y=u.x,u.x=e,l.copy(s.start),s.start.copy(s.end),s.end.copy(l)}if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(n&&(d.x>u.x?n.start.copy(c.start):n.start.copy(s.start),d.y<u.y?n.end.copy(c.end):n.end.copy(s.end)),!0)}})(),Af.prototype.distanceToPoint=(function(){let e=new W;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),Af.prototype.distanceToTriangle=(function(){let e=new W,t=new W,n=[`a`,`b`,`c`],r=new zs,i=new zs;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),r=c.distanceToSquared(e),r<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),r=u.distanceToSquared(e),r<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),wf(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var jf=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new W,this.max=new W,this.matrix=new K,this.invMatrix=new K,this.points=Array(8).fill().map(()=>new W),this.satAxes=[,,,].fill().map(()=>new W),this.satBounds=[,,,].fill().map(()=>new Sf),this.alignedSatBounds=[,,,].fill().map(()=>new Sf),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};jf.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[1*i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})(),jf.prototype.intersectsBox=(function(){let e=new Sf;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),jf.prototype.intersectsTriangle=(function(){let e=new Af,t=[,,,],n=new Sf,r=new Sf,i=new W;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),jf.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})(),jf.prototype.distanceToPoint=(function(){let e=new W;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),jf.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new zs),n=Array(12).fill().map(()=>new zs),r=new W,i=new W;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.closestPointToPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[_],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[_],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){let t=n[e];wf(a,t,r,i);let o=r.distanceToSquared(i);if(o<p&&(p=o,s&&s.copy(r),c&&c.copy(i),o<l))return Math.sqrt(o)}}return Math.sqrt(p)}})();var Mf=new class extends Ud{constructor(){super(()=>new Af)}},Nf=new W,Pf=new W;function Ff(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(Nf.copy(t).clamp(e.min,e.max),Nf.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,Nf);let r=t.distanceToSquared(Nf);return r<s&&(Pf.copy(Nf),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(Pf):n.point=Pf.clone(),n.distance=l,n.faceIndex=c,n}var If=!0,Lf=new W,Rf=new W,zf=new W,Bf=new U,Vf=new U,Hf=new U,Uf=new W,Wf=new W,Gf=new W,Kf=new W;function qf(e,t,n,r,i,a,o,s){let c;if(c=a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i),c===null)return null;let l=e.origin.distanceTo(i);return l<o||l>s?null:{distance:l,point:i.clone()}}function Jf(e,t,n,r,i,a,o,s,c,l,u){Lf.fromBufferAttribute(t,a),Rf.fromBufferAttribute(t,o),zf.fromBufferAttribute(t,s);let d=qf(e,Lf,Rf,zf,Kf,c,l,u);if(d){if(r){Bf.fromBufferAttribute(r,a),Vf.fromBufferAttribute(r,o),Hf.fromBufferAttribute(r,s),d.uv=new U;let e=On.getInterpolation(Kf,Lf,Rf,zf,Bf,Vf,Hf,d.uv);If||(d.uv=e)}if(i){Bf.fromBufferAttribute(i,a),Vf.fromBufferAttribute(i,o),Hf.fromBufferAttribute(i,s),d.uv1=new U;let e=On.getInterpolation(Kf,Lf,Rf,zf,Bf,Vf,Hf,d.uv1);If||(d.uv1=e)}if(n){Uf.fromBufferAttribute(n,a),Wf.fromBufferAttribute(n,o),Gf.fromBufferAttribute(n,s),d.normal=new W;let t=On.getInterpolation(Kf,Lf,Rf,zf,Uf,Wf,Gf,d.normal);d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1),If||(d.normal=t)}let t={a,b:o,c:s,normal:new W,materialIndex:0};if(On.getNormal(Lf,Rf,zf,t.normal),d.face=t,d.faceIndex=a,If){let e=new W;On.getBarycoord(Kf,Lf,Rf,zf,e),d.barycoord=e}}return d}function Yf(e){return e&&e.isMaterial?e.side:e}function Xf(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=Yf(t[v]),s=Jf(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=Yf(t),s=Jf(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function Zf(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function Qf(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,l=r+i;e<l;e++)Xf(c,t,n,e,a,o,s)}function $f(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;r=Xf(s,t,n,e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function ep(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,Zf(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function tp(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(_d(l,s)){let t=vd(e,o),n=yd(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=bd(e),i=xd(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function np(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function rp(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,u=r+i;e<u;e++)Xf(c,t,n,l?l[e]:e,a,o,s)}function ip(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;r=Xf(s,t,n,c?c[e]:e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function ap(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),Zf(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function op(e,t,n,r,i,a,o){Wd.setBuffer(e._roots[t]),sp(0,e,n,r,i,a,o),Wd.clearBuffer()}function sp(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=Wd,u=e*2;if(_d(u,c))Qf(t,n,r,vd(e,l),yd(u,c),i,a,o);else{let c=bd(e);np(c,s,r,a,o)&&sp(c,t,n,r,i,a,o);let u=xd(e,l);np(u,s,r,a,o)&&sp(u,t,n,r,i,a,o)}}var cp=[`x`,`y`,`z`];function lp(e,t,n,r,i,a){Wd.setBuffer(e._roots[t]);let o=up(0,e,n,r,i,a);return Wd.clearBuffer(),o}function up(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=Wd,l=e*2;if(_d(l,s))return $f(t,n,r,vd(e,c),yd(l,s),i,a);{let s=Sd(e,c),l=cp[s],u=r.direction[l]>=0,d,f;u?(d=bd(e),f=xd(e,c)):(d=xd(e,c),f=bd(e));let p=np(d,o,r,i,a)?up(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=np(f,o,r,i,a)?up(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var dp=new kn,fp=new Af,pp=new Af,mp=new K,hp=new jf,gp=new jf;function _p(e,t,n,r){Wd.setBuffer(e._roots[t]);let i=vp(0,e,n,r);return Wd.clearBuffer(),i}function vp(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=Wd,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),hp.set(n.boundingBox.min,n.boundingBox.max,r),i=hp),_d(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=vd(e,s),m=yd(c,o);if(mp.copy(r).invert(),n.boundsTree)return dd(Cd(e),a,gp),gp.matrix.copy(mp),gp.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>gp.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(Zf(pp,t,l,u),pp.needsUpdate=!0,e.intersectsTriangle(pp))return!0;return!1}});{let e=mf(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){Zf(fp,t,l,u),fp.a.applyMatrix4(mp),fp.b.applyMatrix4(mp),fp.c.applyMatrix4(mp),fp.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(Zf(pp,t,d,f),pp.needsUpdate=!0,fp.intersectsTriangle(pp))return!0}}}else{let o=bd(e),c=xd(e,s);return dd(Cd(o),a,dp),!!(i.intersectsBox(dp)&&vp(o,t,n,r,i)||(dd(Cd(c),a,dp),i.intersectsBox(dp)&&vp(c,t,n,r,i)))}}var yp=new K,bp=new jf,xp=new jf,Sp=new W,Cp=new W,wp=new W,Tp=new W;function Ep(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),bp.set(t.boundingBox.min,t.boundingBox.max,n),bp.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=Mf.getPrimitive(),p=Mf.getPrimitive(),m=Sp,h=Cp,g=null,_=null;i&&(g=wp,_=Tp);let v=1/0,y=null,b=null;return yp.copy(n).invert(),xp.matrix.copy(yp),e.shapecast({boundsTraverseOrder:e=>bp.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(xp.min.copy(e.min),xp.max.copy(e.max),xp.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>xp.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){Zf(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){Zf(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=mf(t);for(let t=0,o=i;t<o;t++){Zf(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){Zf(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),Mf.releasePrimitive(f),Mf.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(yp),h.applyMatrix4(yp),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function Dp(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(_d(u,s)){let t=vd(n,o),a=yd(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=bd(n),r=xd(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function Op(e,t,n,r,i,a,o){Wd.setBuffer(e._roots[t]),kp(0,e,n,r,i,a,o),Wd.clearBuffer()}function kp(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=Wd,u=e*2;if(_d(u,c))rp(t,n,r,vd(e,l),yd(u,c),i,a,o);else{let c=bd(e);np(c,s,r,a,o)&&kp(c,t,n,r,i,a,o);let u=xd(e,l);np(u,s,r,a,o)&&kp(u,t,n,r,i,a,o)}}var Ap=[`x`,`y`,`z`];function jp(e,t,n,r,i,a){Wd.setBuffer(e._roots[t]);let o=Mp(0,e,n,r,i,a);return Wd.clearBuffer(),o}function Mp(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=Wd,l=e*2;if(_d(l,s))return ip(t,n,r,vd(e,c),yd(l,s),i,a);{let s=Sd(e,c),l=Ap[s],u=r.direction[l]>=0,d,f;u?(d=bd(e),f=xd(e,c)):(d=xd(e,c),f=bd(e));let p=np(d,o,r,i,a)?Mp(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=np(f,o,r,i,a)?Mp(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var Np=new kn,Pp=new Af,Fp=new Af,Ip=new K,Lp=new jf,Rp=new jf;function zp(e,t,n,r){Wd.setBuffer(e._roots[t]);let i=Bp(0,e,n,r);return Wd.clearBuffer(),i}function Bp(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=Wd,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),Lp.set(n.boundingBox.min,n.boundingBox.max,r),i=Lp),_d(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=vd(e,s),m=yd(c,o);if(Ip.copy(r).invert(),n.boundsTree)return dd(Cd(e),a,Rp),Rp.matrix.copy(Ip),Rp.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>Rp.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(Zf(Fp,3*t.resolveTriangleIndex(n),l,u),Fp.needsUpdate=!0,e.intersectsTriangle(Fp))return!0;return!1}});{let e=mf(n);for(let n=p,r=m+p;n<r;n++){Zf(Pp,3*t.resolveTriangleIndex(n),l,u),Pp.a.applyMatrix4(Ip),Pp.b.applyMatrix4(Ip),Pp.c.applyMatrix4(Ip),Pp.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(Zf(Fp,t,d,f),Fp.needsUpdate=!0,Pp.intersectsTriangle(Fp))return!0}}}else{let o=bd(e),c=xd(e,s);return dd(Cd(o),a,Np),!!(i.intersectsBox(Np)&&Bp(o,t,n,r,i)||(dd(Cd(c),a,Np),i.intersectsBox(Np)&&Bp(c,t,n,r,i)))}}var Vp=new K,Hp=new jf,Up=new jf,Wp=new W,Gp=new W,Kp=new W,qp=new W;function Jp(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Hp.set(t.boundingBox.min,t.boundingBox.max,n),Hp.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=Mf.getPrimitive(),p=Mf.getPrimitive(),m=Wp,h=Gp,g=null,_=null;i&&(g=Kp,_=qp);let v=1/0,y=null,b=null;return Vp.copy(n).invert(),Up.matrix.copy(Vp),e.shapecast({boundsTraverseOrder:e=>Hp.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(Up.min.copy(e.min),Up.max.copy(e.max),Up.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>Up.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);Zf(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);Zf(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=mf(t);for(let t=0,s=o;t<s;t++){Zf(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);Zf(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),Mf.releasePrimitive(f),Mf.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(Vp),h.applyMatrix4(Vp),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function Yp(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var Xp=new jf,Zp=new vr,Qp=new W,$p=new K,em=new W,tm=[`getX`,`getY`,`getZ`],nm=class e extends xf{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),c(a));let s=new e(n,{...r,[ld]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new J(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s;function c(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;_d(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(e,t={}){t.maxLeafTris&&(console.warn(`MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.`),t={...t,targetLeafSize:t.maxLeafTris}),super(e,t)}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[tm[e]](c),i=a[tm[e]](l),o=a[tm[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*cd}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;$p.copy(e.matrixWorld).invert(),Zp.copy(t.ray).applyMatrix4($p),em.setFromMatrixScale(e.matrixWorld),Qp.copy(Zp.direction).multiply(em);let i=Qp.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(Zp,r,a,o);i=Yp(i,e,t),i&&n.push(i)}else{let i=this.raycast(Zp,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=Yp(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?Dp:tp)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?Op:op;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?jp:lp;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?zp:_p;for(let a=0,o=r.length;a<o&&(n=i(this,a,e,t),!n);a++);return n}shapecast(e){let t=Mf.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?ap:ep});return Mf.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=Mf.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?e=>{let t=this.resolveTriangleIndex(e);Zf(o,t*3,s,c)}:e=>{Zf(o,e*3,s,c)},u=Mf.getPrimitive(),d=t.geometry.index,f=t.geometry.attributes.position,p=t.indirect?e=>{let n=t.resolveTriangleIndex(e);Zf(u,n*3,d,f)}:e=>{Zf(u,e*3,d,f)};if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,t,r,i,s,c,d,f)=>{for(let m=r,h=r+i;m<h;m++){p(m),u.a.applyMatrix4(n),u.b.applyMatrix4(n),u.c.applyMatrix4(n),u.needsUpdate=!0;for(let n=e,r=e+t;n<r;n++)if(l(n),o.needsUpdate=!0,a(o,u,n,m,s,c,d,f))return!0}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return Xp.set(e.min,e.max,t),Xp.needsUpdate=!0,this.shapecast({intersectsBounds:e=>Xp.intersectsBox(e),intersectsTriangle:e=>Xp.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?Jp:Ep)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return Ff(this,e,t,n,r)}},rm={Mesh:jr.prototype.raycast,Line:Ci.prototype.raycast,LineSegments:Di.prototype.raycast,LineLoop:Oi.prototype.raycast,Points:Pi.prototype.raycast,BatchedMesh:mi.prototype.raycast},im=new jr,am=[];function om(e,t){if(this.isBatchedMesh)sm.call(this,e,t);else{let{geometry:n}=this;if(n.boundsTree)n.boundsTree.raycastObject3D(this,e,t);else{let n;if(this instanceof jr)n=rm.Mesh;else if(this instanceof Di)n=rm.LineSegments;else if(this instanceof Oi)n=rm.LineLoop;else if(this instanceof Ci)n=rm.Line;else if(this instanceof Pi)n=rm.Points;else throw Error(`BVH: Fallback raycast function not found.`);n.call(this,e,t)}}}function sm(e,t){if(this.boundsTrees){let n=this.boundsTrees,r=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,a=this.matrixWorld;im.material=this.material,im.geometry=this.geometry;let o=im.geometry.boundsTree,s=im.geometry.drawRange;im.geometry.boundingSphere===null&&(im.geometry.boundingSphere=new $n);for(let o=0,s=r.length;o<s;o++){if(!this.getVisibleAt(o))continue;let s=r[o].geometryIndex;if(im.geometry.boundsTree=n[s],this.getMatrixAt(o,im.matrixWorld).premultiply(a),!im.geometry.boundsTree){this.getBoundingBoxAt(s,im.geometry.boundingBox),this.getBoundingSphereAt(s,im.geometry.boundingSphere);let e=i[s];im.geometry.setDrawRange(e.start,e.count)}im.raycast(e,am);for(let e=0,n=am.length;e<n;e++){let n=am[e];n.object=this,n.batchId=o,t.push(n)}am.length=0}im.geometry.boundsTree=o,im.geometry.drawRange=s,im.material=null,im.geometry=null}else rm.BatchedMesh.call(this,e,t)}function cm(e={}){let{type:t=nm}=e;return this.boundsTree=new t(this,e),this.boundsTree}var lm=13.72;function um(e,t){let n=e*Math.PI/180,r=t*Math.PI/180;return new W(Math.cos(n)*Math.sin(r),Math.sin(n),Math.cos(n)*Math.cos(r))}var dm={power:`#ffcf4a`,water:`#4fb3e8`,lights:`#ff8a5c`,voice:`#e8505b`,root:`#8fd16a`},fm={generator:{lat:7.2,lon:-1.4,district:`harbor`,note:`small hand-crank generator at the root of the pier`},lighthouse:{lat:-10.9,lon:-26.2,district:`harbor`,note:`door/base of the lighthouse on the little cape`},lighthouse_box:{lat:-7.8,lon:-28.5,district:`harbor`,note:`electric box on the lighthouse wall, facing the dock`},crane:{lat:.6,lon:13.4,district:`harbor`,note:`base of the dock crane`},spring:{lat:30.6,lon:127.3,district:`workshop`,note:`stone spring at the hill top`},waterwheel:{lat:10.5,lon:104.4,district:`workshop`,note:`flume above the waterwheel beside the workshop`},sluice:{lat:12.9,lon:109,district:`workshop`,note:`little sluice gate below the wheel`},garden:{lat:-2.3,lon:130.1,district:`workshop`,note:`dry irrigation trough at the flower terraces`},lamp_a:{lat:4.8,lon:-100.5,district:`oldstreet`,note:`first street lamp post at the east end of the old street`},lamp_b:{lat:20.6,lon:-137.9,district:`oldstreet`,note:`last street lamp post at the west end`},otto_window:{lat:21,lon:-112.9,district:`oldstreet`,note:`Otto’s ground-floor window, facing the alley`},ike_window:{lat:30.3,lon:-116.7,district:`oldstreet`,note:`Ike’s window across the narrow alley`},hub_harbor:{lat:13.4,lon:-4,district:`harbor`,note:`lantern hub post in the harbor square, north side`},hub_workshop:{lat:21.8,lon:112.9,district:`workshop`,note:`hub post on the north side of the workshop`},hub_oldstreet:{lat:14.2,lon:-103.8,district:`oldstreet`,note:`hub post near the noodle stall, north side`},root_harbor:{lat:49.1,lon:-.2,district:`grove`,note:`great tree root tip pointing to the harbor`},root_workshop:{lat:72.6,lon:81.4,district:`grove`,note:`great tree root tip pointing to the workshop`},root_oldstreet:{lat:72.6,lon:-81.5,district:`grove`,note:`great tree root tip pointing to the old street`}},pm=[{id:`h1`,district:`harbor`,kind:`power`,from:`generator`,to:`lighthouse`,requires:[],revive:11},{id:`h2`,district:`harbor`,kind:`power`,from:`lighthouse_box`,to:`crane`,requires:[`h1`],revive:9},{id:`w1`,district:`workshop`,kind:`water`,from:`spring`,to:`waterwheel`,requires:[`h1`],revive:9},{id:`w2`,district:`workshop`,kind:`water`,from:`sluice`,to:`garden`,requires:[`w1`],revive:8},{id:`o1`,district:`oldstreet`,kind:`lights`,from:`lamp_a`,to:`lamp_b`,requires:[`h1`],revive:10,reviveFrom:7},{id:`o2`,district:`oldstreet`,kind:`voice`,from:`otto_window`,to:`ike_window`,requires:[`o1`],revive:6},{id:`fh`,district:`grove`,kind:`root`,from:`hub_harbor`,to:`root_harbor`,requires:[`h2`],revive:7},{id:`fw`,district:`grove`,kind:`root`,from:`hub_workshop`,to:`root_workshop`,requires:[`w2`],revive:7},{id:`fo`,district:`grove`,kind:`root`,from:`hub_oldstreet`,to:`root_oldstreet`,requires:[`o2`],revive:7}],mm=pm.map(e=>e.id),hm=e=>pm.find(t=>t.id===e),gm=[{id:`wick`,district:`harbor`,lat:-.9,lon:-6.9,faceLat:5.2,faceLon:-7,note:`stands on the pier near the generator, later walks to the lighthouse`},{id:`marlo`,district:`harbor`,lat:.7,lon:10.4,faceLat:6.8,faceLon:9.7,appearsAfter:`h1`,note:`steps off the boat onto the dock`},{id:`pim`,district:`harbor`,lat:15,lon:7,faceLat:9.4,faceLon:9.4,appearsAfter:`h2`,note:`flies a kite on the harbor square`},{id:`bram`,district:`workshop`,lat:20.8,lon:105,faceLat:21,faceLon:111.5,note:`at the workshop door, arms crossed`},{id:`sprout`,district:`workshop`,lat:4.5,lon:131.9,faceLat:.2,faceLon:136,note:`sits beside the dry flower terraces`},{id:`sol`,district:`oldstreet`,lat:15.7,lon:-96.2,faceLat:10.5,faceLon:-99.5,note:`behind the noodle stall`},{id:`otto`,district:`oldstreet`,lat:21.7,lon:-107.2,faceLat:24.4,faceLon:-112.7,note:`inside his window, leaning on the sill`},{id:`ike`,district:`oldstreet`,lat:29.2,lon:-123,faceLat:26.6,faceLon:-117.2,note:`inside his window, across the alley`},{id:`cat`,district:`harbor`,lat:11,lon:-2,faceLat:13.7,faceLon:3.6,note:`wanders slowly between districts along paths`}],_m={lat:-4.8,lon:-6.9,faceLat:9,faceLon:-6.4},vm={lat:-58,lon:180},ym={lat:72,lon:0},bm=`
#ifndef UN_NOISE_GLSL
#define UN_NOISE_GLSL
// Hashes: "Hash without Sine" by David Hoskins, MIT license (shadertoy.com/view/4djSRW).
float unHash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float unHash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
vec2 unHash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
vec3 unHash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}
float unNoise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(unHash12(i), unHash12(i + vec2(1.0, 0.0)), f.x),
             mix(unHash12(i + vec2(0.0, 1.0)), unHash12(i + vec2(1.0, 1.0)), f.x), f.y);
}
float unNoise3(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(unHash13(i), unHash13(i + vec3(1.0, 0.0, 0.0)), f.x),
                 mix(unHash13(i + vec3(0.0, 1.0, 0.0)), unHash13(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(unHash13(i + vec3(0.0, 0.0, 1.0)), unHash13(i + vec3(1.0, 0.0, 1.0)), f.x),
                 mix(unHash13(i + vec3(0.0, 1.0, 1.0)), unHash13(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z);
}
float unFbm2(vec2 p) {
  return unNoise2(p) * 0.55 + unNoise2(p * 2.03 + 11.7) * 0.3 + unNoise2(p * 4.1 + 3.1) * 0.15;
}
float unFbm3(vec3 p) {
  return unNoise3(p) * 0.6 + unNoise3(p * 2.07 + 5.3) * 0.4;
}
// Cheap smooth pseudo-noise from nested sines, roughly in [-1, 1]. Good for
// slow wobble and stroke breaks where exact statistics do not matter.
float unSine3(vec3 p) {
  return (sin(p.x + sin(p.y * 1.7 + 0.7)) + sin(p.y * 1.3 + sin(p.z * 1.9 + 1.9)) + sin(p.z * 1.1 + sin(p.x * 2.3 + 3.1))) * 0.3333;
}
float unLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
// Authoring helper: a literal sRGB color to the linear working space.
vec3 unSrgb(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c)); }
// Authoring helper: 0xRRGGBB sRGB literal to the linear working space.
vec3 unHex(int h) { return unSrgb(vec3(float((h >> 16) & 255), float((h >> 8) & 255), float(h & 255)) / 255.0); }
#endif
`;function X(e){let t=e=>{let t=e/255;return(t<=.04045?t/12.92:((t+.055)/1.055)**2.4).toFixed(5)};return`vec3(${t(e>>16&255)}, ${t(e>>8&255)}, ${t(e&255)})`}var xm={uRevealCenter:{value:Array.from({length:16},()=>new W(0,1,0))},uRevealRadius:{value:Array(16).fill(0)},uRevealGlow:{value:Array(16).fill(0)},uRevealSoft:{value:1.6},uPlanetRadius:{value:14},uGlobalLife:{value:0},uTime:{value:0},uForceAlive:{value:0}},Sm=.8,Cm=[];function wm(){for(let e=0;e<16;e++){let t=Cm[e];xm.uRevealRadius.value[e]=t?t.radius:0,xm.uRevealGlow.value[e]=t?t.glow:0,t&&xm.uRevealCenter.value[e].copy(t.center).normalize()}}var Tm={addWave(e,t,n={}){let r=n.seconds??Math.max(1.6,t/5),i={center:e.clone().normalize(),target:t,radius:n.instant?t:0,speed:t/r,glow:+!n.instant};Cm.length>=16&&Cm.sort((e,t)=>e.target-t.target).shift(),Cm.push(i),wm()},update(e,t){xm.uTime.value=t;let n=!1;for(let t of Cm)t.radius<t.target?(t.radius=Math.min(t.target,t.radius+t.speed*e),n=!0):t.glow>0&&(t.glow=Math.max(0,t.glow-e*.8),n=!0);n&&wm()},setGlobalLife(e){xm.uGlobalLife.value=Math.min(1,Math.max(0,e))},amountAt(e){let t=e.clone().normalize(),n=0,r=xm.uRevealSoft.value*Sm;for(let e of Cm){if(e.radius<=0)continue;let i=Math.acos(Math.min(1,Math.max(-1,t.dot(e.center))))*14,a=Math.min(1,Math.max(0,(e.radius-i)/r));n=Math.max(n,a*a*(3-2*a))}return n},get animating(){return Cm.some(e=>e.radius<e.target||e.glow>0)},reset(){Cm.length=0,wm(),xm.uGlobalLife.value=0}},Em=`
  ${bm}
  uniform vec3 uRevealCenter[16];
  uniform float uRevealRadius[16];
  uniform float uRevealGlow[16];
  uniform float uRevealSoft;
  uniform float uPlanetRadius;
  uniform float uGlobalLife;
  uniform float uForceAlive;
  vec3 revivalDetail(vec3 worldPosition) {
    vec3 d = normalize(worldPosition);
    float alive = 0.0, fringe = 0.0, speckle = 0.0;
    float soft = uRevealSoft * ${Sm.toFixed(2)};
    float warp = 0.0, fine = 0.5;
    bool warped = false;
    for (int i = 0; i < 16; i++) {
      float r = uRevealRadius[i];
      if (r <= 0.0) continue;
      float dist = acos(clamp(dot(d, uRevealCenter[i]), -1.0, 1.0)) * uPlanetRadius;
      float e = r - dist;
      if (e > 3.6) { alive = 1.0; continue; }
      if (e < -4.2) continue;
      if (!warped) {
        warped = true;
        vec3 q = d * uPlanetRadius;
        warp = unNoise3(q * 0.42 + 3.7) * 1.7 + unNoise3(q * 1.6 + 9.1) * 0.9 - 1.3;
        fine = unNoise3(q * 4.7 + 1.3);
      }
      float edge = e + warp * clamp(r * 0.5, 0.35, 1.0);
      float shape = smoothstep(0.0, soft, edge + (fine - 0.5) * 0.9);
      alive = max(alive, shape);
      float glow = uRevealGlow[i];
      if (glow > 0.0) {
        float band = smoothstep(-0.15, 0.3, edge) * (1.0 - smoothstep(0.3, 1.3, edge + (fine - 0.5) * 0.5));
        fringe = max(fringe, band * glow);
        if (edge < 0.2) {
          vec3 cellP = worldPosition * 8.0;
          vec3 cell = floor(cellP);
          float h = unHash13(cell);
          float radius = mix(0.14, 0.42, unHash13(cell + 17.0));
          float dotShape = 1.0 - smoothstep(radius * 0.6, radius, length(fract(cellP) - 0.5));
          float density = glow * (1.0 - smoothstep(0.0, 2.8, -edge));
          float speck = step(1.0 - 0.2 * density, h) * dotShape;
          speckle = max(speckle, speck);
        }
      }
    }
    alive = max(max(alive, speckle), uForceAlive);
    return vec3(alive, fringe * (1.0 - uForceAlive), speckle);
  }
  // x: aliveness 0..1, y: bright fringe at the advancing edge 0..1
  vec2 revivalAt(vec3 worldPosition) { return revivalDetail(worldPosition).xy; }
`,Dm=`
  #include <shadowmap_pars_vertex>
`,Om=`
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    #pragma unroll_loop_start
    for (int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i++) {
      vDirectionalShadowCoord[i] = directionalShadowMatrix[i] * vec4(
        vWorldPosition + normalize(vNormal) * directionalLightShadows[i].shadowNormalBias, 1.0
      );
    }
    #pragma unroll_loop_end
  #endif
`,km=`
  #include <common>
  #include <packing>
  #include <shadowmap_pars_fragment>
  float sunShadow() {
    float visibility = 1.0;
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      #pragma unroll_loop_start
      for (int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i++) {
        visibility = min(visibility, getShadow(directionalShadowMap[i],
          directionalLightShadows[i].shadowMapSize, directionalLightShadows[i].shadowIntensity,
          directionalLightShadows[i].shadowBias, directionalLightShadows[i].shadowRadius,
          vDirectionalShadowCoord[i]));
      }
      #pragma unroll_loop_end
    #endif
    return visibility;
  }
`,Am={ink:`#2a2c3a`,paper:`#ece6d8`,shadowTint:`#8d8fd0`,grass:`#8cc66b`,grassLight:`#a6d17a`,sand:`#f0d9a0`,path:`#e6c690`,rock:`#a3a8b5`,water:`#4fb8c9`,roofTerracotta:`#e0705a`,roofTeal:`#4aa39a`,roofMustard:`#e8b84a`,wallCream:`#f6ead2`,wallPink:`#f2b8a8`,wallBlue:`#9fd0e6`,wood:`#b07a4f`,leaf:`#5fae6a`,leafLight:`#79c27a`,blossom:`#f5a9c0`,lantern:`#ff8a5c`},jm={uLightPosition:{value:new W(-32,55,38)},uShadowTint:{value:new q(Am.shadowTint)},uPaper:{value:new q(Am.paper)},uFringe:{value:new q(`#ffd27a`)},uDusk:{value:0},uNight:{value:0}},Mm=12,Nm=.9,Pm=[um(-38,0),um(-55,-80)],Fm=e=>`vec3(${e.x.toFixed(5)}, ${e.y.toFixed(5)}, ${e.z.toFixed(5)})`,Im=`
  #include <common>
  ${Dm}
  uniform float uTime;
  uniform float uPlanetRadius;
  #ifdef USE_SWAY
    attribute float aSway;
  #endif
  varying vec3 vWorldPosition;
  varying vec3 vNormal;
  varying vec3 vColor;
  varying vec3 vHatch;
  varying vec2 vHatchOrigin;
  const vec3 HATCH_AXIS_A = ${Fm(Pm[0])};
  const vec3 HATCH_AXIS_B = ${Fm(Pm[1])};
  float hatchField(vec3 p, vec3 axis) {
    float h = length(p);
    float ang = acos(clamp(dot(p / max(h, 1e-3), axis), -1.0, 1.0));
    return (ang * uPlanetRadius + (h - uPlanetRadius) * ${Nm.toFixed(2)}) * ${Mm.toFixed(2)};
  }
  void main() {
    vec4 local = vec4(position, 1.0);
    vec3 objectNormal = normal;
    vColor = vec3(1.0);
    #ifdef USE_COLOR
      vColor *= color.rgb;
    #endif
    vec3 origin = modelMatrix[3].xyz;
    #ifdef USE_INSTANCING
      local = instanceMatrix * local;
      objectNormal = mat3(instanceMatrix) * objectNormal;
      origin = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xyz;
    #endif
    #ifdef USE_INSTANCING_COLOR
      vColor *= instanceColor.rgb;
    #endif
    vec4 world = modelMatrix * local;
    // Pencil strokes are a world-space field whose phase is zero at the object's
    // origin: stable under camera motion, and they travel with props and characters
    // (translation) instead of sliding over them. World-fixed meshes use origin 0.
    vHatch = world.xyz - origin;
    vHatchOrigin = length(origin) > 0.5 ? vec2(hatchField(origin, HATCH_AXIS_A), hatchField(origin, HATCH_AXIS_B)) : vec2(0.0);
    #ifdef USE_SWAY
      vec3 up = normalize(world.xyz);
      vec3 side = normalize(cross(up, vec3(0.31, 0.83, 0.47)));
      float phase = dot(world.xyz, vec3(0.7, 0.4, 0.6)) + uTime * 1.7;
      world.xyz += (side * sin(phase) + cross(up, side) * cos(phase * 0.8)) * aSway * 0.06;
    #endif
    vWorldPosition = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * objectNormal);
    ${Om}
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Lm=`
  ${km}
  ${Em}
  uniform vec3 uColor;
  uniform vec3 uLightPosition;
  uniform vec3 uShadowTint;
  uniform vec3 uPaper;
  uniform vec3 uFringe;
  uniform float uAlwaysAlive;
  uniform float uEmissive;
  uniform float uFlatten;
  uniform float uHatch;
  uniform float uDusk;
  uniform float uNight;
  varying vec3 vWorldPosition;
  varying vec3 vNormal;
  varying vec3 vColor;
  varying vec3 vHatch;
  varying vec2 vHatchOrigin;
  const vec3 HATCH_AXIS_A = ${Fm(Pm[0])};
  const vec3 HATCH_AXIS_B = ${Fm(Pm[1])};
  float hatchField(vec3 p, vec3 axis) {
    float h = length(p);
    float ang = acos(clamp(dot(p / max(h, 1e-3), axis), -1.0, 1.0));
    return (ang * uPlanetRadius + (h - uPlanetRadius) * ${Nm.toFixed(2)}) * ${Mm.toFixed(2)};
  }

  // Pencil coverage 0..1 of one stripe family. Strokes fatten with tone (pencil
  // pressure), wander a little, vary per stroke and break up along their length.
  float pencilFamily(float phase, vec3 hp, float tone, float seed, float aa) {
    float s = phase + unSine3(hp * 1.3 + seed) * 0.22;
    float id = floor(s);
    float f = fract(s) - 0.5;
    float r = unHash12(vec2(id, seed));
    float halfWidth = mix(0.04, 0.15, tone) * mix(0.7, 1.2, r);
    float stroke = 1.0 - smoothstep(halfWidth - aa, halfWidth + aa, abs(f));
    float along = unSine3(hp * 3.4 + vec3(id * 1.37, seed * 3.1, id * 0.61));
    float keep = smoothstep(mix(0.0, -0.9, tone), mix(0.45, -0.45, tone), along);
    return stroke * keep * mix(0.6, 1.0, r);
  }

  vec3 sketchColor(vec3 base, float lightAmt, float halfLight, float skyFill, vec3 hp,
      vec2 phase, vec2 fw, float pixelWorld) {
    float value = sqrt(max(unLuma(base), 0.0));
    float dark = 1.0 - smoothstep(0.25, 1.0, value);
    // 0 = fully lit paper, 1 = deepest shade (self shadow + cast shadow).
    float shade = clamp((1.0 - lightAmt) * 0.55 + (1.0 - halfLight) * 0.45, 0.0, 1.0);
    vec3 paper = uPaper * (1.0 - 0.07 * dark);
    paper *= mix(1.0, 0.9, shade);
    paper *= mix(vec3(1.0), vec3(0.95, 0.95, 1.03), shade);
    paper *= 1.0 + 0.03 * unSine3(hp * 0.55) + 0.018 * unSine3(hp * 1.7 + 4.0);
    float tone = clamp((shade - 0.18) * 1.25 * (0.55 + 0.6 * dark + (1.0 - skyFill) * 0.25), 0.0, 1.0) * uHatch;
    if (tone > 0.02) {
      // Screen-stable pencil: pick the stripe octave so strokes stay ~6–12 px
      // apart at any distance (close-ups double the frequency instead of
      // drawing fat bars), and cross-fade between neighbouring octaves.
      vec2 spacing = 1.0 / max(fw, vec2(1e-4));
      vec2 level = clamp(log2(spacing / 7.0), vec2(0.0), vec2(5.0));
      vec2 k = floor(level), t = fract(level);
      vec2 resolved = 1.0 - smoothstep(vec2(0.16), vec2(0.34), fw);
      float coverage = 0.0;
      float a0 = pencilFamily(phase.x * exp2(k.x), hp, tone, 1.0, clamp(fw.x * exp2(k.x) * 0.8, 0.02, 0.3));
      float a1 = pencilFamily(phase.x * exp2(k.x + 1.0), hp, tone, 1.0, clamp(fw.x * exp2(k.x + 1.0) * 0.8, 0.02, 0.3));
      coverage = mix(a0, a1, t.x) * resolved.x;
      float crossAmount = smoothstep(0.6, 0.9, tone);
      if (crossAmount > 0.0) {
        float b0 = pencilFamily(phase.y * exp2(k.y), hp, tone, 7.0, clamp(fw.y * exp2(k.y) * 0.8, 0.02, 0.3));
        float b1 = pencilFamily(phase.y * exp2(k.y + 1.0), hp, tone, 7.0, clamp(fw.y * exp2(k.y + 1.0) * 0.8, 0.02, 0.3));
        coverage = max(coverage, mix(b0, b1, t.y) * resolved.y * crossAmount);
      }
      float average = mix(0.035, 0.14, tone) * 1.2;
      coverage = mix(average, coverage, resolved.x);
      vec3 graphite = vec3(0.16, 0.165, 0.2);
      paper = mix(paper, graphite, clamp(coverage * 0.55, 0.0, 0.6));
    }
    return paper;
  }

  void main() {
    vec3 n = normalize(vNormal);
    if (!gl_FrontFacing) n = -n;
    vec3 toLight = normalize(uLightPosition - vWorldPosition);
    float diffuse = dot(n, toLight);
    float shadow = sunShadow();
    float lightAmt = smoothstep(-0.02, 0.06, diffuse) * shadow;
    float halfLight = smoothstep(-0.32, -0.04, diffuse);
    // A soft sky fill keeps the dark side readable on both planet halves.
    vec3 radial = normalize(vWorldPosition);
    float skyFill = 0.5 + 0.5 * dot(n, radial);
    // uFlatten keeps only the vertex colors' brightness pattern (dyed yarn).
    vec3 base = uColor * mix(vColor, vec3(dot(vColor, vec3(0.299, 0.587, 0.114)) * 1.25), uFlatten);
    float pixelWorld = max(length(dFdx(vHatch)), length(dFdy(vHatch)));
    vec2 phase = vec2(hatchField(vWorldPosition, HATCH_AXIS_A), hatchField(vWorldPosition, HATCH_AXIS_B)) - vHatchOrigin;
    vec2 fw = vec2(fwidth(phase.x), fwidth(phase.y));

    vec3 life = uAlwaysAlive > 0.5 ? vec3(1.0, 0.0, 0.0) : revivalDetail(vWorldPosition);
    float alive = max(life.x, uAlwaysAlive);

    // Revived: clean flat toon colors, cool violet shade, a soft sky-colored rim.
    vec3 shadeTint = mix(vec3(1.0), uShadowTint, 0.9);
    vec3 deep = base * mix(shadeTint * 0.86, shadeTint, skyFill);
    vec3 mid = mix(deep, base, 0.42);
    vec3 colored = mix(mix(deep, mid, halfLight), base, lightAmt);
    vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
    float rim = pow(1.0 - clamp(dot(n, viewDirection), 0.0, 1.0), 3.0) * skyFill;
    colored += base * rim * vec3(0.08, 0.13, 0.16);
    // Dusk warms the light side and deepens the shade.
    colored *= mix(vec3(1.0), mix(vec3(0.84, 0.78, 1.02), vec3(1.0, 0.8, 0.68), lightAmt), uDusk);

    vec3 color = colored;
    if (alive < 0.995) {
      vec3 sketch = sketchColor(base, lightAmt, halfLight, skyFill, vHatch, phase, fw, pixelWorld);
      color = mix(sketch, colored, alive);
    }
    color *= mix(vec3(1.0), vec3(0.34, 0.38, 0.62), uNight);
    color += base * uEmissive * alive;
    float fringe = life.y * (1.0 - uAlwaysAlive);
    color = mix(color, uFringe, fringe * 0.42) + uFringe * fringe * 0.16;
    gl_FragColor = vec4(color, 1.0);
  }
`;function Rm(e={}){let t=new Co({name:e.name??`UnspoolToon`,uniforms:{...bo.clone(Y.lights),...xm,...jm,uColor:{value:new q(e.color??`#ffffff`)},uAlwaysAlive:{value:+!!e.alwaysAlive},uEmissive:{value:e.emissive??0},uFlatten:{value:0},uHatch:{value:e.hatch??1}},vertexShader:Im,fragmentShader:Lm,lights:!0,vertexColors:!!e.vertexColors}),n=e.side??(e.sway?2:void 0);return n!==void 0&&(t.side=n),e.sway&&(t.defines={...t.defines,USE_SWAY:``}),t.userData.planetShadowReceiver=!0,t.userData.castShadow=e.castShadow??!0,t.userData.noOutline=!!e.noOutline,t}var zm=1e-10;function Bm(e,t=new W(0,0,-1)){let n=t.clone().addScaledVector(e,-t.dot(e));if(n.lengthSq()<zm){let t=Math.abs(e.x)<.8?new W(1,0,0):new W(0,0,1);n.copy(t).addScaledVector(e,-t.dot(e))}return n.normalize()}function Vm(e,t,n){let r=new lt;return t.dot(n)<-.9999999999?r.setFromAxisAngle(Bm(t,e),Math.PI):r.setFromUnitVectors(t,n),Bm(n,e.clone().applyQuaternion(r))}function Hm(e,t,n,r,i){if(!(i>0)||!Number.isFinite(i))throw Error(`Sphere radius must be positive and finite.`);let a=Bm(e,n),o=new W().crossVectors(e,a).normalize(),s=new lt().setFromAxisAngle(o,r/i),c=e.clone().applyQuaternion(s).normalize();return{normal:c,forward:Bm(c,t.clone().applyQuaternion(s)),direction:Bm(c,a.applyQuaternion(s))}}function Um(e,t,n,r){let i=Bm(n,t),a=new W().crossVectors(e,i),o=Math.atan2(a.dot(n),e.dot(i));return Bm(n,e.clone().applyAxisAngle(n,o*Math.min(1,Math.max(0,r))))}function Wm(e,t){let n=Bm(e,t),r=new W().crossVectors(e,n).normalize();return new lt().setFromRotationMatrix(new K().makeBasis(r,e,n))}var Gm=new Map;function Km(e){if(typeof e!=`string`)return e;let t=Gm.get(e);return t||(t=new q(e),Gm.set(e,t)),t}function qm(e,t){let n=Km(e).clone();return t>=0?n.lerp(new q(1,1,1),t):n.multiplyScalar(1+t)}function Jm(e,t,n){return Km(e).clone().lerp(Km(t),n)}function Ym(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Xm(e){let t=e.index?e.toNonIndexed():e.clone();t.getAttribute(`uv`)&&t.deleteAttribute(`uv`),t.computeVertexNormals();let n=Float32Array.from(t.getAttribute(`position`).array),r=Float32Array.from(t.getAttribute(`normal`).array);return t.dispose(),{pos:n,nor:r,count:n.length/3}}function Zm(e){let t=[];for(let n of e)for(let e=1;e+1<n.length;e++)t.push(...n[0],...n[e],...n[e+1]);let n=new sr;return n.setAttribute(`position`,new J(new Float32Array(t),3)),Xm(n)}var Qm=new Map;function $m(e,t){let n=Qm.get(e);return n||(n=t(),Qm.set(e,n)),n}var eh=()=>$m(`box`,()=>Xm(new Bi(1,1,1))),th=(e,t=1,n=`top`)=>$m(`cyl:${e}:${t.toFixed(3)}:${n}`,()=>{let r=new Vi(t,1,1,e,1).translate(0,.5,0).toNonIndexed(),i=r.getAttribute(`position`),a=[];for(let e of r.groups)if(e.materialIndex===0||e.materialIndex===1&&n!==`none`||e.materialIndex===2&&n===`both`)for(let t=e.start;t<e.start+e.count;t++)a.push(i.getX(t),i.getY(t),i.getZ(t));let o=new sr;return o.setAttribute(`position`,new J(new Float32Array(a),3)),Xm(o)}),nh=()=>$m(`octa`,()=>Xm(new lo(1,0))),rh=()=>$m(`box-nb`,()=>{let e=new Bi(1,1,1).toNonIndexed().getAttribute(`position`),t=[];for(let n=0;n<e.count;n++)Math.floor(n/6)!==3&&t.push(e.getX(n),e.getY(n),e.getZ(n));let n=new sr;return n.setAttribute(`position`,new J(new Float32Array(t),3)),Xm(n)}),ih=(e,t)=>$m(`frame:${e.toFixed(2)}:${t.toFixed(2)}`,()=>{let n=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]],r=n.map(([n,r])=>[n*e,r*t]),i=[];for(let e=0;e<4;e++){let t=(e+1)%4;i.push([[n[e][0],n[e][1],1],[n[t][0],n[t][1],1],[r[t][0],r[t][1],1],[r[e][0],r[e][1],1]]),i.push([[n[t][0],n[t][1],0],[n[e][0],n[e][1],0],[n[e][0],n[e][1],1],[n[t][0],n[t][1],1]]),i.push([[r[e][0],r[e][1],0],[r[t][0],r[t][1],0],[r[t][0],r[t][1],1],[r[e][0],r[e][1],1]])}return Zm(i)}),ah=(e,t=!1)=>$m(`cone:${e}:${t}`,()=>{let n=new Hi(1,1,e,1).translate(0,.5,0).toNonIndexed(),r=n.getAttribute(`position`),i=[];for(let e of n.groups)if(e.materialIndex===0||t)for(let t=e.start;t<e.start+e.count;t++)i.push(r.getX(t),r.getY(t),r.getZ(t));let a=new sr;return a.setAttribute(`position`,new J(new Float32Array(i),3)),Xm(a)}),oh=(e=1)=>$m(`ball:${e}`,()=>Xm(new so(1,e))),sh=()=>$m(`gable`,()=>{let e=.5,t=.5,n=[-.5,0,-.5],r=[e,0,-.5],i=[e,0,t],a=[-.5,0,t],o=[0,1,-.5],s=[0,1,t];return Zm([[a,i,s],[r,n,o],[i,r,o,s],[n,a,s,o],[n,r,i,a]])}),ch=e=>$m(`hip:${e.toFixed(3)}`,()=>{let t=.5,n=.5,r=Math.max(0,n-e),i=[-.5,0,-.5],a=[t,0,-.5],o=[t,0,n],s=[-.5,0,n],c=[0,1,-r],l=[0,1,r];return Zm([[s,o,l],[a,i,c],[o,a,c,l],[i,s,l,c],[i,a,o,s]])}),lh=()=>$m(`wedge`,()=>{let e=.5,t=.5,n=[-.5,0,-.5],r=[e,0,-.5],i=[e,0,t],a=[-.5,0,t],o=[-.5,1,t],s=[e,1,t];return Zm([[n,o,s,r],[a,i,s,o],[r,s,i],[n,a,o],[n,r,i,a]])}),uh=()=>$m(`blade`,()=>Zm([[[-.5,0,0],[.5,0,0],[0,1,0]]]));function dh(e,t,n=5){return $m(`shape:${e}`,()=>Xm(new io(t(),{depth:1,bevelEnabled:!1,curveSegments:n})))}var fh=new K,ph=new G,mh=new lt,hh=new W,gh=new W,_h=new W,vh=new Vt,yh=class{kind;random;positions=[];normals=[];colors=[];extra=[];triangles=0;constructor(e,t){this.kind=e,this.random=t}get empty(){return this.positions.length===0}add(e,t,n,r,i={}){let a=fh.multiplyMatrices(n,t);ph.getNormalMatrix(a);let o=Km(r),s=i.jitter??.025,c=1+(this.random()-.5)*2*s,l=o.r*c,u=o.g*c,d=o.b*c,f=i.swayHeight??1,p=i.sway??0,m=e.count,h=t.elements;for(let t=0;t<m;t++){let n=t*3;if(hh.set(e.pos[n],e.pos[n+1],e.pos[n+2]),this.kind===`sway`){let e=h[1]*hh.x+h[5]*hh.y+h[9]*hh.z+h[13];this.extra.push(p===0?0:p*Math.min(1,Math.max(0,e/f))**1.2)}else this.kind===`glow`&&this.extra.push(i.glow??0);hh.applyMatrix4(a),this.positions.push(hh.x,hh.y,hh.z),hh.set(e.nor[n],e.nor[n+1],e.nor[n+2]).applyMatrix3(ph).normalize(),this.normals.push(hh.x,hh.y,hh.z),this.colors.push(l,u,d)}this.triangles+=m/3}addSoup(e,t,n=0){let r=Km(t),i=1+(this.random()-.5)*.04,a=new W,o=new W,s=new W;for(let t=0;t+8<e.length+0;t+=9){a.set(e[t],e[t+1],e[t+2]),o.set(e[t+3],e[t+4],e[t+5]),s.set(e[t+6],e[t+7],e[t+8]);let c=o.clone().sub(a).cross(s.clone().sub(a)).normalize();for(let a=0;a<3;a++)this.positions.push(e[t+a*3],e[t+a*3+1],e[t+a*3+2]),this.normals.push(c.x,c.y,c.z),this.colors.push(r.r*i,r.g*i,r.b*i),this.kind!==`plain`&&this.extra.push(this.kind===`glow`?n:0)}this.triangles+=e.length/9}build(){if(!this.positions.length)return null;let e=new sr;return e.setAttribute(`position`,new J(new Float32Array(this.positions),3)),e.setAttribute(`normal`,new J(new Float32Array(this.normals),3)),e.setAttribute(`color`,new J(new Float32Array(this.colors),3)),this.kind===`sway`&&e.setAttribute(`aSway`,new J(new Float32Array(this.extra),1)),this.kind===`glow`&&e.setAttribute(`aGlow`,new J(new Float32Array(this.extra),1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}},bh=class{positions=[];add(e,t,n){let r=fh.multiplyMatrices(n,t);for(let t=0;t<e.count;t++){let n=t*3;hh.set(e.pos[n],e.pos[n+1],e.pos[n+2]).applyMatrix4(r),this.positions.push(hh.x,hh.y,hh.z)}}addWorldTriangles(e){for(let t=0;t<e.length;t++)this.positions.push(e[t])}build(){if(!this.positions.length)return null;let e=new sr;return e.setAttribute(`position`,new J(new Float32Array(this.positions),3)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function xh(e=0,t=0,n=0,r=0,i=0,a=0,o=1,s=o,c=o,l=new K){return mh.setFromEuler(vh.set(r,i,a,`YXZ`)),l.compose(_h.set(e,t,n),mh,gh.set(o,s,c))}var Sh=class{collector;constructor(e){this.collector=e}part(e,t,n,r,i){this.collector.add(e,t,n,r,i)}},Ch=class{store;constructor(e){this.store=e}part(e,t,n){this.store.add(e,t,n)}},wh=new K,Th=class e{sink;root;base;constructor(e,t,n=null){this.sink=e,this.root=t,this.base=n}put(e,t,n,r){this.sink.part(e,this.base?wh.multiplyMatrices(this.base,t):t,this.root,n,r)}box(e,t,n,r,i,a,o=`#fff`,s){let c=s?.rot,l=!c&&i-t/2<=.03&&i-t/2>=-.9&&this.sink instanceof Sh&&this.base===null;return this.put(l?rh():eh(),xh(r,i,a,c?.[0],c?.[1],c?.[2],e,t,n),o,s),this}frame(e,t,n,r,i,a,o,s=`#fff`,c){return this.put(ih(Math.max(.05,(e-2*r)/e),Math.max(.05,(t-2*r)/t)),xh(i,a,o,0,0,0,e,t,n),s,c),this}octa(e,t,n,r,i=`#fff`,a={}){let o=a.scale??[1,1,1],s=a.rot;return this.put(nh(),xh(t,n,r,s?.[0],s?.[1],s?.[2],e*o[0],e*o[1],e*o[2]),i,a),this}block(e,t,n,r,i,a,o=`#fff`,s){return this.box(r-e,i-t,a-n,(e+r)/2,(t+i)/2,(n+a)/2,o,s)}cyl(e,t,n,r,i,a=`#fff`,o={}){let s=o.rTop===void 0?1:o.rTop/e,c=o.rot;return this.put(th(o.seg??8,s,o.caps??`top`),xh(n,r,i,c?.[0],c?.[1],c?.[2],e,t,e),a,o),this}barrelX(e,t,n,r,i,a=`#fff`,o={}){return this.put(th(o.seg??8,1,`both`),xh(n-t/2,r,i,0,0,-Math.PI/2,e,t,e),a,o),this}barrelZ(e,t,n,r,i,a=`#fff`,o={}){return this.put(th(o.seg??8,1,`both`),xh(n,r,i-t/2,Math.PI/2,0,0,e,t,e),a,o),this}cone(e,t,n,r,i,a=`#fff`,o={}){let s=o.rot;return this.put(ah(o.seg??8),xh(n,r,i,s?.[0],s?.[1],s?.[2],e,t,e),a,o),this}ball(e,t,n,r,i=`#fff`,a={}){let o=a.scale??[1,1,1],s=a.rot;return this.put(oh(a.detail??1),xh(t,n,r,s?.[0],s?.[1],s?.[2],e*o[0],e*o[1],e*o[2]),i,a),this}gable(e,t,n,r,i,a,o=`#fff`,s){let c=s?.rot;return this.put(sh(),xh(r,i,a,c?.[0],c?.[1],c?.[2],e,t,n),o,s),this}hip(e,t,n,r,i,a,o,s=`#fff`,c){let l=c?.rot;return this.put(ch(r),xh(i,a,o,l?.[0],l?.[1],l?.[2],e,t,n),s,c),this}blade(e,t,n,r,i,a=`#fff`,o={}){let s=o.rot;return this.put(uh(),xh(n,r,i,s?.[0],s?.[1],s?.[2],e,t,1),a,o),this}wedge(e,t,n,r,i,a,o=`#fff`,s){let c=s?.rot;return this.put(lh(),xh(r,i,a,c?.[0],c?.[1],c?.[2],e,t,n),o,s),this}shape(e,t,n,r,i,a,o,s=`#fff`,c){let l=c?.rot;return this.put(e,xh(i,a,o,l?.[0],l?.[1],l?.[2],t,n,r),s,c),this}rod(e,t,n,r,i,a,o,s=`#fff`,c={}){let l=r-e,u=i-t,d=a-n,f=Math.hypot(l,u,d);if(f<1e-6)return this;let p=new lt().setFromUnitVectors(new W(0,1,0),new W(l/f,u/f,d/f));return this.put(th(c.seg??4,1,o<.04?`none`:`both`),new K().compose(new W(e,t,n),p,new W(o,f,o)),s,c),this}taper(e,t,n,r,i,a,o,s,c=`#fff`,l={}){let u=r-e,d=i-t,f=a-n,p=Math.hypot(u,d,f);if(p<1e-6)return this;let m=new lt().setFromUnitVectors(new W(0,1,0),new W(u/p,d/p,f/p));return this.put(th(l.seg??6,Math.max(.05,s/o),`top`),new K().compose(new W(e,t,n),m,new W(o,p,o)),c,l),this}cable(e,t,n,r,i,a,o,s,c=`#2a2c3a`,l=8){let u=e,d=t,f=n;for(let p=1;p<=l;p++){let m=p/l,h=e+(r-e)*m,g=n+(a-n)*m,_=t+(i-t)*m-o*4*m*(1-m);this.rod(u,d,f,h,_,g,s,c,{seg:3,jitter:0}),u=h,d=_,f=g}return this}at(t,n,r,i=0,a=0,o=0){let s=xh(t,n,r,a,i,o);return new e(this.sink,this.root,this.base?new K().multiplyMatrices(this.base,s):s)}withMatrix(t){return new e(this.sink,this.root,this.base?new K().multiplyMatrices(this.base,t):t.clone())}},Eh=Math.PI/180;14*Eh;var Dh=new W(0,1,0);function Oh(e){return Bm(e,Dh)}function kh(e){return new W().crossVectors(Oh(e),e).normalize()}function Ah(e){let t=e.clone().normalize();return{lat:Math.asin(Math.max(-1,Math.min(1,t.y)))/Eh,lon:Math.atan2(t.x,t.z)/Eh}}function jh(e,t){return Oh(e).multiplyScalar(Math.cos(t)).addScaledVector(kh(e),Math.sin(t)).normalize()}function Mh(e,t){let n=e.clone().normalize(),r=Bm(n,t),i=new K().makeRotationFromQuaternion(Wm(n,r)).setPosition(e);return{origin:e.clone(),up:n,forward:r,matrix:i}}function Nh(e,t){return Mh(e,jh(e.clone().normalize(),t))}var Ph=14,Fh=.42;function Ih(e,t,n=0){let r=Math.min(1,Math.max(-1,e.dot(t)));if(r<-.2)return[1e3,1e3];let i=Math.acos(r);if(i<1e-7)return[0,0];let a=e.x-t.x*r,o=e.y-t.y*r,s=e.z-t.z*r,c=Math.hypot(a,o,s),l=kh(t),u=Oh(t),d=(a*l.x+o*l.y+s*l.z)/c*i*14,f=(a*u.x+o*u.y+s*u.z)/c*i*14;if(!n)return[d,f];let p=Math.cos(n),m=Math.sin(n);return[d*p+f*m,-d*m+f*p]}var Lh=new Map;function Rh(e){let t=Lh.get(e);return t||(t=um(e.lat,e.lon),Lh.set(e,t)),t}function zh(e,t){let[n,r]=Ih(e,Rh(t),t.rot);return(1-Math.hypot(n/t.rx,r/t.ry))*Math.min(t.rx,t.ry)}var Bh=[{lat:-30,lon:-19,rx:8.3,ry:8.1},{lat:-25,lon:14,rx:6.85,ry:6.85},{lat:-24,lon:72,rx:3.6,ry:3.1},{lat:-46,lon:128,rx:3,ry:2.5},{lat:-38,lon:-104,rx:3.2,ry:2.6}],Vh=[{lat:-3,lon:-27.5,rx:2.7,ry:3.8,rot:0}];function Hh(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Uh(e){return .5*Math.sin(e.x*5.1+1.3)*Math.sin(e.y*4.7+e.z*2.2)+.3*Math.sin(e.z*9.3+e.x*3.1+.7)*Math.sin(e.y*8.1-e.x*2)+.2*Math.sin(e.x*17+e.y*11)*Math.sin(e.z*13-.5)}function Wh(e){let t=-1e3;for(let n of Bh)t=Math.max(t,zh(e,n));if(t>-4){for(let n of Vh)t=Math.min(t,-zh(e,n));t+=.22*Uh(e)*1.6}return t}var Gh=[{lat:38.2,lon:131.5,sigma:7.5,amp:1.9},{lat:6,lon:132,sigma:7.5,amp:.95},{lat:72,lon:0,sigma:8,amp:.7},{lat:-58,lon:180,sigma:8,amp:.7},{lat:-38,lon:100,sigma:9,amp:1},{lat:-50,lon:-80,sigma:10,amp:1.3},{lat:32,lon:-40,sigma:7,amp:.6},{lat:48,lon:62,sigma:8,amp:.8},{lat:-8,lon:150,sigma:7,amp:.9},{lat:38,lon:-150,sigma:9,amp:1},{lat:-78,lon:30,sigma:10,amp:.9},{lat:12,lon:178,sigma:8,amp:.8},{lat:45,lon:-85,sigma:8,amp:.7},{lat:-20,lon:-150,sigma:8,amp:.8}],Kh=[{lat:10,lon:0,r0:6.6,r1:9.6},{lat:15.07,lon:106.92,r0:3.4,r1:5},{lat:15,lon:-118,r0:6.8,r1:9.8},{lat:-1.53,lon:136.91,r0:3.3,r1:5},{lat:72,lon:0,r0:2.2,r1:4.2},{lat:-58,lon:180,r0:1.8,r1:4.4}],qh=Kh.map(e=>um(e.lat,e.lon)),Jh=Gh.map(e=>um(e.lat,e.lon));function Yh(e){let t=0,n=-1;for(let r=0;r<Kh.length;r++){let i=Kh[r],a=Math.acos(Math.min(1,Math.max(-1,e.dot(qh[r]))))*14,o=1-Hh(i.r0,i.r1,a);o>t&&(t=o,n=r)}return[t,n]}function Xh(e){return-1.55*Hh(-1.5,3.8,e)}function Zh(e){let t=0;for(let n=0;n<Gh.length;n++){let r=Gh[n],i=Math.acos(Math.min(1,Math.max(-1,e.dot(Jh[n]))))/Eh;t+=r.amp*Math.exp(-(i*i)/(2*r.sigma*r.sigma))}return t}function Qh(e){let[t,n]=Yh(e),r=Zh(e),i=n>=0?Zh(qh[n]):0,a=.11*Uh(e)+.05*Math.sin(e.x*23+e.z*19)*Math.sin(e.y*21-e.x*7);return r*(1-t)+i*t+a*(1-.92*t)}function $h(e){let t=e,n=Wh(t),r=1-Hh(-2.4,.2,n),i=Ph+Qh(t)*r+Xh(n);return i>13.708&&i<13.72+.012&&(i+=.02),i}function eg(e){let t=e.clone().normalize();return t.multiplyScalar($h(t))}var tg=[{id:`harbor`,lat:10,lon:0},{id:`workshop`,lat:18,lon:112},{id:`oldstreet`,lat:15,lon:-118},{id:`grove`,lat:72,lon:0},{id:`far`,lat:-58,lon:180},{id:`wild-ne`,lat:45,lon:55},{id:`wild-nw`,lat:42,lon:-60},{id:`wild-n2`,lat:40,lon:180},{id:`wild-s1`,lat:-28,lon:70},{id:`wild-s2`,lat:-35,lon:118},{id:`wild-s3`,lat:-35,lon:-108},{id:`wild-s4`,lat:-72,lon:10},{id:`wild-s5`,lat:-62,lon:75},{id:`wild-s6`,lat:-60,lon:-75},{id:`wild-e`,lat:-8,lon:152},{id:`wild-w`,lat:-12,lon:-158},{id:`wild-mid`,lat:20,lon:-45},{id:`wild-bay`,lat:-50,lon:0}],ng=class e{frame;s;d;f;g;c;constructor(e,t,n,r,i,a){this.frame=e,this.s=t,this.d=n,this.f=r,this.g=i,this.c=a}at(t,n,r,i=0,a=0,o=0){return new e(this.frame,this.s.at(t,n,r,i,a,o),this.d.at(t,n,r,i,a,o),this.f.at(t,n,r,i,a,o),this.g.at(t,n,r,i,a,o),this.c.at(t,n,r,i,a,o))}p(e,t,n){let r=this.s.base?new K().multiplyMatrices(this.s.root,this.s.base):this.s.root;return new W(e,t,n).applyMatrix4(r)}anchor(e,t,n,r=0,i=1){let a=this.p(e,t,n),o=a.clone().normalize(),s=this.s.base?new K().multiplyMatrices(this.s.root,this.s.base):this.s.root;return{position:a,normal:o,forward:Bm(o,new W(r,0,i).transformDirection(s))}}},rg=class{zones;structures=new bh;sockets={};npcs={};paths={};spawn;farDoor;greatTree;hooks={activate:{},updaters:[],finale:[]};openings=[];random;triangles=0;constructor(e=11){this.random=Ym(e),this.zones=tg.map((e,t)=>({id:e.id,dir:um(e.lat,e.lon),solid:new yh(`plain`,Ym(100+t)),detail:new yh(`glow`,Ym(200+t)),foliage:new yh(`sway`,Ym(300+t)),small:new yh(`sway`,Ym(400+t))}))}zoneOf(e){let t=e.clone().normalize(),n=this.zones[0],r=-2;for(let e of this.zones){let i=e.dir.dot(t);i>r&&(r=i,n=e)}return n}place(e,t,n=0,r=0){let i=um(e,t);return Nh(eg(i).addScaledVector(i,r),n*Eh)}placeRadius(e,t,n){return Nh(e.clone().normalize().clone().multiplyScalar(n),t)}placeAt(e,t=0,n=0){let r=e.clone().normalize();return Nh(eg(r).addScaledVector(r,n),t)}kit(e,t){let n=t?this.zones.find(e=>e.id===t):this.zoneOf(e.origin),r=e.matrix;return new ng(e,new Th(new Sh(n.solid),r),new Th(new Sh(n.detail),r),new Th(new Sh(n.foliage),r),new Th(new Sh(n.small),r),new Th(new Ch(this.structures),r))}worldKit(e){let t=this.zones.find(t=>t.id===e),n=new K;return new ng(Mh(new W(0,14,0),new W(0,0,1)),new Th(new Sh(t.solid),n),new Th(new Sh(t.detail),n),new Th(new Sh(t.foliage),n),new Th(new Sh(t.small),n),new Th(new Ch(this.structures),n))}kitAtPoint(e,t){return this.kit(Mh(e,t))}onActivate(e,t){(this.hooks.activate[e]??=[]).push(t)}onUpdate(e){this.hooks.updaters.push(e)}onFinale(e){this.hooks.finale.push(e)}open(e){this.openings.push(e)}},ig=class{ctx;frame;group=new on;kit;solid;detail;foliage;meshes=[];constructor(e,t,n,r=new W,i=1){this.ctx=e,this.frame=n;let a=new K;this.solid=new yh(`plain`,Ym(900+i)),this.detail=new yh(`glow`,Ym(950+i)),this.foliage=new yh(`sway`,Ym(970+i)),this.kit=new ng(n,new Th(new Sh(this.solid),a),new Th(new Sh(this.detail),a),new Th(new Sh(this.foliage),a),new Th(new Sh(this.foliage),a),new Th(new Ch(e.b.structures),n.matrix)),this.group.position.copy(r),t.add(this.group)}mount(){let e=(e,t,n)=>{let r=e.build();if(!r)return;let i=new jr(r,t);i.name=n,this.group.add(i),this.meshes.push(i)};return e(this.solid,this.ctx.mats.solid,`PartSolid`),e(this.detail,this.ctx.mats.detail,`PartDetail`),e(this.foliage,this.ctx.mats.foliage,`PartFoliage`),this}};function ag(e,t){let n=new on;return n.matrixAutoUpdate=!1,n.matrix.copy(t.matrix),n.matrixWorldNeedsUpdate=!0,e.group.add(n),n}var Z={...Am,white:`#fbf6ea`,butter:`#f4d98a`,mint:`#bfe0c4`,lavender:`#cfc3e6`,peach:`#f7c9a0`,stone:`#c9c3b8`,stoneDark:`#a8a296`,cobble:`#d3cabb`,brick:`#c9694f`,woodDark:`#7a5236`,woodLight:`#d6a672`,plank:`#c18f5c`,iron:`#555a6c`,ironLight:`#7b8196`,glass:`#6f8aa8`,glassWarm:`#ffd98a`,brass:`#e8b84a`,red:`#d9534f`,redDark:`#a63f45`,navy:`#3c5a8a`,sky:`#7fc4e0`,rope:`#cdb27d`,cloth:`#f4efe2`,coal:`#44465a`,dirt:Am.path,dirtDark:`#cfaa74`,paper:`#ece6d8`,tulip:`#ee6f86`,daisy:`#fff3d0`,violet:`#a98bd8`,orange:`#f2994a`,yellow:`#ffd24a`,leafDark:`#468f58`,leafMid:Am.leaf,leafLight:Am.leafLight,trunk:`#8a5a3c`,trunkLight:`#a97a52`,pine:`#3f8a63`,pineLight:`#58a574`,autumn:`#e8a23e`,moss:`#7fa86a`,darkHouse:`#4a4a63`,darkRoof:`#33344a`,darkWindow:`#2b2d44`};Z.wallCream,Z.wallPink,Z.wallBlue,Z.butter,Z.mint,Z.peach,Z.lavender,Z.roofTerracotta,Z.roofTeal,Z.roofMustard,Z.brick,Z.navy;var og=[Z.tulip,Z.yellow,Z.violet,Z.orange,Z.white,Z.blossom],sg={none:0,lighthouse:1,harborHub:2,workshopHub:3,oldHub:4,oldWindows:5,neighbors:6,oldLanterns:7,finale:8,farWindow:9,rootHarbor:10,rootWorkshop:11,rootOldStreet:12,workshopWindows:13,harborWindows:14,forge:15};function cg(){let e=Rm({vertexColors:!0,name:`UnspoolSolid`}),t=Rm({vertexColors:!0,name:`UnspoolTerrain`,castShadow:!1}),n=Rm({vertexColors:!0,sway:!0,name:`UnspoolGroundCover`,castShadow:!1}),r=Rm({vertexColors:!0,sway:!0,name:`UnspoolFoliage`}),i=Rm({vertexColors:!0,name:`UnspoolDetail`,castShadow:!1}),a=Array.from({length:16},()=>new W);lg(i,a);let o=new Map;return{solid:e,detail:i,foliage:r,small:n,terrain:t,glow:a,setGlow(e,t,n){let r=o.get(e);r||(r=new W(1,.85,.5),o.set(e,r)),Array.isArray(t)?r.set(t[0],t[1],t[2]):typeof t!=`string`&&r.copy(t),a[e].copy(r).multiplyScalar(n)}}}function lg(e,t){let n=e.vertexShader,r=e.fragmentShader,i=`color += base * uEmissive * alive;`;return!n.includes(`void main() {`)||!r.includes(`void main() {`)||!r.includes(i)?!1:(e.vertexShader=n.replace(`void main() {`,`attribute float aGlow;
varying float vGlow;
void main() {
    vGlow = aGlow;`),e.fragmentShader=r.replace(`void main() {`,`varying float vGlow;
uniform vec3 uGlow[16];
void main() {`).replace(i,`${i}\n    color += uGlow[int(vGlow + 0.5)] * alive;`),e.uniforms.uGlow={value:t},!0)}var ug=[];function dg(){ug=[]}function fg(e,t,n){ug.push({position:e.clone(),radius:t,channel:n})}function pg(e){if(!ug.length)return;let t=new uo(2,2);t.deleteAttribute(`normal`);let n=new Ur(t,new Co({name:`WorldHalos`,transparent:!0,depthWrite:!1,blending:2,userData:{noOutline:!0,castShadow:!1},uniforms:{uGlow:{value:e.mats.glow}},vertexShader:`
      attribute float aChannel;
      attribute float aRadius;
      uniform vec3 uGlow[16];
      varying vec2 vUv;
      varying vec3 vTint;
      void main() {
        vUv = position.xy;
        vec3 g = uGlow[int(aChannel + 0.5)];
        float level = max(g.x, max(g.y, g.z));
        vTint = level > 0.001 ? g / level : vec3(1.0);
        vTint *= min(level, 1.4);
        vec4 center = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float size = aRadius * (level > 0.01 ? 1.0 : 0.0);
        center.xy += position.xy * size;
        gl_Position = projectionMatrix * center;
      }`,fragmentShader:`
      varying vec2 vUv;
      varying vec3 vTint;
      void main() {
        float r = length(vUv);
        float a = smoothstep(1.0, 0.0, r);
        a = a * a * 0.55;
        gl_FragColor = vec4(vTint * a, a);
      }`}),ug.length);n.name=`Halos`,n.frustumCulled=!1,n.renderOrder=5;let r=new Float32Array(ug.length),i=new Float32Array(ug.length),a=new K;return ug.forEach((e,t)=>{a.makeTranslation(e.position.x,e.position.y,e.position.z),n.setMatrixAt(t,a),r[t]=e.channel,i[t]=e.radius}),t.setAttribute(`aChannel`,new Fr(r,1)),t.setAttribute(`aRadius`,new Fr(i,1)),e.group.add(n),n}function mg(e,t,n){let r=new ba;return r.absarc(e,t,n,0,Math.PI*2,!1),r}function hg(e,t,n,r){let i=new ba;return i.absellipse(e,t,n,r,0,Math.PI*2,!1,0),i}function gg(e){let t=new ba;t.moveTo(e[0][0],e[0][1]);for(let n=1;n<e.length;n++)t.lineTo(e[n][0],e[n][1]);return t.closePath(),t}function _g(e,t,n,r){return gg([[e,t],[n,t],[n,r],[e,r]])}function vg(e,t,n,r){let i=mg(e,t,n),a=new ya;return a.absarc(e,t,r,0,Math.PI*2,!0),i.holes.push(a),i}function yg(){let e=[];for(let t=0;t<8;t++){let n=t/8*Math.PI*2;for(let[t,r]of[[-.2,.33],[-.13,.47],[.13,.47],[.2,.33]])e.push([Math.cos(n+t)*r,Math.sin(n+t)*r])}let t=gg(e),n=new ya;return n.absarc(0,0,.14,0,Math.PI*2,!0),t.holes.push(n),t}function bg(e,t,n,r,i=8){let a=[];for(let e=0;e<=i;e++){let o=n+(r-n)*e/i;a.push([Math.cos(o)*t,Math.sin(o)*t])}for(let t=i;t>=0;t--){let o=n+(r-n)*t/i;a.push([Math.cos(o)*e,Math.sin(o)*e])}return gg(a)}var xg={fish:[{key:`fish-body`,make:()=>hg(-.06,0,.36,.21),color:`a`,segments:10},{key:`fish-tail`,make:()=>gg([[.22,0],[.5,.24],[.5,-.24]]),color:`a`},{key:`fish-fin`,make:()=>gg([[-.16,.17],[.02,.36],[.1,.16]]),color:`b`},{key:`fish-eye`,make:()=>mg(-.24,.04,.045),color:`ink`,segments:6}],bowl:[{key:`bowl-noodle`,make:()=>{let e=new ba;return e.absarc(0,.06,.3,0,Math.PI,!1),e.closePath(),e},color:`b`,segments:8},{key:`bowl-body`,make:()=>{let e=new ba;return e.moveTo(-.42,.05),e.absarc(0,.05,.42,Math.PI,Math.PI*2,!1),e.closePath(),e},color:`a`,segments:9},{key:`bowl-stick1`,make:()=>gg([[.05,.2],[.1,.2],[.34,.5],[.29,.5]]),color:`ink`},{key:`bowl-stick2`,make:()=>gg([[.14,.2],[.19,.2],[.42,.46],[.37,.46]]),color:`ink`}],cog:[{key:`cog`,make:yg,color:`a`},{key:`cog-dot`,make:()=>mg(0,0,.06),color:`ink`,segments:6}],flower:[...[0,1,2,3,4].map(e=>({key:`flower-petal${e}`,make:()=>mg(Math.cos(e/5*Math.PI*2+1.57)*.24,Math.sin(e/5*Math.PI*2+1.57)*.24,.17),color:`a`,segments:8})),{key:`flower-core`,make:()=>mg(0,0,.13),color:`b`,segments:8}],anchor:[{key:`anchor-ring`,make:()=>vg(0,.38,.1,.045),color:`a`,segments:8},{key:`anchor-shaft`,make:()=>_g(-.04,-.34,.04,.3),color:`a`},{key:`anchor-stock`,make:()=>_g(-.18,.2,.18,.26),color:`a`},{key:`anchor-arms`,make:()=>bg(.3,.38,Math.PI*1.12,Math.PI*1.88,8),color:`a`},{key:`anchor-tips`,make:()=>gg([[-.42,-.04],[-.3,-.22],[-.22,-.02]]),color:`b`},{key:`anchor-tips2`,make:()=>gg([[.42,-.04],[.22,-.02],[.3,-.22]]),color:`b`}],lantern:[{key:`lantern-body`,make:()=>hg(0,-.02,.24,.3),color:`a`,segments:9},{key:`lantern-cap`,make:()=>_g(-.12,.26,.12,.36),color:`ink`},{key:`lantern-base`,make:()=>_g(-.1,-.36,.1,-.28),color:`ink`},{key:`lantern-band`,make:()=>_g(-.22,-.04,.22,.02),color:`b`}],loaf:[{key:`loaf-body`,make:()=>hg(0,0,.44,.22),color:`a`,segments:10},{key:`loaf-cut1`,make:()=>gg([[-.2,.12],[-.14,.12],[-.08,-.1],[-.14,-.1]]),color:`b`},{key:`loaf-cut2`,make:()=>gg([[.02,.15],[.08,.15],[.14,-.1],[.08,-.1]]),color:`b`},{key:`loaf-cut3`,make:()=>gg([[.22,.12],[.28,.12],[.3,-.08],[.24,-.08]]),color:`b`}],teapot:[{key:`pot-body`,make:()=>mg(0,-.04,.28),color:`a`,segments:10},{key:`pot-lid`,make:()=>mg(0,.28,.09),color:`b`,segments:8},{key:`pot-spout`,make:()=>gg([[.22,0],[.48,.2],[.42,.26],[.2,.12]]),color:`a`},{key:`pot-handle`,make:()=>vg(-.34,0,.14,.07),color:`b`,segments:8}],spool:[{key:`spool-core`,make:()=>_g(-.2,-.26,.2,.26),color:`b`},{key:`spool-top`,make:()=>_g(-.32,.26,.32,.36),color:`a`},{key:`spool-bot`,make:()=>_g(-.32,-.36,.32,-.26),color:`a`},{key:`spool-line`,make:()=>gg([[-.2,.1],[.2,.18],[.2,.12],[-.2,.04]]),color:`ink`},{key:`spool-line2`,make:()=>gg([[-.2,-.1],[.2,-.02],[.2,-.08],[-.2,-.16]]),color:`ink`}],drop:[{key:`drop-body`,make:()=>{let e=new ba;return e.moveTo(0,.46),e.lineTo(.27,0),e.absarc(0,-.12,.3,.3,Math.PI-.3,!0),e.lineTo(-.27,0),e.closePath(),e},color:`a`,segments:10},{key:`drop-shine`,make:()=>mg(-.1,-.12,.06),color:`b`,segments:6}],bolt:[{key:`bolt`,make:()=>gg([[.06,.48],[-.28,-.04],[-.04,-.04],[-.1,-.48],[.3,.08],[.05,.08]]),color:`a`}],pear:[{key:`pear-body`,make:()=>hg(0,-.12,.28,.28),color:`a`,segments:10},{key:`pear-top`,make:()=>hg(0,.16,.17,.2),color:`a`,segments:8},{key:`pear-stem`,make:()=>_g(-.02,.32,.03,.46),color:`ink`},{key:`pear-leaf`,make:()=>hg(.12,.38,.1,.05),color:`b`,segments:6}]};function Sg(e,t,n,r,i,a,o,s=Z.white,c=.02,l=0){let u=0;for(let d of xg[t]){let t=d.color===`a`?o:d.color===`b`?s:Z.ink;e.shape(dh(d.key,d.make,d.segments??5),a,a,c,n,r,i+u*.004,t,{jitter:0,rot:[0,0,l]}),u++}return e}var Cg=Z.glass;function wg(e,t,n=.22){let r=t-n*2;return Array.from({length:e},(t,n)=>-r/2+r*(n+.5)/e)}function Tg(e,t,n,r={}){let i=r.w??.5,a=r.h??.62,o=r.trim??Z.white;if(e.d.box(i-.09,a-.09,.02,t,n,.036,r.lit?Z.glassWarm:r.glass??Cg,{glow:r.glow??sg.none,jitter:0}),r.curtains&&(e.d.box((i-.09)*.36,(a-.09)*.8,.02,t-(i-.09)*.32,n+.04,.05,r.curtains,{jitter:0}),e.d.box((i-.09)*.36,(a-.09)*.8,.02,t+(i-.09)*.32,n+.04,.05,r.curtains,{jitter:0})),e.s.frame(i+.1,a+.1,.07,.05,t,n,-.005,o,{jitter:0}),r.mullions!==!1&&(e.s.box(.03,a-.04,.055,t,n,.04,o,{jitter:0}),e.s.box(i-.04,.03,.055,t,n+.04,.04,o,{jitter:0})),e.s.box(i+.2,.05,.14,t,n-a/2-.045,.06,qm(o,-.08),{jitter:0}),r.leaves){let o=i/2+.05;r.leaves.flaps.add(e,t-i/2-.05,n,o,a+.06,r.leaves.color,1,r.leaves.tag,r.leaves.open??2.9,r.leaves.rest??0),r.leaves.flaps.add(e,t+i/2+.05,n,o,a+.06,r.leaves.color,-1,r.leaves.tag,r.leaves.open??2.9,r.leaves.rest??0)}else if(r.shutter){let o=i*.5;for(let s of[-1,1]){let c=t+s*(i/2+o/2+.06);e.s.box(o,a+.04,.035,c,n,.035,r.shutter,{jitter:0}),e.s.box(o-.06,.02,.045,c,n,.035,qm(r.shutter,-.16),{jitter:0})}}if(r.box){e.s.box(i+.16,.14,.15,t,n-a/2-.16,.12,Z.woodDark,{jitter:0});let o=r.flowers??[Z.tulip,Z.yellow,Z.white];for(let r=0;r<5;r++){let s=t+(r-2)*(i+.08)/5;e.f.octa(.065,s,n-a/2-.05,.13,Z.leafMid,{sway:.5,swayHeight:.3}),e.f.octa(.045,s+.02,n-a/2+.02,.15,o[r%o.length],{sway:.6,swayHeight:.3})}}}function Eg(e,t,n={}){let r=n.w??.56,i=n.h??1.2,a=n.trim??Z.white,o=n.color??Z.woodDark;e.s.box(r+.16,i+.08,.06,t,i/2+.02,.03,a,{jitter:0}),e.d.box(r,i,.05,t,i/2,.045,o,{jitter:0}),e.d.box(r*.7,i*.34,.03,t,i*.28,.075,qm(o,.12),{jitter:0}),e.d.box(r*.7,i*.34,.03,t,i*.72,.075,qm(o,.12),{jitter:0}),e.d.ball(.035,t+r*.32,i*.5,.085,Z.brass,{detail:0,jitter:0}),e.s.box(r+.3,.06,.28,t,.03,.14,Z.stone,{jitter:.04}),n.step&&e.s.box(r+.5,.09,.2,t,.045,.34,Z.stoneDark,{jitter:.04}),n.lamp&&(e.s.box(.04,.04,.12,t,i+.18,.08,Z.iron,{jitter:0}),e.d.ball(.07,t,i+.14,.15,Z.lantern,{glow:n.glow??sg.finale,jitter:0,detail:0}),fg(e.p(t,i+.14,.15),.45,n.glow??sg.finale))}function Dg(e,t,n,r,i,a=.62,o=.28){let s=Math.max(4,Math.round(r/.2)),c=r/s,l=Math.atan2(o,a),u=Math.hypot(a,o);for(let d=0;d<s;d++){let s=i[d%2],f=t-r/2+c*(d+.5);e.s.box(c,.03,u,f,n-o/2,a/2,s,{rot:[l,0,0],jitter:0}),e.s.box(c,.11,.025,f,n-o-.04,a-.01,s,{jitter:0})}for(let i of[t-r/2+.04,t+r/2-.04])e.s.rod(i,n-o,a-.04,i,0,a-.04,.022,Z.woodDark,{seg:5});e.s.box(r+.04,.05,.05,t,n+.005,.03,Z.woodDark,{jitter:0})}function Og(e,t,n,r,i){let a=r.board??Z.woodLight,o=r.a??Z.red,s=r.b??Z.white;if(r.style===`hang`){e.s.rod(t,n+.34,0,t,n+.34,.58,.02,Z.iron,{seg:5});let i=e.at(t,n,.45,Math.PI/2);i.s.box(.46,.46,.04,0,0,0,a,{jitter:0}),i.s.box(.5,.5,.025,0,0,-.012,Z.woodDark,{jitter:0}),i.d.box(.46,.46,.04,0,0,0,a,{jitter:0}),Sg(i.d,r.kind,0,0,.022,.34,o,s),Sg(e.at(t,n,.45,-Math.PI/2).d,r.kind,0,0,.022,.34,o,s),e.s.rod(t,n+.22,.45,t,n+.34,.45,.012,Z.iron,{seg:4});return}let c=.92,l=.4;e.s.box(1.02,.5,.05,t,n,.03,Z.woodDark,{jitter:0}),e.s.box(c,l,.05,t,n,.05,a,{jitter:0}),Sg(e.d,r.kind,t,n,.075,l*.82,o,s);for(let r of[-1,1])e.s.rod(t+r*(c/2-.05),n+l/2,.04,t+r*(c/2-.05),n+l/2+.12,.04,.012,Z.iron,{seg:4})}function kg(e,t,n,r,i,a,o,s){let c=qm(o,-.12);for(let o=1;o<s;o++){let l=o/s,u=t*(r*(1-l)),d=i+n*r*l;e.s.box(.05,.04,a-.04,u,d+.052,0,c,{rot:[0,0,-t*Math.atan(n)],jitter:0})}}function Ag(e,t,n,r,i,a,o,s,c=!0){let l=s,u=t/2,d=i/u,f=Math.atan(d),p=(u+l)/Math.cos(f)+.02,m=n+l*1.6;e.s.gable(t-.02,i,n-.04,0,r,0,o,{jitter:0});for(let t of[-1,1]){let n=t*(u+l)/2,o=r+i-(i+l*d)/2-0;e.s.box(p,.075,m,n*1,o+0,0,a,{rot:[0,0,-t*f],jitter:.02})}if(e.s.box(.12,.08,m+.03,0,r+i+.045,0,qm(a,-.2),{jitter:0}),c){let t=Math.max(2,Math.round((u+l)/.34));for(let n of[-1,1])kg(e,n,d,u,r,m,a,t)}for(let t of[-1,1])for(let n of[-1,1]){let o=n*(u+l)/2,s=r+i-(i+l*d)/2;e.s.box(p,.12,.04,o,s-.045,t*(m/2-.01),qm(a,-.22),{rot:[0,0,-n*f],jitter:0})}}function jg(e,t,n,r,i,a){e.s.box(.26,i-r,.26,t,(r+i)/2,n,a,{jitter:.03}),e.s.box(.34,.07,.34,t,i+.03,n,qm(a,-.15),{jitter:0}),e.s.cyl(.07,.12,t,i+.06,n,Z.coal,{seg:6,jitter:0})}function Mg(e,t){let{w:n,d:r}=t,i=t.floors??[1.9],a=t.plinth??.18,o=t.trim??Z.white,s=t.wall,c=t.overhang??.22,l=t.roof??`gable`,u=i.reduce((e,t)=>e+t,0),d=a+u,f={wallTop:d,top:d,doorX:0,frontZ:r/2,windows:[]};e.s.block(-n/2-.04,-.45,-r/2-.04,n/2+.04,a,r/2+.04,t.base===null?s:t.base??Z.stone,{jitter:.03});let p=a;i.forEach((t,a)=>{e.s.box(n,t,r,0,p+t/2,0,s,{jitter:.015}),a<i.length-1&&e.s.box(n+.1,.09,r+.1,0,p+t,0,o,{jitter:0}),p+=t});let m=qm(s,-.12);for(let t of[-1,1])for(let i of[-1,1])e.s.box(.09,u,.09,n/2*t,a+u/2,r/2*i,m,{jitter:0});e.s.box(n+.08,.07,r+.08,0,d-.02,0,o,{jitter:0});let h=d;if(l===`gable`){let i=t.ridge===`x`,a=t.rise??Math.min(n,i?r:n)*.42+.1;i?Ag(e.at(0,0,0,Math.PI/2),r,n,d,a,t.roofColor,s,c,t.shingles??!0):Ag(e,n,r,d,a,t.roofColor,s,c,t.shingles??!0),h=d+a}else if(l===`hip`){let i=t.rise??Math.min(n,r)*.5;e.s.hip(n+c*2,i,r+c*2,Math.max(0,(r-n)/2/(r+c*2)),0,d,0,t.roofColor,{jitter:.02}),e.s.box(n+c*2+.02,.07,r+c*2+.02,0,d+.02,0,qm(t.roofColor,-.18),{jitter:0}),h=d+i}else if(l===`shed`){let i=t.rise??.5;e.s.box(n+c*2,.07,r+c*2,0,d+i/2,0,t.roofColor,{rot:[-Math.atan2(i,r),0,0],jitter:.02}),h=d+i}else e.s.box(n+.2,.12,r+.2,0,d+.05,0,t.roofColor,{jitter:.02}),e.s.box(n+.2,.18,.06,0,d+.15,r/2+.07,qm(t.roofColor,-.1),{jitter:0}),e.s.box(n+.2,.18,.06,0,d+.15,-r/2-.07,qm(t.roofColor,-.1),{jitter:0}),h=d+.2;f.top=h,t.chimney&&(jg(e,t.chimney.x,t.chimney.z,d-.1,h+.45,t.chimney.color??Z.brick),f.chimneyTop={x:t.chimney.x,y:h+.55,z:t.chimney.z});let g=e.at(0,0,r/2),_=e.at(0,0,-r/2,Math.PI),v=e.at(n/2,0,0,Math.PI/2),y=e.at(-n/2,0,0,-Math.PI/2),b=t.shutters===void 0?null:t.shutters,x=t.glow??sg.none,S=a;if(i.forEach((e,i)=>{let a=t.front?.[i]??(i===0?[`w`,`d`,`w`]:[`w`,`w`,`w`]),c=wg(a.length,n);a.forEach((l,u)=>{let d=c[u];if(l===`d`)Eg(g,d,{color:t.doorColor,trim:o,step:t.doorStep??!0,lamp:t.doorLamp,h:Math.min(1.25,e-.4)}),f.doorX=d;else if(l===`w`||l===`W`){let n=S+e*.56;Tg(g,d,n,{shutter:l===`w`?b:null,leaves:l===`w`?t.leaves:void 0,trim:o,glow:x,glass:t.glass,box:!!t.flowerBoxes&&i>0,curtains:t.curtains}),f.windows.push({floor:i,x:d,y:n,face:`front`,z:r/2,w:.5,h:.62})}else if(l===`s`){let e=Math.min(1.05,n/a.length-.25);Tg(g,d,S+.78,{w:e,h:.72,trim:qm(o,-.1),glow:x,mullions:!0}),g.s.box(e+.22,.3,.1,d,S+.28,.05,qm(s,-.12),{jitter:0}),f.windows.push({floor:i,x:d,y:S+.78,face:`front`,z:r/2,w:e,h:.72})}else if(l===`b`){Tg(g,d,S+e*.5,{w:.5,h:.95,trim:o,glow:x,shutter:b,leaves:t.leaves}),g.s.box(.95,.06,.42,d,S+.02,.2,Z.woodDark,{jitter:0});for(let e=0;e<6;e++)g.s.box(.025,.36,.025,d-.4+e*.16,S+.23,.39,Z.woodDark,{jitter:0});g.s.box(.95,.04,.04,d,S+.42,.39,o,{jitter:0});for(let e=0;e<3;e++)g.s.cyl(.07,.1,d-.28+e*.28,S+.05,.3,Z.brick,{seg:6,rTop:.085,jitter:0}),g.f.octa(.09,d-.28+e*.28,S+.2,.3,e===1?Z.tulip:Z.leafMid,{sway:.5,swayHeight:.3});f.windows.push({floor:i,x:d,y:S+e*.5,face:`front`,z:r/2,w:.5,h:.95})}}),[[v,n,`right`],[y,n,`left`],[_,n,`back`]].forEach(([a,,s])=>{wg(s===`back`?t.back?.[i]??2:t.sides?.[i]??1,s===`back`?n:r,.4).forEach(n=>{let r=S+e*.56;Tg(a,n,r,{shutter:b??(t.leaves?t.leaves.color:null),trim:o,glow:x,glass:t.glass}),f.windows.push({floor:i,x:n,y:r,face:s,z:0,w:.5,h:.62})})}),S+=e}),t.awning){let e=t.front?.[0]??[`w`,`d`,`w`],r=wg(e.length,n),o=t.awning.slot??Math.max(0,e.findIndex(e=>e===`d`||e===`s`)),s=t.awning.slot===void 0?0:r[o],c=t.awning.width??Math.min(n-.2,1.8);Dg(g,s,a+Math.min(1.55,i[0]-.25),c,t.awning.colors)}if(t.sign){let e=t.sign.x??0;t.sign.style===`hang`?Og(g,e+n/2-.35,a+i[0]-.55,t.sign,x):Og(g,e,a+i[0]+(i.length>1?-.2:0)-.08,t.sign,x)}for(let e=0;e<(t.lanterns??0);e++){let n=(e-((t.lanterns??1)-1)/2)*.9;g.s.rod(n,a+1.75,.02,n,a+1.75,.3,.015,Z.iron,{seg:4}),g.s.rod(n,a+1.75,.3,n,a+1.66,.3,.008,Z.iron,{seg:3}),g.d.ball(.11,n,a+1.55,.3,Z.lantern,{glow:sg.oldLanterns,scale:[1,1.25,1],jitter:0,detail:0}),g.s.cyl(.05,.03,n,a+1.69,.3,Z.iron,{seg:6,jitter:0}),fg(g.p(n,a+1.55,.3),.55,sg.oldLanterns)}if(t.collide!==!1){if(e.c.block(-n/2-.04,-.6,-r/2-.04,n/2+.04,d+.05,r/2+.04),l===`gable`){let i=t.ridge===`x`,a=h-d;i?e.c.gable(r+c*2,a,n+c*2,0,d,0,void 0,{rot:[0,Math.PI/2,0]}):e.c.gable(n+c*2,a,r+c*2,0,d,0)}else l===`hip`?e.c.hip(n+c*2,h-d,r+c*2,.2,0,d,0):e.c.block(-n/2-.1,d,-r/2-.1,n/2+.1,h+.1,r/2+.1)}return f}var Ng=(e,t,n)=>t+(n-t)*e();function Pg(e,t,n={}){let r=(n.scale??1)*Ng(t,.85,1.2),i=1.05*r,a=n.leaf??Z.leafMid,o=n.leafAlt??Z.leafLight,s=n.lean??Ng(t,-.06,.06);e.s.cyl(.15*r,i+.1,0,-.05,0,n.trunk??Z.trunk,{seg:6,rTop:.07*r,rot:[s,0,-s*.7],jitter:.03});let c=i+.5*r,l={sway:1,swayHeight:c+.9*r};e.f.ball(.78*r,0,c,0,a,{...l,detail:1,scale:[1,.92,1]});for(let n=0;n<2;n++){let i=n/2*Math.PI*2+t()*2,s=.55*r;e.f.ball(Ng(t,.36,.46)*r,Math.cos(i)*s,c+Ng(t,-.1,.25)*r,Math.sin(i)*s,n%2?o:Jm(a,o,.5),{...l,detail:0})}return e.f.ball(.42*r,Ng(t,-.1,.1)*r,c+.62*r,Ng(t,-.1,.1)*r,o,{...l,detail:0}),n.collide!==!1&&e.c.cyl(.18*r,1.4*r,0,0,0,void 0,{seg:6}),i+1.4*r}function Fg(e,t,n={}){let r=(n.scale??1)*Ng(t,.85,1.25);e.s.cyl(.16*r,.55*r,0,-.05,0,n.trunk??Z.woodDark,{seg:5,rTop:.1*r,jitter:.03});let i=n.leaf??Z.pine,a=n.leafAlt??Z.pineLight;for(let t=0;t<3;t++){let n=t/3,o=(.78-n*.38)*r,s=(.9-n*.14)*r;e.f.cone(o,s,0,(.45+n*.78)*r,0,t%2?a:i,{seg:7,sway:1,swayHeight:3*r})}return e.f.cone(.2*r,.4*r,0,2.55*r,0,a,{seg:5,sway:1,swayHeight:3*r}),n.collide!==!1&&e.c.cyl(.16*r,1.2*r,0,0,0,void 0,{seg:5}),2.9*r}function Ig(e,t,n={}){let r=(n.scale??1)*Ng(t,.9,1.2);e.s.cyl(.12*r,.7*r,0,-.05,0,Z.trunkLight,{seg:6,rTop:.08*r,jitter:.03});let i=n.leaf??Z.leafDark;return e.f.ball(.5*r,0,1.1*r,0,i,{sway:1,swayHeight:3*r,detail:1,scale:[1,1.5,1]}),e.f.ball(.34*r,0,2.05*r,0,n.leafAlt??Z.leafMid,{sway:1,swayHeight:3*r,detail:0,scale:[1,1.5,1]}),n.collide!==!1&&e.c.cyl(.12*r,1*r,0,0,0,void 0,{seg:6}),2.8*r}function Lg(e,t,n=1.4){let r=n;e.s.cyl(.3*r,.35*r,0,-.1,0,Z.trunk,{seg:7,rTop:.2*r,jitter:.03}),e.s.cyl(.19*r,1.1*r,0,.2*r,0,Z.trunk,{seg:7,rTop:.11*r,rot:[.1,0,-.18],jitter:.03}),e.s.rod(.05,1*r,0,.7*r,1.55*r,.1*r,.07*r,Z.trunk,{seg:5}),e.s.rod(-.02,1.1*r,0,-.62*r,1.6*r,-.2*r,.06*r,Z.trunk,{seg:5});let i=1.75*r,a={sway:1,swayHeight:i+1.1*r},o=[Z.blossom,qm(Z.blossom,.12),Jm(Z.blossom,Z.wallPink,.5),qm(Z.blossom,-.08)];e.f.ball(.95*r,0,i,0,o[0],{...a,detail:1,scale:[1.1,.9,1.1]});for(let n=0;n<6;n++){let s=n/6*Math.PI*2+.4;e.f.ball(Ng(t,.42,.55)*r,Math.cos(s)*.82*r,i+Ng(t,-.2,.35)*r,Math.sin(s)*.82*r,o[n%o.length],{...a,detail:1})}e.f.ball(.52*r,.1*r,i+.85*r,0,o[1],{...a,detail:1});for(let n=0;n<26;n++){let i=t()*Math.PI*2,a=Ng(t,.3,1.9)*r;e.s.box(.07,.012,.05,Math.cos(i)*a,.02,Math.sin(i)*a,o[n%3],{rot:[0,t()*3,0],jitter:.03})}e.c.cyl(.26*r,1.5,0,0,0,void 0,{seg:7})}function Rg(e,t,n=1){let r=n*Ng(t,.9,1.15),i=t()*Math.PI*2,a=.09,o=0,s=0,c=0;for(let t=0;t<5;t++){let n=o+Math.cos(i)*a*r,l=c+Math.sin(i)*a*r,u=s+.36*r;e.s.rod(o,s,c,n,u,l,(.085-t*.008)*r,t%2?Z.trunkLight:Z.trunk,{seg:6}),o=n,s=u,c=l}let l=e.at(o,s,c);for(let e=0;e<7;e++){let n=e/7*Math.PI*2+t()*.3,i=Math.sin(n),a=Math.cos(n),o=Ng(t,.85,1.1)*r,s=[i*.45*o,.18*o,a*.45*o],c=[i*.95*o,-.12*o,a*.95*o];l.f.rod(0,.02,0,s[0],s[1],s[2],.025*r,Z.leafDark,{seg:3,sway:1,swayHeight:1}),l.f.rod(s[0],s[1],s[2],c[0],c[1],c[2],.02*r,Z.leafDark,{seg:3,sway:1,swayHeight:1}),l.f.box(.2*r,.015,.52*o,s[0]*1.05,s[1]-.02,s[2]*1.05,Z.leafMid,{rot:[.15,n,0],sway:1,swayHeight:1}),l.f.box(.18*r,.015,.5*o,(s[0]+c[0])*.52,(s[1]+c[1])*.5-.02,(s[2]+c[2])*.52,Z.leafLight,{rot:[.55,n,0],sway:1,swayHeight:1})}l.s.ball(.08*r,.02,0,.02,Z.woodDark,{detail:0}),l.s.ball(.06*r,.08,-.06,0,Z.woodDark,{detail:0}),e.c.cyl(.1*r,1.5*r,0,0,0,void 0,{seg:6})}function zg(e,t,n={}){let r=(n.scale??1)*Ng(t,.8,1.2),i=n.color??Z.leafMid;if(e.f.ball(.3*r,0,.2*r,0,i,{sway:1,swayHeight:.6*r,detail:1,scale:[1.2,.85,1.1]}),e.f.ball(.22*r,.26*r,.14*r,.08*r,Jm(i,Z.leafLight,.5),{sway:1,swayHeight:.6*r,detail:0}),n.berries)for(let i=0;i<3;i++){let i=t()*Math.PI*2;e.f.octa(.035,Math.cos(i)*.3*r,.22*r+t()*.2*r,Math.sin(i)*.3*r,n.berries,{sway:1,swayHeight:.6*r})}}function Bg(e,t,n=Z.leafLight){for(let r=0;r<3;r++){let i=r/3*Math.PI+t()*.5,a=Ng(t,.14,.26);e.g.blade(Ng(t,.05,.08),a,Math.cos(i)*.03,0,Math.sin(i)*.03,r%2?n:Jm(n,Z.leafDark,.3),{rot:[(t()-.5)*.3,i,(t()-.5)*.3],sway:1,swayHeight:a,jitter:.06})}}function Vg(e,t,n,r,i=og){for(let a=0;a<n;a++){let n=t()*Math.PI*2,a=Math.sqrt(t())*r,o=Math.cos(n)*a,s=Math.sin(n)*a,c=Ng(t,.13,.22);e.g.blade(.035,c,o,0,s,Z.leafMid,{rot:[0,t()*6,0],sway:1,swayHeight:c+.05,jitter:.05}),e.g.blade(.07,.07,o,.02,s,Z.leafLight,{rot:[0,t()*6,.6],sway:1,swayHeight:c,jitter:.04}),e.g.octa(Ng(t,.035,.05),o,c+.02,s,i[Math.floor(t()*i.length)%i.length],{sway:1,swayHeight:c+.05,jitter:.04})}}function Hg(e,t,n=6){for(let r=0;r<n;r++){let n=t()*Math.PI*2,i=t()*.25,a=Ng(t,.45,.8),o=Math.cos(n)*i,s=Math.sin(n)*i;e.g.blade(.05,a,o,0,s,Z.moss,{rot:[(t()-.5)*.3,t()*3,(t()-.5)*.3],sway:1,swayHeight:a,jitter:.05}),r%3==0&&e.g.cyl(.022,.13,o,a-.02,s,Z.woodDark,{seg:4,sway:1,swayHeight:a+.1})}}function Ug(e,t,n=.4,r=Z.rock,i=n>.38){let a=Jm(r,qm(r,-.12),t());e.s.ball(n,0,n*.55,0,a,{detail:0,scale:[Ng(t,.9,1.3),Ng(t,.6,.85),Ng(t,.9,1.25)],rot:[t()*3,t()*6,t()*3]}),n>.3&&e.s.ball(n*.55,n*.7,n*.3,n*.4,qm(a,.06),{detail:0,scale:[1,.8,1],rot:[t()*3,t()*6,0]}),n>.45&&e.s.ball(n*.7,0,n*.78,0,Jm(a,Z.moss,.35),{detail:0,scale:[.8,.35,.8]}),i&&e.c.cyl(n*.9,n*1,0,-.05,0,void 0,{seg:7})}function Wg(e,t,n,r,i=.35,a=Z.rock){for(let o=0;o<n;o++){let n=t()*Math.PI*2,o=Math.sqrt(t())*r;Ug(e.at(Math.cos(n)*o,0,Math.sin(n)*o),t,i*Ng(t,.55,1.1),a,!1)}}function Gg(e,t){e.s.cyl(.17,.22,0,0,0,Z.trunk,{seg:7,rTop:.15,jitter:.03}),e.s.cyl(.14,.02,0,.21,0,Z.woodLight,{seg:7,jitter:0}),t()>.4&&e.s.ball(.06,.12,.23,.04,Z.tulip,{detail:0})}function Kg(e,t,n=Z.tulip){let r=Ng(t,.06,.1);e.s.cyl(.015,r,0,0,0,Z.white,{seg:4,jitter:0,caps:`none`}),e.s.cone(.05,.05,0,r,0,n,{seg:5,jitter:.03})}function qg(e,t,n=.7){Vg(e,t,6,n,[Z.white,Z.yellow,Z.tulip,Z.violet]);for(let r=0;r<3;r++){let r=t()*Math.PI*2,i=t()*n;Bg(e.at(Math.cos(r)*i,0,Math.sin(r)*i),t)}}var Jg;function Yg(){return Jg||={body:Rm({vertexColors:!0,name:`CharacterBody`}),ink:Rm({color:Am.ink,alwaysAlive:!0,name:`CharacterInk`}),player:Rm({vertexColors:!0,alwaysAlive:!0,name:`CharacterPlayer`}),thread:Rm({vertexColors:!0,alwaysAlive:!0,name:`CharacterThread`})},Jg}var Xg=new q;function Zg(e,t=14,n=1,r=1,i){let a=e.length,o=!!i&&i[1]<Math.PI*2-1e-6,s=o?t+1:t,c=[],l=[],u=[],d=[],f=(e,t)=>Math.abs(e.r-t.r)<1e-6&&Math.abs(e.y-t.y)<1e-6,p=(e,t)=>{let n=t.r-e.r,r=t.y-e.y,i=Math.hypot(n,r)||1;return[-r/i,n/i]},m=e.some(e=>e.color!==void 0);for(let o=0;o<a;o++){let u=e[o],h=0,g=0,_=o>0?e[o-1]:void 0,v=o<a-1?e[o+1]:void 0;if(u.r<1e-6)g=o===0?1:-1;else if(_&&f(_,u)&&v)[h,g]=p(u,v);else if(v&&f(v,u)&&_)[h,g]=p(_,u);else{let e=_?p(_,u):p(u,v),t=v?p(u,v):e;h=e[0]+t[0],g=e[1]+t[1];let n=Math.hypot(h,g)||1;h/=n,g/=n}m&&Xg.set(u.color??`#ffffff`);for(let e=0;e<s;e++){let a=i?i[0]+e/t*i[1]:e/t*Math.PI*2,o=Math.sin(a),s=Math.cos(a);c.push(u.r*o*n,u.y,u.r*s*r);let f=h*o/n,p=h*s/r,_=Math.hypot(f,g,p)||1;l.push(f/_,g/_,p/_),m&&d.push(Xg.r,Xg.g,Xg.b)}}for(let e=0;e<a-1;e++)for(let n=0;n<t;n++){let r=o?n+1:(n+1)%t,i=e*s+n,a=e*s+r,c=(e+1)*s+n,l=(e+1)*s+r;u.push(i,c,a,a,c,l)}return m?{p:c,n:l,i:u,c:d}:{p:c,n:l,i:u}}function Q(e,t,n,r=14,i=10){let a=[];for(let e=0;e<=i;e++){let n=e/i*Math.PI;a.push({r:Math.sin(n),y:Math.cos(n)*t})}return Zg(a.map(e=>({r:e.r,y:e.y})),r,e,n)}function Qg(e,t,n,r=10,i=2){let a=[];for(let t=0;t<=i;t++){let n=t/i*Math.PI/2;a.push({r:Math.sin(n)*e,y:Math.cos(n)*e})}for(let e=0;e<=i;e++){let r=e/i*Math.PI/2;a.push({r:Math.cos(r)*t,y:-n-Math.sin(r)*t})}return Zg($g(a),r)}function $g(e){let t=[];for(let n of e){let e=t[t.length-1];e&&Math.abs(e.r-n.r)<1e-6&&Math.abs(e.y-n.y)<1e-6||t.push(n)}return t}function e_(e,t,n=10){return Zg([{r:e,y:t/2},{r:e,y:-t/2}],n)}function t_(e,t,n,r=12,i=!0){let a=n/2,o=[];return i?o.push({r:0,y:a},{r:e,y:a},{r:e,y:a}):o.push({r:e,y:a}),i?o.push({r:t,y:-a},{r:t,y:-a},{r:0,y:-a}):o.push({r:t,y:-a}),Zg(o,r)}function n_(e,t,n,r=14,i=6){let a=[];for(let e=0;e<=i;e++){let n=e/i*Math.PI/2;a.push({r:Math.sin(n),y:Math.cos(n)*t})}return a.push({r:1,y:0},{r:0,y:0}),Zg(a,r,e,n)}function r_(e){let t=e.getAttribute(`position`),n=e.getAttribute(`normal`),r=Array.from(t.array),i=Array.from(n.array),a;return a=e.index?Array.from(e.index.array):Array.from({length:t.count},(e,t)=>t),e.dispose(),{p:r,n:i,i:a}}function i_(e,t,n){return r_(new Bi(e,t,n))}function a_(e,t,n=14,r=6,i=Math.PI*2){return r_(new mo(e,t,r,n,i))}function o_(e,t,n=0){let r=new ba;e.forEach(([e,t],n)=>n===0?r.moveTo(e,t):r.lineTo(e,t)),r.closePath();let i=new io(r,{depth:t,bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelSegments:1,steps:1});return i.translate(0,0,-t/2),r_(i)}function s_(e=10){let t=[0,0,0],n=[0,0,1],r=[];for(let r=0;r<=e;r++){let i=Math.PI+r/e*Math.PI;t.push(Math.cos(i),Math.sin(i),0),n.push(0,0,1)}for(let t=0;t<e;t++)r.push(0,t+1,t+2);return{p:t,n,i:r}}function c_(e=1,t=12){let n=[0,0,0],r=[0,0,1],i=[];for(let i=0;i<t;i++){let a=i/t*Math.PI*2;n.push(Math.cos(a)*e,Math.sin(a)*e,0),r.push(0,0,1)}for(let e=0;e<t;e++)i.push(0,1+e,1+(e+1)%t);return{p:n,n:r,i}}var l_=class{name;index;parent;rest;order;children=[];pos=new W;rx=0;ry=0;rz=0;sx=1;sy=1;sz=1;local=new K;world=new K;solve;euler=new Vt;quaternion=new lt;scaleVector=new W;constructor(e,t,n,r,i){this.name=e,this.index=t,this.parent=n,this.rest=r,this.order=i,this.pos.copy(r)}update(){this.euler.set(this.rx,this.ry,this.rz,this.order),this.quaternion.setFromEuler(this.euler),this.scaleVector.set(this.sx,this.sy,this.sz),this.local.compose(this.pos,this.quaternion,this.scaleVector),this.parent?this.world.multiplyMatrices(this.parent.world,this.local):this.world.copy(this.local)}},u_=class{count;d;constructor(e){this.count=e,this.d=new Float32Array(e*9),this.reset()}reset(){this.d.fill(0);for(let e=0;e<this.count;e++){let t=e*9;this.d[t+6]=this.d[t+7]=this.d[t+8]=1}return this}copy(e){return this.d.set(e.d),this}rot(e,t,n,r){let i=e*9;return this.d[i+3]=t,this.d[i+4]=n,this.d[i+5]=r,this}rotX(e,t){return this.d[e*9+3]=t,this}rotY(e,t){return this.d[e*9+4]=t,this}rotZ(e,t){return this.d[e*9+5]=t,this}mixRot(e,t,n,r,i){let a=e*9+3;return this.d[a]+=(t-this.d[a])*i,this.d[a+1]+=(n-this.d[a+1])*i,this.d[a+2]+=(r-this.d[a+2])*i,this}addRot(e,t,n,r){let i=e*9;return this.d[i+3]+=t,this.d[i+4]+=n,this.d[i+5]+=r,this}pos(e,t,n,r){let i=e*9;return this.d[i]=t,this.d[i+1]=n,this.d[i+2]=r,this}addPos(e,t,n,r){let i=e*9;return this.d[i]+=t,this.d[i+1]+=n,this.d[i+2]+=r,this}scale(e,t,n,r){let i=e*9;return this.d[i+6]=t,this.d[i+7]=n,this.d[i+8]=r,this}getRotX(e){return this.d[e*9+3]}getRotZ(e){return this.d[e*9+5]}blendDelta(e,t,n){if(n<=1e-4)return this;let r=this.d,i=e.d,a=t.d;for(let e=0;e<r.length;e++)r[e]+=n*(i[e]-a[e]);return this}},d_=class{bones=[];ix={};add(e,t,n=[0,0,0],r=`XZY`){if(this.ix[e]!==void 0)throw Error(`Duplicate bone ${e}`);let i=new l_(e,this.bones.length,t,new W(...n),r);return this.bones.push(i),this.ix[e]=i.index,t?.children.push(i),i}bone(e){let t=this.ix[e];if(t===void 0)throw Error(`Unknown bone ${e}`);return this.bones[t]}makePose(){return new u_(this.bones.length)}apply(e){let t=e.d;for(let e of this.bones){let n=e.index*9;e.pos.set(e.rest.x+t[n],e.rest.y+t[n+1],e.rest.z+t[n+2]),e.rx=t[n+3],e.ry=t[n+4],e.rz=t[n+5],e.sx=t[n+6],e.sy=t[n+7],e.sz=t[n+8],e.update(),e.solve?.(this)}}},f_=class{p=[];n=[];c=[];b=[];i=[]},p_=new W,m_=new W,h_=new K,g_=new G,__=new q;function v_(e={},t=new K){let n=new Vt(...e.rot??[0,0,0],`YXZ`),r=typeof e.scale==`number`?new W(e.scale,e.scale,e.scale):new W(...e.scale??[1,1,1]);return t.compose(new W(...e.at??[0,0,0]),new lt().setFromEuler(n),r)}var y_=class{rig;channels=new Map;constructor(e){this.rig=e}channel(e){let t=this.channels.get(e);return t||(t=new f_,this.channels.set(e,t)),t}add(e,t,n,r,i){let a=this.channel(e),o=typeof t==`string`?this.rig.ix[t]:t.index;if(o===void 0)throw Error(`Unknown bone ${String(t)}`);let s=v_(i,h_);g_.getNormalMatrix(s);let c=a.p.length/3;__.set(r);for(let e=0;e<n.p.length;e+=3)p_.set(n.p[e],n.p[e+1],n.p[e+2]).applyMatrix4(s),a.p.push(p_.x,p_.y,p_.z),m_.set(n.n[e],n.n[e+1],n.n[e+2]).applyMatrix3(g_).normalize(),a.n.push(m_.x,m_.y,m_.z),n.c?a.c.push(__.r*n.c[e],__.g*n.c[e+1],__.b*n.c[e+2]):a.c.push(__.r,__.g,__.b),a.b.push(o);for(let e of n.i)a.i.push(c+e)}build(e,t){let n=[];for(let[r,i]of this.channels){let a=e[r];a&&i.p.length&&n.push(new b_(r,i,a,this.rig,t))}return n}},b_=class{channel;rig;mesh;rest;restNormal;positions;normals;ranges;previous;first=!0;vertexCount;triangleCount;constructor(e,t,n,r,i){this.channel=e,this.rig=r;let a=t.p.length/3;this.vertexCount=a,this.triangleCount=t.i.length/3;let o=r.bones.length,s=new Int32Array(o);for(let e of t.b)s[e]++;let c=new Int32Array(o),l=0;for(let e=0;e<o;e++)c[e]=l,l+=s[e];this.ranges=new Int32Array(o*2);for(let e=0;e<o;e++)this.ranges[e*2]=c[e],this.ranges[e*2+1]=s[e];let u=c.slice(),d=new Uint32Array(a);this.rest=new Float32Array(a*3),this.restNormal=new Float32Array(a*3);let f=new Float32Array(a*3);for(let e=0;e<a;e++){let n=u[t.b[e]]++;d[e]=n,this.rest.set([t.p[e*3],t.p[e*3+1],t.p[e*3+2]],n*3),this.restNormal.set([t.n[e*3],t.n[e*3+1],t.n[e*3+2]],n*3),f.set([t.c[e*3],t.c[e*3+1],t.c[e*3+2]],n*3)}let p=new(a>65535?Uint32Array:Uint16Array)(t.i.length);for(let e=0;e<t.i.length;e++)p[e]=d[t.i[e]];this.positions=this.rest.slice(),this.normals=this.restNormal.slice(),this.previous=new Float32Array(o*12).fill(NaN);let m=new sr,h=new J(this.positions,3).setUsage(He),g=new J(this.normals,3).setUsage(He);m.setAttribute(`position`,h),m.setAttribute(`normal`,g),m.setAttribute(`color`,new J(f,3)),m.setIndex(new J(p,1)),m.boundingSphere=i.clone(),m.boundingBox=null,this.mesh=new jr(m,n),this.mesh.name=`Skin:${e}`,this.mesh.matrixAutoUpdate=!1}update(){let{rest:e,restNormal:t,positions:n,normals:r,ranges:i,previous:a}=this,o=!1;for(let s=0;s<this.rig.bones.length;s++){let c=i[s*2+1];if(!c)continue;let l=this.rig.bones[s].world.elements,u=s*12;if(!this.first&&a[u]===l[0]&&a[u+1]===l[1]&&a[u+2]===l[2]&&a[u+3]===l[4]&&a[u+4]===l[5]&&a[u+5]===l[6]&&a[u+6]===l[8]&&a[u+7]===l[9]&&a[u+8]===l[10]&&a[u+9]===l[12]&&a[u+10]===l[13]&&a[u+11]===l[14])continue;a[u]=l[0],a[u+1]=l[1],a[u+2]=l[2],a[u+3]=l[4],a[u+4]=l[5],a[u+5]=l[6],a[u+6]=l[8],a[u+7]=l[9],a[u+8]=l[10],a[u+9]=l[12],a[u+10]=l[13],a[u+11]=l[14],o=!0;let d=l[0],f=l[1],p=l[2],m=l[4],h=l[5],g=l[6],_=l[8],v=l[9],y=l[10],b=l[12],x=l[13],S=l[14],C=i[s*2],w=C+c;for(let i=C;i<w;i++){let a=i*3,o=e[a],s=e[a+1],c=e[a+2];n[a]=d*o+m*s+_*c+b,n[a+1]=f*o+h*s+v*c+x,n[a+2]=p*o+g*s+y*c+S;let l=t[a],u=t[a+1],C=t[a+2],w=d*l+m*u+_*C,T=f*l+h*u+v*C,E=p*l+g*u+y*C,D=1/(Math.hypot(w,T,E)||1);r[a]=w*D,r[a+1]=T*D,r[a+2]=E*D}}if(this.first=!1,o){let e=this.mesh.geometry;e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0}}dispose(){this.mesh.geometry.dispose()}},x_={hipY:.3,thigh:.115,shin:.11,hipX:.085,waist:.33,neck:.3,shoulderX:.185,shoulderY:.235,upperArm:.115,foreArm:.1,headY:.19},S_=Am.ink,C_=e=>[[0,.325],[.075,.318],[.12,.295],[.152,.25],[.163,.18],[.166+e*.5,.1],[.166+e,.02],[.158+e*.6,-.04],[.135,-.085],[.06,-.1],[0,-.103]];function w_(e,t){let n=C_(e.torso?.belly??0),r=e.torso?.w??1,i=(e.torso?.d??1)*.82,a=0;for(let e=1;e<n.length;e++){let[r,i]=n[e-1],[o,s]=n[e];if(t<=i&&t>=s){a=r+(o-r)*((i-t)/(i-s||1));break}}return[a*r,a*i]}function T_(e,t,n,r,i=.006,a=`torso`){let[o,s]=w_(e.spec,t),c=n/2;e.part(a,Zg([{r:1,y:c},{r:1,y:-c}],18,o+i,s+i),r,{at:[0,t,0]})}function E_(e,t,n={}){let{head:r}=e,i=n.grow??.02,a=n.rings??7,o=Math.acos(D_((n.cutY??.1)/(r.ry+i))),s=[];for(let e=0;e<=a;e++){let n=e/a*o,c=Math.cos(n)*(r.ry+i);s.push({r:Math.sin(n),y:c,color:t(c,n)})}e.part(n.bone??`head`,Zg(s,n.seg??16,r.rx+i,r.rz+i,n.arc),`#ffffff`,{at:[0,r.cy,0],rot:[n.tilt??0,0,0]})}function D_(e){return Math.min(1,Math.max(0,e))}function O_(e,t){return new q(e).multiplyScalar(t)}function k_(e,t,n){return new q(e).lerp(new q(t),n)}function A_(e,t,n,r){let i=[];for(let a=0;a<e.length;a++){let[o,s]=e[a];if(a>0){let[c,l]=e[a-1];if((l-t)*(s-t)<0){let e=(t-l)/(s-l),a=c+(o-c)*e;i.push({r:a,y:t,color:n},{r:a,y:t,color:r})}}i.push({r:o,y:s,color:s>t?n:r})}return i}function j_(e,t){let n=new d_,r=new y_(n),i=e.headScale??1,a={rx:.245*i,ry:.225*i,rz:.235*i,cy:x_.headY*i},o={},s=e=>typeof e==`string`?n.bone(e):e,c={},l={rig:n,skin:r,spec:e,head:a,attachments:o,state:c,part:(e,t,n,i)=>r.add(`body`,s(e),t,n,i),ink:(e,t,n)=>r.add(`ink`,s(e),t,S_,n),thread:(e,t,n,i)=>r.add(`thread`,s(e),t,n,i),bone:(e,t,r,i=`XZY`)=>n.add(e,s(t),r,i),headPoint(e,t,n=0){let r=t-a.cy,i=1-(e/a.rx)**2-(r/a.ry)**2,o=a.rz*Math.sqrt(Math.max(.02,i)),s=e/a.rx**2,c=r/a.ry**2,l=o/a.rz**2,u=Math.hypot(s,c,l);return{at:[e+s/u*n,t+c/u*n,o+l/u*n],rot:[-Math.asin(c/u),Math.atan2(s,l),0]}},attach(e,t,n){let r=new an;r.name=e;let i=s(t);return o[e]={bone:i,offset:new K().makeTranslation(n[0],n[1],n[2]),object:r},r}},u=n.add(`root`,null,[0,0,0],`YXZ`),d=n.add(`body`,u,[0,0,0],`YXZ`),f=n.add(`hips`,d,[0,x_.hipY,0],`YXZ`),p=n.add(`torso`,d,[0,x_.waist,0],`YXZ`),m=n.add(`head`,p,[0,x_.neck,0],`YXZ`),h=(e,t,r,i)=>({L:n.add(`${e}L`,t,[r,i,0]),R:n.add(`${e}R`,t,[-r,i,0])}),g=e.torso?.w??1,_=x_.hipX*(.6+.4*g),v=.152*g+.033,y=h(`thigh`,f,_,0),b={L:n.add(`shinL`,y.L,[0,-x_.thigh,0]),R:n.add(`shinR`,y.R,[0,-x_.thigh,0])},x={L:n.add(`footL`,b.L,[0,-x_.shin,0]),R:n.add(`footR`,b.R,[0,-x_.shin,0])},S=h(`arm`,p,v,x_.shoulderY),C={L:n.add(`foreL`,S.L,[0,-x_.upperArm,0]),R:n.add(`foreR`,S.R,[0,-x_.upperArm,0])},w={L:n.add(`handL`,C.L,[0,-x_.foreArm,0]),R:n.add(`handR`,C.R,[0,-x_.foreArm,0])},T=(e.eyeGap??.095)*i,E=a.cy+.015*i,D=l.headPoint(T,E,-.012),O=l.headPoint(0,a.cy-.095*i,.002),k=a.cy+.075*i,A=l.headPoint(T,k,0);n.add(`eyeL`,m,D.at,`XZY`),n.add(`eyeR`,m,[-D.at[0],D.at[1],D.at[2]],`XZY`),n.add(`mouth`,m,O.at,`XZY`),n.add(`browL`,m,A.at,`XZY`),n.add(`browR`,m,[-A.at[0],A.at[1],A.at[2]],`XZY`);let j=e.arm??1,M=e.leg??1,ee=e.sleeve??e.shirt,N=e.torso?.w??1,P=e.torso?.d??1,F=e.torso?.belly??0,te=e.hem??-.015,ne=C_(F);l.part(p,Zg(A_(ne,te,new q(e.shirt),new q(e.pants)),16,N,.82*P),`#ffffff`);for(let t of[`L`,`R`])l.part(y[t],Qg(.07*M,.064*M,x_.thigh,10,2),e.pants),l.part(b[t],Qg(.064*M,.056*M,x_.shin,10,2),e.shinColor??e.pants),l.part(x[t],Q(.06,.042,.098,8,5),e.shoes,{at:[0,-.03,.036]}),l.part(S[t],Qg(.056*j,.05*j,x_.upperArm,10,2),ee),l.part(C[t],Qg(.05*j,.044*j,x_.foreArm,10,2),e.forearm===`skin`?e.skin:ee),l.part(w[t],Q(.058,.058,.058,8,5),e.skin,{at:[0,-.032,.005]});let re=e.skinShade??k_(e.skin,`#e07a6a`,.22);l.part(m,Q(a.rx,a.ry,a.rz,16,10),e.skin,{at:[0,a.cy,0]});for(let e of[1,-1])l.part(m,Q(.04*i,.052*i,.026*i,6,4),re,{at:[e*(a.rx-.01*i),a.cy-.005,-.01],rot:[0,e*.15,0]});if(!e.noNose){let t=l.headPoint(0,a.cy-.035*i,.004),n=e.noseScale??1;l.part(m,Q(.03*i*n,.027*i*n,.03*i*n,7,5),re,{at:t.at})}if(e.blush!==null){let t=e.blush??`#f08a8a`;for(let e of[1,-1]){let n=l.headPoint(e*.15*i,a.cy-.06*i,.002);l.part(m,c_(.038*i,10),t,{at:n.at,rot:n.rot,scale:[1,.7,1]})}}let ie=e.eye??1;for(let[e,t]of[[`eyeL`,1],[`eyeR`,-1]])l.ink(e,Q(.026*ie*i,.034*ie*i,.02*i,8,5),{rot:[D.rot[0],t*D.rot[1],0]});l.ink(`mouth`,s_(10),{rot:O.rot,scale:[.036*i,.034*i,1]});for(let[t,n]of[[`browL`,1],[`browR`,-1]]){let r=e.browSize??1;e.browColor?l.part(t,Q(.044*i*r,.02*i*r,.022*i*r,8,5),e.browColor,{rot:[A.rot[0],n*A.rot[1],0]}):l.ink(t,i_(.062*i,.013*i,.012*i),{rot:[A.rot[0],n*A.rot[1],0]})}e.decorate?.(l);let ae=e.reach??0,oe=(e.top*.8+.25)*e.scale+ae,se=new $n(new W(0,e.top*.5*e.scale+ae*.5,0),oe+ae*.5);return{rig:n,meshes:r.build({body:e.alive?t.player:t.body,ink:t.ink,thread:t.thread},se),spec:e,attachments:o,height:e.top*e.scale,head:a,state:c}}var M_=Math.PI*2,$=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),N_=(e,t,n)=>e+(t-e)*n,P_=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),F_=(e,t,n)=>{let r=$((n-e)/(t-e));return r*r*(3-2*r)},I_=[[-.072,.036],[-.0595,.106],[-.0595,-.034]],L_=[`wave`,`cheer`,`talk`,`nod`,`shrug`,`work`,`sit`,`lean`],R_=[`fold`,`hips`,`clasp`,`sill`],z_=[`wave`,`cheer`,`shrug`,`work`,`lean`,`sit`];function B_(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0)/4294967295}var V_=class{state;constructor(e){this.state=Math.floor(e*4294967295)>>>0||1}next(){this.state=this.state+1831565813>>>0;let e=this.state;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}},H_=class{rig;spec;ix;base;final;scratch;ctx;random;seed;springs=new Map;eases=new Map;gestureFns;stanceFns;t=0;phase=0;move=0;air=0;wasAirborne=!1;lastVerticalSpeed=0;airTime=0;mood=.45;lookW=0;lookYaw=0;lookPitch=0;glanceYaw=0;glancePitch=0;glanceAt=0;blinkAt;blinkT=-1;talkEnv=0;mouth=0;prevMove=0;prevBodyY=0;constructor(e){this.rig=e.rig,this.spec=e.spec,this.ix=this.rig.ix,this.base=this.rig.makePose(),this.final=this.rig.makePose(),this.scratch=this.rig.makePose(),this.seed=B_(this.spec.id),this.random=new V_(this.seed),this.blinkAt=1+this.random.range(0,3),this.glanceAt=this.random.range(1,3),this.gestureFns={...W_,...this.spec.gestures??{}},this.stanceFns={...G_,...this.spec.stances??{}};let t={};for(let e of L_)t[e]=0;let n={};for(let e of R_)n[e]=0;let r=this;this.ctx={rig:this.rig,ix:this.ix,spec:this.spec,input:{},t:0,dt:0,phase:0,move:0,walkW:0,runW:0,air:0,mood:.2,w:t,stance:n,state:e.state,accel:0,bobVel:0,has:e=>this.ix[e]!==void 0,arm(e,t,n,i,a,o,s=0,c=0){let l=t===`L`?1:-1;e.rot(r.ix[`arm${t}`],-n,l*a,l*i),e.rot(r.ix[`fore${t}`],-o,l*c,l*s)},leg(e,t,n,i,a=0){e.rot(r.ix[`thigh${t}`],-n,0,0),e.rot(r.ix[`shin${t}`],i,0,0),e.rot(r.ix[`foot${t}`],a,0,0)},spring:(e,t,n=120,i=11)=>r.stepSpring(e,t,n,i),springV:e=>r.springs.get(e)?.[1]??0,ease:(e,t,n=8)=>{let i=P_(r.eases.get(e)??0,t,n,r.ctx.dt);return r.eases.set(e,i),i}}}stepSpring(e,t,n,r){let i=this.springs.get(e);i||(i=[t,0],this.springs.set(e,i));let a=this.ctx.dt,o=Math.max(1,Math.ceil(a/.008)),s=a/o;for(let e=0;e<o;e++)i[1]+=(n*(t-i[0])-r*i[1])*s,i[0]+=i[1]*s;return i[0]}impulse(e,t){let n=this.springs.get(e);n||(n=[0,0],this.springs.set(e,n)),n[1]+=t}update(e){let t=e.input,n=$(e.dt,0,.1);this.t+=n;let r=this.ctx;r.input=t,r.dt=n,r.t=this.t;let i=this.spec,a=this.ix,o=i.scale,s=this.t,c=this.seed*17;this.move=P_(this.move,$(t.moving,0,1.5),12,n);let l=this.move,u=F_(.04,.32,l),d=F_(.95,1.3,l),f=!!t.airborne;this.air=P_(this.air,+!!f,f?22:16,n),f&&!this.wasAirborne&&(this.airTime=0,this.impulse(`squash`,-3.2)),!f&&this.wasAirborne&&this.impulse(`squash`,$(-this.lastVerticalSpeed*.9,1.2,6.5)),f&&(this.airTime+=n),this.wasAirborne=f,this.lastVerticalSpeed=t.verticalSpeed;let p={freq:1,swing:1,bob:1,...i.gait},m=(.95+1.35*$(l,0,1.4))*p.freq;this.phase+=n*M_*m;let h=this.phase;r.phase=h,r.move=l,r.walkW=u,r.runW=d,r.air=this.air;let g=$(t.mood??.45,-1,1);this.mood=P_(this.mood,g,3.2,n),r.mood=this.mood;let _=this.mood,v=t.gesture??`none`,y=0;for(let e of L_){let i=e===v||e===`talk`&&t.talking&&v===`none`?1:0,a=i?7:5;r.w[e]=P_(r.w[e],i,a,n),y+=r.w[e]}let b=y>1?1/y:1,x=t.stance??`default`;for(let e of R_)r.stance[e]=P_(r.stance[e],+(x===e),4,n);let S=!!t.talking||v===`talk`;this.talkEnv=P_(this.talkEnv,+!!S,S?10:6,n);let C=this.base.reset();C.scale(a.root,o,o,o);let w=1-u,T=Math.sin(s*1.95+c),E=1+.5*_;C.scale(a.torso,1-.006*T,1+.014*T*E,1-.006*T),C.addPos(a.torso,0,.003*T,0),C.addRot(a.armL,0,0,.018*T*w),C.addRot(a.armR,0,0,-.018*T*w);let D=Math.sin(s*.43+c*2.1)*(.6+.4*Math.sin(s*.17+c));C.addPos(a.hips,.011*D*w,0,0),C.addRot(a.hips,0,0,.028*D*w),C.addRot(a.torso,0,0,-.04*D*w),C.addRot(a.head,0,0,.02*D*w),C.addRot(a.thighL,-.05*Math.max(0,D)*w,0,0),C.addRot(a.shinL,.09*Math.max(0,D)*w,0,0),C.addRot(a.thighR,-.05*Math.max(0,-D)*w,0,0),C.addRot(a.shinR,.09*Math.max(0,-D)*w,0,0);let O=$(-_,0,1);if(C.addRot(a.torso,.16*O*w,0,0),C.addRot(a.head,(.2*O-.03*$(_,0,1))*w,0,0),C.addRot(a.armL,0,0,.03*O),C.addRot(a.armR,0,0,-.03*O),C.addPos(a.armL,0,-.012*O,0),C.addPos(a.armR,0,-.012*O,0),u>.002){let e=p.swing*N_(.72,1,d)*(.35+.65*Math.min(1,l))*u,t=N_(.95,1.5,d)*(.6+.4*Math.min(1,l))*u,n=e*N_(.8,1,d),r=N_(.3,1.15,d),i=p.bob*N_(.034,.07,d)*u,o=(.05+.2*d)*u;for(let[i,o]of[[`L`,0],[`R`,Math.PI]]){let s=h+o,c=e*Math.sin(s),l=Math.max(0,Math.cos(s)),f=.14*u+(t-.14*u)*l**1.3,p=(c-f)*.8,m=i===`L`?1:-1;C.addRot(a[`thigh${i}`],-c,0,0),C.addRot(a[`shin${i}`],f,0,0),C.addRot(a[`foot${i}`],p,0,0);let g=-n*Math.sin(s),_=r*u+.35*Math.max(0,g)*(1+d);C.addRot(a[`arm${i}`],-g,0,m*(.1+.04*d)*u),C.addRot(a[`fore${i}`],-_,0,0)}let s=h;C.addPos(a.body,0,i*(.5*Math.cos(2*h)+.5)-i*.35+d*.025*u*Math.abs(Math.sin(h)),0),C.addRot(a.hips,0,-(.1+.07*d)*u*Math.sin(s),.045*u*Math.sin(s)),C.addRot(a.torso,o,(.12+.08*d)*u*Math.sin(s),-.04*u*Math.sin(s)),C.addRot(a.head,-o*.7+.03*u*Math.cos(2*h),-.04*u*Math.sin(s),.03*u*Math.sin(s)),C.addPos(a.hips,.01*u*Math.sin(s),0,0)}let k=this.stepSpring(`squash`,0,240,17);if(this.air>.003){let e=t.verticalSpeed,n=$(e/6.3,-1.2,1),r=Math.max(0,n),i=Math.max(0,-n),o=1-$(Math.abs(n)/.6),s=this.air,c=u,l=o*(.7+.3*(1-c)),d=N_(.2+l*.7-r*.35+i*.1,.75+l*.2-r*.1,c),f=N_(.2+l*.7-r*.35+i*.1,-.35+l*.2,c),p=N_(.3+l*1+r*.35,.35+l*.6,c),m=N_(.3+l*1+r*.35,1+l*.5,c),h=.35+r*.5-i*.2;C.mixRot(a.thighL,-d,0,0,s),C.mixRot(a.thighR,-f,0,0,s),C.mixRot(a.shinL,p,0,0,s),C.mixRot(a.shinR,m,0,0,s),C.mixRot(a.footL,h,0,0,s),C.mixRot(a.footR,h,0,0,s);let g=.9+r*.7+o*.1+i*.9,_=N_(.25-r*.15,-.25,c);for(let e of[`L`,`R`]){let t=e===`L`?1:-1,n=e===`L`?c*.5:-c*.5;C.mixRot(a[`arm${e}`],-(_+n),0,t*g,s),C.mixRot(a[`fore${e}`],-.35,0,0,s)}C.addRot(a.torso,s*(.1*r-.06*i),0,0),C.addRot(a.head,s*(-.12*r+.04*i),0,0)}let A=this.air*($(t.verticalSpeed/6.3,0,1)*.1-$(-t.verticalSpeed/6.3,0,1)*.02),j=k,M=$(1-j+A,.62,1.2),ee=1/Math.sqrt(M);if(C.scale(a.body,ee,M,ee),j>0){let e=$(j*2.2,0,.6)*(1-this.air);C.addRot(a.thighL,-e*.9,0,0),C.addRot(a.thighR,-e*.9,0,0),C.addRot(a.shinL,e*1.5,0,0),C.addRot(a.shinR,e*1.5,0,0),C.addRot(a.footL,-e*.6,0,0),C.addRot(a.footR,-e*.6,0,0),C.addRot(a.torso,e*.25,0,0),C.addPos(a.body,0,-e*.1,0)}let N=this.final.copy(C),P=0;for(let e of L_){let t=r.w[e]*b;z_.includes(e)&&(P=Math.max(P,t)),e!==`talk`&&this.layer(this.gestureFns[e],t)}this.layer(this.gestureFns.talk,r.w.talk*b*(1-P*.85));let F=(1-u)*(1-P)*(1-this.air);for(let e of R_)this.layer(this.stanceFns[e],r.stance[e]*F);this.updateLook(e,n);let te=this.lookYaw,ne=this.lookPitch,re=$(te,-1.2,1.2);N.addRot(a.head,ne*.8,re*.72,0),N.addRot(a.torso,ne*.1,re*.22,0);let ie=$(re*.012,-.012,.012),ae=$(-ne*.01,-.01,.01);N.addPos(a.eyeL,ie,ae,0),N.addPos(a.eyeR,ie,ae,0),this.updateFace(n,_);let oe=N.d[a.body*9+1];r.accel=n>0?$((l-this.prevMove)/n,-9,9):0,r.bobVel=n>0?$((oe-this.prevBodyY)/n,-3,3):0,this.prevMove=l,this.prevBodyY=oe,i.animate?.(N,r,this),this.rig.apply(N);let se=(1-this.air)*(1-$(r.w.sit*b*1.5));if(se>.01){let e=$(-this.lowestSole(),-.16*o,.16*o)/o*se;Math.abs(e)>1e-5&&(N.addPos(a.body,0,e,0),this.rig.apply(N))}}lowestSole(){let e=1/0;for(let t of[`footL`,`footR`]){let n=this.rig.bones[this.ix[t]].world;for(let[t,r]of I_){let i=n.elements[1]*0+n.elements[5]*t+n.elements[9]*r+n.elements[13];i<e&&(e=i)}}return e}layer(e,t){t<.002||(this.scratch.copy(this.base),e(this.scratch,this.ctx),this.final.blendDelta(this.scratch,this.base,t))}updateLook(e,t){let n=this.ctx,r=0,i=0,a=0;if(e.look){let t=this.spec.scale*.82,n=e.look.x,o=e.look.y-t,s=e.look.z,c=Math.hypot(n,s);if(c>.05){let e=Math.atan2(n,s);r=$(e,-1.5,1.5),i=$(-Math.atan2(o,c),-.45,.5),a=1-F_(1.7,2.4,Math.abs(e))}}if(this.lookW=P_(this.lookW,a,5,t),this.t>=this.glanceAt){let e=this.random,t=e.next()<.35;this.glanceYaw=t?0:e.range(-.55,.55),this.glancePitch=t?0:e.range(-.12,.14),this.glanceAt=this.t+e.range(1.6,5.5)}let o=(1-this.lookW)*(1-n.walkW*.8)*(1-this.talkEnv*.5),s=this.lookW*r+o*this.glanceYaw,c=this.lookW*i+o*this.glancePitch;this.lookYaw=P_(this.lookYaw,s,7,t),this.lookPitch=P_(this.lookPitch,c,7,t)}updateFace(e,t){let n=this.final,r=this.ix,i=this.ctx;this.blinkT<0&&this.t>=this.blinkAt&&(this.blinkT=0);let a=0;if(this.blinkT>=0){this.blinkT+=e;let t=.15;a=Math.sin($(this.blinkT/t)*Math.PI),this.blinkT>=t&&(this.blinkT=-1,this.blinkAt=this.t+(this.random.next()<.22?.12:this.random.range(1.8,5)))}let o=$(1-$(-t,0,1)*.28-.92*a,.06,1);n.scale(r.eyeL,1,o,1),n.scale(r.eyeR,1,o,1);let s=$(-t,0,1),c=$(t,0,1),l=this.talkEnv*.5*(.5+.5*Math.sin(this.t*3.1));n.rot(r.browL,0,0,-.32*s),n.rot(r.browR,0,0,.32*s);let u=.012*c+.012*l+i.w.cheer*.016-.006*s;n.addPos(r.browL,0,u,0),n.addPos(r.browR,0,u,0);let d=0;if(this.talkEnv>.01){let e=.5+.5*Math.sin(this.t*12.5+1.8*Math.sin(this.t*4.3)),t=F_(-.2,.35,Math.sin(this.t*2.7+this.seed*9)+.25*Math.sin(this.t*6.1));d=this.talkEnv*(.25+.75*e**1.4)*t}let f=i.w.cheer*.9+i.air*.35*c;this.mouth=P_(this.mouth,Math.max(d,f),28,e);let p=$(t,-1,1),m=N_(.2,.95,$(p,0,1))*(p<-.05?N_(.2,.7,-p):1),h=N_(.75,1.25,$(p*.5+.5,0,1)),g=Math.max(m,.25+this.mouth*1.35*(p<0?.7:1)),_=p<-.12&&this.mouth<.25;n.scale(r.mouth,h*(1-this.mouth*.2),g,1),n.rot(r.mouth,0,0,_?Math.PI:0),n.addPos(r.mouth,0,_?-.003:this.mouth*-.006,0)}};function U_(e,t,n,r,i){e.addRot(t.ix.head,n,r,i)}var W_={wave(e,t){let n=t.t;t.arm(e,`R`,.2,2.45,.1,.25,.42*Math.sin(n*10.5),0),e.addRot(t.ix.torso,0,-.06,.04),U_(e,t,-.02,.1,-.1)},cheer(e,t){let n=t.t,r=Math.abs(Math.sin(n*7.2)),i=Math.sin(n*14.4);t.arm(e,`L`,.15,2.6+.22*i,0,.3),t.arm(e,`R`,.15,2.6-.22*i,0,.3),e.addPos(t.ix.body,0,.1*r,0);let a=r;for(let n of[`L`,`R`])t.leg(e,n,.25*a,.65*a+.05,.3*a);let o=1+.07*(r-.5);e.scale(t.ix.body,1/Math.sqrt(o),o,1/Math.sqrt(o)),e.addRot(t.ix.torso,-.08*r,0,.05*Math.sin(n*7.2)),U_(e,t,-.15*r,0,.1*Math.sin(n*7.2))},talk(e,t){let n=t.t,r=F_(-.1,.5,Math.sin(n*1.3+1)),i=F_(.2,.7,Math.sin(n*.9+3.7));t.arm(e,`R`,.75+.3*Math.sin(n*3.1),.35,0,1+.35*Math.sin(n*4.3+1),0,0),e.addRot(t.ix.armR,.55*(1-r),0,0),e.addRot(t.ix.foreR,.65*(1-r),0,0),t.arm(e,`L`,.55+.25*Math.sin(n*2.3+2),.3,0,.9+.3*Math.sin(n*3.7),0,0),e.addRot(t.ix.armL,.45*(1-i),0,0),e.addRot(t.ix.foreL,.55*(1-i),0,0),U_(e,t,.05*Math.sin(n*5.1),.05*Math.sin(n*2.2),.05*Math.sin(n*1.7)),e.addRot(t.ix.torso,.02*Math.sin(n*3.3),.05*Math.sin(n*1.9),0)},nod(e,t){let n=Math.max(0,Math.sin(t.t*10.5));U_(e,t,.3*n,0,0),e.addRot(t.ix.torso,.05*n,0,0)},shrug(e,t){let n=.9+.1*Math.sin(t.t*5);t.arm(e,`L`,.25,.55,.2,1.15*n,.1,.2),t.arm(e,`R`,.25,.55,.2,1.15*n,.1,.2),e.addPos(t.ix.armL,0,.028*n,0),e.addPos(t.ix.armR,0,.028*n,0),U_(e,t,.04,0,.14),e.addRot(t.ix.torso,0,0,-.03)},work(e,t){let n=t.t;t.arm(e,`R`,.8+.25*Math.sin(n*5),.25,0,.9),t.arm(e,`L`,.5,.3,0,.7),e.addRot(t.ix.torso,.1+.04*Math.sin(n*5),0,0),U_(e,t,.18,0,0)},sit(e,t){let n=t.t,r=t.spec.seat??.14;e.addPos(t.ix.body,0,r-.21,0);let i=$(t.mood,-1,1),a=$(i+.2,0,1);for(let[r,i]of[[`L`,0],[`R`,1.7]])t.leg(e,r,1.5,1.5+a*.2*Math.sin(n*2.4+i),.15),e.rot(t.ix[`thigh${r}`],-1.5,0,r===`L`?.1:-.1);t.arm(e,`L`,.65,.12,0,1),t.arm(e,`R`,.65,.12,0,1),e.addRot(t.ix.torso,.08+.2*$(-i,0,1),0,0),U_(e,t,.04+.12*$(-i,0,1),0,0)},lean(e,t){e.addRot(t.ix.torso,.42,0,0),t.arm(e,`L`,1.3,.2,0,1),t.arm(e,`R`,1.3,.2,0,1),U_(e,t,-.25,0,.1)}},G_={fold(e,t){t.arm(e,`L`,1.3,0,-1.05,1.65),t.arm(e,`R`,1.18,0,-1.15,1.7),e.addRot(t.ix.torso,.03,0,0)},hips(e,t){t.arm(e,`L`,.05,.6,0,.3,-1.15,0),t.arm(e,`R`,.05,.6,0,.3,-1.15,0),e.addRot(t.ix.torso,-.03,0,0)},clasp(e,t){t.arm(e,`L`,-.75,.2,0,.5,-.8,0),t.arm(e,`R`,-.75,.2,0,.5,-.8,0),e.addRot(t.ix.torso,.05,0,0),e.addRot(t.ix.head,-.03,0,0)},sill(e,t){e.addRot(t.ix.torso,.3,0,0),t.arm(e,`L`,1.15,.2,0,.7),t.arm(e,`R`,1.15,.2,0,.7),e.addRot(t.ix.head,-.18,0,0)}},K_=`#f29440`,q_=`#d4691f`,J_=`#fff2dc`,Y_=`#f4a0a4`,X_=`#f8c98f`,Z_={chest:.19,pelvis:.17};function Q_(e){let t=new d_,n=new y_(t),r=(e,r,i,a)=>n.add(`body`,typeof e==`string`?t.bone(e):e,r,i,a),i=(e,r,i)=>n.add(`ink`,typeof e==`string`?t.bone(e):e,r,S_,i),a=t.add(`root`,null,[0,0,0],`YXZ`),o=t.add(`body`,a,[0,0,0],`YXZ`),s=t.add(`pelvis`,o,[0,Z_.pelvis,-.1],`YXZ`),c=t.add(`chest`,o,[0,Z_.chest,.09],`YXZ`),l=t.add(`head`,c,[0,.075,.1],`YXZ`);t.add(`earL`,l,[.058,.07,-.005],`XZY`),t.add(`earR`,l,[-.058,.07,-.005],`XZY`),t.add(`eyeL`,l,[.05,.052,.108],`XZY`),t.add(`eyeR`,l,[-.05,.052,.108],`XZY`),t.add(`mouth`,l,[0,-.012,.115],`XZY`);let u=[t.add(`tail1`,s,[0,.03,-.09],`XZY`)];for(let e=2;e<=4;e++)u.push(t.add(`tail${e}`,u[u.length-1],[0,.085,0],`XZY`));for(let[e,n,r]of[[`FL`,c,.055],[`FR`,c,-.055],[`BL`,s,.06],[`BR`,s,-.06]]){let i=t.add(`leg${e}`,n,[r,-.02,e[0]===`F`?.015:0],`XZY`),a=t.add(`shin${e}`,i,[0,-.07,0],`XZY`);t.add(`paw${e}`,a,[0,-.062,0],`XZY`)}r(o,Q(.085,.082,.2,12,8),K_,{at:[0,.18,0]}),r(o,Q(.06,.04,.14,10,7),X_,{at:[0,.14,0]}),r(c,Q(.09,.085,.085,10,7),K_,{at:[0,0,0]}),r(c,Q(.05,.06,.04,9,7),J_,{at:[0,-.012,.062]}),r(s,Q(.09,.088,.09,10,7),K_,{at:[0,0,0]});for(let e of[-.12,-.04,.04,.12]){let t=Math.sqrt(Math.max(.01,1-(e/.2)**2));r(o,Zg([{r:.86,y:.011},{r:1,y:.011},{r:1,y:-.011},{r:.86,y:-.011}],12,.085*t+.004,.082*t+.004,[Math.PI-1,2]),q_,{at:[0,.18,e],rot:[Math.PI/2,0,0]})}r(l,Q(.105,.088,.092,14,9),K_,{at:[0,.04,.03]}),r(l,Q(.05,.036,.042,10,7),J_,{at:[0,0,.103]}),r(l,Q(.07,.04,.05,10,7),J_,{at:[0,-.02,.09]}),r(l,Q(.017,.012,.012,7,5),Y_,{at:[0,.022,.137]});for(let e of[1,-1]){let t=e>0?`earL`:`earR`;r(t,Zg([{r:0,y:.098},{r:.052,y:0},{r:.058,y:-.025},{r:0,y:-.025}],6),K_,{rot:[0,0,0],scale:[1,1,.55]}),r(t,Zg([{r:0,y:.075},{r:.034,y:0},{r:.034,y:-.012},{r:0,y:-.012}],6),Y_,{at:[0,0,.014],scale:[1,1,.4]}),i(e>0?`eyeL`:`eyeR`,Q(.018,.028,.012,8,5),{rot:[0,e*.5,0]}),r(l,Q(.03,.02,.03,7,5),K_,{at:[e*.085,-.015,.06]});for(let t=0;t<3;t++)i(l,i_(.06,.003,.003),{at:[e*.1,0-t*.008+.004,.09],rot:[0,e*(.9+t*.1),e*(.08-t*.1)]});r(l,i_(.012,.03,.008),q_,{at:[e*.03,.1,.09],rot:[-.5,0,e*.2]})}r(l,i_(.012,.035,.008),q_,{at:[0,.108,.082],rot:[-.55,0,0]}),i(`mouth`,s_(8),{scale:[.016,.012,1]}),u.forEach((e,t)=>{let n=t===u.length-1?J_:t%2?q_:K_;r(e,Qg(.026-t*.002,.024-t*.002,.085,8,2),n,{rot:[Math.PI,0,0]}),t===u.length-1&&r(e,Q(.021,.02,.021,7,5),J_,{at:[0,.088,0]})});for(let e of[`FL`,`FR`,`BL`,`BR`])r(`leg${e}`,Qg(.036,.029,.07,8,2),K_),r(`shin${e}`,Qg(.029,.024,.062,8,2),K_),r(`paw${e}`,Q(.03,.02,.04,9,6),J_,{at:[0,-.002,.012]});let d=new $n(new W(0,.22,0),.5);return{rig:t,meshes:n.build({body:e.body,ink:e.ink},d),height:.44,attachments:{head:{bone:l,at:[0,.05,.03]},hand:{bone:t.bone(`pawFR`),at:[0,0,.02]}}}}var $_=[`wave`,`cheer`,`talk`,`nod`,`shrug`,`work`,`sit`,`lean`],ev=class{build;ix;base;final;scratch;random=new V_(.37);t=0;phase=0;move=0;mood=.3;w={};sitW=0;blinkAt=2;blinkT=-1;twitchAt=3;twitchT=-1;twitchSide=0;lookYaw=0;lookPitch=0;lookW=0;glanceAt=2;glanceYaw=0;mouth=0;tailSway=0;lickAt=8;constructor(e){this.build=e,this.ix=e.rig.ix,this.base=e.rig.makePose(),this.final=e.rig.makePose(),this.scratch=e.rig.makePose();for(let e of $_)this.w[e]=0}update(e,t){let n=$(e.dt,0,.1);this.t+=n;let r=this.t,i=this.ix,a=this.base.reset();this.move=P_(this.move,$(e.moving,0,1.4),9,n);let o=this.move,s=F_(.04,.3,o);this.phase+=n*M_*(1+2.2*$(o,0,1.4)),this.mood=P_(this.mood,$(e.mood??.3,-1,1),3,n);let c=this.mood,l=e.gesture??`none`,u=0;for(let t of $_){let r=t===l||t===`talk`&&e.talking&&l===`none`?1:0;this.w[t]=P_(this.w[t],r,r?7:5,n),u+=this.w[t]}let d=u>1?1/u:1;this.sitW=this.w.sit*d;let f=Math.sin(r*2.4);a.scale(i.body,1+.01*f,1+.018*f,1);let p=1-s;this.tailSway=P_(this.tailSway,.25+.2*c,3,n);let m=Math.sin(r*(1.6+.8*$(c,0,1))),h=.9+.55*$(c+.3,0,1.2)-.5*s;if(a.rot(i.tail1,-(.35+h*.3),0,m*.2*this.tailSway*2),a.rot(i.tail2,-.1+.1*m,0,m*.25),a.rot(i.tail3,.18+.1*Math.sin(r*1.6-.7),0,m*.3),a.rot(i.tail4,.34+.12*Math.sin(r*1.6-1.4),0,m*.35),a.addRot(i.chest,.03*f*p,0,0),s>.002){let e=.55*(.4+.6*Math.min(1,o))*s;for(let[t,n]of[[`FL`,0],[`BR`,0],[`FR`,Math.PI],[`BL`,Math.PI]]){let r=this.phase+n+(t[0]===`B`?.35:0),o=e*Math.sin(r),c=(.35+.7*Math.max(0,Math.cos(r)))*s;a.addRot(i[`leg${t}`],-o,0,0),a.addRot(i[`shin${t}`],c*(t[0]===`B`?.8:.6),0,0),a.addRot(i[`paw${t}`],(o-c*.5)*.5,0,0)}a.addRot(i.chest,0,.1*s*Math.sin(this.phase),.04*s*Math.sin(this.phase)),a.addRot(i.pelvis,0,-.1*s*Math.sin(this.phase),-.04*s*Math.sin(this.phase)),a.addPos(i.body,0,.008*s*Math.cos(this.phase*2),0),a.addRot(i.head,.02*s*Math.cos(this.phase*2),-.1*s*Math.sin(this.phase),0),a.addRot(i.tail1,.2*s,0,.3*s*Math.sin(this.phase-1))}let g=this.final.copy(a);for(let e of $_){let t=this.w[e]*d;t<.002||(this.scratch.copy(a),this.layer(this.scratch,e,r),g.blendDelta(this.scratch,a,t))}this.updateLook(t,n),g.addRot(i.head,this.lookPitch*.8,this.lookYaw*.8,0),g.addRot(i.chest,0,this.lookYaw*.15,0),this.twitchT<0&&r>this.twitchAt&&(this.twitchT=0,this.twitchSide=this.random.next()<.5?1:-1);let _=0;this.twitchT>=0&&(this.twitchT+=n,_=Math.sin($(this.twitchT/.28)*Math.PI*3)*(1-$(this.twitchT/.28))*.5,this.twitchT>.28&&(this.twitchT=-1,this.twitchAt=r+this.random.range(2.5,7)));let v=$(-c,0,1)*.5+this.w.shrug*.4;g.rot(i.earL,.1*c,0,.2+v+(this.twitchSide>0?_:0)),g.rot(i.earR,.1*c,0,-.2-v+(this.twitchSide<0?_:0)),this.blinkT<0&&r>this.blinkAt&&(this.blinkT=0);let y=0;this.blinkT>=0&&(this.blinkT+=n,y=Math.sin($(this.blinkT/.16)*Math.PI),this.blinkT>.16&&(this.blinkT=-1,this.blinkAt=r+this.random.range(1.8,5.5)));let b=.35*this.sitW*(.5+.5*Math.sin(r*.3)),x=$(1-.92*y-b,.06,1);g.scale(i.eyeL,1,x,1),g.scale(i.eyeR,1,x,1);let S=e.talking||l===`talk`?.5+.5*Math.sin(r*9+Math.sin(r*3)):0;this.mouth=P_(this.mouth,S,18,n),g.scale(i.mouth,1+this.mouth*.4,.5+this.mouth*2.6,1),this.build.rig.apply(g);let C=1/0;for(let e of[`pawFL`,`pawFR`,`pawBL`,`pawBR`]){let t=this.build.rig.bones[i[e]].world.elements;C=Math.min(C,t[13]-.02*t[5])}let w=this.build.rig.bones[i.pelvis].world.elements;C=Math.min(C,w[13]-.085*w[5]-.005);let T=$(-C,-.1,.1);Math.abs(T)>1e-5&&(g.addPos(i.body,0,T,0),this.build.rig.apply(g))}layer(e,t,n){let r=this.ix;switch(t){case`sit`:e.rot(r.body,-.85,0,0),e.rot(r.chest,.05,0,0),e.rot(r.head,.78,0,0),e.rot(r.pelvis,.75,0,0);for(let t of[`FL`,`FR`])e.rot(r[`leg${t}`],.8,0,t===`FL`?.04:-.04),e.rot(r[`shin${t}`],0,0,0),e.rot(r[`paw${t}`],.05,0,0);for(let t of[`BL`,`BR`]){let n=t===`BL`?1:-1;e.rot(r[`leg${t}`],-1.45,0,n*.3),e.rot(r[`shin${t}`],2.35,0,0),e.rot(r[`paw${t}`],-.9,0,0)}e.rot(r.tail1,-1.55,0,.35),e.rot(r.tail2,-.1,0,.7+.05*Math.sin(n*1.4)),e.rot(r.tail3,0,0,.7),e.rot(r.tail4,0,0,.6+.15*Math.sin(n*2.2));break;case`wave`:e.rot(r.legFR,-1.6,0,-.35),e.rot(r.shinFR,.9+.5*Math.sin(n*11),0,0),e.addRot(r.head,0,.08,-.1),e.addRot(r.chest,-.12,0,0),e.addPos(r.chest,0,.02,0);break;case`cheer`:{let t=Math.abs(Math.sin(n*7.5));e.addPos(r.body,0,.09*t,0),e.rot(r.legFL,-1.8,0,.5),e.rot(r.legFR,-1.8,0,-.5),e.rot(r.shinFL,.5,0,0),e.rot(r.shinFR,.5,0,0),e.rot(r.tail1,-.2,0,0),e.rot(r.tail2,-.1,0,0),e.rot(r.tail3,-.05,0,0),e.rot(r.tail4,0,0,0),e.addRot(r.chest,-.35+.1*t,0,0);for(let n of[`BL`,`BR`])e.addRot(r[`leg${n}`],.3*t,0,0),e.addRot(r[`shin${n}`],.5*t,0,0);break}case`talk`:e.addRot(r.head,.06*Math.sin(n*7),.06*Math.sin(n*2),.06*Math.sin(n*3));break;case`nod`:e.addRot(r.head,.35*Math.max(0,Math.sin(n*10)),0,0);break;case`shrug`:e.addRot(r.head,.1,0,.35),e.addRot(r.chest,.08,0,0);break;case`work`:e.rot(r.legFR,-1.5,0,-.1),e.rot(r.shinFR,1.8+.12*Math.sin(n*9),0,0),e.addRot(r.head,.4+.05*Math.sin(n*9),-.35,0),e.addRot(r.chest,-.1,0,0);break;case`lean`:{let t=.5+.5*Math.sin(n*.8);e.rot(r.chest,.45+.05*t,0,0),e.addPos(r.chest,0,-.07,.04),e.rot(r.legFL,-.9,0,0),e.rot(r.legFR,-.9,0,0),e.rot(r.head,-.3,0,0),e.addRot(r.pelvis,-.1,0,0),e.addPos(r.pelvis,0,.01,0);break}}}updateLook(e,t){let n=0,r=0,i=0;if(e){let t=e.x,a=e.y-.28,o=e.z,s=Math.hypot(t,o);if(s>.05){let e=Math.atan2(t,o);r=$(e,-1.1,1.1),i=$(-Math.atan2(a,s),-.6,.5),n=1-F_(1.5,2.2,Math.abs(e))}}this.lookW=P_(this.lookW,n,6,t),this.t>this.glanceAt&&(this.glanceYaw=this.random.next()<.3?0:this.random.range(-.6,.6),this.glanceAt=this.t+this.random.range(1.5,4.5));let a=(1-this.lookW)*(1-this.move);this.lookYaw=P_(this.lookYaw,this.lookW*r+a*this.glanceYaw,8,t),this.lookPitch=P_(this.lookPitch,this.lookW*i,8,t)}},tv=`#f0705c`,nv=`#fde8c6`,rv=`#fff3df`,iv=`#4d62cb`,av=`#3b4aa3`,ov=`#363b6e`,sv=`#c98d4f`,cv=`#f9e9cc`,lv=`#a8743f`,uv=`#f0cd86`,dv=`#a8703f`,fv=.265,pv=.235,mv=.18,hv=.09;function gv(){let e=.0175,t=`#e9b97a`,n=`#d29a58`;return Zg([{r:0,y:e,color:t},{r:.185,y:e,color:t},{r:.185,y:e,color:n},{r:.253,y:e,color:n},{r:fv,y:0,color:`#a56f3d`},{r:.253,y:-.0175,color:n},{r:.185,y:-.0175,color:n},{r:.185,y:-.0175,color:t},{r:0,y:-.0175,color:t}],20)}function _v(){let e=.15,t=Zg([{r:0,y:e},{r:pv*.9,y:e},{r:pv*.9,y:e},{r:pv*.985,y:e*.55},{r:pv,y:0},{r:pv*.985,y:-.0825},{r:pv*.9,y:-.15},{r:pv*.9,y:-.15},{r:0,y:-.15}],16),n=[],r=t.p.length/3,i=Object.values(dm).map(e=>new q(e));for(let e=0;e<r;e++){let t=Math.floor(e/16),r=e%16,a=(r+t*2)%4<2?1:.78,o=i[Math.floor(r*i.length/16)%i.length];n.push(o.r*a,o.g*a,o.b*a)}return t.c=n,t}function vv(e){let{head:t}=e,n=e.bone(`hat`,`head`,[0,t.cy,0],`YXZ`),r=e.bone(`hatTip`,n,[0,.215,-.012],`XZY`);e.bone(`pom`,r,[0,.1,0],`XZY`);let i=.24,a=1.15,o=[],s=.135;for(let e=0;e<=9;e++){let t=e/9*a,n=Math.cos(t)*i;o.push({r:Math.sin(t),y:n,color:n<s?nv:tv}),e<9&&Math.cos((e+1)/9*a)*i<s&&n>=s&&(o.push({r:Math.sin(t)+(Math.sin((e+1)/9*a)-Math.sin(t))*.5,y:s,color:tv}),o.push({r:Math.sin(t)+(Math.sin((e+1)/9*a)-Math.sin(t))*.5,y:s,color:nv}))}let c=o[o.length-1];o.push({r:c.r*1.01,y:c.y-.01,color:nv},{r:c.r*.95,y:c.y-.03,color:O_(nv,.85)}),e.part(n,Zg(o,20,.255,.248),`#ffffff`),e.part(n,a_(.226,.016,20,6),O_(nv,.95),{at:[0,.105,0],rot:[Math.PI/2,0,0],scale:[1,.97,1]}),e.part(r,Zg([{r:0,y:.15},{r:.05,y:.098},{r:.095,y:.035},{r:.12,y:-.03},{r:.13,y:-.07}],14),tv),e.part(`pom`,Q(.07,.065,.07,9,7),rv,{at:[0,.02,0]}),e.part(`torso`,a_(.128,.046,16,7),cv,{at:[0,.285,.005],rot:[Math.PI/2,0,0],scale:[1.02,.9,1]}),e.part(`torso`,Q(.04,.065,.03,8,6),cv,{at:[.05,.19,.115],rot:[.1,0,.15]}),e.part(`torso`,i_(.2,.014,.02),av,{at:[0,0,.134],rot:[0,0,0]});for(let t of[1,-1])e.part(`torso`,i_(.045,.3,.014),dv,{at:[t*.1,.14,.133],rot:[0,t*.1,t*.04]}),e.part(`torso`,i_(.045,.014,.25),dv,{at:[t*.105,.292,-.01],rot:[0,0,t*-.2]}),e.part(`torso`,i_(.012,.012,.012),uv,{at:[t*.1,0,.14]});for(let t of[`L`,`R`])e.part(`fore${t}`,e_(.057,.042,10),O_(cv,.98),{at:[0,-.085,0]});let l=e.bone(`pack`,`torso`,[0,.145,-.275],`XZY`),u=e.bone(`spool`,l,[0,0,0],`XZY`),d=e.bone(`wind`,u,[0,0,0],`XZY`),f=e.bone(`tip`,l,[0,-.02,-.235],`XZY`);e.thread(d,_v(),`#ffffff`,{rot:[0,0,Math.PI/2]}),e.part(u,t_(hv,hv,mv*2,12),lv,{rot:[0,0,Math.PI/2]});for(let t of[1,-1]){e.part(u,gv(),`#ffffff`,{at:[t*mv,0,0],rot:[0,0,Math.PI/2]}),e.part(u,t_(.07,.07,.03,10),uv,{at:[t*.21,0,0],rot:[0,0,Math.PI/2]});for(let n=0;n<3;n++){let r=n*Math.PI*2/3+.5;e.part(u,c_(.042,8),`#7a4b27`,{at:[t*.19849999999999998,Math.sin(r)*.135,Math.cos(r)*.135],rot:[0,t*Math.PI/2,0]})}e.part(u,c_(.02,6),`#7a4b27`,{at:[t*.22449999999999998,0,0],rot:[0,t*Math.PI/2,0]})}e.part(l,i_(.42,.05,.05),dv,{at:[0,.2,.2]});let p=e.bone(`strand1`,f,[0,0,0],`XZY`),m=e.bone(`strand2`,p,[0,-.055,0],`XZY`),h=e.bone(`strand3`,m,[0,-.055,0],`XZY`);for(let t of[p,m,h])e.thread(t,Qg(.011,.009,.055,6,2),`#ffffff`);e.thread(h,Q(.02,.026,.02,7,5),`#ffffff`,{at:[0,-.08,0]}),e.attach(`spoolTip`,f,[0,0,0]),e.attach(`head`,`head`,[0,t.cy,0]),e.attach(`hand`,`handR`,[0,-.05,0])}var yv={id:`player`,scale:.93,top:1.24,alive:!0,skin:`#f8d5b4`,shirt:iv,pants:ov,shoes:sv,sleeve:iv,blush:`#f59a8c`,hem:0,torso:{belly:.005},reach:.15,decorate:vv,animate(e,t,n){let{ix:r,state:i,dt:a}=t,o=t.input,s=$(o.spoolFill??1,0,1);i.fill=P_(i.fill??s,s,6,a);let c=N_(.42,1,i.fill),l=pv*c,u=o.spoolTurns??0;i.prevTurns===void 0&&(i.prevTurns=u);let d=$(u-i.prevTurns,-3,3);i.prevTurns=u,i.angle=(i.angle??0)+d/Math.max(.12,l),e.rot(r.spool,-i.angle,0,0),e.scale(r.wind,1,c,c),e.addPos(r.tip,0,0,pv-l);let f=new q(o.heldThread??`#ffffff`);i.r=P_(i.r??f.r,f.r,9,a),i.g=P_(i.g??f.g,f.g,9,a),i.b=P_(i.b??f.b,f.b,9,a),i.flatten=P_(i.flatten??0,+!!o.heldThread,9,a);let p=Yg().thread;p.uniforms.uColor.value.setRGB(i.r,i.g,i.b),p.uniforms.uFlatten.value=i.flatten;let m=t.move,h=i.prevMove===void 0?0:$((m-i.prevMove)/Math.max(a,.001),-9,9);i.prevMove=m;let g=e.d[r.body*9+1],_=i.prevBodyY===void 0?0:$((g-i.prevBodyY)/Math.max(a,.001),-3,3);i.prevBodyY=g;let v=t.input.verticalSpeed*t.air,y=Math.sin(t.phase*2)*t.walkW,b=-.022*h+.045*y-.012*v,x=t.spring(`pack`,b,70,6.5);e.addRot(r.pack,x,0,.02*Math.sin(t.phase)*t.walkW);let S=t.spring(`tip`,-.12*h*.2-.9*_*.12+.18*y,60,4.5);e.rot(r.hatTip,-.55+S,0,.1*Math.sin(t.phase)*t.walkW),e.rot(r.pom,S*.6,0,0);let C=-.05*h-.45*_*.2+.1*t.walkW*Math.sin(t.phase*2+.6)-.022*v,w=t.spring(`s1`,C,45,3.5),T=t.spring(`s2`,w*.9,55,3.2),E=t.spring(`s3`,T*.9,65,3),D=.05*Math.sin(t.t*1.7);e.rot(r.strand1,w+.04+D,0,D*.5),e.rot(r.strand2,T*.8+.04,0,D*.4),e.rot(r.strand3,E*.8+.04,0,D*.3)}};function bv(e,t){let n=t.prefix??``,{head:r}=e,i=t.grow??.024,a=t.rimY??.1,o=a+(t.brim??.035),s=e.bone(`${n}hat`,`head`,[0,0,0],`YXZ`),c=Math.acos(Math.min(1,a/(r.ry+i))),l=[];for(let e=0;e<=8;e++){let n=e/8*c,a=Math.cos(n)*(r.ry+i);if(l.push({r:Math.sin(n),y:a,color:a<o?t.band:t.crown}),e<8){let s=Math.cos((e+1)/8*c)*(r.ry+i);if(a>=o&&s<o){let r=(a-o)/(a-s),i=Math.sin(n)+(Math.sin((e+1)/8*c)-Math.sin(n))*r;l.push({r:i,y:o,color:t.crown},{r:i,y:o,color:t.band})}}}let u=l[l.length-1];l.push({r:u.r*1.015,y:u.y-.012,color:t.band},{r:u.r*.96,y:u.y-.03,color:O_(t.band,.8)}),e.part(s,Zg(l,18,r.rx+i,r.rz+i),`#ffffff`,{at:[0,r.cy,0]});let d=Math.sin(c)*(r.rx+i);if(e.part(s,a_(d*.985,.017,20,6),O_(t.band,.96),{at:[0,r.cy+a,0],rot:[Math.PI/2,0,0],scale:[1,(r.rz+i)/(r.rx+i),1]}),!t.tip)return{hat:s};let f=r.cy+r.ry+i,p=e.bone(`${n}tip`,s,[0,f-.03,-.012],`XZY`),m=t.tip;if(e.part(p,Zg([{r:0,y:m},{r:.045,y:m*.66},{r:.09,y:m*.25},{r:.115,y:-.02},{r:.125,y:-.07}],14),t.crown),!t.pom)return{hat:s,tip:p};let h=e.bone(`${n}pom`,p,[0,m*.95,0],`XZY`);return e.part(h,Q(.07,.065,.07,9,7),t.pom,{at:[0,.02,0]}),{hat:s,tip:p,pom:h}}function xv(e,t,n=``,r=-.5,i=1){if(!t.has(`${n}tip`))return;let a=Math.sin(t.phase*2)*t.walkW,o=(-.024*t.accel-.11*t.bobVel+.18*a-.012*t.input.verticalSpeed*t.air)*i,s=t.spring(`${n}tipSpring`,o,60,4.5);e.rot(t.ix[`${n}tip`],r+s,0,.1*Math.sin(t.phase)*t.walkW*i),t.has(`${n}pom`)&&e.rot(t.ix[`${n}pom`],s*.6,0,0)}var Sv=new W(0,1,0),Cv=new lt,wv=new W;function Tv(e,t){let n=Array.from({length:t.segments+1},()=>new W),r=new W,i=new W,a={frame:-1};for(let o=0;o<t.segments;o++){let s=e.bone(`${t.prefix}${o}`,`root`,[0,0,0],`XYZ`);t.channel===`body`?e.part(s,i_(t.radius*2,1,t.radius*2),t.color??`#ffffff`,{at:[0,.5,0]}):e.ink(s,i_(t.radius*2,1,t.radius*2),{at:[0,.5,0]}),s.solve=e=>{if(o===0){t.from(r),t.to(i);let e=r.distanceTo(i),o=t.sag?t.sag(e):e*.05;for(let e=0;e<=t.segments;e++){let a=e/t.segments;n[e].lerpVectors(r,i,a),n[e].y-=o*4*a*(1-a)}a.frame++}wv.subVectors(n[o+1],n[o]);let c=wv.length(),l=Math.max(1e-4,t.visible?t.visible():1);c<1e-5?s.world.compose(n[o],Cv.identity(),wv.set(1e-4,1e-4,1e-4)):(wv.multiplyScalar(1/c),Cv.setFromUnitVectors(Sv,wv),s.world.compose(n[o],Cv,wv.set(l,c,l)))}}}function Ev(e){e(1,`L`),e(-1,`R`)}var Dv=new W,Ov=new lt,kv=new Vt,Av=new W;function jv(e,t,n,r,i,a=()=>1){let o=e.bone(t,`root`,[0,0,0],`XYZ`),s=e.spec.scale;return o.solve=e=>{Dv.set(r[0],r[1],r[2]).applyMatrix4(e.bone(n).world);let[t,c]=i();kv.set(t,0,c,`XYZ`),Ov.setFromEuler(kv);let l=Math.max(1e-4,a())*s;o.world.compose(Dv,Ov,Av.set(l,l,l))},o}var Mv=`#f3c53a`,Nv=`#c9981f`,Pv=`#f7f3ea`,Fv=`#3d4a66`,Iv=`#2e3140`;function Lv(e){let{head:t,spec:n}=e,[r,i]=w_(n,-.04);e.part(`torso`,Zg([{r:.97,y:-.03},{r:1.12,y:-.11},{r:1.24,y:-.185},{r:1.24,y:-.19},{r:1,y:-.19},{r:.8,y:-.1}],20,r,i),Mv),e.part(`torso`,a_(r*.82,.014,20,5),Nv,{at:[0,-.18,0],rot:[Math.PI/2,0,0],scale:[1.5,1.2,1]}),e.part(`torso`,Q(.14,.075,.1,10,7),O_(Mv,.95),{at:[0,.29,-.105]}),e.part(`torso`,a_(.13,.04,16,6),Mv,{at:[0,.3,0],rot:[Math.PI/2,0,0],scale:[1.06,.88,1]});for(let t of[.2,.1,0]){let[,r]=w_(n,t);e.part(`torso`,Q(.017,.017,.012,6,4),`#6a4a22`,{at:[0,t,r+.004]})}e.part(`torso`,i_(.012,.3,.01),Nv,{at:[0,.1,w_(n,.1)[1]+.001]}),Ev(t=>{let[,r]=w_(n,-.05);e.part(`torso`,i_(.07,.05,.012),Nv,{at:[t*.095,-.06,r+.065],rot:[0,t*.3,0]})}),Ev(n=>{e.part(`head`,Q(.055,.075,.075,8,6),Pv,{at:[n*(t.rx-.012),t.cy+.02,-.04]})}),e.part(`head`,Q(.2,.14,.12,12,8),Pv,{at:[0,t.cy-.015,-t.rz+.07]}),e.part(`head`,Q(.22,.05,.1,12,6),Pv,{at:[0,t.cy+.07,-t.rz+.1],rot:[.3,0,0]});for(let n of[1,-1]){let r=e.headPoint(n*.095,t.cy+.015,.016);e.ink(`head`,a_(.064,.0085,16,4),{at:r.at,rot:r.rot}),e.ink(`head`,i_(.012,.012,.14),{at:[n*(t.rx-.006),t.cy+.02,.045],rot:[0,0,0]})}let a=e.headPoint(0,t.cy+.02,.018);e.ink(`head`,i_(.05,.01,.01),{at:a.at,rot:a.rot}),Ev(n=>{let r=e.headPoint(n*.048,t.cy-.062,.016);e.part(`head`,Q(.058,.03,.036,9,6),Pv,{at:r.at,rot:[r.rot[0],r.rot[1],n*-.3]})});let o=e.bone(`beard`,`head`,[0,t.cy-.125,.085],`XZY`);e.part(o,Zg([{r:0,y:.055},{r:.12,y:.05},{r:.185,y:0},{r:.175,y:-.07},{r:.12,y:-.15},{r:.05,y:-.215},{r:0,y:-.24}],16,1,.66),Pv,{at:[0,0,.02]}),Ev(n=>e.part(`head`,Q(.05,.09,.07,8,6),Pv,{at:[n*.195,t.cy-.07,.03]})),e.attach(`head`,`head`,[0,t.cy,0]),e.attach(`hand`,`handR`,[0,-.05,0])}var Rv={id:`wick`,scale:1.1,top:1.06,skin:`#f2c5a2`,shirt:Mv,pants:Fv,shoes:Iv,sleeve:Mv,hem:-.5,torso:{w:1.1,d:1.08,belly:.014},noseScale:1.5,browColor:Pv,browSize:1.5,blush:`#f09a92`,gait:{freq:.82,swing:.8,bob:.8},decorate:Lv,animate(e,t){let n=t.w.talk,r=t.input.talking?.07*Math.sin(t.t*12.5):0,i=t.spring(`beard`,-.04*t.accel-.1*t.bobVel+r*.5,55,6);e.rot(t.ix.beard,i+.05*Math.sin(t.t*1.3)*(1-n*.5),0,0)}},zv=`#f4efe2`,Bv=`#2f4a7c`,Vv=`#2fa39d`,Hv=`#86d3cc`,Uv=`#9a8f62`,Wv=`#3f6e55`,Gv=`#2c5440`,Kv=`#6b4630`,qv=`#d6b27a`;function Jv(e){let{head:t}=e;for(let t of[.2,.145,.09,.035,-.02])T_(e,t,.026,Bv,.005);T_(e,.295,.03,Bv,.012),Ev((n,r)=>{e.part(`arm${r}`,e_(.06,.042,10),Bv,{at:[0,-.065,0]}),e.part(`shin${r}`,e_(.072,.037,10),Gv,{at:[0,-.0245,0]}),e.part(`fore${r}`,e_(.057,.042,10),zv,{at:[0,-.02,0]}),e.part(`head`,Q(.04,.08,.06,8,6),Kv,{at:[n*(t.rx-.02),t.cy-.035,-.03]})}),e.part(`head`,Q(.2,.12,.1,10,7),Kv,{at:[0,t.cy-.02,-t.rz+.06]}),bv(e,{crown:Vv,band:Hv,rimY:.1,brim:.04,tip:.09}),e.part(`torso`,a_(.128,.032,16,6),`#e0594a`,{at:[0,.285,0],rot:[Math.PI/2,0,0],scale:[1,.9,1]}),e.part(`torso`,Q(.045,.05,.015,6,5),`#e0594a`,{at:[0,.23,.13],rot:[.2,0,0]});let n=e.bone(`net`,`body`,[0,.02,.55],`XZY`);e.part(n,Q(.09,.05,.09,8,5),`#c9a26a`,{at:[0,.04,0]}),e.part(n,a_(.07,.008,12,4),`#8c6a3a`,{at:[0,.07,0],rot:[Math.PI/2,0,0]});let r=(t,n,r)=>r.set(...n).applyMatrix4(e.rig.bone(t).world);Tv(e,{prefix:`rope`,segments:4,radius:.011,channel:`body`,color:qv,from:e=>r(`handL`,[0,-.03,0],e),to:e=>r(`handR`,[0,-.03,0],e),sag:e=>e*.06,visible:()=>e.state.ropeVis??0}),Tv(e,{prefix:`tail`,segments:4,radius:.011,channel:`body`,color:qv,from:e=>r(`handR`,[0,-.03,0],e),to:e=>r(`net`,[0,.05,0],e),sag:e=>e*.12,visible:()=>e.state.ropeVis??0}),e.attach(`head`,`head`,[0,t.cy,0]),e.attach(`hand`,`handR`,[0,-.05,0])}var Yv={id:`marlo`,scale:1.05,top:1.19,skin:`#e6b287`,shirt:zv,pants:Uv,shoes:Wv,shinColor:Wv,sleeve:zv,forearm:`skin`,hem:-.05,torso:{w:1.04,d:1},blush:`#e98a78`,gait:{freq:.95,swing:1,bob:1},decorate:Jv,gestures:{work:(e,t)=>{let n=t.t,r=4.2,i=.5+.5*Math.sin(n*r),a=1-i;t.arm(e,`L`,N_(.4,1.25,i),.16,.12,N_(1.6,.45,i)),t.arm(e,`R`,N_(.4,1.25,a),.16,.12,N_(1.6,.45,a)),e.addRot(t.ix.torso,-.1+.05*Math.sin(n*r*2+1),.12*Math.sin(n*r),0),e.addRot(t.ix.head,.1,-.08*Math.sin(n*r),0),t.leg(e,`L`,.35,.6,.1),t.leg(e,`R`,-.15,.45,.1),e.addPos(t.ix.body,0,-.03+.012*Math.sin(n*r*2),0),e.rot(t.ix.hips,0,-.1*Math.sin(n*r),0)}},animate(e,t){xv(e,t,``,-.65,.8);let n=t.ease(`rope`,+(t.w.work>.05),6);t.state.ropeVis=n;let r=t.t*4.2/(Math.PI*2)%1;e.pos(t.ix.net,0,0,-.1-.12*r);let i=Math.max(n,1e-4);e.scale(t.ix.net,i,i,i)}},Xv=`#e04a3e`,Zv=`#b3342c`,Qv=`#f6efe0`,$v=`#38407d`,ey=`#f2ede0`,ty=`#f6f1e6`,ny=`#7a4a2a`,ry=`#b96f48`,iy=[-.42,3.05,.3];function ay(e){let{head:t,spec:n}=e;E_(e,()=>ny,{grow:.022,cutY:.07,seg:18}),e.part(`head`,Zg([{r:0,y:.1},{r:.035,y:.03},{r:.05,y:-.02},{r:0,y:-.03}],8),ny,{at:[.02,t.cy+t.ry+.015,.05],rot:[.5,0,-.5]}),Ev(n=>{e.part(`head`,Q(.05,.06,.06,8,6),ny,{at:[n*(t.rx-.02),t.cy+.05,-.03]});for(let[r,i]of[[.13,-.045],[.165,-.065],[.11,-.075]]){let a=e.headPoint(n*r*t.rx/.245,t.cy+i,.002);e.part(`head`,c_(.009,6),ry,{at:a.at,rot:a.rot})}e.part(`fore${n>0?`L`:`R`}`,e_(.0545,.04,10),Zv,{at:[0,-.068,0]})}),T_(e,.295,.035,Qv,.014),T_(e,.045,.032,Zv,.007),e.part(`torso`,i_(.014,.28,.01),Qv,{at:[0,.17,w_(n,.17)[1]+.002]}),Ev(t=>e.part(`torso`,i_(.07,.05,.01),Zv,{at:[t*.085,.08,w_(n,.08)[1]+.002],rot:[0,t*.5,0]})),Ev((t,n)=>e.part(`foot${n}`,Q(.056,.036,.04,8,5),Xv,{at:[0,-.04,.095]}));let r=e.bone(`kite`,`body`,[...iy],`XZY`);e.part(r,o_([[0,.34],[.22,.08],[0,-.3]],.012),`#ef5a4c`),e.part(r,o_([[0,.34],[0,-.3],[-.22,.08]],.012),`#ffd24a`),e.ink(r,i_(.012,.64,.012),{at:[0,.02,.01]}),e.ink(r,i_(.44,.012,.012),{at:[0,.08,.01]});let i=r,a=-.3;for(let t=1;t<=3;t++){let n=e.bone(`kt${t}`,i,[0,a,0],`XZY`);e.ink(n,i_(.006,.15,.006),{at:[0,-.075,0]}),e.part(n,i_(.07,.034,.01),t%2?`#3fb0a8`:`#ffd24a`,{at:[0,-.15,0],rot:[0,0,.6]}),i=n,a=-.15}Tv(e,{prefix:`string`,segments:8,radius:.004,channel:`ink`,from:t=>t.set(0,-.045,0).applyMatrix4(e.rig.bone(`handR`).world),to:t=>t.set(0,-.02,0).applyMatrix4(e.rig.bone(`kite`).world),sag:e=>e*.035}),e.attach(`head`,`head`,[0,t.cy,0]),e.attach(`hand`,`handR`,[0,-.05,0])}var oy={id:`pim`,scale:.72,headScale:1.1,top:1.15,skin:`#f7cfb2`,shirt:Xv,pants:$v,shoes:ty,shinColor:ey,sleeve:Xv,hem:.04,torso:{w:.96,d:.95},arm:.92,leg:.95,blush:`#f4908a`,eye:1.1,noNose:!1,gait:{freq:1.25,swing:1,bob:1.2},reach:2.4,decorate:ay,animate(e,t){let n=t.t,r=t.ix,i=1-Math.max(t.w.wave,t.w.cheer,t.w.work,t.w.shrug,t.w.sit),a=i*(1-.35*t.walkW)*(1-t.air);e.mixRot(r.armR,-.5,0,-1.4,a),e.mixRot(r.foreR,-.85,0,-.55,a),e.addRot(r.torso,-.04*a,0,0);let o=Math.sin(n*.9),s=Math.sin(n*.37+1.3);e.addPos(r.kite,.1*o+.05*s,.06*Math.sin(n*1.1),.06*s),e.rot(r.kite,-.62+.09*Math.sin(n*1.3),.25*s,.2*o);for(let t=1;t<=3;t++)e.rot(r[`kt${t}`],.25*Math.sin(n*2.4-t*.9),0,.35*Math.sin(n*1.9-t*.8));let c=F_(.55,.95,Math.sin(n*.43+1.2))*(1-t.w.talk)*(1-t.air);e.addRot(r.head,-.5*c,.18*c,0),e.addPos(r.eyeL,0,.008*c,0),e.addPos(r.eyeR,0,.008*c,0);let l=1-t.walkW,u=Math.max(0,Math.sin(n*2.6))**6*.025*l*i;e.addPos(r.body,0,u,0)}},sy=`#efe2c8`,cy=`#8d5a33`,ly=`#6a4025`,uy=`#4b4e5d`,dy=`#4f3623`,fy=`#3c261a`,py=`#8e95a3`,my=`#b98350`;function hy(e){let{head:t,spec:n}=e;E_(e,()=>fy,{grow:.02,cutY:.085,seg:18}),Ev(n=>e.part(`head`,Q(.04,.075,.06,8,6),fy,{at:[n*(t.rx-.012),t.cy+.01,-.02]}));let r=e.headPoint(0,t.cy-.055,.02);e.part(`head`,Q(.07,.03,.035,9,6),fy,{at:r.at,rot:r.rot}),Ev(n=>{let r=e.headPoint(n*.085,t.cy-.058,.022);e.part(`head`,Q(.065,.026,.03,9,6),fy,{at:[r.at[0],r.at[1]+.006,r.at[2]],rot:[r.rot[0],r.rot[1],n*.4]});let i=e.headPoint(n*.14,t.cy-.032,.022);e.part(`head`,Q(.03,.022,.026,7,5),fy,{at:[i.at[0],i.at[1]+.012,i.at[2]],rot:[i.rot[0],i.rot[1],n*.9]}),e.part(`fore${n>0?`L`:`R`}`,e_(.0745,.042,10),O_(sy,.9),{at:[0,-.027,0]}),e.part(`shin${n>0?`L`:`R`}`,e_(.0815,.042,10),O_(dy,1.15),{at:[0,-.035,0]})});let i=[],a=[.235,.2,.15,.1,.05,0,-.05,-.12,-.16],[o,s]=w_(n,.05);for(let e of a){let[t]=w_(n,Math.min(e,.2)),r=e<-.05?(-.05-e)*.25:0;i.push({r:(t+r+.022)/o,y:e,color:e>.18?ly:cy})}e.part(`torso`,Zg(i,12,o,s,[-1.05,2.1]),`#ffffff`),e.part(`torso`,i_(.2,.09,.016),ly,{at:[0,.03,w_(n,.03)[1]+.046]}),T_(e,.2,.03,ly,.034),T_(e,-.015,.032,`#3a2616`,.04),e.part(`torso`,i_(.03,.035,.014),`#e6c36a`,{at:[0,-.015,w_(n,-.015)[1]+.052]}),Ev(t=>e.part(`torso`,i_(.04,.02,.28),ly,{at:[t*.08,.305,-.005],rot:[0,0,t*.15]}));for(let[t,n,r]of[[`hammerBelt`,`torso`,[-.225,0,.03]],[`hammer`,`handR`,[0,-.03,0]]]){let i=e.bone(t,n,r,`XZY`);e.part(i,t_(.014,.014,t===`hammer`?.3:.19,8),my,{at:[0,t===`hammer`?0:-.05,t===`hammer`?.1:0],rot:t===`hammer`?[Math.PI/2,0,0]:[0,0,0]}),e.part(i,i_(.13,.05,.05),py,t===`hammer`?{at:[0,0,.255]}:{at:[0,.075,0],rot:[0,Math.PI/2,0]}),e.part(i,i_(.04,.052,.052),O_(py,.8),t===`hammer`?{at:[.07,0,.255]}:{at:[0,.075,.07],rot:[0,Math.PI/2,0]})}e.attach(`head`,`head`,[0,t.cy,0]),e.attach(`hand`,`handR`,[0,-.05,0])}var gy=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};function _y(e){let t=e/1.15%1,n;n=t<.55?.18+.82*gy(t/.55):t<.68?1-gy((t-.55)/.13)**1.6:.1*Math.sin(Math.PI*Math.min(1,(t-.68)/.2))+.18*gy((t-.7)/.3);let r=t>=.66&&t<.78?Math.sin(Math.PI*(t-.66)/.12):0;return{f:n,hit:r}}var vy={id:`bram`,scale:1.17,headScale:.96,top:1.08,skin:`#e7b189`,shirt:sy,pants:uy,shoes:dy,sleeve:sy,forearm:`skin`,hem:-.03,torso:{w:1.42,d:1.22,belly:.012},arm:1.35,leg:1.2,browColor:fy,browSize:1.45,blush:`#e48a78`,noseScale:1.25,gait:{freq:.8,swing:.85,bob:.9},decorate:hy,gestures:{work:(e,t)=>{let{f:n,hit:r}=_y(t.t);t.arm(e,`R`,N_(.85,2.45,n),.1,.05,N_(.35,1.7,n)),t.arm(e,`L`,1.05+.05*r,.12,.05,.45),e.addRot(t.ix.torso,N_(.3,-.04,n),.04*(1-n),0),e.addRot(t.ix.head,.1+.06*(1-n)-.02*r,0,0);for(let n of[`L`,`R`])t.leg(e,n,.14,.28,.08);e.addPos(t.ix.body,0,-.03*(1-n)-.01*r,0),e.rot(t.ix.handR,-.2,0,0)}},animate(e,t){let n=t.ease(`hammer`,+(t.w.work>.1),7),r=Math.max(1e-4,1-n),i=Math.max(1e-4,n);e.scale(t.ix.hammer,i,i,i),e.scale(t.ix.hammerBelt,r,r,r),e.rot(t.ix.hammerBelt,0,0,.1*Math.sin(t.phase)*t.walkW)}},yy=`#f5d86a`,by=`#4aa25c`,xy=`#357a46`,Sy=`#e8c56d`,Cy=`#d6ae52`,wy=`#d9514c`,Ty=`#6a4026`,Ey=`#a4553b`,Dy=`#6fb6d8`,Oy=`#4b93b8`,ky=`#9ad8f5`;function Ay(e){let{head:t,spec:n}=e;E_(e,()=>Ty,{grow:.018,cutY:.045,seg:18}),Ev((n,r)=>{let i=e.bone(`pig${r}`,`head`,[n*(t.rx+.015),t.cy-.01,-.04],`XZY`);e.part(i,Q(.05,.055,.055,8,6),Ty,{at:[0,0,0]}),e.part(i,Zg([{r:0,y:-.02},{r:.05,y:-.06},{r:.045,y:-.13},{r:.02,y:-.2},{r:0,y:-.215}],8),Ty),e.part(i,Q(.035,.022,.035,8,5),wy,{at:[0,-.045,0]})});let r=e.bone(`hat`,`head`,[0,t.cy,0],`YXZ`),i=[],a=.075,o=t.ry+.04,s=Math.acos(Math.min(1,a/o));for(let e=0;e<=6;e++){let t=e/6*s;i.push({r:Math.sin(t),y:Math.cos(t)*o,color:e%3==0?Cy:Sy})}e.part(r,Zg(i,16,t.rx+.04,t.rz+.04),`#ffffff`,{at:[0,0,0]});let c=.37,l=e=>e%2?Cy:Sy,u=[];for(let e=0;e<=4;e++){let t=N_(.25,c,e/4);u.push({r:t,y:N_(.012,-.03,(e/4)**2),color:l(e)}),e<4&&u.push({r:N_(.25,c,(e+1)/4),y:N_(.012,-.03,((e+1)/4)**2),color:l(e)})}let d=u[u.length-1];u.push({r:d.r,y:d.y-.012,color:Cy},{r:.25,y:-.006,color:Cy}),e.part(r,Zg(u,20,1,.97),`#ffffff`,{at:[0,a,0],rot:[-.06,0,0]}),e.part(r,a_(.255,.024,16,5),wy,{at:[0,.11,0],rot:[Math.PI/2,0,0],scale:[1.02,1,1]}),e.part(r,Q(.032,.032,.012,7,5),`#fff3c8`,{at:[.1,.125,.245],rot:[0,.4,0]}),e.part(r,Q(.014,.014,.014,6,4),`#f2a640`,{at:[.1,.125,.254]}),T_(e,.17,.02,xy,.007),Ev(t=>{let[,r]=w_(n,.22);e.part(`torso`,i_(.04,.2,.012),by,{at:[t*.095,.245,r+.002],rot:[0,t*.15,0]}),e.part(`torso`,i_(.04,.012,.26),by,{at:[t*.1,.298,-.005],rot:[0,0,t*.2]}),e.part(`torso`,Q(.017,.017,.01,6,4),yy,{at:[t*.095,.17,w_(n,.17)[1]+.008]});let i=t>0?`L`:`R`;e.part(`shin${i}`,e_(.0675,.042,10),xy,{at:[0,-.085,0]}),e.part(`fore${i}`,e_(.0545,.04,10),`#f0c94a`,{at:[0,-.068,0]})}),e.part(`torso`,i_(.1,.07,.012),xy,{at:[0,.08,w_(n,.08)[1]+.003]});let f=jv(e,`can`,`handR`,[0,-.045,0],()=>[e.state.tilt??0,e.state.sway??0]);e.part(f,t_(.062,.07,.1,12),Dy,{at:[0,-.115,0]}),e.part(f,a_(.062,.008,12,4),Oy,{at:[0,-.065,0],rot:[Math.PI/2,0,0]}),e.part(f,a_(.05,.009,10,4,Math.PI),Oy,{at:[0,-.07,0],rot:[0,Math.PI/2,0]}),e.part(f,t_(.013,.021,.19,7),Oy,{at:[0,-.085,.13],rot:[.95,0,0]}),e.part(f,t_(.038,.03,.02,9),Oy,{at:[0,-0,.205],rot:[.95,0,0]});let p=new W,m=new W;for(let t=0;t<4;t++){let n=e.bone(`drop${t}`,`root`,[0,0,0],`XYZ`);e.part(n,Q(.014,.021,.014,6,4),ky),n.solve=()=>{let r=e.state.pour??0,i=(((e.state.time??0)*1.9+t/4)%1+1)%1;p.set(0,0,.205).applyMatrix4(e.rig.bone(`can`).world),m.set(0,-.2,.9).transformDirection(e.rig.bone(`can`).world);let a=Math.max(1e-4,r*Math.sin(Math.PI*Math.min(1,i*1.15))),o=r>.02?i:0;n.world.makeScale(a,a,a).setPosition(p.x+m.x*o,p.y-o*.34,p.z+m.z*o)}}e.attach(`head`,`head`,[0,t.cy,0]),e.attach(`hand`,`handR`,[0,-.05,.05])}var jy={id:`sprout`,scale:.8,headScale:1.06,top:1.2,seat:.14,skin:`#f4c9a8`,shirt:yy,pants:by,shoes:Ey,shinColor:by,sleeve:yy,hem:.17,torso:{w:.96,d:.96},arm:.92,leg:.95,blush:`#f58f8a`,eye:1.1,gait:{freq:1.2,swing:1,bob:1.1},decorate:Ay,gestures:{work:(e,t)=>{let n=t.t,r=Math.sin(n*1.5);t.arm(e,`R`,1+.08*Math.sin(n*3),.12+.28*r,.1,.85),t.arm(e,`L`,.12,.22,0,.3),e.addRot(t.ix.torso,.1,-.16*r,0),e.addRot(t.ix.head,.1,-.1*r,.04*r)}},animate(e,t){let n=t.ix;t.state.time=t.t;let r=t.ease(`pour`,+(t.w.work>.4),3);t.state.pour=r;let i=t.spring(`canTilt`,r*(1+.1*Math.sin(t.t*2.3))-.05*t.accel-.1*t.bobVel,70,6);t.state.tilt=i,t.state.sway=t.spring(`canSway`,.05*Math.sin(t.t*1.5)*r-.03*Math.sin(t.phase)*t.walkW,60,5);for(let r of[`L`,`R`]){let i=t.spring(`pig${r}`,-.05*t.accel-.12*t.bobVel,50,4.5);e.rot(n[`pig${r}`],i+.04*Math.sin(t.t*1.6+(r===`L`?0:1)),0,(r===`L`?1:-1)*(.12+.05*Math.sin(t.t*1.3)))}}},My=`#a98fd3`,Ny=`#8870b8`,Py=`#fbf1de`,Fy=`#dcd9d6`,Iy=`#bdb9b5`,Ly=`#efe6d8`,Ry=`#7b5a46`,zy=[`#f2879f`,`#f6c244`,`#7abbe9`,`#f2879f`,`#f6c244`];function By(e){let{head:t,spec:n}=e,[r,i]=w_(n,-.04);e.part(`torso`,Zg([{r:.98,y:-.03},{r:1.12,y:-.11},{r:1.27,y:-.19},{r:1.28,y:-.2},{r:1.05,y:-.2},{r:.8,y:-.1}],20,r,i),My),e.part(`torso`,a_(r*1,.016,20,5),Ny,{at:[0,-.195,0],rot:[Math.PI/2,0,0],scale:[1.25,1,1]});let a=[],[o,s]=w_(n,.05);for(let e of[.22,.17,.1,.02,-.06,-.13,-.19]){let[t]=w_(n,Math.min(e,.2)),r=e<-.04?(-.04-e)*.9:0;a.push({r:(t+r+.03)/o,y:e,color:Py})}e.part(`torso`,Zg(a,14,o,s,[-1.35,2.7]),`#ffffff`),[[-.1,.1],[0,.14],[.1,.1],[-.13,-.02],[-.04,.03],[.05,-.02],[.13,-.03],[-.09,-.12],[0,-.1],[.1,-.13]].forEach(([t,r],i)=>{let[a]=w_(n,Math.min(r,.2)),c=a+(r<-.04?(-.04-r)*.9:0)+.03,l=Math.asin(Math.max(-.95,Math.min(.95,t/(c*1)))),u=s/o*c*Math.cos(l)+.006;e.part(`torso`,c_(.022,8),zy[i%zy.length],{at:[t,r,u],rot:[0,l,0]}),e.part(`torso`,c_(.009,6),`#fff6d6`,{at:[t,r,u+.002],rot:[0,l,0]})}),Ev(t=>e.part(`torso`,i_(.035,.012,.27),Py,{at:[t*.095,.3,-.005],rot:[0,0,t*.2]})),e.part(`torso`,Q(.05,.03,.02,7,5),Py,{at:[0,0,-s-.03]}),e.part(`torso`,Q(.03,.045,.014,7,5),O_(Py,.95),{at:[-.05,-.07,-s-.03],rot:[0,0,.4]}),Ev((t,n)=>{e.part(`shin${n}`,e_(.066,.042,10),Ly,{at:[0,-.045,0]}),e.part(`fore${n}`,e_(.0545,.04,10),Ny,{at:[0,-.068,0]})}),E_(e,e=>e>.2?Fy:Iy,{grow:.02,cutY:.04,seg:20}),Ev(n=>e.part(`head`,Q(.045,.08,.06,8,6),Fy,{at:[n*(t.rx-.012),t.cy+.01,-.03]}));let c=e.bone(`bun`,`head`,[0,t.cy+.2,-.1],`XZY`);e.part(c,Q(.105,.095,.105,10,8),Fy,{at:[0,.03,0]}),e.part(c,a_(.08,.012,14,5),Iy,{at:[0,.03,0],rot:[Math.PI/2,.3,0]}),e.part(c,t_(.008,.008,.22,5),`#8a6d46`,{at:[.02,.03,.02],rot:[0,0,Math.PI/2-.2]}),e.part(c,Q(.02,.02,.02,6,4),`#e0594a`,{at:[.125,.045,.02]});let l=jv(e,`ladle`,`handR`,[0,-.045,0],()=>[e.state.ladleTilt??.1,e.state.ladleSway??0],()=>e.state.ladleScale??0);e.part(l,t_(.011,.011,.26,6),`#8d6b46`,{at:[0,-.07,0]}),e.part(l,n_(.055,.04,.055,10,4),`#a6adb9`,{at:[0,-.2,0],rot:[Math.PI,0,0]}),e.attach(`head`,`head`,[0,t.cy,0]),e.attach(`hand`,`handR`,[0,-.05,.05])}var Vy={id:`sol`,scale:1,top:1.16,skin:`#efc3a2`,shirt:My,pants:`#6a5a8a`,shoes:Ry,sleeve:My,hem:-.5,shinColor:Ly,torso:{w:1.14,d:1.16,belly:.03},blush:`#f38f8c`,gait:{freq:.85,swing:.8,bob:.8},decorate:By,gestures:{work:(e,t)=>{let n=t.t*2.6;t.arm(e,`R`,.95+.17*Math.sin(n),.2+.17*Math.cos(n),0,.85+.15*Math.sin(n+1)),e.rot(t.ix.handR,.35,0,0),t.arm(e,`L`,-.1,.65,0,1.75,0,.8),e.addRot(t.ix.torso,.08+.03*Math.sin(n),.06*Math.cos(n),.04*Math.sin(n+1)),e.addRot(t.ix.head,.12+.02*Math.cos(n),-.06*Math.cos(n),0)}},animate(e,t){t.state.ladleScale=t.ease(`ladle`,1,4);let n=t.w.work;t.state.ladleTilt=t.spring(`ladleTilt`,.12+.25*n*Math.sin(t.t*2.6)-.04*t.accel,60,6),t.state.ladleSway=t.spring(`ladleSway`,.25*n*Math.cos(t.t*2.6),60,6);let r=t.spring(`bun`,-.04*t.accel-.1*t.bobVel,50,5);e.rot(t.ix.bun,r+.02*Math.sin(t.t*1.1),0,0)}},Hy=`#c7ccd6`,Uy=`#8e95a6`,Wy=`#e8505b`;function Gy(e){let t=e.bone(`tin`,`handR`,[0,-.02,0],`XZY`);e.part(t,t_(.056,.056,.11,10),Hy,{rot:[0,0,Math.PI/2],at:[-.085,0,0]}),e.part(t,a_(.056,.008,10,3),Uy,{at:[-.14,0,0],rot:[0,Math.PI/2,0]}),e.part(t,a_(.056,.008,10,3),Uy,{at:[-.03,0,0],rot:[0,Math.PI/2,0]}),e.part(t,t_(.008,.008,.12,5),Wy,{at:[0,-.05,.02],rot:[.4,0,.3]})}var Ky=(e,t)=>{let n=t.t;e.addRot(t.ix.torso,.3,0,0),t.arm(e,`L`,1.15,.2,0,.7),t.arm(e,`R`,.1,2.35,0,.05,.6,0),e.addRot(t.ix.head,0,0,-.18+.02*Math.sin(n*1.2))};function qy(e,t){let n=t.ease(`tin`,+(t.w.lean>.3),6),r=Math.max(1e-4,n);e.scale(t.ix.tin,r,r,r)}var Jy=`#f2e8d2`,Yy=`#9b6a44`,Xy=`#d9a54a`,Zy=`#6d4529`,Qy=`#5e5667`,$y=`#3b2f2b`,eb=`#f5f1e8`;function tb(e){let{spec:t}=e,n=[],[r,i]=w_(t,.05);for(let e=0;e<9;e++){let i=.25-e/8*.3,[a]=w_(t,i);n.push({r:(a+.012)/r,y:i})}let a=Zg(n,24,r,i,[.28,Math.PI*2-.56]),o=a.p.length/3,s=new q(Yy),c=new q(Xy),l=new q(Zy),u=[];for(let e=0;e<o;e++){let t=Math.floor(e/25),n=e%25,r=t%3==1,i=n%5==2,a=r&&i?l:r||i?c.clone().lerp(s,.35):s;u.push(a.r,a.g,a.b)}a.c=u,e.part(`torso`,a,`#ffffff`),Ev(n=>{let[,r]=w_(t,0);e.part(`torso`,i_(.07,.05,.012),Zy,{at:[n*.085,-.02,r+.026],rot:[0,n*.5,0]}),e.part(`torso`,i_(.04,.012,.25),Yy,{at:[n*.1,.3,-.005],rot:[0,0,n*.2]})});for(let n of[.17,.09,.01])e.part(`torso`,Q(.016,.016,.01,6,4),`#e6d3a0`,{at:[0,n,w_(t,n)[1]+.017]})}function nb(e){let{head:t,spec:n}=e;tb(e),e.part(`torso`,a_(.125,.032,16,6),`#fffaf0`,{at:[0,.29,0],rot:[Math.PI/2,0,0],scale:[1,.9,1]}),e.part(`torso`,i_(.035,.1,.01),Jy,{at:[0,.2,w_(n,.2)[1]+.003]}),Ev((r,i)=>{e.part(`fore${i}`,e_(.0515,.04,10),O_(Jy,.92),{at:[0,-.068,0]}),e.part(`head`,Q(.04,.065,.06,8,6),eb,{at:[r*(t.rx-.02),t.cy+.04,-.03]});let a=e.headPoint(r*.05,t.cy-.06,.016);e.part(`head`,Q(.06,.028,.034,9,6),eb,{at:a.at,rot:[a.rot[0],a.rot[1],r*-.25]}),e.part(`head`,Q(.03,.06,.04,8,6),n.skin,{at:[r*(t.rx+.015),t.cy,-.02]})}),e.part(`head`,Q(.2,.1,.1,10,6),eb,{at:[0,t.cy-.02,-t.rz+.06]}),e.part(`torso`,a_(.045,.005,10,3,Math.PI),`#d8b04a`,{at:[.06,.02,w_(n,.02)[1]+.02],rot:[0,0,Math.PI]}),Gy(e),e.attach(`head`,`head`,[0,t.cy,0]),e.attach(`hand`,`handR`,[0,-.05,0])}var rb={id:`otto`,scale:1.04,top:1.045,skin:`#efc2a1`,shirt:Jy,pants:Qy,shoes:$y,sleeve:Jy,hem:-.05,torso:{w:1.1,d:1.1,belly:.015},noseScale:1.4,browColor:eb,browSize:1.5,blush:`#ee9a90`,gait:{freq:.82,swing:.8,bob:.8},decorate:nb,gestures:{lean:Ky},animate(e,t){qy(e,t)}},ib=`#8f99a8`,ab=`#6c7686`,ob=`#f4efe3`,sb=`#6d5a48`,cb=`#3d322d`,lb=`#a2414d`,ub=`#e8d3b0`,db=`#d9dadc`;function fb(e){let{head:t,spec:n}=e,[,r]=[0,w_(n,.12)[1]];e.part(`torso`,i_(.07,.34,.012),ob,{at:[0,.1,r+.004]}),T_(e,.29,.03,O_(ob,.97),.012),e.part(`torso`,i_(.012,.34,.012),ab,{at:[.038,.1,r+.006]}),e.part(`torso`,i_(.012,.34,.012),ab,{at:[-.038,.1,r+.006]});for(let t of[.2,.1,0])e.part(`torso`,Q(.014,.014,.009,6,4),`#d9d2c0`,{at:[0,t,r+.012]});Ev((r,i)=>{e.part(`torso`,i_(.075,.06,.012),ab,{at:[r*.095,-.03,w_(n,-.03)[1]+.012],rot:[0,r*.5,0]}),e.part(`fore${i}`,e_(.0525,.04,10),ab,{at:[0,-.068,0]}),e.part(`head`,Q(.045,.06,.06,8,6),db,{at:[r*(t.rx-.012),t.cy-.03,-.03]});let a=e.headPoint(r*.055,t.cy-.06,.016);e.part(`head`,Q(.065,.028,.034,9,6),db,{at:a.at,rot:[a.rot[0],a.rot[1],r*.3]});let o=e.headPoint(r*.105,t.cy-.09,.016);e.part(`head`,Q(.022,.05,.026,7,5),db,{at:o.at,rot:[o.rot[0],o.rot[1],r*.12]})}),e.part(`head`,Q(.2,.1,.1,10,6),db,{at:[0,t.cy-.03,-t.rz+.06]}),bv(e,{crown:lb,band:ub,rimY:.085,brim:.045,tip:.1,pom:`#f0dcc0`}),Gy(e),e.attach(`head`,`head`,[0,t.cy,0]),e.attach(`hand`,`handR`,[0,-.05,0])}var pb={player:yv,wick:Rv,marlo:Yv,pim:oy,bram:vy,sprout:jy,sol:Vy,otto:rb,ike:{id:`ike`,scale:1.02,top:1.18,skin:`#e9bf9d`,shirt:ib,pants:sb,shoes:cb,sleeve:ib,hem:-.05,torso:{w:.92,d:.92},arm:.92,noseScale:1.3,browColor:db,browSize:1.35,blush:`#ec9a92`,gait:{freq:.9,swing:.85,bob:.85},decorate:fb,gestures:{lean:Ky},animate(e,t){xv(e,t,``,-.5,.7),qy(e,t)}}},mb=new K,hb=new W;function gb(e,t){let n=j_(t?{...pb[e],...t}:pb[e],Yg()),r=new H_(n);return{meshes:n.meshes,height:n.height,attachments:Object.fromEntries(Object.entries(n.attachments).map(([e,t])=>[e,{bone:t.bone,offset:t.offset}])),step:(e,t)=>r.update({dt:e.dt,input:e,look:t})}}function _b(){let e=Q_(Yg()),t=new ev(e);return{meshes:e.meshes,height:e.height,attachments:Object.fromEntries(Object.entries(e.attachments).map(([e,t])=>[e,{bone:t.bone,offset:new K().makeTranslation(...t.at)}])),step:(e,n)=>t.update(e,n)}}function vb(e,t){let n=new on;n.name=`Character:${e}`;let r=e===`cat`?_b():gb(e,t);for(let e of r.meshes)n.add(e.mesh);let i=[],a={};for(let[e,t]of Object.entries(r.attachments)){let r=new an;r.name=e,r.matrixAutoUpdate=!1,n.add(r),i.push(()=>{r.matrix.multiplyMatrices(t.bone.world,t.offset),r.matrixWorldNeedsUpdate=!0}),a[e]=r}let o={group:n,height:r.height,attachments:a,update(e){let t=null;e.lookAt&&(n.updateWorldMatrix(!0,!1),hb.copy(e.lookAt).applyMatrix4(mb.copy(n.matrixWorld).invert()),t=hb),r.step(e,t);for(let e of r.meshes)e.update();for(let e of i)e();let a=n.userData.cameraVisibility;if(a!==void 0)for(let e of r.meshes)e.mesh.visible=a>.12}};return o.update({elapsed:0,dt:0,moving:0,airborne:!1,verticalSpeed:0}),o}var yb=1/60,bb=3e-4,xb=.002,Sb=.7,Cb=class{mesh;tree;raycaster=new ks;segment=new zs;bounds=new kn;trianglePoint=new W;capsulePoint=new W;correction=new W;faceNormal=new W;constructor(e){let t=[],n=[],r=new W;for(let i of e){i.updateWorldMatrix(!0,!1);let e=i.geometry.getAttribute(`position`),a=t.length/3;for(let n=0;n<e.count;n++)r.fromBufferAttribute(e,n).applyMatrix4(i.matrixWorld),t.push(r.x,r.y,r.z);let o=i.geometry.index,s=o?.count??e.count;for(let e=0;e<s;e++)n.push(a+(o?o.getX(e):e))}let i=new sr;i.setAttribute(`position`,new J(new Float32Array(t),3)),i.setIndex(n),this.tree=new nm(i,{targetLeafSize:12}),i.boundsTree=this.tree,this.mesh=new jr(i,new yr({side:2})),this.mesh.raycast=om,this.mesh.updateMatrixWorld(),this.raycaster.firstHitOnly=!0}hasLineOfSight(e,t,n=.08){let r=t.clone().sub(e),i=r.length();return i<=n||(this.raycaster.set(e,r.multiplyScalar(1/i)),this.raycaster.near=.01,this.raycaster.far=Math.max(0,i-n),this.raycaster.intersectObject(this.mesh,!1).length===0)}supportAt(e,t,n){this.raycaster.set(e,t.clone().negate()),this.raycaster.near=0,this.raycaster.far=n;let r=this.raycaster.intersectObject(this.mesh,!1)[0];return r?.face?{point:r.point,normal:r.face.normal.clone(),distance:r.distance}:null}resolve(e,t,n,r,i){let a=null;for(let o=0;o<5;o++){this.segment.start.copy(e).addScaledVector(t,r),this.segment.end.copy(e).addScaledVector(t,n-r),this.bounds.makeEmpty().expandByPoint(this.segment.start).expandByPoint(this.segment.end).expandByScalar(r+bb+xb);let o=this.segment.start.clone();this.tree.shapecast({intersectsBounds:e=>e.intersectsBox(this.bounds),intersectsTriangle:e=>{let n=e.closestPointToSegment(this.segment,this.trianglePoint,this.capsulePoint);if(n>r+bb+xb)return!1;let o=this.capsulePoint.distanceToSquared(this.segment.start)<1e-8;if(this.correction.subVectors(this.capsulePoint,this.trianglePoint),this.correction.lengthSq()<1e-14){e.getNormal(this.correction);let t=this.segment.getCenter(new W).sub(e.a);this.correction.dot(t)<0&&this.correction.negate()}if(this.correction.normalize(),e.getNormal(this.faceNormal),o&&this.correction.dot(t)>0&&this.faceNormal.dot(t)>Sb&&(a=this.faceNormal.clone()),n>=r+bb)return!1;let s=i.dot(this.correction);s<0&&i.addScaledVector(this.correction,-s);let c=r+bb-n;return this.segment.start.addScaledVector(this.correction,c),this.segment.end.addScaledVector(this.correction,c),!1}});let s=this.segment.start.clone().sub(o);if(e.add(s),s.lengthSq()<1e-14)break}return a}penetration(e,t,n,r){let i=new zs(e.clone().addScaledVector(t,r),e.clone().addScaledVector(t,n-r)),a=new kn().expandByPoint(i.start).expandByPoint(i.end).expandByScalar(r),o=new W,s=new W,c=0;return this.tree.shapecast({intersectsBounds:e=>e.intersectsBox(a),intersectsTriangle:e=>(c=Math.max(c,r-e.closestPointToSegment(i,o,s)),!1)}),c}},wb=class{collision;height;position=new W;previousPosition=new W;velocity=new W;up=new W(0,1,0);radius;grounded=!1;jumpHeight=0;traveled=0;support=null;accumulator=0;jumpPending=!1;groundNormal=new W(0,1,0);direction=new W;coyote=0;constructor(e,t=1.54){this.collision=e,this.height=t,this.radius=t*.2}get interpolationAlpha(){return Math.min(1,this.accumulator/yb)}reset(e){this.position.copy(e),this.up.copy(e).normalize(),this.velocity.setScalar(0),this.accumulator=0,this.jumpPending=!1,this.jumpHeight=0,this.traveled=0;let t=this.collision.resolve(this.position,this.up,this.height,this.radius,this.velocity);this.grounded=!!t,t&&this.groundNormal.copy(t),this.findSupport(!0),this.coyote=this.grounded?.075:0,this.previousPosition.copy(this.position)}update(e,t){this.traveled=0,this.jumpPending||=t.jump,this.accumulator+=Math.min(.25,Math.max(0,e));let n=this.up.clone();for(;this.accumulator+1e-12>=yb;)this.accumulator=Math.max(0,this.accumulator-yb),this.previousPosition.copy(this.position),this.direction.copy(Vm(t.direction,n,this.up)),this.tick(t)}tick(e){let t=this.position.clone(),n=this.up.clone();this.up.copy(this.position).normalize();let r=this.velocity.dot(n),i=this.velocity.clone().addScaledVector(n,-r).length(),a=i>1e-9?Vm(this.velocity,n,this.up).multiplyScalar(i):new W;this.velocity.copy(a).addScaledVector(this.up,r),this.coyote=this.grounded?.075:Math.max(0,this.coyote-yb),this.jumpPending&&=(this.coyote>0&&(this.velocity.addScaledVector(this.up,6.3-this.velocity.dot(this.up)),this.grounded=!1,this.coyote=0),!1);let o=Math.max(0,Math.min(1,e.amount)),s=!1;if(o>0){let t=Bm(this.up,this.direction);this.grounded&&(s=this.autoStepDirection(t)),this.velocity.addScaledVector(t,12.6*yb*o*(e.sprint?1.3:1))}this.grounded||this.velocity.addScaledVector(this.up,-24.7212*yb),this.velocity.multiplyScalar(o>0||!this.grounded?.92:.65),this.velocity.clampLength(0,this.radius*.9*3/yb);let c=Math.max(3,Math.ceil(this.velocity.length()*yb/(this.radius*.35)));this.grounded=s;for(let e=0;e<c;e++){this.up.copy(this.position).normalize(),this.position.addScaledVector(this.velocity,yb/c);let e=this.collision.resolve(this.position,this.up,this.height,this.radius,this.velocity);e&&(this.grounded=!0,this.groundNormal.copy(e))}this.up.copy(this.position).normalize(),this.findSupport(!1);let l=this.position.clone().sub(t);l.addScaledVector(n,-l.dot(n)),this.traveled+=l.length()}autoStepDirection(e){for(let t=1;t<=3;t++){let n=this.position.clone().addScaledVector(e,t/3*this.radius*2).addScaledVector(this.up,this.radius*2),r=this.collision.supportAt(n,this.up,this.radius*4);if(!r||r.normal.dot(this.up)<=Sb)continue;let i=r.point.clone().sub(this.position).dot(this.up);if(i>this.radius*.1&&i<this.radius*1.5)return e.copy(r.point).addScaledVector(this.up,i*.5).sub(this.position).normalize(),!0}return!1}findSupport(e){let t=e?this.radius:.025,n=this.collision.supportAt(this.position.clone().addScaledVector(this.up,t),this.up,Math.max(8,this.height*4));this.support=n,this.jumpHeight=this.grounded?0:n?Math.max(0,n.distance-t-bb):this.jumpHeight,n&&n.normal.dot(this.up)>Sb&&this.velocity.dot(this.up)<=.02&&n.distance-t<(e?.03:.004)&&(this.grounded=!0,this.groundNormal.copy(n.normal),this.jumpHeight=0)}},Tb=class{world;group;normal=new W(0,1,0);forward=new W(0,0,-1);position=new W;renderPosition=new W;renderNormal=new W(0,1,0);renderForward=new W(0,0,-1);grounded=!1;moving=0;speed=0;jumpHeight=0;height=1.155;physics;character;movementDirection=new W;elapsed=0;jumpWasDown=!1;movementLimiter=()=>1;presentation={};constructor(e,t){this.world=e,this.character=vb(`player`),this.group=this.character.group,this.physics=new wb(new Cb(e.colliderMeshes??e.obstacleMeshes),this.height),this.reset(t)}reset(e){this.normal.copy(e).normalize(),this.forward.copy(Bm(this.normal));let t=this.world.sampleRadius(this.normal),n=Number.isFinite(t)&&t>0?t:this.world.radius;this.physics.reset(this.normal.clone().multiplyScalar(n+.025)),this.movementDirection.copy(this.forward),this.jumpWasDown=!1,this.speed=0,this.moving=0,this.syncTransform()}restorePose(e,t){this.physics.reset(e),this.normal.copy(e).normalize(),this.forward.copy(Bm(this.normal,t)),this.movementDirection.copy(this.forward),this.speed=0,this.moving=0,this.jumpWasDown=!1,this.syncTransform()}update(e,t,n){let r=Math.min(.25,Math.max(0,e));if(!r)return;this.elapsed+=r;let i=Math.min(1,Math.hypot(t.x,t.y));if(i>.01){let e=Bm(this.normal,n??this.forward),r=new W().crossVectors(e,this.normal).normalize();this.movementDirection.copy(e).multiplyScalar(t.y).addScaledVector(r,t.x).normalize(),i*=Math.min(1,Math.max(0,this.movementLimiter(this.movementDirection)))}let a=this.normal.clone();this.physics.update(r,{direction:this.movementDirection,amount:i,sprint:t.sprint,jump:t.jump&&!this.jumpWasDown}),this.jumpWasDown=t.jump,this.normal.copy(this.physics.up),this.forward.copy(Vm(this.forward,a,this.normal)),this.movementDirection.copy(Vm(this.movementDirection,a,this.normal)),this.speed=this.physics.velocity.clone().addScaledVector(this.normal,-this.physics.velocity.dot(this.normal)).length(),this.moving=Math.min(1.35,this.speed/2.4),i>.01&&this.speed>.001&&this.forward.copy(Um(this.forward,this.movementDirection,this.normal,1-Math.exp(-r*15))),this.syncTransform(),this.character.update({elapsed:this.elapsed,dt:r,moving:this.moving,airborne:!this.grounded,verticalSpeed:this.physics.velocity.dot(this.normal),...this.presentation});let o=this.group.userData.shadow;o&&(o.position.y=-this.jumpHeight+.012,o.scale.setScalar(Math.max(.55,1-this.jumpHeight*.18)))}syncTransform(){this.position.copy(this.physics.position),this.normal.copy(this.physics.up),this.grounded=this.physics.grounded,this.jumpHeight=this.physics.jumpHeight,this.renderPosition.lerpVectors(this.physics.previousPosition,this.position,this.physics.interpolationAlpha),this.renderNormal.copy(this.renderPosition).normalize(),this.renderForward.copy(Vm(this.forward,this.normal,this.renderNormal)),this.group.position.copy(this.renderPosition),this.group.quaternion.copy(Wm(this.renderNormal,this.renderForward)),this.group.up.copy(this.renderNormal)}},Eb=.35,Db=.18,Ob=.5,kb=(e,t)=>1-Math.exp(-e*t),Ab=class{camera;forward=new W(0,0,-1);backward=new W(0,0,1);wantedBackward=new W(0,0,1);previousNormal=new W(0,1,0);focus=new W;target=new W;direction=new W;candidate=new W;localPoint=new W;scale=new W;inverseMatrix=new K;raycaster=new ks;prepared=new WeakSet;distance=5.6;elevation=Math.atan2(1,2.9);wantedElevation=this.elevation;boom=this.distance;manualOrbitCooldown=0;initialized=!1;avatarVisibility=1;conversation;conversationAmount=0;presentationBackward=new W;conversationFocus=new W;conversationBackward=new W;conversationPlayerFocus=new W;conversationNpcFocus=new W;arrivalRemaining=0;arrivalDuration=2.5;conversationNeedsView=!1;obstacleLift=0;liftDirection=new W;conversationElevation=.18;readabilityYaw=0;wantedReadabilityYaw=0;readabilitySampleRemaining=0;readabilitySampleElapsed=0;readabilityBlockedFor=0;readabilityClearFor=0;readabilityBaseBlocked=0;readabilityAdjustedBlocked=0;readabilityRight=new W;readabilitySubject=new W;readabilityEye=new W;readabilityBackward=new W;readabilityBaseDirection=new W;allowThinOcclusion=!1;thinOcclusion=!1;clearanceRight=new W;clearanceOrigin=new W;constructor(e){this.camera=e}reset(e){this.previousNormal.copy(e.normal),this.backward.copy(e.forward).negate(),this.wantedBackward.copy(this.backward),this.forward.copy(e.forward),this.boom=this.distance,this.obstacleLift=0,this.avatarVisibility=1,this.conversation=void 0,this.conversationAmount=0,this.arrivalRemaining=0,this.resetReadability(),e.group&&(e.group.userData.cameraVisibility=1),this.elevation=this.wantedElevation,this.focus.copy(e.position).addScaledVector(e.normal,.84),this.place(e.normal),this.initialized=!0}orbit(e,t){this.wantedBackward.applyAxisAngle(this.previousNormal,-e*.0045),this.wantedBackward.copy(Bm(this.previousNormal,this.wantedBackward)),this.wantedElevation=Math.max(.06,Math.min(Math.PI/4,this.wantedElevation+t*.003)),this.manualOrbitCooldown=1.4,this.wantedReadabilityYaw=0,this.readabilityBlockedFor=this.readabilityClearFor=0}zoom(e){this.distance=Math.max(2.5,Math.min(10,this.distance*Math.exp(e*.001)))}converse(e,t,n=1.155){this.conversation={position:e,normal:t,height:n},this.conversationNeedsView=!0,this.manualOrbitCooldown=1.5}endConversation(){this.conversation=void 0}arrive(e=2.5){this.arrivalDuration=Math.max(.1,e),this.arrivalRemaining=this.arrivalDuration,this.boom=this.distance+8}get presenting(){return this.arrivalRemaining>0}get occlusionState(){return{offsetRadians:this.readabilityYaw,targetRadians:this.wantedReadabilityYaw,baseBlocked:this.readabilityBaseBlocked,adjustedBlocked:this.readabilityAdjustedBlocked,blockedSeconds:this.readabilityBlockedFor,boomDistance:this.boom,transientThinOcclusion:this.thinOcclusion}}update(e,t,n){this.initialized||this.reset(t);let r=Math.min(.075,Math.max(0,e)),i=t.renderPosition??t.position,a=t.renderNormal??t.normal,o=t.renderForward??t.forward;if(this.backward.copy(Vm(this.backward,this.previousNormal,a)),this.wantedBackward.copy(Vm(this.wantedBackward,this.previousNormal,a)),this.conversationBackward.copy(Vm(this.conversationBackward,this.previousNormal,a)),this.previousNormal.copy(a),this.manualOrbitCooldown=Math.max(0,this.manualOrbitCooldown-r),this.manualOrbitCooldown===0){let e=this.direction.copy(o).negate(),n=Math.min(1,Math.max(0,t.moving));this.turnToward(this.wantedBackward,e,a,kb(r,.045+n*1.35))}if(this.turnToward(this.backward,this.wantedBackward,a,kb(r,18)),this.elevation+=(this.wantedElevation-this.elevation)*kb(r,18),this.forward.copy(this.backward).negate(),this.target.copy(i).addScaledVector(a,.84),this.conversationAmount+=(+!!this.conversation-this.conversationAmount)*kb(r,3.8),this.conversation){let e=this.conversation.position.clone().addScaledVector(this.conversation.normal,this.conversation.height*.65);this.conversationPlayerFocus.copy(this.target),this.conversationNpcFocus.copy(e),this.conversationFocus.lerpVectors(this.target,e,.55);let t=this.conversation.position.clone().sub(i).projectOnPlane(a).normalize();if(this.conversationNeedsView&&t.lengthSq()>.5){let e=t.clone().cross(a).normalize();e.dot(this.backward)<0&&e.negate(),this.conversationBackward.copy(e).addScaledVector(t,-.3).normalize()}else this.conversationNeedsView&&this.conversationBackward.copy(this.backward)}this.target.lerp(this.conversationFocus,this.conversationAmount),this.arrivalRemaining=Math.max(0,this.arrivalRemaining-r);let s=this.arrivalRemaining/this.arrivalDuration;this.target.addScaledVector(a,s*s*2);let c=n?.colliderMeshes??[...n?.obstacleMeshes??[],...n?.groundMeshes??[]];this.allowThinOcclusion=!this.conversation&&this.conversationAmount<.01&&this.arrivalRemaining===0,this.prepare(c);let l=Math.max(3.1,2.25/Math.max(.4,this.camera.aspect));this.conversation&&this.conversationNeedsView&&(this.chooseConversationView(a,c,l),this.conversationNeedsView=!1),this.focus.lerp(this.target,kb(r,14));let u=this.direction.subVectors(this.focus,this.target);u.lengthSq()>1e-8&&(this.raycaster.set(this.target,u.clone().normalize()),this.raycaster.near=.001,this.raycaster.far=u.length(),this.raycaster.intersectObjects(c,!1).length&&this.focus.copy(this.target)),this.presentationBackward.copy(this.backward),this.turnToward(this.presentationBackward,this.conversationBackward,a,this.conversationAmount);let d=this.elevation+(this.conversationElevation-this.elevation)*this.conversationAmount;this.direction.copy(this.presentationBackward).multiplyScalar(Math.cos(d)).addScaledVector(a,Math.sin(d)).normalize();let f=this.distance+(l-this.distance)*this.conversationAmount+s*s*8;this.updateReadability(r,i,a,d,f,c),this.presentationBackward.applyAxisAngle(a,this.readabilityYaw),this.direction.copy(this.presentationBackward).multiplyScalar(Math.cos(d)).addScaledVector(a,Math.sin(d)).normalize(),this.conversationAmount<.01&&this.forward.copy(this.presentationBackward).negate();let p=0;if(this.conversationAmount<.01&&this.arrivalRemaining===0&&c.length){let e=this.clearBoom(f,c);this.raycaster.set(this.focus,this.direction),this.raycaster.near=.01,this.raycaster.far=f+Eb,this.raycaster.firstHitOnly=!0;let t=e<f*.7?this.raycaster.intersectObjects(c,!1)[0]:void 0,n=!t||t.point.clone().sub(i).dot(a)<1.4;if(e<f*.7&&n){this.liftDirection.copy(this.direction);for(let t of[Ob*.6,Ob,Ob*1.6]){let n=Math.min(1.25,d+t);if(this.direction.copy(this.presentationBackward).multiplyScalar(Math.cos(n)).addScaledVector(a,Math.sin(n)).normalize(),this.clearBoom(f,c)>Math.max(e+.8,f*.8)){p=t;break}}this.direction.copy(this.liftDirection)}}if(this.obstacleLift+=(p-this.obstacleLift)*kb(r,p>this.obstacleLift?9:1.2),this.obstacleLift>.002){let e=Math.min(1.25,d+this.obstacleLift);this.direction.copy(this.presentationBackward).multiplyScalar(Math.cos(e)).addScaledVector(a,Math.sin(e)).normalize()}let m=this.clearBoom(f,c);this.boom+=(m-this.boom)*kb(r,m<this.boom?24:2.5),this.boom=Math.min(this.boom,m);let h=this.camera.near*Math.tan(this.camera.fov*Math.PI/360),g=Math.min(Eb,Math.hypot(this.camera.near,h,h*this.camera.aspect)+.02);this.boom=Math.min(this.boom,this.clearBoom(this.boom,c,g)),this.camera.position.copy(this.focus).addScaledVector(this.direction,this.boom),this.camera.up.copy(a),this.camera.lookAt(this.focus),this.updateAvatarVisibility(r,t)}resetReadability(){this.readabilityYaw=this.wantedReadabilityYaw=0,this.readabilitySampleRemaining=this.readabilitySampleElapsed=this.readabilityBlockedFor=this.readabilityClearFor=0,this.readabilityBaseBlocked=this.readabilityAdjustedBlocked=0}updateReadability(e,t,n,r,i,a){if(!(a.length>0&&this.manualOrbitCooldown===0&&this.arrivalRemaining===0&&this.conversationAmount<.01&&!this.conversation&&this.boom>1.75))this.wantedReadabilityYaw=0,this.readabilityBlockedFor=this.readabilityClearFor=0,this.readabilitySampleRemaining=0,this.readabilitySampleElapsed=0,this.readabilityBaseBlocked=this.readabilityAdjustedBlocked=0;else if(this.readabilitySampleRemaining-=e,this.readabilitySampleElapsed+=e,this.readabilitySampleRemaining<=0){let e=this.readabilitySampleElapsed;this.readabilitySampleElapsed=0,this.readabilitySampleRemaining+=.1,this.readabilityBaseDirection.copy(this.direction);let o=this.clearBoom(i,a),s=Math.min(this.boom,o);this.readabilityEye.copy(this.focus).addScaledVector(this.direction,s);let c=this.blockedSubjects(this.readabilityEye,t,n,this.presentationBackward,a);this.readabilityBaseBlocked=c,c===0?(this.readabilityBlockedFor=0,this.readabilityClearFor+=e,this.readabilityClearFor>=.5&&(this.wantedReadabilityYaw=0)):(this.readabilityClearFor=0,this.readabilityBlockedFor+=e,this.readabilityBlockedFor>=.3&&this.chooseReadableSide(t,n,r,i,s,a)),this.readabilityBackward.copy(this.presentationBackward).applyAxisAngle(n,this.readabilityYaw),this.direction.copy(this.readabilityBackward).multiplyScalar(Math.cos(r)).addScaledVector(n,Math.sin(r)).normalize(),this.readabilityEye.copy(this.focus).addScaledVector(this.direction,Math.min(s,this.clearBoom(i,a))),this.readabilityAdjustedBlocked=this.blockedSubjects(this.readabilityEye,t,n,this.readabilityBackward,a),this.direction.copy(this.readabilityBaseDirection)}let o=(this.wantedReadabilityYaw-this.readabilityYaw)*kb(e,3.5);this.readabilityYaw+=Math.max(-e*.8,Math.min(e*.8,o))}chooseReadableSide(e,t,n,r,i,a){let o=this.wantedReadabilityYaw,s=1/0,c=[this.wantedReadabilityYaw,0,.105,-.105,.21,-.21,.315,-.315,.42,-.42];for(let l of c){this.readabilityBackward.copy(this.presentationBackward).applyAxisAngle(t,l),this.direction.copy(this.readabilityBackward).multiplyScalar(Math.cos(n)).addScaledVector(t,Math.sin(n)).normalize();let c=this.clearBoom(r,a);if(c<i*.9||c<1.75)continue;this.readabilityEye.copy(this.focus).addScaledVector(this.direction,Math.min(i,c));let u=this.blockedSubjects(this.readabilityEye,e,t,this.readabilityBackward,a)*10+Math.abs(l)+Math.abs(l-this.wantedReadabilityYaw)*.45;u<s&&(s=u,o=l)}this.wantedReadabilityYaw=o}blockedSubjects(e,t,n,r,i){this.readabilityRight.crossVectors(n,r).normalize();let a=0;for(let[r,o,s]of[[1.08,0,2],[.52,0,1.5],[.82,-.16,1],[.82,.16,1]]){this.readabilitySubject.copy(t).addScaledVector(n,r).addScaledVector(this.readabilityRight,o),this.candidate.subVectors(this.readabilitySubject,e);let c=this.candidate.length();c<.1||(this.raycaster.set(e,this.candidate.multiplyScalar(1/c)),this.raycaster.near=.02,this.raycaster.far=c-.06,this.raycaster.firstHitOnly=!0,this.raycaster.intersectObjects(i,!1).length>0&&(a+=s))}return a}updateAvatarVisibility(e,t){let n=t.height??1.155,r=Math.min(1,Math.max(0,(this.boom-n*.8)/(n*.7))),i=r*r*(3-2*r);this.avatarVisibility+=(i-this.avatarVisibility)*kb(e,8),this.avatarVisibility=Math.min(this.avatarVisibility,i),t.group&&(t.group.userData.cameraVisibility=this.avatarVisibility)}turnToward(e,t,n,r){let i=Math.atan2(n.dot(this.candidate.crossVectors(e,t)),e.dot(t));e.applyAxisAngle(n,i*r),e.copy(Bm(n,e))}chooseConversationView(e,t,n){let r=this.focus.clone(),i=this.conversationBackward.clone();this.focus.copy(this.conversationFocus);let a=-1/0,o=i.clone(),s=.18,c=this.camera.clone(),l=[this.conversationNpcFocus,this.conversationPlayerFocus],u=this.conversationNpcFocus.clone().sub(this.conversationPlayerFocus).projectOnPlane(e);u.lengthSq()>1e-4&&u.normalize();let d=u.lengthSq()>.5?u.clone().negate().applyAxisAngle(e,.38):i.clone(),f=[[Math.atan2(e.dot(new W().crossVectors(i,d)),i.dot(d)),.3,-.4]];for(let[e,t]of[[.18,0],[.42,.35]])for(let n of[0,Math.PI/4,-Math.PI/4,Math.PI/2,-Math.PI/2,Math.PI*3/4,-Math.PI*3/4,Math.PI])f.push([n,e,t]);for(let[r,d,p]of f){let f=i.clone().applyAxisAngle(e,r);this.direction.copy(f).multiplyScalar(Math.cos(d)).addScaledVector(e,Math.sin(d)).normalize();let m=this.clearBoom(n,t),h=this.focus.clone().addScaledVector(this.direction,m);c.position.copy(h),c.up.copy(e),c.lookAt(this.focus),c.updateMatrixWorld(!0);let g=m-(p<0?0:Math.abs(r)*.22)-p-(m<n*.6?2:0);u.lengthSq()>.5&&f.dot(u)>.3&&(g-=1.5),l.forEach((e,n)=>{let r=e.clone().sub(h);this.raycaster.set(h,r.clone().normalize()),this.raycaster.near=.01,this.raycaster.far=Math.max(.01,r.length()-.06),this.raycaster.intersectObjects(t,!1).length&&(g-=n===0?8:4);let i=e.clone().project(c);(Math.abs(i.x)>.82||Math.abs(i.y)>.75||i.z>1||i.z<-1)&&(g-=n===0?6:3)}),g>a&&(a=g,o.copy(f),s=d)}this.conversationElevation=s,this.conversationBackward.copy(o),this.focus.copy(r)}prepare(e){for(let t of e)this.prepared.has(t)||(t.geometry.boundsTree||cm.call(t.geometry,{targetLeafSize:12}),t.raycast=om,this.prepared.add(t))}clearBoom(e,t,n=Eb){if(this.thinOcclusion=!1,!t.length)return e;this.raycaster.set(this.focus,this.direction),this.raycaster.near=.01,this.raycaster.far=e+n,this.raycaster.firstHitOnly=!0;let r=this.raycaster.intersectObjects(t,!1)[0];this.thinOcclusion=!!r&&this.allowThinOcclusion&&this.thinViewObstruction(e,t);let i=r&&!this.thinOcclusion?Math.max(Db,Math.min(e,r.distance-n)):e;for(let e=0;e<12&&i>Db;e++){this.candidate.copy(this.focus).addScaledVector(this.direction,i);let e=0;for(let r of t){this.inverseMatrix.copy(r.matrixWorld).invert(),this.localPoint.copy(this.candidate).applyMatrix4(this.inverseMatrix),r.getWorldScale(this.scale);let t=Math.max(1e-6,Math.min(this.scale.x,this.scale.y,this.scale.z)),i=r.geometry.boundsTree.closestPointToPoint(this.localPoint,void 0,0,n/t);i&&(e=Math.max(e,n-i.distance*t))}if(e<=.001)break;i=Math.max(Db,i-Math.max(.06,e+.015))}return i}thinViewObstruction(e,t){if(this.clearanceRight.crossVectors(this.previousNormal,this.direction).normalize(),this.clearanceRight.lengthSq()<.5)return!1;for(let n of[-1,1])if(this.clearanceOrigin.copy(this.focus).addScaledVector(this.clearanceRight,n*.24),this.raycaster.set(this.clearanceOrigin,this.direction),this.raycaster.near=.01,this.raycaster.far=e+Eb,this.raycaster.intersectObjects(t,!1).length)return!1;return!0}place(e){this.direction.copy(this.backward).multiplyScalar(Math.cos(this.elevation)).addScaledVector(e,Math.sin(this.elevation)),this.camera.position.copy(this.focus).addScaledVector(this.direction,this.boom),this.camera.up.copy(e),this.camera.lookAt(this.focus)}},jb=`#fff4d6`,Mb=`#2a2c3a`,Nb=`#ffcf4a`;function Pb(e){let t=[],n=[],r=[],i=[],a=new q;for(let o of e){let e=t.length/3;a.set(o.color);let[s,c,l]=o.scale??[1,1,1],[u,d,f]=o.rot??[0,0,0],[p,m,h]=o.at??[0,0,0],g=Math.cos(u),_=Math.sin(u),v=Math.cos(d),y=Math.sin(d),b=Math.cos(f),x=Math.sin(f),S=(e,t,n)=>{let r=e*b-t*x,i=e*x+t*b,a=n,o=i*g-a*_,s=i*_+a*g;i=o,a=s;let c=r*v+a*y,l=-r*y+a*v;return r=c,a=l,[r,i,a]};for(let e=0;e<o.raw.p.length;e+=3){let[i,u,d]=S(o.raw.p[e]*s,o.raw.p[e+1]*c,o.raw.p[e+2]*l);t.push(i+p,u+m,d+h);let[f,g,_]=S(o.raw.n[e]/s,o.raw.n[e+1]/c,o.raw.n[e+2]/l),v=Math.hypot(f,g,_)||1;n.push(f/v,g/v,_/v),r.push(a.r,a.g,a.b)}for(let t of o.raw.i)i.push(e+t)}let o=new sr;return o.setAttribute(`position`,new J(new Float32Array(t),3)),o.setAttribute(`normal`,new J(new Float32Array(n),3)),o.setAttribute(`color`,new J(new Float32Array(r),3)),o.setIndex(i),o.computeBoundingSphere(),o}var Fb;function Ib(){if(!Fb){let e=[{raw:Q(1,1,1,18,10),color:jb,scale:[.17,.125,.06]},{raw:Zg([{r:0,y:.06},{r:.05,y:0},{r:.015,y:-.075},{r:0,y:-.085}],6),color:jb,at:[0,-.165,0],scale:[1,1,.5]},{raw:a_(.172,.012,24,5),color:Nb,scale:[1,.73,1],at:[0,0,0]}];for(let t of[1,-1])for(let n of[-.075,0,.075])e.push({raw:Q(.026,.026,.012,8,6),color:Mb,at:[n*t,0,t*.056]});Fb={geometry:Pb(e),material:Rm({vertexColors:!0,alwaysAlive:!0,emissive:.9,castShadow:!1,name:`ResidentMarker`})}}let e=new jr(Fb.geometry,Fb.material);return e.name=`ResidentMarker`,e.castShadow=!1,e.userData.noShadowCast=!0,e}var Lb={value:0},Rb={power:0,water:1,lights:2,voice:3,root:4},zb=`
  #include <common>
  ${Dm}
  uniform float uTime;
  uniform float uKind;
  uniform float uPulse;
  attribute float aAlong;
  attribute float aAngle;
  varying vec3 vWorldPosition;
  varying vec3 vNormal;
  varying float vAlong;
  varying float vAngle;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    // Voice threads hum: a soft travelling wobble, always on.
    if (uKind > 2.5 && uKind < 3.5) {
      vec3 up = normalize(world.xyz);
      world.xyz += up * (sin(aAlong * 4.2 - uTime * 9.0) * 0.011 + sin(aAlong * 9.0 + uTime * 15.0) * 0.005);
    }
    vec3 worldNormal = normalize(mat3(modelMatrix) * normal);
    // The light pulse swells the cord as it passes.
    if (uPulse >= 0.0) {
      float d = aAlong - uPulse;
      world.xyz += worldNormal * 0.032 * exp(-d * d * 2.2);
    }
    vWorldPosition = world.xyz;
    vNormal = worldNormal;
    vAlong = aAlong;
    vAngle = aAngle;
    ${Om}
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Bb=`
  ${km}
  uniform vec3 uColor;
  uniform vec3 uLightPosition;
  uniform vec3 uShadowTint;
  uniform float uTime;
  uniform float uKind;
  uniform float uPulse;
  uniform float uFlash;
  uniform float uClip;
  uniform float uReel;
  uniform float uSeed;
  varying vec3 vWorldPosition;
  varying vec3 vNormal;
  varying float vAlong;
  varying float vAngle;
  float hash11(float p) { return fract(sin(p * 127.1 + uSeed) * 43758.5453); }
  void main() {
    if (vAlong > uClip) discard;
    vec3 n = normalize(vNormal);
    if (!gl_FrontFacing) n = -n;
    vec3 toLight = normalize(uLightPosition - vWorldPosition);
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    float facing = clamp(dot(n, viewDir), 0.0, 1.0);
    float edge = 1.0 - facing;

    vec3 base = uColor;
    vec3 glow = vec3(0.0);
    float spec = 0.0;
    // Twisted stripe: a diagonal band winding once around every ~0.6 units.
    float flowing = (uKind > 0.5 && uKind < 1.5) ? uTime * 0.9 : 0.0;
    float twist = fract(vAngle + vAlong * 1.7 - flowing);
    float stripe = smoothstep(0.0, 0.07, twist) * (1.0 - smoothstep(0.24, 0.31, twist));

    if (uKind < 0.5) {
      // power: warm cord, occasional sparks racing along it
      base = mix(base, mix(base, vec3(1.0), 0.36), stripe);
      float sp = vAlong * 0.5 - uTime * 2.4;
      float cell = floor(sp);
      float f = fract(sp);
      float on = step(0.8, hash11(cell));
      float spark = on * smoothstep(0.0, 0.04, f) * (1.0 - smoothstep(0.05, 0.26, f));
      glow += vec3(1.0, 0.93, 0.55) * spark * 1.6;
    } else if (uKind < 1.5) {
      // water: translucent-looking hose, deep edges, light core, flowing bubbles
      vec3 deep = uColor * 0.58;
      vec3 light = mix(uColor, vec3(0.84, 0.97, 1.0), 0.62);
      base = mix(light, deep, smoothstep(0.1, 0.95, edge));
      base = mix(base, vec3(0.9, 0.99, 1.0), stripe * 0.5);
      float flow = fract(vAlong * 0.75 - uTime * 0.8);
      float band = smoothstep(0.0, 0.08, flow) * (1.0 - smoothstep(0.08, 0.42, flow));
      base = mix(base, light * 1.06, band * (1.0 - edge) * 0.55);
      vec3 h = normalize(toLight + viewDir);
      spec = smoothstep(0.94, 0.975, dot(n, h)) * 0.6;
    } else if (uKind < 2.5) {
      // lights: coral cord with a warm ribbon
      base = mix(base, mix(base, vec3(1.0, 0.92, 0.6), 0.5), stripe);
    } else if (uKind < 3.5) {
      // voice: red cord, soft pulses of sound travelling toward the far end
      base = mix(base, mix(base, vec3(1.0, 0.8, 0.82), 0.4), stripe);
      float rip = fract(vAlong * 0.4 - uTime * 0.75);
      float ring = smoothstep(0.0, 0.04, rip) * (1.0 - smoothstep(0.04, 0.17, rip));
      glow += vec3(1.0, 0.55, 0.6) * ring * 0.38;
    } else {
      // root: green cord with darker twist and little lighter knots
      base = mix(base, base * 0.68, stripe);
      float knot = step(0.9, fract(vAlong * 1.9)) * smoothstep(0.45, 0.0, abs(vAngle - 0.5));
      base = mix(base, mix(base, vec3(1.0), 0.28), knot);
    }

    float diffuse = dot(n, toLight);
    float lit = smoothstep(-0.02, 0.06, diffuse) * sunShadow();
    float skyFill = 0.5 + 0.5 * dot(n, normalize(vWorldPosition));
    vec3 shade = base * mix(uShadowTint * 0.82, uShadowTint, skyFill);
    vec3 color = mix(shade, base, lit);
    color += base * 0.1 + glow + vec3(spec);

    if (uPulse >= 0.0) {
      float dd = vAlong - uPulse;
      float core = exp(-dd * dd * 2.4);
      float trail = dd < 0.0 ? exp(dd * 0.7) * 0.6 : 0.0;
      vec3 hot = mix(uColor * 1.5, vec3(1.0, 0.97, 0.88), core);
      color += hot * (core * 2.4 + trail * 0.9);
    }
    color += uColor * uFlash * 0.5;
    float zip = exp(-(uClip - vAlong) * (uClip - vAlong) * 5.0) * uReel;
    color = mix(color, vec3(1.0, 0.98, 0.9), clamp(zip, 0.0, 1.0) * 0.85);
    gl_FragColor = vec4(color, 1.0);
  }
`;function Vb(e,t=0){let n=new q(dm[e]),r=new Co({name:`UnspoolThread:${e}`,uniforms:{...bo.clone(Y.lights),...jm,uTime:Lb,uColor:{value:n},uKind:{value:Rb[e]},uPulse:{value:-1},uFlash:{value:0},uClip:{value:1e5},uReel:{value:0},uSeed:{value:t}},vertexShader:zb,fragmentShader:Bb,lights:!0});return r.color=n,r.userData.planetShadowReceiver=!0,r.userData.castShadow=!1,r}var Hb=`
  uniform float uTime;
  uniform float uHeight;
  attribute float aLevel;
  attribute float aPhase;
  varying float vY;
  varying float vLevel;
  varying vec3 vTint;
  varying float vPhase;
  void main() {
    vec4 local = instanceMatrix * vec4(position, 1.0);
    vY = clamp(position.y / uHeight, 0.0, 1.0);
    vLevel = aLevel;
    vPhase = aPhase;
    vTint = instanceColor;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * local;
  }
`,Ub=`
  uniform float uTime;
  varying float vY;
  varying float vLevel;
  varying vec3 vTint;
  varying float vPhase;
  void main() {
    float fade = (1.0 - vY);
    fade *= fade;
    float shimmer = 0.82 + 0.18 * sin(vY * 9.0 - uTime * 3.2 + vPhase);
    gl_FragColor = vec4(mix(vTint, vec3(1.0), 0.25), fade * vLevel * shimmer * 0.5);
  }
`;function Wb(e){let t=new Co({name:`UnspoolSocketBeam`,uniforms:{uTime:Lb,uHeight:{value:e}},vertexShader:Hb,fragmentShader:Ub,transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:204,blendDst:205,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201});return t.userData.noOutline=!0,t}var Gb=.046,Kb=.22,qb=.12,Jb=.9,Yb=class{capacity;spacing;points;count=0;length=0;scratch=new Float32Array(3);constructor(e,t=Kb){this.capacity=e,this.spacing=t,this.points=new Float32Array((Math.ceil(e/t)+32)*3)}get full(){return this.length>=this.capacity-1e-4}get remaining(){return Math.max(0,1-this.length/this.capacity)}begin(e,t,n){this.count=1,this.length=0,this.points[0]=e,this.points[1]=t,this.points[2]=n}clear(){this.count=0,this.length=0}lastX(){return this.points[(this.count-1)*3]}lastY(){return this.points[(this.count-1)*3+1]}lastZ(){return this.points[(this.count-1)*3+2]}push(e,t,n){if(this.count*3+3>this.points.length)return!1;let r=this.count*3,i=this.points[r-3],a=this.points[r-2],o=this.points[r-1],s=Math.hypot(e-i,t-a,n-o),c=this.capacity-this.length;if(s>c){let l=s>1e-9?Math.max(0,c)/s:0;return this.points[r]=i+(e-i)*l,this.points[r+1]=a+(t-a)*l,this.points[r+2]=o+(n-o)*l,this.length=this.capacity,this.count++,!1}return this.points[r]=e,this.points[r+1]=t,this.points[r+2]=n,this.length+=s,this.count++,!0}ready(e,t,n){return this.count===0||this.full?!1:Math.hypot(e-this.lastX(),t-this.lastY(),n-this.lastZ())>=this.spacing}record(e,t,n,r){if(this.count===0||this.full)return 0;let i=this.lastX(),a=this.lastY(),o=this.lastZ(),s=e-i,c=t-a,l=n-o,u=Math.hypot(s,c,l);if(u<this.spacing)return 0;let d=Math.max(1,Math.floor(u/this.spacing)),f=this.count;for(let e=1;e<=d;e++){let t=e/d;if(this.scratch[0]=i+s*t,this.scratch[1]=a+c*t,this.scratch[2]=o+l*t,e<d&&r&&u>.6&&r(t,u,this.scratch),!this.push(this.scratch[0],this.scratch[1],this.scratch[2]))break}return this.count-f}};function Xb(e,t,n=.012,r=1.2){if(t<=2)return Array.from({length:t*3},(t,n)=>e[n]);let i=new Uint8Array(t);i[0]=i[t-1]=1;let a=[0,t-1];for(;a.length;){let t=a.pop(),o=a.pop();if(t<=o+1)continue;let s=e[o*3],c=e[o*3+1],l=e[o*3+2],u=e[t*3],d=e[t*3+1],f=e[t*3+2],p=Math.hypot(u-s,d-c,f-l),m=-1,h=-1;for(let n=o+1;n<t;n++){let t=Zb(e[n*3],e[n*3+1],e[n*3+2],s,c,l,u,d,f);t>h&&(h=t,m=n)}h<=n&&p<=r||(h<=n&&(m=o+t>>1),i[m]=1,a.push(o,m,m,t))}let o=[];for(let n=0;n<t;n++)i[n]&&o.push(e[n*3],e[n*3+1],e[n*3+2]);return o}function Zb(e,t,n,r,i,a,o,s,c){let l=o-r,u=s-i,d=c-a,f=l*l+u*u+d*d,p=f>1e-12?((e-r)*l+(t-i)*u+(n-a)*d)/f:0;return p=Math.min(1,Math.max(0,p)),Math.hypot(e-(r+l*p),t-(i+u*p),n-(a+d*p))}function Qb(e){let t=Array(e.length);for(let n=0;n<e.length;n++)t[n]=Math.round(e[n]*100)/100+0;return t}var $b=()=>({ax:0,ay:0,az:0,bx:0,by:0,bz:0,m1x:0,m1y:0,m1z:0,m2x:0,m2y:0,m2z:0,len:0});function ex(e,t,n,r,i,a,o=0){let s=r*3,c=i*3,l=t[s],u=t[s+1],d=t[s+2],f=t[c],p=t[c+1],m=t[c+2];e.ax=l,e.ay=u,e.az=d,e.bx=f,e.by=p,e.bz=m;let h=f-l,g=p-u,_=m-d,v=Math.hypot(h,g,_);if(e.len=v,v<1e-7){e.m1x=e.m1y=e.m1z=e.m2x=e.m2y=e.m2z=0;return}let y=h/v,b=g/v,x=_/v,S=y,C=b,w=x;if(n>=0){let e=l-t[n*3],r=u-t[n*3+1],i=d-t[n*3+2],a=Math.hypot(e,r,i);a>1e-7&&(S+=e/a,C+=r/a,w+=i/a)}else if(o>0){let e=Math.hypot(l,u,d)||1;S-=l/e*o,C-=u/e*o,w-=d/e*o}let T=Math.hypot(S,C,w);if(T<1e-6&&(S=y,C=b,w=x,T=1),e.m1x=S/T*v,e.m1y=C/T*v,e.m1z=w/T*v,S=y,C=b,w=x,a>=0){let e=t[a*3]-f,n=t[a*3+1]-p,r=t[a*3+2]-m,i=Math.hypot(e,n,r);i>1e-7&&(S+=e/i,C+=n/i,w+=r/i)}T=Math.hypot(S,C,w),T<1e-6&&(S=y,C=b,w=x,T=1),e.m2x=S/T*v,e.m2y=C/T*v,e.m2z=w/T*v}function tx(e,t,n,r=0){let i=t*t,a=i*t,o=2*a-3*i+1,s=a-2*i+t,c=-2*a+3*i,l=a-i;n[r]=o*e.ax+s*e.m1x+c*e.bx+l*e.m2x,n[r+1]=o*e.ay+s*e.m1y+c*e.by+l*e.m2y,n[r+2]=o*e.az+s*e.m1z+c*e.bz+l*e.m2z}function nx(e,t,n,r,i,a){if(n<2){i[0]=e[0],i[1]=e[1],i[2]=e[2],a&&(a[0]=1,a[1]=0,a[2]=0);return}let o=0,s=n-1,c=Math.min(Math.max(r,0),t[s]);for(;s-o>1;){let e=o+s>>1;t[e]<=c?o=e:s=e}let l=t[s]-t[o],u=l>1e-9?(c-t[o])/l:0,d=e[o*3],f=e[o*3+1],p=e[o*3+2],m=e[s*3],h=e[s*3+1],g=e[s*3+2];if(i[0]=d+(m-d)*u,i[1]=f+(h-f)*u,i[2]=p+(g-p)*u,a){let e=Math.hypot(m-d,h-f,g-p)||1;a[0]=(m-d)/e,a[1]=(h-f)/e,a[2]=(g-p)/e}}function rx(e,t,n){if(n)return 0;let r=Math.min(1,Math.max(0,t/.12));return Math.min(1.1,e*.22*r*r)}function ix(e,t,n,r,i,a,o,s,c,l=.7,u=1.5){let d=e-r,f=t-i,p=n-a,m=Math.hypot(d,f,p);if(m<=l)return 1;let h=Math.hypot(e,t,n)||1,g=e/h,_=t/h,v=n/h,y=d*g+f*_+p*v,b=d-g*y,x=f-_*y,S=p-v*y,C=Math.hypot(b,x,S);if(C<1e-4)return 1;let w=(o*b+s*x+c*S)/C;return w<=0?1:1-ax(l,u,m)*ax(.05,.4,w)}function ax(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function ox(e,t=12){return Math.min(3,Math.max(1,e/t))}function sx(e){return Math.min(1,Math.max(.6,.45+e/70))}var cx=e=>1-(1-Math.min(1,Math.max(0,e)))**3,lx=e=>{let t=Math.min(1,Math.max(0,e))-1;return 1+2.4*t*t*t+1.4*t*t},ux=7,dx=Array.from({length:ux},(e,t)=>Math.cos(t/6*Math.PI*2)),fx=Array.from({length:ux},(e,t)=>Math.sin(t/6*Math.PI*2)),px=.9,mx={power:.036,water:.043,lights:.036,voice:.034,root:.038},hx=class{kind;mesh;material;geometry=new sr;rings=0;committed=0;committedSegments=0;written=0;radius;centers=new Float32Array(1920);along=new Float32Array(640);frames=new Float32Array(1920);position=new Float32Array(640*ux*3);normal=new Float32Array(640*ux*3);alongAttribute=new Float32Array(640*ux);positionAttribute;normalAttribute;alongBuffer;seg=$b();segLive=$b();tmp=new Float32Array(3);tail=new Float32Array(12);constructor(e,t){this.kind=e,this.radius=mx[e],this.material=Vb(e,t);let n=new Float32Array(640*ux);for(let e=0;e<640;e++)for(let t=0;t<ux;t++)n[e*ux+t]=t/6;let r=new Uint16Array(23004),i=0;for(let e=0;e<639;e++)for(let t=0;t<6;t++){let n=e*ux+t,a=n+1,o=n+ux,s=o+1;r[i++]=n,r[i++]=a,r[i++]=o,r[i++]=a,r[i++]=s,r[i++]=o}this.positionAttribute=new J(this.position,3).setUsage(He),this.normalAttribute=new J(this.normal,3).setUsage(He),this.alongBuffer=new J(this.alongAttribute,1).setUsage(He),this.geometry.setAttribute(`position`,this.positionAttribute),this.geometry.setAttribute(`normal`,this.normalAttribute),this.geometry.setAttribute(`aAlong`,this.alongBuffer),this.geometry.setAttribute(`aAngle`,new J(n,1)),this.geometry.setIndex(new J(r,1)),this.geometry.setDrawRange(0,0),this.mesh=new jr(this.geometry,this.material),this.mesh.name=`Thread:${e}`,this.mesh.userData.ignoreDepthPrepass=!0,this.geometry.boundingSphere=new $n}get length(){return this.rings>0?this.along[this.rings-1]:0}clear(){this.rings=this.committed=this.committedSegments=this.written=0,this.geometry.setDrawRange(0,0),this.updateBounds();let e=this.material.uniforms;e.uPulse.value=-1,e.uFlash.value=0,e.uClip.value=1e5,e.uReel.value=0}pushCenter(e,t,n){if(this.rings>=640)return;let r=this.rings++;this.centers[r*3]=e,this.centers[r*3+1]=t,this.centers[r*3+2]=n,this.along[r]=r===0?0:this.along[r-1]+Math.hypot(e-this.centers[r*3-3],t-this.centers[r*3-2],n-this.centers[r*3-1])}emitSegment(e,t,n,r,i,a){let o=this.seg;ex(o,e,t,n,r,i,px);let s=Math.max(1,Math.ceil(o.len/qb)),c=a?s:s-1;for(let e=0;e<=c;e++)tx(o,e/s,this.tmp),this.pushCenter(this.tmp[0],this.tmp[1],this.tmp[2])}commit(e,t){for(this.rings=this.committed;this.committedSegments+2<=t-1;){let t=this.committedSegments;this.emitSegment(e,t>0?t-1:-1,t,t+1,t+2,!1),this.committedSegments++}this.committed=this.rings}setTail(e,t,n,r,i,a,o,s){this.rings=this.committed;let c=t-1,l=this.tail,u=c>=2,d=c>=1;if(u)for(let t=0;t<3;t++)l[t]=e[(c-2)*3+t];if(d)for(let t=0;t<3;t++)l[3+t]=e[(c-1)*3+t];for(let t=0;t<3;t++)l[6+t]=e[c*3+t];l[9]=n,l[10]=r,l[11]=i,d&&this.emitSegment(l,u?0:-1,1,2,3,!1);let f=this.segLive;ex(f,l,d?1:-1,2,3,-1,px);let p=f.len,m=Math.min(70,Math.max(2,Math.ceil(p/.1))),h=0,g=0,_=0,v=0,y=0,b=0;if(p>1e-5&&(a>1e-4||o>1e-5)){let e=(l[6]+l[9])*.5,t=(l[7]+l[10])*.5,n=(l[8]+l[11])*.5,r=Math.hypot(e,t,n)||1,i=e/r,o=t/r,s=n/r,c=(l[9]-l[6])/p,u=(l[10]-l[7])/p,d=(l[11]-l[8])/p,f=c*i+u*o+d*s;h=-i+c*f,g=-o+u*f,_=-s+d*f;let m=Math.hypot(h,g,_);if(m>1e-5){let e=a*(1-.6*Math.abs(f))/m;h*=e,g*=e,_*=e}else h=g=_=0;v=u*s-d*o,y=d*i-c*s,b=c*o-u*i;let x=Math.hypot(v,y,b);x>1e-5?(v/=x,y/=x,b/=x):v=y=b=0}for(let e=0;e<=m;e++){let t=e/m;tx(f,t,this.tmp);let n=4*t*(1-t),r=this.tmp[0],i=this.tmp[1],a=this.tmp[2];if(n>0&&(r+=h*n,i+=g*n,a+=_*n,o>0)){let e=Math.sin(s*61+t*27)*o*n,c=Math.cos(s*47+t*19)*o*.6*n,l=Math.hypot(r,i,a)||1;r+=v*e+r/l*c,i+=y*e+i/l*c,a+=b*e+a/l*c}this.pushCenter(r,i,a)}this.flush()}settle(e,t){if(this.rings=0,this.committed=0,this.committedSegments=0,this.written=0,t>=2)for(let n=0;n<t-1;n++)this.emitSegment(e,n>0?n-1:-1,n,n+1,n+2<t?n+2:-1,n===t-2);this.committed=this.rings,this.committedSegments=Math.max(0,t-1),this.flush(!0),this.written=this.rings}flush(e=!1){let t=this.rings,n=e?0:Math.max(0,Math.min(this.written,t));this.writeRings(n,t),this.written=Math.max(this.written,Math.max(0,this.committed-1)),this.geometry.setDrawRange(0,t>=2?(t-1)*6*6:0),this.upload(n,t,e),this.updateBounds()}updateBounds(){let e=this.centers,t=1/0,n=1/0,r=1/0,i=-1/0,a=-1/0,o=-1/0;for(let s=0;s<this.rings;s++){let c=e[s*3],l=e[s*3+1],u=e[s*3+2];c<t&&(t=c),c>i&&(i=c),l<n&&(n=l),l>a&&(a=l),u<r&&(r=u),u>o&&(o=u)}let s=this.geometry.boundingSphere;this.rings===0?(s.center.set(0,0,0),s.radius=0):(s.center.set((t+i)/2,(n+a)/2,(r+o)/2),s.radius=Math.hypot(i-t,a-n,o-r)/2+.25)}writeRings(e,t){let n=this.centers,r=this.frames,i=this.radius,a=1,o=0,s=0;for(let c=e;c<t;c++){let e=c>0?c-1:c,l=c<t-1?c+1:c,u=n[l*3]-n[e*3],d=n[l*3+1]-n[e*3+1],f=n[l*3+2]-n[e*3+2],p=Math.hypot(u,d,f);p<1e-7&&(u=a,d=o,f=s,p=1),a=u/p,o=d/p,s=f/p;let m,h,g;if(c===0){let e=Math.hypot(n[0],n[1],n[2])||1;m=n[0]/e,h=n[1]/e,g=n[2]/e}else m=r[c*3-3],h=r[c*3-2],g=r[c*3-1];let _=m*a+h*o+g*s,v=m-a*_,y=h-o*_,b=g-s*_,x=Math.hypot(v,y,b);if(x<1e-6){v=+(Math.abs(a)<.8),y=+!v,b=0;let e=v*a+y*o;v-=a*e,y-=o*e,b-=s*e,x=Math.hypot(v,y,b)||1}v/=x,y/=x,b/=x,r[c*3]=v,r[c*3+1]=y,r[c*3+2]=b;let S=o*b-s*y,C=s*v-a*b,w=a*y-o*v,T=n[c*3],E=n[c*3+1],D=n[c*3+2],O=this.along[c];for(let e=0;e<ux;e++){let t=v*dx[e]+S*fx[e],n=y*dx[e]+C*fx[e],r=b*dx[e]+w*fx[e],a=(c*ux+e)*3;this.position[a]=T+t*i,this.position[a+1]=E+n*i,this.position[a+2]=D+r*i,this.normal[a]=t,this.normal[a+1]=n,this.normal[a+2]=r,this.alongAttribute[c*ux+e]=O}}}upload(e,t,n){let r=[[this.positionAttribute,3],[this.normalAttribute,3],[this.alongBuffer,1]];for(let[i,a]of r)n||i.updateRanges.length>6?(i.clearUpdateRanges(),i.needsUpdate=!0):(i.addUpdateRange(e*ux*a,Math.max(0,t-e)*ux*a),i.needsUpdate=!0)}pointAt(e,t,n){nx(this.centers,this.along,this.rings,e,t,n)}};function gx(e,t=!1){e.transparent=!0,e.depthWrite=!1,e.blending=5,e.blendEquation=100,e.blendSrc=204,e.blendDst=t?201:205,e.blendSrcAlpha=200,e.blendDstAlpha=201}var _x={uTime:xm.uTime,uDusk:jm.uDusk,uLife:xm.uGlobalLife,uPlayer:{value:new W},uPlayerUp:{value:new W(0,1,0)},uPixelHeight:{value:800}},vx={...xm,uLightPosition:jm.uLightPosition,uShadowTint:jm.uShadowTint,uPaper:jm.uPaper,uFringe:jm.uFringe};function yx(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function bx(e,t=new W,n=new W){let r=Math.abs(e.y)<.9?new W(0,1,0):new W(1,0,0);return t.crossVectors(r,e).normalize(),n.crossVectors(e,t).normalize(),[t,n]}function xx(e,t={}){e.frustumCulled=!1,e.userData.ignoreDepthPrepass=!0,e.userData.noShadowCast=!0,e.castShadow=!1,e.receiveShadow=!1,t.outline||(e.userData.noOutline=!0)}var Sx=`
  uniform vec3 uLightPosition, uShadowTint, uPaper, uFringe, uPlayer, uPlayerUp;
  uniform float uDusk, uTime, uLife, uPixelHeight;
`,Cx=[`#ff8a5c`,`#f5a9c0`,`#ffd24a`,`#8fd0ff`,`#ffffff`,`#c9a6ff`,`#e8505b`];function wx(e,t=11){let n=yx(t),r=e.reduce((e,t)=>e+t.count,0),i={count:r,home:new Float32Array(r*3),up:new Float32Array(r*3),e1:new Float32Array(r*3),e2:new Float32Array(r*3),params:new Float32Array(r*4),colorA:new Float32Array(r*3),colorB:new Float32Array(r*3)},a=0;for(let t of e){let e=t.ground.clone().normalize(),[r,o]=bx(e);for(let s=0;s<t.count;s++,a++){let s=n()*Math.PI*2,c=Math.sqrt(n())*t.radius*.9,l=t.ground.clone().addScaledVector(r,Math.cos(s)*c).addScaledVector(o,Math.sin(s)*c);l.setLength(t.ground.length());let u=new q(Cx[Math.floor(n()*Cx.length)]),d=new q(Cx[Math.floor(n()*Cx.length)]);i.home.set([l.x,l.y,l.z],a*3),i.up.set([e.x,e.y,e.z],a*3),i.e1.set([r.x,r.y,r.z],a*3),i.e2.set([o.x,o.y,o.z],a*3),i.params.set([t.radius*(.55+n()*.45),t.altitude[0]+n()*(t.altitude[1]-t.altitude[0]),.7+n()*.6,n()],a*4),i.colorA.set([u.r,u.g,u.b],a*3),i.colorB.set([d.r,d.g,d.b],a*3)}}return i}function Tx(){let e=[],t=[],n=[],r=.3,i=.3,a=(r,i)=>{let a=e.length/3;r.forEach(t=>e.push(...t)),i.forEach(e=>t.push(...e)),n.push(a,a+1,a+2,a,a+2,a+3)};for(let e of[-1,1])a([[0,0,i*.5],[e*r,0,i*.5],[e*r,0,-.15],[0,0,-.15]],[[0,0],[1,0],[1,1],[0,1]]);a([[-.02,0,.17],[.02,0,.17],[.02,0,-.17],[-.02,0,-.17]],[[-1,0],[-1,0],[-1,1],[-1,1]]);let o=new ls;return o.setAttribute(`position`,new J(new Float32Array(e),3)),o.setAttribute(`uv`,new J(new Float32Array(t),2)),o.setIndex(n),o}var Ex=`
  ${Em}
  ${Sx}
  attribute vec3 aHome, aUp, aE1, aE2, aColorA, aColorB;
  attribute vec4 aParams;
  varying vec2 vUv;
  varying vec3 vColorA;
  varying vec3 vColorB;
  varying vec3 vWorld;
  varying float vShade;
  vec3 flightPosition(float t) {
    float R = aParams.x, seed = aParams.w;
    vec3 around = aE1 * (sin(t * 0.9 + seed * 6.0) * R + sin(t * 2.3 + seed) * 0.22 * R)
      + aE2 * (cos(t * 0.7 + seed * 3.0) * R + cos(t * 1.9 + seed * 2.0) * 0.2 * R);
    float height = aParams.y + 0.35 * sin(t * 1.3 + seed * 5.0) + 0.07 * sin(t * 6.0 + seed);
    return aHome + aUp * height + around;
  }
  void main() {
    float t = uTime * aParams.z + aParams.w * 40.0;
    vec3 p0 = flightPosition(t);
    vec3 p1 = flightPosition(t + 0.12);
    vec3 forward = normalize(p1 - p0 + 1e-5);
    vec3 up = normalize(aUp - forward * dot(aUp, forward) + 1e-5);
    vec3 side = cross(up, forward);
    float vis = smoothstep(0.55, 0.95, revivalDetail(aHome).x);
    float flapRate = 8.0 + 3.0 * aParams.w;
    float flap = 0.5 + 0.5 * sin(uTime * flapRate + aParams.w * 20.0);
    float angle = 0.2 + 1.0 * flap;
    vec3 local = position * (0.6 + 0.5 * aParams.w) * vis;
    float x = local.x;
    local.x = x * cos(angle);
    local.y = abs(x) * sin(angle);
    vUv = uv;
    vColorA = aColorA;
    vColorB = aColorB;
    vShade = 0.75 + 0.25 * flap;
    vWorld = p0 + side * local.x + up * local.y + forward * local.z;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
  }
`,Dx=`
  ${Sx}
  varying vec2 vUv;
  varying vec3 vColorA;
  varying vec3 vColorB;
  varying vec3 vWorld;
  varying float vShade;
  float ellipse(vec2 p, vec2 center, vec2 radii) { return (length((p - center) / radii) - 1.0) * min(radii.x, radii.y); }
  void main() {
    vec3 ink = vec3(0.023, 0.025, 0.042);
    vec3 color = ink * 1.4;
    // (the body strip has uv.x = -1; wings continue below)
    if (vUv.x >= 0.0) {
      vec2 q = vUv;
      // front wing (large lobe) and hind wing, joined smoothly
      float d1 = ellipse(q, vec2(0.62, 0.3), vec2(0.46, 0.32));
      float d2 = ellipse(q, vec2(0.46, 0.74), vec2(0.36, 0.26));
      float k = 0.08;
      float h = clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0);
      float d = mix(d2, d1, h) - k * h * (1.0 - h);
      if (d > 0.0) discard;
      float edge = smoothstep(-0.04, -0.02, d);
      color = mix(vColorA, vColorB, smoothstep(0.2, 0.95, q.x));
      float spot = 1.0 - smoothstep(0.05, 0.075, length(q - vec2(0.72, 0.28)));
      spot += 1.0 - smoothstep(0.035, 0.055, length(q - vec2(0.5, 0.74)));
      color = mix(color, vec3(1.0, 0.98, 0.9), clamp(spot, 0.0, 1.0) * 0.9);
      color = mix(color, ink * 2.0, edge);
      float diffuse = dot(normalize(cameraPosition - vWorld), normalize(uLightPosition - vWorld));
      color *= vShade * mix(0.88, 1.0, smoothstep(-0.2, 0.5, diffuse));
      color *= mix(vec3(1.0), vec3(1.0, 0.84, 0.76), uDusk * 0.7);
    }
    gl_FragColor = vec4(color, 1.0);
  }
`;function Ox(e){let t=wx(e),n=Tx(),r=(e,t)=>new Fr(e,t);n.setAttribute(`aHome`,r(t.home,3)),n.setAttribute(`aUp`,r(t.up,3)),n.setAttribute(`aE1`,r(t.e1,3)),n.setAttribute(`aE2`,r(t.e2,3)),n.setAttribute(`aParams`,r(t.params,4)),n.setAttribute(`aColorA`,r(t.colorA,3)),n.setAttribute(`aColorB`,r(t.colorB,3)),n.instanceCount=t.count;let i=new jr(n,new Co({name:`UnspoolButterflies`,uniforms:{...vx,..._x},vertexShader:Ex,fragmentShader:Dx,side:2}));return i.name=`Butterflies`,xx(i,{outline:!0}),{mesh:i,count:t.count}}var kx=7.5,Ax=2.4,jx=()=>({uBurstA:{value:Array.from({length:6},()=>new Dt(0,0,0,-1))},uBurstB:{value:Array.from({length:6},()=>new Dt(0,1,0,0))},uBurstColor:{value:Array.from({length:6},()=>new W(1,1,1))},uBurstGround:{value:Array.from({length:6},()=>new W(0,14,0))}}),Mx=`
  uniform vec4 uBurstA[6];
  uniform vec4 uBurstB[6];
  uniform vec3 uBurstColor[6];
  uniform vec3 uBurstGround[6];
  void burstFrame(vec3 n, out vec3 t1, out vec3 t2) {
    vec3 reference = abs(n.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    t1 = normalize(cross(reference, n));
    t2 = cross(n, t1);
  }
`,Nx=`
  ${Sx}
  ${Mx}
  attribute vec4 aRand;
  attribute vec2 aSlot;      // x: burst slot, y: kind (0 rect, 1 star, 2 dot)
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vKind;
  varying float vFade;
  void main() {
    int slot = int(aSlot.x + 0.5);
    vec4 A = uBurstA[slot];
    float age = uTime - A.w;
    float life = 1.5 + aRand.w * 0.9;
    float on = step(0.0, A.w) * step(0.0, age) * step(age, life);
    vec3 n = normalize(uBurstB[slot].xyz);
    vec3 t1, t2;
    burstFrame(n, t1, t2);
    float angle = aRand.x * 6.2831853;
    float upward = 0.5 + 1.0 * aRand.y;
    float lateral = 0.35 + 0.9 * (1.0 - aRand.y * 0.5);
    vec3 direction = normalize(n * upward + (t1 * cos(angle) + t2 * sin(angle)) * lateral);
    float speed = 2.0 + 4.4 * fract(aRand.y * 7.3 + aRand.z * 3.1);
    float drag = 2.1;
    float travel = (1.0 - exp(-drag * age)) / drag;
    vec3 world = A.xyz + direction * speed * travel - n * (0.5 * 4.5 * age * age);
    float kind = aSlot.y;
    float size = kind < 0.5 ? 0.034 + 0.03 * aRand.z : (kind < 1.5 ? 0.06 + 0.06 * aRand.y : 0.028);
    float pop = smoothstep(0.0, 0.07, age);
    float fade = 1.0 - smoothstep(life * 0.65, life, age);
    float scale = size * pop * fade * on;
    vec4 view = viewMatrix * vec4(world, 1.0);
    float spin = aRand.z * 6.2831853 + age * (4.0 + aRand.x * 8.0);
    vec2 q = position.xy;
    if (kind < 0.5) q.x *= 0.12 + 0.88 * abs(cos(age * (4.0 + aRand.z * 5.0) + aRand.x * 9.0));
    vec2 rotated = vec2(cos(spin) * q.x - sin(spin) * q.y, sin(spin) * q.x + cos(spin) * q.y);
    view.xy += rotated * scale;
    gl_Position = projectionMatrix * view;
    if (on < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    float pick = fract(aRand.x * 13.7 + aRand.y * 5.1);
    vec3 base = uBurstColor[slot];
    vec3 color = base * (0.75 + 0.55 * aRand.z);
    if (pick > 0.55) color = mix(base, vec3(1.0), 0.78);
    if (pick > 0.8) color = vec3(1.0, 0.64, 0.19);
    if (kind > 0.5 && kind < 1.5) color = mix(color, vec3(1.0, 0.95, 0.7), 0.5);
    vColor = color;
    vUv = position.xy;
    vKind = kind;
    vFade = fade;
  }
`,Px=`
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vKind;
  varying float vFade;
  void main() {
    vec2 p = vUv;
    vec3 ink = vec3(0.023, 0.025, 0.042);
    float alpha;
    vec3 color = vColor;
    if (vKind < 0.5) {
      float d = max(abs(p.x), abs(p.y));
      alpha = 1.0 - smoothstep(0.82, 0.98, d);
      color = mix(color, ink * 2.0, smoothstep(0.62, 0.82, d) * 0.55);
    } else if (vKind < 1.5) {
      float s = pow(abs(p.x), 0.5) + pow(abs(p.y), 0.5);
      float glow = exp(-length(p) * 3.0) * 0.55;
      alpha = clamp((1.0 - smoothstep(0.8, 1.0, s)) + glow, 0.0, 1.0);
      color = mix(color, vec3(1.0), (1.0 - smoothstep(0.0, 0.7, s)) * 0.7);
    } else {
      float d = length(p);
      alpha = 1.0 - smoothstep(0.78, 0.98, d);
      color = mix(color, ink * 2.0, smoothstep(0.55, 0.8, d) * 0.5);
    }
    if (alpha < 0.02) discard;
    gl_FragColor = vec4(color, alpha * min(1.0, vFade * 3.0));
  }
`,Fx=`
  void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Ix=`
  ${Sx}
  ${Mx}
  uniform sampler2D tSceneDepth;
  uniform vec2 uResolution;
  uniform mat4 uCameraWorld;
  uniform mat4 uProjectionInverse;
  float ring(float radial, float age, float strength) {
    float t = clamp(age / 1.55, 0.0, 1.0);
    float r = ${kx.toFixed(2)} * (1.0 - pow(1.0 - t, 3.0));
    float width = mix(0.42, 0.1, t);
    float d = abs(radial - r);
    float band = 1.0 - smoothstep(width * 0.35, width, d);
    float core = 1.0 - smoothstep(0.0, width * 0.3, d);
    return (band * 0.8 + core * 0.5) * strength * (1.0 - smoothstep(0.35, 1.0, t)) * step(0.0, age);
  }
  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution;
    float depth = texture2D(tSceneDepth, uv).r;
    if (depth >= 0.9999) discard;
    vec4 view = uProjectionInverse * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    vec3 world = (uCameraWorld * (view / view.w)).xyz;
    vec3 direction = normalize(world);
    vec3 accumulated = vec3(0.0);
    float alpha = 0.0;
    for (int i = 0; i < 6; i++) {
      vec4 A = uBurstA[i];
      float age = uTime - A.w;
      if (A.w < 0.0 || age < 0.0 || age > ${Ax.toFixed(2)}) continue;
      vec3 ground = uBurstGround[i];
      float radial = acos(clamp(dot(direction, normalize(ground)), -1.0, 1.0)) * length(ground);
      float a = ring(radial, age, 1.0) + ring(radial, age - 0.2, 0.55);
      float t = clamp(age / 1.2, 0.0, 1.0);
      float front = ${kx.toFixed(2)} * (1.0 - pow(1.0 - clamp(age / 1.55, 0.0, 1.0), 3.0));
      float height = length(world) - length(ground);
      // the glow only washes the ground itself; the ring may climb a little up walls and legs
      a += (1.0 - smoothstep(0.0, max(front, 0.01), radial)) * 0.22 * (1.0 - t) * (1.0 - smoothstep(0.05, 0.35, height));
      a *= 1.0 - smoothstep(0.8, 3.0, height);
      vec3 color = mix(uBurstColor[i], vec3(1.0, 0.97, 0.88), clamp(a * 0.45, 0.0, 0.6));
      accumulated += color * a;
      alpha += a;
    }
    alpha = clamp(alpha, 0.0, 1.0);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(accumulated / max(alpha, 1e-3), alpha);
  }
`;function Lx(){let e={..._x,...jx()},t=new on;t.name=`ConnectionBurst`;let n=yx(31),r=new Float32Array(1440),i=new Float32Array(720);for(let e=0;e<360;e++){let t=Math.floor(e/60);for(let t=0;t<4;t++)r[e*4+t]=n();let a=n();i[e*2]=t,i[e*2+1]=a<.58?0:a<.85?1:2}let a=new ls;a.setAttribute(`position`,new J(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute(`aRand`,new Fr(r,4)),a.setAttribute(`aSlot`,new Fr(i,2)),a.instanceCount=360;let o=new Co({name:`UnspoolConfetti`,uniforms:e,vertexShader:Nx,fragmentShader:Px});gx(o);let s=new jr(a,o);s.name=`Confetti`,xx(s),s.renderOrder=20;let c=new sr;c.setAttribute(`position`,new J(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let l={...e,tSceneDepth:{value:null},uUseSceneDepth:{value:0},uResolution:{value:new U(1,1)},uCameraNear:{value:.1},uCameraFar:{value:200},uCameraWorld:{value:new K},uProjectionInverse:{value:new K}},u=new Co({name:`UnspoolBurstRingDecal`,uniforms:l,vertexShader:Fx,fragmentShader:Ix,depthTest:!1});gx(u);let d=new jr(c,u);d.name=`BurstRings`,xx(d),d.renderOrder=19,d.onBeforeRender=(e,t,n)=>{l.uCameraWorld.value.copy(n.matrixWorld),l.uProjectionInverse.value.copy(n.projectionMatrixInverse)},t.add(d,s),t.visible=!1;let f=0,p=new q;return{group:t,trigger(n,r,i,a){let o=f++%6,s=r.clone().normalize(),c=a??n.length();e.uBurstA.value[o].set(n.x,n.y,n.z,_x.uTime.value),e.uBurstB.value[o].set(s.x,s.y,s.z,.14),p.set(i),e.uBurstColor.value[o].set(p.r,p.g,p.b),e.uBurstGround.value[o].copy(s).multiplyScalar(c),t.visible=!0},update(){t.visible=this.active()>0},active(){let t=0;for(let n of e.uBurstA.value){let e=_x.uTime.value-n.w;n.w>=0&&e>=0&&e<2.4&&t++}return t}}}var Rx=9,zx=`
  ${Em}
  ${Sx}
  attribute vec4 aSeed;
  uniform float uGround;
  uniform float uMode;     // 0 = dust/pollen, 1 = fireflies
  varying float vAlpha;
  varying float vAlive;
  varying float vPulse;
  varying float vSeed;
  void main() {
    float t = uTime;
    float seed = aSeed.w;
    vec3 drift = vec3(sin(t * 0.21 + seed * 17.0), cos(t * 0.17 + seed * 9.0), sin(t * 0.19 + seed * 5.0)) * 0.55
      + vec3(0.12, -0.05, 0.08) * t * (0.4 + seed);
    if (uMode > 0.5) drift = vec3(sin(t * 0.35 + seed * 23.0), cos(t * 0.29 + seed * 11.0), sin(t * 0.31 + seed * 7.0)) * 0.9;
    vec3 lattice = aSeed.xyz * ${Rx.toFixed(1)} + drift;
    vec3 rel = mod(lattice - uPlayer + 0.5 * ${Rx.toFixed(1)}, ${Rx.toFixed(1)}) - 0.5 * ${Rx.toFixed(1)};
    vec3 direction = normalize(uPlayer + rel);
    float height = uMode > 0.5
      ? 0.25 + 1.6 * fract(seed * 7.13) + 0.25 * sin(t * 0.8 + seed * 31.0)
      : 0.15 + 3.0 * fract(seed * 5.31) + 0.2 * sin(t * 0.6 + seed * 13.0);
    vec3 world = direction * (uGround + height);
    float distanceToPlayer = length(world - uPlayer);
    vAlpha = 1.0 - smoothstep(2.2, 4.0, distanceToPlayer);
    vAlive = revivalDetail(world).x;
    vSeed = seed;
    vPulse = 1.0;
    float size = 0.018 + 0.016 * fract(seed * 3.7);
    if (uMode > 0.5) {
      float blink = sin(t * (1.4 + seed * 1.6) + seed * 50.0);
      vPulse = smoothstep(0.1, 0.95, blink);
      vAlpha *= smoothstep(0.2, 0.55, uDusk) * mix(0.0, 1.0, vPulse);
      size = 0.05 + 0.03 * fract(seed * 3.7);
    } else {
      vAlpha *= 0.35 + 0.65 * smoothstep(0.0, 0.2, vAlive) * (0.7 + 0.3 * sin(t * 1.7 + seed * 40.0));
    }
    vec4 view = viewMatrix * vec4(world, 1.0);
    gl_Position = projectionMatrix * view;
    gl_PointSize = clamp(uPixelHeight * 0.5 * projectionMatrix[1][1] * size / max(-view.z, 0.1), 1.5, 22.0);
  }
`,Bx=`
  ${Sx}
  uniform float uMode;
  varying float vAlpha;
  varying float vAlive;
  varying float vPulse;
  varying float vSeed;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p) * 2.0;
    float core = 1.0 - smoothstep(0.0, 1.0, r);
    vec3 color;
    float alpha;
    if (uMode > 0.5) {
      color = mix(vec3(0.62, 0.9, 0.18), vec3(1.0, 0.85, 0.3), fract(vSeed * 9.0));
      alpha = (core * core * 0.9 + (1.0 - smoothstep(0.0, 0.35, r)) * 0.5) * vAlpha;
    } else {
      vec3 dust = vec3(0.08, 0.085, 0.11);
      vec3 pollen = vec3(1.0, 0.86, 0.45);
      color = mix(dust, pollen, vAlive);
      float cross4 = max(1.0 - smoothstep(0.0, 0.14, abs(p.x)), 1.0 - smoothstep(0.0, 0.14, abs(p.y))) * (1.0 - smoothstep(0.3, 0.5, r * 0.5));
      alpha = (smoothstep(1.0, 0.45, r) * 0.9 + cross4 * 0.5 * vAlive) * vAlpha;
    }
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(color, alpha);
  }
`;function Vx(e,t){let n=yx(t),r=new Float32Array(e*4);for(let e=0;e<r.length;e++)r[e]=n();let i=new sr;return i.setAttribute(`position`,new J(new Float32Array(e*3),3)),i.setAttribute(`aSeed`,new J(r,4)),i}function Hx(e,t,n,r){let i=new Co({name:e,uniforms:{...vx,..._x,uGround:{value:14},uMode:{value:r}},vertexShader:zx,fragmentShader:Bx});gx(i,r===1);let a=new Pi(Vx(t,n),i);a.name=e,xx(a);let o=new U;return a.onBeforeRender=e=>{_x.uPixelHeight.value=e.getDrawingBufferSize(o).y},a}function Ux(e=150){return Hx(`PollenDust`,e,5,0)}function Wx(e=60){return Hx(`Fireflies`,e,9,1)}var Gx=[`zh`,`zh-Hant`,`en`,`ja`,`ko`],Kx=[{code:`zh`,tag:`zh-CN`,label:`简体中文`},{code:`zh-Hant`,tag:`zh-Hant`,label:`繁體中文`},{code:`en`,tag:`en`,label:`English`},{code:`ja`,tag:`ja`,label:`日本語`},{code:`ko`,tag:`ko`,label:`한국어`}],qx=e=>Gx.some(t=>t===e),Jx=e=>Kx.find(t=>t.code===e).tag,Yx=`unspool:language:v1`;function Xx(e,t){if(qx(e))return e;if(!t)return`zh`;let n=t.toLowerCase();return/^ja(?:-|$)/.test(n)?`ja`:/^ko(?:-|$)/.test(n)?`ko`:/^zh(?:-|$)/.test(n)?n.includes(`-hans`)?`zh`:n.includes(`-hant`)||/-(tw|hk|mo)(?:-|$)/.test(n)?`zh-Hant`:`zh`:`en`}var Zx=class{storage;language;listeners=new Set;constructor(e,t){this.storage=e;let n=null;try{n=e?.getItem(`unspool:language:v1`)??null}catch{}this.language=Xx(n,t)}get current(){return this.language}set(e){if(qx(e)){try{this.storage?.setItem(Yx,e)}catch{}if(this.language!==e){this.language=e;for(let t of this.listeners)t(e)}}}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}};function Qx(){try{return typeof localStorage>`u`?null:localStorage}catch{return null}}var $x=new Zx(Qx(),typeof window>`u`?void 0:navigator.language),eS=()=>$x.current,tS=e=>$x.set(e),nS=e=>$x.subscribe(e),rS={"name.wick":`维克`,"name.marlo":`玛洛`,"name.pim":`小皮`,"name.bram":`布拉姆`,"name.sprout":`小芽`,"name.sol":`苏奶奶`,"name.otto":`奥托`,"name.ike":`艾克`,"name.cat":`纽扣`,"district.harbor":`港口`,"district.workshop":`山坡工坊`,"district.oldstreet":`老街`,"district.grove":`大树`,"district.far":`背面的房子`,"socket.generator":`发电机`,"socket.lighthouse":`灯塔`,"socket.lighthouse_box":`灯塔电箱`,"socket.crane":`码头吊机`,"socket.spring":`泉眼`,"socket.waterwheel":`水车`,"socket.sluice":`水闸`,"socket.garden":`花田`,"socket.lamp_a":`东头灯柱`,"socket.lamp_b":`西头灯柱`,"socket.otto_window":`奥托的窗`,"socket.ike_window":`艾克的窗`,"socket.hub_harbor":`港口枢纽`,"socket.hub_workshop":`工坊枢纽`,"socket.hub_oldstreet":`老街枢纽`,"socket.root_harbor":`大树的根`,"socket.root_workshop":`大树的根`,"socket.root_oldstreet":`大树的根`,"conn.h1":`灯塔`,"conn.h2":`码头吊机`,"conn.w1":`水车`,"conn.w2":`花田`,"conn.o1":`老街灯串`,"conn.o2":`传声线`,"conn.fh":`港口之根`,"conn.fw":`工坊之根`,"conn.fo":`老街之根`,"obj.h1":`把发电机的线牵到灯塔`,"obj.h1.detail":`靠近栈桥边发光的发电机，拿起线头，走到灯塔底下接上。`,"obj.h2":`给码头吊机通上电`,"obj.h2.detail":`从灯塔墙上的电箱牵线到东边码头的吊机。`,"obj.explore":`去山坡工坊和西边的老街看看`,"obj.explore.detail":`工坊在东边的小山上，老街在西边。`,"obj.w1":`把山顶的泉水引到水车`,"obj.w1.detail":`泉眼在小山顶上，水车在工坊旁边。`,"obj.w2":`把水从水闸引到花田`,"obj.w2.detail":`水闸在水车下面，花田在东南边的梯田上。`,"obj.o1":`沿着老街挂起一串灯`,"obj.o1.detail":`从东头的灯柱出发，沿着街走到西头的灯柱。`,"obj.o2":`在两扇窗之间牵一根传声线`,"obj.o2.detail":`奥托和艾克的窗户隔着窄巷相对。`,"obj.roots":`把街区连到北边的大树（{count}/3）`,"obj.roots.detail":`完成的街区里，枢纽柱会亮起来。把它连到大树的根上。`,"obj.done":`第一章完成了，随意逛逛吧`,"obj.done.detail":`你的星球会一直保持这个样子。`,"prompt.talk":`交谈`,"prompt.pickup":`拿起线头`,"prompt.connect":`接上`,"prompt.reel":`收线`,"prompt.inactive":`这里还没有动静`,"prompt.mismatch":`这根线接不到这里`,"prompt.knock":`敲门`,"notice.taut":`线快用完了——收线重来，或者找条近路`,"notice.connected":`「{name}」接通了`,"notice.reeled":`线收回来了`,"notice.busy":`先把手上的线接好，或者收回来`,"wick.intro":`哟，背线轴的小家伙？好多年没见过了。|这颗星球最近太安静了。灯不亮，水不流，大家都关着门。|栈桥边有台发电机。拿起线头，把线牵到灯塔底下试试？`,"wick.waiting":`发电机在栈桥边，灯塔在岬角上。线会跟着你走。`,"wick.after_h1":`亮了！……咳，我是说，还行吧。|看，海上有船回来了。灯塔一亮，人就找得到家。`,"wick.after_h2":`山那边的工坊、西边的老街，好久没听到动静了。|去吧，这里有我看着。`,"wick.final":`整颗星球都亮了。我这把老骨头，还以为看不到这一天。`,"marlo.arrive":`好久没看到灯塔亮了，我差点以为港口没了。|可码头的吊机还停着，满船的鱼卸不下来。|电箱就在灯塔墙上，能帮我接到吊机吗？`,"marlo.after_h2":`动了动了！今晚有鱼汤喝。|听说山上的工坊停了很久，水车都不转了。`,"marlo.final":`给你留了一碗鱼汤。……好吧，是半碗。`,"pim.idle":`我的风筝线比你的长！|……好吧，可能没有。`,"pim.final":`从风筝那么高看下来，整颗星球像一个毛线球！`,"bram.before_w1":`泉水还在山顶冒着，就是没人把它引下来。|你那根线……能运水？|好吧。这颗星球上什么都可能。`,"bram.after_w1":`听听这声音！咕噜——咕噜——|下面的花田干了好久，小芽一直在等。水闸就在水车下面。`,"bram.final":`工坊又有活干了。我得先把那把锤子找出来。`,"sprout.before_w2":`花都睡着了。|它们只是渴了，对吧？`,"sprout.after_w2":`开了！全都开了！|老街那边的人，好像很久都没出门了。`,"sprout.final":`我给每朵花都取了名字。这一朵叫你。`,"sol.before_o1":`面摊一直开着，就是没人来。|路灯坏了以后，大家都不爱出门了。|从这头的灯柱牵到那头的灯柱，好不好？`,"sol.after_o1":`哎呀，热闹起来了！|就是奥托和艾克……两个老头子，几十年没说过话了。|他们的窗户隔着一条巷子，正对着。`,"sol.after_o2":`听说大树的根，连着整颗星球。|每个街区的枢纽柱亮了，就能连过去。`,"sol.final":`今天的面，大家都有份。`,"otto.before_o2":`艾克？不认识什么艾克。|……他身体还好吗？`,"ike.before_o2":`小时候，我们用两个罐头和一根线说话。|后来为了一盘棋吵翻了。|线早就断了。`,"phone.1":`……喂？`,"phone.2":`……那盘棋，是你赢了。`,"phone.3":`不，是你赢了。我偷偷挪了一个子。`,"phone.4":`我知道。`,"phone.5":`……明天来下一盘？`,"otto.after_o2":`明天下棋。他执白。`,"ike.after_o2":`这根线，这次可别断了。`,"cat.idle":`喵。`,"cat.final":`喵～（它看起来很满意。）`,"far.locked":`门锁着。里面好像有人。`,"final.1":`整颗星球，都被你牵起来了。`,"final.2":`……可是背面那栋房子，还没有亮。`,"chapter.title":`第一章 · 重新亮起来`,"chapter.end":`未完待续`,"postcard.title":`我的星球`,"postcard.save":`保存明信片`,"postcard.close":`继续漫游`},iS={"name.wick":`Wick`,"name.marlo":`Marlo`,"name.pim":`Pim`,"name.bram":`Bram`,"name.sprout":`Sprout`,"name.sol":`Nana Sol`,"name.otto":`Otto`,"name.ike":`Ike`,"name.cat":`Button`,"district.harbor":`Harbor`,"district.workshop":`Hillside Workshop`,"district.oldstreet":`Old Street`,"district.grove":`Great Tree`,"district.far":`The Far House`,"socket.generator":`Generator`,"socket.lighthouse":`Lighthouse`,"socket.lighthouse_box":`Lighthouse power box`,"socket.crane":`Dock crane`,"socket.spring":`Spring`,"socket.waterwheel":`Waterwheel`,"socket.sluice":`Sluice`,"socket.garden":`Flower terraces`,"socket.lamp_a":`East lamp post`,"socket.lamp_b":`West lamp post`,"socket.otto_window":`Otto’s window`,"socket.ike_window":`Ike’s window`,"socket.hub_harbor":`Harbor hub`,"socket.hub_workshop":`Workshop hub`,"socket.hub_oldstreet":`Old Street hub`,"socket.root_harbor":`Great Tree root`,"socket.root_workshop":`Great Tree root`,"socket.root_oldstreet":`Great Tree root`,"conn.h1":`Lighthouse`,"conn.h2":`Dock crane`,"conn.w1":`Waterwheel`,"conn.w2":`Flower terraces`,"conn.o1":`Street lights`,"conn.o2":`Speaking line`,"conn.fh":`Harbor root`,"conn.fw":`Workshop root`,"conn.fo":`Old Street root`,"obj.h1":`Run a line from the generator to the lighthouse`,"obj.h1.detail":`Pick up the thread at the glowing generator by the pier, then walk it to the lighthouse.`,"obj.h2":`Power the dock crane`,"obj.h2.detail":`Run a line from the box on the lighthouse wall to the crane on the east dock.`,"obj.explore":`Visit the hillside workshop and the old street`,"obj.explore.detail":`The workshop sits on the hill to the east. The old street lies to the west.`,"obj.w1":`Bring the hilltop spring down to the waterwheel`,"obj.w1.detail":`The spring is at the top of the hill. The waterwheel turns beside the workshop.`,"obj.w2":`Carry water from the sluice to the flower terraces`,"obj.w2.detail":`The sluice is just below the wheel. The terraces are to the southeast.`,"obj.o1":`String lights along the old street`,"obj.o1.detail":`Start at the east lamp post and walk the street to the west one.`,"obj.o2":`Run a speaking line between the two windows`,"obj.o2.detail":`Otto’s and Ike’s windows face each other across the alley.`,"obj.roots":`Connect the districts to the Great Tree ({count}/3)`,"obj.roots.detail":`A finished district lights up its hub post. Run it to one of the Great Tree’s roots.`,"obj.done":`Chapter One complete — wander freely`,"obj.done.detail":`Your planet will stay just the way you made it.`,"prompt.talk":`Talk`,"prompt.pickup":`Pick up thread`,"prompt.connect":`Connect`,"prompt.reel":`Reel in`,"prompt.inactive":`Nothing stirs here yet`,"prompt.mismatch":`This thread doesn’t go here`,"prompt.knock":`Knock`,"notice.taut":`Running out of thread — reel in, or find a shorter way`,"notice.connected":`{name} connected`,"notice.reeled":`Thread reeled back in`,"notice.busy":`Connect the thread you’re holding first, or reel it in`,"wick.intro":`Well now — a little one with a spool? Haven’t seen one in years.|This planet’s gone awfully quiet. Lamps out, water still, every door shut.|There’s a generator by the pier. Grab the thread and run it to the lighthouse, would you?`,"wick.waiting":`Generator’s by the pier, lighthouse is out on the cape. The thread follows wherever you walk.`,"wick.after_h1":`It’s lit! …Ahem. I mean — acceptable.|Look, a boat’s coming in. Light a lighthouse and people find their way home.`,"wick.after_h2":`Haven’t heard a peep from the workshop over the hill, or the old street out west.|Go on. I’ll keep an eye on things here.`,"wick.final":`The whole planet’s glowing. These old bones didn’t think they’d see it.`,"marlo.arrive":`Haven’t seen that light in ages. Thought the harbor was gone.|But the crane’s still dead, and I’ve got a boat full of fish.|The power box is on the lighthouse wall. Could you run a line to the crane?`,"marlo.after_h2":`She moves! Fish soup tonight.|Heard the workshop up the hill’s been still a long while. Even the waterwheel stopped.`,"marlo.final":`Saved you a bowl of fish soup. …Fine, half a bowl.`,"pim.idle":`My kite string’s longer than yours!|…Okay, maybe not.`,"pim.final":`From way up by my kite, the whole planet looks like a ball of yarn!`,"bram.before_w1":`Spring’s still bubbling on the hilltop. Nobody’s brought it down.|That thread of yours… carries water?|Fine. Stranger things have happened on this planet.`,"bram.after_w1":`Listen to that! Glug — glug — glug!|The flower terraces down there have been dry for ages. Sprout’s been waiting. The sluice is right below the wheel.`,"bram.final":`Workshop’s got work again. First I need to find my hammer.`,"sprout.before_w2":`The flowers are all asleep.|They’re just thirsty… right?`,"sprout.after_w2":`They’re open! Every single one!|I don’t think the people on the old street have been outside in a long time.`,"sprout.final":`I’ve named every flower. This one’s named after you.`,"sol.before_o1":`My noodle stall’s been open the whole time. Nobody comes.|Once the street lamps went out, folks stopped going out.|Could you string a line from the lamp at this end to the one at the far end?`,"sol.after_o1":`Oh my, it’s lively again!|Except Otto and Ike… those two old goats haven’t spoken in decades.|Their windows face each other across the alley.`,"sol.after_o2":`They say the Great Tree’s roots reach around the whole planet.|Once a district’s hub post lights up, you can run a line to it.`,"sol.final":`Noodles for everyone today.`,"otto.before_o2":`Ike? Never heard of an Ike.|…Is he keeping well?`,"ike.before_o2":`When we were boys, we talked through two tin cans and a string.|Then we fell out over a game of chess.|That string snapped a long time ago.`,"phone.1":`…Hello?`,"phone.2":`…You won that game, you know.`,"phone.3":`No. You did. I moved a piece when you weren’t looking.`,"phone.4":`I know.`,"phone.5":`…Another game tomorrow?`,"otto.after_o2":`Chess tomorrow. He gets white.`,"ike.after_o2":`Let’s not let this string snap.`,"cat.idle":`Mrow.`,"cat.final":`Mrrp. (It looks very pleased.)`,"far.locked":`The door is locked. Someone might be inside.`,"final.1":`You’ve stitched the whole planet together.`,"final.2":`…But one house on the far side is still dark.`,"chapter.title":`Chapter One · Lights Back On`,"chapter.end":`To be continued`,"postcard.title":`My planet`,"postcard.save":`Save postcard`,"postcard.close":`Keep wandering`},aS=[`otto`,`ike`,`otto`,`ike`,`otto`],oS={zh:rS,en:iS,"zh-Hant":{"name.wick":`維克`,"name.marlo":`瑪洛`,"name.pim":`小皮`,"name.bram":`布拉姆`,"name.sprout":`小芽`,"name.sol":`蘇奶奶`,"name.otto":`奧托`,"name.ike":`艾克`,"name.cat":`鈕扣`,"district.harbor":`港口`,"district.workshop":`山坡工坊`,"district.oldstreet":`老街`,"district.grove":`大樹`,"district.far":`背面的房子`,"socket.generator":`發電機`,"socket.lighthouse":`燈塔`,"socket.lighthouse_box":`燈塔電箱`,"socket.crane":`碼頭吊車`,"socket.spring":`泉眼`,"socket.waterwheel":`水車`,"socket.sluice":`水閘`,"socket.garden":`花田`,"socket.lamp_a":`東頭燈柱`,"socket.lamp_b":`西頭燈柱`,"socket.otto_window":`奧托的窗`,"socket.ike_window":`艾克的窗`,"socket.hub_harbor":`港口樞紐`,"socket.hub_workshop":`工坊樞紐`,"socket.hub_oldstreet":`老街樞紐`,"socket.root_harbor":`大樹的根`,"socket.root_workshop":`大樹的根`,"socket.root_oldstreet":`大樹的根`,"conn.h1":`燈塔`,"conn.h2":`碼頭吊車`,"conn.w1":`水車`,"conn.w2":`花田`,"conn.o1":`老街燈串`,"conn.o2":`傳聲線`,"conn.fh":`港口之根`,"conn.fw":`工坊之根`,"conn.fo":`老街之根`,"obj.h1":`把發電機的線牽到燈塔`,"obj.h1.detail":`靠近棧橋邊發光的發電機，拿起線頭，走到燈塔底下接上。`,"obj.h2":`幫碼頭吊車通上電`,"obj.h2.detail":`從燈塔牆上的電箱牽線到東邊碼頭的吊車。`,"obj.explore":`去山坡工坊和西邊的老街看看`,"obj.explore.detail":`工坊在東邊的小山上，老街在西邊。`,"obj.w1":`把山頂的泉水引到水車`,"obj.w1.detail":`泉眼在小山頂上，水車在工坊旁邊。`,"obj.w2":`把水從水閘引到花田`,"obj.w2.detail":`水閘在水車下面，花田在東南邊的梯田上。`,"obj.o1":`沿著老街掛起一串燈`,"obj.o1.detail":`從東頭的燈柱出發，沿著街走到西頭的燈柱。`,"obj.o2":`在兩扇窗之間牽一條傳聲線`,"obj.o2.detail":`奧托和艾克的窗戶隔著窄巷相對。`,"obj.roots":`把街區連到北邊的大樹（{count}/3）`,"obj.roots.detail":`完成的街區裡，樞紐柱會亮起來。把它連到大樹的根上。`,"obj.done":`第一章完成了，隨意逛逛吧`,"obj.done.detail":`你的星球會一直保持這個樣子。`,"prompt.talk":`交談`,"prompt.pickup":`拿起線頭`,"prompt.connect":`接上`,"prompt.reel":`收線`,"prompt.inactive":`這裡還沒有動靜`,"prompt.mismatch":`這條線接不到這裡`,"prompt.knock":`敲門`,"notice.taut":`線快用完了——收線重來，或是找條近路`,"notice.connected":`「{name}」接通了`,"notice.reeled":`線收回來了`,"notice.busy":`先把手上的線接好，或是收回來`,"wick.intro":`喲，背線軸的小傢伙？好多年沒見過了。|這顆星球最近太安靜了。燈不亮，水不流，大家都關著門。|棧橋邊有台發電機。拿起線頭，把線牽到燈塔底下試試？`,"wick.waiting":`發電機在棧橋邊，燈塔在岬角上。線會跟著你走。`,"wick.after_h1":`亮了！……咳，我是說，還行吧。|看，海上有船回來了。燈塔一亮，人就找得到家。`,"wick.after_h2":`山那邊的工坊、西邊的老街，好久沒聽到動靜了。|去吧，這裡有我看著。`,"wick.final":`整顆星球都亮了。我這把老骨頭，還以為看不到這一天。`,"marlo.arrive":`好久沒看到燈塔亮了，我差點以為港口沒了。|可碼頭的吊車還停著，滿船的魚卸不下來。|電箱就在燈塔牆上，能幫我接到吊車嗎？`,"marlo.after_h2":`動了動了！今晚有魚湯喝。|聽說山上的工坊停了很久，水車都不轉了。`,"marlo.final":`幫你留了一碗魚湯。……好吧，是半碗。`,"pim.idle":`我的風箏線比你的長！|……好啦，可能沒有。`,"pim.final":`從風箏那麼高看下來，整顆星球像一顆毛線球！`,"bram.before_w1":`泉水還在山頂冒著，就是沒人把它引下來。|你那條線……能運水？|好吧。這顆星球上什麼都有可能。`,"bram.after_w1":`聽聽這聲音！咕嚕——咕嚕——|下面的花田乾了好久，小芽一直在等。水閘就在水車下面。`,"bram.final":`工坊又有活兒幹了。我得先把那把鎚子找出來。`,"sprout.before_w2":`花都睡著了。|它們只是渴了，對吧？`,"sprout.after_w2":`開了！全都開了！|老街那邊的人，好像很久都沒出門了。`,"sprout.final":`我幫每朵花都取了名字。這一朵叫你。`,"sol.before_o1":`麵攤一直開著，就是沒人來。|路燈壞了以後，大家都不愛出門了。|從這頭的燈柱牽到那頭的燈柱，好不好？`,"sol.after_o1":`哎呀，熱鬧起來了！|就是奧托和艾克……兩個老頭子，幾十年沒說過話了。|他們的窗戶隔著一條巷子，正對著。`,"sol.after_o2":`聽說大樹的根，連著整顆星球。|每個街區的樞紐柱亮了，就能連過去。`,"sol.final":`今天的麵，大家都有份。`,"otto.before_o2":`艾克？不認識什麼艾克。|……他身體還好嗎？`,"ike.before_o2":`小時候，我們用兩個罐頭和一條線說話。|後來為了一盤棋吵翻了。|線早就斷了。`,"phone.1":`……喂？`,"phone.2":`……那盤棋，是你贏了。`,"phone.3":`不，是你贏了。我偷偷挪了一顆子。`,"phone.4":`我知道。`,"phone.5":`……明天來下一盤？`,"otto.after_o2":`明天下棋。他執白。`,"ike.after_o2":`這條線，這次可別斷了。`,"cat.idle":`喵。`,"cat.final":`喵～（牠看起來很滿意。）`,"far.locked":`門鎖著。裡面好像有人。`,"final.1":`整顆星球，都被你牽起來了。`,"final.2":`……可是背面那棟房子，還沒有亮。`,"chapter.title":`第一章 · 重新亮起來`,"chapter.end":`未完待續`,"postcard.title":`我的星球`,"postcard.save":`儲存明信片`,"postcard.close":`繼續漫遊`},ja:{"name.wick":`ウィック`,"name.marlo":`マーロ`,"name.pim":`ピム`,"name.bram":`ブラム`,"name.sprout":`スプラウト`,"name.sol":`ソルおばあちゃん`,"name.otto":`オットー`,"name.ike":`アイク`,"name.cat":`ボタン`,"district.harbor":`港`,"district.workshop":`丘の工房`,"district.oldstreet":`古い通り`,"district.grove":`大きな木`,"district.far":`裏側の家`,"socket.generator":`発電機`,"socket.lighthouse":`灯台`,"socket.lighthouse_box":`灯台の電気ボックス`,"socket.crane":`埠頭のクレーン`,"socket.spring":`泉`,"socket.waterwheel":`水車`,"socket.sluice":`水門`,"socket.garden":`花畑`,"socket.lamp_a":`東端の街灯`,"socket.lamp_b":`西端の街灯`,"socket.otto_window":`オットーの窓`,"socket.ike_window":`アイクの窓`,"socket.hub_harbor":`港のハブ`,"socket.hub_workshop":`工房のハブ`,"socket.hub_oldstreet":`古い通りのハブ`,"socket.root_harbor":`大きな木の根`,"socket.root_workshop":`大きな木の根`,"socket.root_oldstreet":`大きな木の根`,"conn.h1":`灯台`,"conn.h2":`埠頭のクレーン`,"conn.w1":`水車`,"conn.w2":`花畑`,"conn.o1":`通りの灯り`,"conn.o2":`糸電話`,"conn.fh":`港の根`,"conn.fw":`工房の根`,"conn.fo":`古い通りの根`,"obj.h1":`発電機の糸を灯台へつなぐ`,"obj.h1.detail":`桟橋のそばで光る発電機から糸の端を拾い、灯台の足もとまで歩いてつなぎましょう。`,"obj.h2":`埠頭のクレーンに電気を通す`,"obj.h2.detail":`灯台の壁の電気ボックスから、東の埠頭のクレーンまで糸をつなぎましょう。`,"obj.explore":`丘の工房と西の古い通りをのぞいてみる`,"obj.explore.detail":`工房は東の小さな丘の上、古い通りは西にあります。`,"obj.w1":`丘の上の泉の水を水車へ引く`,"obj.w1.detail":`泉は丘のてっぺん、水車は工房のとなりにあります。`,"obj.w2":`水門から花畑へ水を引く`,"obj.w2.detail":`水門は水車のすぐ下、花畑は南東の段々畑にあります。`,"obj.o1":`古い通りにずらりと灯りをともす`,"obj.o1.detail":`東端の街灯から出発して、通りを歩いて西端の街灯までつなぎましょう。`,"obj.o2":`ふたつの窓のあいだに糸電話をつなぐ`,"obj.o2.detail":`オットーの窓とアイクの窓は、細い路地をはさんで向かい合っています。`,"obj.roots":`街を北の大きな木へつなぐ（{count}/3）`,"obj.roots.detail":`仕上がった街では、ハブの柱に灯りがともります。それを大きな木の根までつなぎましょう。`,"obj.done":`第一章おしまい。のんびり歩きまわろう`,"obj.done.detail":`あなたの星は、このままずっとここにあります。`,"prompt.talk":`話す`,"prompt.pickup":`糸を拾う`,"prompt.connect":`つなぐ`,"prompt.reel":`巻き取る`,"prompt.inactive":`まだ何も起きない`,"prompt.mismatch":`この糸はここにはつなげない`,"prompt.knock":`ノックする`,"notice.taut":`糸が残りわずか——巻き取るか、近道を探そう`,"notice.connected":`「{name}」がつながった`,"notice.reeled":`糸を巻き取った`,"notice.busy":`持っている糸を先につなぐか、巻き取ろう`,"wick.intro":`おや、糸巻きを背負ったちびっ子か。何年ぶりに見ただろうな。|この星は、このところすっかり静かでね。灯りは消え、水は流れず、みんな戸を閉めきっている。|桟橋のそばに発電機がある。糸の端を拾って、灯台の下までつないでみてくれないか。`,"wick.waiting":`発電機は桟橋のそば、灯台は岬の上だ。糸は、歩いた道についてくるよ。`,"wick.after_h1":`ついた！……ゴホン。まあ、悪くないな。|ほら、海に船が戻ってきた。灯台が灯れば、人は帰り道を見つけられる。`,"wick.after_h2":`丘の向こうの工房も、西の古い通りも、長いこと物音ひとつしない。|行っておいで。ここは私が見ているよ。`,"wick.final":`星じゅうが光っている。この老いぼれ、この日が見られるとは思わなかったよ。`,"marlo.arrive":`灯台の光を見るのは久しぶりです。港がなくなったのかと思いましたよ。|でも埠頭のクレーンはまだ止まったままで、船いっぱいの魚が降ろせないんです。|電気ボックスは灯台の壁にあります。クレーンまで糸をつないでもらえますか？`,"marlo.after_h2":`動いた動いた！今夜は魚のスープですよ。|丘の上の工房も、ずいぶん止まったままだそうです。水車も回っていないとか。`,"marlo.final":`魚のスープ、取っておきましたよ。……はい、半分だけですけど。`,"pim.idle":`凧の糸なら、きみのより長いんだぞ！|……うそ、やっぱ負けてるかも。`,"pim.final":`凧の高さから見るとね、星ぜんぶが毛糸玉みたい！`,"bram.before_w1":`泉は山のてっぺんでずっと湧いてるのに、誰も下ろしてやらないんだ。|あんたのその糸……水も運べるのか？|まあいい。この星じゃ、何が起きても不思議じゃないさ。`,"bram.after_w1":`聞いてくれ、この音！ごぼ——ごぼ——|下の花畑は、ずっと乾いたままだった。スプラウトが待ってるぞ。水門は水車のすぐ下だ。`,"bram.final":`工房にまた仕事が来たぞ。まずは金槌を探さないとな。`,"sprout.before_w2":`お花は、みんな眠っています。|のどがかわいているだけ……ですよね？`,"sprout.after_w2":`咲きました！ぜんぶ咲きました！|古い通りの人たち、もうずっと外に出ていないみたいです。`,"sprout.final":`お花には、ぜんぶ名前をつけたんです。この子は、あなたの名前ですよ。`,"sol.before_o1":`うちの麺の屋台はずっと開けてるんだけどね、お客さんが来ないのよ。|街灯が消えてから、みんな出歩かなくなっちゃってねえ。|こっちの端の街灯から向こうの端の街灯まで、糸をつないでくれないかい？`,"sol.after_o1":`あらまあ、にぎやかになったこと！|ただね、オットーとアイクは……あの頑固者ふたり、何十年も口をきいてないのよ。|窓が路地をはさんで、ちょうど向かい合っているんだけどねえ。`,"sol.after_o2":`大きな木の根っこは、星じゅうにのびているんだって。|街のハブの柱に灯りがともったら、そこまでつなげるはずよ。`,"sol.final":`今日のお麺は、みんなの分があるからね。`,"otto.before_o2":`アイク？そんな名前のやつは知らん。|……元気にしてるのか。`,"ike.before_o2":`子どものころは、空き缶ふたつと一本の糸で話したもんだ。|それがチェスの一局でもめて、大げんかになってな。|糸は、とっくに切れちまったよ。`,"phone.1":`……もしもし？`,"phone.2":`……あの対局、君の勝ちだったよ。`,"phone.3":`いや、君の勝ちだ。見てない隙に、駒をひとつ動かした。`,"phone.4":`知ってた。`,"phone.5":`……明日、もう一局どうだ？`,"otto.after_o2":`明日はチェスだ。あいつが白だな。`,"ike.after_o2":`この糸、今度は切らすなよ。`,"cat.idle":`にゃあ。`,"cat.final":`にゃ〜。（とても満足そうだ。）`,"far.locked":`鍵がかかっている。中に誰かいるみたいだ。`,"final.1":`星ぜんぶが、あなたの糸でつながった。`,"final.2":`……でも、裏側のあの家は、まだ暗いまま。`,"chapter.title":`第一章・もういちど灯る`,"chapter.end":`つづく`,"postcard.title":`わたしの星`,"postcard.save":`ポストカードを保存`,"postcard.close":`散歩をつづける`},ko:{"name.wick":`윅`,"name.marlo":`말로`,"name.pim":`핌`,"name.bram":`브램`,"name.sprout":`스프라우트`,"name.sol":`솔 할머니`,"name.otto":`오토`,"name.ike":`아이크`,"name.cat":`버튼`,"district.harbor":`항구`,"district.workshop":`언덕 공방`,"district.oldstreet":`옛 거리`,"district.grove":`큰 나무`,"district.far":`뒷면의 집`,"socket.generator":`발전기`,"socket.lighthouse":`등대`,"socket.lighthouse_box":`등대 전기함`,"socket.crane":`부두 크레인`,"socket.spring":`샘`,"socket.waterwheel":`물레방아`,"socket.sluice":`수문`,"socket.garden":`꽃밭`,"socket.lamp_a":`동쪽 가로등`,"socket.lamp_b":`서쪽 가로등`,"socket.otto_window":`오토의 창문`,"socket.ike_window":`아이크의 창문`,"socket.hub_harbor":`항구 허브`,"socket.hub_workshop":`공방 허브`,"socket.hub_oldstreet":`옛 거리 허브`,"socket.root_harbor":`큰 나무의 뿌리`,"socket.root_workshop":`큰 나무의 뿌리`,"socket.root_oldstreet":`큰 나무의 뿌리`,"conn.h1":`등대`,"conn.h2":`부두 크레인`,"conn.w1":`물레방아`,"conn.w2":`꽃밭`,"conn.o1":`거리의 등불`,"conn.o2":`실전화`,"conn.fh":`항구의 뿌리`,"conn.fw":`공방의 뿌리`,"conn.fo":`옛 거리의 뿌리`,"obj.h1":`발전기의 실을 등대까지 잇기`,"obj.h1.detail":`부두 옆에서 빛나는 발전기에서 실 끝을 집어 들고, 등대 아래까지 걸어가 이어 주세요.`,"obj.h2":`부두 크레인에 전기 보내기`,"obj.h2.detail":`등대 벽의 전기함에서 동쪽 부두의 크레인까지 실을 이어 주세요.`,"obj.explore":`언덕 공방과 서쪽 옛 거리 둘러보기`,"obj.explore.detail":`공방은 동쪽 작은 언덕 위에, 옛 거리는 서쪽에 있어요.`,"obj.w1":`언덕 위 샘물을 물레방아로 끌어오기`,"obj.w1.detail":`샘은 언덕 꼭대기에, 물레방아는 공방 옆에 있어요.`,"obj.w2":`수문의 물을 꽃밭으로 끌어오기`,"obj.w2.detail":`수문은 물레방아 바로 아래에, 꽃밭은 남동쪽 계단밭에 있어요.`,"obj.o1":`옛 거리에 등불 줄 걸기`,"obj.o1.detail":`동쪽 끝 가로등에서 출발해 거리를 따라 서쪽 끝 가로등까지 걸어가요.`,"obj.o2":`두 창문 사이에 실전화 잇기`,"obj.o2.detail":`오토와 아이크의 창문은 좁은 골목을 사이에 두고 마주 보고 있어요.`,"obj.roots":`동네를 북쪽 큰 나무에 잇기 ({count}/3)`,"obj.roots.detail":`완성한 동네에서는 허브 기둥에 불이 들어와요. 그 기둥을 큰 나무의 뿌리까지 이어 주세요.`,"obj.done":`제1장 완료, 마음껏 거닐어 보세요`,"obj.done.detail":`당신의 별은 이 모습 그대로 계속 남아 있어요.`,"prompt.talk":`대화`,"prompt.pickup":`실 집기`,"prompt.connect":`연결`,"prompt.reel":`감기`,"prompt.inactive":`아직 아무 반응이 없어요`,"prompt.mismatch":`이 실은 여기에 이을 수 없어요`,"prompt.knock":`노크`,"notice.taut":`실이 얼마 안 남았어요——감아서 다시 하거나, 지름길을 찾아봐요`,"notice.connected":`{name} 연결 완료!`,"notice.reeled":`실을 다 감았어요`,"notice.busy":`들고 있는 실을 먼저 연결하거나 감아 주세요`,"wick.intro":`오, 커다란 실타래를 멘 꼬마로군? 몇 년 만에 보는지 모르겠네.|이 별이 요즘 너무 조용해. 불은 꺼지고, 물은 멈추고, 다들 문을 닫아걸었지.|부두 옆에 발전기가 있어. 실 끝을 집어서 등대 밑까지 이어 보지 않겠나?`,"wick.waiting":`발전기는 부두 옆, 등대는 곶 위에 있어. 실은 걷는 대로 따라올 거야.`,"wick.after_h1":`켜졌다! ……크흠. 뭐, 나쁘진 않구먼.|봐, 바다에 배가 돌아오고 있어. 등대가 켜지면 사람은 집을 찾아오는 법이지.`,"wick.after_h2":`언덕 너머 공방도, 서쪽 옛 거리도 한참 동안 기척이 없어.|가 보게. 여긴 내가 지키고 있을 테니.`,"wick.final":`별 전체가 빛나는구먼. 이 늙은 뼈가 이런 날을 볼 줄은 몰랐어.`,"marlo.arrive":`등대 불빛을 보는 게 얼마 만인지. 항구가 사라진 줄 알았어요.|그런데 부두 크레인이 아직 멈춰 있어서, 배 가득 실은 물고기를 못 내려요.|전기함은 등대 벽에 있어요. 크레인까지 실을 이어 줄 수 있을까요?`,"marlo.after_h2":`움직여요, 움직여! 오늘 밤엔 생선 수프예요.|언덕 위 공방도 오래 멈춰 있대요. 물레방아도 안 돌고요.`,"marlo.final":`생선 수프 한 그릇 남겨 놨어요. ……좋아요, 반 그릇.`,"pim.idle":`내 연줄이 네 실보다 길걸!|……아니다, 아닐지도.`,"pim.final":`연 높이에서 내려다보면 별 전체가 털실 뭉치 같아!`,"bram.before_w1":`샘물은 산꼭대기에서 계속 솟는데, 아무도 아래로 끌어 내려 주질 않아.|자네 그 실…… 물도 나르나?|뭐, 좋아. 이 별에선 무슨 일이든 일어날 수 있으니까.`,"bram.after_w1":`이 소리 좀 들어 봐! 콸콸—콸콸—|아래 꽃밭이 한참을 말라 있었지. 스프라우트가 계속 기다렸어. 수문은 물레방아 바로 아래야.`,"bram.final":`공방에 다시 일감이 들어왔어. 우선 망치부터 찾아야겠군.`,"sprout.before_w2":`꽃들이 다 잠들어 버렸어요.|목이 말라서 그런 거죠? 그렇죠?`,"sprout.after_w2":`피었어요! 전부 다 피었어요!|옛 거리 사람들, 아주 오랫동안 밖에 안 나온 것 같아요.`,"sprout.final":`꽃마다 이름을 붙여 줬어요. 이 꽃은 당신 이름이에요.`,"sol.before_o1":`국수 가게는 계속 열어 뒀는데, 손님이 통 안 오네.|가로등이 꺼지고 나서부터 다들 밖에 안 나오려고 해.|이쪽 끝 가로등에서 저쪽 끝 가로등까지 실을 좀 이어 주지 않겠니?`,"sol.after_o1":`어머나, 다시 북적북적하네!|근데 오토랑 아이크는…… 그 고집불통 영감 둘은 몇십 년째 말을 안 해.|창문이 골목을 사이에 두고 딱 마주 보고 있는데도 말이야.`,"sol.after_o2":`큰 나무 뿌리는 별 전체로 뻗어 있다더라.|동네마다 허브 기둥에 불이 들어오면, 거기까지 이을 수 있단다.`,"sol.final":`오늘은 국수, 모두 한 그릇씩 먹자꾸나.`,"otto.before_o2":`아이크? 그런 이름은 모르는데.|……그 친구, 건강은 괜찮은가?`,"ike.before_o2":`어릴 땐 깡통 두 개랑 실 하나로 이야기를 했지.|그러다 체스 한 판 때문에 크게 싸웠어.|실은 진작에 끊어졌고.`,"phone.1":`……여보세요?`,"phone.2":`……그때 그 판, 자네가 이겼어.`,"phone.3":`아니, 자네가 이긴 거야. 내가 몰래 말을 하나 옮겼거든.`,"phone.4":`알고 있었어.`,"phone.5":`……내일 한 판 더 둘까?`,"otto.after_o2":`내일 체스를 두기로 했어. 그 친구가 백이야.`,"ike.after_o2":`이번엔 이 실, 끊어지지 않게 하자고.`,"cat.idle":`야옹.`,"cat.final":`야옹~ (아주 만족스러운 얼굴이다.)`,"far.locked":`문이 잠겨 있다. 안에 누가 있는 것 같다.`,"final.1":`별 전체를 당신이 이어 놓았어요.`,"final.2":`……하지만 뒷면의 그 집만은 아직 어두워요.`,"chapter.title":`제1장 · 다시 켜지다`,"chapter.end":`계속됩니다`,"postcard.title":`나의 별`,"postcard.save":`엽서 저장`,"postcard.close":`계속 둘러보기`}};function sS(e,t={},n=eS()){return(oS[n][e]??iS[e]).replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??``))}function cS(e,t=eS()){return sS(e,{},t).split(`|`)}var lS={"zh-Hant":{ui:{startScreen:`開始畫面`,subtitle:`你走過的每一步，都會變成星球上的一根彩線。`,logoName:`毛線星球`,logoSub:`YARN PLANET`,prepare:`準備出發`,start:`開始旅程`,resume:`繼續旅程`,newJourney:`新的旅程`,waking:`正在展開這顆小星球…`,loadingProgress:`載入進度`,restart:`重新開始`,language:`語言`,retry:`重新載入`,notReady:`小星球還沒有準備好。`,saved:`已有進度`,pageProgress:`本頁進度，重新整理後可能遺失`,threadsConnected:`已接通 {count} / {total} 條線`,credits:`製作資訊`,creditsClose:`關閉製作資訊`,creditsTitle:`製作資訊`,creditsMadeBy:`製作：Maker Jackie`,creditsFollow:`抖音 · 小紅書 · B站 · 公眾號 · X 全網同名：Maker Jackie`,creditsOriginal:`所有美術、角色和故事都是原創，由程式碼生成。`,creditsAudio:`所有聲音都是即時合成的。`,creditsInspired:`靈感來自 abeto 的 Messenger 等小星球遊戲。`,sourceCode:`原始碼`,creditsSource:`原始碼以 MIT 授權在 GitHub 開源`,objective:`目前目標`,compass:`目標方向`,spool:`線軸`,spoolLeft:`線軸還剩 {percent}%`,reelHint:`收線`,reelTaut:`線繃緊了 · 收線`,touchJump:`跳躍`,touchInteract:`互動`,touchReel:`收線`,joystick:`拖曳搖桿走動`,hintMove:`走動`,hintJump:`跳`,hintRun:`快跑`,hintMenu:`選單`,hintJournal:`手冊`,dialogue:`人物對話`,dialogueClose:`暫時結束對話`,dialogueKeys:`Enter / E / 點擊繼續 · Esc 關閉`,continue:`繼續`,help:`操作說明`,helpOpen:`查看操作說明`,helpClose:`關閉說明`,helpTitle:`怎麼玩`,helpIntro:`揹著線軸走一走，線會鋪在你走過的路上。把線從源頭牽到需要它的地方，顏色就會漫開。`,helpMove:`走動`,helpJump:`跳躍`,helpRun:`快跑`,helpInteract:`交談 · 拿起線頭 · 接上`,helpReel:`收線`,helpOrbit:`轉動視角`,helpZoom:`拉近拉遠`,helpJournal:`連接手冊`,helpMenu:`設定 · 關閉視窗`,keyArrows:`/ 方向鍵`,keySpace:`空白鍵`,keyDrag:`拖曳滑鼠`,keyWheel:`滾輪`,helpTouch:`手機上：拖曳左下的搖桿走動，右下的按鈕用來跳躍、互動和收線。`,helpDone:`好，出發！`,settings:`設定`,settingsOpen:`開啟設定`,settingsClose:`關閉設定`,soundLabel:`聲音`,guidesLabel:`方向提示`,guidesDetail:`在目標卡片上顯示指南針。`,soundDetail:`音樂盒、海浪和風聲。`,languageLabel:`語言`,on:`開`,off:`關`,journalOpen:`開啟連接手冊`,journalShortcut:`連接手冊 · J`,journalClose:`關閉連接手冊`,journalTitle:`連接手冊`,journalCount:`已連接 {count} / {total}`,journalNote:`把線連起來，星球就會亮起來。進度會自動儲存。`,journalUnavailable:`瀏覽器無法儲存進度，重新整理或關閉本頁可能會遺失。`,statusLocked:`尚未解鎖`,statusAvailable:`可以開始`,statusDone:`已連接`,resetTitle:`重新開始？`,resetDetail:`這會清除星球上所有的線和進度，從頭開始。`,keepProgress:`保留我的星球`,chapterStats:`九條線都接上了，整顆星球亮了起來。`,makePostcard:`製作一張明信片`,wander:`繼續漫遊`,postcardOpen:`製作一張明信片`,postcardPreview:`明信片預覽`,postcardClose:`關閉明信片`,postcardSaved:`明信片已儲存。`,postcardShared:`明信片已分享。`,postcardFailed:`這次沒能儲存明信片，請再試一次。`,postcardPreparing:`正在沖洗照片…`},game:{pageTitle:`毛線星球 · Yarn Planet`,description:`揹著線團走過小星球，你走過的路會變成一根彩線。`,canvas:`毛線星球的小星球場景`,loadingExpand:`正在展開這顆小星球…`,loadingThread:`正在替線軸繞線…`,loadingPaint:`正在調顏料…`,ready:`小星球已經準備好了。`,saveUnavailable:`進度暫時無法儲存，請保持本頁開啟。`,invalidSave:`舊的進度讀取不出來，已從新的旅程開始。`,contextLost:`畫面暫時中斷了，重試後會回到你儲存的進度。`,contextLostNoSave:`畫面暫時中斷了，目前的瀏覽器無法儲存進度。`,loadError:`小星球沒能展開，請重試。`,farewell:`再會`}},ja:{ui:{startScreen:`タイトル画面`,subtitle:`歩いた一歩一歩が、星をめぐる色とりどりの糸になる。`,logoName:`毛糸の星`,logoSub:`YARN PLANET`,prepare:`準備中`,start:`はじめる`,resume:`つづきから`,newJourney:`新しい旅`,waking:`小さな星を広げています…`,loadingProgress:`読み込み状況`,restart:`最初からやり直す`,language:`言語`,retry:`再読み込み`,notReady:`小さな星の準備がまだできていません。`,saved:`保存された旅`,pageProgress:`このページ内だけの進行状況です。再読み込みすると消えることがあります`,threadsConnected:`{total}本中 {count}本つながった`,credits:`クレジット`,creditsClose:`クレジットを閉じる`,creditsTitle:`クレジット`,creditsMadeBy:`制作：Maker Jackie`,creditsFollow:`X（@maker_jackie）・Bilibili・小紅書・抖音・WeChat 公式アカウント：Maker Jackie`,creditsOriginal:`アート、キャラクター、物語はすべてオリジナルで、コードから生成しています。`,creditsAudio:`音はすべてその場で合成しています。`,creditsInspired:`abeto の Messenger のような、小さな星のゲームに刺激を受けました。`,sourceCode:`ソースコード`,creditsSource:`ソースコードは GitHub で公開しています（MIT ライセンス）`,objective:`今の目的`,compass:`目的地の方角`,spool:`糸巻き`,spoolLeft:`糸の残り {percent}%`,reelHint:`巻き取る`,reelTaut:`糸がピンと張った · 巻き取る`,touchJump:`ジャンプ`,touchInteract:`アクション`,touchReel:`巻き取る`,joystick:`スティックをドラッグして移動`,hintMove:`移動`,hintJump:`ジャンプ`,hintRun:`ダッシュ`,hintMenu:`メニュー`,hintJournal:`手帳`,dialogue:`会話`,dialogueClose:`会話をいったん閉じる`,dialogueKeys:`Enter / E / クリックで次へ · Esc で閉じる`,continue:`次へ`,help:`操作ガイド`,helpOpen:`操作ガイドを開く`,helpClose:`操作ガイドを閉じる`,helpTitle:`あそびかた`,helpIntro:`糸巻きを背負って歩くと、通った道に糸が敷かれます。糸の端を必要な場所まで運べば、色が広がっていきます。`,helpMove:`移動`,helpJump:`ジャンプ`,helpRun:`ダッシュ`,helpInteract:`話す · 糸を拾う · つなぐ`,helpReel:`巻き取る`,helpOrbit:`視点を回す`,helpZoom:`ズーム`,helpJournal:`つながり手帳`,helpMenu:`設定 · ウィンドウを閉じる`,keyArrows:`/ 矢印キー`,keySpace:`スペース`,keyDrag:`ドラッグ`,keyWheel:`ホイール`,helpTouch:`スマホでは、左下のスティックで歩き、右下のボタンでジャンプ・アクション・巻き取りができます。`,helpDone:`いってきます！`,settings:`設定`,settingsOpen:`設定を開く`,settingsClose:`設定を閉じる`,soundLabel:`サウンド`,guidesLabel:`方角ガイド`,guidesDetail:`目的カードにコンパスを表示します。`,soundDetail:`オルゴール、波、風の音。`,languageLabel:`言語`,on:`オン`,off:`オフ`,journalOpen:`つながり手帳を開く`,journalShortcut:`つながり手帳 · J`,journalClose:`つながり手帳を閉じる`,journalTitle:`つながり手帳`,journalCount:`{count} / {total} つながった`,journalNote:`糸をつなぐと、星に灯りがともります。進行状況は自動で保存されます。`,journalUnavailable:`ブラウザに保存できません。再読み込みやページを閉じると進行状況が消えることがあります。`,statusLocked:`まだ先`,statusAvailable:`はじめられる`,statusDone:`つながった`,resetTitle:`最初からやり直しますか？`,resetDetail:`星の上の糸と進行状況がすべて消えて、はじめからになります。`,keepProgress:`今の星を残す`,chapterStats:`九本の糸がすべてつながって、星じゅうが明るくなりました。`,makePostcard:`ポストカードをつくる`,wander:`散歩をつづける`,postcardOpen:`ポストカードをつくる`,postcardPreview:`ポストカードのプレビュー`,postcardClose:`ポストカードを閉じる`,postcardSaved:`ポストカードを保存しました。`,postcardShared:`ポストカードを共有しました。`,postcardFailed:`ポストカードを保存できませんでした。もういちどお試しください。`,postcardPreparing:`写真を現像しています…`},game:{pageTitle:`毛糸の星 · Yarn Planet`,description:`毛糸玉を背負って小さな星を歩くと、歩いた道が一本のカラフルな糸になります。`,canvas:`毛糸の星の小さな星の風景`,loadingExpand:`小さな星を広げています…`,loadingThread:`糸巻きに糸を巻いています…`,loadingPaint:`絵の具を溶いています…`,ready:`小さな星の準備ができました。`,saveUnavailable:`今は進行状況を保存できません。このページを開いたままにしてください。`,invalidSave:`古い保存データを読み込めなかったので、新しい旅をはじめました。`,contextLost:`画面がいったん途切れました。再読み込みすると、保存した進行状況に戻れます。`,contextLostNoSave:`画面がいったん途切れました。このブラウザでは進行状況を保存できません。`,loadError:`小さな星を広げられませんでした。もういちどお試しください。`,farewell:`またね`}},ko:{ui:{startScreen:`시작 화면`,subtitle:`당신이 걸은 모든 걸음이 별 위의 색실이 됩니다.`,logoName:`털실 행성`,logoSub:`YARN PLANET`,prepare:`준비 중`,start:`시작하기`,resume:`이어하기`,newJourney:`새 여행`,waking:`작은 별을 펼치는 중…`,loadingProgress:`불러오는 중`,restart:`처음부터 다시`,language:`언어`,retry:`다시 불러오기`,notReady:`작은 별이 아직 준비되지 않았어요.`,saved:`저장된 여행`,pageProgress:`이 페이지에만 있는 진행 상황이라 새로고침하면 사라질 수 있어요`,threadsConnected:`실 {total}개 중 {count}개 연결`,credits:`크레딧`,creditsClose:`크레딧 닫기`,creditsTitle:`크레딧`,creditsMadeBy:`제작: Maker Jackie`,creditsFollow:`X(@maker_jackie) · 빌리빌리 · 샤오훙수 · 더우인 · 위챗 공식 계정: Maker Jackie`,creditsOriginal:`모든 그림, 캐릭터, 이야기는 직접 만든 것이며 코드로 생성했어요.`,creditsAudio:`모든 소리는 실시간으로 합성해요.`,creditsInspired:`abeto의 Messenger 같은 작은 별 게임에서 영감을 받았어요.`,sourceCode:`소스 코드`,creditsSource:`소스 코드는 GitHub에 MIT 라이선스로 공개되어 있어요`,objective:`지금 할 일`,compass:`목적지 방향`,spool:`실타래`,spoolLeft:`실이 {percent}% 남았어요`,reelHint:`실 감기`,reelTaut:`실이 팽팽해요 · 감기`,touchJump:`점프`,touchInteract:`상호작용`,touchReel:`실 감기`,joystick:`조이스틱을 끌어서 이동`,hintMove:`이동`,hintJump:`점프`,hintRun:`달리기`,hintMenu:`메뉴`,hintJournal:`수첩`,dialogue:`대화`,dialogueClose:`대화를 잠시 닫기`,dialogueKeys:`Enter / E / 클릭으로 계속 · Esc로 닫기`,continue:`계속`,help:`조작 안내`,helpOpen:`조작 안내 보기`,helpClose:`조작 안내 닫기`,helpTitle:`플레이 방법`,helpIntro:`실타래를 메고 걸으면 지나온 길에 실이 깔려요. 실을 필요한 곳까지 이어 주면 색이 번져 나가요.`,helpMove:`이동`,helpJump:`점프`,helpRun:`달리기`,helpInteract:`대화 · 실 집기 · 연결`,helpReel:`실 감기`,helpOrbit:`시점 돌리기`,helpZoom:`확대 · 축소`,helpJournal:`연결 수첩`,helpMenu:`설정 · 창 닫기`,keyArrows:`/ 방향키`,keySpace:`스페이스`,keyDrag:`마우스 드래그`,keyWheel:`휠`,helpTouch:`휴대폰에서는 왼쪽 아래 조이스틱으로 걷고, 오른쪽 아래 버튼으로 점프, 상호작용, 실 감기를 해요.`,helpDone:`좋아, 출발!`,settings:`설정`,settingsOpen:`설정 열기`,settingsClose:`설정 닫기`,soundLabel:`소리`,guidesLabel:`방향 안내`,guidesDetail:`목표 카드에 나침반을 보여 줘요.`,soundDetail:`오르골, 파도, 바람 소리.`,languageLabel:`언어`,on:`켜짐`,off:`꺼짐`,journalOpen:`연결 수첩 열기`,journalShortcut:`연결 수첩 · J`,journalClose:`연결 수첩 닫기`,journalTitle:`연결 수첩`,journalCount:`{count} / {total} 연결됨`,journalNote:`실을 이으면 별에 불이 켜져요. 진행 상황은 자동으로 저장돼요.`,journalUnavailable:`브라우저에 저장할 수 없어요. 새로고침하거나 페이지를 닫으면 진행 상황이 사라질 수 있어요.`,statusLocked:`아직 일러요`,statusAvailable:`시작할 수 있어요`,statusDone:`연결됨`,resetTitle:`처음부터 다시 할까요?`,resetDetail:`별 위의 모든 실과 진행 상황이 지워지고 처음부터 시작해요.`,keepProgress:`내 별 그대로 두기`,chapterStats:`아홉 가닥의 실이 모두 이어져서 별 전체가 환해졌어요.`,makePostcard:`엽서 만들기`,wander:`계속 둘러보기`,postcardOpen:`엽서 만들기`,postcardPreview:`엽서 미리보기`,postcardClose:`엽서 닫기`,postcardSaved:`엽서를 저장했어요.`,postcardShared:`엽서를 공유했어요.`,postcardFailed:`엽서를 저장하지 못했어요. 다시 시도해 주세요.`,postcardPreparing:`사진을 현상하는 중…`},game:{pageTitle:`털실 행성 · Yarn Planet`,description:`실타래를 메고 작은 별을 걸으면, 걸어온 길이 알록달록한 실 한 가닥이 됩니다.`,canvas:`털실 행성의 작은 별 장면`,loadingExpand:`작은 별을 펼치는 중…`,loadingThread:`실타래에 실을 감는 중…`,loadingPaint:`물감을 섞는 중…`,ready:`작은 별이 준비됐어요.`,saveUnavailable:`지금은 진행 상황을 저장할 수 없어요. 이 페이지를 열어 둬 주세요.`,invalidSave:`예전 저장 데이터를 읽지 못해서 새 여행을 시작했어요.`,contextLost:`화면이 잠시 끊겼어요. 다시 불러오면 저장된 진행 상황으로 돌아가요.`,contextLostNoSave:`화면이 잠시 끊겼어요. 이 브라우저에서는 진행 상황을 저장할 수 없어요.`,loadError:`작은 별을 펼치지 못했어요. 다시 시도해 주세요.`,farewell:`또 봐요`}}},uS={startScreen:{zh:`开始界面`,en:`Title screen`},subtitle:{zh:`你走过的每一步，都会变成星球上的一根彩线。`,en:`Every step you take becomes a colored thread on the planet.`},logoName:{zh:`毛线星球`,en:`Yarn Planet`},logoSub:{zh:`YARN PLANET`,en:`毛线星球`},prepare:{zh:`准备出发`,en:`Getting ready`},start:{zh:`开始旅程`,en:`Begin`},resume:{zh:`继续旅程`,en:`Continue`},newJourney:{zh:`新的旅程`,en:`New journey`},waking:{zh:`正在展开这颗小星球…`,en:`Unfolding this little planet…`},loadingProgress:{zh:`加载进度`,en:`Loading progress`},restart:{zh:`重新开始`,en:`Start over`},language:{zh:`语言`,en:`Language`},retry:{zh:`重新加载`,en:`Reload`},notReady:{zh:`小星球还没有准备好。`,en:`The little planet is not ready yet.`},saved:{zh:`已有进度`,en:`Saved journey`},pageProgress:{zh:`本页进度，刷新后可能丢失`,en:`Progress on this page; a reload may lose it`},threadsConnected:{zh:`已接通 {count} / {total} 根线`,en:`{count} of {total} threads connected`},credits:{zh:`制作信息`,en:`Credits`},creditsClose:{zh:`关闭制作信息`,en:`Close credits`},creditsTitle:{zh:`制作信息`,en:`Credits`},creditsMadeBy:{zh:`制作：Maker Jackie`,en:`Made by Maker Jackie`},creditsFollow:{zh:`抖音 · 小红书 · B站 · 公众号 · X 全网同名：Maker Jackie`,en:`Find Maker Jackie on X (@maker_jackie), Bilibili, Xiaohongshu, Douyin and WeChat`},creditsOriginal:{zh:`所有美术、角色和故事都是原创，由代码生成。`,en:`All art, characters and story are original, generated in code.`},creditsAudio:{zh:`所有声音都是实时合成的。`,en:`All sound is synthesized live.`},creditsInspired:{zh:`灵感来自 abeto 的 Messenger 等小星球游戏。`,en:`Inspired by small-planet games such as Messenger by abeto.`},sourceCode:{zh:`源代码`,en:`Source code`},creditsSource:{zh:`源代码以 MIT 协议在 GitHub 开源`,en:`Source code on GitHub, MIT license`},objective:{zh:`当前目标`,en:`Current objective`},compass:{zh:`目标方向`,en:`Destination compass`},spool:{zh:`线轴`,en:`Spool`},spoolLeft:{zh:`线轴还剩 {percent}%`,en:`{percent}% of the thread left`},reelHint:{zh:`收线`,en:`Reel in`},reelTaut:{zh:`线绷紧了 · 收线`,en:`Thread is taut · reel in`},touchJump:{zh:`跳跃`,en:`Jump`},touchInteract:{zh:`互动`,en:`Interact`},touchReel:{zh:`收线`,en:`Reel in`},joystick:{zh:`拖动摇杆走动`,en:`Drag the joystick to move`},hintMove:{zh:`走动`,en:`Move`},hintJump:{zh:`跳`,en:`Jump`},hintRun:{zh:`快跑`,en:`Run`},hintMenu:{zh:`菜单`,en:`Menu`},hintJournal:{zh:`手册`,en:`Journal`},dialogue:{zh:`人物对话`,en:`Conversation`},dialogueClose:{zh:`暂时结束对话`,en:`Leave the conversation for now`},dialogueKeys:{zh:`Enter / E / 点击继续 · Esc 关闭`,en:`Enter / E / click to continue · Esc to close`},continue:{zh:`继续`,en:`Continue`},help:{zh:`操作帮助`,en:`Controls`},helpOpen:{zh:`查看操作帮助`,en:`Show controls`},helpClose:{zh:`关闭帮助`,en:`Close controls`},helpTitle:{zh:`怎么玩`,en:`How to play`},helpIntro:{zh:`背着线轴走一走，线会铺在你走过的路上。把线从源头牵到需要它的地方，颜色就会漫开。`,en:`Walk with your spool and the thread lays down along your path. Carry it from a source to whatever needs it, and color spreads.`},helpMove:{zh:`走动`,en:`Move`},helpJump:{zh:`跳跃`,en:`Jump`},helpRun:{zh:`快跑`,en:`Run`},helpInteract:{zh:`交谈 · 拿起线头 · 接上`,en:`Talk · pick up thread · connect`},helpReel:{zh:`收线`,en:`Reel in`},helpOrbit:{zh:`转动视角`,en:`Look around`},helpZoom:{zh:`拉近拉远`,en:`Zoom`},helpJournal:{zh:`连接手册`,en:`Connections journal`},helpMenu:{zh:`设置 · 关闭窗口`,en:`Settings · close a window`},keyArrows:{zh:`/ 方向键`,en:`/ arrow keys`},keySpace:{zh:`空格`,en:`Space`},keyDrag:{zh:`拖动鼠标`,en:`Drag`},keyWheel:{zh:`滚轮`,en:`Wheel`},helpTouch:{zh:`手机上：拖动左下的摇杆走动，右下的按钮用来跳跃、互动和收线。`,en:`On a phone: drag the joystick at the lower left to walk; the buttons at the lower right jump, interact and reel in.`},helpDone:{zh:`好，出发！`,en:`Let’s go!`},settings:{zh:`设置`,en:`Settings`},settingsOpen:{zh:`打开设置`,en:`Open settings`},settingsClose:{zh:`关闭设置`,en:`Close settings`},soundLabel:{zh:`声音`,en:`Sound`},guidesLabel:{zh:`方向提示`,en:`Direction guide`},guidesDetail:{zh:`在目标卡片上显示指南针。`,en:`Show a compass on the objective card.`},soundDetail:{zh:`音乐盒、海浪和风声。`,en:`Music box, waves and wind.`},languageLabel:{zh:`语言`,en:`Language`},on:{zh:`开`,en:`On`},off:{zh:`关`,en:`Off`},journalOpen:{zh:`打开连接手册`,en:`Open connections journal`},journalShortcut:{zh:`连接手册 · J`,en:`Connections · J`},journalClose:{zh:`关闭连接手册`,en:`Close journal`},journalTitle:{zh:`连接手册`,en:`Connections`},journalCount:{zh:`已连接 {count} / {total}`,en:`{count} / {total} connected`},journalNote:{zh:`把线连起来，星球就会亮起来。进度会自动保存。`,en:`Connect the threads and the planet lights up. Your progress saves automatically.`},journalUnavailable:{zh:`浏览器无法保存进度，刷新或关闭本页可能会丢失。`,en:`Your browser cannot save progress; reloading or closing this page may lose it.`},statusLocked:{zh:`还没解锁`,en:`Locked`},statusAvailable:{zh:`可以开始`,en:`Ready`},statusDone:{zh:`已连接`,en:`Connected`},resetTitle:{zh:`重新开始？`,en:`Start over?`},resetDetail:{zh:`这会清除星球上所有的线和进度，从头开始。`,en:`This clears every thread and all progress on your planet, and begins again.`},keepProgress:{zh:`保留我的星球`,en:`Keep my planet`},chapterStats:{zh:`九根线都接上了，整颗星球亮了起来。`,en:`All nine threads are connected and the whole planet glows.`},makePostcard:{zh:`做一张明信片`,en:`Make a postcard`},wander:{zh:`继续漫游`,en:`Keep wandering`},postcardOpen:{zh:`做一张明信片`,en:`Make a postcard`},postcardPreview:{zh:`明信片预览`,en:`Postcard preview`},postcardClose:{zh:`关闭明信片`,en:`Close postcard`},postcardSaved:{zh:`明信片已保存。`,en:`Postcard saved.`},postcardShared:{zh:`明信片已分享。`,en:`Postcard shared.`},postcardFailed:{zh:`这次没能保存明信片，请再试一次。`,en:`The postcard could not be saved. Please try again.`},postcardPreparing:{zh:`正在洗照片…`,en:`Developing the photo…`}},dS=null;function fS(e){dS=e}function pS(e,t={}){let n=eS();return(dS?.(e)??(n===`zh`||n===`en`?uS[e][n]:lS[n].ui[e])).replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??e))}function mS(e){return typeof e==`function`?e():e}var hS=1800,gS=1240,_S=`#2a2c3a`,vS=`#f6f1e4`,yS=`#e8505b`,bS=`'Songti SC', 'Hiragino Mincho ProN', 'Noto Serif CJK SC', 'Apple SD Gothic Neo', Georgia, serif`,xS=`'Kaiti SC', 'STKaiti', 'Hiragino Mincho ProN', 'Apple SD Gothic Neo', 'Bradley Hand', Georgia, serif`;function SS(e,t=1800){let n=Math.min(1,t/Math.max(1,e.width,e.height)),r=document.createElement(`canvas`);return r.width=Math.max(1,Math.round(e.width*n)),r.height=Math.max(1,Math.round(e.height*n)),r.getContext(`2d`)?.drawImage(e,0,0,r.width,r.height),r}async function CS(e){return e instanceof Blob?createImageBitmap(e):e}function wS(e){let t=e>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function TS(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath()}function ES(e){let t=document.createElement(`canvas`);t.width=270,t.height=320;let n=t.getContext(`2d`);n.fillStyle=`#fbf7ec`,n.fillRect(0,0,270,320),n.globalCompositeOperation=`destination-out`;for(let e=27/2;e<270;e+=27)for(let t of[0,320])n.beginPath(),n.arc(e,t,8.5,0,Math.PI*2),n.fill();for(let e=27/2;e<320;e+=27)for(let t of[0,270])n.beginPath(),n.arc(t,e,8.5,0,Math.PI*2),n.fill();return n.globalCompositeOperation=`source-over`,n.strokeStyle=_S,n.lineWidth=3,n.strokeRect(24,24,222,272),n.fillStyle=`#ece6d8`,n.strokeStyle=_S,n.lineWidth=5,n.beginPath(),n.arc(135,142,68,0,Math.PI*2),n.fill(),n.stroke(),n.lineCap=`round`,(e.length?e:Object.values(dm)).slice(0,5).forEach((e,t,r)=>{let i=t/r.length*Math.PI*2-Math.PI/2,a=i+Math.PI*2/r.length-.16;n.strokeStyle=_S,n.lineWidth=15,n.beginPath(),n.ellipse(135,142,98,28,-.42,i,a),n.stroke(),n.strokeStyle=e,n.lineWidth=9,n.beginPath(),n.ellipse(135,142,98,28,-.42,i,a),n.stroke()}),n.fillStyle=_S,n.textAlign=`center`,n.font=`800 30px ${bS}`,n.fillText(`YARN PLANET`,135,258),n.fillStyle=yS,n.font=`900 26px ${bS}`,n.fillText(`毛线`,135,292),t}function DS(e,t){let n=document.createElement(`canvas`);n.width=hS,n.height=gS;let r=n.getContext(`2d`),i=hS,a=gS,o=t.colors.length?t.colors:Object.values(dm);TS(r,6,6,1788,1228,30),r.fillStyle=vS,r.fill(),r.save(),r.clip();let s=wS(7);for(let e=0;e<1400;e++)r.fillStyle=`rgba(90, 80, 60, ${.02+s()*.04})`,r.fillRect(s()*i,s()*a,2+s()*3,2+s()*3);r.restore(),TS(r,6,6,1788,1228,30),r.strokeStyle=`rgba(42, 44, 58, .55)`,r.lineWidth=3,r.stroke();let c={x:84,y:84,width:1632,height:900},l=e.width||1,u=e.height||1,d=Math.max(c.width/l,c.height/u),f=l*d,p=u*d;r.save(),r.beginPath(),r.rect(c.x,c.y,c.width,c.height),r.clip(),r.drawImage(e,c.x+(c.width-f)/2,c.y+(c.height-p)/2,f,p),r.restore(),r.strokeStyle=_S,r.lineWidth=6,r.strokeRect(c.x,c.y,c.width,c.height);for(let[e,t,n]of[[c.x+30,c.y+6,-.62],[c.x+c.width-30,c.y+6,.62]])r.save(),r.translate(e,t),r.rotate(n),r.fillStyle=`rgba(240, 204, 98, .78)`,r.fillRect(-85,-26,170,52),r.strokeStyle=`rgba(42, 44, 58, .25)`,r.lineWidth=2,r.strokeRect(-85,-26,170,52),r.restore();r.textBaseline=`alphabetic`,r.textAlign=`left`,r.fillStyle=_S,r.font=`700 104px ${xS}`,r.fillText(t.title,112,1118,760),r.fillStyle=`rgba(42, 44, 58, .72)`,r.font=`500 42px ${bS}`,r.fillText(t.date,116,1180,760);let m=new Path2D,h=1380;for(let e=900;e<=h;e+=6){let t=1100+Math.sin((e-900)/34)*20;e===900?m.moveTo(e,t):m.lineTo(e,t)}r.save(),r.lineCap=`round`,r.lineJoin=`round`,r.strokeStyle=_S,r.lineWidth=16,r.stroke(m);let g=r.createLinearGradient(900,0,h,0);o.forEach((e,t)=>{let n=o.length===1?0:t/(o.length-1);g.addColorStop(Math.max(0,n-.02),e),g.addColorStop(Math.min(1,n+.02),e)}),r.strokeStyle=g,r.lineWidth=9,r.stroke(m),r.restore(),r.fillStyle=`rgba(42, 44, 58, .6)`,r.textAlign=`center`,r.font=`700 30px ${bS}`,r.fillText(`Yarn Planet · 毛线星球`,1140,1186),r.save(),r.translate(1550,940),r.rotate(.07),r.shadowColor=`rgba(42, 44, 58, .35)`,r.shadowBlur=18,r.shadowOffsetY=8,r.drawImage(ES(o),-135,-160),r.restore(),r.save(),r.translate(1500,960),r.rotate(-.12),r.strokeStyle=`rgba(42, 44, 58, .5)`,r.lineWidth=5,r.beginPath(),r.arc(0,0,84,0,Math.PI*2),r.stroke(),r.beginPath(),r.arc(0,0,66,0,Math.PI*2),r.stroke();for(let e=0;e<4;e++){r.beginPath();for(let t=92;t<236;t+=8){let n=-34+e*24+Math.sin(t/11)*5;t===92?r.moveTo(t,n):r.lineTo(t,n)}r.stroke()}return r.restore(),n}function OS(e){return new Promise((t,n)=>e.toBlob(e=>e?t(e):n(Error(`postcard encode failed`)),`image/png`))}async function kS(e,t,n){let r=await OS(e),i=new File([r],t,{type:`image/png`}),a=navigator;if(typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches&&typeof a.share==`function`&&a.canShare?.({files:[i]}))try{return await a.share({files:[i],title:n}),`shared`}catch(e){if(e?.name===`AbortError`)return`cancelled`}let o=URL.createObjectURL(r),s=document.createElement(`a`);return s.href=o,s.download=t,document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(o),4e3),`downloaded`}var AS=(e,t=``)=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${t}>${e}</svg>`,jS={help:AS(`<path d="M9 9.2a3 3 0 1 1 4.6 2.5c-1 .7-1.6 1.2-1.6 2.3"/><path d="M12 17.6v.2"/>`),journal:AS(`<path d="M6 4h11a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6z"/><path d="M6 4v16"/><path d="M10 9c2.2-1.2 3.2 1.2 5 0M10 13c2.2-1.2 3.2 1.2 5 0"/>`),settings:AS(`<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>`),camera:AS(`<path d="M4 8.5a1.5 1.5 0 0 1 1.5-1.5H8l1.2-1.8h5.6L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.2"/>`),close:AS(`<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>`),lock:AS(`<rect x="6" y="11" width="12" height="8.5" rx="2"/><path d="M8.8 11V8.6a3.2 3.2 0 0 1 6.4 0V11"/>`),check:AS(`<path d="M5.5 12.8l4 4 9-9.6"/>`),jump:AS(`<path d="M12 18.5V6.5M7 11.2l5-5 5 5"/>`),hand:AS(`<path d="M8.5 12V6.2a1.3 1.3 0 0 1 2.6 0V11M11.1 10V4.9a1.3 1.3 0 0 1 2.6 0V11M13.7 10.4V6.2a1.3 1.3 0 0 1 2.6 0V14c0 3.3-2 5.5-5 5.5-2.2 0-3.4-1-4.6-3L4 13.4a1.4 1.4 0 0 1 2.2-1.6l2.3 2.2"/>`),reel:AS(`<circle cx="12" cy="12" r="3.2"/><path d="M12 4.8a7.2 7.2 0 1 1-6.5 4.1"/><path d="M5 5.2l.6 3.9 3.9-.7"/>`),arrow:AS(`<path d="M12 4.5v15M6.5 10l5.5-5.5 5.5 5.5"/>`,` stroke-width="2.6"`),globe:AS(`<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.6 2.4 2.6 13.6 0 16M12 4c-2.6 2.4-2.6 13.6 0 16"/>`),heart:AS(`<path d="M12 19.5s-7-4.3-7-9.2A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.3c0 4.9-7 9.2-7 9.2z"/>`)},MS=`#2a2c3a`,NS=`#fff4dc`,PS=[dm.power,dm.water,dm.lights,dm.voice,dm.root];function FS({id:e=`logo`,animate:t=!0,className:n=`logo-svg`}={}){let r=[-38,12,64].map((e,t)=>Array.from({length:7},(n,r)=>{let i=46+r*18,a=PS[(r+t*2)%PS.length];return`<path d="M20 ${i}Q92 ${i+16} 164 ${i}" stroke="${a}" stroke-width="9" transform="rotate(${e} 92 96)"/>`}).join(``)).join(``),i=`M136 138C202 192 300 172 430 160C540 150 590 176 640 150C672 133 668 104 646 104C624 104 626 136 660 140C690 144 712 124 722 110`,a=t?` pathLength="1" class="logo-thread"`:``,o=`fill="${NS}" stroke="${MS}" stroke-linejoin="round" paint-order="stroke"`;return`<svg class="${n}" viewBox="0 0 740 200" role="img" aria-label="毛线星球 Yarn Planet" xmlns="http://www.w3.org/2000/svg">
  <defs><clipPath id="${e}-ball"><circle cx="92" cy="96" r="62"/></clipPath></defs>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${i}" stroke="${MS}" stroke-width="10"${a}/>
    <path d="${i}" stroke="${dm.voice}" stroke-width="5"${a}/>
  </g>
  <g class="logo-spool">
    <circle cx="92" cy="96" r="62" fill="${NS}"/>
    <g clip-path="url(#${e}-ball)" fill="none" stroke-linecap="round">${r}</g>
    <circle cx="92" cy="96" r="62" fill="none" stroke="${MS}" stroke-width="6"/>
    <path d="M62 56q14 -9 30 -8" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="7" stroke-linecap="round"/>
  </g>
  <text class="logo-name" data-copy="logoName" x="180" y="118" font-size="84" font-weight="900" letter-spacing="4" stroke-width="14" ${o}
    font-family="'PingFang SC','Hiragino Sans GB','Hiragino Sans','Apple SD Gothic Neo','Noto Sans CJK SC','Microsoft YaHei',system-ui,sans-serif">毛线星球</text>
  <text class="logo-sub" data-copy="logoSub" x="186" y="176" font-size="30" font-weight="800" letter-spacing="9" stroke-width="8" ${o}
    font-family="'Avenir Next','PingFang SC','Hiragino Sans GB','Noto Sans CJK SC',system-ui,sans-serif">YARN PLANET</text>
</svg>`}function IS(e=dm.power){return`<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <rect x="13" y="12" width="22" height="24" style="fill:${e}" stroke="${MS}" stroke-width="2.6"/>
    <path d="M14 18q10 3 20 0M14 24q10 3 20 0M14 30q10 3 20 0" stroke="${MS}" stroke-opacity=".45" stroke-width="1.6"/>
    <rect x="8" y="8" width="32" height="6" rx="2.5" fill="${NS}" stroke="${MS}" stroke-width="2.6"/>
    <rect x="8" y="34" width="32" height="6" rx="2.5" fill="${NS}" stroke="${MS}" stroke-width="2.6"/>
    <path d="M35 33q6 6 7 12" style="stroke:${e}" stroke-width="3"/>
  </svg>`}var LS=`https://github.com/makerjackie/yarn-planet`;function RS(){let e=(e,t=``)=>`<button class="close-button ${t}" type="button" data-copy-aria="${e}" data-copy-title="${e}">${jS.close}</button>`,t=Array.from({length:14},(e,t)=>`<i style="--i:${t}"></i>`).join(``);return`
    <section class="intro-screen" data-copy-aria="startScreen">
      <nav class="language-picker title-language" role="group" data-copy-aria="language"></nav>
      <div class="intro-copy">
        <h1 class="logo">${FS({id:`title-logo`})}</h1>
        <p class="intro-subtitle" data-copy="subtitle"></p>
      </div>
      <div class="intro-actions">
        <button class="paper-button primary begin-button" type="button" disabled><span class="begin-label"></span><span class="begin-arrow" aria-hidden="true">→</span></button>
        <div class="thread-progress" role="progressbar" data-copy-aria="loadingProgress" aria-valuemin="0" aria-valuemax="100"><span class="thread-track"></span><span class="thread-fill"></span><span class="thread-bead"></span></div>
        <p class="loading-copy" role="status"></p>
        <p class="saved-progress" hidden></p>
        <button class="text-button new-journey-button" type="button" hidden data-copy="newJourney"></button>
      </div>
      <footer class="intro-footer"><button class="text-button credits-open" type="button" data-copy="credits"></button><a class="text-button source-link" href="${LS}" target="_blank" rel="noopener noreferrer" data-copy="sourceCode"></a></footer>
    </section>

    <div class="hud" hidden>
      <aside class="objective-card paper" data-copy-aria="objective">
        <span class="objective-icon">${IS(`var(--thread, #ffcf4a)`)}</span>
        <div class="objective-body">
          <p class="objective-title"></p>
          <p class="objective-detail"></p>
          <div class="compass" hidden data-copy-aria="compass">
            <span class="compass-dial" aria-hidden="true">${jS.arrow}</span>
            <span class="compass-label"></span>
          </div>
        </div>
      </aside>
      <div class="utility-controls">
        <button class="icon-button postcard-button" type="button" hidden data-copy-aria="postcardOpen" data-copy-title="postcardOpen">${jS.camera}</button>
        <button class="icon-button help-button" type="button" data-copy-aria="helpOpen" data-copy-title="help">${jS.help}</button>
        <button class="icon-button journal-button" type="button" data-copy-aria="journalOpen" data-copy-title="journalShortcut">${jS.journal}</button>
        <button class="icon-button settings-button" type="button" data-copy-aria="settingsOpen" data-copy-title="settings">${jS.settings}</button>
      </div>
      <div class="hud-left">
        <div class="spool-meter" hidden role="status">
          <svg class="spool-ring" viewBox="0 0 80 80" aria-hidden="true">
            <circle class="ring-outline" cx="40" cy="40" r="30"/>
            <circle class="ring-track" cx="40" cy="40" r="30"/>
            <circle class="ring-fill" cx="40" cy="40" r="30" pathLength="100"/>
            <circle class="ring-hub" cx="40" cy="40" r="19"/>
          </svg>
          <span class="spool-glyph" aria-hidden="true">${IS(`var(--thread, #ffcf4a)`)}</span>
          <span class="spool-label"><kbd>R</kbd><span class="spool-text"></span></span>
        </div>
      </div>
      <div class="interaction-prompt" hidden>
        <button class="interact-chip" type="button"><kbd>E</kbd><span class="chip-text"><b class="prompt-subject"></b><span class="prompt-action"></span></span></button>
      </div>
      <p class="keyboard-hint"><span><kbd>WASD</kbd> <b data-copy="hintMove"></b></span><span><kbd>␣</kbd> <b data-copy="hintJump"></b></span><span><kbd>⇧</kbd> <b data-copy="hintRun"></b></span><span><kbd>J</kbd> <b data-copy="hintJournal"></b></span><span><kbd>Esc</kbd> <b data-copy="hintMenu"></b></span></p>
      <div class="touch-controls">
        <div class="joystick" role="application" data-copy-aria="joystick"><div class="joystick-knob"></div></div>
        <div class="touch-actions">
          <button class="touch-button touch-reel" type="button" hidden data-copy-aria="touchReel">${jS.reel}<span data-copy="touchReel"></span></button>
          <button class="touch-button touch-jump" type="button" data-copy-aria="touchJump">${jS.jump}<span data-copy="touchJump"></span></button>
          <button class="touch-button touch-interact" type="button" data-copy-aria="touchInteract" disabled>${jS.hand}<span data-copy="touchInteract"></span></button>
        </div>
      </div>
    </div>

    <p class="caption" hidden aria-live="polite"></p>
    <div class="notice-paper" role="status" hidden></div>

    <section class="dialogue-overlay" data-copy-aria="dialogue" hidden>
      <div class="dialogue-paper paper" role="dialog" aria-modal="true" aria-labelledby="dialogue-name">
        <p class="dialogue-name" id="dialogue-name"></p>
        ${e(`dialogueClose`,`dialogue-close`)}
        <p class="dialogue-text"></p>
        <div class="dialogue-bottom"><span class="dialogue-step"></span><button class="paper-button primary dialogue-action" type="button"></button></div>
        <span class="dialogue-key" data-copy="dialogueKeys"></span>
      </div>
    </section>

    <section class="modal-overlay help-overlay" hidden>
      <div class="sheet paper help-sheet" role="dialog" aria-modal="true" aria-labelledby="help-title">
        ${e(`helpClose`,`sheet-close`)}
        <h2 id="help-title" data-copy="helpTitle"></h2>
        <p class="sheet-intro" data-copy="helpIntro"></p>
        <dl class="controls-list">
          <div><dt><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> <small data-copy="keyArrows"></small></dt><dd data-copy="helpMove"></dd></div>
          <div><dt><kbd>⇧</kbd> Shift</dt><dd data-copy="helpRun"></dd></div>
          <div><dt><kbd>␣</kbd> <small data-copy="keySpace"></small></dt><dd data-copy="helpJump"></dd></div>
          <div><dt><kbd>E</kbd></dt><dd data-copy="helpInteract"></dd></div>
          <div><dt><kbd>R</kbd></dt><dd data-copy="helpReel"></dd></div>
          <div><dt><small data-copy="keyDrag"></small></dt><dd data-copy="helpOrbit"></dd></div>
          <div><dt><small data-copy="keyWheel"></small></dt><dd data-copy="helpZoom"></dd></div>
          <div><dt><kbd>J</kbd></dt><dd data-copy="helpJournal"></dd></div>
          <div><dt><kbd>Esc</kbd></dt><dd data-copy="helpMenu"></dd></div>
        </dl>
        <p class="touch-help" data-copy="helpTouch"></p>
        <button class="paper-button primary help-done" type="button" data-copy="helpDone"></button>
      </div>
    </section>

    <section class="modal-overlay journal-overlay" hidden>
      <div class="sheet paper journal-sheet" role="dialog" aria-modal="true" aria-labelledby="journal-title">
        ${e(`journalClose`,`sheet-close journal-close`)}
        <h2 id="journal-title" data-copy="journalTitle"></h2>
        <p class="journal-count"></p>
        <div class="journal-list"></div>
        <p class="journal-note"></p>
      </div>
    </section>

    <section class="modal-overlay settings-overlay" hidden>
      <div class="sheet paper settings-sheet" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        ${e(`settingsClose`,`sheet-close settings-close`)}
        <h2 id="settings-title" data-copy="settings"></h2>
        <div class="settings-row">
          <div class="settings-text"><b data-copy="soundLabel"></b><span data-copy="soundDetail"></span></div>
          <button class="switch sound-switch" type="button" role="switch" aria-checked="true"><span class="switch-knob"></span><span class="switch-label"></span></button>
        </div>
        <div class="settings-row">
          <div class="settings-text"><b data-copy="guidesLabel"></b><span data-copy="guidesDetail"></span></div>
          <button class="switch guides-switch" type="button" role="switch" aria-checked="true"><span class="switch-knob"></span><span class="switch-label"></span></button>
        </div>
        <div class="settings-row stacked">
          <div class="settings-text"><b data-copy="languageLabel"></b></div>
          <nav class="language-picker settings-language" role="group" data-copy-aria="language"></nav>
        </div>
        <div class="settings-actions">
          <button class="ghost-button credits-open" type="button" data-copy="credits"></button>
          <button class="ghost-button reset-open" type="button" data-copy="restart"></button>
        </div>
      </div>
    </section>

    <section class="modal-overlay reset-overlay" hidden>
      <div class="sheet paper reset-sheet" role="alertdialog" aria-modal="true" aria-labelledby="reset-title">
        <h2 id="reset-title" data-copy="resetTitle"></h2>
        <p class="sheet-intro" data-copy="resetDetail"></p>
        <div class="reset-actions"><button class="paper-button primary reset-cancel" type="button" data-copy="keepProgress"></button><button class="paper-button reset-confirm" type="button" data-copy="restart"></button></div>
      </div>
    </section>

    <section class="modal-overlay credits-overlay" hidden>
      <div class="sheet paper credits-sheet" role="dialog" aria-modal="true" aria-labelledby="credits-title">
        ${e(`creditsClose`,`sheet-close credits-close`)}
        <h2 id="credits-title" class="credits-title" data-copy-aria="creditsTitle">${FS({id:`credits-logo`,animate:!1,className:`logo-svg credits-logo`})}</h2>
        <p class="credits-made" data-copy="creditsMadeBy"></p>
        <p class="credits-follow" data-copy="creditsFollow"></p>
        <p data-copy="creditsOriginal"></p>
        <p data-copy="creditsAudio"></p>
        <p><a href="${LS}" target="_blank" rel="noopener noreferrer" data-copy="creditsSource"></a></p>
        <p class="credits-inspired" data-copy-inspired="creditsInspired"></p>
      </div>
    </section>

    <section class="modal-overlay chapter-overlay" hidden>
      <div class="chapter-confetti" aria-hidden="true">${t}</div>
      <div class="chapter-card paper" role="dialog" aria-modal="true" aria-labelledby="chapter-title">
        <svg class="chapter-thread" viewBox="0 0 320 36" aria-hidden="true" fill="none" stroke-linecap="round"><path class="thread-ink" d="M8 20C50 4 70 34 112 18S190 6 214 20 280 30 312 14"/><path class="thread-color" d="M8 20C50 4 70 34 112 18S190 6 214 20 280 30 312 14" stroke="url(#chapter-grad)"/><defs><linearGradient id="chapter-grad" x1="0" x2="1"><stop offset="0" style="stop-color:var(--power)"/><stop offset=".25" style="stop-color:var(--water)"/><stop offset=".5" style="stop-color:var(--lights)"/><stop offset=".75" style="stop-color:var(--voice)"/><stop offset="1" style="stop-color:var(--root)"/></linearGradient></defs></svg>
        <h2 id="chapter-title" data-story="chapter.title"></h2>
        <p class="chapter-end" data-story="chapter.end"></p>
        <p class="chapter-stats" data-copy="chapterStats"></p>
        <div class="chapter-actions">
          <button class="paper-button primary chapter-postcard" type="button" data-copy="makePostcard"></button>
          <button class="paper-button chapter-continue" type="button" data-copy="wander"></button>
          <button class="text-button chapter-restart" type="button" data-copy="restart"></button>
        </div>
      </div>
    </section>

    <section class="modal-overlay postcard-overlay" hidden>
      <div class="postcard-dialog" role="dialog" aria-modal="true" data-copy-aria="postcardPreview">
        ${e(`postcardClose`,`postcard-x`)}
        <div class="postcard-preview"><p class="postcard-wait" data-copy="postcardPreparing"></p></div>
        <div class="postcard-actions">
          <button class="paper-button primary postcard-save" type="button" disabled data-story="postcard.save"></button>
          <button class="paper-button postcard-wander" type="button" data-story="postcard.close"></button>
        </div>
      </div>
    </section>

    <div class="error-paper paper" role="alert" hidden></div>`}var zS=[`credits`,`reset`,`postcard`,`chapter`,`settings`,`journal`,`help`],BS=`unspool:ui:v1`,VS={zh:`简体`,"zh-Hant":`繁體`,en:`EN`,ja:`日本語`,ko:`한국어`},HS=Object.keys(dm);function US(){let e={sound:!0,guides:!0};try{let e=JSON.parse(localStorage.getItem(BS)??`null`);if(e&&typeof e==`object`)return{sound:e.sound!==!1,guides:e.guides!==!1}}catch{}return e}function WS(e){try{localStorage.setItem(BS,JSON.stringify(e))}catch{}}var GS=class{input={x:0,y:0,sprint:!1,jump:!1};onStart=()=>{};onInteract=()=>{};onRestart=()=>{};onSound=()=>{};onReel=()=>{};onDialogueClose=()=>{};onDialogueLine=()=>{};layer;modals;intro;hud;loadText;startButton;startLabel;objectiveText;objectiveDetail;objectiveIcon;compass;compassDial;compassLabel;interaction;promptSubject;promptAction;spoolMeter;ringFill;spoolText;dialogue;dialogueName;dialogueText;dialogueStep;dialogueAction;joystick;joystickKnob;touchInteract;touchReel;postcardButton;error;notice;caption;loadingProgress;threadFill;threadBead;savedProgress;newJourneyButton;journalList;journalCount;journalNote;soundSwitch;guidesSwitch;postcardPreview;postcardSave;keys=new Set;preferences=US();started=!1;ready=!1;currentDialogue=null;transitioning=!1;hasSavedProgress=!1;savedCompletedCount=0;noticeUntil=0;captionUntil=0;fatalError=!1;persistenceAvailable=!0;loadingCopy=()=>pS(`waking`);noticeCopy=``;captionCopy=``;errorCopy=``;journalEntries=[];prompt=null;promptKey=``;spoolKey=``;spoolState=null;destinationKey=``;chapterHandlers=null;resetFromChapter=!1;returnFocus=null;postcardCanvas=null;postcardToken=0;postcardFromChapter=!1;reducedMotion=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;joystickPointer=null;joystickInput={x:0,y:0};constructor(e){this.layer=document.createElement(`div`),this.layer.className=`game-ui`;for(let e of HS)this.layer.style.setProperty(`--${e}`,dm[e]);this.layer.innerHTML=RS(),e.append(this.layer);let t=e=>this.layer.querySelector(e);this.modals={help:t(`.help-overlay`),journal:t(`.journal-overlay`),settings:t(`.settings-overlay`),reset:t(`.reset-overlay`),credits:t(`.credits-overlay`),chapter:t(`.chapter-overlay`),postcard:t(`.postcard-overlay`)},this.intro=t(`.intro-screen`),this.hud=t(`.hud`),this.loadText=t(`.loading-copy`),this.startButton=t(`.begin-button`),this.startLabel=t(`.begin-label`),this.objectiveText=t(`.objective-title`),this.objectiveDetail=t(`.objective-detail`),this.objectiveIcon=t(`.objective-icon`),this.compass=t(`.compass`),this.compassDial=t(`.compass-dial`),this.compassLabel=t(`.compass-label`),this.interaction=t(`.interaction-prompt`),this.promptSubject=t(`.prompt-subject`),this.promptAction=t(`.prompt-action`),this.spoolMeter=t(`.spool-meter`),this.ringFill=t(`.ring-fill`),this.spoolText=t(`.spool-text`),this.dialogue=t(`.dialogue-overlay`),this.dialogueName=t(`.dialogue-name`),this.dialogueText=t(`.dialogue-text`),this.dialogueStep=t(`.dialogue-step`),this.dialogueAction=t(`.dialogue-action`),this.joystick=t(`.joystick`),this.joystickKnob=t(`.joystick-knob`),this.touchInteract=t(`.touch-interact`),this.touchReel=t(`.touch-reel`),this.postcardButton=t(`.postcard-button`),this.error=t(`.error-paper`),this.notice=t(`.notice-paper`),this.caption=t(`.caption`),this.loadingProgress=t(`.thread-progress`),this.threadFill=t(`.thread-fill`),this.threadBead=t(`.thread-bead`),this.savedProgress=t(`.saved-progress`),this.newJourneyButton=t(`.new-journey-button`),this.journalList=t(`.journal-list`),this.journalCount=t(`.journal-count`),this.journalNote=t(`.journal-note`),this.soundSwitch=t(`.sound-switch`),this.guidesSwitch=t(`.guides-switch`),this.postcardPreview=t(`.postcard-preview`),this.postcardSave=t(`.postcard-save`),this.buildLanguagePickers(),this.refreshLanguage(),nS(()=>this.refreshLanguage()),this.wireControls(),this.wireKeyboard(),this.wireJoystick()}get dialogueOpen(){return this.currentDialogue!==null}get dialogueSpeaking(){return this.currentDialogue!==null&&!this.currentDialogue.revealed}get guideEnabled(){return this.preferences.guides}get soundEnabled(){return this.preferences.sound}get modalOpen(){return zS.some(e=>!this.modals[e].hidden)}get blocked(){return this.fatalError||!this.started||this.transitioning||this.dialogueOpen||this.modalOpen}setLoading(e,t=!1){this.loadingCopy=e,this.ready=t,this.loadText.textContent=mS(e),this.startButton.disabled=!t,this.refreshStartLabel(),this.newJourneyButton.disabled=!t,this.intro.classList.toggle(`ready`,t)}setLoadingProgress(e,t){if(t!==void 0&&(this.loadingCopy=t,this.loadText.textContent=mS(t)),this.loadingProgress.classList.toggle(`indeterminate`,e===null),e===null){this.loadingProgress.removeAttribute(`aria-valuenow`);return}let n=Math.min(100,Math.max(0,Math.round(e)));this.loadingProgress.setAttribute(`aria-valuenow`,String(n)),this.loadingProgress.style.setProperty(`--progress`,`${n}%`)}setSavedProgress(e,t=0){this.hasSavedProgress=e,this.savedCompletedCount=t,this.savedProgress.hidden=!e,this.savedProgress.textContent=e?`${pS(this.persistenceAvailable?`saved`:`pageProgress`)} · ${pS(`threadsConnected`,{count:t,total:pm.length})}`:``,this.newJourneyButton.hidden=!e,this.refreshStartLabel()}setPersistenceStatus(e){this.persistenceAvailable=e,this.journalNote.textContent=pS(e?`journalNote`:`journalUnavailable`),this.setSavedProgress(this.hasSavedProgress,this.savedCompletedCount)}setStarted(){this.started=!0,this.intro.hidden=!0,this.hud.hidden=!1;for(let e of zS)this.modals[e].hidden=!0;this.layer.classList.add(`is-started`),this.clearInput(),this.startButton.blur(),this.onSound(this.preferences.sound)}setTransition(e){this.transitioning=e,this.layer.classList.toggle(`is-transition`,e),e&&this.clearInput(),this.syncPrompt()}setObjective(e,t=``){this.objectiveText.textContent!==e&&(this.objectiveText.textContent=e),this.objectiveDetail.textContent!==t&&(this.objectiveDetail.textContent=t),this.objectiveDetail.hidden=!t}setDestination(e,t,n=0){let r=!!e&&this.preferences.guides;if(this.compass.hidden=!r,!r){this.destinationKey=``;return}let i=`${e}${t===void 0?``:` · ${Math.max(0,Math.round(t))} m`}`;i!==this.destinationKey&&(this.destinationKey=i,this.compassLabel.textContent=i),this.compassDial.style.transform=`rotate(${n}rad)`}setPrompt(e){let t=e?`${e.subject}\u0000${e.action}`:``;t!==this.promptKey&&(this.promptKey=t,this.prompt=e,this.promptSubject.textContent=e?.subject??``,this.promptAction.textContent=e?.action??``,this.promptAction.hidden=!e?.action,this.touchInteract.setAttribute(`aria-label`,e?`${e.action} ${e.subject}`.trim():pS(`touchInteract`))),this.syncPrompt()}setInteraction(e){if(!e){this.setPrompt(null);return}let[t,...n]=e.split(` · `);this.setPrompt({subject:t,action:n.join(` · `)})}setSpool(e){if(this.spoolState=e,this.layer.classList.toggle(`is-carrying`,!!e),this.spoolMeter.hidden=!e,this.touchReel.hidden=!e,!e){this.spoolKey=``;return}let t=Math.min(1,Math.max(0,e.remaining)),n=`${e.color}|${Math.round(t*200)}|${e.taut}`;n!==this.spoolKey&&(this.spoolKey=n,this.spoolMeter.style.setProperty(`--thread`,e.color),this.layer.style.setProperty(`--carry`,e.color),this.ringFill.style.strokeDashoffset=String(100-t*100),this.spoolMeter.classList.toggle(`taut`,e.taut),this.spoolMeter.classList.toggle(`low`,t<.2&&!e.taut),this.spoolText.textContent=pS(e.taut?`reelTaut`:`reelHint`),this.spoolMeter.setAttribute(`aria-label`,pS(`spoolLeft`,{percent:Math.round(t*100)})),this.objectiveIcon.style.setProperty(`--thread`,e.color))}showNotice(e,t=4){this.noticeCopy=e,this.notice.textContent=mS(e),this.notice.hidden=!1,this.notice.classList.remove(`shown`),this.notice.offsetWidth,this.notice.classList.add(`shown`),this.noticeUntil=performance.now()+t*1e3}showCaption(e,t){this.captionCopy=e,this.caption.textContent=mS(e),this.caption.hidden=!1,this.caption.classList.remove(`shown`),this.caption.offsetWidth,this.caption.classList.add(`shown`),this.captionUntil=performance.now()+t*1e3,this.layer.classList.add(`is-captioning`)}showError(e,t){this.errorCopy=e,this.fatalError=!0,this.closeDialogue(),this.clearInput();for(let e of zS)this.modals[e].hidden=!0;this.interaction.hidden=!0,this.touchInteract.disabled=!0,this.ready=!1,this.startButton.disabled=!0,this.newJourneyButton.disabled=!0,this.error.replaceChildren();let n=document.createElement(`p`);if(n.textContent=mS(e),this.error.append(n),t){let e=document.createElement(`button`);e.className=`paper-button primary retry-button`,e.type=`button`,e.textContent=pS(`retry`),e.addEventListener(`click`,()=>{e.disabled=!0,t()}),this.error.append(e)}this.error.hidden=!1,this.error.querySelector(`button`)?.focus({preventScroll:!0}),this.loadingCopy=()=>pS(`notReady`),this.loadText.textContent=mS(this.loadingCopy)}showDialogue(e,t,n,r,i=()=>{}){this.currentDialogue&&this.closeDialogue(),this.currentDialogue={lines:t.length?[...t]:[`…`],index:0,action:n,onFinish:r,onCancel:i,characters:[],lineStarted:0,revealed:!1},this.dialogueName.textContent=e,this.dialogue.hidden=!1,this.layer.classList.add(`has-dialogue`),this.syncPrompt(),this.clearInput(),this.renderDialogue(),this.dialogueAction.focus({preventScroll:!0})}refreshDialogue(e,t,n){let r=this.currentDialogue;r&&(r.lines=t.length?[...t]:[`…`],r.index=Math.min(r.index,r.lines.length-1),r.action=n,r.characters=Array.from(r.lines[r.index]),r.revealed=!0,this.dialogueName.textContent=e,this.dialogueText.textContent=r.lines[r.index],this.dialogueStep.textContent=`${r.index+1} / ${r.lines.length}`,this.dialogueAction.textContent=r.index===r.lines.length-1?n:pS(`continue`))}closeDialogue(e=!0){let t=this.currentDialogue;this.currentDialogue=null,this.dialogue.hidden=!0,this.layer.classList.remove(`has-dialogue`),this.clearInput(),this.dialogueAction.blur(),t&&(e&&t.onCancel(),this.onDialogueClose(e))}setJournal(e){this.journalEntries=e,this.renderJournal()}showChapterEnd(e){this.allowPostcards(e),this.openModal(`chapter`)}allowPostcards(e){this.chapterHandlers=e,this.postcardButton.hidden=!1}async showPostcard(e,t){let n=++this.postcardToken;this.modals.chapter.hidden||(this.postcardFromChapter=!0),this.modals.chapter.hidden=!0,this.postcardCanvas=null,this.postcardSave.disabled=!0;let r=document.createElement(`p`);r.className=`postcard-wait`,r.textContent=pS(`postcardPreparing`),this.postcardPreview.replaceChildren(r),this.openModal(`postcard`);try{let r=await CS(e);if(n!==this.postcardToken)return;let i=DS(r,t);i.className=`postcard-canvas`,i.setAttribute(`role`,`img`),i.setAttribute(`aria-label`,`${t.title} · ${t.date}`),this.postcardCanvas=i,this.postcardPreview.replaceChildren(i),this.postcardSave.disabled=!1,this.postcardSave.focus({preventScroll:!0})}catch(e){console.error(e),n===this.postcardToken&&(this.closeModal(`postcard`),this.showNotice(()=>pS(`postcardFailed`),4))}}update(e){this.updateDialogueText();let t=performance.now();!this.notice.hidden&&t>=this.noticeUntil&&(this.notice.hidden=!0),!this.caption.hidden&&t>=this.captionUntil&&(this.caption.hidden=!0,this.layer.classList.remove(`is-captioning`)),this.syncPrompt(),this.blocked&&(this.input.x=0,this.input.y=0,this.input.sprint=!1,this.input.jump=!1)}wireControls(){let e=(e,t)=>this.layer.querySelectorAll(e).forEach(e=>e.addEventListener(`click`,t));this.startButton.addEventListener(`click`,()=>{this.ready&&this.onStart()}),this.dialogueAction.addEventListener(`click`,()=>this.advanceDialogue()),e(`.dialogue-close`,()=>this.closeDialogue()),e(`.interact-chip`,()=>{this.blocked||this.onInteract()}),this.touchInteract.addEventListener(`click`,()=>{this.blocked||this.onInteract()}),this.touchReel.addEventListener(`click`,()=>{this.blocked||this.onReel()}),this.layer.querySelector(`.touch-jump`).addEventListener(`pointerdown`,e=>{e.preventDefault(),this.blocked||(this.input.jump=!0)}),e(`.help-button`,()=>{this.blocked||this.openModal(`help`)}),e(`.journal-button`,()=>{this.blocked||this.openModal(`journal`)}),e(`.settings-button`,()=>{this.blocked||this.openModal(`settings`)}),e(`.help-sheet .close-button, .help-done`,()=>this.closeModal(`help`)),e(`.journal-close`,()=>this.closeModal(`journal`)),e(`.settings-close`,()=>this.closeModal(`settings`)),e(`.credits-open`,()=>this.openModal(`credits`)),e(`.credits-close`,()=>this.closeModal(`credits`)),e(`.reset-open, .new-journey-button`,()=>{(this.ready||this.started)&&this.openModal(`reset`)}),e(`.reset-cancel`,()=>this.closeModal(`reset`)),e(`.reset-confirm`,()=>{let e=this.resetFromChapter;this.closeModal(`reset`);for(let e of zS)this.modals[e].hidden=!0;this.closeDialogue(),this.clearInput(),this.setSavedProgress(!1,0),e&&this.chapterHandlers?this.chapterHandlers.onRestart():this.onRestart()}),e(`.chapter-postcard`,()=>this.requestPostcard()),e(`.chapter-continue`,()=>this.finishChapter()),e(`.chapter-restart`,()=>{this.resetFromChapter=!0,this.openModal(`reset`)}),e(`.postcard-button`,()=>{this.blocked||this.requestPostcard()}),e(`.postcard-x`,()=>this.closePostcard(!1)),e(`.postcard-wander`,()=>this.closePostcard(!0)),this.postcardSave.addEventListener(`click`,()=>{this.savePostcardFile()}),this.soundSwitch.addEventListener(`click`,()=>{this.preferences.sound=!this.preferences.sound,WS(this.preferences),this.refreshSwitches(),this.onSound(this.preferences.sound)}),this.guidesSwitch.addEventListener(`click`,()=>{this.preferences.guides=!this.preferences.guides,WS(this.preferences),this.refreshSwitches(),this.preferences.guides||(this.compass.hidden=!0)})}wireKeyboard(){window.addEventListener(`keydown`,e=>this.keyDown(e)),window.addEventListener(`keyup`,e=>{this.keys.delete(e.code),this.refreshInput()}),window.addEventListener(`blur`,()=>this.clearInput()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.clearInput()})}wireJoystick(){this.joystick.addEventListener(`pointerdown`,e=>{if(!(this.blocked||this.joystickPointer!==null)){this.joystickPointer=e.pointerId;try{this.joystick.setPointerCapture(e.pointerId)}catch{}this.moveJoystick(e)}}),this.joystick.addEventListener(`pointermove`,e=>{this.joystickPointer===e.pointerId&&this.moveJoystick(e)});let e=e=>{e.pointerId===this.joystickPointer&&(this.joystickPointer=null,this.joystickInput={x:0,y:0},this.joystickKnob.style.transform=`translate(0px, 0px)`,this.refreshInput())};this.joystick.addEventListener(`pointerup`,e),this.joystick.addEventListener(`pointercancel`,e),this.joystick.addEventListener(`lostpointercapture`,e)}buildLanguagePickers(){this.layer.querySelectorAll(`.language-picker`).forEach(e=>{let t=e.classList.contains(`title-language`);for(let n of Kx){let r=document.createElement(`button`);r.type=`button`,r.className=`language-pill`,r.dataset.language=n.code,r.lang=n.tag,r.textContent=t?VS[n.code]:n.label,r.title=n.label,r.addEventListener(`click`,()=>tS(n.code)),e.append(r)}})}refreshStartLabel(){this.startLabel.textContent=pS(this.ready?this.hasSavedProgress?`resume`:`start`:`prepare`)}refreshSwitches(){let e=(e,t)=>{e.setAttribute(`aria-checked`,String(t)),e.classList.toggle(`on`,t),e.querySelector(`.switch-label`).textContent=pS(t?`on`:`off`)};e(this.soundSwitch,this.preferences.sound),e(this.guidesSwitch,this.preferences.guides)}refreshLanguage(){if(this.layer.querySelectorAll(`[data-copy]`).forEach(e=>{e.textContent=pS(e.dataset.copy)}),this.layer.querySelectorAll(`[data-story]`).forEach(e=>{e.textContent=sS(e.dataset.story)}),this.layer.querySelectorAll(`[data-copy-aria]`).forEach(e=>e.setAttribute(`aria-label`,pS(e.dataset.copyAria))),this.layer.querySelectorAll(`[data-copy-title]`).forEach(e=>{e.title=pS(e.dataset.copyTitle)}),this.layer.querySelectorAll(`[data-copy-inspired]`).forEach(e=>this.fillInspired(e,e.dataset.copyInspired)),this.layer.querySelectorAll(`.language-pill`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.language===eS()))),this.refreshStartLabel(),this.refreshSwitches(),this.loadText.textContent=mS(this.loadingCopy),this.setPersistenceStatus(this.persistenceAvailable),this.renderJournal(),this.spoolState&&(this.spoolKey=``,this.setSpool(this.spoolState)),this.prompt===null&&this.touchInteract.setAttribute(`aria-label`,pS(`touchInteract`)),this.notice.hidden||(this.notice.textContent=mS(this.noticeCopy)),this.caption.hidden||(this.caption.textContent=mS(this.captionCopy)),!this.error.hidden){this.error.querySelector(`p`).textContent=mS(this.errorCopy);let e=this.error.querySelector(`.retry-button`);e&&(e.textContent=pS(`retry`))}this.currentDialogue&&this.currentDialogue.index<this.currentDialogue.lines.length-1&&(this.dialogueAction.textContent=pS(`continue`)),document.documentElement.dataset.lang=Jx(eS())}fillInspired(e,t){let n=pS(t),r=`Messenger`,i=n.indexOf(r);if(i<0){e.textContent=n;return}let a=document.createElement(`a`);a.href=`https://messenger.abeto.co/`,a.target=`_blank`,a.rel=`noopener noreferrer`,a.textContent=r,e.replaceChildren(n.slice(0,i),a,n.slice(i+9))}renderJournal(){let e=this.journalEntries.filter(e=>e.status===`done`).length;this.journalCount.textContent=pS(`journalCount`,{count:e,total:this.journalEntries.length||pm.length});let t=new Map;for(let e of this.journalEntries)t.set(e.district,[...t.get(e.district)??[],e]);let n=document.createDocumentFragment();for(let[e,r]of t){let t=document.createElement(`section`);t.className=`journal-group`;let i=document.createElement(`h3`);i.textContent=e;let a=document.createElement(`ul`);for(let e of r){let t=document.createElement(`li`);t.className=`journal-entry ${e.status}`,t.style.setProperty(`--thread`,e.color);let n=document.createElement(`span`);n.className=`thread-dot`,n.setAttribute(`aria-hidden`,`true`);let r=document.createElement(`span`);r.className=`entry-title`,r.textContent=e.title;let i=document.createElement(`span`);i.className=`entry-status`,i.textContent=pS(e.status===`done`?`statusDone`:e.status===`available`?`statusAvailable`:`statusLocked`),t.append(n,r,i),a.append(t)}t.append(i,a),n.append(t)}this.journalList.replaceChildren(n)}openModal(e){e===`reset`&&(this.resetFromChapter=!this.modals.chapter.hidden),this.modalOpen||(this.returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null),this.modals[e].hidden=!1,this.layer.classList.add(`has-modal`),this.clearInput(),this.syncPrompt(),this.modals[e].querySelector(`.primary:not(:disabled), .close-button, button:not(:disabled)`)?.focus({preventScroll:!0})}closeModal(e){if(this.modals[e].hidden=!0,this.layer.classList.toggle(`has-modal`,this.modalOpen),this.clearInput(),!this.modalOpen)this.started?document.activeElement?.blur?.():this.returnFocus?.focus({preventScroll:!0}),this.returnFocus=null;else{let e=zS.find(e=>!this.modals[e].hidden);this.modals[e].querySelector(`.primary:not(:disabled), .close-button, button:not(:disabled)`)?.focus({preventScroll:!0})}}finishChapter(){this.closeModal(`chapter`),this.chapterHandlers?.onContinue()}requestPostcard(){this.postcardFromChapter=!this.modals.chapter.hidden,this.modals.chapter.hidden=!0,this.chapterHandlers?.onPostcard()}closePostcard(e){this.postcardToken++,this.closeModal(`postcard`),e?this.chapterHandlers?.onContinue():this.postcardFromChapter&&this.openModal(`chapter`)}async savePostcardFile(){if(this.postcardCanvas){this.postcardSave.disabled=!0;try{let e=new Date().toISOString().slice(0,10).replaceAll(`-`,``),t=await kS(this.postcardCanvas,`unspool-postcard-${e}.png`,sS(`postcard.title`));t===`downloaded`?this.showNotice(()=>pS(`postcardSaved`),3):t===`shared`&&this.showNotice(()=>pS(`postcardShared`),3)}catch(e){console.error(e),this.showNotice(()=>pS(`postcardFailed`),4)}this.postcardSave.disabled=!1}}syncPrompt(){let e=!!this.prompt&&!this.blocked;this.interaction.hidden===e&&(this.interaction.hidden=!e),this.touchInteract.disabled===e&&(this.touchInteract.disabled=!e)}keyDown(e){if(e.code===`Tab`){this.trapFocus(e);return}if(e.metaKey||e.ctrlKey||e.altKey||e.target instanceof HTMLElement&&e.target.closest(`a[href]`)&&e.code===`Enter`||!this.dialogueOpen&&e.target instanceof HTMLButtonElement&&(e.code===`Enter`||e.code===`Space`&&this.blocked))return;if([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`,`KeyE`,`KeyR`,`KeyJ`,`KeyH`,`Enter`,`Escape`,`ShiftLeft`,`ShiftRight`].includes(e.code)&&e.preventDefault(),e.code===`Escape`){let e=zS.find(e=>!this.modals[e].hidden);e===`credits`||e===`reset`||e===`settings`||e===`journal`||e===`help`?this.closeModal(e):e===`postcard`?this.closePostcard(!1):e===`chapter`?this.finishChapter():this.dialogueOpen?this.closeDialogue():this.started&&!this.fatalError&&!this.transitioning&&this.openModal(`settings`);return}if(this.modals.credits.hidden===!1||this.modals.reset.hidden===!1)return;let t=t=>this.started&&!this.fatalError&&!this.dialogueOpen&&!this.transitioning&&!e.repeat&&zS.every(e=>e===t||this.modals[e].hidden);e.code===`KeyJ`&&t(`journal`)?this.modals.journal.hidden?this.openModal(`journal`):this.closeModal(`journal`):e.code===`KeyH`&&t(`help`)?this.modals.help.hidden?this.openModal(`help`):this.closeModal(`help`):(e.code===`Enter`||e.code===`KeyE`)&&!e.repeat?this.dialogueOpen?this.advanceDialogue():!this.started&&this.ready&&!this.modalOpen?this.onStart():!this.blocked&&e.code===`KeyE`&&this.onInteract():e.code===`KeyR`?!e.repeat&&!this.blocked&&this.onReel():this.blocked||(e.code===`Space`&&!e.repeat&&(this.input.jump=!0),this.keys.add(e.code),this.refreshInput())}refreshInput(){if(this.blocked){this.input.x=this.input.y=0,this.input.sprint=!1;return}let e=(...e)=>+!!e.some(e=>this.keys.has(e)),t=e(`KeyD`,`ArrowRight`)-e(`KeyA`,`ArrowLeft`),n=e(`KeyW`,`ArrowUp`)-e(`KeyS`,`ArrowDown`);this.input.x=t||this.joystickInput.x,this.input.y=n||this.joystickInput.y,this.input.sprint=!!e(`ShiftLeft`,`ShiftRight`)}clearInput(){this.keys.clear(),this.joystickInput={x:0,y:0},this.joystickPointer=null,this.joystickKnob.style.transform=`translate(0px, 0px)`,this.input.x=this.input.y=0,this.input.jump=!1,this.input.sprint=!1}moveJoystick(e){e.preventDefault();let t=this.joystick.getBoundingClientRect(),n=t.width*.3,r=e.clientX-(t.left+t.width/2),i=e.clientY-(t.top+t.height/2),a=Math.hypot(r,i);a>n&&(r*=n/a,i*=n/a),this.joystickInput.x=Math.abs(r)<n*.12?0:r/n,this.joystickInput.y=Math.abs(i)<n*.12?0:-i/n,this.joystickKnob.style.transform=`translate(${r}px, ${i}px)`,this.refreshInput()}renderDialogue(){if(!this.currentDialogue)return;let{lines:e,index:t,action:n}=this.currentDialogue;this.currentDialogue.characters=Array.from(e[t]),this.currentDialogue.lineStarted=performance.now(),this.currentDialogue.revealed=this.reducedMotion,this.dialogueText.textContent=this.reducedMotion?e[t]:``,this.dialogueStep.textContent=`${t+1} / ${e.length}`,this.dialogueAction.textContent=t===e.length-1?n:pS(`continue`),this.onDialogueLine(e[t],t)}updateDialogueText(){let e=this.currentDialogue;if(!e||e.revealed)return;let t=Math.min(e.characters.length,Math.floor((performance.now()-e.lineStarted)/28));this.dialogueText.textContent=e.characters.slice(0,t).join(``),t>=e.characters.length&&(e.revealed=!0)}advanceDialogue(){if(!this.currentDialogue)return;if(!this.currentDialogue.revealed){this.currentDialogue.revealed=!0,this.dialogueText.textContent=this.currentDialogue.lines[this.currentDialogue.index];return}if(this.currentDialogue.index<this.currentDialogue.lines.length-1){this.currentDialogue.index++,this.renderDialogue();return}let e=this.currentDialogue.onFinish;this.closeDialogue(!1),e()}trapFocus(e){let t=zS.find(e=>!this.modals[e].hidden),n=t?this.modals[t]:this.dialogueOpen?this.dialogue:null;if(!n)return;let r=[...n.querySelectorAll(`button:not(:disabled), a[href]`)].filter(e=>e.offsetParent!==null||e===document.activeElement);if(!r.length)return;let i=r.indexOf(document.activeElement),a=i<0?e.shiftKey?r.length-1:0:(i+(e.shiftKey?-1:1)+r.length)%r.length;e.preventDefault(),r[a].focus()}},KS=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),qS=(e,t,n)=>e+(t-e)*n;function JS(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var YS=e=>440*2**((e-69)/12),XS=[0,2,4,7,9];function ZS(e){let t=Math.floor(e),n=Math.floor(t/XS.length);return XS[(t%XS.length+XS.length)%XS.length]+12*n}var QS={power:{base:72,offset:0,timbre:`bell`,order:0},water:{base:60,offset:1,timbre:`marimba`,order:1},lights:{base:72,offset:2,timbre:`celesta`,order:2},voice:{base:60,offset:3,timbre:`flute`,order:3},root:{base:48,offset:4,timbre:`kalimba`,order:0}},$S=[[2,3,4,3,2,1,2,0],[0,1,2,3,2,3,4,3],[4,3,2,3,1,2,0,1],[2,4,3,2,3,5,4,3]];function eC(e,t=0){let n=Math.max(0,Math.floor(Number.isFinite(e)?e:0)),r=Math.floor(n/8),i=$S[(r+t)%$S.length],a=Math.floor(r/$S.length)%2;return i[n%8]+a}function tC(e,t){let n=QS[t];return n.base+ZS(eC(e,n.order)+n.offset)}var nC=[{name:`C`,root:48,fifth:55,ninth:62,third:64,seventh:71,sparkle:79},{name:`Am`,root:45,fifth:52,ninth:59,third:60,seventh:67,sparkle:76},{name:`F`,root:41,fifth:48,ninth:55,third:57,seventh:64,sparkle:72},{name:`G`,root:43,fifth:50,ninth:57,third:59,seventh:64,sparkle:74}],rC=e=>(e+1)%nC.length,iC=.22,aC=.4,oC=(e,t)=>{let n=qS(9.5,7,KS(Number.isFinite(e)?e:0));return n+t()*(13-n)},sC=e=>[...new Set(e)].sort((e,t)=>e-t);function cC(e,t){if(t<=0)return sC([e.root,e.fifth,e.root+12]);let n=sC([e.root,e.fifth,e.ninth,e.third,e.seventh,e.sparkle]);return sC([...n,...n.map(e=>e+12)])}function lC(e,t,n){let r=KS(Number.isFinite(t)?t:0),i=nC[((Number.isFinite(e)?Math.floor(e):0)%nC.length+nC.length)%nC.length],a=cC(i,r),o=3+Math.round(3*r),s=3+Math.floor(n()*(o-2)),c=s-1,l=Math.max(0,a.length-c),u=.75+.25*r,d=Math.min(l,Math.floor(n()*(l+1)*u)),f=a.slice(d,d+c),p=f[f.length-1],m=a.filter(e=>e<p&&e>=f[0]),h=m.length?m[m.length-1]:f[0],g=qS(.2,.32,r),_=qS(aC,.32,r),v=[],y=0;for(let e=0;e<s;e++)v.push({midi:e<c?f[e]:h,offset:y,velocity:g*(.9+n()*.2)}),e<s-1&&(y+=iC+n()*(_-iC));return v}var uC=(e,t)=>{let n=KS(e);return qS(18,9,n)+t()*qS(18,8,n)};function dC(e,t){let n=e<.3?[67,72,79]:e<.7?[72,74,76,79,81,84]:[74,76,79,81,84,86,88,91];return n[Math.floor(t()*n.length)%n.length]}var fC=e=>qS(.18,.36,KS(e)),pC=[{midi:76,t:0,dur:.6,vel:.7},{midi:79,t:.45,dur:.6,vel:.7},{midi:81,t:.9,dur:.6,vel:.75},{midi:79,t:1.35,dur:.6,vel:.65},{midi:76,t:1.8,dur:1.2,vel:.7},{midi:74,t:2.85,dur:.6,vel:.65},{midi:76,t:3.3,dur:.6,vel:.7},{midi:79,t:3.75,dur:.6,vel:.75},{midi:81,t:4.2,dur:.6,vel:.75},{midi:84,t:4.65,dur:1.5,vel:.85},{midi:81,t:6.3,dur:.5,vel:.65},{midi:79,t:6.7,dur:.5,vel:.65},{midi:76,t:7.1,dur:.5,vel:.65},{midi:79,t:7.5,dur:.6,vel:.7},{midi:84,t:8.1,dur:2.6,vel:.9}],mC=[{t:0,dur:3.2,midis:[48,55,64]},{t:2.8,dur:3.6,midis:[45,52,60,67]},{t:6.2,dur:2.2,midis:[41,48,57,64]},{t:8,dur:4.8,midis:[48,55,64,71]}],hC=[[800,1250],[550,1800],[330,2300],[520,950],[360,800]],gC={low:{base:112,wave:`sawtooth`,formant:.88,dur:[.07,.11],gap:[.02,.05],wordBreak:.16,wordGap:.09,shape:`speech`,gain:1},mid:{base:172,wave:`sawtooth`,formant:1,dur:[.065,.1],gap:[.02,.05],wordBreak:.16,wordGap:.08,shape:`speech`,gain:.95},high:{base:262,wave:`sawtooth`,formant:1.12,dur:[.06,.095],gap:[.02,.045],wordBreak:.18,wordGap:.08,shape:`speech`,gain:.85},child:{base:392,wave:`triangle`,formant:1.28,dur:[.05,.085],gap:[.018,.04],wordBreak:.2,wordGap:.07,shape:`speech`,gain:1.1},cat:{base:560,wave:`sawtooth`,formant:1,dur:[.2,.32],gap:[.28,.6],wordBreak:0,wordGap:0,shape:`meow`,gain:.8}},_C=[-2,-1,-1,0,1,1,2],vC=[-4,5];function yC(e,t){let n=gC[e],r=JS(t),i=0;return()=>{n.shape===`meow`?i=Math.floor(r()*6)-2:(i+=_C[Math.floor(r()*_C.length)],Math.abs(i)>3&&r()<.5&&(i-=Math.sign(i)),i=KS(i,vC[0],vC[1]));let e=n.base*2**(i/12),t=qS(n.dur[0],n.dur[1],r()),a=qS(n.gap[0],n.gap[1],r());r()<n.wordBreak&&(a+=n.wordGap*(.7+r()*.6));let o=Math.floor(r()*hC.length),s,c,l,u=o;if(n.shape===`meow`)s=e*.82,c=e*1.28,l=e*.8,u=0;else{let t=(r()-.4)*.12;s=e*.97,c=e*1.03,l=e*(1+t)}let d=n.shape===`meow`?hC[1]:hC[o],f=hC[u];return{freq:s,peakFreq:c,endFreq:l,dur:t,gap:a,f1:d[0]*n.formant,f2:d[1]*n.formant,f1End:f[0]*n.formant,f2End:f[1]*n.formant,gain:n.gain*(.85+r()*.3)}}}var bC=class{capacity;ends=[];constructor(e){this.capacity=e}active(e){return this.ends=this.ends.filter(t=>t>e),this.ends.length}limit(e){return e>=2?Math.ceil(this.capacity*1.35):e>=1?this.capacity:Math.floor(this.capacity*.6)}acquire(e,t,n=1){return this.active(e)>=this.limit(n)?!1:(this.ends.push(e+Math.max(.01,t)),!0)}reset(){this.ends=[]}},xC=.08,SC=1.2,CC=1.8,wC=class{engine;music;beds=null;chord=0;chordClock=0;sparkleClock=4;phraseClock=8;phraseBusy=0;controlClock=1;rng=JS(659918);loop=null;constructor(e,t){this.engine=e,this.music=t}update(e,t){let n=this.beds??=this.build(t),r=Math.min(e.dt,.25),i=KS(e.life??0),a=e.active??!0;this.chordClock+=r,this.controlClock+=r,this.sparkleClock-=r,this.phraseClock-=r,this.phraseBusy=Math.max(0,this.phraseBusy-r),this.chordClock>=16&&(this.chordClock=0,this.chord=rC(this.chord));let o=this.engine.samples.has(`music.loop`);if(o&&!this.loop&&(this.loop=this.engine.samples.play(t.ctx,t.music.input,`music.loop`)),this.phraseClock<=0&&(this.phraseClock=oC(i,this.rng),a&&!o)){let e=lC(this.chord,i,this.rng);if(this.music.phrase(t,e)){let t=e[e.length-1].offset+SC;this.phraseBusy=Math.max(this.phraseBusy,t),this.sparkleClock=Math.max(this.sparkleClock,t+CC)}}if(this.sparkleClock<=0&&(this.sparkleClock=uC(i,this.rng),a&&this.phraseBusy<=0&&this.phraseClock>CC&&this.music.twinkle(t,dC(i,this.rng),fC(i))),this.controlClock<xC)return;this.controlClock=0;let s=t.ctx.currentTime;t.ambient.input.gain.setTargetAtTime(a?1:.4,s,.5);let c=.33*KS(e.waterNear??+!!e.water);n.seaGain.gain.setTargetAtTime(c,s,1.6),n.foamGain.gain.setTargetAtTime(c*.35,s,1.6);let l=KS(e.moving/1.3),u=.02+.035*l+(e.grounded?0:.07);n.windGain.gain.setTargetAtTime(u,s,.7),n.windFilter.frequency.setTargetAtTime(420+260*l+(e.grounded?0:300),s,.8)}build(e){let{ctx:t}=e,n=[],r=e.ambient.input,i=e=>(e.start(),n.push(e),e),a=e=>{let r=t.createBufferSource();return r.buffer=this.engine.noise(e),r.loop=!0,r.start(0,Math.random()*3),n.push(r),r},o=t.createBiquadFilter();o.type=`lowpass`,o.frequency.value=650,o.Q.value=.5;let s=t.createGain();s.gain.value=.62;let c=t.createGain();c.gain.value=0,a(`brown`).connect(o).connect(s).connect(c).connect(r);let l=i(t.createOscillator());l.frequency.value=.125;let u=t.createGain();u.gain.value=.38,l.connect(u).connect(s.gain);let d=t.createGain();d.gain.value=350,l.connect(d).connect(o.frequency);let f=t.createBiquadFilter();f.type=`highpass`,f.frequency.value=1800;let p=t.createBiquadFilter();p.type=`lowpass`,p.frequency.value=5200;let m=t.createGain();m.gain.value=.5;let h=t.createGain();h.gain.value=0,a(`white`).connect(f).connect(p).connect(m).connect(h).connect(r);let g=i(t.createOscillator());g.frequency.value=.131;let _=t.createGain();_.gain.value=.5,g.connect(_).connect(m.gain);let v=t.createBiquadFilter();v.type=`bandpass`,v.frequency.value=460,v.Q.value=.6;let y=t.createGain();y.gain.value=.6;let b=t.createGain();b.gain.value=.02,a(`pink`).connect(v).connect(y).connect(b).connect(r);let x=i(t.createOscillator());x.frequency.value=.063;let S=t.createGain();S.gain.value=.4,x.connect(S).connect(y.gain);let C=t.createGain();return C.gain.value=180,x.connect(C).connect(v.frequency),{seaGain:c,foamGain:h,windGain:b,windFilter:v,sources:n}}stop(e){if(!e||!this.beds)return;let t=e.ctx.currentTime;this.beds.seaGain.gain.setTargetAtTime(0,t,.2),this.beds.foamGain.gain.setTargetAtTime(0,t,.2),this.beds.windGain.gain.setTargetAtTime(0,t,.2)}},TC=[`ui.click`,`ui.open`,`ui.close`,`ui.paper`,`ui.start`,`ui.hover`,`ui.toggle`,`ui.shutter`,`ui.stamp`,`step`,`jump`,`land`,`thread.pickup`,`thread.reel`,`thread.taut`,`connect`,`revive`,`chapterComplete`,`music.loop`],EC=class{entries=new Map;register(e,t,n={}){if(!TC.includes(e))throw Error(`Unknown sound event: ${e}`);this.entries.set(e,{url:t,options:n,state:`idle`})}unregister(e){this.entries.delete(e)}has(e){return this.entries.has(e)}registered(){return[...this.entries.keys()]}url(e){return this.entries.get(e)?.url}ready(e){return this.entries.get(e)?.state===`ready`}async preload(e,t=this.registered()){await Promise.all(t.map(t=>this.load(e,t)))}async load(e,t){let n=this.entries.get(t);if(n&&n.state!==`loading`&&n.state!==`ready`){n.state=`loading`;try{let t=await fetch(n.url);if(!t.ok)throw Error(`HTTP ${t.status}`);n.buffer=await e.decodeAudioData(await t.arrayBuffer()),n.state=`ready`}catch{n.state=`failed`}}}play(e,t,n,r=1){let i=this.entries.get(n);if(!i)return null;if(i.state===`idle`)return this.load(e,n),null;if(i.state!==`ready`||!i.buffer)return null;let a=e.createBufferSource();a.buffer=i.buffer,a.loop=!!i.options.loop;let o=i.options.rateJitter??0;o&&(a.playbackRate.value=1+(Math.random()*2-1)*o);let s=e.createGain();return s.gain.value=(i.options.gain??1)*r,a.connect(s).connect(t),a.onended=()=>{a.disconnect(),s.disconnect()},a.start(),a}},DC=.8,OC={sfx:.9,music:.8,ambient:.62,speech:.7},kC={sfx:.16,music:.34,ambient:.3,speech:.07};function AC(){let e=typeof navigator>`u`?void 0:navigator;return!e?.userActivation||e.userActivation.hasBeenActive}function jC(){let e=globalThis;return e.AudioContext??e.webkitAudioContext}var MC=class{options;ctx=null;enabled=!0;started=!1;paused=!1;budget=new bC(28);samples=new EC;graph=null;failed=!1;locked=!1;offline=!1;resumeToken=0;unlockArmed=!1;noises=new Map;plucks=new Map;constructor(e={}){this.options=e}get time(){return this.ctx?.currentTime??0}ensure(){if(this.graph)return this.graph;if(this.failed||!this.started&&!AC())return null;try{let e=jC();if(!this.options.createContext&&!e)return this.failed=!0,null;let t=this.options.createContext?this.options.createContext():new e({latencyHint:`interactive`});this.ctx=t,this.offline=typeof OfflineAudioContext<`u`&&t instanceof OfflineAudioContext,this.graph=this.build(t),t.onstatechange=()=>{t.state===`running`&&(this.locked=!1)},this.applyRunState()}catch{this.failed=!0,this.ctx=null,this.graph=null}return this.graph}live(){let e=this.graph??this.ensure();return!e||!this.enabled||this.paused||this.locked||e.ctx.state===`closed`?null:e}start(){this.started=!0,this.ensure()&&this.applyRunState()}setEnabled(e){this.enabled=e,this.applyRunState()}setPaused(e){this.paused=e,this.applyRunState()}dispose(){let e=this.ctx;this.graph=null,this.ctx=null,this.failed=!0,e&&e.state!==`closed`&&e.close().catch(()=>{})}claim(e,t=1){return this.budget.acquire(this.time,e,t)}applyRunState(){let e=this.graph,t=this.ctx;if(!e||!t||t.state===`closed`)return;let n=t.currentTime;e.master.gain.cancelScheduledValues(n),e.master.gain.setTargetAtTime(this.enabled?DC:0,n,.05),!this.offline&&(this.enabled&&!this.paused?t.state!==`running`&&this.requestResume():this.paused?t.suspend().catch(()=>{}):setTimeout(()=>{!this.enabled&&t.state===`running`&&t.suspend().catch(()=>{})},420))}requestResume(){let e=this.ctx;if(!e||e.state===`running`||e.state===`closed`)return;let t=++this.resumeToken;e.resume().then(()=>{t===this.resumeToken&&e.state===`running`&&(this.locked=!1)}).catch(()=>{this.locked=!0,this.armUnlock()}),setTimeout(()=>{t===this.resumeToken&&e.state===`suspended`&&this.enabled&&!this.paused&&(this.locked=!0,this.armUnlock())},450)}armUnlock(){if(this.unlockArmed||typeof window>`u`)return;this.unlockArmed=!0;let e=[`pointerdown`,`keydown`,`touchend`],t=()=>{let e=this.ctx;e?e.resume().then(()=>{e.state===`running`&&(this.locked=!1,n())}).catch(()=>{}):n()},n=()=>{this.unlockArmed=!1;for(let n of e)window.removeEventListener(n,t,!0)};for(let n of e)window.addEventListener(n,t,!0)}build(e){let t=e.createGain();t.gain.value=0;let n=e.createDynamicsCompressor();n.threshold.value=-20,n.knee.value=18,n.ratio.value=3.2,n.attack.value=.006,n.release.value=.28,t.connect(n).connect(e.destination);let r=e.createGain(),i=e.createDelay(.1);i.delayTime.value=.022;let a=e.createConvolver();a.buffer=NC(e);let o=e.createGain();o.gain.value=.85,r.connect(i).connect(a).connect(o).connect(t);let s=(n,i)=>{let a=e.createGain();a.gain.value=n,a.connect(t);let o=e.createGain();return o.gain.value=i,a.connect(o).connect(r),{input:a}},c=s(OC.sfx,kC.sfx),l=s(OC.music,kC.music),u=s(OC.ambient,kC.ambient),d=s(OC.speech,kC.speech),f=e.createGain();f.gain.value=.2;let p=e.createDelay(1);p.delayTime.value=.31;let m=e.createBiquadFilter();m.type=`lowpass`,m.frequency.value=2400;let h=e.createGain();h.gain.value=.3;let g=e.createGain();return g.gain.value=.8,l.input.connect(f).connect(p),p.connect(m).connect(h).connect(p),m.connect(g).connect(t),{ctx:e,master:t,sfx:c,music:l,ambient:u,speech:d,reverbIn:r}}noise(e){let t=this.ctx;if(!t)return null;let n=this.noises.get(e);if(n)return n;let r=Math.floor(t.sampleRate*4),i=t.createBuffer(1,r,t.sampleRate),a=i.getChannelData(0),o=JS(e===`white`?11:e===`pink`?23:37),s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0;for(let t=0;t<r;t++){let n=o()*2-1,r=n;e===`pink`?(s=.99886*s+n*.0555179,c=.99332*c+n*.0750759,l=.969*l+n*.153852,u=.8665*u+n*.3104856,d=.55*d+n*.5329522,f=-.7616*f-n*.016898,r=s+c+l+u+d+f+p+n*.5362,p=n*.115926):e===`brown`&&(m=(m+.02*n)/1.02,r=m*3.5),a[t]=r,h=Math.max(h,Math.abs(r))}let g=.9/(h||1);for(let e=0;e<r;e++)a[e]*=g;let _=Math.floor(t.sampleRate*.05);for(let e=0;e<_;e++){let t=e/_;a[r-_+e]=a[r-_+e]*(1-t)+a[e]*t}return this.noises.set(e,i),i}pluck(e){let t=this.ctx;if(!t)return null;let n=Math.round(e),r=this.plucks.get(n);if(r)return r;let i=t.sampleRate,a=Math.floor(i*1.4),o=Math.max(2,Math.round(i/n)),s=t.createBuffer(1,a,i),c=s.getChannelData(0),l=JS(n),u=0;for(let e=0;e<o;e++)u+=(l()*2-1-u)*.55,c[e]=u;for(let e=o;e<a;e++)c[e]=.5*(c[e-o]+c[e-o+1])*.9965;let d=0;for(let e=0;e<a;e++)d=Math.max(d,Math.abs(c[e]));let f=.9/(d||1);for(let e=0;e<a;e++)c[e]*=f;return this.plucks.set(n,s),s}};function NC(e,t=2.4,n=2.8){let r=e.sampleRate,i=Math.floor(r*t),a=e.createBuffer(2,i,r);for(let e=0;e<2;e++){let t=a.getChannelData(e),o=JS(101+e*17),s=0;for(let e=0;e<i;e++){let r=e/i,a=.9-.8*Math.min(1,r*1.15);s+=(o()*2-1-s)*a,t[e]=s*(1-r)**n}for(let[n,a]of[[11,.6],[23,.45],[37,.35],[53,.25]]){let o=Math.floor(r*(n+e*3)/1e3);o<i&&(t[o]+=a*(e?-1:1))}}return a}var PC=class{engine;synth;constructor(e,t){this.engine=e,this.synth=t}note(e,t,n,r={}){let{synth:i}=this,a=r.bus??e.music,o=YS(n),s=Math.max(.05,Math.min(1,r.velocity??.7))*(.92+Math.random()*.16),c=r.start??e.ctx.currentTime,l=(Math.random()-.5)*8,u={start:c,pan:r.pan??(Math.random()-.5)*.3,wet:r.wet,detune:l};switch(t){case`bell`:i.tone(e,a,{...u,freq:o,attack:.002,decay:1.5,gain:.1*s}),i.tone(e,a,{...u,freq:o*2.76,attack:.002,decay:.55,gain:.045*s}),i.tone(e,a,{...u,freq:o*5.4,attack:.001,decay:.2,gain:.022*s}),i.noise(e,a,{start:c,attack:.001,decay:.012,gain:.02*s,filter:{type:`highpass`,freq:6e3},wet:r.wet});break;case`marimba`:i.tone(e,a,{...u,freq:o,attack:.003,decay:.55,gain:.15*s,lowpass:3200}),i.tone(e,a,{...u,freq:o*4,attack:.002,decay:.1,gain:.04*s}),i.noise(e,a,{start:c,attack:.002,decay:.03,gain:.035*s,color:`brown`,filter:{type:`bandpass`,freq:Math.min(2e3,o*1.5),q:1.4},wet:r.wet});break;case`celesta`:this.fmChime(e,a,o,s,c,r.wet,u.pan);break;case`flute`:i.tone(e,a,{...u,freq:o,type:`triangle`,attack:.045,hold:.1,decay:.45,gain:.1*s,lowpass:2600,vibrato:{cents:9,rate:5.3}}),i.tone(e,a,{...u,freq:o*2,attack:.06,decay:.3,gain:.018*s}),i.noise(e,a,{start:c,attack:.03,decay:.16,gain:.014*s,filter:{type:`bandpass`,freq:o*2,q:2},wet:r.wet});break;case`kalimba`:i.tone(e,a,{...u,freq:o,attack:.002,decay:.85,gain:.17*s,lowpass:2400}),i.tone(e,a,{...u,freq:o*5.9,attack:.001,decay:.07,gain:.03*s}),i.noise(e,a,{start:c,attack:.002,decay:.035,gain:.03*s,color:`pink`,filter:{type:`bandpass`,freq:900,q:1.2},wet:r.wet})}}fmChime(e,t,n,r,i,a,o){let{ctx:s}=e,c=Math.max(i,s.currentTime),l=s.createOscillator();l.frequency.value=n;let u=s.createOscillator();u.frequency.value=n*3.5;let d=s.createGain();d.gain.setValueAtTime(n*1.5,c),d.gain.exponentialRampToValueAtTime(Math.max(1,n*.04),c+.4);let f=s.createGain();f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(.085*r,c+.003),f.gain.exponentialRampToValueAtTime(1e-4,c+1.25);let p=[l,u,d,f];u.connect(d).connect(l.frequency),l.connect(f);let m=f;if(typeof s.createStereoPanner==`function`){let e=s.createStereoPanner();e.pan.value=o,f.connect(e),p.push(e),m=e}if(m.connect(t.input),a){let t=s.createGain();t.gain.value=a,m.connect(t).connect(e.reverbIn),p.push(t)}l.onended=()=>{for(let e of p)e.disconnect()},l.start(c),u.start(c),l.stop(c+1.3),u.stop(c+1.3),this.synth.tone(e,t,{start:c,freq:n*2,attack:.002,decay:.5,gain:.02*r,pan:o,wet:a})}threadStep(e,t,n){if(!this.engine.claim(1.2,1))return;let r=QS[n],i=tC(t,n),a=Math.max(-.35,Math.min(.35,(i-66)/40));this.note(e,r.timbre,i,{velocity:.6+Math.random()*.15,pan:a,wet:.12})}twinkle(e,t,n){this.engine.claim(1.5,0)&&this.note(e,`celesta`,t,{velocity:n,wet:.7,pan:(Math.random()-.5)*.9})}phrase(e,t){if(t.length===0)return!0;let n=t[t.length-1].offset+1.2;if(!this.engine.claim(n,0))return!1;let r=e.ctx.currentTime+.02;for(let n of t){let t=Math.max(-.35,Math.min(.35,(n.midi-72)/40));this.note(e,`celesta`,n.midi,{velocity:n.velocity,start:r+n.offset,wet:.65,pan:t})}return!0}chapterComplete(e){let t=e.ctx.currentTime+.05;for(let n of pC){let r=t+n.t;this.note(e,`celesta`,n.midi,{velocity:n.vel*.8,start:r,wet:.5,pan:-.1}),this.note(e,`bell`,n.midi+12>96?n.midi:n.midi+12,{velocity:n.vel*.35,start:r,wet:.6,pan:.15}),n.dur>1.1&&this.note(e,`flute`,n.midi-12,{velocity:.5,start:r,wet:.5})}for(let n of mC)n.midis.forEach((r,i)=>this.synth.tone(e,e.music,{start:t+n.t+i*.05,freq:YS(r),type:i%2?`triangle`:`sine`,attack:.5,hold:n.dur*.3,decay:n.dur*.8,gain:.028,lowpass:1800,wet:.5,detune:(i-1.5)*3}));[91,96,100].forEach((n,r)=>this.note(e,`bell`,n,{velocity:.35,start:t+8.2+r*.22,wet:.8}))}},FC={power:88,water:81,lights:86,voice:79,root:76},IC=class{engine;synth;music;side=1;constructor(e,t,n){this.engine=e,this.synth=t,this.music=n}footstep(e,t){if(!this.engine.claim(.2,0))return;let n=Math.random,r=(t.sprint?1.2:1)*(.75+n()*.5)*1.3;this.side=this.side===1?-1:1;let i=this.side*.1,{synth:a}=this;t.water?(a.noise(e,e.sfx,{color:`white`,attack:.005,decay:.12+n()*.06,gain:.05*r,filter:{type:`bandpass`,freq:1500+n()*900,q:.9},pan:i,wet:.2}),a.tone(e,e.sfx,{freq:480+n()*200,glide:{to:900+n()*400,time:.05},attack:.003,decay:.07,gain:.03*r,pan:i})):(a.noise(e,e.sfx,{color:`brown`,attack:.003,decay:.05+n()*.035,gain:.2*r,filter:{type:`lowpass`,freq:650+n()*550,q:.6},rate:.9+n()*.25,pan:i}),a.tone(e,e.sfx,{freq:100+n()*35,glide:{to:56,time:.07},attack:.003,decay:.09,gain:.07*r,pan:i}),n()<.3&&a.noise(e,e.sfx,{color:`pink`,start:e.ctx.currentTime+.02,attack:.004,decay:.05,gain:.025*r,filter:{type:`highpass`,freq:2500},pan:-i}))}jump(e){this.engine.claim(.3,1)&&(this.synth.tone(e,e.sfx,{freq:260,glide:{to:520,time:.14},attack:.01,decay:.16,gain:.06,type:`triangle`,lowpass:1800}),this.synth.noise(e,e.sfx,{color:`pink`,attack:.02,decay:.12,gain:.04,filter:{type:`bandpass`,freq:1200,freqEnd:2400,q:.8}}))}land(e,t){if(!this.engine.claim(.3,1))return;let n=KS(t,.2,1);this.synth.tone(e,e.sfx,{freq:120,glide:{to:50,time:.12},attack:.003,decay:.16,gain:.12*n}),this.synth.noise(e,e.sfx,{color:`brown`,attack:.003,decay:.1,gain:.25*n,filter:{type:`lowpass`,freq:700}})}pickup(e){this.engine.claim(.6,2),this.synth.tone(e,e.sfx,{freq:380,glide:{to:1150,time:.06},attack:.002,decay:.12,gain:.13,wet:.15}),this.synth.noise(e,e.sfx,{attack:.001,decay:.02,gain:.04,filter:{type:`highpass`,freq:4e3}});let t=e.ctx.currentTime;this.music.note(e,`celesta`,79,{velocity:.45,start:t+.05,wet:.5}),this.music.note(e,`celesta`,84,{velocity:.5,start:t+.11,wet:.5})}reel(e){this.engine.claim(.8,2);let t=e.ctx.currentTime,n=.55;this.synth.noise(e,e.sfx,{attack:.03,decay:.5,gain:.07,filter:{type:`bandpass`,freq:500,freqEnd:3800,q:2.2},wet:.1}),this.synth.tone(e,e.sfx,{freq:220,glide:{to:900,time:n},type:`sawtooth`,attack:.04,decay:.5,gain:.018,lowpass:1400});for(let r=0;r<14;r++){let i=t+n*(r/14)**.7;this.synth.tone(e,e.sfx,{start:i,freq:1400+r*70,attack:.001,decay:.02,gain:.03,pan:r%2?.15:-.15})}this.music.note(e,`bell`,88,{velocity:.4,start:t+n,wet:.4})}taut(e){this.engine.claim(1,2);let t=this.engine.pluck(165);if(!t)return;let{ctx:n}=e,r=n.currentTime,i=n.createBufferSource();i.buffer=t,i.playbackRate.setValueAtTime(1.07,r),i.playbackRate.exponentialRampToValueAtTime(.95,r+.5);let a=n.createBiquadFilter();a.type=`lowpass`,a.frequency.value=2400;let o=n.createGain();o.gain.setValueAtTime(.3,r),o.gain.exponentialRampToValueAtTime(1e-4,r+1.2);let s=n.createGain();s.gain.value=.25,i.connect(a).connect(o).connect(e.sfx.input),o.connect(s).connect(e.reverbIn),i.onended=()=>{for(let e of[i,a,o,s])e.disconnect()},i.start(r),i.stop(r+1.3),this.synth.noise(e,e.sfx,{attack:.01,decay:.15,gain:.03,filter:{type:`bandpass`,freq:420,q:3}})}connect(e,t){this.engine.claim(2,2);let n=e.ctx.currentTime;this.synth.tone(e,e.sfx,{freq:240,glide:{to:120,time:.07},attack:.002,decay:.1,gain:.1}),this.synth.noise(e,e.sfx,{attack:.001,decay:.03,gain:.05,filter:{type:`bandpass`,freq:2e3,q:1}}),[72,79,84,t?FC[t]:88].forEach((t,r)=>this.music.note(e,r===3?`celesta`:`bell`,t,{velocity:.7-r*.05,start:n+.06+r*.06,wet:.45})),[60,67,76].forEach((t,r)=>this.synth.tone(e,e.music,{start:n+.1+r*.04,freq:YS(t),type:`triangle`,attack:.12,decay:1.8,gain:.035,lowpass:2400,wet:.6,detune:(r-1)*4}))}revive(e){this.engine.claim(3,2);let t=e.ctx.currentTime;for(let n=0;n<13;n++){let r=n/12,i=Math.min(100,72+ZS(n));this.music.note(e,n%2?`celesta`:`bell`,i,{velocity:.28+r*.4,start:t+.05+r**1.2*1.7+Math.random()*.04,wet:.75,pan:Math.sin(n*1.7)*.5})}this.synth.noise(e,e.sfx,{attack:.9,decay:1.2,gain:.05,filter:{type:`bandpass`,freq:300,freqEnd:4200,q:1.2},wet:.5}),[60,64,67,71].forEach((n,r)=>this.synth.tone(e,e.music,{start:t+.3+r*.07,freq:YS(n),type:`triangle`,attack:.5,decay:2.6,gain:.028,lowpass:1800,wet:.7,detune:(r-1.5)*4}))}ui(e,t){if(!this.engine.claim(.5,2))return;let{synth:n}=this,r=e.ctx.currentTime,i=()=>1+(Math.random()-.5)*.04;switch(t){case`click`:n.tone(e,e.sfx,{freq:660*i(),glide:{to:430,time:.04},attack:.002,decay:.07,gain:.08,type:`triangle`,lowpass:2600}),n.noise(e,e.sfx,{attack:.001,decay:.012,gain:.03,filter:{type:`highpass`,freq:3e3}});break;case`hover`:n.tone(e,e.sfx,{freq:1250*i(),attack:.003,decay:.03,gain:.02,type:`triangle`});break;case`toggle`:n.tone(e,e.sfx,{freq:520,attack:.002,decay:.06,gain:.06,type:`triangle`}),n.tone(e,e.sfx,{start:r+.055,freq:780,attack:.002,decay:.08,gain:.06,type:`triangle`});break;case`open`:this.paper(e,.7),[67,72,76].forEach((t,i)=>n.tone(e,e.sfx,{start:r+i*.055,freq:YS(t),type:`triangle`,attack:.004,decay:.28,gain:.05,lowpass:3e3,wet:.3}));break;case`close`:this.paper(e,.5),[76,72,67].forEach((t,i)=>n.tone(e,e.sfx,{start:r+i*.05,freq:YS(t),type:`triangle`,attack:.004,decay:.2,gain:.04,lowpass:2600,wet:.25}));break;case`paper`:this.paper(e,1);break;case`start`:[72,76,79,84,88].forEach((t,n)=>this.music.note(e,`celesta`,t,{velocity:.5+n*.05,start:r+n*.08,wet:.5})),n.noise(e,e.sfx,{attack:.3,decay:.6,gain:.03,filter:{type:`bandpass`,freq:800,freqEnd:3e3,q:1},wet:.4});break;case`shutter`:n.noise(e,e.sfx,{attack:.001,decay:.025,gain:.12,filter:{type:`bandpass`,freq:3200,q:1.5}}),n.tone(e,e.sfx,{freq:900,glide:{to:500,time:.03},attack:.001,decay:.04,gain:.05}),n.noise(e,e.sfx,{start:r+.07,attack:.001,decay:.03,gain:.1,filter:{type:`bandpass`,freq:2200,q:1.5}});break;case`stamp`:n.tone(e,e.sfx,{freq:140,glide:{to:60,time:.09},attack:.002,decay:.14,gain:.14}),n.noise(e,e.sfx,{color:`brown`,attack:.002,decay:.07,gain:.2,filter:{type:`lowpass`,freq:900}})}}paper(e,t){let n=e.ctx.currentTime,r=2+Math.round(t*2);for(let i=0;i<r;i++)this.synth.noise(e,e.sfx,{start:n+i*(.022+Math.random()*.02),color:`pink`,attack:.004,decay:.03+Math.random()*.03,gain:.05*t,filter:{type:`bandpass`,freq:2200+Math.random()*2400,q:.8},pan:(Math.random()-.5)*.3})}},LC=1e-4,RC=class{engine;constructor(e){this.engine=e}output(e,t,n,r,i){let a=n;if(r.pan&&typeof e.ctx.createStereoPanner==`function`){let t=e.ctx.createStereoPanner();t.pan.value=Math.max(-1,Math.min(1,r.pan)),a.connect(t),i.push(t),a=t}if(a.connect(t.input),r.wet){let t=e.ctx.createGain();t.gain.value=r.wet,a.connect(t).connect(e.reverbIn),i.push(t)}}envelope(e,t,n){let r=Math.max(.002,t.attack??.005),i=t.hold??0,a=e.ctx.createGain();a.gain.setValueAtTime(LC,n),a.gain.linearRampToValueAtTime(Math.max(LC*2,t.gain),n+r),i>0&&a.gain.setValueAtTime(Math.max(LC*2,t.gain),n+r+i);let o=n+r+i+t.decay;return a.gain.exponentialRampToValueAtTime(LC,o),{env:a,end:o}}tone(e,t,n){let{ctx:r}=e,i=Math.max(n.start??r.currentTime,r.currentTime),a=r.createOscillator();a.type=n.type??`sine`,a.frequency.setValueAtTime(n.freq,i),n.glide&&a.frequency.exponentialRampToValueAtTime(Math.max(20,n.glide.to),i+n.glide.time),n.detune&&(a.detune.value=n.detune);let{env:o,end:s}=this.envelope(e,n,i),c=[a,o],l=a;if(n.vibrato){let e=r.createOscillator();e.frequency.value=n.vibrato.rate;let t=r.createGain();t.gain.setValueAtTime(0,i),t.gain.linearRampToValueAtTime(n.vibrato.cents,i+Math.min(.25,n.decay*.5)),e.connect(t).connect(a.detune),e.start(i),e.stop(s+.03),c.push(e,t)}if(n.lowpass){let e=r.createBiquadFilter();e.type=`lowpass`,e.frequency.value=n.lowpass,e.Q.value=.5,a.connect(e),c.push(e),l=e}l.connect(o),this.output(e,t,o,n,c),a.onended=()=>{for(let e of c)e.disconnect()},a.start(i),a.stop(s+.03)}noise(e,t,n){let{ctx:r}=e,i=this.engine.noise(n.color??`white`);if(!i)return;let a=Math.max(n.start??r.currentTime,r.currentTime),o=n.rate??1,s=r.createBufferSource();s.buffer=i,s.playbackRate.value=o;let{env:c,end:l}=this.envelope(e,n,a),u=[s,c],d=s;for(let e of[n.filter,n.filter2]){if(!e)continue;let t=r.createBiquadFilter();t.type=e.type,t.Q.value=e.q??.7,t.frequency.setValueAtTime(e.freq,a),e.freqEnd&&t.frequency.exponentialRampToValueAtTime(Math.max(20,e.freqEnd),l),d.connect(t),u.push(t),d=t}d.connect(c),this.output(e,t,c,n,u);let f=l-a+.03,p=Math.random()*Math.max(0,i.duration-f*o-.1);s.onended=()=>{for(let e of u)e.disconnect()},s.start(a,p,f*o)}},zC=class{engine;voice=null;next=null;clock=0;conversations=0;constructor(e){this.engine=e}get speaking(){return this.voice!==null}set(e){e!==this.voice&&(this.voice=e,this.next=yC(e,2654435761+ ++this.conversations*7919),this.clock=0)}stop(){this.voice=null,this.next=null,this.clock=0}update(e,t){if(!this.voice||!this.next||(this.clock-=e,this.clock>0))return;let n=this.next();this.clock=n.dur+n.gap,t&&this.engine.claim(n.dur+.05,1)&&this.play(t,this.voice,n)}play(e,t,n){let{ctx:r}=e,i=r.currentTime,a=t===`cat`,o=t===`child`?`triangle`:`sawtooth`,s=r.createOscillator();s.type=o,s.frequency.setValueAtTime(n.freq,i),s.frequency.linearRampToValueAtTime(n.peakFreq,i+n.dur*.4),s.frequency.linearRampToValueAtTime(n.endFreq,i+n.dur);let c=r.createBiquadFilter(),l=r.createBiquadFilter();c.type=l.type=`bandpass`,c.Q.value=5,l.Q.value=7,c.frequency.setValueAtTime(n.f1,i),c.frequency.linearRampToValueAtTime(n.f1End,i+n.dur),l.frequency.setValueAtTime(n.f2,i),l.frequency.linearRampToValueAtTime(n.f2End,i+n.dur);let u=r.createGain();u.gain.value=.55;let d=r.createGain(),f=.12*n.gain,p=a?.04:.008;d.gain.setValueAtTime(1e-4,i),d.gain.linearRampToValueAtTime(f,i+p),d.gain.setValueAtTime(f*.85,i+Math.max(p,n.dur*.6)),d.gain.exponentialRampToValueAtTime(1e-4,i+n.dur+.02);let m=r.createBiquadFilter();m.type=`lowpass`,m.frequency.value=a?3200:3800,s.connect(c).connect(d),s.connect(l).connect(u).connect(d),d.connect(m).connect(e.speech.input);let h=[s,c,l,u,d,m];s.onended=()=>{for(let e of h)e.disconnect()},s.start(i),s.stop(i+n.dur+.06)}},BC=class{engine;synth;music;sfx;ambience;babble;stepClock=0;wasGrounded=!0;airborneVertical=0;strict;constructor(e={}){this.strict=!!e.strict,this.engine=new MC(e),this.synth=new RC(this.engine),this.music=new PC(this.engine,this.synth),this.sfx=new IC(this.engine,this.synth,this.music),this.ambience=new wC(this.engine,this.music),this.babble=new zC(this.engine)}get enabled(){return this.engine.enabled}get started(){return this.engine.started}get live(){return this.engine.live()!==null}start(){this.guard(()=>this.engine.start())}setEnabled(e){this.guard(()=>this.engine.setEnabled(e))}setPaused(e){this.guard(()=>this.engine.setPaused(e))}dispose(){this.guard(()=>{this.ambience.stop(this.engine.live()),this.babble.stop(),this.engine.dispose()})}registerSample(e,t,n){this.engine.samples.register(e,t,n)}unregisterSample(e){this.engine.samples.unregister(e)}async preloadSamples(){let e=this.engine.ensure();e&&await this.engine.samples.preload(e.ctx)}ui(e){this.play(`ui.${e}`,`sfx`,t=>this.sfx.ui(t,e))}update(e){this.guard(()=>{let t=this.engine.live();if(!t){this.stepClock=0;return}let n=e.active??!0;if(this.babble.update(e.dt,t),this.ambience.update(e,t),!n){this.wasGrounded=e.grounded;return}let r=e.verticalSpeed??0;if(this.wasGrounded&&!e.grounded&&r>1&&this.play(`jump`,`sfx`,e=>this.sfx.jump(e)),e.grounded||(this.airborneVertical=Math.min(this.airborneVertical,r)),!this.wasGrounded&&e.grounded){let e=VC(-this.airborneVertical/6);this.airborneVertical<-.8&&this.play(`land`,`sfx`,t=>this.sfx.land(t,e)),this.airborneVertical=0}this.wasGrounded=e.grounded,e.grounded&&e.moving>.1?(this.stepClock+=e.dt*(e.sprinting?2.6:2.1)*Math.min(1.3,e.moving),this.stepClock>=1&&(--this.stepClock,this.play(`step`,`sfx`,t=>this.sfx.footstep(t,{water:!!e.water,sprint:!!e.sprinting})))):this.stepClock=Math.min(this.stepClock,.6)})}dialogue(e){this.guard(()=>this.babble.set(e))}stopDialogue(){this.babble.stop()}threadStep(e,t){this.guard(()=>{let n=this.engine.live();n&&this.music.threadStep(n,e,t)})}threadPickup(){this.play(`thread.pickup`,`sfx`,e=>this.sfx.pickup(e))}threadReel(){this.play(`thread.reel`,`sfx`,e=>this.sfx.reel(e))}threadTaut(){this.play(`thread.taut`,`sfx`,e=>this.sfx.taut(e))}connect(e){this.play(`connect`,`sfx`,t=>this.sfx.connect(t,e))}revive(){this.play(`revive`,`sfx`,e=>this.sfx.revive(e))}chapterComplete(){this.play(`chapterComplete`,`music`,e=>this.music.chapterComplete(e))}play(e,t,n){this.guard(()=>{let r=this.engine.live();r&&(this.engine.samples.has(e)&&this.engine.samples.play(r.ctx,r[t].input,e)||n(r))})}guard(e){try{e()}catch(e){if(this.strict)throw e}}},VC=e=>Math.min(1,Math.max(.2,e)),HC={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},UC=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},WC=new os(-1,1,1,-1,0,1),GC=new class extends sr{constructor(){super(),this.setAttribute(`position`,new Yn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Yn([0,2,0,0,2,0],2))}},KC=class{constructor(e){this._mesh=new jr(GC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,WC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},qC=class extends UC{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Co?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bo.clone(e.uniforms),this.material=new Co({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new KC(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},JC=class extends UC{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},YC=class extends UC{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},XC=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new U);this._width=n.width,this._height=n.height,t=new kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qC(HC),this.copyPass.material.blending=0,this.timer=new ms}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}JC!==void 0&&(r instanceof JC?n=!0:r instanceof YC&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new U);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},ZC={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},QC=class extends UC{constructor(){super(),this.isOutputPass=!0,this.uniforms=bo.clone(ZC.uniforms),this.material=new wo({name:ZC.name,uniforms:this.uniforms,vertexShader:ZC.vertexShader,fragmentShader:ZC.fragmentShader}),this._fsQuad=new KC(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function $C(e,t){let n=e.indexOf(`void main`);if(n<0)throw Error(`Ink rendering requires a fragment main function`);let r=e.indexOf(`{`,n),i=1,a=r+1;for(;a<e.length&&i;a++)e[a]===`{`&&i++,e[a]===`}`&&i--;return e.slice(0,a-1)+t+e.slice(a-1)}function ew(e,t){let n=new WeakSet,r=new Map;return i=>i.traverse(i=>{if(i.material)for(let a of Array.isArray(i.material)?i.material:[i.material]){if(n.has(a))continue;n.add(a);let o=a.onBeforeCompile,s=a.customProgramCacheKey.bind(a),c=a,l=`${a.name}:${c.color?.getHexString()??a.uuid}`;r.has(l)||r.set(l,(r.size+1)/1024);let u=r.get(l),d=a.name.includes(`Water`),f=i.userData.noOutline||a.userData.noOutline||a.transparent||d?0:1;a.onBeforeCompile=(n,r)=>{o.call(a,n,r),n.uniforms.uInkProjectionInverse={value:e.projectionMatrixInverse},n.uniforms.uInkResolution={value:t},n.uniforms.uInkSurfaceId={value:u};let i=n.uniforms.uCameraVisibility?`${f.toFixed(1)} * smoothstep(0.9, 1.0, uCameraVisibility)`:f.toFixed(1),s=/varying\s+float\s+vSurfaceId/.test(n.fragmentShader)?`fract(vSurfaceId / 1000000.0)`:`uInkSurfaceId`;n.fragmentShader=`
          layout(location = 1) out highp vec4 inkSurface;
          uniform mat4 uInkProjectionInverse;
          uniform vec2 uInkResolution;
          uniform float uInkSurfaceId;
        `+$C(n.fragmentShader,`
          vec4 inkView = uInkProjectionInverse * vec4(gl_FragCoord.xy / uInkResolution * 2.0 - 1.0, gl_FragCoord.z * 2.0 - 1.0, 1.0);
          vec3 inkPosition = inkView.xyz / inkView.w;
          vec3 inkNormal = normalize(cross(dFdx(inkPosition), dFdy(inkPosition)));
          if (!gl_FrontFacing) inkNormal = -inkNormal;
          inkSurface = vec4(inkNormal * 0.5 + 0.5, ${i});
          ${a.transparent||a.userData.preserveInkSurfaceId?``:`gl_FragColor.a = ${s};`}
        `)},a.customProgramCacheKey=()=>`${s()}:unspool-mrt-v1:${f}`,a.needsUpdate=!0}})}async function tw(e,t,n){let r=e.getSize(new U),i=e.getDrawingBufferSize(new U),a=ew(n,i);a(t);let o=new kt(i.x,i.y,{count:2,depthBuffer:!0,type:g,samples:0});o.depthTexture=new Li(i.x,i.y,m),o.depthTexture.format=T;let s=[],c=[];t.traverse(e=>{let t=e,n=t.material;n?.isShaderMaterial&&n.uniforms.uUseSceneDepth&&s.push(t),t.isMesh&&(e.userData.ignoreDepthPrepass||n?.transparent||e.name===`UnspoolSky`||n?.isShaderMaterial&&n.uniforms.uUseSceneDepth)&&c.push(t)});let l=new kt(i.x,i.y,{depthBuffer:!0});l.depthTexture=new Li(i.x,i.y,m);let u=new To;for(let e of s){let t=e.material;t.uniforms.tSceneDepth.value=l.depthTexture,t.uniforms.uUseSceneDepth.value=1,t.uniforms.uResolution.value=i}let d=new XC(e),f=new Co({uniforms:{tDiffuse:{value:null},tDepth:{value:null},tInfo:{value:null},resolution:{value:i},near:{value:n.near},far:{value:n.far},ink:{value:new q(Am.ink)},time:{value:0},lineWidth:{value:Math.max(1,e.getPixelRatio())},dusk:jm.uDusk,paper:jm.uPaper},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      uniform sampler2D tDiffuse,tDepth,tInfo;
      uniform vec2 resolution;
      uniform float near,far,time,lineWidth,dusk;
      uniform vec3 ink,paper;
      varying vec2 vUv;
      // "Hash without Sine" by David Hoskins, MIT license (shadertoy.com/view/4djSRW).
      float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
      float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
      float viewDepth(vec2 p) {
        float d=texture2D(tDepth,p).r;
        return near*far/(far-d*(far-near));
      }
      void main() {
        vec4 colors=texture2D(tDiffuse,vUv);
        vec2 fragment=gl_FragCoord.xy;
        float unit=resolution.y;
        // Hand-drawn wobble: a slow wander of where the pen lands (coarse + fine),
        // redrawn on three alternating frames at ~5 fps, so lines breathe instead of buzz.
        float boil=mod(floor(time*5.0),3.0);
        vec2 np=fragment/unit*8.0+boil*13.7;
        vec2 wobble=(vec2(vnoise(np),vnoise(np+41.3))-.5)*1.5
          +(vec2(vnoise(np*3.9+7.0),vnoise(np*3.9+19.0))-.5)*.7;
        vec2 px=vec2(lineWidth)/resolution;
        vec2 uvBase=vUv+wobble*lineWidth/resolution;
        vec2 dirs[5]=vec2[5](vec2(0.),vec2(-1.,0.),vec2(1.,0.),vec2(0.,-1.),vec2(0.,1.));
        float depths[5],ids[5],contributions[5];vec3 normals[5];
        float nearest=far;float contribution=0.;
        for(int i=0;i<5;i++) {
          vec2 uv=uvBase+dirs[i]*px;
          vec4 info=texture2D(tInfo,uv);
          depths[i]=viewDepth(uv);
          ids[i]=texture2D(tDiffuse,uv).a;
          normals[i]=info.rgb*2.-1.;
          contributions[i]=info.a;
          if(depths[i]<nearest) {nearest=depths[i];contribution=info.a;}
        }
        if(nearest>=far*.99) contribution=0.;
        float depthDelta=length(vec2(depths[1]-depths[2],depths[3]-depths[4]))/max(nearest,0.1);
        float normalDelta=length(vec2(distance(normals[1],normals[0])-distance(normals[2],normals[0]),distance(normals[3],normals[0])-distance(normals[4],normals[0])));
        float idDelta=length(vec2(ids[1]-ids[2],ids[3]-ids[4]));
        float silhouette=smoothstep(.007,.025,depthDelta);
        // Creases and material seams belong to close-ups; far away they would turn
        // the faceted planet into mesh noise, so only silhouettes remain.
        float detail=1.-smoothstep(9.,26.,nearest);
        float crease=smoothstep(.43,.52,normalDelta)*.65*detail;
        float materialEdge=smoothstep(.0001,.0002,idDelta)*.5*detail;
        float fade=1.-smoothstep(40.,140.,nearest);
        // Pen pressure: strokes are never perfectly even.
        float pressure=.8+.2*vnoise(fragment/unit*13.0+boil*7.1);
        float line=clamp(silhouette+crease+materialEdge,0.,1.)*contribution*fade;
        vec3 color=mix(colors.rgb,ink,line*.92*pressure);

        // Paper: static fibers and uneven tooth, a whisper of boiling grain, warm grade.
        float fiber=vnoise(fragment*.5)*.6+vnoise(fragment*1.7+3.1)*.4;
        float blotch=vnoise(fragment/unit*2.6+5.0);
        float grain=hash(fragment+boil*17.0);
        color*=1.+(fiber-.5)*.04+(blotch-.5)*.035+(grain-.5)*.014;
        float luma=dot(color,vec3(.2126,.7152,.0722));
        color=mix(vec3(luma),color,1.06);
        color*=mix(vec3(1.),vec3(1.025,1.0,.955),.6);
        // Dusk: a little amber and violet, deeper corners.
        color*=mix(vec3(1.),vec3(1.04,.9,.9),dusk*.6);
        vec2 centered=(vUv-.5)*vec2(resolution.x/resolution.y,1.)*.75;
        float vignette=smoothstep(.2,.95,length(centered));
        color*=mix(vec3(1.),mix(vec3(.9,.87,.86),vec3(.74,.68,.8),dusk),vignette*.55);
        gl_FragColor=vec4(max(color,0.),1.);
      }`,depthTest:!1,depthWrite:!1}),p=new qC(f,`__sceneSource`),h=p.render.bind(p);p.render=(e,t,n,r,i)=>{f.uniforms.tDiffuse.value=o.texture,f.uniforms.tDepth.value=o.depthTexture,f.uniforms.tInfo.value=o.textures[1],h(e,t,n,r,i)},d.addPass(p),d.addPass(new QC),d.setSize(r.x,r.y);let _={calls:0,triangles:0,points:0,shadowUpdates:0},v=0;return{refresh(){a(t)},render(r=1/60){v+=r,f.uniforms.time.value=v,a(t);let i=e.info.autoReset;e.info.autoReset=!1,e.info.reset();let p=e.shadowMap.enabled;try{if(s.length){let r=c.map(e=>e.visible);c.forEach(e=>{e.visible=!1});let i=t.overrideMaterial;t.overrideMaterial=u,e.shadowMap.enabled=!1;try{e.setRenderTarget(l),e.render(t,n)}finally{e.shadowMap.enabled=p,t.overrideMaterial=i,c.forEach((e,t)=>{e.visible=r[t]})}}e.setRenderTarget(o),e.render(t,n),e.setRenderTarget(null),d.render()}finally{_.calls=e.info.render.calls,_.triangles=e.info.render.triangles,_.points=e.info.render.points,_.shadowUpdates=+!!p,e.info.autoReset=i}},stats(){return{..._}},resize(t,r){d.setPixelRatio(e.getPixelRatio()),d.setSize(t,r),e.getDrawingBufferSize(i),o.setSize(i.x,i.y),l.setSize(i.x,i.y),s.forEach(e=>{let t=e.material.uniforms;t.uCameraNear.value=n.near,t.uCameraFar.value=n.far}),f.uniforms.near.value=n.near,f.uniforms.far.value=n.far,f.uniforms.lineWidth.value=Math.max(1,e.getPixelRatio())}}}var nw=class{ratio;maximum;minimum;elapsed=0;samples=[];stable=0;slowStreak=0;constructor(e,t=1.5,n=.75){this.ratio=e,this.maximum=t,this.minimum=n}update(e){if(!Number.isFinite(e)||e<=0)return;if(e>.15){if(++this.slowStreak<3)return;e=Math.min(e,.5)}else this.slowStreak=0;if(this.elapsed+=e,this.samples.push(e),this.elapsed<4)return;let t=this.samples.reduce((e,t)=>e+t,0)/this.samples.length;this.elapsed=0,this.samples=[];let n=this.ratio;if(t>.028?(n=Math.max(this.minimum,this.ratio-.2),this.stable=0):t<.019?(this.stable+=4,this.stable>=16&&(n=Math.min(this.maximum,this.ratio+.1),this.stable=0)):this.stable=0,!(Math.abs(n-this.ratio)<.001))return this.ratio=Math.round(n*100)/100,this.ratio}};function rw(e,t){let n=new Set;e.traverse(e=>{let t=e;for(let e of Array.isArray(t.material)?t.material:[t.material]){if(!e?.isShaderMaterial)continue;let t=e.uniforms;for(let e of[`uLightPosition`,`lightPosition`]){let r=t[e]?.value;r?.isVector3&&n.add(r)}}}),t&&n.add(t.position);let r=new W,i=new W,a=new W,o=new W,s=!1,c=(e,t)=>{a.copy(Bm(e,t)),o.copy(e),s=!0},l=(e,t)=>{r.crossVectors(a,t).normalize();let n=Math.min(1,Math.max(0,jm.uDusk.value/.65));i.copy(e).addScaledVector(t,56-26*n).addScaledVector(r,-29).addScaledVector(a,29+8*n)};return{reset(e,r,a){c(r,a),l(e,r);for(let e of n)e.copy(i);t&&(t.target.position.copy(e),t.shadow.camera.up.copy(r),t.target.updateMatrixWorld())},update(e,r,u,d){s?a.copy(Vm(a,o,r)):c(r,u),o.copy(r),l(e,r);let f=1-Math.exp(-Math.max(0,d)*3);for(let e of n)e.lerp(i,f);t&&(t.target.position.lerp(e,f),t.shadow.camera.up.copy(r),t.target.updateMatrixWorld())}}}var iw=[[.55,.4,.07,0],[2.35,.3,.085,1],[-1.95,.6,.04,2],[-.75,.24,.045,3],[4,.16,.04,4]],aw=[[-.78,.56,.135,0],[.84,-.52,.17,1],[.66,.66,.065,2],[-.72,-.6,.085,3],[.46,.3,.05,4]],ow=iw.length+aw.length,sw=`
  attribute vec3 aCenter, aTx, aTy;
  attribute vec4 aInfo;       // radius, kind, alpha, distance
  uniform vec3 uSunDir;
  varying vec2 vUv;
  varying vec3 vLight;
  varying float vKind, vAlpha, vTitle;
  void main() {
    vec3 offset = (aTx * position.x + aTy * position.y) * (aInfo.x * 1.35);
    vec3 world = cameraPosition + (aCenter + offset) * aInfo.w;
    vUv = position.xy * 1.35;
    vKind = aInfo.y;
    vAlpha = aInfo.z;
    vTitle = aInfo.w > 60.0 ? 1.0 : 0.0;
    vec3 l = vec3(dot(uSunDir, aTx), dot(uSunDir, aTy), -dot(uSunDir, aCenter));
    vLight = normalize(l + vec3(0.0, 0.0, 0.35));
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
    if (aInfo.z < 0.01) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  }
`,cw=`
  ${bm}
  uniform float uGlobalLife, uTime;
  uniform vec3 uPaper;
  varying vec2 vUv;
  varying vec3 vLight;
  varying float vKind, vAlpha, vTitle;
  vec3 graphite() { return ${X(5921384)}; }
  vec3 ink() { return ${X(2763834)}; }
  // ---- toon shading for the little worlds ---------------------------------
  vec3 bodyShade(vec3 base, float nl, vec2 uv, float aa, float life) {
    float lit = smoothstep(-0.05, 0.12, nl);
    vec3 colored = mix(base * vec3(0.5, 0.5, 0.82), base, lit);
    vec3 paper = uPaper * mix(0.9, 1.02, lit);
    float s = (uv.x + uv.y) * 9.0;
    float stroke = 1.0 - smoothstep(0.1 - aa * 9.0, 0.1 + aa * 9.0, abs(fract(s) - 0.5));
    paper = mix(paper, graphite(), (1.0 - lit) * stroke * 0.55);
    return mix(paper, colored, life);
  }
  vec3 inkLine(vec3 color, float line, float life) {
    return mix(color, mix(graphite(), ink(), life), line * 0.8);
  }

  // kind 0: ringed planet
  vec4 ringedPlanet(vec2 uv, float aa, vec3 l, float life, float sunAmount) {
    vec2 pr = uv / 0.58;
    float r = length(pr);
    float c = cos(0.42), s = sin(0.42);
    vec2 q = vec2(c * uv.x + s * uv.y, -s * uv.x + c * uv.y);
    q.y /= 0.27;
    float rr = length(q);
    float ringBand = smoothstep(0.78 - aa, 0.78 + aa, rr) * (1.0 - smoothstep(1.02 - aa, 1.02 + aa, rr));
    ringBand *= 1.0 - 0.8 * smoothstep(0.88, 0.9, rr) * (1.0 - smoothstep(0.9, 0.92, rr));
    float ringEdge = (1.0 - smoothstep(0.0, aa * 1.6, abs(rr - 0.78))) + (1.0 - smoothstep(0.0, aa * 1.6, abs(rr - 1.02)));
    float planet = 1.0 - smoothstep(1.0 - aa / 0.58, 1.0 + aa / 0.58, r);
    vec3 n = vec3(pr, sqrt(max(0.0, 1.0 - dot(pr, pr))));
    float nl = dot(n, l);
    float bands = sin(pr.y * 9.0 + 0.8) * 0.5 + 0.5;
    vec3 base = mix(${X(15770296)}, ${X(16761466)}, smoothstep(0.35, 0.65, bands));
    vec3 color = bodyShade(base, nl, pr, aa / 0.58, life);
    color = inkLine(color, smoothstep(1.0 - 2.2 * aa / 0.58, 1.0 - 0.6 * aa / 0.58, r), life);
    vec3 ringColor = bodyShade(${X(16773316)}, 0.5, q, aa, life);
    float back = ringBand * step(0.0, q.y);
    float front = ringBand * step(q.y, 0.0);
    vec3 out_ = vec3(0.0); float a = 0.0;
    out_ = ringColor; a = back;
    out_ = mix(out_, color, planet); a = max(a, planet);
    out_ = mix(out_, ringColor, front); a = max(a, front);
    float edge = ringEdge * ringBand;
    out_ = inkLine(out_, edge * 0.8, life);
    return vec4(out_, a);
  }

  // kind 1 and 4: floating island with a tree and a house
  vec4 floatingIsland(vec2 uv, float aa, vec3 l, float life, float seed) {
    uv.y += 0.25;
    float topEllipse = length(vec2(uv.x / 1.0, uv.y / 0.2)) - 1.0;
    float depth = clamp(-uv.y / 1.05, 0.0, 1.0);
    float jag = (unNoise2(vec2(uv.y * 5.0 + seed, seed)) - 0.5) * 0.18;
    float halfWidth = pow(1.0 - depth, 0.78) * 0.98 + jag * (1.0 - depth);
    float rock = (abs(uv.x) < halfWidth && uv.y < 0.02 && uv.y > -1.05) ? 1.0 : 0.0;
    float grass = 1.0 - smoothstep(-aa * 1.2, aa * 1.2, topEllipse * 0.2);
    // tree
    vec2 tp = uv - vec2(0.34, 0.5);
    float leaf = 1.0 - smoothstep(0.0, aa * 2.0, length(tp) - 0.26);
    float trunk = (abs(uv.x - 0.34) < 0.04 && uv.y > 0.1 && uv.y < 0.3) ? 1.0 : 0.0;
    // house
    float wall = (uv.x > -0.55 && uv.x < -0.2 && uv.y > 0.05 && uv.y < 0.3) ? 1.0 : 0.0;
    float roofT = clamp((uv.y - 0.3) / 0.2, 0.0, 1.0);
    float roof = (uv.y >= 0.3 && uv.y < 0.5 && abs(uv.x + 0.375) < 0.24 * (1.0 - roofT)) ? 1.0 : 0.0;
    float lightFace = smoothstep(-0.2, 0.3, l.x * uv.x + l.y * 0.5);
    vec3 rockColor = bodyShade(${X(10725557)}, mix(-0.3, 0.5, lightFace) - (uv.x * l.x < 0.0 ? 0.0 : 0.0), uv, aa, life);
    vec3 grassColor = bodyShade(${X(9225835)}, 0.6, uv, aa, life);
    vec3 leafColor = bodyShade(${X(6270570)}, mix(-0.3, 0.6, smoothstep(-0.3, 0.3, dot(tp / 0.26, l.xy))), tp, aa, life);
    vec3 trunkColor = bodyShade(${X(11565647)}, -0.3, uv, aa, life);
    vec3 wallColor = bodyShade(${X(16181970)}, 0.4, uv, aa, life);
    vec3 roofColor = bodyShade(${X(14708826)}, 0.4, uv, aa, life);
    vec3 col = rockColor; float a = rock;
    col = mix(col, grassColor, grass); a = max(a, grass);
    col = mix(col, trunkColor, trunk); a = max(a, trunk);
    col = mix(col, wallColor, wall); a = max(a, wall);
    col = mix(col, roofColor, roof); a = max(a, roof);
    col = mix(col, leafColor, leaf); a = max(a, leaf);
    // ink: outline of the rock silhouette and top ellipse
    float rim = (1.0 - smoothstep(0.0, aa * 2.0, abs(topEllipse * 0.2))) * grass
      + (1.0 - smoothstep(0.0, aa * 2.2, abs(abs(uv.x) - halfWidth))) * rock
      + (1.0 - smoothstep(0.0, aa * 2.0, abs(length(tp) - 0.26))) * leaf;
    col = inkLine(col, clamp(rim, 0.0, 1.0), life);
    return vec4(col, a);
  }

  // kind 2: moon with craters
  vec4 moon(vec2 uv, float aa, vec3 l, float life) {
    float r = length(uv);
    float disc = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
    vec3 n = vec3(uv, sqrt(max(0.0, 1.0 - dot(uv, uv))));
    float nl = dot(n, l);
    vec3 base = ${X(16773844)};
    vec3 color = bodyShade(base, nl, uv, aa, life);
    float crater = 0.0;
    crater += 1.0 - smoothstep(0.17, 0.2, length(uv - vec2(-0.3, 0.25)));
    crater += 1.0 - smoothstep(0.11, 0.14, length(uv - vec2(0.35, -0.1)));
    crater += 1.0 - smoothstep(0.08, 0.1, length(uv - vec2(-0.05, -0.45)));
    color = mix(color, color * vec3(0.82, 0.8, 0.9), clamp(crater, 0.0, 1.0));
    color = inkLine(color, smoothstep(1.0 - 2.2 * aa, 1.0 - 0.6 * aa, r), life);
    return vec4(color, disc);
  }

  // kind 3: banded gas giant
  vec4 gasGiant(vec2 uv, float aa, vec3 l, float life) {
    float r = length(uv);
    float disc = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
    vec3 n = vec3(uv, sqrt(max(0.0, 1.0 - dot(uv, uv))));
    float nl = dot(n, l);
    float bands = floor((uv.y + 1.0) * 3.5 + sin(uv.x * 2.0) * 0.25);
    vec3 base = mix(${X(4891546)}, ${X(15251530)}, mod(bands, 2.0));
    vec3 color = bodyShade(base, nl, uv, aa, life);
    float spot = 1.0 - smoothstep(0.17, 0.2, length((uv - vec2(0.3, -0.2)) * vec2(1.0, 1.6)));
    color = mix(color, bodyShade(${X(14708826)}, nl, uv, aa, life), spot);
    color = inkLine(color, smoothstep(1.0 - 2.2 * aa, 1.0 - 0.6 * aa, r), life);
    return vec4(color, disc);
  }


  void main() {
    vec2 uv = vUv;
    float aa = max(length(fwidth(uv)), 1e-4);
    float skyLife = 1.0 - exp(-uGlobalLife * 5.0);
    float life = vTitle > 0.5 ? 0.55 + 0.45 * skyLife : 0.14 + 0.86 * skyLife;
    uv.y += sin(uTime * 0.25 + vKind * 3.0) * 0.04;
    vec3 l = normalize(vLight);
    vec4 sprite;
    if (vKind < 0.5) sprite = ringedPlanet(uv, aa, l, life, 1.0);
    else if (vKind < 1.5) sprite = floatingIsland(uv, aa, l, life, 1.7);
    else if (vKind < 2.5) sprite = moon(uv, aa, l, life);
    else if (vKind < 3.5) sprite = gasGiant(uv, aa, l, life);
    else sprite = floatingIsland(uv + vec2(0.0, 0.1), aa, l, life, 5.3);
    float alpha = sprite.a * vAlpha;
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(sprite.rgb, alpha);
  }
`;function lw(){let e=new ls;e.setAttribute(`position`,new J(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let t=new Fr(new Float32Array(ow*3),3),n=new Fr(new Float32Array(ow*3),3),r=new Fr(new Float32Array(ow*3),3),i=new Fr(new Float32Array(ow*4),4);e.setAttribute(`aCenter`,t),e.setAttribute(`aTx`,n),e.setAttribute(`aTy`,r),e.setAttribute(`aInfo`,i),e.instanceCount=ow;let a=new W(-.4,.8,.45).normalize(),o=new Co({name:`UnspoolSkyBodies`,uniforms:{uGlobalLife:xm.uGlobalLife,uTime:xm.uTime,uPaper:jm.uPaper,uSunDir:{value:a}},vertexShader:sw,fragmentShader:cw,side:2});gx(o);let s=new jr(e,o);s.name=`UnspoolSkyBodies`,s.renderOrder=1001,s.frustumCulled=!1,s.userData.noOutline=!0,s.userData.ignoreDepthPrepass=!0;let c=new W,l=new W,u=new W,d=new W,f=new W,p=new W,m=(e,a,o,s,c,l,f)=>{d.copy(o).addScaledVector(a,-o.dot(a)),d.lengthSq()<1e-8&&d.set(1,0,0),d.normalize(),u.crossVectors(a,d),t.setXYZ(e,a.x,a.y,a.z),n.setXYZ(e,u.x,u.y,u.z),r.setXYZ(e,d.x,d.y,d.z),i.setXYZW(e,s,c,l,f)},h=()=>{t.needsUpdate=n.needsUpdate=r.needsUpdate=i.needsUpdate=!0};return{mesh:s,setSun(e){a.copy(e)},updateGame(e,t,n,r){iw.forEach((i,a)=>{c.copy(e).multiplyScalar(Math.cos(i[0])).addScaledVector(t,Math.sin(i[0])).multiplyScalar(Math.cos(i[1])).addScaledVector(n,Math.sin(i[1])),m(a,c,n,i[2],i[3],r,32)}),h()},updateTitle(e,t){let n=e.matrixWorld.elements;f.set(n[0],n[1],n[2]),l.set(n[4],n[5],n[6]),p.set(-n[8],-n[9],-n[10]);let r=e.projectionMatrix.elements,i=1/r[5],a=r[5]/r[0];aw.forEach((e,n)=>{c.copy(p).addScaledVector(f,e[0]*i*a).addScaledVector(l,e[1]*i).normalize();let r=e[2]*i*Math.min(1,a*.9);m(iw.length+n,c,l,r,e[3],t,110)}),h()}}}var uw=class{rotation=new lt;frame=new lt;previousFrame=new lt;offset=new lt;correction=new lt;target=new lt;previousNormal=new W;initialized=!1;reset(e,t=Bm(e)){this.frame.copy(Wm(e,t)),this.previousFrame.copy(this.frame),this.previousNormal.copy(e).normalize(),this.offset.setFromAxisAngle(new W(0,0,1),Math.PI*.5),this.rotation.copy(this.frame).multiply(this.offset),this.initialized=!0}update(e,t){this.initialized||this.reset(e,t);let n=e.clone().normalize();return this.previousNormal.dot(n)<-1+1e-8?(this.reset(n,t),this.rotation):(this.correction.setFromUnitVectors(this.previousNormal,n),this.frame.premultiply(this.correction).normalize(),this.correction.copy(this.frame).invert().multiply(this.previousFrame),this.target.copy(this.offset).premultiply(this.correction),this.offset.slerp(this.target,.9).normalize(),this.rotation.copy(this.frame).multiply(this.offset).normalize(),this.previousFrame.copy(this.frame),this.previousNormal.copy(n),this.rotation)}basis(e,t,n){e.set(1,0,0).applyQuaternion(this.frame),t.set(0,1,0).applyQuaternion(this.frame),n.set(0,0,1).applyQuaternion(this.frame)}},dw=`
  varying vec3 vWorld;
  varying vec4 vClip;
  varying vec2 vProjection;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vProjection = vec2(1.0 / projectionMatrix[1][1], projectionMatrix[1][1] / projectionMatrix[0][0]);
    vClip = projectionMatrix * viewMatrix * world;
    gl_Position = vClip;
  }
`,fw=`
  ${bm}
  uniform float uGlobalLife, uTime, uDusk, uTitle, uNight;
  uniform vec3 uUp, uEast, uNorth, uSunDir, uSunShown, uPaper;
  varying vec3 vWorld;
  varying vec4 vClip;
  varying vec2 vProjection;

  vec3 graphite() { return ${X(5921384)}; }
  vec3 ink() { return ${X(2763834)}; }

  float softBands(float t, float n, float softness) {
    float x = clamp(t, 0.0, 0.9999) * n;
    float b = floor(x);
    return (b + smoothstep(0.5 - softness * 0.5, 0.5 + softness * 0.5, fract(x))) / n;
  }

  // Diagonal pencil strokes in sky-direction space: stable while the camera moves.
  float skyStrokes(float az, float el, float freq, float width, float aa) {
    float s = az / 6.2831853 * floor(freq * 6.2831853) * 0.7 + el * freq;
    float f = abs(fract(s) - 0.5);
    return 1.0 - smoothstep(width - aa, width + aa, f);
  }

  // ---- clouds --------------------------------------------------------------
  const float PUFF_X[5] = float[5](-0.52, -0.27, 0.0, 0.27, 0.52);
  const float PUFF_R[5] = float[5](0.12, 0.19, 0.27, 0.2, 0.13);
  // Per-cell cloud parameters, hashed once per pixel instead of once per SDF evaluation.
  struct CloudShape { float scale; float shift; float base; vec4 jitterA; float jitterB; };
  CloudShape cloudShape(vec2 cell, float seed) {
    CloudShape c;
    c.scale = mix(0.62, 1.12, unHash12(cell + seed));
    c.shift = (unHash12(cell + seed + 9.1) - 0.5) * 0.5;
    c.base = 0.16 + unHash12(cell + seed + 4.7) * 0.3;
    c.jitterA = vec4(unHash12(cell + seed * 3.0), unHash12(cell + 1.7 + seed * 3.0), unHash12(cell + 3.4 + seed * 3.0), unHash12(cell + 5.1 + seed * 3.0));
    c.jitterB = unHash12(cell + 6.8 + seed * 3.0);
    return c;
  }
  float puffSdf(vec2 q, CloudShape c) {
    float d = 1e3;
    for (int i = 0; i < 5; i++) {
      float jitter = i < 4 ? c.jitterA[i] : c.jitterB;
      float radius = PUFF_R[i] * c.scale * mix(0.85, 1.15, jitter);
      vec2 center = vec2(c.shift + PUFF_X[i] * c.scale + (jitter - 0.5) * 0.06, c.base + radius * 0.62);
      d = min(d, length(q - center) - radius);
    }
    return max(d, c.base - q.y);
  }
  // x: coverage, y: lower shade, z: deeper lower shade, w: outline
  vec4 cloudLayer(float az, float elA, float cells, float rowH, float seed, float amount, float speed, float aa) {
    float v = elA / rowH + 0.5;
    float row = floor(v);
    float u = az / 6.2831853 * cells + uTime * speed + row * 0.41;
    vec2 cell = vec2(mod(floor(u), cells), row);
    vec2 p = vec2(fract(u), fract(v));
    float aspect = 6.2831853 / cells / rowH;
    vec2 q = vec2((p.x - 0.5) * aspect, p.y);
    float presence = step(1.0 - amount * (1.0 - 0.3 * max(row, 0.0)), unHash12(cell + seed));
    if (presence < 0.5 || row > 3.0) return vec4(0.0);
    CloudShape shape = cloudShape(cell, seed);
    float aaCell = aa / rowH;
    // bounding box of the puffs: most pixels of a populated cell are empty sky
    if (abs(q.x - shape.shift) > 0.7 * shape.scale + 0.04 || q.y > shape.base + 0.55 * shape.scale + 0.1 || q.y < shape.base - 0.05) return vec4(0.0);
    float d0 = puffSdf(q, shape);
    if (d0 > aaCell * 3.0) return vec4(0.0);
    float body = 1.0 - smoothstep(-aaCell, aaCell, d0);
    float lower = body * smoothstep(0.0, aaCell * 2.0, puffSdf(q - vec2(0.012, 0.042), shape));
    float deeper = body * smoothstep(0.0, aaCell * 2.0, puffSdf(q - vec2(0.03, 0.095), shape));
    float outline = 1.0 - smoothstep(0.0, aaCell * 1.6, abs(d0));
    return vec4(body, lower, deeper, outline);
  }

  void main() {
    vec3 rd = normalize(vWorld - cameraPosition);
    float pixelAngle = max(length(fwidth(rd)), 1e-5);
    float skyLife = 1.0 - exp(-uGlobalLife * 5.0);
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    vec3 forward = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
    vec3 result = vec3(0.0);

    // ============ gameplay sky ============
    if (uTitle < 0.999) {
      float el = dot(rd, uUp);
      float elA = asin(clamp(el, -1.0, 1.0));
      float az = atan(dot(rd, uNorth), dot(rd, uEast));
      float aa = pixelAngle;

      float t = smoothstep(-0.06, 0.62, el);
      vec3 dayHorizon = ${X(16773577)}, dayMid = ${X(10477807)}, dayTop = ${X(5030886)};
      vec3 day = mix(mix(dayHorizon, dayMid, smoothstep(0.0, 0.5, softBands(t, 6.0, 0.7))),
        dayTop, smoothstep(0.35, 1.0, softBands(t, 6.0, 0.7)));
      vec3 paperSky = mix(${X(15855076)}, ${X(14474452)}, smoothstep(0.0, 1.0, t));
      vec3 duskHorizon = ${X(16756874)}, duskMid = ${X(13994672)}, duskTop = ${X(5066654)};
      vec3 dusk = mix(mix(duskHorizon, duskMid, smoothstep(0.0, 0.42, t)), duskTop, smoothstep(0.3, 1.0, t));
      vec3 sky = mix(paperSky, day, skyLife);
      sky = mix(sky, dusk, uDusk);
      // finale night: deep indigo with a faint glow at the horizon
      vec3 night = mix(mix(${X(3817336)}, ${X(1843280)}, smoothstep(0.0, 0.4, t)), ${X(790054)}, smoothstep(0.3, 1.0, t));
      sky = mix(sky, night, uNight);

      // pencil strokes in the paper sky, fading as color arrives
      float sketchy = (1.0 - skyLife) * smoothstep(0.1, 0.6, el) * (1.0 - smoothstep(0.68, 0.92, el));
      if (sketchy > 0.01) {
        float s1 = skyStrokes(az, elA, 38.0, 0.07, 0.04);
        sky = mix(sky, graphite(), s1 * sketchy * 0.09 * (0.6 + 0.4 * unNoise2(vec2(az * 9.0, elA * 14.0))));
      }

      // sun (drops toward the horizon at dusk)
      float sunAngle = acos(clamp(dot(rd, uSunShown), -1.0, 1.0));
      float sunRadius = 0.052;
      float sunAA = pixelAngle;
      float halo = exp(-sunAngle * 4.2) * 0.38 + exp(-sunAngle * 14.0) * 0.32;
      sky += mix(${X(16771496)}, ${X(16751202)}, uDusk) * halo * (0.25 + 0.75 * skyLife) * (1.0 - uNight);
      float sunDisc = 1.0 - smoothstep(sunRadius - sunAA, sunRadius + sunAA, sunAngle);
      vec3 sunColor = mix(${X(16774856)}, ${X(16760934)}, uDusk);
      sky = mix(sky, mix(uPaper, sunColor, skyLife), sunDisc * (1.0 - uNight));
      float sunRing = (1.0 - smoothstep(0.0, sunAA * 1.8, abs(sunAngle - sunRadius))) * (1.0 - skyLife * 0.85);
      sky = mix(sky, graphite(), sunRing * 0.7);

      // stars at dusk
      float starAmount = max(smoothstep(0.3, 0.65, uDusk), uNight) * smoothstep(0.05, 0.6, el);
      if (starAmount > 0.01) {
        vec3 sp = rd * 46.0;
        vec3 cell = floor(sp);
        float h = unHash13(cell);
        if (h > 0.94) {
          vec3 jitter = unHash33(cell + 4.0) * 0.6 + 0.2;
          float dist = length(fract(sp) - jitter) * 1.0;
          float twinkle = 0.65 + 0.35 * sin(uTime * (1.5 + h * 3.0) + h * 40.0);
          float star = (1.0 - smoothstep(0.05, 0.16 + (h - 0.94) * 3.0, dist)) * twinkle;
          sky = mix(sky, vec3(1.0, 0.97, 0.88), star * starAmount);
        }
      }

      // toon clouds
      if (el > -0.3) {
        vec3 shadeColor = mix(${X(14739192)}, ${X(14264004)}, uDusk);
        vec3 deepColor = mix(${X(12832240)}, ${X(10977204)}, uDusk);
        vec3 litColor = mix(vec3(1.0), ${X(16762540)}, uDusk);
        for (int layer = 0; layer < 2; layer++) {
          vec4 cloud = layer == 0
            ? cloudLayer(az, elA, 6.0, 0.30, 3.0, 0.55, 0.006, aa)
            : cloudLayer(az, elA, 11.0, 0.17, 17.0, 0.45, -0.004, aa);
          if (cloud.x > 0.0) {
            float haze = layer == 1 ? 0.35 : 0.0;
            vec3 coloredCloud = mix(litColor, shadeColor, cloud.y);
            coloredCloud = mix(coloredCloud, deepColor, cloud.z);
            coloredCloud = mix(coloredCloud, sky, haze + (1.0 - smoothstep(-0.05, 0.3, el)) * 0.35);
            coloredCloud = mix(coloredCloud, ${X(9081544)}, cloud.w * 0.22);
            vec3 paperCloud = uPaper * 1.04;
            float strokes = skyStrokes(az, elA, 52.0, 0.12, 0.05);
            paperCloud = mix(paperCloud, graphite(), (cloud.y * 0.35 + cloud.z * 0.2) * (0.3 + 0.7 * strokes));
            paperCloud = mix(paperCloud, graphite(), cloud.w * 0.55);
            vec3 cloudColor = mix(paperCloud, coloredCloud, skyLife);
            cloudColor = mix(cloudColor, cloudColor * vec3(0.32, 0.35, 0.6), uNight);
            sky = mix(sky, cloudColor, min(1.0, cloud.x + cloud.w * 0.6) * (layer == 1 ? 0.9 : 1.0));
          }
        }
      }
      result = sky;
    }

    // ============ title backdrop ============
    if (uTitle > 0.001) {
      vec2 ndc = vClip.xy / vClip.w;
      float tanY = vProjection.x, aspect = vProjection.y;
      vec2 q = vec2(ndc.x * aspect, ndc.y);
      float r = length(q);
      vec3 centerPaper = ${X(16315107)}, edgePaper = ${X(14735040)}, coolTop = ${X(14870254)};
      vec3 col = mix(centerPaper, edgePaper, smoothstep(0.25, 1.7, r));
      col = mix(col, coolTop, smoothstep(-0.1, 1.1, ndc.y) * 0.4);
      col += ${X(16769952)} * exp(-r * r * 1.1) * 0.05;
      // a soft ring of light behind the planet
      float halo = exp(-pow((r - 0.62) * 2.6, 2.0));
      col = mix(col, ${X(16775136)}, halo * 0.35);
      // the planet floats above the page: a soft cool shadow slips out below and to the right
      vec3 toCenter = -cameraPosition;
      vec3 shadowCenter = (right * 0.7 - up * 1.5) + vec3(0.0);
      float shadowDistance = length(cross(rd, toCenter + shadowCenter)) ;
      float shadowRadius = 14.0;
      col *= 1.0 - 0.13 * (1.0 - smoothstep(shadowRadius * 0.85, shadowRadius * 1.3, shadowDistance));
      // sparse pencil sparkles
      vec2 grid = vec2(9.0 * aspect, 9.0);
      vec2 gp = ndc * grid * 0.5 + 0.5 * grid;
      vec2 gc = floor(gp);
      float gh = unHash12(gc + 3.0);
      if (gh > 0.78) {
        vec2 jitter = unHash22(gc) * 0.6 + 0.2;
        vec2 local = (fract(gp) - jitter);
        float size = mix(0.1, 0.32, unHash12(gc + 8.0)) * (0.8 + 0.2 * sin(uTime * 0.7 + gh * 30.0));
        float cross4 = max(
          (1.0 - smoothstep(0.0, 0.035, abs(local.x))) * (1.0 - smoothstep(0.0, size, abs(local.y))),
          (1.0 - smoothstep(0.0, 0.035, abs(local.y))) * (1.0 - smoothstep(0.0, size, abs(local.x))));
        float dotCore = 1.0 - smoothstep(0.02, 0.07, length(local));
        vec3 sparkleColor = gh > 0.93 ? ${X(14721594)} : graphite();
        col = mix(col, sparkleColor, clamp(cross4 + dotCore, 0.0, 1.0) * (gh > 0.93 ? 0.8 : 0.4));
      }
      if (uNight > 0.001) {
        // night sky behind the planet: deep indigo, a faint glow around the world, white stars
        vec3 night = mix(${X(2501461)}, ${X(790050)}, smoothstep(0.2, 1.6, r));
        night += ${X(5922736)} * exp(-pow((r - 0.55) * 2.4, 2.0)) * 0.35;
        vec2 sp = ndc * vec2(aspect, 1.0) * 60.0;
        vec2 sc = floor(sp);
        float sh = unHash12(sc + 11.0);
        float star = sh > 0.985 ? (1.0 - smoothstep(0.0, 0.18, length(fract(sp) - 0.5))) * (0.6 + 0.4 * sin(uTime * 1.7 + sh * 90.0)) : 0.0;
        night += vec3(0.95, 0.93, 1.0) * star * 0.8;
        col = mix(col, night, uNight);
      }
      result = mix(result, col, uTitle);
    }
    gl_FragColor = vec4(result, 1.0);
  }
`;function pw(){let e=new Co({name:`UnspoolSky`,userData:{noOutline:!0},uniforms:{uGlobalLife:xm.uGlobalLife,uTime:{value:0},uDusk:jm.uDusk,uNight:jm.uNight,uTitle:{value:1},uUp:{value:new W(0,1,0)},uEast:{value:new W(1,0,0)},uNorth:{value:new W(0,0,1)},uSunDir:{value:new W(-.4,.8,.45).normalize()},uSunShown:{value:new W(-.4,.8,.45).normalize()},uPaper:jm.uPaper},vertexShader:dw,fragmentShader:fw,side:1,depthWrite:!1}),t=new jr(new po(90,32,24),e);t.name=`UnspoolSky`,t.renderOrder=1e3,t.userData.noOutline=!0,t.userData.ignoreDepthPrepass=!0,t.frustumCulled=!1;let n=new Co({name:`UnspoolTitleOrbit`,side:2,userData:{noOutline:!0},uniforms:{uTime:{value:0},uAmount:{value:1},uColor:{value:new q(Am.ink)}},vertexShader:`
      varying vec2 vPlane;
      void main() { vPlane = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:`
      uniform float uTime, uAmount;
      uniform vec3 uColor;
      varying vec2 vPlane;
      void main() {
        float angle = atan(vPlane.y, vPlane.x);
        float ring = step(0.5, fract(angle * 22.0 / 3.14159 + uTime * 0.02));
        gl_FragColor = vec4(uColor, 0.34 * uAmount * ring);
      }
    `});gx(n);let r=new jr(new fo(21.45,21.62,192,1),n);r.name=`UnspoolTitleOrbit`,r.rotation.set(Math.PI/2-.34,.2,.12),r.renderOrder=5,r.userData.noOutline=!0,r.userData.ignoreDepthPrepass=!0,r.frustumCulled=!1,t.add(r);let i=new uw,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W,d=1,f=0,p=lw();return t.add(p.mesh),t.onBeforeRender=(e,t,n)=>{d>.001&&p.updateTitle(n,d)},{mesh:t,reset(e,t){i.reset(e,t)},setDusk(e){jm.uDusk.value=Math.min(1,Math.max(0,e))},update(t,m,h){let g=Math.min(.1,Math.max(0,t-f));f=t;let _=e.uniforms;_.uTime.value=t,d+=(+!m-d)*(1-Math.exp(-g*3)),Math.abs(d-+!m)<.002&&(d=+!m),_.uTitle.value=d,r.visible=d>.01,n.uniforms.uAmount.value=d,n.uniforms.uTime.value=t,m&&(i.update(m,h),i.basis(a,o,s),_.uUp.value.copy(m).normalize(),_.uEast.value.copy(a),_.uNorth.value.copy(s),c.copy(jm.uLightPosition.value).addScaledVector(m,-15).normalize(),_.uSunDir.value.copy(c),l.copy(c).addScaledVector(_.uUp.value,-c.dot(_.uUp.value)),l.lengthSq()<1e-8&&l.copy(a),u.copy(l.normalize()).multiplyScalar(Math.cos(.06)).addScaledVector(_.uUp.value,Math.sin(.06)),_.uSunShown.value.copy(c).lerp(u,Math.min(1,jm.uDusk.value*1.2)).normalize(),p.setSun(c),p.updateGame(a,s,_.uUp.value,1-d))}}}var mw=16.8;function hw(e,t,n){e.shadowMap.enabled=!0,e.shadowMap.type=1,n.castShadow=!0,n.name=`UnspoolPlanetSun`;let r=typeof navigator<`u`&&(navigator.deviceMemory<=4||navigator.maxTouchPoints>0&&Math.min(innerWidth,innerHeight)<640),i=Math.min(r?1024:2048,e.capabilities.maxTextureSize);n.shadow.mapSize.set(i,i),n.shadow.camera.left=n.shadow.camera.bottom=-16.8,n.shadow.camera.right=n.shadow.camera.top=mw,n.shadow.camera.near=1,n.shadow.camera.far=145,n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.049,n.shadow.bias=-1e-4,n.shadow.radius=1,t.add(n.target);let a=new WeakSet,o=0,s=0,c=()=>t.traverse(e=>{let t=e;if(t.isMesh&&t.material&&!a.has(t)){a.add(t);for(let e of Array.isArray(t.material)?t.material:[t.material]){let n=e;n.isShaderMaterial&&n.userData.planetShadowReceiver&&(n.lights||(n.uniforms={...bo.clone(Y.lights),...n.uniforms},n.lights=!0,n.needsUpdate=!0),t.receiveShadow=!0,o++,n.userData.castShadow!==!1&&!t.userData.noShadowCast&&(t.castShadow=!0,s++))}}});return c(),{sunlight:n,refresh:c,stats(){let r=0;return t.traverseVisible(e=>{e.isMesh&&e.castShadow&&r++}),{enabled:e.shadowMap.enabled,resolution:n.shadow.mapSize.x,halfSize:mw,receivers:o,casters:s,allocated:!!n.shadow.map,actualResolution:n.shadow.map?.width??0,visibleCasterMeshes:r}}}}var gw=e=>e*e*(3-2*e);function _w(e,t,n,r){let i=Math.min(1,Math.max(-1,e.dot(t))),a=Math.acos(i);if(a<1e-4)return r.copy(e).lerp(t,n).normalize();if(Math.PI-a<.001){let t=Bm(e);return r.copy(e).applyAxisAngle(t,a*n)}let o=Math.sin(a);return r.copy(e).multiplyScalar(Math.sin((1-n)*a)/o).addScaledVector(t,Math.sin(n*a)/o).normalize()}var vw=class{keys=[];time=0;onDone;holding=!1;direction=new W;look=new W;up=new W;get active(){return this.keys.length>0}play(e,t,n,r){let i={at:0,direction:e.position.clone().normalize(),radius:e.position.length(),look:e.position.clone().add(e.getWorldDirection(new W).multiplyScalar(4)),up:e.up.clone()},a=0;this.keys=[i,...t.map((e,t)=>({...e,at:a+=n[t]??3}))],this.time=0,this.holding=!1,this.onDone=r}release(){this.keys=[],this.onDone=void 0}update(e,t){if(!this.keys.length)return;this.time+=e;let n=this.keys[this.keys.length-1];if(this.time>=n.at&&!this.holding){this.holding=!0;let e=this.onDone;this.onDone=void 0,e?.()}let r=1;for(;r<this.keys.length-1&&this.time>this.keys[r].at;)r++;let i=this.keys[r-1],a=this.keys[r],o=gw(Math.min(1,Math.max(0,(this.time-i.at)/Math.max(.001,a.at-i.at))));_w(i.direction,a.direction,o,this.direction);let s=i.radius+(a.radius-i.radius)*o;t.position.copy(this.direction).multiplyScalar(s),this.look.lerpVectors(i.look,a.look,o),this.up.lerpVectors(i.up,a.up,o).normalize(),t.up.copy(this.up),t.lookAt(this.look)}},yw={zh:{label:`选择章节`,chapters:[[`第一章`,`重新亮起来`],[`第二章`,`云朵牧场`]],fresh:`新`},"zh-Hant":{label:`選擇章節`,chapters:[[`第一章`,`重新亮起來`],[`第二章`,`雲朵牧場`]],fresh:`新`},en:{label:`Choose a chapter`,chapters:[[`Chapter 1`,`Lights Back On`],[`Chapter 2`,`The Cloud Pasture`]],fresh:`New`},ja:{label:`章をえらぶ`,chapters:[[`第一章`,`もういちど灯る`],[`第二章`,`くもの牧場`]],fresh:`NEW`},ko:{label:`장 선택`,chapters:[[`제1장`,`다시 켜지다`],[`제2장`,`구름 목장`]],fresh:`NEW`}};function bw(e){let t=location.pathname.replace(/chapter2\/$/,``);return(e===2?t+`chapter2/`:t)+location.search}function xw(e,t=document){let n=t.querySelector(`.intro-actions`),r=t.querySelector(`.begin-button`);if(!n||!r)return null;let i=document.createElement(`nav`);i.className=`chapter-picker`;let a=[1,2].map(t=>{let n=document.createElement(`a`);return n.className=`chapter-tab`,n.href=bw(t),n.dataset.chapter=String(t),t===e&&(n.setAttribute(`aria-current`,`page`),n.classList.add(`current`)),n.addEventListener(`click`,n=>{t===e?n.preventDefault():i.classList.add(`leaving`)}),i.append(n),n}),o=()=>{let t=yw[eS()];i.setAttribute(`aria-label`,t.label),a.forEach((n,r)=>{let[i,a]=t.chapters[r];n.replaceChildren();let o=document.createElement(`b`);o.textContent=i;let s=document.createElement(`span`);if(s.textContent=a,n.append(o,s),r===1&&e!==2){let e=document.createElement(`i`);e.className=`chapter-new`,e.textContent=t.fresh,n.append(e)}})};return o(),nS(o),n.insertBefore(i,r),i}export{P_ as $,Ur as $n,kh as $t,Yb as A,gm as An,Wg as At,ix as B,Bi as Bn,dg as Bt,Sx as C,Tm as Cn,qg as Ct,yx as D,mm as Dn,Ig as Dt,xx as E,pm as En,Fg as Et,rx as F,hm as Fn,Mg as Ft,Tb as G,Vi as Gn,rg as Gt,Lb as H,sr as Hn,cg as Ht,ox as I,um as In,Tg as It,jv as J,on as Jn,ag as Jt,vb as K,cs as Kn,ng as Kt,Qb as L,om as Ln,Sg as Lt,Gb as M,fm as Mn,Gg as Mt,lx as N,_m as Nn,Eg as Nt,bx as O,vm as On,Hg as Ot,cx as P,dm as Pn,Ag as Pt,$ as Q,ls as Qn,Eh as Qt,sx as R,cm as Rn,fg as Rt,Ox as S,jm as Sn,Bg as St,vx as T,xm as Tn,Rg as Tt,Ib as U,q as Un,Z as Ut,Wb as V,J as Vn,sg as Vt,Ab as W,Hi as Wn,og as Wt,V_ as X,so as Xn,eg as Xt,H_ as Y,qo as Yn,Fh as Yt,M_ as Z,Fr as Zn,$h as Zt,Jx as _,Wm as _n,a_ as _t,rw as a,Sh as an,as as ar,T_ as at,Wx as b,Am as bn,zg as bt,BC as c,Th as cn,ks as cr,y_ as ct,fS as d,Ym as dn,$n as dr,t_ as dt,Nh as en,co as er,N_ as et,lS as f,Zm as fn,po as fr,c_ as ft,eS as g,Vm as gn,Qg as gt,aS as h,Hm as hn,W as hr,Zg as ht,pw as i,yh as in,an as ir,E_ as it,Jb as j,lm as jn,Pg as jt,hx as k,ym as kn,Ug as kt,GS as l,$m as ln,mn as lr,e_ as lt,sS as m,Km as mn,U as mr,s_ as mt,vw as n,Mh as nn,jr as nr,j_ as nt,nw as o,Ch as on,lt as or,w_ as ot,cS as p,qm as pn,mo as pr,Q as pt,Ev as q,Vt as qn,ig as qt,hw as r,Oh as rn,yr as rr,O_ as rt,tw as s,bh as sn,vr as sr,d_ as st,xw as t,Ah as tn,K as tr,F_ as tt,SS as u,Jm as un,Co as ur,i_ as ut,nS as v,Bm as vn,Yg as vt,_x as w,Em as wn,Kg as wt,Lx as x,Rm as xn,Vg as xt,Ux as y,Um as yn,Lg as yt,Xb as z,ad as zn,pg as zt};