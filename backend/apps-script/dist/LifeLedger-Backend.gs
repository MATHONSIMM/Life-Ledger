/* Life Ledger backend (by M-Tech Business Solutions), built 2026-12-19 from Vendor.gs, Security.gs, Core.gs, Engine.gs, Statements.gs, Money.gs, Life.gs, Alerts.gs, Seed.gs, Files.gs.
   Paste this whole file into Code.gs in the Apps Script editor (replace everything), save, run setup,
   then Deploy > Manage deployments > Edit > New version. Steps: backend/SETUP.md. */

/* ======================= Vendor.gs ======================= */
/** Bundled crypto for the KCM backend: @noble/hashes (argon2id, hmac, sha1, sha256) and @noble/ciphers (aes-gcm).
 * MIT License, (c) Paul Miller (paulmillr.com). Audited libraries. Rebuild: see scripts/build_backend.py. Do not edit. */
(()=>{var gt=BigInt(4294967295),$t=BigInt(32);function Qt(e,t=!1){return t?{h:Number(e&gt),l:Number(e>>$t&gt)}:{h:Number(e>>$t&gt)|0,l:Number(e&gt)|0}}var J=(e,t,n)=>e>>>n|t<<32-n,$=(e,t,n)=>e<<32-n|t>>>n,yt=(e,t,n)=>e<<64-n|t>>>n-32,wt=(e,t,n)=>e>>>n-32|t<<64-n,At=(e,t)=>t,mt=(e,t)=>e;function vt(e,t,n,r){let s=(t>>>0)+(r>>>0);return{h:e+n+(s/2**32|0)|0,l:s|0}}var it=(e,t,n)=>(e>>>0)+(t>>>0)+(n>>>0),ct=(e,t,n,r)=>t+n+r+(e/2**32|0)|0;function Ee(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"}function Q(e){if(!Number.isSafeInteger(e)||e<0)throw new Error("positive integer expected, got "+e)}function _(e,...t){if(!Ee(e))throw new Error("Uint8Array expected");if(t.length>0&&!t.includes(e.length))throw new Error("Uint8Array expected of length "+t+", got length="+e.length)}function te(e){if(typeof e!="function"||typeof e.create!="function")throw new Error("Hash should be wrapped by utils.createHasher");Q(e.outputLen),Q(e.blockLen)}function G(e,t=!0){if(e.destroyed)throw new Error("Hash instance has been destroyed");if(t&&e.finished)throw new Error("Hash#digest() has already been called")}function Bt(e,t){_(e);let n=t.outputLen;if(e.length<n)throw new Error("digestInto() expects output buffer of length at least "+n)}function tt(e){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}function Z(e){return new Uint32Array(e.buffer,e.byteOffset,Math.floor(e.byteLength/4))}function A(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function Ut(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function C(e,t){return e<<32-t|e>>>t}function Ht(e,t){return e<<t|e>>>32-t>>>0}var ee=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function ne(e){return e<<24&4278190080|e<<8&16711680|e>>>8&65280|e>>>24&255}var O=ee?e=>e:e=>ne(e);function Se(e){for(let t=0;t<e.length;t++)e[t]=ne(e[t]);return e}var Y=ee?e=>e:Se;function re(e){if(typeof e!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(e))}function k(e){return typeof e=="string"&&(e=re(e)),_(e),e}function Lt(e){return typeof e=="string"&&(e=re(e)),_(e),e}var N=class{};function Et(e){let t=r=>e().update(k(r)).digest(),n=e();return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.create=()=>e(),t}function oe(e){let t=(r,s)=>e(s).update(k(r)).digest(),n=e({});return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.create=r=>e(r),t}var se=Uint8Array.from([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,14,10,4,8,9,15,13,6,1,12,0,2,11,7,5,3,11,8,12,0,5,2,15,13,10,14,3,6,7,1,9,4,7,9,3,1,13,12,11,14,2,6,5,10,4,0,15,8,9,0,5,7,2,4,10,15,14,1,11,12,6,8,3,13,2,12,6,10,0,11,8,3,4,13,7,5,15,14,1,9,12,5,1,15,14,13,4,10,0,7,6,3,9,2,8,11,13,11,7,14,12,1,3,9,5,0,15,4,8,6,2,10,6,15,14,9,11,3,0,8,12,2,13,7,1,4,10,5,10,2,8,4,7,6,1,5,15,11,9,14,3,12,13,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,14,10,4,8,9,15,13,6,1,12,0,2,11,7,5,3,11,8,12,0,5,2,15,13,10,14,3,6,7,1,9,4,7,9,3,1,13,12,11,14,2,6,5,10,4,0,15,8,9,0,5,7,2,4,10,15,14,1,11,12,6,8,3,13,2,12,6,10,0,11,8,3,4,13,7,5,15,14,1,9]);function _e(e,t,n,r){if(typeof e.setBigUint64=="function")return e.setBigUint64(t,n,r);let s=BigInt(32),o=BigInt(4294967295),i=Number(n>>s&o),c=Number(n&o),h=r?4:0,f=r?0:4;e.setUint32(t+h,i,r),e.setUint32(t+f,c,r)}function St(e,t,n){return e&t^~e&n}function _t(e,t,n){return e&t^e&n^t&n}var et=class extends N{constructor(t,n,r,s){super(),this.finished=!1,this.length=0,this.pos=0,this.destroyed=!1,this.blockLen=t,this.outputLen=n,this.padOffset=r,this.isLE=s,this.buffer=new Uint8Array(t),this.view=Ut(this.buffer)}update(t){G(this),t=k(t),_(t);let{view:n,buffer:r,blockLen:s}=this,o=t.length;for(let i=0;i<o;){let c=Math.min(s-this.pos,o-i);if(c===s){let h=Ut(t);for(;s<=o-i;i+=s)this.process(h,i);continue}r.set(t.subarray(i,i+c),this.pos),this.pos+=c,i+=c,this.pos===s&&(this.process(n,0),this.pos=0)}return this.length+=t.length,this.roundClean(),this}digestInto(t){G(this),Bt(t,this),this.finished=!0;let{buffer:n,view:r,blockLen:s,isLE:o}=this,{pos:i}=this;n[i++]=128,A(this.buffer.subarray(i)),this.padOffset>s-i&&(this.process(r,0),i=0);for(let l=i;l<s;l++)n[l]=0;_e(r,s-8,BigInt(this.length*8),o),this.process(r,0);let c=Ut(t),h=this.outputLen;if(h%4)throw new Error("_sha2: outputLen should be aligned to 32bit");let f=h/4,a=this.get();if(f>a.length)throw new Error("_sha2: outputLen bigger than state");for(let l=0;l<f;l++)c.setUint32(4*l,a[l],o)}digest(){let{buffer:t,outputLen:n}=this;this.digestInto(t);let r=t.slice(0,n);return this.destroy(),r}_cloneInto(t){t||(t=new this.constructor),t.set(...this.get());let{blockLen:n,buffer:r,length:s,finished:o,destroyed:i,pos:c}=this;return t.destroyed=i,t.finished=o,t.length=s,t.pos=c,s%n&&t.buffer.set(r),t}clone(){return this._cloneInto()}},v=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var U=Uint32Array.from([4089235720,1779033703,2227873595,3144134277,4271175723,1013904242,1595750129,2773480762,2917565137,1359893119,725511199,2600822924,4215389547,528734635,327033209,1541459225]),u=new Uint32Array(32);function W(e,t,n,r,s,o){let i=s[o],c=s[o+1],h=u[2*e],f=u[2*e+1],a=u[2*t],l=u[2*t+1],x=u[2*n],b=u[2*n+1],d=u[2*r],p=u[2*r+1],y=it(h,a,i);f=ct(y,f,l,c),h=y|0,{Dh:p,Dl:d}={Dh:p^f,Dl:d^h},{Dh:p,Dl:d}={Dh:At(p,d),Dl:mt(p,d)},{h:b,l:x}=vt(b,x,p,d),{Bh:l,Bl:a}={Bh:l^b,Bl:a^x},{Bh:l,Bl:a}={Bh:J(l,a,24),Bl:$(l,a,24)},u[2*e]=h,u[2*e+1]=f,u[2*t]=a,u[2*t+1]=l,u[2*n]=x,u[2*n+1]=b,u[2*r]=d,u[2*r+1]=p}function j(e,t,n,r,s,o){let i=s[o],c=s[o+1],h=u[2*e],f=u[2*e+1],a=u[2*t],l=u[2*t+1],x=u[2*n],b=u[2*n+1],d=u[2*r],p=u[2*r+1],y=it(h,a,i);f=ct(y,f,l,c),h=y|0,{Dh:p,Dl:d}={Dh:p^f,Dl:d^h},{Dh:p,Dl:d}={Dh:J(p,d,16),Dl:$(p,d,16)},{h:b,l:x}=vt(b,x,p,d),{Bh:l,Bl:a}={Bh:l^b,Bl:a^x},{Bh:l,Bl:a}={Bh:yt(l,a,63),Bl:wt(l,a,63)},u[2*e]=h,u[2*e+1]=f,u[2*t]=a,u[2*t+1]=l,u[2*n]=x,u[2*n+1]=b,u[2*r]=d,u[2*r+1]=p}function Ie(e,t={},n,r,s){if(Q(n),e<0||e>n)throw new Error("outputLen bigger than keyLen");let{key:o,salt:i,personalization:c}=t;if(o!==void 0&&(o.length<1||o.length>n))throw new Error("key length must be undefined or 1.."+n);if(i!==void 0&&i.length!==r)throw new Error("salt must be undefined or "+r);if(c!==void 0&&c.length!==s)throw new Error("personalization must be undefined or "+s)}var Vt=class extends N{constructor(t,n){super(),this.finished=!1,this.destroyed=!1,this.length=0,this.pos=0,Q(t),Q(n),this.blockLen=t,this.outputLen=n,this.buffer=new Uint8Array(t),this.buffer32=Z(this.buffer)}update(t){G(this),t=k(t),_(t);let{blockLen:n,buffer:r,buffer32:s}=this,o=t.length,i=t.byteOffset,c=t.buffer;for(let h=0;h<o;){this.pos===n&&(Y(s),this.compress(s,0,!1),Y(s),this.pos=0);let f=Math.min(n-this.pos,o-h),a=i+h;if(f===n&&!(a%4)&&h+f<o){let l=new Uint32Array(c,a,Math.floor((o-h)/4));Y(l);for(let x=0;h+n<o;x+=s.length,h+=n)this.length+=n,this.compress(l,x,!1);Y(l);continue}r.set(t.subarray(h,h+f),this.pos),this.pos+=f,this.length+=f,h+=f}return this}digestInto(t){G(this),Bt(t,this);let{pos:n,buffer32:r}=this;this.finished=!0,A(this.buffer.subarray(n)),Y(r),this.compress(r,0,!0),Y(r);let s=Z(t);this.get().forEach((o,i)=>s[i]=O(o))}digest(){let{buffer:t,outputLen:n}=this;this.digestInto(t);let r=t.slice(0,n);return this.destroy(),r}_cloneInto(t){let{buffer:n,length:r,finished:s,destroyed:o,outputLen:i,pos:c}=this;return t||(t=new this.constructor({dkLen:i})),t.set(...this.get()),t.buffer.set(n),t.destroyed=o,t.finished=s,t.length=r,t.pos=c,t.outputLen=i,t}clone(){return this._cloneInto()}},Nt=class extends Vt{constructor(t={}){let n=t.dkLen===void 0?64:t.dkLen;super(128,n),this.v0l=U[0]|0,this.v0h=U[1]|0,this.v1l=U[2]|0,this.v1h=U[3]|0,this.v2l=U[4]|0,this.v2h=U[5]|0,this.v3l=U[6]|0,this.v3h=U[7]|0,this.v4l=U[8]|0,this.v4h=U[9]|0,this.v5l=U[10]|0,this.v5h=U[11]|0,this.v6l=U[12]|0,this.v6h=U[13]|0,this.v7l=U[14]|0,this.v7h=U[15]|0,Ie(n,t,64,16,16);let{key:r,personalization:s,salt:o}=t,i=0;if(r!==void 0&&(r=k(r),i=r.length),this.v0l^=this.outputLen|i<<8|65536|1<<24,o!==void 0){o=k(o);let c=Z(o);this.v4l^=O(c[0]),this.v4h^=O(c[1]),this.v5l^=O(c[2]),this.v5h^=O(c[3])}if(s!==void 0){s=k(s);let c=Z(s);this.v6l^=O(c[0]),this.v6h^=O(c[1]),this.v7l^=O(c[2]),this.v7h^=O(c[3])}if(r!==void 0){let c=new Uint8Array(this.blockLen);c.set(r),this.update(c)}}get(){let{v0l:t,v0h:n,v1l:r,v1h:s,v2l:o,v2h:i,v3l:c,v3h:h,v4l:f,v4h:a,v5l:l,v5h:x,v6l:b,v6h:d,v7l:p,v7h:y}=this;return[t,n,r,s,o,i,c,h,f,a,l,x,b,d,p,y]}set(t,n,r,s,o,i,c,h,f,a,l,x,b,d,p,y){this.v0l=t|0,this.v0h=n|0,this.v1l=r|0,this.v1h=s|0,this.v2l=o|0,this.v2h=i|0,this.v3l=c|0,this.v3h=h|0,this.v4l=f|0,this.v4h=a|0,this.v5l=l|0,this.v5h=x|0,this.v6l=b|0,this.v6h=d|0,this.v7l=p|0,this.v7h=y|0}compress(t,n,r){this.get().forEach((h,f)=>u[f]=h),u.set(U,16);let{h:s,l:o}=Qt(BigInt(this.length));u[24]=U[8]^o,u[25]=U[9]^s,r&&(u[28]=~u[28],u[29]=~u[29]);let i=0,c=se;for(let h=0;h<12;h++)W(0,4,8,12,t,n+2*c[i++]),j(0,4,8,12,t,n+2*c[i++]),W(1,5,9,13,t,n+2*c[i++]),j(1,5,9,13,t,n+2*c[i++]),W(2,6,10,14,t,n+2*c[i++]),j(2,6,10,14,t,n+2*c[i++]),W(3,7,11,15,t,n+2*c[i++]),j(3,7,11,15,t,n+2*c[i++]),W(0,5,10,15,t,n+2*c[i++]),j(0,5,10,15,t,n+2*c[i++]),W(1,6,11,12,t,n+2*c[i++]),j(1,6,11,12,t,n+2*c[i++]),W(2,7,8,13,t,n+2*c[i++]),j(2,7,8,13,t,n+2*c[i++]),W(3,4,9,14,t,n+2*c[i++]),j(3,4,9,14,t,n+2*c[i++]);this.v0l^=u[0]^u[16],this.v0h^=u[1]^u[17],this.v1l^=u[2]^u[18],this.v1h^=u[3]^u[19],this.v2l^=u[4]^u[20],this.v2h^=u[5]^u[21],this.v3l^=u[6]^u[22],this.v3h^=u[7]^u[23],this.v4l^=u[8]^u[24],this.v4h^=u[9]^u[25],this.v5l^=u[10]^u[26],this.v5h^=u[11]^u[27],this.v6l^=u[12]^u[28],this.v6h^=u[13]^u[29],this.v7l^=u[14]^u[30],this.v7h^=u[15]^u[31],A(u)}destroy(){this.destroyed=!0,A(this.buffer32),this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0)}},nt=oe(e=>new Nt(e));var Ct={Argond2d:0,Argon2i:1,Argon2id:2},ht=4,ie=e=>e===void 0?Uint8Array.of():Lt(e);function Wt(e,t){let n=e&65535,r=e>>>16,s=t&65535,o=t>>>16,i=Math.imul(n,s),c=Math.imul(r,s),h=Math.imul(n,o),f=Math.imul(r,o),a=(i>>>16)+(c&65535)+h,l=f+(c>>>16)+(a>>>16)|0,x=a<<16|i&65535;return{h:l,l:x}}function Ce(e,t){let{h:n,l:r}=Wt(e,t);return{h:(n<<1|r>>>31)&4294967295,l:r<<1&4294967295}}function It(e,t,n,r){let{h:s,l:o}=Ce(t,r),i=it(t,r,o);return{h:ct(i,e,n,s),l:i|0}}var m=new Uint32Array(256);function P(e,t,n,r){let s=m[2*e],o=m[2*e+1],i=m[2*t],c=m[2*t+1],h=m[2*n],f=m[2*n+1],a=m[2*r],l=m[2*r+1];({h:o,l:s}=It(o,s,c,i)),{Dh:l,Dl:a}={Dh:l^o,Dl:a^s},{Dh:l,Dl:a}={Dh:At(l,a),Dl:mt(l,a)},{h:f,l:h}=It(f,h,l,a),{Bh:c,Bl:i}={Bh:c^f,Bl:i^h},{Bh:c,Bl:i}={Bh:J(c,i,24),Bl:$(c,i,24)},{h:o,l:s}=It(o,s,c,i),{Dh:l,Dl:a}={Dh:l^o,Dl:a^s},{Dh:l,Dl:a}={Dh:J(l,a,16),Dl:$(l,a,16)},{h:f,l:h}=It(f,h,l,a),{Bh:c,Bl:i}={Bh:c^f,Bl:i^h},{Bh:c,Bl:i}={Bh:yt(c,i,63),Bl:wt(c,i,63)},m[2*e]=s,m[2*e+1]=o,m[2*t]=i,m[2*t+1]=c,m[2*n]=h,m[2*n+1]=f,m[2*r]=a,m[2*r+1]=l}function ce(e,t,n,r,s,o,i,c,h,f,a,l,x,b,d,p){P(e,s,h,x),P(t,o,f,b),P(n,i,a,d),P(r,c,l,p),P(e,o,a,p),P(t,i,l,x),P(n,c,h,b),P(r,s,f,d)}function ft(e,t,n,r,s){for(let o=0;o<256;o++)m[o]=e[t+o]^e[n+o];for(let o=0;o<128;o+=16)ce(o,o+1,o+2,o+3,o+4,o+5,o+6,o+7,o+8,o+9,o+10,o+11,o+12,o+13,o+14,o+15);for(let o=0;o<16;o+=2)ce(o,o+1,o+16,o+17,o+32,o+33,o+48,o+49,o+64,o+65,o+80,o+81,o+96,o+97,o+112,o+113);if(s)for(let o=0;o<256;o++)e[r+o]^=m[o]^e[t+o]^e[n+o];else for(let o=0;o<256;o++)e[r+o]=m[o]^e[t+o]^e[n+o];A(m)}function jt(e,t){let n=tt(e),r=new Uint32Array(1),s=tt(r);if(r[0]=t,t<=64)return nt.create({dkLen:t}).update(s).update(n).digest();let o=new Uint8Array(t),i=nt.create({}).update(s).update(n).digest(),c=0;for(o.set(i.subarray(0,32)),c+=32;t-c>64;c+=32){let h=nt.create({}).update(i);h.digestInto(i),h.destroy(),o.set(i.subarray(0,32),c)}return o.set(nt(i,{dkLen:t-c}),c),A(i,r),Z(o)}function ke(e,t,n,r,s,o,i=!1){let c;e===0?t===0?c=s-1:i?c=t*r+s-1:c=t*r+(s==0?-1:0):i?c=n-r+s-1:c=n-r+(s==0?-1:0);let h=e!==0&&t!==ht-1?(t+1)*r:0,f=c-1-Wt(c,Wt(o,o).h).h;return(h+f)%n}var he=Math.pow(2,32);function z(e){return Number.isSafeInteger(e)&&e>=0&&e<he}function Te(e){let t={version:19,dkLen:32,maxmem:he-1,asyncTick:10};for(let[h,f]of Object.entries(e))f!=null&&(t[h]=f);let{dkLen:n,p:r,m:s,t:o,version:i,onProgress:c}=t;if(!z(n)||n<4)throw new Error("dkLen should be at least 4 bytes");if(!z(r)||r<1||r>=Math.pow(2,24))throw new Error("p should be 1 <= p < 2^24");if(!z(s))throw new Error("m should be 0 <= m < 2^32");if(!z(o)||o<1)throw new Error("t (iterations) should be 1 <= t < 2^32");if(c!==void 0&&typeof c!="function")throw new Error("progressCb should be function");if(!z(s)||s<8*r)throw new Error("memory should be at least 8*p bytes");if(i!==16&&i!==19)throw new Error("unknown version="+i);return t}function De(e,t,n,r){if(e=Lt(e),t=Lt(t),_(e),_(t),!z(e.length))throw new Error("password should be less than 4 GB");if(!z(t.length)||t.length<8)throw new Error("salt should be at least 8 bytes and less than 4 GB");if(!Object.values(Ct).includes(n))throw new Error("invalid type");let{p:s,dkLen:o,m:i,t:c,version:h,key:f,personalization:a,maxmem:l,onProgress:x,asyncTick:b}=Te(r);f=ie(f),a=ie(a);let d=nt.create({}),p=new Uint32Array(1),y=tt(p);for(let S of[s,o,i,c,h,n])p[0]=S,d.update(y);for(let S of[e,t,f,a])p[0]=S.length,d.update(y).update(S);let w=new Uint32Array(18),g=tt(w);d.digestInto(g);let E=s,B=4*s*Math.floor(i/(ht*s)),L=Math.floor(B/s),K=Math.floor(L/ht),F=B*256;if(!z(l)||F>l)throw new Error("mem should be less than 2**32, got: maxmem="+l+", memused="+F);let st=new Uint32Array(F);for(let S=0;S<s;S++){let xt=256*L*S;w[17]=S,w[16]=0,st.set(jt(w,1024),xt),w[16]=1,st.set(jt(w,1024),xt+256)}let pt=()=>{};if(x){let S=c*ht*s*K,xt=Math.max(Math.floor(S/1e4),1),bt=0;pt=()=>{bt++,x&&(!(bt%xt)||bt===S)&&x(bt/S)}}return A(p,w),{type:n,mP:B,p:s,t:c,version:h,B:st,laneLen:L,lanes:E,segmentLen:K,dkLen:o,perBlock:pt,asyncTick:b}}function Oe(e,t,n,r){let s=new Uint32Array(256);for(let i=0;i<t;i++)for(let c=0;c<256;c++)s[c]^=e[256*(n*i+n-1)+c];let o=tt(jt(s,r));return A(s),o}function Me(e,t,n,r,s,o,i,c,h,f,a,l,x){f%i&&(a=f-1);let b,d;if(l){let g=o%128;g===0&&(t[268]++,ft(t,256,2*256,0,!1),ft(t,0,2*256,0,!1)),b=t[2*g],d=t[2*g+1]}else{let g=256*a;b=e[g],d=e[g+1]}let p=r===0&&s===0?n:d%h,y=ke(r,s,i,c,o,b,p==n),w=i*p+y;ft(e,256*a,256*w,f*256,x)}function Ke(e,t,n,r){let{mP:s,p:o,t:i,version:c,B:h,laneLen:f,lanes:a,segmentLen:l,dkLen:x,perBlock:b}=De(t,n,e,r),d=new Uint32Array(3*256);d[262]=s,d[264]=i,d[266]=e;for(let p=0;p<i;p++){let y=p!==0&&c===19;d[256]=p;for(let w=0;w<ht;w++){d[260]=w;let g=e==Ct.Argon2i||e==Ct.Argon2id&&p===0&&w<2;for(let E=0;E<o;E++){d[258]=E,d[268]=0;let B=0;p===0&&w===0&&(B=2,g&&(d[268]++,ft(d,256,2*256,0,!1),ft(d,0,2*256,0,!1)));let L=E*f+w*l+B,K=L%f?L-1:L+f-1;for(let F=B;F<l;F++,L++,K++)b(),Me(h,d,E,p,w,F,f,l,a,L,K,g,y)}}}return A(d),Oe(h,o,f,x)}var fe=(e,t,n)=>Ke(Ct.Argon2id,e,t,n);var kt=class extends N{constructor(t,n){super(),this.finished=!1,this.destroyed=!1,te(t);let r=k(n);if(this.iHash=t.create(),typeof this.iHash.update!="function")throw new Error("Expected instance of class which extends utils.Hash");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let s=this.blockLen,o=new Uint8Array(s);o.set(r.length>s?t.create().update(r).digest():r);for(let i=0;i<o.length;i++)o[i]^=54;this.iHash.update(o),this.oHash=t.create();for(let i=0;i<o.length;i++)o[i]^=106;this.oHash.update(o),A(o)}update(t){return G(this),this.iHash.update(t),this}digestInto(t){G(this),_(t,this.outputLen),this.finished=!0,this.iHash.digestInto(t),this.oHash.update(t),this.oHash.digestInto(t),this.destroy()}digest(){let t=new Uint8Array(this.oHash.outputLen);return this.digestInto(t),t}_cloneInto(t){t||(t=Object.create(Object.getPrototypeOf(this),{}));let{oHash:n,iHash:r,finished:s,destroyed:o,blockLen:i,outputLen:c}=this;return t=t,t.finished=s,t.destroyed=o,t.blockLen=i,t.outputLen=c,t.oHash=n._cloneInto(t.oHash),t.iHash=r._cloneInto(t.iHash),t}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Pt=(e,t,n)=>new kt(e,t).update(n).digest();Pt.create=(e,t)=>new kt(e,t);var lt=Uint32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]),R=new Uint32Array(80),Tt=class extends et{constructor(){super(64,20,8,!1),this.A=lt[0]|0,this.B=lt[1]|0,this.C=lt[2]|0,this.D=lt[3]|0,this.E=lt[4]|0}get(){let{A:t,B:n,C:r,D:s,E:o}=this;return[t,n,r,s,o]}set(t,n,r,s,o){this.A=t|0,this.B=n|0,this.C=r|0,this.D=s|0,this.E=o|0}process(t,n){for(let h=0;h<16;h++,n+=4)R[h]=t.getUint32(n,!1);for(let h=16;h<80;h++)R[h]=Ht(R[h-3]^R[h-8]^R[h-14]^R[h-16],1);let{A:r,B:s,C:o,D:i,E:c}=this;for(let h=0;h<80;h++){let f,a;h<20?(f=St(s,o,i),a=1518500249):h<40?(f=s^o^i,a=1859775393):h<60?(f=_t(s,o,i),a=2400959708):(f=s^o^i,a=3395469782);let l=Ht(r,5)+f+c+a+R[h]|0;c=i,i=o,o=Ht(s,30),s=r,r=l}r=r+this.A|0,s=s+this.B|0,o=o+this.C|0,i=i+this.D|0,c=c+this.E|0,this.set(r,s,o,i,c)}roundClean(){A(R)}destroy(){this.set(0,0,0,0,0),A(this.buffer)}},le=Et(()=>new Tt);var ae=le;var Fe=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),X=new Uint32Array(64),Dt=class extends et{constructor(t=32){super(64,t,8,!1),this.A=v[0]|0,this.B=v[1]|0,this.C=v[2]|0,this.D=v[3]|0,this.E=v[4]|0,this.F=v[5]|0,this.G=v[6]|0,this.H=v[7]|0}get(){let{A:t,B:n,C:r,D:s,E:o,F:i,G:c,H:h}=this;return[t,n,r,s,o,i,c,h]}set(t,n,r,s,o,i,c,h){this.A=t|0,this.B=n|0,this.C=r|0,this.D=s|0,this.E=o|0,this.F=i|0,this.G=c|0,this.H=h|0}process(t,n){for(let l=0;l<16;l++,n+=4)X[l]=t.getUint32(n,!1);for(let l=16;l<64;l++){let x=X[l-15],b=X[l-2],d=C(x,7)^C(x,18)^x>>>3,p=C(b,17)^C(b,19)^b>>>10;X[l]=p+X[l-7]+d+X[l-16]|0}let{A:r,B:s,C:o,D:i,E:c,F:h,G:f,H:a}=this;for(let l=0;l<64;l++){let x=C(c,6)^C(c,11)^C(c,25),b=a+x+St(c,h,f)+Fe[l]+X[l]|0,p=(C(r,2)^C(r,13)^C(r,22))+_t(r,s,o)|0;a=f,f=h,h=c,c=i+b|0,i=o,o=s,s=r,r=b+p|0}r=r+this.A|0,s=s+this.B|0,o=o+this.C|0,i=i+this.D|0,c=c+this.E|0,h=h+this.F|0,f=f+this.G|0,a=a+this.H|0,this.set(r,s,o,i,c,h,f,a)}roundClean(){A(X)}destroy(){this.set(0,0,0,0,0,0,0,0),A(this.buffer)}};var ue=Et(()=>new Dt);var de=ue;function pe(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name==="Uint8Array"}function Ge(e){if(typeof e!="boolean")throw new Error(`boolean expected, not ${e}`)}function H(e,...t){if(!pe(e))throw new Error("Uint8Array expected");if(t.length>0&&!t.includes(e.length))throw new Error("Uint8Array expected of length "+t+", got length="+e.length)}function at(e,t=!0){if(e.destroyed)throw new Error("Hash instance has been destroyed");if(t&&e.finished)throw new Error("Hash#digest() has already been called")}function zt(e,t){H(e);let n=t.outputLen;if(e.length<n)throw new Error("digestInto() expects output buffer of length at least "+n)}function xe(e){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}function T(e){return new Uint32Array(e.buffer,e.byteOffset,Math.floor(e.byteLength/4))}function D(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function rt(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}var ve=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Ve(e){if(typeof e!="string")throw new Error("string expected");return new Uint8Array(new TextEncoder().encode(e))}function ot(e){if(typeof e=="string")e=Ve(e);else if(pe(e))e=q(e);else throw new Error("Uint8Array expected, got "+typeof e);return e}function be(e,t){if(e.length!==t.length)return!1;let n=0;for(let r=0;r<e.length;r++)n|=e[r]^t[r];return n===0}var ge=(e,t)=>{function n(r,...s){if(H(r),!ve)throw new Error("Non little-endian hardware is not yet supported");if(e.nonceLength!==void 0){let a=s[0];if(!a)throw new Error("nonce / iv required");e.varSizeNonce?H(a):H(a,e.nonceLength)}let o=e.tagLength;o&&s[1]!==void 0&&H(s[1]);let i=t(r,...s),c=(a,l)=>{if(l!==void 0){if(a!==2)throw new Error("cipher output not supported");H(l)}},h=!1;return{encrypt(a,l){if(h)throw new Error("cannot encrypt() twice with same key + nonce");return h=!0,H(a),c(i.encrypt.length,l),i.encrypt(a,l)},decrypt(a,l){if(H(a),o&&a.length<o)throw new Error("invalid ciphertext length: smaller than tagLength="+o);return c(i.decrypt.length,l),i.decrypt(a,l)}}}return Object.assign(n,e),n};function ye(e,t,n=!0){if(t===void 0)return new Uint8Array(e);if(t.length!==e)throw new Error("invalid output length, expected "+e+", got: "+t.length);if(n&&!ut(t))throw new Error("invalid output, must be aligned");return t}function Ot(e,t,n,r){if(typeof e.setBigUint64=="function")return e.setBigUint64(t,n,r);let s=BigInt(32),o=BigInt(4294967295),i=Number(n>>s&o),c=Number(n&o),h=r?4:0,f=r?0:4;e.setUint32(t+h,i,r),e.setUint32(t+f,c,r)}function we(e,t,n){Ge(n);let r=new Uint8Array(16),s=rt(r);return Ot(s,0,BigInt(t),n),Ot(s,8,BigInt(e),n),r}function ut(e){return e.byteOffset%4===0}function q(e){return Uint8Array.from(e)}var V=16,Xt=new Uint8Array(16),M=T(Xt),Ne=225,We=(e,t,n,r)=>{let s=r&1;return{s3:n<<31|r>>>1,s2:t<<31|n>>>1,s1:e<<31|t>>>1,s0:e>>>1^Ne<<24&-(s&1)}},I=e=>(e>>>0&255)<<24|(e>>>8&255)<<16|(e>>>16&255)<<8|e>>>24&255|0;function je(e){e.reverse();let t=e[15]&1,n=0;for(let r=0;r<e.length;r++){let s=e[r];e[r]=s>>>1|n,n=(s&1)<<7}return e[0]^=-t&225,e}var Pe=e=>e>64*1024?8:e>1024?4:2,Mt=class{constructor(t,n){this.blockLen=V,this.outputLen=V,this.s0=0,this.s1=0,this.s2=0,this.s3=0,this.finished=!1,t=ot(t),H(t,16);let r=rt(t),s=r.getUint32(0,!1),o=r.getUint32(4,!1),i=r.getUint32(8,!1),c=r.getUint32(12,!1),h=[];for(let d=0;d<128;d++)h.push({s0:I(s),s1:I(o),s2:I(i),s3:I(c)}),{s0:s,s1:o,s2:i,s3:c}=We(s,o,i,c);let f=Pe(n||1024);if(![1,2,4,8].includes(f))throw new Error("ghash: invalid window size, expected 2, 4 or 8");this.W=f;let l=128/f,x=this.windowSize=2**f,b=[];for(let d=0;d<l;d++)for(let p=0;p<x;p++){let y=0,w=0,g=0,E=0;for(let B=0;B<f;B++){if(!(p>>>f-B-1&1))continue;let{s0:K,s1:F,s2:st,s3:pt}=h[f*d+B];y^=K,w^=F,g^=st,E^=pt}b.push({s0:y,s1:w,s2:g,s3:E})}this.t=b}_updateBlock(t,n,r,s){t^=this.s0,n^=this.s1,r^=this.s2,s^=this.s3;let{W:o,t:i,windowSize:c}=this,h=0,f=0,a=0,l=0,x=(1<<o)-1,b=0;for(let d of[t,n,r,s])for(let p=0;p<4;p++){let y=d>>>8*p&255;for(let w=8/o-1;w>=0;w--){let g=y>>>o*w&x,{s0:E,s1:B,s2:L,s3:K}=i[b*c+g];h^=E,f^=B,a^=L,l^=K,b+=1}}this.s0=h,this.s1=f,this.s2=a,this.s3=l}update(t){at(this),t=ot(t),H(t);let n=T(t),r=Math.floor(t.length/V),s=t.length%V;for(let o=0;o<r;o++)this._updateBlock(n[o*4+0],n[o*4+1],n[o*4+2],n[o*4+3]);return s&&(Xt.set(t.subarray(r*V)),this._updateBlock(M[0],M[1],M[2],M[3]),D(M)),this}destroy(){let{t}=this;for(let n of t)n.s0=0,n.s1=0,n.s2=0,n.s3=0}digestInto(t){at(this),zt(t,this),this.finished=!0;let{s0:n,s1:r,s2:s,s3:o}=this,i=T(t);return i[0]=n,i[1]=r,i[2]=s,i[3]=o,t}digest(){let t=new Uint8Array(V);return this.digestInto(t),this.destroy(),t}},Rt=class extends Mt{constructor(t,n){t=ot(t),H(t);let r=je(q(t));super(r,n),D(r)}update(t){t=ot(t),at(this);let n=T(t),r=t.length%V,s=Math.floor(t.length/V);for(let o=0;o<s;o++)this._updateBlock(I(n[o*4+3]),I(n[o*4+2]),I(n[o*4+1]),I(n[o*4+0]));return r&&(Xt.set(t.subarray(s*V)),this._updateBlock(I(M[3]),I(M[2]),I(M[1]),I(M[0])),D(M)),this}digestInto(t){at(this),zt(t,this),this.finished=!0;let{s0:n,s1:r,s2:s,s3:o}=this,i=T(t);return i[0]=n,i[1]=r,i[2]=s,i[3]=o,t.reverse()}};function Ae(e){let t=(r,s)=>e(s,r.length).update(ot(r)).digest(),n=e(new Uint8Array(16),0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.create=(r,s)=>e(r,s),t}var Zt=Ae((e,t)=>new Mt(e,t)),ze=Ae((e,t)=>new Rt(e,t));var qt=16,Re=4,Kt=new Uint8Array(qt),Xe=283;function Jt(e){return e<<1^Xe&-(e>>7)}function me(e,t){let n=0;for(;t>0;t>>=1)n^=e&-(t&1),e=Jt(e);return n}var Ze=(()=>{let e=new Uint8Array(256);for(let n=0,r=1;n<256;n++,r^=Jt(r))e[n]=r;let t=new Uint8Array(256);t[0]=99;for(let n=0;n<255;n++){let r=e[255-n];r|=r<<8,t[e[n]]=(r^r>>4^r>>5^r>>6^r>>7^99)&255}return D(e),t})();var Ye=e=>e<<24|e>>>8,Yt=e=>e<<8|e>>>24;function qe(e,t){if(e.length!==256)throw new Error("Wrong sbox length");let n=new Uint32Array(256).map((f,a)=>t(e[a])),r=n.map(Yt),s=r.map(Yt),o=s.map(Yt),i=new Uint32Array(256*256),c=new Uint32Array(256*256),h=new Uint16Array(256*256);for(let f=0;f<256;f++)for(let a=0;a<256;a++){let l=f*256+a;i[l]=n[f]^r[a],c[l]=s[f]^o[a],h[l]=e[f]<<8|e[a]}return{sbox:e,sbox2:h,T0:n,T1:r,T2:s,T3:o,T01:i,T23:c}}var Ue=qe(Ze,e=>me(e,3)<<24|e<<16|e<<8|me(e,2));var Je=(()=>{let e=new Uint8Array(16);for(let t=0,n=1;t<16;t++,n=Jt(n))e[t]=n;return e})();function $e(e){H(e);let t=e.length;if(![16,24,32].includes(t))throw new Error("aes: invalid key size, should be 16, 24 or 32, got "+t);let{sbox2:n}=Ue,r=[];ut(e)||r.push(e=q(e));let s=T(e),o=s.length,i=h=>dt(n,h,h,h,h),c=new Uint32Array(t+28);c.set(s);for(let h=o;h<c.length;h++){let f=c[h-1];h%o===0?f=i(Ye(f))^Je[h/o-1]:o>6&&h%o===4&&(f=i(f)),c[h]=c[h-o]^f}return D(...r),c}function Ft(e,t,n,r,s,o){return e[n<<8&65280|r>>>8&255]^t[s>>>8&65280|o>>>24&255]}function dt(e,t,n,r,s){return e[t&255|n&65280]|e[r>>>16&255|s>>>16&65280]<<16}function Be(e,t,n,r,s){let{sbox2:o,T01:i,T23:c}=Ue,h=0;t^=e[h++],n^=e[h++],r^=e[h++],s^=e[h++];let f=e.length/4-2;for(let d=0;d<f;d++){let p=e[h++]^Ft(i,c,t,n,r,s),y=e[h++]^Ft(i,c,n,r,s,t),w=e[h++]^Ft(i,c,r,s,t,n),g=e[h++]^Ft(i,c,s,t,n,r);t=p,n=y,r=w,s=g}let a=e[h++]^dt(o,t,n,r,s),l=e[h++]^dt(o,n,r,s,t),x=e[h++]^dt(o,r,s,t,n),b=e[h++]^dt(o,s,t,n,r);return{s0:a,s1:l,s2:x,s3:b}}function Gt(e,t,n,r,s){H(n,qt),H(r),s=ye(r.length,s);let o=n,i=T(o),c=rt(o),h=T(r),f=T(s),a=t?0:12,l=r.length,x=c.getUint32(a,t),{s0:b,s1:d,s2:p,s3:y}=Be(e,i[0],i[1],i[2],i[3]);for(let g=0;g+4<=h.length;g+=4)f[g+0]=h[g+0]^b,f[g+1]=h[g+1]^d,f[g+2]=h[g+2]^p,f[g+3]=h[g+3]^y,x=x+1>>>0,c.setUint32(a,x,t),{s0:b,s1:d,s2:p,s3:y}=Be(e,i[0],i[1],i[2],i[3]);let w=qt*Math.floor(h.length/Re);if(w<l){let g=new Uint32Array([b,d,p,y]),E=xe(g);for(let B=w,L=0;B<l;B++,L++)s[B]=r[B]^E[L];D(g)}return s}function Qe(e,t,n,r,s){let o=s?s.length:0,i=e.create(n,r.length+o);s&&i.update(s);let c=we(8*r.length,8*o,t);i.update(r),i.update(c);let h=i.digest();return D(c),h}var He=ge({blockSize:16,nonceLength:12,tagLength:16,varSizeNonce:!0},function(t,n,r){if(n.length<8)throw new Error("aes/gcm: invalid nonce length");let s=16;function o(c,h,f){let a=Qe(Zt,!1,c,f,r);for(let l=0;l<h.length;l++)a[l]^=h[l];return a}function i(){let c=$e(t),h=Kt.slice(),f=Kt.slice();if(Gt(c,!1,f,f,h),n.length===12)f.set(n);else{let l=Kt.slice(),x=rt(l);Ot(x,8,BigInt(n.length*8),!1);let b=Zt.create(h).update(n).update(l);b.digestInto(f),b.destroy()}let a=Gt(c,!1,f,Kt);return{xk:c,authKey:h,counter:f,tagMask:a}}return{encrypt(c){let{xk:h,authKey:f,counter:a,tagMask:l}=i(),x=new Uint8Array(c.length+s),b=[h,f,a,l];ut(c)||b.push(c=q(c)),Gt(h,!1,a,c,x.subarray(0,c.length));let d=o(f,l,x.subarray(0,x.length-s));return b.push(d),x.set(d,c.length),D(...b),x},decrypt(c){let{xk:h,authKey:f,counter:a,tagMask:l}=i(),x=[h,f,l,a];ut(c)||x.push(c=q(c));let b=c.subarray(0,-s),d=c.subarray(-s),p=o(f,l,b);if(x.push(p),!be(p,d))throw new Error("aes/gcm: invalid ghash tag");let y=Gt(h,!1,a,b);return D(...x),y}}});globalThis.KCMCrypto={argon2id:fe,hmac:Pt,sha1:ae,sha256:de,gcm:He};})();
/*! Bundled license information:

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/ciphers/esm/utils.js:
  (*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) *)
*/

/* ======================= Security.gs ======================= */
/**
 * Life Ledger security layer (from the M-Tech engine): roles & permissions, Argon2id passwords, TOTP multi-factor authentication,
 * AES-256-GCM encryption for stored secrets, and session handling.
 *
 * Crypto primitives come from Vendor.gs (bundled @noble/hashes + @noble/ciphers, MIT licence, audited libraries),
 * verified against RFC 9106 (Argon2id), RFC 6238 (TOTP) and AES-GCM test vectors before shipping.
 * All secrets (password pepper, data-encryption keys) live in Script Properties, never in this code.
 */

/* =====================================================================
 * Roles and permissions (enforced on every protected action, server-side)
 *
 * Life Ledger is a personal app: the owner (SUPER_ADMIN) sees and does everything. Other accounts are
 * optional and limited by their profiles, e.g. a partner who shares the household budget, or a financial
 * adviser with read-only access to money and reports. Nobody else ever sees life goals unless given them.
 * ===================================================================== */

const ROLE = { SUPER_ADMIN: 'SUPER_ADMIN', ADMIN: 'ADMIN', MANAGEMENT: 'MANAGEMENT', FINANCE: 'FINANCE', OPERATIONS: 'OPERATIONS', MEMBER: 'MEMBER' };
const ALL_ROLES = Object.keys(ROLE);
const STAFF_ROLES = ['SUPER_ADMIN', 'ADMIN', 'MANAGEMENT', 'FINANCE', 'OPERATIONS'];
const LEGACY_ROLES = {};

const PERM_CATALOG = [
  { id: 'dashboard.view', kind: 'tab', group: 'Overview', label: 'Dashboard', help: 'Money and life at a glance.' },
  { id: 'reports.view', kind: 'tab', group: 'Overview', label: 'Reports', help: 'Charts and tables for money and goals.' },
  { id: 'money.view', kind: 'tab', group: 'Money', label: 'Money', help: 'Accounts, transactions, budgets, reconciliation, insights, forecast, debts and net worth.' },
  { id: 'goals.view', kind: 'tab', group: 'Life', label: 'Life goals', help: 'Goals, tasks, reviews and the year plan.' },
  { id: 'audit.view', kind: 'tab', group: 'Administration', label: 'Activity log', help: 'Who did what, when.' },
  { id: 'users.view', kind: 'tab', group: 'Administration', label: 'Users and access', help: 'Accounts and what each person may see.' },
  { id: 'settings.view', kind: 'tab', group: 'Administration', label: 'Settings', help: 'Statement day, currency, categories and rules.' },
  { id: 'money.edit', kind: 'action', group: 'Money', label: 'Change money records', help: 'Accounts, categories, rules, budgets; categorise and edit transactions.' },
  { id: 'imports.run', kind: 'action', group: 'Money', label: 'Import statements', help: 'Upload statements or scan the statements folder in Google Drive; undo an import.' },
  { id: 'money.reconcile', kind: 'action', group: 'Money', label: 'Reconcile and close months', help: 'Check statement balances and close a month.' },
  { id: 'goals.edit', kind: 'action', group: 'Life', label: 'Change goals and tasks', help: 'Create and update goals, tasks, check-ins and reviews.' },
  { id: 'users.manage', kind: 'action', group: 'Administration', label: 'Manage users', help: 'Invite people and set what they may see.' },
  { id: 'profiles.manage', kind: 'action', group: 'Administration', label: 'Edit roles', help: 'Change what each role may do.' },
  { id: 'settings.manage', kind: 'action', group: 'Administration', label: 'Change settings', help: 'Statement day, review reminders, currency, categories.' },
  { id: 'data.erase', kind: 'action', group: 'Administration', label: 'Delete records', help: 'Delete records and imports.' },
];
const ALL_PERMS = PERM_CATALOG.map(p => p.id);
const FINANCE_PERMS = []; // the owner holds every permission in this personal app
const PRIVILEGED_PERMS = ['users.manage', 'profiles.manage', 'settings.manage', 'data.erase', 'money.view'];

const BUILTIN_PROFILES = [
  { id: 'owner', name: 'Owner', description: 'Everything: money, life goals, settings and users.', perms: ALL_PERMS.slice(), locked: true },
  { id: 'partner', name: 'Household partner', description: 'Shared money: sees and categorises transactions, budgets and reports; can import statements. No life goals unless added.',
    perms: ['dashboard.view', 'reports.view', 'money.view', 'money.edit', 'imports.run'] },
  { id: 'adviser', name: 'Financial adviser (read-only)', description: 'Reads money, budgets, debts, net worth and reports. Changes nothing.',
    perms: ['dashboard.view', 'reports.view', 'money.view'] },
  { id: 'accountability', name: 'Accountability partner', description: 'Sees life goals, tasks and reviews (no money) to keep you on track.',
    perms: ['dashboard.view', 'goals.view'] },
];
const ROLE_DEFAULT_PROFILE = { ADMIN: 'owner', MANAGEMENT: 'partner', FINANCE: 'adviser', OPERATIONS: 'accountability' };

let PROFILE_CACHE_ = null;
function profiles_() {
  if (PROFILE_CACHE_) return PROFILE_CACHE_;
  const stored = {};
  readTable_('AccessProfiles').forEach(r => { stored[r.ProfileID] = r; });
  const list = BUILTIN_PROFILES.map(b => {
    const r = stored[b.id];
    return { id: b.id, name: r && !b.locked ? r.Name : b.name, description: r && !b.locked ? r.Description : b.description,
      perms: r && !b.locked ? cleanPerms_(r.Permissions) : b.perms.slice(), builtIn: true, locked: !!b.locked };
  });
  Object.keys(stored).filter(id => !BUILTIN_PROFILES.some(b => b.id === id)).forEach(id => {
    const r = stored[id];
    list.push({ id, name: r.Name, description: r.Description, perms: cleanPerms_(r.Permissions), builtIn: false, locked: false });
  });
  PROFILE_CACHE_ = list;
  return list;
}
function cleanPerms_(v) { return (Array.isArray(v) ? v : String(v || '').split(',')).map(x => String(x).trim()).filter(x => ALL_PERMS.indexOf(x) !== -1); }
function profileIdsOf_(u) {
  const ids = String((u && u.Profiles) || '').split(',').map(s => s.trim()).filter(Boolean);
  if (ids.length) return ids;
  const d = ROLE_DEFAULT_PROFILE[roleOf_(u)];
  return d ? [d] : [];
}

function roleOf_(u) {
  const r = String((u && u.Role) || '');
  if (LEGACY_ROLES[r]) return LEGACY_ROLES[r];
  return ALL_ROLES.indexOf(r) !== -1 ? r : 'MEMBER';
}
function isStaff_(u) { return STAFF_ROLES.indexOf(roleOf_(u)) !== -1; }
/** Effective permissions: super admin has everything; clients never hold staff permissions. */
function permissionsOf_(u) {
  if (!u) return [];
  if (u.__perms) return u.__perms;
  let out = [];
  if (roleOf_(u) === 'SUPER_ADMIN') {
    // the technical owner gets everything except finance; finance comes only from a finance role on the account
    const ids = profileIdsOf_(u), seen = {};
    profiles_().filter(p => ids.indexOf(p.id) !== -1).forEach(p => p.perms.forEach(x => { seen[x] = 1; }));
    out = ALL_PERMS.filter(x => FINANCE_PERMS.indexOf(x) === -1 || seen[x]);
  } else if (isStaff_(u)) {
    const ids = profileIdsOf_(u), seen = {};
    profiles_().filter(p => ids.indexOf(p.id) !== -1).forEach(p => p.perms.forEach(x => { seen[x] = 1; }));
    out = ALL_PERMS.filter(x => seen[x]);
  }
  try { Object.defineProperty(u, '__perms', { value: out, enumerable: false, configurable: true }); } catch (e) { /* frozen object */ }
  return out;
}
/** Ministries a leader or assistant may see (from their account). Empty for everyone else. */
function ministriesOf_(u) { return String((u && u.Ministries) || '').split(',').map(x => x.trim()).filter(Boolean); }
function can_(u, perm) { return permissionsOf_(u).indexOf(perm) !== -1; }
function needsMfa_(u) { if (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_) return false; return roleOf_(u) === 'SUPER_ADMIN' || permissionsOf_(u).some(p => PRIVILEGED_PERMS.indexOf(p) !== -1); }
/** Account tier stored in Users.Role for staff, derived from what their profiles allow (used for labels and older code paths). */
function tierFor_(perms) {
  if (perms.indexOf('users.manage') !== -1) return 'ADMIN';
  if (perms.indexOf('money.edit') !== -1) return 'MANAGEMENT';
  if (perms.indexOf('money.view') !== -1) return 'FINANCE';
  return 'OPERATIONS';
}
function permsOfProfiles_(ids) {
  const seen = {};
  profiles_().filter(p => ids.indexOf(p.id) !== -1).forEach(p => p.perms.forEach(x => { seen[x] = 1; }));
  return ALL_PERMS.filter(x => seen[x]);
}
/** Staff holding a permission (for notifications). */
function staffWith_(perm) { return readTable_('Users').filter(u => u.Status !== 'disabled' && isStaff_(u) && can_(u, perm)); }

/** Signed-in user holding a permission. Privileged sessions must have passed MFA. */
function requirePerm_(token, perm) {
  const user = requireUser_(token);
  if (!can_(user, perm)) throw userError_('You do not have access to this.', 'forbidden');
  return user;
}
/** Back-compat for older call sites: any of the listed permissions. */
function requireAnyPerm_(token, perms) {
  const user = requireUser_(token);
  if (!perms.some(p => can_(user, p))) throw userError_('You do not have access to this.', 'forbidden');
  return user;
}

/* =====================================================================
 * Byte helpers (Apps Script has no TextEncoder / crypto.getRandomValues)
 * ===================================================================== */

function utf8_(s) { const b = unescape(encodeURIComponent(String(s))); const out = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i); return out; }
function utf8Decode_(bytes) { let s = ''; for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return decodeURIComponent(escape(s)); }
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function b64_(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const n = (bytes[i] << 16) | ((bytes[i + 1] || 0) << 8) | (bytes[i + 2] || 0);
    s += B64[(n >> 18) & 63] + B64[(n >> 12) & 63] + (i + 1 < bytes.length ? B64[(n >> 6) & 63] : '=') + (i + 2 < bytes.length ? B64[n & 63] : '=');
  }
  return s;
}
function unb64_(s) {
  s = String(s).replace(/[^A-Za-z0-9+/]/g, '');
  const out = [];
  for (let i = 0; i < s.length; i += 4) {
    const n = (B64.indexOf(s[i]) << 18) | (B64.indexOf(s[i + 1]) << 12) | ((B64.indexOf(s[i + 2]) & 63) << 6) | (B64.indexOf(s[i + 3]) & 63);
    out.push((n >> 16) & 255); if (s[i + 2]) out.push((n >> 8) & 255); if (s[i + 3]) out.push(n & 255);
  }
  return new Uint8Array(out);
}
function hex_(bytes) { let s = ''; for (let i = 0; i < bytes.length; i++) s += ('0' + (bytes[i] & 255).toString(16)).slice(-2); return s; }
/** Cryptographically secure random bytes: SHA-256 over server-generated random UUIDs (v4, SecureRandom-backed). */
function randomBytes_(n) {
  const out = new Uint8Array(n);
  let filled = 0;
  while (filled < n) {
    const d = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Utilities.getUuid() + filled);
    for (let i = 0; i < d.length && filled < n; i++) out[filled++] = d[i] & 255;
  }
  return out;
}
function randomToken_() { return hex_(randomBytes_(32)); }
/** Uniform random integer in [0, max) without modulo bias. */
function randomInt_(max) {
  const limit = Math.floor(4294967296 / max) * max;
  for (;;) { const b = randomBytes_(4); const v = ((b[0] << 24) >>> 0) + (b[1] << 16) + (b[2] << 8) + b[3]; if (v < limit) return v % max; }
}
function constantTimeEqual_(a, b) {
  a = String(a); b = String(b);
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

/* =====================================================================
 * Passwords: Argon2id (RFC 9106), OWASP minimum parameters m=19 MiB, t=2, p=1.
 * The private pepper (Script Properties) is passed as the Argon2 secret key.
 * Older iterated-SHA-256 hashes still verify and are upgraded on the next successful sign-in.
 * ===================================================================== */

const ARGON = { m: 19456, t: 2, p: 1, dkLen: 32 };

function argonHash_(password, saltBytes, usePepper) {
  const opts = { t: ARGON.t, m: ARGON.m, p: ARGON.p, dkLen: ARGON.dkLen };
  if (usePepper) opts.key = utf8_(pepper_());
  return KCMCrypto.argon2id(utf8_(password), saltBytes, opts);
}
/** Returns the PHC-format string stored in Users.PasswordHash; Users.PasswordSalt holds the scheme marker. */
function newPasswordHash_(password) {
  const salt = randomBytes_(16);
  return { hash: `$argon2id$v=19$m=${ARGON.m},t=${ARGON.t},p=${ARGON.p}$${b64_(salt).replace(/=+$/, '')}$${b64_(argonHash_(password, salt, true)).replace(/=+$/, '')}`, scheme: 'argon2id' };
}
/** true / false. Supports argon2id (peppered), argon2id-np (built-in test admin, no pepper) and the legacy scheme. */
function verifyPassword_(user, password) {
  const stored = String(user.PasswordHash || ''), scheme = String(user.PasswordSalt || '');
  if (!stored) return false;
  if (stored.indexOf('$argon2id$') === 0) {
    const parts = stored.split('$'); // ['', 'argon2id', 'v=19', 'm=..,t=..,p=..', salt, hash]
    const params = {}; parts[3].split(',').forEach(kv => { const [k, v] = kv.split('='); params[k] = Number(v); });
    const opts = { t: params.t, m: params.m, p: params.p, dkLen: 32 };
    if (scheme !== 'argon2id-np') opts.key = utf8_(pepper_());
    const out = KCMCrypto.argon2id(utf8_(password), unb64_(parts[4]), opts);
    return constantTimeEqual_(b64_(out).replace(/=+$/, ''), parts[5]);
  }
  return constantTimeEqual_(legacyHashPassword_(password, scheme), stored); // pre-1.4 scheme
}
function legacyHashPassword_(password, salt) {
  let h = salt + ':' + password + ':' + (String(salt).indexOf('np:') === 0 ? '' : pepper_());
  for (let i = 0; i < 1000; i++) h = hash_(h + ':' + salt);
  return h;
}

/* =====================================================================
 * Application-level encryption: AES-256-GCM with versioned keys (rotation-ready).
 * Format: "v<keyVersion>:<base64(iv[12] | ciphertext+tag)>". Keys: Script Properties DATA_KEY_V<n>.
 * ===================================================================== */

function dataKey_(version) {
  const props = PropertiesService.getScriptProperties();
  let v = version || Number(props.getProperty('DATA_KEY_VERSION') || 0);
  if (!v) { v = 1; props.setProperty('DATA_KEY_V1', b64_(randomBytes_(32))); props.setProperty('DATA_KEY_VERSION', '1'); }
  const k = props.getProperty('DATA_KEY_V' + v);
  if (!k) throw new Error('Missing data key v' + v);
  return { version: v, key: unb64_(k) };
}
function encrypt_(plain) {
  const { version, key } = dataKey_();
  const iv = randomBytes_(12);
  const ct = KCMCrypto.gcm(key, iv).encrypt(utf8_(plain));
  const buf = new Uint8Array(12 + ct.length); buf.set(iv, 0); buf.set(ct, 12);
  return 'v' + version + ':' + b64_(buf);
}
function decrypt_(blob) {
  const m = String(blob || '').match(/^v(\d+):(.+)$/);
  if (!m) throw new Error('Bad ciphertext');
  const { key } = dataKey_(Number(m[1]));
  const buf = unb64_(m[2]);
  return utf8Decode_(KCMCrypto.gcm(key, buf.slice(0, 12)).decrypt(buf.slice(12)));
}
/** Creates a new key version and re-encrypts stored secrets. Old key versions are kept so old backups stay readable. */
function rotateDataKey_() {
  const props = PropertiesService.getScriptProperties();
  const next = Number(props.getProperty('DATA_KEY_VERSION') || 1) + 1;
  props.setProperty('DATA_KEY_V' + next, b64_(randomBytes_(32)));
  const col = TABS.Users.indexOf('MfaSecret');
  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const plain = rows.map((r, i) => (i > 0 && r[col] ? decrypt_(r[col]) : null)); // decrypt with old versions first
    props.setProperty('DATA_KEY_VERSION', String(next));
    plain.forEach((p, i) => { if (p) sh.getRange(i + 1, col + 1).setValue(encrypt_(p)); });
  });
  return next;
}

/* =====================================================================
 * TOTP multi-factor authentication (RFC 6238, 30 s, 6 digits, SHA-1 for authenticator-app compatibility)
 * ===================================================================== */

const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
function base32_(bytes) { let bits = '', s = ''; bytes.forEach(b => { bits += ('00000000' + b.toString(2)).slice(-8); }); for (let i = 0; i + 5 <= bits.length; i += 5) s += B32[parseInt(bits.substr(i, 5), 2)]; return s; }
function unbase32_(s) { let bits = ''; String(s).toUpperCase().replace(/[^A-Z2-7]/g, '').split('').forEach(c => { bits += ('00000' + B32.indexOf(c).toString(2)).slice(-5); }); const out = []; for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.substr(i, 8), 2)); return new Uint8Array(out); }
function totpAt_(secretB32, step) {
  const msg = new Uint8Array(8);
  let x = step; for (let i = 7; i >= 0; i--) { msg[i] = x & 255; x = Math.floor(x / 256); }
  const h = KCMCrypto.hmac(KCMCrypto.sha1, unbase32_(secretB32), msg);
  const o = h[19] & 15;
  return String((((h[o] & 127) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3]) % 1000000).padStart(6, '0');
}
/** Accepts the current code ±1 step (clock drift) and refuses a code that was already used (replay). */
function verifyTotp_(email, secretB32, code) {
  code = String(code || '').replace(/\D/g, '');
  if (code.length !== 6) return false;
  const now = Math.floor(Date.now() / 30000);
  const cache = CacheService.getScriptCache();
  const last = Number(cache.get('totp-last:' + email) || 0);
  for (let d = -1; d <= 1; d++) {
    const step = now + d;
    if (step <= last) continue;
    if (constantTimeEqual_(totpAt_(secretB32, step), code)) { cache.put('totp-last:' + email, String(step), 300); return true; }
  }
  return false;
}

/* =====================================================================
 * Login completion: every sign-in method (password, email code, Google, password reset) ends here,
 * so the MFA requirement cannot be bypassed by choosing a different method.
 * ===================================================================== */

function finishLogin_(email, opts) {
  const user = upsertUser_(email, opts);
  if (!opts.registering) accessGate_(user);
  if (!needsMfa_(user)) return startSession_(email, Object.assign({}, opts, { mfa: false }));
  const challenge = randomToken_();
  const enrolled = !!user.MfaSecret;
  const state = { email, provider: opts.provider || '', stage: enrolled ? 'verify' : 'setup', attempts: 0 };
  let out = { mfa: state.stage, challenge };
  if (!enrolled) {
    state.secret = base32_(randomBytes_(20));
    const label = encodeURIComponent(APP.name + ':' + email);
    out = Object.assign(out, { secret: state.secret, otpauth: `otpauth://totp/${label}?secret=${state.secret}&issuer=${encodeURIComponent(APP.name)}&period=30&digits=6` });
  }
  CacheService.getScriptCache().put('mfa:' + hash_(challenge), JSON.stringify(state), 600);
  log_(email, 'mfa_challenge', email, state.stage);
  return out;
}

function mfaState_(challenge) {
  const key = 'mfa:' + hash_(String(challenge || ''));
  const raw = CacheService.getScriptCache().get(key);
  if (!raw) throw userError_('This sign-in step has expired. Please sign in again.', 'auth');
  const st = JSON.parse(raw);
  st.attempts++;
  if (st.attempts > 5) { CacheService.getScriptCache().remove(key); throw userError_('Too many wrong codes. Please sign in again.', 'auth'); }
  CacheService.getScriptCache().put(key, JSON.stringify(st), 600);
  return { key, st };
}

/** Second step for enrolled users: 6-digit authenticator code or a one-time recovery code. */
function mfaVerify_(b) {
  const { key, st } = mfaState_(b.challenge);
  if (st.stage !== 'verify') throw userError_('Please finish setting up your authenticator app.');
  const user = findUser_(st.email);
  if (!user || !user.MfaSecret) throw userError_('Please sign in again.', 'auth');
  let ok = false, usedRecovery = false;
  if (b.recoveryCode) {
    const codes = JSON.parse(user.RecoveryCodes || '[]');
    const h = hash_(String(b.recoveryCode).replace(/[^A-Za-z0-9]/g, '').toUpperCase() + ':' + st.email);
    const idx = codes.indexOf(h);
    if (idx !== -1) { codes.splice(idx, 1); setUserFields_(st.email, { RecoveryCodes: JSON.stringify(codes) }); ok = true; usedRecovery = true; }
  } else {
    ok = verifyTotp_(st.email, decrypt_(user.MfaSecret), b.code);
  }
  if (!ok) { log_(st.email, 'mfa_failed', st.email, ''); throw userError_('That code is not right. Check the time on your phone and try the newest code.'); }
  CacheService.getScriptCache().remove(key);
  if (usedRecovery) log_(st.email, 'mfa_recovery_code_used', st.email, '');
  return startSession_(st.email, { provider: st.provider, mfa: true });
}

/** First-time setup: the user scanned the QR code / typed the key and confirms with a current code. */
function mfaSetupConfirm_(b) {
  const { key, st } = mfaState_(b.challenge);
  if (st.stage !== 'setup' || !st.secret) throw userError_('Please sign in again.', 'auth');
  if (!verifyTotp_(st.email, st.secret, b.code)) throw userError_('That code is not right. Make sure you added the key to your authenticator app and use the newest code.');
  const recovery = [], hashes = [];
  for (let i = 0; i < 8; i++) {
    let c = ''; for (let j = 0; j < 10; j++) c += 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[randomInt_(32)];
    recovery.push(c.slice(0, 5) + '-' + c.slice(5)); hashes.push(hash_(c + ':' + st.email));
  }
  setUserFields_(st.email, { MfaSecret: encrypt_(st.secret), MfaEnabledAt: new Date(), RecoveryCodes: JSON.stringify(hashes) });
  CacheService.getScriptCache().remove(key);
  log_(st.email, 'mfa_enabled', st.email, '');
  return Object.assign(startSession_(st.email, { provider: st.provider, mfa: true }), { recoveryCodes: recovery });
}

/** Admins can reset another person's authenticator (lost phone). Never their own, and admins cannot reset the super admin. */
function resetUserMfa_(b) {
  const actor = requirePerm_(b.token, 'users.manage');
  const email = cleanEmail_(b.email);
  if (email === actor.Email) throw userError_('You cannot reset your own authenticator. Ask another administrator.');
  const target = findUser_(email);
  if (!target) throw userError_('User not found.');
  if (roleOf_(target) === 'SUPER_ADMIN') throw userError_('Only the super admin can reset this account.');
  setUserFields_(email, { MfaSecret: '', MfaEnabledAt: '', RecoveryCodes: '' });
  revokeSessions_(email);
  log_(actor.Email, 'mfa_reset', email, '');
  return { reset: true };
}

function revokeSessions_(email) {
  withLock_(() => {
    const sh = sheet_('Sessions');
    const rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) if (rows[i][1] === email) { CacheService.getScriptCache().remove('sess:' + rows[i][0]); sh.deleteRow(i + 1); }
  });
}

/* ======================= Core.gs ======================= */
/**
 * Life Ledger: personal finance and life planning (Google Apps Script + Google Sheets), built on the M-Tech engine
 * ------------------------------------------------------------------------------------------
 * The Google Sheet this script is attached to is the database (one tab per table, created by setup()).
 * Deploy as a Web app (Execute as: Me · Who has access: Anyone) and put the /exec URL in the website
 * setting Site:ApiUrl. Full steps: backend/SETUP.md.
 *
 * Files (paste dist/LifeLedger-Backend.gs, which combines them in this order):
 *   Vendor · Security · Core (this) · Engine (records) · Statements (bank file parsers) · Money · Life · Alerts · Seed · Files
 *
 * Security
 *  - No secrets in these files. Keys, pepper and settings live in Script Properties / the Settings tab.
 *  - Passwords: Argon2id. Accounts that can manage users, verify payments, change settings or delete
 *    records must use an authenticator app (TOTP). Sessions: random token, only its SHA-256 hash is stored.
 *  - Every protected action checks a permission on the server (PERM_CATALOG in Security.gs).
 *  - Sheet text is sanitised against formula injection (safe_).
 */

const APP = {
  name: 'Life Ledger',
  short: 'Life Ledger',
  version: '1.4.0',
  sessionDays: 7,
  privilegedSessionHours: 12,
  codeMinutes: 15,
};

/** Every tab and its columns. Columns may be appended in later versions, never reordered. */
const TABS = {
  Users: ['Email', 'Name', 'Role', 'Status', 'Provider', 'Picture', 'Created', 'LastLogin', 'InvitedBy', 'PasswordHash', 'PasswordSalt', 'MfaSecret', 'MfaEnabledAt', 'RecoveryCodes',
    'Username', 'JobTitle', 'Profiles', 'MustChangePassword', 'Ministries', 'MemberID'],
  AccessProfiles: ['ProfileID', 'Name', 'Description', 'Permissions', 'Updated', 'UpdatedBy'],
  // money
  Accounts: ['AccountID', 'Created', 'Name', 'Bank', 'Type', 'Last4', 'OpeningBalance', 'OpeningDate', 'CreditLimit', 'InterestRate', 'Instalment', 'AmountsAs', 'Format',
    'FolderName', 'IncludeInNetWorth', 'Color', 'Status', 'Notes', 'Updated', 'Demo'],
  Transactions: ['TxID', 'Created', 'AccountID', 'Date', 'Description', 'Amount', 'Balance', 'CategoryID', 'Flag', 'Merchant', 'Note', 'Tags', 'ImportID', 'Key', 'RuleID', 'Manual',
    'Reviewed', 'Updated', 'Demo'],
  Categories: ['CategoryID', 'Created', 'Name', 'Group', 'Kind', 'Budget', 'Need', 'Flag', 'Color', 'Order', 'Status', 'Notes', 'Updated', 'Demo'],
  Rules: ['RuleID', 'Created', 'Keyword', 'Match', 'CategoryID', 'AccountID', 'Direction', 'Priority', 'Hits', 'LastHit', 'Status', 'Notes', 'Updated', 'Demo'],
  Expenses: ['ExpenseID', 'Created', 'Name', 'CategoryID', 'Amount', 'Repeat', 'Month', 'Day', 'AccountID', 'Match', 'Overrides', 'Status', 'Notes', 'Updated', 'Demo'],
  Budgets: ['BudgetID', 'Created', 'Month', 'CategoryID', 'Amount', 'Notes', 'Updated', 'Demo'],
  Imports: ['ImportID', 'Created', 'Source', 'FileName', 'FileID', 'AccountID', 'Format', 'Rows', 'Added', 'Duplicates', 'Skipped', 'DateFrom', 'DateTo', 'OpeningBalance',
    'ClosingBalance', 'Status', 'Message', 'By', 'Demo'],
  Reconciliations: ['RecID', 'Created', 'AccountID', 'Month', 'StatementOpening', 'StatementClosing', 'ComputedClosing', 'Difference', 'Status', 'Notes', 'ClosedBy', 'ClosedAt', 'Updated', 'Demo'],
  Balances: ['BalanceID', 'Created', 'AccountID', 'Date', 'Balance', 'Source', 'Notes', 'Demo'],
  // life
  Goals: ['GoalID', 'Created', 'Title', 'Area', 'Horizon', 'Year', 'Quarter', 'ParentID', 'Why', 'Measure', 'Target', 'Unit', 'StartValue', 'Current', 'AccountID',
    'CategoryID', 'Start', 'Due', 'Status', 'Priority', 'Color', 'Notes', 'Updated', 'Demo'],
  Tasks: ['TaskID', 'Created', 'GoalID', 'Title', 'Due', 'Repeat', 'Status', 'Priority', 'Notes', 'Completed', 'CreatedBy', 'Updated', 'Demo', 'CalEventID'],
  CheckIns: ['CheckID', 'Created', 'GoalID', 'Date', 'Value', 'Note', 'Demo'],
  Reviews: ['ReviewID', 'Created', 'Type', 'Period', 'Score', 'Wins', 'Lessons', 'Focus', 'MoneyNotes', 'Gratitude', 'Snapshot', 'Status', 'Updated', 'Demo'],
  Settings: ['Key', 'Value', 'Updated', 'UpdatedBy'],
  Counters: ['Prefix', 'Next'],
  Activity: ['Time', 'Actor', 'Action', 'Target', 'Details'],
  Sessions: ['TokenHash', 'Email', 'Created', 'Expires', 'MFA'],
  Codes: ['Email', 'CodeHash', 'Expires', 'Attempts'],
};

/* =====================================================================
 * Web entry points
 * ===================================================================== */

function doGet() {
  return json_({ ok: true, data: { name: APP.name, version: APP.version } });
}

function doPost(e) {
  let body = {};
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json_({ ok: false, error: 'Bad request' });
  }
  return json_(handle_(body));
}

/** Runs one action. Also used directly by the local test server and the browser demo. */
function handle_(body) {
  const action = String(body.action || '');
  const handler = ACTIONS[action];
  if (!handler) return { ok: false, error: 'Unknown action' };
  try {
    PROFILE_CACHE_ = null; TABLE_CACHE_ = {}; TV_ = null; TOUCHED_ = {}; NAMES_ = null; COLORS_ = null; if (typeof SETTINGS_CACHE_ !== "undefined") SETTINGS_CACHE_ = null;
    return { ok: true, data: handler(body) };
  } catch (err) {
    const msg = err && err.userMessage ? err.userMessage : 'Something went wrong. Please try again.';
    if (!(err && err.userMessage)) console.error(action, err && err.stack || err);
    return { ok: false, error: msg, code: err && err.code || 'error' };
  }
}

const ACTIONS = {
  // public
  ping: () => ({ name: APP.name, version: APP.version, demo: typeof BROWSER_DEMO_ !== 'undefined' && !!BROWSER_DEMO_ }),
  signIn: signIn_,
  requestCode: requestCode_,
  resetPassword: resetPassword_,
  setFirstPassword: setFirstPassword_,
  mfaVerify: mfaVerify_,
  mfaSetupConfirm: mfaSetupConfirm_,
  // signed in
  me: b => meSummary_(requireUser_(b.token)),
  // one call when the app opens: who I am, the settings and the dashboard (saves two round trips)
  boot: b => ({ me: meSummary_(requireUser_(b.token)), settings: getSettings_(b), dashboard: dashboard_(b), version: APP.version }),
  signOut: signOut_,
  changeMyPassword: changeMyPassword_,
  // team & access
  listUsers: listUsers_,
  saveUser: saveUser_,
  listProfiles: listProfiles_,
  saveProfile: saveProfile_,
  deleteProfile: deleteProfile_,
  resetUserMfa: resetUserMfa_,
  activity: activity_,
};

/** What the signed-in person may see: who they are, their permissions, and the names of staff (for owner pickers). */
function meSummary_(u) {
  const staff = readTable_('Users').filter(x => isStaff_(x) && x.Status !== 'disabled').map(x => ({ email: x.Email, name: x.Name || x.Email }));
  return Object.assign(publicUser_(u), { staff });
}

/** What the browser may know about a user. Never includes hashes, secrets or recovery codes. */
function publicUser_(u) {
  return { email: u.Email, name: u.Name || '', username: u.Username || '', jobTitle: u.JobTitle || '', role: roleOf_(u), isStaff: isStaff_(u),
    permissions: permissionsOf_(u), profiles: isStaff_(u) ? profileIdsOf_(u) : [], ministries: ministriesOf_(u), mfaRequired: needsMfa_(u), mfaEnabled: !!u.MfaSecret };
}

/** Who may open a session. */
function accessGate_(user) {
  if (user.Status === 'disabled') throw userError_('This account has been disabled. Please contact your administrator.');
  if (!isStaff_(user) && roleOf_(user) !== 'MEMBER') throw userError_('This account cannot sign in.');
}

/** Creates the account row if needed (owner = super admin) and records the sign-in time. Never creates accounts for strangers. */
function upsertUser_(email, opts) {
  opts = opts || {};
  const owner = String(prop_('OWNER_EMAIL') || '').toLowerCase();
  let result = null;
  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === email);
    const now = new Date();
    if (idx === -1) {
      if (email !== owner && !opts.allowCreate) throw userError_('There is no account for this email. Ask your administrator.');
      const row = TABS.Users.map(() => '');
      Object.assign(row, { 0: email, 1: safe_(opts.name || ''), 2: email === owner ? 'SUPER_ADMIN' : (opts.role || 'MEMBER'), 3: 'active', 4: opts.provider || '', 6: now, 7: now });
      sh.appendRow(row);
      result = rowToObj_(TABS.Users, row);
    } else {
      const r = rows[idx];
      if (email === owner && roleOf_({ Role: r[2] }) !== 'SUPER_ADMIN') { r[2] = 'SUPER_ADMIN'; sh.getRange(idx + 1, 3).setValue('SUPER_ADMIN'); }
      sh.getRange(idx + 1, 8).setValue(now);
      if (opts.provider && !r[4]) sh.getRange(idx + 1, 5).setValue(opts.provider);
      result = rowToObj_(TABS.Users, r);
    }
  });
  TABLE_CACHE_ = {};
  return result;
}

function sendMail_(to, subject, html, opts) {
  if (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_) return true;
  opts = opts || {};
  try {
    const company = setting_('company_name') || APP.name;
    MailApp.sendEmail(Object.assign({
      to, subject, name: company,
      htmlBody: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0f172a;max-width:560px">${html}
        ${opts.raw ? '' : `<hr style="border:0;border-top:1px solid #e2e8f0;margin:24px 0"><p style="font-size:12px;color:#64748b">${esc_(company)}${setting_('company_email') ? ' · ' + esc_(setting_('company_email')) : ''}</p>`}</div>`,
    }, opts.attachments ? { attachments: opts.attachments } : {}, opts.replyTo ? { replyTo: opts.replyTo } : {}));
    return true;
  } catch (e) { console.error('Mail failed', to, e); return false; }
}

function siteUrl_(path) { return String(prop_('SITE_URL') || 'https://mathonsimm.github.io/Life-Ledger').replace(/\/$/, '') + (path || ''); }
function siteLink_(path, label) {
  return `<p><a href="${siteUrl_(path)}" style="display:inline-block;background:#1d4ed8;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:700">${label}</a></p>`;
}
function day_(d) { if (!d) return 0; const t = new Date(d).getTime(); return isNaN(t) ? 0 : t; }
function ymd_(d) { const t = d ? new Date(d) : null; if (!t || isNaN(t.getTime())) return ''; return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2); }

/** Users.MustChangePassword and other per-field updates. */
function setUserFields_(email, fields) {
  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === email);
    if (idx < 1) return;
    Object.keys(fields).forEach(k => { const c = TABS.Users.indexOf(k); if (c !== -1) sh.getRange(idx + 1, c + 1).setValue(fields[k]); });
  });
  TABLE_CACHE_ = {};
}

function requestCode_(b) {
  const email = cleanEmail_(b.email);
  const cache = CacheService.getScriptCache();
  const key = 'code-rate:' + email;
  const count = Number(cache.get(key) || 0);
  if (count >= 5) throw userError_('Too many codes requested. Please wait 15 minutes and try again.');
  cache.put(key, String(count + 1), 15 * 60);

  const code = String(100000 + randomInt_(900000));
  withLock_(() => {
    const sh = sheet_('Codes');
    deleteRowsWhere_(sh, r => r[0] === email);
    sh.appendRow([email, hash_(code + ':' + email), new Date(Date.now() + APP.codeMinutes * 60000), 0]);
  });
  sendMail_(email, `Your ${APP.name} sign-in code: ${code}`,
    `<p>Hi,</p><p>Your sign-in code is:</p><p style="font-size:28px;font-weight:700;letter-spacing:4px">${code}</p>
     <p>It expires in ${APP.codeMinutes} minutes. If you didn't ask for this code, you can ignore this email.</p>`);
  return { sent: true };
}

function verifyCodeOnly_(email, rawCode) {
  const code = String(rawCode || '').replace(/\D/g, '');
  let ok = false;
  withLock_(() => {
    const sh = sheet_('Codes');
    const rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) {
      if (rows[i][0] !== email) continue;
      const expired = new Date(rows[i][2]).getTime() < Date.now();
      const attempts = Number(rows[i][3] || 0);
      if (expired || attempts >= 5) { sh.deleteRow(i + 1); break; }
      if (rows[i][1] === hash_(code + ':' + email)) { ok = true; sh.deleteRow(i + 1); }
      else sh.getRange(i + 1, 4).setValue(attempts + 1);
      break;
    }
  });
  if (!ok) throw userError_('That code is wrong or has expired. Please request a new one.');
}

/* ---------- passwords (hashing lives in Security.gs) ---------- */
function pepper_() {
  const props = PropertiesService.getScriptProperties();
  let p = props.getProperty('PASSWORD_PEPPER');
  if (!p) { p = randomToken_(); props.setProperty('PASSWORD_PEPPER', p); }
  return p;
}

function checkPassword_(password) {
  const pw = String(password || '');
  if (pw.length < 10 || pw.length > 128) throw userError_('Your password must be at least 10 characters.');
  if (!/[A-Za-z]/.test(pw) || !/[0-9]/.test(pw)) throw userError_('Use letters and at least one number in your password.');
  if (/^(password|kcm|admin|qwerty|123456)/i.test(pw)) throw userError_('Please choose a less common password.');
  return pw;
}

function setPassword_(email, password) {
  const h = newPasswordHash_(password);
  setUserFields_(email, { PasswordHash: h.hash, PasswordSalt: h.scheme });
}

function loginRateLimit_(email) {
  const cache = CacheService.getScriptCache();
  const key = 'login-rate:' + email;
  const n = Number(cache.get(key) || 0);
  if (n >= 8) throw userError_('Too many sign-in attempts. Please wait 15 minutes, or reset your password.');
  cache.put(key, String(n + 1), 15 * 60);
  // global brake against password spraying across many accounts (Apps Script cannot see client IPs)
  const g = 'login-global:' + Math.floor(Date.now() / 60000);
  const gn = Number(cache.get(g) || 0);
  if (gn >= 60) throw userError_('Sign-in is busy. Please try again in a minute.');
  cache.put(g, String(gn + 1), 120);
}

/** Turns what the person typed (email or username) into the account email, or '' if there is no such account. */
function loginEmail_(id) {
  const v = String(id || '').trim().toLowerCase().slice(0, 254);
  if (!v) return '';
  if (v.indexOf('@') !== -1) return cleanEmail_(v);
  const u = readTable_('Users').find(x => String(x.Username || '').toLowerCase() === v);
  return u ? u.Email : '';
}

function tempPasswordExpired_(u) { const t = day_(u.MustChangePassword); return !!t && t < Date.now(); }

/** Email-or-username + password sign-in. */
function signIn_(b) {
  const typed = String(b.email || b.login || '').trim().toLowerCase();
  if (!typed) throw userError_('Enter your email or username.');
  loginRateLimit_(typed);
  const email = loginEmail_(typed);
  const user = email ? findUser_(email) : null;
  const wrong = userError_('That email, username or password is incorrect. First time signing in? Use the temporary password your manager gave you, or "Forgot or set password".');
  const password = String(b.password || '').slice(0, 128);
  if (!user || !user.PasswordHash) { if (!user) argonHash_(password, randomBytes_(16), false); throw wrong; } // same work either way (timing)
  if (!verifyPassword_(user, password)) { log_(email, 'sign_in_failed', email, ''); throw wrong; }
  CacheService.getScriptCache().remove('login-rate:' + typed);
  if (String(user.PasswordHash).indexOf('$argon2id$') !== 0) { setPassword_(email, password); log_(email, 'password_rehashed', email, 'argon2id'); }
  if (user.MustChangePassword) {
    if (user.Status === 'disabled') accessGate_(user);
    if (tempPasswordExpired_(user)) throw userError_('Your temporary password has expired. Ask your manager to set a new one.');
    const challenge = randomToken_();
    CacheService.getScriptCache().put('pwchg:' + hash_(challenge), JSON.stringify({ email, attempts: 0 }), 600);
    return { mustChangePassword: true, challenge, name: String(user.Name || '').split(' ')[0] };
  }
  return finishLogin_(email, { provider: 'password' });
}

/** First sign-in with a temporary password: the person chooses their own password, then continues (authenticator if required). */
function setFirstPassword_(b) {
  const key = 'pwchg:' + hash_(String(b.challenge || ''));
  const raw = CacheService.getScriptCache().get(key);
  if (!raw) throw userError_('This step has expired. Please sign in again with your temporary password.', 'auth');
  const st = JSON.parse(raw);
  const password = checkPassword_(b.password);
  const user = findUser_(st.email);
  if (!user || !user.MustChangePassword) throw userError_('Please sign in again.', 'auth');
  if (verifyPassword_(user, password)) throw userError_('Choose a new password, not the temporary one.');
  CacheService.getScriptCache().remove(key);
  setPassword_(st.email, password);
  setUserFields_(st.email, { MustChangePassword: '' });
  log_(st.email, 'password_changed', st.email, 'first sign-in');
  return finishLogin_(st.email, { provider: 'password' });
}

/** Signed in: change my own password. Needs the current one; other devices are signed out. */
function changeMyPassword_(b) {
  const user = requireUser_(b.token);
  if (!user.PasswordHash || !verifyPassword_(user, String(b.current || '').slice(0, 128))) {
    log_(user.Email, 'password_change_failed', user.Email, '');
    throw userError_('Your current password is not right.');
  }
  const password = checkPassword_(b.password);
  if (password === String(b.current)) throw userError_('Your new password must be different from the current one.');
  setPassword_(user.Email, password);
  setUserFields_(user.Email, { MustChangePassword: '' });
  const keep = hash_(String(b.token));
  withLock_(() => {
    const sh = sheet_('Sessions');
    const rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) if (rows[i][1] === user.Email && rows[i][0] !== keep) { CacheService.getScriptCache().remove('sess:' + rows[i][0]); sh.deleteRow(i + 1); }
  });
  log_(user.Email, 'password_changed', user.Email, 'self-service');
  return { changed: true };
}

/** Forgot / first-time password: verify the emailed code, then save the new password and sign in. */
function resetPassword_(b) {
  const email = cleanEmail_(b.email);
  const password = checkPassword_(b.password);
  verifyCodeOnly_(email, b.code);
  if (!findUser_(email)) throw userError_('We couldn\'t find an account for that email. Ask your administrator to create one.');
  setPassword_(email, password);
  setUserFields_(email, { MustChangePassword: '' });
  revokeSessions_(email); // a password reset signs out every other device
  log_(email, 'password_set', email, '');
  return finishLogin_(email, { provider: 'password' });
}

/** Only called after every required factor has been checked (finishLogin_ in Security.gs, or registration). */
function startSession_(email, opts) {
  const user = findUser_(email) || upsertUser_(email, opts);
  const token = randomToken_();
  const ms = needsMfa_(user) ? APP.privilegedSessionHours * 3600000 : APP.sessionDays * 86400000;
  withLock_(() => {
    const sh = sheet_('Sessions');
    deleteRowsWhere_(sh, r => new Date(r[3]).getTime() < Date.now()); // tidy expired sessions
    sh.appendRow([hash_(token), email, new Date(), new Date(Date.now() + ms), opts.mfa ? 'yes' : '']);
  });
  log_(email, 'sign_in', email, (opts.provider || '') + (opts.mfa ? ' + MFA' : ''));
  return { token, user: publicUser_(user) };
}

function signOut_(b) {
  const h = hash_(String(b.token || ''));
  withLock_(() => deleteRowsWhere_(sheet_('Sessions'), r => r[0] === h));
  CacheService.getScriptCache().remove('sess:' + h);
  return { signedOut: true };
}

/** Signed-in user for a session token (throws if missing or expired). */
function requireUser_(token, allowPending) {
  if (!token) throw userError_('Please sign in.', 'auth');
  const h = hash_(String(token));
  const cache = CacheService.getScriptCache();
  let sess = cache.get('sess:' + h);
  if (!sess) {
    const rows = sheet_('Sessions').getDataRange().getValues();
    const row = rows.find((r, i) => i > 0 && r[0] === h && new Date(r[3]).getTime() > Date.now());
    if (!row) throw userError_('Your session has expired. Please sign in again.', 'auth');
    sess = row[1] + '|' + (row[4] === 'yes' ? 'mfa' : '') + '|' + new Date(row[3]).getTime();
    cache.put('sess:' + h, sess, 300);
  }
  const [email, mfa, expires] = sess.split('|');
  if (Number(expires) < Date.now()) throw userError_('Your session has expired. Please sign in again.', 'auth');
  const user = findUser_(email);
  if (!user || user.Status === 'disabled') throw userError_('Please sign in.', 'auth');
  // a session opened before the user became privileged (or without MFA) cannot use a privileged role
  if (needsMfa_(user) && mfa !== 'mfa') throw userError_('Please sign in again with your authenticator app.', 'auth');
  if (user.Status === 'pending' && !allowPending) accessGate_(user);
  return user;
}

function findUser_(email) {
  return readTable_('Users').find(u => u.Email === email) || null;
}

function listUsers_(b) {
  requirePerm_(b.token, 'users.view');
  return readTable_('Users').map(u => ({ email: u.Email, name: u.Name, username: u.Username || '', jobTitle: u.JobTitle || '', role: roleOf_(u), status: u.Status,
    provider: u.Provider, created: iso_(u.Created), lastLogin: iso_(u.LastLogin), invitedBy: u.InvitedBy, mfa: !!u.MfaSecret, mfaRequired: needsMfa_(u),
    profiles: isStaff_(u) ? profileIdsOf_(u) : [], ministries: ministriesOf_(u), mustChangePassword: !!u.MustChangePassword, tempExpired: tempPasswordExpired_(u) }));
}

const USERNAME_RE = /^[a-z0-9][a-z0-9._-]{2,29}$/;

/**
 * Create a account or change one. Admins and managers (users.manage) have the same powers here, except:
 * nobody changes their own access, the super admin can't be created or changed, and nobody can give a profile
 * that allows more than they are allowed themselves (no privilege escalation).
 * A temporary password works once: at first sign-in the employee must choose their own (expires after 7 days).
 * Client accounts can only be enabled or disabled here.
 */
function saveUser_(b) {
  const actor = requirePerm_(b.token, 'users.manage');
  const email = cleanEmail_(b.email);
  const status = String(b.status || 'active');
  if (['active', 'disabled'].indexOf(status) === -1) throw userError_('Invalid status.');
  if (email === actor.Email) throw userError_('You cannot change your own access. Ask another administrator or manager.');
  if (String(b.role || '').toUpperCase() === 'SUPER_ADMIN') throw userError_('The super admin role cannot be assigned here.');
  const target = findUser_(email);
  if (target && roleOf_(target) === 'SUPER_ADMIN') throw userError_('The super admin account cannot be changed.');

  // client accounts: status only
  if (target && !isStaff_(target) || String(b.role || '').toUpperCase() === 'MEMBER') {
    if (!target) throw userError_('Client accounts are created from the client record.');
    setUserFields_(email, { Status: status });
    if (status === 'disabled') revokeSessions_(email);
    log_(actor.Email, 'user_updated', email, roleOf_(target) + ' / ' + status);
    return { saved: true };
  }

  // which profiles: explicit list, or (older callers) the default profile for a role
  let ids = Array.isArray(b.profiles) ? b.profiles.map(String) : null;
  if (!ids && b.role) { const d = ROLE_DEFAULT_PROFILE[LEGACY_ROLES[String(b.role)] || String(b.role).toUpperCase()]; if (!d) throw userError_('Invalid role.'); ids = [d]; }
  if (!ids && target) ids = profileIdsOf_(target);
  const known = profiles_().map(p => p.id);
  ids = ids.filter((x, i) => known.indexOf(x) !== -1 && ids.indexOf(x) === i);
  if (!ids.length) throw userError_('Give at least one access profile.');
  const perms = permsOfProfiles_(ids);
  const mine = permissionsOf_(actor);
  // The system owner sets up the treasurer and finance team without seeing the money themselves:
  // finance permissions may be handed out by the owner (logged and emailed to the finance team), never self-granted.
  const ownerGrant = actor.Role === ROLE.SUPER_ADMIN;
  const over = perms.filter(p => mine.indexOf(p) === -1 && !(ownerGrant && FINANCE_PERMS.indexOf(p) !== -1));
  if (over.length) throw userError_('You cannot give access you do not have yourself (' + over.map(x => (PERM_CATALOG.find(c => c.id === x) || {}).label || x).join(', ') + ').', 'forbidden');
  if (target && roleOf_(target) === 'ADMIN' && mine.indexOf('data.erase') === -1) throw userError_('Only an administrator can change an administrator.', 'forbidden');

  const name = safe_(String(b.name || (target && target.Name) || '').replace(/\s+/g, ' ').trim(), 80);
  if (!target && name.split(' ').filter(Boolean).length < 2 && Array.isArray(b.profiles)) throw userError_('Enter the person\'s name and surname.');
  let username = String(b.username !== undefined ? b.username : (target && target.Username) || '').trim().toLowerCase();
  if (username) {
    if (!USERNAME_RE.test(username)) throw userError_('Usernames are 3 to 30 characters: letters, numbers, dots, dashes or underscores.');
    if (readTable_('Users').some(u => u.Email !== email && String(u.Username || '').toLowerCase() === username)) throw userError_('That username is taken. Try another.');
  }
  const jobTitle = safe_(String(b.jobTitle !== undefined ? b.jobTitle : (target && target.JobTitle) || '').trim(), 60);
  const ministries = [];
  const temp = b.tempPassword ? checkPassword_(b.tempPassword) : '';
  if (!target && Array.isArray(b.profiles) && !temp) throw userError_('Set a temporary password for the new account.');
  const tier = tierFor_(perms);

  withLock_(() => {
    const sh = sheet_('Users');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === email);
    if (idx === -1) {
      const row = TABS.Users.map(() => '');
      Object.assign(row, { 0: email, 1: name, 2: tier, 3: status, 4: 'invited', 6: new Date(), 8: actor.Email });
      sh.appendRow(row);
    }
  });
  const fields = { Name: name, Role: tier, Status: status, Username: username, JobTitle: jobTitle, Profiles: ids.join(','), Ministries: ministries.join(',') };
  setUserFields_(email, fields);
  if (temp) { setPassword_(email, temp); setUserFields_(email, { MustChangePassword: new Date(Date.now() + 7 * 86400000).toISOString() }); }
  const before = target ? profileIdsOf_(target).join(',') : '', beforeMin = target ? ministriesOf_(target).join(',') : '';
  if (target && (before !== ids.join(',') || beforeMin !== ministries.join(',') || status === 'disabled' || temp)) revokeSessions_(email); // changes apply immediately
  log_(actor.Email, target ? 'user_updated' : 'user_created', email, (target ? before + ' → ' : '') + ids.join(',') + (ministries.length ? ' / ministries ' + ministries.join(',') : '') + ' / ' + status + (temp ? ' / temporary password set' : ''));
  if (!target) {
    const how = temp ? `Your manager will give you a <strong>temporary password</strong>. Sign in with ${username ? `your username <strong>${esc_(username)}</strong> or ` : ''}this email address, then choose your own password.`
      : `Open the Operations Centre sign-in page, then choose <strong>Forgot or set password</strong> to create your password with this email address (${esc_(email)}).`;
    sendMail_(email, `Your ${APP.name} account`,
      `<p>Hi${name ? ' ' + esc_(name.split(' ')[0]) : ''},</p><p>${esc_(actor.Name || actor.Email)} has created your account for the ${APP.name} Operations Centre${jobTitle ? ' (' + esc_(jobTitle) + ')' : ''}.</p>
       <p>${how}${needsMfa_({ Role: tier, Profiles: ids.join(',') }) ? ' You\'ll also be asked to set up an authenticator app (such as Google Authenticator or Microsoft Authenticator) on your phone.' : ''}</p>${siteLink_('/portal/', 'Open the Operations Centre')}`);
  }
  return { saved: true };
}

/* ---------- access profiles ---------- */

function listProfiles_(b) {
  requirePerm_(b.token, 'users.view');
  const users = readTable_('Users').filter(u => isStaff_(u) && roleOf_(u) !== 'SUPER_ADMIN');
  return { catalog: PERM_CATALOG, profiles: profiles_().map(p => Object.assign({}, p, { users: users.filter(u => profileIdsOf_(u).indexOf(p.id) !== -1 && u.Status !== 'disabled').length })) };
}

function saveProfile_(b) {
  const actor = requirePerm_(b.token, 'profiles.manage');
  const d = b.profile || {};
  const name = safe_(String(d.name || '').trim(), 50);
  if (name.length < 3) throw userError_('Give the profile a name.');
  const perms = cleanPerms_(d.permissions);
  if (!perms.length) throw userError_('Tick at least one tab or action.');
  const mine = permissionsOf_(actor);
  const over = perms.filter(p => mine.indexOf(p) === -1);
  if (over.length) throw userError_('You cannot build a profile with access you do not have yourself.', 'forbidden');
  let id = String(d.id || '').trim();
  const existing = id ? profiles_().find(p => p.id === id) : null;
  if (id && !existing) throw userError_('Profile not found.', 'notfound');
  if (existing && existing.locked) throw userError_('The Owner profile cannot be changed.');
  if (profiles_().some(p => p.id !== id && p.name.toLowerCase() === name.toLowerCase())) throw userError_('There is already a profile with that name.');
  if (!id) id = 'p-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) + '-' + randomCode_(4).toLowerCase();
  const row = { ProfileID: id, Name: name, Description: safe_(d.description || '', 200), Permissions: perms.join(','), Updated: new Date(), UpdatedBy: actor.Email };
  withLock_(() => {
    const sh = sheet_('AccessProfiles');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === id);
    const vals = TABS.AccessProfiles.map(h => row[h]);
    if (idx > 0) sh.getRange(idx + 1, 1, 1, vals.length).setValues([vals]); else sh.appendRow(vals);
  });
  PROFILE_CACHE_ = null;
  log_(actor.Email, existing ? 'profile_updated' : 'profile_created', id, name + ': ' + perms.join(', '));
  return { id };
}

function deleteProfile_(b) {
  const actor = requirePerm_(b.token, 'profiles.manage');
  const id = String(b.id || '');
  const p = profiles_().find(x => x.id === id);
  if (!p) throw userError_('Profile not found.', 'notfound');
  if (p.builtIn) throw userError_('Built-in profiles cannot be deleted. You can edit them instead.');
  const inUse = readTable_('Users').filter(u => isStaff_(u) && profileIdsOf_(u).indexOf(id) !== -1);
  if (inUse.length) throw userError_('Remove this profile from ' + inUse.length + ' person(s) first.');
  withLock_(() => deleteRowsWhere_(sheet_('AccessProfiles'), r => r[0] === id));
  PROFILE_CACHE_ = null;
  log_(actor.Email, 'profile_deleted', id, p.name);
  return { deleted: true };
}

function activity_(b) {
  requirePerm_(b.token, 'audit.view');
  return readTable_('Activity').slice(-300).reverse().map(a => ({ time: iso_(a.Time), actor: a.Actor, action: a.Action, target: a.Target, details: a.Details }));
}

function publicRateLimit_() {
  if (typeof DEMO_MODE_ !== 'undefined' && DEMO_MODE_) return;
  const cache = CacheService.getScriptCache();
  const key = 'public-rate:' + Math.floor(Date.now() / 60000);
  const n = Number(cache.get(key) || 0);
  if (n >= 30) throw userError_('We are receiving a lot of requests. Please try again in a minute.');
  cache.put(key, String(n + 1), 120);
}

let SS_ = null, SHEETS_ = {};
function sheet_(name) {
  if (LOCK_DEPTH > 0) TOUCHED_[name] = 1; // anything used inside a write lock counts as changed
  if (SHEETS_[name]) return SHEETS_[name];
  const ss = SS_ || (SS_ = SpreadsheetApp.getActiveSpreadsheet());
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, TABS[name].length).setValues([TABS[name]]).setFontWeight('bold');
    sh.setFrozenRows(1);
  } else if (TABS[name] && !headersChecked_(name)) {
    // columns added in a later version: write the missing header cells once (existing rows keep their data)
    const have = sh.getLastColumn();
    if (have < TABS[name].length) sh.getRange(1, have + 1, 1, TABS[name].length - have).setValues([TABS[name].slice(have)]).setFontWeight('bold');
    markHeadersChecked_(name);
  }
  return (SHEETS_[name] = sh);
}

/* Header check once per backend version (remembered for 6 hours), instead of on every request. */
let HDR_OK_ = null;
function headersChecked_(name) {
  if (HDR_OK_ === null) { try { HDR_OK_ = JSON.parse(CacheService.getScriptCache().get('hdr:' + APP.version) || '{}'); } catch (e) { HDR_OK_ = {}; } }
  return !!HDR_OK_[name];
}
function markHeadersChecked_(name) {
  HDR_OK_[name] = 1;
  try { CacheService.getScriptCache().put('hdr:' + APP.version, JSON.stringify(HDR_OK_), 21600); } catch (e) { /* cache is optional */ }
}

/* Shared table cache between requests (Google's script cache). Any write bumps the data version, so a
   request never mixes old and new data from different versions. Sign-in tables are never cached. */
const NO_SHARED_CACHE_ = { Users: 1, Sessions: 1, Codes: 1, Activity: 1, Counters: 1 };
let TV_ = null, TOUCHED_ = {};
/** Version of each table in the shared cache (one cache call per request). */
function tableVersion_(name) {
  if (!TV_) { try { TV_ = CacheService.getScriptCache().getAll(Object.keys(TABS).map(t => 'tv:' + t)); } catch (e) { TV_ = {}; } }
  return TV_['tv:' + name] || '0';
}
/** Someone edited the Google Sheet by hand: that tab's cached copy is dropped straight away (simple trigger). */
function onEdit(e) {
  try { const name = e && e.range && e.range.getSheet().getName(); if (name && TABS[name]) CacheService.getScriptCache().put('tv:' + name, String(Date.now()), 21600); } catch (x) { /* cache is optional */ }
}
/** Called when a write lock is released: the tables touched get a new version, so old copies are ignored. */
function dataChanged_() {
  const names = Object.keys(TOUCHED_); TOUCHED_ = {};
  if (!names.length) return;
  const v = String(Date.now()) + Math.floor(Math.random() * 1000), put = {};
  names.forEach(n => { put['tv:' + n] = v; if (TV_) TV_['tv:' + n] = v; });
  try { CacheService.getScriptCache().putAll(put, 21600); } catch (e) { /* cache is optional */ }
}
const DATE_TAG_ = '\u0000d';
function sharedGet_(name) {
  if (NO_SHARED_CACHE_[name] || (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_)) return null;
  try {
    const c = CacheService.getScriptCache(), base = 'tb:' + name + ':' + tableVersion_(name), n = Number(c.get(base));
    if (!n) return null;
    const keys = []; for (let i = 0; i < n; i++) keys.push(base + ':' + i);
    const got = c.getAll(keys); if (Object.keys(got).length !== n) return null;
    return JSON.parse(keys.map(k => got[k]).join(''), (k, v) => (typeof v === 'string' && v.indexOf(DATE_TAG_) === 0 ? new Date(Number(v.slice(DATE_TAG_.length))) : v));
  } catch (e) { return null; }
}
function sharedPut_(name, values) {
  if (NO_SHARED_CACHE_[name] || (typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_)) return;
  try {
    const json = JSON.stringify(values, function (k, v) { const raw = this[k]; return raw instanceof Date ? DATE_TAG_ + raw.getTime() : v; });
    if (json.length > 900000) return; // very large tables are read directly
    const c = CacheService.getScriptCache(), base = 'tb:' + name + ':' + tableVersion_(name), size = 90000, put = {};
    let n = 0; for (let i = 0; i < json.length; i += size) put[base + ':' + n++] = json.slice(i, i + size);
    put[base] = String(n);
    c.putAll(put, 1800); // 30 minutes at most, as a safety net for changes made outside the app
  } catch (e) { /* cache is optional */ }
}

let TABLE_CACHE_ = {};
function readTable_(name) {
  if (TABLE_CACHE_[name]) return TABLE_CACHE_[name];
  let values = sharedGet_(name);
  if (!values) { values = sheet_(name).getDataRange().getValues(); sharedPut_(name, values); }
  const headers = TABS[name];
  return (TABLE_CACHE_[name] = values.slice(1).filter(r => r[0] !== '').map(r => rowToObj_(headers, r)));
}

function rowToObj_(headers, row) {
  const o = {};
  headers.forEach((h, i) => { o[h] = row[i] === undefined ? '' : row[i]; });
  return o;
}

function deleteRowsWhere_(sh, pred) {
  const rows = sh.getDataRange().getValues();
  for (let i = rows.length - 1; i >= 1; i--) if (pred(rows[i])) sh.deleteRow(i + 1);
}

/** One script-wide lock serialises every write (Sheets has no transactions). Re-entrant within one request. */
let LOCK_DEPTH = 0;

function withLock_(fn) {
  if (LOCK_DEPTH > 0) { LOCK_DEPTH++; try { return fn(); } finally { LOCK_DEPTH--; } }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  LOCK_DEPTH = 1;
  try { return fn(); } finally { LOCK_DEPTH = 0; lock.releaseLock(); TABLE_CACHE_ = {}; dataChanged_(); }
}

/** Append-only audit trail. There is no API to edit or delete Activity rows. */
function log_(actor, action, target, details) {
  try { sheet_('Activity').appendRow([new Date(), safe_(actor), action, safe_(target), safe_(details, 2000)]); } catch (e) { console.error(e); }
  delete TABLE_CACHE_.Activity;
}

/** The last n rows of a table (the activity log grows forever; the dashboard only needs the latest). */
function readTail_(name, n) {
  const sh = sheet_(name), last = sh.getLastRow();
  if (last < 2) return [];
  const from = Math.max(2, last - n + 1);
  return sh.getRange(from, 1, last - from + 1, TABS[name].length).getValues().filter(r => r[0] !== '').map(r => rowToObj_(TABS[name], r));
}

function prop_(key) { return PropertiesService.getScriptProperties().getProperty(key); }

function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }

function hash_(s) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join(''); }

function randomCode_(n) { const c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < n; i++) s += c[randomInt_(c.length)]; return s; }

function iso_(v) { if (!v) return ''; const d = v instanceof Date ? v : new Date(v); return isNaN(d.getTime()) ? '' : d.toISOString(); }

function num_(v) { const n = Number(v); return isFinite(n) ? n : 0; }

function esc_(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function userError_(message, code) { const e = new Error(message); e.userMessage = message; e.code = code || 'user'; return e; }

function cleanEmail_(v) {
  const email = String(v || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) throw userError_('Please enter a valid email address.');
  return email;
}

/** Cleans text for the sheet: trims, limits length and stops spreadsheet formula injection. */
/** 12 345 or 6 727.50 (no currency sign): one format for emails, alerts and messages. */
function zar_(n) {
  const v = Math.round((Number(n) || 0) * 100) / 100, parts = Math.abs(v).toFixed(2).split('.');
  return (v < 0 ? '-' : '') + 'R' + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (parts[1] !== '00' ? '.' + parts[1] : '');
}

function safe_(v, max) {
  let s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max || 200);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

/* ======================= Engine.gs ======================= */
/**
 * Life Ledger: one generic record engine (list / get / save / delete with validation and permissions) for every
 * table, plus settings, lists, search. Money workflows live in Money.gs and Statements.gs, life planning in Life.gs.
 */

/* =====================================================================
 * Lists of values
 * ===================================================================== */
const BANKS = ['ABSA', 'Standard Bank', 'FNB', 'Nedbank', 'Capitec', 'TymeBank', 'Discovery Bank', 'African Bank', 'Investec', 'Old Mutual', 'EasyEquities / Satrix', 'Stokvel', 'Store account', 'Other'];
const ACCOUNT_KINDS = ['Cheque / current', 'Savings', 'Credit card', 'Personal loan', 'Home loan', 'Vehicle finance', 'Store account', 'Buy now, pay later', 'Investment', 'Retirement', 'Stokvel', 'Cash', 'Property', 'Other asset'];
const DEBT_KINDS = ['Credit card', 'Personal loan', 'Home loan', 'Vehicle finance', 'Store account', 'Buy now, pay later'];
const IMPORT_FORMATS = ['Auto-detect', 'ABSA CSV', 'Standard Bank CSV', 'FNB CSV', 'Capitec CSV', 'TymeBank CSV', 'Nedbank CSV', 'Discovery CSV', 'OFX / QFX', 'Generic CSV'];
const AMOUNTS_AS = ['Money out is negative', 'Money out is positive'];
const GROUPS = ['Income', 'Housing', 'Food', 'Transport', 'Personal', 'Family', 'Subscriptions', 'Health', 'Education', 'Giving', 'Loans & credit', 'Savings & investments', 'Bank charges', 'Transfers', 'Other'];
const KINDS = ['Income', 'Expense', 'Savings', 'Debt repayment', 'Transfer', 'Ignore'];
const NEEDS = ['Need', 'Want', 'Savings', 'Debt', 'Income', 'Transfer'];
const CAT_FLAGS = ['', 'Debit order', 'Reduce', 'Watch', 'Essential'];
const MATCHES = ['Contains', 'Starts with', 'Whole word', 'Exact'];
const DIRECTIONS = ['Any', 'Money in', 'Money out'];
const ACTIVE = ['Active', 'Hidden'];
const EXPENSE_REPEATS = ['Every month', 'One month only'];
const RULE_STATUSES = ['Active', 'Off'];
const ACC_STATUSES = ['Active', 'Closed'];
const YESNO = ['yes', 'no'];
const REC_STATUSES = ['Open', 'Balanced', 'Difference', 'Closed'];
const AREAS = ['Finance', 'Career', 'Learning', 'Business (M-Tech)', 'Health & fitness', 'Faith & spirit', 'Family & relationships', 'Personal growth', 'Home & lifestyle', 'Giving & community'];
const HORIZONS = ['Life vision', 'Long term (3-5 years)', 'This year', 'This quarter', 'This month'];
const MEASURES = ['Tasks completed', 'Number I track', 'Money saved in an account', 'Spending kept under budget', 'Done / not done'];
const GOAL_STATUSES = ['Not started', 'On track', 'At risk', 'Behind', 'Done', 'Dropped'];
const QUARTERS = ['', 'Q1', 'Q2', 'Q3', 'Q4'];
const TASK_STATUSES = ['To do', 'In progress', 'Waiting', 'Done'];
const REPEATS = ['Never', 'Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'];
const PRIORITIES = ['Low', 'Normal', 'High', 'Urgent'];
const REVIEW_TYPES = ['Monthly', 'Quarterly', 'Yearly'];
const REVIEW_STATUSES = ['Draft', 'Done'];

const ENTITIES = {
  accounts: { tab: 'Accounts', id: 'AccountID', prefix: 'ACC-', view: 'money.view', edit: 'money.edit', title: r => r.Name,
    fields: { Name: ['text', { req: 1, max: 80 }], Bank: ['enum', { opts: BANKS, def: 'Other' }], Type: ['enum', { opts: ACCOUNT_KINDS, def: 'Cheque / current' }],
      Last4: ['last4'], OpeningBalance: ['amount'], OpeningDate: ['date'], CreditLimit: ['money'], InterestRate: ['rate'], Instalment: ['money'],
      AmountsAs: ['enum', { opts: AMOUNTS_AS, def: 'Money out is negative' }], Format: ['enum', { opts: IMPORT_FORMATS, def: 'Auto-detect' }], FolderName: ['text', { max: 80 }],
      IncludeInNetWorth: ['enum', { opts: YESNO, def: 'yes' }], Color: ['color'], Status: ['enum', { opts: ACC_STATUSES, def: 'Active' }], Notes: ['long', { max: 1000 }] } },
  transactions: { tab: 'Transactions', id: 'TxID', prefix: 'TX-', view: 'money.view', edit: 'money.edit', title: r => String(r.Description).replace(/^'/, '').slice(0, 60),
    fields: { AccountID: ['ref', { to: 'accounts', req: 1 }], Date: ['date', { req: 1 }], Description: ['text', { req: 1, max: 300 }], Amount: ['amount', { req: 1 }],
      CategoryID: ['ref', { to: 'categories' }], Merchant: ['text', { max: 80 }], Note: ['long', { max: 500 }], Tags: ['text', { max: 120 }], Reviewed: ['enum', { opts: YESNO, def: 'no' }] } },
  categories: { tab: 'Categories', id: 'CategoryID', prefix: 'CAT-', view: 'money.view', edit: 'money.edit', title: r => r.Name,
    fields: { Name: ['text', { req: 1, max: 60 }], Group: ['enum', { opts: GROUPS, def: 'Other' }], Kind: ['enum', { opts: KINDS, def: 'Expense' }], Budget: ['money'],
      Need: ['enum', { opts: NEEDS, def: 'Need' }], Flag: ['enum', { opts: CAT_FLAGS }], Color: ['color'], Order: ['num'], Status: ['enum', { opts: ACTIVE, def: 'Active' }], Notes: ['long', { max: 500 }] } },
  rules: { tab: 'Rules', id: 'RuleID', prefix: 'RULE-', view: 'money.view', edit: 'money.edit', title: r => '"' + String(r.Keyword).replace(/^'/, '') + '"',
    fields: { Keyword: ['text', { req: 1, max: 80 }], Match: ['enum', { opts: MATCHES, def: 'Contains' }], CategoryID: ['ref', { to: 'categories', req: 1 }], AccountID: ['ref', { to: 'accounts' }],
      Direction: ['enum', { opts: DIRECTIONS, def: 'Any' }], Priority: ['num'], Status: ['enum', { opts: RULE_STATUSES, def: 'Active' }], Notes: ['long', { max: 300 }] } },
  expenses: { tab: 'Expenses', id: 'ExpenseID', prefix: 'EXP-', view: 'money.view', edit: 'money.edit', title: r => plain_(r.Name),
    fields: { Name: ['text', { req: 1, max: 80 }], CategoryID: ['ref', { to: 'categories', req: 1 }], Amount: ['money', { req: 1 }], Repeat: ['enum', { opts: EXPENSE_REPEATS, def: 'Every month' }],
      Month: ['month'], Day: ['num'], AccountID: ['ref', { to: 'accounts' }], Match: ['text', { max: 60 }], Status: ['enum', { opts: ACTIVE, def: 'Active' }], Notes: ['long', { max: 300 }] } },
  budgets: { tab: 'Budgets', id: 'BudgetID', prefix: 'BUD-', view: 'money.view', edit: 'money.edit', title: r => r.Month + ' budget',
    fields: { Month: ['month', { req: 1 }], CategoryID: ['ref', { to: 'categories', req: 1 }], Amount: ['money', { req: 1 }], Notes: ['long', { max: 300 }] } },
  imports: { tab: 'Imports', id: 'ImportID', prefix: 'IMP-', view: 'money.view', edit: '__never', title: r => String(r.FileName).replace(/^'/, ''), fields: {} },
  reconciliations: { tab: 'Reconciliations', id: 'RecID', prefix: 'REC-', view: 'money.view', edit: 'money.reconcile', title: r => r.Month + ' reconciliation',
    fields: { Notes: ['long', { max: 1000 }] } },
  balances: { tab: 'Balances', id: 'BalanceID', prefix: 'BAL-', view: 'money.view', edit: 'money.edit', title: r => 'Balance ' + ymd_(r.Date),
    fields: { AccountID: ['ref', { to: 'accounts', req: 1 }], Date: ['date', { req: 1 }], Balance: ['amount', { req: 1 }], Source: ['enum', { opts: ['Manual', 'Statement'], def: 'Manual' }], Notes: ['long', { max: 300 }] } },
  goals: { tab: 'Goals', id: 'GoalID', prefix: 'G-', view: 'goals.view', edit: 'goals.edit', title: r => r.Title,
    fields: { Title: ['text', { req: 1, max: 120 }], Area: ['enum', { opts: AREAS, def: 'Personal growth' }], Horizon: ['enum', { opts: HORIZONS, def: 'This year' }], Year: ['num'],
      Quarter: ['enum', { opts: QUARTERS }], ParentID: ['ref', { to: 'goals' }], Why: ['long', { max: 1000 }], Measure: ['enum', { opts: MEASURES, def: 'Tasks completed' }],
      Target: ['amount'], Unit: ['text', { max: 30 }], StartValue: ['amount'], Current: ['amount'], AccountID: ['ref', { to: 'accounts' }], CategoryID: ['ref', { to: 'categories' }],
      Start: ['date'], Due: ['date'], Status: ['enum', { opts: GOAL_STATUSES, def: 'Not started' }], Priority: ['enum', { opts: PRIORITIES, def: 'Normal' }], Color: ['color'], Notes: ['long', { max: 2000 }] } },
  tasks: { tab: 'Tasks', id: 'TaskID', prefix: 'TSK-', view: 'goals.view', edit: 'goals.edit', title: r => r.Title,
    fields: { GoalID: ['ref', { to: 'goals' }], Title: ['text', { req: 1, max: 160 }], Due: ['date'], Repeat: ['enum', { opts: REPEATS, def: 'Never' }], Status: ['enum', { opts: TASK_STATUSES, def: 'To do' }],
      Priority: ['enum', { opts: PRIORITIES, def: 'Normal' }], Notes: ['long', { max: 1000 }] } },
  checkIns: { tab: 'CheckIns', id: 'CheckID', prefix: 'CHK-', view: 'goals.view', edit: 'goals.edit', title: r => 'Check-in ' + ymd_(r.Date),
    fields: { GoalID: ['ref', { to: 'goals', req: 1 }], Date: ['date', { req: 1 }], Value: ['amount', { req: 1 }], Note: ['long', { max: 500 }] } },
  reviews: { tab: 'Reviews', id: 'ReviewID', prefix: 'RV-', view: 'goals.view', edit: 'goals.edit', title: r => r.Type + ' review ' + r.Period,
    fields: { Type: ['enum', { opts: REVIEW_TYPES, def: 'Monthly' }], Period: ['text', { req: 1, max: 10 }], Score: ['score'], Wins: ['long', { max: 3000 }], Lessons: ['long', { max: 3000 }],
      Focus: ['long', { max: 3000 }], MoneyNotes: ['long', { max: 3000 }], Gratitude: ['long', { max: 2000 }], Status: ['enum', { opts: REVIEW_STATUSES, def: 'Draft' }] } },
};

function entity_(name) {
  const e = ENTITIES[String(name || '')];
  if (!e) throw userError_('Unknown record type.');
  return e;
}
function canView_(user, e) { return [].concat(e.view).some(p => can_(user, p)); }
function requireView_(token, e) { const u = requireUser_(token); if (!canView_(u, e)) throw userError_('You do not have access to this.', 'forbidden'); return u; }
function scopeFn_(user, e) { return e.scope ? e.scope(user) : null; }
function inScope_(user, e, row) { const f = scopeFn_(user, e); return !f || !!f(row); }

/** Next readable ID per prefix (TX-1001 …), kept in the Counters tab. */
function nextId_(prefix) {
  return withLock_(() => {
    const sh = sheet_('Counters');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === prefix);
    let n = 1001;
    if (idx > 0) { n = Number(rows[idx][1]) || 1001; sh.getRange(idx + 1, 2).setValue(n + 1); }
    else sh.appendRow([prefix, n + 1]);
    return prefix + n;
  });
}
/** Reserve a block of IDs in one write (imports add hundreds of rows). */
function nextIds_(prefix, count) {
  if (count <= 0) return [];
  return withLock_(() => {
    const sh = sheet_('Counters');
    const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && r[0] === prefix);
    let n = 1001;
    if (idx > 0) { n = Number(rows[idx][1]) || 1001; sh.getRange(idx + 1, 2).setValue(n + count); }
    else sh.appendRow([prefix, n + count]);
    const out = []; for (let i = 0; i < count; i++) out.push(prefix + (n + i));
    return out;
  });
}

function findRow_(e, id) { return readTable_(e.tab).find(r => String(r[e.id]) === String(id)) || null; }
function mustFind_(e, id) { const r = findRow_(e, String(id || '')); if (!r) throw userError_('That record no longer exists.', 'notfound'); return r; }
function mustFindScoped_(user, e, id) { const r = mustFind_(e, id); if (!inScope_(user, e, r)) throw userError_('That record no longer exists.', 'notfound'); return r; }
function num_(v) { const n = Number(String(v === undefined || v === null ? '' : v).replace(/^'/, '').replace(/[\s,R]/g, '')); return isFinite(n) ? n : 0; }
function plain_(v) { return String(v === undefined || v === null ? '' : v).replace(/^'/, ''); }
function startOfToday_() { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }

/** Validates and cleans one field value from the browser. */
function cleanField_(name, def, v, user) {
  const [type, o] = def; const opt = o || {};
  if (v === undefined || v === null) v = '';
  if (typeof v === 'string') v = v.trim();
  if (v === '' && opt.req) throw userError_(fieldLabel_(name) + ' is required.');
  if (v === '') return opt.def !== undefined && type === 'enum' ? opt.def : '';
  switch (type) {
    case 'text': case 'long': return safe_(v, opt.max || 200);
    case 'num': { const n = Number(String(v).replace(/[\s,]/g, '')); if (!isFinite(n) || n < 0) throw userError_(fieldLabel_(name) + ' must be a number.'); return n; }
    case 'money': { const n = Number(String(v).replace(/[\s,R]/g, '')); if (!isFinite(n) || n < 0) throw userError_(fieldLabel_(name) + ' must be an amount of 0 or more.'); return Math.round(n * 100) / 100; }
    case 'amount': { const n = Number(String(v).replace(/[\s,R]/g, '')); if (!isFinite(n)) throw userError_(fieldLabel_(name) + ' must be an amount.'); return Math.round(n * 100) / 100; }
    case 'rate': { const n = Number(String(v).replace(/[\s%]/g, '')); if (!isFinite(n) || n < 0 || n > 100) throw userError_(fieldLabel_(name) + ' is a yearly percentage from 0 to 100.'); return n; }
    case 'score': { const n = Math.round(Number(v)); if (!isFinite(n) || n < 1 || n > 10) throw userError_('Score is from 1 to 10.'); return n; }
    case 'last4': { const s = String(v).replace(/\D/g, ''); if (s.length !== 4) throw userError_('Only the last 4 digits of the account number are kept.'); return "'" + s; }
    case 'date': { const s = String(v).slice(0, 10); if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || isNaN(new Date(s).getTime())) throw userError_(fieldLabel_(name) + ' must be a date.'); return s; }
    case 'month': { const s = String(v).slice(0, 7); if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(s)) throw userError_('Month looks like 2027-01.'); return "'" + s; }
    case 'enum': if (opt.opts.indexOf(v) === -1) throw userError_(fieldLabel_(name) + ': choose one of the options.'); return v;
    case 'ref': {
      const t = entity_(opt.to), r = findRow_(t, String(v));
      if (!r) throw userError_(fieldLabel_(name) + ' was not found.');
      return String(v);
    }
    case 'color': { const s = String(v).toLowerCase(); if (!/^#[0-9a-f]{6}$/.test(s)) throw userError_('Choose a colour from the list.'); return s; }
  }
  return safe_(v);
}
function fieldLabel_(n) {
  return { AccountID: 'Account', CategoryID: 'Category', GoalID: 'Goal', ParentID: 'Part of goal', Last4: 'Last 4 digits', InterestRate: 'Interest rate', AmountsAs: 'Amounts on the statement' }[n]
    || String(n).replace(/ID$/, '').replace(/([a-z])([A-Z])/g, '$1 $2');
}

/** Plain object for the browser, plus derived fields. */
function view_(name, r, user) {
  const e = entity_(name), o = {};
  TABS[e.tab].forEach(h => {
    let v = r[h];
    if (v instanceof Date) v = h === 'Created' || h === 'Updated' || /At$/.test(h) ? iso_(v) : ymd_(v);
    if (typeof v === 'string' && v[0] === "'") v = v.slice(1);
    o[h] = v;
  });
  o.id = String(r[e.id]);
  if (name === 'transactions') { const c = catMap_()[r.CategoryID]; o.Category = c ? plain_(c.Name) : ''; o.Group = c ? c.Group : ''; o.Kind = c ? c.Kind : ''; o.Month = period_(r.Date); }
  if (name === 'accounts') Object.assign(o, accountState_(r));
  if (name === 'budgets') { const c = catMap_()[r.CategoryID]; o.Category = c ? plain_(c.Name) : ''; o.Group = c ? c.Group : ''; }
  if (name === 'rules') { const c = catMap_()[r.CategoryID]; o.Category = c ? plain_(c.Name) : ''; }
  if (name === 'tasks') o.Overdue = o.Status !== 'Done' && !!o.Due && day_(o.Due) < startOfToday_();
  if (name === 'goals') Object.assign(o, goalProgress_(r));
  return o;
}

/** May this person change this record (or create one when row is null)? */
function canEditRecord_(user, name, row) {
  const e = entity_(name);
  if (row && !inScope_(user, e, row)) return false;
  return can_(user, e.edit);
}

/** List. Transactions are filtered on the server (month, account, category, uncategorised, text) to keep pages light. */
function listRecords_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireView_(b.token, e);
  const f = scopeFn_(user, e);
  let rows = readTable_(e.tab).filter(r => !f || f(r));
  if (b.filter && typeof b.filter === 'object') Object.keys(b.filter).forEach(k => { if (TABS[e.tab].indexOf(k) !== -1 && b.filter[k] !== '') rows = rows.filter(r => plain_(r[k]) === String(b.filter[k])); });
  if (name === 'transactions') {
    if (b.month) rows = rows.filter(r => period_(r.Date) === String(b.month));
    if (b.from) rows = rows.filter(r => ymd_(r.Date) >= String(b.from));
    if (b.to) rows = rows.filter(r => ymd_(r.Date) <= String(b.to));
    if (b.uncategorised) rows = rows.filter(r => !r.CategoryID);
    if (b.q) { const q = String(b.q).toLowerCase(); rows = rows.filter(r => (plain_(r.Description) + ' ' + plain_(r.Note) + ' ' + plain_(r.Merchant)).toLowerCase().indexOf(q) !== -1); }
    rows = rows.slice().sort((x, y) => (ymd_(y.Date) + plain_(y.TxID).padStart(12, '0')).localeCompare(ymd_(x.Date) + plain_(x.TxID).padStart(12, '0')));
    if (!b.month && !b.from && !b.all) rows = rows.slice(0, 1500);
  } else rows = rows.slice().reverse();
  const out = rows.map(r => view_(name, r, user));
  return { rows: out, canEdit: canEditRecord_(user, name, null), names: namesMap_(user), colors: colorsMap_() };
}

/** One record with what is linked to it. */
function getRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireView_(b.token, e);
  const r = mustFindScoped_(user, e, b.id);
  const out = { record: view_(name, r, user), canEdit: canEditRecord_(user, name, r), names: namesMap_(user), colors: colorsMap_(), related: {} };
  const rel = (ent, key, val, limit) => { const t = entity_(ent); if (!canView_(user, t)) return; let list = readTable_(t.tab).filter(x => String(x[key]) === String(val)).reverse(); if (limit) list = list.slice(0, limit); out.related[ent] = list.map(x => view_(ent, x, user)); };
  if (name === 'accounts') { rel('imports', 'AccountID', r.AccountID, 24); rel('reconciliations', 'AccountID', r.AccountID, 24); rel('balances', 'AccountID', r.AccountID, 24); rel('goals', 'AccountID', r.AccountID); }
  if (name === 'categories') { rel('rules', 'CategoryID', r.CategoryID); rel('budgets', 'CategoryID', r.CategoryID, 24); rel('goals', 'CategoryID', r.CategoryID); out.history = categoryHistory_(r.CategoryID, 12); }
  if (name === 'imports') rel('transactions', 'ImportID', r.ImportID);
  if (name === 'transactions') { out.similar = similarTransactions_(r, user); }
  if (name === 'goals') { rel('tasks', 'GoalID', r.GoalID); rel('checkIns', 'GoalID', r.GoalID); rel('goals', 'ParentID', r.GoalID); }
  out.activity = readTable_('Activity').filter(a => a.Target === r[e.id]).slice(-30).reverse().map(a => ({ time: iso_(a.Time), actor: out.names[a.Actor] || a.Actor, action: a.Action, details: a.Details }));
  return out;
}

/** Create or update. Only fields defined for the table are written; system fields are set here. */
function saveRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireUser_(b.token);
  if (!canView_(user, e)) throw userError_('You do not have access to change this.', 'forbidden');
  if (name === 'imports') throw userError_('Imports are created by importing statements.');
  const d = b.data || {};
  const id = String(d.id || (e.prefix ? d[e.id] : '') || '');
  if (name === 'reconciliations' && !id) throw userError_('Start a reconciliation from the Reconcile page.');
  const existing = id ? mustFindScoped_(user, e, id) : null;
  if (!canEditRecord_(user, name, existing)) throw userError_('You do not have access to change this.', 'forbidden');
  const clean = {};
  Object.keys(e.fields).forEach(f => {
    const def = e.fields[f];
    if (!(f in d) && existing) return;
    clean[f] = cleanField_(f, def, d[f], user);
  });
  beforeSave_(name, clean, existing, user, d);
  const now = new Date();
  let recId = id;
  withLock_(() => {
    const sh = sheet_(e.tab);
    const head = TABS[e.tab];
    if (!existing) {
      recId = nextId_(e.prefix);
      const row = head.map(h => (h === e.id ? recId : h === 'Created' ? now : h === 'Updated' ? now : h === 'CreatedBy' ? user.Email : h === 'Demo' ? (d.Demo ? 'yes' : '') : (h in clean ? clean[h] : '')));
      sh.appendRow(row);
    } else {
      const rows = sh.getDataRange().getValues();
      const idx = rows.findIndex((r, i) => i > 0 && String(r[0]) === id);
      if (idx < 1) throw userError_('That record no longer exists.', 'notfound');
      const row = rows[idx];
      head.forEach((h, c) => { if (h in clean) row[c] = clean[h]; if (h === 'Updated') row[c] = now; });
      sh.getRange(idx + 1, 1, 1, row.length).setValues([row]);
    }
  });
  const changed = existing ? Object.keys(clean).filter(k => String(clean[k]) !== String(existing[k] instanceof Date ? ymd_(existing[k]) : existing[k])) : [];
  log_(user.Email, existing ? name + '_updated' : name + '_created', recId, existing ? changed.map(k => k + ': ' + plain_(clean[k]).slice(0, 60)).join('; ') : e.title(Object.assign({}, clean, { [e.id]: recId })));
  afterSave_(name, recId, clean, existing, user);
  return { id: recId, record: view_(name, findRow_(e, recId), user) };
}

/** Per-table rules applied before writing. */
function beforeSave_(name, c, existing, user, d) {
  if (name === 'transactions') {
    if (!existing) { c.Manual = c.CategoryID ? 'yes' : ''; c.Key = 'manual|' + Utilities.getUuid(); }
    if ('CategoryID' in c && (!existing || c.CategoryID !== existing.CategoryID)) { c.Manual = c.CategoryID ? 'yes' : ''; c.RuleID = ''; }
    if (existing && existing.ImportID && ['Date', 'Amount', 'AccountID'].some(k => k in c && String(c[k]) !== String(existing[k] instanceof Date ? ymd_(existing[k]) : existing[k])))
      throw userError_('Imported transactions keep the date, amount and account from the statement. Add a note, or undo the import.');
  }
  if (name === 'budgets') {
    const m = plain_(c.Month || (existing && existing.Month)), cat = c.CategoryID || (existing && existing.CategoryID);
    if (readTable_('Budgets').some(x => plain_(x.Month) === m && x.CategoryID === cat && (!existing || x.BudgetID !== existing.BudgetID))) throw userError_('There is already a budget for this category in ' + m + '. Change that one instead.');
  }
  if (name === 'expenses') {
    if ('Day' in c && c.Day !== '' && !(Number.isInteger(Number(c.Day)) && Number(c.Day) >= 1 && Number(c.Day) <= 31)) throw userError_('The day it goes off is a number from 1 to 31.');
    const rep = c.Repeat || (existing && existing.Repeat) || 'Every month';
    if (!c.Month && !(existing && plain_(existing.Month))) c.Month = period_(new Date());
    if (c.Month) c.Month = "'" + String(c.Month).replace(/^'/, '');
    if (rep === 'One month only' && !plain_(c.Month || (existing && existing.Month))) throw userError_('Choose the month for a once-off expense.');
  }
  if (name === 'goals' && c.ParentID && existing && c.ParentID === existing.GoalID) throw userError_('A goal cannot be part of itself.');
  if (name === 'goals' && !c.Year && !(existing && existing.Year) && (c.Horizon || (existing && existing.Horizon) || 'This year') !== 'Life vision') { const due = c.Due || (existing && ymd_(existing.Due)); c.Year = due ? Number(String(due).slice(0, 4)) : new Date().getFullYear(); }
  if (name === 'tasks') {
    if (existing && existing.CalEventID && ('Due' in c || 'Title' in c)) { /* the calendar copy keeps its own date; the user can re-add it */ }
    if ('Status' in c) c.Completed = c.Status === 'Done' ? (existing && existing.Completed ? existing.Completed : new Date()) : '';
  }
  if (name === 'reviews') {
    const t = c.Type || (existing && existing.Type), p = c.Period || plain_(existing && existing.Period);
    const ok = t === 'Monthly' ? /^\d{4}-(0[1-9]|1[0-2])$/.test(p) : t === 'Quarterly' ? /^\d{4}-Q[1-4]$/.test(p) : /^\d{4}$/.test(p);
    if (!ok) throw userError_(t === 'Monthly' ? 'A monthly review period looks like 2027-01.' : t === 'Quarterly' ? 'A quarterly review period looks like 2027-Q1.' : 'A yearly review period looks like 2027.');
    if ('Period' in c) c.Period = "'" + p;
    if (!existing || 'Status' in c && c.Status === 'Done' && existing.Status !== 'Done') c.Snapshot = JSON.stringify(reviewData_(t, p, user));
  }
  if (name === 'rules') { c.Keyword = String(c.Keyword || '').replace(/^'/, '') ? c.Keyword : c.Keyword; }
}

function afterSave_(name, id, c, existing, user) {
  if (name === 'tasks' && c.Status === 'Done' && (!existing || existing.Status !== 'Done')) repeatTask_(id, user);
  if (name === 'checkIns') { const g = findRow_(entity_('goals'), c.GoalID); if (g && g.Measure === 'Number I track') writeCell_(entity_('goals'), g.GoalID, 'Current', c.Value); }
  if (name === 'rules' || name === 'categories') { CAT_MAP_ = null; }
  if (name === 'accounts' && (!existing || existing.Name !== c.Name || existing.FolderName !== c.FolderName) && typeof accountFolder_ === 'function') accountFolder_(findRow_(entity_('accounts'), id) || c);
}

function deleteRecord_(b) {
  const name = String(b.entity), e = entity_(name);
  const user = requireUser_(b.token);
  if (!canView_(user, e)) throw userError_('You do not have access to delete records.', 'forbidden');
  const r = mustFindScoped_(user, e, b.id);
  if (name === 'imports') throw userError_('Use "Undo this import" to remove an import and its transactions.');
  if (name === 'transactions' && r.ImportID && !can_(user, 'data.erase')) throw userError_('Imported transactions are removed by undoing their import.');
  if (!can_(user, 'data.erase') && !(can_(user, e.edit) && ['tasks', 'checkIns', 'budgets', 'rules', 'balances', 'transactions'].indexOf(name) !== -1)) throw userError_('You do not have access to delete records.', 'forbidden');
  if (name === 'categories' && readTable_('Transactions').some(t => t.CategoryID === r.CategoryID)) throw userError_('Transactions use this category. Hide it instead (Status: Hidden), or move the transactions first.');
  if (name === 'accounts' && readTable_('Transactions').some(t => t.AccountID === r.AccountID)) throw userError_('This account has transactions. Close it instead (Status: Closed).');
  if (name === 'goals' && readTable_('Goals').some(g => g.ParentID === r.GoalID)) throw userError_('Other goals are part of this goal. Move them first, or mark this one Dropped.');
  withLock_(() => deleteRowsWhere_(sheet_(e.tab), row => String(row[0]) === String(r[e.id])));
  if (name === 'goals') withLock_(() => { deleteRowsWhere_(sheet_('Tasks'), row => row[TABS.Tasks.indexOf('GoalID')] === r.GoalID); deleteRowsWhere_(sheet_('CheckIns'), row => row[TABS.CheckIns.indexOf('GoalID')] === r.GoalID); });
  log_(user.Email, name + '_deleted', r[e.id], e.title(r));
  return { deleted: true };
}

function writeCell_(e, id, col, value) {
  withLock_(() => {
    const sh = sheet_(e.tab); const rows = sh.getDataRange().getValues();
    const idx = rows.findIndex((r, i) => i > 0 && String(r[0]) === String(id));
    if (idx < 1) throw userError_('That record no longer exists.', 'notfound');
    sh.getRange(idx + 1, TABS[e.tab].indexOf(col) + 1).setValue(value);
    const u = TABS[e.tab].indexOf('Updated'); if (u !== -1) sh.getRange(idx + 1, u + 1).setValue(new Date());
  });
}
function writeCells_(e, id, obj) { Object.keys(obj).forEach(k => writeCell_(e, id, k, obj[k])); }

/** Many rows in one sheet write: updates[id] = { Column: value }. */
function writeMany_(e, updates) {
  const ids = Object.keys(updates); if (!ids.length) return 0;
  return withLock_(() => {
    const sh = sheet_(e.tab), rows = sh.getDataRange().getValues(), head = TABS[e.tab], up = head.indexOf('Updated'), now = new Date();
    let n = 0;
    for (let i = 1; i < rows.length; i++) {
      const u = updates[String(rows[i][0])]; if (!u) continue;
      Object.keys(u).forEach(k => { const c = head.indexOf(k); if (c !== -1) rows[i][c] = u[k]; });
      if (up !== -1) rows[i][up] = now; n++;
    }
    if (n) sh.getRange(1, 1, rows.length, head.length).setValues(rows.map(r => head.map((_, c) => r[c] === undefined ? '' : r[c])));
    return n;
  });
}

/** ID → display name. */
let NAMES_ = null;
function namesMap_(user) {
  if (NAMES_ && NAMES_.ver === TABLE_CACHE_) return NAMES_.m;
  const m = {};
  if (!user || can_(user, 'money.view')) {
    readTable_('Accounts').forEach(r => { m[r.AccountID] = plain_(r.Name); });
    readTable_('Categories').forEach(r => { m[r.CategoryID] = plain_(r.Name); });
  }
  if (!user || can_(user, 'goals.view')) readTable_('Goals').forEach(r => { m[r.GoalID] = plain_(r.Title); });
  readTable_('Users').forEach(u => { m[u.Email] = u.Name || u.Email; });
  NAMES_ = { m, ver: TABLE_CACHE_ };
  return m;
}
/** Colour per account, category and goal (tasks take their goal's colour). */
let COLORS_ = null;
function colorsMap_() {
  if (COLORS_ && COLORS_.ver === TABLE_CACHE_) return COLORS_.m;
  const m = {};
  readTable_('Accounts').forEach(r => { if (r.Color) m[r.AccountID] = r.Color; });
  readTable_('Categories').forEach(r => { if (r.Color) m[r.CategoryID] = r.Color; });
  readTable_('Goals').forEach(r => { if (r.Color) m[r.GoalID] = r.Color; else if (AREA_COLORS[r.Area]) m[r.GoalID] = AREA_COLORS[r.Area]; });
  COLORS_ = { m, ver: TABLE_CACHE_ };
  return m;
}
const AREA_COLORS = { 'Finance': '#047857', 'Career': '#2563eb', 'Learning': '#7c3aed', 'Business (M-Tech)': '#0891b2', 'Health & fitness': '#dc2626', 'Faith & spirit': '#d97706',
  'Family & relationships': '#db2777', 'Personal growth': '#65a30d', 'Home & lifestyle': '#ea580c', 'Giving & community': '#0d9488' };

/** Categories by ID (cached per request). */
let CAT_MAP_ = null;
function catMap_() {
  if (CAT_MAP_ && CAT_MAP_.ver === TABLE_CACHE_) return CAT_MAP_.m;
  const m = {}; readTable_('Categories').forEach(c => { m[c.CategoryID] = c; });
  CAT_MAP_ = { m, ver: TABLE_CACHE_ };
  return m;
}

/* =====================================================================
 * Settings
 * ===================================================================== */
const SETTING_KEYS = { owner_name: 'Your name (shown on the dashboard)', currency: 'Currency symbol', month_start_day: 'My month starts on day (1 = calendar months; your payday, e.g. 20, to run each month from payday to payday)', statement_day: 'Statement day (day of the month you sit down with your statements)',
savings_target_pct: 'Savings target (% of income)',
  emergency_months: 'Emergency fund target (months of expenses)', review_reminder: 'Email me a reminder on statement day (yes / no)',
  calendar_reminder: 'Put my money date in Google Calendar, so my phone reminds me (yes / no)', show_google_calendar: 'Show my Google Calendar events in Life Ledger (yes / no)', reminder_time: 'Reminder time on the money date (e.g. 18:00)',
  statements_folder: 'Statements folder name in Google Drive', year_theme: 'Theme or word for the year' };
const SETTING_DEFAULTS = { currency: 'R', month_start_day: '1', statement_day: '1', savings_target_pct: '20', emergency_months: '3', review_reminder: 'yes',
  statements_folder: 'Life Ledger Statements', year_theme: '', calendar_reminder: 'yes', reminder_time: '18:00', show_google_calendar: 'yes' };

let SETTINGS_CACHE_ = null;
function setting_(k) {
  if (!SETTINGS_CACHE_) { SETTINGS_CACHE_ = {}; readTable_('Settings').forEach(r => { SETTINGS_CACHE_[r.Key] = String(r.Value).replace(/^'/, ''); }); }
  return SETTINGS_CACHE_[k] !== undefined && SETTINGS_CACHE_[k] !== '' ? SETTINGS_CACHE_[k] : (SETTING_DEFAULTS[k] || '');
}
function getSettings_(b) {
  const user = requireUser_(b.token);
  const values = {};
  Object.keys(SETTING_KEYS).forEach(k => { values[k] = setting_(k); });
  return { labels: SETTING_KEYS, values, canEdit: can_(user, 'settings.manage'), version: APP.version, lists: lists_(user) };
}
/** Writes one setting directly (setup and the demo; no session). */
function saveSettingRaw_(k, v) {
  withLock_(() => { const sh = sheet_('Settings'); const rows = sh.getDataRange().getValues(); const idx = rows.findIndex((r, i) => i > 0 && r[0] === k);
    if (idx > 0) sh.getRange(idx + 1, 2, 1, 3).setValues([[safe_(v, 300), new Date(), 'system']]); else sh.appendRow([k, safe_(v, 300), new Date(), 'system']); });
  SETTINGS_CACHE_ = null;
}
function saveSettings_(b) {
  const user = requirePerm_(b.token, 'settings.manage');
  const v = b.values || {};
  const numeric = { month_start_day: [1, 28], statement_day: [1, 28], savings_target_pct: [0, 90], emergency_months: [0, 24] };
  withLock_(() => {
    const sh = sheet_('Settings'); const rows = sh.getDataRange().getValues();
    Object.keys(SETTING_KEYS).forEach(k => {
      if (!(k in v)) return;
      const val = safe_(v[k], 300);
      if (numeric[k] && val !== '' && !(Number(val) >= numeric[k][0] && Number(val) <= numeric[k][1])) throw userError_(SETTING_KEYS[k] + ' must be a number from ' + numeric[k][0] + ' to ' + numeric[k][1] + '.');
      if ((k === 'review_reminder' || k === 'calendar_reminder' || k === 'show_google_calendar') && val && YESNO.indexOf(String(val).toLowerCase()) === -1) throw userError_('Reminders: yes or no.');
      if (k === 'reminder_time' && val && !/^([01]?\d|2[0-3]):[0-5]\d$/.test(val)) throw userError_('Reminder time looks like 18:00.');
      const idx = rows.findIndex((r, i) => i > 0 && r[0] === k);
      if (idx > 0) sh.getRange(idx + 1, 2, 1, 3).setValues([[val, new Date(), user.Email]]); else sh.appendRow([k, val, new Date(), user.Email]);
    });
  });
  SETTINGS_CACHE_ = null;
  let calendar = '';
  if (['statement_day', 'calendar_reminder', 'reminder_time'].some(k => k in v)) calendar = syncCalendar_();
  log_(user.Email, 'settings_saved', 'Settings', Object.keys(v).filter(k => k in SETTING_KEYS).join(', '));
  return { saved: true, calendar };
}
function lists_(user) {
  const money = !user || can_(user, 'money.view'), life = !user || can_(user, 'goals.view');
  return { banks: BANKS, accountKinds: ACCOUNT_KINDS, debtKinds: DEBT_KINDS, importFormats: IMPORT_FORMATS, amountsAs: AMOUNTS_AS, groups: GROUPS, kinds: KINDS, needs: NEEDS, catFlags: CAT_FLAGS,
    matches: MATCHES, directions: DIRECTIONS, active: ACTIVE, ruleStatuses: RULE_STATUSES, accStatuses: ACC_STATUSES, yesno: YESNO, recStatuses: REC_STATUSES, areas: AREAS, areaColors: AREA_COLORS,
    horizons: HORIZONS, measures: MEASURES, goalStatuses: GOAL_STATUSES, quarters: QUARTERS, taskStatuses: TASK_STATUSES, repeats: REPEATS, priorities: PRIORITIES, reviewTypes: REVIEW_TYPES, reviewStatuses: REVIEW_STATUSES,
    accounts: money ? readTable_('Accounts').filter(a => a.Status !== 'Closed').map(a => ({ id: a.AccountID, name: plain_(a.Name), type: a.Type, bank: plain_(a.Bank), color: a.Color || '' })) : [],
    categories: money ? readTable_('Categories').filter(c => c.Status !== 'Hidden').sort((x, y) => (num_(x.Order) - num_(y.Order)) || plain_(x.Name).localeCompare(plain_(y.Name)))
      .map(c => ({ id: c.CategoryID, name: plain_(c.Name), group: c.Group, kind: c.Kind, color: c.Color || '' })) : [],
    goals: life ? readTable_('Goals').filter(g => g.Status !== 'Dropped').map(g => ({ id: g.GoalID, name: plain_(g.Title), area: g.Area, horizon: g.Horizon })) : [] };
}

/* =====================================================================
 * Periods and search
 * ===================================================================== */
/** Calendar month of a date: 2027-01. */
function calPeriod_(d) { const t = d instanceof Date ? d : new Date(String(d).slice(0, 10) + 'T00:00:00'); return isNaN(t.getTime()) ? '' : t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2); }
/** The day each money month starts (1 = calendar months; 20 = payday to payday). */
function startDay_() { let n = 1; try { n = Number(setting_('month_start_day')) || 1; } catch (e) { n = 1; } return Math.min(28, Math.max(1, Math.round(n))); }
/** Money month of a date. With a pay month starting on the 20th, 20 Dec to 19 Jan is "2027-01" (named after the month it ends in). */
function period_(d) {
  const t = d instanceof Date ? d : new Date(String(d).slice(0, 10) + 'T00:00:00'); if (isNaN(t.getTime())) return '';
  const s = startDay_(); return s > 1 && t.getDate() >= s ? calPeriod_(new Date(t.getFullYear(), t.getMonth() + 1, 1)) : calPeriod_(t);
}
function monthKeys_(n, end) { const out = [], d = end ? new Date(end + '-01T00:00:00') : new Date(period_(new Date()) + '-01T00:00:00'); d.setDate(1); for (let i = n - 1; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); out.push(calPeriod_(x)); } return out; }
/** First and last day of a money month, and the date for "day N" in it. */
function monthStart_(k) { const [y, m] = String(k).split('-').map(Number), s = startDay_(); return s > 1 ? ymd_(new Date(y, m - 2, s)) : k + '-01'; }
function cycleDate_(k, day) {
  const [y, m] = String(k).split('-').map(Number), s = startDay_(), prev = s > 1 && day >= s;
  const yy = y, mm = prev ? m - 2 : m - 1, dim = new Date(yy, mm + 1, 0).getDate();
  return ymd_(new Date(yy, mm, Math.min(day, dim)));
}
function monthRange_(k) { const s = startDay_(); if (s === 1) return ''; const a = new Date(monthStart_(k) + 'T00:00:00'), b = new Date(monthEnd_(k) + 'T00:00:00'), M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']; return a.getDate() + ' ' + M[a.getMonth()] + ' to ' + b.getDate() + ' ' + M[b.getMonth()]; }
function monthLabel_(k) { const [y, m] = String(k).split('-').map(Number); return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1] + ' ' + y; }
function monthShift_(k, n) { const [y, m] = String(k).split('-').map(Number); return calPeriod_(new Date(y, m - 1 + n, 1)); }
function monthEnd_(k) { const [y, m] = String(k).split('-').map(Number), s = startDay_(); return s > 1 ? ymd_(new Date(y, m - 1, s - 1)) : ymd_(new Date(y, m, 0)); }

function search_(b) {
  const user = requireUser_(b.token);
  const q = String(b.q || '').trim().toLowerCase();
  if (q.length < 2) return { results: [] };
  const out = [];
  const add = (name, label, text) => {
    const e = entity_(name); if (!canView_(user, e)) return;
    readTable_(e.tab).forEach(r => { if (out.length >= 30) return; const t = text(r); if (String(t).toLowerCase().indexOf(q) !== -1) out.push({ entity: name, id: String(r[e.id]), label, title: plain_(e.title(r)) }); });
  };
  add('goals', 'Goal', r => r.GoalID + ' ' + r.Title + ' ' + r.Area);
  add('tasks', 'Task', r => r.TaskID + ' ' + r.Title);
  add('accounts', 'Account', r => r.AccountID + ' ' + r.Name + ' ' + r.Bank);
  add('categories', 'Category', r => r.CategoryID + ' ' + r.Name + ' ' + r.Group);
  add('rules', 'Rule', r => r.RuleID + ' ' + r.Keyword);
  add('transactions', 'Transaction', r => r.TxID + ' ' + r.Description + ' ' + r.Note + ' ' + r.Merchant);
  return { results: out };
}

Object.assign(ACTIONS, {
  counts: b => { const u = requireUser_(b.token); return { map: can_(u, 'money.view') ? readTable_('Transactions').filter(t => !t.CategoryID).length : 0 }; },
  list: listRecords_,
  get: getRecord_,
  save: saveRecord_,
  remove: deleteRecord_,
  search: search_,
  settings: getSettings_,
  saveSettings: saveSettings_,
});

/* ======================= Statements.gs ======================= */
/**
 * Life Ledger: reading bank statements.
 *
 * Handles the CSV exports of the South African banks (ABSA, Standard Bank, FNB, Capitec, TymeBank, Nedbank, Discovery)
 * and OFX / QFX files from any bank. The parser finds the columns itself, so a bank changing its layout rarely breaks
 * an import:
 *   - delimiter: comma, semicolon, tab or pipe
 *   - header row: found by its words (date, description, amount, debit, credit, balance); files with no header use
 *     the shape Date, Description, Amount, Balance (the layout of the old Excel reconciler)
 *   - dates: 20260131, 2026-01-31, 2026/01/31, 31/01/2026, 31-01-2026, 31 Jan 2026, 31 Jan 26, Jan 31, 2026
 *   - amounts: -1234.56, 1 234,56, R1,234.56, (123.45), 123.45-, 123.45 Cr / Dr, separate Debit and Credit columns
 * PDF statements are not read (most banks offer CSV or OFX downloads next to the PDF).
 */

const MONTHS3 = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };

/** Parses a statement file. Returns { format, rows: [{ date, desc, amount, balance }], opening, closing, warnings }. */
function parseStatement_(text, fileName, account) {
  text = String(text || '').replace(/^﻿/, '');
  if (!text.trim()) throw userError_('The file is empty.');
  const isOfx = /\.(ofx|qfx)$/i.test(fileName || '') || /<OFX>|OFXHEADER/i.test(text.slice(0, 2000));
  const out = isOfx ? parseOfx_(text) : parseCsv_(text);
  if (account && account.AmountsAs === 'Money out is positive') out.rows.forEach(r => { r.amount = -r.amount; });
  out.rows = out.rows.filter(r => r.date && r.desc !== undefined && isFinite(r.amount) && r.amount !== 0);
  if (!out.rows.length) throw userError_('No transactions were found in ' + (fileName || 'the file') + '. Check that it is a CSV or OFX statement download.');
  out.rows.sort((a, b) => a.date.localeCompare(b.date) || a.i - b.i);
  const first = out.rows[0], last = out.rows[out.rows.length - 1];
  if (out.opening === undefined && first.balance !== '') out.opening = round2_(first.balance - first.amount);
  if (out.closing === undefined && last.balance !== '') out.closing = last.balance;
  out.from = first.date; out.to = last.date;
  return out;
}
function round2_(n) { return Math.round(n * 100) / 100; }

/* ---------------- CSV ---------------- */
function splitCsvLine_(line, d) {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) { if (c === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true;
    else if (c === d) { out.push(cur.trim()); cur = ''; }
    else cur += c;
  }
  out.push(cur.trim());
  return out;
}
function detectDelimiter_(lines) {
  const cands = [',', ';', '\t', '|'];
  let best = ',', score = -1;
  cands.forEach(d => {
    const counts = lines.slice(0, 30).map(l => splitCsvLine_(l, d).length).filter(n => n > 1);
    if (!counts.length) return;
    const mode = counts.sort((a, b) => counts.filter(x => x === b).length - counts.filter(x => x === a).length)[0];
    const s = counts.filter(n => n === mode).length * Math.min(mode, 8);
    if (s > score) { score = s; best = d; }
  });
  return best;
}

/** 'YYYY-MM-DD' or '' */
function parseDate_(s) {
  s = String(s || '').trim().replace(/^'/, '');
  if (!s) return '';
  let m;
  const ok = (y, mo, d) => { y = Number(y); mo = Number(mo); d = Number(d); if (y < 100) y += 2000; if (!(mo >= 1 && mo <= 12 && d >= 1 && d <= 31 && y > 1990 && y < 2100)) return ''; return y + '-' + ('0' + mo).slice(-2) + '-' + ('0' + d).slice(-2); };
  if ((m = s.match(/^(\d{4})(\d{2})(\d{2})(\d{6})?(\.\d+)?(\[.*\])?$/))) return ok(m[1], m[2], m[3]);
  if ((m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/))) return ok(m[1], m[2], m[3]);
  if ((m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/))) return ok(m[3], m[2], m[1]); // South African order: day first
  if ((m = s.match(/^(\d{1,2})[\s-]+([A-Za-z]{3,9})[\s-,]+(\d{2,4})/))) { const mo = MONTHS3[m[2].slice(0, 3).toLowerCase()]; return mo ? ok(m[3], mo, m[1]) : ''; }
  if ((m = s.match(/^([A-Za-z]{3,9})\s+(\d{1,2}),?\s+(\d{4})/))) { const mo = MONTHS3[m[1].slice(0, 3).toLowerCase()]; return mo ? ok(m[3], mo, m[2]) : ''; }
  return '';
}

/** Number or NaN. Understands spaces as thousands, comma decimals, R prefix, brackets, trailing minus and Cr/Dr. */
function parseAmount_(s) {
  let t = String(s === undefined || s === null ? '' : s).trim().replace(/^'/, '');
  if (!t) return NaN;
  let sign = 1;
  if (/\bDR\b\.?$/i.test(t)) { sign = -1; t = t.replace(/\s*DR\.?$/i, ''); }
  else if (/\bCR\b\.?$/i.test(t)) { t = t.replace(/\s*CR\.?$/i, ''); }
  if (/^\(.*\)$/.test(t)) { sign = -sign; t = t.slice(1, -1); }
  if (/-$/.test(t)) { sign = -sign; t = t.slice(0, -1); }
  t = t.replace(/^R\s*/i, '').replace(/^ZAR\s*/i, '').replace(/[\s ']/g, '');
  if (/^-/.test(t)) { sign = -sign; t = t.slice(1); }
  if (/^\+/.test(t)) t = t.slice(1);
  t = t.replace(/^R/i, '');
  if (/^\d{1,3}(\.\d{3})+,\d{1,2}$/.test(t)) t = t.replace(/\./g, '').replace(',', '.');      // 1.234,56
  else if (/^\d+,\d{1,2}$/.test(t)) t = t.replace(',', '.');                                     // 1234,56
  else t = t.replace(/,/g, '');                                                                  // 1,234.56
  if (!/^\d*\.?\d+$/.test(t)) return NaN;
  return round2_(sign * Number(t));
}

const COL_WORDS = {
  date: /^(transaction |trans\.? |posting |posted |value |txn )?date$|^date ?(posted|of transaction)?$|^datum$/i,
  desc: /description|narrative|details|transaction$|^reference$|payee|merchant|particulars|^memo$/i,
  amount: /^(transaction )?amount( ?\(?zar\)?| ?\(?r\)?)?$|^amt$|^value$/i,
  debit: /debit|money out|withdrawal|paid out/i,
  credit: /credit|money in|deposit|paid in/i,
  balance: /balance|^bal$/i,
};
function findHeader_(rows) {
  for (let i = 0; i < Math.min(rows.length, 40); i++) {
    const r = rows[i].map(c => String(c).toLowerCase().trim());
    const has = k => r.findIndex(c => c && COL_WORDS[k].test(c));
    const date = has('date');
    if (date === -1) continue;
    const amount = has('amount'), debit = r.findIndex(c => c && COL_WORDS.debit.test(c) && !/card/.test(c)), credit = r.findIndex(c => c && COL_WORDS.credit.test(c) && !/card/.test(c));
    if (amount === -1 && (debit === -1 || credit === -1)) continue;
    let desc = r.findIndex((c, j) => j !== date && c && COL_WORDS.desc.test(c));
    const desc2 = r.findIndex((c, j) => j !== desc && j !== date && /reference|description 2|details 2/.test(c));
    return { row: i, date, amount, debit: amount === -1 ? debit : -1, credit: amount === -1 ? credit : -1, desc, desc2, balance: has('balance') };
  }
  return null;
}
/** No header: guess the columns from the data (first date column, the longest text column, the last two numbers). */
function guessColumns_(rows) {
  const sample = rows.filter(r => r.length >= 3).slice(0, 40);
  if (!sample.length) return null;
  const n = Math.max.apply(null, sample.map(r => r.length));
  const score = (j, fn) => sample.filter(r => fn(r[j])).length;
  let date = -1;
  for (let j = 0; j < n; j++) if (score(j, v => parseDate_(v)) >= sample.length * 0.6) { date = j; break; }
  if (date === -1) return null;
  const nums = [];
  for (let j = 0; j < n; j++) if (j !== date && score(j, v => isFinite(parseAmount_(v))) >= sample.length * 0.6) nums.push(j);
  if (!nums.length) return null;
  let desc = -1, best = -1;
  for (let j = 0; j < n; j++) { if (j === date || nums.indexOf(j) !== -1) continue; const len = sample.reduce((s, r) => s + String(r[j] || '').length, 0); if (len > best) { best = len; desc = j; } }
  const amount = nums.length >= 2 ? nums[nums.length - 2] : nums[0];
  const balance = nums.length >= 2 ? nums[nums.length - 1] : -1;
  return { row: -1, date, amount, debit: -1, credit: -1, desc, desc2: -1, balance };
}
function parseCsv_(text) {
  const lines = text.split(/\r\n|\n|\r/).filter(l => l.trim());
  const d = detectDelimiter_(lines);
  const rows = lines.map(l => splitCsvLine_(l, d));
  const h = findHeader_(rows) || guessColumns_(rows);
  if (!h) throw userError_('Could not find the date and amount columns. Download the statement as CSV (or OFX) from your bank and try again.');
  const out = { format: (h.row === -1 ? 'CSV without headings' : 'CSV') + (d === ';' ? ' (semicolon)' : d === '\t' ? ' (tab)' : ''), rows: [], warnings: [] };
  let skipped = 0;
  rows.slice(h.row + 1).forEach((r, i) => {
    const date = parseDate_(r[h.date]);
    if (!date) { if (r.join('').trim()) skipped++; return; }
    let amount;
    if (h.amount !== -1) amount = parseAmount_(r[h.amount]);
    else { const dr = parseAmount_(r[h.debit]), cr = parseAmount_(r[h.credit]); amount = (isFinite(cr) ? Math.abs(cr) : 0) - (isFinite(dr) ? Math.abs(dr) : 0); }
    if (!isFinite(amount)) { skipped++; return; }
    let desc = String(h.desc !== -1 ? r[h.desc] || '' : '').trim();
    if (h.desc2 !== -1 && r[h.desc2] && String(r[h.desc2]).trim() !== desc) desc = (desc + ' ' + String(r[h.desc2]).trim()).trim();
    const bal = h.balance !== -1 ? parseAmount_(r[h.balance]) : NaN;
    out.rows.push({ i, date, desc: desc.replace(/\s+/g, ' ').slice(0, 300) || '(no description)', amount, balance: isFinite(bal) ? bal : '' });
  });
  if (skipped) out.warnings.push(skipped + ' line' + (skipped === 1 ? ' was' : 's were') + ' not transactions and were left out (titles, totals or blank amounts).');
  return out;
}

/* ---------------- OFX / QFX ---------------- */
function parseOfx_(text) {
  const tag = (block, t) => { const m = block.match(new RegExp('<' + t + '>([^<\\r\\n]*)', 'i')); return m ? m[1].trim() : ''; };
  const out = { format: 'OFX', rows: [], warnings: [] };
  const blocks = text.split(/<STMTTRN>/i).slice(1);
  blocks.forEach((b, i) => {
    b = b.split(/<\/STMTTRN>/i)[0];
    const date = parseDate_(tag(b, 'DTPOSTED'));
    const amount = parseAmount_(tag(b, 'TRNAMT'));
    const name = tag(b, 'NAME'), memo = tag(b, 'MEMO');
    const desc = (name && memo && memo !== name ? name + ' ' + memo : name || memo || '(no description)').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
    out.rows.push({ i, date, desc: desc.slice(0, 300), amount, balance: '', fitid: tag(b, 'FITID') });
  });
  const lb = text.match(/<LEDGERBAL>[\s\S]*?<BALAMT>([^<\r\n]+)/i);
  if (lb && isFinite(parseAmount_(lb[1]))) out.closing = parseAmount_(lb[1]);
  if (out.closing !== undefined && out.rows.length) {
    // running balances backwards from the closing balance
    const sorted = out.rows.slice().sort((a, b) => a.date.localeCompare(b.date) || a.i - b.i);
    let bal = out.closing;
    for (let k = sorted.length - 1; k >= 0; k--) { sorted[k].balance = round2_(bal); bal = round2_(bal - sorted[k].amount); }
    out.opening = bal;
  }
  return out;
}

/** Cleaned text used to group the same shop or payee: "POS PURCHASE 1234 SHOPRITE BRAAMFONTEIN 12/01" → "SHOPRITE BRAAMFONTEIN". */
function merchantKey_(desc) {
  let s = plain_(desc).toUpperCase();
  s = s.replace(/\b(POS|CARD|PURCHASE|PURCH|DEBIT ORDER|DEBIT|CREDIT|PAYMENT|PMT|IMMEDIATE|IMDTE|DIGITAL|INETBNK|INTERNET|BANKING|TRF|TRANSFER|NOTIFIC\w*|SETTLEMENT|ACB|DEBICHECK|SYSTEM|ACCT|ACC|TO|FROM|REF|ZA|ZAF|RSA)\b/g, ' ');
  s = s.replace(/\*+/g, ' ').replace(/\d{2}[/.-]\d{2}([/.-]\d{2,4})?/g, ' ').replace(/\b\d+\b/g, ' ').replace(/[^A-Z&' ]/g, ' ').replace(/\s+/g, ' ').trim();
  return s.split(' ').filter(w => w.length > 1).slice(0, 3).join(' ') || plain_(desc).toUpperCase().slice(0, 20);
}

/* ======================= Money.gs ======================= */
/**
 * Life Ledger: money. Importing statements, categorising, budgets, the month report, reconciling, insights,
 * forecast, debt payoff and net worth.
 *
 * Sign convention: every transaction Amount is signed from your point of view: money in is positive, money out is
 * negative. On a credit card, a purchase is negative and a payment to the card is positive; the account balance of a
 * card or loan is negative while you owe on it.
 *
 * Category kinds decide how money counts in the month:
 *   Income            counts as income
 *   Expense           counts as spending
 *   Savings           money put away (stokvel, Satrix, savings account)
 *   Debt repayment    loan and card instalments paid from your cheque account
 *   Transfer          moves between your own accounts (a card payment, moving to savings you track) and never counts,
 *                     so nothing is counted twice
 *   Ignore            left out of every total
 * This fixes the old workbook, which counted credit card payments and the card purchases both as spending.
 */

/* =====================================================================
 * Categorising
 * ===================================================================== */
let RULES_ = null;
function activeRules_() {
  if (RULES_ && RULES_.ver === TABLE_CACHE_) return RULES_.list;
  const cats = catMap_();
  const list = readTable_('Rules').filter(r => r.Status !== 'Off' && plain_(r.Keyword) && cats[r.CategoryID])
    .map(r => ({ id: r.RuleID, kw: plain_(r.Keyword).toUpperCase().trim(), match: r.Match || 'Contains', cat: r.CategoryID, acc: r.AccountID || '', dir: r.Direction || 'Any', pri: num_(r.Priority) }))
    .sort((a, b) => (b.pri - a.pri) || (b.kw.length - a.kw.length));
  RULES_ = { list, ver: TABLE_CACHE_ };
  return list;
}
function ruleMatches_(rule, descU, amount, accountId) {
  if (rule.acc && rule.acc !== accountId) return false;
  if (rule.dir === 'Money in' && amount < 0) return false;
  if (rule.dir === 'Money out' && amount > 0) return false;
  const kw = rule.kw;
  switch (rule.match) {
    case 'Exact': return descU.trim() === kw;
    case 'Starts with': return descU.indexOf(kw) === 0;
    case 'Whole word': return new RegExp('(^|[^A-Z0-9])' + kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^A-Z0-9])').test(descU);
    default: return descU.indexOf(kw) !== -1;
  }
}
/** First matching rule (highest priority, then the longest keyword). */
function categorise_(desc, amount, accountId) {
  const d = plain_(desc).toUpperCase();
  const rule = activeRules_().find(r => ruleMatches_(r, d, amount, accountId));
  return rule ? { CategoryID: rule.cat, RuleID: rule.id } : { CategoryID: '', RuleID: '' };
}
/** Short label shown next to a transaction (replaces the workbook's FLAG column). */
function flagFor_(t, cat, account) {
  const d = plain_(t.Description).toUpperCase();
  if (/DECLIN/.test(d)) return 'Declined';
  if (!cat) return 'Review';
  if (cat.Kind === 'Transfer') return account && DEBT_KINDS.indexOf(account.Type) !== -1 && num_(t.Amount) > 0 ? 'Card payment' : 'Transfer';
  if (cat.Kind === 'Income') return 'Income';
  if (cat.Flag) return cat.Flag;
  if (cat.Group === 'Bank charges') return 'Fee';
  return '';
}

/** Creates or reuses rules; returns the rule ID. */
function addRule_(keyword, categoryId, user, opts) {
  const kw = String(keyword || '').trim().toUpperCase();
  if (kw.length < 3) throw userError_('A rule needs at least 3 letters to look for.');
  const existing = readTable_('Rules').find(r => plain_(r.Keyword).toUpperCase() === kw && (r.AccountID || '') === ((opts && opts.accountId) || ''));
  const e = entity_('rules');
  if (existing) { writeCells_(e, existing.RuleID, { CategoryID: categoryId, Status: 'Active' }); return existing.RuleID; }
  const id = nextId_(e.prefix);
  withLock_(() => sheet_('Rules').appendRow(TABS.Rules.map(h => nz_(({ RuleID: id, Created: new Date(), Keyword: safe_(kw, 80), Match: (opts && opts.match) || 'Contains', CategoryID: categoryId,
    AccountID: (opts && opts.accountId) || '', Direction: (opts && opts.direction) || 'Any', Priority: 0, Hits: 0, Status: 'Active', Updated: new Date(), Demo: (opts && opts.demo) ? 'yes' : '' })[h]))));
  log_(user ? user.Email : 'system', 'rule_created', id, kw + ' → ' + plain_((catMap_()[categoryId] || {}).Name));
  return id;
}

/** Set a transaction's category; optionally always (adds a rule) and for the same payee everywhere. */
function setCategory_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  const e = entity_('transactions');
  const tx = mustFind_(e, b.id);
  const cat = b.categoryId ? catMap_()[b.categoryId] : null;
  if (b.categoryId && !cat) throw userError_('That category no longer exists.');
  assertOpen_(tx.AccountID, period_(tx.Date));
  const ups = {};
  const acc = findRow_(entity_('accounts'), tx.AccountID);
  ups[tx.TxID] = { CategoryID: b.categoryId || '', Manual: b.categoryId ? 'yes' : '', RuleID: '', Flag: flagFor_(tx, cat, acc), Reviewed: 'yes' };
  let ruleId = '', similar = 0;
  if (b.always && b.categoryId) {
    ruleId = addRule_(b.keyword || merchantKey_(tx.Description), b.categoryId, user, { accountId: b.ruleAccountOnly ? tx.AccountID : '' });
    RULES_ = null;
  }
  if (b.similar && b.categoryId) {
    const key = merchantKey_(tx.Description);
    readTable_('Transactions').forEach(t => {
      if (t.TxID === tx.TxID || t.Manual === 'yes' && !b.overrideManual) return;
      if (merchantKey_(t.Description) !== key || isClosed_(t.AccountID, period_(t.Date))) return;
      const a = findRow_(entity_('accounts'), t.AccountID);
      ups[t.TxID] = { CategoryID: b.categoryId, RuleID: ruleId, Manual: ruleId ? '' : 'yes', Flag: flagFor_(t, cat, a) }; similar++;
    });
  }
  writeMany_(e, ups);
  log_(user.Email, 'transaction_categorised', tx.TxID, (cat ? plain_(cat.Name) : 'none') + (ruleId ? ' (rule ' + ruleId + ')' : '') + (similar ? ', ' + similar + ' similar' : ''));
  return { updated: 1 + similar, ruleId, record: view_('transactions', findRow_(e, tx.TxID), user) };
}

/** Bulk: set one category on many transactions. */
function bulkCategory_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  const ids = (Array.isArray(b.ids) ? b.ids : []).map(String).slice(0, 500);
  if (!ids.length) throw userError_('Select transactions first.');
  const cat = b.categoryId ? catMap_()[b.categoryId] : null;
  if (b.categoryId && !cat) throw userError_('That category no longer exists.');
  const ups = {}; let skipped = 0;
  readTable_('Transactions').forEach(t => {
    if (ids.indexOf(String(t.TxID)) === -1) return;
    if (isClosed_(t.AccountID, period_(t.Date))) { skipped++; return; }
    ups[t.TxID] = { CategoryID: b.categoryId || '', Manual: b.categoryId ? 'yes' : '', RuleID: '', Flag: flagFor_(t, cat, findRow_(entity_('accounts'), t.AccountID)), Reviewed: 'yes' };
  });
  const n = writeMany_(entity_('transactions'), ups);
  log_(user.Email, 'transactions_categorised', n + ' transactions', cat ? plain_(cat.Name) : 'none');
  return { updated: n, skipped };
}

/** Runs the rules again on everything not set by hand (optionally one month). */
function recategorise_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  RULES_ = null;
  const month = String(b.month || ''), cats = catMap_(), accs = {}; readTable_('Accounts').forEach(a => { accs[a.AccountID] = a; });
  const ups = {}, hits = {};
  readTable_('Transactions').forEach(t => {
    if (t.Manual === 'yes') return;
    if (month && period_(t.Date) !== month) return;
    if (isClosed_(t.AccountID, period_(t.Date))) return;
    const c = categorise_(t.Description, num_(t.Amount), t.AccountID);
    if (c.RuleID) hits[c.RuleID] = (hits[c.RuleID] || 0) + 1;
    const flag = flagFor_(t, cats[c.CategoryID], accs[t.AccountID]);
    if (c.CategoryID !== t.CategoryID || c.RuleID !== t.RuleID || flag !== t.Flag) ups[t.TxID] = { CategoryID: c.CategoryID, RuleID: c.RuleID, Flag: flag };
  });
  const n = writeMany_(entity_('transactions'), ups);
  updateRuleHits_(hits, !month);
  log_(user.Email, 'recategorised', month || 'all months', n + ' changed');
  return { changed: n, uncategorised: readTable_('Transactions').filter(t => !t.CategoryID && (!month || period_(t.Date) === month)).length };
}
function updateRuleHits_(hits, replace) {
  const ups = {}; const now = new Date();
  readTable_('Rules').forEach(r => { const h = hits[r.RuleID] || 0; if (replace || h) ups[r.RuleID] = { Hits: replace ? h : num_(r.Hits) + h, LastHit: h ? now : r.LastHit }; });
  writeMany_(entity_('rules'), ups);
}

/** Most frequent payees that have no category, with a suggested keyword: one click turns each into a rule. */
function ruleSuggestions_(user, limit) {
  const groups = {};
  readTable_('Transactions').filter(t => !t.CategoryID).forEach(t => {
    const k = merchantKey_(t.Description);
    const g = groups[k] || (groups[k] = { keyword: k, count: 0, total: 0, example: plain_(t.Description), last: '', ids: [], lines: [] });
    g.count++; g.total += num_(t.Amount); const d = ymd_(t.Date); if (d > g.last) g.last = d;
    g.ids.push(String(t.TxID)); if (g.lines.length < 5) g.lines.push({ id: String(t.TxID), date: d, desc: plain_(t.Description), amount: num_(t.Amount), account: t.AccountID });
  });
  return Object.keys(groups).map(k => Object.assign(groups[k], { total: round2_(groups[k].total), guess: guessCategory_(k, groups[k].total) }))
    .sort((a, b) => b.count - a.count || Math.abs(b.total) - Math.abs(a.total)).slice(0, limit || 12);
}
/** The mapping page: every unmapped payee group with its transactions, plus the groups already mapped by hand often. */
function unmapped_(b) {
  const user = requirePerm_(b.token, 'money.view');
  const groups = ruleSuggestions_(user, 1000);
  return { groups, count: groups.reduce((s, g) => s + g.count, 0), total: round2_(groups.reduce((s, g) => s + g.total, 0)), canEdit: can_(user, 'money.edit') };
}
/** Maps a whole payee group in one go; with remember, a rule is added so next month's statements map themselves. */
function mapGroup_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  const cat = catMap_()[b.categoryId]; if (!cat) throw userError_('Choose a category.');
  const ids = (Array.isArray(b.ids) ? b.ids : []).map(String).slice(0, 2000);
  if (!ids.length) throw userError_('Nothing to map.');
  let ruleId = '';
  if (b.remember) { ruleId = addRule_(b.keyword, b.categoryId, user); RULES_ = null; }
  const accs = {}; readTable_('Accounts').forEach(a => { accs[a.AccountID] = a; });
  const ups = {}; let skipped = 0;
  readTable_('Transactions').forEach(t => {
    if (ids.indexOf(String(t.TxID)) === -1) return;
    if (isClosed_(t.AccountID, period_(t.Date))) { skipped++; return; }
    ups[t.TxID] = { CategoryID: b.categoryId, RuleID: ruleId, Manual: ruleId ? '' : 'yes', Flag: flagFor_(t, cat, accs[t.AccountID]), Reviewed: 'yes' };
  });
  const n = writeMany_(entity_('transactions'), ups);
  log_(user.Email, 'payee_mapped', ruleId || plain_(cat.Name), String(b.keyword).slice(0, 60) + ' → ' + plain_(cat.Name) + ' (' + n + ')');
  return { mapped: n, skipped, ruleId, left: readTable_('Transactions').filter(t => !t.CategoryID).length };
}
/** A first guess from common South African payees, only among categories that exist. */
const KNOWN_PAYEES = [
  [/SHOPRITE|CHECKERS|PICK N PAY|PNP|SPAR|WOOLWORTHS|USAVE|BOXER|FOOD LOVER|MAKRO|OK FOODS|CAMBRIDGE/, 'Groceries'],
  [/KFC|MCD|MCDONALD|NANDO|STEERS|DEBONAIRS|WIMPY|BURGER|ROMAN|HUNGRY LION|CHICKEN LICKEN|KING PIE|UBER EATS|MR D|STARBUCKS|VIDA/, 'Dining out'],
  [/UBER|BOLT|GAUTRAIN|TAXI|SHELL|ENGEN|SASOL|CALTEX|BP |TOTAL/, 'Transport'],
  [/VODACOM|MTN|CELL C|TELKOM|RAIN/, 'Phone and data'],
  [/NETFLIX|SHOWMAX|SPOTIFY|DSTV|YOUTUBE|APPLE|GOOGLE|MICROSOFT|OPENAI|ANTHROPIC|CANVA|QUILLBOT/, 'Subscriptions'],
  [/CLICKS|DIS-CHEM|DISCHEM|PHARM/, 'Health and pharmacy'],
  [/PREPAID ELEC|ELECTRICITY|ESKOM|CITY POWER|PREPAID/, 'Electricity'],
  [/FEE|CHARGE|COMMISSION/, 'Bank charges'],
  [/SALARY|PAYROLL/, 'Salary'],
  [/VIRGIN ACTIVE|PLANET FITNESS|GYM/, 'Gym'],
];
function guessCategory_(key, total) {
  const cats = readTable_('Categories').filter(c => c.Status !== 'Hidden');
  for (let i = 0; i < KNOWN_PAYEES.length; i++) if (KNOWN_PAYEES[i][0].test(key)) {
    const c = cats.find(x => plain_(x.Name).toLowerCase() === KNOWN_PAYEES[i][1].toLowerCase());
    if (c) return { id: c.CategoryID, name: plain_(c.Name) };
  }
  return null;
}
function createRules_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  const list = (Array.isArray(b.rules) ? b.rules : []).slice(0, 50);
  if (!list.length) throw userError_('Nothing to add.');
  list.forEach(r => { if (!catMap_()[r.categoryId]) throw userError_('Choose a category for "' + String(r.keyword).slice(0, 40) + '".'); addRule_(r.keyword, r.categoryId, user); });
  RULES_ = null;
  const res = recategorise_({ token: b.token });
  return { added: list.length, changed: res.changed, uncategorised: res.uncategorised };
}

/** Earlier transactions from the same payee. */
function similarTransactions_(t, user) {
  const key = merchantKey_(t.Description);
  return readTable_('Transactions').filter(x => x.TxID !== t.TxID && merchantKey_(x.Description) === key).slice(-12).reverse().map(x => view_('transactions', x, user));
}

/* =====================================================================
 * Importing statements
 * ===================================================================== */
function txKey_(accountId, r) { return [accountId, r.date, r.amount.toFixed(2), plain_(r.desc).toUpperCase().replace(/\s+/g, ' ').trim(), r.balance === '' ? '' : Number(r.balance).toFixed(2)].join('|'); }

/** Reads a file without saving: what was found, which rows are new, how they will be categorised. */
function previewStatement_(b) {
  const user = requirePerm_(b.token, 'imports.run');
  const acc = mustFind_(entity_('accounts'), b.accountId);
  const text = statementText_(b);
  const p = parseStatement_(text, b.fileName, acc);
  const keys = existingKeys_(acc.AccountID);
  const cats = catMap_();
  const rows = p.rows.map(r => { const c = categorise_(r.desc, r.amount, acc.AccountID); const k = txKey_(acc.AccountID, r); return { date: r.date, desc: r.desc, amount: r.amount, balance: r.balance, duplicate: !!keys[k], closed: isClosed_(acc.AccountID, r.date.slice(0, 7)), category: c.CategoryID ? plain_(cats[c.CategoryID].Name) : '' }; });
  return { account: plain_(acc.Name), format: p.format, from: p.from, to: p.to, opening: nz_(p.opening), closing: nz_(p.closing), warnings: p.warnings,
    total: rows.length, fresh: rows.filter(r => !r.duplicate && !r.closed).length, duplicates: rows.filter(r => r.duplicate).length, closed: rows.filter(r => r.closed && !r.duplicate).length,
    uncategorised: rows.filter(r => !r.duplicate && !r.category).length, moneyIn: round2_(rows.filter(r => r.amount > 0).reduce((s, r) => s + r.amount, 0)),
    moneyOut: round2_(rows.filter(r => r.amount < 0).reduce((s, r) => s + r.amount, 0)), rows: rows.slice(0, 400) };
}
function statementText_(b) {
  if (typeof b.content === 'string' && b.content) { if (b.content.length > 3000000) throw userError_('That file is too large (3 MB of text at most).'); return b.content; }
  if (b.base64) {
    const name = String(b.fileName || '');
    if (!/\.(csv|txt|ofx|qfx|tsv)$/i.test(name)) throw userError_('Choose a CSV or OFX statement file. PDF statements cannot be read yet: download the CSV version from your bank.');
    const bytes = Utilities.base64Decode(String(b.base64));
    if (bytes.length > 3 * 1024 * 1024) throw userError_('That file is too large (3 MB at most).');
    return Utilities.newBlob(bytes).getDataAsString();
  }
  throw userError_('Choose a statement file.');
}
function existingKeys_(accountId) { const m = {}; readTable_('Transactions').forEach(t => { if (t.AccountID === accountId) m[plain_(t.Key)] = 1; }); return m; }

/** Imports one statement. Duplicates (already imported) and rows in closed months are skipped. */
function importStatement_(b) {
  const user = requirePerm_(b.token, 'imports.run');
  const acc = mustFind_(entity_('accounts'), b.accountId);
  if (acc.Status === 'Closed') throw userError_('This account is closed. Open it again to import.');
  const text = statementText_(b), name = String(b.fileName || 'statement.csv').slice(0, 120);
  const res = importText_(user, acc, text, name, 'Upload', '', false);
  if (res.added) { const saved = archiveUpload_(acc, name, text, res.to, res.from); if (saved) { writeCell_(entity_('imports'), res.importId, 'FileID', saved.id); res.savedAs = saved.path; } }
  return res;
}
function importText_(user, acc, text, fileName, source, fileId, demo) {
  const p = parseStatement_(text, fileName, acc);
  const keys = existingKeys_(acc.AccountID), cats = catMap_();
  const fresh = []; let dups = 0, closed = 0;
  p.rows.forEach(r => {
    const k = txKey_(acc.AccountID, r);
    if (keys[k]) { dups++; return; }
    if (isClosed_(acc.AccountID, r.date.slice(0, 7))) { closed++; return; }
    keys[k] = 1; fresh.push(Object.assign({ key: k }, r));
  });
  const impE = entity_('imports'), impId = nextId_(impE.prefix), now = new Date();
  const ids = nextIds_('TX-', fresh.length), hits = {};
  const rows = fresh.map((r, i) => {
    const c = categorise_(r.desc, r.amount, acc.AccountID); if (c.RuleID) hits[c.RuleID] = (hits[c.RuleID] || 0) + 1;
    const t = { TxID: ids[i], Created: now, AccountID: acc.AccountID, Date: r.date, Description: safe_(r.desc, 300), Amount: r.amount, Balance: r.balance, CategoryID: c.CategoryID,
      Merchant: safe_(titleCase_(merchantKey_(r.desc)), 80), ImportID: impId, Key: "'" + r.key, RuleID: c.RuleID, Manual: '', Reviewed: 'no', Updated: now, Demo: demo ? 'yes' : '' };
    t.Flag = flagFor_(t, cats[c.CategoryID], acc);
    return TABS.Transactions.map(h => nz_(t[h]));
  });
  withLock_(() => {
    if (rows.length) { const sh = sheet_('Transactions'); sh.getRange(sh.getLastRow() + 1, 1, rows.length, TABS.Transactions.length).setValues(rows); }
    sheet_('Imports').appendRow(TABS.Imports.map(h => nz_(({ ImportID: impId, Created: now, Source: source, FileName: safe_(fileName, 120), FileID: fileId, AccountID: acc.AccountID, Format: p.format,
      Rows: p.rows.length, Added: rows.length, Duplicates: dups, Skipped: closed, DateFrom: p.from, DateTo: p.to, OpeningBalance: nz_(p.opening), ClosingBalance: nz_(p.closing),
      Status: rows.length ? 'Imported' : 'Nothing new', Message: p.warnings.join(' '), By: user.Email, Demo: demo ? 'yes' : '' })[h])));
    if (p.closing !== undefined && p.closing !== '') sheet_('Balances').appendRow(TABS.Balances.map(h => nz_(({ BalanceID: 'BAL-I' + impId.slice(4), Created: now, AccountID: acc.AccountID, Date: p.to, Balance: p.closing, Source: 'Statement', Notes: 'From ' + safe_(fileName, 80), Demo: demo ? 'yes' : '' })[h])));
  });
  updateRuleHits_(hits, false);
  log_(user.Email, 'statement_imported', impId, plain_(acc.Name) + ': ' + rows.length + ' added, ' + dups + ' already there');
  return { importId: impId, account: plain_(acc.Name), added: rows.length, duplicates: dups, skippedClosed: closed, from: p.from, to: p.to, closing: nz_(p.closing), format: p.format, warnings: p.warnings,
    uncategorised: fresh.filter((r, i) => !rows[i][TABS.Transactions.indexOf('CategoryID')]).length };
}
function titleCase_(s) { return String(s || '').toLowerCase().replace(/\b[a-z]/g, c => c.toUpperCase()); }

/** Removes an import and every transaction it added (not allowed once a month it touches is closed). */
function undoImport_(b) {
  const user = requirePerm_(b.token, 'imports.run');
  const e = entity_('imports'), imp = mustFind_(e, b.id);
  if (imp.Status === 'Undone') throw userError_('This import was already undone.');
  const txs = readTable_('Transactions').filter(t => t.ImportID === imp.ImportID);
  if (txs.some(t => isClosed_(t.AccountID, period_(t.Date)))) throw userError_('A month in this import is closed. Reopen the month first.');
  withLock_(() => {
    deleteRowsWhere_(sheet_('Transactions'), r => r[TABS.Transactions.indexOf('ImportID')] === imp.ImportID);
    deleteRowsWhere_(sheet_('Balances'), r => r[0] === 'BAL-I' + String(imp.ImportID).slice(4));
  });
  writeCells_(e, imp.ImportID, { Status: 'Undone', Message: 'Undone ' + ymd_(new Date()) + ' (' + txs.length + ' removed)' });
  log_(user.Email, 'import_undone', imp.ImportID, txs.length + ' transactions removed');
  return { removed: txs.length };
}

/* =====================================================================
 * Accounts, balances, net worth
 * ===================================================================== */
function isDebt_(a) { return DEBT_KINDS.indexOf(a.Type) !== -1; }
/** Balance on a date: the latest statement/manual balance on or before it, plus transactions after that. */
function balanceAt_(a, date, txs, bals) {
  const d = date || ymd_(new Date());
  const mine = (bals || readTable_('Balances')).filter(x => x.AccountID === a.AccountID && ymd_(x.Date) <= d).sort((x, y) => ymd_(x.Date).localeCompare(ymd_(y.Date)));
  const anchor = mine.length ? mine[mine.length - 1] : null;
  let base = anchor ? num_(anchor.Balance) : num_(a.OpeningBalance), from = anchor ? ymd_(anchor.Date) : (a.OpeningDate ? ymd_(new Date(day_(a.OpeningDate) - 86400000)) : '');
  (txs || readTable_('Transactions')).forEach(t => { if (t.AccountID !== a.AccountID) return; const td = ymd_(t.Date); if (td > from && td <= d) base += num_(t.Amount); });
  return round2_(base);
}
function accountState_(a) {
  const txs = readTable_('Transactions').filter(t => t.AccountID === a.AccountID);
  const bal = balanceAt_(a, '', txs);
  const last = txs.reduce((m, t) => { const d = ymd_(t.Date); return d > m ? d : m; }, '');
  const lastImp = readTable_('Imports').filter(i => i.AccountID === a.AccountID && i.Status !== 'Undone').reduce((m, i) => { const d = ymd_(i.DateTo); return d > m ? d : m; }, '');
  const o = { Balance: bal, LastTransaction: last, LastStatement: lastImp, TxCount: txs.length, Owed: isDebt_(a) ? Math.max(0, -bal) : 0, IsDebt: isDebt_(a) };
  if (num_(a.CreditLimit)) { o.Available = round2_(num_(a.CreditLimit) + Math.min(0, bal)); o.Utilisation = Math.round(Math.max(0, -bal) / num_(a.CreditLimit) * 100); }
  return o;
}
function netWorthSeries_(months) {
  const accs = readTable_('Accounts').filter(a => a.IncludeInNetWorth !== 'no'), txs = readTable_('Transactions'), bals = readTable_('Balances');
  return months.map(k => {
    const end = monthEnd_(k);
    let assets = 0, debts = 0;
    accs.forEach(a => { if (a.OpeningDate && ymd_(a.OpeningDate) > end) return; const v = balanceAt_(a, end, txs, bals); if (v >= 0 && !isDebt_(a)) assets += v; else debts += Math.min(v, 0) + (isDebt_(a) && v > 0 ? v : 0); });
    return { month: k, assets: round2_(assets), debts: round2_(debts), net: round2_(assets + debts) };
  });
}

/* =====================================================================
 * The month: budget against actual
 * ===================================================================== */
/** Totals per category for one month (signed sums, as the bank shows them). */
function monthTotals_(month, txs) {
  const t = {}; (txs || readTable_('Transactions')).forEach(x => { if (period_(x.Date) !== month) return; const k = x.CategoryID || '_none'; t[k] = (t[k] || 0) + num_(x.Amount); });
  return t;
}
/** Budget per category for a month: a month's own budget line, otherwise the category's usual budget. */
/* =====================================================================
 * Monthly expenses: the bills you expect to pay (rent R3 350, phone R399 ...), typed in once.
 * They are the budget for their category; a one-month amount changes just that month.
 * ===================================================================== */
/** One month's changes: a = amount, d = day it is paid, p = marked paid on (date). Old rows hold a plain amount. */
function monthOv_(o, month) { const v = o[month]; return v === undefined ? {} : typeof v === 'object' && v ? v : { a: v }; }
function overrides_(x) { try { const o = JSON.parse(String(x.Overrides || '{}')); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
/** The expenses that apply in a month, with that month's amount. */
function expensesFor_(month) {
  return readTable_('Expenses').filter(x => x.Status !== 'Hidden').map(x => {
    const from = plain_(x.Month), once = x.Repeat === 'One month only';
    if (once ? from !== month : (from && from > month)) return null;
    const v = monthOv_(overrides_(x), month), amount = 'a' in v ? num_(v.a) : num_(x.Amount);
    return { x, amount, usual: num_(x.Amount), changed: 'a' in v && !once, day: Number(v.d || x.Day) || 0, dayChanged: !!v.d && Number(v.d) !== Number(x.Day), marked: v.p || '' };
  }).filter(Boolean);
}
function plannedFor_(month) { const m = {}; expensesFor_(month).forEach(e => { m[e.x.CategoryID] = (m[e.x.CategoryID] || 0) + e.amount; }); return m; }

function budgetsFor_(month) {
  const m = {}; readTable_('Categories').forEach(c => { if (num_(c.Budget)) m[c.CategoryID] = num_(c.Budget); });
  const pl = plannedFor_(month); Object.keys(pl).forEach(k => { m[k] = round2_(pl[k]); });
  readTable_('Budgets').forEach(b => { if (plain_(b.Month) === month) m[b.CategoryID] = num_(b.Amount); });
  return m;
}
/** How much of a category's signed total counts (income positive, spending positive). */
function used_(cat, signed) { return cat && cat.Kind === 'Income' ? signed : -signed; }

function monthSummary_(month, txs) {
  const cats = catMap_(), tot = monthTotals_(month, txs), bud = budgetsFor_(month);
  const s = { month, income: 0, expenses: 0, savings: 0, debt: 0, uncategorisedOut: 0, uncategorisedIn: 0, needs: 0, wants: 0, budgetIncome: 0, budgetOut: 0 };
  Object.keys(tot).forEach(id => {
    const c = cats[id], v = tot[id];
    if (!c) { if (v < 0) s.uncategorisedOut += -v; else s.uncategorisedIn += v; return; }
    if (c.Kind === 'Income') s.income += v;
    else if (c.Kind === 'Expense') { s.expenses += -v; if (c.Need === 'Want') s.wants += -v; else s.needs += -v; }
    else if (c.Kind === 'Savings') s.savings += -v;
    else if (c.Kind === 'Debt repayment') s.debt += -v;
  });
  Object.keys(bud).forEach(id => { const c = cats[id]; if (!c || c.Status === 'Hidden') return; if (c.Kind === 'Income') s.budgetIncome += bud[id]; else if (c.Kind !== 'Transfer' && c.Kind !== 'Ignore') s.budgetOut += bud[id]; });
  s.expenses += s.uncategorisedOut;
  s.outflow = s.expenses + s.savings + s.debt;
  s.left = s.income + s.uncategorisedIn - s.outflow;
  s.savingsRate = s.income > 0 ? Math.round(s.savings / s.income * 1000) / 10 : 0;
  Object.keys(s).forEach(k => { if (typeof s[k] === 'number') s[k] = round2_(s[k]); });
  return s;
}

/** The month report (budget against actual per category), fixed against the old workbook's copying bug. */
function monthReport_(b) {
  const user = requirePerm_(b.token, 'money.view');
  const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : latestMonth_();
  const txs = readTable_('Transactions'), cats = catMap_(), tot = monthTotals_(month, txs), bud = budgetsFor_(month);
  const prev = [1, 2, 3].map(n => monthTotals_(monthShift_(month, -n), txs));
  const lines = readTable_('Categories').filter(c => c.Kind !== 'Ignore' && c.Kind !== 'Transfer' && (c.Status !== 'Hidden' || tot[c.CategoryID]))
    .map(c => {
      const actual = round2_(used_(c, tot[c.CategoryID] || 0)), budget = bud[c.CategoryID] || 0;
      const avg3 = round2_(prev.reduce((s, p) => s + used_(c, p[c.CategoryID] || 0), 0) / 3);
      const count = txs.filter(t => t.CategoryID === c.CategoryID && period_(t.Date) === month).length;
      const diff = c.Kind === 'Income' ? round2_(actual - budget) : round2_(budget - actual);
      const status = !budget && !actual ? '' : c.Kind === 'Income' ? (actual >= budget ? 'Received' : 'Short') : !budget ? 'No budget' : actual > budget * 1.0001 ? 'Over' : actual >= budget * 0.9 ? 'Near limit' : 'Within';
      return { id: c.CategoryID, name: plain_(c.Name), group: c.Group, kind: c.Kind, need: c.Need, color: c.Color || '', budget, actual, diff, pct: budget ? Math.round(actual / budget * 100) : null, avg3, count, status, flag: c.Flag || '' };
    })
    .filter(l => l.budget || l.actual || l.avg3)
    .sort((x, y) => KINDS.indexOf(x.kind) - KINDS.indexOf(y.kind) || GROUPS.indexOf(x.group) - GROUPS.indexOf(y.group) || y.actual - x.actual);
  const uncOut = -Object.keys(tot).filter(k => !cats[k]).reduce((s, k) => s + Math.min(0, tot[k]), 0);
  const uncCount = txs.filter(t => !t.CategoryID && period_(t.Date) === month).length;
  const sum = monthSummary_(month, txs), prevSum = monthSummary_(monthShift_(month, -1), txs);
  const daily = {}; txs.forEach(t => { if (period_(t.Date) !== month) return; const c = cats[t.CategoryID]; if (c && c.Kind !== 'Expense') return; if (num_(t.Amount) < 0) { const d = ymd_(t.Date); daily[d] = (daily[d] || 0) - num_(t.Amount); } });
  const merchants = {}; txs.forEach(t => { if (period_(t.Date) !== month || num_(t.Amount) >= 0) return; const c = cats[t.CategoryID]; if (c && c.Kind !== 'Expense') return; const k = plain_(t.Merchant) || titleCase_(merchantKey_(t.Description)); merchants[k] = (merchants[k] || 0) - num_(t.Amount); });
  const closedAccs = readTable_('Reconciliations').filter(r => plain_(r.Month) === month && r.Status === 'Closed').map(r => r.AccountID);
  return { month, label: monthLabel_(month), summary: sum, previous: prevSum, lines, uncategorised: { amount: round2_(uncOut), count: uncCount },
    daily: Object.keys(daily).sort().map(d => ({ date: d, amount: round2_(daily[d]) })),
    merchants: Object.keys(merchants).map(k => ({ name: k, amount: round2_(merchants[k]) })).sort((a, b) => b.amount - a.amount).slice(0, 10),
    rule503020: { needs: sum.income ? Math.round(sum.needs / sum.income * 100) : 0, wants: sum.income ? Math.round(sum.wants / sum.income * 100) : 0, savings: sum.income ? Math.round((sum.savings + sum.debt) / sum.income * 100) : 0 },
    closedAccounts: closedAccs, months: dataMonths_(), canEdit: can_(user, 'money.edit') };
}
function dataMonths_() { const m = {}; readTable_('Transactions').forEach(t => { const k = period_(t.Date); if (k) m[k] = 1; }); m[period_(new Date())] = 1; return Object.keys(m).sort().reverse(); }
function latestMonth_() {
  const now = period_(new Date());
  const ms = dataMonths_().filter(k => k <= now);
  // the current month if it has transactions, otherwise the latest month that has some
  return readTable_('Transactions').some(t => period_(t.Date) === now) ? now : (ms.find(k => readTable_('Transactions').some(t => period_(t.Date) === k)) || now);
}

/** Budget editing: one call saves a month's budget lines (or the usual budgets on the categories). */
function saveBudgets_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  const lines = Array.isArray(b.lines) ? b.lines : [];
  const month = String(b.month || '');
  if (month && !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw userError_('Month looks like 2027-01.');
  const cats = catMap_();
  lines.forEach(l => { if (!cats[l.categoryId]) throw userError_('A category in the list no longer exists.'); const n = Number(l.amount); if (l.amount !== '' && l.amount !== null && !(isFinite(n) && n >= 0)) throw userError_('Budgets are amounts of 0 or more.'); });
  if (!month) {
    const ups = {}; lines.forEach(l => { ups[l.categoryId] = { Budget: l.amount === '' || l.amount === null ? '' : round2_(Number(l.amount)) }; });
    writeMany_(entity_('categories'), ups);
  } else {
    const existing = {}; readTable_('Budgets').forEach(x => { if (plain_(x.Month) === month) existing[x.CategoryID] = x; });
    const ups = {}, add = [], del = [];
    lines.forEach(l => {
      const ex = existing[l.categoryId];
      if (l.amount === '' || l.amount === null) { if (ex) del.push(ex.BudgetID); return; }
      if (ex) ups[ex.BudgetID] = { Amount: round2_(Number(l.amount)) }; else add.push(l);
    });
    writeMany_(entity_('budgets'), ups);
    const ids = nextIds_('BUD-', add.length), now = new Date();
    withLock_(() => {
      if (add.length) { const sh = sheet_('Budgets'); sh.getRange(sh.getLastRow() + 1, 1, add.length, TABS.Budgets.length).setValues(add.map((l, i) => TABS.Budgets.map(h => nz_(({ BudgetID: ids[i], Created: now, Month: "'" + month, CategoryID: l.categoryId, Amount: round2_(Number(l.amount)), Updated: now })[h])))); }
      if (del.length) deleteRowsWhere_(sheet_('Budgets'), r => del.indexOf(r[0]) !== -1);
    });
  }
  log_(user.Email, 'budgets_saved', month || 'usual budgets', lines.length + ' lines');
  return { saved: lines.length };
}
/** Budget lines for editing: usual budget, this month's, last 3 months' average. */
function budgetSheet_(b) {
  requirePerm_(b.token, 'money.view');
  const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : period_(new Date());
  const own = {}; readTable_('Budgets').forEach(x => { if (plain_(x.Month) === month) own[x.CategoryID] = num_(x.Amount); });
  const txs = readTable_('Transactions'), prev = [1, 2, 3].map(n => monthTotals_(monthShift_(month, -n), txs));
  const lines = readTable_('Categories').filter(c => c.Status !== 'Hidden' && c.Kind !== 'Transfer' && c.Kind !== 'Ignore')
    .sort((x, y) => KINDS.indexOf(x.Kind) - KINDS.indexOf(y.Kind) || GROUPS.indexOf(x.Group) - GROUPS.indexOf(y.Group) || (num_(x.Order) - num_(y.Order)))
    .map(c => ({ id: c.CategoryID, name: plain_(c.Name), group: c.Group, kind: c.Kind, usual: c.Budget === '' ? '' : num_(c.Budget), month: c.CategoryID in own ? own[c.CategoryID] : '',
      avg3: round2_(prev.reduce((s, p) => s + used_(c, p[c.CategoryID] || 0), 0) / Math.max(1, prev.filter(p => Object.keys(p).length).length)) }));
  const pl = plannedFor_(month); lines.forEach(l => { l.planned = l.id in pl ? round2_(pl[l.id]) : ''; });
  return { month, lines };
}

/** The Monthly expenses page: each expense this month, what was paid, and planned against actual per category. */
function expensePlan_(b) {
  const user = requirePerm_(b.token, 'money.view');
  const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : period_(new Date());
  const txs = readTable_('Transactions'), cats = catMap_(), inMonth = txs.filter(t => period_(t.Date) === month);
  const list = expensesFor_(month), perCat = {}; list.forEach(e => { perCat[e.x.CategoryID] = (perCat[e.x.CategoryID] || 0) + (plain_(e.x.Match) ? 0 : 1); });
  const now = period_(new Date()), today = new Date().getDate();
  const items = list.map(e => {
    const x = e.x, c = cats[x.CategoryID], kw = plain_(x.Match).toUpperCase();
    let paid = null, paidOn = '';
    if (kw || perCat[x.CategoryID] === 1) {
      const hits = inMonth.filter(t => t.CategoryID === x.CategoryID && (!kw || String(t.Description).toUpperCase().indexOf(kw) !== -1));
      paid = round2_(hits.reduce((s, t) => s + used_(c, num_(t.Amount)), 0)); hits.forEach(t => { const d = ymd_(t.Date); if (d > paidOn) paidOn = d; });
    }
    const day = e.day, a = e.amount, pd = day ? cycleDate_(month, day) : '', todayS = ymd_(new Date());
    if (e.marked && !(paid >= a * 0.98)) { paid = paid > 0 ? paid : a; paidOn = paidOn || e.marked; }
    const status = e.marked && paid <= a * 1.02 ? 'Paid' : paid === null ? 'See category' : a && paid > a * 1.02 ? 'Over' : a && paid >= a * 0.98 ? 'Paid' : paid > 0 ? 'Part paid' : !a ? 'Skipped' : month < now || (month === now && pd && pd < todayS) ? 'Not paid yet' : 'Due';
    return { id: x.ExpenseID, name: plain_(x.Name), categoryId: x.CategoryID, category: c ? plain_(c.Name) : '', group: c ? c.Group : '', kind: c ? c.Kind : '', amount: round2_(a), usual: round2_(e.usual), changed: e.changed,
      repeat: x.Repeat || 'Every month', from: plain_(x.Month), day: day || '', usualDay: Number(x.Day) || '', dayChanged: e.dayChanged, payDate: day ? cycleDate_(month, day) : '', marked: e.marked, accountId: x.AccountID || '', match: plain_(x.Match), notes: plain_(x.Notes), paid, paidOn, status };
  }).sort((p, q) => String(p.payDate || '9').localeCompare(String(q.payDate || '9')) || q.amount - p.amount);
  const bud = budgetsFor_(month), tot = monthTotals_(month, txs), prev = [1, 2, 3].map(n => monthTotals_(monthShift_(month, -n), txs)), planned = plannedFor_(month);
  const lines = readTable_('Categories').filter(c => c.Kind !== 'Transfer' && c.Kind !== 'Ignore').map(c => {
    const id = c.CategoryID, budget = round2_(bud[id] || 0), actual = round2_(used_(c, tot[id] || 0));
    const used = prev.filter(p => Object.keys(p).length), avg3 = used.length ? round2_(used.reduce((s, p) => s + used_(c, p[id] || 0), 0) / used.length) : 0;
    return { id, name: plain_(c.Name), kind: c.Kind, group: c.Group, budget, fromExpenses: id in planned, actual, diff: c.Kind === 'Income' ? round2_(actual - budget) : round2_(budget - actual), avg3, avgMonths: used.length };
  }).filter(l => l.budget || l.actual || l.avg3).sort((p, q) => KINDS.indexOf(p.kind) - KINDS.indexOf(q.kind) || q.budget - p.budget || q.actual - p.actual);
  const sum = (f, k) => round2_(lines.filter(f).reduce((s, l) => s + l[k], 0));
  const out = l => l.kind !== 'Income', inc = l => l.kind === 'Income';
  return { month, label: monthLabel_(month), range: monthRange_(month), start: monthStart_(month), end: monthEnd_(month), items, lines, suggestions: month >= now ? regularPayments_(txs, cats, list) : [],
    totals: { planned: round2_(items.reduce((s, i) => s + i.amount, 0)), paid: round2_(items.reduce((s, i) => s + (i.paid || 0), 0)),
      budgetOut: sum(out, 'budget'), actualOut: sum(out, 'actual'), avgOut: sum(out, 'avg3'), budgetIn: sum(inc, 'budget'), actualIn: sum(inc, 'actual'), avgIn: sum(inc, 'avg3') },
    canEdit: can_(user, 'money.edit') };
}
/** Payments that came off every month for the last 3-4 months at about the same amount, and are not in the list yet. */
function regularPayments_(txs, cats, list) {
  const months = monthKeys_(4, latestMonth_()), g = {}, have = {}, kws = list.map(e => plain_(e.x.Match).toUpperCase()).filter(Boolean);
  list.forEach(e => { have[e.x.CategoryID] = 1; });
  txs.forEach(t => {
    const m = period_(t.Date); if (months.indexOf(m) === -1 || num_(t.Amount) >= 0) return;
    const c = cats[t.CategoryID]; if (!c || ['Expense', 'Debt repayment', 'Savings'].indexOf(c.Kind) === -1 || have[c.CategoryID]) return;
    const key = merchantKey_(t.Description); if (!key || kws.some(k => key.indexOf(k) !== -1 || k.indexOf(key) !== -1)) return;
    const x = g[key] || (g[key] = { key, cat: c, months: {}, last: '', amount: 0 });
    x.months[m] = (x.months[m] || 0) + Math.abs(num_(t.Amount)); const d = ymd_(t.Date); if (d > x.last) { x.last = d; x.amount = Math.abs(num_(t.Amount)); }
  });
  return Object.keys(g).map(k => g[k]).filter(x => {
    const v = Object.keys(x.months).map(m => x.months[m]); if (v.length < 3) return false;
    const avg = v.reduce((a, b) => a + b, 0) / v.length; return avg >= 20 && v.every(n => Math.abs(n - avg) <= Math.max(30, avg * 0.2));
  }).sort((p, q) => q.amount - p.amount).slice(0, 8)
    .map(x => ({ name: titleCase_(x.key), keyword: x.key, categoryId: x.cat.CategoryID, category: plain_(x.cat.Name), amount: round2_(x.amount), day: Number(x.last.slice(8, 10)) || '' }));
}
/** Change one month only: amount (blank = usual), pay date (blank = usual day), or mark it paid (blank = not marked). */
function setExpenseMonth_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  const x = mustFind_(entity_('expenses'), b.id), month = String(b.month || '');
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw userError_('Month looks like 2027-01.');
  const o = overrides_(x), v = Object.assign({}, monthOv_(o, month)), once = x.Repeat === 'One month only';
  const blank = z => z === '' || z === null;
  if ('amount' in b) {
    if (blank(b.amount)) delete v.a;
    else { const n = Number(String(b.amount).replace(/[\s,R]/g, '')); if (!isFinite(n) || n < 0) throw userError_('Amounts are 0 or more.'); if (once) writeCell_(entity_('expenses'), x.ExpenseID, 'Amount', round2_(n)); else v.a = round2_(n); }
  }
  if ('date' in b) {
    if (blank(b.date)) delete v.d;
    else { const m = /^(\d{4}-\d{2})-(\d{2})$/.exec(String(b.date)); if (!m || period_(b.date) !== month) throw userError_('Choose a date from ' + (monthRange_(month) || monthLabel_(month)) + '.'); if (once || !num_(x.Day)) { writeCell_(entity_('expenses'), x.ExpenseID, 'Day', Number(m[2])); delete v.d; } else if (Number(m[2]) === Number(x.Day)) delete v.d; else v.d = Number(m[2]); }
  }
  if ('paid' in b) {
    if (blank(b.paid)) delete v.p;
    else { if (!/^\d{4}-\d{2}-\d{2}$/.test(String(b.paid))) throw userError_('Paid on needs a date.'); v.p = String(b.paid); }
  }
  if (Object.keys(v).length) o[month] = v; else delete o[month];
  const keep = Object.keys(o).sort().slice(-36), clean = {}; keep.forEach(k => { clean[k] = o[k]; });
  writeCell_(entity_('expenses'), x.ExpenseID, 'Overrides', JSON.stringify(clean));
  log_(user.Email, 'expense_month_set', x.ExpenseID, month + ' ' + JSON.stringify(v));
  return { ok: true };
}
Object.assign(ACTIONS, { expensePlan: expensePlan_, setExpenseMonth: setExpenseMonth_ });

/* =====================================================================
 * Reconcile and close a month
 * ===================================================================== */
function isClosed_(accountId, month) { return readTable_('Reconciliations').some(r => r.AccountID === accountId && plain_(r.Month) === month && r.Status === 'Closed'); }
function assertOpen_(accountId, month) { if (isClosed_(accountId, month)) throw userError_(monthLabel_(month) + ' is closed for this account. Reopen it on the Reconcile page to change it.'); }

/** Per account for one month: statement opening and closing (from imports or typed in) against the transactions. */
function reconcileState_(b) {
  const user = requirePerm_(b.token, 'money.view');
  const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : latestMonth_();
  const txs = readTable_('Transactions'), imps = readTable_('Imports').filter(i => i.Status !== 'Undone'), recs = readTable_('Reconciliations');
  const accounts = readTable_('Accounts').filter(a => a.Status !== 'Closed').map(a => {
    const mt = txs.filter(t => t.AccountID === a.AccountID && period_(t.Date) === month).sort((x, y) => ymd_(x.Date).localeCompare(ymd_(y.Date)) || String(x.TxID).localeCompare(String(y.TxID), undefined, { numeric: true }));
    const rec = recs.find(r => r.AccountID === a.AccountID && plain_(r.Month) === month);
    const sum = round2_(mt.reduce((s, t) => s + num_(t.Amount), 0));
    const withBal = mt.filter(t => t.Balance !== '' && t.Balance !== null && t.Balance !== undefined);
    let open = rec && rec.StatementOpening !== '' ? num_(rec.StatementOpening) : withBal.length ? round2_(num_(withBal[0].Balance) - num_(withBal[0].Amount) - mt.slice(0, mt.indexOf(withBal[0])).reduce((s, t) => s + num_(t.Amount), 0)) : null;
    let close = rec && rec.StatementClosing !== '' ? num_(rec.StatementClosing) : withBal.length ? round2_(num_(withBal[withBal.length - 1].Balance) + mt.slice(mt.indexOf(withBal[withBal.length - 1]) + 1).reduce((s, t) => s + num_(t.Amount), 0)) : null;
    if (open === null) open = balanceAt_(a, ymd_(new Date(day_(monthStart_(month)) - 86400000)), txs);
    const computed = round2_(open + sum);
    const diff = close === null ? null : round2_(close - computed);
    // gaps: a running balance that jumps means a missing or doubled line
    const gaps = []; let prevBal = null;
    mt.forEach(t => { if (t.Balance === '' || t.Balance === undefined) { prevBal = null; return; } const bal = num_(t.Balance); if (prevBal !== null && Math.abs(prevBal + num_(t.Amount) - bal) > 0.009) gaps.push({ date: ymd_(t.Date), desc: plain_(t.Description), expected: round2_(prevBal + num_(t.Amount)), shown: bal }); prevBal = bal; });
    return { accountId: a.AccountID, name: plain_(a.Name), color: a.Color || '', count: mt.length, moneyIn: round2_(mt.filter(t => num_(t.Amount) > 0).reduce((s, t) => s + num_(t.Amount), 0)),
      moneyOut: round2_(mt.filter(t => num_(t.Amount) < 0).reduce((s, t) => s + num_(t.Amount), 0)), opening: open, closing: close, computed, difference: diff,
      status: rec && rec.Status === 'Closed' ? 'Closed' : diff === null ? (mt.length ? 'No statement balance' : 'No transactions') : Math.abs(diff) < 0.01 ? 'Balanced' : 'Difference',
      recId: rec ? rec.RecID : '', closedBy: rec && rec.ClosedBy || '', closedAt: rec ? iso_(rec.ClosedAt) : '', notes: rec ? plain_(rec.Notes) : '', gaps: gaps.slice(0, 10),
      imports: imps.filter(i => i.AccountID === a.AccountID && (period_(i.DateFrom) <= month && period_(i.DateTo) >= month)).map(i => ({ id: i.ImportID, file: plain_(i.FileName), added: num_(i.Added) })),
      uncategorised: mt.filter(t => !t.CategoryID).length };
  });
  return { month, label: monthLabel_(month), accounts, months: dataMonths_(), canClose: can_(user, 'money.reconcile') };
}
function saveReconciliation_(b, status) {
  const user = requirePerm_(b.token, 'money.reconcile');
  const month = String(b.month || ''); if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw userError_('Choose a month.');
  const acc = mustFind_(entity_('accounts'), b.accountId);
  const e = entity_('reconciliations');
  let rec = readTable_('Reconciliations').find(r => r.AccountID === acc.AccountID && plain_(r.Month) === month);
  const fields = {};
  ['opening', 'closing'].forEach(k => { if (b[k] !== undefined) { const v = b[k] === '' || b[k] === null ? '' : parseAmount_(b[k]); if (v !== '' && !isFinite(v)) throw userError_('Statement balances are amounts.'); fields[k === 'opening' ? 'StatementOpening' : 'StatementClosing'] = v; } });
  if (b.notes !== undefined) fields.Notes = safe_(b.notes, 1000);
  if (!rec) {
    const id = nextId_(e.prefix), now = new Date();
    withLock_(() => sheet_('Reconciliations').appendRow(TABS.Reconciliations.map(h => nz_(Object.assign({ RecID: id, Created: now, AccountID: acc.AccountID, Month: "'" + month, Status: 'Open', Updated: now }, fields)[h]))));
    rec = findRow_(e, id);
  } else if (Object.keys(fields).length) { if (rec.Status === 'Closed') throw userError_('Reopen the month to change it.'); writeCells_(e, rec.RecID, fields); }
  const st = reconcileState_({ token: b.token, month }).accounts.find(a => a.accountId === acc.AccountID);
  const upd = { ComputedClosing: st.computed, Difference: st.difference === null ? '' : st.difference };
  if (status === 'Closed') {
    if (st.difference !== null && Math.abs(st.difference) >= 0.01 && !b.acceptDifference) throw userError_('There is a difference of ' + zar_(st.difference) + '. Find it first, or tick "Close with this difference" and add a note.');
    if (st.difference !== null && Math.abs(st.difference) >= 0.01 && !String(b.notes || plain_(rec.Notes)).trim()) throw userError_('Add a note explaining the difference before closing.');
    Object.assign(upd, { Status: 'Closed', ClosedBy: user.Email, ClosedAt: new Date() });
  } else if (status === 'Open') Object.assign(upd, { Status: 'Open', ClosedBy: '', ClosedAt: '' });
  else upd.Status = st.difference === null ? 'Open' : Math.abs(st.difference) < 0.01 ? 'Balanced' : 'Difference';
  writeCells_(e, rec.RecID, upd);
  log_(user.Email, status === 'Closed' ? 'month_closed' : status === 'Open' ? 'month_reopened' : 'reconciliation_saved', rec.RecID, plain_(acc.Name) + ' ' + month + (st.difference ? ' difference ' + st.difference : ''));
  return reconcileState_({ token: b.token, month });
}

/* =====================================================================
 * Insights, forecast, debt plan
 * ===================================================================== */
/** Payees that come back month after month at a similar amount (subscriptions and debit orders). */
function recurring_(txs, monthsBack) {
  const months = monthKeys_(monthsBack || 4, monthShift_(latestMonth_(), 0));
  const g = {};
  txs.forEach(t => {
    const m = period_(t.Date); if (months.indexOf(m) === -1 || num_(t.Amount) >= 0) return;
    const k = merchantKey_(t.Description); const x = g[k] || (g[k] = { key: k, months: {}, amounts: [], cat: t.CategoryID, last: '' });
    x.months[m] = (x.months[m] || 0) - num_(t.Amount); x.amounts.push(-num_(t.Amount)); const d = ymd_(t.Date); if (d > x.last) { x.last = d; x.cat = t.CategoryID || x.cat; }
  });
  const cats = catMap_();
  return Object.keys(g).map(k => g[k]).filter(x => Object.keys(x.months).length >= Math.min(3, months.length - 1)).map(x => {
    const vals = Object.keys(x.months).map(m => x.months[m]); const avg = vals.reduce((s, v) => s + v, 0) / vals.length;
    const steady = vals.every(v => Math.abs(v - avg) <= Math.max(25, avg * 0.15));
    const c = cats[x.cat];
    return { name: titleCase_(x.key), monthly: round2_(avg), months: vals.length, steady, category: c ? plain_(c.Name) : '', group: c ? c.Group : '', kind: c ? c.Kind : '', want: c ? c.Need === 'Want' : false, debitOrder: c ? c.Flag === 'Debit order' : false, last: x.last };
  }).filter(x => x.kind !== 'Transfer' && x.kind !== 'Income').sort((a, b) => b.monthly - a.monthly);
}
function insights_(b) {
  const user = requirePerm_(b.token, 'money.view');
  const txs = readTable_('Transactions'), cats = catMap_(), month = latestMonth_();
  const last3 = [1, 2, 3].map(n => monthShift_(month, -n));
  const rec = recurring_(txs, 4);
  const yearStart = month.slice(0, 4) + '-01';
  const fees = txs.filter(t => period_(t.Date) >= yearStart && (cats[t.CategoryID] && cats[t.CategoryID].Group === 'Bank charges'));
  const declined = txs.filter(t => period_(t.Date) >= yearStart && /DECLIN/i.test(plain_(t.Description)));
  // categories rising: this month vs the 3 months before
  const now = monthTotals_(month, txs), before = last3.map(m => monthTotals_(m, txs));
  const rising = Object.keys(cats).map(id => { const c = cats[id]; if (c.Kind !== 'Expense') return null; const a = -(now[id] || 0), avg = -before.reduce((s, p) => s + (p[id] || 0), 0) / 3; return avg > 50 && a > avg * 1.25 ? { name: plain_(c.Name), now: round2_(a), avg: round2_(avg), up: Math.round((a / avg - 1) * 100) } : null; }).filter(Boolean).sort((a, b) => (b.now - b.avg) - (a.now - a.avg)).slice(0, 6);
  // wants that went over budget in 2 of the last 3 months
  const reduce = Object.keys(cats).map(id => { const c = cats[id]; if (c.Kind !== 'Expense' || !(c.Need === 'Want' || c.Flag === 'Reduce')) return null; const over = last3.concat([month]).filter(m => { const bud = budgetsFor_(m)[id] || 0; return bud && -(monthTotals_(m, txs)[id] || 0) > bud; }).length; const avg = -before.reduce((s, p) => s + (p[id] || 0), 0) / 3; return avg > 0 ? { name: plain_(c.Name), avg: round2_(avg), overMonths: over, yearly: round2_(avg * 12) } : null; }).filter(Boolean).sort((a, b) => b.overMonths - a.overMonths || b.avg - a.avg).slice(0, 6);
  const avgExpenses = last3.reduce((s, m) => s + monthSummary_(m, txs).expenses, 0) / 3;
  const liquid = readTable_('Accounts').filter(a => a.Status !== 'Closed' && ['Savings', 'Cash', 'Stokvel'].indexOf(a.Type) !== -1).reduce((s, a) => s + Math.max(0, balanceAt_(a, '', txs)), 0);
  return { month, recurring: rec.slice(0, 20), recurringTotal: round2_(rec.reduce((s, x) => s + x.monthly, 0)), subscriptions: rec.filter(x => x.steady && (x.group === 'Subscriptions' || (x.want && x.debitOrder))),
    fees: { count: fees.length, total: round2_(-fees.reduce((s, t) => s + num_(t.Amount), 0)) }, declined: { count: declined.length, total: round2_(-declined.reduce((s, t) => s + Math.min(0, num_(t.Amount)), 0)) },
    rising, reduce, suggestions: ruleSuggestions_(user, 10),
    emergency: { liquid: round2_(liquid), monthlyExpenses: round2_(avgExpenses), months: avgExpenses ? Math.round(liquid / avgExpenses * 10) / 10 : 0, target: Number(setting_('emergency_months')) || 3 } };
}

/** Next 3 months from the last 3 complete months: average plus trend, and what is left after the budget. */
function forecast_(b) {
  requirePerm_(b.token, 'money.view');
  const txs = readTable_('Transactions'), cats = catMap_();
  const base = latestMonth_(), hist = [3, 2, 1].map(n => monthShift_(base, -n)); // oldest first; complete months
  const totals = hist.map(m => monthTotals_(m, txs));
  const next = [0, 1, 2].map(n => monthShift_(base, n));
  const lines = readTable_('Categories').filter(c => c.Kind !== 'Transfer' && c.Kind !== 'Ignore').map(c => {
    const v = totals.map(t => used_(c, t[c.CategoryID] || 0));
    const avg = v.reduce((s, x) => s + x, 0) / 3, slope = (v[2] - v[0]) / 2;
    const bud = budgetsFor_(base)[c.CategoryID] || 0;
    const proj = next.map((m, i) => round2_(Math.max(0, avg + slope * (i + 2) * 0.5)));
    return { name: plain_(c.Name), kind: c.Kind, group: c.Group, history: v.map(round2_), avg: round2_(avg), trend: slope > avg * 0.1 ? 'Rising' : slope < -avg * 0.1 ? 'Falling' : 'Steady', budget: bud, next: proj };
  }).filter(l => l.avg || l.budget);
  const sumKind = (k, i) => round2_(lines.filter(l => l.kind === k).reduce((s, l) => s + l.next[i], 0));
  const months = next.map((m, i) => { const inc = sumKind('Income', i), out = sumKind('Expense', i) + sumKind('Savings', i) + sumKind('Debt repayment', i); return { month: m, label: monthLabel_(m), income: inc, expenses: sumKind('Expense', i), savings: sumKind('Savings', i), debt: sumKind('Debt repayment', i), left: round2_(inc - out) }; });
  return { basedOn: hist.map(monthLabel_), months, lines: lines.sort((a, b) => KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind) || b.avg - a.avg), note: 'Average of the last 3 complete months, nudged by their trend. Budgets show what you planned; the gap is where to look.' };
}

/** Avalanche (highest interest first) and snowball (smallest balance first) with an extra amount each month. */
function debtPlan_(b) {
  requirePerm_(b.token, 'money.view');
  const extra = Math.max(0, Number(b.extra) || 0);
  const txs = readTable_('Transactions');
  const debts = readTable_('Accounts').filter(a => a.Status !== 'Closed' && isDebt_(a)).map(a => ({ id: a.AccountID, name: plain_(a.Name), balance: Math.max(0, -balanceAt_(a, '', txs)), rate: num_(a.InterestRate), pay: num_(a.Instalment), color: a.Color || '' })).filter(d => d.balance > 0);
  const simulate = order => {
    const ds = debts.map(d => Object.assign({}, d, { paidOff: null, interest: 0 }));
    let month = 0, totalInterest = 0; const free0 = extra;
    while (ds.some(d => d.balance > 0.005) && month < 600) {
      month++;
      let pool = free0 + ds.filter(d => d.balance <= 0.005).reduce((s, d) => s + d.pay, 0);
      ds.forEach(d => { if (d.balance <= 0.005) return; const i = d.balance * d.rate / 1200; d.balance += i; d.interest += i; totalInterest += i; const p = Math.min(d.balance, d.pay); d.balance -= p; if (p < d.pay) pool += d.pay - p; });
      order(ds.filter(d => d.balance > 0.005)).forEach(d => { if (pool <= 0) return; const p = Math.min(pool, d.balance); d.balance -= p; pool -= p; });
      ds.forEach(d => { if (d.balance <= 0.005 && d.paidOff === null) d.paidOff = month; });
      if (month === 1 && ds.every(d => d.balance > 0.005) && ds.reduce((s, d) => s + d.pay, 0) + extra <= ds.reduce((s, d) => s + d.balance * d.rate / 1200, 0)) return { months: null, interest: null, order: [], warning: 'The instalments do not cover the interest, so these debts will not be paid off. Check the instalment and interest rate on each account.' };
    }
    const now = new Date();
    return { months: month >= 600 ? null : month, interest: round2_(totalInterest), debtFree: month >= 600 ? '' : period_(new Date(now.getFullYear(), now.getMonth() + month, 1)),
      order: ds.slice().sort((a, b) => (a.paidOff || 999) - (b.paidOff || 999)).map(d => ({ name: d.name, paidOff: d.paidOff, when: d.paidOff ? period_(new Date(now.getFullYear(), now.getMonth() + d.paidOff, 1)) : '', interest: round2_(d.interest) })) };
  };
  const missing = debts.filter(d => !d.pay).map(d => d.name);
  return { debts, extra, total: round2_(debts.reduce((s, d) => s + d.balance, 0)), monthlyPayments: round2_(debts.reduce((s, d) => s + d.pay, 0)), missing,
    avalanche: missing.length ? null : simulate(ds => ds.sort((a, b) => b.rate - a.rate || a.balance - b.balance)),
    snowball: missing.length ? null : simulate(ds => ds.sort((a, b) => a.balance - b.balance || b.rate - a.rate)) };
}

function categoryHistory_(catId, n) {
  const c = catMap_()[catId]; const txs = readTable_('Transactions');
  return monthKeys_(n, latestMonth_()).map(m => ({ month: m, label: monthLabel_(m), actual: round2_(used_(c, monthTotals_(m, txs)[catId] || 0)), budget: budgetsFor_(m)[catId] || 0 }));
}

/** Detect pairs that move money between two of your own accounts and mark both as Transfer. */
function findTransfers_(b) {
  const user = requirePerm_(b.token, 'money.edit');
  const tc = readTable_('Categories').find(c => c.Kind === 'Transfer' && c.Status !== 'Hidden');
  if (!tc) throw userError_('Add a category of kind Transfer first (for example "Between my accounts").');
  const txs = readTable_('Transactions').filter(t => t.Manual !== 'yes' && (!t.CategoryID || catMap_()[t.CategoryID] && catMap_()[t.CategoryID].Kind !== 'Transfer'));
  const used = {}, ups = {}, accs = {}; readTable_('Accounts').forEach(a => { accs[a.AccountID] = a; });
  txs.filter(t => num_(t.Amount) < 0).forEach(o => {
    if (used[o.TxID] || isClosed_(o.AccountID, period_(o.Date))) return;
    const m = txs.find(i => !used[i.TxID] && i.AccountID !== o.AccountID && Math.abs(num_(i.Amount) + num_(o.Amount)) < 0.005 && Math.abs(day_(i.Date) - day_(o.Date)) <= 3 * 86400000 && !isClosed_(i.AccountID, period_(i.Date)));
    if (!m) return;
    used[o.TxID] = used[m.TxID] = 1;
    ups[o.TxID] = { CategoryID: tc.CategoryID, RuleID: '', Flag: 'Transfer' };
    ups[m.TxID] = { CategoryID: tc.CategoryID, RuleID: '', Flag: flagFor_(m, tc, accs[m.AccountID]) };
  });
  const n = writeMany_(entity_('transactions'), ups);
  log_(user.Email, 'transfers_found', n / 2 + ' pairs', plain_(tc.Name));
  return { pairs: n / 2 };
}

Object.assign(ACTIONS, {
  previewStatement: previewStatement_,
  importStatement: importStatement_,
  undoImport: undoImport_,
  setCategory: setCategory_,
  bulkCategory: bulkCategory_,
  recategorise: recategorise_,
  createRules: createRules_,
  findTransfers: findTransfers_,
  unmapped: unmapped_,
  mapGroup: mapGroup_,
  monthReport: monthReport_,
  budgetSheet: budgetSheet_,
  saveBudgets: saveBudgets_,
  reconcile: reconcileState_,
  saveReconciliation: b => saveReconciliation_(b, ''),
  closeMonth: b => saveReconciliation_(b, 'Closed'),
  reopenMonth: b => saveReconciliation_(b, 'Open'),
  insights: insights_,
  forecast: forecast_,
  debtPlan: debtPlan_,
});

/* =====================================================================
 * Red flags: where the money went wrong this month, and what to automate.
 * ===================================================================== */
const BNPL_RE_ = /PAYFLEX|PAY ?JUST ?NOW|HAPPY ?PAY|MOBICRED|LAYBUY|SPOT ?MONEY|PAYINSTALL|FLOAT PAY/i;
const AUTO_RE_ = /\bACB\b|DEBIT ?ORDER|DEBIT ORD|DEBICHECK|NAEDO|\bD\/O\b|MAGTAPE|SCHEDULED|STOP ?ORDER|RECURRING|AUTO ?PAY/i;
function redFlags_(month, txs) {
  txs = txs || readTable_('Transactions');
  const cats = catMap_(), bud = budgetsFor_(month), tot = monthTotals_(month, txs), out = [], flagged = {};
  const prev = [1, 2, 3].map(n => monthTotals_(monthShift_(month, -n), txs)).filter(p => Object.keys(p).length);
  Object.keys(cats).forEach(id => {
    const c = cats[id]; if (c.Kind !== 'Expense' && c.Kind !== 'Debt repayment') return;
    const actual = round2_(used_(c, tot[id] || 0)), budget = round2_(bud[id] || 0);
    const avg = prev.length ? round2_(prev.reduce((s, p) => s + used_(c, p[id] || 0), 0) / prev.length) : 0, name = plain_(c.Name);
    if (budget && actual > budget * 1.02 && actual - budget >= 50) { out.push({ level: 'red', kind: 'over', categoryId: id, title: 'Over budget: ' + name, detail: zar_(actual) + ' spent of ' + zar_(budget) + ' planned', amount: round2_(actual - budget), href: '#/transactions?m=' + month + '&cat=' + encodeURIComponent(id) }); flagged[id] = 1; }
    else if (avg > 0 && actual > avg * 1.3 && actual - avg >= 200) { out.push({ level: 'amber', kind: 'up', categoryId: id, title: 'More than usual: ' + name, detail: zar_(actual) + ' this month, about ' + zar_(avg) + ' normally', amount: round2_(actual - avg), href: '#/transactions?m=' + month + '&cat=' + encodeURIComponent(id) }); flagged[id] = 1; }
    if (!flagged[id] && (c.Flag === 'Watch' || c.Flag === 'Reduce') && actual > 0) out.push({ level: 'amber', kind: 'watch', categoryId: id, watching: true, title: 'You are watching: ' + name, detail: zar_(actual) + ' spent' + (budget ? ' of a ' + zar_(budget) + ' limit' : ' (no limit set)'), amount: actual, href: '#/transactions?m=' + month + '&cat=' + encodeURIComponent(id) });
  });
  // instalments (Payflex and the like)
  const inst = {};
  txs.forEach(t => { if (period_(t.Date) !== month || num_(t.Amount) >= 0 || !BNPL_RE_.test(String(t.Description) + ' ' + String(t.Merchant || ''))) return; const k = merchantKey_(t.Description); const x = inst[k] || (inst[k] = { n: 0, total: 0, cat: t.CategoryID }); x.n++; x.total += -num_(t.Amount); });
  Object.keys(inst).forEach(k => { const x = inst[k]; out.push({ level: 'amber', kind: 'instalment', categoryId: x.cat || '', title: 'Instalments: ' + titleCase_(k), detail: x.n + ' payment' + (x.n === 1 ? '' : 's') + ' this month, ' + zar_(x.total) + '. Each is part of something already bought, so new purchases add to next month too.', amount: round2_(x.total), href: '#/transactions?m=' + month + '&q=' + encodeURIComponent(k) }); });
  // paid by hand every month → automate; paid 3+ times this month at the same amount → look at it
  const months = monthKeys_(4, month), g = {};
  txs.forEach(t => {
    const m = period_(t.Date); if (months.indexOf(m) === -1 || num_(t.Amount) >= 0) return;
    const c = cats[t.CategoryID]; if (c && (c.Kind === 'Transfer' || c.Kind === 'Ignore' || c.Kind === 'Income')) return;
    const d = String(t.Description) + ' ' + String(t.Merchant || ''); if (BNPL_RE_.test(d)) return;
    const k = merchantKey_(t.Description); const x = g[k] || (g[k] = { months: {}, count: {}, auto: false, cat: c, last: '', amount: 0, inMonth: {} });
    x.months[m] = (x.months[m] || 0) + -num_(t.Amount); x.count[m] = (x.count[m] || 0) + 1; if (AUTO_RE_.test(d)) x.auto = true;
    const dd = ymd_(t.Date); if (dd > x.last) { x.last = dd; x.amount = -num_(t.Amount); }
    if (m === month) { const a = round2_(-num_(t.Amount)); x.inMonth[a] = (x.inMonth[a] || 0) + 1; }
  });
  Object.keys(g).forEach(k => {
    const x = g[k], v = Object.keys(x.months).map(m => x.months[m]), avg = v.reduce((a, b) => a + b, 0) / (v.length || 1);
    const bill = !x.cat || x.cat.Kind !== 'Expense' || ['Food', 'Transport', 'Personal', 'Shopping', 'Lifestyle'].indexOf(x.cat.Group) === -1;
    const regular = bill && v.length >= 3 && avg >= 50 && Object.keys(x.count).every(m => x.count[m] <= 2) && v.every(n => Math.abs(n - avg) <= Math.max(30, avg * 0.2));
    if (regular && !x.auto && !(x.cat && x.cat.Flag === 'Debit order'))
      out.push({ level: 'blue', kind: 'automate', categoryId: x.cat ? x.cat.CategoryID : '', payee: titleCase_(k), amountEach: round2_(x.amount), day: Number(x.last.slice(8, 10)) || '', title: 'Paid by hand every month: ' + titleCase_(k), detail: 'About ' + zar_(avg) + ' a month. A debit order or scheduled payment in your banking app would pay it for you.', amount: round2_(avg), href: '#/expenses' });
    Object.keys(x.inMonth).forEach(a => { if (x.inMonth[a] >= 3 && Number(a) >= 20) out.push({ level: 'amber', kind: 'repeat', categoryId: x.cat ? x.cat.CategoryID : '', title: 'Paid ' + x.inMonth[a] + ' times this month: ' + titleCase_(k), detail: zar_(Number(a)) + ' each, ' + zar_(Number(a) * x.inMonth[a]) + ' in total', amount: round2_(Number(a) * x.inMonth[a]), href: '#/transactions?m=' + month + '&q=' + encodeURIComponent(k) }); });
  });
  const rank = { red: 0, amber: 1, blue: 2 };
  return out.sort((a, b) => rank[a.level] - rank[b.level] || b.amount - a.amount).slice(0, 15);
}
function flags_(b) { requirePerm_(b.token, 'money.view'); const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : period_(new Date()); return { month, label: monthLabel_(month), flags: redFlags_(month) }; }

/* =====================================================================
 * Money date: the once-a-month routine on one screen.
 * ===================================================================== */
const ROUTINE_ = [
  { key: 'import', title: 'Download and import my bank statements', repeat: 'Monthly', offset: 0, prio: 'High', notes: 'Morning of payday, before the day starts. In each banking app download last month\'s statement as CSV, then Life Ledger → Money date → Import.' },
  { key: 'review', title: 'Money date: map, tick off expenses, check red flags, close the month', repeat: 'Monthly', offset: 1, prio: 'High', notes: 'About 30 minutes. Open Money date and follow the steps from top to bottom.' },
  { key: 'list', title: 'List my fixed monthly payments (rent, data, insurance and the rest)', repeat: 'Never', days: 3, notes: 'Add each one in Monthly expenses with its amount and pay date.' },
  { key: 'auto', title: 'Set up debit orders or scheduled payments for the fixed payments', repeat: 'Never', days: 10, notes: 'In the banking app: scheduled or future-dated payments, on the day after payday, so nothing has to be sent by hand.' },
  { key: 'open', title: 'Open a separate savings account for my emergency fund', repeat: 'Never', days: 14, notes: 'A small account just for emergencies, kept apart from day-to-day money.' },
  { key: 'save', title: 'Schedule a transfer to the emergency fund on payday', repeat: 'Never', days: 21, notes: 'Pay yourself first: the saving goes out on payday, before the spending starts. Use the savings calculator for the amount.' },
];
function nextDay_(day) { const n = new Date(), d = new Date(n.getFullYear(), n.getMonth(), day); if (d.getTime() < startOfToday_()) d.setMonth(d.getMonth() + 1); return d; }
/** Sets the pay month and money date to payday, and adds the routine tasks (once each). */
function setupRoutine_(b) {
  const user = requirePerm_(b.token, 'goals.edit');
  const payday = Math.round(Number(b.payday)); if (!(payday >= 1 && payday <= 28)) throw userError_('Payday is a day from 1 to 28.');
  if (can_(user, 'settings.manage')) saveSettings_({ token: b.token, values: { month_start_day: String(payday), statement_day: String(payday) } });
  const have = readTable_('Tasks').map(t => plain_(t.Title).toLowerCase()), fund = readTable_('Goals').find(g => /emergency/i.test(plain_(g.Title)) && g.Status !== 'Done');
  const added = [];
  ROUTINE_.forEach(r => {
    if (have.indexOf(r.title.toLowerCase()) !== -1) return;
    const due = r.repeat === 'Monthly' ? nextDay_(Math.min(28, payday + r.offset)) : new Date(startOfToday_() + r.days * 864e5);
    const res = saveRecord_({ token: b.token, entity: 'tasks', data: { Title: r.title, Due: ymd_(due), Repeat: r.repeat, Priority: r.prio || 'Normal', Notes: r.notes, GoalID: (r.key === 'open' || r.key === 'save') && fund ? fund.GoalID : '' } });
    added.push(res.id);
    if (r.repeat === 'Monthly' && !BROWSER_DEMO_ON_() && setting_('calendar_reminder') !== 'no') { try { taskToCalendar_({ token: b.token, id: res.id, time: r.key === 'import' ? '07:00' : '18:00' }); } catch (e) { /* calendar is optional */ } }
  });
  return { added: added.length, payday };
}
function BROWSER_DEMO_ON_() { return typeof BROWSER_DEMO_ !== 'undefined' && BROWSER_DEMO_; }
/** Where this month's routine stands. */
function moneyDate_(b) {
  const user = requirePerm_(b.token, 'money.view');
  const now = period_(new Date());
  const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : monthShift_(now, -1);
  const txs = readTable_('Transactions'), end = monthEnd_(month), accs = readTable_('Accounts').filter(a => a.Status !== 'Closed');
  const accSt = accs.map(a => { const mine = txs.filter(t => t.AccountID === a.AccountID); const last = mine.reduce((m, t) => { const d = ymd_(t.Date); return d > m ? d : m; }, ''); return { id: a.AccountID, name: plain_(a.Name), last, upToDate: !!last && last >= ymd_(new Date(day_(end) - 5 * 864e5)), closed: isClosed_(a.AccountID, month) }; });
  const used = accSt.filter(a => a.last);
  const unmapped = txs.filter(t => !t.CategoryID && period_(t.Date) <= month).length;
  const plan = expensePlan_({ token: b.token, month }), open = plan.items.filter(i => ['Due', 'Not paid yet', 'Part paid'].indexOf(i.status) !== -1);
  const next = expensePlan_({ token: b.token, month: monthShift_(month, 1) });
  const flags = redFlags_(month, txs), marks = (() => { try { return JSON.parse(setting_('md_' + month) || '{}'); } catch (e) { return {}; } })();
  const steps = [
    { key: 'import', title: 'Statements in', done: used.length > 0 && used.every(a => a.upToDate), text: used.length ? used.filter(a => a.upToDate).length + ' of ' + used.length + ' accounts imported to the end of ' + monthLabel_(month) : 'No statements imported yet', href: '#/import', action: 'Import statements' },
    { key: 'map', title: 'Every transaction has a category', done: unmapped === 0, text: unmapped ? unmapped + ' still to map' : 'All mapped', href: '#/map', action: 'Map transactions' },
    { key: 'expenses', title: 'Expenses ticked off', done: open.length === 0, text: open.length ? open.length + ' not paid in full: ' + open.slice(0, 3).map(i => i.name).join(', ') : 'All paid', href: '#/expenses?m=' + month, action: 'Open monthly expenses' },
    { key: 'flags', title: 'Red flags looked at', done: !!marks.flags || flags.length === 0, text: flags.length ? flags.filter(f => f.level === 'red').length + ' red, ' + flags.filter(f => f.level !== 'red').length + ' to look at' : 'Nothing flagged', mark: 'flags', action: 'See red flags' },
    { key: 'close', title: 'Balances match, month closed', done: used.length > 0 && used.every(a => a.closed), text: used.filter(a => a.closed).length + ' of ' + used.length + ' accounts closed for ' + monthLabel_(month), href: '#/reconcile?m=' + month, action: 'Reconcile and close' },
    { key: 'plan', title: 'Next month planned', done: !!marks.plan, text: next.items.length + ' expenses planned for ' + next.label + ', ' + zar_(next.totals.planned) + ' of ' + zar_(next.totals.budgetIn) + ' income', href: '#/expenses?m=' + next.month, action: 'Plan ' + next.label, mark: 'plan' },
  ];
  const routine = readTable_('Tasks').filter(t => ROUTINE_.some(r => r.title.toLowerCase() === plain_(t.Title).toLowerCase())).map(t => ({ id: t.TaskID, title: plain_(t.Title), due: ymd_(t.Due), repeat: t.Repeat, done: t.Status === 'Done' }));
  return { month, label: monthLabel_(month), range: monthRange_(month), steps, done: steps.filter(s => s.done).length, accounts: accSt, flags, routine, payday: startDay_() > 1 ? startDay_() : Number(setting_('statement_day')) > 1 ? Number(setting_('statement_day')) : 20, setUp: routine.length > 0, canEdit: can_(user, 'money.edit') };
}
function markMoneyDate_(b) {
  requirePerm_(b.token, 'money.edit');
  const month = String(b.month || ''); if (!/^\d{4}-\d{2}$/.test(month)) throw userError_('Month looks like 2027-01.');
  if (['flags', 'plan'].indexOf(b.step) === -1) throw userError_('Unknown step.');
  let m = {}; try { m = JSON.parse(setting_('md_' + month) || '{}'); } catch (e) { m = {}; }
  if (b.done === false) delete m[b.step]; else m[b.step] = ymd_(new Date());
  saveSettingRaw_('md_' + month, JSON.stringify(m));
  return { ok: true };
}
Object.assign(ACTIONS, { flags: flags_, moneyDate: moneyDate_, markMoneyDate: markMoneyDate_, setupRoutine: setupRoutine_ });

/* ======================= Life.gs ======================= */
/**
 * Life Ledger: life planning. Goals are run like projects: each goal has a horizon (life vision down to this month),
 * an area of life, a measure, and tasks underneath. Tasks can repeat (weekly, monthly, quarterly, yearly): finishing
 * one creates the next. Reviews (monthly, quarterly, yearly) keep a snapshot of the money and goal figures at the time.
 *
 * Measures:
 *   Tasks completed             progress = done tasks / all tasks
 *   Number I track              progress from Start value to Target, updated by check-ins (books read, kg, marks)
 *   Money saved in an account   progress = the linked account's balance against the Target (emergency fund, deposit)
 *   Spending kept under budget  the linked category's spending each month this year against the Target per month
 *   Done / not done             0 or 100%
 */

function goalProgress_(g) {
  const tasks = readTable_('Tasks').filter(t => t.GoalID === g.GoalID);
  const done = tasks.filter(t => t.Status === 'Done').length;
  const open = tasks.filter(t => t.Status !== 'Done');
  const target = num_(g.Target), start = num_(g.StartValue);
  let progress = 0, current = num_(g.Current), detail = '';
  switch (g.Measure) {
    case 'Number I track': {
      progress = target === start ? (current >= target ? 100 : 0) : (current - start) / (target - start) * 100;
      detail = fmtNum_(current) + ' of ' + fmtNum_(target) + (g.Unit ? ' ' + plain_(g.Unit) : '');
      break;
    }
    case 'Money saved in an account': {
      const a = g.AccountID ? findRow_(entity_('accounts'), g.AccountID) : null;
      current = a ? balanceAt_(a, '') : 0;
      if (a && isDebt_(a)) { // paying off a debt: progress from the starting amount owed down to 0
        const owedNow = Math.max(0, -current), owedStart = start ? Math.abs(start) : owedNow;
        progress = owedStart ? (owedStart - owedNow) / owedStart * 100 : 100; detail = 'R' + fmtNum_(owedNow) + ' still owed';
      } else { progress = target ? (current - start) / ((target - start) || target) * 100 : 0; detail = 'R' + fmtNum_(current) + ' of R' + fmtNum_(target); }
      break;
    }
    case 'Spending kept under budget': {
      const year = Number(g.Year) || new Date().getFullYear();
      const nowM = period_(new Date());
      const txs = readTable_('Transactions');
      const first = txs.reduce((m, t) => { const k = period_(t.Date); return k && (!m || k < m) ? k : m; }, '');
      // complete months from the goal's start (or 1 January of its year) up to last month, and not before the first statement
      const from = period_(g.Start || (year + '-01-01')), end = g.Due && period_(g.Due) < nowM ? monthShift_(period_(g.Due), 1) : nowM;
      const months = []; for (let k = from; k < end && months.length < 120; k = monthShift_(k, 1)) if (first && k >= first) months.push(k);
      const c = g.CategoryID ? catMap_()[g.CategoryID] : null;
      const kept = c ? months.filter(m => used_(c, monthTotals_(m, txs)[c.CategoryID] || 0) <= target).length : 0;
      if (months.length) { progress = kept / months.length * 100; detail = kept + ' of ' + months.length + ' months at or under R' + fmtNum_(target); }
      else { const now = c ? used_(c, monthTotals_(nowM, txs)[c.CategoryID] || 0) : 0; progress = now <= target ? 100 : 0; detail = 'R' + fmtNum_(now) + ' so far this month, limit R' + fmtNum_(target); }
      break;
    }
    case 'Done / not done': progress = g.Status === 'Done' ? 100 : 0; detail = g.Status === 'Done' ? 'Done' : 'Not done yet'; break;
    default: progress = tasks.length ? done / tasks.length * 100 : (g.Status === 'Done' ? 100 : 0); detail = done + ' of ' + tasks.length + ' tasks done';
  }
  if (g.Status === 'Done') progress = 100;
  progress = Math.max(0, Math.min(100, Math.round(progress)));
  // where we should be by now, straight line from Start (or Created) to Due
  let expected = null, pace = '';
  const s = day_(g.Start || g.Created), e = day_(g.Due);
  if (s && e && e > s && g.Status !== 'Done' && g.Status !== 'Dropped' && g.Horizon !== 'Life vision') {
    expected = Math.max(0, Math.min(100, Math.round((Date.now() - s) / (e - s) * 100)));
    if (g.Measure === 'Spending kept under budget') expected = 100;
    pace = progress >= expected - 5 ? 'On pace' : progress >= expected - 20 ? 'A little behind' : 'Behind';
    if (Date.now() > e) pace = 'Past due';
  }
  const next = open.filter(t => t.Due).sort((a, b) => day_(a.Due) - day_(b.Due))[0] || open[0];
  return { Progress: progress, Expected: expected, Pace: pace, Detail: detail, CurrentValue: round2_(current), TasksDone: done, TasksOpen: open.length,
    NextTask: next ? plain_(next.Title) : '', NextDue: next ? ymd_(next.Due) : '', Children: readTable_('Goals').filter(x => x.ParentID === g.GoalID).length };
}
function fmtNum_(n) { n = Math.round(Number(n) * 100) / 100; const s = Math.abs(n).toFixed(n % 1 ? 2 : 0).split('.'); return (n < 0 ? '-' : '') + s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (s[1] ? '.' + s[1] : ''); }

/** Finishing a repeating task creates the next one. */
function repeatTask_(id, user) {
  const e = entity_('tasks'), t = findRow_(e, id);
  if (!t || !t.Repeat || t.Repeat === 'Never') return;
  const base = t.Due ? new Date(day_(t.Due)) : new Date();
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  if (t.Repeat === 'Daily') { d.setDate(d.getDate() + 1); const t0 = new Date(); t0.setHours(0, 0, 0, 0); if (d.getTime() <= t0.getTime()) { d.setTime(t0.getTime()); d.setDate(d.getDate() + 1); } }
  if (t.Repeat === 'Weekly') d.setDate(d.getDate() + 7);
  if (t.Repeat === 'Monthly') d.setMonth(d.getMonth() + 1);
  if (t.Repeat === 'Quarterly') d.setMonth(d.getMonth() + 3);
  if (t.Repeat === 'Yearly') d.setFullYear(d.getFullYear() + 1);
  const g = t.GoalID ? findRow_(entity_('goals'), t.GoalID) : null;
  if (g && (g.Status === 'Done' || g.Status === 'Dropped')) return;
  if (g && g.Due && day_(g.Due) < d.getTime()) return; // the goal ends before the next one
  const nid = nextId_(e.prefix), now = new Date();
  withLock_(() => sheet_('Tasks').appendRow(TABS.Tasks.map(h => nz_(({ TaskID: nid, Created: now, GoalID: t.GoalID, Title: t.Title, Due: ymd_(d), Repeat: t.Repeat, Status: 'To do', Priority: t.Priority, Notes: t.Notes, CreatedBy: user ? user.Email : '', Updated: now, Demo: t.Demo })[h]))));
  log_(user ? user.Email : 'system', 'task_repeated', nid, plain_(t.Title) + ' due ' + ymd_(d));
}
function nz_(v) { return v === undefined || v === null ? '' : v; }

/** Quick status change from the board or the checklist. */
function setTaskStatus_(b) {
  const user = requirePerm_(b.token, 'goals.edit');
  if (TASK_STATUSES.indexOf(b.status) === -1) throw userError_('Choose a status.');
  return saveRecord_({ token: b.token, entity: 'tasks', data: { id: b.id, Status: b.status } });
}
function addCheckIn_(b) {
  requirePerm_(b.token, 'goals.edit');
  return saveRecord_({ token: b.token, entity: 'checkIns', data: { GoalID: b.goalId, Date: b.date || ymd_(new Date()), Value: b.value, Note: b.note || '' } });
}

/** The year on one page: goals by area with progress, and the tasks month by month. */
function yearPlan_(b) {
  const user = requirePerm_(b.token, 'goals.view');
  const now = new Date(), year = Number(b.year) || (now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear()); // in December, plan next year
  const goals = readTable_('Goals').filter(g => g.Status !== 'Dropped' && (Number(g.Year) === year || (!g.Year && (ymd_(g.Due).slice(0, 4) === String(year) || g.Horizon === 'Life vision' || g.Horizon === 'Long term (3-5 years)'))));
  const ids = goals.map(g => g.GoalID);
  const tasks = readTable_('Tasks').filter(t => (ids.indexOf(t.GoalID) !== -1 || !t.GoalID) && ymd_(t.Due).slice(0, 4) === String(year));
  const areas = AREAS.map(a => ({ area: a, color: AREA_COLORS[a], goals: goals.filter(g => g.Area === a).map(g => view_('goals', g, user)) })).filter(a => a.goals.length);
  const months = []; for (let m = 1; m <= 12; m++) { const k = year + '-' + ('0' + m).slice(-2); months.push({ month: k, label: monthLabel_(k), tasks: tasks.filter(t => calPeriod_(t.Due) === k).map(t => view_('tasks', t, user)) }); }
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'].map(q => ({ quarter: q, goals: goals.filter(g => g.Quarter === q).map(g => ({ id: g.GoalID, title: plain_(g.Title), status: g.Status })) }));
  const all = goals.filter(g => g.Horizon !== 'Life vision').map(g => goalProgress_(g).Progress);
  return { year, theme: setting_('year_theme'), areas, months, quarters, overall: all.length ? Math.round(all.reduce((s, x) => s + x, 0) / all.length) : 0,
    counts: { goals: goals.length, done: goals.filter(g => g.Status === 'Done').length, tasksDone: tasks.filter(t => t.Status === 'Done').length, tasksTotal: tasks.length } };
}

/** Starts next year from this one: copies the yearly goals still open (and their repeating tasks) as drafts. */
function rollYear_(b) {
  const user = requirePerm_(b.token, 'goals.edit');
  const from = Number(b.from), to = from + 1;
  if (!(from > 2000)) throw userError_('Choose the year to carry forward.');
  const ids = (Array.isArray(b.goalIds) ? b.goalIds : []).map(String);
  const src = readTable_('Goals').filter(g => Number(g.Year) === from && ids.indexOf(String(g.GoalID)) !== -1);
  if (!src.length) throw userError_('Choose the goals to carry into ' + to + '.');
  const gE = entity_('goals'), out = [];
  src.forEach(g => {
    const nid = nextId_(gE.prefix), now = new Date();
    const shift = d => { if (!d) return ''; const x = new Date(day_(d)); x.setFullYear(x.getFullYear() + 1); return ymd_(x); };
    withLock_(() => sheet_('Goals').appendRow(TABS.Goals.map(h => nz_(Object.assign({}, g, { GoalID: nid, Created: now, Year: to, Start: shift(g.Start) || to + '-01-01', Due: shift(g.Due), Status: 'Not started', Current: g.Measure === 'Number I track' ? g.StartValue : g.Current, Updated: now, Notes: 'Carried forward from ' + g.GoalID + ' (' + from + ').' })[h]))));
    readTable_('Tasks').filter(t => t.GoalID === g.GoalID && t.Repeat && t.Repeat !== 'Never' && t.Status !== 'Done').forEach(t => {
      const tid = nextId_('TSK-');
      withLock_(() => sheet_('Tasks').appendRow(TABS.Tasks.map(h => nz_(({ TaskID: tid, Created: now, GoalID: nid, Title: t.Title, Due: shift(t.Due) || to + '-01-31', Repeat: t.Repeat, Status: 'To do', Priority: t.Priority, Notes: t.Notes, CreatedBy: user.Email, Updated: now })[h]))));
    });
    out.push(nid);
  });
  log_(user.Email, 'year_carried_forward', String(to), out.length + ' goals');
  return { created: out };
}

/** Figures for a review period: money, goals and tasks. Stored as the review's snapshot when it is finished. */
function reviewData_(type, period, user) {
  const p = String(period || '').replace(/^'/, '');
  let months = [];
  if (type === 'Monthly') months = [p];
  else if (type === 'Quarterly') { const y = p.slice(0, 4), q = Number(p.slice(-1)); months = [1, 2, 3].map(i => y + '-' + ('0' + ((q - 1) * 3 + i)).slice(-2)); }
  else for (let m = 1; m <= 12; m++) months.push(p.slice(0, 4) + '-' + ('0' + m).slice(-2));
  const from = monthStart_(months[0]), to = monthEnd_(months[months.length - 1]);
  const out = { type, period: p, from, to };
  if (!user || can_(user, 'money.view')) {
    const txs = readTable_('Transactions');
    const sums = months.map(m => monthSummary_(m, txs));
    const add = k => round2_(sums.reduce((s, x) => s + x[k], 0));
    const nw = netWorthSeries_([monthShift_(months[0], -1), months[months.length - 1]]);
    out.money = { income: add('income'), expenses: add('expenses'), savings: add('savings'), debt: add('debt'), left: add('left'),
      savingsRate: add('income') ? Math.round(add('savings') / add('income') * 1000) / 10 : 0, netWorthStart: nw[0].net, netWorthEnd: nw[1].net, netWorthChange: round2_(nw[1].net - nw[0].net) };
    const cats = catMap_(), over = [];
    months.forEach(m => { const t = monthTotals_(m, txs), bud = budgetsFor_(m); Object.keys(bud).forEach(id => { const c = cats[id]; if (c && c.Kind === 'Expense' && used_(c, t[id] || 0) > bud[id]) over.push(plain_(c.Name)); }); });
    const counts = {}; over.forEach(n => { counts[n] = (counts[n] || 0) + 1; });
    out.money.overBudget = Object.keys(counts).map(n => ({ name: n, months: counts[n] })).sort((a, b) => b.months - a.months).slice(0, 8);
  }
  if (!user || can_(user, 'goals.view')) {
    const inP = d => { const s = ymd_(d); return s && s >= from && s <= to; };
    const tasks = readTable_('Tasks');
    out.tasks = { done: tasks.filter(t => t.Status === 'Done' && inP(t.Completed)).map(t => plain_(t.Title)).slice(0, 40), missed: tasks.filter(t => t.Status !== 'Done' && inP(t.Due) && day_(t.Due) < startOfToday_()).map(t => plain_(t.Title)).slice(0, 40) };
    out.goals = readTable_('Goals').filter(g => g.Status !== 'Dropped' && g.Horizon !== 'Life vision').map(g => { const pr = goalProgress_(g); return { title: plain_(g.Title), area: g.Area, status: g.Status, progress: pr.Progress, pace: pr.Pace }; });
    out.goalsDone = readTable_('Goals').filter(g => g.Status === 'Done' && inP(g.Updated)).map(g => plain_(g.Title));
  }
  return out;
}
/** Opens (or prepares) the review for a period with the figures filled in. */
function reviewPrepare_(b) {
  const user = requirePerm_(b.token, 'goals.view');
  const type = REVIEW_TYPES.indexOf(b.type) !== -1 ? b.type : 'Monthly';
  const now = new Date();
  const lastMonth = monthShift_(period_(now), -1);
  const period = String(b.period || (type === 'Monthly' ? lastMonth : type === 'Quarterly' ? lastMonth.slice(0, 4) + '-Q' + Math.ceil(Number(lastMonth.slice(5)) / 3) : String(now.getMonth() < 2 ? now.getFullYear() - 1 : now.getFullYear())));
  const existing = readTable_('Reviews').find(r => r.Type === type && plain_(r.Period) === period);
  return { type, period, existing: existing ? view_('reviews', existing, user) : null, data: reviewData_(type, period, user),
    prompts: { Wins: 'What went well? What am I proud of?', Lessons: 'What did not work, and what did it teach me?', Focus: 'The 3 things that matter most next ' + (type === 'Monthly' ? 'month' : type === 'Quarterly' ? 'quarter' : 'year') + '.',
      MoneyNotes: 'Where did the money go? One change for next time.', Gratitude: 'Three things I am grateful for.' } };
}

Object.assign(ACTIONS, {
  setTaskStatus: setTaskStatus_,
  addCheckIn: addCheckIn_,
  yearPlan: yearPlan_,
  rollYear: rollYear_,
  reviewPrepare: reviewPrepare_,
});

/* ======================= Alerts.gs ======================= */
/* =====================================================================
 * Life Ledger: dashboard, reports (charts + tables + CSV) and the bell.
 * ===================================================================== */

function dashboard_(b) {
  const user = requireUser_(b.token);
  const C = p => can_(user, p);
  const now = new Date(), today = startOfToday_(), todayS = ymd_(now);
  const out = { name: setting_('owner_name'), theme: setting_('year_theme'), kpis: {}, charts: {}, attention: [], actions: [], today: todayS };
  if (C('money.view')) {
    const txs = readTable_('Transactions');
    const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : period_(now);
    const prevM = monthShift_(month, -1);
    out.month = month; out.monthLabel = monthLabel_(month); out.months = dataMonths_();
    const s = monthSummary_(month, txs), p = monthSummary_(prevM, txs);
    const rep = monthReport_({ token: b.token, month });
    const exp = rep.lines.filter(l => l.kind === 'Expense');
    const budgetExp = round2_(exp.reduce((a, l) => a + l.budget, 0));
    // 1. where do I stand: assets, liabilities, net worth at month end, and the month before
    const nw = netWorthSeries_([prevM, month]);
    Object.assign(out.kpis, { netWorth: nw[1].net, netWorthPrev: nw[0].net, netWorthChange: round2_(nw[1].net - nw[0].net),
      netWorthPct: nw[0].net ? Math.round((nw[1].net - nw[0].net) / Math.abs(nw[0].net) * 1000) / 10 : 0,
      assets: nw[1].assets, liabilities: nw[1].debts, spent: s.expenses, prevSpent: p.expenses, budgetSpend: budgetExp,
      spendVsBudgetPct: budgetExp ? Math.round((s.expenses - budgetExp) / budgetExp * 1000) / 10 : 0,
      budgetUsedPct: budgetExp ? Math.round(s.expenses / budgetExp * 100) : 0, income: s.income, saved: s.savings, left: s.left, savingsRate: s.savingsRate });
    // 2. spending against budget per group
    const groups = {};
    exp.forEach(l => { const g = groups[l.group] || (groups[l.group] = { name: l.group, actual: 0, budget: 0 }); g.actual += l.actual; g.budget += l.budget; });
    if (rep.uncategorised.amount) groups['Not mapped yet'] = { name: 'Not mapped yet', actual: rep.uncategorised.amount, budget: 0 };
    out.budgetGroups = Object.keys(groups).map(k => ({ name: k, actual: round2_(groups[k].actual), budget: round2_(groups[k].budget), pct: groups[k].budget ? Math.round(groups[k].actual / groups[k].budget * 100) : null }))
      .filter(g => g.actual || g.budget).sort((a, c) => c.budget - a.budget || c.actual - a.actual);
    // money flow for the small chart
    out.charts.flow = monthKeys_(6, month).map(k => { const x = monthSummary_(k, txs); return { k, label: monthLabel_(k), income: Math.round(x.income), spent: Math.round(x.expenses), saved: Math.round(x.savings + x.debt) }; });
    // 3. what needs my attention
    const accs = readTable_('Accounts').filter(a => a.Status !== 'Closed');
    const recMonth = month < period_(now) ? month : prevM;
    const notRec = accs.filter(a => txs.some(t => t.AccountID === a.AccountID && period_(t.Date) === recMonth) && !isClosed_(a.AccountID, recMonth));
    if (notRec.length) out.attention.push({ kind: 'reconcile', icon: 'alert', text: notRec.length + ' account' + (notRec.length === 1 ? '' : 's') + ' not yet reconciled for ' + monthLabel_(recMonth), href: '#/reconcile?m=' + recMonth });
    const unc = txs.filter(t => !t.CategoryID);
    if (unc.length) out.attention.push({ kind: 'map', icon: 'tag', text: unc.length + ' unmapped transaction' + (unc.length === 1 ? '' : 's') + ' (' + zar_(Math.abs(unc.reduce((a, t) => a + num_(t.Amount), 0))) + ')', href: '#/map' });
    const up = upcoming_(30);
    const pays = up.filter(x => x.kind === 'payment' && day_(x.date) <= today + 14 * 864e5);
    if (pays.length) out.attention.push({ kind: 'payments', icon: 'money', text: 'Upcoming payments in the next 14 days (' + zar_(pays.reduce((a, x) => a + x.amount, 0)) + ')', href: '#/calendar' });
    const over = rep.lines.filter(l => l.status === 'Over' && l.kind === 'Expense');
    if (over.length) out.attention.push({ kind: 'budget', icon: 'alert', text: over.length + ' categor' + (over.length === 1 ? 'y' : 'ies') + ' over budget: ' + over.slice(0, 3).map(l => l.name).join(', '), href: '#/month?m=' + month });
    out.upcomingMoney = up;
    out.statementDay = statementDayInfo_();
    const end = new Date(monthEnd_(month) + 'T00:00:00');
    out.flags = redFlags_(month, txs);
    out.range = monthRange_(month);
    out.thisMonth = { label: monthLabel_(month), range: monthRange_(month), reconciled: accs.length > 0 && !accs.some(a => txs.some(t => t.AccountID === a.AccountID && period_(t.Date) === month) && !isClosed_(a.AccountID, month)),
      daysToEnd: Math.max(0, Math.round((end.getTime() - today) / 864e5)) };
    if (notRec.length) out.actions.push({ text: 'Reconcile ' + notRec.map(a => plain_(a.Name)).slice(0, 2).join(' and '), href: '#/reconcile?m=' + recMonth });
    if (unc.length) out.actions.push({ text: 'Map ' + unc.length + ' unmapped transaction' + (unc.length === 1 ? '' : 's'), href: '#/map' });
    pays.slice(0, 2).forEach(x => out.actions.push({ text: 'Make sure ' + zar_(x.amount) + ' is there for ' + x.name, href: '#/calendar', due: x.date, soon: day_(x.date) - today <= 2 * 864e5 }));
  }
  if (C('goals.view')) {
    const goals = readTable_('Goals').filter(g => g.Status !== 'Done' && g.Status !== 'Dropped' && g.Horizon !== 'Life vision');
    const prog = goals.map(g => Object.assign({ id: g.GoalID, title: plain_(g.Title), area: g.Area, horizon: g.Horizon, due: ymd_(g.Due), color: g.Color || AREA_COLORS[g.Area] || '' }, goalProgress_(g)));
    out.goals = prog.slice().sort((a, c) => (c.Progress - a.Progress)).slice(0, 5);
    const behind = prog.filter(g => g.Pace === 'Behind' || g.Pace === 'Past due' || g.Pace === 'A little behind');
    Object.assign(out.kpis, { goalsActive: goals.length, goalsBehind: behind.length, goalsOnTrack: goals.length - behind.length });
    if (behind.length) out.attention.push({ kind: 'goals', icon: 'target', text: behind.length + ' goal' + (behind.length === 1 ? '' : 's') + ' behind pace', href: '#/goals' });
    const tasks = readTable_('Tasks').filter(t => t.Status !== 'Done');
    const dueBy = n => tasks.filter(t => t.Due && day_(t.Due) < today + n * 864e5);
    const eom = new Date(now.getFullYear(), now.getMonth() + 1, 1).getTime();
    out.next = { today: dueBy(1).length, week: dueBy(7).length, month: tasks.filter(t => t.Due && day_(t.Due) < eom).length, late: tasks.filter(t => t.Due && day_(t.Due) < today).length };
    out.kpis.tasksWeek = out.next.week; out.kpis.tasksLate = out.next.late;
    out.tasks = dueBy(7).sort((a, c) => day_(a.Due) - day_(c.Due)).slice(0, 12).map(t => view_('tasks', t, user));
    dueBy(3).sort((a, c) => day_(a.Due) - day_(c.Due)).slice(0, 4).forEach(t => out.actions.push({ text: plain_(t.Title), taskId: t.TaskID, due: ymd_(t.Due), soon: day_(t.Due) < today + 864e5 }));
    behind.slice(0, 1).forEach(g => out.actions.push({ text: 'Update progress: ' + g.title, href: '#/goals/' + g.id }));
    const lastMonth = monthShift_(period_(now), -1);
    if (!readTable_('Reviews').some(r => r.Type === 'Monthly' && plain_(r.Period) === lastMonth && r.Status === 'Done')) out.actions.push({ text: 'Review ' + monthLabel_(lastMonth), href: '#/review?type=Monthly&period=' + lastMonth });
    if (now.getDay() >= 5 || now.getDay() === 0) out.actions.push({ text: 'Plan next week\'s priorities', href: '#/tasks' });
  }
  out.upcoming = upcomingDates_(user, 21).slice(0, 8);
  out.names = namesMap_(user); out.colors = colorsMap_();
  return out;
}

/** Payments and income that come back every month, with the next expected date (from the last 4 months of statements). */
function upcoming_(days) {
  const txs = readTable_('Transactions'), cats = catMap_(), today = startOfToday_(), end = today + days * 864e5;
  const months = monthKeys_(4, latestMonth_()), g = {};
  txs.forEach(t => {
    const m = period_(t.Date); if (months.indexOf(m) === -1) return;
    const c = cats[t.CategoryID]; if (c && (c.Kind === 'Transfer' || c.Kind === 'Ignore')) return;
    const k = merchantKey_(t.Description) + (num_(t.Amount) > 0 ? '|in' : '|out');
    const x = g[k] || (g[k] = { name: titleCase_(merchantKey_(t.Description)), months: {}, last: '', amount: 0, income: num_(t.Amount) > 0, cat: c });
    x.months[m] = (x.months[m] || 0) + Math.abs(num_(t.Amount)); const d = ymd_(t.Date); if (d > x.last) { x.last = d; x.amount = Math.abs(num_(t.Amount)); }
  });
  const out = [], plannedCats = {};
  [period_(new Date(today)), monthShift_(period_(new Date(today)), 1)].forEach(m => expensesFor_(m).forEach(e => {
    plannedCats[e.x.CategoryID] = 1; const day = e.day; if (!day || !e.amount || e.marked) return;
    const d = new Date(cycleDate_(m, day) + 'T00:00:00');
    if (d.getTime() >= today && d.getTime() <= end) out.push({ date: ymd_(d), name: plain_(e.x.Name), amount: round2_(e.amount), kind: 'payment' });
  }));
  Object.keys(g).forEach(k => {
    const x = g[k]; if (!x.income && x.cat && plannedCats[x.cat.CategoryID]) return; const vals = Object.keys(x.months).map(m => x.months[m]); if (vals.length < 3) return;
    const avg = vals.reduce((a, v) => a + v, 0) / vals.length; if (!vals.every(v => Math.abs(v - avg) <= Math.max(30, avg * 0.2))) return;
    if (!x.income && !(x.cat && (x.cat.Flag === 'Debit order' || x.cat.Kind === 'Debt repayment' || x.cat.Kind === 'Savings' || x.cat.Group === 'Subscriptions' || x.cat.Group === 'Housing'))) return;
    const ld = new Date(day_(x.last)); let nd = new Date(ld.getFullYear(), ld.getMonth() + 1, ld.getDate());
    while (nd.getTime() < today) nd = new Date(nd.getFullYear(), nd.getMonth() + 1, ld.getDate());
    if (nd.getTime() > end) return;
    out.push({ date: ymd_(nd), name: x.income && x.cat && x.cat.Kind === 'Income' ? plain_(x.cat.Name) + ' (' + x.name + ')' : x.name, amount: round2_(avg), kind: x.income ? 'income' : 'payment' });
  });
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

/** Everything with a date coming up: Google Calendar events, tasks, goal deadlines, the money date, expected payments and income. */
function upcomingDates_(user, days, fromDate) {
  const from = fromDate ? day_(fromDate) : startOfToday_(), to = from + days * 864e5, out = [];
  const inR = d => { const t = day_(d); return t >= from && t < to; };
  if (can_(user, 'money.view')) {
    upcoming_(days + Math.round((from - startOfToday_()) / 864e5)).filter(x => inR(x.date)).forEach(x => out.push({ date: x.date, title: x.name, kind: x.kind, amount: x.amount, href: '#/insights' }));
    const sd = Math.max(1, Math.min(28, Number(setting_('statement_day')) || 1));
    for (let t = new Date(from); t.getTime() < to; t.setDate(t.getDate() + 1)) if (t.getDate() === sd) out.push({ date: ymd_(t), title: 'Monthly money date', kind: 'moneydate', href: '#/import' });
  }
  if (can_(user, 'goals.view')) {
    readTable_('Tasks').filter(t => t.Status !== 'Done' && t.Due && inR(t.Due)).forEach(t => out.push({ date: ymd_(t.Due), title: plain_(t.Title), kind: 'task', href: '#/tasks/' + t.TaskID, id: t.TaskID, repeat: t.Repeat }));
    readTable_('Goals').filter(g => g.Status !== 'Done' && g.Status !== 'Dropped' && g.Due && inR(g.Due)).forEach(g => out.push({ date: ymd_(g.Due), title: 'Goal due: ' + plain_(g.Title), kind: 'goal', href: '#/goals/' + g.GoalID }));
  }
  calendarEvents_(new Date(from), new Date(to)).forEach(e => out.push(e));
  const order = { moneydate: 0, income: 1, payment: 2, event: 3, goal: 4, task: 5 };
  return out.sort((a, b) => a.date.localeCompare(b.date) || String(a.time || '').localeCompare(String(b.time || '')) || order[a.kind] - order[b.kind]);
}
/** Events from your own Google Calendar (the default calendar), read only. Life Ledger's own money-date events are skipped. */
function calendarEvents_(from, to) {
  if (String(setting_('show_google_calendar')).toLowerCase() === 'no') return [];
  try {
    return CalendarApp.getDefaultCalendar().getEvents(from, to).filter(e => !/^Life Ledger:/.test(e.getTitle())).slice(0, 200).map(e => {
      const st = e.getStartTime(), all = e.isAllDayEvent();
      return { date: ymd_(st), time: all ? '' : ('0' + st.getHours()).slice(-2) + ':' + ('0' + st.getMinutes()).slice(-2), title: String(e.getTitle() || '(no title)').slice(0, 120), kind: 'event', where: String(e.getLocation ? e.getLocation() || '' : '').slice(0, 80) };
    });
  } catch (e) { return []; }
}
/** The Calendar page: one month (or any range) of everything dated. */
function calendar_(b) {
  const user = requireUser_(b.token);
  const month = /^\d{4}-\d{2}$/.test(String(b.month || '')) ? String(b.month) : period_(new Date());
  const first = new Date(Number(month.slice(0, 4)), Number(month.slice(5)) - 1, 1), last = new Date(first.getFullYear(), first.getMonth() + 1, 0);
  const days = Math.round((last.getTime() - first.getTime()) / 864e5) + 1;
  let connected = true; try { CalendarApp.getDefaultCalendar(); } catch (e) { connected = false; }
  return { month, label: monthLabel_(month), items: upcomingDates_(user, days, ymd_(first)), googleConnected: connected && String(setting_('show_google_calendar')).toLowerCase() !== 'no' };
}
/** Puts a task in Google Calendar (08:00, 30 minutes, reminder at the time; repeating tasks repeat there too). */
function taskToCalendar_(b) {
  const user = requirePerm_(b.token, 'goals.edit');
  const e = entity_('tasks'), t = mustFind_(e, b.id);
  if (!t.Due) throw userError_('Give the task a date first.');
  const tm = String(b.time || '08:00').split(':').map(Number);
  const d = new Date(day_(t.Due)); const start = new Date(d.getFullYear(), d.getMonth(), d.getDate(), tm[0] || 8, tm[1] || 0), end = new Date(start.getTime() + 30 * 60000);
  try {
    const cal = CalendarApp.getDefaultCalendar();
    if (t.CalEventID) { try { const old = cal.getEventSeriesById(t.CalEventID); if (old) old.deleteEventSeries(); } catch (x) { /* gone */ } }
    let ev;
    const rule = { Daily: r => r.addDailyRule(), Weekly: r => r.addWeeklyRule(), Monthly: r => r.addMonthlyRule(), Quarterly: r => r.addMonthlyRule().interval(3), Yearly: r => r.addYearlyRule() }[t.Repeat];
    if (rule) ev = cal.createEventSeries(plain_(t.Title), start, end, rule(CalendarApp.newRecurrence()), { description: 'From Life Ledger' + (t.GoalID ? ' · goal: ' + plain_((findRow_(entity_('goals'), t.GoalID) || {}).Title || '') : '') });
    else ev = cal.createEvent(plain_(t.Title), start, end, { description: 'From Life Ledger' });
    try { ev.addPopupReminder(0); } catch (x) { /* default reminders */ }
    writeCell_(e, t.TaskID, 'CalEventID', ev.getId());
    log_(user.Email, 'task_in_calendar', t.TaskID, plain_(t.Title));
    return { added: true };
  } catch (x) { if (x && x.userMessage) throw x; throw userError_('Could not reach Google Calendar. Run setup once from the Sheet to allow it.'); }
}

/** The monthly money date: when it is, and what is still to do for last month. */
function statementDayInfo_() {
  const day = Math.max(1, Math.min(28, Number(setting_('statement_day')) || 1));
  const now = new Date(); let next = new Date(now.getFullYear(), now.getMonth(), day);
  if (next.getTime() < startOfToday_()) next = new Date(now.getFullYear(), now.getMonth() + 1, day);
  return { day, next: ymd_(next), daysAway: Math.round((next.getTime() - startOfToday_()) / 864e5) };
}

/** Reports for the Reports page. Each section has a chart hint and a table; the browser draws them and makes the CSV. */
function report_(b) {
  const user = requirePerm_(b.token, 'reports.view');
  const C = p => can_(user, p);
  const endM = /^\d{4}-\d{2}$/.test(String(b.to || '')) ? String(b.to) : latestMonth_();
  const n = Math.max(3, Math.min(24, Number(b.months) || 12));
  const months = monthKeys_(n, endM);
  const out = { from: months[0], to: endM, generated: iso_(new Date()), sections: [] };
  if (C('money.view')) {
    const txs = readTable_('Transactions'), cats = catMap_();
    const sums = months.map(m => monthSummary_(m, txs));
    out.sections.push({ id: 'flow', title: 'Income, spending and saving by month', chart: 'bars', money: true, columns: ['Month', 'Income', 'Spending', 'Saved', 'Debt repaid', 'Left over'],
      rows: sums.map(s => [monthLabel_(s.month), s.income, s.expenses, s.savings, s.debt, s.left]), totals: ['Total', round2_(sums.reduce((a, s) => a + s.income, 0)), round2_(sums.reduce((a, s) => a + s.expenses, 0)), round2_(sums.reduce((a, s) => a + s.savings, 0)), round2_(sums.reduce((a, s) => a + s.debt, 0)), round2_(sums.reduce((a, s) => a + s.left, 0))] });
    out.sections.push({ id: 'savingsRate', title: 'Savings rate by month (%)', chart: 'line', columns: ['Month', 'Savings rate %', 'Target %'], rows: sums.map(s => [monthLabel_(s.month), s.savingsRate, Number(setting_('savings_target_pct')) || 0]) });
    const nw = netWorthSeries_(months);
    out.sections.push({ id: 'netWorth', title: 'Net worth', chart: 'line', money: true, columns: ['Month', 'Net worth', 'What you own', 'What you owe'], rows: nw.map(x => [monthLabel_(x.month), x.net, x.assets, x.debts]) });
    const groupT = {}; GROUPS.forEach(g => { groupT[g] = months.map(() => 0); });
    months.forEach((m, i) => { const t = monthTotals_(m, txs); Object.keys(t).forEach(id => { const c = cats[id]; if (!c || c.Kind !== 'Expense') return; groupT[c.Group][i] += -t[id]; }); });
    const gRows = GROUPS.filter(g => groupT[g].some(v => v)).map(g => [g].concat(groupT[g].map(round2_)).concat([round2_(groupT[g].reduce((a, v) => a + v, 0))]));
    out.sections.push({ id: 'groups', title: 'Spending by group', chart: 'stacked', money: true, columns: ['Group'].concat(months.map(monthLabel_)).concat(['Total']), rows: gRows });
    const catRows = readTable_('Categories').filter(c => c.Kind === 'Expense').map(c => {
      const v = months.map(m => used_(c, monthTotals_(m, txs)[c.CategoryID] || 0)); const tot = v.reduce((a, x) => a + x, 0);
      return [plain_(c.Name), c.Group, round2_(tot), round2_(tot / months.length), c.Budget === '' ? '' : num_(c.Budget)];
    }).filter(r => r[2]).sort((a, c) => c[2] - a[2]);
    out.sections.push({ id: 'categories', title: 'Spending per category', chart: 'hbar', money: true, columns: ['Category', 'Group', 'Total', 'Average a month', 'Usual budget'], rows: catRows });
    const merch = {}; txs.forEach(t => { if (months.indexOf(period_(t.Date)) === -1 || num_(t.Amount) >= 0) return; const c = cats[t.CategoryID]; if (c && c.Kind !== 'Expense') return; const k = plain_(t.Merchant) || titleCase_(merchantKey_(t.Description)); const x = merch[k] || (merch[k] = [k, 0, 0]); x[1]++; x[2] += -num_(t.Amount); });
    out.sections.push({ id: 'merchants', title: 'Where the money went (top 20 payees)', chart: 'hbar', money: true, valueCol: 2, columns: ['Payee', 'Times', 'Total'], rows: Object.keys(merch).map(k => [merch[k][0], merch[k][1], round2_(merch[k][2])]).sort((a, c) => c[2] - a[2]).slice(0, 20) });
    const needs = sums.map(s => [monthLabel_(s.month), s.income ? Math.round(s.needs / s.income * 100) : 0, s.income ? Math.round(s.wants / s.income * 100) : 0, s.income ? Math.round((s.savings + s.debt) / s.income * 100) : 0]);
    out.sections.push({ id: 'rule503020', title: 'Needs, wants and saving as % of income (50/30/20)', chart: 'stackedCols', columns: ['Month', 'Needs %', 'Wants %', 'Saving and debt %'], rows: needs });
    out.sections.push({ id: 'accounts', title: 'Accounts', chart: 'none', money: true, columns: ['Account', 'Bank', 'Type', 'Balance', 'Last statement', 'Transactions'],
      rows: readTable_('Accounts').filter(a => a.Status !== 'Closed').map(a => { const s = accountState_(a); return [plain_(a.Name), a.Bank, a.Type, s.Balance, s.LastStatement, s.TxCount]; }) });
  }
  if (C('goals.view')) {
    const goals = readTable_('Goals').filter(g => g.Status !== 'Dropped' && g.Horizon !== 'Life vision');
    out.sections.push({ id: 'goals', title: 'Goals: progress against where you should be', chart: 'progress', columns: ['Goal', 'Area', 'Horizon', 'Progress %', 'Expected %', 'Pace', 'Status', 'Due'],
      rows: goals.map(g => { const p = goalProgress_(g); return [plain_(g.Title), g.Area, g.Horizon, p.Progress, p.Expected === null ? '' : p.Expected, p.Pace, g.Status, ymd_(g.Due)]; }) });
    const area = {}; goals.forEach(g => { const a = area[g.Area] || (area[g.Area] = [g.Area, 0, 0, 0]); a[1]++; if (g.Status === 'Done') a[2]++; a[3] += goalProgress_(g).Progress; });
    out.sections.push({ id: 'areas', title: 'Goals by area of life', chart: 'hbar', valueCol: 3, columns: ['Area', 'Goals', 'Done', 'Average progress %'], rows: Object.keys(area).map(k => [k, area[k][1], area[k][2], Math.round(area[k][3] / area[k][1])]) });
    const tasks = readTable_('Tasks');
    out.sections.push({ id: 'tasks', title: 'Tasks finished and due by month', chart: 'bars', columns: ['Month', 'Finished', 'Due', 'Still open'], rows: months.map(m => [monthLabel_(m), tasks.filter(t => t.Status === 'Done' && period_(t.Completed) === m).length, tasks.filter(t => period_(t.Due) === m).length, tasks.filter(t => period_(t.Due) === m && t.Status !== 'Done').length]) });
  }
  // money columns as indexes (the browser formats those as rands)
  out.sections.forEach(sec => { if (sec.money === true) sec.money = sec.columns.map((c, i) => i).filter(i => i > 0 && !/Times|Transactions|%|Last statement|Bank|Type|Group/.test(sec.columns[i])); else if (!sec.money) sec.money = []; });
  return out;
}

/** The bell: what needs attention now. Stable keys let the browser tell new items from seen ones. */
function alerts_(b) {
  const user = requireUser_(b.token);
  const C = p => can_(user, p), out = [];
  const t = v => { const d = v instanceof Date ? v : new Date(v); return isNaN(d) ? '' : iso_(d); };
  const push = o => out.push(Object.assign({ priority: 'normal' }, o));
  const today = startOfToday_();
  if (C('money.view')) {
    const sd = statementDayInfo_();
    if (sd.daysAway <= 1) push({ key: 'statementday:' + sd.next, kind: 'money', icon: 'calendar', priority: 'high', title: sd.daysAway === 0 ? 'Statement day is today' : 'Statement day is tomorrow',
      text: 'Download this month\'s statements into your statements folder, then import, sort and close the month.', time: t(sd.next), href: '#/import', action: 'Start' });
    const unc = readTable_('Transactions').filter(x => !x.CategoryID);
    if (unc.length) push({ key: 'uncat:' + unc.length, kind: 'money', icon: 'tag', title: unc.length + ' transaction' + (unc.length === 1 ? '' : 's') + ' to sort', text: 'Give them a category. Choosing "always" teaches Life Ledger the payee for next month.', time: t(new Date()), href: '#/map', action: 'Map' });
    const month = latestMonth_(), rep = monthReport_({ token: b.token, month });
    rep.lines.filter(l => l.kind === 'Expense' && l.status === 'Over').forEach(l => push({ key: 'over:' + month + ':' + l.id, kind: 'budget', icon: 'alert', title: l.name + ' is over budget',
      text: zar_(l.actual) + ' of ' + zar_(l.budget) + ' in ' + monthLabel_(month) + '.', time: t(new Date()), href: '#/categories/' + l.id, action: 'Open' }));
    const declined = readTable_('Transactions').filter(x => /DECLIN/i.test(plain_(x.Description)) && day_(x.Date) >= today - 30 * 864e5);
    if (declined.length) push({ key: 'declined:' + declined.length + ':' + month, kind: 'money', icon: 'info', title: declined.length + ' declined transaction fee' + (declined.length === 1 ? '' : 's'), text: 'Declined debit orders cost money. Check the balance before debit order days.', time: t(new Date()), href: '#/transactions?q=declin', action: 'See them' });
  }
  if (C('goals.view')) {
    readTable_('Tasks').filter(x => x.Status !== 'Done' && x.Due && day_(x.Due) <= today + 3 * 864e5).forEach(x => {
      const late = day_(x.Due) < today;
      push({ key: 'task:' + x.TaskID + ':' + ymd_(x.Due), kind: 'task', icon: 'checksquare', priority: late ? 'high' : 'normal', title: late ? 'Task overdue' : 'Task due soon', text: plain_(x.Title) + ' (due ' + ymd_(x.Due) + ').', time: t(x.Due), href: '#/tasks/' + x.TaskID, action: 'Open task' });
    });
    readTable_('Goals').filter(g => g.Status !== 'Done' && g.Status !== 'Dropped' && g.Horizon !== 'Life vision').forEach(g => { const p = goalProgress_(g); if (p.Pace === 'Behind' || p.Pace === 'Past due') push({ key: 'goal:' + g.GoalID + ':' + p.Pace, kind: 'goal', icon: 'target', title: 'Goal ' + p.Pace.toLowerCase() + ': ' + plain_(g.Title), text: p.Progress + '% done, ' + p.Expected + '% expected by now. ' + (p.NextTask ? 'Next: ' + p.NextTask + '.' : 'Add the next task.'), time: t(new Date()), href: '#/goals/' + g.GoalID, action: 'Open goal' }); });
  }
  out.sort((a, c) => (a.priority === c.priority ? 0 : a.priority === 'high' ? -1 : 1) || String(c.time).localeCompare(String(a.time)));
  return { items: out.slice(0, 40), total: out.length, at: iso_(new Date()) };
}

/** Optional: a daily trigger emails a reminder on statement day (installed by setup when review_reminder = yes). */
function statementDayReminder() {
  if (String(setting_('review_reminder')).toLowerCase() !== 'yes') return;
  if (new Date().getDate() !== (Number(setting_('statement_day')) || 1)) return;
  const owner = PropertiesService.getScriptProperties().getProperty('OWNER_EMAIL'); if (!owner) return;
  const site = PropertiesService.getScriptProperties().getProperty('SITE_URL') || '';
  sendMail_(owner, 'Statement day: ' + monthLabel_(monthShift_(period_(new Date()), -1)),
    '<p>It is your money date.</p><ol><li>Download last month\'s statements (CSV or OFX) into your <strong>' + esc_(setting_('statements_folder')) + '</strong> folder in Google Drive.</li><li>Open Life Ledger and choose <strong>Import from Drive</strong>.</li><li>Sort anything without a category, reconcile, and close the month.</li><li>Write your monthly review.</li></ol>' + (site ? '<p><a href="' + esc_(site) + '/portal/">Open Life Ledger</a></p>' : ''));
}

/**
 * Phone reminders through Google Calendar: one repeating event on the money date (statement day) with pop-up
 * reminders the day before and at the chosen time. The Google Calendar app on the phone shows them as notifications.
 * Re-created whenever the statement day, reminder time or the yes/no setting changes.
 */
function syncCalendar_() {
  const props = PropertiesService.getScriptProperties();
  try {
    const cal = CalendarApp.getDefaultCalendar();
    const old = props.getProperty('CALENDAR_SERIES_ID');
    if (old) { try { const s = cal.getEventSeriesById(old); if (s) s.deleteEventSeries(); } catch (e) { /* already gone */ } props.deleteProperty('CALENDAR_SERIES_ID'); }
    if (String(setting_('calendar_reminder')).toLowerCase() === 'no') return 'Calendar reminder is off.';
    const day = Math.max(1, Math.min(28, Number(setting_('statement_day')) || 1));
    const tm = String(setting_('reminder_time') || '18:00').split(':').map(Number);
    const hh = isFinite(tm[0]) ? tm[0] : 18, mm = isFinite(tm[1]) ? tm[1] : 0;
    const now = new Date(); let start = new Date(now.getFullYear(), now.getMonth(), day, hh, mm);
    if (start.getTime() < now.getTime()) start = new Date(now.getFullYear(), now.getMonth() + 1, day, hh, mm);
    const end = new Date(start.getTime() + 60 * 60000);
    const site = props.getProperty('SITE_URL') || '';
    const series = cal.createEventSeries('Life Ledger: money date', start, end, CalendarApp.newRecurrence().addMonthlyRule().onlyOnMonthDay(day),
      { description: '1. Download last month\'s statements (CSV or OFX) into your ' + setting_('statements_folder') + ' folder.\n2. Open Life Ledger: import, sort, reconcile and close the month.\n3. Write the monthly review.' + (site ? '\n\n' + site + '/portal/' : '') });
    try { series.removeAllReminders(); } catch (e) { /* none */ }
    series.addPopupReminder(0); series.addPopupReminder(24 * 60);
    props.setProperty('CALENDAR_SERIES_ID', series.getId());
    return 'Your money date is in Google Calendar: day ' + day + ' of every month at ' + ('0' + hh).slice(-2) + ':' + ('0' + mm).slice(-2) + ', with a reminder the day before.';
  } catch (e) { return 'Could not reach Google Calendar yet. Run setup once from the Sheet to allow it.'; }
}
function syncCalendarAction_(b) { requirePerm_(b.token, 'settings.manage'); return { calendar: syncCalendar_() }; }

Object.assign(ACTIONS, { dashboard: dashboard_, report: report_, alerts: alerts_, syncCalendar: syncCalendarAction_, calendar: calendar_, taskToCalendar: taskToCalendar_ });

/* ======================= Seed.gs ======================= */
/**
 * Life Ledger: setup, the Sheet menu, starter categories and rules, importing your own starting data, and SAMPLE data.
 *
 * setup()            creates the tabs, the owner account, a starter set of categories and rules (common South African
 *                    payees only), the statements folder and the statement-day reminder.
 * importStarter_()   loads a private "starting data" JSON file (your accounts, categories, rules, budgets and goals)
 *                    from the Settings page. That file is created on your own computer and is never put on GitHub.
 * loadDemo_()        invented sample accounts, six months of statements, goals and tasks for demonstrations.
 *                    Every sample row has Demo = yes, is labelled "Sample" in the app, and removeDemo_() deletes it.
 */

function setup() {
  Object.keys(TABS).forEach(name => {
    const sh = sheet_(name);
    sh.getRange(1, 1, 1, TABS[name].length).setValues([TABS[name]]).setFontWeight('bold').setBackground('#064e3b').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  });
  const props = PropertiesService.getScriptProperties();
  const me = String(Session.getEffectiveUser().getEmail() || '').toLowerCase();
  if (!props.getProperty('OWNER_EMAIL') && me) props.setProperty('OWNER_EMAIL', me);
  if (!props.getProperty('SITE_URL')) props.setProperty('SITE_URL', 'https://mathonsimm.github.io/Life-Ledger');
  pepper_();
  dataKey_();
  const starter = starterSetup_();
  const owner = props.getProperty('OWNER_EMAIL');
  if (owner) upsertUser_(owner, { provider: 'owner', name: 'Owner' });
  ['Sessions', 'Codes', 'Counters'].forEach(n => { try { sheet_(n).hideSheet(); } catch (e) { /* mock */ } });
  try { setupFolders(); } catch (e) { /* asks for Drive permission the first time; run "Create statements folders" from the menu */ }
  try { installReminder_(); } catch (e) { /* needs the trigger permission */ }
  try { syncCalendar_(); } catch (e) { /* needs the calendar permission */ }
  log_(me || 'setup', 'setup', 'Life Ledger', 'v' + APP.version);
  try { MailApp.getRemainingDailyQuota(); } catch (e) { /* asks for the email permission during setup */ }
  return 'Setup complete. Owner: ' + owner + '. ' + starter + ' Next: open the Life Ledger sign-in page and use "Forgot or set password" with this email.';
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Life Ledger')
    .addItem('Run setup', 'menuSetup_')
    .addItem('Create statements folders', 'menuFolders_')
    .addItem('Import statements from Drive now', 'menuScan_')
    .addItem('Put my money date in Google Calendar', 'menuCalendar_')
    .addItem('Set app address', 'menuSiteUrl_')
    .addSeparator()
    .addItem('Rotate data-encryption key', 'menuRotateKey_')
    .addSeparator()
    .addItem('Load sample data (to try the app)', 'menuLoadDemo_')
    .addItem('Remove sample data', 'menuRemoveDemo_')
    .addToUi();
}
function menuCalendar_() { SpreadsheetApp.getUi().alert(syncCalendar_()); }
function menuSetup_() { SpreadsheetApp.getUi().alert(setup()); }
function menuFolders_() { SpreadsheetApp.getUi().alert('Ready: ' + setupFolders() + ' (next to this Sheet in Google Drive), with one folder per account.'); }
function menuScan_() {
  const owner = PropertiesService.getScriptProperties().getProperty('OWNER_EMAIL');
  const res = scanStatements_({ token: systemToken_(owner) });
  SpreadsheetApp.getUi().alert(res.imported + ' statement(s) imported, ' + res.added + ' transactions added.\n\n' + res.results.map(r => r.file + ': ' + r.status).join('\n'));
}
function menuLoadDemo_() {
  const ui = SpreadsheetApp.getUi();
  if (readTable_('Transactions').some(t => t.Demo !== 'yes')) { ui.alert('Your own transactions are already here, so sample data is not added.'); return; }
  ui.alert(loadDemo_());
}
function menuRemoveDemo_() { SpreadsheetApp.getUi().alert(removeDemo_()); }
function menuRotateKey_() {
  const ui = SpreadsheetApp.getUi();
  if (ui.alert('Rotate the data-encryption key?', 'Stored secrets are re-encrypted with a new key.', ui.ButtonSet.OK_CANCEL) !== ui.Button.OK) return;
  ui.alert('Done. Now using key version ' + rotateDataKey_() + '.');
}
function menuSiteUrl_() {
  const ui = SpreadsheetApp.getUi();
  const r = ui.prompt('App address', 'Used for links in emails, e.g. https://mathonsimm.github.io/Life-Ledger', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() === ui.Button.OK && r.getResponseText().trim()) { PropertiesService.getScriptProperties().setProperty('SITE_URL', r.getResponseText().trim()); ui.alert('Saved.'); }
}
/** A short-lived session for menu actions run by the owner inside the Sheet. */
function systemToken_(email) { return startSession_(email, { provider: 'sheet menu', mfa: true }).token; }
function installReminder_() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'statementDayReminder').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('statementDayReminder').timeBased().everyDays(1).atHour(7).create();
}

/* ---------- helpers that write rows directly (no session needed) ---------- */
function seedRow_(entity, data) {
  const e = entity_(entity);
  const id = e.prefix ? nextId_(e.prefix) : data[e.id];
  const now = new Date();
  const row = TABS[e.tab].map(h => (h === e.id ? id : h === 'Created' ? (data.Created || now) : h === 'Updated' ? now : data[h] !== undefined ? data[h] : ''));
  withLock_(() => sheet_(e.tab).appendRow(row));
  return id;
}

/* ---------- starter categories and rules ---------- */
// [name, group, kind, need, usual budget, flag, colour]
const STARTER_CATEGORIES = [
  ['Salary', 'Income', 'Income', 'Income', '', '', '#047857'], ['Other income', 'Income', 'Income', 'Income', '', '', '#10b981'], ['Interest received', 'Income', 'Income', 'Income', '', '', '#34d399'],
  ['Rent or bond', 'Housing', 'Expense', 'Need', '', 'Debit order', '#1d4ed8'], ['Electricity', 'Housing', 'Expense', 'Need', '', '', '#2563eb'], ['Phone and data', 'Housing', 'Expense', 'Need', '', 'Debit order', '#3b82f6'],
  ['Groceries', 'Food', 'Expense', 'Need', '', '', '#d97706'], ['Dining out', 'Food', 'Expense', 'Want', '', 'Reduce', '#f59e0b'], ['Lunch at work', 'Food', 'Expense', 'Want', '', '', '#fbbf24'],
  ['Transport', 'Transport', 'Expense', 'Need', '', '', '#7c3aed'],
  ['Clothing', 'Personal', 'Expense', 'Want', '', '', '#db2777'], ['Personal care', 'Personal', 'Expense', 'Need', '', '', '#ec4899'], ['Gym', 'Personal', 'Expense', 'Want', '', 'Debit order', '#f472b6'], ['Shopping', 'Personal', 'Expense', 'Want', '', 'Watch', '#be185d'],
  ['Family support', 'Family', 'Expense', 'Need', '', '', '#ea580c'],
  ['Subscriptions', 'Subscriptions', 'Expense', 'Want', '', 'Watch', '#0891b2'],
  ['Health and pharmacy', 'Health', 'Expense', 'Need', '', '', '#dc2626'], ['Insurance', 'Health', 'Expense', 'Need', '', 'Debit order', '#b91c1c'],
  ['Courses and books', 'Education', 'Expense', 'Need', '', '', '#4f46e5'],
  ['Tithes and giving', 'Giving', 'Expense', 'Need', '', '', '#0d9488'],
  ['Loan repayments', 'Loans & credit', 'Debt repayment', 'Debt', '', 'Debit order', '#475569'], ['Interest and fees on debt', 'Loans & credit', 'Expense', 'Need', '', 'Reduce', '#64748b'],
  ['Savings account', 'Savings & investments', 'Savings', 'Savings', '', '', '#059669'], ['Stokvel', 'Savings & investments', 'Savings', 'Savings', '', 'Debit order', '#065f46'], ['Investments', 'Savings & investments', 'Savings', 'Savings', '', '', '#0f766e'],
  ['Bank charges', 'Bank charges', 'Expense', 'Need', '', 'Reduce', '#9ca3af'],
  ['Cash withdrawals', 'Other', 'Expense', 'Want', '', 'Watch', '#a8a29e'],
  ['Credit card payment', 'Transfers', 'Transfer', 'Transfer', '', '', '#cbd5e1'], ['Between my accounts', 'Transfers', 'Transfer', 'Transfer', '', '', '#e2e8f0'],
];
// [keyword, category, match]: common South African payees only (nothing personal)
const STARTER_RULES = [
  ['SALARY', 'Salary'], ['INTEREST RECEIVED', 'Interest received'], ['CREDIT INTEREST', 'Interest received'],
  ['RENT', 'Rent or bond', 'Whole word'], ['BOND REPAYMENT', 'Rent or bond'], ['PREPAID ELEC', 'Electricity'], ['ELECTRICITY', 'Electricity'], ['CITY POWER', 'Electricity'],
  ['VODACOM', 'Phone and data'], ['MTN', 'Phone and data', 'Whole word'], ['TELKOM', 'Phone and data'], ['CELL C', 'Phone and data'],
  ['SHOPRITE', 'Groceries'], ['CHECKERS', 'Groceries'], ['PICK N PAY', 'Groceries'], ['PNP', 'Groceries', 'Whole word'], ['SPAR', 'Groceries', 'Whole word'], ['SUPERSPAR', 'Groceries'], ['WOOLWORTHS', 'Groceries'], ['USAVE', 'Groceries'], ['BOXER', 'Groceries'], ['FOOD LOVER', 'Groceries'],
  ['KFC', 'Dining out', 'Whole word'], ['NANDOS', 'Dining out'], ['MCD', 'Dining out', 'Whole word'], ['STEERS', 'Dining out'], ['DEBONAIRS', 'Dining out'], ['UBER EATS', 'Dining out'], ['MR D', 'Dining out', 'Whole word'], ['HUNGRY LION', 'Dining out'], ['WIMPY', 'Dining out'],
  ['UBER', 'Transport', 'Whole word'], ['BOLT', 'Transport', 'Whole word'], ['GAUTRAIN', 'Transport'], ['ENGEN', 'Transport'], ['SHELL', 'Transport', 'Whole word'], ['SASOL', 'Transport'],
  ['MR PRICE', 'Clothing'], ['PEP', 'Clothing', 'Whole word'], ['ACKERMANS', 'Clothing'], ['EDGARS', 'Clothing'], ['TRUWORTHS', 'Clothing'], ['TAKEALOT', 'Shopping'],
  ['CLICKS', 'Health and pharmacy'], ['DIS-CHEM', 'Health and pharmacy'], ['DISCHEM', 'Health and pharmacy'],
  ['VIRGIN ACTIVE', 'Gym'], ['PLANET FITNESS', 'Gym'],
  ['NETFLIX', 'Subscriptions'], ['SPOTIFY', 'Subscriptions'], ['SHOWMAX', 'Subscriptions'], ['DSTV', 'Subscriptions'], ['YOUTUBE', 'Subscriptions'], ['APPLE.COM', 'Subscriptions'], ['GOOGLE', 'Subscriptions', 'Whole word'],
  ['INSURANCE', 'Insurance'], ['UDEMY', 'Courses and books'], ['COURSERA', 'Courses and books'], ['UNISA', 'Courses and books'],
  ['TITHE', 'Tithes and giving'], ['OFFERING', 'Tithes and giving'],
  ['LOAN INSTALMENT', 'Loan repayments'], ['INTEREST CHARGED', 'Interest and fees on debt'], ['SERVICE FEE', 'Interest and fees on debt'],
  ['STOKVEL', 'Stokvel'], ['SATRIX', 'Investments'], ['EASYEQUITIES', 'Investments'], ['TRANSFER TO SAVINGS', 'Savings account'],
  ['MONTHLY ACCOUNT FEE', 'Bank charges'], ['NOTIFICATION FEE', 'Bank charges'], ['ADMIN FEE', 'Bank charges'], ['TRANSACTION CHARGE', 'Bank charges'], ['DECLINED', 'Bank charges'], ['CASH DEPOSIT FEE', 'Bank charges'],
  ['ATM', 'Cash withdrawals', 'Whole word'], ['CASH WITHDRAWAL', 'Cash withdrawals'],
  ['CREDIT CARD PAYMENT', 'Credit card payment'], ['PAYMENT RECEIVED', 'Credit card payment'], ['TRANSFER FROM CHEQUE', 'Between my accounts'], ['INSTALMENT RECEIVED', 'Between my accounts'], ['INTERNAL TRANSFER', 'Between my accounts'],
];
function starterSetup_() {
  if (readTable_('Categories').length) return 'Categories were already there.';
  const ids = {};
  STARTER_CATEGORIES.forEach((c, i) => { ids[c[0]] = seedRow_('categories', { Name: c[0], Group: c[1], Kind: c[2], Need: c[3], Budget: c[4], Flag: c[5], Color: c[6], Order: i + 1, Status: 'Active' }); });
  STARTER_RULES.forEach(r => seedRow_('rules', { Keyword: r[0], Match: r[2] || 'Contains', CategoryID: ids[r[1]], Direction: 'Any', Priority: 0, Hits: 0, Status: 'Active' }));
  return STARTER_CATEGORIES.length + ' starter categories and ' + STARTER_RULES.length + ' rules added.';
}

/**
 * Your own starting data, from a JSON file you upload on the Settings page (created on your computer, never on GitHub):
 * { "settings": {...}, "accounts": [{ "name", "bank", "type", "last4", "openingBalance", "openingDate", "creditLimit", "interestRate", "instalment", "folderName", "color" }],
 *   "categories": [{ "name", "group", "kind", "need", "budget", "flag", "color" }], "rules": [{ "keyword", "category", "match", "account" }],
 *   "budgets": [{ "month", "category", "amount" }], "goals": [{ "title", "area", "horizon", "year", "measure", "target", "unit", "due", "why", "tasks": [{ "title", "due", "repeat" }] }],
 *   "statements": [{ "account", "fileName", "content" }] }
 * Matching is by name, so running it twice does not create doubles.
 */
function importStarter_(b) {
  const user = requirePerm_(b.token, 'settings.manage');
  let d; try { d = typeof b.data === 'string' ? JSON.parse(b.data) : b.data; } catch (e) { throw userError_('That file is not valid JSON.'); }
  if (!d || typeof d !== 'object') throw userError_('That file is empty.');
  const res = { settings: 0, accounts: 0, categories: 0, rules: 0, budgets: 0, goals: 0, tasks: 0, statements: 0, transactions: 0, skipped: [] };
  const byName = (tab, col) => { const m = {}; readTable_(tab).forEach(r => { m[plain_(r[col]).toLowerCase()] = r; }); return m; };
  const pick = (list, v, def) => list.indexOf(v) !== -1 ? v : def;
  if (d.settings && typeof d.settings === 'object') { const v = {}; Object.keys(d.settings).forEach(k => { if (k in SETTING_KEYS) { v[k] = String(d.settings[k]); res.settings++; } }); if (res.settings) saveSettings_({ token: b.token, values: v }); }
  let accs = byName('Accounts', 'Name');
  (d.accounts || []).slice(0, 50).forEach(a => {
    const name = String(a.name || '').trim(); if (!name) return;
    const data = { Name: name, Bank: pick(BANKS, a.bank, 'Other'), Type: pick(ACCOUNT_KINDS, a.type, 'Cheque / current'), OpeningBalance: a.openingBalance, OpeningDate: a.openingDate, CreditLimit: a.creditLimit,
      InterestRate: a.interestRate, Instalment: a.instalment, FolderName: a.folderName, Color: a.color, AmountsAs: pick(AMOUNTS_AS, a.amountsAs, 'Money out is negative'), Last4: a.last4, Notes: a.notes };
    Object.keys(data).forEach(k => { if (data[k] === undefined || data[k] === null) delete data[k]; });
    try { const ex = accs[name.toLowerCase()]; saveRecord_({ token: b.token, entity: 'accounts', data: Object.assign(ex ? { id: ex.AccountID } : {}, data) }); if (!ex) res.accounts++; } catch (e) { res.skipped.push('Account ' + name + ': ' + (e.userMessage || e.message)); }
  });
  let cats = byName('Categories', 'Name');
  (d.categories || []).slice(0, 300).forEach((c, i) => {
    const name = String(c.name || '').trim(); if (!name) return;
    const data = { Name: name, Group: pick(GROUPS, c.group, 'Other'), Kind: pick(KINDS, c.kind, 'Expense'), Need: pick(NEEDS, c.need, c.kind === 'Income' ? 'Income' : 'Need'), Flag: pick(CAT_FLAGS, c.flag || '', ''), Color: c.color, Budget: c.budget };
    Object.keys(data).forEach(k => { if (data[k] === undefined || data[k] === null) delete data[k]; });
    try { const ex = cats[name.toLowerCase()]; saveRecord_({ token: b.token, entity: 'categories', data: Object.assign(ex ? { id: ex.CategoryID } : { Order: 100 + i, Status: 'Active' }, data) }); if (!ex) res.categories++; } catch (e) { res.skipped.push('Category ' + name + ': ' + (e.userMessage || e.message)); }
  });
  cats = byName('Categories', 'Name'); accs = byName('Accounts', 'Name');
  const rulesHave = {}; readTable_('Rules').forEach(r => { rulesHave[plain_(r.Keyword).toUpperCase() + '|' + (r.AccountID || '')] = 1; });
  (d.rules || []).slice(0, 1000).forEach(r => {
    const c = cats[String(r.category || '').toLowerCase()], acc = r.account ? accs[String(r.account).toLowerCase()] : null;
    const kw = String(r.keyword || '').trim().toUpperCase();
    if (!c || kw.length < 2) { res.skipped.push('Rule ' + kw + ': unknown category ' + r.category); return; }
    if (rulesHave[kw + '|' + (acc ? acc.AccountID : '')]) return;
    seedRow_('rules', { Keyword: safe_(kw, 80), Match: pick(MATCHES, r.match, 'Contains'), CategoryID: c.CategoryID, AccountID: acc ? acc.AccountID : '', Direction: pick(DIRECTIONS, r.direction, 'Any'), Priority: Number(r.priority) || 0, Hits: 0, Status: 'Active' });
    rulesHave[kw + '|' + (acc ? acc.AccountID : '')] = 1; res.rules++;
  });
  const bl = {}; (d.budgets || []).forEach(x => { const c = cats[String(x.category || '').toLowerCase()]; if (!c || !/^\d{4}-\d{2}$/.test(String(x.month))) return; (bl[x.month] = bl[x.month] || []).push({ categoryId: c.CategoryID, amount: x.amount }); });
  Object.keys(bl).forEach(m => { saveBudgets_({ token: b.token, month: m, lines: bl[m] }); res.budgets += bl[m].length; });
  const goalsHave = byName('Goals', 'Title');
  (d.goals || []).slice(0, 100).forEach(g => {
    const title = String(g.title || '').trim(); if (!title || goalsHave[title.toLowerCase()]) return;
    const data = { Title: title, Area: pick(AREAS, g.area, 'Personal growth'), Horizon: pick(HORIZONS, g.horizon, 'This year'), Year: g.year, Quarter: pick(QUARTERS, g.quarter || '', ''), Why: g.why, Measure: pick(MEASURES, g.measure, 'Tasks completed'),
      Target: g.target, Unit: g.unit, StartValue: g.startValue, Current: g.current, Start: g.start, Due: g.due, Status: pick(GOAL_STATUSES, g.status, 'Not started'), Priority: pick(PRIORITIES, g.priority, 'Normal') };
    if (g.account && accs[String(g.account).toLowerCase()]) data.AccountID = accs[String(g.account).toLowerCase()].AccountID;
    if (g.category && cats[String(g.category).toLowerCase()]) data.CategoryID = cats[String(g.category).toLowerCase()].CategoryID;
    Object.keys(data).forEach(k => { if (data[k] === undefined || data[k] === null) delete data[k]; });
    try {
      const gid = saveRecord_({ token: b.token, entity: 'goals', data }).id; res.goals++;
      (g.tasks || []).slice(0, 50).forEach(t => { try { saveRecord_({ token: b.token, entity: 'tasks', data: { GoalID: gid, Title: String(t.title || '').slice(0, 160), Due: t.due || '', Repeat: pick(REPEATS, t.repeat, 'Never'), Priority: pick(PRIORITIES, t.priority, 'Normal') } }); res.tasks++; } catch (e) { res.skipped.push('Task ' + t.title + ': ' + (e.userMessage || e.message)); } });
    } catch (e) { res.skipped.push('Goal ' + title + ': ' + (e.userMessage || e.message)); }
  });
  (d.statements || []).slice(0, 60).forEach(s => {
    const acc = accs[String(s.account || '').toLowerCase()];
    if (!acc) { res.skipped.push('Statement ' + s.fileName + ': unknown account ' + s.account); return; }
    try { const r = importText_(user, acc, String(s.content || ''), String(s.fileName || 'statement.csv').slice(0, 120), 'Starting data', '', false); res.statements++; res.transactions += r.added; } catch (e) { res.skipped.push('Statement ' + s.fileName + ': ' + (e.userMessage || e.message)); }
  });
  log_(user.Email, 'starting_data_imported', 'Settings', JSON.stringify(res).slice(0, 300));
  return res;
}

/* ---------- SAMPLE data (invented, Demo = yes, removable) ---------- */
function sampleRand_(seed) { let s = seed; return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }

function loadDemo_() {
  if (readTable_('Accounts').some(a => a.Demo === 'yes')) return 'Sample data is already loaded.';
  if (!readTable_('Categories').length) starterSetup_();
  const owner = PropertiesService.getScriptProperties().getProperty('OWNER_EMAIL') || 'system';
  const user = findUser_(owner) || { Email: 'system' };
  const R = sampleRand_(20261216), today = new Date();
  const pad = n => ('0' + n).slice(-2);
  const months = monthKeys_(7).slice(0, 7); // six full months and this one
  const start = months[0] + '-01';
  const cat = n => (readTable_('Categories').find(c => plain_(c.Name) === n) || {}).CategoryID || '';
  const acc = (data) => seedRow_('accounts', Object.assign({ Status: 'Active', IncludeInNetWorth: 'yes', AmountsAs: 'Money out is negative', Format: 'Auto-detect', Demo: 'yes' }, data));
  const A = {
    chq: acc({ Name: 'Sample Cheque', Bank: 'ABSA', Type: 'Cheque / current', Last4: "'4021", OpeningBalance: 3200, OpeningDate: ymd_(new Date(day_(start) - 864e5)), Color: '#047857', FolderName: 'Sample Cheque' }),
    cc: acc({ Name: 'Sample Credit Card', Bank: 'Standard Bank', Type: 'Credit card', Last4: "'7310", OpeningBalance: -4800, OpeningDate: ymd_(new Date(day_(start) - 864e5)), CreditLimit: 15000, InterestRate: 20.75, Instalment: 2500, Color: '#2563eb', FolderName: 'Sample Credit Card' }),
    sav: acc({ Name: 'Sample Savings', Bank: 'TymeBank', Type: 'Savings', Last4: "'5566", OpeningBalance: 8000, OpeningDate: ymd_(new Date(day_(start) - 864e5)), InterestRate: 7.5, Color: '#d97706', FolderName: 'Sample Savings' }),
    loan: acc({ Name: 'Sample Personal Loan', Bank: 'Capitec', Type: 'Personal loan', OpeningBalance: -38000, OpeningDate: ymd_(new Date(day_(start) - 864e5)), InterestRate: 18.5, Instalment: 1450, Color: '#64748b', FolderName: 'Sample Personal Loan' }),
  };
  const accRow = id => findRow_(entity_('accounts'), id);
  const tx = { chq: [], cc: [], sav: [], loan: [] };
  const add = (k, d, desc, amt) => { if (d <= ymd_(today)) tx[k].push({ d, desc, amt: Math.round(amt * 100) / 100 }); };
  const r2 = (lo, hi) => Math.round((lo + R() * (hi - lo)) * 100) / 100;
  months.forEach((m, mi) => {
    const D = day => m + '-' + pad(day);
    add('chq', D(1), 'IMMEDIATE PAYMENT RENT SAMPLE PROPERTIES', -6500);
    add('chq', D(1), 'VODACOM DEBIT ORDER 8812', -399);
    add('chq', D(2), 'SAMPLE LIFE INSURANCE DEBIT ORDER', -350);
    add('chq', D(3), 'VIRGIN ACTIVE DEBIT ORDER', -549);
    add('chq', D(3), 'LOAN INSTALMENT SAMPLE CAPITEC', -1450); add('loan', D(3), 'INSTALMENT RECEIVED', 1450);
    add('loan', D(28), 'INTEREST CHARGED', -Math.round(38000 * 0.185 / 12 * (1 - mi * 0.03)));
    add('chq', D(5), 'NETFLIX.COM', -199); add('chq', D(7), 'SPOTIFY P1A2B3', -69);
    add('chq', D(5), 'STOKVEL CONTRIBUTION SAMPLE GROUP', -1000);
    add('chq', D(6), 'MONTHLY ACCOUNT FEE', -75); add('chq', D(6), 'NOTIFICATION FEE', -(4 + Math.floor(R() * 6)) * 1.5);
    add('chq', D(10), 'PREPAID ELECTRICITY 0412', -r2(450, 600));
    add('chq', D(26), 'TRANSFER TO SAVINGS', -2000); add('sav', D(26), 'TRANSFER FROM CHEQUE', 2000);
    add('sav', D(28), 'CREDIT INTEREST', Math.round((8000 + mi * 2000) * 0.075 / 12 * 100) / 100);
    add('chq', D(27), 'CREDIT CARD PAYMENT', -2500); add('cc', D(27), 'PAYMENT RECEIVED THANK YOU', 2500);
    add('cc', D(20), 'SERVICE FEE', -69);
    add('chq', D(25), 'SALARY SAMPLE EMPLOYER (PTY) LTD', 24500 + (mi === 3 ? 1800 : 0));
    add('chq', D(25), 'OFFERING SAMPLE COMMUNITY CHURCH', -500);
    [4, 11, 18, 24].forEach((day, i) => add(i % 2 ? 'chq' : 'cc', D(day), ['POS PURCHASE SHOPRITE BRAAMFONTEIN', 'POS PURCHASE PICK N PAY ROSEBANK', 'WOOLWORTHS FOOD SANDTON', 'CHECKERS HYPER'][i], -r2(320, 980)));
    for (let i = 0; i < 3 + Math.floor(R() * 4); i++) add(R() < 0.5 ? 'chq' : 'cc', D(2 + Math.floor(R() * 26)), ['KFC BRAAMFONTEIN', 'NANDOS MELROSE', 'UBER EATS ORDER', 'MCD ROSEBANK', 'STEERS PARK STATION'][Math.floor(R() * 5)], -r2(85, 340));
    for (let i = 0; i < 4 + Math.floor(R() * 4); i++) add('chq', D(2 + Math.floor(R() * 26)), [ 'UBER TRIP HELP.UBER.COM', 'BOLT RIDE', 'GAUTRAIN CARD TOP UP'][Math.floor(R() * 3)], -r2(45, 210));
    if (mi % 2 === 0) add('cc', D(14), 'MR PRICE CLOTHING', -r2(300, 900));
    if (mi % 3 === 1) add('cc', D(16), 'TAKEALOT.COM', -r2(400, 1600));
    if (mi % 2 === 1) add('chq', D(15), 'CLICKS ROSEBANK', -r2(120, 380));
    add('cc', D(12), 'ENGEN SAMPLE MOTORS', -r2(250, 450));
    if (mi === 2) add('chq', D(4), 'DEBIT ORDER DECLINED FEE', -100);
    if (mi >= 4) add('chq', D(17), 'PAYSHAP TO SAMPLE FRIEND', -r2(150, 400));            // left uncategorised on purpose
    if (mi >= 3) add('chq', D(21), 'POS PURCHASE SAMPLE MAKERS MARKET', -r2(120, 260));     // left uncategorised on purpose
    if (mi === 4) add('chq', D(9), 'UDEMY COURSE PURCHASE', -229);
  });
  // write the statements in four different bank layouts, one file per account per month, and import them like real files
  const money = n => n.toFixed(2);
  const files = [];
  Object.keys(tx).forEach(k => {
    const a = accRow(A[k]); let bal = num_(a.OpeningBalance);
    const rows = tx[k].sort((x, y) => x.d.localeCompare(y.d));
    months.forEach(m => {
      const mine = rows.filter(r => r.d.slice(0, 7) === m); if (!mine.length) return;
      let text;
      if (k === 'chq') text = mine.map(r => { bal += r.amt; return [r.d.replace(/-/g, ''), r.desc, money(r.amt), money(bal)].join(','); }).join('\n');               // no headings, yyyymmdd (old reconciler layout)
      else if (k === 'cc') text = 'Date,Description,Debit,Credit,Balance\n' + mine.map(r => { bal += r.amt; const p = r.d.split('-'); return [p[2] + '/' + p[1] + '/' + p[0], '"' + r.desc + '"', r.amt < 0 ? money(-r.amt) : '', r.amt > 0 ? money(r.amt) : '', money(bal)].join(','); }).join('\n');
      else if (k === 'sav') { const t = mine.map(r => { bal += r.amt; return '<STMTTRN><TRNTYPE>' + (r.amt > 0 ? 'CREDIT' : 'DEBIT') + '<DTPOSTED>' + r.d.replace(/-/g, '') + '<TRNAMT>' + money(r.amt) + '<FITID>' + r.d + r.amt + '<NAME>' + r.desc + '</STMTTRN>'; }).join('\n'); text = 'OFXHEADER:100\n<OFX><BANKTRANLIST>\n' + t + '\n</BANKTRANLIST><LEDGERBAL><BALAMT>' + money(bal) + '</LEDGERBAL></OFX>'; }
      else text = 'Transaction Date;Description;Amount;Balance\n' + mine.map(r => { bal += r.amt; const p = r.d.split('-'); return [Number(p[2]) + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][Number(p[1]) - 1] + ' ' + p[0], r.desc, money(r.amt).replace('.', ','), money(bal).replace('.', ',')].join(';'); }).join('\n');
      files.push({ a, name: 'sample-' + k + '-' + m + (k === 'sav' ? '.ofx' : '.csv'), text });
    });
  });
  files.forEach(f => importText_(user, f.a, f.text, f.name, 'Sample', '', true));
  // budgets on the sample categories (usual budgets)
  const budgets = { 'Salary': 24500, 'Rent or bond': 6500, 'Phone and data': 399, 'Electricity': 550, 'Groceries': 2600, 'Dining out': 600, 'Transport': 700, 'Gym': 549, 'Subscriptions': 270, 'Insurance': 350,
    'Loan repayments': 1450, 'Stokvel': 1000, 'Savings account': 2000, 'Bank charges': 90, 'Clothing': 400, 'Shopping': 500, 'Tithes and giving': 500, 'Health and pharmacy': 250, 'Interest and fees on debt': 650 };
  const bups = {}; Object.keys(budgets).forEach(n => { const id = cat(n); if (id) bups[id] = { Budget: budgets[n] }; }); writeMany_(entity_('categories'), bups);
  // the earliest two months reconciled and closed
  months.slice(0, 2).forEach(m => Object.keys(A).forEach(k => seedRow_('reconciliations', { AccountID: A[k], Month: "'" + m, Status: 'Closed', ClosedBy: owner, ClosedAt: new Date(day_(monthEnd_(m)) + 5 * 864e5), Notes: 'Sample: balanced', Demo: 'yes' })));
  // goals and tasks
  const ago = n => ymd_(new Date(today.getTime() - n * 864e5)), ahead = n => ymd_(new Date(today.getTime() + n * 864e5));
  const yearOf = d => Number(String(d).slice(0, 4)), yr = today.getFullYear();
  const goal = d => seedRow_('goals', Object.assign({ Status: 'On track', Priority: 'Normal', Demo: 'yes', Start: ago(120) }, d, { Year: d.Year === '' ? '' : yearOf(d.Due) }));
  const task = d => seedRow_('tasks', Object.assign({ Status: 'To do', Priority: 'Normal', Repeat: 'Never', Demo: 'yes', CreatedBy: owner }, d));
  const vision = goal({ Title: 'Sample: financially free and debt-free by 40', Area: 'Finance', Horizon: 'Life vision', Year: '', Measure: 'Done / not done', Status: 'Not started', Why: 'Sample life vision: work because I want to, not because I have to.', Due: (yr + 8) + '-12-31' });
  const g1 = goal({ Title: 'Sample: 3-month emergency fund', Area: 'Finance', Horizon: 'This year', ParentID: vision, Measure: 'Money saved in an account', AccountID: A.sav, Target: 45000, StartValue: 0, Start: ago(200), Due: ahead(200), Why: 'Never borrow for an emergency again.', Priority: 'High' });
  const g2 = goal({ Title: 'Sample: pay off the personal loan', Area: 'Finance', Horizon: 'Long term (3-5 years)', ParentID: vision, Measure: 'Money saved in an account', AccountID: A.loan, StartValue: -38000, Start: ago(200), Due: ahead(700), Why: 'Frees R1 450 a month for investing.' });
  const g3 = goal({ Title: 'Sample: keep dining out under R600 a month', Area: 'Finance', Horizon: 'This year', Measure: 'Spending kept under budget', CategoryID: cat('Dining out'), Target: 600, Start: ago(200), Due: ahead(160), Status: 'At risk' });
  const g4 = goal({ Title: 'Sample: finish a data science certificate', Area: 'Learning', Horizon: 'This year', Measure: 'Tasks completed', Due: ahead(240), Why: 'Next step in my career.', Priority: 'High' });
  const g5 = goal({ Title: 'Sample: run a 10 km race', Area: 'Health & fitness', Horizon: 'This year', Measure: 'Number I track', StartValue: 2, Target: 10, Current: 6, Unit: 'km', Due: ahead(120) });
  const g6 = goal({ Title: 'Sample: read 3 books this quarter', Area: 'Personal growth', Horizon: 'This quarter', Quarter: 'Q' + Math.ceil((today.getMonth() + 1) / 3), Measure: 'Number I track', StartValue: 0, Target: 3, Current: 1, Unit: 'books', Start: ymd_(new Date(yr, Math.floor(today.getMonth() / 3) * 3, 1)), Due: ymd_(new Date(yr, Math.floor(today.getMonth() / 3) * 3 + 3, 0)) });
  const g7 = goal({ Title: 'Sample: grow the side business to 3 paying clients', Area: 'Business (M-Tech)', Horizon: 'This year', Measure: 'Number I track', StartValue: 0, Target: 3, Current: 1, Unit: 'clients', Start: ago(60), Due: ahead(300) });
  task({ GoalID: g1, Title: 'Move R2 000 to savings on payday', Due: ahead(9), Repeat: 'Monthly', Priority: 'High' });
  task({ GoalID: g1, Title: 'Open a 32-day notice account for the fund', Due: ago(40), Status: 'Done', Completed: new Date(today.getTime() - 41 * 864e5) });
  task({ GoalID: g2, Title: 'Ask the bank for a lower interest rate', Due: ago(3), Priority: 'High' });
  task({ GoalID: g3, Title: 'Cook on Sundays for the week', Due: ahead(4), Repeat: 'Weekly' });
  ['Module 1: Python for data analysis', 'Module 2: Statistics', 'Module 3: Machine learning basics', 'Module 4: Capstone project'].forEach((t, i) => task({ GoalID: g4, Title: 'Sample: ' + t, Due: i === 0 ? ago(30) : ahead(i * 60), Status: i === 0 ? 'Done' : i === 1 ? 'In progress' : 'To do', Completed: i === 0 ? new Date(today.getTime() - 32 * 864e5) : '' }));
  task({ GoalID: g4, Title: 'Study for 4 hours', Due: ahead(2), Repeat: 'Weekly' });
  task({ GoalID: g5, Title: 'Three runs this week', Due: ahead(5), Repeat: 'Weekly' });
  task({ GoalID: g6, Title: 'Read 20 pages', Due: ahead(0), Repeat: 'Daily' });
  task({ GoalID: g5, Title: 'Drink 2 litres of water', Due: ahead(0), Repeat: 'Daily' });
  task({ GoalID: g7, Title: 'Send two proposals', Due: ago(6), Priority: 'High' });
  task({ Title: 'Statement day: import, sort and close the month', Due: ymd_(new Date(today.getFullYear(), today.getMonth() + 1, 1)), Repeat: 'Monthly', Priority: 'High' });
  [[g5, 40, 4], [g5, 20, 5], [g5, 5, 6], [g6, 12, 1], [g7, 60, 1]].forEach(c => seedRow_('checkIns', { GoalID: c[0], Date: ago(c[1]), Value: c[2], Note: 'Sample check-in', Demo: 'yes' }));
  const lm = monthShift_(period_(today), -2);
  seedRow_('reviews', { Type: 'Monthly', Period: "'" + lm, Score: 7, Wins: 'Sample: kept to the grocery budget; finished module 1.', Lessons: 'Sample: dining out crept up when work got busy.', Focus: 'Sample: cook on Sundays; move savings on payday; book the 10 km race.', MoneyNotes: 'Sample: R600 over on dining out.', Gratitude: 'Sample: family, health, a steady job.', Status: 'Done', Snapshot: JSON.stringify(reviewData_('Monthly', lm, null)), Demo: 'yes' });
  [['Sample: rent', 'Rent or bond', 6500, 1, 'RENT'], ['Sample: phone contract', 'Phone and data', 399, 3, ''], ['Sample: gym', 'Gym', 450, 5, ''], ['Sample: medical cover', 'Insurance', 1650, 1, ''], ['Sample: groceries', 'Groceries', 3200, '', ''], ['Sample: taxi and petrol', 'Transport', 1800, '', ''], ['Sample: money for home', 'Family support', 1500, 25, '']]
    .forEach(e => { if (cat(e[1])) seedRow_('expenses', { Name: e[0], CategoryID: cat(e[1]), Amount: e[2], Repeat: 'Every month', Month: "'" + monthShift_(period_(today), -6), Day: e[3], Match: e[4], Status: 'Active', Demo: 'yes' }); });
  // sample Google Calendar events, only in the in-browser demo (never written to a real calendar)
  if (typeof BROWSER_DEMO_ !== 'undefined') {
    const cal = CalendarApp.getDefaultCalendar(), at = (n, h, m) => { const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + n, h, m || 0); return d; };
    [[1, 9, 'Sample: dentist check-up'], [3, 18, 'Sample: small group meeting'], [6, 10, 'Sample: lunch with a client'], [9, 14, 'Sample: course webinar'], [12, 8, 'Sample: car service'], [20, 19, 'Sample: family dinner']]
      .forEach(e => cal.createEvent(e[2], at(e[0], e[1]), at(e[0], e[1] + 1)));
  }
  log_('system', 'demo_loaded', 'Sample data', files.length + ' sample statements');
  return 'Sample data loaded: 4 sample accounts, ' + files.length + ' statements, 7 goals with tasks. Every row is marked Demo = yes.';
}

function removeDemo_() {
  let n = 0;
  ['Transactions', 'Imports', 'Balances', 'Reconciliations', 'Accounts', 'Expenses', 'Budgets', 'Goals', 'Tasks', 'CheckIns', 'Reviews', 'Rules'].forEach(tab => {
    const col = TABS[tab].indexOf('Demo'); if (col === -1) return;
    withLock_(() => { n += deleteRowsWhere_(sheet_(tab), r => r[col] === 'yes') || 0; });
  });
  log_('system', 'demo_removed', 'Sample data', String(n));
  return 'Sample data removed (' + n + ' rows).';
}

Object.assign(ACTIONS, { importStarter: importStarter_ });

/* ======================= Files.gs ======================= */
/**
 * Life Ledger: the statements folder in Google Drive (private, next to the Sheet, never shared).
 *
 *   Life Ledger Statements/                       (name set in Settings → statements_folder)
 *     <Account folder>/                           one per account (the account's "Folder name", else its name)
 *       statement-2027-01.csv                     drop new statements here each month
 *       2027/<account> - Jan 2027.csv             moved and renamed here after a successful import (uploads are saved here too)
 *     anything-else.csv                           files dropped in the top folder are matched to an account
 *                                                 by the account's folder name, name or last 4 digits in the file name
 *
 * Monthly routine: download every account's statement as CSV or OFX into its folder, then "Import from Drive".
 */
const STATEMENT_EXT = /\.(csv|ofx|qfx|txt|tsv)$/i;

function statementsRoot_() {
  const props = PropertiesService.getScriptProperties();
  const name = setting_('statements_folder') || 'Life Ledger Statements';
  const known = props.getProperty('STATEMENTS_ROOT_ID');
  if (known) { try { const f = DriveApp.getFolderById(known); if (!f.isTrashed() && f.getName() === name) return f; } catch (e) { /* recreate below */ } }
  const ssFile = DriveApp.getFileById(SpreadsheetApp.getActiveSpreadsheet().getId());
  const parents = ssFile.getParents();
  const parent = parents.hasNext() ? parents.next() : DriveApp.getRootFolder();
  const root = subfolder_(parent, name);
  props.setProperty('STATEMENTS_ROOT_ID', root.getId());
  return root;
}
function subfolder_(folder, name) { const it = folder.getFoldersByName(name); return it.hasNext() ? it.next() : folder.createFolder(name); }
function accountFolderName_(a) { return plain_(a.FolderName) || plain_(a.Name).replace(/[\\/:*?"<>|]+/g, ' ').trim(); }

/** Run once from the Sheet menu (or the app's Import page): creates the statements folder and one folder per account. */
function setupFolders() {
  const root = statementsRoot_();
  readTable_('Accounts').filter(a => a.Status !== 'Closed').forEach(a => subfolder_(root, accountFolderName_(a)));
  return root.getName();
}
function setupFolders_(b) {
  requirePerm_(b.token, 'imports.run');
  const name = setupFolders();
  return { folder: name, url: statementsRoot_().getUrl(), accounts: readTable_('Accounts').filter(a => a.Status !== 'Closed').map(accountFolderName_) };
}

/** Which account a loose file in the top folder belongs to. */
function matchAccount_(fileName, accounts) {
  const n = fileName.toLowerCase();
  return accounts.find(a => { const l4 = plain_(a.Last4); return (l4 && n.indexOf(l4) !== -1) || n.indexOf(accountFolderName_(a).toLowerCase()) !== -1 || n.indexOf(plain_(a.Name).toLowerCase()) !== -1; }) || null;
}

/** Lists what is waiting in the folder (dry run) or imports it all. */
function scanStatements_(b) {
  const user = requirePerm_(b.token, 'imports.run');
  const root = statementsRoot_();
  const accounts = readTable_('Accounts').filter(a => a.Status !== 'Closed');
  const doneIds = {}; readTable_('Imports').forEach(i => { if (i.FileID && i.Status !== 'Undone') doneIds[i.FileID] = 1; });
  const found = [];
  const collect = (folder, acc) => { const it = folder.getFiles(); while (it.hasNext()) { const f = it.next(); if (!f.isTrashed()) found.push({ file: f, account: acc || matchAccount_(f.getName(), accounts) }); } };
  collect(root, null);
  accounts.forEach(a => { const it = root.getFoldersByName(accountFolderName_(a)); if (it.hasNext()) collect(it.next(), a); });
  const results = [];
  found.forEach(x => {
    const name = x.file.getName(), id = x.file.getId();
    const r = { file: name, account: x.account ? plain_(x.account.Name) : '', status: '' };
    if (doneIds[id]) { r.status = 'Already imported'; results.push(r); return; }
    if (!STATEMENT_EXT.test(name)) { r.status = /\.pdf$/i.test(name) ? 'PDF: download the CSV or OFX version from the bank' : 'Not a statement file'; results.push(r); return; }
    if (!x.account) { r.status = 'Put it in an account folder (or add the account name or last 4 digits to the file name)'; results.push(r); return; }
    if (b.dryRun) { r.status = 'Ready'; results.push(r); return; }
    try {
      const res = importText_(user, x.account, x.file.getBlob().getDataAsString(), name, 'Google Drive', id, false);
      Object.assign(r, { status: 'Imported', added: res.added, duplicates: res.duplicates, uncategorised: res.uncategorised, from: res.from, to: res.to, importId: res.importId });
      try { const yf = yearFolder_(x.account, res.to); x.file.moveTo(yf); x.file.setName(freeName_(yf, statementFileName_(x.account, name, res.from, res.to))); } catch (e) { /* stays where it is; the FileID stops a second import */ }
    } catch (e) { r.status = 'Could not read: ' + (e && e.userMessage || 'unexpected error'); }
    results.push(r);
  });
  const imported = results.filter(r => r.status === 'Imported');
  if (!b.dryRun) log_(user.Email, 'drive_scan', root.getName(), imported.length + ' files imported, ' + imported.reduce((s, r) => s + r.added, 0) + ' transactions');
  return { folder: root.getName(), url: root.getUrl(), results, imported: imported.length, added: imported.reduce((s, r) => s + (r.added || 0), 0), dryRun: !!b.dryRun };
}

/** "ABSA Debit Card - Dec 2026.csv", or "... - Oct to Dec 2026.csv" when the statement covers several months. */
const MONTHS_SHORT_ = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function statementFileName_(acc, fileName, from, to) {
  const ext = (String(fileName).match(STATEMENT_EXT) || ['.csv'])[0].toLowerCase();
  const lab = d => { const m = /^(\d{4})-(\d{2})/.exec(String(d || '')); return m ? { y: m[1], m: MONTHS_SHORT_[Number(m[2]) - 1] } : null; };
  const a = lab(from), z = lab(to) || a || lab(ymd_(new Date()));
  const when = a && (a.y !== z.y || a.m !== z.m) ? a.m + (a.y !== z.y ? ' ' + a.y : '') + ' to ' + z.m + ' ' + z.y : z.m + ' ' + z.y;
  return (accountFolderName_(acc) + ' - ' + when).replace(/[\\/:*?"<>|]+/g, ' ').slice(0, 110) + ext;
}
/** The year folder inside the account's folder: Life Ledger Statements / <account> / <year>. */
function yearFolder_(acc, to) { return subfolder_(subfolder_(statementsRoot_(), accountFolderName_(acc)), String(to || ymd_(new Date())).slice(0, 4)); }
function freeName_(folder, name) {
  if (!folder.getFilesByName(name).hasNext()) return name;
  const dot = name.lastIndexOf('.'); for (let i = 2; i < 50; i++) { const n = name.slice(0, dot) + ' (' + i + ')' + name.slice(dot); if (!folder.getFilesByName(n).hasNext()) return n; }
  return name;
}

/** Saves an uploaded statement in the account's folder, named by account and month (best effort). */
function archiveUpload_(acc, fileName, text, to, from) {
  try {
    const folder = yearFolder_(acc, to), name = freeName_(folder, statementFileName_(acc, fileName, from, to));
    return { id: folder.createFile(name, text, 'text/plain').getId(), path: accountFolderName_(acc) + ' / ' + String(to || ymd_(new Date())).slice(0, 4) + ' / ' + name };
  } catch (e) { return null; }
}

/** Makes the account's folder as soon as the account is added (best effort). */
function accountFolder_(acc) { try { subfolder_(statementsRoot_(), accountFolderName_(acc)); } catch (e) { /* made later by Create the folders */ } }

Object.assign(ACTIONS, {
  scanStatements: scanStatements_,
  setupFolders: setupFolders_,
});
