(()=>{var sg=0,Ff=1,rg=2;var Yp=1,Gh=2,Fi=3,ds=0,dn=1,Pn=2,hs=0,Rr=1,Jn=2,Bf=3,Of=4,og=5,Bs=100,ag=101,lg=102,cg=103,ug=104,hg=200,dg=201,fg=202,pg=203,_u=204,bu=205,mg=206,gg=207,xg=208,vg=209,yg=210,_g=211,bg=212,Mg=213,Sg=214,Mu=0,Su=1,Eu=2,Lr=3,wu=4,Tu=5,Au=6,Ru=7,Zp=0,Eg=1,wg=2,yi=0,Tg=1,Ag=2,Rg=3,Cg=4,Pg=5,Ig=6,Lg=7;var Jp=300,Dr=301,Ur=302,Cu=303,Pu=304,Bl=306,Nr=1e3,ks=1001,Iu=1002,On=1003,Dg=1004;var Pa=1005;var Tn=1006,Oc=1007;var Oi=1008;var Hi=1009,$p=1010,Kp=1011,Ho=1012,Wh=1013,Vi=1014,vi=1015,Xs=1016,Xh=1017,qh=1018,Fr=1020,jp=35902,Qp=1021,em=1022,li=1023,tm=1024,nm=1025,Cr=1026,Br=1027,$o=1028,Yh=1029,im=1030,Zh=1031;var Jh=1033,sl=33776,rl=33777,ol=33778,al=33779,Lu=35840,Du=35841,Uu=35842,Nu=35843,Fu=36196,Bu=37492,Ou=37496,zu=37808,ku=37809,Hu=37810,Vu=37811,Gu=37812,Wu=37813,Xu=37814,qu=37815,Yu=37816,Zu=37817,Ju=37818,$u=37819,Ku=37820,ju=37821,ll=36492,Qu=36494,eh=36495,sm=36283,th=36284,nh=36285,ih=36286;var cl=2300,sh=2301,zc=2302,zf=2400,kf=2401,Hf=2402;var Ug=3200,Ng=3201;var rm=0,Fg=1,us="",Zn="srgb",$r="srgb-linear",Ol="linear",wt="srgb";var dr=7680;var Vf=519,Bg=512,Og=513,zg=514,om=515,kg=516,Hg=517,Vg=518,Gg=519,Gf=35044,$h=35048;var Wf="300 es",zi=2e3,ul=2001,fs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kc=Math.PI/180,hl=180/Math.PI;function Ko(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function un(n,e,t){return Math.max(e,Math.min(t,n))}function Wg(n,e){return(n%e+e)%e}function Hc(n,e,t){return(1-t)*n+t*e}function Ao(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(un(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],m=i[2],d=i[5],v=i[8],x=s[0],p=s[3],f=s[6],y=s[1],M=s[4],b=s[7],P=s[2],A=s[5],R=s[8];return r[0]=o*x+a*y+l*P,r[3]=o*p+a*M+l*A,r[6]=o*f+a*b+l*R,r[1]=c*x+u*y+h*P,r[4]=c*p+u*M+h*A,r[7]=c*f+u*b+h*R,r[2]=m*x+d*y+v*P,r[5]=m*p+d*M+v*A,r[8]=m*f+d*b+v*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,m=a*l-u*r,d=c*r-o*l,v=t*h+i*m+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=m*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vc.makeScale(e,t)),this}rotate(e){return this.premultiply(Vc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vc=new qe;function am(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function dl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xg(){let n=dl("canvas");return n.style.display="block",n}var Xf={};function Fo(n){n in Xf||(Xf[n]=!0,console.warn(n))}function qg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Yg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Zg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ft={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===wt&&(n.r=ki(n.r),n.g=ki(n.g),n.b=ki(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===wt&&(n.r=Pr(n.r),n.g=Pr(n.g),n.b=Pr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===us?Ol:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qf=[.64,.33,.3,.6,.15,.06],Yf=[.2126,.7152,.0722],Zf=[.3127,.329],Jf=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft.define({[$r]:{primaries:qf,whitePoint:Zf,transfer:Ol,toXYZ:Jf,fromXYZ:$f,luminanceCoefficients:Yf,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:qf,whitePoint:Zf,transfer:wt,toXYZ:Jf,fromXYZ:$f,luminanceCoefficients:Yf,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}});var fr,rh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fr===void 0&&(fr=dl("canvas")),fr.width=e.width,fr.height=e.height;let i=fr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=fr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ki(t[i]/255)*255):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jg=0,fl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Ko(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gc(s[o].image)):r.push(Gc(s[o]))}else r=Gc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $g=0,zn=class n extends fs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ks,s=ks,r=Tn,o=Oi,a=li,l=Hi,c=n.DEFAULT_ANISOTROPY,u=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Ko(),this.name="",this.source=new fl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nr:e.x=e.x-Math.floor(e.x);break;case ks:e.x=e.x<0?0:1;break;case Iu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nr:e.y=e.y-Math.floor(e.y);break;case ks:e.y=e.y<0?0:1;break;case Iu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Jp;zn.DEFAULT_ANISOTROPY=1;var Tt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],m=l[1],d=l[5],v=l[9],x=l[2],p=l[6],f=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-x)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+x)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(d+1)/2,P=(f+1)/2,A=(u+m)/4,R=(h+x)/4,C=(v+p)/4;return M>b&&M>P?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=A/i,r=R/i):b>P?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=A/s,r=C/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=R/r,s=C/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-v)*(p-v)+(h-x)*(h-x)+(m-u)*(m-u));return Math.abs(y)<.001&&(y=1),this.x=(p-v)/y,this.y=(h-x)/y,this.z=(m-u)/y,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oh=class extends fs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new zn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new fl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends oh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},pl=class extends zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],m=r[o+0],d=r[o+1],v=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=m,e[t+1]=d,e[t+2]=v,e[t+3]=x;return}if(h!==x||l!==m||c!==d||u!==v){let p=1-a,f=l*m+c*d+u*v+h*x,y=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let P=Math.sqrt(M),A=Math.atan2(P,f*y);p=Math.sin(p*A)/P,a=Math.sin(a*A)/P}let b=a*y;if(l=l*p+m*b,c=c*p+d*b,u=u*p+v*b,h=h*p+x*b,p===1-a){let P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],m=r[o+1],d=r[o+2],v=r[o+3];return e[t]=a*v+u*h+l*d-c*m,e[t+1]=l*v+u*m+c*h-a*d,e[t+2]=c*v+u*d+a*m-l*h,e[t+3]=u*v-a*h-l*m-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),m=l(i/2),d=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=m*u*h+c*d*v,this._y=c*d*h-m*u*v,this._z=c*u*v+m*d*h,this._w=c*u*h-m*d*v;break;case"YXZ":this._x=m*u*h+c*d*v,this._y=c*d*h-m*u*v,this._z=c*u*v-m*d*h,this._w=c*u*h+m*d*v;break;case"ZXY":this._x=m*u*h-c*d*v,this._y=c*d*h+m*u*v,this._z=c*u*v+m*d*h,this._w=c*u*h-m*d*v;break;case"ZYX":this._x=m*u*h-c*d*v,this._y=c*d*h+m*u*v,this._z=c*u*v-m*d*h,this._w=c*u*h+m*d*v;break;case"YZX":this._x=m*u*h+c*d*v,this._y=c*d*h+m*u*v,this._z=c*u*v-m*d*h,this._w=c*u*h-m*d*v;break;case"XZY":this._x=m*u*h-c*d*v,this._y=c*d*h-m*u*v,this._z=c*u*v+m*d*h,this._w=c*u*h+m*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],m=i+a+h;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,m=Math.sin(t*u)/c;return this._w=o*h+this._w*m,this._x=i*h+this._x*m,this._y=s*h+this._y*m,this._z=r*h+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(un(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new L,Kf=new _i,Gi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),La.subVectors(this.max,Ro),pr.subVectors(e.a,Ro),mr.subVectors(e.b,Ro),gr.subVectors(e.c,Ro),ss.subVectors(mr,pr),rs.subVectors(gr,mr),Ps.subVectors(pr,gr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ps.z,Ps.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ps.z,0,-Ps.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ps.y,Ps.x,0];return!Xc(t,pr,mr,gr,La)||(t=[1,0,0,0,1,0,0,0,1],!Xc(t,pr,mr,gr,La))?!1:(Da.crossVectors(ss,rs),t=[Da.x,Da.y,Da.z],Xc(t,pr,mr,gr,La))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ii=[new L,new L,new L,new L,new L,new L,new L,new L],ri=new L,Ia=new Gi,pr=new L,mr=new L,gr=new L,ss=new L,rs=new L,Ps=new L,Ro=new L,La=new L,Da=new L,Is=new L;function Xc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Is.fromArray(n,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),u=i.dot(Is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Kg=new Gi,Co=new L,qc=new L,Wi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Kg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Co.subVectors(e,this.center);let t=Co.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Co,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Co.copy(e.center).add(qc)),this.expandByPoint(Co.copy(e.center).sub(qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Li=new L,Yc=new L,Ua=new L,os=new L,Zc=new L,Na=new L,Jc=new L,Go=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Yc.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),os.copy(this.origin).sub(Yc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ua),a=os.dot(this.direction),l=-os.dot(Ua),c=os.lengthSq(),u=Math.abs(1-o*o),h,m,d,v;if(u>0)if(h=o*l-a,m=o*a-l,v=r*u,h>=0)if(m>=-v)if(m<=v){let x=1/u;h*=x,m*=x,d=h*(h+o*m+2*a)+m*(o*h+m+2*l)+c}else m=r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*l)+c;else m=-r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*l)+c;else m<=-v?(h=Math.max(0,-(-o*r+a)),m=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+m*(m+2*l)+c):m<=v?(h=0,m=Math.min(Math.max(-r,-l),r),d=m*(m+2*l)+c):(h=Math.max(0,-(o*r+a)),m=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+m*(m+2*l)+c);else m=o>0?-r:r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Yc).addScaledVector(Ua,m),d}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let i=Li.dot(this.direction),s=Li.dot(Li)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,s=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,s=(e.min.x-m.x)*c),u>=0?(r=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-m.z)*h,l=(e.max.z-m.z)*h):(a=(e.max.z-m.z)*h,l=(e.min.z-m.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,i,s,r){Zc.subVectors(t,e),Na.subVectors(i,e),Jc.crossVectors(Zc,Na);let o=this.direction.dot(Jc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,e);let l=a*this.direction.dot(Na.crossVectors(os,Na));if(l<0)return null;let c=a*this.direction.dot(Zc.cross(os));if(c<0||l+c>o)return null;let u=-a*os.dot(Jc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,m,d,v,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,m,d,v,x,p)}set(e,t,i,s,r,o,a,l,c,u,h,m,d,v,x,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=m,f[3]=d,f[7]=v,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let m=o*u,d=o*h,v=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+v*c,t[5]=m-x*c,t[9]=-a*l,t[2]=x-m*c,t[6]=v+d*c,t[10]=o*l}else if(e.order==="YXZ"){let m=l*u,d=l*h,v=c*u,x=c*h;t[0]=m+x*a,t[4]=v*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-v,t[6]=x+m*a,t[10]=o*l}else if(e.order==="ZXY"){let m=l*u,d=l*h,v=c*u,x=c*h;t[0]=m-x*a,t[4]=-o*h,t[8]=v+d*a,t[1]=d+v*a,t[5]=o*u,t[9]=x-m*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let m=o*u,d=o*h,v=a*u,x=a*h;t[0]=l*u,t[4]=v*c-d,t[8]=m*c+x,t[1]=l*h,t[5]=x*c+m,t[9]=d*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let m=o*l,d=o*c,v=a*l,x=a*c;t[0]=l*u,t[4]=x-m*h,t[8]=v*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+v,t[10]=m-x*h}else if(e.order==="XZY"){let m=o*l,d=o*c,v=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=m*h+x,t[5]=o*u,t[9]=d*h-v,t[2]=v*h-d,t[6]=a*u,t[10]=x*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jg,e,Qg)}lookAt(e,t,i){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),as.crossVectors(i,Fn),as.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),as.crossVectors(i,Fn)),as.normalize(),Fa.crossVectors(Fn,as),s[0]=as.x,s[4]=Fa.x,s[8]=Fn.x,s[1]=as.y,s[5]=Fa.y,s[9]=Fn.y,s[2]=as.z,s[6]=Fa.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],m=i[9],d=i[13],v=i[2],x=i[6],p=i[10],f=i[14],y=i[3],M=i[7],b=i[11],P=i[15],A=s[0],R=s[4],C=s[8],E=s[12],S=s[1],D=s[5],V=s[9],N=s[13],X=s[2],_=s[6],F=s[10],$=s[14],G=s[3],re=s[7],j=s[11],he=s[15];return r[0]=o*A+a*S+l*X+c*G,r[4]=o*R+a*D+l*_+c*re,r[8]=o*C+a*V+l*F+c*j,r[12]=o*E+a*N+l*$+c*he,r[1]=u*A+h*S+m*X+d*G,r[5]=u*R+h*D+m*_+d*re,r[9]=u*C+h*V+m*F+d*j,r[13]=u*E+h*N+m*$+d*he,r[2]=v*A+x*S+p*X+f*G,r[6]=v*R+x*D+p*_+f*re,r[10]=v*C+x*V+p*F+f*j,r[14]=v*E+x*N+p*$+f*he,r[3]=y*A+M*S+b*X+P*G,r[7]=y*R+M*D+b*_+P*re,r[11]=y*C+M*V+b*F+P*j,r[15]=y*E+M*N+b*$+P*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],m=e[10],d=e[14],v=e[3],x=e[7],p=e[11],f=e[15];return v*(+r*l*h-s*c*h-r*a*m+i*c*m+s*a*d-i*l*d)+x*(+t*l*d-t*c*m+r*o*m-s*o*d+s*c*u-r*l*u)+p*(+t*c*h-t*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+f*(-s*a*u-t*l*h+t*a*m+s*o*h-i*o*m+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],m=e[10],d=e[11],v=e[12],x=e[13],p=e[14],f=e[15],y=h*p*c-x*m*c+x*l*d-a*p*d-h*l*f+a*m*f,M=v*m*c-u*p*c-v*l*d+o*p*d+u*l*f-o*m*f,b=u*x*c-v*h*c+v*a*d-o*x*d-u*a*f+o*h*f,P=v*h*l-u*x*l-v*a*m+o*x*m+u*a*p-o*h*p,A=t*y+i*M+s*b+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=y*R,e[1]=(x*m*r-h*p*r-x*s*d+i*p*d+h*s*f-i*m*f)*R,e[2]=(a*p*r-x*l*r+x*s*c-i*p*c-a*s*f+i*l*f)*R,e[3]=(h*l*r-a*m*r-h*s*c+i*m*c+a*s*d-i*l*d)*R,e[4]=M*R,e[5]=(u*p*r-v*m*r+v*s*d-t*p*d-u*s*f+t*m*f)*R,e[6]=(v*l*r-o*p*r-v*s*c+t*p*c+o*s*f-t*l*f)*R,e[7]=(o*m*r-u*l*r+u*s*c-t*m*c-o*s*d+t*l*d)*R,e[8]=b*R,e[9]=(v*h*r-u*x*r-v*i*d+t*x*d+u*i*f-t*h*f)*R,e[10]=(o*x*r-v*a*r+v*i*c-t*x*c-o*i*f+t*a*f)*R,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*d-t*a*d)*R,e[12]=P*R,e[13]=(u*x*s-v*h*s+v*i*m-t*x*m-u*i*p+t*h*p)*R,e[14]=(v*a*s-o*x*s-v*i*l+t*x*l+o*i*p-t*a*p)*R,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*m+t*a*m)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,m=r*c,d=r*u,v=r*h,x=o*u,p=o*h,f=a*h,y=l*c,M=l*u,b=l*h,P=i.x,A=i.y,R=i.z;return s[0]=(1-(x+f))*P,s[1]=(d+b)*P,s[2]=(v-M)*P,s[3]=0,s[4]=(d-b)*A,s[5]=(1-(m+f))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(v+M)*R,s[9]=(p-y)*R,s[10]=(1-(m+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],oi.copy(this);let c=1/r,u=1/o,h=1/a;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,t.setFromRotationMatrix(oi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=zi){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s),d,v;if(a===zi)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ul)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=zi){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(o-r),m=(t+e)*c,d=(i+s)*u,v,x;if(a===zi)v=(o+r)*h,x=-2*h;else if(a===ul)v=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},xr=new L,oi=new st,jg=new L(0,0,0),Qg=new L(1,1,1),as=new L,Fa=new L,Fn=new L,jf=new st,Qf=new _i,bi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],m=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var ml=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ex=0,ep=new L,vr=new _i,Di=new st,Ba=new L,Po=new L,tx=new L,nx=new _i,tp=new L(1,0,0),np=new L(0,1,0),ip=new L(0,0,1),sp={type:"added"},ix={type:"removed"},yr={type:"childadded",child:null},$c={type:"childremoved",child:null},$t=class n extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Ko(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new bi,i=new _i,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new qe}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(tp,e)}rotateY(e){return this.rotateOnAxis(np,e)}rotateZ(e){return this.rotateOnAxis(ip,e)}translateOnAxis(e,t){return ep.copy(e).applyQuaternion(this.quaternion),this.position.add(ep.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tp,e)}translateY(e){return this.translateOnAxis(np,e)}translateZ(e){return this.translateOnAxis(ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ba.copy(e):Ba.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Po,Ba,this.up):Di.lookAt(Ba,Po,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Di),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sp),yr.child=e,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ix),$c.child=e,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sp),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,tx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,nx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),m=o(e.skeletons),d=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};$t.DEFAULT_UP=new L(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new L,Ui=new L,Kc=new L,Ni=new L,_r=new L,br=new L,rp=new L,jc=new L,Qc=new L,eu=new L,tu=new Tt,nu=new Tt,iu=new Tt,Os=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ai.subVectors(s,t),Ui.subVectors(i,t),Kc.subVectors(e,t);let o=ai.dot(ai),a=ai.dot(Ui),l=ai.dot(Kc),c=Ui.dot(Ui),u=Ui.dot(Kc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let m=1/h,d=(c*l-a*u)*m,v=(o*u-a*l)*m;return r.set(1-d-v,v,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return tu.setScalar(0),nu.setScalar(0),iu.setScalar(0),tu.fromBufferAttribute(e,t),nu.fromBufferAttribute(e,i),iu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(tu,r.x),o.addScaledVector(nu,r.y),o.addScaledVector(iu,r.z),o}static isFrontFacing(e,t,i,s){return ai.subVectors(i,t),Ui.subVectors(e,t),ai.cross(Ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ai.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,i),br.subVectors(r,i),jc.subVectors(e,i);let l=_r.dot(jc),c=br.dot(jc);if(l<=0&&c<=0)return t.copy(i);Qc.subVectors(e,s);let u=_r.dot(Qc),h=br.dot(Qc);if(u>=0&&h<=u)return t.copy(s);let m=l*h-u*c;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(_r,o);eu.subVectors(e,r);let d=_r.dot(eu),v=br.dot(eu);if(v>=0&&d<=v)return t.copy(r);let x=d*c-l*v;if(x<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(i).addScaledVector(br,a);let p=u*v-d*h;if(p<=0&&h-u>=0&&d-v>=0)return rp.subVectors(r,s),a=(h-u)/(h-u+(d-v)),t.copy(s).addScaledVector(rp,a);let f=1/(p+x+m);return o=x*f,a=m*f,t.copy(i).addScaledVector(_r,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function su(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=Wg(e,1),t=un(t,0,1),i=un(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=su(o,r,e+1/3),this.g=su(o,r,e),this.b=su(o,r,e-1/3)}return ft.toWorkingColorSpace(this,s),this}setStyle(e,t=Zn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zn){let i=lm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return ft.fromWorkingColorSpace(vn.copy(this),e),Math.round(un(vn.r*255,0,255))*65536+Math.round(un(vn.g*255,0,255))*256+Math.round(un(vn.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(vn.copy(this),t);let i=vn.r,s=vn.g,r=vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Zn){ft.fromWorkingColorSpace(vn.copy(this),e);let t=vn.r,i=vn.g,s=vn.b;return e!==Zn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(Oa);let i=Hc(ls.h,Oa.h,t),s=Hc(ls.s,Oa.s,t),r=Hc(ls.l,Oa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new ye;ye.NAMES=lm;var sx=0,Xi=class extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Ko(),this.name="",this.blending=Rr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=bu,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(i.blending=this.blending),this.side!==ds&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_u&&(i.blendSrc=this.blendSrc),this.blendDst!==bu&&(i.blendDst=this.blendDst),this.blendEquation!==Bs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fn=class extends Xi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Zp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new L,za=new fe,Bt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gf,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ao(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ao(t,this.array)),t}setX(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ao(t,this.array)),t}setY(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ao(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ao(t,this.array)),t}setW(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array),s=Cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array),s=Cn(s,this.array),r=Cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gf&&(e.usage=this.usage),e}};var gl=class extends Bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xl=class extends Bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ze=class extends Bt{constructor(e,t,i){super(new Float32Array(e),t,i)}},rx=0,Yn=new st,ru=new $t,Mr=new L,Bn=new Gi,Io=new Gi,an=new L,mt=class n extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Ko(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(am(e)?xl:gl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return ru.lookAt(e),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Io.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Bn.min,Io.min),Bn.expandByPoint(an),an.addVectors(Bn.max,Io.max),Bn.expandByPoint(an)):(Bn.expandByPoint(Io.min),Bn.expandByPoint(Io.max))}Bn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(an));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)an.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(e,c),an.add(Mr)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new L,l[C]=new L;let c=new L,u=new L,h=new L,m=new fe,d=new fe,v=new fe,x=new L,p=new L;function f(C,E,S){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,S),m.fromBufferAttribute(r,C),d.fromBufferAttribute(r,E),v.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(m),v.sub(m);let D=1/(d.x*v.y-v.x*d.y);isFinite(D)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(h,-d.y).multiplyScalar(D),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(D),a[C].add(x),a[E].add(x),a[S].add(x),l[C].add(p),l[E].add(p),l[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,E=y.length;C<E;++C){let S=y[C],D=S.start,V=S.count;for(let N=D,X=D+V;N<X;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new L,b=new L,P=new L,A=new L;function R(C){P.fromBufferAttribute(s,C),A.copy(P);let E=a[C];M.copy(E),M.sub(P.multiplyScalar(P.dot(E))).normalize(),b.crossVectors(A,E);let D=b.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,D)}for(let C=0,E=y.length;C<E;++C){let S=y[C],D=S.start,V=S.count;for(let N=D,X=D+V;N<X;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,d=i.count;m<d;m++)i.setXYZ(m,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let m=0,d=e.count;m<d;m+=3){let v=e.getX(m+0),x=e.getX(m+1),p=e.getX(m+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let m=0,d=t.count;m<d;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,m=new c.constructor(l.length*u),d=0,v=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let f=0;f<u;f++)m[v++]=c[d++]}return new Bt(m,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let m=c[u],d=e(m,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let m=0,d=h.length;m<d;m++)u.push(h[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},op=new st,Ls=new Go,ka=new Wi,ap=new L,Ha=new L,Va=new L,Ga=new L,ou=new L,Wa=new L,lp=new L,Xa=new L,Ce=class extends $t{constructor(e=new mt,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(ou.fromBufferAttribute(h,e),o?Wa.addScaledVector(ou,u):Wa.addScaledVector(ou.sub(t),u))}t.add(Wa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(ka.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(ka,ap)===null||Ls.origin.distanceToSquared(ap)>(e.far-e.near)**2))&&(op.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(op),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=m.length;v<x;v++){let p=m[v],f=o[p.materialIndex],y=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let b=y,P=M;b<P;b+=3){let A=a.getX(b),R=a.getX(b+1),C=a.getX(b+2);s=qa(this,f,e,i,c,u,h,A,R,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=v,f=x;p<f;p+=3){let y=a.getX(p),M=a.getX(p+1),b=a.getX(p+2);s=qa(this,o,e,i,c,u,h,y,M,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,x=m.length;v<x;v++){let p=m[v],f=o[p.materialIndex],y=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=y,P=M;b<P;b+=3){let A=b,R=b+1,C=b+2;s=qa(this,f,e,i,c,u,h,A,R,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=v,f=x;p<f;p+=3){let y=p,M=p+1,b=p+2;s=qa(this,o,e,i,c,u,h,y,M,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function ox(n,e,t,i,s,r,o,a){let l;if(e.side===dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ds,a),l===null)return null;Xa.copy(a),Xa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xa);return c<t.near||c>t.far?null:{distance:c,point:Xa.clone(),object:n}}function qa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Ha),n.getVertexPosition(l,Va),n.getVertexPosition(c,Ga);let u=ox(n,e,t,i,Ha,Va,Ga,lp);if(u){let h=new L;Os.getBarycoord(lp,Ha,Va,Ga,h),s&&(u.uv=Os.getInterpolatedAttribute(s,a,l,c,h,new fe)),r&&(u.uv1=Os.getInterpolatedAttribute(r,a,l,c,h,new fe)),o&&(u.normal=Os.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new L,materialIndex:0};Os.getNormal(Ha,Va,Ga,m.normal),u.face=m,u.barycoord=h}return u}var _n=class n extends mt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],m=0,d=0;v("z","y","x",-1,-1,i,t,e,o,r,0),v("z","y","x",1,-1,i,t,-e,o,r,1),v("x","z","y",1,1,e,i,t,s,o,2),v("x","z","y",1,-1,e,i,-t,s,o,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(h,2));function v(x,p,f,y,M,b,P,A,R,C,E){let S=b/R,D=P/C,V=b/2,N=P/2,X=A/2,_=R+1,F=C+1,$=0,G=0,re=new L;for(let j=0;j<F;j++){let he=j*D-N;for(let Oe=0;Oe<_;Oe++){let et=Oe*S-V;re[x]=et*y,re[p]=he*M,re[f]=X,c.push(re.x,re.y,re.z),re[x]=0,re[p]=0,re[f]=A>0?1:-1,u.push(re.x,re.y,re.z),h.push(Oe/R),h.push(1-j/C),$+=1}}for(let j=0;j<C;j++)for(let he=0;he<R;he++){let Oe=m+he+_*j,et=m+he+_*(j+1),K=m+(he+1)+_*(j+1),ae=m+(he+1)+_*j;l.push(Oe,et,ae),l.push(et,K,ae),G+=6}a.addGroup(d,G,E),d+=G,m+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Or(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=Or(n[t]);for(let s in i)e[s]=i[s]}return e}function ax(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function cm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var lx={clone:Or,merge:wn},cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends Xi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cx,this.fragmentShader=ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Or(e.uniforms),this.uniformsGroups=ax(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},vl=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new L,cp=new fe,up=new fe,hn=class extends vl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hl*2*Math.atan(Math.tan(kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,cp,up),t.subVectors(up,cp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sr=-90,Er=1,ah=class extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Sr,Er,e,t);s.layers=this.layers,this.add(s);let r=new hn(Sr,Er,e,t);r.layers=this.layers,this.add(r);let o=new hn(Sr,Er,e,t);o.layers=this.layers,this.add(o);let a=new hn(Sr,Er,e,t);a.layers=this.layers,this.add(a);let l=new hn(Sr,Er,e,t);l.layers=this.layers,this.add(l);let c=new hn(Sr,Er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ul)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,m,d),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},yl=class extends zn{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Dr,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lh=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new yl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Tn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:hs});r.uniforms.tEquirect.value=t;let o=new Ce(s,r),a=t.minFilter;return t.minFilter===Oi&&(t.minFilter=Tn),new ah(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},au=new L,hx=new L,dx=new qe,Bi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=au.subVectors(i,t).cross(hx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(au),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||dx.getNormalMatrix(e),s=this.coplanarPoint(au).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new Wi,Ya=new L,Wo=class{constructor(e=new Bi,t=new Bi,i=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],m=s[7],d=s[8],v=s[9],x=s[10],p=s[11],f=s[12],y=s[13],M=s[14],b=s[15];if(i[0].setComponents(l-r,m-c,p-d,b-f).normalize(),i[1].setComponents(l+r,m+c,p+d,b+f).normalize(),i[2].setComponents(l+o,m+u,p+v,b+y).normalize(),i[3].setComponents(l-o,m-u,p-v,b-y).normalize(),i[4].setComponents(l-a,m-h,p-x,b-M).normalize(),t===zi)i[5].setComponents(l+a,m+h,p+x,b+M).normalize();else if(t===ul)i[5].setComponents(a,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){return Ds.center.set(0,0,0),Ds.radius=.7071067811865476,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ya.x=s.normal.x>0?e.max.x:e.min.x,Ya.y=s.normal.y>0?e.max.y:e.min.y,Ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function um(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function fx(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,v)=>d.start-v.start);let m=0;for(let d=1;d<h.length;d++){let v=h[m],x=h[d];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++m,h[m]=x)}h.length=m+1;for(let d=0,v=h.length;d<v;d++){let x=h[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var zr=class n extends mt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,m=t/l,d=[],v=[],x=[],p=[];for(let f=0;f<u;f++){let y=f*m-o;for(let M=0;M<c;M++){let b=M*h-r;v.push(b,-y,0),x.push(0,0,1),p.push(M/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let M=y+c*f,b=y+c*(f+1),P=y+1+c*(f+1),A=y+1+c*f;d.push(M,b,A),d.push(b,P,A)}this.setIndex(d),this.setAttribute("position",new ze(v,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_x=`#ifdef USE_AOMAP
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
#endif`,bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,Sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bx=`#define PI 3.141592653589793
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
} // validated`,Ox=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zx=`vec3 transformedNormal = objectNormal;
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
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t1=`#ifdef USE_GRADIENTMAP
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
}`,n1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r1=`uniform bool receiveShadow;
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
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h1=`PhysicalMaterial material;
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
#endif`,d1=`struct PhysicalMaterial {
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
}`,f1=`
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S1=`#if defined( USE_POINTS_UV )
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
#endif`,E1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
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
#endif`,P1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F1=`#ifdef USE_NORMALMAP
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
#endif`,B1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j1=`float getShadowMask() {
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
}`,Q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pv=`uniform sampler2D t2D;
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`#include <common>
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
}`,_v=`#if DEPTH_PACKING == 3200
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
}`,bv=`#define DISTANCE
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
}`,Mv=`#define DISTANCE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#define LAMBERT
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
}`,Pv=`#define LAMBERT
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
}`,Iv=`#define MATCAP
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
}`,Lv=`#define MATCAP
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
}`,Dv=`#define NORMAL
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
}`,Uv=`#define NORMAL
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
}`,Nv=`#define PHONG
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
}`,Fv=`#define PHONG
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
}`,Bv=`#define STANDARD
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
}`,Ov=`#define STANDARD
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
}`,zv=`#define TOON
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
}`,kv=`#define TOON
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
}`,Hv=`uniform float size;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Wv=`uniform vec3 color;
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
}`,Xv=`uniform float rotation;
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
}`,qv=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:xx,alphatest_fragment:vx,alphatest_pars_fragment:yx,aomap_fragment:_x,aomap_pars_fragment:bx,batching_pars_vertex:Mx,batching_vertex:Sx,begin_vertex:Ex,beginnormal_vertex:wx,bsdfs:Tx,iridescence_fragment:Ax,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Px,clipping_planes_pars_vertex:Ix,clipping_planes_vertex:Lx,color_fragment:Dx,color_pars_fragment:Ux,color_pars_vertex:Nx,color_vertex:Fx,common:Bx,cube_uv_reflection_fragment:Ox,defaultnormal_vertex:zx,displacementmap_pars_vertex:kx,displacementmap_vertex:Hx,emissivemap_fragment:Vx,emissivemap_pars_fragment:Gx,colorspace_fragment:Wx,colorspace_pars_fragment:Xx,envmap_fragment:qx,envmap_common_pars_fragment:Yx,envmap_pars_fragment:Zx,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:o1,envmap_vertex:$x,fog_vertex:Kx,fog_pars_vertex:jx,fog_fragment:Qx,fog_pars_fragment:e1,gradientmap_pars_fragment:t1,lightmap_pars_fragment:n1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:s1,lights_pars_begin:r1,lights_toon_fragment:a1,lights_toon_pars_fragment:l1,lights_phong_fragment:c1,lights_phong_pars_fragment:u1,lights_physical_fragment:h1,lights_physical_pars_fragment:d1,lights_fragment_begin:f1,lights_fragment_maps:p1,lights_fragment_end:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:x1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:y1,map_fragment:_1,map_pars_fragment:b1,map_particle_fragment:M1,map_particle_pars_fragment:S1,metalnessmap_fragment:E1,metalnessmap_pars_fragment:w1,morphinstance_vertex:T1,morphcolor_vertex:A1,morphnormal_vertex:R1,morphtarget_pars_vertex:C1,morphtarget_vertex:P1,normal_fragment_begin:I1,normal_fragment_maps:L1,normal_pars_fragment:D1,normal_pars_vertex:U1,normal_vertex:N1,normalmap_pars_fragment:F1,clearcoat_normal_fragment_begin:B1,clearcoat_normal_fragment_maps:O1,clearcoat_pars_fragment:z1,iridescence_pars_fragment:k1,opaque_fragment:H1,packing:V1,premultiplied_alpha_fragment:G1,project_vertex:W1,dithering_fragment:X1,dithering_pars_fragment:q1,roughnessmap_fragment:Y1,roughnessmap_pars_fragment:Z1,shadowmap_pars_fragment:J1,shadowmap_pars_vertex:$1,shadowmap_vertex:K1,shadowmask_pars_fragment:j1,skinbase_vertex:Q1,skinning_pars_vertex:ev,skinning_vertex:tv,skinnormal_vertex:nv,specularmap_fragment:iv,specularmap_pars_fragment:sv,tonemapping_fragment:rv,tonemapping_pars_fragment:ov,transmission_fragment:av,transmission_pars_fragment:lv,uv_pars_fragment:cv,uv_pars_vertex:uv,uv_vertex:hv,worldpos_vertex:dv,background_vert:fv,background_frag:pv,backgroundCube_vert:mv,backgroundCube_frag:gv,cube_vert:xv,cube_frag:vv,depth_vert:yv,depth_frag:_v,distanceRGBA_vert:bv,distanceRGBA_frag:Mv,equirect_vert:Sv,equirect_frag:Ev,linedashed_vert:wv,linedashed_frag:Tv,meshbasic_vert:Av,meshbasic_frag:Rv,meshlambert_vert:Cv,meshlambert_frag:Pv,meshmatcap_vert:Iv,meshmatcap_frag:Lv,meshnormal_vert:Dv,meshnormal_frag:Uv,meshphong_vert:Nv,meshphong_frag:Fv,meshphysical_vert:Bv,meshphysical_frag:Ov,meshtoon_vert:zv,meshtoon_frag:kv,points_vert:Hv,points_frag:Vv,shadow_vert:Gv,shadow_frag:Wv,sprite_vert:Xv,sprite_frag:qv},ue={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},xi={basic:{uniforms:wn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:wn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ye(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:wn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:wn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:wn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ye(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:wn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:wn([ue.points,ue.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:wn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:wn([ue.common,ue.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:wn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:wn([ue.sprite,ue.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:wn([ue.common,ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:wn([ue.lights,ue.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};xi.physical={uniforms:wn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Za={r:0,b:0,g:0},Us=new bi,Yv=new st;function Zv(n,e,t,i,s,r,o){let a=new ye(0),l=r===!0?0:1,c,u,h=null,m=0,d=null;function v(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function x(y){let M=!1,b=v(y);b===null?f(a,l):b&&b.isColor&&(f(b,1),M=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,M){let b=v(M);b&&(b.isCubeTexture||b.mapping===Bl)?(u===void 0&&(u=new Ce(new _n(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Or(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Us.copy(M.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(Us)),u.material.toneMapped=ft.getTransfer(b.colorSpace)!==wt,(h!==b||m!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,m=b.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ce(new zr(2,2),new Yt({name:"BackgroundMaterial",uniforms:Or(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ft.getTransfer(b.colorSpace)!==wt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||m!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,m=b.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,M){y.getRGB(Za,cm(n)),i.buffers.color.setClear(Za.r,Za.g,Za.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(a,l)},render:x,addToRenderList:p}}function Jv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,o=!1;function a(S,D,V,N,X){let _=!1,F=h(N,V,D);r!==F&&(r=F,c(r.object)),_=d(S,N,V,X),_&&v(S,N,V,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,b(S,D,V,N),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,D,V){let N=V.wireframe===!0,X=i[S.id];X===void 0&&(X={},i[S.id]=X);let _=X[D.id];_===void 0&&(_={},X[D.id]=_);let F=_[N];return F===void 0&&(F=m(l()),_[N]=F),F}function m(S){let D=[],V=[],N=[];for(let X=0;X<t;X++)D[X]=0,V[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:N,object:S,attributes:{},index:null}}function d(S,D,V,N){let X=r.attributes,_=D.attributes,F=0,$=V.getAttributes();for(let G in $)if($[G].location>=0){let j=X[G],he=_[G];if(he===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(he=S.instanceColor)),j===void 0||j.attribute!==he||he&&j.data!==he.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function v(S,D,V,N){let X={},_=D.attributes,F=0,$=V.getAttributes();for(let G in $)if($[G].location>=0){let j=_[G];j===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(j=S.instanceColor));let he={};he.attribute=j,j&&j.data&&(he.data=j.data),X[G]=he,F++}r.attributes=X,r.attributesNum=F,r.index=N}function x(){let S=r.newAttributes;for(let D=0,V=S.length;D<V;D++)S[D]=0}function p(S){f(S,0)}function f(S,D){let V=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;V[S]=1,N[S]===0&&(n.enableVertexAttribArray(S),N[S]=1),X[S]!==D&&(n.vertexAttribDivisor(S,D),X[S]=D)}function y(){let S=r.newAttributes,D=r.enabledAttributes;for(let V=0,N=D.length;V<N;V++)D[V]!==S[V]&&(n.disableVertexAttribArray(V),D[V]=0)}function M(S,D,V,N,X,_,F){F===!0?n.vertexAttribIPointer(S,D,V,X,_):n.vertexAttribPointer(S,D,V,N,X,_)}function b(S,D,V,N){x();let X=N.attributes,_=V.getAttributes(),F=D.defaultAttributeValues;for(let $ in _){let G=_[$];if(G.location>=0){let re=X[$];if(re===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),re!==void 0){let j=re.normalized,he=re.itemSize,Oe=e.get(re);if(Oe===void 0)continue;let et=Oe.buffer,K=Oe.type,ae=Oe.bytesPerElement,_e=K===n.INT||K===n.UNSIGNED_INT||re.gpuType===Wh;if(re.isInterleavedBufferAttribute){let de=re.data,Ne=de.stride,Ve=re.offset;if(de.isInstancedInterleavedBuffer){for(let it=0;it<G.locationSize;it++)f(G.location+it,de.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let it=0;it<G.locationSize;it++)p(G.location+it);n.bindBuffer(n.ARRAY_BUFFER,et);for(let it=0;it<G.locationSize;it++)M(G.location+it,he/G.locationSize,K,j,Ne*ae,(Ve+he/G.locationSize*it)*ae,_e)}else{if(re.isInstancedBufferAttribute){for(let de=0;de<G.locationSize;de++)f(G.location+de,re.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let de=0;de<G.locationSize;de++)p(G.location+de);n.bindBuffer(n.ARRAY_BUFFER,et);for(let de=0;de<G.locationSize;de++)M(G.location+de,he/G.locationSize,K,j,he*ae,he/G.locationSize*de*ae,_e)}}else if(F!==void 0){let j=F[$];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(G.location,j);break;case 3:n.vertexAttrib3fv(G.location,j);break;case 4:n.vertexAttrib4fv(G.location,j);break;default:n.vertexAttrib1fv(G.location,j)}}}}y()}function P(){C();for(let S in i){let D=i[S];for(let V in D){let N=D[V];for(let X in N)u(N[X].object),delete N[X];delete D[V]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let D=i[S.id];for(let V in D){let N=D[V];for(let X in N)u(N[X].object),delete N[X];delete D[V]}delete i[S.id]}function R(S){for(let D in i){let V=i[D];if(V[S.id]===void 0)continue;let N=V[S.id];for(let X in N)u(N[X].object),delete N[X];delete V[S.id]}}function C(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function $v(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let v=0;v<h;v++)d+=u[v];t.update(d,i,1)}function l(c,u,h,m){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)o(c[v],u[v],m[v]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,m,0,h);let v=0;for(let x=0;x<h;x++)v+=u[x]*m[x];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Kv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==li&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===Xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Hi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==vi&&!C)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:m,maxTextures:d,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:P,maxSamples:A}}function jv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Bi,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){let d=h.length!==0||m||i!==0||s;return s=m,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,m){t=u(h,m,0)},this.setState=function(h,m,d){let v=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,f=n.get(h);if(!s||v===null||v.length===0||r&&!p)r?u(null):c();else{let y=r?0:i,M=y*4,b=f.clippingState||null;l.value=b,b=u(v,m,M,d);for(let P=0;P!==M;++P)b[P]=t[P];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,m,d,v){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,v!==!0||p===null){let f=d+x*4,y=m.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let M=0,b=d;M!==x;++M,b+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Qv(n){let e=new WeakMap;function t(o,a){return a===Cu?o.mapping=Dr:a===Pu&&(o.mapping=Ur),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cu||a===Pu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new lh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var kr=class extends vl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ar=4,hp=[.125,.215,.35,.446,.526,.582],zs=20,lu=new kr,dp=new ye,cu=null,uu=0,hu=0,du=!1,Fs=(1+Math.sqrt(5))/2,wr=1/Fs,fp=[new L(-Fs,wr,0),new L(Fs,wr,0),new L(-wr,0,Fs),new L(wr,0,Fs),new L(0,Fs,-wr),new L(0,Fs,wr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Hs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){cu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cu,uu,hu),this._renderer.xr.enabled=du,e.scissorTest=!1,Ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Dr||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Xs,format:li,colorSpace:$r,depthBuffer:!1},s=pp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ey(r)),this._blurMaterial=ty(r,e,t)}return s}_compileMaterial(e){let t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,lu)}_sceneToCubeUV(e,t,i,s){let a=new hn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,m=u.toneMapping;u.getClearColor(dp),u.toneMapping=yi,u.autoClear=!1;let d=new fn({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),v=new Ce(new _n,d),x=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,x=!0):(d.color.copy(dp),x=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):y===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let M=this._cubeSize;Ja(s,y*M,f>2?M:0,M,M),u.setRenderTarget(s),x&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=m,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Dr||e.mapping===Ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ja(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,lu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fp[(s-r-1)%fp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ce(this._lodPlanes[s],c),m=c.uniforms,d=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zs-1),x=r/v,p=isFinite(r)?1+Math.floor(u*x):zs;p>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zs}`);let f=[],y=0;for(let R=0;R<zs;++R){let C=R/x,E=Math.exp(-C*C/2);f.push(E),R===0?y+=E:R<p&&(y+=2*E)}for(let R=0;R<f.length;R++)f[R]=f[R]/y;m.envMap.value=e.texture,m.samples.value=p,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:M}=this;m.dTheta.value=v,m.mipInt.value=M-i;let b=this._sizeLods[s],P=3*b*(s>M-Ar?s-M+Ar:0),A=4*(this._cubeSize-b);Ja(t,P,A,3*b,2*b),l.setRenderTarget(t),l.render(h,lu)}};function ey(n){let e=[],t=[],i=[],s=n,r=n-Ar+1+hp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Ar?l=hp[o-n+Ar-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,m=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,v=6,x=3,p=2,f=1,y=new Float32Array(x*v*d),M=new Float32Array(p*v*d),b=new Float32Array(f*v*d);for(let A=0;A<d;A++){let R=A%3*2/3-1,C=A>2?0:-1,E=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];y.set(E,x*v*A),M.set(m,p*v*A);let S=[A,A,A,A,A,A];b.set(S,f*v*A)}let P=new mt;P.setAttribute("position",new Bt(y,x)),P.setAttribute("uv",new Bt(M,p)),P.setAttribute("faceIndex",new Bt(b,f)),e.push(P),s>Ar&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function pp(n,e,t){let i=new yn(n,e,t);return i.texture.mapping=Bl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ja(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ty(n,e,t){let i=new Float32Array(zs),s=new L(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function mp(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function gp(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Kh(){return`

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
	`}function ny(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Cu||l===Pu,u=l===Dr||l===Ur;if(c||u){let h=e.get(a),m=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new Hs(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Hs(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function iy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Fo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function sy(n,e,t,i){let s={},r=new WeakMap;function o(h){let m=h.target;m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);for(let v in m.morphAttributes){let x=m.morphAttributes[v];for(let p=0,f=x.length;p<f;p++)e.remove(x[p])}m.removeEventListener("dispose",o),delete s[m.id];let d=r.get(m);d&&(e.remove(d),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(h,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function l(h){let m=h.attributes;for(let v in m)e.update(m[v],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let v in d){let x=d[v];for(let p=0,f=x.length;p<f;p++)e.update(x[p],n.ARRAY_BUFFER)}}function c(h){let m=[],d=h.index,v=h.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let M=0,b=y.length;M<b;M+=3){let P=y[M+0],A=y[M+1],R=y[M+2];m.push(P,A,A,R,R,P)}}else if(v!==void 0){let y=v.array;x=v.version;for(let M=0,b=y.length/3-1;M<b;M+=3){let P=M+0,A=M+1,R=M+2;m.push(P,A,A,R,R,P)}}else return;let p=new(am(m)?xl:gl)(m,1);p.version=x;let f=r.get(h);f&&e.remove(f),r.set(h,p)}function u(h){let m=r.get(h);if(m){let d=h.index;d!==null&&m.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function ry(n,e,t){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,d){n.drawElements(i,d,r,m*o),t.update(d,i,1)}function c(m,d,v){v!==0&&(n.drawElementsInstanced(i,d,r,m*o,v),t.update(d,i,v))}function u(m,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,m,0,v);let p=0;for(let f=0;f<v;f++)p+=d[f];t.update(p,i,1)}function h(m,d,v,x){if(v===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<m.length;f++)c(m[f]/o,d[f],x[f]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,m,0,x,0,v);let f=0;for(let y=0;y<v;y++)f+=d[y]*x[y];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function oy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ay(n,e,t){let i=new WeakMap,s=new Tt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,m=i.get(a);if(m===void 0||m.count!==h){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};m!==void 0&&m.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),v===!0&&(M=2),x===!0&&(M=3);let b=a.attributes.position.count*M,P=1;b>e.maxTextureSize&&(P=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*P*4*h),R=new pl(A,b,P,h);R.type=vi,R.needsUpdate=!0;let C=M*4;for(let S=0;S<h;S++){let D=p[S],V=f[S],N=y[S],X=b*P*4*S;for(let _=0;_<D.count;_++){let F=_*C;d===!0&&(s.fromBufferAttribute(D,_),A[X+F+0]=s.x,A[X+F+1]=s.y,A[X+F+2]=s.z,A[X+F+3]=0),v===!0&&(s.fromBufferAttribute(V,_),A[X+F+4]=s.x,A[X+F+5]=s.y,A[X+F+6]=s.z,A[X+F+7]=0),x===!0&&(s.fromBufferAttribute(N,_),A[X+F+8]=s.x,A[X+F+9]=s.y,A[X+F+10]=s.z,A[X+F+11]=N.itemSize===4?s.w:1)}}m={count:h,texture:R,size:new fe(b,P)},i.set(a,m),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let v=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function ly(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Hr=class extends zn{constructor(e,t,i,s,r,o,a,l,c,u=Cr){if(u!==Cr&&u!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Cr&&(i=Vi),i===void 0&&u===Br&&(i=Fr),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:On,this.minFilter=l!==void 0?l:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hm=new zn,xp=new Hr(1,1),dm=new pl,fm=new Vo,pm=new yl,vp=[],yp=[],_p=new Float32Array(16),bp=new Float32Array(9),Mp=new Float32Array(4);function Kr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zl(n,e){let t=yp[e];t===void 0&&(t=new Int32Array(e),yp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function fy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;Mp.set(i),n.uniformMatrix2fv(this.addr,!1,Mp),sn(t,i)}}function py(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;bp.set(i),n.uniformMatrix3fv(this.addr,!1,bp),sn(t,i)}}function my(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;_p.set(i),n.uniformMatrix4fv(this.addr,!1,_p),sn(t,i)}}function gy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function _y(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function by(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function My(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function Sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function Ey(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(xp.compareFunction=om,r=xp):r=hm,t.setTexture2D(e||r,s)}function wy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||fm,s)}function Ty(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||pm,s)}function Ay(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||dm,s)}function Ry(n){switch(n){case 5126:return cy;case 35664:return uy;case 35665:return hy;case 35666:return dy;case 35674:return fy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return xy;case 35668:case 35672:return vy;case 35669:case 35673:return yy;case 5125:return _y;case 36294:return by;case 36295:return My;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ay}}function Cy(n,e){n.uniform1fv(this.addr,e)}function Py(n,e){let t=Kr(e,this.size,2);n.uniform2fv(this.addr,t)}function Iy(n,e){let t=Kr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ly(n,e){let t=Kr(e,this.size,4);n.uniform4fv(this.addr,t)}function Dy(n,e){let t=Kr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Uy(n,e){let t=Kr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ny(n,e){let t=Kr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Fy(n,e){n.uniform1iv(this.addr,e)}function By(n,e){n.uniform2iv(this.addr,e)}function Oy(n,e){n.uniform3iv(this.addr,e)}function zy(n,e){n.uniform4iv(this.addr,e)}function ky(n,e){n.uniform1uiv(this.addr,e)}function Hy(n,e){n.uniform2uiv(this.addr,e)}function Vy(n,e){n.uniform3uiv(this.addr,e)}function Gy(n,e){n.uniform4uiv(this.addr,e)}function Wy(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||hm,r[o])}function Xy(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fm,r[o])}function qy(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pm,r[o])}function Yy(n,e,t){let i=this.cache,s=e.length,r=zl(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dm,r[o])}function Zy(n){switch(n){case 5126:return Cy;case 35664:return Py;case 35665:return Iy;case 35666:return Ly;case 35674:return Dy;case 35675:return Uy;case 35676:return Ny;case 5124:case 35670:return Fy;case 35667:case 35671:return By;case 35668:case 35672:return Oy;case 35669:case 35673:return zy;case 5125:return ky;case 36294:return Hy;case 36295:return Vy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Yy}}var ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ry(t.type)}},uh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zy(t.type)}},hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},fu=/(\w+)(\])?(\[|\.)?/g;function Sp(n,e){n.seq.push(e),n.map[e.id]=e}function Jy(n,e,t){let i=n.name,s=i.length;for(fu.lastIndex=0;;){let r=fu.exec(i),o=fu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sp(t,c===void 0?new ch(a,n,e):new uh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new hh(a),Sp(t,h)),t=h}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Jy(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Ep(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var $y=37297,Ky=0;function jy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var wp=new qe;function Qy(n){ft._getMatrix(wp,ft.workingColorSpace,n);let e=`mat3( ${wp.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case Ol:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+jy(n.getShaderSource(e),o)}else return s}function e_(n,e){let t=Qy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t_(n,e){let t;switch(e){case Tg:t="Linear";break;case Ag:t="Reinhard";break;case Rg:t="Cineon";break;case Cg:t="ACESFilmic";break;case Ig:t="AgX";break;case Lg:t="Neutral";break;case Pg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $a=new L;function n_(){ft.getLuminanceCoefficients($a);let n=$a.x.toFixed(4),e=$a.y.toFixed(4),t=$a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function s_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function r_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Bo(n){return n!==""}function Ap(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var o_=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(n){return n.replace(o_,l_)}var a_=new Map;function l_(n,e){let t=je[e];if(t===void 0){let i=a_.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return dh(t)}var c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(n){return n.replace(c_,u_)}function u_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function h_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fi&&(e="SHADOWMAP_TYPE_VSM"),e}function d_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Dr:case Ur:e="ENVMAP_TYPE_CUBE";break;case Bl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function f_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ur&&(e="ENVMAP_MODE_REFRACTION"),e}function p_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zp:e="ENVMAP_BLENDING_MULTIPLY";break;case Eg:e="ENVMAP_BLENDING_MIX";break;case wg:e="ENVMAP_BLENDING_ADD";break}return e}function m_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function g_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=h_(t),c=d_(t),u=f_(t),h=p_(t),m=m_(t),d=i_(t),v=s_(r),x=s.createProgram(),p,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Bo).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Bo).join(`
`),f.length>0&&(f+=`
`)):(p=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),f=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?je.tonemapping_pars_fragment:"",t.toneMapping!==yi?t_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,e_("linearToOutputTexel",t.outputColorSpace),n_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bo).join(`
`)),o=dh(o),o=Ap(o,t),o=Rp(o,t),a=dh(a),a=Ap(a,t),a=Rp(a,t),o=Cp(o),a=Cp(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===Wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=y+p+o,b=y+f+a,P=Ep(s,s.VERTEX_SHADER,M),A=Ep(s,s.FRAGMENT_SHADER,b);s.attachShader(x,P),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(D){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(P).trim(),X=s.getShaderInfoLog(A).trim(),_=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(_=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,P,A);else{let $=Tp(s,P,"vertex"),G=Tp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+$+`
`+G)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(N===""||X==="")&&(F=!1);F&&(D.diagnostics={runnable:_,programLog:V,vertexShader:{log:N,prefix:p},fragmentShader:{log:X,prefix:f}})}s.deleteShader(P),s.deleteShader(A),C=new Ir(s,x),E=r_(s,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,$y)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ky++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=A,this}var x_=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ph(e),t.set(e,i)),i}},ph=class{constructor(e){this.id=x_++,this.code=e,this.usedTimes=0}};function v_(n,e,t,i,s,r,o){let a=new ml,l=new fh,c=new Set,u=[],h=s.logarithmicDepthBuffer,m=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,S,D,V,N){let X=V.fog,_=N.geometry,F=E.isMeshStandardMaterial?V.environment:null,$=(E.isMeshStandardMaterial?t:e).get(E.envMap||F),G=$&&$.mapping===Bl?$.image.height:null,re=v[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let j=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,he=j!==void 0?j.length:0,Oe=0;_.morphAttributes.position!==void 0&&(Oe=1),_.morphAttributes.normal!==void 0&&(Oe=2),_.morphAttributes.color!==void 0&&(Oe=3);let et,K,ae,_e;if(re){let St=xi[re];et=St.vertexShader,K=St.fragmentShader}else et=E.vertexShader,K=E.fragmentShader,l.update(E),ae=l.getVertexShaderID(E),_e=l.getFragmentShaderID(E);let de=n.getRenderTarget(),Ne=n.state.buffers.depth.getReversed(),Ve=N.isInstancedMesh===!0,it=N.isBatchedMesh===!0,Wt=!!E.map,ht=!!E.matcap,Jt=!!$,k=!!E.aoMap,Xn=!!E.lightMap,at=!!E.bumpMap,lt=!!E.normalMap,Fe=!!E.displacementMap,Ut=!!E.emissiveMap,Ue=!!E.metalnessMap,I=!!E.roughnessMap,w=E.anisotropy>0,W=E.clearcoat>0,ee=E.dispersion>0,ie=E.iridescence>0,Q=E.sheen>0,Ie=E.transmission>0,me=w&&!!E.anisotropyMap,be=W&&!!E.clearcoatMap,dt=W&&!!E.clearcoatNormalMap,oe=W&&!!E.clearcoatRoughnessMap,Me=ie&&!!E.iridescenceMap,Be=ie&&!!E.iridescenceThicknessMap,ke=Q&&!!E.sheenColorMap,Se=Q&&!!E.sheenRoughnessMap,ct=!!E.specularMap,Ke=!!E.specularColorMap,It=!!E.specularIntensityMap,B=Ie&&!!E.transmissionMap,pe=Ie&&!!E.thicknessMap,J=!!E.gradientMap,te=!!E.alphaMap,ve=E.alphaTest>0,ge=!!E.alphaHash,We=!!E.extensions,qt=yi;E.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(qt=n.toneMapping);let gn={shaderID:re,shaderType:E.type,shaderName:E.name,vertexShader:et,fragmentShader:K,defines:E.defines,customVertexShaderID:ae,customFragmentShaderID:_e,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:it,batchingColor:it&&N._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&N.instanceColor!==null,instancingMorph:Ve&&N.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:$r,alphaToCoverage:!!E.alphaToCoverage,map:Wt,matcap:ht,envMap:Jt,envMapMode:Jt&&$.mapping,envMapCubeUVHeight:G,aoMap:k,lightMap:Xn,bumpMap:at,normalMap:lt,displacementMap:m&&Fe,emissiveMap:Ut,normalMapObjectSpace:lt&&E.normalMapType===Fg,normalMapTangentSpace:lt&&E.normalMapType===rm,metalnessMap:Ue,roughnessMap:I,anisotropy:w,anisotropyMap:me,clearcoat:W,clearcoatMap:be,clearcoatNormalMap:dt,clearcoatRoughnessMap:oe,dispersion:ee,iridescence:ie,iridescenceMap:Me,iridescenceThicknessMap:Be,sheen:Q,sheenColorMap:ke,sheenRoughnessMap:Se,specularMap:ct,specularColorMap:Ke,specularIntensityMap:It,transmission:Ie,transmissionMap:B,thicknessMap:pe,gradientMap:J,opaque:E.transparent===!1&&E.blending===Rr&&E.alphaToCoverage===!1,alphaMap:te,alphaTest:ve,alphaHash:ge,combine:E.combine,mapUv:Wt&&x(E.map.channel),aoMapUv:k&&x(E.aoMap.channel),lightMapUv:Xn&&x(E.lightMap.channel),bumpMapUv:at&&x(E.bumpMap.channel),normalMapUv:lt&&x(E.normalMap.channel),displacementMapUv:Fe&&x(E.displacementMap.channel),emissiveMapUv:Ut&&x(E.emissiveMap.channel),metalnessMapUv:Ue&&x(E.metalnessMap.channel),roughnessMapUv:I&&x(E.roughnessMap.channel),anisotropyMapUv:me&&x(E.anisotropyMap.channel),clearcoatMapUv:be&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:dt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Se&&x(E.sheenRoughnessMap.channel),specularMapUv:ct&&x(E.specularMap.channel),specularColorMapUv:Ke&&x(E.specularColorMap.channel),specularIntensityMapUv:It&&x(E.specularIntensityMap.channel),transmissionMapUv:B&&x(E.transmissionMap.channel),thicknessMapUv:pe&&x(E.thicknessMap.channel),alphaMapUv:te&&x(E.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(lt||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!_.attributes.uv&&(Wt||te),fog:!!X,useFog:E.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ne,skinning:N.isSkinnedMesh===!0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Oe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:Wt&&E.map.isVideoTexture===!0&&ft.getTransfer(E.map.colorSpace)===wt,decodeVideoTextureEmissive:Ut&&E.emissiveMap.isVideoTexture===!0&&ft.getTransfer(E.emissiveMap.colorSpace)===wt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Pn,flipSided:E.side===dn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:We&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&E.extensions.multiDraw===!0||it)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return gn.vertexUv1s=c.has(1),gn.vertexUv2s=c.has(2),gn.vertexUv3s=c.has(3),c.clear(),gn}function f(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)S.push(D),S.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(y(S,E),M(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function y(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function M(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function b(E){let S=v[E.type],D;if(S){let V=xi[S];D=lx.clone(V.uniforms)}else D=E.uniforms;return D}function P(E,S){let D;for(let V=0,N=u.length;V<N;V++){let X=u[V];if(X.cacheKey===S){D=X,++D.usedTimes;break}}return D===void 0&&(D=new g_(n,S,E,r),u.push(D)),D}function A(E){if(--E.usedTimes===0){let S=u.indexOf(E);u[S]=u[u.length-1],u.pop(),E.destroy()}}function R(E){l.remove(E)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:b,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:u,dispose:C}}function y_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function __(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ip(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,m,d,v,x,p){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:m,material:d,groupOrder:v,renderOrder:h.renderOrder,z:x,group:p},n[e]=f):(f.id=h.id,f.object=h,f.geometry=m,f.material=d,f.groupOrder=v,f.renderOrder=h.renderOrder,f.z=x,f.group=p),e++,f}function a(h,m,d,v,x,p){let f=o(h,m,d,v,x,p);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):t.push(f)}function l(h,m,d,v,x,p){let f=o(h,m,d,v,x,p);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,m){t.length>1&&t.sort(h||__),i.length>1&&i.sort(m||Ip),s.length>1&&s.sort(m||Ip)}function u(){for(let h=e,m=n.length;h<m;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function b_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Lp,n.set(i,[o])):s>=r.length?(o=new Lp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function M_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ye};break;case"SpotLight":t={position:new L,direction:new L,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function S_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var E_=0;function w_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function T_(n){let e=new M_,t=S_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new st,o=new st;function a(c){let u=0,h=0,m=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,v=0,x=0,p=0,f=0,y=0,M=0,b=0,P=0,A=0,R=0;c.sort(w_);for(let E=0,S=c.length;E<S;E++){let D=c[E],V=D.color,N=D.intensity,X=D.distance,_=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=V.r*N,h+=V.g*N,m+=V.b*N;else if(D.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(D.sh.coefficients[F],N);R++}else if(D.isDirectionalLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,G=t.get(D);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=_,i.directionalShadowMatrix[d]=D.shadow.matrix,y++}i.directional[d]=F,d++}else if(D.isSpotLight){let F=e.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(V).multiplyScalar(N),F.distance=X,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,i.spot[x]=F;let $=D.shadow;if(D.map&&(i.spotLightMap[P]=D.map,P++,$.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[x]=$.matrix,D.castShadow){let G=t.get(D);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=_,b++}x++}else if(D.isRectAreaLight){let F=e.get(D);F.color.copy(V).multiplyScalar(N),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),i.rectArea[p]=F,p++}else if(D.isPointLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let $=D.shadow,G=t.get(D);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,i.pointShadow[v]=G,i.pointShadowMap[v]=_,i.pointShadowMatrix[v]=D.shadow.matrix,M++}i.point[v]=F,v++}else if(D.isHemisphereLight){let F=e.get(D);F.skyColor.copy(D.color).multiplyScalar(N),F.groundColor.copy(D.groundColor).multiplyScalar(N),i.hemi[f]=F,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=m;let C=i.hash;(C.directionalLength!==d||C.pointLength!==v||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==f||C.numDirectionalShadows!==y||C.numPointShadows!==M||C.numSpotShadows!==b||C.numSpotMaps!==P||C.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=b+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,C.directionalLength=d,C.pointLength=v,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=f,C.numDirectionalShadows=y,C.numPointShadows=M,C.numSpotShadows=b,C.numSpotMaps=P,C.numLightProbes=R,i.version=E_++)}function l(c,u){let h=0,m=0,d=0,v=0,x=0,p=u.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let M=c[f];if(M.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(M.isSpotLight){let b=i.spot[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(M.isRectAreaLight){let b=i.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let b=i.point[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function Dp(n){let e=new T_(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function A_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Dp(n),e.set(s,[a])):r>=o.length?(a=new Dp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var mh=class extends Xi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ug,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gh=class extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`;function P_(n,e,t){let i=new Wo,s=new fe,r=new fe,o=new Tt,a=new mh({depthPacking:Ng}),l=new gh,c={},u=t.maxTextureSize,h={[ds]:dn,[dn]:ds,[Pn]:Pn},m=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let v=new mt;v.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ce(v,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yp;let f=this.type;this.render=function(A,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let E=n.getRenderTarget(),S=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),V=n.state;V.setBlending(hs),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let N=f!==Fi&&this.type===Fi,X=f===Fi&&this.type!==Fi;for(let _=0,F=A.length;_<F;_++){let $=A[_],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let re=G.getFrameExtents();if(s.multiply(re),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/re.x),s.x=r.x*re.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/re.y),s.y=r.y*re.y,G.mapSize.y=r.y)),G.map===null||N===!0||X===!0){let he=this.type!==Fi?{minFilter:On,magFilter:On}:{};G.map!==null&&G.map.dispose(),G.map=new yn(s.x,s.y,he),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let j=G.getViewportCount();for(let he=0;he<j;he++){let Oe=G.getViewport(he);o.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),V.viewport(o),G.updateMatrices($,he),i=G.getFrustum(),b(R,C,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===Fi&&y(G,C),G.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(E,S,D)};function y(A,R){let C=e.update(x);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new yn(s.x,s.y)),m.uniforms.shadow_pass.value=A.map.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,C,m,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,C,d,x,null)}function M(A,R,C,E){let S=null,D=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)S=D;else if(S=C.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let V=S.uuid,N=R.uuid,X=c[V];X===void 0&&(X={},c[V]=X);let _=X[N];_===void 0&&(_=S.clone(),X[N]=_,R.addEventListener("dispose",P)),S=_}if(S.visible=R.visible,S.wireframe=R.wireframe,E===Fi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let V=n.properties.get(S);V.light=C}return S}function b(A,R,C,E,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Fi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let N=e.update(A),X=A.material;if(Array.isArray(X)){let _=N.groups;for(let F=0,$=_.length;F<$;F++){let G=_[F],re=X[G.materialIndex];if(re&&re.visible){let j=M(A,re,E,S);A.onBeforeShadow(n,A,R,C,N,j,G),n.renderBufferDirect(C,null,N,j,A,G),A.onAfterShadow(n,A,R,C,N,j,G)}}}else if(X.visible){let _=M(A,X,E,S);A.onBeforeShadow(n,A,R,C,N,_,null),n.renderBufferDirect(C,null,N,_,A,null),A.onAfterShadow(n,A,R,C,N,_,null)}}let V=A.children;for(let N=0,X=V.length;N<X;N++)b(V[N],R,C,E,S)}function P(A){A.target.removeEventListener("dispose",P);for(let C in c){let E=c[C],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var I_={[Mu]:Su,[Eu]:Au,[wu]:Ru,[Lr]:Tu,[Su]:Mu,[Au]:Eu,[Ru]:wu,[Tu]:Lr};function L_(n,e){function t(){let B=!1,pe=new Tt,J=null,te=new Tt(0,0,0,0);return{setMask:function(ve){J!==ve&&!B&&(n.colorMask(ve,ve,ve,ve),J=ve)},setLocked:function(ve){B=ve},setClear:function(ve,ge,We,qt,gn){gn===!0&&(ve*=qt,ge*=qt,We*=qt),pe.set(ve,ge,We,qt),te.equals(pe)===!1&&(n.clearColor(ve,ge,We,qt),te.copy(pe))},reset:function(){B=!1,J=null,te.set(-1,0,0,0)}}}function i(){let B=!1,pe=!1,J=null,te=null,ve=null;return{setReversed:function(ge){if(pe!==ge){let We=e.get("EXT_clip_control");pe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let qt=ve;ve=null,this.setClear(qt)}pe=ge},getReversed:function(){return pe},setTest:function(ge){ge?de(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(ge){J!==ge&&!B&&(n.depthMask(ge),J=ge)},setFunc:function(ge){if(pe&&(ge=I_[ge]),te!==ge){switch(ge){case Mu:n.depthFunc(n.NEVER);break;case Su:n.depthFunc(n.ALWAYS);break;case Eu:n.depthFunc(n.LESS);break;case Lr:n.depthFunc(n.LEQUAL);break;case wu:n.depthFunc(n.EQUAL);break;case Tu:n.depthFunc(n.GEQUAL);break;case Au:n.depthFunc(n.GREATER);break;case Ru:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=ge}},setLocked:function(ge){B=ge},setClear:function(ge){ve!==ge&&(pe&&(ge=1-ge),n.clearDepth(ge),ve=ge)},reset:function(){B=!1,J=null,te=null,ve=null,pe=!1}}}function s(){let B=!1,pe=null,J=null,te=null,ve=null,ge=null,We=null,qt=null,gn=null;return{setTest:function(St){B||(St?de(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(St){pe!==St&&!B&&(n.stencilMask(St),pe=St)},setFunc:function(St,ii,Ci){(J!==St||te!==ii||ve!==Ci)&&(n.stencilFunc(St,ii,Ci),J=St,te=ii,ve=Ci)},setOp:function(St,ii,Ci){(ge!==St||We!==ii||qt!==Ci)&&(n.stencilOp(St,ii,Ci),ge=St,We=ii,qt=Ci)},setLocked:function(St){B=St},setClear:function(St){gn!==St&&(n.clearStencil(St),gn=St)},reset:function(){B=!1,pe=null,J=null,te=null,ve=null,ge=null,We=null,qt=null,gn=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},m=new WeakMap,d=[],v=null,x=!1,p=null,f=null,y=null,M=null,b=null,P=null,A=null,R=new ye(0,0,0),C=0,E=!1,S=null,D=null,V=null,N=null,X=null,_=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,$=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=$>=2);let re=null,j={},he=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),et=new Tt().fromArray(he),K=new Tt().fromArray(Oe);function ae(B,pe,J,te){let ve=new Uint8Array(4),ge=n.createTexture();n.bindTexture(B,ge),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<J;We++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,te,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(pe+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ge}let _e={};_e[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(n.DEPTH_TEST),o.setFunc(Lr),at(!1),lt(Ff),de(n.CULL_FACE),k(hs);function de(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function Ne(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function Ve(B,pe){return h[B]!==pe?(n.bindFramebuffer(B,pe),h[B]=pe,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=pe),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function it(B,pe){let J=d,te=!1;if(B){J=m.get(pe),J===void 0&&(J=[],m.set(pe,J));let ve=B.textures;if(J.length!==ve.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,We=ve.length;ge<We;ge++)J[ge]=n.COLOR_ATTACHMENT0+ge;J.length=ve.length,te=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,te=!0);te&&n.drawBuffers(J)}function Wt(B){return v!==B?(n.useProgram(B),v=B,!0):!1}let ht={[Bs]:n.FUNC_ADD,[ag]:n.FUNC_SUBTRACT,[lg]:n.FUNC_REVERSE_SUBTRACT};ht[cg]=n.MIN,ht[ug]=n.MAX;let Jt={[hg]:n.ZERO,[dg]:n.ONE,[fg]:n.SRC_COLOR,[_u]:n.SRC_ALPHA,[yg]:n.SRC_ALPHA_SATURATE,[xg]:n.DST_COLOR,[mg]:n.DST_ALPHA,[pg]:n.ONE_MINUS_SRC_COLOR,[bu]:n.ONE_MINUS_SRC_ALPHA,[vg]:n.ONE_MINUS_DST_COLOR,[gg]:n.ONE_MINUS_DST_ALPHA,[_g]:n.CONSTANT_COLOR,[bg]:n.ONE_MINUS_CONSTANT_COLOR,[Mg]:n.CONSTANT_ALPHA,[Sg]:n.ONE_MINUS_CONSTANT_ALPHA};function k(B,pe,J,te,ve,ge,We,qt,gn,St){if(B===hs){x===!0&&(Ne(n.BLEND),x=!1);return}if(x===!1&&(de(n.BLEND),x=!0),B!==og){if(B!==p||St!==E){if((f!==Bs||b!==Bs)&&(n.blendEquation(n.FUNC_ADD),f=Bs,b=Bs),St)switch(B){case Rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFunc(n.ONE,n.ONE);break;case Bf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Of:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Bf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Of:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,M=null,P=null,A=null,R.set(0,0,0),C=0,p=B,E=St}return}ve=ve||pe,ge=ge||J,We=We||te,(pe!==f||ve!==b)&&(n.blendEquationSeparate(ht[pe],ht[ve]),f=pe,b=ve),(J!==y||te!==M||ge!==P||We!==A)&&(n.blendFuncSeparate(Jt[J],Jt[te],Jt[ge],Jt[We]),y=J,M=te,P=ge,A=We),(qt.equals(R)===!1||gn!==C)&&(n.blendColor(qt.r,qt.g,qt.b,gn),R.copy(qt),C=gn),p=B,E=!1}function Xn(B,pe){B.side===Pn?Ne(n.CULL_FACE):de(n.CULL_FACE);let J=B.side===dn;pe&&(J=!J),at(J),B.blending===Rr&&B.transparent===!1?k(hs):k(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let te=B.stencilWrite;a.setTest(te),te&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ut(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function at(B){S!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),S=B)}function lt(B){B!==sg?(de(n.CULL_FACE),B!==D&&(B===Ff?n.cullFace(n.BACK):B===rg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),D=B}function Fe(B){B!==V&&(F&&n.lineWidth(B),V=B)}function Ut(B,pe,J){B?(de(n.POLYGON_OFFSET_FILL),(N!==pe||X!==J)&&(n.polygonOffset(pe,J),N=pe,X=J)):Ne(n.POLYGON_OFFSET_FILL)}function Ue(B){B?de(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function I(B){B===void 0&&(B=n.TEXTURE0+_-1),re!==B&&(n.activeTexture(B),re=B)}function w(B,pe,J){J===void 0&&(re===null?J=n.TEXTURE0+_-1:J=re);let te=j[J];te===void 0&&(te={type:void 0,texture:void 0},j[J]=te),(te.type!==B||te.texture!==pe)&&(re!==J&&(n.activeTexture(J),re=J),n.bindTexture(B,pe||_e[B]),te.type=B,te.texture=pe)}function W(){let B=j[re];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ee(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Be(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ke(B){et.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),et.copy(B))}function Se(B){K.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),K.copy(B))}function ct(B,pe){let J=c.get(pe);J===void 0&&(J=new WeakMap,c.set(pe,J));let te=J.get(B);te===void 0&&(te=n.getUniformBlockIndex(pe,B.name),J.set(B,te))}function Ke(B,pe){let te=c.get(pe).get(B);l.get(pe)!==te&&(n.uniformBlockBinding(pe,te,B.__bindingPointIndex),l.set(pe,te))}function It(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},re=null,j={},h={},m=new WeakMap,d=[],v=null,x=!1,p=null,f=null,y=null,M=null,b=null,P=null,A=null,R=new ye(0,0,0),C=0,E=!1,S=null,D=null,V=null,N=null,X=null,et.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Ne,bindFramebuffer:Ve,drawBuffers:it,useProgram:Wt,setBlending:k,setMaterial:Xn,setFlipSided:at,setCullFace:lt,setLineWidth:Fe,setPolygonOffset:Ut,setScissorTest:Ue,activeTexture:I,bindTexture:w,unbindTexture:W,compressedTexImage2D:ee,compressedTexImage3D:ie,texImage2D:Me,texImage3D:Be,updateUBOMapping:ct,uniformBlockBinding:Ke,texStorage2D:dt,texStorage3D:oe,texSubImage2D:Q,texSubImage3D:Ie,compressedTexSubImage2D:me,compressedTexSubImage3D:be,scissor:ke,viewport:Se,reset:It}}function Up(n,e,t,i){let s=D_(i);switch(t){case Qp:return n*e;case tm:return n*e;case nm:return n*e*2;case $o:return n*e/s.components*s.byteLength;case Yh:return n*e/s.components*s.byteLength;case im:return n*e*2/s.components*s.byteLength;case Zh:return n*e*2/s.components*s.byteLength;case em:return n*e*3/s.components*s.byteLength;case li:return n*e*4/s.components*s.byteLength;case Jh:return n*e*4/s.components*s.byteLength;case sl:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ol:case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Du:case Nu:return Math.max(n,16)*Math.max(e,8)/4;case Lu:case Uu:return Math.max(n,8)*Math.max(e,8)/2;case Fu:case Bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ku:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Hu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case qu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Yu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ju:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $u:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ku:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ju:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ll:case Qu:case eh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sm:case th:return Math.ceil(n/4)*Math.ceil(e/4)*8;case nh:case ih:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D_(n){switch(n){case Hi:case $p:return{byteLength:1,components:1};case Ho:case Kp:case Xs:return{byteLength:2,components:1};case Xh:case qh:return{byteLength:2,components:4};case Vi:case Wh:case vi:return{byteLength:4,components:1};case jp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function U_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,u=new WeakMap,h,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,w){return d?new OffscreenCanvas(I,w):dl("canvas")}function x(I,w,W){let ee=1,ie=Ue(I);if((ie.width>W||ie.height>W)&&(ee=W/Math.max(ie.width,ie.height)),ee<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(ee*ie.width),Ie=Math.floor(ee*ie.height);h===void 0&&(h=v(Q,Ie));let me=w?v(Q,Ie):h;return me.width=Q,me.height=Ie,me.getContext("2d").drawImage(I,0,0,Q,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Q+"x"+Ie+")."),me}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function p(I){return I.generateMipmaps}function f(I){n.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,w,W,ee,ie=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=w;if(w===n.RED&&(W===n.FLOAT&&(Q=n.R32F),W===n.HALF_FLOAT&&(Q=n.R16F),W===n.UNSIGNED_BYTE&&(Q=n.R8)),w===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.R8UI),W===n.UNSIGNED_SHORT&&(Q=n.R16UI),W===n.UNSIGNED_INT&&(Q=n.R32UI),W===n.BYTE&&(Q=n.R8I),W===n.SHORT&&(Q=n.R16I),W===n.INT&&(Q=n.R32I)),w===n.RG&&(W===n.FLOAT&&(Q=n.RG32F),W===n.HALF_FLOAT&&(Q=n.RG16F),W===n.UNSIGNED_BYTE&&(Q=n.RG8)),w===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RG8UI),W===n.UNSIGNED_SHORT&&(Q=n.RG16UI),W===n.UNSIGNED_INT&&(Q=n.RG32UI),W===n.BYTE&&(Q=n.RG8I),W===n.SHORT&&(Q=n.RG16I),W===n.INT&&(Q=n.RG32I)),w===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),W===n.UNSIGNED_INT&&(Q=n.RGB32UI),W===n.BYTE&&(Q=n.RGB8I),W===n.SHORT&&(Q=n.RGB16I),W===n.INT&&(Q=n.RGB32I)),w===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),W===n.UNSIGNED_INT&&(Q=n.RGBA32UI),W===n.BYTE&&(Q=n.RGBA8I),W===n.SHORT&&(Q=n.RGBA16I),W===n.INT&&(Q=n.RGBA32I)),w===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),w===n.RGBA){let Ie=ie?Ol:ft.getTransfer(ee);W===n.FLOAT&&(Q=n.RGBA32F),W===n.HALF_FLOAT&&(Q=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Q=Ie===wt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function b(I,w){let W;return I?w===null||w===Vi||w===Fr?W=n.DEPTH24_STENCIL8:w===vi?W=n.DEPTH32F_STENCIL8:w===Ho&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vi||w===Fr?W=n.DEPTH_COMPONENT24:w===vi?W=n.DEPTH_COMPONENT32F:w===Ho&&(W=n.DEPTH_COMPONENT16),W}function P(I,w){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==On&&I.minFilter!==Tn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function A(I){let w=I.target;w.removeEventListener("dispose",A),C(w),w.isVideoTexture&&u.delete(w)}function R(I){let w=I.target;w.removeEventListener("dispose",R),S(w)}function C(I){let w=i.get(I);if(w.__webglInit===void 0)return;let W=I.source,ee=m.get(W);if(ee){let ie=ee[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&E(I),Object.keys(ee).length===0&&m.delete(W)}i.remove(I)}function E(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let W=I.source,ee=m.get(W);delete ee[w.__cacheKey],o.memory.textures--}function S(I){let w=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let ie=0;ie<w.__webglFramebuffer[ee].length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[ee][ie]);else n.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)n.deleteFramebuffer(w.__webglFramebuffer[ee]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=I.textures;for(let ee=0,ie=W.length;ee<ie;ee++){let Q=i.get(W[ee]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(W[ee])}i.remove(I)}let D=0;function V(){D=0}function N(){let I=D;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function X(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function _(I,w){let W=i.get(I);if(I.isVideoTexture&&Fe(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let ee=I.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,I,w);return}}t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+w)}function F(I,w){let W=i.get(I);if(I.version>0&&W.__version!==I.version){K(W,I,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+w)}function $(I,w){let W=i.get(I);if(I.version>0&&W.__version!==I.version){K(W,I,w);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+w)}function G(I,w){let W=i.get(I);if(I.version>0&&W.__version!==I.version){ae(W,I,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+w)}let re={[Nr]:n.REPEAT,[ks]:n.CLAMP_TO_EDGE,[Iu]:n.MIRRORED_REPEAT},j={[On]:n.NEAREST,[Dg]:n.NEAREST_MIPMAP_NEAREST,[Pa]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[Oc]:n.LINEAR_MIPMAP_NEAREST,[Oi]:n.LINEAR_MIPMAP_LINEAR},he={[Bg]:n.NEVER,[Gg]:n.ALWAYS,[Og]:n.LESS,[om]:n.LEQUAL,[zg]:n.EQUAL,[Vg]:n.GEQUAL,[kg]:n.GREATER,[Hg]:n.NOTEQUAL};function Oe(I,w){if(w.type===vi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Tn||w.magFilter===Oc||w.magFilter===Pa||w.magFilter===Oi||w.minFilter===Tn||w.minFilter===Oc||w.minFilter===Pa||w.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,re[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,re[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,re[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,j[w.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,j[w.minFilter]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,he[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===On||w.minFilter!==Pa&&w.minFilter!==Oi||w.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function et(I,w){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",A));let ee=w.source,ie=m.get(ee);ie===void 0&&(ie={},m.set(ee,ie));let Q=X(w);if(Q!==I.__cacheKey){ie[Q]===void 0&&(ie[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[Q].usedTimes++;let Ie=ie[I.__cacheKey];Ie!==void 0&&(ie[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&E(w)),I.__cacheKey=Q,I.__webglTexture=ie[Q].texture}return W}function K(I,w,W){let ee=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=n.TEXTURE_3D);let ie=et(I,w),Q=w.source;t.bindTexture(ee,I.__webglTexture,n.TEXTURE0+W);let Ie=i.get(Q);if(Q.version!==Ie.__version||ie===!0){t.activeTexture(n.TEXTURE0+W);let me=ft.getPrimaries(ft.workingColorSpace),be=w.colorSpace===us?null:ft.getPrimaries(w.colorSpace),dt=w.colorSpace===us||me===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let oe=x(w.image,!1,s.maxTextureSize);oe=Ut(w,oe);let Me=r.convert(w.format,w.colorSpace),Be=r.convert(w.type),ke=M(w.internalFormat,Me,Be,w.colorSpace,w.isVideoTexture);Oe(ee,w);let Se,ct=w.mipmaps,Ke=w.isVideoTexture!==!0,It=Ie.__version===void 0||ie===!0,B=Q.dataReady,pe=P(w,oe);if(w.isDepthTexture)ke=b(w.format===Br,w.type),It&&(Ke?t.texStorage2D(n.TEXTURE_2D,1,ke,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,ke,oe.width,oe.height,0,Me,Be,null));else if(w.isDataTexture)if(ct.length>0){Ke&&It&&t.texStorage2D(n.TEXTURE_2D,pe,ke,ct[0].width,ct[0].height);for(let J=0,te=ct.length;J<te;J++)Se=ct[J],Ke?B&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Se.width,Se.height,Me,Be,Se.data):t.texImage2D(n.TEXTURE_2D,J,ke,Se.width,Se.height,0,Me,Be,Se.data);w.generateMipmaps=!1}else Ke?(It&&t.texStorage2D(n.TEXTURE_2D,pe,ke,oe.width,oe.height),B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe.width,oe.height,Me,Be,oe.data)):t.texImage2D(n.TEXTURE_2D,0,ke,oe.width,oe.height,0,Me,Be,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ke&&It&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ke,ct[0].width,ct[0].height,oe.depth);for(let J=0,te=ct.length;J<te;J++)if(Se=ct[J],w.format!==li)if(Me!==null)if(Ke){if(B)if(w.layerUpdates.size>0){let ve=Up(Se.width,Se.height,w.format,w.type);for(let ge of w.layerUpdates){let We=Se.data.subarray(ge*ve/Se.data.BYTES_PER_ELEMENT,(ge+1)*ve/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,ge,Se.width,Se.height,1,Me,We)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Se.width,Se.height,oe.depth,Me,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,ke,Se.width,Se.height,oe.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Se.width,Se.height,oe.depth,Me,Be,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,ke,Se.width,Se.height,oe.depth,0,Me,Be,Se.data)}else{Ke&&It&&t.texStorage2D(n.TEXTURE_2D,pe,ke,ct[0].width,ct[0].height);for(let J=0,te=ct.length;J<te;J++)Se=ct[J],w.format!==li?Me!==null?Ke?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,J,ke,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?B&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Se.width,Se.height,Me,Be,Se.data):t.texImage2D(n.TEXTURE_2D,J,ke,Se.width,Se.height,0,Me,Be,Se.data)}else if(w.isDataArrayTexture)if(Ke){if(It&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ke,oe.width,oe.height,oe.depth),B)if(w.layerUpdates.size>0){let J=Up(oe.width,oe.height,w.format,w.type);for(let te of w.layerUpdates){let ve=oe.data.subarray(te*J/oe.data.BYTES_PER_ELEMENT,(te+1)*J/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,oe.width,oe.height,1,Me,Be,ve)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,Be,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,oe.width,oe.height,oe.depth,0,Me,Be,oe.data);else if(w.isData3DTexture)Ke?(It&&t.texStorage3D(n.TEXTURE_3D,pe,ke,oe.width,oe.height,oe.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,Be,oe.data)):t.texImage3D(n.TEXTURE_3D,0,ke,oe.width,oe.height,oe.depth,0,Me,Be,oe.data);else if(w.isFramebufferTexture){if(It)if(Ke)t.texStorage2D(n.TEXTURE_2D,pe,ke,oe.width,oe.height);else{let J=oe.width,te=oe.height;for(let ve=0;ve<pe;ve++)t.texImage2D(n.TEXTURE_2D,ve,ke,J,te,0,Me,Be,null),J>>=1,te>>=1}}else if(ct.length>0){if(Ke&&It){let J=Ue(ct[0]);t.texStorage2D(n.TEXTURE_2D,pe,ke,J.width,J.height)}for(let J=0,te=ct.length;J<te;J++)Se=ct[J],Ke?B&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Me,Be,Se):t.texImage2D(n.TEXTURE_2D,J,ke,Me,Be,Se);w.generateMipmaps=!1}else if(Ke){if(It){let J=Ue(oe);t.texStorage2D(n.TEXTURE_2D,pe,ke,J.width,J.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Be,oe)}else t.texImage2D(n.TEXTURE_2D,0,ke,Me,Be,oe);p(w)&&f(ee),Ie.__version=Q.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ae(I,w,W){if(w.image.length!==6)return;let ee=et(I,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+W);let Q=i.get(ie);if(ie.version!==Q.__version||ee===!0){t.activeTexture(n.TEXTURE0+W);let Ie=ft.getPrimaries(ft.workingColorSpace),me=w.colorSpace===us?null:ft.getPrimaries(w.colorSpace),be=w.colorSpace===us||Ie===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let dt=w.isCompressedTexture||w.image[0].isCompressedTexture,oe=w.image[0]&&w.image[0].isDataTexture,Me=[];for(let te=0;te<6;te++)!dt&&!oe?Me[te]=x(w.image[te],!0,s.maxCubemapSize):Me[te]=oe?w.image[te].image:w.image[te],Me[te]=Ut(w,Me[te]);let Be=Me[0],ke=r.convert(w.format,w.colorSpace),Se=r.convert(w.type),ct=M(w.internalFormat,ke,Se,w.colorSpace),Ke=w.isVideoTexture!==!0,It=Q.__version===void 0||ee===!0,B=ie.dataReady,pe=P(w,Be);Oe(n.TEXTURE_CUBE_MAP,w);let J;if(dt){Ke&&It&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,ct,Be.width,Be.height);for(let te=0;te<6;te++){J=Me[te].mipmaps;for(let ve=0;ve<J.length;ve++){let ge=J[ve];w.format!==li?ke!==null?Ke?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,0,0,ge.width,ge.height,ke,ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,ct,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,0,0,ge.width,ge.height,ke,Se,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve,ct,ge.width,ge.height,0,ke,Se,ge.data)}}}else{if(J=w.mipmaps,Ke&&It){J.length>0&&pe++;let te=Ue(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,ct,te.width,te.height)}for(let te=0;te<6;te++)if(oe){Ke?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Me[te].width,Me[te].height,ke,Se,Me[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ct,Me[te].width,Me[te].height,0,ke,Se,Me[te].data);for(let ve=0;ve<J.length;ve++){let We=J[ve].image[te].image;Ke?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,0,0,We.width,We.height,ke,Se,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,ct,We.width,We.height,0,ke,Se,We.data)}}else{Ke?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ke,Se,Me[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ct,ke,Se,Me[te]);for(let ve=0;ve<J.length;ve++){let ge=J[ve];Ke?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,0,0,ke,Se,ge.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve+1,ct,ke,Se,ge.image[te])}}}p(w)&&f(n.TEXTURE_CUBE_MAP),Q.__version=ie.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function _e(I,w,W,ee,ie,Q){let Ie=r.convert(W.format,W.colorSpace),me=r.convert(W.type),be=M(W.internalFormat,Ie,me,W.colorSpace),dt=i.get(w),oe=i.get(W);if(oe.__renderTarget=w,!dt.__hasExternalTextures){let Me=Math.max(1,w.width>>Q),Be=Math.max(1,w.height>>Q);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Q,be,Me,Be,w.depth,0,Ie,me,null):t.texImage2D(ie,Q,be,Me,Be,0,Ie,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),lt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ie,oe.__webglTexture,0,at(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ie,oe.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(I,w,W){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let ee=w.depthTexture,ie=ee&&ee.isDepthTexture?ee.type:null,Q=b(w.stencilBuffer,ie),Ie=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=at(w);lt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,Q,w.width,w.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,Q,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Q,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,I)}else{let ee=w.textures;for(let ie=0;ie<ee.length;ie++){let Q=ee[ie],Ie=r.convert(Q.format,Q.colorSpace),me=r.convert(Q.type),be=M(Q.internalFormat,Ie,me,Q.colorSpace),dt=at(w);W&&lt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,be,w.width,w.height):lt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,be,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,be,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(w.depthTexture);ee.__renderTarget=w,(!ee.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),_(w.depthTexture,0);let ie=ee.__webglTexture,Q=at(w);if(w.depthTexture.format===Cr)lt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(w.depthTexture.format===Br)lt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ve(I){let w=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ee=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",ie)};ee.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=ee}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Ne(w.__webglFramebuffer,I)}else if(W){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=n.createRenderbuffer(),de(w.__webglDepthbuffer[ee],I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),de(w.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(I,w,W){let ee=i.get(I);w!==void 0&&_e(ee.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ve(I)}function Wt(I){let w=I.texture,W=i.get(I),ee=i.get(w);I.addEventListener("dispose",R);let ie=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Ie=ie.length>1;if(Ie||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=w.version,o.memory.textures++),Q){W.__webglFramebuffer=[];for(let me=0;me<6;me++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[me]=[];for(let be=0;be<w.mipmaps.length;be++)W.__webglFramebuffer[me][be]=n.createFramebuffer()}else W.__webglFramebuffer[me]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let me=0;me<w.mipmaps.length;me++)W.__webglFramebuffer[me]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let me=0,be=ie.length;me<be;me++){let dt=i.get(ie[me]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&lt(I)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let me=0;me<ie.length;me++){let be=ie[me];W.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[me]);let dt=r.convert(be.format,be.colorSpace),oe=r.convert(be.type),Me=M(be.internalFormat,dt,oe,be.colorSpace,I.isXRRenderTarget===!0),Be=at(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Me,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,W.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),de(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,w);for(let me=0;me<6;me++)if(w.mipmaps&&w.mipmaps.length>0)for(let be=0;be<w.mipmaps.length;be++)_e(W.__webglFramebuffer[me][be],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,be);else _e(W.__webglFramebuffer[me],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);p(w)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let me=0,be=ie.length;me<be;me++){let dt=ie[me],oe=i.get(dt);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture),Oe(n.TEXTURE_2D,dt),_e(W.__webglFramebuffer,I,dt,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,0),p(dt)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(me=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,ee.__webglTexture),Oe(me,w),w.mipmaps&&w.mipmaps.length>0)for(let be=0;be<w.mipmaps.length;be++)_e(W.__webglFramebuffer[be],I,w,n.COLOR_ATTACHMENT0,me,be);else _e(W.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,me,0);p(w)&&f(me),t.unbindTexture()}I.depthBuffer&&Ve(I)}function ht(I){let w=I.textures;for(let W=0,ee=w.length;W<ee;W++){let ie=w[W];if(p(ie)){let Q=y(I),Ie=i.get(ie).__webglTexture;t.bindTexture(Q,Ie),f(Q),t.unbindTexture()}}}let Jt=[],k=[];function Xn(I){if(I.samples>0){if(lt(I)===!1){let w=I.textures,W=I.width,ee=I.height,ie=n.COLOR_BUFFER_BIT,Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(I),me=w.length>1;if(me)for(let be=0;be<w.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let be=0;be<w.length;be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[be]);let dt=i.get(w[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,dt,0)}n.blitFramebuffer(0,0,W,ee,0,0,W,ee,ie,n.NEAREST),l===!0&&(Jt.length=0,k.length=0,Jt.push(n.COLOR_ATTACHMENT0+be),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Jt.push(Q),k.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let be=0;be<w.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[be]);let dt=i.get(w[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,dt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function at(I){return Math.min(s.maxSamples,I.samples)}function lt(I){let w=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Fe(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Ut(I,w){let W=I.colorSpace,ee=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==$r&&W!==us&&(ft.getTransfer(W)===wt?(ee!==li||ie!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=V,this.setTexture2D=_,this.setTexture2DArray=F,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=it,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Xn,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=lt}function N_(n,e){function t(i,s=us){let r,o=ft.getTransfer(s);if(i===Hi)return n.UNSIGNED_BYTE;if(i===Xh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$p)return n.BYTE;if(i===Kp)return n.SHORT;if(i===Ho)return n.UNSIGNED_SHORT;if(i===Wh)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Xs)return n.HALF_FLOAT;if(i===Qp)return n.ALPHA;if(i===em)return n.RGB;if(i===li)return n.RGBA;if(i===tm)return n.LUMINANCE;if(i===nm)return n.LUMINANCE_ALPHA;if(i===Cr)return n.DEPTH_COMPONENT;if(i===Br)return n.DEPTH_STENCIL;if(i===$o)return n.RED;if(i===Yh)return n.RED_INTEGER;if(i===im)return n.RG;if(i===Zh)return n.RG_INTEGER;if(i===Jh)return n.RGBA_INTEGER;if(i===sl||i===rl||i===ol||i===al)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===al)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lu||i===Du||i===Uu||i===Nu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Du)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fu||i===Bu||i===Ou)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fu||i===Bu)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ou)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===zu||i===ku||i===Hu||i===Vu||i===Gu||i===Wu||i===Xu||i===qu||i===Yu||i===Zu||i===Ju||i===$u||i===Ku||i===ju)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ku)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ju)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$u)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ku)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ju)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ll||i===Qu||i===eh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ll)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sm||i===th||i===nh||i===ih)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var xh=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Xt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},F_={type:"move"},Oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),f=this._getHandJoint(c,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),d=.02,v=.005;c.inputState.pinching&&m>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O_=`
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

}`,vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new zn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Yt({vertexShader:B_,fragmentShader:O_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ce(new zr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends fs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,m=null,d=null,v=null,x=new vh,p=t.getContextAttributes(),f=null,y=null,M=[],b=[],P=new fe,A=null,R=new hn;R.viewport=new Tt;let C=new hn;C.viewport=new Tt;let E=[R,C],S=new xh,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=M[K];return ae===void 0&&(ae=new Oo,M[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=M[K];return ae===void 0&&(ae=new Oo,M[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=M[K];return ae===void 0&&(ae=new Oo,M[K]=ae),ae.getHandSpace()};function N(K){let ae=b.indexOf(K.inputSource);if(ae===-1)return;let _e=M[ae];_e!==void 0&&(_e.update(K.inputSource,K.frame,c||o),_e.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",_);for(let K=0;K<M.length;K++){let ae=b[K];ae!==null&&(b[K]=null,M[K].disconnect(ae))}D=null,V=null,x.reset(),e.setRenderTarget(f),d=null,m=null,h=null,s=null,y=null,et.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",X),s.addEventListener("inputsourceschange",_),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let ae={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new yn(d.framebufferWidth,d.framebufferHeight,{format:li,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ae=null,_e=null,de=null;p.depth&&(de=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=p.stencil?Br:Cr,_e=p.stencil?Fr:Vi);let Ne={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};h=new XRWebGLBinding(s,t),m=h.createProjectionLayer(Ne),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),y=new yn(m.textureWidth,m.textureHeight,{format:li,type:Hi,depthTexture:new Hr(m.textureWidth,m.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function _(K){for(let ae=0;ae<K.removed.length;ae++){let _e=K.removed[ae],de=b.indexOf(_e);de>=0&&(b[de]=null,M[de].disconnect(_e))}for(let ae=0;ae<K.added.length;ae++){let _e=K.added[ae],de=b.indexOf(_e);if(de===-1){for(let Ve=0;Ve<M.length;Ve++)if(Ve>=b.length){b.push(_e),de=Ve;break}else if(b[Ve]===null){b[Ve]=_e,de=Ve;break}if(de===-1)break}let Ne=M[de];Ne&&Ne.connect(_e)}}let F=new L,$=new L;function G(K,ae,_e){F.setFromMatrixPosition(ae.matrixWorld),$.setFromMatrixPosition(_e.matrixWorld);let de=F.distanceTo($),Ne=ae.projectionMatrix.elements,Ve=_e.projectionMatrix.elements,it=Ne[14]/(Ne[10]-1),Wt=Ne[14]/(Ne[10]+1),ht=(Ne[9]+1)/Ne[5],Jt=(Ne[9]-1)/Ne[5],k=(Ne[8]-1)/Ne[0],Xn=(Ve[8]+1)/Ve[0],at=it*k,lt=it*Xn,Fe=de/(-k+Xn),Ut=Fe*-k;if(ae.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ut),K.translateZ(Fe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ne[10]===-1)K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let Ue=it+Fe,I=Wt+Fe,w=at-Ut,W=lt+(de-Ut),ee=ht*Wt/I*Ue,ie=Jt*Wt/I*Ue;K.projectionMatrix.makePerspective(w,W,ee,ie,Ue,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function re(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ae=K.near,_e=K.far;x.texture!==null&&(x.depthNear>0&&(ae=x.depthNear),x.depthFar>0&&(_e=x.depthFar)),S.near=C.near=R.near=ae,S.far=C.far=R.far=_e,(D!==S.near||V!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,V=S.far),R.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,S.layers.mask=R.layers.mask|C.layers.mask;let de=K.parent,Ne=S.cameras;re(S,de);for(let Ve=0;Ve<Ne.length;Ve++)re(Ne[Ve],de);Ne.length===2?G(S,R,C):S.projectionMatrix.copy(R.projectionMatrix),j(K,S,de)};function j(K,ae,_e){_e===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(_e.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=hl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(m===null&&d===null))return l},this.setFoveation=function(K){l=K,m!==null&&(m.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let he=null;function Oe(K,ae){if(u=ae.getViewerPose(c||o),v=ae,u!==null){let _e=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let de=!1;_e.length!==S.cameras.length&&(S.cameras.length=0,de=!0);for(let Ve=0;Ve<_e.length;Ve++){let it=_e[Ve],Wt=null;if(d!==null)Wt=d.getViewport(it);else{let Jt=h.getViewSubImage(m,it);Wt=Jt.viewport,Ve===0&&(e.setRenderTargetTextures(y,Jt.colorTexture,m.ignoreDepthValues?void 0:Jt.depthStencilTexture),e.setRenderTarget(y))}let ht=E[Ve];ht===void 0&&(ht=new hn,ht.layers.enable(Ve),ht.viewport=new Tt,E[Ve]=ht),ht.matrix.fromArray(it.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(it.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Ve===0&&(S.matrix.copy(ht.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),de===!0&&S.cameras.push(ht)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let Ve=h.getDepthInformation(_e[0]);Ve&&Ve.isValid&&Ve.texture&&x.init(e,Ve,s.renderState)}}for(let _e=0;_e<M.length;_e++){let de=b[_e],Ne=M[_e];de!==null&&Ne!==void 0&&Ne.update(de,ae,c||o)}he&&he(K,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),v=null}let et=new um;et.setAnimationLoop(Oe),this.setAnimationLoop=function(K){he=K},this.dispose=function(){}}},Ns=new bi,z_=new st;function k_(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,cm(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,M,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f)):f.isMeshStandardMaterial?(r(p,f),m(p,f),f.isMeshPhysicalMaterial&&d(p,f,b)):f.isMeshMatcapMaterial?(r(p,f),v(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),x(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,y,M):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===dn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===dn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=e.get(f),M=y.envMap,b=y.envMapRotation;M&&(p.envMap.value=M,Ns.copy(b),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),p.envMapRotation.value.setFromMatrix4(z_.makeRotationFromEuler(Ns)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,y,M){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=M*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function m(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,y){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===dn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let y=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function H_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let b=M.program;i.uniformBlockBinding(y,b)}function c(y,M){let b=s[y.id];b===void 0&&(v(y),b=u(y),s[y.id]=b,y.addEventListener("dispose",p));let P=M.program;i.updateUBOMapping(y,P);let A=e.render.frame;r[y.id]!==A&&(m(y),r[y.id]=A)}function u(y){let M=h();y.__bindingPointIndex=M;let b=n.createBuffer(),P=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,b),b}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(y){let M=s[y.id],b=y.uniforms,P=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,R=b.length;A<R;A++){let C=Array.isArray(b[A])?b[A]:[b[A]];for(let E=0,S=C.length;E<S;E++){let D=C[E];if(d(D,A,E,P)===!0){let V=D.__offset,N=Array.isArray(D.value)?D.value:[D.value],X=0;for(let _=0;_<N.length;_++){let F=N[_],$=x(F);typeof F=="number"||typeof F=="boolean"?(D.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,V+X,D.__data)):F.isMatrix3?(D.__data[0]=F.elements[0],D.__data[1]=F.elements[1],D.__data[2]=F.elements[2],D.__data[3]=0,D.__data[4]=F.elements[3],D.__data[5]=F.elements[4],D.__data[6]=F.elements[5],D.__data[7]=0,D.__data[8]=F.elements[6],D.__data[9]=F.elements[7],D.__data[10]=F.elements[8],D.__data[11]=0):(F.toArray(D.__data,X),X+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,M,b,P){let A=y.value,R=M+"_"+b;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{let C=P[R];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return P[R]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function v(y){let M=y.uniforms,b=0,P=16;for(let R=0,C=M.length;R<C;R++){let E=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,D=E.length;S<D;S++){let V=E[S],N=Array.isArray(V.value)?V.value:[V.value];for(let X=0,_=N.length;X<_;X++){let F=N[X],$=x(F),G=b%P,re=G%$.boundary,j=G+re;b+=re,j!==0&&P-j<$.storage&&(b+=P-j),V.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=b,b+=$.storage}}}let A=b%P;return A>0&&(b+=P-A),y.__size=b,y.__cache={},this}function x(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){let M=y.target;M.removeEventListener("dispose",p);let b=o.indexOf(M.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var _l=class{constructor(e={}){let{canvas:t=Xg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let v=new Uint32Array(4),x=new Int32Array(4),p=null,f=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zn,this.toneMapping=yi,this.toneMappingExposure=1;let b=this,P=!1,A=0,R=0,C=null,E=-1,S=null,D=new Tt,V=new Tt,N=null,X=new ye(0),_=0,F=t.width,$=t.height,G=1,re=null,j=null,he=new Tt(0,0,F,$),Oe=new Tt(0,0,F,$),et=!1,K=new Wo,ae=!1,_e=!1,de=new st,Ne=new st,Ve=new L,it=new Tt,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function Jt(){return C===null?G:1}let k=i;function Xn(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ge,!1),k===null){let O="webgl2";if(k=Xn(O,T),k===null)throw Xn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let at,lt,Fe,Ut,Ue,I,w,W,ee,ie,Q,Ie,me,be,dt,oe,Me,Be,ke,Se,ct,Ke,It,B;function pe(){at=new iy(k),at.init(),Ke=new N_(k,at),lt=new Kv(k,at,e,Ke),Fe=new L_(k,at),lt.reverseDepthBuffer&&m&&Fe.buffers.depth.setReversed(!0),Ut=new oy(k),Ue=new y_,I=new U_(k,at,Fe,Ue,lt,Ke,Ut),w=new Qv(b),W=new ny(b),ee=new fx(k),It=new Jv(k,ee),ie=new sy(k,ee,Ut,It),Q=new ly(k,ie,ee,Ut),ke=new ay(k,lt,I),oe=new jv(Ue),Ie=new v_(b,w,W,at,lt,It,oe),me=new k_(b,Ue),be=new b_,dt=new A_(at),Be=new Zv(b,w,W,Fe,Q,d,l),Me=new P_(b,Q,lt),B=new H_(k,Ut,lt,Fe),Se=new $v(k,at,Ut),ct=new ry(k,at,Ut),Ut.programs=Ie.programs,b.capabilities=lt,b.extensions=at,b.properties=Ue,b.renderLists=be,b.shadowMap=Me,b.state=Fe,b.info=Ut}pe();let J=new yh(b,k);this.xr=J,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=at.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=at.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(F,$,!1))},this.getSize=function(T){return T.set(F,$)},this.setSize=function(T,O,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,$=O,t.width=Math.floor(T*G),t.height=Math.floor(O*G),q===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(F*G,$*G).floor()},this.setDrawingBufferSize=function(T,O,q){F=T,$=O,G=q,t.width=Math.floor(T*q),t.height=Math.floor(O*q),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(he)},this.setViewport=function(T,O,q,Y){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,O,q,Y),Fe.viewport(D.copy(he).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(Oe)},this.setScissor=function(T,O,q,Y){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,O,q,Y),Fe.scissor(V.copy(Oe).multiplyScalar(G).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(T){Fe.setScissorTest(et=T)},this.setOpaqueSort=function(T){re=T},this.setTransparentSort=function(T){j=T},this.getClearColor=function(T){return T.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(T=!0,O=!0,q=!0){let Y=0;if(T){let z=!1;if(C!==null){let le=C.texture.format;z=le===Jh||le===Zh||le===Yh}if(z){let le=C.texture.type,xe=le===Hi||le===Vi||le===Ho||le===Fr||le===Xh||le===qh,Te=Be.getClearColor(),Ae=Be.getClearAlpha(),He=Te.r,Xe=Te.g,Re=Te.b;xe?(v[0]=He,v[1]=Xe,v[2]=Re,v[3]=Ae,k.clearBufferuiv(k.COLOR,0,v)):(x[0]=He,x[1]=Xe,x[2]=Re,x[3]=Ae,k.clearBufferiv(k.COLOR,0,x))}else Y|=k.COLOR_BUFFER_BIT}O&&(Y|=k.DEPTH_BUFFER_BIT),q&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),be.dispose(),dt.dispose(),Ue.dispose(),w.dispose(),W.dispose(),Q.dispose(),It.dispose(),B.dispose(),Ie.dispose(),J.dispose(),J.removeEventListener("sessionstart",Rf),J.removeEventListener("sessionend",Cf),Cs.stop()};function te(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=Ut.autoReset,O=Me.enabled,q=Me.autoUpdate,Y=Me.needsUpdate,z=Me.type;pe(),Ut.autoReset=T,Me.enabled=O,Me.autoUpdate=q,Me.needsUpdate=Y,Me.type=z}function ge(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){let O=T.target;O.removeEventListener("dispose",We),qt(O)}function qt(T){gn(T),Ue.remove(T)}function gn(T){let O=Ue.get(T).programs;O!==void 0&&(O.forEach(function(q){Ie.releaseProgram(q)}),T.isShaderMaterial&&Ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,q,Y,z,le){O===null&&(O=Wt);let xe=z.isMesh&&z.matrixWorld.determinant()<0,Te=tg(T,O,q,Y,z);Fe.setMaterial(Y,xe);let Ae=q.index,He=1;if(Y.wireframe===!0){if(Ae=ie.getWireframeAttribute(q),Ae===void 0)return;He=2}let Xe=q.drawRange,Re=q.attributes.position,pt=Xe.start*He,Lt=(Xe.start+Xe.count)*He;le!==null&&(pt=Math.max(pt,le.start*He),Lt=Math.min(Lt,(le.start+le.count)*He)),Ae!==null?(pt=Math.max(pt,0),Lt=Math.min(Lt,Ae.count)):Re!=null&&(pt=Math.max(pt,0),Lt=Math.min(Lt,Re.count));let Nt=Lt-pt;if(Nt<0||Nt===1/0)return;It.setup(z,Y,Te,q,Ae);let Rn,_t=Se;if(Ae!==null&&(Rn=ee.get(Ae),_t=ct,_t.setIndex(Rn)),z.isMesh)Y.wireframe===!0?(Fe.setLineWidth(Y.wireframeLinewidth*Jt()),_t.setMode(k.LINES)):_t.setMode(k.TRIANGLES);else if(z.isLine){let Le=Y.linewidth;Le===void 0&&(Le=1),Fe.setLineWidth(Le*Jt()),z.isLineSegments?_t.setMode(k.LINES):z.isLineLoop?_t.setMode(k.LINE_LOOP):_t.setMode(k.LINE_STRIP)}else z.isPoints?_t.setMode(k.POINTS):z.isSprite&&_t.setMode(k.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)_t.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))_t.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Le=z._multiDrawStarts,Pi=z._multiDrawCounts,bt=z._multiDrawCount,si=Ae?ee.get(Ae).bytesPerElement:1,hr=Ue.get(Y).currentProgram.getUniforms();for(let Nn=0;Nn<bt;Nn++)hr.setValue(k,"_gl_DrawID",Nn),_t.render(Le[Nn]/si,Pi[Nn])}else if(z.isInstancedMesh)_t.renderInstances(pt,Nt,z.count);else if(q.isInstancedBufferGeometry){let Le=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pi=Math.min(q.instanceCount,Le);_t.renderInstances(pt,Nt,Pi)}else _t.render(pt,Nt)};function St(T,O,q){T.transparent===!0&&T.side===Pn&&T.forceSinglePass===!1?(T.side=dn,T.needsUpdate=!0,Ca(T,O,q),T.side=ds,T.needsUpdate=!0,Ca(T,O,q),T.side=Pn):Ca(T,O,q)}this.compile=function(T,O,q=null){q===null&&(q=T),f=dt.get(q),f.init(O),M.push(f),q.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),T!==q&&T.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();let Y=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let le=z.material;if(le)if(Array.isArray(le))for(let xe=0;xe<le.length;xe++){let Te=le[xe];St(Te,q,z),Y.add(Te)}else St(le,q,z),Y.add(le)}),M.pop(),f=null,Y},this.compileAsync=function(T,O,q=null){let Y=this.compile(T,O,q);return new Promise(z=>{function le(){if(Y.forEach(function(xe){Ue.get(xe).currentProgram.isReady()&&Y.delete(xe)}),Y.size===0){z(T);return}setTimeout(le,10)}at.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let ii=null;function Ci(T){ii&&ii(T)}function Rf(){Cs.stop()}function Cf(){Cs.start()}let Cs=new um;Cs.setAnimationLoop(Ci),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(T){ii=T,J.setAnimationLoop(T),T===null?Cs.stop():Cs.start()},J.addEventListener("sessionstart",Rf),J.addEventListener("sessionend",Cf),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(O),O=J.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,O,C),f=dt.get(T,M.length),f.init(O),M.push(f),Ne.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),K.setFromProjectionMatrix(Ne),_e=this.localClippingEnabled,ae=oe.init(this.clippingPlanes,_e),p=be.get(T,y.length),p.init(),y.push(p),J.enabled===!0&&J.isPresenting===!0){let le=b.xr.getDepthSensingMesh();le!==null&&Bc(le,O,-1/0,b.sortObjects)}Bc(T,O,0,b.sortObjects),p.finish(),b.sortObjects===!0&&p.sort(re,j),ht=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ht&&Be.addToRenderList(p,T),this.info.render.frame++,ae===!0&&oe.beginShadows();let q=f.state.shadowsArray;Me.render(q,T,O),ae===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,z=p.transmissive;if(f.setupLights(),O.isArrayCamera){let le=O.cameras;if(z.length>0)for(let xe=0,Te=le.length;xe<Te;xe++){let Ae=le[xe];If(Y,z,T,Ae)}ht&&Be.render(T);for(let xe=0,Te=le.length;xe<Te;xe++){let Ae=le[xe];Pf(p,T,Ae,Ae.viewport)}}else z.length>0&&If(Y,z,T,O),ht&&Be.render(T),Pf(p,T,O);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(b,T,O),It.resetDefaultState(),E=-1,S=null,M.pop(),M.length>0?(f=M[M.length-1],ae===!0&&oe.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Bc(T,O,q,Y){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){Y&&it.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ne);let xe=Q.update(T),Te=T.material;Te.visible&&p.push(T,xe,Te,q,it.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){let xe=Q.update(T),Te=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),it.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),it.copy(xe.boundingSphere.center)),it.applyMatrix4(T.matrixWorld).applyMatrix4(Ne)),Array.isArray(Te)){let Ae=xe.groups;for(let He=0,Xe=Ae.length;He<Xe;He++){let Re=Ae[He],pt=Te[Re.materialIndex];pt&&pt.visible&&p.push(T,xe,pt,q,it.z,Re)}}else Te.visible&&p.push(T,xe,Te,q,it.z,null)}}let le=T.children;for(let xe=0,Te=le.length;xe<Te;xe++)Bc(le[xe],O,q,Y)}function Pf(T,O,q,Y){let z=T.opaque,le=T.transmissive,xe=T.transparent;f.setupLightsView(q),ae===!0&&oe.setGlobalState(b.clippingPlanes,q),Y&&Fe.viewport(D.copy(Y)),z.length>0&&Ra(z,O,q),le.length>0&&Ra(le,O,q),xe.length>0&&Ra(xe,O,q),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function If(T,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new yn(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Xs:Hi,minFilter:Oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let le=f.state.transmissionRenderTarget[Y.id],xe=Y.viewport||D;le.setSize(xe.z,xe.w);let Te=b.getRenderTarget();b.setRenderTarget(le),b.getClearColor(X),_=b.getClearAlpha(),_<1&&b.setClearColor(16777215,.5),b.clear(),ht&&Be.render(q);let Ae=b.toneMapping;b.toneMapping=yi;let He=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),ae===!0&&oe.setGlobalState(b.clippingPlanes,Y),Ra(T,q,Y),I.updateMultisampleRenderTarget(le),I.updateRenderTargetMipmap(le),at.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Re=0,pt=O.length;Re<pt;Re++){let Lt=O[Re],Nt=Lt.object,Rn=Lt.geometry,_t=Lt.material,Le=Lt.group;if(_t.side===Pn&&Nt.layers.test(Y.layers)){let Pi=_t.side;_t.side=dn,_t.needsUpdate=!0,Lf(Nt,q,Y,Rn,_t,Le),_t.side=Pi,_t.needsUpdate=!0,Xe=!0}}Xe===!0&&(I.updateMultisampleRenderTarget(le),I.updateRenderTargetMipmap(le))}b.setRenderTarget(Te),b.setClearColor(X,_),He!==void 0&&(Y.viewport=He),b.toneMapping=Ae}function Ra(T,O,q){let Y=O.isScene===!0?O.overrideMaterial:null;for(let z=0,le=T.length;z<le;z++){let xe=T[z],Te=xe.object,Ae=xe.geometry,He=Y===null?xe.material:Y,Xe=xe.group;Te.layers.test(q.layers)&&Lf(Te,O,q,Ae,He,Xe)}}function Lf(T,O,q,Y,z,le){T.onBeforeRender(b,O,q,Y,z,le),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(b,O,q,Y,T,le),z.transparent===!0&&z.side===Pn&&z.forceSinglePass===!1?(z.side=dn,z.needsUpdate=!0,b.renderBufferDirect(q,O,Y,z,T,le),z.side=ds,z.needsUpdate=!0,b.renderBufferDirect(q,O,Y,z,T,le),z.side=Pn):b.renderBufferDirect(q,O,Y,z,T,le),T.onAfterRender(b,O,q,Y,z,le)}function Ca(T,O,q){O.isScene!==!0&&(O=Wt);let Y=Ue.get(T),z=f.state.lights,le=f.state.shadowsArray,xe=z.state.version,Te=Ie.getParameters(T,z.state,le,O,q),Ae=Ie.getProgramCacheKey(Te),He=Y.programs;Y.environment=T.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(T.isMeshStandardMaterial?W:w).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",We),He=new Map,Y.programs=He);let Xe=He.get(Ae);if(Xe!==void 0){if(Y.currentProgram===Xe&&Y.lightsStateVersion===xe)return Uf(T,Te),Xe}else Te.uniforms=Ie.getUniforms(T),T.onBeforeCompile(Te,b),Xe=Ie.acquireProgram(Te,Ae),He.set(Ae,Xe),Y.uniforms=Te.uniforms;let Re=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=oe.uniform),Uf(T,Te),Y.needsLights=ig(T),Y.lightsStateVersion=xe,Y.needsLights&&(Re.ambientLightColor.value=z.state.ambient,Re.lightProbe.value=z.state.probe,Re.directionalLights.value=z.state.directional,Re.directionalLightShadows.value=z.state.directionalShadow,Re.spotLights.value=z.state.spot,Re.spotLightShadows.value=z.state.spotShadow,Re.rectAreaLights.value=z.state.rectArea,Re.ltc_1.value=z.state.rectAreaLTC1,Re.ltc_2.value=z.state.rectAreaLTC2,Re.pointLights.value=z.state.point,Re.pointLightShadows.value=z.state.pointShadow,Re.hemisphereLights.value=z.state.hemi,Re.directionalShadowMap.value=z.state.directionalShadowMap,Re.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Re.spotShadowMap.value=z.state.spotShadowMap,Re.spotLightMatrix.value=z.state.spotLightMatrix,Re.spotLightMap.value=z.state.spotLightMap,Re.pointShadowMap.value=z.state.pointShadowMap,Re.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=Xe,Y.uniformsList=null,Xe}function Df(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Ir.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Uf(T,O){let q=Ue.get(T);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function tg(T,O,q,Y,z){O.isScene!==!0&&(O=Wt),I.resetTextureUnits();let le=O.fog,xe=Y.isMeshStandardMaterial?O.environment:null,Te=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:$r,Ae=(Y.isMeshStandardMaterial?W:w).get(Y.envMap||xe),He=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xe=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Re=!!q.morphAttributes.position,pt=!!q.morphAttributes.normal,Lt=!!q.morphAttributes.color,Nt=yi;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Nt=b.toneMapping);let Rn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_t=Rn!==void 0?Rn.length:0,Le=Ue.get(Y),Pi=f.state.lights;if(ae===!0&&(_e===!0||T!==S)){let qn=T===S&&Y.id===E;oe.setState(Y,T,qn)}let bt=!1;Y.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Pi.state.version||Le.outputColorSpace!==Te||z.isBatchedMesh&&Le.batching===!1||!z.isBatchedMesh&&Le.batching===!0||z.isBatchedMesh&&Le.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Le.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Le.instancing===!1||!z.isInstancedMesh&&Le.instancing===!0||z.isSkinnedMesh&&Le.skinning===!1||!z.isSkinnedMesh&&Le.skinning===!0||z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null||Le.envMap!==Ae||Y.fog===!0&&Le.fog!==le||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==He||Le.vertexTangents!==Xe||Le.morphTargets!==Re||Le.morphNormals!==pt||Le.morphColors!==Lt||Le.toneMapping!==Nt||Le.morphTargetsCount!==_t)&&(bt=!0):(bt=!0,Le.__version=Y.version);let si=Le.currentProgram;bt===!0&&(si=Ca(Y,O,z));let hr=!1,Nn=!1,wo=!1,Ft=si.getUniforms(),gi=Le.uniforms;if(Fe.useProgram(si.program)&&(hr=!0,Nn=!0,wo=!0),Y.id!==E&&(E=Y.id,Nn=!0),hr||S!==T){Fe.buffers.depth.getReversed()?(de.copy(T.projectionMatrix),Yg(de),Zg(de),Ft.setValue(k,"projectionMatrix",de)):Ft.setValue(k,"projectionMatrix",T.projectionMatrix),Ft.setValue(k,"viewMatrix",T.matrixWorldInverse);let ns=Ft.map.cameraPosition;ns!==void 0&&ns.setValue(k,Ve.setFromMatrixPosition(T.matrixWorld)),lt.logarithmicDepthBuffer&&Ft.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ft.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Nn=!0,wo=!0)}if(z.isSkinnedMesh){Ft.setOptional(k,z,"bindMatrix"),Ft.setOptional(k,z,"bindMatrixInverse");let qn=z.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),Ft.setValue(k,"boneTexture",qn.boneTexture,I))}z.isBatchedMesh&&(Ft.setOptional(k,z,"batchingTexture"),Ft.setValue(k,"batchingTexture",z._matricesTexture,I),Ft.setOptional(k,z,"batchingIdTexture"),Ft.setValue(k,"batchingIdTexture",z._indirectTexture,I),Ft.setOptional(k,z,"batchingColorTexture"),z._colorsTexture!==null&&Ft.setValue(k,"batchingColorTexture",z._colorsTexture,I));let To=q.morphAttributes;if((To.position!==void 0||To.normal!==void 0||To.color!==void 0)&&ke.update(z,q,si),(Nn||Le.receiveShadow!==z.receiveShadow)&&(Le.receiveShadow=z.receiveShadow,Ft.setValue(k,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(gi.envMap.value=Ae,gi.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(gi.envMapIntensity.value=O.environmentIntensity),Nn&&(Ft.setValue(k,"toneMappingExposure",b.toneMappingExposure),Le.needsLights&&ng(gi,wo),le&&Y.fog===!0&&me.refreshFogUniforms(gi,le),me.refreshMaterialUniforms(gi,Y,G,$,f.state.transmissionRenderTarget[T.id]),Ir.upload(k,Df(Le),gi,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ir.upload(k,Df(Le),gi,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ft.setValue(k,"center",z.center),Ft.setValue(k,"modelViewMatrix",z.modelViewMatrix),Ft.setValue(k,"normalMatrix",z.normalMatrix),Ft.setValue(k,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let qn=Y.uniformsGroups;for(let ns=0,is=qn.length;ns<is;ns++){let Nf=qn[ns];B.update(Nf,si),B.bind(Nf,si)}}return si}function ng(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function ig(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,O,q){Ue.get(T.texture).__webglTexture=O,Ue.get(T.depthTexture).__webglTexture=q;let Y=Ue.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){let q=Ue.get(T);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,q=0){C=T,A=O,R=q;let Y=!0,z=null,le=!1,xe=!1;if(T){let Ae=Ue.get(T);if(Ae.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(k.FRAMEBUFFER,null),Y=!1;else if(Ae.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(Ae.__hasExternalTextures)I.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Re=T.depthTexture;if(Ae.__boundDepthTexture!==Re){if(Re!==null&&Ue.has(Re)&&(T.width!==Re.image.width||T.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let He=T.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(xe=!0);let Xe=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xe[O])?z=Xe[O][q]:z=Xe[O],le=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?z=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Xe)?z=Xe[q]:z=Xe,D.copy(T.viewport),V.copy(T.scissor),N=T.scissorTest}else D.copy(he).multiplyScalar(G).floor(),V.copy(Oe).multiplyScalar(G).floor(),N=et;if(Fe.bindFramebuffer(k.FRAMEBUFFER,z)&&Y&&Fe.drawBuffers(T,z),Fe.viewport(D),Fe.scissor(V),Fe.setScissorTest(N),le){let Ae=Ue.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ae.__webglTexture,q)}else if(xe){let Ae=Ue.get(T.texture),He=O||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ae.__webglTexture,q||0,He)}E=-1},this.readRenderTargetPixels=function(T,O,q,Y,z,le,xe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){Fe.bindFramebuffer(k.FRAMEBUFFER,Te);try{let Ae=T.texture,He=Ae.format,Xe=Ae.type;if(!lt.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-Y&&q>=0&&q<=T.height-z&&k.readPixels(O,q,Y,z,Ke.convert(He),Ke.convert(Xe),le)}finally{let Ae=C!==null?Ue.get(C).__webglFramebuffer:null;Fe.bindFramebuffer(k.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,O,q,Y,z,le,xe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){let Ae=T.texture,He=Ae.format,Xe=Ae.type;if(!lt.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-Y&&q>=0&&q<=T.height-z){Fe.bindFramebuffer(k.FRAMEBUFFER,Te);let Re=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Re),k.bufferData(k.PIXEL_PACK_BUFFER,le.byteLength,k.STREAM_READ),k.readPixels(O,q,Y,z,Ke.convert(He),Ke.convert(Xe),0);let pt=C!==null?Ue.get(C).__webglFramebuffer:null;Fe.bindFramebuffer(k.FRAMEBUFFER,pt);let Lt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await qg(k,Lt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Re),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,le),k.deleteBuffer(Re),k.deleteSync(Lt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,q=0){T.isTexture!==!0&&(Fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);let Y=Math.pow(2,-q),z=Math.floor(T.image.width*Y),le=Math.floor(T.image.height*Y),xe=O!==null?O.x:0,Te=O!==null?O.y:0;I.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,xe,Te,z,le),Fe.unbindTexture()},this.copyTextureToTexture=function(T,O,q=null,Y=null,z=0){T.isTexture!==!0&&(Fo("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],O=arguments[2],z=arguments[3]||0,q=null);let le,xe,Te,Ae,He,Xe,Re,pt,Lt,Nt=T.isCompressedTexture?T.mipmaps[z]:T.image;q!==null?(le=q.max.x-q.min.x,xe=q.max.y-q.min.y,Te=q.isBox3?q.max.z-q.min.z:1,Ae=q.min.x,He=q.min.y,Xe=q.isBox3?q.min.z:0):(le=Nt.width,xe=Nt.height,Te=Nt.depth||1,Ae=0,He=0,Xe=0),Y!==null?(Re=Y.x,pt=Y.y,Lt=Y.z):(Re=0,pt=0,Lt=0);let Rn=Ke.convert(O.format),_t=Ke.convert(O.type),Le;O.isData3DTexture?(I.setTexture3D(O,0),Le=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),Le=k.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),Le=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let Pi=k.getParameter(k.UNPACK_ROW_LENGTH),bt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),si=k.getParameter(k.UNPACK_SKIP_PIXELS),hr=k.getParameter(k.UNPACK_SKIP_ROWS),Nn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Nt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Nt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ae),k.pixelStorei(k.UNPACK_SKIP_ROWS,He),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Xe);let wo=T.isDataArrayTexture||T.isData3DTexture,Ft=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let gi=Ue.get(T),To=Ue.get(O),qn=Ue.get(gi.__renderTarget),ns=Ue.get(To.__renderTarget);Fe.bindFramebuffer(k.READ_FRAMEBUFFER,qn.__webglFramebuffer),Fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,ns.__webglFramebuffer);for(let is=0;is<Te;is++)wo&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,z,Xe+is),T.isDepthTexture?(Ft&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.get(O).__webglTexture,z,Lt+is),k.blitFramebuffer(Ae,He,le,xe,Re,pt,le,xe,k.DEPTH_BUFFER_BIT,k.NEAREST)):Ft?k.copyTexSubImage3D(Le,z,Re,pt,Lt+is,Ae,He,le,xe):k.copyTexSubImage2D(Le,z,Re,pt,Lt+is,Ae,He,le,xe);Fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ft?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Le,z,Re,pt,Lt,le,xe,Te,Rn,_t,Nt.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Le,z,Re,pt,Lt,le,xe,Te,Rn,Nt.data):k.texSubImage3D(Le,z,Re,pt,Lt,le,xe,Te,Rn,_t,Nt):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,z,Re,pt,le,xe,Rn,_t,Nt.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,z,Re,pt,Nt.width,Nt.height,Rn,Nt.data):k.texSubImage2D(k.TEXTURE_2D,z,Re,pt,le,xe,Rn,_t,Nt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Pi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,bt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,si),k.pixelStorei(k.UNPACK_SKIP_ROWS,hr),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Nn),z===0&&O.generateMipmaps&&k.generateMipmap(Le),Fe.unbindTexture()},this.copyTextureToTexture3D=function(T,O,q=null,Y=null,z=0){return T.isTexture!==!0&&(Fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],O=arguments[3],z=arguments[4]||0),Fo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,q,Y,z)},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),Fe.unbindTexture()},this.resetState=function(){A=0,R=0,C=null,Fe.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var ps=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Vr=class extends zn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=On,u=On,h,m){super(null,o,a,l,c,u,s,r,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xo=class extends Bt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new st,Np=new st,Ka=[],Fp=new Gi,V_=new st,Lo=new Ce,Do=new Wi,bl=class extends Ce{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,V_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Tr),Fp.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Fp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Tr),Do.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(Do)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(i),e.ray.intersectsSphere(Do)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Np.multiplyMatrices(i,Tr),Lo.matrixWorld=Np,Lo.raycast(e,Ka);for(let o=0,a=Ka.length;o<a;o++){let l=Ka[o];l.instanceId=r,l.object=this,t.push(l)}Ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,$o,vi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var _h=class extends Xi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ml=new L,Sl=new L,Bp=new st,Uo=new Go,ja=new Wi,pu=new L,Op=new L,bh=class extends $t{constructor(e=new mt,t=new _h){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ml.fromBufferAttribute(t,s-1),Sl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ml.distanceTo(Sl);e.setAttribute("lineDistance",new ze(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;Bp.copy(s).invert(),Uo.copy(e.ray).applyMatrix4(Bp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,m=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let x=d,p=v-1;x<p;x+=c){let f=u.getX(x),y=u.getX(x+1),M=Qa(this,e,Uo,l,f,y);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(v-1),p=u.getX(d),f=Qa(this,e,Uo,l,x,p);f&&t.push(f)}}else{let d=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let x=d,p=v-1;x<p;x+=c){let f=Qa(this,e,Uo,l,x,x+1);f&&t.push(f)}if(this.isLineLoop){let x=Qa(this,e,Uo,l,v-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qa(n,e,t,i,s,r){let o=n.geometry.attributes.position;if(Ml.fromBufferAttribute(o,s),Sl.fromBufferAttribute(o,r),t.distanceSqToSegment(Ml,Sl,pu,Op)>i)return;pu.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(pu);if(!(l<e.near||l>e.far))return{distance:l,point:Op.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var zp=new L,kp=new L,El=class extends bh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)zp.fromBufferAttribute(t,s),kp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zp.distanceTo(kp);e.setAttribute("lineDistance",new ze(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qo=class extends Xi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hp=new st,Mh=new Go,el=new Wi,tl=new L,Gr=class extends $t{constructor(e=new mt,t=new qo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(s),el.radius+=r,e.ray.intersectsSphere(el)===!1)return;Hp.copy(s).invert(),Mh.copy(e.ray).applyMatrix4(Hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let m=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let v=m,x=d;v<x;v++){let p=c.getX(v);tl.fromBufferAttribute(h,p),Vp(tl,p,l,s,e,t,this)}}else{let m=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let v=m,x=d;v<x;v++)tl.fromBufferAttribute(h,v),Vp(tl,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vp(n,e,t,i,s,r,o){let a=Mh.distanceSqToPoint(n);if(a<t){let l=new L;Mh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],m=i[s+1]-u,d=(o-u)/m;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,s=[],r=[],o=[],a=new L,l=new st;for(let d=0;d<=e;d++){let v=d/e;s[d]=this.getTangentAt(v,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),m<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(un(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,v))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(un(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yo=class extends $n{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,d=c-this.aY;l=m*u-d*h+this.aX,c=m*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sh=class extends Yo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let m=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;m*=u,d*=u,s(o,a,m,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var nl=new L,mu=new jh,gu=new jh,xu=new jh,Wr=class extends $n{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(nl.subVectors(s[0],s[1]).add(s[0]),c=nl);let h=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(nl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(m),d),p=Math.pow(m.distanceToSquared(u),d);x<1e-4&&(x=1),v<1e-4&&(v=x),p<1e-4&&(p=x),mu.initNonuniformCatmullRom(c.x,h.x,m.x,u.x,v,x,p),gu.initNonuniformCatmullRom(c.y,h.y,m.y,u.y,v,x,p),xu.initNonuniformCatmullRom(c.z,h.z,m.z,u.z,v,x,p)}else this.curveType==="catmullrom"&&(mu.initCatmullRom(c.x,h.x,m.x,u.x,this.tension),gu.initCatmullRom(c.y,h.y,m.y,u.y,this.tension),xu.initCatmullRom(c.z,h.z,m.z,u.z,this.tension));return i.set(mu.calc(l),gu.calc(l),xu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function G_(n,e){let t=1-n;return t*t*e}function W_(n,e){return 2*(1-n)*n*e}function X_(n,e){return n*n*e}function zo(n,e,t,i){return G_(n,e)+W_(n,t)+X_(n,i)}function q_(n,e){let t=1-n;return t*t*t*e}function Y_(n,e){let t=1-n;return 3*t*t*n*e}function Z_(n,e){return 3*(1-n)*n*n*e}function J_(n,e){return n*n*n*e}function ko(n,e,t,i,s){return q_(n,e)+Y_(n,t)+Z_(n,i)+J_(n,s)}var wl=class extends $n{constructor(e=new fe,t=new fe,i=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ko(e,s.x,r.x,o.x,a.x),ko(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eh=class extends $n{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ko(e,s.x,r.x,o.x,a.x),ko(e,s.y,r.y,o.y,a.y),ko(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends $n{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wh=class extends $n{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends $n{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(zo(e,s.x,r.x,o.x),zo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends $n{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(zo(e,s.x,r.x,o.x),zo(e,s.y,r.y,o.y),zo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Gp(a,l.x,c.x,u.x,h.x),Gp(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},Th=Object.freeze({__proto__:null,ArcCurve:Sh,CatmullRomCurve3:Wr,CubicBezierCurve:wl,CubicBezierCurve3:Eh,EllipseCurve:Yo,LineCurve:Tl,LineCurve3:wh,QuadraticBezierCurve:Al,QuadraticBezierCurve3:Rl,SplineCurve:Cl}),Ah=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Th[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Th[s.type]().fromJSON(s))}return this}},Rh=class extends Ah{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Tl(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Al(this.currentPoint.clone(),new fe(e,t),new fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new wl(this.currentPoint.clone(),new fe(e,t),new fe(i,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Cl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Yo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ch=class n extends mt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=un(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new L,m=new fe,d=new L,v=new L,x=new L,p=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,d.x=f*1,d.y=-p,d.z=f*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,d.x=f*1,d.y=-p,d.z=f*0,v.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(v)}for(let y=0;y<=t;y++){let M=i+y*u*s,b=Math.sin(M),P=Math.cos(M);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*b,h.y=e[A].y,h.z=e[A].x*P,o.push(h.x,h.y,h.z),m.x=y/t,m.y=A/(e.length-1),a.push(m.x,m.y);let R=l[3*A+0]*b,C=l[3*A+1],E=l[3*A+0]*P;c.push(R,C,E)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let b=M+y*e.length,P=b,A=b+e.length,R=b+e.length+1,C=b+1;r.push(P,A,C),r.push(R,C,A)}this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Pl=class n extends Ch{constructor(e=1,t=1,i=4,s=8){let r=new Rh;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},ms=class n extends mt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,u=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,m=3;h<=t;h++,m+=3){let d=i+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[m]/e+1)/2,u.y=(o[m+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class n extends mt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],m=[],d=[],v=0,x=[],p=i/2,f=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(m,3)),this.setAttribute("uv",new ze(d,2));function y(){let b=new L,P=new L,A=0,R=(t-e)/i;for(let C=0;C<=r;C++){let E=[],S=C/r,D=S*(t-e)+e;for(let V=0;V<=s;V++){let N=V/s,X=N*l+a,_=Math.sin(X),F=Math.cos(X);P.x=D*_,P.y=-S*i+p,P.z=D*F,h.push(P.x,P.y,P.z),b.set(_,R,F).normalize(),m.push(b.x,b.y,b.z),d.push(N,1-S),E.push(v++)}x.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){let S=x[E][C],D=x[E+1][C],V=x[E+1][C+1],N=x[E][C+1];(e>0||E!==0)&&(u.push(S,D,N),A+=3),(t>0||E!==r-1)&&(u.push(D,V,N),A+=3)}c.addGroup(f,A,0),f+=A}function M(b){let P=v,A=new fe,R=new L,C=0,E=b===!0?e:t,S=b===!0?1:-1;for(let V=1;V<=s;V++)h.push(0,p*S,0),m.push(0,S,0),d.push(.5,.5),v++;let D=v;for(let V=0;V<=s;V++){let X=V/s*l+a,_=Math.cos(X),F=Math.sin(X);R.x=E*F,R.y=p*S,R.z=E*_,h.push(R.x,R.y,R.z),m.push(0,S,0),A.x=_*.5+.5,A.y=F*.5*S+.5,d.push(A.x,A.y),v++}for(let V=0;V<s;V++){let N=P+V,X=D+V;b===!0?u.push(X,X+1,N):u.push(X+1,X,N),C+=3}c.addGroup(f,C,b===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Il=class n extends Ot{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ll=class n extends mt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new L,b=new L,P=new L;for(let A=0;A<t.length;A+=3)d(t[A+0],M),d(t[A+1],b),d(t[A+2],P),l(M,b,P,y)}function l(y,M,b,P){let A=P+1,R=[];for(let C=0;C<=A;C++){R[C]=[];let E=y.clone().lerp(b,C/A),S=M.clone().lerp(b,C/A),D=A-C;for(let V=0;V<=D;V++)V===0&&C===A?R[C][V]=E:R[C][V]=E.clone().lerp(S,V/D)}for(let C=0;C<A;C++)for(let E=0;E<2*(A-C)-1;E++){let S=Math.floor(E/2);E%2===0?(m(R[C][S+1]),m(R[C+1][S]),m(R[C][S])):(m(R[C][S+1]),m(R[C+1][S+1]),m(R[C+1][S]))}}function c(y){let M=new L;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(y),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function u(){let y=new L;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let b=p(y)/2/Math.PI+.5,P=f(y)/Math.PI+.5;o.push(b,1-P)}v(),h()}function h(){for(let y=0;y<o.length;y+=6){let M=o[y+0],b=o[y+2],P=o[y+4],A=Math.max(M,b,P),R=Math.min(M,b,P);A>.9&&R<.1&&(M<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),P<.2&&(o[y+4]+=1))}}function m(y){r.push(y.x,y.y,y.z)}function d(y,M){let b=y*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function v(){let y=new L,M=new L,b=new L,P=new L,A=new fe,R=new fe,C=new fe;for(let E=0,S=0;E<r.length;E+=9,S+=6){y.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),b.set(r[E+6],r[E+7],r[E+8]),A.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),P.copy(y).add(M).add(b).divideScalar(3);let D=p(P);x(A,S+0,y,D),x(R,S+2,M,D),x(C,S+4,b,D)}}function x(y,M,b,P){P<0&&y.x===1&&(o[M]=y.x-1),b.x===0&&b.z===0&&(o[M]=P/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Xr=class n extends Ll{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Dl=class n extends Ll{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},qr=class n extends mt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,m=(t-e)/s,d=new L,v=new fe;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let f=r+p/i*o;d.x=h*Math.cos(f),d.y=h*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/t+1)/2,v.y=(d.y/t+1)/2,u.push(v.x,v.y)}h+=m}for(let x=0;x<s;x++){let p=x*(i+1);for(let f=0;f<i;f++){let y=f+p,M=y,b=y+i+1,P=y+i+2,A=y+1;a.push(M,b,A),a.push(b,P,A)}}this.setIndex(a),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var xt=class n extends mt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,m=new L,d=[],v=[],x=[],p=[];for(let f=0;f<=i;f++){let y=[],M=f/i,b=0;f===0&&o===0?b=.5/t:f===i&&l===Math.PI&&(b=-.5/t);for(let P=0;P<=t;P++){let A=P/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+M*a),v.push(h.x,h.y,h.z),m.copy(h).normalize(),x.push(m.x,m.y,m.z),p.push(A+b,1-M),y.push(c++)}u.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){let M=u[f][y+1],b=u[f][y],P=u[f+1][y],A=u[f+1][y+1];(f!==0||o>0)&&d.push(M,b,A),(f!==i-1||l<Math.PI)&&d.push(b,P,A)}this.setIndex(d),this.setAttribute("position",new ze(v,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mi=class n extends mt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new L,h=new L,m=new L;for(let d=0;d<=i;d++)for(let v=0;v<=s;v++){let x=v/s*r,p=d/i*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(x),h.y=(e+t*Math.cos(p))*Math.sin(x),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),m.subVectors(h,u).normalize(),l.push(m.x,m.y,m.z),c.push(v/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let v=1;v<=s;v++){let x=(s+1)*d+v-1,p=(s+1)*(d-1)+v-1,f=(s+1)*(d-1)+v,y=(s+1)*d+v;o.push(x,p,y),o.push(p,f,y)}this.setIndex(o),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ul=class n extends mt{constructor(e=new Rl(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new fe,u=new L,h=[],m=[],d=[],v=[];x(),this.setIndex(v),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(m,3)),this.setAttribute("uv",new ze(d,2));function x(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),y(),f()}function p(M){u=e.getPointAt(M/t,u);let b=o.normals[M],P=o.binormals[M];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,C=Math.sin(R),E=-Math.cos(R);l.x=E*b.x+C*P.x,l.y=E*b.y+C*P.y,l.z=E*b.z+C*P.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function f(){for(let M=1;M<=t;M++)for(let b=1;b<=s;b++){let P=(s+1)*(M-1)+(b-1),A=(s+1)*M+(b-1),R=(s+1)*M+b,C=(s+1)*(M-1)+b;v.push(P,A,C),v.push(A,R,C)}}function y(){for(let M=0;M<=t;M++)for(let b=0;b<=s;b++)c.x=M/t,c.y=b/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Th[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Si=class extends Xi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rm,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function il(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function $_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Yr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ph=class extends Yr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zf,endingEnd:zf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kf:r=e,a=2*t-i;break;case Hf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case kf:o=e,l=2*i-t;break;case Hf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,d=this._weightNext,v=(i-t)/(s-t),x=v*v,p=x*v,f=-m*p+2*m*x-m*v,y=(1+m)*p+(-1.5-2*m)*x+(-.5+m)*v+1,M=(-1-d)*p+(1.5+d)*x+.5*v,b=d*p-d*x;for(let P=0;P!==a;++P)r[P]=f*o[u+P]+y*o[c+P]+M*o[l+P]+b*o[h+P];return r}},Ih=class extends Yr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let m=0;m!==a;++m)r[m]=o[c+m]*h+o[l+m]*u;return r}},Lh=class extends Yr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ci=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=il(t,this.TimeBufferType),this.values=il(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:il(e.times,Array),values:il(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ph(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cl:t=this.InterpolantFactoryMethodDiscrete;break;case sh:t=this.InterpolantFactoryMethodLinear;break;case zc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cl;case this.InterpolantFactoryMethodLinear:return sh;case this.InterpolantFactoryMethodSmooth:return zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&$_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,m=h-i,d=h+i;for(let v=0;v!==i;++v){let x=t[h+v];if(x!==t[m+v]||x!==t[d+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,m=o*i;for(let d=0;d!==i;++d)t[m+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=sh;var Vs=class extends ci{constructor(e,t,i){super(e,t,i)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=cl;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dh=class extends ci{};Dh.prototype.ValueTypeName="color";var Uh=class extends ci{};Uh.prototype.ValueTypeName="number";var Nh=class extends Yr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)_i.slerpFlat(r,0,o,c-a,o,c,l);return r}},Nl=class extends ci{InterpolantFactoryMethodLinear(e){return new Nh(this.times,this.values,this.getValueSize(),e)}};Nl.prototype.ValueTypeName="quaternion";Nl.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends ci{constructor(e,t,i){super(e,t,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=cl;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fh=class extends ci{};Fh.prototype.ValueTypeName="vector";var Bh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=c.length;h<m;h+=2){let d=c[h],v=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null}}},K_=new Bh,Oh=class{constructor(e){this.manager=e!==void 0?e:K_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zo=class extends Zr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vu=new st,Wp=new L,Xp=new L,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wo,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Wp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wp),Xp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xp),t.updateMatrixWorld(),vu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zh=class extends Jo{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=hl*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Fl=class extends Zr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},qp=new st,No=new L,yu=new L,kh=class extends Jo{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),No.setFromMatrixPosition(e.matrixWorld),i.position.copy(No),yu.copy(i.position),yu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(yu),i.updateMatrixWorld(),s.makeTranslation(-No.x,-No.y,-No.z),qp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qp)}},Ws=class extends Zr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Hh=class extends Jo{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Hh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Qh="\\[\\]\\.:\\/",j_=new RegExp("["+Qh+"]","g"),ed="[^"+Qh+"]",Q_="[^"+Qh.replace("\\.","")+"]",eb=/((?:WC+[\/:])*)/.source.replace("WC",ed),tb=/(WCOD+)?/.source.replace("WCOD",Q_),nb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ed),ib=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ed),sb=new RegExp("^"+eb+tb+nb+ib+"$"),rb=["material","materials","bones","map"],Vh=class{constructor(e,t,i){let s=i||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(j_,"")}static parseTrackName(e){let t=sb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);rb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Vh;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function kl(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new mt,c=0;for(let u=0;u<n.length;++u){let h=n[u],m=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let m=0;m<n.length;++m){let d=n[m].index;for(let v=0;v<d.count;++v)h.push(d.getX(v)+u);u+=n[m].attributes.position.count}l.setIndex(h)}for(let u in r){let h=gm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<h;++m){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][m]);let v=gm(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}return l}function gm(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Bt(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let m=0,d=u.count;m<d;m++)for(let v=0;v<t;v++){let x=u.getComponent(m,v);a.setComponent(m+h,v,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function xm(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],m=["setX","setY","setZ","setW"];for(let y=0,M=a.length;y<M;y++){let b=a[y],P=n.attributes[b];l[b]=new P.constructor(new P.array.constructor(P.count*P.itemSize),P.itemSize,P.normalized);let A=n.morphAttributes[b];A&&(c[b]||(c[b]=[]),A.forEach((R,C)=>{let E=new R.array.constructor(R.count*R.itemSize);c[b][C]=new R.constructor(E,R.itemSize,R.normalized)}))}let d=e*.5,v=Math.log10(1/e),x=Math.pow(10,v),p=d*x;for(let y=0;y<r;y++){let M=i?i.getX(y):y,b="";for(let P=0,A=a.length;P<A;P++){let R=a[P],C=n.getAttribute(R),E=C.itemSize;for(let S=0;S<E;S++)b+=`${~~(C[h[S]](M)*x+p)},`}if(b in t)u.push(t[b]);else{for(let P=0,A=a.length;P<A;P++){let R=a[P],C=n.getAttribute(R),E=n.morphAttributes[R],S=C.itemSize,D=l[R],V=c[R];for(let N=0;N<S;N++){let X=h[N],_=m[N];if(D[_](o,C[X](M)),E)for(let F=0,$=E.length;F<$;F++)V[F][_](o,E[F][X](M))}}t[b]=o,u.push(o),o++}}let f=n.clone();for(let y in n.attributes){let M=l[y];if(f.setAttribute(y,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),y in c)for(let b=0;b<c[y].length;b++){let P=c[y][b];f.morphAttributes[y][b]=new P.constructor(P.array.slice(0,o*P.itemSize),P.itemSize,P.normalized)}}return f.setIndex(u),f}function vm(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,s=[new L,new L,new L],r=new L,o=new L,a=new L,l=new L;function c(x){let p=~~(x.x*i),f=~~(x.y*i),y=~~(x.z*i);return`${p},${f},${y}`}let u=n.index?n.toNonIndexed():n,h=u.attributes.position,m={};for(let x=0,p=h.count/3;x<p;x++){let f=3*x,y=s[0].fromBufferAttribute(h,f+0),M=s[1].fromBufferAttribute(h,f+1),b=s[2].fromBufferAttribute(h,f+2);r.subVectors(b,M),o.subVectors(y,M);let P=new L().crossVectors(r,o).normalize();for(let A=0;A<3;A++){let R=s[A],C=c(R);C in m||(m[C]=[]),m[C].push(P)}}let d=new Float32Array(h.count*3),v=new Bt(d,3,!1);for(let x=0,p=h.count/3;x<p;x++){let f=3*x,y=s[0].fromBufferAttribute(h,f+0),M=s[1].fromBufferAttribute(h,f+1),b=s[2].fromBufferAttribute(h,f+2);r.subVectors(b,M),o.subVectors(y,M),a.crossVectors(r,o).normalize();for(let P=0;P<3;P++){let A=s[P],R=c(A),C=m[R];l.set(0,0,0);for(let E=0,S=C.length;E<S;E++){let D=C[E];a.dot(D)>t&&l.add(D)}l.normalize(),v.setXYZ(f+P,l.x,l.y,l.z)}}return u.setAttribute("normal",v),u}var{PI:Ee,sin:ln,cos:In,abs:ui,min:Vl,max:ob,sign:td,floor:ab,hypot:TM,atan2:lb}=Math,nd=(n,e,t)=>n+(e-n)*t,Hl=4242,se=(n=0,e=1)=>(Hl=Hl*16807%2147483647,n+Hl/2147483647*(e-n)),kn=n=>{Hl=n},gt=(n,e,t)=>n.map((i,s)=>nd(i,e[s],t)),gs=1908257,zt=7828330,Kn=3816255,ym=n=>{let e=0;for(let t=0;t<n.length;t+=9){let[i,s,r,o,a,l,c,u,h]=n.slice(t,t+9);e+=i*(a*h-l*u)-s*(o*h-l*c)+r*(o*u-a*c)}if(e<0)for(let t=0;t<n.length;t+=9)for(let i=0;i<3;i++){let s=n[t+3+i];n[t+3+i]=n[t+6+i],n[t+6+i]=s}return n},rt=class{constructor(){this.parts=[]}add(e,t,i=1,s=.7){e.deleteAttribute("uv"),e.deleteAttribute("normal"),e.index&&(e=e.toNonIndexed()),s?e=vm(e,s):e.computeVertexNormals();let r=new ye(t),o=e.attributes.position.count,a=new Float32Array(o*3);for(let l=0;l<o;l++)a[l*3]=r.r*i,a[l*3+1]=r.g*i,a[l*3+2]=r.b*i;return e.setAttribute("color",new Bt(a,3)),this.parts.push(e),this}box(e,t,i,s,r,o,a,l=1,c=0,u=.14,h=0,m=0){let d=Vl(s,r,o)*u,v=s/2,x=r/2,p=o/2,f=[],y=(C,E,S)=>f.push(new L(C,E,S))-1,M={};for(let C of[-1,1])for(let E of[-1,1])for(let S of[-1,1])M[[C,E,S]]=[y(C*v,E*(x-d),S*(p-d)),y(C*(v-d),E*x,S*(p-d)),y(C*(v-d),E*(x-d),S*p)];let b=[],P=(C,E,S)=>{let D=f[C],V=f[E],N=f[S];V.clone().sub(D).cross(N.clone().sub(D)).dot(D.clone().add(V).add(N))<0?b.push(...D,...N,...V):b.push(...D,...V,...N)},A=(C,E,S,D)=>{P(C,E,S),P(C,S,D)};for(let C of[-1,1])A(M[[C,-1,-1]][0],M[[C,1,-1]][0],M[[C,1,1]][0],M[[C,-1,1]][0]),A(M[[-1,C,-1]][1],M[[1,C,-1]][1],M[[1,C,1]][1],M[[-1,C,1]][1]),A(M[[-1,-1,C]][2],M[[1,-1,C]][2],M[[1,1,C]][2],M[[-1,1,C]][2]);for(let C of[-1,1])for(let E of[-1,1]){A(M[[C,E,-1]][0],M[[C,E,1]][0],M[[C,E,1]][1],M[[C,E,-1]][1]),A(M[[C,-1,E]][0],M[[C,1,E]][0],M[[C,1,E]][2],M[[C,-1,E]][2]),A(M[[-1,C,E]][1],M[[1,C,E]][1],M[[1,C,E]][2],M[[-1,C,E]][2]);for(let S of[-1,1])P(...M[[C,E,S]])}let R=new mt;return R.setAttribute("position",new ze(b,3)),m&&R.rotateX(m),h&&R.rotateY(h),c&&R.rotateZ(c),this.add(R.translate(e,t,i),a,l,0)}tube(e,t,i,s,r,o,a,l=20,c=!1,u){let h=new Ot(r,s,o,l,1,c);return h.rotateX(Ee/2),this.add(h.translate(e,t,i),a,u)}loft(e,t,i=28,s){let r=[],o=c=>Array.from({length:i},(u,h)=>{let m=h/i*Ee*2,d=2/(c[5]||2.4),v=In(m),x=ln(m);return[c[1]+td(v)*ui(v)**d*c[3],c[2]+td(x)*ui(x)**d*c[4],c[0]]}),a=e.map(o);for(let c=0;c<a.length-1;c++)for(let u=0;u<i;u++){let h=(u+1)%i,m=a[c][u],d=a[c][h],v=a[c+1][h],x=a[c+1][u];r.push(...m,...d,...v,...m,...v,...x)}for(let[c,u,h]of[[a[0],e[0],1],[a.at(-1),e.at(-1),0]])for(let m=0;m<i;m++){let d=c[m],v=c[(m+1)%i],x=[u[1],u[2],u[0]];h?r.push(...x,...v,...d):r.push(...x,...d,...v)}let l=new mt;return l.setAttribute("position",new ze(r,3)),this.add(l,t,s,.8)}wing(e,t,i,s){let r=[[-.5,0],[-.4,.3],[-.12,.5],[.2,.4],[.5,.06],[.5,-.06],[.2,-.3],[-.12,-.42],[-.4,-.26]],o=ui(t[1]-e[1])>ui(t[0]-e[0]),a=x=>r.map(([p,f])=>o?[x[0]+f*x[4],x[1],x[2]+p*x[3]]:[x[0],x[1]+f*x[4],x[2]+p*x[3]]),l=a(e),c=a(t),u=[],h=r.length,m=o?t[1]>e[1]:t[0]<e[0],d=(x,p,f,y)=>m?u.push(...x,...p,...f,...x,...f,...y):u.push(...x,...y,...f,...x,...f,...p);o&&(m=!m);for(let x=0;x<h;x++)d(l[x],l[(x+1)%h],c[(x+1)%h],c[x]);for(let[x,p]of[[c,1],[l,0]])for(let f=1;f<h-1;f++)(p?m:!m)?u.push(...x[0],...x[f],...x[f+1]):u.push(...x[0],...x[f+1],...x[f]);let v=new mt;return v.setAttribute("position",new ze(ym(u),3)),this.add(v,i,s,.6)}pipe(e,t,i,s=6){let r=new Wr(e.map(o=>new L(...o)));return this.add(new Ul(r,e.length*5,t,s),i)}greeble(e,t,i,s,r,o,a,l=1,c=1){for(let u=0;u<e;u++){let h=se(t,i),m=se(s,r),d=se(),v=se(.08,.26)*l,x=o+v*.3*c;if(d<.16)this.tube(h,x,m,.06*l,.06*l,se(.4,1)*l,zt,6);else if(d<.26){let p=new Ot(.12*l,.14*l,v,10);this.add(p.translate(h,x,m),Kn)}else this.box(h,x,m,se(.12,.5)*l,v,se(.12,.6)*l,d<.5?5657678:d<.53?9252632:a)}return this}mirror(e){for(let t of[-1,1])e(t);return this}done(){return kl(this.parts)}},jo=(n,e,t,i,s,r,o=1)=>{for(let[a,l,c,u]of[[0,.36,5,.02],[.36,.62,1.9,-.03],[.62,.98,.5,-.08]])n.add(new qr(a*s,l*s,26).translate(e,t,i+u),r,c*o,0)};function cb(n,e,t,i,s,r,o,a,l,c,u){let h=r-s;n.loft([[s,t,i,o*.74,o*.74,2],[s+.12,t,i,o*.86,o*.86,2],[s+h*.3,t,i,o,o,2],[s+h*.72,t,i,o*1.04,o*1.04,2],[s+h*.8,t,i,o*.97,o*.97,2]],a,24),n.add(new Ot(o*.64,o*.4,.7,20,1,!0).scale(-1,1,1).rotateX(-Ee/2).translate(t,i,s+.3),gs),n.add(new ms(o*.66,20).rotateY(Ee).translate(t,i,s+.16),526603),n.add(new Il(o*.3,o*.9,14).rotateX(-Ee/2).translate(t,i,s+.02),zt);for(let p=0;p<12;p++){let f=p/12*Ee*2;n.box(t+In(f)*o*.5,i+ln(f)*o*.5,s+.1,o*.34,.025,.12,5000528,1,f)}for(let[p,f,y]of[[.16,.1,l],[.34,.05,gs],[.6,.05,gs],[.79,.16,zt]])n.tube(t,i,s+h*p,o*1.05,o*1.05,f,y,24);let m=s+h*.8,d=h*.2+.55;n.add(new Ot(o*.8,o*.99,d,24,1,!0).rotateX(Ee/2).translate(t,i,m+d/2),Kn),n.add(new Ot(o*.72,o*.9,d,24,1,!0).scale(-1,1,1).rotateX(Ee/2).translate(t,i,m+d/2),789518);for(let p=0;p<16;p++){let f=p/16*Ee*2,y=new _n(o*.27,.07,d*1.02);y.rotateX(o*.19/d),y.translate(0,o*.91,0),y.rotateZ(f),n.add(y.translate(t,i,m+d/2),p%2?5986127:4604733,1,0)}u.en>0&&n.tube(t,i,m+d*.5,o*1.02,o*.96,.1,l,24),u.en>1&&n.tube(t,i,m+d*.78,o*.96,o*.9,.1,l,24),jo(e,t,i,m+d*.42,o*.8,c);for(let p=0;p<8;p++){let f=p/8*Ee*2+.2;e.box(t+In(f)*o*.55,i+ln(f)*o*.55,m+d*.46,o*.3,.03,.05,328965,1,f)}let v=td(t)||1;n.pipe([[t+v*o*.5,i+o*.92,s+h*.2],[t+v*o*.62,i+o*.94,s+h*.45],[t+v*o*.5,i+o*1,s+h*.74]],.05,zt),n.pipe([[t-v*o*.45,i+o*.98,s+h*.28],[t-v*o*.38,i+o*1.06,s+h*.5],[t-v*o*.5,i+o*.98,s+h*.72]],.04,9255452);let x=5+u.cool*3;for(let p=0;p<x;p++)n.box(t,i+o*1.06,s+h*(.36+p/x*.3),o*.5,o*(.2+u.cool*.14),.05,u.cool?10467012:6183764);for(let p=0;p<22;p++){let f=se(.1,Ee-.1),y=se(.2,.74);n.box(t+In(f)*o*1.02,i+ln(f)*o*1.02,s+h*y,se(.08,.24),.07,se(.1,.42),se()<.4?5657678:a,.9,f-Ee/2)}return[t,i,m+d*.8,o]}var qs=(...n)=>new L(...n),_m=(n,e)=>ln(n*3.1+e*7.3)*.5+ln(n*5.7-e*12.1+1.3)*.3+ln(n*2.3+e*23.7+4)*.2;function vt(n,e,t,i=.05,s=18,r=26){let o=new Wr(e.map(h=>qs(h[0],h[1],h[2])),!1,"centripetal"),a=e.length-1,l=[],c=[];for(let h=0;h<=r;h++){let m=h/r,d=o.getPoint(m),v=o.getTangent(m),x=Vl(a-1e-6,m*a),p=ab(x),f=x-p,y=f*f*(3-2*f),M=nd(e[p][3],e[p+1][3],y),b=nd(e[p][4]??e[p][3],e[p+1][4]??e[p+1][3],y),P=qs().crossVectors(v,ui(v.z)>.85?qs(0,1,0):qs(0,0,1)).normalize(),A=qs().crossVectors(P,v).normalize();c.push(Array.from({length:s},(R,C)=>{let E=C/s*Ee*2,S=1+i*_m(E,m*1.6+e[0][0]);return d.clone().addScaledVector(P,In(E)*M*S).addScaledVector(A,ln(E)*b*S).toArray()}))}for(let h=0;h<r;h++)for(let m=0;m<s;m++){let d=(m+1)%s;l.push(...c[h][m],...c[h][d],...c[h+1][d],...c[h][m],...c[h+1][d],...c[h+1][m])}for(let[h,m]of[[c[0],e[0]],[c[r],e[a]]])for(let d=0;d<s;d++){let v=(d+1)%s;h===c[0]?l.push(m[0],m[1],m[2],...h[v],...h[d]):l.push(m[0],m[1],m[2],...h[d],...h[v])}let u=new mt;return u.setAttribute("position",new ze(ym(l),3)),n.add(u,t,1,1.1)}function ub(n,e,t,i,s,r){let o=new rt;o.add(new xt(.046,14,10).scale(.55,1.05,.92).translate(0,-.045,0),s);for(let l=0;l<4;l++){let c=-.032+l*.021,u=[.9,1,.96,.78][l],h=r;vt(o,[[0,-.082,c,.0105],[-i*.012*h*2,-.082-.036*u,c,.0102],[-i*.034*h*1.5,-.082-.036*u-.024*u*(1-h*.9),c,.0092],[-i*.052*h,-.084-.036*u-.034*u*(1-h*1.7),c,.0075]],s,0,8,8)}vt(o,[[0,-.028,-.036,.014],[-i*.02,-.055,-.058,.0125],[-i*.03,-.085,-.056,.009]],s,0,8,7);let a=new _i().setFromUnitVectors(qs(0,-1,0),qs(...t).normalize());for(let l of o.parts)l.applyQuaternion(a),l.translate(...e),n.parts.push(l)}var hb=(n,e)=>{let t=n.attributes.position,i=n.attributes.color,s=new ye;for(let r=0;r<t.count;r++){let o=e(t.getX(r),t.getY(r),t.getZ(r));o&&(s.set(o[0]).lerp(new ye(i.getX(r),i.getY(r),i.getZ(r)),1-o[1]),i.setXYZ(r,s.r,s.g,s.b))}};function db(n){let e=new rt,t=(r,o,a,l,c,u)=>Math.exp(-(((r-a)/c)**2+((o-l)/u)**2)),i=new xt(1,64,48),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),l=s.getZ(r),c=l<0?Vl(1,-l*1.6):0,u=ui(o),h=0,m=a;if(c&&(h+=t(o,a,0,-.1,.1,.2)*.13+t(o,a,0,-.2,.13,.085)*.13,h-=t(u,a,.36,.04,.17,.1)*.085,h+=t(u,a,.34,.2,.24,.06)*.045,h+=t(u,a,.5,-.14,.18,.13)*.035,h+=t(o,a,0,-.5,.2,.045)*.055+t(o,a,0,-.42,.19,.035)*.045,h-=t(o,a,0,-.458,.2,.014)*.035,h+=t(o,a,0,-.78,.22,.13)*.1,h-=t(o,a,0,-.62,.2,.05)*.02),a<0){let d=(-a)**1.6;o*=1-.3*d,l>0?l*=1-.45*d:l*=1+.1*d}else o*=1+.05*ln(a*Ee);s.setXYZ(r,o*.079,m*.121,(l-h*c)*.099+.006)}e.add(i,n.skin,1,1.6),hb(e.parts[0],(r,o,a)=>{if(a>-.03)return 0;let l=Math.exp(-(((ui(r)-.042)/.02)**2)-((o+.022)/.022)**2)+Math.exp(-((r/.014)**2)-((o+.024)/.012)**2),c=n.beard&&o<-.03?Vl(1,(-.03-o)*34)*n.beard*(ui(o+.057)<.012&&ui(r)<.024?.35:1):0;return c>.05?[n.hair,c]:l>.2?[12873818,l*.22]:0});for(let r of[-1,1])e.add(new xt(.0118,18,14).translate(r*.0285,.004,-.0772),14209995),e.add(new xt(.0058,14,10).scale(1,1,.45).translate(r*.0278,.0038,-.0874),n.eye),e.add(new xt(.0029,10,8).scale(1,1,.45).translate(r*.0277,.0038,-.0896),328965),e.add(new xt(.0134,20,12,0,Ee*2,0,Ee*.47).rotateX(-.78).translate(r*.0285,.0042,-.0772),n.skin),e.add(new xt(.0132,20,12,0,Ee*2,Ee*.62,Ee*.38).rotateX(.42).translate(r*.0285,.0038,-.0772),n.skin),vt(e,[[r*.0165,.0068,-.0855,9e-4],[r*.028,.0095,-.0905,.0013],[r*.0405,.0062,-.0845,9e-4]],1511436,0,6,8),vt(e,[[r*.012,.0245,-.0955,.0026],[r*.029,.0285,-.0945,.0034],[r*.046,.021,-.083,.0018]],n.hair,.2,8,8),e.add(new Mi(.017,.0058,8,16).scale(.7,1.2,1).rotateY(r*1.35).translate(r*.0815,-.004,.008),n.skin),e.add(new xt(.013,10,8).scale(.5,1.2,.9).translate(r*.0775,-.004,.01),n.skin);{let r=new ye(n.skin).lerp(new ye(9058868),.5).getHex(),o=new ye(n.skin).lerp(new ye(2099720),.75).getHex(),a=n.lz||-.1038;vt(e,[[-.021,-.0565,a+.0115,.0012,.002],[-.008,-.0525,a+.0015,.0026,.0034],[0,-.0535,a+8e-4,.0024,.0034],[.008,-.0525,a+.0015,.0026,.0034],[.021,-.0565,a+.0115,.0012,.002]],r,0,8,14),vt(e,[[-.019,-.0585,a+.0115,.0012,.002],[0,-.0625,a+.0012,.0036,.004],[.019,-.0585,a+.0115,.0012,.002]],r,0,8,12),vt(e,[[-.0215,-.057,a+.0105,8e-4],[0,-.0573,a-2e-4,.0011],[.0215,-.057,a+.0105,8e-4]],o,0,6,10)}{let r=n.hat?.93:1,o=new xt(1,40,26,0,Ee*2,0,Ee*.62),a=o.attributes.position;for(let l=0;l<a.count;l++){let c=a.getX(l),u=a.getY(l),h=a.getZ(l),m=h<-.25?ob(0,.52-u):0,d=1.055+.02*_m(c*5,h*4)-(m>0?.22:0)-(u<0?.03:0);a.setXYZ(l,c*.0815*d,u*.1225*d*r+.003,h*.1025*d+.009)}e.add(o,n.hair,1,1)}if(vt(e,[[0,-.07,.022,.054,.056],[0,-.13,.026,.05,.052],[0,-.2,.03,.062,.06]],n.skin,0,18,8),n.hat==="cap"){let r=new xt(.0925,30,14,0,Ee*2,0,Ee*.5).scale(.98,.98,1.2).translate(0,.034,.008);e.add(r,n.hatc),vt(e,[[-.062,.036,-.082,.005,.004],[0,.037,-.1,.005,.004],[.062,.036,-.082,.005,.004]],n.hatc,0,8,10);let o=new Ot(.078,.078,.006,28,1,!1,Ee/2,Ee).scale(.95,1,1).rotateX(.16).translate(0,.034,-.082);e.add(o,2303015),e.add(new xt(.007,8,6).translate(0,.119,.008),n.hatc)}if(n.hat==="hard"){e.add(new xt(.106,32,14,0,Ee*2,0,Ee*.5).scale(.96,.92,1.16).translate(0,.034,.006),n.hatc),e.add(new Ot(.112,.117,.009,32).scale(.95,1,1.18).translate(0,.034,-.004),n.hatc);for(let r of[-.03,0,.03])vt(e,[[r,.07,-.112,.006],[r*1.05,.134,-.03,.007],[r,.1,.1,.006]],n.hatc,0,8,12);e.box(0,.07,-.122,.036,.03,.016,2500394,1,0,.3)}if(n.gog){vt(e,[[-.086,.052,-.02,.0085,.004],[0,.06,.112,.0085,.004],[.086,.052,-.02,.0085,.004]],1776670,0,8,18);for(let r of[-1,1])e.add(new Mi(.024,.0065,8,20).rotateY(r*-.28).translate(r*.034,.058,-.112),5592666),e.add(new ms(.023,18).rotateY(Ee-r*.28).translate(r*.0345,.058,-.115),2576478)}if(n.ears){vt(e,[[-.09,.01,.012,.007,.01],[-.07,.12,.012,.007,.012],[0,.152,.012,.007,.012],[.07,.12,.012,.007,.012],[.09,.01,.012,.007,.01]],2237222,0,8,22);for(let r of[-1,1])e.add(new Ot(.031,.035,.032,18).rotateZ(Ee/2).scale(1,1.2,1).translate(r*.099,-.004,.01),n.ears);vt(e,[[.1,-.02,-.012,.003],[.085,-.05,-.07,.003],[.04,-.058,-.112,.003]],2237222,0,6,10),e.add(new xt(.008,8,6).translate(.036,-.058,-.113),1052947)}return e.done()}var fb={tablet:{hip:.93,lean:.03,L:{k:[-.11,.5,-.035],a:[-.13,.1,.03]},R:{k:[.13,.5,-.02],a:[.16,.1,.05]},l:{e:[-.27,1.13,.03],w:[-.13,1.13,-.25],d:[.75,.1,-.6],g:.5},r:{e:[.27,1.12,0],w:[.1,1.2,-.27],d:[-.6,.15,-.75],g:.3}},hips:{hip:.93,lean:0,L:{k:[-.125,.5,-.03],a:[-.17,.1,.03]},R:{k:[.14,.5,-.05],a:[.2,.1,-.02]},l:{e:[-.39,1.17,.1],w:[-.2,.99,-.02],d:[.7,-.5,-.3],g:.35},r:{e:[.24,1.12,.03],w:[.27,.87,-.07],d:[.05,-1,-.18],g:.75}},helmet:{hip:.93,lean:-.02,L:{k:[-.11,.5,-.03],a:[-.14,.1,.03]},R:{k:[.12,.5,-.045],a:[.17,.1,0]},l:{e:[-.36,1.14,.05],w:[-.3,.96,-.17],d:[.55,-.35,-.75],g:.45},r:{e:[.27,1.12,.035],w:[.27,.86,-.05],d:[-.02,-1,-.12],g:.4}},kneel:{hip:.5,lean:.34,L:{k:[-.13,.53,-.4],a:[-.13,.1,-.37]},R:{k:[.14,.09,-.1],a:[.14,.1,.34],toe:1},l:{e:[-.27,.73,-.2],w:[-.09,.735,-.42],d:[.45,-.1,-.85],g:.8},r:{e:[.28,.72,-.17],w:[.11,.8,-.41],d:[-.2,-.1,-.95],g:.85}}};function bm(n){kn(n.seed||3);let e=new rt,t=fb[n.pose],i=n.suit,s=n.trim,r=t.hip,o=r-.93,a=14278112,l=n.glove||2762274,c=In(t.lean),u=ln(t.lean),h=(y,M,b)=>{let P=M-.93;return[y,r+P*c-b*u*0,b*c-P*u]},m=(y,M)=>{let b=[y*.092,r+0,0],P=M.k,A=M.a,R=gt(b,P,.5),C=gt(P,A,.42);vt(e,[[b[0],b[1]+.03,b[2],.098,.108],[R[0],R[1],R[2]+.005,.09,.098],[P[0],P[1],P[2],.068,.072],[C[0],C[1],C[2]+.018,.068,.074],[A[0],A[1]+(M.toe?0:.06),A[2],.06,.062]],i,.075,20,34);{let N=gt(P,A,.52),X=gt(P,A,.6);vt(e,[[...N,.0715,.0765],[...X,.0705,.0755]],a,0,20,3)}e.box(P[0],P[1]+(M.toe?.01:-.005),P[2]-(r<.6&&!M.toe?.06:.062),.1,.13,.035,2829359,1,0,.3,0,r<.6&&!M.toe?-.5:0);let E=M.toe,S=A[0],D=A[2],V=new rt;vt(V,[[0,.16,.01,.062,.066],[0,.09,.012,.056,.064],[0,.05,0,.052,.066]],n.boot,.04,16,12),V.loft([[.075,0,.045,.035,.04,2.6],[.04,0,.05,.046,.05,2.8],[-.04,0,.05,.047,.05,2.8],[-.12,0,.038,.05,.037,2.8],[-.185,0,.034,.044,.03,2.6],[-.215,0,.03,.022,.018,2.2]].reverse(),n.boot,20),V.loft([[-.222,0,.009,.026,.009,3],[-.18,0,.009,.05,.009,3],[-.09,0,.009,.055,.009,3],[.05,0,.009,.05,.009,3],[.085,0,.009,.034,.009,3]],1315862,20);for(let N=0;N<5;N++)vt(V,[[-.03,.07+N*.014,-.075+N*.016,.0035],[0,.083+N*.014,-.082+N*.016,.0035],[.03,.07+N*.014,-.075+N*.016,.0035]],12104356,0,6,5);for(let N of V.parts)E?N.rotateX(-1.25):N.rotateY(-y*.16),N.translate(S,E?.1:A[1]-.1,D),e.parts.push(N)};m(-1,t.L),m(1,t.R);let d=(y,M,b,P=0)=>[...h(0,y,P),M,b];vt(e,[d(.86,.13,.1),d(.95,.168,.122),d(1.05,.152,.112),d(1.18,.168,.122,-.006),d(1.31,.186,.122,-.004),d(1.4,.17,.1,.005),d(1.455,.085,.078,.02)],i,.04,32,40);for(let y of[1.13,1.27])vt(e,[d(y,y>1.2?.186:.1655,.1255,-.005),d(y+.035,y>1.2?.188:.1695,.1255,-.005)],a,0,32,3);vt(e,[d(.975,.172,.127),d(1.018,.165,.122)],1907739,0,32,3),e.box(...h(0,.997,-.124),.05,.038,.016,12101752,1,0,.3,0,t.lean),vt(e,[d(1.42,.1,.09,.018),d(1.485,.073,.073,.022)],s,.03,22,6),vt(e,[[...h(0,1.44,-.066),.0055],[...h(0,1.3,-.126),.0055],[...h(0,1.05,-.116),.0055]],12171700,0,6,12),e.box(...h(-.085,1.215,-.118),.085,.09,.018,i,.82,0,.3,.2,t.lean).box(...h(-.085,1.255,-.129),.089,.02,.008,s,1,0,.3,.2,t.lean).box(...h(.082,1.232,-.126),.058,.038,.008,15790056,1,0,.2,-.2,t.lean).box(...h(.082,1.24,-.131),.04,.008,.004,3112918,1,0,0,-.2,t.lean);for(let[y,M,b,P]of[[-.165,.06,.11,3812382],[.17,.055,.12,3812382],[-.1,.05,.06,2829359]])e.box(...h(y,.945,y<-.12?-.03:y>0?-.02:-.115),M,b,.055,P,1,0,.3,y<-.12||y>0?1.4:0);if(vt(e,[[...h(.19,1,-.02),.009],[...h(.195,.8,-.03),.009]],10132639,0,8,5),e.box(...h(.196,.79,-.03),.02,.05,.045,10132639,1,0,.25),vt(e,[[...h(-.19,1.02,-.05),.011],[...h(-.19,.93,-.05),.011]],12728854,0,8,4),n.vest)for(let y of[-1,1])vt(e,[[...h(y*.075,1.43,.085),.02,.009],[...h(y*.1,1.478,0),.02,.009],[...h(y*.095,1.38,-.112),.02,.009],[...h(y*.09,1.02,-.122),.02,.009]],s,0,10,24);let v=(y,M)=>{let b=h(y*.175,1.385,.005),P=t.lean>.2?M.e:h(...M.e),A=t.lean>.2?M.w:h(...M.w),R=gt(b,P,.45),C=gt(P,A,.4);vt(e,[[...h(y*.085,1.375,.008),.045,.055],[...h(y*.15,1.39,.006),.066,.072],[b[0]+y*.026,b[1]-.035,b[2],.067,.07],[...R,.06,.063],[...P,.05,.052],[...C,.051,.052],[...A,.037,.038]],i,.085,18,36);{let E=gt(b,P,.52),S=gt(b,P,.68);vt(e,[[...E,.0635,.066],[...S,.0605,.063]],a,0,18,3)}{let E=gt(P,A,.84),S=gt(P,A,1.04);vt(e,[[...E,.044,.045],[...S,.041,.042]],l,.03,16,5)}{let E=gt(b,P,.22);e.add(new ms(.026,18).rotateY(y*Ee/2).translate(E[0]+y*.069,E[1],E[2]),s,1,0)}return ub(e,A,M.d,y,l,M.g),A},x=v(-1,t.l),p=v(1,t.r),f=new rt;if(n.pose==="tablet"){e.box(-.005,1.2,-.33,.27,.19,.014,1710878,1,0,.2,0,-.75),f.box(-.005,1.207,-.326,.245,.165,.004,5224678,.9,0,0,0,-.75);for(let y=0;y<6;y++)f.box(-.07+y%3*.06,1.215+(y>2?.04:0),-.32+(y>2?-.035:0),.04,.016,.003,y%2?16757575:16777215,1.4,0,0,0,-.75)}if(n.pose==="hips"&&(vt(e,[[p[0],p[1]-.09,p[2]+.11,.012],[p[0],p[1]-.1,p[2]-.16,.012]],10922155,0,10,5),e.box(p[0],p[1]-.1,p[2]-.19,.02,.062,.07,10922155,1,0,.25).box(p[0],p[1]-.125,p[2]-.225,.02,.016,.04,10922155).box(p[0],p[1]-.075,p[2]-.225,.02,.016,.04,10922155)),n.pose==="helmet"){e.add(new xt(.15,32,22).scale(1,1.02,1.08).translate(-.305,1,-.09),15526628),e.box(-.305,1+.15,-.09+.01,.045,.03,.22,s,1,0,.3);for(let A of[-1,1])e.add(new Ot(.045,.05,.03,20).rotateZ(Ee/2).translate(-.305+A*.148,1-.02,-.09+.01),s);let P=new xt(.146,28,14,0,Ee*2,Ee*.3,Ee*.36).scale(.95,1,1.04).translate(-.305,1+.002,-.09-.02);f.add(P,1839622,1,.8),vt(e,[[-.305-.05,1-.13,-.09-.1,.012],[-.305,1-.14,-.09-.13,.012],[-.305+.05,1-.13,-.09-.1,.012]],2500394,0,8,8)}if(n.pose==="kneel"){let y=[.01,.745,-.52];vt(e,[[y[0],y[1]-.03,y[2]+.06,.02],[y[0],y[1]+.02,y[2]-.08,.017],[y[0],y[1]+.1,y[2]-.2,.011]],3947841,0,12,10),e.box(y[0],y[1]-.02,y[2]+.08,.045,.09,.05,12737052,1,0,.25),e.pipe([[y[0],y[1]-.06,y[2]+.08],[.1,.34,-.35],[.35,.06,-.1],[.9,.04,.2]],.012,1579291,8),f.add(new xt(.018,10,8).translate(y[0],y[1]+.115,y[2]-.225),10474751,14)}return{body:e.done(),extra:f.parts.length?f.done():null,head:db(n),neck:h(0,1.635,-.012),lean:t.lean}}function pb(n,e,t,i,s,r,o){n.box(t,i+.06,s+.42,.52,.74,.14,2500394,1,0,.3).box(t,i-.18,s,.9,.1,1.9,1513498),n.loft([[s-.1,t,i+.06,.2,.24,2.4],[s+.3,t,i+.1,.27,.26,2.4]],o,14),n.add(new xt(.19,18,14).scale(1,1.05,1.1).translate(t,i+.5,s+.1),15131352),n.add(new xt(.18,16,10,0,Ee*2,Ee*.3,Ee*.4).translate(t,i+.5,s+.06),1380362),n.box(t,i+.7,s+.14,.05,.05,.3,o,1,0,.3),n.box(t,i+.06,s-.75,.6,.26,.2,2763567),e.box(t-.14,i+.15,s-.62,.16,.1,.02,6281471,1.5).box(t+.14,i+.15,s-.62,.16,.1,.02,16751164,1.4)}var mb={strizh:{body:[[-6,0,-.12,.1,.07,2],[-5.2,0,-.08,.3,.2,2.4],[-3.6,0,0,.62,.44,2.8],[-1.9,0,.05,.95,.68,2.9],[.2,0,.06,1.12,.78,3],[1.9,0,.06,1,.7,3],[2.8,0,.06,.66,.5,2.6]],cab:[0,.52,-2],eng:[[1.88,.1,-1.35,2.35,.92]],w:[[[1.3,.02,.55,3.7,.4],[6.4,-.34,2.35,1.25,.11],.44,.62,1]],can:[[.62,.05,-3.3,1.2,.14],[2.35,.2,-2.65,.5,.05]],fin:[[1.88,.95,1.3,1.9,.2],[2.5,3.1,2.4,.75,.08]]},shershen:{body:[[-6.8,0,-.2,.07,.06,2],[-5.6,0,-.14,.24,.18,2.2],[-3.6,0,-.02,.5,.4,2.4],[-1.6,0,.08,.74,.62,2.5],[.8,0,.08,.8,.64,2.6],[2.6,0,.06,.56,.46,2.4]],cab:[0,.44,-2.1],eng:[[1.32,.3,-.9,2.3,.72],[1.5,-.62,-.2,2.2,.5]],w:[[[.9,.1,-.1,3.4,.34],[5.1,-.5,3.5,.85,.09],.3,.42,1],[[.9,-.1,1.6,1.6,.2],[2.9,-1.35,3,.5,.06],.5,.7]],can:[[.4,.02,-4.1,1,.1],[1.7,-.05,-3.3,.35,.04]],fin:[[1.2,.9,1.4,1.8,.16],[2.1,3.5,3.1,.5,.06]]},bastion:{body:[[-5,0,-.2,.5,.26,3.4],[-4.3,0,-.16,.95,.5,3.6],[-2.6,0,0,1.3,.84,3.8],[0,0,.1,1.55,1.05,3.8],[2,0,.1,1.5,1,3.8],[3,0,.06,1.1,.7,3.2]],cab:[0,.74,-2],eng:[[2.62,.25,-1.7,2.5,1.12]],w:[[[1.6,-.3,.2,4.2,.6],[6.7,-.8,.9,2.3,.26],.5,.74,1],[[1.6,.3,-1.2,1.6,.34],[4.3,1.2,-.6,1,.16],.5,.72,2]],fin:[[2.62,1.3,1.2,2.1,.3],[2.9,2.7,1.8,1.2,.14]],arm:1},kometa:{body:[[-6.4,0,-.1,.08,.08,2],[-5,0,-.06,.38,.28,2.3],[-3,0,.02,.74,.55,2.5],[-.6,0,.08,1.02,.74,2.6],[1.6,0,.08,.94,.66,2.6],[2.9,0,.06,.6,.46,2.4]],cab:[0,.52,-2.3],eng:[[1.75,.12,-1.2,2.6,.9]],w:[[[1.3,0,1.2,3.1,.36],[6.6,.1,-2.3,1,.1],.45,.64,1],[[1.2,-.3,1.5,1.8,.2],[3.6,-1.5,2.6,.6,.07],.5,.7]],can:[[.6,.1,-3.4,1,.12],[2,.5,-3,.4,.05]],fin:[[1.75,.95,1.6,1.7,.18],[2.9,2.9,2.9,.6,.07]]},fantom:{body:[[-6.2,0,-.05,.06,.04,1.5],[-4.6,0,0,.62,.26,1.6],[-2.2,0,.04,1.35,.56,1.7],[.6,0,.04,1.75,.7,1.8],[2.4,0,.02,1.5,.46,1.8],[3,0,0,1.2,.3,1.8]],cab:[0,.4,-1.8],eng:[[1.1,.06,-.6,2.4,.66]],w:[[[1.1,0,-.5,5.6,.34],[6.9,-.1,3.3,.8,.07],.36,.44,1],[[4.2,-.02,2.3,1.6,.12],[5.6,1.3,3.8,.4,.04],.6,.8]],fin:[[1.3,.5,1.6,1.6,.14],[2.6,2,3,.5,.05]]},grom:{body:[[-5.4,0,-.3,.3,.2,3],[-4.4,0,-.24,.74,.42,3.4],[-2.4,0,-.05,1.12,.8,3.4],[.2,0,.1,1.36,1.02,3.4],[2.2,0,.14,1.3,.98,3.4],[2.9,0,.1,.9,.7,3]],cab:[0,.66,-2.2],eng:[[2.35,.55,-1.3,2.4,.84],[2.2,-.85,-.8,2.2,.7]],w:[[[1.4,.1,.4,3.8,.5],[6.9,1,1.4,1.5,.16],.4,.56,1],[[1.4,-.3,.5,3.4,.44],[6.2,-1.9,1.3,1.4,.14],.4,.56,1]],fin:[[2.35,1.35,1.2,1.8,.22],[2.7,3,2.1,.8,.09]],arm:1}};function Mm(n,e){kn(4242);let t=mb[n.id],i=n.W,s=n.O,r=new rt,o=new rt,a=new rt,l=[],c=[],u=new ye(...n.glow.map(x=>x/6.5));r.loft(t.body,i,36);let h=x=>{let p=t.body;for(let f=1;f<p.length;f++)if(x<=p[f][0])return gt(p[f-1],p[f],(x-p[f-1][0])/(p[f][0]-p[f-1][0]));return p.at(-1)};for(let x of[-4.2,-3.1,-.7,.5,1.6]){let p=h(x);r.loft([[x-.035,p[1],p[2],p[3]*1.012,p[4]*1.012,p[5]],[x+.035,p[1],p[2],p[3]*1.012,p[4]*1.012,p[5]]],gs,36)}{let x=h(-4.7),p=h(-4.1);r.loft([[-4.7,0,x[2],x[3]*1.02,x[4]*1.02,x[5]],[-4.1,0,p[2],p[3]*1.02,p[4]*1.02,p[5]]],s,36)}r.mirror(x=>r.pipe([[x*.05,t.body[0][2],t.body[0][0]+.2],[x*.06,t.body[0][2],t.body[0][0]-1.1]],.022,zt,5));{let x=h(.8),p=x[2]+x[4];r.box(0,p,.9,x[3]*.74,.26,3,5657420).box(0,p+.12,.9,x[3]*.46,.2,2.7,i),r.greeble(46,-x[3]*.62,x[3]*.62,-.4,2.3,p+.06,i,.62),r.mirror(f=>r.pipe([[f*x[3]*.5,p+.1,-.5],[f*x[3]*.56,p+.16,.7],[f*x[3]*.42,p+.08,2.3]],.055,zt)),r.greeble(26,-x[3]*.6,x[3]*.6,-2,2.4,x[2]-x[4],5986384,.8,-1),r.mirror(f=>{for(let y=0;y<9;y++){let M=-3+y*.62,b=h(M);r.box(f*b[3]*.985,b[2]+se(-.2,.2)*b[4],M,.09,b[4]*se(.3,.7),se(.3,.52),y%4===1?s:y%3?i:6315349)}}),r.box(0,p+.3,2.2,.1,.5,.6,s).pipe([[0,p+.4,1.9],[0,p+1.15,2.25]],.02,zt,5)}{let x=t.body.at(-1),p=x[0],f=x[3],y=x[4];r.loft([[p-.02,x[1],x[2],f*1.03,y*1.03,x[5]],[p+.16,x[1],x[2],f*.98,y*.98,x[5]]],Kn,30),r.loft([[p+.14,x[1],x[2],f*.84,y*.82,x[5]],[p+.19,x[1],x[2],f*.84,y*.82,x[5]]],1052947,30);for(let M=-2;M<3;M++)r.box(x[1],x[2]+M*y*.28,p+.2,f*1.4,.045,.1,zt);r.box(x[1],x[2],p+.24,f*.5,y*.7,.16,3026739,1,0,.3),r.tube(x[1],x[2],p+.34,y*.24,y*.3,.2,zt,16),o.add(new ms(y*.2,16).translate(x[1],x[2],p+.45),u,2.2,0),r.mirror(M=>o.box(M*f*.62,x[2]+y*.1,p+.24,.08,.16,.05,16726554,3))}let[m,d,v]=t.cab;pb(r,o,m,d,v,i,s);{let x=[[-1.5,.1,.05],[-1.1,.33,.32],[-.4,.5,.62],[.25,.52,.7],[.8,.42,.5],[1.3,.24,.16]];a.loft(x.map(([p,f,y])=>[v+p,m,d+.02,f,y,2.1]),10470618,24);for(let p of[1,2,4]){let[f,y,M]=x[p];r.add(new Mi(1,.06,6,20,Ee).scale(y*1.03,M*1.05,1).translate(m,d+.02,v+f),p===4?i:5591885)}r.mirror(p=>r.pipe(x.map(([f,y])=>[m+p*y*1.02,d+.04,v+f]),.055,i))}for(let[x,p,f,y,M]of t.eng)r.mirror(b=>{let P=cb(r,o,b*x,p,f,y,M,i,s,u,e);l.push(P),r.box(b*x*.55,p,(f+y)/2,x*.6,M*.7,(y-f)*.5,4868162)});for(let[x,p,f,y,M]of t.w)r.mirror(b=>{let P=S=>[S[0]*b,...S.slice(1)],A=P(x),R=P(p),C=ui(R[1]-A[1])>ui(R[0]-A[0]);r.wing(A,gt(A,R,f),i).wing(gt(A,R,f),gt(A,R,y),s).wing(gt(A,R,y),R,i);for(let S of[f,y,.16]){let D=gt(A,R,S),V=gt(A,R,S+.008);D[4]*=1.05,V[4]*=1.05,D[3]*=1.004,V[3]*=1.004,r.wing(D,V,gs)}let E=S=>{let D=gt(A,R,S);return[D[0],D[1],D[2]+D[3]*.5+D[3]*.09,D[3]*.15,D[4]*.3]};if(r.wing(E(.2),E(.52),6973279).wing(E(.55),E(.9),s),!C)for(let S=0;S<15;S++){let D=se(.08,.92),V=se(-.3,.24),N=gt(A,R,D),X=lb(R[1]-A[1],R[0]-A[0]);r.box(N[0],N[1]+N[4]*.46,N[2]+N[3]*V,se(.14,.55),.05,se(.14,.6),se()<.5?i:6315349,.95,b>0?X:X-Ee)}if(!C){let S=gt(A,R,.1),D=gt(A,R,.9);r.pipe([[S[0],S[1]+S[4]*.5,S[2]-.3],gt(S,D,.5).slice(0,3).map((V,N)=>N===1?V+.22:V-(N===2?.1:0)),[D[0],D[1]+D[4]*.5,D[2]-.1]],.035,zt,5)}if(o.box(R[0],R[1]+.12,R[2]+R[3]*.3,.09,.07,.16,b<0?16722458:3538810,3.5),M){let S=R[0],D=R[1],V=R[2]-.3,N=1+e.dmg*.22,X=M===2?.8:1;r.loft([[V-1.1*X,S,D,.13*N,.13*N,2.4],[V-.5,S,D,.21*N,.21*N,2.6],[V+1.2*X,S,D,.2*N,.2*N,2.6],[V+1.8*X,S,D,.1,.1,2]],i,16),r.tube(S,D,V+1,.23*N,.23*N,.2,s);for(let _ of e.dmg>1?[-1,1]:[0]){r.tube(S+_*.1,D,V-2*X,.055*N,.065*N,2*X,Kn,10).tube(S+_*.1,D,V-3*X,.09*N,.09*N,.26,zt,10);for(let F=0;F<4;F++)r.tube(S+_*.1,D,V-(1.4+F*.3)*X,.1*N,.1*N,.06,zt,10)}(M===1||!c.length)&&c.push([S,D,V-3.2*X])}});if(t.can&&r.mirror(x=>{let p=f=>[f[0]*x,...f.slice(1)];r.wing(p(t.can[0]),p(gt(...t.can,.6)),i).wing(p(gt(...t.can,.6)),p(t.can[1]),s)}),r.mirror(x=>{let p=b=>[b[0]*x,...b.slice(1)],[f,y]=t.fin.map(p);r.wing(f,gt(f,y,.58),i).wing(gt(f,y,.58),gt(f,y,.8),s).wing(gt(f,y,.8),y,i),r.wing(gt(f,y,.57),gt(f,y,.59),gs);let M=gt(f,y,.3);r.box(M[0],M[1],M[2]+.1,M[4]*1.3,.5,.6,6315349),o.box(y[0],y[1]+.05,y[2]+.2,.07,.07,.18,16777215,2)}),(t.arm||e.hp)&&r.mirror(x=>{for(let p=0;p<(t.arm?2:0)+e.hp*2;p++){let f=-2.5+p*1.15,y=h(f);r.box(x*y[3]*1.04,y[2]+.08,f,.16,y[4]*1.15,.98,p%2?s:9078395,1,x*-.06,.25);for(let M of[-1,1])r.box(x*y[3]*1.12,y[2]+.08+M*y[4]*.4,f,.07,.08,.08,zt)}}),e.mag){let x=h(-3.2);r.mirror(p=>{p<0&&e.mag<2||(r.add(new xt(.34,18,8,0,Ee*2,0,Ee*.38).rotateX(-Ee*.62).translate(p*.4,x[2]+x[4]+.34,-3),zt),o.add(new xt(.07,8,6).translate(p*.4,x[2]+x[4]+.45,-3.2),5823743,3))})}return{hull:r.done(),glow:o.done(),glass:a.done(),eng:l,guns:c}}function Sm(){kn(91);let n=3947329,e=10230290,t=new rt,i=new rt;t.loft([[-3.2,0,0,.1,.08,2],[-2.2,0,.02,.44,.3,2.2],[-.6,0,.05,.8,.56,2.4],[1,0,.05,.78,.54,2.6],[2.1,0,0,.5,.4,2.4]],n,24).box(0,.52,.5,.36,.4,2,5591898).greeble(26,-.5,.5,-.4,1.9,.55,6710123,.7),i.box(0,.2,-2.05,.56,.07,.3,16722448,5);for(let s=0;s<4;s++)t.box(0,.06+s*.1-.2,-2.35+s*.1,.5-s*.05,.03,.2,gs);return t.mirror(s=>{let r=[[s*.6,0,.7,2.6,.38],[s*2.3,.5,.9,1.9,.24],[s*3.5,.3,-.7,1.4,.16],[s*3.5,-.2,-2.7,.5,.05]];t.wing(r[0],r[1],n).wing(r[1],r[2],e).wing([s*3.3,.3,-.6,1.7,.16],[s*3.95,-.1,-2.9,.7,.05],5920607),t.wing([s*.5,-.2,.8,1.6,.24],[s*2,-1.7,-.4,.6,.06],n).wing([s*1.6,-1.3,-.1,.8,.1],[s*2.05,-1.8,-1.2,.3,.04],e),t.loft([[-.2,s*.95,.02,.28,.28,2],[.8,s*.95,.02,.42,.42,2],[2,s*.95,.02,.4,.4,2]],2763310,16),t.add(new Ot(.36,.43,.8,14,1,!0).rotateX(Ee/2).translate(s*.95,.02,2.35),Kn),jo(i,s*.95,.02,2.2,.37,16724504,1.1),t.tube(s*1.35,-.18,-1.3,.06,.08,2.2,Kn,8).tube(s*1.35,-.18,-2.3,.1,.1,.22,zt,8);for(let o=0;o<6;o++)t.box(s*se(1.2,2.9),.44+se(0,.1),se(.1,1.2),.3,.07,.4,5591898)}),[t.done(),i.done()]}function Em(){kn(17);let n=2894641,e=12590352,t=12159532,i=new rt,s=new rt;i.loft([[-4.4,0,0,.08,.08,2],[-3,0,.04,.4,.32,2.2],[-1,0,.1,.78,.6,2.4],[1.2,0,.1,.85,.62,2.6],[2.5,0,.04,.56,.44,2.4]],n,26).greeble(34,-.55,.55,-.6,2.2,.66,6117986,.7),s.box(0,.34,-2.4,.44,.08,.5,16756768,4);for(let[r,o]of[[Ee/2,1],[Ee/2+2.15,0],[Ee/2-2.15,0]]){let a=new rt;a.wing([.6,0,.8,3.2,.4],[2.4,0,.3,2,.26],n).wing([2.4,0,.3,2,.26],[3,0,.05,1.6,.2],t).wing([3,0,.05,1.6,.2],[4.2,0,-2.2,.5,.06],e);for(let u of a.parts)u.rotateZ(r),i.parts.push(u);let l=In(r)*2.4,c=ln(r)*2.4;i.tube(l,c,-1.4,.07,.1,2.6,Kn,8),s.box(l,c,-2.75,.1,.1,.1,16726554,5)}for(let[r,o]of[[-.55,-.1],[.55,-.1],[0,.55]])i.add(new Ot(.34,.44,1,14,1,!0).rotateX(Ee/2).translate(r,o,2.7),Kn),i.tube(r,o,1.9,.3,.42,1,2302759,14),jo(s,r,o,2.55,.36,16734746,1.1);return[i.done(),s.done()]}var jr=(n,e,t,i,s,r=1,o=5920864)=>{n.add(new Ot(1.1*s,1.35*s,.8*s,16).translate(e,t+.3*s*r,i),o),n.box(e,t+1.1*s*r,i+.1*s,1.5*s,1.1*s,2*s,o,1,0,.2),n.mirror(a=>n.tube(e+a*.4*s,t+1.2*s*r,i-1.9*s,.13*s,.17*s,2.6*s,Kn,8).tube(e+a*.4*s,t+1.2*s*r,i-3.1*s,.22*s,.22*s,.4*s,zt,8))},id=(n,e,t,i=16767392,s=16742970)=>{for(let r=0;r<e;r++){let[o,a,l,c]=t(r);n.box(o,a,l,c?.16:.5,.22,c?.5:.16,se()<.8?i:s,se(1.5,4),0,0)}};function wm(){kn(5);let n=4868431,e=6841965,t=9181972,i=new rt,s=new rt;i.loft([[-30,0,0,3.6,2.4,4],[-22,0,0,4.4,3,4],[-6,0,.4,5.4,4,4],[12,0,.8,7,5,4],[26,0,.8,7.6,5.4,4],[31,0,.6,6.4,4.4,4]],n,32),i.box(0,0,-30,20,3.4,8,e,1,0,.22).box(0,0,-34.6,17,2,2.4,2829103,1,0,.3).box(0,2,-29,16,1,5,t,1,0,.3),i.mirror(r=>{i.box(r*9.4,0,-29,3,5,12,n,1,0,.25).tube(r*9.4,0,-37,.5,.7,7,Kn,12).tube(r*9.4,0,-40,.9,.9,1.2,zt,12),i.box(r*7.4,.4,2,2.2,4.4,40,e,1,0,.2).box(r*8.2,.4,4,1.2,1.6,34,t,1,0,.25),i.wing([r*7,-1,16,20,2],[r*17,-4,22,9,.8],n).wing([r*14.4,-3.2,20.4,12,1.1],[r*17.2,-4.1,22.1,9,.9],t),jr(i,r*5,5,-8,1.3),jr(i,r*5.4,5.7,6,1.3),jr(i,r*13,-1.8,18,1.1)}),i.box(0,7.4,17,9,5,14,e,1,0,.16).box(0,11,18,6,3,9,n,1,0,.16).box(0,13.6,17,13,2.2,5,e,1,0,.3).box(0,15.4,19,3,2,3,t,1,0,.2),i.mirror(r=>i.pipe([[r*3,14.5,19],[r*3.4,21,21]],.12,zt).add(new xt(1.3,16,8,0,Ee*2,0,Ee*.4).rotateX(-1.2).translate(r*5,15.6,18),zt)),i.greeble(170,-5,5,-24,10,4.6,e,3.4).greeble(90,-6,6,-20,28,-4.6,3815742,3.6,-1),i.mirror(r=>{for(let o=0;o<40;o++)i.box(r*8.7,se(-1.6,2.2),se(-16,22),.9,se(.4,1.6),se(.6,3),se()<.15?t:e)});for(let[r,o,a]of[[-4.2,2.4,2.3],[4.2,2.4,2.3],[-4.2,-2.2,2.3],[4.2,-2.2,2.3],[0,.2,1.8]])i.loft([[28,r,o,a*1.05,a*1.05,2],[32,r,o,a*1.2,a*1.2,2]],2763053,22),i.add(new Ot(a*.95,a*1.2,3.4,22,1,!0).rotateX(Ee/2).translate(r,o,33.4),Kn),i.add(new Ot(a*.85,a*1.08,3.4,22,1,!0).scale(-1,1,1).rotateX(Ee/2).translate(r,o,33.4),657932),jo(s,r,o,32.8,a*.9,16726550,1.1);return id(s,120,r=>r<60?[(r%2?1:-1)*4.55,se(5.6,9.4),se(11,23),1]:r<80?[se(-6,6),13.6+se(-.5,.6),14.4]:[(r%2?1:-1)*8.55,se(-1,2),se(-15,22),1]),[i.done(),s.done()]}function Tm(){kn(8);let n=4673626,e=6779260,t=11039770,i=new rt,s=new rt;i.mirror(r=>{i.loft([[-31,r*13,0,1.6,2.4,3.4],[-22,r*13,0,4,5,3.6],[2,r*13,0,5.4,6.6,3.8],[24,r*13,0,5,6,3.8],[30,r*13,0,4,4.8,3.6]],n,30),i.box(r*18.4,0,2,1.4,5,36,e,1,0,.2).box(r*19,2.8,2,.9,1,34,t,1,0,.25),i.greeble(80,r*10,r*16,-20,22,5.9,e,3).greeble(40,r*10,r*16,-20,22,-5.9,3488837,3.2,-1),jr(i,r*13,6.4,-14,1.2),jr(i,r*13,6.8,14,1.3),jr(i,r*13,-6.6,0,1.2,-1);for(let o of[2.6,-2.6])i.add(new Ot(2,2.5,4,20,1,!0).rotateX(Ee/2).translate(r*13,o,32),Kn),jo(s,r*13,o,31,1.9,16752672);for(let o=0;o<5;o++)s.box(r*8.1,0,-14+o*7.5,.1,4.6,5.2,16757575,1.1);id(s,60,()=>[r*18.3+r*.82,se(-2,2),se(-15,19),1])});for(let r of[4.6,-4.6])i.box(0,r,0,18,2.2,38,e,1,0,.16);for(let r=0;r<6;r++)i.box(0,3.3,-15+r*6.4,16,.6,.8,t).box(0,-3.4,-15+r*6.4,16,.5,.8,2896184),s.box(0,-3.2,-12+r*6.4,10,.06,.3,16767120,2.5);return i.box(0,8.6,6,8,6,12,n,1,0,.18).box(0,13,7,12,2.6,5,e,1,0,.3).box(0,15.6,8,3,3,3,t,1,0,.2),i.greeble(60,-7,7,-16,18,5.7,e,2.6),id(s,24,()=>[se(-5.5,5.5),13+se(-.6,.6),4.4]),i.pipe([[0,16,8],[0,24,9]],.16,zt),[i.done(),s.done()]}function Am(){kn(6);let n=new rt,e=new rt,t=30,i=(s,r)=>{let o=new rt,a=new rt;r(o,a);for(let l of o.parts)l.rotateZ(s),n.parts.push(l);for(let l of a.parts)l.rotateZ(s),e.parts.push(l)};for(let s=0;s<t;s++)i(s/t*Ee*2,(r,o)=>{let a=s%5===0;r.box(19,0,0,a?7:4,3.9,a?12:7,a?5582927:4604492,1,0,.2),r.box(19.4,0,-3.8,2.4,2.6,1,6775406),s%2&&r.box(21.4,0,0,1.4,2.2,4,6973042),o.box(16.9,0,0,.3,2.2,.7,16732888,3);for(let l=0;l<5;l++)r.box(19+se(-1.6,1.8),se(-1.4,1.4),se(3.4,4.2),se(.5,1.4),se(.4,1),.7,se()<.3?8006250:6973042);a&&(r.box(12.4,0,0,8,1,1.6,3486011,1,0,.25).box(12.4,0,1.2,6,.4,.5,8006250),r.tube(22,0,-5,.9,1.4,8,2828336,16).tube(22,0,-9.4,1.3,1.3,1,zt,16),o.tube(22,0,-9.95,.7,.7,.1,16739040,14,!1,6),r.loft([[-1.6,8.6,0,.4,.8,2.4],[0,8.6,0,.7,1.4,2.4],[1.6,8.6,0,.4,.8,2.4]],5582927,14))});return[n.done(),e.done()]}function Rm(){kn(44);let n=new rt,e=new rt,t=7170660,i=9078397;n.add(new Mi(.62,.075,10,48).rotateX(Ee/2),t);for(let s=0;s<24;s++){let r=s/24*Ee*2;n.box(In(r)*.63,0,ln(r)*.63,.13,.19,.11,s%6?i:10107424,1,0,.2,-r),s%6===0&&n.box(In(r)*.3,0,ln(r)*.3,.6,.05,.06,t,1,0,.2,-r);for(let o=0;o<4;o++)e.box(In(r+o*.05)*.7,se(-.05,.05),ln(r+o*.05)*.7,.02,.018,.02,16768160,3,0,0)}n.loft([[-1,0,0,.04,.04,2],[-.7,0,0,.1,.1,2],[-.2,0,0,.16,.16,2],[.25,0,0,.15,.15,2],[.6,0,0,.08,.08,2],[1,0,0,.05,.05,2]],i,20),n.parts.at(-1).rotateX(Ee/2);for(let s=0;s<60;s++){let r=se(0,6.28),o=se(-.6,.6);n.box(In(r)*.14,o,ln(r)*.14,.07,se(.03,.14),.05,se()<.15?10107424:t,1,0,.1,-r),s%2&&e.box(In(r)*.165,o,ln(r)*.165,.014,.014,.014,16768160,3,0,0)}return n.mirror(s=>{n.box(s*.28,.82,0,.5,.02,.02,t);for(let r=0;r<3;r++)n.box(s*(.2+r*.15),.82,0,.13,.012,.46,1847125)}),e.add(new xt(.03,8,6).translate(0,-1.02,0),16726554,5),[n.done(),e.done()]}function sd(n){kn(n?71:70);let e=new rt,t=new rt,i=n?5591118:7828588,s=n?16726552:7325951;e.loft([[-1,0,0,.05,.04,3],[-.6,0,0,.13,.09,3.4],[.3,0,0,.17,.12,3.4],[.9,0,0,.12,.1,3]],i,18).box(0,.16,.35,.14,.14,.3,i,1.1).box(0,.27,.36,.24,.05,.1,i,1.2),e.mirror(r=>e.wing([r*.14,0,.4,.7,.06],[r*.5,n?-.12:.04,.62,.3,.03],i).loft([[.2,r*.5,n?-.12:.04,.05,.05,2],[.95,r*.5,n?-.12:.04,.06,.06,2]],i,10)),e.greeble(70,-.12,.12,-.6,.8,.1,i,.16);for(let r=0;r<60;r++)t.box((r%2?1:-1)*.165,se(-.05,.06),se(-.5,.7),.01,.01,.02,16769200,2.5,0,0);for(let r of[-.5,0,.5])t.add(new ms(.055,10).translate(r,r?n?-.12:.04:0,.97),s,7);return[e.done(),t.done()]}function Cm(){kn(33);let n=new rt;n.loft([[-1.2,0,0,.12,.1,3],[-.7,0,0,.28,.22,3.4],[.3,0,0,.32,.26,3.4],[1,0,0,.22,.2,3]],5920336,18).box(.1,.3,.4,.3,.22,.7,7169886).wing([-.2,0,.1,1.1,.1],[-.95,-.1,.5,.5,.05],4867906).wing([.2,0,.3,.8,.1],[.6,.2,.5,.5,.06],8007452),n.mirror(t=>n.tube(t*.15,0,1.15,.12,.16,.5,gs,12)),n.greeble(60,-.26,.26,-.9,.9,.24,6972764,.5);for(let t=0;t<26;t++)n.box(se(-.3,.3),se(-.26,.26),se(-1.2,.9),se(.04,.2),se(.03,.16),se(.05,.4),se()<.2?8007452:3815218,1,se(-.6,.6));for(let t=0;t<9;t++)n.box(se(-.2,.2),se(-.2,.2),-1.1-se(0,.5),.025,.025,se(.4,1),3815218,1,se(0,3),.1,se(-.5,.5));return n.done()}function Pm(n,e){kn(12);let t=new rt,i=new rt,s=12;for(let r=0;r<s;r++){let o=r/s*Ee*2,a=new rt,l=new rt,c=2*(n+3)*Math.tan(Ee/s);a.box(n+4,0,0,2,c*.98,e*.98,r%3?4868163:3947320,1,0,.08);for(let u of[-e/2+1,0])a.box(n+1.4,0,u,3.6,c*.8,1.8,6117971,1,0,.16);for(let u=0;u<12;u++)a.box(n+2.4+se(0,.6),se(-c*.4,c*.4),se(-e*.46,e*.46),se(.6,1.8),se(.5,3),se(1,7),se()<.12?9054742:se()<.5?3420718:7038815);if(a.pipe([[n+2.2,c*.3,-e/2],[n+2,c*.33,0],[n+2.2,c*.3,e/2]],.28,7828330),r%3===0)for(let u of[-e*.3,e*.12])l.box(n+2.5,0,u,.3,.7,5,16761466,4);else r%3===1&&l.box(n+2.6,c*.1,0,.2,.22,e*.8,16726556,1.7);for(let u of a.parts)u.rotateZ(o),t.parts.push(u);for(let u of l.parts)u.rotateZ(o),i.parts.push(u)}return[t.done(),i.done()]}function Im(){kn(3);let n=new rt,e=new rt;n.box(0,0,0,1,1,1,6969928,1,0,.06);for(let t=-4;t<5;t++)n.box(t*.11,0,.5,.05,.9,.12,t%2?13081118:2236962);for(let t=0;t<16;t++)n.box(se(-.45,.45),se(-.4,.4),-.52,se(.03,.1),se(.1,.3),.1,4868163);return e.box(0,.52,.3,.94,.05,.1,16730650,3.5).box(0,-.52,.3,.94,.05,.1,16730650,3.5),[n.done(),e.done()]}function Lm(){kn(77);let n=new rt,e=new rt,t=22,i=15,s=-26,r=24,o=6250595,a=3553082,l=12737052;for(let c=-5;c<5;c++)for(let u=-6;u<6;u++)n.box(c*4.4+2.2,-.3,u*4.4+1,4.32,.5,4.32,c+u&1?4934735:4408391,se(.85,1.1),0,.03);n.add(new Ot(9.2,9.8,.5,72).translate(0,.2,0),3816254).add(new Ot(8.6,8.6,.12,72).translate(0,.5,0),5592666).add(new Mi(9.25,.13,8,90).rotateX(Ee/2).translate(0,.45,0),l);for(let c=0;c<48;c++){let u=c/48*Ee*2;c%2&&e.box(In(u)*9,.47,ln(u)*9,.5,.05,.13,7330047,2.6,0,0,-u-Ee/2),c%4===0&&n.box(In(u)*7.6,.57,ln(u)*7.6,1.2,.03,.26,13081118,1,0,0,-u)}n.mirror(c=>{n.box(c*(t+.6),i/2,0,1,i+1,r-s+4,o,.8,0,.03);for(let u=0;u<7;u++){let h=s+3+u*7.6;n.box(c*(t-.3),i/2,h,1.6,i,1.2,a,1.2,0,.12).box(c*(t-2.6),i-1.6,h,5.4,1,1,a,1.2,c*-.5,.12),e.box(c*(t-1.15),6.4,h,.1,4.6,.22,16764822,3),n.box(c*(t-1.15),.9,h,.2,1.2,1.24,l)}for(let u of[10.6,11.3,12])n.pipe([[c*(t-.8),u,s],[c*(t-.9),u-.12,0],[c*(t-.8),u,r]],.2,u>11?zt:9255452);for(let u=0;u<46;u++){let h=se(.6,3);n.box(c*(t-.1),se(1,9.6),se(s+2,r-2),se(.3,.8),h,se(.6,3),se()<.1?l:se()<.5?a:7632250,1,0,.1)}for(let u=0;u<40;u++)e.box(c*(t-.55),se(1.4,8),se(s+2,r-2),.06,.08,.16,se()<.5?5626111:se()<.6?16756784:5963658,3,0,0)}),n.box(0,i+.8,0,t*2+2,1,r-s+4,a,.7,0,.02);for(let c=0;c<6;c++){let u=s+6+c*8;n.box(0,i-.3,u,t*2,.7,.7,5592666);for(let h=-4;h<4;h++)n.box(h*5+2.5,i-1,u,5.2,.22,.22,5592666,1,h&1?.3:-.3)}for(let c of[-11,0,11])for(let u of[-12,0,12])n.box(c,i-.7,u,7,.4,2.4,2500394),e.box(c,i-.93,u,6.6,.06,2,16773336,c?2.2:3.2,0,0);n.box(0,i/2,r+1,t*2+2,i+1,1,o,.8,0,.03);for(let c=-4;c<5;c++)n.box(c*4.8,i/2,r+.2,1,i,.8,a,1.2);n.box(0,4.4,r+.1,13,9,.6,4868943,1,0,.05).box(0,9.4,r-.1,14.4,.9,.9,l);for(let c=0;c<7;c++)n.box(0,1+c*1.2,r-.3,12.4,.12,.2,a);n.mirror(c=>n.box(c*18.6,i/2,s-.6,8,i+1,2,o,.85,0,.05).box(c*14.4,6,s-.4,1.3,13,2.6,l,1,0,.16)),n.box(0,13.4,s-.4,30,2.6,2.6,a,1.2,0,.14),n.mirror(c=>e.box(c*13.65,6,s+.2,.1,12,.3,6277375,3.4,0,0)),e.box(0,12.02,s+.2,27,.1,.3,6277375,3.4,0,0);for(let c=0;c<14;c++)n.box(-13+c*2,-.02,s+1.6,1.1,.08,1,13081118,1,0,0,.6);n.box(-17,1.1,4,3.4,.25,9,7828330,1,0,.1);for(let c of[.4,7.6])n.mirror(u=>n.box(-17+u*1.4,.5,c,.24,1,.24,a));n.greeble(40,-18.3,-15.8,0,8,1.28,9078395,1.5),n.box(-19.4,4.4,4,.3,3.2,8,a);for(let c=0;c<12;c++)n.box(-19.1,se(3.2,5.6),se(.6,7.4),.14,se(.5,1.2),.16,se()<.4?l:zt,1,0,.2,0,se(-.4,.4));e.box(-19.15,6.2,4,.1,.12,7.4,16773336,3,0,0);for(let[c,u,h,m,d,v,x,p]of[[16.6,1,10,3,2.2,3,7040856,.1],[17,2.9,10.3,2,1.6,2,l,.3],[13.4,.8,13.4,2.4,1.7,2.4,5592666,.5],[16.8,.9,5.6,2.2,1.9,3.6,5202544,-.1],[-15,.9,14.6,3,1.9,2.4,7040856,.25],[-12,.6,17,2,1.3,2,l,-.4]]){n.box(c,u,h,m,d,v,x,1,0,.06,p);for(let f of[-.3,.3])n.box(c,u,h,m*1.03,d*.1,v*1.03,a,1,0,.1,p)}for(let c=0;c<5;c++)n.add(new Pl(.42,1.7,5,14).translate(18.8,1.4,-6-c*1.2),c%2?10103320:4156038),n.add(new Ot(.14,.14,.4,8).translate(18.8,2.8,-6-c*1.2),zt);return n.pipe([[-15.6,1.4,2],[-13,.1,1],[-11,.06,3.4],[-9.4,.3,2.6],[-6.4,1.5,2.4]],.13,1579291,8).pipe([[18,1.2,-6],[14,.1,-4],[11.4,.08,-5.6],[9.4,.4,-3.4],[6.2,1.5,-.4]],.13,9255452,8),n.box(0,i-1.6,2,1,.8,36,l,1,0,.1).box(0,i-2.4,13,2.2,1.2,2.2,a).pipe([[0,i-3,13],[.1,i-5,13],[0,i-6.2,13]],.06,zt).box(0,i-6.6,13,.5,.8,.5,l,1,0,.25),n.mirror(c=>{n.box(c*2.1,.95,1.2,.5,1,1.1,a,1.4,0,.15),n.box(c*2.1,1.5,1.2,.9,.16,1.6,l,1,0,.2)}),n.box(0,.95,-2.8,.5,1,.9,a,1.4,0,.15).box(0,1.5,-2.8,.9,.16,1.2,l,1,0,.2),[n.done(),e.done()]}var Ys=[["ru","\u0420\u0443\u0441\u0441\u043A\u0438\u0439","ru-RU"],["en","English","en-US"],["de","Deutsch","de-DE"],["uk","\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430","uk-UA"],["es","Espa\xF1ol","es-ES"],["fr","Fran\xE7ais","fr-FR"]],Qo={"\u0421\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430":["Through the Rings","Durch die Ringe","\u041A\u0440\u0456\u0437\u044C \u043A\u0456\u043B\u044C\u0446\u044F","A trav\xE9s de los anillos","\xC0 travers les anneaux"],"\u041B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B, \u0441\u0431\u0438\u0432\u0430\u0439 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0441\u0442\u0430\u0432\u044C \u0440\u0435\u043A\u043E\u0440\u0434\u044B.":["Fly through the gates, collect crystals, shoot down enemies and set records.","Flieg durch die Tore, sammle Kristalle, schie\xDF Gegner ab und stell Rekorde auf.","\u041B\u0435\u0442\u0438 \u043A\u0440\u0456\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0437\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438, \u0437\u0431\u0438\u0432\u0430\u0439 \u0432\u043E\u0440\u043E\u0433\u0456\u0432 \u0456 \u0441\u0442\u0430\u0432 \u0440\u0435\u043A\u043E\u0440\u0434\u0438.","Cruza las puertas, recoge cristales, derriba enemigos y bate r\xE9cords.","Traverse les portes, ramasse des cristaux, abats les ennemis et bats des records."],"\u0420\u0435\u043A\u043E\u0440\u0434: {0}":["Best: {0}","Rekord: {0}","\u0420\u0435\u043A\u043E\u0440\u0434: {0}","R\xE9cord: {0}","Record : {0}"],\u041B\u0435\u0442\u0435\u0442\u044C:["Fly","Fliegen","\u041B\u0435\u0442\u0456\u0442\u0438","Volar","D\xE9coller"],"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F":["Daily run","Tagesflug","\u0417\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0434\u043D\u044F","Reto del d\xEDa","D\xE9fi du jour"],\u0413\u0430\u0440\u0430\u0436:["Garage","Garage","\u0413\u0430\u0440\u0430\u0436","Garaje","Garage"],\u0420\u0435\u043A\u043E\u0440\u0434\u044B:["Records","Rekorde","\u0420\u0435\u043A\u043E\u0440\u0434\u0438","R\xE9cords","Records"],\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438:["Settings","Einstellungen","\u041D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F","Ajustes","R\xE9glages"],\u0412\u044B\u0445\u043E\u0434:["Quit","Beenden","\u0412\u0438\u0445\u0456\u0434","Salir","Quitter"],\u041F\u0430\u0443\u0437\u0430:["Paused","Pause","\u041F\u0430\u0443\u0437\u0430","Pausa","Pause"],\u0414\u0430\u043B\u044C\u0448\u0435:["Resume","Weiter","\u0414\u0430\u043B\u0456","Seguir","Reprendre"],"\u0412 \u043C\u0435\u043D\u044E":["Menu","Men\xFC","\u0423 \u043C\u0435\u043D\u044E","Men\xFA","Menu"],"\u0415\u0449\u0451 \u0440\u0430\u0437":["Again","Nochmal","\u0429\u0435 \u0440\u0430\u0437","Otra vez","Rejouer"],\u0413\u043E\u0442\u043E\u0432\u043E:["Done","Fertig","\u0413\u043E\u0442\u043E\u0432\u043E","Listo","OK"],\u041E\u0433\u043E\u043D\u044C:["Fire","Feuer","\u0412\u043E\u0433\u043E\u043D\u044C","Fuego","Tir"],"\u0421\u043E\u0431\u0438\u0440\u0430\u044E \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u0438 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B\u2026":["Building the ship and asteroids\u2026","Schiff und Asteroiden werden gebaut\u2026","\u0417\u0431\u0438\u0440\u0430\u044E \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \u0456 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0438\u2026","Montando la nave y los asteroides\u2026","Assemblage du vaisseau et des ast\xE9ro\xEFdes\u2026"],"\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0441\u0438\u043B\u0430 \u0438\u0433\u0440\u0443. \u041E\u0442\u043A\u0440\u043E\u0439 \u0435\u0451 \u0437\u0430\u043D\u043E\u0432\u043E.":["The graphics card reset the game. Please open it again.","Die Grafikkarte hat das Spiel zur\xFCckgesetzt. Bitte \xF6ffne es neu.","\u0412\u0456\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u043A\u0438\u043D\u0443\u043B\u0430 \u0433\u0440\u0443. \u0412\u0456\u0434\u043A\u0440\u0438\u0439 \u0457\u0457 \u0437\u043D\u043E\u0432\u0443.","La tarjeta gr\xE1fica reinici\xF3 el juego. \xC1brelo de nuevo.","La carte graphique a r\xE9initialis\xE9 le jeu. Rouvre-le."],"\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0440\u0443\u043B\u0438\u0442\u044C. \u0421\u043F\u0440\u0430\u0432\u0430 \u043E\u0433\u043E\u043D\u044C, \u0444\u043E\u0440\u0441\u0430\u0436 \u0438 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C.":["Drag your finger to steer. Fire, boost and special are on the right.","Zum Steuern mit dem Finger ziehen. Rechts: Feuer, Boost und Spezial.","\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u0435\u043A\u0440\u0430\u043D\u0443, \u0449\u043E\u0431 \u043A\u0435\u0440\u043C\u0443\u0432\u0430\u0442\u0438. \u041F\u0440\u0430\u0432\u043E\u0440\u0443\u0447 \u0432\u043E\u0433\u043E\u043D\u044C, \u0444\u043E\u0440\u0441\u0430\u0436 \u0456 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0439\u043E\u043C.","Arrastra el dedo para pilotar. A la derecha: fuego, turbo y especial.","Glisse le doigt pour piloter. \xC0 droite : tir, turbo et sp\xE9cial."],"WASD \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438: \u043F\u043E\u043B\u0451\u0442. \u041B\u041A\u041C: \u043E\u0433\u043E\u043D\u044C. \u041F\u041A\u041C: \u0444\u043E\u0440\u0441\u0430\u0436. E: \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C. Q: \u043B\u0435\u0442\u0435\u0442\u044C \u0431\u043E\u043A\u043E\u043C. Esc: \u043F\u0430\u0443\u0437\u0430.":["WASD or arrows: fly. Left click: fire. Right click: boost. E: special. Q: fly sideways. Esc: pause.","WASD oder Pfeile: fliegen. Linksklick: Feuer. Rechtsklick: Boost. E: Spezial. Q: seitlich fliegen. Esc: Pause.","WASD \u0430\u0431\u043E \u0441\u0442\u0440\u0456\u043B\u043A\u0438: \u043F\u043E\u043B\u0456\u0442. \u041B\u041A\u041C: \u0432\u043E\u0433\u043E\u043D\u044C. \u041F\u041A\u041C: \u0444\u043E\u0440\u0441\u0430\u0436. E: \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0439\u043E\u043C. Q: \u043B\u0435\u0442\u0456\u0442\u0438 \u0431\u043E\u043A\u043E\u043C. Esc: \u043F\u0430\u0443\u0437\u0430.","WASD o flechas: volar. Clic izquierdo: fuego. Clic derecho: turbo. E: especial. Q: volar de lado. Esc: pausa.","WASD ou fl\xE8ches : voler. Clic gauche : tir. Clic droit : turbo. E : sp\xE9cial. Q : voler sur la tranche. \xC9chap : pause."]," F11: \u043E\u043A\u043D\u043E.":[" F11: window."," F11: Fenster."," F11: \u0432\u0456\u043A\u043D\u043E."," F11: ventana."," F11 : fen\xEAtre."],\u0418\u0433\u0440\u0430\u0442\u044C:["Play","Spielen","\u0413\u0440\u0430\u0442\u0438","Jugar","Jouer"],"\u041D\u043E\u0432\u0430\u044F \u0442\u0440\u0430\u0441\u0441\u0430 \u0447\u0435\u0440\u0435\u0437 {0}":["New track in {0}","Neue Strecke in {0}","\u041D\u043E\u0432\u0430 \u0442\u0440\u0430\u0441\u0430 \u0447\u0435\u0440\u0435\u0437 {0}","Nueva ruta en {0}","Nouveau parcours dans {0}"],"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439: {0}":["Next: {0}","N\xE4chstes: {0}","\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439: {0}","Siguiente: {0}","Prochain : {0}"],"\u0412\u0441\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B":["All ships unlocked","Alle Schiffe freigeschaltet","\u0423\u0441\u0456 \u043A\u043E\u0440\u0430\u0431\u043B\u0456 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u043E","Todas las naves desbloqueadas","Tous les vaisseaux d\xE9bloqu\xE9s"],"\u0412\u0441\u0435 \u043C\u0435\u0434\u0430\u043B\u0438 \u0441\u043E\u0431\u0440\u0430\u043D\u044B":["All medals earned","Alle Medaillen gesammelt","\u0423\u0441\u0456 \u043C\u0435\u0434\u0430\u043B\u0456 \u0437\u0456\u0431\u0440\u0430\u043D\u043E","Todas las medallas conseguidas","Toutes les m\xE9dailles obtenues"],"\u0429\u0438\u0442 \u043D\u0430 \u0438\u0441\u0445\u043E\u0434\u0435":["Shield low","Schild schwach","\u0429\u0438\u0442 \u0437\u0430\u043A\u0456\u043D\u0447\u0443\u0454\u0442\u044C\u0441\u044F","Escudo bajo","Bouclier faible"],"\u041B\u0435\u0442\u0435\u0442\u044C \u0431\u043E\u043A\u043E\u043C":["Fly sideways","Seitlich fliegen","\u041B\u0435\u0442\u0456\u0442\u0438 \u0431\u043E\u043A\u043E\u043C","Volar de lado","Voler sur la tranche"],"\u041F\u0440\u043E\u043B\u0451\u0442 \u0431\u043E\u043A\u043E\u043C":["Sideways pass","Seitlicher Durchflug","\u041F\u0440\u043E\u043B\u0456\u0442 \u0431\u043E\u043A\u043E\u043C","Paso de lado","Passage sur la tranche"],"\u0437\u0430\u0436\u043C\u0438 Q \u0438 \u043F\u0440\u043E\u0439\u0434\u0438 \u0449\u0435\u043B\u044C \u0431\u043E\u043A\u043E\u043C":["hold Q and slip through sideways","halte Q und flieg seitlich hindurch","\u0437\u0430\u0442\u0438\u0441\u043D\u0438 Q \u0456 \u043F\u0440\u043E\u0439\u0434\u0438 \u0449\u0456\u043B\u0438\u043D\u0443 \u0431\u043E\u043A\u043E\u043C","mant\xE9n Q y pasa de lado","maintiens Q et passe sur la tranche"],"\u043F\u0440\u043E\u0439\u0434\u0438 \u0443\u0437\u043A\u0443\u044E \u0449\u0435\u043B\u044C \u0431\u043E\u043A\u043E\u043C":["slip through the crack sideways","flieg seitlich durch den Spalt","\u043F\u0440\u043E\u0439\u0434\u0438 \u0432\u0443\u0437\u044C\u043A\u0443 \u0449\u0456\u043B\u0438\u043D\u0443 \u0431\u043E\u043A\u043E\u043C","pasa de lado por la grieta","passe la br\xE8che sur la tranche"],"\u043A\u043C/\u0441":["km/s","km/s","\u043A\u043C/\u0441","km/s","km/s"],"\u0421\u0435\u043A\u0442\u043E\u0440 {0} \xB7 {1}/{2}":["Sector {0} \xB7 {1}/{2}","Sektor {0} \xB7 {1}/{2}","\u0421\u0435\u043A\u0442\u043E\u0440 {0} \xB7 {1}/{2}","Sector {0} \xB7 {1}/{2}","Secteur {0} \xB7 {1}/{2}"],"\u0421\u0435\u043A\u0442\u043E\u0440 {0}":["Sector {0}","Sektor {0}","\u0421\u0435\u043A\u0442\u043E\u0440 {0}","Sector {0}","Secteur {0}"],\u041F\u043E\u0435\u0445\u0430\u043B\u0438:["Let's go","Los geht's","\u041F\u043E\u0457\u0445\u0430\u043B\u0438","\xA1Vamos!","C'est parti"],"\u043F\u0440\u043E\u043B\u0435\u0442\u0438 {0} \u043A\u043E\u043B\u0435\u0446 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0430\u0445\u0430":["fly through {0} rings without a miss","flieg ohne Fehler durch {0} Ringe","\u043F\u0440\u043E\u043B\u0435\u0442\u0438 {0} \u043A\u0456\u043B\u0435\u0446\u044C \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0430\u0445\u0443","cruza {0} anillos sin fallar","traverse {0} anneaux sans en rater"],"\u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435":["same track and ship for everyone","gleiche Strecke, gleiches Schiff f\xFCr alle","\u0442\u0440\u0430\u0441\u0430 \u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \u0443 \u0432\u0441\u0456\u0445 \u043E\u0434\u043D\u0430\u043A\u043E\u0432\u0456","misma ruta y misma nave para todos","m\xEAme parcours et m\xEAme vaisseau pour tous"],"\u041D\u0430\u0433\u0440\u0435\u0432 \u043F\u0443\u0448\u0435\u043A":["Gun heat","Waffenhitze","\u041D\u0430\u0433\u0440\u0456\u0432 \u0433\u0430\u0440\u043C\u0430\u0442","Calor de ca\xF1ones","Chaleur des canons"],"\u041F\u0443\u0448\u043A\u0438: \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432":["Guns: overheated","Waffen: \xFCberhitzt","\u0413\u0430\u0440\u043C\u0430\u0442\u0438: \u043F\u0435\u0440\u0435\u0433\u0440\u0456\u0432","Ca\xF1ones: sobrecalentados","Canons : surchauffe"],"\u041F\u0443\u0448\u043A\u0438 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u043B\u0438\u0441\u044C":["Guns overheated","Waffen \xFCberhitzt","\u0413\u0430\u0440\u043C\u0430\u0442\u0438 \u043F\u0435\u0440\u0435\u0433\u0440\u0456\u043B\u0438\u0441\u044F","Ca\xF1ones sobrecalentados","Canons en surchauffe"],\u0429\u0438\u0442:["Shield","Schild","\u0429\u0438\u0442","Escudo","Bouclier"],\u0424\u043E\u0440\u0441\u0430\u0436:["Boost","Boost","\u0424\u043E\u0440\u0441\u0430\u0436","Turbo","Turbo"],\u0422\u0440\u043E\u0439\u043D\u043E\u0439:["Triple","Dreifach","\u041F\u043E\u0442\u0440\u0456\u0439\u043D\u0438\u0439","Triple","Triple"],\u0417\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435:["Slow motion","Zeitlupe","\u0423\u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0435\u043D\u043D\u044F","C\xE1mara lenta","Ralenti"],"\u0422\u0440\u043E\u0439\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B":["Triple shot","Dreifachschuss","\u041F\u043E\u0442\u0440\u0456\u0439\u043D\u0438\u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B","Disparo triple","Triple tir"],"\u043F\u0440\u0438\u043C\u0435\u0442 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440":["absorbs one hit","f\xE4ngt einen Treffer ab","\u0432\u0438\u0442\u0440\u0438\u043C\u0430\u0454 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440","absorbe un golpe","absorbe un coup"],"\u0438 \u043F\u0443\u0448\u043A\u0438 \u043D\u0435 \u0433\u0440\u0435\u044E\u0442\u0441\u044F":["and the guns stay cool","und die Waffen bleiben k\xFChl","\u0456 \u0433\u0430\u0440\u043C\u0430\u0442\u0438 \u043D\u0435 \u0433\u0440\u0456\u044E\u0442\u044C\u0441\u044F","y los ca\xF1ones no se calientan","et les canons ne chauffent pas"],"\u0432\u0440\u0435\u043C\u044F \u0442\u0435\u0447\u0451\u0442 \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435":["time runs at half speed","die Zeit l\xE4uft halb so schnell","\u0447\u0430\u0441 \u0442\u0435\u0447\u0435 \u0432\u0434\u0432\u0456\u0447\u0456 \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0456\u0448\u0435","el tiempo va a la mitad","le temps passe deux fois moins vite"],"\u0429\u0438\u0442 \u043F\u0440\u0438\u043D\u044F\u043B \u0443\u0434\u0430\u0440":["Shield took the hit","Schild hat gehalten","\u0429\u0438\u0442 \u043F\u0440\u0438\u0439\u043D\u044F\u0432 \u0443\u0434\u0430\u0440","El escudo aguant\xF3","Le bouclier a tenu"],"\u041C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D":["Multiplier lost","Multiplikator verloren","\u041C\u043D\u043E\u0436\u043D\u0438\u043A \u0441\u043A\u0438\u043D\u0443\u0442\u043E","Multiplicador perdido","Multiplicateur perdu"],"\u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D":["multiplier lost","Multiplikator verloren","\u043C\u043D\u043E\u0436\u043D\u0438\u043A \u0441\u043A\u0438\u043D\u0443\u0442\u043E","multiplicador perdido","multiplicateur perdu"],"\u041C\u0438\u043C\u043E \u043A\u043E\u043B\u044C\u0446\u0430":["Missed the ring","Ring verfehlt","\u041F\u043E\u0432\u0437 \u043A\u0456\u043B\u044C\u0446\u0435","Anillo fallado","Anneau rat\xE9"],"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":["New record!","Neuer Rekord!","\u041D\u043E\u0432\u0438\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!","\xA1Nuevo r\xE9cord!","Nouveau record !"],"\u041E\u0431\u043E\u0433\u043D\u0430\u043B: {0}":["Overtook {0}","{0} \xFCberholt","\u041E\u0431\u0456\u0433\u043D\u0430\u0432: {0}","Superaste a {0}","{0} d\xE9pass\xE9"],"\u0431\u044B\u043B\u043E {0}":["it was {0}","vorher {0}","\u0431\u0443\u043B\u043E {0}","antes {0}","avant : {0}"],"\u0434\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 {0}":["{0} to the record","noch {0} bis zum Rekord","\u0434\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0443 {0}","{0} para el r\xE9cord","{0} avant le record"],"{0}: \u0435\u0449\u0451 {1}":["{0}: {1} to go","{0}: noch {1}","{0}: \u0449\u0435 {1}","{0}: faltan {1}","{0} : encore {1}"],"\u0442\u044B \u043B\u0438\u0434\u0435\u0440":["you're in the lead","du f\xFChrst","\u0442\u0438 \u043B\u0456\u0434\u0435\u0440","vas en cabeza","tu es en t\xEAte"],"\u0412\u043D\u0443\u0442\u0440\u0438 \u0433\u0438\u0433\u0430\u043D\u0442\u0430":["Inside the giant","Im Inneren des Giganten","\u0423\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0456 \u0433\u0456\u0433\u0430\u043D\u0442\u0430","Dentro del gigante","Dans le g\xE9ant"],"\u043E\u0431\u043B\u0435\u0442\u0430\u0439 \u0431\u0430\u043B\u043A\u0438":["dodge the beams","weich den Tr\xE4gern aus","\u043E\u0431\u043B\u0456\u0442\u0430\u0439 \u0431\u0430\u043B\u043A\u0438","esquiva las vigas","\xE9vite les poutres"],\u0423\u0449\u0435\u043B\u044C\u0435:["The gorge","Die Schlucht","\u0423\u0449\u0435\u043B\u0438\u043D\u0430","El ca\xF1\xF3n","Le d\xE9fil\xE9"],"\u0446\u0435\u043B\u044C\u0441\u044F \u0432 \u043F\u0440\u043E\u0441\u0432\u0435\u0442":["aim for the gap","ziel auf die L\xFCcke","\u0446\u0456\u043B\u044C \u0443 \u043F\u0440\u043E\u0441\u0432\u0456\u0442","apunta al hueco","vise l'ouverture"],"\u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438":["fighters have arrived","J\xE4ger tauchen auf","\u0437'\u044F\u0432\u0438\u043B\u0438\u0441\u044F \u0432\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447\u0456","llegan los cazas","les chasseurs arrivent"],"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u043B\u0435\u0442\u044F\u0442 \u043D\u0430\u043F\u0435\u0440\u0435\u0440\u0435\u0437":["meteors cross your path","Meteore kreuzen deinen Weg","\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0438 \u043B\u0435\u0442\u044F\u0442\u044C \u043D\u0430\u0432\u043F\u0435\u0440\u0435\u0439\u043C\u0438","los meteoritos cruzan tu ruta","des m\xE9t\xE9orites coupent ta route"],"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435, \u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0430\u0441\u044B":["more meteors, aces join in","mehr Meteore, Asse greifen ein","\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0456\u0432 \u0431\u0456\u043B\u044C\u0448\u0435, \u0437'\u044F\u0432\u0438\u043B\u0438\u0441\u044F \u0430\u0441\u0438","m\xE1s meteoritos, aparecen los ases","plus de m\xE9t\xE9orites, des as arrivent"],"\u043A\u043E\u043B\u044C\u0446\u0430 \u0442\u0435\u043F\u0435\u0440\u044C \u0434\u0432\u0438\u0433\u0430\u044E\u0442\u0441\u044F":["the rings are moving now","die Ringe bewegen sich jetzt","\u043A\u0456\u043B\u044C\u0446\u044F \u0442\u0435\u043F\u0435\u0440 \u0440\u0443\u0445\u0430\u044E\u0442\u044C\u0441\u044F","ahora los anillos se mueven","les anneaux bougent maintenant"],"\u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442\u0441\u044F \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u044B\u0435 \u0434\u043E\u0436\u0434\u0438":["meteor showers begin","Meteorschauer beginnen","\u043F\u043E\u0447\u0438\u043D\u0430\u044E\u0442\u044C\u0441\u044F \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u0456 \u0434\u043E\u0449\u0456","empiezan las lluvias de meteoritos","les pluies de m\xE9t\xE9orites commencent"],"\u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B \u0433\u0443\u0449\u0435, \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u0431\u044B\u0441\u0442\u0440\u0435\u0435":["denser asteroids, faster meteors","dichtere Asteroiden, schnellere Meteore","\u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0438 \u0433\u0443\u0441\u0442\u0456\u0448\u0456, \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0438 \u0448\u0432\u0438\u0434\u0448\u0456","m\xE1s asteroides, meteoritos m\xE1s r\xE1pidos","ast\xE9ro\xEFdes plus denses, m\xE9t\xE9orites plus rapides"],"\u0430\u0441\u043E\u0432 \u0432\u0441\u0451 \u0431\u043E\u043B\u044C\u0448\u0435":["more and more aces","immer mehr Asse","\u0430\u0441\u0456\u0432 \u0434\u0435\u0434\u0430\u043B\u0456 \u0431\u0456\u043B\u044C\u0448\u0435","cada vez m\xE1s ases","de plus en plus d'as"],"\u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436":["the Guardian lies ahead","der W\xE4chter wartet","\u043F\u043E\u043F\u0435\u0440\u0435\u0434\u0443 \u0421\u0442\u0440\u0430\u0436","el Guardi\xE1n te espera","le Gardien t'attend"],"\u0442\u0443\u043C\u0430\u043D \u0438 \u043C\u043E\u043B\u043D\u0438\u0438":["fog and lightning","Nebel und Blitze","\u0442\u0443\u043C\u0430\u043D \u0456 \u0431\u043B\u0438\u0441\u043A\u0430\u0432\u043A\u0438","niebla y rayos","brume et \xE9clairs"],"\u0432\u0441\u0451 \u0441\u0440\u0430\u0437\u0443 \u0438 \u0435\u0449\u0451 \u0431\u044B\u0441\u0442\u0440\u0435\u0435":["everything at once, and faster","alles auf einmal, noch schneller","\u0432\u0441\u0435 \u043E\u0434\u0440\u0430\u0437\u0443 \u0456 \u0449\u0435 \u0448\u0432\u0438\u0434\u0448\u0435","todo a la vez y m\xE1s r\xE1pido","tout \xE0 la fois, encore plus vite"],"\u041F\u043E\u043B\u0435 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u043E\u0432":["Asteroid field","Asteroidenfeld","\u041F\u043E\u043B\u0435 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0456\u0432","Campo de asteroides","Champ d'ast\xE9ro\xEFdes"],"\u041B\u0435\u0434\u044F\u043D\u043E\u0435 \u043F\u043E\u043B\u0435":["Ice field","Eisfeld","\u041A\u0440\u0438\u0436\u0430\u043D\u0435 \u043F\u043E\u043B\u0435","Campo de hielo","Champ de glace"],"\u041A\u043B\u0430\u0434\u0431\u0438\u0449\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0435\u0439":["Ship graveyard","Schiffsfriedhof","\u0426\u0432\u0438\u043D\u0442\u0430\u0440 \u043A\u043E\u0440\u0430\u0431\u043B\u0456\u0432","Cementerio de naves","Cimeti\xE8re de vaisseaux"],"\u0413\u0440\u043E\u0437\u043E\u0432\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C":["Storm nebula","Gewitternebel","\u0413\u0440\u043E\u0437\u043E\u0432\u0430 \u0442\u0443\u043C\u0430\u043D\u043D\u0456\u0441\u0442\u044C","Nebulosa de tormenta","N\xE9buleuse orageuse"],\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442:["Dreadnought","Schlachtschiff","\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442","Acorazado","Cuirass\xE9"],"\u0431\u044C\u0451\u0442 \u0437\u0430\u043B\u043F\u0430\u043C\u0438: \u043D\u0435 \u0441\u0442\u043E\u0439 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435":["fires in volleys: keep moving","feuert Salven: bleib in Bewegung","\u0431'\u0454 \u0437\u0430\u043B\u043F\u0430\u043C\u0438: \u043D\u0435 \u0441\u0442\u0456\u0439 \u043D\u0430 \u043C\u0456\u0441\u0446\u0456","dispara r\xE1fagas: no te quedes quieto","tire par salves : reste en mouvement"],\u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C:["Carrier","Tr\xE4gerschiff","\u041D\u043E\u0441\u0456\u0439","Portanaves","Porte-chasseurs"],"\u0432\u044B\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438":["launches fighters","startet J\xE4ger","\u0432\u0438\u043F\u0443\u0441\u043A\u0430\u0454 \u0432\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447\u0456","lanza cazas","lance des chasseurs"],\u0421\u0442\u0440\u0430\u0436:["Guardian","W\xE4chter","\u0421\u0442\u0440\u0430\u0436","Guardi\xE1n","Gardien"],"\u0441\u0442\u0440\u0435\u043B\u044F\u0439, \u043A\u043E\u0433\u0434\u0430 \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E":["shoot while the core is open","schie\xDF, wenn der Kern offen ist","\u0441\u0442\u0440\u0456\u043B\u044F\u0439, \u043A\u043E\u043B\u0438 \u044F\u0434\u0440\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0435","dispara cuando el n\xFAcleo est\xE9 abierto","tire quand le noyau est ouvert"],"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E":["Guardian: core open","W\xE4chter: Kern offen","\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0435","Guardi\xE1n: n\xFAcleo abierto","Gardien : noyau ouvert"],"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u043E":["Guardian: core closed","W\xE4chter: Kern geschlossen","\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0437\u0430\u043A\u0440\u0438\u0442\u0435","Guardi\xE1n: n\xFAcleo cerrado","Gardien : noyau ferm\xE9"],"\u0414\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Ship available:","Schiff verf\xFCgbar:","\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave disponible:","Vaisseau disponible :"],\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B:["Crystals","Kristalle","\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u0438","Cristales","Cristaux"],\u041A\u043E\u043B\u044C\u0446\u043E:["Ring","Ring","\u041A\u0456\u043B\u044C\u0446\u0435","Anillo","Anneau"],"\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043D\u0442\u0440":["Dead centre","Genau in die Mitte","\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043D\u0442\u0440","En pleno centro","En plein centre"],\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B:["Crystal","Kristall","\u041A\u0440\u0438\u0441\u0442\u0430\u043B","Cristal","Cristal"],"\u0421\u0431\u0438\u0442\u044B\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434":["Asteroid destroyed","Asteroid zerst\xF6rt","\u0417\u0431\u0438\u0442\u0438\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434","Asteroide destruido","Ast\xE9ro\xEFde d\xE9truit"],"\u0421\u0431\u0438\u0442\u044B\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442":["Meteor destroyed","Meteor zerst\xF6rt","\u0417\u0431\u0438\u0442\u0438\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442","Meteorito destruido","M\xE9t\xE9orite d\xE9truite"],"\u041F\u0440\u043E\u043B\u0451\u0442 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443":["Close call","Knapp vorbei","\u041F\u0440\u043E\u043B\u0456\u0442 \u0432\u043F\u0440\u0438\u0442\u0443\u043B","Por los pelos","De justesse"],"\u041F\u0440\u043E\u043B\u0451\u0442 \u0432 \u0449\u0435\u043B\u044C":["Through the gap","Durch die L\xFCcke","\u041F\u0440\u043E\u043B\u0456\u0442 \u0443 \u0449\u0456\u043B\u0438\u043D\u0443","Por el hueco","Par la br\xE8che"],"\u0422\u043E\u043D\u043D\u0435\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430":["Clean tunnel run","Tunnel ohne Treffer","\u0422\u0443\u043D\u0435\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0443","T\xFAnel sin golpes","Tunnel sans choc"],\u0418\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u044C:["Fighter","J\xE4ger","\u0412\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447","Caza","Chasseur"],\u0410\u0441:["Ace","Ass","\u0410\u0441","As","As"],"\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0439 \u0441\u0435\u043A\u0442\u043E\u0440":["Sector cleared","Sektor geschafft","\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u0438\u0439 \u0441\u0435\u043A\u0442\u043E\u0440","Sector superado","Secteur termin\xE9"],\u0411\u043E\u0441\u0441:["Boss","Boss","\u0411\u043E\u0441","Jefe","Boss"],\u0411\u0440\u043E\u043D\u0437\u0430:["Bronze","Bronze","\u0411\u0440\u043E\u043D\u0437\u0430","Bronce","Bronze"],\u0421\u0435\u0440\u0435\u0431\u0440\u043E:["Silver","Silber","\u0421\u0440\u0456\u0431\u043B\u043E","Plata","Argent"],\u0417\u043E\u043B\u043E\u0442\u043E:["Gold","Gold","\u0417\u043E\u043B\u043E\u0442\u043E","Oro","Or"],\u041F\u043B\u0430\u0442\u0438\u043D\u0430:["Platinum","Platin","\u041F\u043B\u0430\u0442\u0438\u043D\u0430","Platino","Platine"],"\u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F!":["Today's best!","Tagesbestwert!","\u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0438\u0439 \u0437\u0430 \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456!","\xA1Lo mejor de hoy!","Meilleur du jour !"],"{0}-\u0435 \u043C\u0435\u0441\u0442\u043E \u0432 \u0442\u0432\u043E\u0451\u043C \u0442\u043E\u043F\u0435":["#{0} in your top 10","Platz {0} in deinen Top 10","{0}-\u0435 \u043C\u0456\u0441\u0446\u0435 \u0443 \u0442\u0432\u043E\u0454\u043C\u0443 \u0442\u043E\u043F\u0456","Puesto {0} de tu top 10","N\xB0 {0} de ton top 10"],"\u041A\u043E\u0440\u0430\u0431\u043B\u044C \u0441\u0431\u0438\u0442":["Ship destroyed","Schiff zerst\xF6rt","\u041A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \u0437\u0431\u0438\u0442\u043E","Nave destruida","Vaisseau d\xE9truit"],"\u041B\u0443\u0447\u0448\u0435 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E \u043D\u0430 {0}.":["Better than before by {0}.","Um {0} besser als zuvor.","\u041A\u0440\u0430\u0449\u0435 \u0437\u0430 \u043C\u0438\u043D\u0443\u043B\u0435 \u043D\u0430 {0}.","Mejoraste {0}.","{0} de mieux qu'avant."],"\u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442.":["Your first result.","Dein erstes Ergebnis.","\u041F\u0435\u0440\u0448\u0438\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442.","Tu primer resultado.","Ton premier r\xE9sultat."],"\u0414\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u043B\u043E {0}.":["{0} short of the record.","Zum Rekord fehlen: {0}.","\u0414\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0443 \u043D\u0435 \u0432\u0438\u0441\u0442\u0430\u0447\u0438\u043B\u043E {0}.","Te faltaron {0} para el r\xE9cord.","Il manquait {0} pour le record."]," \u0412\u043F\u0435\u0440\u0435\u0434\u0438 {0}: {1}.":[" Ahead of you, {0}: {1}."," Vor dir, {0}: {1}."," \u041F\u043E\u043F\u0435\u0440\u0435\u0434\u0443 {0}: {1}."," Por delante, {0}: {1}."," Devant toi, {0} : {1}."],"\u041C\u0435\u0434\u0430\u043B\u044C: {0}. ":["Medal: {0}. ","Medaille: {0}. ","\u041C\u0435\u0434\u0430\u043B\u044C: {0}. ","Medalla: {0}. ","M\xE9daille : {0}. "],"\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0438 \xAB{0}\xBB: {1}.":["{1} to the {0} medal.","Noch {1} bis zur Medaille \u201E{0}\u201C.","\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0456 \xAB{0}\xBB: {1}.","Para la medalla de {0}: {1}.","M\xE9daille {0} : encore {1}."],"\u0421\u0435\u043A\u0442\u043E\u0440 {0}. \u041B\u0443\u0447\u0448\u0438\u0439 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \xD7{1}. \u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432: +{2}, \u0432\u0441\u0435\u0433\u043E {3}.":["Sector {0}. Best multiplier \xD7{1}. Crystals: +{2}, {3} in total.","Sektor {0}. Bester Multiplikator \xD7{1}. Kristalle: +{2}, insgesamt {3}.","\u0421\u0435\u043A\u0442\u043E\u0440 {0}. \u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0438\u0439 \u043C\u043D\u043E\u0436\u043D\u0438\u043A \xD7{1}. \u041A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432: +{2}, \u0443\u0441\u044C\u043E\u0433\u043E {3}.","Sector {0}. Mejor multiplicador \xD7{1}. Cristales: +{2}, total {3}.","Secteur {0}. Meilleur multiplicateur \xD7{1}. Cristaux : +{2}, total {3}."],\u041A\u043E\u0440\u0430\u0431\u043B\u044C:["Ship","Schiff","\u041A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave","Vaisseau"],\u0423\u043B\u0443\u0447\u0448\u0438\u0442\u044C:["Upgrade","Ausbau","\u041F\u043E\u043A\u0440\u0430\u0449\u0438\u0442\u0438","Mejorar","Am\xE9liorer"],\u041F\u043E\u043A\u0440\u0430\u0441\u0438\u0442\u044C:["Paint","Lack","\u0424\u0430\u0440\u0431\u0430","Pintar","Peindre"],"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Previous ship","Vorheriges Schiff","\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u0456\u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave anterior","Vaisseau pr\xE9c\xE9dent"],"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Next ship","N\xE4chstes Schiff","\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Nave siguiente","Vaisseau suivant"],"{0} \u0438\u0437 {1}":["{0} of {1}","{0} von {1}","{0} \u0437 {1}","{0} de {1}","{0} sur {1}"],"\u0441\u0435\u043A\u0442\u043E\u0440 {0} \u0438\u0437 {1}":["sector {0} of {1}","Sektor {0} von {1}","\u0441\u0435\u043A\u0442\u043E\u0440 {0} \u0437 {1}","sector {0} de {1}","secteur {0} sur {1}"],\u0423\u0440\u043E\u043D:["Damage","Schaden","\u0428\u043A\u043E\u0434\u0430","Da\xF1o","D\xE9g\xE2ts"],\u041C\u0430\u043D\u0451\u0432\u0440:["Handling","Wendigkeit","\u041C\u0430\u043D\u0435\u0432\u0440","Manejo","Maniabilit\xE9"],\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C:["Speed","Tempo","\u0428\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C","Velocidad","Vitesse"],"\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0435 \u043F\u0443\u0448\u043A\u0438":["Cool guns","K\xFChle Waffen","\u0425\u043E\u043B\u043E\u0434\u043D\u0456 \u0433\u0430\u0440\u043C\u0430\u0442\u0438","Ca\xF1ones fr\xEDos","Canons froids"],\u0412\u044B\u0431\u0440\u0430\u043D:["Selected","Ausgew\xE4hlt","\u041E\u0431\u0440\u0430\u043D\u043E","Elegida","Choisi"],\u0412\u044B\u0431\u0440\u0430\u0442\u044C:["Select","Ausw\xE4hlen","\u041E\u0431\u0440\u0430\u0442\u0438","Elegir","Choisir"],"\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 {0}":["Buy for {0}","Kaufen f\xFCr {0}","\u041A\u0443\u043F\u0438\u0442\u0438 \u0437\u0430 {0}","Comprar por {0}","Acheter pour {0}"],\u0417\u0430\u043A\u0440\u044B\u0442:["Locked","Gesperrt","\u0417\u0430\u043A\u0440\u0438\u0442\u043E","Bloqueada","Verrouill\xE9"],"\u041D\u0430\u043A\u043E\u043F\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B":["Save up crystals","Kristalle sammeln","\u041D\u0430\u0437\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438","Re\xFAne cristales","R\xE9unis les cristaux"],"\u041C\u0430\u043A\u0441.":["Max","Max.","\u041C\u0430\u043A\u0441.","M\xE1x.","Max."],"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u0443\u043F\u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C":["Buy the ship first","Kauf zuerst das Schiff","\u0421\u043F\u0435\u0440\u0448\u0443 \u043A\u0443\u043F\u0438 \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C","Primero compra la nave","Ach\xE8te d'abord le vaisseau"],"\u041A\u0443\u043F\u0438\u0442\u044C \u043A\u0440\u0430\u0441\u043A\u0443 \u0437\u0430 {0}":["Buy paint for {0}","Lack kaufen f\xFCr {0}","\u041A\u0443\u043F\u0438\u0442\u0438 \u0444\u0430\u0440\u0431\u0443 \u0437\u0430 {0}","Comprar pintura por {0}","Acheter la peinture : {0}"],"\u041D\u0443\u0436\u043D\u043E {0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432":["Costs {0} crystals","Kostet {0} Kristalle","\u041F\u043E\u0442\u0440\u0456\u0431\u043D\u043E {0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432","Cuesta {0} cristales","{0} cristaux requis"],"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 3-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430":["Reach sector 3","Erreiche Sektor 3","\u0414\u0456\u0439\u0434\u0438 \u0434\u043E 3-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430","Llega al sector 3","Atteins le secteur 3"],"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 6-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430":["Reach sector 6","Erreiche Sektor 6","\u0414\u0456\u0439\u0434\u0438 \u0434\u043E 6-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430","Llega al sector 6","Atteins le secteur 6"],"\u041F\u043E\u0431\u0435\u0434\u0438 \u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442\u0430":["Defeat the Dreadnought","Besiege das Schlachtschiff","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0438 \u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442","Derrota al Acorazado","Bats le Cuirass\xE9"],"\u041F\u043E\u0431\u0435\u0434\u0438 \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044F":["Defeat the Carrier","Besiege das Tr\xE4gerschiff","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0438 \u041D\u043E\u0441\u0456\u044F","Derrota al Portanaves","Bats le Porte-chasseurs"],"\u041F\u043E\u0431\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436\u0430":["Defeat the Guardian","Besiege den W\xE4chter","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0438 \u0421\u0442\u0440\u0430\u0436\u0430","Derrota al Guardi\xE1n","Bats le Gardien"],\u0421\u0442\u0440\u0438\u0436:["Swift","Segler","\u0421\u0442\u0440\u0438\u0436","Vencejo","Martinet"],\u0428\u0435\u0440\u0448\u0435\u043D\u044C:["Hornet","Hornisse","\u0428\u0435\u0440\u0448\u0435\u043D\u044C","Avisp\xF3n","Frelon"],\u0411\u0430\u0441\u0442\u0438\u043E\u043D:["Bastion","Bastion","\u0411\u0430\u0441\u0442\u0456\u043E\u043D","Basti\xF3n","Bastion"],\u041A\u043E\u043C\u0435\u0442\u0430:["Comet","Komet","\u041A\u043E\u043C\u0435\u0442\u0430","Cometa","Com\xE8te"],\u0424\u0430\u043D\u0442\u043E\u043C:["Phantom","Phantom","\u0424\u0430\u043D\u0442\u043E\u043C","Fantasma","Fant\xF4me"],\u0413\u0440\u043E\u043C:["Thunder","Donner","\u0413\u0440\u0456\u043C","Trueno","Tonnerre"],"\u0420\u043E\u0432\u043D\u044B\u0439 \u0432\u043E \u0432\u0441\u0451\u043C. \u0421 \u043D\u0435\u0433\u043E \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442.":["Good at everything. Everyone starts here.","In allem solide. Damit f\xE4ngt jeder an.","\u0420\u0456\u0432\u043D\u0438\u0439 \u0443 \u0432\u0441\u044C\u043E\u043C\u0443. \u0417 \u043D\u044C\u043E\u0433\u043E \u043F\u043E\u0447\u0438\u043D\u0430\u044E\u0442\u044C.","Equilibrada en todo. Con ella se empieza.","\xC9quilibr\xE9 en tout. On commence avec lui."],"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0438 \u044E\u0440\u043A\u0438\u0439, \u043D\u043E \u0449\u0438\u0442 \u0442\u043E\u043D\u043A\u0438\u0439.":["Fast and nimble, but a thin shield.","Schnell und wendig, aber d\xFCnner Schild.","\u0428\u0432\u0438\u0434\u043A\u0438\u0439 \u0456 \u0432\u0435\u0440\u0442\u043A\u0438\u0439, \u0430\u043B\u0435 \u0449\u0438\u0442 \u0442\u043E\u043D\u043A\u0438\u0439.","R\xE1pida y \xE1gil, pero con poco escudo.","Rapide et agile, mais bouclier mince."],"\u0422\u043E\u043B\u0441\u0442\u044B\u0439 \u0449\u0438\u0442 \u0438 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u0443\u0448\u043A\u0438. \u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E.":["Thick shield and heavy guns. Turns slowly.","Dicker Schild, schwere Waffen. Dreht langsam.","\u0422\u043E\u0432\u0441\u0442\u0438\u0439 \u0449\u0438\u0442 \u0456 \u0432\u0430\u0436\u043A\u0456 \u0433\u0430\u0440\u043C\u0430\u0442\u0438. \u041F\u043E\u0432\u0435\u0440\u0442\u0430\u0454 \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u043E.","Escudo grueso y ca\xF1ones pesados. Gira despacio.","Bouclier \xE9pais, canons lourds. Tourne lentement."],"\u041A\u0440\u044B\u043B\u044C\u044F \u0432\u043F\u0435\u0440\u0451\u0434, \u0434\u043E\u043B\u0433\u0438\u0439 \u0444\u043E\u0440\u0441\u0430\u0436, \u043C\u043E\u0449\u043D\u044B\u0439 \u0437\u0430\u043B\u043F.":["Forward-swept wings, long boost, strong guns.","Fl\xFCgel nach vorn, langer Boost, starke Waffen.","\u041A\u0440\u0438\u043B\u0430 \u0432\u043F\u0435\u0440\u0435\u0434, \u0434\u043E\u0432\u0433\u0438\u0439 \u0444\u043E\u0440\u0441\u0430\u0436, \u043F\u043E\u0442\u0443\u0436\u043D\u0438\u0439 \u0437\u0430\u043B\u043F.","Alas hacia delante, turbo largo, gran potencia.","Ailes vers l'avant, long turbo, tir puissant."],"\u0413\u0440\u0430\u043D\u0451\u043D\u044B\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043A\u0430: \u0441\u0430\u043C\u044B\u0439 \u044E\u0440\u043A\u0438\u0439, \u0449\u0438\u0442 \u0441\u043B\u0430\u0431\u044B\u0439.":["Faceted stealth ship: the most agile, weak shield.","Kantiger Tarnj\xE4ger: am wendigsten, schwacher Schild.","\u0413\u0440\u0430\u043D\u043E\u0432\u0430\u043D\u0438\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043A\u0430: \u043D\u0430\u0439\u0432\u0435\u0440\u0442\u043A\u0456\u0448\u0438\u0439, \u0449\u0438\u0442 \u0441\u043B\u0430\u0431\u043A\u0438\u0439.","Nave furtiva: la m\xE1s \xE1gil, escudo d\xE9bil.","Furtif \xE0 facettes : le plus agile, bouclier faible."],"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0432\u043E\u043B\u0430 \u0438 \u0447\u0435\u0442\u044B\u0440\u0435 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F. \u041B\u0435\u0442\u0430\u044E\u0449\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C.":["Four guns and four engines. A flying fortress.","Vier Rohre, vier Triebwerke. Eine fliegende Festung.","\u0427\u043E\u0442\u0438\u0440\u0438 \u0441\u0442\u0432\u043E\u043B\u0438 \u0439 \u0447\u043E\u0442\u0438\u0440\u0438 \u0434\u0432\u0438\u0433\u0443\u043D\u0438. \u041B\u0435\u0442\u044E\u0447\u0430 \u0444\u043E\u0440\u0442\u0435\u0446\u044F.","Cuatro ca\xF1ones y cuatro motores. Una fortaleza volante.","Quatre canons, quatre moteurs. Une forteresse volante."],\u0417\u0430\u043B\u043F:["Salvo","Salve","\u0417\u0430\u043B\u043F","Salva","Salve"],"8 \u0441\u043D\u0430\u0440\u044F\u0434\u043E\u0432 \u043F\u043E \u0440\u0430\u0437\u043D\u044B\u043C \u0446\u0435\u043B\u044F\u043C":["8 homing missiles at different targets","8 Lenkraketen auf verschiedene Ziele","8 \u0440\u0430\u043A\u0435\u0442 \u043F\u043E \u0440\u0456\u0437\u043D\u0438\u0445 \u0446\u0456\u043B\u044F\u0445","8 misiles a distintos blancos","8 missiles sur des cibles diff\xE9rentes"],\u0420\u044B\u0432\u043E\u043A:["Dash","Sprint","\u0420\u0438\u0432\u043E\u043A","Sprint","Ru\xE9e"],"\u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u043D\u0435\u0443\u044F\u0437\u0432\u0438\u043C\u043E\u0433\u043E \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u044F":["a second of invulnerable speed","eine Sekunde unverwundbares Tempo","\u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u043D\u0435\u0432\u0440\u0430\u0437\u043B\u0438\u0432\u043E\u0433\u043E \u043F\u0440\u0438\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044F","un segundo de velocidad invulnerable","une seconde de vitesse invuln\xE9rable"],\u0422\u0430\u0440\u0430\u043D:["Ram","Ramme","\u0422\u0430\u0440\u0430\u043D","Ariete","B\xE9lier"],"3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0441\u043D\u043E\u0441\u0438\u0442 \u0432\u0441\u0451 \u043D\u0430 \u043F\u0443\u0442\u0438":["smashes everything for 3 seconds","rammt 3 Sekunden lang alles weg","3 \u0441\u0435\u043A\u0443\u043D\u0434\u0438 \u0437\u043D\u043E\u0441\u0438\u0442\u044C \u0443\u0441\u0435 \u043D\u0430 \u0448\u043B\u044F\u0445\u0443","arrasa con todo durante 3 segundos","pulv\xE9rise tout pendant 3 secondes"],\u0418\u043C\u043F\u0443\u043B\u044C\u0441:["Pulse","Impuls","\u0406\u043C\u043F\u0443\u043B\u044C\u0441","Pulso","Onde"],"\u0432\u043E\u043B\u043D\u0430 \u0441\u043C\u0435\u0442\u0430\u0435\u0442 \u043A\u0430\u043C\u043D\u0438 \u0438 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u044B":["a wave wipes out rocks and shots","eine Welle fegt Steine und Sch\xFCsse weg","\u0445\u0432\u0438\u043B\u044F \u0437\u043C\u0456\u0442\u0430\u0454 \u043A\u0430\u043C\u0456\u043D\u043D\u044F \u0439 \u043F\u043E\u0441\u0442\u0440\u0456\u043B\u0438","una onda barre rocas y disparos","une onde balaie roches et tirs"],\u0424\u0430\u0437\u0430:["Phase","Phase","\u0424\u0430\u0437\u0430","Fase","Phase"],"3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448\u044C \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0441\u0451":["pass through everything for 3 seconds","3 Sekunden durch alles hindurch","3 \u0441\u0435\u043A\u0443\u043D\u0434\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448 \u043A\u0440\u0456\u0437\u044C \u0443\u0441\u0435","atraviesas todo durante 3 segundos","traverse tout pendant 3 secondes"],\u0423\u0440\u0430\u0433\u0430\u043D:["Storm","Orkan","\u0423\u0440\u0430\u0433\u0430\u043D","Hurac\xE1n","Ouragan"],"5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0440\u0435\u043B\u044C\u0431\u044B \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430":["5 seconds of fire without heat","5 Sekunden Feuer ohne \xDCberhitzen","5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0440\u0456\u043B\u044C\u0431\u0438 \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0456\u0432\u0443","5 segundos de fuego sin calentarse","5 secondes de tir sans surchauffe"],\u0417\u0430\u0432\u043E\u0434\u0441\u043A\u0430\u044F:["Factory","Werkslack","\u0417\u0430\u0432\u043E\u0434\u0441\u044C\u043A\u0430","De f\xE1brica","D'usine"],\u0421\u043D\u0435\u0433:["Snow","Schnee","\u0421\u043D\u0456\u0433","Nieve","Neige"],\u041D\u043E\u0447\u044C:["Night","Nacht","\u041D\u0456\u0447","Noche","Nuit"],\u041F\u0443\u0441\u0442\u044B\u043D\u044F:["Desert","W\xFCste","\u041F\u0443\u0441\u0442\u0435\u043B\u044F","Desierto","D\xE9sert"],\u0425\u0430\u043A\u0438:["Khaki","Khaki","\u0425\u0430\u043A\u0456","Caqui","Kaki"],\u041A\u0440\u043E\u0432\u044C:["Crimson","Blutrot","\u041A\u0440\u043E\u0432","Carmes\xED","\xC9carlate"],\u041B\u0430\u0437\u0443\u0440\u044C:["Azure","Azur","\u0411\u043B\u0430\u043A\u0438\u0442\u044C","Azur","Azur"],\u041F\u0443\u0448\u043A\u0438:["Guns","Waffen","\u0413\u0430\u0440\u043C\u0430\u0442\u0438","Ca\xF1ones","Canons"],\u041E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435:["Cooling","K\xFChlung","\u041E\u0445\u043E\u043B\u043E\u0434\u0436\u0435\u043D\u043D\u044F","Refrigeraci\xF3n","Refroidissement"],\u041C\u0430\u0433\u043D\u0438\u0442:["Magnet","Magnet","\u041C\u0430\u0433\u043D\u0456\u0442","Im\xE1n","Aimant"],"+15 \u043A \u0437\u0430\u043F\u0430\u0441\u0443":["+15 capacity","+15 Kapazit\xE4t","+15 \u0434\u043E \u0437\u0430\u043F\u0430\u0441\u0443","+15 de capacidad","+15 de capacit\xE9"],"+20% \u0443\u0440\u043E\u043D\u0430":["+20% damage","+20 % Schaden","+20% \u0448\u043A\u043E\u0434\u0438","+20 % de da\xF1o","+20 % de d\xE9g\xE2ts"],"\u043F\u0443\u0448\u043A\u0438 \u0433\u0440\u0435\u044E\u0442\u0441\u044F \u043D\u0430 8% \u043C\u0435\u043D\u044C\u0448\u0435":["guns heat up 8% less","Waffen erhitzen 8 % weniger","\u0433\u0430\u0440\u043C\u0430\u0442\u0438 \u0433\u0440\u0456\u044E\u0442\u044C\u0441\u044F \u043D\u0430 8% \u043C\u0435\u043D\u0448\u0435","los ca\xF1ones se calientan un 8 % menos","les canons chauffent 8 % de moins"],"\u0431\u0430\u043A \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430 15%":["tank is 15% bigger","Tank 15 % gr\xF6\xDFer","\u0431\u0430\u043A \u0431\u0456\u043B\u044C\u0448\u0438\u0439 \u043D\u0430 15%","dep\xF3sito un 15 % mayor","r\xE9servoir 15 % plus grand"],"\u0434\u0430\u043B\u044C\u0448\u0435 \u0442\u044F\u043D\u0435\u0442 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B":["pulls crystals from farther","zieht Kristalle weiter an","\u0434\u0430\u043B\u0456 \u0442\u044F\u0433\u043D\u0435 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438","atrae cristales desde m\xE1s lejos","attire les cristaux de plus loin"],\u041C\u0438\u0441\u0441\u0438\u0438:["Missions","Missionen","\u041C\u0456\u0441\u0456\u0457","Misiones","Missions"],"\u0441\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u043F\u043E\u043B\u0451\u0442\u0430":["from the next flight","ab dem n\xE4chsten Flug","\u0437 \u043D\u0430\u0441\u0442\u0443\u043F\u043D\u043E\u0433\u043E \u043F\u043E\u043B\u044C\u043E\u0442\u0443","desde el pr\xF3ximo vuelo","d\xE8s le prochain vol"],"\u0434\u043E 300 \u2666":["up to 300 \u2666","bis zu 300 \u2666","\u0434\u043E 300 \u2666","hasta 300 \u2666","jusqu'\xE0 300 \u2666"],"+{0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432":["+{0} crystals","+{0} Kristalle","+{0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0456\u0432","+{0} cristales","+{0} cristaux"],"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F: \u043C\u0435\u0441\u0442\u043E {0}":["Daily run: place {0}","Tagesflug: Platz {0}","\u0417\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0434\u043D\u044F: \u043C\u0456\u0441\u0446\u0435 {0}","Reto del d\xEDa: puesto {0}","D\xE9fi du jour : place {0}"],"\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B \u0437\u0430 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F \u043F\u043E\u043B\u0443\u0447\u0430\u0442 6 \u043B\u0443\u0447\u0448\u0438\u0445 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443: 300, 250, 200, 150, 100 \u0438 50.":["At midnight UTC the top 6 of the daily run get crystals: 300, 250, 200, 150, 100 and 50.","Um Mitternacht UTC bekommen die besten 6 im Tagesflug Kristalle: 300, 250, 200, 150, 100 und 50.","\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u0438 \u0437\u0430 \u0437\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0434\u043D\u044F \u043E\u0442\u0440\u0438\u043C\u0430\u044E\u0442\u044C 6 \u043D\u0430\u0439\u043A\u0440\u0430\u0449\u0438\u0445 \u043E\u043F\u0456\u0432\u043D\u043E\u0447\u0456 \u0437\u0430 \u0413\u0440\u0438\u043D\u0432\u0456\u0447\u0435\u043C: 300, 250, 200, 150, 100 \u0456 50.","A medianoche UTC, los 6 mejores del reto reciben cristales: 300, 250, 200, 150, 100 y 50.","\xC0 minuit UTC, les 6 meilleurs du d\xE9fi re\xE7oivent des cristaux : 300, 250, 200, 150, 100 et 50."],"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0438":["Music volume","Musiklautst\xE4rke","\u0413\u0443\u0447\u043D\u0456\u0441\u0442\u044C \u043C\u0443\u0437\u0438\u043A\u0438","Volumen de la m\xFAsica","Volume de la musique"],"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u0437\u0432\u0443\u043A\u043E\u0432":["Sound volume","Effektlautst\xE4rke","\u0413\u0443\u0447\u043D\u0456\u0441\u0442\u044C \u0437\u0432\u0443\u043A\u0456\u0432","Volumen de los efectos","Volume des sons"],"\u041D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D":["Full screen","Vollbild","\u041D\u0430 \u0432\u0435\u0441\u044C \u0435\u043A\u0440\u0430\u043D","Pantalla completa","Plein \xE9cran"],"\u042D\u0442\u043E \u0438\u043C\u044F \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442\u043E. \u041F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0434\u0440\u0443\u0433\u043E\u0435.":["This name is taken. Choose another one.","Dieser Name ist vergeben. W\xE4hl einen anderen.","\u0426\u0435 \u0456\u043C'\u044F \u0432\u0436\u0435 \u0437\u0430\u0439\u043D\u044F\u0442\u0435. \u041F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0456\u043D\u0448\u0435.","Ese nombre ya est\xE1 en uso. Elige otro.","Ce nom est d\xE9j\xE0 pris. Choisis-en un autre."],"\u0412\u0432\u0435\u0434\u0438 \u0438\u043C\u044F":["Enter a name","Gib einen Namen ein","\u0412\u0432\u0435\u0434\u0438 \u0456\u043C'\u044F","Escribe un nombre","Entre un nom"],"\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u044E \u0438\u043C\u044F\u2026":["Checking the name\u2026","Name wird gepr\xFCft\u2026","\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u044F\u044E \u0456\u043C'\u044F\u2026","Comprobando el nombre\u2026","V\xE9rification du nom\u2026"],"\u041F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0438\u043C\u044F":["Choose your name","W\xE4hl deinen Namen","\u041F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0456\u043C'\u044F","Elige tu nombre","Choisis ton nom"],\u0418\u043C\u044F:["Name","Name","\u0406\u043C'\u044F","Nombre","Nom"],\u041F\u0438\u043B\u043E\u0442:["Pilot","Pilot","\u041F\u0456\u043B\u043E\u0442","Piloto","Pilote"],"\u041E\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u0432 \u0442\u0430\u0431\u043B\u0438\u0446\u0435 \u0440\u0435\u043A\u043E\u0440\u0434\u043E\u0432. \u041F\u043E\u043C\u0435\u043D\u044F\u0442\u044C \u0435\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0440\u0430\u0437 \u0432 \u0441\u0443\u0442\u043A\u0438.":["It appears on the leaderboard. You can change it in Settings once a day.","Er steht in der Rangliste. In den Einstellungen kannst du ihn einmal am Tag \xE4ndern.","\u0412\u043E\u043D\u043E \u0431\u0443\u0434\u0435 \u0432 \u0442\u0430\u0431\u043B\u0438\u0446\u0456 \u0440\u0435\u043A\u043E\u0440\u0434\u0456\u0432. \u0417\u043C\u0456\u043D\u0438\u0442\u0438 \u0439\u043E\u0433\u043E \u043C\u043E\u0436\u043D\u0430 \u0432 \u043D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F\u0445 \u0440\u0430\u0437 \u043D\u0430 \u0434\u043E\u0431\u0443.","Aparecer\xE1 en la clasificaci\xF3n. Puedes cambiarlo en Ajustes una vez al d\xEDa.","Il appara\xEEtra au classement. Tu peux le changer dans les r\xE9glages une fois par jour."],"\u0418\u043C\u044F \u0432\u0438\u0434\u044F\u0442 \u0432\u0441\u0435 \u0438\u0433\u0440\u043E\u043A\u0438. \u041C\u0435\u043D\u044F\u0442\u044C \u0435\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0437 \u0432 \u0441\u0443\u0442\u043A\u0438.":["All players see this name. You can change it once a day.","Alle Spieler sehen diesen Namen. Du kannst ihn einmal am Tag \xE4ndern.","\u0406\u043C'\u044F \u0431\u0430\u0447\u0430\u0442\u044C \u0443\u0441\u0456 \u0433\u0440\u0430\u0432\u0446\u0456. \u0417\u043C\u0456\u043D\u044E\u0432\u0430\u0442\u0438 \u0439\u043E\u0433\u043E \u043C\u043E\u0436\u043D\u0430 \u0440\u0430\u0437 \u043D\u0430 \u0434\u043E\u0431\u0443.","Todos los jugadores ven este nombre. Puedes cambiarlo una vez al d\xEDa.","Tous les joueurs voient ce nom. Tu peux le changer une fois par jour."],"\u0421\u043D\u043E\u0432\u0430 \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043C\u044F \u043C\u043E\u0436\u043D\u043E \u0447\u0435\u0440\u0435\u0437 {0}":["You can change your name again in {0}","Neuer Name m\xF6glich in {0}","\u0417\u043D\u043E\u0432\u0443 \u0437\u043C\u0456\u043D\u0438\u0442\u0438 \u0456\u043C'\u044F \u043C\u043E\u0436\u043D\u0430 \u0447\u0435\u0440\u0435\u0437 {0}","Podr\xE1s cambiar el nombre en {0}","Tu pourras changer de nom dans {0}"],"\u041C\u043E\u0438 \u043F\u043E\u043B\u0451\u0442\u044B":["My flights","Meine Fl\xFCge","\u041C\u043E\u0457 \u043F\u043E\u043B\u044C\u043E\u0442\u0438","Mis vuelos","Mes vols"],\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C:["Save","Speichern","\u0417\u0431\u0435\u0440\u0435\u0433\u0442\u0438","Guardar","Enregistrer"],"\u041C\u0435\u0441\u0442\u043E \u0441\u0440\u0435\u0434\u0438 \u0432\u0441\u0435\u0445 \u0438\u0433\u0440\u043E\u043A\u043E\u0432: {0}":["Your place among all players: {0}","Dein Platz unter allen Spielern: {0}","\u041C\u0456\u0441\u0446\u0435 \u0441\u0435\u0440\u0435\u0434 \u0443\u0441\u0456\u0445 \u0433\u0440\u0430\u0432\u0446\u0456\u0432: {0}","Tu puesto entre todos los jugadores: {0}","Ta place parmi tous les joueurs : {0}"],"\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u0437\u0436\u0435.":["No connection. Your result will be sent later.","Keine Verbindung. Dein Ergebnis wird sp\xE4ter gesendet.","\u041D\u0435\u043C\u0430\u0454 \u0437\u0432'\u044F\u0437\u043A\u0443. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043D\u0430\u0434\u0456\u0448\u043B\u0435\u0442\u044C\u0441\u044F \u043F\u0456\u0437\u043D\u0456\u0448\u0435.","Sin conexi\xF3n. Tu resultado se enviar\xE1 m\xE1s tarde.","Pas de connexion. Ton r\xE9sultat sera envoy\xE9 plus tard."],"\u041E\u0431\u044B\u0447\u043D\u0430\u044F \u0438\u0433\u0440\u0430":["Free flight","Freier Flug","\u0417\u0432\u0438\u0447\u0430\u0439\u043D\u0430 \u0433\u0440\u0430","Vuelo libre","Vol libre"],"\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043E\u0434\u0438\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C \xAB\u0421\u0442\u0440\u0438\u0436\xBB \u0431\u0435\u0437 \u043F\u0440\u043E\u043A\u0430\u0447\u043A\u0438. \u041D\u043E\u0432\u0430\u044F \u0431\u0443\u0434\u0435\u0442 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443.":["Today everyone flies the same track in a stock Swift. A new one comes at midnight UTC.","Heute fliegen alle dieselbe Strecke im Segler ohne Ausbau. Um Mitternacht UTC kommt eine neue.","\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456 \u0432 \u0443\u0441\u0456\u0445 \u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0441\u0430 \u0439 \u043E\u0434\u0438\u043D \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C \xAB\u0421\u0442\u0440\u0438\u0436\xBB \u0431\u0435\u0437 \u043F\u0440\u043E\u043A\u0430\u0447\u0443\u0432\u0430\u043D\u043D\u044F. \u041D\u043E\u0432\u0430 \u0431\u0443\u0434\u0435 \u043E\u043F\u0456\u0432\u043D\u043E\u0447\u0456 \u0437\u0430 \u0413\u0440\u0438\u043D\u0432\u0456\u0447\u0435\u043C.","Hoy todos vuelan la misma ruta con un Vencejo sin mejoras. Habr\xE1 otra a medianoche UTC.","Aujourd'hui, m\xEAme parcours pour tous avec un Martinet de s\xE9rie. Le prochain arrive \xE0 minuit UTC."],"\u0441\u0435\u043A\u0442\u043E\u0440 {0}, {1}":["sector {0}, {1}","Sektor {0}, {1}","\u0441\u0435\u043A\u0442\u043E\u0440 {0}, {1}","sector {0}, {1}","secteur {0}, {1}"],"\u0441\u0435\u043A\u0442\u043E\u0440 {0}":["sector {0}","Sektor {0}","\u0441\u0435\u043A\u0442\u043E\u0440 {0}","sector {0}","secteur {0}"],"\u043F\u043E\u043F\u044B\u0442\u043E\u043A: {0}":["attempts: {0}","Versuche: {0}","\u0441\u043F\u0440\u043E\u0431: {0}","intentos: {0}","essais : {0}"],"\u0438\u0437 \u043F\u0440\u043E\u0448\u043B\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438":["from an older version","aus alter Version","\u0437 \u043C\u0438\u043D\u0443\u043B\u043E\u0457 \u0432\u0435\u0440\u0441\u0456\u0457","de una versi\xF3n anterior","d'une ancienne version"],"\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E. \u0421\u043B\u0435\u0442\u0430\u0439 \u0445\u043E\u0442\u044F \u0431\u044B \u0440\u0430\u0437.":["Nothing here yet. Fly at least once.","Noch leer. Flieg erst mal eine Runde.","\u041F\u043E\u043A\u0438 \u043F\u043E\u0440\u043E\u0436\u043D\u044C\u043E. \u0417\u043B\u0456\u0442\u0430\u0439 \u0445\u043E\u0447\u0430 \u0431 \u0440\u0430\u0437.","A\xFAn no hay nada. Vuela al menos una vez.","Encore vide. Fais au moins un vol."],"\u0412\u0441\u0435 \u0438\u0433\u0440\u043E\u043A\u0438":["All players","Alle Spieler","\u0423\u0441\u0456 \u0433\u0440\u0430\u0432\u0446\u0456","Todos los jugadores","Tous les joueurs"],"\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u2026":["Loading\u2026","L\xE4dt\u2026","\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0443\u044E\u2026","Cargando\u2026","Chargement\u2026"],"\u041F\u043E\u043A\u0430 \u043D\u0438\u043A\u043E\u0433\u043E. \u0411\u0443\u0434\u044C \u043F\u0435\u0440\u0432\u044B\u043C.":["Nobody yet. Be the first.","Noch niemand. Sei der Erste.","\u041F\u043E\u043A\u0438 \u043D\u0456\u043A\u043E\u0433\u043E. \u0411\u0443\u0434\u044C \u043F\u0435\u0440\u0448\u0438\u043C.","A\xFAn nadie. S\xE9 el primero.","Personne encore. Sois le premier."],"\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C.":["No connection to the server.","Keine Verbindung zum Server.","\u041D\u0435\u043C\u0430\u0454 \u0437\u0432'\u044F\u0437\u043A\u0443 \u0456\u0437 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C.","Sin conexi\xF3n con el servidor.","Pas de connexion au serveur."],"\u0417\u0430 \u0447\u0442\u043E \u0434\u0430\u044E\u0442 \u043E\u0447\u043A\u0438":["How you score","Wof\xFCr es Punkte gibt","\u0417\u0430 \u0449\u043E \u0434\u0430\u044E\u0442\u044C \u043E\u0447\u043A\u0438","C\xF3mo se punt\xFAa","Comment marquer des points"],"\u041A\u0430\u0436\u0434\u044B\u0435 4 \u0443\u0434\u0430\u0447\u043D\u044B\u0445 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043F\u043E\u0434\u0440\u044F\u0434 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E\u0442 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C, \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \xD78. \u041E\u043D \u0443\u043C\u043D\u043E\u0436\u0430\u0435\u0442 \u0432\u0441\u0451. \u0423\u0434\u0430\u0440 \u0438\u043B\u0438 \u043F\u0440\u043E\u043C\u0430\u0445 \u043C\u0438\u043C\u043E \u043A\u043E\u043B\u044C\u0446\u0430 \u0441\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u0435\u0433\u043E \u0434\u043E \xD71.":["Every 4 good moves in a row raise the multiplier, up to \xD78. It multiplies everything. A hit or a missed ring drops it back to \xD71.","Je 4 gelungene Aktionen in Folge erh\xF6hen den Multiplikator, maximal \xD78. Er gilt f\xFCr alles. Ein Treffer oder ein verfehlter Ring setzt ihn auf \xD71.","\u041A\u043E\u0436\u043D\u0456 4 \u0432\u0434\u0430\u043B\u0456 \u0434\u0456\u0457 \u043F\u043E\u0441\u043F\u0456\u043B\u044C \u043F\u0456\u0434\u043D\u0456\u043C\u0430\u044E\u0442\u044C \u043C\u043D\u043E\u0436\u043D\u0438\u043A, \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \xD78. \u0412\u0456\u043D \u043C\u043D\u043E\u0436\u0438\u0442\u044C \u0443\u0441\u0435. \u0423\u0434\u0430\u0440 \u0430\u0431\u043E \u043F\u0440\u043E\u043C\u0430\u0445 \u043F\u043E\u0432\u0437 \u043A\u0456\u043B\u044C\u0446\u0435 \u0441\u043A\u0438\u0434\u0430\u0454 \u0439\u043E\u0433\u043E \u0434\u043E \xD71.","Cada 4 aciertos seguidos suben el multiplicador, hasta \xD78. Lo multiplica todo. Un golpe o un anillo fallado lo deja en \xD71.","Toutes les 4 r\xE9ussites d'affil\xE9e, le multiplicateur monte, jusqu'\xE0 \xD78. Il s'applique \xE0 tout. Un choc ou un anneau rat\xE9 le ram\xE8ne \xE0 \xD71."],\u041C\u0435\u0434\u0430\u043B\u0438:["Medals","Medaillen","\u041C\u0435\u0434\u0430\u043B\u0456","Medallas","M\xE9dailles"],"\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 {0} \u2666":["{0} \u2666 short","Es fehlen {0} \u2666","\u0411\u0440\u0430\u043A\u0443\u0454 {0} \u2666","Faltan {0} \u2666","Il manque {0} \u2666"],"\u0418\u0433\u0440\u0430 \u043D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D":["Play in full screen","Spiel im Vollbild","\u0413\u0440\u0430 \u043D\u0430 \u0432\u0435\u0441\u044C \u0435\u043A\u0440\u0430\u043D","Juego a pantalla completa","Jouer en plein \xE9cran"],"\u0410\u0439\u0444\u043E\u043D \u043D\u0435 \u0440\u0430\u0437\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u0438\u0433\u0440\u044B \u043F\u0440\u044F\u043C\u043E \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0435\u0451 \u0438\u043A\u043E\u043D\u043A\u043E\u0439, \u0438 \u0440\u0430\u043C\u043E\u043A \u043D\u0435 \u0431\u0443\u0434\u0435\u0442:":["iPhone can't show browser games in full screen. Add the game as an icon and the bars are gone:","Das iPhone zeigt Browserspiele nicht im Vollbild. Leg das Spiel als Symbol ab, dann sind die Leisten weg:","\u0410\u0439\u0444\u043E\u043D \u043D\u0435 \u0440\u043E\u0437\u0433\u043E\u0440\u0442\u0430\u0454 \u0456\u0433\u0440\u0438 \u043F\u0440\u044F\u043C\u043E \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0456. \u041F\u043E\u0441\u0442\u0430\u0432 \u0457\u0457 \u0456\u043A\u043E\u043D\u043A\u043E\u044E, \u0456 \u0440\u0430\u043C\u043E\u043A \u043D\u0435 \u0431\u0443\u0434\u0435:","El iPhone no muestra juegos del navegador a pantalla completa. A\xF1ade el juego como icono y las barras desaparecen:","L'iPhone n'affiche pas les jeux du navigateur en plein \xE9cran. Ajoute le jeu comme ic\xF4ne et les barres disparaissent :"],"\u041E\u0442\u043A\u0440\u043E\u0439 \u044D\u0442\u0443 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0432 Safari":["Open this page in Safari","\xD6ffne diese Seite in Safari","\u0412\u0456\u0434\u043A\u0440\u0438\u0439 \u0446\u044E \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443 \u0432 Safari","Abre esta p\xE1gina en Safari","Ouvre cette page dans Safari"],"\u041D\u0430\u0436\u043C\u0438 \xAB\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F\xBB (\u043A\u0432\u0430\u0434\u0440\u0430\u0442 \u0441\u043E \u0441\u0442\u0440\u0435\u043B\u043A\u043E\u0439 \u0432\u0432\u0435\u0440\u0445). \u0415\u0441\u043B\u0438 \u0435\u0433\u043E \u043D\u0435 \u0432\u0438\u0434\u043D\u043E, \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430\u0436\u043C\u0438 \u0442\u0440\u0438 \u0442\u043E\u0447\u043A\u0438":["Tap Share (the square with an up arrow). If you don't see it, tap the three dots first","Tippe auf \u201ETeilen\u201C (Quadrat mit Pfeil nach oben). Wenn du es nicht siehst, tippe erst auf die drei Punkte","\u041D\u0430\u0442\u0438\u0441\u043D\u0438 \xAB\u041F\u043E\u0434\u0456\u043B\u0438\u0442\u0438\u0441\u044F\xBB (\u043A\u0432\u0430\u0434\u0440\u0430\u0442 \u0437\u0456 \u0441\u0442\u0440\u0456\u043B\u043A\u043E\u044E \u0432\u0433\u043E\u0440\u0443). \u042F\u043A\u0449\u043E \u0439\u043E\u0433\u043E \u043D\u0435 \u0432\u0438\u0434\u043D\u043E, \u0441\u043F\u0435\u0440\u0448\u0443 \u043D\u0430\u0442\u0438\u0441\u043D\u0438 \u0442\u0440\u0438 \u043A\u0440\u0430\u043F\u043A\u0438","Toca Compartir (el cuadrado con la flecha hacia arriba). Si no lo ves, toca antes los tres puntos","Touche Partager (le carr\xE9 avec une fl\xE8che vers le haut). Si tu ne le vois pas, touche d\u2019abord les trois points"],"\u0412\u044B\u0431\u0435\u0440\u0438 \xAB\u041D\u0430 \u044D\u043A\u0440\u0430\u043D \u0414\u043E\u043C\u043E\u0439\xBB, \u043F\u043E\u0442\u043E\u043C \xAB\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C\xBB":["Choose Add to Home Screen, then Add","W\xE4hle \u201EZum Home-Bildschirm\u201C, dann \u201EHinzuf\xFCgen\u201C","\u0412\u0438\u0431\u0435\u0440\u0438 \xAB\u041D\u0430 \u043F\u043E\u0447\u0430\u0442\u043A\u043E\u0432\u0438\u0439 \u0435\u043A\u0440\u0430\u043D\xBB, \u043F\u043E\u0442\u0456\u043C \xAB\u0414\u043E\u0434\u0430\u0442\u0438\xBB","Elige A\xF1adir a pantalla de inicio y luego A\xF1adir","Choisis Sur l'\xE9cran d'accueil, puis Ajouter"],"\u0417\u0430\u043F\u0443\u0441\u043A\u0430\u0439 \u0438\u0433\u0440\u0443 \u0441 \u043D\u043E\u0432\u043E\u0439 \u0438\u043A\u043E\u043D\u043A\u0438":["Start the game from the new icon","Starte das Spiel \xFCber das neue Symbol","\u0417\u0430\u043F\u0443\u0441\u043A\u0430\u0439 \u0433\u0440\u0443 \u0437 \u043D\u043E\u0432\u043E\u0457 \u0456\u043A\u043E\u043D\u043A\u0438","Abre el juego desde el icono nuevo","Lance le jeu depuis la nouvelle ic\xF4ne"],\u041F\u043E\u043D\u044F\u0442\u043D\u043E:["Got it","Alles klar","\u0417\u0440\u043E\u0437\u0443\u043C\u0456\u043B\u043E","Entendido","Compris"],"\u0420\u0443\u043B\u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u0451\u043C":["Steer the ship","Steuere das Schiff","\u041A\u0435\u0440\u0443\u0439 \u043A\u043E\u0440\u0430\u0431\u043B\u0435\u043C","Pilota la nave","Pilote le vaisseau"],"\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0440\u0443\u043B\u0438\u0442\u044C":["Drag your finger to steer","Zieh mit dem Finger, um zu steuern","\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u0435\u043A\u0440\u0430\u043D\u0443, \u0449\u043E\u0431 \u043A\u0435\u0440\u0443\u0432\u0430\u0442\u0438","Arrastra el dedo para pilotar","Glisse le doigt pour piloter"],"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u043E":["Fly through the ring","Flieg durch den Ring","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u043A\u0440\u0456\u0437\u044C \u043A\u0456\u043B\u044C\u0446\u0435","Atraviesa el anillo","Passe dans l'anneau"],"\u041B\u0435\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u043C\u044B\u0448\u0438":["Left mouse button","Linke Maustaste","\u041B\u0456\u0432\u0430 \u043A\u043D\u043E\u043F\u043A\u0430 \u043C\u0438\u0448\u0456","Bot\xF3n izquierdo","Clic gauche"],"\u041F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u043C\u044B\u0448\u0438":["Right mouse button","Rechte Maustaste","\u041F\u0440\u0430\u0432\u0430 \u043A\u043D\u043E\u043F\u043A\u0430 \u043C\u0438\u0448\u0456","Bot\xF3n derecho","Clic droit"],"\u0421\u0442\u0440\u0435\u043B\u044F\u0439 \u043F\u043E \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u0430\u043C \u0438 \u0432\u0440\u0430\u0433\u0430\u043C":["Shoot asteroids and enemies","Schie\xDF auf Asteroiden und Gegner","\u0421\u0442\u0440\u0456\u043B\u044F\u0439 \u043F\u043E \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0430\u0445 \u0456 \u0432\u043E\u0440\u043E\u0433\u0430\u0445","Dispara a asteroides y enemigos","Tire sur les ast\xE9ro\xEFdes et les ennemis"],"\u0412\u043A\u043B\u044E\u0447\u0438 \u0444\u043E\u0440\u0441\u0430\u0436":["Hit the boost","Z\xFCnde den Boost","\u0423\u0432\u0456\u043C\u043A\u043D\u0438 \u0444\u043E\u0440\u0441\u0430\u0436","Activa el turbo","Active le turbo"],"\u041F\u0440\u0438\u043C\u0435\u043D\u0438 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C \u043A\u043E\u0440\u0430\u0431\u043B\u044F":["Use your ship's special","Nutze die Spezialf\xE4higkeit","\u0417\u0430\u0441\u0442\u043E\u0441\u0443\u0439 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0439\u043E\u043C \u043A\u043E\u0440\u0430\u0431\u043B\u044F","Usa el especial de la nave","Utilise la capacit\xE9 sp\xE9ciale"],"\u041B\u0435\u0442\u0438 \u0431\u043E\u043A\u043E\u043C: \u0442\u0430\u043A \u043F\u0440\u043E\u043B\u0435\u0437\u0435\u0448\u044C \u0432 \u0443\u0437\u043A\u0443\u044E \u0449\u0435\u043B\u044C":["Fly sideways to fit through narrow gaps","Flieg seitlich: so passt du durch enge Spalten","\u041B\u0435\u0442\u0438 \u0431\u043E\u043A\u043E\u043C: \u0442\u0430\u043A \u043F\u0440\u043E\u043B\u0456\u0437\u0435\u0448 \u0443 \u0432\u0443\u0437\u044C\u043A\u0443 \u0449\u0456\u043B\u0438\u043D\u0443","Vuela de lado para pasar por huecos estrechos","Vole de c\xF4t\xE9 pour passer dans les fentes \xE9troites"],"\u0422\u044B \u0432\u0441\u0451 \u0443\u043C\u0435\u0435\u0448\u044C. \u0423\u0434\u0430\u0447\u0438!":["You've got it. Good luck!","Du kannst alles. Viel Gl\xFCck!","\u0422\u0438 \u0432\u0441\u0435 \u0432\u043C\u0456\u0454\u0448. \u0423\u0441\u043F\u0456\u0445\u0443!","Ya lo dominas. \xA1Suerte!","Tu sais tout faire. Bonne chance !"],\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430:["Support","Support","\u041F\u0456\u0434\u0442\u0440\u0438\u043C\u043A\u0430","Soporte","Assistance"],"\u0412\u043E\u043F\u0440\u043E\u0441, \u043E\u0448\u0438\u0431\u043A\u0430 \u0438\u043B\u0438 \u043D\u0443\u0436\u043D\u043E \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0438\u043C\u044F \u0438 \u0440\u0435\u043A\u043E\u0440\u0434\u044B? \u041D\u0430\u043F\u0438\u0448\u0438, \u043E\u0442\u0432\u0435\u0447\u0443.":["A question, a bug, or want your name and records deleted? Write to me.","Frage, Fehler oder Name und Rekorde l\xF6schen? Schreib mir.","\u041F\u0438\u0442\u0430\u043D\u043D\u044F, \u043F\u043E\u043C\u0438\u043B\u043A\u0430 \u0430\u0431\u043E \u0442\u0440\u0435\u0431\u0430 \u0432\u0438\u0434\u0430\u043B\u0438\u0442\u0438 \u0456\u043C'\u044F \u0439 \u0440\u0435\u043A\u043E\u0440\u0434\u0438? \u041D\u0430\u043F\u0438\u0448\u0438, \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u043C.","\xBFUna duda, un error o quieres borrar tu nombre y r\xE9cords? Escr\xEDbeme.","Une question, un bug, ou supprimer ton nom et tes records ? \xC9cris-moi."],"\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0432 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443":["Contact support","Support schreiben","\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u0438 \u0432 \u043F\u0456\u0434\u0442\u0440\u0438\u043C\u043A\u0443","Escribir a soporte","Contacter l'assistance"],\u042F\u0437\u044B\u043A:["Language","Sprache","\u041C\u043E\u0432\u0430","Idioma","Langue"],\u0413\u0440\u0430\u0444\u0438\u043A\u0430:["Graphics","Grafik","\u0413\u0440\u0430\u0444\u0456\u043A\u0430","Gr\xE1ficos","Graphismes"],"\u0410\u0432\u0442\u043E\u043E\u0433\u043E\u043D\u044C \u043F\u043E \u0446\u0435\u043B\u0438":["Auto-fire on target","Autofeuer aufs Ziel","\u0410\u0432\u0442\u043E\u0432\u043E\u0433\u043E\u043D\u044C \u043F\u043E \u0446\u0456\u043B\u0456","Disparo autom\xE1tico","Tir automatique"],"\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u0432\u0432\u0435\u0440\u0445/\u0432\u043D\u0438\u0437":["Invert up/down","Hoch/runter umkehren","\u0406\u043D\u0432\u0435\u0440\u0441\u0456\u044F \u0432\u0433\u043E\u0440\u0443/\u0432\u043D\u0438\u0437","Invertir arriba/abajo","Inverser haut/bas"],\u0410\u0432\u0442\u043E:["Auto","Auto","\u0410\u0432\u0442\u043E","Auto","Auto"],\u041D\u0438\u0437\u043A\u0430\u044F:["Low","Niedrig","\u041D\u0438\u0437\u044C\u043A\u0430","Baja","Basse"],\u0421\u0440\u0435\u0434\u043D\u044F\u044F:["Medium","Mittel","\u0421\u0435\u0440\u0435\u0434\u043D\u044F","Media","Moyenne"],\u0412\u044B\u0441\u043E\u043A\u0430\u044F:["High","Hoch","\u0412\u0438\u0441\u043E\u043A\u0430","Alta","Haute"],", \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0438\u0433\u0440\u0443":[", restart the game",", Spiel neu starten",", \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0433\u0440\u0443",", reinicia el juego",", relance le jeu"],\u0412\u043A\u043B:["On","An","\u0423\u0432\u0456\u043C\u043A.","S\xED","Oui"],\u0412\u044B\u043A\u043B:["Off","Aus","\u0412\u0438\u043C\u043A.","No","Non"]};var ea=[["ringS","ring","s",20,90,20,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430: {0}"],["ringR","ring","r",10,60,20,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["cenS","center","s",8,40,20,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0442\u043E\u0447\u043D\u043E \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443 \u043A\u043E\u043B\u044C\u0446\u0430: {0}"],["cenR","center","r",4,20,30,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0442\u043E\u0447\u043D\u043E \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["cryS","cry","s",60,300,20,1,"\u0421\u043E\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B: {0}"],["cryR","cry","r",30,150,20,1,"\u0421\u043E\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["cryK","cryK","m",3,6,30,2,"\u0421\u043E\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B \u0437\u0430 5 \u0441\u0435\u043A\u0443\u043D\u0434 \u043F\u043E\u0441\u043B\u0435 \u0441\u0431\u0438\u0442\u043E\u0433\u043E \u0432\u0440\u0430\u0433\u0430: {0}"],["cry5","cry5","m",6,10,20,1,"\u0421\u043E\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B \u0437\u0430 5 \u0441\u0435\u043A\u0443\u043D\u0434: {0}"],["rockS","rock","s",15,80,20,1,"\u0421\u0431\u0435\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B: {0}"],["rockR","rock","r",8,40,30,1,"\u0421\u0431\u0435\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["metS","met","s",8,40,20,3,"\u0421\u0431\u0435\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B: {0}"],["metR","met","r",4,20,30,3,"\u0421\u0431\u0435\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["nearS","near","s",8,40,20,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443 \u043A \u043A\u0430\u043C\u043D\u044F\u043C: {0}"],["nearR","near","r",4,15,30,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["foeS","foe","s",10,60,20,2,"\u0421\u0431\u0435\u0439 \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438: {0}"],["foeR","foe","r",5,30,30,2,"\u0421\u0431\u0435\u0439 \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["foe10","foe10","m",2,4,30,2,"\u0421\u0431\u0435\u0439 \u0432\u0440\u0430\u0433\u043E\u0432 \u0437\u0430 10 \u0441\u0435\u043A\u0443\u043D\u0434: {0}"],["aceS","ace","s",3,20,30,4,"\u0421\u0431\u0435\u0439 \u0430\u0441\u043E\u0432: {0}"],["slitS","slit","s",2,8,30,2,"\u041F\u0440\u043E\u0439\u0434\u0438 \u0443\u0449\u0435\u043B\u044C\u044F \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430: {0}"],["edgeS","edge","s",2,12,30,2,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0431\u043E\u043A\u043E\u043C \u0441\u043A\u0432\u043E\u0437\u044C \u0449\u0435\u043B\u0438: {0}"],["tunS","tun","s",1,6,30,2,"\u041F\u0440\u043E\u0439\u0434\u0438 \u0442\u043E\u043D\u043D\u0435\u043B\u0438 \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430: {0}"],["secS","sector","s",4,20,20,1,"\u041F\u0440\u043E\u0439\u0434\u0438 \u0441\u0435\u043A\u0442\u043E\u0440\u044B: {0}"],["secM","lvl","m",3,12,30,1,"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430 {0}"],["bossS","boss","s",1,4,30,3,"\u041F\u043E\u0431\u0435\u0434\u0438 \u0431\u043E\u0441\u0441\u043E\u0432: {0}"],["score","score","m",8e3,15e4,20,1,"\u041D\u0430\u0431\u0435\u0440\u0438 \u043E\u0447\u043A\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0451\u0442: {0}"],["mult","mult","m",4,8,20,1,"\u041F\u043E\u0434\u043D\u0438\u043C\u0438 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0434\u043E \xD7{0}"],["distS","dist","s",4e4,2e5,20,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0440\u044B: {0}"],["boost","boost","s",25,90,20,1,"\u041B\u0435\u0442\u0438 \u043D\u0430 \u0444\u043E\u0440\u0441\u0430\u0436\u0435, \u0441\u0435\u043A\u0443\u043D\u0434\u044B: {0}"],["spec","spec","s",5,25,20,1,"\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C: {0}"],["pow","power","s",4,20,20,1,"\u041F\u043E\u0434\u0431\u0435\u0440\u0438 \u0443\u0441\u0438\u043B\u0435\u043D\u0438\u044F: {0}"],["cool","cool","m",40,150,20,1,"\u041F\u0440\u043E\u0434\u0435\u0440\u0436\u0438\u0441\u044C \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430 \u043F\u0443\u0448\u0435\u043A, \u0441\u0435\u043A\u0443\u043D\u0434\u044B: {0}"],["clean","clean","m",7,25,30,1,"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u043A\u043E\u043B\u044C\u0446\u0430 \u043F\u043E\u0434\u0440\u044F\u0434 \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430: {0}"],["daily","daily","s",1,3,30,1,"\u0421\u043B\u0435\u0442\u0430\u0439 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F: {0}"]],xb=[["Fly through rings: {0}","Flieg durch Ringe: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u043A\u0440\u0456\u0437\u044C \u043A\u0456\u043B\u044C\u0446\u044F: {0}","Cruza anillos: {0}","Traverse des anneaux : {0}"],["Fly through rings in one flight: {0}","Flieg in einem Flug durch Ringe: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u043A\u0440\u0456\u0437\u044C \u043A\u0456\u043B\u044C\u0446\u044F \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Cruza anillos en un vuelo: {0}","Traverse des anneaux en un vol : {0}"],["Hit ring centres: {0}","Triff die Ringmitte: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0442\u043E\u0447\u043D\u043E \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443 \u043A\u0456\u043B\u044C\u0446\u044F: {0}","Pasa por el centro del anillo: {0}","Passe au centre de l'anneau : {0}"],["Hit ring centres in one flight: {0}","Triff die Ringmitte in einem Flug: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0442\u043E\u0447\u043D\u043E \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Pasa por el centro en un vuelo: {0}","Passe au centre en un vol : {0}"],["Collect crystals: {0}","Sammle Kristalle: {0}","\u0417\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438: {0}","Recoge cristales: {0}","Ramasse des cristaux : {0}"],["Collect crystals in one flight: {0}","Sammle Kristalle in einem Flug: {0}","\u0417\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Recoge cristales en un vuelo: {0}","Ramasse des cristaux en un vol : {0}"],["Collect crystals within 5 seconds of a kill: {0}","Sammle Kristalle 5 Sekunden nach einem Abschuss: {0}","\u0417\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438 \u0437\u0430 5 \u0441\u0435\u043A\u0443\u043D\u0434 \u043F\u0456\u0441\u043B\u044F \u0437\u0431\u0438\u0442\u043E\u0433\u043E \u0432\u043E\u0440\u043E\u0433\u0430: {0}","Recoge cristales 5 segundos tras un derribo: {0}","Ramasse des cristaux 5 secondes apr\xE8s un ennemi abattu : {0}"],["Collect crystals in 5 seconds: {0}","Sammle Kristalle in 5 Sekunden: {0}","\u0417\u0431\u0435\u0440\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438 \u0437\u0430 5 \u0441\u0435\u043A\u0443\u043D\u0434: {0}","Recoge cristales en 5 segundos: {0}","Ramasse des cristaux en 5 secondes : {0}"],["Destroy asteroids: {0}","Zerst\xF6re Asteroiden: {0}","\u0417\u0431\u0438\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0438: {0}","Destruye asteroides: {0}","D\xE9truis des ast\xE9ro\xEFdes : {0}"],["Destroy asteroids in one flight: {0}","Zerst\xF6re Asteroiden in einem Flug: {0}","\u0417\u0431\u0438\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0457\u0434\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Destruye asteroides en un vuelo: {0}","D\xE9truis des ast\xE9ro\xEFdes en un vol : {0}"],["Destroy meteors: {0}","Zerst\xF6re Meteore: {0}","\u0417\u0431\u0438\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0438: {0}","Destruye meteoritos: {0}","D\xE9truis des m\xE9t\xE9orites : {0}"],["Destroy meteors in one flight: {0}","Zerst\xF6re Meteore in einem Flug: {0}","\u0417\u0431\u0438\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Destruye meteoritos en un vuelo: {0}","D\xE9truis des m\xE9t\xE9orites en un vol : {0}"],["Make close passes by rocks: {0}","Flieg knapp an Felsen vorbei: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0432\u043F\u0440\u0438\u0442\u0443\u043B \u0434\u043E \u043A\u0430\u043C\u0456\u043D\u043D\u044F: {0}","Roza las rocas al pasar: {0}","Fr\xF4le des rochers : {0}"],["Make close passes in one flight: {0}","Flieg in einem Flug knapp vorbei: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0432\u043F\u0440\u0438\u0442\u0443\u043B \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Roza las rocas en un vuelo: {0}","Fr\xF4le des rochers en un vol : {0}"],["Shoot down fighters: {0}","Schie\xDF J\xE4ger ab: {0}","\u0417\u0431\u0438\u0439 \u0432\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447\u0456: {0}","Derriba cazas: {0}","Abats des chasseurs : {0}"],["Shoot down fighters in one flight: {0}","Schie\xDF J\xE4ger in einem Flug ab: {0}","\u0417\u0431\u0438\u0439 \u0432\u0438\u043D\u0438\u0449\u0443\u0432\u0430\u0447\u0456 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Derriba cazas en un vuelo: {0}","Abats des chasseurs en un vol : {0}"],["Shoot down enemies in 10 seconds: {0}","Schie\xDF Gegner in 10 Sekunden ab: {0}","\u0417\u0431\u0438\u0439 \u0432\u043E\u0440\u043E\u0433\u0456\u0432 \u0437\u0430 10 \u0441\u0435\u043A\u0443\u043D\u0434: {0}","Derriba enemigos en 10 segundos: {0}","Abats des ennemis en 10 secondes : {0}"],["Shoot down aces: {0}","Schie\xDF Asse ab: {0}","\u0417\u0431\u0438\u0439 \u0430\u0441\u0456\u0432: {0}","Derriba ases: {0}","Abats des as : {0}"],["Clear gorges without a hit: {0}","Schaffe Schluchten ohne Treffer: {0}","\u041F\u0440\u043E\u0439\u0434\u0438 \u0443\u0449\u0435\u043B\u0438\u043D\u0438 \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0443: {0}","Supera ca\xF1ones sin golpes: {0}","Passe des d\xE9fil\xE9s sans choc : {0}"],["Fly sideways through cracks: {0}","Flieg seitlich durch Spalten: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0431\u043E\u043A\u043E\u043C \u043A\u0440\u0456\u0437\u044C \u0449\u0456\u043B\u0438\u043D\u0438: {0}","Cruza grietas de lado: {0}","Passe des br\xE8ches sur la tranche : {0}"],["Clear tunnels without a hit: {0}","Schaffe Tunnel ohne Treffer: {0}","\u041F\u0440\u043E\u0439\u0434\u0438 \u0442\u0443\u043D\u0435\u043B\u0456 \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0443: {0}","Supera t\xFAneles sin golpes: {0}","Passe des tunnels sans choc : {0}"],["Clear sectors: {0}","Schaffe Sektoren: {0}","\u041F\u0440\u043E\u0439\u0434\u0438 \u0441\u0435\u043A\u0442\u043E\u0440\u0438: {0}","Supera sectores: {0}","Termine des secteurs : {0}"],["Reach sector {0}","Erreiche Sektor {0}","\u0414\u0456\u0439\u0434\u0438 \u0434\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430 {0}","Llega al sector {0}","Atteins le secteur {0}"],["Defeat bosses: {0}","Besiege Bosse: {0}","\u041F\u0435\u0440\u0435\u043C\u043E\u0436\u0438 \u0431\u043E\u0441\u0456\u0432: {0}","Derrota jefes: {0}","Bats des boss : {0}"],["Score points in one flight: {0}","Hol Punkte in einem Flug: {0}","\u041D\u0430\u0431\u0435\u0440\u0438 \u043E\u0447\u043A\u0438 \u0437\u0430 \u043E\u0434\u0438\u043D \u043F\u043E\u043B\u0456\u0442: {0}","Consigue puntos en un vuelo: {0}","Marque des points en un vol : {0}"],["Raise the multiplier to \xD7{0}","Bring den Multiplikator auf \xD7{0}","\u041F\u0456\u0434\u043D\u0456\u043C\u0438 \u043C\u043D\u043E\u0436\u043D\u0438\u043A \u0434\u043E \xD7{0}","Sube el multiplicador a \xD7{0}","Monte le multiplicateur \xE0 \xD7{0}"],["Fly kilometres: {0}","Flieg Kilometer: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u043A\u0456\u043B\u043E\u043C\u0435\u0442\u0440\u0438: {0}","Vuela kil\xF3metros: {0}","Parcours des kilom\xE8tres : {0}"],["Fly on boost, seconds: {0}","Flieg mit Boost, Sekunden: {0}","\u041B\u0435\u0442\u0438 \u043D\u0430 \u0444\u043E\u0440\u0441\u0430\u0436\u0456, \u0441\u0435\u043A\u0443\u043D\u0434\u0438: {0}","Vuela con turbo, segundos: {0}","Vole en turbo, secondes : {0}"],["Use your special: {0}","Nutze dein Spezial: {0}","\u0412\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u0430\u0439 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0439\u043E\u043C: {0}","Usa tu especial: {0}","Utilise ton sp\xE9cial : {0}"],["Pick up power-ups: {0}","Sammle Power-ups: {0}","\u041F\u0456\u0434\u0431\u0435\u0440\u0438 \u043F\u0456\u0434\u0441\u0438\u043B\u0435\u043D\u043D\u044F: {0}","Recoge mejoras: {0}","Ramasse des bonus : {0}"],["Last without overheating, seconds: {0}","Halte ohne \xDCberhitzen durch, Sekunden: {0}","\u041F\u0440\u043E\u0442\u0440\u0438\u043C\u0430\u0439\u0441\u044F \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0456\u0432\u0443, \u0441\u0435\u043A\u0443\u043D\u0434\u0438: {0}","Aguanta sin sobrecalentar, segundos: {0}","Tiens sans surchauffe, secondes : {0}"],["Clear rings in a row without a hit: {0}","Ringe in Folge ohne Treffer: {0}","\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u043A\u0456\u043B\u044C\u0446\u044F \u043F\u043E\u0441\u043F\u0456\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0443: {0}","Anillos seguidos sin golpes: {0}","Anneaux d'affil\xE9e sans choc : {0}"],["Fly the daily run: {0}","Flieg den Tagesflug: {0}","\u0417\u043B\u0456\u0442\u0430\u0439 \u0437\u0430\u0432\u0434\u0430\u043D\u043D\u044F \u0434\u043D\u044F: {0}","Vuela el reto del d\xEDa: {0}","Fais le d\xE9fi du jour : {0}"]],Dm=Object.fromEntries(ea.map((n,e)=>[n[7],xb[e]]));Object.assign(Qo,Dm);var U=n=>document.getElementById(n),{PI:yt,sin:Qe,cos:en,abs:Gt,min:nt,max:Je,hypot:Qt,floor:ot,random:Rt,exp:ra}=Math,Et=(n,e,t)=>nt(t,Je(e,n)),Pt=(n,e,t)=>n+(e-n)*t,rn=(n,e,t,i)=>Pt(n,e,1-ra(-t*i)),rc=Rt,Z=(n=1,e)=>e===void 0?rc()*n:n+rc()*(e-n);function vb(n,e){let t=2166136261;for(let i of n)t=Math.imul(t^i.charCodeAt(0),16777619);rc=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};try{e()}finally{rc=Rt}}var Wd=(n,e)=>g.daily?vb(g.daily+n,e):e(),rd=7,Ge=(n=0,e=1)=>(rd=rd*16807%2147483647,n+rd/2147483647*(e-n)),ni=matchMedia("(pointer:coarse)").matches,Ec=window.APP_PLATFORM||"web",Ye={q:"auto",lang:"",sound:!0,music:!0,vs:80,vm:70,auto:ni,invert:!1},Gn=0;try{Object.assign(Ye,JSON.parse(localStorage.getItem("rings.set")||"{}")),Gn=+localStorage.getItem("rings.best")||0}catch{}var Kl=()=>{try{localStorage.setItem("rings.set",JSON.stringify(Ye)),localStorage.setItem("rings.best",Gn)}catch{}},kt=[{id:"strizh",name:"\u0421\u0442\u0440\u0438\u0436",about:"\u0420\u043E\u0432\u043D\u044B\u0439 \u0432\u043E \u0432\u0441\u0451\u043C. \u0421 \u043D\u0435\u0433\u043E \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442.",price:0,W:13813938,O:14174234,span:1,tip:2.3,eng:1,fin:1,hp:100,dmg:1,turn:1,v:1,en:1,heat:1,sp:["\u0417\u0430\u043B\u043F","8 \u0441\u043D\u0430\u0440\u044F\u0434\u043E\u0432 \u043F\u043E \u0440\u0430\u0437\u043D\u044B\u043C \u0446\u0435\u043B\u044F\u043C",12],glow:[6,3.1,1.3]},{id:"shershen",name:"\u0428\u0435\u0440\u0448\u0435\u043D\u044C",about:"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0438 \u044E\u0440\u043A\u0438\u0439, \u043D\u043E \u0449\u0438\u0442 \u0442\u043E\u043D\u043A\u0438\u0439.",price:1500,need:3,W:3816772,O:15906828,span:.8,tip:3.6,eng:.88,fin:1.25,hp:75,dmg:1,turn:1.3,v:1.18,en:1.15,heat:.85,sp:["\u0420\u044B\u0432\u043E\u043A","\u0441\u0435\u043A\u0443\u043D\u0434\u0430 \u043D\u0435\u0443\u044F\u0437\u0432\u0438\u043C\u043E\u0433\u043E \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u044F",9],glow:[6,4,1.2]},{id:"bastion",name:"\u0411\u0430\u0441\u0442\u0438\u043E\u043D",about:"\u0422\u043E\u043B\u0441\u0442\u044B\u0439 \u0449\u0438\u0442 \u0438 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u0443\u0448\u043A\u0438. \u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E.",price:3500,need:4,W:9412779,O:2060213,span:1.12,tip:.9,eng:1.16,fin:.8,low:1,hp:165,dmg:1.7,turn:.82,v:.94,en:.9,heat:1.25,sp:["\u0422\u0430\u0440\u0430\u043D","3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0441\u043D\u043E\u0441\u0438\u0442 \u0432\u0441\u0451 \u043D\u0430 \u043F\u0443\u0442\u0438",15],glow:[1.6,3.6,6.5]},{id:"kometa",name:"\u041A\u043E\u043C\u0435\u0442\u0430",about:"\u041A\u0440\u044B\u043B\u044C\u044F \u0432\u043F\u0435\u0440\u0451\u0434, \u0434\u043E\u043B\u0433\u0438\u0439 \u0444\u043E\u0440\u0441\u0430\u0436, \u043C\u043E\u0449\u043D\u044B\u0439 \u0437\u0430\u043B\u043F.",price:7500,need:6,W:15987182,O:11735610,span:1.05,tip:-2.6,eng:1,fin:1.1,low:1,hp:115,dmg:1.45,turn:1.15,v:1.12,en:1.6,heat:1.05,sp:["\u0418\u043C\u043F\u0443\u043B\u044C\u0441","\u0432\u043E\u043B\u043D\u0430 \u0441\u043C\u0435\u0442\u0430\u0435\u0442 \u043A\u0430\u043C\u043D\u0438 \u0438 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u044B",14],glow:[6.5,1.8,2.6]},{id:"fantom",name:"\u0424\u0430\u043D\u0442\u043E\u043C",about:"\u0413\u0440\u0430\u043D\u0451\u043D\u044B\u0439 \u043D\u0435\u0432\u0438\u0434\u0438\u043C\u043A\u0430: \u0441\u0430\u043C\u044B\u0439 \u044E\u0440\u043A\u0438\u0439, \u0449\u0438\u0442 \u0441\u043B\u0430\u0431\u044B\u0439.",price:15e3,need:7,W:4869463,O:8011728,span:1,tip:3.3,eng:1,fin:1,hp:85,dmg:1.5,turn:1.45,v:1.2,en:1.25,heat:.8,sp:["\u0424\u0430\u0437\u0430","3 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448\u044C \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u0441\u0451",13],glow:[4.6,2.2,6.5]},{id:"grom",name:"\u0413\u0440\u043E\u043C",about:"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0432\u043E\u043B\u0430 \u0438 \u0447\u0435\u0442\u044B\u0440\u0435 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044F. \u041B\u0435\u0442\u0430\u044E\u0449\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C.",price:3e4,need:10,W:7567971,O:14066204,span:1.05,tip:1.4,eng:1,fin:1,hp:180,dmg:1.9,turn:.95,v:1.05,en:1.1,heat:1.1,sp:["\u0423\u0440\u0430\u0433\u0430\u043D","5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0441\u0442\u0440\u0435\u043B\u044C\u0431\u044B \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432\u0430",16],glow:[6,4.4,2]}],da=[["\u0417\u0430\u0432\u043E\u0434\u0441\u043A\u0430\u044F",0,0,0],["\u0421\u043D\u0435\u0433",15659250,3112918,60],["\u041D\u043E\u0447\u044C",2500654,16734751,80],["\u041F\u0443\u0441\u0442\u044B\u043D\u044F",12755050,5913120,80],["\u0425\u0430\u043A\u0438",6121286,14725152,100],["\u041A\u0440\u043E\u0432\u044C",8131858,15262422,140],["\u041B\u0430\u0437\u0443\u0440\u044C",2781070,15921902,140],["\u0417\u043E\u043B\u043E\u0442\u043E",14262318,1842208,400]],bd=n=>n>=4?2:n>=2?1:0,yb=[["hp","\u0429\u0438\u0442","+15 \u043A \u0437\u0430\u043F\u0430\u0441\u0443"],["dmg","\u041F\u0443\u0448\u043A\u0438","+20% \u0443\u0440\u043E\u043D\u0430"],["cool","\u041E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435","\u043F\u0443\u0448\u043A\u0438 \u0433\u0440\u0435\u044E\u0442\u0441\u044F \u043D\u0430 8% \u043C\u0435\u043D\u044C\u0448\u0435"],["en","\u0424\u043E\u0440\u0441\u0430\u0436","\u0431\u0430\u043A \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430 15%"],["mag","\u041C\u0430\u0433\u043D\u0438\u0442","\u0434\u0430\u043B\u044C\u0448\u0435 \u0442\u044F\u043D\u0435\u0442 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B"]],Gl=5,od=(n,e)=>Math.round([40,80,140,220,320][n]*[1,1.5,2,2.5,3,4][kt.indexOf(e)]/10)*10,fa={ring:["\u041A\u043E\u043B\u044C\u0446\u043E",100],center:["\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043D\u0442\u0440",100],cry:["\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B",10],rock:["\u0421\u0431\u0438\u0442\u044B\u0439 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434",50],met:["\u0421\u0431\u0438\u0442\u044B\u0439 \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442",100],near:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0432\u043F\u0440\u0438\u0442\u0438\u0440\u043A\u0443",50],slit:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0432 \u0449\u0435\u043B\u044C",200],edge:["\u041F\u0440\u043E\u043B\u0451\u0442 \u0431\u043E\u043A\u043E\u043C",150],tun:["\u0422\u043E\u043D\u043D\u0435\u043B\u044C \u0431\u0435\u0437 \u0443\u0434\u0430\u0440\u0430",400],foe:["\u0418\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u044C",150],ace:["\u0410\u0441",300],sector:["\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0439 \u0441\u0435\u043A\u0442\u043E\u0440",500],boss:["\u0411\u043E\u0441\u0441",3e3]},Md=4,r0=8,oc=()=>nt(r0,1+ot(g.combo/Md)),wc=[[25e3,"\u0411\u0440\u043E\u043D\u0437\u0430","#d08a55"],[75e3,"\u0421\u0435\u0440\u0435\u0431\u0440\u043E","#d5dde6"],[2e5,"\u0417\u043E\u043B\u043E\u0442\u043E","#ffd21f"],[5e5,"\u041F\u043B\u0430\u0442\u0438\u043D\u0430","#9df1ff"]],Xd=n=>[...wc].reverse().find(e=>n>=e[0]),Tc=!1;if(!Ys.some(n=>n[0]===Ye.lang)){let n=(window.GAME_LANG?[window.GAME_LANG]:navigator.languages||[navigator.language||"en"]).map(e=>e.slice(0,2).toLowerCase());Ye.lang=n.find(e=>Ys.some(t=>t[0]===e))||(n.includes("be")||n.includes("kk")?"ru":"en")}var pa=0,o0="ru-RU",a0=()=>{pa=Ys.findIndex(n=>n[0]===Ye.lang),o0=Ys[pa][2]};a0();var ne=(n,...e)=>{let t=pa&&Qo[n]?Qo[n][pa-1]:n;for(let i=0;i<e.length;i++)t=t.replace("{"+i+"}",()=>e[i]);return t},po=n=>typeof n=="string"?ne(n):n,Mt=n=>Math.round(n).toLocaleString(o0),H={cr:0,own:["strizh"],ship:"strizh",ups:{},due:[],q:{done:0,a:[],h:[]},top:[],paint:{},pown:[0],name:"",day:{d:"",p:0,n:0},riv:[],ms:1,id:Math.random().toString(36).slice(2,12)};try{let n=JSON.parse(localStorage.getItem("rings.p")||"null");n?(Object.assign(H,n),n.up&&!n.ups&&(H.ups={[H.ship]:n.up}),delete H.up,H.ms=Math.max(H.ms||1,...(H.top||[]).map(e=>e.s||1))):Gn&&(H.top=[{p:Gn,s:0,k:"",d:0}])}catch{}var _b={3:"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 3-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430",4:"\u041F\u043E\u0431\u0435\u0434\u0438 \u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442\u0430",6:"\u0414\u043E\u0439\u0434\u0438 \u0434\u043E 6-\u0433\u043E \u0441\u0435\u043A\u0442\u043E\u0440\u0430",7:"\u041F\u043E\u0431\u0435\u0434\u0438 \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044F",10:"\u041F\u043E\u0431\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436\u0430"},l0=n=>H.ms>=(n.need||1),_a=n=>{var e,t;return(e=H.ups)[t=n.id]||(e[t]={hp:0,dmg:0,cool:0,en:0,mag:0})};for(let n in H.ups)H.ups[n]=Object.assign({hp:0,dmg:0,cool:0,en:0,mag:0},H.ups[n]);var tn=()=>{try{localStorage.setItem("rings.p",JSON.stringify(H))}catch{}},mi=()=>Tc&&g.daily?kt[0]:kt.find(n=>n.id===H.ship)||kt[0],Ac=[{name:"\u041F\u043E\u043B\u0435 \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u043E\u0432",rock:[1,1,1],lo:[.014,.034,.052],hi:[.17,.092,.066],flo:[.03,.052,.072],fhi:[.165,.11,.088],sun:[1,.74,.52],pl:[1,1,1],k:1},{name:"\u041B\u0435\u0434\u044F\u043D\u043E\u0435 \u043F\u043E\u043B\u0435",rock:[1.1,1.65,2.15],lo:[.008,.045,.062],hi:[.06,.125,.15],flo:[.026,.075,.1],fhi:[.09,.16,.19],sun:[.86,.95,1],pl:[.5,.85,1.2],k:.9},{name:"\u041A\u043B\u0430\u0434\u0431\u0438\u0449\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0435\u0439",rock:[.72,.66,.64],lo:[.028,.021,.014],hi:[.15,.06,.03],flo:[.055,.04,.027],fhi:[.17,.085,.048],sun:[1,.58,.32],pl:[1.05,.55,.38],k:1.15},{name:"\u0413\u0440\u043E\u0437\u043E\u0432\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C",rock:[.85,.74,1.12],lo:[.028,.012,.058],hi:[.15,.045,.16],flo:[.055,.03,.105],fhi:[.16,.065,.185],sun:[.92,.78,1],pl:[.75,.6,1.25],k:1.6}],qd=["rock","lo","hi","flo","fhi","sun","pl"],pi=Object.fromEntries(qd.map(n=>[n,{value:new L(...Ac[0][n])}])),Rc={value:0},An=new _l({canvas:U("c"),antialias:!1,powerPreference:"high-performance",stencil:!1});An.toneMapping=yi;An.autoClear=!1;var Ht=new ps,Pe=new hn(62,1,.5,9e3),ji=new L(.6,.66,-.4).normalize(),c0=new L(-.62,.5,.42).normalize(),mn=Ye.q==="low"||ni&&Ye.q!=="high",or=Ye.q!=="low"&&!mn;function Yd(n,e,t){let i=new Float32Array(n*n),s=1,r=0;for(let o=0;o<t;o++){let a=e<<o,l=new Float32Array(a*a).map(()=>Ge());for(let c=0;c<n;c++)for(let u=0;u<n;u++){let h=u/n*a,m=c/n*a,d=ot(h),v=ot(m),x=h-d,p=m-v;x=x*x*(3-2*x),p=p*p*(3-2*p);let f=(d+1)%a,y=(v+1)%a;i[c*n+u]+=s*Pt(Pt(l[v*a+d],l[v*a+f],x),Pt(l[y*a+d],l[y*a+f],x),p)}r+=s,s*=.55}return i.map(o=>o/r)}function u0(n,e,t,i){let s=new Uint8Array(n*n*4);for(let r=0;r<n;r++)for(let o=0;o<n;o++){let a=r*n+o,l=e[r*n+(o+1)%n]-e[r*n+(o+n-1)%n],c=e[(r+1)%n*n+o]-e[(r+n-1)%n*n+o];s[a*4]=Et(e[a],0,1)*255,s[a*4+1]=Et(.5+l*i,0,1)*255,s[a*4+2]=Et(.5+c*i,0,1)*255,s[a*4+3]=Et(t[a],0,1)*255}return h0(new Vr(s,n,n))}function h0(n){return n.wrapS=n.wrapT=Nr,n.minFilter=Oi,n.magFilter=Tn,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}var ut=512,Zd=Yd(ut,4,6),Jd=Yd(ut,3,6),ac=Yd(ut,8,5),jl=(()=>{let n=new Float32Array(ut*ut),e=new Float32Array(ut*ut);for(let t=0;t<ut*ut;t++){let i=t%ut,s=t/ut|0,r=Zd[t],o=Gt(Jd[s*2%ut*ut+i*2%ut]-.5)*2,a=Gt(ac[t]-.5)*2;n[t]=.3+r*.55+(ac[s*3%ut*ut+i*3%ut]-.5)*.42-(1-nt(1,o*9))*.3-(1-nt(1,a*11))*.16}for(let t=0;t<90;t++){let i=ot(Ge(0,ut)),s=ot(Ge(0,ut)),r=4+Ge()**3*34;for(let o=-r*1.4|0;o<r*1.4;o++)for(let a=-r*1.4|0;a<r*1.4;a++){let l=Qt(a,o)/r;l>1.4||(e[(s+o+ut)%ut*ut+(i+a+ut)%ut]+=l<1?(l*l-.8)*.32:(1.4-l)*.16)}}for(let t=0;t<ut*ut;t++)n[t]=Et(n[t]+e[t],0,1);return u0(ut,n,n.map(t=>.75+t*.25),1.5)})(),$d=(()=>{let n=ut,e=1024,t=new Float32Array(e*e).fill(.8),i=new Float32Array(e*e).fill(.5),s=(r,o,a,l,c)=>{if(c>0&&(a>44||l>44)&&Ge()<.95){if(a>l){let d=ot(a*Ge(.3,.7));s(r,o,d,l,c-1),s(r+d,o,a-d,l,c-1)}else{let d=ot(l*Ge(.3,.7));s(r,o,a,d,c-1),s(r,o+d,a,l-d,c-1)}return}let u=Ge(.58,.95),h=Ge(.35,.75),m=Ge()<.5;for(let d=0;d<l;d++)for(let v=0;v<a;v++){let x=nt(v,d,a-v,l-d),p=(o+d)*e+r+v,f=x<2?.16:x<4?u*1.12:u;m&&x>5&&x<9&&(v+d)%14<2&&(f*=.6),t[p]=f,i[p]=x<2?1:h}if(Ge()<.28&&a>26&&l>26)for(let d=o+9;d<o+l-8;d+=6)for(let v=0;v<3;v++)for(let x=r+9;x<r+a-8;x++)t[(d+v)*e+x]=v?.3:.75};s(0,0,e,e,10);for(let r=0;r<e;r++)for(let o=0;o<e;o++){let a=r*e+o,l=(m,d,v)=>m[v%n*n+d%n],c=l(ac,o*2,r>>4),u=l(Zd,o>>1,r>>1),h=Gt(l(Jd,o,r)-.5);t[a]*=.5+u*.5+c*.35,h<.012&&(t[a]*=.55),i[a]=Et(i[a]+(u-.5)*.7,.15,1)}return u0(e,t,i,1.1)})(),Kd=(()=>{let n=new Uint8Array(ut*ut*4);for(let e=0;e<ut*ut;e++)n[e*4]=Zd[e]*255,n[e*4+1]=Jd[e]*255,n[e*4+2]=ac[e]*255,n[e*4+3]=255;return h0(new Vr(n,ut,ut))})(),bb=(()=>{let e=new Uint8Array(32768),t=new Float32Array(32**3),i=1;for(let r of[4,8,16]){let o=new Float32Array(r**3).map(()=>Ge()),a=(l,c,u)=>o[(u%r*r+c%r)*r+l%r];for(let l=0,c=0;l<32;l++)for(let u=0;u<32;u++)for(let h=0;h<32;h++,c++){let m=h/32*r,d=u/32*r,v=l/32*r,x=ot(m),p=ot(d),f=ot(v),y=A=>A*A*(3-2*A),M=y(m-x),b=y(d-p),P=y(v-f);t[c]+=i*Pt(Pt(Pt(a(x,p,f),a(x+1,p,f),M),Pt(a(x,p+1,f),a(x+1,p+1,f),M),b),Pt(Pt(a(x,p,f+1),a(x+1,p,f+1),M),Pt(a(x,p+1,f+1),a(x+1,p+1,f+1),M),b),P)}i*=.5}for(let r=0;r<e.length;r++)e[r]=t[r]/1.75*255;let s=new Vo(e,32,32,32);return s.format=$o,s.minFilter=s.magFilter=Tn,s.wrapS=s.wrapT=s.wrapR=Nr,s.unpackAlignment=1,s.needsUpdate=!0,s})(),cn={mat:{value:1},time:{value:0}};function Cc(n,e,t,i,s=1){let r=new Si({vertexColors:!0,...i});return r.defines={...r.defines,DET:n===jl?"4.7":"3.1",DK:n===jl?".8":(.35*s).toFixed(3),TKK:s.toFixed(3)},r.onBeforeCompile=o=>{o.uniforms.uTex={value:n},o.uniforms.uMat=cn.mat,o.uniforms.uTint=n===jl?pi.rock:{value:new L(1,1,1)},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
        normal=normalize(normal-vM*g*${t.toFixed(2)}*uMat);`)},r.customProgramCacheKey=()=>"surf"+e+"_"+t+"_"+s,r}var ws=Cc($d,.13,1.1,{roughness:.8,metalness:.3},.5),ar=Cc($d,.045,2,{roughness:.95,metalness:.35},.8),jd=Cc(jl,.03,5,{roughness:1,metalness:0}),Dn=()=>new fn({vertexColors:!0}),mo=class{constructor(){this.parts=[]}add(e,t,i=1){e.index&&(e=e.toNonIndexed()),e.deleteAttribute("uv"),e.computeVertexNormals();let s=new ye(t),r=e.attributes.position.count,o=new Float32Array(r*3);for(let a=0;a<r;a++)o.set([s.r*i,s.g*i,s.b*i],a*3);return e.setAttribute("color",new Bt(o,3)),this.parts.push(e),this}box(e,t,i,s,r,o,a,l,c=0){let u=new _n(s,r,o);return c&&u.rotateZ(c),this.add(u.translate(e,t,i),a,l)}tube(e,t,i,s,r,o,a,l=16,c=!1,u){let h=new Ot(r,s,o,l,1,c);return h.rotateX(yt/2),this.add(h.translate(e,t,i),a,u)}wing(e,t,i){let s=h=>{let[m,d,v,x,p]=h;return[[m,d,v-x/2],[m,d+p/2,v-x*.1],[m,d+p/2,v+x/2],[m,d-p/2,v+x/2],[m,d-p/2,v-x*.1]]},r=s(e),o=s(t),a=[],l=(h,m,d,v)=>a.push(...h,...m,...d,...h,...d,...v),c=t[0]<e[0];for(let h=0;h<5;h++){let m=(h+1)%5;c?l(r[h],r[m],o[m],o[h]):l(r[h],o[h],o[m],r[m])}for(let h=1;h<4;h++)c?a.push(...o[0],...o[h],...o[h+1]):a.push(...o[0],...o[h+1],...o[h]);let u=new mt;return u.setAttribute("position",new ze(a,3)),this.add(u,i)}greeble(e,t,i,s,r,o,a,l=1){for(let c=0;c<e;c++)this.box(Ge(t,i),o+Ge(-.02,.05)*l,Ge(s,r),Ge(.12,.5)*l,Ge(.08,.24)*l,Ge(.12,.55)*l,Ge()<.02?12075802:Ge()<.3?5591627:a);return this}done(){return kl(this.parts)}};var Ei=25;function Mb(){let n=new mo,e=new mo,t=46;for(let i=0;i<t;i++){let s=i/t*yt*2,r=i%6===0,o=(c,u,h,m,d,v=0,x,p=n)=>{let f=new _n(h,u,m);f.translate(c,0,v),f.rotateZ(s+0),p.add(f,d,x)},a=5920336,l=(Ei+3)*2*yt/t;if(o(Ei+2.6,l*.97,r?6.5:Ge(2.6,3.6),r?9:Ge(4.5,6),r?7038558:a),r){o(Ei+5.6,1.8,3.5,4,9183769);for(let c of[-4.7,4.7])o(Ei+1.6,1.7,1,.4,16768160,c,6,e),o(Ei+4.4,1.2,.8,.4,16768160,c,5,e)}else{for(let c=0;c<11;c++)o(Ei+Ge(1.2,4.8),Ge(.25,1.5),Ge(.3,1.3),Ge(4.6,7.4),Ge()<.14?9051924:Ge()<.45?3420717:7827818);i%3===0&&o(Ei+4.4,l*.8,.5,5,10101012);for(let c of[-3.4,3.4])i%2&&o(Ei+.95,l*.55,.22,.3,10351103,c,3.4,e)}}return[n.done(),e.done()]}var xs=(n,e,t)=>{let i=Qe(n*127.1+e*311.7+t*74.7)*43758.5453;return i-ot(i)};function Sb(n,e,t){let i=ot(n),s=ot(e),r=ot(t),o=u=>u*u*(3-2*u),a=o(n-i),l=o(e-s),c=o(t-r);return Pt(Pt(Pt(xs(i,s,r),xs(i+1,s,r),a),Pt(xs(i,s+1,r),xs(i+1,s+1,r),a),l),Pt(Pt(xs(i,s,r+1),xs(i+1,s,r+1),a),Pt(xs(i,s+1,r+1),xs(i+1,s+1,r+1),a),l),c)}function so(n,e){let t=new Xr(1,n);t.deleteAttribute("uv"),t.deleteAttribute("normal"),t=xm(t,1e-4);let i=t.attributes.position,s=new Float32Array(i.count*3),r=new L,o=Ge(.75,1.2),a=Ge(.65,1),l=Ge(.8,1.3),c=Array.from({length:16},()=>[new L(Ge(-1,1),Ge(-1,1),Ge(-1,1)).normalize(),Ge(.7,.98)]);for(let u=0;u<i.count;u++){r.fromBufferAttribute(i,u).normalize();let h=(p,f)=>Sb(r.x*p+e+f,r.y*p+e,r.z*p+9),m=1-Gt(h(2.6,5)*2-1),d=.66+h(1.3,0)*.6+m*m*.2;for(let[p,f]of c){let y=r.dot(p);y>.2&&(d=nt(d,Pt(d,f/y,.86)))}let v=1-Gt(h(7,3)*2-1);d+=(v*v-.4)*.1+(h(15,1)-.5)*.07+(h(31,2)-.5)*.03,i.setXYZ(u,r.x*d*o,r.y*d*a,r.z*d*l);let x=Et(m*.45+v*.55,.3,1.1);s.set([.4*x,.345*x,.3*x],u*3)}return t.setAttribute("color",new Bt(s,3)),t.computeVertexNormals(),t}var Qd="uniform sampler2D uN;vec3 nz(vec2 p){return texture2D(uN,p).rgb;}",ef=new Yt({side:dn,depthWrite:!1,depthTest:!1,uniforms:{uN:{value:Kd},uMat:cn.mat,uSun:{value:ji},lo:pi.lo,hi:pi.hi,fl:Rc},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);}",fragmentShader:Qd+`varying vec3 d;uniform float uMat,fl;uniform vec3 uSun,lo,hi;void main(){vec3 v=normalize(d);
    vec2 p=vec2(v.x*.5+v.z*.12,v.y*.5-v.z*.08);vec3 a=nz(p*.55),b=nz(p*1.4+a.xy*.35);
    float up=smoothstep(-.35,.75,v.y+(a.x-.5)*.9);float c=smoothstep(.38,.8,b.x*.6+a.y*.45);
    vec3 deep=mix(vec3(.004,.010,.019),vec3(.012,.011,.015),up);
    vec3 col=deep+c*mix(lo,hi*(1.+fl*.7),up)*(.35+b.y);
    col+=vec3(.5,.3,.16)*pow(max(dot(v,uSun),0.),24.)*1.5;
    gl_FragColor=vec4(mix(vec3(.055,.075,.11),col,uMat),1.);}`}),_o=new Ce(new xt(100,24,16),ef);_o.frustumCulled=!1;_o.renderOrder=-10;Ht.add(_o);var ao=1500,lc=new Xt;Ht.add(lc);var d0=new Ce(new xt(ao,72,48),new Yt({uniforms:{uN:{value:Kd},uMat:cn.mat,uSun:{value:c0},uTime:cn.time,pl:pi.pl},vertexShader:"varying vec3 p,n,v;void main(){p=normalize(position);n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Qd+`varying vec3 p,n,v;uniform vec3 uSun;uniform float uMat,uTime;uniform vec3 pl;void main(){
    vec2 q=vec2(p.x*.6+p.z*.3+uTime*.0012,p.y);vec3 w=nz(q*vec2(.7,1.6));float y=p.y+(w.x-.5)*.11+(nz(q*vec2(2.,5.)).y-.5)*.035;
    vec3 b=nz(vec2(.13,y*1.35)),f=nz(vec2(.4+q.x*.05,y*4.));
    vec3 c=mix(vec3(.72,.38,.17),vec3(.95,.74,.5),smoothstep(.3,.68,b.x));c=mix(c,vec3(.42,.2,.11),smoothstep(.56,.75,b.y)*.75);c*=.75+f.z*.5;
    float d=dot(n,uSun),l=smoothstep(-.12,.75,d);float rim=pow(1.-max(dot(n,v),0.),3.);
    vec3 w2=nz(q*vec2(3.,8.)+w.xy*.7);float fl=nz(vec2(q.x*4.+w2.x*1.3,y*15.+w2.y*.5)).x,tb=nz(q*vec2(5.,11.)+w.xy*.6).z;c=mix(c,vec3(1.,.86,.66),smoothstep(.55,.8,fl)*.45);c*=.8+w2.z*.42;vec2 sp=(p.xy-vec2(-.34,.16))*vec2(1.,2.1);float st=smoothstep(.13,.03,length(sp+(w2.xy-.5)*.03));c=mix(c,vec3(.62,.2,.09)*(.7+fl*.8),st*.8);c*=.72+tb*.56;vec3 col=pow(c,vec3(1.25))*l*.8+vec3(.9,.5,.28)*rim*l*.45+vec3(.01,.012,.02);col*=pl;
    gl_FragColor=vec4(mix(vec3(.3,.25,.2)*(max(d,0.)*.9+.1),col,uMat),1.);}`})),f0=new Yt({transparent:!0,side:Pn,depthWrite:!1,uniforms:{uN:{value:Kd},uMat:cn.mat,uSun:{value:c0},uC:{value:new L}},vertexShader:"varying vec3 p,w;void main(){p=position;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Qd+`varying vec3 p,w;uniform vec3 uSun,uC;uniform float uMat;void main(){float r=length(p.xy)/${ao}.;
    float a=nz(vec2(r*.9,.2)).x*.6+nz(vec2(r*5.,.7)).z*.6;a=smoothstep(.36,.78,a);a*=smoothstep(1.3,1.36,r)*smoothstep(2.6,2.45,r)*(1.-smoothstep(.02,.0,abs(r-2.05)-.03)*.9);
    vec3 o=w-uC;float t=dot(o,uSun);float s=length(o-uSun*t);float sh=t<0.?smoothstep(${ao*.97}.,${ao*1.03}.,s):1.;
    gl_FragColor=vec4(mix(vec3(.5,.37,.27),vec3(.95,.78,.6),nz(vec2(r*3.,.4)).y)*(.05+sh*.85),a*.85*uMat);}`.replace(/(\d+\.\d+)\.,/g,"$1,")}),tf=new Ce(new qr(ao*1.3,ao*2.6,128,1),f0);tf.rotation.set(-1.22,.38,0);lc.add(d0,tf);{let e=new Float32Array(4500),t=new Float32Array(1500),i=new L;for(let o=0;o<1500;o++)i.set(Ge(-1,1),Ge(-1,1),Ge(-1,1)).normalize().toArray(e,o*3),t[o]=Ge()**7;let s=new mt;s.setAttribute("position",new Bt(e,3)),s.setAttribute("s",new Bt(t,1));let r=new Gr(s,new Yt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Jn,uniforms:{px:cn.px={value:1}},vertexShader:"attribute float s;uniform float px;varying float b;void main(){b=.35+s*3.;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position*100.,1.);gl_PointSize=(1.6+s*5.)*px;}",fragmentShader:"varying float b;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.8,.9,1.)*b*pow(max(1.-r,0.),1.5),1.);}"}));r.frustumCulled=!1,r.renderOrder=-9,Ht.add(r)}{let n=new ps,e=new Ce(_o.geometry,ef);n.add(e);let t=(s,r,o,a)=>{let l=new Ce(new xt(a,12,8),new fn({color:new ye(r).multiplyScalar(o)}));l.position.copy(s).multiplyScalar(60),n.add(l)};t(ji,16766626,14,9),t(new L(.4,.3,-.8),13208149,.9,26),t(new L(.5,-.8,.1),2908060,.9,26);let i=new Hs(An);Ht.environment=i.fromScene(n,.02).texture,Ht.environmentIntensity=.3}var Qn=new Jr(16768959,7.4);Ht.add(Qn,Qn.target);var p0=new Jr(7312312,1.25);p0.position.set(-.7,.15,.7);Ht.add(p0);var ma=ni?1024:2048,Sd=105;An.shadowMap.enabled=or;An.shadowMap.type=Gh;if(or){let n=Qn.shadow.camera;Qn.castShadow=!0,Qn.shadow.mapSize.set(ma,ma),n.left=n.bottom=-Sd,n.right=n.top=Sd,n.near=1,n.far=620,Qn.shadow.normalBias=.35,Qn.shadow.bias=-6e-4,Qn.shadow.radius=2.5}var cc=new L,Ed=new L,Ks=new L;cc.crossVectors(new L(0,1,0),ji).normalize();Ed.crossVectors(ji,cc);function Eb(n,e,t){let i=Sd*2/ma;Ks.set(n,e,t);let s=Math.round(Ks.dot(cc)/i)*i,r=Math.round(Ks.dot(Ed)/i)*i,o=Ks.dot(ji);Qn.target.position.set(0,0,0).addScaledVector(cc,s).addScaledVector(Ed,r).addScaledVector(ji,o),Qn.position.copy(Qn.target.position).addScaledVector(ji,320)}var m0=new Zo(8021592,1321538,.2);Ht.add(m0);var uc=new Ws(16751178,0,160,1.6);Ht.add(uc);var[wb,Tb]=Sm(),[Ab,Rb]=Em(),[Cb,Pb]=Mb(),Qr={},Ct=new Xt,ba=new Ce(new mt,Dn()),Ai=new Ce(ba.geometry,ws),hc=new Si({color:10470618,transparent:!0,opacity:.3,roughness:.04,metalness:.75,envMapIntensity:5,depthWrite:!1}),nf=new Ce(ba.geometry,hc);nf.renderOrder=3;Ct.add(Ai,ba,nf);Ct.rotation.order="YXZ";Ht.add(Ct);var Pc=new Ws(16747066,12,40,1.8);Pc.position.set(0,.8,5.2);Ct.add(Pc);var Ib=(n,e)=>new Yt({transparent:!0,depthWrite:!1,blending:Jn,side:Pn,uniforms:{uTime:cn.time,k:{value:1},a:{value:new ye(n)},b:{value:new ye(e)}},vertexShader:"varying float t;varying vec3 n,v;void main(){t=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float t;varying vec3 n,v;uniform float uTime,k;uniform vec3 a,b;void main(){float e=clamp(1.-t,0.,1.),f=clamp(abs(dot(normalize(n),normalize(v))),0.,1.);float w=pow(e,2.2)*pow(f,1.6)*(.85+.15*sin(uTime*70.+t*22.));gl_FragColor=vec4(mix(b,a,e*e*e)*w*k,1.);}"}),Lb=new Ot(.12,.74,1,18,8,!0).translate(0,.5,0).rotateX(yt/2),dc=Ib(new ye(6,3.1,1.3),new ye(3,.8,.2)),g0=[0,1,2,3].map(()=>{let n=new Ce(Lb,dc);return Ct.add(n),n}),Ql=kt[0];function wd(n,e=H.paint[n.id]||0){let t=da[e]||da[0],i=Object.fromEntries(["hp","dmg","cool","en","mag"].map(r=>[r,Tc&&g.daily?0:bd(_a(n)[r])])),s=n.id+e+Object.values(i).join("");if(!Qr[s]){let r=Object.keys(Qr);if(r.length>14){let o=Qr[r[0]];o.hull!==Ai.geometry&&(o.hull.dispose(),o.glow.dispose(),o.glass.dispose()),delete Qr[r[0]]}Qr[s]=Mm(e?{...n,W:t[1],O:t[2]}:n,i)}return Qr[s]}function sf(n){let e=wd(n);Ql={...n,guns:e.guns,engs:e.eng},Ai.geometry=e.hull,ba.geometry=e.glow,nf.geometry=e.glass,g0.forEach((t,i)=>{let s=e.eng[i];t.visible=!!s,s&&(t.position.set(s[0],s[1],s[2]-.25),t.r=s[3]/.92)}),dc.uniforms.a.value.setRGB(...n.glow),dc.uniforms.b.value.setRGB(n.glow[0]*.5,n.glow[1]*.3,n.glow[2]*.3),Pc.color.setRGB(...n.glow.map(t=>t/6.5))}sf(mi());var Ic=Array.from({length:7},()=>{let n=new Xt,e=new Ce(Pb,Dn());return n.add(new Ce(Cb,ar),e),n.l=e,Ht.add(n),n}),ei=Array.from({length:7},()=>{let n=new Xt;return n.add(new Ce(wb,ws),new Ce(Tb,Dn()),new Ce(Ab,ws),new Ce(Rb,Dn())),n.scale.setScalar(1.5),n.rotation.order="YXZ",n.visible=!1,Ht.add(n),{m:n,on:!1}}),lr=[["\u0414\u0440\u0435\u0434\u043D\u043E\u0443\u0442","\u0431\u044C\u0451\u0442 \u0437\u0430\u043B\u043F\u0430\u043C\u0438: \u043D\u0435 \u0441\u0442\u043E\u0439 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435",wm],["\u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C","\u0432\u044B\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438",Tm],["\u0421\u0442\u0440\u0430\u0436","\u0441\u0442\u0440\u0435\u043B\u044F\u0439, \u043A\u043E\u0433\u0434\u0430 \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E",Am]].map(([n,e,t])=>{let[i,s]=t(),r=new Xt,o=new Xt;return o.add(new Ce(i,ar),new Ce(s,Dn())),r.add(o),r.visible=!1,r.rotation.order="YXZ",Ht.add(r),{name:n,tip:e,m:r,sp:o}}),ec=new Ce(new Xr(6,3),new fn);lr[2].m.add(ec);var Ji=lr[0].m,En=(n,e,t)=>{let i=new bl(n,e,t);return i.frustumCulled=!1,i.instanceMatrix.setUsage($h),Ht.add(i),i},x0=1500,we=new $t,rf=[[so(mn?9:32,3),16,1],[so(mn?9:32,41),16,1],[so(mn?3:11,77),90,0],[so(mn?3:10,15),90,0]].map(([n,e,t])=>({big:t,m:En(n,jd,e),r:Array.from({length:e},()=>({}))})),Db=Cm(),Ub={big:1,wreck:1,m:En(Db,ar,mn?12:34),r:Array.from({length:mn?12:34},()=>({}))};rf.push(Ub);var Nb=43,of=52,[Fb,Bb]=Pm(Nb,of),Um=En(Fb,ar,8),Nm=En(Bb,Dn(),8),[Ob,zb]=Im(),Fm=En(Ob,ar,30),Bm=En(zb,Dn(),30),fc=En(so(mn?12:30,61),jd,12),Ts=Array.from({length:3},()=>({on:!1,beams:[],rocks:[]})),kb=(()=>{let n=new mo;return n.box(0,0,0,1,.22,.7,5591628).box(.3,.16,.1,.4,.2,.5,3815477,1,.5).box(-.3,-.1,-.2,.5,.12,.9,8007452,1,-.4),n.done()})(),af=ni?90:220,ad=En(kb,ws,af),Lc=Array.from({length:af},()=>({life:0,p:new L,v:new L,r:[0,0,0],w:[0,0,0],s:1})),Om=0,ld=En((()=>{let n=new mo;return n.tube(0,0,0,.16,.16,1.7,14209732,10).tube(0,0,-1,.02,.16,.4,12728854,10).box(0,0,.7,.9,.05,.4,5591628).box(0,0,.7,.05,.9,.4,5591628),n.done()})(),ws,24),Td=new Yt({transparent:!0,depthWrite:!1,blending:Jn,side:Pn,vertexShader:"attribute float dummy;varying vec2 u;varying vec3 c;void main(){u=uv*2.-1.;c=instanceColor;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;varying vec3 c;void main(){float r=length(u);float a=smoothstep(.62,.95,r)*(1.-smoothstep(.95,1.,r));gl_FragColor=vec4(c*a,1.);}"});Td.vertexShader=Td.vertexShader.replace("attribute float dummy;","");var to=En(new zr(2,2),Td,14),lf=Array.from({length:14},()=>({t:9,p:new L,s:1,c:new ye}));to.setColorAt(0,new ye(0,0,0));var zm=0,km=Rm(),cf=[0,1].map(()=>{let n=new Xt;return n.add(new Ce(km[0],ar),new Ce(km[1],Dn())),Ht.add(n),{m:n,s:-1e9}}),Ss=new Xt,aa=[],_s=En(new _n(1,1,1),new fn,26),Hb=Array.from({length:26},(n,e)=>({t:e*.13,d:.5,a:new L,b:new L,red:0}));Ht.remove(_s);Ss.add(_s);Ht.add(Ss);_s.setColorAt(0,new ye(1,1,1));for(let n=0;n<2;n++){let[e,t]=sd(n);for(let i=0;i<4;i++){let s=new Xt,r=[[-900,230,0],[-640,420,-500],[-1250,60,-300],[-820,-160,300]][i];s.add(new Ce(e,ar),new Ce(t,Dn())),s.position.set(n?-r[0]*1.05+60:r[0],r[1]+(n?60:0),r[2]),s.scale.setScalar([190,120,150,110][i]),s.rotation.set(Ge(-.15,.15),(n?1:-1)*(yt/2-.5)+Ge(-.3,.3),Ge(-.15,.15)),Ss.add(s),aa.push({m:s,side:n})}}var v0={shield:["\u0429\u0438\u0442","#59b4ff","\u043F\u0440\u0438\u043C\u0435\u0442 \u043E\u0434\u0438\u043D \u0443\u0434\u0430\u0440",20],triple:["\u0422\u0440\u043E\u0439\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B","#ff9a3c","\u0438 \u043F\u0443\u0448\u043A\u0438 \u043D\u0435 \u0433\u0440\u0435\u044E\u0442\u0441\u044F",9],slow:["\u0417\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u0438\u0435","#c58cff","\u0432\u0440\u0435\u043C\u044F \u0442\u0435\u0447\u0451\u0442 \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435",6]},Hm=Object.fromEntries(Object.entries(v0).map(([n,[,e]])=>{let t=new Xt,i=new ye(e),s=new Ce(new Xr(1.1,0),new fn({color:i.clone().multiplyScalar(1.9)})),r=new Ce(new Mi(2.5,.16,6,28),new fn({color:i.clone().multiplyScalar(1.2)})),o=r.clone();return o.rotation.x=yt/2,t.add(s,r,o),[n,t]})),Dc=Array.from({length:6},()=>{let n=new Xt,e={};for(let t in Hm)e[t]=Hm[t].clone(),n.add(e[t]);return n.visible=!1,Ht.add(n),{m:n,o:e,on:!1}}),pc=new Yt({transparent:!0,depthWrite:!1,blending:Jn,side:Pn,uniforms:{c:{value:new ye},k:{value:0}},vertexShader:"varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 n,v;uniform vec3 c;uniform float k;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*pow(f,5.)*.55*k,1.);}"}),ga=new Ce(new xt(1,32,20),pc);ga.scale.set(7.6,2.9,5.6);ga.visible=!1;Ct.add(ga);var $i=new Ce(new xt(1,40,24),pc.clone());$i.visible=!1;Ht.add($i);$i.material.uniforms.c.value.setRGB(3,.8,1.4);var la=En(new _n(1,1,1),new fn({color:new ye(9,7,14)}),40);la.visible=!1;var y0=60,no=En(so(mn?5:14,120),jd,y0),Wn=Array.from({length:y0},()=>({s:-1e9,hp:0,on:!1,rx:0,ry:0})),_0=70,ca=En(new Dl(1,0).scale(.8,1.35,.8),new Si({color:3528703,emissive:1619199,emissiveIntensity:2.2,roughness:.15,metalness:.1,flatShading:!0}),_0),Ma=Array.from({length:_0},()=>({on:!1,s:0,x:0,y:0})),b0=new _n(.32,.32,9),uf=120,cd=En(b0,new fn({color:new ye(1.6,6,8)}),uf),Vm=En(b0,new fn({color:new ye(9,1.1,.5)}),uf),M0=()=>Array.from({length:uf},()=>({on:!1,p:new L,v:new L,life:0})),lo=M0(),Sa=M0(),mc=5e3,S0=new mt,bs={};for(let[n,e]of[["position",3],["vel",3],["inf",4],["col",3]])bs[n]=new Bt(new Float32Array(mc*e),e).setUsage($h),S0.setAttribute(n,bs[n]);bs.inf.array.fill(-99);var hf=new Gr(S0,new Yt({transparent:!0,depthWrite:!1,blending:Jn,uniforms:{uTime:cn.time,h:cn.h={value:800}},vertexShader:`attribute vec3 vel,col;attribute vec4 inf;uniform float uTime,h;varying vec3 c;void main(){float t=uTime-inf.x,l=t/inf.y;
    if(l<0.||l>1.){gl_Position=vec4(9.);gl_PointSize=0.;return;}
    vec3 p=position+vel*(1.-exp(-inf.w*t))/inf.w;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;
    gl_PointSize=min(inf.z*(1.-l*.6)*h/max(-m.z,1.),h*.25);c=col*(1.-l)*(1.-l);}`,fragmentShader:"varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*pow(max(1.-r,0.),2.),1.);}"}));hf.frustumCulled=!1;Ht.add(hf);var Zs=0,ua=-1,tc=0;function Ms(n,e,t,i,s,r,o,a,l,c,u,h){Mn.part&&(ua<0&&(ua=Zs),bs.position.setXYZ(Zs,n,e,t),bs.vel.setXYZ(Zs,i,s,r),bs.inf.setXYZW(Zs,cn.time.value,o,a,l),bs.col.setXYZ(Zs,c,u,h),Zs=(Zs+1)%mc,tc++)}function Vb(){if(tc){for(let n of Object.values(bs)){n.clearUpdateRanges();let e=n.itemSize,t=nt(tc,mc);ua+t<=mc&&n.addUpdateRange(ua*e,t*e),n.needsUpdate=!0}ua=-1,tc=0}}var di=new L;function go(n,e,t,i){let s=ot(50+e*16);for(let r=0;r<s;r++){di.set(Z(-1,1),Z(-1,1),Z(-1,1)).normalize().multiplyScalar(Z(6,26)*(1+e*.16));let o=Z(1,5);Ms(n.x,n.y,n.z,di.x,di.y,di.z+t,Z(.4,1.5),Z(.5,1.6)*(1+e*.1),1.3,o*1.3,o*.55,o*.16)}for(let r=0;r<12;r++)Ms(n.x,n.y,n.z,Z(-8,8),Z(-8,8),Z(-8,8)+t,Z(.25,.6),5+e*2.2,2,1.6,.7,.22);if(uc.position.copy(n),uc.intensity=900+e*350,Gb(n,5+e*5,3,1.3,.5),i)for(let r=0;r<(ni?6:12)+e*(ni?1:2);r++){let o=Lc[Om=(Om+1)%af];di.set(Z(-1,1),Z(-1,1),Z(-1,1)).normalize(),o.p.copy(n).addScaledVector(di,1+e*.4),o.v.copy(di).multiplyScalar(Z(8,34)*(1+e*.08)),o.v.z+=t*Z(.85,1.05),o.life=o.max=Z(1,2.4),o.s=Z(.35,1.2)*(1+e*.12),o.r=[Z(6),Z(6),Z(6)],o.w=[Z(-9,9),Z(-9,9),Z(-9,9)],o.hot=r%3===0}}var Gb=(n,e,t,i,s)=>{let r=lf[zm=(zm+1)%14];r.t=0,r.p.copy(n),r.s=e,r.c.setRGB(t,i,s)},jn=(n,e,t=10,i=1.4,s=3.4,r=4)=>{for(let o=0;o<t;o++)Ms(n.x,n.y,n.z,Z(-22,22),Z(-22,22),Z(-14,26)+e,Z(.15,.5),Z(.4,1.1),2,i,s,r)},Qi=220,gc=new Yt({transparent:!0,depthWrite:!1,blending:Jn,uniforms:{cp:{value:new L},st:{value:1},al:{value:1}},vertexShader:`attribute float e;uniform vec3 cp;uniform float st;varying float a;void main(){vec3 p=mod(position-cp,${Qi}.)-${Qi/2}.;p.z+=e*st;vec4 m=vec4(mat3(viewMatrix)*p,1.);a=(1.-e*.9)*smoothstep(${Qi/2}.,40.,length(p))*smoothstep(4.,14.,length(p.xy));gl_Position=projectionMatrix*m;}`,fragmentShader:"varying float a;uniform float al;void main(){gl_FragColor=vec4(vec3(.8,.9,1.)*a*al,1.);}"});{let e=[],t=[];for(let r=0;r<700;r++){let o=[Z(Qi),Z(Qi),Z(Qi)];e.push(...o,...o),t.push(0,1)}let i=new mt;i.setAttribute("position",new ze(e,3)),i.setAttribute("e",new ze(t,1));let s=new El(i,gc);s.frustumCulled=!1,Ht.add(s),Ht.dust=s}var Mn={mat:1,fog:1,bloom:1,part:1,blur:1},Wb=new kr(-1,1,1,-1,0,1),E0=new mt;E0.setAttribute("position",new ze([-1,-1,0,3,-1,0,-1,3,0],3));var df=new Ce(E0),w0=new ps;df.frustumCulled=!1;w0.add(df);var cr=(n,e,t)=>new Yt({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;"+n,...t}),Js=(n,e)=>{df.material=n,An.setRenderTarget(e),An.render(w0,Wb)},$e=n=>({value:n}),Ad=()=>$e(new st),wi,ha,ro,xc,vc,Ti=[],co=cr(`precision highp sampler3D;uniform sampler2D dT;uniform sampler3D n3;uniform mat4 iv;uniform vec3 ro,sun,flo,fhi;uniform float k,fr,fl;
  float dn(vec3 p){float a=texture(n3,p*.004).r,b=texture(n3,p*.012+.3).r;return smoothstep(.45,.8,a*.7+b*.38);}
  void main(){float d=texture2D(dT,u).r;vec4 h=iv*vec4(u*2.-1.,d*2.-1.,1.);vec3 v=h.xyz/h.w;float L=min(length(v),1000.);v=normalize(v);
    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.137));
    float T=1.,ph=pow(max(dot(v,sun),0.),3.);vec3 S=vec3(0.);float up=smoothstep(-.35,.5,v.y);
    vec3 far=mix(flo,fhi,up)*(1.+fl*.5)+vec3(.35,.2,.1)*ph;
    for(int i=0;i<STEPS;i++){float a=(float(i)+j)/float(STEPS),t=a*a*L,dt=2.*a*L/float(STEPS);vec3 p=ro+v*t;float q=dn(p);
      float s=(q*.0046+.0008*smoothstep(80.,700.,t))*smoothstep(10.,80.,t)*k;float lit=clamp(.55+(q-dn(p+sun*26.))*1.1,.25,1.3);
      float e=exp(-s*dt);S+=T*(1.-e)*far*(.08+lit*.95);T*=e;}
    gl_FragColor=vec4(S,T);}`,{dT:$e(null),n3:$e(bb),iv:Ad(),ro:$e(new L),sun:$e(ji),k:$e(1),fr:$e(0),flo:pi.flo,fhi:pi.fhi,fl:Rc},{defines:{STEPS:12}}),Gm=cr(`uniform sampler2D dT;uniform vec2 px,ts;uniform float fr,near,far;
  float lin(float d){return near*far/(far-d*(far-near));}vec3 vp(vec2 q){float z=lin(texture2D(dT,q).r);return vec3((q*2.-1.)*ts*z,z);}
  void main(){vec3 p=vp(u);if(p.z>240.){gl_FragColor=vec4(1.);return;}
    vec3 a=vp(u+vec2(px.x,0.))-p,b=p-vp(u-vec2(px.x,0.)),c=vp(u+vec2(0.,px.y))-p,d=p-vp(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));if(n.z>0.)n=-n;
    float R=clamp(p.z*.05,.6,4.5),rs=min(R/p.z/ts.y*.5,.12),o=0.,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.113))*6.283;
    for(int i=0;i<AS;i++){float f=(float(i)+.5)/float(AS),t=j+float(i)*2.39996;vec3 v=vp(u+vec2(cos(t)*ts.y/ts.x,sin(t))*f*rs)-p;float l=length(v);o+=max(dot(v,n)/max(l,1e-3)-.12,0.)*(1.-smoothstep(R*.3,R*1.5,l));}
    float A=pow(clamp(1.-o/float(AS)*2.3,0.,1.),1.5);gl_FragColor=vec4(vec3(mix(A,1.,smoothstep(110.,240.,p.z))),1.);}`,{dT:$e(null),px:$e(new fe),ts:$e(new fe),fr:$e(0),near:$e(.5),far:$e(9e3)},{defines:{AS:14}}),Wm=cr(`uniform sampler2D s,dT;uniform vec2 c;uniform float fr;void main(){vec2 d=(c-u)*.8/float(24);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.211)),a=0.,w=1.;vec2 p=u+d*j;
  for(int i=0;i<24;i++){vec2 q=clamp(p,.001,.999);a+=step(.9985,texture2D(dT,q).r)*w*min(dot(texture2D(s,q).rgb,vec3(.4)),1.2);w*=.955;p+=d;}gl_FragColor=vec4(vec3(a/24.),1.);}`,{s:$e(null),dT:$e(null),c:$e(new fe),fr:$e(0)}),vs=cr(`uniform sampler2D s,f,ao,ry;uniform vec3 rc;uniform float hq;uniform vec2 px;uniform float k;void main(){vec4 a=vec4(0.);
  for(int i=0;i<4;i++)a+=texture2D(f,u+px*(vec2(i&1,i>>1)*2.-1.)*.75)*.25;a=mix(vec4(0.,0.,0.,1.),a,step(.001,k));
  vec3 c0=texture2D(s,u).rgb;if(hq>0.){float o=0.;for(int i=0;i<4;i++)o+=texture2D(ao,u+px*(vec2(i&1,i>>1)-.5)*1.1).r*.25;c0*=mix(o,1.,smoothstep(.9,2.5,max(c0.r,max(c0.g,c0.b))));float y=0.;for(int i=0;i<9;i++)y+=texture2D(ry,u+px*2.6*(vec2(i%3,i/3)-1.)).r;a.rgb+=rc*y/9.;}
  gl_FragColor=vec4(min(c0*a.a+a.rgb,vec3(24.)),1.);}`,{ao:$e(null),ry:$e(null),rc:$e(new L),hq:$e(or?1:0),s:$e(null),f:$e(null),px:$e(new fe),k:$e(1)}),Wl=cr(`uniform sampler2D s;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(s,u).rgb*.25;
  for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=texture2D(s,u+o*px).rgb*.125+texture2D(s,u+(i<2?vec2(o.x,0.):vec2(0.,o.x))*px*2.).rgb*.0625;}
  if(th>0.){float l=max(c.r,max(c.g,c.b));c*=max(l-th,0.)/max(l,1e-4);c/=1.+l*.08;}gl_FragColor=vec4(c,1.);}`,{s:$e(null),px:$e(new fe),th:$e(0)}),ud=cr(`uniform sampler2D s;uniform vec2 px;void main(){vec3 c=texture2D(s,u).rgb*.25;
  for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;c+=texture2D(s,u+o*px).rgb*.0625+texture2D(s,u+(i<2?vec2(o.x,0.):vec2(0.,o.x))*px).rgb*.125;}gl_FragColor=vec4(c*.85,1.);}`,{s:$e(null),px:$e(new fe)},{blending:Jn,transparent:!0}),Xl=cr(`uniform sampler2D s,b,dT;uniform mat4 iv,pv;uniform float bl,mb,gr,near,far,fr,asp,hurt;
  float lin(float d){return near*far/(far-d*(far-near));}
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){float d=texture2D(dT,u).r;vec3 c=texture2D(s,u).rgb;
    if(mb>0.&&lin(d)>27.){vec4 h=iv*vec4(u*2.-1.,d*2.-1.,1.);h/=h.w;vec4 q=pv*vec4(h.xyz,1.);vec2 vel=(u-(q.xy/q.w*.5+.5))*mb;float l=length(vel);vel*=min(l,.055)/max(l,1e-5);
      float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+fr*.17))-.5,w=1.;
      for(int i=0;i<TAPS;i++){vec2 x=u+vel*((float(i)+.5+j)/float(TAPS)-.5);float o=step(26.,lin(texture2D(dT,x).r));c+=texture2D(s,x).rgb*o;w+=o;}c/=w;}
    c+=texture2D(b,u).rgb*bl;vec2 e=(u-.5)*vec2(min(asp,1.4),1.);float vg=1.-dot(e,e)*1.25;
    vec3 g=c*vg*1.42;float l=dot(g,vec3(.2126,.7152,.0722));g=mix(vec3(l),g,1.);g*=mix(vec3(.86,1.,1.13),vec3(1.07,1.,.92),smoothstep(.02,.5,l));
    c=mix(c*.9,g,gr);c=aces(c);c=pow(c,vec3(1./2.2));c=mix(c,smoothstep(0.,1.,c),.5*gr);
    c+=(fract(52.98*fract(dot(gl_FragCoord.xy+fr*7.,vec2(.0671,.00584))))-.5)*.018;gl_FragColor=vec4(c,1.);}`,{s:$e(null),b:$e(null),dT:$e(null),iv:Ad(),pv:Ad(),bl:$e(1),mb:$e(1),gr:$e(1),near:$e(.5),far:$e(9e3),fr:$e(0),asp:$e(1),hurt:$e(0)},{defines:{TAPS:mn?4:8}}),Hn=1,qi=1,hi=1;function uo(){let n=innerWidth,e=innerHeight;if(!n||!e)return;let t={low:.6,mid:.85,high:1.4,auto:mn?.8:ni?1:1.2}[Ye.q]||1,i=Je(n,e),s=nt(devicePixelRatio||1,2,1*t*(i<1e3?1.9:1))*(Ye.q==="auto"?Hn:1);An.setPixelRatio(s),An.setSize(n,e,!1),qi=Je(2,ot(n*s)),hi=Je(2,ot(e*s));for(let l of[wi,ha,ro,xc,vc,...Ti])l&&(l.depthTexture&&l.depthTexture.dispose(),l.dispose());let r={type:Xs,depthBuffer:!1,minFilter:Tn,magFilter:Tn};wi=new yn(qi,hi,{...r,depthBuffer:!0,samples:Ye.q==="low"||mn?0:4}),wi.depthTexture=new Hr(qi,hi,Vi),ha=new yn(qi,hi,r);let o=mn?4:2;ro=new yn(Je(1,qi/o|0),Je(1,hi/o|0),r),or&&(xc=new yn(Je(1,qi>>1),Je(1,hi>>1),r),vc=new yn(Je(1,qi>>2),Je(1,hi>>2),r)),Ti=[];for(let l=1;l<=(mn?5:6);l++)Ti.push(new yn(Je(1,qi>>l),Je(1,hi>>l),r));Pe.aspect=n/e,cn.px.value=Je(1,hi/900),cn.h.value=hi*.9;let a=Ye.q==="low"?7:mn?9:Ye.q==="high"?28:20;co.defines.STEPS!==a&&(co.defines.STEPS=a,co.needsUpdate=!0)}addEventListener("resize",uo);var ta=new L,hd=new st,dd=new st,Xm=new st,qm=new st,fd=new st,Rd=1,na=0,xo=!0;function Xb(n){let e=g.mode==="hangar"&&ce.scene,t=e?ce.scene:Ht;na++,Vb(),Pe.updateMatrixWorld(),_o.position.copy(Pe.position),gc.uniforms.cp.value.set(Pe.position.x%Qi,Pe.position.y%Qi,Pe.position.z%Qi),hf.visible=Ht.dust.visible=Mn.part>0,cn.mat.value=Mn.mat,An.setRenderTarget(wi),An.clear(),An.render(t,Pe),Xm.extractRotation(Pe.matrixWorld);let i=Xm.clone().transpose();fd.multiplyMatrices(Pe.projectionMatrix,i).invert(),xo&&(ta.copy(Pe.position),hd.copy(i),dd.copy(Pe.projectionMatrix),xo=!1),qm.makeTranslation(Pe.position.x-ta.x,Pe.position.y-ta.y,Pe.position.z-ta.z),Xl.uniforms.pv.value.multiplyMatrices(dd,hd).multiply(qm),Xl.uniforms.iv.value.copy(fd),co.uniforms.iv.value.copy(fd);let s=co.uniforms;if(s.ro.value.set(Pe.position.x%250,Pe.position.y%250,Pe.position.z%250),s.dT.value=wi.depthTexture,s.k.value=e?0:Mn.fog*Rd,s.fr.value=na%64,Mn.fog>.001&&!e&&Js(co,ro),or){let o=Gm.uniforms,a=Math.tan(Pe.fov*yt/360);o.dT.value=wi.depthTexture,o.px.value.set(1/qi,1/hi),o.ts.value.set(a*Pe.aspect,a),o.fr.value=na%64,Js(Gm,xc);let l=Wm.uniforms;Ks.copy(ji).multiplyScalar(4e3).add(Pe.position).project(Pe),l.c.value.set(Et(Ks.x*.5+.5,-.2,1.2),Et(Ks.y*.5+.5,-.2,1.25)),l.s.value=wi.texture,l.dT.value=wi.depthTexture,l.fr.value=na%64,Js(Wm,vc),vs.uniforms.ao.value=xc.texture,vs.uniforms.ry.value=vc.texture,vs.uniforms.rc.value.copy(pi.sun.value).multiplyScalar(e?0:.32)}if(vs.uniforms.s.value=wi.texture,vs.uniforms.f.value=ro.texture,vs.uniforms.k.value=e?0:Mn.fog,vs.uniforms.px.value.set(1/ro.width,1/ro.height),Js(vs,ha),Mn.bloom>.001){let o=ha;Ti.forEach((a,l)=>{Wl.uniforms.s.value=o.texture,Wl.uniforms.px.value.set(1/o.width,1/o.height),Wl.uniforms.th.value=l?0:1.15,Js(Wl,a),o=a});for(let a=Ti.length-1;a>0;a--)ud.uniforms.s.value=Ti[a].texture,ud.uniforms.px.value.set(1/Ti[a].width,1/Ti[a].height),Js(ud,Ti[a-1])}let r=Xl.uniforms;r.s.value=ha.texture,r.b.value=Ti[0].texture,r.dT.value=wi.depthTexture,r.bl.value=Mn.bloom*.2,r.mb.value=e?0:Mn.blur*Et(.011/Je(n,.004),.2,1.3)*(g.boosting?1.7:1),r.gr.value=Mn.blur,r.fr.value=na%64,r.asp.value=Pe.aspect,Js(Xl,null),ta.copy(Pe.position),hd.copy(i),dd.copy(Pe.projectionMatrix)}var tt,ia,nr,yc,es,ys,Ym,ho={},$s={},T0=()=>{Ye.sound=Ye.vs>0,Ye.music=Ye.vm>0,nr&&(nr.gain.value=1.1*(Ye.vs/100)**1.6,yc.gain.value=1.3*(Ye.vm/100)**1.6)};function ur(){if(tt){tt.resume();return}try{tt=new(window.AudioContext||window.webkitAudioContext);let n=tt.createDynamicsCompressor();if(n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,ia=tt.createGain(),ia.gain.value=.95,ia.connect(n).connect(tt.destination),nr=tt.createGain(),yc=tt.createGain(),T0(),nr.connect(ia),yc.connect(ia),!Ym){Ym=1;let e=(t,i)=>{let s=document.createElement("script");s.src=t,s.onload=i,document.head.append(s)};e((window.SND_BASE||"")+"sound.js",()=>e((window.SND_BASE||"")+"music.js",qb))}}catch{tt=null}}async function qb(){let n=async i=>{let s=atob(SND.d[i]),r=new Uint8Array(s.length);for(let o=0;o<s.length;o++)r[o]=s.charCodeAt(o);delete SND.d[i],ho[i]=await tt.decodeAudioData(r.buffer)},e=Object.keys(SND.d).filter(i=>!SND.loop[i]);await Promise.all(e.map(n)),ys=tt.createBufferSource(),ys.buffer=ho.eng,ys.loop=!0,ys.loopStart=.1,ys.loopEnd=4.1,es=tt.createGain(),es.gain.value=0,ys.connect(es).connect(nr),ys.start();let t=(i,s)=>{let r=tt.createBufferSource(),o=tt.createGain();r.buffer=ho[i],r.loop=!0,r.loopStart=.4,r.loopEnd=.4+SND.loop[i],o.gain.value=0,r.connect(o).connect(yc),r.start(s,.4),$s[i]=o};await n("menu"),t("menu",tt.currentTime+.05),await Promise.all(["calm","war"].map(n));{let i=tt.currentTime+.1;t("calm",i),t("war",i)}await n("boss"),t("boss",tt.currentTime+.05)}var Zm={};function Ze(n,e=1,t=1,i=0){if(!tt||!Ye.sound||!ho[n]||n!=="ui"&&n!=="buy"&&!(n==="ring"&&g.mode!=="play")&&!["play","dead","hangar"].includes(g.mode))return;let s=tt.currentTime;if(s-(Zm[n]||0)<.03)return;Zm[n]=s;let r=tt.createBufferSource(),o=tt.createGain();if(r.buffer=ho[n],r.playbackRate.value=t*(g.slow>0&&g.mode==="play"?.75:1),o.gain.value=e,r.connect(o),i&&tt.createStereoPanner){let a=tt.createStereoPanner();a.pan.value=Et(i,-1,1),o.connect(a).connect(nr)}else o.connect(nr);r.start()}var ff=(n,e)=>{let t=n.x-Ct.position.x;return[e,.9+Rt()*.22,Et(t/45,-.8,.8)]};function Uc(){if(!$s.menu)return;let n=g.mode==="play"||g.mode==="dead",e=!!g.boss,t=ei.some(s=>s.on&&s.s<g.s+400)||Wn.some(s=>s.on&&s.k&&s.s<g.s+250)||_c(g.s,20),i={menu:g.mode==="menu"||g.mode==="hangar"?.9:0,calm:n&&!e?.85:g.mode==="over"||g.mode==="pause"?.4:0,war:n&&!e?t?.9:g.sector>1?.3:.12:0,boss:n&&e?.95:0};for(let s in $s)$s[s].w!==i[s]&&($s[s].w=i[s],$s[s].gain.setTargetAtTime(i[s],tt.currentTime,i[s]>.5?.5:1.1))}var Zt=n=>60*Qe(n*.0021)+30*Qe(n*.0047+1),on=n=>35*Qe(n*.0026+2),g={mode:"menu",s:0,ox:0,oy:0,vx:0,vy:0,v:75,hp:100,en:100,score:0,combo:0,sector:1,passed:0,boosting:!1,inv:0,cd:0,shake:0,lockT:0,target:null,spawnT:3,nextGate:0,boss:null,side:1,hurt:0,kills:0,daily:""};Tc=!0;var vo=8,js=38,Dt={};function Yb(){let n=mi(),e=g.daily?{hp:0,dmg:0,cool:0,en:0,mag:0}:_a(n);Dt={hp:n.hp+e.hp*15,dmg:n.dmg*(1+e.dmg*.2),turn:n.turn,v:n.v,tank:60*n.en*(1+e.en*.15),en:n.en,heat:7*n.heat*(1-e.cool*.08),mag:3.6+e.mag*2.6}}var Yi=(n,e=new L)=>e.set(Zt(n.s)+n.x,on(n.s)+n.y,-n.s),A0=n=>g.daily?1+ot(Je(0,n/260-1)/vo):g.sector,pd=0,_c=(n,e=0)=>Ts.some(t=>t.on&&n>t.s0-e&&n<t.s1+e),Jm=(()=>{fc.geometry.computeBoundingBox();let n=fc.geometry.boundingBox;return Je(n.max.y,-n.min.y)})();function R0(n,e,t){let i=e>=2&&n%7===4,s=e>=2&&n%7===0;if(!i&&!s)return;let r=Ts.find(a=>!a.on),o={on:!(g.boss||!g.daily&&g.sector%3===0&&g.passed>5),tun:i,s0:t+26,s1:t+26+(i?of*4:150),beams:[],rocks:[],hit:!1,ent:!1,paid:!1};if(i)for(let a=0;a<3;a++){let l=o.s0+34+a*66,c=Z(-10,10),u=Z(-10,10),h=Z(yt),m=a===0?0:ot(Z(4)),d=(v,x,p,f,y=0)=>o.beams.push({s:l,x:c+v,y:u+x,w:94,h:p,a:f,spin:y,done:!1});if(m===0)d(0,0,9+e*.3,h);else if(m===1)d(0,0,7,h),d(0,0,7,h+yt/2);else if(m===2){let v=Je(19,28-e)/2+17;d(-Qe(h)*v,en(h)*v,34,h),d(Qe(h)*v,-en(h)*v,34,h)}else d(0,0,7.5,h,Z(.012,.02)*(Z()<.5?-1:1))}else{let a=Z(-12,12),l=Z(-12,12);for(let c=0;c<2;c++){let u=c===1,h=u?yt/2+Z(-.3,.3):Z(yt),m=u?Je(7,9-e*.2):Je(12,17-e*.4);u&&(a=Et(a+Z(-7,7),-12,12),l=Et(l+Z(-7,7),-12,12));for(let d of[-1,1])o.rocks.push({s:o.s0+24+c*92,a:h,x:a-Qe(h)*d*(m+52*Jm*(u?.93:1)),y:l+en(h)*d*(m+52*Jm*(u?.93:1)),rz:h+(d>0?yt:0),done:!1,cx:a,cy:l,g:m,nar:u})}}r&&Object.assign(r,o)}function Zb(n,e,t){let i=0,s=0,r=0,o=!1,a=[1,0];for(let l of Ts)if(l.on){if(l.s1<g.s-60){l.on=!1;continue}if(!l.ent&&g.s>l.s0-130&&(l.ent=!0,e&&ir(ts(),l.tun?"\u0412\u043D\u0443\u0442\u0440\u0438 \u0433\u0438\u0433\u0430\u043D\u0442\u0430":"\u0423\u0449\u0435\u043B\u044C\u0435",l.tun?"\u043E\u0431\u043B\u0435\u0442\u0430\u0439 \u0431\u0430\u043B\u043A\u0438":ni||va?"\u043F\u0440\u043E\u0439\u0434\u0438 \u0443\u0437\u043A\u0443\u044E \u0449\u0435\u043B\u044C \u0431\u043E\u043A\u043E\u043C":"\u0437\u0430\u0436\u043C\u0438 Q \u0438 \u043F\u0440\u043E\u0439\u0434\u0438 \u0449\u0435\u043B\u044C \u0431\u043E\u043A\u043E\u043C",2.6)),l.tun)for(let c=0;c<4;c++){let u=l.s0+of*(c+.5);we.position.set(Zt(u),on(u),-u),we.rotation.set(Math.atan2(on(u+5)-on(u-5),10),-Math.atan2(Zt(u+5)-Zt(u-5),10),c%2*.26),we.scale.setScalar(1),we.updateMatrix(),Um.setMatrixAt(i,we.matrix),Nm.setMatrixAt(i++,we.matrix)}for(let c of l.beams){let u=c.a+c.spin*(c.s-g.s);if(we.position.set(Zt(c.s)+c.x,on(c.s)+c.y,-c.s),we.rotation.set(0,0,u),we.scale.set(c.w,c.h,7),we.updateMatrix(),Fm.setMatrixAt(s,we.matrix),Bm.setMatrixAt(s++,we.matrix),!c.done&&g.s>c.s-5){c.done=g.s>c.s+4;let h=g.ox-c.x,m=g.oy-c.y,d=-h*Qe(u)+m*en(u);!t&&e&&Gt(d)<c.h/2+1.5?(c.done=!0,g.inv<=0&&(l.hit=!0),oo(26),jn(Ct.position,-g.v*.6,50,5,2.2,.6)):c.done&&e&&Gt(d)<c.h/2+6&&fi("near",1)}}for(let c of l.rocks)if(c.nar&&c.s>g.s&&c.s-g.s<230&&(o=!0),we.position.set(Zt(c.s)+c.x,on(c.s)+c.y,-c.s),we.rotation.set(0,0,c.rz),we.scale.set(96,52,56),we.updateMatrix(),fc.setMatrixAt(r++,we.matrix),!c.done&&g.s>c.s-20){c.done=g.s>c.s+18;let u=-(g.ox-c.cx)*Qe(c.a)+(g.oy-c.cy)*en(c.a),h=Gt(Qe(g.roll-c.a));e&&c.nar&&!c.hit&&!c.paid&&g.s>c.s+6&&(c.paid=!0,h<.5&&!t&&(fi("edge",1),Ze("ring",.7,1.3))),!t&&e&&Gt(u)>(c.nar?c.g+2-12*h:c.g+2-6*h)&&g.s>c.s-8&&(c.done=!0,c.nar&&l.rocks.forEach(m=>{m.s===c.s&&(m.hit=!0)}),g.inv<=0&&(l.hit=!0),oo(24),jn(Ct.position,-g.v*.6,40,4,2.4,1))}g.s>l.s1&&!l.paid&&(l.paid=!0,e&&!l.hit&&(fi(l.tun?"tun":"slit",2),Ze("pow",.7,.8)))}e&&o!==g.warn&&(g.warn=o,U("edgeB").classList.toggle("need",o));for(let[l,c]of[[Um,i],[Nm,i],[Fm,s],[Bm,s],[fc,r]])l.count=c,l.visible=c>0,l.instanceMatrix.needsUpdate=!0}function Jb(n,e){Lc.forEach((t,i)=>{if(t.life<=0){t.z!==1&&(ad.setMatrixAt(i,er),t.z=1);return}t.z=0,t.life-=n,t.p.addScaledVector(t.v,n);for(let s=0;s<3;s++)t.r[s]+=t.w[s]*n;we.position.copy(t.p),we.rotation.set(...t.r),we.scale.setScalar(t.s*nt(1,t.life*3)),we.updateMatrix(),ad.setMatrixAt(i,we.matrix),t.hot&&t.life>.4&&Ms(t.p.x,t.p.y,t.p.z,Z(-1,1),Z(-1,1),t.v.z*.7,Z(.2,.55),t.s*Z(.7,1.4),2,3,1.1,.3)}),ad.instanceMatrix.needsUpdate=!0,lf.forEach((t,i)=>{t.t+=n;let s=t.t/.55;if(s>1){to.setMatrixAt(i,er);return}we.position.copy(t.p),we.position.z-=g.v*.8*t.t,we.quaternion.copy(Pe.quaternion),we.scale.setScalar(t.s*(1-(1-s)**3)+.1),we.updateMatrix(),to.setMatrixAt(i,we.matrix),to.setColorAt(i,ql.copy(t.c).multiplyScalar((1-s)**2))}),to.instanceMatrix.needsUpdate=to.instanceColor.needsUpdate=!0,cf.forEach((t,i)=>{if(t.s<g.s-260){t.s=t.s<-1e8?g.s+700+i*1300:t.s+2600,t.a=Z(yt*2);let s=(i?1:-1)*Z(.2,.8)+(i?0:yt),r=Z(250,330);t.m.position.set(Zt(t.s)+en(s)*r,on(t.s)+Qe(s)*r*.8,-t.s),t.m.scale.setScalar(Z(85,125)),t.m.rotation.set(Z(-.4,.4),Z(6),Z(-.4,.4))}t.m.rotateY(n*.06)}),Ss.position.copy(Pe.position),Ss.position.y+=60,Ss.position.z-=2700,aa.forEach((t,i)=>{t.m.position.x+=(t.side?-1:1)*n*1.2*(1-i*.1)}),Hb.forEach((t,i)=>{if(t.t+=e,t.t>t.d){t.t=-Rt()*.9,t.d=.35+Rt()*.3,t.red=Rt()<.5?1:0;let o=aa.filter(l=>l.side===t.red),a=aa.filter(l=>l.side!==t.red);t.a.copy(o[Rt()*4|0].m.position),t.b.copy(a[Rt()*4|0].m.position),t.b.x+=(Rt()-.5)*130,t.b.y+=(Rt()-.5)*90,t.boom=Rt()<.35}if(t.t<0){_s.setMatrixAt(i,er);return}let s=t.t/t.d;di.copy(t.b).sub(t.a);let r=di.length();we.position.copy(t.a).addScaledVector(di,s),we.quaternion.setFromUnitVectors(N0,di.divideScalar(r)),s>.85&&t.boom?we.scale.setScalar(26*(1-s)/.15+6):we.scale.set(4,4,90),we.updateMatrix(),_s.setMatrixAt(i,we.matrix),_s.setColorAt(i,s>.85&&t.boom?ql.setRGB(9,5,2):t.red?ql.setRGB(7,1,.5):ql.setRGB(1,3,8))}),_s.instanceMatrix.needsUpdate=_s.instanceColor.needsUpdate=!0}var ql=new ye;function C0(n){let e=g.lx||0,t=g.ly||0,i=Math.round(g.nextGate/260),s=A0(g.nextGate);n.s=g.nextGate,g.nextGate+=260,Wd("g"+i,()=>{let r=Z(yt*2),o=Z(nt(22,5+s*4),nt(34,17+s*4));n.bx=n.x=en(r)*o,n.by=n.y=Qe(r)*o,n.done=!1,n.flash=0,g.lx=n.x,g.ly=n.y,n.amp=s>=5&&Z()<nt(.8,.25+(s-5)*.12)?Z(8,nt(20,9+s)):0,n.ma=Z(yt*2),n.mw=Z(.012,.02);let a=Z(-16,16),l=Z(-12,12),c=i%3===2?["shield","triple","slow"][ot(Z(3))]:"";for(let u=1;u<7;u++){let h=Ma.find(v=>!v.on);if(!h)break;let m=u/7,d=Qe(m*yt);Object.assign(h,{on:!0,s:n.s-260+m*260,x:Pt(e,n.x,m)+a*d,y:Pt(t,n.y,m)+l*d,ph:u})}if(c){let u=Dc.find(h=>!h.on);if(u){Object.assign(u,{on:!0,k:c,s:n.s-110,x:Et(Pt(e,n.x,.58)-a*1.1,-30,30),y:Et(Pt(t,n.y,.58)-l*1.1,-30,30)});for(let h in u.o)u.o[h].visible=h===c}}n.rz=Z(yt),R0(i,s,n.s)}),Yi(n,n.position),n.rotation.set(0,Math.atan2(Zt(n.s-1)-Zt(n.s+1),2),n.rz)}function P0(n,e,t,i){n.s=t;let s=Z(yt*2),r=e?Z(24,95):Z(2,15)*(Rt()<.2?1.8:1),o=e?js+34+r*1.35+Z(0,170):js+14+r+Rt()**1.6*230;n.x=en(s)*o,n.y=Qe(s)*o*.85,we.position.set(Zt(t)+n.x,on(t)+n.y,-t),we.rotation.set(Z(6),Z(6),Z(6)),we.scale.setScalar(i?xa()===2?r*.42:0:e&&xa()===2?r*.6:r),we.updateMatrix()}var xa=()=>(ot((g.sector-1)/3)+(g.daily?+g.daily.slice(-2):0))%4,$b=new ye(4.2,1.35,.5),I0=new ye(1,1,1);no.setColorAt(0,I0);var er=new st().makeScale(0,0,0);function Nc(){Yb(),sf(mi()),Ma.forEach(n=>n.on=!1),g.lx=g.ly=0,g.tally={},g.cry=0,g.maxM=1,g.beat=!1,g.demoBoss=0,Object.assign(g,{s:0,ox:0,oy:0,vx:0,vy:0,v:75,hp:Dt.hp,en:Dt.tank,heat:0,hot:!1,rest:!1,shotT:9,score:0,combo:0,sector:1,passed:0,boosting:!1,inv:1.5,cd:0,shake:0,target:null,lockT:0,spawnT:5,nextGate:260,boss:null,hurt:0,kills:0,hzNext:420,hzNo:0,foeNo:0,bub:0,triple:0,slow:0,ram:0,dash:0,spCd:0,waveT:9,zapT:3,fl:0,told:0}),Dc.forEach(n=>n.on=n.m.visible=!1),$i.visible=la.visible=!1,pf(!0),Ts.forEach(n=>n.on=!1),g.ix=g.iy=g.ax=g.ay=g.roll=g.rv=0,g.side=-1,g.edge=!1,g.stop=g.phase=g.hur=0,g.gi=0,cf.forEach(n=>n.s=-1e9),aa.forEach(n=>{n.x0??(n.x0=n.m.position.x),n.m.position.x=n.x0}),Lc.forEach(n=>n.life=0),lf.forEach(n=>n.t=9),Ic.forEach(C0),ei.forEach(n=>{n.on=n.m.visible=!1}),lr.forEach(n=>n.m.visible=!1),[...lo,...Sa].forEach(n=>n.on=!1),Wn.forEach(n=>n.on=!1);for(let n of rf)n.r.forEach((e,t)=>{P0(e,n.big,Z(n.big?60:0,x0),n.wreck),n.m.setMatrixAt(t,we.matrix)}),n.m.instanceMatrix.needsUpdate=!0;xo=!0,Ct.visible=!0}function pf(n){let e=Ac[xa()];for(let t of qd)n?pi[t].value.set(...e[t]):pi[t].value.lerp(Vn.set(...e[t]),.012);Rd=n?e.k:Pt(Rd,e.k,.012),Qn.color.setRGB(...pi.sun.value)}var $m;function ir(n,e,t="",i=2.6){U("c0").textContent=n,U("c1").textContent=po(e),U("c2").textContent=po(t),U("c1").className=U("c2").className="",clearTimeout($m),i&&($m=setTimeout(()=>{U("c1").className=U("c2").className="off"},i*1e3))}var ts=()=>ne("\u0421\u0435\u043A\u0442\u043E\u0440 {0} \xB7 {1}/{2}",g.sector,nt(g.passed,vo),vo);function oo(n){if(!(g.inv>0||g.mode!=="play"||g.ram>0||g.dash>0||g.phase>0)){if(g.bub>0){g.bub=0,g.inv=.9,rr("\u0429\u0438\u0442 \u043F\u0440\u0438\u043D\u044F\u043B \u0443\u0434\u0430\u0440",""),jn(Ct.position,-g.v,40,1,3,6),Ze("sh",.9);return}g.qclean=0,g.hp-=n,g.inv=.7,g.shake=1,g.hurt=1,oc()>1&&rr("\u041C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D","",!0),g.combo=0,Ze("hit",1),navigator.vibrate&&navigator.vibrate(60),g.hp<=0&&(g.hp=0,go(Ct.position,7,-g.v*.5,1),g.stop=.5,Ze("exb",1),Ct.visible=!1,g.mode="dead",g.deadT=1.9)}}var bo=()=>new Date().toISOString().slice(0,10),sr=()=>H.day.d===bo()?H.day.p:0;function L0(){let n=g.daily||0,e=n?sr():Gn,t=H.riv.filter(s=>s.d===n&&s.p>e).sort((s,r)=>s.p-r.p),i=Je(1,t.length/5);return[...e?[["\u0440\u0435\u043A\u043E\u0440\u0434",e,1]]:[],...t.filter((s,r)=>ot(r/i)!==ot((r-1)/i)).map(s=>[s.n,s.p,0])]}function fi(n,e=0){var a;if(g.mode!=="play")return;let t=oc();g.combo+=e;let i=oc(),s=fa[n][1]*i,r=(a=g.tally)[n]||(a[n]={n:0,p:0});r.n++,r.p+=s,g.score+=s,g.maxM=Je(g.maxM,i),Sn(n),Sn("mult",i),n==="ring"&&Sn("clean",++g.qclean),(n==="boss"||n==="sector")&&Sn("score",g.score),(n==="foe"||n==="ace")&&(g.qk=g.time,g.qkc=0,g.qf=[...g.qf.filter(l=>g.time-l<10),g.time],Sn("foe10",g.qf.length)),n==="cry"&&(g.qt=[...g.qt.filter(l=>g.time-l<5),g.time],Sn("cry5",g.qt.length),g.time-g.qk<5&&Sn("cryK",++g.qkc)),n!=="cry"&&rr(fa[n][0],"+"+Mt(s)),i>t&&(Ze("pow",.4,1.35),Kb(U("mul")));let o=g.goals[0];if(o&&g.score>o[1]){for(;g.goals[0]&&g.score>g.goals[0][1];)g.goals.shift();ir(ts(),o[2]?"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!":ne("\u041E\u0431\u043E\u0433\u043D\u0430\u043B: {0}",o[0]),ne("\u0431\u044B\u043B\u043E {0}",Mt(o[1])),2.6),Ze("sector",.8)}}var Kb=n=>{n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")};function rr(n,e,t){let i=document.createElement("div"),s=document.createElement("b");i.textContent=po(n)+" ",s.textContent=po(e),i.append(s),t&&(i.className="bad");let r=U("feed");for(r.prepend(i);r.children.length>4;)r.lastChild.remove();setTimeout(()=>i.remove(),1900)}function bc(n,e,t,i,s=1){let r=n.find(o=>!o.on);if(r)return r.dmg=s,r.t=null,r.on=!0,r.p.copy(e),r.v.copy(t),r.life=i,r}var De=new L,Vn=new L,bn=new L;function Cd(){let n;return Wd("f"+g.foeNo++,()=>{n=jb()}),n}function jb(){let n=ei.find(t=>!t.on);if(!n)return;let e=g.sector>3&&Z()<nt(.55,.15+g.sector*.04);return Object.assign(n,{on:!0,s:g.s+620,want:Z(90,190),bx:Z(-20,20),by:Z(-15,15),ax:Z(8,20),ay:Z(5,13),w:Z(.5,1.1),ph:Z(6),hp:e?6:3,r:5,ace:e,cd:Z(2,4),life:0,x:0,y:0}),n.m.scale.setScalar(e?1.8:1.6),n.m.children.forEach((t,i)=>t.visible=i>1===e),n.m.visible=!0,n}function Pd(n){n.on=n.m.visible=!1,go(n.m.position,n.ace?4.5:3.2,-g.v*.85,1),g.stop=.07,g.shake=Je(g.shake,.32),Ze("ex"+(Rt()*3|0),...ff(n.m.position,.85)),g.kills++,fi(n.ace?"ace":"foe",1),g.en=nt(Dt.tank,g.en+7)}function Ea(){if(g.mode!=="play"||g.spCd>0)return;let n=mi();if(g.spCd=n.sp[2],Sn("spec"),rr(n.sp[0]+"!",""),n.id==="strizh"){let e=[...ei.filter(t=>t.on&&t.s<g.s+420),...g.boss?[g.boss]:[],...Wn.filter(t=>t.on&&t.s>g.s+25&&t.s<g.s+320).sort((t,i)=>t.s-i.s)];for(let t=0;t<8;t++){De.set((t-3.5)*1.6,.4,0).applyMatrix4(Ct.matrixWorld),e.length?D0(e[t%e.length]):Vn.set((t-3.5)*14,0,-(430+g.v));let i=bc(lo,De,Vn,1.8,3);i&&(i.t=e.length?e[t%e.length]:1,i.v.multiplyScalar(.45),i.v.x+=(t-3.5)*9,i.v.y+=14,i.v.z-=g.v*.5),jn(De,-g.v,4,4,2,.8)}Ze("mis",1)}else if(n.id==="fantom")g.phase=3,Ze("sh",1,.7);else if(n.id==="grom")g.hur=5,g.heat=0,g.hot=!1,Ze("ram",.8,1.4);else if(n.id==="shershen")g.dash=1,g.shake=.5,Ze("boost",1,1.25);else if(n.id==="bastion")g.ram=3,Ze("ram",1);else{g.waveT=0,g.shake=.7,Ze("pulse",1),Sa.forEach(e=>e.on=!1);for(let e of Wn)e.on&&e.s>g.s-5&&e.s<g.s+230&&Id(e);for(let e of ei)e.on&&e.s<g.s+260&&(e.hp-=4,e.hp<=0&&Pd(e));g.boss&&(g.boss.type!==2||g.boss.open)&&(g.boss.hp-=6,g.boss.hp<=0&&F0())}}function Id(n){n.on=!1,Yi(n,bn),go(bn,1.5,0),Ze("ex"+(Rt()*3|0),...ff(bn,.42)),fi(n.k?"met":"rock",1)}function D0(n){let t=Wn.includes(n),i=(n.s-g.s)/(t?430+g.v:430),s=t?n.s:n.s+g.v*i,r=n.x,o=n.y;if(t&&n.k){let a=n.s-g.s-g.v*i;r=n.tx+n.dx*a*n.k,o=n.ty+n.dy*a*n.k}Vn.set(Zt(s)+r,on(s)+o,-s).sub(De).divideScalar(Je(i,.05))}var At={x:0,y:0,fire:!1,boost:!1},pn={},oa=null,Ln=null;addEventListener("keydown",n=>{n.target.tagName==="INPUT"&&n.code!=="Escape"||(pn[n.code]=1,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&g.mode==="play"&&n.preventDefault(),n.code==="KeyE"&&!n.repeat&&Ea(),(n.code==="Escape"||n.code==="KeyP")&&!n.repeat&&Aa())});addEventListener("keyup",n=>{pn[n.code]=0});addEventListener("blur",()=>{for(let n in pn)pn[n]=0;g.mode==="play"&&!window.__test&&Fc()});document.addEventListener("visibilitychange",()=>{document.hidden?(g.mode==="play"&&Fc(),tt&&tt.suspend()):tt&&tt.resume()});var Rs=U("c"),yo=0;Rs.addEventListener("contextmenu",n=>n.preventDefault());Rs.addEventListener("pointerdown",n=>{if(g.mode==="play"){if(ur(),n.pointerType==="mouse"){yo=n.buttons,n.button===1&&(n.preventDefault(),Ea());return}Ln||(Ln={id:n.pointerId,x:n.clientX,y:n.clientY},U("stick").style.left=n.clientX+"px",U("stick").style.top=n.clientY+"px",U("stick").hidden=!1,U("knob").style.transform="")}});addEventListener("pointermove",n=>{if(n.pointerType==="mouse"){yo=n.buttons;let e=nt(innerWidth,innerHeight)*.42;oa=[Et((n.clientX-innerWidth/2)/e,-1,1),Et((innerHeight*.5-n.clientY)/e,-1,1)];return}if(Ln&&Ln.id===n.pointerId){let e=n.clientX-Ln.x,t=n.clientY-Ln.y,i=Qt(e,t),s=52;i>s&&(e*=s/i,t*=s/i),Ln.vx=e/s,Ln.vy=-t/s,U("knob").style.transform=`translate(${e}px,${t}px)`}});for(let n of["pointerup","pointercancel"])addEventListener(n,e=>{e.pointerType==="mouse"&&(yo=e.buttons),Ln&&Ln.id===e.pointerId&&(Ln=null,U("stick").hidden=!0)});var Es={};for(let[n,e]of[["fireB","fire"],["boostB","boost"],["edgeB","edge"]]){let t=U(n);t.addEventListener("pointerdown",i=>{i.preventDefault(),Es[e]=!0,t.classList.add("on");try{t.setPointerCapture(i.pointerId)}catch{}ur()});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,()=>{Es[e]=!1,t.classList.remove("on")})}U("specB").addEventListener("pointerdown",n=>{n.preventDefault(),Ea()});var Ld=!1,Km=!1,Dd=0,Ud=0,Ki=null,Yl=0,md=0;function Qb(){let n=Es.edge||pn.KeyQ,e=0,t=0,i=Es.fire||pn.Space||pn.KeyJ||yo&1,s=Es.boost||pn.ShiftLeft||pn.ShiftRight||yo&2,r=(pn.KeyD||pn.ArrowRight||0)-(pn.KeyA||pn.ArrowLeft||0),o=(pn.KeyW||pn.ArrowUp||0)-(pn.KeyS||pn.ArrowDown||0);if(r||o){let l=Qt(r,o);e=r/l,t=o/l}else Ln&&(e=Ln.vx||0,t=Ln.vy||0);let a=navigator.getGamepads&&[...navigator.getGamepads()].find(l=>l&&l.connected);if(a){let l=h=>Gt(h)<.14?0:h;(l(a.axes[0])||l(a.axes[1]))&&(e=a.axes[0],t=-a.axes[1]),i=i||a.buttons[0]?.pressed||a.buttons[7]?.pressed,s=s||a.buttons[1]?.pressed||a.buttons[6]?.pressed;let c=a.buttons[9]?.pressed;c&&!Ld&&Aa(),Ld=c;let u=a.buttons[2]?.pressed;u&&!Km&&Ea(),Km=u,n=n||a.buttons[4]?.pressed||a.buttons[5]?.pressed}At.x=e,At.y=Ye.invert?-t:t,At.fire=i||Ye.auto&&U0(),At.boost=s,At.edge=n,U("edgeB").classList.toggle("on",!!n)}function U0(){return g.heat>80?g.rest=!0:g.heat<30&&(g.rest=!1),g.lockT>=1&&!g.rest&&!g.hot}var jm=[[[-8,3.2,13],[-11,1.6,8],44],[[-15,5,7],[-17,3,1],42],[[9,6.5,14],[11,3.4,9],44],[[-5,-2.6,13],[-8,-1.2,9],48]];function eM(n,e,t,i){Yl+=i,Yl>9&&(Yl=0,md=(md+1)%jm.length,xo=!0);let[s,r,o]=jm[md],a=Yl/9,l=[0,1,2].map(d=>Pt(s[d],r[d],a)),c=Qt(n.x,n.z),u=-n.z/c,h=n.x/c;l[0]+=Dd*.9,l[1]+=Ud*.6,Pe.position.set(e+u*l[0]-n.x*l[2],t+l[1]-n.y*l[2],-g.s+h*l[0]-n.z*l[2]),Pe.fov=o;let m=Math.tan(o*yt/360);De.set(e,t,-g.s).sub(Pe.position).normalize(),De.applyAxisAngle(Pe.up.set(0,1,0),Math.atan(m*Pe.aspect*.4)),De.y+=m*.1,Pe.lookAt(De.add(Pe.position)),Pe.updateProjectionMatrix(),Pe.updateMatrixWorld()}function Qm(){let n=Ic.filter(s=>!s.done&&s.s>g.s).sort((s,r)=>s.s-r.s)[0],e=0,t=0;n&&(e=(n.x-g.ox)*.09,t=(n.y-g.oy)*.09);let i=Ma.filter(s=>s.on&&s.s>g.s+4).sort((s,r)=>s.s-r.s)[0];i&&i.s-g.s<70&&(!n||n.s-g.s>45)&&(e=(i.x-g.ox)*.12,t=(i.y-g.oy)*.12);for(let s of Wn)s.on&&s.s>g.s&&s.s-g.s<110&&Qt(s.tx-g.ox,s.ty-g.oy)<s.r+7&&(e+=(g.ox-s.tx||.5)*.3,t+=(g.oy-s.ty)*.3);for(let s of Ts)if(s.on){let r=s.beams.find(a=>a.s>g.s&&a.s-g.s<62);if(r){for(let a of s.beams)if(a.s===r.s){let l=a.a,c=-(g.ox-a.x)*Qe(l)+(g.oy-a.y)*en(l),u=a.h/2+5;if(Gt(c)<u){let h=(c<0?-1:1)*(Qt(g.ox-Qe(l)*9*(c<0?-1:1),g.oy+en(l)*9*(c<0?-1:1))>js?-1:1);e=-Qe(l)*h*1.2,t=en(l)*h*1.2}}}let o=s.rocks.find(a=>a.s>g.s-10&&a.s-g.s<100);if(o){let a=-(g.ox-o.cx)*Qe(o.a)+(g.oy-o.cy)*en(o.a);o.nar&&(e=t=0),Gt(a)>(o.nar?1:3)&&(e+=Qe(o.a)*a*.15,t-=en(o.a)*a*.15)}}At.x=Et(e,-1,1),At.y=Et(t,-1,1),At.fire=U0(),At.boost=0,At.edge=Ts.some(s=>s.on&&s.rocks.some(r=>r.nar&&r.s>g.s-12&&r.s-g.s<95))}function tM(n){let e=n,t=g.slow>0&&g.mode==="play";t&&(n*=.5),g.stop>0&&(g.stop-=e,n*=.28);let i=t?1.6:1;cn.time.value+=n;let s=g.mode==="play",r=g.mode==="menu"||g.mode==="hangar",o=g.mode==="dead";s?window.__auto?Qm():Qb():r?(Qm(),g.mode==="hangar"&&(At.x=At.y=At.fire=At.boost=0)):At.x=At.y=At.fire=At.boost=At.edge=0;let a=g.boosting;g.boosting=!!At.boost&&(r||g.en>(g.boosting?0:5)),r&&(g.en=Dt.tank),g.boosting&&!a&&(Ze("boost",.75),g.shake=Je(g.shake,.25)),g.en=Et(g.en+(g.boosting?-26:5*Dt.en)*n,0,Dt.tank);let l=(68+nt(g.sector,14)*4)*Dt.v;g.v=rn(g.v,o?25:g.dash>0?l*3.4:g.boosting?l*2.4:l,g.dash>0?7:g.boosting?2.2:1.6,n);for(let _ of["bub","triple","slow","ram","dash","phase","hur","spCd"])g[_]=Je(0,g[_]-e);g.s+=g.v*n,s&&(rM(n),oM(n)),g.ix=rn(g.ix,At.x,11*i,n),g.iy=rn(g.iy,At.y,11*i,n),g.vx=rn(g.vx,g.ix*44*Dt.turn*i,5.2*Dt.turn*i,n),g.vy=rn(g.vy,g.iy*38*Dt.turn*i,5.2*Dt.turn*i,n),g.ax=rn(g.ax,g.vx,7,n),g.ay=rn(g.ay,g.vy,7,n);let c=!!At.edge&&!o;c&&!g.edge&&(g.side=g.vx>3?-1:g.vx<-3?1:g.side,Ze("boost",.28,1.5)),g.edge=c,g.rv=rn(g.rv,((c?g.side*yt/2:0)-g.roll)*9,13,n),g.roll+=g.rv*n,g.ox+=g.vx*n,g.oy+=g.vy*n;let u=Qt(g.ox,g.oy);u>js&&(g.ox*=js/u,g.oy*=js/u),g.inv=Je(0,g.inv-n),g.shake=Je(0,g.shake-n*1.7),g.hurt=Je(0,g.hurt-n*1.6);let h=Zt(g.s)+g.ox,m=on(g.s)+g.oy,d=(Zt(g.s+5)-Zt(g.s-5))/10,v=(on(g.s+5)-on(g.s-5))/10;Ct.position.set(h,m,-g.s);let x=cn.time.value;Ct.rotation.set(v+g.ay*.011+Qe(x*1.7)*.012,-d-g.ax*.0095,(-g.ax*.015-d*.8)*(1-.75*Gt(g.roll)/(yt/2))+Qe(x*1.3)*.02+g.roll),Ct.updateMatrixWorld();let p=g.dash>0?3:g.boosting?1.9:.8+Et(g.v/400,0,.4),f=1;if(g0.forEach(_=>_.scale.set(_.r,_.r,rn(_.scale.z,p*4.6*Z(.94,1.06),12,n))),dc.uniforms.k.value=p*f,ba.material.color.setScalar(f?.7+p*.5:.02),Pc.intensity=f*13*p,Ct.visible&&Mn.part)for(let _=0;_<(g.boosting?4:1);_++)for(let F of Ql.engs)De.set(F[0]+Z(-.4,.4)*F[3],F[1]+Z(-.4,.4)*F[3],F[2]+1.4).applyMatrix4(Ct.matrixWorld),Ms(De.x,De.y,De.z,Z(-3,3),Z(-3,3),-g.v*.8,Z(.12,.4),Z(.25,.6),1,3,1.3,.4);let y=g.mode==="menu"&&Pe.aspect>1.2;Dd=rn(Dd,y&&oa?oa[0]:0,4,n),Ud=rn(Ud,y&&oa?oa[1]:0,4,n);let M=Pe.aspect<1,b=g.shake*g.shake*.6,P=Qt(d,v,1),A=M?19:15.5,R=M?5.6:4.4,C=M?g.mode==="menu"?-14:0:3.5;bn.set(d/P,v/P,-1/P),Pe.position.set(h-bn.x*A+Z(-b,b),m-bn.y*A+R+Z(-b,b),-g.s-bn.z*A),De.set(h+bn.x*90,m+bn.y*90+C,-g.s+bn.z*90),Pe.up.set(0,1,0),Pe.lookAt(De);let E=(M?66:56)+Et((g.v-l)/l,0,1.4)*5;if(Pe.fov=xo?E:rn(Pe.fov,E,5,n),Pe.updateProjectionMatrix(),Pe.updateMatrixWorld(),y&&eM(bn,h,m,n),Vn.set(M?900:2100,M?1750:1250,-4300),lc.position.copy(Pe.position).add(Vn),f0.uniforms.uC.value.copy(lc.position),gc.uniforms.st.value=-(1+(g.v/75)**1.7*2.6),gc.uniforms.al.value=.28+Et(g.v/260,0,.8),uc.intensity*=ra(-7*n),pf(!1),Eb(h,m,-g.s-70),ga.visible=g.bub>0||g.ram>0||g.dash>0||g.phase>0,Ai.visible=!(g.phase>0)||(x*24|0)%3>0,ga.visible){let _=pc.uniforms.c.value;g.ram>0?_.setRGB(4,1.4,.3):g.dash>0?_.setRGB(3,2.4,.5):g.phase>0?_.setRGB(2.4,.8,5):_.setRGB(.5,1.6,4),pc.uniforms.k.value=.8+Qe(x*9)*.2}if(g.waveT+=n,$i.visible=g.waveT<.7,$i.visible&&($i.position.copy(Ct.position),$i.scale.setScalar(4+g.waveT*330),$i.material.uniforms.k.value=1-g.waveT/.7),g.fl*=ra(-6*n),xa()===3&&(g.zapT-=n,g.zapT<=0)){g.zapT=2.5+Rt()*4,g.fl=1;let _=-g.s-350-Rt()*300,F=Zt(-_)+(Rt()<.5?-1:1)*(80+Rt()*160),$=230;for(let G=0;G<40;G++){let re=F+(Rt()-.5)*42,j=$-11,he=Qt(re-F,11);we.position.set((F+re)/2,($+j)/2,_),we.rotation.set(0,0,Math.atan2(re-F,11)),we.scale.set(1.4,he,1.4),we.updateMatrix(),la.setMatrixAt(G,we.matrix),F=re,$=j}la.instanceMatrix.needsUpdate=!0,Ze("thun",.55)}la.visible=g.fl>.35,Rc.value=g.fl,pd=rn(pd,_c(g.s,30)?1:0,3,n),m0.intensity=.2+pd*1.5+g.fl*.8;for(let _ of rf){let F=!1;_.r.forEach(($,G)=>{$.s<g.s-(_.big?130:45)&&(P0($,_.big,$.s+x0+Z(60),_.wreck),_.m.setMatrixAt(G,we.matrix),F=!0)}),F&&(_.m.instanceMatrix.needsUpdate=!0)}for(;g.hzNext<g.s+900;)Wd("h"+g.hzNo++,()=>{let _=A0(g.hzNext),F=_>=6&&Z()<.16+_*.015,$=_<3?0:nt(.75,.12+(_-2)*.1),G=F?6:nt(1+ot(_/2)+(Z()<.5?1:0),6),re=Z(yt*2);for(let j=0;j<G;j++){let he=Z(yt*2),Oe=Z(0,js-4),et=F||Z()<$,K=F?re+Z(-.2,.2):Z(yt*2),ae=et?Z(.22,nt(.95,.34+_*.05)):0,_e={on:!0,s:g.hzNext+(F?j*13:Z(-20,20)),tx:en(he)*Oe,ty:Qe(he)*Oe,dx:en(K),dy:Qe(K),k:ae,r:Z(3,et?5.5:6.5),hp:et?1:2,near:!1,rx:Z(6),ry:Z(6),w:Z(-1,1)*(et?4:1)};if(_e.x=_e.tx,_e.y=_e.ty,_c(_e.s,22))continue;let de=Wn.find(Ne=>!Ne.on);de&&Object.assign(de,_e)}g.hzNext+=F?190:Z(Je(52,78-_*3),Je(80,140-_*6)),Gt((g.hzNext+130)%260-130)<40&&(g.hzNext+=75)});g.mode==="hangar"&&Wn.forEach(_=>_.on=!1),Ma.forEach((_,F)=>{if(_.on&&_.s<g.s-12&&(_.on=!1),!_.on){ca.setMatrixAt(F,er);return}let $=g.ox-_.x,G=g.oy-_.y,re=Qt($,G),j=_.s-g.s;if(!o&&j<45&&j>-6&&re<Dt.mag*2.2){let he=1-ra(-9*n);_.x+=$*he,_.y+=G*he}!o&&Gt(j)<3+g.v*n&&re<Dt.mag&&(_.on=!1,Yi(_,De),jn(De,-g.v*.8,8,.6,3,5),s&&(g.cry++,fi("cry"),Ze("cry",.45,1+g.cry%6*.06))),we.position.set(Zt(_.s)+_.x,on(_.s)+_.y,-_.s),we.rotation.set(0,x*2.4+_.ph,0),we.scale.setScalar(1.15),we.updateMatrix(),ca.setMatrixAt(F,we.matrix)}),ca.instanceMatrix.needsUpdate=!0,Dc.forEach(_=>{if(_.on&&_.s<g.s-12&&(_.on=!1),_.m.visible=_.on&&_.s<g.s+800,!!_.on&&(Yi(_,_.m.position),_.m.rotation.set(x*1.3,x*1.9,0),!o&&Gt(_.s-g.s)<4+g.v*n&&Qt(_.x-g.ox,_.y-g.oy)<6.5&&(_.on=!1,_.m.visible=!1,jn(Ct.position,-g.v,26,2,3,4),s))){Sn("power");let F=v0[_.k];g[_.k==="shield"?"bub":_.k]=F[3],ir(ts(),F[0],F[2],1.6),Ze("pow",.9)}}),Wn.forEach((_,F)=>{if(_.on&&_.k){let $=_.s-g.s,G=_.x,re=_.y;if(_.x=_.tx+_.dx*$*_.k,_.y=_.ty+_.dy*$*_.k,$<420&&$>-15)for(let j=0;j<2;j++){let he=Z();Ms(Zt(_.s)+Pt(_.x,G,he)+_.dx*_.r*.6+Z(-1,1),on(_.s)+Pt(_.y,re,he)+_.dy*_.r*.6+Z(-1,1),-_.s+Z(-1.5,1.5),_.dx*6+Z(-3,3),_.dy*6+Z(-3,3),Z(-3,3),Z(.4,1.1),_.r*Z(.7,1.3),1,4.2,1.3,.32)}}if(_.on&&s&&!_.near&&_.s<g.s-3&&(_.near=!0,Qt(_.x-g.ox,_.y-g.oy)<_.r+6.5&&g.inv<=0&&fi("near",1)),_.on&&_.s<g.s-20&&(_.on=!1),!_.on){no.setMatrixAt(F,er);return}if(_.rx+=_.w*n,_.ry+=_.w*.7*n,we.position.set(Zt(_.s)+_.x,on(_.s)+_.y,-_.s),we.rotation.set(_.rx,_.ry,0),we.scale.setScalar(_.r*Et((g.s+900-_.s)/120,.05,1)),we.updateMatrix(),no.setMatrixAt(F,we.matrix),no.setColorAt(F,_.k?$b:I0),!r&&!o&&Gt(_.s-g.s)<_.r*.8+2+g.v*n*.5&&Qt(_.x-g.ox,_.y-g.oy)<_.r*.85+2.4){if(g.phase>0)return;g.ram>0||g.dash>0?Id(_):(_.on=!1,go(we.position,2,-g.v*.6),oo(_.k?26:22))}}),no.instanceMatrix.needsUpdate=!0,no.instanceColor.needsUpdate=!0;for(let _ of Ic){if(_.amp&&!_.done){let F=Qe((_.s-g.s)*_.mw)*_.amp;_.x=_.bx+en(_.ma)*F,_.y=_.by+Qe(_.ma)*F,Yi(_,_.position)}if(!_.done&&g.s>=_.s){_.done=!0;let F=Qt(_.x-g.ox,_.y-g.oy);F<Ei-.5?(_.flash=1,s&&(g.passed++,fi("ring",1),F<7&&fi("center",1),g.en=nt(Dt.tank,g.en+18),g.hp=nt(Dt.hp,g.hp+3),Ze("ring",.65),mf())):s&&!o&&(F<Ei+7&&(oo(28),jn(Ct.position,-g.v*.7,30,5,2.4,.7)),g.combo=0,ir(ts(),"\u041C\u0438\u043C\u043E \u043A\u043E\u043B\u044C\u0446\u0430","\u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \u0441\u0431\u0440\u043E\u0448\u0435\u043D",1.4))}_.s<g.s-60&&C0(_),_.flash=Je(0,_.flash-n*1.3),_.l.material.color.setScalar(1+_.flash*4)}if(!o){g.spawnT-=n;let _=g.mode==="hangar"?0:r?3:nt(g.sector,6);g.spawnT<=0&&!g.boss&&(g.sector>1||g.passed>0||r)&&ei.filter(F=>F.on).length<_&&(Cd(),g.spawnT=r?1.5:Je(1.4,4.5-g.sector*.4))}for(let _ of ei)if(_.on){if(_.life+=n,_.life>22&&(_.want+=130*n),_.s=rn(_.s,g.s+_.want,1.1,n)+g.v*n*1,_.s=nt(_.s,g.s+900),_.life>22&&_.s>g.s+700){_.on=_.m.visible=!1;continue}let F=_.x,$=_.y;_.x=_.bx+Qe(_.life*_.w+_.ph)*_.ax,_.y=_.by+Qe(_.life*_.w*1.37+_.ph)*_.ay;let G=(_.x-F)/n,re=(_.y-$)/n;if(_.life<=n*1.5)continue;Yi(_,_.m.position),_.m.rotation.set(Et(re*.02,-.5,.5),Et(-G*.02,-.6,.6),Et(-G*.05,-1.1,1.1)),_.cd-=n,_.cd<=0&&_.life<22&&_.s<g.s+300&&(_.cd=Z(1.8,3.6)/(1+g.sector*.08),sa(_.m.position,_.s,0),_.ace&&sa(_.m.position,_.s,5)),g.mode==="play"&&_.s<g.s+6&&Qt(_.x-g.ox,_.y-g.oy)<6&&(Pd(_),oo(30))}if(g.boss){let _=g.boss,F=_.hp<_.max*.4?.7:1;_.life+=n,_.s=rn(_.s,g.s+125,.8,n)+g.v*n,_.x=Qe(_.life*.33)*24,_.y=10+Qe(_.life*.47)*12,_.type===2&&(_.x*=.5,_.y=Qe(_.life*.5)*8),Yi(_,Ji.position),Ji.rotation.set(.1,en(_.life*.33)*-.14,en(_.life*.33)*-.1),_.cd-=n;let $=_.s<g.s+320;if(_.type===0&&_.cd<=0&&$){_.n++;for(let[G,re]of[[-12,0],[12,0],[0,8]])De.copy(Ji.position),De.x+=G,De.y+=re,sa(De,_.s,_.n%3?7:0);_.cd=(_.n%4?.75:2.4)*F}if(_.type===1&&_.cd<=0&&$){_.n++;for(let G of[-16,16])De.copy(Ji.position),De.x+=G,sa(De,_.s,3);if(_.cd=1.5*F,_.n%3===1&&ei.filter(G=>G.on).length<4){let G=Cd();G&&(G.s=_.s-8,G.bx=_.x,G.by=_.y,G.want=Z(80,120),Ze("boost",.35,1.5))}}if(_.type===2){let G=_.life%7;if(_.open=G>2.6,lr[2].sp.rotation.z+=n*(_.open?.5:2.2),ec.scale.setScalar(rn(ec.scale.x,_.open?1:.55,8,n)),ec.material.color.setRGB(..._.open?[7,2,5]:[.25,.25,.35]),_.cd<=0&&$){_.n++;let re=_.n%2;for(let j=0;j<(re?6:1);j++){let he=j/6*yt*2+_.n*.4;De.copy(Ji.position),De.x+=en(he)*17,De.y+=Qe(he)*17,sa(De,_.s,0,re?en(he)*11:0,re?Qe(he)*11:0)}_.cd=(_.open?1.3:.8)*F}U("bossN").textContent=ne(_.open?"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E":"\u0421\u0442\u0440\u0430\u0436: \u044F\u0434\u0440\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u043E")}U("bossI").style.transform=`scaleX(${Je(0,_.hp/_.max)})`}let S=null,D=1e9,V=[...ei.filter(_=>_.on&&_.life>.3&&_.s<g.s+420)];g.boss&&g.boss.s<g.s+420&&(g.boss.type!==2||g.boss.open)&&V.push(g.boss);let N=(_,F)=>{if(Yi(_,De).project(Pe),De.z>1)return;let $=Qt(De.x*nt(Pe.aspect,1),De.y-.12)+F-(_===g.target?.12:0);$<D&&Gt(De.x)<1&&Gt(De.y)<1&&(D=$,S=_)};if(V.forEach(_=>N(_,0)),S||Wn.forEach(_=>{_.on&&_.s>g.s+25&&_.s<g.s+330&&N(_,Qt(_.x-g.ox,_.y-g.oy)*.02)}),S!==g.target&&(g.target=S,g.lockT=0),S){let _=g.lockT;g.lockT=nt(1,g.lockT+n*2.4),_<1&&g.lockT>=1&&S.life&&Ze("lock",.3)}if(Zb(n,s,o),Jb(n,e),g.cd-=n,g.shotT+=n,g.heat=Je(0,g.heat-(g.hot?20*(1+(g.daily?0:_a(mi()).cool)*.08):g.shotT>.25?46:20)*n),g.hot&&g.heat<=20&&(g.hot=!1,Ze("cool",.8)),At.fire&&g.cd<=0&&Ct.visible&&!g.hot){g.shotT=0,!g.triple&&!g.hur&&(g.heat+=Dt.heat),g.heat>=100&&(g.heat=100,g.hot=!0,s&&(rr("\u041F\u0443\u0448\u043A\u0438 \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u043B\u0438\u0441\u044C","",!0),Ze("hot",1),navigator.vibrate&&navigator.vibrate(40))),g.cd=g.hur>0?.065:.13;let _=Ql.guns[g.gi=(g.gi+1)%Ql.guns.length];De.set(..._).applyMatrix4(Ct.matrixWorld);let F=g.target,$=430;if(F&&g.lockT>=1?D0(F):Vn.set(d*($+g.v)+g.vx*.6,v*($+g.v)+g.vy*.6,-($+g.v)).add(bn.set(g.ox*-.1,6,0)),bc(lo,De,Vn,1.3),g.triple>0)for(let G of[-1,1])bn.copy(De),bn.x+=G*2.4,bn.y+=.9,bc(lo,bn,Vn,1.3);jn(De,-g.v,2),Ms(De.x,De.y,De.z,0,0,-g.v,.07,2.6,1,1.2,3.4,5),Ze("las"+(Rt()*3|0),.42,.94+Rt()*.1,De.x<h?-.2:.2)}let X=0;lo.forEach((_,F)=>{if(_.on){if(_.t){let j=_.t,he=-_.p.z;if(j.on||j===g.boss){let Oe=j.s-he;if(Oe>6){let et=Oe/330,K=Wn.includes(j)?j.s:j.s+g.v*et;Vn.set(Zt(K)+j.x,on(K)+j.y,-K).sub(_.p).divideScalar(Je(et,.06)),_.v.lerp(Vn,1-ra(-7*n))}}for(let Oe=0;Oe<3;Oe++){let et=Z();Ms(_.p.x-_.v.x*n*et,_.p.y-_.v.y*n*et,_.p.z-_.v.z*n*et,Z(-1,1),Z(-1,1),-g.v*.9,Z(.2,.5),Z(.7,1.3),1,3.4,1.5,.5)}}_.p.addScaledVector(_.v,n),_.life-=n,_.life<=0&&(_.on=!1);let $=-_.p.z,G=4+430*n*.55,re=(j,he)=>Gt(j.s-$)<G+he*.4&&Qt(Zt(j.s)+j.x-_.p.x,on(j.s)+j.y-_.p.y)<he;for(let j of ei)_.on&&j.on&&re(j,j.r)&&(_.on=!1,j.hp-=Dt.dmg*_.dmg,jn(_.p,-g.v,16,5,2.4,.8),_.t&&go(_.p,1.5,-g.v),j.hp<=0?Pd(j):Ze("tick",.6));if(_.on&&g.boss&&Gt(g.boss.s-$)<26&&Qt(g.boss.x+Zt($)-_.p.x,g.boss.y+on($)-_.p.y)<14){_.on=!1;let j=g.boss.type!==2||g.boss.open;j&&(g.boss.hp-=Dt.dmg*_.dmg),jn(_.p,-g.v,j?12:4),Ze("tick",.6,j?.8:1.6),g.boss.hp<=0&&F0()}if(_.on){for(let j of Wn)if(j.on&&re(j,j.r+1.2)){_.on=!1,jn(_.p,0,8,3,2,1),(j.hp-=Dt.dmg*_.dmg)<=0&&Id(j);break}}}_.on&&_.t&&X<24?(gd(ld,_,X++),cd.setMatrixAt(F,er)):gd(cd,_,F)}),cd.instanceMatrix.needsUpdate=!0,ld.count=X,ld.instanceMatrix.needsUpdate=!0,Sa.forEach((_,F)=>{_.on&&(_.p.addScaledVector(_.v,n),_.life-=n,_.life<=0||-_.p.z<g.s-25?_.on=!1:Gt(-_.p.z-g.s)<3+130*n&&Qt(_.p.x-h,_.p.y-m)<3.6&&(_.on=!1,r||(jn(Ct.position,-g.v,20,5,1,.5),oo(12)))),gd(Vm,_,F)}),Vm.instanceMatrix.needsUpdate=!0,o&&(g.deadT-=n,g.deadT<=0&&G0()),es&&(es.gain.setTargetAtTime(s?.2+(g.boosting||g.dash>0?.28:0):0,tt.currentTime,.12),ys.playbackRate.setTargetAtTime(.62+g.v/230,tt.currentTime,.15)),Uc()}var N0=new L(0,0,1);function gd(n,e,t){if(!e.on){n.setMatrixAt(t,er);return}we.position.copy(e.p),De.copy(e.v),De.z+=g.v,we.quaternion.setFromUnitVectors(N0,De.normalize()),we.scale.setScalar(1),we.updateMatrix(),n.setMatrixAt(t,we.matrix)}function sa(n,e,t,i=0,s=0){let r=Je(.4,(e-g.s)/125),o=g.s+g.v*r;Vn.set(Zt(o)+g.ox+g.vx*.25+i+Z(-t,t)-n.x,on(o)+g.oy+g.vy*.25+s+Z(-t,t)-n.y,-o-n.z).divideScalar(r),bc(Sa,n,Vn,r+.4),e<g.s+260&&Ze("foe",...ff(n,.4))}var nM={2:"\u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0438\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u0438",3:"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u043B\u0435\u0442\u044F\u0442 \u043D\u0430\u043F\u0435\u0440\u0435\u0440\u0435\u0437",4:"\u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435, \u043F\u043E\u044F\u0432\u0438\u043B\u0438\u0441\u044C \u0430\u0441\u044B",5:"\u043A\u043E\u043B\u044C\u0446\u0430 \u0442\u0435\u043F\u0435\u0440\u044C \u0434\u0432\u0438\u0433\u0430\u044E\u0442\u0441\u044F",6:"\u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442\u0441\u044F \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u043D\u044B\u0435 \u0434\u043E\u0436\u0434\u0438",7:"\u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u044B \u0433\u0443\u0449\u0435, \u043C\u0435\u0442\u0435\u043E\u0440\u0438\u0442\u044B \u0431\u044B\u0441\u0442\u0440\u0435\u0435",8:"\u0430\u0441\u043E\u0432 \u0432\u0441\u0451 \u0431\u043E\u043B\u044C\u0448\u0435",9:"\u0432\u043F\u0435\u0440\u0435\u0434\u0438 \u0421\u0442\u0440\u0430\u0436",10:"\u0442\u0443\u043C\u0430\u043D \u0438 \u043C\u043E\u043B\u043D\u0438\u0438"};function mf(){if(g.passed<vo){U("c0").textContent=ts();return}if(g.boss)return;if(g.sector%3===0&&!g.bossDone){let e=45+g.sector*8,t=(g.sector/3-1)%3,i=lr[t];Ts.forEach(s=>{s.s0>g.s+200&&(s.on=!1)}),g.boss={type:t,n:0,s:g.s+900,x:0,y:0,hp:e,max:e,r:14,life:0,cd:3},Ji=i.m,Ji.visible=!0,U("boss").hidden=!1,U("bossN").textContent=ne(i.name),ir(ts(),i.name,i.tip,3),Ze("boss_in",1);return}if(fi("sector"),g.sector++,Sn("lvl",g.sector),g.sector>H.ms){H.ms=g.sector,tn();let e=kt.find(t=>t.need===g.sector);e&&!H.own.includes(e.id)&&(rr("\u0414\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C",e.name),Ze("buy",.8))}g.passed=0,g.bossDone=!1,g.hp=nt(Dt.hp,g.hp+25);let n=(g.sector-1)%3===0;ir(ts(),n?Ac[xa()].name:ne("\u0421\u0435\u043A\u0442\u043E\u0440 {0}",g.sector),nM[g.sector]||"\u0432\u0441\u0451 \u0441\u0440\u0430\u0437\u0443 \u0438 \u0435\u0449\u0451 \u0431\u044B\u0441\u0442\u0440\u0435\u0435",3.4),Ze("sector",.8)}function F0(){for(let n=0;n<6;n++)De.copy(Ji.position),De.x+=Z(-14,14),De.y+=Z(-5,8),De.z+=Z(-22,22),go(De.clone(),9,-g.v*.9,1);g.stop=1.1,g.boss=null,Ji.visible=!1,U("boss").hidden=!0,g.bossDone=!0,g.shake=1,Ze("exb",1),fi("boss",4),g.cry+=30,rr("\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B","+30"),mf()}var Qs=null,B0=".mi,.cta,.card,.chip";function gf(n,e){Qs!==n&&(Qs&&Qs.classList.remove("on"),Qs=n,n&&(n.classList.add("on"),e||(n.focus({preventScroll:!1,focusVisible:!n.matches(B0)}),Ze("ui",.3,1.35))))}function Nd(n){let e=z0.find(r=>!U(r).hidden);if(!e)return;let t=[...U(e).querySelectorAll("button,input")].filter(r=>!r.disabled&&r.offsetParent);e==="menu"&&t.push(...t.splice(0,t.findIndex(r=>r.id==="play")));let i=t.includes(document.activeElement)?document.activeElement:Qs,s=t.indexOf(i);gf(t[s<0?0:(s+n+t.length)%t.length])}var O0=()=>{let n=document.activeElement;(n&&n.tagName==="BUTTON"&&n.offsetParent?n:Qs)?.click()};addEventListener("pointerover",n=>{let e=n.target.closest?.("button:is("+B0+")");e&&n.pointerType==="mouse"&&e!==Qs&&gf(e)});addEventListener("keydown",n=>{if(!U("load").hidden||g.mode==="play"||g.mode==="dead"||n.target.tagName==="INPUT"&&n.target.type!=="range")return;let e={ArrowDown:1,KeyS:1,ArrowUp:-1,KeyW:-1,...g.mode==="menu"&&{ArrowRight:1,KeyD:1,ArrowLeft:-1,KeyA:-1}}[n.code];e?(n.preventDefault(),Nd(e)):(n.code==="Enter"||n.code==="Space")&&document.activeElement.tagName!=="BUTTON"&&!n.repeat&&(n.preventDefault(),O0())});var e0=0;function iM(){let n=navigator.getGamepads&&[...navigator.getGamepads()].find(r=>r&&r.connected);if(!n)return;let e=r=>n.buttons[r]?.pressed,t=n.axes[1]||0,i=n.axes[0]||0,s=e(13)||t>.6?1:e(12)||t<-.6?2:e(15)||i>.6?3:e(14)||i<-.6?4:e(0)?5:e(1)?6:e(9)?7:0;if(s!==e0&&(e0=s,!!s)){if(!U("load").hidden){Ki&&Ki();return}if(s<3)Nd(s===1?1:-1);else if(s<5){let r=document.activeElement;g.mode==="hangar"?ya(s===3?1:-1):r&&r.type==="range"?(s===3?r.stepUp(2):r.stepDown(2),r.oninput()):Nd(s===3?1:-1)}else s===5?O0():(s===7&&(Ld=!0),Aa())}}var z0=["home","nick","menu","pause","over","sett","hangar","recs"],Un=(n,e)=>{z0.forEach(t=>U(t).hidden=t!==n),U("hud").hidden=!e,gf(n&&U(n).querySelector(".mi,.cta"),!0)};function xf(n){U("sc").hidden=U("sp").querySelectorAll(".lab,.bar").hidden=!n,document.querySelectorAll("#sp .lab,#sp .bar").forEach(e=>e.hidden=!n),document.body.classList.toggle("pc",!(ni||va)),document.querySelectorAll(".touch").forEach(e=>e.hidden=!n||!(ni||va))}var va=!1;addEventListener("touchstart",()=>{va||(va=!0,g.mode==="play"&&xf(!0))},{passive:!0});function wa(n){ur(),g.daily=n===!0?bo():"",Nc(),sM(),U("cr").hidden=!!g.daily,g.goals=L0(),U("specN").textContent=ne(mi().sp[0]),g.mode="play",g.bossDone=!1,Un("",!0),xf(!0),U("boss").hidden=!0,Es.fire=Es.boost=Es.edge=!1,yo=0,nc(),ir(ts(),g.daily?"\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F":"\u041F\u043E\u0435\u0445\u0430\u043B\u0438",g.daily?"\u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435":ne("\u043F\u0440\u043E\u043B\u0435\u0442\u0438 {0} \u043A\u043E\u043B\u0435\u0446 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0430\u0445\u0430",vo)),Rs.style.cursor="none"}function Mo(){_f(),U("best").textContent=ne("\u041B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u0432\u043E\u0440\u043E\u0442\u0430, \u0441\u043E\u0431\u0438\u0440\u0430\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B, \u0441\u0431\u0438\u0432\u0430\u0439 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0441\u0442\u0430\u0432\u044C \u0440\u0435\u043A\u043E\u0440\u0434\u044B."),U("crM").textContent=Mt(H.cr),U("who").textContent=H.name,U("playI").textContent=ne(mi().name)+" \xB7 "+ne(mi().sp[0]),U("dayI").textContent=sr()?Mt(sr()):ne("\u0434\u043E 300 \u2666"),k0();let n=kt.find(i=>!H.own.includes(i.id));U("hangI").textContent=ne("{0} \u0438\u0437 {1}",H.own.length,kt.length),U("hangT").textContent=n?ne("\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439: {0}",ne(n.name)):ne("\u0412\u0441\u0435 \u043A\u043E\u0440\u0430\u0431\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B"),U("hangP").style.transform=`scaleX(${n?(nt(1,H.cr/n.price)+nt(1,H.ms/n.need))/2:1})`;let e=wc.find(i=>Gn<i[0]),t=(Xd(Gn)||[0])[0];U("recI").textContent=Gn?Mt(Gn):"",U("recT0").textContent=e?ne("\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0438 \xAB{0}\xBB: {1}.",ne(e[1]),Mt(e[0]-Gn)):ne("\u0412\u0441\u0435 \u043C\u0435\u0434\u0430\u043B\u0438 \u0441\u043E\u0431\u0440\u0430\u043D\u044B"),U("recPg").style.transform=`scaleX(${e?(Gn-t)/(e[0]-t):1})`}function k0(){let n=86400-ot(Date.now()/1e3)%86400,e=t=>String(t).padStart(2,"0");U("dayP").style.transform=`scaleX(${1-n/86400})`,U("dayT").textContent=ne("\u041D\u043E\u0432\u0430\u044F \u0442\u0440\u0430\u0441\u0441\u0430 \u0447\u0435\u0440\u0435\u0437 {0}",`${e(ot(n/3600))}:${e(ot(n/60)%60)}:${e(n%60)}`)}setInterval(()=>{U("menu").hidden||k0()},1e3);addEventListener("pointermove",n=>{n.pointerType==="mouse"&&!U("menu").hidden&&(U("menu").style.setProperty("--mx",(n.clientX/innerWidth*2-1).toFixed(3)),U("menu").style.setProperty("--my",(n.clientY/innerHeight*2-1).toFixed(3)))});var Fd=[],Bd=!1;function vf(n,e){Fd.push([n,e]),Bd||Od()}function Od(){let n=Fd.shift();if(Bd=!!n,U("toast").classList.toggle("in",Bd),!!n){if(U("toA").textContent=n[0],U("toB").textContent="+"+n[1],!U("load").hidden&&!window.__test){Fd.unshift(n),U("toast").classList.remove("in"),setTimeout(Od,900);return}Ze("buy",.8),setTimeout(()=>{U("toast").classList.remove("in"),setTimeout(Od,350)},3200)}}var Ta=Object.fromEntries(ea.map(n=>[n[0],n]));function yf(n){let e=H.q.a.map(a=>a.k),t=a=>ea.filter(l=>l[6]<=H.ms&&!e.includes(l[0])&&!e.some(c=>Ta[c][1]===l[1])&&!a.includes(l[0])&&!(l[0]==="secM"&&H.ms>12)&&!(l[0]==="daily"&&(g.daily||!window.RECORDS_URL))),i=t(H.q.h).length?t(H.q.h):t([]),s=i[ot(Math.random()*i.length)],r=ot(H.q.done/6),o=nt(s[4],s[3]*(1+r*.3));return s[0]==="secM"&&(o=nt(12,Je(s[3],nt(H.ms,3+r)))),o=o>999?Math.round(o/1e3)*1e3:Math.round(o),H.q.h=[...H.q.h,s[0]].slice(-12),{k:s[0],g:o,v:0,r:s[5],w:n&&s[2]!=="s"?1:0}}H.q.a=H.q.a.filter(n=>Ta[n.k]);for(;H.q.a.length<3;)H.q.a.push(yf());var H0=n=>ne(Ta[n.k][7],Mt(n.g));function sM(){g.qc={},g.qt=[],g.qf=[],g.qk=-99,g.qkc=0,g.qcool=g.qd=g.time=0,g.qclean=0;for(let n of H.q.a)Ta[n.k][2]!=="s"&&(n.v=n.w=0);_f()}function Sn(n,e=1){if(window.__auto&&!window.__test)return;let t=!1;g.qc||(g.qc={}),g.qc[n]=(g.qc[n]||0)+e,H.q.a.forEach((i,s)=>{let r=Ta[i.k];if(r[1]!==n||i.w)return;let o=ot(i.v);i.v=r[2]==="s"?i.v+e:r[2]==="r"?g.qc[n]:Je(i.v,e),ot(i.v)!==o&&(t=!0),i.v>=i.g&&(H.cr+=i.r,H.q.done++,vf(H0(i),i.r),H.q.a[s]=yf(g.mode==="play"),tn(),t=!0)}),t&&_f()}function _f(){for(let n of document.querySelectorAll(".qs"))n.replaceChildren(...H.q.a.map(e=>{let t=document.createElement("div"),i=document.createElement("span"),s=document.createElement("b"),r=document.createElement("i"),o=document.createElement("i"),a=document.createElement("small");return t.className="q",i.textContent=H0(e),s.textContent="+"+e.r,r.className="pg",o.style.transform=`scaleX(${nt(1,e.v/e.g)})`,r.append(o),a.textContent=e.w?ne("\u0441\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u043F\u043E\u043B\u0451\u0442\u0430"):Mt(ot(nt(e.v,e.g)))+" / "+Mt(e.g),t.append(i,s,r,a),t}))}function rM(n){g.time+=n,g.qd+=g.v*n*6,g.boosting&&(g.qb=(g.qb||0)+n),g.qcool=g.hot?0:g.qcool+n,(g.time-(g.qtick||0)>.5||g.time<(g.qtick||0))&&(g.qtick=g.time,Sn("dist",g.qd),g.qd=0,g.qb&&(Sn("boost",g.qb),g.qb=0),Sn("cool",ot(g.qcool)),Sn("score",g.score))}var io=[[["W","A","S","D"],"\u0420\u0443\u043B\u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u0451\u043C","\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0440\u0443\u043B\u0438\u0442\u044C","",()=>Gt(At.x)+Gt(At.y)>.3,.7],[[],"\u041F\u0440\u043E\u043B\u0435\u0442\u0438 \u0441\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u043E","","",()=>g.qc?.ring>0,0],[["\u041B\u0435\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u043C\u044B\u0448\u0438"],"\u0421\u0442\u0440\u0435\u043B\u044F\u0439 \u043F\u043E \u0430\u0441\u0442\u0435\u0440\u043E\u0438\u0434\u0430\u043C \u0438 \u0432\u0440\u0430\u0433\u0430\u043C","","fireB",()=>At.fire,.5],[["\u041F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u043C\u044B\u0448\u0438"],"\u0412\u043A\u043B\u044E\u0447\u0438 \u0444\u043E\u0440\u0441\u0430\u0436","","boostB",()=>g.boosting,.6],[["E"],"\u041F\u0440\u0438\u043C\u0435\u043D\u0438 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C \u043A\u043E\u0440\u0430\u0431\u043B\u044F","","specB",()=>g.spCd>0,0],[["Q"],"\u041B\u0435\u0442\u0438 \u0431\u043E\u043A\u043E\u043C: \u0442\u0430\u043A \u043F\u0440\u043E\u043B\u0435\u0437\u0435\u0448\u044C \u0432 \u0443\u0437\u043A\u0443\u044E \u0449\u0435\u043B\u044C","","edgeB",()=>g.edge,.6]],Kt={on:!1,t:0,h:0,ok:0};function nc(){Kt.on=!1,Kt.t=Kt.h=Kt.ok=0,U("tut").classList.remove("in","ok");for(let n of io)n[3]&&U(n[3]).classList.remove("tutB")}function oM(n){if(H.tut==null&&(H.tut=H.top.length||H.ms>1?io.length:0),window.__auto||g.daily||H.tut>io.length-1){Kt.on&&(Kt.ok-=n)<=0&&nc();return}let e=io[H.tut],t=!document.body.classList.contains("pc");if(Kt.t+=n,Kt.ok>0){Kt.ok-=n,Kt.ok<=0&&(nc(),Kt.t=-.7);return}if(!Kt.on){if(g.time<1.6||Kt.t<0)return;Kt.on=!0,Kt.t=Kt.h=0,U("tutK").replaceChildren(...(t?[]:e[0]).map(s=>{let r=document.createElement("kbd");return r.textContent=ne(s),r})),U("tutT").textContent=ne(t&&e[2]||e[1]),U("tut").classList.add("in"),t&&e[3]&&U(e[3]).classList.add("tutB")}e[4]()&&(Kt.h+=n);let i=e[4]()&&Kt.h>=e[5];if(i||Kt.t>25){if(H.tut++,tn(),!i){nc(),Kt.t=-4;return}Kt.ok=H.tut===io.length?2.4:.9,U("tut").classList.add("ok"),Ze("cry",.6,1.3),H.tut===io.length&&(U("tutK").replaceChildren(),U("tutT").textContent=ne("\u0422\u044B \u0432\u0441\u0451 \u0443\u043C\u0435\u0435\u0448\u044C. \u0423\u0434\u0430\u0447\u0438!"))}}function So(){g.daily="",Nc(),g.goals=[],g.mode="menu",Un("menu",!1),Mo(),!H.name&&Tc&&U("load").hidden&&(!window.__test||window.__splash)&&Sf(),Rs.style.cursor=""}function Fc(){g.mode==="play"&&(g.mode="pause",Un("pause",!1),Rs.style.cursor="",es&&es.gain.setTargetAtTime(0,tt.currentTime,.05),Uc())}function V0(){g.mode="play",Un("",!0),xf(!0),Rs.style.cursor="none",sc=0}function tr(n,e){n.replaceChildren(...e.map(t=>{let i=document.createElement("div");return t.forEach(s=>{let r=document.createElement("span");r.textContent=po(s),i.append(r)}),i}))}function G0(){g.mode="over";let n=g.daily,e=g.score,t=n?sr():Gn,i=e>t;H.lastD=Date.now();let s=0;n?(H.day.d!==n&&(H.day={d:n,p:0,n:0}),H.day.n++,e>0&&!H.due.includes(n)&&H.due.push(n),Sn("daily"),e>H.day.p&&(H.day.p=e,H.day.s=g.sector)):(i&&(Gn=e,Kl()),e>0&&(H.top.push({p:e,s:g.sector,k:mi().name,d:H.lastD}),H.top.sort((l,c)=>c.p-l.p),H.top=H.top.slice(0,10)),s=H.top.findIndex(l=>l.d===H.lastD)+1),n||(H.cr+=g.cry),tn(),ic={d:n||0,p:e,s:g.sector},aM();let r=Xd(e),o=wc.find(l=>e<l[0]),a=H.riv.filter(l=>l.d===(n||0)&&l.p>=e).sort((l,c)=>l.p-c.p)[0];U("ovT").textContent=i?ne(n?"\u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F!":"\u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!"):n?ne("\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F"):s?ne("{0}-\u0435 \u043C\u0435\u0441\u0442\u043E \u0432 \u0442\u0432\u043E\u0451\u043C \u0442\u043E\u043F\u0435",s):ne("\u041A\u043E\u0440\u0430\u0431\u043B\u044C \u0441\u0431\u0438\u0442"),U("ovS").textContent=Mt(e),U("ovP").textContent=(i?t?ne("\u041B\u0443\u0447\u0448\u0435 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E \u043D\u0430 {0}.",Mt(e-t)):ne("\u041F\u0435\u0440\u0432\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442."):ne("\u0414\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u043B\u043E {0}.",Mt(t-e+1)))+(a?ne(" \u0412\u043F\u0435\u0440\u0435\u0434\u0438 {0}: {1}.",a.n,Mt(a.p)):""),U("ovM2").textContent=(r?ne("\u041C\u0435\u0434\u0430\u043B\u044C: {0}. ",ne(r[1])):"")+(o?ne("\u0414\u043E \u043C\u0435\u0434\u0430\u043B\u0438 \xAB{0}\xBB: {1}.",ne(o[1]),Mt(o[0]-e)):""),U("ovM2").style.color=r?r[2]:"",tr(U("ovR"),[...Object.keys(fa).filter(l=>g.tally[l]).map(l=>[fa[l][0],"\xD7 "+g.tally[l].n,Mt(g.tally[l].p)])]),U("ovC").textContent=n?ne("\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B \u0437\u0430 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F \u043F\u043E\u043B\u0443\u0447\u0430\u0442 6 \u043B\u0443\u0447\u0448\u0438\u0445 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443: 300, 250, 200, 150, 100 \u0438 50."):ne("\u0421\u0435\u043A\u0442\u043E\u0440 {0}. \u041B\u0443\u0447\u0448\u0438\u0439 \u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C \xD7{1}. \u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432: +{2}, \u0432\u0441\u0435\u0433\u043E {3}.",g.sector,g.maxM,g.cry,Mt(H.cr)),Un("over",!1),Rs.style.cursor=""}var Ri=(window.RECORDS_URL||"").replace(/\/$/,""),ic=null;H.wait||(H.wait={});H.riv=[];var Eo=async(n,e)=>{let t=new AbortController,i=setTimeout(()=>t.abort(),9e3);try{let s=await fetch(Ri+n,{...e,signal:t.signal});if(!s.ok)throw{st:s.status,b:await s.json().catch(()=>({}))};return await s.json()}finally{clearTimeout(i)}};async function W0(n){let e=n.d||"all";if(!Ri||!(n.p>0)||(H.wait[e]?.p>=n.p||(H.wait[e]={p:n.p,s:n.s}),tn(),!H.name))return null;let t=null;for(let i of Object.keys(H.wait)){if(i!=="all"&&Date.now()>Date.parse(i)+864e5+6e5){delete H.wait[i];continue}let s=H.wait[i],r=await Eo("/score",{method:"POST",body:JSON.stringify({id:H.id,n:H.name,d:i,p:s.p,s:s.s})}).catch(o=>{throw o.st===400?(delete H.wait[i],tn()):o.st===409&&Y0(),o});H.wait[i]===s&&delete H.wait[i],i===e&&(t=r)}return tn(),bf(),t}var zd=[300,250,200,150,100,50],xd=!1;async function X0(){if(!(!Ri||xd)){xd=!0;try{for(let n of[...H.due]){if(Date.now()<Date.parse(n)+864e5+12e5)continue;let{me:e}=await Eo("/top?d="+n+"&id="+H.id);H.due=H.due.filter(i=>i!==n);let t=e&&zd[e.place-1]||0;H.cr+=t,tn(),t&&vf(ne("\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F: \u043C\u0435\u0441\u0442\u043E {0}",e.place),t),U("menu").hidden||Mo()}}catch{}xd=!1}}async function bf(){if(Ri){X0();try{let n=bo(),[e,t]=await Promise.all(["all",n].map(s=>Eo("/top?d="+s+"&id="+H.id))),i=(s,r)=>s.top.filter(o=>!o.me).map(o=>({n:o.n,p:o.p,s:o.s,d:r}));H.riv=[...i(e,0),...i(t,n)]}catch{}}}async function aM(){let n=U("ovN"),e=ic;if(n.hidden=!Ri||!H.name||!e||!(e.p>0),n.hidden)return;let t=U("ovL");t.textContent=ne("\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u2026");try{let i=await W0(e);i&&ic===e&&(t.textContent=ne("\u041C\u0435\u0441\u0442\u043E \u0441\u0440\u0435\u0434\u0438 \u0432\u0441\u0435\u0445 \u0438\u0433\u0440\u043E\u043A\u043E\u0432: {0}",i.place))}catch{ic===e&&H.name&&(t.textContent=ne("\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u0437\u0436\u0435."))}}var Mc=()=>Je(0,(H.nameT||0)+864e5-Date.now());async function Mf(n){if(n=n.normalize("NFKC").replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2060-\u2069<>]/g,"").replace(/\s+/g," ").trim().slice(0,16),!n)return ne("\u0412\u0432\u0435\u0434\u0438 \u0438\u043C\u044F");if(n===H.name)return"";if(H.name&&Mc())return ne("\u0421\u043D\u043E\u0432\u0430 \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043C\u044F \u043C\u043E\u0436\u043D\u043E \u0447\u0435\u0440\u0435\u0437 {0}",kd(Mc()));let e=!Ri;if(Ri)try{await Eo("/name",{method:"POST",body:JSON.stringify({id:H.id,n})}),e=!0}catch(t){if(t.st===409)return ne("\u042D\u0442\u043E \u0438\u043C\u044F \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442\u043E. \u041F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0434\u0440\u0443\u0433\u043E\u0435.");if(t.st===429)return H.nameT=Date.now()+t.b.left-864e5,H.name||(H.name=t.b.n,H.nameOk=1),tn(),ne("\u0421\u043D\u043E\u0432\u0430 \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043C\u044F \u043C\u043E\u0436\u043D\u043E \u0447\u0435\u0440\u0435\u0437 {0}",kd(t.b.left));if(H.name)return ne("\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C.")}return H.name&&(H.nameT=Date.now()),H.name=n,H.nameOk=e?1:0,tn(),Mo(),e&&Z0(),""}var kd=n=>{let e=Math.ceil(n/6e4);return ot(e/60)+":"+String(e%60).padStart(2,"0")},q0=!1;function Y0(){q0=!0,H.name="",H.nameOk=0,H.nameT=0,tn(),!U("menu").hidden&&U("load").hidden&&Sf(ne("\u042D\u0442\u043E \u0438\u043C\u044F \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442\u043E. \u041F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0434\u0440\u0443\u0433\u043E\u0435."))}async function lM(){if(!(!Ri||!H.name||H.nameOk))try{await Eo("/name",{method:"POST",body:JSON.stringify({id:H.id,n:H.name})}),H.nameOk=1,tn(),Z0()}catch(n){n.st===409?Y0():n.st===429&&(H.name=n.b.n,H.nameOk=1,tn(),Mo())}}async function Z0(){let n=H.top[0],e=bo(),t=sr();n&&!(H.wait.all?.p>=n.p)&&(H.wait.all={p:n.p,s:n.s||1}),t&&!(H.wait[e]?.p>=t)&&(H.wait[e]={p:t,s:H.day.s||1}),tn();for(let[i,s]of Object.entries(H.wait))try{await W0({d:i==="all"?0:i,p:s.p,s:s.s})}catch{}}function Sf(n=""){Un("nick",!1),U("nickE").textContent=n||(q0?ne("\u042D\u0442\u043E \u0438\u043C\u044F \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442\u043E. \u041F\u0440\u0438\u0434\u0443\u043C\u0430\u0439 \u0434\u0440\u0443\u0433\u043E\u0435."):"");let e=U("nickI");e.value=window.PLAYER_NAME||ne("\u041F\u0438\u043B\u043E\u0442")+" "+(1e3+ot(Math.random()*9e3)),e.focus(),e.select()}function J0(){let n=Mc(),e=U("nameI");document.activeElement!==e&&(e.value=H.name),e.disabled=U("nameB").disabled=n>0,U("nameN").classList.remove("bad"),U("nameN").textContent=n?ne("\u0421\u043D\u043E\u0432\u0430 \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043C\u044F \u043C\u043E\u0436\u043D\u043E \u0447\u0435\u0440\u0435\u0437 {0}",kd(n)):ne("\u0418\u043C\u044F \u0432\u0438\u0434\u044F\u0442 \u0432\u0441\u0435 \u0438\u0433\u0440\u043E\u043A\u0438. \u041C\u0435\u043D\u044F\u0442\u044C \u0435\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0437 \u0432 \u0441\u0443\u0442\u043A\u0438.")}async function cM(n,e){tr(e,[["\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u2026"]]);try{let{top:t,me:i}=await Eo("/top?d="+(n||"all")+"&id="+H.id);if((Zi?bo():0)!==n)return;let s=t.map((r,o)=>[o+1+". "+r.n,n&&zd[o]?ne("+{0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432",zd[o]):ne("\u0441\u0435\u043A\u0442\u043E\u0440 {0}",r.s),Mt(r.p)]);i&&!t.some(r=>r.me)&&s.push([i.place+". "+H.name,"",Mt(i.best)]),tr(e,s.length?s:[["\u041F\u043E\u043A\u0430 \u043D\u0438\u043A\u043E\u0433\u043E. \u0411\u0443\u0434\u044C \u043F\u0435\u0440\u0432\u044B\u043C."]]),[...e.children].forEach((r,o)=>r.classList.toggle("me",!!(t[o]?.me||i&&o===t.length)))}catch{tr(e,[["\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C."]])}}var ce={scene:null,yaw:-.75,vy:.12,drop:0,idle:0,tab:0,pv:null},vd=(...n)=>new L(...n);function uM(){let n=ce.scene=new ps,[e,t]=Lm(),i=new Ce(e,Cc($d,.06,.7,{roughness:.62,metalness:.35},.38));n.add(i,new Ce(t,Dn())),i.receiveShadow=i.castShadow=!0;let s=new ps;s.add(new Ce(new _n(44,15,50),new fn({color:2369324,side:dn})));for(let x of[-11,0,11])for(let p of[-12,0,12]){let f=new Ce(new _n(6,.2,2),new fn({color:new ye(7,6.2,5)}));f.position.set(x,7,p),s.add(f)}{let x=new Ce(new _n(26,11,.2),new fn({color:new ye(.9,1.1,1.5)}));x.position.z=-24,s.add(x)}let r=new Hs(An);n.environment=r.fromScene(s,.03).texture,n.environmentIntensity=.75;let o=new Ce(_o.geometry,ef);o.frustumCulled=!1,o.renderOrder=-10;let a=new Xt;a.add(d0.clone(),tf.clone()),a.position.set(1e3,900,-5200),n.add(o,a),ce.sky=o;for(let x=0;x<2;x++){let[p,f]=sd(0),y=new Xt;y.add(new Ce(p,new Si({vertexColors:!0,roughness:.8,emissive:2765888,emissiveIntensity:.7})),new Ce(f,Dn())),y.scale.setScalar(x?34:60),y.position.set(x?60:-70,x?46:22,x?-300:-240),y.rotation.y=x?1.1:-1.9,n.add(y)}let l=new Fl(16770756,950,60,.75,.6,1.8);l.position.set(9,14,10),l.target.position.set(0,2,0),or&&(l.castShadow=!0,l.shadow.mapSize.set(ma,ma),l.shadow.bias=-4e-4,l.shadow.normalBias=.07,l.shadow.camera.near=4,l.shadow.camera.far=45);let c=new Jr(8830207,2.6);c.position.set(-6,9,-22),n.add(l,l.target,c,new Zo(13621478,3812384,.5));for(let[x,p,f,y,M]of[[-15,9,6,16756848,260],[15,9,-10,16756848,220],[0,4,16,12375295,130]]){let b=new Ws(y,M,40,1.8);b.position.set(x,p,f),n.add(b)}let u=ce.turn=new Xt;u.position.y=2.62,ce.h=new Ce(Ai.geometry,ws),ce.g=new Ce(Ai.geometry,Dn()),ce.w=new Ce(Ai.geometry,hc),ce.w.renderOrder=3,ce.g.material.color.setScalar(.4),ce.h.castShadow=ce.h.receiveShadow=!0,u.add(ce.h,ce.g,ce.w),n.add(u);let h=new Si({vertexColors:!0,roughness:.82,metalness:0}),m=new Si({vertexColors:!0,roughness:.55,metalness:0}),d=new Si({vertexColors:!0,roughness:.08,metalness:.8,envMapIntensity:2.5}),v=(x,p,f,y,M)=>{let b=bm(x),P=new Xt,A=new Ce(b.head,m),R=new Ce(b.body,h);return R.castShadow=R.receiveShadow=A.castShadow=A.receiveShadow=!0,A.position.set(...b.neck),A.rotation.x=-b.lean,P.add(R,A),b.extra&&P.add(new Ce(b.extra,x.pose==="helmet"?d:Dn())),P.position.set(p,f,y),P.rotation.y=M,P.scale.setScalar(1.3),n.add(P),{m:P,h:A,y:f,tilt:A.rotation.x,look:x.look||.5}};ce.men=[v({pose:"helmet",suit:12866847,trim:2303532,skin:14263166,hair:3810839,eye:4156282,boot:1841948,beard:0,vest:1,seed:3},5.3,.56,7.2,yt-.5),v({pose:"tablet",suit:3100523,trim:14714410,skin:15120278,hair:8016432,eye:4877114,boot:3812126,hat:"cap",hatc:14714410,ears:0,vest:1,seed:8},11,0,-2.2,yt+1.1),v({pose:"kneel",suit:5001544,trim:14201372,skin:11565653,hair:1380623,eye:2890768,boot:2761504,hat:"hard",hatc:15251484,gog:1,beard:.5,vest:1,seed:5,look:.06},3.75,.56,3.2,.95),v({pose:"hips",suit:4609114,trim:14278112,skin:9067068,hair:1051658,eye:2364940,boot:2499103,hat:"hard",hatc:15790056,ears:12728854,vest:1,seed:12},12.6,0,6.4,yt+.75)],ce.arc=new Ws(10473727,0,9,1.6);{let x=ce.men[2].m;x.updateMatrixWorld(),ce.tip=vd(.01,.86,-.745).applyMatrix4(x.matrixWorld)}ce.arc.position.copy(ce.tip),n.add(ce.arc);{let p=new mt;p.setAttribute("position",new Bt(new Float32Array(180),3)),ce.sp=new Gr(p,new qo({size:.05,color:new ye(9,4.6,1.6),transparent:!0,blending:Jn,depthWrite:!1})),ce.sp.frustumCulled=!1,ce.sv=Array.from({length:60},()=>({l:0,p:vd(0,-9,0),v:vd(0,0,0)})),n.add(ce.sp)}ce.side=[-1,1].map(x=>{let p=new Xt;return p.add(new Ce(Ai.geometry,ws),new Ce(Ai.geometry,Dn()),new Ce(Ai.geometry,hc)),p.children[0].castShadow=p.children[0].receiveShadow=!0,p.children[1].material.color.setScalar(.35),p.position.set(x*15.2,1.7,-14.5),p.rotation.y=x*-.55+yt,p.scale.setScalar(.72),n.add(p),p})}var hM=new Yt({transparent:!0,depthWrite:!1,blending:Jn,uniforms:{t:cn.time},vertexShader:"varying vec3 n,v,w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 m=viewMatrix*q;n=normalMatrix*normal;v=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec3 n,v,w;uniform float t;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float s=.55+.45*sin(w.y*46.-t*5.),b=smoothstep(.93,1.,sin(w.y*1.6-t*1.7));gl_FragColor=vec4(vec3(.1,.5,1.)*(pow(f,2.)*1.2+.02)*s*(.92+.08*sin(t*37.))+vec3(.25,.7,1.)*b*.1,1.);}"}),t0=(n,e,t,i)=>{n.material=i?ws:hM,n.castShadow=i,e.visible=t.visible=i};function dM(){t0(ce.h,ce.g,ce.w,H.own.includes(kt[ti].id)),ce.side.forEach((t,i)=>t0(...t.children,H.own.includes(kt[(ti+(i?1:kt.length-1))%kt.length].id)));let n=kt[ti],e=wd(n,ce.pv??(H.paint[n.id]||0));ce.h.geometry=e.hull,ce.g.geometry=e.glow,ce.w.geometry=e.glass,ce.side.forEach((t,i)=>{let s=wd(kt[(ti+(i?1:kt.length-1))%kt.length]);t.children[0].geometry=s.hull,t.children[1].geometry=s.glow,t.children[2].geometry=s.glass})}function fM(n){cn.time.value+=n;let e=cn.time.value,t=Pe.aspect<1;ce.idle+=n,ce.drag||(ce.yaw+=ce.vy*n,ce.vy=rn(ce.vy,ce.idle>2.5?.22:0,1.6,n)),ce.drop=rn(ce.drop,0,5,n),ce.turn.rotation.y=ce.yaw+yt+ce.drop*.25,ce.turn.position.y=2.62+ce.drop,ce.men.forEach((i,s)=>{let r=Qe(e*1.5+s*1.7);i.m.position.y=i.y,i.m.scale.set(1.3+r*.003,1.3+r*.002,1.3+r*.006),i.h.rotation.y=rn(i.h.rotation.y,Qe(e*.31+s*2.1)>.1?Qe(e*.43+s*5)*i.look:0,2.2,n),i.h.rotation.x=i.tilt+Qe(e*.7+s)*.04+(s===1?-.28:0)});{let i=Qe(e*.9)>-.2;ce.arc.intensity=i?6*(.5+Rt()*.9):0,ce.men[2].m.children[2].visible=i&&Rt()>.15;let s=ce.sp.geometry.attributes.position,r=i?2:0;ce.sv.forEach((o,a)=>{o.l-=n,o.l<=0&&r-- >0&&(o.l=.25+Rt()*.5,o.p.copy(ce.tip),o.v.set((Rt()-.5)*2.4,Rt()*2.2,(Rt()-.5)*2.4)),o.l>0?(o.v.y-=9*n,o.p.addScaledVector(o.v,n),o.p.y<.6&&o.v.y<0&&(o.v.y*=-.4,o.p.y=.6),s.setXYZ(a,o.p.x,o.p.y,o.p.z)):s.setXYZ(a,0,-50,0)}),s.needsUpdate=!0}Pe.position.set(t?0:1.5+Qe(e*.17)*.8,t?8.6:6.6+Qe(e*.23)*.3,t?21.5:18.5),Pe.up.set(0,1,0),De.set(t?0:-4.6,t?-1.6:3,0),Pe.lookAt(De),Pe.fov=t?62:50,window.__cam&&window.__cam(Pe,ce),Pe.updateProjectionMatrix(),Pe.updateMatrixWorld(),ce.sky.position.copy(Pe.position),Rc.value=0,Uc(),es&&es.gain.setTargetAtTime(0,tt.currentTime,.1)}{let n=0,e=U("hangar");e.addEventListener("pointerdown",t=>{t.target.closest("button,.bot")||(ce.drag=!0,n=t.clientX,e.setPointerCapture(t.pointerId))}),e.addEventListener("pointermove",t=>{if(!ce.drag)return;let i=(t.clientX-n)*.009;n=t.clientX,ce.yaw+=i,ce.vy=i*30,ce.idle=0});for(let t of["pointerup","pointercancel"])e.addEventListener(t,()=>{ce.drag=!1,ce.idle=0})}var ti=0;function $0(){ur(),g.daily="",Nc(),ce.scene||uM(),g.mode="hangar";for(let n of qd)pi[n].value.set(...Ac[0][n]);ti=Je(0,kt.findIndex(n=>n.id===H.ship)),ce.pv=null,ce.drop=3,xo=!0,Un("hangar",!1),As(),Rs.style.cursor="",Uc()}function As(){let n=kt[ti],e=H.own.includes(n.id),t=H.ship===n.id,i=(m,d,v)=>{let x=document.createElement(m);return d!==void 0&&(x.textContent=po(d)),v&&(x.className=v),x};dM(),U("crH").textContent=Mt(H.cr),U("hN").textContent=ne(n.name),U("hC").textContent=ne("{0} \u0438\u0437 {1}",ti+1,kt.length),U("hA").textContent=ne(n.about),U("hSp").textContent=ne(n.sp[0])+": "+ne(n.sp[1]),["gt0","gt1","gt2"].forEach((m,d)=>U(m).setAttribute("aria-pressed",ce.tab===d)),U("gp0").hidden=ce.tab!==0,U("ups").hidden=ce.tab!==1,U("gp2").hidden=ce.tab!==2,U("hS").replaceChildren(...[["\u0429\u0438\u0442",n.hp/180],["\u0423\u0440\u043E\u043D",n.dmg/1.9],["\u041C\u0430\u043D\u0451\u0432\u0440",n.turn/1.45],["\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C",(n.v-.7)/.5],["\u0424\u043E\u0440\u0441\u0430\u0436",n.en/1.6],["\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0435 \u043F\u0443\u0448\u043A\u0438",.8/n.heat]].map(([m,d])=>{let v=i("div"),x=i("div",void 0,"bar"),p=i("i");return p.style.width=d*100+"%",x.append(p),v.append(i("span",m),x),v}));let s=U("hB"),r=l0(n),o=H.cr>=n.price;s.textContent=t?ne("\u0412\u044B\u0431\u0440\u0430\u043D"):e?ne("\u0412\u044B\u0431\u0440\u0430\u0442\u044C"):r&&!o?ne("\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 {0} \u2666",Mt(n.price-H.cr)):ne("\u041A\u0443\u043F\u0438\u0442\u044C \u0437\u0430 {0}",Mt(n.price)+" \u2666"),s.hidden=t,s.classList.toggle("buy",!e),s.disabled=!e&&!(r&&o),U("hGo").hidden=!e,U("hL2").hidden=e,e||U("hL2").replaceChildren(...[[r,_b[n.need],ne("\u0441\u0435\u043A\u0442\u043E\u0440 {0} \u0438\u0437 {1}",nt(H.ms,n.need),n.need)],[o,"\u041D\u0430\u043A\u043E\u043F\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B",ne("{0} \u0438\u0437 {1}",Mt(nt(H.cr,n.price)),Mt(n.price))]].map(([m,d,v])=>{let x=i("div",void 0,m?"ok":"");return x.append(i("b",m?"\u2713":"\u2022"),i("span",d),i("em",v)),x})),U("hN").classList.toggle("lk",!e),U("ups").replaceChildren(...yb.map(([m,d,v])=>{let x=_a(n),p=x[m],f=i("button",void 0,"opt up"),y=i("span",d),M=i("i",void 0,"pips");f.id="u-"+m;for(let b=0;b<Gl;b++)M.append(i("u",void 0,b<p?"on":""));return y.append(i("small",v),M),f.append(y,i("em",p>=Gl?"\u041C\u0430\u043A\u0441.":Mt(od(p,n)))),f.disabled=p>=Gl||!e||H.cr<od(p,n),f.onclick=()=>{let b=od(x[m],n);if(x[m]>=Gl||!e||H.cr<b)return;let P=bd(x[m]);H.cr-=b,x[m]++,tn(),Ze("buy",.9),bd(x[m])!==P&&(ce.drop=.8),As()},f}));let a=H.paint[n.id]||0,l=ce.pv??a;U("pnt").replaceChildren(...da.map(([m,d,v,x],p)=>{let f=i("button",void 0,"sw"),y=M=>"#"+new ye(M).getHexString();return f.id="p-"+p,f.style.background=`linear-gradient(135deg,${y(p?d:n.W)} 58%,${y(p?v:n.O)} 58%)`,f.setAttribute("aria-label",ne(m)),f.setAttribute("aria-pressed",l===p),f.onclick=()=>{ce.pv=p,e&&H.pown.includes(p)&&(H.paint[n.id]=p,tn()),As()},f}));let c=da[l],u=H.pown.includes(l),h=U("pB");U("pN").textContent=ne(c[0]),h.hidden=u&&(a===l||!e),h.textContent=e?ne(H.cr>=c[3]?"\u041A\u0443\u043F\u0438\u0442\u044C \u043A\u0440\u0430\u0441\u043A\u0443 \u0437\u0430 {0}":"\u041D\u0443\u0436\u043D\u043E {0} \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u043E\u0432",c[3]):ne("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u0443\u043F\u0438 \u043A\u043E\u0440\u0430\u0431\u043B\u044C"),h.disabled=!e||H.cr<c[3]}U("pB").onclick=()=>{let n=ce.pv,e=da[n];!e||H.pown.includes(n)||H.cr<e[3]||(H.cr-=e[3],H.pown.push(n),H.paint[kt[ti].id]=n,tn(),Ze("buy",.9),As())};[0,1,2].forEach(n=>U("gt"+n).onclick=()=>{ce.tab=n,As()});U("hB").onclick=()=>{let n=kt[ti];if(!H.own.includes(n.id)){if(H.cr<n.price||!l0(n))return;H.cr-=n.price,H.own.push(n.id),Ze("buy",1),ce.drop=1.2}H.ship=n.id,tn(),As()};var ya=n=>{ti=(ti+n+kt.length)%kt.length,ce.pv=null,ce.drop=4,As()};U("hL").onclick=()=>ya(-1);U("hR").onclick=()=>ya(1);addEventListener("keydown",n=>{g.mode==="hangar"&&(n.code==="ArrowLeft"&&ya(-1),n.code==="ArrowRight"&&ya(1))});addEventListener("click",n=>{n.target.closest("button")&&(ur(),Ze("ui",.5))});var Zi=0;function Ef(){let n=Zi?bo():0,e=Zi?sr()?[{p:sr()}]:[]:H.top;U("tab0").setAttribute("aria-pressed",!Zi),U("tab1").setAttribute("aria-pressed",!!Zi),U("tabN").textContent=Zi?ne("\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0441\u0441\u0430 \u0438 \u043E\u0434\u0438\u043D \u043A\u043E\u0440\u0430\u0431\u043B\u044C \xAB\u0421\u0442\u0440\u0438\u0436\xBB \u0431\u0435\u0437 \u043F\u0440\u043E\u043A\u0430\u0447\u043A\u0438. \u041D\u043E\u0432\u0430\u044F \u0431\u0443\u0434\u0435\u0442 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443.")+" "+ne("\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B\u044B \u0437\u0430 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0434\u043D\u044F \u043F\u043E\u043B\u0443\u0447\u0430\u0442 6 \u043B\u0443\u0447\u0448\u0438\u0445 \u0432 \u043F\u043E\u043B\u043D\u043E\u0447\u044C \u043F\u043E \u0413\u0440\u0438\u043D\u0432\u0438\u0447\u0443: 300, 250, 200, 150, 100 \u0438 50."):"",tr(U("recT"),e.length?e.map((t,i)=>[i+1+". "+Mt(t.p),t.s?ne("\u0441\u0435\u043A\u0442\u043E\u0440 {0}, {1}",t.s,ne(t.k)):Zi?ne("\u043F\u043E\u043F\u044B\u0442\u043E\u043A: {0}",H.day.n):"\u0438\u0437 \u043F\u0440\u043E\u0448\u043B\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438",(Xd(t.p)||[0,""])[1]]):[["\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E. \u0421\u043B\u0435\u0442\u0430\u0439 \u0445\u043E\u0442\u044F \u0431\u044B \u0440\u0430\u0437."]]),U("netW").hidden=!Ri,Ri&&cM(n,U("netT")),tr(U("recP"),Object.values(fa).map(([t,i])=>[t,Mt(i)])),tr(U("recM"),wc.map(([t,i])=>[i,Mt(t)])),Un("recs",!1)}var K0="menu";function Aa(){if(!U("nick").hidden)return!0;if(g.mode==="play")Fc();else if(!U("sett").hidden)Q0();else if(!U("recs").hidden)Un("menu",!1);else if(g.mode==="pause")V0();else if(g.mode==="over"||g.mode==="hangar")So();else return!1;return!0}window.gameBack=Aa;window.gamePause=Fc;var pM=[["q","\u0413\u0440\u0430\u0444\u0438\u043A\u0430"],["vm","\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0438"],["vs","\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u0437\u0432\u0443\u043A\u043E\u0432"],["auto","\u0410\u0432\u0442\u043E\u043E\u0433\u043E\u043D\u044C \u043F\u043E \u0446\u0435\u043B\u0438"],["invert","\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u0432\u0432\u0435\u0440\u0445/\u0432\u043D\u0438\u0437"]],n0={auto:"\u0410\u0432\u0442\u043E",low:"\u041D\u0438\u0437\u043A\u0430\u044F",mid:"\u0421\u0440\u0435\u0434\u043D\u044F\u044F",high:"\u0412\u044B\u0441\u043E\u043A\u0430\u044F"};function Hd(){J0(),U("langs").replaceChildren(...Ys.map(([n,e])=>{let t=document.createElement("button");return t.id="l-"+n,t.lang=n,t.textContent=e,t.setAttribute("aria-pressed",Ye.lang===n),t.onclick=()=>{Ye.lang=n,Kl(),Tf(),Hd(),U("l-"+n).focus({focusVisible:!1})},t})),U("opts").replaceChildren(...pM.map(([n,e])=>{if(n==="vm"||n==="vs"){let s=document.createElement("label"),r=document.createElement("input"),o=document.createElement("em"),a=()=>{o.textContent=Ye[n]?Ye[n]+"%":ne("\u0412\u044B\u043A\u043B"),r.style.setProperty("--p",Ye[n]+"%")};s.className="opt vol",r.type="range",r.min=0,r.max=100,r.step=5,r.value=Ye[n],r.id="o-"+n,r.setAttribute("aria-label",ne(e)),a(),r.oninput=()=>{Ye[n]=+r.value,ur(),T0(),a(),Kl()},r.onchange=()=>{n==="vs"&&Ze("ring",.8)};let l=document.createElement("span");return l.textContent=ne(e),s.append(l,r,o),s}let t=document.createElement("button"),i=document.createElement("em");return t.className="opt",t.id="o-"+n,t.append(ne(e),i),i.textContent=n==="q"?ne(n0[Ye.q])+((ni?Ye.q==="high"!=!mn:Ye.q!=="low"!==or)?ne(", \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0438\u0433\u0440\u0443"):""):ne(Ye[n]?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B"),n!=="q"&&t.setAttribute("aria-pressed",Ye[n]),t.onclick=()=>{if(n==="q"){let s=Object.keys(n0);Ye.q=s[(s.indexOf(Ye.q)+1)%4],Hn=1,uo()}else Ye[n]=!Ye[n];Kl(),Hd(),U("o-"+n).focus({focusVisible:!1})},t}))}var Zl=!1;async function mM(n){if(!window.adBreak||Zl){Zl||n();return}Zl=!0;try{await window.adBreak(()=>tt&&tt.suspend())}catch{}Zl=!1,tt&&!document.hidden&&tt.resume(),n()}window.CLOUD_T=n=>{H.cloudT=n,tn()};window.gameSound=n=>{tt&&(n?tt.resume():tt.suspend())};window.SUPPORT_URL&&(U("supW").hidden=!1,U("supA").href=window.SUPPORT_URL);var j0=navigator.standalone||matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches;Ec==="web"&&!document.fullscreenEnabled&&/iPhone|iPod/.test(navigator.userAgent)&&!j0&&window.top===window&&(U("fsB").hidden=!1,U("fsB").onclick=()=>Un("home",!1),U("homeX").onclick=()=>Un("menu",!1));Ec!=="win"&&document.fullscreenEnabled&&!j0&&(U("fsB").hidden=!1,U("fsB").onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})});var wf=n=>{K0=n,Hd(),Un("sett",!1)},Q0=()=>Un(K0,!1);U("play").onclick=()=>wa();U("dayB").onclick=()=>wa(!0);U("again").onclick=()=>{let n=!!g.daily;mM(()=>wa(n))};U("resume").onclick=V0;U("pauseB").onclick=Aa;U("toMenu").onclick=U("ovM").onclick=So;U("hangB").onclick=U("ovH").onclick=$0;U("hX").onclick=So;U("hGo").onclick=()=>{let n=kt[ti];H.own.includes(n.id)&&(H.ship=n.id,tn(),wa())};U("recB").onclick=Ef;U("tab0").onclick=()=>{Zi=0,Ef()};U("tab1").onclick=()=>{Zi=1,Ef()};var fo=!1;U("nickF").onsubmit=async n=>{if(n.preventDefault(),fo)return;fo=!0,U("nickE").textContent=ne("\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u044E \u0438\u043C\u044F\u2026");let e=await Mf(U("nickI").value);fo=!1,U("nickE").textContent=e,!e||H.name?(U("nickI").blur(),So()):(U("nickI").focus(),U("nickI").select())};U("nickI").oninput=()=>U("nickE").textContent="";U("nameF").onsubmit=async n=>{if(n.preventDefault(),fo||U("nameI").value.trim()===H.name)return;fo=!0,U("nameN").textContent=ne("\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u044E \u0438\u043C\u044F\u2026");let e=await Mf(U("nameI").value);fo=!1,e||U("nameI").blur(),e&&!Mc()?(U("nameN").textContent=e,U("nameN").classList.add("bad")):J0()};U("recX").onclick=()=>Un("menu",!1);U("setB").onclick=()=>wf("menu");U("setP").onclick=()=>wf("pause");U("setX").onclick=Q0;Ec==="win"&&(U("quit").hidden=!1,U("quit").onclick=()=>window.close());var Vd=[];{let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),e;for(;e=n.nextNode();){let t=e.nodeValue.trim();/[а-яё]/i.test(t)&&!/SCRIPT|STYLE/.test(e.parentNode.tagName)&&Vd.push([e,t])}for(let t of document.querySelectorAll("[aria-label],[placeholder]"))for(let i of["aria-label","placeholder"]){let s=t.getAttribute(i);s&&/[а-яё]/i.test(s)&&Vd.push([t,s,i])}}function Tf(){a0();for(let n of document.querySelectorAll(".logo")){let e=ne("\u0421\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430").split(" "),t=e.pop();n.replaceChildren(...[["a",e.join(" ")],["b",t]].map(([i,s])=>{let r=document.createElement("span");return r.className=i,r.textContent=s+(i==="a"?" ":""),r}))}document.documentElement.lang=Ye.lang,document.title=ne("\u0421\u043A\u0432\u043E\u0437\u044C \u043A\u043E\u043B\u044C\u0446\u0430");for(let[n,e,t]of Vd)t?n.setAttribute(t,ne(e)):n.nodeValue=n.nodeValue.replace(n.nodeValue.trim(),()=>ne(e));U("keys").textContent=ni?ne("\u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0440\u0443\u043B\u0438\u0442\u044C. \u0421\u043F\u0440\u0430\u0432\u0430 \u043E\u0433\u043E\u043D\u044C, \u0444\u043E\u0440\u0441\u0430\u0436 \u0438 \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C."):ne("WASD \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438: \u043F\u043E\u043B\u0451\u0442. \u041B\u041A\u041C: \u043E\u0433\u043E\u043D\u044C. \u041F\u041A\u041C: \u0444\u043E\u0440\u0441\u0430\u0436. E: \u0441\u043F\u0435\u0446\u043F\u0440\u0438\u0451\u043C. Q: \u043B\u0435\u0442\u0435\u0442\u044C \u0431\u043E\u043A\u043E\u043C. Esc: \u043F\u0430\u0443\u0437\u0430.")+(Ec==="win"?ne(" F11: \u043E\u043A\u043D\u043E."):""),U("langB").textContent=Ys[pa][1],Gd=-1,U("goal").textContent="",Mo(),g.mode==="pause"&&(U("c0").textContent=ts(),U("c1").textContent=U("c2").textContent="",U("specN").textContent=ne(mi().sp[0]),g.boss&&(U("bossN").textContent=ne(lr[g.boss.type].name)))}U("langB").onclick=()=>wf("menu");var Gd=-1,i0=-1,yd=-1;U("pips").append(...Array.from({length:vo},()=>document.createElement("i")));function gM(){if(U("hud").hidden)return;let n=Math.round(g.v*6);if(n!==i0&&(U("v").textContent=i0=n),U("sp").className=g.boosting?"boost":"",g.score!==Gd){U("score").textContent=Mt(Gd=g.score);let r=g.goals[0];U("goal").textContent=r?r[2]?ne("\u0434\u043E \u0440\u0435\u043A\u043E\u0440\u0434\u0430 {0}",Mt(r[1]-g.score+1)):ne("{0}: \u0435\u0449\u0451 {1}",r[0],Mt(r[1]-g.score+1)):g.score?ne("\u0442\u044B \u043B\u0438\u0434\u0435\u0440"):"",U("goal").className=r?"":"gold"}let e=oc();U("mul").textContent="\xD7"+e,U("mulI").style.transform=`scaleX(${e>=r0?1:g.combo%Md/Md})`,U("cry").textContent=g.cry;let t=mi().sp[2];U("specB").style.setProperty("--k",(1-g.spCd/t)*100+"%"),U("specB").classList.toggle("ok",g.spCd<=0);for(let[r,o]of[["bub","pS"],["triple","pT"],["slow","pW"]]){let a=U(o);a.hidden===g[r]>0&&(a.hidden=!(g[r]>0)),g[r]>0&&a.style.setProperty("--w",g[r]/{bub:20,triple:9,slow:6}[r]*100+"%")}U("ht").style.transform=`scaleX(${g.heat/100})`,U("ht").style.background=g.hot?"#ff4b36":g.heat>70?"#ff9a2e":"",U("htL").textContent=ne(g.hot?"\u041F\u0443\u0448\u043A\u0438: \u043F\u0435\u0440\u0435\u0433\u0440\u0435\u0432":"\u041D\u0430\u0433\u0440\u0435\u0432 \u043F\u0443\u0448\u0435\u043A"),U("fireB").classList.toggle("hot",g.hot),U("hp").style.transform=`scaleX(${g.hp/Dt.hp})`,U("hp").style.background=g.hp<Dt.hp*.3?"#ff4b36":"",U("en").style.transform=`scaleX(${g.en/Dt.tank})`,U("hit").style.opacity=g.hurt;let i=g.hp>0&&g.hp<Dt.hp*.3;U("hud").classList.toggle("low",i),U("hpL").textContent=ne(i?"\u0429\u0438\u0442 \u043D\u0430 \u0438\u0441\u0445\u043E\u0434\u0435":"\u0429\u0438\u0442"),U("htV").textContent=Math.round(g.heat)+"%",U("hpV").textContent=Math.max(0,Math.round(g.hp)),U("enV").textContent=Math.round(g.en/Dt.tank*100)+"%",yd!==g.passed&&(yd=g.passed,[...U("pips").children].forEach((r,o)=>r.classList.toggle("y",o<yd)));let s=U("ret");g.target&&Ct.visible?(Yi(g.target,De).project(Pe),s.removeAttribute("hidden"),s.style.transform=`translate(${(De.x*.5+.5)*innerWidth}px,${(.5-De.y*.5)*innerHeight}px)`,s.setAttribute("class",g.lockT>=1?"lock":""),U("arc").style.strokeDashoffset=264*(1-g.lockT)):s.setAttribute("hidden","")}var sc=0,Jl=0,_d=0,eo=0;function Sc(n){if(requestAnimationFrame(Sc),window.__test)return;let e=sc?(n-sc)/1e3:1/60;sc=n;let t=Et(e,.001,.05);if(!(g.mode==="pause"||g.mode==="over")&&(g.mode!=="play"&&iM(),Af(t),Ye.q==="auto"&&e<.3&&(Jl+=e,_d++,Jl>1.5))){let i=_d/Jl;Jl=_d=0,eg(i)}}var $l=null,s0=!1;function eg(n){if(eo>0){eo--;return}if($l){let[e,t]=$l;if($l=null,n<t*1.06&&t>27){s0=!0,Hn=e,eo=2,uo();return}}n<48&&Hn>.5&&!(s0&&n>27)?($l=[Hn,n],Hn=Je(.5,Hn*(n<32?.78:.88)),eo=1,uo()):n<27&&Hn<=.5&&mn?(Mn.blur?Mn.blur=0:Mn.fog&&(Mn.fog=0),eo=2):n>57&&Hn<1&&!Sc.up&&(Hn=nt(1,Hn*1.08),eo=4,uo(),Hn>=1&&(Sc.up=!0))}function Af(n){g.mode==="hangar"&&ce.scene?fM(n):tM(n),Xb(n),gM()}An.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),U("load").classList.remove("rdy"),U("load").textContent=ne("\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0441\u0438\u043B\u0430 \u0438\u0433\u0440\u0443. \u041E\u0442\u043A\u0440\u043E\u0439 \u0435\u0451 \u0437\u0430\u043D\u043E\u0432\u043E."),U("load").hidden=!1,U("load").style.opacity=1});Ht.traverse(n=>{n.isMesh&&n.material.isMeshStandardMaterial&&(n.castShadow=n!==ca&&!Ss.getObjectById(n.id),n.receiveShadow=n!==ca,n.material===hc&&(n.castShadow=n.receiveShadow=!1))});window.__g={tx:ne,TEXT:Qo,applyLang:Tf,gar:ce,SHIPS:kt,sects:Ts,chunks:Lc,tr:$s,buf:ho,inTun:_c,foes0:ei,autoQ:eg,dyn:()=>Hn,fleet:Ss,stations:cf,setShip:sf,drawHangar:As,placeSect:R0,cam:Pe,pows:Dc,gates:Ic,special:Ea,setSector:n=>{g.sector=n,pf(!0)},goals:L0,setName:Mf,loadRiv:bf,bolts:lo,reds:Sa,crys:Ma,I:At,P:H,BOSS:lr,openHangar:$0,gameOver:G0,G:g,S:Ye,FX:Mn,quest:Sn,newQuest:yf,QUESTS:ea,claim:X0,menuInfo:Mo,toast:vf,upOf:_a,tick:Af,start:wa,toMenu:So,renderer:An,foes:ei,haz:Wn,ship:Ct,spawnFoe:Cd,progress:mf,reset:Nc};Tf();uo();So();Af(1/60);bf();lM();Ki=()=>{Ki=null,ur(),U("load").style.opacity=0,U("load").style.pointerEvents="none",!H.name&&(!window.__test||window.__splash)&&Sf(),setTimeout(()=>{U("load").hidden=!0},500)};window.__test&&!window.__splash?(Ki(),U("load").hidden=!0):(U("load").classList.add("rdy"),U("loadT").textContent=ne("\u0418\u0433\u0440\u0430\u0442\u044C"),U("load").onclick=()=>Ki&&Ki(),U("loadB").classList.add("in"),addEventListener("keydown",n=>{Ki&&(n.preventDefault(),Ki())}));requestAnimationFrame(Sc);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
