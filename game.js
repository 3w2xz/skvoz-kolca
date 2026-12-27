(()=>{var jm=0,Hf=1,Qm=2;var Kd=1,xu=2,Ri=3,ss=0,ln=1,En=2,is=0,xr=1,Hn=2,kf=3,Vf=4,e0=5,Rs=100,t0=101,n0=102,i0=103,s0=104,r0=200,o0=201,a0=202,c0=203,Zl=204,$l=205,l0=206,h0=207,u0=208,f0=209,d0=210,p0=211,m0=212,g0=213,x0=214,Jl=0,Kl=1,jl=2,Mr=3,Ql=4,eh=5,th=6,nh=7,jd=0,v0=1,_0=2,ui=0,y0=1,M0=2,b0=3,S0=4,E0=5,w0=6,T0=7;var Qd=300,br=301,Sr=302,ih=303,sh=304,vc=306,Er=1e3,Ps=1001,rh=1002,Pn=1003,A0=1004;var ua=1005;var _n=1006,fl=1007;var Ii=1008;var Di=1009,ep=1010,tp=1011,So=1012,vu=1013,Ui=1014,hi=1015,Fs=1016,_u=1017,yu=1018,wr=1020,np=35902,ip=1021,sp=1022,ei=1023,rp=1024,op=1025,vr=1026,Tr=1027,Lo=1028,Mu=1029,ap=1030,bu=1031;var Su=1033,za=33776,Ha=33777,ka=33778,Va=33779,oh=35840,ah=35841,ch=35842,lh=35843,hh=36196,uh=37492,fh=37496,dh=37808,ph=37809,mh=37810,gh=37811,xh=37812,vh=37813,_h=37814,yh=37815,Mh=37816,bh=37817,Sh=37818,Eh=37819,wh=37820,Th=37821,Ga=36492,Ah=36494,Rh=36495,cp=36283,Ch=36284,Ih=36285,Ph=36286;var Wa=2300,Lh=2301,dl=2302,Gf=2400,Wf=2401,Xf=2402;var R0=3200,C0=3201;var lp=0,I0=1,ns="",zn="srgb",zr="srgb-linear",_c="linear",_t="srgb";var tr=7680;var qf=519,P0=512,L0=513,D0=514,hp=515,U0=516,N0=517,F0=518,O0=519,Yf=35044,Eu=35048;var Zf="300 es",Pi=2e3,Xa=2001,rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pl=Math.PI/180,qa=180/Math.PI;function Do(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function an(n,e,t){return Math.max(e,Math.min(t,n))}function B0(n,e){return(n%e+e)%e}function ml(n,e,t){return(1-t)*n+t*e}function co(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Sn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var he=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(an(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],m=i[2],d=i[5],_=i[8],g=s[0],p=s[3],f=s[6],y=s[1],b=s[4],M=s[7],I=s[2],A=s[5],R=s[8];return r[0]=o*g+a*y+c*I,r[3]=o*p+a*b+c*A,r[6]=o*f+a*M+c*R,r[1]=l*g+h*y+u*I,r[4]=l*p+h*b+u*A,r[7]=l*f+h*M+u*R,r[2]=m*g+d*y+_*I,r[5]=m*p+d*b+_*A,r[8]=m*f+d*M+_*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,m=a*c-h*r,d=l*r-o*c,_=t*u+i*m+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=u*g,e[1]=(s*l-h*i)*g,e[2]=(a*i-s*o)*g,e[3]=m*g,e[4]=(h*t-s*c)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(i*c-l*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gl.makeScale(e,t)),this}rotate(e){return this.premultiply(gl.makeRotation(-e)),this}translate(e,t){return this.premultiply(gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gl=new Xe;function up(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function z0(){let n=Ya("canvas");return n.style.display="block",n}var $f={};function vo(n){n in $f||($f[n]=!0,console.warn(n))}function H0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function k0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function V0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var at={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(n.r=Li(n.r),n.g=Li(n.g),n.b=Li(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(n.r=_r(n.r),n.g=_r(n.g),n.b=_r(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ns?_c:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Jf=[.64,.33,.3,.6,.15,.06],Kf=[.2126,.7152,.0722],jf=[.3127,.329],Qf=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[zr]:{primaries:Jf,whitePoint:jf,transfer:_c,toXYZ:Qf,fromXYZ:ed,luminanceCoefficients:Kf,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:Jf,whitePoint:jf,transfer:_t,toXYZ:Qf,fromXYZ:ed,luminanceCoefficients:Kf,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}});var nr,Dh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{nr===void 0&&(nr=Ya("canvas")),nr.width=e.width,nr.height=e.height;let i=nr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ya("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Li(t[i]/255)*255):t[i]=Li(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},G0=0,Za=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Do(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xl(s[o].image)):r.push(xl(s[o]))}else r=xl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function xl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var W0=0,Ln=class n extends rs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ps,s=Ps,r=_n,o=Ii,a=ei,c=Di,l=n.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Do(),this.name="",this.source=new Za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Er:e.x=e.x-Math.floor(e.x);break;case Ps:e.x=e.x<0?0:1;break;case rh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Er:e.y=e.y-Math.floor(e.y);break;case Ps:e.y=e.y<0?0:1;break;case rh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Qd;Ln.DEFAULT_ANISOTROPY=1;var yt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],m=c[1],d=c[5],_=c[9],g=c[2],p=c[6],f=c[10];if(Math.abs(h-m)<.01&&Math.abs(u-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+g)<.1&&Math.abs(_+p)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,M=(d+1)/2,I=(f+1)/2,A=(h+m)/4,R=(u+g)/4,C=(_+p)/4;return b>M&&b>I?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=A/i,r=R/i):M>I?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=C/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=R/r,s=C/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-_)*(p-_)+(u-g)*(u-g)+(m-h)*(m-h));return Math.abs(y)<.001&&(y=1),this.x=(p-_)/y,this.y=(u-g)/y,this.z=(m-h)/y,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uh=class extends rs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ln(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Za(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Uh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},$a=class extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],m=r[o+0],d=r[o+1],_=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=m,e[t+1]=d,e[t+2]=_,e[t+3]=g;return}if(u!==g||c!==m||l!==d||h!==_){let p=1-a,f=c*m+l*d+h*_+u*g,y=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let I=Math.sqrt(b),A=Math.atan2(I,f*y);p=Math.sin(p*A)/I,a=Math.sin(a*A)/I}let M=a*y;if(c=c*p+m*M,l=l*p+d*M,h=h*p+_*M,u=u*p+g*M,p===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],m=r[o+1],d=r[o+2],_=r[o+3];return e[t]=a*_+h*u+c*d-l*m,e[t+1]=c*_+h*m+l*u-a*d,e[t+2]=l*_+h*d+a*m-c*u,e[t+3]=h*_-a*u-c*m-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),m=c(i/2),d=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=m*h*u+l*d*_,this._y=l*d*u-m*h*_,this._z=l*h*_+m*d*u,this._w=l*h*u-m*d*_;break;case"YXZ":this._x=m*h*u+l*d*_,this._y=l*d*u-m*h*_,this._z=l*h*_-m*d*u,this._w=l*h*u+m*d*_;break;case"ZXY":this._x=m*h*u-l*d*_,this._y=l*d*u+m*h*_,this._z=l*h*_+m*d*u,this._w=l*h*u-m*d*_;break;case"ZYX":this._x=m*h*u-l*d*_,this._y=l*d*u+m*h*_,this._z=l*h*_-m*d*u,this._w=l*h*u+m*d*_;break;case"YZX":this._x=m*h*u+l*d*_,this._y=l*d*u+m*h*_,this._z=l*h*_-m*d*u,this._w=l*h*u-m*d*_;break;case"XZY":this._x=m*h*u-l*d*_,this._y=l*d*u-m*h*_,this._z=l*h*_+m*d*u,this._w=l*h*u+m*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],m=i+a+u;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,m=Math.sin(t*h)/l;return this._w=o*u+this._w*m,this._x=i*u+this._x*m,this._y=s*u+this._y*m,this._z=r*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vl.copy(this).projectOnVector(e),this.sub(vl)}reflect(e){return this.sub(vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(an(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new L,td=new fi,Ni=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lo),da.subVectors(this.max,lo),ir.subVectors(e.a,lo),sr.subVectors(e.b,lo),rr.subVectors(e.c,lo),Ji.subVectors(sr,ir),Ki.subVectors(rr,sr),Ms.subVectors(ir,rr);let t=[0,-Ji.z,Ji.y,0,-Ki.z,Ki.y,0,-Ms.z,Ms.y,Ji.z,0,-Ji.x,Ki.z,0,-Ki.x,Ms.z,0,-Ms.x,-Ji.y,Ji.x,0,-Ki.y,Ki.x,0,-Ms.y,Ms.x,0];return!_l(t,ir,sr,rr,da)||(t=[1,0,0,0,1,0,0,0,1],!_l(t,ir,sr,rr,da))?!1:(pa.crossVectors(Ji,Ki),t=[pa.x,pa.y,pa.z],_l(t,ir,sr,rr,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Si=[new L,new L,new L,new L,new L,new L,new L,new L],Kn=new L,fa=new Ni,ir=new L,sr=new L,rr=new L,Ji=new L,Ki=new L,Ms=new L,lo=new L,da=new L,pa=new L,bs=new L;function _l(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){bs.fromArray(n,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),c=e.dot(bs),l=t.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var X0=new Ni,ho=new L,yl=new L,Fi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):X0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ho,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(yl)),this.expandByPoint(ho.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ei=new L,Ml=new L,ma=new L,ji=new L,bl=new L,ga=new L,Sl=new L,wo=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ml.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ji.copy(this.origin).sub(Ml);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ma),a=ji.dot(this.direction),c=-ji.dot(ma),l=ji.lengthSq(),h=Math.abs(1-o*o),u,m,d,_;if(h>0)if(u=o*c-a,m=o*a-c,_=r*h,u>=0)if(m>=-_)if(m<=_){let g=1/h;u*=g,m*=g,d=u*(u+o*m+2*a)+m*(o*u+m+2*c)+l}else m=r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*c)+l;else m=-r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*c)+l;else m<=-_?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+m*(m+2*c)+l):m<=_?(u=0,m=Math.min(Math.max(-r,-c),r),d=m*(m+2*c)+l):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+m*(m+2*c)+l);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ml).addScaledVector(ma,m),d}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return l>=0?(i=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(i=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),h>=0?(r=(e.min.y-m.y)*h,o=(e.max.y-m.y)*h):(r=(e.max.y-m.y)*h,o=(e.min.y-m.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-m.z)*u,c=(e.max.z-m.z)*u):(a=(e.max.z-m.z)*u,c=(e.min.z-m.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,s,r){bl.subVectors(t,e),ga.subVectors(i,e),Sl.crossVectors(bl,ga);let o=this.direction.dot(Sl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ji.subVectors(this.origin,e);let c=a*this.direction.dot(ga.crossVectors(ji,ga));if(c<0)return null;let l=a*this.direction.dot(bl.cross(ji));if(l<0||c+l>o)return null;let h=-a*ji.dot(Sl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,m,d,_,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,m,d,_,g,p)}set(e,t,i,s,r,o,a,c,l,h,u,m,d,_,g,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=m,f[3]=d,f[7]=_,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let m=o*h,d=o*u,_=a*h,g=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+_*l,t[5]=m-g*l,t[9]=-a*c,t[2]=g-m*l,t[6]=_+d*l,t[10]=o*c}else if(e.order==="YXZ"){let m=c*h,d=c*u,_=l*h,g=l*u;t[0]=m+g*a,t[4]=_*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-_,t[6]=g+m*a,t[10]=o*c}else if(e.order==="ZXY"){let m=c*h,d=c*u,_=l*h,g=l*u;t[0]=m-g*a,t[4]=-o*u,t[8]=_+d*a,t[1]=d+_*a,t[5]=o*h,t[9]=g-m*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let m=o*h,d=o*u,_=a*h,g=a*u;t[0]=c*h,t[4]=_*l-d,t[8]=m*l+g,t[1]=c*u,t[5]=g*l+m,t[9]=d*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let m=o*c,d=o*l,_=a*c,g=a*l;t[0]=c*h,t[4]=g-m*u,t[8]=_*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+_,t[10]=m-g*u}else if(e.order==="XZY"){let m=o*c,d=o*l,_=a*c,g=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=m*u+g,t[5]=o*h,t[9]=d*u-_,t[2]=_*u-d,t[6]=a*h,t[10]=g*u+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(q0,e,Y0)}lookAt(e,t,i){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Qi.crossVectors(i,Cn),Qi.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Qi.crossVectors(i,Cn)),Qi.normalize(),xa.crossVectors(Cn,Qi),s[0]=Qi.x,s[4]=xa.x,s[8]=Cn.x,s[1]=Qi.y,s[5]=xa.y,s[9]=Cn.y,s[2]=Qi.z,s[6]=xa.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],m=i[9],d=i[13],_=i[2],g=i[6],p=i[10],f=i[14],y=i[3],b=i[7],M=i[11],I=i[15],A=s[0],R=s[4],C=s[8],E=s[12],S=s[1],D=s[5],H=s[9],v=s[13],U=s[2],G=s[6],k=s[10],K=s[14],B=s[3],ie=s[7],le=s[11],ve=s[15];return r[0]=o*A+a*S+c*U+l*B,r[4]=o*R+a*D+c*G+l*ie,r[8]=o*C+a*H+c*k+l*le,r[12]=o*E+a*v+c*K+l*ve,r[1]=h*A+u*S+m*U+d*B,r[5]=h*R+u*D+m*G+d*ie,r[9]=h*C+u*H+m*k+d*le,r[13]=h*E+u*v+m*K+d*ve,r[2]=_*A+g*S+p*U+f*B,r[6]=_*R+g*D+p*G+f*ie,r[10]=_*C+g*H+p*k+f*le,r[14]=_*E+g*v+p*K+f*ve,r[3]=y*A+b*S+M*U+I*B,r[7]=y*R+b*D+M*G+I*ie,r[11]=y*C+b*H+M*k+I*le,r[15]=y*E+b*v+M*K+I*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],m=e[10],d=e[14],_=e[3],g=e[7],p=e[11],f=e[15];return _*(+r*c*u-s*l*u-r*a*m+i*l*m+s*a*d-i*c*d)+g*(+t*c*d-t*l*m+r*o*m-s*o*d+s*l*h-r*c*h)+p*(+t*l*u-t*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+f*(-s*a*h-t*c*u+t*a*m+s*o*u-i*o*m+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],m=e[10],d=e[11],_=e[12],g=e[13],p=e[14],f=e[15],y=u*p*l-g*m*l+g*c*d-a*p*d-u*c*f+a*m*f,b=_*m*l-h*p*l-_*c*d+o*p*d+h*c*f-o*m*f,M=h*g*l-_*u*l+_*a*d-o*g*d-h*a*f+o*u*f,I=_*u*c-h*g*c-_*a*m+o*g*m+h*a*p-o*u*p,A=t*y+i*b+s*M+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=y*R,e[1]=(g*m*r-u*p*r-g*s*d+i*p*d+u*s*f-i*m*f)*R,e[2]=(a*p*r-g*c*r+g*s*l-i*p*l-a*s*f+i*c*f)*R,e[3]=(u*c*r-a*m*r-u*s*l+i*m*l+a*s*d-i*c*d)*R,e[4]=b*R,e[5]=(h*p*r-_*m*r+_*s*d-t*p*d-h*s*f+t*m*f)*R,e[6]=(_*c*r-o*p*r-_*s*l+t*p*l+o*s*f-t*c*f)*R,e[7]=(o*m*r-h*c*r+h*s*l-t*m*l-o*s*d+t*c*d)*R,e[8]=M*R,e[9]=(_*u*r-h*g*r-_*i*d+t*g*d+h*i*f-t*u*f)*R,e[10]=(o*g*r-_*a*r+_*i*l-t*g*l-o*i*f+t*a*f)*R,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*d-t*a*d)*R,e[12]=I*R,e[13]=(h*g*s-_*u*s+_*i*m-t*g*m-h*i*p+t*u*p)*R,e[14]=(_*a*s-o*g*s-_*i*c+t*g*c+o*i*p-t*a*p)*R,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*m+t*a*m)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,m=r*l,d=r*h,_=r*u,g=o*h,p=o*u,f=a*u,y=c*l,b=c*h,M=c*u,I=i.x,A=i.y,R=i.z;return s[0]=(1-(g+f))*I,s[1]=(d+M)*I,s[2]=(_-b)*I,s[3]=0,s[4]=(d-M)*A,s[5]=(1-(m+f))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(_+b)*R,s[9]=(p-y)*R,s[10]=(1-(m+g))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jn.copy(this);let l=1/r,h=1/o,u=1/a;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,t.setFromRotationMatrix(jn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Pi){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),m=(i+s)/(i-s),d,_;if(a===Pi)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Xa)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Pi){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(o-r),m=(t+e)*l,d=(i+s)*h,_,g;if(a===Pi)_=(o+r)*u,g=-2*u;else if(a===Xa)_=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},or=new L,jn=new Ke,q0=new L(0,0,0),Y0=new L(1,1,1),Qi=new L,xa=new L,Cn=new L,nd=new Ke,id=new fi,di=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],m=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return id.setFromEuler(this),this.setFromQuaternion(id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Z0=0,sd=new L,ar=new fi,wi=new Ke,va=new L,uo=new L,$0=new L,J0=new fi,rd=new L(1,0,0),od=new L(0,1,0),ad=new L(0,0,1),cd={type:"added"},K0={type:"removed"},cr={type:"childadded",child:null},El={type:"childremoved",child:null},Yt=class n extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Do(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new di,i=new fi,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Xe}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(rd,e)}rotateY(e){return this.rotateOnAxis(od,e)}rotateZ(e){return this.rotateOnAxis(ad,e)}translateOnAxis(e,t){return sd.copy(e).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rd,e)}translateY(e){return this.translateOnAxis(od,e)}translateZ(e){return this.translateOnAxis(ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?va.copy(e):va.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(uo,va,this.up):wi.lookAt(va,uo,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(wi),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cd),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(K0),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cd),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,$0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,J0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),m=o(e.skeletons),d=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),m.length>0&&(i.skeletons=m),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Yt.DEFAULT_UP=new L(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new L,Ti=new L,wl=new L,Ai=new L,lr=new L,hr=new L,ld=new L,Tl=new L,Al=new L,Rl=new L,Cl=new yt,Il=new yt,Pl=new yt,Cs=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Qn.subVectors(s,t),Ti.subVectors(i,t),wl.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Ti),c=Qn.dot(wl),l=Ti.dot(Ti),h=Ti.dot(wl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,d=(l*c-a*h)*m,_=(o*h-a*c)*m;return r.set(1-d-_,_,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(o,Ai.y),c.addScaledVector(a,Ai.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Cl.setScalar(0),Il.setScalar(0),Pl.setScalar(0),Cl.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,i),Pl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Cl,r.x),o.addScaledVector(Il,r.y),o.addScaledVector(Pl,r.z),o}static isFrontFacing(e,t,i,s){return Qn.subVectors(i,t),Ti.subVectors(e,t),Qn.cross(Ti).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Qn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,i),hr.subVectors(r,i),Tl.subVectors(e,i);let c=lr.dot(Tl),l=hr.dot(Tl);if(c<=0&&l<=0)return t.copy(i);Al.subVectors(e,s);let h=lr.dot(Al),u=hr.dot(Al);if(h>=0&&u<=h)return t.copy(s);let m=c*u-h*l;if(m<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(lr,o);Rl.subVectors(e,r);let d=lr.dot(Rl),_=hr.dot(Rl);if(_>=0&&d<=_)return t.copy(r);let g=d*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(i).addScaledVector(hr,a);let p=h*_-d*u;if(p<=0&&u-h>=0&&d-_>=0)return ld.subVectors(r,s),a=(u-h)/(u-h+(d-_)),t.copy(s).addScaledVector(ld,a);let f=1/(p+g+m);return o=g*f,a=m*f,t.copy(i).addScaledVector(lr,o).addScaledVector(hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Ll(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=B0(e,1),t=an(t,0,1),i=an(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ll(o,r,e+1/3),this.g=Ll(o,r,e),this.b=Ll(o,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=zn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zn){let i=fp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return at.fromWorkingColorSpace(dn.copy(this),e),Math.round(an(dn.r*255,0,255))*65536+Math.round(an(dn.g*255,0,255))*256+Math.round(an(dn.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(dn.copy(this),t);let i=dn.r,s=dn.g,r=dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=zn){at.fromWorkingColorSpace(dn.copy(this),e);let t=dn.r,i=dn.g,s=dn.b;return e!==zn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(_a);let i=ml(es.h,_a.h,t),s=ml(es.s,_a.s,t),r=ml(es.l,_a.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new xe;xe.NAMES=fp;var j0=0,Oi=class extends rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Do(),this.name="",this.blending=xr,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=$l,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(i.blending=this.blending),this.side!==ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zl&&(i.blendSrc=this.blendSrc),this.blendDst!==$l&&(i.blendDst=this.blendDst),this.blendEquation!==Rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},hn=class extends Oi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=jd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $t=new L,ya=new he,Lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yf,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=co(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Sn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=co(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=co(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=co(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=co(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yf&&(e.usage=this.usage),e}};var Ka=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ja=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Oe=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Q0=0,Bn=new Ke,Dl=new Yt,ur=new L,In=new Ni,fo=new Ni,nn=new L,lt=class n extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Do(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(up(e)?ja:Ka)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return Dl.lookAt(e),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(In.min,fo.min),In.expandByPoint(nn),nn.addVectors(In.max,fo.max),In.expandByPoint(nn)):(In.expandByPoint(fo.min),In.expandByPoint(fo.max))}In.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)nn.fromBufferAttribute(a,l),c&&(ur.fromBufferAttribute(e,l),nn.add(ur)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new L,c[C]=new L;let l=new L,h=new L,u=new L,m=new he,d=new he,_=new he,g=new L,p=new L;function f(C,E,S){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,S),m.fromBufferAttribute(r,C),d.fromBufferAttribute(r,E),_.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(m),_.sub(m);let D=1/(d.x*_.y-_.x*d.y);isFinite(D)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(D),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(D),a[C].add(g),a[E].add(g),a[S].add(g),c[C].add(p),c[E].add(p),c[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,E=y.length;C<E;++C){let S=y[C],D=S.start,H=S.count;for(let v=D,U=D+H;v<U;v+=3)f(e.getX(v+0),e.getX(v+1),e.getX(v+2))}let b=new L,M=new L,I=new L,A=new L;function R(C){I.fromBufferAttribute(s,C),A.copy(I);let E=a[C];b.copy(E),b.sub(I.multiplyScalar(I.dot(E))).normalize(),M.crossVectors(A,E);let D=M.dot(c[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,D)}for(let C=0,E=y.length;C<E;++C){let S=y[C],D=S.start,H=S.count;for(let v=D,U=D+H;v<U;v+=3)R(e.getX(v+0)),R(e.getX(v+1)),R(e.getX(v+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,d=i.count;m<d;m++)i.setXYZ(m,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let m=0,d=e.count;m<d;m+=3){let _=e.getX(m+0),g=e.getX(m+1),p=e.getX(m+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let m=0,d=t.count;m<d;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(m+0,h.x,h.y,h.z),i.setXYZ(m+1,h.x,h.y,h.z),i.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,m=new l.constructor(c.length*h),d=0,_=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let f=0;f<h;f++)m[_++]=l[d++]}return new Lt(m,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let m=l[h],d=e(m,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,m=l.length;u<m;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let m=0,d=u.length;m<d;m++)h.push(u[m].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hd=new Ke,Ss=new wo,Ma=new Fi,ud=new L,ba=new L,Sa=new L,Ea=new L,Ul=new L,wa=new L,fd=new L,Ta=new L,Re=class extends Yt{constructor(e=new lt,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){wa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ul.fromBufferAttribute(u,e),o?wa.addScaledVector(Ul,h):wa.addScaledVector(Ul.sub(t),h))}t.add(wa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(Ma.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Ma,ud)===null||Ss.origin.distanceToSquared(ud)>(e.far-e.near)**2))&&(hd.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(hd),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=m.length;_<g;_++){let p=m[_],f=o[p.materialIndex],y=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,I=b;M<I;M+=3){let A=a.getX(M),R=a.getX(M+1),C=a.getX(M+2);s=Aa(this,f,e,i,l,h,u,A,R,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=_,f=g;p<f;p+=3){let y=a.getX(p),b=a.getX(p+1),M=a.getX(p+2);s=Aa(this,o,e,i,l,h,u,y,b,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=m.length;_<g;_++){let p=m[_],f=o[p.materialIndex],y=Math.max(p.start,d.start),b=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,I=b;M<I;M+=3){let A=M,R=M+1,C=M+2;s=Aa(this,f,e,i,l,h,u,A,R,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=_,f=g;p<f;p+=3){let y=p,b=p+1,M=p+2;s=Aa(this,o,e,i,l,h,u,y,b,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function eg(n,e,t,i,s,r,o,a){let c;if(e.side===ln?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ss,a),c===null)return null;Ta.copy(a),Ta.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ta);return l<t.near||l>t.far?null:{distance:l,point:Ta.clone(),object:n}}function Aa(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,ba),n.getVertexPosition(c,Sa),n.getVertexPosition(l,Ea);let h=eg(n,e,t,i,ba,Sa,Ea,fd);if(h){let u=new L;Cs.getBarycoord(fd,ba,Sa,Ea,u),s&&(h.uv=Cs.getInterpolatedAttribute(s,a,c,l,u,new he)),r&&(h.uv1=Cs.getInterpolatedAttribute(r,a,c,l,u,new he)),o&&(h.normal=Cs.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new L,materialIndex:0};Cs.getNormal(ba,Sa,Ea,m.normal),h.face=m,h.barycoord=u}return h}var mn=class n extends lt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],m=0,d=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(u,2));function _(g,p,f,y,b,M,I,A,R,C,E){let S=M/R,D=I/C,H=M/2,v=I/2,U=A/2,G=R+1,k=C+1,K=0,B=0,ie=new L;for(let le=0;le<k;le++){let ve=le*D-v;for(let ze=0;ze<G;ze++){let xt=ze*S-H;ie[g]=xt*y,ie[p]=ve*b,ie[f]=U,l.push(ie.x,ie.y,ie.z),ie[g]=0,ie[p]=0,ie[f]=A>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(ze/R),u.push(1-le/C),K+=1}}for(let le=0;le<C;le++)for(let ve=0;ve<R;ve++){let ze=m+ve+G*le,xt=m+ve+G*(le+1),$=m+(ve+1)+G*(le+1),se=m+(ve+1)+G*le;c.push(ze,xt,se),c.push(xt,$,se),B+=6}a.addGroup(d,B,E),d+=B,m+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function vn(n){let e={};for(let t=0;t<n.length;t++){let i=Ar(n[t]);for(let s in i)e[s]=i[s]}return e}function tg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var ng={clone:Ar,merge:vn},ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Oi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ig,this.fragmentShader=sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Qa=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new L,dd=new he,pd=new he,cn=class extends Qa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,dd,pd),t.subVectors(pd,dd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fr=-90,dr=1,Nh=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(fr,dr,e,t);s.layers=this.layers,this.add(s);let r=new cn(fr,dr,e,t);r.layers=this.layers,this.add(r);let o=new cn(fr,dr,e,t);o.layers=this.layers,this.add(o);let a=new cn(fr,dr,e,t);a.layers=this.layers,this.add(a);let c=new cn(fr,dr,e,t);c.layers=this.layers,this.add(c);let l=new cn(fr,dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,m,d),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},ec=class extends Ln{constructor(e,t,i,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:br,super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fh=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ec(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:is});r.uniforms.tEquirect.value=t;let o=new Re(s,r),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=_n),new Nh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Nl=new L,rg=new L,og=new Xe,Ci=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Nl.subVectors(i,t).cross(rg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Nl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||og.getNormalMatrix(e),s=this.coplanarPoint(Nl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new Fi,Ra=new L,To=class{constructor(e=new Ci,t=new Ci,i=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],m=s[7],d=s[8],_=s[9],g=s[10],p=s[11],f=s[12],y=s[13],b=s[14],M=s[15];if(i[0].setComponents(c-r,m-l,p-d,M-f).normalize(),i[1].setComponents(c+r,m+l,p+d,M+f).normalize(),i[2].setComponents(c+o,m+h,p+_,M+y).normalize(),i[3].setComponents(c-o,m-h,p-_,M-y).normalize(),i[4].setComponents(c-a,m-u,p-g,M-b).normalize(),t===Pi)i[5].setComponents(c+a,m+u,p+g,M+b).normalize();else if(t===Xa)i[5].setComponents(a,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ra.x=s.normal.x>0?e.max.x:e.min.x,Ra.y=s.normal.y>0?e.max.y:e.min.y,Ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ag(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,_)=>d.start-_.start);let m=0;for(let d=1;d<u.length;d++){let _=u[m],g=u[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++m,u[m]=g)}u.length=m+1;for(let d=0,_=u.length;d<_;d++){let g=u[d];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Rr=class n extends lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,m=t/c,d=[],_=[],g=[],p=[];for(let f=0;f<h;f++){let y=f*m-o;for(let b=0;b<l;b++){let M=b*u-r;_.push(M,-y,0),g.push(0,0,1),p.push(b/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<a;y++){let b=y+l*f,M=y+l*(f+1),I=y+1+l*(f+1),A=y+1+l*f;d.push(b,M,A),d.push(M,I,A)}this.setIndex(d),this.setAttribute("position",new Oe(_,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rx=`PhysicalMaterial material;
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
#endif`,ox=`struct PhysicalMaterial {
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
}`,ax=`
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ux=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xx=`#if defined( USE_POINTS_UV )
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
#endif`,vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ix=`#ifdef USE_NORMALMAP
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
#endif`,Px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qx=`float getShadowMask() {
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
}`,Yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,$x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,Kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c1=`uniform sampler2D t2D;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`uniform float scale;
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
}`,y1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,b1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,E1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,T1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,R1=`#define NORMAL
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
}`,C1=`#define PHONG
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
}`,I1=`#define PHONG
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
}`,P1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,U1=`#define TOON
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
}`,N1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,B1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,H1=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:cg,alphahash_pars_fragment:lg,alphamap_fragment:hg,alphamap_pars_fragment:ug,alphatest_fragment:fg,alphatest_pars_fragment:dg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:xg,begin_vertex:vg,beginnormal_vertex:_g,bsdfs:yg,iridescence_fragment:Mg,bumpmap_pars_fragment:bg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:Eg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Tg,color_fragment:Ag,color_pars_fragment:Rg,color_pars_vertex:Cg,color_vertex:Ig,common:Pg,cube_uv_reflection_fragment:Lg,defaultnormal_vertex:Dg,displacementmap_pars_vertex:Ug,displacementmap_vertex:Ng,emissivemap_fragment:Fg,emissivemap_pars_fragment:Og,colorspace_fragment:Bg,colorspace_pars_fragment:zg,envmap_fragment:Hg,envmap_common_pars_fragment:kg,envmap_pars_fragment:Vg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:ex,envmap_vertex:Wg,fog_vertex:Xg,fog_pars_vertex:qg,fog_fragment:Yg,fog_pars_fragment:Zg,gradientmap_pars_fragment:$g,lightmap_pars_fragment:Jg,lights_lambert_fragment:Kg,lights_lambert_pars_fragment:jg,lights_pars_begin:Qg,lights_toon_fragment:tx,lights_toon_pars_fragment:nx,lights_phong_fragment:ix,lights_phong_pars_fragment:sx,lights_physical_fragment:rx,lights_physical_pars_fragment:ox,lights_fragment_begin:ax,lights_fragment_maps:cx,lights_fragment_end:lx,logdepthbuf_fragment:hx,logdepthbuf_pars_fragment:ux,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:dx,map_fragment:px,map_pars_fragment:mx,map_particle_fragment:gx,map_particle_pars_fragment:xx,metalnessmap_fragment:vx,metalnessmap_pars_fragment:_x,morphinstance_vertex:yx,morphcolor_vertex:Mx,morphnormal_vertex:bx,morphtarget_pars_vertex:Sx,morphtarget_vertex:Ex,normal_fragment_begin:wx,normal_fragment_maps:Tx,normal_pars_fragment:Ax,normal_pars_vertex:Rx,normal_vertex:Cx,normalmap_pars_fragment:Ix,clearcoat_normal_fragment_begin:Px,clearcoat_normal_fragment_maps:Lx,clearcoat_pars_fragment:Dx,iridescence_pars_fragment:Ux,opaque_fragment:Nx,packing:Fx,premultiplied_alpha_fragment:Ox,project_vertex:Bx,dithering_fragment:zx,dithering_pars_fragment:Hx,roughnessmap_fragment:kx,roughnessmap_pars_fragment:Vx,shadowmap_pars_fragment:Gx,shadowmap_pars_vertex:Wx,shadowmap_vertex:Xx,shadowmask_pars_fragment:qx,skinbase_vertex:Yx,skinning_pars_vertex:Zx,skinning_vertex:$x,skinnormal_vertex:Jx,specularmap_fragment:Kx,specularmap_pars_fragment:jx,tonemapping_fragment:Qx,tonemapping_pars_fragment:e1,transmission_fragment:t1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:r1,worldpos_vertex:o1,background_vert:a1,background_frag:c1,backgroundCube_vert:l1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:f1,depth_vert:d1,depth_frag:p1,distanceRGBA_vert:m1,distanceRGBA_frag:g1,equirect_vert:x1,equirect_frag:v1,linedashed_vert:_1,linedashed_frag:y1,meshbasic_vert:M1,meshbasic_frag:b1,meshlambert_vert:S1,meshlambert_frag:E1,meshmatcap_vert:w1,meshmatcap_frag:T1,meshnormal_vert:A1,meshnormal_frag:R1,meshphong_vert:C1,meshphong_frag:I1,meshphysical_vert:P1,meshphysical_frag:L1,meshtoon_vert:D1,meshtoon_frag:U1,points_vert:N1,points_frag:F1,shadow_vert:O1,shadow_frag:B1,sprite_vert:z1,sprite_frag:H1},ce={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},li={basic:{uniforms:vn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:vn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new xe(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:vn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:vn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:vn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new xe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:vn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:vn([ce.points,ce.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:vn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:vn([ce.common,ce.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:vn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:vn([ce.sprite,ce.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:vn([ce.common,ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:vn([ce.lights,ce.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};li.physical={uniforms:vn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Ca={r:0,b:0,g:0},ws=new di,k1=new Ke;function V1(n,e,t,i,s,r,o){let a=new xe(0),c=r===!0?0:1,l,h,u=null,m=0,d=null;function _(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function g(y){let b=!1,M=_(y);M===null?f(a,c):M&&M.isColor&&(f(M,1),b=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,b){let M=_(b);M&&(M.isCubeTexture||M.mapping===vc)?(h===void 0&&(h=new Re(new mn(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Ar(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ws.copy(b.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(k1.makeRotationFromEuler(ws)),h.material.toneMapped=at.getTransfer(M.colorSpace)!==_t,(u!==M||m!==M.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,m=M.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Re(new Rr(2,2),new Gt({name:"BackgroundMaterial",uniforms:Ar(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=at.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||m!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,m=M.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,b){y.getRGB(Ca,dp(n)),i.buffers.color.setClear(Ca.r,Ca.g,Ca.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),c=b,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:g,addToRenderList:p}}function G1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(S,D,H,v,U){let G=!1,k=u(v,H,D);r!==k&&(r=k,l(r.object)),G=d(S,v,H,U),G&&_(S,v,H,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(S,D,H,v),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,D,H){let v=H.wireframe===!0,U=i[S.id];U===void 0&&(U={},i[S.id]=U);let G=U[D.id];G===void 0&&(G={},U[D.id]=G);let k=G[v];return k===void 0&&(k=m(c()),G[v]=k),k}function m(S){let D=[],H=[],v=[];for(let U=0;U<t;U++)D[U]=0,H[U]=0,v[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:v,object:S,attributes:{},index:null}}function d(S,D,H,v){let U=r.attributes,G=D.attributes,k=0,K=H.getAttributes();for(let B in K)if(K[B].location>=0){let le=U[B],ve=G[B];if(ve===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(ve=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(ve=S.instanceColor)),le===void 0||le.attribute!==ve||ve&&le.data!==ve.data)return!0;k++}return r.attributesNum!==k||r.index!==v}function _(S,D,H,v){let U={},G=D.attributes,k=0,K=H.getAttributes();for(let B in K)if(K[B].location>=0){let le=G[B];le===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(le=S.instanceColor));let ve={};ve.attribute=le,le&&le.data&&(ve.data=le.data),U[B]=ve,k++}r.attributes=U,r.attributesNum=k,r.index=v}function g(){let S=r.newAttributes;for(let D=0,H=S.length;D<H;D++)S[D]=0}function p(S){f(S,0)}function f(S,D){let H=r.newAttributes,v=r.enabledAttributes,U=r.attributeDivisors;H[S]=1,v[S]===0&&(n.enableVertexAttribArray(S),v[S]=1),U[S]!==D&&(n.vertexAttribDivisor(S,D),U[S]=D)}function y(){let S=r.newAttributes,D=r.enabledAttributes;for(let H=0,v=D.length;H<v;H++)D[H]!==S[H]&&(n.disableVertexAttribArray(H),D[H]=0)}function b(S,D,H,v,U,G,k){k===!0?n.vertexAttribIPointer(S,D,H,U,G):n.vertexAttribPointer(S,D,H,v,U,G)}function M(S,D,H,v){g();let U=v.attributes,G=H.getAttributes(),k=D.defaultAttributeValues;for(let K in G){let B=G[K];if(B.location>=0){let ie=U[K];if(ie===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor)),ie!==void 0){let le=ie.normalized,ve=ie.itemSize,ze=e.get(ie);if(ze===void 0)continue;let xt=ze.buffer,$=ze.type,se=ze.bytesPerElement,Ee=$===n.INT||$===n.UNSIGNED_INT||ie.gpuType===vu;if(ie.isInterleavedBufferAttribute){let fe=ie.data,Fe=fe.stride,ke=ie.offset;if(fe.isInstancedInterleavedBuffer){for(let Je=0;Je<B.locationSize;Je++)f(B.location+Je,fe.meshPerAttribute);S.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Je=0;Je<B.locationSize;Je++)p(B.location+Je);n.bindBuffer(n.ARRAY_BUFFER,xt);for(let Je=0;Je<B.locationSize;Je++)b(B.location+Je,ve/B.locationSize,$,le,Fe*se,(ke+ve/B.locationSize*Je)*se,Ee)}else{if(ie.isInstancedBufferAttribute){for(let fe=0;fe<B.locationSize;fe++)f(B.location+fe,ie.meshPerAttribute);S.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let fe=0;fe<B.locationSize;fe++)p(B.location+fe);n.bindBuffer(n.ARRAY_BUFFER,xt);for(let fe=0;fe<B.locationSize;fe++)b(B.location+fe,ve/B.locationSize,$,le,ve*se,ve/B.locationSize*fe*se,Ee)}}else if(k!==void 0){let le=k[K];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(B.location,le);break;case 3:n.vertexAttrib3fv(B.location,le);break;case 4:n.vertexAttrib4fv(B.location,le);break;default:n.vertexAttrib1fv(B.location,le)}}}}y()}function I(){C();for(let S in i){let D=i[S];for(let H in D){let v=D[H];for(let U in v)h(v[U].object),delete v[U];delete D[H]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let D=i[S.id];for(let H in D){let v=D[H];for(let U in v)h(v[U].object),delete v[U];delete D[H]}delete i[S.id]}function R(S){for(let D in i){let H=i[D];if(H[S.id]===void 0)continue;let v=H[S.id];for(let U in v)h(v[U].object),delete v[U];delete H[S.id]}}function C(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function W1(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let _=0;_<u;_++)d+=h[_];t.update(d,i,1)}function c(l,h,u,m){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],h[_],m[_]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,m,0,u);let _=0;for(let g=0;g<u;g++)_+=h[g]*m[g];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function X1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ei&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===Fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Di&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==hi&&!C)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=_>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:m,maxTextures:d,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:I,maxSamples:A}}function q1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ci,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let d=u.length!==0||m||i!==0||s;return s=m,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){t=h(u,m,0)},this.setState=function(u,m,d){let _=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):l();else{let y=r?0:i,b=y*4,M=f.clippingState||null;c.value=M,M=h(_,m,b,d);for(let I=0;I!==b;++I)M[I]=t[I];f.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,m,d,_){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=c.value,_!==!0||p===null){let f=d+g*4,y=m.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let b=0,M=d;b!==g;++b,M+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function Y1(n){let e=new WeakMap;function t(o,a){return a===ih?o.mapping=br:a===sh&&(o.mapping=Sr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ih||a===sh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Fh(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Cr=class extends Qa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gr=4,md=[.125,.215,.35,.446,.526,.582],Is=20,Fl=new Cr,gd=new xe,Ol=null,Bl=0,zl=0,Hl=!1,As=(1+Math.sqrt(5))/2,pr=1/As,xd=[new L(-As,pr,0),new L(As,pr,0),new L(-pr,0,As),new L(pr,0,As),new L(0,As,-pr),new L(0,As,pr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Ls=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ol=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ol,Bl,zl),this._renderer.xr.enabled=Hl,e.scissorTest=!1,Ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===br||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ol=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Fs,format:ei,colorSpace:zr,depthBuffer:!1},s=vd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z1(r)),this._blurMaterial=$1(r,e,t)}return s}_compileMaterial(e){let t=new Re(this._lodPlanes[0],e);this._renderer.compile(t,Fl)}_sceneToCubeUV(e,t,i,s){let a=new cn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,m=h.toneMapping;h.getClearColor(gd),h.toneMapping=ui,h.autoClear=!1;let d=new hn({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),_=new Re(new mn,d),g=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,g=!0):(d.color.copy(gd),g=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):y===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let b=this._cubeSize;Ia(s,y*b,f>2?b:0,b,b),h.setRenderTarget(s),g&&h.render(_,a),h.render(e,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=m,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===br||e.mapping===Sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_d());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ia(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Fl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xd[(s-r-1)%xd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Re(this._lodPlanes[s],l),m=l.uniforms,d=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Is-1),g=r/_,p=isFinite(r)?1+Math.floor(h*g):Is;p>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Is}`);let f=[],y=0;for(let R=0;R<Is;++R){let C=R/g,E=Math.exp(-C*C/2);f.push(E),R===0?y+=E:R<p&&(y+=2*E)}for(let R=0;R<f.length;R++)f[R]=f[R]/y;m.envMap.value=e.texture,m.samples.value=p,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:b}=this;m.dTheta.value=_,m.mipInt.value=b-i;let M=this._sizeLods[s],I=3*M*(s>b-gr?s-b+gr:0),A=4*(this._cubeSize-M);Ia(t,I,A,3*M,2*M),c.setRenderTarget(t),c.render(u,Fl)}};function Z1(n){let e=[],t=[],i=[],s=n,r=n-gr+1+md.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-gr?c=md[o-n+gr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,m=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,_=6,g=3,p=2,f=1,y=new Float32Array(g*_*d),b=new Float32Array(p*_*d),M=new Float32Array(f*_*d);for(let A=0;A<d;A++){let R=A%3*2/3-1,C=A>2?0:-1,E=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];y.set(E,g*_*A),b.set(m,p*_*A);let S=[A,A,A,A,A,A];M.set(S,f*_*A)}let I=new lt;I.setAttribute("position",new Lt(y,g)),I.setAttribute("uv",new Lt(b,p)),I.setAttribute("faceIndex",new Lt(M,f)),e.push(I),s>gr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function vd(n,e,t){let i=new pn(n,e,t);return i.texture.mapping=vc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ia(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function $1(n,e,t){let i=new Float32Array(Is),s=new L(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function _d(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function yd(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function J1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ih||c===sh,h=c===br||c===Sr;if(l||h){let u=e.get(a),m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new Ls(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ls(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function K1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&vo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function j1(n,e,t,i){let s={},r=new WeakMap;function o(u){let m=u.target;m.index!==null&&e.remove(m.index);for(let _ in m.attributes)e.remove(m.attributes[_]);for(let _ in m.morphAttributes){let g=m.morphAttributes[_];for(let p=0,f=g.length;p<f;p++)e.remove(g[p])}m.removeEventListener("dispose",o),delete s[m.id];let d=r.get(m);d&&(e.remove(d),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(u,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function c(u){let m=u.attributes;for(let _ in m)e.update(m[_],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let _ in d){let g=d[_];for(let p=0,f=g.length;p<f;p++)e.update(g[p],n.ARRAY_BUFFER)}}function l(u){let m=[],d=u.index,_=u.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let b=0,M=y.length;b<M;b+=3){let I=y[b+0],A=y[b+1],R=y[b+2];m.push(I,A,A,R,R,I)}}else if(_!==void 0){let y=_.array;g=_.version;for(let b=0,M=y.length/3-1;b<M;b+=3){let I=b+0,A=b+1,R=b+2;m.push(I,A,A,R,R,I)}}else return;let p=new(up(m)?ja:Ka)(m,1);p.version=g;let f=r.get(u);f&&e.remove(f),r.set(u,p)}function h(u){let m=r.get(u);if(m){let d=u.index;d!==null&&m.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Q1(n,e,t){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,d){n.drawElements(i,d,r,m*o),t.update(d,i,1)}function l(m,d,_){_!==0&&(n.drawElementsInstanced(i,d,r,m*o,_),t.update(d,i,_))}function h(m,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,m,0,_);let p=0;for(let f=0;f<_;f++)p+=d[f];t.update(p,i,1)}function u(m,d,_,g){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<m.length;f++)l(m[f]/o,d[f],g[f]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,m,0,g,0,_);let f=0;for(let y=0;y<_;y++)f+=d[y]*g[y];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ev(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function tv(n,e,t){let i=new WeakMap,s=new yt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,m=i.get(a);if(m===void 0||m.count!==u){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};m!==void 0&&m.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;d===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let M=a.attributes.position.count*b,I=1;M>e.maxTextureSize&&(I=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*I*4*u),R=new $a(A,M,I,u);R.type=hi,R.needsUpdate=!0;let C=b*4;for(let S=0;S<u;S++){let D=p[S],H=f[S],v=y[S],U=M*I*4*S;for(let G=0;G<D.count;G++){let k=G*C;d===!0&&(s.fromBufferAttribute(D,G),A[U+k+0]=s.x,A[U+k+1]=s.y,A[U+k+2]=s.z,A[U+k+3]=0),_===!0&&(s.fromBufferAttribute(H,G),A[U+k+4]=s.x,A[U+k+5]=s.y,A[U+k+6]=s.z,A[U+k+7]=0),g===!0&&(s.fromBufferAttribute(v,G),A[U+k+8]=s.x,A[U+k+9]=s.y,A[U+k+10]=s.z,A[U+k+11]=v.itemSize===4?s.w:1)}}m={count:u,texture:R,size:new he(M,I)},i.set(a,m),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let _=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function nv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ir=class extends Ln{constructor(e,t,i,s,r,o,a,c,l,h=vr){if(h!==vr&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===vr&&(i=Ui),i===void 0&&h===Tr&&(i=wr),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Pn,this.minFilter=c!==void 0?c:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mp=new Ln,Md=new Ir(1,1),gp=new $a,xp=new Eo,vp=new ec,bd=[],Sd=[],Ed=new Float32Array(16),wd=new Float32Array(9),Td=new Float32Array(4);function Hr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=bd[s];if(r===void 0&&(r=new Float32Array(s),bd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yc(n,e){let t=Sd[e];t===void 0&&(t=new Int32Array(e),Sd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function iv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function av(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;Td.set(i),n.uniformMatrix2fv(this.addr,!1,Td),Qt(t,i)}}function cv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;wd.set(i),n.uniformMatrix3fv(this.addr,!1,wd),Qt(t,i)}}function lv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;Ed.set(i),n.uniformMatrix4fv(this.addr,!1,Ed),Qt(t,i)}}function hv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function pv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Md.compareFunction=hp,r=Md):r=mp,t.setTexture2D(e||r,s)}function _v(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||xp,s)}function yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||vp,s)}function Mv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||gp,s)}function bv(n){switch(n){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return cv;case 35676:return lv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return fv;case 35669:case 35673:return dv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return Mv}}function Sv(n,e){n.uniform1fv(this.addr,e)}function Ev(n,e){let t=Hr(e,this.size,2);n.uniform2fv(this.addr,t)}function wv(n,e){let t=Hr(e,this.size,3);n.uniform3fv(this.addr,t)}function Tv(n,e){let t=Hr(e,this.size,4);n.uniform4fv(this.addr,t)}function Av(n,e){let t=Hr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Rv(n,e){let t=Hr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cv(n,e){let t=Hr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Iv(n,e){n.uniform1iv(this.addr,e)}function Pv(n,e){n.uniform2iv(this.addr,e)}function Lv(n,e){n.uniform3iv(this.addr,e)}function Dv(n,e){n.uniform4iv(this.addr,e)}function Uv(n,e){n.uniform1uiv(this.addr,e)}function Nv(n,e){n.uniform2uiv(this.addr,e)}function Fv(n,e){n.uniform3uiv(this.addr,e)}function Ov(n,e){n.uniform4uiv(this.addr,e)}function Bv(n,e,t){let i=this.cache,s=e.length,r=yc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||mp,r[o])}function zv(n,e,t){let i=this.cache,s=e.length,r=yc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xp,r[o])}function Hv(n,e,t){let i=this.cache,s=e.length,r=yc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||vp,r[o])}function kv(n,e,t){let i=this.cache,s=e.length,r=yc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gp,r[o])}function Vv(n){switch(n){case 5126:return Sv;case 35664:return Ev;case 35665:return wv;case 35666:return Tv;case 35674:return Av;case 35675:return Rv;case 35676:return Cv;case 5124:case 35670:return Iv;case 35667:case 35671:return Pv;case 35668:case 35672:return Lv;case 35669:case 35673:return Dv;case 5125:return Uv;case 36294:return Nv;case 36295:return Fv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return kv}}var Oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bv(t.type)}},Bh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vv(t.type)}},zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Ad(n,e){n.seq.push(e),n.map[e.id]=e}function Gv(n,e,t){let i=n.name,s=i.length;for(kl.lastIndex=0;;){let r=kl.exec(i),o=kl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ad(t,l===void 0?new Oh(a,n,e):new Bh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new zh(a),Ad(t,u)),t=u}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Gv(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Rd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Wv=37297,Xv=0;function qv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Cd=new Xe;function Yv(n){at._getMatrix(Cd,at.workingColorSpace,n);let e=`mat3( ${Cd.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case _c:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Id(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+qv(n.getShaderSource(e),o)}else return s}function Zv(n,e){let t=Yv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function $v(n,e){let t;switch(e){case y0:t="Linear";break;case M0:t="Reinhard";break;case b0:t="Cineon";break;case S0:t="ACESFilmic";break;case w0:t="AgX";break;case T0:t="Neutral";break;case E0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pa=new L;function Jv(){at.getLuminanceCoefficients(Pa);let n=Pa.x.toFixed(4),e=Pa.y.toFixed(4),t=Pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function jv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function _o(n){return n!==""}function Pd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ld(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(n){return n.replace(e_,n_)}var t_=new Map;function n_(n,e){let t=Ze[e];if(t===void 0){let i=t_.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Hh(t)}var i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(n){return n.replace(i_,s_)}function s_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ud(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function r_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Kd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===xu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function o_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case br:case Sr:e="ENVMAP_TYPE_CUBE";break;case vc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Sr&&(e="ENVMAP_MODE_REFRACTION"),e}function c_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case jd:e="ENVMAP_BLENDING_MULTIPLY";break;case v0:e="ENVMAP_BLENDING_MIX";break;case _0:e="ENVMAP_BLENDING_ADD";break}return e}function l_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function h_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=r_(t),l=o_(t),h=a_(t),u=c_(t),m=l_(t),d=Kv(t),_=jv(r),g=s.createProgram(),p,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(_o).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(_o).join(`
`),f.length>0&&(f+=`
`)):(p=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),f=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ui?$v("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Zv("linearToOutputTexel",t.outputColorSpace),Jv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_o).join(`
`)),o=Hh(o),o=Pd(o,t),o=Ld(o,t),a=Hh(a),a=Pd(a,t),a=Ld(a,t),o=Dd(o),a=Dd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===Zf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=y+p+o,M=y+f+a,I=Rd(s,s.VERTEX_SHADER,b),A=Rd(s,s.FRAGMENT_SHADER,M);s.attachShader(g,I),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(D){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(g).trim(),v=s.getShaderInfoLog(I).trim(),U=s.getShaderInfoLog(A).trim(),G=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,I,A);else{let K=Id(s,I,"vertex"),B=Id(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+K+`
`+B)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(v===""||U==="")&&(k=!1);k&&(D.diagnostics={runnable:G,programLog:H,vertexShader:{log:v,prefix:p},fragmentShader:{log:U,prefix:f}})}s.deleteShader(I),s.deleteShader(A),C=new yr(s,g),E=Qv(s,g)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Wv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=I,this.fragmentShader=A,this}var u_=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vh(e),t.set(e,i)),i}},Vh=class{constructor(e){this.id=u_++,this.code=e,this.usedTimes=0}};function f_(n,e,t,i,s,r,o){let a=new Ja,c=new kh,l=new Set,h=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures,d=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return l.add(E),E===0?"uv":`uv${E}`}function p(E,S,D,H,v){let U=H.fog,G=v.geometry,k=E.isMeshStandardMaterial?H.environment:null,K=(E.isMeshStandardMaterial?t:e).get(E.envMap||k),B=K&&K.mapping===vc?K.image.height:null,ie=_[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let le=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ve=le!==void 0?le.length:0,ze=0;G.morphAttributes.position!==void 0&&(ze=1),G.morphAttributes.normal!==void 0&&(ze=2),G.morphAttributes.color!==void 0&&(ze=3);let xt,$,se,Ee;if(ie){let vt=li[ie];xt=vt.vertexShader,$=vt.fragmentShader}else xt=E.vertexShader,$=E.fragmentShader,c.update(E),se=c.getVertexShaderID(E),Ee=c.getFragmentShaderID(E);let fe=n.getRenderTarget(),Fe=n.state.buffers.depth.getReversed(),ke=v.isInstancedMesh===!0,Je=v.isBatchedMesh===!0,zt=!!E.map,rt=!!E.matcap,qt=!!K,z=!!E.aoMap,Fn=!!E.lightMap,tt=!!E.bumpMap,nt=!!E.normalMap,De=!!E.displacementMap,Ct=!!E.emissiveMap,Pe=!!E.metalnessMap,P=!!E.roughnessMap,w=E.anisotropy>0,V=E.clearcoat>0,j=E.dispersion>0,ee=E.iridescence>0,J=E.sheen>0,Ce=E.transmission>0,de=w&&!!E.anisotropyMap,_e=V&&!!E.clearcoatMap,ot=V&&!!E.clearcoatNormalMap,re=V&&!!E.clearcoatRoughnessMap,ye=ee&&!!E.iridescenceMap,Ue=ee&&!!E.iridescenceThicknessMap,Be=J&&!!E.sheenColorMap,Me=J&&!!E.sheenRoughnessMap,it=!!E.specularMap,Ye=!!E.specularColorMap,wt=!!E.specularIntensityMap,N=Ce&&!!E.transmissionMap,ue=Ce&&!!E.thicknessMap,Y=!!E.gradientMap,Q=!!E.alphaMap,ge=E.alphaTest>0,pe=!!E.alphaHash,Ge=!!E.extensions,Vt=ui;E.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Vt=n.toneMapping);let un={shaderID:ie,shaderType:E.type,shaderName:E.name,vertexShader:xt,fragmentShader:$,defines:E.defines,customVertexShaderID:se,customFragmentShaderID:Ee,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Je,batchingColor:Je&&v._colorsTexture!==null,instancing:ke,instancingColor:ke&&v.instanceColor!==null,instancingMorph:ke&&v.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:zr,alphaToCoverage:!!E.alphaToCoverage,map:zt,matcap:rt,envMap:qt,envMapMode:qt&&K.mapping,envMapCubeUVHeight:B,aoMap:z,lightMap:Fn,bumpMap:tt,normalMap:nt,displacementMap:m&&De,emissiveMap:Ct,normalMapObjectSpace:nt&&E.normalMapType===I0,normalMapTangentSpace:nt&&E.normalMapType===lp,metalnessMap:Pe,roughnessMap:P,anisotropy:w,anisotropyMap:de,clearcoat:V,clearcoatMap:_e,clearcoatNormalMap:ot,clearcoatRoughnessMap:re,dispersion:j,iridescence:ee,iridescenceMap:ye,iridescenceThicknessMap:Ue,sheen:J,sheenColorMap:Be,sheenRoughnessMap:Me,specularMap:it,specularColorMap:Ye,specularIntensityMap:wt,transmission:Ce,transmissionMap:N,thicknessMap:ue,gradientMap:Y,opaque:E.transparent===!1&&E.blending===xr&&E.alphaToCoverage===!1,alphaMap:Q,alphaTest:ge,alphaHash:pe,combine:E.combine,mapUv:zt&&g(E.map.channel),aoMapUv:z&&g(E.aoMap.channel),lightMapUv:Fn&&g(E.lightMap.channel),bumpMapUv:tt&&g(E.bumpMap.channel),normalMapUv:nt&&g(E.normalMap.channel),displacementMapUv:De&&g(E.displacementMap.channel),emissiveMapUv:Ct&&g(E.emissiveMap.channel),metalnessMapUv:Pe&&g(E.metalnessMap.channel),roughnessMapUv:P&&g(E.roughnessMap.channel),anisotropyMapUv:de&&g(E.anisotropyMap.channel),clearcoatMapUv:_e&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:ot&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Me&&g(E.sheenRoughnessMap.channel),specularMapUv:it&&g(E.specularMap.channel),specularColorMapUv:Ye&&g(E.specularColorMap.channel),specularIntensityMapUv:wt&&g(E.specularIntensityMap.channel),transmissionMapUv:N&&g(E.transmissionMap.channel),thicknessMapUv:ue&&g(E.thicknessMap.channel),alphaMapUv:Q&&g(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(nt||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!G.attributes.uv&&(zt||Q),fog:!!U,useFog:E.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Fe,skinning:v.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:ze,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:zt&&E.map.isVideoTexture===!0&&at.getTransfer(E.map.colorSpace)===_t,decodeVideoTextureEmissive:Ct&&E.emissiveMap.isVideoTexture===!0&&at.getTransfer(E.emissiveMap.colorSpace)===_t,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===En,flipSided:E.side===ln,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ge&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&E.extensions.multiDraw===!0||Je)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return un.vertexUv1s=l.has(1),un.vertexUv2s=l.has(2),un.vertexUv3s=l.has(3),l.clear(),un}function f(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)S.push(D),S.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(y(S,E),b(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function y(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function b(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){let S=_[E.type],D;if(S){let H=li[S];D=ng.clone(H.uniforms)}else D=E.uniforms;return D}function I(E,S){let D;for(let H=0,v=h.length;H<v;H++){let U=h[H];if(U.cacheKey===S){D=U,++D.usedTimes;break}}return D===void 0&&(D=new h_(n,S,E,r),h.push(D)),D}function A(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function R(E){c.remove(E)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:M,acquireProgram:I,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:C}}function d_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function p_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Nd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,m,d,_,g,p){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:m,material:d,groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},n[e]=f):(f.id=u.id,f.object=u,f.geometry=m,f.material=d,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=g,f.group=p),e++,f}function a(u,m,d,_,g,p){let f=o(u,m,d,_,g,p);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):t.push(f)}function c(u,m,d,_,g,p){let f=o(u,m,d,_,g,p);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,m){t.length>1&&t.sort(u||p_),i.length>1&&i.sort(m||Nd),s.length>1&&s.sort(m||Nd)}function h(){for(let u=e,m=n.length;u<m;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function m_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Fd,n.set(i,[o])):s>=r.length?(o=new Fd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function g_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new xe};break;case"SpotLight":t={position:new L,direction:new L,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function x_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var v_=0;function __(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function y_(n){let e=new g_,t=x_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new Ke,o=new Ke;function a(l){let h=0,u=0,m=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,_=0,g=0,p=0,f=0,y=0,b=0,M=0,I=0,A=0,R=0;l.sort(__);for(let E=0,S=l.length;E<S;E++){let D=l[E],H=D.color,v=D.intensity,U=D.distance,G=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=H.r*v,u+=H.g*v,m+=H.b*v;else if(D.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(D.sh.coefficients[k],v);R++}else if(D.isDirectionalLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,B=t.get(D);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=D.shadow.matrix,y++}i.directional[d]=k,d++}else if(D.isSpotLight){let k=e.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(H).multiplyScalar(v),k.distance=U,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,i.spot[g]=k;let K=D.shadow;if(D.map&&(i.spotLightMap[I]=D.map,I++,K.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[g]=K.matrix,D.castShadow){let B=t.get(D);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=G,M++}g++}else if(D.isRectAreaLight){let k=e.get(D);k.color.copy(H).multiplyScalar(v),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),i.rectArea[p]=k,p++}else if(D.isPointLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){let K=D.shadow,B=t.get(D);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,B.shadowCameraNear=K.camera.near,B.shadowCameraFar=K.camera.far,i.pointShadow[_]=B,i.pointShadowMap[_]=G,i.pointShadowMatrix[_]=D.shadow.matrix,b++}i.point[_]=k,_++}else if(D.isHemisphereLight){let k=e.get(D);k.skyColor.copy(D.color).multiplyScalar(v),k.groundColor.copy(D.groundColor).multiplyScalar(v),i.hemi[f]=k,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=m;let C=i.hash;(C.directionalLength!==d||C.pointLength!==_||C.spotLength!==g||C.rectAreaLength!==p||C.hemiLength!==f||C.numDirectionalShadows!==y||C.numPointShadows!==b||C.numSpotShadows!==M||C.numSpotMaps!==I||C.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=p,i.point.length=_,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,C.directionalLength=d,C.pointLength=_,C.spotLength=g,C.rectAreaLength=p,C.hemiLength=f,C.numDirectionalShadows=y,C.numPointShadows=b,C.numSpotShadows=M,C.numSpotMaps=I,C.numLightProbes=R,i.version=v_++)}function c(l,h){let u=0,m=0,d=0,_=0,g=0,p=h.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){let b=l[f];if(b.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(b.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(b.isRectAreaLight){let M=i.rectArea[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let M=i.point[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),m++}else if(b.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function Od(n){let e=new y_(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function M_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Od(n),e.set(s,[a])):r>=o.length?(a=new Od(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Gh=class extends Oi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=R0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wh=class extends Oi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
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
}`;function E_(n,e,t){let i=new To,s=new he,r=new he,o=new yt,a=new Gh({depthPacking:C0}),c=new Wh,l={},h=t.maxTextureSize,u={[ss]:ln,[ln]:ss,[En]:En},m=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:b_,fragmentShader:S_}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let _=new lt;_.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Re(_,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kd;let f=this.type;this.render=function(A,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let E=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),H=n.state;H.setBlending(is),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let v=f!==Ri&&this.type===Ri,U=f===Ri&&this.type!==Ri;for(let G=0,k=A.length;G<k;G++){let K=A[G],B=K.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ie=B.getFrameExtents();if(s.multiply(ie),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,B.mapSize.y=r.y)),B.map===null||v===!0||U===!0){let ve=this.type!==Ri?{minFilter:Pn,magFilter:Pn}:{};B.map!==null&&B.map.dispose(),B.map=new pn(s.x,s.y,ve),B.map.texture.name=K.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let le=B.getViewportCount();for(let ve=0;ve<le;ve++){let ze=B.getViewport(ve);o.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),H.viewport(o),B.updateMatrices(K,ve),i=B.getFrustum(),M(R,C,B.camera,K,this.type)}B.isPointLightShadow!==!0&&this.type===Ri&&y(B,C),B.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(E,S,D)};function y(A,R){let C=e.update(g);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new pn(s.x,s.y)),m.uniforms.shadow_pass.value=A.map.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,C,m,g,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,C,d,g,null)}function b(A,R,C,E){let S=null,D=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=C.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=S.uuid,v=R.uuid,U=l[H];U===void 0&&(U={},l[H]=U);let G=U[v];G===void 0&&(G=S.clone(),U[v]=G,R.addEventListener("dispose",I)),S=G}if(S.visible=R.visible,S.wireframe=R.wireframe,E===Ri?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=n.properties.get(S);H.light=C}return S}function M(A,R,C,E,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Ri)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let v=e.update(A),U=A.material;if(Array.isArray(U)){let G=v.groups;for(let k=0,K=G.length;k<K;k++){let B=G[k],ie=U[B.materialIndex];if(ie&&ie.visible){let le=b(A,ie,E,S);A.onBeforeShadow(n,A,R,C,v,le,B),n.renderBufferDirect(C,null,v,le,A,B),A.onAfterShadow(n,A,R,C,v,le,B)}}}else if(U.visible){let G=b(A,U,E,S);A.onBeforeShadow(n,A,R,C,v,G,null),n.renderBufferDirect(C,null,v,G,A,null),A.onAfterShadow(n,A,R,C,v,G,null)}}let H=A.children;for(let v=0,U=H.length;v<U;v++)M(H[v],R,C,E,S)}function I(A){A.target.removeEventListener("dispose",I);for(let C in l){let E=l[C],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var w_={[Jl]:Kl,[jl]:th,[Ql]:nh,[Mr]:eh,[Kl]:Jl,[th]:jl,[nh]:Ql,[eh]:Mr};function T_(n,e){function t(){let N=!1,ue=new yt,Y=null,Q=new yt(0,0,0,0);return{setMask:function(ge){Y!==ge&&!N&&(n.colorMask(ge,ge,ge,ge),Y=ge)},setLocked:function(ge){N=ge},setClear:function(ge,pe,Ge,Vt,un){un===!0&&(ge*=Vt,pe*=Vt,Ge*=Vt),ue.set(ge,pe,Ge,Vt),Q.equals(ue)===!1&&(n.clearColor(ge,pe,Ge,Vt),Q.copy(ue))},reset:function(){N=!1,Y=null,Q.set(-1,0,0,0)}}}function i(){let N=!1,ue=!1,Y=null,Q=null,ge=null;return{setReversed:function(pe){if(ue!==pe){let Ge=e.get("EXT_clip_control");ue?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);let Vt=ge;ge=null,this.setClear(Vt)}ue=pe},getReversed:function(){return ue},setTest:function(pe){pe?fe(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(pe){Y!==pe&&!N&&(n.depthMask(pe),Y=pe)},setFunc:function(pe){if(ue&&(pe=w_[pe]),Q!==pe){switch(pe){case Jl:n.depthFunc(n.NEVER);break;case Kl:n.depthFunc(n.ALWAYS);break;case jl:n.depthFunc(n.LESS);break;case Mr:n.depthFunc(n.LEQUAL);break;case Ql:n.depthFunc(n.EQUAL);break;case eh:n.depthFunc(n.GEQUAL);break;case th:n.depthFunc(n.GREATER);break;case nh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=pe}},setLocked:function(pe){N=pe},setClear:function(pe){ge!==pe&&(ue&&(pe=1-pe),n.clearDepth(pe),ge=pe)},reset:function(){N=!1,Y=null,Q=null,ge=null,ue=!1}}}function s(){let N=!1,ue=null,Y=null,Q=null,ge=null,pe=null,Ge=null,Vt=null,un=null;return{setTest:function(vt){N||(vt?fe(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(vt){ue!==vt&&!N&&(n.stencilMask(vt),ue=vt)},setFunc:function(vt,$n,Mi){(Y!==vt||Q!==$n||ge!==Mi)&&(n.stencilFunc(vt,$n,Mi),Y=vt,Q=$n,ge=Mi)},setOp:function(vt,$n,Mi){(pe!==vt||Ge!==$n||Vt!==Mi)&&(n.stencilOp(vt,$n,Mi),pe=vt,Ge=$n,Vt=Mi)},setLocked:function(vt){N=vt},setClear:function(vt){un!==vt&&(n.clearStencil(vt),un=vt)},reset:function(){N=!1,ue=null,Y=null,Q=null,ge=null,pe=null,Ge=null,Vt=null,un=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},m=new WeakMap,d=[],_=null,g=!1,p=null,f=null,y=null,b=null,M=null,I=null,A=null,R=new xe(0,0,0),C=0,E=!1,S=null,D=null,H=null,v=null,U=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=K>=1):B.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=K>=2);let ie=null,le={},ve=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),xt=new yt().fromArray(ve),$=new yt().fromArray(ze);function se(N,ue,Y,Q){let ge=new Uint8Array(4),pe=n.createTexture();n.bindTexture(N,pe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<Y;Ge++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(ue+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return pe}let Ee={};Ee[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(n.DEPTH_TEST),o.setFunc(Mr),tt(!1),nt(Hf),fe(n.CULL_FACE),z(is);function fe(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Fe(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function ke(N,ue){return u[N]!==ue?(n.bindFramebuffer(N,ue),u[N]=ue,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ue),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function Je(N,ue){let Y=d,Q=!1;if(N){Y=m.get(ue),Y===void 0&&(Y=[],m.set(ue,Y));let ge=N.textures;if(Y.length!==ge.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Ge=ge.length;pe<Ge;pe++)Y[pe]=n.COLOR_ATTACHMENT0+pe;Y.length=ge.length,Q=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,Q=!0);Q&&n.drawBuffers(Y)}function zt(N){return _!==N?(n.useProgram(N),_=N,!0):!1}let rt={[Rs]:n.FUNC_ADD,[t0]:n.FUNC_SUBTRACT,[n0]:n.FUNC_REVERSE_SUBTRACT};rt[i0]=n.MIN,rt[s0]=n.MAX;let qt={[r0]:n.ZERO,[o0]:n.ONE,[a0]:n.SRC_COLOR,[Zl]:n.SRC_ALPHA,[d0]:n.SRC_ALPHA_SATURATE,[u0]:n.DST_COLOR,[l0]:n.DST_ALPHA,[c0]:n.ONE_MINUS_SRC_COLOR,[$l]:n.ONE_MINUS_SRC_ALPHA,[f0]:n.ONE_MINUS_DST_COLOR,[h0]:n.ONE_MINUS_DST_ALPHA,[p0]:n.CONSTANT_COLOR,[m0]:n.ONE_MINUS_CONSTANT_COLOR,[g0]:n.CONSTANT_ALPHA,[x0]:n.ONE_MINUS_CONSTANT_ALPHA};function z(N,ue,Y,Q,ge,pe,Ge,Vt,un,vt){if(N===is){g===!0&&(Fe(n.BLEND),g=!1);return}if(g===!1&&(fe(n.BLEND),g=!0),N!==e0){if(N!==p||vt!==E){if((f!==Rs||M!==Rs)&&(n.blendEquation(n.FUNC_ADD),f=Rs,M=Rs),vt)switch(N){case xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hn:n.blendFunc(n.ONE,n.ONE);break;case kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,b=null,I=null,A=null,R.set(0,0,0),C=0,p=N,E=vt}return}ge=ge||ue,pe=pe||Y,Ge=Ge||Q,(ue!==f||ge!==M)&&(n.blendEquationSeparate(rt[ue],rt[ge]),f=ue,M=ge),(Y!==y||Q!==b||pe!==I||Ge!==A)&&(n.blendFuncSeparate(qt[Y],qt[Q],qt[pe],qt[Ge]),y=Y,b=Q,I=pe,A=Ge),(Vt.equals(R)===!1||un!==C)&&(n.blendColor(Vt.r,Vt.g,Vt.b,un),R.copy(Vt),C=un),p=N,E=!1}function Fn(N,ue){N.side===En?Fe(n.CULL_FACE):fe(n.CULL_FACE);let Y=N.side===ln;ue&&(Y=!Y),tt(Y),N.blending===xr&&N.transparent===!1?z(is):z(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Q=N.stencilWrite;a.setTest(Q),Q&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ct(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function nt(N){N!==jm?(fe(n.CULL_FACE),N!==D&&(N===Hf?n.cullFace(n.BACK):N===Qm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),D=N}function De(N){N!==H&&(k&&n.lineWidth(N),H=N)}function Ct(N,ue,Y){N?(fe(n.POLYGON_OFFSET_FILL),(v!==ue||U!==Y)&&(n.polygonOffset(ue,Y),v=ue,U=Y)):Fe(n.POLYGON_OFFSET_FILL)}function Pe(N){N?fe(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function P(N){N===void 0&&(N=n.TEXTURE0+G-1),ie!==N&&(n.activeTexture(N),ie=N)}function w(N,ue,Y){Y===void 0&&(ie===null?Y=n.TEXTURE0+G-1:Y=ie);let Q=le[Y];Q===void 0&&(Q={type:void 0,texture:void 0},le[Y]=Q),(Q.type!==N||Q.texture!==ue)&&(ie!==Y&&(n.activeTexture(Y),ie=Y),n.bindTexture(N,ue||Ee[N]),Q.type=N,Q.texture=ue)}function V(){let N=le[ie];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Be(N){xt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),xt.copy(N))}function Me(N){$.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function it(N,ue){let Y=l.get(ue);Y===void 0&&(Y=new WeakMap,l.set(ue,Y));let Q=Y.get(N);Q===void 0&&(Q=n.getUniformBlockIndex(ue,N.name),Y.set(N,Q))}function Ye(N,ue){let Q=l.get(ue).get(N);c.get(ue)!==Q&&(n.uniformBlockBinding(ue,Q,N.__bindingPointIndex),c.set(ue,Q))}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ie=null,le={},u={},m=new WeakMap,d=[],_=null,g=!1,p=null,f=null,y=null,b=null,M=null,I=null,A=null,R=new xe(0,0,0),C=0,E=!1,S=null,D=null,H=null,v=null,U=null,xt.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Fe,bindFramebuffer:ke,drawBuffers:Je,useProgram:zt,setBlending:z,setMaterial:Fn,setFlipSided:tt,setCullFace:nt,setLineWidth:De,setPolygonOffset:Ct,setScissorTest:Pe,activeTexture:P,bindTexture:w,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:ee,texImage2D:ye,texImage3D:Ue,updateUBOMapping:it,uniformBlockBinding:Ye,texStorage2D:ot,texStorage3D:re,texSubImage2D:J,texSubImage3D:Ce,compressedTexSubImage2D:de,compressedTexSubImage3D:_e,scissor:Be,viewport:Me,reset:wt}}function Bd(n,e,t,i){let s=A_(i);switch(t){case ip:return n*e;case rp:return n*e;case op:return n*e*2;case Lo:return n*e/s.components*s.byteLength;case Mu:return n*e/s.components*s.byteLength;case ap:return n*e*2/s.components*s.byteLength;case bu:return n*e*2/s.components*s.byteLength;case sp:return n*e*3/s.components*s.byteLength;case ei:return n*e*4/s.components*s.byteLength;case Su:return n*e*4/s.components*s.byteLength;case za:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ka:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ah:case lh:return Math.max(n,16)*Math.max(e,8)/4;case oh:case ch:return Math.max(n,8)*Math.max(e,8)/2;case hh:case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _h:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Th:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ga:case Ah:case Rh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case cp:case Ch:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ih:case Ph:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A_(n){switch(n){case Di:case ep:return{byteLength:1,components:1};case So:case tp:case Fs:return{byteLength:2,components:1};case _u:case yu:return{byteLength:2,components:4};case Ui:case vu:case hi:return{byteLength:4,components:1};case np:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function R_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap,u,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,w){return d?new OffscreenCanvas(P,w):Ya("canvas")}function g(P,w,V){let j=1,ee=Pe(P);if((ee.width>V||ee.height>V)&&(j=V/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let J=Math.floor(j*ee.width),Ce=Math.floor(j*ee.height);u===void 0&&(u=_(J,Ce));let de=w?_(J,Ce):u;return de.width=J,de.height=Ce,de.getContext("2d").drawImage(P,0,0,J,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+J+"x"+Ce+")."),de}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function p(P){return P.generateMipmaps}function f(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,w,V,j,ee=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=w;if(w===n.RED&&(V===n.FLOAT&&(J=n.R32F),V===n.HALF_FLOAT&&(J=n.R16F),V===n.UNSIGNED_BYTE&&(J=n.R8)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.R8UI),V===n.UNSIGNED_SHORT&&(J=n.R16UI),V===n.UNSIGNED_INT&&(J=n.R32UI),V===n.BYTE&&(J=n.R8I),V===n.SHORT&&(J=n.R16I),V===n.INT&&(J=n.R32I)),w===n.RG&&(V===n.FLOAT&&(J=n.RG32F),V===n.HALF_FLOAT&&(J=n.RG16F),V===n.UNSIGNED_BYTE&&(J=n.RG8)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RG8UI),V===n.UNSIGNED_SHORT&&(J=n.RG16UI),V===n.UNSIGNED_INT&&(J=n.RG32UI),V===n.BYTE&&(J=n.RG8I),V===n.SHORT&&(J=n.RG16I),V===n.INT&&(J=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGB8UI),V===n.UNSIGNED_SHORT&&(J=n.RGB16UI),V===n.UNSIGNED_INT&&(J=n.RGB32UI),V===n.BYTE&&(J=n.RGB8I),V===n.SHORT&&(J=n.RGB16I),V===n.INT&&(J=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),V===n.UNSIGNED_INT&&(J=n.RGBA32UI),V===n.BYTE&&(J=n.RGBA8I),V===n.SHORT&&(J=n.RGBA16I),V===n.INT&&(J=n.RGBA32I)),w===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),w===n.RGBA){let Ce=ee?_c:at.getTransfer(j);V===n.FLOAT&&(J=n.RGBA32F),V===n.HALF_FLOAT&&(J=n.RGBA16F),V===n.UNSIGNED_BYTE&&(J=Ce===_t?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function M(P,w){let V;return P?w===null||w===Ui||w===wr?V=n.DEPTH24_STENCIL8:w===hi?V=n.DEPTH32F_STENCIL8:w===So&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ui||w===wr?V=n.DEPTH_COMPONENT24:w===hi?V=n.DEPTH_COMPONENT32F:w===So&&(V=n.DEPTH_COMPONENT16),V}function I(P,w){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pn&&P.minFilter!==_n?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function A(P){let w=P.target;w.removeEventListener("dispose",A),C(w),w.isVideoTexture&&h.delete(w)}function R(P){let w=P.target;w.removeEventListener("dispose",R),S(w)}function C(P){let w=i.get(P);if(w.__webglInit===void 0)return;let V=P.source,j=m.get(V);if(j){let ee=j[w.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(P),Object.keys(j).length===0&&m.delete(V)}i.remove(P)}function E(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let V=P.source,j=m.get(V);delete j[w.__cacheKey],o.memory.textures--}function S(P){let w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let ee=0;ee<w.__webglFramebuffer[j].length;ee++)n.deleteFramebuffer(w.__webglFramebuffer[j][ee]);else n.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)n.deleteFramebuffer(w.__webglFramebuffer[j]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=P.textures;for(let j=0,ee=V.length;j<ee;j++){let J=i.get(V[j]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(V[j])}i.remove(P)}let D=0;function H(){D=0}function v(){let P=D;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function U(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function G(P,w){let V=i.get(P);if(P.isVideoTexture&&De(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){let j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,P,w);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}function k(P,w){let V=i.get(P);if(P.version>0&&V.__version!==P.version){$(V,P,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)}function K(P,w){let V=i.get(P);if(P.version>0&&V.__version!==P.version){$(V,P,w);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)}function B(P,w){let V=i.get(P);if(P.version>0&&V.__version!==P.version){se(V,P,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)}let ie={[Er]:n.REPEAT,[Ps]:n.CLAMP_TO_EDGE,[rh]:n.MIRRORED_REPEAT},le={[Pn]:n.NEAREST,[A0]:n.NEAREST_MIPMAP_NEAREST,[ua]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[fl]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},ve={[P0]:n.NEVER,[O0]:n.ALWAYS,[L0]:n.LESS,[hp]:n.LEQUAL,[D0]:n.EQUAL,[F0]:n.GEQUAL,[U0]:n.GREATER,[N0]:n.NOTEQUAL};function ze(P,w){if(w.type===hi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===_n||w.magFilter===fl||w.magFilter===ua||w.magFilter===Ii||w.minFilter===_n||w.minFilter===fl||w.minFilter===ua||w.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ie[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ie[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ie[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,le[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,le[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ve[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Pn||w.minFilter!==ua&&w.minFilter!==Ii||w.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function xt(P,w){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",A));let j=w.source,ee=m.get(j);ee===void 0&&(ee={},m.set(j,ee));let J=U(w);if(J!==P.__cacheKey){ee[J]===void 0&&(ee[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ee[J].usedTimes++;let Ce=ee[P.__cacheKey];Ce!==void 0&&(ee[P.__cacheKey].usedTimes--,Ce.usedTimes===0&&E(w)),P.__cacheKey=J,P.__webglTexture=ee[J].texture}return V}function $(P,w,V){let j=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=n.TEXTURE_3D);let ee=xt(P,w),J=w.source;t.bindTexture(j,P.__webglTexture,n.TEXTURE0+V);let Ce=i.get(J);if(J.version!==Ce.__version||ee===!0){t.activeTexture(n.TEXTURE0+V);let de=at.getPrimaries(at.workingColorSpace),_e=w.colorSpace===ns?null:at.getPrimaries(w.colorSpace),ot=w.colorSpace===ns||de===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let re=g(w.image,!1,s.maxTextureSize);re=Ct(w,re);let ye=r.convert(w.format,w.colorSpace),Ue=r.convert(w.type),Be=b(w.internalFormat,ye,Ue,w.colorSpace,w.isVideoTexture);ze(j,w);let Me,it=w.mipmaps,Ye=w.isVideoTexture!==!0,wt=Ce.__version===void 0||ee===!0,N=J.dataReady,ue=I(w,re);if(w.isDepthTexture)Be=M(w.format===Tr,w.type),wt&&(Ye?t.texStorage2D(n.TEXTURE_2D,1,Be,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Be,re.width,re.height,0,ye,Ue,null));else if(w.isDataTexture)if(it.length>0){Ye&&wt&&t.texStorage2D(n.TEXTURE_2D,ue,Be,it[0].width,it[0].height);for(let Y=0,Q=it.length;Y<Q;Y++)Me=it[Y],Ye?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Me.width,Me.height,ye,Ue,Me.data):t.texImage2D(n.TEXTURE_2D,Y,Be,Me.width,Me.height,0,ye,Ue,Me.data);w.generateMipmaps=!1}else Ye?(wt&&t.texStorage2D(n.TEXTURE_2D,ue,Be,re.width,re.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,ye,Ue,re.data)):t.texImage2D(n.TEXTURE_2D,0,Be,re.width,re.height,0,ye,Ue,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ye&&wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Be,it[0].width,it[0].height,re.depth);for(let Y=0,Q=it.length;Y<Q;Y++)if(Me=it[Y],w.format!==ei)if(ye!==null)if(Ye){if(N)if(w.layerUpdates.size>0){let ge=Bd(Me.width,Me.height,w.format,w.type);for(let pe of w.layerUpdates){let Ge=Me.data.subarray(pe*ge/Me.data.BYTES_PER_ELEMENT,(pe+1)*ge/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,pe,Me.width,Me.height,1,ye,Ge)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Me.width,Me.height,re.depth,ye,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Be,Me.width,Me.height,re.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Me.width,Me.height,re.depth,ye,Ue,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,Be,Me.width,Me.height,re.depth,0,ye,Ue,Me.data)}else{Ye&&wt&&t.texStorage2D(n.TEXTURE_2D,ue,Be,it[0].width,it[0].height);for(let Y=0,Q=it.length;Y<Q;Y++)Me=it[Y],w.format!==ei?ye!==null?Ye?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,Be,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Me.width,Me.height,ye,Ue,Me.data):t.texImage2D(n.TEXTURE_2D,Y,Be,Me.width,Me.height,0,ye,Ue,Me.data)}else if(w.isDataArrayTexture)if(Ye){if(wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Be,re.width,re.height,re.depth),N)if(w.layerUpdates.size>0){let Y=Bd(re.width,re.height,w.format,w.type);for(let Q of w.layerUpdates){let ge=re.data.subarray(Q*Y/re.data.BYTES_PER_ELEMENT,(Q+1)*Y/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,ye,Ue,ge)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,Ue,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,re.width,re.height,re.depth,0,ye,Ue,re.data);else if(w.isData3DTexture)Ye?(wt&&t.texStorage3D(n.TEXTURE_3D,ue,Be,re.width,re.height,re.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,Ue,re.data)):t.texImage3D(n.TEXTURE_3D,0,Be,re.width,re.height,re.depth,0,ye,Ue,re.data);else if(w.isFramebufferTexture){if(wt)if(Ye)t.texStorage2D(n.TEXTURE_2D,ue,Be,re.width,re.height);else{let Y=re.width,Q=re.height;for(let ge=0;ge<ue;ge++)t.texImage2D(n.TEXTURE_2D,ge,Be,Y,Q,0,ye,Ue,null),Y>>=1,Q>>=1}}else if(it.length>0){if(Ye&&wt){let Y=Pe(it[0]);t.texStorage2D(n.TEXTURE_2D,ue,Be,Y.width,Y.height)}for(let Y=0,Q=it.length;Y<Q;Y++)Me=it[Y],Ye?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ye,Ue,Me):t.texImage2D(n.TEXTURE_2D,Y,Be,ye,Ue,Me);w.generateMipmaps=!1}else if(Ye){if(wt){let Y=Pe(re);t.texStorage2D(n.TEXTURE_2D,ue,Be,Y.width,Y.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Ue,re)}else t.texImage2D(n.TEXTURE_2D,0,Be,ye,Ue,re);p(w)&&f(j),Ce.__version=J.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function se(P,w,V){if(w.image.length!==6)return;let j=xt(P,w),ee=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);let J=i.get(ee);if(ee.version!==J.__version||j===!0){t.activeTexture(n.TEXTURE0+V);let Ce=at.getPrimaries(at.workingColorSpace),de=w.colorSpace===ns?null:at.getPrimaries(w.colorSpace),_e=w.colorSpace===ns||Ce===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let ot=w.isCompressedTexture||w.image[0].isCompressedTexture,re=w.image[0]&&w.image[0].isDataTexture,ye=[];for(let Q=0;Q<6;Q++)!ot&&!re?ye[Q]=g(w.image[Q],!0,s.maxCubemapSize):ye[Q]=re?w.image[Q].image:w.image[Q],ye[Q]=Ct(w,ye[Q]);let Ue=ye[0],Be=r.convert(w.format,w.colorSpace),Me=r.convert(w.type),it=b(w.internalFormat,Be,Me,w.colorSpace),Ye=w.isVideoTexture!==!0,wt=J.__version===void 0||j===!0,N=ee.dataReady,ue=I(w,Ue);ze(n.TEXTURE_CUBE_MAP,w);let Y;if(ot){Ye&&wt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,it,Ue.width,Ue.height);for(let Q=0;Q<6;Q++){Y=ye[Q].mipmaps;for(let ge=0;ge<Y.length;ge++){let pe=Y[ge];w.format!==ei?Be!==null?Ye?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,0,0,pe.width,pe.height,Be,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,it,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,0,0,pe.width,pe.height,Be,Me,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,it,pe.width,pe.height,0,Be,Me,pe.data)}}}else{if(Y=w.mipmaps,Ye&&wt){Y.length>0&&ue++;let Q=Pe(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,it,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ye[Q].width,ye[Q].height,Be,Me,ye[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,it,ye[Q].width,ye[Q].height,0,Be,Me,ye[Q].data);for(let ge=0;ge<Y.length;ge++){let Ge=Y[ge].image[Q].image;Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,0,0,Ge.width,Ge.height,Be,Me,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,it,Ge.width,Ge.height,0,Be,Me,Ge.data)}}else{Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Be,Me,ye[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,it,Be,Me,ye[Q]);for(let ge=0;ge<Y.length;ge++){let pe=Y[ge];Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,0,0,Be,Me,pe.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,it,Be,Me,pe.image[Q])}}}p(w)&&f(n.TEXTURE_CUBE_MAP),J.__version=ee.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ee(P,w,V,j,ee,J){let Ce=r.convert(V.format,V.colorSpace),de=r.convert(V.type),_e=b(V.internalFormat,Ce,de,V.colorSpace),ot=i.get(w),re=i.get(V);if(re.__renderTarget=w,!ot.__hasExternalTextures){let ye=Math.max(1,w.width>>J),Ue=Math.max(1,w.height>>J);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,J,_e,ye,Ue,w.depth,0,Ce,de,null):t.texImage2D(ee,J,_e,ye,Ue,0,Ce,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),nt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,ee,re.__webglTexture,0,tt(w)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,ee,re.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(P,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let j=w.depthTexture,ee=j&&j.isDepthTexture?j.type:null,J=M(w.stencilBuffer,ee),Ce=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=tt(w);nt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,J,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,J,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,P)}else{let j=w.textures;for(let ee=0;ee<j.length;ee++){let J=j[ee],Ce=r.convert(J.format,J.colorSpace),de=r.convert(J.type),_e=b(J.internalFormat,Ce,de,J.colorSpace),ot=tt(w);V&&nt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,_e,w.width,w.height):nt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,_e,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,_e,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);let ee=j.__webglTexture,J=tt(w);if(w.depthTexture.format===vr)nt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(w.depthTexture.format===Tr)nt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ke(P){let w=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let ee=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),w.__depthDisposeCallback=ee}w.__boundDepthTexture=j}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Fe(w.__webglFramebuffer,P)}else if(V){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=n.createRenderbuffer(),fe(w.__webglDepthbuffer[j],P,!1);else{let ee=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,J)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),fe(w.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(P,w,V){let j=i.get(P);w!==void 0&&Ee(j.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ke(P)}function zt(P){let w=P.texture,V=i.get(P),j=i.get(w);P.addEventListener("dispose",R);let ee=P.textures,J=P.isWebGLCubeRenderTarget===!0,Ce=ee.length>1;if(Ce||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=w.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let de=0;de<6;de++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[de]=[];for(let _e=0;_e<w.mipmaps.length;_e++)V.__webglFramebuffer[de][_e]=n.createFramebuffer()}else V.__webglFramebuffer[de]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let de=0;de<w.mipmaps.length;de++)V.__webglFramebuffer[de]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let de=0,_e=ee.length;de<_e;de++){let ot=i.get(ee[de]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&nt(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let de=0;de<ee.length;de++){let _e=ee[de];V.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[de]);let ot=r.convert(_e.format,_e.colorSpace),re=r.convert(_e.type),ye=b(_e.internalFormat,ot,re,_e.colorSpace,P.isXRRenderTarget===!0),Ue=tt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,ye,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,V.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),ze(n.TEXTURE_CUBE_MAP,w);for(let de=0;de<6;de++)if(w.mipmaps&&w.mipmaps.length>0)for(let _e=0;_e<w.mipmaps.length;_e++)Ee(V.__webglFramebuffer[de][_e],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else Ee(V.__webglFramebuffer[de],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);p(w)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let de=0,_e=ee.length;de<_e;de++){let ot=ee[de],re=i.get(ot);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),ze(n.TEXTURE_2D,ot),Ee(V.__webglFramebuffer,P,ot,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,0),p(ot)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,j.__webglTexture),ze(de,w),w.mipmaps&&w.mipmaps.length>0)for(let _e=0;_e<w.mipmaps.length;_e++)Ee(V.__webglFramebuffer[_e],P,w,n.COLOR_ATTACHMENT0,de,_e);else Ee(V.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,de,0);p(w)&&f(de),t.unbindTexture()}P.depthBuffer&&ke(P)}function rt(P){let w=P.textures;for(let V=0,j=w.length;V<j;V++){let ee=w[V];if(p(ee)){let J=y(P),Ce=i.get(ee).__webglTexture;t.bindTexture(J,Ce),f(J),t.unbindTexture()}}}let qt=[],z=[];function Fn(P){if(P.samples>0){if(nt(P)===!1){let w=P.textures,V=P.width,j=P.height,ee=n.COLOR_BUFFER_BIT,J=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(P),de=w.length>1;if(de)for(let _e=0;_e<w.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let _e=0;_e<w.length;_e++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[_e]);let ot=i.get(w[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,ee,n.NEAREST),c===!0&&(qt.length=0,z.length=0,qt.push(n.COLOR_ATTACHMENT0+_e),P.depthBuffer&&P.resolveDepthBuffer===!1&&(qt.push(J),z.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let _e=0;_e<w.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[_e]);let ot=i.get(w[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,ot,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function tt(P){return Math.min(s.maxSamples,P.samples)}function nt(P){let w=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function De(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Ct(P,w){let V=P.colorSpace,j=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==zr&&V!==ns&&(at.getTransfer(V)===_t?(j!==ei||ee!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=v,this.resetTextureUnits=H,this.setTexture2D=G,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=B,this.rebindTextures=Je,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Fn,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=nt}function C_(n,e){function t(i,s=ns){let r,o=at.getTransfer(s);if(i===Di)return n.UNSIGNED_BYTE;if(i===_u)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===np)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ep)return n.BYTE;if(i===tp)return n.SHORT;if(i===So)return n.UNSIGNED_SHORT;if(i===vu)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===Fs)return n.HALF_FLOAT;if(i===ip)return n.ALPHA;if(i===sp)return n.RGB;if(i===ei)return n.RGBA;if(i===rp)return n.LUMINANCE;if(i===op)return n.LUMINANCE_ALPHA;if(i===vr)return n.DEPTH_COMPONENT;if(i===Tr)return n.DEPTH_STENCIL;if(i===Lo)return n.RED;if(i===Mu)return n.RED_INTEGER;if(i===ap)return n.RG;if(i===bu)return n.RG_INTEGER;if(i===Su)return n.RGBA_INTEGER;if(i===za||i===Ha||i===ka||i===Va)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oh||i===ah||i===ch||i===lh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hh||i===uh||i===fh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hh||i===uh)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dh||i===ph||i===mh||i===gh||i===xh||i===vh||i===_h||i===yh||i===Mh||i===bh||i===Sh||i===Eh||i===wh||i===Th)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ph)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_h)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Th)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ga||i===Ah||i===Rh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ga)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cp||i===Ch||i===Ih||i===Ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Xh=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ht=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},I_={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,i),f=this._getHandJoint(l,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],m=h.position.distanceTo(u.position),d=.02,_=.005;l.inputState.pinching&&m>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Ln,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gt({vertexShader:P_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new Rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends rs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,m=null,d=null,_=null,g=new qh,p=t.getContextAttributes(),f=null,y=null,b=[],M=[],I=new he,A=null,R=new cn;R.viewport=new yt;let C=new cn;C.viewport=new yt;let E=[R,C],S=new Xh,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=b[$];return se===void 0&&(se=new yo,b[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=b[$];return se===void 0&&(se=new yo,b[$]=se),se.getGripSpace()},this.getHand=function($){let se=b[$];return se===void 0&&(se=new yo,b[$]=se),se.getHandSpace()};function v($){let se=M.indexOf($.inputSource);if(se===-1)return;let Ee=b[se];Ee!==void 0&&(Ee.update($.inputSource,$.frame,l||o),Ee.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",v),s.removeEventListener("selectstart",v),s.removeEventListener("selectend",v),s.removeEventListener("squeeze",v),s.removeEventListener("squeezestart",v),s.removeEventListener("squeezeend",v),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let $=0;$<b.length;$++){let se=M[$];se!==null&&(M[$]=null,b[$].disconnect(se))}D=null,H=null,g.reset(),e.setRenderTarget(f),d=null,m=null,u=null,s=null,y=null,xt.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",v),s.addEventListener("selectstart",v),s.addEventListener("selectend",v),s.addEventListener("squeeze",v),s.addEventListener("squeezestart",v),s.addEventListener("squeezeend",v),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let se={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new pn(d.framebufferWidth,d.framebufferHeight,{format:ei,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let se=null,Ee=null,fe=null;p.depth&&(fe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=p.stencil?Tr:vr,Ee=p.stencil?wr:Ui);let Fe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=new XRWebGLBinding(s,t),m=u.createProjectionLayer(Fe),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),y=new pn(m.textureWidth,m.textureHeight,{format:ei,type:Di,depthTexture:new Ir(m.textureWidth,m.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G($){for(let se=0;se<$.removed.length;se++){let Ee=$.removed[se],fe=M.indexOf(Ee);fe>=0&&(M[fe]=null,b[fe].disconnect(Ee))}for(let se=0;se<$.added.length;se++){let Ee=$.added[se],fe=M.indexOf(Ee);if(fe===-1){for(let ke=0;ke<b.length;ke++)if(ke>=M.length){M.push(Ee),fe=ke;break}else if(M[ke]===null){M[ke]=Ee,fe=ke;break}if(fe===-1)break}let Fe=b[fe];Fe&&Fe.connect(Ee)}}let k=new L,K=new L;function B($,se,Ee){k.setFromMatrixPosition(se.matrixWorld),K.setFromMatrixPosition(Ee.matrixWorld);let fe=k.distanceTo(K),Fe=se.projectionMatrix.elements,ke=Ee.projectionMatrix.elements,Je=Fe[14]/(Fe[10]-1),zt=Fe[14]/(Fe[10]+1),rt=(Fe[9]+1)/Fe[5],qt=(Fe[9]-1)/Fe[5],z=(Fe[8]-1)/Fe[0],Fn=(ke[8]+1)/ke[0],tt=Je*z,nt=Je*Fn,De=fe/(-z+Fn),Ct=De*-z;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ct),$.translateZ(De),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Fe[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let Pe=Je+De,P=zt+De,w=tt-Ct,V=nt+(fe-Ct),j=rt*zt/P*Pe,ee=qt*zt/P*Pe;$.projectionMatrix.makePerspective(w,V,j,ee,Pe,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ie($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,Ee=$.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(Ee=g.depthFar)),S.near=C.near=R.near=se,S.far=C.far=R.far=Ee,(D!==S.near||H!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,H=S.far),R.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,S.layers.mask=R.layers.mask|C.layers.mask;let fe=$.parent,Fe=S.cameras;ie(S,fe);for(let ke=0;ke<Fe.length;ke++)ie(Fe[ke],fe);Fe.length===2?B(S,R,C):S.projectionMatrix.copy(R.projectionMatrix),le($,S,fe)};function le($,se,Ee){Ee===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(Ee.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=qa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(m===null&&d===null))return c},this.setFoveation=function($){c=$,m!==null&&(m.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let ve=null;function ze($,se){if(h=se.getViewerPose(l||o),_=se,h!==null){let Ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let fe=!1;Ee.length!==S.cameras.length&&(S.cameras.length=0,fe=!0);for(let ke=0;ke<Ee.length;ke++){let Je=Ee[ke],zt=null;if(d!==null)zt=d.getViewport(Je);else{let qt=u.getViewSubImage(m,Je);zt=qt.viewport,ke===0&&(e.setRenderTargetTextures(y,qt.colorTexture,m.ignoreDepthValues?void 0:qt.depthStencilTexture),e.setRenderTarget(y))}let rt=E[ke];rt===void 0&&(rt=new cn,rt.layers.enable(ke),rt.viewport=new yt,E[ke]=rt),rt.matrix.fromArray(Je.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Je.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(zt.x,zt.y,zt.width,zt.height),ke===0&&(S.matrix.copy(rt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),fe===!0&&S.cameras.push(rt)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){let ke=u.getDepthInformation(Ee[0]);ke&&ke.isValid&&ke.texture&&g.init(e,ke,s.renderState)}}for(let Ee=0;Ee<b.length;Ee++){let fe=M[Ee],Fe=b[Ee];fe!==null&&Fe!==void 0&&Fe.update(fe,se,l||o)}ve&&ve($,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),_=null}let xt=new pp;xt.setAnimationLoop(ze),this.setAnimationLoop=function($){ve=$},this.dispose=function(){}}},Ts=new di,D_=new Ke;function U_(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,dp(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,b,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),m(p,f),f.isMeshPhysicalMaterial&&d(p,f,M)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),g(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,y,b):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===ln&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===ln&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=e.get(f),b=y.envMap,M=y.envMapRotation;b&&(p.envMap.value=b,Ts.copy(M),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),p.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(Ts)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,y,b){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=b*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function m(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,y){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){let y=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let M=b.program;i.uniformBlockBinding(y,M)}function l(y,b){let M=s[y.id];M===void 0&&(_(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",p));let I=b.program;i.updateUBOMapping(y,I);let A=e.render.frame;r[y.id]!==A&&(m(y),r[y.id]=A)}function h(y){let b=u();y.__bindingPointIndex=b;let M=n.createBuffer(),I=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(y){let b=s[y.id],M=y.uniforms,I=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,R=M.length;A<R;A++){let C=Array.isArray(M[A])?M[A]:[M[A]];for(let E=0,S=C.length;E<S;E++){let D=C[E];if(d(D,A,E,I)===!0){let H=D.__offset,v=Array.isArray(D.value)?D.value:[D.value],U=0;for(let G=0;G<v.length;G++){let k=v[G],K=g(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,H+U,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,U),U+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,b,M,I){let A=y.value,R=b+"_"+M;if(I[R]===void 0)return typeof A=="number"||typeof A=="boolean"?I[R]=A:I[R]=A.clone(),!0;{let C=I[R];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return I[R]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function _(y){let b=y.uniforms,M=0,I=16;for(let R=0,C=b.length;R<C;R++){let E=Array.isArray(b[R])?b[R]:[b[R]];for(let S=0,D=E.length;S<D;S++){let H=E[S],v=Array.isArray(H.value)?H.value:[H.value];for(let U=0,G=v.length;U<G;U++){let k=v[U],K=g(k),B=M%I,ie=B%K.boundary,le=B+ie;M+=ie,le!==0&&I-le<K.storage&&(M+=I-le),H.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=M,M+=K.storage}}}let A=M%I;return A>0&&(M+=I-A),y.__size=M,y.__cache={},this}function g(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function p(y){let b=y.target;b.removeEventListener("dispose",p);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var tc=class{constructor(e={}){let{canvas:t=z0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let _=new Uint32Array(4),g=new Int32Array(4),p=null,f=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zn,this.toneMapping=ui,this.toneMappingExposure=1;let M=this,I=!1,A=0,R=0,C=null,E=-1,S=null,D=new yt,H=new yt,v=null,U=new xe(0),G=0,k=t.width,K=t.height,B=1,ie=null,le=null,ve=new yt(0,0,k,K),ze=new yt(0,0,k,K),xt=!1,$=new To,se=!1,Ee=!1,fe=new Ke,Fe=new Ke,ke=new L,Je=new yt,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function qt(){return C===null?B:1}let z=i;function Fn(T,F){return t.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",pe,!1),z===null){let F="webgl2";if(z=Fn(F,T),z===null)throw Fn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let tt,nt,De,Ct,Pe,P,w,V,j,ee,J,Ce,de,_e,ot,re,ye,Ue,Be,Me,it,Ye,wt,N;function ue(){tt=new K1(z),tt.init(),Ye=new C_(z,tt),nt=new X1(z,tt,e,Ye),De=new T_(z,tt),nt.reverseDepthBuffer&&m&&De.buffers.depth.setReversed(!0),Ct=new ev(z),Pe=new d_,P=new R_(z,tt,De,Pe,nt,Ye,Ct),w=new Y1(M),V=new J1(M),j=new ag(z),wt=new G1(z,j),ee=new j1(z,j,Ct,wt),J=new nv(z,ee,j,Ct),Be=new tv(z,nt,P),re=new q1(Pe),Ce=new f_(M,w,V,tt,nt,wt,re),de=new U_(M,Pe),_e=new m_,ot=new M_(tt),Ue=new V1(M,w,V,De,J,d,c),ye=new E_(M,J,nt),N=new N_(z,Ct,nt,De),Me=new W1(z,tt,Ct),it=new Q1(z,tt,Ct),Ct.programs=Ce.programs,M.capabilities=nt,M.extensions=tt,M.properties=Pe,M.renderLists=_e,M.shadowMap=ye,M.state=De,M.info=Ct}ue();let Y=new Yh(M,z);this.xr=Y,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=tt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=tt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(k,K,!1))},this.getSize=function(T){return T.set(k,K)},this.setSize=function(T,F,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=T,K=F,t.width=Math.floor(T*B),t.height=Math.floor(F*B),W===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(k*B,K*B).floor()},this.setDrawingBufferSize=function(T,F,W){k=T,K=F,B=W,t.width=Math.floor(T*W),t.height=Math.floor(F*W),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(ve)},this.setViewport=function(T,F,W,X){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,F,W,X),De.viewport(D.copy(ve).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(ze)},this.setScissor=function(T,F,W,X){T.isVector4?ze.set(T.x,T.y,T.z,T.w):ze.set(T,F,W,X),De.scissor(H.copy(ze).multiplyScalar(B).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(T){De.setScissorTest(xt=T)},this.setOpaqueSort=function(T){ie=T},this.setTransparentSort=function(T){le=T},this.getClearColor=function(T){return T.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(T=!0,F=!0,W=!0){let X=0;if(T){let O=!1;if(C!==null){let oe=C.texture.format;O=oe===Su||oe===bu||oe===Mu}if(O){let oe=C.texture.type,me=oe===Di||oe===Ui||oe===So||oe===wr||oe===_u||oe===yu,we=Ue.getClearColor(),Te=Ue.getClearAlpha(),He=we.r,We=we.g,Ae=we.b;me?(_[0]=He,_[1]=We,_[2]=Ae,_[3]=Te,z.clearBufferuiv(z.COLOR,0,_)):(g[0]=He,g[1]=We,g[2]=Ae,g[3]=Te,z.clearBufferiv(z.COLOR,0,g))}else X|=z.COLOR_BUFFER_BIT}F&&(X|=z.DEPTH_BUFFER_BIT),W&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),_e.dispose(),ot.dispose(),Pe.dispose(),w.dispose(),V.dispose(),J.dispose(),wt.dispose(),N.dispose(),Ce.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Lf),Y.removeEventListener("sessionend",Df),ys.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let T=Ct.autoReset,F=ye.enabled,W=ye.autoUpdate,X=ye.needsUpdate,O=ye.type;ue(),Ct.autoReset=T,ye.enabled=F,ye.autoUpdate=W,ye.needsUpdate=X,ye.type=O}function pe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ge(T){let F=T.target;F.removeEventListener("dispose",Ge),Vt(F)}function Vt(T){un(T),Pe.remove(T)}function un(T){let F=Pe.get(T).programs;F!==void 0&&(F.forEach(function(W){Ce.releaseProgram(W)}),T.isShaderMaterial&&Ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,W,X,O,oe){F===null&&(F=zt);let me=O.isMesh&&O.matrixWorld.determinant()<0,we=$m(T,F,W,X,O);De.setMaterial(X,me);let Te=W.index,He=1;if(X.wireframe===!0){if(Te=ee.getWireframeAttribute(W),Te===void 0)return;He=2}let We=W.drawRange,Ae=W.attributes.position,ct=We.start*He,Tt=(We.start+We.count)*He;oe!==null&&(ct=Math.max(ct,oe.start*He),Tt=Math.min(Tt,(oe.start+oe.count)*He)),Te!==null?(ct=Math.max(ct,0),Tt=Math.min(Tt,Te.count)):Ae!=null&&(ct=Math.max(ct,0),Tt=Math.min(Tt,Ae.count));let It=Tt-ct;if(It<0||It===1/0)return;wt.setup(O,X,we,W,Te);let bn,mt=Me;if(Te!==null&&(bn=j.get(Te),mt=it,mt.setIndex(bn)),O.isMesh)X.wireframe===!0?(De.setLineWidth(X.wireframeLinewidth*qt()),mt.setMode(z.LINES)):mt.setMode(z.TRIANGLES);else if(O.isLine){let Ie=X.linewidth;Ie===void 0&&(Ie=1),De.setLineWidth(Ie*qt()),O.isLineSegments?mt.setMode(z.LINES):O.isLineLoop?mt.setMode(z.LINE_LOOP):mt.setMode(z.LINE_STRIP)}else O.isPoints?mt.setMode(z.POINTS):O.isSprite&&mt.setMode(z.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)mt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))mt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ie=O._multiDrawStarts,bi=O._multiDrawCounts,gt=O._multiDrawCount,Jn=Te?j.get(Te).bytesPerElement:1,er=Pe.get(X).currentProgram.getUniforms();for(let Rn=0;Rn<gt;Rn++)er.setValue(z,"_gl_DrawID",Rn),mt.render(Ie[Rn]/Jn,bi[Rn])}else if(O.isInstancedMesh)mt.renderInstances(ct,It,O.count);else if(W.isInstancedBufferGeometry){let Ie=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,bi=Math.min(W.instanceCount,Ie);mt.renderInstances(ct,It,bi)}else mt.render(ct,It)};function vt(T,F,W){T.transparent===!0&&T.side===En&&T.forceSinglePass===!1?(T.side=ln,T.needsUpdate=!0,ha(T,F,W),T.side=ss,T.needsUpdate=!0,ha(T,F,W),T.side=En):ha(T,F,W)}this.compile=function(T,F,W=null){W===null&&(W=T),f=ot.get(W),f.init(F),b.push(f),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),T!==W&&T.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let X=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let oe=O.material;if(oe)if(Array.isArray(oe))for(let me=0;me<oe.length;me++){let we=oe[me];vt(we,W,O),X.add(we)}else vt(oe,W,O),X.add(oe)}),b.pop(),f=null,X},this.compileAsync=function(T,F,W=null){let X=this.compile(T,F,W);return new Promise(O=>{function oe(){if(X.forEach(function(me){Pe.get(me).currentProgram.isReady()&&X.delete(me)}),X.size===0){O(T);return}setTimeout(oe,10)}tt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let $n=null;function Mi(T){$n&&$n(T)}function Lf(){ys.stop()}function Df(){ys.start()}let ys=new pp;ys.setAnimationLoop(Mi),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(T){$n=T,Y.setAnimationLoop(T),T===null?ys.stop():ys.start()},Y.addEventListener("sessionstart",Lf),Y.addEventListener("sessionend",Df),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,F,C),f=ot.get(T,b.length),f.init(F),b.push(f),Fe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),$.setFromProjectionMatrix(Fe),Ee=this.localClippingEnabled,se=re.init(this.clippingPlanes,Ee),p=_e.get(T,y.length),p.init(),y.push(p),Y.enabled===!0&&Y.isPresenting===!0){let oe=M.xr.getDepthSensingMesh();oe!==null&&ul(oe,F,-1/0,M.sortObjects)}ul(T,F,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(ie,le),rt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,rt&&Ue.addToRenderList(p,T),this.info.render.frame++,se===!0&&re.beginShadows();let W=f.state.shadowsArray;ye.render(W,T,F),se===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=p.opaque,O=p.transmissive;if(f.setupLights(),F.isArrayCamera){let oe=F.cameras;if(O.length>0)for(let me=0,we=oe.length;me<we;me++){let Te=oe[me];Nf(X,O,T,Te)}rt&&Ue.render(T);for(let me=0,we=oe.length;me<we;me++){let Te=oe[me];Uf(p,T,Te,Te.viewport)}}else O.length>0&&Nf(X,O,T,F),rt&&Ue.render(T),Uf(p,T,F);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(M,T,F),wt.resetDefaultState(),E=-1,S=null,b.pop(),b.length>0?(f=b[b.length-1],se===!0&&re.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function ul(T,F,W,X){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){X&&Je.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Fe);let me=J.update(T),we=T.material;we.visible&&p.push(T,me,we,W,Je.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){let me=J.update(T),we=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Je.copy(T.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Je.copy(me.boundingSphere.center)),Je.applyMatrix4(T.matrixWorld).applyMatrix4(Fe)),Array.isArray(we)){let Te=me.groups;for(let He=0,We=Te.length;He<We;He++){let Ae=Te[He],ct=we[Ae.materialIndex];ct&&ct.visible&&p.push(T,me,ct,W,Je.z,Ae)}}else we.visible&&p.push(T,me,we,W,Je.z,null)}}let oe=T.children;for(let me=0,we=oe.length;me<we;me++)ul(oe[me],F,W,X)}function Uf(T,F,W,X){let O=T.opaque,oe=T.transmissive,me=T.transparent;f.setupLightsView(W),se===!0&&re.setGlobalState(M.clippingPlanes,W),X&&De.viewport(D.copy(X)),O.length>0&&la(O,F,W),oe.length>0&&la(oe,F,W),me.length>0&&la(me,F,W),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Nf(T,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new pn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Fs:Di,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let oe=f.state.transmissionRenderTarget[X.id],me=X.viewport||D;oe.setSize(me.z,me.w);let we=M.getRenderTarget();M.setRenderTarget(oe),M.getClearColor(U),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),rt&&Ue.render(W);let Te=M.toneMapping;M.toneMapping=ui;let He=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),se===!0&&re.setGlobalState(M.clippingPlanes,X),la(T,W,X),P.updateMultisampleRenderTarget(oe),P.updateRenderTargetMipmap(oe),tt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Ae=0,ct=F.length;Ae<ct;Ae++){let Tt=F[Ae],It=Tt.object,bn=Tt.geometry,mt=Tt.material,Ie=Tt.group;if(mt.side===En&&It.layers.test(X.layers)){let bi=mt.side;mt.side=ln,mt.needsUpdate=!0,Ff(It,W,X,bn,mt,Ie),mt.side=bi,mt.needsUpdate=!0,We=!0}}We===!0&&(P.updateMultisampleRenderTarget(oe),P.updateRenderTargetMipmap(oe))}M.setRenderTarget(we),M.setClearColor(U,G),He!==void 0&&(X.viewport=He),M.toneMapping=Te}function la(T,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,oe=T.length;O<oe;O++){let me=T[O],we=me.object,Te=me.geometry,He=X===null?me.material:X,We=me.group;we.layers.test(W.layers)&&Ff(we,F,W,Te,He,We)}}function Ff(T,F,W,X,O,oe){T.onBeforeRender(M,F,W,X,O,oe),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(M,F,W,X,T,oe),O.transparent===!0&&O.side===En&&O.forceSinglePass===!1?(O.side=ln,O.needsUpdate=!0,M.renderBufferDirect(W,F,X,O,T,oe),O.side=ss,O.needsUpdate=!0,M.renderBufferDirect(W,F,X,O,T,oe),O.side=En):M.renderBufferDirect(W,F,X,O,T,oe),T.onAfterRender(M,F,W,X,O,oe)}function ha(T,F,W){F.isScene!==!0&&(F=zt);let X=Pe.get(T),O=f.state.lights,oe=f.state.shadowsArray,me=O.state.version,we=Ce.getParameters(T,O.state,oe,F,W),Te=Ce.getProgramCacheKey(we),He=X.programs;X.environment=T.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(T.isMeshStandardMaterial?V:w).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",Ge),He=new Map,X.programs=He);let We=He.get(Te);if(We!==void 0){if(X.currentProgram===We&&X.lightsStateVersion===me)return Bf(T,we),We}else we.uniforms=Ce.getUniforms(T),T.onBeforeCompile(we,M),We=Ce.acquireProgram(we,Te),He.set(Te,We),X.uniforms=we.uniforms;let Ae=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ae.clippingPlanes=re.uniform),Bf(T,we),X.needsLights=Km(T),X.lightsStateVersion=me,X.needsLights&&(Ae.ambientLightColor.value=O.state.ambient,Ae.lightProbe.value=O.state.probe,Ae.directionalLights.value=O.state.directional,Ae.directionalLightShadows.value=O.state.directionalShadow,Ae.spotLights.value=O.state.spot,Ae.spotLightShadows.value=O.state.spotShadow,Ae.rectAreaLights.value=O.state.rectArea,Ae.ltc_1.value=O.state.rectAreaLTC1,Ae.ltc_2.value=O.state.rectAreaLTC2,Ae.pointLights.value=O.state.point,Ae.pointLightShadows.value=O.state.pointShadow,Ae.hemisphereLights.value=O.state.hemi,Ae.directionalShadowMap.value=O.state.directionalShadowMap,Ae.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ae.spotShadowMap.value=O.state.spotShadowMap,Ae.spotLightMatrix.value=O.state.spotLightMatrix,Ae.spotLightMap.value=O.state.spotLightMap,Ae.pointShadowMap.value=O.state.pointShadowMap,Ae.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=We,X.uniformsList=null,We}function Of(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=yr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Bf(T,F){let W=Pe.get(T);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function $m(T,F,W,X,O){F.isScene!==!0&&(F=zt),P.resetTextureUnits();let oe=F.fog,me=X.isMeshStandardMaterial?F.environment:null,we=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:zr,Te=(X.isMeshStandardMaterial?V:w).get(X.envMap||me),He=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,We=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ae=!!W.morphAttributes.position,ct=!!W.morphAttributes.normal,Tt=!!W.morphAttributes.color,It=ui;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(It=M.toneMapping);let bn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,mt=bn!==void 0?bn.length:0,Ie=Pe.get(X),bi=f.state.lights;if(se===!0&&(Ee===!0||T!==S)){let On=T===S&&X.id===E;re.setState(X,T,On)}let gt=!1;X.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==bi.state.version||Ie.outputColorSpace!==we||O.isBatchedMesh&&Ie.batching===!1||!O.isBatchedMesh&&Ie.batching===!0||O.isBatchedMesh&&Ie.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ie.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ie.instancing===!1||!O.isInstancedMesh&&Ie.instancing===!0||O.isSkinnedMesh&&Ie.skinning===!1||!O.isSkinnedMesh&&Ie.skinning===!0||O.isInstancedMesh&&Ie.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ie.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ie.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ie.instancingMorph===!1&&O.morphTexture!==null||Ie.envMap!==Te||X.fog===!0&&Ie.fog!==oe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==re.numPlanes||Ie.numIntersection!==re.numIntersection)||Ie.vertexAlphas!==He||Ie.vertexTangents!==We||Ie.morphTargets!==Ae||Ie.morphNormals!==ct||Ie.morphColors!==Tt||Ie.toneMapping!==It||Ie.morphTargetsCount!==mt)&&(gt=!0):(gt=!0,Ie.__version=X.version);let Jn=Ie.currentProgram;gt===!0&&(Jn=ha(X,F,O));let er=!1,Rn=!1,oo=!1,Pt=Jn.getUniforms(),ci=Ie.uniforms;if(De.useProgram(Jn.program)&&(er=!0,Rn=!0,oo=!0),X.id!==E&&(E=X.id,Rn=!0),er||S!==T){De.buffers.depth.getReversed()?(fe.copy(T.projectionMatrix),k0(fe),V0(fe),Pt.setValue(z,"projectionMatrix",fe)):Pt.setValue(z,"projectionMatrix",T.projectionMatrix),Pt.setValue(z,"viewMatrix",T.matrixWorldInverse);let Zi=Pt.map.cameraPosition;Zi!==void 0&&Zi.setValue(z,ke.setFromMatrixPosition(T.matrixWorld)),nt.logarithmicDepthBuffer&&Pt.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Pt.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Rn=!0,oo=!0)}if(O.isSkinnedMesh){Pt.setOptional(z,O,"bindMatrix"),Pt.setOptional(z,O,"bindMatrixInverse");let On=O.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Pt.setValue(z,"boneTexture",On.boneTexture,P))}O.isBatchedMesh&&(Pt.setOptional(z,O,"batchingTexture"),Pt.setValue(z,"batchingTexture",O._matricesTexture,P),Pt.setOptional(z,O,"batchingIdTexture"),Pt.setValue(z,"batchingIdTexture",O._indirectTexture,P),Pt.setOptional(z,O,"batchingColorTexture"),O._colorsTexture!==null&&Pt.setValue(z,"batchingColorTexture",O._colorsTexture,P));let ao=W.morphAttributes;if((ao.position!==void 0||ao.normal!==void 0||ao.color!==void 0)&&Be.update(O,W,Jn),(Rn||Ie.receiveShadow!==O.receiveShadow)&&(Ie.receiveShadow=O.receiveShadow,Pt.setValue(z,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ci.envMap.value=Te,ci.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(ci.envMapIntensity.value=F.environmentIntensity),Rn&&(Pt.setValue(z,"toneMappingExposure",M.toneMappingExposure),Ie.needsLights&&Jm(ci,oo),oe&&X.fog===!0&&de.refreshFogUniforms(ci,oe),de.refreshMaterialUniforms(ci,X,B,K,f.state.transmissionRenderTarget[T.id]),yr.upload(z,Of(Ie),ci,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(yr.upload(z,Of(Ie),ci,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Pt.setValue(z,"center",O.center),Pt.setValue(z,"modelViewMatrix",O.modelViewMatrix),Pt.setValue(z,"normalMatrix",O.normalMatrix),Pt.setValue(z,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let On=X.uniformsGroups;for(let Zi=0,$i=On.length;Zi<$i;Zi++){let zf=On[Zi];N.update(zf,Jn),N.bind(zf,Jn)}}return Jn}function Jm(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Km(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,F,W){Pe.get(T.texture).__webglTexture=F,Pe.get(T.depthTexture).__webglTexture=W;let X=Pe.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){let W=Pe.get(T);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,W=0){C=T,A=F,R=W;let X=!0,O=null,oe=!1,me=!1;if(T){let Te=Pe.get(T);if(Te.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(z.FRAMEBUFFER,null),X=!1;else if(Te.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Te.__hasExternalTextures)P.rebindTextures(T,Pe.get(T.texture).__webglTexture,Pe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ae=T.depthTexture;if(Te.__boundDepthTexture!==Ae){if(Ae!==null&&Pe.has(Ae)&&(T.width!==Ae.image.width||T.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}let He=T.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(me=!0);let We=Pe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[F])?O=We[F][W]:O=We[F],oe=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?O=Pe.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?O=We[W]:O=We,D.copy(T.viewport),H.copy(T.scissor),v=T.scissorTest}else D.copy(ve).multiplyScalar(B).floor(),H.copy(ze).multiplyScalar(B).floor(),v=xt;if(De.bindFramebuffer(z.FRAMEBUFFER,O)&&X&&De.drawBuffers(T,O),De.viewport(D),De.scissor(H),De.setScissorTest(v),oe){let Te=Pe.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te.__webglTexture,W)}else if(me){let Te=Pe.get(T.texture),He=F||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Te.__webglTexture,W||0,He)}E=-1},this.readRenderTargetPixels=function(T,F,W,X,O,oe,me){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(we=we[me]),we){De.bindFramebuffer(z.FRAMEBUFFER,we);try{let Te=T.texture,He=Te.format,We=Te.type;if(!nt.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-X&&W>=0&&W<=T.height-O&&z.readPixels(F,W,X,O,Ye.convert(He),Ye.convert(We),oe)}finally{let Te=C!==null?Pe.get(C).__webglFramebuffer:null;De.bindFramebuffer(z.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(T,F,W,X,O,oe,me){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(we=we[me]),we){let Te=T.texture,He=Te.format,We=Te.type;if(!nt.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-X&&W>=0&&W<=T.height-O){De.bindFramebuffer(z.FRAMEBUFFER,we);let Ae=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ae),z.bufferData(z.PIXEL_PACK_BUFFER,oe.byteLength,z.STREAM_READ),z.readPixels(F,W,X,O,Ye.convert(He),Ye.convert(We),0);let ct=C!==null?Pe.get(C).__webglFramebuffer:null;De.bindFramebuffer(z.FRAMEBUFFER,ct);let Tt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await H0(z,Tt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ae),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,oe),z.deleteBuffer(Ae),z.deleteSync(Tt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,W=0){T.isTexture!==!0&&(vo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);let X=Math.pow(2,-W),O=Math.floor(T.image.width*X),oe=Math.floor(T.image.height*X),me=F!==null?F.x:0,we=F!==null?F.y:0;P.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,me,we,O,oe),De.unbindTexture()},this.copyTextureToTexture=function(T,F,W=null,X=null,O=0){T.isTexture!==!0&&(vo("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],F=arguments[2],O=arguments[3]||0,W=null);let oe,me,we,Te,He,We,Ae,ct,Tt,It=T.isCompressedTexture?T.mipmaps[O]:T.image;W!==null?(oe=W.max.x-W.min.x,me=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,Te=W.min.x,He=W.min.y,We=W.isBox3?W.min.z:0):(oe=It.width,me=It.height,we=It.depth||1,Te=0,He=0,We=0),X!==null?(Ae=X.x,ct=X.y,Tt=X.z):(Ae=0,ct=0,Tt=0);let bn=Ye.convert(F.format),mt=Ye.convert(F.type),Ie;F.isData3DTexture?(P.setTexture3D(F,0),Ie=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Ie=z.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Ie=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let bi=z.getParameter(z.UNPACK_ROW_LENGTH),gt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Jn=z.getParameter(z.UNPACK_SKIP_PIXELS),er=z.getParameter(z.UNPACK_SKIP_ROWS),Rn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,It.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,It.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Te),z.pixelStorei(z.UNPACK_SKIP_ROWS,He),z.pixelStorei(z.UNPACK_SKIP_IMAGES,We);let oo=T.isDataArrayTexture||T.isData3DTexture,Pt=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let ci=Pe.get(T),ao=Pe.get(F),On=Pe.get(ci.__renderTarget),Zi=Pe.get(ao.__renderTarget);De.bindFramebuffer(z.READ_FRAMEBUFFER,On.__webglFramebuffer),De.bindFramebuffer(z.DRAW_FRAMEBUFFER,Zi.__webglFramebuffer);for(let $i=0;$i<we;$i++)oo&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.get(T).__webglTexture,O,We+$i),T.isDepthTexture?(Pt&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.get(F).__webglTexture,O,Tt+$i),z.blitFramebuffer(Te,He,oe,me,Ae,ct,oe,me,z.DEPTH_BUFFER_BIT,z.NEAREST)):Pt?z.copyTexSubImage3D(Ie,O,Ae,ct,Tt+$i,Te,He,oe,me):z.copyTexSubImage2D(Ie,O,Ae,ct,Tt+$i,Te,He,oe,me);De.bindFramebuffer(z.READ_FRAMEBUFFER,null),De.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Pt?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Ie,O,Ae,ct,Tt,oe,me,we,bn,mt,It.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Ie,O,Ae,ct,Tt,oe,me,we,bn,It.data):z.texSubImage3D(Ie,O,Ae,ct,Tt,oe,me,we,bn,mt,It):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,O,Ae,ct,oe,me,bn,mt,It.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,O,Ae,ct,It.width,It.height,bn,It.data):z.texSubImage2D(z.TEXTURE_2D,O,Ae,ct,oe,me,bn,mt,It);z.pixelStorei(z.UNPACK_ROW_LENGTH,bi),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Jn),z.pixelStorei(z.UNPACK_SKIP_ROWS,er),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Rn),O===0&&F.generateMipmaps&&z.generateMipmap(Ie),De.unbindTexture()},this.copyTextureToTexture3D=function(T,F,W=null,X=null,O=0){return T.isTexture!==!0&&(vo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,T=arguments[2],F=arguments[3],O=arguments[4]||0),vo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,W,X,O)},this.initRenderTarget=function(T){Pe.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),De.unbindTexture()},this.resetState=function(){A=0,R=0,C=null,De.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var os=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Pr=class extends Ln{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Pn,h=Pn,u,m){super(null,o,a,c,l,h,s,r,u,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ao=class extends Lt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new Ke,zd=new Ke,La=[],Hd=new Ni,F_=new Ke,po=new Re,mo=new Fi,nc=class extends Re{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ao(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,F_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mr),Hd.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(Hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mr),mo.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(i),e.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),zd.multiplyMatrices(i,mr),po.matrixWorld=zd,po.raycast(e,La);for(let o=0,a=La.length;o<a;o++){let c=La[o];c.instanceId=r,c.object=this,t.push(c)}La.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(s*this.count),s,this.count,Lo,hi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Zh=class extends Oi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ic=new L,sc=new L,kd=new Ke,go=new wo,Da=new Fi,Vl=new L,Vd=new L,$h=class extends Yt{constructor(e=new lt,t=new Zh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ic.fromBufferAttribute(t,s-1),sc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ic.distanceTo(sc);e.setAttribute("lineDistance",new Oe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;kd.copy(s).invert(),go.copy(e.ray).applyMatrix4(kd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,m=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let g=d,p=_-1;g<p;g+=l){let f=h.getX(g),y=h.getX(g+1),b=Ua(this,e,go,c,f,y);b&&t.push(b)}if(this.isLineLoop){let g=h.getX(_-1),p=h.getX(d),f=Ua(this,e,go,c,g,p);f&&t.push(f)}}else{let d=Math.max(0,o.start),_=Math.min(m.count,o.start+o.count);for(let g=d,p=_-1;g<p;g+=l){let f=Ua(this,e,go,c,g,g+1);f&&t.push(f)}if(this.isLineLoop){let g=Ua(this,e,go,c,_-1,d);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ua(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(ic.fromBufferAttribute(o,s),sc.fromBufferAttribute(o,r),t.distanceSqToSegment(ic,sc,Vl,Vd)>i)return;Vl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Vl);if(!(c<e.near||c>e.far))return{distance:c,point:Vd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Gd=new L,Wd=new L,rc=class extends $h{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Gd.fromBufferAttribute(t,s),Wd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Gd.distanceTo(Wd);e.setAttribute("lineDistance",new Oe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ro=class extends Oi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xd=new Ke,Jh=new wo,Na=new Fi,Fa=new L,Lr=class extends Yt{constructor(e=new lt,t=new Ro){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;Xd.copy(s).invert(),Jh.copy(e.ray).applyMatrix4(Xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let m=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let _=m,g=d;_<g;_++){let p=l.getX(_);Fa.fromBufferAttribute(u,p),qd(Fa,p,c,s,e,t,this)}}else{let m=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let _=m,g=d;_<g;_++)Fa.fromBufferAttribute(u,_),qd(Fa,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qd(n,e,t,i,s,r,o){let a=Jh.distanceSqToPoint(n);if(a<t){let c=new L;Jh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],m=i[s+1]-h,d=(o-h)/m;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new he:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,s=[],r=[],o=[],a=new L,c=new Ke;for(let d=0;d<=e;d++){let _=d/e;s[d]=this.getTangentAt(_,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),m<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(an(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,_))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(an(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],d*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Co=class extends kn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=c-this.aX,d=l-this.aY;c=m*h-d*u+this.aX,l=m*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kh=class extends Co{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tu(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let m=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;m*=h,d*=h,s(o,a,m,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Oa=new L,Gl=new Tu,Wl=new Tu,Xl=new Tu,Dr=class extends kn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Oa.subVectors(s[0],s[1]).add(s[0]),l=Oa);let u=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Oa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(m),d),p=Math.pow(m.distanceToSquared(h),d);g<1e-4&&(g=1),_<1e-4&&(_=g),p<1e-4&&(p=g),Gl.initNonuniformCatmullRom(l.x,u.x,m.x,h.x,_,g,p),Wl.initNonuniformCatmullRom(l.y,u.y,m.y,h.y,_,g,p),Xl.initNonuniformCatmullRom(l.z,u.z,m.z,h.z,_,g,p)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(l.x,u.x,m.x,h.x,this.tension),Wl.initCatmullRom(l.y,u.y,m.y,h.y,this.tension),Xl.initCatmullRom(l.z,u.z,m.z,h.z,this.tension));return i.set(Gl.calc(c),Wl.calc(c),Xl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function O_(n,e){let t=1-n;return t*t*e}function B_(n,e){return 2*(1-n)*n*e}function z_(n,e){return n*n*e}function Mo(n,e,t,i){return O_(n,e)+B_(n,t)+z_(n,i)}function H_(n,e){let t=1-n;return t*t*t*e}function k_(n,e){let t=1-n;return 3*t*t*n*e}function V_(n,e){return 3*(1-n)*n*n*e}function G_(n,e){return n*n*n*e}function bo(n,e,t,i,s){return H_(n,e)+k_(n,t)+V_(n,i)+G_(n,s)}var oc=class extends kn{constructor(e=new he,t=new he,i=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(bo(e,s.x,r.x,o.x,a.x),bo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jh=class extends kn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(bo(e,s.x,r.x,o.x,a.x),bo(e,s.y,r.y,o.y,a.y),bo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends kn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qh=class extends kn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends kn{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Mo(e,s.x,r.x,o.x),Mo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends kn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Mo(e,s.x,r.x,o.x),Mo(e,s.y,r.y,o.y),Mo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Yd(a,c.x,l.x,h.x,u.x),Yd(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},eu=Object.freeze({__proto__:null,ArcCurve:Kh,CatmullRomCurve3:Dr,CubicBezierCurve:oc,CubicBezierCurve3:jh,EllipseCurve:Co,LineCurve:ac,LineCurve3:Qh,QuadraticBezierCurve:cc,QuadraticBezierCurve3:lc,SplineCurve:hc}),tu=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new eu[s.type]().fromJSON(s))}return this}},nu=class extends tu{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ac(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new cc(this.currentPoint.clone(),new he(e,t),new he(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new oc(this.currentPoint.clone(),new he(e,t),new he(i,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new hc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Co(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},iu=class n extends lt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=an(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new L,m=new he,d=new L,_=new L,g=new L,p=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,d.x=f*1,d.y=-p,d.z=f*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:p=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,d.x=f*1,d.y=-p,d.z=f*0,_.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(_)}for(let y=0;y<=t;y++){let b=i+y*h*s,M=Math.sin(b),I=Math.cos(b);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*M,u.y=e[A].y,u.z=e[A].x*I,o.push(u.x,u.y,u.z),m.x=y/t,m.y=A/(e.length-1),a.push(m.x,m.y);let R=c[3*A+0]*M,C=c[3*A+1],E=c[3*A+0]*I;l.push(R,C,E)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let M=b+y*e.length,I=M,A=M+e.length,R=M+e.length+1,C=M+1;r.push(I,A,C),r.push(R,C,A)}this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("uv",new Oe(a,2)),this.setAttribute("normal",new Oe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},uc=class n extends iu{constructor(e=1,t=1,i=4,s=8){let r=new nu;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},as=class n extends lt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new L,h=new he;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,m=3;u<=t;u++,m+=3){let d=i+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[m]/e+1)/2,h.y=(o[m+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dt=class n extends lt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],m=[],d=[],_=0,g=[],p=i/2,f=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(m,3)),this.setAttribute("uv",new Oe(d,2));function y(){let M=new L,I=new L,A=0,R=(t-e)/i;for(let C=0;C<=r;C++){let E=[],S=C/r,D=S*(t-e)+e;for(let H=0;H<=s;H++){let v=H/s,U=v*c+a,G=Math.sin(U),k=Math.cos(U);I.x=D*G,I.y=-S*i+p,I.z=D*k,u.push(I.x,I.y,I.z),M.set(G,R,k).normalize(),m.push(M.x,M.y,M.z),d.push(v,1-S),E.push(_++)}g.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){let S=g[E][C],D=g[E+1][C],H=g[E+1][C+1],v=g[E][C+1];(e>0||E!==0)&&(h.push(S,D,v),A+=3),(t>0||E!==r-1)&&(h.push(D,H,v),A+=3)}l.addGroup(f,A,0),f+=A}function b(M){let I=_,A=new he,R=new L,C=0,E=M===!0?e:t,S=M===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,p*S,0),m.push(0,S,0),d.push(.5,.5),_++;let D=_;for(let H=0;H<=s;H++){let U=H/s*c+a,G=Math.cos(U),k=Math.sin(U);R.x=E*k,R.y=p*S,R.z=E*G,u.push(R.x,R.y,R.z),m.push(0,S,0),A.x=G*.5+.5,A.y=k*.5*S+.5,d.push(A.x,A.y),_++}for(let H=0;H<s;H++){let v=I+H,U=D+H;M===!0?h.push(U,U+1,v):h.push(U+1,U,v),C+=3}l.addGroup(f,C,M===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fc=class n extends Dt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},dc=class n extends lt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new L,M=new L,I=new L;for(let A=0;A<t.length;A+=3)d(t[A+0],b),d(t[A+1],M),d(t[A+2],I),c(b,M,I,y)}function c(y,b,M,I){let A=I+1,R=[];for(let C=0;C<=A;C++){R[C]=[];let E=y.clone().lerp(M,C/A),S=b.clone().lerp(M,C/A),D=A-C;for(let H=0;H<=D;H++)H===0&&C===A?R[C][H]=E:R[C][H]=E.clone().lerp(S,H/D)}for(let C=0;C<A;C++)for(let E=0;E<2*(A-C)-1;E++){let S=Math.floor(E/2);E%2===0?(m(R[C][S+1]),m(R[C+1][S]),m(R[C][S])):(m(R[C][S+1]),m(R[C+1][S+1]),m(R[C+1][S]))}}function l(y){let b=new L;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let y=new L;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let M=p(y)/2/Math.PI+.5,I=f(y)/Math.PI+.5;o.push(M,1-I)}_(),u()}function u(){for(let y=0;y<o.length;y+=6){let b=o[y+0],M=o[y+2],I=o[y+4],A=Math.max(b,M,I),R=Math.min(b,M,I);A>.9&&R<.1&&(b<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),I<.2&&(o[y+4]+=1))}}function m(y){r.push(y.x,y.y,y.z)}function d(y,b){let M=y*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function _(){let y=new L,b=new L,M=new L,I=new L,A=new he,R=new he,C=new he;for(let E=0,S=0;E<r.length;E+=9,S+=6){y.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),A.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),I.copy(y).add(b).add(M).divideScalar(3);let D=p(I);g(A,S+0,y,D),g(R,S+2,b,D),g(C,S+4,M,D)}}function g(y,b,M,I){I<0&&y.x===1&&(o[b]=y.x-1),M.x===0&&M.z===0&&(o[b]=I/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Ur=class n extends dc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},pc=class n extends dc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Nr=class n extends lt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,m=(t-e)/s,d=new L,_=new he;for(let g=0;g<=s;g++){for(let p=0;p<=i;p++){let f=r+p/i*o;d.x=u*Math.cos(f),d.y=u*Math.sin(f),c.push(d.x,d.y,d.z),l.push(0,0,1),_.x=(d.x/t+1)/2,_.y=(d.y/t+1)/2,h.push(_.x,_.y)}u+=m}for(let g=0;g<s;g++){let p=g*(i+1);for(let f=0;f<i;f++){let y=f+p,b=y,M=y+i+1,I=y+i+2,A=y+1;a.push(b,M,A),a.push(M,I,A)}}this.setIndex(a),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ft=class n extends lt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,m=new L,d=[],_=[],g=[],p=[];for(let f=0;f<=i;f++){let y=[],b=f/i,M=0;f===0&&o===0?M=.5/t:f===i&&c===Math.PI&&(M=-.5/t);for(let I=0;I<=t;I++){let A=I/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+b*a),_.push(u.x,u.y,u.z),m.copy(u).normalize(),g.push(m.x,m.y,m.z),p.push(A+M,1-b),y.push(l++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){let b=h[f][y+1],M=h[f][y],I=h[f+1][y],A=h[f+1][y+1];(f!==0||o>0)&&d.push(b,M,A),(f!==i-1||c<Math.PI)&&d.push(M,I,A)}this.setIndex(d),this.setAttribute("position",new Oe(_,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pi=class n extends lt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,u=new L,m=new L;for(let d=0;d<=i;d++)for(let _=0;_<=s;_++){let g=_/s*r,p=d/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(g),u.y=(e+t*Math.cos(p))*Math.sin(g),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),m.subVectors(u,h).normalize(),c.push(m.x,m.y,m.z),l.push(_/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let _=1;_<=s;_++){let g=(s+1)*d+_-1,p=(s+1)*(d-1)+_-1,f=(s+1)*(d-1)+_,y=(s+1)*d+_;o.push(g,p,y),o.push(p,f,y)}this.setIndex(o),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var mc=class n extends lt{constructor(e=new lc(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new he,h=new L,u=[],m=[],d=[],_=[];g(),this.setIndex(_),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(m,3)),this.setAttribute("uv",new Oe(d,2));function g(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),y(),f()}function p(b){h=e.getPointAt(b/t,h);let M=o.normals[b],I=o.binormals[b];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,C=Math.sin(R),E=-Math.cos(R);c.x=E*M.x+C*I.x,c.y=E*M.y+C*I.y,c.z=E*M.z+C*I.z,c.normalize(),m.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let I=(s+1)*(b-1)+(M-1),A=(s+1)*b+(M-1),R=(s+1)*b+M,C=(s+1)*(b-1)+M;_.push(I,A,C),_.push(A,R,C)}}function y(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)l.x=b/t,l.y=M/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new eu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var mi=class extends Oi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lp,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ba(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function W_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},su=class extends Fr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gf,endingEnd:Gf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wf:r=e,a=2*t-i;break;case Xf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Wf:o=e,c=2*i-t;break;case Xf:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,d=this._weightNext,_=(i-t)/(s-t),g=_*_,p=g*_,f=-m*p+2*m*g-m*_,y=(1+m)*p+(-1.5-2*m)*g+(-.5+m)*_+1,b=(-1-d)*p+(1.5+d)*g+.5*_,M=d*p-d*g;for(let I=0;I!==a;++I)r[I]=f*o[h+I]+y*o[l+I]+b*o[c+I]+M*o[u+I];return r}},ru=class extends Fr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let m=0;m!==a;++m)r[m]=o[l+m]*u+o[c+m]*h;return r}},ou=class extends Fr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new su(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wa:t=this.InterpolantFactoryMethodDiscrete;break;case Lh:t=this.InterpolantFactoryMethodLinear;break;case dl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return Lh;case this.InterpolantFactoryMethodSmooth:return dl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&W_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,m=u-i,d=u+i;for(let _=0;_!==i;++_){let g=t[u+_];if(g!==t[m+_]||g!==t[d+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,m=o*i;for(let d=0;d!==i;++d)t[m+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Lh;var Ds=class extends ti{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Wa;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends ti{};au.prototype.ValueTypeName="color";var cu=class extends ti{};cu.prototype.ValueTypeName="number";var lu=class extends Fr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)fi.slerpFlat(r,0,o,l-a,o,l,c);return r}},gc=class extends ti{InterpolantFactoryMethodLinear(e){return new lu(this.times,this.values,this.getValueSize(),e)}};gc.prototype.ValueTypeName="quaternion";gc.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends ti{constructor(e,t,i){super(e,t,i)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Wa;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var hu=class extends ti{};hu.prototype.ValueTypeName="vector";var uu=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=l.length;u<m;u+=2){let d=l[u],_=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null}}},X_=new uu,fu=class{constructor(e){this.manager=e!==void 0?e:X_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Io=class extends Or{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ql=new Ke,Zd=new L,$d=new L,Po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new To,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zd),$d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($d),t.updateMatrixWorld(),ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},du=class extends Po{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=qa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},xc=class extends Or{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new du}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Jd=new Ke,xo=new L,Yl=new L,pu=class extends Po{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),xo.setFromMatrixPosition(e.matrixWorld),i.position.copy(xo),Yl.copy(i.position),Yl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Yl),i.updateMatrixWorld(),s.makeTranslation(-xo.x,-xo.y,-xo.z),Jd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jd)}},Ns=class extends Or{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new pu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},mu=class extends Po{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new mu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Au="\\[\\]\\.:\\/",q_=new RegExp("["+Au+"]","g"),Ru="[^"+Au+"]",Y_="[^"+Au.replace("\\.","")+"]",Z_=/((?:WC+[\/:])*)/.source.replace("WC",Ru),$_=/(WCOD+)?/.source.replace("WCOD",Y_),J_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),K_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),j_=new RegExp("^"+Z_+$_+J_+K_+"$"),Q_=["material","materials","bones","map"],gu=class{constructor(e,t,i){let s=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q_,"")}static parseTrackName(e){let t=j_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Q_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=gu;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Mc(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new lt,l=0;for(let h=0;h<n.length;++h){let u=n[h],m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let m=0;m<n.length;++m){let d=n[m].index;for(let _=0;_<d.count;++_)u.push(d.getX(_)+h);h+=n[m].attributes.position.count}c.setIndex(u)}for(let h in r){let u=yp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let m=0;m<u;++m){let d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][m]);let _=yp(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}return c}function yp(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Lt(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let m=0,d=h.count;m<d;m++)for(let _=0;_<t;_++){let g=h.getComponent(m,_);a.setComponent(m+u,_,g)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Mp(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],m=["setX","setY","setZ","setW"];for(let y=0,b=a.length;y<b;y++){let M=a[y],I=n.attributes[M];c[M]=new I.constructor(new I.array.constructor(I.count*I.itemSize),I.itemSize,I.normalized);let A=n.morphAttributes[M];A&&(l[M]||(l[M]=[]),A.forEach((R,C)=>{let E=new R.array.constructor(R.count*R.itemSize);l[M][C]=new R.constructor(E,R.itemSize,R.normalized)}))}let d=e*.5,_=Math.log10(1/e),g=Math.pow(10,_),p=d*g;for(let y=0;y<r;y++){let b=i?i.getX(y):y,M="";for(let I=0,A=a.length;I<A;I++){let R=a[I],C=n.getAttribute(R),E=C.itemSize;for(let S=0;S<E;S++)M+=`${~~(C[u[S]](b)*g+p)},`}if(M in t)h.push(t[M]);else{for(let I=0,A=a.length;I<A;I++){let R=a[I],C=n.getAttribute(R),E=n.morphAttributes[R],S=C.itemSize,D=c[R],H=l[R];for(let v=0;v<S;v++){let U=u[v],G=m[v];if(D[G](o,C[U](b)),E)for(let k=0,K=E.length;k<K;k++)H[k][G](o,E[k][U](b))}}t[M]=o,h.push(o),o++}}let f=n.clone();for(let y in n.attributes){let b=c[y];if(f.setAttribute(y,new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)),y in l)for(let M=0;M<l[y].length;M++){let I=l[y][M];f.morphAttributes[y][M]=new I.constructor(I.array.slice(0,o*I.itemSize),I.itemSize,I.normalized)}}return f.setIndex(h),f}function bp(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,s=[new L,new L,new L],r=new L,o=new L,a=new L,c=new L;function l(g){let p=~~(g.x*i),f=~~(g.y*i),y=~~(g.z*i);return`${p},${f},${y}`}let h=n.index?n.toNonIndexed():n,u=h.attributes.position,m={};for(let g=0,p=u.count/3;g<p;g++){let f=3*g,y=s[0].fromBufferAttribute(u,f+0),b=s[1].fromBufferAttribute(u,f+1),M=s[2].fromBufferAttribute(u,f+2);r.subVectors(M,b),o.subVectors(y,b);let I=new L().crossVectors(r,o).normalize();for(let A=0;A<3;A++){let R=s[A],C=l(R);C in m||(m[C]=[]),m[C].push(I)}}let d=new Float32Array(u.count*3),_=new Lt(d,3,!1);for(let g=0,p=u.count/3;g<p;g++){let f=3*g,y=s[0].fromBufferAttribute(u,f+0),b=s[1].fromBufferAttribute(u,f+1),M=s[2].fromBufferAttribute(u,f+2);r.subVectors(M,b),o.subVectors(y,b),a.crossVectors(r,o).normalize();for(let I=0;I<3;I++){let A=s[I],R=l(A),C=m[R];c.set(0,0,0);for(let E=0,S=C.length;E<S;E++){let D=C[E];a.dot(D)>t&&c.add(D)}c.normalize(),_.setXYZ(f+I,c.x,c.y,c.z)}}return h.setAttribute("normal",_),h}var{PI:be,sin:sn,cos:wn,abs:ni,min:Sc,max:ey,sign:Cu,floor:ty,hypot:pM,atan2:ny}=Math,Iu=(n,e,t)=>n+(e-n)*t,bc=4242,te=(n=0,e=1)=>(bc=bc*16807%2147483647,n+bc/2147483647*(e-n)),Dn=n=>{bc=n},ht=(n,e,t)=>n.map((i,s)=>Iu(i,e[s],t)),cs=1908257,Ut=7828330,Vn=3816255,Sp=n=>{let e=0;for(let t=0;t<n.length;t+=9){let[i,s,r,o,a,c,l,h,u]=n.slice(t,t+9);e+=i*(a*u-c*h)-s*(o*u-c*l)+r*(o*h-a*l)}if(e<0)for(let t=0;t<n.length;t+=9)for(let i=0;i<3;i++){let s=n[t+3+i];n[t+3+i]=n[t+6+i],n[t+6+i]=s}return n},je=class{constructor(){this.parts=[]}add(e,t,i=1,s=.7){e.deleteAttribute("uv"),e.deleteAttribute("normal"),e.index&&(e=e.toNonIndexed()),s?e=bp(e,s):e.computeVertexNormals();let r=new xe(t),o=e.attributes.position.count,a=new Float32Array(o*3);for(let c=0;c<o;c++)a[c*3]=r.r*i,a[c*3+1]=r.g*i,a[c*3+2]=r.b*i;return e.setAttribute("color",new Lt(a,3)),this.parts.push(e),this}box(e,t,i,s,r,o,a,c=1,l=0,h=.14,u=0,m=0){let d=Sc(s,r,o)*h,_=s/2,g=r/2,p=o/2,f=[],y=(C,E,S)=>f.push(new L(C,E,S))-1,b={};for(let C of[-1,1])for(let E of[-1,1])for(let S of[-1,1])b[[C,E,S]]=[y(C*_,E*(g-d),S*(p-d)),y(C*(_-d),E*g,S*(p-d)),y(C*(_-d),E*(g-d),S*p)];let M=[],I=(C,E,S)=>{let D=f[C],H=f[E],v=f[S];H.clone().sub(D).cross(v.clone().sub(D)).dot(D.clone().add(H).add(v))<0?M.push(...D,...v,...H):M.push(...D,...H,...v)},A=(C,E,S,D)=>{I(C,E,S),I(C,S,D)};for(let C of[-1,1])A(b[[C,-1,-1]][0],b[[C,1,-1]][0],b[[C,1,1]][0],b[[C,-1,1]][0]),A(b[[-1,C,-1]][1],b[[1,C,-1]][1],b[[1,C,1]][1],b[[-1,C,1]][1]),A(b[[-1,-1,C]][2],b[[1,-1,C]][2],b[[1,1,C]][2],b[[-1,1,C]][2]);for(let C of[-1,1])for(let E of[-1,1]){A(b[[C,E,-1]][0],b[[C,E,1]][0],b[[C,E,1]][1],b[[C,E,-1]][1]),A(b[[C,-1,E]][0],b[[C,1,E]][0],b[[C,1,E]][2],b[[C,-1,E]][2]),A(b[[-1,C,E]][1],b[[1,C,E]][1],b[[1,C,E]][2],b[[-1,C,E]][2]);for(let S of[-1,1])I(...b[[C,E,S]])}let R=new lt;return R.setAttribute("position",new Oe(M,3)),m&&R.rotateX(m),u&&R.rotateY(u),l&&R.rotateZ(l),this.add(R.translate(e,t,i),a,c,0)}tube(e,t,i,s,r,o,a,c=20,l=!1,h){let u=new Dt(r,s,o,c,1,l);return u.rotateX(be/2),this.add(u.translate(e,t,i),a,h)}loft(e,t,i=28,s){let r=[],o=l=>Array.from({length:i},(h,u)=>{let m=u/i*be*2,d=2/(l[5]||2.4),_=wn(m),g=sn(m);return[l[1]+Cu(_)*ni(_)**d*l[3],l[2]+Cu(g)*ni(g)**d*l[4],l[0]]}),a=e.map(o);for(let l=0;l<a.length-1;l++)for(let h=0;h<i;h++){let u=(h+1)%i,m=a[l][h],d=a[l][u],_=a[l+1][u],g=a[l+1][h];r.push(...m,...d,..._,...m,..._,...g)}for(let[l,h,u]of[[a[0],e[0],1],[a.at(-1),e.at(-1),0]])for(let m=0;m<i;m++){let d=l[m],_=l[(m+1)%i],g=[h[1],h[2],h[0]];u?r.push(...g,..._,...d):r.push(...g,...d,..._)}let c=new lt;return c.setAttribute("position",new Oe(r,3)),this.add(c,t,s,.8)}wing(e,t,i,s){let r=[[-.5,0],[-.4,.3],[-.12,.5],[.2,.4],[.5,.06],[.5,-.06],[.2,-.3],[-.12,-.42],[-.4,-.26]],o=ni(t[1]-e[1])>ni(t[0]-e[0]),a=g=>r.map(([p,f])=>o?[g[0]+f*g[4],g[1],g[2]+p*g[3]]:[g[0],g[1]+f*g[4],g[2]+p*g[3]]),c=a(e),l=a(t),h=[],u=r.length,m=o?t[1]>e[1]:t[0]<e[0],d=(g,p,f,y)=>m?h.push(...g,...p,...f,...g,...f,...y):h.push(...g,...y,...f,...g,...f,...p);o&&(m=!m);for(let g=0;g<u;g++)d(c[g],c[(g+1)%u],l[(g+1)%u],l[g]);for(let[g,p]of[[l,1],[c,0]])for(let f=1;f<u-1;f++)(p?m:!m)?h.push(...g[0],...g[f],...g[f+1]):h.push(...g[0],...g[f+1],...g[f]);let _=new lt;return _.setAttribute("position",new Oe(Sp(h),3)),this.add(_,i,s,.6)}pipe(e,t,i,s=6){let r=new Dr(e.map(o=>new L(...o)));return this.add(new mc(r,e.length*5,t,s),i)}greeble(e,t,i,s,r,o,a,c=1,l=1){for(let h=0;h<e;h++){let u=te(t,i),m=te(s,r),d=te(),_=te(.08,.26)*c,g=o+_*.3*l;if(d<.16)this.tube(u,g,m,.06*c,.06*c,te(.4,1)*c,Ut,6);else if(d<.26){let p=new Dt(.12*c,.14*c,_,10);this.add(p.translate(u,g,m),Vn)}else this.box(u,g,m,te(.12,.5)*c,_,te(.12,.6)*c,d<.5?5657678:d<.53?9252632:a)}return this}mirror(e){for(let t of[-1,1])e(t);return this}done(){return Mc(this.parts)}},Uo=(n,e,t,i,s,r,o=1)=>{for(let[a,c,l,h]of[[0,.36,5,.02],[.36,.62,1.9,-.03],[.62,.98,.5,-.08]])n.add(new Nr(a*s,c*s,26).translate(e,t,i+h),r,l*o,0)};function iy(n,e,t,i,s,r,o,a,c,l,h){let u=r-s;n.loft([[s,t,i,o*.74,o*.74,2],[s+.12,t,i,o*.86,o*.86,2],[s+u*.3,t,i,o,o,2],[s+u*.72,t,i,o*1.04,o*1.04,2],[s+u*.8,t,i,o*.97,o*.97,2]],a,24),n.add(new Dt(o*.64,o*.4,.7,20,1,!0).scale(-1,1,1).rotateX(-be/2).translate(t,i,s+.3),cs),n.add(new as(o*.66,20).rotateY(be).translate(t,i,s+.16),526603),n.add(new fc(o*.3,o*.9,14).rotateX(-be/2).translate(t,i,s+.02),Ut);for(let p=0;p<12;p++){let f=p/12*be*2;n.box(t+wn(f)*o*.5,i+sn(f)*o*.5,s+.1,o*.34,.025,.12,5000528,1,f)}for(let[p,f,y]of[[.16,.1,c],[.34,.05,cs],[.6,.05,cs],[.79,.16,Ut]])n.tube(t,i,s+u*p,o*1.05,o*1.05,f,y,24);let m=s+u*.8,d=u*.2+.55;n.add(new Dt(o*.8,o*.99,d,24,1,!0).rotateX(be/2).translate(t,i,m+d/2),Vn),n.add(new Dt(o*.72,o*.9,d,24,1,!0).scale(-1,1,1).rotateX(be/2).translate(t,i,m+d/2),789518);for(let p=0;p<16;p++){let f=p/16*be*2,y=new mn(o*.27,.07,d*1.02);y.rotateX(o*.19/d),y.translate(0,o*.91,0),y.rotateZ(f),n.add(y.translate(t,i,m+d/2),p%2?5986127:4604733,1,0)}h.en>0&&n.tube(t,i,m+d*.5,o*1.02,o*.96,.1,c,24),h.en>1&&n.tube(t,i,m+d*.78,o*.96,o*.9,.1,c,24),Uo(e,t,i,m+d*.42,o*.8,l);for(let p=0;p<8;p++){let f=p/8*be*2+.2;e.box(t+wn(f)*o*.55,i+sn(f)*o*.55,m+d*.46,o*.3,.03,.05,328965,1,f)}let _=Cu(t)||1;n.pipe([[t+_*o*.5,i+o*.92,s+u*.2],[t+_*o*.62,i+o*.94,s+u*.45],[t+_*o*.5,i+o*1,s+u*.74]],.05,Ut),n.pipe([[t-_*o*.45,i+o*.98,s+u*.28],[t-_*o*.38,i+o*1.06,s+u*.5],[t-_*o*.5,i+o*.98,s+u*.72]],.04,9255452);let g=5+h.cool*3;for(let p=0;p<g;p++)n.box(t,i+o*1.06,s+u*(.36+p/g*.3),o*.5,o*(.2+h.cool*.14),.05,h.cool?10467012:6183764);for(let p=0;p<22;p++){let f=te(.1,be-.1),y=te(.2,.74);n.box(t+wn(f)*o*1.02,i+sn(f)*o*1.02,s+u*y,te(.08,.24),.07,te(.1,.42),te()<.4?5657678:a,.9,f-be/2)}return[t,i,m+d*.8,o]}var Os=(...n)=>new L(...n),Ep=(n,e)=>sn(n*3.1+e*7.3)*.5+sn(n*5.7-e*12.1+1.3)*.3+sn(n*2.3+e*23.7+4)*.2;function dt(n,e,t,i=.05,s=18,r=26){let o=new Dr(e.map(u=>Os(u[0],u[1],u[2])),!1,"centripetal"),a=e.length-1,c=[],l=[];for(let u=0;u<=r;u++){let m=u/r,d=o.getPoint(m),_=o.getTangent(m),g=Sc(a-1e-6,m*a),p=ty(g),f=g-p,y=f*f*(3-2*f),b=Iu(e[p][3],e[p+1][3],y),M=Iu(e[p][4]??e[p][3],e[p+1][4]??e[p+1][3],y),I=Os().crossVectors(_,ni(_.z)>.85?Os(0,1,0):Os(0,0,1)).normalize(),A=Os().crossVectors(I,_).normalize();l.push(Array.from({length:s},(R,C)=>{let E=C/s*be*2,S=1+i*Ep(E,m*1.6+e[0][0]);return d.clone().addScaledVector(I,wn(E)*b*S).addScaledVector(A,sn(E)*M*S).toArray()}))}for(let u=0;u<r;u++)for(let m=0;m<s;m++){let d=(m+1)%s;c.push(...l[u][m],...l[u][d],...l[u+1][d],...l[u][m],...l[u+1][d],...l[u+1][m])}for(let[u,m]of[[l[0],e[0]],[l[r],e[a]]])for(let d=0;d<s;d++){let _=(d+1)%s;u===l[0]?c.push(m[0],m[1],m[2],...u[_],...u[d]):c.push(m[0],m[1],m[2],...u[d],...u[_])}let h=new lt;return h.setAttribute("position",new Oe(Sp(c),3)),n.add(h,t,1,1.1)}function sy(n,e,t,i,s,r){let o=new je;o.add(new ft(.046,14,10).scale(.55,1.05,.92).translate(0,-.045,0),s);for(let c=0;c<4;c++){let l=-.032+c*.021,h=[.9,1,.96,.78][c],u=r;dt(o,[[0,-.082,l,.0105],[-i*.012*u*2,-.082-.036*h,l,.0102],[-i*.034*u*1.5,-.082-.036*h-.024*h*(1-u*.9),l,.0092],[-i*.052*u,-.084-.036*h-.034*h*(1-u*1.7),l,.0075]],s,0,8,8)}dt(o,[[0,-.028,-.036,.014],[-i*.02,-.055,-.058,.0125],[-i*.03,-.085,-.056,.009]],s,0,8,7);let a=new fi().setFromUnitVectors(Os(0,-1,0),Os(...t).normalize());for(let c of o.parts)c.applyQuaternion(a),c.translate(...e),n.parts.push(c)}var ry=(n,e)=>{let t=n.attributes.position,i=n.attributes.color,s=new xe;for(let r=0;r<t.count;r++){let o=e(t.getX(r),t.getY(r),t.getZ(r));o&&(s.set(o[0]).lerp(new xe(i.getX(r),i.getY(r),i.getZ(r)),1-o[1]),i.setXYZ(r,s.r,s.g,s.b))}};function oy(n){let e=new je,t=(r,o,a,c,l,h)=>Math.exp(-(((r-a)/l)**2+((o-c)/h)**2)),i=new ft(1,64,48),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r),l=c<0?Sc(1,-c*1.6):0,h=ni(o),u=0,m=a;if(l&&(u+=t(o,a,0,-.1,.1,.2)*.13+t(o,a,0,-.2,.13,.085)*.13,u-=t(h,a,.36,.04,.17,.1)*.085,u+=t(h,a,.34,.2,.24,.06)*.045,u+=t(h,a,.5,-.14,.18,.13)*.035,u+=t(o,a,0,-.5,.2,.045)*.055+t(o,a,0,-.42,.19,.035)*.045,u-=t(o,a,0,-.458,.2,.014)*.035,u+=t(o,a,0,-.78,.22,.13)*.1,u-=t(o,a,0,-.62,.2,.05)*.02),a<0){let d=(-a)**1.6;o*=1-.3*d,c>0?c*=1-.45*d:c*=1+.1*d}else o*=1+.05*sn(a*be);s.setXYZ(r,o*.079,m*.121,(c-u*l)*.099+.006)}e.add(i,n.skin,1,1.6),ry(e.parts[0],(r,o,a)=>{if(a>-.03)return 0;let c=Math.exp(-(((ni(r)-.042)/.02)**2)-((o+.022)/.022)**2)+Math.exp(-((r/.014)**2)-((o+.024)/.012)**2),l=n.beard&&o<-.03?Sc(1,(-.03-o)*34)*n.beard*(ni(o+.057)<.012&&ni(r)<.024?.35:1):0;return l>.05?[n.hair,l]:c>.2?[12873818,c*.22]:0});for(let r of[-1,1])e.add(new ft(.0118,18,14).translate(r*.0285,.004,-.0772),14209995),e.add(new ft(.0058,14,10).scale(1,1,.45).translate(r*.0278,.0038,-.0874),n.eye),e.add(new ft(.0029,10,8).scale(1,1,.45).translate(r*.0277,.0038,-.0896),328965),e.add(new ft(.0134,20,12,0,be*2,0,be*.47).rotateX(-.78).translate(r*.0285,.0042,-.0772),n.skin),e.add(new ft(.0132,20,12,0,be*2,be*.62,be*.38).rotateX(.42).translate(r*.0285,.0038,-.0772),n.skin),dt(e,[[r*.0165,.0068,-.0855,9e-4],[r*.028,.0095,-.0905,.0013],[r*.0405,.0062,-.0845,9e-4]],1511436,0,6,8),dt(e,[[r*.012,.0245,-.0955,.0026],[r*.029,.0285,-.0945,.0034],[r*.046,.021,-.083,.0018]],n.hair,.2,8,8),e.add(new pi(.017,.0058,8,16).scale(.7,1.2,1).rotateY(r*1.35).translate(r*.0815,-.004,.008),n.skin),e.add(new ft(.013,10,8).scale(.5,1.2,.9).translate(r*.0775,-.004,.01),n.skin);{let r=new xe(n.skin).lerp(new xe(9058868),.5).getHex(),o=new xe(n.skin).lerp(new xe(2099720),.75).getHex(),a=n.lz||-.1038;dt(e,[[-.021,-.0565,a+.0115,.0012,.002],[-.008,-.0525,a+.0015,.0026,.0034],[0,-.0535,a+8e-4,.0024,.0034],[.008,-.0525,a+.0015,.0026,.0034],[.021,-.0565,a+.0115,.0012,.002]],r,0,8,14),dt(e,[[-.019,-.0585,a+.0115,.0012,.002],[0,-.0625,a+.0012,.0036,.004],[.019,-.0585,a+.0115,.0012,.002]],r,0,8,12),dt(e,[[-.0215,-.057,a+.0105,8e-4],[0,-.0573,a-2e-4,.0011],[.0215,-.057,a+.0105,8e-4]],o,0,6,10)}{let r=n.hat?.93:1,o=new ft(1,40,26,0,be*2,0,be*.62),a=o.attributes.position;for(let c=0;c<a.count;c++){let l=a.getX(c),h=a.getY(c),u=a.getZ(c),m=u<-.25?ey(0,.52-h):0,d=1.055+.02*Ep(l*5,u*4)-(m>0?.22:0)-(h<0?.03:0);a.setXYZ(c,l*.0815*d,h*.1225*d*r+.003,u*.1025*d+.009)}e.add(o,n.hair,1,1)}if(dt(e,[[0,-.07,.022,.054,.056],[0,-.13,.026,.05,.052],[0,-.2,.03,.062,.06]],n.skin,0,18,8),n.hat==="cap"){let r=new ft(.0925,30,14,0,be*2,0,be*.5).scale(.98,.98,1.2).translate(0,.034,.008);e.add(r,n.hatc),dt(e,[[-.062,.036,-.082,.005,.004],[0,.037,-.1,.005,.004],[.062,.036,-.082,.005,.004]],n.hatc,0,8,10);let o=new Dt(.078,.078,.006,28,1,!1,be/2,be).scale(.95,1,1).rotateX(.16).translate(0,.034,-.082);e.add(o,2303015),e.add(new ft(.007,8,6).translate(0,.119,.008),n.hatc)}if(n.hat==="hard"){e.add(new ft(.106,32,14,0,be*2,0,be*.5).scale(.96,.92,1.16).translate(0,.034,.006),n.hatc),e.add(new Dt(.112,.117,.009,32).scale(.95,1,1.18).translate(0,.034,-.004),n.hatc);for(let r of[-.03,0,.03])dt(e,[[r,.07,-.112,.006],[r*1.05,.134,-.03,.007],[r,.1,.1,.006]],n.hatc,0,8,12);e.box(0,.07,-.122,.036,.03,.016,2500394,1,0,.3)}if(n.gog){dt(e,[[-.086,.052,-.02,.0085,.004],[0,.06,.112,.0085,.004],[.086,.052,-.02,.0085,.004]],1776670,0,8,18);for(let r of[-1,1])e.add(new pi(.024,.0065,8,20).rotateY(r*-.28).translate(r*.034,.058,-.112),5592666),e.add(new as(.023,18).rotateY(be-r*.28).translate(r*.0345,.058,-.115),2576478)}if(n.ears){dt(e,[[-.09,.01,.012,.007,.01],[-.07,.12,.012,.007,.012],[0,.152,.012,.007,.012],[.07,.12,.012,.007,.012],[.09,.01,.012,.007,.01]],2237222,0,8,22);for(let r of[-1,1])e.add(new Dt(.031,.035,.032,18).rotateZ(be/2).scale(1,1.2,1).translate(r*.099,-.004,.01),n.ears);dt(e,[[.1,-.02,-.012,.003],[.085,-.05,-.07,.003],[.04,-.058,-.112,.003]],2237222,0,6,10),e.add(new ft(.008,8,6).translate(.036,-.058,-.113),1052947)}return e.done()}var ay={tablet:{hip:.93,lean:.03,L:{k:[-.11,.5,-.035],a:[-.13,.1,.03]},R:{k:[.13,.5,-.02],a:[.16,.1,.05]},l:{e:[-.27,1.13,.03],w:[-.13,1.13,-.25],d:[.75,.1,-.6],g:.5},r:{e:[.27,1.12,0],w:[.1,1.2,-.27],d:[-.6,.15,-.75],g:.3}},hips:{hip:.93,lean:0,L:{k:[-.125,.5,-.03],a:[-.17,.1,.03]},R:{k:[.14,.5,-.05],a:[.2,.1,-.02]},l:{e:[-.39,1.17,.1],w:[-.2,.99,-.02],d:[.7,-.5,-.3],g:.35},r:{e:[.24,1.12,.03],w:[.27,.87,-.07],d:[.05,-1,-.18],g:.75}},helmet:{hip:.93,lean:-.02,L:{k:[-.11,.5,-.03],a:[-.14,.1,.03]},R:{k:[.12,.5,-.045],a:[.17,.1,0]},l:{e:[-.36,1.14,.05],w:[-.3,.96,-.17],d:[.55,-.35,-.75],g:.45},r:{e:[.27,1.12,.035],w:[.27,.86,-.05],d:[-.02,-1,-.12],g:.4}},kneel:{hip:.5,lean:.34,L:{k:[-.13,.53,-.4],a:[-.13,.1,-.37]},R:{k:[.14,.09,-.1],a:[.14,.1,.34],toe:1},l:{e:[-.27,.73,-.2],w:[-.09,.735,-.42],d:[.45,-.1,-.85],g:.8},r:{e:[.28,.72,-.17],w:[.11,.8,-.41],d:[-.2,-.1,-.95],g:.85}}};function wp(n){Dn(n.seed||3);let e=new je,t=ay[n.pose],i=n.suit,s=n.trim,r=t.hip,o=r-.93,a=14278112,c=n.glove||2762274,l=wn(t.lean),h=sn(t.lean),u=(y,b,M)=>{let I=b-.93;return[y,r+I*l-M*h*0,M*l-I*h]},m=(y,b)=>{let M=[y*.092,r+0,0],I=b.k,A=b.a,R=ht(M,I,.5),C=ht(I,A,.42);dt(e,[[M[0],M[1]+.03,M[2],.098,.108],[R[0],R[1],R[2]+.005,.09,.098],[I[0],I[1],I[2],.068,.072],[C[0],C[1],C[2]+.018,.068,.074],[A[0],A[1]+(b.toe?0:.06),A[2],.06,.062]],i,.075,20,34);{let v=ht(I,A,.52),U=ht(I,A,.6);dt(e,[[...v,.0715,.0765],[...U,.0705,.0755]],a,0,20,3)}e.box(I[0],I[1]+(b.toe?.01:-.005),I[2]-(r<.6&&!b.toe?.06:.062),.1,.13,.035,2829359,1,0,.3,0,r<.6&&!b.toe?-.5:0);let E=b.toe,S=A[0],D=A[2],H=new je;dt(H,[[0,.16,.01,.062,.066],[0,.09,.012,.056,.064],[0,.05,0,.052,.066]],n.boot,.04,16,12),H.loft([[.075,0,.045,.035,.04,2.6],[.04,0,.05,.046,.05,2.8],[-.04,0,.05,.047,.05,2.8],[-.12,0,.038,.05,.037,2.8],[-.185,0,.034,.044,.03,2.6],[-.215,0,.03,.022,.018,2.2]].reverse(),n.boot,20),H.loft([[-.222,0,.009,.026,.009,3],[-.18,0,.009,.05,.009,3],[-.09,0,.009,.055,.009,3],[.05,0,.009,.05,.009,3],[.085,0,.009,.034,.009,3]],1315862,20);for(let v=0;v<5;v++)dt(H,[[-.03,.07+v*.014,-.075+v*.016,.0035],[0,.083+v*.014,-.082+v*.016,.0035],[.03,.07+v*.014,-.075+v*.016,.0035]],12104356,0,6,5);for(let v of H.parts)E?v.rotateX(-1.25):v.rotateY(-y*.16),v.translate(S,E?.1:A[1]-.1,D),e.parts.push(v)};m(-1,t.L),m(1,t.R);let d=(y,b,M,I=0)=>[...u(0,y,I),b,M];dt(e,[d(.86,.13,.1),d(.95,.168,.122),d(1.05,.152,.112),d(1.18,.168,.122,-.006),d(1.31,.186,.122,-.004),d(1.4,.17,.1,.005),d(1.455,.085,.078,.02)],i,.04,32,40);for(let y of[1.13,1.27])dt(e,[d(y,y>1.2?.186:.1655,.1255,-.005),d(y+.035,y>1.2?.188:.1695,.1255,-.005)],a,0,32,3);dt(e,[d(.975,.172,.127),d(1.018,.165,.122)],1907739,0,32,3),e.box(...u(0,.997,-.124),.05,.038,.016,12101752,1,0,.3,0,t.lean),dt(e,[d(1.42,.1,.09,.018),d(1.485,.073,.073,.022)],s,.03,22,6),dt(e,[[...u(0,1.44,-.066),.0055],[...u(0,1.3,-.126),.0055],[...u(0,1.05,-.116),.0055]],12171700,0,6,12),e.box(...u(-.085,1.215,-.118),.085,.09,.018,i,.82,0,.3,.2,t.lean).box(...u(-.085,1.255,-.129),.089,.02,.008,s,1,0,.3,.2,t.lean).box(...u(.082,1.232,-.126),.058,.038,.008,15790056,1,0,.2,-.2,t.lean).box(...u(.082,1.24,-.131),.04,.008,.004,3112918,1,0,0,-.2,t.lean);for(let[y,b,M,I]of[[-.165,.06,.11,3812382],[.17,.055,.12,3812382],[-.1,.05,.06,2829359]])e.box(...u(y,.945,y<-.12?-.03:y>0?-.02:-.115),b,M,.055,I,1,0,.3,y<-.12||y>0?1.4:0);if(dt(e,[[...u(.19,1,-.02),.009],[...u(.195,.8,-.03),.009]],10132639,0,8,5),e.box(...u(.196,.79,-.03),.02,.05,.045,10132639,1,0,.25),dt(e,[[...u(-.19,1.02,-.05),.011],[...u(-.19,.93,-.05),.011]],12728854,0,8,4),n.vest)for(let y of[-1,1])dt(e,[[...u(y*.075,1.43,.085),.02,.009],[...u(y*.1,1.478,0),.02,.009],[...u(y*.095,1.38,-.112),.02,.009],[...u(y*.09,1.02,-.122),.02,.009]],s,0,10,24);let _=(y,b)=>{let M=u(y*.175,1.385,.005),I=t.lean>.2?b.e:u(...b.e),A=t.lean>.2?b.w:u(...b.w),R=ht(M,I,.45),C=ht(I,A,.4);dt(e,[[...u(y*.085,1.375,.008),.045,.055],[...u(y*.15,1.39,.006),.066,.072],[M[0]+y*.026,M[1]-.035,M[2],.067,.07],[...R,.06,.063],[...I,.05,.052],[...C,.051,.052],[...A,.037,.038]],i,.085,18,36);{let E=ht(M,I,.52),S=ht(M,I,.68);dt(e,[[...E,.0635,.066],[...S,.0605,.063]],a,0,18,3)}{let E=ht(I,A,.84),S=ht(I,A,1.04);dt(e,[[...E,.044,.045],[...S,.041,.042]],c,.03,16,5)}{let E=ht(M,I,.22);e.add(new as(.026,18).rotateY(y*be/2).translate(E[0]+y*.069,E[1],E[2]),s,1,0)}return sy(e,A,b.d,y,c,b.g),A},g=_(-1,t.l),p=_(1,t.r),f=new je;if(n.pose==="tablet"){e.box(-.005,1.2,-.33,.27,.19,.014,1710878,1,0,.2,0,-.75),f.box(-.005,1.207,-.326,.245,.165,.004,5224678,.9,0,0,0,-.75);for(let y=0;y<6;y++)f.box(-.07+y%3*.06,1.215+(y>2?.04:0),-.32+(y>2?-.035:0),.04,.016,.003,y%2?16757575:16777215,1.4,0,0,0,-.75)}if(n.pose==="hips"&&(dt(e,[[p[0],p[1]-.09,p[2]+.11,.012],[p[0],p[1]-.1,p[2]-.16,.012]],10922155,0,10,5),e.box(p[0],p[1]-.1,p[2]-.19,.02,.062,.07,10922155,1,0,.25).box(p[0],p[1]-.125,p[2]-.225,.02,.016,.04,10922155).box(p[0],p[1]-.075,p[2]-.225,.02,.016,.04,10922155)),n.pose==="helmet"){e.add(new ft(.15,32,22).scale(1,1.02,1.08).translate(-.305,1,-.09),15526628),e.box(-.305,1+.15,-.09+.01,.045,.03,.22,s,1,0,.3);for(let A of[-1,1])e.add(new Dt(.045,.05,.03,20).rotateZ(be/2).translate(-.305+A*.148,1-.02,-.09+.01),s);let I=new ft(.146,28,14,0,be*2,be*.3,be*.36).scale(.95,1,1.04).translate(-.305,1+.002,-.09-.02);f.add(I,1839622,1,.8),dt(e,[[-.305-.05,1-.13,-.09-.1,.012],[-.305,1-.14,-.09-.13,.012],[-.305+.05,1-.13,-.09-.1,.012]],2500394,0,8,8)}if(n.pose==="kneel"){let y=[.01,.745,-.52];dt(e,[[y[0],y[1]-.03,y[2]+.06,.02],[y[0],y[1]+.02,y[2]-.08,.017],[y[0],y[1]+.1,y[2]-.2,.011]],3947841,0,12,10),e.box(y[0],y[1]-.02,y[2]+.08,.045,.09,.05,12737052,1,0,.25),e.pipe([[y[0],y[1]-.06,y[2]+.08],[.1,.34,-.35],[.35,.06,-.1],[.9,.04,.2]],.012,1579291,8),f.add(new ft(.018,10,8).translate(y[0],y[1]+.115,y[2]-.225),10474751,14)}return{body:e.done(),extra:f.parts.length?f.done():null,head:oy(n),neck:u(0,1.635,-.012),lean:t.lean}}function cy(n,e,t,i,s,r,o){n.box(t,i+.06,s+.42,.52,.74,.14,2500394,1,0,.3).box(t,i-.18,s,.9,.1,1.9,1513498),n.loft([[s-.1,t,i+.06,.2,.24,2.4],[s+.3,t,i+.1,.27,.26,2.4]],o,14),n.add(new ft(.19,18,14).scale(1,1.05,1.1).translate(t,i+.5,s+.1),15131352),n.add(new ft(.18,16,10,0,be*2,be*.3,be*.4).translate(t,i+.5,s+.06),1380362),n.box(t,i+.7,s+.14,.05,.05,.3,o,1,0,.3),n.box(t,i+.06,s-.75,.6,.26,.2,2763567),e.box(t-.14,i+.15,s-.62,.16,.1,.02,6281471,1.5).box(t+.14,i+.15,s-.62,.16,.1,.02,16751164,1.4)}var ly={strizh:{body:[[-6,0,-.12,.1,.07,2],[-5.2,0,-.08,.3,.2,2.4],[-3.6,0,0,.62,.44,2.8],[-1.9,0,.05,.95,.68,2.9],[.2,0,.06,1.12,.78,3],[1.9,0,.06,1,.7,3],[2.8,0,.06,.66,.5,2.6]],cab:[0,.52,-2],eng:[[1.88,.1,-1.35,2.35,.92]],w:[[[1.3,.02,.55,3.7,.4],[6.4,-.34,2.35,1.25,.11],.44,.62,1]],can:[[.62,.05,-3.3,1.2,.14],[2.35,.2,-2.65,.5,.05]],fin:[[1.88,.95,1.3,1.9,.2],[2.5,3.1,2.4,.75,.08]]},shershen:{body:[[-6.8,0,-.2,.07,.06,2],[-5.6,0,-.14,.24,.18,2.2],[-3.6,0,-.02,.5,.4,2.4],[-1.6,0,.08,.74,.62,2.5],[.8,0,.08,.8,.64,2.6],[2.6,0,.06,.56,.46,2.4]],cab:[0,.44,-2.1],eng:[[1.32,.3,-.9,2.3,.72],[1.5,-.62,-.2,2.2,.5]],w:[[[.9,.1,-.1,3.4,.34],[5.1,-.5,3.5,.85,.09],.3,.42,1],[[.9,-.1,1.6,1.6,.2],[2.9,-1.35,3,.5,.06],.5,.7]],can:[[.4,.02,-4.1,1,.1],[1.7,-.05,-3.3,.35,.04]],fin:[[1.2,.9,1.4,1.8,.16],[2.1,3.5,3.1,.5,.06]]},bastion:{body:[[-5,0,-.2,.5,.26,3.4],[-4.3,0,-.16,.95,.5,3.6],[-2.6,0,0,1.3,.84,3.8],[0,0,.1,1.55,1.05,3.8],[2,0,.1,1.5,1,3.8],[3,0,.06,1.1,.7,3.2]],cab:[0,.74,-2],eng:[[2.62,.25,-1.7,2.5,1.12]],w:[[[1.6,-.3,.2,4.2,.6],[6.7,-.8,.9,2.3,.26],.5,.74,1],[[1.6,.3,-1.2,1.6,.34],[4.3,1.2,-.6,1,.16],.5,.72,2]],fin:[[2.62,1.3,1.2,2.1,.3],[2.9,2.7,1.8,1.2,.14]],arm:1},kometa:{body:[[-6.4,0,-.1,.08,.08,2],[-5,0,-.06,.38,.28,2.3],[-3,0,.02,.74,.55,2.5],[-.6,0,.08,1.02,.74,2.6],[1.6,0,.08,.94,.66,2.6],[2.9,0,.06,.6,.46,2.4]],cab:[0,.52,-2.3],eng:[[1.75,.12,-1.2,2.6,.9]],w:[[[1.3,0,1.2,3.1,.36],[6.6,.1,-2.3,1,.1],.45,.64,1],[[1.2,-.3,1.5,1.8,.2],[3.6,-1.5,2.6,.6,.07],.5,.7]],can:[[.6,.1,-3.4,1,.12],[2,.5,-3,.4,.05]],fin:[[1.75,.95,1.6,1.7,.18],[2.9,2.9,2.9,.6,.07]]},fantom:{body:[[-6.2,0,-.05,.06,.04,1.5],[-4.6,0,0,.62,.26,1.6],[-2.2,0,.04,1.35,.56,1.7],[.6,0,.04,1.75,.7,1.8],[2.4,0,.02,1.5,.46,1.8],[3,0,0,1.2,.3,1.8]],cab:[0,.4,-1.8],eng:[[1.1,.06,-.6,2.4,.66]],w:[[[1.1,0,-.5,5.6,.34],[6.9,-.1,3.3,.8,.07],.36,.44,1],[[4.2,-.02,2.3,1.6,.12],[5.6,1.3,3.8,.4,.04],.6,.8]],fin:[[1.3,.5,1.6,1.6,.14],[2.6,2,3,.5,.05]]},grom:{body:[[-5.4,0,-.3,.3,.2,3],[-4.4,0,-.24,.74,.42,3.4],[-2.4,0,-.05,1.12,.8,3.4],[.2,0,.1,1.36,1.02,3.4],[2.2,0,.14,1.3,.98,3.4],[2.9,0,.1,.9,.7,3]],cab:[0,.66,-2.2],eng:[[2.35,.55,-1.3,2.4,.84],[2.2,-.85,-.8,2.2,.7]],w:[[[1.4,.1,.4,3.8,.5],[6.9,1,1.4,1.5,.16],.4,.56,1],[[1.4,-.3,.5,3.4,.44],[6.2,-1.9,1.3,1.4,.14],.4,.56,1]],fin:[[2.35,1.35,1.2,1.8,.22],[2.7,3,2.1,.8,.09]],arm:1}};function Tp(n,e){Dn(4242);let t=ly[n.id],i=n.W,s=n.O,r=new je,o=new je,a=new je,c=[],l=[],h=new xe(...n.glow.map(g=>g/6.5));r.loft(t.body,i,36);let u=g=>{let p=t.body;for(let f=1;f<p.length;f++)if(g<=p[f][0])return ht(p[f-1],p[f],(g-p[f-1][0])/(p[f][0]-p[f-1][0]));return p.at(-1)};for(let g of[-4.2,-3.1,-.7,.5,1.6]){let p=u(g);r.loft([[g-.035,p[1],p[2],p[3]*1.012,p[4]*1.012,p[5]],[g+.035,p[1],p[2],p[3]*1.012,p[4]*1.012,p[5]]],cs,36)}{let g=u(-4.7),p=u(-4.1);r.loft([[-4.7,0,g[2],g[3]*1.02,g[4]*1.02,g[5]],[-4.1,0,p[2],p[3]*1.02,p[4]*1.02,p[5]]],s,36)}r.mirror(g=>r.pipe([[g*.05,t.body[0][2],t.body[0][0]+.2],[g*.06,t.body[0][2],t.body[0][0]-1.1]],.022,Ut,5));{let g=u(.8),p=g[2]+g[4];r.box(0,p,.9,g[3]*.74,.26,3,5657420).box(0,p+.12,.9,g[3]*.46,.2,2.7,i),r.greeble(46,-g[3]*.62,g[3]*.62,-.4,2.3,p+.06,i,.62),r.mirror(f=>r.pipe([[f*g[3]*.5,p+.1,-.5],[f*g[3]*.56,p+.16,.7],[f*g[3]*.42,p+.08,2.3]],.055,Ut)),r.greeble(26,-g[3]*.6,g[3]*.6,-2,2.4,g[2]-g[4],5986384,.8,-1),r.mirror(f=>{for(let y=0;y<9;y++){let b=-3+y*.62,M=u(b);r.box(f*M[3]*.985,M[2]+te(-.2,.2)*M[4],b,.09,M[4]*te(.3,.7),te(.3,.52),y%4===1?s:y%3?i:6315349)}}),r.box(0,p+.3,2.2,.1,.5,.6,s).pipe([[0,p+.4,1.9],[0,p+1.15,2.25]],.02,Ut,5)}{let g=t.body.at(-1),p=g[0],f=g[3],y=g[4];r.loft([[p-.02,g[1],g[2],f*1.03,y*1.03,g[5]],[p+.16,g[1],g[2],f*.98,y*.98,g[5]]],Vn,30),r.loft([[p+.14,g[1],g[2],f*.84,y*.82,g[5]],[p+.19,g[1],g[2],f*.84,y*.82,g[5]]],1052947,30);for(let b=-2;b<3;b++)r.box(g[1],g[2]+b*y*.28,p+.2,f*1.4,.045,.1,Ut);r.box(g[1],g[2],p+.24,f*.5,y*.7,.16,3026739,1,0,.3),r.tube(g[1],g[2],p+.34,y*.24,y*.3,.2,Ut,16),o.add(new as(y*.2,16).translate(g[1],g[2],p+.45),h,2.2,0),r.mirror(b=>o.box(b*f*.62,g[2]+y*.1,p+.24,.08,.16,.05,16726554,3))}let[m,d,_]=t.cab;cy(r,o,m,d,_,i,s);{let g=[[-1.5,.1,.05],[-1.1,.33,.32],[-.4,.5,.62],[.25,.52,.7],[.8,.42,.5],[1.3,.24,.16]];a.loft(g.map(([p,f,y])=>[_+p,m,d+.02,f,y,2.1]),10470618,24);for(let p of[1,2,4]){let[f,y,b]=g[p];r.add(new pi(1,.06,6,20,be).scale(y*1.03,b*1.05,1).translate(m,d+.02,_+f),p===4?i:5591885)}r.mirror(p=>r.pipe(g.map(([f,y])=>[m+p*y*1.02,d+.04,_+f]),.055,i))}for(let[g,p,f,y,b]of t.eng)r.mirror(M=>{let I=iy(r,o,M*g,p,f,y,b,i,s,h,e);c.push(I),r.box(M*g*.55,p,(f+y)/2,g*.6,b*.7,(y-f)*.5,4868162)});for(let[g,p,f,y,b]of t.w)r.mirror(M=>{let I=S=>[S[0]*M,...S.slice(1)],A=I(g),R=I(p),C=ni(R[1]-A[1])>ni(R[0]-A[0]);r.wing(A,ht(A,R,f),i).wing(ht(A,R,f),ht(A,R,y),s).wing(ht(A,R,y),R,i);for(let S of[f,y,.16]){let D=ht(A,R,S),H=ht(A,R,S+.008);D[4]*=1.05,H[4]*=1.05,D[3]*=1.004,H[3]*=1.004,r.wing(D,H,cs)}let E=S=>{let D=ht(A,R,S);return[D[0],D[1],D[2]+D[3]*.5+D[3]*.09,D[3]*.15,D[4]*.3]};if(r.wing(E(.2),E(.52),6973279).wing(E(.55),E(.9),s),!C)for(let S=0;S<15;S++){let D=te(.08,.92),H=te(-.3,.24),v=ht(A,R,D),U=ny(R[1]-A[1],R[0]-A[0]);r.box(v[0],v[1]+v[4]*.46,v[2]+v[3]*H,te(.14,.55),.05,te(.14,.6),te()<.5?i:6315349,.95,M>0?U:U-be)}if(!C){let S=ht(A,R,.1),D=ht(A,R,.9);r.pipe([[S[0],S[1]+S[4]*.5,S[2]-.3],ht(S,D,.5).slice(0,3).map((H,v)=>v===1?H+.22:H-(v===2?.1:0)),[D[0],D[1]+D[4]*.5,D[2]-.1]],.035,Ut,5)}if(o.box(R[0],R[1]+.12,R[2]+R[3]*.3,.09,.07,.16,M<0?16722458:3538810,3.5),b){let S=R[0],D=R[1],H=R[2]-.3,v=1+e.dmg*.22,U=b===2?.8:1;r.loft([[H-1.1*U,S,D,.13*v,.13*v,2.4],[H-.5,S,D,.21*v,.21*v,2.6],[H+1.2*U,S,D,.2*v,.2*v,2.6],[H+1.8*U,S,D,.1,.1,2]],i,16),r.tube(S,D,H+1,.23*v,.23*v,.2,s);for(let G of e.dmg>1?[-1,1]:[0]){r.tube(S+G*.1,D,H-2*U,.055*v,.065*v,2*U,Vn,10).tube(S+G*.1,D,H-3*U,.09*v,.09*v,.26,Ut,10);for(let k=0;k<4;k++)r.tube(S+G*.1,D,H-(1.4+k*.3)*U,.1*v,.1*v,.06,Ut,10)}(b===1||!l.length)&&l.push([S,D,H-3.2*U])}});if(t.can&&r.mirror(g=>{let p=f=>[f[0]*g,...f.slice(1)];r.wing(p(t.can[0]),p(ht(...t.can,.6)),i).wing(p(ht(...t.can,.6)),p(t.can[1]),s)}),r.mirror(g=>{let p=M=>[M[0]*g,...M.slice(1)],[f,y]=t.fin.map(p);r.wing(f,ht(f,y,.58),i).wing(ht(f,y,.58),ht(f,y,.8),s).wing(ht(f,y,.8),y,i),r.wing(ht(f,y,.57),ht(f,y,.59),cs);let b=ht(f,y,.3);r.box(b[0],b[1],b[2]+.1,b[4]*1.3,.5,.6,6315349),o.box(y[0],y[1]+.05,y[2]+.2,.07,.07,.18,16777215,2)}),(t.arm||e.hp)&&r.mirror(g=>{for(let p=0;p<(t.arm?2:0)+e.hp*2;p++){let f=-2.5+p*1.15,y=u(f);r.box(g*y[3]*1.04,y[2]+.08,f,.16,y[4]*1.15,.98,p%2?s:9078395,1,g*-.06,.25);for(let b of[-1,1])r.box(g*y[3]*1.12,y[2]+.08+b*y[4]*.4,f,.07,.08,.08,Ut)}}),e.mag){let g=u(-3.2);r.mirror(p=>{p<0&&e.mag<2||(r.add(new ft(.34,18,8,0,be*2,0,be*.38).rotateX(-be*.62).translate(p*.4,g[2]+g[4]+.34,-3),Ut),o.add(new ft(.07,8,6).translate(p*.4,g[2]+g[4]+.45,-3.2),5823743,3))})}return{hull:r.done(),glow:o.done(),glass:a.done(),eng:c,guns:l}}function Ap(){Dn(91);let n=3947329,e=10230290,t=new je,i=new je;t.loft([[-3.2,0,0,.1,.08,2],[-2.2,0,.02,.44,.3,2.2],[-.6,0,.05,.8,.56,2.4],[1,0,.05,.78,.54,2.6],[2.1,0,0,.5,.4,2.4]],n,24).box(0,.52,.5,.36,.4,2,5591898).greeble(26,-.5,.5,-.4,1.9,.55,6710123,.7),i.box(0,.2,-2.05,.56,.07,.3,16722448,5);for(let s=0;s<4;s++)t.box(0,.06+s*.1-.2,-2.35+s*.1,.5-s*.05,.03,.2,cs);return t.mirror(s=>{let r=[[s*.6,0,.7,2.6,.38],[s*2.3,.5,.9,1.9,.24],[s*3.5,.3,-.7,1.4,.16],[s*3.5,-.2,-2.7,.5,.05]];t.wing(r[0],r[1],n).wing(r[1],r[2],e).wing([s*3.3,.3,-.6,1.7,.16],[s*3.95,-.1,-2.9,.7,.05],5920607),t.wing([s*.5,-.2,.8,1.6,.24],[s*2,-1.7,-.4,.6,.06],n).wing([s*1.6,-1.3,-.1,.8,.1],[s*2.05,-1.8,-1.2,.3,.04],e),t.loft([[-.2,s*.95,.02,.28,.28,2],[.8,s*.95,.02,.42,.42,2],[2,s*.95,.02,.4,.4,2]],2763310,16),t.add(new Dt(.36,.43,.8,14,1,!0).rotateX(be/2).translate(s*.95,.02,2.35),Vn),Uo(i,s*.95,.02,2.2,.37,16724504,1.1),t.tube(s*1.35,-.18,-1.3,.06,.08,2.2,Vn,8).tube(s*1.35,-.18,-2.3,.1,.1,.22,Ut,8);for(let o=0;o<6;o++)t.box(s*te(1.2,2.9),.44+te(0,.1),te(.1,1.2),.3,.07,.4,5591898)}),[t.done(),i.done()]}function Rp(){Dn(17);let n=2894641,e=12590352,t=12159532,i=new je,s=new je;i.loft([[-4.4,0,0,.08,.08,2],[-3,0,.04,.4,.32,2.2],[-1,0,.1,.78,.6,2.4],[1.2,0,.1,.85,.62,2.6],[2.5,0,.04,.56,.44,2.4]],n,26).greeble(34,-.55,.55,-.6,2.2,.66,6117986,.7),s.box(0,.34,-2.4,.44,.08,.5,16756768,4);for(let[r,o]of[[be/2,1],[be/2+2.15,0],[be/2-2.15,0]]){let a=new je;a.wing([.6,0,.8,3.2,.4],[2.4,0,.3,2,.26],n).wing([2.4,0,.3,2,.26],[3,0,.05,1.6,.2],t).wing([3,0,.05,1.6,.2],[4.2,0,-2.2,.5,.06],e);for(let h of a.parts)h.rotateZ(r),i.parts.push(h);let c=wn(r)*2.4,l=sn(r)*2.4;i.tube(c,l,-1.4,.07,.1,2.6,Vn,8),s.box(c,l,-2.75,.1,.1,.1,16726554,5)}for(let[r,o]of[[-.55,-.1],[.55,-.1],[0,.55]])i.add(new Dt(.34,.44,1,14,1,!0).rotateX(be/2).translate(r,o,2.7),Vn),i.tube(r,o,1.9,.3,.42,1,2302759,14),Uo(s,r,o,2.55,.36,16734746,1.1);return[i.done(),s.done()]}var kr=(n,e,t,i,s,r=1,o=5920864)=>{n.add(new Dt(1.1*s,1.35*s,.8*s,16).translate(e,t+.3*s*r,i),o),n.box(e,t+1.1*s*r,i+.1*s,1.5*s,1.1*s,2*s,o,1,0,.2),n.mirror(a=>n.tube(e+a*.4*s,t+1.2*s*r,i-1.9*s,.13*s,.17*s,2.6*s,Vn,8).tube(e+a*.4*s,t+1.2*s*r,i-3.1*s,.22*s,.22*s,.4*s,Ut,8))},Pu=(n,e,t,i=16767392,s=16742970)=>{for(let r=0;r<e;r++){let[o,a,c,l]=t(r);n.box(o,a,c,l?.16:.5,.22,l?.5:.16,te()<.8?i:s,te(1.5,4),0,0)}};function Cp(){Dn(5);let n=4868431,e=6841965,t=9181972,i=new je,s=new je;i.loft([[-30,0,0,3.6,2.4,4],[-22,0,0,4.4,3,4],[-6,0,.4,5.4,4,4],[12,0,.8,7,5,4],[26,0,.8,7.6,5.4,4],[31,0,.6,6.4,4.4,4]],n,32),i.box(0,0,-30,20,3.4,8,e,1,0,.22).box(0,0,-34.6,17,2,2.4,2829103,1,0,.3).box(0,2,-29,16,1,5,t,1,0,.3),i.mirror(r=>{i.box(r*9.4,0,-29,3,5,12,n,1,0,.25).tube(r*9.4,0,-37,.5,.7,7,Vn,12).tube(r*9.4,0,-40,.9,.9,1.2,Ut,12),i.box(r*7.4,.4,2,2.2,4.4,40,e,1,0,.2).box(r*8.2,.4,4,1.2,1.6,34,t,1,0,.25),i.wing([r*7,-1,16,20,2],[r*17,-4,22,9,.8],n).wing([r*14.4,-3.2,20.4,12,1.1],[r*17.2,-4.1,22.1,9,.9],t),kr(i,r*5,5,-8,1.3),kr(i,r*5.4,5.7,6,1.3),kr(i,r*13,-1.8,18,1.1)}),i.box(0,7.4,17,9,5,14,e,1,0,.16).box(0,11,18,6,3,9,n,1,0,.16).box(0,13.6,17,13,2.2,5,e,1,0,.3).box(0,15.4,19,3,2,3,t,1,0,.2),i.mirror(r=>i.pipe([[r*3,14.5,19],[r*3.4,21,21]],.12,Ut).add(new ft(1.3,16,8,0,be*2,0,be*.4).rotateX(-1.2).translate(r*5,15.6,18),Ut)),i.greeble(170,-5,5,-24,10,4.6,e,3.4).greeble(90,-6,6,-20,28,-4.6,3815742,3.6,-1),i.mirror(r=>{for(let o=0;o<40;o++)i.box(r*8.7,te(-1.6,2.2),te(-16,22),.9,te(.4,1.6),te(.6,3),te()<.15?t:e)});for(let[r,o,a]of[[-4.2,2.4,2.3],[4.2,2.4,2.3],[-4.2,-2.2,2.3],[4.2,-2.2,2.3],[0,.2,1.8]])i.loft([[28,r,o,a*1.05,a*1.05,2],[32,r,o,a*1.2,a*1.2,2]],2763053,22),i.add(new Dt(a*.95,a*1.2,3.4,22,1,!0).rotateX(be/2).translate(r,o,33.4),Vn),i.add(new Dt(a*.85,a*1.08,3.4,22,1,!0).scale(-1,1,1).rotateX(be/2).translate(r,o,33.4),657932),Uo(s,r,o,32.8,a*.9,16726550,1.1);return Pu(s,120,r=>r<60?[(r%2?1:-1)*4.55,te(5.6,9.4),te(11,23),1]:r<80?[te(-6,6),13.6+te(-.5,.6),14.4]:[(r%2?1:-1)*8.55,te(-1,2),te(-15,22),1]),[i.done(),s.done()]}function Ip(){Dn(8);let n=4673626,e=6779260,t=11039770,i=new je,s=new je;i.mirror(r=>{i.loft([[-31,r*13,0,1.6,2.4,3.4],[-22,r*13,0,4,5,3.6],[2,r*13,0,5.4,6.6,3.8],[24,r*13,0,5,6,3.8],[30,r*13,0,4,4.8,3.6]],n,30),i.box(r*18.4,0,2,1.4,5,36,e,1,0,.2).box(r*19,2.8,2,.9,1,34,t,1,0,.25),i.greeble(80,r*10,r*16,-20,22,5.9,e,3).greeble(40,r*10,r*16,-20,22,-5.9,3488837,3.2,-1),kr(i,r*13,6.4,-14,1.2),kr(i,r*13,6.8,14,1.3),kr(i,r*13,-6.6,0,1.2,-1);for(let o of[2.6,-2.6])i.add(new Dt(2,2.5,4,20,1,!0).rotateX(be/2).translate(r*13,o,32),Vn),Uo(s,r*13,o,31,1.9,16752672);for(let o=0;o<5;o++)s.box(r*8.1,0,-14+o*7.5,.1,4.6,5.2,16757575,1.1);Pu(s,60,()=>[r*18.3+r*.82,te(-2,2),te(-15,19),1])});for(let r of[4.6,-4.6])i.box(0,r,0,18,2.2,38,e,1,0,.16);for(let r=0;r<6;r++)i.box(0,3.3,-15+r*6.4,16,.6,.8,t).box(0,-3.4,-15+r*6.4,16,.5,.8,2896184),s.box(0,-3.2,-12+r*6.4,10,.06,.3,16767120,2.5);return i.box(0,8.6,6,8,6,12,n,1,0,.18).box(0,13,7,12,2.6,5,e,1,0,.3).box(0,15.6,8,3,3,3,t,1,0,.2),i.greeble(60,-7,7,-16,18,5.7,e,2.6),Pu(s,24,()=>[te(-5.5,5.5),13+te(-.6,.6),4.4]),i.pipe([[0,16,8],[0,24,9]],.16,Ut),[i.done(),s.done()]}function Pp(){Dn(6);let n=new je,e=new je,t=30,i=(s,r)=>{let o=new je,a=new je;r(o,a);for(let c of o.parts)c.rotateZ(s),n.parts.push(c);for(let c of a.parts)c.rotateZ(s),e.parts.push(c)};for(let s=0;s<t;s++)i(s/t*be*2,(r,o)=>{let a=s%5===0;r.box(19,0,0,a?7:4,3.9,a?12:7,a?5582927:4604492,1,0,.2),r.box(19.4,0,-3.8,2.4,2.6,1,6775406),s%2&&r.box(21.4,0,0,1.4,2.2,4,6973042),o.box(16.9,0,0,.3,2.2,.7,16732888,3);for(let c=0;c<5;c++)r.box(19+te(-1.6,1.8),te(-1.4,1.4),te(3.4,4.2),te(.5,1.4),te(.4,1),.7,te()<.3?8006250:6973042);a&&(r.box(12.4,0,0,8,1,1.6,3486011,1,0,.25).box(12.4,0,1.2,6,.4,.5,8006250),r.tube(22,0,-5,.9,1.4,8,2828336,16).tube(22,0,-9.4,1.3,1.3,1,Ut,16),o.tube(22,0,-9.95,.7,.7,.1,16739040,14,!1,6),r.loft([[-1.6,8.6,0,.4,.8,2.4],[0,8.6,0,.7,1.4,2.4],[1.6,8.6,0,.4,.8,2.4]],5582927,14))});return[n.done(),e.done()]}function Lp(){Dn(44);let n=new je,e=new je,t=7170660,i=9078397;n.add(new pi(.62,.075,10,48).rotateX(be/2),t);for(let s=0;s<24;s++){let r=s/24*be*2;n.box(wn(r)*.63,0,sn(r)*.63,.13,.19,.11,s%6?i:10107424,1,0,.2,-r),s%6===0&&n.box(wn(r)*.3,0,sn(r)*.3,.6,.05,.06,t,1,0,.2,-r);for(let o=0;o<4;o++)e.box(wn(r+o*.05)*.7,te(-.05,.05),sn(r+o*.05)*.7,.02,.018,.02,16768160,3,0,0)}n.loft([[-1,0,0,.04,.04,2],[-.7,0,0,.1,.1,2],[-.2,0,0,.16,.16,2],[.25,0,0,.15,.15,2],[.6,0,0,.08,.08,2],[1,0,0,.05,.05,2]],i,20),n.parts.at(-1).rotateX(be/2);for(let s=0;s<60;s++){let r=te(0,6.28),o=te(-.6,.6);n.box(wn(r)*.14,o,sn(r)*.14,.07,te(.03,.14),.05,te()<.15?10107424:t,1,0,.1,-r),s%2&&e.box(wn(r)*.165,o,sn(r)*.165,.014,.014,.014,16768160,3,0,0)}return n.mirror(s=>{n.box(s*.28,.82,0,.5,.02,.02,t);for(let r=0;r<3;r++)n.box(s*(.2+r*.15),.82,0,.13,.012,.46,1847125)}),e.add(new ft(.03,8,6).translate(0,-1.02,0),16726554,5),[n.done(),e.done()]}function Lu(n){Dn(n?71:70);let e=new je,t=new je,i=n?5591118:7828588,s=n?16726552:7325951;e.loft([[-1,0,0,.05,.04,3],[-.6,0,0,.13,.09,3.4],[.3,0,0,.17,.12,3.4],[.9,0,0,.12,.1,3]],i,18).box(0,.16,.35,.14,.14,.3,i,1.1).box(0,.27,.36,.24,.05,.1,i,1.2),e.mirror(r=>e.wing([r*.14,0,.4,.7,.06],[r*.5,n?-.12:.04,.62,.3,.03],i).loft([[.2,r*.5,n?-.12:.04,.05,.05,2],[.95,r*.5,n?-.12:.04,.06,.06,2]],i,10)),e.greeble(70,-.12,.12,-.6,.8,.1,i,.16);for(let r=0;r<60;r++)t.box((r%2?1:-1)*.165,te(-.05,.06),te(-.5,.7),.01,.01,.02,16769200,2.5,0,0);for(let r of[-.5,0,.5])t.add(new as(.055,10).translate(r,r?n?-.12:.04:0,.97),s,7);return[e.done(),t.done()]}function Dp(){Dn(33);let n=new je;n.loft([[-1.2,0,0,.12,.1,3],[-.7,0,0,.28,.22,3.4],[.3,0,0,.32,.26,3.4],[1,0,0,.22,.2,3]],5920336,18).box(.1,.3,.4,.3,.22,.7,7169886).wing([-.2,0,.1,1.1,.1],[-.95,-.1,.5,.5,.05],4867906).wing([.2,0,.3,.8,.1],[.6,.2,.5,.5,.06],8007452),n.mirror(t=>n.tube(t*.15,0,1.15,.12,.16,.5,cs,12)),n.greeble(60,-.26,.26,-.9,.9,.24,6972764,.5);for(let t=0;t<26;t++)n.box(te(-.3,.3),te(-.26,.26),te(-1.2,.9),te(.04,.2),te(.03,.16),te(.05,.4),te()<.2?8007452:3815218,1,te(-.6,.6));for(let t=0;t<9;t++)n.box(te(-.2,.2),te(-.2,.2),-1.1-te(0,.5),.025,.025,te(.4,1),3815218,1,te(0,3),.1,te(-.5,.5));return n.done()}function Up(n,e){Dn(12);let t=new je,i=new je,s=12;for(let r=0;r<s;r++){let o=r/s*be*2,a=new je,c=new je,l=2*(n+3)*Math.tan(be/s);a.box(n+4,0,0,2,l*.98,e*.98,r%3?4868163:3947320,1,0,.08);for(let h of[-e/2+1,0])a.box(n+1.4,0,h,3.6,l*.8,1.8,6117971,1,0,.16);for(let h=0;h<12;h++)a.box(n+2.4+te(0,.6),te(-l*.4,l*.4),te(-e*.46,e*.46),te(.6,1.8),te(.5,3),te(1,7),te()<.12?9054742:te()<.5?3420718:7038815);if(a.pipe([[n+2.2,l*.3,-e/2],[n+2,l*.33,0],[n+2.2,l*.3,e/2]],.28,7828330),r%3===0)for(let h of[-e*.3,e*.12])c.box(n+2.5,0,h,.3,.7,5,16761466,4);else r%3===1&&c.box(n+2.6,l*.1,0,.2,.22,e*.8,16726556,1.7);for(let h of a.parts)h.rotateZ(o),t.parts.push(h);for(let h of c.parts)h.rotateZ(o),i.parts.push(h)}return[t.done(),i.done()]}function Np(){Dn(3);let n=new je,e=new je;n.box(0,0,0,1,1,1,6969928,1,0,.06);for(let t=-4;t<5;t++)n.box(t*.11,0,.5,.05,.9,.12,t%2?13081118:2236962);for(let t=0;t<16;t++)n.box(te(-.45,.45),te(-.4,.4),-.52,te(.03,.1),te(.1,.3),.1,4868163);return e.box(0,.52,.3,.94,.05,.1,16730650,3.5).box(0,-.52,.3,.94,.05,.1,16730650,3.5),[n.done(),e.done()]}function Fp(){Dn(77);let n=new je,e=new je,t=22,i=15,s=-26,r=24,o=6250595,a=3553082,c=12737052;for(let l=-5;l<5;l++)for(let h=-6;h<6;h++)n.box(l*4.4+2.2,-.3,h*4.4+1,4.32,.5,4.32,l+h&1?4934735:4408391,te(.85,1.1),0,.03);n.add(new Dt(9.2,9.8,.5,72).translate(0,.2,0),3816254).add(new Dt(8.6,8.6,.12,72).translate(0,.5,0),5592666).add(new pi(9.25,.13,8,90).rotateX(be/2).translate(0,.45,0),c);for(let l=0;l<48;l++){let h=l/48*be*2;l%2&&e.box(wn(h)*9,.47,sn(h)*9,.5,.05,.13,7330047,2.6,0,0,-h-be/2),l%4===0&&n.box(wn(h)*7.6,.57,sn(h)*7.6,1.2,.03,.26,13081118,1,0,0,-h)}n.mirror(l=>{n.box(l*(t+.6),i/2,0,1,i+1,r-s+4,o,.8,0,.03);for(let h=0;h<7;h++){let u=s+3+h*7.6;n.box(l*(t-.3),i/2,u,1.6,i,1.2,a,1.2,0,.12).box(l*(t-2.6),i-1.6,u,5.4,1,1,a,1.2,l*-.5,.12),e.box(l*(t-1.15),6.4,u,.1,4.6,.22,16764822,3),n.box(l*(t-1.15),.9,u,.2,1.2,1.24,c)}for(let h of[10.6,11.3,12])n.pipe([[l*(t-.8),h,s],[l*(t-.9),h-.12,0],[l*(t-.8),h,r]],.2,h>11?Ut:9255452);for(let h=0;h<46;h++){let u=te(.6,3);n.box(l*(t-.1),te(1,9.6),te(s+2,r-2),te(.3,.8),u,te(.6,3),te()<.1?c:te()<.5?a:7632250,1,0,.1)}for(let h=0;h<40;h++)e.box(l*(t-.55),te(1.4,8),te(s+2,r-2),.06,.08,.16,te()<.5?5626111:te()<.6?16756784:5963658,3,0,0)}),n.box(0,i+.8,0,t*2+2,1,r-s+4,a,.7,0,.02);for(let l=0;l<6;l++){let h=s+6+l*8;n.box(0,i-.3,h,t*2,.7,.7,5592666);for(let u=-4;u<4;u++)n.box(u*5+2.5,i-1,h,5.2,.22,.22,5592666,1,u&1?.3:-.3)}for(let l of[-11,0,11])for(let h of[-12,0,12])n.box(l,i-.7,h,7,.4,2.4,2500394),e.box(l,i-.93,h,6.6,.06,2,16773336,l?2.2:3.2,0,0);n.box(0,i/2,r+1,t*2+2,i+1,1,o,.8,0,.03);for(let l=-4;l<5;l++)n.box(l*4.8,i/2,r+.2,1,i,.8,a,1.2);n.box(0,4.4,r+.1,13,9,.6,4868943,1,0,.05).box(0,9.4,r-.1,14.4,.9,.9,c);for(let l=0;l<7;l++)n.box(0,1+l*1.2,r-.3,12.4,.12,.2,a);n.mirror(l=>n.box(l*18.6,i/2,s-.6,8,i+1,2,o,.85,0,.05).box(l*14.4,6,s-.4,1.3,13,2.6,c,1,0,.16)),n.box(0,13.4,s-.4,30,2.6,2.6,a,1.2,0,.14),n.mirror(l=>e.box(l*13.65,6,s+.2,.1,12,.3,6277375,3.4,0,0)),e.box(0,12.02,s+.2,27,.1,.3,6277375,3.4,0,0);for(let l=0;l<14;l++)n.box(-13+l*2,-.02,s+1.6,1.1,.08,1,13081118,1,0,0,.6);n.box(-17,1.1,4,3.4,.25,9,7828330,1,0,.1);for(let l of[.4,7.6])n.mirror(h=>n.box(-17+h*1.4,.5,l,.24,1,.24,a));n.greeble(40,-18.3,-15.8,0,8,1.28,9078395,1.5),n.box(-19.4,4.4,4,.3,3.2,8,a);for(let l=0;l<12;l++)n.box(-19.1,te(3.2,5.6),te(.6,7.4),.14,te(.5,1.2),.16,te()<.4?c:Ut,1,0,.2,0,te(-.4,.4));e.box(-19.15,6.2,4,.1,.12,7.4,16773336,3,0,0);for(let[l,h,u,m,d,_,g,p]of[[16.6,1,10,3,2.2,3,7040856,.1],[17,2.9,10.3,2,1.6,2,c,.3],[13.4,.8,13.4,2.4,1.7,2.4,5592666,.5],[16.8,.9,5.6,2.2,1.9,3.6,5202544,-.1],[-15,.9,14.6,3,1.9,2.4,7040856,.25],[-12,.6,17,2,1.3,2,c,-.4]]){n.box(l,h,u,m,d,_,g,1,0,.06,p);for(let f of[-.3,.3])n.box(l,h,u,m*1.03,d*.1,_*1.03,a,1,0,.1,p)}for(let l=0;l<5;l++)n.add(new uc(.42,1.7,5,14).translate(18.8,1.4,-6-l*1.2),l%2?10103320:4156038),n.add(new Dt(.14,.14,.4,8).translate(18.8,2.8,-6-l*1.2),Ut);return n.pipe([[-15.6,1.4,2],[-13,.1,1],[-11,.06,3.4],[-9.4,.3,2.6],[-6.4,1.5,2.4]],.13,1579291,8).pipe([[18,1.2,-6],[14,.1,-4],[11.4,.08,-5.6],[9.4,.4,-3.4],[6.2,1.5,-.4]],.13,9255452,8),n.box(0,i-1.6,2,1,.8,36,c,1,0,.1).box(0,i-2.4,13,2.2,1.2,2.2,a).pipe([[0,i-3,13],[.1,i-5,13],[0,i-6.2,13]],.06,Ut).box(0,i-6.6,13,.5,.8,.5,c,1,0,.25),n.mirror(l=>{n.box(l*2.1,.95,1.2,.5,1,1.1,a,1.4,0,.15),n.box(l*2.1,1.5,1.2,.9,.16,1.6,c,1,0,.2)}),n.box(0,.95,-2.8,.5,1,.9,a,1.4,0,.15).box(0,1.5,-2.8,.9,.16,1.2,c,1,0,.2),[n.done(),e.done()]}var q=n=>document.getElementById(n),{PI:Rt,sin:$e,cos:Kt,abs:Jt,min:pt,max:Qe,hypot:rn,floor:kt,random:Mt,exp:Bo}=Math,Et=(n,e,t)=>pt(t,Qe(e,n)),At=(n,e,t)=>n+(e-n)*t,Gn=(n,e,t,i)=>At(n,e,1-Bo(-t*i)),Oc=Mt,Z=(n=1,e)=>e===void 0?Oc()*n:n+Oc()*(e-n);function uy(n,e){let t=2166136261;for(let i of n)t=Math.imul(t^i.charCodeAt(0),16777619);Oc=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};try{e()}finally{Oc=Mt}}var sf=(n,e)=>x.daily?uy(x.daily+n,e):e(),Du=7,Ve=(n=0,e=1)=>(Du=Du*16807%2147483647,n+Du/2147483647*(e-n)),tn=matchMedia("(pointer:coarse)").matches,am=window.APP_PLATFORM||"web",St={q:"auto",sound:!0,music:!0,auto:tn,invert:!1},qi=0;try{Object.assign(St,JSON.parse(localStorage.getItem("rings.set")||"{}")),qi=+localStorage.getItem("rings.best")||0}catch{}var cm=()=>{try{localStorage.setItem("rings.set",JSON.stringify(St)),localStorage.setItem("rings.best",qi)}catch{}},Xt=[{id:"strizh",name:"\u0421\u0442\u0440\u0438\u0436",about:"\u0420\u043E\u0432\u043D\u044B\u0439 \u0432\u043E \u0432\u0441\u0451\u043C. \u0421 \u043D\u0435\u0433\u043E \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442.",price:0,W:13813938,O:14174234,span:1,tip:2.3,eng:1,fin:1,hp:100,dmg:1,turn:1,v:1,en:1,heat:1,sp:["\u0417\u0430\u043B\u043F","8 \u0441\u043D\u0430\u0440\u044F\u0434\u043E\u0432 \u043F\u043E \u0440\u0430\u0437\u043D\u044B\u043C \u0446\u0435\u043B\u044F\u043C",12],glow:[6,3.1,1.3]},{id:"shershen",name:"\u0428\u0435\u0440\u0448\u0435\u043D\u044C",about:"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0438 \u044E\u0440\u043A\u0438\u0439, \u043D\u043E \u0449\u0438\u0442 \u0442\u043E\u043D\u043A\u0438\u0439.",price:500,need:3,W:3816772,O:15906828,span:.8,tip:3.6,eng:.88,fin:1.25,hp:75,dmg:1,turn:1.3,v:1.18,en:1.15,heat:.85,sp:["\u0420\u044B\u0432\u043E\u043A","\u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u043D\u0435\u0443\u044F\u0437\u0432\u0438\u043C\u043E\u0433\u043E \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u044F",9],glow:[6,4,1.2]},{id:"bastion",name:"\u0411\u0430\u0441\u0442\u0438\u043E\u043D",about:"\u0422\u043E\u043B\u0441\u0442\u044B\u0439 \u0449\u0438\u0442 \u0438 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u0443\u0448\u043A\u0438. \u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E.",price:1200,need:4,W:9412779,O:2060213,span:1.12,tip:.9,eng:1.16,fin:.8,low:1,hp:165,dmg:1.7,turn:.82,v:.94,en:.9,heat:1.25,sp:["\u0422\u0430\u0440\u0430\u043D","3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0441\u043D\u043E\u0441\u0438\u0442 \u0432\u0441\u0451 \u043D\u0430 \u043F\u0443\u0442\u0438",15],glow:[1.6,3.6,6.5]},{id:"kometa",name:"\u041A\u043E\u043C\u0435\u0442\u0430",about:"\u041A\u0440\u044B\u043B\u044C\u044F \u0432\u043F\u0435\u0440\u0451\u0434, \u0434\u043E\u043B\u0433\u0438\u0439 \u0444\u043E\u0440\u0441\u0430\u0436, \u043C\u043E\u0449\u043D\u044B\u0439 \u0437\u0430\u043B\u043F.",price:2500,need:6,W:15987182,O:11735610,span:1.05,tip:-2.6,eng:1,fin:1.1,low:1,hp:115,dmg:1.45,turn:1.15,v:1.12,en:1.6,heat:1.05,sp:["\u0418\u043C\u043F\u0443\u043B\u044C\u0441","\u0432\u043E\u043B\u043D\u0430 \u0441\u043C\u0435\u0442\u0430\u0435\u0442 \u043A\u0430\u043C\u043D\u0438 \u0438 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u044B",14],glow:[6.5,1.8,2.6]},{id:"fantom",name:"\u0424\u0430\u043D\u0442\u043E\u043C",about:"\u0413\u0440\u0430\u043D\u0451\u043D\u044B\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043A\u0430: \u0441\u0430\u043C\u044B\u0439 \u044E\u0440\u043A\u0438\u0439, \u0449\u0438\u0442 \u0441\u043B\u0430\u0431\u044B\u0439.",price:5e3,need:7,W:4869463,O:8011728,span:1,tip:3.3,eng:1,fin:1,hp:85,dmg:1.5,turn:1.45,v:1.2,en:1.25,heat:.8,sp:["\u0424\u0430\u0437\u0430","3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448\u044C \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0441\u0451",13],glow:[4.6,2.2,6.5]},{id:"grom",name:"\u0413\u0440\u043E\u043C",about:"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0432\u043E\u043B\u0430 \u0438 \u0447\u0435\u0442\u044B\u0440\u0435 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F. \u041B\u0435\u0442\u0430\u044E\u0449\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C.",price:9e3,need:10,W:7567971,O:14066204,span:1.05,tip:1.4,eng:1,fin:1,hp:180,dmg:1.9,turn:.95,v:1.05,en:1.1,heat:1.1,sp:["\u0423\u0440\u0430\u0433\u0430\u043D","5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0440\u0435\u043B\u044C\u0431\u044B \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430",16],glow:[6,4.4,2]}],Xo=[["\u0417\u0430\u0432\u043E\u0434\u0441\u043A\u0430\u044F",0,0,0],["\u0421\u043D\u0435\u0433",15659250,3112918,60],["\u041D\u043E\u0447\u044C",2500654,16734751,80],["\u041F\u0443\u0441\u0442\u044B\u043D\u044F",12755050,5913120,80],["\u0425\u0430\u043A\u0438",6121286,14725152,100],["\u041A\u0440\u043E\u0432\u044C",8131858,15262422,140],["\u041B\u0430\u0437\u0443\u0440\u044C",2781070,15921902,140],["\u0417\u043E\u043B\u043E\u0442\u043E",14262318,1842208,400]],qu=n=>n>=4?2:n>=2?1:0,fy=[["hp","\u0429\u0438\u0442","+15 \u043A \u0437\u0430\u043F\u0430\u0441\u0443"],["dmg","\u041F\u0443\u0448\u043A\u0438","+20% \u0443\u0440\u043E\u043D\u0430"],["cool","\u041E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435","\u043F\u0443\u0448\u043A\u0438 \u0433\u0440\u0435\u044E\u0442\u0441\u044F \u043D\u0430 8% \u043C\u0435\u043D\u044C\u0448\u0435"],["en","\u0424\u043E\u0440\u0441\u0430\u0436","\u0431\u0430\u043A \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430 15%"],["mag","\u041C\u0430\u0433\u043D\u0438\u0442","\u0434\u0430\u043B\u044C\u0448\u0435 \u0442\u044F\u043D\u0435\u0442 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B"]],Ec=5,Uu=n=>[40,80,140,220,320][n],qo={ring:["\u041A\u043E\u043B\u044C\u0446\u043E",100],center:["\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043D\u0442\u0440",100],cry:["\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B",10],rock:["\u0421\u0431\u0438\u0442\u044B\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434",50],met:["\u0421\u0431\u0438\u0442\u044B\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442",100],near:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443",50],slit:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0432 \u0449\u0435\u043B\u044C",200],tun:["\u0422\u043E\u043D\u043D\u0435\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430",400],foe:["\u0418\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u044C",150],ace:["\u0410\u0441",300],sector:["\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0439 \u0441\u0435\u043A\u0442\u043E\u0440",500],boss:["\u0411\u043E\u0441\u0441",3e3]},Yu=4,lm=8,Bc=()=>pt(lm,1+kt(x.combo/Yu)),rf=[[25e3,"\u0411\u0440\u043E\u043D\u0437\u0430","#d08a55"],[75e3,"\u0421\u0435\u0440\u0435\u0431\u0440\u043E","#d5dde6"],[2e5,"\u0417\u043E\u043B\u043E\u0442\u043E","#ffd21f"],[5e5,"\u041F\u043B\u0430\u0442\u0438\u043D\u0430","#9df1ff"]],hm=n=>[...rf].reverse().find(e=>n>=e[0]),of=!1,Bt=n=>Math.round(n).toLocaleString("ru"),ne={cr:0,own:["strizh"],ship:"strizh",up:{hp:0,dmg:0,cool:0,en:0,mag:0},top:[],paint:{},pown:[0],name:"",day:{d:"",p:0,n:0},riv:[],ms:1,id:Math.random().toString(36).slice(2,12)};try{let n=JSON.parse(localStorage.getItem("rings.p")||"null");n?(Object.assign(ne,n),ne.up=Object.assign({hp:0,dmg:0,cool:0,en:0,mag:0},n.up),ne.ms=Math.max(ne.ms||1,...(ne.top||[]).map(e=>e.s||1))):qi&&(ne.top=[{p:qi,s:0,k:"",d:0}])}catch{}var dy={3:"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 3-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430",4:"\u041F\u043E\u0431\u0435\u0434\u0438 \u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442\u0430",6:"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 6-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430",7:"\u041F\u043E\u0431\u0435\u0434\u0438 \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044F",10:"\u041F\u043E\u0431\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436\u0430"},um=n=>ne.ms>=(n.need||1),Yi=()=>{try{localStorage.setItem("rings.p",JSON.stringify(ne))}catch{}},$s=()=>of&&x.daily?Xt[0]:Xt.find(n=>n.id===ne.ship)||Xt[0],el=[{name:"\u041F\u043E\u043B\u0435 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u043E\u0432",rock:[1,1,1],lo:[.014,.034,.052],hi:[.17,.092,.066],flo:[.03,.052,.072],fhi:[.165,.11,.088],sun:[1,.74,.52],pl:[1,1,1],k:1},{name:"\u041B\u0435\u0434\u044F\u043D\u043E\u0435 \u043F\u043E\u043B\u0435",rock:[1.1,1.65,2.15],lo:[.008,.045,.062],hi:[.06,.125,.15],flo:[.026,.075,.1],fhi:[.09,.16,.19],sun:[.86,.95,1],pl:[.5,.85,1.2],k:.9},{name:"\u041A\u043B\u0430\u0434\u0431\u0438\u0449\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0435\u0439",rock:[.72,.66,.64],lo:[.028,.021,.014],hi:[.15,.06,.03],flo:[.055,.04,.027],fhi:[.17,.085,.048],sun:[1,.58,.32],pl:[1.05,.55,.38],k:1.15},{name:"\u0413\u0440\u043E\u0437\u043E\u0432\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C",rock:[.85,.74,1.12],lo:[.028,.012,.058],hi:[.15,.045,.16],flo:[.055,.03,.105],fhi:[.16,.065,.185],sun:[.92,.78,1],pl:[.75,.6,1.25],k:1.6}],af=["rock","lo","hi","flo","fhi","sun","pl"],oi=Object.fromEntries(af.map(n=>[n,{value:new L(...el[0][n])}])),tl={value:0},Mn=new tc({canvas:q("c"),antialias:!1,powerPreference:"high-performance",stencil:!1});Mn.toneMapping=ui;Mn.autoClear=!1;var Nt=new os,Ne=new cn(62,1,.5,9e3),Gi=new L(.6,.66,-.4).normalize(),fm=new L(-.62,.5,.42).normalize(),Js=St.q!=="low";function cf(n,e,t){let i=new Float32Array(n*n),s=1,r=0;for(let o=0;o<t;o++){let a=e<<o,c=new Float32Array(a*a).map(()=>Ve());for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=h/n*a,m=l/n*a,d=kt(u),_=kt(m),g=u-d,p=m-_;g=g*g*(3-2*g),p=p*p*(3-2*p);let f=(d+1)%a,y=(_+1)%a;i[l*n+h]+=s*At(At(c[_*a+d],c[_*a+f],g),At(c[y*a+d],c[y*a+f],g),p)}r+=s,s*=.55}return i.map(o=>o/r)}function dm(n,e,t,i){let s=new Uint8Array(n*n*4);for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=r*n+o,c=e[r*n+(o+1)%n]-e[r*n+(o+n-1)%n],l=e[(r+1)%n*n+o]-e[(r+n-1)%n*n+o];s[a*4]=Et(e[a],0,1)*255,s[a*4+1]=Et(.5+c*i,0,1)*255,s[a*4+2]=Et(.5+l*i,0,1)*255,s[a*4+3]=Et(t[a],0,1)*255}return pm(new Pr(s,n,n))}function pm(n){return n.wrapS=n.wrapT=Er,n.minFilter=Ii,n.magFilter=_n,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}var st=512,lf=cf(st,4,6),hf=cf(st,3,6),zc=cf(st,8,5),Ic=(()=>{let n=new Float32Array(st*st),e=new Float32Array(st*st);for(let t=0;t<st*st;t++){let i=t%st,s=t/st|0,r=lf[t],o=Jt(hf[s*2%st*st+i*2%st]-.5)*2,a=Jt(zc[t]-.5)*2;n[t]=.3+r*.55+(zc[s*3%st*st+i*3%st]-.5)*.42-(1-pt(1,o*9))*.3-(1-pt(1,a*11))*.16}for(let t=0;t<90;t++){let i=kt(Ve(0,st)),s=kt(Ve(0,st)),r=4+Ve()**3*34;for(let o=-r*1.4|0;o<r*1.4;o++)for(let a=-r*1.4|0;a<r*1.4;a++){let c=rn(a,o)/r;c>1.4||(e[(s+o+st)%st*st+(i+a+st)%st]+=c<1?(c*c-.8)*.32:(1.4-c)*.16)}}for(let t=0;t<st*st;t++)n[t]=Et(n[t]+e[t],0,1);return dm(st,n,n.map(t=>.75+t*.25),1.5)})(),uf=(()=>{let n=st,e=1024,t=new Float32Array(e*e).fill(.8),i=new Float32Array(e*e).fill(.5),s=(r,o,a,c,l)=>{if(l>0&&(a>44||c>44)&&Ve()<.95){if(a>c){let d=kt(a*Ve(.3,.7));s(r,o,d,c,l-1),s(r+d,o,a-d,c,l-1)}else{let d=kt(c*Ve(.3,.7));s(r,o,a,d,l-1),s(r,o+d,a,c-d,l-1)}return}let h=Ve(.58,.95),u=Ve(.35,.75),m=Ve()<.5;for(let d=0;d<c;d++)for(let _=0;_<a;_++){let g=pt(_,d,a-_,c-d),p=(o+d)*e+r+_,f=g<2?.16:g<4?h*1.12:h;m&&g>5&&g<9&&(_+d)%14<2&&(f*=.6),t[p]=f,i[p]=g<2?1:u}if(Ve()<.28&&a>26&&c>26)for(let d=o+9;d<o+c-8;d+=6)for(let _=0;_<3;_++)for(let g=r+9;g<r+a-8;g++)t[(d+_)*e+g]=_?.3:.75};s(0,0,e,e,10);for(let r=0;r<e;r++)for(let o=0;o<e;o++){let a=r*e+o,c=(m,d,_)=>m[_%n*n+d%n],l=c(zc,o*2,r>>4),h=c(lf,o>>1,r>>1),u=Jt(c(hf,o,r)-.5);t[a]*=.5+h*.5+l*.35,u<.012&&(t[a]*=.55),i[a]=Et(i[a]+(h-.5)*.7,.15,1)}return dm(e,t,i,1.1)})(),ff=(()=>{let n=new Uint8Array(st*st*4);for(let e=0;e<st*st;e++)n[e*4]=lf[e]*255,n[e*4+1]=hf[e]*255,n[e*4+2]=zc[e]*255,n[e*4+3]=255;return pm(new Pr(n,st,st))})(),py=(()=>{let e=new Uint8Array(32768),t=new Float32Array(32**3),i=1;for(let r of[4,8,16]){let o=new Float32Array(r**3).map(()=>Ve()),a=(c,l,h)=>o[(h%r*r+l%r)*r+c%r];for(let c=0,l=0;c<32;c++)for(let h=0;h<32;h++)for(let u=0;u<32;u++,l++){let m=u/32*r,d=h/32*r,_=c/32*r,g=kt(m),p=kt(d),f=kt(_),y=A=>A*A*(3-2*A),b=y(m-g),M=y(d-p),I=y(_-f);t[l]+=i*At(At(At(a(g,p,f),a(g+1,p,f),b),At(a(g,p+1,f),a(g+1,p+1,f),b),M),At(At(a(g,p,f+1),a(g+1,p,f+1),b),At(a(g,p+1,f+1),a(g+1,p+1,f+1),b),M),I)}i*=.5}for(let r=0;r<e.length;r++)e[r]=t[r]/1.75*255;let s=new Eo(e,32,32,32);return s.format=Lo,s.minFilter=s.magFilter=_n,s.wrapS=s.wrapT=s.wrapR=Er,s.unpackAlignment=1,s.needsUpdate=!0,s})(),on={mat:{value:1},time:{value:0}};function nl(n,e,t,i,s=1){let r=new mi({vertexColors:!0,...i});return r.defines={...r.defines,DET:n===Ic?"4.7":"3.1",DK:n===Ic?".8":(.35*s).toFixed(3),TKK:s.toFixed(3)},r.onBeforeCompile=o=>{o.uniforms.uTex={value:n},o.uniforms.uMat=on.mat,o.uniforms.uTint=n===Ic?oi.rock:{value:new L(1,1,1)},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOP,vON;varying mat3 vM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vOP=position;vON=normal;vM=normalMatrix;
        #ifdef USE_INSTANCING
          float is=length(instanceMatrix[0].xyz);vOP*=is;vM=normalMatrix*(mat3(instanceMatrix)/is);
        #endif`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOP,vON;varying mat3 vM;uniform sampler2D uTex;uniform float uMat;uniform vec3 uTint;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 tw=pow(abs(normalize(vON)),vec3(4.));tw/=tw.x+tw.y+tw.z;vec3 q=vOP*${e.toFixed(4)};
        vec4 tx=texture2D(uTex,q.yz),ty=texture2D(uTex,q.zx),tz=texture2D(uTex,q.xy),tt=tx*tw.x+ty*tw.y+tz*tw.z;
        vec3 q2=q*DET+.37;vec4 dt=texture2D(uTex,q2.yz)*tw.x+texture2D(uTex,q2.zx)*tw.y+texture2D(uTex,q2.xy)*tw.z;
        float big=texture2D(uTex,(q.xy+q.zz)*.21).r;tt.r=clamp(mix(.74,tt.r,TKK)+(dt.r-.55)*DK,0.,1.3);
        float lum=dot(diffuseColor.rgb,vec3(.33));
        diffuseColor.rgb=mix(mix(vec3(.4),diffuseColor.rgb,smoothstep(.35,.75,(max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)))/max(diffuseColor.r,.01))*step(.6,diffuseColor.r)+smoothstep(.6,.8,lum)),diffuseColor.rgb*mix(.1,1.45,tt.r*tt.r*.5+tt.r*.5)*mix(vec3(.62,.52,.44),vec3(1.08),mix(1.,smoothstep(.3,.75,big),TKK)),uMat);diffuseColor.rgb*=uTint;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.95,roughnessFactor*(.45+tt.a),uMat);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=uMat;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec3 g=vec3(0.,tx.gb-.5)*tw.x+vec3(ty.b-.5,0.,ty.g-.5)*tw.y+vec3(tz.gb-.5,0.)*tw.z;vec4 dx=texture2D(uTex,q2.yz),dy=texture2D(uTex,q2.zx),dz=texture2D(uTex,q2.xy);g+=(vec3(0.,dx.gb-.5)*tw.x+vec3(dy.b-.5,0.,dy.g-.5)*tw.y+vec3(dz.gb-.5,0.)*tw.z)*.75;
        normal=normalize(normal-vM*g*${t.toFixed(2)}*uMat);`)},r.customProgramCacheKey=()=>"surf"+e+"_"+t+"_"+s,r}var xs=nl(uf,.13,1.1,{roughness:.8,metalness:.3},.5),Ks=nl(uf,.045,2,{roughness:.95,metalness:.35},.8),df=nl(Ic,.03,5,{roughness:1,metalness:0}),An=()=>new hn({vertexColors:!0}),eo=class{constructor(){this.parts=[]}add(e,t,i=1){e.index&&(e=e.toNonIndexed()),e.deleteAttribute("uv"),e.computeVertexNormals();let s=new xe(t),r=e.attributes.position.count,o=new Float32Array(r*3);for(let a=0;a<r;a++)o.set([s.r*i,s.g*i,s.b*i],a*3);return e.setAttribute("color",new Lt(o,3)),this.parts.push(e),this}box(e,t,i,s,r,o,a,c,l=0){let h=new mn(s,r,o);return l&&h.rotateZ(l),this.add(h.translate(e,t,i),a,c)}tube(e,t,i,s,r,o,a,c=16,l=!1,h){let u=new Dt(r,s,o,c,1,l);return u.rotateX(Rt/2),this.add(u.translate(e,t,i),a,h)}wing(e,t,i){let s=u=>{let[m,d,_,g,p]=u;return[[m,d,_-g/2],[m,d+p/2,_-g*.1],[m,d+p/2,_+g/2],[m,d-p/2,_+g/2],[m,d-p/2,_-g*.1]]},r=s(e),o=s(t),a=[],c=(u,m,d,_)=>a.push(...u,...m,...d,...u,...d,..._),l=t[0]<e[0];for(let u=0;u<5;u++){let m=(u+1)%5;l?c(r[u],r[m],o[m],o[u]):c(r[u],o[u],o[m],r[m])}for(let u=1;u<4;u++)l?a.push(...o[0],...o[u],...o[u+1]):a.push(...o[0],...o[u+1],...o[u]);let h=new lt;return h.setAttribute("position",new Oe(a,3)),this.add(h,i)}greeble(e,t,i,s,r,o,a,c=1){for(let l=0;l<e;l++)this.box(Ve(t,i),o+Ve(-.02,.05)*c,Ve(s,r),Ve(.12,.5)*c,Ve(.08,.24)*c,Ve(.12,.55)*c,Ve()<.02?12075802:Ve()<.3?5591627:a);return this}done(){return Mc(this.parts)}};var gi=25;function my(){let n=new eo,e=new eo,t=46;for(let i=0;i<t;i++){let s=i/t*Rt*2,r=i%6===0,o=(l,h,u,m,d,_=0,g,p=n)=>{let f=new mn(u,h,m);f.translate(l,0,_),f.rotateZ(s+0),p.add(f,d,g)},a=5920336,c=(gi+3)*2*Rt/t;if(o(gi+2.6,c*.97,r?6.5:Ve(2.6,3.6),r?9:Ve(4.5,6),r?7038558:a),r){o(gi+5.6,1.8,3.5,4,9183769);for(let l of[-4.7,4.7])o(gi+1.6,1.7,1,.4,16768160,l,6,e),o(gi+4.4,1.2,.8,.4,16768160,l,5,e)}else{for(let l=0;l<11;l++)o(gi+Ve(1.2,4.8),Ve(.25,1.5),Ve(.3,1.3),Ve(4.6,7.4),Ve()<.14?9051924:Ve()<.45?3420717:7827818);i%3===0&&o(gi+4.4,c*.8,.5,5,10101012);for(let l of[-3.4,3.4])i%2&&o(gi+.95,c*.55,.22,.3,10351103,l,3.4,e)}}return[n.done(),e.done()]}var ls=(n,e,t)=>{let i=$e(n*127.1+e*311.7+t*74.7)*43758.5453;return i-kt(i)};function gy(n,e,t){let i=kt(n),s=kt(e),r=kt(t),o=h=>h*h*(3-2*h),a=o(n-i),c=o(e-s),l=o(t-r);return At(At(At(ls(i,s,r),ls(i+1,s,r),a),At(ls(i,s+1,r),ls(i+1,s+1,r),a),c),At(At(ls(i,s,r+1),ls(i+1,s,r+1),a),At(ls(i,s+1,r+1),ls(i+1,s+1,r+1),a),c),l)}function Xr(n,e){let t=new Ur(1,n);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=Mp(t,1e-4);let i=t.attributes.position,s=new Float32Array(i.count*3),r=new L,o=Ve(.75,1.2),a=Ve(.65,1),c=Ve(.8,1.3),l=Array.from({length:16},()=>[new L(Ve(-1,1),Ve(-1,1),Ve(-1,1)).normalize(),Ve(.7,.98)]);for(let h=0;h<i.count;h++){r.fromBufferAttribute(i,h).normalize();let u=(p,f)=>gy(r.x*p+e+f,r.y*p+e,r.z*p+9),m=1-Jt(u(2.6,5)*2-1),d=.66+u(1.3,0)*.6+m*m*.2;for(let[p,f]of l){let y=r.dot(p);y>.2&&(d=pt(d,At(d,f/y,.86)))}let _=1-Jt(u(7,3)*2-1);d+=(_*_-.4)*.1+(u(15,1)-.5)*.07+(u(31,2)-.5)*.03,i.setXYZ(h,r.x*d*o,r.y*d*a,r.z*d*c);let g=Et(m*.45+_*.55,.3,1.1);s.set([.4*g,.345*g,.3*g],h*3)}return t.setAttribute("color",new Lt(s,3)),t.computeVertexNormals(),t}var pf="uniform sampler2D uN;vec3 nz(vec2 p){return texture2D(uN,p).rgb;}",mf=new Gt({side:ln,depthWrite:!1,depthTest:!1,uniforms:{uN:{value:ff},uMat:on.mat,uSun:{value:Gi},lo:oi.lo,hi:oi.hi,fl:tl},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);}",fragmentShader:pf+`varying vec3 d;uniform float uMat,fl;uniform vec3 uSun,lo,hi;void main(){vec3 v=normalize(d);
    vec2 p=vec2(v.x*.5+v.z*.12,v.y*.5-v.z*.08);vec3 a=nz(p*.55),b=nz(p*1.4+a.xy*.35);
    float up=smoothstep(-.35,.75,v.y+(a.x-.5)*.9);float c=smoothstep(.38,.8,b.x*.6+a.y*.45);
    vec3 deep=mix(vec3(.004,.010,.019),vec3(.012,.011,.015),up);
    vec3 col=deep+c*mix(lo,hi*(1.+fl*.7),up)*(.35+b.y);
    col+=vec3(.5,.3,.16)*pow(max(dot(v,uSun),0.),24.)*1.5;
    gl_FragColor=vec4(mix(vec3(.055,.075,.11),col,uMat),1.);}`}),so=new Re(new ft(100,24,16),mf);so.frustumCulled=!1;so.renderOrder=-10;Nt.add(so);var Zr=1500,Hc=new Ht;Nt.add(Hc);var mm=new Re(new ft(Zr,72,48),new Gt({uniforms:{uN:{value:ff},uMat:on.mat,uSun:{value:fm},uTime:on.time,pl:oi.pl},vertexShader:"varying vec3 p,n,v;void main(){p=normalize(position);n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:pf+`varying vec3 p,n,v;uniform vec3 uSun;uniform float uMat,uTime;uniform vec3 pl;void main(){
    vec2 q=vec2(p.x*.6+p.z*.3+uTime*.0012,p.y);vec3 w=nz(q*vec2(.7,1.6));float y=p.y+(w.x-.5)*.11+(nz(q*vec2(2.,5.)).y-.5)*.035;
    vec3 b=nz(vec2(.13,y*1.35)),f=nz(vec2(.4+q.x*.05,y*4.));
    vec3 c=mix(vec3(.72,.38,.17),vec3(.95,.74,.5),smoothstep(.3,.68,b.x));c=mix(c,vec3(.42,.2,.11),smoothstep(.56,.75,b.y)*.75);c*=.75+f.z*.5;
    float d=dot(n,uSun),l=smoothstep(-.12,.75,d);float rim=pow(1.-max(dot(n,v),0.),3.);
    vec3 w2=nz(q*vec2(3.,8.)+w.xy*.7);float fl=nz(vec2(q.x*4.+w2.x*1.3,y*15.+w2.y*.5)).x,tb=nz(q*vec2(5.,11.)+w.xy*.6).z;c=mix(c,vec3(1.,.86,.66),smoothstep(.55,.8,fl)*.45);c*=.8+w2.z*.42;vec2 sp=(p.xy-vec2(-.34,.16))*vec2(1.,2.1);float st=smoothstep(.13,.03,length(sp+(w2.xy-.5)*.03));c=mix(c,vec3(.62,.2,.09)*(.7+fl*.8),st*.8);c*=.72+tb*.56;vec3 col=pow(c,vec3(1.25))*l*.8+vec3(.9,.5,.28)*rim*l*.45+vec3(.01,.012,.02);col*=pl;
    gl_FragColor=vec4(mix(vec3(.3,.25,.2)*(max(d,0.)*.9+.1),col,uMat),1.);}`})),gm=new Gt({transparent:!0,side:En,depthWrite:!1,uniforms:{uN:{value:ff},uMat:on.mat,uSun:{value:fm},uC:{value:new L}},vertexShader:"varying vec3 p,w;void main(){p=position;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:pf+`varying vec3 p,w;uniform vec3 uSun,uC;uniform float uMat;void main(){float r=length(p.xy)/${Zr}.;
    float a=nz(vec2(r*.9,.2)).x*.6+nz(vec2(r*5.,.7)).z*.6;a=smoothstep(.36,.78,a);a*=smoothstep(1.3,1.36,r)*smoothstep(2.6,2.45,r)*(1.-smoothstep(.02,.0,abs(r-2.05)-.03)*.9);
    vec3 o=w-uC;float t=dot(o,uSun);float s=length(o-uSun*t);float sh=t<0.?smoothstep(${Zr*.97}.,${Zr*1.03}.,s):1.;
    gl_FragColor=vec4(mix(vec3(.5,.37,.27),vec3(.95,.78,.6),nz(vec2(r*3.,.4)).y)*(.05+sh*.85),a*.85*uMat);}`.replace(/(\d+\.\d+)\.,/g,"$1,")}),gf=new Re(new Nr(Zr*1.3,Zr*2.6,128,1),gm);gf.rotation.set(-1.22,.38,0);Hc.add(mm,gf);{let e=new Float32Array(4500),t=new Float32Array(1500),i=new L;for(let o=0;o<1500;o++)i.set(Ve(-1,1),Ve(-1,1),Ve(-1,1)).normalize().toArray(e,o*3),t[o]=Ve()**7;let s=new lt;s.setAttribute("position",new Lt(e,3)),s.setAttribute("s",new Lt(t,1));let r=new Lr(s,new Gt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Hn,uniforms:{px:on.px={value:1}},vertexShader:"attribute float s;uniform float px;varying float b;void main(){b=.35+s*3.;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position*100.,1.);gl_PointSize=(1.6+s*5.)*px;}",fragmentShader:"varying float b;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.8,.9,1.)*b*pow(max(1.-r,0.),1.5),1.);}"}));r.frustumCulled=!1,r.renderOrder=-9,Nt.add(r)}{let n=new os,e=new Re(so.geometry,mf);n.add(e);let t=(s,r,o,a)=>{let c=new Re(new ft(a,12,8),new hn({color:new xe(r).multiplyScalar(o)}));c.position.copy(s).multiplyScalar(60),n.add(c)};t(Gi,16766626,14,9),t(new L(.4,.3,-.8),13208149,.9,26),t(new L(.5,-.8,.1),2908060,.9,26);let i=new Ls(Mn);Nt.environment=i.fromScene(n,.02).texture,Nt.environmentIntensity=.3}var qn=new Br(16768959,7.4);Nt.add(qn,qn.target);var xm=new Br(7312312,1.25);xm.position.set(-.7,.15,.7);Nt.add(xm);var Yo=tn?1024:2048,Zu=105;Mn.shadowMap.enabled=Js;Mn.shadowMap.type=xu;if(Js){let n=qn.shadow.camera;qn.castShadow=!0,qn.shadow.mapSize.set(Yo,Yo),n.left=n.bottom=-Zu,n.right=n.top=Zu,n.near=1,n.far=620,qn.shadow.normalBias=.35,qn.shadow.bias=-6e-4,qn.shadow.radius=2.5}var kc=new L,$u=new L,Vs=new L;kc.crossVectors(new L(0,1,0),Gi).normalize();$u.crossVectors(Gi,kc);function xy(n,e,t){let i=Zu*2/Yo;Vs.set(n,e,t);let s=Math.round(Vs.dot(kc)/i)*i,r=Math.round(Vs.dot($u)/i)*i,o=Vs.dot(Gi);qn.target.position.set(0,0,0).addScaledVector(kc,s).addScaledVector($u,r).addScaledVector(Gi,o),qn.position.copy(qn.target.position).addScaledVector(Gi,320)}var vm=new Io(8021592,1321538,.2);Nt.add(vm);var Vc=new Ns(16751178,0,160,1.6);Nt.add(Vc);var[vy,_y]=Ap(),[yy,My]=Rp(),[by,Sy]=my(),Vr={},bt=new Ht,ea=new Re(new lt,An()),_i=new Re(ea.geometry,xs),Gc=new mi({color:10470618,transparent:!0,opacity:.3,roughness:.04,metalness:.75,envMapIntensity:5,depthWrite:!1}),xf=new Re(ea.geometry,Gc);xf.renderOrder=3;bt.add(_i,ea,xf);bt.rotation.order="YXZ";Nt.add(bt);var il=new Ns(16747066,12,40,1.8);il.position.set(0,.8,5.2);bt.add(il);var Ey=(n,e)=>new Gt({transparent:!0,depthWrite:!1,blending:Hn,side:En,uniforms:{uTime:on.time,k:{value:1},a:{value:new xe(n)},b:{value:new xe(e)}},vertexShader:"varying float t;varying vec3 n,v;void main(){t=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float t;varying vec3 n,v;uniform float uTime,k;uniform vec3 a,b;void main(){float e=clamp(1.-t,0.,1.),f=clamp(abs(dot(normalize(n),normalize(v))),0.,1.);float w=pow(e,2.2)*pow(f,1.6)*(.85+.15*sin(uTime*70.+t*22.));gl_FragColor=vec4(mix(b,a,e*e*e)*w*k,1.);}"}),wy=new Dt(.12,.74,1,18,8,!0).translate(0,.5,0).rotateX(Rt/2),Wc=Ey(new xe(6,3.1,1.3),new xe(3,.8,.2)),_m=[0,1,2,3].map(()=>{let n=new Re(wy,Wc);return bt.add(n),n}),Pc=Xt[0];function Ju(n,e=ne.paint[n.id]||0){let t=Xo[e]||Xo[0],i=Object.fromEntries(["hp","dmg","cool","en","mag"].map(r=>[r,of&&x.daily?0:qu(ne.up[r])])),s=n.id+e+Object.values(i).join("");if(!Vr[s]){let r=Object.keys(Vr);if(r.length>14){let o=Vr[r[0]];o.hull!==_i.geometry&&(o.hull.dispose(),o.glow.dispose(),o.glass.dispose()),delete Vr[r[0]]}Vr[s]=Tp(e?{...n,W:t[1],O:t[2]}:n,i)}return Vr[s]}function vf(n){let e=Ju(n);Pc={...n,guns:e.guns,engs:e.eng},_i.geometry=e.hull,ea.geometry=e.glow,xf.geometry=e.glass,_m.forEach((t,i)=>{let s=e.eng[i];t.visible=!!s,s&&(t.position.set(s[0],s[1],s[2]-.25),t.r=s[3]/.92)}),Wc.uniforms.a.value.setRGB(...n.glow),Wc.uniforms.b.value.setRGB(n.glow[0]*.5,n.glow[1]*.3,n.glow[2]*.3),il.color.setRGB(...n.glow.map(t=>t/6.5))}vf($s());var sl=Array.from({length:7},()=>{let n=new Ht,e=new Re(Sy,An());return n.add(new Re(by,Ks),e),n.l=e,Nt.add(n),n}),Yn=Array.from({length:7},()=>{let n=new Ht;return n.add(new Re(vy,xs),new Re(_y,An()),new Re(yy,xs),new Re(My,An())),n.scale.setScalar(1.5),n.rotation.order="YXZ",n.visible=!1,Nt.add(n),{m:n,on:!1}}),ro=[["\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442","\u0431\u044C\u0451\u0442 \u0437\u0430\u043B\u043F\u0430\u043C\u0438: \u043D\u0435 \u0441\u0442\u043E\u0439 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435",Cp],["\u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C","\u0432\u044B\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438",Ip],["\u0421\u0442\u0440\u0430\u0436","\u0441\u0442\u0440\u0435\u043B\u044F\u0439, \u043A\u043E\u0433\u0434\u0430 \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E",Pp]].map(([n,e,t])=>{let[i,s]=t(),r=new Ht,o=new Ht;return o.add(new Re(i,Ks),new Re(s,An())),r.add(o),r.visible=!1,r.rotation.order="YXZ",Nt.add(r),{name:n,tip:e,m:r,sp:o}}),Lc=new Re(new Ur(6,3),new hn);ro[2].m.add(Lc);var ki=ro[0].m,xn=(n,e,t)=>{let i=new nc(n,e,t);return i.frustumCulled=!1,i.instanceMatrix.setUsage(Eu),Nt.add(i),i},ym=1500,Se=new Yt,_f=[[Xr(tn?20:32,3),16,1],[Xr(tn?20:32,41),16,1],[Xr(tn?7:11,77),90,0],[Xr(tn?7:10,15),90,0]].map(([n,e,t])=>({big:t,m:xn(n,df,e),r:Array.from({length:e},()=>({}))})),Ty=Dp(),Ay={big:1,wreck:1,m:xn(Ty,Ks,34),r:Array.from({length:34},()=>({}))};_f.push(Ay);var Ry=43,yf=52,[Cy,Iy]=Up(Ry,yf),Op=xn(Cy,Ks,8),Bp=xn(Iy,An(),8),[Py,Ly]=Np(),zp=xn(Py,Ks,30),Hp=xn(Ly,An(),30),kp=xn(Xr(tn?18:30,61),df,12),js=Array.from({length:3},()=>({on:!1,beams:[],rocks:[]})),Dy=(()=>{let n=new eo;return n.box(0,0,0,1,.22,.7,5591628).box(.3,.16,.1,.4,.2,.5,3815477,1,.5).box(-.3,-.1,-.2,.5,.12,.9,8007452,1,-.4),n.done()})(),Mf=tn?90:220,Nu=xn(Dy,xs,Mf),rl=Array.from({length:Mf},()=>({life:0,p:new L,v:new L,r:[0,0,0],w:[0,0,0],s:1})),Vp=0,Fu=xn((()=>{let n=new eo;return n.tube(0,0,0,.16,.16,1.7,14209732,10).tube(0,0,-1,.02,.16,.4,12728854,10).box(0,0,.7,.9,.05,.4,5591628).box(0,0,.7,.05,.9,.4,5591628),n.done()})(),xs,24),Ku=new Gt({transparent:!0,depthWrite:!1,blending:Hn,side:En,vertexShader:"attribute float dummy;varying vec2 u;varying vec3 c;void main(){u=uv*2.-1.;c=instanceColor;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;varying vec3 c;void main(){float r=length(u);float a=smoothstep(.62,.95,r)*(1.-smoothstep(.95,1.,r));gl_FragColor=vec4(c*a,1.);}"});Ku.vertexShader=Ku.vertexShader.replace("attribute float dummy;","");var Gr=xn(new Rr(2,2),Ku,14),bf=Array.from({length:14},()=>({t:9,p:new L,s:1,c:new xe}));Gr.setColorAt(0,new xe(0,0,0));var Gp=0,Wp=Lp(),Sf=[0,1].map(()=>{let n=new Ht;return n.add(new Re(Wp[0],Ks),new Re(Wp[1],An())),Nt.add(n),{m:n,s:-1e9}}),ms=new Ht,zo=[],fs=xn(new mn(1,1,1),new hn,26),Uy=Array.from({length:26},(n,e)=>({t:e*.13,d:.5,a:new L,b:new L,red:0}));Nt.remove(fs);ms.add(fs);Nt.add(ms);fs.setColorAt(0,new xe(1,1,1));for(let n=0;n<2;n++){let[e,t]=Lu(n);for(let i=0;i<4;i++){let s=new Ht,r=[[-900,230,0],[-640,420,-500],[-1250,60,-300],[-820,-160,300]][i];s.add(new Re(e,Ks),new Re(t,An())),s.position.set(n?-r[0]*1.05+60:r[0],r[1]+(n?60:0),r[2]),s.scale.setScalar([190,120,150,110][i]),s.rotation.set(Ve(-.15,.15),(n?1:-1)*(Rt/2-.5)+Ve(-.3,.3),Ve(-.15,.15)),ms.add(s),zo.push({m:s,side:n})}}var Mm={shield:["\u0429\u0438\u0442","#59b4ff","\u043F\u0440\u0438\u043C\u0435\u0442 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440",20],triple:["\u0422\u0440\u043E\u0439\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B","#ff9a3c","\u0438 \u043F\u0443\u0448\u043A\u0438 \u043D\u0435 \u0433\u0440\u0435\u044E\u0442\u0441\u044F",9],slow:["\u0417\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435","#c58cff","\u0432\u0440\u0435\u043C\u044F \u0442\u0435\u0447\u0451\u0442 \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435",6]},Xp=Object.fromEntries(Object.entries(Mm).map(([n,[,e]])=>{let t=new Ht,i=new xe(e),s=new Re(new Ur(1.1,0),new hn({color:i.clone().multiplyScalar(1.9)})),r=new Re(new pi(2.5,.16,6,28),new hn({color:i.clone().multiplyScalar(1.2)})),o=r.clone();return o.rotation.x=Rt/2,t.add(s,r,o),[n,t]})),ol=Array.from({length:6},()=>{let n=new Ht,e={};for(let t in Xp)e[t]=Xp[t].clone(),n.add(e[t]);return n.visible=!1,Nt.add(n),{m:n,o:e,on:!1}}),Xc=new Gt({transparent:!0,depthWrite:!1,blending:Hn,side:En,uniforms:{c:{value:new xe},k:{value:0}},vertexShader:"varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 n,v;uniform vec3 c;uniform float k;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*pow(f,5.)*.55*k,1.);}"}),Zo=new Re(new ft(1,32,20),Xc);Zo.scale.set(7.6,2.9,5.6);Zo.visible=!1;bt.add(Zo);var Vi=new Re(new ft(1,40,24),Xc.clone());Vi.visible=!1;Nt.add(Vi);Vi.material.uniforms.c.value.setRGB(3,.8,1.4);var Ho=xn(new mn(1,1,1),new hn({color:new xe(9,7,14)}),40);Ho.visible=!1;var bm=60,Wr=xn(Xr(tn?9:14,120),df,bm),Nn=Array.from({length:bm},()=>({s:-1e9,hp:0,on:!1,rx:0,ry:0})),Sm=70,ko=xn(new pc(1,0).scale(.8,1.35,.8),new mi({color:3528703,emissive:1619199,emissiveIntensity:2.2,roughness:.15,metalness:.1,flatShading:!0}),Sm),ta=Array.from({length:Sm},()=>({on:!1,s:0,x:0,y:0})),Em=new mn(.32,.32,9),Ef=120,Ou=xn(Em,new hn({color:new xe(1.6,6,8)}),Ef),qp=xn(Em,new hn({color:new xe(9,1.1,.5)}),Ef),wm=()=>Array.from({length:Ef},()=>({on:!1,p:new L,v:new L,life:0})),$r=wm(),na=wm(),qc=5e3,Tm=new lt,ds={};for(let[n,e]of[["position",3],["vel",3],["inf",4],["col",3]])ds[n]=new Lt(new Float32Array(qc*e),e).setUsage(Eu),Tm.setAttribute(n,ds[n]);ds.inf.array.fill(-99);var wf=new Lr(Tm,new Gt({transparent:!0,depthWrite:!1,blending:Hn,uniforms:{uTime:on.time,h:on.h={value:800}},vertexShader:`attribute vec3 vel,col;attribute vec4 inf;uniform float uTime,h;varying vec3 c;void main(){float t=uTime-inf.x,l=t/inf.y;
    if(l<0.||l>1.){gl_Position=vec4(9.);gl_PointSize=0.;return;}
    vec3 p=position+vel*(1.-exp(-inf.w*t))/inf.w;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;
    gl_PointSize=min(inf.z*(1.-l*.6)*h/max(-m.z,1.),h*.25);c=col*(1.-l)*(1.-l);}`,fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*pow(max(1.-r,0.),2.),1.);}"}));wf.frustumCulled=!1;Nt.add(wf);var Bs=0,Vo=-1,Dc=0;function ps(n,e,t,i,s,r,o,a,c,l,h,u){Wn.part&&(Vo<0&&(Vo=Bs),ds.position.setXYZ(Bs,n,e,t),ds.vel.setXYZ(Bs,i,s,r),ds.inf.setXYZW(Bs,on.time.value,o,a,c),ds.col.setXYZ(Bs,l,h,u),Bs=(Bs+1)%qc,Dc++)}function Ny(){if(Dc){for(let n of Object.values(ds)){n.clearUpdateRanges();let e=n.itemSize,t=pt(Dc,qc);Vo+t<=qc&&n.addUpdateRange(Vo*e,t*e),n.needsUpdate=!0}Vo=-1,Dc=0}}var si=new L;function to(n,e,t,i){let s=kt(50+e*16);for(let r=0;r<s;r++){si.set(Z(-1,1),Z(-1,1),Z(-1,1)).normalize().multiplyScalar(Z(6,26)*(1+e*.16));let o=Z(1,5);ps(n.x,n.y,n.z,si.x,si.y,si.z+t,Z(.4,1.5),Z(.5,1.6)*(1+e*.1),1.3,o*1.3,o*.55,o*.16)}for(let r=0;r<12;r++)ps(n.x,n.y,n.z,Z(-8,8),Z(-8,8),Z(-8,8)+t,Z(.25,.6),5+e*2.2,2,1.6,.7,.22);if(Vc.position.copy(n),Vc.intensity=900+e*350,Fy(n,5+e*5,3,1.3,.5),i)for(let r=0;r<(tn?6:12)+e*(tn?1:2);r++){let o=rl[Vp=(Vp+1)%Mf];si.set(Z(-1,1),Z(-1,1),Z(-1,1)).normalize(),o.p.copy(n).addScaledVector(si,1+e*.4),o.v.copy(si).multiplyScalar(Z(8,34)*(1+e*.08)),o.v.z+=t*Z(.85,1.05),o.life=o.max=Z(1,2.4),o.s=Z(.35,1.2)*(1+e*.12),o.r=[Z(6),Z(6),Z(6)],o.w=[Z(-9,9),Z(-9,9),Z(-9,9)],o.hot=r%3===0}}var Fy=(n,e,t,i,s)=>{let r=bf[Gp=(Gp+1)%14];r.t=0,r.p.copy(n),r.s=e,r.c.setRGB(t,i,s)},Xn=(n,e,t=10,i=1.4,s=3.4,r=4)=>{for(let o=0;o<t;o++)ps(n.x,n.y,n.z,Z(-22,22),Z(-22,22),Z(-14,26)+e,Z(.15,.5),Z(.4,1.1),2,i,s,r)},Wi=220,Yc=new Gt({transparent:!0,depthWrite:!1,blending:Hn,uniforms:{cp:{value:new L},st:{value:1},al:{value:1}},vertexShader:`attribute float e;uniform vec3 cp;uniform float st;varying float a;void main(){vec3 p=mod(position-cp,${Wi}.)-${Wi/2}.;p.z+=e*st;vec4 m=vec4(mat3(viewMatrix)*p,1.);a=(1.-e*.9)*smoothstep(${Wi/2}.,40.,length(p))*smoothstep(4.,14.,length(p.xy));gl_Position=projectionMatrix*m;}`,fragmentShader:"varying float a;uniform float al;void main(){gl_FragColor=vec4(vec3(.8,.9,1.)*a*al,1.);}"});{let e=[],t=[];for(let r=0;r<700;r++){let o=[Z(Wi),Z(Wi),Z(Wi)];e.push(...o,...o),t.push(0,1)}let i=new lt;i.setAttribute("position",new Oe(e,3)),i.setAttribute("e",new Oe(t,1));let s=new rc(i,Yc);s.frustumCulled=!1,Nt.add(s),Nt.dust=s}var Wn={mat:1,fog:1,bloom:1,part:1,blur:1},Oy=new Cr(-1,1,1,-1,0,1),Am=new lt;Am.setAttribute("position",new Oe([-1,-1,0,3,-1,0,-1,3,0],3));var Tf=new Re(Am),Rm=new os;Tf.frustumCulled=!1;Rm.add(Tf);var Qs=(n,e,t)=>new Gt({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;"+n,...t}),zs=(n,e)=>{Tf.material=n,Mn.setRenderTarget(e),Mn.render(Rm,Oy)},qe=n=>({value:n}),ju=()=>qe(new Ke),xi,Go,qr,Zc,$c,vi=[],Jr=Qs(`precision highp sampler3D;uniform sampler2D dT;uniform sampler3D n3;uniform mat4 iv;uniform vec3 ro,sun,flo,fhi;uniform float k,fr,fl;
  float dn(vec3 p){float a=texture(n3,p*.004).r,b=texture(n3,p*.012+.3).r;return smoothstep(.45,.8,a*.7+b*.38);}
  void main(){float d=texture2D(dT,u).r;vec4 h=iv*vec4(u*2.-1.,d*2.-1.,1.);vec3 v=h.xyz/h.w;float L=min(length(v),1000.);v=normalize(v);
    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.137));
    float T=1.,ph=pow(max(dot(v,sun),0.),3.);vec3 S=vec3(0.);float up=smoothstep(-.35,.5,v.y);
    vec3 far=mix(flo,fhi,up)*(1.+fl*.5)+vec3(.35,.2,.1)*ph;
    for(int i=0;i<STEPS;i++){float a=(float(i)+j)/float(STEPS),t=a*a*L,dt=2.*a*L/float(STEPS);vec3 p=ro+v*t;float q=dn(p);
      float s=(q*.0046+.0008*smoothstep(80.,700.,t))*smoothstep(10.,80.,t)*k;float lit=clamp(.55+(q-dn(p+sun*26.))*1.1,.25,1.3);
      float e=exp(-s*dt);S+=T*(1.-e)*far*(.08+lit*.95);T*=e;}
    gl_FragColor=vec4(S,T);}`,{dT:qe(null),n3:qe(py),iv:ju(),ro:qe(new L),sun:qe(Gi),k:qe(1),fr:qe(0),flo:oi.flo,fhi:oi.fhi,fl:tl},{defines:{STEPS:12}}),Yp=Qs(`uniform sampler2D dT;uniform vec2 px,ts;uniform float fr,near,far;
  float lin(float d){return near*far/(far-d*(far-near));}vec3 vp(vec2 q){float z=lin(texture2D(dT,q).r);return vec3((q*2.-1.)*ts*z,z);}
  void main(){vec3 p=vp(u);if(p.z>240.){gl_FragColor=vec4(1.);return;}
    vec3 a=vp(u+vec2(px.x,0.))-p,b=p-vp(u-vec2(px.x,0.)),c=vp(u+vec2(0.,px.y))-p,d=p-vp(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));if(n.z>0.)n=-n;
    float R=clamp(p.z*.05,.6,4.5),rs=min(R/p.z/ts.y*.5,.12),o=0.,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.113))*6.283;
    for(int i=0;i<AS;i++){float f=(float(i)+.5)/float(AS),t=j+float(i)*2.39996;vec3 v=vp(u+vec2(cos(t)*ts.y/ts.x,sin(t))*f*rs)-p;float l=length(v);o+=max(dot(v,n)/max(l,1e-3)-.12,0.)*(1.-smoothstep(R*.3,R*1.5,l));}
    float A=pow(clamp(1.-o/float(AS)*2.3,0.,1.),1.5);gl_FragColor=vec4(vec3(mix(A,1.,smoothstep(110.,240.,p.z))),1.);}`,{dT:qe(null),px:qe(new he),ts:qe(new he),fr:qe(0),near:qe(.5),far:qe(9e3)},{defines:{AS:tn?7:14}}),Zp=Qs(`uniform sampler2D s,dT;uniform vec2 c;uniform float fr;void main(){vec2 d=(c-u)*.8/float(24);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.211)),a=0.,w=1.;vec2 p=u+d*j;
  for(int i=0;i<24;i++){vec2 q=clamp(p,.001,.999);a+=step(.9985,texture2D(dT,q).r)*w*min(dot(texture2D(s,q).rgb,vec3(.4)),1.2);w*=.955;p+=d;}gl_FragColor=vec4(vec3(a/24.),1.);}`,{s:qe(null),dT:qe(null),c:qe(new he),fr:qe(0)}),hs=Qs(`uniform sampler2D s,f,ao,ry;uniform vec3 rc;uniform float hq;uniform vec2 px;uniform float k;void main(){vec4 a=vec4(0.);
  for(int i=0;i<4;i++)a+=texture2D(f,u+px*(vec2(i&1,i>>1)*2.-1.)*.75)*.25;a=mix(vec4(0.,0.,0.,1.),a,step(.001,k));
  vec3 c0=texture2D(s,u).rgb;if(hq>0.){float o=0.;for(int i=0;i<4;i++)o+=texture2D(ao,u+px*(vec2(i&1,i>>1)-.5)*1.1).r*.25;c0*=mix(o,1.,smoothstep(.9,2.5,max(c0.r,max(c0.g,c0.b))));float y=0.;for(int i=0;i<9;i++)y+=texture2D(ry,u+px*2.6*(vec2(i%3,i/3)-1.)).r;a.rgb+=rc*y/9.;}
  gl_FragColor=vec4(min(c0*a.a+a.rgb,vec3(24.)),1.);}`,{ao:qe(null),ry:qe(null),rc:qe(new L),hq:qe(Js?1:0),s:qe(null),f:qe(null),px:qe(new he),k:qe(1)}),wc=Qs(`uniform sampler2D s;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(s,u).rgb*.25;
  for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=texture2D(s,u+o*px).rgb*.125+texture2D(s,u+(i<2?vec2(o.x,0.):vec2(0.,o.x))*px*2.).rgb*.0625;}
  if(th>0.){float l=max(c.r,max(c.g,c.b));c*=max(l-th,0.)/max(l,1e-4);c/=1.+l*.08;}gl_FragColor=vec4(c,1.);}`,{s:qe(null),px:qe(new he),th:qe(0)}),Bu=Qs(`uniform sampler2D s;uniform vec2 px;void main(){vec3 c=texture2D(s,u).rgb*.25;
  for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=texture2D(s,u+o*px).rgb*.0625+texture2D(s,u+(i<2?vec2(o.x,0.):vec2(0.,o.x))*px).rgb*.125;}gl_FragColor=vec4(c*.85,1.);}`,{s:qe(null),px:qe(new he)},{blending:Hn,transparent:!0}),Tc=Qs(`uniform sampler2D s,b,dT;uniform mat4 iv,pv;uniform float bl,mb,gr,near,far,fr,asp,hurt;
  float lin(float d){return near*far/(far-d*(far-near));}
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){float d=texture2D(dT,u).r;vec3 c=texture2D(s,u).rgb;
    if(mb>0.&&lin(d)>27.){vec4 h=iv*vec4(u*2.-1.,d*2.-1.,1.);h/=h.w;vec4 q=pv*vec4(h.xyz,1.);vec2 vel=(u-(q.xy/q.w*.5+.5))*mb;float l=length(vel);vel*=min(l,.055)/max(l,1e-5);
      float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.17))-.5,w=1.;
      for(int i=0;i<TAPS;i++){vec2 x=u+vel*((float(i)+.5+j)/float(TAPS)-.5);float o=step(26.,lin(texture2D(dT,x).r));c+=texture2D(s,x).rgb*o;w+=o;}c/=w;}
    c+=texture2D(b,u).rgb*bl;vec2 e=(u-.5)*vec2(min(asp,1.4),1.);float vg=1.-dot(e,e)*1.25;
    vec3 g=c*vg*1.42;float l=dot(g,vec3(.2126,.7152,.0722));g=mix(vec3(l),g,1.);g*=mix(vec3(.86,1.,1.13),vec3(1.07,1.,.92),smoothstep(.02,.5,l));
    c=mix(c*.9,g,gr);c=aces(c);c=pow(c,vec3(1./2.2));c=mix(c,smoothstep(0.,1.,c),.5*gr);
    c+=(fract(52.98*fract(dot(gl_FragCoord.xy+fr*7.,vec2(.0671,.00584))))-.5)*.018;gl_FragColor=vec4(c,1.);}`,{s:qe(null),b:qe(null),dT:qe(null),iv:ju(),pv:ju(),bl:qe(1),mb:qe(1),gr:qe(1),near:qe(.5),far:qe(9e3),fr:qe(0),asp:qe(1),hurt:qe(0)},{defines:{TAPS:8}}),zi=1,Bi=1,ii=1;function $o(){let n=innerWidth,e=innerHeight;if(!n||!e)return;let t={low:.6,mid:.85,high:1.4,auto:tn?1:1.2}[St.q]||1,i=Qe(n,e),s=pt(devicePixelRatio||1,2,1*t*(i<1e3?1.9:1))*(St.q==="auto"?zi:1);Mn.setPixelRatio(s),Mn.setSize(n,e,!1),Bi=Qe(2,kt(n*s)),ii=Qe(2,kt(e*s));for(let c of[xi,Go,qr,Zc,$c,...vi])c&&(c.depthTexture&&c.depthTexture.dispose(),c.dispose());let r={type:Fs,depthBuffer:!1,minFilter:_n,magFilter:_n};xi=new pn(Bi,ii,{...r,depthBuffer:!0,samples:St.q==="low"?0:St.q==="high"||!tn?4:2}),xi.depthTexture=new Ir(Bi,ii,Ui),Go=new pn(Bi,ii,r);let o=tn&&St.q!=="high"?3:2;qr=new pn(Qe(1,Bi/o|0),Qe(1,ii/o|0),r),Js&&(Zc=new pn(Qe(1,Bi>>1),Qe(1,ii>>1),r),$c=new pn(Qe(1,Bi>>2),Qe(1,ii>>2),r)),vi=[];for(let c=1;c<=6;c++)vi.push(new pn(Qe(1,Bi>>c),Qe(1,ii>>c),r));Ne.aspect=n/e,on.px.value=Qe(1,ii/900),on.h.value=ii*.9;let a=St.q==="low"?8:tn?14:St.q==="high"?28:20;Jr.defines.STEPS!==a&&(Jr.defines.STEPS=a,Jr.needsUpdate=!0)}addEventListener("resize",$o);var No=new L,zu=new Ke,Hu=new Ke,$p=new Ke,Jp=new Ke,ku=new Ke,Qu=1,Fo=0,Jo=!0;function By(n){let e=x.mode==="hangar"&&ae.scene,t=e?ae.scene:Nt;Fo++,Ny(),Ne.updateMatrixWorld(),so.position.copy(Ne.position),Yc.uniforms.cp.value.set(Ne.position.x%Wi,Ne.position.y%Wi,Ne.position.z%Wi),wf.visible=Nt.dust.visible=Wn.part>0,on.mat.value=Wn.mat,Mn.setRenderTarget(xi),Mn.clear(),Mn.render(t,Ne),$p.extractRotation(Ne.matrixWorld);let i=$p.clone().transpose();ku.multiplyMatrices(Ne.projectionMatrix,i).invert(),Jo&&(No.copy(Ne.position),zu.copy(i),Hu.copy(Ne.projectionMatrix),Jo=!1),Jp.makeTranslation(Ne.position.x-No.x,Ne.position.y-No.y,Ne.position.z-No.z),Tc.uniforms.pv.value.multiplyMatrices(Hu,zu).multiply(Jp),Tc.uniforms.iv.value.copy(ku),Jr.uniforms.iv.value.copy(ku);let s=Jr.uniforms;if(s.ro.value.set(Ne.position.x%250,Ne.position.y%250,Ne.position.z%250),s.dT.value=xi.depthTexture,s.k.value=e?0:Wn.fog*Qu,s.fr.value=Fo%64,Wn.fog>.001&&!e&&zs(Jr,qr),Js){let o=Yp.uniforms,a=Math.tan(Ne.fov*Rt/360);o.dT.value=xi.depthTexture,o.px.value.set(1/Bi,1/ii),o.ts.value.set(a*Ne.aspect,a),o.fr.value=Fo%64,zs(Yp,Zc);let c=Zp.uniforms;Vs.copy(Gi).multiplyScalar(4e3).add(Ne.position).project(Ne),c.c.value.set(Et(Vs.x*.5+.5,-.2,1.2),Et(Vs.y*.5+.5,-.2,1.25)),c.s.value=xi.texture,c.dT.value=xi.depthTexture,c.fr.value=Fo%64,zs(Zp,$c),hs.uniforms.ao.value=Zc.texture,hs.uniforms.ry.value=$c.texture,hs.uniforms.rc.value.copy(oi.sun.value).multiplyScalar(e?0:.32)}if(hs.uniforms.s.value=xi.texture,hs.uniforms.f.value=qr.texture,hs.uniforms.k.value=e?0:Wn.fog,hs.uniforms.px.value.set(1/qr.width,1/qr.height),zs(hs,Go),Wn.bloom>.001){let o=Go;vi.forEach((a,c)=>{wc.uniforms.s.value=o.texture,wc.uniforms.px.value.set(1/o.width,1/o.height),wc.uniforms.th.value=c?0:1.15,zs(wc,a),o=a});for(let a=vi.length-1;a>0;a--)Bu.uniforms.s.value=vi[a].texture,Bu.uniforms.px.value.set(1/vi[a].width,1/vi[a].height),zs(Bu,vi[a-1])}let r=Tc.uniforms;r.s.value=Go.texture,r.b.value=vi[0].texture,r.dT.value=xi.depthTexture,r.bl.value=Wn.bloom*.2,r.mb.value=e?0:Wn.blur*Et(.011/Qe(n,.004),.2,1.3)*(x.boosting?1.7:1),r.gr.value=Wn.blur,r.fr.value=Fo%64,r.asp.value=Ne.aspect,zs(Tc,null),No.copy(Ne.position),zu.copy(i),Hu.copy(Ne.projectionMatrix)}var ut,Hs,Kr,jr,Xi,us,Kp,Qr={},ks={};function ia(){if(ut){ut.resume();return}try{ut=new(window.AudioContext||window.webkitAudioContext);let n=ut.createDynamicsCompressor();if(n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,Hs=ut.createGain(),Hs.gain.value=St.sound?.95:0,Hs.connect(n).connect(ut.destination),Kr=ut.createGain(),jr=ut.createGain(),Kr.gain.value=.8,jr.gain.value=St.music?.8:0,Kr.connect(Hs),jr.connect(Hs),!Kp){Kp=1;let e=(t,i)=>{let s=document.createElement("script");s.src=t,s.onload=i,document.head.append(s)};e("sound.js",()=>e("music.js",zy))}}catch{ut=null}}async function zy(){let n=async i=>{let s=atob(SND.d[i]),r=new Uint8Array(s.length);for(let o=0;o<s.length;o++)r[o]=s.charCodeAt(o);delete SND.d[i],Qr[i]=await ut.decodeAudioData(r.buffer)},e=Object.keys(SND.d).filter(i=>!SND.loop[i]);await Promise.all(e.map(n)),us=ut.createBufferSource(),us.buffer=Qr.eng,us.loop=!0,us.loopStart=.1,us.loopEnd=4.1,Xi=ut.createGain(),Xi.gain.value=0,us.connect(Xi).connect(Kr),us.start();let t=(i,s)=>{let r=ut.createBufferSource(),o=ut.createGain();r.buffer=Qr[i],r.loop=!0,r.loopStart=.4,r.loopEnd=.4+SND.loop[i],o.gain.value=0,r.connect(o).connect(jr),r.start(s,.4),ks[i]=o};await n("menu"),t("menu",ut.currentTime+.05),await Promise.all(["calm","war"].map(n));{let i=ut.currentTime+.1;t("calm",i),t("war",i)}await n("boss"),t("boss",ut.currentTime+.05)}var jp={};function et(n,e=1,t=1,i=0){if(!ut||!St.sound||!Qr[n]||n!=="ui"&&n!=="buy"&&!["play","dead","hangar"].includes(x.mode))return;let s=ut.currentTime;if(s-(jp[n]||0)<.03)return;jp[n]=s;let r=ut.createBufferSource(),o=ut.createGain();if(r.buffer=Qr[n],r.playbackRate.value=t*(x.slow>0&&x.mode==="play"?.75:1),o.gain.value=e,r.connect(o),i&&ut.createStereoPanner){let a=ut.createStereoPanner();a.pan.value=Et(i,-1,1),o.connect(a).connect(Kr)}else o.connect(Kr);r.start()}var Af=(n,e)=>{let t=n.x-bt.position.x;return[e,.9+Mt()*.22,Et(t/45,-.8,.8)]};function al(){if(!ks.menu)return;let n=x.mode==="play"||x.mode==="dead",e=!!x.boss,t=Yn.some(s=>s.on&&s.s<x.s+400)||Nn.some(s=>s.on&&s.k&&s.s<x.s+250)||Jc(x.s,20),i={menu:x.mode==="menu"||x.mode==="hangar"?.9:0,calm:n&&!e?.85:x.mode==="over"||x.mode==="pause"?.4:0,war:n&&!e?t?.9:x.sector>1?.3:.12:0,boss:n&&e?.95:0};for(let s in ks)ks[s].w!==i[s]&&(ks[s].w=i[s],ks[s].gain.setTargetAtTime(i[s],ut.currentTime,i[s]>.5?.5:1.1))}var Wt=n=>60*$e(n*.0021)+30*$e(n*.0047+1),en=n=>35*$e(n*.0026+2),x={mode:"menu",s:0,ox:0,oy:0,vx:0,vy:0,v:75,hp:100,en:100,score:0,combo:0,sector:1,passed:0,boosting:!1,inv:0,cd:0,shake:0,lockT:0,target:null,spawnT:3,nextGate:0,boss:null,side:1,hurt:0,kills:0,daily:""};of=!0;var Ko=8,Gs=38,Ot={};function Hy(){let n=$s(),e=x.daily?{hp:0,dmg:0,cool:0,en:0,mag:0}:ne.up;Ot={hp:n.hp+e.hp*15,dmg:n.dmg*(1+e.dmg*.2),turn:n.turn,v:n.v,tank:60*n.en*(1+e.en*.15),en:n.en,heat:7*n.heat*(1-e.cool*.08),mag:3.6+e.mag*2.6}}var Hi=(n,e=new L)=>e.set(Wt(n.s)+n.x,en(n.s)+n.y,-n.s),Cm=n=>x.daily?1+kt(Qe(0,n/260-1)/Ko):x.sector,Vu=0,Jc=(n,e=0)=>js.some(t=>t.on&&n>t.s0-e&&n<t.s1+e);function Im(n,e,t){let i=e>=2&&n%7===4,s=e>=2&&n%7===0;if(!i&&!s)return;let r=js.find(a=>!a.on),o={on:!(x.boss||!x.daily&&x.sector%3===0&&x.passed>5),tun:i,s0:t+26,s1:t+26+(i?yf*4:150),beams:[],rocks:[],hit:!1,ent:!1,paid:!1};if(i)for(let a=0;a<3;a++){let c=o.s0+34+a*66,l=Z(-10,10),h=Z(-10,10),u=Z(Rt),m=a===0?0:kt(Z(4)),d=(_,g,p,f,y=0)=>o.beams.push({s:c,x:l+_,y:h+g,w:94,h:p,a:f,spin:y,done:!1});if(m===0)d(0,0,9+e*.3,u);else if(m===1)d(0,0,7,u),d(0,0,7,u+Rt/2);else if(m===2){let _=Qe(19,28-e)/2+17;d(-$e(u)*_,Kt(u)*_,34,u),d($e(u)*_,-Kt(u)*_,34,u)}else d(0,0,7.5,u,Z(.012,.02)*(Z()<.5?-1:1))}else for(let a=0;a<2;a++){let c=Z(Rt),l=Z(-12,12),h=Z(-12,12),u=Qe(12,17-e*.4);for(let m of[-1,1])o.rocks.push({s:o.s0+24+a*92,a:c,x:l-$e(c)*m*(u+46),y:h+Kt(c)*m*(u+46),rx:Z(6),done:!1,cx:l,cy:h,g:u})}r&&Object.assign(r,o)}function ky(n,e,t){let i=0,s=0,r=0,o=[1,0];for(let a of js)if(a.on){if(a.s1<x.s-60){a.on=!1;continue}if(!a.ent&&x.s>a.s0-130&&(a.ent=!0,e&&qs(gs(),a.tun?"\u0412\u043D\u0443\u0442\u0440\u0438 \u0433\u0438\u0433\u0430\u043D\u0442\u0430":"\u0423\u0449\u0435\u043B\u044C\u0435",a.tun?"\u043E\u0431\u043B\u0435\u0442\u0430\u0439 \u0431\u0430\u043B\u043A\u0438":"\u0446\u0435\u043B\u044C\u0441\u044F \u0432 \u043F\u0440\u043E\u0441\u0432\u0435\u0442",2)),a.tun)for(let c=0;c<4;c++){let l=a.s0+yf*(c+.5);Se.position.set(Wt(l),en(l),-l),Se.rotation.set(Math.atan2(en(l+5)-en(l-5),10),-Math.atan2(Wt(l+5)-Wt(l-5),10),c%2*.26),Se.scale.setScalar(1),Se.updateMatrix(),Op.setMatrixAt(i,Se.matrix),Bp.setMatrixAt(i++,Se.matrix)}for(let c of a.beams){let l=c.a+c.spin*(c.s-x.s);if(Se.position.set(Wt(c.s)+c.x,en(c.s)+c.y,-c.s),Se.rotation.set(0,0,l),Se.scale.set(c.w,c.h,7),Se.updateMatrix(),zp.setMatrixAt(s,Se.matrix),Hp.setMatrixAt(s++,Se.matrix),!c.done&&x.s>c.s-5){c.done=x.s>c.s+4;let h=x.ox-c.x,u=x.oy-c.y,m=-h*$e(l)+u*Kt(l);!t&&e&&Jt(m)<c.h/2+1.5?(c.done=!0,x.inv<=0&&(a.hit=!0),Yr(26),Xn(bt.position,-x.v*.6,50,5,2.2,.6)):c.done&&e&&Jt(m)<c.h/2+6&&yi("near",1)}}for(let c of a.rocks)if(Se.position.set(Wt(c.s)+c.x,en(c.s)+c.y,-c.s),Se.rotation.set(c.rx,0,0),Se.scale.set(52,52,52),Se.updateMatrix(),kp.setMatrixAt(r++,Se.matrix),!c.done&&x.s>c.s-20){c.done=x.s>c.s+18;let l=-(x.ox-c.cx)*$e(c.a)+(x.oy-c.cy)*Kt(c.a);!t&&e&&Jt(l)>c.g+7&&x.s>c.s-8&&(c.done=!0,x.inv<=0&&(a.hit=!0),Yr(24),Xn(bt.position,-x.v*.6,40,4,2.4,1))}x.s>a.s1&&!a.paid&&(a.paid=!0,e&&!a.hit&&(yi(a.tun?"tun":"slit",2),et("pow",.7,.8)))}for(let[a,c]of[[Op,i],[Bp,i],[zp,s],[Hp,s],[kp,r]])a.count=c,a.visible=c>0,a.instanceMatrix.needsUpdate=!0}function Vy(n,e){rl.forEach((t,i)=>{if(t.life<=0){t.z!==1&&(Nu.setMatrixAt(i,Ws),t.z=1);return}t.z=0,t.life-=n,t.p.addScaledVector(t.v,n);for(let s=0;s<3;s++)t.r[s]+=t.w[s]*n;Se.position.copy(t.p),Se.rotation.set(...t.r),Se.scale.setScalar(t.s*pt(1,t.life*3)),Se.updateMatrix(),Nu.setMatrixAt(i,Se.matrix),t.hot&&t.life>.4&&ps(t.p.x,t.p.y,t.p.z,Z(-1,1),Z(-1,1),t.v.z*.7,Z(.2,.55),t.s*Z(.7,1.4),2,3,1.1,.3)}),Nu.instanceMatrix.needsUpdate=!0,bf.forEach((t,i)=>{t.t+=n;let s=t.t/.55;if(s>1){Gr.setMatrixAt(i,Ws);return}Se.position.copy(t.p),Se.position.z-=x.v*.8*t.t,Se.quaternion.copy(Ne.quaternion),Se.scale.setScalar(t.s*(1-(1-s)**3)+.1),Se.updateMatrix(),Gr.setMatrixAt(i,Se.matrix),Gr.setColorAt(i,Ac.copy(t.c).multiplyScalar((1-s)**2))}),Gr.instanceMatrix.needsUpdate=Gr.instanceColor.needsUpdate=!0,Sf.forEach((t,i)=>{if(t.s<x.s-260){t.s=t.s<-1e8?x.s+700+i*1300:t.s+2600,t.a=Z(Rt*2);let s=(i?1:-1)*Z(.2,.8)+(i?0:Rt),r=Z(250,330);t.m.position.set(Wt(t.s)+Kt(s)*r,en(t.s)+$e(s)*r*.8,-t.s),t.m.scale.setScalar(Z(85,125)),t.m.rotation.set(Z(-.4,.4),Z(6),Z(-.4,.4))}t.m.rotateY(n*.06)}),ms.position.copy(Ne.position),ms.position.y+=60,ms.position.z-=2700,zo.forEach((t,i)=>{t.m.position.x+=(t.side?-1:1)*n*1.2*(1-i*.1)}),Uy.forEach((t,i)=>{if(t.t+=e,t.t>t.d){t.t=-Mt()*.9,t.d=.35+Mt()*.3,t.red=Mt()<.5?1:0;let o=zo.filter(c=>c.side===t.red),a=zo.filter(c=>c.side!==t.red);t.a.copy(o[Mt()*4|0].m.position),t.b.copy(a[Mt()*4|0].m.position),t.b.x+=(Mt()-.5)*130,t.b.y+=(Mt()-.5)*90,t.boom=Mt()<.35}if(t.t<0){fs.setMatrixAt(i,Ws);return}let s=t.t/t.d;si.copy(t.b).sub(t.a);let r=si.length();Se.position.copy(t.a).addScaledVector(si,s),Se.quaternion.setFromUnitVectors(Fm,si.divideScalar(r)),s>.85&&t.boom?Se.scale.setScalar(26*(1-s)/.15+6):Se.scale.set(4,4,90),Se.updateMatrix(),fs.setMatrixAt(i,Se.matrix),fs.setColorAt(i,s>.85&&t.boom?Ac.setRGB(9,5,2):t.red?Ac.setRGB(7,1,.5):Ac.setRGB(1,3,8))}),fs.instanceMatrix.needsUpdate=fs.instanceColor.needsUpdate=!0}var Ac=new xe;function Pm(n){let e=x.lx||0,t=x.ly||0,i=Math.round(x.nextGate/260),s=Cm(x.nextGate);n.s=x.nextGate,x.nextGate+=260,sf("g"+i,()=>{let r=Z(Rt*2),o=Z(pt(22,5+s*4),pt(34,17+s*4));n.bx=n.x=Kt(r)*o,n.by=n.y=$e(r)*o,n.done=!1,n.flash=0,x.lx=n.x,x.ly=n.y,n.amp=s>=5&&Z()<pt(.8,.25+(s-5)*.12)?Z(8,pt(20,9+s)):0,n.ma=Z(Rt*2),n.mw=Z(.012,.02);let a=Z(-16,16),c=Z(-12,12),l=i%3===2?["shield","triple","slow"][kt(Z(3))]:"";for(let h=1;h<7;h++){let u=ta.find(_=>!_.on);if(!u)break;let m=h/7,d=$e(m*Rt);Object.assign(u,{on:!0,s:n.s-260+m*260,x:At(e,n.x,m)+a*d,y:At(t,n.y,m)+c*d,ph:h})}if(l){let h=ol.find(u=>!u.on);if(h){Object.assign(h,{on:!0,k:l,s:n.s-110,x:Et(At(e,n.x,.58)-a*1.1,-30,30),y:Et(At(t,n.y,.58)-c*1.1,-30,30)});for(let u in h.o)h.o[u].visible=u===l}}n.rz=Z(Rt),Im(i,s,n.s)}),Hi(n,n.position),n.rotation.set(0,Math.atan2(Wt(n.s-1)-Wt(n.s+1),2),n.rz)}function Lm(n,e,t,i){n.s=t;let s=Z(Rt*2),r=e?Z(24,95):Z(2,15)*(Mt()<.2?1.8:1),o=e?Gs+34+r*1.35+Z(0,170):Gs+14+r+Mt()**1.6*230;n.x=Kt(s)*o,n.y=$e(s)*o*.85,Se.position.set(Wt(t)+n.x,en(t)+n.y,-t),Se.rotation.set(Z(6),Z(6),Z(6)),Se.scale.setScalar(i?jo()===2?r*.42:0:e&&jo()===2?r*.6:r),Se.updateMatrix()}var jo=()=>(kt((x.sector-1)/3)+(x.daily?+x.daily.slice(-2):0))%4,Gy=new xe(4.2,1.35,.5),Dm=new xe(1,1,1);Wr.setColorAt(0,Dm);var Ws=new Ke().makeScale(0,0,0);function cl(){Hy(),vf($s()),ta.forEach(n=>n.on=!1),x.lx=x.ly=0,x.tally={},x.cry=0,x.maxM=1,x.beat=!1,x.demoBoss=0,Object.assign(x,{s:0,ox:0,oy:0,vx:0,vy:0,v:75,hp:Ot.hp,en:Ot.tank,heat:0,hot:!1,rest:!1,shotT:9,score:0,combo:0,sector:1,passed:0,boosting:!1,inv:1.5,cd:0,shake:0,target:null,lockT:0,spawnT:5,nextGate:260,boss:null,hurt:0,kills:0,hzNext:420,hzNo:0,foeNo:0,bub:0,triple:0,slow:0,ram:0,dash:0,spCd:0,waveT:9,zapT:3,fl:0,told:0}),ol.forEach(n=>n.on=n.m.visible=!1),Vi.visible=Ho.visible=!1,Rf(!0),js.forEach(n=>n.on=!1),x.stop=x.phase=x.hur=0,x.gi=0,Sf.forEach(n=>n.s=-1e9),zo.forEach(n=>{n.x0??(n.x0=n.m.position.x),n.m.position.x=n.x0}),rl.forEach(n=>n.life=0),bf.forEach(n=>n.t=9),sl.forEach(Pm),Yn.forEach(n=>{n.on=n.m.visible=!1}),ro.forEach(n=>n.m.visible=!1),[...$r,...na].forEach(n=>n.on=!1),Nn.forEach(n=>n.on=!1);for(let n of _f)n.r.forEach((e,t)=>{Lm(e,n.big,Z(n.big?60:0,ym),n.wreck),n.m.setMatrixAt(t,Se.matrix)}),n.m.instanceMatrix.needsUpdate=!0;Jo=!0,bt.visible=!0}function Rf(n){let e=el[jo()];for(let t of af)n?oi[t].value.set(...e[t]):oi[t].value.lerp(Un.set(...e[t]),.012);Qu=n?e.k:At(Qu,e.k,.012),qn.color.setRGB(...oi.sun.value)}var Qp;function qs(n,e,t="",i=2.6){q("c0").textContent=n,q("c1").textContent=e,q("c2").textContent=t,q("c1").className=q("c2").className="",clearTimeout(Qp),i&&(Qp=setTimeout(()=>{q("c1").className=q("c2").className="off"},i*1e3))}var gs=()=>`\u0421\u0435\u043A\u0442\u043E\u0440 ${x.sector} \xB7 ${pt(x.passed,Ko)}/${Ko}`;function Yr(n){if(!(x.inv>0||x.mode!=="play"||x.ram>0||x.dash>0||x.phase>0)){if(x.bub>0){x.bub=0,x.inv=.9,Zs("\u0429\u0438\u0442 \u043F\u0440\u0438\u043D\u044F\u043B \u0443\u0434\u0430\u0440",""),Xn(bt.position,-x.v,40,1,3,6),et("sh",.9);return}x.hp-=n,x.inv=.7,x.shake=1,x.hurt=1,Bc()>1&&Zs("\u041C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D","",!0),x.combo=0,et("hit",1),navigator.vibrate&&navigator.vibrate(60),x.hp<=0&&(x.hp=0,to(bt.position,7,-x.v*.5,1),x.stop=.5,et("exb",1),bt.visible=!1,x.mode="dead",x.deadT=1.9)}}var sa=()=>new Date().toISOString().slice(0,10),Ys=()=>ne.day.d===sa()?ne.day.p:0;function Wy(){let n=x.daily||0,e=n?Ys():qi;return[...e?[["\u0440\u0435\u043A\u043E\u0440\u0434",e,1]]:[],...ne.riv.filter(t=>t.d===n).map(t=>[t.n,t.p,0])].sort((t,i)=>t[1]-i[1])}function yi(n,e=0){var a;if(x.mode!=="play")return;let t=Bc();x.combo+=e;let i=Bc(),s=qo[n][1]*i,r=(a=x.tally)[n]||(a[n]={n:0,p:0});r.n++,r.p+=s,x.score+=s,x.maxM=Qe(x.maxM,i),n!=="cry"&&Zs(qo[n][0],"+"+Bt(s)),i>t&&(et("pow",.4,1.35),Xy(q("mul")));let o=x.goals[0];if(o&&x.score>o[1]){for(;x.goals[0]&&x.score>x.goals[0][1];)x.goals.shift();qs(gs(),o[2]?"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":"\u041E\u0431\u043E\u0433\u043D\u0430\u043B: "+o[0],"\u0431\u044B\u043B\u043E "+Bt(o[1]),2.6),et("sector",.8)}}var Xy=n=>{n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")};function Zs(n,e,t){let i=document.createElement("div"),s=document.createElement("b");i.textContent=n+" ",s.textContent=e,i.append(s),t&&(i.className="bad");let r=q("feed");for(r.prepend(i);r.children.length>4;)r.lastChild.remove();setTimeout(()=>i.remove(),1900)}function Kc(n,e,t,i,s=1){let r=n.find(o=>!o.on);if(r)return r.dmg=s,r.t=null,r.on=!0,r.p.copy(e),r.v.copy(t),r.life=i,r}var Le=new L,Un=new L,yn=new L;function ef(){let n;return sf("f"+x.foeNo++,()=>{n=qy()}),n}function qy(){let n=Yn.find(t=>!t.on);if(!n)return;let e=x.sector>3&&Z()<pt(.55,.15+x.sector*.04);return Object.assign(n,{on:!0,s:x.s+620,want:Z(90,190),bx:Z(-20,20),by:Z(-15,15),ax:Z(8,20),ay:Z(5,13),w:Z(.5,1.1),ph:Z(6),hp:e?6:3,r:5,ace:e,cd:Z(2,4),life:0,x:0,y:0}),n.m.scale.setScalar(e?1.8:1.6),n.m.children.forEach((t,i)=>t.visible=i>1===e),n.m.visible=!0,n}function tf(n){n.on=n.m.visible=!1,to(n.m.position,n.ace?4.5:3.2,-x.v*.85,1),x.stop=.07,x.shake=Qe(x.shake,.32),et("ex"+(Mt()*3|0),...Af(n.m.position,.85)),x.kills++,yi(n.ace?"ace":"foe",1),x.en=pt(Ot.tank,x.en+7)}function ra(){if(x.mode!=="play"||x.spCd>0)return;let n=$s();if(x.spCd=n.sp[2],Zs(n.sp[0]+"!",""),n.id==="strizh"){let e=[...Yn.filter(t=>t.on&&t.s<x.s+420),...x.boss?[x.boss]:[],...Nn.filter(t=>t.on&&t.s>x.s+25&&t.s<x.s+320).sort((t,i)=>t.s-i.s)];for(let t=0;t<8;t++){Le.set((t-3.5)*1.6,.4,0).applyMatrix4(bt.matrixWorld),e.length?Um(e[t%e.length]):Un.set((t-3.5)*14,0,-(430+x.v));let i=Kc($r,Le,Un,1.8,3);i&&(i.t=e.length?e[t%e.length]:1,i.v.multiplyScalar(.45),i.v.x+=(t-3.5)*9,i.v.y+=14,i.v.z-=x.v*.5),Xn(Le,-x.v,4,4,2,.8)}et("mis",1)}else if(n.id==="fantom")x.phase=3,et("sh",1,.7);else if(n.id==="grom")x.hur=5,x.heat=0,x.hot=!1,et("ram",.8,1.4);else if(n.id==="shershen")x.dash=1,x.shake=.5,et("boost",1,1.25);else if(n.id==="bastion")x.ram=3,et("ram",1);else{x.waveT=0,x.shake=.7,et("pulse",1),na.forEach(e=>e.on=!1);for(let e of Nn)e.on&&e.s>x.s-5&&e.s<x.s+230&&nf(e);for(let e of Yn)e.on&&e.s<x.s+260&&(e.hp-=4,e.hp<=0&&tf(e));x.boss&&(x.boss.type!==2||x.boss.open)&&(x.boss.hp-=6,x.boss.hp<=0&&Om())}}function nf(n){n.on=!1,Hi(n,yn),to(yn,1.5,0),et("ex"+(Mt()*3|0),...Af(yn,.42)),yi(n.k?"met":"rock",1)}function Um(n){let t=Nn.includes(n),i=(n.s-x.s)/(t?430+x.v:430),s=t?n.s:n.s+x.v*i,r=n.x,o=n.y;if(t&&n.k){let a=n.s-x.s-x.v*i;r=n.tx+n.dx*a*n.k,o=n.ty+n.dy*a*n.k}Un.set(Wt(s)+r,en(s)+o,-s).sub(Le).divideScalar(Qe(i,.05))}var Zt={x:0,y:0,fire:!1,boost:!1},gn={},Uc=null,Tn=null;addEventListener("keydown",n=>{gn[n.code]=1,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&x.mode==="play"&&n.preventDefault(),(n.code==="KeyE"||n.code==="KeyQ")&&!n.repeat&&ra(),(n.code==="Escape"||n.code==="KeyP")&&!n.repeat&&hl()});addEventListener("keyup",n=>{gn[n.code]=0});addEventListener("blur",()=>{for(let n in gn)gn[n]=0;x.mode==="play"&&!window.__test&&ll()});document.addEventListener("visibilitychange",()=>{document.hidden?(x.mode==="play"&&ll(),ut&&ut.suspend()):ut&&ut.resume()});var _s=q("c"),no=0;_s.addEventListener("contextmenu",n=>n.preventDefault());_s.addEventListener("pointerdown",n=>{if(x.mode==="play"){if(ia(),n.pointerType==="mouse"){no=n.buttons,n.button===1&&(n.preventDefault(),ra());return}Tn||(Tn={id:n.pointerId,x:n.clientX,y:n.clientY},q("stick").style.left=n.clientX+"px",q("stick").style.top=n.clientY+"px",q("stick").hidden=!1,q("knob").style.transform="")}});addEventListener("pointermove",n=>{if(n.pointerType==="mouse"){no=n.buttons;let e=pt(innerWidth,innerHeight)*.42;Uc=[Et((n.clientX-innerWidth/2)/e,-1,1),Et((innerHeight*.5-n.clientY)/e,-1,1)];return}if(Tn&&Tn.id===n.pointerId){let e=n.clientX-Tn.x,t=n.clientY-Tn.y,i=rn(e,t),s=52;i>s&&(e*=s/i,t*=s/i),Tn.vx=e/s,Tn.vy=-t/s,q("knob").style.transform=`translate(${e}px,${t}px)`}});for(let n of["pointerup","pointercancel"])addEventListener(n,e=>{e.pointerType==="mouse"&&(no=e.buttons),Tn&&Tn.id===e.pointerId&&(Tn=null,q("stick").hidden=!0)});var io={};for(let[n,e]of[["fireB","fire"],["boostB","boost"]]){let t=q(n);t.addEventListener("pointerdown",i=>{i.preventDefault(),io[e]=!0,t.classList.add("on");try{t.setPointerCapture(i.pointerId)}catch{}ia()});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,()=>{io[e]=!1,t.classList.remove("on")})}q("specB").addEventListener("pointerdown",n=>{n.preventDefault(),ra()});var em=!1,tm=!1;function Yy(){let n=0,e=0,t=io.fire||gn.Space||gn.KeyJ||no&1,i=io.boost||gn.ShiftLeft||gn.ShiftRight||no&2,s=(gn.KeyD||gn.ArrowRight||0)-(gn.KeyA||gn.ArrowLeft||0),r=(gn.KeyW||gn.ArrowUp||0)-(gn.KeyS||gn.ArrowDown||0);s||r?(n=s,e=r,Uc=null):Tn?(n=Tn.vx||0,e=Tn.vy||0):Uc&&([n,e]=Uc);let o=navigator.getGamepads&&[...navigator.getGamepads()].find(a=>a&&a.connected);if(o){let a=h=>Jt(h)<.14?0:h;(a(o.axes[0])||a(o.axes[1]))&&(n=o.axes[0],e=-o.axes[1]),t=t||o.buttons[0]?.pressed||o.buttons[7]?.pressed,i=i||o.buttons[1]?.pressed||o.buttons[6]?.pressed;let c=o.buttons[9]?.pressed;c&&!em&&hl(),em=c;let l=o.buttons[2]?.pressed;l&&!tm&&ra(),tm=l}Zt.x=n,Zt.y=St.invert?-e:e,Zt.fire=t||St.auto&&Nm(),Zt.boost=i}function Nm(){return x.heat>80?x.rest=!0:x.heat<30&&(x.rest=!1),x.lockT>=1&&!x.rest&&!x.hot}function nm(){let n=sl.filter(s=>!s.done&&s.s>x.s).sort((s,r)=>s.s-r.s)[0],e=0,t=0;n&&(e=(n.x-x.ox)*.09,t=(n.y-x.oy)*.09);let i=ta.filter(s=>s.on&&s.s>x.s+4).sort((s,r)=>s.s-r.s)[0];i&&i.s-x.s<70&&(!n||n.s-x.s>45)&&(e=(i.x-x.ox)*.12,t=(i.y-x.oy)*.12);for(let s of Nn)s.on&&s.s>x.s&&s.s-x.s<110&&rn(s.tx-x.ox,s.ty-x.oy)<s.r+7&&(e+=(x.ox-s.tx||.5)*.3,t+=(x.oy-s.ty)*.3);for(let s of js)if(s.on){let r=s.beams.find(a=>a.s>x.s&&a.s-x.s<62);if(r){for(let a of s.beams)if(a.s===r.s){let c=a.a,l=-(x.ox-a.x)*$e(c)+(x.oy-a.y)*Kt(c),h=a.h/2+5;if(Jt(l)<h){let u=(l<0?-1:1)*(rn(x.ox-$e(c)*9*(l<0?-1:1),x.oy+Kt(c)*9*(l<0?-1:1))>Gs?-1:1);e=-$e(c)*u*1.2,t=Kt(c)*u*1.2}}}let o=s.rocks.find(a=>a.s>x.s-10&&a.s-x.s<100);if(o){let a=-(x.ox-o.cx)*$e(o.a)+(x.oy-o.cy)*Kt(o.a);Jt(a)>3&&(e+=$e(o.a)*a*.15,t-=Kt(o.a)*a*.15)}}Zt.x=Et(e,-1,1),Zt.y=Et(t,-1,1),Zt.fire=Nm(),Zt.boost=0}function Zy(n){let e=n,t=x.slow>0&&x.mode==="play";t&&(n*=.5),x.stop>0&&(x.stop-=e,n*=.28);let i=t?1.6:1;on.time.value+=n;let s=x.mode==="play",r=x.mode==="menu"||x.mode==="hangar",o=x.mode==="dead";s?window.__auto?nm():Yy():r?(nm(),x.mode==="hangar"&&(Zt.x=Zt.y=Zt.fire=Zt.boost=0)):Zt.x=Zt.y=Zt.fire=Zt.boost=0;let a=x.boosting;x.boosting=!!Zt.boost&&(r||x.en>(x.boosting?0:5)),r&&(x.en=Ot.tank),x.boosting&&!a&&(et("boost",.75),x.shake=Qe(x.shake,.25)),x.en=Et(x.en+(x.boosting?-26:5*Ot.en)*n,0,Ot.tank);let c=(68+pt(x.sector,14)*4)*Ot.v;x.v=Gn(x.v,o?25:x.dash>0?c*3.4:x.boosting?c*2.4:c,x.dash>0?7:x.boosting?2.2:1.6,n);for(let v of["bub","triple","slow","ram","dash","phase","hur","spCd"])x[v]=Qe(0,x[v]-e);x.s+=x.v*n,x.vx=Gn(x.vx,Zt.x*44*Ot.turn*i,5.5*Ot.turn*i,n),x.vy=Gn(x.vy,Zt.y*38*Ot.turn*i,5.5*Ot.turn*i,n),x.ox+=x.vx*n,x.oy+=x.vy*n;let l=rn(x.ox,x.oy);l>Gs&&(x.ox*=Gs/l,x.oy*=Gs/l),x.inv=Qe(0,x.inv-n),x.shake=Qe(0,x.shake-n*1.7),x.hurt=Qe(0,x.hurt-n*1.6);let h=Wt(x.s)+x.ox,u=en(x.s)+x.oy,m=(Wt(x.s+5)-Wt(x.s-5))/10,d=(en(x.s+5)-en(x.s-5))/10;bt.position.set(h,u,-x.s);let _=on.time.value;bt.rotation.set(d+x.vy*.011+$e(_*1.7)*.012,-m-x.vx*.0095,-x.vx*.015+$e(_*1.3)*.02-m*.8),bt.updateMatrixWorld();let g=x.dash>0?3:x.boosting?1.9:.8+Et(x.v/400,0,.4),p=1;if(_m.forEach(v=>v.scale.set(v.r,v.r,Gn(v.scale.z,g*4.6*Z(.94,1.06),12,n))),Wc.uniforms.k.value=g*p,ea.material.color.setScalar(p?.7+g*.5:.02),il.intensity=p*13*g,bt.visible&&Wn.part)for(let v=0;v<(x.boosting?4:1);v++)for(let U of Pc.engs)Le.set(U[0]+Z(-.4,.4)*U[3],U[1]+Z(-.4,.4)*U[3],U[2]+1.4).applyMatrix4(bt.matrixWorld),ps(Le.x,Le.y,Le.z,Z(-3,3),Z(-3,3),-x.v*.8,Z(.12,.4),Z(.25,.6),1,3,1.3,.4);let f=Ne.aspect<1,y=x.shake*x.shake*.6,b=rn(m,d,1),M=f?19:15.5,I=f?5.6:4.4,A=f?x.mode==="menu"?-14:0:3.5;yn.set(m/b,d/b,-1/b),Ne.position.set(h-yn.x*M+Z(-y,y),u-yn.y*M+I+Z(-y,y),-x.s-yn.z*M),Le.set(h+yn.x*90,u+yn.y*90+A,-x.s+yn.z*90),Ne.up.set(0,1,0),Ne.lookAt(Le);let R=(f?66:56)+Et((x.v-c)/c,0,1.4)*5;if(Ne.fov=Jo?R:Gn(Ne.fov,R,5,n),Ne.updateProjectionMatrix(),Ne.updateMatrixWorld(),Un.set(f?900:2100,f?1750:1250,-4300),Hc.position.copy(Ne.position).add(Un),gm.uniforms.uC.value.copy(Hc.position),Yc.uniforms.st.value=-(1+(x.v/75)**1.7*2.6),Yc.uniforms.al.value=.28+Et(x.v/260,0,.8),Vc.intensity*=Bo(-7*n),Rf(!1),xy(h,u,-x.s-70),Zo.visible=x.bub>0||x.ram>0||x.dash>0||x.phase>0,_i.visible=!(x.phase>0)||(_*24|0)%3>0,Zo.visible){let v=Xc.uniforms.c.value;x.ram>0?v.setRGB(4,1.4,.3):x.dash>0?v.setRGB(3,2.4,.5):x.phase>0?v.setRGB(2.4,.8,5):v.setRGB(.5,1.6,4),Xc.uniforms.k.value=.8+$e(_*9)*.2}if(x.waveT+=n,Vi.visible=x.waveT<.7,Vi.visible&&(Vi.position.copy(bt.position),Vi.scale.setScalar(4+x.waveT*330),Vi.material.uniforms.k.value=1-x.waveT/.7),x.fl*=Bo(-6*n),jo()===3&&(x.zapT-=n,x.zapT<=0)){x.zapT=2.5+Mt()*4,x.fl=1;let v=-x.s-350-Mt()*300,U=Wt(-v)+(Mt()<.5?-1:1)*(80+Mt()*160),G=230;for(let k=0;k<40;k++){let K=U+(Mt()-.5)*42,B=G-11,ie=rn(K-U,11);Se.position.set((U+K)/2,(G+B)/2,v),Se.rotation.set(0,0,Math.atan2(K-U,11)),Se.scale.set(1.4,ie,1.4),Se.updateMatrix(),Ho.setMatrixAt(k,Se.matrix),U=K,G=B}Ho.instanceMatrix.needsUpdate=!0,et("thun",.55)}Ho.visible=x.fl>.35,tl.value=x.fl,Vu=Gn(Vu,Jc(x.s,30)?1:0,3,n),vm.intensity=.2+Vu*1.5+x.fl*.8;for(let v of _f){let U=!1;v.r.forEach((G,k)=>{G.s<x.s-(v.big?130:45)&&(Lm(G,v.big,G.s+ym+Z(60),v.wreck),v.m.setMatrixAt(k,Se.matrix),U=!0)}),U&&(v.m.instanceMatrix.needsUpdate=!0)}for(;x.hzNext<x.s+900;)sf("h"+x.hzNo++,()=>{let v=Cm(x.hzNext),U=v>=6&&Z()<.16+v*.015,G=v<3?0:pt(.75,.12+(v-2)*.1),k=U?6:pt(1+kt(v/2)+(Z()<.5?1:0),6),K=Z(Rt*2);for(let B=0;B<k;B++){let ie=Z(Rt*2),le=Z(0,Gs-4),ve=U||Z()<G,ze=U?K+Z(-.2,.2):Z(Rt*2),xt=ve?Z(.22,pt(.95,.34+v*.05)):0,$={on:!0,s:x.hzNext+(U?B*13:Z(-20,20)),tx:Kt(ie)*le,ty:$e(ie)*le,dx:Kt(ze),dy:$e(ze),k:xt,r:Z(3,ve?5.5:6.5),hp:ve?1:2,near:!1,rx:Z(6),ry:Z(6),w:Z(-1,1)*(ve?4:1)};if($.x=$.tx,$.y=$.ty,Jc($.s,22))continue;let se=Nn.find(Ee=>!Ee.on);se&&Object.assign(se,$)}x.hzNext+=U?190:Z(Qe(52,78-v*3),Qe(80,140-v*6)),Jt((x.hzNext+130)%260-130)<40&&(x.hzNext+=75)});x.mode==="hangar"&&Nn.forEach(v=>v.on=!1),ta.forEach((v,U)=>{if(v.on&&v.s<x.s-12&&(v.on=!1),!v.on){ko.setMatrixAt(U,Ws);return}let G=x.ox-v.x,k=x.oy-v.y,K=rn(G,k),B=v.s-x.s;if(!o&&B<45&&B>-6&&K<Ot.mag*2.2){let ie=1-Bo(-9*n);v.x+=G*ie,v.y+=k*ie}!o&&Jt(B)<3+x.v*n&&K<Ot.mag&&(v.on=!1,Hi(v,Le),Xn(Le,-x.v*.8,8,.6,3,5),s&&(x.cry++,yi("cry"),et("cry",.45,1+x.cry%6*.06))),Se.position.set(Wt(v.s)+v.x,en(v.s)+v.y,-v.s),Se.rotation.set(0,_*2.4+v.ph,0),Se.scale.setScalar(1.15),Se.updateMatrix(),ko.setMatrixAt(U,Se.matrix)}),ko.instanceMatrix.needsUpdate=!0,ol.forEach(v=>{if(v.on&&v.s<x.s-12&&(v.on=!1),v.m.visible=v.on&&v.s<x.s+800,!!v.on&&(Hi(v,v.m.position),v.m.rotation.set(_*1.3,_*1.9,0),!o&&Jt(v.s-x.s)<4+x.v*n&&rn(v.x-x.ox,v.y-x.oy)<6.5&&(v.on=!1,v.m.visible=!1,Xn(bt.position,-x.v,26,2,3,4),s))){let U=Mm[v.k];x[v.k==="shield"?"bub":v.k]=U[3],qs(gs(),U[0],U[2],1.6),et("pow",.9)}}),Nn.forEach((v,U)=>{if(v.on&&v.k){let G=v.s-x.s,k=v.x,K=v.y;if(v.x=v.tx+v.dx*G*v.k,v.y=v.ty+v.dy*G*v.k,G<420&&G>-15)for(let B=0;B<2;B++){let ie=Z();ps(Wt(v.s)+At(v.x,k,ie)+v.dx*v.r*.6+Z(-1,1),en(v.s)+At(v.y,K,ie)+v.dy*v.r*.6+Z(-1,1),-v.s+Z(-1.5,1.5),v.dx*6+Z(-3,3),v.dy*6+Z(-3,3),Z(-3,3),Z(.4,1.1),v.r*Z(.7,1.3),1,4.2,1.3,.32)}}if(v.on&&s&&!v.near&&v.s<x.s-3&&(v.near=!0,rn(v.x-x.ox,v.y-x.oy)<v.r+6.5&&x.inv<=0&&yi("near",1)),v.on&&v.s<x.s-20&&(v.on=!1),!v.on){Wr.setMatrixAt(U,Ws);return}if(v.rx+=v.w*n,v.ry+=v.w*.7*n,Se.position.set(Wt(v.s)+v.x,en(v.s)+v.y,-v.s),Se.rotation.set(v.rx,v.ry,0),Se.scale.setScalar(v.r*Et((x.s+900-v.s)/120,.05,1)),Se.updateMatrix(),Wr.setMatrixAt(U,Se.matrix),Wr.setColorAt(U,v.k?Gy:Dm),!r&&!o&&Jt(v.s-x.s)<v.r*.8+2+x.v*n*.5&&rn(v.x-x.ox,v.y-x.oy)<v.r*.85+2.4){if(x.phase>0)return;x.ram>0||x.dash>0?nf(v):(v.on=!1,to(Se.position,2,-x.v*.6),Yr(v.k?26:22))}}),Wr.instanceMatrix.needsUpdate=!0,Wr.instanceColor.needsUpdate=!0;for(let v of sl){if(v.amp&&!v.done){let U=$e((v.s-x.s)*v.mw)*v.amp;v.x=v.bx+Kt(v.ma)*U,v.y=v.by+$e(v.ma)*U,Hi(v,v.position)}if(!v.done&&x.s>=v.s){v.done=!0;let U=rn(v.x-x.ox,v.y-x.oy);U<gi-.5?(v.flash=1,s&&(x.passed++,yi("ring",1),U<7&&yi("center",1),x.en=pt(Ot.tank,x.en+18),x.hp=pt(Ot.hp,x.hp+3),et("ring",.65),Cf())):s&&!o&&(U<gi+7&&(Yr(28),Xn(bt.position,-x.v*.7,30,5,2.4,.7)),x.combo=0,qs(gs(),"\u041C\u0438\u043C\u043E \u043A\u043E\u043B\u044C\u0446\u0430","\u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D",1.4))}v.s<x.s-60&&Pm(v),v.flash=Qe(0,v.flash-n*1.3),v.l.material.color.setScalar(1+v.flash*4)}if(!o){x.spawnT-=n;let v=x.mode==="hangar"?0:r?3:pt(x.sector,6);x.spawnT<=0&&!x.boss&&(x.sector>1||x.passed>0||r)&&Yn.filter(U=>U.on).length<v&&(ef(),x.spawnT=r?1.5:Qe(1.4,4.5-x.sector*.4))}for(let v of Yn)if(v.on){if(v.life+=n,v.life>22&&(v.want+=130*n),v.s=Gn(v.s,x.s+v.want,1.1,n)+x.v*n*1,v.s=pt(v.s,x.s+900),v.life>22&&v.s>x.s+700){v.on=v.m.visible=!1;continue}let U=v.x,G=v.y;v.x=v.bx+$e(v.life*v.w+v.ph)*v.ax,v.y=v.by+$e(v.life*v.w*1.37+v.ph)*v.ay;let k=(v.x-U)/n,K=(v.y-G)/n;if(v.life<=n*1.5)continue;Hi(v,v.m.position),v.m.rotation.set(Et(K*.02,-.5,.5),Et(-k*.02,-.6,.6),Et(-k*.05,-1.1,1.1)),v.cd-=n,v.cd<=0&&v.life<22&&v.s<x.s+300&&(v.cd=Z(1.8,3.6)/(1+x.sector*.08),Oo(v.m.position,v.s,0),v.ace&&Oo(v.m.position,v.s,5)),x.mode==="play"&&v.s<x.s+6&&rn(v.x-x.ox,v.y-x.oy)<6&&(tf(v),Yr(30))}if(x.boss){let v=x.boss,U=v.hp<v.max*.4?.7:1;v.life+=n,v.s=Gn(v.s,x.s+125,.8,n)+x.v*n,v.x=$e(v.life*.33)*24,v.y=10+$e(v.life*.47)*12,v.type===2&&(v.x*=.5,v.y=$e(v.life*.5)*8),Hi(v,ki.position),ki.rotation.set(.1,Kt(v.life*.33)*-.14,Kt(v.life*.33)*-.1),v.cd-=n;let G=v.s<x.s+320;if(v.type===0&&v.cd<=0&&G){v.n++;for(let[k,K]of[[-12,0],[12,0],[0,8]])Le.copy(ki.position),Le.x+=k,Le.y+=K,Oo(Le,v.s,v.n%3?7:0);v.cd=(v.n%4?.75:2.4)*U}if(v.type===1&&v.cd<=0&&G){v.n++;for(let k of[-16,16])Le.copy(ki.position),Le.x+=k,Oo(Le,v.s,3);if(v.cd=1.5*U,v.n%3===1&&Yn.filter(k=>k.on).length<4){let k=ef();k&&(k.s=v.s-8,k.bx=v.x,k.by=v.y,k.want=Z(80,120),et("boost",.35,1.5))}}if(v.type===2){let k=v.life%7;if(v.open=k>2.6,ro[2].sp.rotation.z+=n*(v.open?.5:2.2),Lc.scale.setScalar(Gn(Lc.scale.x,v.open?1:.55,8,n)),Lc.material.color.setRGB(...v.open?[7,2,5]:[.25,.25,.35]),v.cd<=0&&G){v.n++;let K=v.n%2;for(let B=0;B<(K?6:1);B++){let ie=B/6*Rt*2+v.n*.4;Le.copy(ki.position),Le.x+=Kt(ie)*17,Le.y+=$e(ie)*17,Oo(Le,v.s,0,K?Kt(ie)*11:0,K?$e(ie)*11:0)}v.cd=(v.open?1.3:.8)*U}q("bossN").textContent=v.open?"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E":"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u043E"}q("bossI").style.transform=`scaleX(${Qe(0,v.hp/v.max)})`}let C=null,E=1e9,S=[...Yn.filter(v=>v.on&&v.life>.3&&v.s<x.s+420)];x.boss&&x.boss.s<x.s+420&&(x.boss.type!==2||x.boss.open)&&S.push(x.boss);let D=(v,U)=>{if(Hi(v,Le).project(Ne),Le.z>1)return;let G=rn(Le.x*pt(Ne.aspect,1),Le.y-.12)+U-(v===x.target?.12:0);G<E&&Jt(Le.x)<1&&Jt(Le.y)<1&&(E=G,C=v)};if(S.forEach(v=>D(v,0)),C||Nn.forEach(v=>{v.on&&v.s>x.s+25&&v.s<x.s+330&&D(v,rn(v.x-x.ox,v.y-x.oy)*.02)}),C!==x.target&&(x.target=C,x.lockT=0),C){let v=x.lockT;x.lockT=pt(1,x.lockT+n*2.4),v<1&&x.lockT>=1&&C.life&&et("lock",.3)}if(ky(n,s,o),Vy(n,e),x.cd-=n,x.shotT+=n,x.heat=Qe(0,x.heat-(x.hot?20*(1+(x.daily?0:ne.up.cool)*.08):x.shotT>.25?46:20)*n),x.hot&&x.heat<=20&&(x.hot=!1,et("cool",.8)),Zt.fire&&x.cd<=0&&bt.visible&&!x.hot){x.shotT=0,!x.triple&&!x.hur&&(x.heat+=Ot.heat),x.heat>=100&&(x.heat=100,x.hot=!0,s&&(Zs("\u041F\u0443\u0448\u043A\u0438 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u043B\u0438\u0441\u044C","",!0),et("hot",1),navigator.vibrate&&navigator.vibrate(40))),x.cd=x.hur>0?.065:.13;let v=Pc.guns[x.gi=(x.gi+1)%Pc.guns.length];Le.set(...v).applyMatrix4(bt.matrixWorld);let U=x.target,G=430;if(U&&x.lockT>=1?Um(U):Un.set(m*(G+x.v)+x.vx*.6,d*(G+x.v)+x.vy*.6,-(G+x.v)).add(yn.set(x.ox*-.1,6,0)),Kc($r,Le,Un,1.3),x.triple>0)for(let k of[-1,1])yn.copy(Le),yn.x+=k*2.4,yn.y+=.9,Kc($r,yn,Un,1.3);Xn(Le,-x.v,2),ps(Le.x,Le.y,Le.z,0,0,-x.v,.07,2.6,1,1.2,3.4,5),et("las"+(Mt()*3|0),.42,.94+Mt()*.1,Le.x<h?-.2:.2)}let H=0;$r.forEach((v,U)=>{if(v.on){if(v.t){let B=v.t,ie=-v.p.z;if(B.on||B===x.boss){let le=B.s-ie;if(le>6){let ve=le/330,ze=Nn.includes(B)?B.s:B.s+x.v*ve;Un.set(Wt(ze)+B.x,en(ze)+B.y,-ze).sub(v.p).divideScalar(Qe(ve,.06)),v.v.lerp(Un,1-Bo(-7*n))}}for(let le=0;le<3;le++){let ve=Z();ps(v.p.x-v.v.x*n*ve,v.p.y-v.v.y*n*ve,v.p.z-v.v.z*n*ve,Z(-1,1),Z(-1,1),-x.v*.9,Z(.2,.5),Z(.7,1.3),1,3.4,1.5,.5)}}v.p.addScaledVector(v.v,n),v.life-=n,v.life<=0&&(v.on=!1);let G=-v.p.z,k=4+430*n*.55,K=(B,ie)=>Jt(B.s-G)<k+ie*.4&&rn(Wt(B.s)+B.x-v.p.x,en(B.s)+B.y-v.p.y)<ie;for(let B of Yn)v.on&&B.on&&K(B,B.r)&&(v.on=!1,B.hp-=Ot.dmg*v.dmg,Xn(v.p,-x.v,16,5,2.4,.8),v.t&&to(v.p,1.5,-x.v),B.hp<=0?tf(B):et("tick",.6));if(v.on&&x.boss&&Jt(x.boss.s-G)<26&&rn(x.boss.x+Wt(G)-v.p.x,x.boss.y+en(G)-v.p.y)<14){v.on=!1;let B=x.boss.type!==2||x.boss.open;B&&(x.boss.hp-=Ot.dmg*v.dmg),Xn(v.p,-x.v,B?12:4),et("tick",.6,B?.8:1.6),x.boss.hp<=0&&Om()}if(v.on){for(let B of Nn)if(B.on&&K(B,B.r+1.2)){v.on=!1,Xn(v.p,0,8,3,2,1),(B.hp-=Ot.dmg*v.dmg)<=0&&nf(B);break}}}v.on&&v.t&&H<24?(Gu(Fu,v,H++),Ou.setMatrixAt(U,Ws)):Gu(Ou,v,U)}),Ou.instanceMatrix.needsUpdate=!0,Fu.count=H,Fu.instanceMatrix.needsUpdate=!0,na.forEach((v,U)=>{v.on&&(v.p.addScaledVector(v.v,n),v.life-=n,v.life<=0||-v.p.z<x.s-25?v.on=!1:Jt(-v.p.z-x.s)<3+130*n&&rn(v.p.x-h,v.p.y-u)<3.6&&(v.on=!1,r||(Xn(bt.position,-x.v,20,5,1,.5),Yr(12)))),Gu(qp,v,U)}),qp.instanceMatrix.needsUpdate=!0,o&&(x.deadT-=n,x.deadT<=0&&zm()),Xi&&(Xi.gain.setTargetAtTime(s?.2+(x.boosting||x.dash>0?.28:0):0,ut.currentTime,.12),us.playbackRate.setTargetAtTime(.62+x.v/230,ut.currentTime,.15)),al()}var Fm=new L(0,0,1);function Gu(n,e,t){if(!e.on){n.setMatrixAt(t,Ws);return}Se.position.copy(e.p),Le.copy(e.v),Le.z+=x.v,Se.quaternion.setFromUnitVectors(Fm,Le.normalize()),Se.scale.setScalar(1),Se.updateMatrix(),n.setMatrixAt(t,Se.matrix)}function Oo(n,e,t,i=0,s=0){let r=Qe(.4,(e-x.s)/125),o=x.s+x.v*r;Un.set(Wt(o)+x.ox+x.vx*.25+i+Z(-t,t)-n.x,en(o)+x.oy+x.vy*.25+s+Z(-t,t)-n.y,-o-n.z).divideScalar(r),Kc(na,n,Un,r+.4),e<x.s+260&&et("foe",...Af(n,.4))}var $y={2:"\u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438",3:"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u043B\u0435\u0442\u044F\u0442 \u043D\u0430\u043F\u0435\u0440\u0435\u0440\u0435\u0437",4:"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435, \u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0430\u0441\u044B",5:"\u043A\u043E\u043B\u044C\u0446\u0430 \u0442\u0435\u043F\u0435\u0440\u044C \u0434\u0432\u0438\u0433\u0430\u044E\u0442\u0441\u044F",6:"\u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442\u0441\u044F \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u044B\u0435 \u0434\u043E\u0436\u0434\u0438",7:"\u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B \u0433\u0443\u0449\u0435, \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u0431\u044B\u0441\u0442\u0440\u0435\u0435",8:"\u0430\u0441\u043E\u0432 \u0432\u0441\u0451 \u0431\u043E\u043B\u044C\u0448\u0435",9:"\u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436",10:"\u0442\u0443\u043C\u0430\u043D \u0438 \u043C\u043E\u043B\u043D\u0438\u0438"};function Cf(){if(x.passed<Ko){q("c0").textContent=gs();return}if(x.boss)return;if(x.sector%3===0&&!x.bossDone){let e=45+x.sector*8,t=(x.sector/3-1)%3,i=ro[t];js.forEach(s=>{s.s0>x.s+200&&(s.on=!1)}),x.boss={type:t,n:0,s:x.s+900,x:0,y:0,hp:e,max:e,r:14,life:0,cd:3},ki=i.m,ki.visible=!0,q("boss").hidden=!1,q("bossN").textContent=i.name,qs(gs(),i.name,i.tip,3),et("boss_in",1);return}if(yi("sector"),x.sector++,x.sector>ne.ms){ne.ms=x.sector,Yi();let e=Xt.find(t=>t.need===x.sector);e&&!ne.own.includes(e.id)&&(Zs("\u0414\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C",e.name),et("buy",.8))}x.passed=0,x.bossDone=!1,x.hp=pt(Ot.hp,x.hp+25);let n=(x.sector-1)%3===0;qs(gs(),n?el[jo()].name:"\u0421\u0435\u043A\u0442\u043E\u0440 "+x.sector,$y[x.sector]||"\u0432\u0441\u0451 \u0441\u0440\u0430\u0437\u0443 \u0438 \u0435\u0449\u0451 \u0431\u044B\u0441\u0442\u0440\u0435\u0435",3.4),et("sector",.8)}function Om(){for(let n=0;n<6;n++)Le.copy(ki.position),Le.x+=Z(-14,14),Le.y+=Z(-5,8),Le.z+=Z(-22,22),to(Le.clone(),9,-x.v*.9,1);x.stop=1.1,x.boss=null,ki.visible=!1,q("boss").hidden=!0,x.bossDone=!0,x.shake=1,et("exb",1),yi("boss",4),x.cry+=30,Zs("\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B","+30"),Cf()}var Jy=["menu","pause","over","sett","hangar","recs"],ai=(n,e)=>{Jy.forEach(t=>q(t).hidden=t!==n),q("hud").hidden=!e};function If(n){q("sc").hidden=q("sp").querySelectorAll(".lab,.bar").hidden=!n,document.querySelectorAll("#sp .lab,#sp .bar").forEach(e=>e.hidden=!n),document.body.classList.toggle("pc",!(tn||jc)),document.querySelectorAll(".touch").forEach(e=>e.hidden=!n||!(tn||jc))}var jc=!1;addEventListener("touchstart",()=>{jc||(jc=!0,x.mode==="play"&&If(!0))},{passive:!0});function oa(n){ia(),x.daily=n===!0?sa():"",cl(),x.goals=Wy(),q("specN").textContent=$s().sp[0],x.mode="play",x.bossDone=!1,ai("",!0),If(!0),q("boss").hidden=!0,io.fire=io.boost=!1,no=0,qs(gs(),x.daily?"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F":"\u041F\u043E\u0435\u0445\u0430\u043B\u0438",x.daily?"\u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435":`\u043F\u0440\u043E\u043B\u0435\u0442\u0438 ${Ko} \u043A\u043E\u043B\u0435\u0446 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0430\u0445\u0430`),_s.style.cursor="none"}function aa(){x.daily="",cl(),x.goals=[],x.mode="menu",ai("menu",!1),q("best").textContent=qi?"\u0420\u0435\u043A\u043E\u0440\u0434: "+Bt(qi):"\u041B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B, \u0441\u0431\u0438\u0432\u0430\u0439 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0441\u0442\u0430\u0432\u044C \u0440\u0435\u043A\u043E\u0440\u0434\u044B.",q("crM").textContent=Bt(ne.cr),q("dayI").textContent=Ys()?Bt(Ys()):"+50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432",_s.style.cursor=""}function ll(){x.mode==="play"&&(x.mode="pause",ai("pause",!1),_s.style.cursor="",Xi&&Xi.gain.setTargetAtTime(0,ut.currentTime,.05),al())}function Bm(){x.mode="play",ai("",!0),If(!0),_s.style.cursor="none",Nc=0}function Xs(n,e){n.replaceChildren(...e.map(t=>{let i=document.createElement("div");return t.forEach(s=>{let r=document.createElement("span");r.textContent=s,i.append(r)}),i}))}function zm(){x.mode="over";let n=x.daily,e=x.score,t=n?Ys():qi,i=e>t;ne.lastD=Date.now();let s=0,r=0;n?(ne.day.d!==n&&(ne.day={d:n,p:0,n:0},s=50),ne.day.n++,e>ne.day.p&&(ne.day.p=e,ne.day.s=x.sector),ne.riv=ne.riv.filter(l=>!l.d||l.d===n)):(i&&(qi=e,cm()),e>0&&(ne.top.push({p:e,s:x.sector,k:$s().name,d:ne.lastD}),ne.top.sort((l,h)=>h.p-l.p),ne.top=ne.top.slice(0,10)),r=ne.top.findIndex(l=>l.d===ne.lastD)+1),x.cry+=s,ne.cr+=x.cry,Yi(),Wo={d:n||0,p:e,s:x.sector},Ky(Wo);let o=hm(e),a=rf.find(l=>e<l[0]),c=ne.riv.filter(l=>l.d===(n||0)&&l.p>=e).sort((l,h)=>l.p-h.p)[0];q("ovT").textContent=i?n?"\u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F!":"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":n?"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F":r?r+"-\u0435 \u043C\u0435\u0441\u0442\u043E \u0432 \u0442\u0432\u043E\u0451\u043C \u0442\u043E\u043F\u0435":"\u041A\u043E\u0440\u0430\u0431\u043B\u044C \u0441\u0431\u0438\u0442",q("ovS").textContent=Bt(e),q("ovP").textContent=(i?t?"\u041B\u0443\u0447\u0448\u0435 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E \u043D\u0430 "+Bt(e-t)+".":"\u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442.":"\u0414\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u043B\u043E "+Bt(t-e+1)+".")+(c?` \u0412\u043F\u0435\u0440\u0435\u0434\u0438 ${c.n}: ${Bt(c.p)}.`:"")+(s?" \u0417\u0430 \u043F\u0435\u0440\u0432\u043E\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0441\u0435\u0433\u043E\u0434\u043D\u044F +50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432.":""),q("ovM2").textContent=(o?"\u041C\u0435\u0434\u0430\u043B\u044C: "+o[1]+". ":"")+(a?"\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0438 \xAB"+a[1]+"\xBB: "+Bt(a[0]-e)+".":""),q("ovM2").style.color=o?o[2]:"",Xs(q("ovR"),[...Object.keys(qo).filter(l=>x.tally[l]).map(l=>[qo[l][0],"\xD7 "+x.tally[l].n,Bt(x.tally[l].p)])]),q("ovC").textContent=`\u0421\u0435\u043A\u0442\u043E\u0440 ${x.sector}. \u041B\u0443\u0447\u0448\u0438\u0439 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \xD7${x.maxM}. \u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432: +${x.cry}, \u0432\u0441\u0435\u0433\u043E ${Bt(ne.cr)}.`,ai("over",!1),_s.style.cursor=""}var Wo=null,Hm=n=>{let e=7;for(let t of n)e=Math.imul(e,31)+t.charCodeAt(0)|0;return(e>>>0).toString(36)};function km(n){let e=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([n.d,n.p,n.s,(ne.name||"\u041F\u0438\u043B\u043E\u0442").slice(0,16)])))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");return"KOLCA."+e+"."+Hm(e)}function Vm(n){try{let e=n.match(/KOLCA\.([\w-]+)\.(\w+)/);if(!e||Hm(e[1])!==e[2])return null;let[t,i,s,r]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(e[1].replace(/-/g,"+").replace(/_/g,"/")),o=>o.charCodeAt(0))));return i>0&&i<1e9&&typeof r=="string"&&(t===0||/^\d{4}-\d\d-\d\d$/.test(t))?{d:t,p:kt(i),s:+s||1,n:r.slice(0,16)||"\u041F\u0438\u043B\u043E\u0442"}:null}catch{return null}}async function Gm(n,e){let t=q("codeOut"),i=km(n);t.value=i,t.hidden=!1;let s=!1;try{await navigator.clipboard.writeText(i),s=!0}catch{t.focus(),t.select();try{s=document.execCommand("copy")}catch{}}e.textContent=s?"\u041A\u043E\u0434 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D. \u041E\u0442\u043F\u0440\u0430\u0432\u044C \u0435\u0433\u043E \u0434\u0440\u0443\u0433\u0443.":"\u0412\u044B\u0434\u0435\u043B\u0438 \u043A\u043E\u0434 \u0438 \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0435\u0433\u043E."}var Qo=(window.RECORDS_URL||"").replace(/\/$/,"");function Ky(n){Qo&&n.p>0&&ne.name&&fetch(Qo+"/score",{method:"POST",body:JSON.stringify({id:ne.id,n:ne.name,d:n.d||"all",p:n.p,s:n.s})}).catch(()=>{})}async function jy(n,e){Xs(e,[["\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u2026"]]);try{let t=await(await fetch(Qo+"/top?d="+(n||"all"))).json();Xs(e,t.length?t.map((i,s)=>[s+1+". "+i.n,"\u0441\u0435\u043A\u0442\u043E\u0440 "+i.s,Bt(i.p)]):[["\u041F\u043E\u043A\u0430 \u043D\u0438\u043A\u043E\u0433\u043E. \u0411\u0443\u0434\u044C \u043F\u0435\u0440\u0432\u044B\u043C."]])}catch{Xs(e,[["\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C."]])}}var ae={scene:null,yaw:-.75,vy:.12,drop:0,idle:0,tab:0,pv:null},Wu=(...n)=>new L(...n);function Qy(){let n=ae.scene=new os,[e,t]=Fp(),i=new Re(e,nl(uf,.06,.7,{roughness:.62,metalness:.35},.38));n.add(i,new Re(t,An())),i.receiveShadow=i.castShadow=!0;let s=new os;s.add(new Re(new mn(44,15,50),new hn({color:2369324,side:ln})));for(let g of[-11,0,11])for(let p of[-12,0,12]){let f=new Re(new mn(6,.2,2),new hn({color:new xe(7,6.2,5)}));f.position.set(g,7,p),s.add(f)}{let g=new Re(new mn(26,11,.2),new hn({color:new xe(.9,1.1,1.5)}));g.position.z=-24,s.add(g)}let r=new Ls(Mn);n.environment=r.fromScene(s,.03).texture,n.environmentIntensity=.75;let o=new Re(so.geometry,mf);o.frustumCulled=!1,o.renderOrder=-10;let a=new Ht;a.add(mm.clone(),gf.clone()),a.position.set(1e3,900,-5200),n.add(o,a),ae.sky=o;for(let g=0;g<2;g++){let[p,f]=Lu(0),y=new Ht;y.add(new Re(p,new mi({vertexColors:!0,roughness:.8,emissive:2765888,emissiveIntensity:.7})),new Re(f,An())),y.scale.setScalar(g?34:60),y.position.set(g?60:-70,g?46:22,g?-300:-240),y.rotation.y=g?1.1:-1.9,n.add(y)}let c=new xc(16770756,950,60,.75,.6,1.8);c.position.set(9,14,10),c.target.position.set(0,2,0),Js&&(c.castShadow=!0,c.shadow.mapSize.set(Yo,Yo),c.shadow.bias=-4e-4,c.shadow.normalBias=.07,c.shadow.camera.near=4,c.shadow.camera.far=45);let l=new Br(8830207,2.6);l.position.set(-6,9,-22),n.add(c,c.target,l,new Io(13621478,3812384,.5));for(let[g,p,f,y,b]of[[-15,9,6,16756848,260],[15,9,-10,16756848,220],[0,4,16,12375295,130]]){let M=new Ns(y,b,40,1.8);M.position.set(g,p,f),n.add(M)}let h=ae.turn=new Ht;h.position.y=2.62,ae.h=new Re(_i.geometry,xs),ae.g=new Re(_i.geometry,An()),ae.w=new Re(_i.geometry,Gc),ae.w.renderOrder=3,ae.g.material.color.setScalar(.4),ae.h.castShadow=ae.h.receiveShadow=!0,h.add(ae.h,ae.g,ae.w),n.add(h);let u=new mi({vertexColors:!0,roughness:.82,metalness:0}),m=new mi({vertexColors:!0,roughness:.55,metalness:0}),d=new mi({vertexColors:!0,roughness:.08,metalness:.8,envMapIntensity:2.5}),_=(g,p,f,y,b)=>{let M=wp(g),I=new Ht,A=new Re(M.head,m),R=new Re(M.body,u);return R.castShadow=R.receiveShadow=A.castShadow=A.receiveShadow=!0,A.position.set(...M.neck),A.rotation.x=-M.lean,I.add(R,A),M.extra&&I.add(new Re(M.extra,g.pose==="helmet"?d:An())),I.position.set(p,f,y),I.rotation.y=b,I.scale.setScalar(1.3),n.add(I),{m:I,h:A,y:f,tilt:A.rotation.x,look:g.look||.5}};ae.men=[_({pose:"helmet",suit:12866847,trim:2303532,skin:14263166,hair:3810839,eye:4156282,boot:1841948,beard:0,vest:1,seed:3},5.3,.56,7.2,Rt-.5),_({pose:"tablet",suit:3100523,trim:14714410,skin:15120278,hair:8016432,eye:4877114,boot:3812126,hat:"cap",hatc:14714410,ears:0,vest:1,seed:8},11,0,-2.2,Rt+1.1),_({pose:"kneel",suit:5001544,trim:14201372,skin:11565653,hair:1380623,eye:2890768,boot:2761504,hat:"hard",hatc:15251484,gog:1,beard:.5,vest:1,seed:5,look:.06},3.75,.56,3.2,.95),_({pose:"hips",suit:4609114,trim:14278112,skin:9067068,hair:1051658,eye:2364940,boot:2499103,hat:"hard",hatc:15790056,ears:12728854,vest:1,seed:12},12.6,0,6.4,Rt+.75)],ae.arc=new Ns(10473727,0,9,1.6);{let g=ae.men[2].m;g.updateMatrixWorld(),ae.tip=Wu(.01,.86,-.745).applyMatrix4(g.matrixWorld)}ae.arc.position.copy(ae.tip),n.add(ae.arc);{let p=new lt;p.setAttribute("position",new Lt(new Float32Array(180),3)),ae.sp=new Lr(p,new Ro({size:.05,color:new xe(9,4.6,1.6),transparent:!0,blending:Hn,depthWrite:!1})),ae.sp.frustumCulled=!1,ae.sv=Array.from({length:60},()=>({l:0,p:Wu(0,-9,0),v:Wu(0,0,0)})),n.add(ae.sp)}ae.side=[-1,1].map(g=>{let p=new Ht;return p.add(new Re(_i.geometry,xs),new Re(_i.geometry,An()),new Re(_i.geometry,Gc)),p.children[0].castShadow=p.children[0].receiveShadow=!0,p.children[1].material.color.setScalar(.35),p.position.set(g*15.2,1.7,-14.5),p.rotation.y=g*-.55+Rt,p.scale.setScalar(.72),n.add(p),p})}var eM=new Gt({transparent:!0,depthWrite:!1,blending:Hn,uniforms:{t:on.time},vertexShader:"varying vec3 n,v,w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 m=viewMatrix*q;n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 n,v,w;uniform float t;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float s=.55+.45*sin(w.y*46.-t*5.),b=smoothstep(.93,1.,sin(w.y*1.6-t*1.7));gl_FragColor=vec4(vec3(.1,.5,1.)*(pow(f,2.)*1.2+.02)*s*(.92+.08*sin(t*37.))+vec3(.25,.7,1.)*b*.1,1.);}"}),im=(n,e,t,i)=>{n.material=i?xs:eM,n.castShadow=i,e.visible=t.visible=i};function tM(){im(ae.h,ae.g,ae.w,ne.own.includes(Xt[Zn].id)),ae.side.forEach((t,i)=>im(...t.children,ne.own.includes(Xt[(Zn+(i?1:Xt.length-1))%Xt.length].id)));let n=Xt[Zn],e=Ju(n,ae.pv??(ne.paint[n.id]||0));ae.h.geometry=e.hull,ae.g.geometry=e.glow,ae.w.geometry=e.glass,ae.side.forEach((t,i)=>{let s=Ju(Xt[(Zn+(i?1:Xt.length-1))%Xt.length]);t.children[0].geometry=s.hull,t.children[1].geometry=s.glow,t.children[2].geometry=s.glass})}function nM(n){on.time.value+=n;let e=on.time.value,t=Ne.aspect<1;ae.idle+=n,ae.drag||(ae.yaw+=ae.vy*n,ae.vy=Gn(ae.vy,ae.idle>2.5?.22:0,1.6,n)),ae.drop=Gn(ae.drop,0,5,n),ae.turn.rotation.y=ae.yaw+Rt+ae.drop*.25,ae.turn.position.y=2.62+ae.drop,ae.men.forEach((i,s)=>{let r=$e(e*1.5+s*1.7);i.m.position.y=i.y,i.m.scale.set(1.3+r*.003,1.3+r*.002,1.3+r*.006),i.h.rotation.y=Gn(i.h.rotation.y,$e(e*.31+s*2.1)>.1?$e(e*.43+s*5)*i.look:0,2.2,n),i.h.rotation.x=i.tilt+$e(e*.7+s)*.04+(s===1?-.28:0)});{let i=$e(e*.9)>-.2;ae.arc.intensity=i?6*(.5+Mt()*.9):0,ae.men[2].m.children[2].visible=i&&Mt()>.15;let s=ae.sp.geometry.attributes.position,r=i?2:0;ae.sv.forEach((o,a)=>{o.l-=n,o.l<=0&&r-- >0&&(o.l=.25+Mt()*.5,o.p.copy(ae.tip),o.v.set((Mt()-.5)*2.4,Mt()*2.2,(Mt()-.5)*2.4)),o.l>0?(o.v.y-=9*n,o.p.addScaledVector(o.v,n),o.p.y<.6&&o.v.y<0&&(o.v.y*=-.4,o.p.y=.6),s.setXYZ(a,o.p.x,o.p.y,o.p.z)):s.setXYZ(a,0,-50,0)}),s.needsUpdate=!0}Ne.position.set(t?0:1.5+$e(e*.17)*.8,t?8.6:6.6+$e(e*.23)*.3,t?21.5:18.5),Ne.up.set(0,1,0),Le.set(t?0:-4.6,t?-1.6:3,0),Ne.lookAt(Le),Ne.fov=t?62:50,window.__cam&&window.__cam(Ne,ae),Ne.updateProjectionMatrix(),Ne.updateMatrixWorld(),ae.sky.position.copy(Ne.position),tl.value=0,al(),Xi&&Xi.gain.setTargetAtTime(0,ut.currentTime,.1)}{let n=0,e=q("hangar");e.addEventListener("pointerdown",t=>{t.target.closest("button,.bot")||(ae.drag=!0,n=t.clientX,e.setPointerCapture(t.pointerId))}),e.addEventListener("pointermove",t=>{if(!ae.drag)return;let i=(t.clientX-n)*.009;n=t.clientX,ae.yaw+=i,ae.vy=i*30,ae.idle=0});for(let t of["pointerup","pointercancel"])e.addEventListener(t,()=>{ae.drag=!1,ae.idle=0})}var Zn=0;function Wm(){ia(),x.daily="",cl(),ae.scene||Qy(),x.mode="hangar";for(let n of af)oi[n].value.set(...el[0][n]);Zn=Qe(0,Xt.findIndex(n=>n.id===ne.ship)),ae.pv=null,ae.drop=3,Jo=!0,ai("hangar",!1),vs(),_s.style.cursor="",al()}function vs(){let n=Xt[Zn],e=ne.own.includes(n.id),t=ne.ship===n.id,i=(m,d,_)=>{let g=document.createElement(m);return d!==void 0&&(g.textContent=d),_&&(g.className=_),g};tM(),q("crH").textContent=Bt(ne.cr),q("hN").textContent=n.name,q("hC").textContent=`${Zn+1} \u0438\u0437 ${Xt.length}`,q("hA").textContent=n.about,q("hSp").textContent=`${n.sp[0]}: ${n.sp[1]}`,["gt0","gt1","gt2"].forEach((m,d)=>q(m).setAttribute("aria-pressed",ae.tab===d)),q("gp0").hidden=ae.tab!==0,q("ups").hidden=ae.tab!==1,q("gp2").hidden=ae.tab!==2,q("hS").replaceChildren(...[["\u0429\u0438\u0442",n.hp/180],["\u0423\u0440\u043E\u043D",n.dmg/1.9],["\u041C\u0430\u043D\u0451\u0432\u0440",n.turn/1.45],["\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C",(n.v-.7)/.5],["\u0424\u043E\u0440\u0441\u0430\u0436",n.en/1.6],["\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0435 \u043F\u0443\u0448\u043A\u0438",.8/n.heat]].map(([m,d])=>{let _=i("div"),g=i("div",void 0,"bar"),p=i("i");return p.style.width=d*100+"%",g.append(p),_.append(i("span",m),g),_}));let s=q("hB"),r=um(n),o=ne.cr>=n.price;s.textContent=t?"\u0412\u044B\u0431\u0440\u0430\u043D":e?"\u0412\u044B\u0431\u0440\u0430\u0442\u044C":`\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 ${Bt(n.price)}`,s.disabled=t||!e&&!(r&&o),q("hGo").disabled=!e,q("hGo").textContent=e?"\u041B\u0435\u0442\u0435\u0442\u044C":"\u0417\u0430\u043A\u0440\u044B\u0442",q("hL2").hidden=e,e||q("hL2").replaceChildren(...[[r,dy[n.need],`\u0441\u0435\u043A\u0442\u043E\u0440 ${pt(ne.ms,n.need)} \u0438\u0437 ${n.need}`],[o,"\u041D\u0430\u043A\u043E\u043F\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B",`${Bt(pt(ne.cr,n.price))} \u0438\u0437 ${Bt(n.price)}`]].map(([m,d,_])=>{let g=i("div",void 0,m?"ok":"");return g.append(i("b",m?"\u2713":"\u2022"),i("span",d),i("em",_)),g})),q("hN").classList.toggle("lk",!e),q("ups").replaceChildren(...fy.map(([m,d,_])=>{let g=ne.up[m],p=i("button",void 0,"opt up"),f=i("span",d),y=i("i",void 0,"pips");p.id="u-"+m;for(let b=0;b<Ec;b++)y.append(i("u",void 0,b<g?"on":""));return f.append(i("small",_),y),p.append(f,i("em",g>=Ec?"\u041C\u0430\u043A\u0441.":Uu(g))),p.disabled=g>=Ec||ne.cr<Uu(g),p.onclick=()=>{let b=Uu(ne.up[m]);if(ne.up[m]>=Ec||ne.cr<b)return;let M=qu(ne.up[m]);ne.cr-=b,ne.up[m]++,Yi(),et("buy",.9),qu(ne.up[m])!==M&&(ae.drop=.8),vs()},p}));let a=ne.paint[n.id]||0,c=ae.pv??a;q("pnt").replaceChildren(...Xo.map(([m,d,_,g],p)=>{let f=i("button",void 0,"sw"),y=b=>"#"+new xe(b).getHexString();return f.id="p-"+p,f.style.background=`linear-gradient(135deg,${y(p?d:n.W)} 58%,${y(p?_:n.O)} 58%)`,f.setAttribute("aria-label",m),f.setAttribute("aria-pressed",c===p),f.onclick=()=>{ae.pv=p,e&&ne.pown.includes(p)&&(ne.paint[n.id]=p,Yi()),vs()},f}));let l=Xo[c],h=ne.pown.includes(c),u=q("pB");q("pN").textContent=l[0],u.hidden=h&&(a===c||!e),u.textContent=e?ne.cr>=l[3]?`\u041A\u0443\u043F\u0438\u0442\u044C \u043A\u0440\u0430\u0441\u043A\u0443 \u0437\u0430 ${l[3]}`:`\u041D\u0443\u0436\u043D\u043E ${l[3]} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432`:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u0443\u043F\u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C",u.disabled=!e||ne.cr<l[3]}q("pB").onclick=()=>{let n=ae.pv,e=Xo[n];!e||ne.pown.includes(n)||ne.cr<e[3]||(ne.cr-=e[3],ne.pown.push(n),ne.paint[Xt[Zn].id]=n,Yi(),et("buy",.9),vs())};[0,1,2].forEach(n=>q("gt"+n).onclick=()=>{ae.tab=n,vs()});q("hB").onclick=()=>{let n=Xt[Zn];if(!ne.own.includes(n.id)){if(ne.cr<n.price||!um(n))return;ne.cr-=n.price,ne.own.push(n.id),et("buy",1),ae.drop=1.2}ne.ship=n.id,Yi(),vs()};var Qc=n=>{Zn=(Zn+n+Xt.length)%Xt.length,ae.pv=null,ae.drop=4,vs()};q("hL").onclick=()=>Qc(-1);q("hR").onclick=()=>Qc(1);addEventListener("keydown",n=>{x.mode==="hangar"&&(n.code==="ArrowLeft"&&Qc(-1),n.code==="ArrowRight"&&Qc(1))});addEventListener("click",n=>{n.target.closest("button")&&(ia(),et("ui",.5))});var ri=0;function ca(){let n=ri?sa():0,e=ri?Ys()?[{p:Ys(),me:1}]:[]:ne.top.map(s=>({...s,me:1})),t=ne.riv.filter(s=>s.d===n),i=[...e,...t].sort((s,r)=>r.p-s.p);q("tab0").setAttribute("aria-pressed",!ri),q("tab1").setAttribute("aria-pressed",!!ri),q("codeOut").hidden=!0,q("codeN").textContent="",q("nameI").value=ne.name,q("tabN").textContent=ri?"\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043E\u0434\u0438\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C \xAB\u0421\u0442\u0440\u0438\u0436\xBB \u0431\u0435\u0437 \u043F\u0440\u043E\u043A\u0430\u0447\u043A\u0438. \u041D\u043E\u0432\u0430\u044F \u0431\u0443\u0434\u0435\u0442 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443.":"",Xs(q("recT"),i.length?i.map((s,r)=>[r+1+". "+(s.me?t.length?"\u0422\u044B":Bt(s.p):s.n),s.me?s.s?"\u0441\u0435\u043A\u0442\u043E\u0440 "+s.s+", "+s.k:ri?"\u043F\u043E\u043F\u044B\u0442\u043E\u043A: "+ne.day.n:"\u0438\u0437 \u043F\u0440\u043E\u0448\u043B\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438":"\u0441\u0435\u043A\u0442\u043E\u0440 "+s.s,t.length?Bt(s.p):(hm(s.p)||[0,""])[1]]):[["\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E. \u0421\u043B\u0435\u0442\u0430\u0439 \u0445\u043E\u0442\u044F \u0431\u044B \u0440\u0430\u0437."]]),q("codeB").disabled=!e.length,q("netW").hidden=!Qo,Qo&&jy(n,q("netT")),Xs(q("recP"),Object.values(qo).map(([s,r])=>[s,Bt(r)])),Xs(q("recM"),rf.map(([s,r])=>[r,Bt(s)])),ai("recs",!1)}var Xm="menu";function hl(){if(x.mode==="play")ll();else if(!q("sett").hidden)Zm();else if(!q("recs").hidden)ai("menu",!1);else if(x.mode==="pause")Bm();else if(x.mode==="over"||x.mode==="hangar")aa();else return!1;return!0}window.gameBack=hl;window.gamePause=ll;var iM=[["q","\u0413\u0440\u0430\u0444\u0438\u043A\u0430"],["sound","\u0417\u0432\u0443\u043A"],["music","\u041C\u0443\u0437\u044B\u043A\u0430"],["auto","\u0410\u0432\u0442\u043E\u043E\u0433\u043E\u043D\u044C \u043F\u043E \u0446\u0435\u043B\u0438"],["invert","\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u0432\u0432\u0435\u0440\u0445/\u0432\u043D\u0438\u0437"]],sm={auto:"\u0410\u0432\u0442\u043E",low:"\u041D\u0438\u0437\u043A\u0430\u044F",mid:"\u0421\u0440\u0435\u0434\u043D\u044F\u044F",high:"\u0412\u044B\u0441\u043E\u043A\u0430\u044F"};function qm(){q("opts").replaceChildren(...iM.map(([n,e])=>{let t=document.createElement("button"),i=document.createElement("em");return t.className="opt",t.id="o-"+n,t.append(e,i),i.textContent=n==="q"?sm[St.q]+(St.q!=="low"!==Js?", \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0438\u0433\u0440\u0443":""):St[n]?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B",n!=="q"&&t.setAttribute("aria-pressed",St[n]),t.onclick=()=>{if(n==="q"){let s=Object.keys(sm);St.q=s[(s.indexOf(St.q)+1)%4],zi=1,$o()}else St[n]=!St[n];n==="sound"&&Hs&&(Hs.gain.value=St.sound?.95:0),n==="music"&&jr&&(jr.gain.value=St.music?.8:0),cm(),qm(),q("o-"+n).focus({focusVisible:!1})},t}))}var Ym=n=>{Xm=n,qm(),ai("sett",!1)},Zm=()=>ai(Xm,!1);q("play").onclick=()=>oa();q("dayB").onclick=()=>oa(!0);q("again").onclick=()=>oa(!!x.daily);q("resume").onclick=Bm;q("pauseB").onclick=hl;q("toMenu").onclick=q("ovM").onclick=aa;q("hangB").onclick=q("ovH").onclick=Wm;q("hX").onclick=aa;q("hGo").onclick=()=>{let n=Xt[Zn];ne.own.includes(n.id)&&(ne.ship=n.id,Yi(),oa())};q("recB").onclick=ca;q("tab0").onclick=()=>{ri=0,ca()};q("tab1").onclick=()=>{ri=1,ca()};q("nameI").onchange=n=>{ne.name=n.target.value.trim().slice(0,16),Yi()};q("codeB").onclick=()=>Gm(ri?{d:sa(),p:Ys(),s:ne.day.s||1}:ne.top[0],q("codeN"));q("ovCode").onclick=()=>{if(Wo){ri=Wo.d?1:0;let n=Wo;ca(),Gm(n,q("codeN"))}};q("codeA").onclick=()=>{let n=Vm(q("codeI").value),e=q("codeN");if(!n){e.textContent="\u041A\u043E\u0434 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442. \u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0435\u0433\u043E \u0446\u0435\u043B\u0438\u043A\u043E\u043C.";return}if(n.d&&n.d!==sa()){e.textContent="\u042D\u0442\u043E\u0442 \u0432\u044B\u0437\u043E\u0432 \u0437\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u0434\u0435\u043D\u044C.";return}ne.riv=ne.riv.filter(t=>!(t.n===n.n&&t.d===n.d)),ne.riv.push(n),ne.riv=ne.riv.slice(-30),Yi(),ri=n.d?1:0,ca(),q("codeI").value="",e.textContent=`${n.n}: ${Bt(n.p)}. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043E\u0431\u043E\u0433\u043D\u0430\u0442\u044C!`};q("recX").onclick=()=>ai("menu",!1);q("setB").onclick=()=>Ym("menu");q("setP").onclick=()=>Ym("pause");q("setX").onclick=Zm;am==="win"&&(q("quit").hidden=!1,q("quit").onclick=()=>window.close());q("keys").textContent=tn?"\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0440\u0443\u043B\u0438\u0442\u044C. \u0421\u043F\u0440\u0430\u0432\u0430 \u043E\u0433\u043E\u043D\u044C, \u0444\u043E\u0440\u0441\u0430\u0436 \u0438 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C.":"\u041C\u044B\u0448\u044C \u0438\u043B\u0438 WASD: \u0440\u0443\u043B\u044C. \u041B\u041A\u041C \u0438\u043B\u0438 \u043F\u0440\u043E\u0431\u0435\u043B: \u043E\u0433\u043E\u043D\u044C. Shift \u0438\u043B\u0438 \u041F\u041A\u041C: \u0444\u043E\u0440\u0441\u0430\u0436. E: \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C. Esc: \u043F\u0430\u0443\u0437\u0430."+(am==="win"?" F11: \u043E\u043A\u043D\u043E.":"");var rm=-1,om=-1;function sM(){if(q("hud").hidden)return;let n=Math.round(x.v*6);if(n!==om&&(q("v").textContent=om=n),q("sp").className=x.boosting?"boost":"",x.score!==rm){q("score").textContent=Bt(rm=x.score);let s=x.goals[0];q("goal").textContent=s?(s[2]?"\u0434\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 ":s[0]+": \u0435\u0449\u0451 ")+Bt(s[1]-x.score+1):x.score?"\u0442\u044B \u043B\u0438\u0434\u0435\u0440":"",q("goal").className=s?"":"gold"}let e=Bc();q("mul").textContent="\xD7"+e,q("mulI").style.transform=`scaleX(${e>=lm?1:x.combo%Yu/Yu})`,q("cry").textContent=x.cry;let t=$s().sp[2];q("specB").style.setProperty("--k",(1-x.spCd/t)*100+"%"),q("specB").classList.toggle("ok",x.spCd<=0);for(let[s,r]of[["bub","pS"],["triple","pT"],["slow","pW"]]){let o=q(r);o.hidden===x[s]>0&&(o.hidden=!(x[s]>0)),x[s]>0&&o.style.setProperty("--w",x[s]/{bub:20,triple:9,slow:6}[s]*100+"%")}q("ht").style.transform=`scaleX(${x.heat/100})`,q("ht").style.background=x.hot?"#ff4b36":x.heat>70?"#ff9a2e":"",q("htL").textContent=x.hot?"\u041F\u0443\u0448\u043A\u0438: \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432":"\u041D\u0430\u0433\u0440\u0435\u0432 \u043F\u0443\u0448\u0435\u043A",q("fireB").classList.toggle("hot",x.hot),q("hp").style.transform=`scaleX(${x.hp/Ot.hp})`,q("hp").style.background=x.hp<Ot.hp*.3?"#ff4b36":"",q("en").style.transform=`scaleX(${x.en/Ot.tank})`,q("hit").style.opacity=x.hurt;let i=q("ret");x.target&&bt.visible?(Hi(x.target,Le).project(Ne),i.removeAttribute("hidden"),i.style.transform=`translate(${(Le.x*.5+.5)*innerWidth}px,${(.5-Le.y*.5)*innerHeight}px)`,i.setAttribute("class",x.lockT>=1?"lock":""),q("arc").style.strokeDashoffset=264*(1-x.lockT)):i.setAttribute("hidden","")}var Nc=0,Rc=0,Xu=0,Cc=0;function Fc(n){if(requestAnimationFrame(Fc),window.__test)return;let e=Nc?(n-Nc)/1e3:1/60;Nc=n;let t=Et(e,.001,.05);if(!(x.mode==="pause"||x.mode==="over")&&(Pf(t),St.q==="auto"&&e<.3&&(Rc+=e,Xu++,Rc>1.5))){let i=Xu/Rc;Rc=Xu=0,Cc>0?Cc--:i<48&&zi>.5?(zi=Qe(.5,zi*(i<32?.78:.88)),Cc=1,$o()):i>57&&zi<1&&!Fc.up&&(zi=pt(1,zi*1.08),Cc=4,$o(),zi>=1&&(Fc.up=!0))}}function Pf(n){x.mode==="hangar"&&ae.scene?nM(n):Zy(n),By(n),sM()}Mn.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),q("load").textContent="\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0441\u0438\u043B\u0430 \u0438\u0433\u0440\u0443. \u041E\u0442\u043A\u0440\u043E\u0439 \u0435\u0451 \u0437\u0430\u043D\u043E\u0432\u043E.",q("load").hidden=!1,q("load").style.opacity=1});Nt.traverse(n=>{n.isMesh&&n.material.isMeshStandardMaterial&&(n.castShadow=n!==ko&&!ms.getObjectById(n.id),n.receiveShadow=n!==ko,n.material===Gc&&(n.castShadow=n.receiveShadow=!1))});window.__g={gar:ae,SHIPS:Xt,sects:js,chunks:rl,tr:ks,buf:Qr,inTun:Jc,foes0:Yn,fleet:ms,stations:Sf,setShip:vf,drawHangar:vs,placeSect:Im,cam:Ne,pows:ol,gates:sl,special:ra,mkCode:km,rdCode:Vm,setSector:n=>{x.sector=n,Rf(!0)},bolts:$r,reds:na,crys:ta,I:Zt,P:ne,BOSS:ro,openHangar:Wm,gameOver:zm,G:x,S:St,FX:Wn,tick:Pf,start:oa,toMenu:aa,renderer:Mn,foes:Yn,haz:Nn,ship:bt,spawnFoe:ef,progress:Cf,reset:cl};$o();aa();Pf(1/60);q("load").style.opacity=0;setTimeout(()=>{q("load").hidden=!0},500);requestAnimationFrame(Fc);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
