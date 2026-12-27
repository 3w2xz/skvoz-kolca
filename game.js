(()=>{var $0=0,Cf=1,J0=2;var kp=1,Fh=2,Di=3,us=0,dn=1,Rn=2,cs=0,Tr=1,Xn=2,Pf=3,If=4,K0=5,Ns=100,j0=101,Q0=102,eg=103,tg=104,ng=200,ig=201,sg=202,rg=203,fu=204,pu=205,og=206,ag=207,lg=208,cg=209,ug=210,hg=211,dg=212,fg=213,pg=214,mu=0,gu=1,xu=2,Pr=3,vu=4,_u=5,yu=6,bu=7,Hp=0,mg=1,gg=2,gi=0,xg=1,vg=2,_g=3,yg=4,bg=5,Mg=6,Sg=7;var Vp=300,Ir=301,Lr=302,Mu=303,Su=304,Dl=306,Dr=1e3,Bs=1001,Eu=1002,Nn=1003,Eg=1004;var Ta=1005;var En=1006,Ic=1007;var Ni=1008;var Bi=1009,Gp=1010,Wp=1011,Fo=1012,Oh=1013,zi=1014,mi=1015,Gs=1016,Bh=1017,zh=1018,Ur=1020,Xp=35902,qp=1021,Yp=1022,ri=1023,Zp=1024,$p=1025,Ar=1026,Nr=1027,Xo=1028,kh=1029,Jp=1030,Hh=1031;var Vh=1033,el=33776,tl=33777,nl=33778,il=33779,wu=35840,Tu=35841,Au=35842,Ru=35843,Cu=36196,Pu=37492,Iu=37496,Lu=37808,Du=37809,Uu=37810,Nu=37811,Fu=37812,Ou=37813,Bu=37814,zu=37815,ku=37816,Hu=37817,Vu=37818,Gu=37819,Wu=37820,Xu=37821,sl=36492,qu=36494,Yu=36495,Kp=36283,Zu=36284,$u=36285,Ju=36286;var rl=2300,Ku=2301,Lc=2302,Lf=2400,Df=2401,Uf=2402;var wg=3200,Tg=3201;var jp=0,Ag=1,ls="",Wn="srgb",Zr="srgb-linear",Ul="linear",wt="srgb";var ur=7680;var Nf=519,Rg=512,Cg=513,Pg=514,Qp=515,Ig=516,Lg=517,Dg=518,Ug=519,Ff=35044,Gh=35048;var Of="300 es",Fi=2e3,ol=2001,hs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dc=Math.PI/180,al=180/Math.PI;function qo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function un(n,e,t){return Math.max(e,Math.min(t,n))}function Ng(n,e){return(n%e+e)%e}function Uc(n,e,t){return(1-t)*n+t*e}function Mo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function An(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(un(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],m=i[2],d=i[5],v=i[8],x=s[0],p=s[3],f=s[6],_=s[1],M=s[4],b=s[7],P=s[2],A=s[5],R=s[8];return r[0]=o*x+a*_+l*P,r[3]=o*p+a*M+l*A,r[6]=o*f+a*b+l*R,r[1]=c*x+u*_+h*P,r[4]=c*p+u*M+h*A,r[7]=c*f+u*b+h*R,r[2]=m*x+d*_+v*P,r[5]=m*p+d*M+v*A,r[8]=m*f+d*b+v*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,m=a*l-u*r,d=c*r-o*l,v=t*h+i*m+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=m*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new qe;function em(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ll(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fg(){let n=ll("canvas");return n.style.display="block",n}var Bf={};function Io(n){n in Bf||(Bf[n]=!0,console.warn(n))}function Og(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Bg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function zg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var dt={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===wt&&(n.r=Oi(n.r),n.g=Oi(n.g),n.b=Oi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===wt&&(n.r=Rr(n.r),n.g=Rr(n.g),n.b=Rr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ls?Ul:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zf=[.64,.33,.3,.6,.15,.06],kf=[.2126,.7152,.0722],Hf=[.3127,.329],Vf=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[Zr]:{primaries:zf,whitePoint:Hf,transfer:Ul,toXYZ:Vf,fromXYZ:Gf,luminanceCoefficients:kf,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:zf,whitePoint:Hf,transfer:wt,toXYZ:Vf,fromXYZ:Gf,luminanceCoefficients:kf,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}});var hr,ju=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hr===void 0&&(hr=ll("canvas")),hr.width=e.width,hr.height=e.height;let i=hr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=hr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ll("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Oi(t[i]/255)*255):t[i]=Oi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kg=0,cl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=qo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fc(s[o].image)):r.push(Fc(s[o]))}else r=Fc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ju.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hg=0,Fn=class n extends hs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Bs,s=Bs,r=En,o=Ni,a=ri,l=Bi,c=n.DEFAULT_ANISOTROPY,u=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=qo(),this.name="",this.source=new cl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dr:e.x=e.x-Math.floor(e.x);break;case Bs:e.x=e.x<0?0:1;break;case Eu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dr:e.y=e.y-Math.floor(e.y);break;case Bs:e.y=e.y<0?0:1;break;case Eu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Vp;Fn.DEFAULT_ANISOTROPY=1;var Tt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],m=l[1],d=l[5],v=l[9],x=l[2],p=l[6],f=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-x)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+x)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(d+1)/2,P=(f+1)/2,A=(u+m)/4,R=(h+x)/4,C=(v+p)/4;return M>b&&M>P?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=A/i,r=R/i):b>P?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=A/s,r=C/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=R/r,s=C/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-v)*(p-v)+(h-x)*(h-x)+(m-u)*(m-u));return Math.abs(_)<.001&&(_=1),this.x=(p-v)/_,this.y=(h-x)/_,this.z=(m-u)/_,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qu=class extends hs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new cl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Qu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ul=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],m=r[o+0],d=r[o+1],v=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=m,e[t+1]=d,e[t+2]=v,e[t+3]=x;return}if(h!==x||l!==m||c!==d||u!==v){let p=1-a,f=l*m+c*d+u*v+h*x,_=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let P=Math.sqrt(M),A=Math.atan2(P,f*_);p=Math.sin(p*A)/P,a=Math.sin(a*A)/P}let b=a*_;if(l=l*p+m*b,c=c*p+d*b,u=u*p+v*b,h=h*p+x*b,p===1-a){let P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],m=r[o+1],d=r[o+2],v=r[o+3];return e[t]=a*v+u*h+l*d-c*m,e[t+1]=l*v+u*m+c*h-a*d,e[t+2]=c*v+u*d+a*m-l*h,e[t+3]=u*v-a*h-l*m-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),m=l(i/2),d=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=m*u*h+c*d*v,this._y=c*d*h-m*u*v,this._z=c*u*v+m*d*h,this._w=c*u*h-m*d*v;break;case"YXZ":this._x=m*u*h+c*d*v,this._y=c*d*h-m*u*v,this._z=c*u*v-m*d*h,this._w=c*u*h+m*d*v;break;case"ZXY":this._x=m*u*h-c*d*v,this._y=c*d*h+m*u*v,this._z=c*u*v+m*d*h,this._w=c*u*h-m*d*v;break;case"ZYX":this._x=m*u*h-c*d*v,this._y=c*d*h+m*u*v,this._z=c*u*v-m*d*h,this._w=c*u*h+m*d*v;break;case"YZX":this._x=m*u*h+c*d*v,this._y=c*d*h+m*u*v,this._z=c*u*v-m*d*h,this._w=c*u*h-m*d*v;break;case"XZY":this._x=m*u*h-c*d*v,this._y=c*d*h-m*u*v,this._z=c*u*v+m*d*h,this._w=c*u*h+m*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],m=i+a+h;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,m=Math.sin(t*u)/c;return this._w=o*h+this._w*m,this._x=i*h+this._x*m,this._y=s*h+this._y*m,this._z=r*h+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(un(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oc=new L,Wf=new xi,ki=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Aa.copy(i.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Ra.subVectors(this.max,So),dr.subVectors(e.a,So),fr.subVectors(e.b,So),pr.subVectors(e.c,So),ns.subVectors(fr,dr),is.subVectors(pr,fr),Rs.subVectors(dr,pr);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Rs.z,Rs.y,ns.z,0,-ns.x,is.z,0,-is.x,Rs.z,0,-Rs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Rs.y,Rs.x,0];return!Bc(t,dr,fr,pr,Ra)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,dr,fr,pr,Ra))?!1:(Ca.crossVectors(ns,is),t=[Ca.x,Ca.y,Ca.z],Bc(t,dr,fr,pr,Ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ri=[new L,new L,new L,new L,new L,new L,new L,new L],ni=new L,Aa=new ki,dr=new L,fr=new L,pr=new L,ns=new L,is=new L,Rs=new L,So=new L,Ra=new L,Ca=new L,Cs=new L;function Bc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Cs.fromArray(n,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=e.dot(Cs),c=t.dot(Cs),u=i.dot(Cs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Vg=new ki,Eo=new L,zc=new L,Hi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Vg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);let t=Eo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Eo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(zc)),this.expandByPoint(Eo.copy(e.center).sub(zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ci=new L,kc=new L,Pa=new L,ss=new L,Hc=new L,Ia=new L,Vc=new L,Bo=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){kc.copy(e).add(t).multiplyScalar(.5),Pa.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Pa),a=ss.dot(this.direction),l=-ss.dot(Pa),c=ss.lengthSq(),u=Math.abs(1-o*o),h,m,d,v;if(u>0)if(h=o*l-a,m=o*a-l,v=r*u,h>=0)if(m>=-v)if(m<=v){let x=1/u;h*=x,m*=x,d=h*(h+o*m+2*a)+m*(o*h+m+2*l)+c}else m=r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*l)+c;else m=-r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*l)+c;else m<=-v?(h=Math.max(0,-(-o*r+a)),m=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+m*(m+2*l)+c):m<=v?(h=0,m=Math.min(Math.max(-r,-l),r),d=m*(m+2*l)+c):(h=Math.max(0,-(o*r+a)),m=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+m*(m+2*l)+c);else m=o>0?-r:r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(kc).addScaledVector(Pa,m),d}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let i=Ci.dot(this.direction),s=Ci.dot(Ci)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,s=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,s=(e.min.x-m.x)*c),u>=0?(r=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-m.z)*h,l=(e.max.z-m.z)*h):(a=(e.max.z-m.z)*h,l=(e.min.z-m.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,i,s,r){Hc.subVectors(t,e),Ia.subVectors(i,e),Vc.crossVectors(Hc,Ia);let o=this.direction.dot(Vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,e);let l=a*this.direction.dot(Ia.crossVectors(ss,Ia));if(l<0)return null;let c=a*this.direction.dot(Hc.cross(ss));if(c<0||l+c>o)return null;let u=-a*ss.dot(Vc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,m,d,v,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,m,d,v,x,p)}set(e,t,i,s,r,o,a,l,c,u,h,m,d,v,x,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=m,f[3]=d,f[7]=v,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),o=1/mr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let m=o*u,d=o*h,v=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+v*c,t[5]=m-x*c,t[9]=-a*l,t[2]=x-m*c,t[6]=v+d*c,t[10]=o*l}else if(e.order==="YXZ"){let m=l*u,d=l*h,v=c*u,x=c*h;t[0]=m+x*a,t[4]=v*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-v,t[6]=x+m*a,t[10]=o*l}else if(e.order==="ZXY"){let m=l*u,d=l*h,v=c*u,x=c*h;t[0]=m-x*a,t[4]=-o*h,t[8]=v+d*a,t[1]=d+v*a,t[5]=o*u,t[9]=x-m*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let m=o*u,d=o*h,v=a*u,x=a*h;t[0]=l*u,t[4]=v*c-d,t[8]=m*c+x,t[1]=l*h,t[5]=x*c+m,t[9]=d*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let m=o*l,d=o*c,v=a*l,x=a*c;t[0]=l*u,t[4]=x-m*h,t[8]=v*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+v,t[10]=m-x*h}else if(e.order==="XZY"){let m=o*l,d=o*c,v=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=m*h+x,t[5]=o*u,t[9]=d*h-v,t[2]=v*h-d,t[6]=a*u,t[10]=x*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gg,e,Wg)}lookAt(e,t,i){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),rs.crossVectors(i,Dn),rs.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),rs.crossVectors(i,Dn)),rs.normalize(),La.crossVectors(Dn,rs),s[0]=rs.x,s[4]=La.x,s[8]=Dn.x,s[1]=rs.y,s[5]=La.y,s[9]=Dn.y,s[2]=rs.z,s[6]=La.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],m=i[9],d=i[13],v=i[2],x=i[6],p=i[10],f=i[14],_=i[3],M=i[7],b=i[11],P=i[15],A=s[0],R=s[4],C=s[8],E=s[12],S=s[1],D=s[5],H=s[9],N=s[13],X=s[2],y=s[6],F=s[10],J=s[14],G=s[3],re=s[7],j=s[11],he=s[15];return r[0]=o*A+a*S+l*X+c*G,r[4]=o*R+a*D+l*y+c*re,r[8]=o*C+a*H+l*F+c*j,r[12]=o*E+a*N+l*J+c*he,r[1]=u*A+h*S+m*X+d*G,r[5]=u*R+h*D+m*y+d*re,r[9]=u*C+h*H+m*F+d*j,r[13]=u*E+h*N+m*J+d*he,r[2]=v*A+x*S+p*X+f*G,r[6]=v*R+x*D+p*y+f*re,r[10]=v*C+x*H+p*F+f*j,r[14]=v*E+x*N+p*J+f*he,r[3]=_*A+M*S+b*X+P*G,r[7]=_*R+M*D+b*y+P*re,r[11]=_*C+M*H+b*F+P*j,r[15]=_*E+M*N+b*J+P*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],m=e[10],d=e[14],v=e[3],x=e[7],p=e[11],f=e[15];return v*(+r*l*h-s*c*h-r*a*m+i*c*m+s*a*d-i*l*d)+x*(+t*l*d-t*c*m+r*o*m-s*o*d+s*c*u-r*l*u)+p*(+t*c*h-t*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+f*(-s*a*u-t*l*h+t*a*m+s*o*h-i*o*m+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],m=e[10],d=e[11],v=e[12],x=e[13],p=e[14],f=e[15],_=h*p*c-x*m*c+x*l*d-a*p*d-h*l*f+a*m*f,M=v*m*c-u*p*c-v*l*d+o*p*d+u*l*f-o*m*f,b=u*x*c-v*h*c+v*a*d-o*x*d-u*a*f+o*h*f,P=v*h*l-u*x*l-v*a*m+o*x*m+u*a*p-o*h*p,A=t*_+i*M+s*b+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=_*R,e[1]=(x*m*r-h*p*r-x*s*d+i*p*d+h*s*f-i*m*f)*R,e[2]=(a*p*r-x*l*r+x*s*c-i*p*c-a*s*f+i*l*f)*R,e[3]=(h*l*r-a*m*r-h*s*c+i*m*c+a*s*d-i*l*d)*R,e[4]=M*R,e[5]=(u*p*r-v*m*r+v*s*d-t*p*d-u*s*f+t*m*f)*R,e[6]=(v*l*r-o*p*r-v*s*c+t*p*c+o*s*f-t*l*f)*R,e[7]=(o*m*r-u*l*r+u*s*c-t*m*c-o*s*d+t*l*d)*R,e[8]=b*R,e[9]=(v*h*r-u*x*r-v*i*d+t*x*d+u*i*f-t*h*f)*R,e[10]=(o*x*r-v*a*r+v*i*c-t*x*c-o*i*f+t*a*f)*R,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*d-t*a*d)*R,e[12]=P*R,e[13]=(u*x*s-v*h*s+v*i*m-t*x*m-u*i*p+t*h*p)*R,e[14]=(v*a*s-o*x*s-v*i*l+t*x*l+o*i*p-t*a*p)*R,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*m+t*a*m)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,m=r*c,d=r*u,v=r*h,x=o*u,p=o*h,f=a*h,_=l*c,M=l*u,b=l*h,P=i.x,A=i.y,R=i.z;return s[0]=(1-(x+f))*P,s[1]=(d+b)*P,s[2]=(v-M)*P,s[3]=0,s[4]=(d-b)*A,s[5]=(1-(m+f))*A,s[6]=(p+_)*A,s[7]=0,s[8]=(v+M)*R,s[9]=(p-_)*R,s[10]=(1-(m+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=mr.set(s[0],s[1],s[2]).length(),o=mr.set(s[4],s[5],s[6]).length(),a=mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let c=1/r,u=1/o,h=1/a;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,t.setFromRotationMatrix(ii),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Fi){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s),d,v;if(a===Fi)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ol)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Fi){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(o-r),m=(t+e)*c,d=(i+s)*u,v,x;if(a===Fi)v=(o+r)*h,x=-2*h;else if(a===ol)v=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},mr=new L,ii=new it,Gg=new L(0,0,0),Wg=new L(1,1,1),rs=new L,La=new L,Dn=new L,Xf=new it,qf=new xi,vi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],m=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qf.setFromEuler(this),this.setFromQuaternion(qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var hl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xg=0,Yf=new L,gr=new xi,Pi=new it,Da=new L,wo=new L,qg=new L,Yg=new xi,Zf=new L(1,0,0),$f=new L(0,1,0),Jf=new L(0,0,1),Kf={type:"added"},Zg={type:"removed"},xr={type:"childadded",child:null},Gc={type:"childremoved",child:null},Jt=class n extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=qo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new vi,i=new xi,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new qe}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(Zf,e)}rotateY(e){return this.rotateOnAxis($f,e)}rotateZ(e){return this.rotateOnAxis(Jf,e)}translateOnAxis(e,t){return Yf.copy(e).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zf,e)}translateY(e){return this.translateOnAxis($f,e)}translateZ(e){return this.translateOnAxis(Jf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Da.copy(e):Da.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(wo,Da,this.up):Pi.lookAt(Da,wo,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Pi),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kf),xr.child=e,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zg),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kf),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,qg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,Yg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),m=o(e.skeletons),d=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Jt.DEFAULT_UP=new L(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new L,Ii=new L,Wc=new L,Li=new L,vr=new L,_r=new L,jf=new L,Xc=new L,qc=new L,Yc=new L,Zc=new Tt,$c=new Tt,Jc=new Tt,Fs=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){si.subVectors(s,t),Ii.subVectors(i,t),Wc.subVectors(e,t);let o=si.dot(si),a=si.dot(Ii),l=si.dot(Wc),c=Ii.dot(Ii),u=Ii.dot(Wc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let m=1/h,d=(c*l-a*u)*m,v=(o*u-a*l)*m;return r.set(1-d-v,v,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Zc.setScalar(0),$c.setScalar(0),Jc.setScalar(0),Zc.fromBufferAttribute(e,t),$c.fromBufferAttribute(e,i),Jc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zc,r.x),o.addScaledVector($c,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(e,t,i,s){return si.subVectors(i,t),Ii.subVectors(e,t),si.cross(Ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),si.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,i),_r.subVectors(r,i),Xc.subVectors(e,i);let l=vr.dot(Xc),c=_r.dot(Xc);if(l<=0&&c<=0)return t.copy(i);qc.subVectors(e,s);let u=vr.dot(qc),h=_r.dot(qc);if(u>=0&&h<=u)return t.copy(s);let m=l*h-u*c;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(vr,o);Yc.subVectors(e,r);let d=vr.dot(Yc),v=_r.dot(Yc);if(v>=0&&d<=v)return t.copy(r);let x=d*c-l*v;if(x<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(i).addScaledVector(_r,a);let p=u*v-d*h;if(p<=0&&h-u>=0&&d-v>=0)return jf.subVectors(r,s),a=(h-u)/(h-u+(d-v)),t.copy(s).addScaledVector(jf,a);let f=1/(p+x+m);return o=x*f,a=m*f,t.copy(i).addScaledVector(vr,o).addScaledVector(_r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function Kc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var _e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=Ng(e,1),t=un(t,0,1),i=un(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Kc(o,r,e+1/3),this.g=Kc(o,r,e),this.b=Kc(o,r,e-1/3)}return dt.toWorkingColorSpace(this,s),this}setStyle(e,t=Wn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wn){let i=tm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wn){return dt.fromWorkingColorSpace(xn.copy(this),e),Math.round(un(xn.r*255,0,255))*65536+Math.round(un(xn.g*255,0,255))*256+Math.round(un(xn.b*255,0,255))}getHexString(e=Wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(xn.copy(this),t);let i=xn.r,s=xn.g,r=xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Wn){dt.fromWorkingColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,s=xn.b;return e!==Wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(Ua);let i=Uc(os.h,Ua.h,t),s=Uc(os.s,Ua.s,t),r=Uc(os.l,Ua.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new _e;_e.NAMES=tm;var $g=0,Vi=class extends hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=qo(),this.name="",this.blending=Tr,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=pu,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(i.blending=this.blending),this.side!==us&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fu&&(i.blendSrc=this.blendSrc),this.blendDst!==pu&&(i.blendDst=this.blendDst),this.blendEquation!==Ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Pr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fn=class extends Vi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Hp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new L,Na=new fe,Ft=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ff,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Mo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=An(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mo(t,this.array)),t}setX(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mo(t,this.array)),t}setY(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mo(t,this.array)),t}setW(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),i=An(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),i=An(i,this.array),s=An(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),i=An(i,this.array),s=An(s,this.array),r=An(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ff&&(e.usage=this.usage),e}};var dl=class extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fl=class extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ze=class extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},Jg=0,Gn=new it,jc=new Jt,yr=new L,Un=new ki,To=new ki,on=new L,pt=class n extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=qo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(em(e)?fl:dl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,i){return Gn.makeTranslation(e,t,i),this.applyMatrix4(Gn),this}scale(e,t,i){return Gn.makeScale(e,t,i),this.applyMatrix4(Gn),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Un.min,To.min),Un.expandByPoint(on),on.addVectors(Un.max,To.max),Un.expandByPoint(on)):(Un.expandByPoint(To.min),Un.expandByPoint(To.max))}Un.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)on.fromBufferAttribute(a,c),l&&(yr.fromBufferAttribute(e,c),on.add(yr)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new L,l[C]=new L;let c=new L,u=new L,h=new L,m=new fe,d=new fe,v=new fe,x=new L,p=new L;function f(C,E,S){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,S),m.fromBufferAttribute(r,C),d.fromBufferAttribute(r,E),v.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(m),v.sub(m);let D=1/(d.x*v.y-v.x*d.y);isFinite(D)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(h,-d.y).multiplyScalar(D),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(D),a[C].add(x),a[E].add(x),a[S].add(x),l[C].add(p),l[E].add(p),l[S].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,E=_.length;C<E;++C){let S=_[C],D=S.start,H=S.count;for(let N=D,X=D+H;N<X;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new L,b=new L,P=new L,A=new L;function R(C){P.fromBufferAttribute(s,C),A.copy(P);let E=a[C];M.copy(E),M.sub(P.multiplyScalar(P.dot(E))).normalize(),b.crossVectors(A,E);let D=b.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,D)}for(let C=0,E=_.length;C<E;++C){let S=_[C],D=S.start,H=S.count;for(let N=D,X=D+H;N<X;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,d=i.count;m<d;m++)i.setXYZ(m,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let m=0,d=e.count;m<d;m+=3){let v=e.getX(m+0),x=e.getX(m+1),p=e.getX(m+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let m=0,d=t.count;m<d;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,m=new c.constructor(l.length*u),d=0,v=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let f=0;f<u;f++)m[v++]=c[d++]}return new Ft(m,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let m=c[u],d=e(m,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let m=0,d=h.length;m<d;m++)u.push(h[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qf=new it,Ps=new Bo,Fa=new Hi,ep=new L,Oa=new L,Ba=new L,za=new L,Qc=new L,ka=new L,tp=new L,Ha=new L,Ce=class extends Jt{constructor(e=new pt,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Qc.fromBufferAttribute(h,e),o?ka.addScaledVector(Qc,u):ka.addScaledVector(Qc.sub(t),u))}t.add(ka)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(Fa.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Fa,ep)===null||Ps.origin.distanceToSquared(ep)>(e.far-e.near)**2))&&(Qf.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(Qf),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=m.length;v<x;v++){let p=m[v],f=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let b=_,P=M;b<P;b+=3){let A=a.getX(b),R=a.getX(b+1),C=a.getX(b+2);s=Va(this,f,e,i,c,u,h,A,R,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=v,f=x;p<f;p+=3){let _=a.getX(p),M=a.getX(p+1),b=a.getX(p+2);s=Va(this,o,e,i,c,u,h,_,M,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,x=m.length;v<x;v++){let p=m[v],f=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=_,P=M;b<P;b+=3){let A=b,R=b+1,C=b+2;s=Va(this,f,e,i,c,u,h,A,R,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=v,f=x;p<f;p+=3){let _=p,M=p+1,b=p+2;s=Va(this,o,e,i,c,u,h,_,M,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Kg(n,e,t,i,s,r,o,a){let l;if(e.side===dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===us,a),l===null)return null;Ha.copy(a),Ha.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:n}}function Va(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Oa),n.getVertexPosition(l,Ba),n.getVertexPosition(c,za);let u=Kg(n,e,t,i,Oa,Ba,za,tp);if(u){let h=new L;Fs.getBarycoord(tp,Oa,Ba,za,h),s&&(u.uv=Fs.getInterpolatedAttribute(s,a,l,c,h,new fe)),r&&(u.uv1=Fs.getInterpolatedAttribute(r,a,l,c,h,new fe)),o&&(u.normal=Fs.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new L,materialIndex:0};Fs.getNormal(Oa,Ba,za,m.normal),u.face=m,u.barycoord=h}return u}var _n=class n extends pt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],m=0,d=0;v("z","y","x",-1,-1,i,t,e,o,r,0),v("z","y","x",1,-1,i,t,-e,o,r,1),v("x","z","y",1,1,e,i,t,s,o,2),v("x","z","y",1,-1,e,i,-t,s,o,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(h,2));function v(x,p,f,_,M,b,P,A,R,C,E){let S=b/R,D=P/C,H=b/2,N=P/2,X=A/2,y=R+1,F=C+1,J=0,G=0,re=new L;for(let j=0;j<F;j++){let he=j*D-N;for(let Be=0;Be<y;Be++){let et=Be*S-H;re[x]=et*_,re[p]=he*M,re[f]=X,c.push(re.x,re.y,re.z),re[x]=0,re[p]=0,re[f]=A>0?1:-1,u.push(re.x,re.y,re.z),h.push(Be/R),h.push(1-j/C),J+=1}}for(let j=0;j<C;j++)for(let he=0;he<R;he++){let Be=m+he+y*j,et=m+he+y*(j+1),K=m+(he+1)+y*(j+1),ae=m+(he+1)+y*j;l.push(Be,et,ae),l.push(et,K,ae),G+=6}a.addGroup(d,G,E),d+=G,m+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=Fr(n[t]);for(let s in i)e[s]=i[s]}return e}function jg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Qg={clone:Fr,merge:Sn},ex=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Vi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ex,this.fragmentShader=tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},pl=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new L,np=new fe,ip=new fe,hn=class extends pl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=al*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return al*2*Math.atan(Math.tan(Dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,np,ip),t.subVectors(ip,np)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},br=-90,Mr=1,eh=class extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(br,Mr,e,t);s.layers=this.layers,this.add(s);let r=new hn(br,Mr,e,t);r.layers=this.layers,this.add(r);let o=new hn(br,Mr,e,t);o.layers=this.layers,this.add(o);let a=new hn(br,Mr,e,t);a.layers=this.layers,this.add(a);let l=new hn(br,Mr,e,t);l.layers=this.layers,this.add(l);let c=new hn(br,Mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ol)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,m,d),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},ml=class extends Fn{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ir,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},th=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ml(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:cs});r.uniforms.tEquirect.value=t;let o=new Ce(s,r),a=t.minFilter;return t.minFilter===Ni&&(t.minFilter=En),new eh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},eu=new L,nx=new L,ix=new qe,Ui=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=eu.subVectors(i,t).cross(nx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(eu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ix.getNormalMatrix(e),s=this.coplanarPoint(eu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new Hi,Ga=new L,zo=class{constructor(e=new Ui,t=new Ui,i=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],m=s[7],d=s[8],v=s[9],x=s[10],p=s[11],f=s[12],_=s[13],M=s[14],b=s[15];if(i[0].setComponents(l-r,m-c,p-d,b-f).normalize(),i[1].setComponents(l+r,m+c,p+d,b+f).normalize(),i[2].setComponents(l+o,m+u,p+v,b+_).normalize(),i[3].setComponents(l-o,m-u,p-v,b-_).normalize(),i[4].setComponents(l-a,m-h,p-x,b-M).normalize(),t===Fi)i[5].setComponents(l+a,m+h,p+x,b+M).normalize();else if(t===ol)i[5].setComponents(a,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ga.x=s.normal.x>0?e.max.x:e.min.x,Ga.y=s.normal.y>0?e.max.y:e.min.y,Ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function im(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function sx(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,v)=>d.start-v.start);let m=0;for(let d=1;d<h.length;d++){let v=h[m],x=h[d];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++m,h[m]=x)}h.length=m+1;for(let d=0,v=h.length;d<v;d++){let x=h[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Or=class n extends pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,m=t/l,d=[],v=[],x=[],p=[];for(let f=0;f<u;f++){let _=f*m-o;for(let M=0;M<c;M++){let b=M*h-r;v.push(b,-_,0),x.push(0,0,1),p.push(M/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<a;_++){let M=_+c*f,b=_+c*(f+1),P=_+1+c*(f+1),A=_+1+c*f;d.push(M,b,A),d.push(b,P,A)}this.setIndex(d),this.setAttribute("position",new ze(v,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ox=`#ifdef USE_ALPHAHASH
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
#endif`,ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hx=`#ifdef USE_AOMAP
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
#endif`,dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fx=`#ifdef USE_BATCHING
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
#endif`,px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vx=`#ifdef USE_IRIDESCENCE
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rx=`#define PI 3.141592653589793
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
} // validated`,Cx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Px=`vec3 transformedNormal = objectNormal;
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
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qx=`#ifdef USE_GRADIENTMAP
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
}`,Yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jx=`uniform bool receiveShadow;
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
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n1=`PhysicalMaterial material;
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
#endif`,i1=`struct PhysicalMaterial {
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
}`,s1=`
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p1=`#if defined( USE_POINTS_UV )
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
#endif`,m1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A1=`#ifdef USE_NORMALMAP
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
#endif`,R1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G1=`float getShadowMask() {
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
}`,W1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X1=`#ifdef USE_SKINNING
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
#endif`,q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,Z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j1=`#ifdef USE_TRANSMISSION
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
#endif`,Q1=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rv=`uniform sampler2D t2D;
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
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
}`,hv=`#if DEPTH_PACKING == 3200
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
}`,dv=`#define DISTANCE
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
}`,fv=`#define DISTANCE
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`uniform float scale;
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
}`,xv=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,yv=`#define LAMBERT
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
}`,bv=`#define LAMBERT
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
}`,Mv=`#define MATCAP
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
}`,Sv=`#define MATCAP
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
}`,Ev=`#define NORMAL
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
}`,wv=`#define NORMAL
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
}`,Tv=`#define PHONG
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
}`,Av=`#define PHONG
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
}`,Rv=`#define STANDARD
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
}`,Cv=`#define STANDARD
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
}`,Pv=`#define TOON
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
}`,Iv=`#define TOON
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
}`,Lv=`uniform float size;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Nv=`uniform vec3 color;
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
}`,Fv=`uniform float rotation;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:rx,alphahash_pars_fragment:ox,alphamap_fragment:ax,alphamap_pars_fragment:lx,alphatest_fragment:cx,alphatest_pars_fragment:ux,aomap_fragment:hx,aomap_pars_fragment:dx,batching_pars_vertex:fx,batching_vertex:px,begin_vertex:mx,beginnormal_vertex:gx,bsdfs:xx,iridescence_fragment:vx,bumpmap_pars_fragment:_x,clipping_planes_fragment:yx,clipping_planes_pars_fragment:bx,clipping_planes_pars_vertex:Mx,clipping_planes_vertex:Sx,color_fragment:Ex,color_pars_fragment:wx,color_pars_vertex:Tx,color_vertex:Ax,common:Rx,cube_uv_reflection_fragment:Cx,defaultnormal_vertex:Px,displacementmap_pars_vertex:Ix,displacementmap_vertex:Lx,emissivemap_fragment:Dx,emissivemap_pars_fragment:Ux,colorspace_fragment:Nx,colorspace_pars_fragment:Fx,envmap_fragment:Ox,envmap_common_pars_fragment:Bx,envmap_pars_fragment:zx,envmap_pars_vertex:kx,envmap_physical_pars_fragment:Kx,envmap_vertex:Hx,fog_vertex:Vx,fog_pars_vertex:Gx,fog_fragment:Wx,fog_pars_fragment:Xx,gradientmap_pars_fragment:qx,lightmap_pars_fragment:Yx,lights_lambert_fragment:Zx,lights_lambert_pars_fragment:$x,lights_pars_begin:Jx,lights_toon_fragment:jx,lights_toon_pars_fragment:Qx,lights_phong_fragment:e1,lights_phong_pars_fragment:t1,lights_physical_fragment:n1,lights_physical_pars_fragment:i1,lights_fragment_begin:s1,lights_fragment_maps:r1,lights_fragment_end:o1,logdepthbuf_fragment:a1,logdepthbuf_pars_fragment:l1,logdepthbuf_pars_vertex:c1,logdepthbuf_vertex:u1,map_fragment:h1,map_pars_fragment:d1,map_particle_fragment:f1,map_particle_pars_fragment:p1,metalnessmap_fragment:m1,metalnessmap_pars_fragment:g1,morphinstance_vertex:x1,morphcolor_vertex:v1,morphnormal_vertex:_1,morphtarget_pars_vertex:y1,morphtarget_vertex:b1,normal_fragment_begin:M1,normal_fragment_maps:S1,normal_pars_fragment:E1,normal_pars_vertex:w1,normal_vertex:T1,normalmap_pars_fragment:A1,clearcoat_normal_fragment_begin:R1,clearcoat_normal_fragment_maps:C1,clearcoat_pars_fragment:P1,iridescence_pars_fragment:I1,opaque_fragment:L1,packing:D1,premultiplied_alpha_fragment:U1,project_vertex:N1,dithering_fragment:F1,dithering_pars_fragment:O1,roughnessmap_fragment:B1,roughnessmap_pars_fragment:z1,shadowmap_pars_fragment:k1,shadowmap_pars_vertex:H1,shadowmap_vertex:V1,shadowmask_pars_fragment:G1,skinbase_vertex:W1,skinning_pars_vertex:X1,skinning_vertex:q1,skinnormal_vertex:Y1,specularmap_fragment:Z1,specularmap_pars_fragment:$1,tonemapping_fragment:J1,tonemapping_pars_fragment:K1,transmission_fragment:j1,transmission_pars_fragment:Q1,uv_pars_fragment:ev,uv_pars_vertex:tv,uv_vertex:nv,worldpos_vertex:iv,background_vert:sv,background_frag:rv,backgroundCube_vert:ov,backgroundCube_frag:av,cube_vert:lv,cube_frag:cv,depth_vert:uv,depth_frag:hv,distanceRGBA_vert:dv,distanceRGBA_frag:fv,equirect_vert:pv,equirect_frag:mv,linedashed_vert:gv,linedashed_frag:xv,meshbasic_vert:vv,meshbasic_frag:_v,meshlambert_vert:yv,meshlambert_frag:bv,meshmatcap_vert:Mv,meshmatcap_frag:Sv,meshnormal_vert:Ev,meshnormal_frag:wv,meshphong_vert:Tv,meshphong_frag:Av,meshphysical_vert:Rv,meshphysical_frag:Cv,meshtoon_vert:Pv,meshtoon_frag:Iv,points_vert:Lv,points_frag:Dv,shadow_vert:Uv,shadow_frag:Nv,sprite_vert:Fv,sprite_frag:Ov},ue={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},pi={basic:{uniforms:Sn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Sn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new _e(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Sn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Sn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Sn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new _e(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Sn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Sn([ue.points,ue.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Sn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Sn([ue.common,ue.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Sn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Sn([ue.sprite,ue.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Sn([ue.common,ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Sn([ue.lights,ue.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};pi.physical={uniforms:Sn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Wa={r:0,b:0,g:0},Ls=new vi,Bv=new it;function zv(n,e,t,i,s,r,o){let a=new _e(0),l=r===!0?0:1,c,u,h=null,m=0,d=null;function v(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?t:e).get(M)),M}function x(_){let M=!1,b=v(_);b===null?f(a,l):b&&b.isColor&&(f(b,1),M=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(_,M){let b=v(M);b&&(b.isCubeTexture||b.mapping===Dl)?(u===void 0&&(u=new Ce(new _n(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Fr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ls.copy(M.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(Ls)),u.material.toneMapped=dt.getTransfer(b.colorSpace)!==wt,(h!==b||m!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,m=b.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ce(new Or(2,2),new qt({name:"BackgroundMaterial",uniforms:Fr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=dt.getTransfer(b.colorSpace)!==wt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||m!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,m=b.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,M){_.getRGB(Wa,nm(n)),i.buffers.color.setClear(Wa.r,Wa.g,Wa.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),l=M,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(a,l)},render:x,addToRenderList:p}}function kv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(S,D,H,N,X){let y=!1,F=h(N,H,D);r!==F&&(r=F,c(r.object)),y=d(S,N,H,X),y&&v(S,N,H,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(y||o)&&(o=!1,b(S,D,H,N),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,D,H){let N=H.wireframe===!0,X=i[S.id];X===void 0&&(X={},i[S.id]=X);let y=X[D.id];y===void 0&&(y={},X[D.id]=y);let F=y[N];return F===void 0&&(F=m(l()),y[N]=F),F}function m(S){let D=[],H=[],N=[];for(let X=0;X<t;X++)D[X]=0,H[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:N,object:S,attributes:{},index:null}}function d(S,D,H,N){let X=r.attributes,y=D.attributes,F=0,J=H.getAttributes();for(let G in J)if(J[G].location>=0){let j=X[G],he=y[G];if(he===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),j===void 0||j.attribute!==he||he&&j.data!==he.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function v(S,D,H,N){let X={},y=D.attributes,F=0,J=H.getAttributes();for(let G in J)if(J[G].location>=0){let j=y[G];j===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(j=S.instanceColor));let he={};he.attribute=j,j&&j.data&&(he.data=j.data),X[G]=he,F++}r.attributes=X,r.attributesNum=F,r.index=N}function x(){let S=r.newAttributes;for(let D=0,H=S.length;D<H;D++)S[D]=0}function p(S){f(S,0)}function f(S,D){let H=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;H[S]=1,N[S]===0&&(n.enableVertexAttribArray(S),N[S]=1),X[S]!==D&&(n.vertexAttribDivisor(S,D),X[S]=D)}function _(){let S=r.newAttributes,D=r.enabledAttributes;for(let H=0,N=D.length;H<N;H++)D[H]!==S[H]&&(n.disableVertexAttribArray(H),D[H]=0)}function M(S,D,H,N,X,y,F){F===!0?n.vertexAttribIPointer(S,D,H,X,y):n.vertexAttribPointer(S,D,H,N,X,y)}function b(S,D,H,N){x();let X=N.attributes,y=H.getAttributes(),F=D.defaultAttributeValues;for(let J in y){let G=y[J];if(G.location>=0){let re=X[J];if(re===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),re!==void 0){let j=re.normalized,he=re.itemSize,Be=e.get(re);if(Be===void 0)continue;let et=Be.buffer,K=Be.type,ae=Be.bytesPerElement,ye=K===n.INT||K===n.UNSIGNED_INT||re.gpuType===Oh;if(re.isInterleavedBufferAttribute){let de=re.data,Ne=de.stride,Ve=re.offset;if(de.isInstancedInterleavedBuffer){for(let nt=0;nt<G.locationSize;nt++)f(G.location+nt,de.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let nt=0;nt<G.locationSize;nt++)p(G.location+nt);n.bindBuffer(n.ARRAY_BUFFER,et);for(let nt=0;nt<G.locationSize;nt++)M(G.location+nt,he/G.locationSize,K,j,Ne*ae,(Ve+he/G.locationSize*nt)*ae,ye)}else{if(re.isInstancedBufferAttribute){for(let de=0;de<G.locationSize;de++)f(G.location+de,re.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let de=0;de<G.locationSize;de++)p(G.location+de);n.bindBuffer(n.ARRAY_BUFFER,et);for(let de=0;de<G.locationSize;de++)M(G.location+de,he/G.locationSize,K,j,he*ae,he/G.locationSize*de*ae,ye)}}else if(F!==void 0){let j=F[J];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(G.location,j);break;case 3:n.vertexAttrib3fv(G.location,j);break;case 4:n.vertexAttrib4fv(G.location,j);break;default:n.vertexAttrib1fv(G.location,j)}}}}_()}function P(){C();for(let S in i){let D=i[S];for(let H in D){let N=D[H];for(let X in N)u(N[X].object),delete N[X];delete D[H]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let D=i[S.id];for(let H in D){let N=D[H];for(let X in N)u(N[X].object),delete N[X];delete D[H]}delete i[S.id]}function R(S){for(let D in i){let H=i[D];if(H[S.id]===void 0)continue;let N=H[S.id];for(let X in N)u(N[X].object),delete N[X];delete H[S.id]}}function C(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Hv(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let v=0;v<h;v++)d+=u[v];t.update(d,i,1)}function l(c,u,h,m){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)o(c[v],u[v],m[v]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,m,0,h);let v=0;for(let x=0;x<h;x++)v+=u[x]*m[x];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Vv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ri&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===Gs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Bi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==mi&&!C)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:m,maxTextures:d,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:P,maxSamples:A}}function Gv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ui,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){let d=h.length!==0||m||i!==0||s;return s=m,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,m){t=u(h,m,0)},this.setState=function(h,m,d){let v=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,f=n.get(h);if(!s||v===null||v.length===0||r&&!p)r?u(null):c();else{let _=r?0:i,M=_*4,b=f.clippingState||null;l.value=b,b=u(v,m,M,d);for(let P=0;P!==M;++P)b[P]=t[P];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,m,d,v){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,v!==!0||p===null){let f=d+x*4,_=m.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<f)&&(p=new Float32Array(f));for(let M=0,b=d;M!==x;++M,b+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Wv(n){let e=new WeakMap;function t(o,a){return a===Mu?o.mapping=Ir:a===Su&&(o.mapping=Lr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Mu||a===Su)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new th(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Br=class extends pl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wr=4,sp=[.125,.215,.35,.446,.526,.582],Os=20,tu=new Br,rp=new _e,nu=null,iu=0,su=0,ru=!1,Us=(1+Math.sqrt(5))/2,Sr=1/Us,op=[new L(-Us,Sr,0),new L(Us,Sr,0),new L(-Sr,0,Us),new L(Sr,0,Us),new L(0,Us,-Sr),new L(0,Us,Sr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],zs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nu,iu,su),this._renderer.xr.enabled=ru,e.scissorTest=!1,Xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ir||e.mapping===Lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:Gs,format:ri,colorSpace:Zr,depthBuffer:!1},s=ap(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ap(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xv(r)),this._blurMaterial=qv(r,e,t)}return s}_compileMaterial(e){let t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,tu)}_sceneToCubeUV(e,t,i,s){let a=new hn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,m=u.toneMapping;u.getClearColor(rp),u.toneMapping=gi,u.autoClear=!1;let d=new fn({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),v=new Ce(new _n,d),x=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,x=!0):(d.color.copy(rp),x=!0);for(let f=0;f<6;f++){let _=f%3;_===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):_===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let M=this._cubeSize;Xa(s,_*M,f>2?M:0,M,M),u.setRenderTarget(s),x&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=m,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ir||e.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Xa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,tu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=op[(s-r-1)%op.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ce(this._lodPlanes[s],c),m=c.uniforms,d=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Os-1),x=r/v,p=isFinite(r)?1+Math.floor(u*x):Os;p>Os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Os}`);let f=[],_=0;for(let R=0;R<Os;++R){let C=R/x,E=Math.exp(-C*C/2);f.push(E),R===0?_+=E:R<p&&(_+=2*E)}for(let R=0;R<f.length;R++)f[R]=f[R]/_;m.envMap.value=e.texture,m.samples.value=p,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:M}=this;m.dTheta.value=v,m.mipInt.value=M-i;let b=this._sizeLods[s],P=3*b*(s>M-wr?s-M+wr:0),A=4*(this._cubeSize-b);Xa(t,P,A,3*b,2*b),l.setRenderTarget(t),l.render(h,tu)}};function Xv(n){let e=[],t=[],i=[],s=n,r=n-wr+1+sp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-wr?l=sp[o-n+wr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,m=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,v=6,x=3,p=2,f=1,_=new Float32Array(x*v*d),M=new Float32Array(p*v*d),b=new Float32Array(f*v*d);for(let A=0;A<d;A++){let R=A%3*2/3-1,C=A>2?0:-1,E=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];_.set(E,x*v*A),M.set(m,p*v*A);let S=[A,A,A,A,A,A];b.set(S,f*v*A)}let P=new pt;P.setAttribute("position",new Ft(_,x)),P.setAttribute("uv",new Ft(M,p)),P.setAttribute("faceIndex",new Ft(b,f)),e.push(P),s>wr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ap(n,e,t){let i=new vn(n,e,t);return i.texture.mapping=Dl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function qv(n,e,t){let i=new Float32Array(Os),s=new L(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function lp(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function cp(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Wh(){return`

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
	`}function Yv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Mu||l===Su,u=l===Ir||l===Lr;if(c||u){let h=e.get(a),m=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new zs(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new zs(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Zv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Io("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $v(n,e,t,i){let s={},r=new WeakMap;function o(h){let m=h.target;m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);for(let v in m.morphAttributes){let x=m.morphAttributes[v];for(let p=0,f=x.length;p<f;p++)e.remove(x[p])}m.removeEventListener("dispose",o),delete s[m.id];let d=r.get(m);d&&(e.remove(d),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(h,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function l(h){let m=h.attributes;for(let v in m)e.update(m[v],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let v in d){let x=d[v];for(let p=0,f=x.length;p<f;p++)e.update(x[p],n.ARRAY_BUFFER)}}function c(h){let m=[],d=h.index,v=h.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let M=0,b=_.length;M<b;M+=3){let P=_[M+0],A=_[M+1],R=_[M+2];m.push(P,A,A,R,R,P)}}else if(v!==void 0){let _=v.array;x=v.version;for(let M=0,b=_.length/3-1;M<b;M+=3){let P=M+0,A=M+1,R=M+2;m.push(P,A,A,R,R,P)}}else return;let p=new(em(m)?fl:dl)(m,1);p.version=x;let f=r.get(h);f&&e.remove(f),r.set(h,p)}function u(h){let m=r.get(h);if(m){let d=h.index;d!==null&&m.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Jv(n,e,t){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,d){n.drawElements(i,d,r,m*o),t.update(d,i,1)}function c(m,d,v){v!==0&&(n.drawElementsInstanced(i,d,r,m*o,v),t.update(d,i,v))}function u(m,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,m,0,v);let p=0;for(let f=0;f<v;f++)p+=d[f];t.update(p,i,1)}function h(m,d,v,x){if(v===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<m.length;f++)c(m[f]/o,d[f],x[f]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,m,0,x,0,v);let f=0;for(let _=0;_<v;_++)f+=d[_]*x[_];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Kv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jv(n,e,t){let i=new WeakMap,s=new Tt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,m=i.get(a);if(m===void 0||m.count!==h){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};m!==void 0&&m.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),v===!0&&(M=2),x===!0&&(M=3);let b=a.attributes.position.count*M,P=1;b>e.maxTextureSize&&(P=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*P*4*h),R=new ul(A,b,P,h);R.type=mi,R.needsUpdate=!0;let C=M*4;for(let S=0;S<h;S++){let D=p[S],H=f[S],N=_[S],X=b*P*4*S;for(let y=0;y<D.count;y++){let F=y*C;d===!0&&(s.fromBufferAttribute(D,y),A[X+F+0]=s.x,A[X+F+1]=s.y,A[X+F+2]=s.z,A[X+F+3]=0),v===!0&&(s.fromBufferAttribute(H,y),A[X+F+4]=s.x,A[X+F+5]=s.y,A[X+F+6]=s.z,A[X+F+7]=0),x===!0&&(s.fromBufferAttribute(N,y),A[X+F+8]=s.x,A[X+F+9]=s.y,A[X+F+10]=s.z,A[X+F+11]=N.itemSize===4?s.w:1)}}m={count:h,texture:R,size:new fe(b,P)},i.set(a,m),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let v=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function Qv(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var zr=class extends Fn{constructor(e,t,i,s,r,o,a,l,c,u=Ar){if(u!==Ar&&u!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ar&&(i=zi),i===void 0&&u===Nr&&(i=Ur),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Nn,this.minFilter=l!==void 0?l:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sm=new Fn,up=new zr(1,1),rm=new ul,om=new Oo,am=new ml,hp=[],dp=[],fp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function $r(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=hp[s];if(r===void 0&&(r=new Float32Array(s),hp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Nl(n,e){let t=dp[e];t===void 0&&(t=new Int32Array(e),dp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function e_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function s_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;mp.set(i),n.uniformMatrix2fv(this.addr,!1,mp),nn(t,i)}}function r_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;pp.set(i),n.uniformMatrix3fv(this.addr,!1,pp),nn(t,i)}}function o_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;fp.set(i),n.uniformMatrix4fv(this.addr,!1,fp),nn(t,i)}}function a_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function c_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function u_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function h_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function d_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function m_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(up.compareFunction=Qp,r=up):r=sm,t.setTexture2D(e||r,s)}function g_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||om,s)}function x_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||am,s)}function v_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||rm,s)}function __(n){switch(n){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return o_;case 5124:case 35670:return a_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return u_;case 5125:return h_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return v_}}function y_(n,e){n.uniform1fv(this.addr,e)}function b_(n,e){let t=$r(e,this.size,2);n.uniform2fv(this.addr,t)}function M_(n,e){let t=$r(e,this.size,3);n.uniform3fv(this.addr,t)}function S_(n,e){let t=$r(e,this.size,4);n.uniform4fv(this.addr,t)}function E_(n,e){let t=$r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function w_(n,e){let t=$r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function T_(n,e){let t=$r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function A_(n,e){n.uniform1iv(this.addr,e)}function R_(n,e){n.uniform2iv(this.addr,e)}function C_(n,e){n.uniform3iv(this.addr,e)}function P_(n,e){n.uniform4iv(this.addr,e)}function I_(n,e){n.uniform1uiv(this.addr,e)}function L_(n,e){n.uniform2uiv(this.addr,e)}function D_(n,e){n.uniform3uiv(this.addr,e)}function U_(n,e){n.uniform4uiv(this.addr,e)}function N_(n,e,t){let i=this.cache,s=e.length,r=Nl(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||sm,r[o])}function F_(n,e,t){let i=this.cache,s=e.length,r=Nl(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||om,r[o])}function O_(n,e,t){let i=this.cache,s=e.length,r=Nl(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||am,r[o])}function B_(n,e,t){let i=this.cache,s=e.length,r=Nl(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||rm,r[o])}function z_(n){switch(n){case 5126:return y_;case 35664:return b_;case 35665:return M_;case 35666:return S_;case 35674:return E_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return P_;case 5125:return I_;case 36294:return L_;case 36295:return D_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}var nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=__(t.type)}},ih=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z_(t.type)}},sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ou=/(\w+)(\])?(\[|\.)?/g;function gp(n,e){n.seq.push(e),n.map[e.id]=e}function k_(n,e,t){let i=n.name,s=i.length;for(ou.lastIndex=0;;){let r=ou.exec(i),o=ou.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gp(t,c===void 0?new nh(a,n,e):new ih(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new sh(a),gp(t,h)),t=h}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);k_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function xp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var H_=37297,V_=0;function G_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var vp=new qe;function W_(n){dt._getMatrix(vp,dt.workingColorSpace,n);let e=`mat3( ${vp.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Ul:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _p(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+G_(n.getShaderSource(e),o)}else return s}function X_(n,e){let t=W_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function q_(n,e){let t;switch(e){case xg:t="Linear";break;case vg:t="Reinhard";break;case _g:t="Cineon";break;case yg:t="ACESFilmic";break;case Mg:t="AgX";break;case Sg:t="Neutral";break;case bg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qa=new L;function Y_(){dt.getLuminanceCoefficients(qa);let n=qa.x.toFixed(4),e=qa.y.toFixed(4),t=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function $_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Lo(n){return n!==""}function yp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var K_=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(n){return n.replace(K_,Q_)}var j_=new Map;function Q_(n,e){let t=Je[e];if(t===void 0){let i=j_.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return rh(t)}var ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(n){return n.replace(ey,ty)}function ty(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ny(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function iy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ir:case Lr:e="ENVMAP_TYPE_CUBE";break;case Dl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Lr&&(e="ENVMAP_MODE_REFRACTION"),e}function ry(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hp:e="ENVMAP_BLENDING_MULTIPLY";break;case mg:e="ENVMAP_BLENDING_MIX";break;case gg:e="ENVMAP_BLENDING_ADD";break}return e}function oy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ay(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ny(t),c=iy(t),u=sy(t),h=ry(t),m=oy(t),d=Z_(t),v=$_(r),x=s.createProgram(),p,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Lo).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Lo).join(`
`),f.length>0&&(f+=`
`)):(p=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),f=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Je.tonemapping_pars_fragment:"",t.toneMapping!==gi?q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,X_("linearToOutputTexel",t.outputColorSpace),Y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),o=rh(o),o=yp(o,t),o=bp(o,t),a=rh(a),a=yp(a,t),a=bp(a,t),o=Mp(o),a=Mp(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===Of?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=_+p+o,b=_+f+a,P=xp(s,s.VERTEX_SHADER,M),A=xp(s,s.FRAGMENT_SHADER,b);s.attachShader(x,P),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(D){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(P).trim(),X=s.getShaderInfoLog(A).trim(),y=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,P,A);else{let J=_p(s,P,"vertex"),G=_p(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+J+`
`+G)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(N===""||X==="")&&(F=!1);F&&(D.diagnostics={runnable:y,programLog:H,vertexShader:{log:N,prefix:p},fragmentShader:{log:X,prefix:f}})}s.deleteShader(P),s.deleteShader(A),C=new Cr(s,x),E=J_(s,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,H_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=A,this}var ly=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ah(e),t.set(e,i)),i}},ah=class{constructor(e){this.id=ly++,this.code=e,this.usedTimes=0}};function cy(n,e,t,i,s,r,o){let a=new hl,l=new oh,c=new Set,u=[],h=s.logarithmicDepthBuffer,m=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,S,D,H,N){let X=H.fog,y=N.geometry,F=E.isMeshStandardMaterial?H.environment:null,J=(E.isMeshStandardMaterial?t:e).get(E.envMap||F),G=J&&J.mapping===Dl?J.image.height:null,re=v[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let j=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,he=j!==void 0?j.length:0,Be=0;y.morphAttributes.position!==void 0&&(Be=1),y.morphAttributes.normal!==void 0&&(Be=2),y.morphAttributes.color!==void 0&&(Be=3);let et,K,ae,ye;if(re){let Mt=pi[re];et=Mt.vertexShader,K=Mt.fragmentShader}else et=E.vertexShader,K=E.fragmentShader,l.update(E),ae=l.getVertexShaderID(E),ye=l.getFragmentShaderID(E);let de=n.getRenderTarget(),Ne=n.state.buffers.depth.getReversed(),Ve=N.isInstancedMesh===!0,nt=N.isBatchedMesh===!0,Gt=!!E.map,ut=!!E.matcap,$t=!!J,k=!!E.aoMap,Hn=!!E.lightMap,ot=!!E.bumpMap,at=!!E.normalMap,Fe=!!E.displacementMap,Dt=!!E.emissiveMap,Ue=!!E.metalnessMap,I=!!E.roughnessMap,w=E.anisotropy>0,W=E.clearcoat>0,ee=E.dispersion>0,ie=E.iridescence>0,Q=E.sheen>0,Ie=E.transmission>0,me=w&&!!E.anisotropyMap,be=W&&!!E.clearcoatMap,ht=W&&!!E.clearcoatNormalMap,oe=W&&!!E.clearcoatRoughnessMap,Me=ie&&!!E.iridescenceMap,Oe=ie&&!!E.iridescenceThicknessMap,ke=Q&&!!E.sheenColorMap,Se=Q&&!!E.sheenRoughnessMap,lt=!!E.specularMap,$e=!!E.specularColorMap,Pt=!!E.specularIntensityMap,O=Ie&&!!E.transmissionMap,pe=Ie&&!!E.thicknessMap,$=!!E.gradientMap,te=!!E.alphaMap,ve=E.alphaTest>0,ge=!!E.alphaHash,We=!!E.extensions,Xt=gi;E.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Xt=n.toneMapping);let mn={shaderID:re,shaderType:E.type,shaderName:E.name,vertexShader:et,fragmentShader:K,defines:E.defines,customVertexShaderID:ae,customFragmentShaderID:ye,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:nt,batchingColor:nt&&N._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&N.instanceColor!==null,instancingMorph:Ve&&N.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Zr,alphaToCoverage:!!E.alphaToCoverage,map:Gt,matcap:ut,envMap:$t,envMapMode:$t&&J.mapping,envMapCubeUVHeight:G,aoMap:k,lightMap:Hn,bumpMap:ot,normalMap:at,displacementMap:m&&Fe,emissiveMap:Dt,normalMapObjectSpace:at&&E.normalMapType===Ag,normalMapTangentSpace:at&&E.normalMapType===jp,metalnessMap:Ue,roughnessMap:I,anisotropy:w,anisotropyMap:me,clearcoat:W,clearcoatMap:be,clearcoatNormalMap:ht,clearcoatRoughnessMap:oe,dispersion:ee,iridescence:ie,iridescenceMap:Me,iridescenceThicknessMap:Oe,sheen:Q,sheenColorMap:ke,sheenRoughnessMap:Se,specularMap:lt,specularColorMap:$e,specularIntensityMap:Pt,transmission:Ie,transmissionMap:O,thicknessMap:pe,gradientMap:$,opaque:E.transparent===!1&&E.blending===Tr&&E.alphaToCoverage===!1,alphaMap:te,alphaTest:ve,alphaHash:ge,combine:E.combine,mapUv:Gt&&x(E.map.channel),aoMapUv:k&&x(E.aoMap.channel),lightMapUv:Hn&&x(E.lightMap.channel),bumpMapUv:ot&&x(E.bumpMap.channel),normalMapUv:at&&x(E.normalMap.channel),displacementMapUv:Fe&&x(E.displacementMap.channel),emissiveMapUv:Dt&&x(E.emissiveMap.channel),metalnessMapUv:Ue&&x(E.metalnessMap.channel),roughnessMapUv:I&&x(E.roughnessMap.channel),anisotropyMapUv:me&&x(E.anisotropyMap.channel),clearcoatMapUv:be&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Se&&x(E.sheenRoughnessMap.channel),specularMapUv:lt&&x(E.specularMap.channel),specularColorMapUv:$e&&x(E.specularColorMap.channel),specularIntensityMapUv:Pt&&x(E.specularIntensityMap.channel),transmissionMapUv:O&&x(E.transmissionMap.channel),thicknessMapUv:pe&&x(E.thicknessMap.channel),alphaMapUv:te&&x(E.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(at||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!y.attributes.uv&&(Gt||te),fog:!!X,useFog:E.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ne,skinning:N.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Be,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Gt&&E.map.isVideoTexture===!0&&dt.getTransfer(E.map.colorSpace)===wt,decodeVideoTextureEmissive:Dt&&E.emissiveMap.isVideoTexture===!0&&dt.getTransfer(E.emissiveMap.colorSpace)===wt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Rn,flipSided:E.side===dn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:We&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&E.extensions.multiDraw===!0||nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return mn.vertexUv1s=c.has(1),mn.vertexUv2s=c.has(2),mn.vertexUv3s=c.has(3),c.clear(),mn}function f(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)S.push(D),S.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(_(S,E),M(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function _(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function M(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function b(E){let S=v[E.type],D;if(S){let H=pi[S];D=Qg.clone(H.uniforms)}else D=E.uniforms;return D}function P(E,S){let D;for(let H=0,N=u.length;H<N;H++){let X=u[H];if(X.cacheKey===S){D=X,++D.usedTimes;break}}return D===void 0&&(D=new ay(n,S,E,r),u.push(D)),D}function A(E){if(--E.usedTimes===0){let S=u.indexOf(E);u[S]=u[u.length-1],u.pop(),E.destroy()}}function R(E){l.remove(E)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:b,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:u,dispose:C}}function uy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function hy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ep(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,m,d,v,x,p){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:m,material:d,groupOrder:v,renderOrder:h.renderOrder,z:x,group:p},n[e]=f):(f.id=h.id,f.object=h,f.geometry=m,f.material=d,f.groupOrder=v,f.renderOrder=h.renderOrder,f.z=x,f.group=p),e++,f}function a(h,m,d,v,x,p){let f=o(h,m,d,v,x,p);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):t.push(f)}function l(h,m,d,v,x,p){let f=o(h,m,d,v,x,p);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,m){t.length>1&&t.sort(h||hy),i.length>1&&i.sort(m||Ep),s.length>1&&s.sort(m||Ep)}function u(){for(let h=e,m=n.length;h<m;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function dy(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new wp,n.set(i,[o])):s>=r.length?(o=new wp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function fy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new _e};break;case"SpotLight":t={position:new L,direction:new L,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function py(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var my=0;function gy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function xy(n){let e=new fy,t=py(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new it,o=new it;function a(c){let u=0,h=0,m=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,v=0,x=0,p=0,f=0,_=0,M=0,b=0,P=0,A=0,R=0;c.sort(gy);for(let E=0,S=c.length;E<S;E++){let D=c[E],H=D.color,N=D.intensity,X=D.distance,y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=H.r*N,h+=H.g*N,m+=H.b*N;else if(D.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(D.sh.coefficients[F],N);R++}else if(D.isDirectionalLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,G=t.get(D);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=y,i.directionalShadowMatrix[d]=D.shadow.matrix,_++}i.directional[d]=F,d++}else if(D.isSpotLight){let F=e.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(H).multiplyScalar(N),F.distance=X,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,i.spot[x]=F;let J=D.shadow;if(D.map&&(i.spotLightMap[P]=D.map,P++,J.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[x]=J.matrix,D.castShadow){let G=t.get(D);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=y,b++}x++}else if(D.isRectAreaLight){let F=e.get(D);F.color.copy(H).multiplyScalar(N),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),i.rectArea[p]=F,p++}else if(D.isPointLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let J=D.shadow,G=t.get(D);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,i.pointShadow[v]=G,i.pointShadowMap[v]=y,i.pointShadowMatrix[v]=D.shadow.matrix,M++}i.point[v]=F,v++}else if(D.isHemisphereLight){let F=e.get(D);F.skyColor.copy(D.color).multiplyScalar(N),F.groundColor.copy(D.groundColor).multiplyScalar(N),i.hemi[f]=F,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=m;let C=i.hash;(C.directionalLength!==d||C.pointLength!==v||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==f||C.numDirectionalShadows!==_||C.numPointShadows!==M||C.numSpotShadows!==b||C.numSpotMaps!==P||C.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=b+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,C.directionalLength=d,C.pointLength=v,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=f,C.numDirectionalShadows=_,C.numPointShadows=M,C.numSpotShadows=b,C.numSpotMaps=P,C.numLightProbes=R,i.version=my++)}function l(c,u){let h=0,m=0,d=0,v=0,x=0,p=u.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let M=c[f];if(M.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(M.isSpotLight){let b=i.spot[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(M.isRectAreaLight){let b=i.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let b=i.point[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function Tp(n){let e=new xy(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function vy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Tp(n),e.set(s,[a])):r>=o.length?(a=new Tp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var lh=class extends Vi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ch=class extends Vi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},_y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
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
}`;function by(n,e,t){let i=new zo,s=new fe,r=new fe,o=new Tt,a=new lh({depthPacking:Tg}),l=new ch,c={},u=t.maxTextureSize,h={[us]:dn,[dn]:us,[Rn]:Rn},m=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:_y,fragmentShader:yy}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let v=new pt;v.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ce(v,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kp;let f=this.type;this.render=function(A,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let E=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),H=n.state;H.setBlending(cs),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let N=f!==Di&&this.type===Di,X=f===Di&&this.type!==Di;for(let y=0,F=A.length;y<F;y++){let J=A[y],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let re=G.getFrameExtents();if(s.multiply(re),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/re.x),s.x=r.x*re.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/re.y),s.y=r.y*re.y,G.mapSize.y=r.y)),G.map===null||N===!0||X===!0){let he=this.type!==Di?{minFilter:Nn,magFilter:Nn}:{};G.map!==null&&G.map.dispose(),G.map=new vn(s.x,s.y,he),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let j=G.getViewportCount();for(let he=0;he<j;he++){let Be=G.getViewport(he);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),H.viewport(o),G.updateMatrices(J,he),i=G.getFrustum(),b(R,C,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===Di&&_(G,C),G.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(E,S,D)};function _(A,R){let C=e.update(x);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new vn(s.x,s.y)),m.uniforms.shadow_pass.value=A.map.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,C,m,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,C,d,x,null)}function M(A,R,C,E){let S=null,D=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=C.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=S.uuid,N=R.uuid,X=c[H];X===void 0&&(X={},c[H]=X);let y=X[N];y===void 0&&(y=S.clone(),X[N]=y,R.addEventListener("dispose",P)),S=y}if(S.visible=R.visible,S.wireframe=R.wireframe,E===Di?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=n.properties.get(S);H.light=C}return S}function b(A,R,C,E,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Di)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let N=e.update(A),X=A.material;if(Array.isArray(X)){let y=N.groups;for(let F=0,J=y.length;F<J;F++){let G=y[F],re=X[G.materialIndex];if(re&&re.visible){let j=M(A,re,E,S);A.onBeforeShadow(n,A,R,C,N,j,G),n.renderBufferDirect(C,null,N,j,A,G),A.onAfterShadow(n,A,R,C,N,j,G)}}}else if(X.visible){let y=M(A,X,E,S);A.onBeforeShadow(n,A,R,C,N,y,null),n.renderBufferDirect(C,null,N,y,A,null),A.onAfterShadow(n,A,R,C,N,y,null)}}let H=A.children;for(let N=0,X=H.length;N<X;N++)b(H[N],R,C,E,S)}function P(A){A.target.removeEventListener("dispose",P);for(let C in c){let E=c[C],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var My={[mu]:gu,[xu]:yu,[vu]:bu,[Pr]:_u,[gu]:mu,[yu]:xu,[bu]:vu,[_u]:Pr};function Sy(n,e){function t(){let O=!1,pe=new Tt,$=null,te=new Tt(0,0,0,0);return{setMask:function(ve){$!==ve&&!O&&(n.colorMask(ve,ve,ve,ve),$=ve)},setLocked:function(ve){O=ve},setClear:function(ve,ge,We,Xt,mn){mn===!0&&(ve*=Xt,ge*=Xt,We*=Xt),pe.set(ve,ge,We,Xt),te.equals(pe)===!1&&(n.clearColor(ve,ge,We,Xt),te.copy(pe))},reset:function(){O=!1,$=null,te.set(-1,0,0,0)}}}function i(){let O=!1,pe=!1,$=null,te=null,ve=null;return{setReversed:function(ge){if(pe!==ge){let We=e.get("EXT_clip_control");pe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let Xt=ve;ve=null,this.setClear(Xt)}pe=ge},getReversed:function(){return pe},setTest:function(ge){ge?de(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(ge){$!==ge&&!O&&(n.depthMask(ge),$=ge)},setFunc:function(ge){if(pe&&(ge=My[ge]),te!==ge){switch(ge){case mu:n.depthFunc(n.NEVER);break;case gu:n.depthFunc(n.ALWAYS);break;case xu:n.depthFunc(n.LESS);break;case Pr:n.depthFunc(n.LEQUAL);break;case vu:n.depthFunc(n.EQUAL);break;case _u:n.depthFunc(n.GEQUAL);break;case yu:n.depthFunc(n.GREATER);break;case bu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=ge}},setLocked:function(ge){O=ge},setClear:function(ge){ve!==ge&&(pe&&(ge=1-ge),n.clearDepth(ge),ve=ge)},reset:function(){O=!1,$=null,te=null,ve=null,pe=!1}}}function s(){let O=!1,pe=null,$=null,te=null,ve=null,ge=null,We=null,Xt=null,mn=null;return{setTest:function(Mt){O||(Mt?de(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(Mt){pe!==Mt&&!O&&(n.stencilMask(Mt),pe=Mt)},setFunc:function(Mt,ei,Ti){($!==Mt||te!==ei||ve!==Ti)&&(n.stencilFunc(Mt,ei,Ti),$=Mt,te=ei,ve=Ti)},setOp:function(Mt,ei,Ti){(ge!==Mt||We!==ei||Xt!==Ti)&&(n.stencilOp(Mt,ei,Ti),ge=Mt,We=ei,Xt=Ti)},setLocked:function(Mt){O=Mt},setClear:function(Mt){mn!==Mt&&(n.clearStencil(Mt),mn=Mt)},reset:function(){O=!1,pe=null,$=null,te=null,ve=null,ge=null,We=null,Xt=null,mn=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},m=new WeakMap,d=[],v=null,x=!1,p=null,f=null,_=null,M=null,b=null,P=null,A=null,R=new _e(0,0,0),C=0,E=!1,S=null,D=null,H=null,N=null,X=null,y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,J=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=J>=2);let re=null,j={},he=n.getParameter(n.SCISSOR_BOX),Be=n.getParameter(n.VIEWPORT),et=new Tt().fromArray(he),K=new Tt().fromArray(Be);function ae(O,pe,$,te){let ve=new Uint8Array(4),ge=n.createTexture();n.bindTexture(O,ge),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<$;We++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,te,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(pe+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ge}let ye={};ye[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(n.DEPTH_TEST),o.setFunc(Pr),ot(!1),at(Cf),de(n.CULL_FACE),k(cs);function de(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function Ne(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Ve(O,pe){return h[O]!==pe?(n.bindFramebuffer(O,pe),h[O]=pe,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=pe),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function nt(O,pe){let $=d,te=!1;if(O){$=m.get(pe),$===void 0&&($=[],m.set(pe,$));let ve=O.textures;if($.length!==ve.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,We=ve.length;ge<We;ge++)$[ge]=n.COLOR_ATTACHMENT0+ge;$.length=ve.length,te=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,te=!0);te&&n.drawBuffers($)}function Gt(O){return v!==O?(n.useProgram(O),v=O,!0):!1}let ut={[Ns]:n.FUNC_ADD,[j0]:n.FUNC_SUBTRACT,[Q0]:n.FUNC_REVERSE_SUBTRACT};ut[eg]=n.MIN,ut[tg]=n.MAX;let $t={[ng]:n.ZERO,[ig]:n.ONE,[sg]:n.SRC_COLOR,[fu]:n.SRC_ALPHA,[ug]:n.SRC_ALPHA_SATURATE,[lg]:n.DST_COLOR,[og]:n.DST_ALPHA,[rg]:n.ONE_MINUS_SRC_COLOR,[pu]:n.ONE_MINUS_SRC_ALPHA,[cg]:n.ONE_MINUS_DST_COLOR,[ag]:n.ONE_MINUS_DST_ALPHA,[hg]:n.CONSTANT_COLOR,[dg]:n.ONE_MINUS_CONSTANT_COLOR,[fg]:n.CONSTANT_ALPHA,[pg]:n.ONE_MINUS_CONSTANT_ALPHA};function k(O,pe,$,te,ve,ge,We,Xt,mn,Mt){if(O===cs){x===!0&&(Ne(n.BLEND),x=!1);return}if(x===!1&&(de(n.BLEND),x=!0),O!==K0){if(O!==p||Mt!==E){if((f!==Ns||b!==Ns)&&(n.blendEquation(n.FUNC_ADD),f=Ns,b=Ns),Mt)switch(O){case Tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xn:n.blendFunc(n.ONE,n.ONE);break;case Pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case If:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case If:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,M=null,P=null,A=null,R.set(0,0,0),C=0,p=O,E=Mt}return}ve=ve||pe,ge=ge||$,We=We||te,(pe!==f||ve!==b)&&(n.blendEquationSeparate(ut[pe],ut[ve]),f=pe,b=ve),($!==_||te!==M||ge!==P||We!==A)&&(n.blendFuncSeparate($t[$],$t[te],$t[ge],$t[We]),_=$,M=te,P=ge,A=We),(Xt.equals(R)===!1||mn!==C)&&(n.blendColor(Xt.r,Xt.g,Xt.b,mn),R.copy(Xt),C=mn),p=O,E=!1}function Hn(O,pe){O.side===Rn?Ne(n.CULL_FACE):de(n.CULL_FACE);let $=O.side===dn;pe&&($=!$),ot($),O.blending===Tr&&O.transparent===!1?k(cs):k(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let te=O.stencilWrite;a.setTest(te),te&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Dt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(O){S!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),S=O)}function at(O){O!==$0?(de(n.CULL_FACE),O!==D&&(O===Cf?n.cullFace(n.BACK):O===J0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),D=O}function Fe(O){O!==H&&(F&&n.lineWidth(O),H=O)}function Dt(O,pe,$){O?(de(n.POLYGON_OFFSET_FILL),(N!==pe||X!==$)&&(n.polygonOffset(pe,$),N=pe,X=$)):Ne(n.POLYGON_OFFSET_FILL)}function Ue(O){O?de(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function I(O){O===void 0&&(O=n.TEXTURE0+y-1),re!==O&&(n.activeTexture(O),re=O)}function w(O,pe,$){$===void 0&&(re===null?$=n.TEXTURE0+y-1:$=re);let te=j[$];te===void 0&&(te={type:void 0,texture:void 0},j[$]=te),(te.type!==O||te.texture!==pe)&&(re!==$&&(n.activeTexture($),re=$),n.bindTexture(O,pe||ye[O]),te.type=O,te.texture=pe)}function W(){let O=j[re];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ee(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Oe(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ke(O){et.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),et.copy(O))}function Se(O){K.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),K.copy(O))}function lt(O,pe){let $=c.get(pe);$===void 0&&($=new WeakMap,c.set(pe,$));let te=$.get(O);te===void 0&&(te=n.getUniformBlockIndex(pe,O.name),$.set(O,te))}function $e(O,pe){let te=c.get(pe).get(O);l.get(pe)!==te&&(n.uniformBlockBinding(pe,te,O.__bindingPointIndex),l.set(pe,te))}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},re=null,j={},h={},m=new WeakMap,d=[],v=null,x=!1,p=null,f=null,_=null,M=null,b=null,P=null,A=null,R=new _e(0,0,0),C=0,E=!1,S=null,D=null,H=null,N=null,X=null,et.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Ne,bindFramebuffer:Ve,drawBuffers:nt,useProgram:Gt,setBlending:k,setMaterial:Hn,setFlipSided:ot,setCullFace:at,setLineWidth:Fe,setPolygonOffset:Dt,setScissorTest:Ue,activeTexture:I,bindTexture:w,unbindTexture:W,compressedTexImage2D:ee,compressedTexImage3D:ie,texImage2D:Me,texImage3D:Oe,updateUBOMapping:lt,uniformBlockBinding:$e,texStorage2D:ht,texStorage3D:oe,texSubImage2D:Q,texSubImage3D:Ie,compressedTexSubImage2D:me,compressedTexSubImage3D:be,scissor:ke,viewport:Se,reset:Pt}}function Ap(n,e,t,i){let s=Ey(i);switch(t){case qp:return n*e;case Zp:return n*e;case $p:return n*e*2;case Xo:return n*e/s.components*s.byteLength;case kh:return n*e/s.components*s.byteLength;case Jp:return n*e*2/s.components*s.byteLength;case Hh:return n*e*2/s.components*s.byteLength;case Yp:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case Vh:return n*e*4/s.components*s.byteLength;case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nl:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tu:case Ru:return Math.max(n,16)*Math.max(e,8)/4;case wu:case Au:return Math.max(n,8)*Math.max(e,8)/2;case Cu:case Pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Du:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Uu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ku:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Xu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sl:case qu:case Yu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kp:case Zu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $u:case Ju:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ey(n){switch(n){case Bi:case Gp:return{byteLength:1,components:1};case Fo:case Wp:case Gs:return{byteLength:2,components:1};case Bh:case zh:return{byteLength:2,components:4};case zi:case Oh:case mi:return{byteLength:4,components:1};case Xp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function wy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,u=new WeakMap,h,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,w){return d?new OffscreenCanvas(I,w):ll("canvas")}function x(I,w,W){let ee=1,ie=Ue(I);if((ie.width>W||ie.height>W)&&(ee=W/Math.max(ie.width,ie.height)),ee<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(ee*ie.width),Ie=Math.floor(ee*ie.height);h===void 0&&(h=v(Q,Ie));let me=w?v(Q,Ie):h;return me.width=Q,me.height=Ie,me.getContext("2d").drawImage(I,0,0,Q,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Q+"x"+Ie+")."),me}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function p(I){return I.generateMipmaps}function f(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,w,W,ee,ie=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=w;if(w===n.RED&&(W===n.FLOAT&&(Q=n.R32F),W===n.HALF_FLOAT&&(Q=n.R16F),W===n.UNSIGNED_BYTE&&(Q=n.R8)),w===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.R8UI),W===n.UNSIGNED_SHORT&&(Q=n.R16UI),W===n.UNSIGNED_INT&&(Q=n.R32UI),W===n.BYTE&&(Q=n.R8I),W===n.SHORT&&(Q=n.R16I),W===n.INT&&(Q=n.R32I)),w===n.RG&&(W===n.FLOAT&&(Q=n.RG32F),W===n.HALF_FLOAT&&(Q=n.RG16F),W===n.UNSIGNED_BYTE&&(Q=n.RG8)),w===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RG8UI),W===n.UNSIGNED_SHORT&&(Q=n.RG16UI),W===n.UNSIGNED_INT&&(Q=n.RG32UI),W===n.BYTE&&(Q=n.RG8I),W===n.SHORT&&(Q=n.RG16I),W===n.INT&&(Q=n.RG32I)),w===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),W===n.UNSIGNED_INT&&(Q=n.RGB32UI),W===n.BYTE&&(Q=n.RGB8I),W===n.SHORT&&(Q=n.RGB16I),W===n.INT&&(Q=n.RGB32I)),w===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),W===n.UNSIGNED_INT&&(Q=n.RGBA32UI),W===n.BYTE&&(Q=n.RGBA8I),W===n.SHORT&&(Q=n.RGBA16I),W===n.INT&&(Q=n.RGBA32I)),w===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),w===n.RGBA){let Ie=ie?Ul:dt.getTransfer(ee);W===n.FLOAT&&(Q=n.RGBA32F),W===n.HALF_FLOAT&&(Q=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Q=Ie===wt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function b(I,w){let W;return I?w===null||w===zi||w===Ur?W=n.DEPTH24_STENCIL8:w===mi?W=n.DEPTH32F_STENCIL8:w===Fo&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zi||w===Ur?W=n.DEPTH_COMPONENT24:w===mi?W=n.DEPTH_COMPONENT32F:w===Fo&&(W=n.DEPTH_COMPONENT16),W}function P(I,w){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Nn&&I.minFilter!==En?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function A(I){let w=I.target;w.removeEventListener("dispose",A),C(w),w.isVideoTexture&&u.delete(w)}function R(I){let w=I.target;w.removeEventListener("dispose",R),S(w)}function C(I){let w=i.get(I);if(w.__webglInit===void 0)return;let W=I.source,ee=m.get(W);if(ee){let ie=ee[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&E(I),Object.keys(ee).length===0&&m.delete(W)}i.remove(I)}function E(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let W=I.source,ee=m.get(W);delete ee[w.__cacheKey],o.memory.textures--}function S(I){let w=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let ie=0;ie<w.__webglFramebuffer[ee].length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[ee][ie]);else n.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)n.deleteFramebuffer(w.__webglFramebuffer[ee]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=I.textures;for(let ee=0,ie=W.length;ee<ie;ee++){let Q=i.get(W[ee]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(W[ee])}i.remove(I)}let D=0;function H(){D=0}function N(){let I=D;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function X(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function y(I,w){let W=i.get(I);if(I.isVideoTexture&&Fe(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let ee=I.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,I,w);return}}t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+w)}function F(I,w){let W=i.get(I);if(I.version>0&&W.__version!==I.version){K(W,I,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+w)}function J(I,w){let W=i.get(I);if(I.version>0&&W.__version!==I.version){K(W,I,w);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+w)}function G(I,w){let W=i.get(I);if(I.version>0&&W.__version!==I.version){ae(W,I,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+w)}let re={[Dr]:n.REPEAT,[Bs]:n.CLAMP_TO_EDGE,[Eu]:n.MIRRORED_REPEAT},j={[Nn]:n.NEAREST,[Eg]:n.NEAREST_MIPMAP_NEAREST,[Ta]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[Ic]:n.LINEAR_MIPMAP_NEAREST,[Ni]:n.LINEAR_MIPMAP_LINEAR},he={[Rg]:n.NEVER,[Ug]:n.ALWAYS,[Cg]:n.LESS,[Qp]:n.LEQUAL,[Pg]:n.EQUAL,[Dg]:n.GEQUAL,[Ig]:n.GREATER,[Lg]:n.NOTEQUAL};function Be(I,w){if(w.type===mi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===En||w.magFilter===Ic||w.magFilter===Ta||w.magFilter===Ni||w.minFilter===En||w.minFilter===Ic||w.minFilter===Ta||w.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,re[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,re[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,re[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,j[w.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,j[w.minFilter]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,he[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nn||w.minFilter!==Ta&&w.minFilter!==Ni||w.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function et(I,w){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",A));let ee=w.source,ie=m.get(ee);ie===void 0&&(ie={},m.set(ee,ie));let Q=X(w);if(Q!==I.__cacheKey){ie[Q]===void 0&&(ie[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[Q].usedTimes++;let Ie=ie[I.__cacheKey];Ie!==void 0&&(ie[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&E(w)),I.__cacheKey=Q,I.__webglTexture=ie[Q].texture}return W}function K(I,w,W){let ee=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=n.TEXTURE_3D);let ie=et(I,w),Q=w.source;t.bindTexture(ee,I.__webglTexture,n.TEXTURE0+W);let Ie=i.get(Q);if(Q.version!==Ie.__version||ie===!0){t.activeTexture(n.TEXTURE0+W);let me=dt.getPrimaries(dt.workingColorSpace),be=w.colorSpace===ls?null:dt.getPrimaries(w.colorSpace),ht=w.colorSpace===ls||me===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let oe=x(w.image,!1,s.maxTextureSize);oe=Dt(w,oe);let Me=r.convert(w.format,w.colorSpace),Oe=r.convert(w.type),ke=M(w.internalFormat,Me,Oe,w.colorSpace,w.isVideoTexture);Be(ee,w);let Se,lt=w.mipmaps,$e=w.isVideoTexture!==!0,Pt=Ie.__version===void 0||ie===!0,O=Q.dataReady,pe=P(w,oe);if(w.isDepthTexture)ke=b(w.format===Nr,w.type),Pt&&($e?t.texStorage2D(n.TEXTURE_2D,1,ke,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,ke,oe.width,oe.height,0,Me,Oe,null));else if(w.isDataTexture)if(lt.length>0){$e&&Pt&&t.texStorage2D(n.TEXTURE_2D,pe,ke,lt[0].width,lt[0].height);for(let $=0,te=lt.length;$<te;$++)Se=lt[$],$e?O&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Se.width,Se.height,Me,Oe,Se.data):t.texImage2D(n.TEXTURE_2D,$,ke,Se.width,Se.height,0,Me,Oe,Se.data);w.generateMipmaps=!1}else $e?(Pt&&t.texStorage2D(n.TEXTURE_2D,pe,ke,oe.width,oe.height),O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe.width,oe.height,Me,Oe,oe.data)):t.texImage2D(n.TEXTURE_2D,0,ke,oe.width,oe.height,0,Me,Oe,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){$e&&Pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ke,lt[0].width,lt[0].height,oe.depth);for(let $=0,te=lt.length;$<te;$++)if(Se=lt[$],w.format!==ri)if(Me!==null)if($e){if(O)if(w.layerUpdates.size>0){let ve=Ap(Se.width,Se.height,w.format,w.type);for(let ge of w.layerUpdates){let We=Se.data.subarray(ge*ve/Se.data.BYTES_PER_ELEMENT,(ge+1)*ve/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,ge,Se.width,Se.height,1,Me,We)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Se.width,Se.height,oe.depth,Me,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,ke,Se.width,Se.height,oe.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Se.width,Se.height,oe.depth,Me,Oe,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,ke,Se.width,Se.height,oe.depth,0,Me,Oe,Se.data)}else{$e&&Pt&&t.texStorage2D(n.TEXTURE_2D,pe,ke,lt[0].width,lt[0].height);for(let $=0,te=lt.length;$<te;$++)Se=lt[$],w.format!==ri?Me!==null?$e?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,$,ke,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?O&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Se.width,Se.height,Me,Oe,Se.data):t.texImage2D(n.TEXTURE_2D,$,ke,Se.width,Se.height,0,Me,Oe,Se.data)}else if(w.isDataArrayTexture)if($e){if(Pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ke,oe.width,oe.height,oe.depth),O)if(w.layerUpdates.size>0){let $=Ap(oe.width,oe.height,w.format,w.type);for(let te of w.layerUpdates){let ve=oe.data.subarray(te*$/oe.data.BYTES_PER_ELEMENT,(te+1)*$/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,oe.width,oe.height,1,Me,Oe,ve)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,Oe,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,oe.width,oe.height,oe.depth,0,Me,Oe,oe.data);else if(w.isData3DTexture)$e?(Pt&&t.texStorage3D(n.TEXTURE_3D,pe,ke,oe.width,oe.height,oe.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,Oe,oe.data)):t.texImage3D(n.TEXTURE_3D,0,ke,oe.width,oe.height,oe.depth,0,Me,Oe,oe.data);else if(w.isFramebufferTexture){if(Pt)if($e)t.texStorage2D(n.TEXTURE_2D,pe,ke,oe.width,oe.height);else{let $=oe.width,te=oe.height;for(let ve=0;ve<pe;ve++)t.texImage2D(n.TEXTURE_2D,ve,ke,$,te,0,Me,Oe,null),$>>=1,te>>=1}}else if(lt.length>0){if($e&&Pt){let $=Ue(lt[0]);t.texStorage2D(n.TEXTURE_2D,pe,ke,$.width,$.height)}for(let $=0,te=lt.length;$<te;$++)Se=lt[$],$e?O&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Me,Oe,Se):t.texImage2D(n.TEXTURE_2D,$,ke,Me,Oe,Se);w.generateMipmaps=!1}else if($e){if(Pt){let $=Ue(oe);t.texStorage2D(n.TEXTURE_2D,pe,ke,$.width,$.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Oe,oe)}else t.texImage2D(n.TEXTURE_2D,0,ke,Me,Oe,oe);p(w)&&f(ee),Ie.__version=Q.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ae(I,w,W){if(w.image.length!==6)return;let ee=et(I,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+W);let Q=i.get(ie);if(ie.version!==Q.__version||ee===!0){t.activeTexture(n.TEXTURE0+W);let Ie=dt.getPrimaries(dt.workingColorSpace),me=w.colorSpace===ls?null:dt.getPrimaries(w.colorSpace),be=w.colorSpace===ls||Ie===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ht=w.isCompressedTexture||w.image[0].isCompressedTexture,oe=w.image[0]&&w.image[0].isDataTexture,Me=[];for(let te=0;te<6;te++)!ht&&!oe?Me[te]=x(w.image[te],!0,s.maxCubemapSize):Me[te]=oe?w.image[te].image:w.image[te],Me[te]=Dt(w,Me[te]);let Oe=Me[0],ke=r.convert(w.format,w.colorSpace),Se=r.convert(w.type),lt=M(w.internalFormat,ke,Se,w.colorSpace),$e=w.isVideoTexture!==!0,Pt=Q.__version===void 0||ee===!0,O=ie.dataReady,pe=P(w,Oe);Be(n.TEXTURE_CUBE_MAP,w);let $;if(ht){$e&&Pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,lt,Oe.width,Oe.height);for(let te=0;te<6;te++){$=Me[te].mipmaps;for(let ve=0;ve<$.length;ve++){let ge=$[ve];w.format!==ri?ke!==null?$e?O&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,0,0,ge.width,ge.height,ke,ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,lt,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,0,0,ge.width,ge.height,ke,Se,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,lt,ge.width,ge.height,0,ke,Se,ge.data)}}}else{if($=w.mipmaps,$e&&Pt){$.length>0&&pe++;let te=Ue(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,lt,te.width,te.height)}for(let te=0;te<6;te++)if(oe){$e?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Me[te].width,Me[te].height,ke,Se,Me[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,lt,Me[te].width,Me[te].height,0,ke,Se,Me[te].data);for(let ve=0;ve<$.length;ve++){let We=$[ve].image[te].image;$e?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,0,0,We.width,We.height,ke,Se,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,lt,We.width,We.height,0,ke,Se,We.data)}}else{$e?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ke,Se,Me[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,lt,ke,Se,Me[te]);for(let ve=0;ve<$.length;ve++){let ge=$[ve];$e?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,0,0,ke,Se,ge.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,lt,ke,Se,ge.image[te])}}}p(w)&&f(n.TEXTURE_CUBE_MAP),Q.__version=ie.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ye(I,w,W,ee,ie,Q){let Ie=r.convert(W.format,W.colorSpace),me=r.convert(W.type),be=M(W.internalFormat,Ie,me,W.colorSpace),ht=i.get(w),oe=i.get(W);if(oe.__renderTarget=w,!ht.__hasExternalTextures){let Me=Math.max(1,w.width>>Q),Oe=Math.max(1,w.height>>Q);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Q,be,Me,Oe,w.depth,0,Ie,me,null):t.texImage2D(ie,Q,be,Me,Oe,0,Ie,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),at(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ie,oe.__webglTexture,0,ot(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ie,oe.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(I,w,W){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let ee=w.depthTexture,ie=ee&&ee.isDepthTexture?ee.type:null,Q=b(w.stencilBuffer,ie),Ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=ot(w);at(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,Q,w.width,w.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,Q,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Q,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,I)}else{let ee=w.textures;for(let ie=0;ie<ee.length;ie++){let Q=ee[ie],Ie=r.convert(Q.format,Q.colorSpace),me=r.convert(Q.type),be=M(Q.internalFormat,Ie,me,Q.colorSpace),ht=ot(w);W&&at(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,be,w.width,w.height):at(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,be,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,be,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(w.depthTexture);ee.__renderTarget=w,(!ee.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),y(w.depthTexture,0);let ie=ee.__webglTexture,Q=ot(w);if(w.depthTexture.format===Ar)at(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(w.depthTexture.format===Nr)at(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ve(I){let w=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ee=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",ie)};ee.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=ee}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Ne(w.__webglFramebuffer,I)}else if(W){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=n.createRenderbuffer(),de(w.__webglDepthbuffer[ee],I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),de(w.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(I,w,W){let ee=i.get(I);w!==void 0&&ye(ee.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ve(I)}function Gt(I){let w=I.texture,W=i.get(I),ee=i.get(w);I.addEventListener("dispose",R);let ie=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Ie=ie.length>1;if(Ie||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=w.version,o.memory.textures++),Q){W.__webglFramebuffer=[];for(let me=0;me<6;me++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[me]=[];for(let be=0;be<w.mipmaps.length;be++)W.__webglFramebuffer[me][be]=n.createFramebuffer()}else W.__webglFramebuffer[me]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let me=0;me<w.mipmaps.length;me++)W.__webglFramebuffer[me]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let me=0,be=ie.length;me<be;me++){let ht=i.get(ie[me]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&at(I)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let me=0;me<ie.length;me++){let be=ie[me];W.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[me]);let ht=r.convert(be.format,be.colorSpace),oe=r.convert(be.type),Me=M(be.internalFormat,ht,oe,be.colorSpace,I.isXRRenderTarget===!0),Oe=ot(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Me,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,W.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),de(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Be(n.TEXTURE_CUBE_MAP,w);for(let me=0;me<6;me++)if(w.mipmaps&&w.mipmaps.length>0)for(let be=0;be<w.mipmaps.length;be++)ye(W.__webglFramebuffer[me][be],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,be);else ye(W.__webglFramebuffer[me],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);p(w)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let me=0,be=ie.length;me<be;me++){let ht=ie[me],oe=i.get(ht);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture),Be(n.TEXTURE_2D,ht),ye(W.__webglFramebuffer,I,ht,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,0),p(ht)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(me=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,ee.__webglTexture),Be(me,w),w.mipmaps&&w.mipmaps.length>0)for(let be=0;be<w.mipmaps.length;be++)ye(W.__webglFramebuffer[be],I,w,n.COLOR_ATTACHMENT0,me,be);else ye(W.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,me,0);p(w)&&f(me),t.unbindTexture()}I.depthBuffer&&Ve(I)}function ut(I){let w=I.textures;for(let W=0,ee=w.length;W<ee;W++){let ie=w[W];if(p(ie)){let Q=_(I),Ie=i.get(ie).__webglTexture;t.bindTexture(Q,Ie),f(Q),t.unbindTexture()}}}let $t=[],k=[];function Hn(I){if(I.samples>0){if(at(I)===!1){let w=I.textures,W=I.width,ee=I.height,ie=n.COLOR_BUFFER_BIT,Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(I),me=w.length>1;if(me)for(let be=0;be<w.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let be=0;be<w.length;be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[be]);let ht=i.get(w[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,W,ee,0,0,W,ee,ie,n.NEAREST),l===!0&&($t.length=0,k.length=0,$t.push(n.COLOR_ATTACHMENT0+be),I.depthBuffer&&I.resolveDepthBuffer===!1&&($t.push(Q),k.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let be=0;be<w.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[be]);let ht=i.get(w[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,ht,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ot(I){return Math.min(s.maxSamples,I.samples)}function at(I){let w=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Fe(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Dt(I,w){let W=I.colorSpace,ee=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Zr&&W!==ls&&(dt.getTransfer(W)===wt?(ee!==ri||ie!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=H,this.setTexture2D=y,this.setTexture2DArray=F,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=nt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=Hn,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=at}function Ty(n,e){function t(i,s=ls){let r,o=dt.getTransfer(s);if(i===Bi)return n.UNSIGNED_BYTE;if(i===Bh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gp)return n.BYTE;if(i===Wp)return n.SHORT;if(i===Fo)return n.UNSIGNED_SHORT;if(i===Oh)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===Gs)return n.HALF_FLOAT;if(i===qp)return n.ALPHA;if(i===Yp)return n.RGB;if(i===ri)return n.RGBA;if(i===Zp)return n.LUMINANCE;if(i===$p)return n.LUMINANCE_ALPHA;if(i===Ar)return n.DEPTH_COMPONENT;if(i===Nr)return n.DEPTH_STENCIL;if(i===Xo)return n.RED;if(i===kh)return n.RED_INTEGER;if(i===Jp)return n.RG;if(i===Hh)return n.RG_INTEGER;if(i===Vh)return n.RGBA_INTEGER;if(i===el||i===tl||i===nl||i===il)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===el)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===el)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wu||i===Tu||i===Au||i===Ru)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Au)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ru)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cu||i===Pu||i===Iu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cu||i===Pu)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Iu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Lu||i===Du||i===Uu||i===Nu||i===Fu||i===Ou||i===Bu||i===zu||i===ku||i===Hu||i===Vu||i===Gu||i===Wu||i===Xu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Lu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Du)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ou)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ku)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sl||i===qu||i===Yu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===sl)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kp||i===Zu||i===$u||i===Ju)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$u)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ju)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var uh=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Wt=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ay={type:"move"},Do=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),f=this._getHandJoint(c,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),d=.02,v=.005;c.inputState.pinching&&m>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ay)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Fn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new qt({vertexShader:Ry,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ce(new Or(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends hs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,m=null,d=null,v=null,x=new hh,p=t.getContextAttributes(),f=null,_=null,M=[],b=[],P=new fe,A=null,R=new hn;R.viewport=new Tt;let C=new hn;C.viewport=new Tt;let E=[R,C],S=new uh,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=M[K];return ae===void 0&&(ae=new Do,M[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=M[K];return ae===void 0&&(ae=new Do,M[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=M[K];return ae===void 0&&(ae=new Do,M[K]=ae),ae.getHandSpace()};function N(K){let ae=b.indexOf(K.inputSource);if(ae===-1)return;let ye=M[ae];ye!==void 0&&(ye.update(K.inputSource,K.frame,c||o),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",y);for(let K=0;K<M.length;K++){let ae=b[K];ae!==null&&(b[K]=null,M[K].disconnect(ae))}D=null,H=null,x.reset(),e.setRenderTarget(f),d=null,m=null,h=null,s=null,_=null,et.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",X),s.addEventListener("inputsourceschange",y),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let ae={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new vn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ae=null,ye=null,de=null;p.depth&&(de=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=p.stencil?Nr:Ar,ye=p.stencil?Ur:zi);let Ne={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};h=new XRWebGLBinding(s,t),m=h.createProjectionLayer(Ne),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),_=new vn(m.textureWidth,m.textureHeight,{format:ri,type:Bi,depthTexture:new zr(m.textureWidth,m.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function y(K){for(let ae=0;ae<K.removed.length;ae++){let ye=K.removed[ae],de=b.indexOf(ye);de>=0&&(b[de]=null,M[de].disconnect(ye))}for(let ae=0;ae<K.added.length;ae++){let ye=K.added[ae],de=b.indexOf(ye);if(de===-1){for(let Ve=0;Ve<M.length;Ve++)if(Ve>=b.length){b.push(ye),de=Ve;break}else if(b[Ve]===null){b[Ve]=ye,de=Ve;break}if(de===-1)break}let Ne=M[de];Ne&&Ne.connect(ye)}}let F=new L,J=new L;function G(K,ae,ye){F.setFromMatrixPosition(ae.matrixWorld),J.setFromMatrixPosition(ye.matrixWorld);let de=F.distanceTo(J),Ne=ae.projectionMatrix.elements,Ve=ye.projectionMatrix.elements,nt=Ne[14]/(Ne[10]-1),Gt=Ne[14]/(Ne[10]+1),ut=(Ne[9]+1)/Ne[5],$t=(Ne[9]-1)/Ne[5],k=(Ne[8]-1)/Ne[0],Hn=(Ve[8]+1)/Ve[0],ot=nt*k,at=nt*Hn,Fe=de/(-k+Hn),Dt=Fe*-k;if(ae.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Dt),K.translateZ(Fe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ne[10]===-1)K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let Ue=nt+Fe,I=Gt+Fe,w=ot-Dt,W=at+(de-Dt),ee=ut*Gt/I*Ue,ie=$t*Gt/I*Ue;K.projectionMatrix.makePerspective(w,W,ee,ie,Ue,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function re(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ae=K.near,ye=K.far;x.texture!==null&&(x.depthNear>0&&(ae=x.depthNear),x.depthFar>0&&(ye=x.depthFar)),S.near=C.near=R.near=ae,S.far=C.far=R.far=ye,(D!==S.near||H!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,H=S.far),R.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,S.layers.mask=R.layers.mask|C.layers.mask;let de=K.parent,Ne=S.cameras;re(S,de);for(let Ve=0;Ve<Ne.length;Ve++)re(Ne[Ve],de);Ne.length===2?G(S,R,C):S.projectionMatrix.copy(R.projectionMatrix),j(K,S,de)};function j(K,ae,ye){ye===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=al*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(m===null&&d===null))return l},this.setFoveation=function(K){l=K,m!==null&&(m.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let he=null;function Be(K,ae){if(u=ae.getViewerPose(c||o),v=ae,u!==null){let ye=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let de=!1;ye.length!==S.cameras.length&&(S.cameras.length=0,de=!0);for(let Ve=0;Ve<ye.length;Ve++){let nt=ye[Ve],Gt=null;if(d!==null)Gt=d.getViewport(nt);else{let $t=h.getViewSubImage(m,nt);Gt=$t.viewport,Ve===0&&(e.setRenderTargetTextures(_,$t.colorTexture,m.ignoreDepthValues?void 0:$t.depthStencilTexture),e.setRenderTarget(_))}let ut=E[Ve];ut===void 0&&(ut=new hn,ut.layers.enable(Ve),ut.viewport=new Tt,E[Ve]=ut),ut.matrix.fromArray(nt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(nt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Ve===0&&(S.matrix.copy(ut.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),de===!0&&S.cameras.push(ut)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let Ve=h.getDepthInformation(ye[0]);Ve&&Ve.isValid&&Ve.texture&&x.init(e,Ve,s.renderState)}}for(let ye=0;ye<M.length;ye++){let de=b[ye],Ne=M[ye];de!==null&&Ne!==void 0&&Ne.update(de,ae,c||o)}he&&he(K,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),v=null}let et=new im;et.setAnimationLoop(Be),this.setAnimationLoop=function(K){he=K},this.dispose=function(){}}},Ds=new vi,Py=new it;function Iy(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,nm(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,_,M,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f)):f.isMeshStandardMaterial?(r(p,f),m(p,f),f.isMeshPhysicalMaterial&&d(p,f,b)):f.isMeshMatcapMaterial?(r(p,f),v(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),x(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,_,M):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===dn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===dn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let _=e.get(f),M=_.envMap,b=_.envMapRotation;M&&(p.envMap.value=M,Ds.copy(b),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),p.envMapRotation.value.setFromMatrix4(Py.makeRotationFromEuler(Ds)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,_,M){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*_,p.scale.value=M*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function m(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,_){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===dn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let _=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ly(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let b=M.program;i.uniformBlockBinding(_,b)}function c(_,M){let b=s[_.id];b===void 0&&(v(_),b=u(_),s[_.id]=b,_.addEventListener("dispose",p));let P=M.program;i.updateUBOMapping(_,P);let A=e.render.frame;r[_.id]!==A&&(m(_),r[_.id]=A)}function u(_){let M=h();_.__bindingPointIndex=M;let b=n.createBuffer(),P=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,b),b}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(_){let M=s[_.id],b=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,R=b.length;A<R;A++){let C=Array.isArray(b[A])?b[A]:[b[A]];for(let E=0,S=C.length;E<S;E++){let D=C[E];if(d(D,A,E,P)===!0){let H=D.__offset,N=Array.isArray(D.value)?D.value:[D.value],X=0;for(let y=0;y<N.length;y++){let F=N[y],J=x(F);typeof F=="number"||typeof F=="boolean"?(D.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,H+X,D.__data)):F.isMatrix3?(D.__data[0]=F.elements[0],D.__data[1]=F.elements[1],D.__data[2]=F.elements[2],D.__data[3]=0,D.__data[4]=F.elements[3],D.__data[5]=F.elements[4],D.__data[6]=F.elements[5],D.__data[7]=0,D.__data[8]=F.elements[6],D.__data[9]=F.elements[7],D.__data[10]=F.elements[8],D.__data[11]=0):(F.toArray(D.__data,X),X+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,M,b,P){let A=_.value,R=M+"_"+b;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{let C=P[R];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return P[R]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function v(_){let M=_.uniforms,b=0,P=16;for(let R=0,C=M.length;R<C;R++){let E=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,D=E.length;S<D;S++){let H=E[S],N=Array.isArray(H.value)?H.value:[H.value];for(let X=0,y=N.length;X<y;X++){let F=N[X],J=x(F),G=b%P,re=G%J.boundary,j=G+re;b+=re,j!==0&&P-j<J.storage&&(b+=P-j),H.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=J.storage}}}let A=b%P;return A>0&&(b+=P-A),_.__size=b,_.__cache={},this}function x(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function p(_){let M=_.target;M.removeEventListener("dispose",p);let b=o.indexOf(M.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var gl=class{constructor(e={}){let{canvas:t=Fg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let v=new Uint32Array(4),x=new Int32Array(4),p=null,f=null,_=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wn,this.toneMapping=gi,this.toneMappingExposure=1;let b=this,P=!1,A=0,R=0,C=null,E=-1,S=null,D=new Tt,H=new Tt,N=null,X=new _e(0),y=0,F=t.width,J=t.height,G=1,re=null,j=null,he=new Tt(0,0,F,J),Be=new Tt(0,0,F,J),et=!1,K=new zo,ae=!1,ye=!1,de=new it,Ne=new it,Ve=new L,nt=new Tt,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function $t(){return C===null?G:1}let k=i;function Hn(T,B){return t.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ge,!1),k===null){let B="webgl2";if(k=Hn(B,T),k===null)throw Hn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ot,at,Fe,Dt,Ue,I,w,W,ee,ie,Q,Ie,me,be,ht,oe,Me,Oe,ke,Se,lt,$e,Pt,O;function pe(){ot=new Zv(k),ot.init(),$e=new Ty(k,ot),at=new Vv(k,ot,e,$e),Fe=new Sy(k,ot),at.reverseDepthBuffer&&m&&Fe.buffers.depth.setReversed(!0),Dt=new Kv(k),Ue=new uy,I=new wy(k,ot,Fe,Ue,at,$e,Dt),w=new Wv(b),W=new Yv(b),ee=new sx(k),Pt=new kv(k,ee),ie=new $v(k,ee,Dt,Pt),Q=new Qv(k,ie,ee,Dt),ke=new jv(k,at,I),oe=new Gv(Ue),Ie=new cy(b,w,W,ot,at,Pt,oe),me=new Iy(b,Ue),be=new dy,ht=new vy(ot),Oe=new zv(b,w,W,Fe,Q,d,l),Me=new by(b,Q,at),O=new Ly(k,Dt,at,Fe),Se=new Hv(k,ot,Dt),lt=new Jv(k,ot,Dt),Dt.programs=Ie.programs,b.capabilities=at,b.extensions=ot,b.properties=Ue,b.renderLists=be,b.shadowMap=Me,b.state=Fe,b.info=Dt}pe();let $=new dh(b,k);this.xr=$,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(F,J,!1))},this.getSize=function(T){return T.set(F,J)},this.setSize=function(T,B,q=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,J=B,t.width=Math.floor(T*G),t.height=Math.floor(B*G),q===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(F*G,J*G).floor()},this.setDrawingBufferSize=function(T,B,q){F=T,J=B,G=q,t.width=Math.floor(T*q),t.height=Math.floor(B*q),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(he)},this.setViewport=function(T,B,q,Y){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,B,q,Y),Fe.viewport(D.copy(he).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(Be)},this.setScissor=function(T,B,q,Y){T.isVector4?Be.set(T.x,T.y,T.z,T.w):Be.set(T,B,q,Y),Fe.scissor(H.copy(Be).multiplyScalar(G).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(T){Fe.setScissorTest(et=T)},this.setOpaqueSort=function(T){re=T},this.setTransparentSort=function(T){j=T},this.getClearColor=function(T){return T.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(T=!0,B=!0,q=!0){let Y=0;if(T){let z=!1;if(C!==null){let le=C.texture.format;z=le===Vh||le===Hh||le===kh}if(z){let le=C.texture.type,xe=le===Bi||le===zi||le===Fo||le===Ur||le===Bh||le===zh,Te=Oe.getClearColor(),Ae=Oe.getClearAlpha(),He=Te.r,Xe=Te.g,Re=Te.b;xe?(v[0]=He,v[1]=Xe,v[2]=Re,v[3]=Ae,k.clearBufferuiv(k.COLOR,0,v)):(x[0]=He,x[1]=Xe,x[2]=Re,x[3]=Ae,k.clearBufferiv(k.COLOR,0,x))}else Y|=k.COLOR_BUFFER_BIT}B&&(Y|=k.DEPTH_BUFFER_BIT),q&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),be.dispose(),ht.dispose(),Ue.dispose(),w.dispose(),W.dispose(),Q.dispose(),Pt.dispose(),O.dispose(),Ie.dispose(),$.dispose(),$.removeEventListener("sessionstart",bf),$.removeEventListener("sessionend",Mf),As.stop()};function te(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=Dt.autoReset,B=Me.enabled,q=Me.autoUpdate,Y=Me.needsUpdate,z=Me.type;pe(),Dt.autoReset=T,Me.enabled=B,Me.autoUpdate=q,Me.needsUpdate=Y,Me.type=z}function ge(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){let B=T.target;B.removeEventListener("dispose",We),Xt(B)}function Xt(T){mn(T),Ue.remove(T)}function mn(T){let B=Ue.get(T).programs;B!==void 0&&(B.forEach(function(q){Ie.releaseProgram(q)}),T.isShaderMaterial&&Ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,q,Y,z,le){B===null&&(B=Gt);let xe=z.isMesh&&z.matrixWorld.determinant()<0,Te=q0(T,B,q,Y,z);Fe.setMaterial(Y,xe);let Ae=q.index,He=1;if(Y.wireframe===!0){if(Ae=ie.getWireframeAttribute(q),Ae===void 0)return;He=2}let Xe=q.drawRange,Re=q.attributes.position,ft=Xe.start*He,It=(Xe.start+Xe.count)*He;le!==null&&(ft=Math.max(ft,le.start*He),It=Math.min(It,(le.start+le.count)*He)),Ae!==null?(ft=Math.max(ft,0),It=Math.min(It,Ae.count)):Re!=null&&(ft=Math.max(ft,0),It=Math.min(It,Re.count));let Ut=It-ft;if(Ut<0||Ut===1/0)return;Pt.setup(z,Y,Te,q,Ae);let Tn,yt=Se;if(Ae!==null&&(Tn=ee.get(Ae),yt=lt,yt.setIndex(Tn)),z.isMesh)Y.wireframe===!0?(Fe.setLineWidth(Y.wireframeLinewidth*$t()),yt.setMode(k.LINES)):yt.setMode(k.TRIANGLES);else if(z.isLine){let Le=Y.linewidth;Le===void 0&&(Le=1),Fe.setLineWidth(Le*$t()),z.isLineSegments?yt.setMode(k.LINES):z.isLineLoop?yt.setMode(k.LINE_LOOP):yt.setMode(k.LINE_STRIP)}else z.isPoints?yt.setMode(k.POINTS):z.isSprite&&yt.setMode(k.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)yt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))yt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Le=z._multiDrawStarts,Ai=z._multiDrawCounts,bt=z._multiDrawCount,ti=Ae?ee.get(Ae).bytesPerElement:1,cr=Ue.get(Y).currentProgram.getUniforms();for(let Ln=0;Ln<bt;Ln++)cr.setValue(k,"_gl_DrawID",Ln),yt.render(Le[Ln]/ti,Ai[Ln])}else if(z.isInstancedMesh)yt.renderInstances(ft,Ut,z.count);else if(q.isInstancedBufferGeometry){let Le=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ai=Math.min(q.instanceCount,Le);yt.renderInstances(ft,Ut,Ai)}else yt.render(ft,Ut)};function Mt(T,B,q){T.transparent===!0&&T.side===Rn&&T.forceSinglePass===!1?(T.side=dn,T.needsUpdate=!0,wa(T,B,q),T.side=us,T.needsUpdate=!0,wa(T,B,q),T.side=Rn):wa(T,B,q)}this.compile=function(T,B,q=null){q===null&&(q=T),f=ht.get(q),f.init(B),M.push(f),q.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),T!==q&&T.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();let Y=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let le=z.material;if(le)if(Array.isArray(le))for(let xe=0;xe<le.length;xe++){let Te=le[xe];Mt(Te,q,z),Y.add(Te)}else Mt(le,q,z),Y.add(le)}),M.pop(),f=null,Y},this.compileAsync=function(T,B,q=null){let Y=this.compile(T,B,q);return new Promise(z=>{function le(){if(Y.forEach(function(xe){Ue.get(xe).currentProgram.isReady()&&Y.delete(xe)}),Y.size===0){z(T);return}setTimeout(le,10)}ot.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let ei=null;function Ti(T){ei&&ei(T)}function bf(){As.stop()}function Mf(){As.start()}let As=new im;As.setAnimationLoop(Ti),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(T){ei=T,$.setAnimationLoop(T),T===null?As.stop():As.start()},$.addEventListener("sessionstart",bf),$.addEventListener("sessionend",Mf),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(B),B=$.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,B,C),f=ht.get(T,M.length),f.init(B),M.push(f),Ne.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),K.setFromProjectionMatrix(Ne),ye=this.localClippingEnabled,ae=oe.init(this.clippingPlanes,ye),p=be.get(T,_.length),p.init(),_.push(p),$.enabled===!0&&$.isPresenting===!0){let le=b.xr.getDepthSensingMesh();le!==null&&Pc(le,B,-1/0,b.sortObjects)}Pc(T,B,0,b.sortObjects),p.finish(),b.sortObjects===!0&&p.sort(re,j),ut=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ut&&Oe.addToRenderList(p,T),this.info.render.frame++,ae===!0&&oe.beginShadows();let q=f.state.shadowsArray;Me.render(q,T,B),ae===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,z=p.transmissive;if(f.setupLights(),B.isArrayCamera){let le=B.cameras;if(z.length>0)for(let xe=0,Te=le.length;xe<Te;xe++){let Ae=le[xe];Ef(Y,z,T,Ae)}ut&&Oe.render(T);for(let xe=0,Te=le.length;xe<Te;xe++){let Ae=le[xe];Sf(p,T,Ae,Ae.viewport)}}else z.length>0&&Ef(Y,z,T,B),ut&&Oe.render(T),Sf(p,T,B);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(b,T,B),Pt.resetDefaultState(),E=-1,S=null,M.pop(),M.length>0?(f=M[M.length-1],ae===!0&&oe.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function Pc(T,B,q,Y){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){Y&&nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ne);let xe=Q.update(T),Te=T.material;Te.visible&&p.push(T,xe,Te,q,nt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){let xe=Q.update(T),Te=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),nt.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),nt.copy(xe.boundingSphere.center)),nt.applyMatrix4(T.matrixWorld).applyMatrix4(Ne)),Array.isArray(Te)){let Ae=xe.groups;for(let He=0,Xe=Ae.length;He<Xe;He++){let Re=Ae[He],ft=Te[Re.materialIndex];ft&&ft.visible&&p.push(T,xe,ft,q,nt.z,Re)}}else Te.visible&&p.push(T,xe,Te,q,nt.z,null)}}let le=T.children;for(let xe=0,Te=le.length;xe<Te;xe++)Pc(le[xe],B,q,Y)}function Sf(T,B,q,Y){let z=T.opaque,le=T.transmissive,xe=T.transparent;f.setupLightsView(q),ae===!0&&oe.setGlobalState(b.clippingPlanes,q),Y&&Fe.viewport(D.copy(Y)),z.length>0&&Ea(z,B,q),le.length>0&&Ea(le,B,q),xe.length>0&&Ea(xe,B,q),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function Ef(T,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new vn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Gs:Bi,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let le=f.state.transmissionRenderTarget[Y.id],xe=Y.viewport||D;le.setSize(xe.z,xe.w);let Te=b.getRenderTarget();b.setRenderTarget(le),b.getClearColor(X),y=b.getClearAlpha(),y<1&&b.setClearColor(16777215,.5),b.clear(),ut&&Oe.render(q);let Ae=b.toneMapping;b.toneMapping=gi;let He=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),ae===!0&&oe.setGlobalState(b.clippingPlanes,Y),Ea(T,q,Y),I.updateMultisampleRenderTarget(le),I.updateRenderTargetMipmap(le),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Re=0,ft=B.length;Re<ft;Re++){let It=B[Re],Ut=It.object,Tn=It.geometry,yt=It.material,Le=It.group;if(yt.side===Rn&&Ut.layers.test(Y.layers)){let Ai=yt.side;yt.side=dn,yt.needsUpdate=!0,wf(Ut,q,Y,Tn,yt,Le),yt.side=Ai,yt.needsUpdate=!0,Xe=!0}}Xe===!0&&(I.updateMultisampleRenderTarget(le),I.updateRenderTargetMipmap(le))}b.setRenderTarget(Te),b.setClearColor(X,y),He!==void 0&&(Y.viewport=He),b.toneMapping=Ae}function Ea(T,B,q){let Y=B.isScene===!0?B.overrideMaterial:null;for(let z=0,le=T.length;z<le;z++){let xe=T[z],Te=xe.object,Ae=xe.geometry,He=Y===null?xe.material:Y,Xe=xe.group;Te.layers.test(q.layers)&&wf(Te,B,q,Ae,He,Xe)}}function wf(T,B,q,Y,z,le){T.onBeforeRender(b,B,q,Y,z,le),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(b,B,q,Y,T,le),z.transparent===!0&&z.side===Rn&&z.forceSinglePass===!1?(z.side=dn,z.needsUpdate=!0,b.renderBufferDirect(q,B,Y,z,T,le),z.side=us,z.needsUpdate=!0,b.renderBufferDirect(q,B,Y,z,T,le),z.side=Rn):b.renderBufferDirect(q,B,Y,z,T,le),T.onAfterRender(b,B,q,Y,z,le)}function wa(T,B,q){B.isScene!==!0&&(B=Gt);let Y=Ue.get(T),z=f.state.lights,le=f.state.shadowsArray,xe=z.state.version,Te=Ie.getParameters(T,z.state,le,B,q),Ae=Ie.getProgramCacheKey(Te),He=Y.programs;Y.environment=T.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(T.isMeshStandardMaterial?W:w).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",We),He=new Map,Y.programs=He);let Xe=He.get(Ae);if(Xe!==void 0){if(Y.currentProgram===Xe&&Y.lightsStateVersion===xe)return Af(T,Te),Xe}else Te.uniforms=Ie.getUniforms(T),T.onBeforeCompile(Te,b),Xe=Ie.acquireProgram(Te,Ae),He.set(Ae,Xe),Y.uniforms=Te.uniforms;let Re=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=oe.uniform),Af(T,Te),Y.needsLights=Z0(T),Y.lightsStateVersion=xe,Y.needsLights&&(Re.ambientLightColor.value=z.state.ambient,Re.lightProbe.value=z.state.probe,Re.directionalLights.value=z.state.directional,Re.directionalLightShadows.value=z.state.directionalShadow,Re.spotLights.value=z.state.spot,Re.spotLightShadows.value=z.state.spotShadow,Re.rectAreaLights.value=z.state.rectArea,Re.ltc_1.value=z.state.rectAreaLTC1,Re.ltc_2.value=z.state.rectAreaLTC2,Re.pointLights.value=z.state.point,Re.pointLightShadows.value=z.state.pointShadow,Re.hemisphereLights.value=z.state.hemi,Re.directionalShadowMap.value=z.state.directionalShadowMap,Re.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Re.spotShadowMap.value=z.state.spotShadowMap,Re.spotLightMatrix.value=z.state.spotLightMatrix,Re.spotLightMap.value=z.state.spotLightMap,Re.pointShadowMap.value=z.state.pointShadowMap,Re.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=Xe,Y.uniformsList=null,Xe}function Tf(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Cr.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Af(T,B){let q=Ue.get(T);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function q0(T,B,q,Y,z){B.isScene!==!0&&(B=Gt),I.resetTextureUnits();let le=B.fog,xe=Y.isMeshStandardMaterial?B.environment:null,Te=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Zr,Ae=(Y.isMeshStandardMaterial?W:w).get(Y.envMap||xe),He=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xe=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Re=!!q.morphAttributes.position,ft=!!q.morphAttributes.normal,It=!!q.morphAttributes.color,Ut=gi;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ut=b.toneMapping);let Tn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yt=Tn!==void 0?Tn.length:0,Le=Ue.get(Y),Ai=f.state.lights;if(ae===!0&&(ye===!0||T!==S)){let Vn=T===S&&Y.id===E;oe.setState(Y,T,Vn)}let bt=!1;Y.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Ai.state.version||Le.outputColorSpace!==Te||z.isBatchedMesh&&Le.batching===!1||!z.isBatchedMesh&&Le.batching===!0||z.isBatchedMesh&&Le.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Le.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Le.instancing===!1||!z.isInstancedMesh&&Le.instancing===!0||z.isSkinnedMesh&&Le.skinning===!1||!z.isSkinnedMesh&&Le.skinning===!0||z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null||Le.envMap!==Ae||Y.fog===!0&&Le.fog!==le||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==He||Le.vertexTangents!==Xe||Le.morphTargets!==Re||Le.morphNormals!==ft||Le.morphColors!==It||Le.toneMapping!==Ut||Le.morphTargetsCount!==yt)&&(bt=!0):(bt=!0,Le.__version=Y.version);let ti=Le.currentProgram;bt===!0&&(ti=wa(Y,B,z));let cr=!1,Ln=!1,yo=!1,Nt=ti.getUniforms(),fi=Le.uniforms;if(Fe.useProgram(ti.program)&&(cr=!0,Ln=!0,yo=!0),Y.id!==E&&(E=Y.id,Ln=!0),cr||S!==T){Fe.buffers.depth.getReversed()?(de.copy(T.projectionMatrix),Bg(de),zg(de),Nt.setValue(k,"projectionMatrix",de)):Nt.setValue(k,"projectionMatrix",T.projectionMatrix),Nt.setValue(k,"viewMatrix",T.matrixWorldInverse);let es=Nt.map.cameraPosition;es!==void 0&&es.setValue(k,Ve.setFromMatrixPosition(T.matrixWorld)),at.logarithmicDepthBuffer&&Nt.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Nt.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Ln=!0,yo=!0)}if(z.isSkinnedMesh){Nt.setOptional(k,z,"bindMatrix"),Nt.setOptional(k,z,"bindMatrixInverse");let Vn=z.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),Nt.setValue(k,"boneTexture",Vn.boneTexture,I))}z.isBatchedMesh&&(Nt.setOptional(k,z,"batchingTexture"),Nt.setValue(k,"batchingTexture",z._matricesTexture,I),Nt.setOptional(k,z,"batchingIdTexture"),Nt.setValue(k,"batchingIdTexture",z._indirectTexture,I),Nt.setOptional(k,z,"batchingColorTexture"),z._colorsTexture!==null&&Nt.setValue(k,"batchingColorTexture",z._colorsTexture,I));let bo=q.morphAttributes;if((bo.position!==void 0||bo.normal!==void 0||bo.color!==void 0)&&ke.update(z,q,ti),(Ln||Le.receiveShadow!==z.receiveShadow)&&(Le.receiveShadow=z.receiveShadow,Nt.setValue(k,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(fi.envMap.value=Ae,fi.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(fi.envMapIntensity.value=B.environmentIntensity),Ln&&(Nt.setValue(k,"toneMappingExposure",b.toneMappingExposure),Le.needsLights&&Y0(fi,yo),le&&Y.fog===!0&&me.refreshFogUniforms(fi,le),me.refreshMaterialUniforms(fi,Y,G,J,f.state.transmissionRenderTarget[T.id]),Cr.upload(k,Tf(Le),fi,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Cr.upload(k,Tf(Le),fi,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Nt.setValue(k,"center",z.center),Nt.setValue(k,"modelViewMatrix",z.modelViewMatrix),Nt.setValue(k,"normalMatrix",z.normalMatrix),Nt.setValue(k,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Vn=Y.uniformsGroups;for(let es=0,ts=Vn.length;es<ts;es++){let Rf=Vn[es];O.update(Rf,ti),O.bind(Rf,ti)}}return ti}function Y0(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Z0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,B,q){Ue.get(T.texture).__webglTexture=B,Ue.get(T.depthTexture).__webglTexture=q;let Y=Ue.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let q=Ue.get(T);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,q=0){C=T,A=B,R=q;let Y=!0,z=null,le=!1,xe=!1;if(T){let Ae=Ue.get(T);if(Ae.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(k.FRAMEBUFFER,null),Y=!1;else if(Ae.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(Ae.__hasExternalTextures)I.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Re=T.depthTexture;if(Ae.__boundDepthTexture!==Re){if(Re!==null&&Ue.has(Re)&&(T.width!==Re.image.width||T.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let He=T.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(xe=!0);let Xe=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xe[B])?z=Xe[B][q]:z=Xe[B],le=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?z=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Xe)?z=Xe[q]:z=Xe,D.copy(T.viewport),H.copy(T.scissor),N=T.scissorTest}else D.copy(he).multiplyScalar(G).floor(),H.copy(Be).multiplyScalar(G).floor(),N=et;if(Fe.bindFramebuffer(k.FRAMEBUFFER,z)&&Y&&Fe.drawBuffers(T,z),Fe.viewport(D),Fe.scissor(H),Fe.setScissorTest(N),le){let Ae=Ue.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ae.__webglTexture,q)}else if(xe){let Ae=Ue.get(T.texture),He=B||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ae.__webglTexture,q||0,He)}E=-1},this.readRenderTargetPixels=function(T,B,q,Y,z,le,xe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){Fe.bindFramebuffer(k.FRAMEBUFFER,Te);try{let Ae=T.texture,He=Ae.format,Xe=Ae.type;if(!at.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Y&&q>=0&&q<=T.height-z&&k.readPixels(B,q,Y,z,$e.convert(He),$e.convert(Xe),le)}finally{let Ae=C!==null?Ue.get(C).__webglFramebuffer:null;Fe.bindFramebuffer(k.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,B,q,Y,z,le,xe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){let Ae=T.texture,He=Ae.format,Xe=Ae.type;if(!at.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-Y&&q>=0&&q<=T.height-z){Fe.bindFramebuffer(k.FRAMEBUFFER,Te);let Re=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Re),k.bufferData(k.PIXEL_PACK_BUFFER,le.byteLength,k.STREAM_READ),k.readPixels(B,q,Y,z,$e.convert(He),$e.convert(Xe),0);let ft=C!==null?Ue.get(C).__webglFramebuffer:null;Fe.bindFramebuffer(k.FRAMEBUFFER,ft);let It=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Og(k,It,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Re),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,le),k.deleteBuffer(Re),k.deleteSync(It),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,q=0){T.isTexture!==!0&&(Io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let Y=Math.pow(2,-q),z=Math.floor(T.image.width*Y),le=Math.floor(T.image.height*Y),xe=B!==null?B.x:0,Te=B!==null?B.y:0;I.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,xe,Te,z,le),Fe.unbindTexture()},this.copyTextureToTexture=function(T,B,q=null,Y=null,z=0){T.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],B=arguments[2],z=arguments[3]||0,q=null);let le,xe,Te,Ae,He,Xe,Re,ft,It,Ut=T.isCompressedTexture?T.mipmaps[z]:T.image;q!==null?(le=q.max.x-q.min.x,xe=q.max.y-q.min.y,Te=q.isBox3?q.max.z-q.min.z:1,Ae=q.min.x,He=q.min.y,Xe=q.isBox3?q.min.z:0):(le=Ut.width,xe=Ut.height,Te=Ut.depth||1,Ae=0,He=0,Xe=0),Y!==null?(Re=Y.x,ft=Y.y,It=Y.z):(Re=0,ft=0,It=0);let Tn=$e.convert(B.format),yt=$e.convert(B.type),Le;B.isData3DTexture?(I.setTexture3D(B,0),Le=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(I.setTexture2DArray(B,0),Le=k.TEXTURE_2D_ARRAY):(I.setTexture2D(B,0),Le=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let Ai=k.getParameter(k.UNPACK_ROW_LENGTH),bt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ti=k.getParameter(k.UNPACK_SKIP_PIXELS),cr=k.getParameter(k.UNPACK_SKIP_ROWS),Ln=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ut.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ut.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ae),k.pixelStorei(k.UNPACK_SKIP_ROWS,He),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Xe);let yo=T.isDataArrayTexture||T.isData3DTexture,Nt=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let fi=Ue.get(T),bo=Ue.get(B),Vn=Ue.get(fi.__renderTarget),es=Ue.get(bo.__renderTarget);Fe.bindFramebuffer(k.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,es.__webglFramebuffer);for(let ts=0;ts<Te;ts++)yo&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,z,Xe+ts),T.isDepthTexture?(Nt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.get(B).__webglTexture,z,It+ts),k.blitFramebuffer(Ae,He,le,xe,Re,ft,le,xe,k.DEPTH_BUFFER_BIT,k.NEAREST)):Nt?k.copyTexSubImage3D(Le,z,Re,ft,It+ts,Ae,He,le,xe):k.copyTexSubImage2D(Le,z,Re,ft,It+ts,Ae,He,le,xe);Fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Nt?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Le,z,Re,ft,It,le,xe,Te,Tn,yt,Ut.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Le,z,Re,ft,It,le,xe,Te,Tn,Ut.data):k.texSubImage3D(Le,z,Re,ft,It,le,xe,Te,Tn,yt,Ut):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,z,Re,ft,le,xe,Tn,yt,Ut.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,z,Re,ft,Ut.width,Ut.height,Tn,Ut.data):k.texSubImage2D(k.TEXTURE_2D,z,Re,ft,le,xe,Tn,yt,Ut);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ai),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,bt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ti),k.pixelStorei(k.UNPACK_SKIP_ROWS,cr),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ln),z===0&&B.generateMipmaps&&k.generateMipmap(Le),Fe.unbindTexture()},this.copyTextureToTexture3D=function(T,B,q=null,Y=null,z=0){return T.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],B=arguments[3],z=arguments[4]||0),Io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,q,Y,z)},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),Fe.unbindTexture()},this.resetState=function(){A=0,R=0,C=null,Fe.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var ds=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var kr=class extends Fn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Nn,u=Nn,h,m){super(null,o,a,l,c,u,s,r,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ko=class extends Ft{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new it,Rp=new it,Ya=[],Cp=new ki,Dy=new it,Ao=new Ce,Ro=new Hi,xl=class extends Ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Er),Cp.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(Cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Er),Ro.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(i),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),Rp.multiplyMatrices(i,Er),Ao.matrixWorld=Rp,Ao.raycast(e,Ya);for(let o=0,a=Ya.length;o<a;o++){let l=Ya[o];l.instanceId=r,l.object=this,t.push(l)}Ya.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(s*this.count),s,this.count,Xo,mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var fh=class extends Vi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vl=new L,_l=new L,Pp=new it,Co=new Bo,Za=new Hi,au=new L,Ip=new L,ph=class extends Jt{constructor(e=new pt,t=new fh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)vl.fromBufferAttribute(t,s-1),_l.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=vl.distanceTo(_l);e.setAttribute("lineDistance",new ze(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;Pp.copy(s).invert(),Co.copy(e.ray).applyMatrix4(Pp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,m=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let x=d,p=v-1;x<p;x+=c){let f=u.getX(x),_=u.getX(x+1),M=$a(this,e,Co,l,f,_);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(v-1),p=u.getX(d),f=$a(this,e,Co,l,x,p);f&&t.push(f)}}else{let d=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let x=d,p=v-1;x<p;x+=c){let f=$a(this,e,Co,l,x,x+1);f&&t.push(f)}if(this.isLineLoop){let x=$a(this,e,Co,l,v-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $a(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(vl.fromBufferAttribute(o,s),_l.fromBufferAttribute(o,r),t.distanceSqToSegment(vl,_l,au,Ip)>i)return;au.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(au);if(!(l<e.near||l>e.far))return{distance:l,point:Ip.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Lp=new L,Dp=new L,yl=class extends ph{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Lp.fromBufferAttribute(t,s),Dp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Lp.distanceTo(Dp);e.setAttribute("lineDistance",new ze(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ho=class extends Vi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Up=new it,mh=new Bo,Ja=new Hi,Ka=new L,Hr=class extends Jt{constructor(e=new pt,t=new Ho){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=r,e.ray.intersectsSphere(Ja)===!1)return;Up.copy(s).invert(),mh.copy(e.ray).applyMatrix4(Up);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let m=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let v=m,x=d;v<x;v++){let p=c.getX(v);Ka.fromBufferAttribute(h,p),Np(Ka,p,l,s,e,t,this)}}else{let m=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let v=m,x=d;v<x;v++)Ka.fromBufferAttribute(h,v),Np(Ka,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Np(n,e,t,i,s,r,o){let a=mh.distanceSqToPoint(n);if(a<t){let l=new L;mh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],m=i[s+1]-u,d=(o-u)/m;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,s=[],r=[],o=[],a=new L,l=new it;for(let d=0;d<=e;d++){let v=d/e;s[d]=this.getTangentAt(v,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),m<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(un(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,v))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(un(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vo=class extends qn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,d=c-this.aY;l=m*u-d*h+this.aX,c=m*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gh=class extends Vo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xh(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let m=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;m*=u,d*=u,s(o,a,m,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var ja=new L,lu=new Xh,cu=new Xh,uu=new Xh,Vr=class extends qn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ja.subVectors(s[0],s[1]).add(s[0]),c=ja);let h=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ja.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ja),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(m),d),p=Math.pow(m.distanceToSquared(u),d);x<1e-4&&(x=1),v<1e-4&&(v=x),p<1e-4&&(p=x),lu.initNonuniformCatmullRom(c.x,h.x,m.x,u.x,v,x,p),cu.initNonuniformCatmullRom(c.y,h.y,m.y,u.y,v,x,p),uu.initNonuniformCatmullRom(c.z,h.z,m.z,u.z,v,x,p)}else this.curveType==="catmullrom"&&(lu.initCatmullRom(c.x,h.x,m.x,u.x,this.tension),cu.initCatmullRom(c.y,h.y,m.y,u.y,this.tension),uu.initCatmullRom(c.z,h.z,m.z,u.z,this.tension));return i.set(lu.calc(l),cu.calc(l),uu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Uy(n,e){let t=1-n;return t*t*e}function Ny(n,e){return 2*(1-n)*n*e}function Fy(n,e){return n*n*e}function Uo(n,e,t,i){return Uy(n,e)+Ny(n,t)+Fy(n,i)}function Oy(n,e){let t=1-n;return t*t*t*e}function By(n,e){let t=1-n;return 3*t*t*n*e}function zy(n,e){return 3*(1-n)*n*n*e}function ky(n,e){return n*n*n*e}function No(n,e,t,i,s){return Oy(n,e)+By(n,t)+zy(n,i)+ky(n,s)}var bl=class extends qn{constructor(e=new fe,t=new fe,i=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xh=class extends qn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y),No(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ml=class extends qn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vh=class extends qn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends qn{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Uo(e,s.x,r.x,o.x),Uo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends qn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Uo(e,s.x,r.x,o.x),Uo(e,s.y,r.y,o.y),Uo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Fp(a,l.x,c.x,u.x,h.x),Fp(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},_h=Object.freeze({__proto__:null,ArcCurve:gh,CatmullRomCurve3:Vr,CubicBezierCurve:bl,CubicBezierCurve3:xh,EllipseCurve:Vo,LineCurve:Ml,LineCurve3:vh,QuadraticBezierCurve:Sl,QuadraticBezierCurve3:El,SplineCurve:wl}),yh=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _h[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new _h[s.type]().fromJSON(s))}return this}},bh=class extends yh{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ml(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Sl(this.currentPoint.clone(),new fe(e,t),new fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new bl(this.currentPoint.clone(),new fe(e,t),new fe(i,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new wl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Vo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mh=class n extends pt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=un(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new L,m=new fe,d=new L,v=new L,x=new L,p=0,f=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,d.x=f*1,d.y=-p,d.z=f*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,d.x=f*1,d.y=-p,d.z=f*0,v.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(v)}for(let _=0;_<=t;_++){let M=i+_*u*s,b=Math.sin(M),P=Math.cos(M);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*b,h.y=e[A].y,h.z=e[A].x*P,o.push(h.x,h.y,h.z),m.x=_/t,m.y=A/(e.length-1),a.push(m.x,m.y);let R=l[3*A+0]*b,C=l[3*A+1],E=l[3*A+0]*P;c.push(R,C,E)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){let b=M+_*e.length,P=b,A=b+e.length,R=b+e.length+1,C=b+1;r.push(P,A,C),r.push(R,C,A)}this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Tl=class n extends Mh{constructor(e=1,t=1,i=4,s=8){let r=new bh;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},fs=class n extends pt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,u=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,m=3;h<=t;h++,m+=3){let d=i+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[m]/e+1)/2,u.y=(o[m+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class n extends pt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],m=[],d=[],v=0,x=[],p=i/2,f=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(m,3)),this.setAttribute("uv",new ze(d,2));function _(){let b=new L,P=new L,A=0,R=(t-e)/i;for(let C=0;C<=r;C++){let E=[],S=C/r,D=S*(t-e)+e;for(let H=0;H<=s;H++){let N=H/s,X=N*l+a,y=Math.sin(X),F=Math.cos(X);P.x=D*y,P.y=-S*i+p,P.z=D*F,h.push(P.x,P.y,P.z),b.set(y,R,F).normalize(),m.push(b.x,b.y,b.z),d.push(N,1-S),E.push(v++)}x.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){let S=x[E][C],D=x[E+1][C],H=x[E+1][C+1],N=x[E][C+1];(e>0||E!==0)&&(u.push(S,D,N),A+=3),(t>0||E!==r-1)&&(u.push(D,H,N),A+=3)}c.addGroup(f,A,0),f+=A}function M(b){let P=v,A=new fe,R=new L,C=0,E=b===!0?e:t,S=b===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,p*S,0),m.push(0,S,0),d.push(.5,.5),v++;let D=v;for(let H=0;H<=s;H++){let X=H/s*l+a,y=Math.cos(X),F=Math.sin(X);R.x=E*F,R.y=p*S,R.z=E*y,h.push(R.x,R.y,R.z),m.push(0,S,0),A.x=y*.5+.5,A.y=F*.5*S+.5,d.push(A.x,A.y),v++}for(let H=0;H<s;H++){let N=P+H,X=D+H;b===!0?u.push(X,X+1,N):u.push(X+1,X,N),C+=3}c.addGroup(f,C,b===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Al=class n extends Ot{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rl=class n extends pt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new L,b=new L,P=new L;for(let A=0;A<t.length;A+=3)d(t[A+0],M),d(t[A+1],b),d(t[A+2],P),l(M,b,P,_)}function l(_,M,b,P){let A=P+1,R=[];for(let C=0;C<=A;C++){R[C]=[];let E=_.clone().lerp(b,C/A),S=M.clone().lerp(b,C/A),D=A-C;for(let H=0;H<=D;H++)H===0&&C===A?R[C][H]=E:R[C][H]=E.clone().lerp(S,H/D)}for(let C=0;C<A;C++)for(let E=0;E<2*(A-C)-1;E++){let S=Math.floor(E/2);E%2===0?(m(R[C][S+1]),m(R[C+1][S]),m(R[C][S])):(m(R[C][S+1]),m(R[C+1][S+1]),m(R[C+1][S]))}}function c(_){let M=new L;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(_),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function u(){let _=new L;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let b=p(_)/2/Math.PI+.5,P=f(_)/Math.PI+.5;o.push(b,1-P)}v(),h()}function h(){for(let _=0;_<o.length;_+=6){let M=o[_+0],b=o[_+2],P=o[_+4],A=Math.max(M,b,P),R=Math.min(M,b,P);A>.9&&R<.1&&(M<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),P<.2&&(o[_+4]+=1))}}function m(_){r.push(_.x,_.y,_.z)}function d(_,M){let b=_*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function v(){let _=new L,M=new L,b=new L,P=new L,A=new fe,R=new fe,C=new fe;for(let E=0,S=0;E<r.length;E+=9,S+=6){_.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),b.set(r[E+6],r[E+7],r[E+8]),A.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),P.copy(_).add(M).add(b).divideScalar(3);let D=p(P);x(A,S+0,_,D),x(R,S+2,M,D),x(C,S+4,b,D)}}function x(_,M,b,P){P<0&&_.x===1&&(o[M]=_.x-1),b.x===0&&b.z===0&&(o[M]=P/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Gr=class n extends Rl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Cl=class n extends Rl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wr=class n extends pt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,m=(t-e)/s,d=new L,v=new fe;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let f=r+p/i*o;d.x=h*Math.cos(f),d.y=h*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/t+1)/2,v.y=(d.y/t+1)/2,u.push(v.x,v.y)}h+=m}for(let x=0;x<s;x++){let p=x*(i+1);for(let f=0;f<i;f++){let _=f+p,M=_,b=_+i+1,P=_+i+2,A=_+1;a.push(M,b,A),a.push(b,P,A)}}this.setIndex(a),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var xt=class n extends pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,m=new L,d=[],v=[],x=[],p=[];for(let f=0;f<=i;f++){let _=[],M=f/i,b=0;f===0&&o===0?b=.5/t:f===i&&l===Math.PI&&(b=-.5/t);for(let P=0;P<=t;P++){let A=P/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+M*a),v.push(h.x,h.y,h.z),m.copy(h).normalize(),x.push(m.x,m.y,m.z),p.push(A+b,1-M),_.push(c++)}u.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){let M=u[f][_+1],b=u[f][_],P=u[f+1][_],A=u[f+1][_+1];(f!==0||o>0)&&d.push(M,b,A),(f!==i-1||l<Math.PI)&&d.push(b,P,A)}this.setIndex(d),this.setAttribute("position",new ze(v,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _i=class n extends pt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new L,h=new L,m=new L;for(let d=0;d<=i;d++)for(let v=0;v<=s;v++){let x=v/s*r,p=d/i*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(x),h.y=(e+t*Math.cos(p))*Math.sin(x),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),m.subVectors(h,u).normalize(),l.push(m.x,m.y,m.z),c.push(v/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let v=1;v<=s;v++){let x=(s+1)*d+v-1,p=(s+1)*(d-1)+v-1,f=(s+1)*(d-1)+v,_=(s+1)*d+v;o.push(x,p,_),o.push(p,f,_)}this.setIndex(o),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Pl=class n extends pt{constructor(e=new El(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new fe,u=new L,h=[],m=[],d=[],v=[];x(),this.setIndex(v),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(m,3)),this.setAttribute("uv",new ze(d,2));function x(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),_(),f()}function p(M){u=e.getPointAt(M/t,u);let b=o.normals[M],P=o.binormals[M];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,C=Math.sin(R),E=-Math.cos(R);l.x=E*b.x+C*P.x,l.y=E*b.y+C*P.y,l.z=E*b.z+C*P.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function f(){for(let M=1;M<=t;M++)for(let b=1;b<=s;b++){let P=(s+1)*(M-1)+(b-1),A=(s+1)*M+(b-1),R=(s+1)*M+b,C=(s+1)*(M-1)+b;v.push(P,A,C),v.push(A,R,C)}}function _(){for(let M=0;M<=t;M++)for(let b=0;b<=s;b++)c.x=M/t,c.y=b/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new _h[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var yi=class extends Vi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jp,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Qa(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Hy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sh=class extends Xr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lf,endingEnd:Lf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Df:r=e,a=2*t-i;break;case Uf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Df:o=e,l=2*i-t;break;case Uf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,d=this._weightNext,v=(i-t)/(s-t),x=v*v,p=x*v,f=-m*p+2*m*x-m*v,_=(1+m)*p+(-1.5-2*m)*x+(-.5+m)*v+1,M=(-1-d)*p+(1.5+d)*x+.5*v,b=d*p-d*x;for(let P=0;P!==a;++P)r[P]=f*o[u+P]+_*o[c+P]+M*o[l+P]+b*o[h+P];return r}},Eh=class extends Xr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let m=0;m!==a;++m)r[m]=o[c+m]*h+o[l+m]*u;return r}},wh=class extends Xr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qa(t,this.TimeBufferType),this.values=Qa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Qa(e.times,Array),values:Qa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rl:t=this.InterpolantFactoryMethodDiscrete;break;case Ku:t=this.InterpolantFactoryMethodLinear;break;case Lc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rl;case this.InterpolantFactoryMethodLinear:return Ku;case this.InterpolantFactoryMethodSmooth:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Hy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,m=h-i,d=h+i;for(let v=0;v!==i;++v){let x=t[h+v];if(x!==t[m+v]||x!==t[d+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,m=o*i;for(let d=0;d!==i;++d)t[m+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Ku;var ks=class extends oi{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=rl;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Th=class extends oi{};Th.prototype.ValueTypeName="color";var Ah=class extends oi{};Ah.prototype.ValueTypeName="number";var Rh=class extends Xr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)xi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Il=class extends oi{InterpolantFactoryMethodLinear(e){return new Rh(this.times,this.values,this.getValueSize(),e)}};Il.prototype.ValueTypeName="quaternion";Il.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends oi{constructor(e,t,i){super(e,t,i)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=rl;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ch=class extends oi{};Ch.prototype.ValueTypeName="vector";var Ph=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=c.length;h<m;h+=2){let d=c[h],v=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null}}},Vy=new Ph,Ih=class{constructor(e){this.manager=e!==void 0?e:Vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ih.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Go=class extends qr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hu=new it,Op=new L,Bp=new L,Wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zo,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Op.setFromMatrixPosition(e.matrixWorld),t.position.copy(Op),Bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bp),t.updateMatrixWorld(),hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lh=class extends Wo{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=al*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ll=class extends qr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Lh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zp=new it,Po=new L,du=new L,Dh=class extends Wo{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),i.position.copy(Po),du.copy(i.position),du.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(du),i.updateMatrixWorld(),s.makeTranslation(-Po.x,-Po.y,-Po.z),zp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zp)}},Vs=class extends qr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Uh=class extends Wo{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qh="\\[\\]\\.:\\/",Gy=new RegExp("["+qh+"]","g"),Yh="[^"+qh+"]",Wy="[^"+qh.replace("\\.","")+"]",Xy=/((?:WC+[\/:])*)/.source.replace("WC",Yh),qy=/(WCOD+)?/.source.replace("WCOD",Wy),Yy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),Zy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),$y=new RegExp("^"+Xy+qy+Yy+Zy+"$"),Jy=["material","materials","bones","map"],Nh=class{constructor(e,t,i){let s=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gy,"")}static parseTrackName(e){let t=$y.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Nh;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Fl(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new pt,c=0;for(let u=0;u<n.length;++u){let h=n[u],m=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let m=0;m<n.length;++m){let d=n[m].index;for(let v=0;v<d.count;++v)h.push(d.getX(v)+u);u+=n[m].attributes.position.count}l.setIndex(h)}for(let u in r){let h=cm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<h;++m){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][m]);let v=cm(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}return l}function cm(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ft(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let m=0,d=u.count;m<d;m++)for(let v=0;v<t;v++){let x=u.getComponent(m,v);a.setComponent(m+h,v,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function um(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],m=["setX","setY","setZ","setW"];for(let _=0,M=a.length;_<M;_++){let b=a[_],P=n.attributes[b];l[b]=new P.constructor(new P.array.constructor(P.count*P.itemSize),P.itemSize,P.normalized);let A=n.morphAttributes[b];A&&(c[b]||(c[b]=[]),A.forEach((R,C)=>{let E=new R.array.constructor(R.count*R.itemSize);c[b][C]=new R.constructor(E,R.itemSize,R.normalized)}))}let d=e*.5,v=Math.log10(1/e),x=Math.pow(10,v),p=d*x;for(let _=0;_<r;_++){let M=i?i.getX(_):_,b="";for(let P=0,A=a.length;P<A;P++){let R=a[P],C=n.getAttribute(R),E=C.itemSize;for(let S=0;S<E;S++)b+=`${~~(C[h[S]](M)*x+p)},`}if(b in t)u.push(t[b]);else{for(let P=0,A=a.length;P<A;P++){let R=a[P],C=n.getAttribute(R),E=n.morphAttributes[R],S=C.itemSize,D=l[R],H=c[R];for(let N=0;N<S;N++){let X=h[N],y=m[N];if(D[y](o,C[X](M)),E)for(let F=0,J=E.length;F<J;F++)H[F][y](o,E[F][X](M))}}t[b]=o,u.push(o),o++}}let f=n.clone();for(let _ in n.attributes){let M=l[_];if(f.setAttribute(_,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),_ in c)for(let b=0;b<c[_].length;b++){let P=c[_][b];f.morphAttributes[_][b]=new P.constructor(P.array.slice(0,o*P.itemSize),P.itemSize,P.normalized)}}return f.setIndex(u),f}function hm(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,s=[new L,new L,new L],r=new L,o=new L,a=new L,l=new L;function c(x){let p=~~(x.x*i),f=~~(x.y*i),_=~~(x.z*i);return`${p},${f},${_}`}let u=n.index?n.toNonIndexed():n,h=u.attributes.position,m={};for(let x=0,p=h.count/3;x<p;x++){let f=3*x,_=s[0].fromBufferAttribute(h,f+0),M=s[1].fromBufferAttribute(h,f+1),b=s[2].fromBufferAttribute(h,f+2);r.subVectors(b,M),o.subVectors(_,M);let P=new L().crossVectors(r,o).normalize();for(let A=0;A<3;A++){let R=s[A],C=c(R);C in m||(m[C]=[]),m[C].push(P)}}let d=new Float32Array(h.count*3),v=new Ft(d,3,!1);for(let x=0,p=h.count/3;x<p;x++){let f=3*x,_=s[0].fromBufferAttribute(h,f+0),M=s[1].fromBufferAttribute(h,f+1),b=s[2].fromBufferAttribute(h,f+2);r.subVectors(b,M),o.subVectors(_,M),a.crossVectors(r,o).normalize();for(let P=0;P<3;P++){let A=s[P],R=c(A),C=m[R];l.set(0,0,0);for(let E=0,S=C.length;E<S;E++){let D=C[E];a.dot(D)>t&&l.add(D)}l.normalize(),v.setXYZ(f+P,l.x,l.y,l.z)}}return u.setAttribute("normal",v),u}var{PI:Ee,sin:an,cos:Cn,abs:ai,min:Bl,max:Ky,sign:Zh,floor:jy,hypot:mM,atan2:Qy}=Math,$h=(n,e,t)=>n+(e-n)*t,Ol=4242,se=(n=0,e=1)=>(Ol=Ol*16807%2147483647,n+Ol/2147483647*(e-n)),On=n=>{Ol=n},mt=(n,e,t)=>n.map((i,s)=>$h(i,e[s],t)),ps=1908257,Bt=7828330,Yn=3816255,dm=n=>{let e=0;for(let t=0;t<n.length;t+=9){let[i,s,r,o,a,l,c,u,h]=n.slice(t,t+9);e+=i*(a*h-l*u)-s*(o*h-l*c)+r*(o*u-a*c)}if(e<0)for(let t=0;t<n.length;t+=9)for(let i=0;i<3;i++){let s=n[t+3+i];n[t+3+i]=n[t+6+i],n[t+6+i]=s}return n},st=class{constructor(){this.parts=[]}add(e,t,i=1,s=.7){e.deleteAttribute("uv"),e.deleteAttribute("normal"),e.index&&(e=e.toNonIndexed()),s?e=hm(e,s):e.computeVertexNormals();let r=new _e(t),o=e.attributes.position.count,a=new Float32Array(o*3);for(let l=0;l<o;l++)a[l*3]=r.r*i,a[l*3+1]=r.g*i,a[l*3+2]=r.b*i;return e.setAttribute("color",new Ft(a,3)),this.parts.push(e),this}box(e,t,i,s,r,o,a,l=1,c=0,u=.14,h=0,m=0){let d=Bl(s,r,o)*u,v=s/2,x=r/2,p=o/2,f=[],_=(C,E,S)=>f.push(new L(C,E,S))-1,M={};for(let C of[-1,1])for(let E of[-1,1])for(let S of[-1,1])M[[C,E,S]]=[_(C*v,E*(x-d),S*(p-d)),_(C*(v-d),E*x,S*(p-d)),_(C*(v-d),E*(x-d),S*p)];let b=[],P=(C,E,S)=>{let D=f[C],H=f[E],N=f[S];H.clone().sub(D).cross(N.clone().sub(D)).dot(D.clone().add(H).add(N))<0?b.push(...D,...N,...H):b.push(...D,...H,...N)},A=(C,E,S,D)=>{P(C,E,S),P(C,S,D)};for(let C of[-1,1])A(M[[C,-1,-1]][0],M[[C,1,-1]][0],M[[C,1,1]][0],M[[C,-1,1]][0]),A(M[[-1,C,-1]][1],M[[1,C,-1]][1],M[[1,C,1]][1],M[[-1,C,1]][1]),A(M[[-1,-1,C]][2],M[[1,-1,C]][2],M[[1,1,C]][2],M[[-1,1,C]][2]);for(let C of[-1,1])for(let E of[-1,1]){A(M[[C,E,-1]][0],M[[C,E,1]][0],M[[C,E,1]][1],M[[C,E,-1]][1]),A(M[[C,-1,E]][0],M[[C,1,E]][0],M[[C,1,E]][2],M[[C,-1,E]][2]),A(M[[-1,C,E]][1],M[[1,C,E]][1],M[[1,C,E]][2],M[[-1,C,E]][2]);for(let S of[-1,1])P(...M[[C,E,S]])}let R=new pt;return R.setAttribute("position",new ze(b,3)),m&&R.rotateX(m),h&&R.rotateY(h),c&&R.rotateZ(c),this.add(R.translate(e,t,i),a,l,0)}tube(e,t,i,s,r,o,a,l=20,c=!1,u){let h=new Ot(r,s,o,l,1,c);return h.rotateX(Ee/2),this.add(h.translate(e,t,i),a,u)}loft(e,t,i=28,s){let r=[],o=c=>Array.from({length:i},(u,h)=>{let m=h/i*Ee*2,d=2/(c[5]||2.4),v=Cn(m),x=an(m);return[c[1]+Zh(v)*ai(v)**d*c[3],c[2]+Zh(x)*ai(x)**d*c[4],c[0]]}),a=e.map(o);for(let c=0;c<a.length-1;c++)for(let u=0;u<i;u++){let h=(u+1)%i,m=a[c][u],d=a[c][h],v=a[c+1][h],x=a[c+1][u];r.push(...m,...d,...v,...m,...v,...x)}for(let[c,u,h]of[[a[0],e[0],1],[a.at(-1),e.at(-1),0]])for(let m=0;m<i;m++){let d=c[m],v=c[(m+1)%i],x=[u[1],u[2],u[0]];h?r.push(...x,...v,...d):r.push(...x,...d,...v)}let l=new pt;return l.setAttribute("position",new ze(r,3)),this.add(l,t,s,.8)}wing(e,t,i,s){let r=[[-.5,0],[-.4,.3],[-.12,.5],[.2,.4],[.5,.06],[.5,-.06],[.2,-.3],[-.12,-.42],[-.4,-.26]],o=ai(t[1]-e[1])>ai(t[0]-e[0]),a=x=>r.map(([p,f])=>o?[x[0]+f*x[4],x[1],x[2]+p*x[3]]:[x[0],x[1]+f*x[4],x[2]+p*x[3]]),l=a(e),c=a(t),u=[],h=r.length,m=o?t[1]>e[1]:t[0]<e[0],d=(x,p,f,_)=>m?u.push(...x,...p,...f,...x,...f,..._):u.push(...x,..._,...f,...x,...f,...p);o&&(m=!m);for(let x=0;x<h;x++)d(l[x],l[(x+1)%h],c[(x+1)%h],c[x]);for(let[x,p]of[[c,1],[l,0]])for(let f=1;f<h-1;f++)(p?m:!m)?u.push(...x[0],...x[f],...x[f+1]):u.push(...x[0],...x[f+1],...x[f]);let v=new pt;return v.setAttribute("position",new ze(dm(u),3)),this.add(v,i,s,.6)}pipe(e,t,i,s=6){let r=new Vr(e.map(o=>new L(...o)));return this.add(new Pl(r,e.length*5,t,s),i)}greeble(e,t,i,s,r,o,a,l=1,c=1){for(let u=0;u<e;u++){let h=se(t,i),m=se(s,r),d=se(),v=se(.08,.26)*l,x=o+v*.3*c;if(d<.16)this.tube(h,x,m,.06*l,.06*l,se(.4,1)*l,Bt,6);else if(d<.26){let p=new Ot(.12*l,.14*l,v,10);this.add(p.translate(h,x,m),Yn)}else this.box(h,x,m,se(.12,.5)*l,v,se(.12,.6)*l,d<.5?5657678:d<.53?9252632:a)}return this}mirror(e){for(let t of[-1,1])e(t);return this}done(){return Fl(this.parts)}},Yo=(n,e,t,i,s,r,o=1)=>{for(let[a,l,c,u]of[[0,.36,5,.02],[.36,.62,1.9,-.03],[.62,.98,.5,-.08]])n.add(new Wr(a*s,l*s,26).translate(e,t,i+u),r,c*o,0)};function eb(n,e,t,i,s,r,o,a,l,c,u){let h=r-s;n.loft([[s,t,i,o*.74,o*.74,2],[s+.12,t,i,o*.86,o*.86,2],[s+h*.3,t,i,o,o,2],[s+h*.72,t,i,o*1.04,o*1.04,2],[s+h*.8,t,i,o*.97,o*.97,2]],a,24),n.add(new Ot(o*.64,o*.4,.7,20,1,!0).scale(-1,1,1).rotateX(-Ee/2).translate(t,i,s+.3),ps),n.add(new fs(o*.66,20).rotateY(Ee).translate(t,i,s+.16),526603),n.add(new Al(o*.3,o*.9,14).rotateX(-Ee/2).translate(t,i,s+.02),Bt);for(let p=0;p<12;p++){let f=p/12*Ee*2;n.box(t+Cn(f)*o*.5,i+an(f)*o*.5,s+.1,o*.34,.025,.12,5000528,1,f)}for(let[p,f,_]of[[.16,.1,l],[.34,.05,ps],[.6,.05,ps],[.79,.16,Bt]])n.tube(t,i,s+h*p,o*1.05,o*1.05,f,_,24);let m=s+h*.8,d=h*.2+.55;n.add(new Ot(o*.8,o*.99,d,24,1,!0).rotateX(Ee/2).translate(t,i,m+d/2),Yn),n.add(new Ot(o*.72,o*.9,d,24,1,!0).scale(-1,1,1).rotateX(Ee/2).translate(t,i,m+d/2),789518);for(let p=0;p<16;p++){let f=p/16*Ee*2,_=new _n(o*.27,.07,d*1.02);_.rotateX(o*.19/d),_.translate(0,o*.91,0),_.rotateZ(f),n.add(_.translate(t,i,m+d/2),p%2?5986127:4604733,1,0)}u.en>0&&n.tube(t,i,m+d*.5,o*1.02,o*.96,.1,l,24),u.en>1&&n.tube(t,i,m+d*.78,o*.96,o*.9,.1,l,24),Yo(e,t,i,m+d*.42,o*.8,c);for(let p=0;p<8;p++){let f=p/8*Ee*2+.2;e.box(t+Cn(f)*o*.55,i+an(f)*o*.55,m+d*.46,o*.3,.03,.05,328965,1,f)}let v=Zh(t)||1;n.pipe([[t+v*o*.5,i+o*.92,s+h*.2],[t+v*o*.62,i+o*.94,s+h*.45],[t+v*o*.5,i+o*1,s+h*.74]],.05,Bt),n.pipe([[t-v*o*.45,i+o*.98,s+h*.28],[t-v*o*.38,i+o*1.06,s+h*.5],[t-v*o*.5,i+o*.98,s+h*.72]],.04,9255452);let x=5+u.cool*3;for(let p=0;p<x;p++)n.box(t,i+o*1.06,s+h*(.36+p/x*.3),o*.5,o*(.2+u.cool*.14),.05,u.cool?10467012:6183764);for(let p=0;p<22;p++){let f=se(.1,Ee-.1),_=se(.2,.74);n.box(t+Cn(f)*o*1.02,i+an(f)*o*1.02,s+h*_,se(.08,.24),.07,se(.1,.42),se()<.4?5657678:a,.9,f-Ee/2)}return[t,i,m+d*.8,o]}var Ws=(...n)=>new L(...n),fm=(n,e)=>an(n*3.1+e*7.3)*.5+an(n*5.7-e*12.1+1.3)*.3+an(n*2.3+e*23.7+4)*.2;function vt(n,e,t,i=.05,s=18,r=26){let o=new Vr(e.map(h=>Ws(h[0],h[1],h[2])),!1,"centripetal"),a=e.length-1,l=[],c=[];for(let h=0;h<=r;h++){let m=h/r,d=o.getPoint(m),v=o.getTangent(m),x=Bl(a-1e-6,m*a),p=jy(x),f=x-p,_=f*f*(3-2*f),M=$h(e[p][3],e[p+1][3],_),b=$h(e[p][4]??e[p][3],e[p+1][4]??e[p+1][3],_),P=Ws().crossVectors(v,ai(v.z)>.85?Ws(0,1,0):Ws(0,0,1)).normalize(),A=Ws().crossVectors(P,v).normalize();c.push(Array.from({length:s},(R,C)=>{let E=C/s*Ee*2,S=1+i*fm(E,m*1.6+e[0][0]);return d.clone().addScaledVector(P,Cn(E)*M*S).addScaledVector(A,an(E)*b*S).toArray()}))}for(let h=0;h<r;h++)for(let m=0;m<s;m++){let d=(m+1)%s;l.push(...c[h][m],...c[h][d],...c[h+1][d],...c[h][m],...c[h+1][d],...c[h+1][m])}for(let[h,m]of[[c[0],e[0]],[c[r],e[a]]])for(let d=0;d<s;d++){let v=(d+1)%s;h===c[0]?l.push(m[0],m[1],m[2],...h[v],...h[d]):l.push(m[0],m[1],m[2],...h[d],...h[v])}let u=new pt;return u.setAttribute("position",new ze(dm(l),3)),n.add(u,t,1,1.1)}function tb(n,e,t,i,s,r){let o=new st;o.add(new xt(.046,14,10).scale(.55,1.05,.92).translate(0,-.045,0),s);for(let l=0;l<4;l++){let c=-.032+l*.021,u=[.9,1,.96,.78][l],h=r;vt(o,[[0,-.082,c,.0105],[-i*.012*h*2,-.082-.036*u,c,.0102],[-i*.034*h*1.5,-.082-.036*u-.024*u*(1-h*.9),c,.0092],[-i*.052*h,-.084-.036*u-.034*u*(1-h*1.7),c,.0075]],s,0,8,8)}vt(o,[[0,-.028,-.036,.014],[-i*.02,-.055,-.058,.0125],[-i*.03,-.085,-.056,.009]],s,0,8,7);let a=new xi().setFromUnitVectors(Ws(0,-1,0),Ws(...t).normalize());for(let l of o.parts)l.applyQuaternion(a),l.translate(...e),n.parts.push(l)}var nb=(n,e)=>{let t=n.attributes.position,i=n.attributes.color,s=new _e;for(let r=0;r<t.count;r++){let o=e(t.getX(r),t.getY(r),t.getZ(r));o&&(s.set(o[0]).lerp(new _e(i.getX(r),i.getY(r),i.getZ(r)),1-o[1]),i.setXYZ(r,s.r,s.g,s.b))}};function ib(n){let e=new st,t=(r,o,a,l,c,u)=>Math.exp(-(((r-a)/c)**2+((o-l)/u)**2)),i=new xt(1,64,48),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),l=s.getZ(r),c=l<0?Bl(1,-l*1.6):0,u=ai(o),h=0,m=a;if(c&&(h+=t(o,a,0,-.1,.1,.2)*.13+t(o,a,0,-.2,.13,.085)*.13,h-=t(u,a,.36,.04,.17,.1)*.085,h+=t(u,a,.34,.2,.24,.06)*.045,h+=t(u,a,.5,-.14,.18,.13)*.035,h+=t(o,a,0,-.5,.2,.045)*.055+t(o,a,0,-.42,.19,.035)*.045,h-=t(o,a,0,-.458,.2,.014)*.035,h+=t(o,a,0,-.78,.22,.13)*.1,h-=t(o,a,0,-.62,.2,.05)*.02),a<0){let d=(-a)**1.6;o*=1-.3*d,l>0?l*=1-.45*d:l*=1+.1*d}else o*=1+.05*an(a*Ee);s.setXYZ(r,o*.079,m*.121,(l-h*c)*.099+.006)}e.add(i,n.skin,1,1.6),nb(e.parts[0],(r,o,a)=>{if(a>-.03)return 0;let l=Math.exp(-(((ai(r)-.042)/.02)**2)-((o+.022)/.022)**2)+Math.exp(-((r/.014)**2)-((o+.024)/.012)**2),c=n.beard&&o<-.03?Bl(1,(-.03-o)*34)*n.beard*(ai(o+.057)<.012&&ai(r)<.024?.35:1):0;return c>.05?[n.hair,c]:l>.2?[12873818,l*.22]:0});for(let r of[-1,1])e.add(new xt(.0118,18,14).translate(r*.0285,.004,-.0772),14209995),e.add(new xt(.0058,14,10).scale(1,1,.45).translate(r*.0278,.0038,-.0874),n.eye),e.add(new xt(.0029,10,8).scale(1,1,.45).translate(r*.0277,.0038,-.0896),328965),e.add(new xt(.0134,20,12,0,Ee*2,0,Ee*.47).rotateX(-.78).translate(r*.0285,.0042,-.0772),n.skin),e.add(new xt(.0132,20,12,0,Ee*2,Ee*.62,Ee*.38).rotateX(.42).translate(r*.0285,.0038,-.0772),n.skin),vt(e,[[r*.0165,.0068,-.0855,9e-4],[r*.028,.0095,-.0905,.0013],[r*.0405,.0062,-.0845,9e-4]],1511436,0,6,8),vt(e,[[r*.012,.0245,-.0955,.0026],[r*.029,.0285,-.0945,.0034],[r*.046,.021,-.083,.0018]],n.hair,.2,8,8),e.add(new _i(.017,.0058,8,16).scale(.7,1.2,1).rotateY(r*1.35).translate(r*.0815,-.004,.008),n.skin),e.add(new xt(.013,10,8).scale(.5,1.2,.9).translate(r*.0775,-.004,.01),n.skin);{let r=new _e(n.skin).lerp(new _e(9058868),.5).getHex(),o=new _e(n.skin).lerp(new _e(2099720),.75).getHex(),a=n.lz||-.1038;vt(e,[[-.021,-.0565,a+.0115,.0012,.002],[-.008,-.0525,a+.0015,.0026,.0034],[0,-.0535,a+8e-4,.0024,.0034],[.008,-.0525,a+.0015,.0026,.0034],[.021,-.0565,a+.0115,.0012,.002]],r,0,8,14),vt(e,[[-.019,-.0585,a+.0115,.0012,.002],[0,-.0625,a+.0012,.0036,.004],[.019,-.0585,a+.0115,.0012,.002]],r,0,8,12),vt(e,[[-.0215,-.057,a+.0105,8e-4],[0,-.0573,a-2e-4,.0011],[.0215,-.057,a+.0105,8e-4]],o,0,6,10)}{let r=n.hat?.93:1,o=new xt(1,40,26,0,Ee*2,0,Ee*.62),a=o.attributes.position;for(let l=0;l<a.count;l++){let c=a.getX(l),u=a.getY(l),h=a.getZ(l),m=h<-.25?Ky(0,.52-u):0,d=1.055+.02*fm(c*5,h*4)-(m>0?.22:0)-(u<0?.03:0);a.setXYZ(l,c*.0815*d,u*.1225*d*r+.003,h*.1025*d+.009)}e.add(o,n.hair,1,1)}if(vt(e,[[0,-.07,.022,.054,.056],[0,-.13,.026,.05,.052],[0,-.2,.03,.062,.06]],n.skin,0,18,8),n.hat==="cap"){let r=new xt(.0925,30,14,0,Ee*2,0,Ee*.5).scale(.98,.98,1.2).translate(0,.034,.008);e.add(r,n.hatc),vt(e,[[-.062,.036,-.082,.005,.004],[0,.037,-.1,.005,.004],[.062,.036,-.082,.005,.004]],n.hatc,0,8,10);let o=new Ot(.078,.078,.006,28,1,!1,Ee/2,Ee).scale(.95,1,1).rotateX(.16).translate(0,.034,-.082);e.add(o,2303015),e.add(new xt(.007,8,6).translate(0,.119,.008),n.hatc)}if(n.hat==="hard"){e.add(new xt(.106,32,14,0,Ee*2,0,Ee*.5).scale(.96,.92,1.16).translate(0,.034,.006),n.hatc),e.add(new Ot(.112,.117,.009,32).scale(.95,1,1.18).translate(0,.034,-.004),n.hatc);for(let r of[-.03,0,.03])vt(e,[[r,.07,-.112,.006],[r*1.05,.134,-.03,.007],[r,.1,.1,.006]],n.hatc,0,8,12);e.box(0,.07,-.122,.036,.03,.016,2500394,1,0,.3)}if(n.gog){vt(e,[[-.086,.052,-.02,.0085,.004],[0,.06,.112,.0085,.004],[.086,.052,-.02,.0085,.004]],1776670,0,8,18);for(let r of[-1,1])e.add(new _i(.024,.0065,8,20).rotateY(r*-.28).translate(r*.034,.058,-.112),5592666),e.add(new fs(.023,18).rotateY(Ee-r*.28).translate(r*.0345,.058,-.115),2576478)}if(n.ears){vt(e,[[-.09,.01,.012,.007,.01],[-.07,.12,.012,.007,.012],[0,.152,.012,.007,.012],[.07,.12,.012,.007,.012],[.09,.01,.012,.007,.01]],2237222,0,8,22);for(let r of[-1,1])e.add(new Ot(.031,.035,.032,18).rotateZ(Ee/2).scale(1,1.2,1).translate(r*.099,-.004,.01),n.ears);vt(e,[[.1,-.02,-.012,.003],[.085,-.05,-.07,.003],[.04,-.058,-.112,.003]],2237222,0,6,10),e.add(new xt(.008,8,6).translate(.036,-.058,-.113),1052947)}return e.done()}var sb={tablet:{hip:.93,lean:.03,L:{k:[-.11,.5,-.035],a:[-.13,.1,.03]},R:{k:[.13,.5,-.02],a:[.16,.1,.05]},l:{e:[-.27,1.13,.03],w:[-.13,1.13,-.25],d:[.75,.1,-.6],g:.5},r:{e:[.27,1.12,0],w:[.1,1.2,-.27],d:[-.6,.15,-.75],g:.3}},hips:{hip:.93,lean:0,L:{k:[-.125,.5,-.03],a:[-.17,.1,.03]},R:{k:[.14,.5,-.05],a:[.2,.1,-.02]},l:{e:[-.39,1.17,.1],w:[-.2,.99,-.02],d:[.7,-.5,-.3],g:.35},r:{e:[.24,1.12,.03],w:[.27,.87,-.07],d:[.05,-1,-.18],g:.75}},helmet:{hip:.93,lean:-.02,L:{k:[-.11,.5,-.03],a:[-.14,.1,.03]},R:{k:[.12,.5,-.045],a:[.17,.1,0]},l:{e:[-.36,1.14,.05],w:[-.3,.96,-.17],d:[.55,-.35,-.75],g:.45},r:{e:[.27,1.12,.035],w:[.27,.86,-.05],d:[-.02,-1,-.12],g:.4}},kneel:{hip:.5,lean:.34,L:{k:[-.13,.53,-.4],a:[-.13,.1,-.37]},R:{k:[.14,.09,-.1],a:[.14,.1,.34],toe:1},l:{e:[-.27,.73,-.2],w:[-.09,.735,-.42],d:[.45,-.1,-.85],g:.8},r:{e:[.28,.72,-.17],w:[.11,.8,-.41],d:[-.2,-.1,-.95],g:.85}}};function pm(n){On(n.seed||3);let e=new st,t=sb[n.pose],i=n.suit,s=n.trim,r=t.hip,o=r-.93,a=14278112,l=n.glove||2762274,c=Cn(t.lean),u=an(t.lean),h=(_,M,b)=>{let P=M-.93;return[_,r+P*c-b*u*0,b*c-P*u]},m=(_,M)=>{let b=[_*.092,r+0,0],P=M.k,A=M.a,R=mt(b,P,.5),C=mt(P,A,.42);vt(e,[[b[0],b[1]+.03,b[2],.098,.108],[R[0],R[1],R[2]+.005,.09,.098],[P[0],P[1],P[2],.068,.072],[C[0],C[1],C[2]+.018,.068,.074],[A[0],A[1]+(M.toe?0:.06),A[2],.06,.062]],i,.075,20,34);{let N=mt(P,A,.52),X=mt(P,A,.6);vt(e,[[...N,.0715,.0765],[...X,.0705,.0755]],a,0,20,3)}e.box(P[0],P[1]+(M.toe?.01:-.005),P[2]-(r<.6&&!M.toe?.06:.062),.1,.13,.035,2829359,1,0,.3,0,r<.6&&!M.toe?-.5:0);let E=M.toe,S=A[0],D=A[2],H=new st;vt(H,[[0,.16,.01,.062,.066],[0,.09,.012,.056,.064],[0,.05,0,.052,.066]],n.boot,.04,16,12),H.loft([[.075,0,.045,.035,.04,2.6],[.04,0,.05,.046,.05,2.8],[-.04,0,.05,.047,.05,2.8],[-.12,0,.038,.05,.037,2.8],[-.185,0,.034,.044,.03,2.6],[-.215,0,.03,.022,.018,2.2]].reverse(),n.boot,20),H.loft([[-.222,0,.009,.026,.009,3],[-.18,0,.009,.05,.009,3],[-.09,0,.009,.055,.009,3],[.05,0,.009,.05,.009,3],[.085,0,.009,.034,.009,3]],1315862,20);for(let N=0;N<5;N++)vt(H,[[-.03,.07+N*.014,-.075+N*.016,.0035],[0,.083+N*.014,-.082+N*.016,.0035],[.03,.07+N*.014,-.075+N*.016,.0035]],12104356,0,6,5);for(let N of H.parts)E?N.rotateX(-1.25):N.rotateY(-_*.16),N.translate(S,E?.1:A[1]-.1,D),e.parts.push(N)};m(-1,t.L),m(1,t.R);let d=(_,M,b,P=0)=>[...h(0,_,P),M,b];vt(e,[d(.86,.13,.1),d(.95,.168,.122),d(1.05,.152,.112),d(1.18,.168,.122,-.006),d(1.31,.186,.122,-.004),d(1.4,.17,.1,.005),d(1.455,.085,.078,.02)],i,.04,32,40);for(let _ of[1.13,1.27])vt(e,[d(_,_>1.2?.186:.1655,.1255,-.005),d(_+.035,_>1.2?.188:.1695,.1255,-.005)],a,0,32,3);vt(e,[d(.975,.172,.127),d(1.018,.165,.122)],1907739,0,32,3),e.box(...h(0,.997,-.124),.05,.038,.016,12101752,1,0,.3,0,t.lean),vt(e,[d(1.42,.1,.09,.018),d(1.485,.073,.073,.022)],s,.03,22,6),vt(e,[[...h(0,1.44,-.066),.0055],[...h(0,1.3,-.126),.0055],[...h(0,1.05,-.116),.0055]],12171700,0,6,12),e.box(...h(-.085,1.215,-.118),.085,.09,.018,i,.82,0,.3,.2,t.lean).box(...h(-.085,1.255,-.129),.089,.02,.008,s,1,0,.3,.2,t.lean).box(...h(.082,1.232,-.126),.058,.038,.008,15790056,1,0,.2,-.2,t.lean).box(...h(.082,1.24,-.131),.04,.008,.004,3112918,1,0,0,-.2,t.lean);for(let[_,M,b,P]of[[-.165,.06,.11,3812382],[.17,.055,.12,3812382],[-.1,.05,.06,2829359]])e.box(...h(_,.945,_<-.12?-.03:_>0?-.02:-.115),M,b,.055,P,1,0,.3,_<-.12||_>0?1.4:0);if(vt(e,[[...h(.19,1,-.02),.009],[...h(.195,.8,-.03),.009]],10132639,0,8,5),e.box(...h(.196,.79,-.03),.02,.05,.045,10132639,1,0,.25),vt(e,[[...h(-.19,1.02,-.05),.011],[...h(-.19,.93,-.05),.011]],12728854,0,8,4),n.vest)for(let _ of[-1,1])vt(e,[[...h(_*.075,1.43,.085),.02,.009],[...h(_*.1,1.478,0),.02,.009],[...h(_*.095,1.38,-.112),.02,.009],[...h(_*.09,1.02,-.122),.02,.009]],s,0,10,24);let v=(_,M)=>{let b=h(_*.175,1.385,.005),P=t.lean>.2?M.e:h(...M.e),A=t.lean>.2?M.w:h(...M.w),R=mt(b,P,.45),C=mt(P,A,.4);vt(e,[[...h(_*.085,1.375,.008),.045,.055],[...h(_*.15,1.39,.006),.066,.072],[b[0]+_*.026,b[1]-.035,b[2],.067,.07],[...R,.06,.063],[...P,.05,.052],[...C,.051,.052],[...A,.037,.038]],i,.085,18,36);{let E=mt(b,P,.52),S=mt(b,P,.68);vt(e,[[...E,.0635,.066],[...S,.0605,.063]],a,0,18,3)}{let E=mt(P,A,.84),S=mt(P,A,1.04);vt(e,[[...E,.044,.045],[...S,.041,.042]],l,.03,16,5)}{let E=mt(b,P,.22);e.add(new fs(.026,18).rotateY(_*Ee/2).translate(E[0]+_*.069,E[1],E[2]),s,1,0)}return tb(e,A,M.d,_,l,M.g),A},x=v(-1,t.l),p=v(1,t.r),f=new st;if(n.pose==="tablet"){e.box(-.005,1.2,-.33,.27,.19,.014,1710878,1,0,.2,0,-.75),f.box(-.005,1.207,-.326,.245,.165,.004,5224678,.9,0,0,0,-.75);for(let _=0;_<6;_++)f.box(-.07+_%3*.06,1.215+(_>2?.04:0),-.32+(_>2?-.035:0),.04,.016,.003,_%2?16757575:16777215,1.4,0,0,0,-.75)}if(n.pose==="hips"&&(vt(e,[[p[0],p[1]-.09,p[2]+.11,.012],[p[0],p[1]-.1,p[2]-.16,.012]],10922155,0,10,5),e.box(p[0],p[1]-.1,p[2]-.19,.02,.062,.07,10922155,1,0,.25).box(p[0],p[1]-.125,p[2]-.225,.02,.016,.04,10922155).box(p[0],p[1]-.075,p[2]-.225,.02,.016,.04,10922155)),n.pose==="helmet"){e.add(new xt(.15,32,22).scale(1,1.02,1.08).translate(-.305,1,-.09),15526628),e.box(-.305,1+.15,-.09+.01,.045,.03,.22,s,1,0,.3);for(let A of[-1,1])e.add(new Ot(.045,.05,.03,20).rotateZ(Ee/2).translate(-.305+A*.148,1-.02,-.09+.01),s);let P=new xt(.146,28,14,0,Ee*2,Ee*.3,Ee*.36).scale(.95,1,1.04).translate(-.305,1+.002,-.09-.02);f.add(P,1839622,1,.8),vt(e,[[-.305-.05,1-.13,-.09-.1,.012],[-.305,1-.14,-.09-.13,.012],[-.305+.05,1-.13,-.09-.1,.012]],2500394,0,8,8)}if(n.pose==="kneel"){let _=[.01,.745,-.52];vt(e,[[_[0],_[1]-.03,_[2]+.06,.02],[_[0],_[1]+.02,_[2]-.08,.017],[_[0],_[1]+.1,_[2]-.2,.011]],3947841,0,12,10),e.box(_[0],_[1]-.02,_[2]+.08,.045,.09,.05,12737052,1,0,.25),e.pipe([[_[0],_[1]-.06,_[2]+.08],[.1,.34,-.35],[.35,.06,-.1],[.9,.04,.2]],.012,1579291,8),f.add(new xt(.018,10,8).translate(_[0],_[1]+.115,_[2]-.225),10474751,14)}return{body:e.done(),extra:f.parts.length?f.done():null,head:ib(n),neck:h(0,1.635,-.012),lean:t.lean}}function rb(n,e,t,i,s,r,o){n.box(t,i+.06,s+.42,.52,.74,.14,2500394,1,0,.3).box(t,i-.18,s,.9,.1,1.9,1513498),n.loft([[s-.1,t,i+.06,.2,.24,2.4],[s+.3,t,i+.1,.27,.26,2.4]],o,14),n.add(new xt(.19,18,14).scale(1,1.05,1.1).translate(t,i+.5,s+.1),15131352),n.add(new xt(.18,16,10,0,Ee*2,Ee*.3,Ee*.4).translate(t,i+.5,s+.06),1380362),n.box(t,i+.7,s+.14,.05,.05,.3,o,1,0,.3),n.box(t,i+.06,s-.75,.6,.26,.2,2763567),e.box(t-.14,i+.15,s-.62,.16,.1,.02,6281471,1.5).box(t+.14,i+.15,s-.62,.16,.1,.02,16751164,1.4)}var ob={strizh:{body:[[-6,0,-.12,.1,.07,2],[-5.2,0,-.08,.3,.2,2.4],[-3.6,0,0,.62,.44,2.8],[-1.9,0,.05,.95,.68,2.9],[.2,0,.06,1.12,.78,3],[1.9,0,.06,1,.7,3],[2.8,0,.06,.66,.5,2.6]],cab:[0,.52,-2],eng:[[1.88,.1,-1.35,2.35,.92]],w:[[[1.3,.02,.55,3.7,.4],[6.4,-.34,2.35,1.25,.11],.44,.62,1]],can:[[.62,.05,-3.3,1.2,.14],[2.35,.2,-2.65,.5,.05]],fin:[[1.88,.95,1.3,1.9,.2],[2.5,3.1,2.4,.75,.08]]},shershen:{body:[[-6.8,0,-.2,.07,.06,2],[-5.6,0,-.14,.24,.18,2.2],[-3.6,0,-.02,.5,.4,2.4],[-1.6,0,.08,.74,.62,2.5],[.8,0,.08,.8,.64,2.6],[2.6,0,.06,.56,.46,2.4]],cab:[0,.44,-2.1],eng:[[1.32,.3,-.9,2.3,.72],[1.5,-.62,-.2,2.2,.5]],w:[[[.9,.1,-.1,3.4,.34],[5.1,-.5,3.5,.85,.09],.3,.42,1],[[.9,-.1,1.6,1.6,.2],[2.9,-1.35,3,.5,.06],.5,.7]],can:[[.4,.02,-4.1,1,.1],[1.7,-.05,-3.3,.35,.04]],fin:[[1.2,.9,1.4,1.8,.16],[2.1,3.5,3.1,.5,.06]]},bastion:{body:[[-5,0,-.2,.5,.26,3.4],[-4.3,0,-.16,.95,.5,3.6],[-2.6,0,0,1.3,.84,3.8],[0,0,.1,1.55,1.05,3.8],[2,0,.1,1.5,1,3.8],[3,0,.06,1.1,.7,3.2]],cab:[0,.74,-2],eng:[[2.62,.25,-1.7,2.5,1.12]],w:[[[1.6,-.3,.2,4.2,.6],[6.7,-.8,.9,2.3,.26],.5,.74,1],[[1.6,.3,-1.2,1.6,.34],[4.3,1.2,-.6,1,.16],.5,.72,2]],fin:[[2.62,1.3,1.2,2.1,.3],[2.9,2.7,1.8,1.2,.14]],arm:1},kometa:{body:[[-6.4,0,-.1,.08,.08,2],[-5,0,-.06,.38,.28,2.3],[-3,0,.02,.74,.55,2.5],[-.6,0,.08,1.02,.74,2.6],[1.6,0,.08,.94,.66,2.6],[2.9,0,.06,.6,.46,2.4]],cab:[0,.52,-2.3],eng:[[1.75,.12,-1.2,2.6,.9]],w:[[[1.3,0,1.2,3.1,.36],[6.6,.1,-2.3,1,.1],.45,.64,1],[[1.2,-.3,1.5,1.8,.2],[3.6,-1.5,2.6,.6,.07],.5,.7]],can:[[.6,.1,-3.4,1,.12],[2,.5,-3,.4,.05]],fin:[[1.75,.95,1.6,1.7,.18],[2.9,2.9,2.9,.6,.07]]},fantom:{body:[[-6.2,0,-.05,.06,.04,1.5],[-4.6,0,0,.62,.26,1.6],[-2.2,0,.04,1.35,.56,1.7],[.6,0,.04,1.75,.7,1.8],[2.4,0,.02,1.5,.46,1.8],[3,0,0,1.2,.3,1.8]],cab:[0,.4,-1.8],eng:[[1.1,.06,-.6,2.4,.66]],w:[[[1.1,0,-.5,5.6,.34],[6.9,-.1,3.3,.8,.07],.36,.44,1],[[4.2,-.02,2.3,1.6,.12],[5.6,1.3,3.8,.4,.04],.6,.8]],fin:[[1.3,.5,1.6,1.6,.14],[2.6,2,3,.5,.05]]},grom:{body:[[-5.4,0,-.3,.3,.2,3],[-4.4,0,-.24,.74,.42,3.4],[-2.4,0,-.05,1.12,.8,3.4],[.2,0,.1,1.36,1.02,3.4],[2.2,0,.14,1.3,.98,3.4],[2.9,0,.1,.9,.7,3]],cab:[0,.66,-2.2],eng:[[2.35,.55,-1.3,2.4,.84],[2.2,-.85,-.8,2.2,.7]],w:[[[1.4,.1,.4,3.8,.5],[6.9,1,1.4,1.5,.16],.4,.56,1],[[1.4,-.3,.5,3.4,.44],[6.2,-1.9,1.3,1.4,.14],.4,.56,1]],fin:[[2.35,1.35,1.2,1.8,.22],[2.7,3,2.1,.8,.09]],arm:1}};function mm(n,e){On(4242);let t=ob[n.id],i=n.W,s=n.O,r=new st,o=new st,a=new st,l=[],c=[],u=new _e(...n.glow.map(x=>x/6.5));r.loft(t.body,i,36);let h=x=>{let p=t.body;for(let f=1;f<p.length;f++)if(x<=p[f][0])return mt(p[f-1],p[f],(x-p[f-1][0])/(p[f][0]-p[f-1][0]));return p.at(-1)};for(let x of[-4.2,-3.1,-.7,.5,1.6]){let p=h(x);r.loft([[x-.035,p[1],p[2],p[3]*1.012,p[4]*1.012,p[5]],[x+.035,p[1],p[2],p[3]*1.012,p[4]*1.012,p[5]]],ps,36)}{let x=h(-4.7),p=h(-4.1);r.loft([[-4.7,0,x[2],x[3]*1.02,x[4]*1.02,x[5]],[-4.1,0,p[2],p[3]*1.02,p[4]*1.02,p[5]]],s,36)}r.mirror(x=>r.pipe([[x*.05,t.body[0][2],t.body[0][0]+.2],[x*.06,t.body[0][2],t.body[0][0]-1.1]],.022,Bt,5));{let x=h(.8),p=x[2]+x[4];r.box(0,p,.9,x[3]*.74,.26,3,5657420).box(0,p+.12,.9,x[3]*.46,.2,2.7,i),r.greeble(46,-x[3]*.62,x[3]*.62,-.4,2.3,p+.06,i,.62),r.mirror(f=>r.pipe([[f*x[3]*.5,p+.1,-.5],[f*x[3]*.56,p+.16,.7],[f*x[3]*.42,p+.08,2.3]],.055,Bt)),r.greeble(26,-x[3]*.6,x[3]*.6,-2,2.4,x[2]-x[4],5986384,.8,-1),r.mirror(f=>{for(let _=0;_<9;_++){let M=-3+_*.62,b=h(M);r.box(f*b[3]*.985,b[2]+se(-.2,.2)*b[4],M,.09,b[4]*se(.3,.7),se(.3,.52),_%4===1?s:_%3?i:6315349)}}),r.box(0,p+.3,2.2,.1,.5,.6,s).pipe([[0,p+.4,1.9],[0,p+1.15,2.25]],.02,Bt,5)}{let x=t.body.at(-1),p=x[0],f=x[3],_=x[4];r.loft([[p-.02,x[1],x[2],f*1.03,_*1.03,x[5]],[p+.16,x[1],x[2],f*.98,_*.98,x[5]]],Yn,30),r.loft([[p+.14,x[1],x[2],f*.84,_*.82,x[5]],[p+.19,x[1],x[2],f*.84,_*.82,x[5]]],1052947,30);for(let M=-2;M<3;M++)r.box(x[1],x[2]+M*_*.28,p+.2,f*1.4,.045,.1,Bt);r.box(x[1],x[2],p+.24,f*.5,_*.7,.16,3026739,1,0,.3),r.tube(x[1],x[2],p+.34,_*.24,_*.3,.2,Bt,16),o.add(new fs(_*.2,16).translate(x[1],x[2],p+.45),u,2.2,0),r.mirror(M=>o.box(M*f*.62,x[2]+_*.1,p+.24,.08,.16,.05,16726554,3))}let[m,d,v]=t.cab;rb(r,o,m,d,v,i,s);{let x=[[-1.5,.1,.05],[-1.1,.33,.32],[-.4,.5,.62],[.25,.52,.7],[.8,.42,.5],[1.3,.24,.16]];a.loft(x.map(([p,f,_])=>[v+p,m,d+.02,f,_,2.1]),10470618,24);for(let p of[1,2,4]){let[f,_,M]=x[p];r.add(new _i(1,.06,6,20,Ee).scale(_*1.03,M*1.05,1).translate(m,d+.02,v+f),p===4?i:5591885)}r.mirror(p=>r.pipe(x.map(([f,_])=>[m+p*_*1.02,d+.04,v+f]),.055,i))}for(let[x,p,f,_,M]of t.eng)r.mirror(b=>{let P=eb(r,o,b*x,p,f,_,M,i,s,u,e);l.push(P),r.box(b*x*.55,p,(f+_)/2,x*.6,M*.7,(_-f)*.5,4868162)});for(let[x,p,f,_,M]of t.w)r.mirror(b=>{let P=S=>[S[0]*b,...S.slice(1)],A=P(x),R=P(p),C=ai(R[1]-A[1])>ai(R[0]-A[0]);r.wing(A,mt(A,R,f),i).wing(mt(A,R,f),mt(A,R,_),s).wing(mt(A,R,_),R,i);for(let S of[f,_,.16]){let D=mt(A,R,S),H=mt(A,R,S+.008);D[4]*=1.05,H[4]*=1.05,D[3]*=1.004,H[3]*=1.004,r.wing(D,H,ps)}let E=S=>{let D=mt(A,R,S);return[D[0],D[1],D[2]+D[3]*.5+D[3]*.09,D[3]*.15,D[4]*.3]};if(r.wing(E(.2),E(.52),6973279).wing(E(.55),E(.9),s),!C)for(let S=0;S<15;S++){let D=se(.08,.92),H=se(-.3,.24),N=mt(A,R,D),X=Qy(R[1]-A[1],R[0]-A[0]);r.box(N[0],N[1]+N[4]*.46,N[2]+N[3]*H,se(.14,.55),.05,se(.14,.6),se()<.5?i:6315349,.95,b>0?X:X-Ee)}if(!C){let S=mt(A,R,.1),D=mt(A,R,.9);r.pipe([[S[0],S[1]+S[4]*.5,S[2]-.3],mt(S,D,.5).slice(0,3).map((H,N)=>N===1?H+.22:H-(N===2?.1:0)),[D[0],D[1]+D[4]*.5,D[2]-.1]],.035,Bt,5)}if(o.box(R[0],R[1]+.12,R[2]+R[3]*.3,.09,.07,.16,b<0?16722458:3538810,3.5),M){let S=R[0],D=R[1],H=R[2]-.3,N=1+e.dmg*.22,X=M===2?.8:1;r.loft([[H-1.1*X,S,D,.13*N,.13*N,2.4],[H-.5,S,D,.21*N,.21*N,2.6],[H+1.2*X,S,D,.2*N,.2*N,2.6],[H+1.8*X,S,D,.1,.1,2]],i,16),r.tube(S,D,H+1,.23*N,.23*N,.2,s);for(let y of e.dmg>1?[-1,1]:[0]){r.tube(S+y*.1,D,H-2*X,.055*N,.065*N,2*X,Yn,10).tube(S+y*.1,D,H-3*X,.09*N,.09*N,.26,Bt,10);for(let F=0;F<4;F++)r.tube(S+y*.1,D,H-(1.4+F*.3)*X,.1*N,.1*N,.06,Bt,10)}(M===1||!c.length)&&c.push([S,D,H-3.2*X])}});if(t.can&&r.mirror(x=>{let p=f=>[f[0]*x,...f.slice(1)];r.wing(p(t.can[0]),p(mt(...t.can,.6)),i).wing(p(mt(...t.can,.6)),p(t.can[1]),s)}),r.mirror(x=>{let p=b=>[b[0]*x,...b.slice(1)],[f,_]=t.fin.map(p);r.wing(f,mt(f,_,.58),i).wing(mt(f,_,.58),mt(f,_,.8),s).wing(mt(f,_,.8),_,i),r.wing(mt(f,_,.57),mt(f,_,.59),ps);let M=mt(f,_,.3);r.box(M[0],M[1],M[2]+.1,M[4]*1.3,.5,.6,6315349),o.box(_[0],_[1]+.05,_[2]+.2,.07,.07,.18,16777215,2)}),(t.arm||e.hp)&&r.mirror(x=>{for(let p=0;p<(t.arm?2:0)+e.hp*2;p++){let f=-2.5+p*1.15,_=h(f);r.box(x*_[3]*1.04,_[2]+.08,f,.16,_[4]*1.15,.98,p%2?s:9078395,1,x*-.06,.25);for(let M of[-1,1])r.box(x*_[3]*1.12,_[2]+.08+M*_[4]*.4,f,.07,.08,.08,Bt)}}),e.mag){let x=h(-3.2);r.mirror(p=>{p<0&&e.mag<2||(r.add(new xt(.34,18,8,0,Ee*2,0,Ee*.38).rotateX(-Ee*.62).translate(p*.4,x[2]+x[4]+.34,-3),Bt),o.add(new xt(.07,8,6).translate(p*.4,x[2]+x[4]+.45,-3.2),5823743,3))})}return{hull:r.done(),glow:o.done(),glass:a.done(),eng:l,guns:c}}function gm(){On(91);let n=3947329,e=10230290,t=new st,i=new st;t.loft([[-3.2,0,0,.1,.08,2],[-2.2,0,.02,.44,.3,2.2],[-.6,0,.05,.8,.56,2.4],[1,0,.05,.78,.54,2.6],[2.1,0,0,.5,.4,2.4]],n,24).box(0,.52,.5,.36,.4,2,5591898).greeble(26,-.5,.5,-.4,1.9,.55,6710123,.7),i.box(0,.2,-2.05,.56,.07,.3,16722448,5);for(let s=0;s<4;s++)t.box(0,.06+s*.1-.2,-2.35+s*.1,.5-s*.05,.03,.2,ps);return t.mirror(s=>{let r=[[s*.6,0,.7,2.6,.38],[s*2.3,.5,.9,1.9,.24],[s*3.5,.3,-.7,1.4,.16],[s*3.5,-.2,-2.7,.5,.05]];t.wing(r[0],r[1],n).wing(r[1],r[2],e).wing([s*3.3,.3,-.6,1.7,.16],[s*3.95,-.1,-2.9,.7,.05],5920607),t.wing([s*.5,-.2,.8,1.6,.24],[s*2,-1.7,-.4,.6,.06],n).wing([s*1.6,-1.3,-.1,.8,.1],[s*2.05,-1.8,-1.2,.3,.04],e),t.loft([[-.2,s*.95,.02,.28,.28,2],[.8,s*.95,.02,.42,.42,2],[2,s*.95,.02,.4,.4,2]],2763310,16),t.add(new Ot(.36,.43,.8,14,1,!0).rotateX(Ee/2).translate(s*.95,.02,2.35),Yn),Yo(i,s*.95,.02,2.2,.37,16724504,1.1),t.tube(s*1.35,-.18,-1.3,.06,.08,2.2,Yn,8).tube(s*1.35,-.18,-2.3,.1,.1,.22,Bt,8);for(let o=0;o<6;o++)t.box(s*se(1.2,2.9),.44+se(0,.1),se(.1,1.2),.3,.07,.4,5591898)}),[t.done(),i.done()]}function xm(){On(17);let n=2894641,e=12590352,t=12159532,i=new st,s=new st;i.loft([[-4.4,0,0,.08,.08,2],[-3,0,.04,.4,.32,2.2],[-1,0,.1,.78,.6,2.4],[1.2,0,.1,.85,.62,2.6],[2.5,0,.04,.56,.44,2.4]],n,26).greeble(34,-.55,.55,-.6,2.2,.66,6117986,.7),s.box(0,.34,-2.4,.44,.08,.5,16756768,4);for(let[r,o]of[[Ee/2,1],[Ee/2+2.15,0],[Ee/2-2.15,0]]){let a=new st;a.wing([.6,0,.8,3.2,.4],[2.4,0,.3,2,.26],n).wing([2.4,0,.3,2,.26],[3,0,.05,1.6,.2],t).wing([3,0,.05,1.6,.2],[4.2,0,-2.2,.5,.06],e);for(let u of a.parts)u.rotateZ(r),i.parts.push(u);let l=Cn(r)*2.4,c=an(r)*2.4;i.tube(l,c,-1.4,.07,.1,2.6,Yn,8),s.box(l,c,-2.75,.1,.1,.1,16726554,5)}for(let[r,o]of[[-.55,-.1],[.55,-.1],[0,.55]])i.add(new Ot(.34,.44,1,14,1,!0).rotateX(Ee/2).translate(r,o,2.7),Yn),i.tube(r,o,1.9,.3,.42,1,2302759,14),Yo(s,r,o,2.55,.36,16734746,1.1);return[i.done(),s.done()]}var Jr=(n,e,t,i,s,r=1,o=5920864)=>{n.add(new Ot(1.1*s,1.35*s,.8*s,16).translate(e,t+.3*s*r,i),o),n.box(e,t+1.1*s*r,i+.1*s,1.5*s,1.1*s,2*s,o,1,0,.2),n.mirror(a=>n.tube(e+a*.4*s,t+1.2*s*r,i-1.9*s,.13*s,.17*s,2.6*s,Yn,8).tube(e+a*.4*s,t+1.2*s*r,i-3.1*s,.22*s,.22*s,.4*s,Bt,8))},Jh=(n,e,t,i=16767392,s=16742970)=>{for(let r=0;r<e;r++){let[o,a,l,c]=t(r);n.box(o,a,l,c?.16:.5,.22,c?.5:.16,se()<.8?i:s,se(1.5,4),0,0)}};function vm(){On(5);let n=4868431,e=6841965,t=9181972,i=new st,s=new st;i.loft([[-30,0,0,3.6,2.4,4],[-22,0,0,4.4,3,4],[-6,0,.4,5.4,4,4],[12,0,.8,7,5,4],[26,0,.8,7.6,5.4,4],[31,0,.6,6.4,4.4,4]],n,32),i.box(0,0,-30,20,3.4,8,e,1,0,.22).box(0,0,-34.6,17,2,2.4,2829103,1,0,.3).box(0,2,-29,16,1,5,t,1,0,.3),i.mirror(r=>{i.box(r*9.4,0,-29,3,5,12,n,1,0,.25).tube(r*9.4,0,-37,.5,.7,7,Yn,12).tube(r*9.4,0,-40,.9,.9,1.2,Bt,12),i.box(r*7.4,.4,2,2.2,4.4,40,e,1,0,.2).box(r*8.2,.4,4,1.2,1.6,34,t,1,0,.25),i.wing([r*7,-1,16,20,2],[r*17,-4,22,9,.8],n).wing([r*14.4,-3.2,20.4,12,1.1],[r*17.2,-4.1,22.1,9,.9],t),Jr(i,r*5,5,-8,1.3),Jr(i,r*5.4,5.7,6,1.3),Jr(i,r*13,-1.8,18,1.1)}),i.box(0,7.4,17,9,5,14,e,1,0,.16).box(0,11,18,6,3,9,n,1,0,.16).box(0,13.6,17,13,2.2,5,e,1,0,.3).box(0,15.4,19,3,2,3,t,1,0,.2),i.mirror(r=>i.pipe([[r*3,14.5,19],[r*3.4,21,21]],.12,Bt).add(new xt(1.3,16,8,0,Ee*2,0,Ee*.4).rotateX(-1.2).translate(r*5,15.6,18),Bt)),i.greeble(170,-5,5,-24,10,4.6,e,3.4).greeble(90,-6,6,-20,28,-4.6,3815742,3.6,-1),i.mirror(r=>{for(let o=0;o<40;o++)i.box(r*8.7,se(-1.6,2.2),se(-16,22),.9,se(.4,1.6),se(.6,3),se()<.15?t:e)});for(let[r,o,a]of[[-4.2,2.4,2.3],[4.2,2.4,2.3],[-4.2,-2.2,2.3],[4.2,-2.2,2.3],[0,.2,1.8]])i.loft([[28,r,o,a*1.05,a*1.05,2],[32,r,o,a*1.2,a*1.2,2]],2763053,22),i.add(new Ot(a*.95,a*1.2,3.4,22,1,!0).rotateX(Ee/2).translate(r,o,33.4),Yn),i.add(new Ot(a*.85,a*1.08,3.4,22,1,!0).scale(-1,1,1).rotateX(Ee/2).translate(r,o,33.4),657932),Yo(s,r,o,32.8,a*.9,16726550,1.1);return Jh(s,120,r=>r<60?[(r%2?1:-1)*4.55,se(5.6,9.4),se(11,23),1]:r<80?[se(-6,6),13.6+se(-.5,.6),14.4]:[(r%2?1:-1)*8.55,se(-1,2),se(-15,22),1]),[i.done(),s.done()]}function _m(){On(8);let n=4673626,e=6779260,t=11039770,i=new st,s=new st;i.mirror(r=>{i.loft([[-31,r*13,0,1.6,2.4,3.4],[-22,r*13,0,4,5,3.6],[2,r*13,0,5.4,6.6,3.8],[24,r*13,0,5,6,3.8],[30,r*13,0,4,4.8,3.6]],n,30),i.box(r*18.4,0,2,1.4,5,36,e,1,0,.2).box(r*19,2.8,2,.9,1,34,t,1,0,.25),i.greeble(80,r*10,r*16,-20,22,5.9,e,3).greeble(40,r*10,r*16,-20,22,-5.9,3488837,3.2,-1),Jr(i,r*13,6.4,-14,1.2),Jr(i,r*13,6.8,14,1.3),Jr(i,r*13,-6.6,0,1.2,-1);for(let o of[2.6,-2.6])i.add(new Ot(2,2.5,4,20,1,!0).rotateX(Ee/2).translate(r*13,o,32),Yn),Yo(s,r*13,o,31,1.9,16752672);for(let o=0;o<5;o++)s.box(r*8.1,0,-14+o*7.5,.1,4.6,5.2,16757575,1.1);Jh(s,60,()=>[r*18.3+r*.82,se(-2,2),se(-15,19),1])});for(let r of[4.6,-4.6])i.box(0,r,0,18,2.2,38,e,1,0,.16);for(let r=0;r<6;r++)i.box(0,3.3,-15+r*6.4,16,.6,.8,t).box(0,-3.4,-15+r*6.4,16,.5,.8,2896184),s.box(0,-3.2,-12+r*6.4,10,.06,.3,16767120,2.5);return i.box(0,8.6,6,8,6,12,n,1,0,.18).box(0,13,7,12,2.6,5,e,1,0,.3).box(0,15.6,8,3,3,3,t,1,0,.2),i.greeble(60,-7,7,-16,18,5.7,e,2.6),Jh(s,24,()=>[se(-5.5,5.5),13+se(-.6,.6),4.4]),i.pipe([[0,16,8],[0,24,9]],.16,Bt),[i.done(),s.done()]}function ym(){On(6);let n=new st,e=new st,t=30,i=(s,r)=>{let o=new st,a=new st;r(o,a);for(let l of o.parts)l.rotateZ(s),n.parts.push(l);for(let l of a.parts)l.rotateZ(s),e.parts.push(l)};for(let s=0;s<t;s++)i(s/t*Ee*2,(r,o)=>{let a=s%5===0;r.box(19,0,0,a?7:4,3.9,a?12:7,a?5582927:4604492,1,0,.2),r.box(19.4,0,-3.8,2.4,2.6,1,6775406),s%2&&r.box(21.4,0,0,1.4,2.2,4,6973042),o.box(16.9,0,0,.3,2.2,.7,16732888,3);for(let l=0;l<5;l++)r.box(19+se(-1.6,1.8),se(-1.4,1.4),se(3.4,4.2),se(.5,1.4),se(.4,1),.7,se()<.3?8006250:6973042);a&&(r.box(12.4,0,0,8,1,1.6,3486011,1,0,.25).box(12.4,0,1.2,6,.4,.5,8006250),r.tube(22,0,-5,.9,1.4,8,2828336,16).tube(22,0,-9.4,1.3,1.3,1,Bt,16),o.tube(22,0,-9.95,.7,.7,.1,16739040,14,!1,6),r.loft([[-1.6,8.6,0,.4,.8,2.4],[0,8.6,0,.7,1.4,2.4],[1.6,8.6,0,.4,.8,2.4]],5582927,14))});return[n.done(),e.done()]}function bm(){On(44);let n=new st,e=new st,t=7170660,i=9078397;n.add(new _i(.62,.075,10,48).rotateX(Ee/2),t);for(let s=0;s<24;s++){let r=s/24*Ee*2;n.box(Cn(r)*.63,0,an(r)*.63,.13,.19,.11,s%6?i:10107424,1,0,.2,-r),s%6===0&&n.box(Cn(r)*.3,0,an(r)*.3,.6,.05,.06,t,1,0,.2,-r);for(let o=0;o<4;o++)e.box(Cn(r+o*.05)*.7,se(-.05,.05),an(r+o*.05)*.7,.02,.018,.02,16768160,3,0,0)}n.loft([[-1,0,0,.04,.04,2],[-.7,0,0,.1,.1,2],[-.2,0,0,.16,.16,2],[.25,0,0,.15,.15,2],[.6,0,0,.08,.08,2],[1,0,0,.05,.05,2]],i,20),n.parts.at(-1).rotateX(Ee/2);for(let s=0;s<60;s++){let r=se(0,6.28),o=se(-.6,.6);n.box(Cn(r)*.14,o,an(r)*.14,.07,se(.03,.14),.05,se()<.15?10107424:t,1,0,.1,-r),s%2&&e.box(Cn(r)*.165,o,an(r)*.165,.014,.014,.014,16768160,3,0,0)}return n.mirror(s=>{n.box(s*.28,.82,0,.5,.02,.02,t);for(let r=0;r<3;r++)n.box(s*(.2+r*.15),.82,0,.13,.012,.46,1847125)}),e.add(new xt(.03,8,6).translate(0,-1.02,0),16726554,5),[n.done(),e.done()]}function Kh(n){On(n?71:70);let e=new st,t=new st,i=n?5591118:7828588,s=n?16726552:7325951;e.loft([[-1,0,0,.05,.04,3],[-.6,0,0,.13,.09,3.4],[.3,0,0,.17,.12,3.4],[.9,0,0,.12,.1,3]],i,18).box(0,.16,.35,.14,.14,.3,i,1.1).box(0,.27,.36,.24,.05,.1,i,1.2),e.mirror(r=>e.wing([r*.14,0,.4,.7,.06],[r*.5,n?-.12:.04,.62,.3,.03],i).loft([[.2,r*.5,n?-.12:.04,.05,.05,2],[.95,r*.5,n?-.12:.04,.06,.06,2]],i,10)),e.greeble(70,-.12,.12,-.6,.8,.1,i,.16);for(let r=0;r<60;r++)t.box((r%2?1:-1)*.165,se(-.05,.06),se(-.5,.7),.01,.01,.02,16769200,2.5,0,0);for(let r of[-.5,0,.5])t.add(new fs(.055,10).translate(r,r?n?-.12:.04:0,.97),s,7);return[e.done(),t.done()]}function Mm(){On(33);let n=new st;n.loft([[-1.2,0,0,.12,.1,3],[-.7,0,0,.28,.22,3.4],[.3,0,0,.32,.26,3.4],[1,0,0,.22,.2,3]],5920336,18).box(.1,.3,.4,.3,.22,.7,7169886).wing([-.2,0,.1,1.1,.1],[-.95,-.1,.5,.5,.05],4867906).wing([.2,0,.3,.8,.1],[.6,.2,.5,.5,.06],8007452),n.mirror(t=>n.tube(t*.15,0,1.15,.12,.16,.5,ps,12)),n.greeble(60,-.26,.26,-.9,.9,.24,6972764,.5);for(let t=0;t<26;t++)n.box(se(-.3,.3),se(-.26,.26),se(-1.2,.9),se(.04,.2),se(.03,.16),se(.05,.4),se()<.2?8007452:3815218,1,se(-.6,.6));for(let t=0;t<9;t++)n.box(se(-.2,.2),se(-.2,.2),-1.1-se(0,.5),.025,.025,se(.4,1),3815218,1,se(0,3),.1,se(-.5,.5));return n.done()}function Sm(n,e){On(12);let t=new st,i=new st,s=12;for(let r=0;r<s;r++){let o=r/s*Ee*2,a=new st,l=new st,c=2*(n+3)*Math.tan(Ee/s);a.box(n+4,0,0,2,c*.98,e*.98,r%3?4868163:3947320,1,0,.08);for(let u of[-e/2+1,0])a.box(n+1.4,0,u,3.6,c*.8,1.8,6117971,1,0,.16);for(let u=0;u<12;u++)a.box(n+2.4+se(0,.6),se(-c*.4,c*.4),se(-e*.46,e*.46),se(.6,1.8),se(.5,3),se(1,7),se()<.12?9054742:se()<.5?3420718:7038815);if(a.pipe([[n+2.2,c*.3,-e/2],[n+2,c*.33,0],[n+2.2,c*.3,e/2]],.28,7828330),r%3===0)for(let u of[-e*.3,e*.12])l.box(n+2.5,0,u,.3,.7,5,16761466,4);else r%3===1&&l.box(n+2.6,c*.1,0,.2,.22,e*.8,16726556,1.7);for(let u of a.parts)u.rotateZ(o),t.parts.push(u);for(let u of l.parts)u.rotateZ(o),i.parts.push(u)}return[t.done(),i.done()]}function Em(){On(3);let n=new st,e=new st;n.box(0,0,0,1,1,1,6969928,1,0,.06);for(let t=-4;t<5;t++)n.box(t*.11,0,.5,.05,.9,.12,t%2?13081118:2236962);for(let t=0;t<16;t++)n.box(se(-.45,.45),se(-.4,.4),-.52,se(.03,.1),se(.1,.3),.1,4868163);return e.box(0,.52,.3,.94,.05,.1,16730650,3.5).box(0,-.52,.3,.94,.05,.1,16730650,3.5),[n.done(),e.done()]}function wm(){On(77);let n=new st,e=new st,t=22,i=15,s=-26,r=24,o=6250595,a=3553082,l=12737052;for(let c=-5;c<5;c++)for(let u=-6;u<6;u++)n.box(c*4.4+2.2,-.3,u*4.4+1,4.32,.5,4.32,c+u&1?4934735:4408391,se(.85,1.1),0,.03);n.add(new Ot(9.2,9.8,.5,72).translate(0,.2,0),3816254).add(new Ot(8.6,8.6,.12,72).translate(0,.5,0),5592666).add(new _i(9.25,.13,8,90).rotateX(Ee/2).translate(0,.45,0),l);for(let c=0;c<48;c++){let u=c/48*Ee*2;c%2&&e.box(Cn(u)*9,.47,an(u)*9,.5,.05,.13,7330047,2.6,0,0,-u-Ee/2),c%4===0&&n.box(Cn(u)*7.6,.57,an(u)*7.6,1.2,.03,.26,13081118,1,0,0,-u)}n.mirror(c=>{n.box(c*(t+.6),i/2,0,1,i+1,r-s+4,o,.8,0,.03);for(let u=0;u<7;u++){let h=s+3+u*7.6;n.box(c*(t-.3),i/2,h,1.6,i,1.2,a,1.2,0,.12).box(c*(t-2.6),i-1.6,h,5.4,1,1,a,1.2,c*-.5,.12),e.box(c*(t-1.15),6.4,h,.1,4.6,.22,16764822,3),n.box(c*(t-1.15),.9,h,.2,1.2,1.24,l)}for(let u of[10.6,11.3,12])n.pipe([[c*(t-.8),u,s],[c*(t-.9),u-.12,0],[c*(t-.8),u,r]],.2,u>11?Bt:9255452);for(let u=0;u<46;u++){let h=se(.6,3);n.box(c*(t-.1),se(1,9.6),se(s+2,r-2),se(.3,.8),h,se(.6,3),se()<.1?l:se()<.5?a:7632250,1,0,.1)}for(let u=0;u<40;u++)e.box(c*(t-.55),se(1.4,8),se(s+2,r-2),.06,.08,.16,se()<.5?5626111:se()<.6?16756784:5963658,3,0,0)}),n.box(0,i+.8,0,t*2+2,1,r-s+4,a,.7,0,.02);for(let c=0;c<6;c++){let u=s+6+c*8;n.box(0,i-.3,u,t*2,.7,.7,5592666);for(let h=-4;h<4;h++)n.box(h*5+2.5,i-1,u,5.2,.22,.22,5592666,1,h&1?.3:-.3)}for(let c of[-11,0,11])for(let u of[-12,0,12])n.box(c,i-.7,u,7,.4,2.4,2500394),e.box(c,i-.93,u,6.6,.06,2,16773336,c?2.2:3.2,0,0);n.box(0,i/2,r+1,t*2+2,i+1,1,o,.8,0,.03);for(let c=-4;c<5;c++)n.box(c*4.8,i/2,r+.2,1,i,.8,a,1.2);n.box(0,4.4,r+.1,13,9,.6,4868943,1,0,.05).box(0,9.4,r-.1,14.4,.9,.9,l);for(let c=0;c<7;c++)n.box(0,1+c*1.2,r-.3,12.4,.12,.2,a);n.mirror(c=>n.box(c*18.6,i/2,s-.6,8,i+1,2,o,.85,0,.05).box(c*14.4,6,s-.4,1.3,13,2.6,l,1,0,.16)),n.box(0,13.4,s-.4,30,2.6,2.6,a,1.2,0,.14),n.mirror(c=>e.box(c*13.65,6,s+.2,.1,12,.3,6277375,3.4,0,0)),e.box(0,12.02,s+.2,27,.1,.3,6277375,3.4,0,0);for(let c=0;c<14;c++)n.box(-13+c*2,-.02,s+1.6,1.1,.08,1,13081118,1,0,0,.6);n.box(-17,1.1,4,3.4,.25,9,7828330,1,0,.1);for(let c of[.4,7.6])n.mirror(u=>n.box(-17+u*1.4,.5,c,.24,1,.24,a));n.greeble(40,-18.3,-15.8,0,8,1.28,9078395,1.5),n.box(-19.4,4.4,4,.3,3.2,8,a);for(let c=0;c<12;c++)n.box(-19.1,se(3.2,5.6),se(.6,7.4),.14,se(.5,1.2),.16,se()<.4?l:Bt,1,0,.2,0,se(-.4,.4));e.box(-19.15,6.2,4,.1,.12,7.4,16773336,3,0,0);for(let[c,u,h,m,d,v,x,p]of[[16.6,1,10,3,2.2,3,7040856,.1],[17,2.9,10.3,2,1.6,2,l,.3],[13.4,.8,13.4,2.4,1.7,2.4,5592666,.5],[16.8,.9,5.6,2.2,1.9,3.6,5202544,-.1],[-15,.9,14.6,3,1.9,2.4,7040856,.25],[-12,.6,17,2,1.3,2,l,-.4]]){n.box(c,u,h,m,d,v,x,1,0,.06,p);for(let f of[-.3,.3])n.box(c,u,h,m*1.03,d*.1,v*1.03,a,1,0,.1,p)}for(let c=0;c<5;c++)n.add(new Tl(.42,1.7,5,14).translate(18.8,1.4,-6-c*1.2),c%2?10103320:4156038),n.add(new Ot(.14,.14,.4,8).translate(18.8,2.8,-6-c*1.2),Bt);return n.pipe([[-15.6,1.4,2],[-13,.1,1],[-11,.06,3.4],[-9.4,.3,2.6],[-6.4,1.5,2.4]],.13,1579291,8).pipe([[18,1.2,-6],[14,.1,-4],[11.4,.08,-5.6],[9.4,.4,-3.4],[6.2,1.5,-.4]],.13,9255452,8),n.box(0,i-1.6,2,1,.8,36,l,1,0,.1).box(0,i-2.4,13,2.2,1.2,2.2,a).pipe([[0,i-3,13],[.1,i-5,13],[0,i-6.2,13]],.06,Bt).box(0,i-6.6,13,.5,.8,.5,l,1,0,.25),n.mirror(c=>{n.box(c*2.1,.95,1.2,.5,1,1.1,a,1.4,0,.15),n.box(c*2.1,1.5,1.2,.9,.16,1.6,l,1,0,.2)}),n.box(0,.95,-2.8,.5,1,.9,a,1.4,0,.15).box(0,1.5,-2.8,.9,.16,1.2,l,1,0,.2),[n.done(),e.done()]}var Xs=[["ru","\u0420\u0443\u0441\u0441\u043A\u0438\u0439","ru-RU"],["en","English","en-US"],["de","Deutsch","de-DE"],["uk","\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430","uk-UA"],["es","Espa\xF1ol","es-ES"],["fr","Fran\xE7ais","fr-FR"]],Zo={"\u0421\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430":["Through the Rings","Durch die Ringe","\u041A\u0440\u0456\u0437\u044C \u043A\u0456\u043B\u044C\u0446\u044F","A trav\xE9s de los anillos","\xC0 travers les anneaux"],"\u041B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B, \u0441\u0431\u0438\u0432\u0430\u0439 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0441\u0442\u0430\u0432\u044C \u0440\u0435\u043A\u043E\u0440\u0434\u044B.":["Fly through the gates, collect crystals, shoot down enemies and set records.","Flieg durch die Tore, sammle Kristalle, schie\xDF Gegner ab und stell Rekorde auf.","\u041B\u0435\u0442\u0438 \u043A\u0440\u0456\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0437\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438, \u0437\u0431\u0438\u0432\u0430\u0439 \u0432\u043E\u0440\u043E\u0433\u0456\u0432 \u0456 \u0441\u0442\u0430\u0432 \u0440\u0435\u043A\u043E\u0440\u0434\u0438.","Cruza las puertas, recoge cristales, derriba enemigos y bate r\xE9cords.","Traverse les portes, ramasse des cristaux, abats les ennemis et bats des records."],"\u0420\u0435\u043A\u043E\u0440\u0434: {0}":["Best: {0}","Rekord: {0}","\u0420\u0435\u043A\u043E\u0440\u0434: {0}","R\xE9cord: {0}","Record : {0}"],\u041B\u0435\u0442\u0435\u0442\u044C:["Fly","Fliegen","\u041B\u0435\u0442\u0456\u0442\u0438","Volar","D\xE9coller"],"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F":["Daily run","Tagesflug","\u0417\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0434\u043D\u044F","Reto del d\xEDa","D\xE9fi du jour"],\u0413\u0430\u0440\u0430\u0436:["Garage","Garage","\u0413\u0430\u0440\u0430\u0436","Garaje","Garage"],\u0420\u0435\u043A\u043E\u0440\u0434\u044B:["Records","Rekorde","\u0420\u0435\u043A\u043E\u0440\u0434\u0438","R\xE9cords","Records"],\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438:["Settings","Einstellungen","\u041D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F","Ajustes","R\xE9glages"],\u0412\u044B\u0445\u043E\u0434:["Quit","Beenden","\u0412\u0438\u0445\u0456\u0434","Salir","Quitter"],\u041F\u0430\u0443\u0437\u0430:["Paused","Pause","\u041F\u0430\u0443\u0437\u0430","Pausa","Pause"],\u0414\u0430\u043B\u044C\u0448\u0435:["Resume","Weiter","\u0414\u0430\u043B\u0456","Seguir","Reprendre"],"\u0412 \u043C\u0435\u043D\u044E":["Menu","Men\xFC","\u0423 \u043C\u0435\u043D\u044E","Men\xFA","Menu"],"\u0415\u0449\u0451 \u0440\u0430\u0437":["Again","Nochmal","\u0429\u0435 \u0440\u0430\u0437","Otra vez","Rejouer"],\u0413\u043E\u0442\u043E\u0432\u043E:["Done","Fertig","\u0413\u043E\u0442\u043E\u0432\u043E","Listo","OK"],\u041E\u0433\u043E\u043D\u044C:["Fire","Feuer","\u0412\u043E\u0433\u043E\u043D\u044C","Fuego","Tir"],"\u0421\u043E\u0431\u0438\u0440\u0430\u044E \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u0438 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B\u2026":["Building the ship and asteroids\u2026","Schiff und Asteroiden werden gebaut\u2026","\u0417\u0431\u0438\u0440\u0430\u044E \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \u0456 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0438\u2026","Montando la nave y los asteroides\u2026","Assemblage du vaisseau et des ast\xE9ro\xEFdes\u2026"],"\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0441\u0438\u043B\u0430 \u0438\u0433\u0440\u0443. \u041E\u0442\u043A\u0440\u043E\u0439 \u0435\u0451 \u0437\u0430\u043D\u043E\u0432\u043E.":["The graphics card reset the game. Please open it again.","Die Grafikkarte hat das Spiel zur\xFCckgesetzt. Bitte \xF6ffne es neu.","\u0412\u0456\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u043A\u0438\u043D\u0443\u043B\u0430 \u0433\u0440\u0443. \u0412\u0456\u0434\u043A\u0440\u0438\u0439 \u0457\u0457 \u0437\u043D\u043E\u0432\u0443.","La tarjeta gr\xE1fica reinici\xF3 el juego. \xC1brelo de nuevo.","La carte graphique a r\xE9initialis\xE9 le jeu. Rouvre-le."],"\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0440\u0443\u043B\u0438\u0442\u044C. \u0421\u043F\u0440\u0430\u0432\u0430 \u043E\u0433\u043E\u043D\u044C, \u0444\u043E\u0440\u0441\u0430\u0436 \u0438 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C.":["Drag your finger to steer. Fire, boost and special are on the right.","Zum Steuern mit dem Finger ziehen. Rechts: Feuer, Boost und Spezial.","\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u0435\u043A\u0440\u0430\u043D\u0443, \u0449\u043E\u0431 \u043A\u0435\u0440\u043C\u0443\u0432\u0430\u0442\u0438. \u041F\u0440\u0430\u0432\u043E\u0440\u0443\u0447 \u0432\u043E\u0433\u043E\u043D\u044C, \u0444\u043E\u0440\u0441\u0430\u0436 \u0456 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0439\u043E\u043C.","Arrastra el dedo para pilotar. A la derecha: fuego, turbo y especial.","Glisse le doigt pour piloter. \xC0 droite : tir, turbo et sp\xE9cial."],"WASD \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438: \u043F\u043E\u043B\u0451\u0442. \u041B\u041A\u041C: \u043E\u0433\u043E\u043D\u044C. \u041F\u041A\u041C: \u0444\u043E\u0440\u0441\u0430\u0436. E: \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C. Q: \u043B\u0435\u0442\u0435\u0442\u044C \u0431\u043E\u043A\u043E\u043C. Esc: \u043F\u0430\u0443\u0437\u0430.":["WASD or arrows: fly. Left click: fire. Right click: boost. E: special. Q: fly sideways. Esc: pause.","WASD oder Pfeile: fliegen. Linksklick: Feuer. Rechtsklick: Boost. E: Spezial. Q: seitlich fliegen. Esc: Pause.","WASD \u0430\u0431\u043E \u0441\u0442\u0440\u0456\u043B\u043A\u0438: \u043F\u043E\u043B\u0456\u0442. \u041B\u041A\u041C: \u0432\u043E\u0433\u043E\u043D\u044C. \u041F\u041A\u041C: \u0444\u043E\u0440\u0441\u0430\u0436. E: \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0439\u043E\u043C. Q: \u043B\u0435\u0442\u0456\u0442\u0438 \u0431\u043E\u043A\u043E\u043C. Esc: \u043F\u0430\u0443\u0437\u0430.","WASD o flechas: volar. Clic izquierdo: fuego. Clic derecho: turbo. E: especial. Q: volar de lado. Esc: pausa.","WASD ou fl\xE8ches : voler. Clic gauche : tir. Clic droit : turbo. E : sp\xE9cial. Q : voler sur la tranche. \xC9chap : pause."]," F11: \u043E\u043A\u043D\u043E.":[" F11: window."," F11: Fenster."," F11: \u0432\u0456\u043A\u043D\u043E."," F11: ventana."," F11 : fen\xEAtre."],\u0418\u0433\u0440\u0430\u0442\u044C:["Play","Spielen","\u0413\u0440\u0430\u0442\u0438","Jugar","Jouer"],"\u041D\u043E\u0432\u0430\u044F \u0442\u0440\u0430\u0441\u0441\u0430 \u0447\u0435\u0440\u0435\u0437 {0}":["New track in {0}","Neue Strecke in {0}","\u041D\u043E\u0432\u0430 \u0442\u0440\u0430\u0441\u0430 \u0447\u0435\u0440\u0435\u0437 {0}","Nueva ruta en {0}","Nouveau parcours dans {0}"],"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439: {0}":["Next: {0}","N\xE4chstes: {0}","\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439: {0}","Siguiente: {0}","Prochain : {0}"],"\u0412\u0441\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B":["All ships unlocked","Alle Schiffe freigeschaltet","\u0423\u0441\u0456 \u043A\u043E\u0440\u0430\u0431\u043B\u0456 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u043E","Todas las naves desbloqueadas","Tous les vaisseaux d\xE9bloqu\xE9s"],"\u0412\u0441\u0435 \u043C\u0435\u0434\u0430\u043B\u0438 \u0441\u043E\u0431\u0440\u0430\u043D\u044B":["All medals earned","Alle Medaillen gesammelt","\u0423\u0441\u0456 \u043C\u0435\u0434\u0430\u043B\u0456 \u0437\u0456\u0431\u0440\u0430\u043D\u043E","Todas las medallas conseguidas","Toutes les m\xE9dailles obtenues"],"\u0429\u0438\u0442 \u043D\u0430 \u0438\u0441\u0445\u043E\u0434\u0435":["Shield low","Schild schwach","\u0429\u0438\u0442 \u0437\u0430\u043A\u0456\u043D\u0447\u0443\u0454\u0442\u044C\u0441\u044F","Escudo bajo","Bouclier faible"],"\u041B\u0435\u0442\u0435\u0442\u044C \u0431\u043E\u043A\u043E\u043C":["Fly sideways","Seitlich fliegen","\u041B\u0435\u0442\u0456\u0442\u0438 \u0431\u043E\u043A\u043E\u043C","Volar de lado","Voler sur la tranche"],"\u041F\u0440\u043E\u043B\u0451\u0442 \u0431\u043E\u043A\u043E\u043C":["Sideways pass","Seitlicher Durchflug","\u041F\u0440\u043E\u043B\u0456\u0442 \u0431\u043E\u043A\u043E\u043C","Paso de lado","Passage sur la tranche"],"\u0437\u0430\u0436\u043C\u0438 Q \u0438 \u043F\u0440\u043E\u0439\u0434\u0438 \u0449\u0435\u043B\u044C \u0431\u043E\u043A\u043E\u043C":["hold Q and slip through sideways","halte Q und flieg seitlich hindurch","\u0437\u0430\u0442\u0438\u0441\u043D\u0438 Q \u0456 \u043F\u0440\u043E\u0439\u0434\u0438 \u0449\u0456\u043B\u0438\u043D\u0443 \u0431\u043E\u043A\u043E\u043C","mant\xE9n Q y pasa de lado","maintiens Q et passe sur la tranche"],"\u043F\u0440\u043E\u0439\u0434\u0438 \u0443\u0437\u043A\u0443\u044E \u0449\u0435\u043B\u044C \u0431\u043E\u043A\u043E\u043C":["slip through the crack sideways","flieg seitlich durch den Spalt","\u043F\u0440\u043E\u0439\u0434\u0438 \u0432\u0443\u0437\u044C\u043A\u0443 \u0449\u0456\u043B\u0438\u043D\u0443 \u0431\u043E\u043A\u043E\u043C","pasa de lado por la grieta","passe la br\xE8che sur la tranche"],"\u043A\u043C/\u0441":["km/s","km/s","\u043A\u043C/\u0441","km/s","km/s"],"\u0421\u0435\u043A\u0442\u043E\u0440 {0} \xB7 {1}/{2}":["Sector {0} \xB7 {1}/{2}","Sektor {0} \xB7 {1}/{2}","\u0421\u0435\u043A\u0442\u043E\u0440 {0} \xB7 {1}/{2}","Sector {0} \xB7 {1}/{2}","Secteur {0} \xB7 {1}/{2}"],"\u0421\u0435\u043A\u0442\u043E\u0440 {0}":["Sector {0}","Sektor {0}","\u0421\u0435\u043A\u0442\u043E\u0440 {0}","Sector {0}","Secteur {0}"],\u041F\u043E\u0435\u0445\u0430\u043B\u0438:["Let's go","Los geht's","\u041F\u043E\u0457\u0445\u0430\u043B\u0438","\xA1Vamos!","C'est parti"],"\u043F\u0440\u043E\u043B\u0435\u0442\u0438 {0} \u043A\u043E\u043B\u0435\u0446 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0430\u0445\u0430":["fly through {0} rings without a miss","flieg ohne Fehler durch {0} Ringe","\u043F\u0440\u043E\u043B\u0435\u0442\u0438 {0} \u043A\u0456\u043B\u0435\u0446\u044C \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0430\u0445\u0443","cruza {0} anillos sin fallar","traverse {0} anneaux sans en rater"],"\u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435":["same track and ship for everyone","gleiche Strecke, gleiches Schiff f\xFCr alle","\u0442\u0440\u0430\u0441\u0430 \u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \u0443 \u0432\u0441\u0456\u0445 \u043E\u0434\u043D\u0430\u043A\u043E\u0432\u0456","misma ruta y misma nave para todos","m\xEAme parcours et m\xEAme vaisseau pour tous"],"\u041D\u0430\u0433\u0440\u0435\u0432 \u043F\u0443\u0448\u0435\u043A":["Gun heat","Waffenhitze","\u041D\u0430\u0433\u0440\u0456\u0432 \u0433\u0430\u0440\u043C\u0430\u0442","Calor de ca\xF1ones","Chaleur des canons"],"\u041F\u0443\u0448\u043A\u0438: \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432":["Guns: overheated","Waffen: \xFCberhitzt","\u0413\u0430\u0440\u043C\u0430\u0442\u0438: \u043F\u0435\u0440\u0435\u0433\u0440\u0456\u0432","Ca\xF1ones: sobrecalentados","Canons : surchauffe"],"\u041F\u0443\u0448\u043A\u0438 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u043B\u0438\u0441\u044C":["Guns overheated","Waffen \xFCberhitzt","\u0413\u0430\u0440\u043C\u0430\u0442\u0438 \u043F\u0435\u0440\u0435\u0433\u0440\u0456\u043B\u0438\u0441\u044F","Ca\xF1ones sobrecalentados","Canons en surchauffe"],\u0429\u0438\u0442:["Shield","Schild","\u0429\u0438\u0442","Escudo","Bouclier"],\u0424\u043E\u0440\u0441\u0430\u0436:["Boost","Boost","\u0424\u043E\u0440\u0441\u0430\u0436","Turbo","Turbo"],\u0422\u0440\u043E\u0439\u043D\u043E\u0439:["Triple","Dreifach","\u041F\u043E\u0442\u0440\u0456\u0439\u043D\u0438\u0439","Triple","Triple"],\u0417\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435:["Slow motion","Zeitlupe","\u0423\u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0435\u043D\u043D\u044F","C\xE1mara lenta","Ralenti"],"\u0422\u0440\u043E\u0439\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B":["Triple shot","Dreifachschuss","\u041F\u043E\u0442\u0440\u0456\u0439\u043D\u0438\u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B","Disparo triple","Triple tir"],"\u043F\u0440\u0438\u043C\u0435\u0442 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440":["absorbs one hit","f\xE4ngt einen Treffer ab","\u0432\u0438\u0442\u0440\u0438\u043C\u0430\u0454 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440","absorbe un golpe","absorbe un coup"],"\u0438 \u043F\u0443\u0448\u043A\u0438 \u043D\u0435 \u0433\u0440\u0435\u044E\u0442\u0441\u044F":["and the guns stay cool","und die Waffen bleiben k\xFChl","\u0456 \u0433\u0430\u0440\u043C\u0430\u0442\u0438 \u043D\u0435 \u0433\u0440\u0456\u044E\u0442\u044C\u0441\u044F","y los ca\xF1ones no se calientan","et les canons ne chauffent pas"],"\u0432\u0440\u0435\u043C\u044F \u0442\u0435\u0447\u0451\u0442 \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435":["time runs at half speed","die Zeit l\xE4uft halb so schnell","\u0447\u0430\u0441 \u0442\u0435\u0447\u0435 \u0432\u0434\u0432\u0456\u0447\u0456 \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0456\u0448\u0435","el tiempo va a la mitad","le temps passe deux fois moins vite"],"\u0429\u0438\u0442 \u043F\u0440\u0438\u043D\u044F\u043B \u0443\u0434\u0430\u0440":["Shield took the hit","Schild hat gehalten","\u0429\u0438\u0442 \u043F\u0440\u0438\u0439\u043D\u044F\u0432 \u0443\u0434\u0430\u0440","El escudo aguant\xF3","Le bouclier a tenu"],"\u041C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D":["Multiplier lost","Multiplikator verloren","\u041C\u043D\u043E\u0436\u043D\u0438\u043A \u0441\u043A\u0438\u043D\u0443\u0442\u043E","Multiplicador perdido","Multiplicateur perdu"],"\u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D":["multiplier lost","Multiplikator verloren","\u043C\u043D\u043E\u0436\u043D\u0438\u043A \u0441\u043A\u0438\u043D\u0443\u0442\u043E","multiplicador perdido","multiplicateur perdu"],"\u041C\u0438\u043C\u043E \u043A\u043E\u043B\u044C\u0446\u0430":["Missed the ring","Ring verfehlt","\u041F\u043E\u0432\u0437 \u043A\u0456\u043B\u044C\u0446\u0435","Anillo fallado","Anneau rat\xE9"],"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":["New record!","Neuer Rekord!","\u041D\u043E\u0432\u0438\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!","\xA1Nuevo r\xE9cord!","Nouveau record !"],"\u041E\u0431\u043E\u0433\u043D\u0430\u043B: {0}":["Overtook {0}","{0} \xFCberholt","\u041E\u0431\u0456\u0433\u043D\u0430\u0432: {0}","Superaste a {0}","{0} d\xE9pass\xE9"],"\u0431\u044B\u043B\u043E {0}":["it was {0}","vorher {0}","\u0431\u0443\u043B\u043E {0}","antes {0}","avant : {0}"],"\u0434\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 {0}":["{0} to the record","noch {0} bis zum Rekord","\u0434\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0443 {0}","{0} para el r\xE9cord","{0} avant le record"],"{0}: \u0435\u0449\u0451 {1}":["{0}: {1} to go","{0}: noch {1}","{0}: \u0449\u0435 {1}","{0}: faltan {1}","{0} : encore {1}"],"\u0442\u044B \u043B\u0438\u0434\u0435\u0440":["you're in the lead","du f\xFChrst","\u0442\u0438 \u043B\u0456\u0434\u0435\u0440","vas en cabeza","tu es en t\xEAte"],"\u0412\u043D\u0443\u0442\u0440\u0438 \u0433\u0438\u0433\u0430\u043D\u0442\u0430":["Inside the giant","Im Inneren des Giganten","\u0423\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0456 \u0433\u0456\u0433\u0430\u043D\u0442\u0430","Dentro del gigante","Dans le g\xE9ant"],"\u043E\u0431\u043B\u0435\u0442\u0430\u0439 \u0431\u0430\u043B\u043A\u0438":["dodge the beams","weich den Tr\xE4gern aus","\u043E\u0431\u043B\u0456\u0442\u0430\u0439 \u0431\u0430\u043B\u043A\u0438","esquiva las vigas","\xE9vite les poutres"],\u0423\u0449\u0435\u043B\u044C\u0435:["The gorge","Die Schlucht","\u0423\u0449\u0435\u043B\u0438\u043D\u0430","El ca\xF1\xF3n","Le d\xE9fil\xE9"],"\u0446\u0435\u043B\u044C\u0441\u044F \u0432 \u043F\u0440\u043E\u0441\u0432\u0435\u0442":["aim for the gap","ziel auf die L\xFCcke","\u0446\u0456\u043B\u044C \u0443 \u043F\u0440\u043E\u0441\u0432\u0456\u0442","apunta al hueco","vise l'ouverture"],"\u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438":["fighters have arrived","J\xE4ger tauchen auf","\u0437'\u044F\u0432\u0438\u043B\u0438\u0441\u044F \u0432\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447\u0456","llegan los cazas","les chasseurs arrivent"],"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u043B\u0435\u0442\u044F\u0442 \u043D\u0430\u043F\u0435\u0440\u0435\u0440\u0435\u0437":["meteors cross your path","Meteore kreuzen deinen Weg","\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0438 \u043B\u0435\u0442\u044F\u0442\u044C \u043D\u0430\u0432\u043F\u0435\u0440\u0435\u0439\u043C\u0438","los meteoritos cruzan tu ruta","des m\xE9t\xE9orites coupent ta route"],"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435, \u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0430\u0441\u044B":["more meteors, aces join in","mehr Meteore, Asse greifen ein","\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0456\u0432 \u0431\u0456\u043B\u044C\u0448\u0435, \u0437'\u044F\u0432\u0438\u043B\u0438\u0441\u044F \u0430\u0441\u0438","m\xE1s meteoritos, aparecen los ases","plus de m\xE9t\xE9orites, des as arrivent"],"\u043A\u043E\u043B\u044C\u0446\u0430 \u0442\u0435\u043F\u0435\u0440\u044C \u0434\u0432\u0438\u0433\u0430\u044E\u0442\u0441\u044F":["the rings are moving now","die Ringe bewegen sich jetzt","\u043A\u0456\u043B\u044C\u0446\u044F \u0442\u0435\u043F\u0435\u0440 \u0440\u0443\u0445\u0430\u044E\u0442\u044C\u0441\u044F","ahora los anillos se mueven","les anneaux bougent maintenant"],"\u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442\u0441\u044F \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u044B\u0435 \u0434\u043E\u0436\u0434\u0438":["meteor showers begin","Meteorschauer beginnen","\u043F\u043E\u0447\u0438\u043D\u0430\u044E\u0442\u044C\u0441\u044F \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u0456 \u0434\u043E\u0449\u0456","empiezan las lluvias de meteoritos","les pluies de m\xE9t\xE9orites commencent"],"\u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B \u0433\u0443\u0449\u0435, \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u0431\u044B\u0441\u0442\u0440\u0435\u0435":["denser asteroids, faster meteors","dichtere Asteroiden, schnellere Meteore","\u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0438 \u0433\u0443\u0441\u0442\u0456\u0448\u0456, \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0438 \u0448\u0432\u0438\u0434\u0448\u0456","m\xE1s asteroides, meteoritos m\xE1s r\xE1pidos","ast\xE9ro\xEFdes plus denses, m\xE9t\xE9orites plus rapides"],"\u0430\u0441\u043E\u0432 \u0432\u0441\u0451 \u0431\u043E\u043B\u044C\u0448\u0435":["more and more aces","immer mehr Asse","\u0430\u0441\u0456\u0432 \u0434\u0435\u0434\u0430\u043B\u0456 \u0431\u0456\u043B\u044C\u0448\u0435","cada vez m\xE1s ases","de plus en plus d'as"],"\u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436":["the Guardian lies ahead","der W\xE4chter wartet","\u043F\u043E\u043F\u0435\u0440\u0435\u0434\u0443 \u0421\u0442\u0440\u0430\u0436","el Guardi\xE1n te espera","le Gardien t'attend"],"\u0442\u0443\u043C\u0430\u043D \u0438 \u043C\u043E\u043B\u043D\u0438\u0438":["fog and lightning","Nebel und Blitze","\u0442\u0443\u043C\u0430\u043D \u0456 \u0431\u043B\u0438\u0441\u043A\u0430\u0432\u043A\u0438","niebla y rayos","brume et \xE9clairs"],"\u0432\u0441\u0451 \u0441\u0440\u0430\u0437\u0443 \u0438 \u0435\u0449\u0451 \u0431\u044B\u0441\u0442\u0440\u0435\u0435":["everything at once, and faster","alles auf einmal, noch schneller","\u0432\u0441\u0435 \u043E\u0434\u0440\u0430\u0437\u0443 \u0456 \u0449\u0435 \u0448\u0432\u0438\u0434\u0448\u0435","todo a la vez y m\xE1s r\xE1pido","tout \xE0 la fois, encore plus vite"],"\u041F\u043E\u043B\u0435 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u043E\u0432":["Asteroid field","Asteroidenfeld","\u041F\u043E\u043B\u0435 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0456\u0432","Campo de asteroides","Champ d'ast\xE9ro\xEFdes"],"\u041B\u0435\u0434\u044F\u043D\u043E\u0435 \u043F\u043E\u043B\u0435":["Ice field","Eisfeld","\u041A\u0440\u0438\u0436\u0430\u043D\u0435 \u043F\u043E\u043B\u0435","Campo de hielo","Champ de glace"],"\u041A\u043B\u0430\u0434\u0431\u0438\u0449\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0435\u0439":["Ship graveyard","Schiffsfriedhof","\u0426\u0432\u0438\u043D\u0442\u0430\u0440 \u043A\u043E\u0440\u0430\u0431\u043B\u0456\u0432","Cementerio de naves","Cimeti\xE8re de vaisseaux"],"\u0413\u0440\u043E\u0437\u043E\u0432\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C":["Storm nebula","Gewitternebel","\u0413\u0440\u043E\u0437\u043E\u0432\u0430 \u0442\u0443\u043C\u0430\u043D\u043D\u0456\u0441\u0442\u044C","Nebulosa de tormenta","N\xE9buleuse orageuse"],\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442:["Dreadnought","Schlachtschiff","\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442","Acorazado","Cuirass\xE9"],"\u0431\u044C\u0451\u0442 \u0437\u0430\u043B\u043F\u0430\u043C\u0438: \u043D\u0435 \u0441\u0442\u043E\u0439 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435":["fires in volleys: keep moving","feuert Salven: bleib in Bewegung","\u0431'\u0454 \u0437\u0430\u043B\u043F\u0430\u043C\u0438: \u043D\u0435 \u0441\u0442\u0456\u0439 \u043D\u0430 \u043C\u0456\u0441\u0446\u0456","dispara r\xE1fagas: no te quedes quieto","tire par salves : reste en mouvement"],\u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C:["Carrier","Tr\xE4gerschiff","\u041D\u043E\u0441\u0456\u0439","Portanaves","Porte-chasseurs"],"\u0432\u044B\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438":["launches fighters","startet J\xE4ger","\u0432\u0438\u043F\u0443\u0441\u043A\u0430\u0454 \u0432\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447\u0456","lanza cazas","lance des chasseurs"],\u0421\u0442\u0440\u0430\u0436:["Guardian","W\xE4chter","\u0421\u0442\u0440\u0430\u0436","Guardi\xE1n","Gardien"],"\u0441\u0442\u0440\u0435\u043B\u044F\u0439, \u043A\u043E\u0433\u0434\u0430 \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E":["shoot while the core is open","schie\xDF, wenn der Kern offen ist","\u0441\u0442\u0440\u0456\u043B\u044F\u0439, \u043A\u043E\u043B\u0438 \u044F\u0434\u0440\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0435","dispara cuando el n\xFAcleo est\xE9 abierto","tire quand le noyau est ouvert"],"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E":["Guardian: core open","W\xE4chter: Kern offen","\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0435","Guardi\xE1n: n\xFAcleo abierto","Gardien : noyau ouvert"],"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u043E":["Guardian: core closed","W\xE4chter: Kern geschlossen","\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0437\u0430\u043A\u0440\u0438\u0442\u0435","Guardi\xE1n: n\xFAcleo cerrado","Gardien : noyau ferm\xE9"],"\u0414\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Ship available:","Schiff verf\xFCgbar:","\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave disponible:","Vaisseau disponible :"],\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B:["Crystals","Kristalle","\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u0438","Cristales","Cristaux"],\u041A\u043E\u043B\u044C\u0446\u043E:["Ring","Ring","\u041A\u0456\u043B\u044C\u0446\u0435","Anillo","Anneau"],"\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043D\u0442\u0440":["Dead centre","Genau in die Mitte","\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043D\u0442\u0440","En pleno centro","En plein centre"],\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B:["Crystal","Kristall","\u041A\u0440\u0438\u0441\u0442\u0430\u043B","Cristal","Cristal"],"\u0421\u0431\u0438\u0442\u044B\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434":["Asteroid destroyed","Asteroid zerst\xF6rt","\u0417\u0431\u0438\u0442\u0438\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434","Asteroide destruido","Ast\xE9ro\xEFde d\xE9truit"],"\u0421\u0431\u0438\u0442\u044B\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442":["Meteor destroyed","Meteor zerst\xF6rt","\u0417\u0431\u0438\u0442\u0438\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442","Meteorito destruido","M\xE9t\xE9orite d\xE9truite"],"\u041F\u0440\u043E\u043B\u0451\u0442 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443":["Close call","Knapp vorbei","\u041F\u0440\u043E\u043B\u0456\u0442 \u0432\u043F\u0440\u0438\u0442\u0443\u043B","Por los pelos","De justesse"],"\u041F\u0440\u043E\u043B\u0451\u0442 \u0432 \u0449\u0435\u043B\u044C":["Through the gap","Durch die L\xFCcke","\u041F\u0440\u043E\u043B\u0456\u0442 \u0443 \u0449\u0456\u043B\u0438\u043D\u0443","Por el hueco","Par la br\xE8che"],"\u0422\u043E\u043D\u043D\u0435\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430":["Clean tunnel run","Tunnel ohne Treffer","\u0422\u0443\u043D\u0435\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0443","T\xFAnel sin golpes","Tunnel sans choc"],\u0418\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u044C:["Fighter","J\xE4ger","\u0412\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447","Caza","Chasseur"],\u0410\u0441:["Ace","Ass","\u0410\u0441","As","As"],"\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0439 \u0441\u0435\u043A\u0442\u043E\u0440":["Sector cleared","Sektor geschafft","\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u0438\u0439 \u0441\u0435\u043A\u0442\u043E\u0440","Sector superado","Secteur termin\xE9"],\u0411\u043E\u0441\u0441:["Boss","Boss","\u0411\u043E\u0441","Jefe","Boss"],\u0411\u0440\u043E\u043D\u0437\u0430:["Bronze","Bronze","\u0411\u0440\u043E\u043D\u0437\u0430","Bronce","Bronze"],\u0421\u0435\u0440\u0435\u0431\u0440\u043E:["Silver","Silber","\u0421\u0440\u0456\u0431\u043B\u043E","Plata","Argent"],\u0417\u043E\u043B\u043E\u0442\u043E:["Gold","Gold","\u0417\u043E\u043B\u043E\u0442\u043E","Oro","Or"],\u041F\u043B\u0430\u0442\u0438\u043D\u0430:["Platinum","Platin","\u041F\u043B\u0430\u0442\u0438\u043D\u0430","Platino","Platine"],"\u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F!":["Today's best!","Tagesbestwert!","\u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0438\u0439 \u0437\u0430 \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456!","\xA1Lo mejor de hoy!","Meilleur du jour !"],"{0}-\u0435 \u043C\u0435\u0441\u0442\u043E \u0432 \u0442\u0432\u043E\u0451\u043C \u0442\u043E\u043F\u0435":["#{0} in your top 10","Platz {0} in deinen Top 10","{0}-\u0435 \u043C\u0456\u0441\u0446\u0435 \u0443 \u0442\u0432\u043E\u0454\u043C\u0443 \u0442\u043E\u043F\u0456","Puesto {0} de tu top 10","N\xB0 {0} de ton top 10"],"\u041A\u043E\u0440\u0430\u0431\u043B\u044C \u0441\u0431\u0438\u0442":["Ship destroyed","Schiff zerst\xF6rt","\u041A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \u0437\u0431\u0438\u0442\u043E","Nave destruida","Vaisseau d\xE9truit"],"\u041B\u0443\u0447\u0448\u0435 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E \u043D\u0430 {0}.":["Better than before by {0}.","Um {0} besser als zuvor.","\u041A\u0440\u0430\u0449\u0435 \u0437\u0430 \u043C\u0438\u043D\u0443\u043B\u0435 \u043D\u0430 {0}.","Mejoraste {0}.","{0} de mieux qu'avant."],"\u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442.":["Your first result.","Dein erstes Ergebnis.","\u041F\u0435\u0440\u0448\u0438\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442.","Tu primer resultado.","Ton premier r\xE9sultat."],"\u0414\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u043B\u043E {0}.":["{0} short of the record.","Zum Rekord fehlen: {0}.","\u0414\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0443 \u043D\u0435 \u0432\u0438\u0441\u0442\u0430\u0447\u0438\u043B\u043E {0}.","Te faltaron {0} para el r\xE9cord.","Il manquait {0} pour le record."]," \u0412\u043F\u0435\u0440\u0435\u0434\u0438 {0}: {1}.":[" Ahead of you, {0}: {1}."," Vor dir, {0}: {1}."," \u041F\u043E\u043F\u0435\u0440\u0435\u0434\u0443 {0}: {1}."," Por delante, {0}: {1}."," Devant toi, {0} : {1}."],"\u041C\u0435\u0434\u0430\u043B\u044C: {0}. ":["Medal: {0}. ","Medaille: {0}. ","\u041C\u0435\u0434\u0430\u043B\u044C: {0}. ","Medalla: {0}. ","M\xE9daille : {0}. "],"\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0438 \xAB{0}\xBB: {1}.":["{1} to the {0} medal.","Noch {1} bis zur Medaille \u201E{0}\u201C.","\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0456 \xAB{0}\xBB: {1}.","Para la medalla de {0}: {1}.","M\xE9daille {0} : encore {1}."],"\u0421\u0435\u043A\u0442\u043E\u0440 {0}. \u041B\u0443\u0447\u0448\u0438\u0439 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \xD7{1}. \u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432: +{2}, \u0432\u0441\u0435\u0433\u043E {3}.":["Sector {0}. Best multiplier \xD7{1}. Crystals: +{2}, {3} in total.","Sektor {0}. Bester Multiplikator \xD7{1}. Kristalle: +{2}, insgesamt {3}.","\u0421\u0435\u043A\u0442\u043E\u0440 {0}. \u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0438\u0439 \u043C\u043D\u043E\u0436\u043D\u0438\u043A \xD7{1}. \u041A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432: +{2}, \u0443\u0441\u044C\u043E\u0433\u043E {3}.","Sector {0}. Mejor multiplicador \xD7{1}. Cristales: +{2}, total {3}.","Secteur {0}. Meilleur multiplicateur \xD7{1}. Cristaux : +{2}, total {3}."],\u041A\u043E\u0440\u0430\u0431\u043B\u044C:["Ship","Schiff","\u041A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave","Vaisseau"],\u0423\u043B\u0443\u0447\u0448\u0438\u0442\u044C:["Upgrade","Ausbau","\u041F\u043E\u043A\u0440\u0430\u0449\u0438\u0442\u0438","Mejorar","Am\xE9liorer"],\u041F\u043E\u043A\u0440\u0430\u0441\u0438\u0442\u044C:["Paint","Lack","\u0424\u0430\u0440\u0431\u0430","Pintar","Peindre"],"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Previous ship","Vorheriges Schiff","\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u0456\u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave anterior","Vaisseau pr\xE9c\xE9dent"],"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Next ship","N\xE4chstes Schiff","\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave siguiente","Vaisseau suivant"],"{0} \u0438\u0437 {1}":["{0} of {1}","{0} von {1}","{0} \u0437 {1}","{0} de {1}","{0} sur {1}"],"\u0441\u0435\u043A\u0442\u043E\u0440 {0} \u0438\u0437 {1}":["sector {0} of {1}","Sektor {0} von {1}","\u0441\u0435\u043A\u0442\u043E\u0440 {0} \u0437 {1}","sector {0} de {1}","secteur {0} sur {1}"],\u0423\u0440\u043E\u043D:["Damage","Schaden","\u0428\u043A\u043E\u0434\u0430","Da\xF1o","D\xE9g\xE2ts"],\u041C\u0430\u043D\u0451\u0432\u0440:["Handling","Wendigkeit","\u041C\u0430\u043D\u0435\u0432\u0440","Manejo","Maniabilit\xE9"],\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C:["Speed","Tempo","\u0428\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C","Velocidad","Vitesse"],"\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0435 \u043F\u0443\u0448\u043A\u0438":["Cool guns","K\xFChle Waffen","\u0425\u043E\u043B\u043E\u0434\u043D\u0456 \u0433\u0430\u0440\u043C\u0430\u0442\u0438","Ca\xF1ones fr\xEDos","Canons froids"],\u0412\u044B\u0431\u0440\u0430\u043D:["Selected","Ausgew\xE4hlt","\u041E\u0431\u0440\u0430\u043D\u043E","Elegida","Choisi"],\u0412\u044B\u0431\u0440\u0430\u0442\u044C:["Select","Ausw\xE4hlen","\u041E\u0431\u0440\u0430\u0442\u0438","Elegir","Choisir"],"\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 {0}":["Buy for {0}","Kaufen f\xFCr {0}","\u041A\u0443\u043F\u0438\u0442\u0438 \u0437\u0430 {0}","Comprar por {0}","Acheter pour {0}"],\u0417\u0430\u043A\u0440\u044B\u0442:["Locked","Gesperrt","\u0417\u0430\u043A\u0440\u0438\u0442\u043E","Bloqueada","Verrouill\xE9"],"\u041D\u0430\u043A\u043E\u043F\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B":["Save up crystals","Kristalle sammeln","\u041D\u0430\u0437\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438","Re\xFAne cristales","R\xE9unis les cristaux"],"\u041C\u0430\u043A\u0441.":["Max","Max.","\u041C\u0430\u043A\u0441.","M\xE1x.","Max."],"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u0443\u043F\u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Buy the ship first","Kauf zuerst das Schiff","\u0421\u043F\u0435\u0440\u0448\u0443 \u043A\u0443\u043F\u0438 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Primero compra la nave","Ach\xE8te d'abord le vaisseau"],"\u041A\u0443\u043F\u0438\u0442\u044C \u043A\u0440\u0430\u0441\u043A\u0443 \u0437\u0430 {0}":["Buy paint for {0}","Lack kaufen f\xFCr {0}","\u041A\u0443\u043F\u0438\u0442\u0438 \u0444\u0430\u0440\u0431\u0443 \u0437\u0430 {0}","Comprar pintura por {0}","Acheter la peinture : {0}"],"\u041D\u0443\u0436\u043D\u043E {0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432":["Costs {0} crystals","Kostet {0} Kristalle","\u041F\u043E\u0442\u0440\u0456\u0431\u043D\u043E {0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432","Cuesta {0} cristales","{0} cristaux requis"],"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 3-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430":["Reach sector 3","Erreiche Sektor 3","\u0414\u0456\u0439\u0434\u0438 \u0434\u043E 3-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430","Llega al sector 3","Atteins le secteur 3"],"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 6-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430":["Reach sector 6","Erreiche Sektor 6","\u0414\u0456\u0439\u0434\u0438 \u0434\u043E 6-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430","Llega al sector 6","Atteins le secteur 6"],"\u041F\u043E\u0431\u0435\u0434\u0438 \u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442\u0430":["Defeat the Dreadnought","Besiege das Schlachtschiff","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0438 \u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442","Derrota al Acorazado","Bats le Cuirass\xE9"],"\u041F\u043E\u0431\u0435\u0434\u0438 \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044F":["Defeat the Carrier","Besiege das Tr\xE4gerschiff","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0438 \u041D\u043E\u0441\u0456\u044F","Derrota al Portanaves","Bats le Porte-chasseurs"],"\u041F\u043E\u0431\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436\u0430":["Defeat the Guardian","Besiege den W\xE4chter","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0438 \u0421\u0442\u0440\u0430\u0436\u0430","Derrota al Guardi\xE1n","Bats le Gardien"],\u0421\u0442\u0440\u0438\u0436:["Swift","Segler","\u0421\u0442\u0440\u0438\u0436","Vencejo","Martinet"],\u0428\u0435\u0440\u0448\u0435\u043D\u044C:["Hornet","Hornisse","\u0428\u0435\u0440\u0448\u0435\u043D\u044C","Avisp\xF3n","Frelon"],\u0411\u0430\u0441\u0442\u0438\u043E\u043D:["Bastion","Bastion","\u0411\u0430\u0441\u0442\u0456\u043E\u043D","Basti\xF3n","Bastion"],\u041A\u043E\u043C\u0435\u0442\u0430:["Comet","Komet","\u041A\u043E\u043C\u0435\u0442\u0430","Cometa","Com\xE8te"],\u0424\u0430\u043D\u0442\u043E\u043C:["Phantom","Phantom","\u0424\u0430\u043D\u0442\u043E\u043C","Fantasma","Fant\xF4me"],\u0413\u0440\u043E\u043C:["Thunder","Donner","\u0413\u0440\u0456\u043C","Trueno","Tonnerre"],"\u0420\u043E\u0432\u043D\u044B\u0439 \u0432\u043E \u0432\u0441\u0451\u043C. \u0421 \u043D\u0435\u0433\u043E \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442.":["Good at everything. Everyone starts here.","In allem solide. Damit f\xE4ngt jeder an.","\u0420\u0456\u0432\u043D\u0438\u0439 \u0443 \u0432\u0441\u044C\u043E\u043C\u0443. \u0417 \u043D\u044C\u043E\u0433\u043E \u043F\u043E\u0447\u0438\u043D\u0430\u044E\u0442\u044C.","Equilibrada en todo. Con ella se empieza.","\xC9quilibr\xE9 en tout. On commence avec lui."],"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0438 \u044E\u0440\u043A\u0438\u0439, \u043D\u043E \u0449\u0438\u0442 \u0442\u043E\u043D\u043A\u0438\u0439.":["Fast and nimble, but a thin shield.","Schnell und wendig, aber d\xFCnner Schild.","\u0428\u0432\u0438\u0434\u043A\u0438\u0439 \u0456 \u0432\u0435\u0440\u0442\u043A\u0438\u0439, \u0430\u043B\u0435 \u0449\u0438\u0442 \u0442\u043E\u043D\u043A\u0438\u0439.","R\xE1pida y \xE1gil, pero con poco escudo.","Rapide et agile, mais bouclier mince."],"\u0422\u043E\u043B\u0441\u0442\u044B\u0439 \u0449\u0438\u0442 \u0438 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u0443\u0448\u043A\u0438. \u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E.":["Thick shield and heavy guns. Turns slowly.","Dicker Schild, schwere Waffen. Dreht langsam.","\u0422\u043E\u0432\u0441\u0442\u0438\u0439 \u0449\u0438\u0442 \u0456 \u0432\u0430\u0436\u043A\u0456 \u0433\u0430\u0440\u043C\u0430\u0442\u0438. \u041F\u043E\u0432\u0435\u0440\u0442\u0430\u0454 \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u043E.","Escudo grueso y ca\xF1ones pesados. Gira despacio.","Bouclier \xE9pais, canons lourds. Tourne lentement."],"\u041A\u0440\u044B\u043B\u044C\u044F \u0432\u043F\u0435\u0440\u0451\u0434, \u0434\u043E\u043B\u0433\u0438\u0439 \u0444\u043E\u0440\u0441\u0430\u0436, \u043C\u043E\u0449\u043D\u044B\u0439 \u0437\u0430\u043B\u043F.":["Forward-swept wings, long boost, strong guns.","Fl\xFCgel nach vorn, langer Boost, starke Waffen.","\u041A\u0440\u0438\u043B\u0430 \u0432\u043F\u0435\u0440\u0435\u0434, \u0434\u043E\u0432\u0433\u0438\u0439 \u0444\u043E\u0440\u0441\u0430\u0436, \u043F\u043E\u0442\u0443\u0436\u043D\u0438\u0439 \u0437\u0430\u043B\u043F.","Alas hacia delante, turbo largo, gran potencia.","Ailes vers l'avant, long turbo, tir puissant."],"\u0413\u0440\u0430\u043D\u0451\u043D\u044B\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043A\u0430: \u0441\u0430\u043C\u044B\u0439 \u044E\u0440\u043A\u0438\u0439, \u0449\u0438\u0442 \u0441\u043B\u0430\u0431\u044B\u0439.":["Faceted stealth ship: the most agile, weak shield.","Kantiger Tarnj\xE4ger: am wendigsten, schwacher Schild.","\u0413\u0440\u0430\u043D\u043E\u0432\u0430\u043D\u0438\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043A\u0430: \u043D\u0430\u0439\u0432\u0435\u0440\u0442\u043A\u0456\u0448\u0438\u0439, \u0449\u0438\u0442 \u0441\u043B\u0430\u0431\u043A\u0438\u0439.","Nave furtiva: la m\xE1s \xE1gil, escudo d\xE9bil.","Furtif \xE0 facettes : le plus agile, bouclier faible."],"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0432\u043E\u043B\u0430 \u0438 \u0447\u0435\u0442\u044B\u0440\u0435 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F. \u041B\u0435\u0442\u0430\u044E\u0449\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C.":["Four guns and four engines. A flying fortress.","Vier Rohre, vier Triebwerke. Eine fliegende Festung.","\u0427\u043E\u0442\u0438\u0440\u0438 \u0441\u0442\u0432\u043E\u043B\u0438 \u0439 \u0447\u043E\u0442\u0438\u0440\u0438 \u0434\u0432\u0438\u0433\u0443\u043D\u0438. \u041B\u0435\u0442\u044E\u0447\u0430 \u0444\u043E\u0440\u0442\u0435\u0446\u044F.","Cuatro ca\xF1ones y cuatro motores. Una fortaleza volante.","Quatre canons, quatre moteurs. Une forteresse volante."],\u0417\u0430\u043B\u043F:["Salvo","Salve","\u0417\u0430\u043B\u043F","Salva","Salve"],"8 \u0441\u043D\u0430\u0440\u044F\u0434\u043E\u0432 \u043F\u043E \u0440\u0430\u0437\u043D\u044B\u043C \u0446\u0435\u043B\u044F\u043C":["8 homing missiles at different targets","8 Lenkraketen auf verschiedene Ziele","8 \u0440\u0430\u043A\u0435\u0442 \u043F\u043E \u0440\u0456\u0437\u043D\u0438\u0445 \u0446\u0456\u043B\u044F\u0445","8 misiles a distintos blancos","8 missiles sur des cibles diff\xE9rentes"],\u0420\u044B\u0432\u043E\u043A:["Dash","Sprint","\u0420\u0438\u0432\u043E\u043A","Sprint","Ru\xE9e"],"\u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u043D\u0435\u0443\u044F\u0437\u0432\u0438\u043C\u043E\u0433\u043E \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u044F":["a second of invulnerable speed","eine Sekunde unverwundbares Tempo","\u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u043D\u0435\u0432\u0440\u0430\u0437\u043B\u0438\u0432\u043E\u0433\u043E \u043F\u0440\u0438\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044F","un segundo de velocidad invulnerable","une seconde de vitesse invuln\xE9rable"],\u0422\u0430\u0440\u0430\u043D:["Ram","Ramme","\u0422\u0430\u0440\u0430\u043D","Ariete","B\xE9lier"],"3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0441\u043D\u043E\u0441\u0438\u0442 \u0432\u0441\u0451 \u043D\u0430 \u043F\u0443\u0442\u0438":["smashes everything for 3 seconds","rammt 3 Sekunden lang alles weg","3 \u0441\u0435\u043A\u0443\u043D\u0434\u0438 \u0437\u043D\u043E\u0441\u0438\u0442\u044C \u0443\u0441\u0435 \u043D\u0430 \u0448\u043B\u044F\u0445\u0443","arrasa con todo durante 3 segundos","pulv\xE9rise tout pendant 3 secondes"],\u0418\u043C\u043F\u0443\u043B\u044C\u0441:["Pulse","Impuls","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","Pulso","Onde"],"\u0432\u043E\u043B\u043D\u0430 \u0441\u043C\u0435\u0442\u0430\u0435\u0442 \u043A\u0430\u043C\u043D\u0438 \u0438 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u044B":["a wave wipes out rocks and shots","eine Welle fegt Steine und Sch\xFCsse weg","\u0445\u0432\u0438\u043B\u044F \u0437\u043C\u0456\u0442\u0430\u0454 \u043A\u0430\u043C\u0456\u043D\u043D\u044F \u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","una onda barre rocas y disparos","une onde balaie roches et tirs"],\u0424\u0430\u0437\u0430:["Phase","Phase","\u0424\u0430\u0437\u0430","Fase","Phase"],"3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448\u044C \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0441\u0451":["pass through everything for 3 seconds","3 Sekunden durch alles hindurch","3 \u0441\u0435\u043A\u0443\u043D\u0434\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448 \u043A\u0440\u0456\u0437\u044C \u0443\u0441\u0435","atraviesas todo durante 3 segundos","traverse tout pendant 3 secondes"],\u0423\u0440\u0430\u0433\u0430\u043D:["Storm","Orkan","\u0423\u0440\u0430\u0433\u0430\u043D","Hurac\xE1n","Ouragan"],"5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0440\u0435\u043B\u044C\u0431\u044B \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430":["5 seconds of fire without heat","5 Sekunden Feuer ohne \xDCberhitzen","5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0440\u0456\u043B\u044C\u0431\u0438 \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0456\u0432\u0443","5 segundos de fuego sin calentarse","5 secondes de tir sans surchauffe"],\u0417\u0430\u0432\u043E\u0434\u0441\u043A\u0430\u044F:["Factory","Werkslack","\u0417\u0430\u0432\u043E\u0434\u0441\u044C\u043A\u0430","De f\xE1brica","D'usine"],\u0421\u043D\u0435\u0433:["Snow","Schnee","\u0421\u043D\u0456\u0433","Nieve","Neige"],\u041D\u043E\u0447\u044C:["Night","Nacht","\u041D\u0456\u0447","Noche","Nuit"],\u041F\u0443\u0441\u0442\u044B\u043D\u044F:["Desert","W\xFCste","\u041F\u0443\u0441\u0442\u0435\u043B\u044F","Desierto","D\xE9sert"],\u0425\u0430\u043A\u0438:["Khaki","Khaki","\u0425\u0430\u043A\u0456","Caqui","Kaki"],\u041A\u0440\u043E\u0432\u044C:["Crimson","Blutrot","\u041A\u0440\u043E\u0432","Carmes\xED","\xC9carlate"],\u041B\u0430\u0437\u0443\u0440\u044C:["Azure","Azur","\u0411\u043B\u0430\u043A\u0438\u0442\u044C","Azur","Azur"],\u041F\u0443\u0448\u043A\u0438:["Guns","Waffen","\u0413\u0430\u0440\u043C\u0430\u0442\u0438","Ca\xF1ones","Canons"],\u041E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435:["Cooling","K\xFChlung","\u041E\u0445\u043E\u043B\u043E\u0434\u0436\u0435\u043D\u043D\u044F","Refrigeraci\xF3n","Refroidissement"],\u041C\u0430\u0433\u043D\u0438\u0442:["Magnet","Magnet","\u041C\u0430\u0433\u043D\u0456\u0442","Im\xE1n","Aimant"],"+15 \u043A \u0437\u0430\u043F\u0430\u0441\u0443":["+15 capacity","+15 Kapazit\xE4t","+15 \u0434\u043E \u0437\u0430\u043F\u0430\u0441\u0443","+15 de capacidad","+15 de capacit\xE9"],"+20% \u0443\u0440\u043E\u043D\u0430":["+20% damage","+20 % Schaden","+20% \u0448\u043A\u043E\u0434\u0438","+20 % de da\xF1o","+20 % de d\xE9g\xE2ts"],"\u043F\u0443\u0448\u043A\u0438 \u0433\u0440\u0435\u044E\u0442\u0441\u044F \u043D\u0430 8% \u043C\u0435\u043D\u044C\u0448\u0435":["guns heat up 8% less","Waffen erhitzen 8 % weniger","\u0433\u0430\u0440\u043C\u0430\u0442\u0438 \u0433\u0440\u0456\u044E\u0442\u044C\u0441\u044F \u043D\u0430 8% \u043C\u0435\u043D\u0448\u0435","los ca\xF1ones se calientan un 8 % menos","les canons chauffent 8 % de moins"],"\u0431\u0430\u043A \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430 15%":["tank is 15% bigger","Tank 15 % gr\xF6\xDFer","\u0431\u0430\u043A \u0431\u0456\u043B\u044C\u0448\u0438\u0439 \u043D\u0430 15%","dep\xF3sito un 15 % mayor","r\xE9servoir 15 % plus grand"],"\u0434\u0430\u043B\u044C\u0448\u0435 \u0442\u044F\u043D\u0435\u0442 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B":["pulls crystals from farther","zieht Kristalle weiter an","\u0434\u0430\u043B\u0456 \u0442\u044F\u0433\u043D\u0435 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438","atrae cristales desde m\xE1s lejos","attire les cristaux de plus loin"],\u041C\u0438\u0441\u0441\u0438\u0438:["Missions","Missionen","\u041C\u0456\u0441\u0456\u0457","Misiones","Missions"],"\u0441\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u043F\u043E\u043B\u0451\u0442\u0430":["from the next flight","ab dem n\xE4chsten Flug","\u0437 \u043D\u0430\u0441\u0442\u0443\u043F\u043D\u043E\u0433\u043E \u043F\u043E\u043B\u044C\u043E\u0442\u0443","desde el pr\xF3ximo vuelo","d\xE8s le prochain vol"],"\u0434\u043E 300 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432":["up to 300 crystals","bis zu 300 Kristalle","\u0434\u043E 300 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432","hasta 300 cristales","jusqu'\xE0 300 cristaux"],"+{0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432":["+{0} crystals","+{0} Kristalle","+{0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432","+{0} cristales","+{0} cristaux"],"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F: \u043C\u0435\u0441\u0442\u043E {0}":["Daily run: place {0}","Tagesflug: Platz {0}","\u0417\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0434\u043D\u044F: \u043C\u0456\u0441\u0446\u0435 {0}","Reto del d\xEDa: puesto {0}","D\xE9fi du jour : place {0}"],"\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B \u0437\u0430 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F \u043F\u043E\u043B\u0443\u0447\u0430\u0442 6 \u043B\u0443\u0447\u0448\u0438\u0445 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443: 300, 250, 200, 150, 100 \u0438 50.":["At midnight UTC the top 6 of the daily run get crystals: 300, 250, 200, 150, 100 and 50.","Um Mitternacht UTC bekommen die besten 6 im Tagesflug Kristalle: 300, 250, 200, 150, 100 und 50.","\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u0438 \u0437\u0430 \u0437\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0434\u043D\u044F \u043E\u0442\u0440\u0438\u043C\u0430\u044E\u0442\u044C 6 \u043D\u0430\u0439\u043A\u0440\u0430\u0449\u0438\u0445 \u043E\u043F\u0456\u0432\u043D\u043E\u0447\u0456 \u0437\u0430 \u0413\u0440\u0438\u043D\u0432\u0456\u0447\u0435\u043C: 300, 250, 200, 150, 100 \u0456 50.","A medianoche UTC, los 6 mejores del reto reciben cristales: 300, 250, 200, 150, 100 y 50.","\xC0 minuit UTC, les 6 meilleurs du d\xE9fi re\xE7oivent des cristaux : 300, 250, 200, 150, 100 et 50."],"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0438":["Music volume","Musiklautst\xE4rke","\u0413\u0443\u0447\u043D\u0456\u0441\u0442\u044C \u043C\u0443\u0437\u0438\u043A\u0438","Volumen de la m\xFAsica","Volume de la musique"],"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u0437\u0432\u0443\u043A\u043E\u0432":["Sound volume","Effektlautst\xE4rke","\u0413\u0443\u0447\u043D\u0456\u0441\u0442\u044C \u0437\u0432\u0443\u043A\u0456\u0432","Volumen de los efectos","Volume des sons"],"\u042D\u0442\u043E \u0438\u043C\u044F \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442\u043E. \u041F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0434\u0440\u0443\u0433\u043E\u0435.":["This name is taken. Choose another one.","Dieser Name ist vergeben. W\xE4hl einen anderen.","\u0426\u0435 \u0456\u043C'\u044F \u0432\u0436\u0435 \u0437\u0430\u0439\u043D\u044F\u0442\u0435. \u041F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0456\u043D\u0448\u0435.","Ese nombre ya est\xE1 en uso. Elige otro.","Ce nom est d\xE9j\xE0 pris. Choisis-en un autre."],"\u0412\u0432\u0435\u0434\u0438 \u0438\u043C\u044F":["Enter a name","Gib einen Namen ein","\u0412\u0432\u0435\u0434\u0438 \u0456\u043C'\u044F","Escribe un nombre","Entre un nom"],"\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u044E \u0438\u043C\u044F\u2026":["Checking the name\u2026","Name wird gepr\xFCft\u2026","\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u044F\u044E \u0456\u043C'\u044F\u2026","Comprobando el nombre\u2026","V\xE9rification du nom\u2026"],"\u041F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0438\u043C\u044F":["Choose your name","W\xE4hl deinen Namen","\u041F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0456\u043C'\u044F","Elige tu nombre","Choisis ton nom"],\u0418\u043C\u044F:["Name","Name","\u0406\u043C'\u044F","Nombre","Nom"],\u041F\u0438\u043B\u043E\u0442:["Pilot","Pilot","\u041F\u0456\u043B\u043E\u0442","Piloto","Pilote"],"\u041E\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u0432 \u0442\u0430\u0431\u043B\u0438\u0446\u0435 \u0440\u0435\u043A\u043E\u0440\u0434\u043E\u0432. \u041F\u043E\u043C\u0435\u043D\u044F\u0442\u044C \u0435\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0440\u0430\u0437 \u0432 \u0441\u0443\u0442\u043A\u0438.":["It appears on the leaderboard. You can change it in Settings once a day.","Er steht in der Rangliste. In den Einstellungen kannst du ihn einmal am Tag \xE4ndern.","\u0412\u043E\u043D\u043E \u0431\u0443\u0434\u0435 \u0432 \u0442\u0430\u0431\u043B\u0438\u0446\u0456 \u0440\u0435\u043A\u043E\u0440\u0434\u0456\u0432. \u0417\u043C\u0456\u043D\u0438\u0442\u0438 \u0439\u043E\u0433\u043E \u043C\u043E\u0436\u043D\u0430 \u0432 \u043D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F\u0445 \u0440\u0430\u0437 \u043D\u0430 \u0434\u043E\u0431\u0443.","Aparecer\xE1 en la clasificaci\xF3n. Puedes cambiarlo en Ajustes una vez al d\xEDa.","Il appara\xEEtra au classement. Tu peux le changer dans les r\xE9glages une fois par jour."],"\u0418\u043C\u044F \u0432\u0438\u0434\u044F\u0442 \u0432\u0441\u0435 \u0438\u0433\u0440\u043E\u043A\u0438. \u041C\u0435\u043D\u044F\u0442\u044C \u0435\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0437 \u0432 \u0441\u0443\u0442\u043A\u0438.":["All players see this name. You can change it once a day.","Alle Spieler sehen diesen Namen. Du kannst ihn einmal am Tag \xE4ndern.","\u0406\u043C'\u044F \u0431\u0430\u0447\u0430\u0442\u044C \u0443\u0441\u0456 \u0433\u0440\u0430\u0432\u0446\u0456. \u0417\u043C\u0456\u043D\u044E\u0432\u0430\u0442\u0438 \u0439\u043E\u0433\u043E \u043C\u043E\u0436\u043D\u0430 \u0440\u0430\u0437 \u043D\u0430 \u0434\u043E\u0431\u0443.","Todos los jugadores ven este nombre. Puedes cambiarlo una vez al d\xEDa.","Tous les joueurs voient ce nom. Tu peux le changer une fois par jour."],"\u0421\u043D\u043E\u0432\u0430 \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043C\u044F \u043C\u043E\u0436\u043D\u043E \u0447\u0435\u0440\u0435\u0437 {0}":["You can change your name again in {0}","Neuer Name m\xF6glich in {0}","\u0417\u043D\u043E\u0432\u0443 \u0437\u043C\u0456\u043D\u0438\u0442\u0438 \u0456\u043C'\u044F \u043C\u043E\u0436\u043D\u0430 \u0447\u0435\u0440\u0435\u0437 {0}","Podr\xE1s cambiar el nombre en {0}","Tu pourras changer de nom dans {0}"],"\u041C\u043E\u0438 \u043F\u043E\u043B\u0451\u0442\u044B":["My flights","Meine Fl\xFCge","\u041C\u043E\u0457 \u043F\u043E\u043B\u044C\u043E\u0442\u0438","Mis vuelos","Mes vols"],\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C:["Save","Speichern","\u0417\u0431\u0435\u0440\u0435\u0433\u0442\u0438","Guardar","Enregistrer"],"\u041C\u0435\u0441\u0442\u043E \u0441\u0440\u0435\u0434\u0438 \u0432\u0441\u0435\u0445 \u0438\u0433\u0440\u043E\u043A\u043E\u0432: {0}":["Your place among all players: {0}","Dein Platz unter allen Spielern: {0}","\u041C\u0456\u0441\u0446\u0435 \u0441\u0435\u0440\u0435\u0434 \u0443\u0441\u0456\u0445 \u0433\u0440\u0430\u0432\u0446\u0456\u0432: {0}","Tu puesto entre todos los jugadores: {0}","Ta place parmi tous les joueurs : {0}"],"\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u0437\u0436\u0435.":["No connection. Your result will be sent later.","Keine Verbindung. Dein Ergebnis wird sp\xE4ter gesendet.","\u041D\u0435\u043C\u0430\u0454 \u0437\u0432'\u044F\u0437\u043A\u0443. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043D\u0430\u0434\u0456\u0448\u043B\u0435\u0442\u044C\u0441\u044F \u043F\u0456\u0437\u043D\u0456\u0448\u0435.","Sin conexi\xF3n. Tu resultado se enviar\xE1 m\xE1s tarde.","Pas de connexion. Ton r\xE9sultat sera envoy\xE9 plus tard."],"\u041E\u0431\u044B\u0447\u043D\u0430\u044F \u0438\u0433\u0440\u0430":["Free flight","Freier Flug","\u0417\u0432\u0438\u0447\u0430\u0439\u043D\u0430 \u0433\u0440\u0430","Vuelo libre","Vol libre"],"\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043E\u0434\u0438\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C \xAB\u0421\u0442\u0440\u0438\u0436\xBB \u0431\u0435\u0437 \u043F\u0440\u043E\u043A\u0430\u0447\u043A\u0438. \u041D\u043E\u0432\u0430\u044F \u0431\u0443\u0434\u0435\u0442 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443.":["Today everyone flies the same track in a stock Swift. A new one comes at midnight UTC.","Heute fliegen alle dieselbe Strecke im Segler ohne Ausbau. Um Mitternacht UTC kommt eine neue.","\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456 \u0432 \u0443\u0441\u0456\u0445 \u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0441\u0430 \u0439 \u043E\u0434\u0438\u043D \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \xAB\u0421\u0442\u0440\u0438\u0436\xBB \u0431\u0435\u0437 \u043F\u0440\u043E\u043A\u0430\u0447\u0443\u0432\u0430\u043D\u043D\u044F. \u041D\u043E\u0432\u0430 \u0431\u0443\u0434\u0435 \u043E\u043F\u0456\u0432\u043D\u043E\u0447\u0456 \u0437\u0430 \u0413\u0440\u0438\u043D\u0432\u0456\u0447\u0435\u043C.","Hoy todos vuelan la misma ruta con un Vencejo sin mejoras. Habr\xE1 otra a medianoche UTC.","Aujourd'hui, m\xEAme parcours pour tous avec un Martinet de s\xE9rie. Le prochain arrive \xE0 minuit UTC."],"\u0441\u0435\u043A\u0442\u043E\u0440 {0}, {1}":["sector {0}, {1}","Sektor {0}, {1}","\u0441\u0435\u043A\u0442\u043E\u0440 {0}, {1}","sector {0}, {1}","secteur {0}, {1}"],"\u0441\u0435\u043A\u0442\u043E\u0440 {0}":["sector {0}","Sektor {0}","\u0441\u0435\u043A\u0442\u043E\u0440 {0}","sector {0}","secteur {0}"],"\u043F\u043E\u043F\u044B\u0442\u043E\u043A: {0}":["attempts: {0}","Versuche: {0}","\u0441\u043F\u0440\u043E\u0431: {0}","intentos: {0}","essais : {0}"],"\u0438\u0437 \u043F\u0440\u043E\u0448\u043B\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438":["from an older version","aus alter Version","\u0437 \u043C\u0438\u043D\u0443\u043B\u043E\u0457 \u0432\u0435\u0440\u0441\u0456\u0457","de una versi\xF3n anterior","d'une ancienne version"],"\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E. \u0421\u043B\u0435\u0442\u0430\u0439 \u0445\u043E\u0442\u044F \u0431\u044B \u0440\u0430\u0437.":["Nothing here yet. Fly at least once.","Noch leer. Flieg erst mal eine Runde.","\u041F\u043E\u043A\u0438 \u043F\u043E\u0440\u043E\u0436\u043D\u044C\u043E. \u0417\u043B\u0456\u0442\u0430\u0439 \u0445\u043E\u0447\u0430 \u0431 \u0440\u0430\u0437.","A\xFAn no hay nada. Vuela al menos una vez.","Encore vide. Fais au moins un vol."],"\u0412\u0441\u0435 \u0438\u0433\u0440\u043E\u043A\u0438":["All players","Alle Spieler","\u0423\u0441\u0456 \u0433\u0440\u0430\u0432\u0446\u0456","Todos los jugadores","Tous les joueurs"],"\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u2026":["Loading\u2026","L\xE4dt\u2026","\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0443\u044E\u2026","Cargando\u2026","Chargement\u2026"],"\u041F\u043E\u043A\u0430 \u043D\u0438\u043A\u043E\u0433\u043E. \u0411\u0443\u0434\u044C \u043F\u0435\u0440\u0432\u044B\u043C.":["Nobody yet. Be the first.","Noch niemand. Sei der Erste.","\u041F\u043E\u043A\u0438 \u043D\u0456\u043A\u043E\u0433\u043E. \u0411\u0443\u0434\u044C \u043F\u0435\u0440\u0448\u0438\u043C.","A\xFAn nadie. S\xE9 el primero.","Personne encore. Sois le premier."],"\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C.":["No connection to the server.","Keine Verbindung zum Server.","\u041D\u0435\u043C\u0430\u0454 \u0437\u0432'\u044F\u0437\u043A\u0443 \u0456\u0437 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C.","Sin conexi\xF3n con el servidor.","Pas de connexion au serveur."],"\u0417\u0430 \u0447\u0442\u043E \u0434\u0430\u044E\u0442 \u043E\u0447\u043A\u0438":["How you score","Wof\xFCr es Punkte gibt","\u0417\u0430 \u0449\u043E \u0434\u0430\u044E\u0442\u044C \u043E\u0447\u043A\u0438","C\xF3mo se punt\xFAa","Comment marquer des points"],"\u041A\u0430\u0436\u0434\u044B\u0435 4 \u0443\u0434\u0430\u0447\u043D\u044B\u0445 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043F\u043E\u0434\u0440\u044F\u0434 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E\u0442 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C, \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \xD78. \u041E\u043D \u0443\u043C\u043D\u043E\u0436\u0430\u0435\u0442 \u0432\u0441\u0451. \u0423\u0434\u0430\u0440 \u0438\u043B\u0438 \u043F\u0440\u043E\u043C\u0430\u0445 \u043C\u0438\u043C\u043E \u043A\u043E\u043B\u044C\u0446\u0430 \u0441\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u0435\u0433\u043E \u0434\u043E \xD71.":["Every 4 good moves in a row raise the multiplier, up to \xD78. It multiplies everything. A hit or a missed ring drops it back to \xD71.","Je 4 gelungene Aktionen in Folge erh\xF6hen den Multiplikator, maximal \xD78. Er gilt f\xFCr alles. Ein Treffer oder ein verfehlter Ring setzt ihn auf \xD71.","\u041A\u043E\u0436\u043D\u0456 4 \u0432\u0434\u0430\u043B\u0456 \u0434\u0456\u0457 \u043F\u043E\u0441\u043F\u0456\u043B\u044C \u043F\u0456\u0434\u043D\u0456\u043C\u0430\u044E\u0442\u044C \u043C\u043D\u043E\u0436\u043D\u0438\u043A, \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \xD78. \u0412\u0456\u043D \u043C\u043D\u043E\u0436\u0438\u0442\u044C \u0443\u0441\u0435. \u0423\u0434\u0430\u0440 \u0430\u0431\u043E \u043F\u0440\u043E\u043C\u0430\u0445 \u043F\u043E\u0432\u0437 \u043A\u0456\u043B\u044C\u0446\u0435 \u0441\u043A\u0438\u0434\u0430\u0454 \u0439\u043E\u0433\u043E \u0434\u043E \xD71.","Cada 4 aciertos seguidos suben el multiplicador, hasta \xD78. Lo multiplica todo. Un golpe o un anillo fallado lo deja en \xD71.","Toutes les 4 r\xE9ussites d'affil\xE9e, le multiplicateur monte, jusqu'\xE0 \xD78. Il s'applique \xE0 tout. Un choc ou un anneau rat\xE9 le ram\xE8ne \xE0 \xD71."],\u041C\u0435\u0434\u0430\u043B\u0438:["Medals","Medaillen","\u041C\u0435\u0434\u0430\u043B\u0456","Medallas","M\xE9dailles"],\u042F\u0437\u044B\u043A:["Language","Sprache","\u041C\u043E\u0432\u0430","Idioma","Langue"],\u0413\u0440\u0430\u0444\u0438\u043A\u0430:["Graphics","Grafik","\u0413\u0440\u0430\u0444\u0456\u043A\u0430","Gr\xE1ficos","Graphismes"],"\u0410\u0432\u0442\u043E\u043E\u0433\u043E\u043D\u044C \u043F\u043E \u0446\u0435\u043B\u0438":["Auto-fire on target","Autofeuer aufs Ziel","\u0410\u0432\u0442\u043E\u0432\u043E\u0433\u043E\u043D\u044C \u043F\u043E \u0446\u0456\u043B\u0456","Disparo autom\xE1tico","Tir automatique"],"\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u0432\u0432\u0435\u0440\u0445/\u0432\u043D\u0438\u0437":["Invert up/down","Hoch/runter umkehren","\u0406\u043D\u0432\u0435\u0440\u0441\u0456\u044F \u0432\u0433\u043E\u0440\u0443/\u0432\u043D\u0438\u0437","Invertir arriba/abajo","Inverser haut/bas"],\u0410\u0432\u0442\u043E:["Auto","Auto","\u0410\u0432\u0442\u043E","Auto","Auto"],\u041D\u0438\u0437\u043A\u0430\u044F:["Low","Niedrig","\u041D\u0438\u0437\u044C\u043A\u0430","Baja","Basse"],\u0421\u0440\u0435\u0434\u043D\u044F\u044F:["Medium","Mittel","\u0421\u0435\u0440\u0435\u0434\u043D\u044F","Media","Moyenne"],\u0412\u044B\u0441\u043E\u043A\u0430\u044F:["High","Hoch","\u0412\u0438\u0441\u043E\u043A\u0430","Alta","Haute"],", \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0438\u0433\u0440\u0443":[", restart the game",", Spiel neu starten",", \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0433\u0440\u0443",", reinicia el juego",", relance le jeu"],\u0412\u043A\u043B:["On","An","\u0423\u0432\u0456\u043C\u043A.","S\xED","Oui"],\u0412\u044B\u043A\u043B:["Off","Aus","\u0412\u0438\u043C\u043A.","No","Non"]};var $o=[["ringS","ring","s",20,90,20,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430: {0}"],["ringR","ring","r",10,60,20,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["cenS","center","s",8,40,20,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0442\u043E\u0447\u043D\u043E \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443 \u043A\u043E\u043B\u044C\u0446\u0430: {0}"],["cenR","center","r",4,20,30,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0442\u043E\u0447\u043D\u043E \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["cryS","cry","s",60,300,20,1,"\u0421\u043E\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B: {0}"],["cryR","cry","r",30,150,20,1,"\u0421\u043E\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["cryK","cryK","m",3,6,30,2,"\u0421\u043E\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B \u0437\u0430 5 \u0441\u0435\u043A\u0443\u043D\u0434 \u043F\u043E\u0441\u043B\u0435 \u0441\u0431\u0438\u0442\u043E\u0433\u043E \u0432\u0440\u0430\u0433\u0430: {0}"],["cry5","cry5","m",6,10,20,1,"\u0421\u043E\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B \u0437\u0430 5 \u0441\u0435\u043A\u0443\u043D\u0434: {0}"],["rockS","rock","s",15,80,20,1,"\u0421\u0431\u0435\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B: {0}"],["rockR","rock","r",8,40,30,1,"\u0421\u0431\u0435\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["metS","met","s",8,40,20,3,"\u0421\u0431\u0435\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B: {0}"],["metR","met","r",4,20,30,3,"\u0421\u0431\u0435\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["nearS","near","s",8,40,20,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443 \u043A \u043A\u0430\u043C\u043D\u044F\u043C: {0}"],["nearR","near","r",4,15,30,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["foeS","foe","s",10,60,20,2,"\u0421\u0431\u0435\u0439 \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438: {0}"],["foeR","foe","r",5,30,30,2,"\u0421\u0431\u0435\u0439 \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["foe10","foe10","m",2,4,30,2,"\u0421\u0431\u0435\u0439 \u0432\u0440\u0430\u0433\u043E\u0432 \u0437\u0430 10 \u0441\u0435\u043A\u0443\u043D\u0434: {0}"],["aceS","ace","s",3,20,30,4,"\u0421\u0431\u0435\u0439 \u0430\u0441\u043E\u0432: {0}"],["slitS","slit","s",2,8,30,2,"\u041F\u0440\u043E\u0439\u0434\u0438 \u0443\u0449\u0435\u043B\u044C\u044F \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430: {0}"],["edgeS","edge","s",2,12,30,2,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0431\u043E\u043A\u043E\u043C \u0441\u043A\u0432\u043E\u0437\u044C \u0449\u0435\u043B\u0438: {0}"],["tunS","tun","s",1,6,30,2,"\u041F\u0440\u043E\u0439\u0434\u0438 \u0442\u043E\u043D\u043D\u0435\u043B\u0438 \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430: {0}"],["secS","sector","s",4,20,20,1,"\u041F\u0440\u043E\u0439\u0434\u0438 \u0441\u0435\u043A\u0442\u043E\u0440\u044B: {0}"],["secM","lvl","m",3,12,30,1,"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430 {0}"],["bossS","boss","s",1,4,30,3,"\u041F\u043E\u0431\u0435\u0434\u0438 \u0431\u043E\u0441\u0441\u043E\u0432: {0}"],["score","score","m",8e3,15e4,20,1,"\u041D\u0430\u0431\u0435\u0440\u0438 \u043E\u0447\u043A\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["mult","mult","m",4,8,20,1,"\u041F\u043E\u0434\u043D\u0438\u043C\u0438 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0434\u043E \xD7{0}"],["distS","dist","s",4e4,2e5,20,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0440\u044B: {0}"],["boost","boost","s",25,90,20,1,"\u041B\u0435\u0442\u0438 \u043D\u0430 \u0444\u043E\u0440\u0441\u0430\u0436\u0435, \u0441\u0435\u043A\u0443\u043D\u0434\u044B: {0}"],["spec","spec","s",5,25,20,1,"\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C: {0}"],["pow","power","s",4,20,20,1,"\u041F\u043E\u0434\u0431\u0435\u0440\u0438 \u0443\u0441\u0438\u043B\u0435\u043D\u0438\u044F: {0}"],["cool","cool","m",40,150,20,1,"\u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0441\u044C \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430 \u043F\u0443\u0448\u0435\u043A, \u0441\u0435\u043A\u0443\u043D\u0434\u044B: {0}"],["clean","clean","m",7,25,30,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u043A\u043E\u043B\u044C\u0446\u0430 \u043F\u043E\u0434\u0440\u044F\u0434 \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430: {0}"],["daily","daily","s",1,3,30,1,"\u0421\u043B\u0435\u0442\u0430\u0439 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F: {0}"]],lb=[["Fly through rings: {0}","Flieg durch Ringe: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u043A\u0440\u0456\u0437\u044C \u043A\u0456\u043B\u044C\u0446\u044F: {0}","Cruza anillos: {0}","Traverse des anneaux : {0}"],["Fly through rings in one flight: {0}","Flieg in einem Flug durch Ringe: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u043A\u0440\u0456\u0437\u044C \u043A\u0456\u043B\u044C\u0446\u044F \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Cruza anillos en un vuelo: {0}","Traverse des anneaux en un vol : {0}"],["Hit ring centres: {0}","Triff die Ringmitte: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0442\u043E\u0447\u043D\u043E \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443 \u043A\u0456\u043B\u044C\u0446\u044F: {0}","Pasa por el centro del anillo: {0}","Passe au centre de l'anneau : {0}"],["Hit ring centres in one flight: {0}","Triff die Ringmitte in einem Flug: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0442\u043E\u0447\u043D\u043E \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Pasa por el centro en un vuelo: {0}","Passe au centre en un vol : {0}"],["Collect crystals: {0}","Sammle Kristalle: {0}","\u0417\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438: {0}","Recoge cristales: {0}","Ramasse des cristaux : {0}"],["Collect crystals in one flight: {0}","Sammle Kristalle in einem Flug: {0}","\u0417\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Recoge cristales en un vuelo: {0}","Ramasse des cristaux en un vol : {0}"],["Collect crystals within 5 seconds of a kill: {0}","Sammle Kristalle 5 Sekunden nach einem Abschuss: {0}","\u0417\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438 \u0437\u0430 5 \u0441\u0435\u043A\u0443\u043D\u0434 \u043F\u0456\u0441\u043B\u044F \u0437\u0431\u0438\u0442\u043E\u0433\u043E \u0432\u043E\u0440\u043E\u0433\u0430: {0}","Recoge cristales 5 segundos tras un derribo: {0}","Ramasse des cristaux 5 secondes apr\xE8s un ennemi abattu : {0}"],["Collect crystals in 5 seconds: {0}","Sammle Kristalle in 5 Sekunden: {0}","\u0417\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438 \u0437\u0430 5 \u0441\u0435\u043A\u0443\u043D\u0434: {0}","Recoge cristales en 5 segundos: {0}","Ramasse des cristaux en 5 secondes : {0}"],["Destroy asteroids: {0}","Zerst\xF6re Asteroiden: {0}","\u0417\u0431\u0438\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0438: {0}","Destruye asteroides: {0}","D\xE9truis des ast\xE9ro\xEFdes : {0}"],["Destroy asteroids in one flight: {0}","Zerst\xF6re Asteroiden in einem Flug: {0}","\u0417\u0431\u0438\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Destruye asteroides en un vuelo: {0}","D\xE9truis des ast\xE9ro\xEFdes en un vol : {0}"],["Destroy meteors: {0}","Zerst\xF6re Meteore: {0}","\u0417\u0431\u0438\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0438: {0}","Destruye meteoritos: {0}","D\xE9truis des m\xE9t\xE9orites : {0}"],["Destroy meteors in one flight: {0}","Zerst\xF6re Meteore in einem Flug: {0}","\u0417\u0431\u0438\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Destruye meteoritos en un vuelo: {0}","D\xE9truis des m\xE9t\xE9orites en un vol : {0}"],["Make close passes by rocks: {0}","Flieg knapp an Felsen vorbei: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0432\u043F\u0440\u0438\u0442\u0443\u043B \u0434\u043E \u043A\u0430\u043C\u0456\u043D\u043D\u044F: {0}","Roza las rocas al pasar: {0}","Fr\xF4le des rochers : {0}"],["Make close passes in one flight: {0}","Flieg in einem Flug knapp vorbei: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0432\u043F\u0440\u0438\u0442\u0443\u043B \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Roza las rocas en un vuelo: {0}","Fr\xF4le des rochers en un vol : {0}"],["Shoot down fighters: {0}","Schie\xDF J\xE4ger ab: {0}","\u0417\u0431\u0438\u0439 \u0432\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447\u0456: {0}","Derriba cazas: {0}","Abats des chasseurs : {0}"],["Shoot down fighters in one flight: {0}","Schie\xDF J\xE4ger in einem Flug ab: {0}","\u0417\u0431\u0438\u0439 \u0432\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447\u0456 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Derriba cazas en un vuelo: {0}","Abats des chasseurs en un vol : {0}"],["Shoot down enemies in 10 seconds: {0}","Schie\xDF Gegner in 10 Sekunden ab: {0}","\u0417\u0431\u0438\u0439 \u0432\u043E\u0440\u043E\u0433\u0456\u0432 \u0437\u0430 10 \u0441\u0435\u043A\u0443\u043D\u0434: {0}","Derriba enemigos en 10 segundos: {0}","Abats des ennemis en 10 secondes : {0}"],["Shoot down aces: {0}","Schie\xDF Asse ab: {0}","\u0417\u0431\u0438\u0439 \u0430\u0441\u0456\u0432: {0}","Derriba ases: {0}","Abats des as : {0}"],["Clear gorges without a hit: {0}","Schaffe Schluchten ohne Treffer: {0}","\u041F\u0440\u043E\u0439\u0434\u0438 \u0443\u0449\u0435\u043B\u0438\u043D\u0438 \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0443: {0}","Supera ca\xF1ones sin golpes: {0}","Passe des d\xE9fil\xE9s sans choc : {0}"],["Fly sideways through cracks: {0}","Flieg seitlich durch Spalten: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0431\u043E\u043A\u043E\u043C \u043A\u0440\u0456\u0437\u044C \u0449\u0456\u043B\u0438\u043D\u0438: {0}","Cruza grietas de lado: {0}","Passe des br\xE8ches sur la tranche : {0}"],["Clear tunnels without a hit: {0}","Schaffe Tunnel ohne Treffer: {0}","\u041F\u0440\u043E\u0439\u0434\u0438 \u0442\u0443\u043D\u0435\u043B\u0456 \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0443: {0}","Supera t\xFAneles sin golpes: {0}","Passe des tunnels sans choc : {0}"],["Clear sectors: {0}","Schaffe Sektoren: {0}","\u041F\u0440\u043E\u0439\u0434\u0438 \u0441\u0435\u043A\u0442\u043E\u0440\u0438: {0}","Supera sectores: {0}","Termine des secteurs : {0}"],["Reach sector {0}","Erreiche Sektor {0}","\u0414\u0456\u0439\u0434\u0438 \u0434\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430 {0}","Llega al sector {0}","Atteins le secteur {0}"],["Defeat bosses: {0}","Besiege Bosse: {0}","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0438 \u0431\u043E\u0441\u0456\u0432: {0}","Derrota jefes: {0}","Bats des boss : {0}"],["Score points in one flight: {0}","Hol Punkte in einem Flug: {0}","\u041D\u0430\u0431\u0435\u0440\u0438 \u043E\u0447\u043A\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Consigue puntos en un vuelo: {0}","Marque des points en un vol : {0}"],["Raise the multiplier to \xD7{0}","Bring den Multiplikator auf \xD7{0}","\u041F\u0456\u0434\u043D\u0456\u043C\u0438 \u043C\u043D\u043E\u0436\u043D\u0438\u043A \u0434\u043E \xD7{0}","Sube el multiplicador a \xD7{0}","Monte le multiplicateur \xE0 \xD7{0}"],["Fly kilometres: {0}","Flieg Kilometer: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u043A\u0456\u043B\u043E\u043C\u0435\u0442\u0440\u0438: {0}","Vuela kil\xF3metros: {0}","Parcours des kilom\xE8tres : {0}"],["Fly on boost, seconds: {0}","Flieg mit Boost, Sekunden: {0}","\u041B\u0435\u0442\u0438 \u043D\u0430 \u0444\u043E\u0440\u0441\u0430\u0436\u0456, \u0441\u0435\u043A\u0443\u043D\u0434\u0438: {0}","Vuela con turbo, segundos: {0}","Vole en turbo, secondes : {0}"],["Use your special: {0}","Nutze dein Spezial: {0}","\u0412\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u0430\u0439 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0439\u043E\u043C: {0}","Usa tu especial: {0}","Utilise ton sp\xE9cial : {0}"],["Pick up power-ups: {0}","Sammle Power-ups: {0}","\u041F\u0456\u0434\u0431\u0435\u0440\u0438 \u043F\u0456\u0434\u0441\u0438\u043B\u0435\u043D\u043D\u044F: {0}","Recoge mejoras: {0}","Ramasse des bonus : {0}"],["Last without overheating, seconds: {0}","Halte ohne \xDCberhitzen durch, Sekunden: {0}","\u041F\u0440\u043E\u0442\u0440\u0438\u043C\u0430\u0439\u0441\u044F \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0456\u0432\u0443, \u0441\u0435\u043A\u0443\u043D\u0434\u0438: {0}","Aguanta sin sobrecalentar, segundos: {0}","Tiens sans surchauffe, secondes : {0}"],["Clear rings in a row without a hit: {0}","Ringe in Folge ohne Treffer: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u043A\u0456\u043B\u044C\u0446\u044F \u043F\u043E\u0441\u043F\u0456\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0443: {0}","Anillos seguidos sin golpes: {0}","Anneaux d'affil\xE9e sans choc : {0}"],["Fly the daily run: {0}","Flieg den Tagesflug: {0}","\u0417\u043B\u0456\u0442\u0430\u0439 \u0437\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0434\u043D\u044F: {0}","Vuela el reto del d\xEDa: {0}","Fais le d\xE9fi du jour : {0}"]],Tm=Object.fromEntries($o.map((n,e)=>[n[7],lb[e]]));Object.assign(Zo,Tm);var U=n=>document.getElementById(n),{PI:_t,sin:je,cos:Qt,abs:Yt,min:tt,max:Ye,hypot:jt,floor:rt,random:At,exp:ea}=Math,St=(n,e,t)=>tt(t,Ye(e,n)),Ct=(n,e,t)=>n+(e-n)*t,sn=(n,e,t,i)=>Ct(n,e,1-ea(-t*i)),ec=At,Z=(n=1,e)=>e===void 0?ec()*n:n+ec()*(e-n);function cb(n,e){let t=2166136261;for(let i of n)t=Math.imul(t^i.charCodeAt(0),16777619);ec=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};try{e()}finally{ec=At}}var Od=(n,e)=>g.daily?cb(g.daily+n,e):e(),jh=7,Ge=(n=0,e=1)=>(jh=jh*16807%2147483647,n+jh/2147483647*(e-n)),en=matchMedia("(pointer:coarse)").matches,Km=window.APP_PLATFORM||"web",Ke={q:"auto",lang:"",sound:!0,music:!0,vs:80,vm:70,auto:en,invert:!1},zn=0;try{Object.assign(Ke,JSON.parse(localStorage.getItem("rings.set")||"{}")),zn=+localStorage.getItem("rings.best")||0}catch{}var ql=()=>{try{localStorage.setItem("rings.set",JSON.stringify(Ke)),localStorage.setItem("rings.best",zn)}catch{}},kt=[{id:"strizh",name:"\u0421\u0442\u0440\u0438\u0436",about:"\u0420\u043E\u0432\u043D\u044B\u0439 \u0432\u043E \u0432\u0441\u0451\u043C. \u0421 \u043D\u0435\u0433\u043E \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442.",price:0,W:13813938,O:14174234,span:1,tip:2.3,eng:1,fin:1,hp:100,dmg:1,turn:1,v:1,en:1,heat:1,sp:["\u0417\u0430\u043B\u043F","8 \u0441\u043D\u0430\u0440\u044F\u0434\u043E\u0432 \u043F\u043E \u0440\u0430\u0437\u043D\u044B\u043C \u0446\u0435\u043B\u044F\u043C",12],glow:[6,3.1,1.3]},{id:"shershen",name:"\u0428\u0435\u0440\u0448\u0435\u043D\u044C",about:"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0438 \u044E\u0440\u043A\u0438\u0439, \u043D\u043E \u0449\u0438\u0442 \u0442\u043E\u043D\u043A\u0438\u0439.",price:1500,need:3,W:3816772,O:15906828,span:.8,tip:3.6,eng:.88,fin:1.25,hp:75,dmg:1,turn:1.3,v:1.18,en:1.15,heat:.85,sp:["\u0420\u044B\u0432\u043E\u043A","\u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u043D\u0435\u0443\u044F\u0437\u0432\u0438\u043C\u043E\u0433\u043E \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u044F",9],glow:[6,4,1.2]},{id:"bastion",name:"\u0411\u0430\u0441\u0442\u0438\u043E\u043D",about:"\u0422\u043E\u043B\u0441\u0442\u044B\u0439 \u0449\u0438\u0442 \u0438 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u0443\u0448\u043A\u0438. \u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E.",price:3500,need:4,W:9412779,O:2060213,span:1.12,tip:.9,eng:1.16,fin:.8,low:1,hp:165,dmg:1.7,turn:.82,v:.94,en:.9,heat:1.25,sp:["\u0422\u0430\u0440\u0430\u043D","3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0441\u043D\u043E\u0441\u0438\u0442 \u0432\u0441\u0451 \u043D\u0430 \u043F\u0443\u0442\u0438",15],glow:[1.6,3.6,6.5]},{id:"kometa",name:"\u041A\u043E\u043C\u0435\u0442\u0430",about:"\u041A\u0440\u044B\u043B\u044C\u044F \u0432\u043F\u0435\u0440\u0451\u0434, \u0434\u043E\u043B\u0433\u0438\u0439 \u0444\u043E\u0440\u0441\u0430\u0436, \u043C\u043E\u0449\u043D\u044B\u0439 \u0437\u0430\u043B\u043F.",price:7500,need:6,W:15987182,O:11735610,span:1.05,tip:-2.6,eng:1,fin:1.1,low:1,hp:115,dmg:1.45,turn:1.15,v:1.12,en:1.6,heat:1.05,sp:["\u0418\u043C\u043F\u0443\u043B\u044C\u0441","\u0432\u043E\u043B\u043D\u0430 \u0441\u043C\u0435\u0442\u0430\u0435\u0442 \u043A\u0430\u043C\u043D\u0438 \u0438 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u044B",14],glow:[6.5,1.8,2.6]},{id:"fantom",name:"\u0424\u0430\u043D\u0442\u043E\u043C",about:"\u0413\u0440\u0430\u043D\u0451\u043D\u044B\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043A\u0430: \u0441\u0430\u043C\u044B\u0439 \u044E\u0440\u043A\u0438\u0439, \u0449\u0438\u0442 \u0441\u043B\u0430\u0431\u044B\u0439.",price:15e3,need:7,W:4869463,O:8011728,span:1,tip:3.3,eng:1,fin:1,hp:85,dmg:1.5,turn:1.45,v:1.2,en:1.25,heat:.8,sp:["\u0424\u0430\u0437\u0430","3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448\u044C \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0441\u0451",13],glow:[4.6,2.2,6.5]},{id:"grom",name:"\u0413\u0440\u043E\u043C",about:"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0432\u043E\u043B\u0430 \u0438 \u0447\u0435\u0442\u044B\u0440\u0435 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F. \u041B\u0435\u0442\u0430\u044E\u0449\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C.",price:3e4,need:10,W:7567971,O:14066204,span:1.05,tip:1.4,eng:1,fin:1,hp:180,dmg:1.9,turn:.95,v:1.05,en:1.1,heat:1.1,sp:["\u0423\u0440\u0430\u0433\u0430\u043D","5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0440\u0435\u043B\u044C\u0431\u044B \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430",16],glow:[6,4.4,2]}],aa=[["\u0417\u0430\u0432\u043E\u0434\u0441\u043A\u0430\u044F",0,0,0],["\u0421\u043D\u0435\u0433",15659250,3112918,60],["\u041D\u043E\u0447\u044C",2500654,16734751,80],["\u041F\u0443\u0441\u0442\u044B\u043D\u044F",12755050,5913120,80],["\u0425\u0430\u043A\u0438",6121286,14725152,100],["\u041A\u0440\u043E\u0432\u044C",8131858,15262422,140],["\u041B\u0430\u0437\u0443\u0440\u044C",2781070,15921902,140],["\u0417\u043E\u043B\u043E\u0442\u043E",14262318,1842208,400]],pd=n=>n>=4?2:n>=2?1:0,ub=[["hp","\u0429\u0438\u0442","+15 \u043A \u0437\u0430\u043F\u0430\u0441\u0443"],["dmg","\u041F\u0443\u0448\u043A\u0438","+20% \u0443\u0440\u043E\u043D\u0430"],["cool","\u041E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435","\u043F\u0443\u0448\u043A\u0438 \u0433\u0440\u0435\u044E\u0442\u0441\u044F \u043D\u0430 8% \u043C\u0435\u043D\u044C\u0448\u0435"],["en","\u0424\u043E\u0440\u0441\u0430\u0436","\u0431\u0430\u043A \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430 15%"],["mag","\u041C\u0430\u0433\u043D\u0438\u0442","\u0434\u0430\u043B\u044C\u0448\u0435 \u0442\u044F\u043D\u0435\u0442 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B"]],zl=5,Qh=(n,e)=>Math.round([40,80,140,220,320][n]*[1,1.5,2,2.5,3,4][kt.indexOf(e)]/10)*10,la={ring:["\u041A\u043E\u043B\u044C\u0446\u043E",100],center:["\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043D\u0442\u0440",100],cry:["\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B",10],rock:["\u0421\u0431\u0438\u0442\u044B\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434",50],met:["\u0421\u0431\u0438\u0442\u044B\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442",100],near:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443",50],slit:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0432 \u0449\u0435\u043B\u044C",200],edge:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0431\u043E\u043A\u043E\u043C",150],tun:["\u0422\u043E\u043D\u043D\u0435\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430",400],foe:["\u0418\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u044C",150],ace:["\u0410\u0441",300],sector:["\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0439 \u0441\u0435\u043A\u0442\u043E\u0440",500],boss:["\u0411\u043E\u0441\u0441",3e3]},md=4,jm=8,tc=()=>tt(jm,1+rt(g.combo/md)),vc=[[25e3,"\u0411\u0440\u043E\u043D\u0437\u0430","#d08a55"],[75e3,"\u0421\u0435\u0440\u0435\u0431\u0440\u043E","#d5dde6"],[2e5,"\u0417\u043E\u043B\u043E\u0442\u043E","#ffd21f"],[5e5,"\u041F\u043B\u0430\u0442\u0438\u043D\u0430","#9df1ff"]],Bd=n=>[...vc].reverse().find(e=>n>=e[0]),_c=!1;if(!Xs.some(n=>n[0]===Ke.lang)){let n=(navigator.languages||[navigator.language||"en"]).map(e=>e.slice(0,2).toLowerCase());Ke.lang=n.find(e=>Xs.some(t=>t[0]===e))||(n.includes("be")||n.includes("kk")?"ru":"en")}var ca=0,Qm="ru-RU",e0=()=>{ca=Xs.findIndex(n=>n[0]===Ke.lang),Qm=Xs[ca][2]};e0();var ne=(n,...e)=>{let t=ca&&Zo[n]?Zo[n][ca-1]:n;for(let i=0;i<e.length;i++)t=t.replace("{"+i+"}",()=>e[i]);return t},lo=n=>typeof n=="string"?ne(n):n,Et=n=>Math.round(n).toLocaleString(Qm),V={cr:0,own:["strizh"],ship:"strizh",ups:{},due:[],q:{done:0,a:[],h:[]},top:[],paint:{},pown:[0],name:"",day:{d:"",p:0,n:0},riv:[],ms:1,id:Math.random().toString(36).slice(2,12)};try{let n=JSON.parse(localStorage.getItem("rings.p")||"null");n?(Object.assign(V,n),n.up&&!n.ups&&(V.ups={[V.ship]:n.up}),delete V.up,V.ms=Math.max(V.ms||1,...(V.top||[]).map(e=>e.s||1))):zn&&(V.top=[{p:zn,s:0,k:"",d:0}])}catch{}var hb={3:"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 3-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430",4:"\u041F\u043E\u0431\u0435\u0434\u0438 \u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442\u0430",6:"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 6-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430",7:"\u041F\u043E\u0431\u0435\u0434\u0438 \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044F",10:"\u041F\u043E\u0431\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436\u0430"},t0=n=>V.ms>=(n.need||1),ga=n=>{var e,t;return(e=V.ups)[t=n.id]||(e[t]={hp:0,dmg:0,cool:0,en:0,mag:0})};for(let n in V.ups)V.ups[n]=Object.assign({hp:0,dmg:0,cool:0,en:0,mag:0},V.ups[n]);var ln=()=>{try{localStorage.setItem("rings.p",JSON.stringify(V))}catch{}},di=()=>_c&&g.daily?kt[0]:kt.find(n=>n.id===V.ship)||kt[0],yc=[{name:"\u041F\u043E\u043B\u0435 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u043E\u0432",rock:[1,1,1],lo:[.014,.034,.052],hi:[.17,.092,.066],flo:[.03,.052,.072],fhi:[.165,.11,.088],sun:[1,.74,.52],pl:[1,1,1],k:1},{name:"\u041B\u0435\u0434\u044F\u043D\u043E\u0435 \u043F\u043E\u043B\u0435",rock:[1.1,1.65,2.15],lo:[.008,.045,.062],hi:[.06,.125,.15],flo:[.026,.075,.1],fhi:[.09,.16,.19],sun:[.86,.95,1],pl:[.5,.85,1.2],k:.9},{name:"\u041A\u043B\u0430\u0434\u0431\u0438\u0449\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0435\u0439",rock:[.72,.66,.64],lo:[.028,.021,.014],hi:[.15,.06,.03],flo:[.055,.04,.027],fhi:[.17,.085,.048],sun:[1,.58,.32],pl:[1.05,.55,.38],k:1.15},{name:"\u0413\u0440\u043E\u0437\u043E\u0432\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C",rock:[.85,.74,1.12],lo:[.028,.012,.058],hi:[.15,.045,.16],flo:[.055,.03,.105],fhi:[.16,.065,.185],sun:[.92,.78,1],pl:[.75,.6,1.25],k:1.6}],zd=["rock","lo","hi","flo","fhi","sun","pl"],hi=Object.fromEntries(zd.map(n=>[n,{value:new L(...yc[0][n])}])),bc={value:0},wn=new gl({canvas:U("c"),antialias:!1,powerPreference:"high-performance",stencil:!1});wn.toneMapping=gi;wn.autoClear=!1;var Ht=new ds,Pe=new hn(62,1,.5,9e3),Ji=new L(.6,.66,-.4).normalize(),n0=new L(-.62,.5,.42).normalize(),sr=Ke.q!=="low";function kd(n,e,t){let i=new Float32Array(n*n),s=1,r=0;for(let o=0;o<t;o++){let a=e<<o,l=new Float32Array(a*a).map(()=>Ge());for(let c=0;c<n;c++)for(let u=0;u<n;u++){let h=u/n*a,m=c/n*a,d=rt(h),v=rt(m),x=h-d,p=m-v;x=x*x*(3-2*x),p=p*p*(3-2*p);let f=(d+1)%a,_=(v+1)%a;i[c*n+u]+=s*Ct(Ct(l[v*a+d],l[v*a+f],x),Ct(l[_*a+d],l[_*a+f],x),p)}r+=s,s*=.55}return i.map(o=>o/r)}function i0(n,e,t,i){let s=new Uint8Array(n*n*4);for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=r*n+o,l=e[r*n+(o+1)%n]-e[r*n+(o+n-1)%n],c=e[(r+1)%n*n+o]-e[(r+n-1)%n*n+o];s[a*4]=St(e[a],0,1)*255,s[a*4+1]=St(.5+l*i,0,1)*255,s[a*4+2]=St(.5+c*i,0,1)*255,s[a*4+3]=St(t[a],0,1)*255}return s0(new kr(s,n,n))}function s0(n){return n.wrapS=n.wrapT=Dr,n.minFilter=Ni,n.magFilter=En,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}var ct=512,Hd=kd(ct,4,6),Vd=kd(ct,3,6),nc=kd(ct,8,5),Yl=(()=>{let n=new Float32Array(ct*ct),e=new Float32Array(ct*ct);for(let t=0;t<ct*ct;t++){let i=t%ct,s=t/ct|0,r=Hd[t],o=Yt(Vd[s*2%ct*ct+i*2%ct]-.5)*2,a=Yt(nc[t]-.5)*2;n[t]=.3+r*.55+(nc[s*3%ct*ct+i*3%ct]-.5)*.42-(1-tt(1,o*9))*.3-(1-tt(1,a*11))*.16}for(let t=0;t<90;t++){let i=rt(Ge(0,ct)),s=rt(Ge(0,ct)),r=4+Ge()**3*34;for(let o=-r*1.4|0;o<r*1.4;o++)for(let a=-r*1.4|0;a<r*1.4;a++){let l=jt(a,o)/r;l>1.4||(e[(s+o+ct)%ct*ct+(i+a+ct)%ct]+=l<1?(l*l-.8)*.32:(1.4-l)*.16)}}for(let t=0;t<ct*ct;t++)n[t]=St(n[t]+e[t],0,1);return i0(ct,n,n.map(t=>.75+t*.25),1.5)})(),Gd=(()=>{let n=ct,e=1024,t=new Float32Array(e*e).fill(.8),i=new Float32Array(e*e).fill(.5),s=(r,o,a,l,c)=>{if(c>0&&(a>44||l>44)&&Ge()<.95){if(a>l){let d=rt(a*Ge(.3,.7));s(r,o,d,l,c-1),s(r+d,o,a-d,l,c-1)}else{let d=rt(l*Ge(.3,.7));s(r,o,a,d,c-1),s(r,o+d,a,l-d,c-1)}return}let u=Ge(.58,.95),h=Ge(.35,.75),m=Ge()<.5;for(let d=0;d<l;d++)for(let v=0;v<a;v++){let x=tt(v,d,a-v,l-d),p=(o+d)*e+r+v,f=x<2?.16:x<4?u*1.12:u;m&&x>5&&x<9&&(v+d)%14<2&&(f*=.6),t[p]=f,i[p]=x<2?1:h}if(Ge()<.28&&a>26&&l>26)for(let d=o+9;d<o+l-8;d+=6)for(let v=0;v<3;v++)for(let x=r+9;x<r+a-8;x++)t[(d+v)*e+x]=v?.3:.75};s(0,0,e,e,10);for(let r=0;r<e;r++)for(let o=0;o<e;o++){let a=r*e+o,l=(m,d,v)=>m[v%n*n+d%n],c=l(nc,o*2,r>>4),u=l(Hd,o>>1,r>>1),h=Yt(l(Vd,o,r)-.5);t[a]*=.5+u*.5+c*.35,h<.012&&(t[a]*=.55),i[a]=St(i[a]+(u-.5)*.7,.15,1)}return i0(e,t,i,1.1)})(),Wd=(()=>{let n=new Uint8Array(ct*ct*4);for(let e=0;e<ct*ct;e++)n[e*4]=Hd[e]*255,n[e*4+1]=Vd[e]*255,n[e*4+2]=nc[e]*255,n[e*4+3]=255;return s0(new kr(n,ct,ct))})(),db=(()=>{let e=new Uint8Array(32768),t=new Float32Array(32**3),i=1;for(let r of[4,8,16]){let o=new Float32Array(r**3).map(()=>Ge()),a=(l,c,u)=>o[(u%r*r+c%r)*r+l%r];for(let l=0,c=0;l<32;l++)for(let u=0;u<32;u++)for(let h=0;h<32;h++,c++){let m=h/32*r,d=u/32*r,v=l/32*r,x=rt(m),p=rt(d),f=rt(v),_=A=>A*A*(3-2*A),M=_(m-x),b=_(d-p),P=_(v-f);t[c]+=i*Ct(Ct(Ct(a(x,p,f),a(x+1,p,f),M),Ct(a(x,p+1,f),a(x+1,p+1,f),M),b),Ct(Ct(a(x,p,f+1),a(x+1,p,f+1),M),Ct(a(x,p+1,f+1),a(x+1,p+1,f+1),M),b),P)}i*=.5}for(let r=0;r<e.length;r++)e[r]=t[r]/1.75*255;let s=new Oo(e,32,32,32);return s.format=Xo,s.minFilter=s.magFilter=En,s.wrapS=s.wrapT=s.wrapR=Dr,s.unpackAlignment=1,s.needsUpdate=!0,s})(),cn={mat:{value:1},time:{value:0}};function Mc(n,e,t,i,s=1){let r=new yi({vertexColors:!0,...i});return r.defines={...r.defines,DET:n===Yl?"4.7":"3.1",DK:n===Yl?".8":(.35*s).toFixed(3),TKK:s.toFixed(3)},r.onBeforeCompile=o=>{o.uniforms.uTex={value:n},o.uniforms.uMat=cn.mat,o.uniforms.uTint=n===Yl?hi.rock:{value:new L(1,1,1)},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
        normal=normalize(normal-vM*g*${t.toFixed(2)}*uMat);`)},r.customProgramCacheKey=()=>"surf"+e+"_"+t+"_"+s,r}var Ss=Mc(Gd,.13,1.1,{roughness:.8,metalness:.3},.5),rr=Mc(Gd,.045,2,{roughness:.95,metalness:.35},.8),Xd=Mc(Yl,.03,5,{roughness:1,metalness:0}),In=()=>new fn({vertexColors:!0}),co=class{constructor(){this.parts=[]}add(e,t,i=1){e.index&&(e=e.toNonIndexed()),e.deleteAttribute("uv"),e.computeVertexNormals();let s=new _e(t),r=e.attributes.position.count,o=new Float32Array(r*3);for(let a=0;a<r;a++)o.set([s.r*i,s.g*i,s.b*i],a*3);return e.setAttribute("color",new Ft(o,3)),this.parts.push(e),this}box(e,t,i,s,r,o,a,l,c=0){let u=new _n(s,r,o);return c&&u.rotateZ(c),this.add(u.translate(e,t,i),a,l)}tube(e,t,i,s,r,o,a,l=16,c=!1,u){let h=new Ot(r,s,o,l,1,c);return h.rotateX(_t/2),this.add(h.translate(e,t,i),a,u)}wing(e,t,i){let s=h=>{let[m,d,v,x,p]=h;return[[m,d,v-x/2],[m,d+p/2,v-x*.1],[m,d+p/2,v+x/2],[m,d-p/2,v+x/2],[m,d-p/2,v-x*.1]]},r=s(e),o=s(t),a=[],l=(h,m,d,v)=>a.push(...h,...m,...d,...h,...d,...v),c=t[0]<e[0];for(let h=0;h<5;h++){let m=(h+1)%5;c?l(r[h],r[m],o[m],o[h]):l(r[h],o[h],o[m],r[m])}for(let h=1;h<4;h++)c?a.push(...o[0],...o[h],...o[h+1]):a.push(...o[0],...o[h+1],...o[h]);let u=new pt;return u.setAttribute("position",new ze(a,3)),this.add(u,i)}greeble(e,t,i,s,r,o,a,l=1){for(let c=0;c<e;c++)this.box(Ge(t,i),o+Ge(-.02,.05)*l,Ge(s,r),Ge(.12,.5)*l,Ge(.08,.24)*l,Ge(.12,.55)*l,Ge()<.02?12075802:Ge()<.3?5591627:a);return this}done(){return Fl(this.parts)}};var bi=25;function fb(){let n=new co,e=new co,t=46;for(let i=0;i<t;i++){let s=i/t*_t*2,r=i%6===0,o=(c,u,h,m,d,v=0,x,p=n)=>{let f=new _n(h,u,m);f.translate(c,0,v),f.rotateZ(s+0),p.add(f,d,x)},a=5920336,l=(bi+3)*2*_t/t;if(o(bi+2.6,l*.97,r?6.5:Ge(2.6,3.6),r?9:Ge(4.5,6),r?7038558:a),r){o(bi+5.6,1.8,3.5,4,9183769);for(let c of[-4.7,4.7])o(bi+1.6,1.7,1,.4,16768160,c,6,e),o(bi+4.4,1.2,.8,.4,16768160,c,5,e)}else{for(let c=0;c<11;c++)o(bi+Ge(1.2,4.8),Ge(.25,1.5),Ge(.3,1.3),Ge(4.6,7.4),Ge()<.14?9051924:Ge()<.45?3420717:7827818);i%3===0&&o(bi+4.4,l*.8,.5,5,10101012);for(let c of[-3.4,3.4])i%2&&o(bi+.95,l*.55,.22,.3,10351103,c,3.4,e)}}return[n.done(),e.done()]}var ms=(n,e,t)=>{let i=je(n*127.1+e*311.7+t*74.7)*43758.5453;return i-rt(i)};function pb(n,e,t){let i=rt(n),s=rt(e),r=rt(t),o=u=>u*u*(3-2*u),a=o(n-i),l=o(e-s),c=o(t-r);return Ct(Ct(Ct(ms(i,s,r),ms(i+1,s,r),a),Ct(ms(i,s+1,r),ms(i+1,s+1,r),a),l),Ct(Ct(ms(i,s,r+1),ms(i+1,s,r+1),a),Ct(ms(i,s+1,r+1),ms(i+1,s+1,r+1),a),l),c)}function eo(n,e){let t=new Gr(1,n);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=um(t,1e-4);let i=t.attributes.position,s=new Float32Array(i.count*3),r=new L,o=Ge(.75,1.2),a=Ge(.65,1),l=Ge(.8,1.3),c=Array.from({length:16},()=>[new L(Ge(-1,1),Ge(-1,1),Ge(-1,1)).normalize(),Ge(.7,.98)]);for(let u=0;u<i.count;u++){r.fromBufferAttribute(i,u).normalize();let h=(p,f)=>pb(r.x*p+e+f,r.y*p+e,r.z*p+9),m=1-Yt(h(2.6,5)*2-1),d=.66+h(1.3,0)*.6+m*m*.2;for(let[p,f]of c){let _=r.dot(p);_>.2&&(d=tt(d,Ct(d,f/_,.86)))}let v=1-Yt(h(7,3)*2-1);d+=(v*v-.4)*.1+(h(15,1)-.5)*.07+(h(31,2)-.5)*.03,i.setXYZ(u,r.x*d*o,r.y*d*a,r.z*d*l);let x=St(m*.45+v*.55,.3,1.1);s.set([.4*x,.345*x,.3*x],u*3)}return t.setAttribute("color",new Ft(s,3)),t.computeVertexNormals(),t}var qd="uniform sampler2D uN;vec3 nz(vec2 p){return texture2D(uN,p).rgb;}",Yd=new qt({side:dn,depthWrite:!1,depthTest:!1,uniforms:{uN:{value:Wd},uMat:cn.mat,uSun:{value:Ji},lo:hi.lo,hi:hi.hi,fl:bc},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);}",fragmentShader:qd+`varying vec3 d;uniform float uMat,fl;uniform vec3 uSun,lo,hi;void main(){vec3 v=normalize(d);
    vec2 p=vec2(v.x*.5+v.z*.12,v.y*.5-v.z*.08);vec3 a=nz(p*.55),b=nz(p*1.4+a.xy*.35);
    float up=smoothstep(-.35,.75,v.y+(a.x-.5)*.9);float c=smoothstep(.38,.8,b.x*.6+a.y*.45);
    vec3 deep=mix(vec3(.004,.010,.019),vec3(.012,.011,.015),up);
    vec3 col=deep+c*mix(lo,hi*(1.+fl*.7),up)*(.35+b.y);
    col+=vec3(.5,.3,.16)*pow(max(dot(v,uSun),0.),24.)*1.5;
    gl_FragColor=vec4(mix(vec3(.055,.075,.11),col,uMat),1.);}`}),mo=new Ce(new xt(100,24,16),Yd);mo.frustumCulled=!1;mo.renderOrder=-10;Ht.add(mo);var io=1500,ic=new Wt;Ht.add(ic);var r0=new Ce(new xt(io,72,48),new qt({uniforms:{uN:{value:Wd},uMat:cn.mat,uSun:{value:n0},uTime:cn.time,pl:hi.pl},vertexShader:"varying vec3 p,n,v;void main(){p=normalize(position);n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:qd+`varying vec3 p,n,v;uniform vec3 uSun;uniform float uMat,uTime;uniform vec3 pl;void main(){
    vec2 q=vec2(p.x*.6+p.z*.3+uTime*.0012,p.y);vec3 w=nz(q*vec2(.7,1.6));float y=p.y+(w.x-.5)*.11+(nz(q*vec2(2.,5.)).y-.5)*.035;
    vec3 b=nz(vec2(.13,y*1.35)),f=nz(vec2(.4+q.x*.05,y*4.));
    vec3 c=mix(vec3(.72,.38,.17),vec3(.95,.74,.5),smoothstep(.3,.68,b.x));c=mix(c,vec3(.42,.2,.11),smoothstep(.56,.75,b.y)*.75);c*=.75+f.z*.5;
    float d=dot(n,uSun),l=smoothstep(-.12,.75,d);float rim=pow(1.-max(dot(n,v),0.),3.);
    vec3 w2=nz(q*vec2(3.,8.)+w.xy*.7);float fl=nz(vec2(q.x*4.+w2.x*1.3,y*15.+w2.y*.5)).x,tb=nz(q*vec2(5.,11.)+w.xy*.6).z;c=mix(c,vec3(1.,.86,.66),smoothstep(.55,.8,fl)*.45);c*=.8+w2.z*.42;vec2 sp=(p.xy-vec2(-.34,.16))*vec2(1.,2.1);float st=smoothstep(.13,.03,length(sp+(w2.xy-.5)*.03));c=mix(c,vec3(.62,.2,.09)*(.7+fl*.8),st*.8);c*=.72+tb*.56;vec3 col=pow(c,vec3(1.25))*l*.8+vec3(.9,.5,.28)*rim*l*.45+vec3(.01,.012,.02);col*=pl;
    gl_FragColor=vec4(mix(vec3(.3,.25,.2)*(max(d,0.)*.9+.1),col,uMat),1.);}`})),o0=new qt({transparent:!0,side:Rn,depthWrite:!1,uniforms:{uN:{value:Wd},uMat:cn.mat,uSun:{value:n0},uC:{value:new L}},vertexShader:"varying vec3 p,w;void main(){p=position;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:qd+`varying vec3 p,w;uniform vec3 uSun,uC;uniform float uMat;void main(){float r=length(p.xy)/${io}.;
    float a=nz(vec2(r*.9,.2)).x*.6+nz(vec2(r*5.,.7)).z*.6;a=smoothstep(.36,.78,a);a*=smoothstep(1.3,1.36,r)*smoothstep(2.6,2.45,r)*(1.-smoothstep(.02,.0,abs(r-2.05)-.03)*.9);
    vec3 o=w-uC;float t=dot(o,uSun);float s=length(o-uSun*t);float sh=t<0.?smoothstep(${io*.97}.,${io*1.03}.,s):1.;
    gl_FragColor=vec4(mix(vec3(.5,.37,.27),vec3(.95,.78,.6),nz(vec2(r*3.,.4)).y)*(.05+sh*.85),a*.85*uMat);}`.replace(/(\d+\.\d+)\.,/g,"$1,")}),Zd=new Ce(new Wr(io*1.3,io*2.6,128,1),o0);Zd.rotation.set(-1.22,.38,0);ic.add(r0,Zd);{let e=new Float32Array(4500),t=new Float32Array(1500),i=new L;for(let o=0;o<1500;o++)i.set(Ge(-1,1),Ge(-1,1),Ge(-1,1)).normalize().toArray(e,o*3),t[o]=Ge()**7;let s=new pt;s.setAttribute("position",new Ft(e,3)),s.setAttribute("s",new Ft(t,1));let r=new Hr(s,new qt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Xn,uniforms:{px:cn.px={value:1}},vertexShader:"attribute float s;uniform float px;varying float b;void main(){b=.35+s*3.;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position*100.,1.);gl_PointSize=(1.6+s*5.)*px;}",fragmentShader:"varying float b;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.8,.9,1.)*b*pow(max(1.-r,0.),1.5),1.);}"}));r.frustumCulled=!1,r.renderOrder=-9,Ht.add(r)}{let n=new ds,e=new Ce(mo.geometry,Yd);n.add(e);let t=(s,r,o,a)=>{let l=new Ce(new xt(a,12,8),new fn({color:new _e(r).multiplyScalar(o)}));l.position.copy(s).multiplyScalar(60),n.add(l)};t(Ji,16766626,14,9),t(new L(.4,.3,-.8),13208149,.9,26),t(new L(.5,-.8,.1),2908060,.9,26);let i=new zs(wn);Ht.environment=i.fromScene(n,.02).texture,Ht.environmentIntensity=.3}var Jn=new Yr(16768959,7.4);Ht.add(Jn,Jn.target);var a0=new Yr(7312312,1.25);a0.position.set(-.7,.15,.7);Ht.add(a0);var ua=en?1024:2048,gd=105;wn.shadowMap.enabled=sr;wn.shadowMap.type=Fh;if(sr){let n=Jn.shadow.camera;Jn.castShadow=!0,Jn.shadow.mapSize.set(ua,ua),n.left=n.bottom=-gd,n.right=n.top=gd,n.near=1,n.far=620,Jn.shadow.normalBias=.35,Jn.shadow.bias=-6e-4,Jn.shadow.radius=2.5}var sc=new L,xd=new L,$s=new L;sc.crossVectors(new L(0,1,0),Ji).normalize();xd.crossVectors(Ji,sc);function mb(n,e,t){let i=gd*2/ua;$s.set(n,e,t);let s=Math.round($s.dot(sc)/i)*i,r=Math.round($s.dot(xd)/i)*i,o=$s.dot(Ji);Jn.target.position.set(0,0,0).addScaledVector(sc,s).addScaledVector(xd,r).addScaledVector(Ji,o),Jn.position.copy(Jn.target.position).addScaledVector(Ji,320)}var l0=new Go(8021592,1321538,.2);Ht.add(l0);var rc=new Vs(16751178,0,160,1.6);Ht.add(rc);var[gb,xb]=gm(),[vb,_b]=xm(),[yb,bb]=fb(),Kr={},Rt=new Wt,xa=new Ce(new pt,In()),Ei=new Ce(xa.geometry,Ss),oc=new yi({color:10470618,transparent:!0,opacity:.3,roughness:.04,metalness:.75,envMapIntensity:5,depthWrite:!1}),$d=new Ce(xa.geometry,oc);$d.renderOrder=3;Rt.add(Ei,xa,$d);Rt.rotation.order="YXZ";Ht.add(Rt);var Sc=new Vs(16747066,12,40,1.8);Sc.position.set(0,.8,5.2);Rt.add(Sc);var Mb=(n,e)=>new qt({transparent:!0,depthWrite:!1,blending:Xn,side:Rn,uniforms:{uTime:cn.time,k:{value:1},a:{value:new _e(n)},b:{value:new _e(e)}},vertexShader:"varying float t;varying vec3 n,v;void main(){t=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float t;varying vec3 n,v;uniform float uTime,k;uniform vec3 a,b;void main(){float e=clamp(1.-t,0.,1.),f=clamp(abs(dot(normalize(n),normalize(v))),0.,1.);float w=pow(e,2.2)*pow(f,1.6)*(.85+.15*sin(uTime*70.+t*22.));gl_FragColor=vec4(mix(b,a,e*e*e)*w*k,1.);}"}),Sb=new Ot(.12,.74,1,18,8,!0).translate(0,.5,0).rotateX(_t/2),ac=Mb(new _e(6,3.1,1.3),new _e(3,.8,.2)),c0=[0,1,2,3].map(()=>{let n=new Ce(Sb,ac);return Rt.add(n),n}),Zl=kt[0];function vd(n,e=V.paint[n.id]||0){let t=aa[e]||aa[0],i=Object.fromEntries(["hp","dmg","cool","en","mag"].map(r=>[r,_c&&g.daily?0:pd(ga(n)[r])])),s=n.id+e+Object.values(i).join("");if(!Kr[s]){let r=Object.keys(Kr);if(r.length>14){let o=Kr[r[0]];o.hull!==Ei.geometry&&(o.hull.dispose(),o.glow.dispose(),o.glass.dispose()),delete Kr[r[0]]}Kr[s]=mm(e?{...n,W:t[1],O:t[2]}:n,i)}return Kr[s]}function Jd(n){let e=vd(n);Zl={...n,guns:e.guns,engs:e.eng},Ei.geometry=e.hull,xa.geometry=e.glow,$d.geometry=e.glass,c0.forEach((t,i)=>{let s=e.eng[i];t.visible=!!s,s&&(t.position.set(s[0],s[1],s[2]-.25),t.r=s[3]/.92)}),ac.uniforms.a.value.setRGB(...n.glow),ac.uniforms.b.value.setRGB(n.glow[0]*.5,n.glow[1]*.3,n.glow[2]*.3),Sc.color.setRGB(...n.glow.map(t=>t/6.5))}Jd(di());var Ec=Array.from({length:7},()=>{let n=new Wt,e=new Ce(bb,In());return n.add(new Ce(yb,rr),e),n.l=e,Ht.add(n),n}),Kn=Array.from({length:7},()=>{let n=new Wt;return n.add(new Ce(gb,Ss),new Ce(xb,In()),new Ce(vb,Ss),new Ce(_b,In())),n.scale.setScalar(1.5),n.rotation.order="YXZ",n.visible=!1,Ht.add(n),{m:n,on:!1}}),or=[["\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442","\u0431\u044C\u0451\u0442 \u0437\u0430\u043B\u043F\u0430\u043C\u0438: \u043D\u0435 \u0441\u0442\u043E\u0439 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435",vm],["\u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C","\u0432\u044B\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438",_m],["\u0421\u0442\u0440\u0430\u0436","\u0441\u0442\u0440\u0435\u043B\u044F\u0439, \u043A\u043E\u0433\u0434\u0430 \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E",ym]].map(([n,e,t])=>{let[i,s]=t(),r=new Wt,o=new Wt;return o.add(new Ce(i,rr),new Ce(s,In())),r.add(o),r.visible=!1,r.rotation.order="YXZ",Ht.add(r),{name:n,tip:e,m:r,sp:o}}),$l=new Ce(new Gr(6,3),new fn);or[2].m.add($l);var Yi=or[0].m,Mn=(n,e,t)=>{let i=new xl(n,e,t);return i.frustumCulled=!1,i.instanceMatrix.setUsage(Gh),Ht.add(i),i},u0=1500,we=new Jt,Kd=[[eo(en?20:32,3),16,1],[eo(en?20:32,41),16,1],[eo(en?7:11,77),90,0],[eo(en?7:10,15),90,0]].map(([n,e,t])=>({big:t,m:Mn(n,Xd,e),r:Array.from({length:e},()=>({}))})),Eb=Mm(),wb={big:1,wreck:1,m:Mn(Eb,rr,34),r:Array.from({length:34},()=>({}))};Kd.push(wb);var Tb=43,jd=52,[Ab,Rb]=Sm(Tb,jd),Am=Mn(Ab,rr,8),Rm=Mn(Rb,In(),8),[Cb,Pb]=Em(),Cm=Mn(Cb,rr,30),Pm=Mn(Pb,In(),30),lc=Mn(eo(en?18:30,61),Xd,12),Es=Array.from({length:3},()=>({on:!1,beams:[],rocks:[]})),Ib=(()=>{let n=new co;return n.box(0,0,0,1,.22,.7,5591628).box(.3,.16,.1,.4,.2,.5,3815477,1,.5).box(-.3,-.1,-.2,.5,.12,.9,8007452,1,-.4),n.done()})(),Qd=en?90:220,ed=Mn(Ib,Ss,Qd),wc=Array.from({length:Qd},()=>({life:0,p:new L,v:new L,r:[0,0,0],w:[0,0,0],s:1})),Im=0,td=Mn((()=>{let n=new co;return n.tube(0,0,0,.16,.16,1.7,14209732,10).tube(0,0,-1,.02,.16,.4,12728854,10).box(0,0,.7,.9,.05,.4,5591628).box(0,0,.7,.05,.9,.4,5591628),n.done()})(),Ss,24),_d=new qt({transparent:!0,depthWrite:!1,blending:Xn,side:Rn,vertexShader:"attribute float dummy;varying vec2 u;varying vec3 c;void main(){u=uv*2.-1.;c=instanceColor;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;varying vec3 c;void main(){float r=length(u);float a=smoothstep(.62,.95,r)*(1.-smoothstep(.95,1.,r));gl_FragColor=vec4(c*a,1.);}"});_d.vertexShader=_d.vertexShader.replace("attribute float dummy;","");var jr=Mn(new Or(2,2),_d,14),ef=Array.from({length:14},()=>({t:9,p:new L,s:1,c:new _e}));jr.setColorAt(0,new _e(0,0,0));var Lm=0,Dm=bm(),tf=[0,1].map(()=>{let n=new Wt;return n.add(new Ce(Dm[0],rr),new Ce(Dm[1],In())),Ht.add(n),{m:n,s:-1e9}}),bs=new Wt,na=[],vs=Mn(new _n(1,1,1),new fn,26),Lb=Array.from({length:26},(n,e)=>({t:e*.13,d:.5,a:new L,b:new L,red:0}));Ht.remove(vs);bs.add(vs);Ht.add(bs);vs.setColorAt(0,new _e(1,1,1));for(let n=0;n<2;n++){let[e,t]=Kh(n);for(let i=0;i<4;i++){let s=new Wt,r=[[-900,230,0],[-640,420,-500],[-1250,60,-300],[-820,-160,300]][i];s.add(new Ce(e,rr),new Ce(t,In())),s.position.set(n?-r[0]*1.05+60:r[0],r[1]+(n?60:0),r[2]),s.scale.setScalar([190,120,150,110][i]),s.rotation.set(Ge(-.15,.15),(n?1:-1)*(_t/2-.5)+Ge(-.3,.3),Ge(-.15,.15)),bs.add(s),na.push({m:s,side:n})}}var h0={shield:["\u0429\u0438\u0442","#59b4ff","\u043F\u0440\u0438\u043C\u0435\u0442 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440",20],triple:["\u0422\u0440\u043E\u0439\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B","#ff9a3c","\u0438 \u043F\u0443\u0448\u043A\u0438 \u043D\u0435 \u0433\u0440\u0435\u044E\u0442\u0441\u044F",9],slow:["\u0417\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435","#c58cff","\u0432\u0440\u0435\u043C\u044F \u0442\u0435\u0447\u0451\u0442 \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435",6]},Um=Object.fromEntries(Object.entries(h0).map(([n,[,e]])=>{let t=new Wt,i=new _e(e),s=new Ce(new Gr(1.1,0),new fn({color:i.clone().multiplyScalar(1.9)})),r=new Ce(new _i(2.5,.16,6,28),new fn({color:i.clone().multiplyScalar(1.2)})),o=r.clone();return o.rotation.x=_t/2,t.add(s,r,o),[n,t]})),Tc=Array.from({length:6},()=>{let n=new Wt,e={};for(let t in Um)e[t]=Um[t].clone(),n.add(e[t]);return n.visible=!1,Ht.add(n),{m:n,o:e,on:!1}}),cc=new qt({transparent:!0,depthWrite:!1,blending:Xn,side:Rn,uniforms:{c:{value:new _e},k:{value:0}},vertexShader:"varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 n,v;uniform vec3 c;uniform float k;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*pow(f,5.)*.55*k,1.);}"}),ha=new Ce(new xt(1,32,20),cc);ha.scale.set(7.6,2.9,5.6);ha.visible=!1;Rt.add(ha);var Zi=new Ce(new xt(1,40,24),cc.clone());Zi.visible=!1;Ht.add(Zi);Zi.material.uniforms.c.value.setRGB(3,.8,1.4);var ia=Mn(new _n(1,1,1),new fn({color:new _e(9,7,14)}),40);ia.visible=!1;var d0=60,Qr=Mn(eo(en?9:14,120),Xd,d0),kn=Array.from({length:d0},()=>({s:-1e9,hp:0,on:!1,rx:0,ry:0})),f0=70,sa=Mn(new Cl(1,0).scale(.8,1.35,.8),new yi({color:3528703,emissive:1619199,emissiveIntensity:2.2,roughness:.15,metalness:.1,flatShading:!0}),f0),va=Array.from({length:f0},()=>({on:!1,s:0,x:0,y:0})),p0=new _n(.32,.32,9),nf=120,nd=Mn(p0,new fn({color:new _e(1.6,6,8)}),nf),Nm=Mn(p0,new fn({color:new _e(9,1.1,.5)}),nf),m0=()=>Array.from({length:nf},()=>({on:!1,p:new L,v:new L,life:0})),so=m0(),_a=m0(),uc=5e3,g0=new pt,_s={};for(let[n,e]of[["position",3],["vel",3],["inf",4],["col",3]])_s[n]=new Ft(new Float32Array(uc*e),e).setUsage(Gh),g0.setAttribute(n,_s[n]);_s.inf.array.fill(-99);var sf=new Hr(g0,new qt({transparent:!0,depthWrite:!1,blending:Xn,uniforms:{uTime:cn.time,h:cn.h={value:800}},vertexShader:`attribute vec3 vel,col;attribute vec4 inf;uniform float uTime,h;varying vec3 c;void main(){float t=uTime-inf.x,l=t/inf.y;
    if(l<0.||l>1.){gl_Position=vec4(9.);gl_PointSize=0.;return;}
    vec3 p=position+vel*(1.-exp(-inf.w*t))/inf.w;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;
    gl_PointSize=min(inf.z*(1.-l*.6)*h/max(-m.z,1.),h*.25);c=col*(1.-l)*(1.-l);}`,fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*pow(max(1.-r,0.),2.),1.);}"}));sf.frustumCulled=!1;Ht.add(sf);var qs=0,ra=-1,Jl=0;function ys(n,e,t,i,s,r,o,a,l,c,u,h){Zn.part&&(ra<0&&(ra=qs),_s.position.setXYZ(qs,n,e,t),_s.vel.setXYZ(qs,i,s,r),_s.inf.setXYZW(qs,cn.time.value,o,a,l),_s.col.setXYZ(qs,c,u,h),qs=(qs+1)%uc,Jl++)}function Db(){if(Jl){for(let n of Object.values(_s)){n.clearUpdateRanges();let e=n.itemSize,t=tt(Jl,uc);ra+t<=uc&&n.addUpdateRange(ra*e,t*e),n.needsUpdate=!0}ra=-1,Jl=0}}var ci=new L;function uo(n,e,t,i){let s=rt(50+e*16);for(let r=0;r<s;r++){ci.set(Z(-1,1),Z(-1,1),Z(-1,1)).normalize().multiplyScalar(Z(6,26)*(1+e*.16));let o=Z(1,5);ys(n.x,n.y,n.z,ci.x,ci.y,ci.z+t,Z(.4,1.5),Z(.5,1.6)*(1+e*.1),1.3,o*1.3,o*.55,o*.16)}for(let r=0;r<12;r++)ys(n.x,n.y,n.z,Z(-8,8),Z(-8,8),Z(-8,8)+t,Z(.25,.6),5+e*2.2,2,1.6,.7,.22);if(rc.position.copy(n),rc.intensity=900+e*350,Ub(n,5+e*5,3,1.3,.5),i)for(let r=0;r<(en?6:12)+e*(en?1:2);r++){let o=wc[Im=(Im+1)%Qd];ci.set(Z(-1,1),Z(-1,1),Z(-1,1)).normalize(),o.p.copy(n).addScaledVector(ci,1+e*.4),o.v.copy(ci).multiplyScalar(Z(8,34)*(1+e*.08)),o.v.z+=t*Z(.85,1.05),o.life=o.max=Z(1,2.4),o.s=Z(.35,1.2)*(1+e*.12),o.r=[Z(6),Z(6),Z(6)],o.w=[Z(-9,9),Z(-9,9),Z(-9,9)],o.hot=r%3===0}}var Ub=(n,e,t,i,s)=>{let r=ef[Lm=(Lm+1)%14];r.t=0,r.p.copy(n),r.s=e,r.c.setRGB(t,i,s)},$n=(n,e,t=10,i=1.4,s=3.4,r=4)=>{for(let o=0;o<t;o++)ys(n.x,n.y,n.z,Z(-22,22),Z(-22,22),Z(-14,26)+e,Z(.15,.5),Z(.4,1.1),2,i,s,r)},Ki=220,hc=new qt({transparent:!0,depthWrite:!1,blending:Xn,uniforms:{cp:{value:new L},st:{value:1},al:{value:1}},vertexShader:`attribute float e;uniform vec3 cp;uniform float st;varying float a;void main(){vec3 p=mod(position-cp,${Ki}.)-${Ki/2}.;p.z+=e*st;vec4 m=vec4(mat3(viewMatrix)*p,1.);a=(1.-e*.9)*smoothstep(${Ki/2}.,40.,length(p))*smoothstep(4.,14.,length(p.xy));gl_Position=projectionMatrix*m;}`,fragmentShader:"varying float a;uniform float al;void main(){gl_FragColor=vec4(vec3(.8,.9,1.)*a*al,1.);}"});{let e=[],t=[];for(let r=0;r<700;r++){let o=[Z(Ki),Z(Ki),Z(Ki)];e.push(...o,...o),t.push(0,1)}let i=new pt;i.setAttribute("position",new ze(e,3)),i.setAttribute("e",new ze(t,1));let s=new yl(i,hc);s.frustumCulled=!1,Ht.add(s),Ht.dust=s}var Zn={mat:1,fog:1,bloom:1,part:1,blur:1},Nb=new Br(-1,1,1,-1,0,1),x0=new pt;x0.setAttribute("position",new ze([-1,-1,0,3,-1,0,-1,3,0],3));var rf=new Ce(x0),v0=new ds;rf.frustumCulled=!1;v0.add(rf);var ar=(n,e,t)=>new qt({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;"+n,...t}),Ys=(n,e)=>{rf.material=n,wn.setRenderTarget(e),wn.render(v0,Nb)},Ze=n=>({value:n}),yd=()=>Ze(new it),Mi,oa,to,dc,fc,Si=[],ro=ar(`precision highp sampler3D;uniform sampler2D dT;uniform sampler3D n3;uniform mat4 iv;uniform vec3 ro,sun,flo,fhi;uniform float k,fr,fl;
  float dn(vec3 p){float a=texture(n3,p*.004).r,b=texture(n3,p*.012+.3).r;return smoothstep(.45,.8,a*.7+b*.38);}
  void main(){float d=texture2D(dT,u).r;vec4 h=iv*vec4(u*2.-1.,d*2.-1.,1.);vec3 v=h.xyz/h.w;float L=min(length(v),1000.);v=normalize(v);
    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.137));
    float T=1.,ph=pow(max(dot(v,sun),0.),3.);vec3 S=vec3(0.);float up=smoothstep(-.35,.5,v.y);
    vec3 far=mix(flo,fhi,up)*(1.+fl*.5)+vec3(.35,.2,.1)*ph;
    for(int i=0;i<STEPS;i++){float a=(float(i)+j)/float(STEPS),t=a*a*L,dt=2.*a*L/float(STEPS);vec3 p=ro+v*t;float q=dn(p);
      float s=(q*.0046+.0008*smoothstep(80.,700.,t))*smoothstep(10.,80.,t)*k;float lit=clamp(.55+(q-dn(p+sun*26.))*1.1,.25,1.3);
      float e=exp(-s*dt);S+=T*(1.-e)*far*(.08+lit*.95);T*=e;}
    gl_FragColor=vec4(S,T);}`,{dT:Ze(null),n3:Ze(db),iv:yd(),ro:Ze(new L),sun:Ze(Ji),k:Ze(1),fr:Ze(0),flo:hi.flo,fhi:hi.fhi,fl:bc},{defines:{STEPS:12}}),Fm=ar(`uniform sampler2D dT;uniform vec2 px,ts;uniform float fr,near,far;
  float lin(float d){return near*far/(far-d*(far-near));}vec3 vp(vec2 q){float z=lin(texture2D(dT,q).r);return vec3((q*2.-1.)*ts*z,z);}
  void main(){vec3 p=vp(u);if(p.z>240.){gl_FragColor=vec4(1.);return;}
    vec3 a=vp(u+vec2(px.x,0.))-p,b=p-vp(u-vec2(px.x,0.)),c=vp(u+vec2(0.,px.y))-p,d=p-vp(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));if(n.z>0.)n=-n;
    float R=clamp(p.z*.05,.6,4.5),rs=min(R/p.z/ts.y*.5,.12),o=0.,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.113))*6.283;
    for(int i=0;i<AS;i++){float f=(float(i)+.5)/float(AS),t=j+float(i)*2.39996;vec3 v=vp(u+vec2(cos(t)*ts.y/ts.x,sin(t))*f*rs)-p;float l=length(v);o+=max(dot(v,n)/max(l,1e-3)-.12,0.)*(1.-smoothstep(R*.3,R*1.5,l));}
    float A=pow(clamp(1.-o/float(AS)*2.3,0.,1.),1.5);gl_FragColor=vec4(vec3(mix(A,1.,smoothstep(110.,240.,p.z))),1.);}`,{dT:Ze(null),px:Ze(new fe),ts:Ze(new fe),fr:Ze(0),near:Ze(.5),far:Ze(9e3)},{defines:{AS:en?7:14}}),Om=ar(`uniform sampler2D s,dT;uniform vec2 c;uniform float fr;void main(){vec2 d=(c-u)*.8/float(24);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.211)),a=0.,w=1.;vec2 p=u+d*j;
  for(int i=0;i<24;i++){vec2 q=clamp(p,.001,.999);a+=step(.9985,texture2D(dT,q).r)*w*min(dot(texture2D(s,q).rgb,vec3(.4)),1.2);w*=.955;p+=d;}gl_FragColor=vec4(vec3(a/24.),1.);}`,{s:Ze(null),dT:Ze(null),c:Ze(new fe),fr:Ze(0)}),gs=ar(`uniform sampler2D s,f,ao,ry;uniform vec3 rc;uniform float hq;uniform vec2 px;uniform float k;void main(){vec4 a=vec4(0.);
  for(int i=0;i<4;i++)a+=texture2D(f,u+px*(vec2(i&1,i>>1)*2.-1.)*.75)*.25;a=mix(vec4(0.,0.,0.,1.),a,step(.001,k));
  vec3 c0=texture2D(s,u).rgb;if(hq>0.){float o=0.;for(int i=0;i<4;i++)o+=texture2D(ao,u+px*(vec2(i&1,i>>1)-.5)*1.1).r*.25;c0*=mix(o,1.,smoothstep(.9,2.5,max(c0.r,max(c0.g,c0.b))));float y=0.;for(int i=0;i<9;i++)y+=texture2D(ry,u+px*2.6*(vec2(i%3,i/3)-1.)).r;a.rgb+=rc*y/9.;}
  gl_FragColor=vec4(min(c0*a.a+a.rgb,vec3(24.)),1.);}`,{ao:Ze(null),ry:Ze(null),rc:Ze(new L),hq:Ze(sr?1:0),s:Ze(null),f:Ze(null),px:Ze(new fe),k:Ze(1)}),kl=ar(`uniform sampler2D s;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(s,u).rgb*.25;
  for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=texture2D(s,u+o*px).rgb*.125+texture2D(s,u+(i<2?vec2(o.x,0.):vec2(0.,o.x))*px*2.).rgb*.0625;}
  if(th>0.){float l=max(c.r,max(c.g,c.b));c*=max(l-th,0.)/max(l,1e-4);c/=1.+l*.08;}gl_FragColor=vec4(c,1.);}`,{s:Ze(null),px:Ze(new fe),th:Ze(0)}),id=ar(`uniform sampler2D s;uniform vec2 px;void main(){vec3 c=texture2D(s,u).rgb*.25;
  for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=texture2D(s,u+o*px).rgb*.0625+texture2D(s,u+(i<2?vec2(o.x,0.):vec2(0.,o.x))*px).rgb*.125;}gl_FragColor=vec4(c*.85,1.);}`,{s:Ze(null),px:Ze(new fe)},{blending:Xn,transparent:!0}),Hl=ar(`uniform sampler2D s,b,dT;uniform mat4 iv,pv;uniform float bl,mb,gr,near,far,fr,asp,hurt;
  float lin(float d){return near*far/(far-d*(far-near));}
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){float d=texture2D(dT,u).r;vec3 c=texture2D(s,u).rgb;
    if(mb>0.&&lin(d)>27.){vec4 h=iv*vec4(u*2.-1.,d*2.-1.,1.);h/=h.w;vec4 q=pv*vec4(h.xyz,1.);vec2 vel=(u-(q.xy/q.w*.5+.5))*mb;float l=length(vel);vel*=min(l,.055)/max(l,1e-5);
      float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.17))-.5,w=1.;
      for(int i=0;i<TAPS;i++){vec2 x=u+vel*((float(i)+.5+j)/float(TAPS)-.5);float o=step(26.,lin(texture2D(dT,x).r));c+=texture2D(s,x).rgb*o;w+=o;}c/=w;}
    c+=texture2D(b,u).rgb*bl;vec2 e=(u-.5)*vec2(min(asp,1.4),1.);float vg=1.-dot(e,e)*1.25;
    vec3 g=c*vg*1.42;float l=dot(g,vec3(.2126,.7152,.0722));g=mix(vec3(l),g,1.);g*=mix(vec3(.86,1.,1.13),vec3(1.07,1.,.92),smoothstep(.02,.5,l));
    c=mix(c*.9,g,gr);c=aces(c);c=pow(c,vec3(1./2.2));c=mix(c,smoothstep(0.,1.,c),.5*gr);
    c+=(fract(52.98*fract(dot(gl_FragCoord.xy+fr*7.,vec2(.0671,.00584))))-.5)*.018;gl_FragColor=vec4(c,1.);}`,{s:Ze(null),b:Ze(null),dT:Ze(null),iv:yd(),pv:yd(),bl:Ze(1),mb:Ze(1),gr:Ze(1),near:Ze(.5),far:Ze(9e3),fr:Ze(0),asp:Ze(1),hurt:Ze(0)},{defines:{TAPS:8}}),Wi=1,Gi=1,li=1;function da(){let n=innerWidth,e=innerHeight;if(!n||!e)return;let t={low:.6,mid:.85,high:1.4,auto:en?1:1.2}[Ke.q]||1,i=Ye(n,e),s=tt(devicePixelRatio||1,2,1*t*(i<1e3?1.9:1))*(Ke.q==="auto"?Wi:1);wn.setPixelRatio(s),wn.setSize(n,e,!1),Gi=Ye(2,rt(n*s)),li=Ye(2,rt(e*s));for(let l of[Mi,oa,to,dc,fc,...Si])l&&(l.depthTexture&&l.depthTexture.dispose(),l.dispose());let r={type:Gs,depthBuffer:!1,minFilter:En,magFilter:En};Mi=new vn(Gi,li,{...r,depthBuffer:!0,samples:Ke.q==="low"?0:Ke.q==="high"||!en?4:2}),Mi.depthTexture=new zr(Gi,li,zi),oa=new vn(Gi,li,r);let o=en&&Ke.q!=="high"?3:2;to=new vn(Ye(1,Gi/o|0),Ye(1,li/o|0),r),sr&&(dc=new vn(Ye(1,Gi>>1),Ye(1,li>>1),r),fc=new vn(Ye(1,Gi>>2),Ye(1,li>>2),r)),Si=[];for(let l=1;l<=6;l++)Si.push(new vn(Ye(1,Gi>>l),Ye(1,li>>l),r));Pe.aspect=n/e,cn.px.value=Ye(1,li/900),cn.h.value=li*.9;let a=Ke.q==="low"?8:en?14:Ke.q==="high"?28:20;ro.defines.STEPS!==a&&(ro.defines.STEPS=a,ro.needsUpdate=!0)}addEventListener("resize",da);var Jo=new L,sd=new it,rd=new it,Bm=new it,zm=new it,od=new it,bd=1,Ko=0,ho=!0;function Fb(n){let e=g.mode==="hangar"&&ce.scene,t=e?ce.scene:Ht;Ko++,Db(),Pe.updateMatrixWorld(),mo.position.copy(Pe.position),hc.uniforms.cp.value.set(Pe.position.x%Ki,Pe.position.y%Ki,Pe.position.z%Ki),sf.visible=Ht.dust.visible=Zn.part>0,cn.mat.value=Zn.mat,wn.setRenderTarget(Mi),wn.clear(),wn.render(t,Pe),Bm.extractRotation(Pe.matrixWorld);let i=Bm.clone().transpose();od.multiplyMatrices(Pe.projectionMatrix,i).invert(),ho&&(Jo.copy(Pe.position),sd.copy(i),rd.copy(Pe.projectionMatrix),ho=!1),zm.makeTranslation(Pe.position.x-Jo.x,Pe.position.y-Jo.y,Pe.position.z-Jo.z),Hl.uniforms.pv.value.multiplyMatrices(rd,sd).multiply(zm),Hl.uniforms.iv.value.copy(od),ro.uniforms.iv.value.copy(od);let s=ro.uniforms;if(s.ro.value.set(Pe.position.x%250,Pe.position.y%250,Pe.position.z%250),s.dT.value=Mi.depthTexture,s.k.value=e?0:Zn.fog*bd,s.fr.value=Ko%64,Zn.fog>.001&&!e&&Ys(ro,to),sr){let o=Fm.uniforms,a=Math.tan(Pe.fov*_t/360);o.dT.value=Mi.depthTexture,o.px.value.set(1/Gi,1/li),o.ts.value.set(a*Pe.aspect,a),o.fr.value=Ko%64,Ys(Fm,dc);let l=Om.uniforms;$s.copy(Ji).multiplyScalar(4e3).add(Pe.position).project(Pe),l.c.value.set(St($s.x*.5+.5,-.2,1.2),St($s.y*.5+.5,-.2,1.25)),l.s.value=Mi.texture,l.dT.value=Mi.depthTexture,l.fr.value=Ko%64,Ys(Om,fc),gs.uniforms.ao.value=dc.texture,gs.uniforms.ry.value=fc.texture,gs.uniforms.rc.value.copy(hi.sun.value).multiplyScalar(e?0:.32)}if(gs.uniforms.s.value=Mi.texture,gs.uniforms.f.value=to.texture,gs.uniforms.k.value=e?0:Zn.fog,gs.uniforms.px.value.set(1/to.width,1/to.height),Ys(gs,oa),Zn.bloom>.001){let o=oa;Si.forEach((a,l)=>{kl.uniforms.s.value=o.texture,kl.uniforms.px.value.set(1/o.width,1/o.height),kl.uniforms.th.value=l?0:1.15,Ys(kl,a),o=a});for(let a=Si.length-1;a>0;a--)id.uniforms.s.value=Si[a].texture,id.uniforms.px.value.set(1/Si[a].width,1/Si[a].height),Ys(id,Si[a-1])}let r=Hl.uniforms;r.s.value=oa.texture,r.b.value=Si[0].texture,r.dT.value=Mi.depthTexture,r.bl.value=Zn.bloom*.2,r.mb.value=e?0:Zn.blur*St(.011/Ye(n,.004),.2,1.3)*(g.boosting?1.7:1),r.gr.value=Zn.blur,r.fr.value=Ko%64,r.asp.value=Pe.aspect,Ys(Hl,null),Jo.copy(Pe.position),sd.copy(i),rd.copy(Pe.projectionMatrix)}var gt,jo,er,pc,ji,xs,km,oo={},Zs={},_0=()=>{Ke.sound=Ke.vs>0,Ke.music=Ke.vm>0,er&&(er.gain.value=1.1*(Ke.vs/100)**1.6,pc.gain.value=1.3*(Ke.vm/100)**1.6)};function lr(){if(gt){gt.resume();return}try{gt=new(window.AudioContext||window.webkitAudioContext);let n=gt.createDynamicsCompressor();if(n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,jo=gt.createGain(),jo.gain.value=.95,jo.connect(n).connect(gt.destination),er=gt.createGain(),pc=gt.createGain(),_0(),er.connect(jo),pc.connect(jo),!km){km=1;let e=(t,i)=>{let s=document.createElement("script");s.src=t,s.onload=i,document.head.append(s)};e("sound.js",()=>e("music.js",Ob))}}catch{gt=null}}async function Ob(){let n=async i=>{let s=atob(SND.d[i]),r=new Uint8Array(s.length);for(let o=0;o<s.length;o++)r[o]=s.charCodeAt(o);delete SND.d[i],oo[i]=await gt.decodeAudioData(r.buffer)},e=Object.keys(SND.d).filter(i=>!SND.loop[i]);await Promise.all(e.map(n)),xs=gt.createBufferSource(),xs.buffer=oo.eng,xs.loop=!0,xs.loopStart=.1,xs.loopEnd=4.1,ji=gt.createGain(),ji.gain.value=0,xs.connect(ji).connect(er),xs.start();let t=(i,s)=>{let r=gt.createBufferSource(),o=gt.createGain();r.buffer=oo[i],r.loop=!0,r.loopStart=.4,r.loopEnd=.4+SND.loop[i],o.gain.value=0,r.connect(o).connect(pc),r.start(s,.4),Zs[i]=o};await n("menu"),t("menu",gt.currentTime+.05),await Promise.all(["calm","war"].map(n));{let i=gt.currentTime+.1;t("calm",i),t("war",i)}await n("boss"),t("boss",gt.currentTime+.05)}var Hm={};function Qe(n,e=1,t=1,i=0){if(!gt||!Ke.sound||!oo[n]||n!=="ui"&&n!=="buy"&&!(n==="ring"&&g.mode!=="play")&&!["play","dead","hangar"].includes(g.mode))return;let s=gt.currentTime;if(s-(Hm[n]||0)<.03)return;Hm[n]=s;let r=gt.createBufferSource(),o=gt.createGain();if(r.buffer=oo[n],r.playbackRate.value=t*(g.slow>0&&g.mode==="play"?.75:1),o.gain.value=e,r.connect(o),i&&gt.createStereoPanner){let a=gt.createStereoPanner();a.pan.value=St(i,-1,1),o.connect(a).connect(er)}else o.connect(er);r.start()}var of=(n,e)=>{let t=n.x-Rt.position.x;return[e,.9+At()*.22,St(t/45,-.8,.8)]};function Ac(){if(!Zs.menu)return;let n=g.mode==="play"||g.mode==="dead",e=!!g.boss,t=Kn.some(s=>s.on&&s.s<g.s+400)||kn.some(s=>s.on&&s.k&&s.s<g.s+250)||mc(g.s,20),i={menu:g.mode==="menu"||g.mode==="hangar"?.9:0,calm:n&&!e?.85:g.mode==="over"||g.mode==="pause"?.4:0,war:n&&!e?t?.9:g.sector>1?.3:.12:0,boss:n&&e?.95:0};for(let s in Zs)Zs[s].w!==i[s]&&(Zs[s].w=i[s],Zs[s].gain.setTargetAtTime(i[s],gt.currentTime,i[s]>.5?.5:1.1))}var Zt=n=>60*je(n*.0021)+30*je(n*.0047+1),rn=n=>35*je(n*.0026+2),g={mode:"menu",s:0,ox:0,oy:0,vx:0,vy:0,v:75,hp:100,en:100,score:0,combo:0,sector:1,passed:0,boosting:!1,inv:0,cd:0,shake:0,lockT:0,target:null,spawnT:3,nextGate:0,boss:null,side:1,hurt:0,kills:0,daily:""};_c=!0;var fo=8,Js=38,Lt={};function Bb(){let n=di(),e=g.daily?{hp:0,dmg:0,cool:0,en:0,mag:0}:ga(n);Lt={hp:n.hp+e.hp*15,dmg:n.dmg*(1+e.dmg*.2),turn:n.turn,v:n.v,tank:60*n.en*(1+e.en*.15),en:n.en,heat:7*n.heat*(1-e.cool*.08),mag:3.6+e.mag*2.6}}var Xi=(n,e=new L)=>e.set(Zt(n.s)+n.x,rn(n.s)+n.y,-n.s),y0=n=>g.daily?1+rt(Ye(0,n/260-1)/fo):g.sector,ad=0,mc=(n,e=0)=>Es.some(t=>t.on&&n>t.s0-e&&n<t.s1+e),Vm=(()=>{lc.geometry.computeBoundingBox();let n=lc.geometry.boundingBox;return Ye(n.max.y,-n.min.y)})();function b0(n,e,t){let i=e>=2&&n%7===4,s=e>=2&&n%7===0;if(!i&&!s)return;let r=Es.find(a=>!a.on),o={on:!(g.boss||!g.daily&&g.sector%3===0&&g.passed>5),tun:i,s0:t+26,s1:t+26+(i?jd*4:150),beams:[],rocks:[],hit:!1,ent:!1,paid:!1};if(i)for(let a=0;a<3;a++){let l=o.s0+34+a*66,c=Z(-10,10),u=Z(-10,10),h=Z(_t),m=a===0?0:rt(Z(4)),d=(v,x,p,f,_=0)=>o.beams.push({s:l,x:c+v,y:u+x,w:94,h:p,a:f,spin:_,done:!1});if(m===0)d(0,0,9+e*.3,h);else if(m===1)d(0,0,7,h),d(0,0,7,h+_t/2);else if(m===2){let v=Ye(19,28-e)/2+17;d(-je(h)*v,Qt(h)*v,34,h),d(je(h)*v,-Qt(h)*v,34,h)}else d(0,0,7.5,h,Z(.012,.02)*(Z()<.5?-1:1))}else{let a=Z(-12,12),l=Z(-12,12);for(let c=0;c<2;c++){let u=c===1,h=u?_t/2+Z(-.3,.3):Z(_t),m=u?Ye(7,9-e*.2):Ye(12,17-e*.4);u&&(a=St(a+Z(-7,7),-12,12),l=St(l+Z(-7,7),-12,12));for(let d of[-1,1])o.rocks.push({s:o.s0+24+c*92,a:h,x:a-je(h)*d*(m+52*Vm*(u?.93:1)),y:l+Qt(h)*d*(m+52*Vm*(u?.93:1)),rz:h+(d>0?_t:0),done:!1,cx:a,cy:l,g:m,nar:u})}}r&&Object.assign(r,o)}function zb(n,e,t){let i=0,s=0,r=0,o=!1,a=[1,0];for(let l of Es)if(l.on){if(l.s1<g.s-60){l.on=!1;continue}if(!l.ent&&g.s>l.s0-130&&(l.ent=!0,e&&tr(Qi(),l.tun?"\u0412\u043D\u0443\u0442\u0440\u0438 \u0433\u0438\u0433\u0430\u043D\u0442\u0430":"\u0423\u0449\u0435\u043B\u044C\u0435",l.tun?"\u043E\u0431\u043B\u0435\u0442\u0430\u0439 \u0431\u0430\u043B\u043A\u0438":en||pa?"\u043F\u0440\u043E\u0439\u0434\u0438 \u0443\u0437\u043A\u0443\u044E \u0449\u0435\u043B\u044C \u0431\u043E\u043A\u043E\u043C":"\u0437\u0430\u0436\u043C\u0438 Q \u0438 \u043F\u0440\u043E\u0439\u0434\u0438 \u0449\u0435\u043B\u044C \u0431\u043E\u043A\u043E\u043C",2.6)),l.tun)for(let c=0;c<4;c++){let u=l.s0+jd*(c+.5);we.position.set(Zt(u),rn(u),-u),we.rotation.set(Math.atan2(rn(u+5)-rn(u-5),10),-Math.atan2(Zt(u+5)-Zt(u-5),10),c%2*.26),we.scale.setScalar(1),we.updateMatrix(),Am.setMatrixAt(i,we.matrix),Rm.setMatrixAt(i++,we.matrix)}for(let c of l.beams){let u=c.a+c.spin*(c.s-g.s);if(we.position.set(Zt(c.s)+c.x,rn(c.s)+c.y,-c.s),we.rotation.set(0,0,u),we.scale.set(c.w,c.h,7),we.updateMatrix(),Cm.setMatrixAt(s,we.matrix),Pm.setMatrixAt(s++,we.matrix),!c.done&&g.s>c.s-5){c.done=g.s>c.s+4;let h=g.ox-c.x,m=g.oy-c.y,d=-h*je(u)+m*Qt(u);!t&&e&&Yt(d)<c.h/2+1.5?(c.done=!0,g.inv<=0&&(l.hit=!0),no(26),$n(Rt.position,-g.v*.6,50,5,2.2,.6)):c.done&&e&&Yt(d)<c.h/2+6&&ui("near",1)}}for(let c of l.rocks)if(c.nar&&c.s>g.s&&c.s-g.s<230&&(o=!0),we.position.set(Zt(c.s)+c.x,rn(c.s)+c.y,-c.s),we.rotation.set(0,0,c.rz),we.scale.set(96,52,56),we.updateMatrix(),lc.setMatrixAt(r++,we.matrix),!c.done&&g.s>c.s-20){c.done=g.s>c.s+18;let u=-(g.ox-c.cx)*je(c.a)+(g.oy-c.cy)*Qt(c.a),h=Yt(je(g.roll-c.a));e&&c.nar&&!c.hit&&!c.paid&&g.s>c.s+6&&(c.paid=!0,h<.5&&!t&&(ui("edge",1),Qe("ring",.7,1.3))),!t&&e&&Yt(u)>(c.nar?c.g+2-12*h:c.g+2-6*h)&&g.s>c.s-8&&(c.done=!0,c.nar&&l.rocks.forEach(m=>{m.s===c.s&&(m.hit=!0)}),g.inv<=0&&(l.hit=!0),no(24),$n(Rt.position,-g.v*.6,40,4,2.4,1))}g.s>l.s1&&!l.paid&&(l.paid=!0,e&&!l.hit&&(ui(l.tun?"tun":"slit",2),Qe("pow",.7,.8)))}e&&o!==g.warn&&(g.warn=o,U("edgeB").classList.toggle("need",o));for(let[l,c]of[[Am,i],[Rm,i],[Cm,s],[Pm,s],[lc,r]])l.count=c,l.visible=c>0,l.instanceMatrix.needsUpdate=!0}function kb(n,e){wc.forEach((t,i)=>{if(t.life<=0){t.z!==1&&(ed.setMatrixAt(i,js),t.z=1);return}t.z=0,t.life-=n,t.p.addScaledVector(t.v,n);for(let s=0;s<3;s++)t.r[s]+=t.w[s]*n;we.position.copy(t.p),we.rotation.set(...t.r),we.scale.setScalar(t.s*tt(1,t.life*3)),we.updateMatrix(),ed.setMatrixAt(i,we.matrix),t.hot&&t.life>.4&&ys(t.p.x,t.p.y,t.p.z,Z(-1,1),Z(-1,1),t.v.z*.7,Z(.2,.55),t.s*Z(.7,1.4),2,3,1.1,.3)}),ed.instanceMatrix.needsUpdate=!0,ef.forEach((t,i)=>{t.t+=n;let s=t.t/.55;if(s>1){jr.setMatrixAt(i,js);return}we.position.copy(t.p),we.position.z-=g.v*.8*t.t,we.quaternion.copy(Pe.quaternion),we.scale.setScalar(t.s*(1-(1-s)**3)+.1),we.updateMatrix(),jr.setMatrixAt(i,we.matrix),jr.setColorAt(i,Vl.copy(t.c).multiplyScalar((1-s)**2))}),jr.instanceMatrix.needsUpdate=jr.instanceColor.needsUpdate=!0,tf.forEach((t,i)=>{if(t.s<g.s-260){t.s=t.s<-1e8?g.s+700+i*1300:t.s+2600,t.a=Z(_t*2);let s=(i?1:-1)*Z(.2,.8)+(i?0:_t),r=Z(250,330);t.m.position.set(Zt(t.s)+Qt(s)*r,rn(t.s)+je(s)*r*.8,-t.s),t.m.scale.setScalar(Z(85,125)),t.m.rotation.set(Z(-.4,.4),Z(6),Z(-.4,.4))}t.m.rotateY(n*.06)}),bs.position.copy(Pe.position),bs.position.y+=60,bs.position.z-=2700,na.forEach((t,i)=>{t.m.position.x+=(t.side?-1:1)*n*1.2*(1-i*.1)}),Lb.forEach((t,i)=>{if(t.t+=e,t.t>t.d){t.t=-At()*.9,t.d=.35+At()*.3,t.red=At()<.5?1:0;let o=na.filter(l=>l.side===t.red),a=na.filter(l=>l.side!==t.red);t.a.copy(o[At()*4|0].m.position),t.b.copy(a[At()*4|0].m.position),t.b.x+=(At()-.5)*130,t.b.y+=(At()-.5)*90,t.boom=At()<.35}if(t.t<0){vs.setMatrixAt(i,js);return}let s=t.t/t.d;ci.copy(t.b).sub(t.a);let r=ci.length();we.position.copy(t.a).addScaledVector(ci,s),we.quaternion.setFromUnitVectors(R0,ci.divideScalar(r)),s>.85&&t.boom?we.scale.setScalar(26*(1-s)/.15+6):we.scale.set(4,4,90),we.updateMatrix(),vs.setMatrixAt(i,we.matrix),vs.setColorAt(i,s>.85&&t.boom?Vl.setRGB(9,5,2):t.red?Vl.setRGB(7,1,.5):Vl.setRGB(1,3,8))}),vs.instanceMatrix.needsUpdate=vs.instanceColor.needsUpdate=!0}var Vl=new _e;function M0(n){let e=g.lx||0,t=g.ly||0,i=Math.round(g.nextGate/260),s=y0(g.nextGate);n.s=g.nextGate,g.nextGate+=260,Od("g"+i,()=>{let r=Z(_t*2),o=Z(tt(22,5+s*4),tt(34,17+s*4));n.bx=n.x=Qt(r)*o,n.by=n.y=je(r)*o,n.done=!1,n.flash=0,g.lx=n.x,g.ly=n.y,n.amp=s>=5&&Z()<tt(.8,.25+(s-5)*.12)?Z(8,tt(20,9+s)):0,n.ma=Z(_t*2),n.mw=Z(.012,.02);let a=Z(-16,16),l=Z(-12,12),c=i%3===2?["shield","triple","slow"][rt(Z(3))]:"";for(let u=1;u<7;u++){let h=va.find(v=>!v.on);if(!h)break;let m=u/7,d=je(m*_t);Object.assign(h,{on:!0,s:n.s-260+m*260,x:Ct(e,n.x,m)+a*d,y:Ct(t,n.y,m)+l*d,ph:u})}if(c){let u=Tc.find(h=>!h.on);if(u){Object.assign(u,{on:!0,k:c,s:n.s-110,x:St(Ct(e,n.x,.58)-a*1.1,-30,30),y:St(Ct(t,n.y,.58)-l*1.1,-30,30)});for(let h in u.o)u.o[h].visible=h===c}}n.rz=Z(_t),b0(i,s,n.s)}),Xi(n,n.position),n.rotation.set(0,Math.atan2(Zt(n.s-1)-Zt(n.s+1),2),n.rz)}function S0(n,e,t,i){n.s=t;let s=Z(_t*2),r=e?Z(24,95):Z(2,15)*(At()<.2?1.8:1),o=e?Js+34+r*1.35+Z(0,170):Js+14+r+At()**1.6*230;n.x=Qt(s)*o,n.y=je(s)*o*.85,we.position.set(Zt(t)+n.x,rn(t)+n.y,-t),we.rotation.set(Z(6),Z(6),Z(6)),we.scale.setScalar(i?fa()===2?r*.42:0:e&&fa()===2?r*.6:r),we.updateMatrix()}var fa=()=>(rt((g.sector-1)/3)+(g.daily?+g.daily.slice(-2):0))%4,Hb=new _e(4.2,1.35,.5),E0=new _e(1,1,1);Qr.setColorAt(0,E0);var js=new it().makeScale(0,0,0);function Rc(){Bb(),Jd(di()),va.forEach(n=>n.on=!1),g.lx=g.ly=0,g.tally={},g.cry=0,g.maxM=1,g.beat=!1,g.demoBoss=0,Object.assign(g,{s:0,ox:0,oy:0,vx:0,vy:0,v:75,hp:Lt.hp,en:Lt.tank,heat:0,hot:!1,rest:!1,shotT:9,score:0,combo:0,sector:1,passed:0,boosting:!1,inv:1.5,cd:0,shake:0,target:null,lockT:0,spawnT:5,nextGate:260,boss:null,hurt:0,kills:0,hzNext:420,hzNo:0,foeNo:0,bub:0,triple:0,slow:0,ram:0,dash:0,spCd:0,waveT:9,zapT:3,fl:0,told:0}),Tc.forEach(n=>n.on=n.m.visible=!1),Zi.visible=ia.visible=!1,af(!0),Es.forEach(n=>n.on=!1),g.ix=g.iy=g.ax=g.ay=g.roll=g.rv=0,g.side=-1,g.edge=!1,g.stop=g.phase=g.hur=0,g.gi=0,tf.forEach(n=>n.s=-1e9),na.forEach(n=>{n.x0??(n.x0=n.m.position.x),n.m.position.x=n.x0}),wc.forEach(n=>n.life=0),ef.forEach(n=>n.t=9),Ec.forEach(M0),Kn.forEach(n=>{n.on=n.m.visible=!1}),or.forEach(n=>n.m.visible=!1),[...so,..._a].forEach(n=>n.on=!1),kn.forEach(n=>n.on=!1);for(let n of Kd)n.r.forEach((e,t)=>{S0(e,n.big,Z(n.big?60:0,u0),n.wreck),n.m.setMatrixAt(t,we.matrix)}),n.m.instanceMatrix.needsUpdate=!0;ho=!0,Rt.visible=!0}function af(n){let e=yc[fa()];for(let t of zd)n?hi[t].value.set(...e[t]):hi[t].value.lerp(Bn.set(...e[t]),.012);bd=n?e.k:Ct(bd,e.k,.012),Jn.color.setRGB(...hi.sun.value)}var Gm;function tr(n,e,t="",i=2.6){U("c0").textContent=n,U("c1").textContent=lo(e),U("c2").textContent=lo(t),U("c1").className=U("c2").className="",clearTimeout(Gm),i&&(Gm=setTimeout(()=>{U("c1").className=U("c2").className="off"},i*1e3))}var Qi=()=>ne("\u0421\u0435\u043A\u0442\u043E\u0440 {0} \xB7 {1}/{2}",g.sector,tt(g.passed,fo),fo);function no(n){if(!(g.inv>0||g.mode!=="play"||g.ram>0||g.dash>0||g.phase>0)){if(g.bub>0){g.bub=0,g.inv=.9,ir("\u0429\u0438\u0442 \u043F\u0440\u0438\u043D\u044F\u043B \u0443\u0434\u0430\u0440",""),$n(Rt.position,-g.v,40,1,3,6),Qe("sh",.9);return}g.qclean=0,g.hp-=n,g.inv=.7,g.shake=1,g.hurt=1,tc()>1&&ir("\u041C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D","",!0),g.combo=0,Qe("hit",1),navigator.vibrate&&navigator.vibrate(60),g.hp<=0&&(g.hp=0,uo(Rt.position,7,-g.v*.5,1),g.stop=.5,Qe("exb",1),Rt.visible=!1,g.mode="dead",g.deadT=1.9)}}var go=()=>new Date().toISOString().slice(0,10),nr=()=>V.day.d===go()?V.day.p:0;function w0(){let n=g.daily||0,e=n?nr():zn,t=V.riv.filter(s=>s.d===n&&s.p>e).sort((s,r)=>s.p-r.p),i=Ye(1,t.length/5);return[...e?[["\u0440\u0435\u043A\u043E\u0440\u0434",e,1]]:[],...t.filter((s,r)=>rt(r/i)!==rt((r-1)/i)).map(s=>[s.n,s.p,0])]}function ui(n,e=0){var a;if(g.mode!=="play")return;let t=tc();g.combo+=e;let i=tc(),s=la[n][1]*i,r=(a=g.tally)[n]||(a[n]={n:0,p:0});r.n++,r.p+=s,g.score+=s,g.maxM=Ye(g.maxM,i),bn(n),bn("mult",i),n==="ring"&&bn("clean",++g.qclean),(n==="boss"||n==="sector")&&bn("score",g.score),(n==="foe"||n==="ace")&&(g.qk=g.time,g.qkc=0,g.qf=[...g.qf.filter(l=>g.time-l<10),g.time],bn("foe10",g.qf.length)),n==="cry"&&(g.qt=[...g.qt.filter(l=>g.time-l<5),g.time],bn("cry5",g.qt.length),g.time-g.qk<5&&bn("cryK",++g.qkc)),n!=="cry"&&ir(la[n][0],"+"+Et(s)),i>t&&(Qe("pow",.4,1.35),Vb(U("mul")));let o=g.goals[0];if(o&&g.score>o[1]){for(;g.goals[0]&&g.score>g.goals[0][1];)g.goals.shift();tr(Qi(),o[2]?"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":ne("\u041E\u0431\u043E\u0433\u043D\u0430\u043B: {0}",o[0]),ne("\u0431\u044B\u043B\u043E {0}",Et(o[1])),2.6),Qe("sector",.8)}}var Vb=n=>{n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")};function ir(n,e,t){let i=document.createElement("div"),s=document.createElement("b");i.textContent=lo(n)+" ",s.textContent=lo(e),i.append(s),t&&(i.className="bad");let r=U("feed");for(r.prepend(i);r.children.length>4;)r.lastChild.remove();setTimeout(()=>i.remove(),1900)}function gc(n,e,t,i,s=1){let r=n.find(o=>!o.on);if(r)return r.dmg=s,r.t=null,r.on=!0,r.p.copy(e),r.v.copy(t),r.life=i,r}var De=new L,Bn=new L,yn=new L;function Md(){let n;return Od("f"+g.foeNo++,()=>{n=Gb()}),n}function Gb(){let n=Kn.find(t=>!t.on);if(!n)return;let e=g.sector>3&&Z()<tt(.55,.15+g.sector*.04);return Object.assign(n,{on:!0,s:g.s+620,want:Z(90,190),bx:Z(-20,20),by:Z(-15,15),ax:Z(8,20),ay:Z(5,13),w:Z(.5,1.1),ph:Z(6),hp:e?6:3,r:5,ace:e,cd:Z(2,4),life:0,x:0,y:0}),n.m.scale.setScalar(e?1.8:1.6),n.m.children.forEach((t,i)=>t.visible=i>1===e),n.m.visible=!0,n}function Sd(n){n.on=n.m.visible=!1,uo(n.m.position,n.ace?4.5:3.2,-g.v*.85,1),g.stop=.07,g.shake=Ye(g.shake,.32),Qe("ex"+(At()*3|0),...of(n.m.position,.85)),g.kills++,ui(n.ace?"ace":"foe",1),g.en=tt(Lt.tank,g.en+7)}function ya(){if(g.mode!=="play"||g.spCd>0)return;let n=di();if(g.spCd=n.sp[2],bn("spec"),ir(n.sp[0]+"!",""),n.id==="strizh"){let e=[...Kn.filter(t=>t.on&&t.s<g.s+420),...g.boss?[g.boss]:[],...kn.filter(t=>t.on&&t.s>g.s+25&&t.s<g.s+320).sort((t,i)=>t.s-i.s)];for(let t=0;t<8;t++){De.set((t-3.5)*1.6,.4,0).applyMatrix4(Rt.matrixWorld),e.length?T0(e[t%e.length]):Bn.set((t-3.5)*14,0,-(430+g.v));let i=gc(so,De,Bn,1.8,3);i&&(i.t=e.length?e[t%e.length]:1,i.v.multiplyScalar(.45),i.v.x+=(t-3.5)*9,i.v.y+=14,i.v.z-=g.v*.5),$n(De,-g.v,4,4,2,.8)}Qe("mis",1)}else if(n.id==="fantom")g.phase=3,Qe("sh",1,.7);else if(n.id==="grom")g.hur=5,g.heat=0,g.hot=!1,Qe("ram",.8,1.4);else if(n.id==="shershen")g.dash=1,g.shake=.5,Qe("boost",1,1.25);else if(n.id==="bastion")g.ram=3,Qe("ram",1);else{g.waveT=0,g.shake=.7,Qe("pulse",1),_a.forEach(e=>e.on=!1);for(let e of kn)e.on&&e.s>g.s-5&&e.s<g.s+230&&Ed(e);for(let e of Kn)e.on&&e.s<g.s+260&&(e.hp-=4,e.hp<=0&&Sd(e));g.boss&&(g.boss.type!==2||g.boss.open)&&(g.boss.hp-=6,g.boss.hp<=0&&C0())}}function Ed(n){n.on=!1,Xi(n,yn),uo(yn,1.5,0),Qe("ex"+(At()*3|0),...of(yn,.42)),ui(n.k?"met":"rock",1)}function T0(n){let t=kn.includes(n),i=(n.s-g.s)/(t?430+g.v:430),s=t?n.s:n.s+g.v*i,r=n.x,o=n.y;if(t&&n.k){let a=n.s-g.s-g.v*i;r=n.tx+n.dx*a*n.k,o=n.ty+n.dy*a*n.k}Bn.set(Zt(s)+r,rn(s)+o,-s).sub(De).divideScalar(Ye(i,.05))}var zt={x:0,y:0,fire:!1,boost:!1},pn={},ta=null,Pn=null;addEventListener("keydown",n=>{n.target.tagName==="INPUT"&&n.code!=="Escape"||(pn[n.code]=1,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&g.mode==="play"&&n.preventDefault(),n.code==="KeyE"&&!n.repeat&&ya(),(n.code==="Escape"||n.code==="KeyP")&&!n.repeat&&Sa())});addEventListener("keyup",n=>{pn[n.code]=0});addEventListener("blur",()=>{for(let n in pn)pn[n]=0;g.mode==="play"&&!window.__test&&Cc()});document.addEventListener("visibilitychange",()=>{document.hidden?(g.mode==="play"&&Cc(),gt&&gt.suspend()):gt&&gt.resume()});var Ts=U("c"),po=0;Ts.addEventListener("contextmenu",n=>n.preventDefault());Ts.addEventListener("pointerdown",n=>{if(g.mode==="play"){if(lr(),n.pointerType==="mouse"){po=n.buttons,n.button===1&&(n.preventDefault(),ya());return}Pn||(Pn={id:n.pointerId,x:n.clientX,y:n.clientY},U("stick").style.left=n.clientX+"px",U("stick").style.top=n.clientY+"px",U("stick").hidden=!1,U("knob").style.transform="")}});addEventListener("pointermove",n=>{if(n.pointerType==="mouse"){po=n.buttons;let e=tt(innerWidth,innerHeight)*.42;ta=[St((n.clientX-innerWidth/2)/e,-1,1),St((innerHeight*.5-n.clientY)/e,-1,1)];return}if(Pn&&Pn.id===n.pointerId){let e=n.clientX-Pn.x,t=n.clientY-Pn.y,i=jt(e,t),s=52;i>s&&(e*=s/i,t*=s/i),Pn.vx=e/s,Pn.vy=-t/s,U("knob").style.transform=`translate(${e}px,${t}px)`}});for(let n of["pointerup","pointercancel"])addEventListener(n,e=>{e.pointerType==="mouse"&&(po=e.buttons),Pn&&Pn.id===e.pointerId&&(Pn=null,U("stick").hidden=!0)});var Ms={};for(let[n,e]of[["fireB","fire"],["boostB","boost"],["edgeB","edge"]]){let t=U(n);t.addEventListener("pointerdown",i=>{i.preventDefault(),Ms[e]=!0,t.classList.add("on");try{t.setPointerCapture(i.pointerId)}catch{}lr()});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,()=>{Ms[e]=!1,t.classList.remove("on")})}U("specB").addEventListener("pointerdown",n=>{n.preventDefault(),ya()});var wd=!1,Wm=!1,Td=0,Ad=0,$i=null,Gl=0,ld=0;function Wb(){let n=Ms.edge||pn.KeyQ,e=0,t=0,i=Ms.fire||pn.Space||pn.KeyJ||po&1,s=Ms.boost||pn.ShiftLeft||pn.ShiftRight||po&2,r=(pn.KeyD||pn.ArrowRight||0)-(pn.KeyA||pn.ArrowLeft||0),o=(pn.KeyW||pn.ArrowUp||0)-(pn.KeyS||pn.ArrowDown||0);if(r||o){let l=jt(r,o);e=r/l,t=o/l}else Pn&&(e=Pn.vx||0,t=Pn.vy||0);let a=navigator.getGamepads&&[...navigator.getGamepads()].find(l=>l&&l.connected);if(a){let l=h=>Yt(h)<.14?0:h;(l(a.axes[0])||l(a.axes[1]))&&(e=a.axes[0],t=-a.axes[1]),i=i||a.buttons[0]?.pressed||a.buttons[7]?.pressed,s=s||a.buttons[1]?.pressed||a.buttons[6]?.pressed;let c=a.buttons[9]?.pressed;c&&!wd&&Sa(),wd=c;let u=a.buttons[2]?.pressed;u&&!Wm&&ya(),Wm=u,n=n||a.buttons[4]?.pressed||a.buttons[5]?.pressed}zt.x=e,zt.y=Ke.invert?-t:t,zt.fire=i||Ke.auto&&A0(),zt.boost=s,zt.edge=n,U("edgeB").classList.toggle("on",!!n)}function A0(){return g.heat>80?g.rest=!0:g.heat<30&&(g.rest=!1),g.lockT>=1&&!g.rest&&!g.hot}var Xm=[[[-8,3.2,13],[-11,1.6,8],44],[[-15,5,7],[-17,3,1],42],[[9,6.5,14],[11,3.4,9],44],[[-5,-2.6,13],[-8,-1.2,9],48]];function Xb(n,e,t,i){Gl+=i,Gl>9&&(Gl=0,ld=(ld+1)%Xm.length,ho=!0);let[s,r,o]=Xm[ld],a=Gl/9,l=[0,1,2].map(d=>Ct(s[d],r[d],a)),c=jt(n.x,n.z),u=-n.z/c,h=n.x/c;l[0]+=Td*.9,l[1]+=Ad*.6,Pe.position.set(e+u*l[0]-n.x*l[2],t+l[1]-n.y*l[2],-g.s+h*l[0]-n.z*l[2]),Pe.fov=o;let m=Math.tan(o*_t/360);De.set(e,t,-g.s).sub(Pe.position).normalize(),De.applyAxisAngle(Pe.up.set(0,1,0),Math.atan(m*Pe.aspect*.4)),De.y+=m*.1,Pe.lookAt(De.add(Pe.position)),Pe.updateProjectionMatrix(),Pe.updateMatrixWorld()}function qm(){let n=Ec.filter(s=>!s.done&&s.s>g.s).sort((s,r)=>s.s-r.s)[0],e=0,t=0;n&&(e=(n.x-g.ox)*.09,t=(n.y-g.oy)*.09);let i=va.filter(s=>s.on&&s.s>g.s+4).sort((s,r)=>s.s-r.s)[0];i&&i.s-g.s<70&&(!n||n.s-g.s>45)&&(e=(i.x-g.ox)*.12,t=(i.y-g.oy)*.12);for(let s of kn)s.on&&s.s>g.s&&s.s-g.s<110&&jt(s.tx-g.ox,s.ty-g.oy)<s.r+7&&(e+=(g.ox-s.tx||.5)*.3,t+=(g.oy-s.ty)*.3);for(let s of Es)if(s.on){let r=s.beams.find(a=>a.s>g.s&&a.s-g.s<62);if(r){for(let a of s.beams)if(a.s===r.s){let l=a.a,c=-(g.ox-a.x)*je(l)+(g.oy-a.y)*Qt(l),u=a.h/2+5;if(Yt(c)<u){let h=(c<0?-1:1)*(jt(g.ox-je(l)*9*(c<0?-1:1),g.oy+Qt(l)*9*(c<0?-1:1))>Js?-1:1);e=-je(l)*h*1.2,t=Qt(l)*h*1.2}}}let o=s.rocks.find(a=>a.s>g.s-10&&a.s-g.s<100);if(o){let a=-(g.ox-o.cx)*je(o.a)+(g.oy-o.cy)*Qt(o.a);o.nar&&(e=t=0),Yt(a)>(o.nar?1:3)&&(e+=je(o.a)*a*.15,t-=Qt(o.a)*a*.15)}}zt.x=St(e,-1,1),zt.y=St(t,-1,1),zt.fire=A0(),zt.boost=0,zt.edge=Es.some(s=>s.on&&s.rocks.some(r=>r.nar&&r.s>g.s-12&&r.s-g.s<95))}function qb(n){let e=n,t=g.slow>0&&g.mode==="play";t&&(n*=.5),g.stop>0&&(g.stop-=e,n*=.28);let i=t?1.6:1;cn.time.value+=n;let s=g.mode==="play",r=g.mode==="menu"||g.mode==="hangar",o=g.mode==="dead";s?window.__auto?qm():Wb():r?(qm(),g.mode==="hangar"&&(zt.x=zt.y=zt.fire=zt.boost=0)):zt.x=zt.y=zt.fire=zt.boost=zt.edge=0;let a=g.boosting;g.boosting=!!zt.boost&&(r||g.en>(g.boosting?0:5)),r&&(g.en=Lt.tank),g.boosting&&!a&&(Qe("boost",.75),g.shake=Ye(g.shake,.25)),g.en=St(g.en+(g.boosting?-26:5*Lt.en)*n,0,Lt.tank);let l=(68+tt(g.sector,14)*4)*Lt.v;g.v=sn(g.v,o?25:g.dash>0?l*3.4:g.boosting?l*2.4:l,g.dash>0?7:g.boosting?2.2:1.6,n);for(let y of["bub","triple","slow","ram","dash","phase","hur","spCd"])g[y]=Ye(0,g[y]-e);g.s+=g.v*n,s&&Jb(n),g.ix=sn(g.ix,zt.x,11*i,n),g.iy=sn(g.iy,zt.y,11*i,n),g.vx=sn(g.vx,g.ix*44*Lt.turn*i,5.2*Lt.turn*i,n),g.vy=sn(g.vy,g.iy*38*Lt.turn*i,5.2*Lt.turn*i,n),g.ax=sn(g.ax,g.vx,7,n),g.ay=sn(g.ay,g.vy,7,n);let c=!!zt.edge&&!o;c&&!g.edge&&(g.side=g.vx>3?-1:g.vx<-3?1:g.side,Qe("boost",.28,1.5)),g.edge=c,g.rv=sn(g.rv,((c?g.side*_t/2:0)-g.roll)*9,13,n),g.roll+=g.rv*n,g.ox+=g.vx*n,g.oy+=g.vy*n;let u=jt(g.ox,g.oy);u>Js&&(g.ox*=Js/u,g.oy*=Js/u),g.inv=Ye(0,g.inv-n),g.shake=Ye(0,g.shake-n*1.7),g.hurt=Ye(0,g.hurt-n*1.6);let h=Zt(g.s)+g.ox,m=rn(g.s)+g.oy,d=(Zt(g.s+5)-Zt(g.s-5))/10,v=(rn(g.s+5)-rn(g.s-5))/10;Rt.position.set(h,m,-g.s);let x=cn.time.value;Rt.rotation.set(v+g.ay*.011+je(x*1.7)*.012,-d-g.ax*.0095,(-g.ax*.015-d*.8)*(1-.75*Yt(g.roll)/(_t/2))+je(x*1.3)*.02+g.roll),Rt.updateMatrixWorld();let p=g.dash>0?3:g.boosting?1.9:.8+St(g.v/400,0,.4),f=1;if(c0.forEach(y=>y.scale.set(y.r,y.r,sn(y.scale.z,p*4.6*Z(.94,1.06),12,n))),ac.uniforms.k.value=p*f,xa.material.color.setScalar(f?.7+p*.5:.02),Sc.intensity=f*13*p,Rt.visible&&Zn.part)for(let y=0;y<(g.boosting?4:1);y++)for(let F of Zl.engs)De.set(F[0]+Z(-.4,.4)*F[3],F[1]+Z(-.4,.4)*F[3],F[2]+1.4).applyMatrix4(Rt.matrixWorld),ys(De.x,De.y,De.z,Z(-3,3),Z(-3,3),-g.v*.8,Z(.12,.4),Z(.25,.6),1,3,1.3,.4);let _=g.mode==="menu"&&Pe.aspect>1.2;Td=sn(Td,_&&ta?ta[0]:0,4,n),Ad=sn(Ad,_&&ta?ta[1]:0,4,n);let M=Pe.aspect<1,b=g.shake*g.shake*.6,P=jt(d,v,1),A=M?19:15.5,R=M?5.6:4.4,C=M?g.mode==="menu"?-14:0:3.5;yn.set(d/P,v/P,-1/P),Pe.position.set(h-yn.x*A+Z(-b,b),m-yn.y*A+R+Z(-b,b),-g.s-yn.z*A),De.set(h+yn.x*90,m+yn.y*90+C,-g.s+yn.z*90),Pe.up.set(0,1,0),Pe.lookAt(De);let E=(M?66:56)+St((g.v-l)/l,0,1.4)*5;if(Pe.fov=ho?E:sn(Pe.fov,E,5,n),Pe.updateProjectionMatrix(),Pe.updateMatrixWorld(),_&&Xb(yn,h,m,n),Bn.set(M?900:2100,M?1750:1250,-4300),ic.position.copy(Pe.position).add(Bn),o0.uniforms.uC.value.copy(ic.position),hc.uniforms.st.value=-(1+(g.v/75)**1.7*2.6),hc.uniforms.al.value=.28+St(g.v/260,0,.8),rc.intensity*=ea(-7*n),af(!1),mb(h,m,-g.s-70),ha.visible=g.bub>0||g.ram>0||g.dash>0||g.phase>0,Ei.visible=!(g.phase>0)||(x*24|0)%3>0,ha.visible){let y=cc.uniforms.c.value;g.ram>0?y.setRGB(4,1.4,.3):g.dash>0?y.setRGB(3,2.4,.5):g.phase>0?y.setRGB(2.4,.8,5):y.setRGB(.5,1.6,4),cc.uniforms.k.value=.8+je(x*9)*.2}if(g.waveT+=n,Zi.visible=g.waveT<.7,Zi.visible&&(Zi.position.copy(Rt.position),Zi.scale.setScalar(4+g.waveT*330),Zi.material.uniforms.k.value=1-g.waveT/.7),g.fl*=ea(-6*n),fa()===3&&(g.zapT-=n,g.zapT<=0)){g.zapT=2.5+At()*4,g.fl=1;let y=-g.s-350-At()*300,F=Zt(-y)+(At()<.5?-1:1)*(80+At()*160),J=230;for(let G=0;G<40;G++){let re=F+(At()-.5)*42,j=J-11,he=jt(re-F,11);we.position.set((F+re)/2,(J+j)/2,y),we.rotation.set(0,0,Math.atan2(re-F,11)),we.scale.set(1.4,he,1.4),we.updateMatrix(),ia.setMatrixAt(G,we.matrix),F=re,J=j}ia.instanceMatrix.needsUpdate=!0,Qe("thun",.55)}ia.visible=g.fl>.35,bc.value=g.fl,ad=sn(ad,mc(g.s,30)?1:0,3,n),l0.intensity=.2+ad*1.5+g.fl*.8;for(let y of Kd){let F=!1;y.r.forEach((J,G)=>{J.s<g.s-(y.big?130:45)&&(S0(J,y.big,J.s+u0+Z(60),y.wreck),y.m.setMatrixAt(G,we.matrix),F=!0)}),F&&(y.m.instanceMatrix.needsUpdate=!0)}for(;g.hzNext<g.s+900;)Od("h"+g.hzNo++,()=>{let y=y0(g.hzNext),F=y>=6&&Z()<.16+y*.015,J=y<3?0:tt(.75,.12+(y-2)*.1),G=F?6:tt(1+rt(y/2)+(Z()<.5?1:0),6),re=Z(_t*2);for(let j=0;j<G;j++){let he=Z(_t*2),Be=Z(0,Js-4),et=F||Z()<J,K=F?re+Z(-.2,.2):Z(_t*2),ae=et?Z(.22,tt(.95,.34+y*.05)):0,ye={on:!0,s:g.hzNext+(F?j*13:Z(-20,20)),tx:Qt(he)*Be,ty:je(he)*Be,dx:Qt(K),dy:je(K),k:ae,r:Z(3,et?5.5:6.5),hp:et?1:2,near:!1,rx:Z(6),ry:Z(6),w:Z(-1,1)*(et?4:1)};if(ye.x=ye.tx,ye.y=ye.ty,mc(ye.s,22))continue;let de=kn.find(Ne=>!Ne.on);de&&Object.assign(de,ye)}g.hzNext+=F?190:Z(Ye(52,78-y*3),Ye(80,140-y*6)),Yt((g.hzNext+130)%260-130)<40&&(g.hzNext+=75)});g.mode==="hangar"&&kn.forEach(y=>y.on=!1),va.forEach((y,F)=>{if(y.on&&y.s<g.s-12&&(y.on=!1),!y.on){sa.setMatrixAt(F,js);return}let J=g.ox-y.x,G=g.oy-y.y,re=jt(J,G),j=y.s-g.s;if(!o&&j<45&&j>-6&&re<Lt.mag*2.2){let he=1-ea(-9*n);y.x+=J*he,y.y+=G*he}!o&&Yt(j)<3+g.v*n&&re<Lt.mag&&(y.on=!1,Xi(y,De),$n(De,-g.v*.8,8,.6,3,5),s&&(g.cry++,ui("cry"),Qe("cry",.45,1+g.cry%6*.06))),we.position.set(Zt(y.s)+y.x,rn(y.s)+y.y,-y.s),we.rotation.set(0,x*2.4+y.ph,0),we.scale.setScalar(1.15),we.updateMatrix(),sa.setMatrixAt(F,we.matrix)}),sa.instanceMatrix.needsUpdate=!0,Tc.forEach(y=>{if(y.on&&y.s<g.s-12&&(y.on=!1),y.m.visible=y.on&&y.s<g.s+800,!!y.on&&(Xi(y,y.m.position),y.m.rotation.set(x*1.3,x*1.9,0),!o&&Yt(y.s-g.s)<4+g.v*n&&jt(y.x-g.ox,y.y-g.oy)<6.5&&(y.on=!1,y.m.visible=!1,$n(Rt.position,-g.v,26,2,3,4),s))){bn("power");let F=h0[y.k];g[y.k==="shield"?"bub":y.k]=F[3],tr(Qi(),F[0],F[2],1.6),Qe("pow",.9)}}),kn.forEach((y,F)=>{if(y.on&&y.k){let J=y.s-g.s,G=y.x,re=y.y;if(y.x=y.tx+y.dx*J*y.k,y.y=y.ty+y.dy*J*y.k,J<420&&J>-15)for(let j=0;j<2;j++){let he=Z();ys(Zt(y.s)+Ct(y.x,G,he)+y.dx*y.r*.6+Z(-1,1),rn(y.s)+Ct(y.y,re,he)+y.dy*y.r*.6+Z(-1,1),-y.s+Z(-1.5,1.5),y.dx*6+Z(-3,3),y.dy*6+Z(-3,3),Z(-3,3),Z(.4,1.1),y.r*Z(.7,1.3),1,4.2,1.3,.32)}}if(y.on&&s&&!y.near&&y.s<g.s-3&&(y.near=!0,jt(y.x-g.ox,y.y-g.oy)<y.r+6.5&&g.inv<=0&&ui("near",1)),y.on&&y.s<g.s-20&&(y.on=!1),!y.on){Qr.setMatrixAt(F,js);return}if(y.rx+=y.w*n,y.ry+=y.w*.7*n,we.position.set(Zt(y.s)+y.x,rn(y.s)+y.y,-y.s),we.rotation.set(y.rx,y.ry,0),we.scale.setScalar(y.r*St((g.s+900-y.s)/120,.05,1)),we.updateMatrix(),Qr.setMatrixAt(F,we.matrix),Qr.setColorAt(F,y.k?Hb:E0),!r&&!o&&Yt(y.s-g.s)<y.r*.8+2+g.v*n*.5&&jt(y.x-g.ox,y.y-g.oy)<y.r*.85+2.4){if(g.phase>0)return;g.ram>0||g.dash>0?Ed(y):(y.on=!1,uo(we.position,2,-g.v*.6),no(y.k?26:22))}}),Qr.instanceMatrix.needsUpdate=!0,Qr.instanceColor.needsUpdate=!0;for(let y of Ec){if(y.amp&&!y.done){let F=je((y.s-g.s)*y.mw)*y.amp;y.x=y.bx+Qt(y.ma)*F,y.y=y.by+je(y.ma)*F,Xi(y,y.position)}if(!y.done&&g.s>=y.s){y.done=!0;let F=jt(y.x-g.ox,y.y-g.oy);F<bi-.5?(y.flash=1,s&&(g.passed++,ui("ring",1),F<7&&ui("center",1),g.en=tt(Lt.tank,g.en+18),g.hp=tt(Lt.hp,g.hp+3),Qe("ring",.65),lf())):s&&!o&&(F<bi+7&&(no(28),$n(Rt.position,-g.v*.7,30,5,2.4,.7)),g.combo=0,tr(Qi(),"\u041C\u0438\u043C\u043E \u043A\u043E\u043B\u044C\u0446\u0430","\u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D",1.4))}y.s<g.s-60&&M0(y),y.flash=Ye(0,y.flash-n*1.3),y.l.material.color.setScalar(1+y.flash*4)}if(!o){g.spawnT-=n;let y=g.mode==="hangar"?0:r?3:tt(g.sector,6);g.spawnT<=0&&!g.boss&&(g.sector>1||g.passed>0||r)&&Kn.filter(F=>F.on).length<y&&(Md(),g.spawnT=r?1.5:Ye(1.4,4.5-g.sector*.4))}for(let y of Kn)if(y.on){if(y.life+=n,y.life>22&&(y.want+=130*n),y.s=sn(y.s,g.s+y.want,1.1,n)+g.v*n*1,y.s=tt(y.s,g.s+900),y.life>22&&y.s>g.s+700){y.on=y.m.visible=!1;continue}let F=y.x,J=y.y;y.x=y.bx+je(y.life*y.w+y.ph)*y.ax,y.y=y.by+je(y.life*y.w*1.37+y.ph)*y.ay;let G=(y.x-F)/n,re=(y.y-J)/n;if(y.life<=n*1.5)continue;Xi(y,y.m.position),y.m.rotation.set(St(re*.02,-.5,.5),St(-G*.02,-.6,.6),St(-G*.05,-1.1,1.1)),y.cd-=n,y.cd<=0&&y.life<22&&y.s<g.s+300&&(y.cd=Z(1.8,3.6)/(1+g.sector*.08),Qo(y.m.position,y.s,0),y.ace&&Qo(y.m.position,y.s,5)),g.mode==="play"&&y.s<g.s+6&&jt(y.x-g.ox,y.y-g.oy)<6&&(Sd(y),no(30))}if(g.boss){let y=g.boss,F=y.hp<y.max*.4?.7:1;y.life+=n,y.s=sn(y.s,g.s+125,.8,n)+g.v*n,y.x=je(y.life*.33)*24,y.y=10+je(y.life*.47)*12,y.type===2&&(y.x*=.5,y.y=je(y.life*.5)*8),Xi(y,Yi.position),Yi.rotation.set(.1,Qt(y.life*.33)*-.14,Qt(y.life*.33)*-.1),y.cd-=n;let J=y.s<g.s+320;if(y.type===0&&y.cd<=0&&J){y.n++;for(let[G,re]of[[-12,0],[12,0],[0,8]])De.copy(Yi.position),De.x+=G,De.y+=re,Qo(De,y.s,y.n%3?7:0);y.cd=(y.n%4?.75:2.4)*F}if(y.type===1&&y.cd<=0&&J){y.n++;for(let G of[-16,16])De.copy(Yi.position),De.x+=G,Qo(De,y.s,3);if(y.cd=1.5*F,y.n%3===1&&Kn.filter(G=>G.on).length<4){let G=Md();G&&(G.s=y.s-8,G.bx=y.x,G.by=y.y,G.want=Z(80,120),Qe("boost",.35,1.5))}}if(y.type===2){let G=y.life%7;if(y.open=G>2.6,or[2].sp.rotation.z+=n*(y.open?.5:2.2),$l.scale.setScalar(sn($l.scale.x,y.open?1:.55,8,n)),$l.material.color.setRGB(...y.open?[7,2,5]:[.25,.25,.35]),y.cd<=0&&J){y.n++;let re=y.n%2;for(let j=0;j<(re?6:1);j++){let he=j/6*_t*2+y.n*.4;De.copy(Yi.position),De.x+=Qt(he)*17,De.y+=je(he)*17,Qo(De,y.s,0,re?Qt(he)*11:0,re?je(he)*11:0)}y.cd=(y.open?1.3:.8)*F}U("bossN").textContent=ne(y.open?"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E":"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u043E")}U("bossI").style.transform=`scaleX(${Ye(0,y.hp/y.max)})`}let S=null,D=1e9,H=[...Kn.filter(y=>y.on&&y.life>.3&&y.s<g.s+420)];g.boss&&g.boss.s<g.s+420&&(g.boss.type!==2||g.boss.open)&&H.push(g.boss);let N=(y,F)=>{if(Xi(y,De).project(Pe),De.z>1)return;let J=jt(De.x*tt(Pe.aspect,1),De.y-.12)+F-(y===g.target?.12:0);J<D&&Yt(De.x)<1&&Yt(De.y)<1&&(D=J,S=y)};if(H.forEach(y=>N(y,0)),S||kn.forEach(y=>{y.on&&y.s>g.s+25&&y.s<g.s+330&&N(y,jt(y.x-g.ox,y.y-g.oy)*.02)}),S!==g.target&&(g.target=S,g.lockT=0),S){let y=g.lockT;g.lockT=tt(1,g.lockT+n*2.4),y<1&&g.lockT>=1&&S.life&&Qe("lock",.3)}if(zb(n,s,o),kb(n,e),g.cd-=n,g.shotT+=n,g.heat=Ye(0,g.heat-(g.hot?20*(1+(g.daily?0:ga(di()).cool)*.08):g.shotT>.25?46:20)*n),g.hot&&g.heat<=20&&(g.hot=!1,Qe("cool",.8)),zt.fire&&g.cd<=0&&Rt.visible&&!g.hot){g.shotT=0,!g.triple&&!g.hur&&(g.heat+=Lt.heat),g.heat>=100&&(g.heat=100,g.hot=!0,s&&(ir("\u041F\u0443\u0448\u043A\u0438 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u043B\u0438\u0441\u044C","",!0),Qe("hot",1),navigator.vibrate&&navigator.vibrate(40))),g.cd=g.hur>0?.065:.13;let y=Zl.guns[g.gi=(g.gi+1)%Zl.guns.length];De.set(...y).applyMatrix4(Rt.matrixWorld);let F=g.target,J=430;if(F&&g.lockT>=1?T0(F):Bn.set(d*(J+g.v)+g.vx*.6,v*(J+g.v)+g.vy*.6,-(J+g.v)).add(yn.set(g.ox*-.1,6,0)),gc(so,De,Bn,1.3),g.triple>0)for(let G of[-1,1])yn.copy(De),yn.x+=G*2.4,yn.y+=.9,gc(so,yn,Bn,1.3);$n(De,-g.v,2),ys(De.x,De.y,De.z,0,0,-g.v,.07,2.6,1,1.2,3.4,5),Qe("las"+(At()*3|0),.42,.94+At()*.1,De.x<h?-.2:.2)}let X=0;so.forEach((y,F)=>{if(y.on){if(y.t){let j=y.t,he=-y.p.z;if(j.on||j===g.boss){let Be=j.s-he;if(Be>6){let et=Be/330,K=kn.includes(j)?j.s:j.s+g.v*et;Bn.set(Zt(K)+j.x,rn(K)+j.y,-K).sub(y.p).divideScalar(Ye(et,.06)),y.v.lerp(Bn,1-ea(-7*n))}}for(let Be=0;Be<3;Be++){let et=Z();ys(y.p.x-y.v.x*n*et,y.p.y-y.v.y*n*et,y.p.z-y.v.z*n*et,Z(-1,1),Z(-1,1),-g.v*.9,Z(.2,.5),Z(.7,1.3),1,3.4,1.5,.5)}}y.p.addScaledVector(y.v,n),y.life-=n,y.life<=0&&(y.on=!1);let J=-y.p.z,G=4+430*n*.55,re=(j,he)=>Yt(j.s-J)<G+he*.4&&jt(Zt(j.s)+j.x-y.p.x,rn(j.s)+j.y-y.p.y)<he;for(let j of Kn)y.on&&j.on&&re(j,j.r)&&(y.on=!1,j.hp-=Lt.dmg*y.dmg,$n(y.p,-g.v,16,5,2.4,.8),y.t&&uo(y.p,1.5,-g.v),j.hp<=0?Sd(j):Qe("tick",.6));if(y.on&&g.boss&&Yt(g.boss.s-J)<26&&jt(g.boss.x+Zt(J)-y.p.x,g.boss.y+rn(J)-y.p.y)<14){y.on=!1;let j=g.boss.type!==2||g.boss.open;j&&(g.boss.hp-=Lt.dmg*y.dmg),$n(y.p,-g.v,j?12:4),Qe("tick",.6,j?.8:1.6),g.boss.hp<=0&&C0()}if(y.on){for(let j of kn)if(j.on&&re(j,j.r+1.2)){y.on=!1,$n(y.p,0,8,3,2,1),(j.hp-=Lt.dmg*y.dmg)<=0&&Ed(j);break}}}y.on&&y.t&&X<24?(cd(td,y,X++),nd.setMatrixAt(F,js)):cd(nd,y,F)}),nd.instanceMatrix.needsUpdate=!0,td.count=X,td.instanceMatrix.needsUpdate=!0,_a.forEach((y,F)=>{y.on&&(y.p.addScaledVector(y.v,n),y.life-=n,y.life<=0||-y.p.z<g.s-25?y.on=!1:Yt(-y.p.z-g.s)<3+130*n&&jt(y.p.x-h,y.p.y-m)<3.6&&(y.on=!1,r||($n(Rt.position,-g.v,20,5,1,.5),no(12)))),cd(Nm,y,F)}),Nm.instanceMatrix.needsUpdate=!0,o&&(g.deadT-=n,g.deadT<=0&&F0()),ji&&(ji.gain.setTargetAtTime(s?.2+(g.boosting||g.dash>0?.28:0):0,gt.currentTime,.12),xs.playbackRate.setTargetAtTime(.62+g.v/230,gt.currentTime,.15)),Ac()}var R0=new L(0,0,1);function cd(n,e,t){if(!e.on){n.setMatrixAt(t,js);return}we.position.copy(e.p),De.copy(e.v),De.z+=g.v,we.quaternion.setFromUnitVectors(R0,De.normalize()),we.scale.setScalar(1),we.updateMatrix(),n.setMatrixAt(t,we.matrix)}function Qo(n,e,t,i=0,s=0){let r=Ye(.4,(e-g.s)/125),o=g.s+g.v*r;Bn.set(Zt(o)+g.ox+g.vx*.25+i+Z(-t,t)-n.x,rn(o)+g.oy+g.vy*.25+s+Z(-t,t)-n.y,-o-n.z).divideScalar(r),gc(_a,n,Bn,r+.4),e<g.s+260&&Qe("foe",...of(n,.4))}var Yb={2:"\u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438",3:"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u043B\u0435\u0442\u044F\u0442 \u043D\u0430\u043F\u0435\u0440\u0435\u0440\u0435\u0437",4:"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435, \u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0430\u0441\u044B",5:"\u043A\u043E\u043B\u044C\u0446\u0430 \u0442\u0435\u043F\u0435\u0440\u044C \u0434\u0432\u0438\u0433\u0430\u044E\u0442\u0441\u044F",6:"\u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442\u0441\u044F \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u044B\u0435 \u0434\u043E\u0436\u0434\u0438",7:"\u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B \u0433\u0443\u0449\u0435, \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u0431\u044B\u0441\u0442\u0440\u0435\u0435",8:"\u0430\u0441\u043E\u0432 \u0432\u0441\u0451 \u0431\u043E\u043B\u044C\u0448\u0435",9:"\u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436",10:"\u0442\u0443\u043C\u0430\u043D \u0438 \u043C\u043E\u043B\u043D\u0438\u0438"};function lf(){if(g.passed<fo){U("c0").textContent=Qi();return}if(g.boss)return;if(g.sector%3===0&&!g.bossDone){let e=45+g.sector*8,t=(g.sector/3-1)%3,i=or[t];Es.forEach(s=>{s.s0>g.s+200&&(s.on=!1)}),g.boss={type:t,n:0,s:g.s+900,x:0,y:0,hp:e,max:e,r:14,life:0,cd:3},Yi=i.m,Yi.visible=!0,U("boss").hidden=!1,U("bossN").textContent=ne(i.name),tr(Qi(),i.name,i.tip,3),Qe("boss_in",1);return}if(ui("sector"),g.sector++,bn("lvl",g.sector),g.sector>V.ms){V.ms=g.sector,ln();let e=kt.find(t=>t.need===g.sector);e&&!V.own.includes(e.id)&&(ir("\u0414\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C",e.name),Qe("buy",.8))}g.passed=0,g.bossDone=!1,g.hp=tt(Lt.hp,g.hp+25);let n=(g.sector-1)%3===0;tr(Qi(),n?yc[fa()].name:ne("\u0421\u0435\u043A\u0442\u043E\u0440 {0}",g.sector),Yb[g.sector]||"\u0432\u0441\u0451 \u0441\u0440\u0430\u0437\u0443 \u0438 \u0435\u0449\u0451 \u0431\u044B\u0441\u0442\u0440\u0435\u0435",3.4),Qe("sector",.8)}function C0(){for(let n=0;n<6;n++)De.copy(Yi.position),De.x+=Z(-14,14),De.y+=Z(-5,8),De.z+=Z(-22,22),uo(De.clone(),9,-g.v*.9,1);g.stop=1.1,g.boss=null,Yi.visible=!1,U("boss").hidden=!0,g.bossDone=!0,g.shake=1,Qe("exb",1),ui("boss",4),g.cry+=30,ir("\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B","+30"),lf()}var Ks=null,P0=".mi,.cta,.card,.chip";function cf(n,e){Ks!==n&&(Ks&&Ks.classList.remove("on"),Ks=n,n&&(n.classList.add("on"),e||(n.focus({preventScroll:!1,focusVisible:!n.matches(P0)}),Qe("ui",.3,1.35))))}function Rd(n){let e=L0.find(r=>!U(r).hidden);if(!e)return;let t=[...U(e).querySelectorAll("button,input")].filter(r=>!r.disabled&&r.offsetParent);e==="menu"&&t.push(...t.splice(0,t.findIndex(r=>r.id==="play")));let i=t.includes(document.activeElement)?document.activeElement:Ks,s=t.indexOf(i);cf(t[s<0?0:(s+n+t.length)%t.length])}var I0=()=>{let n=document.activeElement;(n&&n.tagName==="BUTTON"&&n.offsetParent?n:Ks)?.click()};addEventListener("pointerover",n=>{let e=n.target.closest?.("button:is("+P0+")");e&&n.pointerType==="mouse"&&e!==Ks&&cf(e)});addEventListener("keydown",n=>{if(!U("load").hidden||g.mode==="play"||g.mode==="dead"||n.target.tagName==="INPUT"&&n.target.type!=="range")return;let e={ArrowDown:1,KeyS:1,ArrowUp:-1,KeyW:-1,...g.mode==="menu"&&{ArrowRight:1,KeyD:1,ArrowLeft:-1,KeyA:-1}}[n.code];e?(n.preventDefault(),Rd(e)):(n.code==="Enter"||n.code==="Space")&&document.activeElement.tagName!=="BUTTON"&&!n.repeat&&(n.preventDefault(),I0())});var Ym=0;function Zb(){let n=navigator.getGamepads&&[...navigator.getGamepads()].find(r=>r&&r.connected);if(!n)return;let e=r=>n.buttons[r]?.pressed,t=n.axes[1]||0,i=n.axes[0]||0,s=e(13)||t>.6?1:e(12)||t<-.6?2:e(15)||i>.6?3:e(14)||i<-.6?4:e(0)?5:e(1)?6:e(9)?7:0;if(s!==Ym&&(Ym=s,!!s)){if(!U("load").hidden){$i&&$i();return}if(s<3)Rd(s===1?1:-1);else if(s<5){let r=document.activeElement;g.mode==="hangar"?ma(s===3?1:-1):r&&r.type==="range"?(s===3?r.stepUp(2):r.stepDown(2),r.oninput()):Rd(s===3?1:-1)}else s===5?I0():(s===7&&(wd=!0),Sa())}}var L0=["nick","menu","pause","over","sett","hangar","recs"],Qn=(n,e)=>{L0.forEach(t=>U(t).hidden=t!==n),U("hud").hidden=!e,cf(n&&U(n).querySelector(".mi,.cta"),!0)};function uf(n){U("sc").hidden=U("sp").querySelectorAll(".lab,.bar").hidden=!n,document.querySelectorAll("#sp .lab,#sp .bar").forEach(e=>e.hidden=!n),document.body.classList.toggle("pc",!(en||pa)),document.querySelectorAll(".touch").forEach(e=>e.hidden=!n||!(en||pa))}var pa=!1;addEventListener("touchstart",()=>{pa||(pa=!0,g.mode==="play"&&uf(!0))},{passive:!0});function ba(n){lr(),g.daily=n===!0?go():"",Rc(),$b(),U("cr").hidden=!!g.daily,g.goals=w0(),U("specN").textContent=ne(di().sp[0]),g.mode="play",g.bossDone=!1,Qn("",!0),uf(!0),U("boss").hidden=!0,Ms.fire=Ms.boost=Ms.edge=!1,po=0,tr(Qi(),g.daily?"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F":"\u041F\u043E\u0435\u0445\u0430\u043B\u0438",g.daily?"\u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435":ne("\u043F\u0440\u043E\u043B\u0435\u0442\u0438 {0} \u043A\u043E\u043B\u0435\u0446 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0430\u0445\u0430",fo)),Ts.style.cursor="none"}function xo(){ff(),U("best").textContent=ne("\u041B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B, \u0441\u0431\u0438\u0432\u0430\u0439 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0441\u0442\u0430\u0432\u044C \u0440\u0435\u043A\u043E\u0440\u0434\u044B."),U("crM").textContent=Et(V.cr),U("who").textContent=V.name,U("playI").textContent=ne(di().name)+" \xB7 "+ne(di().sp[0]),U("dayI").textContent=nr()?Et(nr()):ne("\u0434\u043E 300 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432"),D0();let n=kt.find(i=>!V.own.includes(i.id));U("hangI").textContent=ne("{0} \u0438\u0437 {1}",V.own.length,kt.length),U("hangT").textContent=n?ne("\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439: {0}",ne(n.name)):ne("\u0412\u0441\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B"),U("hangP").style.transform=`scaleX(${n?(tt(1,V.cr/n.price)+tt(1,V.ms/n.need))/2:1})`;let e=vc.find(i=>zn<i[0]),t=(Bd(zn)||[0])[0];U("recI").textContent=zn?Et(zn):"",U("recT0").textContent=e?ne("\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0438 \xAB{0}\xBB: {1}.",ne(e[1]),Et(e[0]-zn)):ne("\u0412\u0441\u0435 \u043C\u0435\u0434\u0430\u043B\u0438 \u0441\u043E\u0431\u0440\u0430\u043D\u044B"),U("recPg").style.transform=`scaleX(${e?(zn-t)/(e[0]-t):1})`}function D0(){let n=86400-rt(Date.now()/1e3)%86400,e=t=>String(t).padStart(2,"0");U("dayP").style.transform=`scaleX(${1-n/86400})`,U("dayT").textContent=ne("\u041D\u043E\u0432\u0430\u044F \u0442\u0440\u0430\u0441\u0441\u0430 \u0447\u0435\u0440\u0435\u0437 {0}",`${e(rt(n/3600))}:${e(rt(n/60)%60)}:${e(n%60)}`)}setInterval(()=>{U("menu").hidden||D0()},1e3);addEventListener("pointermove",n=>{n.pointerType==="mouse"&&!U("menu").hidden&&(U("menu").style.setProperty("--mx",(n.clientX/innerWidth*2-1).toFixed(3)),U("menu").style.setProperty("--my",(n.clientY/innerHeight*2-1).toFixed(3)))});var Cd=[],Pd=!1;function hf(n,e){Cd.push([n,e]),Pd||Id()}function Id(){let n=Cd.shift();if(Pd=!!n,U("toast").classList.toggle("in",Pd),!!n){if(U("toA").textContent=n[0],U("toB").textContent="+"+n[1],!U("load").hidden&&!window.__test){Cd.unshift(n),U("toast").classList.remove("in"),setTimeout(Id,900);return}Qe("buy",.8),setTimeout(()=>{U("toast").classList.remove("in"),setTimeout(Id,350)},3200)}}var Ma=Object.fromEntries($o.map(n=>[n[0],n]));function df(n){let e=V.q.a.map(a=>a.k),t=a=>$o.filter(l=>l[6]<=V.ms&&!e.includes(l[0])&&!e.some(c=>Ma[c][1]===l[1])&&!a.includes(l[0])&&!(l[0]==="secM"&&V.ms>12)&&!(l[0]==="daily"&&(g.daily||!window.RECORDS_URL))),i=t(V.q.h).length?t(V.q.h):t([]),s=i[rt(Math.random()*i.length)],r=rt(V.q.done/6),o=tt(s[4],s[3]*(1+r*.3));return s[0]==="secM"&&(o=tt(12,Ye(s[3],tt(V.ms,3+r)))),o=o>999?Math.round(o/1e3)*1e3:Math.round(o),V.q.h=[...V.q.h,s[0]].slice(-12),{k:s[0],g:o,v:0,r:s[5],w:n&&s[2]!=="s"?1:0}}V.q.a=V.q.a.filter(n=>Ma[n.k]);for(;V.q.a.length<3;)V.q.a.push(df());var U0=n=>ne(Ma[n.k][7],Et(n.g));function $b(){g.qc={},g.qt=[],g.qf=[],g.qk=-99,g.qkc=0,g.qcool=g.qd=g.time=0,g.qclean=0;for(let n of V.q.a)Ma[n.k][2]!=="s"&&(n.v=n.w=0);ff()}function bn(n,e=1){if(window.__auto&&!window.__test)return;let t=!1;g.qc||(g.qc={}),g.qc[n]=(g.qc[n]||0)+e,V.q.a.forEach((i,s)=>{let r=Ma[i.k];if(r[1]!==n||i.w)return;let o=rt(i.v);i.v=r[2]==="s"?i.v+e:r[2]==="r"?g.qc[n]:Ye(i.v,e),rt(i.v)!==o&&(t=!0),i.v>=i.g&&(V.cr+=i.r,V.q.done++,hf(U0(i),i.r),V.q.a[s]=df(g.mode==="play"),ln(),t=!0)}),t&&ff()}function ff(){for(let n of document.querySelectorAll(".qs"))n.replaceChildren(...V.q.a.map(e=>{let t=document.createElement("div"),i=document.createElement("span"),s=document.createElement("b"),r=document.createElement("i"),o=document.createElement("i"),a=document.createElement("small");return t.className="q",i.textContent=U0(e),s.textContent="+"+e.r,r.className="pg",o.style.transform=`scaleX(${tt(1,e.v/e.g)})`,r.append(o),a.textContent=e.w?ne("\u0441\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u043F\u043E\u043B\u0451\u0442\u0430"):Et(rt(tt(e.v,e.g)))+" / "+Et(e.g),t.append(i,s,r,a),t}))}function Jb(n){g.time+=n,g.qd+=g.v*n*6,g.boosting&&(g.qb=(g.qb||0)+n),g.qcool=g.hot?0:g.qcool+n,(g.time-(g.qtick||0)>.5||g.time<(g.qtick||0))&&(g.qtick=g.time,bn("dist",g.qd),g.qd=0,g.qb&&(bn("boost",g.qb),g.qb=0),bn("cool",rt(g.qcool)),bn("score",g.score))}function vo(){g.daily="",Rc(),g.goals=[],g.mode="menu",Qn("menu",!1),xo(),!V.name&&_c&&U("load").hidden&&(!window.__test||window.__splash)&&gf(),Ts.style.cursor=""}function Cc(){g.mode==="play"&&(g.mode="pause",Qn("pause",!1),Ts.style.cursor="",ji&&ji.gain.setTargetAtTime(0,gt.currentTime,.05),Ac())}function N0(){g.mode="play",Qn("",!0),uf(!0),Ts.style.cursor="none",jl=0}function Qs(n,e){n.replaceChildren(...e.map(t=>{let i=document.createElement("div");return t.forEach(s=>{let r=document.createElement("span");r.textContent=lo(s),i.append(r)}),i}))}function F0(){g.mode="over";let n=g.daily,e=g.score,t=n?nr():zn,i=e>t;V.lastD=Date.now();let s=0;n?(V.day.d!==n&&(V.day={d:n,p:0,n:0}),V.day.n++,e>0&&!V.due.includes(n)&&V.due.push(n),bn("daily"),e>V.day.p&&(V.day.p=e,V.day.s=g.sector)):(i&&(zn=e,ql()),e>0&&(V.top.push({p:e,s:g.sector,k:di().name,d:V.lastD}),V.top.sort((l,c)=>c.p-l.p),V.top=V.top.slice(0,10)),s=V.top.findIndex(l=>l.d===V.lastD)+1),n||(V.cr+=g.cry),ln(),Kl={d:n||0,p:e,s:g.sector},Kb();let r=Bd(e),o=vc.find(l=>e<l[0]),a=V.riv.filter(l=>l.d===(n||0)&&l.p>=e).sort((l,c)=>l.p-c.p)[0];U("ovT").textContent=i?ne(n?"\u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F!":"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!"):n?ne("\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F"):s?ne("{0}-\u0435 \u043C\u0435\u0441\u0442\u043E \u0432 \u0442\u0432\u043E\u0451\u043C \u0442\u043E\u043F\u0435",s):ne("\u041A\u043E\u0440\u0430\u0431\u043B\u044C \u0441\u0431\u0438\u0442"),U("ovS").textContent=Et(e),U("ovP").textContent=(i?t?ne("\u041B\u0443\u0447\u0448\u0435 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E \u043D\u0430 {0}.",Et(e-t)):ne("\u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442."):ne("\u0414\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u043B\u043E {0}.",Et(t-e+1)))+(a?ne(" \u0412\u043F\u0435\u0440\u0435\u0434\u0438 {0}: {1}.",a.n,Et(a.p)):""),U("ovM2").textContent=(r?ne("\u041C\u0435\u0434\u0430\u043B\u044C: {0}. ",ne(r[1])):"")+(o?ne("\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0438 \xAB{0}\xBB: {1}.",ne(o[1]),Et(o[0]-e)):""),U("ovM2").style.color=r?r[2]:"",Qs(U("ovR"),[...Object.keys(la).filter(l=>g.tally[l]).map(l=>[la[l][0],"\xD7 "+g.tally[l].n,Et(g.tally[l].p)])]),U("ovC").textContent=n?ne("\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B \u0437\u0430 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F \u043F\u043E\u043B\u0443\u0447\u0430\u0442 6 \u043B\u0443\u0447\u0448\u0438\u0445 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443: 300, 250, 200, 150, 100 \u0438 50."):ne("\u0421\u0435\u043A\u0442\u043E\u0440 {0}. \u041B\u0443\u0447\u0448\u0438\u0439 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \xD7{1}. \u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432: +{2}, \u0432\u0441\u0435\u0433\u043E {3}.",g.sector,g.maxM,g.cry,Et(V.cr)),Qn("over",!1),Ts.style.cursor=""}var wi=(window.RECORDS_URL||"").replace(/\/$/,""),Kl=null;V.wait||(V.wait={});V.riv=[];var _o=async(n,e)=>{let t=new AbortController,i=setTimeout(()=>t.abort(),9e3);try{let s=await fetch(wi+n,{...e,signal:t.signal});if(!s.ok)throw{st:s.status,b:await s.json().catch(()=>({}))};return await s.json()}finally{clearTimeout(i)}};async function O0(n){let e=n.d||"all";if(!wi||!(n.p>0)||(V.wait[e]?.p>=n.p||(V.wait[e]={p:n.p,s:n.s}),ln(),!V.name))return null;let t=null;for(let i of Object.keys(V.wait)){if(i!=="all"&&Date.now()>Date.parse(i)+864e5+6e5){delete V.wait[i];continue}let s=V.wait[i],r=await _o("/score",{method:"POST",body:JSON.stringify({id:V.id,n:V.name,d:i,p:s.p,s:s.s})}).catch(o=>{throw o.st===400?(delete V.wait[i],ln()):o.st===409&&k0(),o});V.wait[i]===s&&delete V.wait[i],i===e&&(t=r)}return ln(),pf(),t}var Ld=[300,250,200,150,100,50],ud=!1;async function B0(){if(!(!wi||ud)){ud=!0;try{for(let n of[...V.due]){if(Date.now()<Date.parse(n)+864e5+12e5)continue;let{me:e}=await _o("/top?d="+n+"&id="+V.id);V.due=V.due.filter(i=>i!==n);let t=e&&Ld[e.place-1]||0;V.cr+=t,ln(),t&&hf(ne("\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F: \u043C\u0435\u0441\u0442\u043E {0}",e.place),t),U("menu").hidden||xo()}}catch{}ud=!1}}async function pf(){if(wi){B0();try{let n=go(),[e,t]=await Promise.all(["all",n].map(s=>_o("/top?d="+s+"&id="+V.id))),i=(s,r)=>s.top.filter(o=>!o.me).map(o=>({n:o.n,p:o.p,s:o.s,d:r}));V.riv=[...i(e,0),...i(t,n)]}catch{}}}async function Kb(){let n=U("ovN"),e=Kl;if(n.hidden=!wi||!V.name||!e||!(e.p>0),n.hidden)return;let t=U("ovL");t.textContent=ne("\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u2026");try{let i=await O0(e);i&&Kl===e&&(t.textContent=ne("\u041C\u0435\u0441\u0442\u043E \u0441\u0440\u0435\u0434\u0438 \u0432\u0441\u0435\u0445 \u0438\u0433\u0440\u043E\u043A\u043E\u0432: {0}",i.place))}catch{Kl===e&&V.name&&(t.textContent=ne("\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u0437\u0436\u0435."))}}var xc=()=>Ye(0,(V.nameT||0)+864e5-Date.now());async function mf(n){if(n=n.normalize("NFKC").replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2060-\u2069<>]/g,"").replace(/\s+/g," ").trim().slice(0,16),!n)return ne("\u0412\u0432\u0435\u0434\u0438 \u0438\u043C\u044F");if(n===V.name)return"";if(V.name&&xc())return ne("\u0421\u043D\u043E\u0432\u0430 \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043C\u044F \u043C\u043E\u0436\u043D\u043E \u0447\u0435\u0440\u0435\u0437 {0}",Dd(xc()));let e=!wi;if(wi)try{await _o("/name",{method:"POST",body:JSON.stringify({id:V.id,n})}),e=!0}catch(t){if(t.st===409)return ne("\u042D\u0442\u043E \u0438\u043C\u044F \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442\u043E. \u041F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0434\u0440\u0443\u0433\u043E\u0435.");if(t.st===429)return V.nameT=Date.now()+t.b.left-864e5,V.name||(V.name=t.b.n,V.nameOk=1),ln(),ne("\u0421\u043D\u043E\u0432\u0430 \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043C\u044F \u043C\u043E\u0436\u043D\u043E \u0447\u0435\u0440\u0435\u0437 {0}",Dd(t.b.left));if(V.name)return ne("\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C.")}return V.name&&(V.nameT=Date.now()),V.name=n,V.nameOk=e?1:0,ln(),xo(),e&&H0(),""}var Dd=n=>{let e=Math.ceil(n/6e4);return rt(e/60)+":"+String(e%60).padStart(2,"0")},z0=!1;function k0(){z0=!0,V.name="",V.nameOk=0,V.nameT=0,ln(),!U("menu").hidden&&U("load").hidden&&gf(ne("\u042D\u0442\u043E \u0438\u043C\u044F \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442\u043E. \u041F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0434\u0440\u0443\u0433\u043E\u0435."))}async function jb(){if(!(!wi||!V.name||V.nameOk))try{await _o("/name",{method:"POST",body:JSON.stringify({id:V.id,n:V.name})}),V.nameOk=1,ln(),H0()}catch(n){n.st===409?k0():n.st===429&&(V.name=n.b.n,V.nameOk=1,ln(),xo())}}async function H0(){let n=V.top[0],e=go(),t=nr();n&&!(V.wait.all?.p>=n.p)&&(V.wait.all={p:n.p,s:n.s||1}),t&&!(V.wait[e]?.p>=t)&&(V.wait[e]={p:t,s:V.day.s||1}),ln();for(let[i,s]of Object.entries(V.wait))try{await O0({d:i==="all"?0:i,p:s.p,s:s.s})}catch{}}function gf(n=""){Qn("nick",!1),U("nickE").textContent=n||(z0?ne("\u042D\u0442\u043E \u0438\u043C\u044F \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442\u043E. \u041F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0434\u0440\u0443\u0433\u043E\u0435."):"");let e=U("nickI");e.value=ne("\u041F\u0438\u043B\u043E\u0442")+" "+(1e3+rt(Math.random()*9e3)),e.focus(),e.select()}function V0(){let n=xc(),e=U("nameI");document.activeElement!==e&&(e.value=V.name),e.disabled=U("nameB").disabled=n>0,U("nameN").classList.remove("bad"),U("nameN").textContent=n?ne("\u0421\u043D\u043E\u0432\u0430 \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043C\u044F \u043C\u043E\u0436\u043D\u043E \u0447\u0435\u0440\u0435\u0437 {0}",Dd(n)):ne("\u0418\u043C\u044F \u0432\u0438\u0434\u044F\u0442 \u0432\u0441\u0435 \u0438\u0433\u0440\u043E\u043A\u0438. \u041C\u0435\u043D\u044F\u0442\u044C \u0435\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0437 \u0432 \u0441\u0443\u0442\u043A\u0438.")}async function Qb(n,e){Qs(e,[["\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u2026"]]);try{let{top:t,me:i}=await _o("/top?d="+(n||"all")+"&id="+V.id);if((qi?go():0)!==n)return;let s=t.map((r,o)=>[o+1+". "+r.n,n&&Ld[o]?ne("+{0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432",Ld[o]):ne("\u0441\u0435\u043A\u0442\u043E\u0440 {0}",r.s),Et(r.p)]);i&&!t.some(r=>r.me)&&s.push([i.place+". "+V.name,"",Et(i.best)]),Qs(e,s.length?s:[["\u041F\u043E\u043A\u0430 \u043D\u0438\u043A\u043E\u0433\u043E. \u0411\u0443\u0434\u044C \u043F\u0435\u0440\u0432\u044B\u043C."]]),[...e.children].forEach((r,o)=>r.classList.toggle("me",!!(t[o]?.me||i&&o===t.length)))}catch{Qs(e,[["\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C."]])}}var ce={scene:null,yaw:-.75,vy:.12,drop:0,idle:0,tab:0,pv:null},hd=(...n)=>new L(...n);function eM(){let n=ce.scene=new ds,[e,t]=wm(),i=new Ce(e,Mc(Gd,.06,.7,{roughness:.62,metalness:.35},.38));n.add(i,new Ce(t,In())),i.receiveShadow=i.castShadow=!0;let s=new ds;s.add(new Ce(new _n(44,15,50),new fn({color:2369324,side:dn})));for(let x of[-11,0,11])for(let p of[-12,0,12]){let f=new Ce(new _n(6,.2,2),new fn({color:new _e(7,6.2,5)}));f.position.set(x,7,p),s.add(f)}{let x=new Ce(new _n(26,11,.2),new fn({color:new _e(.9,1.1,1.5)}));x.position.z=-24,s.add(x)}let r=new zs(wn);n.environment=r.fromScene(s,.03).texture,n.environmentIntensity=.75;let o=new Ce(mo.geometry,Yd);o.frustumCulled=!1,o.renderOrder=-10;let a=new Wt;a.add(r0.clone(),Zd.clone()),a.position.set(1e3,900,-5200),n.add(o,a),ce.sky=o;for(let x=0;x<2;x++){let[p,f]=Kh(0),_=new Wt;_.add(new Ce(p,new yi({vertexColors:!0,roughness:.8,emissive:2765888,emissiveIntensity:.7})),new Ce(f,In())),_.scale.setScalar(x?34:60),_.position.set(x?60:-70,x?46:22,x?-300:-240),_.rotation.y=x?1.1:-1.9,n.add(_)}let l=new Ll(16770756,950,60,.75,.6,1.8);l.position.set(9,14,10),l.target.position.set(0,2,0),sr&&(l.castShadow=!0,l.shadow.mapSize.set(ua,ua),l.shadow.bias=-4e-4,l.shadow.normalBias=.07,l.shadow.camera.near=4,l.shadow.camera.far=45);let c=new Yr(8830207,2.6);c.position.set(-6,9,-22),n.add(l,l.target,c,new Go(13621478,3812384,.5));for(let[x,p,f,_,M]of[[-15,9,6,16756848,260],[15,9,-10,16756848,220],[0,4,16,12375295,130]]){let b=new Vs(_,M,40,1.8);b.position.set(x,p,f),n.add(b)}let u=ce.turn=new Wt;u.position.y=2.62,ce.h=new Ce(Ei.geometry,Ss),ce.g=new Ce(Ei.geometry,In()),ce.w=new Ce(Ei.geometry,oc),ce.w.renderOrder=3,ce.g.material.color.setScalar(.4),ce.h.castShadow=ce.h.receiveShadow=!0,u.add(ce.h,ce.g,ce.w),n.add(u);let h=new yi({vertexColors:!0,roughness:.82,metalness:0}),m=new yi({vertexColors:!0,roughness:.55,metalness:0}),d=new yi({vertexColors:!0,roughness:.08,metalness:.8,envMapIntensity:2.5}),v=(x,p,f,_,M)=>{let b=pm(x),P=new Wt,A=new Ce(b.head,m),R=new Ce(b.body,h);return R.castShadow=R.receiveShadow=A.castShadow=A.receiveShadow=!0,A.position.set(...b.neck),A.rotation.x=-b.lean,P.add(R,A),b.extra&&P.add(new Ce(b.extra,x.pose==="helmet"?d:In())),P.position.set(p,f,_),P.rotation.y=M,P.scale.setScalar(1.3),n.add(P),{m:P,h:A,y:f,tilt:A.rotation.x,look:x.look||.5}};ce.men=[v({pose:"helmet",suit:12866847,trim:2303532,skin:14263166,hair:3810839,eye:4156282,boot:1841948,beard:0,vest:1,seed:3},5.3,.56,7.2,_t-.5),v({pose:"tablet",suit:3100523,trim:14714410,skin:15120278,hair:8016432,eye:4877114,boot:3812126,hat:"cap",hatc:14714410,ears:0,vest:1,seed:8},11,0,-2.2,_t+1.1),v({pose:"kneel",suit:5001544,trim:14201372,skin:11565653,hair:1380623,eye:2890768,boot:2761504,hat:"hard",hatc:15251484,gog:1,beard:.5,vest:1,seed:5,look:.06},3.75,.56,3.2,.95),v({pose:"hips",suit:4609114,trim:14278112,skin:9067068,hair:1051658,eye:2364940,boot:2499103,hat:"hard",hatc:15790056,ears:12728854,vest:1,seed:12},12.6,0,6.4,_t+.75)],ce.arc=new Vs(10473727,0,9,1.6);{let x=ce.men[2].m;x.updateMatrixWorld(),ce.tip=hd(.01,.86,-.745).applyMatrix4(x.matrixWorld)}ce.arc.position.copy(ce.tip),n.add(ce.arc);{let p=new pt;p.setAttribute("position",new Ft(new Float32Array(180),3)),ce.sp=new Hr(p,new Ho({size:.05,color:new _e(9,4.6,1.6),transparent:!0,blending:Xn,depthWrite:!1})),ce.sp.frustumCulled=!1,ce.sv=Array.from({length:60},()=>({l:0,p:hd(0,-9,0),v:hd(0,0,0)})),n.add(ce.sp)}ce.side=[-1,1].map(x=>{let p=new Wt;return p.add(new Ce(Ei.geometry,Ss),new Ce(Ei.geometry,In()),new Ce(Ei.geometry,oc)),p.children[0].castShadow=p.children[0].receiveShadow=!0,p.children[1].material.color.setScalar(.35),p.position.set(x*15.2,1.7,-14.5),p.rotation.y=x*-.55+_t,p.scale.setScalar(.72),n.add(p),p})}var tM=new qt({transparent:!0,depthWrite:!1,blending:Xn,uniforms:{t:cn.time},vertexShader:"varying vec3 n,v,w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 m=viewMatrix*q;n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 n,v,w;uniform float t;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float s=.55+.45*sin(w.y*46.-t*5.),b=smoothstep(.93,1.,sin(w.y*1.6-t*1.7));gl_FragColor=vec4(vec3(.1,.5,1.)*(pow(f,2.)*1.2+.02)*s*(.92+.08*sin(t*37.))+vec3(.25,.7,1.)*b*.1,1.);}"}),Zm=(n,e,t,i)=>{n.material=i?Ss:tM,n.castShadow=i,e.visible=t.visible=i};function nM(){Zm(ce.h,ce.g,ce.w,V.own.includes(kt[jn].id)),ce.side.forEach((t,i)=>Zm(...t.children,V.own.includes(kt[(jn+(i?1:kt.length-1))%kt.length].id)));let n=kt[jn],e=vd(n,ce.pv??(V.paint[n.id]||0));ce.h.geometry=e.hull,ce.g.geometry=e.glow,ce.w.geometry=e.glass,ce.side.forEach((t,i)=>{let s=vd(kt[(jn+(i?1:kt.length-1))%kt.length]);t.children[0].geometry=s.hull,t.children[1].geometry=s.glow,t.children[2].geometry=s.glass})}function iM(n){cn.time.value+=n;let e=cn.time.value,t=Pe.aspect<1;ce.idle+=n,ce.drag||(ce.yaw+=ce.vy*n,ce.vy=sn(ce.vy,ce.idle>2.5?.22:0,1.6,n)),ce.drop=sn(ce.drop,0,5,n),ce.turn.rotation.y=ce.yaw+_t+ce.drop*.25,ce.turn.position.y=2.62+ce.drop,ce.men.forEach((i,s)=>{let r=je(e*1.5+s*1.7);i.m.position.y=i.y,i.m.scale.set(1.3+r*.003,1.3+r*.002,1.3+r*.006),i.h.rotation.y=sn(i.h.rotation.y,je(e*.31+s*2.1)>.1?je(e*.43+s*5)*i.look:0,2.2,n),i.h.rotation.x=i.tilt+je(e*.7+s)*.04+(s===1?-.28:0)});{let i=je(e*.9)>-.2;ce.arc.intensity=i?6*(.5+At()*.9):0,ce.men[2].m.children[2].visible=i&&At()>.15;let s=ce.sp.geometry.attributes.position,r=i?2:0;ce.sv.forEach((o,a)=>{o.l-=n,o.l<=0&&r-- >0&&(o.l=.25+At()*.5,o.p.copy(ce.tip),o.v.set((At()-.5)*2.4,At()*2.2,(At()-.5)*2.4)),o.l>0?(o.v.y-=9*n,o.p.addScaledVector(o.v,n),o.p.y<.6&&o.v.y<0&&(o.v.y*=-.4,o.p.y=.6),s.setXYZ(a,o.p.x,o.p.y,o.p.z)):s.setXYZ(a,0,-50,0)}),s.needsUpdate=!0}Pe.position.set(t?0:1.5+je(e*.17)*.8,t?8.6:6.6+je(e*.23)*.3,t?21.5:18.5),Pe.up.set(0,1,0),De.set(t?0:-4.6,t?-1.6:3,0),Pe.lookAt(De),Pe.fov=t?62:50,window.__cam&&window.__cam(Pe,ce),Pe.updateProjectionMatrix(),Pe.updateMatrixWorld(),ce.sky.position.copy(Pe.position),bc.value=0,Ac(),ji&&ji.gain.setTargetAtTime(0,gt.currentTime,.1)}{let n=0,e=U("hangar");e.addEventListener("pointerdown",t=>{t.target.closest("button,.bot")||(ce.drag=!0,n=t.clientX,e.setPointerCapture(t.pointerId))}),e.addEventListener("pointermove",t=>{if(!ce.drag)return;let i=(t.clientX-n)*.009;n=t.clientX,ce.yaw+=i,ce.vy=i*30,ce.idle=0});for(let t of["pointerup","pointercancel"])e.addEventListener(t,()=>{ce.drag=!1,ce.idle=0})}var jn=0;function G0(){lr(),g.daily="",Rc(),ce.scene||eM(),g.mode="hangar";for(let n of zd)hi[n].value.set(...yc[0][n]);jn=Ye(0,kt.findIndex(n=>n.id===V.ship)),ce.pv=null,ce.drop=3,ho=!0,Qn("hangar",!1),ws(),Ts.style.cursor="",Ac()}function ws(){let n=kt[jn],e=V.own.includes(n.id),t=V.ship===n.id,i=(m,d,v)=>{let x=document.createElement(m);return d!==void 0&&(x.textContent=lo(d)),v&&(x.className=v),x};nM(),U("crH").textContent=Et(V.cr),U("hN").textContent=ne(n.name),U("hC").textContent=ne("{0} \u0438\u0437 {1}",jn+1,kt.length),U("hA").textContent=ne(n.about),U("hSp").textContent=ne(n.sp[0])+": "+ne(n.sp[1]),["gt0","gt1","gt2"].forEach((m,d)=>U(m).setAttribute("aria-pressed",ce.tab===d)),U("gp0").hidden=ce.tab!==0,U("ups").hidden=ce.tab!==1,U("gp2").hidden=ce.tab!==2,U("hS").replaceChildren(...[["\u0429\u0438\u0442",n.hp/180],["\u0423\u0440\u043E\u043D",n.dmg/1.9],["\u041C\u0430\u043D\u0451\u0432\u0440",n.turn/1.45],["\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C",(n.v-.7)/.5],["\u0424\u043E\u0440\u0441\u0430\u0436",n.en/1.6],["\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0435 \u043F\u0443\u0448\u043A\u0438",.8/n.heat]].map(([m,d])=>{let v=i("div"),x=i("div",void 0,"bar"),p=i("i");return p.style.width=d*100+"%",x.append(p),v.append(i("span",m),x),v}));let s=U("hB"),r=t0(n),o=V.cr>=n.price;s.textContent=t?ne("\u0412\u044B\u0431\u0440\u0430\u043D"):e?ne("\u0412\u044B\u0431\u0440\u0430\u0442\u044C"):ne("\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 {0}",Et(n.price)),s.disabled=t||!e&&!(r&&o),U("hGo").disabled=!e,U("hGo").textContent=ne(e?"\u041B\u0435\u0442\u0435\u0442\u044C":"\u0417\u0430\u043A\u0440\u044B\u0442"),U("hL2").hidden=e,e||U("hL2").replaceChildren(...[[r,hb[n.need],ne("\u0441\u0435\u043A\u0442\u043E\u0440 {0} \u0438\u0437 {1}",tt(V.ms,n.need),n.need)],[o,"\u041D\u0430\u043A\u043E\u043F\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B",ne("{0} \u0438\u0437 {1}",Et(tt(V.cr,n.price)),Et(n.price))]].map(([m,d,v])=>{let x=i("div",void 0,m?"ok":"");return x.append(i("b",m?"\u2713":"\u2022"),i("span",d),i("em",v)),x})),U("hN").classList.toggle("lk",!e),U("ups").replaceChildren(...ub.map(([m,d,v])=>{let x=ga(n),p=x[m],f=i("button",void 0,"opt up"),_=i("span",d),M=i("i",void 0,"pips");f.id="u-"+m;for(let b=0;b<zl;b++)M.append(i("u",void 0,b<p?"on":""));return _.append(i("small",v),M),f.append(_,i("em",p>=zl?"\u041C\u0430\u043A\u0441.":Et(Qh(p,n)))),f.disabled=p>=zl||!e||V.cr<Qh(p,n),f.onclick=()=>{let b=Qh(x[m],n);if(x[m]>=zl||!e||V.cr<b)return;let P=pd(x[m]);V.cr-=b,x[m]++,ln(),Qe("buy",.9),pd(x[m])!==P&&(ce.drop=.8),ws()},f}));let a=V.paint[n.id]||0,l=ce.pv??a;U("pnt").replaceChildren(...aa.map(([m,d,v,x],p)=>{let f=i("button",void 0,"sw"),_=M=>"#"+new _e(M).getHexString();return f.id="p-"+p,f.style.background=`linear-gradient(135deg,${_(p?d:n.W)} 58%,${_(p?v:n.O)} 58%)`,f.setAttribute("aria-label",ne(m)),f.setAttribute("aria-pressed",l===p),f.onclick=()=>{ce.pv=p,e&&V.pown.includes(p)&&(V.paint[n.id]=p,ln()),ws()},f}));let c=aa[l],u=V.pown.includes(l),h=U("pB");U("pN").textContent=ne(c[0]),h.hidden=u&&(a===l||!e),h.textContent=e?ne(V.cr>=c[3]?"\u041A\u0443\u043F\u0438\u0442\u044C \u043A\u0440\u0430\u0441\u043A\u0443 \u0437\u0430 {0}":"\u041D\u0443\u0436\u043D\u043E {0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432",c[3]):ne("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u0443\u043F\u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C"),h.disabled=!e||V.cr<c[3]}U("pB").onclick=()=>{let n=ce.pv,e=aa[n];!e||V.pown.includes(n)||V.cr<e[3]||(V.cr-=e[3],V.pown.push(n),V.paint[kt[jn].id]=n,ln(),Qe("buy",.9),ws())};[0,1,2].forEach(n=>U("gt"+n).onclick=()=>{ce.tab=n,ws()});U("hB").onclick=()=>{let n=kt[jn];if(!V.own.includes(n.id)){if(V.cr<n.price||!t0(n))return;V.cr-=n.price,V.own.push(n.id),Qe("buy",1),ce.drop=1.2}V.ship=n.id,ln(),ws()};var ma=n=>{jn=(jn+n+kt.length)%kt.length,ce.pv=null,ce.drop=4,ws()};U("hL").onclick=()=>ma(-1);U("hR").onclick=()=>ma(1);addEventListener("keydown",n=>{g.mode==="hangar"&&(n.code==="ArrowLeft"&&ma(-1),n.code==="ArrowRight"&&ma(1))});addEventListener("click",n=>{n.target.closest("button")&&(lr(),Qe("ui",.5))});var qi=0;function xf(){let n=qi?go():0,e=qi?nr()?[{p:nr()}]:[]:V.top;U("tab0").setAttribute("aria-pressed",!qi),U("tab1").setAttribute("aria-pressed",!!qi),U("tabN").textContent=qi?ne("\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043E\u0434\u0438\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C \xAB\u0421\u0442\u0440\u0438\u0436\xBB \u0431\u0435\u0437 \u043F\u0440\u043E\u043A\u0430\u0447\u043A\u0438. \u041D\u043E\u0432\u0430\u044F \u0431\u0443\u0434\u0435\u0442 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443.")+" "+ne("\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B \u0437\u0430 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F \u043F\u043E\u043B\u0443\u0447\u0430\u0442 6 \u043B\u0443\u0447\u0448\u0438\u0445 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443: 300, 250, 200, 150, 100 \u0438 50."):"",Qs(U("recT"),e.length?e.map((t,i)=>[i+1+". "+Et(t.p),t.s?ne("\u0441\u0435\u043A\u0442\u043E\u0440 {0}, {1}",t.s,ne(t.k)):qi?ne("\u043F\u043E\u043F\u044B\u0442\u043E\u043A: {0}",V.day.n):"\u0438\u0437 \u043F\u0440\u043E\u0448\u043B\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438",(Bd(t.p)||[0,""])[1]]):[["\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E. \u0421\u043B\u0435\u0442\u0430\u0439 \u0445\u043E\u0442\u044F \u0431\u044B \u0440\u0430\u0437."]]),U("netW").hidden=!wi,wi&&Qb(n,U("netT")),Qs(U("recP"),Object.values(la).map(([t,i])=>[t,Et(i)])),Qs(U("recM"),vc.map(([t,i])=>[i,Et(t)])),Qn("recs",!1)}var W0="menu";function Sa(){if(!U("nick").hidden)return!0;if(g.mode==="play")Cc();else if(!U("sett").hidden)X0();else if(!U("recs").hidden)Qn("menu",!1);else if(g.mode==="pause")N0();else if(g.mode==="over"||g.mode==="hangar")vo();else return!1;return!0}window.gameBack=Sa;window.gamePause=Cc;var sM=[["q","\u0413\u0440\u0430\u0444\u0438\u043A\u0430"],["vm","\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0438"],["vs","\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u0437\u0432\u0443\u043A\u043E\u0432"],["auto","\u0410\u0432\u0442\u043E\u043E\u0433\u043E\u043D\u044C \u043F\u043E \u0446\u0435\u043B\u0438"],["invert","\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u0432\u0432\u0435\u0440\u0445/\u0432\u043D\u0438\u0437"]],$m={auto:"\u0410\u0432\u0442\u043E",low:"\u041D\u0438\u0437\u043A\u0430\u044F",mid:"\u0421\u0440\u0435\u0434\u043D\u044F\u044F",high:"\u0412\u044B\u0441\u043E\u043A\u0430\u044F"};function Ud(){V0(),U("langs").replaceChildren(...Xs.map(([n,e])=>{let t=document.createElement("button");return t.id="l-"+n,t.lang=n,t.textContent=e,t.setAttribute("aria-pressed",Ke.lang===n),t.onclick=()=>{Ke.lang=n,ql(),_f(),Ud(),U("l-"+n).focus({focusVisible:!1})},t})),U("opts").replaceChildren(...sM.map(([n,e])=>{if(n==="vm"||n==="vs"){let s=document.createElement("label"),r=document.createElement("input"),o=document.createElement("em"),a=()=>{o.textContent=Ke[n]?Ke[n]+"%":ne("\u0412\u044B\u043A\u043B"),r.style.setProperty("--p",Ke[n]+"%")};s.className="opt vol",r.type="range",r.min=0,r.max=100,r.step=5,r.value=Ke[n],r.id="o-"+n,r.setAttribute("aria-label",ne(e)),a(),r.oninput=()=>{Ke[n]=+r.value,lr(),_0(),a(),ql()},r.onchange=()=>{n==="vs"&&Qe("ring",.8)};let l=document.createElement("span");return l.textContent=ne(e),s.append(l,r,o),s}let t=document.createElement("button"),i=document.createElement("em");return t.className="opt",t.id="o-"+n,t.append(ne(e),i),i.textContent=n==="q"?ne($m[Ke.q])+(Ke.q!=="low"!==sr?ne(", \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0438\u0433\u0440\u0443"):""):ne(Ke[n]?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B"),n!=="q"&&t.setAttribute("aria-pressed",Ke[n]),t.onclick=()=>{if(n==="q"){let s=Object.keys($m);Ke.q=s[(s.indexOf(Ke.q)+1)%4],Wi=1,da()}else Ke[n]=!Ke[n];ql(),Ud(),U("o-"+n).focus({focusVisible:!1})},t}))}var vf=n=>{W0=n,Ud(),Qn("sett",!1)},X0=()=>Qn(W0,!1);U("play").onclick=()=>ba();U("dayB").onclick=()=>ba(!0);U("again").onclick=()=>ba(!!g.daily);U("resume").onclick=N0;U("pauseB").onclick=Sa;U("toMenu").onclick=U("ovM").onclick=vo;U("hangB").onclick=U("ovH").onclick=G0;U("hX").onclick=vo;U("hGo").onclick=()=>{let n=kt[jn];V.own.includes(n.id)&&(V.ship=n.id,ln(),ba())};U("recB").onclick=xf;U("tab0").onclick=()=>{qi=0,xf()};U("tab1").onclick=()=>{qi=1,xf()};var ao=!1;U("nickF").onsubmit=async n=>{if(n.preventDefault(),ao)return;ao=!0,U("nickE").textContent=ne("\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u044E \u0438\u043C\u044F\u2026");let e=await mf(U("nickI").value);ao=!1,U("nickE").textContent=e,!e||V.name?(U("nickI").blur(),vo()):(U("nickI").focus(),U("nickI").select())};U("nickI").oninput=()=>U("nickE").textContent="";U("nameF").onsubmit=async n=>{if(n.preventDefault(),ao||U("nameI").value.trim()===V.name)return;ao=!0,U("nameN").textContent=ne("\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u044E \u0438\u043C\u044F\u2026");let e=await mf(U("nameI").value);ao=!1,e||U("nameI").blur(),e&&!xc()?(U("nameN").textContent=e,U("nameN").classList.add("bad")):V0()};U("recX").onclick=()=>Qn("menu",!1);U("setB").onclick=()=>vf("menu");U("setP").onclick=()=>vf("pause");U("setX").onclick=X0;Km==="win"&&(U("quit").hidden=!1,U("quit").onclick=()=>window.close());var Nd=[];{let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),e;for(;e=n.nextNode();){let t=e.nodeValue.trim();/[а-яё]/i.test(t)&&!/SCRIPT|STYLE/.test(e.parentNode.tagName)&&Nd.push([e,t])}for(let t of document.querySelectorAll("[aria-label],[placeholder]"))for(let i of["aria-label","placeholder"]){let s=t.getAttribute(i);s&&/[а-яё]/i.test(s)&&Nd.push([t,s,i])}}function _f(){e0();for(let n of document.querySelectorAll(".logo")){let e=ne("\u0421\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430").split(" "),t=e.pop();n.replaceChildren(...[["a",e.join(" ")],["b",t]].map(([i,s])=>{let r=document.createElement("span");return r.className=i,r.textContent=s+(i==="a"?" ":""),r}))}document.documentElement.lang=Ke.lang,document.title=ne("\u0421\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430");for(let[n,e,t]of Nd)t?n.setAttribute(t,ne(e)):n.nodeValue=n.nodeValue.replace(n.nodeValue.trim(),()=>ne(e));U("keys").textContent=en?ne("\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0440\u0443\u043B\u0438\u0442\u044C. \u0421\u043F\u0440\u0430\u0432\u0430 \u043E\u0433\u043E\u043D\u044C, \u0444\u043E\u0440\u0441\u0430\u0436 \u0438 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C."):ne("WASD \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438: \u043F\u043E\u043B\u0451\u0442. \u041B\u041A\u041C: \u043E\u0433\u043E\u043D\u044C. \u041F\u041A\u041C: \u0444\u043E\u0440\u0441\u0430\u0436. E: \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C. Q: \u043B\u0435\u0442\u0435\u0442\u044C \u0431\u043E\u043A\u043E\u043C. Esc: \u043F\u0430\u0443\u0437\u0430.")+(Km==="win"?ne(" F11: \u043E\u043A\u043D\u043E."):""),U("langB").textContent=Xs[ca][1],Fd=-1,U("goal").textContent="",xo(),g.mode==="pause"&&(U("c0").textContent=Qi(),U("c1").textContent=U("c2").textContent="",U("specN").textContent=ne(di().sp[0]),g.boss&&(U("bossN").textContent=ne(or[g.boss.type].name)))}U("langB").onclick=()=>vf("menu");var Fd=-1,Jm=-1,dd=-1;U("pips").append(...Array.from({length:fo},()=>document.createElement("i")));function rM(){if(U("hud").hidden)return;let n=Math.round(g.v*6);if(n!==Jm&&(U("v").textContent=Jm=n),U("sp").className=g.boosting?"boost":"",g.score!==Fd){U("score").textContent=Et(Fd=g.score);let r=g.goals[0];U("goal").textContent=r?r[2]?ne("\u0434\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 {0}",Et(r[1]-g.score+1)):ne("{0}: \u0435\u0449\u0451 {1}",r[0],Et(r[1]-g.score+1)):g.score?ne("\u0442\u044B \u043B\u0438\u0434\u0435\u0440"):"",U("goal").className=r?"":"gold"}let e=tc();U("mul").textContent="\xD7"+e,U("mulI").style.transform=`scaleX(${e>=jm?1:g.combo%md/md})`,U("cry").textContent=g.cry;let t=di().sp[2];U("specB").style.setProperty("--k",(1-g.spCd/t)*100+"%"),U("specB").classList.toggle("ok",g.spCd<=0);for(let[r,o]of[["bub","pS"],["triple","pT"],["slow","pW"]]){let a=U(o);a.hidden===g[r]>0&&(a.hidden=!(g[r]>0)),g[r]>0&&a.style.setProperty("--w",g[r]/{bub:20,triple:9,slow:6}[r]*100+"%")}U("ht").style.transform=`scaleX(${g.heat/100})`,U("ht").style.background=g.hot?"#ff4b36":g.heat>70?"#ff9a2e":"",U("htL").textContent=ne(g.hot?"\u041F\u0443\u0448\u043A\u0438: \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432":"\u041D\u0430\u0433\u0440\u0435\u0432 \u043F\u0443\u0448\u0435\u043A"),U("fireB").classList.toggle("hot",g.hot),U("hp").style.transform=`scaleX(${g.hp/Lt.hp})`,U("hp").style.background=g.hp<Lt.hp*.3?"#ff4b36":"",U("en").style.transform=`scaleX(${g.en/Lt.tank})`,U("hit").style.opacity=g.hurt;let i=g.hp>0&&g.hp<Lt.hp*.3;U("hud").classList.toggle("low",i),U("hpL").textContent=ne(i?"\u0429\u0438\u0442 \u043D\u0430 \u0438\u0441\u0445\u043E\u0434\u0435":"\u0429\u0438\u0442"),U("htV").textContent=Math.round(g.heat)+"%",U("hpV").textContent=Math.max(0,Math.round(g.hp)),U("enV").textContent=Math.round(g.en/Lt.tank*100)+"%",dd!==g.passed&&(dd=g.passed,[...U("pips").children].forEach((r,o)=>r.classList.toggle("y",o<dd)));let s=U("ret");g.target&&Rt.visible?(Xi(g.target,De).project(Pe),s.removeAttribute("hidden"),s.style.transform=`translate(${(De.x*.5+.5)*innerWidth}px,${(.5-De.y*.5)*innerHeight}px)`,s.setAttribute("class",g.lockT>=1?"lock":""),U("arc").style.strokeDashoffset=264*(1-g.lockT)):s.setAttribute("hidden","")}var jl=0,Wl=0,fd=0,Xl=0;function Ql(n){if(requestAnimationFrame(Ql),window.__test)return;let e=jl?(n-jl)/1e3:1/60;jl=n;let t=St(e,.001,.05);if(!(g.mode==="pause"||g.mode==="over")&&(g.mode!=="play"&&Zb(),yf(t),Ke.q==="auto"&&e<.3&&(Wl+=e,fd++,Wl>1.5))){let i=fd/Wl;Wl=fd=0,Xl>0?Xl--:i<48&&Wi>.5?(Wi=Ye(.5,Wi*(i<32?.78:.88)),Xl=1,da()):i>57&&Wi<1&&!Ql.up&&(Wi=tt(1,Wi*1.08),Xl=4,da(),Wi>=1&&(Ql.up=!0))}}function yf(n){g.mode==="hangar"&&ce.scene?iM(n):qb(n),Fb(n),rM()}wn.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),U("load").classList.remove("rdy"),U("load").textContent=ne("\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0441\u0438\u043B\u0430 \u0438\u0433\u0440\u0443. \u041E\u0442\u043A\u0440\u043E\u0439 \u0435\u0451 \u0437\u0430\u043D\u043E\u0432\u043E."),U("load").hidden=!1,U("load").style.opacity=1});Ht.traverse(n=>{n.isMesh&&n.material.isMeshStandardMaterial&&(n.castShadow=n!==sa&&!bs.getObjectById(n.id),n.receiveShadow=n!==sa,n.material===oc&&(n.castShadow=n.receiveShadow=!1))});window.__g={tx:ne,TEXT:Zo,applyLang:_f,gar:ce,SHIPS:kt,sects:Es,chunks:wc,tr:Zs,buf:oo,inTun:mc,foes0:Kn,fleet:bs,stations:tf,setShip:Jd,drawHangar:ws,placeSect:b0,cam:Pe,pows:Tc,gates:Ec,special:ya,setSector:n=>{g.sector=n,af(!0)},goals:w0,setName:mf,loadRiv:pf,bolts:so,reds:_a,crys:va,I:zt,P:V,BOSS:or,openHangar:G0,gameOver:F0,G:g,S:Ke,FX:Zn,quest:bn,newQuest:df,QUESTS:$o,claim:B0,menuInfo:xo,toast:hf,upOf:ga,tick:yf,start:ba,toMenu:vo,renderer:wn,foes:Kn,haz:kn,ship:Rt,spawnFoe:Md,progress:lf,reset:Rc};_f();da();vo();yf(1/60);pf();jb();$i=()=>{$i=null,lr(),U("load").style.opacity=0,U("load").style.pointerEvents="none",!V.name&&(!window.__test||window.__splash)&&gf(),setTimeout(()=>{U("load").hidden=!0},500)};window.__test&&!window.__splash?($i(),U("load").hidden=!0):(U("load").classList.add("rdy"),U("loadT").textContent=ne("\u0418\u0433\u0440\u0430\u0442\u044C"),U("load").onclick=()=>$i&&$i(),U("loadB").classList.add("in"),addEventListener("keydown",n=>{$i&&(n.preventDefault(),$i())}));requestAnimationFrame(Ql);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
