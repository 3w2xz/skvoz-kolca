(()=>{var E0=0,cf=1,w0=2;var yp=1,Ah=2,Ii=3,ls=0,hn=1,Tn=2,as=0,Er=1,Gn=2,uf=3,hf=4,T0=5,Us=100,A0=101,R0=102,C0=103,P0=104,I0=200,L0=201,D0=202,U0=203,su=204,ru=205,N0=206,F0=207,O0=208,B0=209,z0=210,k0=211,H0=212,V0=213,G0=214,ou=0,au=1,lu=2,Rr=3,cu=4,uu=5,hu=6,du=7,Mp=0,W0=1,X0=2,pi=0,q0=1,Y0=2,Z0=3,$0=4,J0=5,K0=6,j0=7;var bp=300,Cr=301,Pr=302,fu=303,pu=304,Rl=306,Ir=1e3,Os=1001,mu=1002,Dn=1003,Q0=1004;var Ma=1005;var bn=1006,bc=1007;var Di=1008;var Fi=1009,Sp=1010,Ep=1011,Lo=1012,Rh=1013,Oi=1014,fi=1015,Vs=1016,Ch=1017,Ph=1018,Lr=1020,wp=35902,Tp=1021,Ap=1022,ni=1023,Rp=1024,Cp=1025,wr=1026,Dr=1027,Ho=1028,Ih=1029,Pp=1030,Lh=1031;var Dh=1033,$a=33776,Ja=33777,Ka=33778,ja=33779,gu=35840,xu=35841,vu=35842,_u=35843,yu=36196,Mu=37492,bu=37496,Su=37808,Eu=37809,wu=37810,Tu=37811,Au=37812,Ru=37813,Cu=37814,Pu=37815,Iu=37816,Lu=37817,Du=37818,Uu=37819,Nu=37820,Fu=37821,Qa=36492,Ou=36494,Bu=36495,Ip=36283,zu=36284,ku=36285,Hu=36286;var el=2300,Vu=2301,Sc=2302,df=2400,ff=2401,pf=2402;var eg=3200,tg=3201;var Lp=0,ng=1,os="",Vn="srgb",qr="srgb-linear",Cl="linear",St="srgb";var lr=7680;var mf=519,ig=512,sg=513,rg=514,Dp=515,og=516,ag=517,lg=518,cg=519,gf=35044,Uh=35048;var xf="300 es",Ui=2e3,tl=2001,cs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,nl=180/Math.PI;function Vo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function cn(n,e,t){return Math.max(e,Math.min(t,n))}function ug(n,e){return(n%e+e)%e}function wc(n,e,t){return(1-t)*n+t*e}function vo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],m=i[2],d=i[5],v=i[8],g=s[0],p=s[3],f=s[6],_=s[1],M=s[4],b=s[7],P=s[2],A=s[5],R=s[8];return r[0]=o*g+a*_+l*P,r[3]=o*p+a*M+l*A,r[6]=o*f+a*b+l*R,r[1]=c*g+u*_+h*P,r[4]=c*p+u*M+h*A,r[7]=c*f+u*b+h*R,r[2]=m*g+d*_+v*P,r[5]=m*p+d*M+v*A,r[8]=m*f+d*b+v*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,m=a*l-u*r,d=c*r-o*l,v=t*h+i*m+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return e[0]=h*g,e[1]=(s*c-u*i)*g,e[2]=(a*i-s*o)*g,e[3]=m*g,e[4]=(u*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Tc.makeScale(e,t)),this}rotate(e){return this.premultiply(Tc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tc=new qe;function Up(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function il(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hg(){let n=il("canvas");return n.style.display="block",n}var vf={};function Ao(n){n in vf||(vf[n]=!0,console.warn(n))}function dg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function fg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function pg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ct={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===St&&(n.r=Ni(n.r),n.g=Ni(n.g),n.b=Ni(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===St&&(n.r=Tr(n.r),n.g=Tr(n.g),n.b=Tr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===os?Cl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _f=[.64,.33,.3,.6,.15,.06],yf=[.2126,.7152,.0722],Mf=[.3127,.329],bf=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[qr]:{primaries:_f,whitePoint:Mf,transfer:Cl,toXYZ:bf,fromXYZ:Sf,luminanceCoefficients:yf,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:_f,whitePoint:Mf,transfer:St,toXYZ:bf,fromXYZ:Sf,luminanceCoefficients:yf,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}});var cr,Gu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cr===void 0&&(cr=il("canvas")),cr.width=e.width,cr.height=e.height;let i=cr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=cr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=il("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ni(t[i]/255)*255):t[i]=Ni(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mg=0,sl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Vo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ac(s[o].image)):r.push(Ac(s[o]))}else r=Ac(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ac(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gg=0,Un=class n extends cs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Os,s=Os,r=bn,o=Di,a=ni,l=Fi,c=n.DEFAULT_ANISOTROPY,u=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Vo(),this.name="",this.source=new sl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ir:e.x=e.x-Math.floor(e.x);break;case Os:e.x=e.x<0?0:1;break;case mu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ir:e.y=e.y-Math.floor(e.y);break;case Os:e.y=e.y<0?0:1;break;case mu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=bp;Un.DEFAULT_ANISOTROPY=1;var Et=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],m=l[1],d=l[5],v=l[9],g=l[2],p=l[6],f=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-g)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+g)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(d+1)/2,P=(f+1)/2,A=(u+m)/4,R=(h+g)/4,C=(v+p)/4;return M>b&&M>P?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=A/i,r=R/i):b>P?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=A/s,r=C/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=R/r,s=C/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-v)*(p-v)+(h-g)*(h-g)+(m-u)*(m-u));return Math.abs(_)<.001&&(_=1),this.x=(p-v)/_,this.y=(h-g)/_,this.z=(m-u)/_,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wu=class extends cs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Un(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new sl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Wu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},rl=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Do=class extends Un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],m=r[o+0],d=r[o+1],v=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=m,e[t+1]=d,e[t+2]=v,e[t+3]=g;return}if(h!==g||l!==m||c!==d||u!==v){let p=1-a,f=l*m+c*d+u*v+h*g,_=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let P=Math.sqrt(M),A=Math.atan2(P,f*_);p=Math.sin(p*A)/P,a=Math.sin(a*A)/P}let b=a*_;if(l=l*p+m*b,c=c*p+d*b,u=u*p+v*b,h=h*p+g*b,p===1-a){let P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],m=r[o+1],d=r[o+2],v=r[o+3];return e[t]=a*v+u*h+l*d-c*m,e[t+1]=l*v+u*m+c*h-a*d,e[t+2]=c*v+u*d+a*m-l*h,e[t+3]=u*v-a*h-l*m-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),m=l(i/2),d=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=m*u*h+c*d*v,this._y=c*d*h-m*u*v,this._z=c*u*v+m*d*h,this._w=c*u*h-m*d*v;break;case"YXZ":this._x=m*u*h+c*d*v,this._y=c*d*h-m*u*v,this._z=c*u*v-m*d*h,this._w=c*u*h+m*d*v;break;case"ZXY":this._x=m*u*h-c*d*v,this._y=c*d*h+m*u*v,this._z=c*u*v+m*d*h,this._w=c*u*h-m*d*v;break;case"ZYX":this._x=m*u*h-c*d*v,this._y=c*d*h+m*u*v,this._z=c*u*v-m*d*h,this._w=c*u*h+m*d*v;break;case"YZX":this._x=m*u*h+c*d*v,this._y=c*d*h+m*u*v,this._z=c*u*v-m*d*h,this._w=c*u*h-m*d*v;break;case"XZY":this._x=m*u*h-c*d*v,this._y=c*d*h-m*u*v,this._z=c*u*v+m*d*h,this._w=c*u*h+m*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],m=i+a+h;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,m=Math.sin(t*u)/c;return this._w=o*h+this._w*m,this._x=i*h+this._x*m,this._y=s*h+this._y*m,this._z=r*h+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ef.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rc.copy(this).projectOnVector(e),this.sub(Rc)}reflect(e){return this.sub(Rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rc=new L,Ef=new mi,Bi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ba.copy(i.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_o),Sa.subVectors(this.max,_o),ur.subVectors(e.a,_o),hr.subVectors(e.b,_o),dr.subVectors(e.c,_o),es.subVectors(hr,ur),ts.subVectors(dr,hr),As.subVectors(ur,dr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-As.z,As.y,es.z,0,-es.x,ts.z,0,-ts.x,As.z,0,-As.x,-es.y,es.x,0,-ts.y,ts.x,0,-As.y,As.x,0];return!Cc(t,ur,hr,dr,Sa)||(t=[1,0,0,0,1,0,0,0,1],!Cc(t,ur,hr,dr,Sa))?!1:(Ea.crossVectors(es,ts),t=[Ea.x,Ea.y,Ea.z],Cc(t,ur,hr,dr,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ti=[new L,new L,new L,new L,new L,new L,new L,new L],Qn=new L,ba=new Bi,ur=new L,hr=new L,dr=new L,es=new L,ts=new L,As=new L,_o=new L,Sa=new L,Ea=new L,Rs=new L;function Cc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Rs.fromArray(n,r);let a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),u=i.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var xg=new Bi,yo=new L,Pc=new L,zi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):xg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(yo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(Pc)),this.expandByPoint(yo.copy(e.center).sub(Pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new L,Ic=new L,wa=new L,ns=new L,Lc=new L,Ta=new L,Dc=new L,Uo=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ic.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Ic);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wa),a=ns.dot(this.direction),l=-ns.dot(wa),c=ns.lengthSq(),u=Math.abs(1-o*o),h,m,d,v;if(u>0)if(h=o*l-a,m=o*a-l,v=r*u,h>=0)if(m>=-v)if(m<=v){let g=1/u;h*=g,m*=g,d=h*(h+o*m+2*a)+m*(o*h+m+2*l)+c}else m=r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*l)+c;else m=-r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*l)+c;else m<=-v?(h=Math.max(0,-(-o*r+a)),m=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+m*(m+2*l)+c):m<=v?(h=0,m=Math.min(Math.max(-r,-l),r),d=m*(m+2*l)+c):(h=Math.max(0,-(o*r+a)),m=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+m*(m+2*l)+c);else m=o>0?-r:r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ic).addScaledVector(wa,m),d}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,s=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,s=(e.min.x-m.x)*c),u>=0?(r=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-m.z)*h,l=(e.max.z-m.z)*h):(a=(e.max.z-m.z)*h,l=(e.min.z-m.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,s,r){Lc.subVectors(t,e),Ta.subVectors(i,e),Dc.crossVectors(Lc,Ta);let o=this.direction.dot(Dc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);let l=a*this.direction.dot(Ta.crossVectors(ns,Ta));if(l<0)return null;let c=a*this.direction.dot(Lc.cross(ns));if(c<0||l+c>o)return null;let u=-a*ns.dot(Dc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,m,d,v,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,m,d,v,g,p)}set(e,t,i,s,r,o,a,l,c,u,h,m,d,v,g,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=m,f[3]=d,f[7]=v,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),o=1/fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let m=o*u,d=o*h,v=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+v*c,t[5]=m-g*c,t[9]=-a*l,t[2]=g-m*c,t[6]=v+d*c,t[10]=o*l}else if(e.order==="YXZ"){let m=l*u,d=l*h,v=c*u,g=c*h;t[0]=m+g*a,t[4]=v*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-v,t[6]=g+m*a,t[10]=o*l}else if(e.order==="ZXY"){let m=l*u,d=l*h,v=c*u,g=c*h;t[0]=m-g*a,t[4]=-o*h,t[8]=v+d*a,t[1]=d+v*a,t[5]=o*u,t[9]=g-m*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let m=o*u,d=o*h,v=a*u,g=a*h;t[0]=l*u,t[4]=v*c-d,t[8]=m*c+g,t[1]=l*h,t[5]=g*c+m,t[9]=d*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let m=o*l,d=o*c,v=a*l,g=a*c;t[0]=l*u,t[4]=g-m*h,t[8]=v*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+v,t[10]=m-g*h}else if(e.order==="XZY"){let m=o*l,d=o*c,v=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=m*h+g,t[5]=o*u,t[9]=d*h-v,t[2]=v*h-d,t[6]=a*u,t[10]=g*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vg,e,_g)}lookAt(e,t,i){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),is.crossVectors(i,In),is.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),is.crossVectors(i,In)),is.normalize(),Aa.crossVectors(In,is),s[0]=is.x,s[4]=Aa.x,s[8]=In.x,s[1]=is.y,s[5]=Aa.y,s[9]=In.y,s[2]=is.z,s[6]=Aa.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],m=i[9],d=i[13],v=i[2],g=i[6],p=i[10],f=i[14],_=i[3],M=i[7],b=i[11],P=i[15],A=s[0],R=s[4],C=s[8],E=s[12],S=s[1],D=s[5],H=s[9],U=s[13],W=s[2],y=s[6],N=s[10],$=s[14],V=s[3],se=s[7],K=s[11],he=s[15];return r[0]=o*A+a*S+l*W+c*V,r[4]=o*R+a*D+l*y+c*se,r[8]=o*C+a*H+l*N+c*K,r[12]=o*E+a*U+l*$+c*he,r[1]=u*A+h*S+m*W+d*V,r[5]=u*R+h*D+m*y+d*se,r[9]=u*C+h*H+m*N+d*K,r[13]=u*E+h*U+m*$+d*he,r[2]=v*A+g*S+p*W+f*V,r[6]=v*R+g*D+p*y+f*se,r[10]=v*C+g*H+p*N+f*K,r[14]=v*E+g*U+p*$+f*he,r[3]=_*A+M*S+b*W+P*V,r[7]=_*R+M*D+b*y+P*se,r[11]=_*C+M*H+b*N+P*K,r[15]=_*E+M*U+b*$+P*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],m=e[10],d=e[14],v=e[3],g=e[7],p=e[11],f=e[15];return v*(+r*l*h-s*c*h-r*a*m+i*c*m+s*a*d-i*l*d)+g*(+t*l*d-t*c*m+r*o*m-s*o*d+s*c*u-r*l*u)+p*(+t*c*h-t*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+f*(-s*a*u-t*l*h+t*a*m+s*o*h-i*o*m+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],m=e[10],d=e[11],v=e[12],g=e[13],p=e[14],f=e[15],_=h*p*c-g*m*c+g*l*d-a*p*d-h*l*f+a*m*f,M=v*m*c-u*p*c-v*l*d+o*p*d+u*l*f-o*m*f,b=u*g*c-v*h*c+v*a*d-o*g*d-u*a*f+o*h*f,P=v*h*l-u*g*l-v*a*m+o*g*m+u*a*p-o*h*p,A=t*_+i*M+s*b+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=_*R,e[1]=(g*m*r-h*p*r-g*s*d+i*p*d+h*s*f-i*m*f)*R,e[2]=(a*p*r-g*l*r+g*s*c-i*p*c-a*s*f+i*l*f)*R,e[3]=(h*l*r-a*m*r-h*s*c+i*m*c+a*s*d-i*l*d)*R,e[4]=M*R,e[5]=(u*p*r-v*m*r+v*s*d-t*p*d-u*s*f+t*m*f)*R,e[6]=(v*l*r-o*p*r-v*s*c+t*p*c+o*s*f-t*l*f)*R,e[7]=(o*m*r-u*l*r+u*s*c-t*m*c-o*s*d+t*l*d)*R,e[8]=b*R,e[9]=(v*h*r-u*g*r-v*i*d+t*g*d+u*i*f-t*h*f)*R,e[10]=(o*g*r-v*a*r+v*i*c-t*g*c-o*i*f+t*a*f)*R,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*d-t*a*d)*R,e[12]=P*R,e[13]=(u*g*s-v*h*s+v*i*m-t*g*m-u*i*p+t*h*p)*R,e[14]=(v*a*s-o*g*s-v*i*l+t*g*l+o*i*p-t*a*p)*R,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*m+t*a*m)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,m=r*c,d=r*u,v=r*h,g=o*u,p=o*h,f=a*h,_=l*c,M=l*u,b=l*h,P=i.x,A=i.y,R=i.z;return s[0]=(1-(g+f))*P,s[1]=(d+b)*P,s[2]=(v-M)*P,s[3]=0,s[4]=(d-b)*A,s[5]=(1-(m+f))*A,s[6]=(p+_)*A,s[7]=0,s[8]=(v+M)*R,s[9]=(p-_)*R,s[10]=(1-(m+g))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),a=fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let c=1/r,u=1/o,h=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ui){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s),d,v;if(a===Ui)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===tl)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ui){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(o-r),m=(t+e)*c,d=(i+s)*u,v,g;if(a===Ui)v=(o+r)*h,g=-2*h;else if(a===tl)v=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},fr=new L,ei=new tt,vg=new L(0,0,0),_g=new L(1,1,1),is=new L,Aa=new L,In=new L,wf=new tt,Tf=new mi,gi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],m=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(cn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var ol=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yg=0,Af=new L,pr=new mi,Ri=new tt,Ra=new L,Mo=new L,Mg=new L,bg=new mi,Rf=new L(1,0,0),Cf=new L(0,1,0),Pf=new L(0,0,1),If={type:"added"},Sg={type:"removed"},mr={type:"childadded",child:null},Uc={type:"childremoved",child:null},Jt=class n extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new gi,i=new mi,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new qe}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Rf,e)}rotateY(e){return this.rotateOnAxis(Cf,e)}rotateZ(e){return this.rotateOnAxis(Pf,e)}translateOnAxis(e,t){return Af.copy(e).applyQuaternion(this.quaternion),this.position.add(Af.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rf,e)}translateY(e){return this.translateOnAxis(Cf,e)}translateZ(e){return this.translateOnAxis(Pf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ra.copy(e):Ra.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Mo,Ra,this.up):Ri.lookAt(Ra,Mo,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Ri),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(If),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sg),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(If),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,e,Mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),m=o(e.skeletons),d=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Jt.DEFAULT_UP=new L(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new L,Ci=new L,Nc=new L,Pi=new L,gr=new L,xr=new L,Lf=new L,Fc=new L,Oc=new L,Bc=new L,zc=new Et,kc=new Et,Hc=new Et,Ns=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ti.subVectors(s,t),Ci.subVectors(i,t),Nc.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Ci),l=ti.dot(Nc),c=Ci.dot(Ci),u=Ci.dot(Nc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let m=1/h,d=(c*l-a*u)*m,v=(o*u-a*l)*m;return r.set(1-d-v,v,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return zc.setScalar(0),kc.setScalar(0),Hc.setScalar(0),zc.fromBufferAttribute(e,t),kc.fromBufferAttribute(e,i),Hc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(zc,r.x),o.addScaledVector(kc,r.y),o.addScaledVector(Hc,r.z),o}static isFrontFacing(e,t,i,s){return ti.subVectors(i,t),Ci.subVectors(e,t),ti.cross(Ci).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ti.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,i),xr.subVectors(r,i),Fc.subVectors(e,i);let l=gr.dot(Fc),c=xr.dot(Fc);if(l<=0&&c<=0)return t.copy(i);Oc.subVectors(e,s);let u=gr.dot(Oc),h=xr.dot(Oc);if(u>=0&&h<=u)return t.copy(s);let m=l*h-u*c;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(gr,o);Bc.subVectors(e,r);let d=gr.dot(Bc),v=xr.dot(Bc);if(v>=0&&d<=v)return t.copy(r);let g=d*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(i).addScaledVector(xr,a);let p=u*v-d*h;if(p<=0&&h-u>=0&&d-v>=0)return Lf.subVectors(r,s),a=(h-u)/(h-u+(d-v)),t.copy(s).addScaledVector(Lf,a);let f=1/(p+g+m);return o=g*f,a=m*f,t.copy(i).addScaledVector(gr,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function Vc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var _e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=ug(e,1),t=cn(t,0,1),i=cn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Vc(o,r,e+1/3),this.g=Vc(o,r,e),this.b=Vc(o,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Vn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vn){let i=Np[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return ct.fromWorkingColorSpace(gn.copy(this),e),Math.round(cn(gn.r*255,0,255))*65536+Math.round(cn(gn.g*255,0,255))*256+Math.round(cn(gn.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(gn.copy(this),t);let i=gn.r,s=gn.g,r=gn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Vn){ct.fromWorkingColorSpace(gn.copy(this),e);let t=gn.r,i=gn.g,s=gn.b;return e!==Vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(Ca);let i=wc(ss.h,Ca.h,t),s=wc(ss.s,Ca.s,t),r=wc(ss.l,Ca.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new _e;_e.NAMES=Np;var Eg=0,ki=class extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Vo(),this.name="",this.blending=Er,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=ru,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(i.blending=this.blending),this.side!==ls&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==su&&(i.blendSrc=this.blendSrc),this.blendDst!==ru&&(i.blendDst=this.blendDst),this.blendEquation!==Us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},dn=class extends ki{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Mp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new L,Pa=new fe,Ft=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gf,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vo(t,this.array)),t}setX(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vo(t,this.array)),t}setY(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vo(t,this.array)),t}setW(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array),s=wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gf&&(e.usage=this.usage),e}};var al=class extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ll=class extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ze=class extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},wg=0,Hn=new tt,Gc=new Jt,vr=new L,Ln=new Bi,bo=new Bi,on=new L,ft=class n extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Up(e)?ll:al)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return Gc.lookAt(e),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Ln.min,bo.min),Ln.expandByPoint(on),on.addVectors(Ln.max,bo.max),Ln.expandByPoint(on)):(Ln.expandByPoint(bo.min),Ln.expandByPoint(bo.max))}Ln.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)on.fromBufferAttribute(a,c),l&&(vr.fromBufferAttribute(e,c),on.add(vr)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new L,l[C]=new L;let c=new L,u=new L,h=new L,m=new fe,d=new fe,v=new fe,g=new L,p=new L;function f(C,E,S){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,S),m.fromBufferAttribute(r,C),d.fromBufferAttribute(r,E),v.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(m),v.sub(m);let D=1/(d.x*v.y-v.x*d.y);isFinite(D)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(h,-d.y).multiplyScalar(D),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(D),a[C].add(g),a[E].add(g),a[S].add(g),l[C].add(p),l[E].add(p),l[S].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,E=_.length;C<E;++C){let S=_[C],D=S.start,H=S.count;for(let U=D,W=D+H;U<W;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new L,b=new L,P=new L,A=new L;function R(C){P.fromBufferAttribute(s,C),A.copy(P);let E=a[C];M.copy(E),M.sub(P.multiplyScalar(P.dot(E))).normalize(),b.crossVectors(A,E);let D=b.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,D)}for(let C=0,E=_.length;C<E;++C){let S=_[C],D=S.start,H=S.count;for(let U=D,W=D+H;U<W;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,d=i.count;m<d;m++)i.setXYZ(m,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let m=0,d=e.count;m<d;m+=3){let v=e.getX(m+0),g=e.getX(m+1),p=e.getX(m+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let m=0,d=t.count;m<d;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,m=new c.constructor(l.length*u),d=0,v=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*u;for(let f=0;f<u;f++)m[v++]=c[d++]}return new Ft(m,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let m=c[u],d=e(m,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let m=0,d=h.length;m<d;m++)u.push(h[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Df=new tt,Cs=new Uo,Ia=new zi,Uf=new L,La=new L,Da=new L,Ua=new L,Wc=new L,Na=new L,Nf=new L,Fa=new L,Ce=class extends Jt{constructor(e=new ft,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Wc.fromBufferAttribute(h,e),o?Na.addScaledVector(Wc,u):Na.addScaledVector(Wc.sub(t),u))}t.add(Na)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(Ia.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Ia,Uf)===null||Cs.origin.distanceToSquared(Uf)>(e.far-e.near)**2))&&(Df.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Df),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=m.length;v<g;v++){let p=m[v],f=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let b=_,P=M;b<P;b+=3){let A=a.getX(b),R=a.getX(b+1),C=a.getX(b+2);s=Oa(this,f,e,i,c,u,h,A,R,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=v,f=g;p<f;p+=3){let _=a.getX(p),M=a.getX(p+1),b=a.getX(p+2);s=Oa(this,o,e,i,c,u,h,_,M,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,g=m.length;v<g;v++){let p=m[v],f=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=_,P=M;b<P;b+=3){let A=b,R=b+1,C=b+2;s=Oa(this,f,e,i,c,u,h,A,R,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let p=v,f=g;p<f;p+=3){let _=p,M=p+1,b=p+2;s=Oa(this,o,e,i,c,u,h,_,M,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Tg(n,e,t,i,s,r,o,a){let l;if(e.side===hn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ls,a),l===null)return null;Fa.copy(a),Fa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:n}}function Oa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,La),n.getVertexPosition(l,Da),n.getVertexPosition(c,Ua);let u=Tg(n,e,t,i,La,Da,Ua,Nf);if(u){let h=new L;Ns.getBarycoord(Nf,La,Da,Ua,h),s&&(u.uv=Ns.getInterpolatedAttribute(s,a,l,c,h,new fe)),r&&(u.uv1=Ns.getInterpolatedAttribute(r,a,l,c,h,new fe)),o&&(u.normal=Ns.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new L,materialIndex:0};Ns.getNormal(La,Da,Ua,m.normal),u.face=m,u.barycoord=h}return u}var vn=class n extends ft{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],m=0,d=0;v("z","y","x",-1,-1,i,t,e,o,r,0),v("z","y","x",1,-1,i,t,-e,o,r,1),v("x","z","y",1,1,e,i,t,s,o,2),v("x","z","y",1,-1,e,i,-t,s,o,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(h,2));function v(g,p,f,_,M,b,P,A,R,C,E){let S=b/R,D=P/C,H=b/2,U=P/2,W=A/2,y=R+1,N=C+1,$=0,V=0,se=new L;for(let K=0;K<N;K++){let he=K*D-U;for(let Be=0;Be<y;Be++){let Ke=Be*S-H;se[g]=Ke*_,se[p]=he*M,se[f]=W,c.push(se.x,se.y,se.z),se[g]=0,se[p]=0,se[f]=A>0?1:-1,u.push(se.x,se.y,se.z),h.push(Be/R),h.push(1-K/C),$+=1}}for(let K=0;K<C;K++)for(let he=0;he<R;he++){let Be=m+he+y*K,Ke=m+he+y*(K+1),J=m+(he+1)+y*(K+1),oe=m+(he+1)+y*K;l.push(Be,Ke,oe),l.push(Ke,J,oe),V+=6}a.addGroup(d,V,E),d+=V,m+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=Ur(n[t]);for(let s in i)e[s]=i[s]}return e}function Ag(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Rg={clone:Ur,merge:Mn},Cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends ki{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cg,this.fragmentShader=Pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=Ag(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},cl=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new L,Ff=new fe,Of=new fe,un=class extends cl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nl*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,Ff,Of),t.subVectors(Of,Ff)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ec*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_r=-90,yr=1,Xu=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(_r,yr,e,t);s.layers=this.layers,this.add(s);let r=new un(_r,yr,e,t);r.layers=this.layers,this.add(r);let o=new un(_r,yr,e,t);o.layers=this.layers,this.add(o);let a=new un(_r,yr,e,t);a.layers=this.layers,this.add(a);let l=new un(_r,yr,e,t);l.layers=this.layers,this.add(l);let c=new un(_r,yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,m,d),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},ul=class extends Un{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Cr,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qu=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ul(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:as});r.uniforms.tEquirect.value=t;let o=new Ce(s,r),a=t.minFilter;return t.minFilter===Di&&(t.minFilter=bn),new Xu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Xc=new L,Ig=new L,Lg=new qe,Li=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Xc.subVectors(i,t).cross(Ig.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Xc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Lg.getNormalMatrix(e),s=this.coplanarPoint(Xc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new zi,Ba=new L,No=class{constructor(e=new Li,t=new Li,i=new Li,s=new Li,r=new Li,o=new Li){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ui){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],m=s[7],d=s[8],v=s[9],g=s[10],p=s[11],f=s[12],_=s[13],M=s[14],b=s[15];if(i[0].setComponents(l-r,m-c,p-d,b-f).normalize(),i[1].setComponents(l+r,m+c,p+d,b+f).normalize(),i[2].setComponents(l+o,m+u,p+v,b+_).normalize(),i[3].setComponents(l-o,m-u,p-v,b-_).normalize(),i[4].setComponents(l-a,m-h,p-g,b-M).normalize(),t===Ui)i[5].setComponents(l+a,m+h,p+g,b+M).normalize();else if(t===tl)i[5].setComponents(a,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){return Ps.center.set(0,0,0),Ps.radius=.7071067811865476,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Op(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Dg(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,v)=>d.start-v.start);let m=0;for(let d=1;d<h.length;d++){let v=h[m],g=h[d];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++m,h[m]=g)}h.length=m+1;for(let d=0,v=h.length;d<v;d++){let g=h[d];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Nr=class n extends ft{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,m=t/l,d=[],v=[],g=[],p=[];for(let f=0;f<u;f++){let _=f*m-o;for(let M=0;M<c;M++){let b=M*h-r;v.push(b,-_,0),g.push(0,0,1),p.push(M/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<a;_++){let M=_+c*f,b=_+c*(f+1),P=_+1+c*(f+1),A=_+1+c*f;d.push(M,b,A),d.push(b,P,A)}this.setIndex(d),this.setAttribute("position",new ze(v,3)),this.setAttribute("normal",new ze(g,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ng=`#ifdef USE_ALPHAHASH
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
#endif`,Fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kg=`#ifdef USE_AOMAP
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
#endif`,Hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vg=`#ifdef USE_BATCHING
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
#endif`,Gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Zg=`#ifdef USE_BUMPMAP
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ex=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ix=`#define PI 3.141592653589793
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
} // validated`,sx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rx=`vec3 transformedNormal = objectNormal;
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
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dx=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mx=`#ifdef USE_GRADIENTMAP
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
}`,bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wx=`uniform bool receiveShadow;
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
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ix=`PhysicalMaterial material;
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
#endif`,Lx=`struct PhysicalMaterial {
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
}`,Dx=`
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ox=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gx=`#if defined( USE_POINTS_UV )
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
#endif`,Wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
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
#endif`,Jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n1=`#ifdef USE_NORMALMAP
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
#endif`,i1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v1=`float getShadowMask() {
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
}`,_1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,M1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,S1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U1=`uniform sampler2D t2D;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`#include <common>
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
}`,k1=`#if DEPTH_PACKING == 3200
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
}`,H1=`#define DISTANCE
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
}`,V1=`#define DISTANCE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,q1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,Z1=`uniform vec3 diffuse;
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
}`,$1=`#define LAMBERT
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
}`,J1=`#define LAMBERT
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
}`,K1=`#define MATCAP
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
}`,j1=`#define MATCAP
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
}`,Q1=`#define NORMAL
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
}`,ev=`#define NORMAL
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
}`,tv=`#define PHONG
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
}`,nv=`#define PHONG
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
}`,iv=`#define STANDARD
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
}`,sv=`#define STANDARD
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
}`,rv=`#define TOON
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
}`,ov=`#define TOON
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
}`,av=`uniform float size;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,uv=`uniform vec3 color;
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
}`,hv=`uniform float rotation;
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
}`,dv=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Ug,alphahash_pars_fragment:Ng,alphamap_fragment:Fg,alphamap_pars_fragment:Og,alphatest_fragment:Bg,alphatest_pars_fragment:zg,aomap_fragment:kg,aomap_pars_fragment:Hg,batching_pars_vertex:Vg,batching_vertex:Gg,begin_vertex:Wg,beginnormal_vertex:Xg,bsdfs:qg,iridescence_fragment:Yg,bumpmap_pars_fragment:Zg,clipping_planes_fragment:$g,clipping_planes_pars_fragment:Jg,clipping_planes_pars_vertex:Kg,clipping_planes_vertex:jg,color_fragment:Qg,color_pars_fragment:ex,color_pars_vertex:tx,color_vertex:nx,common:ix,cube_uv_reflection_fragment:sx,defaultnormal_vertex:rx,displacementmap_pars_vertex:ox,displacementmap_vertex:ax,emissivemap_fragment:lx,emissivemap_pars_fragment:cx,colorspace_fragment:ux,colorspace_pars_fragment:hx,envmap_fragment:dx,envmap_common_pars_fragment:fx,envmap_pars_fragment:px,envmap_pars_vertex:mx,envmap_physical_pars_fragment:Tx,envmap_vertex:gx,fog_vertex:xx,fog_pars_vertex:vx,fog_fragment:_x,fog_pars_fragment:yx,gradientmap_pars_fragment:Mx,lightmap_pars_fragment:bx,lights_lambert_fragment:Sx,lights_lambert_pars_fragment:Ex,lights_pars_begin:wx,lights_toon_fragment:Ax,lights_toon_pars_fragment:Rx,lights_phong_fragment:Cx,lights_phong_pars_fragment:Px,lights_physical_fragment:Ix,lights_physical_pars_fragment:Lx,lights_fragment_begin:Dx,lights_fragment_maps:Ux,lights_fragment_end:Nx,logdepthbuf_fragment:Fx,logdepthbuf_pars_fragment:Ox,logdepthbuf_pars_vertex:Bx,logdepthbuf_vertex:zx,map_fragment:kx,map_pars_fragment:Hx,map_particle_fragment:Vx,map_particle_pars_fragment:Gx,metalnessmap_fragment:Wx,metalnessmap_pars_fragment:Xx,morphinstance_vertex:qx,morphcolor_vertex:Yx,morphnormal_vertex:Zx,morphtarget_pars_vertex:$x,morphtarget_vertex:Jx,normal_fragment_begin:Kx,normal_fragment_maps:jx,normal_pars_fragment:Qx,normal_pars_vertex:e1,normal_vertex:t1,normalmap_pars_fragment:n1,clearcoat_normal_fragment_begin:i1,clearcoat_normal_fragment_maps:s1,clearcoat_pars_fragment:r1,iridescence_pars_fragment:o1,opaque_fragment:a1,packing:l1,premultiplied_alpha_fragment:c1,project_vertex:u1,dithering_fragment:h1,dithering_pars_fragment:d1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:p1,shadowmap_pars_fragment:m1,shadowmap_pars_vertex:g1,shadowmap_vertex:x1,shadowmask_pars_fragment:v1,skinbase_vertex:_1,skinning_pars_vertex:y1,skinning_vertex:M1,skinnormal_vertex:b1,specularmap_fragment:S1,specularmap_pars_fragment:E1,tonemapping_fragment:w1,tonemapping_pars_fragment:T1,transmission_fragment:A1,transmission_pars_fragment:R1,uv_pars_fragment:C1,uv_pars_vertex:P1,uv_vertex:I1,worldpos_vertex:L1,background_vert:D1,background_frag:U1,backgroundCube_vert:N1,backgroundCube_frag:F1,cube_vert:O1,cube_frag:B1,depth_vert:z1,depth_frag:k1,distanceRGBA_vert:H1,distanceRGBA_frag:V1,equirect_vert:G1,equirect_frag:W1,linedashed_vert:X1,linedashed_frag:q1,meshbasic_vert:Y1,meshbasic_frag:Z1,meshlambert_vert:$1,meshlambert_frag:J1,meshmatcap_vert:K1,meshmatcap_frag:j1,meshnormal_vert:Q1,meshnormal_frag:ev,meshphong_vert:tv,meshphong_frag:nv,meshphysical_vert:iv,meshphysical_frag:sv,meshtoon_vert:rv,meshtoon_frag:ov,points_vert:av,points_frag:lv,shadow_vert:cv,shadow_frag:uv,sprite_vert:hv,sprite_frag:dv},ue={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},di={basic:{uniforms:Mn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Mn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new _e(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Mn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Mn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Mn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new _e(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Mn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Mn([ue.points,ue.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Mn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Mn([ue.common,ue.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Mn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Mn([ue.sprite,ue.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Mn([ue.common,ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Mn([ue.lights,ue.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};di.physical={uniforms:Mn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var za={r:0,b:0,g:0},Is=new gi,fv=new tt;function pv(n,e,t,i,s,r,o){let a=new _e(0),l=r===!0?0:1,c,u,h=null,m=0,d=null;function v(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?t:e).get(M)),M}function g(_){let M=!1,b=v(_);b===null?f(a,l):b&&b.isColor&&(f(b,1),M=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(_,M){let b=v(M);b&&(b.isCubeTexture||b.mapping===Rl)?(u===void 0&&(u=new Ce(new vn(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Ur(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Is.copy(M.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(Is)),u.material.toneMapped=ct.getTransfer(b.colorSpace)!==St,(h!==b||m!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,m=b.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ce(new Nr(2,2),new qt({name:"BackgroundMaterial",uniforms:Ur(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ct.getTransfer(b.colorSpace)!==St,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||m!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,m=b.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,M){_.getRGB(za,Fp(n)),i.buffers.color.setClear(za.r,za.g,za.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),l=M,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(a,l)},render:g,addToRenderList:p}}function mv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(S,D,H,U,W){let y=!1,N=h(U,H,D);r!==N&&(r=N,c(r.object)),y=d(S,U,H,W),y&&v(S,U,H,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(y||o)&&(o=!1,b(S,D,H,U),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,D,H){let U=H.wireframe===!0,W=i[S.id];W===void 0&&(W={},i[S.id]=W);let y=W[D.id];y===void 0&&(y={},W[D.id]=y);let N=y[U];return N===void 0&&(N=m(l()),y[U]=N),N}function m(S){let D=[],H=[],U=[];for(let W=0;W<t;W++)D[W]=0,H[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:U,object:S,attributes:{},index:null}}function d(S,D,H,U){let W=r.attributes,y=D.attributes,N=0,$=H.getAttributes();for(let V in $)if($[V].location>=0){let K=W[V],he=y[V];if(he===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),K===void 0||K.attribute!==he||he&&K.data!==he.data)return!0;N++}return r.attributesNum!==N||r.index!==U}function v(S,D,H,U){let W={},y=D.attributes,N=0,$=H.getAttributes();for(let V in $)if($[V].location>=0){let K=y[V];K===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(K=S.instanceColor));let he={};he.attribute=K,K&&K.data&&(he.data=K.data),W[V]=he,N++}r.attributes=W,r.attributesNum=N,r.index=U}function g(){let S=r.newAttributes;for(let D=0,H=S.length;D<H;D++)S[D]=0}function p(S){f(S,0)}function f(S,D){let H=r.newAttributes,U=r.enabledAttributes,W=r.attributeDivisors;H[S]=1,U[S]===0&&(n.enableVertexAttribArray(S),U[S]=1),W[S]!==D&&(n.vertexAttribDivisor(S,D),W[S]=D)}function _(){let S=r.newAttributes,D=r.enabledAttributes;for(let H=0,U=D.length;H<U;H++)D[H]!==S[H]&&(n.disableVertexAttribArray(H),D[H]=0)}function M(S,D,H,U,W,y,N){N===!0?n.vertexAttribIPointer(S,D,H,W,y):n.vertexAttribPointer(S,D,H,U,W,y)}function b(S,D,H,U){g();let W=U.attributes,y=H.getAttributes(),N=D.defaultAttributeValues;for(let $ in y){let V=y[$];if(V.location>=0){let se=W[$];if(se===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(se=S.instanceColor)),se!==void 0){let K=se.normalized,he=se.itemSize,Be=e.get(se);if(Be===void 0)continue;let Ke=Be.buffer,J=Be.type,oe=Be.bytesPerElement,ye=J===n.INT||J===n.UNSIGNED_INT||se.gpuType===Rh;if(se.isInterleavedBufferAttribute){let de=se.data,Ne=de.stride,Ve=se.offset;if(de.isInstancedInterleavedBuffer){for(let Qe=0;Qe<V.locationSize;Qe++)f(V.location+Qe,de.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Qe=0;Qe<V.locationSize;Qe++)p(V.location+Qe);n.bindBuffer(n.ARRAY_BUFFER,Ke);for(let Qe=0;Qe<V.locationSize;Qe++)M(V.location+Qe,he/V.locationSize,J,K,Ne*oe,(Ve+he/V.locationSize*Qe)*oe,ye)}else{if(se.isInstancedBufferAttribute){for(let de=0;de<V.locationSize;de++)f(V.location+de,se.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let de=0;de<V.locationSize;de++)p(V.location+de);n.bindBuffer(n.ARRAY_BUFFER,Ke);for(let de=0;de<V.locationSize;de++)M(V.location+de,he/V.locationSize,J,K,he*oe,he/V.locationSize*de*oe,ye)}}else if(N!==void 0){let K=N[$];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(V.location,K);break;case 3:n.vertexAttrib3fv(V.location,K);break;case 4:n.vertexAttrib4fv(V.location,K);break;default:n.vertexAttrib1fv(V.location,K)}}}}_()}function P(){C();for(let S in i){let D=i[S];for(let H in D){let U=D[H];for(let W in U)u(U[W].object),delete U[W];delete D[H]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let D=i[S.id];for(let H in D){let U=D[H];for(let W in U)u(U[W].object),delete U[W];delete D[H]}delete i[S.id]}function R(S){for(let D in i){let H=i[D];if(H[S.id]===void 0)continue;let U=H[S.id];for(let W in U)u(U[W].object),delete U[W];delete H[S.id]}}function C(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:p,disableUnusedAttributes:_}}function gv(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let v=0;v<h;v++)d+=u[v];t.update(d,i,1)}function l(c,u,h,m){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)o(c[v],u[v],m[v]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,m,0,h);let v=0;for(let g=0;g<h;g++)v+=u[g]*m[g];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function xv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ni&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===Vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Fi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==fi&&!C)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:m,maxTextures:d,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:P,maxSamples:A}}function vv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Li,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){let d=h.length!==0||m||i!==0||s;return s=m,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,m){t=u(h,m,0)},this.setState=function(h,m,d){let v=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,f=n.get(h);if(!s||v===null||v.length===0||r&&!p)r?u(null):c();else{let _=r?0:i,M=_*4,b=f.clippingState||null;l.value=b,b=u(v,m,M,d);for(let P=0;P!==M;++P)b[P]=t[P];f.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,m,d,v){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=l.value,v!==!0||p===null){let f=d+g*4,_=m.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<f)&&(p=new Float32Array(f));for(let M=0,b=d;M!==g;++M,b+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function _v(n){let e=new WeakMap;function t(o,a){return a===fu?o.mapping=Cr:a===pu&&(o.mapping=Pr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===fu||a===pu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qu(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Fr=class extends cl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sr=4,Bf=[.125,.215,.35,.446,.526,.582],Fs=20,qc=new Fr,zf=new _e,Yc=null,Zc=0,$c=0,Jc=!1,Ds=(1+Math.sqrt(5))/2,Mr=1/Ds,kf=[new L(-Ds,Mr,0),new L(Ds,Mr,0),new L(-Mr,0,Ds),new L(Mr,0,Ds),new L(0,Ds,-Mr),new L(0,Ds,Mr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Bs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yc,Zc,$c),this._renderer.xr.enabled=Jc,e.scissorTest=!1,ka(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cr||e.mapping===Pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Vs,format:ni,colorSpace:qr,depthBuffer:!1},s=Hf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yv(r)),this._blurMaterial=Mv(r,e,t)}return s}_compileMaterial(e){let t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,qc)}_sceneToCubeUV(e,t,i,s){let a=new un(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,m=u.toneMapping;u.getClearColor(zf),u.toneMapping=pi,u.autoClear=!1;let d=new dn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),v=new Ce(new vn,d),g=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,g=!0):(d.color.copy(zf),g=!0);for(let f=0;f<6;f++){let _=f%3;_===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):_===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let M=this._cubeSize;ka(s,_*M,f>2?M:0,M,M),u.setRenderTarget(s),g&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=m,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Cr||e.mapping===Pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ka(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,qc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kf[(s-r-1)%kf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ce(this._lodPlanes[s],c),m=c.uniforms,d=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fs-1),g=r/v,p=isFinite(r)?1+Math.floor(u*g):Fs;p>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Fs}`);let f=[],_=0;for(let R=0;R<Fs;++R){let C=R/g,E=Math.exp(-C*C/2);f.push(E),R===0?_+=E:R<p&&(_+=2*E)}for(let R=0;R<f.length;R++)f[R]=f[R]/_;m.envMap.value=e.texture,m.samples.value=p,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:M}=this;m.dTheta.value=v,m.mipInt.value=M-i;let b=this._sizeLods[s],P=3*b*(s>M-Sr?s-M+Sr:0),A=4*(this._cubeSize-b);ka(t,P,A,3*b,2*b),l.setRenderTarget(t),l.render(h,qc)}};function yv(n){let e=[],t=[],i=[],s=n,r=n-Sr+1+Bf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Sr?l=Bf[o-n+Sr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,m=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,v=6,g=3,p=2,f=1,_=new Float32Array(g*v*d),M=new Float32Array(p*v*d),b=new Float32Array(f*v*d);for(let A=0;A<d;A++){let R=A%3*2/3-1,C=A>2?0:-1,E=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];_.set(E,g*v*A),M.set(m,p*v*A);let S=[A,A,A,A,A,A];b.set(S,f*v*A)}let P=new ft;P.setAttribute("position",new Ft(_,g)),P.setAttribute("uv",new Ft(M,p)),P.setAttribute("faceIndex",new Ft(b,f)),e.push(P),s>Sr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Hf(n,e,t){let i=new xn(n,e,t);return i.texture.mapping=Rl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ka(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Mv(n,e,t){let i=new Float32Array(Fs),s=new L(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function Vf(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function Gf(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Nh(){return`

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
	`}function bv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===fu||l===pu,u=l===Cr||l===Pr;if(c||u){let h=e.get(a),m=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new Bs(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Bs(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Sv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ao("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ev(n,e,t,i){let s={},r=new WeakMap;function o(h){let m=h.target;m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);for(let v in m.morphAttributes){let g=m.morphAttributes[v];for(let p=0,f=g.length;p<f;p++)e.remove(g[p])}m.removeEventListener("dispose",o),delete s[m.id];let d=r.get(m);d&&(e.remove(d),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(h,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function l(h){let m=h.attributes;for(let v in m)e.update(m[v],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let v in d){let g=d[v];for(let p=0,f=g.length;p<f;p++)e.update(g[p],n.ARRAY_BUFFER)}}function c(h){let m=[],d=h.index,v=h.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let M=0,b=_.length;M<b;M+=3){let P=_[M+0],A=_[M+1],R=_[M+2];m.push(P,A,A,R,R,P)}}else if(v!==void 0){let _=v.array;g=v.version;for(let M=0,b=_.length/3-1;M<b;M+=3){let P=M+0,A=M+1,R=M+2;m.push(P,A,A,R,R,P)}}else return;let p=new(Up(m)?ll:al)(m,1);p.version=g;let f=r.get(h);f&&e.remove(f),r.set(h,p)}function u(h){let m=r.get(h);if(m){let d=h.index;d!==null&&m.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function wv(n,e,t){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,d){n.drawElements(i,d,r,m*o),t.update(d,i,1)}function c(m,d,v){v!==0&&(n.drawElementsInstanced(i,d,r,m*o,v),t.update(d,i,v))}function u(m,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,m,0,v);let p=0;for(let f=0;f<v;f++)p+=d[f];t.update(p,i,1)}function h(m,d,v,g){if(v===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<m.length;f++)c(m[f]/o,d[f],g[f]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,m,0,g,0,v);let f=0;for(let _=0;_<v;_++)f+=d[_]*g[_];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Tv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Av(n,e,t){let i=new WeakMap,s=new Et;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,m=i.get(a);if(m===void 0||m.count!==h){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};m!==void 0&&m.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let b=a.attributes.position.count*M,P=1;b>e.maxTextureSize&&(P=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*P*4*h),R=new rl(A,b,P,h);R.type=fi,R.needsUpdate=!0;let C=M*4;for(let S=0;S<h;S++){let D=p[S],H=f[S],U=_[S],W=b*P*4*S;for(let y=0;y<D.count;y++){let N=y*C;d===!0&&(s.fromBufferAttribute(D,y),A[W+N+0]=s.x,A[W+N+1]=s.y,A[W+N+2]=s.z,A[W+N+3]=0),v===!0&&(s.fromBufferAttribute(H,y),A[W+N+4]=s.x,A[W+N+5]=s.y,A[W+N+6]=s.z,A[W+N+7]=0),g===!0&&(s.fromBufferAttribute(U,y),A[W+N+8]=s.x,A[W+N+9]=s.y,A[W+N+10]=s.z,A[W+N+11]=U.itemSize===4?s.w:1)}}m={count:h,texture:R,size:new fe(b,P)},i.set(a,m),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let v=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function Rv(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Or=class extends Un{constructor(e,t,i,s,r,o,a,l,c,u=wr){if(u!==wr&&u!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===wr&&(i=Oi),i===void 0&&u===Dr&&(i=Lr),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Dn,this.minFilter=l!==void 0?l:Dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bp=new Un,Wf=new Or(1,1),zp=new rl,kp=new Do,Hp=new ul,Xf=[],qf=[],Yf=new Float32Array(16),Zf=new Float32Array(9),$f=new Float32Array(4);function Yr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Xf[s];if(r===void 0&&(r=new Float32Array(s),Xf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pl(n,e){let t=qf[e];t===void 0&&(t=new Int32Array(e),qf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function Dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;$f.set(i),n.uniformMatrix2fv(this.addr,!1,$f),tn(t,i)}}function Uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Zf.set(i),n.uniformMatrix3fv(this.addr,!1,Zf),tn(t,i)}}function Nv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Yf.set(i),n.uniformMatrix4fv(this.addr,!1,Yf),tn(t,i)}}function Fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function kv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function Vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function Wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Wf.compareFunction=Dp,r=Wf):r=Bp,t.setTexture2D(e||r,s)}function Xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||kp,s)}function qv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Hp,s)}function Yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||zp,s)}function Zv(n){switch(n){case 5126:return Cv;case 35664:return Pv;case 35665:return Iv;case 35666:return Lv;case 35674:return Dv;case 35675:return Uv;case 35676:return Nv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return zv;case 5125:return kv;case 36294:return Hv;case 36295:return Vv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}function $v(n,e){n.uniform1fv(this.addr,e)}function Jv(n,e){let t=Yr(e,this.size,2);n.uniform2fv(this.addr,t)}function Kv(n,e){let t=Yr(e,this.size,3);n.uniform3fv(this.addr,t)}function jv(n,e){let t=Yr(e,this.size,4);n.uniform4fv(this.addr,t)}function Qv(n,e){let t=Yr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function e_(n,e){let t=Yr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function t_(n,e){let t=Yr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function n_(n,e){n.uniform1iv(this.addr,e)}function i_(n,e){n.uniform2iv(this.addr,e)}function s_(n,e){n.uniform3iv(this.addr,e)}function r_(n,e){n.uniform4iv(this.addr,e)}function o_(n,e){n.uniform1uiv(this.addr,e)}function a_(n,e){n.uniform2uiv(this.addr,e)}function l_(n,e){n.uniform3uiv(this.addr,e)}function c_(n,e){n.uniform4uiv(this.addr,e)}function u_(n,e,t){let i=this.cache,s=e.length,r=Pl(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Bp,r[o])}function h_(n,e,t){let i=this.cache,s=e.length,r=Pl(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||kp,r[o])}function d_(n,e,t){let i=this.cache,s=e.length,r=Pl(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Hp,r[o])}function f_(n,e,t){let i=this.cache,s=e.length,r=Pl(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zp,r[o])}function p_(n){switch(n){case 5126:return $v;case 35664:return Jv;case 35665:return Kv;case 35666:return jv;case 35674:return Qv;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}var Yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zv(t.type)}},Zu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p_(t.type)}},$u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function Jf(n,e){n.seq.push(e),n.map[e.id]=e}function m_(n,e,t){let i=n.name,s=i.length;for(Kc.lastIndex=0;;){let r=Kc.exec(i),o=Kc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jf(t,c===void 0?new Yu(a,n,e):new Zu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new $u(a),Jf(t,h)),t=h}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);m_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Kf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var g_=37297,x_=0;function v_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var jf=new qe;function __(n){ct._getMatrix(jf,ct.workingColorSpace,n);let e=`mat3( ${jf.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Cl:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+v_(n.getShaderSource(e),o)}else return s}function y_(n,e){let t=__(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function M_(n,e){let t;switch(e){case q0:t="Linear";break;case Y0:t="Reinhard";break;case Z0:t="Cineon";break;case $0:t="ACESFilmic";break;case K0:t="AgX";break;case j0:t="Neutral";break;case J0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ha=new L;function b_(){ct.getLuminanceCoefficients(Ha);let n=Ha.x.toFixed(4),e=Ha.y.toFixed(4),t=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function E_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function w_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ro(n){return n!==""}function ep(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ju(n){return n.replace(T_,R_)}var A_=new Map;function R_(n,e){let t=$e[e];if(t===void 0){let i=A_.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ju(t)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(n){return n.replace(C_,P_)}function P_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ip(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function I_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ah?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function L_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cr:case Pr:e="ENVMAP_TYPE_CUBE";break;case Rl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function D_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Pr&&(e="ENVMAP_MODE_REFRACTION"),e}function U_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Mp:e="ENVMAP_BLENDING_MULTIPLY";break;case W0:e="ENVMAP_BLENDING_MIX";break;case X0:e="ENVMAP_BLENDING_ADD";break}return e}function N_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function F_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=I_(t),c=L_(t),u=D_(t),h=U_(t),m=N_(t),d=S_(t),v=E_(r),g=s.createProgram(),p,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ro).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ro).join(`
`),f.length>0&&(f+=`
`)):(p=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),f=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?$e.tonemapping_pars_fragment:"",t.toneMapping!==pi?M_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,y_("linearToOutputTexel",t.outputColorSpace),b_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ro).join(`
`)),o=Ju(o),o=ep(o,t),o=tp(o,t),a=Ju(a),a=ep(a,t),a=tp(a,t),o=np(o),a=np(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=_+p+o,b=_+f+a,P=Kf(s,s.VERTEX_SHADER,M),A=Kf(s,s.FRAGMENT_SHADER,b);s.attachShader(g,P),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(D){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(P).trim(),W=s.getShaderInfoLog(A).trim(),y=!0,N=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,P,A);else{let $=Qf(s,P,"vertex"),V=Qf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+$+`
`+V)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(U===""||W==="")&&(N=!1);N&&(D.diagnostics={runnable:y,programLog:H,vertexShader:{log:U,prefix:p},fragmentShader:{log:W,prefix:f}})}s.deleteShader(P),s.deleteShader(A),C=new Ar(s,g),E=w_(s,g)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,g_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=A,this}var O_=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ju(e),t.set(e,i)),i}},ju=class{constructor(e){this.id=O_++,this.code=e,this.usedTimes=0}};function B_(n,e,t,i,s,r,o){let a=new ol,l=new Ku,c=new Set,u=[],h=s.logarithmicDepthBuffer,m=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,S,D,H,U){let W=H.fog,y=U.geometry,N=E.isMeshStandardMaterial?H.environment:null,$=(E.isMeshStandardMaterial?t:e).get(E.envMap||N),V=$&&$.mapping===Rl?$.image.height:null,se=v[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let K=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,he=K!==void 0?K.length:0,Be=0;y.morphAttributes.position!==void 0&&(Be=1),y.morphAttributes.normal!==void 0&&(Be=2),y.morphAttributes.color!==void 0&&(Be=3);let Ke,J,oe,ye;if(se){let Mt=di[se];Ke=Mt.vertexShader,J=Mt.fragmentShader}else Ke=E.vertexShader,J=E.fragmentShader,l.update(E),oe=l.getVertexShaderID(E),ye=l.getFragmentShaderID(E);let de=n.getRenderTarget(),Ne=n.state.buffers.depth.getReversed(),Ve=U.isInstancedMesh===!0,Qe=U.isBatchedMesh===!0,Gt=!!E.map,at=!!E.matcap,$t=!!$,k=!!E.aoMap,zn=!!E.lightMap,it=!!E.bumpMap,st=!!E.normalMap,Fe=!!E.displacementMap,Dt=!!E.emissiveMap,Ue=!!E.metalnessMap,I=!!E.roughnessMap,w=E.anisotropy>0,G=E.clearcoat>0,Q=E.dispersion>0,te=E.iridescence>0,j=E.sheen>0,Ie=E.transmission>0,me=w&&!!E.anisotropyMap,Me=G&&!!E.clearcoatMap,lt=G&&!!E.clearcoatNormalMap,re=G&&!!E.clearcoatRoughnessMap,be=te&&!!E.iridescenceMap,Oe=te&&!!E.iridescenceThicknessMap,ke=j&&!!E.sheenColorMap,Se=j&&!!E.sheenRoughnessMap,rt=!!E.specularMap,Ze=!!E.specularColorMap,Rt=!!E.specularIntensityMap,O=Ie&&!!E.transmissionMap,pe=Ie&&!!E.thicknessMap,Z=!!E.gradientMap,ee=!!E.alphaMap,ve=E.alphaTest>0,ge=!!E.alphaHash,We=!!E.extensions,Xt=pi;E.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Xt=n.toneMapping);let pn={shaderID:se,shaderType:E.type,shaderName:E.name,vertexShader:Ke,fragmentShader:J,defines:E.defines,customVertexShaderID:oe,customFragmentShaderID:ye,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Qe,batchingColor:Qe&&U._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&U.instanceColor!==null,instancingMorph:Ve&&U.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:qr,alphaToCoverage:!!E.alphaToCoverage,map:Gt,matcap:at,envMap:$t,envMapMode:$t&&$.mapping,envMapCubeUVHeight:V,aoMap:k,lightMap:zn,bumpMap:it,normalMap:st,displacementMap:m&&Fe,emissiveMap:Dt,normalMapObjectSpace:st&&E.normalMapType===ng,normalMapTangentSpace:st&&E.normalMapType===Lp,metalnessMap:Ue,roughnessMap:I,anisotropy:w,anisotropyMap:me,clearcoat:G,clearcoatMap:Me,clearcoatNormalMap:lt,clearcoatRoughnessMap:re,dispersion:Q,iridescence:te,iridescenceMap:be,iridescenceThicknessMap:Oe,sheen:j,sheenColorMap:ke,sheenRoughnessMap:Se,specularMap:rt,specularColorMap:Ze,specularIntensityMap:Rt,transmission:Ie,transmissionMap:O,thicknessMap:pe,gradientMap:Z,opaque:E.transparent===!1&&E.blending===Er&&E.alphaToCoverage===!1,alphaMap:ee,alphaTest:ve,alphaHash:ge,combine:E.combine,mapUv:Gt&&g(E.map.channel),aoMapUv:k&&g(E.aoMap.channel),lightMapUv:zn&&g(E.lightMap.channel),bumpMapUv:it&&g(E.bumpMap.channel),normalMapUv:st&&g(E.normalMap.channel),displacementMapUv:Fe&&g(E.displacementMap.channel),emissiveMapUv:Dt&&g(E.emissiveMap.channel),metalnessMapUv:Ue&&g(E.metalnessMap.channel),roughnessMapUv:I&&g(E.roughnessMap.channel),anisotropyMapUv:me&&g(E.anisotropyMap.channel),clearcoatMapUv:Me&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:lt&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Se&&g(E.sheenRoughnessMap.channel),specularMapUv:rt&&g(E.specularMap.channel),specularColorMapUv:Ze&&g(E.specularColorMap.channel),specularIntensityMapUv:Rt&&g(E.specularIntensityMap.channel),transmissionMapUv:O&&g(E.transmissionMap.channel),thicknessMapUv:pe&&g(E.thicknessMap.channel),alphaMapUv:ee&&g(E.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(st||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!y.attributes.uv&&(Gt||ee),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ne,skinning:U.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Be,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Gt&&E.map.isVideoTexture===!0&&ct.getTransfer(E.map.colorSpace)===St,decodeVideoTextureEmissive:Dt&&E.emissiveMap.isVideoTexture===!0&&ct.getTransfer(E.emissiveMap.colorSpace)===St,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Tn,flipSided:E.side===hn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:We&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&E.extensions.multiDraw===!0||Qe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return pn.vertexUv1s=c.has(1),pn.vertexUv2s=c.has(2),pn.vertexUv3s=c.has(3),c.clear(),pn}function f(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)S.push(D),S.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(_(S,E),M(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function _(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function M(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function b(E){let S=v[E.type],D;if(S){let H=di[S];D=Rg.clone(H.uniforms)}else D=E.uniforms;return D}function P(E,S){let D;for(let H=0,U=u.length;H<U;H++){let W=u[H];if(W.cacheKey===S){D=W,++D.usedTimes;break}}return D===void 0&&(D=new F_(n,S,E,r),u.push(D)),D}function A(E){if(--E.usedTimes===0){let S=u.indexOf(E);u[S]=u[u.length-1],u.pop(),E.destroy()}}function R(E){l.remove(E)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:b,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:u,dispose:C}}function z_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function k_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function sp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,m,d,v,g,p){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:m,material:d,groupOrder:v,renderOrder:h.renderOrder,z:g,group:p},n[e]=f):(f.id=h.id,f.object=h,f.geometry=m,f.material=d,f.groupOrder=v,f.renderOrder=h.renderOrder,f.z=g,f.group=p),e++,f}function a(h,m,d,v,g,p){let f=o(h,m,d,v,g,p);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):t.push(f)}function l(h,m,d,v,g,p){let f=o(h,m,d,v,g,p);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,m){t.length>1&&t.sort(h||k_),i.length>1&&i.sort(m||sp),s.length>1&&s.sort(m||sp)}function u(){for(let h=e,m=n.length;h<m;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function H_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new rp,n.set(i,[o])):s>=r.length?(o=new rp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function V_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new _e};break;case"SpotLight":t={position:new L,direction:new L,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function G_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var W_=0;function X_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function q_(n){let e=new V_,t=G_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new tt,o=new tt;function a(c){let u=0,h=0,m=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,v=0,g=0,p=0,f=0,_=0,M=0,b=0,P=0,A=0,R=0;c.sort(X_);for(let E=0,S=c.length;E<S;E++){let D=c[E],H=D.color,U=D.intensity,W=D.distance,y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=H.r*U,h+=H.g*U,m+=H.b*U;else if(D.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(D.sh.coefficients[N],U);R++}else if(D.isDirectionalLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,V=t.get(D);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.directionalShadow[d]=V,i.directionalShadowMap[d]=y,i.directionalShadowMatrix[d]=D.shadow.matrix,_++}i.directional[d]=N,d++}else if(D.isSpotLight){let N=e.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(H).multiplyScalar(U),N.distance=W,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,i.spot[g]=N;let $=D.shadow;if(D.map&&(i.spotLightMap[P]=D.map,P++,$.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[g]=$.matrix,D.castShadow){let V=t.get(D);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.spotShadow[g]=V,i.spotShadowMap[g]=y,b++}g++}else if(D.isRectAreaLight){let N=e.get(D);N.color.copy(H).multiplyScalar(U),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),i.rectArea[p]=N,p++}else if(D.isPointLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){let $=D.shadow,V=t.get(D);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,i.pointShadow[v]=V,i.pointShadowMap[v]=y,i.pointShadowMatrix[v]=D.shadow.matrix,M++}i.point[v]=N,v++}else if(D.isHemisphereLight){let N=e.get(D);N.skyColor.copy(D.color).multiplyScalar(U),N.groundColor.copy(D.groundColor).multiplyScalar(U),i.hemi[f]=N,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=m;let C=i.hash;(C.directionalLength!==d||C.pointLength!==v||C.spotLength!==g||C.rectAreaLength!==p||C.hemiLength!==f||C.numDirectionalShadows!==_||C.numPointShadows!==M||C.numSpotShadows!==b||C.numSpotMaps!==P||C.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=p,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=b+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,C.directionalLength=d,C.pointLength=v,C.spotLength=g,C.rectAreaLength=p,C.hemiLength=f,C.numDirectionalShadows=_,C.numPointShadows=M,C.numSpotShadows=b,C.numSpotMaps=P,C.numLightProbes=R,i.version=W_++)}function l(c,u){let h=0,m=0,d=0,v=0,g=0,p=u.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let M=c[f];if(M.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(M.isSpotLight){let b=i.spot[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(M.isRectAreaLight){let b=i.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let b=i.point[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function op(n){let e=new q_(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Y_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new op(n),e.set(s,[a])):r>=o.length?(a=new op(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Qu=class extends ki{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eh=class extends ki{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`;function J_(n,e,t){let i=new No,s=new fe,r=new fe,o=new Et,a=new Qu({depthPacking:tg}),l=new eh,c={},u=t.maxTextureSize,h={[ls]:hn,[hn]:ls,[Tn]:Tn},m=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Z_,fragmentShader:$_}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let v=new ft;v.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ce(v,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yp;let f=this.type;this.render=function(A,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let E=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),H=n.state;H.setBlending(as),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let U=f!==Ii&&this.type===Ii,W=f===Ii&&this.type!==Ii;for(let y=0,N=A.length;y<N;y++){let $=A[y],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let se=V.getFrameExtents();if(s.multiply(se),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,V.mapSize.y=r.y)),V.map===null||U===!0||W===!0){let he=this.type!==Ii?{minFilter:Dn,magFilter:Dn}:{};V.map!==null&&V.map.dispose(),V.map=new xn(s.x,s.y,he),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let K=V.getViewportCount();for(let he=0;he<K;he++){let Be=V.getViewport(he);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),H.viewport(o),V.updateMatrices($,he),i=V.getFrustum(),b(R,C,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===Ii&&_(V,C),V.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(E,S,D)};function _(A,R){let C=e.update(g);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new xn(s.x,s.y)),m.uniforms.shadow_pass.value=A.map.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,C,m,g,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,C,d,g,null)}function M(A,R,C,E){let S=null,D=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=C.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=S.uuid,U=R.uuid,W=c[H];W===void 0&&(W={},c[H]=W);let y=W[U];y===void 0&&(y=S.clone(),W[U]=y,R.addEventListener("dispose",P)),S=y}if(S.visible=R.visible,S.wireframe=R.wireframe,E===Ii?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=n.properties.get(S);H.light=C}return S}function b(A,R,C,E,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Ii)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let U=e.update(A),W=A.material;if(Array.isArray(W)){let y=U.groups;for(let N=0,$=y.length;N<$;N++){let V=y[N],se=W[V.materialIndex];if(se&&se.visible){let K=M(A,se,E,S);A.onBeforeShadow(n,A,R,C,U,K,V),n.renderBufferDirect(C,null,U,K,A,V),A.onAfterShadow(n,A,R,C,U,K,V)}}}else if(W.visible){let y=M(A,W,E,S);A.onBeforeShadow(n,A,R,C,U,y,null),n.renderBufferDirect(C,null,U,y,A,null),A.onAfterShadow(n,A,R,C,U,y,null)}}let H=A.children;for(let U=0,W=H.length;U<W;U++)b(H[U],R,C,E,S)}function P(A){A.target.removeEventListener("dispose",P);for(let C in c){let E=c[C],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var K_={[ou]:au,[lu]:hu,[cu]:du,[Rr]:uu,[au]:ou,[hu]:lu,[du]:cu,[uu]:Rr};function j_(n,e){function t(){let O=!1,pe=new Et,Z=null,ee=new Et(0,0,0,0);return{setMask:function(ve){Z!==ve&&!O&&(n.colorMask(ve,ve,ve,ve),Z=ve)},setLocked:function(ve){O=ve},setClear:function(ve,ge,We,Xt,pn){pn===!0&&(ve*=Xt,ge*=Xt,We*=Xt),pe.set(ve,ge,We,Xt),ee.equals(pe)===!1&&(n.clearColor(ve,ge,We,Xt),ee.copy(pe))},reset:function(){O=!1,Z=null,ee.set(-1,0,0,0)}}}function i(){let O=!1,pe=!1,Z=null,ee=null,ve=null;return{setReversed:function(ge){if(pe!==ge){let We=e.get("EXT_clip_control");pe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let Xt=ve;ve=null,this.setClear(Xt)}pe=ge},getReversed:function(){return pe},setTest:function(ge){ge?de(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(ge){Z!==ge&&!O&&(n.depthMask(ge),Z=ge)},setFunc:function(ge){if(pe&&(ge=K_[ge]),ee!==ge){switch(ge){case ou:n.depthFunc(n.NEVER);break;case au:n.depthFunc(n.ALWAYS);break;case lu:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case cu:n.depthFunc(n.EQUAL);break;case uu:n.depthFunc(n.GEQUAL);break;case hu:n.depthFunc(n.GREATER);break;case du:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=ge}},setLocked:function(ge){O=ge},setClear:function(ge){ve!==ge&&(pe&&(ge=1-ge),n.clearDepth(ge),ve=ge)},reset:function(){O=!1,Z=null,ee=null,ve=null,pe=!1}}}function s(){let O=!1,pe=null,Z=null,ee=null,ve=null,ge=null,We=null,Xt=null,pn=null;return{setTest:function(Mt){O||(Mt?de(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(Mt){pe!==Mt&&!O&&(n.stencilMask(Mt),pe=Mt)},setFunc:function(Mt,Kn,Ei){(Z!==Mt||ee!==Kn||ve!==Ei)&&(n.stencilFunc(Mt,Kn,Ei),Z=Mt,ee=Kn,ve=Ei)},setOp:function(Mt,Kn,Ei){(ge!==Mt||We!==Kn||Xt!==Ei)&&(n.stencilOp(Mt,Kn,Ei),ge=Mt,We=Kn,Xt=Ei)},setLocked:function(Mt){O=Mt},setClear:function(Mt){pn!==Mt&&(n.clearStencil(Mt),pn=Mt)},reset:function(){O=!1,pe=null,Z=null,ee=null,ve=null,ge=null,We=null,Xt=null,pn=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},m=new WeakMap,d=[],v=null,g=!1,p=null,f=null,_=null,M=null,b=null,P=null,A=null,R=new _e(0,0,0),C=0,E=!1,S=null,D=null,H=null,U=null,W=null,y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,$=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=$>=2);let se=null,K={},he=n.getParameter(n.SCISSOR_BOX),Be=n.getParameter(n.VIEWPORT),Ke=new Et().fromArray(he),J=new Et().fromArray(Be);function oe(O,pe,Z,ee){let ve=new Uint8Array(4),ge=n.createTexture();n.bindTexture(O,ge),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<Z;We++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(pe+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ge}let ye={};ye[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(n.DEPTH_TEST),o.setFunc(Rr),it(!1),st(cf),de(n.CULL_FACE),k(as);function de(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function Ne(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Ve(O,pe){return h[O]!==pe?(n.bindFramebuffer(O,pe),h[O]=pe,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=pe),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function Qe(O,pe){let Z=d,ee=!1;if(O){Z=m.get(pe),Z===void 0&&(Z=[],m.set(pe,Z));let ve=O.textures;if(Z.length!==ve.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,We=ve.length;ge<We;ge++)Z[ge]=n.COLOR_ATTACHMENT0+ge;Z.length=ve.length,ee=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ee=!0);ee&&n.drawBuffers(Z)}function Gt(O){return v!==O?(n.useProgram(O),v=O,!0):!1}let at={[Us]:n.FUNC_ADD,[A0]:n.FUNC_SUBTRACT,[R0]:n.FUNC_REVERSE_SUBTRACT};at[C0]=n.MIN,at[P0]=n.MAX;let $t={[I0]:n.ZERO,[L0]:n.ONE,[D0]:n.SRC_COLOR,[su]:n.SRC_ALPHA,[z0]:n.SRC_ALPHA_SATURATE,[O0]:n.DST_COLOR,[N0]:n.DST_ALPHA,[U0]:n.ONE_MINUS_SRC_COLOR,[ru]:n.ONE_MINUS_SRC_ALPHA,[B0]:n.ONE_MINUS_DST_COLOR,[F0]:n.ONE_MINUS_DST_ALPHA,[k0]:n.CONSTANT_COLOR,[H0]:n.ONE_MINUS_CONSTANT_COLOR,[V0]:n.CONSTANT_ALPHA,[G0]:n.ONE_MINUS_CONSTANT_ALPHA};function k(O,pe,Z,ee,ve,ge,We,Xt,pn,Mt){if(O===as){g===!0&&(Ne(n.BLEND),g=!1);return}if(g===!1&&(de(n.BLEND),g=!0),O!==T0){if(O!==p||Mt!==E){if((f!==Us||b!==Us)&&(n.blendEquation(n.FUNC_ADD),f=Us,b=Us),Mt)switch(O){case Er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gn:n.blendFunc(n.ONE,n.ONE);break;case uf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case uf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,M=null,P=null,A=null,R.set(0,0,0),C=0,p=O,E=Mt}return}ve=ve||pe,ge=ge||Z,We=We||ee,(pe!==f||ve!==b)&&(n.blendEquationSeparate(at[pe],at[ve]),f=pe,b=ve),(Z!==_||ee!==M||ge!==P||We!==A)&&(n.blendFuncSeparate($t[Z],$t[ee],$t[ge],$t[We]),_=Z,M=ee,P=ge,A=We),(Xt.equals(R)===!1||pn!==C)&&(n.blendColor(Xt.r,Xt.g,Xt.b,pn),R.copy(Xt),C=pn),p=O,E=!1}function zn(O,pe){O.side===Tn?Ne(n.CULL_FACE):de(n.CULL_FACE);let Z=O.side===hn;pe&&(Z=!Z),it(Z),O.blending===Er&&O.transparent===!1?k(as):k(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ee=O.stencilWrite;a.setTest(ee),ee&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Dt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(O){S!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),S=O)}function st(O){O!==E0?(de(n.CULL_FACE),O!==D&&(O===cf?n.cullFace(n.BACK):O===w0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),D=O}function Fe(O){O!==H&&(N&&n.lineWidth(O),H=O)}function Dt(O,pe,Z){O?(de(n.POLYGON_OFFSET_FILL),(U!==pe||W!==Z)&&(n.polygonOffset(pe,Z),U=pe,W=Z)):Ne(n.POLYGON_OFFSET_FILL)}function Ue(O){O?de(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function I(O){O===void 0&&(O=n.TEXTURE0+y-1),se!==O&&(n.activeTexture(O),se=O)}function w(O,pe,Z){Z===void 0&&(se===null?Z=n.TEXTURE0+y-1:Z=se);let ee=K[Z];ee===void 0&&(ee={type:void 0,texture:void 0},K[Z]=ee),(ee.type!==O||ee.texture!==pe)&&(se!==Z&&(n.activeTexture(Z),se=Z),n.bindTexture(O,pe||ye[O]),ee.type=O,ee.texture=pe)}function G(){let O=K[se];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Oe(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ke(O){Ke.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Ke.copy(O))}function Se(O){J.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),J.copy(O))}function rt(O,pe){let Z=c.get(pe);Z===void 0&&(Z=new WeakMap,c.set(pe,Z));let ee=Z.get(O);ee===void 0&&(ee=n.getUniformBlockIndex(pe,O.name),Z.set(O,ee))}function Ze(O,pe){let ee=c.get(pe).get(O);l.get(pe)!==ee&&(n.uniformBlockBinding(pe,ee,O.__bindingPointIndex),l.set(pe,ee))}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},se=null,K={},h={},m=new WeakMap,d=[],v=null,g=!1,p=null,f=null,_=null,M=null,b=null,P=null,A=null,R=new _e(0,0,0),C=0,E=!1,S=null,D=null,H=null,U=null,W=null,Ke.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Ne,bindFramebuffer:Ve,drawBuffers:Qe,useProgram:Gt,setBlending:k,setMaterial:zn,setFlipSided:it,setCullFace:st,setLineWidth:Fe,setPolygonOffset:Dt,setScissorTest:Ue,activeTexture:I,bindTexture:w,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:te,texImage2D:be,texImage3D:Oe,updateUBOMapping:rt,uniformBlockBinding:Ze,texStorage2D:lt,texStorage3D:re,texSubImage2D:j,texSubImage3D:Ie,compressedTexSubImage2D:me,compressedTexSubImage3D:Me,scissor:ke,viewport:Se,reset:Rt}}function ap(n,e,t,i){let s=Q_(i);switch(t){case Tp:return n*e;case Rp:return n*e;case Cp:return n*e*2;case Ho:return n*e/s.components*s.byteLength;case Ih:return n*e/s.components*s.byteLength;case Pp:return n*e*2/s.components*s.byteLength;case Lh:return n*e*2/s.components*s.byteLength;case Ap:return n*e*3/s.components*s.byteLength;case ni:return n*e*4/s.components*s.byteLength;case Dh:return n*e*4/s.components*s.byteLength;case $a:case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xu:case _u:return Math.max(n,16)*Math.max(e,8)/4;case gu:case vu:return Math.max(n,8)*Math.max(e,8)/2;case yu:case Mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Au:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Pu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Lu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Du:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Uu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Nu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qa:case Ou:case Bu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ip:case zu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ku:case Hu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Q_(n){switch(n){case Fi:case Sp:return{byteLength:1,components:1};case Lo:case Ep:case Vs:return{byteLength:2,components:1};case Ch:case Ph:return{byteLength:2,components:4};case Oi:case Rh:case fi:return{byteLength:4,components:1};case wp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function ey(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,u=new WeakMap,h,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,w){return d?new OffscreenCanvas(I,w):il("canvas")}function g(I,w,G){let Q=1,te=Ue(I);if((te.width>G||te.height>G)&&(Q=G/Math.max(te.width,te.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let j=Math.floor(Q*te.width),Ie=Math.floor(Q*te.height);h===void 0&&(h=v(j,Ie));let me=w?v(j,Ie):h;return me.width=j,me.height=Ie,me.getContext("2d").drawImage(I,0,0,j,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+j+"x"+Ie+")."),me}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function p(I){return I.generateMipmaps}function f(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,w,G,Q,te=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=w;if(w===n.RED&&(G===n.FLOAT&&(j=n.R32F),G===n.HALF_FLOAT&&(j=n.R16F),G===n.UNSIGNED_BYTE&&(j=n.R8)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.R8UI),G===n.UNSIGNED_SHORT&&(j=n.R16UI),G===n.UNSIGNED_INT&&(j=n.R32UI),G===n.BYTE&&(j=n.R8I),G===n.SHORT&&(j=n.R16I),G===n.INT&&(j=n.R32I)),w===n.RG&&(G===n.FLOAT&&(j=n.RG32F),G===n.HALF_FLOAT&&(j=n.RG16F),G===n.UNSIGNED_BYTE&&(j=n.RG8)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RG8UI),G===n.UNSIGNED_SHORT&&(j=n.RG16UI),G===n.UNSIGNED_INT&&(j=n.RG32UI),G===n.BYTE&&(j=n.RG8I),G===n.SHORT&&(j=n.RG16I),G===n.INT&&(j=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGB8UI),G===n.UNSIGNED_SHORT&&(j=n.RGB16UI),G===n.UNSIGNED_INT&&(j=n.RGB32UI),G===n.BYTE&&(j=n.RGB8I),G===n.SHORT&&(j=n.RGB16I),G===n.INT&&(j=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),G===n.UNSIGNED_INT&&(j=n.RGBA32UI),G===n.BYTE&&(j=n.RGBA8I),G===n.SHORT&&(j=n.RGBA16I),G===n.INT&&(j=n.RGBA32I)),w===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),w===n.RGBA){let Ie=te?Cl:ct.getTransfer(Q);G===n.FLOAT&&(j=n.RGBA32F),G===n.HALF_FLOAT&&(j=n.RGBA16F),G===n.UNSIGNED_BYTE&&(j=Ie===St?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function b(I,w){let G;return I?w===null||w===Oi||w===Lr?G=n.DEPTH24_STENCIL8:w===fi?G=n.DEPTH32F_STENCIL8:w===Lo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Oi||w===Lr?G=n.DEPTH_COMPONENT24:w===fi?G=n.DEPTH_COMPONENT32F:w===Lo&&(G=n.DEPTH_COMPONENT16),G}function P(I,w){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Dn&&I.minFilter!==bn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function A(I){let w=I.target;w.removeEventListener("dispose",A),C(w),w.isVideoTexture&&u.delete(w)}function R(I){let w=I.target;w.removeEventListener("dispose",R),S(w)}function C(I){let w=i.get(I);if(w.__webglInit===void 0)return;let G=I.source,Q=m.get(G);if(Q){let te=Q[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&E(I),Object.keys(Q).length===0&&m.delete(G)}i.remove(I)}function E(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let G=I.source,Q=m.get(G);delete Q[w.__cacheKey],o.memory.textures--}function S(I){let w=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let te=0;te<w.__webglFramebuffer[Q].length;te++)n.deleteFramebuffer(w.__webglFramebuffer[Q][te]);else n.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)n.deleteFramebuffer(w.__webglFramebuffer[Q]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=I.textures;for(let Q=0,te=G.length;Q<te;Q++){let j=i.get(G[Q]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(G[Q])}i.remove(I)}let D=0;function H(){D=0}function U(){let I=D;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function W(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function y(I,w){let G=i.get(I);if(I.isVideoTexture&&Fe(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,I,w);return}}t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function N(I,w){let G=i.get(I);if(I.version>0&&G.__version!==I.version){J(G,I,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function $(I,w){let G=i.get(I);if(I.version>0&&G.__version!==I.version){J(G,I,w);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function V(I,w){let G=i.get(I);if(I.version>0&&G.__version!==I.version){oe(G,I,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}let se={[Ir]:n.REPEAT,[Os]:n.CLAMP_TO_EDGE,[mu]:n.MIRRORED_REPEAT},K={[Dn]:n.NEAREST,[Q0]:n.NEAREST_MIPMAP_NEAREST,[Ma]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[bc]:n.LINEAR_MIPMAP_NEAREST,[Di]:n.LINEAR_MIPMAP_LINEAR},he={[ig]:n.NEVER,[cg]:n.ALWAYS,[sg]:n.LESS,[Dp]:n.LEQUAL,[rg]:n.EQUAL,[lg]:n.GEQUAL,[og]:n.GREATER,[ag]:n.NOTEQUAL};function Be(I,w){if(w.type===fi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===bn||w.magFilter===bc||w.magFilter===Ma||w.magFilter===Di||w.minFilter===bn||w.minFilter===bc||w.minFilter===Ma||w.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,se[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,se[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,se[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,K[w.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,K[w.minFilter]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,he[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dn||w.minFilter!==Ma&&w.minFilter!==Di||w.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ke(I,w){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",A));let Q=w.source,te=m.get(Q);te===void 0&&(te={},m.set(Q,te));let j=W(w);if(j!==I.__cacheKey){te[j]===void 0&&(te[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),te[j].usedTimes++;let Ie=te[I.__cacheKey];Ie!==void 0&&(te[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&E(w)),I.__cacheKey=j,I.__webglTexture=te[j].texture}return G}function J(I,w,G){let Q=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=n.TEXTURE_3D);let te=Ke(I,w),j=w.source;t.bindTexture(Q,I.__webglTexture,n.TEXTURE0+G);let Ie=i.get(j);if(j.version!==Ie.__version||te===!0){t.activeTexture(n.TEXTURE0+G);let me=ct.getPrimaries(ct.workingColorSpace),Me=w.colorSpace===os?null:ct.getPrimaries(w.colorSpace),lt=w.colorSpace===os||me===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let re=g(w.image,!1,s.maxTextureSize);re=Dt(w,re);let be=r.convert(w.format,w.colorSpace),Oe=r.convert(w.type),ke=M(w.internalFormat,be,Oe,w.colorSpace,w.isVideoTexture);Be(Q,w);let Se,rt=w.mipmaps,Ze=w.isVideoTexture!==!0,Rt=Ie.__version===void 0||te===!0,O=j.dataReady,pe=P(w,re);if(w.isDepthTexture)ke=b(w.format===Dr,w.type),Rt&&(Ze?t.texStorage2D(n.TEXTURE_2D,1,ke,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,ke,re.width,re.height,0,be,Oe,null));else if(w.isDataTexture)if(rt.length>0){Ze&&Rt&&t.texStorage2D(n.TEXTURE_2D,pe,ke,rt[0].width,rt[0].height);for(let Z=0,ee=rt.length;Z<ee;Z++)Se=rt[Z],Ze?O&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Se.width,Se.height,be,Oe,Se.data):t.texImage2D(n.TEXTURE_2D,Z,ke,Se.width,Se.height,0,be,Oe,Se.data);w.generateMipmaps=!1}else Ze?(Rt&&t.texStorage2D(n.TEXTURE_2D,pe,ke,re.width,re.height),O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,be,Oe,re.data)):t.texImage2D(n.TEXTURE_2D,0,ke,re.width,re.height,0,be,Oe,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ze&&Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ke,rt[0].width,rt[0].height,re.depth);for(let Z=0,ee=rt.length;Z<ee;Z++)if(Se=rt[Z],w.format!==ni)if(be!==null)if(Ze){if(O)if(w.layerUpdates.size>0){let ve=ap(Se.width,Se.height,w.format,w.type);for(let ge of w.layerUpdates){let We=Se.data.subarray(ge*ve/Se.data.BYTES_PER_ELEMENT,(ge+1)*ve/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,ge,Se.width,Se.height,1,be,We)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Se.width,Se.height,re.depth,be,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,ke,Se.width,Se.height,re.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Se.width,Se.height,re.depth,be,Oe,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Z,ke,Se.width,Se.height,re.depth,0,be,Oe,Se.data)}else{Ze&&Rt&&t.texStorage2D(n.TEXTURE_2D,pe,ke,rt[0].width,rt[0].height);for(let Z=0,ee=rt.length;Z<ee;Z++)Se=rt[Z],w.format!==ni?be!==null?Ze?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,Z,ke,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?O&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Se.width,Se.height,be,Oe,Se.data):t.texImage2D(n.TEXTURE_2D,Z,ke,Se.width,Se.height,0,be,Oe,Se.data)}else if(w.isDataArrayTexture)if(Ze){if(Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ke,re.width,re.height,re.depth),O)if(w.layerUpdates.size>0){let Z=ap(re.width,re.height,w.format,w.type);for(let ee of w.layerUpdates){let ve=re.data.subarray(ee*Z/re.data.BYTES_PER_ELEMENT,(ee+1)*Z/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,re.width,re.height,1,be,Oe,ve)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,be,Oe,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,re.width,re.height,re.depth,0,be,Oe,re.data);else if(w.isData3DTexture)Ze?(Rt&&t.texStorage3D(n.TEXTURE_3D,pe,ke,re.width,re.height,re.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,be,Oe,re.data)):t.texImage3D(n.TEXTURE_3D,0,ke,re.width,re.height,re.depth,0,be,Oe,re.data);else if(w.isFramebufferTexture){if(Rt)if(Ze)t.texStorage2D(n.TEXTURE_2D,pe,ke,re.width,re.height);else{let Z=re.width,ee=re.height;for(let ve=0;ve<pe;ve++)t.texImage2D(n.TEXTURE_2D,ve,ke,Z,ee,0,be,Oe,null),Z>>=1,ee>>=1}}else if(rt.length>0){if(Ze&&Rt){let Z=Ue(rt[0]);t.texStorage2D(n.TEXTURE_2D,pe,ke,Z.width,Z.height)}for(let Z=0,ee=rt.length;Z<ee;Z++)Se=rt[Z],Ze?O&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,be,Oe,Se):t.texImage2D(n.TEXTURE_2D,Z,ke,be,Oe,Se);w.generateMipmaps=!1}else if(Ze){if(Rt){let Z=Ue(re);t.texStorage2D(n.TEXTURE_2D,pe,ke,Z.width,Z.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Oe,re)}else t.texImage2D(n.TEXTURE_2D,0,ke,be,Oe,re);p(w)&&f(Q),Ie.__version=j.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function oe(I,w,G){if(w.image.length!==6)return;let Q=Ke(I,w),te=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let j=i.get(te);if(te.version!==j.__version||Q===!0){t.activeTexture(n.TEXTURE0+G);let Ie=ct.getPrimaries(ct.workingColorSpace),me=w.colorSpace===os?null:ct.getPrimaries(w.colorSpace),Me=w.colorSpace===os||Ie===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let lt=w.isCompressedTexture||w.image[0].isCompressedTexture,re=w.image[0]&&w.image[0].isDataTexture,be=[];for(let ee=0;ee<6;ee++)!lt&&!re?be[ee]=g(w.image[ee],!0,s.maxCubemapSize):be[ee]=re?w.image[ee].image:w.image[ee],be[ee]=Dt(w,be[ee]);let Oe=be[0],ke=r.convert(w.format,w.colorSpace),Se=r.convert(w.type),rt=M(w.internalFormat,ke,Se,w.colorSpace),Ze=w.isVideoTexture!==!0,Rt=j.__version===void 0||Q===!0,O=te.dataReady,pe=P(w,Oe);Be(n.TEXTURE_CUBE_MAP,w);let Z;if(lt){Ze&&Rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,rt,Oe.width,Oe.height);for(let ee=0;ee<6;ee++){Z=be[ee].mipmaps;for(let ve=0;ve<Z.length;ve++){let ge=Z[ve];w.format!==ni?ke!==null?Ze?O&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,0,0,ge.width,ge.height,ke,ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,rt,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,0,0,ge.width,ge.height,ke,Se,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,rt,ge.width,ge.height,0,ke,Se,ge.data)}}}else{if(Z=w.mipmaps,Ze&&Rt){Z.length>0&&pe++;let ee=Ue(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,rt,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(re){Ze?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,be[ee].width,be[ee].height,ke,Se,be[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,rt,be[ee].width,be[ee].height,0,ke,Se,be[ee].data);for(let ve=0;ve<Z.length;ve++){let We=Z[ve].image[ee].image;Ze?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,0,0,We.width,We.height,ke,Se,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,rt,We.width,We.height,0,ke,Se,We.data)}}else{Ze?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ke,Se,be[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,rt,ke,Se,be[ee]);for(let ve=0;ve<Z.length;ve++){let ge=Z[ve];Ze?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,0,0,ke,Se,ge.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,rt,ke,Se,ge.image[ee])}}}p(w)&&f(n.TEXTURE_CUBE_MAP),j.__version=te.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ye(I,w,G,Q,te,j){let Ie=r.convert(G.format,G.colorSpace),me=r.convert(G.type),Me=M(G.internalFormat,Ie,me,G.colorSpace),lt=i.get(w),re=i.get(G);if(re.__renderTarget=w,!lt.__hasExternalTextures){let be=Math.max(1,w.width>>j),Oe=Math.max(1,w.height>>j);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,j,Me,be,Oe,w.depth,0,Ie,me,null):t.texImage2D(te,j,Me,be,Oe,0,Ie,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),st(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,te,re.__webglTexture,0,it(w)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,te,re.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(I,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let Q=w.depthTexture,te=Q&&Q.isDepthTexture?Q.type:null,j=b(w.stencilBuffer,te),Ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=it(w);st(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,j,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,j,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,j,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,I)}else{let Q=w.textures;for(let te=0;te<Q.length;te++){let j=Q[te],Ie=r.convert(j.format,j.colorSpace),me=r.convert(j.type),Me=M(j.internalFormat,Ie,me,j.colorSpace),lt=it(w);G&&st(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,Me,w.width,w.height):st(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,Me,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Me,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),y(w.depthTexture,0);let te=Q.__webglTexture,j=it(w);if(w.depthTexture.format===wr)st(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(w.depthTexture.format===Dr)st(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ve(I){let w=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",te)};Q.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=Q}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ne(w.__webglFramebuffer,I)}else if(G){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=n.createRenderbuffer(),de(w.__webglDepthbuffer[Q],I,!1);else{let te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),de(w.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(I,w,G){let Q=i.get(I);w!==void 0&&ye(Q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ve(I)}function Gt(I){let w=I.texture,G=i.get(I),Q=i.get(w);I.addEventListener("dispose",R);let te=I.textures,j=I.isWebGLCubeRenderTarget===!0,Ie=te.length>1;if(Ie||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=w.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let me=0;me<6;me++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[me]=[];for(let Me=0;Me<w.mipmaps.length;Me++)G.__webglFramebuffer[me][Me]=n.createFramebuffer()}else G.__webglFramebuffer[me]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let me=0;me<w.mipmaps.length;me++)G.__webglFramebuffer[me]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let me=0,Me=te.length;me<Me;me++){let lt=i.get(te[me]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&st(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let me=0;me<te.length;me++){let Me=te[me];G.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[me]);let lt=r.convert(Me.format,Me.colorSpace),re=r.convert(Me.type),be=M(Me.internalFormat,lt,re,Me.colorSpace,I.isXRRenderTarget===!0),Oe=it(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,be,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,G.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),de(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Be(n.TEXTURE_CUBE_MAP,w);for(let me=0;me<6;me++)if(w.mipmaps&&w.mipmaps.length>0)for(let Me=0;Me<w.mipmaps.length;Me++)ye(G.__webglFramebuffer[me][Me],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Me);else ye(G.__webglFramebuffer[me],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);p(w)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let me=0,Me=te.length;me<Me;me++){let lt=te[me],re=i.get(lt);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),Be(n.TEXTURE_2D,lt),ye(G.__webglFramebuffer,I,lt,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,0),p(lt)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(me=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,Q.__webglTexture),Be(me,w),w.mipmaps&&w.mipmaps.length>0)for(let Me=0;Me<w.mipmaps.length;Me++)ye(G.__webglFramebuffer[Me],I,w,n.COLOR_ATTACHMENT0,me,Me);else ye(G.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,me,0);p(w)&&f(me),t.unbindTexture()}I.depthBuffer&&Ve(I)}function at(I){let w=I.textures;for(let G=0,Q=w.length;G<Q;G++){let te=w[G];if(p(te)){let j=_(I),Ie=i.get(te).__webglTexture;t.bindTexture(j,Ie),f(j),t.unbindTexture()}}}let $t=[],k=[];function zn(I){if(I.samples>0){if(st(I)===!1){let w=I.textures,G=I.width,Q=I.height,te=n.COLOR_BUFFER_BIT,j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(I),me=w.length>1;if(me)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Me]);let lt=i.get(w[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,G,Q,0,0,G,Q,te,n.NEAREST),l===!0&&($t.length=0,k.length=0,$t.push(n.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.resolveDepthBuffer===!1&&($t.push(j),k.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Me]);let lt=i.get(w[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,lt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function it(I){return Math.min(s.maxSamples,I.samples)}function st(I){let w=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Fe(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Dt(I,w){let G=I.colorSpace,Q=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==qr&&G!==os&&(ct.getTransfer(G)===St?(Q!==ni||te!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function Ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=H,this.setTexture2D=y,this.setTexture2DArray=N,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=Qe,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=zn,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=st}function ty(n,e){function t(i,s=os){let r,o=ct.getTransfer(s);if(i===Fi)return n.UNSIGNED_BYTE;if(i===Ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ph)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sp)return n.BYTE;if(i===Ep)return n.SHORT;if(i===Lo)return n.UNSIGNED_SHORT;if(i===Rh)return n.INT;if(i===Oi)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===Vs)return n.HALF_FLOAT;if(i===Tp)return n.ALPHA;if(i===Ap)return n.RGB;if(i===ni)return n.RGBA;if(i===Rp)return n.LUMINANCE;if(i===Cp)return n.LUMINANCE_ALPHA;if(i===wr)return n.DEPTH_COMPONENT;if(i===Dr)return n.DEPTH_STENCIL;if(i===Ho)return n.RED;if(i===Ih)return n.RED_INTEGER;if(i===Pp)return n.RG;if(i===Lh)return n.RG_INTEGER;if(i===Dh)return n.RGBA_INTEGER;if(i===$a||i===Ja||i===Ka||i===ja)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gu||i===xu||i===vu||i===_u)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_u)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yu||i===Mu||i===bu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yu||i===Mu)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bu)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Su||i===Eu||i===wu||i===Tu||i===Au||i===Ru||i===Cu||i===Pu||i===Iu||i===Lu||i===Du||i===Uu||i===Nu||i===Fu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Su)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eu)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wu)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tu)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Au)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ru)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cu)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pu)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Iu)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lu)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Du)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uu)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nu)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fu)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qa||i===Ou||i===Bu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Qa)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ip||i===zu||i===ku||i===Hu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ku)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var th=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Wt=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ny={type:"move"},Co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,i),f=this._getHandJoint(c,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),d=.02,v=.005;c.inputState.pinching&&m>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Un,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new qt({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ce(new Nr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends cs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,m=null,d=null,v=null,g=new nh,p=t.getContextAttributes(),f=null,_=null,M=[],b=[],P=new fe,A=null,R=new un;R.viewport=new Et;let C=new un;C.viewport=new Et;let E=[R,C],S=new th,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let oe=M[J];return oe===void 0&&(oe=new Co,M[J]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(J){let oe=M[J];return oe===void 0&&(oe=new Co,M[J]=oe),oe.getGripSpace()},this.getHand=function(J){let oe=M[J];return oe===void 0&&(oe=new Co,M[J]=oe),oe.getHandSpace()};function U(J){let oe=b.indexOf(J.inputSource);if(oe===-1)return;let ye=M[oe];ye!==void 0&&(ye.update(J.inputSource,J.frame,c||o),ye.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",y);for(let J=0;J<M.length;J++){let oe=b[J];oe!==null&&(b[J]=null,M[J].disconnect(oe))}D=null,H=null,g.reset(),e.setRenderTarget(f),d=null,m=null,h=null,s=null,_=null,Ke.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",W),s.addEventListener("inputsourceschange",y),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let oe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new xn(d.framebufferWidth,d.framebufferHeight,{format:ni,type:Fi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let oe=null,ye=null,de=null;p.depth&&(de=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=p.stencil?Dr:wr,ye=p.stencil?Lr:Oi);let Ne={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};h=new XRWebGLBinding(s,t),m=h.createProjectionLayer(Ne),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),_=new xn(m.textureWidth,m.textureHeight,{format:ni,type:Fi,depthTexture:new Or(m.textureWidth,m.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ke.setContext(s),Ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function y(J){for(let oe=0;oe<J.removed.length;oe++){let ye=J.removed[oe],de=b.indexOf(ye);de>=0&&(b[de]=null,M[de].disconnect(ye))}for(let oe=0;oe<J.added.length;oe++){let ye=J.added[oe],de=b.indexOf(ye);if(de===-1){for(let Ve=0;Ve<M.length;Ve++)if(Ve>=b.length){b.push(ye),de=Ve;break}else if(b[Ve]===null){b[Ve]=ye,de=Ve;break}if(de===-1)break}let Ne=M[de];Ne&&Ne.connect(ye)}}let N=new L,$=new L;function V(J,oe,ye){N.setFromMatrixPosition(oe.matrixWorld),$.setFromMatrixPosition(ye.matrixWorld);let de=N.distanceTo($),Ne=oe.projectionMatrix.elements,Ve=ye.projectionMatrix.elements,Qe=Ne[14]/(Ne[10]-1),Gt=Ne[14]/(Ne[10]+1),at=(Ne[9]+1)/Ne[5],$t=(Ne[9]-1)/Ne[5],k=(Ne[8]-1)/Ne[0],zn=(Ve[8]+1)/Ve[0],it=Qe*k,st=Qe*zn,Fe=de/(-k+zn),Dt=Fe*-k;if(oe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Dt),J.translateZ(Fe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ne[10]===-1)J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Ue=Qe+Fe,I=Gt+Fe,w=it-Dt,G=st+(de-Dt),Q=at*Gt/I*Ue,te=$t*Gt/I*Ue;J.projectionMatrix.makePerspective(w,G,Q,te,Ue,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function se(J,oe){oe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(oe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let oe=J.near,ye=J.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),S.near=C.near=R.near=oe,S.far=C.far=R.far=ye,(D!==S.near||H!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,H=S.far),R.layers.mask=J.layers.mask|2,C.layers.mask=J.layers.mask|4,S.layers.mask=R.layers.mask|C.layers.mask;let de=J.parent,Ne=S.cameras;se(S,de);for(let Ve=0;Ve<Ne.length;Ve++)se(Ne[Ve],de);Ne.length===2?V(S,R,C):S.projectionMatrix.copy(R.projectionMatrix),K(J,S,de)};function K(J,oe,ye){ye===null?J.matrix.copy(oe.matrixWorld):(J.matrix.copy(ye.matrixWorld),J.matrix.invert(),J.matrix.multiply(oe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=nl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(m===null&&d===null))return l},this.setFoveation=function(J){l=J,m!==null&&(m.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let he=null;function Be(J,oe){if(u=oe.getViewerPose(c||o),v=oe,u!==null){let ye=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let de=!1;ye.length!==S.cameras.length&&(S.cameras.length=0,de=!0);for(let Ve=0;Ve<ye.length;Ve++){let Qe=ye[Ve],Gt=null;if(d!==null)Gt=d.getViewport(Qe);else{let $t=h.getViewSubImage(m,Qe);Gt=$t.viewport,Ve===0&&(e.setRenderTargetTextures(_,$t.colorTexture,m.ignoreDepthValues?void 0:$t.depthStencilTexture),e.setRenderTarget(_))}let at=E[Ve];at===void 0&&(at=new un,at.layers.enable(Ve),at.viewport=new Et,E[Ve]=at),at.matrix.fromArray(Qe.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Qe.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Ve===0&&(S.matrix.copy(at.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),de===!0&&S.cameras.push(at)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let Ve=h.getDepthInformation(ye[0]);Ve&&Ve.isValid&&Ve.texture&&g.init(e,Ve,s.renderState)}}for(let ye=0;ye<M.length;ye++){let de=b[ye],Ne=M[ye];de!==null&&Ne!==void 0&&Ne.update(de,oe,c||o)}he&&he(J,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),v=null}let Ke=new Op;Ke.setAnimationLoop(Be),this.setAnimationLoop=function(J){he=J},this.dispose=function(){}}},Ls=new gi,ry=new tt;function oy(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Fp(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,_,M,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f)):f.isMeshStandardMaterial?(r(p,f),m(p,f),f.isMeshPhysicalMaterial&&d(p,f,b)):f.isMeshMatcapMaterial?(r(p,f),v(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),g(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,_,M):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===hn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===hn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let _=e.get(f),M=_.envMap,b=_.envMapRotation;M&&(p.envMap.value=M,Ls.copy(b),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),p.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(Ls)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,_,M){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*_,p.scale.value=M*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function m(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,_){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===hn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){let _=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ay(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let b=M.program;i.uniformBlockBinding(_,b)}function c(_,M){let b=s[_.id];b===void 0&&(v(_),b=u(_),s[_.id]=b,_.addEventListener("dispose",p));let P=M.program;i.updateUBOMapping(_,P);let A=e.render.frame;r[_.id]!==A&&(m(_),r[_.id]=A)}function u(_){let M=h();_.__bindingPointIndex=M;let b=n.createBuffer(),P=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,b),b}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(_){let M=s[_.id],b=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,R=b.length;A<R;A++){let C=Array.isArray(b[A])?b[A]:[b[A]];for(let E=0,S=C.length;E<S;E++){let D=C[E];if(d(D,A,E,P)===!0){let H=D.__offset,U=Array.isArray(D.value)?D.value:[D.value],W=0;for(let y=0;y<U.length;y++){let N=U[y],$=g(N);typeof N=="number"||typeof N=="boolean"?(D.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,H+W,D.__data)):N.isMatrix3?(D.__data[0]=N.elements[0],D.__data[1]=N.elements[1],D.__data[2]=N.elements[2],D.__data[3]=0,D.__data[4]=N.elements[3],D.__data[5]=N.elements[4],D.__data[6]=N.elements[5],D.__data[7]=0,D.__data[8]=N.elements[6],D.__data[9]=N.elements[7],D.__data[10]=N.elements[8],D.__data[11]=0):(N.toArray(D.__data,W),W+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,M,b,P){let A=_.value,R=M+"_"+b;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{let C=P[R];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return P[R]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function v(_){let M=_.uniforms,b=0,P=16;for(let R=0,C=M.length;R<C;R++){let E=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,D=E.length;S<D;S++){let H=E[S],U=Array.isArray(H.value)?H.value:[H.value];for(let W=0,y=U.length;W<y;W++){let N=U[W],$=g(N),V=b%P,se=V%$.boundary,K=V+se;b+=se,K!==0&&P-K<$.storage&&(b+=P-K),H.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=$.storage}}}let A=b%P;return A>0&&(b+=P-A),_.__size=b,_.__cache={},this}function g(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function p(_){let M=_.target;M.removeEventListener("dispose",p);let b=o.indexOf(M.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var hl=class{constructor(e={}){let{canvas:t=hg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let v=new Uint32Array(4),g=new Int32Array(4),p=null,f=null,_=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vn,this.toneMapping=pi,this.toneMappingExposure=1;let b=this,P=!1,A=0,R=0,C=null,E=-1,S=null,D=new Et,H=new Et,U=null,W=new _e(0),y=0,N=t.width,$=t.height,V=1,se=null,K=null,he=new Et(0,0,N,$),Be=new Et(0,0,N,$),Ke=!1,J=new No,oe=!1,ye=!1,de=new tt,Ne=new tt,Ve=new L,Qe=new Et,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function $t(){return C===null?V:1}let k=i;function zn(T,B){return t.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ge,!1),k===null){let B="webgl2";if(k=zn(B,T),k===null)throw zn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let it,st,Fe,Dt,Ue,I,w,G,Q,te,j,Ie,me,Me,lt,re,be,Oe,ke,Se,rt,Ze,Rt,O;function pe(){it=new Sv(k),it.init(),Ze=new ty(k,it),st=new xv(k,it,e,Ze),Fe=new j_(k,it),st.reverseDepthBuffer&&m&&Fe.buffers.depth.setReversed(!0),Dt=new Tv(k),Ue=new z_,I=new ey(k,it,Fe,Ue,st,Ze,Dt),w=new _v(b),G=new bv(b),Q=new Dg(k),Rt=new mv(k,Q),te=new Ev(k,Q,Dt,Rt),j=new Rv(k,te,Q,Dt),ke=new Av(k,st,I),re=new vv(Ue),Ie=new B_(b,w,G,it,st,Rt,re),me=new oy(b,Ue),Me=new H_,lt=new Y_(it),Oe=new pv(b,w,G,Fe,j,d,l),be=new J_(b,j,st),O=new ay(k,Dt,st,Fe),Se=new gv(k,it,Dt),rt=new wv(k,it,Dt),Dt.programs=Ie.programs,b.capabilities=st,b.extensions=it,b.properties=Ue,b.renderLists=Me,b.shadowMap=be,b.state=Fe,b.info=Dt}pe();let Z=new ih(b,k);this.xr=Z,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=it.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=it.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(N,$,!1))},this.getSize=function(T){return T.set(N,$)},this.setSize=function(T,B,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=T,$=B,t.width=Math.floor(T*V),t.height=Math.floor(B*V),X===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(N*V,$*V).floor()},this.setDrawingBufferSize=function(T,B,X){N=T,$=B,V=X,t.width=Math.floor(T*X),t.height=Math.floor(B*X),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(he)},this.setViewport=function(T,B,X,q){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,B,X,q),Fe.viewport(D.copy(he).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(Be)},this.setScissor=function(T,B,X,q){T.isVector4?Be.set(T.x,T.y,T.z,T.w):Be.set(T,B,X,q),Fe.scissor(H.copy(Be).multiplyScalar(V).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(T){Fe.setScissorTest(Ke=T)},this.setOpaqueSort=function(T){se=T},this.setTransparentSort=function(T){K=T},this.getClearColor=function(T){return T.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(T=!0,B=!0,X=!0){let q=0;if(T){let z=!1;if(C!==null){let ae=C.texture.format;z=ae===Dh||ae===Lh||ae===Ih}if(z){let ae=C.texture.type,xe=ae===Fi||ae===Oi||ae===Lo||ae===Lr||ae===Ch||ae===Ph,Te=Oe.getClearColor(),Ae=Oe.getClearAlpha(),He=Te.r,Xe=Te.g,Re=Te.b;xe?(v[0]=He,v[1]=Xe,v[2]=Re,v[3]=Ae,k.clearBufferuiv(k.COLOR,0,v)):(g[0]=He,g[1]=Xe,g[2]=Re,g[3]=Ae,k.clearBufferiv(k.COLOR,0,g))}else q|=k.COLOR_BUFFER_BIT}B&&(q|=k.DEPTH_BUFFER_BIT),X&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Me.dispose(),lt.dispose(),Ue.dispose(),w.dispose(),G.dispose(),j.dispose(),Rt.dispose(),O.dispose(),Ie.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",ef),Z.removeEventListener("sessionend",tf),Ts.stop()};function ee(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=Dt.autoReset,B=be.enabled,X=be.autoUpdate,q=be.needsUpdate,z=be.type;pe(),Dt.autoReset=T,be.enabled=B,be.autoUpdate=X,be.needsUpdate=q,be.type=z}function ge(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){let B=T.target;B.removeEventListener("dispose",We),Xt(B)}function Xt(T){pn(T),Ue.remove(T)}function pn(T){let B=Ue.get(T).programs;B!==void 0&&(B.forEach(function(X){Ie.releaseProgram(X)}),T.isShaderMaterial&&Ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,X,q,z,ae){B===null&&(B=Gt);let xe=z.isMesh&&z.matrixWorld.determinant()<0,Te=M0(T,B,X,q,z);Fe.setMaterial(q,xe);let Ae=X.index,He=1;if(q.wireframe===!0){if(Ae=te.getWireframeAttribute(X),Ae===void 0)return;He=2}let Xe=X.drawRange,Re=X.attributes.position,dt=Xe.start*He,Ct=(Xe.start+Xe.count)*He;ae!==null&&(dt=Math.max(dt,ae.start*He),Ct=Math.min(Ct,(ae.start+ae.count)*He)),Ae!==null?(dt=Math.max(dt,0),Ct=Math.min(Ct,Ae.count)):Re!=null&&(dt=Math.max(dt,0),Ct=Math.min(Ct,Re.count));let Ut=Ct-dt;if(Ut<0||Ut===1/0)return;Rt.setup(z,q,Te,X,Ae);let En,_t=Se;if(Ae!==null&&(En=Q.get(Ae),_t=rt,_t.setIndex(En)),z.isMesh)q.wireframe===!0?(Fe.setLineWidth(q.wireframeLinewidth*$t()),_t.setMode(k.LINES)):_t.setMode(k.TRIANGLES);else if(z.isLine){let Le=q.linewidth;Le===void 0&&(Le=1),Fe.setLineWidth(Le*$t()),z.isLineSegments?_t.setMode(k.LINES):z.isLineLoop?_t.setMode(k.LINE_LOOP):_t.setMode(k.LINE_STRIP)}else z.isPoints?_t.setMode(k.POINTS):z.isSprite&&_t.setMode(k.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)_t.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))_t.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Le=z._multiDrawStarts,wi=z._multiDrawCounts,yt=z._multiDrawCount,jn=Ae?Q.get(Ae).bytesPerElement:1,ar=Ue.get(q).currentProgram.getUniforms();for(let Pn=0;Pn<yt;Pn++)ar.setValue(k,"_gl_DrawID",Pn),_t.render(Le[Pn]/jn,wi[Pn])}else if(z.isInstancedMesh)_t.renderInstances(dt,Ut,z.count);else if(X.isInstancedBufferGeometry){let Le=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,wi=Math.min(X.instanceCount,Le);_t.renderInstances(dt,Ut,wi)}else _t.render(dt,Ut)};function Mt(T,B,X){T.transparent===!0&&T.side===Tn&&T.forceSinglePass===!1?(T.side=hn,T.needsUpdate=!0,ya(T,B,X),T.side=ls,T.needsUpdate=!0,ya(T,B,X),T.side=Tn):ya(T,B,X)}this.compile=function(T,B,X=null){X===null&&(X=T),f=lt.get(X),f.init(B),M.push(f),X.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),T!==X&&T.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();let q=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ae=z.material;if(ae)if(Array.isArray(ae))for(let xe=0;xe<ae.length;xe++){let Te=ae[xe];Mt(Te,X,z),q.add(Te)}else Mt(ae,X,z),q.add(ae)}),M.pop(),f=null,q},this.compileAsync=function(T,B,X=null){let q=this.compile(T,B,X);return new Promise(z=>{function ae(){if(q.forEach(function(xe){Ue.get(xe).currentProgram.isReady()&&q.delete(xe)}),q.size===0){z(T);return}setTimeout(ae,10)}it.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Kn=null;function Ei(T){Kn&&Kn(T)}function ef(){Ts.stop()}function tf(){Ts.start()}let Ts=new Op;Ts.setAnimationLoop(Ei),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(T){Kn=T,Z.setAnimationLoop(T),T===null?Ts.stop():Ts.start()},Z.addEventListener("sessionstart",ef),Z.addEventListener("sessionend",tf),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,B,C),f=lt.get(T,M.length),f.init(B),M.push(f),Ne.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),J.setFromProjectionMatrix(Ne),ye=this.localClippingEnabled,oe=re.init(this.clippingPlanes,ye),p=Me.get(T,_.length),p.init(),_.push(p),Z.enabled===!0&&Z.isPresenting===!0){let ae=b.xr.getDepthSensingMesh();ae!==null&&Mc(ae,B,-1/0,b.sortObjects)}Mc(T,B,0,b.sortObjects),p.finish(),b.sortObjects===!0&&p.sort(se,K),at=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,at&&Oe.addToRenderList(p,T),this.info.render.frame++,oe===!0&&re.beginShadows();let X=f.state.shadowsArray;be.render(X,T,B),oe===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,z=p.transmissive;if(f.setupLights(),B.isArrayCamera){let ae=B.cameras;if(z.length>0)for(let xe=0,Te=ae.length;xe<Te;xe++){let Ae=ae[xe];sf(q,z,T,Ae)}at&&Oe.render(T);for(let xe=0,Te=ae.length;xe<Te;xe++){let Ae=ae[xe];nf(p,T,Ae,Ae.viewport)}}else z.length>0&&sf(q,z,T,B),at&&Oe.render(T),nf(p,T,B);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(b,T,B),Rt.resetDefaultState(),E=-1,S=null,M.pop(),M.length>0?(f=M[M.length-1],oe===!0&&re.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function Mc(T,B,X,q){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||J.intersectsSprite(T)){q&&Qe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ne);let xe=j.update(T),Te=T.material;Te.visible&&p.push(T,xe,Te,X,Qe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||J.intersectsObject(T))){let xe=j.update(T),Te=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Qe.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Qe.copy(xe.boundingSphere.center)),Qe.applyMatrix4(T.matrixWorld).applyMatrix4(Ne)),Array.isArray(Te)){let Ae=xe.groups;for(let He=0,Xe=Ae.length;He<Xe;He++){let Re=Ae[He],dt=Te[Re.materialIndex];dt&&dt.visible&&p.push(T,xe,dt,X,Qe.z,Re)}}else Te.visible&&p.push(T,xe,Te,X,Qe.z,null)}}let ae=T.children;for(let xe=0,Te=ae.length;xe<Te;xe++)Mc(ae[xe],B,X,q)}function nf(T,B,X,q){let z=T.opaque,ae=T.transmissive,xe=T.transparent;f.setupLightsView(X),oe===!0&&re.setGlobalState(b.clippingPlanes,X),q&&Fe.viewport(D.copy(q)),z.length>0&&_a(z,B,X),ae.length>0&&_a(ae,B,X),xe.length>0&&_a(xe,B,X),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function sf(T,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new xn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Vs:Fi,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let ae=f.state.transmissionRenderTarget[q.id],xe=q.viewport||D;ae.setSize(xe.z,xe.w);let Te=b.getRenderTarget();b.setRenderTarget(ae),b.getClearColor(W),y=b.getClearAlpha(),y<1&&b.setClearColor(16777215,.5),b.clear(),at&&Oe.render(X);let Ae=b.toneMapping;b.toneMapping=pi;let He=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),oe===!0&&re.setGlobalState(b.clippingPlanes,q),_a(T,X,q),I.updateMultisampleRenderTarget(ae),I.updateRenderTargetMipmap(ae),it.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Re=0,dt=B.length;Re<dt;Re++){let Ct=B[Re],Ut=Ct.object,En=Ct.geometry,_t=Ct.material,Le=Ct.group;if(_t.side===Tn&&Ut.layers.test(q.layers)){let wi=_t.side;_t.side=hn,_t.needsUpdate=!0,rf(Ut,X,q,En,_t,Le),_t.side=wi,_t.needsUpdate=!0,Xe=!0}}Xe===!0&&(I.updateMultisampleRenderTarget(ae),I.updateRenderTargetMipmap(ae))}b.setRenderTarget(Te),b.setClearColor(W,y),He!==void 0&&(q.viewport=He),b.toneMapping=Ae}function _a(T,B,X){let q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ae=T.length;z<ae;z++){let xe=T[z],Te=xe.object,Ae=xe.geometry,He=q===null?xe.material:q,Xe=xe.group;Te.layers.test(X.layers)&&rf(Te,B,X,Ae,He,Xe)}}function rf(T,B,X,q,z,ae){T.onBeforeRender(b,B,X,q,z,ae),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(b,B,X,q,T,ae),z.transparent===!0&&z.side===Tn&&z.forceSinglePass===!1?(z.side=hn,z.needsUpdate=!0,b.renderBufferDirect(X,B,q,z,T,ae),z.side=ls,z.needsUpdate=!0,b.renderBufferDirect(X,B,q,z,T,ae),z.side=Tn):b.renderBufferDirect(X,B,q,z,T,ae),T.onAfterRender(b,B,X,q,z,ae)}function ya(T,B,X){B.isScene!==!0&&(B=Gt);let q=Ue.get(T),z=f.state.lights,ae=f.state.shadowsArray,xe=z.state.version,Te=Ie.getParameters(T,z.state,ae,B,X),Ae=Ie.getProgramCacheKey(Te),He=q.programs;q.environment=T.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(T.isMeshStandardMaterial?G:w).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",We),He=new Map,q.programs=He);let Xe=He.get(Ae);if(Xe!==void 0){if(q.currentProgram===Xe&&q.lightsStateVersion===xe)return af(T,Te),Xe}else Te.uniforms=Ie.getUniforms(T),T.onBeforeCompile(Te,b),Xe=Ie.acquireProgram(Te,Ae),He.set(Ae,Xe),q.uniforms=Te.uniforms;let Re=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=re.uniform),af(T,Te),q.needsLights=S0(T),q.lightsStateVersion=xe,q.needsLights&&(Re.ambientLightColor.value=z.state.ambient,Re.lightProbe.value=z.state.probe,Re.directionalLights.value=z.state.directional,Re.directionalLightShadows.value=z.state.directionalShadow,Re.spotLights.value=z.state.spot,Re.spotLightShadows.value=z.state.spotShadow,Re.rectAreaLights.value=z.state.rectArea,Re.ltc_1.value=z.state.rectAreaLTC1,Re.ltc_2.value=z.state.rectAreaLTC2,Re.pointLights.value=z.state.point,Re.pointLightShadows.value=z.state.pointShadow,Re.hemisphereLights.value=z.state.hemi,Re.directionalShadowMap.value=z.state.directionalShadowMap,Re.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Re.spotShadowMap.value=z.state.spotShadowMap,Re.spotLightMatrix.value=z.state.spotLightMatrix,Re.spotLightMap.value=z.state.spotLightMap,Re.pointShadowMap.value=z.state.pointShadowMap,Re.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Xe,q.uniformsList=null,Xe}function of(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Ar.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function af(T,B){let X=Ue.get(T);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function M0(T,B,X,q,z){B.isScene!==!0&&(B=Gt),I.resetTextureUnits();let ae=B.fog,xe=q.isMeshStandardMaterial?B.environment:null,Te=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:qr,Ae=(q.isMeshStandardMaterial?G:w).get(q.envMap||xe),He=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Re=!!X.morphAttributes.position,dt=!!X.morphAttributes.normal,Ct=!!X.morphAttributes.color,Ut=pi;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ut=b.toneMapping);let En=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_t=En!==void 0?En.length:0,Le=Ue.get(q),wi=f.state.lights;if(oe===!0&&(ye===!0||T!==S)){let kn=T===S&&q.id===E;re.setState(q,T,kn)}let yt=!1;q.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==wi.state.version||Le.outputColorSpace!==Te||z.isBatchedMesh&&Le.batching===!1||!z.isBatchedMesh&&Le.batching===!0||z.isBatchedMesh&&Le.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Le.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Le.instancing===!1||!z.isInstancedMesh&&Le.instancing===!0||z.isSkinnedMesh&&Le.skinning===!1||!z.isSkinnedMesh&&Le.skinning===!0||z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null||Le.envMap!==Ae||q.fog===!0&&Le.fog!==ae||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==re.numPlanes||Le.numIntersection!==re.numIntersection)||Le.vertexAlphas!==He||Le.vertexTangents!==Xe||Le.morphTargets!==Re||Le.morphNormals!==dt||Le.morphColors!==Ct||Le.toneMapping!==Ut||Le.morphTargetsCount!==_t)&&(yt=!0):(yt=!0,Le.__version=q.version);let jn=Le.currentProgram;yt===!0&&(jn=ya(q,B,z));let ar=!1,Pn=!1,go=!1,Nt=jn.getUniforms(),hi=Le.uniforms;if(Fe.useProgram(jn.program)&&(ar=!0,Pn=!0,go=!0),q.id!==E&&(E=q.id,Pn=!0),ar||S!==T){Fe.buffers.depth.getReversed()?(de.copy(T.projectionMatrix),fg(de),pg(de),Nt.setValue(k,"projectionMatrix",de)):Nt.setValue(k,"projectionMatrix",T.projectionMatrix),Nt.setValue(k,"viewMatrix",T.matrixWorldInverse);let ji=Nt.map.cameraPosition;ji!==void 0&&ji.setValue(k,Ve.setFromMatrixPosition(T.matrixWorld)),st.logarithmicDepthBuffer&&Nt.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Nt.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Pn=!0,go=!0)}if(z.isSkinnedMesh){Nt.setOptional(k,z,"bindMatrix"),Nt.setOptional(k,z,"bindMatrixInverse");let kn=z.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),Nt.setValue(k,"boneTexture",kn.boneTexture,I))}z.isBatchedMesh&&(Nt.setOptional(k,z,"batchingTexture"),Nt.setValue(k,"batchingTexture",z._matricesTexture,I),Nt.setOptional(k,z,"batchingIdTexture"),Nt.setValue(k,"batchingIdTexture",z._indirectTexture,I),Nt.setOptional(k,z,"batchingColorTexture"),z._colorsTexture!==null&&Nt.setValue(k,"batchingColorTexture",z._colorsTexture,I));let xo=X.morphAttributes;if((xo.position!==void 0||xo.normal!==void 0||xo.color!==void 0)&&ke.update(z,X,jn),(Pn||Le.receiveShadow!==z.receiveShadow)&&(Le.receiveShadow=z.receiveShadow,Nt.setValue(k,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(hi.envMap.value=Ae,hi.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(hi.envMapIntensity.value=B.environmentIntensity),Pn&&(Nt.setValue(k,"toneMappingExposure",b.toneMappingExposure),Le.needsLights&&b0(hi,go),ae&&q.fog===!0&&me.refreshFogUniforms(hi,ae),me.refreshMaterialUniforms(hi,q,V,$,f.state.transmissionRenderTarget[T.id]),Ar.upload(k,of(Le),hi,I)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ar.upload(k,of(Le),hi,I),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Nt.setValue(k,"center",z.center),Nt.setValue(k,"modelViewMatrix",z.modelViewMatrix),Nt.setValue(k,"normalMatrix",z.normalMatrix),Nt.setValue(k,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let kn=q.uniformsGroups;for(let ji=0,Qi=kn.length;ji<Qi;ji++){let lf=kn[ji];O.update(lf,jn),O.bind(lf,jn)}}return jn}function b0(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function S0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,B,X){Ue.get(T.texture).__webglTexture=B,Ue.get(T.depthTexture).__webglTexture=X;let q=Ue.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let X=Ue.get(T);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,X=0){C=T,A=B,R=X;let q=!0,z=null,ae=!1,xe=!1;if(T){let Ae=Ue.get(T);if(Ae.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(k.FRAMEBUFFER,null),q=!1;else if(Ae.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(Ae.__hasExternalTextures)I.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Re=T.depthTexture;if(Ae.__boundDepthTexture!==Re){if(Re!==null&&Ue.has(Re)&&(T.width!==Re.image.width||T.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let He=T.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(xe=!0);let Xe=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xe[B])?z=Xe[B][X]:z=Xe[B],ae=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?z=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Xe)?z=Xe[X]:z=Xe,D.copy(T.viewport),H.copy(T.scissor),U=T.scissorTest}else D.copy(he).multiplyScalar(V).floor(),H.copy(Be).multiplyScalar(V).floor(),U=Ke;if(Fe.bindFramebuffer(k.FRAMEBUFFER,z)&&q&&Fe.drawBuffers(T,z),Fe.viewport(D),Fe.scissor(H),Fe.setScissorTest(U),ae){let Ae=Ue.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ae.__webglTexture,X)}else if(xe){let Ae=Ue.get(T.texture),He=B||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ae.__webglTexture,X||0,He)}E=-1},this.readRenderTargetPixels=function(T,B,X,q,z,ae,xe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){Fe.bindFramebuffer(k.FRAMEBUFFER,Te);try{let Ae=T.texture,He=Ae.format,Xe=Ae.type;if(!st.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-q&&X>=0&&X<=T.height-z&&k.readPixels(B,X,q,z,Ze.convert(He),Ze.convert(Xe),ae)}finally{let Ae=C!==null?Ue.get(C).__webglFramebuffer:null;Fe.bindFramebuffer(k.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,B,X,q,z,ae,xe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){let Ae=T.texture,He=Ae.format,Xe=Ae.type;if(!st.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-q&&X>=0&&X<=T.height-z){Fe.bindFramebuffer(k.FRAMEBUFFER,Te);let Re=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Re),k.bufferData(k.PIXEL_PACK_BUFFER,ae.byteLength,k.STREAM_READ),k.readPixels(B,X,q,z,Ze.convert(He),Ze.convert(Xe),0);let dt=C!==null?Ue.get(C).__webglFramebuffer:null;Fe.bindFramebuffer(k.FRAMEBUFFER,dt);let Ct=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await dg(k,Ct,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Re),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ae),k.deleteBuffer(Re),k.deleteSync(Ct),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,X=0){T.isTexture!==!0&&(Ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let q=Math.pow(2,-X),z=Math.floor(T.image.width*q),ae=Math.floor(T.image.height*q),xe=B!==null?B.x:0,Te=B!==null?B.y:0;I.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,xe,Te,z,ae),Fe.unbindTexture()},this.copyTextureToTexture=function(T,B,X=null,q=null,z=0){T.isTexture!==!0&&(Ao("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],B=arguments[2],z=arguments[3]||0,X=null);let ae,xe,Te,Ae,He,Xe,Re,dt,Ct,Ut=T.isCompressedTexture?T.mipmaps[z]:T.image;X!==null?(ae=X.max.x-X.min.x,xe=X.max.y-X.min.y,Te=X.isBox3?X.max.z-X.min.z:1,Ae=X.min.x,He=X.min.y,Xe=X.isBox3?X.min.z:0):(ae=Ut.width,xe=Ut.height,Te=Ut.depth||1,Ae=0,He=0,Xe=0),q!==null?(Re=q.x,dt=q.y,Ct=q.z):(Re=0,dt=0,Ct=0);let En=Ze.convert(B.format),_t=Ze.convert(B.type),Le;B.isData3DTexture?(I.setTexture3D(B,0),Le=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(I.setTexture2DArray(B,0),Le=k.TEXTURE_2D_ARRAY):(I.setTexture2D(B,0),Le=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let wi=k.getParameter(k.UNPACK_ROW_LENGTH),yt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),jn=k.getParameter(k.UNPACK_SKIP_PIXELS),ar=k.getParameter(k.UNPACK_SKIP_ROWS),Pn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ut.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ut.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ae),k.pixelStorei(k.UNPACK_SKIP_ROWS,He),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Xe);let go=T.isDataArrayTexture||T.isData3DTexture,Nt=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let hi=Ue.get(T),xo=Ue.get(B),kn=Ue.get(hi.__renderTarget),ji=Ue.get(xo.__renderTarget);Fe.bindFramebuffer(k.READ_FRAMEBUFFER,kn.__webglFramebuffer),Fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,ji.__webglFramebuffer);for(let Qi=0;Qi<Te;Qi++)go&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,z,Xe+Qi),T.isDepthTexture?(Nt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.get(B).__webglTexture,z,Ct+Qi),k.blitFramebuffer(Ae,He,ae,xe,Re,dt,ae,xe,k.DEPTH_BUFFER_BIT,k.NEAREST)):Nt?k.copyTexSubImage3D(Le,z,Re,dt,Ct+Qi,Ae,He,ae,xe):k.copyTexSubImage2D(Le,z,Re,dt,Ct+Qi,Ae,He,ae,xe);Fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Nt?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Le,z,Re,dt,Ct,ae,xe,Te,En,_t,Ut.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Le,z,Re,dt,Ct,ae,xe,Te,En,Ut.data):k.texSubImage3D(Le,z,Re,dt,Ct,ae,xe,Te,En,_t,Ut):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,z,Re,dt,ae,xe,En,_t,Ut.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,z,Re,dt,Ut.width,Ut.height,En,Ut.data):k.texSubImage2D(k.TEXTURE_2D,z,Re,dt,ae,xe,En,_t,Ut);k.pixelStorei(k.UNPACK_ROW_LENGTH,wi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,yt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,jn),k.pixelStorei(k.UNPACK_SKIP_ROWS,ar),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Pn),z===0&&B.generateMipmaps&&k.generateMipmap(Le),Fe.unbindTexture()},this.copyTextureToTexture3D=function(T,B,X=null,q=null,z=0){return T.isTexture!==!0&&(Ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,T=arguments[2],B=arguments[3],z=arguments[4]||0),Ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,X,q,z)},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),Fe.unbindTexture()},this.resetState=function(){A=0,R=0,C=null,Fe.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var us=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Br=class extends Un{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Dn,u=Dn,h,m){super(null,o,a,l,c,u,s,r,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fo=class extends Ft{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new tt,lp=new tt,Va=[],cp=new Bi,ly=new tt,So=new Ce,Eo=new zi,dl=class extends Ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ly)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,br),cp.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,br),Eo.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(i),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),lp.multiplyMatrices(i,br),So.matrixWorld=lp,So.raycast(e,Va);for(let o=0,a=Va.length;o<a;o++){let l=Va[o];l.instanceId=r,l.object=this,t.push(l)}Va.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Br(new Float32Array(s*this.count),s,this.count,Ho,fi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var sh=class extends ki{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fl=new L,pl=new L,up=new tt,wo=new Uo,Ga=new zi,jc=new L,hp=new L,rh=class extends Jt{constructor(e=new ft,t=new sh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)fl.fromBufferAttribute(t,s-1),pl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=fl.distanceTo(pl);e.setAttribute("lineDistance",new ze(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;up.copy(s).invert(),wo.copy(e.ray).applyMatrix4(up);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,m=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let g=d,p=v-1;g<p;g+=c){let f=u.getX(g),_=u.getX(g+1),M=Wa(this,e,wo,l,f,_);M&&t.push(M)}if(this.isLineLoop){let g=u.getX(v-1),p=u.getX(d),f=Wa(this,e,wo,l,g,p);f&&t.push(f)}}else{let d=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let g=d,p=v-1;g<p;g+=c){let f=Wa(this,e,wo,l,g,g+1);f&&t.push(f)}if(this.isLineLoop){let g=Wa(this,e,wo,l,v-1,d);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wa(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(fl.fromBufferAttribute(o,s),pl.fromBufferAttribute(o,r),t.distanceSqToSegment(fl,pl,jc,hp)>i)return;jc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(jc);if(!(l<e.near||l>e.far))return{distance:l,point:hp.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var dp=new L,fp=new L,ml=class extends rh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)dp.fromBufferAttribute(t,s),fp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+dp.distanceTo(fp);e.setAttribute("lineDistance",new ze(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Oo=class extends ki{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pp=new tt,oh=new Uo,Xa=new zi,qa=new L,zr=class extends Jt{constructor(e=new ft,t=new Oo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,e.ray.intersectsSphere(Xa)===!1)return;pp.copy(s).invert(),oh.copy(e.ray).applyMatrix4(pp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let m=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let v=m,g=d;v<g;v++){let p=c.getX(v);qa.fromBufferAttribute(h,p),mp(qa,p,l,s,e,t,this)}}else{let m=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let v=m,g=d;v<g;v++)qa.fromBufferAttribute(h,v),mp(qa,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mp(n,e,t,i,s,r,o){let a=oh.distanceSqToPoint(n);if(a<t){let l=new L;oh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],m=i[s+1]-u,d=(o-u)/m;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,s=[],r=[],o=[],a=new L,l=new tt;for(let d=0;d<=e;d++){let v=d/e;s[d]=this.getTangentAt(v,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),m<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(cn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,v))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(cn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Bo=class extends Wn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,d=c-this.aY;l=m*u-d*h+this.aX,c=m*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ah=class extends Bo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fh(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let m=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;m*=u,d*=u,s(o,a,m,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ya=new L,Qc=new Fh,eu=new Fh,tu=new Fh,kr=class extends Wn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Ya.subVectors(s[0],s[1]).add(s[0]),c=Ya);let h=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ya),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(m),d),p=Math.pow(m.distanceToSquared(u),d);g<1e-4&&(g=1),v<1e-4&&(v=g),p<1e-4&&(p=g),Qc.initNonuniformCatmullRom(c.x,h.x,m.x,u.x,v,g,p),eu.initNonuniformCatmullRom(c.y,h.y,m.y,u.y,v,g,p),tu.initNonuniformCatmullRom(c.z,h.z,m.z,u.z,v,g,p)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(c.x,h.x,m.x,u.x,this.tension),eu.initCatmullRom(c.y,h.y,m.y,u.y,this.tension),tu.initCatmullRom(c.z,h.z,m.z,u.z,this.tension));return i.set(Qc.calc(l),eu.calc(l),tu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function cy(n,e){let t=1-n;return t*t*e}function uy(n,e){return 2*(1-n)*n*e}function hy(n,e){return n*n*e}function Po(n,e,t,i){return cy(n,e)+uy(n,t)+hy(n,i)}function dy(n,e){let t=1-n;return t*t*t*e}function fy(n,e){let t=1-n;return 3*t*t*n*e}function py(n,e){return 3*(1-n)*n*n*e}function my(n,e){return n*n*n*e}function Io(n,e,t,i,s){return dy(n,e)+fy(n,t)+py(n,i)+my(n,s)}var gl=class extends Wn{constructor(e=new fe,t=new fe,i=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Io(e,s.x,r.x,o.x,a.x),Io(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lh=class extends Wn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Io(e,s.x,r.x,o.x,a.x),Io(e,s.y,r.y,o.y,a.y),Io(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xl=class extends Wn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ch=class extends Wn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends Wn{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Po(e,s.x,r.x,o.x),Po(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Wn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Po(e,s.x,r.x,o.x),Po(e,s.y,r.y,o.y),Po(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(gp(a,l.x,c.x,u.x,h.x),gp(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},uh=Object.freeze({__proto__:null,ArcCurve:ah,CatmullRomCurve3:kr,CubicBezierCurve:gl,CubicBezierCurve3:lh,EllipseCurve:Bo,LineCurve:xl,LineCurve3:ch,QuadraticBezierCurve:vl,QuadraticBezierCurve3:_l,SplineCurve:yl}),hh=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new uh[s.type]().fromJSON(s))}return this}},dh=class extends hh{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new xl(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new vl(this.currentPoint.clone(),new fe(e,t),new fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new gl(this.currentPoint.clone(),new fe(e,t),new fe(i,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new yl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Bo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fh=class n extends ft{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=cn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new L,m=new fe,d=new L,v=new L,g=new L,p=0,f=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,d.x=f*1,d.y=-p,d.z=f*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:p=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,d.x=f*1,d.y=-p,d.z=f*0,v.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(v)}for(let _=0;_<=t;_++){let M=i+_*u*s,b=Math.sin(M),P=Math.cos(M);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*b,h.y=e[A].y,h.z=e[A].x*P,o.push(h.x,h.y,h.z),m.x=_/t,m.y=A/(e.length-1),a.push(m.x,m.y);let R=l[3*A+0]*b,C=l[3*A+1],E=l[3*A+0]*P;c.push(R,C,E)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){let b=M+_*e.length,P=b,A=b+e.length,R=b+e.length+1,C=b+1;r.push(P,A,C),r.push(R,C,A)}this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ml=class n extends fh{constructor(e=1,t=1,i=4,s=8){let r=new dh;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},hs=class n extends ft{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,u=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,m=3;h<=t;h++,m+=3){let d=i+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[m]/e+1)/2,u.y=(o[m+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class n extends ft{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],m=[],d=[],v=0,g=[],p=i/2,f=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(m,3)),this.setAttribute("uv",new ze(d,2));function _(){let b=new L,P=new L,A=0,R=(t-e)/i;for(let C=0;C<=r;C++){let E=[],S=C/r,D=S*(t-e)+e;for(let H=0;H<=s;H++){let U=H/s,W=U*l+a,y=Math.sin(W),N=Math.cos(W);P.x=D*y,P.y=-S*i+p,P.z=D*N,h.push(P.x,P.y,P.z),b.set(y,R,N).normalize(),m.push(b.x,b.y,b.z),d.push(U,1-S),E.push(v++)}g.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){let S=g[E][C],D=g[E+1][C],H=g[E+1][C+1],U=g[E][C+1];(e>0||E!==0)&&(u.push(S,D,U),A+=3),(t>0||E!==r-1)&&(u.push(D,H,U),A+=3)}c.addGroup(f,A,0),f+=A}function M(b){let P=v,A=new fe,R=new L,C=0,E=b===!0?e:t,S=b===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,p*S,0),m.push(0,S,0),d.push(.5,.5),v++;let D=v;for(let H=0;H<=s;H++){let W=H/s*l+a,y=Math.cos(W),N=Math.sin(W);R.x=E*N,R.y=p*S,R.z=E*y,h.push(R.x,R.y,R.z),m.push(0,S,0),A.x=y*.5+.5,A.y=N*.5*S+.5,d.push(A.x,A.y),v++}for(let H=0;H<s;H++){let U=P+H,W=D+H;b===!0?u.push(W,W+1,U):u.push(W+1,W,U),C+=3}c.addGroup(f,C,b===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bl=class n extends Ot{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sl=class n extends ft{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new L,b=new L,P=new L;for(let A=0;A<t.length;A+=3)d(t[A+0],M),d(t[A+1],b),d(t[A+2],P),l(M,b,P,_)}function l(_,M,b,P){let A=P+1,R=[];for(let C=0;C<=A;C++){R[C]=[];let E=_.clone().lerp(b,C/A),S=M.clone().lerp(b,C/A),D=A-C;for(let H=0;H<=D;H++)H===0&&C===A?R[C][H]=E:R[C][H]=E.clone().lerp(S,H/D)}for(let C=0;C<A;C++)for(let E=0;E<2*(A-C)-1;E++){let S=Math.floor(E/2);E%2===0?(m(R[C][S+1]),m(R[C+1][S]),m(R[C][S])):(m(R[C][S+1]),m(R[C+1][S+1]),m(R[C+1][S]))}}function c(_){let M=new L;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(_),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function u(){let _=new L;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let b=p(_)/2/Math.PI+.5,P=f(_)/Math.PI+.5;o.push(b,1-P)}v(),h()}function h(){for(let _=0;_<o.length;_+=6){let M=o[_+0],b=o[_+2],P=o[_+4],A=Math.max(M,b,P),R=Math.min(M,b,P);A>.9&&R<.1&&(M<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),P<.2&&(o[_+4]+=1))}}function m(_){r.push(_.x,_.y,_.z)}function d(_,M){let b=_*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function v(){let _=new L,M=new L,b=new L,P=new L,A=new fe,R=new fe,C=new fe;for(let E=0,S=0;E<r.length;E+=9,S+=6){_.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),b.set(r[E+6],r[E+7],r[E+8]),A.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),P.copy(_).add(M).add(b).divideScalar(3);let D=p(P);g(A,S+0,_,D),g(R,S+2,M,D),g(C,S+4,b,D)}}function g(_,M,b,P){P<0&&_.x===1&&(o[M]=_.x-1),b.x===0&&b.z===0&&(o[M]=P/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Hr=class n extends Sl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},El=class n extends Sl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Vr=class n extends ft{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,m=(t-e)/s,d=new L,v=new fe;for(let g=0;g<=s;g++){for(let p=0;p<=i;p++){let f=r+p/i*o;d.x=h*Math.cos(f),d.y=h*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/t+1)/2,v.y=(d.y/t+1)/2,u.push(v.x,v.y)}h+=m}for(let g=0;g<s;g++){let p=g*(i+1);for(let f=0;f<i;f++){let _=f+p,M=_,b=_+i+1,P=_+i+2,A=_+1;a.push(M,b,A),a.push(b,P,A)}}this.setIndex(a),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var gt=class n extends ft{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,m=new L,d=[],v=[],g=[],p=[];for(let f=0;f<=i;f++){let _=[],M=f/i,b=0;f===0&&o===0?b=.5/t:f===i&&l===Math.PI&&(b=-.5/t);for(let P=0;P<=t;P++){let A=P/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+M*a),v.push(h.x,h.y,h.z),m.copy(h).normalize(),g.push(m.x,m.y,m.z),p.push(A+b,1-M),_.push(c++)}u.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){let M=u[f][_+1],b=u[f][_],P=u[f+1][_],A=u[f+1][_+1];(f!==0||o>0)&&d.push(M,b,A),(f!==i-1||l<Math.PI)&&d.push(b,P,A)}this.setIndex(d),this.setAttribute("position",new ze(v,3)),this.setAttribute("normal",new ze(g,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xi=class n extends ft{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new L,h=new L,m=new L;for(let d=0;d<=i;d++)for(let v=0;v<=s;v++){let g=v/s*r,p=d/i*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(g),h.y=(e+t*Math.cos(p))*Math.sin(g),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),m.subVectors(h,u).normalize(),l.push(m.x,m.y,m.z),c.push(v/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let v=1;v<=s;v++){let g=(s+1)*d+v-1,p=(s+1)*(d-1)+v-1,f=(s+1)*(d-1)+v,_=(s+1)*d+v;o.push(g,p,_),o.push(p,f,_)}this.setIndex(o),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var wl=class n extends ft{constructor(e=new _l(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new fe,u=new L,h=[],m=[],d=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(m,3)),this.setAttribute("uv",new ze(d,2));function g(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),_(),f()}function p(M){u=e.getPointAt(M/t,u);let b=o.normals[M],P=o.binormals[M];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,C=Math.sin(R),E=-Math.cos(R);l.x=E*b.x+C*P.x,l.y=E*b.y+C*P.y,l.z=E*b.z+C*P.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function f(){for(let M=1;M<=t;M++)for(let b=1;b<=s;b++){let P=(s+1)*(M-1)+(b-1),A=(s+1)*M+(b-1),R=(s+1)*M+b,C=(s+1)*(M-1)+b;v.push(P,A,C),v.push(A,R,C)}}function _(){for(let M=0;M<=t;M++)for(let b=0;b<=s;b++)c.x=M/t,c.y=b/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new uh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var vi=class extends ki{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lp,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Za(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function gy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Gr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ph=class extends Gr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:df,endingEnd:df}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ff:r=e,a=2*t-i;break;case pf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ff:o=e,l=2*i-t;break;case pf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,d=this._weightNext,v=(i-t)/(s-t),g=v*v,p=g*v,f=-m*p+2*m*g-m*v,_=(1+m)*p+(-1.5-2*m)*g+(-.5+m)*v+1,M=(-1-d)*p+(1.5+d)*g+.5*v,b=d*p-d*g;for(let P=0;P!==a;++P)r[P]=f*o[u+P]+_*o[c+P]+M*o[l+P]+b*o[h+P];return r}},mh=class extends Gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let m=0;m!==a;++m)r[m]=o[c+m]*h+o[l+m]*u;return r}},gh=class extends Gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ii=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Za(t,this.TimeBufferType),this.values=Za(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Za(e.times,Array),values:Za(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ph(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case el:t=this.InterpolantFactoryMethodDiscrete;break;case Vu:t=this.InterpolantFactoryMethodLinear;break;case Sc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return el;case this.InterpolantFactoryMethodLinear:return Vu;case this.InterpolantFactoryMethodSmooth:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&gy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,m=h-i,d=h+i;for(let v=0;v!==i;++v){let g=t[h+v];if(g!==t[m+v]||g!==t[d+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,m=o*i;for(let d=0;d!==i;++d)t[m+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Vu;var zs=class extends ii{constructor(e,t,i){super(e,t,i)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=el;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends ii{};xh.prototype.ValueTypeName="color";var vh=class extends ii{};vh.prototype.ValueTypeName="number";var _h=class extends Gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)mi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Tl=class extends ii{InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}};Tl.prototype.ValueTypeName="quaternion";Tl.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends ii{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=el;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends ii{};yh.prototype.ValueTypeName="vector";var Mh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=c.length;h<m;h+=2){let d=c[h],v=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null}}},xy=new Mh,bh=class{constructor(e){this.manager=e!==void 0?e:xy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zo=class extends Wr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nu=new tt,xp=new L,vp=new L,ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new No,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(xp),vp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vp),t.updateMatrixWorld(),nu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sh=class extends ko{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=nl*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Al=class extends Wr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_p=new tt,To=new L,iu=new L,Eh=class extends ko{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),To.setFromMatrixPosition(e.matrixWorld),i.position.copy(To),iu.copy(i.position),iu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(iu),i.updateMatrixWorld(),s.makeTranslation(-To.x,-To.y,-To.z),_p.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_p)}},Hs=class extends Wr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wh=class extends ko{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new wh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Oh="\\[\\]\\.:\\/",vy=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",_y="[^"+Oh.replace("\\.","")+"]",yy=/((?:WC+[\/:])*)/.source.replace("WC",Bh),My=/(WCOD+)?/.source.replace("WCOD",_y),by=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),Ey=new RegExp("^"+yy+My+by+Sy+"$"),wy=["material","materials","bones","map"],Th=class{constructor(e,t,i){let s=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vy,"")}static parseTrackName(e){let t=Ey.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);wy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Th;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Il(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ft,c=0;for(let u=0;u<n.length;++u){let h=n[u],m=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let m=0;m<n.length;++m){let d=n[m].index;for(let v=0;v<d.count;++v)h.push(d.getX(v)+u);u+=n[m].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Gp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<h;++m){let d=[];for(let g=0;g<o[u].length;++g)d.push(o[u][g][m]);let v=Gp(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}return l}function Gp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ft(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let m=0,d=u.count;m<d;m++)for(let v=0;v<t;v++){let g=u.getComponent(m,v);a.setComponent(m+h,v,g)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Wp(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],m=["setX","setY","setZ","setW"];for(let _=0,M=a.length;_<M;_++){let b=a[_],P=n.attributes[b];l[b]=new P.constructor(new P.array.constructor(P.count*P.itemSize),P.itemSize,P.normalized);let A=n.morphAttributes[b];A&&(c[b]||(c[b]=[]),A.forEach((R,C)=>{let E=new R.array.constructor(R.count*R.itemSize);c[b][C]=new R.constructor(E,R.itemSize,R.normalized)}))}let d=e*.5,v=Math.log10(1/e),g=Math.pow(10,v),p=d*g;for(let _=0;_<r;_++){let M=i?i.getX(_):_,b="";for(let P=0,A=a.length;P<A;P++){let R=a[P],C=n.getAttribute(R),E=C.itemSize;for(let S=0;S<E;S++)b+=`${~~(C[h[S]](M)*g+p)},`}if(b in t)u.push(t[b]);else{for(let P=0,A=a.length;P<A;P++){let R=a[P],C=n.getAttribute(R),E=n.morphAttributes[R],S=C.itemSize,D=l[R],H=c[R];for(let U=0;U<S;U++){let W=h[U],y=m[U];if(D[y](o,C[W](M)),E)for(let N=0,$=E.length;N<$;N++)H[N][y](o,E[N][W](M))}}t[b]=o,u.push(o),o++}}let f=n.clone();for(let _ in n.attributes){let M=l[_];if(f.setAttribute(_,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),_ in c)for(let b=0;b<c[_].length;b++){let P=c[_][b];f.morphAttributes[_][b]=new P.constructor(P.array.slice(0,o*P.itemSize),P.itemSize,P.normalized)}}return f.setIndex(u),f}function Xp(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,s=[new L,new L,new L],r=new L,o=new L,a=new L,l=new L;function c(g){let p=~~(g.x*i),f=~~(g.y*i),_=~~(g.z*i);return`${p},${f},${_}`}let u=n.index?n.toNonIndexed():n,h=u.attributes.position,m={};for(let g=0,p=h.count/3;g<p;g++){let f=3*g,_=s[0].fromBufferAttribute(h,f+0),M=s[1].fromBufferAttribute(h,f+1),b=s[2].fromBufferAttribute(h,f+2);r.subVectors(b,M),o.subVectors(_,M);let P=new L().crossVectors(r,o).normalize();for(let A=0;A<3;A++){let R=s[A],C=c(R);C in m||(m[C]=[]),m[C].push(P)}}let d=new Float32Array(h.count*3),v=new Ft(d,3,!1);for(let g=0,p=h.count/3;g<p;g++){let f=3*g,_=s[0].fromBufferAttribute(h,f+0),M=s[1].fromBufferAttribute(h,f+1),b=s[2].fromBufferAttribute(h,f+2);r.subVectors(b,M),o.subVectors(_,M),a.crossVectors(r,o).normalize();for(let P=0;P<3;P++){let A=s[P],R=c(A),C=m[R];l.set(0,0,0);for(let E=0,S=C.length;E<S;E++){let D=C[E];a.dot(D)>t&&l.add(D)}l.normalize(),v.setXYZ(f+P,l.x,l.y,l.z)}}return u.setAttribute("normal",v),u}var{PI:Ee,sin:an,cos:An,abs:si,min:Dl,max:Ty,sign:zh,floor:Ay,hypot:HM,atan2:Ry}=Math,kh=(n,e,t)=>n+(e-n)*t,Ll=4242,ie=(n=0,e=1)=>(Ll=Ll*16807%2147483647,n+Ll/2147483647*(e-n)),Nn=n=>{Ll=n},pt=(n,e,t)=>n.map((i,s)=>kh(i,e[s],t)),ds=1908257,Bt=7828330,Xn=3816255,qp=n=>{let e=0;for(let t=0;t<n.length;t+=9){let[i,s,r,o,a,l,c,u,h]=n.slice(t,t+9);e+=i*(a*h-l*u)-s*(o*h-l*c)+r*(o*u-a*c)}if(e<0)for(let t=0;t<n.length;t+=9)for(let i=0;i<3;i++){let s=n[t+3+i];n[t+3+i]=n[t+6+i],n[t+6+i]=s}return n},nt=class{constructor(){this.parts=[]}add(e,t,i=1,s=.7){e.deleteAttribute("uv"),e.deleteAttribute("normal"),e.index&&(e=e.toNonIndexed()),s?e=Xp(e,s):e.computeVertexNormals();let r=new _e(t),o=e.attributes.position.count,a=new Float32Array(o*3);for(let l=0;l<o;l++)a[l*3]=r.r*i,a[l*3+1]=r.g*i,a[l*3+2]=r.b*i;return e.setAttribute("color",new Ft(a,3)),this.parts.push(e),this}box(e,t,i,s,r,o,a,l=1,c=0,u=.14,h=0,m=0){let d=Dl(s,r,o)*u,v=s/2,g=r/2,p=o/2,f=[],_=(C,E,S)=>f.push(new L(C,E,S))-1,M={};for(let C of[-1,1])for(let E of[-1,1])for(let S of[-1,1])M[[C,E,S]]=[_(C*v,E*(g-d),S*(p-d)),_(C*(v-d),E*g,S*(p-d)),_(C*(v-d),E*(g-d),S*p)];let b=[],P=(C,E,S)=>{let D=f[C],H=f[E],U=f[S];H.clone().sub(D).cross(U.clone().sub(D)).dot(D.clone().add(H).add(U))<0?b.push(...D,...U,...H):b.push(...D,...H,...U)},A=(C,E,S,D)=>{P(C,E,S),P(C,S,D)};for(let C of[-1,1])A(M[[C,-1,-1]][0],M[[C,1,-1]][0],M[[C,1,1]][0],M[[C,-1,1]][0]),A(M[[-1,C,-1]][1],M[[1,C,-1]][1],M[[1,C,1]][1],M[[-1,C,1]][1]),A(M[[-1,-1,C]][2],M[[1,-1,C]][2],M[[1,1,C]][2],M[[-1,1,C]][2]);for(let C of[-1,1])for(let E of[-1,1]){A(M[[C,E,-1]][0],M[[C,E,1]][0],M[[C,E,1]][1],M[[C,E,-1]][1]),A(M[[C,-1,E]][0],M[[C,1,E]][0],M[[C,1,E]][2],M[[C,-1,E]][2]),A(M[[-1,C,E]][1],M[[1,C,E]][1],M[[1,C,E]][2],M[[-1,C,E]][2]);for(let S of[-1,1])P(...M[[C,E,S]])}let R=new ft;return R.setAttribute("position",new ze(b,3)),m&&R.rotateX(m),h&&R.rotateY(h),c&&R.rotateZ(c),this.add(R.translate(e,t,i),a,l,0)}tube(e,t,i,s,r,o,a,l=20,c=!1,u){let h=new Ot(r,s,o,l,1,c);return h.rotateX(Ee/2),this.add(h.translate(e,t,i),a,u)}loft(e,t,i=28,s){let r=[],o=c=>Array.from({length:i},(u,h)=>{let m=h/i*Ee*2,d=2/(c[5]||2.4),v=An(m),g=an(m);return[c[1]+zh(v)*si(v)**d*c[3],c[2]+zh(g)*si(g)**d*c[4],c[0]]}),a=e.map(o);for(let c=0;c<a.length-1;c++)for(let u=0;u<i;u++){let h=(u+1)%i,m=a[c][u],d=a[c][h],v=a[c+1][h],g=a[c+1][u];r.push(...m,...d,...v,...m,...v,...g)}for(let[c,u,h]of[[a[0],e[0],1],[a.at(-1),e.at(-1),0]])for(let m=0;m<i;m++){let d=c[m],v=c[(m+1)%i],g=[u[1],u[2],u[0]];h?r.push(...g,...v,...d):r.push(...g,...d,...v)}let l=new ft;return l.setAttribute("position",new ze(r,3)),this.add(l,t,s,.8)}wing(e,t,i,s){let r=[[-.5,0],[-.4,.3],[-.12,.5],[.2,.4],[.5,.06],[.5,-.06],[.2,-.3],[-.12,-.42],[-.4,-.26]],o=si(t[1]-e[1])>si(t[0]-e[0]),a=g=>r.map(([p,f])=>o?[g[0]+f*g[4],g[1],g[2]+p*g[3]]:[g[0],g[1]+f*g[4],g[2]+p*g[3]]),l=a(e),c=a(t),u=[],h=r.length,m=o?t[1]>e[1]:t[0]<e[0],d=(g,p,f,_)=>m?u.push(...g,...p,...f,...g,...f,..._):u.push(...g,..._,...f,...g,...f,...p);o&&(m=!m);for(let g=0;g<h;g++)d(l[g],l[(g+1)%h],c[(g+1)%h],c[g]);for(let[g,p]of[[c,1],[l,0]])for(let f=1;f<h-1;f++)(p?m:!m)?u.push(...g[0],...g[f],...g[f+1]):u.push(...g[0],...g[f+1],...g[f]);let v=new ft;return v.setAttribute("position",new ze(qp(u),3)),this.add(v,i,s,.6)}pipe(e,t,i,s=6){let r=new kr(e.map(o=>new L(...o)));return this.add(new wl(r,e.length*5,t,s),i)}greeble(e,t,i,s,r,o,a,l=1,c=1){for(let u=0;u<e;u++){let h=ie(t,i),m=ie(s,r),d=ie(),v=ie(.08,.26)*l,g=o+v*.3*c;if(d<.16)this.tube(h,g,m,.06*l,.06*l,ie(.4,1)*l,Bt,6);else if(d<.26){let p=new Ot(.12*l,.14*l,v,10);this.add(p.translate(h,g,m),Xn)}else this.box(h,g,m,ie(.12,.5)*l,v,ie(.12,.6)*l,d<.5?5657678:d<.53?9252632:a)}return this}mirror(e){for(let t of[-1,1])e(t);return this}done(){return Il(this.parts)}},Go=(n,e,t,i,s,r,o=1)=>{for(let[a,l,c,u]of[[0,.36,5,.02],[.36,.62,1.9,-.03],[.62,.98,.5,-.08]])n.add(new Vr(a*s,l*s,26).translate(e,t,i+u),r,c*o,0)};function Cy(n,e,t,i,s,r,o,a,l,c,u){let h=r-s;n.loft([[s,t,i,o*.74,o*.74,2],[s+.12,t,i,o*.86,o*.86,2],[s+h*.3,t,i,o,o,2],[s+h*.72,t,i,o*1.04,o*1.04,2],[s+h*.8,t,i,o*.97,o*.97,2]],a,24),n.add(new Ot(o*.64,o*.4,.7,20,1,!0).scale(-1,1,1).rotateX(-Ee/2).translate(t,i,s+.3),ds),n.add(new hs(o*.66,20).rotateY(Ee).translate(t,i,s+.16),526603),n.add(new bl(o*.3,o*.9,14).rotateX(-Ee/2).translate(t,i,s+.02),Bt);for(let p=0;p<12;p++){let f=p/12*Ee*2;n.box(t+An(f)*o*.5,i+an(f)*o*.5,s+.1,o*.34,.025,.12,5000528,1,f)}for(let[p,f,_]of[[.16,.1,l],[.34,.05,ds],[.6,.05,ds],[.79,.16,Bt]])n.tube(t,i,s+h*p,o*1.05,o*1.05,f,_,24);let m=s+h*.8,d=h*.2+.55;n.add(new Ot(o*.8,o*.99,d,24,1,!0).rotateX(Ee/2).translate(t,i,m+d/2),Xn),n.add(new Ot(o*.72,o*.9,d,24,1,!0).scale(-1,1,1).rotateX(Ee/2).translate(t,i,m+d/2),789518);for(let p=0;p<16;p++){let f=p/16*Ee*2,_=new vn(o*.27,.07,d*1.02);_.rotateX(o*.19/d),_.translate(0,o*.91,0),_.rotateZ(f),n.add(_.translate(t,i,m+d/2),p%2?5986127:4604733,1,0)}u.en>0&&n.tube(t,i,m+d*.5,o*1.02,o*.96,.1,l,24),u.en>1&&n.tube(t,i,m+d*.78,o*.96,o*.9,.1,l,24),Go(e,t,i,m+d*.42,o*.8,c);for(let p=0;p<8;p++){let f=p/8*Ee*2+.2;e.box(t+An(f)*o*.55,i+an(f)*o*.55,m+d*.46,o*.3,.03,.05,328965,1,f)}let v=zh(t)||1;n.pipe([[t+v*o*.5,i+o*.92,s+h*.2],[t+v*o*.62,i+o*.94,s+h*.45],[t+v*o*.5,i+o*1,s+h*.74]],.05,Bt),n.pipe([[t-v*o*.45,i+o*.98,s+h*.28],[t-v*o*.38,i+o*1.06,s+h*.5],[t-v*o*.5,i+o*.98,s+h*.72]],.04,9255452);let g=5+u.cool*3;for(let p=0;p<g;p++)n.box(t,i+o*1.06,s+h*(.36+p/g*.3),o*.5,o*(.2+u.cool*.14),.05,u.cool?10467012:6183764);for(let p=0;p<22;p++){let f=ie(.1,Ee-.1),_=ie(.2,.74);n.box(t+An(f)*o*1.02,i+an(f)*o*1.02,s+h*_,ie(.08,.24),.07,ie(.1,.42),ie()<.4?5657678:a,.9,f-Ee/2)}return[t,i,m+d*.8,o]}var Gs=(...n)=>new L(...n),Yp=(n,e)=>an(n*3.1+e*7.3)*.5+an(n*5.7-e*12.1+1.3)*.3+an(n*2.3+e*23.7+4)*.2;function xt(n,e,t,i=.05,s=18,r=26){let o=new kr(e.map(h=>Gs(h[0],h[1],h[2])),!1,"centripetal"),a=e.length-1,l=[],c=[];for(let h=0;h<=r;h++){let m=h/r,d=o.getPoint(m),v=o.getTangent(m),g=Dl(a-1e-6,m*a),p=Ay(g),f=g-p,_=f*f*(3-2*f),M=kh(e[p][3],e[p+1][3],_),b=kh(e[p][4]??e[p][3],e[p+1][4]??e[p+1][3],_),P=Gs().crossVectors(v,si(v.z)>.85?Gs(0,1,0):Gs(0,0,1)).normalize(),A=Gs().crossVectors(P,v).normalize();c.push(Array.from({length:s},(R,C)=>{let E=C/s*Ee*2,S=1+i*Yp(E,m*1.6+e[0][0]);return d.clone().addScaledVector(P,An(E)*M*S).addScaledVector(A,an(E)*b*S).toArray()}))}for(let h=0;h<r;h++)for(let m=0;m<s;m++){let d=(m+1)%s;l.push(...c[h][m],...c[h][d],...c[h+1][d],...c[h][m],...c[h+1][d],...c[h+1][m])}for(let[h,m]of[[c[0],e[0]],[c[r],e[a]]])for(let d=0;d<s;d++){let v=(d+1)%s;h===c[0]?l.push(m[0],m[1],m[2],...h[v],...h[d]):l.push(m[0],m[1],m[2],...h[d],...h[v])}let u=new ft;return u.setAttribute("position",new ze(qp(l),3)),n.add(u,t,1,1.1)}function Py(n,e,t,i,s,r){let o=new nt;o.add(new gt(.046,14,10).scale(.55,1.05,.92).translate(0,-.045,0),s);for(let l=0;l<4;l++){let c=-.032+l*.021,u=[.9,1,.96,.78][l],h=r;xt(o,[[0,-.082,c,.0105],[-i*.012*h*2,-.082-.036*u,c,.0102],[-i*.034*h*1.5,-.082-.036*u-.024*u*(1-h*.9),c,.0092],[-i*.052*h,-.084-.036*u-.034*u*(1-h*1.7),c,.0075]],s,0,8,8)}xt(o,[[0,-.028,-.036,.014],[-i*.02,-.055,-.058,.0125],[-i*.03,-.085,-.056,.009]],s,0,8,7);let a=new mi().setFromUnitVectors(Gs(0,-1,0),Gs(...t).normalize());for(let l of o.parts)l.applyQuaternion(a),l.translate(...e),n.parts.push(l)}var Iy=(n,e)=>{let t=n.attributes.position,i=n.attributes.color,s=new _e;for(let r=0;r<t.count;r++){let o=e(t.getX(r),t.getY(r),t.getZ(r));o&&(s.set(o[0]).lerp(new _e(i.getX(r),i.getY(r),i.getZ(r)),1-o[1]),i.setXYZ(r,s.r,s.g,s.b))}};function Ly(n){let e=new nt,t=(r,o,a,l,c,u)=>Math.exp(-(((r-a)/c)**2+((o-l)/u)**2)),i=new gt(1,64,48),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),l=s.getZ(r),c=l<0?Dl(1,-l*1.6):0,u=si(o),h=0,m=a;if(c&&(h+=t(o,a,0,-.1,.1,.2)*.13+t(o,a,0,-.2,.13,.085)*.13,h-=t(u,a,.36,.04,.17,.1)*.085,h+=t(u,a,.34,.2,.24,.06)*.045,h+=t(u,a,.5,-.14,.18,.13)*.035,h+=t(o,a,0,-.5,.2,.045)*.055+t(o,a,0,-.42,.19,.035)*.045,h-=t(o,a,0,-.458,.2,.014)*.035,h+=t(o,a,0,-.78,.22,.13)*.1,h-=t(o,a,0,-.62,.2,.05)*.02),a<0){let d=(-a)**1.6;o*=1-.3*d,l>0?l*=1-.45*d:l*=1+.1*d}else o*=1+.05*an(a*Ee);s.setXYZ(r,o*.079,m*.121,(l-h*c)*.099+.006)}e.add(i,n.skin,1,1.6),Iy(e.parts[0],(r,o,a)=>{if(a>-.03)return 0;let l=Math.exp(-(((si(r)-.042)/.02)**2)-((o+.022)/.022)**2)+Math.exp(-((r/.014)**2)-((o+.024)/.012)**2),c=n.beard&&o<-.03?Dl(1,(-.03-o)*34)*n.beard*(si(o+.057)<.012&&si(r)<.024?.35:1):0;return c>.05?[n.hair,c]:l>.2?[12873818,l*.22]:0});for(let r of[-1,1])e.add(new gt(.0118,18,14).translate(r*.0285,.004,-.0772),14209995),e.add(new gt(.0058,14,10).scale(1,1,.45).translate(r*.0278,.0038,-.0874),n.eye),e.add(new gt(.0029,10,8).scale(1,1,.45).translate(r*.0277,.0038,-.0896),328965),e.add(new gt(.0134,20,12,0,Ee*2,0,Ee*.47).rotateX(-.78).translate(r*.0285,.0042,-.0772),n.skin),e.add(new gt(.0132,20,12,0,Ee*2,Ee*.62,Ee*.38).rotateX(.42).translate(r*.0285,.0038,-.0772),n.skin),xt(e,[[r*.0165,.0068,-.0855,9e-4],[r*.028,.0095,-.0905,.0013],[r*.0405,.0062,-.0845,9e-4]],1511436,0,6,8),xt(e,[[r*.012,.0245,-.0955,.0026],[r*.029,.0285,-.0945,.0034],[r*.046,.021,-.083,.0018]],n.hair,.2,8,8),e.add(new xi(.017,.0058,8,16).scale(.7,1.2,1).rotateY(r*1.35).translate(r*.0815,-.004,.008),n.skin),e.add(new gt(.013,10,8).scale(.5,1.2,.9).translate(r*.0775,-.004,.01),n.skin);{let r=new _e(n.skin).lerp(new _e(9058868),.5).getHex(),o=new _e(n.skin).lerp(new _e(2099720),.75).getHex(),a=n.lz||-.1038;xt(e,[[-.021,-.0565,a+.0115,.0012,.002],[-.008,-.0525,a+.0015,.0026,.0034],[0,-.0535,a+8e-4,.0024,.0034],[.008,-.0525,a+.0015,.0026,.0034],[.021,-.0565,a+.0115,.0012,.002]],r,0,8,14),xt(e,[[-.019,-.0585,a+.0115,.0012,.002],[0,-.0625,a+.0012,.0036,.004],[.019,-.0585,a+.0115,.0012,.002]],r,0,8,12),xt(e,[[-.0215,-.057,a+.0105,8e-4],[0,-.0573,a-2e-4,.0011],[.0215,-.057,a+.0105,8e-4]],o,0,6,10)}{let r=n.hat?.93:1,o=new gt(1,40,26,0,Ee*2,0,Ee*.62),a=o.attributes.position;for(let l=0;l<a.count;l++){let c=a.getX(l),u=a.getY(l),h=a.getZ(l),m=h<-.25?Ty(0,.52-u):0,d=1.055+.02*Yp(c*5,h*4)-(m>0?.22:0)-(u<0?.03:0);a.setXYZ(l,c*.0815*d,u*.1225*d*r+.003,h*.1025*d+.009)}e.add(o,n.hair,1,1)}if(xt(e,[[0,-.07,.022,.054,.056],[0,-.13,.026,.05,.052],[0,-.2,.03,.062,.06]],n.skin,0,18,8),n.hat==="cap"){let r=new gt(.0925,30,14,0,Ee*2,0,Ee*.5).scale(.98,.98,1.2).translate(0,.034,.008);e.add(r,n.hatc),xt(e,[[-.062,.036,-.082,.005,.004],[0,.037,-.1,.005,.004],[.062,.036,-.082,.005,.004]],n.hatc,0,8,10);let o=new Ot(.078,.078,.006,28,1,!1,Ee/2,Ee).scale(.95,1,1).rotateX(.16).translate(0,.034,-.082);e.add(o,2303015),e.add(new gt(.007,8,6).translate(0,.119,.008),n.hatc)}if(n.hat==="hard"){e.add(new gt(.106,32,14,0,Ee*2,0,Ee*.5).scale(.96,.92,1.16).translate(0,.034,.006),n.hatc),e.add(new Ot(.112,.117,.009,32).scale(.95,1,1.18).translate(0,.034,-.004),n.hatc);for(let r of[-.03,0,.03])xt(e,[[r,.07,-.112,.006],[r*1.05,.134,-.03,.007],[r,.1,.1,.006]],n.hatc,0,8,12);e.box(0,.07,-.122,.036,.03,.016,2500394,1,0,.3)}if(n.gog){xt(e,[[-.086,.052,-.02,.0085,.004],[0,.06,.112,.0085,.004],[.086,.052,-.02,.0085,.004]],1776670,0,8,18);for(let r of[-1,1])e.add(new xi(.024,.0065,8,20).rotateY(r*-.28).translate(r*.034,.058,-.112),5592666),e.add(new hs(.023,18).rotateY(Ee-r*.28).translate(r*.0345,.058,-.115),2576478)}if(n.ears){xt(e,[[-.09,.01,.012,.007,.01],[-.07,.12,.012,.007,.012],[0,.152,.012,.007,.012],[.07,.12,.012,.007,.012],[.09,.01,.012,.007,.01]],2237222,0,8,22);for(let r of[-1,1])e.add(new Ot(.031,.035,.032,18).rotateZ(Ee/2).scale(1,1.2,1).translate(r*.099,-.004,.01),n.ears);xt(e,[[.1,-.02,-.012,.003],[.085,-.05,-.07,.003],[.04,-.058,-.112,.003]],2237222,0,6,10),e.add(new gt(.008,8,6).translate(.036,-.058,-.113),1052947)}return e.done()}var Dy={tablet:{hip:.93,lean:.03,L:{k:[-.11,.5,-.035],a:[-.13,.1,.03]},R:{k:[.13,.5,-.02],a:[.16,.1,.05]},l:{e:[-.27,1.13,.03],w:[-.13,1.13,-.25],d:[.75,.1,-.6],g:.5},r:{e:[.27,1.12,0],w:[.1,1.2,-.27],d:[-.6,.15,-.75],g:.3}},hips:{hip:.93,lean:0,L:{k:[-.125,.5,-.03],a:[-.17,.1,.03]},R:{k:[.14,.5,-.05],a:[.2,.1,-.02]},l:{e:[-.39,1.17,.1],w:[-.2,.99,-.02],d:[.7,-.5,-.3],g:.35},r:{e:[.24,1.12,.03],w:[.27,.87,-.07],d:[.05,-1,-.18],g:.75}},helmet:{hip:.93,lean:-.02,L:{k:[-.11,.5,-.03],a:[-.14,.1,.03]},R:{k:[.12,.5,-.045],a:[.17,.1,0]},l:{e:[-.36,1.14,.05],w:[-.3,.96,-.17],d:[.55,-.35,-.75],g:.45},r:{e:[.27,1.12,.035],w:[.27,.86,-.05],d:[-.02,-1,-.12],g:.4}},kneel:{hip:.5,lean:.34,L:{k:[-.13,.53,-.4],a:[-.13,.1,-.37]},R:{k:[.14,.09,-.1],a:[.14,.1,.34],toe:1},l:{e:[-.27,.73,-.2],w:[-.09,.735,-.42],d:[.45,-.1,-.85],g:.8},r:{e:[.28,.72,-.17],w:[.11,.8,-.41],d:[-.2,-.1,-.95],g:.85}}};function Zp(n){Nn(n.seed||3);let e=new nt,t=Dy[n.pose],i=n.suit,s=n.trim,r=t.hip,o=r-.93,a=14278112,l=n.glove||2762274,c=An(t.lean),u=an(t.lean),h=(_,M,b)=>{let P=M-.93;return[_,r+P*c-b*u*0,b*c-P*u]},m=(_,M)=>{let b=[_*.092,r+0,0],P=M.k,A=M.a,R=pt(b,P,.5),C=pt(P,A,.42);xt(e,[[b[0],b[1]+.03,b[2],.098,.108],[R[0],R[1],R[2]+.005,.09,.098],[P[0],P[1],P[2],.068,.072],[C[0],C[1],C[2]+.018,.068,.074],[A[0],A[1]+(M.toe?0:.06),A[2],.06,.062]],i,.075,20,34);{let U=pt(P,A,.52),W=pt(P,A,.6);xt(e,[[...U,.0715,.0765],[...W,.0705,.0755]],a,0,20,3)}e.box(P[0],P[1]+(M.toe?.01:-.005),P[2]-(r<.6&&!M.toe?.06:.062),.1,.13,.035,2829359,1,0,.3,0,r<.6&&!M.toe?-.5:0);let E=M.toe,S=A[0],D=A[2],H=new nt;xt(H,[[0,.16,.01,.062,.066],[0,.09,.012,.056,.064],[0,.05,0,.052,.066]],n.boot,.04,16,12),H.loft([[.075,0,.045,.035,.04,2.6],[.04,0,.05,.046,.05,2.8],[-.04,0,.05,.047,.05,2.8],[-.12,0,.038,.05,.037,2.8],[-.185,0,.034,.044,.03,2.6],[-.215,0,.03,.022,.018,2.2]].reverse(),n.boot,20),H.loft([[-.222,0,.009,.026,.009,3],[-.18,0,.009,.05,.009,3],[-.09,0,.009,.055,.009,3],[.05,0,.009,.05,.009,3],[.085,0,.009,.034,.009,3]],1315862,20);for(let U=0;U<5;U++)xt(H,[[-.03,.07+U*.014,-.075+U*.016,.0035],[0,.083+U*.014,-.082+U*.016,.0035],[.03,.07+U*.014,-.075+U*.016,.0035]],12104356,0,6,5);for(let U of H.parts)E?U.rotateX(-1.25):U.rotateY(-_*.16),U.translate(S,E?.1:A[1]-.1,D),e.parts.push(U)};m(-1,t.L),m(1,t.R);let d=(_,M,b,P=0)=>[...h(0,_,P),M,b];xt(e,[d(.86,.13,.1),d(.95,.168,.122),d(1.05,.152,.112),d(1.18,.168,.122,-.006),d(1.31,.186,.122,-.004),d(1.4,.17,.1,.005),d(1.455,.085,.078,.02)],i,.04,32,40);for(let _ of[1.13,1.27])xt(e,[d(_,_>1.2?.186:.1655,.1255,-.005),d(_+.035,_>1.2?.188:.1695,.1255,-.005)],a,0,32,3);xt(e,[d(.975,.172,.127),d(1.018,.165,.122)],1907739,0,32,3),e.box(...h(0,.997,-.124),.05,.038,.016,12101752,1,0,.3,0,t.lean),xt(e,[d(1.42,.1,.09,.018),d(1.485,.073,.073,.022)],s,.03,22,6),xt(e,[[...h(0,1.44,-.066),.0055],[...h(0,1.3,-.126),.0055],[...h(0,1.05,-.116),.0055]],12171700,0,6,12),e.box(...h(-.085,1.215,-.118),.085,.09,.018,i,.82,0,.3,.2,t.lean).box(...h(-.085,1.255,-.129),.089,.02,.008,s,1,0,.3,.2,t.lean).box(...h(.082,1.232,-.126),.058,.038,.008,15790056,1,0,.2,-.2,t.lean).box(...h(.082,1.24,-.131),.04,.008,.004,3112918,1,0,0,-.2,t.lean);for(let[_,M,b,P]of[[-.165,.06,.11,3812382],[.17,.055,.12,3812382],[-.1,.05,.06,2829359]])e.box(...h(_,.945,_<-.12?-.03:_>0?-.02:-.115),M,b,.055,P,1,0,.3,_<-.12||_>0?1.4:0);if(xt(e,[[...h(.19,1,-.02),.009],[...h(.195,.8,-.03),.009]],10132639,0,8,5),e.box(...h(.196,.79,-.03),.02,.05,.045,10132639,1,0,.25),xt(e,[[...h(-.19,1.02,-.05),.011],[...h(-.19,.93,-.05),.011]],12728854,0,8,4),n.vest)for(let _ of[-1,1])xt(e,[[...h(_*.075,1.43,.085),.02,.009],[...h(_*.1,1.478,0),.02,.009],[...h(_*.095,1.38,-.112),.02,.009],[...h(_*.09,1.02,-.122),.02,.009]],s,0,10,24);let v=(_,M)=>{let b=h(_*.175,1.385,.005),P=t.lean>.2?M.e:h(...M.e),A=t.lean>.2?M.w:h(...M.w),R=pt(b,P,.45),C=pt(P,A,.4);xt(e,[[...h(_*.085,1.375,.008),.045,.055],[...h(_*.15,1.39,.006),.066,.072],[b[0]+_*.026,b[1]-.035,b[2],.067,.07],[...R,.06,.063],[...P,.05,.052],[...C,.051,.052],[...A,.037,.038]],i,.085,18,36);{let E=pt(b,P,.52),S=pt(b,P,.68);xt(e,[[...E,.0635,.066],[...S,.0605,.063]],a,0,18,3)}{let E=pt(P,A,.84),S=pt(P,A,1.04);xt(e,[[...E,.044,.045],[...S,.041,.042]],l,.03,16,5)}{let E=pt(b,P,.22);e.add(new hs(.026,18).rotateY(_*Ee/2).translate(E[0]+_*.069,E[1],E[2]),s,1,0)}return Py(e,A,M.d,_,l,M.g),A},g=v(-1,t.l),p=v(1,t.r),f=new nt;if(n.pose==="tablet"){e.box(-.005,1.2,-.33,.27,.19,.014,1710878,1,0,.2,0,-.75),f.box(-.005,1.207,-.326,.245,.165,.004,5224678,.9,0,0,0,-.75);for(let _=0;_<6;_++)f.box(-.07+_%3*.06,1.215+(_>2?.04:0),-.32+(_>2?-.035:0),.04,.016,.003,_%2?16757575:16777215,1.4,0,0,0,-.75)}if(n.pose==="hips"&&(xt(e,[[p[0],p[1]-.09,p[2]+.11,.012],[p[0],p[1]-.1,p[2]-.16,.012]],10922155,0,10,5),e.box(p[0],p[1]-.1,p[2]-.19,.02,.062,.07,10922155,1,0,.25).box(p[0],p[1]-.125,p[2]-.225,.02,.016,.04,10922155).box(p[0],p[1]-.075,p[2]-.225,.02,.016,.04,10922155)),n.pose==="helmet"){e.add(new gt(.15,32,22).scale(1,1.02,1.08).translate(-.305,1,-.09),15526628),e.box(-.305,1+.15,-.09+.01,.045,.03,.22,s,1,0,.3);for(let A of[-1,1])e.add(new Ot(.045,.05,.03,20).rotateZ(Ee/2).translate(-.305+A*.148,1-.02,-.09+.01),s);let P=new gt(.146,28,14,0,Ee*2,Ee*.3,Ee*.36).scale(.95,1,1.04).translate(-.305,1+.002,-.09-.02);f.add(P,1839622,1,.8),xt(e,[[-.305-.05,1-.13,-.09-.1,.012],[-.305,1-.14,-.09-.13,.012],[-.305+.05,1-.13,-.09-.1,.012]],2500394,0,8,8)}if(n.pose==="kneel"){let _=[.01,.745,-.52];xt(e,[[_[0],_[1]-.03,_[2]+.06,.02],[_[0],_[1]+.02,_[2]-.08,.017],[_[0],_[1]+.1,_[2]-.2,.011]],3947841,0,12,10),e.box(_[0],_[1]-.02,_[2]+.08,.045,.09,.05,12737052,1,0,.25),e.pipe([[_[0],_[1]-.06,_[2]+.08],[.1,.34,-.35],[.35,.06,-.1],[.9,.04,.2]],.012,1579291,8),f.add(new gt(.018,10,8).translate(_[0],_[1]+.115,_[2]-.225),10474751,14)}return{body:e.done(),extra:f.parts.length?f.done():null,head:Ly(n),neck:h(0,1.635,-.012),lean:t.lean}}function Uy(n,e,t,i,s,r,o){n.box(t,i+.06,s+.42,.52,.74,.14,2500394,1,0,.3).box(t,i-.18,s,.9,.1,1.9,1513498),n.loft([[s-.1,t,i+.06,.2,.24,2.4],[s+.3,t,i+.1,.27,.26,2.4]],o,14),n.add(new gt(.19,18,14).scale(1,1.05,1.1).translate(t,i+.5,s+.1),15131352),n.add(new gt(.18,16,10,0,Ee*2,Ee*.3,Ee*.4).translate(t,i+.5,s+.06),1380362),n.box(t,i+.7,s+.14,.05,.05,.3,o,1,0,.3),n.box(t,i+.06,s-.75,.6,.26,.2,2763567),e.box(t-.14,i+.15,s-.62,.16,.1,.02,6281471,1.5).box(t+.14,i+.15,s-.62,.16,.1,.02,16751164,1.4)}var Ny={strizh:{body:[[-6,0,-.12,.1,.07,2],[-5.2,0,-.08,.3,.2,2.4],[-3.6,0,0,.62,.44,2.8],[-1.9,0,.05,.95,.68,2.9],[.2,0,.06,1.12,.78,3],[1.9,0,.06,1,.7,3],[2.8,0,.06,.66,.5,2.6]],cab:[0,.52,-2],eng:[[1.88,.1,-1.35,2.35,.92]],w:[[[1.3,.02,.55,3.7,.4],[6.4,-.34,2.35,1.25,.11],.44,.62,1]],can:[[.62,.05,-3.3,1.2,.14],[2.35,.2,-2.65,.5,.05]],fin:[[1.88,.95,1.3,1.9,.2],[2.5,3.1,2.4,.75,.08]]},shershen:{body:[[-6.8,0,-.2,.07,.06,2],[-5.6,0,-.14,.24,.18,2.2],[-3.6,0,-.02,.5,.4,2.4],[-1.6,0,.08,.74,.62,2.5],[.8,0,.08,.8,.64,2.6],[2.6,0,.06,.56,.46,2.4]],cab:[0,.44,-2.1],eng:[[1.32,.3,-.9,2.3,.72],[1.5,-.62,-.2,2.2,.5]],w:[[[.9,.1,-.1,3.4,.34],[5.1,-.5,3.5,.85,.09],.3,.42,1],[[.9,-.1,1.6,1.6,.2],[2.9,-1.35,3,.5,.06],.5,.7]],can:[[.4,.02,-4.1,1,.1],[1.7,-.05,-3.3,.35,.04]],fin:[[1.2,.9,1.4,1.8,.16],[2.1,3.5,3.1,.5,.06]]},bastion:{body:[[-5,0,-.2,.5,.26,3.4],[-4.3,0,-.16,.95,.5,3.6],[-2.6,0,0,1.3,.84,3.8],[0,0,.1,1.55,1.05,3.8],[2,0,.1,1.5,1,3.8],[3,0,.06,1.1,.7,3.2]],cab:[0,.74,-2],eng:[[2.62,.25,-1.7,2.5,1.12]],w:[[[1.6,-.3,.2,4.2,.6],[6.7,-.8,.9,2.3,.26],.5,.74,1],[[1.6,.3,-1.2,1.6,.34],[4.3,1.2,-.6,1,.16],.5,.72,2]],fin:[[2.62,1.3,1.2,2.1,.3],[2.9,2.7,1.8,1.2,.14]],arm:1},kometa:{body:[[-6.4,0,-.1,.08,.08,2],[-5,0,-.06,.38,.28,2.3],[-3,0,.02,.74,.55,2.5],[-.6,0,.08,1.02,.74,2.6],[1.6,0,.08,.94,.66,2.6],[2.9,0,.06,.6,.46,2.4]],cab:[0,.52,-2.3],eng:[[1.75,.12,-1.2,2.6,.9]],w:[[[1.3,0,1.2,3.1,.36],[6.6,.1,-2.3,1,.1],.45,.64,1],[[1.2,-.3,1.5,1.8,.2],[3.6,-1.5,2.6,.6,.07],.5,.7]],can:[[.6,.1,-3.4,1,.12],[2,.5,-3,.4,.05]],fin:[[1.75,.95,1.6,1.7,.18],[2.9,2.9,2.9,.6,.07]]},fantom:{body:[[-6.2,0,-.05,.06,.04,1.5],[-4.6,0,0,.62,.26,1.6],[-2.2,0,.04,1.35,.56,1.7],[.6,0,.04,1.75,.7,1.8],[2.4,0,.02,1.5,.46,1.8],[3,0,0,1.2,.3,1.8]],cab:[0,.4,-1.8],eng:[[1.1,.06,-.6,2.4,.66]],w:[[[1.1,0,-.5,5.6,.34],[6.9,-.1,3.3,.8,.07],.36,.44,1],[[4.2,-.02,2.3,1.6,.12],[5.6,1.3,3.8,.4,.04],.6,.8]],fin:[[1.3,.5,1.6,1.6,.14],[2.6,2,3,.5,.05]]},grom:{body:[[-5.4,0,-.3,.3,.2,3],[-4.4,0,-.24,.74,.42,3.4],[-2.4,0,-.05,1.12,.8,3.4],[.2,0,.1,1.36,1.02,3.4],[2.2,0,.14,1.3,.98,3.4],[2.9,0,.1,.9,.7,3]],cab:[0,.66,-2.2],eng:[[2.35,.55,-1.3,2.4,.84],[2.2,-.85,-.8,2.2,.7]],w:[[[1.4,.1,.4,3.8,.5],[6.9,1,1.4,1.5,.16],.4,.56,1],[[1.4,-.3,.5,3.4,.44],[6.2,-1.9,1.3,1.4,.14],.4,.56,1]],fin:[[2.35,1.35,1.2,1.8,.22],[2.7,3,2.1,.8,.09]],arm:1}};function $p(n,e){Nn(4242);let t=Ny[n.id],i=n.W,s=n.O,r=new nt,o=new nt,a=new nt,l=[],c=[],u=new _e(...n.glow.map(g=>g/6.5));r.loft(t.body,i,36);let h=g=>{let p=t.body;for(let f=1;f<p.length;f++)if(g<=p[f][0])return pt(p[f-1],p[f],(g-p[f-1][0])/(p[f][0]-p[f-1][0]));return p.at(-1)};for(let g of[-4.2,-3.1,-.7,.5,1.6]){let p=h(g);r.loft([[g-.035,p[1],p[2],p[3]*1.012,p[4]*1.012,p[5]],[g+.035,p[1],p[2],p[3]*1.012,p[4]*1.012,p[5]]],ds,36)}{let g=h(-4.7),p=h(-4.1);r.loft([[-4.7,0,g[2],g[3]*1.02,g[4]*1.02,g[5]],[-4.1,0,p[2],p[3]*1.02,p[4]*1.02,p[5]]],s,36)}r.mirror(g=>r.pipe([[g*.05,t.body[0][2],t.body[0][0]+.2],[g*.06,t.body[0][2],t.body[0][0]-1.1]],.022,Bt,5));{let g=h(.8),p=g[2]+g[4];r.box(0,p,.9,g[3]*.74,.26,3,5657420).box(0,p+.12,.9,g[3]*.46,.2,2.7,i),r.greeble(46,-g[3]*.62,g[3]*.62,-.4,2.3,p+.06,i,.62),r.mirror(f=>r.pipe([[f*g[3]*.5,p+.1,-.5],[f*g[3]*.56,p+.16,.7],[f*g[3]*.42,p+.08,2.3]],.055,Bt)),r.greeble(26,-g[3]*.6,g[3]*.6,-2,2.4,g[2]-g[4],5986384,.8,-1),r.mirror(f=>{for(let _=0;_<9;_++){let M=-3+_*.62,b=h(M);r.box(f*b[3]*.985,b[2]+ie(-.2,.2)*b[4],M,.09,b[4]*ie(.3,.7),ie(.3,.52),_%4===1?s:_%3?i:6315349)}}),r.box(0,p+.3,2.2,.1,.5,.6,s).pipe([[0,p+.4,1.9],[0,p+1.15,2.25]],.02,Bt,5)}{let g=t.body.at(-1),p=g[0],f=g[3],_=g[4];r.loft([[p-.02,g[1],g[2],f*1.03,_*1.03,g[5]],[p+.16,g[1],g[2],f*.98,_*.98,g[5]]],Xn,30),r.loft([[p+.14,g[1],g[2],f*.84,_*.82,g[5]],[p+.19,g[1],g[2],f*.84,_*.82,g[5]]],1052947,30);for(let M=-2;M<3;M++)r.box(g[1],g[2]+M*_*.28,p+.2,f*1.4,.045,.1,Bt);r.box(g[1],g[2],p+.24,f*.5,_*.7,.16,3026739,1,0,.3),r.tube(g[1],g[2],p+.34,_*.24,_*.3,.2,Bt,16),o.add(new hs(_*.2,16).translate(g[1],g[2],p+.45),u,2.2,0),r.mirror(M=>o.box(M*f*.62,g[2]+_*.1,p+.24,.08,.16,.05,16726554,3))}let[m,d,v]=t.cab;Uy(r,o,m,d,v,i,s);{let g=[[-1.5,.1,.05],[-1.1,.33,.32],[-.4,.5,.62],[.25,.52,.7],[.8,.42,.5],[1.3,.24,.16]];a.loft(g.map(([p,f,_])=>[v+p,m,d+.02,f,_,2.1]),10470618,24);for(let p of[1,2,4]){let[f,_,M]=g[p];r.add(new xi(1,.06,6,20,Ee).scale(_*1.03,M*1.05,1).translate(m,d+.02,v+f),p===4?i:5591885)}r.mirror(p=>r.pipe(g.map(([f,_])=>[m+p*_*1.02,d+.04,v+f]),.055,i))}for(let[g,p,f,_,M]of t.eng)r.mirror(b=>{let P=Cy(r,o,b*g,p,f,_,M,i,s,u,e);l.push(P),r.box(b*g*.55,p,(f+_)/2,g*.6,M*.7,(_-f)*.5,4868162)});for(let[g,p,f,_,M]of t.w)r.mirror(b=>{let P=S=>[S[0]*b,...S.slice(1)],A=P(g),R=P(p),C=si(R[1]-A[1])>si(R[0]-A[0]);r.wing(A,pt(A,R,f),i).wing(pt(A,R,f),pt(A,R,_),s).wing(pt(A,R,_),R,i);for(let S of[f,_,.16]){let D=pt(A,R,S),H=pt(A,R,S+.008);D[4]*=1.05,H[4]*=1.05,D[3]*=1.004,H[3]*=1.004,r.wing(D,H,ds)}let E=S=>{let D=pt(A,R,S);return[D[0],D[1],D[2]+D[3]*.5+D[3]*.09,D[3]*.15,D[4]*.3]};if(r.wing(E(.2),E(.52),6973279).wing(E(.55),E(.9),s),!C)for(let S=0;S<15;S++){let D=ie(.08,.92),H=ie(-.3,.24),U=pt(A,R,D),W=Ry(R[1]-A[1],R[0]-A[0]);r.box(U[0],U[1]+U[4]*.46,U[2]+U[3]*H,ie(.14,.55),.05,ie(.14,.6),ie()<.5?i:6315349,.95,b>0?W:W-Ee)}if(!C){let S=pt(A,R,.1),D=pt(A,R,.9);r.pipe([[S[0],S[1]+S[4]*.5,S[2]-.3],pt(S,D,.5).slice(0,3).map((H,U)=>U===1?H+.22:H-(U===2?.1:0)),[D[0],D[1]+D[4]*.5,D[2]-.1]],.035,Bt,5)}if(o.box(R[0],R[1]+.12,R[2]+R[3]*.3,.09,.07,.16,b<0?16722458:3538810,3.5),M){let S=R[0],D=R[1],H=R[2]-.3,U=1+e.dmg*.22,W=M===2?.8:1;r.loft([[H-1.1*W,S,D,.13*U,.13*U,2.4],[H-.5,S,D,.21*U,.21*U,2.6],[H+1.2*W,S,D,.2*U,.2*U,2.6],[H+1.8*W,S,D,.1,.1,2]],i,16),r.tube(S,D,H+1,.23*U,.23*U,.2,s);for(let y of e.dmg>1?[-1,1]:[0]){r.tube(S+y*.1,D,H-2*W,.055*U,.065*U,2*W,Xn,10).tube(S+y*.1,D,H-3*W,.09*U,.09*U,.26,Bt,10);for(let N=0;N<4;N++)r.tube(S+y*.1,D,H-(1.4+N*.3)*W,.1*U,.1*U,.06,Bt,10)}(M===1||!c.length)&&c.push([S,D,H-3.2*W])}});if(t.can&&r.mirror(g=>{let p=f=>[f[0]*g,...f.slice(1)];r.wing(p(t.can[0]),p(pt(...t.can,.6)),i).wing(p(pt(...t.can,.6)),p(t.can[1]),s)}),r.mirror(g=>{let p=b=>[b[0]*g,...b.slice(1)],[f,_]=t.fin.map(p);r.wing(f,pt(f,_,.58),i).wing(pt(f,_,.58),pt(f,_,.8),s).wing(pt(f,_,.8),_,i),r.wing(pt(f,_,.57),pt(f,_,.59),ds);let M=pt(f,_,.3);r.box(M[0],M[1],M[2]+.1,M[4]*1.3,.5,.6,6315349),o.box(_[0],_[1]+.05,_[2]+.2,.07,.07,.18,16777215,2)}),(t.arm||e.hp)&&r.mirror(g=>{for(let p=0;p<(t.arm?2:0)+e.hp*2;p++){let f=-2.5+p*1.15,_=h(f);r.box(g*_[3]*1.04,_[2]+.08,f,.16,_[4]*1.15,.98,p%2?s:9078395,1,g*-.06,.25);for(let M of[-1,1])r.box(g*_[3]*1.12,_[2]+.08+M*_[4]*.4,f,.07,.08,.08,Bt)}}),e.mag){let g=h(-3.2);r.mirror(p=>{p<0&&e.mag<2||(r.add(new gt(.34,18,8,0,Ee*2,0,Ee*.38).rotateX(-Ee*.62).translate(p*.4,g[2]+g[4]+.34,-3),Bt),o.add(new gt(.07,8,6).translate(p*.4,g[2]+g[4]+.45,-3.2),5823743,3))})}return{hull:r.done(),glow:o.done(),glass:a.done(),eng:l,guns:c}}function Jp(){Nn(91);let n=3947329,e=10230290,t=new nt,i=new nt;t.loft([[-3.2,0,0,.1,.08,2],[-2.2,0,.02,.44,.3,2.2],[-.6,0,.05,.8,.56,2.4],[1,0,.05,.78,.54,2.6],[2.1,0,0,.5,.4,2.4]],n,24).box(0,.52,.5,.36,.4,2,5591898).greeble(26,-.5,.5,-.4,1.9,.55,6710123,.7),i.box(0,.2,-2.05,.56,.07,.3,16722448,5);for(let s=0;s<4;s++)t.box(0,.06+s*.1-.2,-2.35+s*.1,.5-s*.05,.03,.2,ds);return t.mirror(s=>{let r=[[s*.6,0,.7,2.6,.38],[s*2.3,.5,.9,1.9,.24],[s*3.5,.3,-.7,1.4,.16],[s*3.5,-.2,-2.7,.5,.05]];t.wing(r[0],r[1],n).wing(r[1],r[2],e).wing([s*3.3,.3,-.6,1.7,.16],[s*3.95,-.1,-2.9,.7,.05],5920607),t.wing([s*.5,-.2,.8,1.6,.24],[s*2,-1.7,-.4,.6,.06],n).wing([s*1.6,-1.3,-.1,.8,.1],[s*2.05,-1.8,-1.2,.3,.04],e),t.loft([[-.2,s*.95,.02,.28,.28,2],[.8,s*.95,.02,.42,.42,2],[2,s*.95,.02,.4,.4,2]],2763310,16),t.add(new Ot(.36,.43,.8,14,1,!0).rotateX(Ee/2).translate(s*.95,.02,2.35),Xn),Go(i,s*.95,.02,2.2,.37,16724504,1.1),t.tube(s*1.35,-.18,-1.3,.06,.08,2.2,Xn,8).tube(s*1.35,-.18,-2.3,.1,.1,.22,Bt,8);for(let o=0;o<6;o++)t.box(s*ie(1.2,2.9),.44+ie(0,.1),ie(.1,1.2),.3,.07,.4,5591898)}),[t.done(),i.done()]}function Kp(){Nn(17);let n=2894641,e=12590352,t=12159532,i=new nt,s=new nt;i.loft([[-4.4,0,0,.08,.08,2],[-3,0,.04,.4,.32,2.2],[-1,0,.1,.78,.6,2.4],[1.2,0,.1,.85,.62,2.6],[2.5,0,.04,.56,.44,2.4]],n,26).greeble(34,-.55,.55,-.6,2.2,.66,6117986,.7),s.box(0,.34,-2.4,.44,.08,.5,16756768,4);for(let[r,o]of[[Ee/2,1],[Ee/2+2.15,0],[Ee/2-2.15,0]]){let a=new nt;a.wing([.6,0,.8,3.2,.4],[2.4,0,.3,2,.26],n).wing([2.4,0,.3,2,.26],[3,0,.05,1.6,.2],t).wing([3,0,.05,1.6,.2],[4.2,0,-2.2,.5,.06],e);for(let u of a.parts)u.rotateZ(r),i.parts.push(u);let l=An(r)*2.4,c=an(r)*2.4;i.tube(l,c,-1.4,.07,.1,2.6,Xn,8),s.box(l,c,-2.75,.1,.1,.1,16726554,5)}for(let[r,o]of[[-.55,-.1],[.55,-.1],[0,.55]])i.add(new Ot(.34,.44,1,14,1,!0).rotateX(Ee/2).translate(r,o,2.7),Xn),i.tube(r,o,1.9,.3,.42,1,2302759,14),Go(s,r,o,2.55,.36,16734746,1.1);return[i.done(),s.done()]}var Zr=(n,e,t,i,s,r=1,o=5920864)=>{n.add(new Ot(1.1*s,1.35*s,.8*s,16).translate(e,t+.3*s*r,i),o),n.box(e,t+1.1*s*r,i+.1*s,1.5*s,1.1*s,2*s,o,1,0,.2),n.mirror(a=>n.tube(e+a*.4*s,t+1.2*s*r,i-1.9*s,.13*s,.17*s,2.6*s,Xn,8).tube(e+a*.4*s,t+1.2*s*r,i-3.1*s,.22*s,.22*s,.4*s,Bt,8))},Hh=(n,e,t,i=16767392,s=16742970)=>{for(let r=0;r<e;r++){let[o,a,l,c]=t(r);n.box(o,a,l,c?.16:.5,.22,c?.5:.16,ie()<.8?i:s,ie(1.5,4),0,0)}};function jp(){Nn(5);let n=4868431,e=6841965,t=9181972,i=new nt,s=new nt;i.loft([[-30,0,0,3.6,2.4,4],[-22,0,0,4.4,3,4],[-6,0,.4,5.4,4,4],[12,0,.8,7,5,4],[26,0,.8,7.6,5.4,4],[31,0,.6,6.4,4.4,4]],n,32),i.box(0,0,-30,20,3.4,8,e,1,0,.22).box(0,0,-34.6,17,2,2.4,2829103,1,0,.3).box(0,2,-29,16,1,5,t,1,0,.3),i.mirror(r=>{i.box(r*9.4,0,-29,3,5,12,n,1,0,.25).tube(r*9.4,0,-37,.5,.7,7,Xn,12).tube(r*9.4,0,-40,.9,.9,1.2,Bt,12),i.box(r*7.4,.4,2,2.2,4.4,40,e,1,0,.2).box(r*8.2,.4,4,1.2,1.6,34,t,1,0,.25),i.wing([r*7,-1,16,20,2],[r*17,-4,22,9,.8],n).wing([r*14.4,-3.2,20.4,12,1.1],[r*17.2,-4.1,22.1,9,.9],t),Zr(i,r*5,5,-8,1.3),Zr(i,r*5.4,5.7,6,1.3),Zr(i,r*13,-1.8,18,1.1)}),i.box(0,7.4,17,9,5,14,e,1,0,.16).box(0,11,18,6,3,9,n,1,0,.16).box(0,13.6,17,13,2.2,5,e,1,0,.3).box(0,15.4,19,3,2,3,t,1,0,.2),i.mirror(r=>i.pipe([[r*3,14.5,19],[r*3.4,21,21]],.12,Bt).add(new gt(1.3,16,8,0,Ee*2,0,Ee*.4).rotateX(-1.2).translate(r*5,15.6,18),Bt)),i.greeble(170,-5,5,-24,10,4.6,e,3.4).greeble(90,-6,6,-20,28,-4.6,3815742,3.6,-1),i.mirror(r=>{for(let o=0;o<40;o++)i.box(r*8.7,ie(-1.6,2.2),ie(-16,22),.9,ie(.4,1.6),ie(.6,3),ie()<.15?t:e)});for(let[r,o,a]of[[-4.2,2.4,2.3],[4.2,2.4,2.3],[-4.2,-2.2,2.3],[4.2,-2.2,2.3],[0,.2,1.8]])i.loft([[28,r,o,a*1.05,a*1.05,2],[32,r,o,a*1.2,a*1.2,2]],2763053,22),i.add(new Ot(a*.95,a*1.2,3.4,22,1,!0).rotateX(Ee/2).translate(r,o,33.4),Xn),i.add(new Ot(a*.85,a*1.08,3.4,22,1,!0).scale(-1,1,1).rotateX(Ee/2).translate(r,o,33.4),657932),Go(s,r,o,32.8,a*.9,16726550,1.1);return Hh(s,120,r=>r<60?[(r%2?1:-1)*4.55,ie(5.6,9.4),ie(11,23),1]:r<80?[ie(-6,6),13.6+ie(-.5,.6),14.4]:[(r%2?1:-1)*8.55,ie(-1,2),ie(-15,22),1]),[i.done(),s.done()]}function Qp(){Nn(8);let n=4673626,e=6779260,t=11039770,i=new nt,s=new nt;i.mirror(r=>{i.loft([[-31,r*13,0,1.6,2.4,3.4],[-22,r*13,0,4,5,3.6],[2,r*13,0,5.4,6.6,3.8],[24,r*13,0,5,6,3.8],[30,r*13,0,4,4.8,3.6]],n,30),i.box(r*18.4,0,2,1.4,5,36,e,1,0,.2).box(r*19,2.8,2,.9,1,34,t,1,0,.25),i.greeble(80,r*10,r*16,-20,22,5.9,e,3).greeble(40,r*10,r*16,-20,22,-5.9,3488837,3.2,-1),Zr(i,r*13,6.4,-14,1.2),Zr(i,r*13,6.8,14,1.3),Zr(i,r*13,-6.6,0,1.2,-1);for(let o of[2.6,-2.6])i.add(new Ot(2,2.5,4,20,1,!0).rotateX(Ee/2).translate(r*13,o,32),Xn),Go(s,r*13,o,31,1.9,16752672);for(let o=0;o<5;o++)s.box(r*8.1,0,-14+o*7.5,.1,4.6,5.2,16757575,1.1);Hh(s,60,()=>[r*18.3+r*.82,ie(-2,2),ie(-15,19),1])});for(let r of[4.6,-4.6])i.box(0,r,0,18,2.2,38,e,1,0,.16);for(let r=0;r<6;r++)i.box(0,3.3,-15+r*6.4,16,.6,.8,t).box(0,-3.4,-15+r*6.4,16,.5,.8,2896184),s.box(0,-3.2,-12+r*6.4,10,.06,.3,16767120,2.5);return i.box(0,8.6,6,8,6,12,n,1,0,.18).box(0,13,7,12,2.6,5,e,1,0,.3).box(0,15.6,8,3,3,3,t,1,0,.2),i.greeble(60,-7,7,-16,18,5.7,e,2.6),Hh(s,24,()=>[ie(-5.5,5.5),13+ie(-.6,.6),4.4]),i.pipe([[0,16,8],[0,24,9]],.16,Bt),[i.done(),s.done()]}function em(){Nn(6);let n=new nt,e=new nt,t=30,i=(s,r)=>{let o=new nt,a=new nt;r(o,a);for(let l of o.parts)l.rotateZ(s),n.parts.push(l);for(let l of a.parts)l.rotateZ(s),e.parts.push(l)};for(let s=0;s<t;s++)i(s/t*Ee*2,(r,o)=>{let a=s%5===0;r.box(19,0,0,a?7:4,3.9,a?12:7,a?5582927:4604492,1,0,.2),r.box(19.4,0,-3.8,2.4,2.6,1,6775406),s%2&&r.box(21.4,0,0,1.4,2.2,4,6973042),o.box(16.9,0,0,.3,2.2,.7,16732888,3);for(let l=0;l<5;l++)r.box(19+ie(-1.6,1.8),ie(-1.4,1.4),ie(3.4,4.2),ie(.5,1.4),ie(.4,1),.7,ie()<.3?8006250:6973042);a&&(r.box(12.4,0,0,8,1,1.6,3486011,1,0,.25).box(12.4,0,1.2,6,.4,.5,8006250),r.tube(22,0,-5,.9,1.4,8,2828336,16).tube(22,0,-9.4,1.3,1.3,1,Bt,16),o.tube(22,0,-9.95,.7,.7,.1,16739040,14,!1,6),r.loft([[-1.6,8.6,0,.4,.8,2.4],[0,8.6,0,.7,1.4,2.4],[1.6,8.6,0,.4,.8,2.4]],5582927,14))});return[n.done(),e.done()]}function tm(){Nn(44);let n=new nt,e=new nt,t=7170660,i=9078397;n.add(new xi(.62,.075,10,48).rotateX(Ee/2),t);for(let s=0;s<24;s++){let r=s/24*Ee*2;n.box(An(r)*.63,0,an(r)*.63,.13,.19,.11,s%6?i:10107424,1,0,.2,-r),s%6===0&&n.box(An(r)*.3,0,an(r)*.3,.6,.05,.06,t,1,0,.2,-r);for(let o=0;o<4;o++)e.box(An(r+o*.05)*.7,ie(-.05,.05),an(r+o*.05)*.7,.02,.018,.02,16768160,3,0,0)}n.loft([[-1,0,0,.04,.04,2],[-.7,0,0,.1,.1,2],[-.2,0,0,.16,.16,2],[.25,0,0,.15,.15,2],[.6,0,0,.08,.08,2],[1,0,0,.05,.05,2]],i,20),n.parts.at(-1).rotateX(Ee/2);for(let s=0;s<60;s++){let r=ie(0,6.28),o=ie(-.6,.6);n.box(An(r)*.14,o,an(r)*.14,.07,ie(.03,.14),.05,ie()<.15?10107424:t,1,0,.1,-r),s%2&&e.box(An(r)*.165,o,an(r)*.165,.014,.014,.014,16768160,3,0,0)}return n.mirror(s=>{n.box(s*.28,.82,0,.5,.02,.02,t);for(let r=0;r<3;r++)n.box(s*(.2+r*.15),.82,0,.13,.012,.46,1847125)}),e.add(new gt(.03,8,6).translate(0,-1.02,0),16726554,5),[n.done(),e.done()]}function Vh(n){Nn(n?71:70);let e=new nt,t=new nt,i=n?5591118:7828588,s=n?16726552:7325951;e.loft([[-1,0,0,.05,.04,3],[-.6,0,0,.13,.09,3.4],[.3,0,0,.17,.12,3.4],[.9,0,0,.12,.1,3]],i,18).box(0,.16,.35,.14,.14,.3,i,1.1).box(0,.27,.36,.24,.05,.1,i,1.2),e.mirror(r=>e.wing([r*.14,0,.4,.7,.06],[r*.5,n?-.12:.04,.62,.3,.03],i).loft([[.2,r*.5,n?-.12:.04,.05,.05,2],[.95,r*.5,n?-.12:.04,.06,.06,2]],i,10)),e.greeble(70,-.12,.12,-.6,.8,.1,i,.16);for(let r=0;r<60;r++)t.box((r%2?1:-1)*.165,ie(-.05,.06),ie(-.5,.7),.01,.01,.02,16769200,2.5,0,0);for(let r of[-.5,0,.5])t.add(new hs(.055,10).translate(r,r?n?-.12:.04:0,.97),s,7);return[e.done(),t.done()]}function nm(){Nn(33);let n=new nt;n.loft([[-1.2,0,0,.12,.1,3],[-.7,0,0,.28,.22,3.4],[.3,0,0,.32,.26,3.4],[1,0,0,.22,.2,3]],5920336,18).box(.1,.3,.4,.3,.22,.7,7169886).wing([-.2,0,.1,1.1,.1],[-.95,-.1,.5,.5,.05],4867906).wing([.2,0,.3,.8,.1],[.6,.2,.5,.5,.06],8007452),n.mirror(t=>n.tube(t*.15,0,1.15,.12,.16,.5,ds,12)),n.greeble(60,-.26,.26,-.9,.9,.24,6972764,.5);for(let t=0;t<26;t++)n.box(ie(-.3,.3),ie(-.26,.26),ie(-1.2,.9),ie(.04,.2),ie(.03,.16),ie(.05,.4),ie()<.2?8007452:3815218,1,ie(-.6,.6));for(let t=0;t<9;t++)n.box(ie(-.2,.2),ie(-.2,.2),-1.1-ie(0,.5),.025,.025,ie(.4,1),3815218,1,ie(0,3),.1,ie(-.5,.5));return n.done()}function im(n,e){Nn(12);let t=new nt,i=new nt,s=12;for(let r=0;r<s;r++){let o=r/s*Ee*2,a=new nt,l=new nt,c=2*(n+3)*Math.tan(Ee/s);a.box(n+4,0,0,2,c*.98,e*.98,r%3?4868163:3947320,1,0,.08);for(let u of[-e/2+1,0])a.box(n+1.4,0,u,3.6,c*.8,1.8,6117971,1,0,.16);for(let u=0;u<12;u++)a.box(n+2.4+ie(0,.6),ie(-c*.4,c*.4),ie(-e*.46,e*.46),ie(.6,1.8),ie(.5,3),ie(1,7),ie()<.12?9054742:ie()<.5?3420718:7038815);if(a.pipe([[n+2.2,c*.3,-e/2],[n+2,c*.33,0],[n+2.2,c*.3,e/2]],.28,7828330),r%3===0)for(let u of[-e*.3,e*.12])l.box(n+2.5,0,u,.3,.7,5,16761466,4);else r%3===1&&l.box(n+2.6,c*.1,0,.2,.22,e*.8,16726556,1.7);for(let u of a.parts)u.rotateZ(o),t.parts.push(u);for(let u of l.parts)u.rotateZ(o),i.parts.push(u)}return[t.done(),i.done()]}function sm(){Nn(3);let n=new nt,e=new nt;n.box(0,0,0,1,1,1,6969928,1,0,.06);for(let t=-4;t<5;t++)n.box(t*.11,0,.5,.05,.9,.12,t%2?13081118:2236962);for(let t=0;t<16;t++)n.box(ie(-.45,.45),ie(-.4,.4),-.52,ie(.03,.1),ie(.1,.3),.1,4868163);return e.box(0,.52,.3,.94,.05,.1,16730650,3.5).box(0,-.52,.3,.94,.05,.1,16730650,3.5),[n.done(),e.done()]}function rm(){Nn(77);let n=new nt,e=new nt,t=22,i=15,s=-26,r=24,o=6250595,a=3553082,l=12737052;for(let c=-5;c<5;c++)for(let u=-6;u<6;u++)n.box(c*4.4+2.2,-.3,u*4.4+1,4.32,.5,4.32,c+u&1?4934735:4408391,ie(.85,1.1),0,.03);n.add(new Ot(9.2,9.8,.5,72).translate(0,.2,0),3816254).add(new Ot(8.6,8.6,.12,72).translate(0,.5,0),5592666).add(new xi(9.25,.13,8,90).rotateX(Ee/2).translate(0,.45,0),l);for(let c=0;c<48;c++){let u=c/48*Ee*2;c%2&&e.box(An(u)*9,.47,an(u)*9,.5,.05,.13,7330047,2.6,0,0,-u-Ee/2),c%4===0&&n.box(An(u)*7.6,.57,an(u)*7.6,1.2,.03,.26,13081118,1,0,0,-u)}n.mirror(c=>{n.box(c*(t+.6),i/2,0,1,i+1,r-s+4,o,.8,0,.03);for(let u=0;u<7;u++){let h=s+3+u*7.6;n.box(c*(t-.3),i/2,h,1.6,i,1.2,a,1.2,0,.12).box(c*(t-2.6),i-1.6,h,5.4,1,1,a,1.2,c*-.5,.12),e.box(c*(t-1.15),6.4,h,.1,4.6,.22,16764822,3),n.box(c*(t-1.15),.9,h,.2,1.2,1.24,l)}for(let u of[10.6,11.3,12])n.pipe([[c*(t-.8),u,s],[c*(t-.9),u-.12,0],[c*(t-.8),u,r]],.2,u>11?Bt:9255452);for(let u=0;u<46;u++){let h=ie(.6,3);n.box(c*(t-.1),ie(1,9.6),ie(s+2,r-2),ie(.3,.8),h,ie(.6,3),ie()<.1?l:ie()<.5?a:7632250,1,0,.1)}for(let u=0;u<40;u++)e.box(c*(t-.55),ie(1.4,8),ie(s+2,r-2),.06,.08,.16,ie()<.5?5626111:ie()<.6?16756784:5963658,3,0,0)}),n.box(0,i+.8,0,t*2+2,1,r-s+4,a,.7,0,.02);for(let c=0;c<6;c++){let u=s+6+c*8;n.box(0,i-.3,u,t*2,.7,.7,5592666);for(let h=-4;h<4;h++)n.box(h*5+2.5,i-1,u,5.2,.22,.22,5592666,1,h&1?.3:-.3)}for(let c of[-11,0,11])for(let u of[-12,0,12])n.box(c,i-.7,u,7,.4,2.4,2500394),e.box(c,i-.93,u,6.6,.06,2,16773336,c?2.2:3.2,0,0);n.box(0,i/2,r+1,t*2+2,i+1,1,o,.8,0,.03);for(let c=-4;c<5;c++)n.box(c*4.8,i/2,r+.2,1,i,.8,a,1.2);n.box(0,4.4,r+.1,13,9,.6,4868943,1,0,.05).box(0,9.4,r-.1,14.4,.9,.9,l);for(let c=0;c<7;c++)n.box(0,1+c*1.2,r-.3,12.4,.12,.2,a);n.mirror(c=>n.box(c*18.6,i/2,s-.6,8,i+1,2,o,.85,0,.05).box(c*14.4,6,s-.4,1.3,13,2.6,l,1,0,.16)),n.box(0,13.4,s-.4,30,2.6,2.6,a,1.2,0,.14),n.mirror(c=>e.box(c*13.65,6,s+.2,.1,12,.3,6277375,3.4,0,0)),e.box(0,12.02,s+.2,27,.1,.3,6277375,3.4,0,0);for(let c=0;c<14;c++)n.box(-13+c*2,-.02,s+1.6,1.1,.08,1,13081118,1,0,0,.6);n.box(-17,1.1,4,3.4,.25,9,7828330,1,0,.1);for(let c of[.4,7.6])n.mirror(u=>n.box(-17+u*1.4,.5,c,.24,1,.24,a));n.greeble(40,-18.3,-15.8,0,8,1.28,9078395,1.5),n.box(-19.4,4.4,4,.3,3.2,8,a);for(let c=0;c<12;c++)n.box(-19.1,ie(3.2,5.6),ie(.6,7.4),.14,ie(.5,1.2),.16,ie()<.4?l:Bt,1,0,.2,0,ie(-.4,.4));e.box(-19.15,6.2,4,.1,.12,7.4,16773336,3,0,0);for(let[c,u,h,m,d,v,g,p]of[[16.6,1,10,3,2.2,3,7040856,.1],[17,2.9,10.3,2,1.6,2,l,.3],[13.4,.8,13.4,2.4,1.7,2.4,5592666,.5],[16.8,.9,5.6,2.2,1.9,3.6,5202544,-.1],[-15,.9,14.6,3,1.9,2.4,7040856,.25],[-12,.6,17,2,1.3,2,l,-.4]]){n.box(c,u,h,m,d,v,g,1,0,.06,p);for(let f of[-.3,.3])n.box(c,u,h,m*1.03,d*.1,v*1.03,a,1,0,.1,p)}for(let c=0;c<5;c++)n.add(new Ml(.42,1.7,5,14).translate(18.8,1.4,-6-c*1.2),c%2?10103320:4156038),n.add(new Ot(.14,.14,.4,8).translate(18.8,2.8,-6-c*1.2),Bt);return n.pipe([[-15.6,1.4,2],[-13,.1,1],[-11,.06,3.4],[-9.4,.3,2.6],[-6.4,1.5,2.4]],.13,1579291,8).pipe([[18,1.2,-6],[14,.1,-4],[11.4,.08,-5.6],[9.4,.4,-3.4],[6.2,1.5,-.4]],.13,9255452,8),n.box(0,i-1.6,2,1,.8,36,l,1,0,.1).box(0,i-2.4,13,2.2,1.2,2.2,a).pipe([[0,i-3,13],[.1,i-5,13],[0,i-6.2,13]],.06,Bt).box(0,i-6.6,13,.5,.8,.5,l,1,0,.25),n.mirror(c=>{n.box(c*2.1,.95,1.2,.5,1,1.1,a,1.4,0,.15),n.box(c*2.1,1.5,1.2,.9,.16,1.6,l,1,0,.2)}),n.box(0,.95,-2.8,.5,1,.9,a,1.4,0,.15).box(0,1.5,-2.8,.9,.16,1.2,l,1,0,.2),[n.done(),e.done()]}var Ws=[["ru","\u0420\u0443\u0441\u0441\u043A\u0438\u0439","ru-RU"],["en","English","en-US"],["de","Deutsch","de-DE"],["uk","\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430","uk-UA"],["es","Espa\xF1ol","es-ES"],["fr","Fran\xE7ais","fr-FR"]],Ul={"\u0421\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430":["Through the Rings","Durch die Ringe","\u041A\u0440\u0456\u0437\u044C \u043A\u0456\u043B\u044C\u0446\u044F","A trav\xE9s de los anillos","\xC0 travers les anneaux"],"\u041B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B, \u0441\u0431\u0438\u0432\u0430\u0439 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0441\u0442\u0430\u0432\u044C \u0440\u0435\u043A\u043E\u0440\u0434\u044B.":["Fly through the gates, collect crystals, shoot down enemies and set records.","Flieg durch die Tore, sammle Kristalle, schie\xDF Gegner ab und stell Rekorde auf.","\u041B\u0435\u0442\u0438 \u043A\u0440\u0456\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0437\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438, \u0437\u0431\u0438\u0432\u0430\u0439 \u0432\u043E\u0440\u043E\u0433\u0456\u0432 \u0456 \u0441\u0442\u0430\u0432 \u0440\u0435\u043A\u043E\u0440\u0434\u0438.","Cruza las puertas, recoge cristales, derriba enemigos y bate r\xE9cords.","Traverse les portes, ramasse des cristaux, abats les ennemis et bats des records."],"\u0420\u0435\u043A\u043E\u0440\u0434: {0}":["Best: {0}","Rekord: {0}","\u0420\u0435\u043A\u043E\u0440\u0434: {0}","R\xE9cord: {0}","Record : {0}"],\u041B\u0435\u0442\u0435\u0442\u044C:["Fly","Fliegen","\u041B\u0435\u0442\u0456\u0442\u0438","Volar","D\xE9coller"],"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F":["Daily run","Tagesflug","\u0417\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0434\u043D\u044F","Reto del d\xEDa","D\xE9fi du jour"],"+50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432":["+50 crystals","+50 Kristalle","+50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432","+50 cristales","+50 cristaux"],\u0413\u0430\u0440\u0430\u0436:["Garage","Garage","\u0413\u0430\u0440\u0430\u0436","Garaje","Garage"],\u0420\u0435\u043A\u043E\u0440\u0434\u044B:["Records","Rekorde","\u0420\u0435\u043A\u043E\u0440\u0434\u0438","R\xE9cords","Records"],\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438:["Settings","Einstellungen","\u041D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F","Ajustes","R\xE9glages"],\u0412\u044B\u0445\u043E\u0434:["Quit","Beenden","\u0412\u0438\u0445\u0456\u0434","Salir","Quitter"],\u041F\u0430\u0443\u0437\u0430:["Paused","Pause","\u041F\u0430\u0443\u0437\u0430","Pausa","Pause"],\u0414\u0430\u043B\u044C\u0448\u0435:["Resume","Weiter","\u0414\u0430\u043B\u0456","Seguir","Reprendre"],"\u0412 \u043C\u0435\u043D\u044E":["Menu","Men\xFC","\u0423 \u043C\u0435\u043D\u044E","Men\xFA","Menu"],"\u0415\u0449\u0451 \u0440\u0430\u0437":["Again","Nochmal","\u0429\u0435 \u0440\u0430\u0437","Otra vez","Rejouer"],"\u0412\u044B\u0437\u0432\u0430\u0442\u044C \u0434\u0440\u0443\u0433\u0430":["Challenge a friend","Freund herausfordern","\u041A\u0438\u043D\u0443\u0442\u0438 \u0432\u0438\u043A\u043B\u0438\u043A \u0434\u0440\u0443\u0433\u0443","Retar a un amigo","D\xE9fier un ami"],\u0413\u043E\u0442\u043E\u0432\u043E:["Done","Fertig","\u0413\u043E\u0442\u043E\u0432\u043E","Listo","OK"],\u041E\u0433\u043E\u043D\u044C:["Fire","Feuer","\u0412\u043E\u0433\u043E\u043D\u044C","Fuego","Tir"],"\u0421\u043E\u0431\u0438\u0440\u0430\u044E \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u0438 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B\u2026":["Building the ship and asteroids\u2026","Schiff und Asteroiden werden gebaut\u2026","\u0417\u0431\u0438\u0440\u0430\u044E \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \u0456 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0438\u2026","Montando la nave y los asteroides\u2026","Assemblage du vaisseau et des ast\xE9ro\xEFdes\u2026"],"\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0441\u0438\u043B\u0430 \u0438\u0433\u0440\u0443. \u041E\u0442\u043A\u0440\u043E\u0439 \u0435\u0451 \u0437\u0430\u043D\u043E\u0432\u043E.":["The graphics card reset the game. Please open it again.","Die Grafikkarte hat das Spiel zur\xFCckgesetzt. Bitte \xF6ffne es neu.","\u0412\u0456\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u043A\u0438\u043D\u0443\u043B\u0430 \u0433\u0440\u0443. \u0412\u0456\u0434\u043A\u0440\u0438\u0439 \u0457\u0457 \u0437\u043D\u043E\u0432\u0443.","La tarjeta gr\xE1fica reinici\xF3 el juego. \xC1brelo de nuevo.","La carte graphique a r\xE9initialis\xE9 le jeu. Rouvre-le."],"\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0440\u0443\u043B\u0438\u0442\u044C. \u0421\u043F\u0440\u0430\u0432\u0430 \u043E\u0433\u043E\u043D\u044C, \u0444\u043E\u0440\u0441\u0430\u0436 \u0438 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C.":["Drag your finger to steer. Fire, boost and special are on the right.","Zum Steuern mit dem Finger ziehen. Rechts: Feuer, Boost und Spezial.","\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u0435\u043A\u0440\u0430\u043D\u0443, \u0449\u043E\u0431 \u043A\u0435\u0440\u043C\u0443\u0432\u0430\u0442\u0438. \u041F\u0440\u0430\u0432\u043E\u0440\u0443\u0447 \u0432\u043E\u0433\u043E\u043D\u044C, \u0444\u043E\u0440\u0441\u0430\u0436 \u0456 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0439\u043E\u043C.","Arrastra el dedo para pilotar. A la derecha: fuego, turbo y especial.","Glisse le doigt pour piloter. \xC0 droite : tir, turbo et sp\xE9cial."],"\u041C\u044B\u0448\u044C \u0438\u043B\u0438 WASD: \u0440\u0443\u043B\u044C. \u041B\u041A\u041C \u0438\u043B\u0438 \u043F\u0440\u043E\u0431\u0435\u043B: \u043E\u0433\u043E\u043D\u044C. Shift \u0438\u043B\u0438 \u041F\u041A\u041C: \u0444\u043E\u0440\u0441\u0430\u0436. E: \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C. Q: \u043B\u0435\u0442\u0435\u0442\u044C \u0431\u043E\u043A\u043E\u043C. Esc: \u043F\u0430\u0443\u0437\u0430.":["Mouse or WASD: steer. Left click or Space: fire. Shift or right click: boost. E: special. Q: fly sideways. Esc: pause.","Maus oder WASD: steuern. Linksklick oder Leertaste: Feuer. Shift oder Rechtsklick: Boost. E: Spezial. Q: seitlich fliegen. Esc: Pause.","\u041C\u0438\u0448\u0430 \u0430\u0431\u043E WASD: \u043A\u0435\u0440\u043C\u043E. \u041B\u041A\u041C \u0430\u0431\u043E \u043F\u0440\u043E\u0431\u0456\u043B: \u0432\u043E\u0433\u043E\u043D\u044C. Shift \u0430\u0431\u043E \u041F\u041A\u041C: \u0444\u043E\u0440\u0441\u0430\u0436. E: \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0439\u043E\u043C. Q: \u043B\u0435\u0442\u0456\u0442\u0438 \u0431\u043E\u043A\u043E\u043C. Esc: \u043F\u0430\u0443\u0437\u0430.","Rat\xF3n o WASD: pilotar. Clic izquierdo o espacio: fuego. Shift o clic derecho: turbo. E: especial. Q: volar de lado. Esc: pausa.","Souris ou WASD : piloter. Clic gauche ou espace : tir. Maj ou clic droit : turbo. E : sp\xE9cial. Q : voler sur la tranche. \xC9chap : pause."]," F11: \u043E\u043A\u043D\u043E.":[" F11: window."," F11: Fenster."," F11: \u0432\u0456\u043A\u043D\u043E."," F11: ventana."," F11 : fen\xEAtre."],"\u041D\u0430\u0436\u043C\u0438, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u0447\u0430\u0442\u044C":["Press to start","Zum Starten dr\xFCcken","\u041D\u0430\u0442\u0438\u0441\u043D\u0438, \u0449\u043E\u0431 \u043F\u043E\u0447\u0430\u0442\u0438","Pulsa para empezar","Appuie pour commencer"],"\u041D\u043E\u0432\u0430\u044F \u0442\u0440\u0430\u0441\u0441\u0430 \u0447\u0435\u0440\u0435\u0437 {0}":["New track in {0}","Neue Strecke in {0}","\u041D\u043E\u0432\u0430 \u0442\u0440\u0430\u0441\u0430 \u0447\u0435\u0440\u0435\u0437 {0}","Nueva ruta en {0}","Nouveau parcours dans {0}"],"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439: {0}":["Next: {0}","N\xE4chstes: {0}","\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439: {0}","Siguiente: {0}","Prochain : {0}"],"\u0412\u0441\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B":["All ships unlocked","Alle Schiffe freigeschaltet","\u0423\u0441\u0456 \u043A\u043E\u0440\u0430\u0431\u043B\u0456 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u043E","Todas las naves desbloqueadas","Tous les vaisseaux d\xE9bloqu\xE9s"],"\u0412\u0441\u0435 \u043C\u0435\u0434\u0430\u043B\u0438 \u0441\u043E\u0431\u0440\u0430\u043D\u044B":["All medals earned","Alle Medaillen gesammelt","\u0423\u0441\u0456 \u043C\u0435\u0434\u0430\u043B\u0456 \u0437\u0456\u0431\u0440\u0430\u043D\u043E","Todas las medallas conseguidas","Toutes les m\xE9dailles obtenues"],"\u0429\u0438\u0442 \u043D\u0430 \u0438\u0441\u0445\u043E\u0434\u0435":["Shield low","Schild schwach","\u0429\u0438\u0442 \u0437\u0430\u043A\u0456\u043D\u0447\u0443\u0454\u0442\u044C\u0441\u044F","Escudo bajo","Bouclier faible"],"\u041B\u0435\u0442\u0435\u0442\u044C \u0431\u043E\u043A\u043E\u043C":["Fly sideways","Seitlich fliegen","\u041B\u0435\u0442\u0456\u0442\u0438 \u0431\u043E\u043A\u043E\u043C","Volar de lado","Voler sur la tranche"],"\u041F\u0440\u043E\u043B\u0451\u0442 \u0431\u043E\u043A\u043E\u043C":["Sideways pass","Seitlicher Durchflug","\u041F\u0440\u043E\u043B\u0456\u0442 \u0431\u043E\u043A\u043E\u043C","Paso de lado","Passage sur la tranche"],"\u0437\u0430\u0436\u043C\u0438 Q \u0438 \u043F\u0440\u043E\u0439\u0434\u0438 \u0449\u0435\u043B\u044C \u0431\u043E\u043A\u043E\u043C":["hold Q and slip through sideways","halte Q und flieg seitlich hindurch","\u0437\u0430\u0442\u0438\u0441\u043D\u0438 Q \u0456 \u043F\u0440\u043E\u0439\u0434\u0438 \u0449\u0456\u043B\u0438\u043D\u0443 \u0431\u043E\u043A\u043E\u043C","mant\xE9n Q y pasa de lado","maintiens Q et passe sur la tranche"],"\u043F\u0440\u043E\u0439\u0434\u0438 \u0443\u0437\u043A\u0443\u044E \u0449\u0435\u043B\u044C \u0431\u043E\u043A\u043E\u043C":["slip through the crack sideways","flieg seitlich durch den Spalt","\u043F\u0440\u043E\u0439\u0434\u0438 \u0432\u0443\u0437\u044C\u043A\u0443 \u0449\u0456\u043B\u0438\u043D\u0443 \u0431\u043E\u043A\u043E\u043C","pasa de lado por la grieta","passe la br\xE8che sur la tranche"],"\u043A\u043C/\u0441":["km/s","km/s","\u043A\u043C/\u0441","km/s","km/s"],"\u0421\u0435\u043A\u0442\u043E\u0440 {0} \xB7 {1}/{2}":["Sector {0} \xB7 {1}/{2}","Sektor {0} \xB7 {1}/{2}","\u0421\u0435\u043A\u0442\u043E\u0440 {0} \xB7 {1}/{2}","Sector {0} \xB7 {1}/{2}","Secteur {0} \xB7 {1}/{2}"],"\u0421\u0435\u043A\u0442\u043E\u0440 {0}":["Sector {0}","Sektor {0}","\u0421\u0435\u043A\u0442\u043E\u0440 {0}","Sector {0}","Secteur {0}"],\u041F\u043E\u0435\u0445\u0430\u043B\u0438:["Let's go","Los geht's","\u041F\u043E\u0457\u0445\u0430\u043B\u0438","\xA1Vamos!","C'est parti"],"\u043F\u0440\u043E\u043B\u0435\u0442\u0438 {0} \u043A\u043E\u043B\u0435\u0446 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0430\u0445\u0430":["fly through {0} rings without a miss","flieg ohne Fehler durch {0} Ringe","\u043F\u0440\u043E\u043B\u0435\u0442\u0438 {0} \u043A\u0456\u043B\u0435\u0446\u044C \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0430\u0445\u0443","cruza {0} anillos sin fallar","traverse {0} anneaux sans en rater"],"\u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435":["same track and ship for everyone","gleiche Strecke, gleiches Schiff f\xFCr alle","\u0442\u0440\u0430\u0441\u0430 \u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \u0443 \u0432\u0441\u0456\u0445 \u043E\u0434\u043D\u0430\u043A\u043E\u0432\u0456","misma ruta y misma nave para todos","m\xEAme parcours et m\xEAme vaisseau pour tous"],"\u041D\u0430\u0433\u0440\u0435\u0432 \u043F\u0443\u0448\u0435\u043A":["Gun heat","Waffenhitze","\u041D\u0430\u0433\u0440\u0456\u0432 \u0433\u0430\u0440\u043C\u0430\u0442","Calor de ca\xF1ones","Chaleur des canons"],"\u041F\u0443\u0448\u043A\u0438: \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432":["Guns: overheated","Waffen: \xFCberhitzt","\u0413\u0430\u0440\u043C\u0430\u0442\u0438: \u043F\u0435\u0440\u0435\u0433\u0440\u0456\u0432","Ca\xF1ones: sobrecalentados","Canons : surchauffe"],"\u041F\u0443\u0448\u043A\u0438 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u043B\u0438\u0441\u044C":["Guns overheated","Waffen \xFCberhitzt","\u0413\u0430\u0440\u043C\u0430\u0442\u0438 \u043F\u0435\u0440\u0435\u0433\u0440\u0456\u043B\u0438\u0441\u044F","Ca\xF1ones sobrecalentados","Canons en surchauffe"],\u0429\u0438\u0442:["Shield","Schild","\u0429\u0438\u0442","Escudo","Bouclier"],\u0424\u043E\u0440\u0441\u0430\u0436:["Boost","Boost","\u0424\u043E\u0440\u0441\u0430\u0436","Turbo","Turbo"],\u0422\u0440\u043E\u0439\u043D\u043E\u0439:["Triple","Dreifach","\u041F\u043E\u0442\u0440\u0456\u0439\u043D\u0438\u0439","Triple","Triple"],\u0417\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435:["Slow motion","Zeitlupe","\u0423\u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0435\u043D\u043D\u044F","C\xE1mara lenta","Ralenti"],"\u0422\u0440\u043E\u0439\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B":["Triple shot","Dreifachschuss","\u041F\u043E\u0442\u0440\u0456\u0439\u043D\u0438\u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B","Disparo triple","Triple tir"],"\u043F\u0440\u0438\u043C\u0435\u0442 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440":["absorbs one hit","f\xE4ngt einen Treffer ab","\u0432\u0438\u0442\u0440\u0438\u043C\u0430\u0454 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440","absorbe un golpe","absorbe un coup"],"\u0438 \u043F\u0443\u0448\u043A\u0438 \u043D\u0435 \u0433\u0440\u0435\u044E\u0442\u0441\u044F":["and the guns stay cool","und die Waffen bleiben k\xFChl","\u0456 \u0433\u0430\u0440\u043C\u0430\u0442\u0438 \u043D\u0435 \u0433\u0440\u0456\u044E\u0442\u044C\u0441\u044F","y los ca\xF1ones no se calientan","et les canons ne chauffent pas"],"\u0432\u0440\u0435\u043C\u044F \u0442\u0435\u0447\u0451\u0442 \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435":["time runs at half speed","die Zeit l\xE4uft halb so schnell","\u0447\u0430\u0441 \u0442\u0435\u0447\u0435 \u0432\u0434\u0432\u0456\u0447\u0456 \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0456\u0448\u0435","el tiempo va a la mitad","le temps passe deux fois moins vite"],"\u0429\u0438\u0442 \u043F\u0440\u0438\u043D\u044F\u043B \u0443\u0434\u0430\u0440":["Shield took the hit","Schild hat gehalten","\u0429\u0438\u0442 \u043F\u0440\u0438\u0439\u043D\u044F\u0432 \u0443\u0434\u0430\u0440","El escudo aguant\xF3","Le bouclier a tenu"],"\u041C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D":["Multiplier lost","Multiplikator verloren","\u041C\u043D\u043E\u0436\u043D\u0438\u043A \u0441\u043A\u0438\u043D\u0443\u0442\u043E","Multiplicador perdido","Multiplicateur perdu"],"\u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D":["multiplier lost","Multiplikator verloren","\u043C\u043D\u043E\u0436\u043D\u0438\u043A \u0441\u043A\u0438\u043D\u0443\u0442\u043E","multiplicador perdido","multiplicateur perdu"],"\u041C\u0438\u043C\u043E \u043A\u043E\u043B\u044C\u0446\u0430":["Missed the ring","Ring verfehlt","\u041F\u043E\u0432\u0437 \u043A\u0456\u043B\u044C\u0446\u0435","Anillo fallado","Anneau rat\xE9"],"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":["New record!","Neuer Rekord!","\u041D\u043E\u0432\u0438\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!","\xA1Nuevo r\xE9cord!","Nouveau record !"],"\u041E\u0431\u043E\u0433\u043D\u0430\u043B: {0}":["Overtook {0}","{0} \xFCberholt","\u041E\u0431\u0456\u0433\u043D\u0430\u0432: {0}","Superaste a {0}","{0} d\xE9pass\xE9"],"\u0431\u044B\u043B\u043E {0}":["it was {0}","vorher {0}","\u0431\u0443\u043B\u043E {0}","antes {0}","avant : {0}"],"\u0434\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 {0}":["{0} to the record","noch {0} bis zum Rekord","\u0434\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0443 {0}","{0} para el r\xE9cord","{0} avant le record"],"{0}: \u0435\u0449\u0451 {1}":["{0}: {1} to go","{0}: noch {1}","{0}: \u0449\u0435 {1}","{0}: faltan {1}","{0} : encore {1}"],"\u0442\u044B \u043B\u0438\u0434\u0435\u0440":["you're in the lead","du f\xFChrst","\u0442\u0438 \u043B\u0456\u0434\u0435\u0440","vas en cabeza","tu es en t\xEAte"],"\u0412\u043D\u0443\u0442\u0440\u0438 \u0433\u0438\u0433\u0430\u043D\u0442\u0430":["Inside the giant","Im Inneren des Giganten","\u0423\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0456 \u0433\u0456\u0433\u0430\u043D\u0442\u0430","Dentro del gigante","Dans le g\xE9ant"],"\u043E\u0431\u043B\u0435\u0442\u0430\u0439 \u0431\u0430\u043B\u043A\u0438":["dodge the beams","weich den Tr\xE4gern aus","\u043E\u0431\u043B\u0456\u0442\u0430\u0439 \u0431\u0430\u043B\u043A\u0438","esquiva las vigas","\xE9vite les poutres"],\u0423\u0449\u0435\u043B\u044C\u0435:["The gorge","Die Schlucht","\u0423\u0449\u0435\u043B\u0438\u043D\u0430","El ca\xF1\xF3n","Le d\xE9fil\xE9"],"\u0446\u0435\u043B\u044C\u0441\u044F \u0432 \u043F\u0440\u043E\u0441\u0432\u0435\u0442":["aim for the gap","ziel auf die L\xFCcke","\u0446\u0456\u043B\u044C \u0443 \u043F\u0440\u043E\u0441\u0432\u0456\u0442","apunta al hueco","vise l'ouverture"],"\u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438":["fighters have arrived","J\xE4ger tauchen auf","\u0437'\u044F\u0432\u0438\u043B\u0438\u0441\u044F \u0432\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447\u0456","llegan los cazas","les chasseurs arrivent"],"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u043B\u0435\u0442\u044F\u0442 \u043D\u0430\u043F\u0435\u0440\u0435\u0440\u0435\u0437":["meteors cross your path","Meteore kreuzen deinen Weg","\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0438 \u043B\u0435\u0442\u044F\u0442\u044C \u043D\u0430\u0432\u043F\u0435\u0440\u0435\u0439\u043C\u0438","los meteoritos cruzan tu ruta","des m\xE9t\xE9orites coupent ta route"],"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435, \u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0430\u0441\u044B":["more meteors, aces join in","mehr Meteore, Asse greifen ein","\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0456\u0432 \u0431\u0456\u043B\u044C\u0448\u0435, \u0437'\u044F\u0432\u0438\u043B\u0438\u0441\u044F \u0430\u0441\u0438","m\xE1s meteoritos, aparecen los ases","plus de m\xE9t\xE9orites, des as arrivent"],"\u043A\u043E\u043B\u044C\u0446\u0430 \u0442\u0435\u043F\u0435\u0440\u044C \u0434\u0432\u0438\u0433\u0430\u044E\u0442\u0441\u044F":["the rings are moving now","die Ringe bewegen sich jetzt","\u043A\u0456\u043B\u044C\u0446\u044F \u0442\u0435\u043F\u0435\u0440 \u0440\u0443\u0445\u0430\u044E\u0442\u044C\u0441\u044F","ahora los anillos se mueven","les anneaux bougent maintenant"],"\u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442\u0441\u044F \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u044B\u0435 \u0434\u043E\u0436\u0434\u0438":["meteor showers begin","Meteorschauer beginnen","\u043F\u043E\u0447\u0438\u043D\u0430\u044E\u0442\u044C\u0441\u044F \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u0456 \u0434\u043E\u0449\u0456","empiezan las lluvias de meteoritos","les pluies de m\xE9t\xE9orites commencent"],"\u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B \u0433\u0443\u0449\u0435, \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u0431\u044B\u0441\u0442\u0440\u0435\u0435":["denser asteroids, faster meteors","dichtere Asteroiden, schnellere Meteore","\u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0438 \u0433\u0443\u0441\u0442\u0456\u0448\u0456, \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0438 \u0448\u0432\u0438\u0434\u0448\u0456","m\xE1s asteroides, meteoritos m\xE1s r\xE1pidos","ast\xE9ro\xEFdes plus denses, m\xE9t\xE9orites plus rapides"],"\u0430\u0441\u043E\u0432 \u0432\u0441\u0451 \u0431\u043E\u043B\u044C\u0448\u0435":["more and more aces","immer mehr Asse","\u0430\u0441\u0456\u0432 \u0434\u0435\u0434\u0430\u043B\u0456 \u0431\u0456\u043B\u044C\u0448\u0435","cada vez m\xE1s ases","de plus en plus d'as"],"\u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436":["the Guardian lies ahead","der W\xE4chter wartet","\u043F\u043E\u043F\u0435\u0440\u0435\u0434\u0443 \u0421\u0442\u0440\u0430\u0436","el Guardi\xE1n te espera","le Gardien t'attend"],"\u0442\u0443\u043C\u0430\u043D \u0438 \u043C\u043E\u043B\u043D\u0438\u0438":["fog and lightning","Nebel und Blitze","\u0442\u0443\u043C\u0430\u043D \u0456 \u0431\u043B\u0438\u0441\u043A\u0430\u0432\u043A\u0438","niebla y rayos","brume et \xE9clairs"],"\u0432\u0441\u0451 \u0441\u0440\u0430\u0437\u0443 \u0438 \u0435\u0449\u0451 \u0431\u044B\u0441\u0442\u0440\u0435\u0435":["everything at once, and faster","alles auf einmal, noch schneller","\u0432\u0441\u0435 \u043E\u0434\u0440\u0430\u0437\u0443 \u0456 \u0449\u0435 \u0448\u0432\u0438\u0434\u0448\u0435","todo a la vez y m\xE1s r\xE1pido","tout \xE0 la fois, encore plus vite"],"\u041F\u043E\u043B\u0435 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u043E\u0432":["Asteroid field","Asteroidenfeld","\u041F\u043E\u043B\u0435 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0456\u0432","Campo de asteroides","Champ d'ast\xE9ro\xEFdes"],"\u041B\u0435\u0434\u044F\u043D\u043E\u0435 \u043F\u043E\u043B\u0435":["Ice field","Eisfeld","\u041A\u0440\u0438\u0436\u0430\u043D\u0435 \u043F\u043E\u043B\u0435","Campo de hielo","Champ de glace"],"\u041A\u043B\u0430\u0434\u0431\u0438\u0449\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0435\u0439":["Ship graveyard","Schiffsfriedhof","\u0426\u0432\u0438\u043D\u0442\u0430\u0440 \u043A\u043E\u0440\u0430\u0431\u043B\u0456\u0432","Cementerio de naves","Cimeti\xE8re de vaisseaux"],"\u0413\u0440\u043E\u0437\u043E\u0432\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C":["Storm nebula","Gewitternebel","\u0413\u0440\u043E\u0437\u043E\u0432\u0430 \u0442\u0443\u043C\u0430\u043D\u043D\u0456\u0441\u0442\u044C","Nebulosa de tormenta","N\xE9buleuse orageuse"],\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442:["Dreadnought","Schlachtschiff","\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442","Acorazado","Cuirass\xE9"],"\u0431\u044C\u0451\u0442 \u0437\u0430\u043B\u043F\u0430\u043C\u0438: \u043D\u0435 \u0441\u0442\u043E\u0439 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435":["fires in volleys: keep moving","feuert Salven: bleib in Bewegung","\u0431'\u0454 \u0437\u0430\u043B\u043F\u0430\u043C\u0438: \u043D\u0435 \u0441\u0442\u0456\u0439 \u043D\u0430 \u043C\u0456\u0441\u0446\u0456","dispara r\xE1fagas: no te quedes quieto","tire par salves : reste en mouvement"],\u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C:["Carrier","Tr\xE4gerschiff","\u041D\u043E\u0441\u0456\u0439","Portanaves","Porte-chasseurs"],"\u0432\u044B\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438":["launches fighters","startet J\xE4ger","\u0432\u0438\u043F\u0443\u0441\u043A\u0430\u0454 \u0432\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447\u0456","lanza cazas","lance des chasseurs"],\u0421\u0442\u0440\u0430\u0436:["Guardian","W\xE4chter","\u0421\u0442\u0440\u0430\u0436","Guardi\xE1n","Gardien"],"\u0441\u0442\u0440\u0435\u043B\u044F\u0439, \u043A\u043E\u0433\u0434\u0430 \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E":["shoot while the core is open","schie\xDF, wenn der Kern offen ist","\u0441\u0442\u0440\u0456\u043B\u044F\u0439, \u043A\u043E\u043B\u0438 \u044F\u0434\u0440\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0435","dispara cuando el n\xFAcleo est\xE9 abierto","tire quand le noyau est ouvert"],"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E":["Guardian: core open","W\xE4chter: Kern offen","\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0435","Guardi\xE1n: n\xFAcleo abierto","Gardien : noyau ouvert"],"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u043E":["Guardian: core closed","W\xE4chter: Kern geschlossen","\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0437\u0430\u043A\u0440\u0438\u0442\u0435","Guardi\xE1n: n\xFAcleo cerrado","Gardien : noyau ferm\xE9"],"\u0414\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Ship available:","Schiff verf\xFCgbar:","\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave disponible:","Vaisseau disponible :"],\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B:["Crystals","Kristalle","\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u0438","Cristales","Cristaux"],\u041A\u043E\u043B\u044C\u0446\u043E:["Ring","Ring","\u041A\u0456\u043B\u044C\u0446\u0435","Anillo","Anneau"],"\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043D\u0442\u0440":["Dead centre","Genau in die Mitte","\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043D\u0442\u0440","En pleno centro","En plein centre"],\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B:["Crystal","Kristall","\u041A\u0440\u0438\u0441\u0442\u0430\u043B","Cristal","Cristal"],"\u0421\u0431\u0438\u0442\u044B\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434":["Asteroid destroyed","Asteroid zerst\xF6rt","\u0417\u0431\u0438\u0442\u0438\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434","Asteroide destruido","Ast\xE9ro\xEFde d\xE9truit"],"\u0421\u0431\u0438\u0442\u044B\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442":["Meteor destroyed","Meteor zerst\xF6rt","\u0417\u0431\u0438\u0442\u0438\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442","Meteorito destruido","M\xE9t\xE9orite d\xE9truite"],"\u041F\u0440\u043E\u043B\u0451\u0442 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443":["Close call","Knapp vorbei","\u041F\u0440\u043E\u043B\u0456\u0442 \u0432\u043F\u0440\u0438\u0442\u0443\u043B","Por los pelos","De justesse"],"\u041F\u0440\u043E\u043B\u0451\u0442 \u0432 \u0449\u0435\u043B\u044C":["Through the gap","Durch die L\xFCcke","\u041F\u0440\u043E\u043B\u0456\u0442 \u0443 \u0449\u0456\u043B\u0438\u043D\u0443","Por el hueco","Par la br\xE8che"],"\u0422\u043E\u043D\u043D\u0435\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430":["Clean tunnel run","Tunnel ohne Treffer","\u0422\u0443\u043D\u0435\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0443","T\xFAnel sin golpes","Tunnel sans choc"],\u0418\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u044C:["Fighter","J\xE4ger","\u0412\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447","Caza","Chasseur"],\u0410\u0441:["Ace","Ass","\u0410\u0441","As","As"],"\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0439 \u0441\u0435\u043A\u0442\u043E\u0440":["Sector cleared","Sektor geschafft","\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u0438\u0439 \u0441\u0435\u043A\u0442\u043E\u0440","Sector superado","Secteur termin\xE9"],\u0411\u043E\u0441\u0441:["Boss","Boss","\u0411\u043E\u0441","Jefe","Boss"],\u0411\u0440\u043E\u043D\u0437\u0430:["Bronze","Bronze","\u0411\u0440\u043E\u043D\u0437\u0430","Bronce","Bronze"],\u0421\u0435\u0440\u0435\u0431\u0440\u043E:["Silver","Silber","\u0421\u0440\u0456\u0431\u043B\u043E","Plata","Argent"],\u0417\u043E\u043B\u043E\u0442\u043E:["Gold","Gold","\u0417\u043E\u043B\u043E\u0442\u043E","Oro","Or"],\u041F\u043B\u0430\u0442\u0438\u043D\u0430:["Platinum","Platin","\u041F\u043B\u0430\u0442\u0438\u043D\u0430","Platino","Platine"],"\u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F!":["Today's best!","Tagesbestwert!","\u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0438\u0439 \u0437\u0430 \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456!","\xA1Lo mejor de hoy!","Meilleur du jour !"],"{0}-\u0435 \u043C\u0435\u0441\u0442\u043E \u0432 \u0442\u0432\u043E\u0451\u043C \u0442\u043E\u043F\u0435":["#{0} in your top 10","Platz {0} in deinen Top 10","{0}-\u0435 \u043C\u0456\u0441\u0446\u0435 \u0443 \u0442\u0432\u043E\u0454\u043C\u0443 \u0442\u043E\u043F\u0456","Puesto {0} de tu top 10","N\xB0 {0} de ton top 10"],"\u041A\u043E\u0440\u0430\u0431\u043B\u044C \u0441\u0431\u0438\u0442":["Ship destroyed","Schiff zerst\xF6rt","\u041A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \u0437\u0431\u0438\u0442\u043E","Nave destruida","Vaisseau d\xE9truit"],"\u041B\u0443\u0447\u0448\u0435 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E \u043D\u0430 {0}.":["Better than before by {0}.","Um {0} besser als zuvor.","\u041A\u0440\u0430\u0449\u0435 \u0437\u0430 \u043C\u0438\u043D\u0443\u043B\u0435 \u043D\u0430 {0}.","Mejoraste {0}.","{0} de mieux qu'avant."],"\u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442.":["Your first result.","Dein erstes Ergebnis.","\u041F\u0435\u0440\u0448\u0438\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442.","Tu primer resultado.","Ton premier r\xE9sultat."],"\u0414\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u043B\u043E {0}.":["{0} short of the record.","Zum Rekord fehlen: {0}.","\u0414\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0443 \u043D\u0435 \u0432\u0438\u0441\u0442\u0430\u0447\u0438\u043B\u043E {0}.","Te faltaron {0} para el r\xE9cord.","Il manquait {0} pour le record."]," \u0412\u043F\u0435\u0440\u0435\u0434\u0438 {0}: {1}.":[" Ahead of you, {0}: {1}."," Vor dir, {0}: {1}."," \u041F\u043E\u043F\u0435\u0440\u0435\u0434\u0443 {0}: {1}."," Por delante, {0}: {1}."," Devant toi, {0} : {1}."]," \u0417\u0430 \u043F\u0435\u0440\u0432\u043E\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0441\u0435\u0433\u043E\u0434\u043D\u044F +50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432.":[" First daily run today: +50 crystals."," Erster Tagesflug heute: +50 Kristalle."," \u0417\u0430 \u043F\u0435\u0440\u0448\u0435 \u0437\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456 +50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432."," Primer reto de hoy: +50 cristales."," Premier d\xE9fi du jour : +50 cristaux."],"\u041C\u0435\u0434\u0430\u043B\u044C: {0}. ":["Medal: {0}. ","Medaille: {0}. ","\u041C\u0435\u0434\u0430\u043B\u044C: {0}. ","Medalla: {0}. ","M\xE9daille : {0}. "],"\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0438 \xAB{0}\xBB: {1}.":["{1} to the {0} medal.","Noch {1} bis zur Medaille \u201E{0}\u201C.","\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0456 \xAB{0}\xBB: {1}.","Para la medalla de {0}: {1}.","M\xE9daille {0} : encore {1}."],"\u0421\u0435\u043A\u0442\u043E\u0440 {0}. \u041B\u0443\u0447\u0448\u0438\u0439 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \xD7{1}. \u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432: +{2}, \u0432\u0441\u0435\u0433\u043E {3}.":["Sector {0}. Best multiplier \xD7{1}. Crystals: +{2}, {3} in total.","Sektor {0}. Bester Multiplikator \xD7{1}. Kristalle: +{2}, insgesamt {3}.","\u0421\u0435\u043A\u0442\u043E\u0440 {0}. \u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0438\u0439 \u043C\u043D\u043E\u0436\u043D\u0438\u043A \xD7{1}. \u041A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432: +{2}, \u0443\u0441\u044C\u043E\u0433\u043E {3}.","Sector {0}. Mejor multiplicador \xD7{1}. Cristales: +{2}, total {3}.","Secteur {0}. Meilleur multiplicateur \xD7{1}. Cristaux : +{2}, total {3}."],\u041A\u043E\u0440\u0430\u0431\u043B\u044C:["Ship","Schiff","\u041A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave","Vaisseau"],\u0423\u043B\u0443\u0447\u0448\u0438\u0442\u044C:["Upgrade","Ausbau","\u041F\u043E\u043A\u0440\u0430\u0449\u0438\u0442\u0438","Mejorar","Am\xE9liorer"],\u041F\u043E\u043A\u0440\u0430\u0441\u0438\u0442\u044C:["Paint","Lack","\u0424\u0430\u0440\u0431\u0430","Pintar","Peindre"],"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Previous ship","Vorheriges Schiff","\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u0456\u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave anterior","Vaisseau pr\xE9c\xE9dent"],"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Next ship","N\xE4chstes Schiff","\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave siguiente","Vaisseau suivant"],"{0} \u0438\u0437 {1}":["{0} of {1}","{0} von {1}","{0} \u0437 {1}","{0} de {1}","{0} sur {1}"],"\u0441\u0435\u043A\u0442\u043E\u0440 {0} \u0438\u0437 {1}":["sector {0} of {1}","Sektor {0} von {1}","\u0441\u0435\u043A\u0442\u043E\u0440 {0} \u0437 {1}","sector {0} de {1}","secteur {0} sur {1}"],\u0423\u0440\u043E\u043D:["Damage","Schaden","\u0428\u043A\u043E\u0434\u0430","Da\xF1o","D\xE9g\xE2ts"],\u041C\u0430\u043D\u0451\u0432\u0440:["Handling","Wendigkeit","\u041C\u0430\u043D\u0435\u0432\u0440","Manejo","Maniabilit\xE9"],\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C:["Speed","Tempo","\u0428\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C","Velocidad","Vitesse"],"\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0435 \u043F\u0443\u0448\u043A\u0438":["Cool guns","K\xFChle Waffen","\u0425\u043E\u043B\u043E\u0434\u043D\u0456 \u0433\u0430\u0440\u043C\u0430\u0442\u0438","Ca\xF1ones fr\xEDos","Canons froids"],\u0412\u044B\u0431\u0440\u0430\u043D:["Selected","Ausgew\xE4hlt","\u041E\u0431\u0440\u0430\u043D\u043E","Elegida","Choisi"],\u0412\u044B\u0431\u0440\u0430\u0442\u044C:["Select","Ausw\xE4hlen","\u041E\u0431\u0440\u0430\u0442\u0438","Elegir","Choisir"],"\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 {0}":["Buy for {0}","Kaufen f\xFCr {0}","\u041A\u0443\u043F\u0438\u0442\u0438 \u0437\u0430 {0}","Comprar por {0}","Acheter pour {0}"],\u0417\u0430\u043A\u0440\u044B\u0442:["Locked","Gesperrt","\u0417\u0430\u043A\u0440\u0438\u0442\u043E","Bloqueada","Verrouill\xE9"],"\u041D\u0430\u043A\u043E\u043F\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B":["Save up crystals","Kristalle sammeln","\u041D\u0430\u0437\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438","Re\xFAne cristales","R\xE9unis les cristaux"],"\u041C\u0430\u043A\u0441.":["Max","Max.","\u041C\u0430\u043A\u0441.","M\xE1x.","Max."],"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u0443\u043F\u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Buy the ship first","Kauf zuerst das Schiff","\u0421\u043F\u0435\u0440\u0448\u0443 \u043A\u0443\u043F\u0438 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Primero compra la nave","Ach\xE8te d'abord le vaisseau"],"\u041A\u0443\u043F\u0438\u0442\u044C \u043A\u0440\u0430\u0441\u043A\u0443 \u0437\u0430 {0}":["Buy paint for {0}","Lack kaufen f\xFCr {0}","\u041A\u0443\u043F\u0438\u0442\u0438 \u0444\u0430\u0440\u0431\u0443 \u0437\u0430 {0}","Comprar pintura por {0}","Acheter la peinture : {0}"],"\u041D\u0443\u0436\u043D\u043E {0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432":["Costs {0} crystals","Kostet {0} Kristalle","\u041F\u043E\u0442\u0440\u0456\u0431\u043D\u043E {0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432","Cuesta {0} cristales","{0} cristaux requis"],"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 3-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430":["Reach sector 3","Erreiche Sektor 3","\u0414\u0456\u0439\u0434\u0438 \u0434\u043E 3-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430","Llega al sector 3","Atteins le secteur 3"],"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 6-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430":["Reach sector 6","Erreiche Sektor 6","\u0414\u0456\u0439\u0434\u0438 \u0434\u043E 6-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430","Llega al sector 6","Atteins le secteur 6"],"\u041F\u043E\u0431\u0435\u0434\u0438 \u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442\u0430":["Defeat the Dreadnought","Besiege das Schlachtschiff","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0438 \u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442","Derrota al Acorazado","Bats le Cuirass\xE9"],"\u041F\u043E\u0431\u0435\u0434\u0438 \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044F":["Defeat the Carrier","Besiege das Tr\xE4gerschiff","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0438 \u041D\u043E\u0441\u0456\u044F","Derrota al Portanaves","Bats le Porte-chasseurs"],"\u041F\u043E\u0431\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436\u0430":["Defeat the Guardian","Besiege den W\xE4chter","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0438 \u0421\u0442\u0440\u0430\u0436\u0430","Derrota al Guardi\xE1n","Bats le Gardien"],\u0421\u0442\u0440\u0438\u0436:["Swift","Segler","\u0421\u0442\u0440\u0438\u0436","Vencejo","Martinet"],\u0428\u0435\u0440\u0448\u0435\u043D\u044C:["Hornet","Hornisse","\u0428\u0435\u0440\u0448\u0435\u043D\u044C","Avisp\xF3n","Frelon"],\u0411\u0430\u0441\u0442\u0438\u043E\u043D:["Bastion","Bastion","\u0411\u0430\u0441\u0442\u0456\u043E\u043D","Basti\xF3n","Bastion"],\u041A\u043E\u043C\u0435\u0442\u0430:["Comet","Komet","\u041A\u043E\u043C\u0435\u0442\u0430","Cometa","Com\xE8te"],\u0424\u0430\u043D\u0442\u043E\u043C:["Phantom","Phantom","\u0424\u0430\u043D\u0442\u043E\u043C","Fantasma","Fant\xF4me"],\u0413\u0440\u043E\u043C:["Thunder","Donner","\u0413\u0440\u0456\u043C","Trueno","Tonnerre"],"\u0420\u043E\u0432\u043D\u044B\u0439 \u0432\u043E \u0432\u0441\u0451\u043C. \u0421 \u043D\u0435\u0433\u043E \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442.":["Good at everything. Everyone starts here.","In allem solide. Damit f\xE4ngt jeder an.","\u0420\u0456\u0432\u043D\u0438\u0439 \u0443 \u0432\u0441\u044C\u043E\u043C\u0443. \u0417 \u043D\u044C\u043E\u0433\u043E \u043F\u043E\u0447\u0438\u043D\u0430\u044E\u0442\u044C.","Equilibrada en todo. Con ella se empieza.","\xC9quilibr\xE9 en tout. On commence avec lui."],"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0438 \u044E\u0440\u043A\u0438\u0439, \u043D\u043E \u0449\u0438\u0442 \u0442\u043E\u043D\u043A\u0438\u0439.":["Fast and nimble, but a thin shield.","Schnell und wendig, aber d\xFCnner Schild.","\u0428\u0432\u0438\u0434\u043A\u0438\u0439 \u0456 \u0432\u0435\u0440\u0442\u043A\u0438\u0439, \u0430\u043B\u0435 \u0449\u0438\u0442 \u0442\u043E\u043D\u043A\u0438\u0439.","R\xE1pida y \xE1gil, pero con poco escudo.","Rapide et agile, mais bouclier mince."],"\u0422\u043E\u043B\u0441\u0442\u044B\u0439 \u0449\u0438\u0442 \u0438 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u0443\u0448\u043A\u0438. \u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E.":["Thick shield and heavy guns. Turns slowly.","Dicker Schild, schwere Waffen. Dreht langsam.","\u0422\u043E\u0432\u0441\u0442\u0438\u0439 \u0449\u0438\u0442 \u0456 \u0432\u0430\u0436\u043A\u0456 \u0433\u0430\u0440\u043C\u0430\u0442\u0438. \u041F\u043E\u0432\u0435\u0440\u0442\u0430\u0454 \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u043E.","Escudo grueso y ca\xF1ones pesados. Gira despacio.","Bouclier \xE9pais, canons lourds. Tourne lentement."],"\u041A\u0440\u044B\u043B\u044C\u044F \u0432\u043F\u0435\u0440\u0451\u0434, \u0434\u043E\u043B\u0433\u0438\u0439 \u0444\u043E\u0440\u0441\u0430\u0436, \u043C\u043E\u0449\u043D\u044B\u0439 \u0437\u0430\u043B\u043F.":["Forward-swept wings, long boost, strong guns.","Fl\xFCgel nach vorn, langer Boost, starke Waffen.","\u041A\u0440\u0438\u043B\u0430 \u0432\u043F\u0435\u0440\u0435\u0434, \u0434\u043E\u0432\u0433\u0438\u0439 \u0444\u043E\u0440\u0441\u0430\u0436, \u043F\u043E\u0442\u0443\u0436\u043D\u0438\u0439 \u0437\u0430\u043B\u043F.","Alas hacia delante, turbo largo, gran potencia.","Ailes vers l'avant, long turbo, tir puissant."],"\u0413\u0440\u0430\u043D\u0451\u043D\u044B\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043A\u0430: \u0441\u0430\u043C\u044B\u0439 \u044E\u0440\u043A\u0438\u0439, \u0449\u0438\u0442 \u0441\u043B\u0430\u0431\u044B\u0439.":["Faceted stealth ship: the most agile, weak shield.","Kantiger Tarnj\xE4ger: am wendigsten, schwacher Schild.","\u0413\u0440\u0430\u043D\u043E\u0432\u0430\u043D\u0438\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043A\u0430: \u043D\u0430\u0439\u0432\u0435\u0440\u0442\u043A\u0456\u0448\u0438\u0439, \u0449\u0438\u0442 \u0441\u043B\u0430\u0431\u043A\u0438\u0439.","Nave furtiva: la m\xE1s \xE1gil, escudo d\xE9bil.","Furtif \xE0 facettes : le plus agile, bouclier faible."],"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0432\u043E\u043B\u0430 \u0438 \u0447\u0435\u0442\u044B\u0440\u0435 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F. \u041B\u0435\u0442\u0430\u044E\u0449\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C.":["Four guns and four engines. A flying fortress.","Vier Rohre, vier Triebwerke. Eine fliegende Festung.","\u0427\u043E\u0442\u0438\u0440\u0438 \u0441\u0442\u0432\u043E\u043B\u0438 \u0439 \u0447\u043E\u0442\u0438\u0440\u0438 \u0434\u0432\u0438\u0433\u0443\u043D\u0438. \u041B\u0435\u0442\u044E\u0447\u0430 \u0444\u043E\u0440\u0442\u0435\u0446\u044F.","Cuatro ca\xF1ones y cuatro motores. Una fortaleza volante.","Quatre canons, quatre moteurs. Une forteresse volante."],\u0417\u0430\u043B\u043F:["Salvo","Salve","\u0417\u0430\u043B\u043F","Salva","Salve"],"8 \u0441\u043D\u0430\u0440\u044F\u0434\u043E\u0432 \u043F\u043E \u0440\u0430\u0437\u043D\u044B\u043C \u0446\u0435\u043B\u044F\u043C":["8 homing missiles at different targets","8 Lenkraketen auf verschiedene Ziele","8 \u0440\u0430\u043A\u0435\u0442 \u043F\u043E \u0440\u0456\u0437\u043D\u0438\u0445 \u0446\u0456\u043B\u044F\u0445","8 misiles a distintos blancos","8 missiles sur des cibles diff\xE9rentes"],\u0420\u044B\u0432\u043E\u043A:["Dash","Sprint","\u0420\u0438\u0432\u043E\u043A","Sprint","Ru\xE9e"],"\u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u043D\u0435\u0443\u044F\u0437\u0432\u0438\u043C\u043E\u0433\u043E \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u044F":["a second of invulnerable speed","eine Sekunde unverwundbares Tempo","\u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u043D\u0435\u0432\u0440\u0430\u0437\u043B\u0438\u0432\u043E\u0433\u043E \u043F\u0440\u0438\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044F","un segundo de velocidad invulnerable","une seconde de vitesse invuln\xE9rable"],\u0422\u0430\u0440\u0430\u043D:["Ram","Ramme","\u0422\u0430\u0440\u0430\u043D","Ariete","B\xE9lier"],"3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0441\u043D\u043E\u0441\u0438\u0442 \u0432\u0441\u0451 \u043D\u0430 \u043F\u0443\u0442\u0438":["smashes everything for 3 seconds","rammt 3 Sekunden lang alles weg","3 \u0441\u0435\u043A\u0443\u043D\u0434\u0438 \u0437\u043D\u043E\u0441\u0438\u0442\u044C \u0443\u0441\u0435 \u043D\u0430 \u0448\u043B\u044F\u0445\u0443","arrasa con todo durante 3 segundos","pulv\xE9rise tout pendant 3 secondes"],\u0418\u043C\u043F\u0443\u043B\u044C\u0441:["Pulse","Impuls","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","Pulso","Onde"],"\u0432\u043E\u043B\u043D\u0430 \u0441\u043C\u0435\u0442\u0430\u0435\u0442 \u043A\u0430\u043C\u043D\u0438 \u0438 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u044B":["a wave wipes out rocks and shots","eine Welle fegt Steine und Sch\xFCsse weg","\u0445\u0432\u0438\u043B\u044F \u0437\u043C\u0456\u0442\u0430\u0454 \u043A\u0430\u043C\u0456\u043D\u043D\u044F \u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","una onda barre rocas y disparos","une onde balaie roches et tirs"],\u0424\u0430\u0437\u0430:["Phase","Phase","\u0424\u0430\u0437\u0430","Fase","Phase"],"3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448\u044C \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0441\u0451":["pass through everything for 3 seconds","3 Sekunden durch alles hindurch","3 \u0441\u0435\u043A\u0443\u043D\u0434\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448 \u043A\u0440\u0456\u0437\u044C \u0443\u0441\u0435","atraviesas todo durante 3 segundos","traverse tout pendant 3 secondes"],\u0423\u0440\u0430\u0433\u0430\u043D:["Storm","Orkan","\u0423\u0440\u0430\u0433\u0430\u043D","Hurac\xE1n","Ouragan"],"5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0440\u0435\u043B\u044C\u0431\u044B \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430":["5 seconds of fire without heat","5 Sekunden Feuer ohne \xDCberhitzen","5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0440\u0456\u043B\u044C\u0431\u0438 \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0456\u0432\u0443","5 segundos de fuego sin calentarse","5 secondes de tir sans surchauffe"],\u0417\u0430\u0432\u043E\u0434\u0441\u043A\u0430\u044F:["Factory","Werkslack","\u0417\u0430\u0432\u043E\u0434\u0441\u044C\u043A\u0430","De f\xE1brica","D'usine"],\u0421\u043D\u0435\u0433:["Snow","Schnee","\u0421\u043D\u0456\u0433","Nieve","Neige"],\u041D\u043E\u0447\u044C:["Night","Nacht","\u041D\u0456\u0447","Noche","Nuit"],\u041F\u0443\u0441\u0442\u044B\u043D\u044F:["Desert","W\xFCste","\u041F\u0443\u0441\u0442\u0435\u043B\u044F","Desierto","D\xE9sert"],\u0425\u0430\u043A\u0438:["Khaki","Khaki","\u0425\u0430\u043A\u0456","Caqui","Kaki"],\u041A\u0440\u043E\u0432\u044C:["Crimson","Blutrot","\u041A\u0440\u043E\u0432","Carmes\xED","\xC9carlate"],\u041B\u0430\u0437\u0443\u0440\u044C:["Azure","Azur","\u0411\u043B\u0430\u043A\u0438\u0442\u044C","Azur","Azur"],\u041F\u0443\u0448\u043A\u0438:["Guns","Waffen","\u0413\u0430\u0440\u043C\u0430\u0442\u0438","Ca\xF1ones","Canons"],\u041E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435:["Cooling","K\xFChlung","\u041E\u0445\u043E\u043B\u043E\u0434\u0436\u0435\u043D\u043D\u044F","Refrigeraci\xF3n","Refroidissement"],\u041C\u0430\u0433\u043D\u0438\u0442:["Magnet","Magnet","\u041C\u0430\u0433\u043D\u0456\u0442","Im\xE1n","Aimant"],"+15 \u043A \u0437\u0430\u043F\u0430\u0441\u0443":["+15 capacity","+15 Kapazit\xE4t","+15 \u0434\u043E \u0437\u0430\u043F\u0430\u0441\u0443","+15 de capacidad","+15 de capacit\xE9"],"+20% \u0443\u0440\u043E\u043D\u0430":["+20% damage","+20 % Schaden","+20% \u0448\u043A\u043E\u0434\u0438","+20 % de da\xF1o","+20 % de d\xE9g\xE2ts"],"\u043F\u0443\u0448\u043A\u0438 \u0433\u0440\u0435\u044E\u0442\u0441\u044F \u043D\u0430 8% \u043C\u0435\u043D\u044C\u0448\u0435":["guns heat up 8% less","Waffen erhitzen 8 % weniger","\u0433\u0430\u0440\u043C\u0430\u0442\u0438 \u0433\u0440\u0456\u044E\u0442\u044C\u0441\u044F \u043D\u0430 8% \u043C\u0435\u043D\u0448\u0435","los ca\xF1ones se calientan un 8 % menos","les canons chauffent 8 % de moins"],"\u0431\u0430\u043A \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430 15%":["tank is 15% bigger","Tank 15 % gr\xF6\xDFer","\u0431\u0430\u043A \u0431\u0456\u043B\u044C\u0448\u0438\u0439 \u043D\u0430 15%","dep\xF3sito un 15 % mayor","r\xE9servoir 15 % plus grand"],"\u0434\u0430\u043B\u044C\u0448\u0435 \u0442\u044F\u043D\u0435\u0442 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B":["pulls crystals from farther","zieht Kristalle weiter an","\u0434\u0430\u043B\u0456 \u0442\u044F\u0433\u043D\u0435 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438","atrae cristales desde m\xE1s lejos","attire les cristaux de plus loin"],"\u041E\u0431\u044B\u0447\u043D\u0430\u044F \u0438\u0433\u0440\u0430":["Free flight","Freier Flug","\u0417\u0432\u0438\u0447\u0430\u0439\u043D\u0430 \u0433\u0440\u0430","Vuelo libre","Vol libre"],"\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043E\u0434\u0438\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C \xAB\u0421\u0442\u0440\u0438\u0436\xBB \u0431\u0435\u0437 \u043F\u0440\u043E\u043A\u0430\u0447\u043A\u0438. \u041D\u043E\u0432\u0430\u044F \u0431\u0443\u0434\u0435\u0442 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443.":["Today everyone flies the same track in a stock Swift. A new one comes at midnight UTC.","Heute fliegen alle dieselbe Strecke im Segler ohne Ausbau. Um Mitternacht UTC kommt eine neue.","\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456 \u0432 \u0443\u0441\u0456\u0445 \u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0441\u0430 \u0439 \u043E\u0434\u0438\u043D \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \xAB\u0421\u0442\u0440\u0438\u0436\xBB \u0431\u0435\u0437 \u043F\u0440\u043E\u043A\u0430\u0447\u0443\u0432\u0430\u043D\u043D\u044F. \u041D\u043E\u0432\u0430 \u0431\u0443\u0434\u0435 \u043E\u043F\u0456\u0432\u043D\u043E\u0447\u0456 \u0437\u0430 \u0413\u0440\u0438\u043D\u0432\u0456\u0447\u0435\u043C.","Hoy todos vuelan la misma ruta con un Vencejo sin mejoras. Habr\xE1 otra a medianoche UTC.","Aujourd'hui, m\xEAme parcours pour tous avec un Martinet de s\xE9rie. Le prochain arrive \xE0 minuit UTC."],\u0422\u044B:["You","Du","\u0422\u0438","T\xFA","Toi"],"\u0441\u0435\u043A\u0442\u043E\u0440 {0}, {1}":["sector {0}, {1}","Sektor {0}, {1}","\u0441\u0435\u043A\u0442\u043E\u0440 {0}, {1}","sector {0}, {1}","secteur {0}, {1}"],"\u0441\u0435\u043A\u0442\u043E\u0440 {0}":["sector {0}","Sektor {0}","\u0441\u0435\u043A\u0442\u043E\u0440 {0}","sector {0}","secteur {0}"],"\u043F\u043E\u043F\u044B\u0442\u043E\u043A: {0}":["attempts: {0}","Versuche: {0}","\u0441\u043F\u0440\u043E\u0431: {0}","intentos: {0}","essais : {0}"],"\u0438\u0437 \u043F\u0440\u043E\u0448\u043B\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438":["from an older version","aus alter Version","\u0437 \u043C\u0438\u043D\u0443\u043B\u043E\u0457 \u0432\u0435\u0440\u0441\u0456\u0457","de una versi\xF3n anterior","d'une ancienne version"],"\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E. \u0421\u043B\u0435\u0442\u0430\u0439 \u0445\u043E\u0442\u044F \u0431\u044B \u0440\u0430\u0437.":["Nothing here yet. Fly at least once.","Noch leer. Flieg erst mal eine Runde.","\u041F\u043E\u043A\u0438 \u043F\u043E\u0440\u043E\u0436\u043D\u044C\u043E. \u0417\u043B\u0456\u0442\u0430\u0439 \u0445\u043E\u0447\u0430 \u0431 \u0440\u0430\u0437.","A\xFAn no hay nada. Vuela al menos una vez.","Encore vide. Fais au moins un vol."],"\u0412\u0441\u0435 \u0438\u0433\u0440\u043E\u043A\u0438":["All players","Alle Spieler","\u0423\u0441\u0456 \u0433\u0440\u0430\u0432\u0446\u0456","Todos los jugadores","Tous les joueurs"],"\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u2026":["Loading\u2026","L\xE4dt\u2026","\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0443\u044E\u2026","Cargando\u2026","Chargement\u2026"],"\u041F\u043E\u043A\u0430 \u043D\u0438\u043A\u043E\u0433\u043E. \u0411\u0443\u0434\u044C \u043F\u0435\u0440\u0432\u044B\u043C.":["Nobody yet. Be the first.","Noch niemand. Sei der Erste.","\u041F\u043E\u043A\u0438 \u043D\u0456\u043A\u043E\u0433\u043E. \u0411\u0443\u0434\u044C \u043F\u0435\u0440\u0448\u0438\u043C.","A\xFAn nadie. S\xE9 el primero.","Personne encore. Sois le premier."],"\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C.":["No connection to the server.","Keine Verbindung zum Server.","\u041D\u0435\u043C\u0430\u0454 \u0437\u0432'\u044F\u0437\u043A\u0443 \u0456\u0437 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C.","Sin conexi\xF3n con el servidor.","Pas de connexion au serveur."],"\u0412\u044B\u0437\u043E\u0432 \u0434\u0440\u0443\u0433\u0443":["Challenge a friend","Freund herausfordern","\u0412\u0438\u043A\u043B\u0438\u043A \u0434\u0440\u0443\u0433\u0443","Reta a un amigo","D\xE9fie un ami"],"\u0422\u0432\u043E\u0451 \u0438\u043C\u044F":["Your name","Dein Name","\u0422\u0432\u043E\u0454 \u0456\u043C'\u044F","Tu nombre","Ton nom"],"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u043E\u0434 \u0441 \u043C\u043E\u0438\u043C \u0440\u0435\u043A\u043E\u0440\u0434\u043E\u043C":["Copy code with my record","Code mit meinem Rekord kopieren","\u0421\u043A\u043E\u043F\u0456\u044E\u0432\u0430\u0442\u0438 \u043A\u043E\u0434 \u0456\u0437 \u043C\u043E\u0457\u043C \u0440\u0435\u043A\u043E\u0440\u0434\u043E\u043C","Copiar c\xF3digo con mi r\xE9cord","Copier le code de mon record"],"\u0422\u0432\u043E\u0439 \u043A\u043E\u0434":["Your code","Dein Code","\u0422\u0432\u0456\u0439 \u043A\u043E\u0434","Tu c\xF3digo","Ton code"],"\u041A\u043E\u0434 \u043E\u0442 \u0434\u0440\u0443\u0433\u0430":["Friend's code","Code vom Freund","\u041A\u043E\u0434 \u0432\u0456\u0434 \u0434\u0440\u0443\u0433\u0430","C\xF3digo de un amigo","Code d'un ami"],\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C:["Add","Hinzuf\xFCgen","\u0414\u043E\u0434\u0430\u0442\u0438","A\xF1adir","Ajouter"],"\u041A\u043E\u0434 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D. \u041E\u0442\u043F\u0440\u0430\u0432\u044C \u0435\u0433\u043E \u0434\u0440\u0443\u0433\u0443.":["Code copied. Send it to your friend.","Code kopiert. Schick ihn deinem Freund.","\u041A\u043E\u0434 \u0441\u043A\u043E\u043F\u0456\u0439\u043E\u0432\u0430\u043D\u043E. \u041D\u0430\u0434\u0456\u0448\u043B\u0438 \u0439\u043E\u0433\u043E \u0434\u0440\u0443\u0433\u0443.","C\xF3digo copiado. Env\xEDaselo a tu amigo.","Code copi\xE9. Envoie-le \xE0 ton ami."],"\u0412\u044B\u0434\u0435\u043B\u0438 \u043A\u043E\u0434 \u0438 \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0435\u0433\u043E.":["Select the code and copy it.","Markiere den Code und kopiere ihn.","\u0412\u0438\u0434\u0456\u043B\u0438 \u043A\u043E\u0434 \u0456 \u0441\u043A\u043E\u043F\u0456\u044E\u0439 \u0439\u043E\u0433\u043E.","Selecciona el c\xF3digo y c\xF3pialo.","S\xE9lectionne le code et copie-le."],"\u041A\u043E\u0434 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442. \u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0435\u0433\u043E \u0446\u0435\u043B\u0438\u043A\u043E\u043C.":["This code doesn't work. Copy all of it.","Der Code passt nicht. Kopiere ihn vollst\xE4ndig.","\u041A\u043E\u0434 \u043D\u0435 \u043F\u0456\u0434\u0445\u043E\u0434\u0438\u0442\u044C. \u0421\u043A\u043E\u043F\u0456\u044E\u0439 \u0439\u043E\u0433\u043E \u043F\u043E\u0432\u043D\u0456\u0441\u0442\u044E.","El c\xF3digo no sirve. C\xF3pialo entero.","Ce code ne marche pas. Copie-le en entier."],"\u042D\u0442\u043E\u0442 \u0432\u044B\u0437\u043E\u0432 \u0437\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u0434\u0435\u043D\u044C.":["This challenge is from another day.","Diese Herausforderung ist von einem anderen Tag.","\u0426\u0435\u0439 \u0432\u0438\u043A\u043B\u0438\u043A \u0437\u0430 \u0456\u043D\u0448\u0438\u0439 \u0434\u0435\u043D\u044C.","Este reto es de otro d\xEDa.","Ce d\xE9fi date d'un autre jour."],"{0}: {1}. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043E\u0431\u043E\u0433\u043D\u0430\u0442\u044C!":["{0}: {1}. Try to beat it!","{0}: {1}. Schaffst du mehr?","{0}: {1}. \u0421\u043F\u0440\u043E\u0431\u0443\u0439 \u043E\u0431\u0456\u0433\u043D\u0430\u0442\u0438!","{0}: {1}. \xA1Intenta superarlo!","{0} : {1}. Essaie de faire mieux !"],\u041F\u0438\u043B\u043E\u0442:["Pilot","Pilot","\u041F\u0456\u043B\u043E\u0442","Piloto","Pilote"],"\u0417\u0430 \u0447\u0442\u043E \u0434\u0430\u044E\u0442 \u043E\u0447\u043A\u0438":["How you score","Wof\xFCr es Punkte gibt","\u0417\u0430 \u0449\u043E \u0434\u0430\u044E\u0442\u044C \u043E\u0447\u043A\u0438","C\xF3mo se punt\xFAa","Comment marquer des points"],"\u041A\u0430\u0436\u0434\u044B\u0435 4 \u0443\u0434\u0430\u0447\u043D\u044B\u0445 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043F\u043E\u0434\u0440\u044F\u0434 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E\u0442 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C, \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \xD78. \u041E\u043D \u0443\u043C\u043D\u043E\u0436\u0430\u0435\u0442 \u0432\u0441\u0451. \u0423\u0434\u0430\u0440 \u0438\u043B\u0438 \u043F\u0440\u043E\u043C\u0430\u0445 \u043C\u0438\u043C\u043E \u043A\u043E\u043B\u044C\u0446\u0430 \u0441\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u0435\u0433\u043E \u0434\u043E \xD71.":["Every 4 good moves in a row raise the multiplier, up to \xD78. It multiplies everything. A hit or a missed ring drops it back to \xD71.","Je 4 gelungene Aktionen in Folge erh\xF6hen den Multiplikator, maximal \xD78. Er gilt f\xFCr alles. Ein Treffer oder ein verfehlter Ring setzt ihn auf \xD71.","\u041A\u043E\u0436\u043D\u0456 4 \u0432\u0434\u0430\u043B\u0456 \u0434\u0456\u0457 \u043F\u043E\u0441\u043F\u0456\u043B\u044C \u043F\u0456\u0434\u043D\u0456\u043C\u0430\u044E\u0442\u044C \u043C\u043D\u043E\u0436\u043D\u0438\u043A, \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \xD78. \u0412\u0456\u043D \u043C\u043D\u043E\u0436\u0438\u0442\u044C \u0443\u0441\u0435. \u0423\u0434\u0430\u0440 \u0430\u0431\u043E \u043F\u0440\u043E\u043C\u0430\u0445 \u043F\u043E\u0432\u0437 \u043A\u0456\u043B\u044C\u0446\u0435 \u0441\u043A\u0438\u0434\u0430\u0454 \u0439\u043E\u0433\u043E \u0434\u043E \xD71.","Cada 4 aciertos seguidos suben el multiplicador, hasta \xD78. Lo multiplica todo. Un golpe o un anillo fallado lo deja en \xD71.","Toutes les 4 r\xE9ussites d'affil\xE9e, le multiplicateur monte, jusqu'\xE0 \xD78. Il s'applique \xE0 tout. Un choc ou un anneau rat\xE9 le ram\xE8ne \xE0 \xD71."],\u041C\u0435\u0434\u0430\u043B\u0438:["Medals","Medaillen","\u041C\u0435\u0434\u0430\u043B\u0456","Medallas","M\xE9dailles"],\u042F\u0437\u044B\u043A:["Language","Sprache","\u041C\u043E\u0432\u0430","Idioma","Langue"],\u0413\u0440\u0430\u0444\u0438\u043A\u0430:["Graphics","Grafik","\u0413\u0440\u0430\u0444\u0456\u043A\u0430","Gr\xE1ficos","Graphismes"],\u0417\u0432\u0443\u043A:["Sound","Ton","\u0417\u0432\u0443\u043A","Sonido","Son"],\u041C\u0443\u0437\u044B\u043A\u0430:["Music","Musik","\u041C\u0443\u0437\u0438\u043A\u0430","M\xFAsica","Musique"],"\u0410\u0432\u0442\u043E\u043E\u0433\u043E\u043D\u044C \u043F\u043E \u0446\u0435\u043B\u0438":["Auto-fire on target","Autofeuer aufs Ziel","\u0410\u0432\u0442\u043E\u0432\u043E\u0433\u043E\u043D\u044C \u043F\u043E \u0446\u0456\u043B\u0456","Disparo autom\xE1tico","Tir automatique"],"\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u0432\u0432\u0435\u0440\u0445/\u0432\u043D\u0438\u0437":["Invert up/down","Hoch/runter umkehren","\u0406\u043D\u0432\u0435\u0440\u0441\u0456\u044F \u0432\u0433\u043E\u0440\u0443/\u0432\u043D\u0438\u0437","Invertir arriba/abajo","Inverser haut/bas"],\u0410\u0432\u0442\u043E:["Auto","Auto","\u0410\u0432\u0442\u043E","Auto","Auto"],\u041D\u0438\u0437\u043A\u0430\u044F:["Low","Niedrig","\u041D\u0438\u0437\u044C\u043A\u0430","Baja","Basse"],\u0421\u0440\u0435\u0434\u043D\u044F\u044F:["Medium","Mittel","\u0421\u0435\u0440\u0435\u0434\u043D\u044F","Media","Moyenne"],\u0412\u044B\u0441\u043E\u043A\u0430\u044F:["High","Hoch","\u0412\u0438\u0441\u043E\u043A\u0430","Alta","Haute"],", \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0438\u0433\u0440\u0443":[", restart the game",", Spiel neu starten",", \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0433\u0440\u0443",", reinicia el juego",", relance le jeu"],\u0412\u043A\u043B:["On","An","\u0423\u0432\u0456\u043C\u043A.","S\xED","Oui"],\u0412\u044B\u043A\u043B:["Off","Aus","\u0412\u0438\u043C\u043A.","No","Non"]};var F=n=>document.getElementById(n),{PI:vt,sin:Je,cos:jt,abs:Yt,min:ht,max:et,hypot:sn,floor:Lt,random:wt,exp:Yo}=Math,bt=(n,e,t)=>ht(t,et(e,n)),At=(n,e,t)=>n+(e-n)*t,nn=(n,e,t,i)=>At(n,e,1-Yo(-t*i)),Zl=wt,Y=(n=1,e)=>e===void 0?Zl()*n:n+Zl()*(e-n);function Oy(n,e){let t=2166136261;for(let i of n)t=Math.imul(t^i.charCodeAt(0),16777619);Zl=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};try{e()}finally{Zl=wt}}var Sd=(n,e)=>x.daily?Oy(x.daily+n,e):e(),Gh=7,Ge=(n=0,e=1)=>(Gh=Gh*16807%2147483647,n+Gh/2147483647*(e-n)),Qt=matchMedia("(pointer:coarse)").matches,Pm=window.APP_PLATFORM||"web",ut={q:"auto",lang:"",sound:!0,music:!0,auto:Qt,invert:!1},On=0;try{Object.assign(ut,JSON.parse(localStorage.getItem("rings.set")||"{}")),On=+localStorage.getItem("rings.best")||0}catch{}var sd=()=>{try{localStorage.setItem("rings.set",JSON.stringify(ut)),localStorage.setItem("rings.best",On)}catch{}},Vt=[{id:"strizh",name:"\u0421\u0442\u0440\u0438\u0436",about:"\u0420\u043E\u0432\u043D\u044B\u0439 \u0432\u043E \u0432\u0441\u0451\u043C. \u0421 \u043D\u0435\u0433\u043E \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442.",price:0,W:13813938,O:14174234,span:1,tip:2.3,eng:1,fin:1,hp:100,dmg:1,turn:1,v:1,en:1,heat:1,sp:["\u0417\u0430\u043B\u043F","8 \u0441\u043D\u0430\u0440\u044F\u0434\u043E\u0432 \u043F\u043E \u0440\u0430\u0437\u043D\u044B\u043C \u0446\u0435\u043B\u044F\u043C",12],glow:[6,3.1,1.3]},{id:"shershen",name:"\u0428\u0435\u0440\u0448\u0435\u043D\u044C",about:"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0438 \u044E\u0440\u043A\u0438\u0439, \u043D\u043E \u0449\u0438\u0442 \u0442\u043E\u043D\u043A\u0438\u0439.",price:500,need:3,W:3816772,O:15906828,span:.8,tip:3.6,eng:.88,fin:1.25,hp:75,dmg:1,turn:1.3,v:1.18,en:1.15,heat:.85,sp:["\u0420\u044B\u0432\u043E\u043A","\u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u043D\u0435\u0443\u044F\u0437\u0432\u0438\u043C\u043E\u0433\u043E \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u044F",9],glow:[6,4,1.2]},{id:"bastion",name:"\u0411\u0430\u0441\u0442\u0438\u043E\u043D",about:"\u0422\u043E\u043B\u0441\u0442\u044B\u0439 \u0449\u0438\u0442 \u0438 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u0443\u0448\u043A\u0438. \u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E.",price:1200,need:4,W:9412779,O:2060213,span:1.12,tip:.9,eng:1.16,fin:.8,low:1,hp:165,dmg:1.7,turn:.82,v:.94,en:.9,heat:1.25,sp:["\u0422\u0430\u0440\u0430\u043D","3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0441\u043D\u043E\u0441\u0438\u0442 \u0432\u0441\u0451 \u043D\u0430 \u043F\u0443\u0442\u0438",15],glow:[1.6,3.6,6.5]},{id:"kometa",name:"\u041A\u043E\u043C\u0435\u0442\u0430",about:"\u041A\u0440\u044B\u043B\u044C\u044F \u0432\u043F\u0435\u0440\u0451\u0434, \u0434\u043E\u043B\u0433\u0438\u0439 \u0444\u043E\u0440\u0441\u0430\u0436, \u043C\u043E\u0449\u043D\u044B\u0439 \u0437\u0430\u043B\u043F.",price:2500,need:6,W:15987182,O:11735610,span:1.05,tip:-2.6,eng:1,fin:1.1,low:1,hp:115,dmg:1.45,turn:1.15,v:1.12,en:1.6,heat:1.05,sp:["\u0418\u043C\u043F\u0443\u043B\u044C\u0441","\u0432\u043E\u043B\u043D\u0430 \u0441\u043C\u0435\u0442\u0430\u0435\u0442 \u043A\u0430\u043C\u043D\u0438 \u0438 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u044B",14],glow:[6.5,1.8,2.6]},{id:"fantom",name:"\u0424\u0430\u043D\u0442\u043E\u043C",about:"\u0413\u0440\u0430\u043D\u0451\u043D\u044B\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043A\u0430: \u0441\u0430\u043C\u044B\u0439 \u044E\u0440\u043A\u0438\u0439, \u0449\u0438\u0442 \u0441\u043B\u0430\u0431\u044B\u0439.",price:5e3,need:7,W:4869463,O:8011728,span:1,tip:3.3,eng:1,fin:1,hp:85,dmg:1.5,turn:1.45,v:1.2,en:1.25,heat:.8,sp:["\u0424\u0430\u0437\u0430","3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448\u044C \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0441\u0451",13],glow:[4.6,2.2,6.5]},{id:"grom",name:"\u0413\u0440\u043E\u043C",about:"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0432\u043E\u043B\u0430 \u0438 \u0447\u0435\u0442\u044B\u0440\u0435 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F. \u041B\u0435\u0442\u0430\u044E\u0449\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C.",price:9e3,need:10,W:7567971,O:14066204,span:1.05,tip:1.4,eng:1,fin:1,hp:180,dmg:1.9,turn:.95,v:1.05,en:1.1,heat:1.1,sp:["\u0423\u0440\u0430\u0433\u0430\u043D","5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0440\u0435\u043B\u044C\u0431\u044B \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430",16],glow:[6,4.4,2]}],ea=[["\u0417\u0430\u0432\u043E\u0434\u0441\u043A\u0430\u044F",0,0,0],["\u0421\u043D\u0435\u0433",15659250,3112918,60],["\u041D\u043E\u0447\u044C",2500654,16734751,80],["\u041F\u0443\u0441\u0442\u044B\u043D\u044F",12755050,5913120,80],["\u0425\u0430\u043A\u0438",6121286,14725152,100],["\u041A\u0440\u043E\u0432\u044C",8131858,15262422,140],["\u041B\u0430\u0437\u0443\u0440\u044C",2781070,15921902,140],["\u0417\u043E\u043B\u043E\u0442\u043E",14262318,1842208,400]],rd=n=>n>=4?2:n>=2?1:0,By=[["hp","\u0429\u0438\u0442","+15 \u043A \u0437\u0430\u043F\u0430\u0441\u0443"],["dmg","\u041F\u0443\u0448\u043A\u0438","+20% \u0443\u0440\u043E\u043D\u0430"],["cool","\u041E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435","\u043F\u0443\u0448\u043A\u0438 \u0433\u0440\u0435\u044E\u0442\u0441\u044F \u043D\u0430 8% \u043C\u0435\u043D\u044C\u0448\u0435"],["en","\u0424\u043E\u0440\u0441\u0430\u0436","\u0431\u0430\u043A \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430 15%"],["mag","\u041C\u0430\u0433\u043D\u0438\u0442","\u0434\u0430\u043B\u044C\u0448\u0435 \u0442\u044F\u043D\u0435\u0442 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B"]],Nl=5,Wh=n=>[40,80,140,220,320][n],ta={ring:["\u041A\u043E\u043B\u044C\u0446\u043E",100],center:["\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043D\u0442\u0440",100],cry:["\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B",10],rock:["\u0421\u0431\u0438\u0442\u044B\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434",50],met:["\u0421\u0431\u0438\u0442\u044B\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442",100],near:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443",50],slit:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0432 \u0449\u0435\u043B\u044C",200],edge:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0431\u043E\u043A\u043E\u043C",150],tun:["\u0422\u043E\u043D\u043D\u0435\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430",400],foe:["\u0418\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u044C",150],ace:["\u0410\u0441",300],sector:["\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0439 \u0441\u0435\u043A\u0442\u043E\u0440",500],boss:["\u0411\u043E\u0441\u0441",3e3]},od=4,Im=8,$l=()=>ht(Im,1+Lt(x.combo/od)),uc=[[25e3,"\u0411\u0440\u043E\u043D\u0437\u0430","#d08a55"],[75e3,"\u0421\u0435\u0440\u0435\u0431\u0440\u043E","#d5dde6"],[2e5,"\u0417\u043E\u043B\u043E\u0442\u043E","#ffd21f"],[5e5,"\u041F\u043B\u0430\u0442\u0438\u043D\u0430","#9df1ff"]],Ed=n=>[...uc].reverse().find(e=>n>=e[0]),wd=!1;if(!Ws.some(n=>n[0]===ut.lang)){let n=(navigator.languages||[navigator.language||"en"]).map(e=>e.slice(0,2).toLowerCase());ut.lang=n.find(e=>Ws.some(t=>t[0]===e))||(n.includes("be")||n.includes("kk")?"ru":"en")}var na=0,Lm="ru-RU",Dm=()=>{na=Ws.findIndex(n=>n[0]===ut.lang),Lm=Ws[na][2]};Dm();var le=(n,...e)=>{let t=na&&Ul[n]?Ul[n][na-1]:n;for(let i=0;i<e.length;i++)t=t.replace("{"+i+"}",()=>e[i]);return t},ao=n=>typeof n=="string"?le(n):n,It=n=>Math.round(n).toLocaleString(Lm),ne={cr:0,own:["strizh"],ship:"strizh",up:{hp:0,dmg:0,cool:0,en:0,mag:0},top:[],paint:{},pown:[0],name:"",day:{d:"",p:0,n:0},riv:[],ms:1,id:Math.random().toString(36).slice(2,12)};try{let n=JSON.parse(localStorage.getItem("rings.p")||"null");n?(Object.assign(ne,n),ne.up=Object.assign({hp:0,dmg:0,cool:0,en:0,mag:0},n.up),ne.ms=Math.max(ne.ms||1,...(ne.top||[]).map(e=>e.s||1))):On&&(ne.top=[{p:On,s:0,k:"",d:0}])}catch{}var zy={3:"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 3-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430",4:"\u041F\u043E\u0431\u0435\u0434\u0438 \u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442\u0430",6:"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 6-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430",7:"\u041F\u043E\u0431\u0435\u0434\u0438 \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044F",10:"\u041F\u043E\u0431\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436\u0430"},Um=n=>ne.ms>=(n.need||1),Ki=()=>{try{localStorage.setItem("rings.p",JSON.stringify(ne))}catch{}},Si=()=>wd&&x.daily?Vt[0]:Vt.find(n=>n.id===ne.ship)||Vt[0],hc=[{name:"\u041F\u043E\u043B\u0435 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u043E\u0432",rock:[1,1,1],lo:[.014,.034,.052],hi:[.17,.092,.066],flo:[.03,.052,.072],fhi:[.165,.11,.088],sun:[1,.74,.52],pl:[1,1,1],k:1},{name:"\u041B\u0435\u0434\u044F\u043D\u043E\u0435 \u043F\u043E\u043B\u0435",rock:[1.1,1.65,2.15],lo:[.008,.045,.062],hi:[.06,.125,.15],flo:[.026,.075,.1],fhi:[.09,.16,.19],sun:[.86,.95,1],pl:[.5,.85,1.2],k:.9},{name:"\u041A\u043B\u0430\u0434\u0431\u0438\u0449\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0435\u0439",rock:[.72,.66,.64],lo:[.028,.021,.014],hi:[.15,.06,.03],flo:[.055,.04,.027],fhi:[.17,.085,.048],sun:[1,.58,.32],pl:[1.05,.55,.38],k:1.15},{name:"\u0413\u0440\u043E\u0437\u043E\u0432\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C",rock:[.85,.74,1.12],lo:[.028,.012,.058],hi:[.15,.045,.16],flo:[.055,.03,.105],fhi:[.16,.065,.185],sun:[.92,.78,1],pl:[.75,.6,1.25],k:1.6}],Td=["rock","lo","hi","flo","fhi","sun","pl"],ci=Object.fromEntries(Td.map(n=>[n,{value:new L(...hc[0][n])}])),dc={value:0},Sn=new hl({canvas:F("c"),antialias:!1,powerPreference:"high-performance",stencil:!1});Sn.toneMapping=pi;Sn.autoClear=!1;var kt=new us,Pe=new un(62,1,.5,9e3),Yi=new L(.6,.66,-.4).normalize(),Nm=new L(-.62,.5,.42).normalize(),ir=ut.q!=="low";function Ad(n,e,t){let i=new Float32Array(n*n),s=1,r=0;for(let o=0;o<t;o++){let a=e<<o,l=new Float32Array(a*a).map(()=>Ge());for(let c=0;c<n;c++)for(let u=0;u<n;u++){let h=u/n*a,m=c/n*a,d=Lt(h),v=Lt(m),g=h-d,p=m-v;g=g*g*(3-2*g),p=p*p*(3-2*p);let f=(d+1)%a,_=(v+1)%a;i[c*n+u]+=s*At(At(l[v*a+d],l[v*a+f],g),At(l[_*a+d],l[_*a+f],g),p)}r+=s,s*=.55}return i.map(o=>o/r)}function Fm(n,e,t,i){let s=new Uint8Array(n*n*4);for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=r*n+o,l=e[r*n+(o+1)%n]-e[r*n+(o+n-1)%n],c=e[(r+1)%n*n+o]-e[(r+n-1)%n*n+o];s[a*4]=bt(e[a],0,1)*255,s[a*4+1]=bt(.5+l*i,0,1)*255,s[a*4+2]=bt(.5+c*i,0,1)*255,s[a*4+3]=bt(t[a],0,1)*255}return Om(new Br(s,n,n))}function Om(n){return n.wrapS=n.wrapT=Ir,n.minFilter=Di,n.magFilter=bn,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}var ot=512,Rd=Ad(ot,4,6),Cd=Ad(ot,3,6),Jl=Ad(ot,8,5),Vl=(()=>{let n=new Float32Array(ot*ot),e=new Float32Array(ot*ot);for(let t=0;t<ot*ot;t++){let i=t%ot,s=t/ot|0,r=Rd[t],o=Yt(Cd[s*2%ot*ot+i*2%ot]-.5)*2,a=Yt(Jl[t]-.5)*2;n[t]=.3+r*.55+(Jl[s*3%ot*ot+i*3%ot]-.5)*.42-(1-ht(1,o*9))*.3-(1-ht(1,a*11))*.16}for(let t=0;t<90;t++){let i=Lt(Ge(0,ot)),s=Lt(Ge(0,ot)),r=4+Ge()**3*34;for(let o=-r*1.4|0;o<r*1.4;o++)for(let a=-r*1.4|0;a<r*1.4;a++){let l=sn(a,o)/r;l>1.4||(e[(s+o+ot)%ot*ot+(i+a+ot)%ot]+=l<1?(l*l-.8)*.32:(1.4-l)*.16)}}for(let t=0;t<ot*ot;t++)n[t]=bt(n[t]+e[t],0,1);return Fm(ot,n,n.map(t=>.75+t*.25),1.5)})(),Pd=(()=>{let n=ot,e=1024,t=new Float32Array(e*e).fill(.8),i=new Float32Array(e*e).fill(.5),s=(r,o,a,l,c)=>{if(c>0&&(a>44||l>44)&&Ge()<.95){if(a>l){let d=Lt(a*Ge(.3,.7));s(r,o,d,l,c-1),s(r+d,o,a-d,l,c-1)}else{let d=Lt(l*Ge(.3,.7));s(r,o,a,d,c-1),s(r,o+d,a,l-d,c-1)}return}let u=Ge(.58,.95),h=Ge(.35,.75),m=Ge()<.5;for(let d=0;d<l;d++)for(let v=0;v<a;v++){let g=ht(v,d,a-v,l-d),p=(o+d)*e+r+v,f=g<2?.16:g<4?u*1.12:u;m&&g>5&&g<9&&(v+d)%14<2&&(f*=.6),t[p]=f,i[p]=g<2?1:h}if(Ge()<.28&&a>26&&l>26)for(let d=o+9;d<o+l-8;d+=6)for(let v=0;v<3;v++)for(let g=r+9;g<r+a-8;g++)t[(d+v)*e+g]=v?.3:.75};s(0,0,e,e,10);for(let r=0;r<e;r++)for(let o=0;o<e;o++){let a=r*e+o,l=(m,d,v)=>m[v%n*n+d%n],c=l(Jl,o*2,r>>4),u=l(Rd,o>>1,r>>1),h=Yt(l(Cd,o,r)-.5);t[a]*=.5+u*.5+c*.35,h<.012&&(t[a]*=.55),i[a]=bt(i[a]+(u-.5)*.7,.15,1)}return Fm(e,t,i,1.1)})(),Id=(()=>{let n=new Uint8Array(ot*ot*4);for(let e=0;e<ot*ot;e++)n[e*4]=Rd[e]*255,n[e*4+1]=Cd[e]*255,n[e*4+2]=Jl[e]*255,n[e*4+3]=255;return Om(new Br(n,ot,ot))})(),ky=(()=>{let e=new Uint8Array(32768),t=new Float32Array(32**3),i=1;for(let r of[4,8,16]){let o=new Float32Array(r**3).map(()=>Ge()),a=(l,c,u)=>o[(u%r*r+c%r)*r+l%r];for(let l=0,c=0;l<32;l++)for(let u=0;u<32;u++)for(let h=0;h<32;h++,c++){let m=h/32*r,d=u/32*r,v=l/32*r,g=Lt(m),p=Lt(d),f=Lt(v),_=A=>A*A*(3-2*A),M=_(m-g),b=_(d-p),P=_(v-f);t[c]+=i*At(At(At(a(g,p,f),a(g+1,p,f),M),At(a(g,p+1,f),a(g+1,p+1,f),M),b),At(At(a(g,p,f+1),a(g+1,p,f+1),M),At(a(g,p+1,f+1),a(g+1,p+1,f+1),M),b),P)}i*=.5}for(let r=0;r<e.length;r++)e[r]=t[r]/1.75*255;let s=new Do(e,32,32,32);return s.format=Ho,s.minFilter=s.magFilter=bn,s.wrapS=s.wrapT=s.wrapR=Ir,s.unpackAlignment=1,s.needsUpdate=!0,s})(),ln={mat:{value:1},time:{value:0}};function fc(n,e,t,i,s=1){let r=new vi({vertexColors:!0,...i});return r.defines={...r.defines,DET:n===Vl?"4.7":"3.1",DK:n===Vl?".8":(.35*s).toFixed(3),TKK:s.toFixed(3)},r.onBeforeCompile=o=>{o.uniforms.uTex={value:n},o.uniforms.uMat=ln.mat,o.uniforms.uTint=n===Vl?ci.rock:{value:new L(1,1,1)},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
        normal=normalize(normal-vM*g*${t.toFixed(2)}*uMat);`)},r.customProgramCacheKey=()=>"surf"+e+"_"+t+"_"+s,r}var bs=fc(Pd,.13,1.1,{roughness:.8,metalness:.3},.5),sr=fc(Pd,.045,2,{roughness:.95,metalness:.35},.8),Ld=fc(Vl,.03,5,{roughness:1,metalness:0}),Cn=()=>new dn({vertexColors:!0}),lo=class{constructor(){this.parts=[]}add(e,t,i=1){e.index&&(e=e.toNonIndexed()),e.deleteAttribute("uv"),e.computeVertexNormals();let s=new _e(t),r=e.attributes.position.count,o=new Float32Array(r*3);for(let a=0;a<r;a++)o.set([s.r*i,s.g*i,s.b*i],a*3);return e.setAttribute("color",new Ft(o,3)),this.parts.push(e),this}box(e,t,i,s,r,o,a,l,c=0){let u=new vn(s,r,o);return c&&u.rotateZ(c),this.add(u.translate(e,t,i),a,l)}tube(e,t,i,s,r,o,a,l=16,c=!1,u){let h=new Ot(r,s,o,l,1,c);return h.rotateX(vt/2),this.add(h.translate(e,t,i),a,u)}wing(e,t,i){let s=h=>{let[m,d,v,g,p]=h;return[[m,d,v-g/2],[m,d+p/2,v-g*.1],[m,d+p/2,v+g/2],[m,d-p/2,v+g/2],[m,d-p/2,v-g*.1]]},r=s(e),o=s(t),a=[],l=(h,m,d,v)=>a.push(...h,...m,...d,...h,...d,...v),c=t[0]<e[0];for(let h=0;h<5;h++){let m=(h+1)%5;c?l(r[h],r[m],o[m],o[h]):l(r[h],o[h],o[m],r[m])}for(let h=1;h<4;h++)c?a.push(...o[0],...o[h],...o[h+1]):a.push(...o[0],...o[h+1],...o[h]);let u=new ft;return u.setAttribute("position",new ze(a,3)),this.add(u,i)}greeble(e,t,i,s,r,o,a,l=1){for(let c=0;c<e;c++)this.box(Ge(t,i),o+Ge(-.02,.05)*l,Ge(s,r),Ge(.12,.5)*l,Ge(.08,.24)*l,Ge(.12,.55)*l,Ge()<.02?12075802:Ge()<.3?5591627:a);return this}done(){return Il(this.parts)}};var _i=25;function Hy(){let n=new lo,e=new lo,t=46;for(let i=0;i<t;i++){let s=i/t*vt*2,r=i%6===0,o=(c,u,h,m,d,v=0,g,p=n)=>{let f=new vn(h,u,m);f.translate(c,0,v),f.rotateZ(s+0),p.add(f,d,g)},a=5920336,l=(_i+3)*2*vt/t;if(o(_i+2.6,l*.97,r?6.5:Ge(2.6,3.6),r?9:Ge(4.5,6),r?7038558:a),r){o(_i+5.6,1.8,3.5,4,9183769);for(let c of[-4.7,4.7])o(_i+1.6,1.7,1,.4,16768160,c,6,e),o(_i+4.4,1.2,.8,.4,16768160,c,5,e)}else{for(let c=0;c<11;c++)o(_i+Ge(1.2,4.8),Ge(.25,1.5),Ge(.3,1.3),Ge(4.6,7.4),Ge()<.14?9051924:Ge()<.45?3420717:7827818);i%3===0&&o(_i+4.4,l*.8,.5,5,10101012);for(let c of[-3.4,3.4])i%2&&o(_i+.95,l*.55,.22,.3,10351103,c,3.4,e)}}return[n.done(),e.done()]}var fs=(n,e,t)=>{let i=Je(n*127.1+e*311.7+t*74.7)*43758.5453;return i-Lt(i)};function Vy(n,e,t){let i=Lt(n),s=Lt(e),r=Lt(t),o=u=>u*u*(3-2*u),a=o(n-i),l=o(e-s),c=o(t-r);return At(At(At(fs(i,s,r),fs(i+1,s,r),a),At(fs(i,s+1,r),fs(i+1,s+1,r),a),l),At(At(fs(i,s,r+1),fs(i+1,s,r+1),a),At(fs(i,s+1,r+1),fs(i+1,s+1,r+1),a),l),c)}function jr(n,e){let t=new Hr(1,n);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=Wp(t,1e-4);let i=t.attributes.position,s=new Float32Array(i.count*3),r=new L,o=Ge(.75,1.2),a=Ge(.65,1),l=Ge(.8,1.3),c=Array.from({length:16},()=>[new L(Ge(-1,1),Ge(-1,1),Ge(-1,1)).normalize(),Ge(.7,.98)]);for(let u=0;u<i.count;u++){r.fromBufferAttribute(i,u).normalize();let h=(p,f)=>Vy(r.x*p+e+f,r.y*p+e,r.z*p+9),m=1-Yt(h(2.6,5)*2-1),d=.66+h(1.3,0)*.6+m*m*.2;for(let[p,f]of c){let _=r.dot(p);_>.2&&(d=ht(d,At(d,f/_,.86)))}let v=1-Yt(h(7,3)*2-1);d+=(v*v-.4)*.1+(h(15,1)-.5)*.07+(h(31,2)-.5)*.03,i.setXYZ(u,r.x*d*o,r.y*d*a,r.z*d*l);let g=bt(m*.45+v*.55,.3,1.1);s.set([.4*g,.345*g,.3*g],u*3)}return t.setAttribute("color",new Ft(s,3)),t.computeVertexNormals(),t}var Dd="uniform sampler2D uN;vec3 nz(vec2 p){return texture2D(uN,p).rgb;}",Ud=new qt({side:hn,depthWrite:!1,depthTest:!1,uniforms:{uN:{value:Id},uMat:ln.mat,uSun:{value:Yi},lo:ci.lo,hi:ci.hi,fl:dc},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);}",fragmentShader:Dd+`varying vec3 d;uniform float uMat,fl;uniform vec3 uSun,lo,hi;void main(){vec3 v=normalize(d);
    vec2 p=vec2(v.x*.5+v.z*.12,v.y*.5-v.z*.08);vec3 a=nz(p*.55),b=nz(p*1.4+a.xy*.35);
    float up=smoothstep(-.35,.75,v.y+(a.x-.5)*.9);float c=smoothstep(.38,.8,b.x*.6+a.y*.45);
    vec3 deep=mix(vec3(.004,.010,.019),vec3(.012,.011,.015),up);
    vec3 col=deep+c*mix(lo,hi*(1.+fl*.7),up)*(.35+b.y);
    col+=vec3(.5,.3,.16)*pow(max(dot(v,uSun),0.),24.)*1.5;
    gl_FragColor=vec4(mix(vec3(.055,.075,.11),col,uMat),1.);}`}),po=new Ce(new gt(100,24,16),Ud);po.frustumCulled=!1;po.renderOrder=-10;kt.add(po);var to=1500,Kl=new Wt;kt.add(Kl);var Bm=new Ce(new gt(to,72,48),new qt({uniforms:{uN:{value:Id},uMat:ln.mat,uSun:{value:Nm},uTime:ln.time,pl:ci.pl},vertexShader:"varying vec3 p,n,v;void main(){p=normalize(position);n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Dd+`varying vec3 p,n,v;uniform vec3 uSun;uniform float uMat,uTime;uniform vec3 pl;void main(){
    vec2 q=vec2(p.x*.6+p.z*.3+uTime*.0012,p.y);vec3 w=nz(q*vec2(.7,1.6));float y=p.y+(w.x-.5)*.11+(nz(q*vec2(2.,5.)).y-.5)*.035;
    vec3 b=nz(vec2(.13,y*1.35)),f=nz(vec2(.4+q.x*.05,y*4.));
    vec3 c=mix(vec3(.72,.38,.17),vec3(.95,.74,.5),smoothstep(.3,.68,b.x));c=mix(c,vec3(.42,.2,.11),smoothstep(.56,.75,b.y)*.75);c*=.75+f.z*.5;
    float d=dot(n,uSun),l=smoothstep(-.12,.75,d);float rim=pow(1.-max(dot(n,v),0.),3.);
    vec3 w2=nz(q*vec2(3.,8.)+w.xy*.7);float fl=nz(vec2(q.x*4.+w2.x*1.3,y*15.+w2.y*.5)).x,tb=nz(q*vec2(5.,11.)+w.xy*.6).z;c=mix(c,vec3(1.,.86,.66),smoothstep(.55,.8,fl)*.45);c*=.8+w2.z*.42;vec2 sp=(p.xy-vec2(-.34,.16))*vec2(1.,2.1);float st=smoothstep(.13,.03,length(sp+(w2.xy-.5)*.03));c=mix(c,vec3(.62,.2,.09)*(.7+fl*.8),st*.8);c*=.72+tb*.56;vec3 col=pow(c,vec3(1.25))*l*.8+vec3(.9,.5,.28)*rim*l*.45+vec3(.01,.012,.02);col*=pl;
    gl_FragColor=vec4(mix(vec3(.3,.25,.2)*(max(d,0.)*.9+.1),col,uMat),1.);}`})),zm=new qt({transparent:!0,side:Tn,depthWrite:!1,uniforms:{uN:{value:Id},uMat:ln.mat,uSun:{value:Nm},uC:{value:new L}},vertexShader:"varying vec3 p,w;void main(){p=position;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Dd+`varying vec3 p,w;uniform vec3 uSun,uC;uniform float uMat;void main(){float r=length(p.xy)/${to}.;
    float a=nz(vec2(r*.9,.2)).x*.6+nz(vec2(r*5.,.7)).z*.6;a=smoothstep(.36,.78,a);a*=smoothstep(1.3,1.36,r)*smoothstep(2.6,2.45,r)*(1.-smoothstep(.02,.0,abs(r-2.05)-.03)*.9);
    vec3 o=w-uC;float t=dot(o,uSun);float s=length(o-uSun*t);float sh=t<0.?smoothstep(${to*.97}.,${to*1.03}.,s):1.;
    gl_FragColor=vec4(mix(vec3(.5,.37,.27),vec3(.95,.78,.6),nz(vec2(r*3.,.4)).y)*(.05+sh*.85),a*.85*uMat);}`.replace(/(\d+\.\d+)\.,/g,"$1,")}),Nd=new Ce(new Vr(to*1.3,to*2.6,128,1),zm);Nd.rotation.set(-1.22,.38,0);Kl.add(Bm,Nd);{let e=new Float32Array(4500),t=new Float32Array(1500),i=new L;for(let o=0;o<1500;o++)i.set(Ge(-1,1),Ge(-1,1),Ge(-1,1)).normalize().toArray(e,o*3),t[o]=Ge()**7;let s=new ft;s.setAttribute("position",new Ft(e,3)),s.setAttribute("s",new Ft(t,1));let r=new zr(s,new qt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Gn,uniforms:{px:ln.px={value:1}},vertexShader:"attribute float s;uniform float px;varying float b;void main(){b=.35+s*3.;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position*100.,1.);gl_PointSize=(1.6+s*5.)*px;}",fragmentShader:"varying float b;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.8,.9,1.)*b*pow(max(1.-r,0.),1.5),1.);}"}));r.frustumCulled=!1,r.renderOrder=-9,kt.add(r)}{let n=new us,e=new Ce(po.geometry,Ud);n.add(e);let t=(s,r,o,a)=>{let l=new Ce(new gt(a,12,8),new dn({color:new _e(r).multiplyScalar(o)}));l.position.copy(s).multiplyScalar(60),n.add(l)};t(Yi,16766626,14,9),t(new L(.4,.3,-.8),13208149,.9,26),t(new L(.5,-.8,.1),2908060,.9,26);let i=new Bs(Sn);kt.environment=i.fromScene(n,.02).texture,kt.environmentIntensity=.3}var Zn=new Xr(16768959,7.4);kt.add(Zn,Zn.target);var km=new Xr(7312312,1.25);km.position.set(-.7,.15,.7);kt.add(km);var ia=Qt?1024:2048,ad=105;Sn.shadowMap.enabled=ir;Sn.shadowMap.type=Ah;if(ir){let n=Zn.shadow.camera;Zn.castShadow=!0,Zn.shadow.mapSize.set(ia,ia),n.left=n.bottom=-ad,n.right=n.top=ad,n.near=1,n.far=620,Zn.shadow.normalBias=.35,Zn.shadow.bias=-6e-4,Zn.shadow.radius=2.5}var jl=new L,ld=new L,$s=new L;jl.crossVectors(new L(0,1,0),Yi).normalize();ld.crossVectors(Yi,jl);function Gy(n,e,t){let i=ad*2/ia;$s.set(n,e,t);let s=Math.round($s.dot(jl)/i)*i,r=Math.round($s.dot(ld)/i)*i,o=$s.dot(Yi);Zn.target.position.set(0,0,0).addScaledVector(jl,s).addScaledVector(ld,r).addScaledVector(Yi,o),Zn.position.copy(Zn.target.position).addScaledVector(Yi,320)}var Hm=new zo(8021592,1321538,.2);kt.add(Hm);var Ql=new Hs(16751178,0,160,1.6);kt.add(Ql);var[Wy,Xy]=Jp(),[qy,Yy]=Kp(),[Zy,$y]=Hy(),$r={},Tt=new Wt,ua=new Ce(new ft,Cn()),bi=new Ce(ua.geometry,bs),ec=new vi({color:10470618,transparent:!0,opacity:.3,roughness:.04,metalness:.75,envMapIntensity:5,depthWrite:!1}),Fd=new Ce(ua.geometry,ec);Fd.renderOrder=3;Tt.add(bi,ua,Fd);Tt.rotation.order="YXZ";kt.add(Tt);var pc=new Hs(16747066,12,40,1.8);pc.position.set(0,.8,5.2);Tt.add(pc);var Jy=(n,e)=>new qt({transparent:!0,depthWrite:!1,blending:Gn,side:Tn,uniforms:{uTime:ln.time,k:{value:1},a:{value:new _e(n)},b:{value:new _e(e)}},vertexShader:"varying float t;varying vec3 n,v;void main(){t=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float t;varying vec3 n,v;uniform float uTime,k;uniform vec3 a,b;void main(){float e=clamp(1.-t,0.,1.),f=clamp(abs(dot(normalize(n),normalize(v))),0.,1.);float w=pow(e,2.2)*pow(f,1.6)*(.85+.15*sin(uTime*70.+t*22.));gl_FragColor=vec4(mix(b,a,e*e*e)*w*k,1.);}"}),Ky=new Ot(.12,.74,1,18,8,!0).translate(0,.5,0).rotateX(vt/2),tc=Jy(new _e(6,3.1,1.3),new _e(3,.8,.2)),Vm=[0,1,2,3].map(()=>{let n=new Ce(Ky,tc);return Tt.add(n),n}),Gl=Vt[0];function cd(n,e=ne.paint[n.id]||0){let t=ea[e]||ea[0],i=Object.fromEntries(["hp","dmg","cool","en","mag"].map(r=>[r,wd&&x.daily?0:rd(ne.up[r])])),s=n.id+e+Object.values(i).join("");if(!$r[s]){let r=Object.keys($r);if(r.length>14){let o=$r[r[0]];o.hull!==bi.geometry&&(o.hull.dispose(),o.glow.dispose(),o.glass.dispose()),delete $r[r[0]]}$r[s]=$p(e?{...n,W:t[1],O:t[2]}:n,i)}return $r[s]}function Od(n){let e=cd(n);Gl={...n,guns:e.guns,engs:e.eng},bi.geometry=e.hull,ua.geometry=e.glow,Fd.geometry=e.glass,Vm.forEach((t,i)=>{let s=e.eng[i];t.visible=!!s,s&&(t.position.set(s[0],s[1],s[2]-.25),t.r=s[3]/.92)}),tc.uniforms.a.value.setRGB(...n.glow),tc.uniforms.b.value.setRGB(n.glow[0]*.5,n.glow[1]*.3,n.glow[2]*.3),pc.color.setRGB(...n.glow.map(t=>t/6.5))}Od(Si());var mc=Array.from({length:7},()=>{let n=new Wt,e=new Ce($y,Cn());return n.add(new Ce(Zy,sr),e),n.l=e,kt.add(n),n}),$n=Array.from({length:7},()=>{let n=new Wt;return n.add(new Ce(Wy,bs),new Ce(Xy,Cn()),new Ce(qy,bs),new Ce(Yy,Cn())),n.scale.setScalar(1.5),n.rotation.order="YXZ",n.visible=!1,kt.add(n),{m:n,on:!1}}),rr=[["\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442","\u0431\u044C\u0451\u0442 \u0437\u0430\u043B\u043F\u0430\u043C\u0438: \u043D\u0435 \u0441\u0442\u043E\u0439 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435",jp],["\u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C","\u0432\u044B\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438",Qp],["\u0421\u0442\u0440\u0430\u0436","\u0441\u0442\u0440\u0435\u043B\u044F\u0439, \u043A\u043E\u0433\u0434\u0430 \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E",em]].map(([n,e,t])=>{let[i,s]=t(),r=new Wt,o=new Wt;return o.add(new Ce(i,sr),new Ce(s,Cn())),r.add(o),r.visible=!1,r.rotation.order="YXZ",kt.add(r),{name:n,tip:e,m:r,sp:o}}),Wl=new Ce(new Hr(6,3),new dn);rr[2].m.add(Wl);var Wi=rr[0].m,yn=(n,e,t)=>{let i=new dl(n,e,t);return i.frustumCulled=!1,i.instanceMatrix.setUsage(Uh),kt.add(i),i},Gm=1500,we=new Jt,Bd=[[jr(Qt?20:32,3),16,1],[jr(Qt?20:32,41),16,1],[jr(Qt?7:11,77),90,0],[jr(Qt?7:10,15),90,0]].map(([n,e,t])=>({big:t,m:yn(n,Ld,e),r:Array.from({length:e},()=>({}))})),jy=nm(),Qy={big:1,wreck:1,m:yn(jy,sr,34),r:Array.from({length:34},()=>({}))};Bd.push(Qy);var eM=43,zd=52,[tM,nM]=im(eM,zd),om=yn(tM,sr,8),am=yn(nM,Cn(),8),[iM,sM]=sm(),lm=yn(iM,sr,30),cm=yn(sM,Cn(),30),nc=yn(jr(Qt?18:30,61),Ld,12),Ss=Array.from({length:3},()=>({on:!1,beams:[],rocks:[]})),rM=(()=>{let n=new lo;return n.box(0,0,0,1,.22,.7,5591628).box(.3,.16,.1,.4,.2,.5,3815477,1,.5).box(-.3,-.1,-.2,.5,.12,.9,8007452,1,-.4),n.done()})(),kd=Qt?90:220,Xh=yn(rM,bs,kd),gc=Array.from({length:kd},()=>({life:0,p:new L,v:new L,r:[0,0,0],w:[0,0,0],s:1})),um=0,qh=yn((()=>{let n=new lo;return n.tube(0,0,0,.16,.16,1.7,14209732,10).tube(0,0,-1,.02,.16,.4,12728854,10).box(0,0,.7,.9,.05,.4,5591628).box(0,0,.7,.05,.9,.4,5591628),n.done()})(),bs,24),ud=new qt({transparent:!0,depthWrite:!1,blending:Gn,side:Tn,vertexShader:"attribute float dummy;varying vec2 u;varying vec3 c;void main(){u=uv*2.-1.;c=instanceColor;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;varying vec3 c;void main(){float r=length(u);float a=smoothstep(.62,.95,r)*(1.-smoothstep(.95,1.,r));gl_FragColor=vec4(c*a,1.);}"});ud.vertexShader=ud.vertexShader.replace("attribute float dummy;","");var Jr=yn(new Nr(2,2),ud,14),Hd=Array.from({length:14},()=>({t:9,p:new L,s:1,c:new _e}));Jr.setColorAt(0,new _e(0,0,0));var hm=0,dm=tm(),Vd=[0,1].map(()=>{let n=new Wt;return n.add(new Ce(dm[0],sr),new Ce(dm[1],Cn())),kt.add(n),{m:n,s:-1e9}}),ys=new Wt,Zo=[],gs=yn(new vn(1,1,1),new dn,26),oM=Array.from({length:26},(n,e)=>({t:e*.13,d:.5,a:new L,b:new L,red:0}));kt.remove(gs);ys.add(gs);kt.add(ys);gs.setColorAt(0,new _e(1,1,1));for(let n=0;n<2;n++){let[e,t]=Vh(n);for(let i=0;i<4;i++){let s=new Wt,r=[[-900,230,0],[-640,420,-500],[-1250,60,-300],[-820,-160,300]][i];s.add(new Ce(e,sr),new Ce(t,Cn())),s.position.set(n?-r[0]*1.05+60:r[0],r[1]+(n?60:0),r[2]),s.scale.setScalar([190,120,150,110][i]),s.rotation.set(Ge(-.15,.15),(n?1:-1)*(vt/2-.5)+Ge(-.3,.3),Ge(-.15,.15)),ys.add(s),Zo.push({m:s,side:n})}}var Wm={shield:["\u0429\u0438\u0442","#59b4ff","\u043F\u0440\u0438\u043C\u0435\u0442 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440",20],triple:["\u0422\u0440\u043E\u0439\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B","#ff9a3c","\u0438 \u043F\u0443\u0448\u043A\u0438 \u043D\u0435 \u0433\u0440\u0435\u044E\u0442\u0441\u044F",9],slow:["\u0417\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435","#c58cff","\u0432\u0440\u0435\u043C\u044F \u0442\u0435\u0447\u0451\u0442 \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435",6]},fm=Object.fromEntries(Object.entries(Wm).map(([n,[,e]])=>{let t=new Wt,i=new _e(e),s=new Ce(new Hr(1.1,0),new dn({color:i.clone().multiplyScalar(1.9)})),r=new Ce(new xi(2.5,.16,6,28),new dn({color:i.clone().multiplyScalar(1.2)})),o=r.clone();return o.rotation.x=vt/2,t.add(s,r,o),[n,t]})),xc=Array.from({length:6},()=>{let n=new Wt,e={};for(let t in fm)e[t]=fm[t].clone(),n.add(e[t]);return n.visible=!1,kt.add(n),{m:n,o:e,on:!1}}),ic=new qt({transparent:!0,depthWrite:!1,blending:Gn,side:Tn,uniforms:{c:{value:new _e},k:{value:0}},vertexShader:"varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 n,v;uniform vec3 c;uniform float k;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*pow(f,5.)*.55*k,1.);}"}),sa=new Ce(new gt(1,32,20),ic);sa.scale.set(7.6,2.9,5.6);sa.visible=!1;Tt.add(sa);var Xi=new Ce(new gt(1,40,24),ic.clone());Xi.visible=!1;kt.add(Xi);Xi.material.uniforms.c.value.setRGB(3,.8,1.4);var $o=yn(new vn(1,1,1),new dn({color:new _e(9,7,14)}),40);$o.visible=!1;var Xm=60,Kr=yn(jr(Qt?9:14,120),Ld,Xm),Bn=Array.from({length:Xm},()=>({s:-1e9,hp:0,on:!1,rx:0,ry:0})),qm=70,Jo=yn(new El(1,0).scale(.8,1.35,.8),new vi({color:3528703,emissive:1619199,emissiveIntensity:2.2,roughness:.15,metalness:.1,flatShading:!0}),qm),ha=Array.from({length:qm},()=>({on:!1,s:0,x:0,y:0})),Ym=new vn(.32,.32,9),Gd=120,Yh=yn(Ym,new dn({color:new _e(1.6,6,8)}),Gd),pm=yn(Ym,new dn({color:new _e(9,1.1,.5)}),Gd),Zm=()=>Array.from({length:Gd},()=>({on:!1,p:new L,v:new L,life:0})),no=Zm(),da=Zm(),sc=5e3,$m=new ft,xs={};for(let[n,e]of[["position",3],["vel",3],["inf",4],["col",3]])xs[n]=new Ft(new Float32Array(sc*e),e).setUsage(Uh),$m.setAttribute(n,xs[n]);xs.inf.array.fill(-99);var Wd=new zr($m,new qt({transparent:!0,depthWrite:!1,blending:Gn,uniforms:{uTime:ln.time,h:ln.h={value:800}},vertexShader:`attribute vec3 vel,col;attribute vec4 inf;uniform float uTime,h;varying vec3 c;void main(){float t=uTime-inf.x,l=t/inf.y;
    if(l<0.||l>1.){gl_Position=vec4(9.);gl_PointSize=0.;return;}
    vec3 p=position+vel*(1.-exp(-inf.w*t))/inf.w;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;
    gl_PointSize=min(inf.z*(1.-l*.6)*h/max(-m.z,1.),h*.25);c=col*(1.-l)*(1.-l);}`,fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*pow(max(1.-r,0.),2.),1.);}"}));Wd.frustumCulled=!1;kt.add(Wd);var Xs=0,Ko=-1,Xl=0;function vs(n,e,t,i,s,r,o,a,l,c,u,h){qn.part&&(Ko<0&&(Ko=Xs),xs.position.setXYZ(Xs,n,e,t),xs.vel.setXYZ(Xs,i,s,r),xs.inf.setXYZW(Xs,ln.time.value,o,a,l),xs.col.setXYZ(Xs,c,u,h),Xs=(Xs+1)%sc,Xl++)}function aM(){if(Xl){for(let n of Object.values(xs)){n.clearUpdateRanges();let e=n.itemSize,t=ht(Xl,sc);Ko+t<=sc&&n.addUpdateRange(Ko*e,t*e),n.needsUpdate=!0}Ko=-1,Xl=0}}var oi=new L;function co(n,e,t,i){let s=Lt(50+e*16);for(let r=0;r<s;r++){oi.set(Y(-1,1),Y(-1,1),Y(-1,1)).normalize().multiplyScalar(Y(6,26)*(1+e*.16));let o=Y(1,5);vs(n.x,n.y,n.z,oi.x,oi.y,oi.z+t,Y(.4,1.5),Y(.5,1.6)*(1+e*.1),1.3,o*1.3,o*.55,o*.16)}for(let r=0;r<12;r++)vs(n.x,n.y,n.z,Y(-8,8),Y(-8,8),Y(-8,8)+t,Y(.25,.6),5+e*2.2,2,1.6,.7,.22);if(Ql.position.copy(n),Ql.intensity=900+e*350,lM(n,5+e*5,3,1.3,.5),i)for(let r=0;r<(Qt?6:12)+e*(Qt?1:2);r++){let o=gc[um=(um+1)%kd];oi.set(Y(-1,1),Y(-1,1),Y(-1,1)).normalize(),o.p.copy(n).addScaledVector(oi,1+e*.4),o.v.copy(oi).multiplyScalar(Y(8,34)*(1+e*.08)),o.v.z+=t*Y(.85,1.05),o.life=o.max=Y(1,2.4),o.s=Y(.35,1.2)*(1+e*.12),o.r=[Y(6),Y(6),Y(6)],o.w=[Y(-9,9),Y(-9,9),Y(-9,9)],o.hot=r%3===0}}var lM=(n,e,t,i,s)=>{let r=Hd[hm=(hm+1)%14];r.t=0,r.p.copy(n),r.s=e,r.c.setRGB(t,i,s)},Yn=(n,e,t=10,i=1.4,s=3.4,r=4)=>{for(let o=0;o<t;o++)vs(n.x,n.y,n.z,Y(-22,22),Y(-22,22),Y(-14,26)+e,Y(.15,.5),Y(.4,1.1),2,i,s,r)},Zi=220,rc=new qt({transparent:!0,depthWrite:!1,blending:Gn,uniforms:{cp:{value:new L},st:{value:1},al:{value:1}},vertexShader:`attribute float e;uniform vec3 cp;uniform float st;varying float a;void main(){vec3 p=mod(position-cp,${Zi}.)-${Zi/2}.;p.z+=e*st;vec4 m=vec4(mat3(viewMatrix)*p,1.);a=(1.-e*.9)*smoothstep(${Zi/2}.,40.,length(p))*smoothstep(4.,14.,length(p.xy));gl_Position=projectionMatrix*m;}`,fragmentShader:"varying float a;uniform float al;void main(){gl_FragColor=vec4(vec3(.8,.9,1.)*a*al,1.);}"});{let e=[],t=[];for(let r=0;r<700;r++){let o=[Y(Zi),Y(Zi),Y(Zi)];e.push(...o,...o),t.push(0,1)}let i=new ft;i.setAttribute("position",new ze(e,3)),i.setAttribute("e",new ze(t,1));let s=new ml(i,rc);s.frustumCulled=!1,kt.add(s),kt.dust=s}var qn={mat:1,fog:1,bloom:1,part:1,blur:1},cM=new Fr(-1,1,1,-1,0,1),Jm=new ft;Jm.setAttribute("position",new ze([-1,-1,0,3,-1,0,-1,3,0],3));var Xd=new Ce(Jm),Km=new us;Xd.frustumCulled=!1;Km.add(Xd);var or=(n,e,t)=>new qt({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;"+n,...t}),qs=(n,e)=>{Xd.material=n,Sn.setRenderTarget(e),Sn.render(Km,cM)},Ye=n=>({value:n}),hd=()=>Ye(new tt),yi,jo,Qr,oc,ac,Mi=[],io=or(`precision highp sampler3D;uniform sampler2D dT;uniform sampler3D n3;uniform mat4 iv;uniform vec3 ro,sun,flo,fhi;uniform float k,fr,fl;
  float dn(vec3 p){float a=texture(n3,p*.004).r,b=texture(n3,p*.012+.3).r;return smoothstep(.45,.8,a*.7+b*.38);}
  void main(){float d=texture2D(dT,u).r;vec4 h=iv*vec4(u*2.-1.,d*2.-1.,1.);vec3 v=h.xyz/h.w;float L=min(length(v),1000.);v=normalize(v);
    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.137));
    float T=1.,ph=pow(max(dot(v,sun),0.),3.);vec3 S=vec3(0.);float up=smoothstep(-.35,.5,v.y);
    vec3 far=mix(flo,fhi,up)*(1.+fl*.5)+vec3(.35,.2,.1)*ph;
    for(int i=0;i<STEPS;i++){float a=(float(i)+j)/float(STEPS),t=a*a*L,dt=2.*a*L/float(STEPS);vec3 p=ro+v*t;float q=dn(p);
      float s=(q*.0046+.0008*smoothstep(80.,700.,t))*smoothstep(10.,80.,t)*k;float lit=clamp(.55+(q-dn(p+sun*26.))*1.1,.25,1.3);
      float e=exp(-s*dt);S+=T*(1.-e)*far*(.08+lit*.95);T*=e;}
    gl_FragColor=vec4(S,T);}`,{dT:Ye(null),n3:Ye(ky),iv:hd(),ro:Ye(new L),sun:Ye(Yi),k:Ye(1),fr:Ye(0),flo:ci.flo,fhi:ci.fhi,fl:dc},{defines:{STEPS:12}}),mm=or(`uniform sampler2D dT;uniform vec2 px,ts;uniform float fr,near,far;
  float lin(float d){return near*far/(far-d*(far-near));}vec3 vp(vec2 q){float z=lin(texture2D(dT,q).r);return vec3((q*2.-1.)*ts*z,z);}
  void main(){vec3 p=vp(u);if(p.z>240.){gl_FragColor=vec4(1.);return;}
    vec3 a=vp(u+vec2(px.x,0.))-p,b=p-vp(u-vec2(px.x,0.)),c=vp(u+vec2(0.,px.y))-p,d=p-vp(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));if(n.z>0.)n=-n;
    float R=clamp(p.z*.05,.6,4.5),rs=min(R/p.z/ts.y*.5,.12),o=0.,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.113))*6.283;
    for(int i=0;i<AS;i++){float f=(float(i)+.5)/float(AS),t=j+float(i)*2.39996;vec3 v=vp(u+vec2(cos(t)*ts.y/ts.x,sin(t))*f*rs)-p;float l=length(v);o+=max(dot(v,n)/max(l,1e-3)-.12,0.)*(1.-smoothstep(R*.3,R*1.5,l));}
    float A=pow(clamp(1.-o/float(AS)*2.3,0.,1.),1.5);gl_FragColor=vec4(vec3(mix(A,1.,smoothstep(110.,240.,p.z))),1.);}`,{dT:Ye(null),px:Ye(new fe),ts:Ye(new fe),fr:Ye(0),near:Ye(.5),far:Ye(9e3)},{defines:{AS:Qt?7:14}}),gm=or(`uniform sampler2D s,dT;uniform vec2 c;uniform float fr;void main(){vec2 d=(c-u)*.8/float(24);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.211)),a=0.,w=1.;vec2 p=u+d*j;
  for(int i=0;i<24;i++){vec2 q=clamp(p,.001,.999);a+=step(.9985,texture2D(dT,q).r)*w*min(dot(texture2D(s,q).rgb,vec3(.4)),1.2);w*=.955;p+=d;}gl_FragColor=vec4(vec3(a/24.),1.);}`,{s:Ye(null),dT:Ye(null),c:Ye(new fe),fr:Ye(0)}),ps=or(`uniform sampler2D s,f,ao,ry;uniform vec3 rc;uniform float hq;uniform vec2 px;uniform float k;void main(){vec4 a=vec4(0.);
  for(int i=0;i<4;i++)a+=texture2D(f,u+px*(vec2(i&1,i>>1)*2.-1.)*.75)*.25;a=mix(vec4(0.,0.,0.,1.),a,step(.001,k));
  vec3 c0=texture2D(s,u).rgb;if(hq>0.){float o=0.;for(int i=0;i<4;i++)o+=texture2D(ao,u+px*(vec2(i&1,i>>1)-.5)*1.1).r*.25;c0*=mix(o,1.,smoothstep(.9,2.5,max(c0.r,max(c0.g,c0.b))));float y=0.;for(int i=0;i<9;i++)y+=texture2D(ry,u+px*2.6*(vec2(i%3,i/3)-1.)).r;a.rgb+=rc*y/9.;}
  gl_FragColor=vec4(min(c0*a.a+a.rgb,vec3(24.)),1.);}`,{ao:Ye(null),ry:Ye(null),rc:Ye(new L),hq:Ye(ir?1:0),s:Ye(null),f:Ye(null),px:Ye(new fe),k:Ye(1)}),Fl=or(`uniform sampler2D s;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(s,u).rgb*.25;
  for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=texture2D(s,u+o*px).rgb*.125+texture2D(s,u+(i<2?vec2(o.x,0.):vec2(0.,o.x))*px*2.).rgb*.0625;}
  if(th>0.){float l=max(c.r,max(c.g,c.b));c*=max(l-th,0.)/max(l,1e-4);c/=1.+l*.08;}gl_FragColor=vec4(c,1.);}`,{s:Ye(null),px:Ye(new fe),th:Ye(0)}),Zh=or(`uniform sampler2D s;uniform vec2 px;void main(){vec3 c=texture2D(s,u).rgb*.25;
  for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=texture2D(s,u+o*px).rgb*.0625+texture2D(s,u+(i<2?vec2(o.x,0.):vec2(0.,o.x))*px).rgb*.125;}gl_FragColor=vec4(c*.85,1.);}`,{s:Ye(null),px:Ye(new fe)},{blending:Gn,transparent:!0}),Ol=or(`uniform sampler2D s,b,dT;uniform mat4 iv,pv;uniform float bl,mb,gr,near,far,fr,asp,hurt;
  float lin(float d){return near*far/(far-d*(far-near));}
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){float d=texture2D(dT,u).r;vec3 c=texture2D(s,u).rgb;
    if(mb>0.&&lin(d)>27.){vec4 h=iv*vec4(u*2.-1.,d*2.-1.,1.);h/=h.w;vec4 q=pv*vec4(h.xyz,1.);vec2 vel=(u-(q.xy/q.w*.5+.5))*mb;float l=length(vel);vel*=min(l,.055)/max(l,1e-5);
      float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.17))-.5,w=1.;
      for(int i=0;i<TAPS;i++){vec2 x=u+vel*((float(i)+.5+j)/float(TAPS)-.5);float o=step(26.,lin(texture2D(dT,x).r));c+=texture2D(s,x).rgb*o;w+=o;}c/=w;}
    c+=texture2D(b,u).rgb*bl;vec2 e=(u-.5)*vec2(min(asp,1.4),1.);float vg=1.-dot(e,e)*1.25;
    vec3 g=c*vg*1.42;float l=dot(g,vec3(.2126,.7152,.0722));g=mix(vec3(l),g,1.);g*=mix(vec3(.86,1.,1.13),vec3(1.07,1.,.92),smoothstep(.02,.5,l));
    c=mix(c*.9,g,gr);c=aces(c);c=pow(c,vec3(1./2.2));c=mix(c,smoothstep(0.,1.,c),.5*gr);
    c+=(fract(52.98*fract(dot(gl_FragCoord.xy+fr*7.,vec2(.0671,.00584))))-.5)*.018;gl_FragColor=vec4(c,1.);}`,{s:Ye(null),b:Ye(null),dT:Ye(null),iv:hd(),pv:hd(),bl:Ye(1),mb:Ye(1),gr:Ye(1),near:Ye(.5),far:Ye(9e3),fr:Ye(0),asp:Ye(1),hurt:Ye(0)},{defines:{TAPS:8}}),Vi=1,Hi=1,ri=1;function ra(){let n=innerWidth,e=innerHeight;if(!n||!e)return;let t={low:.6,mid:.85,high:1.4,auto:Qt?1:1.2}[ut.q]||1,i=et(n,e),s=ht(devicePixelRatio||1,2,1*t*(i<1e3?1.9:1))*(ut.q==="auto"?Vi:1);Sn.setPixelRatio(s),Sn.setSize(n,e,!1),Hi=et(2,Lt(n*s)),ri=et(2,Lt(e*s));for(let l of[yi,jo,Qr,oc,ac,...Mi])l&&(l.depthTexture&&l.depthTexture.dispose(),l.dispose());let r={type:Vs,depthBuffer:!1,minFilter:bn,magFilter:bn};yi=new xn(Hi,ri,{...r,depthBuffer:!0,samples:ut.q==="low"?0:ut.q==="high"||!Qt?4:2}),yi.depthTexture=new Or(Hi,ri,Oi),jo=new xn(Hi,ri,r);let o=Qt&&ut.q!=="high"?3:2;Qr=new xn(et(1,Hi/o|0),et(1,ri/o|0),r),ir&&(oc=new xn(et(1,Hi>>1),et(1,ri>>1),r),ac=new xn(et(1,Hi>>2),et(1,ri>>2),r)),Mi=[];for(let l=1;l<=6;l++)Mi.push(new xn(et(1,Hi>>l),et(1,ri>>l),r));Pe.aspect=n/e,ln.px.value=et(1,ri/900),ln.h.value=ri*.9;let a=ut.q==="low"?8:Qt?14:ut.q==="high"?28:20;io.defines.STEPS!==a&&(io.defines.STEPS=a,io.needsUpdate=!0)}addEventListener("resize",ra);var Wo=new L,$h=new tt,Jh=new tt,xm=new tt,vm=new tt,Kh=new tt,dd=1,Xo=0,uo=!0;function uM(n){let e=x.mode==="hangar"&&ce.scene,t=e?ce.scene:kt;Xo++,aM(),Pe.updateMatrixWorld(),po.position.copy(Pe.position),rc.uniforms.cp.value.set(Pe.position.x%Zi,Pe.position.y%Zi,Pe.position.z%Zi),Wd.visible=kt.dust.visible=qn.part>0,ln.mat.value=qn.mat,Sn.setRenderTarget(yi),Sn.clear(),Sn.render(t,Pe),xm.extractRotation(Pe.matrixWorld);let i=xm.clone().transpose();Kh.multiplyMatrices(Pe.projectionMatrix,i).invert(),uo&&(Wo.copy(Pe.position),$h.copy(i),Jh.copy(Pe.projectionMatrix),uo=!1),vm.makeTranslation(Pe.position.x-Wo.x,Pe.position.y-Wo.y,Pe.position.z-Wo.z),Ol.uniforms.pv.value.multiplyMatrices(Jh,$h).multiply(vm),Ol.uniforms.iv.value.copy(Kh),io.uniforms.iv.value.copy(Kh);let s=io.uniforms;if(s.ro.value.set(Pe.position.x%250,Pe.position.y%250,Pe.position.z%250),s.dT.value=yi.depthTexture,s.k.value=e?0:qn.fog*dd,s.fr.value=Xo%64,qn.fog>.001&&!e&&qs(io,Qr),ir){let o=mm.uniforms,a=Math.tan(Pe.fov*vt/360);o.dT.value=yi.depthTexture,o.px.value.set(1/Hi,1/ri),o.ts.value.set(a*Pe.aspect,a),o.fr.value=Xo%64,qs(mm,oc);let l=gm.uniforms;$s.copy(Yi).multiplyScalar(4e3).add(Pe.position).project(Pe),l.c.value.set(bt($s.x*.5+.5,-.2,1.2),bt($s.y*.5+.5,-.2,1.25)),l.s.value=yi.texture,l.dT.value=yi.depthTexture,l.fr.value=Xo%64,qs(gm,ac),ps.uniforms.ao.value=oc.texture,ps.uniforms.ry.value=ac.texture,ps.uniforms.rc.value.copy(ci.sun.value).multiplyScalar(e?0:.32)}if(ps.uniforms.s.value=yi.texture,ps.uniforms.f.value=Qr.texture,ps.uniforms.k.value=e?0:qn.fog,ps.uniforms.px.value.set(1/Qr.width,1/Qr.height),qs(ps,jo),qn.bloom>.001){let o=jo;Mi.forEach((a,l)=>{Fl.uniforms.s.value=o.texture,Fl.uniforms.px.value.set(1/o.width,1/o.height),Fl.uniforms.th.value=l?0:1.15,qs(Fl,a),o=a});for(let a=Mi.length-1;a>0;a--)Zh.uniforms.s.value=Mi[a].texture,Zh.uniforms.px.value.set(1/Mi[a].width,1/Mi[a].height),qs(Zh,Mi[a-1])}let r=Ol.uniforms;r.s.value=jo.texture,r.b.value=Mi[0].texture,r.dT.value=yi.depthTexture,r.bl.value=qn.bloom*.2,r.mb.value=e?0:qn.blur*bt(.011/et(n,.004),.2,1.3)*(x.boosting?1.7:1),r.gr.value=qn.blur,r.fr.value=Xo%64,r.asp.value=Pe.aspect,qs(Ol,null),Wo.copy(Pe.position),$h.copy(i),Jh.copy(Pe.projectionMatrix)}var mt,Ys,so,ro,$i,ms,_m,oo={},Zs={};function mo(){if(mt){mt.resume();return}try{mt=new(window.AudioContext||window.webkitAudioContext);let n=mt.createDynamicsCompressor();if(n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,Ys=mt.createGain(),Ys.gain.value=ut.sound?.95:0,Ys.connect(n).connect(mt.destination),so=mt.createGain(),ro=mt.createGain(),so.gain.value=.8,ro.gain.value=ut.music?.8:0,so.connect(Ys),ro.connect(Ys),!_m){_m=1;let e=(t,i)=>{let s=document.createElement("script");s.src=t,s.onload=i,document.head.append(s)};e("sound.js",()=>e("music.js",hM))}}catch{mt=null}}async function hM(){let n=async i=>{let s=atob(SND.d[i]),r=new Uint8Array(s.length);for(let o=0;o<s.length;o++)r[o]=s.charCodeAt(o);delete SND.d[i],oo[i]=await mt.decodeAudioData(r.buffer)},e=Object.keys(SND.d).filter(i=>!SND.loop[i]);await Promise.all(e.map(n)),ms=mt.createBufferSource(),ms.buffer=oo.eng,ms.loop=!0,ms.loopStart=.1,ms.loopEnd=4.1,$i=mt.createGain(),$i.gain.value=0,ms.connect($i).connect(so),ms.start();let t=(i,s)=>{let r=mt.createBufferSource(),o=mt.createGain();r.buffer=oo[i],r.loop=!0,r.loopStart=.4,r.loopEnd=.4+SND.loop[i],o.gain.value=0,r.connect(o).connect(ro),r.start(s,.4),Zs[i]=o};await n("menu"),t("menu",mt.currentTime+.05),await Promise.all(["calm","war"].map(n));{let i=mt.currentTime+.1;t("calm",i),t("war",i)}await n("boss"),t("boss",mt.currentTime+.05)}var ym={};function je(n,e=1,t=1,i=0){if(!mt||!ut.sound||!oo[n]||n!=="ui"&&n!=="buy"&&!["play","dead","hangar"].includes(x.mode))return;let s=mt.currentTime;if(s-(ym[n]||0)<.03)return;ym[n]=s;let r=mt.createBufferSource(),o=mt.createGain();if(r.buffer=oo[n],r.playbackRate.value=t*(x.slow>0&&x.mode==="play"?.75:1),o.gain.value=e,r.connect(o),i&&mt.createStereoPanner){let a=mt.createStereoPanner();a.pan.value=bt(i,-1,1),o.connect(a).connect(so)}else o.connect(so);r.start()}var qd=(n,e)=>{let t=n.x-Tt.position.x;return[e,.9+wt()*.22,bt(t/45,-.8,.8)]};function vc(){if(!Zs.menu)return;let n=x.mode==="play"||x.mode==="dead",e=!!x.boss,t=$n.some(s=>s.on&&s.s<x.s+400)||Bn.some(s=>s.on&&s.k&&s.s<x.s+250)||lc(x.s,20),i={menu:x.mode==="menu"||x.mode==="hangar"?.9:0,calm:n&&!e?.85:x.mode==="over"||x.mode==="pause"?.4:0,war:n&&!e?t?.9:x.sector>1?.3:.12:0,boss:n&&e?.95:0};for(let s in Zs)Zs[s].w!==i[s]&&(Zs[s].w=i[s],Zs[s].gain.setTargetAtTime(i[s],mt.currentTime,i[s]>.5?.5:1.1))}var Zt=n=>60*Je(n*.0021)+30*Je(n*.0047+1),rn=n=>35*Je(n*.0026+2),x={mode:"menu",s:0,ox:0,oy:0,vx:0,vy:0,v:75,hp:100,en:100,score:0,combo:0,sector:1,passed:0,boosting:!1,inv:0,cd:0,shake:0,lockT:0,target:null,spawnT:3,nextGate:0,boss:null,side:1,hurt:0,kills:0,daily:""};wd=!0;var ho=8,Js=38,Pt={};function dM(){let n=Si(),e=x.daily?{hp:0,dmg:0,cool:0,en:0,mag:0}:ne.up;Pt={hp:n.hp+e.hp*15,dmg:n.dmg*(1+e.dmg*.2),turn:n.turn,v:n.v,tank:60*n.en*(1+e.en*.15),en:n.en,heat:7*n.heat*(1-e.cool*.08),mag:3.6+e.mag*2.6}}var Gi=(n,e=new L)=>e.set(Zt(n.s)+n.x,rn(n.s)+n.y,-n.s),jm=n=>x.daily?1+Lt(et(0,n/260-1)/ho):x.sector,jh=0,lc=(n,e=0)=>Ss.some(t=>t.on&&n>t.s0-e&&n<t.s1+e),Mm=(()=>{nc.geometry.computeBoundingBox();let n=nc.geometry.boundingBox;return et(n.max.y,-n.min.y)})();function Qm(n,e,t){let i=e>=2&&n%7===4,s=e>=2&&n%7===0;if(!i&&!s)return;let r=Ss.find(a=>!a.on),o={on:!(x.boss||!x.daily&&x.sector%3===0&&x.passed>5),tun:i,s0:t+26,s1:t+26+(i?zd*4:150),beams:[],rocks:[],hit:!1,ent:!1,paid:!1};if(i)for(let a=0;a<3;a++){let l=o.s0+34+a*66,c=Y(-10,10),u=Y(-10,10),h=Y(vt),m=a===0?0:Lt(Y(4)),d=(v,g,p,f,_=0)=>o.beams.push({s:l,x:c+v,y:u+g,w:94,h:p,a:f,spin:_,done:!1});if(m===0)d(0,0,9+e*.3,h);else if(m===1)d(0,0,7,h),d(0,0,7,h+vt/2);else if(m===2){let v=et(19,28-e)/2+17;d(-Je(h)*v,jt(h)*v,34,h),d(Je(h)*v,-jt(h)*v,34,h)}else d(0,0,7.5,h,Y(.012,.02)*(Y()<.5?-1:1))}else{let a=Y(-12,12),l=Y(-12,12);for(let c=0;c<2;c++){let u=c===1,h=u?vt/2+Y(-.3,.3):Y(vt),m=u?et(7,9-e*.2):et(12,17-e*.4);u&&(a=bt(a+Y(-7,7),-12,12),l=bt(l+Y(-7,7),-12,12));for(let d of[-1,1])o.rocks.push({s:o.s0+24+c*92,a:h,x:a-Je(h)*d*(m+52*Mm*(u?.93:1)),y:l+jt(h)*d*(m+52*Mm*(u?.93:1)),rz:h+(d>0?vt:0),done:!1,cx:a,cy:l,g:m,nar:u})}}r&&Object.assign(r,o)}function fM(n,e,t){let i=0,s=0,r=0,o=!1,a=[1,0];for(let l of Ss)if(l.on){if(l.s1<x.s-60){l.on=!1;continue}if(!l.ent&&x.s>l.s0-130&&(l.ent=!0,e&&er(Ji(),l.tun?"\u0412\u043D\u0443\u0442\u0440\u0438 \u0433\u0438\u0433\u0430\u043D\u0442\u0430":"\u0423\u0449\u0435\u043B\u044C\u0435",l.tun?"\u043E\u0431\u043B\u0435\u0442\u0430\u0439 \u0431\u0430\u043B\u043A\u0438":Qt||aa?"\u043F\u0440\u043E\u0439\u0434\u0438 \u0443\u0437\u043A\u0443\u044E \u0449\u0435\u043B\u044C \u0431\u043E\u043A\u043E\u043C":"\u0437\u0430\u0436\u043C\u0438 Q \u0438 \u043F\u0440\u043E\u0439\u0434\u0438 \u0449\u0435\u043B\u044C \u0431\u043E\u043A\u043E\u043C",2.6)),l.tun)for(let c=0;c<4;c++){let u=l.s0+zd*(c+.5);we.position.set(Zt(u),rn(u),-u),we.rotation.set(Math.atan2(rn(u+5)-rn(u-5),10),-Math.atan2(Zt(u+5)-Zt(u-5),10),c%2*.26),we.scale.setScalar(1),we.updateMatrix(),om.setMatrixAt(i,we.matrix),am.setMatrixAt(i++,we.matrix)}for(let c of l.beams){let u=c.a+c.spin*(c.s-x.s);if(we.position.set(Zt(c.s)+c.x,rn(c.s)+c.y,-c.s),we.rotation.set(0,0,u),we.scale.set(c.w,c.h,7),we.updateMatrix(),lm.setMatrixAt(s,we.matrix),cm.setMatrixAt(s++,we.matrix),!c.done&&x.s>c.s-5){c.done=x.s>c.s+4;let h=x.ox-c.x,m=x.oy-c.y,d=-h*Je(u)+m*jt(u);!t&&e&&Yt(d)<c.h/2+1.5?(c.done=!0,x.inv<=0&&(l.hit=!0),eo(26),Yn(Tt.position,-x.v*.6,50,5,2.2,.6)):c.done&&e&&Yt(d)<c.h/2+6&&li("near",1)}}for(let c of l.rocks)if(c.nar&&c.s>x.s&&c.s-x.s<230&&(o=!0),we.position.set(Zt(c.s)+c.x,rn(c.s)+c.y,-c.s),we.rotation.set(0,0,c.rz),we.scale.set(96,52,56),we.updateMatrix(),nc.setMatrixAt(r++,we.matrix),!c.done&&x.s>c.s-20){c.done=x.s>c.s+18;let u=-(x.ox-c.cx)*Je(c.a)+(x.oy-c.cy)*jt(c.a),h=Yt(Je(x.roll-c.a));e&&c.nar&&!c.hit&&!c.paid&&x.s>c.s+6&&(c.paid=!0,h<.5&&!t&&(li("edge",1),je("ring",.7,1.3))),!t&&e&&Yt(u)>(c.nar?c.g+2-12*h:c.g+2-6*h)&&x.s>c.s-8&&(c.done=!0,c.nar&&l.rocks.forEach(m=>{m.s===c.s&&(m.hit=!0)}),x.inv<=0&&(l.hit=!0),eo(24),Yn(Tt.position,-x.v*.6,40,4,2.4,1))}x.s>l.s1&&!l.paid&&(l.paid=!0,e&&!l.hit&&(li(l.tun?"tun":"slit",2),je("pow",.7,.8)))}e&&o!==x.warn&&(x.warn=o,F("edgeB").classList.toggle("need",o));for(let[l,c]of[[om,i],[am,i],[lm,s],[cm,s],[nc,r]])l.count=c,l.visible=c>0,l.instanceMatrix.needsUpdate=!0}function pM(n,e){gc.forEach((t,i)=>{if(t.life<=0){t.z!==1&&(Xh.setMatrixAt(i,js),t.z=1);return}t.z=0,t.life-=n,t.p.addScaledVector(t.v,n);for(let s=0;s<3;s++)t.r[s]+=t.w[s]*n;we.position.copy(t.p),we.rotation.set(...t.r),we.scale.setScalar(t.s*ht(1,t.life*3)),we.updateMatrix(),Xh.setMatrixAt(i,we.matrix),t.hot&&t.life>.4&&vs(t.p.x,t.p.y,t.p.z,Y(-1,1),Y(-1,1),t.v.z*.7,Y(.2,.55),t.s*Y(.7,1.4),2,3,1.1,.3)}),Xh.instanceMatrix.needsUpdate=!0,Hd.forEach((t,i)=>{t.t+=n;let s=t.t/.55;if(s>1){Jr.setMatrixAt(i,js);return}we.position.copy(t.p),we.position.z-=x.v*.8*t.t,we.quaternion.copy(Pe.quaternion),we.scale.setScalar(t.s*(1-(1-s)**3)+.1),we.updateMatrix(),Jr.setMatrixAt(i,we.matrix),Jr.setColorAt(i,Bl.copy(t.c).multiplyScalar((1-s)**2))}),Jr.instanceMatrix.needsUpdate=Jr.instanceColor.needsUpdate=!0,Vd.forEach((t,i)=>{if(t.s<x.s-260){t.s=t.s<-1e8?x.s+700+i*1300:t.s+2600,t.a=Y(vt*2);let s=(i?1:-1)*Y(.2,.8)+(i?0:vt),r=Y(250,330);t.m.position.set(Zt(t.s)+jt(s)*r,rn(t.s)+Je(s)*r*.8,-t.s),t.m.scale.setScalar(Y(85,125)),t.m.rotation.set(Y(-.4,.4),Y(6),Y(-.4,.4))}t.m.rotateY(n*.06)}),ys.position.copy(Pe.position),ys.position.y+=60,ys.position.z-=2700,Zo.forEach((t,i)=>{t.m.position.x+=(t.side?-1:1)*n*1.2*(1-i*.1)}),oM.forEach((t,i)=>{if(t.t+=e,t.t>t.d){t.t=-wt()*.9,t.d=.35+wt()*.3,t.red=wt()<.5?1:0;let o=Zo.filter(l=>l.side===t.red),a=Zo.filter(l=>l.side!==t.red);t.a.copy(o[wt()*4|0].m.position),t.b.copy(a[wt()*4|0].m.position),t.b.x+=(wt()-.5)*130,t.b.y+=(wt()-.5)*90,t.boom=wt()<.35}if(t.t<0){gs.setMatrixAt(i,js);return}let s=t.t/t.d;oi.copy(t.b).sub(t.a);let r=oi.length();we.position.copy(t.a).addScaledVector(oi,s),we.quaternion.setFromUnitVectors(r0,oi.divideScalar(r)),s>.85&&t.boom?we.scale.setScalar(26*(1-s)/.15+6):we.scale.set(4,4,90),we.updateMatrix(),gs.setMatrixAt(i,we.matrix),gs.setColorAt(i,s>.85&&t.boom?Bl.setRGB(9,5,2):t.red?Bl.setRGB(7,1,.5):Bl.setRGB(1,3,8))}),gs.instanceMatrix.needsUpdate=gs.instanceColor.needsUpdate=!0}var Bl=new _e;function e0(n){let e=x.lx||0,t=x.ly||0,i=Math.round(x.nextGate/260),s=jm(x.nextGate);n.s=x.nextGate,x.nextGate+=260,Sd("g"+i,()=>{let r=Y(vt*2),o=Y(ht(22,5+s*4),ht(34,17+s*4));n.bx=n.x=jt(r)*o,n.by=n.y=Je(r)*o,n.done=!1,n.flash=0,x.lx=n.x,x.ly=n.y,n.amp=s>=5&&Y()<ht(.8,.25+(s-5)*.12)?Y(8,ht(20,9+s)):0,n.ma=Y(vt*2),n.mw=Y(.012,.02);let a=Y(-16,16),l=Y(-12,12),c=i%3===2?["shield","triple","slow"][Lt(Y(3))]:"";for(let u=1;u<7;u++){let h=ha.find(v=>!v.on);if(!h)break;let m=u/7,d=Je(m*vt);Object.assign(h,{on:!0,s:n.s-260+m*260,x:At(e,n.x,m)+a*d,y:At(t,n.y,m)+l*d,ph:u})}if(c){let u=xc.find(h=>!h.on);if(u){Object.assign(u,{on:!0,k:c,s:n.s-110,x:bt(At(e,n.x,.58)-a*1.1,-30,30),y:bt(At(t,n.y,.58)-l*1.1,-30,30)});for(let h in u.o)u.o[h].visible=h===c}}n.rz=Y(vt),Qm(i,s,n.s)}),Gi(n,n.position),n.rotation.set(0,Math.atan2(Zt(n.s-1)-Zt(n.s+1),2),n.rz)}function t0(n,e,t,i){n.s=t;let s=Y(vt*2),r=e?Y(24,95):Y(2,15)*(wt()<.2?1.8:1),o=e?Js+34+r*1.35+Y(0,170):Js+14+r+wt()**1.6*230;n.x=jt(s)*o,n.y=Je(s)*o*.85,we.position.set(Zt(t)+n.x,rn(t)+n.y,-t),we.rotation.set(Y(6),Y(6),Y(6)),we.scale.setScalar(i?oa()===2?r*.42:0:e&&oa()===2?r*.6:r),we.updateMatrix()}var oa=()=>(Lt((x.sector-1)/3)+(x.daily?+x.daily.slice(-2):0))%4,mM=new _e(4.2,1.35,.5),n0=new _e(1,1,1);Kr.setColorAt(0,n0);var js=new tt().makeScale(0,0,0);function _c(){dM(),Od(Si()),ha.forEach(n=>n.on=!1),x.lx=x.ly=0,x.tally={},x.cry=0,x.maxM=1,x.beat=!1,x.demoBoss=0,Object.assign(x,{s:0,ox:0,oy:0,vx:0,vy:0,v:75,hp:Pt.hp,en:Pt.tank,heat:0,hot:!1,rest:!1,shotT:9,score:0,combo:0,sector:1,passed:0,boosting:!1,inv:1.5,cd:0,shake:0,target:null,lockT:0,spawnT:5,nextGate:260,boss:null,hurt:0,kills:0,hzNext:420,hzNo:0,foeNo:0,bub:0,triple:0,slow:0,ram:0,dash:0,spCd:0,waveT:9,zapT:3,fl:0,told:0}),xc.forEach(n=>n.on=n.m.visible=!1),Xi.visible=$o.visible=!1,Yd(!0),Ss.forEach(n=>n.on=!1),x.ix=x.iy=x.ax=x.ay=x.roll=x.rv=0,x.side=-1,x.edge=!1,x.stop=x.phase=x.hur=0,x.gi=0,Vd.forEach(n=>n.s=-1e9),Zo.forEach(n=>{n.x0??(n.x0=n.m.position.x),n.m.position.x=n.x0}),gc.forEach(n=>n.life=0),Hd.forEach(n=>n.t=9),mc.forEach(e0),$n.forEach(n=>{n.on=n.m.visible=!1}),rr.forEach(n=>n.m.visible=!1),[...no,...da].forEach(n=>n.on=!1),Bn.forEach(n=>n.on=!1);for(let n of Bd)n.r.forEach((e,t)=>{t0(e,n.big,Y(n.big?60:0,Gm),n.wreck),n.m.setMatrixAt(t,we.matrix)}),n.m.instanceMatrix.needsUpdate=!0;uo=!0,Tt.visible=!0}function Yd(n){let e=hc[oa()];for(let t of Td)n?ci[t].value.set(...e[t]):ci[t].value.lerp(Fn.set(...e[t]),.012);dd=n?e.k:At(dd,e.k,.012),Zn.color.setRGB(...ci.sun.value)}var bm;function er(n,e,t="",i=2.6){F("c0").textContent=n,F("c1").textContent=ao(e),F("c2").textContent=ao(t),F("c1").className=F("c2").className="",clearTimeout(bm),i&&(bm=setTimeout(()=>{F("c1").className=F("c2").className="off"},i*1e3))}var Ji=()=>le("\u0421\u0435\u043A\u0442\u043E\u0440 {0} \xB7 {1}/{2}",x.sector,ht(x.passed,ho),ho);function eo(n){if(!(x.inv>0||x.mode!=="play"||x.ram>0||x.dash>0||x.phase>0)){if(x.bub>0){x.bub=0,x.inv=.9,nr("\u0429\u0438\u0442 \u043F\u0440\u0438\u043D\u044F\u043B \u0443\u0434\u0430\u0440",""),Yn(Tt.position,-x.v,40,1,3,6),je("sh",.9);return}x.hp-=n,x.inv=.7,x.shake=1,x.hurt=1,$l()>1&&nr("\u041C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D","",!0),x.combo=0,je("hit",1),navigator.vibrate&&navigator.vibrate(60),x.hp<=0&&(x.hp=0,co(Tt.position,7,-x.v*.5,1),x.stop=.5,je("exb",1),Tt.visible=!1,x.mode="dead",x.deadT=1.9)}}var fa=()=>new Date().toISOString().slice(0,10),tr=()=>ne.day.d===fa()?ne.day.p:0;function gM(){let n=x.daily||0,e=n?tr():On;return[...e?[["\u0440\u0435\u043A\u043E\u0440\u0434",e,1]]:[],...ne.riv.filter(t=>t.d===n).map(t=>[t.n,t.p,0])].sort((t,i)=>t[1]-i[1])}function li(n,e=0){var a;if(x.mode!=="play")return;let t=$l();x.combo+=e;let i=$l(),s=ta[n][1]*i,r=(a=x.tally)[n]||(a[n]={n:0,p:0});r.n++,r.p+=s,x.score+=s,x.maxM=et(x.maxM,i),n!=="cry"&&nr(ta[n][0],"+"+It(s)),i>t&&(je("pow",.4,1.35),xM(F("mul")));let o=x.goals[0];if(o&&x.score>o[1]){for(;x.goals[0]&&x.score>x.goals[0][1];)x.goals.shift();er(Ji(),o[2]?"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":le("\u041E\u0431\u043E\u0433\u043D\u0430\u043B: {0}",o[0]),le("\u0431\u044B\u043B\u043E {0}",It(o[1])),2.6),je("sector",.8)}}var xM=n=>{n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")};function nr(n,e,t){let i=document.createElement("div"),s=document.createElement("b");i.textContent=ao(n)+" ",s.textContent=ao(e),i.append(s),t&&(i.className="bad");let r=F("feed");for(r.prepend(i);r.children.length>4;)r.lastChild.remove();setTimeout(()=>i.remove(),1900)}function cc(n,e,t,i,s=1){let r=n.find(o=>!o.on);if(r)return r.dmg=s,r.t=null,r.on=!0,r.p.copy(e),r.v.copy(t),r.life=i,r}var De=new L,Fn=new L,_n=new L;function fd(){let n;return Sd("f"+x.foeNo++,()=>{n=vM()}),n}function vM(){let n=$n.find(t=>!t.on);if(!n)return;let e=x.sector>3&&Y()<ht(.55,.15+x.sector*.04);return Object.assign(n,{on:!0,s:x.s+620,want:Y(90,190),bx:Y(-20,20),by:Y(-15,15),ax:Y(8,20),ay:Y(5,13),w:Y(.5,1.1),ph:Y(6),hp:e?6:3,r:5,ace:e,cd:Y(2,4),life:0,x:0,y:0}),n.m.scale.setScalar(e?1.8:1.6),n.m.children.forEach((t,i)=>t.visible=i>1===e),n.m.visible=!0,n}function pd(n){n.on=n.m.visible=!1,co(n.m.position,n.ace?4.5:3.2,-x.v*.85,1),x.stop=.07,x.shake=et(x.shake,.32),je("ex"+(wt()*3|0),...qd(n.m.position,.85)),x.kills++,li(n.ace?"ace":"foe",1),x.en=ht(Pt.tank,x.en+7)}function pa(){if(x.mode!=="play"||x.spCd>0)return;let n=Si();if(x.spCd=n.sp[2],nr(n.sp[0]+"!",""),n.id==="strizh"){let e=[...$n.filter(t=>t.on&&t.s<x.s+420),...x.boss?[x.boss]:[],...Bn.filter(t=>t.on&&t.s>x.s+25&&t.s<x.s+320).sort((t,i)=>t.s-i.s)];for(let t=0;t<8;t++){De.set((t-3.5)*1.6,.4,0).applyMatrix4(Tt.matrixWorld),e.length?i0(e[t%e.length]):Fn.set((t-3.5)*14,0,-(430+x.v));let i=cc(no,De,Fn,1.8,3);i&&(i.t=e.length?e[t%e.length]:1,i.v.multiplyScalar(.45),i.v.x+=(t-3.5)*9,i.v.y+=14,i.v.z-=x.v*.5),Yn(De,-x.v,4,4,2,.8)}je("mis",1)}else if(n.id==="fantom")x.phase=3,je("sh",1,.7);else if(n.id==="grom")x.hur=5,x.heat=0,x.hot=!1,je("ram",.8,1.4);else if(n.id==="shershen")x.dash=1,x.shake=.5,je("boost",1,1.25);else if(n.id==="bastion")x.ram=3,je("ram",1);else{x.waveT=0,x.shake=.7,je("pulse",1),da.forEach(e=>e.on=!1);for(let e of Bn)e.on&&e.s>x.s-5&&e.s<x.s+230&&md(e);for(let e of $n)e.on&&e.s<x.s+260&&(e.hp-=4,e.hp<=0&&pd(e));x.boss&&(x.boss.type!==2||x.boss.open)&&(x.boss.hp-=6,x.boss.hp<=0&&o0())}}function md(n){n.on=!1,Gi(n,_n),co(_n,1.5,0),je("ex"+(wt()*3|0),...qd(_n,.42)),li(n.k?"met":"rock",1)}function i0(n){let t=Bn.includes(n),i=(n.s-x.s)/(t?430+x.v:430),s=t?n.s:n.s+x.v*i,r=n.x,o=n.y;if(t&&n.k){let a=n.s-x.s-x.v*i;r=n.tx+n.dx*a*n.k,o=n.ty+n.dy*a*n.k}Fn.set(Zt(s)+r,rn(s)+o,-s).sub(De).divideScalar(et(i,.05))}var zt={x:0,y:0,fire:!1,boost:!1},fn={},_s=null,Rn=null;addEventListener("keydown",n=>{fn[n.code]=1,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&x.mode==="play"&&n.preventDefault(),n.code==="KeyE"&&!n.repeat&&pa(),(n.code==="Escape"||n.code==="KeyP")&&!n.repeat&&va()});addEventListener("keyup",n=>{fn[n.code]=0});addEventListener("blur",()=>{for(let n in fn)fn[n]=0;x.mode==="play"&&!window.__test&&yc()});document.addEventListener("visibilitychange",()=>{document.hidden?(x.mode==="play"&&yc(),mt&&mt.suspend()):mt&&mt.resume()});var ws=F("c"),fo=0;ws.addEventListener("contextmenu",n=>n.preventDefault());ws.addEventListener("pointerdown",n=>{if(x.mode==="play"){if(mo(),n.pointerType==="mouse"){fo=n.buttons,n.button===1&&(n.preventDefault(),pa());return}Rn||(Rn={id:n.pointerId,x:n.clientX,y:n.clientY},F("stick").style.left=n.clientX+"px",F("stick").style.top=n.clientY+"px",F("stick").hidden=!1,F("knob").style.transform="")}});addEventListener("pointermove",n=>{if(n.pointerType==="mouse"){fo=n.buttons;let e=ht(innerWidth,innerHeight)*.42;_s=[bt((n.clientX-innerWidth/2)/e,-1,1),bt((innerHeight*.5-n.clientY)/e,-1,1)];return}if(Rn&&Rn.id===n.pointerId){let e=n.clientX-Rn.x,t=n.clientY-Rn.y,i=sn(e,t),s=52;i>s&&(e*=s/i,t*=s/i),Rn.vx=e/s,Rn.vy=-t/s,F("knob").style.transform=`translate(${e}px,${t}px)`}});for(let n of["pointerup","pointercancel"])addEventListener(n,e=>{e.pointerType==="mouse"&&(fo=e.buttons),Rn&&Rn.id===e.pointerId&&(Rn=null,F("stick").hidden=!0)});var Ms={};for(let[n,e]of[["fireB","fire"],["boostB","boost"],["edgeB","edge"]]){let t=F(n);t.addEventListener("pointerdown",i=>{i.preventDefault(),Ms[e]=!0,t.classList.add("on");try{t.setPointerCapture(i.pointerId)}catch{}mo()});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,()=>{Ms[e]=!1,t.classList.remove("on")})}F("specB").addEventListener("pointerdown",n=>{n.preventDefault(),pa()});var gd=!1,Sm=!1,xd=0,vd=0,qi=null,zl=0,Qh=0;function _M(){let n=Ms.edge||fn.KeyQ,e=0,t=0,i=Ms.fire||fn.Space||fn.KeyJ||fo&1,s=Ms.boost||fn.ShiftLeft||fn.ShiftRight||fo&2,r=(fn.KeyD||fn.ArrowRight||0)-(fn.KeyA||fn.ArrowLeft||0),o=(fn.KeyW||fn.ArrowUp||0)-(fn.KeyS||fn.ArrowDown||0);r||o?(e=r,t=o,_s=null):Rn?(e=Rn.vx||0,t=Rn.vy||0):_s&&([e,t]=_s);let a=navigator.getGamepads&&[...navigator.getGamepads()].find(l=>l&&l.connected);if(a){let l=h=>Yt(h)<.14?0:h;(l(a.axes[0])||l(a.axes[1]))&&(e=a.axes[0],t=-a.axes[1]),i=i||a.buttons[0]?.pressed||a.buttons[7]?.pressed,s=s||a.buttons[1]?.pressed||a.buttons[6]?.pressed;let c=a.buttons[9]?.pressed;c&&!gd&&va(),gd=c;let u=a.buttons[2]?.pressed;u&&!Sm&&pa(),Sm=u,n=n||a.buttons[4]?.pressed||a.buttons[5]?.pressed}zt.x=e,zt.y=ut.invert?-t:t,zt.fire=i||ut.auto&&s0(),zt.boost=s,zt.edge=n,F("edgeB").classList.toggle("on",!!n)}function s0(){return x.heat>80?x.rest=!0:x.heat<30&&(x.rest=!1),x.lockT>=1&&!x.rest&&!x.hot}var Em=[[[-8,3.2,13],[-11,1.6,8],44],[[-15,5,7],[-17,3,1],42],[[9,6.5,14],[11,3.4,9],44],[[-5,-2.6,13],[-8,-1.2,9],48]];function yM(n,e,t,i){zl+=i,zl>9&&(zl=0,Qh=(Qh+1)%Em.length,uo=!0);let[s,r,o]=Em[Qh],a=zl/9,l=[0,1,2].map(d=>At(s[d],r[d],a)),c=sn(n.x,n.z),u=-n.z/c,h=n.x/c;l[0]+=xd*.9,l[1]+=vd*.6,Pe.position.set(e+u*l[0]-n.x*l[2],t+l[1]-n.y*l[2],-x.s+h*l[0]-n.z*l[2]),Pe.fov=o;let m=Math.tan(o*vt/360);De.set(e,t,-x.s).sub(Pe.position).normalize(),De.applyAxisAngle(Pe.up.set(0,1,0),Math.atan(m*Pe.aspect*.4)),De.y+=m*.1,Pe.lookAt(De.add(Pe.position)),Pe.updateProjectionMatrix(),Pe.updateMatrixWorld()}function wm(){let n=mc.filter(s=>!s.done&&s.s>x.s).sort((s,r)=>s.s-r.s)[0],e=0,t=0;n&&(e=(n.x-x.ox)*.09,t=(n.y-x.oy)*.09);let i=ha.filter(s=>s.on&&s.s>x.s+4).sort((s,r)=>s.s-r.s)[0];i&&i.s-x.s<70&&(!n||n.s-x.s>45)&&(e=(i.x-x.ox)*.12,t=(i.y-x.oy)*.12);for(let s of Bn)s.on&&s.s>x.s&&s.s-x.s<110&&sn(s.tx-x.ox,s.ty-x.oy)<s.r+7&&(e+=(x.ox-s.tx||.5)*.3,t+=(x.oy-s.ty)*.3);for(let s of Ss)if(s.on){let r=s.beams.find(a=>a.s>x.s&&a.s-x.s<62);if(r){for(let a of s.beams)if(a.s===r.s){let l=a.a,c=-(x.ox-a.x)*Je(l)+(x.oy-a.y)*jt(l),u=a.h/2+5;if(Yt(c)<u){let h=(c<0?-1:1)*(sn(x.ox-Je(l)*9*(c<0?-1:1),x.oy+jt(l)*9*(c<0?-1:1))>Js?-1:1);e=-Je(l)*h*1.2,t=jt(l)*h*1.2}}}let o=s.rocks.find(a=>a.s>x.s-10&&a.s-x.s<100);if(o){let a=-(x.ox-o.cx)*Je(o.a)+(x.oy-o.cy)*jt(o.a);o.nar&&(e=t=0),Yt(a)>(o.nar?1:3)&&(e+=Je(o.a)*a*.15,t-=jt(o.a)*a*.15)}}zt.x=bt(e,-1,1),zt.y=bt(t,-1,1),zt.fire=s0(),zt.boost=0,zt.edge=Ss.some(s=>s.on&&s.rocks.some(r=>r.nar&&r.s>x.s-12&&r.s-x.s<95))}function MM(n){let e=n,t=x.slow>0&&x.mode==="play";t&&(n*=.5),x.stop>0&&(x.stop-=e,n*=.28);let i=t?1.6:1;ln.time.value+=n;let s=x.mode==="play",r=x.mode==="menu"||x.mode==="hangar",o=x.mode==="dead";s?window.__auto?wm():_M():r?(wm(),x.mode==="hangar"&&(zt.x=zt.y=zt.fire=zt.boost=0)):zt.x=zt.y=zt.fire=zt.boost=zt.edge=0;let a=x.boosting;x.boosting=!!zt.boost&&(r||x.en>(x.boosting?0:5)),r&&(x.en=Pt.tank),x.boosting&&!a&&(je("boost",.75),x.shake=et(x.shake,.25)),x.en=bt(x.en+(x.boosting?-26:5*Pt.en)*n,0,Pt.tank);let l=(68+ht(x.sector,14)*4)*Pt.v;x.v=nn(x.v,o?25:x.dash>0?l*3.4:x.boosting?l*2.4:l,x.dash>0?7:x.boosting?2.2:1.6,n);for(let y of["bub","triple","slow","ram","dash","phase","hur","spCd"])x[y]=et(0,x[y]-e);x.s+=x.v*n,x.ix=nn(x.ix,zt.x,11*i,n),x.iy=nn(x.iy,zt.y,11*i,n),x.vx=nn(x.vx,x.ix*44*Pt.turn*i,5.2*Pt.turn*i,n),x.vy=nn(x.vy,x.iy*38*Pt.turn*i,5.2*Pt.turn*i,n),x.ax=nn(x.ax,x.vx,7,n),x.ay=nn(x.ay,x.vy,7,n);let c=!!zt.edge&&!o;c&&!x.edge&&(x.side=x.vx>3?-1:x.vx<-3?1:x.side,je("boost",.28,1.5)),x.edge=c,x.rv=nn(x.rv,((c?x.side*vt/2:0)-x.roll)*9,13,n),x.roll+=x.rv*n,x.ox+=x.vx*n,x.oy+=x.vy*n;let u=sn(x.ox,x.oy);u>Js&&(x.ox*=Js/u,x.oy*=Js/u),x.inv=et(0,x.inv-n),x.shake=et(0,x.shake-n*1.7),x.hurt=et(0,x.hurt-n*1.6);let h=Zt(x.s)+x.ox,m=rn(x.s)+x.oy,d=(Zt(x.s+5)-Zt(x.s-5))/10,v=(rn(x.s+5)-rn(x.s-5))/10;Tt.position.set(h,m,-x.s);let g=ln.time.value;Tt.rotation.set(v+x.ay*.011+Je(g*1.7)*.012,-d-x.ax*.0095,(-x.ax*.015-d*.8)*(1-.75*Yt(x.roll)/(vt/2))+Je(g*1.3)*.02+x.roll),Tt.updateMatrixWorld();let p=x.dash>0?3:x.boosting?1.9:.8+bt(x.v/400,0,.4),f=1;if(Vm.forEach(y=>y.scale.set(y.r,y.r,nn(y.scale.z,p*4.6*Y(.94,1.06),12,n))),tc.uniforms.k.value=p*f,ua.material.color.setScalar(f?.7+p*.5:.02),pc.intensity=f*13*p,Tt.visible&&qn.part)for(let y=0;y<(x.boosting?4:1);y++)for(let N of Gl.engs)De.set(N[0]+Y(-.4,.4)*N[3],N[1]+Y(-.4,.4)*N[3],N[2]+1.4).applyMatrix4(Tt.matrixWorld),vs(De.x,De.y,De.z,Y(-3,3),Y(-3,3),-x.v*.8,Y(.12,.4),Y(.25,.6),1,3,1.3,.4);let _=x.mode==="menu"&&Pe.aspect>1.2;xd=nn(xd,_&&_s?_s[0]:0,4,n),vd=nn(vd,_&&_s?_s[1]:0,4,n);let M=Pe.aspect<1,b=x.shake*x.shake*.6,P=sn(d,v,1),A=M?19:15.5,R=M?5.6:4.4,C=M?x.mode==="menu"?-14:0:3.5;_n.set(d/P,v/P,-1/P),Pe.position.set(h-_n.x*A+Y(-b,b),m-_n.y*A+R+Y(-b,b),-x.s-_n.z*A),De.set(h+_n.x*90,m+_n.y*90+C,-x.s+_n.z*90),Pe.up.set(0,1,0),Pe.lookAt(De);let E=(M?66:56)+bt((x.v-l)/l,0,1.4)*5;if(Pe.fov=uo?E:nn(Pe.fov,E,5,n),Pe.updateProjectionMatrix(),Pe.updateMatrixWorld(),_&&yM(_n,h,m,n),Fn.set(M?900:2100,M?1750:1250,-4300),Kl.position.copy(Pe.position).add(Fn),zm.uniforms.uC.value.copy(Kl.position),rc.uniforms.st.value=-(1+(x.v/75)**1.7*2.6),rc.uniforms.al.value=.28+bt(x.v/260,0,.8),Ql.intensity*=Yo(-7*n),Yd(!1),Gy(h,m,-x.s-70),sa.visible=x.bub>0||x.ram>0||x.dash>0||x.phase>0,bi.visible=!(x.phase>0)||(g*24|0)%3>0,sa.visible){let y=ic.uniforms.c.value;x.ram>0?y.setRGB(4,1.4,.3):x.dash>0?y.setRGB(3,2.4,.5):x.phase>0?y.setRGB(2.4,.8,5):y.setRGB(.5,1.6,4),ic.uniforms.k.value=.8+Je(g*9)*.2}if(x.waveT+=n,Xi.visible=x.waveT<.7,Xi.visible&&(Xi.position.copy(Tt.position),Xi.scale.setScalar(4+x.waveT*330),Xi.material.uniforms.k.value=1-x.waveT/.7),x.fl*=Yo(-6*n),oa()===3&&(x.zapT-=n,x.zapT<=0)){x.zapT=2.5+wt()*4,x.fl=1;let y=-x.s-350-wt()*300,N=Zt(-y)+(wt()<.5?-1:1)*(80+wt()*160),$=230;for(let V=0;V<40;V++){let se=N+(wt()-.5)*42,K=$-11,he=sn(se-N,11);we.position.set((N+se)/2,($+K)/2,y),we.rotation.set(0,0,Math.atan2(se-N,11)),we.scale.set(1.4,he,1.4),we.updateMatrix(),$o.setMatrixAt(V,we.matrix),N=se,$=K}$o.instanceMatrix.needsUpdate=!0,je("thun",.55)}$o.visible=x.fl>.35,dc.value=x.fl,jh=nn(jh,lc(x.s,30)?1:0,3,n),Hm.intensity=.2+jh*1.5+x.fl*.8;for(let y of Bd){let N=!1;y.r.forEach(($,V)=>{$.s<x.s-(y.big?130:45)&&(t0($,y.big,$.s+Gm+Y(60),y.wreck),y.m.setMatrixAt(V,we.matrix),N=!0)}),N&&(y.m.instanceMatrix.needsUpdate=!0)}for(;x.hzNext<x.s+900;)Sd("h"+x.hzNo++,()=>{let y=jm(x.hzNext),N=y>=6&&Y()<.16+y*.015,$=y<3?0:ht(.75,.12+(y-2)*.1),V=N?6:ht(1+Lt(y/2)+(Y()<.5?1:0),6),se=Y(vt*2);for(let K=0;K<V;K++){let he=Y(vt*2),Be=Y(0,Js-4),Ke=N||Y()<$,J=N?se+Y(-.2,.2):Y(vt*2),oe=Ke?Y(.22,ht(.95,.34+y*.05)):0,ye={on:!0,s:x.hzNext+(N?K*13:Y(-20,20)),tx:jt(he)*Be,ty:Je(he)*Be,dx:jt(J),dy:Je(J),k:oe,r:Y(3,Ke?5.5:6.5),hp:Ke?1:2,near:!1,rx:Y(6),ry:Y(6),w:Y(-1,1)*(Ke?4:1)};if(ye.x=ye.tx,ye.y=ye.ty,lc(ye.s,22))continue;let de=Bn.find(Ne=>!Ne.on);de&&Object.assign(de,ye)}x.hzNext+=N?190:Y(et(52,78-y*3),et(80,140-y*6)),Yt((x.hzNext+130)%260-130)<40&&(x.hzNext+=75)});x.mode==="hangar"&&Bn.forEach(y=>y.on=!1),ha.forEach((y,N)=>{if(y.on&&y.s<x.s-12&&(y.on=!1),!y.on){Jo.setMatrixAt(N,js);return}let $=x.ox-y.x,V=x.oy-y.y,se=sn($,V),K=y.s-x.s;if(!o&&K<45&&K>-6&&se<Pt.mag*2.2){let he=1-Yo(-9*n);y.x+=$*he,y.y+=V*he}!o&&Yt(K)<3+x.v*n&&se<Pt.mag&&(y.on=!1,Gi(y,De),Yn(De,-x.v*.8,8,.6,3,5),s&&(x.cry++,li("cry"),je("cry",.45,1+x.cry%6*.06))),we.position.set(Zt(y.s)+y.x,rn(y.s)+y.y,-y.s),we.rotation.set(0,g*2.4+y.ph,0),we.scale.setScalar(1.15),we.updateMatrix(),Jo.setMatrixAt(N,we.matrix)}),Jo.instanceMatrix.needsUpdate=!0,xc.forEach(y=>{if(y.on&&y.s<x.s-12&&(y.on=!1),y.m.visible=y.on&&y.s<x.s+800,!!y.on&&(Gi(y,y.m.position),y.m.rotation.set(g*1.3,g*1.9,0),!o&&Yt(y.s-x.s)<4+x.v*n&&sn(y.x-x.ox,y.y-x.oy)<6.5&&(y.on=!1,y.m.visible=!1,Yn(Tt.position,-x.v,26,2,3,4),s))){let N=Wm[y.k];x[y.k==="shield"?"bub":y.k]=N[3],er(Ji(),N[0],N[2],1.6),je("pow",.9)}}),Bn.forEach((y,N)=>{if(y.on&&y.k){let $=y.s-x.s,V=y.x,se=y.y;if(y.x=y.tx+y.dx*$*y.k,y.y=y.ty+y.dy*$*y.k,$<420&&$>-15)for(let K=0;K<2;K++){let he=Y();vs(Zt(y.s)+At(y.x,V,he)+y.dx*y.r*.6+Y(-1,1),rn(y.s)+At(y.y,se,he)+y.dy*y.r*.6+Y(-1,1),-y.s+Y(-1.5,1.5),y.dx*6+Y(-3,3),y.dy*6+Y(-3,3),Y(-3,3),Y(.4,1.1),y.r*Y(.7,1.3),1,4.2,1.3,.32)}}if(y.on&&s&&!y.near&&y.s<x.s-3&&(y.near=!0,sn(y.x-x.ox,y.y-x.oy)<y.r+6.5&&x.inv<=0&&li("near",1)),y.on&&y.s<x.s-20&&(y.on=!1),!y.on){Kr.setMatrixAt(N,js);return}if(y.rx+=y.w*n,y.ry+=y.w*.7*n,we.position.set(Zt(y.s)+y.x,rn(y.s)+y.y,-y.s),we.rotation.set(y.rx,y.ry,0),we.scale.setScalar(y.r*bt((x.s+900-y.s)/120,.05,1)),we.updateMatrix(),Kr.setMatrixAt(N,we.matrix),Kr.setColorAt(N,y.k?mM:n0),!r&&!o&&Yt(y.s-x.s)<y.r*.8+2+x.v*n*.5&&sn(y.x-x.ox,y.y-x.oy)<y.r*.85+2.4){if(x.phase>0)return;x.ram>0||x.dash>0?md(y):(y.on=!1,co(we.position,2,-x.v*.6),eo(y.k?26:22))}}),Kr.instanceMatrix.needsUpdate=!0,Kr.instanceColor.needsUpdate=!0;for(let y of mc){if(y.amp&&!y.done){let N=Je((y.s-x.s)*y.mw)*y.amp;y.x=y.bx+jt(y.ma)*N,y.y=y.by+Je(y.ma)*N,Gi(y,y.position)}if(!y.done&&x.s>=y.s){y.done=!0;let N=sn(y.x-x.ox,y.y-x.oy);N<_i-.5?(y.flash=1,s&&(x.passed++,li("ring",1),N<7&&li("center",1),x.en=ht(Pt.tank,x.en+18),x.hp=ht(Pt.hp,x.hp+3),je("ring",.65),Zd())):s&&!o&&(N<_i+7&&(eo(28),Yn(Tt.position,-x.v*.7,30,5,2.4,.7)),x.combo=0,er(Ji(),"\u041C\u0438\u043C\u043E \u043A\u043E\u043B\u044C\u0446\u0430","\u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D",1.4))}y.s<x.s-60&&e0(y),y.flash=et(0,y.flash-n*1.3),y.l.material.color.setScalar(1+y.flash*4)}if(!o){x.spawnT-=n;let y=x.mode==="hangar"?0:r?3:ht(x.sector,6);x.spawnT<=0&&!x.boss&&(x.sector>1||x.passed>0||r)&&$n.filter(N=>N.on).length<y&&(fd(),x.spawnT=r?1.5:et(1.4,4.5-x.sector*.4))}for(let y of $n)if(y.on){if(y.life+=n,y.life>22&&(y.want+=130*n),y.s=nn(y.s,x.s+y.want,1.1,n)+x.v*n*1,y.s=ht(y.s,x.s+900),y.life>22&&y.s>x.s+700){y.on=y.m.visible=!1;continue}let N=y.x,$=y.y;y.x=y.bx+Je(y.life*y.w+y.ph)*y.ax,y.y=y.by+Je(y.life*y.w*1.37+y.ph)*y.ay;let V=(y.x-N)/n,se=(y.y-$)/n;if(y.life<=n*1.5)continue;Gi(y,y.m.position),y.m.rotation.set(bt(se*.02,-.5,.5),bt(-V*.02,-.6,.6),bt(-V*.05,-1.1,1.1)),y.cd-=n,y.cd<=0&&y.life<22&&y.s<x.s+300&&(y.cd=Y(1.8,3.6)/(1+x.sector*.08),qo(y.m.position,y.s,0),y.ace&&qo(y.m.position,y.s,5)),x.mode==="play"&&y.s<x.s+6&&sn(y.x-x.ox,y.y-x.oy)<6&&(pd(y),eo(30))}if(x.boss){let y=x.boss,N=y.hp<y.max*.4?.7:1;y.life+=n,y.s=nn(y.s,x.s+125,.8,n)+x.v*n,y.x=Je(y.life*.33)*24,y.y=10+Je(y.life*.47)*12,y.type===2&&(y.x*=.5,y.y=Je(y.life*.5)*8),Gi(y,Wi.position),Wi.rotation.set(.1,jt(y.life*.33)*-.14,jt(y.life*.33)*-.1),y.cd-=n;let $=y.s<x.s+320;if(y.type===0&&y.cd<=0&&$){y.n++;for(let[V,se]of[[-12,0],[12,0],[0,8]])De.copy(Wi.position),De.x+=V,De.y+=se,qo(De,y.s,y.n%3?7:0);y.cd=(y.n%4?.75:2.4)*N}if(y.type===1&&y.cd<=0&&$){y.n++;for(let V of[-16,16])De.copy(Wi.position),De.x+=V,qo(De,y.s,3);if(y.cd=1.5*N,y.n%3===1&&$n.filter(V=>V.on).length<4){let V=fd();V&&(V.s=y.s-8,V.bx=y.x,V.by=y.y,V.want=Y(80,120),je("boost",.35,1.5))}}if(y.type===2){let V=y.life%7;if(y.open=V>2.6,rr[2].sp.rotation.z+=n*(y.open?.5:2.2),Wl.scale.setScalar(nn(Wl.scale.x,y.open?1:.55,8,n)),Wl.material.color.setRGB(...y.open?[7,2,5]:[.25,.25,.35]),y.cd<=0&&$){y.n++;let se=y.n%2;for(let K=0;K<(se?6:1);K++){let he=K/6*vt*2+y.n*.4;De.copy(Wi.position),De.x+=jt(he)*17,De.y+=Je(he)*17,qo(De,y.s,0,se?jt(he)*11:0,se?Je(he)*11:0)}y.cd=(y.open?1.3:.8)*N}F("bossN").textContent=le(y.open?"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E":"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u043E")}F("bossI").style.transform=`scaleX(${et(0,y.hp/y.max)})`}let S=null,D=1e9,H=[...$n.filter(y=>y.on&&y.life>.3&&y.s<x.s+420)];x.boss&&x.boss.s<x.s+420&&(x.boss.type!==2||x.boss.open)&&H.push(x.boss);let U=(y,N)=>{if(Gi(y,De).project(Pe),De.z>1)return;let $=sn(De.x*ht(Pe.aspect,1),De.y-.12)+N-(y===x.target?.12:0);$<D&&Yt(De.x)<1&&Yt(De.y)<1&&(D=$,S=y)};if(H.forEach(y=>U(y,0)),S||Bn.forEach(y=>{y.on&&y.s>x.s+25&&y.s<x.s+330&&U(y,sn(y.x-x.ox,y.y-x.oy)*.02)}),S!==x.target&&(x.target=S,x.lockT=0),S){let y=x.lockT;x.lockT=ht(1,x.lockT+n*2.4),y<1&&x.lockT>=1&&S.life&&je("lock",.3)}if(fM(n,s,o),pM(n,e),x.cd-=n,x.shotT+=n,x.heat=et(0,x.heat-(x.hot?20*(1+(x.daily?0:ne.up.cool)*.08):x.shotT>.25?46:20)*n),x.hot&&x.heat<=20&&(x.hot=!1,je("cool",.8)),zt.fire&&x.cd<=0&&Tt.visible&&!x.hot){x.shotT=0,!x.triple&&!x.hur&&(x.heat+=Pt.heat),x.heat>=100&&(x.heat=100,x.hot=!0,s&&(nr("\u041F\u0443\u0448\u043A\u0438 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u043B\u0438\u0441\u044C","",!0),je("hot",1),navigator.vibrate&&navigator.vibrate(40))),x.cd=x.hur>0?.065:.13;let y=Gl.guns[x.gi=(x.gi+1)%Gl.guns.length];De.set(...y).applyMatrix4(Tt.matrixWorld);let N=x.target,$=430;if(N&&x.lockT>=1?i0(N):Fn.set(d*($+x.v)+x.vx*.6,v*($+x.v)+x.vy*.6,-($+x.v)).add(_n.set(x.ox*-.1,6,0)),cc(no,De,Fn,1.3),x.triple>0)for(let V of[-1,1])_n.copy(De),_n.x+=V*2.4,_n.y+=.9,cc(no,_n,Fn,1.3);Yn(De,-x.v,2),vs(De.x,De.y,De.z,0,0,-x.v,.07,2.6,1,1.2,3.4,5),je("las"+(wt()*3|0),.42,.94+wt()*.1,De.x<h?-.2:.2)}let W=0;no.forEach((y,N)=>{if(y.on){if(y.t){let K=y.t,he=-y.p.z;if(K.on||K===x.boss){let Be=K.s-he;if(Be>6){let Ke=Be/330,J=Bn.includes(K)?K.s:K.s+x.v*Ke;Fn.set(Zt(J)+K.x,rn(J)+K.y,-J).sub(y.p).divideScalar(et(Ke,.06)),y.v.lerp(Fn,1-Yo(-7*n))}}for(let Be=0;Be<3;Be++){let Ke=Y();vs(y.p.x-y.v.x*n*Ke,y.p.y-y.v.y*n*Ke,y.p.z-y.v.z*n*Ke,Y(-1,1),Y(-1,1),-x.v*.9,Y(.2,.5),Y(.7,1.3),1,3.4,1.5,.5)}}y.p.addScaledVector(y.v,n),y.life-=n,y.life<=0&&(y.on=!1);let $=-y.p.z,V=4+430*n*.55,se=(K,he)=>Yt(K.s-$)<V+he*.4&&sn(Zt(K.s)+K.x-y.p.x,rn(K.s)+K.y-y.p.y)<he;for(let K of $n)y.on&&K.on&&se(K,K.r)&&(y.on=!1,K.hp-=Pt.dmg*y.dmg,Yn(y.p,-x.v,16,5,2.4,.8),y.t&&co(y.p,1.5,-x.v),K.hp<=0?pd(K):je("tick",.6));if(y.on&&x.boss&&Yt(x.boss.s-$)<26&&sn(x.boss.x+Zt($)-y.p.x,x.boss.y+rn($)-y.p.y)<14){y.on=!1;let K=x.boss.type!==2||x.boss.open;K&&(x.boss.hp-=Pt.dmg*y.dmg),Yn(y.p,-x.v,K?12:4),je("tick",.6,K?.8:1.6),x.boss.hp<=0&&o0()}if(y.on){for(let K of Bn)if(K.on&&se(K,K.r+1.2)){y.on=!1,Yn(y.p,0,8,3,2,1),(K.hp-=Pt.dmg*y.dmg)<=0&&md(K);break}}}y.on&&y.t&&W<24?(ed(qh,y,W++),Yh.setMatrixAt(N,js)):ed(Yh,y,N)}),Yh.instanceMatrix.needsUpdate=!0,qh.count=W,qh.instanceMatrix.needsUpdate=!0,da.forEach((y,N)=>{y.on&&(y.p.addScaledVector(y.v,n),y.life-=n,y.life<=0||-y.p.z<x.s-25?y.on=!1:Yt(-y.p.z-x.s)<3+130*n&&sn(y.p.x-h,y.p.y-m)<3.6&&(y.on=!1,r||(Yn(Tt.position,-x.v,20,5,1,.5),eo(12)))),ed(pm,y,N)}),pm.instanceMatrix.needsUpdate=!0,o&&(x.deadT-=n,x.deadT<=0&&f0()),$i&&($i.gain.setTargetAtTime(s?.2+(x.boosting||x.dash>0?.28:0):0,mt.currentTime,.12),ms.playbackRate.setTargetAtTime(.62+x.v/230,mt.currentTime,.15)),vc()}var r0=new L(0,0,1);function ed(n,e,t){if(!e.on){n.setMatrixAt(t,js);return}we.position.copy(e.p),De.copy(e.v),De.z+=x.v,we.quaternion.setFromUnitVectors(r0,De.normalize()),we.scale.setScalar(1),we.updateMatrix(),n.setMatrixAt(t,we.matrix)}function qo(n,e,t,i=0,s=0){let r=et(.4,(e-x.s)/125),o=x.s+x.v*r;Fn.set(Zt(o)+x.ox+x.vx*.25+i+Y(-t,t)-n.x,rn(o)+x.oy+x.vy*.25+s+Y(-t,t)-n.y,-o-n.z).divideScalar(r),cc(da,n,Fn,r+.4),e<x.s+260&&je("foe",...qd(n,.4))}var bM={2:"\u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438",3:"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u043B\u0435\u0442\u044F\u0442 \u043D\u0430\u043F\u0435\u0440\u0435\u0440\u0435\u0437",4:"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435, \u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0430\u0441\u044B",5:"\u043A\u043E\u043B\u044C\u0446\u0430 \u0442\u0435\u043F\u0435\u0440\u044C \u0434\u0432\u0438\u0433\u0430\u044E\u0442\u0441\u044F",6:"\u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442\u0441\u044F \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u044B\u0435 \u0434\u043E\u0436\u0434\u0438",7:"\u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B \u0433\u0443\u0449\u0435, \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u0431\u044B\u0441\u0442\u0440\u0435\u0435",8:"\u0430\u0441\u043E\u0432 \u0432\u0441\u0451 \u0431\u043E\u043B\u044C\u0448\u0435",9:"\u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436",10:"\u0442\u0443\u043C\u0430\u043D \u0438 \u043C\u043E\u043B\u043D\u0438\u0438"};function Zd(){if(x.passed<ho){F("c0").textContent=Ji();return}if(x.boss)return;if(x.sector%3===0&&!x.bossDone){let e=45+x.sector*8,t=(x.sector/3-1)%3,i=rr[t];Ss.forEach(s=>{s.s0>x.s+200&&(s.on=!1)}),x.boss={type:t,n:0,s:x.s+900,x:0,y:0,hp:e,max:e,r:14,life:0,cd:3},Wi=i.m,Wi.visible=!0,F("boss").hidden=!1,F("bossN").textContent=le(i.name),er(Ji(),i.name,i.tip,3),je("boss_in",1);return}if(li("sector"),x.sector++,x.sector>ne.ms){ne.ms=x.sector,Ki();let e=Vt.find(t=>t.need===x.sector);e&&!ne.own.includes(e.id)&&(nr("\u0414\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C",e.name),je("buy",.8))}x.passed=0,x.bossDone=!1,x.hp=ht(Pt.hp,x.hp+25);let n=(x.sector-1)%3===0;er(Ji(),n?hc[oa()].name:le("\u0421\u0435\u043A\u0442\u043E\u0440 {0}",x.sector),bM[x.sector]||"\u0432\u0441\u0451 \u0441\u0440\u0430\u0437\u0443 \u0438 \u0435\u0449\u0451 \u0431\u044B\u0441\u0442\u0440\u0435\u0435",3.4),je("sector",.8)}function o0(){for(let n=0;n<6;n++)De.copy(Wi.position),De.x+=Y(-14,14),De.y+=Y(-5,8),De.z+=Y(-22,22),co(De.clone(),9,-x.v*.9,1);x.stop=1.1,x.boss=null,Wi.visible=!1,F("boss").hidden=!0,x.bossDone=!0,x.shake=1,je("exb",1),li("boss",4),x.cry+=30,nr("\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B","+30"),Zd()}var Ks=null,a0=".mi,.cta,.card,.chip";function $d(n,e){Ks!==n&&(Ks&&Ks.classList.remove("on"),Ks=n,n&&(n.classList.add("on"),e||(n.focus({preventScroll:!1,focusVisible:!n.matches(a0)}),je("ui",.3,1.35))))}function _d(n){let e=c0.find(r=>!F(r).hidden);if(!e)return;let t=[...F(e).querySelectorAll("button,input")].filter(r=>!r.disabled&&r.offsetParent);e==="menu"&&t.push(...t.splice(0,t.findIndex(r=>r.id==="play")));let i=t.includes(document.activeElement)?document.activeElement:Ks,s=t.indexOf(i);$d(t[s<0?0:(s+n+t.length)%t.length])}var l0=()=>{let n=document.activeElement;(n&&n.tagName==="BUTTON"&&n.offsetParent?n:Ks)?.click()};addEventListener("pointerover",n=>{let e=n.target.closest?.("button:is("+a0+")");e&&n.pointerType==="mouse"&&e!==Ks&&$d(e)});addEventListener("keydown",n=>{if(!F("load").hidden||x.mode==="play"||x.mode==="dead"||n.target.tagName==="INPUT")return;let e={ArrowDown:1,KeyS:1,ArrowUp:-1,KeyW:-1,...x.mode==="menu"&&{ArrowRight:1,KeyD:1,ArrowLeft:-1,KeyA:-1}}[n.code];e?(n.preventDefault(),_d(e)):(n.code==="Enter"||n.code==="Space")&&document.activeElement.tagName!=="BUTTON"&&!n.repeat&&(n.preventDefault(),l0())});var Tm=0;function SM(){let n=navigator.getGamepads&&[...navigator.getGamepads()].find(r=>r&&r.connected);if(!n)return;let e=r=>n.buttons[r]?.pressed,t=n.axes[1]||0,i=n.axes[0]||0,s=e(13)||t>.6?1:e(12)||t<-.6?2:e(15)||i>.6?3:e(14)||i<-.6?4:e(0)?5:e(1)?6:e(9)?7:0;if(s!==Tm&&(Tm=s,!!s)){if(!F("load").hidden){qi&&qi();return}s<3?_d(s===1?1:-1):s<5?x.mode==="hangar"?ca(s===3?1:-1):_d(s===3?1:-1):s===5?l0():(s===7&&(gd=!0),va())}}var c0=["menu","pause","over","sett","hangar","recs"],ui=(n,e)=>{c0.forEach(t=>F(t).hidden=t!==n),F("hud").hidden=!e,$d(n&&F(n).querySelector(".mi,.cta"),!0)};function Jd(n){F("sc").hidden=F("sp").querySelectorAll(".lab,.bar").hidden=!n,document.querySelectorAll("#sp .lab,#sp .bar").forEach(e=>e.hidden=!n),document.body.classList.toggle("pc",!(Qt||aa)),document.querySelectorAll(".touch").forEach(e=>e.hidden=!n||!(Qt||aa))}var aa=!1;addEventListener("touchstart",()=>{aa||(aa=!0,x.mode==="play"&&Jd(!0))},{passive:!0});function ma(n){mo(),x.daily=n===!0?fa():"",_c(),x.goals=gM(),F("specN").textContent=le(Si().sp[0]),x.mode="play",x.bossDone=!1,ui("",!0),Jd(!0),F("boss").hidden=!0,Ms.fire=Ms.boost=Ms.edge=!1,fo=0,er(Ji(),x.daily?"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F":"\u041F\u043E\u0435\u0445\u0430\u043B\u0438",x.daily?"\u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435":le("\u043F\u0440\u043E\u043B\u0435\u0442\u0438 {0} \u043A\u043E\u043B\u0435\u0446 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0430\u0445\u0430",ho)),ws.style.cursor="none"}function u0(){F("best").textContent=le("\u041B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B, \u0441\u0431\u0438\u0432\u0430\u0439 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0441\u0442\u0430\u0432\u044C \u0440\u0435\u043A\u043E\u0440\u0434\u044B."),F("crM").textContent=It(ne.cr),F("playI").textContent=le(Si().name)+" \xB7 "+le(Si().sp[0]),F("dayI").textContent=tr()?It(tr()):le("+50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432"),h0();let n=Vt.find(i=>!ne.own.includes(i.id));F("hangI").textContent=le("{0} \u0438\u0437 {1}",ne.own.length,Vt.length),F("hangT").textContent=n?le("\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439: {0}",le(n.name)):le("\u0412\u0441\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B"),F("hangP").style.transform=`scaleX(${n?(ht(1,ne.cr/n.price)+ht(1,ne.ms/n.need))/2:1})`;let e=uc.find(i=>On<i[0]),t=(Ed(On)||[0])[0];F("recI").textContent=On?It(On):"",F("recT0").textContent=e?le("\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0438 \xAB{0}\xBB: {1}.",le(e[1]),It(e[0]-On)):le("\u0412\u0441\u0435 \u043C\u0435\u0434\u0430\u043B\u0438 \u0441\u043E\u0431\u0440\u0430\u043D\u044B"),F("recPg").style.transform=`scaleX(${e?(On-t)/(e[0]-t):1})`}function h0(){let n=86400-Lt(Date.now()/1e3)%86400,e=t=>String(t).padStart(2,"0");F("dayP").style.transform=`scaleX(${1-n/86400})`,F("dayT").textContent=le("\u041D\u043E\u0432\u0430\u044F \u0442\u0440\u0430\u0441\u0441\u0430 \u0447\u0435\u0440\u0435\u0437 {0}",`${e(Lt(n/3600))}:${e(Lt(n/60)%60)}:${e(n%60)}`)}setInterval(()=>{F("menu").hidden||h0()},1e3);addEventListener("pointermove",n=>{n.pointerType==="mouse"&&!F("menu").hidden&&(F("menu").style.setProperty("--mx",(n.clientX/innerWidth*2-1).toFixed(3)),F("menu").style.setProperty("--my",(n.clientY/innerHeight*2-1).toFixed(3)))});function ga(){x.daily="",_c(),x.goals=[],x.mode="menu",ui("menu",!1),u0(),ws.style.cursor=""}function yc(){x.mode==="play"&&(x.mode="pause",ui("pause",!1),ws.style.cursor="",$i&&$i.gain.setTargetAtTime(0,mt.currentTime,.05),vc())}function d0(){x.mode="play",ui("",!0),Jd(!0),ws.style.cursor="none",ql=0}function Qs(n,e){n.replaceChildren(...e.map(t=>{let i=document.createElement("div");return t.forEach(s=>{let r=document.createElement("span");r.textContent=ao(s),i.append(r)}),i}))}function f0(){x.mode="over";let n=x.daily,e=x.score,t=n?tr():On,i=e>t;ne.lastD=Date.now();let s=0,r=0;n?(ne.day.d!==n&&(ne.day={d:n,p:0,n:0},s=50),ne.day.n++,e>ne.day.p&&(ne.day.p=e,ne.day.s=x.sector),ne.riv=ne.riv.filter(c=>!c.d||c.d===n)):(i&&(On=e,sd()),e>0&&(ne.top.push({p:e,s:x.sector,k:Si().name,d:ne.lastD}),ne.top.sort((c,u)=>u.p-c.p),ne.top=ne.top.slice(0,10)),r=ne.top.findIndex(c=>c.d===ne.lastD)+1),x.cry+=s,ne.cr+=x.cry,Ki(),Qo={d:n||0,p:e,s:x.sector},EM(Qo);let o=Ed(e),a=uc.find(c=>e<c[0]),l=ne.riv.filter(c=>c.d===(n||0)&&c.p>=e).sort((c,u)=>c.p-u.p)[0];F("ovT").textContent=i?le(n?"\u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F!":"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!"):n?le("\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F"):r?le("{0}-\u0435 \u043C\u0435\u0441\u0442\u043E \u0432 \u0442\u0432\u043E\u0451\u043C \u0442\u043E\u043F\u0435",r):le("\u041A\u043E\u0440\u0430\u0431\u043B\u044C \u0441\u0431\u0438\u0442"),F("ovS").textContent=It(e),F("ovP").textContent=(i?t?le("\u041B\u0443\u0447\u0448\u0435 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E \u043D\u0430 {0}.",It(e-t)):le("\u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442."):le("\u0414\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u043B\u043E {0}.",It(t-e+1)))+(l?le(" \u0412\u043F\u0435\u0440\u0435\u0434\u0438 {0}: {1}.",l.n,It(l.p)):"")+(s?le(" \u0417\u0430 \u043F\u0435\u0440\u0432\u043E\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0441\u0435\u0433\u043E\u0434\u043D\u044F +50 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432."):""),F("ovM2").textContent=(o?le("\u041C\u0435\u0434\u0430\u043B\u044C: {0}. ",le(o[1])):"")+(a?le("\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0438 \xAB{0}\xBB: {1}.",le(a[1]),It(a[0]-e)):""),F("ovM2").style.color=o?o[2]:"",Qs(F("ovR"),[...Object.keys(ta).filter(c=>x.tally[c]).map(c=>[ta[c][0],"\xD7 "+x.tally[c].n,It(x.tally[c].p)])]),F("ovC").textContent=le("\u0421\u0435\u043A\u0442\u043E\u0440 {0}. \u041B\u0443\u0447\u0448\u0438\u0439 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \xD7{1}. \u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432: +{2}, \u0432\u0441\u0435\u0433\u043E {3}.",x.sector,x.maxM,x.cry,It(ne.cr)),ui("over",!1),ws.style.cursor=""}var Qo=null,p0=n=>{let e=7;for(let t of n)e=Math.imul(e,31)+t.charCodeAt(0)|0;return(e>>>0).toString(36)};function m0(n){let e=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([n.d,n.p,n.s,(ne.name||le("\u041F\u0438\u043B\u043E\u0442")).slice(0,16)])))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");return"KOLCA."+e+"."+p0(e)}function g0(n){try{let e=n.match(/KOLCA\.([\w-]+)\.(\w+)/);if(!e||p0(e[1])!==e[2])return null;let[t,i,s,r]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(e[1].replace(/-/g,"+").replace(/_/g,"/")),o=>o.charCodeAt(0))));return i>0&&i<1e9&&typeof r=="string"&&(t===0||/^\d{4}-\d\d-\d\d$/.test(t))?{d:t,p:Lt(i),s:+s||1,n:r.slice(0,16)||le("\u041F\u0438\u043B\u043E\u0442")}:null}catch{return null}}async function x0(n,e){let t=F("codeOut"),i=m0(n);t.value=i,t.hidden=!1;let s=!1;try{await navigator.clipboard.writeText(i),s=!0}catch{t.focus(),t.select();try{s=document.execCommand("copy")}catch{}}e.textContent=le(s?"\u041A\u043E\u0434 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D. \u041E\u0442\u043F\u0440\u0430\u0432\u044C \u0435\u0433\u043E \u0434\u0440\u0443\u0433\u0443.":"\u0412\u044B\u0434\u0435\u043B\u0438 \u043A\u043E\u0434 \u0438 \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0435\u0433\u043E.")}var la=(window.RECORDS_URL||"").replace(/\/$/,"");function EM(n){la&&n.p>0&&ne.name&&fetch(la+"/score",{method:"POST",body:JSON.stringify({id:ne.id,n:ne.name,d:n.d||"all",p:n.p,s:n.s})}).catch(()=>{})}async function wM(n,e){Qs(e,[["\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u2026"]]);try{let t=await(await fetch(la+"/top?d="+(n||"all"))).json();Qs(e,t.length?t.map((i,s)=>[s+1+". "+i.n,le("\u0441\u0435\u043A\u0442\u043E\u0440 {0}",i.s),It(i.p)]):[["\u041F\u043E\u043A\u0430 \u043D\u0438\u043A\u043E\u0433\u043E. \u0411\u0443\u0434\u044C \u043F\u0435\u0440\u0432\u044B\u043C."]])}catch{Qs(e,[["\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C."]])}}var ce={scene:null,yaw:-.75,vy:.12,drop:0,idle:0,tab:0,pv:null},td=(...n)=>new L(...n);function TM(){let n=ce.scene=new us,[e,t]=rm(),i=new Ce(e,fc(Pd,.06,.7,{roughness:.62,metalness:.35},.38));n.add(i,new Ce(t,Cn())),i.receiveShadow=i.castShadow=!0;let s=new us;s.add(new Ce(new vn(44,15,50),new dn({color:2369324,side:hn})));for(let g of[-11,0,11])for(let p of[-12,0,12]){let f=new Ce(new vn(6,.2,2),new dn({color:new _e(7,6.2,5)}));f.position.set(g,7,p),s.add(f)}{let g=new Ce(new vn(26,11,.2),new dn({color:new _e(.9,1.1,1.5)}));g.position.z=-24,s.add(g)}let r=new Bs(Sn);n.environment=r.fromScene(s,.03).texture,n.environmentIntensity=.75;let o=new Ce(po.geometry,Ud);o.frustumCulled=!1,o.renderOrder=-10;let a=new Wt;a.add(Bm.clone(),Nd.clone()),a.position.set(1e3,900,-5200),n.add(o,a),ce.sky=o;for(let g=0;g<2;g++){let[p,f]=Vh(0),_=new Wt;_.add(new Ce(p,new vi({vertexColors:!0,roughness:.8,emissive:2765888,emissiveIntensity:.7})),new Ce(f,Cn())),_.scale.setScalar(g?34:60),_.position.set(g?60:-70,g?46:22,g?-300:-240),_.rotation.y=g?1.1:-1.9,n.add(_)}let l=new Al(16770756,950,60,.75,.6,1.8);l.position.set(9,14,10),l.target.position.set(0,2,0),ir&&(l.castShadow=!0,l.shadow.mapSize.set(ia,ia),l.shadow.bias=-4e-4,l.shadow.normalBias=.07,l.shadow.camera.near=4,l.shadow.camera.far=45);let c=new Xr(8830207,2.6);c.position.set(-6,9,-22),n.add(l,l.target,c,new zo(13621478,3812384,.5));for(let[g,p,f,_,M]of[[-15,9,6,16756848,260],[15,9,-10,16756848,220],[0,4,16,12375295,130]]){let b=new Hs(_,M,40,1.8);b.position.set(g,p,f),n.add(b)}let u=ce.turn=new Wt;u.position.y=2.62,ce.h=new Ce(bi.geometry,bs),ce.g=new Ce(bi.geometry,Cn()),ce.w=new Ce(bi.geometry,ec),ce.w.renderOrder=3,ce.g.material.color.setScalar(.4),ce.h.castShadow=ce.h.receiveShadow=!0,u.add(ce.h,ce.g,ce.w),n.add(u);let h=new vi({vertexColors:!0,roughness:.82,metalness:0}),m=new vi({vertexColors:!0,roughness:.55,metalness:0}),d=new vi({vertexColors:!0,roughness:.08,metalness:.8,envMapIntensity:2.5}),v=(g,p,f,_,M)=>{let b=Zp(g),P=new Wt,A=new Ce(b.head,m),R=new Ce(b.body,h);return R.castShadow=R.receiveShadow=A.castShadow=A.receiveShadow=!0,A.position.set(...b.neck),A.rotation.x=-b.lean,P.add(R,A),b.extra&&P.add(new Ce(b.extra,g.pose==="helmet"?d:Cn())),P.position.set(p,f,_),P.rotation.y=M,P.scale.setScalar(1.3),n.add(P),{m:P,h:A,y:f,tilt:A.rotation.x,look:g.look||.5}};ce.men=[v({pose:"helmet",suit:12866847,trim:2303532,skin:14263166,hair:3810839,eye:4156282,boot:1841948,beard:0,vest:1,seed:3},5.3,.56,7.2,vt-.5),v({pose:"tablet",suit:3100523,trim:14714410,skin:15120278,hair:8016432,eye:4877114,boot:3812126,hat:"cap",hatc:14714410,ears:0,vest:1,seed:8},11,0,-2.2,vt+1.1),v({pose:"kneel",suit:5001544,trim:14201372,skin:11565653,hair:1380623,eye:2890768,boot:2761504,hat:"hard",hatc:15251484,gog:1,beard:.5,vest:1,seed:5,look:.06},3.75,.56,3.2,.95),v({pose:"hips",suit:4609114,trim:14278112,skin:9067068,hair:1051658,eye:2364940,boot:2499103,hat:"hard",hatc:15790056,ears:12728854,vest:1,seed:12},12.6,0,6.4,vt+.75)],ce.arc=new Hs(10473727,0,9,1.6);{let g=ce.men[2].m;g.updateMatrixWorld(),ce.tip=td(.01,.86,-.745).applyMatrix4(g.matrixWorld)}ce.arc.position.copy(ce.tip),n.add(ce.arc);{let p=new ft;p.setAttribute("position",new Ft(new Float32Array(180),3)),ce.sp=new zr(p,new Oo({size:.05,color:new _e(9,4.6,1.6),transparent:!0,blending:Gn,depthWrite:!1})),ce.sp.frustumCulled=!1,ce.sv=Array.from({length:60},()=>({l:0,p:td(0,-9,0),v:td(0,0,0)})),n.add(ce.sp)}ce.side=[-1,1].map(g=>{let p=new Wt;return p.add(new Ce(bi.geometry,bs),new Ce(bi.geometry,Cn()),new Ce(bi.geometry,ec)),p.children[0].castShadow=p.children[0].receiveShadow=!0,p.children[1].material.color.setScalar(.35),p.position.set(g*15.2,1.7,-14.5),p.rotation.y=g*-.55+vt,p.scale.setScalar(.72),n.add(p),p})}var AM=new qt({transparent:!0,depthWrite:!1,blending:Gn,uniforms:{t:ln.time},vertexShader:"varying vec3 n,v,w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 m=viewMatrix*q;n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 n,v,w;uniform float t;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float s=.55+.45*sin(w.y*46.-t*5.),b=smoothstep(.93,1.,sin(w.y*1.6-t*1.7));gl_FragColor=vec4(vec3(.1,.5,1.)*(pow(f,2.)*1.2+.02)*s*(.92+.08*sin(t*37.))+vec3(.25,.7,1.)*b*.1,1.);}"}),Am=(n,e,t,i)=>{n.material=i?bs:AM,n.castShadow=i,e.visible=t.visible=i};function RM(){Am(ce.h,ce.g,ce.w,ne.own.includes(Vt[Jn].id)),ce.side.forEach((t,i)=>Am(...t.children,ne.own.includes(Vt[(Jn+(i?1:Vt.length-1))%Vt.length].id)));let n=Vt[Jn],e=cd(n,ce.pv??(ne.paint[n.id]||0));ce.h.geometry=e.hull,ce.g.geometry=e.glow,ce.w.geometry=e.glass,ce.side.forEach((t,i)=>{let s=cd(Vt[(Jn+(i?1:Vt.length-1))%Vt.length]);t.children[0].geometry=s.hull,t.children[1].geometry=s.glow,t.children[2].geometry=s.glass})}function CM(n){ln.time.value+=n;let e=ln.time.value,t=Pe.aspect<1;ce.idle+=n,ce.drag||(ce.yaw+=ce.vy*n,ce.vy=nn(ce.vy,ce.idle>2.5?.22:0,1.6,n)),ce.drop=nn(ce.drop,0,5,n),ce.turn.rotation.y=ce.yaw+vt+ce.drop*.25,ce.turn.position.y=2.62+ce.drop,ce.men.forEach((i,s)=>{let r=Je(e*1.5+s*1.7);i.m.position.y=i.y,i.m.scale.set(1.3+r*.003,1.3+r*.002,1.3+r*.006),i.h.rotation.y=nn(i.h.rotation.y,Je(e*.31+s*2.1)>.1?Je(e*.43+s*5)*i.look:0,2.2,n),i.h.rotation.x=i.tilt+Je(e*.7+s)*.04+(s===1?-.28:0)});{let i=Je(e*.9)>-.2;ce.arc.intensity=i?6*(.5+wt()*.9):0,ce.men[2].m.children[2].visible=i&&wt()>.15;let s=ce.sp.geometry.attributes.position,r=i?2:0;ce.sv.forEach((o,a)=>{o.l-=n,o.l<=0&&r-- >0&&(o.l=.25+wt()*.5,o.p.copy(ce.tip),o.v.set((wt()-.5)*2.4,wt()*2.2,(wt()-.5)*2.4)),o.l>0?(o.v.y-=9*n,o.p.addScaledVector(o.v,n),o.p.y<.6&&o.v.y<0&&(o.v.y*=-.4,o.p.y=.6),s.setXYZ(a,o.p.x,o.p.y,o.p.z)):s.setXYZ(a,0,-50,0)}),s.needsUpdate=!0}Pe.position.set(t?0:1.5+Je(e*.17)*.8,t?8.6:6.6+Je(e*.23)*.3,t?21.5:18.5),Pe.up.set(0,1,0),De.set(t?0:-4.6,t?-1.6:3,0),Pe.lookAt(De),Pe.fov=t?62:50,window.__cam&&window.__cam(Pe,ce),Pe.updateProjectionMatrix(),Pe.updateMatrixWorld(),ce.sky.position.copy(Pe.position),dc.value=0,vc(),$i&&$i.gain.setTargetAtTime(0,mt.currentTime,.1)}{let n=0,e=F("hangar");e.addEventListener("pointerdown",t=>{t.target.closest("button,.bot")||(ce.drag=!0,n=t.clientX,e.setPointerCapture(t.pointerId))}),e.addEventListener("pointermove",t=>{if(!ce.drag)return;let i=(t.clientX-n)*.009;n=t.clientX,ce.yaw+=i,ce.vy=i*30,ce.idle=0});for(let t of["pointerup","pointercancel"])e.addEventListener(t,()=>{ce.drag=!1,ce.idle=0})}var Jn=0;function v0(){mo(),x.daily="",_c(),ce.scene||TM(),x.mode="hangar";for(let n of Td)ci[n].value.set(...hc[0][n]);Jn=et(0,Vt.findIndex(n=>n.id===ne.ship)),ce.pv=null,ce.drop=3,uo=!0,ui("hangar",!1),Es(),ws.style.cursor="",vc()}function Es(){let n=Vt[Jn],e=ne.own.includes(n.id),t=ne.ship===n.id,i=(m,d,v)=>{let g=document.createElement(m);return d!==void 0&&(g.textContent=ao(d)),v&&(g.className=v),g};RM(),F("crH").textContent=It(ne.cr),F("hN").textContent=le(n.name),F("hC").textContent=le("{0} \u0438\u0437 {1}",Jn+1,Vt.length),F("hA").textContent=le(n.about),F("hSp").textContent=le(n.sp[0])+": "+le(n.sp[1]),["gt0","gt1","gt2"].forEach((m,d)=>F(m).setAttribute("aria-pressed",ce.tab===d)),F("gp0").hidden=ce.tab!==0,F("ups").hidden=ce.tab!==1,F("gp2").hidden=ce.tab!==2,F("hS").replaceChildren(...[["\u0429\u0438\u0442",n.hp/180],["\u0423\u0440\u043E\u043D",n.dmg/1.9],["\u041C\u0430\u043D\u0451\u0432\u0440",n.turn/1.45],["\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C",(n.v-.7)/.5],["\u0424\u043E\u0440\u0441\u0430\u0436",n.en/1.6],["\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0435 \u043F\u0443\u0448\u043A\u0438",.8/n.heat]].map(([m,d])=>{let v=i("div"),g=i("div",void 0,"bar"),p=i("i");return p.style.width=d*100+"%",g.append(p),v.append(i("span",m),g),v}));let s=F("hB"),r=Um(n),o=ne.cr>=n.price;s.textContent=t?le("\u0412\u044B\u0431\u0440\u0430\u043D"):e?le("\u0412\u044B\u0431\u0440\u0430\u0442\u044C"):le("\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 {0}",It(n.price)),s.disabled=t||!e&&!(r&&o),F("hGo").disabled=!e,F("hGo").textContent=le(e?"\u041B\u0435\u0442\u0435\u0442\u044C":"\u0417\u0430\u043A\u0440\u044B\u0442"),F("hL2").hidden=e,e||F("hL2").replaceChildren(...[[r,zy[n.need],le("\u0441\u0435\u043A\u0442\u043E\u0440 {0} \u0438\u0437 {1}",ht(ne.ms,n.need),n.need)],[o,"\u041D\u0430\u043A\u043E\u043F\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B",le("{0} \u0438\u0437 {1}",It(ht(ne.cr,n.price)),It(n.price))]].map(([m,d,v])=>{let g=i("div",void 0,m?"ok":"");return g.append(i("b",m?"\u2713":"\u2022"),i("span",d),i("em",v)),g})),F("hN").classList.toggle("lk",!e),F("ups").replaceChildren(...By.map(([m,d,v])=>{let g=ne.up[m],p=i("button",void 0,"opt up"),f=i("span",d),_=i("i",void 0,"pips");p.id="u-"+m;for(let M=0;M<Nl;M++)_.append(i("u",void 0,M<g?"on":""));return f.append(i("small",v),_),p.append(f,i("em",g>=Nl?"\u041C\u0430\u043A\u0441.":Wh(g))),p.disabled=g>=Nl||ne.cr<Wh(g),p.onclick=()=>{let M=Wh(ne.up[m]);if(ne.up[m]>=Nl||ne.cr<M)return;let b=rd(ne.up[m]);ne.cr-=M,ne.up[m]++,Ki(),je("buy",.9),rd(ne.up[m])!==b&&(ce.drop=.8),Es()},p}));let a=ne.paint[n.id]||0,l=ce.pv??a;F("pnt").replaceChildren(...ea.map(([m,d,v,g],p)=>{let f=i("button",void 0,"sw"),_=M=>"#"+new _e(M).getHexString();return f.id="p-"+p,f.style.background=`linear-gradient(135deg,${_(p?d:n.W)} 58%,${_(p?v:n.O)} 58%)`,f.setAttribute("aria-label",le(m)),f.setAttribute("aria-pressed",l===p),f.onclick=()=>{ce.pv=p,e&&ne.pown.includes(p)&&(ne.paint[n.id]=p,Ki()),Es()},f}));let c=ea[l],u=ne.pown.includes(l),h=F("pB");F("pN").textContent=le(c[0]),h.hidden=u&&(a===l||!e),h.textContent=e?le(ne.cr>=c[3]?"\u041A\u0443\u043F\u0438\u0442\u044C \u043A\u0440\u0430\u0441\u043A\u0443 \u0437\u0430 {0}":"\u041D\u0443\u0436\u043D\u043E {0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432",c[3]):le("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u0443\u043F\u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C"),h.disabled=!e||ne.cr<c[3]}F("pB").onclick=()=>{let n=ce.pv,e=ea[n];!e||ne.pown.includes(n)||ne.cr<e[3]||(ne.cr-=e[3],ne.pown.push(n),ne.paint[Vt[Jn].id]=n,Ki(),je("buy",.9),Es())};[0,1,2].forEach(n=>F("gt"+n).onclick=()=>{ce.tab=n,Es()});F("hB").onclick=()=>{let n=Vt[Jn];if(!ne.own.includes(n.id)){if(ne.cr<n.price||!Um(n))return;ne.cr-=n.price,ne.own.push(n.id),je("buy",1),ce.drop=1.2}ne.ship=n.id,Ki(),Es()};var ca=n=>{Jn=(Jn+n+Vt.length)%Vt.length,ce.pv=null,ce.drop=4,Es()};F("hL").onclick=()=>ca(-1);F("hR").onclick=()=>ca(1);addEventListener("keydown",n=>{x.mode==="hangar"&&(n.code==="ArrowLeft"&&ca(-1),n.code==="ArrowRight"&&ca(1))});addEventListener("click",n=>{n.target.closest("button")&&(mo(),je("ui",.5))});var ai=0;function xa(){let n=ai?fa():0,e=ai?tr()?[{p:tr(),me:1}]:[]:ne.top.map(s=>({...s,me:1})),t=ne.riv.filter(s=>s.d===n),i=[...e,...t].sort((s,r)=>r.p-s.p);F("tab0").setAttribute("aria-pressed",!ai),F("tab1").setAttribute("aria-pressed",!!ai),F("codeOut").hidden=!0,F("codeN").textContent="",F("nameI").value=ne.name,F("tabN").textContent=ai?le("\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043E\u0434\u0438\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C \xAB\u0421\u0442\u0440\u0438\u0436\xBB \u0431\u0435\u0437 \u043F\u0440\u043E\u043A\u0430\u0447\u043A\u0438. \u041D\u043E\u0432\u0430\u044F \u0431\u0443\u0434\u0435\u0442 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443."):"",Qs(F("recT"),i.length?i.map((s,r)=>[r+1+". "+(s.me?t.length?le("\u0422\u044B"):It(s.p):s.n),s.me?s.s?le("\u0441\u0435\u043A\u0442\u043E\u0440 {0}, {1}",s.s,le(s.k)):ai?le("\u043F\u043E\u043F\u044B\u0442\u043E\u043A: {0}",ne.day.n):"\u0438\u0437 \u043F\u0440\u043E\u0448\u043B\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438":le("\u0441\u0435\u043A\u0442\u043E\u0440 {0}",s.s),t.length?It(s.p):(Ed(s.p)||[0,""])[1]]):[["\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E. \u0421\u043B\u0435\u0442\u0430\u0439 \u0445\u043E\u0442\u044F \u0431\u044B \u0440\u0430\u0437."]]),F("codeB").disabled=!e.length,F("netW").hidden=!la,la&&wM(n,F("netT")),Qs(F("recP"),Object.values(ta).map(([s,r])=>[s,It(r)])),Qs(F("recM"),uc.map(([s,r])=>[r,It(s)])),ui("recs",!1)}var _0="menu";function va(){if(x.mode==="play")yc();else if(!F("sett").hidden)y0();else if(!F("recs").hidden)ui("menu",!1);else if(x.mode==="pause")d0();else if(x.mode==="over"||x.mode==="hangar")ga();else return!1;return!0}window.gameBack=va;window.gamePause=yc;var PM=[["q","\u0413\u0440\u0430\u0444\u0438\u043A\u0430"],["sound","\u0417\u0432\u0443\u043A"],["music","\u041C\u0443\u0437\u044B\u043A\u0430"],["auto","\u0410\u0432\u0442\u043E\u043E\u0433\u043E\u043D\u044C \u043F\u043E \u0446\u0435\u043B\u0438"],["invert","\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u0432\u0432\u0435\u0440\u0445/\u0432\u043D\u0438\u0437"]],Rm={auto:"\u0410\u0432\u0442\u043E",low:"\u041D\u0438\u0437\u043A\u0430\u044F",mid:"\u0421\u0440\u0435\u0434\u043D\u044F\u044F",high:"\u0412\u044B\u0441\u043E\u043A\u0430\u044F"};function yd(){F("langs").replaceChildren(...Ws.map(([n,e])=>{let t=document.createElement("button");return t.id="l-"+n,t.lang=n,t.textContent=e,t.setAttribute("aria-pressed",ut.lang===n),t.onclick=()=>{ut.lang=n,sd(),jd(),yd(),F("l-"+n).focus({focusVisible:!1})},t})),F("opts").replaceChildren(...PM.map(([n,e])=>{let t=document.createElement("button"),i=document.createElement("em");return t.className="opt",t.id="o-"+n,t.append(le(e),i),i.textContent=n==="q"?le(Rm[ut.q])+(ut.q!=="low"!==ir?le(", \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0438\u0433\u0440\u0443"):""):le(ut[n]?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B"),n!=="q"&&t.setAttribute("aria-pressed",ut[n]),t.onclick=()=>{if(n==="q"){let s=Object.keys(Rm);ut.q=s[(s.indexOf(ut.q)+1)%4],Vi=1,ra()}else ut[n]=!ut[n];n==="sound"&&Ys&&(Ys.gain.value=ut.sound?.95:0),n==="music"&&ro&&(ro.gain.value=ut.music?.8:0),sd(),yd(),F("o-"+n).focus({focusVisible:!1})},t}))}var Kd=n=>{_0=n,yd(),ui("sett",!1)},y0=()=>ui(_0,!1);F("play").onclick=()=>ma();F("dayB").onclick=()=>ma(!0);F("again").onclick=()=>ma(!!x.daily);F("resume").onclick=d0;F("pauseB").onclick=va;F("toMenu").onclick=F("ovM").onclick=ga;F("hangB").onclick=F("ovH").onclick=v0;F("hX").onclick=ga;F("hGo").onclick=()=>{let n=Vt[Jn];ne.own.includes(n.id)&&(ne.ship=n.id,Ki(),ma())};F("recB").onclick=xa;F("tab0").onclick=()=>{ai=0,xa()};F("tab1").onclick=()=>{ai=1,xa()};F("nameI").onchange=n=>{ne.name=n.target.value.trim().slice(0,16),Ki()};F("codeB").onclick=()=>x0(ai?{d:fa(),p:tr(),s:ne.day.s||1}:ne.top[0],F("codeN"));F("ovCode").onclick=()=>{if(Qo){ai=Qo.d?1:0;let n=Qo;xa(),x0(n,F("codeN"))}};F("codeA").onclick=()=>{let n=g0(F("codeI").value),e=F("codeN");if(!n){e.textContent=le("\u041A\u043E\u0434 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442. \u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0435\u0433\u043E \u0446\u0435\u043B\u0438\u043A\u043E\u043C.");return}if(n.d&&n.d!==fa()){e.textContent=le("\u042D\u0442\u043E\u0442 \u0432\u044B\u0437\u043E\u0432 \u0437\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u0434\u0435\u043D\u044C.");return}ne.riv=ne.riv.filter(t=>!(t.n===n.n&&t.d===n.d)),ne.riv.push(n),ne.riv=ne.riv.slice(-30),Ki(),ai=n.d?1:0,xa(),F("codeI").value="",e.textContent=le("{0}: {1}. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043E\u0431\u043E\u0433\u043D\u0430\u0442\u044C!",n.n,It(n.p))};F("recX").onclick=()=>ui("menu",!1);F("setB").onclick=()=>Kd("menu");F("setP").onclick=()=>Kd("pause");F("setX").onclick=y0;Pm==="win"&&(F("quit").hidden=!1,F("quit").onclick=()=>window.close());var Md=[];{let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),e;for(;e=n.nextNode();){let t=e.nodeValue.trim();/[а-яё]/i.test(t)&&!/SCRIPT|STYLE/.test(e.parentNode.tagName)&&Md.push([e,t])}for(let t of document.querySelectorAll("[aria-label],[placeholder]"))for(let i of["aria-label","placeholder"]){let s=t.getAttribute(i);s&&/[а-яё]/i.test(s)&&Md.push([t,s,i])}}function jd(){Dm();for(let n of document.querySelectorAll(".logo")){let e=le("\u0421\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430").split(" "),t=e.pop();n.replaceChildren(...[["a",e.join(" ")],["b",t]].map(([i,s])=>{let r=document.createElement("span");return r.className=i,r.textContent=s+(i==="a"?" ":""),r}))}document.documentElement.lang=ut.lang,document.title=le("\u0421\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430");for(let[n,e,t]of Md)t?n.setAttribute(t,le(e)):n.nodeValue=n.nodeValue.replace(n.nodeValue.trim(),()=>le(e));F("keys").textContent=Qt?le("\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0440\u0443\u043B\u0438\u0442\u044C. \u0421\u043F\u0440\u0430\u0432\u0430 \u043E\u0433\u043E\u043D\u044C, \u0444\u043E\u0440\u0441\u0430\u0436 \u0438 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C."):le("\u041C\u044B\u0448\u044C \u0438\u043B\u0438 WASD: \u0440\u0443\u043B\u044C. \u041B\u041A\u041C \u0438\u043B\u0438 \u043F\u0440\u043E\u0431\u0435\u043B: \u043E\u0433\u043E\u043D\u044C. Shift \u0438\u043B\u0438 \u041F\u041A\u041C: \u0444\u043E\u0440\u0441\u0430\u0436. E: \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C. Q: \u043B\u0435\u0442\u0435\u0442\u044C \u0431\u043E\u043A\u043E\u043C. Esc: \u043F\u0430\u0443\u0437\u0430.")+(Pm==="win"?le(" F11: \u043E\u043A\u043D\u043E."):""),F("langB").textContent=Ws[na][1],bd=-1,F("goal").textContent="",u0(),x.mode==="pause"&&(F("c0").textContent=Ji(),F("c1").textContent=F("c2").textContent="",F("specN").textContent=le(Si().sp[0]),x.boss&&(F("bossN").textContent=le(rr[x.boss.type].name)))}F("langB").onclick=()=>Kd("menu");var bd=-1,Cm=-1,nd=-1;F("pips").append(...Array.from({length:ho},()=>document.createElement("i")));function IM(){if(F("hud").hidden)return;let n=Math.round(x.v*6);if(n!==Cm&&(F("v").textContent=Cm=n),F("sp").className=x.boosting?"boost":"",x.score!==bd){F("score").textContent=It(bd=x.score);let r=x.goals[0];F("goal").textContent=r?r[2]?le("\u0434\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 {0}",It(r[1]-x.score+1)):le("{0}: \u0435\u0449\u0451 {1}",r[0],It(r[1]-x.score+1)):x.score?le("\u0442\u044B \u043B\u0438\u0434\u0435\u0440"):"",F("goal").className=r?"":"gold"}let e=$l();F("mul").textContent="\xD7"+e,F("mulI").style.transform=`scaleX(${e>=Im?1:x.combo%od/od})`,F("cry").textContent=x.cry;let t=Si().sp[2];F("specB").style.setProperty("--k",(1-x.spCd/t)*100+"%"),F("specB").classList.toggle("ok",x.spCd<=0);for(let[r,o]of[["bub","pS"],["triple","pT"],["slow","pW"]]){let a=F(o);a.hidden===x[r]>0&&(a.hidden=!(x[r]>0)),x[r]>0&&a.style.setProperty("--w",x[r]/{bub:20,triple:9,slow:6}[r]*100+"%")}F("ht").style.transform=`scaleX(${x.heat/100})`,F("ht").style.background=x.hot?"#ff4b36":x.heat>70?"#ff9a2e":"",F("htL").textContent=le(x.hot?"\u041F\u0443\u0448\u043A\u0438: \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432":"\u041D\u0430\u0433\u0440\u0435\u0432 \u043F\u0443\u0448\u0435\u043A"),F("fireB").classList.toggle("hot",x.hot),F("hp").style.transform=`scaleX(${x.hp/Pt.hp})`,F("hp").style.background=x.hp<Pt.hp*.3?"#ff4b36":"",F("en").style.transform=`scaleX(${x.en/Pt.tank})`,F("hit").style.opacity=x.hurt;let i=x.hp>0&&x.hp<Pt.hp*.3;F("hud").classList.toggle("low",i),F("hpL").textContent=le(i?"\u0429\u0438\u0442 \u043D\u0430 \u0438\u0441\u0445\u043E\u0434\u0435":"\u0429\u0438\u0442"),F("htV").textContent=Math.round(x.heat)+"%",F("hpV").textContent=Math.max(0,Math.round(x.hp)),F("enV").textContent=Math.round(x.en/Pt.tank*100)+"%",nd!==x.passed&&(nd=x.passed,[...F("pips").children].forEach((r,o)=>r.classList.toggle("y",o<nd)));let s=F("ret");x.target&&Tt.visible?(Gi(x.target,De).project(Pe),s.removeAttribute("hidden"),s.style.transform=`translate(${(De.x*.5+.5)*innerWidth}px,${(.5-De.y*.5)*innerHeight}px)`,s.setAttribute("class",x.lockT>=1?"lock":""),F("arc").style.strokeDashoffset=264*(1-x.lockT)):s.setAttribute("hidden","")}var ql=0,kl=0,id=0,Hl=0;function Yl(n){if(requestAnimationFrame(Yl),window.__test)return;let e=ql?(n-ql)/1e3:1/60;ql=n;let t=bt(e,.001,.05);if(!(x.mode==="pause"||x.mode==="over")&&(x.mode!=="play"&&SM(),Qd(t),ut.q==="auto"&&e<.3&&(kl+=e,id++,kl>1.5))){let i=id/kl;kl=id=0,Hl>0?Hl--:i<48&&Vi>.5?(Vi=et(.5,Vi*(i<32?.78:.88)),Hl=1,ra()):i>57&&Vi<1&&!Yl.up&&(Vi=ht(1,Vi*1.08),Hl=4,ra(),Vi>=1&&(Yl.up=!0))}}function Qd(n){x.mode==="hangar"&&ce.scene?CM(n):MM(n),uM(n),IM()}Sn.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),F("load").textContent=le("\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0441\u0438\u043B\u0430 \u0438\u0433\u0440\u0443. \u041E\u0442\u043A\u0440\u043E\u0439 \u0435\u0451 \u0437\u0430\u043D\u043E\u0432\u043E."),F("load").hidden=!1,F("load").style.opacity=1});kt.traverse(n=>{n.isMesh&&n.material.isMeshStandardMaterial&&(n.castShadow=n!==Jo&&!ys.getObjectById(n.id),n.receiveShadow=n!==Jo,n.material===ec&&(n.castShadow=n.receiveShadow=!1))});window.__g={tx:le,TEXT:Ul,applyLang:jd,gar:ce,SHIPS:Vt,sects:Ss,chunks:gc,tr:Zs,buf:oo,inTun:lc,foes0:$n,fleet:ys,stations:Vd,setShip:Od,drawHangar:Es,placeSect:Qm,cam:Pe,pows:xc,gates:mc,special:pa,mkCode:m0,rdCode:g0,setSector:n=>{x.sector=n,Yd(!0)},bolts:no,reds:da,crys:ha,I:zt,P:ne,BOSS:rr,openHangar:v0,gameOver:f0,G:x,S:ut,FX:qn,tick:Qd,start:ma,toMenu:ga,renderer:Sn,foes:$n,haz:Bn,ship:Tt,spawnFoe:fd,progress:Zd,reset:_c};jd();ra();ga();Qd(1/60);qi=()=>{qi=null,mo(),F("load").style.opacity=0,F("load").style.pointerEvents="none",setTimeout(()=>{F("load").hidden=!0},500)};window.__test&&!window.__splash?(qi(),F("load").hidden=!0):(F("load").classList.add("rdy"),F("loadT").textContent=le("\u041D\u0430\u0436\u043C\u0438, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u0447\u0430\u0442\u044C"),F("load").onclick=()=>qi&&qi(),addEventListener("keydown",n=>{qi&&(n.preventDefault(),qi())}));requestAnimationFrame(Yl);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
