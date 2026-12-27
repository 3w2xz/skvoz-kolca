(()=>{var a0=0,Jd=1,c0=2;var cp=1,bh=2,Ii=3,as=0,un=1,wn=2,os=0,yr=1,Hn=2,Kd=3,jd=4,l0=5,Ps=100,u0=101,h0=102,d0=103,f0=104,p0=200,m0=201,g0=202,x0=203,Ql=204,eu=205,v0=206,_0=207,y0=208,M0=209,b0=210,S0=211,E0=212,w0=213,T0=214,tu=0,nu=1,iu=2,Er=3,su=4,ru=5,ou=6,au=7,lp=0,A0=1,R0=2,fi=0,C0=1,I0=2,P0=3,L0=4,D0=5,U0=6,N0=7;var up=300,wr=301,Tr=302,cu=303,lu=304,bc=306,Ar=1e3,Us=1001,uu=1002,Ln=1003,F0=1004;var ma=1005;var yn=1006,xl=1007;var Li=1008;var Ni=1009,hp=1010,dp=1011,To=1012,Sh=1013,Fi=1014,di=1015,zs=1016,Eh=1017,wh=1018,Rr=1020,fp=35902,pp=1021,mp=1022,ti=1023,gp=1024,xp=1025,Mr=1026,Cr=1027,No=1028,Th=1029,vp=1030,Ah=1031;var Rh=1033,Ga=33776,Wa=33777,Xa=33778,qa=33779,hu=35840,du=35841,fu=35842,pu=35843,mu=36196,gu=37492,xu=37496,vu=37808,_u=37809,yu=37810,Mu=37811,bu=37812,Su=37813,Eu=37814,wu=37815,Tu=37816,Au=37817,Ru=37818,Cu=37819,Iu=37820,Pu=37821,Ya=36492,Lu=36494,Du=36495,_p=36283,Uu=36284,Nu=36285,Fu=36286;var Za=2300,Ou=2301,vl=2302,Qd=2400,ef=2401,tf=2402;var O0=3200,B0=3201;var yp=0,z0=1,rs="",kn="srgb",Vr="srgb-linear",Sc="linear",Mt="srgb";var sr=7680;var nf=519,k0=512,H0=513,V0=514,Mp=515,G0=516,W0=517,X0=518,q0=519,sf=35044,Ch=35048;var rf="300 es",Di=2e3,$a=2001,cs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _l=Math.PI/180,Ja=180/Math.PI;function Fo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function cn(n,e,t){return Math.max(e,Math.min(t,n))}function Y0(n,e){return(n%e+e)%e}function yl(n,e,t){return(1-t)*n+t*e}function ho(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function En(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var he=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],m=i[2],f=i[5],_=i[8],g=s[0],p=s[3],d=s[6],y=s[1],b=s[4],M=s[7],I=s[2],A=s[5],R=s[8];return r[0]=o*g+a*y+c*I,r[3]=o*p+a*b+c*A,r[6]=o*d+a*M+c*R,r[1]=l*g+u*y+h*I,r[4]=l*p+u*b+h*A,r[7]=l*d+u*M+h*R,r[2]=m*g+f*y+_*I,r[5]=m*p+f*b+_*A,r[8]=m*d+f*M+_*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,m=a*c-u*r,f=l*r-o*c,_=t*h+i*m+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=h*g,e[1]=(s*l-u*i)*g,e[2]=(a*i-s*o)*g,e[3]=m*g,e[4]=(u*t-s*c)*g,e[5]=(s*r-a*t)*g,e[6]=f*g,e[7]=(i*c-l*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new qe;function bp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Z0(){let n=Ka("canvas");return n.style.display="block",n}var of={};function Mo(n){n in of||(of[n]=!0,console.warn(n))}function $0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function J0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function K0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ct={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Mt&&(n.r=Ui(n.r),n.g=Ui(n.g),n.b=Ui(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Mt&&(n.r=br(n.r),n.g=br(n.g),n.b=br(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===rs?Sc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var af=[.64,.33,.3,.6,.15,.06],cf=[.2126,.7152,.0722],lf=[.3127,.329],uf=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[Vr]:{primaries:af,whitePoint:lf,transfer:Sc,toXYZ:uf,fromXYZ:hf,luminanceCoefficients:cf,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:af,whitePoint:lf,transfer:Mt,toXYZ:uf,fromXYZ:hf,luminanceCoefficients:cf,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}});var rr,Bu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{rr===void 0&&(rr=Ka("canvas")),rr.width=e.width,rr.height=e.height;let i=rr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=rr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ka("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ui(t[i]/255)*255):t[i]=Ui(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},j0=0,ja=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Fo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bl(s[o].image)):r.push(bl(s[o]))}else r=bl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function bl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Q0=0,Dn=class n extends cs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Us,s=Us,r=yn,o=Li,a=ti,c=Ni,l=n.DEFAULT_ANISOTROPY,u=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Fo(),this.name="",this.source=new ja(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==up)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ar:e.x=e.x-Math.floor(e.x);break;case Us:e.x=e.x<0?0:1;break;case uu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ar:e.y=e.y-Math.floor(e.y);break;case Us:e.y=e.y<0?0:1;break;case uu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=up;Dn.DEFAULT_ANISOTROPY=1;var bt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],m=c[1],f=c[5],_=c[9],g=c[2],p=c[6],d=c[10];if(Math.abs(u-m)<.01&&Math.abs(h-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+g)<.1&&Math.abs(_+p)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,M=(f+1)/2,I=(d+1)/2,A=(u+m)/4,R=(h+g)/4,C=(_+p)/4;return b>M&&b>I?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=A/i,r=R/i):M>I?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=C/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=R/r,s=C/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-_)*(p-_)+(h-g)*(h-g)+(m-u)*(m-u));return Math.abs(y)<.001&&(y=1),this.x=(p-_)/y,this.y=(h-g)/y,this.z=(m-u)/y,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zu=class extends cs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Dn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ja(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends zu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qa=class extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],m=r[o+0],f=r[o+1],_=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=m,e[t+1]=f,e[t+2]=_,e[t+3]=g;return}if(h!==g||c!==m||l!==f||u!==_){let p=1-a,d=c*m+l*f+u*_+h*g,y=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let I=Math.sqrt(b),A=Math.atan2(I,d*y);p=Math.sin(p*A)/I,a=Math.sin(a*A)/I}let M=a*y;if(c=c*p+m*M,l=l*p+f*M,u=u*p+_*M,h=h*p+g*M,p===1-a){let I=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=I,l*=I,u*=I,h*=I}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],m=r[o+1],f=r[o+2],_=r[o+3];return e[t]=a*_+u*h+c*f-l*m,e[t+1]=c*_+u*m+l*h-a*f,e[t+2]=l*_+u*f+a*m-c*h,e[t+3]=u*_-a*h-c*m-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),m=c(i/2),f=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=m*u*h+l*f*_,this._y=l*f*h-m*u*_,this._z=l*u*_+m*f*h,this._w=l*u*h-m*f*_;break;case"YXZ":this._x=m*u*h+l*f*_,this._y=l*f*h-m*u*_,this._z=l*u*_-m*f*h,this._w=l*u*h+m*f*_;break;case"ZXY":this._x=m*u*h-l*f*_,this._y=l*f*h+m*u*_,this._z=l*u*_+m*f*h,this._w=l*u*h-m*f*_;break;case"ZYX":this._x=m*u*h-l*f*_,this._y=l*f*h+m*u*_,this._z=l*u*_-m*f*h,this._w=l*u*h+m*f*_;break;case"YZX":this._x=m*u*h+l*f*_,this._y=l*f*h+m*u*_,this._z=l*u*_-m*f*h,this._w=l*u*h-m*f*_;break;case"XZY":this._x=m*u*h-l*f*_,this._y=l*f*h-m*u*_,this._z=l*u*_+m*f*h,this._w=l*u*h+m*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],m=i+a+h;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,m=Math.sin(t*u)/l;return this._w=o*h+this._w*m,this._x=i*h+this._x*m,this._y=s*h+this._y*m,this._z=r*h+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sl.copy(this).projectOnVector(e),this.sub(Sl)}reflect(e){return this.sub(Sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sl=new L,df=new pi,Oi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),xa.subVectors(this.max,fo),or.subVectors(e.a,fo),ar.subVectors(e.b,fo),cr.subVectors(e.c,fo),Qi.subVectors(ar,or),es.subVectors(cr,ar),Es.subVectors(or,cr);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-Es.z,Es.y,Qi.z,0,-Qi.x,es.z,0,-es.x,Es.z,0,-Es.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-Es.y,Es.x,0];return!El(t,or,ar,cr,xa)||(t=[1,0,0,0,1,0,0,0,1],!El(t,or,ar,cr,xa))?!1:(va.crossVectors(Qi,es),t=[va.x,va.y,va.z],El(t,or,ar,cr,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wi=[new L,new L,new L,new L,new L,new L,new L,new L],jn=new L,ga=new Oi,or=new L,ar=new L,cr=new L,Qi=new L,es=new L,Es=new L,fo=new L,xa=new L,va=new L,ws=new L;function El(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ws.fromArray(n,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=e.dot(ws),l=t.dot(ws),u=i.dot(ws);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var eg=new Oi,po=new L,wl=new L,Bi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):eg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(po,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(wl)),this.expandByPoint(po.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ti=new L,Tl=new L,_a=new L,ts=new L,Al=new L,ya=new L,Rl=new L,Ro=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Tl.copy(e).add(t).multiplyScalar(.5),_a.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(Tl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(_a),a=ts.dot(this.direction),c=-ts.dot(_a),l=ts.lengthSq(),u=Math.abs(1-o*o),h,m,f,_;if(u>0)if(h=o*c-a,m=o*a-c,_=r*u,h>=0)if(m>=-_)if(m<=_){let g=1/u;h*=g,m*=g,f=h*(h+o*m+2*a)+m*(o*h+m+2*c)+l}else m=r,h=Math.max(0,-(o*m+a)),f=-h*h+m*(m+2*c)+l;else m=-r,h=Math.max(0,-(o*m+a)),f=-h*h+m*(m+2*c)+l;else m<=-_?(h=Math.max(0,-(-o*r+a)),m=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+m*(m+2*c)+l):m<=_?(h=0,m=Math.min(Math.max(-r,-c),r),f=m*(m+2*c)+l):(h=Math.max(0,-(o*r+a)),m=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+m*(m+2*c)+l);else m=o>0?-r:r,h=Math.max(0,-(o*m+a)),f=-h*h+m*(m+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Tl).addScaledVector(_a,m),f}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return l>=0?(i=(e.min.x-m.x)*l,s=(e.max.x-m.x)*l):(i=(e.max.x-m.x)*l,s=(e.min.x-m.x)*l),u>=0?(r=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-m.z)*h,c=(e.max.z-m.z)*h):(a=(e.max.z-m.z)*h,c=(e.min.z-m.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,i,s,r){Al.subVectors(t,e),ya.subVectors(i,e),Rl.crossVectors(Al,ya);let o=this.direction.dot(Rl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,e);let c=a*this.direction.dot(ya.crossVectors(ts,ya));if(c<0)return null;let l=a*this.direction.dot(Al.cross(ts));if(l<0||c+l>o)return null;let u=-a*ts.dot(Rl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,m,f,_,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,m,f,_,g,p)}set(e,t,i,s,r,o,a,c,l,u,h,m,f,_,g,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=m,d[3]=f,d[7]=_,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/lr.setFromMatrixColumn(e,0).length(),r=1/lr.setFromMatrixColumn(e,1).length(),o=1/lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let m=o*u,f=o*h,_=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+_*l,t[5]=m-g*l,t[9]=-a*c,t[2]=g-m*l,t[6]=_+f*l,t[10]=o*c}else if(e.order==="YXZ"){let m=c*u,f=c*h,_=l*u,g=l*h;t[0]=m+g*a,t[4]=_*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-_,t[6]=g+m*a,t[10]=o*c}else if(e.order==="ZXY"){let m=c*u,f=c*h,_=l*u,g=l*h;t[0]=m-g*a,t[4]=-o*h,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*u,t[9]=g-m*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let m=o*u,f=o*h,_=a*u,g=a*h;t[0]=c*u,t[4]=_*l-f,t[8]=m*l+g,t[1]=c*h,t[5]=g*l+m,t[9]=f*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let m=o*c,f=o*l,_=a*c,g=a*l;t[0]=c*u,t[4]=g-m*h,t[8]=_*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+_,t[10]=m-g*h}else if(e.order==="XZY"){let m=o*c,f=o*l,_=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=m*h+g,t[5]=o*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=a*u,t[10]=g*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tg,e,ng)}lookAt(e,t,i){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),ns.crossVectors(i,In),ns.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ns.crossVectors(i,In)),ns.normalize(),Ma.crossVectors(In,ns),s[0]=ns.x,s[4]=Ma.x,s[8]=In.x,s[1]=ns.y,s[5]=Ma.y,s[9]=In.y,s[2]=ns.z,s[6]=Ma.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],m=i[9],f=i[13],_=i[2],g=i[6],p=i[10],d=i[14],y=i[3],b=i[7],M=i[11],I=i[15],A=s[0],R=s[4],C=s[8],E=s[12],S=s[1],D=s[5],k=s[9],v=s[13],U=s[2],W=s[6],H=s[10],K=s[14],B=s[3],ie=s[7],ue=s[11],_e=s[15];return r[0]=o*A+a*S+c*U+l*B,r[4]=o*R+a*D+c*W+l*ie,r[8]=o*C+a*k+c*H+l*ue,r[12]=o*E+a*v+c*K+l*_e,r[1]=u*A+h*S+m*U+f*B,r[5]=u*R+h*D+m*W+f*ie,r[9]=u*C+h*k+m*H+f*ue,r[13]=u*E+h*v+m*K+f*_e,r[2]=_*A+g*S+p*U+d*B,r[6]=_*R+g*D+p*W+d*ie,r[10]=_*C+g*k+p*H+d*ue,r[14]=_*E+g*v+p*K+d*_e,r[3]=y*A+b*S+M*U+I*B,r[7]=y*R+b*D+M*W+I*ie,r[11]=y*C+b*k+M*H+I*ue,r[15]=y*E+b*v+M*K+I*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],m=e[10],f=e[14],_=e[3],g=e[7],p=e[11],d=e[15];return _*(+r*c*h-s*l*h-r*a*m+i*l*m+s*a*f-i*c*f)+g*(+t*c*f-t*l*m+r*o*m-s*o*f+s*l*u-r*c*u)+p*(+t*l*h-t*a*f-r*o*h+i*o*f+r*a*u-i*l*u)+d*(-s*a*u-t*c*h+t*a*m+s*o*h-i*o*m+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],m=e[10],f=e[11],_=e[12],g=e[13],p=e[14],d=e[15],y=h*p*l-g*m*l+g*c*f-a*p*f-h*c*d+a*m*d,b=_*m*l-u*p*l-_*c*f+o*p*f+u*c*d-o*m*d,M=u*g*l-_*h*l+_*a*f-o*g*f-u*a*d+o*h*d,I=_*h*c-u*g*c-_*a*m+o*g*m+u*a*p-o*h*p,A=t*y+i*b+s*M+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=y*R,e[1]=(g*m*r-h*p*r-g*s*f+i*p*f+h*s*d-i*m*d)*R,e[2]=(a*p*r-g*c*r+g*s*l-i*p*l-a*s*d+i*c*d)*R,e[3]=(h*c*r-a*m*r-h*s*l+i*m*l+a*s*f-i*c*f)*R,e[4]=b*R,e[5]=(u*p*r-_*m*r+_*s*f-t*p*f-u*s*d+t*m*d)*R,e[6]=(_*c*r-o*p*r-_*s*l+t*p*l+o*s*d-t*c*d)*R,e[7]=(o*m*r-u*c*r+u*s*l-t*m*l-o*s*f+t*c*f)*R,e[8]=M*R,e[9]=(_*h*r-u*g*r-_*i*f+t*g*f+u*i*d-t*h*d)*R,e[10]=(o*g*r-_*a*r+_*i*l-t*g*l-o*i*d+t*a*d)*R,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*f-t*a*f)*R,e[12]=I*R,e[13]=(u*g*s-_*h*s+_*i*m-t*g*m-u*i*p+t*h*p)*R,e[14]=(_*a*s-o*g*s-_*i*c+t*g*c+o*i*p-t*a*p)*R,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*m+t*a*m)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,m=r*l,f=r*u,_=r*h,g=o*u,p=o*h,d=a*h,y=c*l,b=c*u,M=c*h,I=i.x,A=i.y,R=i.z;return s[0]=(1-(g+d))*I,s[1]=(f+M)*I,s[2]=(_-b)*I,s[3]=0,s[4]=(f-M)*A,s[5]=(1-(m+d))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(_+b)*R,s[9]=(p-y)*R,s[10]=(1-(m+g))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let l=1/r,u=1/o,h=1/a;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Di){let c=this.elements,l=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s),f,_;if(a===Di)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===$a)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Di){let c=this.elements,l=1/(t-e),u=1/(i-s),h=1/(o-r),m=(t+e)*l,f=(i+s)*u,_,g;if(a===Di)_=(o+r)*h,g=-2*h;else if(a===$a)_=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},lr=new L,Qn=new je,tg=new L(0,0,0),ng=new L(1,1,1),ns=new L,Ma=new L,In=new L,ff=new je,pf=new pi,mi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],m=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(cn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(cn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ff,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pf.setFromEuler(this),this.setFromQuaternion(pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var ec=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ig=0,mf=new L,ur=new pi,Ai=new je,ba=new L,mo=new L,sg=new L,rg=new pi,gf=new L(1,0,0),xf=new L(0,1,0),vf=new L(0,0,1),_f={type:"added"},og={type:"removed"},hr={type:"childadded",child:null},Cl={type:"childremoved",child:null},Zt=class n extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new mi,i=new pi,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new qe}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(gf,e)}rotateY(e){return this.rotateOnAxis(xf,e)}rotateZ(e){return this.rotateOnAxis(vf,e)}translateOnAxis(e,t){return mf.copy(e).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gf,e)}translateY(e){return this.translateOnAxis(xf,e)}translateZ(e){return this.translateOnAxis(vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ba.copy(e):ba.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(mo,ba,this.up):Ai.lookAt(ba,mo,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Ai),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_f),hr.child=e,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(og),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_f),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,sg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),m=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Zt.DEFAULT_UP=new L(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new L,Ri=new L,Il=new L,Ci=new L,dr=new L,fr=new L,yf=new L,Pl=new L,Ll=new L,Dl=new L,Ul=new bt,Nl=new bt,Fl=new bt,Ls=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ei.subVectors(s,t),Ri.subVectors(i,t),Il.subVectors(e,t);let o=ei.dot(ei),a=ei.dot(Ri),c=ei.dot(Il),l=Ri.dot(Ri),u=Ri.dot(Il),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let m=1/h,f=(l*c-a*u)*m,_=(o*u-a*c)*m;return r.set(1-f-_,_,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(o,Ci.y),c.addScaledVector(a,Ci.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ul.setScalar(0),Nl.setScalar(0),Fl.setScalar(0),Ul.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,i),Fl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ul,r.x),o.addScaledVector(Nl,r.y),o.addScaledVector(Fl,r.z),o}static isFrontFacing(e,t,i,s){return ei.subVectors(i,t),Ri.subVectors(e,t),ei.cross(Ri).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ei.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,i),fr.subVectors(r,i),Pl.subVectors(e,i);let c=dr.dot(Pl),l=fr.dot(Pl);if(c<=0&&l<=0)return t.copy(i);Ll.subVectors(e,s);let u=dr.dot(Ll),h=fr.dot(Ll);if(u>=0&&h<=u)return t.copy(s);let m=c*h-u*l;if(m<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(dr,o);Dl.subVectors(e,r);let f=dr.dot(Dl),_=fr.dot(Dl);if(_>=0&&f<=_)return t.copy(r);let g=f*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(i).addScaledVector(fr,a);let p=u*_-f*h;if(p<=0&&h-u>=0&&f-_>=0)return yf.subVectors(r,s),a=(h-u)/(h-u+(f-_)),t.copy(s).addScaledVector(yf,a);let d=1/(p+g+m);return o=g*d,a=m*d,t.copy(i).addScaledVector(dr,o).addScaledVector(fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Ol(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Y0(e,1),t=cn(t,0,1),i=cn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ol(o,r,e+1/3),this.g=Ol(o,r,e),this.b=Ol(o,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=kn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){let i=Sp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return ct.fromWorkingColorSpace(pn.copy(this),e),Math.round(cn(pn.r*255,0,255))*65536+Math.round(cn(pn.g*255,0,255))*256+Math.round(cn(pn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(pn.copy(this),t);let i=pn.r,s=pn.g,r=pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=kn){ct.fromWorkingColorSpace(pn.copy(this),e);let t=pn.r,i=pn.g,s=pn.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Sa);let i=yl(is.h,Sa.h,t),s=yl(is.s,Sa.s,t),r=yl(is.l,Sa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new ve;ve.NAMES=Sp;var ag=0,zi=class extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Fo(),this.name="",this.blending=yr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=eu,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(i.blending=this.blending),this.side!==as&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ql&&(i.blendSrc=this.blendSrc),this.blendDst!==eu&&(i.blendDst=this.blendDst),this.blendEquation!==Ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},hn=class extends zi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=lp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jt=new L,Ea=new he,Ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sf,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ho(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=En(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ho(t,this.array)),t}setX(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ho(t,this.array)),t}setY(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ho(t,this.array)),t}setZ(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ho(t,this.array)),t}setW(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),i=En(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),i=En(i,this.array),s=En(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),i=En(i,this.array),s=En(s,this.array),r=En(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sf&&(e.usage=this.usage),e}};var tc=class extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var nc=class extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Be=class extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},cg=0,zn=new je,Bl=new Zt,pr=new L,Pn=new Oi,go=new Oi,sn=new L,ht=class n extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bp(e)?nc:tc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return Bl.lookAt(e),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];go.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Pn.min,go.min),Pn.expandByPoint(sn),sn.addVectors(Pn.max,go.max),Pn.expandByPoint(sn)):(Pn.expandByPoint(go.min),Pn.expandByPoint(go.max))}Pn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)sn.fromBufferAttribute(a,l),c&&(pr.fromBufferAttribute(e,l),sn.add(pr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new L,c[C]=new L;let l=new L,u=new L,h=new L,m=new he,f=new he,_=new he,g=new L,p=new L;function d(C,E,S){l.fromBufferAttribute(i,C),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,S),m.fromBufferAttribute(r,C),f.fromBufferAttribute(r,E),_.fromBufferAttribute(r,S),u.sub(l),h.sub(l),f.sub(m),_.sub(m);let D=1/(f.x*_.y-_.x*f.y);isFinite(D)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(D),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(D),a[C].add(g),a[E].add(g),a[S].add(g),c[C].add(p),c[E].add(p),c[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,E=y.length;C<E;++C){let S=y[C],D=S.start,k=S.count;for(let v=D,U=D+k;v<U;v+=3)d(e.getX(v+0),e.getX(v+1),e.getX(v+2))}let b=new L,M=new L,I=new L,A=new L;function R(C){I.fromBufferAttribute(s,C),A.copy(I);let E=a[C];b.copy(E),b.sub(I.multiplyScalar(I.dot(E))).normalize(),M.crossVectors(A,E);let D=M.dot(c[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,D)}for(let C=0,E=y.length;C<E;++C){let S=y[C],D=S.start,k=S.count;for(let v=D,U=D+k;v<U;v+=3)R(e.getX(v+0)),R(e.getX(v+1)),R(e.getX(v+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,f=i.count;m<f;m++)i.setXYZ(m,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let m=0,f=e.count;m<f;m+=3){let _=e.getX(m+0),g=e.getX(m+1),p=e.getX(m+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let m=0,f=t.count;m<f;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,m=new l.constructor(c.length*u),f=0,_=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*u;for(let d=0;d<u;d++)m[_++]=l[f++]}return new Ut(m,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let m=l[u],f=e(m,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,m=l.length;h<m;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let m=0,f=h.length;m<f;m++)u.push(h[m].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mf=new je,Ts=new Ro,wa=new Bi,bf=new L,Ta=new L,Aa=new L,Ra=new L,zl=new L,Ca=new L,Sf=new L,Ia=new L,Ce=class extends Zt{constructor(e=new ht,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(zl.fromBufferAttribute(h,e),o?Ca.addScaledVector(zl,u):Ca.addScaledVector(zl.sub(t),u))}t.add(Ca)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(wa.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(wa,bf)===null||Ts.origin.distanceToSquared(bf)>(e.far-e.near)**2))&&(Mf.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(Mf),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,m=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=m.length;_<g;_++){let p=m[_],d=o[p.materialIndex],y=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,I=b;M<I;M+=3){let A=a.getX(M),R=a.getX(M+1),C=a.getX(M+2);s=Pa(this,d,e,i,l,u,h,A,R,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let p=_,d=g;p<d;p+=3){let y=a.getX(p),b=a.getX(p+1),M=a.getX(p+2);s=Pa(this,o,e,i,l,u,h,y,b,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=m.length;_<g;_++){let p=m[_],d=o[p.materialIndex],y=Math.max(p.start,f.start),b=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,I=b;M<I;M+=3){let A=M,R=M+1,C=M+2;s=Pa(this,d,e,i,l,u,h,A,R,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let p=_,d=g;p<d;p+=3){let y=p,b=p+1,M=p+2;s=Pa(this,o,e,i,l,u,h,y,b,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function lg(n,e,t,i,s,r,o,a){let c;if(e.side===un?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===as,a),c===null)return null;Ia.copy(a),Ia.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ia);return l<t.near||l>t.far?null:{distance:l,point:Ia.clone(),object:n}}function Pa(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Ta),n.getVertexPosition(c,Aa),n.getVertexPosition(l,Ra);let u=lg(n,e,t,i,Ta,Aa,Ra,Sf);if(u){let h=new L;Ls.getBarycoord(Sf,Ta,Aa,Ra,h),s&&(u.uv=Ls.getInterpolatedAttribute(s,a,c,l,h,new he)),r&&(u.uv1=Ls.getInterpolatedAttribute(r,a,c,l,h,new he)),o&&(u.normal=Ls.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new L,materialIndex:0};Ls.getNormal(Ta,Aa,Ra,m.normal),u.face=m,u.barycoord=h}return u}var gn=class n extends ht{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],m=0,f=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(h,2));function _(g,p,d,y,b,M,I,A,R,C,E){let S=M/R,D=I/C,k=M/2,v=I/2,U=A/2,W=R+1,H=C+1,K=0,B=0,ie=new L;for(let ue=0;ue<H;ue++){let _e=ue*D-v;for(let ke=0;ke<W;ke++){let _t=ke*S-k;ie[g]=_t*y,ie[p]=_e*b,ie[d]=U,l.push(ie.x,ie.y,ie.z),ie[g]=0,ie[p]=0,ie[d]=A>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(ke/R),h.push(1-ue/C),K+=1}}for(let ue=0;ue<C;ue++)for(let _e=0;_e<R;_e++){let ke=m+_e+W*ue,_t=m+_e+W*(ue+1),$=m+(_e+1)+W*(ue+1),se=m+(_e+1)+W*ue;c.push(ke,_t,se),c.push(_t,$,se),B+=6}a.addGroup(f,B,E),f+=B,m+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ir(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function _n(n){let e={};for(let t=0;t<n.length;t++){let i=Ir(n[t]);for(let s in i)e[s]=i[s]}return e}function ug(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ep(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var hg={clone:Ir,merge:_n},dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends zi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=ug(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ic=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new L,Ef=new he,wf=new he,ln=class extends ic{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_l*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(_l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,Ef,wf),t.subVectors(wf,Ef)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_l*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,ku=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new ln(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new ln(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new ln(mr,gr,e,t);a.layers=this.layers,this.add(a);let c=new ln(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new ln(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,m,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},sc=class extends Dn{constructor(e,t,i,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:wr,super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hu=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new sc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:os});r.uniforms.tEquirect.value=t;let o=new Ce(s,r),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=yn),new ku(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},kl=new L,pg=new L,mg=new qe,Pi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=kl.subVectors(i,t).cross(pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(kl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||mg.getNormalMatrix(e),s=this.coplanarPoint(kl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new Bi,La=new L,Co=class{constructor(e=new Pi,t=new Pi,i=new Pi,s=new Pi,r=new Pi,o=new Pi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],m=s[7],f=s[8],_=s[9],g=s[10],p=s[11],d=s[12],y=s[13],b=s[14],M=s[15];if(i[0].setComponents(c-r,m-l,p-f,M-d).normalize(),i[1].setComponents(c+r,m+l,p+f,M+d).normalize(),i[2].setComponents(c+o,m+u,p+_,M+y).normalize(),i[3].setComponents(c-o,m-u,p-_,M-y).normalize(),i[4].setComponents(c-a,m-h,p-g,M-b).normalize(),t===Di)i[5].setComponents(c+a,m+h,p+g,M+b).normalize();else if(t===$a)i[5].setComponents(a,h,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(La.x=s.normal.x>0?e.max.x:e.min.x,La.y=s.normal.y>0?e.max.y:e.min.y,La.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function gg(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,_)=>f.start-_.start);let m=0;for(let f=1;f<h.length;f++){let _=h[m],g=h[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++m,h[m]=g)}h.length=m+1;for(let f=0,_=h.length;f<_;f++){let g=h[f];n.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Pr=class n extends ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,m=t/c,f=[],_=[],g=[],p=[];for(let d=0;d<u;d++){let y=d*m-o;for(let b=0;b<l;b++){let M=b*h-r;_.push(M,-y,0),g.push(0,0,1),p.push(b/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let b=y+l*d,M=y+l*(d+1),I=y+1+l*(d+1),A=y+1+l*d;f.push(b,M,A),f.push(M,I,A)}this.setIndex(f),this.setAttribute("position",new Be(_,3)),this.setAttribute("normal",new Be(g,3)),this.setAttribute("uv",new Be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vg=`#ifdef USE_ALPHAHASH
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
#endif`,_g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sg=`#ifdef USE_AOMAP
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
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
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
#endif`,Tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ig=`#ifdef USE_IRIDESCENCE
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
#endif`,Pg=`#ifdef USE_BUMPMAP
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kg=`#define PI 3.141592653589793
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
} // validated`,Hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vg=`vec3 transformedNormal = objectNormal;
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
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$g=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sx=`#ifdef USE_GRADIENTMAP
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
}`,rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cx=`uniform bool receiveShadow;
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
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,px=`PhysicalMaterial material;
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
#endif`,mx=`struct PhysicalMaterial {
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
}`,gx=`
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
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
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_x=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tx=`#if defined( USE_POINTS_UV )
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
#endif`,Ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ix=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`#ifdef USE_MORPHTARGETS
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
#endif`,Dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zx=`#ifdef USE_NORMALMAP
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
#endif`,kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t1=`float getShadowMask() {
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
}`,n1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i1=`#ifdef USE_SKINNING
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
#endif`,s1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,o1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x1=`uniform sampler2D t2D;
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`#include <common>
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
}`,S1=`#if DEPTH_PACKING == 3200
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
}`,E1=`#define DISTANCE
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
}`,w1=`#define DISTANCE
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`uniform float scale;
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
}`,C1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,P1=`uniform vec3 diffuse;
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
}`,L1=`#define LAMBERT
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
}`,D1=`#define LAMBERT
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
}`,U1=`#define MATCAP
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
}`,N1=`#define MATCAP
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
}`,F1=`#define NORMAL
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
}`,O1=`#define NORMAL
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
}`,B1=`#define PHONG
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
}`,z1=`#define PHONG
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
}`,k1=`#define STANDARD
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
}`,H1=`#define STANDARD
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
}`,V1=`#define TOON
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
}`,G1=`#define TOON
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
}`,W1=`uniform float size;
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,Y1=`uniform vec3 color;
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
}`,Z1=`uniform float rotation;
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
}`,$1=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:xg,alphahash_pars_fragment:vg,alphamap_fragment:_g,alphamap_pars_fragment:yg,alphatest_fragment:Mg,alphatest_pars_fragment:bg,aomap_fragment:Sg,aomap_pars_fragment:Eg,batching_pars_vertex:wg,batching_vertex:Tg,begin_vertex:Ag,beginnormal_vertex:Rg,bsdfs:Cg,iridescence_fragment:Ig,bumpmap_pars_fragment:Pg,clipping_planes_fragment:Lg,clipping_planes_pars_fragment:Dg,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Ng,color_fragment:Fg,color_pars_fragment:Og,color_pars_vertex:Bg,color_vertex:zg,common:kg,cube_uv_reflection_fragment:Hg,defaultnormal_vertex:Vg,displacementmap_pars_vertex:Gg,displacementmap_vertex:Wg,emissivemap_fragment:Xg,emissivemap_pars_fragment:qg,colorspace_fragment:Yg,colorspace_pars_fragment:Zg,envmap_fragment:$g,envmap_common_pars_fragment:Jg,envmap_pars_fragment:Kg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:lx,envmap_vertex:Qg,fog_vertex:ex,fog_pars_vertex:tx,fog_fragment:nx,fog_pars_fragment:ix,gradientmap_pars_fragment:sx,lightmap_pars_fragment:rx,lights_lambert_fragment:ox,lights_lambert_pars_fragment:ax,lights_pars_begin:cx,lights_toon_fragment:ux,lights_toon_pars_fragment:hx,lights_phong_fragment:dx,lights_phong_pars_fragment:fx,lights_physical_fragment:px,lights_physical_pars_fragment:mx,lights_fragment_begin:gx,lights_fragment_maps:xx,lights_fragment_end:vx,logdepthbuf_fragment:_x,logdepthbuf_pars_fragment:yx,logdepthbuf_pars_vertex:Mx,logdepthbuf_vertex:bx,map_fragment:Sx,map_pars_fragment:Ex,map_particle_fragment:wx,map_particle_pars_fragment:Tx,metalnessmap_fragment:Ax,metalnessmap_pars_fragment:Rx,morphinstance_vertex:Cx,morphcolor_vertex:Ix,morphnormal_vertex:Px,morphtarget_pars_vertex:Lx,morphtarget_vertex:Dx,normal_fragment_begin:Ux,normal_fragment_maps:Nx,normal_pars_fragment:Fx,normal_pars_vertex:Ox,normal_vertex:Bx,normalmap_pars_fragment:zx,clearcoat_normal_fragment_begin:kx,clearcoat_normal_fragment_maps:Hx,clearcoat_pars_fragment:Vx,iridescence_pars_fragment:Gx,opaque_fragment:Wx,packing:Xx,premultiplied_alpha_fragment:qx,project_vertex:Yx,dithering_fragment:Zx,dithering_pars_fragment:$x,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:Kx,shadowmap_pars_fragment:jx,shadowmap_pars_vertex:Qx,shadowmap_vertex:e1,shadowmask_pars_fragment:t1,skinbase_vertex:n1,skinning_pars_vertex:i1,skinning_vertex:s1,skinnormal_vertex:r1,specularmap_fragment:o1,specularmap_pars_fragment:a1,tonemapping_fragment:c1,tonemapping_pars_fragment:l1,transmission_fragment:u1,transmission_pars_fragment:h1,uv_pars_fragment:d1,uv_pars_vertex:f1,uv_vertex:p1,worldpos_vertex:m1,background_vert:g1,background_frag:x1,backgroundCube_vert:v1,backgroundCube_frag:_1,cube_vert:y1,cube_frag:M1,depth_vert:b1,depth_frag:S1,distanceRGBA_vert:E1,distanceRGBA_frag:w1,equirect_vert:T1,equirect_frag:A1,linedashed_vert:R1,linedashed_frag:C1,meshbasic_vert:I1,meshbasic_frag:P1,meshlambert_vert:L1,meshlambert_frag:D1,meshmatcap_vert:U1,meshmatcap_frag:N1,meshnormal_vert:F1,meshnormal_frag:O1,meshphong_vert:B1,meshphong_frag:z1,meshphysical_vert:k1,meshphysical_frag:H1,meshtoon_vert:V1,meshtoon_frag:G1,points_vert:W1,points_frag:X1,shadow_vert:q1,shadow_frag:Y1,sprite_vert:Z1,sprite_frag:$1},ce={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},hi={basic:{uniforms:_n([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:_n([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ve(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:_n([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:_n([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:_n([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new ve(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:_n([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:_n([ce.points,ce.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:_n([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:_n([ce.common,ce.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:_n([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:_n([ce.sprite,ce.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:_n([ce.common,ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:_n([ce.lights,ce.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};hi.physical={uniforms:_n([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Da={r:0,b:0,g:0},Rs=new mi,J1=new je;function K1(n,e,t,i,s,r,o){let a=new ve(0),c=r===!0?0:1,l,u,h=null,m=0,f=null;function _(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function g(y){let b=!1,M=_(y);M===null?d(a,c):M&&M.isColor&&(d(M,1),b=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,b){let M=_(b);M&&(M.isCubeTexture||M.mapping===bc)?(u===void 0&&(u=new Ce(new gn(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Ir(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Rs.copy(b.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(J1.makeRotationFromEuler(Rs)),u.material.toneMapped=ct.getTransfer(M.colorSpace)!==Mt,(h!==M||m!==M.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,m=M.version,f=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ce(new Pr(2,2),new Wt({name:"BackgroundMaterial",uniforms:Ir(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ct.getTransfer(M.colorSpace)!==Mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||m!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,m=M.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,b){y.getRGB(Da,Ep(n)),i.buffers.color.setClear(Da.r,Da.g,Da.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),c=b,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:g,addToRenderList:p}}function j1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(S,D,k,v,U){let W=!1,H=h(v,k,D);r!==H&&(r=H,l(r.object)),W=f(S,v,k,U),W&&_(S,v,k,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(S,D,k,v),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,D,k){let v=k.wireframe===!0,U=i[S.id];U===void 0&&(U={},i[S.id]=U);let W=U[D.id];W===void 0&&(W={},U[D.id]=W);let H=W[v];return H===void 0&&(H=m(c()),W[v]=H),H}function m(S){let D=[],k=[],v=[];for(let U=0;U<t;U++)D[U]=0,k[U]=0,v[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:v,object:S,attributes:{},index:null}}function f(S,D,k,v){let U=r.attributes,W=D.attributes,H=0,K=k.getAttributes();for(let B in K)if(K[B].location>=0){let ue=U[B],_e=W[B];if(_e===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(_e=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(_e=S.instanceColor)),ue===void 0||ue.attribute!==_e||_e&&ue.data!==_e.data)return!0;H++}return r.attributesNum!==H||r.index!==v}function _(S,D,k,v){let U={},W=D.attributes,H=0,K=k.getAttributes();for(let B in K)if(K[B].location>=0){let ue=W[B];ue===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor));let _e={};_e.attribute=ue,ue&&ue.data&&(_e.data=ue.data),U[B]=_e,H++}r.attributes=U,r.attributesNum=H,r.index=v}function g(){let S=r.newAttributes;for(let D=0,k=S.length;D<k;D++)S[D]=0}function p(S){d(S,0)}function d(S,D){let k=r.newAttributes,v=r.enabledAttributes,U=r.attributeDivisors;k[S]=1,v[S]===0&&(n.enableVertexAttribArray(S),v[S]=1),U[S]!==D&&(n.vertexAttribDivisor(S,D),U[S]=D)}function y(){let S=r.newAttributes,D=r.enabledAttributes;for(let k=0,v=D.length;k<v;k++)D[k]!==S[k]&&(n.disableVertexAttribArray(k),D[k]=0)}function b(S,D,k,v,U,W,H){H===!0?n.vertexAttribIPointer(S,D,k,U,W):n.vertexAttribPointer(S,D,k,v,U,W)}function M(S,D,k,v){g();let U=v.attributes,W=k.getAttributes(),H=D.defaultAttributeValues;for(let K in W){let B=W[K];if(B.location>=0){let ie=U[K];if(ie===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor)),ie!==void 0){let ue=ie.normalized,_e=ie.itemSize,ke=e.get(ie);if(ke===void 0)continue;let _t=ke.buffer,$=ke.type,se=ke.bytesPerElement,we=$===n.INT||$===n.UNSIGNED_INT||ie.gpuType===Sh;if(ie.isInterleavedBufferAttribute){let fe=ie.data,Oe=fe.stride,Ve=ie.offset;if(fe.isInstancedInterleavedBuffer){for(let Ke=0;Ke<B.locationSize;Ke++)d(B.location+Ke,fe.meshPerAttribute);S.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ke=0;Ke<B.locationSize;Ke++)p(B.location+Ke);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let Ke=0;Ke<B.locationSize;Ke++)b(B.location+Ke,_e/B.locationSize,$,ue,Oe*se,(Ve+_e/B.locationSize*Ke)*se,we)}else{if(ie.isInstancedBufferAttribute){for(let fe=0;fe<B.locationSize;fe++)d(B.location+fe,ie.meshPerAttribute);S.isInstancedMesh!==!0&&v._maxInstanceCount===void 0&&(v._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let fe=0;fe<B.locationSize;fe++)p(B.location+fe);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let fe=0;fe<B.locationSize;fe++)b(B.location+fe,_e/B.locationSize,$,ue,_e*se,_e/B.locationSize*fe*se,we)}}else if(H!==void 0){let ue=H[K];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(B.location,ue);break;case 3:n.vertexAttrib3fv(B.location,ue);break;case 4:n.vertexAttrib4fv(B.location,ue);break;default:n.vertexAttrib1fv(B.location,ue)}}}}y()}function I(){C();for(let S in i){let D=i[S];for(let k in D){let v=D[k];for(let U in v)u(v[U].object),delete v[U];delete D[k]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let D=i[S.id];for(let k in D){let v=D[k];for(let U in v)u(v[U].object),delete v[U];delete D[k]}delete i[S.id]}function R(S){for(let D in i){let k=i[D];if(k[S.id]===void 0)continue;let v=k[S.id];for(let U in v)u(v[U].object),delete v[U];delete k[S.id]}}function C(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function Q1(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let f=0;for(let _=0;_<h;_++)f+=u[_];t.update(f,i,1)}function c(l,u,h,m){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<l.length;_++)o(l[_],u[_],m[_]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,m,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*m[g];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ev(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ti&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===zs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ni&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==di&&!C)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=_>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:m,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:I,maxSamples:A}}function tv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Pi,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){let f=h.length!==0||m||i!==0||s;return s=m,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,m){t=u(h,m,0)},this.setState=function(h,m,f){let _=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!s||_===null||_.length===0||r&&!p)r?u(null):l();else{let y=r?0:i,b=y*4,M=d.clippingState||null;c.value=M,M=u(_,m,b,f);for(let I=0;I!==b;++I)M[I]=t[I];d.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,m,f,_){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=c.value,_!==!0||p===null){let d=f+g*4,y=m.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let b=0,M=f;b!==g;++b,M+=4)o.copy(h[b]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function nv(n){let e=new WeakMap;function t(o,a){return a===cu?o.mapping=wr:a===lu&&(o.mapping=Tr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===cu||a===lu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Hu(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Lr=class extends ic{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_r=4,Tf=[.125,.215,.35,.446,.526,.582],Ds=20,Hl=new Lr,Af=new ve,Vl=null,Gl=0,Wl=0,Xl=!1,Is=(1+Math.sqrt(5))/2,xr=1/Is,Rf=[new L(-Is,xr,0),new L(Is,xr,0),new L(-xr,0,Is),new L(xr,0,Is),new L(0,Is,-xr),new L(0,Is,xr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Ns=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vl,Gl,Wl),this._renderer.xr.enabled=Xl,e.scissorTest=!1,Ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===Tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:zs,format:ti,colorSpace:Vr,depthBuffer:!1},s=Cf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iv(r)),this._blurMaterial=sv(r,e,t)}return s}_compileMaterial(e){let t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,Hl)}_sceneToCubeUV(e,t,i,s){let a=new ln(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,m=u.toneMapping;u.getClearColor(Af),u.toneMapping=fi,u.autoClear=!1;let f=new hn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),_=new Ce(new gn,f),g=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,g=!0):(f.color.copy(Af),g=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):y===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let b=this._cubeSize;Ua(s,y*b,d>2?b:0,b,b),u.setRenderTarget(s),g&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=m,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===wr||e.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ua(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Hl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rf[(s-r-1)%Rf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ce(this._lodPlanes[s],l),m=l.uniforms,f=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ds-1),g=r/_,p=isFinite(r)?1+Math.floor(u*g):Ds;p>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ds}`);let d=[],y=0;for(let R=0;R<Ds;++R){let C=R/g,E=Math.exp(-C*C/2);d.push(E),R===0?y+=E:R<p&&(y+=2*E)}for(let R=0;R<d.length;R++)d[R]=d[R]/y;m.envMap.value=e.texture,m.samples.value=p,m.weights.value=d,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:b}=this;m.dTheta.value=_,m.mipInt.value=b-i;let M=this._sizeLods[s],I=3*M*(s>b-_r?s-b+_r:0),A=4*(this._cubeSize-M);Ua(t,I,A,3*M,2*M),c.setRenderTarget(t),c.render(h,Hl)}};function iv(n){let e=[],t=[],i=[],s=n,r=n-_r+1+Tf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-_r?c=Tf[o-n+_r-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,m=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,_=6,g=3,p=2,d=1,y=new Float32Array(g*_*f),b=new Float32Array(p*_*f),M=new Float32Array(d*_*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,C=A>2?0:-1,E=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];y.set(E,g*_*A),b.set(m,p*_*A);let S=[A,A,A,A,A,A];M.set(S,d*_*A)}let I=new ht;I.setAttribute("position",new Ut(y,g)),I.setAttribute("uv",new Ut(b,p)),I.setAttribute("faceIndex",new Ut(M,d)),e.push(I),s>_r&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Cf(n,e,t){let i=new mn(n,e,t);return i.texture.mapping=bc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ua(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function sv(n,e,t){let i=new Float32Array(Ds),s=new L(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function If(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Pf(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function Ih(){return`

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
	`}function rv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===cu||c===lu,u=c===wr||c===Tr;if(l||u){let h=e.get(a),m=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new Ns(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Ns(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ov(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Mo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function av(n,e,t,i){let s={},r=new WeakMap;function o(h){let m=h.target;m.index!==null&&e.remove(m.index);for(let _ in m.attributes)e.remove(m.attributes[_]);for(let _ in m.morphAttributes){let g=m.morphAttributes[_];for(let p=0,d=g.length;p<d;p++)e.remove(g[p])}m.removeEventListener("dispose",o),delete s[m.id];let f=r.get(m);f&&(e.remove(f),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(h,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function c(h){let m=h.attributes;for(let _ in m)e.update(m[_],n.ARRAY_BUFFER);let f=h.morphAttributes;for(let _ in f){let g=f[_];for(let p=0,d=g.length;p<d;p++)e.update(g[p],n.ARRAY_BUFFER)}}function l(h){let m=[],f=h.index,_=h.attributes.position,g=0;if(f!==null){let y=f.array;g=f.version;for(let b=0,M=y.length;b<M;b+=3){let I=y[b+0],A=y[b+1],R=y[b+2];m.push(I,A,A,R,R,I)}}else if(_!==void 0){let y=_.array;g=_.version;for(let b=0,M=y.length/3-1;b<M;b+=3){let I=b+0,A=b+1,R=b+2;m.push(I,A,A,R,R,I)}}else return;let p=new(bp(m)?nc:tc)(m,1);p.version=g;let d=r.get(h);d&&e.remove(d),r.set(h,p)}function u(h){let m=r.get(h);if(m){let f=h.index;f!==null&&m.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function cv(n,e,t){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,f){n.drawElements(i,f,r,m*o),t.update(f,i,1)}function l(m,f,_){_!==0&&(n.drawElementsInstanced(i,f,r,m*o,_),t.update(f,i,_))}function u(m,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,m,0,_);let p=0;for(let d=0;d<_;d++)p+=f[d];t.update(p,i,1)}function h(m,f,_,g){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<m.length;d++)l(m[d]/o,f[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,m,0,g,0,_);let d=0;for(let y=0;y<_;y++)d+=f[y]*g[y];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function lv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function uv(n,e,t){let i=new WeakMap,s=new bt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,m=i.get(a);if(m===void 0||m.count!==h){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};m!==void 0&&m.texture.dispose();let f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;f===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let M=a.attributes.position.count*b,I=1;M>e.maxTextureSize&&(I=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*I*4*h),R=new Qa(A,M,I,h);R.type=di,R.needsUpdate=!0;let C=b*4;for(let S=0;S<h;S++){let D=p[S],k=d[S],v=y[S],U=M*I*4*S;for(let W=0;W<D.count;W++){let H=W*C;f===!0&&(s.fromBufferAttribute(D,W),A[U+H+0]=s.x,A[U+H+1]=s.y,A[U+H+2]=s.z,A[U+H+3]=0),_===!0&&(s.fromBufferAttribute(k,W),A[U+H+4]=s.x,A[U+H+5]=s.y,A[U+H+6]=s.z,A[U+H+7]=0),g===!0&&(s.fromBufferAttribute(v,W),A[U+H+8]=s.x,A[U+H+9]=s.y,A[U+H+10]=s.z,A[U+H+11]=v.itemSize===4?s.w:1)}}m={count:h,texture:R,size:new he(M,I)},i.set(a,m),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let _=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function hv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Dr=class extends Dn{constructor(e,t,i,s,r,o,a,c,l,u=Mr){if(u!==Mr&&u!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Mr&&(i=Fi),i===void 0&&u===Cr&&(i=Rr),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ln,this.minFilter=c!==void 0?c:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Tp=new Dn,Lf=new Dr(1,1),Ap=new Qa,Rp=new Ao,Cp=new sc,Df=[],Uf=[],Nf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function Gr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ec(n,e){let t=Uf[e];t===void 0&&(t=new Int32Array(e),Uf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function dv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function gv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Of.set(i),n.uniformMatrix2fv(this.addr,!1,Of),en(t,i)}}function xv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Ff.set(i),n.uniformMatrix3fv(this.addr,!1,Ff),en(t,i)}}function vv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Nf.set(i),n.uniformMatrix4fv(this.addr,!1,Nf),en(t,i)}}function _v(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function Sv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function Tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function Av(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Lf.compareFunction=Mp,r=Lf):r=Tp,t.setTexture2D(e||r,s)}function Rv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Rp,s)}function Cv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Cp,s)}function Iv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ap,s)}function Pv(n){switch(n){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return vv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return Mv;case 35669:case 35673:return bv;case 5125:return Sv;case 36294:return Ev;case 36295:return wv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Iv}}function Lv(n,e){n.uniform1fv(this.addr,e)}function Dv(n,e){let t=Gr(e,this.size,2);n.uniform2fv(this.addr,t)}function Uv(n,e){let t=Gr(e,this.size,3);n.uniform3fv(this.addr,t)}function Nv(n,e){let t=Gr(e,this.size,4);n.uniform4fv(this.addr,t)}function Fv(n,e){let t=Gr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ov(n,e){let t=Gr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Bv(n,e){let t=Gr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function zv(n,e){n.uniform1iv(this.addr,e)}function kv(n,e){n.uniform2iv(this.addr,e)}function Hv(n,e){n.uniform3iv(this.addr,e)}function Vv(n,e){n.uniform4iv(this.addr,e)}function Gv(n,e){n.uniform1uiv(this.addr,e)}function Wv(n,e){n.uniform2uiv(this.addr,e)}function Xv(n,e){n.uniform3uiv(this.addr,e)}function qv(n,e){n.uniform4uiv(this.addr,e)}function Yv(n,e,t){let i=this.cache,s=e.length,r=Ec(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Tp,r[o])}function Zv(n,e,t){let i=this.cache,s=e.length,r=Ec(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rp,r[o])}function $v(n,e,t){let i=this.cache,s=e.length,r=Ec(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Cp,r[o])}function Jv(n,e,t){let i=this.cache,s=e.length,r=Ec(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ap,r[o])}function Kv(n){switch(n){case 5126:return Lv;case 35664:return Dv;case 35665:return Uv;case 35666:return Nv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return zv;case 35667:case 35671:return kv;case 35668:case 35672:return Hv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Jv}}var Vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Pv(t.type)}},Gu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kv(t.type)}},Wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ql=/(\w+)(\])?(\[|\.)?/g;function Bf(n,e){n.seq.push(e),n.map[e.id]=e}function jv(n,e,t){let i=n.name,s=i.length;for(ql.lastIndex=0;;){let r=ql.exec(i),o=ql.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Bf(t,l===void 0?new Vu(a,n,e):new Gu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Wu(a),Bf(t,h)),t=h}}}var Sr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);jv(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function zf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Qv=37297,e_=0;function t_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var kf=new qe;function n_(n){ct._getMatrix(kf,ct.workingColorSpace,n);let e=`mat3( ${kf.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Sc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+t_(n.getShaderSource(e),o)}else return s}function i_(n,e){let t=n_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function s_(n,e){let t;switch(e){case C0:t="Linear";break;case I0:t="Reinhard";break;case P0:t="Cineon";break;case L0:t="ACESFilmic";break;case U0:t="AgX";break;case N0:t="Neutral";break;case D0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Na=new L;function r_(){ct.getLuminanceCoefficients(Na);let n=Na.x.toFixed(4),e=Na.y.toFixed(4),t=Na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function a_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function c_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function bo(n){return n!==""}function Vf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(n){return n.replace(l_,h_)}var u_=new Map;function h_(n,e){let t=$e[e];if(t===void 0){let i=u_.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Xu(t)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(n){return n.replace(d_,f_)}function f_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function p_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===cp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===bh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function m_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case wr:case Tr:e="ENVMAP_TYPE_CUBE";break;case bc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function g_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Tr&&(e="ENVMAP_MODE_REFRACTION"),e}function x_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case lp:e="ENVMAP_BLENDING_MULTIPLY";break;case A0:e="ENVMAP_BLENDING_MIX";break;case R0:e="ENVMAP_BLENDING_ADD";break}return e}function v_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function __(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=p_(t),l=m_(t),u=g_(t),h=x_(t),m=v_(t),f=o_(t),_=a_(r),g=s.createProgram(),p,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(bo).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(bo).join(`
`),d.length>0&&(d+=`
`)):(p=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),d=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?$e.tonemapping_pars_fragment:"",t.toneMapping!==fi?s_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,i_("linearToOutputTexel",t.outputColorSpace),r_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bo).join(`
`)),o=Xu(o),o=Vf(o,t),o=Gf(o,t),a=Xu(a),a=Vf(a,t),a=Gf(a,t),o=Wf(o),a=Wf(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=y+p+o,M=y+d+a,I=zf(s,s.VERTEX_SHADER,b),A=zf(s,s.FRAGMENT_SHADER,M);s.attachShader(g,I),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(D){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(g).trim(),v=s.getShaderInfoLog(I).trim(),U=s.getShaderInfoLog(A).trim(),W=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,I,A);else{let K=Hf(s,I,"vertex"),B=Hf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+K+`
`+B)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(v===""||U==="")&&(H=!1);H&&(D.diagnostics={runnable:W,programLog:k,vertexShader:{log:v,prefix:p},fragmentShader:{log:U,prefix:d}})}s.deleteShader(I),s.deleteShader(A),C=new Sr(s,g),E=c_(s,g)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Qv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=I,this.fragmentShader=A,this}var y_=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yu(e),t.set(e,i)),i}},Yu=class{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}};function M_(n,e,t,i,s,r,o){let a=new ec,c=new qu,l=new Set,u=[],h=s.logarithmicDepthBuffer,m=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return l.add(E),E===0?"uv":`uv${E}`}function p(E,S,D,k,v){let U=k.fog,W=v.geometry,H=E.isMeshStandardMaterial?k.environment:null,K=(E.isMeshStandardMaterial?t:e).get(E.envMap||H),B=K&&K.mapping===bc?K.image.height:null,ie=_[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let ue=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_e=ue!==void 0?ue.length:0,ke=0;W.morphAttributes.position!==void 0&&(ke=1),W.morphAttributes.normal!==void 0&&(ke=2),W.morphAttributes.color!==void 0&&(ke=3);let _t,$,se,we;if(ie){let yt=hi[ie];_t=yt.vertexShader,$=yt.fragmentShader}else _t=E.vertexShader,$=E.fragmentShader,c.update(E),se=c.getVertexShaderID(E),we=c.getFragmentShaderID(E);let fe=n.getRenderTarget(),Oe=n.state.buffers.depth.getReversed(),Ve=v.isInstancedMesh===!0,Ke=v.isBatchedMesh===!0,kt=!!E.map,ot=!!E.matcap,Yt=!!K,z=!!E.aoMap,On=!!E.lightMap,nt=!!E.bumpMap,it=!!E.normalMap,Ue=!!E.displacementMap,Pt=!!E.emissiveMap,Le=!!E.metalnessMap,P=!!E.roughnessMap,w=E.anisotropy>0,G=E.clearcoat>0,j=E.dispersion>0,ee=E.iridescence>0,J=E.sheen>0,Ie=E.transmission>0,pe=w&&!!E.anisotropyMap,ye=G&&!!E.clearcoatMap,at=G&&!!E.clearcoatNormalMap,re=G&&!!E.clearcoatRoughnessMap,Me=ee&&!!E.iridescenceMap,Ne=ee&&!!E.iridescenceThicknessMap,ze=J&&!!E.sheenColorMap,be=J&&!!E.sheenRoughnessMap,st=!!E.specularMap,Ze=!!E.specularColorMap,At=!!E.specularIntensityMap,N=Ie&&!!E.transmissionMap,de=Ie&&!!E.thicknessMap,Y=!!E.gradientMap,Q=!!E.alphaMap,xe=E.alphaTest>0,me=!!E.alphaHash,We=!!E.extensions,Gt=fi;E.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Gt=n.toneMapping);let dn={shaderID:ie,shaderType:E.type,shaderName:E.name,vertexShader:_t,fragmentShader:$,defines:E.defines,customVertexShaderID:se,customFragmentShaderID:we,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ke,batchingColor:Ke&&v._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&v.instanceColor!==null,instancingMorph:Ve&&v.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Vr,alphaToCoverage:!!E.alphaToCoverage,map:kt,matcap:ot,envMap:Yt,envMapMode:Yt&&K.mapping,envMapCubeUVHeight:B,aoMap:z,lightMap:On,bumpMap:nt,normalMap:it,displacementMap:m&&Ue,emissiveMap:Pt,normalMapObjectSpace:it&&E.normalMapType===z0,normalMapTangentSpace:it&&E.normalMapType===yp,metalnessMap:Le,roughnessMap:P,anisotropy:w,anisotropyMap:pe,clearcoat:G,clearcoatMap:ye,clearcoatNormalMap:at,clearcoatRoughnessMap:re,dispersion:j,iridescence:ee,iridescenceMap:Me,iridescenceThicknessMap:Ne,sheen:J,sheenColorMap:ze,sheenRoughnessMap:be,specularMap:st,specularColorMap:Ze,specularIntensityMap:At,transmission:Ie,transmissionMap:N,thicknessMap:de,gradientMap:Y,opaque:E.transparent===!1&&E.blending===yr&&E.alphaToCoverage===!1,alphaMap:Q,alphaTest:xe,alphaHash:me,combine:E.combine,mapUv:kt&&g(E.map.channel),aoMapUv:z&&g(E.aoMap.channel),lightMapUv:On&&g(E.lightMap.channel),bumpMapUv:nt&&g(E.bumpMap.channel),normalMapUv:it&&g(E.normalMap.channel),displacementMapUv:Ue&&g(E.displacementMap.channel),emissiveMapUv:Pt&&g(E.emissiveMap.channel),metalnessMapUv:Le&&g(E.metalnessMap.channel),roughnessMapUv:P&&g(E.roughnessMap.channel),anisotropyMapUv:pe&&g(E.anisotropyMap.channel),clearcoatMapUv:ye&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:at&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:be&&g(E.sheenRoughnessMap.channel),specularMapUv:st&&g(E.specularMap.channel),specularColorMapUv:Ze&&g(E.specularColorMap.channel),specularIntensityMapUv:At&&g(E.specularIntensityMap.channel),transmissionMapUv:N&&g(E.transmissionMap.channel),thicknessMapUv:de&&g(E.thicknessMap.channel),alphaMapUv:Q&&g(E.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(it||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!W.attributes.uv&&(kt||Q),fog:!!U,useFog:E.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Oe,skinning:v.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:ke,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Gt,decodeVideoTexture:kt&&E.map.isVideoTexture===!0&&ct.getTransfer(E.map.colorSpace)===Mt,decodeVideoTextureEmissive:Pt&&E.emissiveMap.isVideoTexture===!0&&ct.getTransfer(E.emissiveMap.colorSpace)===Mt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===wn,flipSided:E.side===un,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:We&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&E.extensions.multiDraw===!0||Ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return dn.vertexUv1s=l.has(1),dn.vertexUv2s=l.has(2),dn.vertexUv3s=l.has(3),l.clear(),dn}function d(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)S.push(D),S.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(y(S,E),b(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function y(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function b(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){let S=_[E.type],D;if(S){let k=hi[S];D=hg.clone(k.uniforms)}else D=E.uniforms;return D}function I(E,S){let D;for(let k=0,v=u.length;k<v;k++){let U=u[k];if(U.cacheKey===S){D=U,++D.usedTimes;break}}return D===void 0&&(D=new __(n,S,E,r),u.push(D)),D}function A(E){if(--E.usedTimes===0){let S=u.indexOf(E);u[S]=u[u.length-1],u.pop(),E.destroy()}}function R(E){c.remove(E)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:I,releaseProgram:A,releaseShaderCache:R,programs:u,dispose:C}}function b_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function S_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function qf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,m,f,_,g,p){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:m,material:f,groupOrder:_,renderOrder:h.renderOrder,z:g,group:p},n[e]=d):(d.id=h.id,d.object=h,d.geometry=m,d.material=f,d.groupOrder=_,d.renderOrder=h.renderOrder,d.z=g,d.group=p),e++,d}function a(h,m,f,_,g,p){let d=o(h,m,f,_,g,p);f.transmission>0?i.push(d):f.transparent===!0?s.push(d):t.push(d)}function c(h,m,f,_,g,p){let d=o(h,m,f,_,g,p);f.transmission>0?i.unshift(d):f.transparent===!0?s.unshift(d):t.unshift(d)}function l(h,m){t.length>1&&t.sort(h||S_),i.length>1&&i.sort(m||qf),s.length>1&&s.sort(m||qf)}function u(){for(let h=e,m=n.length;h<m;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function E_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Yf,n.set(i,[o])):s>=r.length?(o=new Yf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function w_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ve};break;case"SpotLight":t={position:new L,direction:new L,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function T_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var A_=0;function R_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function C_(n){let e=new w_,t=T_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new je,o=new je;function a(l){let u=0,h=0,m=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,_=0,g=0,p=0,d=0,y=0,b=0,M=0,I=0,A=0,R=0;l.sort(R_);for(let E=0,S=l.length;E<S;E++){let D=l[E],k=D.color,v=D.intensity,U=D.distance,W=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=k.r*v,h+=k.g*v,m+=k.b*v;else if(D.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(D.sh.coefficients[H],v);R++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,B=t.get(D);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=W,i.directionalShadowMatrix[f]=D.shadow.matrix,y++}i.directional[f]=H,f++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(k).multiplyScalar(v),H.distance=U,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[g]=H;let K=D.shadow;if(D.map&&(i.spotLightMap[I]=D.map,I++,K.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[g]=K.matrix,D.castShadow){let B=t.get(D);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=W,M++}g++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(k).multiplyScalar(v),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[p]=H,p++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let K=D.shadow,B=t.get(D);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,B.shadowCameraNear=K.camera.near,B.shadowCameraFar=K.camera.far,i.pointShadow[_]=B,i.pointShadowMap[_]=W,i.pointShadowMatrix[_]=D.shadow.matrix,b++}i.point[_]=H,_++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(v),H.groundColor.copy(D.groundColor).multiplyScalar(v),i.hemi[d]=H,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=m;let C=i.hash;(C.directionalLength!==f||C.pointLength!==_||C.spotLength!==g||C.rectAreaLength!==p||C.hemiLength!==d||C.numDirectionalShadows!==y||C.numPointShadows!==b||C.numSpotShadows!==M||C.numSpotMaps!==I||C.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=p,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,C.directionalLength=f,C.pointLength=_,C.spotLength=g,C.rectAreaLength=p,C.hemiLength=d,C.numDirectionalShadows=y,C.numPointShadows=b,C.numSpotShadows=M,C.numSpotMaps=I,C.numLightProbes=R,i.version=A_++)}function c(l,u){let h=0,m=0,f=0,_=0,g=0,p=u.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let b=l[d];if(b.isDirectionalLight){let M=i.directional[h];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),h++}else if(b.isSpotLight){let M=i.spot[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(b.isRectAreaLight){let M=i.rectArea[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let M=i.point[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(p),m++}else if(b.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function Zf(n){let e=new C_(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function I_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zf(n),e.set(s,[a])):r>=o.length?(a=new Zf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Zu=class extends zi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=O0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$u=class extends zi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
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
}`;function D_(n,e,t){let i=new Co,s=new he,r=new he,o=new bt,a=new Zu({depthPacking:B0}),c=new $u,l={},u=t.maxTextureSize,h={[as]:un,[un]:as,[wn]:wn},m=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:P_,fragmentShader:L_}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let _=new ht;_.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ce(_,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cp;let d=this.type;this.render=function(A,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let E=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),k=n.state;k.setBlending(os),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let v=d!==Ii&&this.type===Ii,U=d===Ii&&this.type!==Ii;for(let W=0,H=A.length;W<H;W++){let K=A[W],B=K.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ie=B.getFrameExtents();if(s.multiply(ie),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,B.mapSize.y=r.y)),B.map===null||v===!0||U===!0){let _e=this.type!==Ii?{minFilter:Ln,magFilter:Ln}:{};B.map!==null&&B.map.dispose(),B.map=new mn(s.x,s.y,_e),B.map.texture.name=K.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let ue=B.getViewportCount();for(let _e=0;_e<ue;_e++){let ke=B.getViewport(_e);o.set(r.x*ke.x,r.y*ke.y,r.x*ke.z,r.y*ke.w),k.viewport(o),B.updateMatrices(K,_e),i=B.getFrustum(),M(R,C,B.camera,K,this.type)}B.isPointLightShadow!==!0&&this.type===Ii&&y(B,C),B.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(E,S,D)};function y(A,R){let C=e.update(g);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new mn(s.x,s.y)),m.uniforms.shadow_pass.value=A.map.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,C,m,g,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,C,f,g,null)}function b(A,R,C,E){let S=null,D=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=C.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let k=S.uuid,v=R.uuid,U=l[k];U===void 0&&(U={},l[k]=U);let W=U[v];W===void 0&&(W=S.clone(),U[v]=W,R.addEventListener("dispose",I)),S=W}if(S.visible=R.visible,S.wireframe=R.wireframe,E===Ii?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=n.properties.get(S);k.light=C}return S}function M(A,R,C,E,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Ii)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let v=e.update(A),U=A.material;if(Array.isArray(U)){let W=v.groups;for(let H=0,K=W.length;H<K;H++){let B=W[H],ie=U[B.materialIndex];if(ie&&ie.visible){let ue=b(A,ie,E,S);A.onBeforeShadow(n,A,R,C,v,ue,B),n.renderBufferDirect(C,null,v,ue,A,B),A.onAfterShadow(n,A,R,C,v,ue,B)}}}else if(U.visible){let W=b(A,U,E,S);A.onBeforeShadow(n,A,R,C,v,W,null),n.renderBufferDirect(C,null,v,W,A,null),A.onAfterShadow(n,A,R,C,v,W,null)}}let k=A.children;for(let v=0,U=k.length;v<U;v++)M(k[v],R,C,E,S)}function I(A){A.target.removeEventListener("dispose",I);for(let C in l){let E=l[C],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var U_={[tu]:nu,[iu]:ou,[su]:au,[Er]:ru,[nu]:tu,[ou]:iu,[au]:su,[ru]:Er};function N_(n,e){function t(){let N=!1,de=new bt,Y=null,Q=new bt(0,0,0,0);return{setMask:function(xe){Y!==xe&&!N&&(n.colorMask(xe,xe,xe,xe),Y=xe)},setLocked:function(xe){N=xe},setClear:function(xe,me,We,Gt,dn){dn===!0&&(xe*=Gt,me*=Gt,We*=Gt),de.set(xe,me,We,Gt),Q.equals(de)===!1&&(n.clearColor(xe,me,We,Gt),Q.copy(de))},reset:function(){N=!1,Y=null,Q.set(-1,0,0,0)}}}function i(){let N=!1,de=!1,Y=null,Q=null,xe=null;return{setReversed:function(me){if(de!==me){let We=e.get("EXT_clip_control");de?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let Gt=xe;xe=null,this.setClear(Gt)}de=me},getReversed:function(){return de},setTest:function(me){me?fe(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(me){Y!==me&&!N&&(n.depthMask(me),Y=me)},setFunc:function(me){if(de&&(me=U_[me]),Q!==me){switch(me){case tu:n.depthFunc(n.NEVER);break;case nu:n.depthFunc(n.ALWAYS);break;case iu:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case su:n.depthFunc(n.EQUAL);break;case ru:n.depthFunc(n.GEQUAL);break;case ou:n.depthFunc(n.GREATER);break;case au:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=me}},setLocked:function(me){N=me},setClear:function(me){xe!==me&&(de&&(me=1-me),n.clearDepth(me),xe=me)},reset:function(){N=!1,Y=null,Q=null,xe=null,de=!1}}}function s(){let N=!1,de=null,Y=null,Q=null,xe=null,me=null,We=null,Gt=null,dn=null;return{setTest:function(yt){N||(yt?fe(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(yt){de!==yt&&!N&&(n.stencilMask(yt),de=yt)},setFunc:function(yt,Jn,Si){(Y!==yt||Q!==Jn||xe!==Si)&&(n.stencilFunc(yt,Jn,Si),Y=yt,Q=Jn,xe=Si)},setOp:function(yt,Jn,Si){(me!==yt||We!==Jn||Gt!==Si)&&(n.stencilOp(yt,Jn,Si),me=yt,We=Jn,Gt=Si)},setLocked:function(yt){N=yt},setClear:function(yt){dn!==yt&&(n.clearStencil(yt),dn=yt)},reset:function(){N=!1,de=null,Y=null,Q=null,xe=null,me=null,We=null,Gt=null,dn=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},m=new WeakMap,f=[],_=null,g=!1,p=null,d=null,y=null,b=null,M=null,I=null,A=null,R=new ve(0,0,0),C=0,E=!1,S=null,D=null,k=null,v=null,U=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=K>=1):B.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=K>=2);let ie=null,ue={},_e=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),_t=new bt().fromArray(_e),$=new bt().fromArray(ke);function se(N,de,Y,Q){let xe=new Uint8Array(4),me=n.createTexture();n.bindTexture(N,me),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<Y;We++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(de+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return me}let we={};we[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(n.DEPTH_TEST),o.setFunc(Er),nt(!1),it(Jd),fe(n.CULL_FACE),z(os);function fe(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function Oe(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Ve(N,de){return h[N]!==de?(n.bindFramebuffer(N,de),h[N]=de,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=de),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=de),!0):!1}function Ke(N,de){let Y=f,Q=!1;if(N){Y=m.get(de),Y===void 0&&(Y=[],m.set(de,Y));let xe=N.textures;if(Y.length!==xe.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let me=0,We=xe.length;me<We;me++)Y[me]=n.COLOR_ATTACHMENT0+me;Y.length=xe.length,Q=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,Q=!0);Q&&n.drawBuffers(Y)}function kt(N){return _!==N?(n.useProgram(N),_=N,!0):!1}let ot={[Ps]:n.FUNC_ADD,[u0]:n.FUNC_SUBTRACT,[h0]:n.FUNC_REVERSE_SUBTRACT};ot[d0]=n.MIN,ot[f0]=n.MAX;let Yt={[p0]:n.ZERO,[m0]:n.ONE,[g0]:n.SRC_COLOR,[Ql]:n.SRC_ALPHA,[b0]:n.SRC_ALPHA_SATURATE,[y0]:n.DST_COLOR,[v0]:n.DST_ALPHA,[x0]:n.ONE_MINUS_SRC_COLOR,[eu]:n.ONE_MINUS_SRC_ALPHA,[M0]:n.ONE_MINUS_DST_COLOR,[_0]:n.ONE_MINUS_DST_ALPHA,[S0]:n.CONSTANT_COLOR,[E0]:n.ONE_MINUS_CONSTANT_COLOR,[w0]:n.CONSTANT_ALPHA,[T0]:n.ONE_MINUS_CONSTANT_ALPHA};function z(N,de,Y,Q,xe,me,We,Gt,dn,yt){if(N===os){g===!0&&(Oe(n.BLEND),g=!1);return}if(g===!1&&(fe(n.BLEND),g=!0),N!==l0){if(N!==p||yt!==E){if((d!==Ps||M!==Ps)&&(n.blendEquation(n.FUNC_ADD),d=Ps,M=Ps),yt)switch(N){case yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hn:n.blendFunc(n.ONE,n.ONE);break;case Kd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Kd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,b=null,I=null,A=null,R.set(0,0,0),C=0,p=N,E=yt}return}xe=xe||de,me=me||Y,We=We||Q,(de!==d||xe!==M)&&(n.blendEquationSeparate(ot[de],ot[xe]),d=de,M=xe),(Y!==y||Q!==b||me!==I||We!==A)&&(n.blendFuncSeparate(Yt[Y],Yt[Q],Yt[me],Yt[We]),y=Y,b=Q,I=me,A=We),(Gt.equals(R)===!1||dn!==C)&&(n.blendColor(Gt.r,Gt.g,Gt.b,dn),R.copy(Gt),C=dn),p=N,E=!1}function On(N,de){N.side===wn?Oe(n.CULL_FACE):fe(n.CULL_FACE);let Y=N.side===un;de&&(Y=!Y),nt(Y),N.blending===yr&&N.transparent===!1?z(os):z(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Q=N.stencilWrite;a.setTest(Q),Q&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Pt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function it(N){N!==a0?(fe(n.CULL_FACE),N!==D&&(N===Jd?n.cullFace(n.BACK):N===c0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),D=N}function Ue(N){N!==k&&(H&&n.lineWidth(N),k=N)}function Pt(N,de,Y){N?(fe(n.POLYGON_OFFSET_FILL),(v!==de||U!==Y)&&(n.polygonOffset(de,Y),v=de,U=Y)):Oe(n.POLYGON_OFFSET_FILL)}function Le(N){N?fe(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function P(N){N===void 0&&(N=n.TEXTURE0+W-1),ie!==N&&(n.activeTexture(N),ie=N)}function w(N,de,Y){Y===void 0&&(ie===null?Y=n.TEXTURE0+W-1:Y=ie);let Q=ue[Y];Q===void 0&&(Q={type:void 0,texture:void 0},ue[Y]=Q),(Q.type!==N||Q.texture!==de)&&(ie!==Y&&(n.activeTexture(Y),ie=Y),n.bindTexture(N,de||we[N]),Q.type=N,Q.texture=de)}function G(){let N=ue[ie];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ne(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ze(N){_t.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),_t.copy(N))}function be(N){$.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function st(N,de){let Y=l.get(de);Y===void 0&&(Y=new WeakMap,l.set(de,Y));let Q=Y.get(N);Q===void 0&&(Q=n.getUniformBlockIndex(de,N.name),Y.set(N,Q))}function Ze(N,de){let Q=l.get(de).get(N);c.get(de)!==Q&&(n.uniformBlockBinding(de,Q,N.__bindingPointIndex),c.set(de,Q))}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ie=null,ue={},h={},m=new WeakMap,f=[],_=null,g=!1,p=null,d=null,y=null,b=null,M=null,I=null,A=null,R=new ve(0,0,0),C=0,E=!1,S=null,D=null,k=null,v=null,U=null,_t.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Oe,bindFramebuffer:Ve,drawBuffers:Ke,useProgram:kt,setBlending:z,setMaterial:On,setFlipSided:nt,setCullFace:it,setLineWidth:Ue,setPolygonOffset:Pt,setScissorTest:Le,activeTexture:P,bindTexture:w,unbindTexture:G,compressedTexImage2D:j,compressedTexImage3D:ee,texImage2D:Me,texImage3D:Ne,updateUBOMapping:st,uniformBlockBinding:Ze,texStorage2D:at,texStorage3D:re,texSubImage2D:J,texSubImage3D:Ie,compressedTexSubImage2D:pe,compressedTexSubImage3D:ye,scissor:ze,viewport:be,reset:At}}function $f(n,e,t,i){let s=F_(i);switch(t){case pp:return n*e;case gp:return n*e;case xp:return n*e*2;case No:return n*e/s.components*s.byteLength;case Th:return n*e/s.components*s.byteLength;case vp:return n*e*2/s.components*s.byteLength;case Ah:return n*e*2/s.components*s.byteLength;case mp:return n*e*3/s.components*s.byteLength;case ti:return n*e*4/s.components*s.byteLength;case Rh:return n*e*4/s.components*s.byteLength;case Ga:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case du:case pu:return Math.max(n,16)*Math.max(e,8)/4;case hu:case fu:return Math.max(n,8)*Math.max(e,8)/2;case mu:case gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _u:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case yu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Su:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Tu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Au:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Cu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Iu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Pu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Lu:case Du:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _p:case Uu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nu:case Fu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F_(n){switch(n){case Ni:case hp:return{byteLength:1,components:1};case To:case dp:case zs:return{byteLength:2,components:1};case Eh:case wh:return{byteLength:2,components:4};case Fi:case Sh:case di:return{byteLength:4,components:1};case fp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function O_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,u=new WeakMap,h,m=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,w){return f?new OffscreenCanvas(P,w):Ka("canvas")}function g(P,w,G){let j=1,ee=Le(P);if((ee.width>G||ee.height>G)&&(j=G/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let J=Math.floor(j*ee.width),Ie=Math.floor(j*ee.height);h===void 0&&(h=_(J,Ie));let pe=w?_(J,Ie):h;return pe.width=J,pe.height=Ie,pe.getContext("2d").drawImage(P,0,0,J,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+J+"x"+Ie+")."),pe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function p(P){return P.generateMipmaps}function d(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,w,G,j,ee=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=w;if(w===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),w===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),w===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),w===n.RGBA){let Ie=ee?Sc:ct.getTransfer(j);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=Ie===Mt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function M(P,w){let G;return P?w===null||w===Fi||w===Rr?G=n.DEPTH24_STENCIL8:w===di?G=n.DEPTH32F_STENCIL8:w===To&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Fi||w===Rr?G=n.DEPTH_COMPONENT24:w===di?G=n.DEPTH_COMPONENT32F:w===To&&(G=n.DEPTH_COMPONENT16),G}function I(P,w){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ln&&P.minFilter!==yn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function A(P){let w=P.target;w.removeEventListener("dispose",A),C(w),w.isVideoTexture&&u.delete(w)}function R(P){let w=P.target;w.removeEventListener("dispose",R),S(w)}function C(P){let w=i.get(P);if(w.__webglInit===void 0)return;let G=P.source,j=m.get(G);if(j){let ee=j[w.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(P),Object.keys(j).length===0&&m.delete(G)}i.remove(P)}function E(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let G=P.source,j=m.get(G);delete j[w.__cacheKey],o.memory.textures--}function S(P){let w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let ee=0;ee<w.__webglFramebuffer[j].length;ee++)n.deleteFramebuffer(w.__webglFramebuffer[j][ee]);else n.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)n.deleteFramebuffer(w.__webglFramebuffer[j]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=P.textures;for(let j=0,ee=G.length;j<ee;j++){let J=i.get(G[j]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(G[j])}i.remove(P)}let D=0;function k(){D=0}function v(){let P=D;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function U(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function W(P,w){let G=i.get(P);if(P.isVideoTexture&&Ue(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){let j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,P,w);return}}t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function H(P,w){let G=i.get(P);if(P.version>0&&G.__version!==P.version){$(G,P,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function K(P,w){let G=i.get(P);if(P.version>0&&G.__version!==P.version){$(G,P,w);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function B(P,w){let G=i.get(P);if(P.version>0&&G.__version!==P.version){se(G,P,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}let ie={[Ar]:n.REPEAT,[Us]:n.CLAMP_TO_EDGE,[uu]:n.MIRRORED_REPEAT},ue={[Ln]:n.NEAREST,[F0]:n.NEAREST_MIPMAP_NEAREST,[ma]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[xl]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},_e={[k0]:n.NEVER,[q0]:n.ALWAYS,[H0]:n.LESS,[Mp]:n.LEQUAL,[V0]:n.EQUAL,[X0]:n.GEQUAL,[G0]:n.GREATER,[W0]:n.NOTEQUAL};function ke(P,w){if(w.type===di&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===yn||w.magFilter===xl||w.magFilter===ma||w.magFilter===Li||w.minFilter===yn||w.minFilter===xl||w.minFilter===ma||w.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ie[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ie[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ie[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ue[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ue[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,_e[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ln||w.minFilter!==ma&&w.minFilter!==Li||w.type===di&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function _t(P,w){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",A));let j=w.source,ee=m.get(j);ee===void 0&&(ee={},m.set(j,ee));let J=U(w);if(J!==P.__cacheKey){ee[J]===void 0&&(ee[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ee[J].usedTimes++;let Ie=ee[P.__cacheKey];Ie!==void 0&&(ee[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&E(w)),P.__cacheKey=J,P.__webglTexture=ee[J].texture}return G}function $(P,w,G){let j=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=n.TEXTURE_3D);let ee=_t(P,w),J=w.source;t.bindTexture(j,P.__webglTexture,n.TEXTURE0+G);let Ie=i.get(J);if(J.version!==Ie.__version||ee===!0){t.activeTexture(n.TEXTURE0+G);let pe=ct.getPrimaries(ct.workingColorSpace),ye=w.colorSpace===rs?null:ct.getPrimaries(w.colorSpace),at=w.colorSpace===rs||pe===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let re=g(w.image,!1,s.maxTextureSize);re=Pt(w,re);let Me=r.convert(w.format,w.colorSpace),Ne=r.convert(w.type),ze=b(w.internalFormat,Me,Ne,w.colorSpace,w.isVideoTexture);ke(j,w);let be,st=w.mipmaps,Ze=w.isVideoTexture!==!0,At=Ie.__version===void 0||ee===!0,N=J.dataReady,de=I(w,re);if(w.isDepthTexture)ze=M(w.format===Cr,w.type),At&&(Ze?t.texStorage2D(n.TEXTURE_2D,1,ze,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,ze,re.width,re.height,0,Me,Ne,null));else if(w.isDataTexture)if(st.length>0){Ze&&At&&t.texStorage2D(n.TEXTURE_2D,de,ze,st[0].width,st[0].height);for(let Y=0,Q=st.length;Y<Q;Y++)be=st[Y],Ze?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,be.width,be.height,Me,Ne,be.data):t.texImage2D(n.TEXTURE_2D,Y,ze,be.width,be.height,0,Me,Ne,be.data);w.generateMipmaps=!1}else Ze?(At&&t.texStorage2D(n.TEXTURE_2D,de,ze,re.width,re.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,Me,Ne,re.data)):t.texImage2D(n.TEXTURE_2D,0,ze,re.width,re.height,0,Me,Ne,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ze&&At&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ze,st[0].width,st[0].height,re.depth);for(let Y=0,Q=st.length;Y<Q;Y++)if(be=st[Y],w.format!==ti)if(Me!==null)if(Ze){if(N)if(w.layerUpdates.size>0){let xe=$f(be.width,be.height,w.format,w.type);for(let me of w.layerUpdates){let We=be.data.subarray(me*xe/be.data.BYTES_PER_ELEMENT,(me+1)*xe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,me,be.width,be.height,1,Me,We)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,be.width,be.height,re.depth,Me,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,ze,be.width,be.height,re.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,be.width,be.height,re.depth,Me,Ne,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,ze,be.width,be.height,re.depth,0,Me,Ne,be.data)}else{Ze&&At&&t.texStorage2D(n.TEXTURE_2D,de,ze,st[0].width,st[0].height);for(let Y=0,Q=st.length;Y<Q;Y++)be=st[Y],w.format!==ti?Me!==null?Ze?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,be.width,be.height,Me,be.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,ze,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,be.width,be.height,Me,Ne,be.data):t.texImage2D(n.TEXTURE_2D,Y,ze,be.width,be.height,0,Me,Ne,be.data)}else if(w.isDataArrayTexture)if(Ze){if(At&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,ze,re.width,re.height,re.depth),N)if(w.layerUpdates.size>0){let Y=$f(re.width,re.height,w.format,w.type);for(let Q of w.layerUpdates){let xe=re.data.subarray(Q*Y/re.data.BYTES_PER_ELEMENT,(Q+1)*Y/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,Me,Ne,xe)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Me,Ne,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,re.width,re.height,re.depth,0,Me,Ne,re.data);else if(w.isData3DTexture)Ze?(At&&t.texStorage3D(n.TEXTURE_3D,de,ze,re.width,re.height,re.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Me,Ne,re.data)):t.texImage3D(n.TEXTURE_3D,0,ze,re.width,re.height,re.depth,0,Me,Ne,re.data);else if(w.isFramebufferTexture){if(At)if(Ze)t.texStorage2D(n.TEXTURE_2D,de,ze,re.width,re.height);else{let Y=re.width,Q=re.height;for(let xe=0;xe<de;xe++)t.texImage2D(n.TEXTURE_2D,xe,ze,Y,Q,0,Me,Ne,null),Y>>=1,Q>>=1}}else if(st.length>0){if(Ze&&At){let Y=Le(st[0]);t.texStorage2D(n.TEXTURE_2D,de,ze,Y.width,Y.height)}for(let Y=0,Q=st.length;Y<Q;Y++)be=st[Y],Ze?N&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Me,Ne,be):t.texImage2D(n.TEXTURE_2D,Y,ze,Me,Ne,be);w.generateMipmaps=!1}else if(Ze){if(At){let Y=Le(re);t.texStorage2D(n.TEXTURE_2D,de,ze,Y.width,Y.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Ne,re)}else t.texImage2D(n.TEXTURE_2D,0,ze,Me,Ne,re);p(w)&&d(j),Ie.__version=J.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function se(P,w,G){if(w.image.length!==6)return;let j=_t(P,w),ee=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);let J=i.get(ee);if(ee.version!==J.__version||j===!0){t.activeTexture(n.TEXTURE0+G);let Ie=ct.getPrimaries(ct.workingColorSpace),pe=w.colorSpace===rs?null:ct.getPrimaries(w.colorSpace),ye=w.colorSpace===rs||Ie===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let at=w.isCompressedTexture||w.image[0].isCompressedTexture,re=w.image[0]&&w.image[0].isDataTexture,Me=[];for(let Q=0;Q<6;Q++)!at&&!re?Me[Q]=g(w.image[Q],!0,s.maxCubemapSize):Me[Q]=re?w.image[Q].image:w.image[Q],Me[Q]=Pt(w,Me[Q]);let Ne=Me[0],ze=r.convert(w.format,w.colorSpace),be=r.convert(w.type),st=b(w.internalFormat,ze,be,w.colorSpace),Ze=w.isVideoTexture!==!0,At=J.__version===void 0||j===!0,N=ee.dataReady,de=I(w,Ne);ke(n.TEXTURE_CUBE_MAP,w);let Y;if(at){Ze&&At&&t.texStorage2D(n.TEXTURE_CUBE_MAP,de,st,Ne.width,Ne.height);for(let Q=0;Q<6;Q++){Y=Me[Q].mipmaps;for(let xe=0;xe<Y.length;xe++){let me=Y[xe];w.format!==ti?ze!==null?Ze?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,0,0,me.width,me.height,ze,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,st,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,0,0,me.width,me.height,ze,be,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,st,me.width,me.height,0,ze,be,me.data)}}}else{if(Y=w.mipmaps,Ze&&At){Y.length>0&&de++;let Q=Le(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,de,st,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){Ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Me[Q].width,Me[Q].height,ze,be,Me[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,st,Me[Q].width,Me[Q].height,0,ze,be,Me[Q].data);for(let xe=0;xe<Y.length;xe++){let We=Y[xe].image[Q].image;Ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,0,0,We.width,We.height,ze,be,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,st,We.width,We.height,0,ze,be,We.data)}}else{Ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ze,be,Me[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,st,ze,be,Me[Q]);for(let xe=0;xe<Y.length;xe++){let me=Y[xe];Ze?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,0,0,ze,be,me.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,st,ze,be,me.image[Q])}}}p(w)&&d(n.TEXTURE_CUBE_MAP),J.__version=ee.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function we(P,w,G,j,ee,J){let Ie=r.convert(G.format,G.colorSpace),pe=r.convert(G.type),ye=b(G.internalFormat,Ie,pe,G.colorSpace),at=i.get(w),re=i.get(G);if(re.__renderTarget=w,!at.__hasExternalTextures){let Me=Math.max(1,w.width>>J),Ne=Math.max(1,w.height>>J);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,J,ye,Me,Ne,w.depth,0,Ie,pe,null):t.texImage2D(ee,J,ye,Me,Ne,0,Ie,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),it(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,ee,re.__webglTexture,0,nt(w)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,ee,re.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(P,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let j=w.depthTexture,ee=j&&j.isDepthTexture?j.type:null,J=M(w.stencilBuffer,ee),Ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=nt(w);it(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,J,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,J,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,P)}else{let j=w.textures;for(let ee=0;ee<j.length;ee++){let J=j[ee],Ie=r.convert(J.format,J.colorSpace),pe=r.convert(J.type),ye=b(J.internalFormat,Ie,pe,J.colorSpace),at=nt(w);G&&it(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,ye,w.width,w.height):it(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,ye,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ye,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);let ee=j.__webglTexture,J=nt(w);if(w.depthTexture.format===Mr)it(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(w.depthTexture.format===Cr)it(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ve(P){let w=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let ee=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),w.__depthDisposeCallback=ee}w.__boundDepthTexture=j}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Oe(w.__webglFramebuffer,P)}else if(G){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=n.createRenderbuffer(),fe(w.__webglDepthbuffer[j],P,!1);else{let ee=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,J)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),fe(w.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(P,w,G){let j=i.get(P);w!==void 0&&we(j.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ve(P)}function kt(P){let w=P.texture,G=i.get(P),j=i.get(w);P.addEventListener("dispose",R);let ee=P.textures,J=P.isWebGLCubeRenderTarget===!0,Ie=ee.length>1;if(Ie||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=w.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[pe]=[];for(let ye=0;ye<w.mipmaps.length;ye++)G.__webglFramebuffer[pe][ye]=n.createFramebuffer()}else G.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let pe=0;pe<w.mipmaps.length;pe++)G.__webglFramebuffer[pe]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let pe=0,ye=ee.length;pe<ye;pe++){let at=i.get(ee[pe]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&it(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pe=0;pe<ee.length;pe++){let ye=ee[pe];G.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[pe]);let at=r.convert(ye.format,ye.colorSpace),re=r.convert(ye.type),Me=b(ye.internalFormat,at,re,ye.colorSpace,P.isXRRenderTarget===!0),Ne=nt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Me,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,G.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),ke(n.TEXTURE_CUBE_MAP,w);for(let pe=0;pe<6;pe++)if(w.mipmaps&&w.mipmaps.length>0)for(let ye=0;ye<w.mipmaps.length;ye++)we(G.__webglFramebuffer[pe][ye],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ye);else we(G.__webglFramebuffer[pe],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);p(w)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let pe=0,ye=ee.length;pe<ye;pe++){let at=ee[pe],re=i.get(at);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),ke(n.TEXTURE_2D,at),we(G.__webglFramebuffer,P,at,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),p(at)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,j.__webglTexture),ke(pe,w),w.mipmaps&&w.mipmaps.length>0)for(let ye=0;ye<w.mipmaps.length;ye++)we(G.__webglFramebuffer[ye],P,w,n.COLOR_ATTACHMENT0,pe,ye);else we(G.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,pe,0);p(w)&&d(pe),t.unbindTexture()}P.depthBuffer&&Ve(P)}function ot(P){let w=P.textures;for(let G=0,j=w.length;G<j;G++){let ee=w[G];if(p(ee)){let J=y(P),Ie=i.get(ee).__webglTexture;t.bindTexture(J,Ie),d(J),t.unbindTexture()}}}let Yt=[],z=[];function On(P){if(P.samples>0){if(it(P)===!1){let w=P.textures,G=P.width,j=P.height,ee=n.COLOR_BUFFER_BIT,J=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(P),pe=w.length>1;if(pe)for(let ye=0;ye<w.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let ye=0;ye<w.length;ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[ye]);let at=i.get(w[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,G,j,0,0,G,j,ee,n.NEAREST),c===!0&&(Yt.length=0,z.length=0,Yt.push(n.COLOR_ATTACHMENT0+ye),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Yt.push(J),z.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let ye=0;ye<w.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[ye]);let at=i.get(w[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,at,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function nt(P){return Math.min(s.maxSamples,P.samples)}function it(P){let w=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ue(P){let w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Pt(P,w){let G=P.colorSpace,j=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Vr&&G!==rs&&(ct.getTransfer(G)===Mt?(j!==ti||ee!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function Le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=v,this.resetTextureUnits=k,this.setTexture2D=W,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=B,this.rebindTextures=Ke,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=On,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=we,this.useMultisampledRTT=it}function B_(n,e){function t(i,s=rs){let r,o=ct.getTransfer(s);if(i===Ni)return n.UNSIGNED_BYTE;if(i===Eh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hp)return n.BYTE;if(i===dp)return n.SHORT;if(i===To)return n.UNSIGNED_SHORT;if(i===Sh)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===zs)return n.HALF_FLOAT;if(i===pp)return n.ALPHA;if(i===mp)return n.RGB;if(i===ti)return n.RGBA;if(i===gp)return n.LUMINANCE;if(i===xp)return n.LUMINANCE_ALPHA;if(i===Mr)return n.DEPTH_COMPONENT;if(i===Cr)return n.DEPTH_STENCIL;if(i===No)return n.RED;if(i===Th)return n.RED_INTEGER;if(i===vp)return n.RG;if(i===Ah)return n.RG_INTEGER;if(i===Rh)return n.RGBA_INTEGER;if(i===Ga||i===Wa||i===Xa||i===qa)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hu||i===du||i===fu||i===pu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===du)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mu||i===gu||i===xu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mu||i===gu)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vu||i===_u||i===yu||i===Mu||i===bu||i===Su||i===Eu||i===wu||i===Tu||i===Au||i===Ru||i===Cu||i===Iu||i===Pu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_u)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Su)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Eu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Au)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ru)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Iu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pu)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ya||i===Lu||i===Du)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ya)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Du)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_p||i===Uu||i===Nu||i===Fu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ya)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ju=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ht=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},z_={type:"move"},So=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,i),d=this._getHandJoint(l,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],m=u.position.distanceTo(h.position),f=.02,_=.005;l.inputState.pinching&&m>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&m<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`,Ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Dn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wt({vertexShader:k_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ce(new Pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends cs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,m=null,f=null,_=null,g=new Ku,p=t.getContextAttributes(),d=null,y=null,b=[],M=[],I=new he,A=null,R=new ln;R.viewport=new bt;let C=new ln;C.viewport=new bt;let E=[R,C],S=new Ju,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=b[$];return se===void 0&&(se=new So,b[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=b[$];return se===void 0&&(se=new So,b[$]=se),se.getGripSpace()},this.getHand=function($){let se=b[$];return se===void 0&&(se=new So,b[$]=se),se.getHandSpace()};function v($){let se=M.indexOf($.inputSource);if(se===-1)return;let we=b[se];we!==void 0&&(we.update($.inputSource,$.frame,l||o),we.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",v),s.removeEventListener("selectstart",v),s.removeEventListener("selectend",v),s.removeEventListener("squeeze",v),s.removeEventListener("squeezestart",v),s.removeEventListener("squeezeend",v),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",W);for(let $=0;$<b.length;$++){let se=M[$];se!==null&&(M[$]=null,b[$].disconnect(se))}D=null,k=null,g.reset(),e.setRenderTarget(d),f=null,m=null,h=null,s=null,y=null,_t.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",v),s.addEventListener("selectstart",v),s.addEventListener("selectend",v),s.addEventListener("squeeze",v),s.addEventListener("squeezestart",v),s.addEventListener("squeezeend",v),s.addEventListener("end",U),s.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let se={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new mn(f.framebufferWidth,f.framebufferHeight,{format:ti,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let se=null,we=null,fe=null;p.depth&&(fe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=p.stencil?Cr:Mr,we=p.stencil?Rr:Fi);let Oe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=new XRWebGLBinding(s,t),m=h.createProjectionLayer(Oe),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),y=new mn(m.textureWidth,m.textureHeight,{format:ti,type:Ni,depthTexture:new Dr(m.textureWidth,m.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W($){for(let se=0;se<$.removed.length;se++){let we=$.removed[se],fe=M.indexOf(we);fe>=0&&(M[fe]=null,b[fe].disconnect(we))}for(let se=0;se<$.added.length;se++){let we=$.added[se],fe=M.indexOf(we);if(fe===-1){for(let Ve=0;Ve<b.length;Ve++)if(Ve>=M.length){M.push(we),fe=Ve;break}else if(M[Ve]===null){M[Ve]=we,fe=Ve;break}if(fe===-1)break}let Oe=b[fe];Oe&&Oe.connect(we)}}let H=new L,K=new L;function B($,se,we){H.setFromMatrixPosition(se.matrixWorld),K.setFromMatrixPosition(we.matrixWorld);let fe=H.distanceTo(K),Oe=se.projectionMatrix.elements,Ve=we.projectionMatrix.elements,Ke=Oe[14]/(Oe[10]-1),kt=Oe[14]/(Oe[10]+1),ot=(Oe[9]+1)/Oe[5],Yt=(Oe[9]-1)/Oe[5],z=(Oe[8]-1)/Oe[0],On=(Ve[8]+1)/Ve[0],nt=Ke*z,it=Ke*On,Ue=fe/(-z+On),Pt=Ue*-z;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Pt),$.translateZ(Ue),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Oe[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let Le=Ke+Ue,P=kt+Ue,w=nt-Pt,G=it+(fe-Pt),j=ot*kt/P*Le,ee=Yt*kt/P*Le;$.projectionMatrix.makePerspective(w,G,j,ee,Le,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ie($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,we=$.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(we=g.depthFar)),S.near=C.near=R.near=se,S.far=C.far=R.far=we,(D!==S.near||k!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,k=S.far),R.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,S.layers.mask=R.layers.mask|C.layers.mask;let fe=$.parent,Oe=S.cameras;ie(S,fe);for(let Ve=0;Ve<Oe.length;Ve++)ie(Oe[Ve],fe);Oe.length===2?B(S,R,C):S.projectionMatrix.copy(R.projectionMatrix),ue($,S,fe)};function ue($,se,we){we===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(we.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ja*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(m===null&&f===null))return c},this.setFoveation=function($){c=$,m!==null&&(m.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let _e=null;function ke($,se){if(u=se.getViewerPose(l||o),_=se,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let fe=!1;we.length!==S.cameras.length&&(S.cameras.length=0,fe=!0);for(let Ve=0;Ve<we.length;Ve++){let Ke=we[Ve],kt=null;if(f!==null)kt=f.getViewport(Ke);else{let Yt=h.getViewSubImage(m,Ke);kt=Yt.viewport,Ve===0&&(e.setRenderTargetTextures(y,Yt.colorTexture,m.ignoreDepthValues?void 0:Yt.depthStencilTexture),e.setRenderTarget(y))}let ot=E[Ve];ot===void 0&&(ot=new ln,ot.layers.enable(Ve),ot.viewport=new bt,E[Ve]=ot),ot.matrix.fromArray(Ke.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Ke.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(kt.x,kt.y,kt.width,kt.height),Ve===0&&(S.matrix.copy(ot.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),fe===!0&&S.cameras.push(ot)}let Oe=s.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")){let Ve=h.getDepthInformation(we[0]);Ve&&Ve.isValid&&Ve.texture&&g.init(e,Ve,s.renderState)}}for(let we=0;we<b.length;we++){let fe=M[we],Oe=b[we];fe!==null&&Oe!==void 0&&Oe.update(fe,se,l||o)}_e&&_e($,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),_=null}let _t=new wp;_t.setAnimationLoop(ke),this.setAnimationLoop=function($){_e=$},this.dispose=function(){}}},Cs=new mi,V_=new je;function G_(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Ep(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,y,b,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),h(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),m(p,d),d.isMeshPhysicalMaterial&&f(p,d,M)):d.isMeshMatcapMaterial?(r(p,d),_(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),g(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,y,b):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===un&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===un&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let y=e.get(d),b=y.envMap,M=y.envMapRotation;b&&(p.envMap.value=b,Cs.copy(M),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),p.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(Cs)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,y,b){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=b*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function m(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===un&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){let y=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function W_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let M=b.program;i.uniformBlockBinding(y,M)}function l(y,b){let M=s[y.id];M===void 0&&(_(y),M=u(y),s[y.id]=M,y.addEventListener("dispose",p));let I=b.program;i.updateUBOMapping(y,I);let A=e.render.frame;r[y.id]!==A&&(m(y),r[y.id]=A)}function u(y){let b=h();y.__bindingPointIndex=b;let M=n.createBuffer(),I=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(y){let b=s[y.id],M=y.uniforms,I=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,R=M.length;A<R;A++){let C=Array.isArray(M[A])?M[A]:[M[A]];for(let E=0,S=C.length;E<S;E++){let D=C[E];if(f(D,A,E,I)===!0){let k=D.__offset,v=Array.isArray(D.value)?D.value:[D.value],U=0;for(let W=0;W<v.length;W++){let H=v[W],K=g(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,k+U,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,U),U+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,b,M,I){let A=y.value,R=b+"_"+M;if(I[R]===void 0)return typeof A=="number"||typeof A=="boolean"?I[R]=A:I[R]=A.clone(),!0;{let C=I[R];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return I[R]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function _(y){let b=y.uniforms,M=0,I=16;for(let R=0,C=b.length;R<C;R++){let E=Array.isArray(b[R])?b[R]:[b[R]];for(let S=0,D=E.length;S<D;S++){let k=E[S],v=Array.isArray(k.value)?k.value:[k.value];for(let U=0,W=v.length;U<W;U++){let H=v[U],K=g(H),B=M%I,ie=B%K.boundary,ue=B+ie;M+=ie,ue!==0&&I-ue<K.storage&&(M+=I-ue),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=K.storage}}}let A=M%I;return A>0&&(M+=I-A),y.__size=M,y.__cache={},this}function g(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function p(y){let b=y.target;b.removeEventListener("dispose",p);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var rc=class{constructor(e={}){let{canvas:t=Z0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let _=new Uint32Array(4),g=new Int32Array(4),p=null,d=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kn,this.toneMapping=fi,this.toneMappingExposure=1;let M=this,I=!1,A=0,R=0,C=null,E=-1,S=null,D=new bt,k=new bt,v=null,U=new ve(0),W=0,H=t.width,K=t.height,B=1,ie=null,ue=null,_e=new bt(0,0,H,K),ke=new bt(0,0,H,K),_t=!1,$=new Co,se=!1,we=!1,fe=new je,Oe=new je,Ve=new L,Ke=new bt,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function Yt(){return C===null?B:1}let z=i;function On(T,F){return t.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",me,!1),z===null){let F="webgl2";if(z=On(F,T),z===null)throw On(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let nt,it,Ue,Pt,Le,P,w,G,j,ee,J,Ie,pe,ye,at,re,Me,Ne,ze,be,st,Ze,At,N;function de(){nt=new ov(z),nt.init(),Ze=new B_(z,nt),it=new ev(z,nt,e,Ze),Ue=new N_(z,nt),it.reverseDepthBuffer&&m&&Ue.buffers.depth.setReversed(!0),Pt=new lv(z),Le=new b_,P=new O_(z,nt,Ue,Le,it,Ze,Pt),w=new nv(M),G=new rv(M),j=new gg(z),At=new j1(z,j),ee=new av(z,j,Pt,At),J=new hv(z,ee,j,Pt),ze=new uv(z,it,P),re=new tv(Le),Ie=new M_(M,w,G,nt,it,At,re),pe=new G_(M,Le),ye=new E_,at=new I_(nt),Ne=new K1(M,w,G,Ue,J,f,c),Me=new D_(M,J,it),N=new W_(z,Pt,it,Ue),be=new Q1(z,nt,Pt),st=new cv(z,nt,Pt),Pt.programs=Ie.programs,M.capabilities=it,M.extensions=nt,M.properties=Le,M.renderLists=ye,M.shadowMap=Me,M.state=Ue,M.info=Pt}de();let Y=new ju(M,z);this.xr=Y,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=nt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=nt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(H,K,!1))},this.getSize=function(T){return T.set(H,K)},this.setSize=function(T,F,X=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,K=F,t.width=Math.floor(T*B),t.height=Math.floor(F*B),X===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(H*B,K*B).floor()},this.setDrawingBufferSize=function(T,F,X){H=T,K=F,B=X,t.width=Math.floor(T*X),t.height=Math.floor(F*X),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(_e)},this.setViewport=function(T,F,X,q){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,F,X,q),Ue.viewport(D.copy(_e).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(ke)},this.setScissor=function(T,F,X,q){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,F,X,q),Ue.scissor(k.copy(ke).multiplyScalar(B).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(T){Ue.setScissorTest(_t=T)},this.setOpaqueSort=function(T){ie=T},this.setTransparentSort=function(T){ue=T},this.getClearColor=function(T){return T.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(T=!0,F=!0,X=!0){let q=0;if(T){let O=!1;if(C!==null){let oe=C.texture.format;O=oe===Rh||oe===Ah||oe===Th}if(O){let oe=C.texture.type,ge=oe===Ni||oe===Fi||oe===To||oe===Rr||oe===Eh||oe===wh,Te=Ne.getClearColor(),Ae=Ne.getClearAlpha(),He=Te.r,Xe=Te.g,Re=Te.b;ge?(_[0]=He,_[1]=Xe,_[2]=Re,_[3]=Ae,z.clearBufferuiv(z.COLOR,0,_)):(g[0]=He,g[1]=Xe,g[2]=Re,g[3]=Ae,z.clearBufferiv(z.COLOR,0,g))}else q|=z.COLOR_BUFFER_BIT}F&&(q|=z.DEPTH_BUFFER_BIT),X&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),ye.dispose(),at.dispose(),Le.dispose(),w.dispose(),G.dispose(),J.dispose(),At.dispose(),N.dispose(),Ie.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Vd),Y.removeEventListener("sessionend",Gd),Ss.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let T=Pt.autoReset,F=Me.enabled,X=Me.autoUpdate,q=Me.needsUpdate,O=Me.type;de(),Pt.autoReset=T,Me.enabled=F,Me.autoUpdate=X,Me.needsUpdate=q,Me.type=O}function me(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){let F=T.target;F.removeEventListener("dispose",We),Gt(F)}function Gt(T){dn(T),Le.remove(T)}function dn(T){let F=Le.get(T).programs;F!==void 0&&(F.forEach(function(X){Ie.releaseProgram(X)}),T.isShaderMaterial&&Ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,X,q,O,oe){F===null&&(F=kt);let ge=O.isMesh&&O.matrixWorld.determinant()<0,Te=s0(T,F,X,q,O);Ue.setMaterial(q,ge);let Ae=X.index,He=1;if(q.wireframe===!0){if(Ae=ee.getWireframeAttribute(X),Ae===void 0)return;He=2}let Xe=X.drawRange,Re=X.attributes.position,ut=Xe.start*He,Rt=(Xe.start+Xe.count)*He;oe!==null&&(ut=Math.max(ut,oe.start*He),Rt=Math.min(Rt,(oe.start+oe.count)*He)),Ae!==null?(ut=Math.max(ut,0),Rt=Math.min(Rt,Ae.count)):Re!=null&&(ut=Math.max(ut,0),Rt=Math.min(Rt,Re.count));let Lt=Rt-ut;if(Lt<0||Lt===1/0)return;At.setup(O,q,Te,X,Ae);let Sn,xt=be;if(Ae!==null&&(Sn=j.get(Ae),xt=st,xt.setIndex(Sn)),O.isMesh)q.wireframe===!0?(Ue.setLineWidth(q.wireframeLinewidth*Yt()),xt.setMode(z.LINES)):xt.setMode(z.TRIANGLES);else if(O.isLine){let Pe=q.linewidth;Pe===void 0&&(Pe=1),Ue.setLineWidth(Pe*Yt()),O.isLineSegments?xt.setMode(z.LINES):O.isLineLoop?xt.setMode(z.LINE_LOOP):xt.setMode(z.LINE_STRIP)}else O.isPoints?xt.setMode(z.POINTS):O.isSprite&&xt.setMode(z.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)xt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))xt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Pe=O._multiDrawStarts,Ei=O._multiDrawCounts,vt=O._multiDrawCount,Kn=Ae?j.get(Ae).bytesPerElement:1,ir=Le.get(q).currentProgram.getUniforms();for(let Cn=0;Cn<vt;Cn++)ir.setValue(z,"_gl_DrawID",Cn),xt.render(Pe[Cn]/Kn,Ei[Cn])}else if(O.isInstancedMesh)xt.renderInstances(ut,Lt,O.count);else if(X.isInstancedBufferGeometry){let Pe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ei=Math.min(X.instanceCount,Pe);xt.renderInstances(ut,Lt,Ei)}else xt.render(ut,Lt)};function yt(T,F,X){T.transparent===!0&&T.side===wn&&T.forceSinglePass===!1?(T.side=un,T.needsUpdate=!0,pa(T,F,X),T.side=as,T.needsUpdate=!0,pa(T,F,X),T.side=wn):pa(T,F,X)}this.compile=function(T,F,X=null){X===null&&(X=T),d=at.get(X),d.init(F),b.push(d),X.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),T!==X&&T.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let q=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let oe=O.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){let Te=oe[ge];yt(Te,X,O),q.add(Te)}else yt(oe,X,O),q.add(oe)}),b.pop(),d=null,q},this.compileAsync=function(T,F,X=null){let q=this.compile(T,F,X);return new Promise(O=>{function oe(){if(q.forEach(function(ge){Le.get(ge).currentProgram.isReady()&&q.delete(ge)}),q.size===0){O(T);return}setTimeout(oe,10)}nt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Jn=null;function Si(T){Jn&&Jn(T)}function Vd(){Ss.stop()}function Gd(){Ss.start()}let Ss=new wp;Ss.setAnimationLoop(Si),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(T){Jn=T,Y.setAnimationLoop(T),T===null?Ss.stop():Ss.start()},Y.addEventListener("sessionstart",Vd),Y.addEventListener("sessionend",Gd),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,F,C),d=at.get(T,b.length),d.init(F),b.push(d),Oe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),$.setFromProjectionMatrix(Oe),we=this.localClippingEnabled,se=re.init(this.clippingPlanes,we),p=ye.get(T,y.length),p.init(),y.push(p),Y.enabled===!0&&Y.isPresenting===!0){let oe=M.xr.getDepthSensingMesh();oe!==null&&gl(oe,F,-1/0,M.sortObjects)}gl(T,F,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(ie,ue),ot=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ot&&Ne.addToRenderList(p,T),this.info.render.frame++,se===!0&&re.beginShadows();let X=d.state.shadowsArray;Me.render(X,T,F),se===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,O=p.transmissive;if(d.setupLights(),F.isArrayCamera){let oe=F.cameras;if(O.length>0)for(let ge=0,Te=oe.length;ge<Te;ge++){let Ae=oe[ge];Xd(q,O,T,Ae)}ot&&Ne.render(T);for(let ge=0,Te=oe.length;ge<Te;ge++){let Ae=oe[ge];Wd(p,T,Ae,Ae.viewport)}}else O.length>0&&Xd(q,O,T,F),ot&&Ne.render(T),Wd(p,T,F);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(M,T,F),At.resetDefaultState(),E=-1,S=null,b.pop(),b.length>0?(d=b[b.length-1],se===!0&&re.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function gl(T,F,X,q){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){q&&Ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Oe);let ge=J.update(T),Te=T.material;Te.visible&&p.push(T,ge,Te,X,Ke.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){let ge=J.update(T),Te=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ke.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ke.copy(ge.boundingSphere.center)),Ke.applyMatrix4(T.matrixWorld).applyMatrix4(Oe)),Array.isArray(Te)){let Ae=ge.groups;for(let He=0,Xe=Ae.length;He<Xe;He++){let Re=Ae[He],ut=Te[Re.materialIndex];ut&&ut.visible&&p.push(T,ge,ut,X,Ke.z,Re)}}else Te.visible&&p.push(T,ge,Te,X,Ke.z,null)}}let oe=T.children;for(let ge=0,Te=oe.length;ge<Te;ge++)gl(oe[ge],F,X,q)}function Wd(T,F,X,q){let O=T.opaque,oe=T.transmissive,ge=T.transparent;d.setupLightsView(X),se===!0&&re.setGlobalState(M.clippingPlanes,X),q&&Ue.viewport(D.copy(q)),O.length>0&&fa(O,F,X),oe.length>0&&fa(oe,F,X),ge.length>0&&fa(ge,F,X),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Xd(T,F,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new mn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?zs:Ni,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let oe=d.state.transmissionRenderTarget[q.id],ge=q.viewport||D;oe.setSize(ge.z,ge.w);let Te=M.getRenderTarget();M.setRenderTarget(oe),M.getClearColor(U),W=M.getClearAlpha(),W<1&&M.setClearColor(16777215,.5),M.clear(),ot&&Ne.render(X);let Ae=M.toneMapping;M.toneMapping=fi;let He=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),se===!0&&re.setGlobalState(M.clippingPlanes,q),fa(T,X,q),P.updateMultisampleRenderTarget(oe),P.updateRenderTargetMipmap(oe),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Re=0,ut=F.length;Re<ut;Re++){let Rt=F[Re],Lt=Rt.object,Sn=Rt.geometry,xt=Rt.material,Pe=Rt.group;if(xt.side===wn&&Lt.layers.test(q.layers)){let Ei=xt.side;xt.side=un,xt.needsUpdate=!0,qd(Lt,X,q,Sn,xt,Pe),xt.side=Ei,xt.needsUpdate=!0,Xe=!0}}Xe===!0&&(P.updateMultisampleRenderTarget(oe),P.updateRenderTargetMipmap(oe))}M.setRenderTarget(Te),M.setClearColor(U,W),He!==void 0&&(q.viewport=He),M.toneMapping=Ae}function fa(T,F,X){let q=F.isScene===!0?F.overrideMaterial:null;for(let O=0,oe=T.length;O<oe;O++){let ge=T[O],Te=ge.object,Ae=ge.geometry,He=q===null?ge.material:q,Xe=ge.group;Te.layers.test(X.layers)&&qd(Te,F,X,Ae,He,Xe)}}function qd(T,F,X,q,O,oe){T.onBeforeRender(M,F,X,q,O,oe),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(M,F,X,q,T,oe),O.transparent===!0&&O.side===wn&&O.forceSinglePass===!1?(O.side=un,O.needsUpdate=!0,M.renderBufferDirect(X,F,q,O,T,oe),O.side=as,O.needsUpdate=!0,M.renderBufferDirect(X,F,q,O,T,oe),O.side=wn):M.renderBufferDirect(X,F,q,O,T,oe),T.onAfterRender(M,F,X,q,O,oe)}function pa(T,F,X){F.isScene!==!0&&(F=kt);let q=Le.get(T),O=d.state.lights,oe=d.state.shadowsArray,ge=O.state.version,Te=Ie.getParameters(T,O.state,oe,F,X),Ae=Ie.getProgramCacheKey(Te),He=q.programs;q.environment=T.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(T.isMeshStandardMaterial?G:w).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",We),He=new Map,q.programs=He);let Xe=He.get(Ae);if(Xe!==void 0){if(q.currentProgram===Xe&&q.lightsStateVersion===ge)return Zd(T,Te),Xe}else Te.uniforms=Ie.getUniforms(T),T.onBeforeCompile(Te,M),Xe=Ie.acquireProgram(Te,Ae),He.set(Ae,Xe),q.uniforms=Te.uniforms;let Re=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=re.uniform),Zd(T,Te),q.needsLights=o0(T),q.lightsStateVersion=ge,q.needsLights&&(Re.ambientLightColor.value=O.state.ambient,Re.lightProbe.value=O.state.probe,Re.directionalLights.value=O.state.directional,Re.directionalLightShadows.value=O.state.directionalShadow,Re.spotLights.value=O.state.spot,Re.spotLightShadows.value=O.state.spotShadow,Re.rectAreaLights.value=O.state.rectArea,Re.ltc_1.value=O.state.rectAreaLTC1,Re.ltc_2.value=O.state.rectAreaLTC2,Re.pointLights.value=O.state.point,Re.pointLightShadows.value=O.state.pointShadow,Re.hemisphereLights.value=O.state.hemi,Re.directionalShadowMap.value=O.state.directionalShadowMap,Re.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Re.spotShadowMap.value=O.state.spotShadowMap,Re.spotLightMatrix.value=O.state.spotLightMatrix,Re.spotLightMap.value=O.state.spotLightMap,Re.pointShadowMap.value=O.state.pointShadowMap,Re.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=Xe,q.uniformsList=null,Xe}function Yd(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Sr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Zd(T,F){let X=Le.get(T);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function s0(T,F,X,q,O){F.isScene!==!0&&(F=kt),P.resetTextureUnits();let oe=F.fog,ge=q.isMeshStandardMaterial?F.environment:null,Te=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Vr,Ae=(q.isMeshStandardMaterial?G:w).get(q.envMap||ge),He=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Re=!!X.morphAttributes.position,ut=!!X.morphAttributes.normal,Rt=!!X.morphAttributes.color,Lt=fi;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Lt=M.toneMapping);let Sn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xt=Sn!==void 0?Sn.length:0,Pe=Le.get(q),Ei=d.state.lights;if(se===!0&&(we===!0||T!==S)){let Bn=T===S&&q.id===E;re.setState(q,T,Bn)}let vt=!1;q.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==Ei.state.version||Pe.outputColorSpace!==Te||O.isBatchedMesh&&Pe.batching===!1||!O.isBatchedMesh&&Pe.batching===!0||O.isBatchedMesh&&Pe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Pe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Pe.instancing===!1||!O.isInstancedMesh&&Pe.instancing===!0||O.isSkinnedMesh&&Pe.skinning===!1||!O.isSkinnedMesh&&Pe.skinning===!0||O.isInstancedMesh&&Pe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Pe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Pe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Pe.instancingMorph===!1&&O.morphTexture!==null||Pe.envMap!==Ae||q.fog===!0&&Pe.fog!==oe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==re.numPlanes||Pe.numIntersection!==re.numIntersection)||Pe.vertexAlphas!==He||Pe.vertexTangents!==Xe||Pe.morphTargets!==Re||Pe.morphNormals!==ut||Pe.morphColors!==Rt||Pe.toneMapping!==Lt||Pe.morphTargetsCount!==xt)&&(vt=!0):(vt=!0,Pe.__version=q.version);let Kn=Pe.currentProgram;vt===!0&&(Kn=pa(q,F,O));let ir=!1,Cn=!1,lo=!1,Dt=Kn.getUniforms(),ui=Pe.uniforms;if(Ue.useProgram(Kn.program)&&(ir=!0,Cn=!0,lo=!0),q.id!==E&&(E=q.id,Cn=!0),ir||S!==T){Ue.buffers.depth.getReversed()?(fe.copy(T.projectionMatrix),J0(fe),K0(fe),Dt.setValue(z,"projectionMatrix",fe)):Dt.setValue(z,"projectionMatrix",T.projectionMatrix),Dt.setValue(z,"viewMatrix",T.matrixWorldInverse);let Ki=Dt.map.cameraPosition;Ki!==void 0&&Ki.setValue(z,Ve.setFromMatrixPosition(T.matrixWorld)),it.logarithmicDepthBuffer&&Dt.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Dt.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Cn=!0,lo=!0)}if(O.isSkinnedMesh){Dt.setOptional(z,O,"bindMatrix"),Dt.setOptional(z,O,"bindMatrixInverse");let Bn=O.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Dt.setValue(z,"boneTexture",Bn.boneTexture,P))}O.isBatchedMesh&&(Dt.setOptional(z,O,"batchingTexture"),Dt.setValue(z,"batchingTexture",O._matricesTexture,P),Dt.setOptional(z,O,"batchingIdTexture"),Dt.setValue(z,"batchingIdTexture",O._indirectTexture,P),Dt.setOptional(z,O,"batchingColorTexture"),O._colorsTexture!==null&&Dt.setValue(z,"batchingColorTexture",O._colorsTexture,P));let uo=X.morphAttributes;if((uo.position!==void 0||uo.normal!==void 0||uo.color!==void 0)&&ze.update(O,X,Kn),(Cn||Pe.receiveShadow!==O.receiveShadow)&&(Pe.receiveShadow=O.receiveShadow,Dt.setValue(z,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ui.envMap.value=Ae,ui.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(ui.envMapIntensity.value=F.environmentIntensity),Cn&&(Dt.setValue(z,"toneMappingExposure",M.toneMappingExposure),Pe.needsLights&&r0(ui,lo),oe&&q.fog===!0&&pe.refreshFogUniforms(ui,oe),pe.refreshMaterialUniforms(ui,q,B,K,d.state.transmissionRenderTarget[T.id]),Sr.upload(z,Yd(Pe),ui,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Sr.upload(z,Yd(Pe),ui,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Dt.setValue(z,"center",O.center),Dt.setValue(z,"modelViewMatrix",O.modelViewMatrix),Dt.setValue(z,"normalMatrix",O.normalMatrix),Dt.setValue(z,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Bn=q.uniformsGroups;for(let Ki=0,ji=Bn.length;Ki<ji;Ki++){let $d=Bn[Ki];N.update($d,Kn),N.bind($d,Kn)}}return Kn}function r0(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function o0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,F,X){Le.get(T.texture).__webglTexture=F,Le.get(T.depthTexture).__webglTexture=X;let q=Le.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){let X=Le.get(T);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,X=0){C=T,A=F,R=X;let q=!0,O=null,oe=!1,ge=!1;if(T){let Ae=Le.get(T);if(Ae.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(z.FRAMEBUFFER,null),q=!1;else if(Ae.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Ae.__hasExternalTextures)P.rebindTextures(T,Le.get(T.texture).__webglTexture,Le.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Re=T.depthTexture;if(Ae.__boundDepthTexture!==Re){if(Re!==null&&Le.has(Re)&&(T.width!==Re.image.width||T.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}let He=T.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(ge=!0);let Xe=Le.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xe[F])?O=Xe[F][X]:O=Xe[F],oe=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?O=Le.get(T).__webglMultisampledFramebuffer:Array.isArray(Xe)?O=Xe[X]:O=Xe,D.copy(T.viewport),k.copy(T.scissor),v=T.scissorTest}else D.copy(_e).multiplyScalar(B).floor(),k.copy(ke).multiplyScalar(B).floor(),v=_t;if(Ue.bindFramebuffer(z.FRAMEBUFFER,O)&&q&&Ue.drawBuffers(T,O),Ue.viewport(D),Ue.scissor(k),Ue.setScissorTest(v),oe){let Ae=Le.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae.__webglTexture,X)}else if(ge){let Ae=Le.get(T.texture),He=F||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ae.__webglTexture,X||0,He)}E=-1},this.readRenderTargetPixels=function(T,F,X,q,O,oe,ge){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(Te=Te[ge]),Te){Ue.bindFramebuffer(z.FRAMEBUFFER,Te);try{let Ae=T.texture,He=Ae.format,Xe=Ae.type;if(!it.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-q&&X>=0&&X<=T.height-O&&z.readPixels(F,X,q,O,Ze.convert(He),Ze.convert(Xe),oe)}finally{let Ae=C!==null?Le.get(C).__webglFramebuffer:null;Ue.bindFramebuffer(z.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,F,X,q,O,oe,ge){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(Te=Te[ge]),Te){let Ae=T.texture,He=Ae.format,Xe=Ae.type;if(!it.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-q&&X>=0&&X<=T.height-O){Ue.bindFramebuffer(z.FRAMEBUFFER,Te);let Re=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Re),z.bufferData(z.PIXEL_PACK_BUFFER,oe.byteLength,z.STREAM_READ),z.readPixels(F,X,q,O,Ze.convert(He),Ze.convert(Xe),0);let ut=C!==null?Le.get(C).__webglFramebuffer:null;Ue.bindFramebuffer(z.FRAMEBUFFER,ut);let Rt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await $0(z,Rt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Re),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,oe),z.deleteBuffer(Re),z.deleteSync(Rt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,X=0){T.isTexture!==!0&&(Mo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);let q=Math.pow(2,-X),O=Math.floor(T.image.width*q),oe=Math.floor(T.image.height*q),ge=F!==null?F.x:0,Te=F!==null?F.y:0;P.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,ge,Te,O,oe),Ue.unbindTexture()},this.copyTextureToTexture=function(T,F,X=null,q=null,O=0){T.isTexture!==!0&&(Mo("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],F=arguments[2],O=arguments[3]||0,X=null);let oe,ge,Te,Ae,He,Xe,Re,ut,Rt,Lt=T.isCompressedTexture?T.mipmaps[O]:T.image;X!==null?(oe=X.max.x-X.min.x,ge=X.max.y-X.min.y,Te=X.isBox3?X.max.z-X.min.z:1,Ae=X.min.x,He=X.min.y,Xe=X.isBox3?X.min.z:0):(oe=Lt.width,ge=Lt.height,Te=Lt.depth||1,Ae=0,He=0,Xe=0),q!==null?(Re=q.x,ut=q.y,Rt=q.z):(Re=0,ut=0,Rt=0);let Sn=Ze.convert(F.format),xt=Ze.convert(F.type),Pe;F.isData3DTexture?(P.setTexture3D(F,0),Pe=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Pe=z.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Pe=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let Ei=z.getParameter(z.UNPACK_ROW_LENGTH),vt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Kn=z.getParameter(z.UNPACK_SKIP_PIXELS),ir=z.getParameter(z.UNPACK_SKIP_ROWS),Cn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Lt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Lt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ae),z.pixelStorei(z.UNPACK_SKIP_ROWS,He),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Xe);let lo=T.isDataArrayTexture||T.isData3DTexture,Dt=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let ui=Le.get(T),uo=Le.get(F),Bn=Le.get(ui.__renderTarget),Ki=Le.get(uo.__renderTarget);Ue.bindFramebuffer(z.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ki.__webglFramebuffer);for(let ji=0;ji<Te;ji++)lo&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Le.get(T).__webglTexture,O,Xe+ji),T.isDepthTexture?(Dt&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Le.get(F).__webglTexture,O,Rt+ji),z.blitFramebuffer(Ae,He,oe,ge,Re,ut,oe,ge,z.DEPTH_BUFFER_BIT,z.NEAREST)):Dt?z.copyTexSubImage3D(Pe,O,Re,ut,Rt+ji,Ae,He,oe,ge):z.copyTexSubImage2D(Pe,O,Re,ut,Rt+ji,Ae,He,oe,ge);Ue.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Dt?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Pe,O,Re,ut,Rt,oe,ge,Te,Sn,xt,Lt.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Pe,O,Re,ut,Rt,oe,ge,Te,Sn,Lt.data):z.texSubImage3D(Pe,O,Re,ut,Rt,oe,ge,Te,Sn,xt,Lt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,O,Re,ut,oe,ge,Sn,xt,Lt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,O,Re,ut,Lt.width,Lt.height,Sn,Lt.data):z.texSubImage2D(z.TEXTURE_2D,O,Re,ut,oe,ge,Sn,xt,Lt);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ei),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,vt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Kn),z.pixelStorei(z.UNPACK_SKIP_ROWS,ir),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Cn),O===0&&F.generateMipmaps&&z.generateMipmap(Pe),Ue.unbindTexture()},this.copyTextureToTexture3D=function(T,F,X=null,q=null,O=0){return T.isTexture!==!0&&(Mo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,T=arguments[2],F=arguments[3],O=arguments[4]||0),Mo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,X,q,O)},this.initRenderTarget=function(T){Le.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Ue.unbindTexture()},this.resetState=function(){A=0,R=0,C=null,Ue.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var ls=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ur=class extends Dn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Ln,u=Ln,h,m){super(null,o,a,c,l,u,s,r,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Io=class extends Ut{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vr=new je,Jf=new je,Fa=[],Kf=new Oi,X_=new je,xo=new Ce,vo=new Bi,oc=class extends Ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Io(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,X_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vr),Kf.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(Kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,vr),vo.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(i),e.ray.intersectsSphere(vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),Jf.multiplyMatrices(i,vr),xo.matrixWorld=Jf,xo.raycast(e,Fa);for(let o=0,a=Fa.length;o<a;o++){let c=Fa[o];c.instanceId=r,c.object=this,t.push(c)}Fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(s*this.count),s,this.count,No,di));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Qu=class extends zi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ac=new L,cc=new L,jf=new je,_o=new Ro,Oa=new Bi,Yl=new L,Qf=new L,eh=class extends Zt{constructor(e=new ht,t=new Qu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ac.fromBufferAttribute(t,s-1),cc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ac.distanceTo(cc);e.setAttribute("lineDistance",new Be(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;jf.copy(s).invert(),_o.copy(e.ray).applyMatrix4(jf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,m=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=f,p=_-1;g<p;g+=l){let d=u.getX(g),y=u.getX(g+1),b=Ba(this,e,_o,c,d,y);b&&t.push(b)}if(this.isLineLoop){let g=u.getX(_-1),p=u.getX(f),d=Ba(this,e,_o,c,g,p);d&&t.push(d)}}else{let f=Math.max(0,o.start),_=Math.min(m.count,o.start+o.count);for(let g=f,p=_-1;g<p;g+=l){let d=Ba(this,e,_o,c,g,g+1);d&&t.push(d)}if(this.isLineLoop){let g=Ba(this,e,_o,c,_-1,f);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ba(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(ac.fromBufferAttribute(o,s),cc.fromBufferAttribute(o,r),t.distanceSqToSegment(ac,cc,Yl,Qf)>i)return;Yl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Yl);if(!(c<e.near||c>e.far))return{distance:c,point:Qf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var ep=new L,tp=new L,lc=class extends eh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)ep.fromBufferAttribute(t,s),tp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ep.distanceTo(tp);e.setAttribute("lineDistance",new Be(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Po=class extends zi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},np=new je,th=new Ro,za=new Bi,ka=new L,Nr=class extends Zt{constructor(e=new ht,t=new Po){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;np.copy(s).invert(),th.copy(e.ray).applyMatrix4(np);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let m=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let _=m,g=f;_<g;_++){let p=l.getX(_);ka.fromBufferAttribute(h,p),ip(ka,p,c,s,e,t,this)}}else{let m=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=m,g=f;_<g;_++)ka.fromBufferAttribute(h,_),ip(ka,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ip(n,e,t,i,s,r,o){let a=th.distanceSqToPoint(n);if(a<t){let c=new L;th.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],m=i[s+1]-u,f=(o-u)/m;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new he:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,s=[],r=[],o=[],a=new L,c=new je;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),m<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(cn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,_))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(cn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],f*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Lo=class extends Vn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=c-this.aX,f=l-this.aY;c=m*u-f*h+this.aX,l=m*h+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nh=class extends Lo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ph(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let m=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;m*=u,f*=u,s(o,a,m,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ha=new L,Zl=new Ph,$l=new Ph,Jl=new Ph,Fr=class extends Vn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ha.subVectors(s[0],s[1]).add(s[0]),l=Ha);let h=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ha.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(m),f),p=Math.pow(m.distanceToSquared(u),f);g<1e-4&&(g=1),_<1e-4&&(_=g),p<1e-4&&(p=g),Zl.initNonuniformCatmullRom(l.x,h.x,m.x,u.x,_,g,p),$l.initNonuniformCatmullRom(l.y,h.y,m.y,u.y,_,g,p),Jl.initNonuniformCatmullRom(l.z,h.z,m.z,u.z,_,g,p)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(l.x,h.x,m.x,u.x,this.tension),$l.initCatmullRom(l.y,h.y,m.y,u.y,this.tension),Jl.initCatmullRom(l.z,h.z,m.z,u.z,this.tension));return i.set(Zl.calc(c),$l.calc(c),Jl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function q_(n,e){let t=1-n;return t*t*e}function Y_(n,e){return 2*(1-n)*n*e}function Z_(n,e){return n*n*e}function Eo(n,e,t,i){return q_(n,e)+Y_(n,t)+Z_(n,i)}function $_(n,e){let t=1-n;return t*t*t*e}function J_(n,e){let t=1-n;return 3*t*t*n*e}function K_(n,e){return 3*(1-n)*n*n*e}function j_(n,e){return n*n*n*e}function wo(n,e,t,i,s){return $_(n,e)+J_(n,t)+K_(n,i)+j_(n,s)}var uc=class extends Vn{constructor(e=new he,t=new he,i=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(wo(e,s.x,r.x,o.x,a.x),wo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ih=class extends Vn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(wo(e,s.x,r.x,o.x,a.x),wo(e,s.y,r.y,o.y,a.y),wo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hc=class extends Vn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sh=class extends Vn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends Vn{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Eo(e,s.x,r.x,o.x),Eo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fc=class extends Vn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Eo(e,s.x,r.x,o.x),Eo(e,s.y,r.y,o.y),Eo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pc=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(sp(a,c.x,l.x,u.x,h.x),sp(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},rh=Object.freeze({__proto__:null,ArcCurve:nh,CatmullRomCurve3:Fr,CubicBezierCurve:uc,CubicBezierCurve3:ih,EllipseCurve:Lo,LineCurve:hc,LineCurve3:sh,QuadraticBezierCurve:dc,QuadraticBezierCurve3:fc,SplineCurve:pc}),oh=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new rh[s.type]().fromJSON(s))}return this}},ah=class extends oh{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new hc(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new dc(this.currentPoint.clone(),new he(e,t),new he(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new uc(this.currentPoint.clone(),new he(e,t),new he(i,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new pc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Lo(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ch=class n extends ht{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=cn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new L,m=new he,f=new L,_=new L,g=new L,p=0,d=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,f.x=d*1,f.y=-p,f.z=d*0,g.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:p=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,f.x=d*1,f.y=-p,f.z=d*0,_.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),c.push(f.x,f.y,f.z),g.copy(_)}for(let y=0;y<=t;y++){let b=i+y*u*s,M=Math.sin(b),I=Math.cos(b);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*M,h.y=e[A].y,h.z=e[A].x*I,o.push(h.x,h.y,h.z),m.x=y/t,m.y=A/(e.length-1),a.push(m.x,m.y);let R=c[3*A+0]*M,C=c[3*A+1],E=c[3*A+0]*I;l.push(R,C,E)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let M=b+y*e.length,I=M,A=M+e.length,R=M+e.length+1,C=M+1;r.push(I,A,C),r.push(R,C,A)}this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("uv",new Be(a,2)),this.setAttribute("normal",new Be(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},mc=class n extends ch{constructor(e=1,t=1,i=4,s=8){let r=new ah;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},us=class n extends ht{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new L,u=new he;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,m=3;h<=t;h++,m+=3){let f=i+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[m]/e+1)/2,u.y=(o[m+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nt=class n extends ht{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],m=[],f=[],_=0,g=[],p=i/2,d=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Be(h,3)),this.setAttribute("normal",new Be(m,3)),this.setAttribute("uv",new Be(f,2));function y(){let M=new L,I=new L,A=0,R=(t-e)/i;for(let C=0;C<=r;C++){let E=[],S=C/r,D=S*(t-e)+e;for(let k=0;k<=s;k++){let v=k/s,U=v*c+a,W=Math.sin(U),H=Math.cos(U);I.x=D*W,I.y=-S*i+p,I.z=D*H,h.push(I.x,I.y,I.z),M.set(W,R,H).normalize(),m.push(M.x,M.y,M.z),f.push(v,1-S),E.push(_++)}g.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){let S=g[E][C],D=g[E+1][C],k=g[E+1][C+1],v=g[E][C+1];(e>0||E!==0)&&(u.push(S,D,v),A+=3),(t>0||E!==r-1)&&(u.push(D,k,v),A+=3)}l.addGroup(d,A,0),d+=A}function b(M){let I=_,A=new he,R=new L,C=0,E=M===!0?e:t,S=M===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,p*S,0),m.push(0,S,0),f.push(.5,.5),_++;let D=_;for(let k=0;k<=s;k++){let U=k/s*c+a,W=Math.cos(U),H=Math.sin(U);R.x=E*H,R.y=p*S,R.z=E*W,h.push(R.x,R.y,R.z),m.push(0,S,0),A.x=W*.5+.5,A.y=H*.5*S+.5,f.push(A.x,A.y),_++}for(let k=0;k<s;k++){let v=I+k,U=D+k;M===!0?u.push(U,U+1,v):u.push(U+1,U,v),C+=3}l.addGroup(d,C,M===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gc=class n extends Nt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xc=class n extends ht{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new L,M=new L,I=new L;for(let A=0;A<t.length;A+=3)f(t[A+0],b),f(t[A+1],M),f(t[A+2],I),c(b,M,I,y)}function c(y,b,M,I){let A=I+1,R=[];for(let C=0;C<=A;C++){R[C]=[];let E=y.clone().lerp(M,C/A),S=b.clone().lerp(M,C/A),D=A-C;for(let k=0;k<=D;k++)k===0&&C===A?R[C][k]=E:R[C][k]=E.clone().lerp(S,k/D)}for(let C=0;C<A;C++)for(let E=0;E<2*(A-C)-1;E++){let S=Math.floor(E/2);E%2===0?(m(R[C][S+1]),m(R[C+1][S]),m(R[C][S])):(m(R[C][S+1]),m(R[C+1][S+1]),m(R[C+1][S]))}}function l(y){let b=new L;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function u(){let y=new L;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let M=p(y)/2/Math.PI+.5,I=d(y)/Math.PI+.5;o.push(M,1-I)}_(),h()}function h(){for(let y=0;y<o.length;y+=6){let b=o[y+0],M=o[y+2],I=o[y+4],A=Math.max(b,M,I),R=Math.min(b,M,I);A>.9&&R<.1&&(b<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),I<.2&&(o[y+4]+=1))}}function m(y){r.push(y.x,y.y,y.z)}function f(y,b){let M=y*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function _(){let y=new L,b=new L,M=new L,I=new L,A=new he,R=new he,C=new he;for(let E=0,S=0;E<r.length;E+=9,S+=6){y.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),A.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),I.copy(y).add(b).add(M).divideScalar(3);let D=p(I);g(A,S+0,y,D),g(R,S+2,b,D),g(C,S+4,M,D)}}function g(y,b,M,I){I<0&&y.x===1&&(o[b]=y.x-1),M.x===0&&M.z===0&&(o[b]=I/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Or=class n extends xc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},vc=class n extends xc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Br=class n extends ht{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,m=(t-e)/s,f=new L,_=new he;for(let g=0;g<=s;g++){for(let p=0;p<=i;p++){let d=r+p/i*o;f.x=h*Math.cos(d),f.y=h*Math.sin(d),c.push(f.x,f.y,f.z),l.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,u.push(_.x,_.y)}h+=m}for(let g=0;g<s;g++){let p=g*(i+1);for(let d=0;d<i;d++){let y=d+p,b=y,M=y+i+1,I=y+i+2,A=y+1;a.push(b,M,A),a.push(M,I,A)}}this.setIndex(a),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var pt=class n extends ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new L,m=new L,f=[],_=[],g=[],p=[];for(let d=0;d<=i;d++){let y=[],b=d/i,M=0;d===0&&o===0?M=.5/t:d===i&&c===Math.PI&&(M=-.5/t);for(let I=0;I<=t;I++){let A=I/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+b*a),_.push(h.x,h.y,h.z),m.copy(h).normalize(),g.push(m.x,m.y,m.z),p.push(A+M,1-b),y.push(l++)}u.push(y)}for(let d=0;d<i;d++)for(let y=0;y<t;y++){let b=u[d][y+1],M=u[d][y],I=u[d+1][y],A=u[d+1][y+1];(d!==0||o>0)&&f.push(b,M,A),(d!==i-1||c<Math.PI)&&f.push(M,I,A)}this.setIndex(f),this.setAttribute("position",new Be(_,3)),this.setAttribute("normal",new Be(g,3)),this.setAttribute("uv",new Be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gi=class n extends ht{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new L,h=new L,m=new L;for(let f=0;f<=i;f++)for(let _=0;_<=s;_++){let g=_/s*r,p=f/i*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(g),h.y=(e+t*Math.cos(p))*Math.sin(g),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),m.subVectors(h,u).normalize(),c.push(m.x,m.y,m.z),l.push(_/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let _=1;_<=s;_++){let g=(s+1)*f+_-1,p=(s+1)*(f-1)+_-1,d=(s+1)*(f-1)+_,y=(s+1)*f+_;o.push(g,p,y),o.push(p,d,y)}this.setIndex(o),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var _c=class n extends ht{constructor(e=new fc(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new he,u=new L,h=[],m=[],f=[],_=[];g(),this.setIndex(_),this.setAttribute("position",new Be(h,3)),this.setAttribute("normal",new Be(m,3)),this.setAttribute("uv",new Be(f,2));function g(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),y(),d()}function p(b){u=e.getPointAt(b/t,u);let M=o.normals[b],I=o.binormals[b];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,C=Math.sin(R),E=-Math.cos(R);c.x=E*M.x+C*I.x,c.y=E*M.y+C*I.y,c.z=E*M.z+C*I.z,c.normalize(),m.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let I=(s+1)*(b-1)+(M-1),A=(s+1)*b+(M-1),R=(s+1)*b+M,C=(s+1)*(b-1)+M;_.push(I,A,C),_.push(A,R,C)}}function y(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)l.x=b/t,l.y=M/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new rh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var xi=class extends zi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yp,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Va(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Q_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var zr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lh=class extends zr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qd,endingEnd:Qd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ef:r=e,a=2*t-i;break;case tf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ef:o=e,c=2*i-t;break;case tf:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,f=this._weightNext,_=(i-t)/(s-t),g=_*_,p=g*_,d=-m*p+2*m*g-m*_,y=(1+m)*p+(-1.5-2*m)*g+(-.5+m)*_+1,b=(-1-f)*p+(1.5+f)*g+.5*_,M=f*p-f*g;for(let I=0;I!==a;++I)r[I]=d*o[u+I]+y*o[l+I]+b*o[c+I]+M*o[h+I];return r}},uh=class extends zr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let m=0;m!==a;++m)r[m]=o[l+m]*h+o[c+m]*u;return r}},hh=class extends zr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ni=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Va(t,this.TimeBufferType),this.values=Va(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Va(e.times,Array),values:Va(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Za:t=this.InterpolantFactoryMethodDiscrete;break;case Ou:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return Ou;case this.InterpolantFactoryMethodSmooth:return vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Q_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,m=h-i,f=h+i;for(let _=0;_!==i;++_){let g=t[h+_];if(g!==t[m+_]||g!==t[f+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,m=o*i;for(let f=0;f!==i;++f)t[m+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Ou;var Fs=class extends ni{constructor(e,t,i){super(e,t,i)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Za;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends ni{};dh.prototype.ValueTypeName="color";var fh=class extends ni{};fh.prototype.ValueTypeName="number";var ph=class extends zr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)pi.slerpFlat(r,0,o,l-a,o,l,c);return r}},yc=class extends ni{InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}};yc.prototype.ValueTypeName="quaternion";yc.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends ni{constructor(e,t,i){super(e,t,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Za;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends ni{};mh.prototype.ValueTypeName="vector";var gh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=l.length;h<m;h+=2){let f=l[h],_=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null}}},ey=new gh,xh=class{constructor(e){this.manager=e!==void 0?e:ey,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xh.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Do=class extends kr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kl=new je,rp=new L,op=new L,Uo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;rp.setFromMatrixPosition(e.matrixWorld),t.position.copy(rp),op.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(op),t.updateMatrixWorld(),Kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vh=class extends Uo{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Ja*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Mc=class extends kr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ap=new je,yo=new L,jl=new L,_h=class extends Uo{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),yo.setFromMatrixPosition(e.matrixWorld),i.position.copy(yo),jl.copy(i.position),jl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(jl),i.updateMatrixWorld(),s.makeTranslation(-yo.x,-yo.y,-yo.z),ap.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ap)}},Bs=class extends kr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yh=class extends Uo{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Lh="\\[\\]\\.:\\/",ty=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",ny="[^"+Lh.replace("\\.","")+"]",iy=/((?:WC+[\/:])*)/.source.replace("WC",Dh),sy=/(WCOD+)?/.source.replace("WCOD",ny),ry=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),oy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),ay=new RegExp("^"+iy+sy+ry+oy+"$"),cy=["material","materials","bones","map"],Mh=class{constructor(e,t,i){let s=i||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ty,"")}static parseTrackName(e){let t=ay.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Mh;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function wc(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ht,l=0;for(let u=0;u<n.length;++u){let h=n[u],m=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let m=0;m<n.length;++m){let f=n[m].index;for(let _=0;_<f.count;++_)h.push(f.getX(_)+u);u+=n[m].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Pp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let m=0;m<h;++m){let f=[];for(let g=0;g<o[u].length;++g)f.push(o[u][g][m]);let _=Pp(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(_)}}return c}function Pp(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ut(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let m=0,f=u.count;m<f;m++)for(let _=0;_<t;_++){let g=u.getComponent(m,_);a.setComponent(m+h,_,g)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Lp(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},u=[],h=["getX","getY","getZ","getW"],m=["setX","setY","setZ","setW"];for(let y=0,b=a.length;y<b;y++){let M=a[y],I=n.attributes[M];c[M]=new I.constructor(new I.array.constructor(I.count*I.itemSize),I.itemSize,I.normalized);let A=n.morphAttributes[M];A&&(l[M]||(l[M]=[]),A.forEach((R,C)=>{let E=new R.array.constructor(R.count*R.itemSize);l[M][C]=new R.constructor(E,R.itemSize,R.normalized)}))}let f=e*.5,_=Math.log10(1/e),g=Math.pow(10,_),p=f*g;for(let y=0;y<r;y++){let b=i?i.getX(y):y,M="";for(let I=0,A=a.length;I<A;I++){let R=a[I],C=n.getAttribute(R),E=C.itemSize;for(let S=0;S<E;S++)M+=`${~~(C[h[S]](b)*g+p)},`}if(M in t)u.push(t[M]);else{for(let I=0,A=a.length;I<A;I++){let R=a[I],C=n.getAttribute(R),E=n.morphAttributes[R],S=C.itemSize,D=c[R],k=l[R];for(let v=0;v<S;v++){let U=h[v],W=m[v];if(D[W](o,C[U](b)),E)for(let H=0,K=E.length;H<K;H++)k[H][W](o,E[H][U](b))}}t[M]=o,u.push(o),o++}}let d=n.clone();for(let y in n.attributes){let b=c[y];if(d.setAttribute(y,new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)),y in l)for(let M=0;M<l[y].length;M++){let I=l[y][M];d.morphAttributes[y][M]=new I.constructor(I.array.slice(0,o*I.itemSize),I.itemSize,I.normalized)}}return d.setIndex(u),d}function Dp(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,s=[new L,new L,new L],r=new L,o=new L,a=new L,c=new L;function l(g){let p=~~(g.x*i),d=~~(g.y*i),y=~~(g.z*i);return`${p},${d},${y}`}let u=n.index?n.toNonIndexed():n,h=u.attributes.position,m={};for(let g=0,p=h.count/3;g<p;g++){let d=3*g,y=s[0].fromBufferAttribute(h,d+0),b=s[1].fromBufferAttribute(h,d+1),M=s[2].fromBufferAttribute(h,d+2);r.subVectors(M,b),o.subVectors(y,b);let I=new L().crossVectors(r,o).normalize();for(let A=0;A<3;A++){let R=s[A],C=l(R);C in m||(m[C]=[]),m[C].push(I)}}let f=new Float32Array(h.count*3),_=new Ut(f,3,!1);for(let g=0,p=h.count/3;g<p;g++){let d=3*g,y=s[0].fromBufferAttribute(h,d+0),b=s[1].fromBufferAttribute(h,d+1),M=s[2].fromBufferAttribute(h,d+2);r.subVectors(M,b),o.subVectors(y,b),a.crossVectors(r,o).normalize();for(let I=0;I<3;I++){let A=s[I],R=l(A),C=m[R];c.set(0,0,0);for(let E=0,S=C.length;E<S;E++){let D=C[E];a.dot(D)>t&&c.add(D)}c.normalize(),_.setXYZ(d+I,c.x,c.y,c.z)}}return u.setAttribute("normal",_),u}var{PI:Se,sin:rn,cos:Tn,abs:ii,min:Ac,max:ly,sign:Uh,floor:uy,hypot:SM,atan2:hy}=Math,Nh=(n,e,t)=>n+(e-n)*t,Tc=4242,te=(n=0,e=1)=>(Tc=Tc*16807%2147483647,n+Tc/2147483647*(e-n)),Un=n=>{Tc=n},dt=(n,e,t)=>n.map((i,s)=>Nh(i,e[s],t)),hs=1908257,Ft=7828330,Gn=3816255,Up=n=>{let e=0;for(let t=0;t<n.length;t+=9){let[i,s,r,o,a,c,l,u,h]=n.slice(t,t+9);e+=i*(a*h-c*u)-s*(o*h-c*l)+r*(o*u-a*l)}if(e<0)for(let t=0;t<n.length;t+=9)for(let i=0;i<3;i++){let s=n[t+3+i];n[t+3+i]=n[t+6+i],n[t+6+i]=s}return n},Qe=class{constructor(){this.parts=[]}add(e,t,i=1,s=.7){e.deleteAttribute("uv"),e.deleteAttribute("normal"),e.index&&(e=e.toNonIndexed()),s?e=Dp(e,s):e.computeVertexNormals();let r=new ve(t),o=e.attributes.position.count,a=new Float32Array(o*3);for(let c=0;c<o;c++)a[c*3]=r.r*i,a[c*3+1]=r.g*i,a[c*3+2]=r.b*i;return e.setAttribute("color",new Ut(a,3)),this.parts.push(e),this}box(e,t,i,s,r,o,a,c=1,l=0,u=.14,h=0,m=0){let f=Ac(s,r,o)*u,_=s/2,g=r/2,p=o/2,d=[],y=(C,E,S)=>d.push(new L(C,E,S))-1,b={};for(let C of[-1,1])for(let E of[-1,1])for(let S of[-1,1])b[[C,E,S]]=[y(C*_,E*(g-f),S*(p-f)),y(C*(_-f),E*g,S*(p-f)),y(C*(_-f),E*(g-f),S*p)];let M=[],I=(C,E,S)=>{let D=d[C],k=d[E],v=d[S];k.clone().sub(D).cross(v.clone().sub(D)).dot(D.clone().add(k).add(v))<0?M.push(...D,...v,...k):M.push(...D,...k,...v)},A=(C,E,S,D)=>{I(C,E,S),I(C,S,D)};for(let C of[-1,1])A(b[[C,-1,-1]][0],b[[C,1,-1]][0],b[[C,1,1]][0],b[[C,-1,1]][0]),A(b[[-1,C,-1]][1],b[[1,C,-1]][1],b[[1,C,1]][1],b[[-1,C,1]][1]),A(b[[-1,-1,C]][2],b[[1,-1,C]][2],b[[1,1,C]][2],b[[-1,1,C]][2]);for(let C of[-1,1])for(let E of[-1,1]){A(b[[C,E,-1]][0],b[[C,E,1]][0],b[[C,E,1]][1],b[[C,E,-1]][1]),A(b[[C,-1,E]][0],b[[C,1,E]][0],b[[C,1,E]][2],b[[C,-1,E]][2]),A(b[[-1,C,E]][1],b[[1,C,E]][1],b[[1,C,E]][2],b[[-1,C,E]][2]);for(let S of[-1,1])I(...b[[C,E,S]])}let R=new ht;return R.setAttribute("position",new Be(M,3)),m&&R.rotateX(m),h&&R.rotateY(h),l&&R.rotateZ(l),this.add(R.translate(e,t,i),a,c,0)}tube(e,t,i,s,r,o,a,c=20,l=!1,u){let h=new Nt(r,s,o,c,1,l);return h.rotateX(Se/2),this.add(h.translate(e,t,i),a,u)}loft(e,t,i=28,s){let r=[],o=l=>Array.from({length:i},(u,h)=>{let m=h/i*Se*2,f=2/(l[5]||2.4),_=Tn(m),g=rn(m);return[l[1]+Uh(_)*ii(_)**f*l[3],l[2]+Uh(g)*ii(g)**f*l[4],l[0]]}),a=e.map(o);for(let l=0;l<a.length-1;l++)for(let u=0;u<i;u++){let h=(u+1)%i,m=a[l][u],f=a[l][h],_=a[l+1][h],g=a[l+1][u];r.push(...m,...f,..._,...m,..._,...g)}for(let[l,u,h]of[[a[0],e[0],1],[a.at(-1),e.at(-1),0]])for(let m=0;m<i;m++){let f=l[m],_=l[(m+1)%i],g=[u[1],u[2],u[0]];h?r.push(...g,..._,...f):r.push(...g,...f,..._)}let c=new ht;return c.setAttribute("position",new Be(r,3)),this.add(c,t,s,.8)}wing(e,t,i,s){let r=[[-.5,0],[-.4,.3],[-.12,.5],[.2,.4],[.5,.06],[.5,-.06],[.2,-.3],[-.12,-.42],[-.4,-.26]],o=ii(t[1]-e[1])>ii(t[0]-e[0]),a=g=>r.map(([p,d])=>o?[g[0]+d*g[4],g[1],g[2]+p*g[3]]:[g[0],g[1]+d*g[4],g[2]+p*g[3]]),c=a(e),l=a(t),u=[],h=r.length,m=o?t[1]>e[1]:t[0]<e[0],f=(g,p,d,y)=>m?u.push(...g,...p,...d,...g,...d,...y):u.push(...g,...y,...d,...g,...d,...p);o&&(m=!m);for(let g=0;g<h;g++)f(c[g],c[(g+1)%h],l[(g+1)%h],l[g]);for(let[g,p]of[[l,1],[c,0]])for(let d=1;d<h-1;d++)(p?m:!m)?u.push(...g[0],...g[d],...g[d+1]):u.push(...g[0],...g[d+1],...g[d]);let _=new ht;return _.setAttribute("position",new Be(Up(u),3)),this.add(_,i,s,.6)}pipe(e,t,i,s=6){let r=new Fr(e.map(o=>new L(...o)));return this.add(new _c(r,e.length*5,t,s),i)}greeble(e,t,i,s,r,o,a,c=1,l=1){for(let u=0;u<e;u++){let h=te(t,i),m=te(s,r),f=te(),_=te(.08,.26)*c,g=o+_*.3*l;if(f<.16)this.tube(h,g,m,.06*c,.06*c,te(.4,1)*c,Ft,6);else if(f<.26){let p=new Nt(.12*c,.14*c,_,10);this.add(p.translate(h,g,m),Gn)}else this.box(h,g,m,te(.12,.5)*c,_,te(.12,.6)*c,f<.5?5657678:f<.53?9252632:a)}return this}mirror(e){for(let t of[-1,1])e(t);return this}done(){return wc(this.parts)}},Oo=(n,e,t,i,s,r,o=1)=>{for(let[a,c,l,u]of[[0,.36,5,.02],[.36,.62,1.9,-.03],[.62,.98,.5,-.08]])n.add(new Br(a*s,c*s,26).translate(e,t,i+u),r,l*o,0)};function dy(n,e,t,i,s,r,o,a,c,l,u){let h=r-s;n.loft([[s,t,i,o*.74,o*.74,2],[s+.12,t,i,o*.86,o*.86,2],[s+h*.3,t,i,o,o,2],[s+h*.72,t,i,o*1.04,o*1.04,2],[s+h*.8,t,i,o*.97,o*.97,2]],a,24),n.add(new Nt(o*.64,o*.4,.7,20,1,!0).scale(-1,1,1).rotateX(-Se/2).translate(t,i,s+.3),hs),n.add(new us(o*.66,20).rotateY(Se).translate(t,i,s+.16),526603),n.add(new gc(o*.3,o*.9,14).rotateX(-Se/2).translate(t,i,s+.02),Ft);for(let p=0;p<12;p++){let d=p/12*Se*2;n.box(t+Tn(d)*o*.5,i+rn(d)*o*.5,s+.1,o*.34,.025,.12,5000528,1,d)}for(let[p,d,y]of[[.16,.1,c],[.34,.05,hs],[.6,.05,hs],[.79,.16,Ft]])n.tube(t,i,s+h*p,o*1.05,o*1.05,d,y,24);let m=s+h*.8,f=h*.2+.55;n.add(new Nt(o*.8,o*.99,f,24,1,!0).rotateX(Se/2).translate(t,i,m+f/2),Gn),n.add(new Nt(o*.72,o*.9,f,24,1,!0).scale(-1,1,1).rotateX(Se/2).translate(t,i,m+f/2),789518);for(let p=0;p<16;p++){let d=p/16*Se*2,y=new gn(o*.27,.07,f*1.02);y.rotateX(o*.19/f),y.translate(0,o*.91,0),y.rotateZ(d),n.add(y.translate(t,i,m+f/2),p%2?5986127:4604733,1,0)}u.en>0&&n.tube(t,i,m+f*.5,o*1.02,o*.96,.1,c,24),u.en>1&&n.tube(t,i,m+f*.78,o*.96,o*.9,.1,c,24),Oo(e,t,i,m+f*.42,o*.8,l);for(let p=0;p<8;p++){let d=p/8*Se*2+.2;e.box(t+Tn(d)*o*.55,i+rn(d)*o*.55,m+f*.46,o*.3,.03,.05,328965,1,d)}let _=Uh(t)||1;n.pipe([[t+_*o*.5,i+o*.92,s+h*.2],[t+_*o*.62,i+o*.94,s+h*.45],[t+_*o*.5,i+o*1,s+h*.74]],.05,Ft),n.pipe([[t-_*o*.45,i+o*.98,s+h*.28],[t-_*o*.38,i+o*1.06,s+h*.5],[t-_*o*.5,i+o*.98,s+h*.72]],.04,9255452);let g=5+u.cool*3;for(let p=0;p<g;p++)n.box(t,i+o*1.06,s+h*(.36+p/g*.3),o*.5,o*(.2+u.cool*.14),.05,u.cool?10467012:6183764);for(let p=0;p<22;p++){let d=te(.1,Se-.1),y=te(.2,.74);n.box(t+Tn(d)*o*1.02,i+rn(d)*o*1.02,s+h*y,te(.08,.24),.07,te(.1,.42),te()<.4?5657678:a,.9,d-Se/2)}return[t,i,m+f*.8,o]}var ks=(...n)=>new L(...n),Np=(n,e)=>rn(n*3.1+e*7.3)*.5+rn(n*5.7-e*12.1+1.3)*.3+rn(n*2.3+e*23.7+4)*.2;function mt(n,e,t,i=.05,s=18,r=26){let o=new Fr(e.map(h=>ks(h[0],h[1],h[2])),!1,"centripetal"),a=e.length-1,c=[],l=[];for(let h=0;h<=r;h++){let m=h/r,f=o.getPoint(m),_=o.getTangent(m),g=Ac(a-1e-6,m*a),p=uy(g),d=g-p,y=d*d*(3-2*d),b=Nh(e[p][3],e[p+1][3],y),M=Nh(e[p][4]??e[p][3],e[p+1][4]??e[p+1][3],y),I=ks().crossVectors(_,ii(_.z)>.85?ks(0,1,0):ks(0,0,1)).normalize(),A=ks().crossVectors(I,_).normalize();l.push(Array.from({length:s},(R,C)=>{let E=C/s*Se*2,S=1+i*Np(E,m*1.6+e[0][0]);return f.clone().addScaledVector(I,Tn(E)*b*S).addScaledVector(A,rn(E)*M*S).toArray()}))}for(let h=0;h<r;h++)for(let m=0;m<s;m++){let f=(m+1)%s;c.push(...l[h][m],...l[h][f],...l[h+1][f],...l[h][m],...l[h+1][f],...l[h+1][m])}for(let[h,m]of[[l[0],e[0]],[l[r],e[a]]])for(let f=0;f<s;f++){let _=(f+1)%s;h===l[0]?c.push(m[0],m[1],m[2],...h[_],...h[f]):c.push(m[0],m[1],m[2],...h[f],...h[_])}let u=new ht;return u.setAttribute("position",new Be(Up(c),3)),n.add(u,t,1,1.1)}function fy(n,e,t,i,s,r){let o=new Qe;o.add(new pt(.046,14,10).scale(.55,1.05,.92).translate(0,-.045,0),s);for(let c=0;c<4;c++){let l=-.032+c*.021,u=[.9,1,.96,.78][c],h=r;mt(o,[[0,-.082,l,.0105],[-i*.012*h*2,-.082-.036*u,l,.0102],[-i*.034*h*1.5,-.082-.036*u-.024*u*(1-h*.9),l,.0092],[-i*.052*h,-.084-.036*u-.034*u*(1-h*1.7),l,.0075]],s,0,8,8)}mt(o,[[0,-.028,-.036,.014],[-i*.02,-.055,-.058,.0125],[-i*.03,-.085,-.056,.009]],s,0,8,7);let a=new pi().setFromUnitVectors(ks(0,-1,0),ks(...t).normalize());for(let c of o.parts)c.applyQuaternion(a),c.translate(...e),n.parts.push(c)}var py=(n,e)=>{let t=n.attributes.position,i=n.attributes.color,s=new ve;for(let r=0;r<t.count;r++){let o=e(t.getX(r),t.getY(r),t.getZ(r));o&&(s.set(o[0]).lerp(new ve(i.getX(r),i.getY(r),i.getZ(r)),1-o[1]),i.setXYZ(r,s.r,s.g,s.b))}};function my(n){let e=new Qe,t=(r,o,a,c,l,u)=>Math.exp(-(((r-a)/l)**2+((o-c)/u)**2)),i=new pt(1,64,48),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r),l=c<0?Ac(1,-c*1.6):0,u=ii(o),h=0,m=a;if(l&&(h+=t(o,a,0,-.1,.1,.2)*.13+t(o,a,0,-.2,.13,.085)*.13,h-=t(u,a,.36,.04,.17,.1)*.085,h+=t(u,a,.34,.2,.24,.06)*.045,h+=t(u,a,.5,-.14,.18,.13)*.035,h+=t(o,a,0,-.5,.2,.045)*.055+t(o,a,0,-.42,.19,.035)*.045,h-=t(o,a,0,-.458,.2,.014)*.035,h+=t(o,a,0,-.78,.22,.13)*.1,h-=t(o,a,0,-.62,.2,.05)*.02),a<0){let f=(-a)**1.6;o*=1-.3*f,c>0?c*=1-.45*f:c*=1+.1*f}else o*=1+.05*rn(a*Se);s.setXYZ(r,o*.079,m*.121,(c-h*l)*.099+.006)}e.add(i,n.skin,1,1.6),py(e.parts[0],(r,o,a)=>{if(a>-.03)return 0;let c=Math.exp(-(((ii(r)-.042)/.02)**2)-((o+.022)/.022)**2)+Math.exp(-((r/.014)**2)-((o+.024)/.012)**2),l=n.beard&&o<-.03?Ac(1,(-.03-o)*34)*n.beard*(ii(o+.057)<.012&&ii(r)<.024?.35:1):0;return l>.05?[n.hair,l]:c>.2?[12873818,c*.22]:0});for(let r of[-1,1])e.add(new pt(.0118,18,14).translate(r*.0285,.004,-.0772),14209995),e.add(new pt(.0058,14,10).scale(1,1,.45).translate(r*.0278,.0038,-.0874),n.eye),e.add(new pt(.0029,10,8).scale(1,1,.45).translate(r*.0277,.0038,-.0896),328965),e.add(new pt(.0134,20,12,0,Se*2,0,Se*.47).rotateX(-.78).translate(r*.0285,.0042,-.0772),n.skin),e.add(new pt(.0132,20,12,0,Se*2,Se*.62,Se*.38).rotateX(.42).translate(r*.0285,.0038,-.0772),n.skin),mt(e,[[r*.0165,.0068,-.0855,9e-4],[r*.028,.0095,-.0905,.0013],[r*.0405,.0062,-.0845,9e-4]],1511436,0,6,8),mt(e,[[r*.012,.0245,-.0955,.0026],[r*.029,.0285,-.0945,.0034],[r*.046,.021,-.083,.0018]],n.hair,.2,8,8),e.add(new gi(.017,.0058,8,16).scale(.7,1.2,1).rotateY(r*1.35).translate(r*.0815,-.004,.008),n.skin),e.add(new pt(.013,10,8).scale(.5,1.2,.9).translate(r*.0775,-.004,.01),n.skin);{let r=new ve(n.skin).lerp(new ve(9058868),.5).getHex(),o=new ve(n.skin).lerp(new ve(2099720),.75).getHex(),a=n.lz||-.1038;mt(e,[[-.021,-.0565,a+.0115,.0012,.002],[-.008,-.0525,a+.0015,.0026,.0034],[0,-.0535,a+8e-4,.0024,.0034],[.008,-.0525,a+.0015,.0026,.0034],[.021,-.0565,a+.0115,.0012,.002]],r,0,8,14),mt(e,[[-.019,-.0585,a+.0115,.0012,.002],[0,-.0625,a+.0012,.0036,.004],[.019,-.0585,a+.0115,.0012,.002]],r,0,8,12),mt(e,[[-.0215,-.057,a+.0105,8e-4],[0,-.0573,a-2e-4,.0011],[.0215,-.057,a+.0105,8e-4]],o,0,6,10)}{let r=n.hat?.93:1,o=new pt(1,40,26,0,Se*2,0,Se*.62),a=o.attributes.position;for(let c=0;c<a.count;c++){let l=a.getX(c),u=a.getY(c),h=a.getZ(c),m=h<-.25?ly(0,.52-u):0,f=1.055+.02*Np(l*5,h*4)-(m>0?.22:0)-(u<0?.03:0);a.setXYZ(c,l*.0815*f,u*.1225*f*r+.003,h*.1025*f+.009)}e.add(o,n.hair,1,1)}if(mt(e,[[0,-.07,.022,.054,.056],[0,-.13,.026,.05,.052],[0,-.2,.03,.062,.06]],n.skin,0,18,8),n.hat==="cap"){let r=new pt(.0925,30,14,0,Se*2,0,Se*.5).scale(.98,.98,1.2).translate(0,.034,.008);e.add(r,n.hatc),mt(e,[[-.062,.036,-.082,.005,.004],[0,.037,-.1,.005,.004],[.062,.036,-.082,.005,.004]],n.hatc,0,8,10);let o=new Nt(.078,.078,.006,28,1,!1,Se/2,Se).scale(.95,1,1).rotateX(.16).translate(0,.034,-.082);e.add(o,2303015),e.add(new pt(.007,8,6).translate(0,.119,.008),n.hatc)}if(n.hat==="hard"){e.add(new pt(.106,32,14,0,Se*2,0,Se*.5).scale(.96,.92,1.16).translate(0,.034,.006),n.hatc),e.add(new Nt(.112,.117,.009,32).scale(.95,1,1.18).translate(0,.034,-.004),n.hatc);for(let r of[-.03,0,.03])mt(e,[[r,.07,-.112,.006],[r*1.05,.134,-.03,.007],[r,.1,.1,.006]],n.hatc,0,8,12);e.box(0,.07,-.122,.036,.03,.016,2500394,1,0,.3)}if(n.gog){mt(e,[[-.086,.052,-.02,.0085,.004],[0,.06,.112,.0085,.004],[.086,.052,-.02,.0085,.004]],1776670,0,8,18);for(let r of[-1,1])e.add(new gi(.024,.0065,8,20).rotateY(r*-.28).translate(r*.034,.058,-.112),5592666),e.add(new us(.023,18).rotateY(Se-r*.28).translate(r*.0345,.058,-.115),2576478)}if(n.ears){mt(e,[[-.09,.01,.012,.007,.01],[-.07,.12,.012,.007,.012],[0,.152,.012,.007,.012],[.07,.12,.012,.007,.012],[.09,.01,.012,.007,.01]],2237222,0,8,22);for(let r of[-1,1])e.add(new Nt(.031,.035,.032,18).rotateZ(Se/2).scale(1,1.2,1).translate(r*.099,-.004,.01),n.ears);mt(e,[[.1,-.02,-.012,.003],[.085,-.05,-.07,.003],[.04,-.058,-.112,.003]],2237222,0,6,10),e.add(new pt(.008,8,6).translate(.036,-.058,-.113),1052947)}return e.done()}var gy={tablet:{hip:.93,lean:.03,L:{k:[-.11,.5,-.035],a:[-.13,.1,.03]},R:{k:[.13,.5,-.02],a:[.16,.1,.05]},l:{e:[-.27,1.13,.03],w:[-.13,1.13,-.25],d:[.75,.1,-.6],g:.5},r:{e:[.27,1.12,0],w:[.1,1.2,-.27],d:[-.6,.15,-.75],g:.3}},hips:{hip:.93,lean:0,L:{k:[-.125,.5,-.03],a:[-.17,.1,.03]},R:{k:[.14,.5,-.05],a:[.2,.1,-.02]},l:{e:[-.39,1.17,.1],w:[-.2,.99,-.02],d:[.7,-.5,-.3],g:.35},r:{e:[.24,1.12,.03],w:[.27,.87,-.07],d:[.05,-1,-.18],g:.75}},helmet:{hip:.93,lean:-.02,L:{k:[-.11,.5,-.03],a:[-.14,.1,.03]},R:{k:[.12,.5,-.045],a:[.17,.1,0]},l:{e:[-.36,1.14,.05],w:[-.3,.96,-.17],d:[.55,-.35,-.75],g:.45},r:{e:[.27,1.12,.035],w:[.27,.86,-.05],d:[-.02,-1,-.12],g:.4}},kneel:{hip:.5,lean:.34,L:{k:[-.13,.53,-.4],a:[-.13,.1,-.37]},R:{k:[.14,.09,-.1],a:[.14,.1,.34],toe:1},l:{e:[-.27,.73,-.2],w:[-.09,.735,-.42],d:[.45,-.1,-.85],g:.8},r:{e:[.28,.72,-.17],w:[.11,.8,-.41],d:[-.2,-.1,-.95],g:.85}}};function Fp(n){Un(n.seed||3);let e=new Qe,t=gy[n.pose],i=n.suit,s=n.trim,r=t.hip,o=r-.93,a=14278112,c=n.glove||2762274,l=Tn(t.lean),u=rn(t.lean),h=(y,b,M)=>{let I=b-.93;return[y,r+I*l-M*u*0,M*l-I*u]},m=(y,b)=>{let M=[y*.092,r+0,0],I=b.k,A=b.a,R=dt(M,I,.5),C=dt(I,A,.42);mt(e,[[M[0],M[1]+.03,M[2],.098,.108],[R[0],R[1],R[2]+.005,.09,.098],[I[0],I[1],I[2],.068,.072],[C[0],C[1],C[2]+.018,.068,.074],[A[0],A[1]+(b.toe?0:.06),A[2],.06,.062]],i,.075,20,34);{let v=dt(I,A,.52),U=dt(I,A,.6);mt(e,[[...v,.0715,.0765],[...U,.0705,.0755]],a,0,20,3)}e.box(I[0],I[1]+(b.toe?.01:-.005),I[2]-(r<.6&&!b.toe?.06:.062),.1,.13,.035,2829359,1,0,.3,0,r<.6&&!b.toe?-.5:0);let E=b.toe,S=A[0],D=A[2],k=new Qe;mt(k,[[0,.16,.01,.062,.066],[0,.09,.012,.056,.064],[0,.05,0,.052,.066]],n.boot,.04,16,12),k.loft([[.075,0,.045,.035,.04,2.6],[.04,0,.05,.046,.05,2.8],[-.04,0,.05,.047,.05,2.8],[-.12,0,.038,.05,.037,2.8],[-.185,0,.034,.044,.03,2.6],[-.215,0,.03,.022,.018,2.2]].reverse(),n.boot,20),k.loft([[-.222,0,.009,.026,.009,3],[-.18,0,.009,.05,.009,3],[-.09,0,.009,.055,.009,3],[.05,0,.009,.05,.009,3],[.085,0,.009,.034,.009,3]],1315862,20);for(let v=0;v<5;v++)mt(k,[[-.03,.07+v*.014,-.075+v*.016,.0035],[0,.083+v*.014,-.082+v*.016,.0035],[.03,.07+v*.014,-.075+v*.016,.0035]],12104356,0,6,5);for(let v of k.parts)E?v.rotateX(-1.25):v.rotateY(-y*.16),v.translate(S,E?.1:A[1]-.1,D),e.parts.push(v)};m(-1,t.L),m(1,t.R);let f=(y,b,M,I=0)=>[...h(0,y,I),b,M];mt(e,[f(.86,.13,.1),f(.95,.168,.122),f(1.05,.152,.112),f(1.18,.168,.122,-.006),f(1.31,.186,.122,-.004),f(1.4,.17,.1,.005),f(1.455,.085,.078,.02)],i,.04,32,40);for(let y of[1.13,1.27])mt(e,[f(y,y>1.2?.186:.1655,.1255,-.005),f(y+.035,y>1.2?.188:.1695,.1255,-.005)],a,0,32,3);mt(e,[f(.975,.172,.127),f(1.018,.165,.122)],1907739,0,32,3),e.box(...h(0,.997,-.124),.05,.038,.016,12101752,1,0,.3,0,t.lean),mt(e,[f(1.42,.1,.09,.018),f(1.485,.073,.073,.022)],s,.03,22,6),mt(e,[[...h(0,1.44,-.066),.0055],[...h(0,1.3,-.126),.0055],[...h(0,1.05,-.116),.0055]],12171700,0,6,12),e.box(...h(-.085,1.215,-.118),.085,.09,.018,i,.82,0,.3,.2,t.lean).box(...h(-.085,1.255,-.129),.089,.02,.008,s,1,0,.3,.2,t.lean).box(...h(.082,1.232,-.126),.058,.038,.008,15790056,1,0,.2,-.2,t.lean).box(...h(.082,1.24,-.131),.04,.008,.004,3112918,1,0,0,-.2,t.lean);for(let[y,b,M,I]of[[-.165,.06,.11,3812382],[.17,.055,.12,3812382],[-.1,.05,.06,2829359]])e.box(...h(y,.945,y<-.12?-.03:y>0?-.02:-.115),b,M,.055,I,1,0,.3,y<-.12||y>0?1.4:0);if(mt(e,[[...h(.19,1,-.02),.009],[...h(.195,.8,-.03),.009]],10132639,0,8,5),e.box(...h(.196,.79,-.03),.02,.05,.045,10132639,1,0,.25),mt(e,[[...h(-.19,1.02,-.05),.011],[...h(-.19,.93,-.05),.011]],12728854,0,8,4),n.vest)for(let y of[-1,1])mt(e,[[...h(y*.075,1.43,.085),.02,.009],[...h(y*.1,1.478,0),.02,.009],[...h(y*.095,1.38,-.112),.02,.009],[...h(y*.09,1.02,-.122),.02,.009]],s,0,10,24);let _=(y,b)=>{let M=h(y*.175,1.385,.005),I=t.lean>.2?b.e:h(...b.e),A=t.lean>.2?b.w:h(...b.w),R=dt(M,I,.45),C=dt(I,A,.4);mt(e,[[...h(y*.085,1.375,.008),.045,.055],[...h(y*.15,1.39,.006),.066,.072],[M[0]+y*.026,M[1]-.035,M[2],.067,.07],[...R,.06,.063],[...I,.05,.052],[...C,.051,.052],[...A,.037,.038]],i,.085,18,36);{let E=dt(M,I,.52),S=dt(M,I,.68);mt(e,[[...E,.0635,.066],[...S,.0605,.063]],a,0,18,3)}{let E=dt(I,A,.84),S=dt(I,A,1.04);mt(e,[[...E,.044,.045],[...S,.041,.042]],c,.03,16,5)}{let E=dt(M,I,.22);e.add(new us(.026,18).rotateY(y*Se/2).translate(E[0]+y*.069,E[1],E[2]),s,1,0)}return fy(e,A,b.d,y,c,b.g),A},g=_(-1,t.l),p=_(1,t.r),d=new Qe;if(n.pose==="tablet"){e.box(-.005,1.2,-.33,.27,.19,.014,1710878,1,0,.2,0,-.75),d.box(-.005,1.207,-.326,.245,.165,.004,5224678,.9,0,0,0,-.75);for(let y=0;y<6;y++)d.box(-.07+y%3*.06,1.215+(y>2?.04:0),-.32+(y>2?-.035:0),.04,.016,.003,y%2?16757575:16777215,1.4,0,0,0,-.75)}if(n.pose==="hips"&&(mt(e,[[p[0],p[1]-.09,p[2]+.11,.012],[p[0],p[1]-.1,p[2]-.16,.012]],10922155,0,10,5),e.box(p[0],p[1]-.1,p[2]-.19,.02,.062,.07,10922155,1,0,.25).box(p[0],p[1]-.125,p[2]-.225,.02,.016,.04,10922155).box(p[0],p[1]-.075,p[2]-.225,.02,.016,.04,10922155)),n.pose==="helmet"){e.add(new pt(.15,32,22).scale(1,1.02,1.08).translate(-.305,1,-.09),15526628),e.box(-.305,1+.15,-.09+.01,.045,.03,.22,s,1,0,.3);for(let A of[-1,1])e.add(new Nt(.045,.05,.03,20).rotateZ(Se/2).translate(-.305+A*.148,1-.02,-.09+.01),s);let I=new pt(.146,28,14,0,Se*2,Se*.3,Se*.36).scale(.95,1,1.04).translate(-.305,1+.002,-.09-.02);d.add(I,1839622,1,.8),mt(e,[[-.305-.05,1-.13,-.09-.1,.012],[-.305,1-.14,-.09-.13,.012],[-.305+.05,1-.13,-.09-.1,.012]],2500394,0,8,8)}if(n.pose==="kneel"){let y=[.01,.745,-.52];mt(e,[[y[0],y[1]-.03,y[2]+.06,.02],[y[0],y[1]+.02,y[2]-.08,.017],[y[0],y[1]+.1,y[2]-.2,.011]],3947841,0,12,10),e.box(y[0],y[1]-.02,y[2]+.08,.045,.09,.05,12737052,1,0,.25),e.pipe([[y[0],y[1]-.06,y[2]+.08],[.1,.34,-.35],[.35,.06,-.1],[.9,.04,.2]],.012,1579291,8),d.add(new pt(.018,10,8).translate(y[0],y[1]+.115,y[2]-.225),10474751,14)}return{body:e.done(),extra:d.parts.length?d.done():null,head:my(n),neck:h(0,1.635,-.012),lean:t.lean}}function xy(n,e,t,i,s,r,o){n.box(t,i+.06,s+.42,.52,.74,.14,2500394,1,0,.3).box(t,i-.18,s,.9,.1,1.9,1513498),n.loft([[s-.1,t,i+.06,.2,.24,2.4],[s+.3,t,i+.1,.27,.26,2.4]],o,14),n.add(new pt(.19,18,14).scale(1,1.05,1.1).translate(t,i+.5,s+.1),15131352),n.add(new pt(.18,16,10,0,Se*2,Se*.3,Se*.4).translate(t,i+.5,s+.06),1380362),n.box(t,i+.7,s+.14,.05,.05,.3,o,1,0,.3),n.box(t,i+.06,s-.75,.6,.26,.2,2763567),e.box(t-.14,i+.15,s-.62,.16,.1,.02,6281471,1.5).box(t+.14,i+.15,s-.62,.16,.1,.02,16751164,1.4)}var vy={strizh:{body:[[-6,0,-.12,.1,.07,2],[-5.2,0,-.08,.3,.2,2.4],[-3.6,0,0,.62,.44,2.8],[-1.9,0,.05,.95,.68,2.9],[.2,0,.06,1.12,.78,3],[1.9,0,.06,1,.7,3],[2.8,0,.06,.66,.5,2.6]],cab:[0,.52,-2],eng:[[1.88,.1,-1.35,2.35,.92]],w:[[[1.3,.02,.55,3.7,.4],[6.4,-.34,2.35,1.25,.11],.44,.62,1]],can:[[.62,.05,-3.3,1.2,.14],[2.35,.2,-2.65,.5,.05]],fin:[[1.88,.95,1.3,1.9,.2],[2.5,3.1,2.4,.75,.08]]},shershen:{body:[[-6.8,0,-.2,.07,.06,2],[-5.6,0,-.14,.24,.18,2.2],[-3.6,0,-.02,.5,.4,2.4],[-1.6,0,.08,.74,.62,2.5],[.8,0,.08,.8,.64,2.6],[2.6,0,.06,.56,.46,2.4]],cab:[0,.44,-2.1],eng:[[1.32,.3,-.9,2.3,.72],[1.5,-.62,-.2,2.2,.5]],w:[[[.9,.1,-.1,3.4,.34],[5.1,-.5,3.5,.85,.09],.3,.42,1],[[.9,-.1,1.6,1.6,.2],[2.9,-1.35,3,.5,.06],.5,.7]],can:[[.4,.02,-4.1,1,.1],[1.7,-.05,-3.3,.35,.04]],fin:[[1.2,.9,1.4,1.8,.16],[2.1,3.5,3.1,.5,.06]]},bastion:{body:[[-5,0,-.2,.5,.26,3.4],[-4.3,0,-.16,.95,.5,3.6],[-2.6,0,0,1.3,.84,3.8],[0,0,.1,1.55,1.05,3.8],[2,0,.1,1.5,1,3.8],[3,0,.06,1.1,.7,3.2]],cab:[0,.74,-2],eng:[[2.62,.25,-1.7,2.5,1.12]],w:[[[1.6,-.3,.2,4.2,.6],[6.7,-.8,.9,2.3,.26],.5,.74,1],[[1.6,.3,-1.2,1.6,.34],[4.3,1.2,-.6,1,.16],.5,.72,2]],fin:[[2.62,1.3,1.2,2.1,.3],[2.9,2.7,1.8,1.2,.14]],arm:1},kometa:{body:[[-6.4,0,-.1,.08,.08,2],[-5,0,-.06,.38,.28,2.3],[-3,0,.02,.74,.55,2.5],[-.6,0,.08,1.02,.74,2.6],[1.6,0,.08,.94,.66,2.6],[2.9,0,.06,.6,.46,2.4]],cab:[0,.52,-2.3],eng:[[1.75,.12,-1.2,2.6,.9]],w:[[[1.3,0,1.2,3.1,.36],[6.6,.1,-2.3,1,.1],.45,.64,1],[[1.2,-.3,1.5,1.8,.2],[3.6,-1.5,2.6,.6,.07],.5,.7]],can:[[.6,.1,-3.4,1,.12],[2,.5,-3,.4,.05]],fin:[[1.75,.95,1.6,1.7,.18],[2.9,2.9,2.9,.6,.07]]},fantom:{body:[[-6.2,0,-.05,.06,.04,1.5],[-4.6,0,0,.62,.26,1.6],[-2.2,0,.04,1.35,.56,1.7],[.6,0,.04,1.75,.7,1.8],[2.4,0,.02,1.5,.46,1.8],[3,0,0,1.2,.3,1.8]],cab:[0,.4,-1.8],eng:[[1.1,.06,-.6,2.4,.66]],w:[[[1.1,0,-.5,5.6,.34],[6.9,-.1,3.3,.8,.07],.36,.44,1],[[4.2,-.02,2.3,1.6,.12],[5.6,1.3,3.8,.4,.04],.6,.8]],fin:[[1.3,.5,1.6,1.6,.14],[2.6,2,3,.5,.05]]},grom:{body:[[-5.4,0,-.3,.3,.2,3],[-4.4,0,-.24,.74,.42,3.4],[-2.4,0,-.05,1.12,.8,3.4],[.2,0,.1,1.36,1.02,3.4],[2.2,0,.14,1.3,.98,3.4],[2.9,0,.1,.9,.7,3]],cab:[0,.66,-2.2],eng:[[2.35,.55,-1.3,2.4,.84],[2.2,-.85,-.8,2.2,.7]],w:[[[1.4,.1,.4,3.8,.5],[6.9,1,1.4,1.5,.16],.4,.56,1],[[1.4,-.3,.5,3.4,.44],[6.2,-1.9,1.3,1.4,.14],.4,.56,1]],fin:[[2.35,1.35,1.2,1.8,.22],[2.7,3,2.1,.8,.09]],arm:1}};function Op(n,e){Un(4242);let t=vy[n.id],i=n.W,s=n.O,r=new Qe,o=new Qe,a=new Qe,c=[],l=[],u=new ve(...n.glow.map(g=>g/6.5));r.loft(t.body,i,36);let h=g=>{let p=t.body;for(let d=1;d<p.length;d++)if(g<=p[d][0])return dt(p[d-1],p[d],(g-p[d-1][0])/(p[d][0]-p[d-1][0]));return p.at(-1)};for(let g of[-4.2,-3.1,-.7,.5,1.6]){let p=h(g);r.loft([[g-.035,p[1],p[2],p[3]*1.012,p[4]*1.012,p[5]],[g+.035,p[1],p[2],p[3]*1.012,p[4]*1.012,p[5]]],hs,36)}{let g=h(-4.7),p=h(-4.1);r.loft([[-4.7,0,g[2],g[3]*1.02,g[4]*1.02,g[5]],[-4.1,0,p[2],p[3]*1.02,p[4]*1.02,p[5]]],s,36)}r.mirror(g=>r.pipe([[g*.05,t.body[0][2],t.body[0][0]+.2],[g*.06,t.body[0][2],t.body[0][0]-1.1]],.022,Ft,5));{let g=h(.8),p=g[2]+g[4];r.box(0,p,.9,g[3]*.74,.26,3,5657420).box(0,p+.12,.9,g[3]*.46,.2,2.7,i),r.greeble(46,-g[3]*.62,g[3]*.62,-.4,2.3,p+.06,i,.62),r.mirror(d=>r.pipe([[d*g[3]*.5,p+.1,-.5],[d*g[3]*.56,p+.16,.7],[d*g[3]*.42,p+.08,2.3]],.055,Ft)),r.greeble(26,-g[3]*.6,g[3]*.6,-2,2.4,g[2]-g[4],5986384,.8,-1),r.mirror(d=>{for(let y=0;y<9;y++){let b=-3+y*.62,M=h(b);r.box(d*M[3]*.985,M[2]+te(-.2,.2)*M[4],b,.09,M[4]*te(.3,.7),te(.3,.52),y%4===1?s:y%3?i:6315349)}}),r.box(0,p+.3,2.2,.1,.5,.6,s).pipe([[0,p+.4,1.9],[0,p+1.15,2.25]],.02,Ft,5)}{let g=t.body.at(-1),p=g[0],d=g[3],y=g[4];r.loft([[p-.02,g[1],g[2],d*1.03,y*1.03,g[5]],[p+.16,g[1],g[2],d*.98,y*.98,g[5]]],Gn,30),r.loft([[p+.14,g[1],g[2],d*.84,y*.82,g[5]],[p+.19,g[1],g[2],d*.84,y*.82,g[5]]],1052947,30);for(let b=-2;b<3;b++)r.box(g[1],g[2]+b*y*.28,p+.2,d*1.4,.045,.1,Ft);r.box(g[1],g[2],p+.24,d*.5,y*.7,.16,3026739,1,0,.3),r.tube(g[1],g[2],p+.34,y*.24,y*.3,.2,Ft,16),o.add(new us(y*.2,16).translate(g[1],g[2],p+.45),u,2.2,0),r.mirror(b=>o.box(b*d*.62,g[2]+y*.1,p+.24,.08,.16,.05,16726554,3))}let[m,f,_]=t.cab;xy(r,o,m,f,_,i,s);{let g=[[-1.5,.1,.05],[-1.1,.33,.32],[-.4,.5,.62],[.25,.52,.7],[.8,.42,.5],[1.3,.24,.16]];a.loft(g.map(([p,d,y])=>[_+p,m,f+.02,d,y,2.1]),10470618,24);for(let p of[1,2,4]){let[d,y,b]=g[p];r.add(new gi(1,.06,6,20,Se).scale(y*1.03,b*1.05,1).translate(m,f+.02,_+d),p===4?i:5591885)}r.mirror(p=>r.pipe(g.map(([d,y])=>[m+p*y*1.02,f+.04,_+d]),.055,i))}for(let[g,p,d,y,b]of t.eng)r.mirror(M=>{let I=dy(r,o,M*g,p,d,y,b,i,s,u,e);c.push(I),r.box(M*g*.55,p,(d+y)/2,g*.6,b*.7,(y-d)*.5,4868162)});for(let[g,p,d,y,b]of t.w)r.mirror(M=>{let I=S=>[S[0]*M,...S.slice(1)],A=I(g),R=I(p),C=ii(R[1]-A[1])>ii(R[0]-A[0]);r.wing(A,dt(A,R,d),i).wing(dt(A,R,d),dt(A,R,y),s).wing(dt(A,R,y),R,i);for(let S of[d,y,.16]){let D=dt(A,R,S),k=dt(A,R,S+.008);D[4]*=1.05,k[4]*=1.05,D[3]*=1.004,k[3]*=1.004,r.wing(D,k,hs)}let E=S=>{let D=dt(A,R,S);return[D[0],D[1],D[2]+D[3]*.5+D[3]*.09,D[3]*.15,D[4]*.3]};if(r.wing(E(.2),E(.52),6973279).wing(E(.55),E(.9),s),!C)for(let S=0;S<15;S++){let D=te(.08,.92),k=te(-.3,.24),v=dt(A,R,D),U=hy(R[1]-A[1],R[0]-A[0]);r.box(v[0],v[1]+v[4]*.46,v[2]+v[3]*k,te(.14,.55),.05,te(.14,.6),te()<.5?i:6315349,.95,M>0?U:U-Se)}if(!C){let S=dt(A,R,.1),D=dt(A,R,.9);r.pipe([[S[0],S[1]+S[4]*.5,S[2]-.3],dt(S,D,.5).slice(0,3).map((k,v)=>v===1?k+.22:k-(v===2?.1:0)),[D[0],D[1]+D[4]*.5,D[2]-.1]],.035,Ft,5)}if(o.box(R[0],R[1]+.12,R[2]+R[3]*.3,.09,.07,.16,M<0?16722458:3538810,3.5),b){let S=R[0],D=R[1],k=R[2]-.3,v=1+e.dmg*.22,U=b===2?.8:1;r.loft([[k-1.1*U,S,D,.13*v,.13*v,2.4],[k-.5,S,D,.21*v,.21*v,2.6],[k+1.2*U,S,D,.2*v,.2*v,2.6],[k+1.8*U,S,D,.1,.1,2]],i,16),r.tube(S,D,k+1,.23*v,.23*v,.2,s);for(let W of e.dmg>1?[-1,1]:[0]){r.tube(S+W*.1,D,k-2*U,.055*v,.065*v,2*U,Gn,10).tube(S+W*.1,D,k-3*U,.09*v,.09*v,.26,Ft,10);for(let H=0;H<4;H++)r.tube(S+W*.1,D,k-(1.4+H*.3)*U,.1*v,.1*v,.06,Ft,10)}(b===1||!l.length)&&l.push([S,D,k-3.2*U])}});if(t.can&&r.mirror(g=>{let p=d=>[d[0]*g,...d.slice(1)];r.wing(p(t.can[0]),p(dt(...t.can,.6)),i).wing(p(dt(...t.can,.6)),p(t.can[1]),s)}),r.mirror(g=>{let p=M=>[M[0]*g,...M.slice(1)],[d,y]=t.fin.map(p);r.wing(d,dt(d,y,.58),i).wing(dt(d,y,.58),dt(d,y,.8),s).wing(dt(d,y,.8),y,i),r.wing(dt(d,y,.57),dt(d,y,.59),hs);let b=dt(d,y,.3);r.box(b[0],b[1],b[2]+.1,b[4]*1.3,.5,.6,6315349),o.box(y[0],y[1]+.05,y[2]+.2,.07,.07,.18,16777215,2)}),(t.arm||e.hp)&&r.mirror(g=>{for(let p=0;p<(t.arm?2:0)+e.hp*2;p++){let d=-2.5+p*1.15,y=h(d);r.box(g*y[3]*1.04,y[2]+.08,d,.16,y[4]*1.15,.98,p%2?s:9078395,1,g*-.06,.25);for(let b of[-1,1])r.box(g*y[3]*1.12,y[2]+.08+b*y[4]*.4,d,.07,.08,.08,Ft)}}),e.mag){let g=h(-3.2);r.mirror(p=>{p<0&&e.mag<2||(r.add(new pt(.34,18,8,0,Se*2,0,Se*.38).rotateX(-Se*.62).translate(p*.4,g[2]+g[4]+.34,-3),Ft),o.add(new pt(.07,8,6).translate(p*.4,g[2]+g[4]+.45,-3.2),5823743,3))})}return{hull:r.done(),glow:o.done(),glass:a.done(),eng:c,guns:l}}function Bp(){Un(91);let n=3947329,e=10230290,t=new Qe,i=new Qe;t.loft([[-3.2,0,0,.1,.08,2],[-2.2,0,.02,.44,.3,2.2],[-.6,0,.05,.8,.56,2.4],[1,0,.05,.78,.54,2.6],[2.1,0,0,.5,.4,2.4]],n,24).box(0,.52,.5,.36,.4,2,5591898).greeble(26,-.5,.5,-.4,1.9,.55,6710123,.7),i.box(0,.2,-2.05,.56,.07,.3,16722448,5);for(let s=0;s<4;s++)t.box(0,.06+s*.1-.2,-2.35+s*.1,.5-s*.05,.03,.2,hs);return t.mirror(s=>{let r=[[s*.6,0,.7,2.6,.38],[s*2.3,.5,.9,1.9,.24],[s*3.5,.3,-.7,1.4,.16],[s*3.5,-.2,-2.7,.5,.05]];t.wing(r[0],r[1],n).wing(r[1],r[2],e).wing([s*3.3,.3,-.6,1.7,.16],[s*3.95,-.1,-2.9,.7,.05],5920607),t.wing([s*.5,-.2,.8,1.6,.24],[s*2,-1.7,-.4,.6,.06],n).wing([s*1.6,-1.3,-.1,.8,.1],[s*2.05,-1.8,-1.2,.3,.04],e),t.loft([[-.2,s*.95,.02,.28,.28,2],[.8,s*.95,.02,.42,.42,2],[2,s*.95,.02,.4,.4,2]],2763310,16),t.add(new Nt(.36,.43,.8,14,1,!0).rotateX(Se/2).translate(s*.95,.02,2.35),Gn),Oo(i,s*.95,.02,2.2,.37,16724504,1.1),t.tube(s*1.35,-.18,-1.3,.06,.08,2.2,Gn,8).tube(s*1.35,-.18,-2.3,.1,.1,.22,Ft,8);for(let o=0;o<6;o++)t.box(s*te(1.2,2.9),.44+te(0,.1),te(.1,1.2),.3,.07,.4,5591898)}),[t.done(),i.done()]}function zp(){Un(17);let n=2894641,e=12590352,t=12159532,i=new Qe,s=new Qe;i.loft([[-4.4,0,0,.08,.08,2],[-3,0,.04,.4,.32,2.2],[-1,0,.1,.78,.6,2.4],[1.2,0,.1,.85,.62,2.6],[2.5,0,.04,.56,.44,2.4]],n,26).greeble(34,-.55,.55,-.6,2.2,.66,6117986,.7),s.box(0,.34,-2.4,.44,.08,.5,16756768,4);for(let[r,o]of[[Se/2,1],[Se/2+2.15,0],[Se/2-2.15,0]]){let a=new Qe;a.wing([.6,0,.8,3.2,.4],[2.4,0,.3,2,.26],n).wing([2.4,0,.3,2,.26],[3,0,.05,1.6,.2],t).wing([3,0,.05,1.6,.2],[4.2,0,-2.2,.5,.06],e);for(let u of a.parts)u.rotateZ(r),i.parts.push(u);let c=Tn(r)*2.4,l=rn(r)*2.4;i.tube(c,l,-1.4,.07,.1,2.6,Gn,8),s.box(c,l,-2.75,.1,.1,.1,16726554,5)}for(let[r,o]of[[-.55,-.1],[.55,-.1],[0,.55]])i.add(new Nt(.34,.44,1,14,1,!0).rotateX(Se/2).translate(r,o,2.7),Gn),i.tube(r,o,1.9,.3,.42,1,2302759,14),Oo(s,r,o,2.55,.36,16734746,1.1);return[i.done(),s.done()]}var Wr=(n,e,t,i,s,r=1,o=5920864)=>{n.add(new Nt(1.1*s,1.35*s,.8*s,16).translate(e,t+.3*s*r,i),o),n.box(e,t+1.1*s*r,i+.1*s,1.5*s,1.1*s,2*s,o,1,0,.2),n.mirror(a=>n.tube(e+a*.4*s,t+1.2*s*r,i-1.9*s,.13*s,.17*s,2.6*s,Gn,8).tube(e+a*.4*s,t+1.2*s*r,i-3.1*s,.22*s,.22*s,.4*s,Ft,8))},Fh=(n,e,t,i=16767392,s=16742970)=>{for(let r=0;r<e;r++){let[o,a,c,l]=t(r);n.box(o,a,c,l?.16:.5,.22,l?.5:.16,te()<.8?i:s,te(1.5,4),0,0)}};function kp(){Un(5);let n=4868431,e=6841965,t=9181972,i=new Qe,s=new Qe;i.loft([[-30,0,0,3.6,2.4,4],[-22,0,0,4.4,3,4],[-6,0,.4,5.4,4,4],[12,0,.8,7,5,4],[26,0,.8,7.6,5.4,4],[31,0,.6,6.4,4.4,4]],n,32),i.box(0,0,-30,20,3.4,8,e,1,0,.22).box(0,0,-34.6,17,2,2.4,2829103,1,0,.3).box(0,2,-29,16,1,5,t,1,0,.3),i.mirror(r=>{i.box(r*9.4,0,-29,3,5,12,n,1,0,.25).tube(r*9.4,0,-37,.5,.7,7,Gn,12).tube(r*9.4,0,-40,.9,.9,1.2,Ft,12),i.box(r*7.4,.4,2,2.2,4.4,40,e,1,0,.2).box(r*8.2,.4,4,1.2,1.6,34,t,1,0,.25),i.wing([r*7,-1,16,20,2],[r*17,-4,22,9,.8],n).wing([r*14.4,-3.2,20.4,12,1.1],[r*17.2,-4.1,22.1,9,.9],t),Wr(i,r*5,5,-8,1.3),Wr(i,r*5.4,5.7,6,1.3),Wr(i,r*13,-1.8,18,1.1)}),i.box(0,7.4,17,9,5,14,e,1,0,.16).box(0,11,18,6,3,9,n,1,0,.16).box(0,13.6,17,13,2.2,5,e,1,0,.3).box(0,15.4,19,3,2,3,t,1,0,.2),i.mirror(r=>i.pipe([[r*3,14.5,19],[r*3.4,21,21]],.12,Ft).add(new pt(1.3,16,8,0,Se*2,0,Se*.4).rotateX(-1.2).translate(r*5,15.6,18),Ft)),i.greeble(170,-5,5,-24,10,4.6,e,3.4).greeble(90,-6,6,-20,28,-4.6,3815742,3.6,-1),i.mirror(r=>{for(let o=0;o<40;o++)i.box(r*8.7,te(-1.6,2.2),te(-16,22),.9,te(.4,1.6),te(.6,3),te()<.15?t:e)});for(let[r,o,a]of[[-4.2,2.4,2.3],[4.2,2.4,2.3],[-4.2,-2.2,2.3],[4.2,-2.2,2.3],[0,.2,1.8]])i.loft([[28,r,o,a*1.05,a*1.05,2],[32,r,o,a*1.2,a*1.2,2]],2763053,22),i.add(new Nt(a*.95,a*1.2,3.4,22,1,!0).rotateX(Se/2).translate(r,o,33.4),Gn),i.add(new Nt(a*.85,a*1.08,3.4,22,1,!0).scale(-1,1,1).rotateX(Se/2).translate(r,o,33.4),657932),Oo(s,r,o,32.8,a*.9,16726550,1.1);return Fh(s,120,r=>r<60?[(r%2?1:-1)*4.55,te(5.6,9.4),te(11,23),1]:r<80?[te(-6,6),13.6+te(-.5,.6),14.4]:[(r%2?1:-1)*8.55,te(-1,2),te(-15,22),1]),[i.done(),s.done()]}function Hp(){Un(8);let n=4673626,e=6779260,t=11039770,i=new Qe,s=new Qe;i.mirror(r=>{i.loft([[-31,r*13,0,1.6,2.4,3.4],[-22,r*13,0,4,5,3.6],[2,r*13,0,5.4,6.6,3.8],[24,r*13,0,5,6,3.8],[30,r*13,0,4,4.8,3.6]],n,30),i.box(r*18.4,0,2,1.4,5,36,e,1,0,.2).box(r*19,2.8,2,.9,1,34,t,1,0,.25),i.greeble(80,r*10,r*16,-20,22,5.9,e,3).greeble(40,r*10,r*16,-20,22,-5.9,3488837,3.2,-1),Wr(i,r*13,6.4,-14,1.2),Wr(i,r*13,6.8,14,1.3),Wr(i,r*13,-6.6,0,1.2,-1);for(let o of[2.6,-2.6])i.add(new Nt(2,2.5,4,20,1,!0).rotateX(Se/2).translate(r*13,o,32),Gn),Oo(s,r*13,o,31,1.9,16752672);for(let o=0;o<5;o++)s.box(r*8.1,0,-14+o*7.5,.1,4.6,5.2,16757575,1.1);Fh(s,60,()=>[r*18.3+r*.82,te(-2,2),te(-15,19),1])});for(let r of[4.6,-4.6])i.box(0,r,0,18,2.2,38,e,1,0,.16);for(let r=0;r<6;r++)i.box(0,3.3,-15+r*6.4,16,.6,.8,t).box(0,-3.4,-15+r*6.4,16,.5,.8,2896184),s.box(0,-3.2,-12+r*6.4,10,.06,.3,16767120,2.5);return i.box(0,8.6,6,8,6,12,n,1,0,.18).box(0,13,7,12,2.6,5,e,1,0,.3).box(0,15.6,8,3,3,3,t,1,0,.2),i.greeble(60,-7,7,-16,18,5.7,e,2.6),Fh(s,24,()=>[te(-5.5,5.5),13+te(-.6,.6),4.4]),i.pipe([[0,16,8],[0,24,9]],.16,Ft),[i.done(),s.done()]}function Vp(){Un(6);let n=new Qe,e=new Qe,t=30,i=(s,r)=>{let o=new Qe,a=new Qe;r(o,a);for(let c of o.parts)c.rotateZ(s),n.parts.push(c);for(let c of a.parts)c.rotateZ(s),e.parts.push(c)};for(let s=0;s<t;s++)i(s/t*Se*2,(r,o)=>{let a=s%5===0;r.box(19,0,0,a?7:4,3.9,a?12:7,a?5582927:4604492,1,0,.2),r.box(19.4,0,-3.8,2.4,2.6,1,6775406),s%2&&r.box(21.4,0,0,1.4,2.2,4,6973042),o.box(16.9,0,0,.3,2.2,.7,16732888,3);for(let c=0;c<5;c++)r.box(19+te(-1.6,1.8),te(-1.4,1.4),te(3.4,4.2),te(.5,1.4),te(.4,1),.7,te()<.3?8006250:6973042);a&&(r.box(12.4,0,0,8,1,1.6,3486011,1,0,.25).box(12.4,0,1.2,6,.4,.5,8006250),r.tube(22,0,-5,.9,1.4,8,2828336,16).tube(22,0,-9.4,1.3,1.3,1,Ft,16),o.tube(22,0,-9.95,.7,.7,.1,16739040,14,!1,6),r.loft([[-1.6,8.6,0,.4,.8,2.4],[0,8.6,0,.7,1.4,2.4],[1.6,8.6,0,.4,.8,2.4]],5582927,14))});return[n.done(),e.done()]}function Gp(){Un(44);let n=new Qe,e=new Qe,t=7170660,i=9078397;n.add(new gi(.62,.075,10,48).rotateX(Se/2),t);for(let s=0;s<24;s++){let r=s/24*Se*2;n.box(Tn(r)*.63,0,rn(r)*.63,.13,.19,.11,s%6?i:10107424,1,0,.2,-r),s%6===0&&n.box(Tn(r)*.3,0,rn(r)*.3,.6,.05,.06,t,1,0,.2,-r);for(let o=0;o<4;o++)e.box(Tn(r+o*.05)*.7,te(-.05,.05),rn(r+o*.05)*.7,.02,.018,.02,16768160,3,0,0)}n.loft([[-1,0,0,.04,.04,2],[-.7,0,0,.1,.1,2],[-.2,0,0,.16,.16,2],[.25,0,0,.15,.15,2],[.6,0,0,.08,.08,2],[1,0,0,.05,.05,2]],i,20),n.parts.at(-1).rotateX(Se/2);for(let s=0;s<60;s++){let r=te(0,6.28),o=te(-.6,.6);n.box(Tn(r)*.14,o,rn(r)*.14,.07,te(.03,.14),.05,te()<.15?10107424:t,1,0,.1,-r),s%2&&e.box(Tn(r)*.165,o,rn(r)*.165,.014,.014,.014,16768160,3,0,0)}return n.mirror(s=>{n.box(s*.28,.82,0,.5,.02,.02,t);for(let r=0;r<3;r++)n.box(s*(.2+r*.15),.82,0,.13,.012,.46,1847125)}),e.add(new pt(.03,8,6).translate(0,-1.02,0),16726554,5),[n.done(),e.done()]}function Oh(n){Un(n?71:70);let e=new Qe,t=new Qe,i=n?5591118:7828588,s=n?16726552:7325951;e.loft([[-1,0,0,.05,.04,3],[-.6,0,0,.13,.09,3.4],[.3,0,0,.17,.12,3.4],[.9,0,0,.12,.1,3]],i,18).box(0,.16,.35,.14,.14,.3,i,1.1).box(0,.27,.36,.24,.05,.1,i,1.2),e.mirror(r=>e.wing([r*.14,0,.4,.7,.06],[r*.5,n?-.12:.04,.62,.3,.03],i).loft([[.2,r*.5,n?-.12:.04,.05,.05,2],[.95,r*.5,n?-.12:.04,.06,.06,2]],i,10)),e.greeble(70,-.12,.12,-.6,.8,.1,i,.16);for(let r=0;r<60;r++)t.box((r%2?1:-1)*.165,te(-.05,.06),te(-.5,.7),.01,.01,.02,16769200,2.5,0,0);for(let r of[-.5,0,.5])t.add(new us(.055,10).translate(r,r?n?-.12:.04:0,.97),s,7);return[e.done(),t.done()]}function Wp(){Un(33);let n=new Qe;n.loft([[-1.2,0,0,.12,.1,3],[-.7,0,0,.28,.22,3.4],[.3,0,0,.32,.26,3.4],[1,0,0,.22,.2,3]],5920336,18).box(.1,.3,.4,.3,.22,.7,7169886).wing([-.2,0,.1,1.1,.1],[-.95,-.1,.5,.5,.05],4867906).wing([.2,0,.3,.8,.1],[.6,.2,.5,.5,.06],8007452),n.mirror(t=>n.tube(t*.15,0,1.15,.12,.16,.5,hs,12)),n.greeble(60,-.26,.26,-.9,.9,.24,6972764,.5);for(let t=0;t<26;t++)n.box(te(-.3,.3),te(-.26,.26),te(-1.2,.9),te(.04,.2),te(.03,.16),te(.05,.4),te()<.2?8007452:3815218,1,te(-.6,.6));for(let t=0;t<9;t++)n.box(te(-.2,.2),te(-.2,.2),-1.1-te(0,.5),.025,.025,te(.4,1),3815218,1,te(0,3),.1,te(-.5,.5));return n.done()}function Xp(n,e){Un(12);let t=new Qe,i=new Qe,s=12;for(let r=0;r<s;r++){let o=r/s*Se*2,a=new Qe,c=new Qe,l=2*(n+3)*Math.tan(Se/s);a.box(n+4,0,0,2,l*.98,e*.98,r%3?4868163:3947320,1,0,.08);for(let u of[-e/2+1,0])a.box(n+1.4,0,u,3.6,l*.8,1.8,6117971,1,0,.16);for(let u=0;u<12;u++)a.box(n+2.4+te(0,.6),te(-l*.4,l*.4),te(-e*.46,e*.46),te(.6,1.8),te(.5,3),te(1,7),te()<.12?9054742:te()<.5?3420718:7038815);if(a.pipe([[n+2.2,l*.3,-e/2],[n+2,l*.33,0],[n+2.2,l*.3,e/2]],.28,7828330),r%3===0)for(let u of[-e*.3,e*.12])c.box(n+2.5,0,u,.3,.7,5,16761466,4);else r%3===1&&c.box(n+2.6,l*.1,0,.2,.22,e*.8,16726556,1.7);for(let u of a.parts)u.rotateZ(o),t.parts.push(u);for(let u of c.parts)u.rotateZ(o),i.parts.push(u)}return[t.done(),i.done()]}function qp(){Un(3);let n=new Qe,e=new Qe;n.box(0,0,0,1,1,1,6969928,1,0,.06);for(let t=-4;t<5;t++)n.box(t*.11,0,.5,.05,.9,.12,t%2?13081118:2236962);for(let t=0;t<16;t++)n.box(te(-.45,.45),te(-.4,.4),-.52,te(.03,.1),te(.1,.3),.1,4868163);return e.box(0,.52,.3,.94,.05,.1,16730650,3.5).box(0,-.52,.3,.94,.05,.1,16730650,3.5),[n.done(),e.done()]}function Yp(){Un(77);let n=new Qe,e=new Qe,t=22,i=15,s=-26,r=24,o=6250595,a=3553082,c=12737052;for(let l=-5;l<5;l++)for(let u=-6;u<6;u++)n.box(l*4.4+2.2,-.3,u*4.4+1,4.32,.5,4.32,l+u&1?4934735:4408391,te(.85,1.1),0,.03);n.add(new Nt(9.2,9.8,.5,72).translate(0,.2,0),3816254).add(new Nt(8.6,8.6,.12,72).translate(0,.5,0),5592666).add(new gi(9.25,.13,8,90).rotateX(Se/2).translate(0,.45,0),c);for(let l=0;l<48;l++){let u=l/48*Se*2;l%2&&e.box(Tn(u)*9,.47,rn(u)*9,.5,.05,.13,7330047,2.6,0,0,-u-Se/2),l%4===0&&n.box(Tn(u)*7.6,.57,rn(u)*7.6,1.2,.03,.26,13081118,1,0,0,-u)}n.mirror(l=>{n.box(l*(t+.6),i/2,0,1,i+1,r-s+4,o,.8,0,.03);for(let u=0;u<7;u++){let h=s+3+u*7.6;n.box(l*(t-.3),i/2,h,1.6,i,1.2,a,1.2,0,.12).box(l*(t-2.6),i-1.6,h,5.4,1,1,a,1.2,l*-.5,.12),e.box(l*(t-1.15),6.4,h,.1,4.6,.22,16764822,3),n.box(l*(t-1.15),.9,h,.2,1.2,1.24,c)}for(let u of[10.6,11.3,12])n.pipe([[l*(t-.8),u,s],[l*(t-.9),u-.12,0],[l*(t-.8),u,r]],.2,u>11?Ft:9255452);for(let u=0;u<46;u++){let h=te(.6,3);n.box(l*(t-.1),te(1,9.6),te(s+2,r-2),te(.3,.8),h,te(.6,3),te()<.1?c:te()<.5?a:7632250,1,0,.1)}for(let u=0;u<40;u++)e.box(l*(t-.55),te(1.4,8),te(s+2,r-2),.06,.08,.16,te()<.5?5626111:te()<.6?16756784:5963658,3,0,0)}),n.box(0,i+.8,0,t*2+2,1,r-s+4,a,.7,0,.02);for(let l=0;l<6;l++){let u=s+6+l*8;n.box(0,i-.3,u,t*2,.7,.7,5592666);for(let h=-4;h<4;h++)n.box(h*5+2.5,i-1,u,5.2,.22,.22,5592666,1,h&1?.3:-.3)}for(let l of[-11,0,11])for(let u of[-12,0,12])n.box(l,i-.7,u,7,.4,2.4,2500394),e.box(l,i-.93,u,6.6,.06,2,16773336,l?2.2:3.2,0,0);n.box(0,i/2,r+1,t*2+2,i+1,1,o,.8,0,.03);for(let l=-4;l<5;l++)n.box(l*4.8,i/2,r+.2,1,i,.8,a,1.2);n.box(0,4.4,r+.1,13,9,.6,4868943,1,0,.05).box(0,9.4,r-.1,14.4,.9,.9,c);for(let l=0;l<7;l++)n.box(0,1+l*1.2,r-.3,12.4,.12,.2,a);n.mirror(l=>n.box(l*18.6,i/2,s-.6,8,i+1,2,o,.85,0,.05).box(l*14.4,6,s-.4,1.3,13,2.6,c,1,0,.16)),n.box(0,13.4,s-.4,30,2.6,2.6,a,1.2,0,.14),n.mirror(l=>e.box(l*13.65,6,s+.2,.1,12,.3,6277375,3.4,0,0)),e.box(0,12.02,s+.2,27,.1,.3,6277375,3.4,0,0);for(let l=0;l<14;l++)n.box(-13+l*2,-.02,s+1.6,1.1,.08,1,13081118,1,0,0,.6);n.box(-17,1.1,4,3.4,.25,9,7828330,1,0,.1);for(let l of[.4,7.6])n.mirror(u=>n.box(-17+u*1.4,.5,l,.24,1,.24,a));n.greeble(40,-18.3,-15.8,0,8,1.28,9078395,1.5),n.box(-19.4,4.4,4,.3,3.2,8,a);for(let l=0;l<12;l++)n.box(-19.1,te(3.2,5.6),te(.6,7.4),.14,te(.5,1.2),.16,te()<.4?c:Ft,1,0,.2,0,te(-.4,.4));e.box(-19.15,6.2,4,.1,.12,7.4,16773336,3,0,0);for(let[l,u,h,m,f,_,g,p]of[[16.6,1,10,3,2.2,3,7040856,.1],[17,2.9,10.3,2,1.6,2,c,.3],[13.4,.8,13.4,2.4,1.7,2.4,5592666,.5],[16.8,.9,5.6,2.2,1.9,3.6,5202544,-.1],[-15,.9,14.6,3,1.9,2.4,7040856,.25],[-12,.6,17,2,1.3,2,c,-.4]]){n.box(l,u,h,m,f,_,g,1,0,.06,p);for(let d of[-.3,.3])n.box(l,u,h,m*1.03,f*.1,_*1.03,a,1,0,.1,p)}for(let l=0;l<5;l++)n.add(new mc(.42,1.7,5,14).translate(18.8,1.4,-6-l*1.2),l%2?10103320:4156038),n.add(new Nt(.14,.14,.4,8).translate(18.8,2.8,-6-l*1.2),Ft);return n.pipe([[-15.6,1.4,2],[-13,.1,1],[-11,.06,3.4],[-9.4,.3,2.6],[-6.4,1.5,2.4]],.13,1579291,8).pipe([[18,1.2,-6],[14,.1,-4],[11.4,.08,-5.6],[9.4,.4,-3.4],[6.2,1.5,-.4]],.13,9255452,8),n.box(0,i-1.6,2,1,.8,36,c,1,0,.1).box(0,i-2.4,13,2.2,1.2,2.2,a).pipe([[0,i-3,13],[.1,i-5,13],[0,i-6.2,13]],.06,Ft).box(0,i-6.6,13,.5,.8,.5,c,1,0,.25),n.mirror(l=>{n.box(l*2.1,.95,1.2,.5,1,1.1,a,1.4,0,.15),n.box(l*2.1,1.5,1.2,.9,.16,1.6,c,1,0,.2)}),n.box(0,.95,-2.8,.5,1,.9,a,1.4,0,.15).box(0,1.5,-2.8,.9,.16,1.2,c,1,0,.2),[n.done(),e.done()]}var Hs=[["ru","\u0420\u0443\u0441\u0441\u043A\u0438\u0439","ru-RU"],["en","English","en-US"],["de","Deutsch","de-DE"],["uk","\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430","uk-UA"],["es","Espa\xF1ol","es-ES"],["fr","Fran\xE7ais","fr-FR"]],Rc={"\u0421\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430":["Through the Rings","Durch die Ringe","\u041A\u0440\u0456\u0437\u044C \u043A\u0456\u043B\u044C\u0446\u044F","A trav\xE9s de los anillos","\xC0 travers les anneaux"],"\u041B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B, \u0441\u0431\u0438\u0432\u0430\u0439 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0441\u0442\u0430\u0432\u044C \u0440\u0435\u043A\u043E\u0440\u0434\u044B.":["Fly through the gates, collect crystals, shoot down enemies and set records.","Flieg durch die Tore, sammle Kristalle, schie\xDF Gegner ab und stell Rekorde auf.","\u041B\u0435\u0442\u0438 \u043A\u0440\u0456\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0437\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438, \u0437\u0431\u0438\u0432\u0430\u0439 \u0432\u043E\u0440\u043E\u0433\u0456\u0432 \u0456 \u0441\u0442\u0430\u0432 \u0440\u0435\u043A\u043E\u0440\u0434\u0438.","Cruza las puertas, recoge cristales, derriba enemigos y bate r\xE9cords.","Traverse les portes, ramasse des cristaux, abats les ennemis et bats des records."],"\u0420\u0435\u043A\u043E\u0440\u0434: {0}":["Best: {0}","Rekord: {0}","\u0420\u0435\u043A\u043E\u0440\u0434: {0}","R\xE9cord: {0}","Record : {0}"],\u041B\u0435\u0442\u0435\u0442\u044C:["Fly","Fliegen","\u041B\u0435\u0442\u0456\u0442\u0438","Volar","D\xE9coller"],"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F":["Daily run","Tagesflug","\u0417\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0434\u043D\u044F","Reto del d\xEDa","D\xE9fi du jour"],"+50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432":["+50 crystals","+50 Kristalle","+50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432","+50 cristales","+50 cristaux"],\u0413\u0430\u0440\u0430\u0436:["Garage","Garage","\u0413\u0430\u0440\u0430\u0436","Garaje","Garage"],\u0420\u0435\u043A\u043E\u0440\u0434\u044B:["Records","Rekorde","\u0420\u0435\u043A\u043E\u0440\u0434\u0438","R\xE9cords","Records"],\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438:["Settings","Einstellungen","\u041D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F","Ajustes","R\xE9glages"],\u0412\u044B\u0445\u043E\u0434:["Quit","Beenden","\u0412\u0438\u0445\u0456\u0434","Salir","Quitter"],\u041F\u0430\u0443\u0437\u0430:["Paused","Pause","\u041F\u0430\u0443\u0437\u0430","Pausa","Pause"],\u0414\u0430\u043B\u044C\u0448\u0435:["Resume","Weiter","\u0414\u0430\u043B\u0456","Seguir","Reprendre"],"\u0412 \u043C\u0435\u043D\u044E":["Menu","Men\xFC","\u0423 \u043C\u0435\u043D\u044E","Men\xFA","Menu"],"\u0415\u0449\u0451 \u0440\u0430\u0437":["Again","Nochmal","\u0429\u0435 \u0440\u0430\u0437","Otra vez","Rejouer"],"\u0412\u044B\u0437\u0432\u0430\u0442\u044C \u0434\u0440\u0443\u0433\u0430":["Challenge a friend","Freund herausfordern","\u041A\u0438\u043D\u0443\u0442\u0438 \u0432\u0438\u043A\u043B\u0438\u043A \u0434\u0440\u0443\u0433\u0443","Retar a un amigo","D\xE9fier un ami"],\u0413\u043E\u0442\u043E\u0432\u043E:["Done","Fertig","\u0413\u043E\u0442\u043E\u0432\u043E","Listo","OK"],\u041E\u0433\u043E\u043D\u044C:["Fire","Feuer","\u0412\u043E\u0433\u043E\u043D\u044C","Fuego","Tir"],"\u0421\u043E\u0431\u0438\u0440\u0430\u044E \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u0438 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B\u2026":["Building the ship and asteroids\u2026","Schiff und Asteroiden werden gebaut\u2026","\u0417\u0431\u0438\u0440\u0430\u044E \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \u0456 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0438\u2026","Montando la nave y los asteroides\u2026","Assemblage du vaisseau et des ast\xE9ro\xEFdes\u2026"],"\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0441\u0438\u043B\u0430 \u0438\u0433\u0440\u0443. \u041E\u0442\u043A\u0440\u043E\u0439 \u0435\u0451 \u0437\u0430\u043D\u043E\u0432\u043E.":["The graphics card reset the game. Please open it again.","Die Grafikkarte hat das Spiel zur\xFCckgesetzt. Bitte \xF6ffne es neu.","\u0412\u0456\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u043A\u0438\u043D\u0443\u043B\u0430 \u0433\u0440\u0443. \u0412\u0456\u0434\u043A\u0440\u0438\u0439 \u0457\u0457 \u0437\u043D\u043E\u0432\u0443.","La tarjeta gr\xE1fica reinici\xF3 el juego. \xC1brelo de nuevo.","La carte graphique a r\xE9initialis\xE9 le jeu. Rouvre-le."],"\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0440\u0443\u043B\u0438\u0442\u044C. \u0421\u043F\u0440\u0430\u0432\u0430 \u043E\u0433\u043E\u043D\u044C, \u0444\u043E\u0440\u0441\u0430\u0436 \u0438 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C.":["Drag your finger to steer. Fire, boost and special are on the right.","Zum Steuern mit dem Finger ziehen. Rechts: Feuer, Boost und Spezial.","\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u0435\u043A\u0440\u0430\u043D\u0443, \u0449\u043E\u0431 \u043A\u0435\u0440\u043C\u0443\u0432\u0430\u0442\u0438. \u041F\u0440\u0430\u0432\u043E\u0440\u0443\u0447 \u0432\u043E\u0433\u043E\u043D\u044C, \u0444\u043E\u0440\u0441\u0430\u0436 \u0456 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0439\u043E\u043C.","Arrastra el dedo para pilotar. A la derecha: fuego, turbo y especial.","Glisse le doigt pour piloter. \xC0 droite : tir, turbo et sp\xE9cial."],"\u041C\u044B\u0448\u044C \u0438\u043B\u0438 WASD: \u0440\u0443\u043B\u044C. \u041B\u041A\u041C \u0438\u043B\u0438 \u043F\u0440\u043E\u0431\u0435\u043B: \u043E\u0433\u043E\u043D\u044C. Shift \u0438\u043B\u0438 \u041F\u041A\u041C: \u0444\u043E\u0440\u0441\u0430\u0436. E: \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C. Esc: \u043F\u0430\u0443\u0437\u0430.":["Mouse or WASD: steer. Left click or Space: fire. Shift or right click: boost. E: special. Esc: pause.","Maus oder WASD: steuern. Linksklick oder Leertaste: Feuer. Shift oder Rechtsklick: Boost. E: Spezial. Esc: Pause.","\u041C\u0438\u0448\u0430 \u0430\u0431\u043E WASD: \u043A\u0435\u0440\u043C\u043E. \u041B\u041A\u041C \u0430\u0431\u043E \u043F\u0440\u043E\u0431\u0456\u043B: \u0432\u043E\u0433\u043E\u043D\u044C. Shift \u0430\u0431\u043E \u041F\u041A\u041C: \u0444\u043E\u0440\u0441\u0430\u0436. E: \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0439\u043E\u043C. Esc: \u043F\u0430\u0443\u0437\u0430.","Rat\xF3n o WASD: pilotar. Clic izquierdo o espacio: fuego. Shift o clic derecho: turbo. E: especial. Esc: pausa.","Souris ou WASD : piloter. Clic gauche ou espace : tir. Maj ou clic droit : turbo. E : sp\xE9cial. \xC9chap : pause."]," F11: \u043E\u043A\u043D\u043E.":[" F11: window."," F11: Fenster."," F11: \u0432\u0456\u043A\u043D\u043E."," F11: ventana."," F11 : fen\xEAtre."],"\u043A\u043C/\u0441":["km/s","km/s","\u043A\u043C/\u0441","km/s","km/s"],"\u0421\u0435\u043A\u0442\u043E\u0440 {0} \xB7 {1}/{2}":["Sector {0} \xB7 {1}/{2}","Sektor {0} \xB7 {1}/{2}","\u0421\u0435\u043A\u0442\u043E\u0440 {0} \xB7 {1}/{2}","Sector {0} \xB7 {1}/{2}","Secteur {0} \xB7 {1}/{2}"],"\u0421\u0435\u043A\u0442\u043E\u0440 {0}":["Sector {0}","Sektor {0}","\u0421\u0435\u043A\u0442\u043E\u0440 {0}","Sector {0}","Secteur {0}"],\u041F\u043E\u0435\u0445\u0430\u043B\u0438:["Let's go","Los geht's","\u041F\u043E\u0457\u0445\u0430\u043B\u0438","\xA1Vamos!","C'est parti"],"\u043F\u0440\u043E\u043B\u0435\u0442\u0438 {0} \u043A\u043E\u043B\u0435\u0446 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0430\u0445\u0430":["fly through {0} rings without a miss","flieg ohne Fehler durch {0} Ringe","\u043F\u0440\u043E\u043B\u0435\u0442\u0438 {0} \u043A\u0456\u043B\u0435\u0446\u044C \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0430\u0445\u0443","cruza {0} anillos sin fallar","traverse {0} anneaux sans en rater"],"\u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435":["same track and ship for everyone","gleiche Strecke, gleiches Schiff f\xFCr alle","\u0442\u0440\u0430\u0441\u0430 \u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \u0443 \u0432\u0441\u0456\u0445 \u043E\u0434\u043D\u0430\u043A\u043E\u0432\u0456","misma ruta y misma nave para todos","m\xEAme parcours et m\xEAme vaisseau pour tous"],"\u041D\u0430\u0433\u0440\u0435\u0432 \u043F\u0443\u0448\u0435\u043A":["Gun heat","Waffenhitze","\u041D\u0430\u0433\u0440\u0456\u0432 \u0433\u0430\u0440\u043C\u0430\u0442","Calor de ca\xF1ones","Chaleur des canons"],"\u041F\u0443\u0448\u043A\u0438: \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432":["Guns: overheated","Waffen: \xFCberhitzt","\u0413\u0430\u0440\u043C\u0430\u0442\u0438: \u043F\u0435\u0440\u0435\u0433\u0440\u0456\u0432","Ca\xF1ones: sobrecalentados","Canons : surchauffe"],"\u041F\u0443\u0448\u043A\u0438 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u043B\u0438\u0441\u044C":["Guns overheated","Waffen \xFCberhitzt","\u0413\u0430\u0440\u043C\u0430\u0442\u0438 \u043F\u0435\u0440\u0435\u0433\u0440\u0456\u043B\u0438\u0441\u044F","Ca\xF1ones sobrecalentados","Canons en surchauffe"],\u0429\u0438\u0442:["Shield","Schild","\u0429\u0438\u0442","Escudo","Bouclier"],\u0424\u043E\u0440\u0441\u0430\u0436:["Boost","Boost","\u0424\u043E\u0440\u0441\u0430\u0436","Turbo","Turbo"],\u0422\u0440\u043E\u0439\u043D\u043E\u0439:["Triple","Dreifach","\u041F\u043E\u0442\u0440\u0456\u0439\u043D\u0438\u0439","Triple","Triple"],\u0417\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435:["Slow motion","Zeitlupe","\u0423\u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0435\u043D\u043D\u044F","C\xE1mara lenta","Ralenti"],"\u0422\u0440\u043E\u0439\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B":["Triple shot","Dreifachschuss","\u041F\u043E\u0442\u0440\u0456\u0439\u043D\u0438\u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B","Disparo triple","Triple tir"],"\u043F\u0440\u0438\u043C\u0435\u0442 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440":["absorbs one hit","f\xE4ngt einen Treffer ab","\u0432\u0438\u0442\u0440\u0438\u043C\u0430\u0454 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440","absorbe un golpe","absorbe un coup"],"\u0438 \u043F\u0443\u0448\u043A\u0438 \u043D\u0435 \u0433\u0440\u0435\u044E\u0442\u0441\u044F":["and the guns stay cool","und die Waffen bleiben k\xFChl","\u0456 \u0433\u0430\u0440\u043C\u0430\u0442\u0438 \u043D\u0435 \u0433\u0440\u0456\u044E\u0442\u044C\u0441\u044F","y los ca\xF1ones no se calientan","et les canons ne chauffent pas"],"\u0432\u0440\u0435\u043C\u044F \u0442\u0435\u0447\u0451\u0442 \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435":["time runs at half speed","die Zeit l\xE4uft halb so schnell","\u0447\u0430\u0441 \u0442\u0435\u0447\u0435 \u0432\u0434\u0432\u0456\u0447\u0456 \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0456\u0448\u0435","el tiempo va a la mitad","le temps passe deux fois moins vite"],"\u0429\u0438\u0442 \u043F\u0440\u0438\u043D\u044F\u043B \u0443\u0434\u0430\u0440":["Shield took the hit","Schild hat gehalten","\u0429\u0438\u0442 \u043F\u0440\u0438\u0439\u043D\u044F\u0432 \u0443\u0434\u0430\u0440","El escudo aguant\xF3","Le bouclier a tenu"],"\u041C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D":["Multiplier lost","Multiplikator verloren","\u041C\u043D\u043E\u0436\u043D\u0438\u043A \u0441\u043A\u0438\u043D\u0443\u0442\u043E","Multiplicador perdido","Multiplicateur perdu"],"\u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D":["multiplier lost","Multiplikator verloren","\u043C\u043D\u043E\u0436\u043D\u0438\u043A \u0441\u043A\u0438\u043D\u0443\u0442\u043E","multiplicador perdido","multiplicateur perdu"],"\u041C\u0438\u043C\u043E \u043A\u043E\u043B\u044C\u0446\u0430":["Missed the ring","Ring verfehlt","\u041F\u043E\u0432\u0437 \u043A\u0456\u043B\u044C\u0446\u0435","Anillo fallado","Anneau rat\xE9"],"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":["New record!","Neuer Rekord!","\u041D\u043E\u0432\u0438\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!","\xA1Nuevo r\xE9cord!","Nouveau record !"],"\u041E\u0431\u043E\u0433\u043D\u0430\u043B: {0}":["Overtook {0}","{0} \xFCberholt","\u041E\u0431\u0456\u0433\u043D\u0430\u0432: {0}","Superaste a {0}","{0} d\xE9pass\xE9"],"\u0431\u044B\u043B\u043E {0}":["it was {0}","vorher {0}","\u0431\u0443\u043B\u043E {0}","antes {0}","avant : {0}"],"\u0434\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 {0}":["{0} to the record","noch {0} bis zum Rekord","\u0434\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0443 {0}","{0} para el r\xE9cord","{0} avant le record"],"{0}: \u0435\u0449\u0451 {1}":["{0}: {1} to go","{0}: noch {1}","{0}: \u0449\u0435 {1}","{0}: faltan {1}","{0} : encore {1}"],"\u0442\u044B \u043B\u0438\u0434\u0435\u0440":["you're in the lead","du f\xFChrst","\u0442\u0438 \u043B\u0456\u0434\u0435\u0440","vas en cabeza","tu es en t\xEAte"],"\u0412\u043D\u0443\u0442\u0440\u0438 \u0433\u0438\u0433\u0430\u043D\u0442\u0430":["Inside the giant","Im Inneren des Giganten","\u0423\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0456 \u0433\u0456\u0433\u0430\u043D\u0442\u0430","Dentro del gigante","Dans le g\xE9ant"],"\u043E\u0431\u043B\u0435\u0442\u0430\u0439 \u0431\u0430\u043B\u043A\u0438":["dodge the beams","weich den Tr\xE4gern aus","\u043E\u0431\u043B\u0456\u0442\u0430\u0439 \u0431\u0430\u043B\u043A\u0438","esquiva las vigas","\xE9vite les poutres"],\u0423\u0449\u0435\u043B\u044C\u0435:["The gorge","Die Schlucht","\u0423\u0449\u0435\u043B\u0438\u043D\u0430","El ca\xF1\xF3n","Le d\xE9fil\xE9"],"\u0446\u0435\u043B\u044C\u0441\u044F \u0432 \u043F\u0440\u043E\u0441\u0432\u0435\u0442":["aim for the gap","ziel auf die L\xFCcke","\u0446\u0456\u043B\u044C \u0443 \u043F\u0440\u043E\u0441\u0432\u0456\u0442","apunta al hueco","vise l'ouverture"],"\u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438":["fighters have arrived","J\xE4ger tauchen auf","\u0437'\u044F\u0432\u0438\u043B\u0438\u0441\u044F \u0432\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447\u0456","llegan los cazas","les chasseurs arrivent"],"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u043B\u0435\u0442\u044F\u0442 \u043D\u0430\u043F\u0435\u0440\u0435\u0440\u0435\u0437":["meteors cross your path","Meteore kreuzen deinen Weg","\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0438 \u043B\u0435\u0442\u044F\u0442\u044C \u043D\u0430\u0432\u043F\u0435\u0440\u0435\u0439\u043C\u0438","los meteoritos cruzan tu ruta","des m\xE9t\xE9orites coupent ta route"],"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435, \u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0430\u0441\u044B":["more meteors, aces join in","mehr Meteore, Asse greifen ein","\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0456\u0432 \u0431\u0456\u043B\u044C\u0448\u0435, \u0437'\u044F\u0432\u0438\u043B\u0438\u0441\u044F \u0430\u0441\u0438","m\xE1s meteoritos, aparecen los ases","plus de m\xE9t\xE9orites, des as arrivent"],"\u043A\u043E\u043B\u044C\u0446\u0430 \u0442\u0435\u043F\u0435\u0440\u044C \u0434\u0432\u0438\u0433\u0430\u044E\u0442\u0441\u044F":["the rings are moving now","die Ringe bewegen sich jetzt","\u043A\u0456\u043B\u044C\u0446\u044F \u0442\u0435\u043F\u0435\u0440 \u0440\u0443\u0445\u0430\u044E\u0442\u044C\u0441\u044F","ahora los anillos se mueven","les anneaux bougent maintenant"],"\u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442\u0441\u044F \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u044B\u0435 \u0434\u043E\u0436\u0434\u0438":["meteor showers begin","Meteorschauer beginnen","\u043F\u043E\u0447\u0438\u043D\u0430\u044E\u0442\u044C\u0441\u044F \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u0456 \u0434\u043E\u0449\u0456","empiezan las lluvias de meteoritos","les pluies de m\xE9t\xE9orites commencent"],"\u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B \u0433\u0443\u0449\u0435, \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u0431\u044B\u0441\u0442\u0440\u0435\u0435":["denser asteroids, faster meteors","dichtere Asteroiden, schnellere Meteore","\u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0438 \u0433\u0443\u0441\u0442\u0456\u0448\u0456, \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0438 \u0448\u0432\u0438\u0434\u0448\u0456","m\xE1s asteroides, meteoritos m\xE1s r\xE1pidos","ast\xE9ro\xEFdes plus denses, m\xE9t\xE9orites plus rapides"],"\u0430\u0441\u043E\u0432 \u0432\u0441\u0451 \u0431\u043E\u043B\u044C\u0448\u0435":["more and more aces","immer mehr Asse","\u0430\u0441\u0456\u0432 \u0434\u0435\u0434\u0430\u043B\u0456 \u0431\u0456\u043B\u044C\u0448\u0435","cada vez m\xE1s ases","de plus en plus d'as"],"\u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436":["the Guardian lies ahead","der W\xE4chter wartet","\u043F\u043E\u043F\u0435\u0440\u0435\u0434\u0443 \u0421\u0442\u0440\u0430\u0436","el Guardi\xE1n te espera","le Gardien t'attend"],"\u0442\u0443\u043C\u0430\u043D \u0438 \u043C\u043E\u043B\u043D\u0438\u0438":["fog and lightning","Nebel und Blitze","\u0442\u0443\u043C\u0430\u043D \u0456 \u0431\u043B\u0438\u0441\u043A\u0430\u0432\u043A\u0438","niebla y rayos","brume et \xE9clairs"],"\u0432\u0441\u0451 \u0441\u0440\u0430\u0437\u0443 \u0438 \u0435\u0449\u0451 \u0431\u044B\u0441\u0442\u0440\u0435\u0435":["everything at once, and faster","alles auf einmal, noch schneller","\u0432\u0441\u0435 \u043E\u0434\u0440\u0430\u0437\u0443 \u0456 \u0449\u0435 \u0448\u0432\u0438\u0434\u0448\u0435","todo a la vez y m\xE1s r\xE1pido","tout \xE0 la fois, encore plus vite"],"\u041F\u043E\u043B\u0435 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u043E\u0432":["Asteroid field","Asteroidenfeld","\u041F\u043E\u043B\u0435 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0456\u0432","Campo de asteroides","Champ d'ast\xE9ro\xEFdes"],"\u041B\u0435\u0434\u044F\u043D\u043E\u0435 \u043F\u043E\u043B\u0435":["Ice field","Eisfeld","\u041A\u0440\u0438\u0436\u0430\u043D\u0435 \u043F\u043E\u043B\u0435","Campo de hielo","Champ de glace"],"\u041A\u043B\u0430\u0434\u0431\u0438\u0449\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0435\u0439":["Ship graveyard","Schiffsfriedhof","\u0426\u0432\u0438\u043D\u0442\u0430\u0440 \u043A\u043E\u0440\u0430\u0431\u043B\u0456\u0432","Cementerio de naves","Cimeti\xE8re de vaisseaux"],"\u0413\u0440\u043E\u0437\u043E\u0432\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C":["Storm nebula","Gewitternebel","\u0413\u0440\u043E\u0437\u043E\u0432\u0430 \u0442\u0443\u043C\u0430\u043D\u043D\u0456\u0441\u0442\u044C","Nebulosa de tormenta","N\xE9buleuse orageuse"],\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442:["Dreadnought","Schlachtschiff","\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442","Acorazado","Cuirass\xE9"],"\u0431\u044C\u0451\u0442 \u0437\u0430\u043B\u043F\u0430\u043C\u0438: \u043D\u0435 \u0441\u0442\u043E\u0439 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435":["fires in volleys: keep moving","feuert Salven: bleib in Bewegung","\u0431'\u0454 \u0437\u0430\u043B\u043F\u0430\u043C\u0438: \u043D\u0435 \u0441\u0442\u0456\u0439 \u043D\u0430 \u043C\u0456\u0441\u0446\u0456","dispara r\xE1fagas: no te quedes quieto","tire par salves : reste en mouvement"],\u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C:["Carrier","Tr\xE4gerschiff","\u041D\u043E\u0441\u0456\u0439","Portanaves","Porte-chasseurs"],"\u0432\u044B\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438":["launches fighters","startet J\xE4ger","\u0432\u0438\u043F\u0443\u0441\u043A\u0430\u0454 \u0432\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447\u0456","lanza cazas","lance des chasseurs"],\u0421\u0442\u0440\u0430\u0436:["Guardian","W\xE4chter","\u0421\u0442\u0440\u0430\u0436","Guardi\xE1n","Gardien"],"\u0441\u0442\u0440\u0435\u043B\u044F\u0439, \u043A\u043E\u0433\u0434\u0430 \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E":["shoot while the core is open","schie\xDF, wenn der Kern offen ist","\u0441\u0442\u0440\u0456\u043B\u044F\u0439, \u043A\u043E\u043B\u0438 \u044F\u0434\u0440\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0435","dispara cuando el n\xFAcleo est\xE9 abierto","tire quand le noyau est ouvert"],"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E":["Guardian: core open","W\xE4chter: Kern offen","\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0435","Guardi\xE1n: n\xFAcleo abierto","Gardien : noyau ouvert"],"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u043E":["Guardian: core closed","W\xE4chter: Kern geschlossen","\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0437\u0430\u043A\u0440\u0438\u0442\u0435","Guardi\xE1n: n\xFAcleo cerrado","Gardien : noyau ferm\xE9"],"\u0414\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Ship available:","Schiff verf\xFCgbar:","\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave disponible:","Vaisseau disponible :"],\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B:["Crystals","Kristalle","\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u0438","Cristales","Cristaux"],\u041A\u043E\u043B\u044C\u0446\u043E:["Ring","Ring","\u041A\u0456\u043B\u044C\u0446\u0435","Anillo","Anneau"],"\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043D\u0442\u0440":["Dead centre","Genau in die Mitte","\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043D\u0442\u0440","En pleno centro","En plein centre"],\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B:["Crystal","Kristall","\u041A\u0440\u0438\u0441\u0442\u0430\u043B","Cristal","Cristal"],"\u0421\u0431\u0438\u0442\u044B\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434":["Asteroid destroyed","Asteroid zerst\xF6rt","\u0417\u0431\u0438\u0442\u0438\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434","Asteroide destruido","Ast\xE9ro\xEFde d\xE9truit"],"\u0421\u0431\u0438\u0442\u044B\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442":["Meteor destroyed","Meteor zerst\xF6rt","\u0417\u0431\u0438\u0442\u0438\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442","Meteorito destruido","M\xE9t\xE9orite d\xE9truite"],"\u041F\u0440\u043E\u043B\u0451\u0442 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443":["Close call","Knapp vorbei","\u041F\u0440\u043E\u043B\u0456\u0442 \u0432\u043F\u0440\u0438\u0442\u0443\u043B","Por los pelos","De justesse"],"\u041F\u0440\u043E\u043B\u0451\u0442 \u0432 \u0449\u0435\u043B\u044C":["Through the gap","Durch die L\xFCcke","\u041F\u0440\u043E\u043B\u0456\u0442 \u0443 \u0449\u0456\u043B\u0438\u043D\u0443","Por el hueco","Par la br\xE8che"],"\u0422\u043E\u043D\u043D\u0435\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430":["Clean tunnel run","Tunnel ohne Treffer","\u0422\u0443\u043D\u0435\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0443","T\xFAnel sin golpes","Tunnel sans choc"],\u0418\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u044C:["Fighter","J\xE4ger","\u0412\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447","Caza","Chasseur"],\u0410\u0441:["Ace","Ass","\u0410\u0441","As","As"],"\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0439 \u0441\u0435\u043A\u0442\u043E\u0440":["Sector cleared","Sektor geschafft","\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u0438\u0439 \u0441\u0435\u043A\u0442\u043E\u0440","Sector superado","Secteur termin\xE9"],\u0411\u043E\u0441\u0441:["Boss","Boss","\u0411\u043E\u0441","Jefe","Boss"],\u0411\u0440\u043E\u043D\u0437\u0430:["Bronze","Bronze","\u0411\u0440\u043E\u043D\u0437\u0430","Bronce","Bronze"],\u0421\u0435\u0440\u0435\u0431\u0440\u043E:["Silver","Silber","\u0421\u0440\u0456\u0431\u043B\u043E","Plata","Argent"],\u0417\u043E\u043B\u043E\u0442\u043E:["Gold","Gold","\u0417\u043E\u043B\u043E\u0442\u043E","Oro","Or"],\u041F\u043B\u0430\u0442\u0438\u043D\u0430:["Platinum","Platin","\u041F\u043B\u0430\u0442\u0438\u043D\u0430","Platino","Platine"],"\u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F!":["Today's best!","Tagesbestwert!","\u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0438\u0439 \u0437\u0430 \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456!","\xA1Lo mejor de hoy!","Meilleur du jour !"],"{0}-\u0435 \u043C\u0435\u0441\u0442\u043E \u0432 \u0442\u0432\u043E\u0451\u043C \u0442\u043E\u043F\u0435":["#{0} in your top 10","Platz {0} in deinen Top 10","{0}-\u0435 \u043C\u0456\u0441\u0446\u0435 \u0443 \u0442\u0432\u043E\u0454\u043C\u0443 \u0442\u043E\u043F\u0456","Puesto {0} de tu top 10","N\xB0 {0} de ton top 10"],"\u041A\u043E\u0440\u0430\u0431\u043B\u044C \u0441\u0431\u0438\u0442":["Ship destroyed","Schiff zerst\xF6rt","\u041A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \u0437\u0431\u0438\u0442\u043E","Nave destruida","Vaisseau d\xE9truit"],"\u041B\u0443\u0447\u0448\u0435 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E \u043D\u0430 {0}.":["Better than before by {0}.","Um {0} besser als zuvor.","\u041A\u0440\u0430\u0449\u0435 \u0437\u0430 \u043C\u0438\u043D\u0443\u043B\u0435 \u043D\u0430 {0}.","Mejoraste {0}.","{0} de mieux qu'avant."],"\u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442.":["Your first result.","Dein erstes Ergebnis.","\u041F\u0435\u0440\u0448\u0438\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442.","Tu primer resultado.","Ton premier r\xE9sultat."],"\u0414\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u043B\u043E {0}.":["{0} short of the record.","Zum Rekord fehlen: {0}.","\u0414\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0443 \u043D\u0435 \u0432\u0438\u0441\u0442\u0430\u0447\u0438\u043B\u043E {0}.","Te faltaron {0} para el r\xE9cord.","Il manquait {0} pour le record."]," \u0412\u043F\u0435\u0440\u0435\u0434\u0438 {0}: {1}.":[" Ahead of you, {0}: {1}."," Vor dir, {0}: {1}."," \u041F\u043E\u043F\u0435\u0440\u0435\u0434\u0443 {0}: {1}."," Por delante, {0}: {1}."," Devant toi, {0} : {1}."]," \u0417\u0430 \u043F\u0435\u0440\u0432\u043E\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0441\u0435\u0433\u043E\u0434\u043D\u044F +50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432.":[" First daily run today: +50 crystals."," Erster Tagesflug heute: +50 Kristalle."," \u0417\u0430 \u043F\u0435\u0440\u0448\u0435 \u0437\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456 +50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432."," Primer reto de hoy: +50 cristales."," Premier d\xE9fi du jour : +50 cristaux."],"\u041C\u0435\u0434\u0430\u043B\u044C: {0}. ":["Medal: {0}. ","Medaille: {0}. ","\u041C\u0435\u0434\u0430\u043B\u044C: {0}. ","Medalla: {0}. ","M\xE9daille : {0}. "],"\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0438 \xAB{0}\xBB: {1}.":["{1} to the {0} medal.","Noch {1} bis zur Medaille \u201E{0}\u201C.","\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0456 \xAB{0}\xBB: {1}.","Para la medalla de {0}: {1}.","M\xE9daille {0} : encore {1}."],"\u0421\u0435\u043A\u0442\u043E\u0440 {0}. \u041B\u0443\u0447\u0448\u0438\u0439 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \xD7{1}. \u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432: +{2}, \u0432\u0441\u0435\u0433\u043E {3}.":["Sector {0}. Best multiplier \xD7{1}. Crystals: +{2}, {3} in total.","Sektor {0}. Bester Multiplikator \xD7{1}. Kristalle: +{2}, insgesamt {3}.","\u0421\u0435\u043A\u0442\u043E\u0440 {0}. \u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0438\u0439 \u043C\u043D\u043E\u0436\u043D\u0438\u043A \xD7{1}. \u041A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432: +{2}, \u0443\u0441\u044C\u043E\u0433\u043E {3}.","Sector {0}. Mejor multiplicador \xD7{1}. Cristales: +{2}, total {3}.","Secteur {0}. Meilleur multiplicateur \xD7{1}. Cristaux : +{2}, total {3}."],\u041A\u043E\u0440\u0430\u0431\u043B\u044C:["Ship","Schiff","\u041A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave","Vaisseau"],\u0423\u043B\u0443\u0447\u0448\u0438\u0442\u044C:["Upgrade","Ausbau","\u041F\u043E\u043A\u0440\u0430\u0449\u0438\u0442\u0438","Mejorar","Am\xE9liorer"],\u041F\u043E\u043A\u0440\u0430\u0441\u0438\u0442\u044C:["Paint","Lack","\u0424\u0430\u0440\u0431\u0430","Pintar","Peindre"],"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Previous ship","Vorheriges Schiff","\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u0456\u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave anterior","Vaisseau pr\xE9c\xE9dent"],"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Next ship","N\xE4chstes Schiff","\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave siguiente","Vaisseau suivant"],"{0} \u0438\u0437 {1}":["{0} of {1}","{0} von {1}","{0} \u0437 {1}","{0} de {1}","{0} sur {1}"],"\u0441\u0435\u043A\u0442\u043E\u0440 {0} \u0438\u0437 {1}":["sector {0} of {1}","Sektor {0} von {1}","\u0441\u0435\u043A\u0442\u043E\u0440 {0} \u0437 {1}","sector {0} de {1}","secteur {0} sur {1}"],\u0423\u0440\u043E\u043D:["Damage","Schaden","\u0428\u043A\u043E\u0434\u0430","Da\xF1o","D\xE9g\xE2ts"],\u041C\u0430\u043D\u0451\u0432\u0440:["Handling","Wendigkeit","\u041C\u0430\u043D\u0435\u0432\u0440","Manejo","Maniabilit\xE9"],\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C:["Speed","Tempo","\u0428\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C","Velocidad","Vitesse"],"\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0435 \u043F\u0443\u0448\u043A\u0438":["Cool guns","K\xFChle Waffen","\u0425\u043E\u043B\u043E\u0434\u043D\u0456 \u0433\u0430\u0440\u043C\u0430\u0442\u0438","Ca\xF1ones fr\xEDos","Canons froids"],\u0412\u044B\u0431\u0440\u0430\u043D:["Selected","Ausgew\xE4hlt","\u041E\u0431\u0440\u0430\u043D\u043E","Elegida","Choisi"],\u0412\u044B\u0431\u0440\u0430\u0442\u044C:["Select","Ausw\xE4hlen","\u041E\u0431\u0440\u0430\u0442\u0438","Elegir","Choisir"],"\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 {0}":["Buy for {0}","Kaufen f\xFCr {0}","\u041A\u0443\u043F\u0438\u0442\u0438 \u0437\u0430 {0}","Comprar por {0}","Acheter pour {0}"],\u0417\u0430\u043A\u0440\u044B\u0442:["Locked","Gesperrt","\u0417\u0430\u043A\u0440\u0438\u0442\u043E","Bloqueada","Verrouill\xE9"],"\u041D\u0430\u043A\u043E\u043F\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B":["Save up crystals","Kristalle sammeln","\u041D\u0430\u0437\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438","Re\xFAne cristales","R\xE9unis les cristaux"],"\u041C\u0430\u043A\u0441.":["Max","Max.","\u041C\u0430\u043A\u0441.","M\xE1x.","Max."],"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u0443\u043F\u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Buy the ship first","Kauf zuerst das Schiff","\u0421\u043F\u0435\u0440\u0448\u0443 \u043A\u0443\u043F\u0438 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Primero compra la nave","Ach\xE8te d'abord le vaisseau"],"\u041A\u0443\u043F\u0438\u0442\u044C \u043A\u0440\u0430\u0441\u043A\u0443 \u0437\u0430 {0}":["Buy paint for {0}","Lack kaufen f\xFCr {0}","\u041A\u0443\u043F\u0438\u0442\u0438 \u0444\u0430\u0440\u0431\u0443 \u0437\u0430 {0}","Comprar pintura por {0}","Acheter la peinture : {0}"],"\u041D\u0443\u0436\u043D\u043E {0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432":["Costs {0} crystals","Kostet {0} Kristalle","\u041F\u043E\u0442\u0440\u0456\u0431\u043D\u043E {0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432","Cuesta {0} cristales","{0} cristaux requis"],"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 3-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430":["Reach sector 3","Erreiche Sektor 3","\u0414\u0456\u0439\u0434\u0438 \u0434\u043E 3-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430","Llega al sector 3","Atteins le secteur 3"],"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 6-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430":["Reach sector 6","Erreiche Sektor 6","\u0414\u0456\u0439\u0434\u0438 \u0434\u043E 6-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430","Llega al sector 6","Atteins le secteur 6"],"\u041F\u043E\u0431\u0435\u0434\u0438 \u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442\u0430":["Defeat the Dreadnought","Besiege das Schlachtschiff","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0438 \u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442","Derrota al Acorazado","Bats le Cuirass\xE9"],"\u041F\u043E\u0431\u0435\u0434\u0438 \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044F":["Defeat the Carrier","Besiege das Tr\xE4gerschiff","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0438 \u041D\u043E\u0441\u0456\u044F","Derrota al Portanaves","Bats le Porte-chasseurs"],"\u041F\u043E\u0431\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436\u0430":["Defeat the Guardian","Besiege den W\xE4chter","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0438 \u0421\u0442\u0440\u0430\u0436\u0430","Derrota al Guardi\xE1n","Bats le Gardien"],\u0421\u0442\u0440\u0438\u0436:["Swift","Segler","\u0421\u0442\u0440\u0438\u0436","Vencejo","Martinet"],\u0428\u0435\u0440\u0448\u0435\u043D\u044C:["Hornet","Hornisse","\u0428\u0435\u0440\u0448\u0435\u043D\u044C","Avisp\xF3n","Frelon"],\u0411\u0430\u0441\u0442\u0438\u043E\u043D:["Bastion","Bastion","\u0411\u0430\u0441\u0442\u0456\u043E\u043D","Basti\xF3n","Bastion"],\u041A\u043E\u043C\u0435\u0442\u0430:["Comet","Komet","\u041A\u043E\u043C\u0435\u0442\u0430","Cometa","Com\xE8te"],\u0424\u0430\u043D\u0442\u043E\u043C:["Phantom","Phantom","\u0424\u0430\u043D\u0442\u043E\u043C","Fantasma","Fant\xF4me"],\u0413\u0440\u043E\u043C:["Thunder","Donner","\u0413\u0440\u0456\u043C","Trueno","Tonnerre"],"\u0420\u043E\u0432\u043D\u044B\u0439 \u0432\u043E \u0432\u0441\u0451\u043C. \u0421 \u043D\u0435\u0433\u043E \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442.":["Good at everything. Everyone starts here.","In allem solide. Damit f\xE4ngt jeder an.","\u0420\u0456\u0432\u043D\u0438\u0439 \u0443 \u0432\u0441\u044C\u043E\u043C\u0443. \u0417 \u043D\u044C\u043E\u0433\u043E \u043F\u043E\u0447\u0438\u043D\u0430\u044E\u0442\u044C.","Equilibrada en todo. Con ella se empieza.","\xC9quilibr\xE9 en tout. On commence avec lui."],"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0438 \u044E\u0440\u043A\u0438\u0439, \u043D\u043E \u0449\u0438\u0442 \u0442\u043E\u043D\u043A\u0438\u0439.":["Fast and nimble, but a thin shield.","Schnell und wendig, aber d\xFCnner Schild.","\u0428\u0432\u0438\u0434\u043A\u0438\u0439 \u0456 \u0432\u0435\u0440\u0442\u043A\u0438\u0439, \u0430\u043B\u0435 \u0449\u0438\u0442 \u0442\u043E\u043D\u043A\u0438\u0439.","R\xE1pida y \xE1gil, pero con poco escudo.","Rapide et agile, mais bouclier mince."],"\u0422\u043E\u043B\u0441\u0442\u044B\u0439 \u0449\u0438\u0442 \u0438 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u0443\u0448\u043A\u0438. \u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E.":["Thick shield and heavy guns. Turns slowly.","Dicker Schild, schwere Waffen. Dreht langsam.","\u0422\u043E\u0432\u0441\u0442\u0438\u0439 \u0449\u0438\u0442 \u0456 \u0432\u0430\u0436\u043A\u0456 \u0433\u0430\u0440\u043C\u0430\u0442\u0438. \u041F\u043E\u0432\u0435\u0440\u0442\u0430\u0454 \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u043E.","Escudo grueso y ca\xF1ones pesados. Gira despacio.","Bouclier \xE9pais, canons lourds. Tourne lentement."],"\u041A\u0440\u044B\u043B\u044C\u044F \u0432\u043F\u0435\u0440\u0451\u0434, \u0434\u043E\u043B\u0433\u0438\u0439 \u0444\u043E\u0440\u0441\u0430\u0436, \u043C\u043E\u0449\u043D\u044B\u0439 \u0437\u0430\u043B\u043F.":["Forward-swept wings, long boost, strong guns.","Fl\xFCgel nach vorn, langer Boost, starke Waffen.","\u041A\u0440\u0438\u043B\u0430 \u0432\u043F\u0435\u0440\u0435\u0434, \u0434\u043E\u0432\u0433\u0438\u0439 \u0444\u043E\u0440\u0441\u0430\u0436, \u043F\u043E\u0442\u0443\u0436\u043D\u0438\u0439 \u0437\u0430\u043B\u043F.","Alas hacia delante, turbo largo, gran potencia.","Ailes vers l'avant, long turbo, tir puissant."],"\u0413\u0440\u0430\u043D\u0451\u043D\u044B\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043A\u0430: \u0441\u0430\u043C\u044B\u0439 \u044E\u0440\u043A\u0438\u0439, \u0449\u0438\u0442 \u0441\u043B\u0430\u0431\u044B\u0439.":["Faceted stealth ship: the most agile, weak shield.","Kantiger Tarnj\xE4ger: am wendigsten, schwacher Schild.","\u0413\u0440\u0430\u043D\u043E\u0432\u0430\u043D\u0438\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043A\u0430: \u043D\u0430\u0439\u0432\u0435\u0440\u0442\u043A\u0456\u0448\u0438\u0439, \u0449\u0438\u0442 \u0441\u043B\u0430\u0431\u043A\u0438\u0439.","Nave furtiva: la m\xE1s \xE1gil, escudo d\xE9bil.","Furtif \xE0 facettes : le plus agile, bouclier faible."],"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0432\u043E\u043B\u0430 \u0438 \u0447\u0435\u0442\u044B\u0440\u0435 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F. \u041B\u0435\u0442\u0430\u044E\u0449\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C.":["Four guns and four engines. A flying fortress.","Vier Rohre, vier Triebwerke. Eine fliegende Festung.","\u0427\u043E\u0442\u0438\u0440\u0438 \u0441\u0442\u0432\u043E\u043B\u0438 \u0439 \u0447\u043E\u0442\u0438\u0440\u0438 \u0434\u0432\u0438\u0433\u0443\u043D\u0438. \u041B\u0435\u0442\u044E\u0447\u0430 \u0444\u043E\u0440\u0442\u0435\u0446\u044F.","Cuatro ca\xF1ones y cuatro motores. Una fortaleza volante.","Quatre canons, quatre moteurs. Une forteresse volante."],\u0417\u0430\u043B\u043F:["Salvo","Salve","\u0417\u0430\u043B\u043F","Salva","Salve"],"8 \u0441\u043D\u0430\u0440\u044F\u0434\u043E\u0432 \u043F\u043E \u0440\u0430\u0437\u043D\u044B\u043C \u0446\u0435\u043B\u044F\u043C":["8 homing missiles at different targets","8 Lenkraketen auf verschiedene Ziele","8 \u0440\u0430\u043A\u0435\u0442 \u043F\u043E \u0440\u0456\u0437\u043D\u0438\u0445 \u0446\u0456\u043B\u044F\u0445","8 misiles a distintos blancos","8 missiles sur des cibles diff\xE9rentes"],\u0420\u044B\u0432\u043E\u043A:["Dash","Sprint","\u0420\u0438\u0432\u043E\u043A","Sprint","Ru\xE9e"],"\u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u043D\u0435\u0443\u044F\u0437\u0432\u0438\u043C\u043E\u0433\u043E \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u044F":["a second of invulnerable speed","eine Sekunde unverwundbares Tempo","\u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u043D\u0435\u0432\u0440\u0430\u0437\u043B\u0438\u0432\u043E\u0433\u043E \u043F\u0440\u0438\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044F","un segundo de velocidad invulnerable","une seconde de vitesse invuln\xE9rable"],\u0422\u0430\u0440\u0430\u043D:["Ram","Ramme","\u0422\u0430\u0440\u0430\u043D","Ariete","B\xE9lier"],"3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0441\u043D\u043E\u0441\u0438\u0442 \u0432\u0441\u0451 \u043D\u0430 \u043F\u0443\u0442\u0438":["smashes everything for 3 seconds","rammt 3 Sekunden lang alles weg","3 \u0441\u0435\u043A\u0443\u043D\u0434\u0438 \u0437\u043D\u043E\u0441\u0438\u0442\u044C \u0443\u0441\u0435 \u043D\u0430 \u0448\u043B\u044F\u0445\u0443","arrasa con todo durante 3 segundos","pulv\xE9rise tout pendant 3 secondes"],\u0418\u043C\u043F\u0443\u043B\u044C\u0441:["Pulse","Impuls","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","Pulso","Onde"],"\u0432\u043E\u043B\u043D\u0430 \u0441\u043C\u0435\u0442\u0430\u0435\u0442 \u043A\u0430\u043C\u043D\u0438 \u0438 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u044B":["a wave wipes out rocks and shots","eine Welle fegt Steine und Sch\xFCsse weg","\u0445\u0432\u0438\u043B\u044F \u0437\u043C\u0456\u0442\u0430\u0454 \u043A\u0430\u043C\u0456\u043D\u043D\u044F \u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","una onda barre rocas y disparos","une onde balaie roches et tirs"],\u0424\u0430\u0437\u0430:["Phase","Phase","\u0424\u0430\u0437\u0430","Fase","Phase"],"3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448\u044C \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0441\u0451":["pass through everything for 3 seconds","3 Sekunden durch alles hindurch","3 \u0441\u0435\u043A\u0443\u043D\u0434\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448 \u043A\u0440\u0456\u0437\u044C \u0443\u0441\u0435","atraviesas todo durante 3 segundos","traverse tout pendant 3 secondes"],\u0423\u0440\u0430\u0433\u0430\u043D:["Storm","Orkan","\u0423\u0440\u0430\u0433\u0430\u043D","Hurac\xE1n","Ouragan"],"5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0440\u0435\u043B\u044C\u0431\u044B \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430":["5 seconds of fire without heat","5 Sekunden Feuer ohne \xDCberhitzen","5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0440\u0456\u043B\u044C\u0431\u0438 \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0456\u0432\u0443","5 segundos de fuego sin calentarse","5 secondes de tir sans surchauffe"],\u0417\u0430\u0432\u043E\u0434\u0441\u043A\u0430\u044F:["Factory","Werkslack","\u0417\u0430\u0432\u043E\u0434\u0441\u044C\u043A\u0430","De f\xE1brica","D'usine"],\u0421\u043D\u0435\u0433:["Snow","Schnee","\u0421\u043D\u0456\u0433","Nieve","Neige"],\u041D\u043E\u0447\u044C:["Night","Nacht","\u041D\u0456\u0447","Noche","Nuit"],\u041F\u0443\u0441\u0442\u044B\u043D\u044F:["Desert","W\xFCste","\u041F\u0443\u0441\u0442\u0435\u043B\u044F","Desierto","D\xE9sert"],\u0425\u0430\u043A\u0438:["Khaki","Khaki","\u0425\u0430\u043A\u0456","Caqui","Kaki"],\u041A\u0440\u043E\u0432\u044C:["Crimson","Blutrot","\u041A\u0440\u043E\u0432","Carmes\xED","\xC9carlate"],\u041B\u0430\u0437\u0443\u0440\u044C:["Azure","Azur","\u0411\u043B\u0430\u043A\u0438\u0442\u044C","Azur","Azur"],\u041F\u0443\u0448\u043A\u0438:["Guns","Waffen","\u0413\u0430\u0440\u043C\u0430\u0442\u0438","Ca\xF1ones","Canons"],\u041E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435:["Cooling","K\xFChlung","\u041E\u0445\u043E\u043B\u043E\u0434\u0436\u0435\u043D\u043D\u044F","Refrigeraci\xF3n","Refroidissement"],\u041C\u0430\u0433\u043D\u0438\u0442:["Magnet","Magnet","\u041C\u0430\u0433\u043D\u0456\u0442","Im\xE1n","Aimant"],"+15 \u043A \u0437\u0430\u043F\u0430\u0441\u0443":["+15 capacity","+15 Kapazit\xE4t","+15 \u0434\u043E \u0437\u0430\u043F\u0430\u0441\u0443","+15 de capacidad","+15 de capacit\xE9"],"+20% \u0443\u0440\u043E\u043D\u0430":["+20% damage","+20 % Schaden","+20% \u0448\u043A\u043E\u0434\u0438","+20 % de da\xF1o","+20 % de d\xE9g\xE2ts"],"\u043F\u0443\u0448\u043A\u0438 \u0433\u0440\u0435\u044E\u0442\u0441\u044F \u043D\u0430 8% \u043C\u0435\u043D\u044C\u0448\u0435":["guns heat up 8% less","Waffen erhitzen 8 % weniger","\u0433\u0430\u0440\u043C\u0430\u0442\u0438 \u0433\u0440\u0456\u044E\u0442\u044C\u0441\u044F \u043D\u0430 8% \u043C\u0435\u043D\u0448\u0435","los ca\xF1ones se calientan un 8 % menos","les canons chauffent 8 % de moins"],"\u0431\u0430\u043A \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430 15%":["tank is 15% bigger","Tank 15 % gr\xF6\xDFer","\u0431\u0430\u043A \u0431\u0456\u043B\u044C\u0448\u0438\u0439 \u043D\u0430 15%","dep\xF3sito un 15 % mayor","r\xE9servoir 15 % plus grand"],"\u0434\u0430\u043B\u044C\u0448\u0435 \u0442\u044F\u043D\u0435\u0442 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B":["pulls crystals from farther","zieht Kristalle weiter an","\u0434\u0430\u043B\u0456 \u0442\u044F\u0433\u043D\u0435 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438","atrae cristales desde m\xE1s lejos","attire les cristaux de plus loin"],"\u041E\u0431\u044B\u0447\u043D\u0430\u044F \u0438\u0433\u0440\u0430":["Free flight","Freier Flug","\u0417\u0432\u0438\u0447\u0430\u0439\u043D\u0430 \u0433\u0440\u0430","Vuelo libre","Vol libre"],"\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043E\u0434\u0438\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C \xAB\u0421\u0442\u0440\u0438\u0436\xBB \u0431\u0435\u0437 \u043F\u0440\u043E\u043A\u0430\u0447\u043A\u0438. \u041D\u043E\u0432\u0430\u044F \u0431\u0443\u0434\u0435\u0442 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443.":["Today everyone flies the same track in a stock Swift. A new one comes at midnight UTC.","Heute fliegen alle dieselbe Strecke im Segler ohne Ausbau. Um Mitternacht UTC kommt eine neue.","\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456 \u0432 \u0443\u0441\u0456\u0445 \u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0441\u0430 \u0439 \u043E\u0434\u0438\u043D \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \xAB\u0421\u0442\u0440\u0438\u0436\xBB \u0431\u0435\u0437 \u043F\u0440\u043E\u043A\u0430\u0447\u0443\u0432\u0430\u043D\u043D\u044F. \u041D\u043E\u0432\u0430 \u0431\u0443\u0434\u0435 \u043E\u043F\u0456\u0432\u043D\u043E\u0447\u0456 \u0437\u0430 \u0413\u0440\u0438\u043D\u0432\u0456\u0447\u0435\u043C.","Hoy todos vuelan la misma ruta con un Vencejo sin mejoras. Habr\xE1 otra a medianoche UTC.","Aujourd'hui, m\xEAme parcours pour tous avec un Martinet de s\xE9rie. Le prochain arrive \xE0 minuit UTC."],\u0422\u044B:["You","Du","\u0422\u0438","T\xFA","Toi"],"\u0441\u0435\u043A\u0442\u043E\u0440 {0}, {1}":["sector {0}, {1}","Sektor {0}, {1}","\u0441\u0435\u043A\u0442\u043E\u0440 {0}, {1}","sector {0}, {1}","secteur {0}, {1}"],"\u0441\u0435\u043A\u0442\u043E\u0440 {0}":["sector {0}","Sektor {0}","\u0441\u0435\u043A\u0442\u043E\u0440 {0}","sector {0}","secteur {0}"],"\u043F\u043E\u043F\u044B\u0442\u043E\u043A: {0}":["attempts: {0}","Versuche: {0}","\u0441\u043F\u0440\u043E\u0431: {0}","intentos: {0}","essais : {0}"],"\u0438\u0437 \u043F\u0440\u043E\u0448\u043B\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438":["from an older version","aus alter Version","\u0437 \u043C\u0438\u043D\u0443\u043B\u043E\u0457 \u0432\u0435\u0440\u0441\u0456\u0457","de una versi\xF3n anterior","d'une ancienne version"],"\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E. \u0421\u043B\u0435\u0442\u0430\u0439 \u0445\u043E\u0442\u044F \u0431\u044B \u0440\u0430\u0437.":["Nothing here yet. Fly at least once.","Noch leer. Flieg erst mal eine Runde.","\u041F\u043E\u043A\u0438 \u043F\u043E\u0440\u043E\u0436\u043D\u044C\u043E. \u0417\u043B\u0456\u0442\u0430\u0439 \u0445\u043E\u0447\u0430 \u0431 \u0440\u0430\u0437.","A\xFAn no hay nada. Vuela al menos una vez.","Encore vide. Fais au moins un vol."],"\u0412\u0441\u0435 \u0438\u0433\u0440\u043E\u043A\u0438":["All players","Alle Spieler","\u0423\u0441\u0456 \u0433\u0440\u0430\u0432\u0446\u0456","Todos los jugadores","Tous les joueurs"],"\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u2026":["Loading\u2026","L\xE4dt\u2026","\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0443\u044E\u2026","Cargando\u2026","Chargement\u2026"],"\u041F\u043E\u043A\u0430 \u043D\u0438\u043A\u043E\u0433\u043E. \u0411\u0443\u0434\u044C \u043F\u0435\u0440\u0432\u044B\u043C.":["Nobody yet. Be the first.","Noch niemand. Sei der Erste.","\u041F\u043E\u043A\u0438 \u043D\u0456\u043A\u043E\u0433\u043E. \u0411\u0443\u0434\u044C \u043F\u0435\u0440\u0448\u0438\u043C.","A\xFAn nadie. S\xE9 el primero.","Personne encore. Sois le premier."],"\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C.":["No connection to the server.","Keine Verbindung zum Server.","\u041D\u0435\u043C\u0430\u0454 \u0437\u0432'\u044F\u0437\u043A\u0443 \u0456\u0437 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C.","Sin conexi\xF3n con el servidor.","Pas de connexion au serveur."],"\u0412\u044B\u0437\u043E\u0432 \u0434\u0440\u0443\u0433\u0443":["Challenge a friend","Freund herausfordern","\u0412\u0438\u043A\u043B\u0438\u043A \u0434\u0440\u0443\u0433\u0443","Reta a un amigo","D\xE9fie un ami"],"\u0422\u0432\u043E\u0451 \u0438\u043C\u044F":["Your name","Dein Name","\u0422\u0432\u043E\u0454 \u0456\u043C'\u044F","Tu nombre","Ton nom"],"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u043E\u0434 \u0441 \u043C\u043E\u0438\u043C \u0440\u0435\u043A\u043E\u0440\u0434\u043E\u043C":["Copy code with my record","Code mit meinem Rekord kopieren","\u0421\u043A\u043E\u043F\u0456\u044E\u0432\u0430\u0442\u0438 \u043A\u043E\u0434 \u0456\u0437 \u043C\u043E\u0457\u043C \u0440\u0435\u043A\u043E\u0440\u0434\u043E\u043C","Copiar c\xF3digo con mi r\xE9cord","Copier le code de mon record"],"\u0422\u0432\u043E\u0439 \u043A\u043E\u0434":["Your code","Dein Code","\u0422\u0432\u0456\u0439 \u043A\u043E\u0434","Tu c\xF3digo","Ton code"],"\u041A\u043E\u0434 \u043E\u0442 \u0434\u0440\u0443\u0433\u0430":["Friend's code","Code vom Freund","\u041A\u043E\u0434 \u0432\u0456\u0434 \u0434\u0440\u0443\u0433\u0430","C\xF3digo de un amigo","Code d'un ami"],\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C:["Add","Hinzuf\xFCgen","\u0414\u043E\u0434\u0430\u0442\u0438","A\xF1adir","Ajouter"],"\u041A\u043E\u0434 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D. \u041E\u0442\u043F\u0440\u0430\u0432\u044C \u0435\u0433\u043E \u0434\u0440\u0443\u0433\u0443.":["Code copied. Send it to your friend.","Code kopiert. Schick ihn deinem Freund.","\u041A\u043E\u0434 \u0441\u043A\u043E\u043F\u0456\u0439\u043E\u0432\u0430\u043D\u043E. \u041D\u0430\u0434\u0456\u0448\u043B\u0438 \u0439\u043E\u0433\u043E \u0434\u0440\u0443\u0433\u0443.","C\xF3digo copiado. Env\xEDaselo a tu amigo.","Code copi\xE9. Envoie-le \xE0 ton ami."],"\u0412\u044B\u0434\u0435\u043B\u0438 \u043A\u043E\u0434 \u0438 \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0435\u0433\u043E.":["Select the code and copy it.","Markiere den Code und kopiere ihn.","\u0412\u0438\u0434\u0456\u043B\u0438 \u043A\u043E\u0434 \u0456 \u0441\u043A\u043E\u043F\u0456\u044E\u0439 \u0439\u043E\u0433\u043E.","Selecciona el c\xF3digo y c\xF3pialo.","S\xE9lectionne le code et copie-le."],"\u041A\u043E\u0434 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442. \u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0435\u0433\u043E \u0446\u0435\u043B\u0438\u043A\u043E\u043C.":["This code doesn't work. Copy all of it.","Der Code passt nicht. Kopiere ihn vollst\xE4ndig.","\u041A\u043E\u0434 \u043D\u0435 \u043F\u0456\u0434\u0445\u043E\u0434\u0438\u0442\u044C. \u0421\u043A\u043E\u043F\u0456\u044E\u0439 \u0439\u043E\u0433\u043E \u043F\u043E\u0432\u043D\u0456\u0441\u0442\u044E.","El c\xF3digo no sirve. C\xF3pialo entero.","Ce code ne marche pas. Copie-le en entier."],"\u042D\u0442\u043E\u0442 \u0432\u044B\u0437\u043E\u0432 \u0437\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u0434\u0435\u043D\u044C.":["This challenge is from another day.","Diese Herausforderung ist von einem anderen Tag.","\u0426\u0435\u0439 \u0432\u0438\u043A\u043B\u0438\u043A \u0437\u0430 \u0456\u043D\u0448\u0438\u0439 \u0434\u0435\u043D\u044C.","Este reto es de otro d\xEDa.","Ce d\xE9fi date d'un autre jour."],"{0}: {1}. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043E\u0431\u043E\u0433\u043D\u0430\u0442\u044C!":["{0}: {1}. Try to beat it!","{0}: {1}. Schaffst du mehr?","{0}: {1}. \u0421\u043F\u0440\u043E\u0431\u0443\u0439 \u043E\u0431\u0456\u0433\u043D\u0430\u0442\u0438!","{0}: {1}. \xA1Intenta superarlo!","{0} : {1}. Essaie de faire mieux !"],\u041F\u0438\u043B\u043E\u0442:["Pilot","Pilot","\u041F\u0456\u043B\u043E\u0442","Piloto","Pilote"],"\u0417\u0430 \u0447\u0442\u043E \u0434\u0430\u044E\u0442 \u043E\u0447\u043A\u0438":["How you score","Wof\xFCr es Punkte gibt","\u0417\u0430 \u0449\u043E \u0434\u0430\u044E\u0442\u044C \u043E\u0447\u043A\u0438","C\xF3mo se punt\xFAa","Comment marquer des points"],"\u041A\u0430\u0436\u0434\u044B\u0435 4 \u0443\u0434\u0430\u0447\u043D\u044B\u0445 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043F\u043E\u0434\u0440\u044F\u0434 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E\u0442 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C, \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \xD78. \u041E\u043D \u0443\u043C\u043D\u043E\u0436\u0430\u0435\u0442 \u0432\u0441\u0451. \u0423\u0434\u0430\u0440 \u0438\u043B\u0438 \u043F\u0440\u043E\u043C\u0430\u0445 \u043C\u0438\u043C\u043E \u043A\u043E\u043B\u044C\u0446\u0430 \u0441\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u0435\u0433\u043E \u0434\u043E \xD71.":["Every 4 good moves in a row raise the multiplier, up to \xD78. It multiplies everything. A hit or a missed ring drops it back to \xD71.","Je 4 gelungene Aktionen in Folge erh\xF6hen den Multiplikator, maximal \xD78. Er gilt f\xFCr alles. Ein Treffer oder ein verfehlter Ring setzt ihn auf \xD71.","\u041A\u043E\u0436\u043D\u0456 4 \u0432\u0434\u0430\u043B\u0456 \u0434\u0456\u0457 \u043F\u043E\u0441\u043F\u0456\u043B\u044C \u043F\u0456\u0434\u043D\u0456\u043C\u0430\u044E\u0442\u044C \u043C\u043D\u043E\u0436\u043D\u0438\u043A, \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \xD78. \u0412\u0456\u043D \u043C\u043D\u043E\u0436\u0438\u0442\u044C \u0443\u0441\u0435. \u0423\u0434\u0430\u0440 \u0430\u0431\u043E \u043F\u0440\u043E\u043C\u0430\u0445 \u043F\u043E\u0432\u0437 \u043A\u0456\u043B\u044C\u0446\u0435 \u0441\u043A\u0438\u0434\u0430\u0454 \u0439\u043E\u0433\u043E \u0434\u043E \xD71.","Cada 4 aciertos seguidos suben el multiplicador, hasta \xD78. Lo multiplica todo. Un golpe o un anillo fallado lo deja en \xD71.","Toutes les 4 r\xE9ussites d'affil\xE9e, le multiplicateur monte, jusqu'\xE0 \xD78. Il s'applique \xE0 tout. Un choc ou un anneau rat\xE9 le ram\xE8ne \xE0 \xD71."],\u041C\u0435\u0434\u0430\u043B\u0438:["Medals","Medaillen","\u041C\u0435\u0434\u0430\u043B\u0456","Medallas","M\xE9dailles"],\u042F\u0437\u044B\u043A:["Language","Sprache","\u041C\u043E\u0432\u0430","Idioma","Langue"],\u0413\u0440\u0430\u0444\u0438\u043A\u0430:["Graphics","Grafik","\u0413\u0440\u0430\u0444\u0456\u043A\u0430","Gr\xE1ficos","Graphismes"],\u0417\u0432\u0443\u043A:["Sound","Ton","\u0417\u0432\u0443\u043A","Sonido","Son"],\u041C\u0443\u0437\u044B\u043A\u0430:["Music","Musik","\u041C\u0443\u0437\u0438\u043A\u0430","M\xFAsica","Musique"],"\u0410\u0432\u0442\u043E\u043E\u0433\u043E\u043D\u044C \u043F\u043E \u0446\u0435\u043B\u0438":["Auto-fire on target","Autofeuer aufs Ziel","\u0410\u0432\u0442\u043E\u0432\u043E\u0433\u043E\u043D\u044C \u043F\u043E \u0446\u0456\u043B\u0456","Disparo autom\xE1tico","Tir automatique"],"\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u0432\u0432\u0435\u0440\u0445/\u0432\u043D\u0438\u0437":["Invert up/down","Hoch/runter umkehren","\u0406\u043D\u0432\u0435\u0440\u0441\u0456\u044F \u0432\u0433\u043E\u0440\u0443/\u0432\u043D\u0438\u0437","Invertir arriba/abajo","Inverser haut/bas"],\u0410\u0432\u0442\u043E:["Auto","Auto","\u0410\u0432\u0442\u043E","Auto","Auto"],\u041D\u0438\u0437\u043A\u0430\u044F:["Low","Niedrig","\u041D\u0438\u0437\u044C\u043A\u0430","Baja","Basse"],\u0421\u0440\u0435\u0434\u043D\u044F\u044F:["Medium","Mittel","\u0421\u0435\u0440\u0435\u0434\u043D\u044F","Media","Moyenne"],\u0412\u044B\u0441\u043E\u043A\u0430\u044F:["High","Hoch","\u0412\u0438\u0441\u043E\u043A\u0430","Alta","Haute"],", \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0438\u0433\u0440\u0443":[", restart the game",", Spiel neu starten",", \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0433\u0440\u0443",", reinicia el juego",", relance le jeu"],\u0412\u043A\u043B:["On","An","\u0423\u0432\u0456\u043C\u043A.","S\xED","Oui"],\u0412\u044B\u043A\u043B:["Off","Aus","\u0412\u0438\u043C\u043A.","No","Non"]};var V=n=>document.getElementById(n),{PI:It,sin:Je,cos:jt,abs:Kt,min:gt,max:et,hypot:on,floor:Vt,random:St,exp:Ho}=Math,Tt=(n,e,t)=>gt(t,et(e,n)),Ct=(n,e,t)=>n+(e-n)*t,Wn=(n,e,t,i)=>Ct(n,e,1-Ho(-t*i)),Vc=St,Z=(n=1,e)=>e===void 0?Vc()*n:n+Vc()*(e-n);function yy(n,e){let t=2166136261;for(let i of n)t=Math.imul(t^i.charCodeAt(0),16777619);Vc=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};try{e()}finally{Vc=St}}var dd=(n,e)=>x.daily?yy(x.daily+n,e):e(),Bh=7,Ge=(n=0,e=1)=>(Bh=Bh*16807%2147483647,n+Bh/2147483647*(e-n)),nn=matchMedia("(pointer:coarse)").matches,xm=window.APP_PLATFORM||"web",lt={q:"auto",lang:"",sound:!0,music:!0,auto:nn,invert:!1},ci=0;try{Object.assign(lt,JSON.parse(localStorage.getItem("rings.set")||"{}")),ci=+localStorage.getItem("rings.best")||0}catch{}var Kh=()=>{try{localStorage.setItem("rings.set",JSON.stringify(lt)),localStorage.setItem("rings.best",ci)}catch{}},qt=[{id:"strizh",name:"\u0421\u0442\u0440\u0438\u0436",about:"\u0420\u043E\u0432\u043D\u044B\u0439 \u0432\u043E \u0432\u0441\u0451\u043C. \u0421 \u043D\u0435\u0433\u043E \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442.",price:0,W:13813938,O:14174234,span:1,tip:2.3,eng:1,fin:1,hp:100,dmg:1,turn:1,v:1,en:1,heat:1,sp:["\u0417\u0430\u043B\u043F","8 \u0441\u043D\u0430\u0440\u044F\u0434\u043E\u0432 \u043F\u043E \u0440\u0430\u0437\u043D\u044B\u043C \u0446\u0435\u043B\u044F\u043C",12],glow:[6,3.1,1.3]},{id:"shershen",name:"\u0428\u0435\u0440\u0448\u0435\u043D\u044C",about:"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0438 \u044E\u0440\u043A\u0438\u0439, \u043D\u043E \u0449\u0438\u0442 \u0442\u043E\u043D\u043A\u0438\u0439.",price:500,need:3,W:3816772,O:15906828,span:.8,tip:3.6,eng:.88,fin:1.25,hp:75,dmg:1,turn:1.3,v:1.18,en:1.15,heat:.85,sp:["\u0420\u044B\u0432\u043E\u043A","\u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u043D\u0435\u0443\u044F\u0437\u0432\u0438\u043C\u043E\u0433\u043E \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u044F",9],glow:[6,4,1.2]},{id:"bastion",name:"\u0411\u0430\u0441\u0442\u0438\u043E\u043D",about:"\u0422\u043E\u043B\u0441\u0442\u044B\u0439 \u0449\u0438\u0442 \u0438 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u0443\u0448\u043A\u0438. \u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E.",price:1200,need:4,W:9412779,O:2060213,span:1.12,tip:.9,eng:1.16,fin:.8,low:1,hp:165,dmg:1.7,turn:.82,v:.94,en:.9,heat:1.25,sp:["\u0422\u0430\u0440\u0430\u043D","3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0441\u043D\u043E\u0441\u0438\u0442 \u0432\u0441\u0451 \u043D\u0430 \u043F\u0443\u0442\u0438",15],glow:[1.6,3.6,6.5]},{id:"kometa",name:"\u041A\u043E\u043C\u0435\u0442\u0430",about:"\u041A\u0440\u044B\u043B\u044C\u044F \u0432\u043F\u0435\u0440\u0451\u0434, \u0434\u043E\u043B\u0433\u0438\u0439 \u0444\u043E\u0440\u0441\u0430\u0436, \u043C\u043E\u0449\u043D\u044B\u0439 \u0437\u0430\u043B\u043F.",price:2500,need:6,W:15987182,O:11735610,span:1.05,tip:-2.6,eng:1,fin:1.1,low:1,hp:115,dmg:1.45,turn:1.15,v:1.12,en:1.6,heat:1.05,sp:["\u0418\u043C\u043F\u0443\u043B\u044C\u0441","\u0432\u043E\u043B\u043D\u0430 \u0441\u043C\u0435\u0442\u0430\u0435\u0442 \u043A\u0430\u043C\u043D\u0438 \u0438 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u044B",14],glow:[6.5,1.8,2.6]},{id:"fantom",name:"\u0424\u0430\u043D\u0442\u043E\u043C",about:"\u0413\u0440\u0430\u043D\u0451\u043D\u044B\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043A\u0430: \u0441\u0430\u043C\u044B\u0439 \u044E\u0440\u043A\u0438\u0439, \u0449\u0438\u0442 \u0441\u043B\u0430\u0431\u044B\u0439.",price:5e3,need:7,W:4869463,O:8011728,span:1,tip:3.3,eng:1,fin:1,hp:85,dmg:1.5,turn:1.45,v:1.2,en:1.25,heat:.8,sp:["\u0424\u0430\u0437\u0430","3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448\u044C \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0441\u0451",13],glow:[4.6,2.2,6.5]},{id:"grom",name:"\u0413\u0440\u043E\u043C",about:"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0432\u043E\u043B\u0430 \u0438 \u0447\u0435\u0442\u044B\u0440\u0435 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F. \u041B\u0435\u0442\u0430\u044E\u0449\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C.",price:9e3,need:10,W:7567971,O:14066204,span:1.05,tip:1.4,eng:1,fin:1,hp:180,dmg:1.9,turn:.95,v:1.05,en:1.1,heat:1.1,sp:["\u0423\u0440\u0430\u0433\u0430\u043D","5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0440\u0435\u043B\u044C\u0431\u044B \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430",16],glow:[6,4.4,2]}],Zo=[["\u0417\u0430\u0432\u043E\u0434\u0441\u043A\u0430\u044F",0,0,0],["\u0421\u043D\u0435\u0433",15659250,3112918,60],["\u041D\u043E\u0447\u044C",2500654,16734751,80],["\u041F\u0443\u0441\u0442\u044B\u043D\u044F",12755050,5913120,80],["\u0425\u0430\u043A\u0438",6121286,14725152,100],["\u041A\u0440\u043E\u0432\u044C",8131858,15262422,140],["\u041B\u0430\u0437\u0443\u0440\u044C",2781070,15921902,140],["\u0417\u043E\u043B\u043E\u0442\u043E",14262318,1842208,400]],jh=n=>n>=4?2:n>=2?1:0,My=[["hp","\u0429\u0438\u0442","+15 \u043A \u0437\u0430\u043F\u0430\u0441\u0443"],["dmg","\u041F\u0443\u0448\u043A\u0438","+20% \u0443\u0440\u043E\u043D\u0430"],["cool","\u041E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435","\u043F\u0443\u0448\u043A\u0438 \u0433\u0440\u0435\u044E\u0442\u0441\u044F \u043D\u0430 8% \u043C\u0435\u043D\u044C\u0448\u0435"],["en","\u0424\u043E\u0440\u0441\u0430\u0436","\u0431\u0430\u043A \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430 15%"],["mag","\u041C\u0430\u0433\u043D\u0438\u0442","\u0434\u0430\u043B\u044C\u0448\u0435 \u0442\u044F\u043D\u0435\u0442 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B"]],Cc=5,zh=n=>[40,80,140,220,320][n],$o={ring:["\u041A\u043E\u043B\u044C\u0446\u043E",100],center:["\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043D\u0442\u0440",100],cry:["\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B",10],rock:["\u0421\u0431\u0438\u0442\u044B\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434",50],met:["\u0421\u0431\u0438\u0442\u044B\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442",100],near:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443",50],slit:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0432 \u0449\u0435\u043B\u044C",200],tun:["\u0422\u043E\u043D\u043D\u0435\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430",400],foe:["\u0418\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u044C",150],ace:["\u0410\u0441",300],sector:["\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0439 \u0441\u0435\u043A\u0442\u043E\u0440",500],boss:["\u0411\u043E\u0441\u0441",3e3]},Qh=4,vm=8,Gc=()=>gt(vm,1+Vt(x.combo/Qh)),fd=[[25e3,"\u0411\u0440\u043E\u043D\u0437\u0430","#d08a55"],[75e3,"\u0421\u0435\u0440\u0435\u0431\u0440\u043E","#d5dde6"],[2e5,"\u0417\u043E\u043B\u043E\u0442\u043E","#ffd21f"],[5e5,"\u041F\u043B\u0430\u0442\u0438\u043D\u0430","#9df1ff"]],_m=n=>[...fd].reverse().find(e=>n>=e[0]),pd=!1;if(!Hs.some(n=>n[0]===lt.lang)){let n=(navigator.languages||[navigator.language||"en"]).map(e=>e.slice(0,2).toLowerCase());lt.lang=n.find(e=>Hs.some(t=>t[0]===e))||(n.includes("be")||n.includes("kk")?"ru":"en")}var Jo=0,ym="ru-RU",Mm=()=>{Jo=Hs.findIndex(n=>n[0]===lt.lang),ym=Hs[Jo][2]};Mm();var le=(n,...e)=>{let t=Jo&&Rc[n]?Rc[n][Jo-1]:n;for(let i=0;i<e.length;i++)t=t.replace("{"+i+"}",()=>e[i]);return t},io=n=>typeof n=="string"?le(n):n,Et=n=>Math.round(n).toLocaleString(ym),ne={cr:0,own:["strizh"],ship:"strizh",up:{hp:0,dmg:0,cool:0,en:0,mag:0},top:[],paint:{},pown:[0],name:"",day:{d:"",p:0,n:0},riv:[],ms:1,id:Math.random().toString(36).slice(2,12)};try{let n=JSON.parse(localStorage.getItem("rings.p")||"null");n?(Object.assign(ne,n),ne.up=Object.assign({hp:0,dmg:0,cool:0,en:0,mag:0},n.up),ne.ms=Math.max(ne.ms||1,...(ne.top||[]).map(e=>e.s||1))):ci&&(ne.top=[{p:ci,s:0,k:"",d:0}])}catch{}var by={3:"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 3-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430",4:"\u041F\u043E\u0431\u0435\u0434\u0438 \u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442\u0430",6:"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 6-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430",7:"\u041F\u043E\u0431\u0435\u0434\u0438 \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044F",10:"\u041F\u043E\u0431\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436\u0430"},bm=n=>ne.ms>=(n.need||1),$i=()=>{try{localStorage.setItem("rings.p",JSON.stringify(ne))}catch{}},Ms=()=>pd&&x.daily?qt[0]:qt.find(n=>n.id===ne.ship)||qt[0],rl=[{name:"\u041F\u043E\u043B\u0435 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u043E\u0432",rock:[1,1,1],lo:[.014,.034,.052],hi:[.17,.092,.066],flo:[.03,.052,.072],fhi:[.165,.11,.088],sun:[1,.74,.52],pl:[1,1,1],k:1},{name:"\u041B\u0435\u0434\u044F\u043D\u043E\u0435 \u043F\u043E\u043B\u0435",rock:[1.1,1.65,2.15],lo:[.008,.045,.062],hi:[.06,.125,.15],flo:[.026,.075,.1],fhi:[.09,.16,.19],sun:[.86,.95,1],pl:[.5,.85,1.2],k:.9},{name:"\u041A\u043B\u0430\u0434\u0431\u0438\u0449\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0435\u0439",rock:[.72,.66,.64],lo:[.028,.021,.014],hi:[.15,.06,.03],flo:[.055,.04,.027],fhi:[.17,.085,.048],sun:[1,.58,.32],pl:[1.05,.55,.38],k:1.15},{name:"\u0413\u0440\u043E\u0437\u043E\u0432\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C",rock:[.85,.74,1.12],lo:[.028,.012,.058],hi:[.15,.045,.16],flo:[.055,.03,.105],fhi:[.16,.065,.185],sun:[.92,.78,1],pl:[.75,.6,1.25],k:1.6}],md=["rock","lo","hi","flo","fhi","sun","pl"],ai=Object.fromEntries(md.map(n=>[n,{value:new L(...rl[0][n])}])),ol={value:0},bn=new rc({canvas:V("c"),antialias:!1,powerPreference:"high-performance",stencil:!1});bn.toneMapping=fi;bn.autoClear=!1;var Ot=new ls,Fe=new ln(62,1,.5,9e3),Xi=new L(.6,.66,-.4).normalize(),Sm=new L(-.62,.5,.42).normalize(),js=lt.q!=="low";function gd(n,e,t){let i=new Float32Array(n*n),s=1,r=0;for(let o=0;o<t;o++){let a=e<<o,c=new Float32Array(a*a).map(()=>Ge());for(let l=0;l<n;l++)for(let u=0;u<n;u++){let h=u/n*a,m=l/n*a,f=Vt(h),_=Vt(m),g=h-f,p=m-_;g=g*g*(3-2*g),p=p*p*(3-2*p);let d=(f+1)%a,y=(_+1)%a;i[l*n+u]+=s*Ct(Ct(c[_*a+f],c[_*a+d],g),Ct(c[y*a+f],c[y*a+d],g),p)}r+=s,s*=.55}return i.map(o=>o/r)}function Em(n,e,t,i){let s=new Uint8Array(n*n*4);for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=r*n+o,c=e[r*n+(o+1)%n]-e[r*n+(o+n-1)%n],l=e[(r+1)%n*n+o]-e[(r+n-1)%n*n+o];s[a*4]=Tt(e[a],0,1)*255,s[a*4+1]=Tt(.5+c*i,0,1)*255,s[a*4+2]=Tt(.5+l*i,0,1)*255,s[a*4+3]=Tt(t[a],0,1)*255}return wm(new Ur(s,n,n))}function wm(n){return n.wrapS=n.wrapT=Ar,n.minFilter=Li,n.magFilter=yn,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}var rt=512,xd=gd(rt,4,6),vd=gd(rt,3,6),Wc=gd(rt,8,5),Nc=(()=>{let n=new Float32Array(rt*rt),e=new Float32Array(rt*rt);for(let t=0;t<rt*rt;t++){let i=t%rt,s=t/rt|0,r=xd[t],o=Kt(vd[s*2%rt*rt+i*2%rt]-.5)*2,a=Kt(Wc[t]-.5)*2;n[t]=.3+r*.55+(Wc[s*3%rt*rt+i*3%rt]-.5)*.42-(1-gt(1,o*9))*.3-(1-gt(1,a*11))*.16}for(let t=0;t<90;t++){let i=Vt(Ge(0,rt)),s=Vt(Ge(0,rt)),r=4+Ge()**3*34;for(let o=-r*1.4|0;o<r*1.4;o++)for(let a=-r*1.4|0;a<r*1.4;a++){let c=on(a,o)/r;c>1.4||(e[(s+o+rt)%rt*rt+(i+a+rt)%rt]+=c<1?(c*c-.8)*.32:(1.4-c)*.16)}}for(let t=0;t<rt*rt;t++)n[t]=Tt(n[t]+e[t],0,1);return Em(rt,n,n.map(t=>.75+t*.25),1.5)})(),_d=(()=>{let n=rt,e=1024,t=new Float32Array(e*e).fill(.8),i=new Float32Array(e*e).fill(.5),s=(r,o,a,c,l)=>{if(l>0&&(a>44||c>44)&&Ge()<.95){if(a>c){let f=Vt(a*Ge(.3,.7));s(r,o,f,c,l-1),s(r+f,o,a-f,c,l-1)}else{let f=Vt(c*Ge(.3,.7));s(r,o,a,f,l-1),s(r,o+f,a,c-f,l-1)}return}let u=Ge(.58,.95),h=Ge(.35,.75),m=Ge()<.5;for(let f=0;f<c;f++)for(let _=0;_<a;_++){let g=gt(_,f,a-_,c-f),p=(o+f)*e+r+_,d=g<2?.16:g<4?u*1.12:u;m&&g>5&&g<9&&(_+f)%14<2&&(d*=.6),t[p]=d,i[p]=g<2?1:h}if(Ge()<.28&&a>26&&c>26)for(let f=o+9;f<o+c-8;f+=6)for(let _=0;_<3;_++)for(let g=r+9;g<r+a-8;g++)t[(f+_)*e+g]=_?.3:.75};s(0,0,e,e,10);for(let r=0;r<e;r++)for(let o=0;o<e;o++){let a=r*e+o,c=(m,f,_)=>m[_%n*n+f%n],l=c(Wc,o*2,r>>4),u=c(xd,o>>1,r>>1),h=Kt(c(vd,o,r)-.5);t[a]*=.5+u*.5+l*.35,h<.012&&(t[a]*=.55),i[a]=Tt(i[a]+(u-.5)*.7,.15,1)}return Em(e,t,i,1.1)})(),yd=(()=>{let n=new Uint8Array(rt*rt*4);for(let e=0;e<rt*rt;e++)n[e*4]=xd[e]*255,n[e*4+1]=vd[e]*255,n[e*4+2]=Wc[e]*255,n[e*4+3]=255;return wm(new Ur(n,rt,rt))})(),Sy=(()=>{let e=new Uint8Array(32768),t=new Float32Array(32**3),i=1;for(let r of[4,8,16]){let o=new Float32Array(r**3).map(()=>Ge()),a=(c,l,u)=>o[(u%r*r+l%r)*r+c%r];for(let c=0,l=0;c<32;c++)for(let u=0;u<32;u++)for(let h=0;h<32;h++,l++){let m=h/32*r,f=u/32*r,_=c/32*r,g=Vt(m),p=Vt(f),d=Vt(_),y=A=>A*A*(3-2*A),b=y(m-g),M=y(f-p),I=y(_-d);t[l]+=i*Ct(Ct(Ct(a(g,p,d),a(g+1,p,d),b),Ct(a(g,p+1,d),a(g+1,p+1,d),b),M),Ct(Ct(a(g,p,d+1),a(g+1,p,d+1),b),Ct(a(g,p+1,d+1),a(g+1,p+1,d+1),b),M),I)}i*=.5}for(let r=0;r<e.length;r++)e[r]=t[r]/1.75*255;let s=new Ao(e,32,32,32);return s.format=No,s.minFilter=s.magFilter=yn,s.wrapS=s.wrapT=s.wrapR=Ar,s.unpackAlignment=1,s.needsUpdate=!0,s})(),an={mat:{value:1},time:{value:0}};function al(n,e,t,i,s=1){let r=new xi({vertexColors:!0,...i});return r.defines={...r.defines,DET:n===Nc?"4.7":"3.1",DK:n===Nc?".8":(.35*s).toFixed(3),TKK:s.toFixed(3)},r.onBeforeCompile=o=>{o.uniforms.uTex={value:n},o.uniforms.uMat=an.mat,o.uniforms.uTint=n===Nc?ai.rock:{value:new L(1,1,1)},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
        normal=normalize(normal-vM*g*${t.toFixed(2)}*uMat);`)},r.customProgramCacheKey=()=>"surf"+e+"_"+t+"_"+s,r}var _s=al(_d,.13,1.1,{roughness:.8,metalness:.3},.5),Qs=al(_d,.045,2,{roughness:.95,metalness:.35},.8),Md=al(Nc,.03,5,{roughness:1,metalness:0}),Rn=()=>new hn({vertexColors:!0}),so=class{constructor(){this.parts=[]}add(e,t,i=1){e.index&&(e=e.toNonIndexed()),e.deleteAttribute("uv"),e.computeVertexNormals();let s=new ve(t),r=e.attributes.position.count,o=new Float32Array(r*3);for(let a=0;a<r;a++)o.set([s.r*i,s.g*i,s.b*i],a*3);return e.setAttribute("color",new Ut(o,3)),this.parts.push(e),this}box(e,t,i,s,r,o,a,c,l=0){let u=new gn(s,r,o);return l&&u.rotateZ(l),this.add(u.translate(e,t,i),a,c)}tube(e,t,i,s,r,o,a,c=16,l=!1,u){let h=new Nt(r,s,o,c,1,l);return h.rotateX(It/2),this.add(h.translate(e,t,i),a,u)}wing(e,t,i){let s=h=>{let[m,f,_,g,p]=h;return[[m,f,_-g/2],[m,f+p/2,_-g*.1],[m,f+p/2,_+g/2],[m,f-p/2,_+g/2],[m,f-p/2,_-g*.1]]},r=s(e),o=s(t),a=[],c=(h,m,f,_)=>a.push(...h,...m,...f,...h,...f,..._),l=t[0]<e[0];for(let h=0;h<5;h++){let m=(h+1)%5;l?c(r[h],r[m],o[m],o[h]):c(r[h],o[h],o[m],r[m])}for(let h=1;h<4;h++)l?a.push(...o[0],...o[h],...o[h+1]):a.push(...o[0],...o[h+1],...o[h]);let u=new ht;return u.setAttribute("position",new Be(a,3)),this.add(u,i)}greeble(e,t,i,s,r,o,a,c=1){for(let l=0;l<e;l++)this.box(Ge(t,i),o+Ge(-.02,.05)*c,Ge(s,r),Ge(.12,.5)*c,Ge(.08,.24)*c,Ge(.12,.55)*c,Ge()<.02?12075802:Ge()<.3?5591627:a);return this}done(){return wc(this.parts)}};var vi=25;function Ey(){let n=new so,e=new so,t=46;for(let i=0;i<t;i++){let s=i/t*It*2,r=i%6===0,o=(l,u,h,m,f,_=0,g,p=n)=>{let d=new gn(h,u,m);d.translate(l,0,_),d.rotateZ(s+0),p.add(d,f,g)},a=5920336,c=(vi+3)*2*It/t;if(o(vi+2.6,c*.97,r?6.5:Ge(2.6,3.6),r?9:Ge(4.5,6),r?7038558:a),r){o(vi+5.6,1.8,3.5,4,9183769);for(let l of[-4.7,4.7])o(vi+1.6,1.7,1,.4,16768160,l,6,e),o(vi+4.4,1.2,.8,.4,16768160,l,5,e)}else{for(let l=0;l<11;l++)o(vi+Ge(1.2,4.8),Ge(.25,1.5),Ge(.3,1.3),Ge(4.6,7.4),Ge()<.14?9051924:Ge()<.45?3420717:7827818);i%3===0&&o(vi+4.4,c*.8,.5,5,10101012);for(let l of[-3.4,3.4])i%2&&o(vi+.95,c*.55,.22,.3,10351103,l,3.4,e)}}return[n.done(),e.done()]}var ds=(n,e,t)=>{let i=Je(n*127.1+e*311.7+t*74.7)*43758.5453;return i-Vt(i)};function wy(n,e,t){let i=Vt(n),s=Vt(e),r=Vt(t),o=u=>u*u*(3-2*u),a=o(n-i),c=o(e-s),l=o(t-r);return Ct(Ct(Ct(ds(i,s,r),ds(i+1,s,r),a),Ct(ds(i,s+1,r),ds(i+1,s+1,r),a),c),Ct(Ct(ds(i,s,r+1),ds(i+1,s,r+1),a),Ct(ds(i,s+1,r+1),ds(i+1,s+1,r+1),a),c),l)}function Zr(n,e){let t=new Or(1,n);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=Lp(t,1e-4);let i=t.attributes.position,s=new Float32Array(i.count*3),r=new L,o=Ge(.75,1.2),a=Ge(.65,1),c=Ge(.8,1.3),l=Array.from({length:16},()=>[new L(Ge(-1,1),Ge(-1,1),Ge(-1,1)).normalize(),Ge(.7,.98)]);for(let u=0;u<i.count;u++){r.fromBufferAttribute(i,u).normalize();let h=(p,d)=>wy(r.x*p+e+d,r.y*p+e,r.z*p+9),m=1-Kt(h(2.6,5)*2-1),f=.66+h(1.3,0)*.6+m*m*.2;for(let[p,d]of l){let y=r.dot(p);y>.2&&(f=gt(f,Ct(f,d/y,.86)))}let _=1-Kt(h(7,3)*2-1);f+=(_*_-.4)*.1+(h(15,1)-.5)*.07+(h(31,2)-.5)*.03,i.setXYZ(u,r.x*f*o,r.y*f*a,r.z*f*c);let g=Tt(m*.45+_*.55,.3,1.1);s.set([.4*g,.345*g,.3*g],u*3)}return t.setAttribute("color",new Ut(s,3)),t.computeVertexNormals(),t}var bd="uniform sampler2D uN;vec3 nz(vec2 p){return texture2D(uN,p).rgb;}",Sd=new Wt({side:un,depthWrite:!1,depthTest:!1,uniforms:{uN:{value:yd},uMat:an.mat,uSun:{value:Xi},lo:ai.lo,hi:ai.hi,fl:ol},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);}",fragmentShader:bd+`varying vec3 d;uniform float uMat,fl;uniform vec3 uSun,lo,hi;void main(){vec3 v=normalize(d);
    vec2 p=vec2(v.x*.5+v.z*.12,v.y*.5-v.z*.08);vec3 a=nz(p*.55),b=nz(p*1.4+a.xy*.35);
    float up=smoothstep(-.35,.75,v.y+(a.x-.5)*.9);float c=smoothstep(.38,.8,b.x*.6+a.y*.45);
    vec3 deep=mix(vec3(.004,.010,.019),vec3(.012,.011,.015),up);
    vec3 col=deep+c*mix(lo,hi*(1.+fl*.7),up)*(.35+b.y);
    col+=vec3(.5,.3,.16)*pow(max(dot(v,uSun),0.),24.)*1.5;
    gl_FragColor=vec4(mix(vec3(.055,.075,.11),col,uMat),1.);}`}),co=new Ce(new pt(100,24,16),Sd);co.frustumCulled=!1;co.renderOrder=-10;Ot.add(co);var Kr=1500,Xc=new Ht;Ot.add(Xc);var Tm=new Ce(new pt(Kr,72,48),new Wt({uniforms:{uN:{value:yd},uMat:an.mat,uSun:{value:Sm},uTime:an.time,pl:ai.pl},vertexShader:"varying vec3 p,n,v;void main(){p=normalize(position);n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:bd+`varying vec3 p,n,v;uniform vec3 uSun;uniform float uMat,uTime;uniform vec3 pl;void main(){
    vec2 q=vec2(p.x*.6+p.z*.3+uTime*.0012,p.y);vec3 w=nz(q*vec2(.7,1.6));float y=p.y+(w.x-.5)*.11+(nz(q*vec2(2.,5.)).y-.5)*.035;
    vec3 b=nz(vec2(.13,y*1.35)),f=nz(vec2(.4+q.x*.05,y*4.));
    vec3 c=mix(vec3(.72,.38,.17),vec3(.95,.74,.5),smoothstep(.3,.68,b.x));c=mix(c,vec3(.42,.2,.11),smoothstep(.56,.75,b.y)*.75);c*=.75+f.z*.5;
    float d=dot(n,uSun),l=smoothstep(-.12,.75,d);float rim=pow(1.-max(dot(n,v),0.),3.);
    vec3 w2=nz(q*vec2(3.,8.)+w.xy*.7);float fl=nz(vec2(q.x*4.+w2.x*1.3,y*15.+w2.y*.5)).x,tb=nz(q*vec2(5.,11.)+w.xy*.6).z;c=mix(c,vec3(1.,.86,.66),smoothstep(.55,.8,fl)*.45);c*=.8+w2.z*.42;vec2 sp=(p.xy-vec2(-.34,.16))*vec2(1.,2.1);float st=smoothstep(.13,.03,length(sp+(w2.xy-.5)*.03));c=mix(c,vec3(.62,.2,.09)*(.7+fl*.8),st*.8);c*=.72+tb*.56;vec3 col=pow(c,vec3(1.25))*l*.8+vec3(.9,.5,.28)*rim*l*.45+vec3(.01,.012,.02);col*=pl;
    gl_FragColor=vec4(mix(vec3(.3,.25,.2)*(max(d,0.)*.9+.1),col,uMat),1.);}`})),Am=new Wt({transparent:!0,side:wn,depthWrite:!1,uniforms:{uN:{value:yd},uMat:an.mat,uSun:{value:Sm},uC:{value:new L}},vertexShader:"varying vec3 p,w;void main(){p=position;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:bd+`varying vec3 p,w;uniform vec3 uSun,uC;uniform float uMat;void main(){float r=length(p.xy)/${Kr}.;
    float a=nz(vec2(r*.9,.2)).x*.6+nz(vec2(r*5.,.7)).z*.6;a=smoothstep(.36,.78,a);a*=smoothstep(1.3,1.36,r)*smoothstep(2.6,2.45,r)*(1.-smoothstep(.02,.0,abs(r-2.05)-.03)*.9);
    vec3 o=w-uC;float t=dot(o,uSun);float s=length(o-uSun*t);float sh=t<0.?smoothstep(${Kr*.97}.,${Kr*1.03}.,s):1.;
    gl_FragColor=vec4(mix(vec3(.5,.37,.27),vec3(.95,.78,.6),nz(vec2(r*3.,.4)).y)*(.05+sh*.85),a*.85*uMat);}`.replace(/(\d+\.\d+)\.,/g,"$1,")}),Ed=new Ce(new Br(Kr*1.3,Kr*2.6,128,1),Am);Ed.rotation.set(-1.22,.38,0);Xc.add(Tm,Ed);{let e=new Float32Array(4500),t=new Float32Array(1500),i=new L;for(let o=0;o<1500;o++)i.set(Ge(-1,1),Ge(-1,1),Ge(-1,1)).normalize().toArray(e,o*3),t[o]=Ge()**7;let s=new ht;s.setAttribute("position",new Ut(e,3)),s.setAttribute("s",new Ut(t,1));let r=new Nr(s,new Wt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Hn,uniforms:{px:an.px={value:1}},vertexShader:"attribute float s;uniform float px;varying float b;void main(){b=.35+s*3.;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position*100.,1.);gl_PointSize=(1.6+s*5.)*px;}",fragmentShader:"varying float b;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.8,.9,1.)*b*pow(max(1.-r,0.),1.5),1.);}"}));r.frustumCulled=!1,r.renderOrder=-9,Ot.add(r)}{let n=new ls,e=new Ce(co.geometry,Sd);n.add(e);let t=(s,r,o,a)=>{let c=new Ce(new pt(a,12,8),new hn({color:new ve(r).multiplyScalar(o)}));c.position.copy(s).multiplyScalar(60),n.add(c)};t(Xi,16766626,14,9),t(new L(.4,.3,-.8),13208149,.9,26),t(new L(.5,-.8,.1),2908060,.9,26);let i=new Ns(bn);Ot.environment=i.fromScene(n,.02).texture,Ot.environmentIntensity=.3}var Yn=new Hr(16768959,7.4);Ot.add(Yn,Yn.target);var Rm=new Hr(7312312,1.25);Rm.position.set(-.7,.15,.7);Ot.add(Rm);var Ko=nn?1024:2048,ed=105;bn.shadowMap.enabled=js;bn.shadowMap.type=bh;if(js){let n=Yn.shadow.camera;Yn.castShadow=!0,Yn.shadow.mapSize.set(Ko,Ko),n.left=n.bottom=-ed,n.right=n.top=ed,n.near=1,n.far=620,Yn.shadow.normalBias=.35,Yn.shadow.bias=-6e-4,Yn.shadow.radius=2.5}var qc=new L,td=new L,qs=new L;qc.crossVectors(new L(0,1,0),Xi).normalize();td.crossVectors(Xi,qc);function Ty(n,e,t){let i=ed*2/Ko;qs.set(n,e,t);let s=Math.round(qs.dot(qc)/i)*i,r=Math.round(qs.dot(td)/i)*i,o=qs.dot(Xi);Yn.target.position.set(0,0,0).addScaledVector(qc,s).addScaledVector(td,r).addScaledVector(Xi,o),Yn.position.copy(Yn.target.position).addScaledVector(Xi,320)}var Cm=new Do(8021592,1321538,.2);Ot.add(Cm);var Yc=new Bs(16751178,0,160,1.6);Ot.add(Yc);var[Ay,Ry]=Bp(),[Cy,Iy]=zp(),[Py,Ly]=Ey(),Xr={},wt=new Ht,sa=new Ce(new ht,Rn()),Mi=new Ce(sa.geometry,_s),Zc=new xi({color:10470618,transparent:!0,opacity:.3,roughness:.04,metalness:.75,envMapIntensity:5,depthWrite:!1}),wd=new Ce(sa.geometry,Zc);wd.renderOrder=3;wt.add(Mi,sa,wd);wt.rotation.order="YXZ";Ot.add(wt);var cl=new Bs(16747066,12,40,1.8);cl.position.set(0,.8,5.2);wt.add(cl);var Dy=(n,e)=>new Wt({transparent:!0,depthWrite:!1,blending:Hn,side:wn,uniforms:{uTime:an.time,k:{value:1},a:{value:new ve(n)},b:{value:new ve(e)}},vertexShader:"varying float t;varying vec3 n,v;void main(){t=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float t;varying vec3 n,v;uniform float uTime,k;uniform vec3 a,b;void main(){float e=clamp(1.-t,0.,1.),f=clamp(abs(dot(normalize(n),normalize(v))),0.,1.);float w=pow(e,2.2)*pow(f,1.6)*(.85+.15*sin(uTime*70.+t*22.));gl_FragColor=vec4(mix(b,a,e*e*e)*w*k,1.);}"}),Uy=new Nt(.12,.74,1,18,8,!0).translate(0,.5,0).rotateX(It/2),$c=Dy(new ve(6,3.1,1.3),new ve(3,.8,.2)),Im=[0,1,2,3].map(()=>{let n=new Ce(Uy,$c);return wt.add(n),n}),Fc=qt[0];function nd(n,e=ne.paint[n.id]||0){let t=Zo[e]||Zo[0],i=Object.fromEntries(["hp","dmg","cool","en","mag"].map(r=>[r,pd&&x.daily?0:jh(ne.up[r])])),s=n.id+e+Object.values(i).join("");if(!Xr[s]){let r=Object.keys(Xr);if(r.length>14){let o=Xr[r[0]];o.hull!==Mi.geometry&&(o.hull.dispose(),o.glow.dispose(),o.glass.dispose()),delete Xr[r[0]]}Xr[s]=Op(e?{...n,W:t[1],O:t[2]}:n,i)}return Xr[s]}function Td(n){let e=nd(n);Fc={...n,guns:e.guns,engs:e.eng},Mi.geometry=e.hull,sa.geometry=e.glow,wd.geometry=e.glass,Im.forEach((t,i)=>{let s=e.eng[i];t.visible=!!s,s&&(t.position.set(s[0],s[1],s[2]-.25),t.r=s[3]/.92)}),$c.uniforms.a.value.setRGB(...n.glow),$c.uniforms.b.value.setRGB(n.glow[0]*.5,n.glow[1]*.3,n.glow[2]*.3),cl.color.setRGB(...n.glow.map(t=>t/6.5))}Td(Ms());var ll=Array.from({length:7},()=>{let n=new Ht,e=new Ce(Ly,Rn());return n.add(new Ce(Py,Qs),e),n.l=e,Ot.add(n),n}),Zn=Array.from({length:7},()=>{let n=new Ht;return n.add(new Ce(Ay,_s),new Ce(Ry,Rn()),new Ce(Cy,_s),new Ce(Iy,Rn())),n.scale.setScalar(1.5),n.rotation.order="YXZ",n.visible=!1,Ot.add(n),{m:n,on:!1}}),er=[["\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442","\u0431\u044C\u0451\u0442 \u0437\u0430\u043B\u043F\u0430\u043C\u0438: \u043D\u0435 \u0441\u0442\u043E\u0439 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435",kp],["\u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C","\u0432\u044B\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438",Hp],["\u0421\u0442\u0440\u0430\u0436","\u0441\u0442\u0440\u0435\u043B\u044F\u0439, \u043A\u043E\u0433\u0434\u0430 \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E",Vp]].map(([n,e,t])=>{let[i,s]=t(),r=new Ht,o=new Ht;return o.add(new Ce(i,Qs),new Ce(s,Rn())),r.add(o),r.visible=!1,r.rotation.order="YXZ",Ot.add(r),{name:n,tip:e,m:r,sp:o}}),Oc=new Ce(new Or(6,3),new hn);er[2].m.add(Oc);var Gi=er[0].m,vn=(n,e,t)=>{let i=new oc(n,e,t);return i.frustumCulled=!1,i.instanceMatrix.setUsage(Ch),Ot.add(i),i},Pm=1500,Ee=new Zt,Ad=[[Zr(nn?20:32,3),16,1],[Zr(nn?20:32,41),16,1],[Zr(nn?7:11,77),90,0],[Zr(nn?7:10,15),90,0]].map(([n,e,t])=>({big:t,m:vn(n,Md,e),r:Array.from({length:e},()=>({}))})),Ny=Wp(),Fy={big:1,wreck:1,m:vn(Ny,Qs,34),r:Array.from({length:34},()=>({}))};Ad.push(Fy);var Oy=43,Rd=52,[By,zy]=Xp(Oy,Rd),Zp=vn(By,Qs,8),$p=vn(zy,Rn(),8),[ky,Hy]=qp(),Jp=vn(ky,Qs,30),Kp=vn(Hy,Rn(),30),jp=vn(Zr(nn?18:30,61),Md,12),tr=Array.from({length:3},()=>({on:!1,beams:[],rocks:[]})),Vy=(()=>{let n=new so;return n.box(0,0,0,1,.22,.7,5591628).box(.3,.16,.1,.4,.2,.5,3815477,1,.5).box(-.3,-.1,-.2,.5,.12,.9,8007452,1,-.4),n.done()})(),Cd=nn?90:220,kh=vn(Vy,_s,Cd),ul=Array.from({length:Cd},()=>({life:0,p:new L,v:new L,r:[0,0,0],w:[0,0,0],s:1})),Qp=0,Hh=vn((()=>{let n=new so;return n.tube(0,0,0,.16,.16,1.7,14209732,10).tube(0,0,-1,.02,.16,.4,12728854,10).box(0,0,.7,.9,.05,.4,5591628).box(0,0,.7,.05,.9,.4,5591628),n.done()})(),_s,24),id=new Wt({transparent:!0,depthWrite:!1,blending:Hn,side:wn,vertexShader:"attribute float dummy;varying vec2 u;varying vec3 c;void main(){u=uv*2.-1.;c=instanceColor;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;varying vec3 c;void main(){float r=length(u);float a=smoothstep(.62,.95,r)*(1.-smoothstep(.95,1.,r));gl_FragColor=vec4(c*a,1.);}"});id.vertexShader=id.vertexShader.replace("attribute float dummy;","");var qr=vn(new Pr(2,2),id,14),Id=Array.from({length:14},()=>({t:9,p:new L,s:1,c:new ve}));qr.setColorAt(0,new ve(0,0,0));var em=0,tm=Gp(),Pd=[0,1].map(()=>{let n=new Ht;return n.add(new Ce(tm[0],Qs),new Ce(tm[1],Rn())),Ot.add(n),{m:n,s:-1e9}}),vs=new Ht,Vo=[],ms=vn(new gn(1,1,1),new hn,26),Gy=Array.from({length:26},(n,e)=>({t:e*.13,d:.5,a:new L,b:new L,red:0}));Ot.remove(ms);vs.add(ms);Ot.add(vs);ms.setColorAt(0,new ve(1,1,1));for(let n=0;n<2;n++){let[e,t]=Oh(n);for(let i=0;i<4;i++){let s=new Ht,r=[[-900,230,0],[-640,420,-500],[-1250,60,-300],[-820,-160,300]][i];s.add(new Ce(e,Qs),new Ce(t,Rn())),s.position.set(n?-r[0]*1.05+60:r[0],r[1]+(n?60:0),r[2]),s.scale.setScalar([190,120,150,110][i]),s.rotation.set(Ge(-.15,.15),(n?1:-1)*(It/2-.5)+Ge(-.3,.3),Ge(-.15,.15)),vs.add(s),Vo.push({m:s,side:n})}}var Lm={shield:["\u0429\u0438\u0442","#59b4ff","\u043F\u0440\u0438\u043C\u0435\u0442 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440",20],triple:["\u0422\u0440\u043E\u0439\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B","#ff9a3c","\u0438 \u043F\u0443\u0448\u043A\u0438 \u043D\u0435 \u0433\u0440\u0435\u044E\u0442\u0441\u044F",9],slow:["\u0417\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435","#c58cff","\u0432\u0440\u0435\u043C\u044F \u0442\u0435\u0447\u0451\u0442 \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435",6]},nm=Object.fromEntries(Object.entries(Lm).map(([n,[,e]])=>{let t=new Ht,i=new ve(e),s=new Ce(new Or(1.1,0),new hn({color:i.clone().multiplyScalar(1.9)})),r=new Ce(new gi(2.5,.16,6,28),new hn({color:i.clone().multiplyScalar(1.2)})),o=r.clone();return o.rotation.x=It/2,t.add(s,r,o),[n,t]})),hl=Array.from({length:6},()=>{let n=new Ht,e={};for(let t in nm)e[t]=nm[t].clone(),n.add(e[t]);return n.visible=!1,Ot.add(n),{m:n,o:e,on:!1}}),Jc=new Wt({transparent:!0,depthWrite:!1,blending:Hn,side:wn,uniforms:{c:{value:new ve},k:{value:0}},vertexShader:"varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 n,v;uniform vec3 c;uniform float k;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*pow(f,5.)*.55*k,1.);}"}),jo=new Ce(new pt(1,32,20),Jc);jo.scale.set(7.6,2.9,5.6);jo.visible=!1;wt.add(jo);var Wi=new Ce(new pt(1,40,24),Jc.clone());Wi.visible=!1;Ot.add(Wi);Wi.material.uniforms.c.value.setRGB(3,.8,1.4);var Go=vn(new gn(1,1,1),new hn({color:new ve(9,7,14)}),40);Go.visible=!1;var Dm=60,Yr=vn(Zr(nn?9:14,120),Md,Dm),Fn=Array.from({length:Dm},()=>({s:-1e9,hp:0,on:!1,rx:0,ry:0})),Um=70,Wo=vn(new vc(1,0).scale(.8,1.35,.8),new xi({color:3528703,emissive:1619199,emissiveIntensity:2.2,roughness:.15,metalness:.1,flatShading:!0}),Um),ra=Array.from({length:Um},()=>({on:!1,s:0,x:0,y:0})),Nm=new gn(.32,.32,9),Ld=120,Vh=vn(Nm,new hn({color:new ve(1.6,6,8)}),Ld),im=vn(Nm,new hn({color:new ve(9,1.1,.5)}),Ld),Fm=()=>Array.from({length:Ld},()=>({on:!1,p:new L,v:new L,life:0})),jr=Fm(),oa=Fm(),Kc=5e3,Om=new ht,gs={};for(let[n,e]of[["position",3],["vel",3],["inf",4],["col",3]])gs[n]=new Ut(new Float32Array(Kc*e),e).setUsage(Ch),Om.setAttribute(n,gs[n]);gs.inf.array.fill(-99);var Dd=new Nr(Om,new Wt({transparent:!0,depthWrite:!1,blending:Hn,uniforms:{uTime:an.time,h:an.h={value:800}},vertexShader:`attribute vec3 vel,col;attribute vec4 inf;uniform float uTime,h;varying vec3 c;void main(){float t=uTime-inf.x,l=t/inf.y;
    if(l<0.||l>1.){gl_Position=vec4(9.);gl_PointSize=0.;return;}
    vec3 p=position+vel*(1.-exp(-inf.w*t))/inf.w;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;
    gl_PointSize=min(inf.z*(1.-l*.6)*h/max(-m.z,1.),h*.25);c=col*(1.-l)*(1.-l);}`,fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*pow(max(1.-r,0.),2.),1.);}"}));Dd.frustumCulled=!1;Ot.add(Dd);var Vs=0,Xo=-1,Bc=0;function xs(n,e,t,i,s,r,o,a,c,l,u,h){Xn.part&&(Xo<0&&(Xo=Vs),gs.position.setXYZ(Vs,n,e,t),gs.vel.setXYZ(Vs,i,s,r),gs.inf.setXYZW(Vs,an.time.value,o,a,c),gs.col.setXYZ(Vs,l,u,h),Vs=(Vs+1)%Kc,Bc++)}function Wy(){if(Bc){for(let n of Object.values(gs)){n.clearUpdateRanges();let e=n.itemSize,t=gt(Bc,Kc);Xo+t<=Kc&&n.addUpdateRange(Xo*e,t*e),n.needsUpdate=!0}Xo=-1,Bc=0}}var ri=new L;function ro(n,e,t,i){let s=Vt(50+e*16);for(let r=0;r<s;r++){ri.set(Z(-1,1),Z(-1,1),Z(-1,1)).normalize().multiplyScalar(Z(6,26)*(1+e*.16));let o=Z(1,5);xs(n.x,n.y,n.z,ri.x,ri.y,ri.z+t,Z(.4,1.5),Z(.5,1.6)*(1+e*.1),1.3,o*1.3,o*.55,o*.16)}for(let r=0;r<12;r++)xs(n.x,n.y,n.z,Z(-8,8),Z(-8,8),Z(-8,8)+t,Z(.25,.6),5+e*2.2,2,1.6,.7,.22);if(Yc.position.copy(n),Yc.intensity=900+e*350,Xy(n,5+e*5,3,1.3,.5),i)for(let r=0;r<(nn?6:12)+e*(nn?1:2);r++){let o=ul[Qp=(Qp+1)%Cd];ri.set(Z(-1,1),Z(-1,1),Z(-1,1)).normalize(),o.p.copy(n).addScaledVector(ri,1+e*.4),o.v.copy(ri).multiplyScalar(Z(8,34)*(1+e*.08)),o.v.z+=t*Z(.85,1.05),o.life=o.max=Z(1,2.4),o.s=Z(.35,1.2)*(1+e*.12),o.r=[Z(6),Z(6),Z(6)],o.w=[Z(-9,9),Z(-9,9),Z(-9,9)],o.hot=r%3===0}}var Xy=(n,e,t,i,s)=>{let r=Id[em=(em+1)%14];r.t=0,r.p.copy(n),r.s=e,r.c.setRGB(t,i,s)},qn=(n,e,t=10,i=1.4,s=3.4,r=4)=>{for(let o=0;o<t;o++)xs(n.x,n.y,n.z,Z(-22,22),Z(-22,22),Z(-14,26)+e,Z(.15,.5),Z(.4,1.1),2,i,s,r)},qi=220,jc=new Wt({transparent:!0,depthWrite:!1,blending:Hn,uniforms:{cp:{value:new L},st:{value:1},al:{value:1}},vertexShader:`attribute float e;uniform vec3 cp;uniform float st;varying float a;void main(){vec3 p=mod(position-cp,${qi}.)-${qi/2}.;p.z+=e*st;vec4 m=vec4(mat3(viewMatrix)*p,1.);a=(1.-e*.9)*smoothstep(${qi/2}.,40.,length(p))*smoothstep(4.,14.,length(p.xy));gl_Position=projectionMatrix*m;}`,fragmentShader:"varying float a;uniform float al;void main(){gl_FragColor=vec4(vec3(.8,.9,1.)*a*al,1.);}"});{let e=[],t=[];for(let r=0;r<700;r++){let o=[Z(qi),Z(qi),Z(qi)];e.push(...o,...o),t.push(0,1)}let i=new ht;i.setAttribute("position",new Be(e,3)),i.setAttribute("e",new Be(t,1));let s=new lc(i,jc);s.frustumCulled=!1,Ot.add(s),Ot.dust=s}var Xn={mat:1,fog:1,bloom:1,part:1,blur:1},qy=new Lr(-1,1,1,-1,0,1),Bm=new ht;Bm.setAttribute("position",new Be([-1,-1,0,3,-1,0,-1,3,0],3));var Ud=new Ce(Bm),zm=new ls;Ud.frustumCulled=!1;zm.add(Ud);var nr=(n,e,t)=>new Wt({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;"+n,...t}),Gs=(n,e)=>{Ud.material=n,bn.setRenderTarget(e),bn.render(zm,qy)},Ye=n=>({value:n}),sd=()=>Ye(new je),_i,qo,$r,Qc,el,yi=[],Qr=nr(`precision highp sampler3D;uniform sampler2D dT;uniform sampler3D n3;uniform mat4 iv;uniform vec3 ro,sun,flo,fhi;uniform float k,fr,fl;
  float dn(vec3 p){float a=texture(n3,p*.004).r,b=texture(n3,p*.012+.3).r;return smoothstep(.45,.8,a*.7+b*.38);}
  void main(){float d=texture2D(dT,u).r;vec4 h=iv*vec4(u*2.-1.,d*2.-1.,1.);vec3 v=h.xyz/h.w;float L=min(length(v),1000.);v=normalize(v);
    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.137));
    float T=1.,ph=pow(max(dot(v,sun),0.),3.);vec3 S=vec3(0.);float up=smoothstep(-.35,.5,v.y);
    vec3 far=mix(flo,fhi,up)*(1.+fl*.5)+vec3(.35,.2,.1)*ph;
    for(int i=0;i<STEPS;i++){float a=(float(i)+j)/float(STEPS),t=a*a*L,dt=2.*a*L/float(STEPS);vec3 p=ro+v*t;float q=dn(p);
      float s=(q*.0046+.0008*smoothstep(80.,700.,t))*smoothstep(10.,80.,t)*k;float lit=clamp(.55+(q-dn(p+sun*26.))*1.1,.25,1.3);
      float e=exp(-s*dt);S+=T*(1.-e)*far*(.08+lit*.95);T*=e;}
    gl_FragColor=vec4(S,T);}`,{dT:Ye(null),n3:Ye(Sy),iv:sd(),ro:Ye(new L),sun:Ye(Xi),k:Ye(1),fr:Ye(0),flo:ai.flo,fhi:ai.fhi,fl:ol},{defines:{STEPS:12}}),sm=nr(`uniform sampler2D dT;uniform vec2 px,ts;uniform float fr,near,far;
  float lin(float d){return near*far/(far-d*(far-near));}vec3 vp(vec2 q){float z=lin(texture2D(dT,q).r);return vec3((q*2.-1.)*ts*z,z);}
  void main(){vec3 p=vp(u);if(p.z>240.){gl_FragColor=vec4(1.);return;}
    vec3 a=vp(u+vec2(px.x,0.))-p,b=p-vp(u-vec2(px.x,0.)),c=vp(u+vec2(0.,px.y))-p,d=p-vp(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));if(n.z>0.)n=-n;
    float R=clamp(p.z*.05,.6,4.5),rs=min(R/p.z/ts.y*.5,.12),o=0.,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.113))*6.283;
    for(int i=0;i<AS;i++){float f=(float(i)+.5)/float(AS),t=j+float(i)*2.39996;vec3 v=vp(u+vec2(cos(t)*ts.y/ts.x,sin(t))*f*rs)-p;float l=length(v);o+=max(dot(v,n)/max(l,1e-3)-.12,0.)*(1.-smoothstep(R*.3,R*1.5,l));}
    float A=pow(clamp(1.-o/float(AS)*2.3,0.,1.),1.5);gl_FragColor=vec4(vec3(mix(A,1.,smoothstep(110.,240.,p.z))),1.);}`,{dT:Ye(null),px:Ye(new he),ts:Ye(new he),fr:Ye(0),near:Ye(.5),far:Ye(9e3)},{defines:{AS:nn?7:14}}),rm=nr(`uniform sampler2D s,dT;uniform vec2 c;uniform float fr;void main(){vec2 d=(c-u)*.8/float(24);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.211)),a=0.,w=1.;vec2 p=u+d*j;
  for(int i=0;i<24;i++){vec2 q=clamp(p,.001,.999);a+=step(.9985,texture2D(dT,q).r)*w*min(dot(texture2D(s,q).rgb,vec3(.4)),1.2);w*=.955;p+=d;}gl_FragColor=vec4(vec3(a/24.),1.);}`,{s:Ye(null),dT:Ye(null),c:Ye(new he),fr:Ye(0)}),fs=nr(`uniform sampler2D s,f,ao,ry;uniform vec3 rc;uniform float hq;uniform vec2 px;uniform float k;void main(){vec4 a=vec4(0.);
  for(int i=0;i<4;i++)a+=texture2D(f,u+px*(vec2(i&1,i>>1)*2.-1.)*.75)*.25;a=mix(vec4(0.,0.,0.,1.),a,step(.001,k));
  vec3 c0=texture2D(s,u).rgb;if(hq>0.){float o=0.;for(int i=0;i<4;i++)o+=texture2D(ao,u+px*(vec2(i&1,i>>1)-.5)*1.1).r*.25;c0*=mix(o,1.,smoothstep(.9,2.5,max(c0.r,max(c0.g,c0.b))));float y=0.;for(int i=0;i<9;i++)y+=texture2D(ry,u+px*2.6*(vec2(i%3,i/3)-1.)).r;a.rgb+=rc*y/9.;}
  gl_FragColor=vec4(min(c0*a.a+a.rgb,vec3(24.)),1.);}`,{ao:Ye(null),ry:Ye(null),rc:Ye(new L),hq:Ye(js?1:0),s:Ye(null),f:Ye(null),px:Ye(new he),k:Ye(1)}),Ic=nr(`uniform sampler2D s;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(s,u).rgb*.25;
  for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=texture2D(s,u+o*px).rgb*.125+texture2D(s,u+(i<2?vec2(o.x,0.):vec2(0.,o.x))*px*2.).rgb*.0625;}
  if(th>0.){float l=max(c.r,max(c.g,c.b));c*=max(l-th,0.)/max(l,1e-4);c/=1.+l*.08;}gl_FragColor=vec4(c,1.);}`,{s:Ye(null),px:Ye(new he),th:Ye(0)}),Gh=nr(`uniform sampler2D s;uniform vec2 px;void main(){vec3 c=texture2D(s,u).rgb*.25;
  for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=texture2D(s,u+o*px).rgb*.0625+texture2D(s,u+(i<2?vec2(o.x,0.):vec2(0.,o.x))*px).rgb*.125;}gl_FragColor=vec4(c*.85,1.);}`,{s:Ye(null),px:Ye(new he)},{blending:Hn,transparent:!0}),Pc=nr(`uniform sampler2D s,b,dT;uniform mat4 iv,pv;uniform float bl,mb,gr,near,far,fr,asp,hurt;
  float lin(float d){return near*far/(far-d*(far-near));}
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){float d=texture2D(dT,u).r;vec3 c=texture2D(s,u).rgb;
    if(mb>0.&&lin(d)>27.){vec4 h=iv*vec4(u*2.-1.,d*2.-1.,1.);h/=h.w;vec4 q=pv*vec4(h.xyz,1.);vec2 vel=(u-(q.xy/q.w*.5+.5))*mb;float l=length(vel);vel*=min(l,.055)/max(l,1e-5);
      float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.17))-.5,w=1.;
      for(int i=0;i<TAPS;i++){vec2 x=u+vel*((float(i)+.5+j)/float(TAPS)-.5);float o=step(26.,lin(texture2D(dT,x).r));c+=texture2D(s,x).rgb*o;w+=o;}c/=w;}
    c+=texture2D(b,u).rgb*bl;vec2 e=(u-.5)*vec2(min(asp,1.4),1.);float vg=1.-dot(e,e)*1.25;
    vec3 g=c*vg*1.42;float l=dot(g,vec3(.2126,.7152,.0722));g=mix(vec3(l),g,1.);g*=mix(vec3(.86,1.,1.13),vec3(1.07,1.,.92),smoothstep(.02,.5,l));
    c=mix(c*.9,g,gr);c=aces(c);c=pow(c,vec3(1./2.2));c=mix(c,smoothstep(0.,1.,c),.5*gr);
    c+=(fract(52.98*fract(dot(gl_FragCoord.xy+fr*7.,vec2(.0671,.00584))))-.5)*.018;gl_FragColor=vec4(c,1.);}`,{s:Ye(null),b:Ye(null),dT:Ye(null),iv:sd(),pv:sd(),bl:Ye(1),mb:Ye(1),gr:Ye(1),near:Ye(.5),far:Ye(9e3),fr:Ye(0),asp:Ye(1),hurt:Ye(0)},{defines:{TAPS:8}}),Hi=1,ki=1,si=1;function Qo(){let n=innerWidth,e=innerHeight;if(!n||!e)return;let t={low:.6,mid:.85,high:1.4,auto:nn?1:1.2}[lt.q]||1,i=et(n,e),s=gt(devicePixelRatio||1,2,1*t*(i<1e3?1.9:1))*(lt.q==="auto"?Hi:1);bn.setPixelRatio(s),bn.setSize(n,e,!1),ki=et(2,Vt(n*s)),si=et(2,Vt(e*s));for(let c of[_i,qo,$r,Qc,el,...yi])c&&(c.depthTexture&&c.depthTexture.dispose(),c.dispose());let r={type:zs,depthBuffer:!1,minFilter:yn,magFilter:yn};_i=new mn(ki,si,{...r,depthBuffer:!0,samples:lt.q==="low"?0:lt.q==="high"||!nn?4:2}),_i.depthTexture=new Dr(ki,si,Fi),qo=new mn(ki,si,r);let o=nn&&lt.q!=="high"?3:2;$r=new mn(et(1,ki/o|0),et(1,si/o|0),r),js&&(Qc=new mn(et(1,ki>>1),et(1,si>>1),r),el=new mn(et(1,ki>>2),et(1,si>>2),r)),yi=[];for(let c=1;c<=6;c++)yi.push(new mn(et(1,ki>>c),et(1,si>>c),r));Fe.aspect=n/e,an.px.value=et(1,si/900),an.h.value=si*.9;let a=lt.q==="low"?8:nn?14:lt.q==="high"?28:20;Qr.defines.STEPS!==a&&(Qr.defines.STEPS=a,Qr.needsUpdate=!0)}addEventListener("resize",Qo);var Bo=new L,Wh=new je,Xh=new je,om=new je,am=new je,qh=new je,rd=1,zo=0,ea=!0;function Yy(n){let e=x.mode==="hangar"&&ae.scene,t=e?ae.scene:Ot;zo++,Wy(),Fe.updateMatrixWorld(),co.position.copy(Fe.position),jc.uniforms.cp.value.set(Fe.position.x%qi,Fe.position.y%qi,Fe.position.z%qi),Dd.visible=Ot.dust.visible=Xn.part>0,an.mat.value=Xn.mat,bn.setRenderTarget(_i),bn.clear(),bn.render(t,Fe),om.extractRotation(Fe.matrixWorld);let i=om.clone().transpose();qh.multiplyMatrices(Fe.projectionMatrix,i).invert(),ea&&(Bo.copy(Fe.position),Wh.copy(i),Xh.copy(Fe.projectionMatrix),ea=!1),am.makeTranslation(Fe.position.x-Bo.x,Fe.position.y-Bo.y,Fe.position.z-Bo.z),Pc.uniforms.pv.value.multiplyMatrices(Xh,Wh).multiply(am),Pc.uniforms.iv.value.copy(qh),Qr.uniforms.iv.value.copy(qh);let s=Qr.uniforms;if(s.ro.value.set(Fe.position.x%250,Fe.position.y%250,Fe.position.z%250),s.dT.value=_i.depthTexture,s.k.value=e?0:Xn.fog*rd,s.fr.value=zo%64,Xn.fog>.001&&!e&&Gs(Qr,$r),js){let o=sm.uniforms,a=Math.tan(Fe.fov*It/360);o.dT.value=_i.depthTexture,o.px.value.set(1/ki,1/si),o.ts.value.set(a*Fe.aspect,a),o.fr.value=zo%64,Gs(sm,Qc);let c=rm.uniforms;qs.copy(Xi).multiplyScalar(4e3).add(Fe.position).project(Fe),c.c.value.set(Tt(qs.x*.5+.5,-.2,1.2),Tt(qs.y*.5+.5,-.2,1.25)),c.s.value=_i.texture,c.dT.value=_i.depthTexture,c.fr.value=zo%64,Gs(rm,el),fs.uniforms.ao.value=Qc.texture,fs.uniforms.ry.value=el.texture,fs.uniforms.rc.value.copy(ai.sun.value).multiplyScalar(e?0:.32)}if(fs.uniforms.s.value=_i.texture,fs.uniforms.f.value=$r.texture,fs.uniforms.k.value=e?0:Xn.fog,fs.uniforms.px.value.set(1/$r.width,1/$r.height),Gs(fs,qo),Xn.bloom>.001){let o=qo;yi.forEach((a,c)=>{Ic.uniforms.s.value=o.texture,Ic.uniforms.px.value.set(1/o.width,1/o.height),Ic.uniforms.th.value=c?0:1.15,Gs(Ic,a),o=a});for(let a=yi.length-1;a>0;a--)Gh.uniforms.s.value=yi[a].texture,Gh.uniforms.px.value.set(1/yi[a].width,1/yi[a].height),Gs(Gh,yi[a-1])}let r=Pc.uniforms;r.s.value=qo.texture,r.b.value=yi[0].texture,r.dT.value=_i.depthTexture,r.bl.value=Xn.bloom*.2,r.mb.value=e?0:Xn.blur*Tt(.011/et(n,.004),.2,1.3)*(x.boosting?1.7:1),r.gr.value=Xn.blur,r.fr.value=zo%64,r.asp.value=Fe.aspect,Gs(Pc,null),Bo.copy(Fe.position),Wh.copy(i),Xh.copy(Fe.projectionMatrix)}var ft,Ws,eo,to,Yi,ps,cm,no={},Xs={};function aa(){if(ft){ft.resume();return}try{ft=new(window.AudioContext||window.webkitAudioContext);let n=ft.createDynamicsCompressor();if(n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,Ws=ft.createGain(),Ws.gain.value=lt.sound?.95:0,Ws.connect(n).connect(ft.destination),eo=ft.createGain(),to=ft.createGain(),eo.gain.value=.8,to.gain.value=lt.music?.8:0,eo.connect(Ws),to.connect(Ws),!cm){cm=1;let e=(t,i)=>{let s=document.createElement("script");s.src=t,s.onload=i,document.head.append(s)};e("sound.js",()=>e("music.js",Zy))}}catch{ft=null}}async function Zy(){let n=async i=>{let s=atob(SND.d[i]),r=new Uint8Array(s.length);for(let o=0;o<s.length;o++)r[o]=s.charCodeAt(o);delete SND.d[i],no[i]=await ft.decodeAudioData(r.buffer)},e=Object.keys(SND.d).filter(i=>!SND.loop[i]);await Promise.all(e.map(n)),ps=ft.createBufferSource(),ps.buffer=no.eng,ps.loop=!0,ps.loopStart=.1,ps.loopEnd=4.1,Yi=ft.createGain(),Yi.gain.value=0,ps.connect(Yi).connect(eo),ps.start();let t=(i,s)=>{let r=ft.createBufferSource(),o=ft.createGain();r.buffer=no[i],r.loop=!0,r.loopStart=.4,r.loopEnd=.4+SND.loop[i],o.gain.value=0,r.connect(o).connect(to),r.start(s,.4),Xs[i]=o};await n("menu"),t("menu",ft.currentTime+.05),await Promise.all(["calm","war"].map(n));{let i=ft.currentTime+.1;t("calm",i),t("war",i)}await n("boss"),t("boss",ft.currentTime+.05)}var lm={};function tt(n,e=1,t=1,i=0){if(!ft||!lt.sound||!no[n]||n!=="ui"&&n!=="buy"&&!["play","dead","hangar"].includes(x.mode))return;let s=ft.currentTime;if(s-(lm[n]||0)<.03)return;lm[n]=s;let r=ft.createBufferSource(),o=ft.createGain();if(r.buffer=no[n],r.playbackRate.value=t*(x.slow>0&&x.mode==="play"?.75:1),o.gain.value=e,r.connect(o),i&&ft.createStereoPanner){let a=ft.createStereoPanner();a.pan.value=Tt(i,-1,1),o.connect(a).connect(eo)}else o.connect(eo);r.start()}var Nd=(n,e)=>{let t=n.x-wt.position.x;return[e,.9+St()*.22,Tt(t/45,-.8,.8)]};function dl(){if(!Xs.menu)return;let n=x.mode==="play"||x.mode==="dead",e=!!x.boss,t=Zn.some(s=>s.on&&s.s<x.s+400)||Fn.some(s=>s.on&&s.k&&s.s<x.s+250)||tl(x.s,20),i={menu:x.mode==="menu"||x.mode==="hangar"?.9:0,calm:n&&!e?.85:x.mode==="over"||x.mode==="pause"?.4:0,war:n&&!e?t?.9:x.sector>1?.3:.12:0,boss:n&&e?.95:0};for(let s in Xs)Xs[s].w!==i[s]&&(Xs[s].w=i[s],Xs[s].gain.setTargetAtTime(i[s],ft.currentTime,i[s]>.5?.5:1.1))}var Xt=n=>60*Je(n*.0021)+30*Je(n*.0047+1),tn=n=>35*Je(n*.0026+2),x={mode:"menu",s:0,ox:0,oy:0,vx:0,vy:0,v:75,hp:100,en:100,score:0,combo:0,sector:1,passed:0,boosting:!1,inv:0,cd:0,shake:0,lockT:0,target:null,spawnT:3,nextGate:0,boss:null,side:1,hurt:0,kills:0,daily:""};pd=!0;var ta=8,Ys=38,zt={};function $y(){let n=Ms(),e=x.daily?{hp:0,dmg:0,cool:0,en:0,mag:0}:ne.up;zt={hp:n.hp+e.hp*15,dmg:n.dmg*(1+e.dmg*.2),turn:n.turn,v:n.v,tank:60*n.en*(1+e.en*.15),en:n.en,heat:7*n.heat*(1-e.cool*.08),mag:3.6+e.mag*2.6}}var Vi=(n,e=new L)=>e.set(Xt(n.s)+n.x,tn(n.s)+n.y,-n.s),km=n=>x.daily?1+Vt(et(0,n/260-1)/ta):x.sector,Yh=0,tl=(n,e=0)=>tr.some(t=>t.on&&n>t.s0-e&&n<t.s1+e);function Hm(n,e,t){let i=e>=2&&n%7===4,s=e>=2&&n%7===0;if(!i&&!s)return;let r=tr.find(a=>!a.on),o={on:!(x.boss||!x.daily&&x.sector%3===0&&x.passed>5),tun:i,s0:t+26,s1:t+26+(i?Rd*4:150),beams:[],rocks:[],hit:!1,ent:!1,paid:!1};if(i)for(let a=0;a<3;a++){let c=o.s0+34+a*66,l=Z(-10,10),u=Z(-10,10),h=Z(It),m=a===0?0:Vt(Z(4)),f=(_,g,p,d,y=0)=>o.beams.push({s:c,x:l+_,y:u+g,w:94,h:p,a:d,spin:y,done:!1});if(m===0)f(0,0,9+e*.3,h);else if(m===1)f(0,0,7,h),f(0,0,7,h+It/2);else if(m===2){let _=et(19,28-e)/2+17;f(-Je(h)*_,jt(h)*_,34,h),f(Je(h)*_,-jt(h)*_,34,h)}else f(0,0,7.5,h,Z(.012,.02)*(Z()<.5?-1:1))}else for(let a=0;a<2;a++){let c=Z(It),l=Z(-12,12),u=Z(-12,12),h=et(12,17-e*.4);for(let m of[-1,1])o.rocks.push({s:o.s0+24+a*92,a:c,x:l-Je(c)*m*(h+46),y:u+jt(c)*m*(h+46),rx:Z(6),done:!1,cx:l,cy:u,g:h})}r&&Object.assign(r,o)}function Jy(n,e,t){let i=0,s=0,r=0,o=[1,0];for(let a of tr)if(a.on){if(a.s1<x.s-60){a.on=!1;continue}if(!a.ent&&x.s>a.s0-130&&(a.ent=!0,e&&Js(Zi(),a.tun?"\u0412\u043D\u0443\u0442\u0440\u0438 \u0433\u0438\u0433\u0430\u043D\u0442\u0430":"\u0423\u0449\u0435\u043B\u044C\u0435",a.tun?"\u043E\u0431\u043B\u0435\u0442\u0430\u0439 \u0431\u0430\u043B\u043A\u0438":"\u0446\u0435\u043B\u044C\u0441\u044F \u0432 \u043F\u0440\u043E\u0441\u0432\u0435\u0442",2)),a.tun)for(let c=0;c<4;c++){let l=a.s0+Rd*(c+.5);Ee.position.set(Xt(l),tn(l),-l),Ee.rotation.set(Math.atan2(tn(l+5)-tn(l-5),10),-Math.atan2(Xt(l+5)-Xt(l-5),10),c%2*.26),Ee.scale.setScalar(1),Ee.updateMatrix(),Zp.setMatrixAt(i,Ee.matrix),$p.setMatrixAt(i++,Ee.matrix)}for(let c of a.beams){let l=c.a+c.spin*(c.s-x.s);if(Ee.position.set(Xt(c.s)+c.x,tn(c.s)+c.y,-c.s),Ee.rotation.set(0,0,l),Ee.scale.set(c.w,c.h,7),Ee.updateMatrix(),Jp.setMatrixAt(s,Ee.matrix),Kp.setMatrixAt(s++,Ee.matrix),!c.done&&x.s>c.s-5){c.done=x.s>c.s+4;let u=x.ox-c.x,h=x.oy-c.y,m=-u*Je(l)+h*jt(l);!t&&e&&Kt(m)<c.h/2+1.5?(c.done=!0,x.inv<=0&&(a.hit=!0),Jr(26),qn(wt.position,-x.v*.6,50,5,2.2,.6)):c.done&&e&&Kt(m)<c.h/2+6&&bi("near",1)}}for(let c of a.rocks)if(Ee.position.set(Xt(c.s)+c.x,tn(c.s)+c.y,-c.s),Ee.rotation.set(c.rx,0,0),Ee.scale.set(52,52,52),Ee.updateMatrix(),jp.setMatrixAt(r++,Ee.matrix),!c.done&&x.s>c.s-20){c.done=x.s>c.s+18;let l=-(x.ox-c.cx)*Je(c.a)+(x.oy-c.cy)*jt(c.a);!t&&e&&Kt(l)>c.g+7&&x.s>c.s-8&&(c.done=!0,x.inv<=0&&(a.hit=!0),Jr(24),qn(wt.position,-x.v*.6,40,4,2.4,1))}x.s>a.s1&&!a.paid&&(a.paid=!0,e&&!a.hit&&(bi(a.tun?"tun":"slit",2),tt("pow",.7,.8)))}for(let[a,c]of[[Zp,i],[$p,i],[Jp,s],[Kp,s],[jp,r]])a.count=c,a.visible=c>0,a.instanceMatrix.needsUpdate=!0}function Ky(n,e){ul.forEach((t,i)=>{if(t.life<=0){t.z!==1&&(kh.setMatrixAt(i,Zs),t.z=1);return}t.z=0,t.life-=n,t.p.addScaledVector(t.v,n);for(let s=0;s<3;s++)t.r[s]+=t.w[s]*n;Ee.position.copy(t.p),Ee.rotation.set(...t.r),Ee.scale.setScalar(t.s*gt(1,t.life*3)),Ee.updateMatrix(),kh.setMatrixAt(i,Ee.matrix),t.hot&&t.life>.4&&xs(t.p.x,t.p.y,t.p.z,Z(-1,1),Z(-1,1),t.v.z*.7,Z(.2,.55),t.s*Z(.7,1.4),2,3,1.1,.3)}),kh.instanceMatrix.needsUpdate=!0,Id.forEach((t,i)=>{t.t+=n;let s=t.t/.55;if(s>1){qr.setMatrixAt(i,Zs);return}Ee.position.copy(t.p),Ee.position.z-=x.v*.8*t.t,Ee.quaternion.copy(Fe.quaternion),Ee.scale.setScalar(t.s*(1-(1-s)**3)+.1),Ee.updateMatrix(),qr.setMatrixAt(i,Ee.matrix),qr.setColorAt(i,Lc.copy(t.c).multiplyScalar((1-s)**2))}),qr.instanceMatrix.needsUpdate=qr.instanceColor.needsUpdate=!0,Pd.forEach((t,i)=>{if(t.s<x.s-260){t.s=t.s<-1e8?x.s+700+i*1300:t.s+2600,t.a=Z(It*2);let s=(i?1:-1)*Z(.2,.8)+(i?0:It),r=Z(250,330);t.m.position.set(Xt(t.s)+jt(s)*r,tn(t.s)+Je(s)*r*.8,-t.s),t.m.scale.setScalar(Z(85,125)),t.m.rotation.set(Z(-.4,.4),Z(6),Z(-.4,.4))}t.m.rotateY(n*.06)}),vs.position.copy(Fe.position),vs.position.y+=60,vs.position.z-=2700,Vo.forEach((t,i)=>{t.m.position.x+=(t.side?-1:1)*n*1.2*(1-i*.1)}),Gy.forEach((t,i)=>{if(t.t+=e,t.t>t.d){t.t=-St()*.9,t.d=.35+St()*.3,t.red=St()<.5?1:0;let o=Vo.filter(c=>c.side===t.red),a=Vo.filter(c=>c.side!==t.red);t.a.copy(o[St()*4|0].m.position),t.b.copy(a[St()*4|0].m.position),t.b.x+=(St()-.5)*130,t.b.y+=(St()-.5)*90,t.boom=St()<.35}if(t.t<0){ms.setMatrixAt(i,Zs);return}let s=t.t/t.d;ri.copy(t.b).sub(t.a);let r=ri.length();Ee.position.copy(t.a).addScaledVector(ri,s),Ee.quaternion.setFromUnitVectors(Ym,ri.divideScalar(r)),s>.85&&t.boom?Ee.scale.setScalar(26*(1-s)/.15+6):Ee.scale.set(4,4,90),Ee.updateMatrix(),ms.setMatrixAt(i,Ee.matrix),ms.setColorAt(i,s>.85&&t.boom?Lc.setRGB(9,5,2):t.red?Lc.setRGB(7,1,.5):Lc.setRGB(1,3,8))}),ms.instanceMatrix.needsUpdate=ms.instanceColor.needsUpdate=!0}var Lc=new ve;function Vm(n){let e=x.lx||0,t=x.ly||0,i=Math.round(x.nextGate/260),s=km(x.nextGate);n.s=x.nextGate,x.nextGate+=260,dd("g"+i,()=>{let r=Z(It*2),o=Z(gt(22,5+s*4),gt(34,17+s*4));n.bx=n.x=jt(r)*o,n.by=n.y=Je(r)*o,n.done=!1,n.flash=0,x.lx=n.x,x.ly=n.y,n.amp=s>=5&&Z()<gt(.8,.25+(s-5)*.12)?Z(8,gt(20,9+s)):0,n.ma=Z(It*2),n.mw=Z(.012,.02);let a=Z(-16,16),c=Z(-12,12),l=i%3===2?["shield","triple","slow"][Vt(Z(3))]:"";for(let u=1;u<7;u++){let h=ra.find(_=>!_.on);if(!h)break;let m=u/7,f=Je(m*It);Object.assign(h,{on:!0,s:n.s-260+m*260,x:Ct(e,n.x,m)+a*f,y:Ct(t,n.y,m)+c*f,ph:u})}if(l){let u=hl.find(h=>!h.on);if(u){Object.assign(u,{on:!0,k:l,s:n.s-110,x:Tt(Ct(e,n.x,.58)-a*1.1,-30,30),y:Tt(Ct(t,n.y,.58)-c*1.1,-30,30)});for(let h in u.o)u.o[h].visible=h===l}}n.rz=Z(It),Hm(i,s,n.s)}),Vi(n,n.position),n.rotation.set(0,Math.atan2(Xt(n.s-1)-Xt(n.s+1),2),n.rz)}function Gm(n,e,t,i){n.s=t;let s=Z(It*2),r=e?Z(24,95):Z(2,15)*(St()<.2?1.8:1),o=e?Ys+34+r*1.35+Z(0,170):Ys+14+r+St()**1.6*230;n.x=jt(s)*o,n.y=Je(s)*o*.85,Ee.position.set(Xt(t)+n.x,tn(t)+n.y,-t),Ee.rotation.set(Z(6),Z(6),Z(6)),Ee.scale.setScalar(i?na()===2?r*.42:0:e&&na()===2?r*.6:r),Ee.updateMatrix()}var na=()=>(Vt((x.sector-1)/3)+(x.daily?+x.daily.slice(-2):0))%4,jy=new ve(4.2,1.35,.5),Wm=new ve(1,1,1);Yr.setColorAt(0,Wm);var Zs=new je().makeScale(0,0,0);function fl(){$y(),Td(Ms()),ra.forEach(n=>n.on=!1),x.lx=x.ly=0,x.tally={},x.cry=0,x.maxM=1,x.beat=!1,x.demoBoss=0,Object.assign(x,{s:0,ox:0,oy:0,vx:0,vy:0,v:75,hp:zt.hp,en:zt.tank,heat:0,hot:!1,rest:!1,shotT:9,score:0,combo:0,sector:1,passed:0,boosting:!1,inv:1.5,cd:0,shake:0,target:null,lockT:0,spawnT:5,nextGate:260,boss:null,hurt:0,kills:0,hzNext:420,hzNo:0,foeNo:0,bub:0,triple:0,slow:0,ram:0,dash:0,spCd:0,waveT:9,zapT:3,fl:0,told:0}),hl.forEach(n=>n.on=n.m.visible=!1),Wi.visible=Go.visible=!1,Fd(!0),tr.forEach(n=>n.on=!1),x.stop=x.phase=x.hur=0,x.gi=0,Pd.forEach(n=>n.s=-1e9),Vo.forEach(n=>{n.x0??(n.x0=n.m.position.x),n.m.position.x=n.x0}),ul.forEach(n=>n.life=0),Id.forEach(n=>n.t=9),ll.forEach(Vm),Zn.forEach(n=>{n.on=n.m.visible=!1}),er.forEach(n=>n.m.visible=!1),[...jr,...oa].forEach(n=>n.on=!1),Fn.forEach(n=>n.on=!1);for(let n of Ad)n.r.forEach((e,t)=>{Gm(e,n.big,Z(n.big?60:0,Pm),n.wreck),n.m.setMatrixAt(t,Ee.matrix)}),n.m.instanceMatrix.needsUpdate=!0;ea=!0,wt.visible=!0}function Fd(n){let e=rl[na()];for(let t of md)n?ai[t].value.set(...e[t]):ai[t].value.lerp(Nn.set(...e[t]),.012);rd=n?e.k:Ct(rd,e.k,.012),Yn.color.setRGB(...ai.sun.value)}var um;function Js(n,e,t="",i=2.6){V("c0").textContent=n,V("c1").textContent=io(e),V("c2").textContent=io(t),V("c1").className=V("c2").className="",clearTimeout(um),i&&(um=setTimeout(()=>{V("c1").className=V("c2").className="off"},i*1e3))}var Zi=()=>le("\u0421\u0435\u043A\u0442\u043E\u0440 {0} \xB7 {1}/{2}",x.sector,gt(x.passed,ta),ta);function Jr(n){if(!(x.inv>0||x.mode!=="play"||x.ram>0||x.dash>0||x.phase>0)){if(x.bub>0){x.bub=0,x.inv=.9,Ks("\u0429\u0438\u0442 \u043F\u0440\u0438\u043D\u044F\u043B \u0443\u0434\u0430\u0440",""),qn(wt.position,-x.v,40,1,3,6),tt("sh",.9);return}x.hp-=n,x.inv=.7,x.shake=1,x.hurt=1,Gc()>1&&Ks("\u041C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D","",!0),x.combo=0,tt("hit",1),navigator.vibrate&&navigator.vibrate(60),x.hp<=0&&(x.hp=0,ro(wt.position,7,-x.v*.5,1),x.stop=.5,tt("exb",1),wt.visible=!1,x.mode="dead",x.deadT=1.9)}}var ca=()=>new Date().toISOString().slice(0,10),Ji=()=>ne.day.d===ca()?ne.day.p:0;function Qy(){let n=x.daily||0,e=n?Ji():ci;return[...e?[["\u0440\u0435\u043A\u043E\u0440\u0434",e,1]]:[],...ne.riv.filter(t=>t.d===n).map(t=>[t.n,t.p,0])].sort((t,i)=>t[1]-i[1])}function bi(n,e=0){var a;if(x.mode!=="play")return;let t=Gc();x.combo+=e;let i=Gc(),s=$o[n][1]*i,r=(a=x.tally)[n]||(a[n]={n:0,p:0});r.n++,r.p+=s,x.score+=s,x.maxM=et(x.maxM,i),n!=="cry"&&Ks($o[n][0],"+"+Et(s)),i>t&&(tt("pow",.4,1.35),eM(V("mul")));let o=x.goals[0];if(o&&x.score>o[1]){for(;x.goals[0]&&x.score>x.goals[0][1];)x.goals.shift();Js(Zi(),o[2]?"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":le("\u041E\u0431\u043E\u0433\u043D\u0430\u043B: {0}",o[0]),le("\u0431\u044B\u043B\u043E {0}",Et(o[1])),2.6),tt("sector",.8)}}var eM=n=>{n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")};function Ks(n,e,t){let i=document.createElement("div"),s=document.createElement("b");i.textContent=io(n)+" ",s.textContent=io(e),i.append(s),t&&(i.className="bad");let r=V("feed");for(r.prepend(i);r.children.length>4;)r.lastChild.remove();setTimeout(()=>i.remove(),1900)}function nl(n,e,t,i,s=1){let r=n.find(o=>!o.on);if(r)return r.dmg=s,r.t=null,r.on=!0,r.p.copy(e),r.v.copy(t),r.life=i,r}var De=new L,Nn=new L,Mn=new L;function od(){let n;return dd("f"+x.foeNo++,()=>{n=tM()}),n}function tM(){let n=Zn.find(t=>!t.on);if(!n)return;let e=x.sector>3&&Z()<gt(.55,.15+x.sector*.04);return Object.assign(n,{on:!0,s:x.s+620,want:Z(90,190),bx:Z(-20,20),by:Z(-15,15),ax:Z(8,20),ay:Z(5,13),w:Z(.5,1.1),ph:Z(6),hp:e?6:3,r:5,ace:e,cd:Z(2,4),life:0,x:0,y:0}),n.m.scale.setScalar(e?1.8:1.6),n.m.children.forEach((t,i)=>t.visible=i>1===e),n.m.visible=!0,n}function ad(n){n.on=n.m.visible=!1,ro(n.m.position,n.ace?4.5:3.2,-x.v*.85,1),x.stop=.07,x.shake=et(x.shake,.32),tt("ex"+(St()*3|0),...Nd(n.m.position,.85)),x.kills++,bi(n.ace?"ace":"foe",1),x.en=gt(zt.tank,x.en+7)}function la(){if(x.mode!=="play"||x.spCd>0)return;let n=Ms();if(x.spCd=n.sp[2],Ks(n.sp[0]+"!",""),n.id==="strizh"){let e=[...Zn.filter(t=>t.on&&t.s<x.s+420),...x.boss?[x.boss]:[],...Fn.filter(t=>t.on&&t.s>x.s+25&&t.s<x.s+320).sort((t,i)=>t.s-i.s)];for(let t=0;t<8;t++){De.set((t-3.5)*1.6,.4,0).applyMatrix4(wt.matrixWorld),e.length?Xm(e[t%e.length]):Nn.set((t-3.5)*14,0,-(430+x.v));let i=nl(jr,De,Nn,1.8,3);i&&(i.t=e.length?e[t%e.length]:1,i.v.multiplyScalar(.45),i.v.x+=(t-3.5)*9,i.v.y+=14,i.v.z-=x.v*.5),qn(De,-x.v,4,4,2,.8)}tt("mis",1)}else if(n.id==="fantom")x.phase=3,tt("sh",1,.7);else if(n.id==="grom")x.hur=5,x.heat=0,x.hot=!1,tt("ram",.8,1.4);else if(n.id==="shershen")x.dash=1,x.shake=.5,tt("boost",1,1.25);else if(n.id==="bastion")x.ram=3,tt("ram",1);else{x.waveT=0,x.shake=.7,tt("pulse",1),oa.forEach(e=>e.on=!1);for(let e of Fn)e.on&&e.s>x.s-5&&e.s<x.s+230&&cd(e);for(let e of Zn)e.on&&e.s<x.s+260&&(e.hp-=4,e.hp<=0&&ad(e));x.boss&&(x.boss.type!==2||x.boss.open)&&(x.boss.hp-=6,x.boss.hp<=0&&Zm())}}function cd(n){n.on=!1,Vi(n,Mn),ro(Mn,1.5,0),tt("ex"+(St()*3|0),...Nd(Mn,.42)),bi(n.k?"met":"rock",1)}function Xm(n){let t=Fn.includes(n),i=(n.s-x.s)/(t?430+x.v:430),s=t?n.s:n.s+x.v*i,r=n.x,o=n.y;if(t&&n.k){let a=n.s-x.s-x.v*i;r=n.tx+n.dx*a*n.k,o=n.ty+n.dy*a*n.k}Nn.set(Xt(s)+r,tn(s)+o,-s).sub(De).divideScalar(et(i,.05))}var $t={x:0,y:0,fire:!1,boost:!1},xn={},zc=null,An=null;addEventListener("keydown",n=>{xn[n.code]=1,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&x.mode==="play"&&n.preventDefault(),(n.code==="KeyE"||n.code==="KeyQ")&&!n.repeat&&la(),(n.code==="Escape"||n.code==="KeyP")&&!n.repeat&&ml()});addEventListener("keyup",n=>{xn[n.code]=0});addEventListener("blur",()=>{for(let n in xn)xn[n]=0;x.mode==="play"&&!window.__test&&pl()});document.addEventListener("visibilitychange",()=>{document.hidden?(x.mode==="play"&&pl(),ft&&ft.suspend()):ft&&ft.resume()});var bs=V("c"),oo=0;bs.addEventListener("contextmenu",n=>n.preventDefault());bs.addEventListener("pointerdown",n=>{if(x.mode==="play"){if(aa(),n.pointerType==="mouse"){oo=n.buttons,n.button===1&&(n.preventDefault(),la());return}An||(An={id:n.pointerId,x:n.clientX,y:n.clientY},V("stick").style.left=n.clientX+"px",V("stick").style.top=n.clientY+"px",V("stick").hidden=!1,V("knob").style.transform="")}});addEventListener("pointermove",n=>{if(n.pointerType==="mouse"){oo=n.buttons;let e=gt(innerWidth,innerHeight)*.42;zc=[Tt((n.clientX-innerWidth/2)/e,-1,1),Tt((innerHeight*.5-n.clientY)/e,-1,1)];return}if(An&&An.id===n.pointerId){let e=n.clientX-An.x,t=n.clientY-An.y,i=on(e,t),s=52;i>s&&(e*=s/i,t*=s/i),An.vx=e/s,An.vy=-t/s,V("knob").style.transform=`translate(${e}px,${t}px)`}});for(let n of["pointerup","pointercancel"])addEventListener(n,e=>{e.pointerType==="mouse"&&(oo=e.buttons),An&&An.id===e.pointerId&&(An=null,V("stick").hidden=!0)});var ao={};for(let[n,e]of[["fireB","fire"],["boostB","boost"]]){let t=V(n);t.addEventListener("pointerdown",i=>{i.preventDefault(),ao[e]=!0,t.classList.add("on");try{t.setPointerCapture(i.pointerId)}catch{}aa()});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,()=>{ao[e]=!1,t.classList.remove("on")})}V("specB").addEventListener("pointerdown",n=>{n.preventDefault(),la()});var hm=!1,dm=!1;function nM(){let n=0,e=0,t=ao.fire||xn.Space||xn.KeyJ||oo&1,i=ao.boost||xn.ShiftLeft||xn.ShiftRight||oo&2,s=(xn.KeyD||xn.ArrowRight||0)-(xn.KeyA||xn.ArrowLeft||0),r=(xn.KeyW||xn.ArrowUp||0)-(xn.KeyS||xn.ArrowDown||0);s||r?(n=s,e=r,zc=null):An?(n=An.vx||0,e=An.vy||0):zc&&([n,e]=zc);let o=navigator.getGamepads&&[...navigator.getGamepads()].find(a=>a&&a.connected);if(o){let a=u=>Kt(u)<.14?0:u;(a(o.axes[0])||a(o.axes[1]))&&(n=o.axes[0],e=-o.axes[1]),t=t||o.buttons[0]?.pressed||o.buttons[7]?.pressed,i=i||o.buttons[1]?.pressed||o.buttons[6]?.pressed;let c=o.buttons[9]?.pressed;c&&!hm&&ml(),hm=c;let l=o.buttons[2]?.pressed;l&&!dm&&la(),dm=l}$t.x=n,$t.y=lt.invert?-e:e,$t.fire=t||lt.auto&&qm(),$t.boost=i}function qm(){return x.heat>80?x.rest=!0:x.heat<30&&(x.rest=!1),x.lockT>=1&&!x.rest&&!x.hot}function fm(){let n=ll.filter(s=>!s.done&&s.s>x.s).sort((s,r)=>s.s-r.s)[0],e=0,t=0;n&&(e=(n.x-x.ox)*.09,t=(n.y-x.oy)*.09);let i=ra.filter(s=>s.on&&s.s>x.s+4).sort((s,r)=>s.s-r.s)[0];i&&i.s-x.s<70&&(!n||n.s-x.s>45)&&(e=(i.x-x.ox)*.12,t=(i.y-x.oy)*.12);for(let s of Fn)s.on&&s.s>x.s&&s.s-x.s<110&&on(s.tx-x.ox,s.ty-x.oy)<s.r+7&&(e+=(x.ox-s.tx||.5)*.3,t+=(x.oy-s.ty)*.3);for(let s of tr)if(s.on){let r=s.beams.find(a=>a.s>x.s&&a.s-x.s<62);if(r){for(let a of s.beams)if(a.s===r.s){let c=a.a,l=-(x.ox-a.x)*Je(c)+(x.oy-a.y)*jt(c),u=a.h/2+5;if(Kt(l)<u){let h=(l<0?-1:1)*(on(x.ox-Je(c)*9*(l<0?-1:1),x.oy+jt(c)*9*(l<0?-1:1))>Ys?-1:1);e=-Je(c)*h*1.2,t=jt(c)*h*1.2}}}let o=s.rocks.find(a=>a.s>x.s-10&&a.s-x.s<100);if(o){let a=-(x.ox-o.cx)*Je(o.a)+(x.oy-o.cy)*jt(o.a);Kt(a)>3&&(e+=Je(o.a)*a*.15,t-=jt(o.a)*a*.15)}}$t.x=Tt(e,-1,1),$t.y=Tt(t,-1,1),$t.fire=qm(),$t.boost=0}function iM(n){let e=n,t=x.slow>0&&x.mode==="play";t&&(n*=.5),x.stop>0&&(x.stop-=e,n*=.28);let i=t?1.6:1;an.time.value+=n;let s=x.mode==="play",r=x.mode==="menu"||x.mode==="hangar",o=x.mode==="dead";s?window.__auto?fm():nM():r?(fm(),x.mode==="hangar"&&($t.x=$t.y=$t.fire=$t.boost=0)):$t.x=$t.y=$t.fire=$t.boost=0;let a=x.boosting;x.boosting=!!$t.boost&&(r||x.en>(x.boosting?0:5)),r&&(x.en=zt.tank),x.boosting&&!a&&(tt("boost",.75),x.shake=et(x.shake,.25)),x.en=Tt(x.en+(x.boosting?-26:5*zt.en)*n,0,zt.tank);let c=(68+gt(x.sector,14)*4)*zt.v;x.v=Wn(x.v,o?25:x.dash>0?c*3.4:x.boosting?c*2.4:c,x.dash>0?7:x.boosting?2.2:1.6,n);for(let v of["bub","triple","slow","ram","dash","phase","hur","spCd"])x[v]=et(0,x[v]-e);x.s+=x.v*n,x.vx=Wn(x.vx,$t.x*44*zt.turn*i,5.5*zt.turn*i,n),x.vy=Wn(x.vy,$t.y*38*zt.turn*i,5.5*zt.turn*i,n),x.ox+=x.vx*n,x.oy+=x.vy*n;let l=on(x.ox,x.oy);l>Ys&&(x.ox*=Ys/l,x.oy*=Ys/l),x.inv=et(0,x.inv-n),x.shake=et(0,x.shake-n*1.7),x.hurt=et(0,x.hurt-n*1.6);let u=Xt(x.s)+x.ox,h=tn(x.s)+x.oy,m=(Xt(x.s+5)-Xt(x.s-5))/10,f=(tn(x.s+5)-tn(x.s-5))/10;wt.position.set(u,h,-x.s);let _=an.time.value;wt.rotation.set(f+x.vy*.011+Je(_*1.7)*.012,-m-x.vx*.0095,-x.vx*.015+Je(_*1.3)*.02-m*.8),wt.updateMatrixWorld();let g=x.dash>0?3:x.boosting?1.9:.8+Tt(x.v/400,0,.4),p=1;if(Im.forEach(v=>v.scale.set(v.r,v.r,Wn(v.scale.z,g*4.6*Z(.94,1.06),12,n))),$c.uniforms.k.value=g*p,sa.material.color.setScalar(p?.7+g*.5:.02),cl.intensity=p*13*g,wt.visible&&Xn.part)for(let v=0;v<(x.boosting?4:1);v++)for(let U of Fc.engs)De.set(U[0]+Z(-.4,.4)*U[3],U[1]+Z(-.4,.4)*U[3],U[2]+1.4).applyMatrix4(wt.matrixWorld),xs(De.x,De.y,De.z,Z(-3,3),Z(-3,3),-x.v*.8,Z(.12,.4),Z(.25,.6),1,3,1.3,.4);let d=Fe.aspect<1,y=x.shake*x.shake*.6,b=on(m,f,1),M=d?19:15.5,I=d?5.6:4.4,A=d?x.mode==="menu"?-14:0:3.5;Mn.set(m/b,f/b,-1/b),Fe.position.set(u-Mn.x*M+Z(-y,y),h-Mn.y*M+I+Z(-y,y),-x.s-Mn.z*M),De.set(u+Mn.x*90,h+Mn.y*90+A,-x.s+Mn.z*90),Fe.up.set(0,1,0),Fe.lookAt(De);let R=(d?66:56)+Tt((x.v-c)/c,0,1.4)*5;if(Fe.fov=ea?R:Wn(Fe.fov,R,5,n),Fe.updateProjectionMatrix(),Fe.updateMatrixWorld(),Nn.set(d?900:2100,d?1750:1250,-4300),Xc.position.copy(Fe.position).add(Nn),Am.uniforms.uC.value.copy(Xc.position),jc.uniforms.st.value=-(1+(x.v/75)**1.7*2.6),jc.uniforms.al.value=.28+Tt(x.v/260,0,.8),Yc.intensity*=Ho(-7*n),Fd(!1),Ty(u,h,-x.s-70),jo.visible=x.bub>0||x.ram>0||x.dash>0||x.phase>0,Mi.visible=!(x.phase>0)||(_*24|0)%3>0,jo.visible){let v=Jc.uniforms.c.value;x.ram>0?v.setRGB(4,1.4,.3):x.dash>0?v.setRGB(3,2.4,.5):x.phase>0?v.setRGB(2.4,.8,5):v.setRGB(.5,1.6,4),Jc.uniforms.k.value=.8+Je(_*9)*.2}if(x.waveT+=n,Wi.visible=x.waveT<.7,Wi.visible&&(Wi.position.copy(wt.position),Wi.scale.setScalar(4+x.waveT*330),Wi.material.uniforms.k.value=1-x.waveT/.7),x.fl*=Ho(-6*n),na()===3&&(x.zapT-=n,x.zapT<=0)){x.zapT=2.5+St()*4,x.fl=1;let v=-x.s-350-St()*300,U=Xt(-v)+(St()<.5?-1:1)*(80+St()*160),W=230;for(let H=0;H<40;H++){let K=U+(St()-.5)*42,B=W-11,ie=on(K-U,11);Ee.position.set((U+K)/2,(W+B)/2,v),Ee.rotation.set(0,0,Math.atan2(K-U,11)),Ee.scale.set(1.4,ie,1.4),Ee.updateMatrix(),Go.setMatrixAt(H,Ee.matrix),U=K,W=B}Go.instanceMatrix.needsUpdate=!0,tt("thun",.55)}Go.visible=x.fl>.35,ol.value=x.fl,Yh=Wn(Yh,tl(x.s,30)?1:0,3,n),Cm.intensity=.2+Yh*1.5+x.fl*.8;for(let v of Ad){let U=!1;v.r.forEach((W,H)=>{W.s<x.s-(v.big?130:45)&&(Gm(W,v.big,W.s+Pm+Z(60),v.wreck),v.m.setMatrixAt(H,Ee.matrix),U=!0)}),U&&(v.m.instanceMatrix.needsUpdate=!0)}for(;x.hzNext<x.s+900;)dd("h"+x.hzNo++,()=>{let v=km(x.hzNext),U=v>=6&&Z()<.16+v*.015,W=v<3?0:gt(.75,.12+(v-2)*.1),H=U?6:gt(1+Vt(v/2)+(Z()<.5?1:0),6),K=Z(It*2);for(let B=0;B<H;B++){let ie=Z(It*2),ue=Z(0,Ys-4),_e=U||Z()<W,ke=U?K+Z(-.2,.2):Z(It*2),_t=_e?Z(.22,gt(.95,.34+v*.05)):0,$={on:!0,s:x.hzNext+(U?B*13:Z(-20,20)),tx:jt(ie)*ue,ty:Je(ie)*ue,dx:jt(ke),dy:Je(ke),k:_t,r:Z(3,_e?5.5:6.5),hp:_e?1:2,near:!1,rx:Z(6),ry:Z(6),w:Z(-1,1)*(_e?4:1)};if($.x=$.tx,$.y=$.ty,tl($.s,22))continue;let se=Fn.find(we=>!we.on);se&&Object.assign(se,$)}x.hzNext+=U?190:Z(et(52,78-v*3),et(80,140-v*6)),Kt((x.hzNext+130)%260-130)<40&&(x.hzNext+=75)});x.mode==="hangar"&&Fn.forEach(v=>v.on=!1),ra.forEach((v,U)=>{if(v.on&&v.s<x.s-12&&(v.on=!1),!v.on){Wo.setMatrixAt(U,Zs);return}let W=x.ox-v.x,H=x.oy-v.y,K=on(W,H),B=v.s-x.s;if(!o&&B<45&&B>-6&&K<zt.mag*2.2){let ie=1-Ho(-9*n);v.x+=W*ie,v.y+=H*ie}!o&&Kt(B)<3+x.v*n&&K<zt.mag&&(v.on=!1,Vi(v,De),qn(De,-x.v*.8,8,.6,3,5),s&&(x.cry++,bi("cry"),tt("cry",.45,1+x.cry%6*.06))),Ee.position.set(Xt(v.s)+v.x,tn(v.s)+v.y,-v.s),Ee.rotation.set(0,_*2.4+v.ph,0),Ee.scale.setScalar(1.15),Ee.updateMatrix(),Wo.setMatrixAt(U,Ee.matrix)}),Wo.instanceMatrix.needsUpdate=!0,hl.forEach(v=>{if(v.on&&v.s<x.s-12&&(v.on=!1),v.m.visible=v.on&&v.s<x.s+800,!!v.on&&(Vi(v,v.m.position),v.m.rotation.set(_*1.3,_*1.9,0),!o&&Kt(v.s-x.s)<4+x.v*n&&on(v.x-x.ox,v.y-x.oy)<6.5&&(v.on=!1,v.m.visible=!1,qn(wt.position,-x.v,26,2,3,4),s))){let U=Lm[v.k];x[v.k==="shield"?"bub":v.k]=U[3],Js(Zi(),U[0],U[2],1.6),tt("pow",.9)}}),Fn.forEach((v,U)=>{if(v.on&&v.k){let W=v.s-x.s,H=v.x,K=v.y;if(v.x=v.tx+v.dx*W*v.k,v.y=v.ty+v.dy*W*v.k,W<420&&W>-15)for(let B=0;B<2;B++){let ie=Z();xs(Xt(v.s)+Ct(v.x,H,ie)+v.dx*v.r*.6+Z(-1,1),tn(v.s)+Ct(v.y,K,ie)+v.dy*v.r*.6+Z(-1,1),-v.s+Z(-1.5,1.5),v.dx*6+Z(-3,3),v.dy*6+Z(-3,3),Z(-3,3),Z(.4,1.1),v.r*Z(.7,1.3),1,4.2,1.3,.32)}}if(v.on&&s&&!v.near&&v.s<x.s-3&&(v.near=!0,on(v.x-x.ox,v.y-x.oy)<v.r+6.5&&x.inv<=0&&bi("near",1)),v.on&&v.s<x.s-20&&(v.on=!1),!v.on){Yr.setMatrixAt(U,Zs);return}if(v.rx+=v.w*n,v.ry+=v.w*.7*n,Ee.position.set(Xt(v.s)+v.x,tn(v.s)+v.y,-v.s),Ee.rotation.set(v.rx,v.ry,0),Ee.scale.setScalar(v.r*Tt((x.s+900-v.s)/120,.05,1)),Ee.updateMatrix(),Yr.setMatrixAt(U,Ee.matrix),Yr.setColorAt(U,v.k?jy:Wm),!r&&!o&&Kt(v.s-x.s)<v.r*.8+2+x.v*n*.5&&on(v.x-x.ox,v.y-x.oy)<v.r*.85+2.4){if(x.phase>0)return;x.ram>0||x.dash>0?cd(v):(v.on=!1,ro(Ee.position,2,-x.v*.6),Jr(v.k?26:22))}}),Yr.instanceMatrix.needsUpdate=!0,Yr.instanceColor.needsUpdate=!0;for(let v of ll){if(v.amp&&!v.done){let U=Je((v.s-x.s)*v.mw)*v.amp;v.x=v.bx+jt(v.ma)*U,v.y=v.by+Je(v.ma)*U,Vi(v,v.position)}if(!v.done&&x.s>=v.s){v.done=!0;let U=on(v.x-x.ox,v.y-x.oy);U<vi-.5?(v.flash=1,s&&(x.passed++,bi("ring",1),U<7&&bi("center",1),x.en=gt(zt.tank,x.en+18),x.hp=gt(zt.hp,x.hp+3),tt("ring",.65),Od())):s&&!o&&(U<vi+7&&(Jr(28),qn(wt.position,-x.v*.7,30,5,2.4,.7)),x.combo=0,Js(Zi(),"\u041C\u0438\u043C\u043E \u043A\u043E\u043B\u044C\u0446\u0430","\u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D",1.4))}v.s<x.s-60&&Vm(v),v.flash=et(0,v.flash-n*1.3),v.l.material.color.setScalar(1+v.flash*4)}if(!o){x.spawnT-=n;let v=x.mode==="hangar"?0:r?3:gt(x.sector,6);x.spawnT<=0&&!x.boss&&(x.sector>1||x.passed>0||r)&&Zn.filter(U=>U.on).length<v&&(od(),x.spawnT=r?1.5:et(1.4,4.5-x.sector*.4))}for(let v of Zn)if(v.on){if(v.life+=n,v.life>22&&(v.want+=130*n),v.s=Wn(v.s,x.s+v.want,1.1,n)+x.v*n*1,v.s=gt(v.s,x.s+900),v.life>22&&v.s>x.s+700){v.on=v.m.visible=!1;continue}let U=v.x,W=v.y;v.x=v.bx+Je(v.life*v.w+v.ph)*v.ax,v.y=v.by+Je(v.life*v.w*1.37+v.ph)*v.ay;let H=(v.x-U)/n,K=(v.y-W)/n;if(v.life<=n*1.5)continue;Vi(v,v.m.position),v.m.rotation.set(Tt(K*.02,-.5,.5),Tt(-H*.02,-.6,.6),Tt(-H*.05,-1.1,1.1)),v.cd-=n,v.cd<=0&&v.life<22&&v.s<x.s+300&&(v.cd=Z(1.8,3.6)/(1+x.sector*.08),ko(v.m.position,v.s,0),v.ace&&ko(v.m.position,v.s,5)),x.mode==="play"&&v.s<x.s+6&&on(v.x-x.ox,v.y-x.oy)<6&&(ad(v),Jr(30))}if(x.boss){let v=x.boss,U=v.hp<v.max*.4?.7:1;v.life+=n,v.s=Wn(v.s,x.s+125,.8,n)+x.v*n,v.x=Je(v.life*.33)*24,v.y=10+Je(v.life*.47)*12,v.type===2&&(v.x*=.5,v.y=Je(v.life*.5)*8),Vi(v,Gi.position),Gi.rotation.set(.1,jt(v.life*.33)*-.14,jt(v.life*.33)*-.1),v.cd-=n;let W=v.s<x.s+320;if(v.type===0&&v.cd<=0&&W){v.n++;for(let[H,K]of[[-12,0],[12,0],[0,8]])De.copy(Gi.position),De.x+=H,De.y+=K,ko(De,v.s,v.n%3?7:0);v.cd=(v.n%4?.75:2.4)*U}if(v.type===1&&v.cd<=0&&W){v.n++;for(let H of[-16,16])De.copy(Gi.position),De.x+=H,ko(De,v.s,3);if(v.cd=1.5*U,v.n%3===1&&Zn.filter(H=>H.on).length<4){let H=od();H&&(H.s=v.s-8,H.bx=v.x,H.by=v.y,H.want=Z(80,120),tt("boost",.35,1.5))}}if(v.type===2){let H=v.life%7;if(v.open=H>2.6,er[2].sp.rotation.z+=n*(v.open?.5:2.2),Oc.scale.setScalar(Wn(Oc.scale.x,v.open?1:.55,8,n)),Oc.material.color.setRGB(...v.open?[7,2,5]:[.25,.25,.35]),v.cd<=0&&W){v.n++;let K=v.n%2;for(let B=0;B<(K?6:1);B++){let ie=B/6*It*2+v.n*.4;De.copy(Gi.position),De.x+=jt(ie)*17,De.y+=Je(ie)*17,ko(De,v.s,0,K?jt(ie)*11:0,K?Je(ie)*11:0)}v.cd=(v.open?1.3:.8)*U}V("bossN").textContent=le(v.open?"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E":"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u043E")}V("bossI").style.transform=`scaleX(${et(0,v.hp/v.max)})`}let C=null,E=1e9,S=[...Zn.filter(v=>v.on&&v.life>.3&&v.s<x.s+420)];x.boss&&x.boss.s<x.s+420&&(x.boss.type!==2||x.boss.open)&&S.push(x.boss);let D=(v,U)=>{if(Vi(v,De).project(Fe),De.z>1)return;let W=on(De.x*gt(Fe.aspect,1),De.y-.12)+U-(v===x.target?.12:0);W<E&&Kt(De.x)<1&&Kt(De.y)<1&&(E=W,C=v)};if(S.forEach(v=>D(v,0)),C||Fn.forEach(v=>{v.on&&v.s>x.s+25&&v.s<x.s+330&&D(v,on(v.x-x.ox,v.y-x.oy)*.02)}),C!==x.target&&(x.target=C,x.lockT=0),C){let v=x.lockT;x.lockT=gt(1,x.lockT+n*2.4),v<1&&x.lockT>=1&&C.life&&tt("lock",.3)}if(Jy(n,s,o),Ky(n,e),x.cd-=n,x.shotT+=n,x.heat=et(0,x.heat-(x.hot?20*(1+(x.daily?0:ne.up.cool)*.08):x.shotT>.25?46:20)*n),x.hot&&x.heat<=20&&(x.hot=!1,tt("cool",.8)),$t.fire&&x.cd<=0&&wt.visible&&!x.hot){x.shotT=0,!x.triple&&!x.hur&&(x.heat+=zt.heat),x.heat>=100&&(x.heat=100,x.hot=!0,s&&(Ks("\u041F\u0443\u0448\u043A\u0438 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u043B\u0438\u0441\u044C","",!0),tt("hot",1),navigator.vibrate&&navigator.vibrate(40))),x.cd=x.hur>0?.065:.13;let v=Fc.guns[x.gi=(x.gi+1)%Fc.guns.length];De.set(...v).applyMatrix4(wt.matrixWorld);let U=x.target,W=430;if(U&&x.lockT>=1?Xm(U):Nn.set(m*(W+x.v)+x.vx*.6,f*(W+x.v)+x.vy*.6,-(W+x.v)).add(Mn.set(x.ox*-.1,6,0)),nl(jr,De,Nn,1.3),x.triple>0)for(let H of[-1,1])Mn.copy(De),Mn.x+=H*2.4,Mn.y+=.9,nl(jr,Mn,Nn,1.3);qn(De,-x.v,2),xs(De.x,De.y,De.z,0,0,-x.v,.07,2.6,1,1.2,3.4,5),tt("las"+(St()*3|0),.42,.94+St()*.1,De.x<u?-.2:.2)}let k=0;jr.forEach((v,U)=>{if(v.on){if(v.t){let B=v.t,ie=-v.p.z;if(B.on||B===x.boss){let ue=B.s-ie;if(ue>6){let _e=ue/330,ke=Fn.includes(B)?B.s:B.s+x.v*_e;Nn.set(Xt(ke)+B.x,tn(ke)+B.y,-ke).sub(v.p).divideScalar(et(_e,.06)),v.v.lerp(Nn,1-Ho(-7*n))}}for(let ue=0;ue<3;ue++){let _e=Z();xs(v.p.x-v.v.x*n*_e,v.p.y-v.v.y*n*_e,v.p.z-v.v.z*n*_e,Z(-1,1),Z(-1,1),-x.v*.9,Z(.2,.5),Z(.7,1.3),1,3.4,1.5,.5)}}v.p.addScaledVector(v.v,n),v.life-=n,v.life<=0&&(v.on=!1);let W=-v.p.z,H=4+430*n*.55,K=(B,ie)=>Kt(B.s-W)<H+ie*.4&&on(Xt(B.s)+B.x-v.p.x,tn(B.s)+B.y-v.p.y)<ie;for(let B of Zn)v.on&&B.on&&K(B,B.r)&&(v.on=!1,B.hp-=zt.dmg*v.dmg,qn(v.p,-x.v,16,5,2.4,.8),v.t&&ro(v.p,1.5,-x.v),B.hp<=0?ad(B):tt("tick",.6));if(v.on&&x.boss&&Kt(x.boss.s-W)<26&&on(x.boss.x+Xt(W)-v.p.x,x.boss.y+tn(W)-v.p.y)<14){v.on=!1;let B=x.boss.type!==2||x.boss.open;B&&(x.boss.hp-=zt.dmg*v.dmg),qn(v.p,-x.v,B?12:4),tt("tick",.6,B?.8:1.6),x.boss.hp<=0&&Zm()}if(v.on){for(let B of Fn)if(B.on&&K(B,B.r+1.2)){v.on=!1,qn(v.p,0,8,3,2,1),(B.hp-=zt.dmg*v.dmg)<=0&&cd(B);break}}}v.on&&v.t&&k<24?(Zh(Hh,v,k++),Vh.setMatrixAt(U,Zs)):Zh(Vh,v,U)}),Vh.instanceMatrix.needsUpdate=!0,Hh.count=k,Hh.instanceMatrix.needsUpdate=!0,oa.forEach((v,U)=>{v.on&&(v.p.addScaledVector(v.v,n),v.life-=n,v.life<=0||-v.p.z<x.s-25?v.on=!1:Kt(-v.p.z-x.s)<3+130*n&&on(v.p.x-u,v.p.y-h)<3.6&&(v.on=!1,r||(qn(wt.position,-x.v,20,5,1,.5),Jr(12)))),Zh(im,v,U)}),im.instanceMatrix.needsUpdate=!0,o&&(x.deadT-=n,x.deadT<=0&&Jm()),Yi&&(Yi.gain.setTargetAtTime(s?.2+(x.boosting||x.dash>0?.28:0):0,ft.currentTime,.12),ps.playbackRate.setTargetAtTime(.62+x.v/230,ft.currentTime,.15)),dl()}var Ym=new L(0,0,1);function Zh(n,e,t){if(!e.on){n.setMatrixAt(t,Zs);return}Ee.position.copy(e.p),De.copy(e.v),De.z+=x.v,Ee.quaternion.setFromUnitVectors(Ym,De.normalize()),Ee.scale.setScalar(1),Ee.updateMatrix(),n.setMatrixAt(t,Ee.matrix)}function ko(n,e,t,i=0,s=0){let r=et(.4,(e-x.s)/125),o=x.s+x.v*r;Nn.set(Xt(o)+x.ox+x.vx*.25+i+Z(-t,t)-n.x,tn(o)+x.oy+x.vy*.25+s+Z(-t,t)-n.y,-o-n.z).divideScalar(r),nl(oa,n,Nn,r+.4),e<x.s+260&&tt("foe",...Nd(n,.4))}var sM={2:"\u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438",3:"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u043B\u0435\u0442\u044F\u0442 \u043D\u0430\u043F\u0435\u0440\u0435\u0440\u0435\u0437",4:"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435, \u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0430\u0441\u044B",5:"\u043A\u043E\u043B\u044C\u0446\u0430 \u0442\u0435\u043F\u0435\u0440\u044C \u0434\u0432\u0438\u0433\u0430\u044E\u0442\u0441\u044F",6:"\u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442\u0441\u044F \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u044B\u0435 \u0434\u043E\u0436\u0434\u0438",7:"\u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B \u0433\u0443\u0449\u0435, \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u0431\u044B\u0441\u0442\u0440\u0435\u0435",8:"\u0430\u0441\u043E\u0432 \u0432\u0441\u0451 \u0431\u043E\u043B\u044C\u0448\u0435",9:"\u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436",10:"\u0442\u0443\u043C\u0430\u043D \u0438 \u043C\u043E\u043B\u043D\u0438\u0438"};function Od(){if(x.passed<ta){V("c0").textContent=Zi();return}if(x.boss)return;if(x.sector%3===0&&!x.bossDone){let e=45+x.sector*8,t=(x.sector/3-1)%3,i=er[t];tr.forEach(s=>{s.s0>x.s+200&&(s.on=!1)}),x.boss={type:t,n:0,s:x.s+900,x:0,y:0,hp:e,max:e,r:14,life:0,cd:3},Gi=i.m,Gi.visible=!0,V("boss").hidden=!1,V("bossN").textContent=le(i.name),Js(Zi(),i.name,i.tip,3),tt("boss_in",1);return}if(bi("sector"),x.sector++,x.sector>ne.ms){ne.ms=x.sector,$i();let e=qt.find(t=>t.need===x.sector);e&&!ne.own.includes(e.id)&&(Ks("\u0414\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C",e.name),tt("buy",.8))}x.passed=0,x.bossDone=!1,x.hp=gt(zt.hp,x.hp+25);let n=(x.sector-1)%3===0;Js(Zi(),n?rl[na()].name:le("\u0421\u0435\u043A\u0442\u043E\u0440 {0}",x.sector),sM[x.sector]||"\u0432\u0441\u0451 \u0441\u0440\u0430\u0437\u0443 \u0438 \u0435\u0449\u0451 \u0431\u044B\u0441\u0442\u0440\u0435\u0435",3.4),tt("sector",.8)}function Zm(){for(let n=0;n<6;n++)De.copy(Gi.position),De.x+=Z(-14,14),De.y+=Z(-5,8),De.z+=Z(-22,22),ro(De.clone(),9,-x.v*.9,1);x.stop=1.1,x.boss=null,Gi.visible=!1,V("boss").hidden=!0,x.bossDone=!0,x.shake=1,tt("exb",1),bi("boss",4),x.cry+=30,Ks("\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B","+30"),Od()}var rM=["menu","pause","over","sett","hangar","recs"],li=(n,e)=>{rM.forEach(t=>V(t).hidden=t!==n),V("hud").hidden=!e};function Bd(n){V("sc").hidden=V("sp").querySelectorAll(".lab,.bar").hidden=!n,document.querySelectorAll("#sp .lab,#sp .bar").forEach(e=>e.hidden=!n),document.body.classList.toggle("pc",!(nn||il)),document.querySelectorAll(".touch").forEach(e=>e.hidden=!n||!(nn||il))}var il=!1;addEventListener("touchstart",()=>{il||(il=!0,x.mode==="play"&&Bd(!0))},{passive:!0});function ua(n){aa(),x.daily=n===!0?ca():"",fl(),x.goals=Qy(),V("specN").textContent=le(Ms().sp[0]),x.mode="play",x.bossDone=!1,li("",!0),Bd(!0),V("boss").hidden=!0,ao.fire=ao.boost=!1,oo=0,Js(Zi(),x.daily?"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F":"\u041F\u043E\u0435\u0445\u0430\u043B\u0438",x.daily?"\u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435":le("\u043F\u0440\u043E\u043B\u0435\u0442\u0438 {0} \u043A\u043E\u043B\u0435\u0446 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0430\u0445\u0430",ta)),bs.style.cursor="none"}function ha(){x.daily="",fl(),x.goals=[],x.mode="menu",li("menu",!1),V("best").textContent=ci?le("\u0420\u0435\u043A\u043E\u0440\u0434: {0}",Et(ci)):le("\u041B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B, \u0441\u0431\u0438\u0432\u0430\u0439 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0441\u0442\u0430\u0432\u044C \u0440\u0435\u043A\u043E\u0440\u0434\u044B."),V("crM").textContent=Et(ne.cr),V("dayI").textContent=Ji()?Et(Ji()):le("+50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432"),bs.style.cursor=""}function pl(){x.mode==="play"&&(x.mode="pause",li("pause",!1),bs.style.cursor="",Yi&&Yi.gain.setTargetAtTime(0,ft.currentTime,.05),dl())}function $m(){x.mode="play",li("",!0),Bd(!0),bs.style.cursor="none",kc=0}function $s(n,e){n.replaceChildren(...e.map(t=>{let i=document.createElement("div");return t.forEach(s=>{let r=document.createElement("span");r.textContent=io(s),i.append(r)}),i}))}function Jm(){x.mode="over";let n=x.daily,e=x.score,t=n?Ji():ci,i=e>t;ne.lastD=Date.now();let s=0,r=0;n?(ne.day.d!==n&&(ne.day={d:n,p:0,n:0},s=50),ne.day.n++,e>ne.day.p&&(ne.day.p=e,ne.day.s=x.sector),ne.riv=ne.riv.filter(l=>!l.d||l.d===n)):(i&&(ci=e,Kh()),e>0&&(ne.top.push({p:e,s:x.sector,k:Ms().name,d:ne.lastD}),ne.top.sort((l,u)=>u.p-l.p),ne.top=ne.top.slice(0,10)),r=ne.top.findIndex(l=>l.d===ne.lastD)+1),x.cry+=s,ne.cr+=x.cry,$i(),Yo={d:n||0,p:e,s:x.sector},oM(Yo);let o=_m(e),a=fd.find(l=>e<l[0]),c=ne.riv.filter(l=>l.d===(n||0)&&l.p>=e).sort((l,u)=>l.p-u.p)[0];V("ovT").textContent=i?le(n?"\u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F!":"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!"):n?le("\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F"):r?le("{0}-\u0435 \u043C\u0435\u0441\u0442\u043E \u0432 \u0442\u0432\u043E\u0451\u043C \u0442\u043E\u043F\u0435",r):le("\u041A\u043E\u0440\u0430\u0431\u043B\u044C \u0441\u0431\u0438\u0442"),V("ovS").textContent=Et(e),V("ovP").textContent=(i?t?le("\u041B\u0443\u0447\u0448\u0435 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E \u043D\u0430 {0}.",Et(e-t)):le("\u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442."):le("\u0414\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u043B\u043E {0}.",Et(t-e+1)))+(c?le(" \u0412\u043F\u0435\u0440\u0435\u0434\u0438 {0}: {1}.",c.n,Et(c.p)):"")+(s?le(" \u0417\u0430 \u043F\u0435\u0440\u0432\u043E\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0441\u0435\u0433\u043E\u0434\u043D\u044F +50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432."):""),V("ovM2").textContent=(o?le("\u041C\u0435\u0434\u0430\u043B\u044C: {0}. ",le(o[1])):"")+(a?le("\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0438 \xAB{0}\xBB: {1}.",le(a[1]),Et(a[0]-e)):""),V("ovM2").style.color=o?o[2]:"",$s(V("ovR"),[...Object.keys($o).filter(l=>x.tally[l]).map(l=>[$o[l][0],"\xD7 "+x.tally[l].n,Et(x.tally[l].p)])]),V("ovC").textContent=le("\u0421\u0435\u043A\u0442\u043E\u0440 {0}. \u041B\u0443\u0447\u0448\u0438\u0439 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \xD7{1}. \u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432: +{2}, \u0432\u0441\u0435\u0433\u043E {3}.",x.sector,x.maxM,x.cry,Et(ne.cr)),li("over",!1),bs.style.cursor=""}var Yo=null,Km=n=>{let e=7;for(let t of n)e=Math.imul(e,31)+t.charCodeAt(0)|0;return(e>>>0).toString(36)};function jm(n){let e=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([n.d,n.p,n.s,(ne.name||le("\u041F\u0438\u043B\u043E\u0442")).slice(0,16)])))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");return"KOLCA."+e+"."+Km(e)}function Qm(n){try{let e=n.match(/KOLCA\.([\w-]+)\.(\w+)/);if(!e||Km(e[1])!==e[2])return null;let[t,i,s,r]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(e[1].replace(/-/g,"+").replace(/_/g,"/")),o=>o.charCodeAt(0))));return i>0&&i<1e9&&typeof r=="string"&&(t===0||/^\d{4}-\d\d-\d\d$/.test(t))?{d:t,p:Vt(i),s:+s||1,n:r.slice(0,16)||le("\u041F\u0438\u043B\u043E\u0442")}:null}catch{return null}}async function e0(n,e){let t=V("codeOut"),i=jm(n);t.value=i,t.hidden=!1;let s=!1;try{await navigator.clipboard.writeText(i),s=!0}catch{t.focus(),t.select();try{s=document.execCommand("copy")}catch{}}e.textContent=le(s?"\u041A\u043E\u0434 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D. \u041E\u0442\u043F\u0440\u0430\u0432\u044C \u0435\u0433\u043E \u0434\u0440\u0443\u0433\u0443.":"\u0412\u044B\u0434\u0435\u043B\u0438 \u043A\u043E\u0434 \u0438 \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0435\u0433\u043E.")}var ia=(window.RECORDS_URL||"").replace(/\/$/,"");function oM(n){ia&&n.p>0&&ne.name&&fetch(ia+"/score",{method:"POST",body:JSON.stringify({id:ne.id,n:ne.name,d:n.d||"all",p:n.p,s:n.s})}).catch(()=>{})}async function aM(n,e){$s(e,[["\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u2026"]]);try{let t=await(await fetch(ia+"/top?d="+(n||"all"))).json();$s(e,t.length?t.map((i,s)=>[s+1+". "+i.n,le("\u0441\u0435\u043A\u0442\u043E\u0440 {0}",i.s),Et(i.p)]):[["\u041F\u043E\u043A\u0430 \u043D\u0438\u043A\u043E\u0433\u043E. \u0411\u0443\u0434\u044C \u043F\u0435\u0440\u0432\u044B\u043C."]])}catch{$s(e,[["\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C."]])}}var ae={scene:null,yaw:-.75,vy:.12,drop:0,idle:0,tab:0,pv:null},$h=(...n)=>new L(...n);function cM(){let n=ae.scene=new ls,[e,t]=Yp(),i=new Ce(e,al(_d,.06,.7,{roughness:.62,metalness:.35},.38));n.add(i,new Ce(t,Rn())),i.receiveShadow=i.castShadow=!0;let s=new ls;s.add(new Ce(new gn(44,15,50),new hn({color:2369324,side:un})));for(let g of[-11,0,11])for(let p of[-12,0,12]){let d=new Ce(new gn(6,.2,2),new hn({color:new ve(7,6.2,5)}));d.position.set(g,7,p),s.add(d)}{let g=new Ce(new gn(26,11,.2),new hn({color:new ve(.9,1.1,1.5)}));g.position.z=-24,s.add(g)}let r=new Ns(bn);n.environment=r.fromScene(s,.03).texture,n.environmentIntensity=.75;let o=new Ce(co.geometry,Sd);o.frustumCulled=!1,o.renderOrder=-10;let a=new Ht;a.add(Tm.clone(),Ed.clone()),a.position.set(1e3,900,-5200),n.add(o,a),ae.sky=o;for(let g=0;g<2;g++){let[p,d]=Oh(0),y=new Ht;y.add(new Ce(p,new xi({vertexColors:!0,roughness:.8,emissive:2765888,emissiveIntensity:.7})),new Ce(d,Rn())),y.scale.setScalar(g?34:60),y.position.set(g?60:-70,g?46:22,g?-300:-240),y.rotation.y=g?1.1:-1.9,n.add(y)}let c=new Mc(16770756,950,60,.75,.6,1.8);c.position.set(9,14,10),c.target.position.set(0,2,0),js&&(c.castShadow=!0,c.shadow.mapSize.set(Ko,Ko),c.shadow.bias=-4e-4,c.shadow.normalBias=.07,c.shadow.camera.near=4,c.shadow.camera.far=45);let l=new Hr(8830207,2.6);l.position.set(-6,9,-22),n.add(c,c.target,l,new Do(13621478,3812384,.5));for(let[g,p,d,y,b]of[[-15,9,6,16756848,260],[15,9,-10,16756848,220],[0,4,16,12375295,130]]){let M=new Bs(y,b,40,1.8);M.position.set(g,p,d),n.add(M)}let u=ae.turn=new Ht;u.position.y=2.62,ae.h=new Ce(Mi.geometry,_s),ae.g=new Ce(Mi.geometry,Rn()),ae.w=new Ce(Mi.geometry,Zc),ae.w.renderOrder=3,ae.g.material.color.setScalar(.4),ae.h.castShadow=ae.h.receiveShadow=!0,u.add(ae.h,ae.g,ae.w),n.add(u);let h=new xi({vertexColors:!0,roughness:.82,metalness:0}),m=new xi({vertexColors:!0,roughness:.55,metalness:0}),f=new xi({vertexColors:!0,roughness:.08,metalness:.8,envMapIntensity:2.5}),_=(g,p,d,y,b)=>{let M=Fp(g),I=new Ht,A=new Ce(M.head,m),R=new Ce(M.body,h);return R.castShadow=R.receiveShadow=A.castShadow=A.receiveShadow=!0,A.position.set(...M.neck),A.rotation.x=-M.lean,I.add(R,A),M.extra&&I.add(new Ce(M.extra,g.pose==="helmet"?f:Rn())),I.position.set(p,d,y),I.rotation.y=b,I.scale.setScalar(1.3),n.add(I),{m:I,h:A,y:d,tilt:A.rotation.x,look:g.look||.5}};ae.men=[_({pose:"helmet",suit:12866847,trim:2303532,skin:14263166,hair:3810839,eye:4156282,boot:1841948,beard:0,vest:1,seed:3},5.3,.56,7.2,It-.5),_({pose:"tablet",suit:3100523,trim:14714410,skin:15120278,hair:8016432,eye:4877114,boot:3812126,hat:"cap",hatc:14714410,ears:0,vest:1,seed:8},11,0,-2.2,It+1.1),_({pose:"kneel",suit:5001544,trim:14201372,skin:11565653,hair:1380623,eye:2890768,boot:2761504,hat:"hard",hatc:15251484,gog:1,beard:.5,vest:1,seed:5,look:.06},3.75,.56,3.2,.95),_({pose:"hips",suit:4609114,trim:14278112,skin:9067068,hair:1051658,eye:2364940,boot:2499103,hat:"hard",hatc:15790056,ears:12728854,vest:1,seed:12},12.6,0,6.4,It+.75)],ae.arc=new Bs(10473727,0,9,1.6);{let g=ae.men[2].m;g.updateMatrixWorld(),ae.tip=$h(.01,.86,-.745).applyMatrix4(g.matrixWorld)}ae.arc.position.copy(ae.tip),n.add(ae.arc);{let p=new ht;p.setAttribute("position",new Ut(new Float32Array(180),3)),ae.sp=new Nr(p,new Po({size:.05,color:new ve(9,4.6,1.6),transparent:!0,blending:Hn,depthWrite:!1})),ae.sp.frustumCulled=!1,ae.sv=Array.from({length:60},()=>({l:0,p:$h(0,-9,0),v:$h(0,0,0)})),n.add(ae.sp)}ae.side=[-1,1].map(g=>{let p=new Ht;return p.add(new Ce(Mi.geometry,_s),new Ce(Mi.geometry,Rn()),new Ce(Mi.geometry,Zc)),p.children[0].castShadow=p.children[0].receiveShadow=!0,p.children[1].material.color.setScalar(.35),p.position.set(g*15.2,1.7,-14.5),p.rotation.y=g*-.55+It,p.scale.setScalar(.72),n.add(p),p})}var lM=new Wt({transparent:!0,depthWrite:!1,blending:Hn,uniforms:{t:an.time},vertexShader:"varying vec3 n,v,w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 m=viewMatrix*q;n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 n,v,w;uniform float t;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float s=.55+.45*sin(w.y*46.-t*5.),b=smoothstep(.93,1.,sin(w.y*1.6-t*1.7));gl_FragColor=vec4(vec3(.1,.5,1.)*(pow(f,2.)*1.2+.02)*s*(.92+.08*sin(t*37.))+vec3(.25,.7,1.)*b*.1,1.);}"}),pm=(n,e,t,i)=>{n.material=i?_s:lM,n.castShadow=i,e.visible=t.visible=i};function uM(){pm(ae.h,ae.g,ae.w,ne.own.includes(qt[$n].id)),ae.side.forEach((t,i)=>pm(...t.children,ne.own.includes(qt[($n+(i?1:qt.length-1))%qt.length].id)));let n=qt[$n],e=nd(n,ae.pv??(ne.paint[n.id]||0));ae.h.geometry=e.hull,ae.g.geometry=e.glow,ae.w.geometry=e.glass,ae.side.forEach((t,i)=>{let s=nd(qt[($n+(i?1:qt.length-1))%qt.length]);t.children[0].geometry=s.hull,t.children[1].geometry=s.glow,t.children[2].geometry=s.glass})}function hM(n){an.time.value+=n;let e=an.time.value,t=Fe.aspect<1;ae.idle+=n,ae.drag||(ae.yaw+=ae.vy*n,ae.vy=Wn(ae.vy,ae.idle>2.5?.22:0,1.6,n)),ae.drop=Wn(ae.drop,0,5,n),ae.turn.rotation.y=ae.yaw+It+ae.drop*.25,ae.turn.position.y=2.62+ae.drop,ae.men.forEach((i,s)=>{let r=Je(e*1.5+s*1.7);i.m.position.y=i.y,i.m.scale.set(1.3+r*.003,1.3+r*.002,1.3+r*.006),i.h.rotation.y=Wn(i.h.rotation.y,Je(e*.31+s*2.1)>.1?Je(e*.43+s*5)*i.look:0,2.2,n),i.h.rotation.x=i.tilt+Je(e*.7+s)*.04+(s===1?-.28:0)});{let i=Je(e*.9)>-.2;ae.arc.intensity=i?6*(.5+St()*.9):0,ae.men[2].m.children[2].visible=i&&St()>.15;let s=ae.sp.geometry.attributes.position,r=i?2:0;ae.sv.forEach((o,a)=>{o.l-=n,o.l<=0&&r-- >0&&(o.l=.25+St()*.5,o.p.copy(ae.tip),o.v.set((St()-.5)*2.4,St()*2.2,(St()-.5)*2.4)),o.l>0?(o.v.y-=9*n,o.p.addScaledVector(o.v,n),o.p.y<.6&&o.v.y<0&&(o.v.y*=-.4,o.p.y=.6),s.setXYZ(a,o.p.x,o.p.y,o.p.z)):s.setXYZ(a,0,-50,0)}),s.needsUpdate=!0}Fe.position.set(t?0:1.5+Je(e*.17)*.8,t?8.6:6.6+Je(e*.23)*.3,t?21.5:18.5),Fe.up.set(0,1,0),De.set(t?0:-4.6,t?-1.6:3,0),Fe.lookAt(De),Fe.fov=t?62:50,window.__cam&&window.__cam(Fe,ae),Fe.updateProjectionMatrix(),Fe.updateMatrixWorld(),ae.sky.position.copy(Fe.position),ol.value=0,dl(),Yi&&Yi.gain.setTargetAtTime(0,ft.currentTime,.1)}{let n=0,e=V("hangar");e.addEventListener("pointerdown",t=>{t.target.closest("button,.bot")||(ae.drag=!0,n=t.clientX,e.setPointerCapture(t.pointerId))}),e.addEventListener("pointermove",t=>{if(!ae.drag)return;let i=(t.clientX-n)*.009;n=t.clientX,ae.yaw+=i,ae.vy=i*30,ae.idle=0});for(let t of["pointerup","pointercancel"])e.addEventListener(t,()=>{ae.drag=!1,ae.idle=0})}var $n=0;function t0(){aa(),x.daily="",fl(),ae.scene||cM(),x.mode="hangar";for(let n of md)ai[n].value.set(...rl[0][n]);$n=et(0,qt.findIndex(n=>n.id===ne.ship)),ae.pv=null,ae.drop=3,ea=!0,li("hangar",!1),ys(),bs.style.cursor="",dl()}function ys(){let n=qt[$n],e=ne.own.includes(n.id),t=ne.ship===n.id,i=(m,f,_)=>{let g=document.createElement(m);return f!==void 0&&(g.textContent=io(f)),_&&(g.className=_),g};uM(),V("crH").textContent=Et(ne.cr),V("hN").textContent=le(n.name),V("hC").textContent=le("{0} \u0438\u0437 {1}",$n+1,qt.length),V("hA").textContent=le(n.about),V("hSp").textContent=le(n.sp[0])+": "+le(n.sp[1]),["gt0","gt1","gt2"].forEach((m,f)=>V(m).setAttribute("aria-pressed",ae.tab===f)),V("gp0").hidden=ae.tab!==0,V("ups").hidden=ae.tab!==1,V("gp2").hidden=ae.tab!==2,V("hS").replaceChildren(...[["\u0429\u0438\u0442",n.hp/180],["\u0423\u0440\u043E\u043D",n.dmg/1.9],["\u041C\u0430\u043D\u0451\u0432\u0440",n.turn/1.45],["\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C",(n.v-.7)/.5],["\u0424\u043E\u0440\u0441\u0430\u0436",n.en/1.6],["\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0435 \u043F\u0443\u0448\u043A\u0438",.8/n.heat]].map(([m,f])=>{let _=i("div"),g=i("div",void 0,"bar"),p=i("i");return p.style.width=f*100+"%",g.append(p),_.append(i("span",m),g),_}));let s=V("hB"),r=bm(n),o=ne.cr>=n.price;s.textContent=t?le("\u0412\u044B\u0431\u0440\u0430\u043D"):e?le("\u0412\u044B\u0431\u0440\u0430\u0442\u044C"):le("\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 {0}",Et(n.price)),s.disabled=t||!e&&!(r&&o),V("hGo").disabled=!e,V("hGo").textContent=le(e?"\u041B\u0435\u0442\u0435\u0442\u044C":"\u0417\u0430\u043A\u0440\u044B\u0442"),V("hL2").hidden=e,e||V("hL2").replaceChildren(...[[r,by[n.need],le("\u0441\u0435\u043A\u0442\u043E\u0440 {0} \u0438\u0437 {1}",gt(ne.ms,n.need),n.need)],[o,"\u041D\u0430\u043A\u043E\u043F\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B",le("{0} \u0438\u0437 {1}",Et(gt(ne.cr,n.price)),Et(n.price))]].map(([m,f,_])=>{let g=i("div",void 0,m?"ok":"");return g.append(i("b",m?"\u2713":"\u2022"),i("span",f),i("em",_)),g})),V("hN").classList.toggle("lk",!e),V("ups").replaceChildren(...My.map(([m,f,_])=>{let g=ne.up[m],p=i("button",void 0,"opt up"),d=i("span",f),y=i("i",void 0,"pips");p.id="u-"+m;for(let b=0;b<Cc;b++)y.append(i("u",void 0,b<g?"on":""));return d.append(i("small",_),y),p.append(d,i("em",g>=Cc?"\u041C\u0430\u043A\u0441.":zh(g))),p.disabled=g>=Cc||ne.cr<zh(g),p.onclick=()=>{let b=zh(ne.up[m]);if(ne.up[m]>=Cc||ne.cr<b)return;let M=jh(ne.up[m]);ne.cr-=b,ne.up[m]++,$i(),tt("buy",.9),jh(ne.up[m])!==M&&(ae.drop=.8),ys()},p}));let a=ne.paint[n.id]||0,c=ae.pv??a;V("pnt").replaceChildren(...Zo.map(([m,f,_,g],p)=>{let d=i("button",void 0,"sw"),y=b=>"#"+new ve(b).getHexString();return d.id="p-"+p,d.style.background=`linear-gradient(135deg,${y(p?f:n.W)} 58%,${y(p?_:n.O)} 58%)`,d.setAttribute("aria-label",le(m)),d.setAttribute("aria-pressed",c===p),d.onclick=()=>{ae.pv=p,e&&ne.pown.includes(p)&&(ne.paint[n.id]=p,$i()),ys()},d}));let l=Zo[c],u=ne.pown.includes(c),h=V("pB");V("pN").textContent=le(l[0]),h.hidden=u&&(a===c||!e),h.textContent=e?le(ne.cr>=l[3]?"\u041A\u0443\u043F\u0438\u0442\u044C \u043A\u0440\u0430\u0441\u043A\u0443 \u0437\u0430 {0}":"\u041D\u0443\u0436\u043D\u043E {0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432",l[3]):le("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u0443\u043F\u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C"),h.disabled=!e||ne.cr<l[3]}V("pB").onclick=()=>{let n=ae.pv,e=Zo[n];!e||ne.pown.includes(n)||ne.cr<e[3]||(ne.cr-=e[3],ne.pown.push(n),ne.paint[qt[$n].id]=n,$i(),tt("buy",.9),ys())};[0,1,2].forEach(n=>V("gt"+n).onclick=()=>{ae.tab=n,ys()});V("hB").onclick=()=>{let n=qt[$n];if(!ne.own.includes(n.id)){if(ne.cr<n.price||!bm(n))return;ne.cr-=n.price,ne.own.push(n.id),tt("buy",1),ae.drop=1.2}ne.ship=n.id,$i(),ys()};var sl=n=>{$n=($n+n+qt.length)%qt.length,ae.pv=null,ae.drop=4,ys()};V("hL").onclick=()=>sl(-1);V("hR").onclick=()=>sl(1);addEventListener("keydown",n=>{x.mode==="hangar"&&(n.code==="ArrowLeft"&&sl(-1),n.code==="ArrowRight"&&sl(1))});addEventListener("click",n=>{n.target.closest("button")&&(aa(),tt("ui",.5))});var oi=0;function da(){let n=oi?ca():0,e=oi?Ji()?[{p:Ji(),me:1}]:[]:ne.top.map(s=>({...s,me:1})),t=ne.riv.filter(s=>s.d===n),i=[...e,...t].sort((s,r)=>r.p-s.p);V("tab0").setAttribute("aria-pressed",!oi),V("tab1").setAttribute("aria-pressed",!!oi),V("codeOut").hidden=!0,V("codeN").textContent="",V("nameI").value=ne.name,V("tabN").textContent=oi?le("\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043E\u0434\u0438\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C \xAB\u0421\u0442\u0440\u0438\u0436\xBB \u0431\u0435\u0437 \u043F\u0440\u043E\u043A\u0430\u0447\u043A\u0438. \u041D\u043E\u0432\u0430\u044F \u0431\u0443\u0434\u0435\u0442 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443."):"",$s(V("recT"),i.length?i.map((s,r)=>[r+1+". "+(s.me?t.length?le("\u0422\u044B"):Et(s.p):s.n),s.me?s.s?le("\u0441\u0435\u043A\u0442\u043E\u0440 {0}, {1}",s.s,le(s.k)):oi?le("\u043F\u043E\u043F\u044B\u0442\u043E\u043A: {0}",ne.day.n):"\u0438\u0437 \u043F\u0440\u043E\u0448\u043B\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438":le("\u0441\u0435\u043A\u0442\u043E\u0440 {0}",s.s),t.length?Et(s.p):(_m(s.p)||[0,""])[1]]):[["\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E. \u0421\u043B\u0435\u0442\u0430\u0439 \u0445\u043E\u0442\u044F \u0431\u044B \u0440\u0430\u0437."]]),V("codeB").disabled=!e.length,V("netW").hidden=!ia,ia&&aM(n,V("netT")),$s(V("recP"),Object.values($o).map(([s,r])=>[s,Et(r)])),$s(V("recM"),fd.map(([s,r])=>[r,Et(s)])),li("recs",!1)}var n0="menu";function ml(){if(x.mode==="play")pl();else if(!V("sett").hidden)i0();else if(!V("recs").hidden)li("menu",!1);else if(x.mode==="pause")$m();else if(x.mode==="over"||x.mode==="hangar")ha();else return!1;return!0}window.gameBack=ml;window.gamePause=pl;var dM=[["q","\u0413\u0440\u0430\u0444\u0438\u043A\u0430"],["sound","\u0417\u0432\u0443\u043A"],["music","\u041C\u0443\u0437\u044B\u043A\u0430"],["auto","\u0410\u0432\u0442\u043E\u043E\u0433\u043E\u043D\u044C \u043F\u043E \u0446\u0435\u043B\u0438"],["invert","\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u0432\u0432\u0435\u0440\u0445/\u0432\u043D\u0438\u0437"]],mm={auto:"\u0410\u0432\u0442\u043E",low:"\u041D\u0438\u0437\u043A\u0430\u044F",mid:"\u0421\u0440\u0435\u0434\u043D\u044F\u044F",high:"\u0412\u044B\u0441\u043E\u043A\u0430\u044F"};function ld(){V("langs").replaceChildren(...Hs.map(([n,e])=>{let t=document.createElement("button");return t.id="l-"+n,t.lang=n,t.textContent=e,t.setAttribute("aria-pressed",lt.lang===n),t.onclick=()=>{lt.lang=n,Kh(),kd(),ld(),V("l-"+n).focus({focusVisible:!1})},t})),V("opts").replaceChildren(...dM.map(([n,e])=>{let t=document.createElement("button"),i=document.createElement("em");return t.className="opt",t.id="o-"+n,t.append(le(e),i),i.textContent=n==="q"?le(mm[lt.q])+(lt.q!=="low"!==js?le(", \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0438\u0433\u0440\u0443"):""):le(lt[n]?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B"),n!=="q"&&t.setAttribute("aria-pressed",lt[n]),t.onclick=()=>{if(n==="q"){let s=Object.keys(mm);lt.q=s[(s.indexOf(lt.q)+1)%4],Hi=1,Qo()}else lt[n]=!lt[n];n==="sound"&&Ws&&(Ws.gain.value=lt.sound?.95:0),n==="music"&&to&&(to.gain.value=lt.music?.8:0),Kh(),ld(),V("o-"+n).focus({focusVisible:!1})},t}))}var zd=n=>{n0=n,ld(),li("sett",!1)},i0=()=>li(n0,!1);V("play").onclick=()=>ua();V("dayB").onclick=()=>ua(!0);V("again").onclick=()=>ua(!!x.daily);V("resume").onclick=$m;V("pauseB").onclick=ml;V("toMenu").onclick=V("ovM").onclick=ha;V("hangB").onclick=V("ovH").onclick=t0;V("hX").onclick=ha;V("hGo").onclick=()=>{let n=qt[$n];ne.own.includes(n.id)&&(ne.ship=n.id,$i(),ua())};V("recB").onclick=da;V("tab0").onclick=()=>{oi=0,da()};V("tab1").onclick=()=>{oi=1,da()};V("nameI").onchange=n=>{ne.name=n.target.value.trim().slice(0,16),$i()};V("codeB").onclick=()=>e0(oi?{d:ca(),p:Ji(),s:ne.day.s||1}:ne.top[0],V("codeN"));V("ovCode").onclick=()=>{if(Yo){oi=Yo.d?1:0;let n=Yo;da(),e0(n,V("codeN"))}};V("codeA").onclick=()=>{let n=Qm(V("codeI").value),e=V("codeN");if(!n){e.textContent=le("\u041A\u043E\u0434 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442. \u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0435\u0433\u043E \u0446\u0435\u043B\u0438\u043A\u043E\u043C.");return}if(n.d&&n.d!==ca()){e.textContent=le("\u042D\u0442\u043E\u0442 \u0432\u044B\u0437\u043E\u0432 \u0437\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u0434\u0435\u043D\u044C.");return}ne.riv=ne.riv.filter(t=>!(t.n===n.n&&t.d===n.d)),ne.riv.push(n),ne.riv=ne.riv.slice(-30),$i(),oi=n.d?1:0,da(),V("codeI").value="",e.textContent=le("{0}: {1}. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043E\u0431\u043E\u0433\u043D\u0430\u0442\u044C!",n.n,Et(n.p))};V("recX").onclick=()=>li("menu",!1);V("setB").onclick=()=>zd("menu");V("setP").onclick=()=>zd("pause");V("setX").onclick=i0;xm==="win"&&(V("quit").hidden=!1,V("quit").onclick=()=>window.close());var ud=[];{let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),e;for(;e=n.nextNode();){let t=e.nodeValue.trim();/[а-яё]/i.test(t)&&!/SCRIPT|STYLE/.test(e.parentNode.tagName)&&ud.push([e,t])}for(let t of document.querySelectorAll("[aria-label],[placeholder]"))for(let i of["aria-label","placeholder"]){let s=t.getAttribute(i);s&&/[а-яё]/i.test(s)&&ud.push([t,s,i])}}function kd(){Mm(),document.documentElement.lang=lt.lang,document.title=le("\u0421\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430");for(let[n,e,t]of ud)t?n.setAttribute(t,le(e)):n.nodeValue=n.nodeValue.replace(n.nodeValue.trim(),()=>le(e));V("keys").textContent=nn?le("\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0440\u0443\u043B\u0438\u0442\u044C. \u0421\u043F\u0440\u0430\u0432\u0430 \u043E\u0433\u043E\u043D\u044C, \u0444\u043E\u0440\u0441\u0430\u0436 \u0438 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C."):le("\u041C\u044B\u0448\u044C \u0438\u043B\u0438 WASD: \u0440\u0443\u043B\u044C. \u041B\u041A\u041C \u0438\u043B\u0438 \u043F\u0440\u043E\u0431\u0435\u043B: \u043E\u0433\u043E\u043D\u044C. Shift \u0438\u043B\u0438 \u041F\u041A\u041C: \u0444\u043E\u0440\u0441\u0430\u0436. E: \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C. Esc: \u043F\u0430\u0443\u0437\u0430.")+(xm==="win"?le(" F11: \u043E\u043A\u043D\u043E."):""),V("langB").textContent=Hs[Jo][1],hd=-1,V("goal").textContent="",V("best").textContent=ci?le("\u0420\u0435\u043A\u043E\u0440\u0434: {0}",Et(ci)):le("\u041B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B, \u0441\u0431\u0438\u0432\u0430\u0439 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0441\u0442\u0430\u0432\u044C \u0440\u0435\u043A\u043E\u0440\u0434\u044B."),V("dayI").textContent=Ji()?Et(Ji()):le("+50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432"),V("crM").textContent=Et(ne.cr),x.mode==="pause"&&(V("c0").textContent=Zi(),V("c1").textContent=V("c2").textContent="",V("specN").textContent=le(Ms().sp[0]),x.boss&&(V("bossN").textContent=le(er[x.boss.type].name)))}V("langB").onclick=()=>zd("menu");var hd=-1,gm=-1;function fM(){if(V("hud").hidden)return;let n=Math.round(x.v*6);if(n!==gm&&(V("v").textContent=gm=n),V("sp").className=x.boosting?"boost":"",x.score!==hd){V("score").textContent=Et(hd=x.score);let s=x.goals[0];V("goal").textContent=s?s[2]?le("\u0434\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 {0}",Et(s[1]-x.score+1)):le("{0}: \u0435\u0449\u0451 {1}",s[0],Et(s[1]-x.score+1)):x.score?le("\u0442\u044B \u043B\u0438\u0434\u0435\u0440"):"",V("goal").className=s?"":"gold"}let e=Gc();V("mul").textContent="\xD7"+e,V("mulI").style.transform=`scaleX(${e>=vm?1:x.combo%Qh/Qh})`,V("cry").textContent=x.cry;let t=Ms().sp[2];V("specB").style.setProperty("--k",(1-x.spCd/t)*100+"%"),V("specB").classList.toggle("ok",x.spCd<=0);for(let[s,r]of[["bub","pS"],["triple","pT"],["slow","pW"]]){let o=V(r);o.hidden===x[s]>0&&(o.hidden=!(x[s]>0)),x[s]>0&&o.style.setProperty("--w",x[s]/{bub:20,triple:9,slow:6}[s]*100+"%")}V("ht").style.transform=`scaleX(${x.heat/100})`,V("ht").style.background=x.hot?"#ff4b36":x.heat>70?"#ff9a2e":"",V("htL").textContent=le(x.hot?"\u041F\u0443\u0448\u043A\u0438: \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432":"\u041D\u0430\u0433\u0440\u0435\u0432 \u043F\u0443\u0448\u0435\u043A"),V("fireB").classList.toggle("hot",x.hot),V("hp").style.transform=`scaleX(${x.hp/zt.hp})`,V("hp").style.background=x.hp<zt.hp*.3?"#ff4b36":"",V("en").style.transform=`scaleX(${x.en/zt.tank})`,V("hit").style.opacity=x.hurt;let i=V("ret");x.target&&wt.visible?(Vi(x.target,De).project(Fe),i.removeAttribute("hidden"),i.style.transform=`translate(${(De.x*.5+.5)*innerWidth}px,${(.5-De.y*.5)*innerHeight}px)`,i.setAttribute("class",x.lockT>=1?"lock":""),V("arc").style.strokeDashoffset=264*(1-x.lockT)):i.setAttribute("hidden","")}var kc=0,Dc=0,Jh=0,Uc=0;function Hc(n){if(requestAnimationFrame(Hc),window.__test)return;let e=kc?(n-kc)/1e3:1/60;kc=n;let t=Tt(e,.001,.05);if(!(x.mode==="pause"||x.mode==="over")&&(Hd(t),lt.q==="auto"&&e<.3&&(Dc+=e,Jh++,Dc>1.5))){let i=Jh/Dc;Dc=Jh=0,Uc>0?Uc--:i<48&&Hi>.5?(Hi=et(.5,Hi*(i<32?.78:.88)),Uc=1,Qo()):i>57&&Hi<1&&!Hc.up&&(Hi=gt(1,Hi*1.08),Uc=4,Qo(),Hi>=1&&(Hc.up=!0))}}function Hd(n){x.mode==="hangar"&&ae.scene?hM(n):iM(n),Yy(n),fM()}bn.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),V("load").textContent=le("\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0441\u0438\u043B\u0430 \u0438\u0433\u0440\u0443. \u041E\u0442\u043A\u0440\u043E\u0439 \u0435\u0451 \u0437\u0430\u043D\u043E\u0432\u043E."),V("load").hidden=!1,V("load").style.opacity=1});Ot.traverse(n=>{n.isMesh&&n.material.isMeshStandardMaterial&&(n.castShadow=n!==Wo&&!vs.getObjectById(n.id),n.receiveShadow=n!==Wo,n.material===Zc&&(n.castShadow=n.receiveShadow=!1))});window.__g={tx:le,TEXT:Rc,applyLang:kd,gar:ae,SHIPS:qt,sects:tr,chunks:ul,tr:Xs,buf:no,inTun:tl,foes0:Zn,fleet:vs,stations:Pd,setShip:Td,drawHangar:ys,placeSect:Hm,cam:Fe,pows:hl,gates:ll,special:la,mkCode:jm,rdCode:Qm,setSector:n=>{x.sector=n,Fd(!0)},bolts:jr,reds:oa,crys:ra,I:$t,P:ne,BOSS:er,openHangar:t0,gameOver:Jm,G:x,S:lt,FX:Xn,tick:Hd,start:ua,toMenu:ha,renderer:bn,foes:Zn,haz:Fn,ship:wt,spawnFoe:od,progress:Od,reset:fl};kd();Qo();ha();Hd(1/60);V("load").style.opacity=0;setTimeout(()=>{V("load").hidden=!0},500);requestAnimationFrame(Hc);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
