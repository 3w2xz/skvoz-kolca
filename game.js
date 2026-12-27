(()=>{var Gm=0,Nf=1,Wm=2;var qd=1,pu=2,bi=3,Qi=0,rn=1,bn=2,ji=0,fr=1,ci=2,Ff=3,Of=4,Xm=5,Es=100,qm=101,Ym=102,Zm=103,$m=104,Jm=200,Km=201,jm=202,Qm=203,Wl=204,Xl=205,t0=206,e0=207,n0=208,i0=209,s0=210,r0=211,o0=212,a0=213,c0=214,ql=0,Yl=1,Zl=2,gr=3,$l=4,Jl=5,Kl=6,jl=7,Yd=0,l0=1,h0=2,ai=0,u0=1,f0=2,d0=3,p0=4,m0=5,g0=6,x0=7;var Zd=300,xr=301,_r=302,Ql=303,th=304,mc=306,vr=1e3,As=1001,eh=1002,An=1003,_0=1004;var la=1005;var xn=1006,cl=1007;var Ei=1008;var Ai=1009,$d=1010,Jd=1011,yo=1012,mu=1013,Ri=1014,oi=1015,Ls=1016,gu=1017,xu=1018,yr=1020,Kd=35902,jd=1021,Qd=1022,Jn=1023,tp=1024,ep=1025,dr=1026,Mr=1027,Io=1028,_u=1029,np=1030,vu=1031;var yu=1033,Oa=33776,Ba=33777,za=33778,Ha=33779,nh=35840,ih=35841,sh=35842,rh=35843,oh=36196,ah=37492,ch=37496,lh=37808,hh=37809,uh=37810,fh=37811,dh=37812,ph=37813,mh=37814,gh=37815,xh=37816,_h=37817,vh=37818,yh=37819,Mh=37820,bh=37821,ka=36492,Sh=36494,Eh=36495,ip=36283,wh=36284,Th=36285,Ah=36286;var Va=2300,Rh=2301,ll=2302,Bf=2400,zf=2401,Hf=2402;var v0=3200,y0=3201;var sp=0,M0=1,Ki="",Nn="srgb",Ur="srgb-linear",gc="linear",ge="srgb";var Js=7680;var kf=519,b0=512,S0=513,E0=514,rp=515,w0=516,T0=517,A0=518,R0=519,Vf=35044,Mu=35048;var Gf="300 es",wi=2e3,Ga=2001,ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hl=Math.PI/180,Wa=180/Math.PI;function Po(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function C0(i,t){return(i%t+t)%t}function ul(i,t,e){return(1-e)*i+e*t}function ro(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],m=n[2],d=n[5],_=n[8],g=s[0],p=s[3],f=s[6],y=s[1],b=s[4],M=s[7],D=s[2],A=s[5],R=s[8];return r[0]=o*g+a*y+c*D,r[3]=o*p+a*b+c*A,r[6]=o*f+a*M+c*R,r[1]=l*g+h*y+u*D,r[4]=l*p+h*b+u*A,r[7]=l*f+h*M+u*R,r[2]=m*g+d*y+_*D,r[5]=m*p+d*b+_*A,r[8]=m*f+d*M+_*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,m=a*c-h*r,d=l*r-o*c,_=e*u+n*m+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=m*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fl.makeScale(t,e)),this}rotate(t){return this.premultiply(fl.makeRotation(-t)),this}translate(t,e){return this.premultiply(fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fl=new Xt;function op(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function I0(){let i=Xa("canvas");return i.style.display="block",i}var Wf={};function mo(i){i in Wf||(Wf[i]=!0,console.warn(i))}function P0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function L0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function D0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var oe={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(i.r=Ti(i.r),i.g=Ti(i.g),i.b=Ti(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(i.r=pr(i.r),i.g=pr(i.g),i.b=pr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ki?gc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xf=[.64,.33,.3,.6,.15,.06],qf=[.2126,.7152,.0722],Yf=[.3127,.329],Zf=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[Ur]:{primaries:Xf,whitePoint:Yf,transfer:gc,toXYZ:Zf,fromXYZ:$f,luminanceCoefficients:qf,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:Xf,whitePoint:Yf,transfer:ge,toXYZ:Zf,fromXYZ:$f,luminanceCoefficients:qf,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}});var Ks,Ch=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ks===void 0&&(Ks=Xa("canvas")),Ks.width=t.width,Ks.height=t.height;let n=Ks.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ks}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},U0=0,qa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Po(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dl(s[o].image)):r.push(dl(s[o]))}else r=dl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ch.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var N0=0,Rn=class i extends ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=As,s=As,r=xn,o=Ei,a=Jn,c=Ai,l=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Po(),this.name="",this.source=new qa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vr:t.x=t.x-Math.floor(t.x);break;case As:t.x=t.x<0?0:1;break;case eh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vr:t.y=t.y-Math.floor(t.y);break;case As:t.y=t.y<0?0:1;break;case eh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Zd;Rn.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],m=c[1],d=c[5],_=c[9],g=c[2],p=c[6],f=c[10];if(Math.abs(h-m)<.01&&Math.abs(u-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+g)<.1&&Math.abs(_+p)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,M=(d+1)/2,D=(f+1)/2,A=(h+m)/4,R=(u+g)/4,C=(_+p)/4;return b>M&&b>D?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=R/n):M>D?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=C/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=R/r,s=C/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-_)*(p-_)+(u-g)*(u-g)+(m-h)*(m-h));return Math.abs(y)<.001&&(y=1),this.x=(p-_)/y,this.y=(u-g)/y,this.z=(m-h)/y,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ih=class extends ts{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new qa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ih{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ya=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],m=r[o+0],d=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=m,t[e+1]=d,t[e+2]=_,t[e+3]=g;return}if(u!==g||c!==m||l!==d||h!==_){let p=1-a,f=c*m+l*d+h*_+u*g,y=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let D=Math.sqrt(b),A=Math.atan2(D,f*y);p=Math.sin(p*A)/D,a=Math.sin(a*A)/D}let M=a*y;if(c=c*p+m*M,l=l*p+d*M,h=h*p+_*M,u=u*p+g*M,p===1-a){let D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],m=r[o+1],d=r[o+2],_=r[o+3];return t[e]=a*_+h*u+c*d-l*m,t[e+1]=c*_+h*m+l*u-a*d,t[e+2]=l*_+h*d+a*m-c*u,t[e+3]=h*_-a*u-c*m-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),m=c(n/2),d=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=m*h*u+l*d*_,this._y=l*d*u-m*h*_,this._z=l*h*_+m*d*u,this._w=l*h*u-m*d*_;break;case"YXZ":this._x=m*h*u+l*d*_,this._y=l*d*u-m*h*_,this._z=l*h*_-m*d*u,this._w=l*h*u+m*d*_;break;case"ZXY":this._x=m*h*u-l*d*_,this._y=l*d*u+m*h*_,this._z=l*h*_+m*d*u,this._w=l*h*u-m*d*_;break;case"ZYX":this._x=m*h*u-l*d*_,this._y=l*d*u+m*h*_,this._z=l*h*_-m*d*u,this._w=l*h*u+m*d*_;break;case"YZX":this._x=m*h*u+l*d*_,this._y=l*d*u+m*h*_,this._z=l*h*_-m*d*u,this._w=l*h*u-m*d*_;break;case"XZY":this._x=m*h*u-l*d*_,this._y=l*d*u-m*h*_,this._z=l*h*_+m*d*u,this._w=l*h*u+m*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],m=n+a+u;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,m=Math.sin(e*h)/l;return this._w=o*u+this._w*m,this._x=n*u+this._x*m,this._y=s*u+this._y*m,this._z=r*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pl.copy(this).projectOnVector(t),this.sub(pl)}reflect(t){return this.sub(pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new P,Jf=new es,Ci=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oo),ua.subVectors(this.max,oo),js.subVectors(t.a,oo),Qs.subVectors(t.b,oo),tr.subVectors(t.c,oo),Xi.subVectors(Qs,js),qi.subVectors(tr,Qs),xs.subVectors(js,tr);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-xs.z,xs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,xs.z,0,-xs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-xs.y,xs.x,0];return!ml(e,js,Qs,tr,ua)||(e=[1,0,0,0,1,0,0,0,1],!ml(e,js,Qs,tr,ua))?!1:(fa.crossVectors(Xi,qi),e=[fa.x,fa.y,fa.z],ml(e,js,Qs,tr,ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},xi=[new P,new P,new P,new P,new P,new P,new P,new P],Yn=new P,ha=new Ci,js=new P,Qs=new P,tr=new P,Xi=new P,qi=new P,xs=new P,oo=new P,ua=new P,fa=new P,_s=new P;function ml(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_s.fromArray(i,r);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),c=t.dot(_s),l=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var F0=new Ci,ao=new P,gl=new P,Ii=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):F0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ao.subVectors(t,this.center);let e=ao.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ao,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ao.copy(t.center).add(gl)),this.expandByPoint(ao.copy(t.center).sub(gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new P,xl=new P,da=new P,Yi=new P,_l=new P,pa=new P,vl=new P,bo=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xl.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(xl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(da),a=Yi.dot(this.direction),c=-Yi.dot(da),l=Yi.lengthSq(),h=Math.abs(1-o*o),u,m,d,_;if(h>0)if(u=o*c-a,m=o*a-c,_=r*h,u>=0)if(m>=-_)if(m<=_){let g=1/h;u*=g,m*=g,d=u*(u+o*m+2*a)+m*(o*u+m+2*c)+l}else m=r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*c)+l;else m=-r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*c)+l;else m<=-_?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+m*(m+2*c)+l):m<=_?(u=0,m=Math.min(Math.max(-r,-c),r),d=m*(m+2*c)+l):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+m*(m+2*c)+l);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xl).addScaledVector(da,m),d}intersectSphere(t,e){_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return l>=0?(n=(t.min.x-m.x)*l,s=(t.max.x-m.x)*l):(n=(t.max.x-m.x)*l,s=(t.min.x-m.x)*l),h>=0?(r=(t.min.y-m.y)*h,o=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,o=(t.min.y-m.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-m.z)*u,c=(t.max.z-m.z)*u):(a=(t.max.z-m.z)*u,c=(t.min.z-m.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){_l.subVectors(e,t),pa.subVectors(n,t),vl.crossVectors(_l,pa);let o=this.direction.dot(vl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,t);let c=a*this.direction.dot(pa.crossVectors(Yi,pa));if(c<0)return null;let l=a*this.direction.dot(_l.cross(Yi));if(l<0||c+l>o)return null;let h=-a*Yi.dot(vl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,m,d,_,g,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,m,d,_,g,p)}set(t,e,n,s,r,o,a,c,l,h,u,m,d,_,g,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=m,f[3]=d,f[7]=_,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),o=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let m=o*h,d=o*u,_=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+_*l,e[5]=m-g*l,e[9]=-a*c,e[2]=g-m*l,e[6]=_+d*l,e[10]=o*c}else if(t.order==="YXZ"){let m=c*h,d=c*u,_=l*h,g=l*u;e[0]=m+g*a,e[4]=_*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-_,e[6]=g+m*a,e[10]=o*c}else if(t.order==="ZXY"){let m=c*h,d=c*u,_=l*h,g=l*u;e[0]=m-g*a,e[4]=-o*u,e[8]=_+d*a,e[1]=d+_*a,e[5]=o*h,e[9]=g-m*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let m=o*h,d=o*u,_=a*h,g=a*u;e[0]=c*h,e[4]=_*l-d,e[8]=m*l+g,e[1]=c*u,e[5]=g*l+m,e[9]=d*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let m=o*c,d=o*l,_=a*c,g=a*l;e[0]=c*h,e[4]=g-m*u,e[8]=_*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+_,e[10]=m-g*u}else if(t.order==="XZY"){let m=o*c,d=o*l,_=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=m*u+g,e[5]=o*h,e[9]=d*u-_,e[2]=_*u-d,e[6]=a*h,e[10]=g*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(O0,t,B0)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Zi.crossVectors(n,wn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Zi.crossVectors(n,wn)),Zi.normalize(),ma.crossVectors(wn,Zi),s[0]=Zi.x,s[4]=ma.x,s[8]=wn.x,s[1]=Zi.y,s[5]=ma.y,s[9]=wn.y,s[2]=Zi.z,s[6]=ma.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],m=n[9],d=n[13],_=n[2],g=n[6],p=n[10],f=n[14],y=n[3],b=n[7],M=n[11],D=n[15],A=s[0],R=s[4],C=s[8],E=s[12],S=s[1],L=s[5],H=s[9],v=s[13],U=s[2],G=s[6],k=s[10],K=s[14],B=s[3],nt=s[7],ct=s[11],gt=s[15];return r[0]=o*A+a*S+c*U+l*B,r[4]=o*R+a*L+c*G+l*nt,r[8]=o*C+a*H+c*k+l*ct,r[12]=o*E+a*v+c*K+l*gt,r[1]=h*A+u*S+m*U+d*B,r[5]=h*R+u*L+m*G+d*nt,r[9]=h*C+u*H+m*k+d*ct,r[13]=h*E+u*v+m*K+d*gt,r[2]=_*A+g*S+p*U+f*B,r[6]=_*R+g*L+p*G+f*nt,r[10]=_*C+g*H+p*k+f*ct,r[14]=_*E+g*v+p*K+f*gt,r[3]=y*A+b*S+M*U+D*B,r[7]=y*R+b*L+M*G+D*nt,r[11]=y*C+b*H+M*k+D*ct,r[15]=y*E+b*v+M*K+D*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],m=t[10],d=t[14],_=t[3],g=t[7],p=t[11],f=t[15];return _*(+r*c*u-s*l*u-r*a*m+n*l*m+s*a*d-n*c*d)+g*(+e*c*d-e*l*m+r*o*m-s*o*d+s*l*h-r*c*h)+p*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*m+s*o*u-n*o*m+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],m=t[10],d=t[11],_=t[12],g=t[13],p=t[14],f=t[15],y=u*p*l-g*m*l+g*c*d-a*p*d-u*c*f+a*m*f,b=_*m*l-h*p*l-_*c*d+o*p*d+h*c*f-o*m*f,M=h*g*l-_*u*l+_*a*d-o*g*d-h*a*f+o*u*f,D=_*u*c-h*g*c-_*a*m+o*g*m+h*a*p-o*u*p,A=e*y+n*b+s*M+r*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=y*R,t[1]=(g*m*r-u*p*r-g*s*d+n*p*d+u*s*f-n*m*f)*R,t[2]=(a*p*r-g*c*r+g*s*l-n*p*l-a*s*f+n*c*f)*R,t[3]=(u*c*r-a*m*r-u*s*l+n*m*l+a*s*d-n*c*d)*R,t[4]=b*R,t[5]=(h*p*r-_*m*r+_*s*d-e*p*d-h*s*f+e*m*f)*R,t[6]=(_*c*r-o*p*r-_*s*l+e*p*l+o*s*f-e*c*f)*R,t[7]=(o*m*r-h*c*r+h*s*l-e*m*l-o*s*d+e*c*d)*R,t[8]=M*R,t[9]=(_*u*r-h*g*r-_*n*d+e*g*d+h*n*f-e*u*f)*R,t[10]=(o*g*r-_*a*r+_*n*l-e*g*l-o*n*f+e*a*f)*R,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*R,t[12]=D*R,t[13]=(h*g*s-_*u*s+_*n*m-e*g*m-h*n*p+e*u*p)*R,t[14]=(_*a*s-o*g*s-_*n*c+e*g*c+o*n*p-e*a*p)*R,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*m+e*a*m)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,m=r*l,d=r*h,_=r*u,g=o*h,p=o*u,f=a*u,y=c*l,b=c*h,M=c*u,D=n.x,A=n.y,R=n.z;return s[0]=(1-(g+f))*D,s[1]=(d+M)*D,s[2]=(_-b)*D,s[3]=0,s[4]=(d-M)*A,s[5]=(1-(m+f))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(_+b)*R,s[9]=(p-y)*R,s[10]=(1-(m+g))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let l=1/r,h=1/o,u=1/a;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=wi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),d,_;if(a===wi)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ga)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),m=(e+t)*l,d=(n+s)*h,_,g;if(a===wi)_=(o+r)*u,g=-2*u;else if(a===Ga)_=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},er=new P,Zn=new Kt,O0=new P(0,0,0),B0=new P(1,1,1),Zi=new P,ma=new P,wn=new P,Kf=new Kt,jf=new es,li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jf.setFromEuler(this),this.setFromQuaternion(jf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},z0=0,Qf=new P,nr=new es,vi=new Kt,ga=new P,co=new P,H0=new P,k0=new es,td=new P(1,0,0),ed=new P(0,1,0),nd=new P(0,0,1),id={type:"added"},V0={type:"removed"},ir={type:"childadded",child:null},yl={type:"childremoved",child:null},Ve=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new li,n=new es,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Xt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(td,t)}rotateY(t){return this.rotateOnAxis(ed,t)}rotateZ(t){return this.rotateOnAxis(nd,t)}translateOnAxis(t,e){return Qf.copy(t).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(td,t)}translateY(t){return this.translateOnAxis(ed,t)}translateZ(t){return this.translateOnAxis(nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ga.copy(t):ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(co,ga,this.up):vi.lookAt(ga,co,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(vi),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(id),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(V0),yl.child=t,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(id),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,t,H0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,k0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),m=o(t.skeletons),d=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new P(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new P,yi=new P,Ml=new P,Mi=new P,sr=new P,rr=new P,sd=new P,bl=new P,Sl=new P,El=new P,wl=new xe,Tl=new xe,Al=new xe,ws=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),yi.subVectors(n,e),Ml.subVectors(t,e);let o=$n.dot($n),a=$n.dot(yi),c=$n.dot(Ml),l=yi.dot(yi),h=yi.dot(Ml),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,d=(l*c-a*h)*m,_=(o*h-a*c)*m;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return wl.setScalar(0),Tl.setScalar(0),Al.setScalar(0),wl.fromBufferAttribute(t,e),Tl.fromBufferAttribute(t,n),Al.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wl,r.x),o.addScaledVector(Tl,r.y),o.addScaledVector(Al,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),yi.subVectors(t,e),$n.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),$n.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;sr.subVectors(s,n),rr.subVectors(r,n),bl.subVectors(t,n);let c=sr.dot(bl),l=rr.dot(bl);if(c<=0&&l<=0)return e.copy(n);Sl.subVectors(t,s);let h=sr.dot(Sl),u=rr.dot(Sl);if(h>=0&&u<=h)return e.copy(s);let m=c*u-h*l;if(m<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(sr,o);El.subVectors(t,r);let d=sr.dot(El),_=rr.dot(El);if(_>=0&&d<=_)return e.copy(r);let g=d*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(rr,a);let p=h*_-d*u;if(p<=0&&u-h>=0&&d-_>=0)return sd.subVectors(r,s),a=(u-h)/(u-h+(d-_)),e.copy(s).addScaledVector(sd,a);let f=1/(p+g+m);return o=g*f,a=m*f,e.copy(n).addScaledVector(sr,o).addScaledVector(rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=C0(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Rl(o,r,t+1/3),this.g=Rl(o,r,t),this.b=Rl(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let n=ap[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return oe.fromWorkingColorSpace(hn.copy(this),t),Math.round(nn(hn.r*255,0,255))*65536+Math.round(nn(hn.g*255,0,255))*256+Math.round(nn(hn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Nn){oe.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(xa);let n=ul($i.h,xa.h,e),s=ul($i.s,xa.s,e),r=ul($i.l,xa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new bt;bt.NAMES=ap;var G0=0,Pi=class extends ts{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Po(),this.name="",this.blending=fr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Xl,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(n.blending=this.blending),this.side!==Qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wl&&(n.blendSrc=this.blendSrc),this.blendDst!==Xl&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},on=class extends Pi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new P,_a=new lt,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vf,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ro(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ro(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ro(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ro(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ro(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vf&&(t.usage=this.usage),t}};var $a=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ja=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ot=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},W0=0,Un=new Kt,Cl=new Ve,or=new P,Tn=new Ci,lo=new Ci,tn=new P,fe=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(op(t)?Ja:$a)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Cl.lookAt(t),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Tn.min,lo.min),Tn.expandByPoint(tn),tn.addVectors(Tn.max,lo.max),Tn.expandByPoint(tn)):(Tn.expandByPoint(lo.min),Tn.expandByPoint(lo.max))}Tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(or.fromBufferAttribute(t,l),tn.add(or)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new P,c[C]=new P;let l=new P,h=new P,u=new P,m=new lt,d=new lt,_=new lt,g=new P,p=new P;function f(C,E,S){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),m.fromBufferAttribute(r,C),d.fromBufferAttribute(r,E),_.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(m),_.sub(m);let L=1/(d.x*_.y-_.x*d.y);isFinite(L)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(L),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(L),a[C].add(g),a[E].add(g),a[S].add(g),c[C].add(p),c[E].add(p),c[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,E=y.length;C<E;++C){let S=y[C],L=S.start,H=S.count;for(let v=L,U=L+H;v<U;v+=3)f(t.getX(v+0),t.getX(v+1),t.getX(v+2))}let b=new P,M=new P,D=new P,A=new P;function R(C){D.fromBufferAttribute(s,C),A.copy(D);let E=a[C];b.copy(E),b.sub(D.multiplyScalar(D.dot(E))).normalize(),M.crossVectors(A,E);let L=M.dot(c[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,L)}for(let C=0,E=y.length;C<E;++C){let S=y[C],L=S.start,H=S.count;for(let v=L,U=L+H;v<U;v+=3)R(t.getX(v+0)),R(t.getX(v+1)),R(t.getX(v+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let m=0,d=t.count;m<d;m+=3){let _=t.getX(m+0),g=t.getX(m+1),p=t.getX(m+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,m=new l.constructor(c.length*h),d=0,_=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let f=0;f<h;f++)m[_++]=l[d++]}return new Ie(m,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let m=l[h],d=t(m,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,m=l.length;u<m;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let m=0,d=u.length;m<d;m++)h.push(u[m].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rd=new Kt,vs=new bo,va=new Ii,od=new P,ya=new P,Ma=new P,ba=new P,Il=new P,Sa=new P,ad=new P,Ea=new P,At=class extends Ve{constructor(t=new fe,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Sa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Il.fromBufferAttribute(u,t),o?Sa.addScaledVector(Il,h):Sa.addScaledVector(Il.sub(e),h))}e.add(Sa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(va.containsPoint(vs.origin)===!1&&(vs.intersectSphere(va,od)===null||vs.origin.distanceToSquared(od)>(t.far-t.near)**2))&&(rd.copy(r).invert(),vs.copy(t.ray).applyMatrix4(rd),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=m.length;_<g;_++){let p=m[_],f=o[p.materialIndex],y=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,D=b;M<D;M+=3){let A=a.getX(M),R=a.getX(M+1),C=a.getX(M+2);s=wa(this,f,t,n,l,h,u,A,R,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=_,f=g;p<f;p+=3){let y=a.getX(p),b=a.getX(p+1),M=a.getX(p+2);s=wa(this,o,t,n,l,h,u,y,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=m.length;_<g;_++){let p=m[_],f=o[p.materialIndex],y=Math.max(p.start,d.start),b=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,D=b;M<D;M+=3){let A=M,R=M+1,C=M+2;s=wa(this,f,t,n,l,h,u,A,R,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=_,f=g;p<f;p+=3){let y=p,b=p+1,M=p+2;s=wa(this,o,t,n,l,h,u,y,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function X0(i,t,e,n,s,r,o,a){let c;if(t.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Qi,a),c===null)return null;Ea.copy(a),Ea.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ea);return l<e.near||l>e.far?null:{distance:l,point:Ea.clone(),object:i}}function wa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ya),i.getVertexPosition(c,Ma),i.getVertexPosition(l,ba);let h=X0(i,t,e,n,ya,Ma,ba,ad);if(h){let u=new P;ws.getBarycoord(ad,ya,Ma,ba,u),s&&(h.uv=ws.getInterpolatedAttribute(s,a,c,l,u,new lt)),r&&(h.uv1=ws.getInterpolatedAttribute(r,a,c,l,u,new lt)),o&&(h.normal=ws.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new P,materialIndex:0};ws.getNormal(ya,Ma,ba,m.normal),h.face=m,h.barycoord=u}return h}var fn=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],m=0,d=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function _(g,p,f,y,b,M,D,A,R,C,E){let S=M/R,L=D/C,H=M/2,v=D/2,U=A/2,G=R+1,k=C+1,K=0,B=0,nt=new P;for(let ct=0;ct<k;ct++){let gt=ct*L-v;for(let zt=0;zt<G;zt++){let de=zt*S-H;nt[g]=de*y,nt[p]=gt*b,nt[f]=U,l.push(nt.x,nt.y,nt.z),nt[g]=0,nt[p]=0,nt[f]=A>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(zt/R),u.push(1-ct/C),K+=1}}for(let ct=0;ct<C;ct++)for(let gt=0;gt<R;gt++){let zt=m+gt+G*ct,de=m+gt+G*(ct+1),$=m+(gt+1)+G*(ct+1),it=m+(gt+1)+G*ct;c.push(zt,de,it),c.push(de,$,it),B+=6}a.addGroup(d,B,E),d+=B,m+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=br(i[e]);for(let s in n)t[s]=n[s]}return t}function q0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Y0={clone:br,merge:gn},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends Pi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=$0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=q0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ka=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new P,cd=new lt,ld=new lt,sn=class extends Ka{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,cd,ld),e.subVectors(ld,cd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ar=-90,cr=1,Ph=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(ar,cr,t,e);s.layers=this.layers,this.add(s);let r=new sn(ar,cr,t,e);r.layers=this.layers,this.add(r);let o=new sn(ar,cr,t,e);o.layers=this.layers,this.add(o);let a=new sn(ar,cr,t,e);a.layers=this.layers,this.add(a);let c=new sn(ar,cr,t,e);c.layers=this.layers,this.add(c);let l=new sn(ar,cr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,m,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ja=class extends Rn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:xr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Lh=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ja(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ji});r.uniforms.tEquirect.value=e;let o=new At(s,r),a=e.minFilter;return e.minFilter===Ei&&(e.minFilter=xn),new Ph(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Pl=new P,J0=new P,K0=new Xt,Si=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pl.subVectors(n,e).cross(J0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||K0.getNormalMatrix(t),s=this.coplanarPoint(Pl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new Ii,Ta=new P,So=class{constructor(t=new Si,e=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],m=s[7],d=s[8],_=s[9],g=s[10],p=s[11],f=s[12],y=s[13],b=s[14],M=s[15];if(n[0].setComponents(c-r,m-l,p-d,M-f).normalize(),n[1].setComponents(c+r,m+l,p+d,M+f).normalize(),n[2].setComponents(c+o,m+h,p+_,M+y).normalize(),n[3].setComponents(c-o,m-h,p-_,M-y).normalize(),n[4].setComponents(c-a,m-u,p-g,M-b).normalize(),e===wi)n[5].setComponents(c+a,m+u,p+g,M+b).normalize();else if(e===Ga)n[5].setComponents(a,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ta.x=s.normal.x>0?t.max.x:t.min.x,Ta.y=s.normal.y>0?t.max.y:t.min.y,Ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function j0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,_)=>d.start-_.start);let m=0;for(let d=1;d<u.length;d++){let _=u[m],g=u[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++m,u[m]=g)}u.length=m+1;for(let d=0,_=u.length;d<_;d++){let g=u[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Sr=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,m=e/c,d=[],_=[],g=[],p=[];for(let f=0;f<h;f++){let y=f*m-o;for(let b=0;b<l;b++){let M=b*u-r;_.push(M,-y,0),g.push(0,0,1),p.push(b/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){let b=y+l*f,M=y+l*(f+1),D=y+1+l*(f+1),A=y+1+l*f;d.push(b,M,A),d.push(M,D,A)}this.setIndex(d),this.setAttribute("position",new Ot(_,3)),this.setAttribute("normal",new Ot(g,3)),this.setAttribute("uv",new Ot(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tg=`#ifdef USE_ALPHAHASH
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
#endif`,eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rg=`#ifdef USE_AOMAP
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
#endif`,og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ag=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fg=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Sg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Eg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hg=`#ifdef USE_GRADIENTMAP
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
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wg=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Xg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Kg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ox=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qx=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`#include <common>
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
}`,r_=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,o_=`#define DISTANCE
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
}`,a_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`uniform float scale;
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
}`,u_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,g_=`#define MATCAP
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
}`,x_=`#define MATCAP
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
}`,__=`#define NORMAL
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
}`,v_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,y_=`#define PHONG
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
}`,M_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,b_=`#define STANDARD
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
}`,S_=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,E_=`#define TOON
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
}`,w_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,T_=`uniform float size;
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
}`,A_=`uniform vec3 diffuse;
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
}`,R_=`#include <common>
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
}`,C_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,I_=`uniform float rotation;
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
}`,P_=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Q0,alphahash_pars_fragment:tg,alphamap_fragment:eg,alphamap_pars_fragment:ng,alphatest_fragment:ig,alphatest_pars_fragment:sg,aomap_fragment:rg,aomap_pars_fragment:og,batching_pars_vertex:ag,batching_vertex:cg,begin_vertex:lg,beginnormal_vertex:hg,bsdfs:ug,iridescence_fragment:fg,bumpmap_pars_fragment:dg,clipping_planes_fragment:pg,clipping_planes_pars_fragment:mg,clipping_planes_pars_vertex:gg,clipping_planes_vertex:xg,color_fragment:_g,color_pars_fragment:vg,color_pars_vertex:yg,color_vertex:Mg,common:bg,cube_uv_reflection_fragment:Sg,defaultnormal_vertex:Eg,displacementmap_pars_vertex:wg,displacementmap_vertex:Tg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Rg,colorspace_fragment:Cg,colorspace_pars_fragment:Ig,envmap_fragment:Pg,envmap_common_pars_fragment:Lg,envmap_pars_fragment:Dg,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:Xg,envmap_vertex:Ng,fog_vertex:Fg,fog_pars_vertex:Og,fog_fragment:Bg,fog_pars_fragment:zg,gradientmap_pars_fragment:Hg,lightmap_pars_fragment:kg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Wg,lights_toon_fragment:qg,lights_toon_pars_fragment:Yg,lights_phong_fragment:Zg,lights_phong_pars_fragment:$g,lights_physical_fragment:Jg,lights_physical_pars_fragment:Kg,lights_fragment_begin:jg,lights_fragment_maps:Qg,lights_fragment_end:tx,logdepthbuf_fragment:ex,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:rx,map_pars_fragment:ox,map_particle_fragment:ax,map_particle_pars_fragment:cx,metalnessmap_fragment:lx,metalnessmap_pars_fragment:hx,morphinstance_vertex:ux,morphcolor_vertex:fx,morphnormal_vertex:dx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:xx,normal_pars_fragment:_x,normal_pars_vertex:vx,normal_vertex:yx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:Ex,iridescence_pars_fragment:wx,opaque_fragment:Tx,packing:Ax,premultiplied_alpha_fragment:Rx,project_vertex:Cx,dithering_fragment:Ix,dithering_pars_fragment:Px,roughnessmap_fragment:Lx,roughnessmap_pars_fragment:Dx,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:Nx,shadowmap_vertex:Fx,shadowmask_pars_fragment:Ox,skinbase_vertex:Bx,skinning_pars_vertex:zx,skinning_vertex:Hx,skinnormal_vertex:kx,specularmap_fragment:Vx,specularmap_pars_fragment:Gx,tonemapping_fragment:Wx,tonemapping_pars_fragment:Xx,transmission_fragment:qx,transmission_pars_fragment:Yx,uv_pars_fragment:Zx,uv_pars_vertex:$x,uv_vertex:Jx,worldpos_vertex:Kx,background_vert:jx,background_frag:Qx,backgroundCube_vert:t_,backgroundCube_frag:e_,cube_vert:n_,cube_frag:i_,depth_vert:s_,depth_frag:r_,distanceRGBA_vert:o_,distanceRGBA_frag:a_,equirect_vert:c_,equirect_frag:l_,linedashed_vert:h_,linedashed_frag:u_,meshbasic_vert:f_,meshbasic_frag:d_,meshlambert_vert:p_,meshlambert_frag:m_,meshmatcap_vert:g_,meshmatcap_frag:x_,meshnormal_vert:__,meshnormal_frag:v_,meshphong_vert:y_,meshphong_frag:M_,meshphysical_vert:b_,meshphysical_frag:S_,meshtoon_vert:E_,meshtoon_frag:w_,points_vert:T_,points_frag:A_,shadow_vert:R_,shadow_frag:C_,sprite_vert:I_,sprite_frag:P_},at={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},ri={basic:{uniforms:gn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:gn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new bt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:gn([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:gn([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:gn([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new bt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:gn([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:gn([at.points,at.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:gn([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:gn([at.common,at.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:gn([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:gn([at.sprite,at.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:gn([at.common,at.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:gn([at.lights,at.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};ri.physical={uniforms:gn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Aa={r:0,b:0,g:0},Ms=new li,L_=new Kt;function D_(i,t,e,n,s,r,o){let a=new bt(0),c=r===!0?0:1,l,h,u=null,m=0,d=null;function _(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?e:t).get(b)),b}function g(y){let b=!1,M=_(y);M===null?f(a,c):M&&M.isColor&&(f(M,1),b=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,b){let M=_(b);M&&(M.isCubeTexture||M.mapping===mc)?(h===void 0&&(h=new At(new fn(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:br(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(b.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L_.makeRotationFromEuler(Ms)),h.material.toneMapped=oe.getTransfer(M.colorSpace)!==ge,(u!==M||m!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,m=M.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new At(new Sr(2,2),new Ge({name:"BackgroundMaterial",uniforms:br(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=oe.getTransfer(M.colorSpace)!==ge,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||m!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,m=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,b){y.getRGB(Aa,cp(i)),n.buffers.color.setClear(Aa.r,Aa.g,Aa.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),c=b,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:g,addToRenderList:p}}function U_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(S,L,H,v,U){let G=!1,k=u(v,H,L);r!==k&&(r=k,l(r.object)),G=d(S,v,H,U),G&&_(S,v,H,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(S,L,H,v),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,L,H){let v=H.wireframe===!0,U=n[S.id];U===void 0&&(U={},n[S.id]=U);let G=U[L.id];G===void 0&&(G={},U[L.id]=G);let k=G[v];return k===void 0&&(k=m(c()),G[v]=k),k}function m(S){let L=[],H=[],v=[];for(let U=0;U<e;U++)L[U]=0,H[U]=0,v[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:v,object:S,attributes:{},index:null}}function d(S,L,H,v){let U=r.attributes,G=L.attributes,k=0,K=H.getAttributes();for(let B in K)if(K[B].location>=0){let ct=U[B],gt=G[B];if(gt===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(gt=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(gt=S.instanceColor)),ct===void 0||ct.attribute!==gt||gt&&ct.data!==gt.data)return!0;k++}return r.attributesNum!==k||r.index!==v}function _(S,L,H,v){let U={},G=L.attributes,k=0,K=H.getAttributes();for(let B in K)if(K[B].location>=0){let ct=G[B];ct===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(ct=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(ct=S.instanceColor));let gt={};gt.attribute=ct,ct&&ct.data&&(gt.data=ct.data),U[B]=gt,k++}r.attributes=U,r.attributesNum=k,r.index=v}function g(){let S=r.newAttributes;for(let L=0,H=S.length;L<H;L++)S[L]=0}function p(S){f(S,0)}function f(S,L){let H=r.newAttributes,v=r.enabledAttributes,U=r.attributeDivisors;H[S]=1,v[S]===0&&(i.enableVertexAttribArray(S),v[S]=1),U[S]!==L&&(i.vertexAttribDivisor(S,L),U[S]=L)}function y(){let S=r.newAttributes,L=r.enabledAttributes;for(let H=0,v=L.length;H<v;H++)L[H]!==S[H]&&(i.disableVertexAttribArray(H),L[H]=0)}function b(S,L,H,v,U,G,k){k===!0?i.vertexAttribIPointer(S,L,H,U,G):i.vertexAttribPointer(S,L,H,v,U,G)}function M(S,L,H,v){g();let U=v.attributes,G=H.getAttributes(),k=L.defaultAttributeValues;for(let K in G){let B=G[K];if(B.location>=0){let nt=U[K];if(nt===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){let ct=nt.normalized,gt=nt.itemSize,zt=t.get(nt);if(zt===void 0)continue;let de=zt.buffer,$=zt.type,it=zt.bytesPerElement,St=$===i.INT||$===i.UNSIGNED_INT||nt.gpuType===mu;if(nt.isInterleavedBufferAttribute){let ut=nt.data,Ut=ut.stride,kt=nt.offset;if(ut.isInstancedInterleavedBuffer){for(let $t=0;$t<B.locationSize;$t++)f(B.location+$t,ut.meshPerAttribute);S.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let $t=0;$t<B.locationSize;$t++)p(B.location+$t);i.bindBuffer(i.ARRAY_BUFFER,de);for(let $t=0;$t<B.locationSize;$t++)b(B.location+$t,gt/B.locationSize,$,ct,Ut*it,(kt+gt/B.locationSize*$t)*it,St)}else{if(nt.isInstancedBufferAttribute){for(let ut=0;ut<B.locationSize;ut++)f(B.location+ut,nt.meshPerAttribute);S.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ut=0;ut<B.locationSize;ut++)p(B.location+ut);i.bindBuffer(i.ARRAY_BUFFER,de);for(let ut=0;ut<B.locationSize;ut++)b(B.location+ut,gt/B.locationSize,$,ct,gt*it,gt/B.locationSize*ut*it,St)}}else if(k!==void 0){let ct=k[K];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(B.location,ct);break;case 3:i.vertexAttrib3fv(B.location,ct);break;case 4:i.vertexAttrib4fv(B.location,ct);break;default:i.vertexAttrib1fv(B.location,ct)}}}}y()}function D(){C();for(let S in n){let L=n[S];for(let H in L){let v=L[H];for(let U in v)h(v[U].object),delete v[U];delete L[H]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let H in L){let v=L[H];for(let U in v)h(v[U].object),delete v[U];delete L[H]}delete n[S.id]}function R(S){for(let L in n){let H=n[L];if(H[S.id]===void 0)continue;let v=H[S.id];for(let U in v)h(v[U].object),delete v[U];delete H[S.id]}}function C(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function N_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let _=0;_<u;_++)d+=h[_];e.update(d,n,1)}function c(l,h,u,m){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],h[_],m[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,m,0,u);let _=0;for(let g=0;g<u;g++)_+=h[g]*m[g];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function F_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Jn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ai&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==oi&&!C)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=_>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:m,maxTextures:d,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:D,maxSamples:A}}function O_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Si,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let d=u.length!==0||m||n!==0||s;return s=m,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){e=h(u,m,0)},this.setState=function(u,m,d){let _=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,b=y*4,M=f.clippingState||null;c.value=M,M=h(_,m,b,d);for(let D=0;D!==b;++D)M[D]=e[D];f.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,m,d,_){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=c.value,_!==!0||p===null){let f=d+g*4,y=m.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let b=0,M=d;b!==g;++b,M+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function B_(i){let t=new WeakMap;function e(o,a){return a===Ql?o.mapping=xr:a===th&&(o.mapping=_r),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ql||a===th)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Lh(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Er=class extends Ka{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ur=4,hd=[.125,.215,.35,.446,.526,.582],Ts=20,Ll=new Er,ud=new bt,Dl=null,Ul=0,Nl=0,Fl=!1,Ss=(1+Math.sqrt(5))/2,lr=1/Ss,fd=[new P(-Ss,lr,0),new P(Ss,lr,0),new P(-lr,0,Ss),new P(lr,0,Ss),new P(0,Ss,-lr),new P(0,Ss,lr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Rs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Dl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dl,Ul,Nl),this._renderer.xr.enabled=Fl,t.scissorTest=!1,Ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xr||t.mapping===_r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Ls,format:Jn,colorSpace:Ur,depthBuffer:!1},s=dd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z_(r)),this._blurMaterial=H_(r,t,e)}return s}_compileMaterial(t){let e=new At(this._lodPlanes[0],t);this._renderer.compile(e,Ll)}_sceneToCubeUV(t,e,n,s){let a=new sn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,m=h.toneMapping;h.getClearColor(ud),h.toneMapping=ai,h.autoClear=!1;let d=new on({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),_=new At(new fn,d),g=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,g=!0):(d.color.copy(ud),g=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):y===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let b=this._cubeSize;Ra(s,y*b,f>2?b:0,b,b),h.setRenderTarget(s),g&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=m,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===xr||t.mapping===_r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=md()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ra(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ll)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fd[(s-r-1)%fd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new At(this._lodPlanes[s],l),m=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ts-1),g=r/_,p=isFinite(r)?1+Math.floor(h*g):Ts;p>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ts}`);let f=[],y=0;for(let R=0;R<Ts;++R){let C=R/g,E=Math.exp(-C*C/2);f.push(E),R===0?y+=E:R<p&&(y+=2*E)}for(let R=0;R<f.length;R++)f[R]=f[R]/y;m.envMap.value=t.texture,m.samples.value=p,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:b}=this;m.dTheta.value=_,m.mipInt.value=b-n;let M=this._sizeLods[s],D=3*M*(s>b-ur?s-b+ur:0),A=4*(this._cubeSize-M);Ra(e,D,A,3*M,2*M),c.setRenderTarget(e),c.render(u,Ll)}};function z_(i){let t=[],e=[],n=[],s=i,r=i-ur+1+hd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ur?c=hd[o-i+ur-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,m=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,_=6,g=3,p=2,f=1,y=new Float32Array(g*_*d),b=new Float32Array(p*_*d),M=new Float32Array(f*_*d);for(let A=0;A<d;A++){let R=A%3*2/3-1,C=A>2?0:-1,E=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];y.set(E,g*_*A),b.set(m,p*_*A);let S=[A,A,A,A,A,A];M.set(S,f*_*A)}let D=new fe;D.setAttribute("position",new Ie(y,g)),D.setAttribute("uv",new Ie(b,p)),D.setAttribute("faceIndex",new Ie(M,f)),t.push(D),s>ur&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function dd(i,t,e){let n=new un(i,t,e);return n.texture.mapping=mc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ra(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function H_(i,t,e){let n=new Float32Array(Ts),s=new P(0,1,0);return new Ge({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function pd(){return new Ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bu(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function md(){return new Ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function bu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function k_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ql||c===th,h=c===xr||c===_r;if(l||h){let u=t.get(a),m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new Rs(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Rs(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function V_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function G_(i,t,e,n){let s={},r=new WeakMap;function o(u){let m=u.target;m.index!==null&&t.remove(m.index);for(let _ in m.attributes)t.remove(m.attributes[_]);for(let _ in m.morphAttributes){let g=m.morphAttributes[_];for(let p=0,f=g.length;p<f;p++)t.remove(g[p])}m.removeEventListener("dispose",o),delete s[m.id];let d=r.get(m);d&&(t.remove(d),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(u,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function c(u){let m=u.attributes;for(let _ in m)t.update(m[_],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let _ in d){let g=d[_];for(let p=0,f=g.length;p<f;p++)t.update(g[p],i.ARRAY_BUFFER)}}function l(u){let m=[],d=u.index,_=u.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let b=0,M=y.length;b<M;b+=3){let D=y[b+0],A=y[b+1],R=y[b+2];m.push(D,A,A,R,R,D)}}else if(_!==void 0){let y=_.array;g=_.version;for(let b=0,M=y.length/3-1;b<M;b+=3){let D=b+0,A=b+1,R=b+2;m.push(D,A,A,R,R,D)}}else return;let p=new(op(m)?Ja:$a)(m,1);p.version=g;let f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){let m=r.get(u);if(m){let d=u.index;d!==null&&m.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function W_(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,d){i.drawElements(n,d,r,m*o),e.update(d,n,1)}function l(m,d,_){_!==0&&(i.drawElementsInstanced(n,d,r,m*o,_),e.update(d,n,_))}function h(m,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,_);let p=0;for(let f=0;f<_;f++)p+=d[f];e.update(p,n,1)}function u(m,d,_,g){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<m.length;f++)l(m[f]/o,d[f],g[f]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,m,0,g,0,_);let f=0;for(let y=0;y<_;y++)f+=d[y]*g[y];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function X_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function q_(i,t,e){let n=new WeakMap,s=new xe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,m=n.get(a);if(m===void 0||m.count!==u){let E=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",E)};m!==void 0&&m.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;d===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let M=a.attributes.position.count*b,D=1;M>t.maxTextureSize&&(D=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*D*4*u),R=new Ya(A,M,D,u);R.type=oi,R.needsUpdate=!0;let C=b*4;for(let S=0;S<u;S++){let L=p[S],H=f[S],v=y[S],U=M*D*4*S;for(let G=0;G<L.count;G++){let k=G*C;d===!0&&(s.fromBufferAttribute(L,G),A[U+k+0]=s.x,A[U+k+1]=s.y,A[U+k+2]=s.z,A[U+k+3]=0),_===!0&&(s.fromBufferAttribute(H,G),A[U+k+4]=s.x,A[U+k+5]=s.y,A[U+k+6]=s.z,A[U+k+7]=0),g===!0&&(s.fromBufferAttribute(v,G),A[U+k+8]=s.x,A[U+k+9]=s.y,A[U+k+10]=s.z,A[U+k+11]=v.itemSize===4?s.w:1)}}m={count:u,texture:R,size:new lt(M,D)},n.set(a,m),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let _=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Y_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var wr=class extends Rn{constructor(t,e,n,s,r,o,a,c,l,h=dr){if(h!==dr&&h!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===dr&&(n=Ri),n===void 0&&h===Mr&&(n=yr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:An,this.minFilter=c!==void 0?c:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hp=new Rn,gd=new wr(1,1),up=new Ya,fp=new Mo,dp=new ja,xd=[],_d=[],vd=new Float32Array(16),yd=new Float32Array(9),Md=new Float32Array(4);function Nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xd[s];if(r===void 0&&(r=new Float32Array(s),xd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xc(i,t){let e=_d[t];e===void 0&&(e=new Int32Array(t),_d[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function j_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;Md.set(n),i.uniformMatrix2fv(this.addr,!1,Md),Je(e,n)}}function Q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;yd.set(n),i.uniformMatrix3fv(this.addr,!1,yd),Je(e,n)}}function tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if($e(e,n))return;vd.set(n),i.uniformMatrix4fv(this.addr,!1,vd),Je(e,n)}}function ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gd.compareFunction=rp,r=gd):r=hp,e.setTexture2D(t||r,s)}function hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fp,s)}function uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||dp,s)}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||up,s)}function dv(i){switch(i){case 5126:return Z_;case 35664:return $_;case 35665:return J_;case 35666:return K_;case 35674:return j_;case 35675:return Q_;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return ov;case 36295:return av;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return fv}}function pv(i,t){i.uniform1fv(this.addr,t)}function mv(i,t){let e=Nr(t,this.size,2);i.uniform2fv(this.addr,e)}function gv(i,t){let e=Nr(t,this.size,3);i.uniform3fv(this.addr,e)}function xv(i,t){let e=Nr(t,this.size,4);i.uniform4fv(this.addr,e)}function _v(i,t){let e=Nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vv(i,t){let e=Nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yv(i,t){let e=Nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Mv(i,t){i.uniform1iv(this.addr,t)}function bv(i,t){i.uniform2iv(this.addr,t)}function Sv(i,t){i.uniform3iv(this.addr,t)}function Ev(i,t){i.uniform4iv(this.addr,t)}function wv(i,t){i.uniform1uiv(this.addr,t)}function Tv(i,t){i.uniform2uiv(this.addr,t)}function Av(i,t){i.uniform3uiv(this.addr,t)}function Rv(i,t){i.uniform4uiv(this.addr,t)}function Cv(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hp,r[o])}function Iv(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||fp,r[o])}function Pv(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||dp,r[o])}function Lv(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||up,r[o])}function Dv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return xv;case 35674:return _v;case 35675:return vv;case 35676:return yv;case 5124:case 35670:return Mv;case 35667:case 35671:return bv;case 35668:case 35672:return Sv;case 35669:case 35673:return Ev;case 5125:return wv;case 36294:return Tv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Lv}}var Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dv(e.type)}},Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dv(e.type)}},Nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ol=/(\w+)(\])?(\[|\.)?/g;function bd(i,t){i.seq.push(t),i.map[t.id]=t}function Uv(i,t,e){let n=i.name,s=n.length;for(Ol.lastIndex=0;;){let r=Ol.exec(n),o=Ol.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){bd(e,l===void 0?new Dh(a,i,t):new Uh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Nh(a),bd(e,u)),e=u}}}var mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Uv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Sd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Nv=37297,Fv=0;function Ov(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ed=new Xt;function Bv(i){oe._getMatrix(Ed,oe.workingColorSpace,i);let t=`mat3( ${Ed.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case gc:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ov(i.getShaderSource(t),o)}else return s}function zv(i,t){let e=Bv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hv(i,t){let e;switch(t){case u0:e="Linear";break;case f0:e="Reinhard";break;case d0:e="Cineon";break;case p0:e="ACESFilmic";break;case g0:e="AgX";break;case x0:e="Neutral";break;case m0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ca=new P;function kv(){oe.getLuminanceCoefficients(Ca);let i=Ca.x.toFixed(4),t=Ca.y.toFixed(4),e=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function Gv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function go(i){return i!==""}function Td(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ad(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(Xv,Yv)}var qv=new Map;function Yv(i,t){let e=Zt[t];if(e===void 0){let n=qv.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fh(e)}var Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(Zv,$v)}function $v(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function Kv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xr:case _r:t="ENVMAP_TYPE_CUBE";break;case mc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===_r&&(t="ENVMAP_MODE_REFRACTION"),t}function Qv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yd:t="ENVMAP_BLENDING_MULTIPLY";break;case l0:t="ENVMAP_BLENDING_MIX";break;case h0:t="ENVMAP_BLENDING_ADD";break}return t}function t1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function e1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Jv(e),l=Kv(e),h=jv(e),u=Qv(e),m=t1(e),d=Vv(e),_=Gv(r),g=s.createProgram(),p,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(go).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(go).join(`
`),f.length>0&&(f+=`
`)):(p=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),f=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ai?Hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,zv("linearToOutputTexel",e.outputColorSpace),kv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),o=Fh(o),o=Td(o,e),o=Ad(o,e),a=Fh(a),a=Td(a,e),a=Ad(a,e),o=Rd(o),a=Rd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===Gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=y+p+o,M=y+f+a,D=Sd(s,s.VERTEX_SHADER,b),A=Sd(s,s.FRAGMENT_SHADER,M);s.attachShader(g,D),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(L){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(g).trim(),v=s.getShaderInfoLog(D).trim(),U=s.getShaderInfoLog(A).trim(),G=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,D,A);else{let K=wd(s,D,"vertex"),B=wd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+K+`
`+B)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(v===""||U==="")&&(k=!1);k&&(L.diagnostics={runnable:G,programLog:H,vertexShader:{log:v,prefix:p},fragmentShader:{log:U,prefix:f}})}s.deleteShader(D),s.deleteShader(A),C=new mr(s,g),E=Wv(s,g)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Nv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=D,this.fragmentShader=A,this}var n1=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bh(t),e.set(t,n)),n}},Bh=class{constructor(t){this.id=n1++,this.code=t,this.usedTimes=0}};function i1(i,t,e,n,s,r,o){let a=new Za,c=new Oh,l=new Set,h=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures,d=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return l.add(E),E===0?"uv":`uv${E}`}function p(E,S,L,H,v){let U=H.fog,G=v.geometry,k=E.isMeshStandardMaterial?H.environment:null,K=(E.isMeshStandardMaterial?e:t).get(E.envMap||k),B=K&&K.mapping===mc?K.image.height:null,nt=_[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,gt=ct!==void 0?ct.length:0,zt=0;G.morphAttributes.position!==void 0&&(zt=1),G.morphAttributes.normal!==void 0&&(zt=2),G.morphAttributes.color!==void 0&&(zt=3);let de,$,it,St;if(nt){let pe=ri[nt];de=pe.vertexShader,$=pe.fragmentShader}else de=E.vertexShader,$=E.fragmentShader,c.update(E),it=c.getVertexShaderID(E),St=c.getFragmentShaderID(E);let ut=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),kt=v.isInstancedMesh===!0,$t=v.isBatchedMesh===!0,Ue=!!E.map,se=!!E.matcap,ke=!!K,z=!!E.aoMap,Ln=!!E.lightMap,Qt=!!E.bumpMap,te=!!E.normalMap,Lt=!!E.displacementMap,Ee=!!E.emissiveMap,It=!!E.metalnessMap,I=!!E.roughnessMap,w=E.anisotropy>0,V=E.clearcoat>0,j=E.dispersion>0,tt=E.iridescence>0,J=E.sheen>0,Rt=E.transmission>0,ft=w&&!!E.anisotropyMap,xt=V&&!!E.clearcoatMap,re=V&&!!E.clearcoatNormalMap,st=V&&!!E.clearcoatRoughnessMap,_t=tt&&!!E.iridescenceMap,Dt=tt&&!!E.iridescenceThicknessMap,Ft=J&&!!E.sheenColorMap,vt=J&&!!E.sheenRoughnessMap,ee=!!E.specularMap,Yt=!!E.specularColorMap,Me=!!E.specularIntensityMap,N=Rt&&!!E.transmissionMap,ht=Rt&&!!E.thicknessMap,Y=!!E.gradientMap,Q=!!E.alphaMap,mt=E.alphaTest>0,dt=!!E.alphaHash,Gt=!!E.extensions,Oe=ai;E.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let cn={shaderID:nt,shaderType:E.type,shaderName:E.name,vertexShader:de,fragmentShader:$,defines:E.defines,customVertexShaderID:it,customFragmentShaderID:St,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:$t,batchingColor:$t&&v._colorsTexture!==null,instancing:kt,instancingColor:kt&&v.instanceColor!==null,instancingMorph:kt&&v.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ur,alphaToCoverage:!!E.alphaToCoverage,map:Ue,matcap:se,envMap:ke,envMapMode:ke&&K.mapping,envMapCubeUVHeight:B,aoMap:z,lightMap:Ln,bumpMap:Qt,normalMap:te,displacementMap:m&&Lt,emissiveMap:Ee,normalMapObjectSpace:te&&E.normalMapType===M0,normalMapTangentSpace:te&&E.normalMapType===sp,metalnessMap:It,roughnessMap:I,anisotropy:w,anisotropyMap:ft,clearcoat:V,clearcoatMap:xt,clearcoatNormalMap:re,clearcoatRoughnessMap:st,dispersion:j,iridescence:tt,iridescenceMap:_t,iridescenceThicknessMap:Dt,sheen:J,sheenColorMap:Ft,sheenRoughnessMap:vt,specularMap:ee,specularColorMap:Yt,specularIntensityMap:Me,transmission:Rt,transmissionMap:N,thicknessMap:ht,gradientMap:Y,opaque:E.transparent===!1&&E.blending===fr&&E.alphaToCoverage===!1,alphaMap:Q,alphaTest:mt,alphaHash:dt,combine:E.combine,mapUv:Ue&&g(E.map.channel),aoMapUv:z&&g(E.aoMap.channel),lightMapUv:Ln&&g(E.lightMap.channel),bumpMapUv:Qt&&g(E.bumpMap.channel),normalMapUv:te&&g(E.normalMap.channel),displacementMapUv:Lt&&g(E.displacementMap.channel),emissiveMapUv:Ee&&g(E.emissiveMap.channel),metalnessMapUv:It&&g(E.metalnessMap.channel),roughnessMapUv:I&&g(E.roughnessMap.channel),anisotropyMapUv:ft&&g(E.anisotropyMap.channel),clearcoatMapUv:xt&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:re&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:vt&&g(E.sheenRoughnessMap.channel),specularMapUv:ee&&g(E.specularMap.channel),specularColorMapUv:Yt&&g(E.specularColorMap.channel),specularIntensityMapUv:Me&&g(E.specularIntensityMap.channel),transmissionMapUv:N&&g(E.transmissionMap.channel),thicknessMapUv:ht&&g(E.thicknessMap.channel),alphaMapUv:Q&&g(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(te||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!G.attributes.uv&&(Ue||Q),fog:!!U,useFog:E.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:v.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:zt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Ue&&E.map.isVideoTexture===!0&&oe.getTransfer(E.map.colorSpace)===ge,decodeVideoTextureEmissive:Ee&&E.emissiveMap.isVideoTexture===!0&&oe.getTransfer(E.emissiveMap.colorSpace)===ge,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===bn,flipSided:E.side===rn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Gt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&E.extensions.multiDraw===!0||$t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return cn.vertexUv1s=l.has(1),cn.vertexUv2s=l.has(2),cn.vertexUv3s=l.has(3),l.clear(),cn}function f(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let L in E.defines)S.push(L),S.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(y(S,E),b(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function y(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function b(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){let S=_[E.type],L;if(S){let H=ri[S];L=Y0.clone(H.uniforms)}else L=E.uniforms;return L}function D(E,S){let L;for(let H=0,v=h.length;H<v;H++){let U=h[H];if(U.cacheKey===S){L=U,++L.usedTimes;break}}return L===void 0&&(L=new e1(i,S,E,r),h.push(L)),L}function A(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function R(E){c.remove(E)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:M,acquireProgram:D,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:C}}function s1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function r1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Id(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,m,d,_,g,p){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:m,material:d,groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},i[t]=f):(f.id=u.id,f.object=u,f.geometry=m,f.material=d,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=g,f.group=p),t++,f}function a(u,m,d,_,g,p){let f=o(u,m,d,_,g,p);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function c(u,m,d,_,g,p){let f=o(u,m,d,_,g,p);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,m){e.length>1&&e.sort(u||r1),n.length>1&&n.sort(m||Id),s.length>1&&s.sort(m||Id)}function h(){for(let u=t,m=i.length;u<m;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function o1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Pd,i.set(n,[o])):s>=r.length?(o=new Pd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function a1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new bt};break;case"SpotLight":e={position:new P,direction:new P,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function c1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var l1=0;function h1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function u1(i){let t=new a1,e=c1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Kt,o=new Kt;function a(l){let h=0,u=0,m=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,_=0,g=0,p=0,f=0,y=0,b=0,M=0,D=0,A=0,R=0;l.sort(h1);for(let E=0,S=l.length;E<S;E++){let L=l[E],H=L.color,v=L.intensity,U=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=H.r*v,u+=H.g*v,m+=H.b*v;else if(L.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(L.sh.coefficients[k],v);R++}else if(L.isDirectionalLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,B=e.get(L);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=L.shadow.matrix,y++}n.directional[d]=k,d++}else if(L.isSpotLight){let k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(H).multiplyScalar(v),k.distance=U,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,n.spot[g]=k;let K=L.shadow;if(L.map&&(n.spotLightMap[D]=L.map,D++,K.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[g]=K.matrix,L.castShadow){let B=e.get(L);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=G,M++}g++}else if(L.isRectAreaLight){let k=t.get(L);k.color.copy(H).multiplyScalar(v),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=k,p++}else if(L.isPointLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){let K=L.shadow,B=e.get(L);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,B.shadowCameraNear=K.camera.near,B.shadowCameraFar=K.camera.far,n.pointShadow[_]=B,n.pointShadowMap[_]=G,n.pointShadowMatrix[_]=L.shadow.matrix,b++}n.point[_]=k,_++}else if(L.isHemisphereLight){let k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(v),k.groundColor.copy(L.groundColor).multiplyScalar(v),n.hemi[f]=k,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=m;let C=n.hash;(C.directionalLength!==d||C.pointLength!==_||C.spotLength!==g||C.rectAreaLength!==p||C.hemiLength!==f||C.numDirectionalShadows!==y||C.numPointShadows!==b||C.numSpotShadows!==M||C.numSpotMaps!==D||C.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=p,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+D-A,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,C.directionalLength=d,C.pointLength=_,C.spotLength=g,C.rectAreaLength=p,C.hemiLength=f,C.numDirectionalShadows=y,C.numPointShadows=b,C.numSpotShadows=M,C.numSpotMaps=D,C.numLightProbes=R,n.version=l1++)}function c(l,h){let u=0,m=0,d=0,_=0,g=0,p=h.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){let b=l[f];if(b.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(b.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(b.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let M=n.point[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),m++}else if(b.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function Ld(i){let t=new u1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function f1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ld(i),t.set(s,[a])):r>=o.length?(a=new Ld(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var zh=class extends Pi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hh=class extends Pi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},d1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function m1(i,t,e){let n=new So,s=new lt,r=new lt,o=new xe,a=new zh({depthPacking:y0}),c=new Hh,l={},h=e.maxTextureSize,u={[Qi]:rn,[rn]:Qi,[bn]:bn},m=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:d1,fragmentShader:p1}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let _=new fe;_.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new At(_,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qd;let f=this.type;this.render=function(A,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let E=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ji),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let v=f!==bi&&this.type===bi,U=f===bi&&this.type!==bi;for(let G=0,k=A.length;G<k;G++){let K=A[G],B=K.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let nt=B.getFrameExtents();if(s.multiply(nt),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,B.mapSize.y=r.y)),B.map===null||v===!0||U===!0){let gt=this.type!==bi?{minFilter:An,magFilter:An}:{};B.map!==null&&B.map.dispose(),B.map=new un(s.x,s.y,gt),B.map.texture.name=K.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let ct=B.getViewportCount();for(let gt=0;gt<ct;gt++){let zt=B.getViewport(gt);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),H.viewport(o),B.updateMatrices(K,gt),n=B.getFrustum(),M(R,C,B.camera,K,this.type)}B.isPointLightShadow!==!0&&this.type===bi&&y(B,C),B.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(E,S,L)};function y(A,R){let C=t.update(g);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new un(s.x,s.y)),m.uniforms.shadow_pass.value=A.map.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,C,m,g,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,C,d,g,null)}function b(A,R,C,E){let S=null,L=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=C.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=S.uuid,v=R.uuid,U=l[H];U===void 0&&(U={},l[H]=U);let G=U[v];G===void 0&&(G=S.clone(),U[v]=G,R.addEventListener("dispose",D)),S=G}if(S.visible=R.visible,S.wireframe=R.wireframe,E===bi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=i.properties.get(S);H.light=C}return S}function M(A,R,C,E,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===bi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let v=t.update(A),U=A.material;if(Array.isArray(U)){let G=v.groups;for(let k=0,K=G.length;k<K;k++){let B=G[k],nt=U[B.materialIndex];if(nt&&nt.visible){let ct=b(A,nt,E,S);A.onBeforeShadow(i,A,R,C,v,ct,B),i.renderBufferDirect(C,null,v,ct,A,B),A.onAfterShadow(i,A,R,C,v,ct,B)}}}else if(U.visible){let G=b(A,U,E,S);A.onBeforeShadow(i,A,R,C,v,G,null),i.renderBufferDirect(C,null,v,G,A,null),A.onAfterShadow(i,A,R,C,v,G,null)}}let H=A.children;for(let v=0,U=H.length;v<U;v++)M(H[v],R,C,E,S)}function D(A){A.target.removeEventListener("dispose",D);for(let C in l){let E=l[C],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var g1={[ql]:Yl,[Zl]:Kl,[$l]:jl,[gr]:Jl,[Yl]:ql,[Kl]:Zl,[jl]:$l,[Jl]:gr};function x1(i,t){function e(){let N=!1,ht=new xe,Y=null,Q=new xe(0,0,0,0);return{setMask:function(mt){Y!==mt&&!N&&(i.colorMask(mt,mt,mt,mt),Y=mt)},setLocked:function(mt){N=mt},setClear:function(mt,dt,Gt,Oe,cn){cn===!0&&(mt*=Oe,dt*=Oe,Gt*=Oe),ht.set(mt,dt,Gt,Oe),Q.equals(ht)===!1&&(i.clearColor(mt,dt,Gt,Oe),Q.copy(ht))},reset:function(){N=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let N=!1,ht=!1,Y=null,Q=null,mt=null;return{setReversed:function(dt){if(ht!==dt){let Gt=t.get("EXT_clip_control");ht?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let Oe=mt;mt=null,this.setClear(Oe)}ht=dt},getReversed:function(){return ht},setTest:function(dt){dt?ut(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(dt){Y!==dt&&!N&&(i.depthMask(dt),Y=dt)},setFunc:function(dt){if(ht&&(dt=g1[dt]),Q!==dt){switch(dt){case ql:i.depthFunc(i.NEVER);break;case Yl:i.depthFunc(i.ALWAYS);break;case Zl:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case $l:i.depthFunc(i.EQUAL);break;case Jl:i.depthFunc(i.GEQUAL);break;case Kl:i.depthFunc(i.GREATER);break;case jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=dt}},setLocked:function(dt){N=dt},setClear:function(dt){mt!==dt&&(ht&&(dt=1-dt),i.clearDepth(dt),mt=dt)},reset:function(){N=!1,Y=null,Q=null,mt=null,ht=!1}}}function s(){let N=!1,ht=null,Y=null,Q=null,mt=null,dt=null,Gt=null,Oe=null,cn=null;return{setTest:function(pe){N||(pe?ut(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(pe){ht!==pe&&!N&&(i.stencilMask(pe),ht=pe)},setFunc:function(pe,Xn,mi){(Y!==pe||Q!==Xn||mt!==mi)&&(i.stencilFunc(pe,Xn,mi),Y=pe,Q=Xn,mt=mi)},setOp:function(pe,Xn,mi){(dt!==pe||Gt!==Xn||Oe!==mi)&&(i.stencilOp(pe,Xn,mi),dt=pe,Gt=Xn,Oe=mi)},setLocked:function(pe){N=pe},setClear:function(pe){cn!==pe&&(i.clearStencil(pe),cn=pe)},reset:function(){N=!1,ht=null,Y=null,Q=null,mt=null,dt=null,Gt=null,Oe=null,cn=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},m=new WeakMap,d=[],_=null,g=!1,p=null,f=null,y=null,b=null,M=null,D=null,A=null,R=new bt(0,0,0),C=0,E=!1,S=null,L=null,H=null,v=null,U=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=K>=1):B.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=K>=2);let nt=null,ct={},gt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),de=new xe().fromArray(gt),$=new xe().fromArray(zt);function it(N,ht,Y,Q){let mt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(N,dt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Y;Gt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(ht+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return dt}let St={};St[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(gr),Qt(!1),te(Nf),ut(i.CULL_FACE),z(ji);function ut(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ut(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function kt(N,ht){return u[N]!==ht?(i.bindFramebuffer(N,ht),u[N]=ht,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ht),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function $t(N,ht){let Y=d,Q=!1;if(N){Y=m.get(ht),Y===void 0&&(Y=[],m.set(ht,Y));let mt=N.textures;if(Y.length!==mt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Gt=mt.length;dt<Gt;dt++)Y[dt]=i.COLOR_ATTACHMENT0+dt;Y.length=mt.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function Ue(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let se={[Es]:i.FUNC_ADD,[qm]:i.FUNC_SUBTRACT,[Ym]:i.FUNC_REVERSE_SUBTRACT};se[Zm]=i.MIN,se[$m]=i.MAX;let ke={[Jm]:i.ZERO,[Km]:i.ONE,[jm]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[s0]:i.SRC_ALPHA_SATURATE,[n0]:i.DST_COLOR,[t0]:i.DST_ALPHA,[Qm]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[i0]:i.ONE_MINUS_DST_COLOR,[e0]:i.ONE_MINUS_DST_ALPHA,[r0]:i.CONSTANT_COLOR,[o0]:i.ONE_MINUS_CONSTANT_COLOR,[a0]:i.CONSTANT_ALPHA,[c0]:i.ONE_MINUS_CONSTANT_ALPHA};function z(N,ht,Y,Q,mt,dt,Gt,Oe,cn,pe){if(N===ji){g===!0&&(Ut(i.BLEND),g=!1);return}if(g===!1&&(ut(i.BLEND),g=!0),N!==Xm){if(N!==p||pe!==E){if((f!==Es||M!==Es)&&(i.blendEquation(i.FUNC_ADD),f=Es,M=Es),pe)switch(N){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFunc(i.ONE,i.ONE);break;case Ff:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Of:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ff:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Of:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,b=null,D=null,A=null,R.set(0,0,0),C=0,p=N,E=pe}return}mt=mt||ht,dt=dt||Y,Gt=Gt||Q,(ht!==f||mt!==M)&&(i.blendEquationSeparate(se[ht],se[mt]),f=ht,M=mt),(Y!==y||Q!==b||dt!==D||Gt!==A)&&(i.blendFuncSeparate(ke[Y],ke[Q],ke[dt],ke[Gt]),y=Y,b=Q,D=dt,A=Gt),(Oe.equals(R)===!1||cn!==C)&&(i.blendColor(Oe.r,Oe.g,Oe.b,cn),R.copy(Oe),C=cn),p=N,E=!1}function Ln(N,ht){N.side===bn?Ut(i.CULL_FACE):ut(i.CULL_FACE);let Y=N.side===rn;ht&&(Y=!Y),Qt(Y),N.blending===fr&&N.transparent===!1?z(ji):z(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Q=N.stencilWrite;a.setTest(Q),Q&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ee(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function te(N){N!==Gm?(ut(i.CULL_FACE),N!==L&&(N===Nf?i.cullFace(i.BACK):N===Wm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),L=N}function Lt(N){N!==H&&(k&&i.lineWidth(N),H=N)}function Ee(N,ht,Y){N?(ut(i.POLYGON_OFFSET_FILL),(v!==ht||U!==Y)&&(i.polygonOffset(ht,Y),v=ht,U=Y)):Ut(i.POLYGON_OFFSET_FILL)}function It(N){N?ut(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function I(N){N===void 0&&(N=i.TEXTURE0+G-1),nt!==N&&(i.activeTexture(N),nt=N)}function w(N,ht,Y){Y===void 0&&(nt===null?Y=i.TEXTURE0+G-1:Y=nt);let Q=ct[Y];Q===void 0&&(Q={type:void 0,texture:void 0},ct[Y]=Q),(Q.type!==N||Q.texture!==ht)&&(nt!==Y&&(i.activeTexture(Y),nt=Y),i.bindTexture(N,ht||St[N]),Q.type=N,Q.texture=ht)}function V(){let N=ct[nt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ft(N){de.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),de.copy(N))}function vt(N){$.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function ee(N,ht){let Y=l.get(ht);Y===void 0&&(Y=new WeakMap,l.set(ht,Y));let Q=Y.get(N);Q===void 0&&(Q=i.getUniformBlockIndex(ht,N.name),Y.set(N,Q))}function Yt(N,ht){let Q=l.get(ht).get(N);c.get(ht)!==Q&&(i.uniformBlockBinding(ht,Q,N.__bindingPointIndex),c.set(ht,Q))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},nt=null,ct={},u={},m=new WeakMap,d=[],_=null,g=!1,p=null,f=null,y=null,b=null,M=null,D=null,A=null,R=new bt(0,0,0),C=0,E=!1,S=null,L=null,H=null,v=null,U=null,de.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Ut,bindFramebuffer:kt,drawBuffers:$t,useProgram:Ue,setBlending:z,setMaterial:Ln,setFlipSided:Qt,setCullFace:te,setLineWidth:Lt,setPolygonOffset:Ee,setScissorTest:It,activeTexture:I,bindTexture:w,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:tt,texImage2D:_t,texImage3D:Dt,updateUBOMapping:ee,uniformBlockBinding:Yt,texStorage2D:re,texStorage3D:st,texSubImage2D:J,texSubImage3D:Rt,compressedTexSubImage2D:ft,compressedTexSubImage3D:xt,scissor:Ft,viewport:vt,reset:Me}}function Dd(i,t,e,n){let s=_1(n);switch(e){case jd:return i*t;case tp:return i*t;case ep:return i*t*2;case Io:return i*t/s.components*s.byteLength;case _u:return i*t/s.components*s.byteLength;case np:return i*t*2/s.components*s.byteLength;case vu:return i*t*2/s.components*s.byteLength;case Qd:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case yu:return i*t*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ih:case rh:return Math.max(i,16)*Math.max(t,8)/4;case nh:case sh:return Math.max(i,8)*Math.max(t,8)/2;case oh:case ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ch:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ph:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _h:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ka:case Sh:case Eh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ip:case wh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Th:case Ah:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _1(i){switch(i){case Ai:case $d:return{byteLength:1,components:1};case yo:case Jd:case Ls:return{byteLength:2,components:1};case gu:case xu:return{byteLength:2,components:4};case Ri:case mu:case oi:return{byteLength:4,components:1};case Kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function v1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap,u,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,w){return d?new OffscreenCanvas(I,w):Xa("canvas")}function g(I,w,V){let j=1,tt=It(I);if((tt.width>V||tt.height>V)&&(j=V/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(j*tt.width),Rt=Math.floor(j*tt.height);u===void 0&&(u=_(J,Rt));let ft=w?_(J,Rt):u;return ft.width=J,ft.height=Rt,ft.getContext("2d").drawImage(I,0,0,J,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+J+"x"+Rt+")."),ft}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function p(I){return I.generateMipmaps}function f(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,w,V,j,tt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=w;if(w===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),w===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),w===i.RGBA){let Rt=tt?gc:oe.getTransfer(j);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Rt===ge?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function M(I,w){let V;return I?w===null||w===Ri||w===yr?V=i.DEPTH24_STENCIL8:w===oi?V=i.DEPTH32F_STENCIL8:w===yo&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ri||w===yr?V=i.DEPTH_COMPONENT24:w===oi?V=i.DEPTH_COMPONENT32F:w===yo&&(V=i.DEPTH_COMPONENT16),V}function D(I,w){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==An&&I.minFilter!==xn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function A(I){let w=I.target;w.removeEventListener("dispose",A),C(w),w.isVideoTexture&&h.delete(w)}function R(I){let w=I.target;w.removeEventListener("dispose",R),S(w)}function C(I){let w=n.get(I);if(w.__webglInit===void 0)return;let V=I.source,j=m.get(V);if(j){let tt=j[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&E(I),Object.keys(j).length===0&&m.delete(V)}n.remove(I)}function E(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let V=I.source,j=m.get(V);delete j[w.__cacheKey],o.memory.textures--}function S(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let tt=0;tt<w.__webglFramebuffer[j].length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[j][tt]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=I.textures;for(let j=0,tt=V.length;j<tt;j++){let J=n.get(V[j]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(V[j])}n.remove(I)}let L=0;function H(){L=0}function v(){let I=L;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function U(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function G(I,w){let V=n.get(I);if(I.isVideoTexture&&Lt(I),I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){let j=I.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,I,w);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function k(I,w){let V=n.get(I);if(I.version>0&&V.__version!==I.version){$(V,I,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function K(I,w){let V=n.get(I);if(I.version>0&&V.__version!==I.version){$(V,I,w);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function B(I,w){let V=n.get(I);if(I.version>0&&V.__version!==I.version){it(V,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let nt={[vr]:i.REPEAT,[As]:i.CLAMP_TO_EDGE,[eh]:i.MIRRORED_REPEAT},ct={[An]:i.NEAREST,[_0]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[cl]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},gt={[b0]:i.NEVER,[R0]:i.ALWAYS,[S0]:i.LESS,[rp]:i.LEQUAL,[E0]:i.EQUAL,[A0]:i.GEQUAL,[w0]:i.GREATER,[T0]:i.NOTEQUAL};function zt(I,w){if(w.type===oi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===xn||w.magFilter===cl||w.magFilter===la||w.magFilter===Ei||w.minFilter===xn||w.minFilter===cl||w.minFilter===la||w.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,nt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,nt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,nt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ct[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ct[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,gt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===An||w.minFilter!==la&&w.minFilter!==Ei||w.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function de(I,w){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",A));let j=w.source,tt=m.get(j);tt===void 0&&(tt={},m.set(j,tt));let J=U(w);if(J!==I.__cacheKey){tt[J]===void 0&&(tt[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),tt[J].usedTimes++;let Rt=tt[I.__cacheKey];Rt!==void 0&&(tt[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&E(w)),I.__cacheKey=J,I.__webglTexture=tt[J].texture}return V}function $(I,w,V){let j=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=i.TEXTURE_3D);let tt=de(I,w),J=w.source;e.bindTexture(j,I.__webglTexture,i.TEXTURE0+V);let Rt=n.get(J);if(J.version!==Rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);let ft=oe.getPrimaries(oe.workingColorSpace),xt=w.colorSpace===Ki?null:oe.getPrimaries(w.colorSpace),re=w.colorSpace===Ki||ft===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let st=g(w.image,!1,s.maxTextureSize);st=Ee(w,st);let _t=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type),Ft=b(w.internalFormat,_t,Dt,w.colorSpace,w.isVideoTexture);zt(j,w);let vt,ee=w.mipmaps,Yt=w.isVideoTexture!==!0,Me=Rt.__version===void 0||tt===!0,N=J.dataReady,ht=D(w,st);if(w.isDepthTexture)Ft=M(w.format===Mr,w.type),Me&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Ft,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Ft,st.width,st.height,0,_t,Dt,null));else if(w.isDataTexture)if(ee.length>0){Yt&&Me&&e.texStorage2D(i.TEXTURE_2D,ht,Ft,ee[0].width,ee[0].height);for(let Y=0,Q=ee.length;Y<Q;Y++)vt=ee[Y],Yt?N&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,vt.width,vt.height,_t,Dt,vt.data):e.texImage2D(i.TEXTURE_2D,Y,Ft,vt.width,vt.height,0,_t,Dt,vt.data);w.generateMipmaps=!1}else Yt?(Me&&e.texStorage2D(i.TEXTURE_2D,ht,Ft,st.width,st.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,_t,Dt,st.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,st.width,st.height,0,_t,Dt,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Yt&&Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,Ft,ee[0].width,ee[0].height,st.depth);for(let Y=0,Q=ee.length;Y<Q;Y++)if(vt=ee[Y],w.format!==Jn)if(_t!==null)if(Yt){if(N)if(w.layerUpdates.size>0){let mt=Dd(vt.width,vt.height,w.format,w.type);for(let dt of w.layerUpdates){let Gt=vt.data.subarray(dt*mt/vt.data.BYTES_PER_ELEMENT,(dt+1)*mt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,dt,vt.width,vt.height,1,_t,Gt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,vt.width,vt.height,st.depth,_t,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ft,vt.width,vt.height,st.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,vt.width,vt.height,st.depth,_t,Dt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ft,vt.width,vt.height,st.depth,0,_t,Dt,vt.data)}else{Yt&&Me&&e.texStorage2D(i.TEXTURE_2D,ht,Ft,ee[0].width,ee[0].height);for(let Y=0,Q=ee.length;Y<Q;Y++)vt=ee[Y],w.format!==Jn?_t!==null?Yt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,vt.width,vt.height,_t,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ft,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?N&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,vt.width,vt.height,_t,Dt,vt.data):e.texImage2D(i.TEXTURE_2D,Y,Ft,vt.width,vt.height,0,_t,Dt,vt.data)}else if(w.isDataArrayTexture)if(Yt){if(Me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,Ft,st.width,st.height,st.depth),N)if(w.layerUpdates.size>0){let Y=Dd(st.width,st.height,w.format,w.type);for(let Q of w.layerUpdates){let mt=st.data.subarray(Q*Y/st.data.BYTES_PER_ELEMENT,(Q+1)*Y/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,_t,Dt,mt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,Dt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,st.width,st.height,st.depth,0,_t,Dt,st.data);else if(w.isData3DTexture)Yt?(Me&&e.texStorage3D(i.TEXTURE_3D,ht,Ft,st.width,st.height,st.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,Dt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,st.width,st.height,st.depth,0,_t,Dt,st.data);else if(w.isFramebufferTexture){if(Me)if(Yt)e.texStorage2D(i.TEXTURE_2D,ht,Ft,st.width,st.height);else{let Y=st.width,Q=st.height;for(let mt=0;mt<ht;mt++)e.texImage2D(i.TEXTURE_2D,mt,Ft,Y,Q,0,_t,Dt,null),Y>>=1,Q>>=1}}else if(ee.length>0){if(Yt&&Me){let Y=It(ee[0]);e.texStorage2D(i.TEXTURE_2D,ht,Ft,Y.width,Y.height)}for(let Y=0,Q=ee.length;Y<Q;Y++)vt=ee[Y],Yt?N&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,_t,Dt,vt):e.texImage2D(i.TEXTURE_2D,Y,Ft,_t,Dt,vt);w.generateMipmaps=!1}else if(Yt){if(Me){let Y=It(st);e.texStorage2D(i.TEXTURE_2D,ht,Ft,Y.width,Y.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Dt,st)}else e.texImage2D(i.TEXTURE_2D,0,Ft,_t,Dt,st);p(w)&&f(j),Rt.__version=J.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function it(I,w,V){if(w.image.length!==6)return;let j=de(I,w),tt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let J=n.get(tt);if(tt.version!==J.__version||j===!0){e.activeTexture(i.TEXTURE0+V);let Rt=oe.getPrimaries(oe.workingColorSpace),ft=w.colorSpace===Ki?null:oe.getPrimaries(w.colorSpace),xt=w.colorSpace===Ki||Rt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let re=w.isCompressedTexture||w.image[0].isCompressedTexture,st=w.image[0]&&w.image[0].isDataTexture,_t=[];for(let Q=0;Q<6;Q++)!re&&!st?_t[Q]=g(w.image[Q],!0,s.maxCubemapSize):_t[Q]=st?w.image[Q].image:w.image[Q],_t[Q]=Ee(w,_t[Q]);let Dt=_t[0],Ft=r.convert(w.format,w.colorSpace),vt=r.convert(w.type),ee=b(w.internalFormat,Ft,vt,w.colorSpace),Yt=w.isVideoTexture!==!0,Me=J.__version===void 0||j===!0,N=tt.dataReady,ht=D(w,Dt);zt(i.TEXTURE_CUBE_MAP,w);let Y;if(re){Yt&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,ee,Dt.width,Dt.height);for(let Q=0;Q<6;Q++){Y=_t[Q].mipmaps;for(let mt=0;mt<Y.length;mt++){let dt=Y[mt];w.format!==Jn?Ft!==null?Yt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,dt.width,dt.height,Ft,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,ee,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,dt.width,dt.height,Ft,vt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,ee,dt.width,dt.height,0,Ft,vt,dt.data)}}}else{if(Y=w.mipmaps,Yt&&Me){Y.length>0&&ht++;let Q=It(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,ee,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_t[Q].width,_t[Q].height,Ft,vt,_t[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,_t[Q].width,_t[Q].height,0,Ft,vt,_t[Q].data);for(let mt=0;mt<Y.length;mt++){let Gt=Y[mt].image[Q].image;Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,Gt.width,Gt.height,Ft,vt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,ee,Gt.width,Gt.height,0,Ft,vt,Gt.data)}}else{Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ft,vt,_t[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,Ft,vt,_t[Q]);for(let mt=0;mt<Y.length;mt++){let dt=Y[mt];Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,Ft,vt,dt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,ee,Ft,vt,dt.image[Q])}}}p(w)&&f(i.TEXTURE_CUBE_MAP),J.__version=tt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function St(I,w,V,j,tt,J){let Rt=r.convert(V.format,V.colorSpace),ft=r.convert(V.type),xt=b(V.internalFormat,Rt,ft,V.colorSpace),re=n.get(w),st=n.get(V);if(st.__renderTarget=w,!re.__hasExternalTextures){let _t=Math.max(1,w.width>>J),Dt=Math.max(1,w.height>>J);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,J,xt,_t,Dt,w.depth,0,Rt,ft,null):e.texImage2D(tt,J,xt,_t,Dt,0,Rt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,tt,st.__webglTexture,0,Qt(w)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,tt,st.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(I,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let j=w.depthTexture,tt=j&&j.isDepthTexture?j.type:null,J=M(w.stencilBuffer,tt),Rt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=Qt(w);te(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,J,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,I)}else{let j=w.textures;for(let tt=0;tt<j.length;tt++){let J=j[tt],Rt=r.convert(J.format,J.colorSpace),ft=r.convert(J.type),xt=b(J.internalFormat,Rt,ft,J.colorSpace),re=Qt(w);V&&te(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,xt,w.width,w.height):te(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);let tt=j.__webglTexture,J=Qt(w);if(w.depthTexture.format===dr)te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(w.depthTexture.format===Mr)te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function kt(I){let w=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let j=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=j}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ut(w.__webglFramebuffer,I)}else if(V){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=i.createRenderbuffer(),ut(w.__webglDepthbuffer[j],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ut(w.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(I,w,V){let j=n.get(I);w!==void 0&&St(j.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&kt(I)}function Ue(I){let w=I.texture,V=n.get(I),j=n.get(w);I.addEventListener("dispose",R);let tt=I.textures,J=I.isWebGLCubeRenderTarget===!0,Rt=tt.length>1;if(Rt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=w.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ft]=[];for(let xt=0;xt<w.mipmaps.length;xt++)V.__webglFramebuffer[ft][xt]=i.createFramebuffer()}else V.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)V.__webglFramebuffer[ft]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let ft=0,xt=tt.length;ft<xt;ft++){let re=n.get(tt[ft]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&te(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ft=0;ft<tt.length;ft++){let xt=tt[ft];V.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ft]);let re=r.convert(xt.format,xt.colorSpace),st=r.convert(xt.type),_t=b(xt.internalFormat,re,st,xt.colorSpace,I.isXRRenderTarget===!0),Dt=Qt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,_t,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,V.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),zt(i.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)St(V.__webglFramebuffer[ft][xt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt);else St(V.__webglFramebuffer[ft],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);p(w)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ft=0,xt=tt.length;ft<xt;ft++){let re=tt[ft],st=n.get(re);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),zt(i.TEXTURE_2D,re),St(V.__webglFramebuffer,I,re,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),p(re)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,j.__webglTexture),zt(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)St(V.__webglFramebuffer[xt],I,w,i.COLOR_ATTACHMENT0,ft,xt);else St(V.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,ft,0);p(w)&&f(ft),e.unbindTexture()}I.depthBuffer&&kt(I)}function se(I){let w=I.textures;for(let V=0,j=w.length;V<j;V++){let tt=w[V];if(p(tt)){let J=y(I),Rt=n.get(tt).__webglTexture;e.bindTexture(J,Rt),f(J),e.unbindTexture()}}}let ke=[],z=[];function Ln(I){if(I.samples>0){if(te(I)===!1){let w=I.textures,V=I.width,j=I.height,tt=i.COLOR_BUFFER_BIT,J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(I),ft=w.length>1;if(ft)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[xt]);let re=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,V,j,0,0,V,j,tt,i.NEAREST),c===!0&&(ke.length=0,z.length=0,ke.push(i.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ke.push(J),z.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[xt]);let re=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Qt(I){return Math.min(s.maxSamples,I.samples)}function te(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Lt(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Ee(I,w){let V=I.colorSpace,j=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Ur&&V!==Ki&&(oe.getTransfer(V)===ge?(j!==Jn||tt!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function It(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=v,this.resetTextureUnits=H,this.setTexture2D=G,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=B,this.rebindTextures=$t,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Ln,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=te}function y1(i,t){function e(n,s=Ki){let r,o=oe.getTransfer(s);if(n===Ai)return i.UNSIGNED_BYTE;if(n===gu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$d)return i.BYTE;if(n===Jd)return i.SHORT;if(n===yo)return i.UNSIGNED_SHORT;if(n===mu)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Ls)return i.HALF_FLOAT;if(n===jd)return i.ALPHA;if(n===Qd)return i.RGB;if(n===Jn)return i.RGBA;if(n===tp)return i.LUMINANCE;if(n===ep)return i.LUMINANCE_ALPHA;if(n===dr)return i.DEPTH_COMPONENT;if(n===Mr)return i.DEPTH_STENCIL;if(n===Io)return i.RED;if(n===_u)return i.RED_INTEGER;if(n===np)return i.RG;if(n===vu)return i.RG_INTEGER;if(n===yu)return i.RGBA_INTEGER;if(n===Oa||n===Ba||n===za||n===Ha)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nh||n===ih||n===sh||n===rh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oh||n===ah||n===ch)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oh||n===ah)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ch)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lh||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===_h||n===vh||n===yh||n===Mh||n===bh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ph)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_h)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ka||n===Sh||n===Eh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ka)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ip||n===wh||n===Th||n===Ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Th)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var kh=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ne=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},M1={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),f=this._getHandJoint(l,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],m=h.position.distanceTo(u.position),d=.02,_=.005;l.inputState.pinching&&m>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(M1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},b1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S1=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Rn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ge({vertexShader:b1,fragmentShader:S1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new At(new Sr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends ts{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,m=null,d=null,_=null,g=new Vh,p=e.getContextAttributes(),f=null,y=null,b=[],M=[],D=new lt,A=null,R=new sn;R.viewport=new xe;let C=new sn;C.viewport=new xe;let E=[R,C],S=new kh,L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=b[$];return it===void 0&&(it=new xo,b[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=b[$];return it===void 0&&(it=new xo,b[$]=it),it.getGripSpace()},this.getHand=function($){let it=b[$];return it===void 0&&(it=new xo,b[$]=it),it.getHandSpace()};function v($){let it=M.indexOf($.inputSource);if(it===-1)return;let St=b[it];St!==void 0&&(St.update($.inputSource,$.frame,l||o),St.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",v),s.removeEventListener("selectstart",v),s.removeEventListener("selectend",v),s.removeEventListener("squeeze",v),s.removeEventListener("squeezestart",v),s.removeEventListener("squeezeend",v),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let $=0;$<b.length;$++){let it=M[$];it!==null&&(M[$]=null,b[$].disconnect(it))}L=null,H=null,g.reset(),t.setRenderTarget(f),d=null,m=null,u=null,s=null,y=null,de.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",v),s.addEventListener("selectstart",v),s.addEventListener("selectend",v),s.addEventListener("squeeze",v),s.addEventListener("squeezestart",v),s.addEventListener("squeezeend",v),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let it={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new un(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let it=null,St=null,ut=null;p.depth&&(ut=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=p.stencil?Mr:dr,St=p.stencil?yr:Ri);let Ut={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),m=u.createProjectionLayer(Ut),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),y=new un(m.textureWidth,m.textureHeight,{format:Jn,type:Ai,depthTexture:new wr(m.textureWidth,m.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G($){for(let it=0;it<$.removed.length;it++){let St=$.removed[it],ut=M.indexOf(St);ut>=0&&(M[ut]=null,b[ut].disconnect(St))}for(let it=0;it<$.added.length;it++){let St=$.added[it],ut=M.indexOf(St);if(ut===-1){for(let kt=0;kt<b.length;kt++)if(kt>=M.length){M.push(St),ut=kt;break}else if(M[kt]===null){M[kt]=St,ut=kt;break}if(ut===-1)break}let Ut=b[ut];Ut&&Ut.connect(St)}}let k=new P,K=new P;function B($,it,St){k.setFromMatrixPosition(it.matrixWorld),K.setFromMatrixPosition(St.matrixWorld);let ut=k.distanceTo(K),Ut=it.projectionMatrix.elements,kt=St.projectionMatrix.elements,$t=Ut[14]/(Ut[10]-1),Ue=Ut[14]/(Ut[10]+1),se=(Ut[9]+1)/Ut[5],ke=(Ut[9]-1)/Ut[5],z=(Ut[8]-1)/Ut[0],Ln=(kt[8]+1)/kt[0],Qt=$t*z,te=$t*Ln,Lt=ut/(-z+Ln),Ee=Lt*-z;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ee),$.translateZ(Lt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ut[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let It=$t+Lt,I=Ue+Lt,w=Qt-Ee,V=te+(ut-Ee),j=se*Ue/I*It,tt=ke*Ue/I*It;$.projectionMatrix.makePerspective(w,V,j,tt,It,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function nt($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let it=$.near,St=$.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(St=g.depthFar)),S.near=C.near=R.near=it,S.far=C.far=R.far=St,(L!==S.near||H!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,H=S.far),R.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,S.layers.mask=R.layers.mask|C.layers.mask;let ut=$.parent,Ut=S.cameras;nt(S,ut);for(let kt=0;kt<Ut.length;kt++)nt(Ut[kt],ut);Ut.length===2?B(S,R,C):S.projectionMatrix.copy(R.projectionMatrix),ct($,S,ut)};function ct($,it,St){St===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(St.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Wa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(m===null&&d===null))return c},this.setFoveation=function($){c=$,m!==null&&(m.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let gt=null;function zt($,it){if(h=it.getViewerPose(l||o),_=it,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ut=!1;St.length!==S.cameras.length&&(S.cameras.length=0,ut=!0);for(let kt=0;kt<St.length;kt++){let $t=St[kt],Ue=null;if(d!==null)Ue=d.getViewport($t);else{let ke=u.getViewSubImage(m,$t);Ue=ke.viewport,kt===0&&(t.setRenderTargetTextures(y,ke.colorTexture,m.ignoreDepthValues?void 0:ke.depthStencilTexture),t.setRenderTarget(y))}let se=E[kt];se===void 0&&(se=new sn,se.layers.enable(kt),se.viewport=new xe,E[kt]=se),se.matrix.fromArray($t.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray($t.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),kt===0&&(S.matrix.copy(se.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ut===!0&&S.cameras.push(se)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let kt=u.getDepthInformation(St[0]);kt&&kt.isValid&&kt.texture&&g.init(t,kt,s.renderState)}}for(let St=0;St<b.length;St++){let ut=M[St],Ut=b[St];ut!==null&&Ut!==void 0&&Ut.update(ut,it,l||o)}gt&&gt($,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),_=null}let de=new lp;de.setAnimationLoop(zt),this.setAnimationLoop=function($){gt=$},this.dispose=function(){}}},bs=new li,E1=new Kt;function w1(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,cp(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,b,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),m(p,f),f.isMeshPhysicalMaterial&&d(p,f,M)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),g(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,y,b):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===rn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===rn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=t.get(f),b=y.envMap,M=y.envMapRotation;b&&(p.envMap.value=b,bs.copy(M),bs.x*=-1,bs.y*=-1,bs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),p.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(bs)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,y,b){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=b*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function m(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,y){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===rn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){let y=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let M=b.program;n.uniformBlockBinding(y,M)}function l(y,b){let M=s[y.id];M===void 0&&(_(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",p));let D=b.program;n.updateUBOMapping(y,D);let A=t.render.frame;r[y.id]!==A&&(m(y),r[y.id]=A)}function h(y){let b=u();y.__bindingPointIndex=b;let M=i.createBuffer(),D=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,D,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(y){let b=s[y.id],M=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,R=M.length;A<R;A++){let C=Array.isArray(M[A])?M[A]:[M[A]];for(let E=0,S=C.length;E<S;E++){let L=C[E];if(d(L,A,E,D)===!0){let H=L.__offset,v=Array.isArray(L.value)?L.value:[L.value],U=0;for(let G=0;G<v.length;G++){let k=v[G],K=g(k);typeof k=="number"||typeof k=="boolean"?(L.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,H+U,L.__data)):k.isMatrix3?(L.__data[0]=k.elements[0],L.__data[1]=k.elements[1],L.__data[2]=k.elements[2],L.__data[3]=0,L.__data[4]=k.elements[3],L.__data[5]=k.elements[4],L.__data[6]=k.elements[5],L.__data[7]=0,L.__data[8]=k.elements[6],L.__data[9]=k.elements[7],L.__data[10]=k.elements[8],L.__data[11]=0):(k.toArray(L.__data,U),U+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,b,M,D){let A=y.value,R=b+"_"+M;if(D[R]===void 0)return typeof A=="number"||typeof A=="boolean"?D[R]=A:D[R]=A.clone(),!0;{let C=D[R];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return D[R]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function _(y){let b=y.uniforms,M=0,D=16;for(let R=0,C=b.length;R<C;R++){let E=Array.isArray(b[R])?b[R]:[b[R]];for(let S=0,L=E.length;S<L;S++){let H=E[S],v=Array.isArray(H.value)?H.value:[H.value];for(let U=0,G=v.length;U<G;U++){let k=v[U],K=g(k),B=M%D,nt=B%K.boundary,ct=B+nt;M+=nt,ct!==0&&D-ct<K.storage&&(M+=D-ct),H.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=M,M+=K.storage}}}let A=M%D;return A>0&&(M+=D-A),y.__size=M,y.__cache={},this}function g(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function p(y){let b=y.target;b.removeEventListener("dispose",p);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Qa=class{constructor(t={}){let{canvas:e=I0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=new Uint32Array(4),g=new Int32Array(4),p=null,f=null,y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=ai,this.toneMappingExposure=1;let M=this,D=!1,A=0,R=0,C=null,E=-1,S=null,L=new xe,H=new xe,v=null,U=new bt(0),G=0,k=e.width,K=e.height,B=1,nt=null,ct=null,gt=new xe(0,0,k,K),zt=new xe(0,0,k,K),de=!1,$=new So,it=!1,St=!1,ut=new Kt,Ut=new Kt,kt=new P,$t=new xe,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ke(){return C===null?B:1}let z=n;function Ln(T,F){return e.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),z===null){let F="webgl2";if(z=Ln(F,T),z===null)throw Ln(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Qt,te,Lt,Ee,It,I,w,V,j,tt,J,Rt,ft,xt,re,st,_t,Dt,Ft,vt,ee,Yt,Me,N;function ht(){Qt=new V_(z),Qt.init(),Yt=new y1(z,Qt),te=new F_(z,Qt,t,Yt),Lt=new x1(z,Qt),te.reverseDepthBuffer&&m&&Lt.buffers.depth.setReversed(!0),Ee=new X_(z),It=new s1,I=new v1(z,Qt,Lt,It,te,Yt,Ee),w=new B_(M),V=new k_(M),j=new j0(z),Me=new U_(z,j),tt=new G_(z,j,Ee,Me),J=new Y_(z,tt,j,Ee),Ft=new q_(z,te,I),st=new O_(It),Rt=new i1(M,w,V,Qt,te,Me,st),ft=new w1(M,It),xt=new o1,re=new f1(Qt),Dt=new D_(M,w,V,Lt,J,d,c),_t=new m1(M,J,te),N=new T1(z,Ee,te,Lt),vt=new N_(z,Qt,Ee),ee=new W_(z,Qt,Ee),Ee.programs=Rt.programs,M.capabilities=te,M.extensions=Qt,M.properties=It,M.renderLists=xt,M.shadowMap=_t,M.state=Lt,M.info=Ee}ht();let Y=new Gh(M,z);this.xr=Y,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=Qt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Qt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(k,K,!1))},this.getSize=function(T){return T.set(k,K)},this.setSize=function(T,F,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=T,K=F,e.width=Math.floor(T*B),e.height=Math.floor(F*B),W===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(k*B,K*B).floor()},this.setDrawingBufferSize=function(T,F,W){k=T,K=F,B=W,e.width=Math.floor(T*W),e.height=Math.floor(F*W),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(gt)},this.setViewport=function(T,F,W,X){T.isVector4?gt.set(T.x,T.y,T.z,T.w):gt.set(T,F,W,X),Lt.viewport(L.copy(gt).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(zt)},this.setScissor=function(T,F,W,X){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,F,W,X),Lt.scissor(H.copy(zt).multiplyScalar(B).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(T){Lt.setScissorTest(de=T)},this.setOpaqueSort=function(T){nt=T},this.setTransparentSort=function(T){ct=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(T=!0,F=!0,W=!0){let X=0;if(T){let O=!1;if(C!==null){let rt=C.texture.format;O=rt===yu||rt===vu||rt===_u}if(O){let rt=C.texture.type,pt=rt===Ai||rt===Ri||rt===yo||rt===yr||rt===gu||rt===xu,Et=Dt.getClearColor(),wt=Dt.getClearAlpha(),Ht=Et.r,Wt=Et.g,Tt=Et.b;pt?(_[0]=Ht,_[1]=Wt,_[2]=Tt,_[3]=wt,z.clearBufferuiv(z.COLOR,0,_)):(g[0]=Ht,g[1]=Wt,g[2]=Tt,g[3]=wt,z.clearBufferiv(z.COLOR,0,g))}else X|=z.COLOR_BUFFER_BIT}F&&(X|=z.DEPTH_BUFFER_BIT),W&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),xt.dispose(),re.dispose(),It.dispose(),w.dispose(),V.dispose(),J.dispose(),Me.dispose(),N.dispose(),Rt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Af),Y.removeEventListener("sessionend",Rf),gs.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let T=Ee.autoReset,F=_t.enabled,W=_t.autoUpdate,X=_t.needsUpdate,O=_t.type;ht(),Ee.autoReset=T,_t.enabled=F,_t.autoUpdate=W,_t.needsUpdate=X,_t.type=O}function dt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Gt(T){let F=T.target;F.removeEventListener("dispose",Gt),Oe(F)}function Oe(T){cn(T),It.remove(T)}function cn(T){let F=It.get(T).programs;F!==void 0&&(F.forEach(function(W){Rt.releaseProgram(W)}),T.isShaderMaterial&&Rt.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,W,X,O,rt){F===null&&(F=Ue);let pt=O.isMesh&&O.matrixWorld.determinant()<0,Et=Hm(T,F,W,X,O);Lt.setMaterial(X,pt);let wt=W.index,Ht=1;if(X.wireframe===!0){if(wt=tt.getWireframeAttribute(W),wt===void 0)return;Ht=2}let Wt=W.drawRange,Tt=W.attributes.position,ce=Wt.start*Ht,be=(Wt.start+Wt.count)*Ht;rt!==null&&(ce=Math.max(ce,rt.start*Ht),be=Math.min(be,(rt.start+rt.count)*Ht)),wt!==null?(ce=Math.max(ce,0),be=Math.min(be,wt.count)):Tt!=null&&(ce=Math.max(ce,0),be=Math.min(be,Tt.count));let we=be-ce;if(we<0||we===1/0)return;Me.setup(O,X,Et,W,wt);let yn,he=vt;if(wt!==null&&(yn=j.get(wt),he=ee,he.setIndex(yn)),O.isMesh)X.wireframe===!0?(Lt.setLineWidth(X.wireframeLinewidth*ke()),he.setMode(z.LINES)):he.setMode(z.TRIANGLES);else if(O.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),Lt.setLineWidth(Ct*ke()),O.isLineSegments?he.setMode(z.LINES):O.isLineLoop?he.setMode(z.LINE_LOOP):he.setMode(z.LINE_STRIP)}else O.isPoints?he.setMode(z.POINTS):O.isSprite&&he.setMode(z.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)he.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))he.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ct=O._multiDrawStarts,gi=O._multiDrawCounts,ue=O._multiDrawCount,qn=wt?j.get(wt).bytesPerElement:1,$s=It.get(X).currentProgram.getUniforms();for(let En=0;En<ue;En++)$s.setValue(z,"_gl_DrawID",En),he.render(Ct[En]/qn,gi[En])}else if(O.isInstancedMesh)he.renderInstances(ce,we,O.count);else if(W.isInstancedBufferGeometry){let Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,gi=Math.min(W.instanceCount,Ct);he.renderInstances(ce,we,gi)}else he.render(ce,we)};function pe(T,F,W){T.transparent===!0&&T.side===bn&&T.forceSinglePass===!1?(T.side=rn,T.needsUpdate=!0,ca(T,F,W),T.side=Qi,T.needsUpdate=!0,ca(T,F,W),T.side=bn):ca(T,F,W)}this.compile=function(T,F,W=null){W===null&&(W=T),f=re.get(W),f.init(F),b.push(f),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),T!==W&&T.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let X=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let rt=O.material;if(rt)if(Array.isArray(rt))for(let pt=0;pt<rt.length;pt++){let Et=rt[pt];pe(Et,W,O),X.add(Et)}else pe(rt,W,O),X.add(rt)}),b.pop(),f=null,X},this.compileAsync=function(T,F,W=null){let X=this.compile(T,F,W);return new Promise(O=>{function rt(){if(X.forEach(function(pt){It.get(pt).currentProgram.isReady()&&X.delete(pt)}),X.size===0){O(T);return}setTimeout(rt,10)}Qt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Xn=null;function mi(T){Xn&&Xn(T)}function Af(){gs.stop()}function Rf(){gs.start()}let gs=new lp;gs.setAnimationLoop(mi),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(T){Xn=T,Y.setAnimationLoop(T),T===null?gs.stop():gs.start()},Y.addEventListener("sessionstart",Af),Y.addEventListener("sessionend",Rf),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,F,C),f=re.get(T,b.length),f.init(F),b.push(f),Ut.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),$.setFromProjectionMatrix(Ut),St=this.localClippingEnabled,it=st.init(this.clippingPlanes,St),p=xt.get(T,y.length),p.init(),y.push(p),Y.enabled===!0&&Y.isPresenting===!0){let rt=M.xr.getDepthSensingMesh();rt!==null&&al(rt,F,-1/0,M.sortObjects)}al(T,F,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(nt,ct),se=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,se&&Dt.addToRenderList(p,T),this.info.render.frame++,it===!0&&st.beginShadows();let W=f.state.shadowsArray;_t.render(W,T,F),it===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=p.opaque,O=p.transmissive;if(f.setupLights(),F.isArrayCamera){let rt=F.cameras;if(O.length>0)for(let pt=0,Et=rt.length;pt<Et;pt++){let wt=rt[pt];If(X,O,T,wt)}se&&Dt.render(T);for(let pt=0,Et=rt.length;pt<Et;pt++){let wt=rt[pt];Cf(p,T,wt,wt.viewport)}}else O.length>0&&If(X,O,T,F),se&&Dt.render(T),Cf(p,T,F);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(M,T,F),Me.resetDefaultState(),E=-1,S=null,b.pop(),b.length>0?(f=b[b.length-1],it===!0&&st.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function al(T,F,W,X){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){X&&$t.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ut);let pt=J.update(T),Et=T.material;Et.visible&&p.push(T,pt,Et,W,$t.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){let pt=J.update(T),Et=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),$t.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),$t.copy(pt.boundingSphere.center)),$t.applyMatrix4(T.matrixWorld).applyMatrix4(Ut)),Array.isArray(Et)){let wt=pt.groups;for(let Ht=0,Wt=wt.length;Ht<Wt;Ht++){let Tt=wt[Ht],ce=Et[Tt.materialIndex];ce&&ce.visible&&p.push(T,pt,ce,W,$t.z,Tt)}}else Et.visible&&p.push(T,pt,Et,W,$t.z,null)}}let rt=T.children;for(let pt=0,Et=rt.length;pt<Et;pt++)al(rt[pt],F,W,X)}function Cf(T,F,W,X){let O=T.opaque,rt=T.transmissive,pt=T.transparent;f.setupLightsView(W),it===!0&&st.setGlobalState(M.clippingPlanes,W),X&&Lt.viewport(L.copy(X)),O.length>0&&aa(O,F,W),rt.length>0&&aa(rt,F,W),pt.length>0&&aa(pt,F,W),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function If(T,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new un(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?Ls:Ai,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let rt=f.state.transmissionRenderTarget[X.id],pt=X.viewport||L;rt.setSize(pt.z,pt.w);let Et=M.getRenderTarget();M.setRenderTarget(rt),M.getClearColor(U),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),se&&Dt.render(W);let wt=M.toneMapping;M.toneMapping=ai;let Ht=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),it===!0&&st.setGlobalState(M.clippingPlanes,X),aa(T,W,X),I.updateMultisampleRenderTarget(rt),I.updateRenderTargetMipmap(rt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Tt=0,ce=F.length;Tt<ce;Tt++){let be=F[Tt],we=be.object,yn=be.geometry,he=be.material,Ct=be.group;if(he.side===bn&&we.layers.test(X.layers)){let gi=he.side;he.side=rn,he.needsUpdate=!0,Pf(we,W,X,yn,he,Ct),he.side=gi,he.needsUpdate=!0,Wt=!0}}Wt===!0&&(I.updateMultisampleRenderTarget(rt),I.updateRenderTargetMipmap(rt))}M.setRenderTarget(Et),M.setClearColor(U,G),Ht!==void 0&&(X.viewport=Ht),M.toneMapping=wt}function aa(T,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,rt=T.length;O<rt;O++){let pt=T[O],Et=pt.object,wt=pt.geometry,Ht=X===null?pt.material:X,Wt=pt.group;Et.layers.test(W.layers)&&Pf(Et,F,W,wt,Ht,Wt)}}function Pf(T,F,W,X,O,rt){T.onBeforeRender(M,F,W,X,O,rt),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(M,F,W,X,T,rt),O.transparent===!0&&O.side===bn&&O.forceSinglePass===!1?(O.side=rn,O.needsUpdate=!0,M.renderBufferDirect(W,F,X,O,T,rt),O.side=Qi,O.needsUpdate=!0,M.renderBufferDirect(W,F,X,O,T,rt),O.side=bn):M.renderBufferDirect(W,F,X,O,T,rt),T.onAfterRender(M,F,W,X,O,rt)}function ca(T,F,W){F.isScene!==!0&&(F=Ue);let X=It.get(T),O=f.state.lights,rt=f.state.shadowsArray,pt=O.state.version,Et=Rt.getParameters(T,O.state,rt,F,W),wt=Rt.getProgramCacheKey(Et),Ht=X.programs;X.environment=T.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(T.isMeshStandardMaterial?V:w).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",Gt),Ht=new Map,X.programs=Ht);let Wt=Ht.get(wt);if(Wt!==void 0){if(X.currentProgram===Wt&&X.lightsStateVersion===pt)return Df(T,Et),Wt}else Et.uniforms=Rt.getUniforms(T),T.onBeforeCompile(Et,M),Wt=Rt.acquireProgram(Et,wt),Ht.set(wt,Wt),X.uniforms=Et.uniforms;let Tt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Tt.clippingPlanes=st.uniform),Df(T,Et),X.needsLights=Vm(T),X.lightsStateVersion=pt,X.needsLights&&(Tt.ambientLightColor.value=O.state.ambient,Tt.lightProbe.value=O.state.probe,Tt.directionalLights.value=O.state.directional,Tt.directionalLightShadows.value=O.state.directionalShadow,Tt.spotLights.value=O.state.spot,Tt.spotLightShadows.value=O.state.spotShadow,Tt.rectAreaLights.value=O.state.rectArea,Tt.ltc_1.value=O.state.rectAreaLTC1,Tt.ltc_2.value=O.state.rectAreaLTC2,Tt.pointLights.value=O.state.point,Tt.pointLightShadows.value=O.state.pointShadow,Tt.hemisphereLights.value=O.state.hemi,Tt.directionalShadowMap.value=O.state.directionalShadowMap,Tt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Tt.spotShadowMap.value=O.state.spotShadowMap,Tt.spotLightMatrix.value=O.state.spotLightMatrix,Tt.spotLightMap.value=O.state.spotLightMap,Tt.pointShadowMap.value=O.state.pointShadowMap,Tt.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Wt,X.uniformsList=null,Wt}function Lf(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=mr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Df(T,F){let W=It.get(T);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Hm(T,F,W,X,O){F.isScene!==!0&&(F=Ue),I.resetTextureUnits();let rt=F.fog,pt=X.isMeshStandardMaterial?F.environment:null,Et=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ur,wt=(X.isMeshStandardMaterial?V:w).get(X.envMap||pt),Ht=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Wt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Tt=!!W.morphAttributes.position,ce=!!W.morphAttributes.normal,be=!!W.morphAttributes.color,we=ai;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(we=M.toneMapping);let yn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,he=yn!==void 0?yn.length:0,Ct=It.get(X),gi=f.state.lights;if(it===!0&&(St===!0||T!==S)){let Dn=T===S&&X.id===E;st.setState(X,T,Dn)}let ue=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==gi.state.version||Ct.outputColorSpace!==Et||O.isBatchedMesh&&Ct.batching===!1||!O.isBatchedMesh&&Ct.batching===!0||O.isBatchedMesh&&Ct.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ct.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ct.instancing===!1||!O.isInstancedMesh&&Ct.instancing===!0||O.isSkinnedMesh&&Ct.skinning===!1||!O.isSkinnedMesh&&Ct.skinning===!0||O.isInstancedMesh&&Ct.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ct.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ct.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ct.instancingMorph===!1&&O.morphTexture!==null||Ct.envMap!==wt||X.fog===!0&&Ct.fog!==rt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==st.numPlanes||Ct.numIntersection!==st.numIntersection)||Ct.vertexAlphas!==Ht||Ct.vertexTangents!==Wt||Ct.morphTargets!==Tt||Ct.morphNormals!==ce||Ct.morphColors!==be||Ct.toneMapping!==we||Ct.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Ct.__version=X.version);let qn=Ct.currentProgram;ue===!0&&(qn=ca(X,F,O));let $s=!1,En=!1,io=!1,Te=qn.getUniforms(),si=Ct.uniforms;if(Lt.useProgram(qn.program)&&($s=!0,En=!0,io=!0),X.id!==E&&(E=X.id,En=!0),$s||S!==T){Lt.buffers.depth.getReversed()?(ut.copy(T.projectionMatrix),L0(ut),D0(ut),Te.setValue(z,"projectionMatrix",ut)):Te.setValue(z,"projectionMatrix",T.projectionMatrix),Te.setValue(z,"viewMatrix",T.matrixWorldInverse);let Gi=Te.map.cameraPosition;Gi!==void 0&&Gi.setValue(z,kt.setFromMatrixPosition(T.matrixWorld)),te.logarithmicDepthBuffer&&Te.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Te.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,En=!0,io=!0)}if(O.isSkinnedMesh){Te.setOptional(z,O,"bindMatrix"),Te.setOptional(z,O,"bindMatrixInverse");let Dn=O.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Te.setValue(z,"boneTexture",Dn.boneTexture,I))}O.isBatchedMesh&&(Te.setOptional(z,O,"batchingTexture"),Te.setValue(z,"batchingTexture",O._matricesTexture,I),Te.setOptional(z,O,"batchingIdTexture"),Te.setValue(z,"batchingIdTexture",O._indirectTexture,I),Te.setOptional(z,O,"batchingColorTexture"),O._colorsTexture!==null&&Te.setValue(z,"batchingColorTexture",O._colorsTexture,I));let so=W.morphAttributes;if((so.position!==void 0||so.normal!==void 0||so.color!==void 0)&&Ft.update(O,W,qn),(En||Ct.receiveShadow!==O.receiveShadow)&&(Ct.receiveShadow=O.receiveShadow,Te.setValue(z,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(si.envMap.value=wt,si.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(si.envMapIntensity.value=F.environmentIntensity),En&&(Te.setValue(z,"toneMappingExposure",M.toneMappingExposure),Ct.needsLights&&km(si,io),rt&&X.fog===!0&&ft.refreshFogUniforms(si,rt),ft.refreshMaterialUniforms(si,X,B,K,f.state.transmissionRenderTarget[T.id]),mr.upload(z,Lf(Ct),si,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(mr.upload(z,Lf(Ct),si,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Te.setValue(z,"center",O.center),Te.setValue(z,"modelViewMatrix",O.modelViewMatrix),Te.setValue(z,"normalMatrix",O.normalMatrix),Te.setValue(z,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Dn=X.uniformsGroups;for(let Gi=0,Wi=Dn.length;Gi<Wi;Gi++){let Uf=Dn[Gi];N.update(Uf,qn),N.bind(Uf,qn)}}return qn}function km(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Vm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,F,W){It.get(T.texture).__webglTexture=F,It.get(T.depthTexture).__webglTexture=W;let X=It.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){let W=It.get(T);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,W=0){C=T,A=F,R=W;let X=!0,O=null,rt=!1,pt=!1;if(T){let wt=It.get(T);if(wt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(z.FRAMEBUFFER,null),X=!1;else if(wt.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(wt.__hasExternalTextures)I.rebindTextures(T,It.get(T.texture).__webglTexture,It.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Tt=T.depthTexture;if(wt.__boundDepthTexture!==Tt){if(Tt!==null&&It.has(Tt)&&(T.width!==Tt.image.width||T.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let Ht=T.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(pt=!0);let Wt=It.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[F])?O=Wt[F][W]:O=Wt[F],rt=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?O=It.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?O=Wt[W]:O=Wt,L.copy(T.viewport),H.copy(T.scissor),v=T.scissorTest}else L.copy(gt).multiplyScalar(B).floor(),H.copy(zt).multiplyScalar(B).floor(),v=de;if(Lt.bindFramebuffer(z.FRAMEBUFFER,O)&&X&&Lt.drawBuffers(T,O),Lt.viewport(L),Lt.scissor(H),Lt.setScissorTest(v),rt){let wt=It.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,wt.__webglTexture,W)}else if(pt){let wt=It.get(T.texture),Ht=F||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,wt.__webglTexture,W||0,Ht)}E=-1},this.readRenderTargetPixels=function(T,F,W,X,O,rt,pt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(Et=Et[pt]),Et){Lt.bindFramebuffer(z.FRAMEBUFFER,Et);try{let wt=T.texture,Ht=wt.format,Wt=wt.type;if(!te.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-X&&W>=0&&W<=T.height-O&&z.readPixels(F,W,X,O,Yt.convert(Ht),Yt.convert(Wt),rt)}finally{let wt=C!==null?It.get(C).__webglFramebuffer:null;Lt.bindFramebuffer(z.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(T,F,W,X,O,rt,pt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(Et=Et[pt]),Et){let wt=T.texture,Ht=wt.format,Wt=wt.type;if(!te.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-X&&W>=0&&W<=T.height-O){Lt.bindFramebuffer(z.FRAMEBUFFER,Et);let Tt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Tt),z.bufferData(z.PIXEL_PACK_BUFFER,rt.byteLength,z.STREAM_READ),z.readPixels(F,W,X,O,Yt.convert(Ht),Yt.convert(Wt),0);let ce=C!==null?It.get(C).__webglFramebuffer:null;Lt.bindFramebuffer(z.FRAMEBUFFER,ce);let be=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await P0(z,be,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Tt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,rt),z.deleteBuffer(Tt),z.deleteSync(be),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,W=0){T.isTexture!==!0&&(mo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);let X=Math.pow(2,-W),O=Math.floor(T.image.width*X),rt=Math.floor(T.image.height*X),pt=F!==null?F.x:0,Et=F!==null?F.y:0;I.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,pt,Et,O,rt),Lt.unbindTexture()},this.copyTextureToTexture=function(T,F,W=null,X=null,O=0){T.isTexture!==!0&&(mo("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],F=arguments[2],O=arguments[3]||0,W=null);let rt,pt,Et,wt,Ht,Wt,Tt,ce,be,we=T.isCompressedTexture?T.mipmaps[O]:T.image;W!==null?(rt=W.max.x-W.min.x,pt=W.max.y-W.min.y,Et=W.isBox3?W.max.z-W.min.z:1,wt=W.min.x,Ht=W.min.y,Wt=W.isBox3?W.min.z:0):(rt=we.width,pt=we.height,Et=we.depth||1,wt=0,Ht=0,Wt=0),X!==null?(Tt=X.x,ce=X.y,be=X.z):(Tt=0,ce=0,be=0);let yn=Yt.convert(F.format),he=Yt.convert(F.type),Ct;F.isData3DTexture?(I.setTexture3D(F,0),Ct=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(I.setTexture2DArray(F,0),Ct=z.TEXTURE_2D_ARRAY):(I.setTexture2D(F,0),Ct=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let gi=z.getParameter(z.UNPACK_ROW_LENGTH),ue=z.getParameter(z.UNPACK_IMAGE_HEIGHT),qn=z.getParameter(z.UNPACK_SKIP_PIXELS),$s=z.getParameter(z.UNPACK_SKIP_ROWS),En=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,we.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,we.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,wt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ht),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Wt);let io=T.isDataArrayTexture||T.isData3DTexture,Te=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let si=It.get(T),so=It.get(F),Dn=It.get(si.__renderTarget),Gi=It.get(so.__renderTarget);Lt.bindFramebuffer(z.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Lt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Gi.__webglFramebuffer);for(let Wi=0;Wi<Et;Wi++)io&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.get(T).__webglTexture,O,Wt+Wi),T.isDepthTexture?(Te&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.get(F).__webglTexture,O,be+Wi),z.blitFramebuffer(wt,Ht,rt,pt,Tt,ce,rt,pt,z.DEPTH_BUFFER_BIT,z.NEAREST)):Te?z.copyTexSubImage3D(Ct,O,Tt,ce,be+Wi,wt,Ht,rt,pt):z.copyTexSubImage2D(Ct,O,Tt,ce,be+Wi,wt,Ht,rt,pt);Lt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Te?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Ct,O,Tt,ce,be,rt,pt,Et,yn,he,we.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Ct,O,Tt,ce,be,rt,pt,Et,yn,we.data):z.texSubImage3D(Ct,O,Tt,ce,be,rt,pt,Et,yn,he,we):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,O,Tt,ce,rt,pt,yn,he,we.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,O,Tt,ce,we.width,we.height,yn,we.data):z.texSubImage2D(z.TEXTURE_2D,O,Tt,ce,rt,pt,yn,he,we);z.pixelStorei(z.UNPACK_ROW_LENGTH,gi),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ue),z.pixelStorei(z.UNPACK_SKIP_PIXELS,qn),z.pixelStorei(z.UNPACK_SKIP_ROWS,$s),z.pixelStorei(z.UNPACK_SKIP_IMAGES,En),O===0&&F.generateMipmaps&&z.generateMipmap(Ct),Lt.unbindTexture()},this.copyTextureToTexture3D=function(T,F,W=null,X=null,O=0){return T.isTexture!==!0&&(mo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,T=arguments[2],F=arguments[3],O=arguments[4]||0),mo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,W,X,O)},this.initRenderTarget=function(T){It.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),Lt.unbindTexture()},this.resetState=function(){A=0,R=0,C=null,Lt.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var ns=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Tr=class extends Rn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=An,h=An,u,m){super(null,o,a,c,l,h,s,r,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Eo=class extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hr=new Kt,Ud=new Kt,Ia=[],Nd=new Ci,A1=new Kt,ho=new At,uo=new Ii,tc=class extends At{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Eo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,A1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),Nd.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(Nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),uo.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),t.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),Ud.multiplyMatrices(n,hr),ho.matrixWorld=Ud,ho.raycast(t,Ia);for(let o=0,a=Ia.length;o<a;o++){let c=Ia[o];c.instanceId=r,c.object=this,e.push(c)}Ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Eo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tr(new Float32Array(s*this.count),s,this.count,Io,oi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Wh=class extends Pi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ec=new P,nc=new P,Fd=new Kt,fo=new bo,Pa=new Ii,Bl=new P,Od=new P,Xh=class extends Ve{constructor(t=new fe,e=new Wh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ec.fromBufferAttribute(e,s-1),nc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ec.distanceTo(nc);t.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,t.ray.intersectsSphere(Pa)===!1)return;Fd.copy(s).invert(),fo.copy(t.ray).applyMatrix4(Fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let g=d,p=_-1;g<p;g+=l){let f=h.getX(g),y=h.getX(g+1),b=La(this,t,fo,c,f,y);b&&e.push(b)}if(this.isLineLoop){let g=h.getX(_-1),p=h.getX(d),f=La(this,t,fo,c,g,p);f&&e.push(f)}}else{let d=Math.max(0,o.start),_=Math.min(m.count,o.start+o.count);for(let g=d,p=_-1;g<p;g+=l){let f=La(this,t,fo,c,g,g+1);f&&e.push(f)}if(this.isLineLoop){let g=La(this,t,fo,c,_-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function La(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(ec.fromBufferAttribute(o,s),nc.fromBufferAttribute(o,r),e.distanceSqToSegment(ec,nc,Bl,Od)>n)return;Bl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bl);if(!(c<t.near||c>t.far))return{distance:c,point:Od.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Bd=new P,zd=new P,ic=class extends Xh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Bd.fromBufferAttribute(e,s),zd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bd.distanceTo(zd);t.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qh=class extends Pi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hd=new Kt,Yh=new bo,Da=new Ii,Ua=new P,wo=class extends Ve{constructor(t=new fe,e=new qh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,t.ray.intersectsSphere(Da)===!1)return;Hd.copy(s).invert(),Yh.copy(t.ray).applyMatrix4(Hd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let m=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let _=m,g=d;_<g;_++){let p=l.getX(_);Ua.fromBufferAttribute(u,p),kd(Ua,p,c,s,t,e,this)}}else{let m=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let _=m,g=d;_<g;_++)Ua.fromBufferAttribute(u,_),kd(Ua,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kd(i,t,e,n,s,r,o){let a=Yh.distanceSqToPoint(i);if(a<e){let c=new P;Yh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],m=n[s+1]-h,d=(o-h)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new lt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],o=[],a=new P,c=new Kt;for(let d=0;d<=t;d++){let _=d/t;s[d]=this.getTangentAt(_,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),m<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,_))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(nn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],d*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},To=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=c-this.aX,d=l-this.aY;c=m*h-d*u+this.aX,l=m*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zh=class extends To{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Su(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let m=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;m*=h,d*=h,s(o,a,m,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Na=new P,zl=new Su,Hl=new Su,kl=new Su,Ao=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Na.subVectors(s[0],s[1]).add(s[0]),l=Na);let u=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Na),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(m),d),p=Math.pow(m.distanceToSquared(h),d);g<1e-4&&(g=1),_<1e-4&&(_=g),p<1e-4&&(p=g),zl.initNonuniformCatmullRom(l.x,u.x,m.x,h.x,_,g,p),Hl.initNonuniformCatmullRom(l.y,u.y,m.y,h.y,_,g,p),kl.initNonuniformCatmullRom(l.z,u.z,m.z,h.z,_,g,p)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(l.x,u.x,m.x,h.x,this.tension),Hl.initCatmullRom(l.y,u.y,m.y,h.y,this.tension),kl.initCatmullRom(l.z,u.z,m.z,h.z,this.tension));return n.set(zl.calc(c),Hl.calc(c),kl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function R1(i,t){let e=1-i;return e*e*t}function C1(i,t){return 2*(1-i)*i*t}function I1(i,t){return i*i*t}function _o(i,t,e,n){return R1(i,t)+C1(i,e)+I1(i,n)}function P1(i,t){let e=1-i;return e*e*e*t}function L1(i,t){let e=1-i;return 3*e*e*i*t}function D1(i,t){return 3*(1-i)*i*i*t}function U1(i,t){return i*i*i*t}function vo(i,t,e,n,s){return P1(i,t)+L1(i,e)+D1(i,n)+U1(i,s)}var sc=class extends Fn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vo(t,s.x,r.x,o.x,a.x),vo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$h=class extends Fn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vo(t,s.x,r.x,o.x,a.x),vo(t,s.y,r.y,o.y,a.y),vo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rc=class extends Fn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jh=class extends Fn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends Fn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_o(t,s.x,r.x,o.x),_o(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ac=class extends Fn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(_o(t,s.x,r.x,o.x),_o(t,s.y,r.y,o.y),_o(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Vd(a,c.x,l.x,h.x,u.x),Vd(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},Kh=Object.freeze({__proto__:null,ArcCurve:Zh,CatmullRomCurve3:Ao,CubicBezierCurve:sc,CubicBezierCurve3:$h,EllipseCurve:To,LineCurve:rc,LineCurve3:Jh,QuadraticBezierCurve:oc,QuadraticBezierCurve3:ac,SplineCurve:cc}),jh=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Kh[s.type]().fromJSON(s))}return this}},Qh=class extends jh{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new rc(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new oc(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new sc(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new cc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new To(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},tu=class i extends fe{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=nn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new P,m=new lt,d=new P,_=new P,g=new P,p=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,d.x=f*1,d.y=-p,d.z=f*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:p=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,d.x=f*1,d.y=-p,d.z=f*0,_.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(_)}for(let y=0;y<=e;y++){let b=n+y*h*s,M=Math.sin(b),D=Math.cos(b);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*M,u.y=t[A].y,u.z=t[A].x*D,o.push(u.x,u.y,u.z),m.x=y/e,m.y=A/(t.length-1),a.push(m.x,m.y);let R=c[3*A+0]*M,C=c[3*A+1],E=c[3*A+0]*D;l.push(R,C,E)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let M=b+y*t.length,D=M,A=M+t.length,R=M+t.length+1,C=M+1;r.push(D,A,C),r.push(R,C,A)}this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("uv",new Ot(a,2)),this.setAttribute("normal",new Ot(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Cs=class i extends tu{constructor(t=1,e=1,n=4,s=8){let r=new Qh;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Ar=class i extends fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new P,h=new lt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,m=3;u<=e;u++,m+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[m]/t+1)/2,h.y=(o[m+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Be=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],m=[],d=[],_=0,g=[],p=n/2,f=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(m,3)),this.setAttribute("uv",new Ot(d,2));function y(){let M=new P,D=new P,A=0,R=(e-t)/n;for(let C=0;C<=r;C++){let E=[],S=C/r,L=S*(e-t)+t;for(let H=0;H<=s;H++){let v=H/s,U=v*c+a,G=Math.sin(U),k=Math.cos(U);D.x=L*G,D.y=-S*n+p,D.z=L*k,u.push(D.x,D.y,D.z),M.set(G,R,k).normalize(),m.push(M.x,M.y,M.z),d.push(v,1-S),E.push(_++)}g.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){let S=g[E][C],L=g[E+1][C],H=g[E+1][C+1],v=g[E][C+1];(t>0||E!==0)&&(h.push(S,L,v),A+=3),(e>0||E!==r-1)&&(h.push(L,H,v),A+=3)}l.addGroup(f,A,0),f+=A}function b(M){let D=_,A=new lt,R=new P,C=0,E=M===!0?t:e,S=M===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,p*S,0),m.push(0,S,0),d.push(.5,.5),_++;let L=_;for(let H=0;H<=s;H++){let U=H/s*c+a,G=Math.cos(U),k=Math.sin(U);R.x=E*k,R.y=p*S,R.z=E*G,u.push(R.x,R.y,R.z),m.push(0,S,0),A.x=G*.5+.5,A.y=k*.5*S+.5,d.push(A.x,A.y),_++}for(let H=0;H<s;H++){let v=D+H,U=L+H;M===!0?h.push(U,U+1,v):h.push(U+1,U,v),C+=3}l.addGroup(f,C,M===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lc=class i extends Be{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hc=class i extends fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new P,M=new P,D=new P;for(let A=0;A<e.length;A+=3)d(e[A+0],b),d(e[A+1],M),d(e[A+2],D),c(b,M,D,y)}function c(y,b,M,D){let A=D+1,R=[];for(let C=0;C<=A;C++){R[C]=[];let E=y.clone().lerp(M,C/A),S=b.clone().lerp(M,C/A),L=A-C;for(let H=0;H<=L;H++)H===0&&C===A?R[C][H]=E:R[C][H]=E.clone().lerp(S,H/L)}for(let C=0;C<A;C++)for(let E=0;E<2*(A-C)-1;E++){let S=Math.floor(E/2);E%2===0?(m(R[C][S+1]),m(R[C+1][S]),m(R[C][S])):(m(R[C][S+1]),m(R[C+1][S+1]),m(R[C+1][S]))}}function l(y){let b=new P;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let y=new P;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let M=p(y)/2/Math.PI+.5,D=f(y)/Math.PI+.5;o.push(M,1-D)}_(),u()}function u(){for(let y=0;y<o.length;y+=6){let b=o[y+0],M=o[y+2],D=o[y+4],A=Math.max(b,M,D),R=Math.min(b,M,D);A>.9&&R<.1&&(b<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),D<.2&&(o[y+4]+=1))}}function m(y){r.push(y.x,y.y,y.z)}function d(y,b){let M=y*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function _(){let y=new P,b=new P,M=new P,D=new P,A=new lt,R=new lt,C=new lt;for(let E=0,S=0;E<r.length;E+=9,S+=6){y.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),A.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),D.copy(y).add(b).add(M).divideScalar(3);let L=p(D);g(A,S+0,y,L),g(R,S+2,b,L),g(C,S+4,M,L)}}function g(y,b,M,D){D<0&&y.x===1&&(o[b]=y.x-1),M.x===0&&M.z===0&&(o[b]=D/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Rr=class i extends hc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},uc=class i extends hc{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Cr=class i extends fe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,m=(e-t)/s,d=new P,_=new lt;for(let g=0;g<=s;g++){for(let p=0;p<=n;p++){let f=r+p/n*o;d.x=u*Math.cos(f),d.y=u*Math.sin(f),c.push(d.x,d.y,d.z),l.push(0,0,1),_.x=(d.x/e+1)/2,_.y=(d.y/e+1)/2,h.push(_.x,_.y)}u+=m}for(let g=0;g<s;g++){let p=g*(n+1);for(let f=0;f<n;f++){let y=f+p,b=y,M=y+n+1,D=y+n+2,A=y+1;a.push(b,M,A),a.push(M,D,A)}}this.setIndex(a),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ke=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,m=new P,d=[],_=[],g=[],p=[];for(let f=0;f<=n;f++){let y=[],b=f/n,M=0;f===0&&o===0?M=.5/e:f===n&&c===Math.PI&&(M=-.5/e);for(let D=0;D<=e;D++){let A=D/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+b*a),_.push(u.x,u.y,u.z),m.copy(u).normalize(),g.push(m.x,m.y,m.z),p.push(A+M,1-b),y.push(l++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let b=h[f][y+1],M=h[f][y],D=h[f+1][y],A=h[f+1][y+1];(f!==0||o>0)&&d.push(b,M,A),(f!==n-1||c<Math.PI)&&d.push(M,D,A)}this.setIndex(d),this.setAttribute("position",new Ot(_,3)),this.setAttribute("normal",new Ot(g,3)),this.setAttribute("uv",new Ot(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var is=class i extends fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new P,u=new P,m=new P;for(let d=0;d<=n;d++)for(let _=0;_<=s;_++){let g=_/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(g),u.y=(t+e*Math.cos(p))*Math.sin(g),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),m.subVectors(u,h).normalize(),c.push(m.x,m.y,m.z),l.push(_/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let _=1;_<=s;_++){let g=(s+1)*d+_-1,p=(s+1)*(d-1)+_-1,f=(s+1)*(d-1)+_,y=(s+1)*d+_;o.push(g,p,y),o.push(p,f,y)}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fc=class i extends fe{constructor(t=new ac(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new lt,h=new P,u=[],m=[],d=[],_=[];g(),this.setIndex(_),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(m,3)),this.setAttribute("uv",new Ot(d,2));function g(){for(let b=0;b<e;b++)p(b);p(r===!1?e:0),y(),f()}function p(b){h=t.getPointAt(b/e,h);let M=o.normals[b],D=o.binormals[b];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,C=Math.sin(R),E=-Math.cos(R);c.x=E*M.x+C*D.x,c.y=E*M.y+C*D.y,c.z=E*M.z+C*D.z,c.normalize(),m.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let D=(s+1)*(b-1)+(M-1),A=(s+1)*b+(M-1),R=(s+1)*b+M,C=(s+1)*(b-1)+M;_.push(D,A,C),_.push(A,R,C)}}function y(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)l.x=b/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Kh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Li=class extends Pi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sp,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Fa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function N1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ir=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eu=class extends Ir{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bf,endingEnd:Bf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zf:r=t,a=2*e-n;break;case Hf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case zf:o=t,c=2*n-e;break;case Hf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,d=this._weightNext,_=(n-e)/(s-e),g=_*_,p=g*_,f=-m*p+2*m*g-m*_,y=(1+m)*p+(-1.5-2*m)*g+(-.5+m)*_+1,b=(-1-d)*p+(1.5+d)*g+.5*_,M=d*p-d*g;for(let D=0;D!==a;++D)r[D]=f*o[h+D]+y*o[l+D]+b*o[c+D]+M*o[u+D];return r}},nu=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let m=0;m!==a;++m)r[m]=o[l+m]*u+o[c+m]*h;return r}},iu=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fa(e,this.TimeBufferType),this.values=Fa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fa(t.times,Array),values:Fa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Va:e=this.InterpolantFactoryMethodDiscrete;break;case Rh:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return Rh;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&N1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,m=u-n,d=u+n;for(let _=0;_!==n;++_){let g=e[u+_];if(g!==e[m+_]||g!==e[d+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,m=o*n;for(let d=0;d!==n;++d)e[m+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Rh;var Is=class extends Kn{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Va;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends Kn{};su.prototype.ValueTypeName="color";var ru=class extends Kn{};ru.prototype.ValueTypeName="number";var ou=class extends Ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)es.slerpFlat(r,0,o,l-a,o,l,c);return r}},dc=class extends Kn{InterpolantFactoryMethodLinear(t){return new ou(this.times,this.values,this.getValueSize(),t)}};dc.prototype.ValueTypeName="quaternion";dc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Kn{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Va;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends Kn{};au.prototype.ValueTypeName="vector";var cu=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=l.length;u<m;u+=2){let d=l[u],_=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null}}},F1=new cu,lu=class{constructor(t){this.manager=t!==void 0?t:F1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};lu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ro=class extends Pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Vl=new Kt,Gd=new P,Wd=new P,Co=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new So,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gd),Wd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wd),e.updateMatrixWorld(),Vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},hu=class extends Co{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Wa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},pc=class extends Pr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Xd=new Kt,po=new P,Gl=new P,uu=class extends Co{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),po.setFromMatrixPosition(t.matrixWorld),n.position.copy(po),Gl.copy(n.position),Gl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Gl),n.updateMatrixWorld(),s.makeTranslation(-po.x,-po.y,-po.z),Xd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xd)}},Lr=class extends Pr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},fu=class extends Co{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends Pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new fu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Eu="\\[\\]\\.:\\/",O1=new RegExp("["+Eu+"]","g"),wu="[^"+Eu+"]",B1="[^"+Eu.replace("\\.","")+"]",z1=/((?:WC+[\/:])*)/.source.replace("WC",wu),H1=/(WCOD+)?/.source.replace("WCOD",B1),k1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),V1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),G1=new RegExp("^"+z1+H1+k1+V1+"$"),W1=["material","materials","bones","map"],du=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O1,"")}static parseTrackName(t){let e=G1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=du;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function _c(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new fe,l=0;for(let h=0;h<i.length;++h){let u=i[h],m=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let m=0;m<i.length;++m){let d=i[m].index;for(let _=0;_<d.count;++_)u.push(d.getX(_)+h);h+=i[m].attributes.position.count}c.setIndex(u)}for(let h in r){let u=mp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let m=0;m<u;++m){let d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][m]);let _=mp(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}return c}function mp(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ie(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let m=0,d=h.count;m<d;m++)for(let _=0;_<e;_++){let g=h.getComponent(m,_);a.setComponent(m+u,_,g)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function gp(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],m=["setX","setY","setZ","setW"];for(let y=0,b=a.length;y<b;y++){let M=a[y],D=i.attributes[M];c[M]=new D.constructor(new D.array.constructor(D.count*D.itemSize),D.itemSize,D.normalized);let A=i.morphAttributes[M];A&&(l[M]||(l[M]=[]),A.forEach((R,C)=>{let E=new R.array.constructor(R.count*R.itemSize);l[M][C]=new R.constructor(E,R.itemSize,R.normalized)}))}let d=t*.5,_=Math.log10(1/t),g=Math.pow(10,_),p=d*g;for(let y=0;y<r;y++){let b=n?n.getX(y):y,M="";for(let D=0,A=a.length;D<A;D++){let R=a[D],C=i.getAttribute(R),E=C.itemSize;for(let S=0;S<E;S++)M+=`${~~(C[u[S]](b)*g+p)},`}if(M in e)h.push(e[M]);else{for(let D=0,A=a.length;D<A;D++){let R=a[D],C=i.getAttribute(R),E=i.morphAttributes[R],S=C.itemSize,L=c[R],H=l[R];for(let v=0;v<S;v++){let U=u[v],G=m[v];if(L[G](o,C[U](b)),E)for(let k=0,K=E.length;k<K;k++)H[k][G](o,E[k][U](b))}}e[M]=o,h.push(o),o++}}let f=i.clone();for(let y in i.attributes){let b=c[y];if(f.setAttribute(y,new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)),y in l)for(let M=0;M<l[y].length;M++){let D=l[y][M];f.morphAttributes[y][M]=new D.constructor(D.array.slice(0,o*D.itemSize),D.itemSize,D.normalized)}}return f.setIndex(h),f}function xp(i,t=Math.PI/3){let e=Math.cos(t),n=(1+1e-10)*100,s=[new P,new P,new P],r=new P,o=new P,a=new P,c=new P;function l(g){let p=~~(g.x*n),f=~~(g.y*n),y=~~(g.z*n);return`${p},${f},${y}`}let h=i.index?i.toNonIndexed():i,u=h.attributes.position,m={};for(let g=0,p=u.count/3;g<p;g++){let f=3*g,y=s[0].fromBufferAttribute(u,f+0),b=s[1].fromBufferAttribute(u,f+1),M=s[2].fromBufferAttribute(u,f+2);r.subVectors(M,b),o.subVectors(y,b);let D=new P().crossVectors(r,o).normalize();for(let A=0;A<3;A++){let R=s[A],C=l(R);C in m||(m[C]=[]),m[C].push(D)}}let d=new Float32Array(u.count*3),_=new Ie(d,3,!1);for(let g=0,p=u.count/3;g<p;g++){let f=3*g,y=s[0].fromBufferAttribute(u,f+0),b=s[1].fromBufferAttribute(u,f+1),M=s[2].fromBufferAttribute(u,f+2);r.subVectors(M,b),o.subVectors(y,b),a.crossVectors(r,o).normalize();for(let D=0;D<3;D++){let A=s[D],R=l(A),C=m[R];c.set(0,0,0);for(let E=0,S=C.length;E<S;E++){let L=C[E];a.dot(L)>e&&c.add(L)}c.normalize(),_.setXYZ(f+D,c.x,c.y,c.z)}}return h.setAttribute("normal",_),h}var{PI:Bt,sin:On,cos:Bn,abs:Fr,min:X1,max:tM,sign:Tu,floor:eM,hypot:nM,atan2:q1}=Math,Y1=(i,t,e)=>i+(t-i)*e,vc=4242,et=(i=0,t=1)=>(vc=vc*16807%2147483647,i+vc/2147483647*(t-i)),Hn=i=>{vc=i},We=(i,t,e)=>i.map((n,s)=>Y1(n,t[s],e)),ss=1908257,Ae=7828330,zn=3816255,Z1=i=>{let t=0;for(let e=0;e<i.length;e+=9){let[n,s,r,o,a,c,l,h,u]=i.slice(e,e+9);t+=n*(a*u-c*h)-s*(o*u-c*l)+r*(o*h-a*l)}if(t<0)for(let e=0;e<i.length;e+=9)for(let n=0;n<3;n++){let s=i[e+3+n];i[e+3+n]=i[e+6+n],i[e+6+n]=s}return i},ae=class{constructor(){this.parts=[]}add(t,e,n=1,s=.7){t.deleteAttribute("uv"),t.deleteAttribute("normal"),t.index&&(t=t.toNonIndexed()),s?t=xp(t,s):t.computeVertexNormals();let r=new bt(e),o=t.attributes.position.count,a=new Float32Array(o*3);for(let c=0;c<o;c++)a[c*3]=r.r*n,a[c*3+1]=r.g*n,a[c*3+2]=r.b*n;return t.setAttribute("color",new Ie(a,3)),this.parts.push(t),this}box(t,e,n,s,r,o,a,c=1,l=0,h=.14,u=0,m=0){let d=X1(s,r,o)*h,_=s/2,g=r/2,p=o/2,f=[],y=(C,E,S)=>f.push(new P(C,E,S))-1,b={};for(let C of[-1,1])for(let E of[-1,1])for(let S of[-1,1])b[[C,E,S]]=[y(C*_,E*(g-d),S*(p-d)),y(C*(_-d),E*g,S*(p-d)),y(C*(_-d),E*(g-d),S*p)];let M=[],D=(C,E,S)=>{let L=f[C],H=f[E],v=f[S];H.clone().sub(L).cross(v.clone().sub(L)).dot(L.clone().add(H).add(v))<0?M.push(...L,...v,...H):M.push(...L,...H,...v)},A=(C,E,S,L)=>{D(C,E,S),D(C,S,L)};for(let C of[-1,1])A(b[[C,-1,-1]][0],b[[C,1,-1]][0],b[[C,1,1]][0],b[[C,-1,1]][0]),A(b[[-1,C,-1]][1],b[[1,C,-1]][1],b[[1,C,1]][1],b[[-1,C,1]][1]),A(b[[-1,-1,C]][2],b[[1,-1,C]][2],b[[1,1,C]][2],b[[-1,1,C]][2]);for(let C of[-1,1])for(let E of[-1,1]){A(b[[C,E,-1]][0],b[[C,E,1]][0],b[[C,E,1]][1],b[[C,E,-1]][1]),A(b[[C,-1,E]][0],b[[C,1,E]][0],b[[C,1,E]][2],b[[C,-1,E]][2]),A(b[[-1,C,E]][1],b[[1,C,E]][1],b[[1,C,E]][2],b[[-1,C,E]][2]);for(let S of[-1,1])D(...b[[C,E,S]])}let R=new fe;return R.setAttribute("position",new Ot(M,3)),m&&R.rotateX(m),u&&R.rotateY(u),l&&R.rotateZ(l),this.add(R.translate(t,e,n),a,c,0)}tube(t,e,n,s,r,o,a,c=20,l=!1,h){let u=new Be(r,s,o,c,1,l);return u.rotateX(Bt/2),this.add(u.translate(t,e,n),a,h)}loft(t,e,n=28,s){let r=[],o=l=>Array.from({length:n},(h,u)=>{let m=u/n*Bt*2,d=2/(l[5]||2.4),_=Bn(m),g=On(m);return[l[1]+Tu(_)*Fr(_)**d*l[3],l[2]+Tu(g)*Fr(g)**d*l[4],l[0]]}),a=t.map(o);for(let l=0;l<a.length-1;l++)for(let h=0;h<n;h++){let u=(h+1)%n,m=a[l][h],d=a[l][u],_=a[l+1][u],g=a[l+1][h];r.push(...m,...d,..._,...m,..._,...g)}for(let[l,h,u]of[[a[0],t[0],1],[a.at(-1),t.at(-1),0]])for(let m=0;m<n;m++){let d=l[m],_=l[(m+1)%n],g=[h[1],h[2],h[0]];u?r.push(...g,..._,...d):r.push(...g,...d,..._)}let c=new fe;return c.setAttribute("position",new Ot(r,3)),this.add(c,e,s,.8)}wing(t,e,n,s){let r=[[-.5,0],[-.4,.3],[-.12,.5],[.2,.4],[.5,.06],[.5,-.06],[.2,-.3],[-.12,-.42],[-.4,-.26]],o=Fr(e[1]-t[1])>Fr(e[0]-t[0]),a=g=>r.map(([p,f])=>o?[g[0]+f*g[4],g[1],g[2]+p*g[3]]:[g[0],g[1]+f*g[4],g[2]+p*g[3]]),c=a(t),l=a(e),h=[],u=r.length,m=o?e[1]>t[1]:e[0]<t[0],d=(g,p,f,y)=>m?h.push(...g,...p,...f,...g,...f,...y):h.push(...g,...y,...f,...g,...f,...p);o&&(m=!m);for(let g=0;g<u;g++)d(c[g],c[(g+1)%u],l[(g+1)%u],l[g]);for(let[g,p]of[[l,1],[c,0]])for(let f=1;f<u-1;f++)(p?m:!m)?h.push(...g[0],...g[f],...g[f+1]):h.push(...g[0],...g[f+1],...g[f]);let _=new fe;return _.setAttribute("position",new Ot(Z1(h),3)),this.add(_,n,s,.6)}pipe(t,e,n,s=6){let r=new Ao(t.map(o=>new P(...o)));return this.add(new fc(r,t.length*5,e,s),n)}greeble(t,e,n,s,r,o,a,c=1,l=1){for(let h=0;h<t;h++){let u=et(e,n),m=et(s,r),d=et(),_=et(.08,.26)*c,g=o+_*.3*l;if(d<.16)this.tube(u,g,m,.06*c,.06*c,et(.4,1)*c,Ae,6);else if(d<.26){let p=new Be(.12*c,.14*c,_,10);this.add(p.translate(u,g,m),zn)}else this.box(u,g,m,et(.12,.5)*c,_,et(.12,.6)*c,d<.5?5657678:d<.53?9252632:a)}return this}mirror(t){for(let e of[-1,1])t(e);return this}done(){return _c(this.parts)}},Lo=(i,t,e,n,s,r,o=1)=>{for(let[a,c,l,h]of[[0,.36,5,.02],[.36,.62,1.9,-.03],[.62,.98,.5,-.08]])i.add(new Cr(a*s,c*s,26).translate(t,e,n+h),r,l*o,0)};function $1(i,t,e,n,s,r,o,a,c,l,h){let u=r-s;i.loft([[s,e,n,o*.74,o*.74,2],[s+.12,e,n,o*.86,o*.86,2],[s+u*.3,e,n,o,o,2],[s+u*.72,e,n,o*1.04,o*1.04,2],[s+u*.8,e,n,o*.97,o*.97,2]],a,24),i.add(new Be(o*.64,o*.4,.7,20,1,!0).scale(-1,1,1).rotateX(-Bt/2).translate(e,n,s+.3),ss),i.add(new Ar(o*.66,20).rotateY(Bt).translate(e,n,s+.16),526603),i.add(new lc(o*.3,o*.9,14).rotateX(-Bt/2).translate(e,n,s+.02),Ae);for(let p=0;p<12;p++){let f=p/12*Bt*2;i.box(e+Bn(f)*o*.5,n+On(f)*o*.5,s+.1,o*.34,.025,.12,5000528,1,f)}for(let[p,f,y]of[[.16,.1,c],[.34,.05,ss],[.6,.05,ss],[.79,.16,Ae]])i.tube(e,n,s+u*p,o*1.05,o*1.05,f,y,24);let m=s+u*.8,d=u*.2+.55;i.add(new Be(o*.8,o*.99,d,24,1,!0).rotateX(Bt/2).translate(e,n,m+d/2),zn),i.add(new Be(o*.72,o*.9,d,24,1,!0).scale(-1,1,1).rotateX(Bt/2).translate(e,n,m+d/2),789518);for(let p=0;p<16;p++){let f=p/16*Bt*2,y=new fn(o*.27,.07,d*1.02);y.rotateX(o*.19/d),y.translate(0,o*.91,0),y.rotateZ(f),i.add(y.translate(e,n,m+d/2),p%2?5986127:4604733,1,0)}h.en>0&&i.tube(e,n,m+d*.5,o*1.02,o*.96,.1,c,24),h.en>1&&i.tube(e,n,m+d*.78,o*.96,o*.9,.1,c,24),Lo(t,e,n,m+d*.42,o*.8,l);for(let p=0;p<8;p++){let f=p/8*Bt*2+.2;t.box(e+Bn(f)*o*.55,n+On(f)*o*.55,m+d*.46,o*.3,.03,.05,328965,1,f)}let _=Tu(e)||1;i.pipe([[e+_*o*.5,n+o*.92,s+u*.2],[e+_*o*.62,n+o*.94,s+u*.45],[e+_*o*.5,n+o*1,s+u*.74]],.05,Ae),i.pipe([[e-_*o*.45,n+o*.98,s+u*.28],[e-_*o*.38,n+o*1.06,s+u*.5],[e-_*o*.5,n+o*.98,s+u*.72]],.04,9255452);let g=5+h.cool*3;for(let p=0;p<g;p++)i.box(e,n+o*1.06,s+u*(.36+p/g*.3),o*.5,o*(.2+h.cool*.14),.05,h.cool?10467012:6183764);for(let p=0;p<22;p++){let f=et(.1,Bt-.1),y=et(.2,.74);i.box(e+Bn(f)*o*1.02,n+On(f)*o*1.02,s+u*y,et(.08,.24),.07,et(.1,.42),et()<.4?5657678:a,.9,f-Bt/2)}return[e,n,m+d*.8,o]}function _p(i=13127708){let t=new ae,e=14275784;t.mirror(s=>{t.loft([[0,0,0,.1,.1,2],[.42,0,0,.085,.09,2]].map(r=>[r[0],0,0,r[3],r[4],2]),i,14),t.parts.at(-1).rotateX(-Bt/2).translate(s*.11,.1,0),t.add(new Cs(.105,.34,4,12).translate(s*.105,.72,0),i),t.box(s*.11,.07,-.05,.16,.14,.32,2500394,1,0,.3),t.box(s*.11,.5,-.08,.15,.16,.09,e,1,0,.3),t.add(new Cs(.065,.24,4,10).rotateZ(s*.16).translate(s*.29,1.2,0),i),t.add(new Cs(.056,.22,4,10).rotateX(-.5).translate(s*.33,.93,-.07),i),t.add(new Ke(.07,10,8).translate(s*.335,.78,-.14),2500394),t.add(new Ke(.105,12,8).translate(s*.235,1.36,0),e)}),t.loft([[.9,0,0,.17,.12,2.6],[1.08,0,0,.15,.11,2.6],[1.3,0,0,.22,.14,2.6],[1.42,0,0,.19,.12,2.6],[1.47,0,0,.08,.08,2]],i,18),t.parts.at(-1).rotateX(-Bt/2),t.box(0,1.26,-.13,.26,.2,.07,e,1,0,.25).box(0,.93,0,.36,.07,.27,2500394,1,0,.3).box(0,1.22,.19,.3,.42,.16,5592666,1,0,.2).box(.07,1.3,-.17,.06,.04,.02,16756784),t.pipe([[.1,1.3,-.14],[.2,1.36,-.12],[.14,1.42,.1]],.018,2500394),t.add(new Ke(.165,22,16).scale(1,1.06,1.08).translate(0,1.63,0),e),t.box(0,1.79,.02,.05,.05,.26,i,1,0,.3),t.mirror(s=>t.add(new Be(.06,.06,.05,12).rotateZ(Bt/2).translate(s*.165,1.62,.01),i));let n=new ae;return n.add(new Ke(.15,20,12,0,Bt*2,Bt*.3,Bt*.42).scale(.98,1,1).translate(0,1.625,-.045),658448),[t.done(),n.done()]}function J1(i,t,e,n,s,r,o){i.box(e,n+.06,s+.42,.52,.74,.14,2500394,1,0,.3).box(e,n-.18,s,.9,.1,1.9,1513498),i.loft([[s-.1,e,n+.06,.2,.24,2.4],[s+.3,e,n+.1,.27,.26,2.4]],o,14),i.add(new Ke(.19,18,14).scale(1,1.05,1.1).translate(e,n+.5,s+.1),15131352),i.add(new Ke(.18,16,10,0,Bt*2,Bt*.3,Bt*.4).translate(e,n+.5,s+.06),1380362),i.box(e,n+.7,s+.14,.05,.05,.3,o,1,0,.3),i.box(e,n+.06,s-.75,.6,.26,.2,2763567),t.box(e-.14,n+.15,s-.62,.16,.1,.02,6281471,1.5).box(e+.14,n+.15,s-.62,.16,.1,.02,16751164,1.4)}var K1={strizh:{body:[[-6,0,-.12,.1,.07,2],[-5.2,0,-.08,.3,.2,2.4],[-3.6,0,0,.62,.44,2.8],[-1.9,0,.05,.95,.68,2.9],[.2,0,.06,1.12,.78,3],[1.9,0,.06,1,.7,3],[2.8,0,.06,.66,.5,2.6]],cab:[0,.52,-2],eng:[[1.88,.1,-1.35,2.35,.92]],w:[[[1.3,.02,.55,3.7,.4],[6.4,-.34,2.35,1.25,.11],.44,.62,1]],can:[[.62,.05,-3.3,1.2,.14],[2.35,.2,-2.65,.5,.05]],fin:[[1.88,.95,1.3,1.9,.2],[2.5,3.1,2.4,.75,.08]]},shershen:{body:[[-6.8,0,-.2,.07,.06,2],[-5.6,0,-.14,.24,.18,2.2],[-3.6,0,-.02,.5,.4,2.4],[-1.6,0,.08,.74,.62,2.5],[.8,0,.08,.8,.64,2.6],[2.6,0,.06,.56,.46,2.4]],cab:[0,.44,-2.1],eng:[[1.32,.3,-.9,2.3,.72],[1.5,-.62,-.2,2.2,.5]],w:[[[.9,.1,-.1,3.4,.34],[5.1,-.5,3.5,.85,.09],.3,.42,1],[[.9,-.1,1.6,1.6,.2],[2.9,-1.35,3,.5,.06],.5,.7]],can:[[.4,.02,-4.1,1,.1],[1.7,-.05,-3.3,.35,.04]],fin:[[1.2,.9,1.4,1.8,.16],[2.1,3.5,3.1,.5,.06]]},bastion:{body:[[-5,0,-.2,.5,.26,3.4],[-4.3,0,-.16,.95,.5,3.6],[-2.6,0,0,1.3,.84,3.8],[0,0,.1,1.55,1.05,3.8],[2,0,.1,1.5,1,3.8],[3,0,.06,1.1,.7,3.2]],cab:[0,.74,-2],eng:[[2.62,.25,-1.7,2.5,1.12]],w:[[[1.6,-.3,.2,4.2,.6],[6.7,-.8,.9,2.3,.26],.5,.74,1],[[1.6,.3,-1.2,1.6,.34],[4.3,1.2,-.6,1,.16],.5,.72,2]],fin:[[2.62,1.3,1.2,2.1,.3],[2.9,2.7,1.8,1.2,.14]],arm:1},kometa:{body:[[-6.4,0,-.1,.08,.08,2],[-5,0,-.06,.38,.28,2.3],[-3,0,.02,.74,.55,2.5],[-.6,0,.08,1.02,.74,2.6],[1.6,0,.08,.94,.66,2.6],[2.9,0,.06,.6,.46,2.4]],cab:[0,.52,-2.3],eng:[[1.75,.12,-1.2,2.6,.9]],w:[[[1.3,0,1.2,3.1,.36],[6.6,.1,-2.3,1,.1],.45,.64,1],[[1.2,-.3,1.5,1.8,.2],[3.6,-1.5,2.6,.6,.07],.5,.7]],can:[[.6,.1,-3.4,1,.12],[2,.5,-3,.4,.05]],fin:[[1.75,.95,1.6,1.7,.18],[2.9,2.9,2.9,.6,.07]]},fantom:{body:[[-6.2,0,-.05,.06,.04,1.5],[-4.6,0,0,.62,.26,1.6],[-2.2,0,.04,1.35,.56,1.7],[.6,0,.04,1.75,.7,1.8],[2.4,0,.02,1.5,.46,1.8],[3,0,0,1.2,.3,1.8]],cab:[0,.4,-1.8],eng:[[1.1,.06,-.6,2.4,.66]],w:[[[1.1,0,-.5,5.6,.34],[6.9,-.1,3.3,.8,.07],.36,.44,1],[[4.2,-.02,2.3,1.6,.12],[5.6,1.3,3.8,.4,.04],.6,.8]],fin:[[1.3,.5,1.6,1.6,.14],[2.6,2,3,.5,.05]]},grom:{body:[[-5.4,0,-.3,.3,.2,3],[-4.4,0,-.24,.74,.42,3.4],[-2.4,0,-.05,1.12,.8,3.4],[.2,0,.1,1.36,1.02,3.4],[2.2,0,.14,1.3,.98,3.4],[2.9,0,.1,.9,.7,3]],cab:[0,.66,-2.2],eng:[[2.35,.55,-1.3,2.4,.84],[2.2,-.85,-.8,2.2,.7]],w:[[[1.4,.1,.4,3.8,.5],[6.9,1,1.4,1.5,.16],.4,.56,1],[[1.4,-.3,.5,3.4,.44],[6.2,-1.9,1.3,1.4,.14],.4,.56,1]],fin:[[2.35,1.35,1.2,1.8,.22],[2.7,3,2.1,.8,.09]],arm:1}};function vp(i,t){Hn(4242);let e=K1[i.id],n=i.W,s=i.O,r=new ae,o=new ae,a=new ae,c=[],l=[],h=new bt(...i.glow.map(g=>g/6.5));r.loft(e.body,n,36);let u=g=>{let p=e.body;for(let f=1;f<p.length;f++)if(g<=p[f][0])return We(p[f-1],p[f],(g-p[f-1][0])/(p[f][0]-p[f-1][0]));return p.at(-1)};for(let g of[-4.2,-3.1,-.7,.5,1.6]){let p=u(g);r.loft([[g-.035,p[1],p[2],p[3]*1.012,p[4]*1.012,p[5]],[g+.035,p[1],p[2],p[3]*1.012,p[4]*1.012,p[5]]],ss,36)}{let g=u(-4.7),p=u(-4.1);r.loft([[-4.7,0,g[2],g[3]*1.02,g[4]*1.02,g[5]],[-4.1,0,p[2],p[3]*1.02,p[4]*1.02,p[5]]],s,36)}r.mirror(g=>r.pipe([[g*.05,e.body[0][2],e.body[0][0]+.2],[g*.06,e.body[0][2],e.body[0][0]-1.1]],.022,Ae,5));{let g=u(.8),p=g[2]+g[4];r.box(0,p,.9,g[3]*.74,.26,3,5657420).box(0,p+.12,.9,g[3]*.46,.2,2.7,n),r.greeble(46,-g[3]*.62,g[3]*.62,-.4,2.3,p+.06,n,.62),r.mirror(f=>r.pipe([[f*g[3]*.5,p+.1,-.5],[f*g[3]*.56,p+.16,.7],[f*g[3]*.42,p+.08,2.3]],.055,Ae)),r.greeble(26,-g[3]*.6,g[3]*.6,-2,2.4,g[2]-g[4],5986384,.8,-1),r.mirror(f=>{for(let y=0;y<9;y++){let b=-3+y*.62,M=u(b);r.box(f*M[3]*.985,M[2]+et(-.2,.2)*M[4],b,.09,M[4]*et(.3,.7),et(.3,.52),y%4===1?s:y%3?n:6315349)}}),r.box(0,p+.3,2.2,.1,.5,.6,s).pipe([[0,p+.4,1.9],[0,p+1.15,2.25]],.02,Ae,5)}{let g=e.body.at(-1),p=g[0],f=g[3],y=g[4];r.loft([[p-.02,g[1],g[2],f*1.03,y*1.03,g[5]],[p+.16,g[1],g[2],f*.98,y*.98,g[5]]],zn,30),r.loft([[p+.14,g[1],g[2],f*.84,y*.82,g[5]],[p+.19,g[1],g[2],f*.84,y*.82,g[5]]],1052947,30);for(let b=-2;b<3;b++)r.box(g[1],g[2]+b*y*.28,p+.2,f*1.4,.045,.1,Ae);r.box(g[1],g[2],p+.24,f*.5,y*.7,.16,3026739,1,0,.3),r.tube(g[1],g[2],p+.34,y*.24,y*.3,.2,Ae,16),o.add(new Ar(y*.2,16).translate(g[1],g[2],p+.45),h,2.2,0),r.mirror(b=>o.box(b*f*.62,g[2]+y*.1,p+.24,.08,.16,.05,16726554,3))}let[m,d,_]=e.cab;J1(r,o,m,d,_,n,s);{let g=[[-1.5,.1,.05],[-1.1,.33,.32],[-.4,.5,.62],[.25,.52,.7],[.8,.42,.5],[1.3,.24,.16]];a.loft(g.map(([p,f,y])=>[_+p,m,d+.02,f,y,2.1]),10470618,24);for(let p of[1,2,4]){let[f,y,b]=g[p];r.add(new is(1,.06,6,20,Bt).scale(y*1.03,b*1.05,1).translate(m,d+.02,_+f),p===4?n:5591885)}r.mirror(p=>r.pipe(g.map(([f,y])=>[m+p*y*1.02,d+.04,_+f]),.055,n))}for(let[g,p,f,y,b]of e.eng)r.mirror(M=>{let D=$1(r,o,M*g,p,f,y,b,n,s,h,t);c.push(D),r.box(M*g*.55,p,(f+y)/2,g*.6,b*.7,(y-f)*.5,4868162)});for(let[g,p,f,y,b]of e.w)r.mirror(M=>{let D=S=>[S[0]*M,...S.slice(1)],A=D(g),R=D(p),C=Fr(R[1]-A[1])>Fr(R[0]-A[0]);r.wing(A,We(A,R,f),n).wing(We(A,R,f),We(A,R,y),s).wing(We(A,R,y),R,n);for(let S of[f,y,.16]){let L=We(A,R,S),H=We(A,R,S+.008);L[4]*=1.05,H[4]*=1.05,L[3]*=1.004,H[3]*=1.004,r.wing(L,H,ss)}let E=S=>{let L=We(A,R,S);return[L[0],L[1],L[2]+L[3]*.5+L[3]*.09,L[3]*.15,L[4]*.3]};if(r.wing(E(.2),E(.52),6973279).wing(E(.55),E(.9),s),!C)for(let S=0;S<15;S++){let L=et(.08,.92),H=et(-.3,.24),v=We(A,R,L),U=q1(R[1]-A[1],R[0]-A[0]);r.box(v[0],v[1]+v[4]*.46,v[2]+v[3]*H,et(.14,.55),.05,et(.14,.6),et()<.5?n:6315349,.95,M>0?U:U-Bt)}if(!C){let S=We(A,R,.1),L=We(A,R,.9);r.pipe([[S[0],S[1]+S[4]*.5,S[2]-.3],We(S,L,.5).slice(0,3).map((H,v)=>v===1?H+.22:H-(v===2?.1:0)),[L[0],L[1]+L[4]*.5,L[2]-.1]],.035,Ae,5)}if(o.box(R[0],R[1]+.12,R[2]+R[3]*.3,.09,.07,.16,M<0?16722458:3538810,3.5),b){let S=R[0],L=R[1],H=R[2]-.3,v=1+t.dmg*.22,U=b===2?.8:1;r.loft([[H-1.1*U,S,L,.13*v,.13*v,2.4],[H-.5,S,L,.21*v,.21*v,2.6],[H+1.2*U,S,L,.2*v,.2*v,2.6],[H+1.8*U,S,L,.1,.1,2]],n,16),r.tube(S,L,H+1,.23*v,.23*v,.2,s);for(let G of t.dmg>1?[-1,1]:[0]){r.tube(S+G*.1,L,H-2*U,.055*v,.065*v,2*U,zn,10).tube(S+G*.1,L,H-3*U,.09*v,.09*v,.26,Ae,10);for(let k=0;k<4;k++)r.tube(S+G*.1,L,H-(1.4+k*.3)*U,.1*v,.1*v,.06,Ae,10)}(b===1||!l.length)&&l.push([S,L,H-3.2*U])}});if(e.can&&r.mirror(g=>{let p=f=>[f[0]*g,...f.slice(1)];r.wing(p(e.can[0]),p(We(...e.can,.6)),n).wing(p(We(...e.can,.6)),p(e.can[1]),s)}),r.mirror(g=>{let p=M=>[M[0]*g,...M.slice(1)],[f,y]=e.fin.map(p);r.wing(f,We(f,y,.58),n).wing(We(f,y,.58),We(f,y,.8),s).wing(We(f,y,.8),y,n),r.wing(We(f,y,.57),We(f,y,.59),ss);let b=We(f,y,.3);r.box(b[0],b[1],b[2]+.1,b[4]*1.3,.5,.6,6315349),o.box(y[0],y[1]+.05,y[2]+.2,.07,.07,.18,16777215,2)}),(e.arm||t.hp)&&r.mirror(g=>{for(let p=0;p<(e.arm?2:0)+t.hp*2;p++){let f=-2.5+p*1.15,y=u(f);r.box(g*y[3]*1.04,y[2]+.08,f,.16,y[4]*1.15,.98,p%2?s:9078395,1,g*-.06,.25);for(let b of[-1,1])r.box(g*y[3]*1.12,y[2]+.08+b*y[4]*.4,f,.07,.08,.08,Ae)}}),t.mag){let g=u(-3.2);r.mirror(p=>{p<0&&t.mag<2||(r.add(new Ke(.34,18,8,0,Bt*2,0,Bt*.38).rotateX(-Bt*.62).translate(p*.4,g[2]+g[4]+.34,-3),Ae),o.add(new Ke(.07,8,6).translate(p*.4,g[2]+g[4]+.45,-3.2),5823743,3))})}return{hull:r.done(),glow:o.done(),glass:a.done(),eng:c,guns:l}}function yp(){Hn(91);let i=3947329,t=10230290,e=new ae,n=new ae;e.loft([[-3.2,0,0,.1,.08,2],[-2.2,0,.02,.44,.3,2.2],[-.6,0,.05,.8,.56,2.4],[1,0,.05,.78,.54,2.6],[2.1,0,0,.5,.4,2.4]],i,24).box(0,.52,.5,.36,.4,2,5591898).greeble(26,-.5,.5,-.4,1.9,.55,6710123,.7),n.box(0,.2,-2.05,.56,.07,.3,16722448,5);for(let s=0;s<4;s++)e.box(0,.06+s*.1-.2,-2.35+s*.1,.5-s*.05,.03,.2,ss);return e.mirror(s=>{let r=[[s*.6,0,.7,2.6,.38],[s*2.3,.5,.9,1.9,.24],[s*3.5,.3,-.7,1.4,.16],[s*3.5,-.2,-2.7,.5,.05]];e.wing(r[0],r[1],i).wing(r[1],r[2],t).wing([s*3.3,.3,-.6,1.7,.16],[s*3.95,-.1,-2.9,.7,.05],5920607),e.wing([s*.5,-.2,.8,1.6,.24],[s*2,-1.7,-.4,.6,.06],i).wing([s*1.6,-1.3,-.1,.8,.1],[s*2.05,-1.8,-1.2,.3,.04],t),e.loft([[-.2,s*.95,.02,.28,.28,2],[.8,s*.95,.02,.42,.42,2],[2,s*.95,.02,.4,.4,2]],2763310,16),e.add(new Be(.36,.43,.8,14,1,!0).rotateX(Bt/2).translate(s*.95,.02,2.35),zn),Lo(n,s*.95,.02,2.2,.37,16724504,1.1),e.tube(s*1.35,-.18,-1.3,.06,.08,2.2,zn,8).tube(s*1.35,-.18,-2.3,.1,.1,.22,Ae,8);for(let o=0;o<6;o++)e.box(s*et(1.2,2.9),.44+et(0,.1),et(.1,1.2),.3,.07,.4,5591898)}),[e.done(),n.done()]}function Mp(){Hn(17);let i=2894641,t=12590352,e=12159532,n=new ae,s=new ae;n.loft([[-4.4,0,0,.08,.08,2],[-3,0,.04,.4,.32,2.2],[-1,0,.1,.78,.6,2.4],[1.2,0,.1,.85,.62,2.6],[2.5,0,.04,.56,.44,2.4]],i,26).greeble(34,-.55,.55,-.6,2.2,.66,6117986,.7),s.box(0,.34,-2.4,.44,.08,.5,16756768,4);for(let[r,o]of[[Bt/2,1],[Bt/2+2.15,0],[Bt/2-2.15,0]]){let a=new ae;a.wing([.6,0,.8,3.2,.4],[2.4,0,.3,2,.26],i).wing([2.4,0,.3,2,.26],[3,0,.05,1.6,.2],e).wing([3,0,.05,1.6,.2],[4.2,0,-2.2,.5,.06],t);for(let h of a.parts)h.rotateZ(r),n.parts.push(h);let c=Bn(r)*2.4,l=On(r)*2.4;n.tube(c,l,-1.4,.07,.1,2.6,zn,8),s.box(c,l,-2.75,.1,.1,.1,16726554,5)}for(let[r,o]of[[-.55,-.1],[.55,-.1],[0,.55]])n.add(new Be(.34,.44,1,14,1,!0).rotateX(Bt/2).translate(r,o,2.7),zn),n.tube(r,o,1.9,.3,.42,1,2302759,14),Lo(s,r,o,2.55,.36,16734746,1.1);return[n.done(),s.done()]}var Or=(i,t,e,n,s,r=1,o=5920864)=>{i.add(new Be(1.1*s,1.35*s,.8*s,16).translate(t,e+.3*s*r,n),o),i.box(t,e+1.1*s*r,n+.1*s,1.5*s,1.1*s,2*s,o,1,0,.2),i.mirror(a=>i.tube(t+a*.4*s,e+1.2*s*r,n-1.9*s,.13*s,.17*s,2.6*s,zn,8).tube(t+a*.4*s,e+1.2*s*r,n-3.1*s,.22*s,.22*s,.4*s,Ae,8))},Au=(i,t,e,n=16767392,s=16742970)=>{for(let r=0;r<t;r++){let[o,a,c,l]=e(r);i.box(o,a,c,l?.16:.5,.22,l?.5:.16,et()<.8?n:s,et(1.5,4),0,0)}};function bp(){Hn(5);let i=4868431,t=6841965,e=9181972,n=new ae,s=new ae;n.loft([[-30,0,0,3.6,2.4,4],[-22,0,0,4.4,3,4],[-6,0,.4,5.4,4,4],[12,0,.8,7,5,4],[26,0,.8,7.6,5.4,4],[31,0,.6,6.4,4.4,4]],i,32),n.box(0,0,-30,20,3.4,8,t,1,0,.22).box(0,0,-34.6,17,2,2.4,2829103,1,0,.3).box(0,2,-29,16,1,5,e,1,0,.3),n.mirror(r=>{n.box(r*9.4,0,-29,3,5,12,i,1,0,.25).tube(r*9.4,0,-37,.5,.7,7,zn,12).tube(r*9.4,0,-40,.9,.9,1.2,Ae,12),n.box(r*7.4,.4,2,2.2,4.4,40,t,1,0,.2).box(r*8.2,.4,4,1.2,1.6,34,e,1,0,.25),n.wing([r*7,-1,16,20,2],[r*17,-4,22,9,.8],i).wing([r*14.4,-3.2,20.4,12,1.1],[r*17.2,-4.1,22.1,9,.9],e),Or(n,r*5,5,-8,1.3),Or(n,r*5.4,5.7,6,1.3),Or(n,r*13,-1.8,18,1.1)}),n.box(0,7.4,17,9,5,14,t,1,0,.16).box(0,11,18,6,3,9,i,1,0,.16).box(0,13.6,17,13,2.2,5,t,1,0,.3).box(0,15.4,19,3,2,3,e,1,0,.2),n.mirror(r=>n.pipe([[r*3,14.5,19],[r*3.4,21,21]],.12,Ae).add(new Ke(1.3,16,8,0,Bt*2,0,Bt*.4).rotateX(-1.2).translate(r*5,15.6,18),Ae)),n.greeble(170,-5,5,-24,10,4.6,t,3.4).greeble(90,-6,6,-20,28,-4.6,3815742,3.6,-1),n.mirror(r=>{for(let o=0;o<40;o++)n.box(r*8.7,et(-1.6,2.2),et(-16,22),.9,et(.4,1.6),et(.6,3),et()<.15?e:t)});for(let[r,o,a]of[[-4.2,2.4,2.3],[4.2,2.4,2.3],[-4.2,-2.2,2.3],[4.2,-2.2,2.3],[0,.2,1.8]])n.loft([[28,r,o,a*1.05,a*1.05,2],[32,r,o,a*1.2,a*1.2,2]],2763053,22),n.add(new Be(a*.95,a*1.2,3.4,22,1,!0).rotateX(Bt/2).translate(r,o,33.4),zn),n.add(new Be(a*.85,a*1.08,3.4,22,1,!0).scale(-1,1,1).rotateX(Bt/2).translate(r,o,33.4),657932),Lo(s,r,o,32.8,a*.9,16726550,1.1);return Au(s,120,r=>r<60?[(r%2?1:-1)*4.55,et(5.6,9.4),et(11,23),1]:r<80?[et(-6,6),13.6+et(-.5,.6),14.4]:[(r%2?1:-1)*8.55,et(-1,2),et(-15,22),1]),[n.done(),s.done()]}function Sp(){Hn(8);let i=4673626,t=6779260,e=11039770,n=new ae,s=new ae;n.mirror(r=>{n.loft([[-31,r*13,0,1.6,2.4,3.4],[-22,r*13,0,4,5,3.6],[2,r*13,0,5.4,6.6,3.8],[24,r*13,0,5,6,3.8],[30,r*13,0,4,4.8,3.6]],i,30),n.box(r*18.4,0,2,1.4,5,36,t,1,0,.2).box(r*19,2.8,2,.9,1,34,e,1,0,.25),n.greeble(80,r*10,r*16,-20,22,5.9,t,3).greeble(40,r*10,r*16,-20,22,-5.9,3488837,3.2,-1),Or(n,r*13,6.4,-14,1.2),Or(n,r*13,6.8,14,1.3),Or(n,r*13,-6.6,0,1.2,-1);for(let o of[2.6,-2.6])n.add(new Be(2,2.5,4,20,1,!0).rotateX(Bt/2).translate(r*13,o,32),zn),Lo(s,r*13,o,31,1.9,16752672);for(let o=0;o<5;o++)s.box(r*8.1,0,-14+o*7.5,.1,4.6,5.2,16757575,1.1);Au(s,60,()=>[r*18.3+r*.82,et(-2,2),et(-15,19),1])});for(let r of[4.6,-4.6])n.box(0,r,0,18,2.2,38,t,1,0,.16);for(let r=0;r<6;r++)n.box(0,3.3,-15+r*6.4,16,.6,.8,e).box(0,-3.4,-15+r*6.4,16,.5,.8,2896184),s.box(0,-3.2,-12+r*6.4,10,.06,.3,16767120,2.5);return n.box(0,8.6,6,8,6,12,i,1,0,.18).box(0,13,7,12,2.6,5,t,1,0,.3).box(0,15.6,8,3,3,3,e,1,0,.2),n.greeble(60,-7,7,-16,18,5.7,t,2.6),Au(s,24,()=>[et(-5.5,5.5),13+et(-.6,.6),4.4]),n.pipe([[0,16,8],[0,24,9]],.16,Ae),[n.done(),s.done()]}function Ep(){Hn(6);let i=new ae,t=new ae,e=30,n=(s,r)=>{let o=new ae,a=new ae;r(o,a);for(let c of o.parts)c.rotateZ(s),i.parts.push(c);for(let c of a.parts)c.rotateZ(s),t.parts.push(c)};for(let s=0;s<e;s++)n(s/e*Bt*2,(r,o)=>{let a=s%5===0;r.box(19,0,0,a?7:4,3.9,a?12:7,a?5582927:4604492,1,0,.2),r.box(19.4,0,-3.8,2.4,2.6,1,6775406),s%2&&r.box(21.4,0,0,1.4,2.2,4,6973042),o.box(16.9,0,0,.3,2.2,.7,16732888,3);for(let c=0;c<5;c++)r.box(19+et(-1.6,1.8),et(-1.4,1.4),et(3.4,4.2),et(.5,1.4),et(.4,1),.7,et()<.3?8006250:6973042);a&&(r.box(12.4,0,0,8,1,1.6,3486011,1,0,.25).box(12.4,0,1.2,6,.4,.5,8006250),r.tube(22,0,-5,.9,1.4,8,2828336,16).tube(22,0,-9.4,1.3,1.3,1,Ae,16),o.tube(22,0,-9.95,.7,.7,.1,16739040,14,!1,6),r.loft([[-1.6,8.6,0,.4,.8,2.4],[0,8.6,0,.7,1.4,2.4],[1.6,8.6,0,.4,.8,2.4]],5582927,14))});return[i.done(),t.done()]}function wp(){Hn(44);let i=new ae,t=new ae,e=7170660,n=9078397;i.add(new is(.62,.075,10,48).rotateX(Bt/2),e);for(let s=0;s<24;s++){let r=s/24*Bt*2;i.box(Bn(r)*.63,0,On(r)*.63,.13,.19,.11,s%6?n:10107424,1,0,.2,-r),s%6===0&&i.box(Bn(r)*.3,0,On(r)*.3,.6,.05,.06,e,1,0,.2,-r);for(let o=0;o<4;o++)t.box(Bn(r+o*.05)*.7,et(-.05,.05),On(r+o*.05)*.7,.02,.018,.02,16768160,3,0,0)}i.loft([[-1,0,0,.04,.04,2],[-.7,0,0,.1,.1,2],[-.2,0,0,.16,.16,2],[.25,0,0,.15,.15,2],[.6,0,0,.08,.08,2],[1,0,0,.05,.05,2]],n,20),i.parts.at(-1).rotateX(Bt/2);for(let s=0;s<60;s++){let r=et(0,6.28),o=et(-.6,.6);i.box(Bn(r)*.14,o,On(r)*.14,.07,et(.03,.14),.05,et()<.15?10107424:e,1,0,.1,-r),s%2&&t.box(Bn(r)*.165,o,On(r)*.165,.014,.014,.014,16768160,3,0,0)}return i.mirror(s=>{i.box(s*.28,.82,0,.5,.02,.02,e);for(let r=0;r<3;r++)i.box(s*(.2+r*.15),.82,0,.13,.012,.46,1847125)}),t.add(new Ke(.03,8,6).translate(0,-1.02,0),16726554,5),[i.done(),t.done()]}function Ru(i){Hn(i?71:70);let t=new ae,e=new ae,n=i?5591118:7828588,s=i?16726552:7325951;t.loft([[-1,0,0,.05,.04,3],[-.6,0,0,.13,.09,3.4],[.3,0,0,.17,.12,3.4],[.9,0,0,.12,.1,3]],n,18).box(0,.16,.35,.14,.14,.3,n,1.1).box(0,.27,.36,.24,.05,.1,n,1.2),t.mirror(r=>t.wing([r*.14,0,.4,.7,.06],[r*.5,i?-.12:.04,.62,.3,.03],n).loft([[.2,r*.5,i?-.12:.04,.05,.05,2],[.95,r*.5,i?-.12:.04,.06,.06,2]],n,10)),t.greeble(70,-.12,.12,-.6,.8,.1,n,.16);for(let r=0;r<60;r++)e.box((r%2?1:-1)*.165,et(-.05,.06),et(-.5,.7),.01,.01,.02,16769200,2.5,0,0);for(let r of[-.5,0,.5])e.add(new Ar(.055,10).translate(r,r?i?-.12:.04:0,.97),s,7);return[t.done(),e.done()]}function Tp(){Hn(33);let i=new ae;i.loft([[-1.2,0,0,.12,.1,3],[-.7,0,0,.28,.22,3.4],[.3,0,0,.32,.26,3.4],[1,0,0,.22,.2,3]],5920336,18).box(.1,.3,.4,.3,.22,.7,7169886).wing([-.2,0,.1,1.1,.1],[-.95,-.1,.5,.5,.05],4867906).wing([.2,0,.3,.8,.1],[.6,.2,.5,.5,.06],8007452),i.mirror(e=>i.tube(e*.15,0,1.15,.12,.16,.5,ss,12)),i.greeble(60,-.26,.26,-.9,.9,.24,6972764,.5);for(let e=0;e<26;e++)i.box(et(-.3,.3),et(-.26,.26),et(-1.2,.9),et(.04,.2),et(.03,.16),et(.05,.4),et()<.2?8007452:3815218,1,et(-.6,.6));for(let e=0;e<9;e++)i.box(et(-.2,.2),et(-.2,.2),-1.1-et(0,.5),.025,.025,et(.4,1),3815218,1,et(0,3),.1,et(-.5,.5));return i.done()}function Ap(i,t){Hn(12);let e=new ae,n=new ae,s=12;for(let r=0;r<s;r++){let o=r/s*Bt*2,a=new ae,c=new ae,l=2*(i+3)*Math.tan(Bt/s);a.box(i+4,0,0,2,l*.98,t*.98,r%3?4868163:3947320,1,0,.08);for(let h of[-t/2+1,0])a.box(i+1.4,0,h,3.6,l*.8,1.8,6117971,1,0,.16);for(let h=0;h<12;h++)a.box(i+2.4+et(0,.6),et(-l*.4,l*.4),et(-t*.46,t*.46),et(.6,1.8),et(.5,3),et(1,7),et()<.12?9054742:et()<.5?3420718:7038815);if(a.pipe([[i+2.2,l*.3,-t/2],[i+2,l*.33,0],[i+2.2,l*.3,t/2]],.28,7828330),r%3===0)for(let h of[-t*.3,t*.12])c.box(i+2.5,0,h,.3,.7,5,16761466,4);else r%3===1&&c.box(i+2.6,l*.1,0,.2,.22,t*.8,16726556,1.7);for(let h of a.parts)h.rotateZ(o),e.parts.push(h);for(let h of c.parts)h.rotateZ(o),n.parts.push(h)}return[e.done(),n.done()]}function Rp(){Hn(3);let i=new ae,t=new ae;i.box(0,0,0,1,1,1,6969928,1,0,.06);for(let e=-4;e<5;e++)i.box(e*.11,0,.5,.05,.9,.12,e%2?13081118:2236962);for(let e=0;e<16;e++)i.box(et(-.45,.45),et(-.4,.4),-.52,et(.03,.1),et(.1,.3),.1,4868163);return t.box(0,.52,.3,.94,.05,.1,16730650,3.5).box(0,-.52,.3,.94,.05,.1,16730650,3.5),[i.done(),t.done()]}function Cp(){Hn(77);let i=new ae,t=new ae,e=22,n=15,s=-26,r=24,o=6250595,a=3553082,c=12737052;for(let l=-5;l<5;l++)for(let h=-6;h<6;h++)i.box(l*4.4+2.2,-.3,h*4.4+1,4.32,.5,4.32,l+h&1?4934735:4408391,et(.85,1.1),0,.03);i.add(new Be(9.2,9.8,.5,72).translate(0,.2,0),3816254).add(new Be(8.6,8.6,.12,72).translate(0,.5,0),5592666).add(new is(9.25,.13,8,90).rotateX(Bt/2).translate(0,.45,0),c);for(let l=0;l<48;l++){let h=l/48*Bt*2;l%2&&t.box(Bn(h)*9,.47,On(h)*9,.5,.05,.13,7330047,2.6,0,0,-h-Bt/2),l%4===0&&i.box(Bn(h)*7.6,.57,On(h)*7.6,1.2,.03,.26,13081118,1,0,0,-h)}i.mirror(l=>{i.box(l*(e+.6),n/2,0,1,n+1,r-s+4,o,.8,0,.03);for(let h=0;h<7;h++){let u=s+3+h*7.6;i.box(l*(e-.3),n/2,u,1.6,n,1.2,a,1.2,0,.12).box(l*(e-2.6),n-1.6,u,5.4,1,1,a,1.2,l*-.5,.12),t.box(l*(e-1.15),6.4,u,.1,4.6,.22,16764822,3),i.box(l*(e-1.15),.9,u,.2,1.2,1.24,c)}for(let h of[10.6,11.3,12])i.pipe([[l*(e-.8),h,s],[l*(e-.9),h-.12,0],[l*(e-.8),h,r]],.2,h>11?Ae:9255452);for(let h=0;h<46;h++){let u=et(.6,3);i.box(l*(e-.1),et(1,9.6),et(s+2,r-2),et(.3,.8),u,et(.6,3),et()<.1?c:et()<.5?a:7632250,1,0,.1)}for(let h=0;h<40;h++)t.box(l*(e-.55),et(1.4,8),et(s+2,r-2),.06,.08,.16,et()<.5?5626111:et()<.6?16756784:5963658,3,0,0)}),i.box(0,n+.8,0,e*2+2,1,r-s+4,a,.7,0,.02);for(let l=0;l<6;l++){let h=s+6+l*8;i.box(0,n-.3,h,e*2,.7,.7,5592666);for(let u=-4;u<4;u++)i.box(u*5+2.5,n-1,h,5.2,.22,.22,5592666,1,u&1?.3:-.3)}for(let l of[-11,0,11])for(let h of[-12,0,12])i.box(l,n-.7,h,7,.4,2.4,2500394),t.box(l,n-.93,h,6.6,.06,2,16773336,l?2.2:3.2,0,0);i.box(0,n/2,r+1,e*2+2,n+1,1,o,.8,0,.03);for(let l=-4;l<5;l++)i.box(l*4.8,n/2,r+.2,1,n,.8,a,1.2);i.box(0,4.4,r+.1,13,9,.6,4868943,1,0,.05).box(0,9.4,r-.1,14.4,.9,.9,c);for(let l=0;l<7;l++)i.box(0,1+l*1.2,r-.3,12.4,.12,.2,a);i.mirror(l=>i.box(l*18.6,n/2,s-.6,8,n+1,2,o,.85,0,.05).box(l*14.4,6,s-.4,1.3,13,2.6,c,1,0,.16)),i.box(0,13.4,s-.4,30,2.6,2.6,a,1.2,0,.14),i.mirror(l=>t.box(l*13.65,6,s+.2,.1,12,.3,6277375,3.4,0,0)),t.box(0,12.02,s+.2,27,.1,.3,6277375,3.4,0,0);for(let l=0;l<14;l++)i.box(-13+l*2,-.02,s+1.6,1.1,.08,1,13081118,1,0,0,.6);i.box(-17,1.1,4,3.4,.25,9,7828330,1,0,.1);for(let l of[.4,7.6])i.mirror(h=>i.box(-17+h*1.4,.5,l,.24,1,.24,a));i.greeble(40,-18.3,-15.8,0,8,1.28,9078395,1.5),i.box(-19.4,4.4,4,.3,3.2,8,a);for(let l=0;l<12;l++)i.box(-19.1,et(3.2,5.6),et(.6,7.4),.14,et(.5,1.2),.16,et()<.4?c:Ae,1,0,.2,0,et(-.4,.4));t.box(-19.15,6.2,4,.1,.12,7.4,16773336,3,0,0);for(let[l,h,u,m,d,_,g,p]of[[16.6,1,10,3,2.2,3,7040856,.1],[17,2.9,10.3,2,1.6,2,c,.3],[13.4,.8,13.4,2.4,1.7,2.4,5592666,.5],[16.8,.9,5.6,2.2,1.9,3.6,5202544,-.1],[-15,.9,14.6,3,1.9,2.4,7040856,.25],[-12,.6,17,2,1.3,2,c,-.4]]){i.box(l,h,u,m,d,_,g,1,0,.06,p);for(let f of[-.3,.3])i.box(l,h,u,m*1.03,d*.1,_*1.03,a,1,0,.1,p)}for(let l=0;l<5;l++)i.add(new Cs(.42,1.7,5,14).translate(18.8,1.4,-6-l*1.2),l%2?10103320:4156038),i.add(new Be(.14,.14,.4,8).translate(18.8,2.8,-6-l*1.2),Ae);return i.pipe([[-15.6,1.4,2],[-13,.1,1],[-11,.06,3.4],[-9.4,.3,2.6],[-6.4,1.5,2.4]],.13,1579291,8).pipe([[18,1.2,-6],[14,.1,-4],[11.4,.08,-5.6],[9.4,.4,-3.4],[6.2,1.5,-.4]],.13,9255452,8),i.box(0,n-1.6,2,1,.8,36,c,1,0,.1).box(0,n-2.4,13,2.2,1.2,2.2,a).pipe([[0,n-3,13],[.1,n-5,13],[0,n-6.2,13]],.06,Ae).box(0,n-6.6,13,.5,.8,.5,c,1,0,.25),i.mirror(l=>{i.box(l*2.1,.95,1.2,.5,1,1.1,a,1.4,0,.15),i.box(l*2.1,1.5,1.2,.9,.16,1.6,c,1,0,.2)}),i.box(0,.95,-2.8,.5,1,.9,a,1.4,0,.15).box(0,1.5,-2.8,.9,.16,1.2,c,1,0,.2),[i.done(),t.done()]}var q=i=>document.getElementById(i),{PI:De,sin:Jt,cos:Ze,abs:Ye,min:me,max:jt,hypot:en,floor:Fe,random:He,exp:Fo}=Math,ye=(i,t,e)=>me(e,jt(t,i)),Se=(i,t,e)=>i+(t-i)*e,Qn=(i,t,e,n)=>Se(i,t,1-Fo(-e*n)),Dc=He,Z=(i=1,t)=>t===void 0?Dc()*i:i+Dc()*(t-i);function Q1(i,t){let e=2166136261;for(let n of i)e=Math.imul(e^n.charCodeAt(0),16777619);Dc=()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};try{t()}finally{Dc=He}}var ju=(i,t)=>x.daily?Q1(x.daily+i,t):t(),Cu=7,Vt=(i=0,t=1)=>(Cu=Cu*16807%2147483647,i+Cu/2147483647*(t-i)),Qe=matchMedia("(pointer:coarse)").matches,Qp=window.APP_PLATFORM||"web",ve={q:"auto",sound:!0,music:!0,auto:Qe,invert:!1},ki=0;try{Object.assign(ve,JSON.parse(localStorage.getItem("rings.set")||"{}")),ki=+localStorage.getItem("rings.best")||0}catch{}var tm=()=>{try{localStorage.setItem("rings.set",JSON.stringify(ve)),localStorage.setItem("rings.best",ki)}catch{}},pn=[{id:"strizh",name:"\u0421\u0442\u0440\u0438\u0436",about:"\u0420\u043E\u0432\u043D\u044B\u0439 \u0432\u043E \u0432\u0441\u0451\u043C. \u0421 \u043D\u0435\u0433\u043E \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442.",price:0,W:13813938,O:14174234,span:1,tip:2.3,eng:1,fin:1,hp:100,dmg:1,turn:1,v:1,en:1,heat:1,sp:["\u0417\u0430\u043B\u043F","8 \u0441\u043D\u0430\u0440\u044F\u0434\u043E\u0432 \u043F\u043E \u0440\u0430\u0437\u043D\u044B\u043C \u0446\u0435\u043B\u044F\u043C",12],glow:[6,3.1,1.3]},{id:"shershen",name:"\u0428\u0435\u0440\u0448\u0435\u043D\u044C",about:"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0438 \u044E\u0440\u043A\u0438\u0439, \u043D\u043E \u0449\u0438\u0442 \u0442\u043E\u043D\u043A\u0438\u0439.",price:150,W:3816772,O:15906828,span:.8,tip:3.6,eng:.88,fin:1.25,hp:75,dmg:1,turn:1.3,v:1.18,en:1.15,heat:.85,sp:["\u0420\u044B\u0432\u043E\u043A","\u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u043D\u0435\u0443\u044F\u0437\u0432\u0438\u043C\u043E\u0433\u043E \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u044F",9],glow:[6,4,1.2]},{id:"bastion",name:"\u0411\u0430\u0441\u0442\u0438\u043E\u043D",about:"\u0422\u043E\u043B\u0441\u0442\u044B\u0439 \u0449\u0438\u0442 \u0438 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u0443\u0448\u043A\u0438. \u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E.",price:350,W:9412779,O:2060213,span:1.12,tip:.9,eng:1.16,fin:.8,low:1,hp:165,dmg:1.7,turn:.82,v:.94,en:.9,heat:1.25,sp:["\u0422\u0430\u0440\u0430\u043D","3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0441\u043D\u043E\u0441\u0438\u0442 \u0432\u0441\u0451 \u043D\u0430 \u043F\u0443\u0442\u0438",15],glow:[1.6,3.6,6.5]},{id:"kometa",name:"\u041A\u043E\u043C\u0435\u0442\u0430",about:"\u041A\u0440\u044B\u043B\u044C\u044F \u0432\u043F\u0435\u0440\u0451\u0434, \u0434\u043E\u043B\u0433\u0438\u0439 \u0444\u043E\u0440\u0441\u0430\u0436, \u043C\u043E\u0449\u043D\u044B\u0439 \u0437\u0430\u043B\u043F.",price:700,W:15987182,O:11735610,span:1.05,tip:-2.6,eng:1,fin:1.1,low:1,hp:115,dmg:1.45,turn:1.15,v:1.12,en:1.6,heat:1.05,sp:["\u0418\u043C\u043F\u0443\u043B\u044C\u0441","\u0432\u043E\u043B\u043D\u0430 \u0441\u043C\u0435\u0442\u0430\u0435\u0442 \u043A\u0430\u043C\u043D\u0438 \u0438 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u044B",14],glow:[6.5,1.8,2.6]},{id:"fantom",name:"\u0424\u0430\u043D\u0442\u043E\u043C",about:"\u0413\u0440\u0430\u043D\u0451\u043D\u044B\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043A\u0430: \u0441\u0430\u043C\u044B\u0439 \u044E\u0440\u043A\u0438\u0439, \u0449\u0438\u0442 \u0441\u043B\u0430\u0431\u044B\u0439.",price:1200,W:4869463,O:8011728,span:1,tip:3.3,eng:1,fin:1,hp:85,dmg:1.5,turn:1.45,v:1.2,en:1.25,heat:.8,sp:["\u0424\u0430\u0437\u0430","3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448\u044C \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0441\u0451",13],glow:[4.6,2.2,6.5]},{id:"grom",name:"\u0413\u0440\u043E\u043C",about:"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0432\u043E\u043B\u0430 \u0438 \u0447\u0435\u0442\u044B\u0440\u0435 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F. \u041B\u0435\u0442\u0430\u044E\u0449\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C.",price:2e3,W:7567971,O:14066204,span:1.05,tip:1.4,eng:1,fin:1,hp:180,dmg:1.9,turn:.95,v:1.05,en:1.1,heat:1.1,sp:["\u0423\u0440\u0430\u0433\u0430\u043D","5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0440\u0435\u043B\u044C\u0431\u044B \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430",16],glow:[6,4.4,2]}],Go=[["\u0417\u0430\u0432\u043E\u0434\u0441\u043A\u0430\u044F",0,0,0],["\u0421\u043D\u0435\u0433",15659250,3112918,60],["\u041D\u043E\u0447\u044C",2500654,16734751,80],["\u041F\u0443\u0441\u0442\u044B\u043D\u044F",12755050,5913120,80],["\u0425\u0430\u043A\u0438",6121286,14725152,100],["\u041A\u0440\u043E\u0432\u044C",8131858,15262422,140],["\u041B\u0430\u0437\u0443\u0440\u044C",2781070,15921902,140],["\u0417\u043E\u043B\u043E\u0442\u043E",14262318,1842208,400]],ku=i=>i>=4?2:i>=2?1:0,ty=[["hp","\u0429\u0438\u0442","+15 \u043A \u0437\u0430\u043F\u0430\u0441\u0443"],["dmg","\u041F\u0443\u0448\u043A\u0438","+20% \u0443\u0440\u043E\u043D\u0430"],["cool","\u041E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435","\u043F\u0443\u0448\u043A\u0438 \u0433\u0440\u0435\u044E\u0442\u0441\u044F \u043D\u0430 8% \u043C\u0435\u043D\u044C\u0448\u0435"],["en","\u0424\u043E\u0440\u0441\u0430\u0436","\u0431\u0430\u043A \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430 15%"],["mag","\u041C\u0430\u0433\u043D\u0438\u0442","\u0434\u0430\u043B\u044C\u0448\u0435 \u0442\u044F\u043D\u0435\u0442 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B"]],yc=5,Iu=i=>[40,80,140,220,320][i],Wo={ring:["\u041A\u043E\u043B\u044C\u0446\u043E",100],center:["\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043D\u0442\u0440",100],cry:["\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B",10],rock:["\u0421\u0431\u0438\u0442\u044B\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434",50],met:["\u0421\u0431\u0438\u0442\u044B\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442",100],near:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443",50],slit:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0432 \u0449\u0435\u043B\u044C",200],tun:["\u0422\u043E\u043D\u043D\u0435\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430",400],foe:["\u0418\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u044C",150],ace:["\u0410\u0441",300],sector:["\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0439 \u0441\u0435\u043A\u0442\u043E\u0440",500],boss:["\u0411\u043E\u0441\u0441",3e3]},Vu=4,em=8,Uc=()=>me(em,1+Fe(x.combo/Vu)),Qu=[[25e3,"\u0411\u0440\u043E\u043D\u0437\u0430","#d08a55"],[75e3,"\u0421\u0435\u0440\u0435\u0431\u0440\u043E","#d5dde6"],[2e5,"\u0417\u043E\u043B\u043E\u0442\u043E","#ffd21f"],[5e5,"\u041F\u043B\u0430\u0442\u0438\u043D\u0430","#9df1ff"]],nm=i=>[...Qu].reverse().find(t=>i>=t[0]),tf=!1,Le=i=>Math.round(i).toLocaleString("ru"),ot={cr:0,own:["strizh"],ship:"strizh",up:{hp:0,dmg:0,cool:0,en:0,mag:0},top:[],paint:{},pown:[0],name:"",day:{d:"",p:0,n:0},riv:[],id:Math.random().toString(36).slice(2,12)};try{let i=JSON.parse(localStorage.getItem("rings.p")||"null");i?(Object.assign(ot,i),ot.up=Object.assign({hp:0,dmg:0,cool:0,en:0,mag:0},i.up)):ki&&(ot.top=[{p:ki,s:0,k:"",d:0}])}catch{}var ks=()=>{try{localStorage.setItem("rings.p",JSON.stringify(ot))}catch{}},ps=()=>tf&&x.daily?pn[0]:pn.find(i=>i.id===ot.ship)||pn[0],Jc=[{name:"\u041F\u043E\u043B\u0435 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u043E\u0432",rock:[1,1,1],lo:[.014,.034,.052],hi:[.17,.092,.066],flo:[.03,.052,.072],fhi:[.165,.11,.088],sun:[1,.74,.52],pl:[1,1,1],k:1},{name:"\u041B\u0435\u0434\u044F\u043D\u043E\u0435 \u043F\u043E\u043B\u0435",rock:[1.1,1.65,2.15],lo:[.008,.045,.062],hi:[.06,.125,.15],flo:[.026,.075,.1],fhi:[.09,.16,.19],sun:[.86,.95,1],pl:[.5,.85,1.2],k:.9},{name:"\u041A\u043B\u0430\u0434\u0431\u0438\u0449\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0435\u0439",rock:[.72,.66,.64],lo:[.028,.021,.014],hi:[.15,.06,.03],flo:[.055,.04,.027],fhi:[.17,.085,.048],sun:[1,.58,.32],pl:[1.05,.55,.38],k:1.15},{name:"\u0413\u0440\u043E\u0437\u043E\u0432\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C",rock:[.85,.74,1.12],lo:[.028,.012,.058],hi:[.15,.045,.16],flo:[.055,.03,.105],fhi:[.16,.065,.185],sun:[.92,.78,1],pl:[.75,.6,1.25],k:1.6}],ef=["rock","lo","hi","flo","fhi","sun","pl"],ni=Object.fromEntries(ef.map(i=>[i,{value:new P(...Jc[0][i])}])),Kc={value:0},vn=new Qa({canvas:q("c"),antialias:!1,powerPreference:"high-performance",stencil:!1});vn.toneMapping=ai;vn.autoClear=!1;var Re=new ns,Nt=new sn(62,1,.5,9e3),Bi=new P(.6,.66,-.4).normalize(),im=new P(-.62,.5,.42).normalize(),Xs=ve.q!=="low";function nf(i,t,e){let n=new Float32Array(i*i),s=1,r=0;for(let o=0;o<e;o++){let a=t<<o,c=new Float32Array(a*a).map(()=>Vt());for(let l=0;l<i;l++)for(let h=0;h<i;h++){let u=h/i*a,m=l/i*a,d=Fe(u),_=Fe(m),g=u-d,p=m-_;g=g*g*(3-2*g),p=p*p*(3-2*p);let f=(d+1)%a,y=(_+1)%a;n[l*i+h]+=s*Se(Se(c[_*a+d],c[_*a+f],g),Se(c[y*a+d],c[y*a+f],g),p)}r+=s,s*=.55}return n.map(o=>o/r)}function sm(i,t,e,n){let s=new Uint8Array(i*i*4);for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=r*i+o,c=t[r*i+(o+1)%i]-t[r*i+(o+i-1)%i],l=t[(r+1)%i*i+o]-t[(r+i-1)%i*i+o];s[a*4]=ye(t[a],0,1)*255,s[a*4+1]=ye(.5+c*n,0,1)*255,s[a*4+2]=ye(.5+l*n,0,1)*255,s[a*4+3]=ye(e[a],0,1)*255}return rm(new Tr(s,i,i))}function rm(i){return i.wrapS=i.wrapT=vr,i.minFilter=Ei,i.magFilter=xn,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}var ne=512,sf=nf(ne,4,6),rf=nf(ne,3,6),Nc=nf(ne,8,5),Tc=(()=>{let i=new Float32Array(ne*ne),t=new Float32Array(ne*ne);for(let e=0;e<ne*ne;e++){let n=e%ne,s=e/ne|0,r=sf[e],o=Ye(rf[s*2%ne*ne+n*2%ne]-.5)*2,a=Ye(Nc[e]-.5)*2;i[e]=.3+r*.55+(Nc[s*3%ne*ne+n*3%ne]-.5)*.42-(1-me(1,o*9))*.3-(1-me(1,a*11))*.16}for(let e=0;e<90;e++){let n=Fe(Vt(0,ne)),s=Fe(Vt(0,ne)),r=4+Vt()**3*34;for(let o=-r*1.4|0;o<r*1.4;o++)for(let a=-r*1.4|0;a<r*1.4;a++){let c=en(a,o)/r;c>1.4||(t[(s+o+ne)%ne*ne+(n+a+ne)%ne]+=c<1?(c*c-.8)*.32:(1.4-c)*.16)}}for(let e=0;e<ne*ne;e++)i[e]=ye(i[e]+t[e],0,1);return sm(ne,i,i.map(e=>.75+e*.25),1.5)})(),of=(()=>{let i=ne,t=1024,e=new Float32Array(t*t).fill(.8),n=new Float32Array(t*t).fill(.5),s=(r,o,a,c,l)=>{if(l>0&&(a>44||c>44)&&Vt()<.95){if(a>c){let d=Fe(a*Vt(.3,.7));s(r,o,d,c,l-1),s(r+d,o,a-d,c,l-1)}else{let d=Fe(c*Vt(.3,.7));s(r,o,a,d,l-1),s(r,o+d,a,c-d,l-1)}return}let h=Vt(.58,.95),u=Vt(.35,.75),m=Vt()<.5;for(let d=0;d<c;d++)for(let _=0;_<a;_++){let g=me(_,d,a-_,c-d),p=(o+d)*t+r+_,f=g<2?.16:g<4?h*1.12:h;m&&g>5&&g<9&&(_+d)%14<2&&(f*=.6),e[p]=f,n[p]=g<2?1:u}if(Vt()<.28&&a>26&&c>26)for(let d=o+9;d<o+c-8;d+=6)for(let _=0;_<3;_++)for(let g=r+9;g<r+a-8;g++)e[(d+_)*t+g]=_?.3:.75};s(0,0,t,t,10);for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=r*t+o,c=(m,d,_)=>m[_%i*i+d%i],l=c(Nc,o*2,r>>4),h=c(sf,o>>1,r>>1),u=Ye(c(rf,o,r)-.5);e[a]*=.5+h*.5+l*.35,u<.012&&(e[a]*=.55),n[a]=ye(n[a]+(h-.5)*.7,.15,1)}return sm(t,e,n,1.1)})(),af=(()=>{let i=new Uint8Array(ne*ne*4);for(let t=0;t<ne*ne;t++)i[t*4]=sf[t]*255,i[t*4+1]=rf[t]*255,i[t*4+2]=Nc[t]*255,i[t*4+3]=255;return rm(new Tr(i,ne,ne))})(),ey=(()=>{let t=new Uint8Array(32768),e=new Float32Array(32**3),n=1;for(let r of[4,8,16]){let o=new Float32Array(r**3).map(()=>Vt()),a=(c,l,h)=>o[(h%r*r+l%r)*r+c%r];for(let c=0,l=0;c<32;c++)for(let h=0;h<32;h++)for(let u=0;u<32;u++,l++){let m=u/32*r,d=h/32*r,_=c/32*r,g=Fe(m),p=Fe(d),f=Fe(_),y=A=>A*A*(3-2*A),b=y(m-g),M=y(d-p),D=y(_-f);e[l]+=n*Se(Se(Se(a(g,p,f),a(g+1,p,f),b),Se(a(g,p+1,f),a(g+1,p+1,f),b),M),Se(Se(a(g,p,f+1),a(g+1,p,f+1),b),Se(a(g,p+1,f+1),a(g+1,p+1,f+1),b),M),D)}n*=.5}for(let r=0;r<t.length;r++)t[r]=e[r]/1.75*255;let s=new Mo(t,32,32,32);return s.format=Io,s.minFilter=s.magFilter=xn,s.wrapS=s.wrapT=s.wrapR=vr,s.unpackAlignment=1,s.needsUpdate=!0,s})(),an={mat:{value:1},time:{value:0}};function jc(i,t,e,n,s=1){let r=new Li({vertexColors:!0,...n});return r.defines={...r.defines,DET:i===Tc?"4.7":"3.1",DK:i===Tc?".8":(.35*s).toFixed(3),TKK:s.toFixed(3)},r.onBeforeCompile=o=>{o.uniforms.uTex={value:i},o.uniforms.uMat=an.mat,o.uniforms.uTint=i===Tc?ni.rock:{value:new P(1,1,1)},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOP,vON;varying mat3 vM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vOP=position;vON=normal;vM=normalMatrix;
        #ifdef USE_INSTANCING
          float is=length(instanceMatrix[0].xyz);vOP*=is;vM=normalMatrix*(mat3(instanceMatrix)/is);
        #endif`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOP,vON;varying mat3 vM;uniform sampler2D uTex;uniform float uMat;uniform vec3 uTint;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 tw=pow(abs(normalize(vON)),vec3(4.));tw/=tw.x+tw.y+tw.z;vec3 q=vOP*${t.toFixed(4)};
        vec4 tx=texture2D(uTex,q.yz),ty=texture2D(uTex,q.zx),tz=texture2D(uTex,q.xy),tt=tx*tw.x+ty*tw.y+tz*tw.z;
        vec3 q2=q*DET+.37;vec4 dt=texture2D(uTex,q2.yz)*tw.x+texture2D(uTex,q2.zx)*tw.y+texture2D(uTex,q2.xy)*tw.z;
        float big=texture2D(uTex,(q.xy+q.zz)*.21).r;tt.r=clamp(mix(.74,tt.r,TKK)+(dt.r-.55)*DK,0.,1.3);
        float lum=dot(diffuseColor.rgb,vec3(.33));
        diffuseColor.rgb=mix(mix(vec3(.4),diffuseColor.rgb,smoothstep(.35,.75,(max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)))/max(diffuseColor.r,.01))*step(.6,diffuseColor.r)+smoothstep(.6,.8,lum)),diffuseColor.rgb*mix(.1,1.45,tt.r*tt.r*.5+tt.r*.5)*mix(vec3(.62,.52,.44),vec3(1.08),mix(1.,smoothstep(.3,.75,big),TKK)),uMat);diffuseColor.rgb*=uTint;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.95,roughnessFactor*(.45+tt.a),uMat);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=uMat;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec3 g=vec3(0.,tx.gb-.5)*tw.x+vec3(ty.b-.5,0.,ty.g-.5)*tw.y+vec3(tz.gb-.5,0.)*tw.z;vec4 dx=texture2D(uTex,q2.yz),dy=texture2D(uTex,q2.zx),dz=texture2D(uTex,q2.xy);g+=(vec3(0.,dx.gb-.5)*tw.x+vec3(dy.b-.5,0.,dy.g-.5)*tw.y+vec3(dz.gb-.5,0.)*tw.z)*.75;
        normal=normalize(normal-vM*g*${e.toFixed(2)}*uMat);`)},r.customProgramCacheKey=()=>"surf"+t+"_"+e+"_"+s,r}var Vs=jc(of,.13,1.1,{roughness:.8,metalness:.3},.5),qs=jc(of,.045,2,{roughness:.95,metalness:.35},.8),cf=jc(Tc,.03,5,{roughness:1,metalness:0}),Pn=()=>new on({vertexColors:!0}),Jr=class{constructor(){this.parts=[]}add(t,e,n=1){t.index&&(t=t.toNonIndexed()),t.deleteAttribute("uv"),t.computeVertexNormals();let s=new bt(e),r=t.attributes.position.count,o=new Float32Array(r*3);for(let a=0;a<r;a++)o.set([s.r*n,s.g*n,s.b*n],a*3);return t.setAttribute("color",new Ie(o,3)),this.parts.push(t),this}box(t,e,n,s,r,o,a,c,l=0){let h=new fn(s,r,o);return l&&h.rotateZ(l),this.add(h.translate(t,e,n),a,c)}tube(t,e,n,s,r,o,a,c=16,l=!1,h){let u=new Be(r,s,o,c,1,l);return u.rotateX(De/2),this.add(u.translate(t,e,n),a,h)}wing(t,e,n){let s=u=>{let[m,d,_,g,p]=u;return[[m,d,_-g/2],[m,d+p/2,_-g*.1],[m,d+p/2,_+g/2],[m,d-p/2,_+g/2],[m,d-p/2,_-g*.1]]},r=s(t),o=s(e),a=[],c=(u,m,d,_)=>a.push(...u,...m,...d,...u,...d,..._),l=e[0]<t[0];for(let u=0;u<5;u++){let m=(u+1)%5;l?c(r[u],r[m],o[m],o[u]):c(r[u],o[u],o[m],r[m])}for(let u=1;u<4;u++)l?a.push(...o[0],...o[u],...o[u+1]):a.push(...o[0],...o[u+1],...o[u]);let h=new fe;return h.setAttribute("position",new Ot(a,3)),this.add(h,n)}greeble(t,e,n,s,r,o,a,c=1){for(let l=0;l<t;l++)this.box(Vt(e,n),o+Vt(-.02,.05)*c,Vt(s,r),Vt(.12,.5)*c,Vt(.08,.24)*c,Vt(.12,.55)*c,Vt()<.02?12075802:Vt()<.3?5591627:a);return this}done(){return _c(this.parts)}};var hi=25;function ny(){let i=new Jr,t=new Jr,e=46;for(let n=0;n<e;n++){let s=n/e*De*2,r=n%6===0,o=(l,h,u,m,d,_=0,g,p=i)=>{let f=new fn(u,h,m);f.translate(l,0,_),f.rotateZ(s+0),p.add(f,d,g)},a=5920336,c=(hi+3)*2*De/e;if(o(hi+2.6,c*.97,r?6.5:Vt(2.6,3.6),r?9:Vt(4.5,6),r?7038558:a),r){o(hi+5.6,1.8,3.5,4,9183769);for(let l of[-4.7,4.7])o(hi+1.6,1.7,1,.4,16768160,l,6,t),o(hi+4.4,1.2,.8,.4,16768160,l,5,t)}else{for(let l=0;l<11;l++)o(hi+Vt(1.2,4.8),Vt(.25,1.5),Vt(.3,1.3),Vt(4.6,7.4),Vt()<.14?9051924:Vt()<.45?3420717:7827818);n%3===0&&o(hi+4.4,c*.8,.5,5,10101012);for(let l of[-3.4,3.4])n%2&&o(hi+.95,c*.55,.22,.3,10351103,l,3.4,t)}}return[i.done(),t.done()]}var rs=(i,t,e)=>{let n=Jt(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Fe(n)};function iy(i,t,e){let n=Fe(i),s=Fe(t),r=Fe(e),o=h=>h*h*(3-2*h),a=o(i-n),c=o(t-s),l=o(e-r);return Se(Se(Se(rs(n,s,r),rs(n+1,s,r),a),Se(rs(n,s+1,r),rs(n+1,s+1,r),a),c),Se(Se(rs(n,s,r+1),rs(n+1,s,r+1),a),Se(rs(n,s+1,r+1),rs(n+1,s+1,r+1),a),c),l)}function kr(i,t){let e=new Rr(1,i);e.deleteAttribute("uv"),e.deleteAttribute("normal"),e=gp(e,1e-4);let n=e.attributes.position,s=new Float32Array(n.count*3),r=new P,o=Vt(.75,1.2),a=Vt(.65,1),c=Vt(.8,1.3),l=Array.from({length:16},()=>[new P(Vt(-1,1),Vt(-1,1),Vt(-1,1)).normalize(),Vt(.7,.98)]);for(let h=0;h<n.count;h++){r.fromBufferAttribute(n,h).normalize();let u=(p,f)=>iy(r.x*p+t+f,r.y*p+t,r.z*p+9),m=1-Ye(u(2.6,5)*2-1),d=.66+u(1.3,0)*.6+m*m*.2;for(let[p,f]of l){let y=r.dot(p);y>.2&&(d=me(d,Se(d,f/y,.86)))}let _=1-Ye(u(7,3)*2-1);d+=(_*_-.4)*.1+(u(15,1)-.5)*.07+(u(31,2)-.5)*.03,n.setXYZ(h,r.x*d*o,r.y*d*a,r.z*d*c);let g=ye(m*.45+_*.55,.3,1.1);s.set([.4*g,.345*g,.3*g],h*3)}return e.setAttribute("color",new Ie(s,3)),e.computeVertexNormals(),e}var lf="uniform sampler2D uN;vec3 nz(vec2 p){return texture2D(uN,p).rgb;}",hf=new Ge({side:rn,depthWrite:!1,depthTest:!1,uniforms:{uN:{value:af},uMat:an.mat,uSun:{value:Bi},lo:ni.lo,hi:ni.hi,fl:Kc},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);}",fragmentShader:lf+`varying vec3 d;uniform float uMat,fl;uniform vec3 uSun,lo,hi;void main(){vec3 v=normalize(d);
    vec2 p=vec2(v.x*.5+v.z*.12,v.y*.5-v.z*.08);vec3 a=nz(p*.55),b=nz(p*1.4+a.xy*.35);
    float up=smoothstep(-.35,.75,v.y+(a.x-.5)*.9);float c=smoothstep(.38,.8,b.x*.6+a.y*.45);
    vec3 deep=mix(vec3(.004,.010,.019),vec3(.012,.011,.015),up);
    vec3 col=deep+c*mix(lo,hi*(1.+fl*.7),up)*(.35+b.y);
    col+=vec3(.5,.3,.16)*pow(max(dot(v,uSun),0.),24.)*1.5;
    gl_FragColor=vec4(mix(vec3(.055,.075,.11),col,uMat),1.);}`}),eo=new At(new Ke(100,24,16),hf);eo.frustumCulled=!1;eo.renderOrder=-10;Re.add(eo);var Wr=1500,Fc=new Ne;Re.add(Fc);var om=new At(new Ke(Wr,72,48),new Ge({uniforms:{uN:{value:af},uMat:an.mat,uSun:{value:im},uTime:an.time,pl:ni.pl},vertexShader:"varying vec3 p,n,v;void main(){p=normalize(position);n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:lf+`varying vec3 p,n,v;uniform vec3 uSun;uniform float uMat,uTime;uniform vec3 pl;void main(){
    vec2 q=vec2(p.x*.6+p.z*.3+uTime*.0012,p.y);vec3 w=nz(q*vec2(.7,1.6));float y=p.y+(w.x-.5)*.11+(nz(q*vec2(2.,5.)).y-.5)*.035;
    vec3 b=nz(vec2(.13,y*1.35)),f=nz(vec2(.4+q.x*.05,y*4.));
    vec3 c=mix(vec3(.72,.38,.17),vec3(.95,.74,.5),smoothstep(.3,.68,b.x));c=mix(c,vec3(.42,.2,.11),smoothstep(.56,.75,b.y)*.75);c*=.75+f.z*.5;
    float d=dot(n,uSun),l=smoothstep(-.12,.75,d);float rim=pow(1.-max(dot(n,v),0.),3.);
    vec3 w2=nz(q*vec2(3.,8.)+w.xy*.7);float fl=nz(vec2(q.x*4.+w2.x*1.3,y*15.+w2.y*.5)).x,tb=nz(q*vec2(5.,11.)+w.xy*.6).z;c=mix(c,vec3(1.,.86,.66),smoothstep(.55,.8,fl)*.45);c*=.8+w2.z*.42;vec2 sp=(p.xy-vec2(-.34,.16))*vec2(1.,2.1);float st=smoothstep(.13,.03,length(sp+(w2.xy-.5)*.03));c=mix(c,vec3(.62,.2,.09)*(.7+fl*.8),st*.8);c*=.72+tb*.56;vec3 col=pow(c,vec3(1.25))*l*.8+vec3(.9,.5,.28)*rim*l*.45+vec3(.01,.012,.02);col*=pl;
    gl_FragColor=vec4(mix(vec3(.3,.25,.2)*(max(d,0.)*.9+.1),col,uMat),1.);}`})),am=new Ge({transparent:!0,side:bn,depthWrite:!1,uniforms:{uN:{value:af},uMat:an.mat,uSun:{value:im},uC:{value:new P}},vertexShader:"varying vec3 p,w;void main(){p=position;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:lf+`varying vec3 p,w;uniform vec3 uSun,uC;uniform float uMat;void main(){float r=length(p.xy)/${Wr}.;
    float a=nz(vec2(r*.9,.2)).x*.6+nz(vec2(r*5.,.7)).z*.6;a=smoothstep(.36,.78,a);a*=smoothstep(1.3,1.36,r)*smoothstep(2.6,2.45,r)*(1.-smoothstep(.02,.0,abs(r-2.05)-.03)*.9);
    vec3 o=w-uC;float t=dot(o,uSun);float s=length(o-uSun*t);float sh=t<0.?smoothstep(${Wr*.97}.,${Wr*1.03}.,s):1.;
    gl_FragColor=vec4(mix(vec3(.5,.37,.27),vec3(.95,.78,.6),nz(vec2(r*3.,.4)).y)*(.05+sh*.85),a*.85*uMat);}`.replace(/(\d+\.\d+)\.,/g,"$1,")}),uf=new At(new Cr(Wr*1.3,Wr*2.6,128,1),am);uf.rotation.set(-1.22,.38,0);Fc.add(om,uf);{let t=new Float32Array(4500),e=new Float32Array(1500),n=new P;for(let o=0;o<1500;o++)n.set(Vt(-1,1),Vt(-1,1),Vt(-1,1)).normalize().toArray(t,o*3),e[o]=Vt()**7;let s=new fe;s.setAttribute("position",new Ie(t,3)),s.setAttribute("s",new Ie(e,1));let r=new wo(s,new Ge({transparent:!0,depthWrite:!1,depthTest:!1,blending:ci,uniforms:{px:an.px={value:1}},vertexShader:"attribute float s;uniform float px;varying float b;void main(){b=.35+s*3.;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position*100.,1.);gl_PointSize=(1.6+s*5.)*px;}",fragmentShader:"varying float b;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.8,.9,1.)*b*pow(max(1.-r,0.),1.5),1.);}"}));r.frustumCulled=!1,r.renderOrder=-9,Re.add(r)}{let i=new ns,t=new At(eo.geometry,hf);i.add(t);let e=(s,r,o,a)=>{let c=new At(new Ke(a,12,8),new on({color:new bt(r).multiplyScalar(o)}));c.position.copy(s).multiplyScalar(60),i.add(c)};e(Bi,16766626,14,9),e(new P(.4,.3,-.8),13208149,.9,26),e(new P(.5,-.8,.1),2908060,.9,26);let n=new Rs(vn);Re.environment=n.fromScene(i,.02).texture,Re.environmentIntensity=.3}var Gn=new Dr(16768959,7.4);Re.add(Gn,Gn.target);var cm=new Dr(7312312,1.25);cm.position.set(-.7,.15,.7);Re.add(cm);var Xo=Qe?1024:2048,Gu=105;vn.shadowMap.enabled=Xs;vn.shadowMap.type=pu;if(Xs){let i=Gn.shadow.camera;Gn.castShadow=!0,Gn.shadow.mapSize.set(Xo,Xo),i.left=i.bottom=-Gu,i.right=i.top=Gu,i.near=1,i.far=620,Gn.shadow.normalBias=.35,Gn.shadow.bias=-6e-4,Gn.shadow.radius=2.5}var Oc=new P,Wu=new P,Os=new P;Oc.crossVectors(new P(0,1,0),Bi).normalize();Wu.crossVectors(Bi,Oc);function sy(i,t,e){let n=Gu*2/Xo;Os.set(i,t,e);let s=Math.round(Os.dot(Oc)/n)*n,r=Math.round(Os.dot(Wu)/n)*n,o=Os.dot(Bi);Gn.target.position.set(0,0,0).addScaledVector(Oc,s).addScaledVector(Wu,r).addScaledVector(Bi,o),Gn.position.copy(Gn.target.position).addScaledVector(Bi,320)}var lm=new Ro(8021592,1321538,.2);Re.add(lm);var Bc=new Lr(16751178,0,160,1.6);Re.add(Bc);var[ry,oy]=yp(),[ay,cy]=Mp(),[ly,hy]=ny(),Br={},_e=new Ne,jo=new At(new fe,Pn()),di=new At(jo.geometry,Vs),zc=new Li({color:10470618,transparent:!0,opacity:.3,roughness:.04,metalness:.75,envMapIntensity:5,depthWrite:!1}),ff=new At(jo.geometry,zc);ff.renderOrder=3;_e.add(di,jo,ff);_e.rotation.order="YXZ";Re.add(_e);var Qc=new Lr(16747066,12,40,1.8);Qc.position.set(0,.8,5.2);_e.add(Qc);var uy=(i,t)=>new Ge({transparent:!0,depthWrite:!1,blending:ci,side:bn,uniforms:{uTime:an.time,k:{value:1},a:{value:new bt(i)},b:{value:new bt(t)}},vertexShader:"varying float t;varying vec3 n,v;void main(){t=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float t;varying vec3 n,v;uniform float uTime,k;uniform vec3 a,b;void main(){float e=clamp(1.-t,0.,1.),f=clamp(abs(dot(normalize(n),normalize(v))),0.,1.);float w=pow(e,2.2)*pow(f,1.6)*(.85+.15*sin(uTime*70.+t*22.));gl_FragColor=vec4(mix(b,a,e*e*e)*w*k,1.);}"}),fy=new Be(.12,.74,1,18,8,!0).translate(0,.5,0).rotateX(De/2),Hc=uy(new bt(6,3.1,1.3),new bt(3,.8,.2)),hm=[0,1,2,3].map(()=>{let i=new At(fy,Hc);return _e.add(i),i}),Ac=pn[0];function Xu(i,t=ot.paint[i.id]||0){let e=Go[t]||Go[0],n=Object.fromEntries(["hp","dmg","cool","en","mag"].map(r=>[r,tf&&x.daily?0:ku(ot.up[r])])),s=i.id+t+Object.values(n).join("");if(!Br[s]){let r=Object.keys(Br);if(r.length>14){let o=Br[r[0]];o.hull!==di.geometry&&(o.hull.dispose(),o.glow.dispose(),o.glass.dispose()),delete Br[r[0]]}Br[s]=vp(t?{...i,W:e[1],O:e[2]}:i,n)}return Br[s]}function df(i){let t=Xu(i);Ac={...i,guns:t.guns,engs:t.eng},di.geometry=t.hull,jo.geometry=t.glow,ff.geometry=t.glass,hm.forEach((e,n)=>{let s=t.eng[n];e.visible=!!s,s&&(e.position.set(s[0],s[1],s[2]-.25),e.r=s[3]/.92)}),Hc.uniforms.a.value.setRGB(...i.glow),Hc.uniforms.b.value.setRGB(i.glow[0]*.5,i.glow[1]*.3,i.glow[2]*.3),Qc.color.setRGB(...i.glow.map(e=>e/6.5))}df(ps());var tl=Array.from({length:7},()=>{let i=new Ne,t=new At(hy,Pn());return i.add(new At(ly,qs),t),i.l=t,Re.add(i),i}),Wn=Array.from({length:7},()=>{let i=new Ne;return i.add(new At(ry,Vs),new At(oy,Pn()),new At(ay,Vs),new At(cy,Pn())),i.scale.setScalar(1.5),i.rotation.order="YXZ",i.visible=!1,Re.add(i),{m:i,on:!1}}),no=[["\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442","\u0431\u044C\u0451\u0442 \u0437\u0430\u043B\u043F\u0430\u043C\u0438: \u043D\u0435 \u0441\u0442\u043E\u0439 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435",bp],["\u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C","\u0432\u044B\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438",Sp],["\u0421\u0442\u0440\u0430\u0436","\u0441\u0442\u0440\u0435\u043B\u044F\u0439, \u043A\u043E\u0433\u0434\u0430 \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E",Ep]].map(([i,t,e])=>{let[n,s]=e(),r=new Ne,o=new Ne;return o.add(new At(n,qs),new At(s,Pn())),r.add(o),r.visible=!1,r.rotation.order="YXZ",Re.add(r),{name:i,tip:t,m:r,sp:o}}),Rc=new At(new Rr(6,3),new on);no[2].m.add(Rc);var Fi=no[0].m,mn=(i,t,e)=>{let n=new tc(i,t,e);return n.frustumCulled=!1,n.instanceMatrix.setUsage(Mu),Re.add(n),n},um=1500,yt=new Ve,pf=[[kr(Qe?20:32,3),16,1],[kr(Qe?20:32,41),16,1],[kr(Qe?7:11,77),90,0],[kr(Qe?7:10,15),90,0]].map(([i,t,e])=>({big:e,m:mn(i,cf,t),r:Array.from({length:t},()=>({}))})),dy=Tp(),py={big:1,wreck:1,m:mn(dy,qs,34),r:Array.from({length:34},()=>({}))};pf.push(py);var my=43,mf=52,[gy,xy]=Ap(my,mf),Ip=mn(gy,qs,8),Pp=mn(xy,Pn(),8),[_y,vy]=Rp(),Lp=mn(_y,qs,30),Dp=mn(vy,Pn(),30),Up=mn(kr(Qe?18:30,61),cf,12),Ys=Array.from({length:3},()=>({on:!1,beams:[],rocks:[]})),yy=(()=>{let i=new Jr;return i.box(0,0,0,1,.22,.7,5591628).box(.3,.16,.1,.4,.2,.5,3815477,1,.5).box(-.3,-.1,-.2,.5,.12,.9,8007452,1,-.4),i.done()})(),gf=Qe?90:220,Pu=mn(yy,Vs,gf),el=Array.from({length:gf},()=>({life:0,p:new P,v:new P,r:[0,0,0],w:[0,0,0],s:1})),Np=0,Lu=mn((()=>{let i=new Jr;return i.tube(0,0,0,.16,.16,1.7,14209732,10).tube(0,0,-1,.02,.16,.4,12728854,10).box(0,0,.7,.9,.05,.4,5591628).box(0,0,.7,.05,.9,.4,5591628),i.done()})(),Vs,24),qu=new Ge({transparent:!0,depthWrite:!1,blending:ci,side:bn,vertexShader:"attribute float dummy;varying vec2 u;varying vec3 c;void main(){u=uv*2.-1.;c=instanceColor;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;varying vec3 c;void main(){float r=length(u);float a=smoothstep(.62,.95,r)*(1.-smoothstep(.95,1.,r));gl_FragColor=vec4(c*a,1.);}"});qu.vertexShader=qu.vertexShader.replace("attribute float dummy;","");var zr=mn(new Sr(2,2),qu,14),xf=Array.from({length:14},()=>({t:9,p:new P,s:1,c:new bt}));zr.setColorAt(0,new bt(0,0,0));var Fp=0,Op=wp(),_f=[0,1].map(()=>{let i=new Ne;return i.add(new At(Op[0],qs),new At(Op[1],Pn())),Re.add(i),{m:i,s:-1e9}}),us=new Ne,Oo=[],cs=mn(new fn(1,1,1),new on,26),My=Array.from({length:26},(i,t)=>({t:t*.13,d:.5,a:new P,b:new P,red:0}));Re.remove(cs);us.add(cs);Re.add(us);cs.setColorAt(0,new bt(1,1,1));for(let i=0;i<2;i++){let[t,e]=Ru(i);for(let n=0;n<4;n++){let s=new Ne,r=[[-900,230,0],[-640,420,-500],[-1250,60,-300],[-820,-160,300]][n];s.add(new At(t,qs),new At(e,Pn())),s.position.set(i?-r[0]*1.05+60:r[0],r[1]+(i?60:0),r[2]),s.scale.setScalar([190,120,150,110][n]),s.rotation.set(Vt(-.15,.15),(i?1:-1)*(De/2-.5)+Vt(-.3,.3),Vt(-.15,.15)),us.add(s),Oo.push({m:s,side:i})}}var fm={shield:["\u0429\u0438\u0442","#59b4ff","\u043F\u0440\u0438\u043C\u0435\u0442 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440",20],triple:["\u0422\u0440\u043E\u0439\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B","#ff9a3c","\u0438 \u043F\u0443\u0448\u043A\u0438 \u043D\u0435 \u0433\u0440\u0435\u044E\u0442\u0441\u044F",9],slow:["\u0417\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435","#c58cff","\u0432\u0440\u0435\u043C\u044F \u0442\u0435\u0447\u0451\u0442 \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435",6]},Bp=Object.fromEntries(Object.entries(fm).map(([i,[,t]])=>{let e=new Ne,n=new bt(t),s=new At(new Rr(1.1,0),new on({color:n.clone().multiplyScalar(1.9)})),r=new At(new is(2.5,.16,6,28),new on({color:n.clone().multiplyScalar(1.2)})),o=r.clone();return o.rotation.x=De/2,e.add(s,r,o),[i,e]})),nl=Array.from({length:6},()=>{let i=new Ne,t={};for(let e in Bp)t[e]=Bp[e].clone(),i.add(t[e]);return i.visible=!1,Re.add(i),{m:i,o:t,on:!1}}),kc=new Ge({transparent:!0,depthWrite:!1,blending:ci,side:bn,uniforms:{c:{value:new bt},k:{value:0}},vertexShader:"varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 n,v;uniform vec3 c;uniform float k;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*pow(f,5.)*.55*k,1.);}"}),qo=new At(new Ke(1,32,20),kc);qo.scale.set(7.6,2.9,5.6);qo.visible=!1;_e.add(qo);var Oi=new At(new Ke(1,40,24),kc.clone());Oi.visible=!1;Re.add(Oi);Oi.material.uniforms.c.value.setRGB(3,.8,1.4);var Bo=mn(new fn(1,1,1),new on({color:new bt(9,7,14)}),40);Bo.visible=!1;var dm=60,Hr=mn(kr(Qe?9:14,120),cf,dm),In=Array.from({length:dm},()=>({s:-1e9,hp:0,on:!1,rx:0,ry:0})),pm=70,zo=mn(new uc(1,0).scale(.8,1.35,.8),new Li({color:3528703,emissive:1619199,emissiveIntensity:2.2,roughness:.15,metalness:.1,flatShading:!0}),pm),Qo=Array.from({length:pm},()=>({on:!1,s:0,x:0,y:0})),mm=new fn(.32,.32,9),vf=120,Du=mn(mm,new on({color:new bt(1.6,6,8)}),vf),zp=mn(mm,new on({color:new bt(9,1.1,.5)}),vf),gm=()=>Array.from({length:vf},()=>({on:!1,p:new P,v:new P,life:0})),Xr=gm(),ta=gm(),Vc=5e3,xm=new fe,ls={};for(let[i,t]of[["position",3],["vel",3],["inf",4],["col",3]])ls[i]=new Ie(new Float32Array(Vc*t),t).setUsage(Mu),xm.setAttribute(i,ls[i]);ls.inf.array.fill(-99);var yf=new wo(xm,new Ge({transparent:!0,depthWrite:!1,blending:ci,uniforms:{uTime:an.time,h:an.h={value:800}},vertexShader:`attribute vec3 vel,col;attribute vec4 inf;uniform float uTime,h;varying vec3 c;void main(){float t=uTime-inf.x,l=t/inf.y;
    if(l<0.||l>1.){gl_Position=vec4(9.);gl_PointSize=0.;return;}
    vec3 p=position+vel*(1.-exp(-inf.w*t))/inf.w;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;
    gl_PointSize=min(inf.z*(1.-l*.6)*h/max(-m.z,1.),h*.25);c=col*(1.-l)*(1.-l);}`,fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*pow(max(1.-r,0.),2.),1.);}"}));yf.frustumCulled=!1;Re.add(yf);var Ds=0,Ho=-1,Cc=0;function hs(i,t,e,n,s,r,o,a,c,l,h,u){kn.part&&(Ho<0&&(Ho=Ds),ls.position.setXYZ(Ds,i,t,e),ls.vel.setXYZ(Ds,n,s,r),ls.inf.setXYZW(Ds,an.time.value,o,a,c),ls.col.setXYZ(Ds,l,h,u),Ds=(Ds+1)%Vc,Cc++)}function by(){if(Cc){for(let i of Object.values(ls)){i.clearUpdateRanges();let t=i.itemSize,e=me(Cc,Vc);Ho+e<=Vc&&i.addUpdateRange(Ho*t,e*t),i.needsUpdate=!0}Ho=-1,Cc=0}}var ti=new P;function Kr(i,t,e,n){let s=Fe(50+t*16);for(let r=0;r<s;r++){ti.set(Z(-1,1),Z(-1,1),Z(-1,1)).normalize().multiplyScalar(Z(6,26)*(1+t*.16));let o=Z(1,5);hs(i.x,i.y,i.z,ti.x,ti.y,ti.z+e,Z(.4,1.5),Z(.5,1.6)*(1+t*.1),1.3,o*1.3,o*.55,o*.16)}for(let r=0;r<12;r++)hs(i.x,i.y,i.z,Z(-8,8),Z(-8,8),Z(-8,8)+e,Z(.25,.6),5+t*2.2,2,1.6,.7,.22);if(Bc.position.copy(i),Bc.intensity=900+t*350,Sy(i,5+t*5,3,1.3,.5),n)for(let r=0;r<(Qe?6:12)+t*(Qe?1:2);r++){let o=el[Np=(Np+1)%gf];ti.set(Z(-1,1),Z(-1,1),Z(-1,1)).normalize(),o.p.copy(i).addScaledVector(ti,1+t*.4),o.v.copy(ti).multiplyScalar(Z(8,34)*(1+t*.08)),o.v.z+=e*Z(.85,1.05),o.life=o.max=Z(1,2.4),o.s=Z(.35,1.2)*(1+t*.12),o.r=[Z(6),Z(6),Z(6)],o.w=[Z(-9,9),Z(-9,9),Z(-9,9)],o.hot=r%3===0}}var Sy=(i,t,e,n,s)=>{let r=xf[Fp=(Fp+1)%14];r.t=0,r.p.copy(i),r.s=t,r.c.setRGB(e,n,s)},Vn=(i,t,e=10,n=1.4,s=3.4,r=4)=>{for(let o=0;o<e;o++)hs(i.x,i.y,i.z,Z(-22,22),Z(-22,22),Z(-14,26)+t,Z(.15,.5),Z(.4,1.1),2,n,s,r)},zi=220,Gc=new Ge({transparent:!0,depthWrite:!1,blending:ci,uniforms:{cp:{value:new P},st:{value:1},al:{value:1}},vertexShader:`attribute float e;uniform vec3 cp;uniform float st;varying float a;void main(){vec3 p=mod(position-cp,${zi}.)-${zi/2}.;p.z+=e*st;vec4 m=vec4(mat3(viewMatrix)*p,1.);a=(1.-e*.9)*smoothstep(${zi/2}.,40.,length(p))*smoothstep(4.,14.,length(p.xy));gl_Position=projectionMatrix*m;}`,fragmentShader:"varying float a;uniform float al;void main(){gl_FragColor=vec4(vec3(.8,.9,1.)*a*al,1.);}"});{let t=[],e=[];for(let r=0;r<700;r++){let o=[Z(zi),Z(zi),Z(zi)];t.push(...o,...o),e.push(0,1)}let n=new fe;n.setAttribute("position",new Ot(t,3)),n.setAttribute("e",new Ot(e,1));let s=new ic(n,Gc);s.frustumCulled=!1,Re.add(s),Re.dust=s}var kn={mat:1,fog:1,bloom:1,part:1,blur:1},Ey=new Er(-1,1,1,-1,0,1),_m=new fe;_m.setAttribute("position",new Ot([-1,-1,0,3,-1,0,-1,3,0],3));var Mf=new At(_m),vm=new ns;Mf.frustumCulled=!1;vm.add(Mf);var Zs=(i,t,e)=>new Ge({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;"+i,...e}),Us=(i,t)=>{Mf.material=i,vn.setRenderTarget(t),vn.render(vm,Ey)},qt=i=>({value:i}),Yu=()=>qt(new Kt),ui,ko,Vr,Wc,Xc,fi=[],qr=Zs(`precision highp sampler3D;uniform sampler2D dT;uniform sampler3D n3;uniform mat4 iv;uniform vec3 ro,sun,flo,fhi;uniform float k,fr,fl;
  float dn(vec3 p){float a=texture(n3,p*.004).r,b=texture(n3,p*.012+.3).r;return smoothstep(.45,.8,a*.7+b*.38);}
  void main(){float d=texture2D(dT,u).r;vec4 h=iv*vec4(u*2.-1.,d*2.-1.,1.);vec3 v=h.xyz/h.w;float L=min(length(v),1000.);v=normalize(v);
    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.137));
    float T=1.,ph=pow(max(dot(v,sun),0.),3.);vec3 S=vec3(0.);float up=smoothstep(-.35,.5,v.y);
    vec3 far=mix(flo,fhi,up)*(1.+fl*.5)+vec3(.35,.2,.1)*ph;
    for(int i=0;i<STEPS;i++){float a=(float(i)+j)/float(STEPS),t=a*a*L,dt=2.*a*L/float(STEPS);vec3 p=ro+v*t;float q=dn(p);
      float s=(q*.0046+.0008*smoothstep(80.,700.,t))*smoothstep(10.,80.,t)*k;float lit=clamp(.55+(q-dn(p+sun*26.))*1.1,.25,1.3);
      float e=exp(-s*dt);S+=T*(1.-e)*far*(.08+lit*.95);T*=e;}
    gl_FragColor=vec4(S,T);}`,{dT:qt(null),n3:qt(ey),iv:Yu(),ro:qt(new P),sun:qt(Bi),k:qt(1),fr:qt(0),flo:ni.flo,fhi:ni.fhi,fl:Kc},{defines:{STEPS:12}}),Hp=Zs(`uniform sampler2D dT;uniform vec2 px,ts;uniform float fr,near,far;
  float lin(float d){return near*far/(far-d*(far-near));}vec3 vp(vec2 q){float z=lin(texture2D(dT,q).r);return vec3((q*2.-1.)*ts*z,z);}
  void main(){vec3 p=vp(u);if(p.z>240.){gl_FragColor=vec4(1.);return;}
    vec3 a=vp(u+vec2(px.x,0.))-p,b=p-vp(u-vec2(px.x,0.)),c=vp(u+vec2(0.,px.y))-p,d=p-vp(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));if(n.z>0.)n=-n;
    float R=clamp(p.z*.05,.6,4.5),rs=min(R/p.z/ts.y*.5,.12),o=0.,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.113))*6.283;
    for(int i=0;i<AS;i++){float f=(float(i)+.5)/float(AS),t=j+float(i)*2.39996;vec3 v=vp(u+vec2(cos(t)*ts.y/ts.x,sin(t))*f*rs)-p;float l=length(v);o+=max(dot(v,n)/max(l,1e-3)-.12,0.)*(1.-smoothstep(R*.3,R*1.5,l));}
    float A=pow(clamp(1.-o/float(AS)*2.3,0.,1.),1.5);gl_FragColor=vec4(vec3(mix(A,1.,smoothstep(110.,240.,p.z))),1.);}`,{dT:qt(null),px:qt(new lt),ts:qt(new lt),fr:qt(0),near:qt(.5),far:qt(9e3)},{defines:{AS:Qe?7:14}}),kp=Zs(`uniform sampler2D s,dT;uniform vec2 c;uniform float fr;void main(){vec2 d=(c-u)*.8/float(24);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.211)),a=0.,w=1.;vec2 p=u+d*j;
  for(int i=0;i<24;i++){vec2 q=clamp(p,.001,.999);a+=step(.9985,texture2D(dT,q).r)*w*min(dot(texture2D(s,q).rgb,vec3(.4)),1.2);w*=.955;p+=d;}gl_FragColor=vec4(vec3(a/24.),1.);}`,{s:qt(null),dT:qt(null),c:qt(new lt),fr:qt(0)}),os=Zs(`uniform sampler2D s,f,ao,ry;uniform vec3 rc;uniform float hq;uniform vec2 px;uniform float k;void main(){vec4 a=vec4(0.);
  for(int i=0;i<4;i++)a+=texture2D(f,u+px*(vec2(i&1,i>>1)*2.-1.)*.75)*.25;a=mix(vec4(0.,0.,0.,1.),a,step(.001,k));
  vec3 c0=texture2D(s,u).rgb;if(hq>0.){float o=0.;for(int i=0;i<4;i++)o+=texture2D(ao,u+px*(vec2(i&1,i>>1)-.5)*1.1).r*.25;c0*=mix(o,1.,smoothstep(.9,2.5,max(c0.r,max(c0.g,c0.b))));float y=0.;for(int i=0;i<9;i++)y+=texture2D(ry,u+px*2.6*(vec2(i%3,i/3)-1.)).r;a.rgb+=rc*y/9.;}
  gl_FragColor=vec4(min(c0*a.a+a.rgb,vec3(24.)),1.);}`,{ao:qt(null),ry:qt(null),rc:qt(new P),hq:qt(Xs?1:0),s:qt(null),f:qt(null),px:qt(new lt),k:qt(1)}),Mc=Zs(`uniform sampler2D s;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(s,u).rgb*.25;
  for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=texture2D(s,u+o*px).rgb*.125+texture2D(s,u+(i<2?vec2(o.x,0.):vec2(0.,o.x))*px*2.).rgb*.0625;}
  if(th>0.){float l=max(c.r,max(c.g,c.b));c*=max(l-th,0.)/max(l,1e-4);c/=1.+l*.08;}gl_FragColor=vec4(c,1.);}`,{s:qt(null),px:qt(new lt),th:qt(0)}),Uu=Zs(`uniform sampler2D s;uniform vec2 px;void main(){vec3 c=texture2D(s,u).rgb*.25;
  for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=texture2D(s,u+o*px).rgb*.0625+texture2D(s,u+(i<2?vec2(o.x,0.):vec2(0.,o.x))*px).rgb*.125;}gl_FragColor=vec4(c*.85,1.);}`,{s:qt(null),px:qt(new lt)},{blending:ci,transparent:!0}),bc=Zs(`uniform sampler2D s,b,dT;uniform mat4 iv,pv;uniform float bl,mb,gr,near,far,fr,asp,hurt;
  float lin(float d){return near*far/(far-d*(far-near));}
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){float d=texture2D(dT,u).r;vec3 c=texture2D(s,u).rgb;
    if(mb>0.&&lin(d)>27.){vec4 h=iv*vec4(u*2.-1.,d*2.-1.,1.);h/=h.w;vec4 q=pv*vec4(h.xyz,1.);vec2 vel=(u-(q.xy/q.w*.5+.5))*mb;float l=length(vel);vel*=min(l,.055)/max(l,1e-5);
      float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.17))-.5,w=1.;
      for(int i=0;i<TAPS;i++){vec2 x=u+vel*((float(i)+.5+j)/float(TAPS)-.5);float o=step(26.,lin(texture2D(dT,x).r));c+=texture2D(s,x).rgb*o;w+=o;}c/=w;}
    c+=texture2D(b,u).rgb*bl;vec2 e=(u-.5)*vec2(min(asp,1.4),1.);float vg=1.-dot(e,e)*1.25;
    vec3 g=c*vg*1.42;float l=dot(g,vec3(.2126,.7152,.0722));g=mix(vec3(l),g,1.);g*=mix(vec3(.86,1.,1.13),vec3(1.07,1.,.92),smoothstep(.02,.5,l));
    c=mix(c*.9,g,gr);c=aces(c);c=pow(c,vec3(1./2.2));c=mix(c,smoothstep(0.,1.,c),.5*gr);
    c+=(fract(52.98*fract(dot(gl_FragCoord.xy+fr*7.,vec2(.0671,.00584))))-.5)*.018;gl_FragColor=vec4(c,1.);}`,{s:qt(null),b:qt(null),dT:qt(null),iv:Yu(),pv:Yu(),bl:qt(1),mb:qt(1),gr:qt(1),near:qt(.5),far:qt(9e3),fr:qt(0),asp:qt(1),hurt:qt(0)},{defines:{TAPS:8}}),Ui=1,Di=1,jn=1;function Yo(){let i=innerWidth,t=innerHeight;if(!i||!t)return;let e={low:.6,mid:.85,high:1.4,auto:Qe?1:1.2}[ve.q]||1,n=jt(i,t),s=me(devicePixelRatio||1,2,1*e*(n<1e3?1.9:1))*(ve.q==="auto"?Ui:1);vn.setPixelRatio(s),vn.setSize(i,t,!1),Di=jt(2,Fe(i*s)),jn=jt(2,Fe(t*s));for(let c of[ui,ko,Vr,Wc,Xc,...fi])c&&(c.depthTexture&&c.depthTexture.dispose(),c.dispose());let r={type:Ls,depthBuffer:!1,minFilter:xn,magFilter:xn};ui=new un(Di,jn,{...r,depthBuffer:!0,samples:ve.q==="low"?0:ve.q==="high"||!Qe?4:2}),ui.depthTexture=new wr(Di,jn,Ri),ko=new un(Di,jn,r);let o=Qe&&ve.q!=="high"?3:2;Vr=new un(jt(1,Di/o|0),jt(1,jn/o|0),r),Xs&&(Wc=new un(jt(1,Di>>1),jt(1,jn>>1),r),Xc=new un(jt(1,Di>>2),jt(1,jn>>2),r)),fi=[];for(let c=1;c<=6;c++)fi.push(new un(jt(1,Di>>c),jt(1,jn>>c),r));Nt.aspect=i/t,an.px.value=jt(1,jn/900),an.h.value=jn*.9;let a=ve.q==="low"?8:Qe?14:ve.q==="high"?28:20;qr.defines.STEPS!==a&&(qr.defines.STEPS=a,qr.needsUpdate=!0)}addEventListener("resize",Yo);var Do=new P,Nu=new Kt,Fu=new Kt,Vp=new Kt,Gp=new Kt,Ou=new Kt,Zu=1,Uo=0,Zo=!0;function wy(i){let t=x.mode==="hangar"&&Mt.scene,e=t?Mt.scene:Re;Uo++,by(),Nt.updateMatrixWorld(),eo.position.copy(Nt.position),Gc.uniforms.cp.value.set(Nt.position.x%zi,Nt.position.y%zi,Nt.position.z%zi),yf.visible=Re.dust.visible=kn.part>0,an.mat.value=kn.mat,vn.setRenderTarget(ui),vn.clear(),vn.render(e,Nt),Vp.extractRotation(Nt.matrixWorld);let n=Vp.clone().transpose();Ou.multiplyMatrices(Nt.projectionMatrix,n).invert(),Zo&&(Do.copy(Nt.position),Nu.copy(n),Fu.copy(Nt.projectionMatrix),Zo=!1),Gp.makeTranslation(Nt.position.x-Do.x,Nt.position.y-Do.y,Nt.position.z-Do.z),bc.uniforms.pv.value.multiplyMatrices(Fu,Nu).multiply(Gp),bc.uniforms.iv.value.copy(Ou),qr.uniforms.iv.value.copy(Ou);let s=qr.uniforms;if(s.ro.value.set(Nt.position.x%250,Nt.position.y%250,Nt.position.z%250),s.dT.value=ui.depthTexture,s.k.value=t?0:kn.fog*Zu,s.fr.value=Uo%64,kn.fog>.001&&!t&&Us(qr,Vr),Xs){let o=Hp.uniforms,a=Math.tan(Nt.fov*De/360);o.dT.value=ui.depthTexture,o.px.value.set(1/Di,1/jn),o.ts.value.set(a*Nt.aspect,a),o.fr.value=Uo%64,Us(Hp,Wc);let c=kp.uniforms;Os.copy(Bi).multiplyScalar(4e3).add(Nt.position).project(Nt),c.c.value.set(ye(Os.x*.5+.5,-.2,1.2),ye(Os.y*.5+.5,-.2,1.25)),c.s.value=ui.texture,c.dT.value=ui.depthTexture,c.fr.value=Uo%64,Us(kp,Xc),os.uniforms.ao.value=Wc.texture,os.uniforms.ry.value=Xc.texture,os.uniforms.rc.value.copy(ni.sun.value).multiplyScalar(t?0:.32)}if(os.uniforms.s.value=ui.texture,os.uniforms.f.value=Vr.texture,os.uniforms.k.value=t?0:kn.fog,os.uniforms.px.value.set(1/Vr.width,1/Vr.height),Us(os,ko),kn.bloom>.001){let o=ko;fi.forEach((a,c)=>{Mc.uniforms.s.value=o.texture,Mc.uniforms.px.value.set(1/o.width,1/o.height),Mc.uniforms.th.value=c?0:1.15,Us(Mc,a),o=a});for(let a=fi.length-1;a>0;a--)Uu.uniforms.s.value=fi[a].texture,Uu.uniforms.px.value.set(1/fi[a].width,1/fi[a].height),Us(Uu,fi[a-1])}let r=bc.uniforms;r.s.value=ko.texture,r.b.value=fi[0].texture,r.dT.value=ui.depthTexture,r.bl.value=kn.bloom*.2,r.mb.value=t?0:kn.blur*ye(.011/jt(i,.004),.2,1.3)*(x.boosting?1.7:1),r.gr.value=kn.blur,r.fr.value=Uo%64,r.asp.value=Nt.aspect,Us(bc,null),Do.copy(Nt.position),Nu.copy(n),Fu.copy(Nt.projectionMatrix)}var le,Ns,Yr,Zr,Hi,as,Wp,$r={},Fs={};function ea(){if(le){le.resume();return}try{le=new(window.AudioContext||window.webkitAudioContext);let i=le.createDynamicsCompressor();if(i.threshold.value=-14,i.ratio.value=5,i.attack.value=.004,i.release.value=.22,Ns=le.createGain(),Ns.gain.value=ve.sound?.95:0,Ns.connect(i).connect(le.destination),Yr=le.createGain(),Zr=le.createGain(),Yr.gain.value=.8,Zr.gain.value=ve.music?.8:0,Yr.connect(Ns),Zr.connect(Ns),!Wp){Wp=1;let t=(e,n)=>{let s=document.createElement("script");s.src=e,s.onload=n,document.head.append(s)};t("sound.js",()=>t("music.js",Ty))}}catch{le=null}}async function Ty(){let i=async n=>{let s=atob(SND.d[n]),r=new Uint8Array(s.length);for(let o=0;o<s.length;o++)r[o]=s.charCodeAt(o);delete SND.d[n],$r[n]=await le.decodeAudioData(r.buffer)},t=Object.keys(SND.d).filter(n=>!SND.loop[n]);await Promise.all(t.map(i)),as=le.createBufferSource(),as.buffer=$r.eng,as.loop=!0,as.loopStart=.1,as.loopEnd=4.1,Hi=le.createGain(),Hi.gain.value=0,as.connect(Hi).connect(Yr),as.start();let e=(n,s)=>{let r=le.createBufferSource(),o=le.createGain();r.buffer=$r[n],r.loop=!0,r.loopStart=.4,r.loopEnd=.4+SND.loop[n],o.gain.value=0,r.connect(o).connect(Zr),r.start(s,.4),Fs[n]=o};await i("menu"),e("menu",le.currentTime+.05),await Promise.all(["calm","war"].map(i));{let n=le.currentTime+.1;e("calm",n),e("war",n)}await i("boss"),e("boss",le.currentTime+.05)}var Xp={};function ie(i,t=1,e=1,n=0){if(!le||!ve.sound||!$r[i]||i!=="ui"&&i!=="buy"&&!["play","dead","hangar"].includes(x.mode))return;let s=le.currentTime;if(s-(Xp[i]||0)<.03)return;Xp[i]=s;let r=le.createBufferSource(),o=le.createGain();if(r.buffer=$r[i],r.playbackRate.value=e*(x.slow>0&&x.mode==="play"?.75:1),o.gain.value=t,r.connect(o),n&&le.createStereoPanner){let a=le.createStereoPanner();a.pan.value=ye(n,-1,1),o.connect(a).connect(Yr)}else o.connect(Yr);r.start()}var bf=(i,t)=>{let e=i.x-_e.position.x;return[t,.9+He()*.22,ye(e/45,-.8,.8)]};function il(){if(!Fs.menu)return;let i=x.mode==="play"||x.mode==="dead",t=!!x.boss,e=Wn.some(s=>s.on&&s.s<x.s+400)||In.some(s=>s.on&&s.k&&s.s<x.s+250)||qc(x.s,20),n={menu:x.mode==="menu"||x.mode==="hangar"?.9:0,calm:i&&!t?.85:x.mode==="over"||x.mode==="pause"?.4:0,war:i&&!t?e?.9:x.sector>1?.3:.12:0,boss:i&&t?.95:0};for(let s in Fs)Fs[s].w!==n[s]&&(Fs[s].w=n[s],Fs[s].gain.setTargetAtTime(n[s],le.currentTime,n[s]>.5?.5:1.1))}var ze=i=>60*Jt(i*.0021)+30*Jt(i*.0047+1),je=i=>35*Jt(i*.0026+2),x={mode:"menu",s:0,ox:0,oy:0,vx:0,vy:0,v:75,hp:100,en:100,score:0,combo:0,sector:1,passed:0,boosting:!1,inv:0,cd:0,shake:0,lockT:0,target:null,spawnT:3,nextGate:0,boss:null,side:1,hurt:0,kills:0,daily:""};tf=!0;var $o=8,Bs=38,Pe={};function Ay(){let i=ps(),t=x.daily?{hp:0,dmg:0,cool:0,en:0,mag:0}:ot.up;Pe={hp:i.hp+t.hp*15,dmg:i.dmg*(1+t.dmg*.2),turn:i.turn,v:i.v,tank:60*i.en*(1+t.en*.15),en:i.en,heat:7*i.heat*(1-t.cool*.08),mag:3.6+t.mag*2.6}}var Ni=(i,t=new P)=>t.set(ze(i.s)+i.x,je(i.s)+i.y,-i.s),ym=i=>x.daily?1+Fe(jt(0,i/260-1)/$o):x.sector,Bu=0,qc=(i,t=0)=>Ys.some(e=>e.on&&i>e.s0-t&&i<e.s1+t);function Mm(i,t,e){let n=t>=2&&i%7===4,s=t>=2&&i%7===0;if(!n&&!s)return;let r=Ys.find(a=>!a.on),o={on:!(x.boss||!x.daily&&x.sector%3===0&&x.passed>5),tun:n,s0:e+26,s1:e+26+(n?mf*4:150),beams:[],rocks:[],hit:!1,ent:!1,paid:!1};if(n)for(let a=0;a<3;a++){let c=o.s0+34+a*66,l=Z(-10,10),h=Z(-10,10),u=Z(De),m=a===0?0:Fe(Z(4)),d=(_,g,p,f,y=0)=>o.beams.push({s:c,x:l+_,y:h+g,w:94,h:p,a:f,spin:y,done:!1});if(m===0)d(0,0,9+t*.3,u);else if(m===1)d(0,0,7,u),d(0,0,7,u+De/2);else if(m===2){let _=jt(19,28-t)/2+17;d(-Jt(u)*_,Ze(u)*_,34,u),d(Jt(u)*_,-Ze(u)*_,34,u)}else d(0,0,7.5,u,Z(.012,.02)*(Z()<.5?-1:1))}else for(let a=0;a<2;a++){let c=Z(De),l=Z(-12,12),h=Z(-12,12),u=jt(12,17-t*.4);for(let m of[-1,1])o.rocks.push({s:o.s0+24+a*92,a:c,x:l-Jt(c)*m*(u+46),y:h+Ze(c)*m*(u+46),rx:Z(6),done:!1,cx:l,cy:h,g:u})}r&&Object.assign(r,o)}function Ry(i,t,e){let n=0,s=0,r=0,o=[1,0];for(let a of Ys)if(a.on){if(a.s1<x.s-60){a.on=!1;continue}if(!a.ent&&x.s>a.s0-130&&(a.ent=!0,t&&Gs(fs(),a.tun?"\u0412\u043D\u0443\u0442\u0440\u0438 \u0433\u0438\u0433\u0430\u043D\u0442\u0430":"\u0423\u0449\u0435\u043B\u044C\u0435",a.tun?"\u043E\u0431\u043B\u0435\u0442\u0430\u0439 \u0431\u0430\u043B\u043A\u0438":"\u0446\u0435\u043B\u044C\u0441\u044F \u0432 \u043F\u0440\u043E\u0441\u0432\u0435\u0442",2)),a.tun)for(let c=0;c<4;c++){let l=a.s0+mf*(c+.5);yt.position.set(ze(l),je(l),-l),yt.rotation.set(Math.atan2(je(l+5)-je(l-5),10),-Math.atan2(ze(l+5)-ze(l-5),10),c%2*.26),yt.scale.setScalar(1),yt.updateMatrix(),Ip.setMatrixAt(n,yt.matrix),Pp.setMatrixAt(n++,yt.matrix)}for(let c of a.beams){let l=c.a+c.spin*(c.s-x.s);if(yt.position.set(ze(c.s)+c.x,je(c.s)+c.y,-c.s),yt.rotation.set(0,0,l),yt.scale.set(c.w,c.h,7),yt.updateMatrix(),Lp.setMatrixAt(s,yt.matrix),Dp.setMatrixAt(s++,yt.matrix),!c.done&&x.s>c.s-5){c.done=x.s>c.s+4;let h=x.ox-c.x,u=x.oy-c.y,m=-h*Jt(l)+u*Ze(l);!e&&t&&Ye(m)<c.h/2+1.5?(c.done=!0,x.inv<=0&&(a.hit=!0),Gr(26),Vn(_e.position,-x.v*.6,50,5,2.2,.6)):c.done&&t&&Ye(m)<c.h/2+6&&pi("near",1)}}for(let c of a.rocks)if(yt.position.set(ze(c.s)+c.x,je(c.s)+c.y,-c.s),yt.rotation.set(c.rx,0,0),yt.scale.set(52,52,52),yt.updateMatrix(),Up.setMatrixAt(r++,yt.matrix),!c.done&&x.s>c.s-20){c.done=x.s>c.s+18;let l=-(x.ox-c.cx)*Jt(c.a)+(x.oy-c.cy)*Ze(c.a);!e&&t&&Ye(l)>c.g+7&&x.s>c.s-8&&(c.done=!0,x.inv<=0&&(a.hit=!0),Gr(24),Vn(_e.position,-x.v*.6,40,4,2.4,1))}x.s>a.s1&&!a.paid&&(a.paid=!0,t&&!a.hit&&(pi(a.tun?"tun":"slit",2),ie("pow",.7,.8)))}for(let[a,c]of[[Ip,n],[Pp,n],[Lp,s],[Dp,s],[Up,r]])a.count=c,a.visible=c>0,a.instanceMatrix.needsUpdate=!0}function Cy(i,t){el.forEach((e,n)=>{if(e.life<=0){e.z!==1&&(Pu.setMatrixAt(n,zs),e.z=1);return}e.z=0,e.life-=i,e.p.addScaledVector(e.v,i);for(let s=0;s<3;s++)e.r[s]+=e.w[s]*i;yt.position.copy(e.p),yt.rotation.set(...e.r),yt.scale.setScalar(e.s*me(1,e.life*3)),yt.updateMatrix(),Pu.setMatrixAt(n,yt.matrix),e.hot&&e.life>.4&&hs(e.p.x,e.p.y,e.p.z,Z(-1,1),Z(-1,1),e.v.z*.7,Z(.2,.55),e.s*Z(.7,1.4),2,3,1.1,.3)}),Pu.instanceMatrix.needsUpdate=!0,xf.forEach((e,n)=>{e.t+=i;let s=e.t/.55;if(s>1){zr.setMatrixAt(n,zs);return}yt.position.copy(e.p),yt.position.z-=x.v*.8*e.t,yt.quaternion.copy(Nt.quaternion),yt.scale.setScalar(e.s*(1-(1-s)**3)+.1),yt.updateMatrix(),zr.setMatrixAt(n,yt.matrix),zr.setColorAt(n,Sc.copy(e.c).multiplyScalar((1-s)**2))}),zr.instanceMatrix.needsUpdate=zr.instanceColor.needsUpdate=!0,_f.forEach((e,n)=>{if(e.s<x.s-260){e.s=e.s<-1e8?x.s+700+n*1300:e.s+2600,e.a=Z(De*2);let s=(n?1:-1)*Z(.2,.8)+(n?0:De),r=Z(250,330);e.m.position.set(ze(e.s)+Ze(s)*r,je(e.s)+Jt(s)*r*.8,-e.s),e.m.scale.setScalar(Z(85,125)),e.m.rotation.set(Z(-.4,.4),Z(6),Z(-.4,.4))}e.m.rotateY(i*.06)}),us.position.copy(Nt.position),us.position.y+=60,us.position.z-=2700,Oo.forEach((e,n)=>{e.m.position.x+=(e.side?-1:1)*i*1.2*(1-n*.1)}),My.forEach((e,n)=>{if(e.t+=t,e.t>e.d){e.t=-He()*.9,e.d=.35+He()*.3,e.red=He()<.5?1:0;let o=Oo.filter(c=>c.side===e.red),a=Oo.filter(c=>c.side!==e.red);e.a.copy(o[He()*4|0].m.position),e.b.copy(a[He()*4|0].m.position),e.b.x+=(He()-.5)*130,e.b.y+=(He()-.5)*90,e.boom=He()<.35}if(e.t<0){cs.setMatrixAt(n,zs);return}let s=e.t/e.d;ti.copy(e.b).sub(e.a);let r=ti.length();yt.position.copy(e.a).addScaledVector(ti,s),yt.quaternion.setFromUnitVectors(Am,ti.divideScalar(r)),s>.85&&e.boom?yt.scale.setScalar(26*(1-s)/.15+6):yt.scale.set(4,4,90),yt.updateMatrix(),cs.setMatrixAt(n,yt.matrix),cs.setColorAt(n,s>.85&&e.boom?Sc.setRGB(9,5,2):e.red?Sc.setRGB(7,1,.5):Sc.setRGB(1,3,8))}),cs.instanceMatrix.needsUpdate=cs.instanceColor.needsUpdate=!0}var Sc=new bt;function bm(i){let t=x.lx||0,e=x.ly||0,n=Math.round(x.nextGate/260),s=ym(x.nextGate);i.s=x.nextGate,x.nextGate+=260,ju("g"+n,()=>{let r=Z(De*2),o=Z(me(22,5+s*4),me(34,17+s*4));i.bx=i.x=Ze(r)*o,i.by=i.y=Jt(r)*o,i.done=!1,i.flash=0,x.lx=i.x,x.ly=i.y,i.amp=s>=5&&Z()<me(.8,.25+(s-5)*.12)?Z(8,me(20,9+s)):0,i.ma=Z(De*2),i.mw=Z(.012,.02);let a=Z(-16,16),c=Z(-12,12),l=n%3===2?["shield","triple","slow"][Fe(Z(3))]:"";for(let h=1;h<7;h++){let u=Qo.find(_=>!_.on);if(!u)break;let m=h/7,d=Jt(m*De);Object.assign(u,{on:!0,s:i.s-260+m*260,x:Se(t,i.x,m)+a*d,y:Se(e,i.y,m)+c*d,ph:h})}if(l){let h=nl.find(u=>!u.on);if(h){Object.assign(h,{on:!0,k:l,s:i.s-110,x:ye(Se(t,i.x,.58)-a*1.1,-30,30),y:ye(Se(e,i.y,.58)-c*1.1,-30,30)});for(let u in h.o)h.o[u].visible=u===l}}i.rz=Z(De),Mm(n,s,i.s)}),Ni(i,i.position),i.rotation.set(0,Math.atan2(ze(i.s-1)-ze(i.s+1),2),i.rz)}function Sm(i,t,e,n){i.s=e;let s=Z(De*2),r=t?Z(24,95):Z(2,15)*(He()<.2?1.8:1),o=t?Bs+34+r*1.35+Z(0,170):Bs+14+r+He()**1.6*230;i.x=Ze(s)*o,i.y=Jt(s)*o*.85,yt.position.set(ze(e)+i.x,je(e)+i.y,-e),yt.rotation.set(Z(6),Z(6),Z(6)),yt.scale.setScalar(n?Jo()===2?r*.42:0:t&&Jo()===2?r*.6:r),yt.updateMatrix()}var Jo=()=>(Fe((x.sector-1)/3)+(x.daily?+x.daily.slice(-2):0))%4,Iy=new bt(4.2,1.35,.5),Em=new bt(1,1,1);Hr.setColorAt(0,Em);var zs=new Kt().makeScale(0,0,0);function sl(){Ay(),df(ps()),Qo.forEach(i=>i.on=!1),x.lx=x.ly=0,x.tally={},x.cry=0,x.maxM=1,x.beat=!1,x.demoBoss=0,Object.assign(x,{s:0,ox:0,oy:0,vx:0,vy:0,v:75,hp:Pe.hp,en:Pe.tank,heat:0,hot:!1,rest:!1,shotT:9,score:0,combo:0,sector:1,passed:0,boosting:!1,inv:1.5,cd:0,shake:0,target:null,lockT:0,spawnT:5,nextGate:260,boss:null,hurt:0,kills:0,hzNext:420,hzNo:0,foeNo:0,bub:0,triple:0,slow:0,ram:0,dash:0,spCd:0,waveT:9,zapT:3,fl:0,told:0}),nl.forEach(i=>i.on=i.m.visible=!1),Oi.visible=Bo.visible=!1,Sf(!0),Ys.forEach(i=>i.on=!1),x.stop=x.phase=x.hur=0,x.gi=0,_f.forEach(i=>i.s=-1e9),Oo.forEach(i=>{i.x0??(i.x0=i.m.position.x),i.m.position.x=i.x0}),el.forEach(i=>i.life=0),xf.forEach(i=>i.t=9),tl.forEach(bm),Wn.forEach(i=>{i.on=i.m.visible=!1}),no.forEach(i=>i.m.visible=!1),[...Xr,...ta].forEach(i=>i.on=!1),In.forEach(i=>i.on=!1);for(let i of pf)i.r.forEach((t,e)=>{Sm(t,i.big,Z(i.big?60:0,um),i.wreck),i.m.setMatrixAt(e,yt.matrix)}),i.m.instanceMatrix.needsUpdate=!0;Zo=!0,_e.visible=!0}function Sf(i){let t=Jc[Jo()];for(let e of ef)i?ni[e].value.set(...t[e]):ni[e].value.lerp(Cn.set(...t[e]),.012);Zu=i?t.k:Se(Zu,t.k,.012),Gn.color.setRGB(...ni.sun.value)}var qp;function Gs(i,t,e="",n=2.6){q("c0").textContent=i,q("c1").textContent=t,q("c2").textContent=e,q("c1").className=q("c2").className="",clearTimeout(qp),n&&(qp=setTimeout(()=>{q("c1").className=q("c2").className="off"},n*1e3))}var fs=()=>`\u0421\u0435\u043A\u0442\u043E\u0440 ${x.sector} \xB7 ${me(x.passed,$o)}/${$o}`;function Gr(i){if(!(x.inv>0||x.mode!=="play"||x.ram>0||x.dash>0||x.phase>0)){if(x.bub>0){x.bub=0,x.inv=.9,jr("\u0429\u0438\u0442 \u043F\u0440\u0438\u043D\u044F\u043B \u0443\u0434\u0430\u0440",""),Vn(_e.position,-x.v,40,1,3,6),ie("sh",.9);return}x.hp-=i,x.inv=.7,x.shake=1,x.hurt=1,Uc()>1&&jr("\u041C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D","",!0),x.combo=0,ie("hit",1),navigator.vibrate&&navigator.vibrate(60),x.hp<=0&&(x.hp=0,Kr(_e.position,7,-x.v*.5,1),x.stop=.5,ie("exb",1),_e.visible=!1,x.mode="dead",x.deadT=1.9)}}var na=()=>new Date().toISOString().slice(0,10),Ws=()=>ot.day.d===na()?ot.day.p:0;function Py(){let i=x.daily||0,t=i?Ws():ki;return[...t?[["\u0440\u0435\u043A\u043E\u0440\u0434",t,1]]:[],...ot.riv.filter(e=>e.d===i).map(e=>[e.n,e.p,0])].sort((e,n)=>e[1]-n[1])}function pi(i,t=0){var a;if(x.mode!=="play")return;let e=Uc();x.combo+=t;let n=Uc(),s=Wo[i][1]*n,r=(a=x.tally)[i]||(a[i]={n:0,p:0});r.n++,r.p+=s,x.score+=s,x.maxM=jt(x.maxM,n),i!=="cry"&&jr(Wo[i][0],"+"+Le(s)),n>e&&(ie("pow",.4,1.35),Ly(q("mul")));let o=x.goals[0];if(o&&x.score>o[1]){for(;x.goals[0]&&x.score>x.goals[0][1];)x.goals.shift();Gs(fs(),o[2]?"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":"\u041E\u0431\u043E\u0433\u043D\u0430\u043B: "+o[0],"\u0431\u044B\u043B\u043E "+Le(o[1]),2.6),ie("sector",.8)}}var Ly=i=>{i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop")};function jr(i,t,e){let n=document.createElement("div"),s=document.createElement("b");n.textContent=i+" ",s.textContent=t,n.append(s),e&&(n.className="bad");let r=q("feed");for(r.prepend(n);r.children.length>4;)r.lastChild.remove();setTimeout(()=>n.remove(),1900)}function Yc(i,t,e,n,s=1){let r=i.find(o=>!o.on);if(r)return r.dmg=s,r.t=null,r.on=!0,r.p.copy(t),r.v.copy(e),r.life=n,r}var Pt=new P,Cn=new P,_n=new P;function $u(){let i;return ju("f"+x.foeNo++,()=>{i=Dy()}),i}function Dy(){let i=Wn.find(e=>!e.on);if(!i)return;let t=x.sector>3&&Z()<me(.55,.15+x.sector*.04);return Object.assign(i,{on:!0,s:x.s+620,want:Z(90,190),bx:Z(-20,20),by:Z(-15,15),ax:Z(8,20),ay:Z(5,13),w:Z(.5,1.1),ph:Z(6),hp:t?6:3,r:5,ace:t,cd:Z(2,4),life:0,x:0,y:0}),i.m.scale.setScalar(t?1.8:1.6),i.m.children.forEach((e,n)=>e.visible=n>1===t),i.m.visible=!0,i}function Ju(i){i.on=i.m.visible=!1,Kr(i.m.position,i.ace?4.5:3.2,-x.v*.85,1),x.stop=.07,x.shake=jt(x.shake,.32),ie("ex"+(He()*3|0),...bf(i.m.position,.85)),x.kills++,pi(i.ace?"ace":"foe",1),x.en=me(Pe.tank,x.en+7)}function ia(){if(x.mode!=="play"||x.spCd>0)return;let i=ps();if(x.spCd=i.sp[2],jr(i.sp[0]+"!",""),i.id==="strizh"){let t=[...Wn.filter(e=>e.on&&e.s<x.s+420),...x.boss?[x.boss]:[],...In.filter(e=>e.on&&e.s>x.s+25&&e.s<x.s+320).sort((e,n)=>e.s-n.s)];for(let e=0;e<8;e++){Pt.set((e-3.5)*1.6,.4,0).applyMatrix4(_e.matrixWorld),t.length?wm(t[e%t.length]):Cn.set((e-3.5)*14,0,-(430+x.v));let n=Yc(Xr,Pt,Cn,1.8,3);n&&(n.t=t.length?t[e%t.length]:1,n.v.multiplyScalar(.45),n.v.x+=(e-3.5)*9,n.v.y+=14,n.v.z-=x.v*.5),Vn(Pt,-x.v,4,4,2,.8)}ie("mis",1)}else if(i.id==="fantom")x.phase=3,ie("sh",1,.7);else if(i.id==="grom")x.hur=5,x.heat=0,x.hot=!1,ie("ram",.8,1.4);else if(i.id==="shershen")x.dash=1,x.shake=.5,ie("boost",1,1.25);else if(i.id==="bastion")x.ram=3,ie("ram",1);else{x.waveT=0,x.shake=.7,ie("pulse",1),ta.forEach(t=>t.on=!1);for(let t of In)t.on&&t.s>x.s-5&&t.s<x.s+230&&Ku(t);for(let t of Wn)t.on&&t.s<x.s+260&&(t.hp-=4,t.hp<=0&&Ju(t));x.boss&&(x.boss.type!==2||x.boss.open)&&(x.boss.hp-=6,x.boss.hp<=0&&Rm())}}function Ku(i){i.on=!1,Ni(i,_n),Kr(_n,1.5,0),ie("ex"+(He()*3|0),...bf(_n,.42)),pi(i.k?"met":"rock",1)}function wm(i){let e=In.includes(i),n=(i.s-x.s)/(e?430+x.v:430),s=e?i.s:i.s+x.v*n,r=i.x,o=i.y;if(e&&i.k){let a=i.s-x.s-x.v*n;r=i.tx+i.dx*a*i.k,o=i.ty+i.dy*a*i.k}Cn.set(ze(s)+r,je(s)+o,-s).sub(Pt).divideScalar(jt(n,.05))}var Xe={x:0,y:0,fire:!1,boost:!1},dn={},Ic=null,Sn=null;addEventListener("keydown",i=>{dn[i.code]=1,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&x.mode==="play"&&i.preventDefault(),(i.code==="KeyE"||i.code==="KeyQ")&&!i.repeat&&ia(),(i.code==="Escape"||i.code==="KeyP")&&!i.repeat&&ol()});addEventListener("keyup",i=>{dn[i.code]=0});addEventListener("blur",()=>{for(let i in dn)dn[i]=0;x.mode==="play"&&!window.__test&&rl()});document.addEventListener("visibilitychange",()=>{document.hidden?(x.mode==="play"&&rl(),le&&le.suspend()):le&&le.resume()});var ms=q("c"),Qr=0;ms.addEventListener("contextmenu",i=>i.preventDefault());ms.addEventListener("pointerdown",i=>{if(x.mode==="play"){if(ea(),i.pointerType==="mouse"){Qr=i.buttons,i.button===1&&(i.preventDefault(),ia());return}Sn||(Sn={id:i.pointerId,x:i.clientX,y:i.clientY},q("stick").style.left=i.clientX+"px",q("stick").style.top=i.clientY+"px",q("stick").hidden=!1,q("knob").style.transform="")}});addEventListener("pointermove",i=>{if(i.pointerType==="mouse"){Qr=i.buttons;let t=me(innerWidth,innerHeight)*.42;Ic=[ye((i.clientX-innerWidth/2)/t,-1,1),ye((innerHeight*.5-i.clientY)/t,-1,1)];return}if(Sn&&Sn.id===i.pointerId){let t=i.clientX-Sn.x,e=i.clientY-Sn.y,n=en(t,e),s=52;n>s&&(t*=s/n,e*=s/n),Sn.vx=t/s,Sn.vy=-e/s,q("knob").style.transform=`translate(${t}px,${e}px)`}});for(let i of["pointerup","pointercancel"])addEventListener(i,t=>{t.pointerType==="mouse"&&(Qr=t.buttons),Sn&&Sn.id===t.pointerId&&(Sn=null,q("stick").hidden=!0)});var to={};for(let[i,t]of[["fireB","fire"],["boostB","boost"]]){let e=q(i);e.addEventListener("pointerdown",n=>{n.preventDefault(),to[t]=!0,e.classList.add("on");try{e.setPointerCapture(n.pointerId)}catch{}ea()});for(let n of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(n,()=>{to[t]=!1,e.classList.remove("on")})}q("specB").addEventListener("pointerdown",i=>{i.preventDefault(),ia()});var Yp=!1,Zp=!1;function Uy(){let i=0,t=0,e=to.fire||dn.Space||dn.KeyJ||Qr&1,n=to.boost||dn.ShiftLeft||dn.ShiftRight||Qr&2,s=(dn.KeyD||dn.ArrowRight||0)-(dn.KeyA||dn.ArrowLeft||0),r=(dn.KeyW||dn.ArrowUp||0)-(dn.KeyS||dn.ArrowDown||0);s||r?(i=s,t=r,Ic=null):Sn?(i=Sn.vx||0,t=Sn.vy||0):Ic&&([i,t]=Ic);let o=navigator.getGamepads&&[...navigator.getGamepads()].find(a=>a&&a.connected);if(o){let a=h=>Ye(h)<.14?0:h;(a(o.axes[0])||a(o.axes[1]))&&(i=o.axes[0],t=-o.axes[1]),e=e||o.buttons[0]?.pressed||o.buttons[7]?.pressed,n=n||o.buttons[1]?.pressed||o.buttons[6]?.pressed;let c=o.buttons[9]?.pressed;c&&!Yp&&ol(),Yp=c;let l=o.buttons[2]?.pressed;l&&!Zp&&ia(),Zp=l}Xe.x=i,Xe.y=ve.invert?-t:t,Xe.fire=e||ve.auto&&Tm(),Xe.boost=n}function Tm(){return x.heat>80?x.rest=!0:x.heat<30&&(x.rest=!1),x.lockT>=1&&!x.rest&&!x.hot}function $p(){let i=tl.filter(s=>!s.done&&s.s>x.s).sort((s,r)=>s.s-r.s)[0],t=0,e=0;i&&(t=(i.x-x.ox)*.09,e=(i.y-x.oy)*.09);let n=Qo.filter(s=>s.on&&s.s>x.s+4).sort((s,r)=>s.s-r.s)[0];n&&n.s-x.s<70&&(!i||i.s-x.s>45)&&(t=(n.x-x.ox)*.12,e=(n.y-x.oy)*.12);for(let s of In)s.on&&s.s>x.s&&s.s-x.s<110&&en(s.tx-x.ox,s.ty-x.oy)<s.r+7&&(t+=(x.ox-s.tx||.5)*.3,e+=(x.oy-s.ty)*.3);for(let s of Ys)if(s.on){let r=s.beams.find(a=>a.s>x.s&&a.s-x.s<62);if(r){for(let a of s.beams)if(a.s===r.s){let c=a.a,l=-(x.ox-a.x)*Jt(c)+(x.oy-a.y)*Ze(c),h=a.h/2+5;if(Ye(l)<h){let u=(l<0?-1:1)*(en(x.ox-Jt(c)*9*(l<0?-1:1),x.oy+Ze(c)*9*(l<0?-1:1))>Bs?-1:1);t=-Jt(c)*u*1.2,e=Ze(c)*u*1.2}}}let o=s.rocks.find(a=>a.s>x.s-10&&a.s-x.s<100);if(o){let a=-(x.ox-o.cx)*Jt(o.a)+(x.oy-o.cy)*Ze(o.a);Ye(a)>3&&(t+=Jt(o.a)*a*.15,e-=Ze(o.a)*a*.15)}}Xe.x=ye(t,-1,1),Xe.y=ye(e,-1,1),Xe.fire=Tm(),Xe.boost=0}function Ny(i){let t=i,e=x.slow>0&&x.mode==="play";e&&(i*=.5),x.stop>0&&(x.stop-=t,i*=.28);let n=e?1.6:1;an.time.value+=i;let s=x.mode==="play",r=x.mode==="menu"||x.mode==="hangar",o=x.mode==="dead";s?window.__auto?$p():Uy():r?($p(),x.mode==="hangar"&&(Xe.x=Xe.y=Xe.fire=Xe.boost=0)):Xe.x=Xe.y=Xe.fire=Xe.boost=0;let a=x.boosting;x.boosting=!!Xe.boost&&(r||x.en>(x.boosting?0:5)),r&&(x.en=Pe.tank),x.boosting&&!a&&(ie("boost",.75),x.shake=jt(x.shake,.25)),x.en=ye(x.en+(x.boosting?-26:5*Pe.en)*i,0,Pe.tank);let c=(68+me(x.sector,14)*4)*Pe.v;x.v=Qn(x.v,o?25:x.dash>0?c*3.4:x.boosting?c*2.4:c,x.dash>0?7:x.boosting?2.2:1.6,i);for(let v of["bub","triple","slow","ram","dash","phase","hur","spCd"])x[v]=jt(0,x[v]-t);x.s+=x.v*i,x.vx=Qn(x.vx,Xe.x*44*Pe.turn*n,5.5*Pe.turn*n,i),x.vy=Qn(x.vy,Xe.y*38*Pe.turn*n,5.5*Pe.turn*n,i),x.ox+=x.vx*i,x.oy+=x.vy*i;let l=en(x.ox,x.oy);l>Bs&&(x.ox*=Bs/l,x.oy*=Bs/l),x.inv=jt(0,x.inv-i),x.shake=jt(0,x.shake-i*1.7),x.hurt=jt(0,x.hurt-i*1.6);let h=ze(x.s)+x.ox,u=je(x.s)+x.oy,m=(ze(x.s+5)-ze(x.s-5))/10,d=(je(x.s+5)-je(x.s-5))/10;_e.position.set(h,u,-x.s);let _=an.time.value;_e.rotation.set(d+x.vy*.011+Jt(_*1.7)*.012,-m-x.vx*.0095,-x.vx*.015+Jt(_*1.3)*.02-m*.8),_e.updateMatrixWorld();let g=x.dash>0?3:x.boosting?1.9:.8+ye(x.v/400,0,.4),p=1;if(hm.forEach(v=>v.scale.set(v.r,v.r,Qn(v.scale.z,g*4.6*Z(.94,1.06),12,i))),Hc.uniforms.k.value=g*p,jo.material.color.setScalar(p?.7+g*.5:.02),Qc.intensity=p*13*g,_e.visible&&kn.part)for(let v=0;v<(x.boosting?4:1);v++)for(let U of Ac.engs)Pt.set(U[0]+Z(-.4,.4)*U[3],U[1]+Z(-.4,.4)*U[3],U[2]+1.4).applyMatrix4(_e.matrixWorld),hs(Pt.x,Pt.y,Pt.z,Z(-3,3),Z(-3,3),-x.v*.8,Z(.12,.4),Z(.25,.6),1,3,1.3,.4);let f=Nt.aspect<1,y=x.shake*x.shake*.6,b=en(m,d,1),M=f?19:15.5,D=f?5.6:4.4,A=f?x.mode==="menu"?-14:0:3.5;_n.set(m/b,d/b,-1/b),Nt.position.set(h-_n.x*M+Z(-y,y),u-_n.y*M+D+Z(-y,y),-x.s-_n.z*M),Pt.set(h+_n.x*90,u+_n.y*90+A,-x.s+_n.z*90),Nt.up.set(0,1,0),Nt.lookAt(Pt);let R=(f?66:56)+ye((x.v-c)/c,0,1.4)*5;if(Nt.fov=Zo?R:Qn(Nt.fov,R,5,i),Nt.updateProjectionMatrix(),Nt.updateMatrixWorld(),Cn.set(f?900:2100,f?1750:1250,-4300),Fc.position.copy(Nt.position).add(Cn),am.uniforms.uC.value.copy(Fc.position),Gc.uniforms.st.value=-(1+(x.v/75)**1.7*2.6),Gc.uniforms.al.value=.28+ye(x.v/260,0,.8),Bc.intensity*=Fo(-7*i),Sf(!1),sy(h,u,-x.s-70),qo.visible=x.bub>0||x.ram>0||x.dash>0||x.phase>0,di.visible=!(x.phase>0)||(_*24|0)%3>0,qo.visible){let v=kc.uniforms.c.value;x.ram>0?v.setRGB(4,1.4,.3):x.dash>0?v.setRGB(3,2.4,.5):x.phase>0?v.setRGB(2.4,.8,5):v.setRGB(.5,1.6,4),kc.uniforms.k.value=.8+Jt(_*9)*.2}if(x.waveT+=i,Oi.visible=x.waveT<.7,Oi.visible&&(Oi.position.copy(_e.position),Oi.scale.setScalar(4+x.waveT*330),Oi.material.uniforms.k.value=1-x.waveT/.7),x.fl*=Fo(-6*i),Jo()===3&&(x.zapT-=i,x.zapT<=0)){x.zapT=2.5+He()*4,x.fl=1;let v=-x.s-350-He()*300,U=ze(-v)+(He()<.5?-1:1)*(80+He()*160),G=230;for(let k=0;k<40;k++){let K=U+(He()-.5)*42,B=G-11,nt=en(K-U,11);yt.position.set((U+K)/2,(G+B)/2,v),yt.rotation.set(0,0,Math.atan2(K-U,11)),yt.scale.set(1.4,nt,1.4),yt.updateMatrix(),Bo.setMatrixAt(k,yt.matrix),U=K,G=B}Bo.instanceMatrix.needsUpdate=!0,ie("thun",.55)}Bo.visible=x.fl>.35,Kc.value=x.fl,Bu=Qn(Bu,qc(x.s,30)?1:0,3,i),lm.intensity=.2+Bu*1.5+x.fl*.8;for(let v of pf){let U=!1;v.r.forEach((G,k)=>{G.s<x.s-(v.big?130:45)&&(Sm(G,v.big,G.s+um+Z(60),v.wreck),v.m.setMatrixAt(k,yt.matrix),U=!0)}),U&&(v.m.instanceMatrix.needsUpdate=!0)}for(;x.hzNext<x.s+900;)ju("h"+x.hzNo++,()=>{let v=ym(x.hzNext),U=v>=6&&Z()<.16+v*.015,G=v<3?0:me(.75,.12+(v-2)*.1),k=U?6:me(1+Fe(v/2)+(Z()<.5?1:0),6),K=Z(De*2);for(let B=0;B<k;B++){let nt=Z(De*2),ct=Z(0,Bs-4),gt=U||Z()<G,zt=U?K+Z(-.2,.2):Z(De*2),de=gt?Z(.22,me(.95,.34+v*.05)):0,$={on:!0,s:x.hzNext+(U?B*13:Z(-20,20)),tx:Ze(nt)*ct,ty:Jt(nt)*ct,dx:Ze(zt),dy:Jt(zt),k:de,r:Z(3,gt?5.5:6.5),hp:gt?1:2,near:!1,rx:Z(6),ry:Z(6),w:Z(-1,1)*(gt?4:1)};if($.x=$.tx,$.y=$.ty,qc($.s,22))continue;let it=In.find(St=>!St.on);it&&Object.assign(it,$)}x.hzNext+=U?190:Z(jt(52,78-v*3),jt(80,140-v*6)),Ye((x.hzNext+130)%260-130)<40&&(x.hzNext+=75)});x.mode==="hangar"&&In.forEach(v=>v.on=!1),Qo.forEach((v,U)=>{if(v.on&&v.s<x.s-12&&(v.on=!1),!v.on){zo.setMatrixAt(U,zs);return}let G=x.ox-v.x,k=x.oy-v.y,K=en(G,k),B=v.s-x.s;if(!o&&B<45&&B>-6&&K<Pe.mag*2.2){let nt=1-Fo(-9*i);v.x+=G*nt,v.y+=k*nt}!o&&Ye(B)<3+x.v*i&&K<Pe.mag&&(v.on=!1,Ni(v,Pt),Vn(Pt,-x.v*.8,8,.6,3,5),s&&(x.cry++,pi("cry"),ie("cry",.45,1+x.cry%6*.06))),yt.position.set(ze(v.s)+v.x,je(v.s)+v.y,-v.s),yt.rotation.set(0,_*2.4+v.ph,0),yt.scale.setScalar(1.15),yt.updateMatrix(),zo.setMatrixAt(U,yt.matrix)}),zo.instanceMatrix.needsUpdate=!0,nl.forEach(v=>{if(v.on&&v.s<x.s-12&&(v.on=!1),v.m.visible=v.on&&v.s<x.s+800,!!v.on&&(Ni(v,v.m.position),v.m.rotation.set(_*1.3,_*1.9,0),!o&&Ye(v.s-x.s)<4+x.v*i&&en(v.x-x.ox,v.y-x.oy)<6.5&&(v.on=!1,v.m.visible=!1,Vn(_e.position,-x.v,26,2,3,4),s))){let U=fm[v.k];x[v.k==="shield"?"bub":v.k]=U[3],Gs(fs(),U[0],U[2],1.6),ie("pow",.9)}}),In.forEach((v,U)=>{if(v.on&&v.k){let G=v.s-x.s,k=v.x,K=v.y;if(v.x=v.tx+v.dx*G*v.k,v.y=v.ty+v.dy*G*v.k,G<420&&G>-15)for(let B=0;B<2;B++){let nt=Z();hs(ze(v.s)+Se(v.x,k,nt)+v.dx*v.r*.6+Z(-1,1),je(v.s)+Se(v.y,K,nt)+v.dy*v.r*.6+Z(-1,1),-v.s+Z(-1.5,1.5),v.dx*6+Z(-3,3),v.dy*6+Z(-3,3),Z(-3,3),Z(.4,1.1),v.r*Z(.7,1.3),1,4.2,1.3,.32)}}if(v.on&&s&&!v.near&&v.s<x.s-3&&(v.near=!0,en(v.x-x.ox,v.y-x.oy)<v.r+6.5&&x.inv<=0&&pi("near",1)),v.on&&v.s<x.s-20&&(v.on=!1),!v.on){Hr.setMatrixAt(U,zs);return}if(v.rx+=v.w*i,v.ry+=v.w*.7*i,yt.position.set(ze(v.s)+v.x,je(v.s)+v.y,-v.s),yt.rotation.set(v.rx,v.ry,0),yt.scale.setScalar(v.r*ye((x.s+900-v.s)/120,.05,1)),yt.updateMatrix(),Hr.setMatrixAt(U,yt.matrix),Hr.setColorAt(U,v.k?Iy:Em),!r&&!o&&Ye(v.s-x.s)<v.r*.8+2+x.v*i*.5&&en(v.x-x.ox,v.y-x.oy)<v.r*.85+2.4){if(x.phase>0)return;x.ram>0||x.dash>0?Ku(v):(v.on=!1,Kr(yt.position,2,-x.v*.6),Gr(v.k?26:22))}}),Hr.instanceMatrix.needsUpdate=!0,Hr.instanceColor.needsUpdate=!0;for(let v of tl){if(v.amp&&!v.done){let U=Jt((v.s-x.s)*v.mw)*v.amp;v.x=v.bx+Ze(v.ma)*U,v.y=v.by+Jt(v.ma)*U,Ni(v,v.position)}if(!v.done&&x.s>=v.s){v.done=!0;let U=en(v.x-x.ox,v.y-x.oy);U<hi-.5?(v.flash=1,s&&(x.passed++,pi("ring",1),U<7&&pi("center",1),x.en=me(Pe.tank,x.en+18),x.hp=me(Pe.hp,x.hp+3),ie("ring",.65),Ef())):s&&!o&&(U<hi+7&&(Gr(28),Vn(_e.position,-x.v*.7,30,5,2.4,.7)),x.combo=0,Gs(fs(),"\u041C\u0438\u043C\u043E \u043A\u043E\u043B\u044C\u0446\u0430","\u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D",1.4))}v.s<x.s-60&&bm(v),v.flash=jt(0,v.flash-i*1.3),v.l.material.color.setScalar(1+v.flash*4)}if(!o){x.spawnT-=i;let v=x.mode==="hangar"?0:r?3:me(x.sector,6);x.spawnT<=0&&!x.boss&&(x.sector>1||x.passed>0||r)&&Wn.filter(U=>U.on).length<v&&($u(),x.spawnT=r?1.5:jt(1.4,4.5-x.sector*.4))}for(let v of Wn)if(v.on){if(v.life+=i,v.life>22&&(v.want+=130*i),v.s=Qn(v.s,x.s+v.want,1.1,i)+x.v*i*1,v.s=me(v.s,x.s+900),v.life>22&&v.s>x.s+700){v.on=v.m.visible=!1;continue}let U=v.x,G=v.y;v.x=v.bx+Jt(v.life*v.w+v.ph)*v.ax,v.y=v.by+Jt(v.life*v.w*1.37+v.ph)*v.ay;let k=(v.x-U)/i,K=(v.y-G)/i;if(v.life<=i*1.5)continue;Ni(v,v.m.position),v.m.rotation.set(ye(K*.02,-.5,.5),ye(-k*.02,-.6,.6),ye(-k*.05,-1.1,1.1)),v.cd-=i,v.cd<=0&&v.life<22&&v.s<x.s+300&&(v.cd=Z(1.8,3.6)/(1+x.sector*.08),No(v.m.position,v.s,0),v.ace&&No(v.m.position,v.s,5)),x.mode==="play"&&v.s<x.s+6&&en(v.x-x.ox,v.y-x.oy)<6&&(Ju(v),Gr(30))}if(x.boss){let v=x.boss,U=v.hp<v.max*.4?.7:1;v.life+=i,v.s=Qn(v.s,x.s+125,.8,i)+x.v*i,v.x=Jt(v.life*.33)*24,v.y=10+Jt(v.life*.47)*12,v.type===2&&(v.x*=.5,v.y=Jt(v.life*.5)*8),Ni(v,Fi.position),Fi.rotation.set(.1,Ze(v.life*.33)*-.14,Ze(v.life*.33)*-.1),v.cd-=i;let G=v.s<x.s+320;if(v.type===0&&v.cd<=0&&G){v.n++;for(let[k,K]of[[-12,0],[12,0],[0,8]])Pt.copy(Fi.position),Pt.x+=k,Pt.y+=K,No(Pt,v.s,v.n%3?7:0);v.cd=(v.n%4?.75:2.4)*U}if(v.type===1&&v.cd<=0&&G){v.n++;for(let k of[-16,16])Pt.copy(Fi.position),Pt.x+=k,No(Pt,v.s,3);if(v.cd=1.5*U,v.n%3===1&&Wn.filter(k=>k.on).length<4){let k=$u();k&&(k.s=v.s-8,k.bx=v.x,k.by=v.y,k.want=Z(80,120),ie("boost",.35,1.5))}}if(v.type===2){let k=v.life%7;if(v.open=k>2.6,no[2].sp.rotation.z+=i*(v.open?.5:2.2),Rc.scale.setScalar(Qn(Rc.scale.x,v.open?1:.55,8,i)),Rc.material.color.setRGB(...v.open?[7,2,5]:[.25,.25,.35]),v.cd<=0&&G){v.n++;let K=v.n%2;for(let B=0;B<(K?6:1);B++){let nt=B/6*De*2+v.n*.4;Pt.copy(Fi.position),Pt.x+=Ze(nt)*17,Pt.y+=Jt(nt)*17,No(Pt,v.s,0,K?Ze(nt)*11:0,K?Jt(nt)*11:0)}v.cd=(v.open?1.3:.8)*U}q("bossN").textContent=v.open?"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E":"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u043E"}q("bossI").style.transform=`scaleX(${jt(0,v.hp/v.max)})`}let C=null,E=1e9,S=[...Wn.filter(v=>v.on&&v.life>.3&&v.s<x.s+420)];x.boss&&x.boss.s<x.s+420&&(x.boss.type!==2||x.boss.open)&&S.push(x.boss);let L=(v,U)=>{if(Ni(v,Pt).project(Nt),Pt.z>1)return;let G=en(Pt.x*me(Nt.aspect,1),Pt.y-.12)+U-(v===x.target?.12:0);G<E&&Ye(Pt.x)<1&&Ye(Pt.y)<1&&(E=G,C=v)};if(S.forEach(v=>L(v,0)),C||In.forEach(v=>{v.on&&v.s>x.s+25&&v.s<x.s+330&&L(v,en(v.x-x.ox,v.y-x.oy)*.02)}),C!==x.target&&(x.target=C,x.lockT=0),C){let v=x.lockT;x.lockT=me(1,x.lockT+i*2.4),v<1&&x.lockT>=1&&C.life&&ie("lock",.3)}if(Ry(i,s,o),Cy(i,t),x.cd-=i,x.shotT+=i,x.heat=jt(0,x.heat-(x.hot?20*(1+(x.daily?0:ot.up.cool)*.08):x.shotT>.25?46:20)*i),x.hot&&x.heat<=20&&(x.hot=!1,ie("cool",.8)),Xe.fire&&x.cd<=0&&_e.visible&&!x.hot){x.shotT=0,!x.triple&&!x.hur&&(x.heat+=Pe.heat),x.heat>=100&&(x.heat=100,x.hot=!0,s&&(jr("\u041F\u0443\u0448\u043A\u0438 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u043B\u0438\u0441\u044C","",!0),ie("hot",1),navigator.vibrate&&navigator.vibrate(40))),x.cd=x.hur>0?.065:.13;let v=Ac.guns[x.gi=(x.gi+1)%Ac.guns.length];Pt.set(...v).applyMatrix4(_e.matrixWorld);let U=x.target,G=430;if(U&&x.lockT>=1?wm(U):Cn.set(m*(G+x.v)+x.vx*.6,d*(G+x.v)+x.vy*.6,-(G+x.v)).add(_n.set(x.ox*-.1,6,0)),Yc(Xr,Pt,Cn,1.3),x.triple>0)for(let k of[-1,1])_n.copy(Pt),_n.x+=k*2.4,_n.y+=.9,Yc(Xr,_n,Cn,1.3);Vn(Pt,-x.v,2),hs(Pt.x,Pt.y,Pt.z,0,0,-x.v,.07,2.6,1,1.2,3.4,5),ie("las"+(He()*3|0),.42,.94+He()*.1,Pt.x<h?-.2:.2)}let H=0;Xr.forEach((v,U)=>{if(v.on){if(v.t){let B=v.t,nt=-v.p.z;if(B.on||B===x.boss){let ct=B.s-nt;if(ct>6){let gt=ct/330,zt=In.includes(B)?B.s:B.s+x.v*gt;Cn.set(ze(zt)+B.x,je(zt)+B.y,-zt).sub(v.p).divideScalar(jt(gt,.06)),v.v.lerp(Cn,1-Fo(-7*i))}}for(let ct=0;ct<3;ct++){let gt=Z();hs(v.p.x-v.v.x*i*gt,v.p.y-v.v.y*i*gt,v.p.z-v.v.z*i*gt,Z(-1,1),Z(-1,1),-x.v*.9,Z(.2,.5),Z(.7,1.3),1,3.4,1.5,.5)}}v.p.addScaledVector(v.v,i),v.life-=i,v.life<=0&&(v.on=!1);let G=-v.p.z,k=4+430*i*.55,K=(B,nt)=>Ye(B.s-G)<k+nt*.4&&en(ze(B.s)+B.x-v.p.x,je(B.s)+B.y-v.p.y)<nt;for(let B of Wn)v.on&&B.on&&K(B,B.r)&&(v.on=!1,B.hp-=Pe.dmg*v.dmg,Vn(v.p,-x.v,16,5,2.4,.8),v.t&&Kr(v.p,1.5,-x.v),B.hp<=0?Ju(B):ie("tick",.6));if(v.on&&x.boss&&Ye(x.boss.s-G)<26&&en(x.boss.x+ze(G)-v.p.x,x.boss.y+je(G)-v.p.y)<14){v.on=!1;let B=x.boss.type!==2||x.boss.open;B&&(x.boss.hp-=Pe.dmg*v.dmg),Vn(v.p,-x.v,B?12:4),ie("tick",.6,B?.8:1.6),x.boss.hp<=0&&Rm()}if(v.on){for(let B of In)if(B.on&&K(B,B.r+1.2)){v.on=!1,Vn(v.p,0,8,3,2,1),(B.hp-=Pe.dmg*v.dmg)<=0&&Ku(B);break}}}v.on&&v.t&&H<24?(zu(Lu,v,H++),Du.setMatrixAt(U,zs)):zu(Du,v,U)}),Du.instanceMatrix.needsUpdate=!0,Lu.count=H,Lu.instanceMatrix.needsUpdate=!0,ta.forEach((v,U)=>{v.on&&(v.p.addScaledVector(v.v,i),v.life-=i,v.life<=0||-v.p.z<x.s-25?v.on=!1:Ye(-v.p.z-x.s)<3+130*i&&en(v.p.x-h,v.p.y-u)<3.6&&(v.on=!1,r||(Vn(_e.position,-x.v,20,5,1,.5),Gr(12)))),zu(zp,v,U)}),zp.instanceMatrix.needsUpdate=!0,o&&(x.deadT-=i,x.deadT<=0&&Im()),Hi&&(Hi.gain.setTargetAtTime(s?.2+(x.boosting||x.dash>0?.28:0):0,le.currentTime,.12),as.playbackRate.setTargetAtTime(.62+x.v/230,le.currentTime,.15)),il()}var Am=new P(0,0,1);function zu(i,t,e){if(!t.on){i.setMatrixAt(e,zs);return}yt.position.copy(t.p),Pt.copy(t.v),Pt.z+=x.v,yt.quaternion.setFromUnitVectors(Am,Pt.normalize()),yt.scale.setScalar(1),yt.updateMatrix(),i.setMatrixAt(e,yt.matrix)}function No(i,t,e,n=0,s=0){let r=jt(.4,(t-x.s)/125),o=x.s+x.v*r;Cn.set(ze(o)+x.ox+x.vx*.25+n+Z(-e,e)-i.x,je(o)+x.oy+x.vy*.25+s+Z(-e,e)-i.y,-o-i.z).divideScalar(r),Yc(ta,i,Cn,r+.4),t<x.s+260&&ie("foe",...bf(i,.4))}var Fy={2:"\u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438",3:"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u043B\u0435\u0442\u044F\u0442 \u043D\u0430\u043F\u0435\u0440\u0435\u0440\u0435\u0437",4:"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435, \u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0430\u0441\u044B",5:"\u043A\u043E\u043B\u044C\u0446\u0430 \u0442\u0435\u043F\u0435\u0440\u044C \u0434\u0432\u0438\u0433\u0430\u044E\u0442\u0441\u044F",6:"\u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442\u0441\u044F \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u044B\u0435 \u0434\u043E\u0436\u0434\u0438",7:"\u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B \u0433\u0443\u0449\u0435, \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u0431\u044B\u0441\u0442\u0440\u0435\u0435",8:"\u0430\u0441\u043E\u0432 \u0432\u0441\u0451 \u0431\u043E\u043B\u044C\u0448\u0435",9:"\u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436",10:"\u0442\u0443\u043C\u0430\u043D \u0438 \u043C\u043E\u043B\u043D\u0438\u0438"};function Ef(){if(x.passed<$o){q("c0").textContent=fs();return}if(x.boss)return;if(x.sector%3===0&&!x.bossDone){let t=45+x.sector*8,e=(x.sector/3-1)%3,n=no[e];Ys.forEach(s=>{s.s0>x.s+200&&(s.on=!1)}),x.boss={type:e,n:0,s:x.s+900,x:0,y:0,hp:t,max:t,r:14,life:0,cd:3},Fi=n.m,Fi.visible=!0,q("boss").hidden=!1,q("bossN").textContent=n.name,Gs(fs(),n.name,n.tip,3),ie("boss_in",1);return}pi("sector"),x.sector++,x.passed=0,x.bossDone=!1,x.hp=me(Pe.hp,x.hp+25);let i=(x.sector-1)%3===0;Gs(fs(),i?Jc[Jo()].name:"\u0421\u0435\u043A\u0442\u043E\u0440 "+x.sector,Fy[x.sector]||"\u0432\u0441\u0451 \u0441\u0440\u0430\u0437\u0443 \u0438 \u0435\u0449\u0451 \u0431\u044B\u0441\u0442\u0440\u0435\u0435",3.4),ie("sector",.8)}function Rm(){for(let i=0;i<6;i++)Pt.copy(Fi.position),Pt.x+=Z(-14,14),Pt.y+=Z(-5,8),Pt.z+=Z(-22,22),Kr(Pt.clone(),9,-x.v*.9,1);x.stop=1.1,x.boss=null,Fi.visible=!1,q("boss").hidden=!0,x.bossDone=!0,x.shake=1,ie("exb",1),pi("boss",4),x.cry+=30,jr("\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B","+30"),Ef()}var Oy=["menu","pause","over","sett","hangar","recs"],ii=(i,t)=>{Oy.forEach(e=>q(e).hidden=e!==i),q("hud").hidden=!t};function wf(i){q("sc").hidden=q("sp").querySelectorAll(".lab,.bar").hidden=!i,document.querySelectorAll("#sp .lab,#sp .bar").forEach(t=>t.hidden=!i),document.body.classList.toggle("pc",!(Qe||Zc)),document.querySelectorAll(".touch").forEach(t=>t.hidden=!i||!(Qe||Zc))}var Zc=!1;addEventListener("touchstart",()=>{Zc||(Zc=!0,x.mode==="play"&&wf(!0))},{passive:!0});function sa(i){ea(),x.daily=i===!0?na():"",sl(),x.goals=Py(),q("specN").textContent=ps().sp[0],x.mode="play",x.bossDone=!1,ii("",!0),wf(!0),q("boss").hidden=!0,to.fire=to.boost=!1,Qr=0,Gs(fs(),x.daily?"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F":"\u041F\u043E\u0435\u0445\u0430\u043B\u0438",x.daily?"\u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435":`\u043F\u0440\u043E\u043B\u0435\u0442\u0438 ${$o} \u043A\u043E\u043B\u0435\u0446 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0430\u0445\u0430`),ms.style.cursor="none"}function ra(){x.daily="",sl(),x.goals=[],x.mode="menu",ii("menu",!1),q("best").textContent=ki?"\u0420\u0435\u043A\u043E\u0440\u0434: "+Le(ki):"\u041B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B, \u0441\u0431\u0438\u0432\u0430\u0439 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0441\u0442\u0430\u0432\u044C \u0440\u0435\u043A\u043E\u0440\u0434\u044B.",q("crM").textContent=Le(ot.cr),q("dayI").textContent=Ws()?Le(Ws()):"+50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432",ms.style.cursor=""}function rl(){x.mode==="play"&&(x.mode="pause",ii("pause",!1),ms.style.cursor="",Hi&&Hi.gain.setTargetAtTime(0,le.currentTime,.05),il())}function Cm(){x.mode="play",ii("",!0),wf(!0),ms.style.cursor="none",Pc=0}function Hs(i,t){i.replaceChildren(...t.map(e=>{let n=document.createElement("div");return e.forEach(s=>{let r=document.createElement("span");r.textContent=s,n.append(r)}),n}))}function Im(){x.mode="over";let i=x.daily,t=x.score,e=i?Ws():ki,n=t>e;ot.lastD=Date.now();let s=0,r=0;i?(ot.day.d!==i&&(ot.day={d:i,p:0,n:0},s=50),ot.day.n++,t>ot.day.p&&(ot.day.p=t,ot.day.s=x.sector),ot.riv=ot.riv.filter(l=>!l.d||l.d===i)):(n&&(ki=t,tm()),t>0&&(ot.top.push({p:t,s:x.sector,k:ps().name,d:ot.lastD}),ot.top.sort((l,h)=>h.p-l.p),ot.top=ot.top.slice(0,10)),r=ot.top.findIndex(l=>l.d===ot.lastD)+1),x.cry+=s,ot.cr+=x.cry,ks(),Vo={d:i||0,p:t,s:x.sector},By(Vo);let o=nm(t),a=Qu.find(l=>t<l[0]),c=ot.riv.filter(l=>l.d===(i||0)&&l.p>=t).sort((l,h)=>l.p-h.p)[0];q("ovT").textContent=n?i?"\u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F!":"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":i?"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F":r?r+"-\u0435 \u043C\u0435\u0441\u0442\u043E \u0432 \u0442\u0432\u043E\u0451\u043C \u0442\u043E\u043F\u0435":"\u041A\u043E\u0440\u0430\u0431\u043B\u044C \u0441\u0431\u0438\u0442",q("ovS").textContent=Le(t),q("ovP").textContent=(n?e?"\u041B\u0443\u0447\u0448\u0435 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E \u043D\u0430 "+Le(t-e)+".":"\u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442.":"\u0414\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u043B\u043E "+Le(e-t+1)+".")+(c?` \u0412\u043F\u0435\u0440\u0435\u0434\u0438 ${c.n}: ${Le(c.p)}.`:"")+(s?" \u0417\u0430 \u043F\u0435\u0440\u0432\u043E\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0441\u0435\u0433\u043E\u0434\u043D\u044F +50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432.":""),q("ovM2").textContent=(o?"\u041C\u0435\u0434\u0430\u043B\u044C: "+o[1]+". ":"")+(a?"\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0438 \xAB"+a[1]+"\xBB: "+Le(a[0]-t)+".":""),q("ovM2").style.color=o?o[2]:"",Hs(q("ovR"),[...Object.keys(Wo).filter(l=>x.tally[l]).map(l=>[Wo[l][0],"\xD7 "+x.tally[l].n,Le(x.tally[l].p)])]),q("ovC").textContent=`\u0421\u0435\u043A\u0442\u043E\u0440 ${x.sector}. \u041B\u0443\u0447\u0448\u0438\u0439 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \xD7${x.maxM}. \u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432: +${x.cry}, \u0432\u0441\u0435\u0433\u043E ${Le(ot.cr)}.`,ii("over",!1),ms.style.cursor=""}var Vo=null,Pm=i=>{let t=7;for(let e of i)t=Math.imul(t,31)+e.charCodeAt(0)|0;return(t>>>0).toString(36)};function Lm(i){let t=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([i.d,i.p,i.s,(ot.name||"\u041F\u0438\u043B\u043E\u0442").slice(0,16)])))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");return"KOLCA."+t+"."+Pm(t)}function Dm(i){try{let t=i.match(/KOLCA\.([\w-]+)\.(\w+)/);if(!t||Pm(t[1])!==t[2])return null;let[e,n,s,r]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t[1].replace(/-/g,"+").replace(/_/g,"/")),o=>o.charCodeAt(0))));return n>0&&n<1e9&&typeof r=="string"&&(e===0||/^\d{4}-\d\d-\d\d$/.test(e))?{d:e,p:Fe(n),s:+s||1,n:r.slice(0,16)||"\u041F\u0438\u043B\u043E\u0442"}:null}catch{return null}}async function Um(i,t){let e=q("codeOut"),n=Lm(i);e.value=n,e.hidden=!1;let s=!1;try{await navigator.clipboard.writeText(n),s=!0}catch{e.focus(),e.select();try{s=document.execCommand("copy")}catch{}}t.textContent=s?"\u041A\u043E\u0434 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D. \u041E\u0442\u043F\u0440\u0430\u0432\u044C \u0435\u0433\u043E \u0434\u0440\u0443\u0433\u0443.":"\u0412\u044B\u0434\u0435\u043B\u0438 \u043A\u043E\u0434 \u0438 \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0435\u0433\u043E."}var Ko=(window.RECORDS_URL||"").replace(/\/$/,"");function By(i){Ko&&i.p>0&&ot.name&&fetch(Ko+"/score",{method:"POST",body:JSON.stringify({id:ot.id,n:ot.name,d:i.d||"all",p:i.p,s:i.s})}).catch(()=>{})}async function zy(i,t){Hs(t,[["\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u2026"]]);try{let e=await(await fetch(Ko+"/top?d="+(i||"all"))).json();Hs(t,e.length?e.map((n,s)=>[s+1+". "+n.n,"\u0441\u0435\u043A\u0442\u043E\u0440 "+n.s,Le(n.p)]):[["\u041F\u043E\u043A\u0430 \u043D\u0438\u043A\u043E\u0433\u043E. \u0411\u0443\u0434\u044C \u043F\u0435\u0440\u0432\u044B\u043C."]])}catch{Hs(t,[["\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C."]])}}var Mt={scene:null,yaw:-.75,vy:.12,drop:0,idle:0,tab:0,pv:null};function Hy(){let i=Mt.scene=new ns,[t,e]=Cp(),n=new At(t,jc(of,.06,.7,{roughness:.62,metalness:.35},.38));i.add(n,new At(e,Pn())),n.receiveShadow=n.castShadow=!0;let s=new ns;s.add(new At(new fn(44,15,50),new on({color:2369324,side:rn})));for(let _ of[-11,0,11])for(let g of[-12,0,12]){let p=new At(new fn(6,.2,2),new on({color:new bt(7,6.2,5)}));p.position.set(_,7,g),s.add(p)}{let _=new At(new fn(26,11,.2),new on({color:new bt(.9,1.1,1.5)}));_.position.z=-24,s.add(_)}let r=new Rs(vn);i.environment=r.fromScene(s,.03).texture,i.environmentIntensity=.75;let o=new At(eo.geometry,hf);o.frustumCulled=!1,o.renderOrder=-10;let a=new Ne;a.add(om.clone(),uf.clone()),a.position.set(1e3,900,-5200),i.add(o,a),Mt.sky=o;for(let _=0;_<2;_++){let[g,p]=Ru(0),f=new Ne;f.add(new At(g,new Li({vertexColors:!0,roughness:.8,emissive:2765888,emissiveIntensity:.7})),new At(p,Pn())),f.scale.setScalar(_?34:60),f.position.set(_?60:-70,_?46:22,_?-300:-240),f.rotation.y=_?1.1:-1.9,i.add(f)}let c=new pc(16770756,950,60,.75,.6,1.8);c.position.set(9,14,10),c.target.position.set(0,2,0),Xs&&(c.castShadow=!0,c.shadow.mapSize.set(Xo,Xo),c.shadow.bias=-4e-4,c.shadow.normalBias=.03,c.shadow.camera.near=4,c.shadow.camera.far=45);let l=new Dr(8830207,2.6);l.position.set(-6,9,-22),i.add(c,c.target,l,new Ro(13621478,3812384,.5));for(let[_,g,p,f,y]of[[-15,9,6,16756848,260],[15,9,-10,16756848,220],[0,4,16,12375295,130]]){let b=new Lr(f,y,40,1.8);b.position.set(_,g,p),i.add(b)}let h=Mt.turn=new Ne;h.position.y=2.62,Mt.h=new At(di.geometry,Vs),Mt.g=new At(di.geometry,Pn()),Mt.w=new At(di.geometry,zc),Mt.w.renderOrder=3,Mt.g.material.color.setScalar(.4),Mt.h.castShadow=Mt.h.receiveShadow=!0,h.add(Mt.h,Mt.g,Mt.w),i.add(h);let u=new Li({vertexColors:!0,roughness:.75,metalness:.05}),m=new Li({vertexColors:!0,roughness:.06,metalness:.9,envMapIntensity:3}),d=(_,g,p,f)=>{let[y,b]=_p(f),M=new Ne,D=new At(y,u);return D.castShadow=D.receiveShadow=!0,M.add(D,new At(b,m)),M.position.set(_,0,g),M.rotation.y=p,M.scale.setScalar(1.25),i.add(M),M};Mt.men=[d(4.9,7.3,De-.5,13127708),d(-14.2,5,1.9,4156038),d(12.8,6.2,-1.2,9075248)],Mt.side=[-1,1].map(_=>{let g=new Ne;return g.add(new At(di.geometry,Vs),new At(di.geometry,Pn()),new At(di.geometry,zc)),g.children[0].castShadow=g.children[0].receiveShadow=!0,g.children[1].material.color.setScalar(.35),g.position.set(_*15.2,1.7,-14.5),g.rotation.y=_*-.55+De,g.scale.setScalar(.72),i.add(g),g})}function ky(){let i=pn[Vi],t=Xu(i,Mt.pv??(ot.paint[i.id]||0));Mt.h.geometry=t.hull,Mt.g.geometry=t.glow,Mt.w.geometry=t.glass,Mt.side.forEach((e,n)=>{let s=Xu(pn[(Vi+(n?1:pn.length-1))%pn.length]);e.children[0].geometry=s.hull,e.children[1].geometry=s.glow,e.children[2].geometry=s.glass})}function Vy(i){an.time.value+=i;let t=an.time.value,e=Nt.aspect<1;Mt.idle+=i,Mt.drag||(Mt.yaw+=Mt.vy*i,Mt.vy=Qn(Mt.vy,Mt.idle>2.5?.22:0,1.6,i)),Mt.drop=Qn(Mt.drop,0,5,i),Mt.turn.rotation.y=Mt.yaw+De+Mt.drop*.25,Mt.turn.position.y=2.62+Mt.drop,Mt.men.forEach((n,s)=>{n.rotation.y+=Jt(t*.5+s*2)*i*.05,n.position.y=(s?0:.56)+Jt(t*1.6+s)*.008,n.scale.y=1.25+Jt(t*1.6+s)*.004}),Nt.position.set(e?0:1.5+Jt(t*.17)*.8,e?8.6:6.6+Jt(t*.23)*.3,e?21.5:18.5),Nt.up.set(0,1,0),Pt.set(e?0:-4.6,e?-1.6:3,0),Nt.lookAt(Pt),Nt.fov=e?62:50,Nt.updateProjectionMatrix(),Nt.updateMatrixWorld(),Mt.sky.position.copy(Nt.position),Kc.value=0,il(),Hi&&Hi.gain.setTargetAtTime(0,le.currentTime,.1)}{let i=0,t=q("hangar");t.addEventListener("pointerdown",e=>{e.target.closest("button,.bot")||(Mt.drag=!0,i=e.clientX,t.setPointerCapture(e.pointerId))}),t.addEventListener("pointermove",e=>{if(!Mt.drag)return;let n=(e.clientX-i)*.009;i=e.clientX,Mt.yaw+=n,Mt.vy=n*30,Mt.idle=0});for(let e of["pointerup","pointercancel"])t.addEventListener(e,()=>{Mt.drag=!1,Mt.idle=0})}var Vi=0;function Nm(){ea(),x.daily="",sl(),Mt.scene||Hy(),x.mode="hangar";for(let i of ef)ni[i].value.set(...Jc[0][i]);Vi=jt(0,pn.findIndex(i=>i.id===ot.ship)),Mt.pv=null,Mt.drop=3,Zo=!0,ii("hangar",!1),ds(),ms.style.cursor="",il()}function ds(){let i=pn[Vi],t=ot.own.includes(i.id),e=ot.ship===i.id,n=(h,u,m)=>{let d=document.createElement(h);return u!==void 0&&(d.textContent=u),m&&(d.className=m),d};ky(),q("crH").textContent=Le(ot.cr),q("hN").textContent=i.name,q("hC").textContent=`${Vi+1} \u0438\u0437 ${pn.length}`,q("hA").textContent=i.about,q("hSp").textContent=`${i.sp[0]}: ${i.sp[1]}`,["gt0","gt1","gt2"].forEach((h,u)=>q(h).setAttribute("aria-pressed",Mt.tab===u)),q("gp0").hidden=Mt.tab!==0,q("ups").hidden=Mt.tab!==1,q("gp2").hidden=Mt.tab!==2,q("hS").replaceChildren(...[["\u0429\u0438\u0442",i.hp/180],["\u0423\u0440\u043E\u043D",i.dmg/1.9],["\u041C\u0430\u043D\u0451\u0432\u0440",i.turn/1.45],["\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C",(i.v-.7)/.5],["\u0424\u043E\u0440\u0441\u0430\u0436",i.en/1.6],["\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0435 \u043F\u0443\u0448\u043A\u0438",.8/i.heat]].map(([h,u])=>{let m=n("div"),d=n("div",void 0,"bar"),_=n("i");return _.style.width=u*100+"%",d.append(_),m.append(n("span",h),d),m}));let s=q("hB");s.textContent=e?"\u0412\u044B\u0431\u0440\u0430\u043D":t?"\u0412\u044B\u0431\u0440\u0430\u0442\u044C":ot.cr>=i.price?`\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 ${Le(i.price)}`:`\u041D\u0443\u0436\u043D\u043E ${Le(i.price)}, \u043D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 ${Le(i.price-ot.cr)}`,s.disabled=e||!t&&ot.cr<i.price,q("hGo").textContent=e||t?"\u041B\u0435\u0442\u0435\u0442\u044C":"\u041B\u0435\u0442\u0435\u0442\u044C \u043D\u0430 \xAB"+ps().name+"\xBB",q("ups").replaceChildren(...ty.map(([h,u,m])=>{let d=ot.up[h],_=n("button",void 0,"opt up"),g=n("span",u),p=n("i",void 0,"pips");_.id="u-"+h;for(let f=0;f<yc;f++)p.append(n("u",void 0,f<d?"on":""));return g.append(n("small",m),p),_.append(g,n("em",d>=yc?"\u041C\u0430\u043A\u0441.":Iu(d))),_.disabled=d>=yc||ot.cr<Iu(d),_.onclick=()=>{let f=Iu(ot.up[h]);if(ot.up[h]>=yc||ot.cr<f)return;let y=ku(ot.up[h]);ot.cr-=f,ot.up[h]++,ks(),ie("buy",.9),ku(ot.up[h])!==y&&(Mt.drop=.8),ds()},_}));let r=ot.paint[i.id]||0,o=Mt.pv??r;q("pnt").replaceChildren(...Go.map(([h,u,m,d],_)=>{let g=n("button",void 0,"sw"),p=f=>"#"+new bt(f).getHexString();return g.id="p-"+_,g.style.background=`linear-gradient(135deg,${p(_?u:i.W)} 58%,${p(_?m:i.O)} 58%)`,g.setAttribute("aria-label",h),g.setAttribute("aria-pressed",o===_),g.onclick=()=>{Mt.pv=_,t&&ot.pown.includes(_)&&(ot.paint[i.id]=_,ks()),ds()},g}));let a=Go[o],c=ot.pown.includes(o),l=q("pB");q("pN").textContent=a[0],l.hidden=c&&(r===o||!t),l.textContent=t?ot.cr>=a[3]?`\u041A\u0443\u043F\u0438\u0442\u044C \u043A\u0440\u0430\u0441\u043A\u0443 \u0437\u0430 ${a[3]}`:`\u041D\u0443\u0436\u043D\u043E ${a[3]} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432`:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u0443\u043F\u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C",l.disabled=!t||ot.cr<a[3]}q("pB").onclick=()=>{let i=Mt.pv,t=Go[i];!t||ot.pown.includes(i)||ot.cr<t[3]||(ot.cr-=t[3],ot.pown.push(i),ot.paint[pn[Vi].id]=i,ks(),ie("buy",.9),ds())};[0,1,2].forEach(i=>q("gt"+i).onclick=()=>{Mt.tab=i,ds()});q("hB").onclick=()=>{let i=pn[Vi];if(!ot.own.includes(i.id)){if(ot.cr<i.price)return;ot.cr-=i.price,ot.own.push(i.id),ie("buy",1)}ot.ship=i.id,ks(),ds()};var $c=i=>{Vi=(Vi+i+pn.length)%pn.length,Mt.pv=null,Mt.drop=4,ds()};q("hL").onclick=()=>$c(-1);q("hR").onclick=()=>$c(1);addEventListener("keydown",i=>{x.mode==="hangar"&&(i.code==="ArrowLeft"&&$c(-1),i.code==="ArrowRight"&&$c(1))});addEventListener("click",i=>{i.target.closest("button")&&(ea(),ie("ui",.5))});var ei=0;function oa(){let i=ei?na():0,t=ei?Ws()?[{p:Ws(),me:1}]:[]:ot.top.map(s=>({...s,me:1})),e=ot.riv.filter(s=>s.d===i),n=[...t,...e].sort((s,r)=>r.p-s.p);q("tab0").setAttribute("aria-pressed",!ei),q("tab1").setAttribute("aria-pressed",!!ei),q("codeOut").hidden=!0,q("codeN").textContent="",q("nameI").value=ot.name,q("tabN").textContent=ei?"\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043E\u0434\u0438\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C \xAB\u0421\u0442\u0440\u0438\u0436\xBB \u0431\u0435\u0437 \u043F\u0440\u043E\u043A\u0430\u0447\u043A\u0438. \u041D\u043E\u0432\u0430\u044F \u0431\u0443\u0434\u0435\u0442 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443.":"",Hs(q("recT"),n.length?n.map((s,r)=>[r+1+". "+(s.me?e.length?"\u0422\u044B":Le(s.p):s.n),s.me?s.s?"\u0441\u0435\u043A\u0442\u043E\u0440 "+s.s+", "+s.k:ei?"\u043F\u043E\u043F\u044B\u0442\u043E\u043A: "+ot.day.n:"\u0438\u0437 \u043F\u0440\u043E\u0448\u043B\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438":"\u0441\u0435\u043A\u0442\u043E\u0440 "+s.s,e.length?Le(s.p):(nm(s.p)||[0,""])[1]]):[["\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E. \u0421\u043B\u0435\u0442\u0430\u0439 \u0445\u043E\u0442\u044F \u0431\u044B \u0440\u0430\u0437."]]),q("codeB").disabled=!t.length,q("netW").hidden=!Ko,Ko&&zy(i,q("netT")),Hs(q("recP"),Object.values(Wo).map(([s,r])=>[s,Le(r)])),Hs(q("recM"),Qu.map(([s,r])=>[r,Le(s)])),ii("recs",!1)}var Fm="menu";function ol(){if(x.mode==="play")rl();else if(!q("sett").hidden)zm();else if(!q("recs").hidden)ii("menu",!1);else if(x.mode==="pause")Cm();else if(x.mode==="over"||x.mode==="hangar")ra();else return!1;return!0}window.gameBack=ol;window.gamePause=rl;var Gy=[["q","\u0413\u0440\u0430\u0444\u0438\u043A\u0430"],["sound","\u0417\u0432\u0443\u043A"],["music","\u041C\u0443\u0437\u044B\u043A\u0430"],["auto","\u0410\u0432\u0442\u043E\u043E\u0433\u043E\u043D\u044C \u043F\u043E \u0446\u0435\u043B\u0438"],["invert","\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u0432\u0432\u0435\u0440\u0445/\u0432\u043D\u0438\u0437"]],Jp={auto:"\u0410\u0432\u0442\u043E",low:"\u041D\u0438\u0437\u043A\u0430\u044F",mid:"\u0421\u0440\u0435\u0434\u043D\u044F\u044F",high:"\u0412\u044B\u0441\u043E\u043A\u0430\u044F"};function Om(){q("opts").replaceChildren(...Gy.map(([i,t])=>{let e=document.createElement("button"),n=document.createElement("em");return e.className="opt",e.id="o-"+i,e.append(t,n),n.textContent=i==="q"?Jp[ve.q]+(ve.q!=="low"!==Xs?", \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0438\u0433\u0440\u0443":""):ve[i]?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B",i!=="q"&&e.setAttribute("aria-pressed",ve[i]),e.onclick=()=>{if(i==="q"){let s=Object.keys(Jp);ve.q=s[(s.indexOf(ve.q)+1)%4],Ui=1,Yo()}else ve[i]=!ve[i];i==="sound"&&Ns&&(Ns.gain.value=ve.sound?.95:0),i==="music"&&Zr&&(Zr.gain.value=ve.music?.8:0),tm(),Om(),q("o-"+i).focus({focusVisible:!1})},e}))}var Bm=i=>{Fm=i,Om(),ii("sett",!1)},zm=()=>ii(Fm,!1);q("play").onclick=()=>sa();q("dayB").onclick=()=>sa(!0);q("again").onclick=()=>sa(!!x.daily);q("resume").onclick=Cm;q("pauseB").onclick=ol;q("toMenu").onclick=q("ovM").onclick=ra;q("hangB").onclick=q("ovH").onclick=Nm;q("hX").onclick=ra;q("hGo").onclick=()=>sa();q("recB").onclick=oa;q("tab0").onclick=()=>{ei=0,oa()};q("tab1").onclick=()=>{ei=1,oa()};q("nameI").onchange=i=>{ot.name=i.target.value.trim().slice(0,16),ks()};q("codeB").onclick=()=>Um(ei?{d:na(),p:Ws(),s:ot.day.s||1}:ot.top[0],q("codeN"));q("ovCode").onclick=()=>{if(Vo){ei=Vo.d?1:0;let i=Vo;oa(),Um(i,q("codeN"))}};q("codeA").onclick=()=>{let i=Dm(q("codeI").value),t=q("codeN");if(!i){t.textContent="\u041A\u043E\u0434 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442. \u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0435\u0433\u043E \u0446\u0435\u043B\u0438\u043A\u043E\u043C.";return}if(i.d&&i.d!==na()){t.textContent="\u042D\u0442\u043E\u0442 \u0432\u044B\u0437\u043E\u0432 \u0437\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u0434\u0435\u043D\u044C.";return}ot.riv=ot.riv.filter(e=>!(e.n===i.n&&e.d===i.d)),ot.riv.push(i),ot.riv=ot.riv.slice(-30),ks(),ei=i.d?1:0,oa(),q("codeI").value="",t.textContent=`${i.n}: ${Le(i.p)}. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043E\u0431\u043E\u0433\u043D\u0430\u0442\u044C!`};q("recX").onclick=()=>ii("menu",!1);q("setB").onclick=()=>Bm("menu");q("setP").onclick=()=>Bm("pause");q("setX").onclick=zm;Qp==="win"&&(q("quit").hidden=!1,q("quit").onclick=()=>window.close());q("keys").textContent=Qe?"\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0440\u0443\u043B\u0438\u0442\u044C. \u0421\u043F\u0440\u0430\u0432\u0430 \u043E\u0433\u043E\u043D\u044C, \u0444\u043E\u0440\u0441\u0430\u0436 \u0438 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C.":"\u041C\u044B\u0448\u044C \u0438\u043B\u0438 WASD: \u0440\u0443\u043B\u044C. \u041B\u041A\u041C \u0438\u043B\u0438 \u043F\u0440\u043E\u0431\u0435\u043B: \u043E\u0433\u043E\u043D\u044C. Shift \u0438\u043B\u0438 \u041F\u041A\u041C: \u0444\u043E\u0440\u0441\u0430\u0436. E: \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C. Esc: \u043F\u0430\u0443\u0437\u0430."+(Qp==="win"?" F11: \u043E\u043A\u043D\u043E.":"");var Kp=-1,jp=-1;function Wy(){if(q("hud").hidden)return;let i=Math.round(x.v*6);if(i!==jp&&(q("v").textContent=jp=i),q("sp").className=x.boosting?"boost":"",x.score!==Kp){q("score").textContent=Le(Kp=x.score);let s=x.goals[0];q("goal").textContent=s?(s[2]?"\u0434\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 ":s[0]+": \u0435\u0449\u0451 ")+Le(s[1]-x.score+1):x.score?"\u0442\u044B \u043B\u0438\u0434\u0435\u0440":"",q("goal").className=s?"":"gold"}let t=Uc();q("mul").textContent="\xD7"+t,q("mulI").style.transform=`scaleX(${t>=em?1:x.combo%Vu/Vu})`,q("cry").textContent=x.cry;let e=ps().sp[2];q("specB").style.setProperty("--k",(1-x.spCd/e)*100+"%"),q("specB").classList.toggle("ok",x.spCd<=0);for(let[s,r]of[["bub","pS"],["triple","pT"],["slow","pW"]]){let o=q(r);o.hidden===x[s]>0&&(o.hidden=!(x[s]>0)),x[s]>0&&o.style.setProperty("--w",x[s]/{bub:20,triple:9,slow:6}[s]*100+"%")}q("ht").style.transform=`scaleX(${x.heat/100})`,q("ht").style.background=x.hot?"#ff4b36":x.heat>70?"#ff9a2e":"",q("htL").textContent=x.hot?"\u041F\u0443\u0448\u043A\u0438: \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432":"\u041D\u0430\u0433\u0440\u0435\u0432 \u043F\u0443\u0448\u0435\u043A",q("fireB").classList.toggle("hot",x.hot),q("hp").style.transform=`scaleX(${x.hp/Pe.hp})`,q("hp").style.background=x.hp<Pe.hp*.3?"#ff4b36":"",q("en").style.transform=`scaleX(${x.en/Pe.tank})`,q("hit").style.opacity=x.hurt;let n=q("ret");x.target&&_e.visible?(Ni(x.target,Pt).project(Nt),n.removeAttribute("hidden"),n.style.transform=`translate(${(Pt.x*.5+.5)*innerWidth}px,${(.5-Pt.y*.5)*innerHeight}px)`,n.setAttribute("class",x.lockT>=1?"lock":""),q("arc").style.strokeDashoffset=264*(1-x.lockT)):n.setAttribute("hidden","")}var Pc=0,Ec=0,Hu=0,wc=0;function Lc(i){if(requestAnimationFrame(Lc),window.__test)return;let t=Pc?(i-Pc)/1e3:1/60;Pc=i;let e=ye(t,.001,.05);if(!(x.mode==="pause"||x.mode==="over")&&(Tf(e),ve.q==="auto"&&t<.3&&(Ec+=t,Hu++,Ec>1.5))){let n=Hu/Ec;Ec=Hu=0,wc>0?wc--:n<48&&Ui>.5?(Ui=jt(.5,Ui*(n<32?.78:.88)),wc=1,Yo()):n>57&&Ui<1&&!Lc.up&&(Ui=me(1,Ui*1.08),wc=4,Yo(),Ui>=1&&(Lc.up=!0))}}function Tf(i){x.mode==="hangar"&&Mt.scene?Vy(i):Ny(i),wy(i),Wy()}vn.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),q("load").textContent="\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0441\u0438\u043B\u0430 \u0438\u0433\u0440\u0443. \u041E\u0442\u043A\u0440\u043E\u0439 \u0435\u0451 \u0437\u0430\u043D\u043E\u0432\u043E.",q("load").hidden=!1,q("load").style.opacity=1});Re.traverse(i=>{i.isMesh&&i.material.isMeshStandardMaterial&&(i.castShadow=i!==zo&&!us.getObjectById(i.id),i.receiveShadow=i!==zo,i.material===zc&&(i.castShadow=i.receiveShadow=!1))});window.__g={gar:Mt,SHIPS:pn,sects:Ys,chunks:el,tr:Fs,buf:$r,inTun:qc,foes0:Wn,fleet:us,stations:_f,setShip:df,drawHangar:ds,placeSect:Mm,cam:Nt,pows:nl,gates:tl,special:ia,mkCode:Lm,rdCode:Dm,setSector:i=>{x.sector=i,Sf(!0)},bolts:Xr,reds:ta,crys:Qo,I:Xe,P:ot,BOSS:no,openHangar:Nm,gameOver:Im,G:x,S:ve,FX:kn,tick:Tf,start:sa,toMenu:ra,renderer:vn,foes:Wn,haz:In,ship:_e,spawnFoe:$u,progress:Ef,reset:sl};Yo();ra();Tf(1/60);q("load").style.opacity=0;setTimeout(()=>{q("load").hidden=!0},500);requestAnimationFrame(Lc);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
