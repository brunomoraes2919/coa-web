import{A as e,D as t,I as n,M as r,O as i,T as a,a as o,i as s,n as c,r as l}from"./index-Cge6-PSn.js";import{$ as u,$n as d,A as f,Ar as p,At as m,B as h,Bn as g,Bt as _,C as v,Cr as y,Ct as b,D as x,Dr as S,Dt as C,E as w,Er as T,Et as E,F as D,Fn as O,Fr as k,Ft as A,G as j,Gn as M,Gt as N,H as P,Ht as F,I,Ir as ee,It as te,J as ne,Jn as re,Jt as ie,K as L,Kn as ae,Kt as oe,L as se,Ln as ce,Lt as le,M as ue,Mr as de,Mt as R,N as fe,Nn as pe,Nr as me,Nt as z,O as he,Or as B,Ot as ge,P as _e,Pn as ve,Pr as ye,Pt as be,Q as xe,Qn as Se,Qt as Ce,R as we,Rn as Te,Rt as Ee,S as De,Sr as Oe,St as ke,T as Ae,Tr as je,Tt as Me,U as V,Ut as Ne,V as Pe,Vt as Fe,W as H,Wt as Ie,X as Le,Xn as Re,Xt as ze,Y as Be,Yn as Ve,Yt as U,Z as He,_ as Ue,_r as We,_t as Ge,a as Ke,ar as qe,at as Je,br as Ye,bt as Xe,c as Ze,cr as Qe,ct as $e,dt as et,er as tt,et as nt,f as rt,fr as it,ft as at,g as ot,gr as st,gt as ct,h as lt,hr as ut,ht as dt,i as ft,ir as pt,j as mt,jr as ht,jt as gt,k as _t,kr as vt,kt as yt,l as bt,lr as xt,lt as St,m as Ct,mr as wt,mt as Tt,n as Et,nn as Dt,nr as Ot,nt as kt,o as At,or as jt,ot as Mt,p as Nt,pt as Pt,q as Ft,qn as It,qt as Lt,r as Rt,rn as zt,rr as Bt,rt as Vt,s as Ht,sr as Ut,st as Wt,tr as Gt,tt as Kt,u as qt,ur as Jt,ut as Yt,v as Xt,vr as Zt,vt as Qt,w as $t,wr as en,wt as tn,x as nn,xr as rn,xt as an,y as on,yr as W,yt as sn,z as cn,zn as ln,zt as un}from"./Mapa3D-Dxwn0V7l.js";function dn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var pn={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`},G={common:{diffuse:{value:new w(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new E},alphaMap:{value:null},alphaMapTransform:{value:new E},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new E}},envmap:{envMap:{value:null},envMapRotation:{value:new E},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new E}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new E}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new E},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new E},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new E},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new E}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new E}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new E}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new w(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new w(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new E},alphaTest:{value:0},uvTransform:{value:new E}},sprite:{diffuse:{value:new w(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new E},alphaMap:{value:null},alphaMapTransform:{value:new E},alphaTest:{value:0}}},mn={basic:{uniforms:me([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:pn.meshbasic_vert,fragmentShader:pn.meshbasic_frag},lambert:{uniforms:me([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new w(0)},envMapIntensity:{value:1}}]),vertexShader:pn.meshlambert_vert,fragmentShader:pn.meshlambert_frag},phong:{uniforms:me([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new w(0)},specular:{value:new w(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pn.meshphong_vert,fragmentShader:pn.meshphong_frag},standard:{uniforms:me([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new w(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pn.meshphysical_vert,fragmentShader:pn.meshphysical_frag},toon:{uniforms:me([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new w(0)}}]),vertexShader:pn.meshtoon_vert,fragmentShader:pn.meshtoon_frag},matcap:{uniforms:me([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:pn.meshmatcap_vert,fragmentShader:pn.meshmatcap_frag},points:{uniforms:me([G.points,G.fog]),vertexShader:pn.points_vert,fragmentShader:pn.points_frag},dashed:{uniforms:me([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pn.linedashed_vert,fragmentShader:pn.linedashed_frag},depth:{uniforms:me([G.common,G.displacementmap]),vertexShader:pn.depth_vert,fragmentShader:pn.depth_frag},normal:{uniforms:me([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:pn.meshnormal_vert,fragmentShader:pn.meshnormal_frag},sprite:{uniforms:me([G.sprite,G.fog]),vertexShader:pn.sprite_vert,fragmentShader:pn.sprite_frag},background:{uniforms:{uvTransform:{value:new E},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pn.background_vert,fragmentShader:pn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new E}},vertexShader:pn.backgroundCube_vert,fragmentShader:pn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pn.cube_vert,fragmentShader:pn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pn.equirect_vert,fragmentShader:pn.equirect_frag},distance:{uniforms:me([G.common,G.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pn.distance_vert,fragmentShader:pn.distance_frag},shadow:{uniforms:me([G.lights,G.fog,{color:{value:new w(0)},opacity:{value:1}}]),vertexShader:pn.shadow_vert,fragmentShader:pn.shadow_frag}};mn.physical={uniforms:me([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new E},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new E},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new E},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new E},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new E},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new E},sheen:{value:0},sheenColor:{value:new w(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new E},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new E},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new E},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new E},attenuationDistance:{value:0},attenuationColor:{value:new w(0)},specularColor:{value:new w(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new E},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new E},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new E}}]),vertexShader:pn.meshphysical_vert,fragmentShader:pn.meshphysical_frag};var hn={r:0,b:0,g:0},gn=new C,_n=new E;_n.set(-1,0,0,0,1,0,0,0,1);function vn(e,t,n,r,i,a){let o=new w(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ge(new Ue(1,1,1),new re({name:`BackgroundCubeMaterial`,uniforms:je(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_n),l.material.toneMapped=x.getTransfer(i.colorSpace)!==ae,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ge(new Ie(2,2),new re({name:`BackgroundMaterial`,uniforms:je(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=x.getTransfer(i.colorSpace)!==ae,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(hn,ht(e)),n.buffers.color.setClear(hn.r,hn.g,hn.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function yn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function bn(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function xn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(k(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&k(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&k(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Sn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ne,s=new E,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Cn=class extends y{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new f(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ue(5,5,5),i=new re({name:`CubemapFromEquirect`,uniforms:je(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ge(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ct),new he(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},wn=256,Tn=3,En=20,Dn=256,On=16,kn=3,An=new W,jn=new w,Mn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new he(1,10,null),this._boxMesh=new ge(new Ue(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=An}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(jn));let h=new he(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wn,vt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?wn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Nn(e,!1,!1),n=Math.log2(e)-Tn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=zn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fn(),this._integrationMaterial=In());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/On);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-kn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Dn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ln());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Nn(e,t,n){return new Cn(e,{minFilter:Ge,generateMipmaps:t,type:xe,colorSpace:sn,depthBuffer:n})}function Pn(e,t,n){return new re({name:e,uniforms:t,vertexShader:pn.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Fn(){return Pn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dn}u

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
	`)}function In(){return Pn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:On}},`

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
	`)}function Ln(){return Pn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${En}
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
	`)}function Rn(){return Pn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function zn(){return Pn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Bn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Cn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Mn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Mn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Vn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ee(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Hn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0?(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++,t):t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Qe:Ut)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Un(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Wn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Gn(e,t,n){let r=new WeakMap,i=new Ye;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fe(h,p,m,u);g.type=Ft,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Zt(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Kn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var qn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Jn(e,t,n,r,i,a){let o=new y(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new on;u.setAttribute(`position`,new L([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new L([0,2,0,0,2,0],2));let d=new O({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ge(u,d),p=new _(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,b=null,S=[],C=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new y(t,n,{type:xe,depthBuffer:!1,stencilBuffer:!1}),c=new y(t,n,{type:xe,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new se(t,n),a===!0&&(l.format=I,l.type=it)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&S.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<S.length;i++){let a=S[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},x.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=qn[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Yn=new Bt,Xn=new se(1,1),Zn=new _t(1),Qn=new fe,$n=new ue,er=new f,tr=[],nr=[],rr=new Float32Array(16),ir=new Float32Array(9),ar=new Float32Array(4);function or(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=tr[i];if(a===void 0&&(a=new Float32Array(i),tr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function sr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function cr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function lr(e,t){let n=nr[t];n===void 0&&(n=new Int32Array(t),nr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ur(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function dr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sr(n,t))return;e.uniform2fv(this.addr,t),cr(n,t)}}function fr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sr(n,t))return;e.uniform3fv(this.addr,t),cr(n,t)}}function pr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sr(n,t))return;e.uniform4fv(this.addr,t),cr(n,t)}}function mr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cr(n,t)}else{if(sr(n,r))return;ar.set(r),e.uniformMatrix2fv(this.addr,!1,ar),cr(n,r)}}function hr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cr(n,t)}else{if(sr(n,r))return;ir.set(r),e.uniformMatrix3fv(this.addr,!1,ir),cr(n,r)}}function gr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cr(n,t)}else{if(sr(n,r))return;rr.set(r),e.uniformMatrix4fv(this.addr,!1,rr),cr(n,r)}}function _r(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function vr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sr(n,t))return;e.uniform2iv(this.addr,t),cr(n,t)}}function yr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sr(n,t))return;e.uniform3iv(this.addr,t),cr(n,t)}}function br(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sr(n,t))return;e.uniform4iv(this.addr,t),cr(n,t)}}function xr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Sr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sr(n,t))return;e.uniform2uiv(this.addr,t),cr(n,t)}}function Cr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sr(n,t))return;e.uniform3uiv(this.addr,t),cr(n,t)}}function wr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sr(n,t))return;e.uniform4uiv(this.addr,t),cr(n,t)}}function Tr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Er(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Tr(Xn):Yn,n.setTexture2D(t||a,i)}function Dr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||$n,i)}function Or(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Tr(Zn):er,n.setTextureCube(t||a,i)}function kr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Qn,i)}function Ar(e){switch(e){case 5126:return ur;case 35664:return dr;case 35665:return fr;case 35666:return pr;case 35674:return mr;case 35675:return hr;case 35676:return gr;case 5124:case 35670:return _r;case 35667:case 35671:return vr;case 35668:case 35672:return yr;case 35669:case 35673:return br;case 5125:return xr;case 36294:return Sr;case 36295:return Cr;case 36296:return wr;case 35678:case 36198:case 36298:case 36306:case 35682:return Er;case 35679:case 36299:case 36307:return Dr;case 35680:case 36300:case 36308:case 36293:return Or;case 36289:case 36303:case 36311:case 36292:return kr}}function jr(e,t){e.uniform1fv(this.addr,t)}function Mr(e,t){let n=or(t,this.size,2);e.uniform2fv(this.addr,n)}function Nr(e,t){let n=or(t,this.size,3);e.uniform3fv(this.addr,n)}function Pr(e,t){let n=or(t,this.size,4);e.uniform4fv(this.addr,n)}function Fr(e,t){let n=or(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ir(e,t){let n=or(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Lr(e,t){let n=or(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Rr(e,t){e.uniform1iv(this.addr,t)}function zr(e,t){e.uniform2iv(this.addr,t)}function Br(e,t){e.uniform3iv(this.addr,t)}function Vr(e,t){e.uniform4iv(this.addr,t)}function Hr(e,t){e.uniform1uiv(this.addr,t)}function Ur(e,t){e.uniform2uiv(this.addr,t)}function Wr(e,t){e.uniform3uiv(this.addr,t)}function Gr(e,t){e.uniform4uiv(this.addr,t)}function Kr(e,t,n){let r=this.cache,i=t.length,a=lr(n,i);sr(r,a)||(e.uniform1iv(this.addr,a),cr(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Tr(Xn):Yn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function qr(e,t,n){let r=this.cache,i=t.length,a=lr(n,i);sr(r,a)||(e.uniform1iv(this.addr,a),cr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||$n,a[e])}function Jr(e,t,n){let r=this.cache,i=t.length,a=lr(n,i);sr(r,a)||(e.uniform1iv(this.addr,a),cr(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Tr(Zn):er;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Yr(e,t,n){let r=this.cache,i=t.length,a=lr(n,i);sr(r,a)||(e.uniform1iv(this.addr,a),cr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Qn,a[e])}function Xr(e){switch(e){case 5126:return jr;case 35664:return Mr;case 35665:return Nr;case 35666:return Pr;case 35674:return Fr;case 35675:return Ir;case 35676:return Lr;case 5124:case 35670:return Rr;case 35667:case 35671:return zr;case 35668:case 35672:return Br;case 35669:case 35673:return Vr;case 5125:return Hr;case 36294:return Ur;case 36295:return Wr;case 36296:return Gr;case 35678:case 36198:case 36298:case 36306:case 35682:return Kr;case 35679:case 36299:case 36307:return qr;case 35680:case 36300:case 36308:case 36293:return Jr;case 36289:case 36303:case 36311:case 36292:return Yr}}var Zr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ar(t.type)}},Qr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xr(t.type)}},$r=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ei=/(\w+)(\])?(\[|\.)?/g;function ti(e,t){e.seq.push(t),e.map[t.id]=t}function ni(e,t,n){let r=e.name,i=r.length;for(ei.lastIndex=0;;){let a=ei.exec(r),o=ei.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ti(n,l===void 0?new Zr(s,e,t):new Qr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new $r(s),ti(n,e)),n=e}}}var ri=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ni(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ii(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ai=37297,oi=0;function si(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ci=new E;function li(e){x._getMatrix(ci,x.workingColorSpace,e);let t=`mat3( ${ci.elements.map(e=>e.toFixed(4))} )`;switch(x.getTransfer(e)){case Xe:return[t,`LinearTransferOETF`];case ae:return[t,`sRGBTransferOETF`];default:return k(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ui(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+si(e.getShaderSource(t),r)}return i}function di(e,t){let n=li(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var fi={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function pi(e,t){let n=fi[t];return n===void 0?(k(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var mi=new W;function hi(){return x.getLuminanceCoefficients(mi),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${mi.x.toFixed(4)}, ${mi.y.toFixed(4)}, ${mi.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function gi(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yi).join(`
`)}function _i(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function vi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function yi(e){return e!==``}function bi(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xi(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Si=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ci(e){return e.replace(Si,wi)}function wi(e,t){let n=pn[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ci(n)}var Ti=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ei(e){return e.replace(Ti,Di)}function Di(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Oi(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ki={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ai(e){return ki[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ji={302:`ENVMAP_MODE_REFRACTION`};function Mi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ji[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ni={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Pi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ni[e.combine]||`ENVMAP_BLENDING_NONE`}function Fi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ai(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Mi(n),d=Pi(n),f=gi(n),p=_i(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yi).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yi).join(`
`),g.length>0&&(g+=`
`)):(h=[Oi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yi).join(`
`),g=[Oi(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:pn.tonemapping_pars_fragment,n.toneMapping===0?``:pi(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,pn.colorspace_pars_fragment,di(`linearToOutputTexel`,n.outputColorSpace),hi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yi).join(`
`)),o=Ci(o),o=bi(o,n),o=xi(o,n),s=Ci(s),s=bi(s,n),s=xi(s,n),o=Ei(o),s=Ei(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ii(i,i.VERTEX_SHADER,v),x=ii(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ui(i,b,`vertex`),n=ui(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):k(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ri(i,m),w=vi(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ai)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=oi++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ii=0,Li=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ri(e),t.set(e,n)),n}},Ri=class{constructor(e){this.id=Ii++,this.code=e,this.usedTimes=0}};function zi(e){return e===1030||e===37490||e===36285}function Bi(e,t,n,r,i,a){let o=new et,s=new Li,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision),C!==i.precision&&k(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`));let w=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,T=w===void 0?0:w.length,E=0;_.morphAttributes.position!==void 0&&(E=1),_.morphAttributes.normal!==void 0&&(E=2),_.morphAttributes.color!==void 0&&(E=3);let D,O,A,j;if(S){let e=mn[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),P=m.isInstancedMesh===!0,F=m.isBatchedMesh===!0,I=!!i.map,ee=!!i.matcap,te=!!b,ne=te&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,L=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,R=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,z=i.sheen>0,he=i.transmission>0,B=ue&&!!i.anisotropyMap,ge=de&&!!i.clearcoatMap,_e=de&&!!i.clearcoatNormalMap,ve=de&&!!i.clearcoatRoughnessMap,ye=R&&!!i.diffuseRoughnessMap,be=me&&!!i.iridescenceMap,xe=me&&!!i.iridescenceThicknessMap,Se=z&&!!i.sheenColorMap,Ce=z&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=he&&!!i.transmissionMap,Oe=he&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,je=i.alphaTest>0,Me=!!i.alphaHash,V=!!i.extensions,Ne=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:F,batchingColor:F&&m._colorsTexture!==null,instancing:P,instancingColor:P&&m.instanceColor!==null,instancingMorph:P&&m.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:x.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:I,matcap:ee,envMap:te,envMapMode:te&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?Pe.length-1:null,envMapSize:ne?Pe[0].width:null,aoMap:re,lightMap:ie,bumpMap:L,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&zi(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:B,clearcoat:de,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:R,diffuseRoughnessMap:ye,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:z,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:he,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:Me,combine:i.combine,mapUv:I&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:L&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:B&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:De&&p(i.transmissionMap.channel),thicknessMapUv:Oe&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(I||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:I&&i.map.isVideoTexture===!0&&x.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&x.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:V&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(V&&i.extensions.multiDraw===!0||F)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=mn[t];n=xt.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Fi(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:l,dispose:C}}function Vi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Hi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ui(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Wi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Hi),r.length>1&&r.sort(t||Ui),i.length>1&&i.sort(t||Ui)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Gi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Wi,e.set(t,[i])):n>=r.length?(i=new Wi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ki(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new w};break;case`SpotLight`:n={position:new W,direction:new W,color:new w,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new w,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new w,groundColor:new w};break;case`RectAreaLight`:n={color:new w,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function qi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ji=0;function Yi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Xi(e){let t=new Ki,n=qi(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new C,o=new C;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Yi);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ji++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Zi(e){let t=new Xi(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Qi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Zi(e),t.set(n,[a])):r>=i.length?(a=new Zi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var $i=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ea=`uniform sampler2D shadow_pass;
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
}`,ta=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],na=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],ra=new C,ia=new W,aa=new W;function oa(e,t,n){let r=new ne,i=new Zt,a=new Zt,o=new Ye,s=new m,c=new gt,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:$i,fragmentShader:ea}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new on;h.setAttribute(`position`,new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ge(h,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(k(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=v!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){k(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){k(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new y(i.x,i.y,{format:pe,type:xe,minFilter:ct,magFilter:ct,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new se(i.x,i.y,Ft),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=D,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=A,d.map.depthTexture.magFilter=A}else l.isPointLight?(d.map=new Cn(i.x),d.map.depthTexture=new _t(i.x,wt)):(d.map=new y(i.x,i.y),d.map.depthTexture=new se(i.x,i.y,wt)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=D,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ct,d.map.depthTexture.magFilter=ct):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=A,d.map.depthTexture.magFilter=A);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ia.setFromMatrixPosition(l.matrixWorld),e.position.copy(ia),aa.copy(e.position),aa.add(ta[t]),e.up.copy(na[t]),e.lookAt(aa),e.updateMatrixWorld(),n.makeTranslation(-ia.x,-ia.y,-ia.z),ra.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ra,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new y(i.x,i.y,{format:pe,type:xe}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function sa(e,t){function n(){let t=!1,n=new Ye,r=null,i=new Ye(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ln[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,T=new w(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,I=e.getParameter(e.VERSION);I.indexOf(`WebGL`)===-1?I.indexOf(`OpenGL ES`)!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),P=F>=2):(F=parseFloat(/^WebGL (\d)/.exec(I)[1]),P=F>=1);let ee=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Ye().fromArray(ne),L=new Ye().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),se(e.DEPTH_TEST),o.setFunc(3),z(!1),he(1),se(e.CULL_FACE),pe(0);function se(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let R={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};R[103]=e.MIN,R[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(ce(e.BLEND),g=!1);return}if(g===!1&&(se(e.BLEND),g=!0),t!==5){if(t!==_||u!==D){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,T.set(0,0,0),E=0,_=t,D=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(R[n],R[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),_=t,D=!1}function me(t,n){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),z(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function z(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function he(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function ge(t){t!==A&&(P&&e.lineWidth(t),A=t)}function _e(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(j=n,M=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function ve(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+N-1),ee!==t&&(e.activeTexture(t),ee=t)}function be(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+N-1:ee);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function xe(){let t=te[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(t){return d[t]===void 0?e.getParameter(t):d[t]}function V(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function Pe(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function H(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,T=new w(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,ie.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:se,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:pe,setMaterial:me,setFlipSided:z,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:Ae,texImage3D:je,pixelStorei:V,getParameter:Me,updateUBOMapping:Fe,uniformBlockBinding:H,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:Ne,viewport:Pe,reset:Ie}}function ca(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Zt,u=new WeakMap,d=new Set,f,m=new WeakMap,h=new Set,g=new FinalizationRegistry(e=>h.delete(e)),_=!1;try{_=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function v(e,t){return _?new OffscreenCanvas(e,t):S(`canvas`)}function y(e,t,n){let r=1,i=Ie(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=v(n,a));let o=t?v(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),k(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&k(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];k(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||k(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Xe:x.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,k(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,h.add(t),g.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(h.delete(t),g.unregister(t))}function M(e){P(e.target)}function N(e){F(e.target)}function P(e){e.removeEventListener(`dispose`,M),j(e),ne(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function F(e){e.removeEventListener(`dispose`,N),j(e),ie(e)}function ee(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?F(t):P(t))}h.clear(),d.clear()}function ne(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}function ie(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&P(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let L=0;function ae(){L=0}function oe(){return L}function se(e){L=e}function ce(){let e=L;return e>=i.maxTextures&&k(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),L+=1,e}function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,i){let a=r.get(t);if(t.isVideoTexture&&Fe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)k(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)k(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function R(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){xe(a,t,i);return}t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){xe(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){Se(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[Te]:e.REPEAT,[Ae]:e.CLAMP_TO_EDGE,[be]:e.MIRRORED_REPEAT},z={[A]:e.NEAREST,[le]:e.NEAREST_MIPMAP_NEAREST,[te]:e.NEAREST_MIPMAP_LINEAR,[ct]:e.LINEAR,[Qt]:e.LINEAR_MIPMAP_NEAREST,[Ge]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&k(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,z[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,z[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),O(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=ue(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ve(n.start,r.width,4),c=ve(t.start,r.width,4);n.start<=i+1&&a===c&&ve(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function xe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=_e(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=x.getPrimaries(x.workingColorSpace),r=o.colorSpace===``?null:x.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=y(o.image,!1,i.maxTextureSize);t=H(o,t);let r=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=T(o.internalFormat,r,m,o.normalized,o.colorSpace,o.isVideoTexture);ge(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,S=f.__version===void 0||l===!0,w=u.dataReady,O=D(o,t);if(o.isDepthTexture)h=E(o.format===I,o.type),S&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,null));else if(o.isDataTexture){if(_.length>0){v&&S&&n.texStorage2D(e.TEXTURE_2D,O,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data);o.generateMipmaps=!1}else v?(S&&n.texStorage2D(e.TEXTURE_2D,O,h,t.width,t.height),w&&ye(o,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,h,_[0].width,_[0].height,t.depth);for(let i=0,a=_.length;i<a;i++)if(g=_[i],o.format!==1023){if(r!==null){if(v){if(w){if(o.layerUpdates.size>0){let t=p(g.width,g.height,o.format,o.type);for(let a of o.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else k(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?w&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&S&&n.texStorage2D(e.TEXTURE_2D,O,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],o.format===1023?v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data):r===null?k(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?w&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,h,t.width,t.height,t.depth),w){if(o.layerUpdates.size>0){let i=p(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,m,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,m,t.data)}else if(o.isData3DTexture)v?(S&&n.texStorage3D(e.TEXTURE_3D,O,h,t.width,t.height,t.depth),w&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,m,t.data);else if(o.isFramebufferTexture){if(S){if(v)n.texStorage2D(e.TEXTURE_2D,O,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<O;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&S){let t=Ie(_[0]);n.texStorage2D(e.TEXTURE_2D,O,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,g):n.texImage2D(e.TEXTURE_2D,t,h,r,m,g);o.generateMipmaps=!1}else if(v){if(S){let r=Ie(t);n.texStorage2D(e.TEXTURE_2D,O,h,r.width,r.height)}w&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,m,t);b(o)&&o.mipmapsAutoUpdate===!0&&C(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,o,s){if(o.image.length!==6)return;let c=_e(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=x.getPrimaries(x.workingColorSpace),r=o.colorSpace===``?null:x.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=y(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=H(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=T(o.internalFormat,g,_,o.normalized,o.colorSpace),S=o.isVideoTexture!==!0,w=u.__version===void 0||c===!0,O=l.dataReady,A=D(o,h);ge(e.TEXTURE_CUBE_MAP,o);let j;if(o.isDepthTexture){if(v=E(o.format===I,o.type),w){if(S)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){S&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,A,v,h.width,h.height);for(let t=0;t<6;t++){j=m[t].mipmaps;for(let r=0;r<j.length;r++){let i=j[r];o.format===1023?S?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?k(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):S?O&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(j=o.mipmaps,S&&w){j.length>0&&A++;let t=Ie(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,A,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){S?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<j.length;r++){let i=j[r].image[t].image;S?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{S?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<j.length;r++){let i=j[r];S?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}b(o)&&o.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=T(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ne(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ne(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ne(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=T(o.internalFormat,c,l,o.normalized,o.colorSpace);Pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ne(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ne(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;(!c.__webglTexture||l.width!==i.width||l.height!==i.height)&&(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):de(i.depthTexture,0);let u=c.__webglTexture,d=Ne(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function De(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ee(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ee(i.__webglFramebuffer[0],t,0):Ee(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),we(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),we(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(t,n,i){let a=r.get(t);n!==void 0&&Ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&De(t)}function ke(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,N),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=T(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ne(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),we(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ge(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);b(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ge(c,a),Ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),b(a)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ge(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);b(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&De(t)}function je(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(b(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}}let Me=[];function V(t){if(t.samples>0){if(Pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Me.length=0,Me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Me.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Ne(e){return Math.min(i.maxSamples,e.samples)}function Pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Fe(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function H(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(x.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&k(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ie(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ce,this.resetTextureUnits=ae,this.getTextureUnits=oe,this.setTextureUnits=se,this.setTexture2D=de,this.setTexture2DArray=R,this.setTexture3D=fe,this.setTextureCube=pe,this.rebindTextures=Oe,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Pe,this.dispose=ee}function la(e,t){function n(n,r=``){let i,a=x.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ua=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,da=`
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

}`,fa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new V(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new re({vertexShader:ua,fragmentShader:da,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new Ie(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pa=class extends P{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new fa,g={},_=t.getContextAttributes(),v=null,b=null,x=[],S=[],C=new Zt,w=null,T=null,E=new F;E.viewport=new Ye;let O=new F;O.viewport=new Ye;let A=[E,O],j=new Ct,M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new en,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new en,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new en,x[e]=t),t.getHandSpace()};function P(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,b=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&k(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&k(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?I:D,a=_.stencil?it:wt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new y(d.textureWidth,d.textureHeight,{format:Dt,type:Jt,depthTexture:new se(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new y(f.framebufferWidth,f.framebufferHeight,{format:Dt,type:Jt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=E.near=t,j.far=O.far=E.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,E.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ne(j,i);for(let e=0;e<a.length;e++)ne(a[e],i);j.projectionMatrix.copy(E.projectionMatrix),j.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),re(e,j,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ce*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ie=null;function L(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new F,o.layers.enable(n),o.viewport=new Ye,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new V,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ae=new dn;ae.setAnimationLoop(L),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},ma=new C,ha=new E;ha.set(-1,0,0,0,1,0,0,0,1);function ga(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ht(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ma.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ha),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function _a(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?k(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):k(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var va=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ya=null;function ba(){return ya===null&&(ya=new _e(va,16,16,pe,xe),ya.name=`DFG_LUT`,ya.minFilter=ct,ya.magFilter=ct,ya.wrapS=Ae,ya.wrapT=Ae,ya.generateMipmaps=!1,ya.needsUpdate=!0),ya}var xa=class{constructor(e={}){let{canvas:t=T(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Jt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([zt,ve,ce]),g=new Set([Jt,wt,We,it,ut,st]),_=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},S=null,E=null,D=[],O=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,N=!1,P=null,F=null,I=null,ee=null;this._outputColorSpace=M;let te=0,re=0,ie=null,L=-1,ae=null,oe=new Ye,se=new Ye,le=null,ue=new w(0),R=0,fe=t.width,pe=t.height,me=1,z=null,he=null,ge=new Ye(0,0,fe,pe),_e=new Ye(0,0,fe,pe),be=!1,Se=new ne,Ce=new Be,we=!1,Te=!1,Ee=new C,De=new W,ke=new Ye,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Me(){return ie===null?me:1}let V=n;function Ne(e,n){return t.getContext(e,n)}let Pe,Fe,H,Ie,Le,Re,ze,Ve,U,He,Ue,Ke,qe,Je,Xe,Ze,Qe,$e,et,tt,nt,rt,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,ft,!1),V===null){let t=`webgl2`;if(V=Ne(t,e),V===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),B(`WebGLRenderer: `+e.message),e}function ot(){Pe=new Vn(V),Pe.init(),nt=new la(V,Pe),Fe=new xn(V,Pe,e,nt),H=new sa(V,Pe),Fe.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),F=V.createFramebuffer(),I=V.createFramebuffer(),ee=V.createFramebuffer(),Ie=new Wn(V),Le=new Vi,Re=new ca(V,Pe,H,Le,Fe,nt,Ie),ze=new Bn(j),Ve=new fn(V),rt=new yn(V,Ve),U=new Hn(V,Ve,Ie,rt),He=new Kn(V,U,Ve,rt,Ie),$e=new Gn(V,Fe,Re),Xe=new Sn(Le),Ue=new Bi(j,ze,Pe,Fe,rt,Xe),Ke=new ga(j,Le),qe=new Gi,Je=new Qi(Pe),Qe=new vn(j,ze,H,He,p,s),Ze=new oa(j,He,Fe),at=new _a(V,Ie,Fe,H),et=new bn(V,Pe,Ie),tt=new Un(V,Pe,Ie),Ie.programs=Ue.programs,j.capabilities=Fe,j.extensions=Pe,j.properties=Le,j.renderLists=qe,j.shadowMap=Ze,j.state=H,j.info=Ie}m!==1009&&(A=new Jn(m,t.width,t.height,o,r,i));let ct=new pa(j,V);this.xr=ct,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){if(ct.isPresenting){k(`WebGLRenderer: Can't change size while VR device is presenting.`);return}fe=e,pe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009){B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){k(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),H.viewport(oe.copy(ge).multiplyScalar(Me()).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),H.scissor(se.copy(_e).multiplyScalar(Me()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){H.setScissorTest(be=e)},this.setOpaqueSort=function(e){z=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ie!==null){let t=ie.texture.format;e=h.has(t)}if(e){let e=ie.texture.type,t=g.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,V.clearBufferuiv(V.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,V.clearBufferiv(V.COLOR,0,v))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),Qe.dispose(),qe.dispose(),Je.dispose(),Re.dispose(),Le.dispose(),ze.dispose(),He.dispose(),U.dispose(),rt.dispose(),at.dispose(),Ue.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,yt),ct.removeEventListener(`sessionend`,bt),xt.stop()};function lt(e){e.preventDefault(),de(`WebGLRenderer: Context Lost.`),N=!0}function dt(){de(`WebGLRenderer: Context Restored.`),N=!1;let e=Ie.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;ot(),Ie.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function ft(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pt(e){let t=e.target;t.removeEventListener(`dispose`,pt),mt(t)}function mt(e){ht(e),Le.remove(e)}function ht(e){let t=Le.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ae);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Nt(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=U.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=et;if(c!==null&&(h=Ve.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*Me()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*Me()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(Pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=Le.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),we===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,kt(e,t,r),e.side=0,e.needsUpdate=!0,kt(e,t,r),e.side=2):kt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),E=Je.get(n),E.init(t),O.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),Te=this.localClippingEnabled,we=Xe.init(this.clippingPlanes,Te),we===!0&&Xe.setGlobalState(this.clippingPlanes,t),P!==null&&Ze.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),E=O.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=Le.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new dn;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,ct.setAnimationLoop(e),e===null?xt.stop():xt.start()},ct.addEventListener(`sessionstart`,yt),ct.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(N===!0)return;P!==null&&P.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=A!==null&&(ie===null||n)&&A.begin(j,ie);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,ie),E=Je.get(e,O.length),E.init(t),E.state.textureUnits=Re.getTextureUnits(),O.push(E),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,Oe,t.reversedDepth),Te=this.localClippingEnabled,we=Xe.init(this.clippingPlanes,Te),S=qe.get(e,D.length),S.init(),D.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,j.sortObjects)}St(e,t,0,j.sortObjects),S.finish(),P!==null&&P.updateLights(E.state.lightsArray),j.sortObjects===!0&&S.sort(z,he),je=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,je&&Qe.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&Xe.beginShadows();let i=E.state.shadowsArray;if(Ze.render(i,e,t),we===!0&&Xe.endShadows(),(r&&A.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Tt(n,r,e,a)}je&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(S,e,n,n.viewport)}}else r.length>0&&Tt(n,r,e,t),je&&Qe.render(e),Ct(S,e,t)}ie!==null&&re===0&&(Re.updateMultisampleRenderTarget(ie),Re.updateRenderTargetMipmap(ie)),r&&A.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),rt.resetDefaultState(),L=-1,ae=null,O.pop(),O.length>0?(E=O[O.length-1],Re.setTextureUnits(E.state.textureUnits),we===!0&&Xe.setGlobalState(j.clippingPlanes,E.state.camera)):E=null,D.pop(),S=D.length>0?D[D.length-1]:null,P!==null&&P.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ke.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=He.update(e),a=e.material;a.visible&&S.push(e,i,a,n,ke.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ke.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ke.copy(e.boundingSphere.center)),ke.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,ke.z,s,t)}}else a.visible&&S.push(e,i,a,n,ke.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),we===!0&&Xe.setGlobalState(j.clippingPlanes,n),r&&H.viewport(oe.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=Pe.has(`EXT_color_buffer_half_float`)||Pe.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new y(1,1,{generateMipmaps:!0,type:e?xe:Jt,minFilter:Ge,samples:Math.max(4,Fe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:x.workingColorSpace})}let a=E.state.transmissionRenderTarget[r.id],o=r.viewport||oe;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(ue),R=j.getClearAlpha(),R<1&&j.setClearColor(16777215,.5),j.clear(),je&&Qe.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),we===!0&&Xe.setGlobalState(j.clippingPlanes,r),Et(e,n,r),Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a),Pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Dt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(ue,R),d!==void 0&&(r.viewport=d),j.toneMapping=u}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Dt(o,t,n,s,l,c)}}function Dt(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function Ot(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function kt(e,t,n){t.isScene!==!0&&(t=Ae);let r=Le.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Mt(e,s),d}else s.uniforms=Ue.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,j),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Xe.uniform),Mt(e,s),r.needsLights=Ft(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ot(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function At(e,t,n,r,i){let a=Le.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=kt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function jt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ri.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Mt(e,t){let n=Le.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Nt(e,t,n,r,i){t.isScene!==!0&&(t=Ae),Re.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ie===null?j.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:x.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Le.get(r),y=E.state.lights;if(we===!0&&(Te===!0||e!==ae)){let t=e===ae&&r.id===L;Xe.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Xe.numPlanes||v.numIntersection!==Xe.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ot(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?At(r,t,i,s,h):kt(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,w,v));let T=!1,D=!1,O=!1,k=w.getUniforms(),A=v.uniforms;if(H.useProgram(w.program)&&(T=!0,D=!0,O=!0),r.id!==L&&(L=r.id,D=!0),T||ae!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(V,`projectionMatrix`,e.projectionMatrix),k.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(V,De.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&k.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,D=!0,O=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&k.setValue(V,`sunShadowMap`,y.state.sunShadowMap,Re),y.state.directionalShadowMap.length>0&&k.setValue(V,`directionalShadowMap`,y.state.directionalShadowMap,Re),y.state.spotShadowMap.length>0&&k.setValue(V,`spotShadowMap`,y.state.spotShadowMap,Re),y.state.pointShadowMap.length>0&&k.setValue(V,`pointShadowMap`,y.state.pointShadowMap,Re)),i.isSkinnedMesh){k.setOptional(V,i,`bindMatrix`),k.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(V,`boneTexture`,e.boneTexture,Re))}i.isBatchedMesh&&(k.setOptional(V,i,`batchingTexture`),k.setValue(V,`batchingTexture`,i._matricesTexture,Re),k.setOptional(V,i,`batchingIdTexture`),k.setValue(V,`batchingIdTexture`,i._indirectTexture,Re),k.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(V,`batchingColorTexture`,i._colorsTexture,Re));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&$e.update(i,n,w),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=ba()),D){if(k.setValue(V,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&Pt(A,O),a&&r.fog===!0&&Ke.refreshFogUniforms(A,a),Ke.refreshMaterialUniforms(A,r,me,pe,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=b,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}ri.upload(V,jt(v),A,Re)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ri.upload(V,jt(v),A,Re),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(V,`center`,i.center),k.setValue(V,`modelViewMatrix`,i.modelViewMatrix),k.setValue(V,`normalMatrix`,i.normalMatrix),k.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,w),at.bind(n,w)}}return w}function Pt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ft(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(e,t,n){let r=Le.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Le.get(e.texture).__webglTexture=t,Le.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Le.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ie=e,te=t,re=n;let r=null,i=!1,a=!1;if(e){let o=Le.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),se.copy(e.scissor),le=e.scissorTest,H.viewport(oe),H.scissor(se),H.setScissorTest(le),L=-1;return}if(o.__webglFramebuffer===void 0)Re.setupRenderTarget(e);else if(o.__hasExternalTextures)Re.rebindTextures(e,Le.get(e.texture).__webglTexture,Le.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Le.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Re.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Le.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Re.useMultisampledRTT(e)===!1?Le.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),se.copy(e.scissor),le=e.scissorTest}else oe.copy(ge).multiplyScalar(me).floor(),se.copy(_e).multiplyScalar(me).floor(),le=be;if(n!==0&&(r=F),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(oe),H.scissor(se),H.setScissorTest(le),i){let r=Le.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Le.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Le.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}L=-1};function It(e){let t=Le.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Le.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){H.bindFramebuffer(V.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=It(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=ie===null?null:Le.get(ie).__webglFramebuffer;H.bindFramebuffer(V.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Le.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(V.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let d=It(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let p=ie===null?null:Le.get(ie).__webglFramebuffer;H.bindFramebuffer(V.FRAMEBUFFER,p);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await ye(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(f),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Re.setTexture2D(e,0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(Re.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Re.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(Re.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Le.get(e),r=Le.get(t),h=Le.get(n.__renderTarget),g=Le.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Le.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Le.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Le.has(e)){let n=Le.get(e),r=Le.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,I),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,ee);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){Le.get(e).__webglFramebuffer===void 0&&Re.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Re.setTextureCube(e,0):e.isData3DTexture?Re.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Re.setTexture2DArray(e,0):Re.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){te=0,re=0,ie=null,H.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Oe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=x._getDrawingBufferColorSpace(e),t.unpackColorSpace=x._getUnpackColorSpace()}},Sa=(function(){var e=`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`,t=`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`,n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),r=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var i=WebAssembly.validate(n)?s(t):s(e),a,o=WebAssembly.instantiate(i,{}).then(function(e){a=e.instance,a.exports.__wasm_call_ctors()});function s(e){for(var t=new Uint8Array(e.length),n=0;n<e.length;++n){var i=e.charCodeAt(n);t[n]=i>96?i-97:i>64?i-39:i+4}for(var a=0,n=0;n<e.length;++n)t[a++]=t[n]<60?r[t[n]]:(t[n]-60)*64+t[++n];return t.buffer.slice(0,a)}function c(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var l={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},u={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},d=[],f=0;function p(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function m(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(i)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+g.name+`;`+c.toString()+g.toString(),n=new Blob([t],{type:`text/javascript`}),r=URL.createObjectURL(n),a=d.length;a<e;++a)d[a]=p(r);for(var a=e;a<d.length;++a)d[a].object.postMessage({});d.length=e,URL.revokeObjectURL(r)}function h(e,t,n,r,i){for(var a=d[0],o=1;o<d.length;++o)d[o].pending<a.pending&&(a=d[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++f;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function g(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);c(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:o,supported:!0,useWorkers:function(e){m(e)},decodeVertexBuffer:function(e,t,n,r,i){c(a,a.exports.meshopt_decodeVertexBuffer,e,t,n,r,a.exports[l[i]])},decodeIndexBuffer:function(e,t,n,r){c(a,a.exports.meshopt_decodeIndexBuffer,e,t,n,r)},decodeIndexSequence:function(e,t,n,r){c(a,a.exports.meshopt_decodeIndexSequence,e,t,n,r)},decodeGltfBuffer:function(e,t,n,r,i,o){c(a,a.exports[u[i]],e,t,n,r,a.exports[l[o]])},decodeGltfBufferAsync:function(e,t,n,r,i){return d.length>0?h(e,t,n,u[r],l[i]):o.then(function(){var o=new Uint8Array(e*t);return c(a,a.exports[u[r]],o,e,t,n,a.exports[l[i]]),o})}}})();function Ca(e){return e===void 0||e===`alta`?`alta`:`media`}var wa=``+new URL(`logo-locks-branco-Cf9MD2vn.png`,import.meta.url).href;function Ta(e,t){if(typeof document>`u`||typeof navigator<`u`&&/jsdom/i.test(navigator.userAgent))return null;try{let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);return r?{canvas:n,ctx:r}:null}catch{return null}}function Ea(){let e=new _e(new Uint8Array([255,255,255,0]),1,1,Dt,Jt);return e.needsUpdate=!0,e}function Da(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Oa(e,t,n,r,i,a){let o=i-n,s=a-r,c=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/(o*o+s*s||1)));return Math.hypot(e-(n+o*c),t-(r+s*c))}function ka(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function Aa(e,t,n,r){let i=new _e(e,t,n,Dt,Jt);return i.wrapS=Te,i.wrapT=Te,i.magFilter=ct,i.minFilter=Ge,i.generateMipmaps=!0,i.anisotropy=4,r&&(i.colorSpace=M),i.needsUpdate=!0,i}function ja(e,t){let n=(t-.5)*.35,r=((e+Math.abs(n))%1+1)%1,i=(e,n,i,a)=>Da(e-.04,e+.02,r)*(1-Da(n-.02,n+.04,r))*Da(i-.03,i+.01,t)*(1-Da(a-.01,a+.03,t));return Math.min(1,i(.08,.52,.42,.58)+i(.5,.94,.2,.38)+i(0,.44,.62,.8)+i(.12,.62,.03,.16)+i(.6,1,.84,.97))}function Ma(){let e=new Float32Array(16384);for(let t=0;t<128;t++)for(let n=0;n<128;n++)e[t*128+n]=ja(n/128,t/128)+(ka(n,t)-.5)*.04;let t=new Uint8Array(65536);for(let n=0;n<128;n++)for(let r=0;r<128;r++){let i=e[n*128+(r+1)%128]-e[n*128+(r-1+128)%128],a=e[(n+1)%128*128+r]-e[(n-1+128)%128*128+r],o=-i*5,s=-a*5,c=1,l=Math.hypot(o,s,c);o/=l,s/=l,c/=l;let u=(n*128+r)*4;t[u]=(o*.5+.5)*255,t[u+1]=(s*.5+.5)*255,t[u+2]=(c*.5+.5)*255,t[u+3]=255}return Aa(t,128,128,!1)}function Na(e,t){let n=(e-.5)*2,r=(t-.5)*2,i=Math.atan2(r,n),a=Math.PI*2/24;for(let[e,t]of[[.79,0],[.855,.33],[.92,.66]]){let o=Math.round((i-t*a)/a)*a+t*a,s=Math.cos(o)*e,c=Math.sin(o)*e;if(Math.hypot(n-s,r-c)<.023)return!0}return!1}function Pa(){let e=new Uint8Array(1048576);for(let t=0;t<512;t++)for(let n=0;n<512;n++){let r=(t*512+n)*4,i=Na((n+.5)/512,(t+.5)/512)?0:255;e[r]=e[r+1]=e[r+2]=i,e[r+3]=255}return Aa(e,512,512,!1)}function Fa(){let e=new Uint8Array(262144),t=.17,n=.94,r=[];for(let e=0;e<36;e++){let i=e%2,a=e/36*Math.PI*2,o=a+Math.PI/3*(i?1:-1);r.push([Math.cos(a)*t,Math.sin(a)*t,Math.cos(o)*n,Math.sin(o)*n])}for(let t=0;t<256;t++)for(let n=0;n<256;n++){let i=((n+.5)/256-.5)*2,a=((t+.5)/256-.5)*2,o=Math.hypot(i,a),s=0;if(o<.19||o>.9299999999999999)s=1;else{let e=1e9;for(let t of r)e=Math.min(e,Oa(i,a,t[0],t[1],t[2],t[3]));s=1-Da(.006,.016,e)}let c=(t*256+n)*4,l=Math.round(s*255);e[c]=e[c+1]=e[c+2]=l,e[c+3]=255}let i=Aa(e,256,256,!1);return Ia(i,e,256),i}function Ia(e,t,n){let r=(e,t)=>{let n=0;for(let r=0;r<e.length;r++)e[r]*t>=.5&&n++;return n/e.length},i=new Float32Array(n*n);for(let e=0;e<n*n;e++)i[e]=t[e*4+1]/255;let a=r(i,1),o=[{data:t,width:n,height:n}],s=n;for(;s>1;){let e=s>>1,t=new Float32Array(e*e);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let a=n*2*s+r*2;t[n*e+r]=(i[a]+i[a+1]+i[a+s]+i[a+s+1])/4}let n=0,c=8;for(let e=0;e<20;e++){let e=(n+c)/2;r(t,e)<a?n=e:c=e}let l=(n+c)/2,u=new Uint8Array(e*e*4);for(let n=0;n<e*e;n++){let e=Math.round(Math.min(1,t[n]*l)*255);u[n*4]=u[n*4+1]=u[n*4+2]=e,u[n*4+3]=255}o.push({data:u,width:e,height:e}),i=t,s=e}e.mipmaps=o,e.generateMipmaps=!1,e.needsUpdate=!0}function La(){let e=new Uint8Array(16384),t=(e,t,n)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=(e,t)=>ka((e%n+n)%n,(t%n+n)%n),c=a*a*(3-2*a),l=o*o*(3-2*o),u=s(r,i)+(s(r+1,i)-s(r,i))*c;return u+(s(r,i+1)+(s(r+1,i+1)-s(r,i+1))*c-u)*l};for(let n=0;n<64;n++)for(let r=0;r<64;r++){let i=t(r/16,n/16,4),a=ka(r*1.7,n*2.3),o=.72+.08*i+.08*a,s=(n*64+r)*4,c=Math.round(Math.min(1,o)*255);e[s]=e[s+1]=e[s+2]=c,e[s+3]=255}return Aa(e,64,64,!1)}function Ra(){let e=new Uint8Array(128);for(let t=0;t<32;t++){let n=t>=27,r=t*4;e[r]=n?31:242,e[r+1]=n?74:242,e[r+2]=n?168:238,e[r+3]=255}let t=new _e(e,1,32,Dt,Jt);return t.wrapS=Ae,t.wrapT=Ae,t.magFilter=A,t.minFilter=A,t.generateMipmaps=!1,t.colorSpace=M,t.needsUpdate=!0,t}function za(){let e=new Uint8Array(4096);for(let t=0;t<16;t++)for(let n=0;n<64;n++){let r=(n+.5)/64,i=(t+.5)/16,a=r*2%1,o=Math.hypot((a-.5)*2.2,(i-.5)*1.1)<.28,s=Math.abs(i-.5)<.36-.08*Math.cos(a*Math.PI*2)?r<.5?92:64:26;o&&(s=150),s+=(ka(n,t)-.5)*10;let c=(t*64+n)*4;e[c]=s,e[c+1]=s*.97,e[c+2]=s*.94,e[c+3]=255}return Aa(e,64,16,!0)}function Ba(){let e=new Uint8Array(32768),t={6:[1,0,1,1,1,1,1],0:[1,1,1,1,1,1,0],4:[0,1,1,0,0,1,1]},n=(e,n,r,i,a,o)=>{let s=t[o],c=(e-r)/a,l=(n-i)/a,u=.16;return[[.15,0,.85,u],[.84,.08,1,.48],[.84,.52,1,.92],[.15,.84,.85,1],[0,.52,u,.92],[0,.08,u,.48],[.15,.5-u/2,.85,.58]].some((e,t)=>s[t]&&c>=e[0]&&c<=e[2]&&l>=e[1]&&l<=e[3])};for(let t=0;t<64;t++)for(let r=0;r<128;r++){let i=63-t,a=0;i<12&&i>3&&r>8&&r<120&&r%5<3&&(a=r<70?1:r<100?.45:0),(n(r,i,34,18,26,`6`)||n(r,i,64,18,26,`0`))&&(a=1),n(r,i,104,24,14,`4`)&&(a=.8),i>52&&i<58&&r>10&&r<60&&r%6<4&&(a=.6);let o=(t*128+r)*4,s=Math.round(a*255);e[o]=s,e[o+1]=s,e[o+2]=s,e[o+3]=255}return Aa(e,128,64,!0)}function Va(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=(e,t)=>ka((e%n+n)%n+r*17.3,(t%n+n)%n+r*7.1),l=o*o*(3-2*o),u=s*s*(3-2*s),d=c(i,a)+(c(i+1,a)-c(i,a))*l;return d+(c(i,a+1)+(c(i+1,a+1)-c(i,a+1))*l-d)*u}function Ha(e,t,n){let r=new Uint8Array(t*t*4);for(let i=0;i<t;i++)for(let a=0;a<t;a++){let o=e[i*t+(a+1)%t]-e[i*t+(a-1+t)%t],s=e[(i+1)%t*t+a]-e[(i-1+t)%t*t+a],c=-o*n,l=-s*n,u=1,d=Math.hypot(c,l,u);c/=d,l/=d,u/=d;let f=(i*t+a)*4;r[f]=(c*.5+.5)*255,r[f+1]=(l*.5+.5)*255,r[f+2]=(u*.5+.5)*255,r[f+3]=255}return Aa(r,t,t,!1)}function Ua(){let e=new Float32Array(16384);for(let t=0;t<128;t++)for(let n=0;n<128;n++)e[t*128+n]=Va(n/8,t/8,16,1)*.7+Va(n/4,t/4,32,2)*.3;return Ha(e,128,1.6)}function Wa(){let e=new Float32Array(16384);for(let t=0;t<128;t++)for(let n=0;n<128;n++)e[t*128+n]=Va(n/2,t/2,64,3)*.6+ka(n*1.3+5,t*.7+9)*.4;return Ha(e,128,2.2)}var Ga={bros:{u0:0,v0:.5,u1:1,v1:1},cento60:{u0:0,v0:0,u1:.5,v1:.5}};function Ka(){let e=1024,t=Ta(e,256);if(!t)return Ea();let{canvas:n,ctx:r}=t;r.clearRect(0,0,e,256);let i=r;r.save(),r.setTransform(1,0,-.28,1,e/2,64),r.font=`800 112px "Arial Narrow", "Segoe UI Semibold", "Helvetica Neue", Arial, sans-serif`,i.letterSpacing=`14px`,r.textAlign=`center`,r.textBaseline=`middle`;let a=r.measureText(`BROS`).width;r.scale(Math.min(2.1,930/Math.max(1,a*1.25))*1.25,.8),r.lineJoin=`miter`,r.lineWidth=3,r.strokeStyle=`#ffffff`,r.strokeText(`BROS`,0,4),r.restore(),r.save(),r.setTransform(1,0,-.28,1,e*.25,192),r.font=`700 104px "Arial Narrow", "Segoe UI Semibold", Arial, sans-serif`,i.letterSpacing=`8px`,r.textAlign=`center`,r.textBaseline=`middle`;let o=r.measureText(`160`).width;r.scale(Math.min(1.7,430/Math.max(1,o)),.85),r.lineWidth=3.5,r.strokeStyle=`#ffffff`,r.strokeText(`160`,0,4),r.restore();let s=new De(n);return s.colorSpace=M,s.anisotropy=8,s.wrapS=Ae,s.wrapT=Ae,s}function qa(){let e=new Float32Array(16384);for(let t=0;t<128;t++)for(let n=0;n<128;n++)e[t*128+n]=ka(n*1.31+3,t*1.73+11)*.55+Va(n/3,t/3,43,5)*.3+Va(n/9,t/9,15,6)*.15;return Ha(e,128,1.8)}var Ja=`90/90-19 M/C 52P`;function Ya(){let e=1024,t=Ta(e,64);if(!t)return Ea();let{ctx:n}=t;n.fillStyle=`#000`,n.fillRect(0,0,e,64),n.fillStyle=`#fff`;for(let t of[.1,.17,.22])n.fillRect(0,Math.round(t*64),e,1);n.font=`700 22px Arial, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`;for(let t of[.25,.75])n.fillText(Ja,t*e,32);let r=n.getImageData(0,0,e,64).data,i=new Float32Array(e*64);for(let t=0;t<e*64;t++)i[t]=r[t*4]/255;let a=new Uint8Array(e*64*4);for(let t=0;t<64;t++)for(let n=0;n<e;n++){let r=i[t*e+(n+1)%e]-i[t*e+(n-1+e)%e],o=i[Math.min(63,t+1)*e+n]-i[Math.max(0,t-1)*e+n],s=-r*1.2,c=-o*1.2,l=1,u=Math.hypot(s,c,l);s/=u,c/=u,l/=u;let d=(t*e+n)*4;a[d]=(s*.5+.5)*255,a[d+1]=(c*.5+.5)*255,a[d+2]=(l*.5+.5)*255,a[d+3]=255}let o=Aa(a,e,64,!1);return o.wrapT=Ae,o}function Xa(){let e=new Uint8Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=(n+.5)/256-.5,i=(t+.5)/256-.5,a=Math.hypot(r,i)*2,o=.45-Da(.74,.79,a)*(1-Da(.95,.985,a))*(.25-(.5+.5*Math.sin(a*900+ka(Math.round(a*300),1)*6))*.05),s=(t*256+n)*4,c=Math.round(Math.min(1,Math.max(0,o))*255);e[s]=e[s+1]=e[s+2]=c,e[s+3]=255}let t=Aa(e,256,256,!1);return t.wrapS=Ae,t.wrapT=Ae,t}var Za={cravos:Ma,furacaoDisco:Pa,raios:Fa,corrente:za,painel:Ba,fundido:La,placa:Ra,cascaLaranja:Ua,granulado:Wa,letreiros:Ka,fundidoNormal:qa,flanco:Ya,rugosidadeDisco:Xa},Qa=new Map;function $a(e){let t=Qa.get(e);return t||(t={tex:Za[e](),usos:0},Qa.set(e,t)),t.usos++,t.tex}function eo(e){let t=Qa.get(e);t&&(t.usos--,t.usos<=0&&(t.tex.dispose(),Qa.delete(e)))}function to(e){let t=(e,t)=>typeof e==`string`?e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).toUpperCase().replace(/[^A-Z0-9-]/g,``).slice(0,t):``;return{prefixo:t(e?.prefixo,12),atSap:t(e?.atSap,12),placa:t(e?.placa,8).replace(/-/g,``).slice(0,7)}}var no=747/209,ro=`Uso Exclusivo em Serviço`,io=`Calibri, Carlito, "Segoe UI", sans-serif`;function ao(e,t,n){let r=t/15,i=[],a=4.1*r,o=Math.min(t,a*no);i.push({tipo:`logo`,x:(t-o)/2,y:0,w:o,h:a});let s=a+.3*r;e.prefixo&&(i.push({tipo:`prefixo`,x:.3*r,y:s,w:t-.6*r,h:2*r,texto:e.prefixo}),s+=2*r+.25*r),e.atSap&&i.push({tipo:`atSap`,x:1.5*r,y:Math.max(s,a+2.55*r),w:t-3*r,h:1.05*r,texto:e.atSap});let c=1.45*r,l=.08*r,u={x:l,y:n-c-l,w:t-l*2,h:c};return i.push({tipo:`caixa`,...u}),i.push({tipo:`textoCaixa`,x:u.x+.4*r,y:u.y+.28*r,w:u.w-.8*r,h:.82*r,texto:ro}),i}function oo(e,t,n,r,i,a,o,s=0){e.save(),e.font=`${o} 100px ${io}`;let c=e;s&&`letterSpacing`in e&&(c.letterSpacing=`${s*100}px`);let l=e.measureText(t),u=(l.actualBoundingBoxAscent||63)+(l.actualBoundingBoxDescent||0),d=100*a/Math.max(1,u),f=l.width*d/100;f>i&&(d*=i/f),e.font=`${o} ${d}px ${io}`,s&&`letterSpacing`in e&&(c.letterSpacing=`${s*d}px`);let p=e.measureText(t),m=p.actualBoundingBoxAscent||d*.63,h=p.actualBoundingBoxDescent||0;e.textAlign=`center`,e.textBaseline=`alphabetic`,e.fillText(t,n+i/2+(s?s*d/2:0),r+a/2+(m-h)/2),e.restore()}function so(e,t,n,r,i){e.clearRect(0,0,n,r),e.fillStyle=`#ffffff`,e.strokeStyle=`#ffffff`;let a=n/15;for(let o of ao(t,n,r))if(o.tipo===`logo`)i&&e.drawImage(i,o.x,o.y,o.w,o.h);else if(o.tipo===`prefixo`)oo(e,o.texto,o.x,o.y,o.w,o.h,`700`,.06);else if(o.tipo===`atSap`)oo(e,o.texto,o.x,o.y,o.w,o.h,`400`,.02);else if(o.tipo===`caixa`){e.lineWidth=.09*a,e.beginPath();let t=.32*a;typeof e.roundRect==`function`?e.roundRect(o.x,o.y,o.w,o.h,t):e.rect(o.x,o.y,o.w,o.h),e.stroke()}else oo(e,o.texto,o.x,o.y,o.w,o.h,`400`)}var co=null,lo=!1,uo=new Set;function fo(){if(co||lo||typeof Image>`u`||typeof navigator<`u`&&/jsdom/i.test(navigator.userAgent))return;lo=!0;let e=new Image;e.decoding=`async`,e.onload=()=>{co=e;for(let e of[...uo])e()},e.onerror=()=>{lo=!1},e.src=wa}var po=1024,mo=Math.round(po*9.5/15);function ho(e){let t=Ta(po,mo),n=e;if(!t){let e=Ea();return{textura:e,atualizar:e=>void(n=e),dispose:()=>e.dispose()}}let r=new De(t.canvas);r.colorSpace=M,r.anisotropy=8;let i=()=>{so(t.ctx,n,po,mo,co),r.needsUpdate=!0};return i(),uo.add(i),fo(),{textura:r,atualizar(e){n=e,i()},dispose(){uo.delete(i),r.dispose()}}}var go={largura:200,altura:170,faixa:27};function _o(e){return e?[e.slice(0,3),e.slice(3)]:null}var vo=512,yo=Math.round(vo*go.altura/go.largura);function bo(e,t){let n=vo,r=yo,i=n/go.largura;e.clearRect(0,0,n,r),e.fillStyle=`#f3f3ef`,e.fillRect(0,0,n,r),e.fillStyle=`#1f4aa8`,e.fillRect(0,0,n,go.faixa*i),e.fillStyle=`#ffffff`,e.font=`700 ${11*i}px "Arial Narrow", "Roboto Condensed", Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`BRASIL`,n/2,go.faixa*i/2+1),e.strokeStyle=`#2a2a2a`,e.lineWidth=2.2*i,e.strokeRect(1.1*i,1.1*i,n-2.2*i,r-2.2*i);let a=_o(t);if(!a)return;e.fillStyle=`#111111`;let o=52*i;e.font=`700 ${o*1.32}px "Arial Narrow", "Roboto Condensed", "Segoe UI", Arial, sans-serif`,e.textBaseline=`alphabetic`;let s=go.faixa*i+8*i+o,c=s+10*i+o;for(let[t,r]of[[a[0],s],[a[1],c]]){let a=e.measureText(t).width;e.save();let o=n-24*i,s=a>o?o/a:1;e.translate(n/2,r),e.scale(s,1),e.fillText(t,0,0),e.restore()}}function xo(e){let t=Ta(vo,yo);if(!t){let e=$a(`placa`),t=!1;return{textura:e,atualizar:()=>{},dispose:()=>{t||(t=!0,eo(`placa`))}}}let n=new De(t.canvas);n.colorSpace=M,n.anisotropy=8;let r=e=>{bo(t.ctx,e.placa),n.needsUpdate=!0};return r(e),{textura:n,atualizar:r,dispose:()=>n.dispose()}}var So={esperaDescansoS:2.5,descerDescansoS:.55,deitarS:.7,levantarS:.5,recolherS:.4,rampaFarolS:.45,apagarFarolS:.15,freioMinimoS:.5,limiarFreioMs2:-.9,piscaPeriodoS:.72,piscaLigaS:.25,piscaSoltaS:1.2,raioCurvaFechadaM:22,velocidadeBaixaMs:6},Co=9.81;function wo(e,t,n){return Math.min(n,Math.max(t,e))}function To(e){let t=wo(e,0,1);return t*t*(3-2*t)}function Eo(e){let t={fase:`parada`,tempoNaFase:0,descanso:0,apoio:0,inclinacaoApoioRad:0,condutorPodeDescer:!1,motorLigado:!1,marchaLenta:!1,farol:0,freio:0,pisca:`nenhum`,piscaAceso:!1,aceleracaoMs2:0,curvatura:0,compressaoDianteira:0,compressaoTraseira:0,vibracao:0},n=0,r=null,i=0,a=!1,o=0,s=0,c=0,l=0,u=`nenhum`,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;function x(e,t,n,r,i,a){let o=a,s=Math.max(1,Math.ceil(a*240));o=a/s;for(let a=0;a<s;a++){let a=r*r*(n-e)-2*i*r*t;t+=a*o,e+=t*o}return[e,t]}function S(S,C){let w=wo(Number.isFinite(S.dt)?S.dt:0,0,.25),T=Number.isFinite(S.velocidadeMs)?S.velocidadeMs:0,E=Math.abs(T),D=Number.isFinite(S.inclinacaoRad)?S.inclinacaoRad:0,O=Number.isFinite(S.estercoRad)?S.estercoRad:0,k=S.ligado===!0,A=C===`semSinal`;if(n+=w,w>0){let e=r===null?0:(E-Math.abs(r))/w;(!Number.isFinite(e)||Math.abs(e)>15||A)&&(e=0),t.aceleracaoMs2+=(e-t.aceleracaoMs2)*(1-Math.exp(-w/.18)),r=T}let j=t.aceleracaoMs2,M=Math.tan(wo(O,-.7,.7))*Math.cos(e.casterRad)/e.entreEixosM,N=E>2?Co*Math.tan(wo(D,-.9,.9))/(E*E):0;w>0&&(t.curvatura+=((Math.abs(M)>=Math.abs(N)?M:N)-t.curvatura)*(1-Math.exp(-w/.25)));let P=k&&(C===`normal`||C===`alerta`);t.motorLigado=k&&!A&&C!==`desligado`,c=P?Math.min(1,c+w/So.rampaFarolS):C===`desligado`||A?0:Math.max(0,c-w/So.apagarFarolS),t.farol=P?1-(1-c)**3:c;let F=E<.05;if(!A){!k&&F?i+=w:i=0,i>=So.esperaDescansoS&&(a=!0),(k||!F)&&(a=!1);let e=E>.5?4:1;a?o<1?o=Math.min(1,o+w/So.descerDescansoS):s=Math.min(1,s+w/So.deitarS):s>0?s=Math.max(0,s-w*e/So.levantarS):o=Math.max(0,o-w*e/So.recolherS)}t.descanso=To(o),t.apoio=To(s),t.inclinacaoApoioRad=t.apoio>0?-e.inclinacaoDescansoRad*t.apoio:0;let I=a?s>=1?`estacionada`:`estacionando`:s>0||o>0?`saindo`:E>=.05?`rodando`:`parada`;I===t.fase?t.tempoNaFase+=w:(t.fase=I,t.tempoNaFase=0),t.condutorPodeDescer=I===`estacionada`,t.marchaLenta=t.motorLigado&&E<.3&&I!==`estacionada`,l=P&&(j<So.limiarFreioMs2&&E>.4||E<.15&&j<-.3)?So.freioMinimoS:Math.max(0,l-w);let ee=+(l>0);ee>t.freio?t.freio=Math.min(1,t.freio+w/.05):ee<t.freio&&(t.freio=Math.max(0,t.freio-w/.12));let te=Math.abs(t.curvatura)>1/So.raioCurvaFechadaM,ne=E<So.velocidadeBaixaMs&&Math.abs(O)>.1;if(P&&E>.3&&(te||ne)){d+=w,f=0;let e=(Math.abs(t.curvatura)>1e-4?t.curvatura:O)>0?`direito`:`esquerdo`;d>=So.piscaLigaS&&(u=e)}else d=0,f+=w,(f>=So.piscaSoltaS||!P)&&(u=`nenhum`);let re=C===`alerta`?`alerta`:u;re!==`nenhum`&&(t.pisca===`nenhum`?p=0:p+=w),t.pisca=re,t.piscaAceso=re!==`nenhum`&&p%So.piscaPeriodoS<So.piscaPeriodoS/2;let ie=I===`estacionada`||I===`estacionando`;y=ie||A?0:wo(-j*.011,-.012,.05),b=ie||A?0:wo(j*.007,-.008,.03);let L=A?0:Math.min(E,16)/16*.006,ae=.8+E/25;m+=w*ae;let oe=e=>.6*Math.sin(e*6.5)+.3*Math.sin(e*13.1+1.3)+.1*Math.sin(e*27+.4),se=E>.5?e.entreEixosM/E*ae:0;y+=L*oe(m),b+=L*oe(m-se)*.8,w>0&&([h,g]=x(h,g,y,11,.5,w),[_,v]=x(_,v,b,12,.55,w)),t.compressaoDianteira=h,t.compressaoTraseira=_;let ce=t.marchaLenta?7e-4:t.motorLigado?15e-5:0;return t.vibracao=ce>0?ce*(Math.sin(n*2*Math.PI*13.3)+.5*Math.sin(n*2*Math.PI*21.7+.7)):0,t}function C(){return t.pisca!==`nenhum`||t.freio>0||l>0||c>0&&c<1||(a?s<1:s>0||o>0)||!a&&i>0||Math.abs(h-y)>2e-4||Math.abs(_-b)>2e-4||Math.abs(g)>.001||Math.abs(v)>.001}return{passo:S,estado:t,animando:C}}var Do=new U,Oo=new W,ko=new W,Ao=new Pe;function K(e=[0,0,0],t=[0,0,0],n=[1,1,1]){return Do.setFromEuler(Ao.set(t[0],t[1],t[2],`XYZ`)),new C().compose(Oo.set(e[0],e[1],e[2]),Do,ko.set(n[0],n[1],n[2]))}function jo(e,t,n=1){let r=new W(...e),i=new W(...t),a=i.clone().sub(r),o=a.length(),s=new U().setFromUnitVectors(new W(0,1,0),a.normalize());return new C().compose(r.add(i).multiplyScalar(.5),s,new W(n,o,n))}function Mo(e){for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&t!==`uv`&&t!==`aMovel`&&e.deleteAttribute(t);let t=e.attributes.position.count;if(e.attributes.normal||e.computeVertexNormals(),e.attributes.uv||e.setAttribute(`uv`,new L(new Float32Array(t*2),2)),e.attributes.aMovel||e.setAttribute(`aMovel`,new L(new Float32Array(t),1)),!e.index){let n=t>65535?new Uint32Array(t):new Uint16Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(new Xt(n,1))}return e.morphAttributes={},e.clearGroups(),e}function No(e){let t=e.index;if(!t)return;let n=t.array;for(let e=0;e<n.length;e+=3){let t=n[e+1];n[e+1]=n[e+2],n[e+2]=t}t.needsUpdate=!0}function Po(e){let t=Mo(e.clone());return t.applyMatrix4(new C().makeScale(-1,1,1)),No(t),t}function Fo(e){let t=e.map(e=>Mo(e));if(t.length===1)return t[0];let n=Ht(t,!1);for(let e of t)e.dispose();if(!n)throw Error(`Falha ao mesclar geometrias da moto`);return n}function Io(e,t,n=0,r=Math.PI*2){let i=e.map(([e,t])=>new Zt(e<.0015?0:e,t)),a=new Yt(i,t,n,r);return a.rotateZ(-Math.PI/2),a}function Lo(e){let t=e.attributes.position,n=new Float32Array(t.count*2);for(let e=0;e<t.count;e++)n[e*2]=t.getZ(e),n[e*2+1]=t.getY(e);return e.setAttribute(`uv`,new L(n,2)),e}function Ro(e,t,n,r,i=!1,a=.5){let o=new v(e.map(e=>new W(e[0],e[1],e[2])),i,`catmullrom`,a),s=Math.max(4,Math.round(o.getLength()*n));return new jt(o,s,t,r,i)}function zo(e,t){let n=e.length,r=new Ve,i=[];for(let r=0;r<n;r++){let a=new Zt(e[r][0],e[r][1]),o=new Zt(e[(r-1+n)%n][0],e[(r-1+n)%n][1]),s=new Zt(e[(r+1)%n][0],e[(r+1)%n][1]),c=typeof t==`number`?t:t[r]??0,l=o.clone().sub(a),u=s.clone().sub(a),d=l.length(),f=u.length();l.normalize(),u.normalize();let p=Math.acos(Math.min(1,Math.max(-1,l.dot(u)))),m=c>0&&p>.001&&p<Math.PI-.001?c/Math.tan(p/2):0;m=Math.min(m,d*.48,f*.48),i.push({t1:a.clone().addScaledVector(l,m),p:a,t2:a.clone().addScaledVector(u,m)})}r.moveTo(i[0].t2.x,i[0].t2.y);for(let e=1;e<=n;e++){let t=i[e%n];r.lineTo(t.t1.x,t.t1.y),t.t1.distanceTo(t.t2)>1e-6&&r.quadraticCurveTo(t.p.x,t.p.y,t.t2.x,t.t2.y)}return r}function Bo(e,t,n={}){let r=n.segChanfro===0?0:Math.min(n.chanfro??0,t*.45),i=new H(e,{depth:Math.max(1e-4,t-r*2),steps:1,curveSegments:n.curvas??6,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:n.segChanfro??2});return i.translate(0,0,-(t-r*2)/2),i}function Vo(e,t,n={}){let r=Bo(e,t,n);return r.rotateY(-Math.PI/2),r}function Ho(e,t,n={}){let r=Bo(e,t,n);return r.rotateX(Math.PI/2),r}function Uo(e,t,n,r,i={}){let a=Math.min(r,e/2.2,t/2.2);return Bo(zo([[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]],a),n,{chanfro:Math.min(a,n/3),curvas:i.curvas??3,segChanfro:i.segChanfro??1})}function Wo(e,t,n,r,i){let a=i*i,o=a*i;return .5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*a+(-e+3*t-3*n+r)*o)}function Go(e,t){let n=e.length;if(n===1)return e[0];let r=Math.min(n-2,Math.max(0,Math.floor(t))),i=t-r,a=t=>e[Math.min(n-1,Math.max(0,t))];return Wo(a(r-1),a(r),a(r+1),a(r+2),i)}function Ko(e,t){let n=e.map(e=>e.z),r=n.length,i=n[r-1]>=n[0];if(t<Math.min(n[0],n[r-1])||t>Math.max(n[0],n[r-1]))return null;let a=0,o=r-1;for(let e=0;e<50;e++){let e=(a+o)/2;Go(n,e)<t===i?a=e:o=e}let s=(a+o)/2,c=t=>Go(e.map(t),s);return{z:t,y:c(e=>e.y),x:c(e=>e.x??0),larg:c(e=>e.larg),alt:c(e=>e.alt),altBaixo:c(e=>e.altBaixo??e.alt),exp:Math.max(1.2,c(e=>e.exp??2))}}function qo(e,t,n,r=!0){let i=e.length,a=(i-1)*n,o=t=>e.map(t),s=o(e=>e.z),c=o(e=>e.y),l=o(e=>e.x??0),u=o(e=>e.larg),d=o(e=>e.alt),f=o(e=>e.altBaixo??e.alt),p=o(e=>e.exp??2),m=t,h=s[i-1]>=s[0],g=[],_=[],v=[];for(let e=0;e<=a;e++){let t=e/n,r=Go(s,t),i=Go(c,t),o=Go(l,t),h=Math.max(5e-4,Go(u,t)),y=Math.max(5e-4,Go(d,t)),b=Math.max(5e-4,Go(f,t)),x=Math.max(1.2,Go(p,t)),S=[];for(let t=0;t<=m;t++){let n=-Math.PI/2+t/m*Math.PI*2,s=Math.cos(n),c=Math.sin(n),l=o+Math.sign(s)*Math.abs(s)**(2/x)*h,u=i+Math.sign(c)*Math.abs(c)**(2/x)*(c>=0?y:b);S.push([l,u,r]),g.push(l,u,r),_.push(t/m,e/a)}v.push(S)}let y=[],b=m+1;for(let e=0;e<a;e++)for(let t=0;t<m;t++){let n=e*b+t,r=n+1,i=n+b,a=i+1;h?y.push(n,r,i,r,a,i):y.push(n,i,r,r,i,a)}let x=new on;if(x.setAttribute(`position`,new L(g,3)),x.setAttribute(`uv`,new L(_,2)),x.setIndex(y),x.computeVertexNormals(),!r)return x;let S=(e,t)=>{let n=[],r=[],i=[],a=[],o=0,s=0;for(let t=0;t<m;t++)o+=e[t][0],s+=e[t][1];o/=m,s/=m;let c=e[0][2];n.push(o,s,c),r.push(.5,.5);for(let t=0;t<m;t++)n.push(e[t][0],e[t][1],c),r.push(.5+(e[t][0]-o),.5+(e[t][1]-s));for(let e=0;e<=m;e++)i.push(0,0,t?1:-1);for(let e=0;e<m;e++){let n=1+e,r=1+(e+1)%m;t?a.push(0,n,r):a.push(0,r,n)}let l=new on;return l.setAttribute(`position`,new L(n,3)),l.setAttribute(`normal`,new L(i,3)),l.setAttribute(`uv`,new L(r,2)),l.setIndex(a),l};return Fo([x,S(v[0],!h),S(v[a],h)])}function Jo(e,t,n,r,i=0){let a=(e.length-1)*n,o=e.map(e=>e.z),s=e.map(e=>e.y),c=e.map(e=>e.larg),l=e.map(e=>e.abaul??0),u=[],d=[],f=[];for(let e=0;e<=a;e++){let t=e/n;u.push(new W(0,Go(s,t),Go(o,t))),d.push(Math.max(.001,Go(c,t))),f.push(Go(l,t))}let p=[],m=[];for(let e=0;e<=a;e++){let n=u[Math.max(0,e-1)],o=u[Math.min(a,e+1)],s=o.z-n.z,c=o.y-n.y,l=Math.hypot(s,c)||1,h=new W(0,s/l,-c/l),g=[],_=[];for(let n=0;n<=r;n++){let a=-1+2*n/r,o=f[e]*(1-a*a),s=u[e].clone().addScaledVector(h,o);s.x=i+a*d[e],g.push(s),_.push(s.clone().addScaledVector(h,-t))}p.push(g),m.push(_)}let h=(e,t)=>{let n=[],r=[],i=[],a=e[0].length;e.forEach((t,i)=>t.forEach((t,o)=>{n.push(t.x,t.y,t.z),r.push(o/(a-1),i/(e.length-1))}));for(let n=0;n<e.length-1;n++)for(let e=0;e<a-1;e++){let r=n*a+e,o=(n+1)*a+e,s=r+1,c=o+1;t?i.push(r,s,o,o,s,c):i.push(r,o,s,o,c,s)}let o=new on;return o.setAttribute(`position`,new L(n,3)),o.setAttribute(`uv`,new L(r,2)),o.setIndex(i),o.computeVertexNormals(),o},g=(e,t,n)=>{let r=[],i=[];for(let n=0;n<e.length;n++)r.push(e[n].x,e[n].y,e[n].z,t[n].x,t[n].y,t[n].z);for(let t=0;t<e.length-1;t++){let e=t*2,r=e+1,a=e+2,o=e+3;n?i.push(e,r,a,r,o,a):i.push(e,a,r,r,a,o)}let a=new on;return a.setAttribute(`position`,new L(r,3)),a.setIndex(i),a.computeVertexNormals(),a},_=g(p.map(e=>e[0]),m.map(e=>e[0]),!0),v=g(p.map(e=>e[r]),m.map(e=>e[r]),!1),y=g(p[0],m[0],!1),b=g(p[a],m[a],!0);return Fo([h(p,!1),h(m,!0),_,v,y,b])}function Yo(e){return e.index?e.index.count/3:e.attributes.position.count/3}function Xo(e,t,n,r){let i=1e-4,a=(e(t,n+i)-e(t,n-i))/(2*i),o=(e(t+i,n)-e(t-i,n))/(2*i);return r.set(1,-a,-o).normalize()}function Zo(e,t,n){let r=n.giroFatias??0,i=Math.cos(r),a=Math.sin(r),o=zo(e,t).getPoints(n.curvas??6).map(e=>new Zt(e.x*i+e.y*a,-e.x*a+e.y*i)),s=(e,t)=>[e*i-t*a,e*a+t*i],c=1/0,l=-1/0;for(let e of o)c=Math.min(c,e.y),l=Math.max(l,e.y);let u=Math.max(1,n.linhas),d=Math.max(1,n.colunas),f=e=>{let t=1/0,n=-1/0;for(let r=0;r<o.length;r++){let i=o[r],a=o[(r+1)%o.length];if((i.y-e)*(a.y-e)>0||i.y===a.y)continue;let s=i.x+(e-i.y)*(a.x-i.x)/(a.y-i.y);t=Math.min(t,s),n=Math.max(n,s)}return t<=n?[t,n]:[0,0]},p=[],m=[],h=[],g=.0015,_=new W;for(let e=0;e<=u;e++){let t=e/u,r=.5-.5*Math.cos(t*Math.PI),i=c+g+(l-c-g*2)*(.35*t+.65*r),[a,o]=f(i);for(let e=0;e<=d;e++){let[t,r]=s(a+(o-a)*e/d,i);p.push(n.superficie(t,r),r,t),Xo(n.superficie,t,r,_),m.push(_.x,_.y,_.z),h.push(t,r)}}let v=(u+1)*(d+1);for(let e=0;e<v;e++)p.push(p[e*3]-n.espessura,p[e*3+1],p[e*3+2]),m.push(-m[e*3],-m[e*3+1],-m[e*3+2]),h.push(h[e*2],h[e*2+1]);let y=[],b=(e,t)=>e*(d+1)+t;for(let e=0;e<u;e++)for(let t=0;t<d;t++){let n=b(e,t),r=b(e,t+1),i=b(e+1,t),a=b(e+1,t+1);y.push(n,i,r,r,i,a),y.push(n+v,r+v,i+v,r+v,a+v,i+v)}let x=[];for(let e=0;e<=d;e++)x.push(b(0,e));for(let e=1;e<=u;e++)x.push(b(e,d));for(let e=d-1;e>=0;e--)x.push(b(u,e));for(let e=u-1;e>=1;e--)x.push(b(e,0));let S=x.length,C=[x],w=Math.min(n.raioBorda??.004,n.espessura/2);if(n.espessura>=.003&&w>0){let e=e=>{let t=[],n=new W,r=new W,i=new W;for(let a=0;a<S;a++){let o=x[a],s=x[(a-1+S)%S],c=x[(a+1)%S];n.set(p[o*3],p[o*3+1],p[o*3+2]),r.set(m[o*3],m[o*3+1],m[o*3+2]);let l=p[c*3+2]-p[s*3+2],u=p[c*3+1]-p[s*3+1];i.set(0,-l,u),i.addScaledVector(r,-i.dot(r)),i.lengthSq()<1e-12&&i.set(0,-1,0),i.normalize();let[d,f]=e(a,n,r,i);t.push(p.length/3),p.push(d.x,d.y,d.z),m.push(f.x,f.y,f.z),h.push(h[o*2],h[o*2+1])}C.push(t)},t=new W(1,0,0),r=Math.SQRT1_2;e((e,n,i,a)=>[n.clone().addScaledVector(a,w*r).addScaledVector(t,-w*(1-r)),i.clone().multiplyScalar(r).addScaledVector(a,r).normalize()]),e((e,n,r,i)=>[n.clone().addScaledVector(i,w).addScaledVector(t,-w),i.clone()]),n.espessura>w*2.2&&e((e,r,i,a)=>[r.clone().addScaledVector(a,w).addScaledVector(t,-(n.espessura-w)),a.clone()])}C.push(x.map(e=>e+v));for(let e=0;e<C.length-1;e++){let t=C[e],n=C[e+1];for(let e=0;e<S;e++){let r=(e+1)%S;y.push(t[e],t[r],n[e],t[r],n[r],n[e])}}let T=new on;return T.setAttribute(`position`,new L(p,3)),T.setAttribute(`normal`,new L(m,3)),T.setAttribute(`uv`,new L(h,2)),T.setIndex(y),T}function Qo(e){return(t,n)=>{let r=Ko(e,t);if(!r)return 0;let i=n>=r.y?r.alt:r.altBaixo,a=Math.min(1,Math.abs(n-r.y)/Math.max(1e-6,i));return r.x+r.larg*Math.max(0,1-a**+r.exp)**(1/r.exp)}}function $o(e,t){let n=Math.max(1,t.colunas??16),r=Math.max(1,t.linhas??8),i=t.angulo??0,a=t.dx??6e-4,o=-Math.cos(i),s=-Math.sin(i),c=-Math.sin(i),l=Math.cos(i),u=[],d=[],f=[],p=new W;for(let i=0;i<=r;i++){let m=i/r-.5;for(let r=0;r<=n;r++){let i=r/n-.5,h=t.centro[0]+i*t.largura*o+m*t.altura*c,g=t.centro[1]+i*t.largura*s+m*t.altura*l;Xo(e,h,g,p);let _=e(h,g);u.push(_+p.x*a,g+p.y*a,h+p.z*a),d.push(p.x,p.y,p.z),f.push(i+.5,m+.5)}}let m=[];for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=e*(n+1)+t,i=r+n+1;m.push(r,r+1,i,r+1,i+1,i)}let h=new on;return h.setAttribute(`position`,new L(u,3)),h.setAttribute(`normal`,new L(d,3)),h.setAttribute(`uv`,new L(f,2)),h.setIndex(m),h}function es(e){let t=Po(e),n=t.attributes.uv;for(let e=0;e<n.count;e++)n.setX(e,1-n.getX(e));return n.needsUpdate=!0,t}function ts(e,t){let n=e.attributes.uv;for(let e=0;e<n.count;e++)n.setXY(e,t.u0+n.getX(e)*(t.u1-t.u0),t.v0+n.getY(e)*(t.v1-t.v0));return n.needsUpdate=!0,e}function ns(e,t,n){return .5*(e+t+Math.sqrt((e-t)*(e-t)+n*n))}function rs(e){let t=Math.tan(e.rolagem),n=Math.tan(e.guinada),r=e.vinco,i=r?Math.tan(r.angulo):0,a=r?ns(0,0,r.suave):0;return(o,s)=>{let c=Math.min(1,Math.abs((o-e.meio[0])/e.meiaExtensao[0])),l=Math.min(1,Math.abs((s-e.meio[1])/e.meiaExtensao[1])),u=e.x-(s-e.pivo[1])*t+(o-e.pivo[0])*n+e.abaul*(1-c*c)*(1-l*l);if(r){let e=(o-r.a[0])/(r.b[0]-r.a[0]),t=r.a[1]+(r.b[1]-r.a[1])*e;u-=i*(ns(0,t-s,r.suave)-a)}return u}}var is=.0254;function as(e,t,n){return n*is/2+e/1e3*(t/100)}var os={comprimento:2.067,largura:.81,alturaViseira:1.151,entreEixos:1.356,alturaAssento:.836,vaoLivre:.247,casterGraus:27,trail:.105,pneuDianteiro:{largura:.09,serie:.9,aroPol:19},pneuTraseiro:{largura:.11,serie:.9,aroPol:17},discoDianteiro:.24,discoTraseiro:.22},ss=as(90,90,19),cs=as(110,90,17),ls=19*is/2,us=17*is/2,ds=os.entreEixos/2,fs={z:ds,y:ss},ps={z:-ds,y:cs},ms=os.casterGraus*Math.PI/180,hs=Math.tan(ms);function gs(e){return fs.z+os.trail-e*hs}function _s(e){return fs.z-(e-fs.y)*hs}var vs=(_s(0)-gs(0))*Math.cos(ms),ys={meiaBitola:.098,mesaInferior:.64,mesaSuperior:.86,topoBotija:.34,raioBotija:.024,raioTubo:.0165},bs=fs.y+ys.mesaSuperior*Math.cos(ms),xs={y:bs,z:gs(bs)},Ss={z:-.205,y:.475},Cs={z:-.122,y:.448,raio:.0285},ws={raio:.077},Ts=.074,Es=.0127,Ds={assento:{x:0,y:.884,z:-.28},manopla:{x:.342,y:1.118,z:.152},pedaleira:{x:.215,y:.372,z:-.15}};function Os(e){return{id:e.chave,nome:e.nome,hex:e.base,metalica:e.baseMetalica,painel:e.painel,painelMetalico:e.painelMetalico,grafismo:{...e.grafismo}}}c.map(Os)[0].hex;function ks(e){return Os(o(e))}var As={largura:.15,altura:.095,alturaLogo:.041,centro:{z:-.022,y:.89}};function js(){let e=[Cs.z,Cs.y],t=Cs.raio,n=[ps.z,ps.y],r=ws.raio,i=e[0]-n[0],a=e[1]-n[1],o=Math.hypot(i,a),s=i/o,c=a/o,l=Math.acos((r-t)/o),u=e=>[Math.cos(e)*s-Math.sin(e)*c,Math.sin(e)*s+Math.cos(e)*c],d=u(l),f=u(-l),p=(e,t,n)=>[e[0]+t*n[0],e[1]+t*n[1]],m=Math.atan2(d[1],d[0]),h=Math.atan2(f[1],f[0]),g=e=>{let t=e;for(;t>0;)t-=Math.PI*2;for(;t<=-Math.PI*2;)t+=Math.PI*2;return t},_=g(h-m),v=g(m-h),y=[],b=(e,t)=>y.push({tipo:`reta`,a:e,b:t,comprimento:Math.hypot(t[0]-e[0],t[1]-e[1])}),x=(e,t,n,r)=>y.push({tipo:`arco`,c:e,r:t,ang0:n,varre:r,comprimento:Math.abs(r)*t});b(p(n,r,d),p(e,t,d)),x(e,t,m,_),b(p(e,t,f),p(n,r,f)),x(n,r,h,v);let S=y.reduce((e,t)=>e+t.comprimento,0),C=Math.round(S/Es);return{comprimento:S,elos:C,passo:S/C,ponto(t){let n=(t%S+S)%S;for(let e of y){if(n<=e.comprimento||e===y[y.length-1]){let t=e.comprimento>0?Math.min(1,n/e.comprimento):0;if(e.tipo===`reta`){let[n,r]=e.a,[i,a]=e.b;return{z:n+(i-n)*t,y:r+(a-r)*t,ang:Math.atan2(a-r,i-n)}}let r=e.ang0+e.varre*t;return{z:e.c[0]+Math.cos(r)*e.r,y:e.c[1]+Math.sin(r)*e.r,ang:Math.atan2(-Math.cos(r),Math.sin(r))}}n-=e.comprimento}return{z:e[0],y:e[1],ang:0}}}}function Ms(e){let t=new Ue(.0012,.0095,e+.0042);t.translate(.0062,0,0);let n=new Ue(.0012,.0095,e+.0042);n.translate(-.0062,0,0);let r=new mt(.0039,.0039,.0112,6,1,!0);return r.rotateZ(Math.PI/2),r.translate(0,0,e/2),Fo([t,n,r])}function Ns(e,t,n){let r=new U,i=new W(1,0,0),a=new W,o=new W(1,1,1);for(let s=0;s<e.elos;s++){let c=s*e.passo+t,l=e.ponto(c);r.setFromAxisAngle(i,-l.ang),a.set(Ts+(s%2==0?6e-4:-6e-4),l.y,l.z),(n[s]??=new C).compose(a,r,o)}}function Ps(e,t){let n=[],r=[],i=[],a=.0048;for(let[o,s]of[[Ts+.0065,!1],[Ts-.0065,!0]]){let c=n.length/3;for(let i=0;i<=t;i++){let s=i/t*e.comprimento,c=e.ponto(s),l=Math.sin(c.ang),u=-Math.cos(c.ang),d=s/(e.passo*2);n.push(o,c.y+u*a,c.z+l*a,o,c.y-u*a,c.z-l*a),r.push(d,1,d,0)}for(let e=0;e<t;e++){let t=c+e*2;s?i.push(t,t+2,t+1,t+1,t+2,t+3):i.push(t,t+1,t+2,t+1,t+3,t+2)}}let o=new on;return o.setAttribute(`position`,new L(n,3)),o.setAttribute(`uv`,new L(r,2)),o.setIndex(i),o.computeVertexNormals(),o}var Fs={fixo:0,balanca:1,garfoInferior:2,descanso:3,sanfona:4};function Is(){return{uMovel:{value:Array.from({length:5},()=>new C)},uRaizInversa:{value:new C},uPoeira:{value:0},uCorPoeira:{value:new w(`#a08a6c`)},uPiscaEsq:{value:1},uPiscaDir:{value:1}}}var Ls=`
#ifdef MOTO_MOVEL
attribute float aMovel;
uniform mat4 uMovel[5];
#endif
#if defined(MOTO_ACHATAR) || defined(MOTO_POEIRA)
uniform mat4 uRaizInversa;
#endif
#ifdef MOTO_POEIRA
varying float vYRaiz;
#endif
#ifdef MOTO_LADO
varying float vLadoX;
#endif
`,Rs=`
#ifdef MOTO_MOVEL
	objectNormal = mat3( uMovel[ int( aMovel + 0.5 ) ] ) * objectNormal;
	#ifdef USE_TANGENT
	objectTangent = mat3( uMovel[ int( aMovel + 0.5 ) ] ) * objectTangent;
	#endif
#endif
`,zs=`
#ifdef MOTO_LADO
	vLadoX = position.x;
#endif
#ifdef MOTO_MOVEL
	transformed = ( uMovel[ int( aMovel + 0.5 ) ] * vec4( transformed, 1.0 ) ).xyz;
#endif
#ifdef MOTO_ACHATAR
	{
		mat4 mRaiz = uRaizInversa * modelMatrix;
		#ifdef USE_INSTANCING
		mat4 mTudo = mRaiz * instanceMatrix;
		#else
		mat4 mTudo = mRaiz;
		#endif
		vec3 pR = ( mTudo * vec4( transformed, 1.0 ) ).xyz;
		const float H = 0.006;
		if ( pR.y < 2.0 * H ) {
			float y = max( pR.y, 0.0 );
			// curva C1: plana no chão, encontra a original em 2H
			float yN = y * y / H - y * y * y / ( 4.0 * H * H );
			vec3 eixo = normalize( mRaiz[ 0 ].xyz );
			vec3 centro = mRaiz[ 3 ].xyz;
			float w = 1.0 - y / ( 2.0 * H );
			vec3 d = vec3( 0.0, yN - pR.y, 0.0 ) + eixo * dot( pR - centro, eixo ) * 0.08 * w;
			transformed += inverse( mat3( mTudo ) ) * d;
		}
	}
#endif
#ifdef MOTO_POEIRA
	#ifdef USE_INSTANCING
	vYRaiz = ( uRaizInversa * modelMatrix * instanceMatrix * vec4( transformed, 1.0 ) ).y;
	#else
	vYRaiz = ( uRaizInversa * modelMatrix * vec4( transformed, 1.0 ) ).y;
	#endif
#endif
`,Bs=`
#ifdef MOTO_POEIRA
uniform float uPoeira;
uniform vec3 uCorPoeira;
varying float vYRaiz;
#endif
#ifdef MOTO_LADO
uniform float uPiscaEsq;
uniform float uPiscaDir;
varying float vLadoX;
#endif
`,Vs=`
#ifdef MOTO_POEIRA
	float mPoeira = ( 1.0 - smoothstep( 0.06, 0.55, vYRaiz ) ) * uPoeira;
	vec3 corPoeira = uCorPoeira;
	#ifdef USE_COLOR
	// mais pó nas cavidades (a cor de vértice é a oclusão assada), que continuam escuras
	mPoeira *= mix( 0.55, 1.0, 1.0 - vColor.r );
	corPoeira *= 0.45 + 0.55 * vColor.r;
	#endif
	diffuseColor.rgb = mix( diffuseColor.rgb, corPoeira, mPoeira );
	roughnessFactor = mix( roughnessFactor, 0.92, mPoeira );
	metalnessFactor = mix( metalnessFactor, 0.0, mPoeira * 0.8 );
#endif
`,Hs=`
#if defined( MOTO_POEIRA ) && defined( USE_CLEARCOAT )
	material.clearcoat *= 1.0 - mPoeira;
#endif
`,Us=`
#ifdef MOTO_LADO
	totalEmissiveRadiance *= ( vLadoX >= 0.0 ? uPiscaEsq : uPiscaDir );
#endif
`;function Ws(e,t,n){let r=`#include <${t}>`;return e.includes(r)?e.replace(r,`${r}\n${n}`):e}function Gs(e,t,n){let r={};n.movel&&(r.MOTO_MOVEL=``),n.achatar&&(r.MOTO_ACHATAR=``),n.poeira&&(r.MOTO_POEIRA=``),n.ladoPisca&&(r.MOTO_LADO=``);let i=Object.keys(r).sort().join(`,`);i&&(e.defines={...e.defines??{},...r},e.onBeforeCompile=e=>{Object.assign(e.uniforms,t);let n=Ws(e.vertexShader,`common`,Ls);n=Ws(n,`beginnormal_vertex`,Rs),n=Ws(n,`begin_vertex`,zs),e.vertexShader=n;let r=Ws(e.fragmentShader,`common`,Bs);r=Ws(r,`metalnessmap_fragment`,Vs),r=Ws(r,`lights_physical_fragment`,Hs),r=Ws(r,`emissivemap_fragment`,Us),e.fragmentShader=r},e.customProgramCacheKey=()=>`motoBros:${i}`,e.needsUpdate=!0)}function Ks(e){let t=new m;return t.name=`profundidadeMovel`,Gs(t,e,{movel:!0}),t}function qs(e,t,n,r){r&&n.applyMatrix4(r);let i=Po(n);e.add(t,n),e.add(t,i)}function Js(e,t){return(n,r)=>e(n,r)+t}function Ys(e,t,n,r,i,a,o,s=1,c=`ambos`,l=0){let u=Zo(r,i,{superficie:a,espessura:o,linhas:Math.max(2,Math.round(t.painelLinhas*s)),colunas:Math.max(2,Math.round(t.painelColunas*s)),curvas:t.alta?6:2,raioBorda:t.alta?void 0:0,giroFatias:l});c===`ambos`?qs(e,n,u):(e.add(n,Po(u)),u.dispose())}function Xs(e,t){let n=(e,n)=>Ro(e,n,t.segTubo,t.radTubo),r=.875,i=1.075;e.add(`quadro`,new mt(.027,.027,1,t.segCil),jo([0,r,gs(r)],[0,i,gs(i)])),e.add(`quadro`,n([[0,.985,.262],[0,.955,.15],[0,.905,0],[0,.84,-.12],[0,.77,-.19]],.024)),e.add(`quadro`,n([[-.088,.77,-.195],[0,.775,-.195],[.088,.77,-.195]],.017)),e.add(`quadro`,n([[0,.91,.33],[0,.8,.36],[0,.66,.345],[0,.58,.33]],.022));let a=[[0,.63,.34],[.035,.52,.325],[.064,.38,.295],[.07,.275,.215],[.07,.252,.08],[.07,.252,-.07],[.074,.29,-.17],[.084,.4,-.215]];e.add(`quadro`,n(a,.0125)),e.add(`quadro`,n(a.map(([e,t,n])=>[-e,t,n]),.0125));let o=zo([[-.125,.8],[-.255,.78],[-.275,.62],[-.27,.42],[-.215,.37],[-.135,.405],[-.12,.62]],[.03,.04,.03,.05,.04,.03,.03]),s=new Fe;s.absarc(Ss.z,Ss.y,.016,0,Math.PI*2,!0),o.holes.push(s),qs(e,`quadro`,Vo(o,.012,{chanfro:.003,segChanfro:t.segChanfro,curvas:t.curvas}),K([.086,0,0]));let c=[[.084,.785,-.215],[.092,.81,-.42],[.082,.85,-.72],[.058,.875,-.93]];e.add(`quadro`,n(c,.013)),e.add(`quadro`,n(c.map(([e,t,n])=>[-e,t,n]),.013));let l=[[.086,.56,-.25],[.09,.7,-.42],[.088,.825,-.6]];e.add(`quadro`,n(l,.012)),e.add(`quadro`,n(l.map(([e,t,n])=>[-e,t,n]),.012)),e.add(`quadro`,n([[-.08,.86,-.76],[.08,.86,-.76]],.01))}var Zs=new W(0,Math.cos(.21),Math.sin(.21)),Qs=new W(0,.505,.085);function $s(e,t=0){let n=Qs.clone().addScaledVector(Zs,e);return new C().makeRotationX(.21).setPosition(n.x+t,n.y,n.z)}var ec=.095;function tc(e,t,n){let r=.004,i=Math.SQRT1_2;return[[0,-t-.002],[e*.55,-t-.0012],[e-r,-t],[e-r+r*i,-t+r-r*i],[e,-t+r],[e,-.0055],[e-.0015,-.0052],[e-.0015,-.0038],[e+n,-.0035],[e+n,-4e-4],[0,-4e-4]]}function nc(e,t){let n={segChanfro:t.segChanfro,curvas:t.curvas},r=zo([[.2,.47],[.215,.4],[.19,.33],[.12,.27],[0,.257],[-.12,.27],[-.19,.33],[-.205,.42],[-.17,.49],[-.09,.525],[.02,.535],[.12,.522]],[.04,.05,.06,.06,.06,.06,.06,.05,.05,.05,.05,.04]);e.add(`aluminioFundido`,Vo(r,ec*2,{chanfro:.012,segChanfro:t.alta?3:0,curvas:t.alta?14:4}));let i=t.alta?40:10,a={R:.06,z:-.045,y:.43,prof:.034,aba:.012},o={R:.045,z:.03,y:.41,prof:.026,aba:.006};for(let t of[a,o])e.add(`aluminioFundido`,Lo(Io(tc(t.R,t.prof,t.aba),i)),K([-.095,t.y,t.z]));if(t.alta){let t=[],n=new U().setFromUnitVectors(new W(0,1,0),new W(-1,0,0)),r=new U().setFromUnitVectors(new W(0,1,0),new W(1,0,0)),i=new W(1,1,1),s=(e,n,r,a)=>t.push(new C().compose(new W(e,n,r),a,i)),c=(e,t,n,r,i,a,o,c)=>{for(let l=0;l<r;l++){let u=l/r*Math.PI*2+i,d=e+Math.cos(u)*n,f=t+Math.sin(u)*n;c&&Math.hypot(d-c.z,f-c.y)<c.r||s(a,f,d,o)}},l=-.0995;c(a.z,a.y,a.R+.008,10,Math.PI/10,l,n,{z:o.z,y:o.y,r:o.R+.006}),c(o.z,o.y,o.R+.0045,7,-Math.PI/2,l,n,{z:a.z,y:a.y,r:a.R+.004}),c(-.05,.405,.068,8,Math.PI/8,.0995,r);for(let[e,t]of[[.185,.45],[.18,.34],[.1,.285],[-.1,.285],[-.18,.34],[-.165,.475]])s(-.0995,t,e,n),s(.0995,t,e,r);let u=new mt(.0045,.0045,.004,6).translate(0,.0025,0),d=new mt(.0062,.0062,.001,8,1,!0).translate(0,5e-4,0);e.addInstancias(`aluminio`,Fo([u,d]),t,`parafusosMotor`);let f=new mt(.012,.012,.014,24);f.rotateZ(Math.PI/2),e.add(`plastico`,f,K([-.125,a.y+.07,a.z-.025]))}let s=Lo(Io(tc(.062,.03,.008),t.alta?36:10));e.add(`aluminioFundido`,Po(s),K([ec,.405,-.05])),s.dispose(),e.add(`plastico`,Vo(zo([[-.085,.5],[-.165,.49],[-.17,.4],[-.1,.39]],.02),.02,{chanfro:.005,...n}),K([.105,0,0]));let c=new C().makeRotationX(Math.PI/2);e.add(`metalEscuro`,Uo(.15,.11,.2,.02,n),$s(.1).multiply(c));let l=t.aletas;for(let n=0;n<l;n++){let r=l===1?0:n/(l-1),i=.012+r*.178,a=Uo(.205-r*.03,.155-r*.02,t.alta?.0035:.008,.026,{curvas:t.alta?4:1,segChanfro:0});a.rotateX(Math.PI/2),e.add(`aluminioFundido`,a,$s(i))}if(e.add(`aluminioFundido`,Uo(.17,.14,.05,.025,n),$s(.215).multiply(c)),e.add(`metalEscuro`,Uo(.13,.11,.04,.03,n),$s(.258).multiply(c)),t.alta){let n=new mt(.012,.014,.06,t.segCil);n.rotateZ(Math.PI/2-.4),e.add(`plastico`,n,$s(.22,.1))}if(t.alta){qs(e,`quadro`,Vo(zo([[.35,.735],[.35,.655],[.215,.69],[.2,.755]],.012),.004,{chanfro:.0012,segChanfro:1,curvas:4}),K([.058,0,0]));let n=new mt(.035,.035,.02,24);n.rotateX(Math.PI/2),e.add(`plastico`,n,K([-.02,.56,.392],[0,-.35,0])),e.add(`plastico`,Ro([[.09,.735,.14],[.08,.78,.1],[.06,.83,.04],[.045,.85,-.01]],.0035,t.segTubo,5)),e.add(`plastico`,Uo(.03,.035,.05,.006),K([.045,.85,-.04]))}e.add(t.alta?`aluminio`:`metalEscuro`,Ro([[0,.69,.05],[0,.69,-.02],[0,.675,-.11]],.026,t.segTubo,t.radTubo)),e.add(`plastico`,Ro([[0,.675,-.1],[0,.668,-.16]],.032,t.segTubo,t.radTubo)),e.add(`plastico`,Ho(zo([[-.085,.215],[.085,.215],[.09,-.12],[-.09,-.12]],.03),.012,{chanfro:.004,...n}),K([0,.248,0]))}var rc=[{z:-.2,y:.872,larg:.05,alt:.022,altBaixo:.06,exp:2.4},{z:-.14,y:.882,larg:.108,alt:.05,altBaixo:.08,exp:2.6},{z:-.05,y:.9,larg:.142,alt:.09,altBaixo:.095,exp:2.8},{z:.06,y:.92,larg:.152,alt:.11,altBaixo:.105,exp:3},{z:.16,y:.93,larg:.132,alt:.1,altBaixo:.1,exp:3},{z:.22,y:.94,larg:.092,alt:.074,altBaixo:.085,exp:2.6},{z:.25,y:.945,larg:.045,alt:.035,altBaixo:.05,exp:2.2}],ic=[[0,.992],[.1,1.006],[.2,1.004],[.3,.984],[.38,.95],[.45,.9],[.472,.858],[.41,.832],[.3,.828],[.2,.84],[.15,.858],[.1,.915],[.04,.975]],ac=rs({x:.168,pivo:[.15,.93],rolagem:.2,guinada:.09,abaul:.012,meio:[.22,.92],meiaExtensao:[.26,.1]}),oc=[[.12,.838],[.36,.818],[.41,.775],[.35,.64],[.28,.556],[.2,.546],[.14,.6],[.06,.7],[-.05,.752],[-.16,.772],[-.172,.8],[0,.818]],sc=rs({x:.165,pivo:[.2,.7],rolagem:-.15,guinada:.08,abaul:.01,meio:[.18,.7],meiaExtensao:[.3,.16]}),cc=[{z:-.07,y:.952,larg:.05,alt:.008,altBaixo:.025,exp:2.6},{z:-.12,y:.922,larg:.1,alt:.018,altBaixo:.055,exp:2.8},{z:-.19,y:.86,larg:.14,alt:.022,altBaixo:.075,exp:2.6},{z:-.3,y:.858,larg:.155,alt:.026,altBaixo:.08,exp:2.6},{z:-.42,y:.872,larg:.152,alt:.03,altBaixo:.08,exp:2.6},{z:-.55,y:.895,larg:.14,alt:.035,altBaixo:.078,exp:2.8},{z:-.68,y:.918,larg:.125,alt:.035,altBaixo:.07,exp:2.8},{z:-.78,y:.94,larg:.11,alt:.03,altBaixo:.06,exp:2.8},{z:-.84,y:.95,larg:.08,alt:.02,altBaixo:.045,exp:2.6}],lc=[[-.27,.775],[-.45,.805],[-.62,.828],[-.8,.872],[-.93,.892],[-.955,.878],[-.9,.855],[-.75,.826],[-.55,.752],[-.35,.672],[-.27,.69]],uc=rs({x:.118,pivo:[-.55,.8],rolagem:.08,guinada:.09,abaul:.01,meio:[-.6,.79],meiaExtensao:[.36,.12]}),dc={largura:.2,altura:.17,y:.69,z:-1.082,inclinacao:.505};function fc(e,t){let n={segChanfro:t.segChanfro,curvas:t.curvas};if(e.add(`pinturaPainel`,qo(rc,t.alta?48:t.segLoft,t.alta?8:t.passosLoft)),t.alta){e.add(`aluminio`,Io([[.038,0],[.036,.004],[.03,.0075],[0,.008]],32).rotateZ(Math.PI/2),K([0,1.026,.11],[.06,0,0]));let t=$o(Qo(rc),{centro:[As.centro.z,As.centro.y],largura:As.largura,altura:As.altura,dx:8e-4,colunas:24,linhas:14});e.add(`adesivo`,es(t)),e.add(`adesivo`,t)}if(Ys(e,t,`pintura`,ic,[.02,.03,.04,.04,.05,.03,.012,.02,.04,.03,.03,.04,.02],ac,.004,t.alta?2:1.2,`ambos`,Math.PI/2),Ys(e,t,`pintura`,oc,[.02,.03,.02,.05,.04,.03,.05,.06,.05,.02,.01,.03],sc,.004,1.2),Ys(e,t,`plastico`,[[.222,.808],[.352,.79],[.385,.765],[.33,.645],[.275,.585],[.222,.6]],[.004,.01,.01,.03,.02,.006],Js(sc,.0016),.002,.6),t.alta){let n=(t,n)=>{e.add(`grafismoPrata`,ts(es(t),n)),e.add(`grafismoPrata`,ts(t,n))};n($o(ac,{centro:[.288,.93],largura:.29,altura:.072,angulo:-.39,dx:9e-4,colunas:30,linhas:6}),Ga.bros),n($o(Js(sc,.0016),{centro:[.29,.766],largura:.1,altura:.04,angulo:-.12,dx:.0012,colunas:12,linhas:4}),Ga.cento60);let r=(n,r,i)=>Ys(e,t,r,n,.0025,i,7e-4,.5),i=Js(sc,9e-4);r([[.199,.7],[.213,.7],[.222,.812],[.21,.826]],`grafismoClaro`,i),r([[.21,.829],[.222,.814],[.35,.796],[.362,.81]],`grafismoClaro`,i)}if(e.add(`banco`,qo(cc,t.alta?40:t.segLoft,t.alta?8:t.passosLoft)),t.alta){let n=[];for(let e=-.14;e>=-.8;e-=.04){let t=Ko(cc,e);if(!t)continue;let r=t.larg*Math.cos(.42)**(2/t.exp)+7e-4;n.push([r,t.y+t.alt*Math.sin(.42)**(2/t.exp),e])}let r=Ro(n,.0018,t.segTubo,4);e.add(`plastico`,Po(r)),e.add(`plastico`,r)}Ys(e,t,`pintura`,lc,[.04,.08,.08,.04,.012,.012,.03,.08,.06,.02,.02],uc,.004,1.3,`ambos`,Math.PI/2),t.alta&&(Ys(e,t,`pinturaPainel`,[[-.745,.846],[-.762,.834],[-.36,.684],[-.345,.7]],.004,Js(uc,9e-4),7e-4,.6,`ambos`,Math.PI/2),Ys(e,t,`grafismoClaro`,[[-.7,.852],[-.705,.846],[-.43,.742],[-.425,.748]],.002,Js(uc,.0013),7e-4,.5,`ambos`,Math.PI/2)),Ys(e,t,`plastico`,[[-.12,.8],[-.26,.772],[-.36,.692],[-.5,.632],[-.45,.582],[-.28,.582],[-.15,.64]],[.02,.04,.04,.03,.03,.04,.03],rs({x:.108,pivo:[-.3,.69],rolagem:.05,guinada:.04,abaul:.01,meio:[-.3,.69],meiaExtensao:[.2,.11]}),.012,.8),e.add(`plastico`,qo([{z:-.12,y:.7,larg:.035,alt:.05,altBaixo:.06,exp:3},{z:-.17,y:.705,larg:.08,alt:.09,altBaixo:.1,exp:3.6},{z:-.3,y:.72,larg:.1,alt:.1,altBaixo:.12,exp:4},{z:-.5,y:.76,larg:.095,alt:.08,altBaixo:.1,exp:4},{z:-.7,y:.82,larg:.07,alt:.05,altBaixo:.06,exp:3.5}],t.segLoft,t.passosLoft)),e.add(`pintura`,qo([{z:-.6,y:.83,larg:.1,alt:.05,altBaixo:.05,exp:3},{z:-.8,y:.885,larg:.097,alt:.05,altBaixo:.04,exp:3.2},{z:-.95,y:.92,larg:.082,alt:.045,altBaixo:.047,exp:3.2},{z:-1.025,y:.935,larg:.07,alt:.036,altBaixo:.042,exp:2.8},{z:-1.045,y:.938,larg:.05,alt:.022,altBaixo:.026,exp:2.4}],t.alta?28:t.segLoft,t.passosLoft));let r=zo([[-.108,-.83],[.108,-.83],[.112,-.88],[.1,-1.02],[.07,-1.052],[-.07,-1.052],[-.1,-1.02],[-.112,-.88]],[.02,.02,.03,.03,.02,.02,.03,.03]);for(let e of[-1,1])r.holes.push(zo([[e*.062,-.855],[e*.09,-.862],[e*.083,-1],[e*.062,-1.008]],.012));r.holes.push(zo([[-.032,-.88],[.032,-.88],[.032,-1],[-.032,-1]],.01)),e.add(`plasticoTexturizado`,Ho(r,.016,{chanfro:.005,...n}),K([0,.99,0]));for(let n of[-1,1])e.add(`plasticoTexturizado`,Ro([[n*.058,.875,-.93],[n*.07,.94,-.96],[n*.08,.982,-.98]],.011,t.segTubo,t.radTubo)),e.add(`plasticoTexturizado`,Ro([[n*.104,.985,-.86],[n*.112,.962,-.79],[n*.11,.905,-.7],[n*.096,.85,-.66]],.0105,t.segTubo,t.radTubo));if(e.add(`plastico`,Uo(.15,.052,.075,.016,n),K([0,.946,-1.012])),t.alta){e.add(`cromado`,Uo(.13,.04,.004,.008,{segChanfro:0}),K([0,.946,-1.046]));let n=zo([[-.065,-.025],[.065,-.025],[.056,.025],[-.056,.025]],.008),r=zo([[-.065,-.025],[.065,-.025],[.056,.025],[-.056,.025]],.008);r.holes.push(zo([[-.056,-.018],[.056,-.018],[.049,.018],[-.049,.018]],.005)),n.holes.length=0,e.add(`lanterna`,Bo(r,.006,{chanfro:.004,segChanfro:2,curvas:t.curvas}),K([0,.947,-1.05],[0,Math.PI,0])),e.add(`lanterna`,pc(.112,.098,.036,12,4,.0028),K([0,.947,-1.054]))}else e.add(`lanterna`,Uo(.13,.04,.008,.008,{segChanfro:0}),K([0,.946,-1.05]));e.add(`plastico`,Jo([{z:-1.12,y:.565,larg:.06,abaul:.012},{z:-1.108,y:.6,larg:.075,abaul:.012},{z:-1.083,y:.66,larg:.11,abaul:.006},{z:-1.04,y:.74,larg:.11,abaul:.006},{z:-1,y:.8,larg:.07,abaul:.036},{z:-.95,y:.89,larg:.05,abaul:.03}],.006,t.passosLoft,t.alta?6:2));let i=Uo(dc.largura,dc.altura,.003,.008,{curvas:t.alta?3:1,segChanfro:+!!t.alta}),a=i.attributes.position,o=new Float32Array(a.count*2);for(let e=0;e<a.count;e++)o[e*2]=Math.min(1,Math.max(0,.5-a.getX(e)/dc.largura)),o[e*2+1]=Math.min(1,Math.max(0,a.getY(e)/dc.altura+.5));i.setAttribute(`uv`,new L(o,2)),e.add(`placa`,i,K([0,dc.y,dc.z],[dc.inclinacao,0,0])),t.alta&&(e.add(`plastico`,Uo(.036,.014,.014,.004),K([0,.8,-1.012],[dc.inclinacao,0,0])),e.add(`ledFarol`,Uo(.026,.005,.004,.0015,{segChanfro:0}),K([0,.794,-1.02],[dc.inclinacao,0,0])),e.add(`refletor`,Uo(.05,.022,.005,.005),K([0,.585,-1.126],[dc.inclinacao,0,0])));for(let n of[-1,1])e.add(`plastico`,Ro([[n*.035,.838,-.985],[n*.1,.836,-.995]],.007,t.segTubo,t.radTubo)),hc(e,t,[n*.104,.836,-.996],[0,0,-1])}function pc(e,t,n,r,i,a){let o=[],s=(a,o)=>{let s=o/i,c=e+(t-e)*s;return[(a/r-.5)*c,(s-.5)*n,0]};for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=s(t,e),r=s(t+1,e),i=s(t+1,e+1),c=s(t,e+1),l=(t*7+e*3)%5/5-.4,u=[(n[0]+r[0]+i[0]+c[0])/4+l*.002,(n[1]+r[1]+i[1]+c[1])/4,-a*(.8+.4*((t+e)%3/2))];o.push(...n,...u,...r,...r,...u,...i,...i,...u,...c,...c,...u,...n)}let c=new on;return c.setAttribute(`position`,new L(o,3)),c.computeVertexNormals(),c}function mc(e,t,n,r,i){let a=Bo(zo([[e/2,0],[0,t/2],[-e/2,0],[0,-t/2]],Math.min(t,e)*.18),Math.max(5e-4,n-r*2),{chanfro:r,segChanfro:2,curvas:i});a.computeBoundingBox();let o=a.boundingBox;return a.translate(0,0,-(o.min.z+o.max.z)/2),a}function hc(e,t,n,r){let i=new W(...r).normalize(),a=new W(Math.sign(n[0])||1,0,0);a.addScaledVector(i,-a.dot(i)).normalize();let o=new W().crossVectors(i,a).normalize();o.y<0&&o.negate();let s=new C().makeBasis(a,o,new W().crossVectors(a,o)).setPosition(n[0],n[1],n[2]);new W().crossVectors(a,o).dot(i)<0&&s.multiply(new C().makeScale(1,1,-1));let c=s.clone().multiply(K([.024,0,0])),l=new mt(.0085,.0095,.012,t.segCil);l.rotateZ(Math.PI/2),e.add(`plastico`,l,s.clone().multiply(K([.004,0,0]))),t.alta?(e.add(`lenteFarol`,mc(.055,.028,.024,.003,4),c),e.add(`pisca`,mc(.03,.014,.012,.002,2),c.clone().multiply(K([-.002,0,-.002]))),e.add(`cromado`,mc(.046,.022,.003,8e-4,2),c.clone().multiply(K([0,0,-.0095])))):e.add(`pisca`,mc(.055,.028,.022,0,1),c)}function gc(e,t,n,r,i,a){let o={segChanfro:t.segChanfro,curvas:t.curvas},s=K(n,[r,0,0]),c=(e,t,n)=>s.clone().multiply(K([e,t,n]));if(e.add(a,Uo(.022,.07,.046,.009,o),c(i*.016,0,.004)),e.add(a,Uo(.046,.05,.016,.006,o),c(i*.004,0,.022)),e.add(a,Uo(.012,.058,.036,.005,o),c(-i*.011,0,.006)),!t.alta)return;for(let t of[-.017,.017]){let n=new mt(.0125,.0135,.004,16);n.rotateZ(Math.PI/2),e.add(a,n,c(i*.0285,t,0))}for(let t of[-.03,.03]){let n=new mt(.0045,.0045,.012,6);n.rotateZ(Math.PI/2),e.add(`aluminio`,n,c(i*.024,t,-.016))}let l=new mt(.0025,.0025,.05,8);l.rotateZ(Math.PI/2),e.add(`cromado`,l,c(0,0,.03));let u=new mt(.003,.0035,.012,8);e.add(`aluminio`,u,c(i*.016,.038,.012))}function _c(e,t){let n={segChanfro:t.segChanfro,curvas:t.curvas};e.comMovel(Fs.balanca,()=>{qs(e,`quadro`,Vo(zo([[-.16,.505],[-.62,.356],[-.708,.337],[-.72,.315],[-.708,.293],[-.62,.284],[-.3,.398],[-.17,.445],[-.152,.475]],[.03,.04,.012,.01,.012,.04,.06,.03,.02]),.03,{chanfro:.011,...n}),K([.098,0,0])),e.add(`quadro`,Uo(.17,.05,.05,.012,n),K([0,.46,-.27]));let r=new mt(.013,.013,.215,t.segCil);r.rotateZ(Math.PI/2),e.add(`aluminio`,r,K([0,Ss.y,Ss.z]));let i=new mt(.009,.009,.24,t.segCil);if(i.rotateZ(Math.PI/2),e.add(`cromado`,i,K([0,ps.y,ps.z])),t.alta){for(let t of[-1,1]){e.add(`aluminio`,Uo(.012,.03,.045,.004),K([t*.116,ps.y,ps.z+.01]));let n=new mt(.011,.011,.009,6);n.rotateZ(Math.PI/2),e.add(`cromado`,n,K([t*.127,ps.y,ps.z]))}e.add(`plastico`,Vo(zo([[-.17,.515],[-.36,.452],[-.36,.432],[-.17,.49]],.006),.016,{chanfro:.003,...n}),K([.098,0,0]))}e.add(`quadro`,Uo(.06,.03,.12,.01,n),K([0,.385,-.29],[.35,0,0])),gc(e,t,[-.06,ps.y+.086,ps.z+.04],-1.134,-1,`aluminioFundido`),e.add(`quadro`,Uo(.006,.05,.11,.012,n),K([-.086,ps.y+.03,ps.z+.06],[.35,0,0])),t.alta&&e.add(`plastico`,Ro([[-.08,ps.y+.12,ps.z+.05],[-.1,.47,-.5],[-.11,.44,-.3],[-.12,.4,-.2]],.0035,t.segTubo,5));let a=js(),o=[];for(let e=0;e<=10;e++){let t=a.ponto(.02+e*.03);o.push([t.z,t.y+.016])}for(let e=10;e>=0;e--){let t=a.ponto(.02+e*.03);o.push([t.z,t.y+.05-e*.0012])}e.add(`plastico`,Vo(zo(o,.004),.004,n),K([Ts+.008,0,0])),e.add(`plastico`,Jo([{z:-.66,y:a.ponto(.03).y+.05,larg:.012,abaul:.004},{z:-.36,y:a.ponto(.32).y+.042,larg:.012,abaul:.004}],.003,1,2,Ts))});let r=[0,.43,-.262],i=[0,.735,-.222],a=new mt(.022,.022,1,t.segCil,1,!1);e.add(`metalEscuro`,a,jo([0,.6,-.24],i));let o=new mt(.0075,.0075,1,Math.max(6,t.segCil/2),1,!0);if(e.add(`cromado`,o,jo(r,[0,.62,-.238])),t.alta){let t=7.5,n=[],i=new W(...r).add(new W(0,.035,0)),a=new W(0,.66,-.233);for(let e=0;e<=t*14;e++){let r=e/(t*14),o=i.clone().lerp(a,r),s=r*t*Math.PI*2;n.push([o.x+Math.cos(s)*.03,o.y,o.z+Math.sin(s)*.03])}e.add(`metalEscuro`,Ro(n,.0048,110,6,!1,0))}let s=new mt(Cs.raio+.003,Cs.raio+.003,.006,t.alta?14:8);s.rotateZ(Math.PI/2),e.add(`metalEscuro`,s,K([Ts,Cs.y,Cs.z]))}function vc(e,t){e.add(`metalEscuro`,Ro([[-.01,.7,.195],[-.018,.668,.245],[-.035,.585,.288],[-.07,.42,.275],[-.1,.3,.2],[-.118,.275,.06],[-.13,.285,-.1],[-.138,.35,-.25],[-.15,.48,-.37],[-.163,.585,-.458]],.019,t.segTubo,t.radTubo));{let n=[.205,.668],r=[.29,.52],i=r[0]-n[0],a=r[1]-n[1],o=Math.hypot(i,a),s=[i/o,a/o],c=[-s[1],s[0]],l=(e,t)=>[n[0]+s[0]*e+c[0]*t,n[1]+s[1]*e+c[1]*t],u=zo([l(0,-.025),l(o,-.025),l(o,.025),l(0,.025)],.012);if(t.alta)for(let e of[.3,.5,.7]){let t=o*e;u.holes.push(zo([l(t-.004,-.015),l(t+.004,-.015),l(t+.004,.015),l(t-.004,.015)],.0035))}e.add(`plasticoTexturizado`,Vo(u,.004,{chanfro:.0015,segChanfro:t.segChanfro,curvas:t.curvas}),K([-.062,0,0]))}let n=new C().makeTranslation(-.135,.56,-.47).multiply(new C().makeRotationX(.445));e.add(`escapeFosco`,qo([{z:0,y:0,larg:.034,alt:.034,exp:2},{z:-.06,y:0,larg:.05,alt:.05,exp:2},{z:-.3,y:0,larg:.055,alt:.055,exp:2},{z:-.47,y:0,larg:.054,alt:.054,exp:2}],t.alta?36:t.segLoft,t.passosLoft),n);let r=n.clone().multiply(K([0,0,-.47],[0,Math.PI/2,0]));e.add(`aluminio`,Io([[.056,-.002],[.057,.01],[.05,.045],[.03,.07],[.018,.075],[0,.0755]],t.alta?40:t.segCil),r),e.add(`metalEscuro`,Io([[.012,.06],[.012,.09],[.0095,.0905],[.009,.075],[0,.075]],t.alta?20:6),r.clone().multiply(K([0,-.012,0])));let i=5*Math.PI/4-1,a=(e,n)=>{let r=new mt(e,e,.36,t.alta?30:10,t.alta?3:1,!0,i,2);if(r.rotateX(Math.PI/2),n){let e=r.index.array;for(let t=0;t<e.length;t+=3){let n=e[t+1];e[t+1]=e[t+2],e[t+2]=n}let t=r.attributes.normal;for(let e=0;e<t.count;e++)t.setXYZ(e,-t.getX(e),-t.getY(e),-t.getZ(e))}return r},o=n.clone().multiply(K([0,0,-.245]));if(e.add(`plasticoTexturizado`,a(.064,!1),o),t.alta){e.add(`plasticoTexturizado`,a(.062,!0),o.clone());let t=new W(-Math.SQRT1_2,Math.SQRT1_2,0),n=new W(0,0,1),r=new W().crossVectors(t,n),i=n.clone().multiplyScalar(Math.cos(.5)).addScaledVector(r,Math.sin(.5)).normalize(),s=new W().crossVectors(i,t).normalize();for(let n of[-.09,0,.09]){let r=Uo(.008,.034,.0012,.0038,{segChanfro:0}),a=new C().makeBasis(s,i,t).setPosition(t.clone().multiplyScalar(.0652).add(new W(0,0,n)));e.add(`vao`,r,o.clone().multiply(a))}}t.alta&&e.add(`quadro`,Ro([[-.09,.85,-.76],[-.115,.82,-.79],[-.13,.79,-.8]],.009,t.segTubo,6))}function yc(e,t){let n=Ds.pedaleira;for(let r of[-1,1]){e.add(`quadro`,Ro([[r*.08,n.y+.02,n.z-.02],[r*.14,n.y,n.z],[r*.17,n.y,n.z]],.012,t.segTubo,t.radTubo));let i=Io([[.001,-.052],[.014,-.05],[.016,-.04],[.016,.04],[.014,.05],[.001,.052]],t.segCil);e.add(`plastico`,i,K([r*n.x,n.y,n.z]).multiply(new C().makeScale(1,1,1.25))),e.add(`aluminio`,Io([[.001,-.042],[.012,-.04],[.013,.036],[.011,.042],[.001,.043]],t.segCil),K([r*.19,.505,-.37])),e.add(`quadro`,Ro([[r*.09,.62,-.42],[r*.12,.54,-.38],[r*.15,.505,-.37]],.011,t.segTubo,t.radTubo))}t.alta&&(e.add(`quadro`,Ro([[.105,.405,-.07],[.13,.38,0],[.15,.36,.07]],.008,t.segTubo,6)),e.add(`plastico`,Io([[.001,-.025],[.009,-.024],[.009,.024],[.001,.025]],10),K([.17,.36,.075])),e.add(`quadro`,Ro([[-.1,.36,-.13],[-.15,.34,-.03],[-.17,.335,.05]],.009,t.segTubo,6)),e.add(`quadro`,Uo(.05,.03,.012,.006),K([-.175,.338,.06],[-Math.PI/2,0,0])))}var bc=8*Math.PI/180,xc=(()=>{let e=new W(.1,.3,-.08),t=.3,n=new W(.04,.04,-.28).normalize(),r=-.02,i=Math.tan(bc),a=e.x,o=e.x+t;for(let n=0;n<60;n++){let n=(a+o)/2;Math.hypot(n-e.x,n*i-e.y,r-e.z)>t?o=n:a=n}let s=new W((a+o)/2,(a+o)/2*i,r).clone().sub(e).normalize();return{pivo:[e.x,e.y,e.z],comprimento:t,recolhido:[n.x,n.y,n.z],apoiado:[s.x,s.y,s.z],inclinacaoRad:bc}})();function Sc(e,t){if(!t.alta)return;let n=new W(...xc.pivo),r=new W(...xc.recolhido),i=xc.comprimento;e.add(`quadro`,new Gt(.012,10,8),K(xc.pivo)),e.comMovel(Fs.descanso,()=>{let a=new W(1,0,0),o=[];for(let e of[0,.35,.7,1]){let t=n.clone().addScaledVector(r,i*e).addScaledVector(a,.006*Math.sin(e*Math.PI));o.push([t.x,t.y,t.z])}e.add(`quadro`,Ro(o,.0105,t.segTubo,8));let s=n.clone().addScaledVector(r,i),c=new U().setFromUnitVectors(new W(0,1,0),r),l=new C().compose(s,c,new W(1,1,1));e.add(`quadro`,Uo(.036,.016,.03,.006,{segChanfro:1,curvas:3}),l),e.add(`quadro`,Uo(.006,.02,.016,.003,{segChanfro:0}),K([n.x+.012,n.y-.01,n.z-.04]))})}function Cc(e,t){if(!t.alta)return;let n=rs({x:.108,pivo:[-.3,.69],rolagem:.05,guinada:.04,abaul:.01,meio:[-.3,.69],meiaExtensao:[.2,.11]}),r=[{sup:ac,z:.06,y:.965},{sup:ac,z:.4,y:.865},{sup:ac,z:.2,y:.852},{sup:sc,z:.335,y:.775},{sup:sc,z:.19,y:.575},{sup:sc,z:-.13,y:.786},{sup:uc,z:-.33,y:.71},{sup:uc,z:-.88,y:.875},{sup:n,z:-.2,y:.74},{sup:n,z:-.42,y:.618}],i=new W(0,1,0),a=new W,o=new U,s=new W(1,1,1),c=[],l=1e-4;for(let e of r){let t=e.sup(e.z,e.y),n=(e.sup(e.z+l,e.y)-e.sup(e.z-l,e.y))/(2*l),r=(e.sup(e.z,e.y+l)-e.sup(e.z,e.y-l))/(2*l);for(let l of[1,-1])a.set(l,-r,-n).normalize(),o.setFromUnitVectors(i,a),c.push(new C().compose(new W(l*t,e.y,e.z),o,s))}let u=new Gt(.006,8,3,0,Math.PI*2,0,Math.PI/2);u.scale(1,.4,1),e.addInstancias(`plastico`,u,c,`rebites`)}function wc(e,t){Xs(e,t),nc(e,t),fc(e,t),_c(e,t),vc(e,t),yc(e,t),Sc(e,t),Cc(e,t)}function Tc(){let e=new W(0,Math.cos(ms),-Math.sin(ms)),t=new W(0,Math.sin(ms),Math.cos(ms));return new C().makeBasis(new W(1,0,0),e,t).setPosition(0,fs.y,fs.z)}var Ec={inicio:.338,fim:.6,dobras:17};function Dc(){let e=(Ec.fim-Ec.inicio)/Ec.dobras,t=[new Zt(.0185,Ec.inicio)];for(let n=0;n<Ec.dobras;n++)t.push(new Zt(.02,Ec.inicio+n*e)),t.push(new Zt(.025,Ec.inicio+n*e+e/2));return t.push(new Zt(.02,Ec.fim),new Zt(.0185,Ec.fim)),new Yt(t,16)}function Oc(e,t){let n=Tc(),r=(e,t,r=0)=>n.clone().multiply(K([e,t,r])),i={segChanfro:t.segChanfro,curvas:t.curvas},a=t.alta?`aluminioFundido`:`aluminio`;for(let n of[-1,1]){let i=n*ys.meiaBitola;e.comMovel(Fs.garfoInferior,()=>{let o=ys.raioBotija,s=Io([[0,-.045],[o+.0045,-.044],[o+.005,-.03],[o+.004,.05],[o-.002,ys.topoBotija-.012],[o-.0045,ys.topoBotija-.006],[o-.0045,ys.topoBotija],[0,ys.topoBotija]],t.segCil+6);if(s.rotateZ(Math.PI/2),e.add(a,s,r(i,0)),e.add(a,Uo(.05,.065,.048,.012,{segChanfro:t.alta?2:0,curvas:t.alta?4:1}),r(i,-.012,0)),t.alta){for(let t of[-.026,-.002]){let a=new mt(.0055,.0055,.012,6);a.rotateZ(Math.PI/2),e.add(`aluminio`,a,r(i+n*.026,t,-.018))}let a=new mt(ys.raioBotija-.004,ys.raioBotija-.003,.008,t.segCil);e.add(`plastico`,a,r(i,ys.topoBotija+.002))}}),e.comMovel(Fs.sanfona,()=>{if(t.alta)e.add(`plastico`,Dc(),r(i,0));else{let n=new mt(.023,.023,Ec.fim-Ec.inicio,t.segCil,1,!0);e.add(`plastico`,n,r(i,(Ec.inicio+Ec.fim)/2))}});let o=ys.mesaSuperior+.03-Ec.fim,s=new mt(ys.raioTubo,ys.raioTubo,o,t.segCil,1,!0);e.add(`cromado`,s,r(i,Ec.fim+o/2));let c=new mt(ys.raioTubo+.001,ys.raioTubo+.002,.018,t.segCil);e.add(`aluminio`,c,r(i,ys.mesaSuperior+.03))}let o=(t,n,a)=>{let o=zo([[-.13,-.02],[-.045,-.025],[0,-vs-.035],[.045,-.025],[.13,-.02],[.128,.03],[-.128,.03]],[.025,.03,.03,.03,.025,.02,.02]);e.add(a,Ho(o,n,{chanfro:.004,...i}),r(0,t))};o(ys.mesaInferior,.034,`quadro`),o(ys.mesaSuperior,.024,`metalEscuro`);let s=fs.y-.03,c=fs.z-.098;e.comMovel(Fs.garfoInferior,()=>{let n=new mt(.0085,.0085,.25,t.segCil);n.rotateZ(Math.PI/2),e.add(`cromado`,n,K([0,fs.y,fs.z]));let r=new mt(.011,.011,.009,6);r.rotateZ(Math.PI/2),e.add(`cromado`,r,K([-ys.meiaBitola-.03,fs.y,fs.z])),gc(e,t,[.054,s,c],2.844,1,t.alta?`aluminioFundido`:`metalEscuro`),e.add(t.alta?`aluminioFundido`:`metalEscuro`,Uo(.01,.05,.07,.008,i),K([.09,s+.012,c+.045],[.5,0,0]))}),t.alta&&(e.add(`plastico`,Ro([[.075,s+.03,c+.01],[.118,.52,.52],[.124,.78,.44],[.1,.95,.37],[.02,1.05,.33],[-.1,1.12,.27],[-.19,1.13,.215]],.0042,t.segTubo,6)),e.add(`quadro`,Uo(.012,.02,.008,.003),K([.12,.64,.49])))}function kc(e,t){e.add(`pintura`,Jo([{z:.33,y:.842,larg:.07,abaul:.03},{z:.45,y:.835,larg:.079,abaul:.036},{z:.6,y:.815,larg:.079,abaul:.036},{z:.75,y:.782,larg:.072,abaul:.03},{z:.84,y:.757,larg:.06,abaul:.02},{z:.897,y:.738,larg:.044,abaul:.01}],.0045,t.passosLoft+1,t.alta?14:3))}var Ac={meiaLargura:.066,baixo:.909,cima:1.033,z:.54,inclinacao:.22},jc=[[-.066,.058],[.066,.058],[.057,-.018],[.028,-.066],[-.028,-.066],[-.057,-.018]];function Mc(e,t=0){return jc.map(([n,r])=>[n*e,r*e+t])}function Nc(e,t,n,r){let i=[];for(let n=r;n>=0;n--){let a=t*n/r;i.push([e*Math.sqrt(a/t),a])}let a=Io(i,n,Math.PI/n);return a.rotateY(-Math.PI/2),a}function Pc(e,t,n){let r={segChanfro:n.segChanfro,curvas:n.curvas},i=Ac,a=(i.baixo+i.cima)/2;e.add(`plastico`,qo([{z:.37,y:.978,larg:.058,alt:.065,altBaixo:.08,exp:3},{z:.45,y:.976,larg:.064,alt:.07,altBaixo:.088,exp:3.4},{z:.52,y:a,larg:.064,alt:.068,altBaixo:.068,exp:3.4}],n.segLoft,n.passosLoft));let o=Zo([[.36,1.07],[.47,1.09],[.552,1.045],[.558,.93],[.53,.866],[.44,.828],[.37,.872]],[.02,.04,.012,.02,.04,.04,.03],{superficie:rs({x:.094,pivo:[.455,.97],rolagem:-.16,guinada:-.26,abaul:.022,meio:[.455,.97],meiaExtensao:[.1,.12]}),espessura:.004,linhas:n.alta?12:4,colunas:n.alta?6:3,curvas:n.alta?6:2,raioBorda:n.alta?.0015:0});e.add(`pintura`,Po(o)),e.add(`pintura`,o);let s=e=>new C().makeTranslation(0,a,i.z).multiply(new C().makeRotationX(-i.inclinacao)).multiply(K([0,0,e])),c=(e,t,n)=>{let r=zo(Mc(e),t);return n&&r.holes.push(zo(Mc(n.fator),n.raio)),r};if(e.add(`plastico`,Bo(c(1.14,.015,{fator:1.04,raio:.012}),.012,{chanfro:.003,...r}),s(-.006)),n.alta){e.add(`quadro`,Bo(c(1.04,.012,{fator:.97,raio:.01}),.008,{chanfro:.002,...r}),s(-.004));let t=c(.98,.01),i=new Fe;i.absellipse(0,-.004,.05,.046,0,Math.PI*2,!0,0),t.holes.push(i),e.add(`plastico`,Bo(t,.002,{curvas:n.curvas}),s(-.012));let a=Nc(1,1,10,6);a.scale(.05,.046,.038),e.add(`refletorFacetado`,a,s(-.05).multiply(K([0,-.004,0]))),e.add(`ledFarol`,new Gt(.011,16,12),s(-.03).multiply(K([0,-.004,0]))),e.add(`cromado`,new Gt(.0075,12,8,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2),s(-.019).multiply(K([0,-.004,0]))),e.add(`lenteFarol`,Bo(c(.99,.01),.003,{chanfro:.0025,segChanfro:2,curvas:n.curvas}),s(-.004))}else e.add(`ledFarol`,Bo(c(.98,.01),.012,{curvas:2}),s(-.012));e.add(`viseira`,Jo([{z:.372,y:1.146,larg:.072,abaul:.016},{z:.45,y:1.104,larg:.084,abaul:.02},{z:i.z-.005,y:i.cima+.014,larg:.085,abaul:.018}],.004,n.passosLoft+1,n.alta?10:3));let l=.6435,u=new W(0,1.082,.392);e.add(`plastico`,Uo(.13,.078,.04,.014,r),new C().makeRotationX(l).setPosition(u));let d=new W(0,Math.sin(l),-Math.cos(l)),f=Bo(zo([[-.0525,-.0275],[.0525,-.0275],[.0525,.0275],[-.0525,.0275]],.006),.003,{curvas:2}),p=f.attributes.position,m=new Float32Array(p.count*2);for(let e=0;e<p.count;e++)m[e*2]=1-(p.getX(e)+.0525)/.105,m[e*2+1]=(p.getY(e)+.0275)/.055;f.setAttribute(`uv`,new L(m,2)),e.add(`painel`,f,new C().makeRotationX(l).setPosition(u.clone().addScaledVector(d,.0215)));for(let r of[-1,1]){let i=n.alta?e:t;i.add(`plastico`,Ro([[r*.082,.945,.455],[r*.118,.945,.465]],.0055,n.segTubo,n.radTubo)),hc(i,n,[r*.118,.945,.466],[r*.25,0,1])}}var Fc=[[0,1.128,.246],[.11,1.126,.238],[.21,1.122,.205],[.3,1.119,.162],[.408,1.118,.142]];function Ic(e,t){let n={segChanfro:t.segChanfro,curvas:t.curvas},r=[...Fc.slice(1).reverse().map(([e,t,n])=>[-e,t,n]),...Fc];e.add(`quadro`,Ro(r,.011,t.segTubo,t.radTubo));for(let t of[-1,1])e.add(`metalEscuro`,Uo(.03,.04,.035,.008,n),K([t*.045,1.108,.245]));let i=Ds.manopla,a=new W(Fc[4][0]-Fc[3][0],Fc[4][1]-Fc[3][1],Fc[4][2]-Fc[3][2]).normalize(),o=Math.atan2(-a.z,a.x);for(let n of[-1,1]){let r=Io([[.001,-.062],[.019,-.06],[.017,-.052],[.0165,.05],[.0175,.058],[.012,.064],[.001,.065]],t.segCil),a=n>0?r:Po(r);e.add(`plastico`,a,K([n*i.x,i.y,i.z],[0,n*o,0])),n<0&&r.dispose();let s=qo([{z:-.025,y:0,larg:.016,alt:.015,exp:2.4},{z:-.018,y:0,larg:.0225,alt:.021,exp:2.4},{z:.018,y:0,larg:.0225,alt:.021,exp:2.4},{z:.025,y:0,larg:.016,alt:.015,exp:2.4}],t.alta?14:6,t.alta?2:1);s.rotateY(Math.PI/2),e.add(`plastico`,s,K([n*.265,1.124,.18],[0,n*o,0]))}if(t.alta){for(let n of[-1,1]){let r=Ho(zo([[0,0],[.02,-.012],[.16,.012],[.17,.028],[.16,.03],[.02,.012]],[.004,.006,.01,.006,.006,.004]),.008,{chanfro:.003,segChanfro:2,curvas:t.curvas}),i=n>0?r:Po(r),a=K([n*.235,1.122,.2],[0,n*o*.6,0]);e.add(`metalEscuro`,i,a),n<0&&r.dispose(),e.add(`metalEscuro`,new Gt(.005,8,6).translate(n*.166,0,.026),a.clone())}e.add(`plastico`,Uo(.04,.03,.035,.008),K([-.2,1.148,.2])),e.add(`aluminio`,Uo(.042,.004,.037,.0015,{segChanfro:0}),K([-.2,1.1645,.2])),e.add(`plastico`,Ro([[.228,1.118,.218],[.19,1.08,.29],[.13,1.02,.35],[.1,.94,.36],[.1,.86,.33]],.0034,t.segTubo,5));for(let n of[0,.009])e.add(`plastico`,Ro([[-.252,1.112,.19+n],[-.2,1.075,.26+n],[-.13,1.02,.32+n],[-.07,.96,.335+n],[-.05,.88,.31+n]],.0028,t.segTubo,5));for(let t of[-1,1])for(let[n,r,i]of[[.012,-.012,.012],[-.004,-.019,.016],[-.016,-.012,.01]])e.add(`metalEscuro`,Uo(i,.007,.008,.002,{segChanfro:0}),K([t*.265,1.124+n,.18+r],[0,t*o,0]))}let s=(e,n)=>{let r=new h(0,0,e,n,0,Math.PI*2,!1,0);return new Ve(r.getPoints(t.alta?28:12))};for(let n of[-1,1]){e.add(`quadro`,Ro([[n*.212,1.135,.2],[n*.222,1.172,.189],[n*.243,1.232,.164],[n*.262,1.27,.145]],.005,t.segTubo,t.radTubo)),t.alta&&e.add(`quadro`,new Gt(.0075,10,8),K([n*.222,1.172,.189]));let r=K([n*.29,1.302,.13],[.08,n*-.25,n*-.12]);e.add(`plastico`,Bo(s(.06,.042),.004,{chanfro:t.alta?.002:0,segChanfro:t.alta?2:0,curvas:4}),r.clone().multiply(K([0,0,-.012])));let i=new Gt(1,t.alta?22:10,t.alta?7:4,0,Math.PI*2,0,Math.PI/2);i.rotateX(Math.PI/2),i.scale(.06,.042,.021),e.add(`plastico`,i,r.clone().multiply(K([0,0,-.006]))),t.alta&&e.add(`espelho`,Bo(s(.056,.038),.0015,{curvas:4}),r.clone().multiply(K([0,0,-.0145])))}}function Lc(e,t,n){Oc(e,n),kc(e,n),Pc(e,t,n),Ic(e,n)}var Rc={pintura:`pintura`,pinturaPainel:`pinturaPainel`,grafismoPrata:null,adesivo:null,aluminioEscovado:`aluminio`,espelho:null,viseira:`plastico`,refletor:null,plastico:`plastico`,quadro:`plastico`,metalEscuro:`plastico`,aluminio:`aluminio`,aluminioFundido:`aluminio`,cromado:`aluminio`,borracha:`borracha`,borrachaCravo:null,banco:`plastico`,disco:`raiosAlfa`,raiosAlfa:`raiosAlfa`,lenteFarol:null,ledFarol:`ledFarol`,lanterna:`lanterna`,pisca:`pisca`,painel:`plastico`,grafismoEscuro:null,grafismoClaro:null,corrente:null,correnteFita:`correnteFita`,placa:`aluminio`,vao:null,borrachaFlanco:`borracha`,refletorFacetado:null,plasticoTexturizado:`plastico`,escapeFosco:`plastico`,raios:null};function zc(e,t){return t===`alta`?e:Rc[e]}var Bc={alta:{qualidade:`alta`,alta:!0,segRoda:72,perfilPneu:18,segTubo:40,radTubo:10,segCil:22,segLoft:40,passosLoft:7,segChanfro:3,curvas:8,aletas:14,painelLinhas:20,painelColunas:10},media:{qualidade:`media`,alta:!1,segRoda:22,perfilPneu:8,segTubo:7,radTubo:5,segCil:7,segLoft:12,passosLoft:2,segChanfro:0,curvas:2,aletas:6,painelLinhas:5,painelColunas:4}},Vc=class{partes=new Map;inst=[];qualidade;movel=0;constructor(e){this.qualidade=e}comMovel(e,t){let n=this.movel;this.movel=e;try{t()}finally{this.movel=n}}add(e,t,n){let r=zc(e,this.qualidade);if(!r){t.dispose();return}n&&t.applyMatrix4(n),Mo(t),this.movel!==0&&t.attributes.aMovel.array.fill(this.movel);let i=this.partes.get(r)??[];i.push(t),this.partes.set(r,i)}addInstancias(e,t,n,r){let i=zc(e,this.qualidade);if(!i||n.length===0){t.dispose();return}this.inst.push({chave:i,geometria:Mo(t),matrizes:n,nome:r})}fechar(){let e=new Map;for(let[t,n]of this.partes){let r=Fo(n);r.computeBoundingBox(),r.computeBoundingSphere(),e.set(t,r)}return this.partes.clear(),{estaticas:e,instancias:this.inst.splice(0)}}};function Hc(e){let t=0;for(let n of e.estaticas.values())t+=Yo(n);for(let n of e.instancias)t+=Yo(n.geometria)*n.matrizes.length;return t}function Uc(e){let t=[],n=Math.PI*(3-Math.sqrt(5));for(let r=0;r<e;r++){let i=1-2*(r+.5)/e,a=Math.sqrt(1-i*i),o=r*n;t.push(new W(Math.cos(o)*a,i,Math.sin(o)*a))}return t}function Wc(e){if(e.attributes.color)return;let t=e.attributes.position.count,n=new Float32Array(t*3).fill(1);e.setAttribute(`color`,new Xt(n,3))}function Gc(e,t,n={}){let r=n.voxel??.008,i=n.alcance??.11,a=n.forca??.85,o=n.minimo??.3,s=new W,c=new W,l=new W,u=new W,d=new W(1/0,1/0,1/0),f=new W(-1/0,-1/0,-1/0),p=(e,t)=>{if(e.instancias)for(let n of e.instancias)t(e.matriz?e.matriz.clone().multiply(n):n);else t(e.matriz??null)};for(let n of[...t,...e]){n.geo.boundingBox||n.geo.computeBoundingBox();let e=n.geo.boundingBox;p(n,t=>{for(let n=0;n<8;n++)s.set(n&1?e.max.x:e.min.x,n&2?e.max.y:e.min.y,n&4?e.max.z:e.min.z),t&&s.applyMatrix4(t),d.min(s),f.max(s)})}if(!Number.isFinite(d.x))return;d.addScalar(-i),f.addScalar(i);let m=r,h=Math.ceil((f.x-d.x)/m),g=Math.ceil((f.y-d.y)/m),_=Math.ceil((f.z-d.z)/m);for(;h*g*_>16e6;)m*=1.25,h=Math.ceil((f.x-d.x)/m),g=Math.ceil((f.y-d.y)/m),_=Math.ceil((f.z-d.z)/m);let v=new Uint8Array(h*g*_),y=1/m,b=(e,t,n)=>{let r=(e-d.x)*y|0,i=(t-d.y)*y|0,a=(n-d.z)*y|0;r<0||i<0||a<0||r>=h||i>=g||a>=_||(v[(a*g+i)*h+r]=1)};for(let e of t){let t=e.geo.attributes.position,n=e.geo.index,r=n?n.count/3:t.count/3;p(e,e=>{for(let i=0;i<r;i++){let r=n?n.getX(i*3):i*3,a=n?n.getX(i*3+1):i*3+1,o=n?n.getX(i*3+2):i*3+2;c.fromBufferAttribute(t,r),l.fromBufferAttribute(t,a),u.fromBufferAttribute(t,o),e&&(c.applyMatrix4(e),l.applyMatrix4(e),u.applyMatrix4(e));let s=Math.max(c.distanceTo(l),l.distanceTo(u),u.distanceTo(c)),d=Math.max(1,Math.ceil(s/(m*.7)));for(let e=0;e<=d;e++)for(let t=0;t<=d-e;t++){let n=e/d,r=t/d;b(c.x+(l.x-c.x)*n+(u.x-c.x)*r,c.y+(l.y-c.y)*n+(u.y-c.y)*r,c.z+(l.z-c.z)*n+(u.z-c.z)*r)}}})}let x=Uc((n.raios??14)*2),S=new Float32Array(x.length*3);x.forEach((e,t)=>S.set([e.x,e.y,e.z],t*3));let C=x.length,w=1/m,T=m*1.75,D=m*.85,O=new W,k=new E;for(let t of e){let e=t.geo;Wc(e);let n=e.attributes.position,r=e.attributes.normal,c=e.attributes.color;t.matriz&&k.getNormalMatrix(t.matriz);for(let e=0;e<n.count;e++){s.fromBufferAttribute(n,e),O.fromBufferAttribute(r,e),t.matriz&&(s.applyMatrix4(t.matriz),O.applyMatrix3(k));let l=O.length();if(l<1e-6)continue;O.divideScalar(l);let u=(s.x-d.x)*w,f=(s.y-d.y)*w,p=(s.z-d.z)*w,m=0,y=0;for(let e=0;e<C;e++){let t=S[e*3],n=S[e*3+1],r=S[e*3+2],a=t*O.x+n*O.y+r*O.z;if(a<=.08)continue;y+=a;let o=(t+O.x*.25)*w,s=(n+O.y*.25)*w,c=(r+O.z*.25)*w;for(let e=T;e<=i;e+=D){let t=u+o*e|0,n=f+s*e|0,r=p+c*e|0;if(t<0||n<0||r<0||t>=h||n>=g||r>=_)break;if(v[(r*g+n)*h+t]===1){let t=e/i;m+=a*(1-t*t);break}}}let b=y>0?m/y:0,x=Math.max(o,1-a*b);c.setXYZ(e,x,x,x)}c.needsUpdate=!0}}var Kc={raio:ss,raioAro:ls,largPneu:os.pneuDianteiro.largura,largAro:.047,xFlange:.034,raioFlange:.055,raioBarril:.045,meioCubo:.066,raioDisco:os.discoDianteiro/2,xDisco:.054,cubo:`aluminioFundido`,coroa:!1,passosCravo:58},qc={raio:cs,raioAro:us,largPneu:os.pneuTraseiro.largura,largAro:.055,xFlange:.038,raioFlange:.06,raioBarril:.048,meioCubo:.074,raioDisco:os.discoTraseiro/2,xDisco:-.06,cubo:`aluminioFundido`,coroa:!0,passosCravo:54},Jc=(e,t)=>Math.sign(e)*Math.abs(e)**(2/t);function Yc(e,t){let n=(e.raio-(t?tl-7e-4:.0012)-e.raioAro)/2,r=e.raioAro+n,i=e.largPneu/2,a=2.7;return{rc:r,meiaAltura:n,meiaLargura:i,e:a,ponto(e){return{r:r+Jc(Math.sin(e),a)*n,a:i*Jc(Math.cos(e),a)}},normal(e){let{r:t,a}=this.ponto(e),o=a/i,s=(t-r)/n,c=Math.sign(o)*Math.abs(o)**1.7000000000000002/i,l=Math.sign(s)*Math.abs(s)**1.7000000000000002/n,u=Math.hypot(c,l)||1;return{nr:l/u,na:c/u}}}}function Xc(e,t,n){let r=Math.max(0,(t.meiaAltura-.006)/t.meiaAltura),i=Math.asin(Math.min(1,r**(t.e/2))),a=Math.PI+i,o=-i,s=[[e.raioAro-.003,-(e.largAro/2-.004)]];for(let e=0;e<=n;e++){let r=e/n,i=.5-.5*Math.cos(r*Math.PI),c=a+(o-a)*(.15*r+.85*i),{r:l,a:u}=t.ponto(c);s.push([l,u])}return s.push([e.raioAro-.003,e.largAro/2-.004]),s}var Zc=.95;function Qc(e,t,n){let r=Math.max(0,(t.meiaAltura-.006)/t.meiaAltura),i=Math.asin(Math.min(1,r**(t.e/2))),a=Math.PI+i,o=-i,s=Math.PI/2+Zc,c=Math.PI/2-Zc,l=[];for(let e=0;e<=n;e++){let t=e/n,r=.5-.5*Math.cos(t*Math.PI);l.push(a+(o-a)*(.15*t+.85*r))}let u=e=>{let{r:n,a:r}=t.ponto(e);return[n,r]},d=[e.raioAro-.003,-(e.largAro/2-.004)],f=[e.raioAro-.003,e.largAro/2-.004],p=[d,...l.filter((e,t)=>e>s&&t%2==0).map(u),u(s)],m=[u(s)],h=Math.max(4,Math.round(n*.5));for(let e=1;e<h;e++)m.push(u(s+(c-s)*e/h));return m.push(u(c)),{flancoEsq:p,banda:m,flancoDir:[u(c),...l.filter((e,t)=>e<c&&t%2==0).map(u),f]}}function $c(e,t){let n=e.raioAro,r=e.largAro/2;return t?[[n-.02,-r+.006],[n-.006,-r-5e-4],[n+.008,-r],[n+.008,-r+.004],[n-.001,-r+.005],[n-.001,-.012],[n-.011,-.006],[n-.011,.006],[n-.001,.012],[n-.001,r-.005],[n+.008,r-.004],[n+.008,r],[n-.006,r+5e-4],[n-.02,r-.006],[n-.023,0],[n-.02,-r+.006]]:[[n-.021,-r+.004],[n+.007,-r],[n+.007,r],[n-.021,r-.004],[n-.023,0],[n-.021,-r+.004]]}function el(e){let t=e.xFlange,n=e.raioFlange,r=e.raioBarril,i=e.meioCubo;return[[.009,-i],[.02,-i],[.026,-i+.006],[r-.008,-t-.016],[n-.006,-t-.005],[n,-t-.002],[n,-t+.003],[r,-t+.009],[r-.002,0],[r,t-.009],[n,t-.003],[n,t+.002],[n-.006,t+.005],[r-.008,t+.016],[.026,i-.006],[.02,i],[.009,i]]}var tl=.0065;function nl(e,t,n){let r=(n,r)=>[[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]].map(([e,t])=>[e*n,r,t*n]),i=r(1,0),a=r(.93,n-.001),o=r(.85,n),s=[],c=(e,t,n,r)=>s.push(...e,...t,...n,...e,...n,...r);c(o[0],o[3],o[2],o[1]);for(let e=0;e<4;e++){let t=(e+1)%4;c(i[e],a[e],a[t],i[t]),c(a[e],o[e],o[t],a[t])}let l=new on;l.setAttribute(`position`,new L(s,3));let u=Ze(l,1e-7);l.dispose();let d=bt(u,Math.PI/5);return u.dispose(),d}var rl=[{g:Math.PI/2+.18,du:.25,lx:.028,lz:.016,yaw:.55},{g:Math.PI/2-.18,du:.25,lx:.028,lz:.016,yaw:-.55},{g:Math.PI/2+.75,du:.75,lx:.022,lz:.02,yaw:.2},{g:Math.PI/2-.75,du:.75,lx:.022,lz:.02,yaw:-.2},{g:Math.PI/2+1.05,du:.3,lx:.011,lz:.013,yaw:0},{g:Math.PI/2-1.05,du:.3,lx:.011,lz:.013,yaw:0}];function il(e,t){let n=Math.sin(e*127.1+t*311.7+17.13)*43758.5453;return n-Math.floor(n)}function al(e,t){let n=nl(1,1,tl),r=[],i=new W(1,0,0),a=new W,o=new W,s=new W,c=new C,l=new C,u=new C;for(let n=0;n<e.passosCravo;n++)for(let[d,f]of rl.entries()){let p=il(n,d),m=il(d+7,n+3),h=il(n+11,d*5+1),g=(n+f.du)/e.passosCravo*Math.PI*2,{r:_,a:v}=t.ponto(f.g),{nr:y,na:b}=t.normal(f.g),x=new W(0,Math.cos(g),Math.sin(g));o.copy(x).multiplyScalar(y).addScaledVector(i,b).normalize(),s.set(0,-Math.sin(g),Math.cos(g)),a.crossVectors(o,s).normalize();let S=x.clone().multiplyScalar(_).addScaledVector(i,v).addScaledVector(o,-8e-4);c.makeBasis(a,o,s).setPosition(S),l.makeRotationY(f.yaw+(h-.5)*.12),u.makeScale(f.lx*(1+(p-.5)*.16),.9+.1*h,f.lz*(1+(m-.5)*.16)),r.push(c.clone().multiply(l).multiply(u))}return{geometria:n,matrizes:r}}function ol(e){let t=[],n=e.raioAro-.02;for(let r=0;r<36;r++){let i=r%2==0?1:-1,a=r/36*Math.PI*2,o=a+(Math.floor(r/2)%2==0?1:-1)*(Math.PI/3);t.push({cubo:new W(i*e.xFlange,Math.cos(a)*(e.raioFlange-.004),Math.sin(a)*(e.raioFlange-.004)),aro:new W(i*.005,Math.cos(o)*n,Math.sin(o)*n)})}return t}function sl(e){let t=new mt(.0019,.0019,e,5,1,!0);t.translate(0,e/2,0);let n=new mt(.0031,.0031,.014,5,1,!0);n.translate(0,e-.006,0);let r=new mt(.0034,.0034,.004,5,1,!0);return r.translate(0,.001,0),Fo([t,n,r])}function cl(e,t){let n=t.alta?72:36,r=new Ve;for(let t=0;t<=n;t++){let i=t/n*Math.PI*2;t===0?r.moveTo(Math.cos(i)*e,Math.sin(i)*e):r.lineTo(Math.cos(i)*e,Math.sin(i)*e)}let i=new Fe;i.absarc(0,0,e-.031,0,Math.PI*2,!0),r.holes.push(i);let a=Bo(r,.0045,{curvas:t.alta?48:16}),o=a.attributes.position,s=new Float32Array(o.count*2);for(let t=0;t<o.count;t++)s[t*2]=o.getX(t)/(e*2)+.5,s[t*2+1]=o.getY(t)/(e*2)+.5;return a.setAttribute(`uv`,new L(s,2)),a.rotateY(-Math.PI/2),a}function ll(e,t){let n=new Ve;n.absarc(0,0,e-.026,0,Math.PI*2,!1);let r=new Fe;r.absarc(0,0,.022,0,Math.PI*2,!0),n.holes.push(r);let i=.05,a=e-.034;for(let e=0;e<5;e++){let t=e/5*Math.PI*2+Math.PI/5,r=.42,o=zo([[Math.cos(t-r*.55)*i,Math.sin(t-r*.55)*i],[Math.cos(t-r)*a,Math.sin(t-r)*a],[Math.cos(t+r)*a,Math.sin(t+r)*a],[Math.cos(t+r*.55)*i,Math.sin(t+r*.55)*i]],.008);n.holes.push(o)}let o=Bo(n,.005,{curvas:t.alta?12:4});return o.rotateY(-Math.PI/2),o}function ul(e){let t=ws.raio,n=t+.0045,r=t-.0055,i=new Ve,a=Math.PI*2/38,o=!0;for(let e=0;e<38;e++){let t=e*a,s=[[r,t+.08*a],[n,t+.36*a],[n,t+.64*a],[r,t+.92*a]];for(let[e,t]of s)o?(i.moveTo(Math.cos(t)*e,Math.sin(t)*e),o=!1):i.lineTo(Math.cos(t)*e,Math.sin(t)*e)}let s=new Fe;s.absarc(0,0,.034,0,Math.PI*2,!0),i.holes.push(s);for(let e=0;e<6;e++){let n=e/6*Math.PI*2,r=.043,a=t-.017,o=[[Math.cos(n-.2)*r,Math.sin(n-.2)*r],[Math.cos(n-.36)*a,Math.sin(n-.36)*a],[Math.cos(n+.36)*a,Math.sin(n+.36)*a],[Math.cos(n+.2)*r,Math.sin(n+.2)*r]];i.holes.push(zo(o,.006))}let c=Bo(i,.0045,{curvas:e.alta?12:4});return c.rotateY(-Math.PI/2),c}function dl(e,t,n){let r=Yc(n,t.alta);if(t.alta){let i=Qc(n,r,t.perfilPneu);e.add(`borracha`,Io(i.banda,t.segRoda)),e.add(`borrachaFlanco`,Io(i.flancoEsq,t.segRoda));let a=Io(i.flancoDir,t.segRoda),o=a.attributes.uv;for(let e=0;e<o.count;e++)o.setY(e,1-o.getY(e));e.add(`borrachaFlanco`,a);let s=al(n,r);e.addInstancias(`borrachaCravo`,s.geometria,s.matrizes,`cravos`)}else e.add(`borracha`,Io(Xc(n,r,t.perfilPneu),t.segRoda));if(t.alta){e.add(`aluminioEscovado`,Io($c(n,!0),t.segRoda)),e.add(n.cubo,Io(el(n),Math.round(t.segRoda/2)));for(let r of[-1,1]){let i=new mt(.0125,.0125,.012,t.segCil);i.rotateZ(Math.PI/2),e.add(`cromado`,i,K([r*(n.meioCubo+.004),0,0]))}let r=new mt(.004,.004,.025,8);e.add(`cromado`,r,K([0,n.raioAro-.031,0])),e.add(`metalEscuro`,new mt(.0045,.0045,.008,8),K([0,n.raioAro-.046,0]));let i=ol(n),a=i[0].cubo.distanceTo(i[0].aro),o=new U,s=new W(1,1,1),c=new W(0,1,0),l=i.map(e=>(o.setFromUnitVectors(c,e.aro.clone().sub(e.cubo).normalize()),new C().compose(e.cubo,o,s)));e.addInstancias(`raios`,sl(a),l,`raios`);let u=new $t(n.raioAro-.012,48);u.rotateY(Math.PI/2),e.add(`raiosAlfa`,u),e.add(`disco`,cl(n.raioDisco,t),K([n.xDisco,0,0])),e.add(`metalEscuro`,ll(n.raioDisco,t),K([n.xDisco-Math.sign(n.xDisco)*.002,0,0])),n.coroa&&e.add(`metalEscuro`,ul(t),K([.07,0,0]))}else{let r=Io($c(n,!1),t.segRoda),i=Io(el(n).filter((e,t)=>t%2==0),8);for(let e of[r,i]){let t=e.attributes.uv;for(let e=0;e<t.count;e++)t.setXY(e,.5,.5)}e.add(`raiosAlfa`,r),e.add(`raiosAlfa`,i);let a=new $t(n.raioAro-.012,t.segRoda);a.rotateY(Math.PI/2),e.add(`raiosAlfa`,a);let o=new g(n.raioDisco-.031,n.raioDisco,t.segRoda,1),s=o.attributes.uv;for(let e=0;e<s.count;e++)s.setXY(e,.5,.5);o.rotateY(Math.PI/2),e.add(`disco`,o,K([n.xDisco,0,0]))}}function fl(e){let t=Bc[e],n=new Vc(e),r=new Vc(e),i=new Vc(e),a=new Vc(e);wc(n,t),Lc(r,n,t),dl(i,t,Kc),dl(a,t,qc);let o=js(),s=n.fechar(),c=r.fechar(),l=i.fechar(),u=a.fechar(),d=t.alta?Ms(o.passo):void 0,f=t.alta?void 0:Ps(o,48);pl(e,{corpo:s,direcao:c,rodaDianteira:l,rodaTraseira:u},o,d,f);let p=0,m=new Set;for(let e of[s,c,l,u]){p+=Hc(e);for(let t of e.estaticas.keys())m.add(t);for(let t of e.instancias)m.add(t.chave)}return d&&(p+=Yo(d)*o.elos,m.add(`corrente`)),f&&(p+=Yo(f),m.add(`correnteFita`)),{qualidade:e,corpo:s,direcao:c,rodaDianteira:l,rodaTraseira:u,caminho:o,elo:d,fita:f,triangulos:p,chaves:m}}function pl(e,t,n,r,i){let a=e===`alta`?{voxel:.0075,raios:14}:{voxel:.012,raios:10},o=(e,t)=>[...[...e.estaticas.values()].map(e=>({geo:e,matriz:t})),...e.instancias.map(e=>({geo:e.geometria,matriz:t,instancias:e.matrizes}))],s=new C().makeTranslation(0,fs.y,fs.z),c=new C().makeTranslation(0,ps.y,ps.z),l=[];r&&Ns(n,0,l);let u=[...o(t.corpo),...o(t.direcao),...o(t.rodaDianteira,s),...o(t.rodaTraseira,c),...r?[{geo:r,instancias:l}]:[],...i?[{geo:i}]:[]],d=new Set([`raiosAlfa`,`disco`]),f=(e,t)=>[...e.estaticas.entries()].filter(([e])=>!d.has(e)).map(([,e])=>({geo:e,matriz:t}));Gc([...f(t.corpo),...f(t.direcao)],u,a),Gc(f(t.rodaDianteira),o(t.rodaDianteira),{...a,alcance:.07,forca:.7}),Gc(f(t.rodaTraseira),o(t.rodaTraseira),{...a,alcance:.07,forca:.7});for(let e of Object.values(t)){for(let t of e.instancias)Wc(t.geometria);for(let t of e.estaticas.values())Wc(t)}hl(t.corpo),r&&Wc(r),i&&Wc(i)}var ml=new Set([`aluminioFundido`,`metalEscuro`,`quadro`,`aluminio`,`plastico`]);function hl(e){for(let[t,n]of e.estaticas){if(!ml.has(t))continue;let e=n.attributes.position,r=n.attributes.color;if(r){for(let t=0;t<e.count;t++){let n=e.getX(t),i=e.getY(t),a=e.getZ(t);if(i<.55||i>.9||a<-.25||a>.4||Math.abs(n)>.12)continue;let o=Math.max(.125,r.getX(t)**2);r.setXYZ(t,o,o,o)}r.needsUpdate=!0}}}function gl(e){for(let t of[e.corpo,e.direcao,e.rodaDianteira,e.rodaTraseira]){for(let e of t.estaticas.values())e.dispose();for(let e of t.instancias)e.geometria.dispose()}e.elo?.dispose(),e.fita?.dispose()}var _l=new Map;function vl(e){let t=_l.get(e);return t||(t={geo:fl(e),usos:0},_l.set(e,t)),t.usos++,t.geo}function yl(e){let t=_l.get(e);!t||t.usos<=0||(t.usos--,t.usos===0&&gl(t.geo))}var bl=new Set([`pintura`,`pinturaPainel`,`plastico`,`plasticoTexturizado`,`quadro`,`metalEscuro`,`aluminio`,`aluminioFundido`,`escapeFosco`,`borracha`,`borrachaFlanco`,`borrachaCravo`,`raios`,`raiosAlfa`,`corrente`,`correnteFita`]),xl=new Set([`borracha`,`borrachaFlanco`,`borrachaCravo`]),Sl={farol:8,farolMedia:1.6,lanterna:1.4,freio:5.5,painel:1.1,pisca:3.2};function Cl(e,t,n){let r=e===`alta`,i=ks(t),a=[],o=e=>(a.push(e),$a(e)),s=new Map,c,u=()=>{if(!r)return{};let e=o(`cascaLaranja`);return e.repeat.set(44,44),{clearcoatNormalMap:e,clearcoatNormalScale:new Zt(.014,.014)}},d=new R({name:`pintura`,color:new w(i.hex),metalness:i.metalica?.55:.02,roughness:i.metalica?.32:.3,clearcoat:1,clearcoatRoughness:.035,...u()});s.set(`pintura`,d);let f;n.has(`pinturaPainel`)&&(f=new R({name:`pinturaPainel`,color:new w(i.painel),metalness:i.painelMetalico?.5:.02,roughness:i.painelMetalico?.34:.3,clearcoat:1,clearcoatRoughness:.045,...u()}),s.set(`pinturaPainel`,f));let p={plastico:()=>{if(!r)return new z({color:`#1b1c1d`,roughness:.62,metalness:0});let e=o(`granulado`);return e.repeat.set(26,26),new z({color:`#1b1c1d`,roughness:.6,metalness:0,normalMap:e,normalScale:new Zt(.16,.16)})},quadro:()=>new R({color:`#0e0f10`,roughness:.45,metalness:.25,clearcoat:.3,clearcoatRoughness:.3}),plasticoTexturizado:()=>{if(!r)return new z({color:`#141414`,roughness:.62,metalness:0});let e=o(`granulado`);return e.repeat.set(40,40),new z({color:`#141414`,roughness:.6,metalness:0,normalMap:e,normalScale:new Zt(.25,.25)})},escapeFosco:()=>new z({color:`#161616`,roughness:.55,metalness:.4}),raios:()=>new z({color:`#b4b7bb`,roughness:.3,metalness:1}),refletorFacetado:()=>new z({color:`#f2f3f5`,roughness:.06,metalness:1,flatShading:!0}),metalEscuro:()=>new z({color:`#2b2d30`,roughness:.44,metalness:.7}),aluminio:()=>r?new z({color:`#c4c7cb`,roughness:.3,metalness:1}):new z({color:`#c4c7cb`,roughness:.42,metalness:.6}),aluminioEscovado:()=>new R({color:`#aeb2b7`,roughness:.34,metalness:1,anisotropy:.6,anisotropyRotation:0}),aluminioFundido:()=>{let e=o(`fundido`);if(e.repeat.set(12,12),!r)return new z({color:`#9ea2a6`,roughness:.55,metalness:.7,roughnessMap:e});let t=o(`fundidoNormal`);return t.repeat.set(18,18),new z({color:`#9ea2a6`,roughness:.55,metalness:.85,roughnessMap:e,normalMap:t,normalScale:new Zt(.35,.35)})},cromado:()=>new z({color:`#f2f3f5`,roughness:.05,metalness:1}),espelho:()=>new z({color:`#dfe6ee`,roughness:0,metalness:1,envMapIntensity:1.2}),viseira:()=>new z({color:`#141516`,roughness:.5,metalness:0,side:2}),refletor:()=>new R({color:`#8c0d0a`,roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.05}),borracha:()=>{let e=o(`cravos`);return e.repeat.set(56,1),new z({color:`#1a1a1a`,roughness:.82,metalness:0,normalMap:e,normalScale:r?new Zt(.5,.5):new Zt(1,1)})},borrachaFlanco:()=>{let e=o(`flanco`),t=(e.image?.width??0)>1;return new z({color:`#252525`,roughness:.9,metalness:0,...t?{normalMap:e,normalScale:new Zt(.3,.3)}:{}})},borrachaCravo:()=>new z({color:`#202020`,roughness:.75,metalness:0}),banco:()=>new R({color:`#1a1b1d`,roughness:.74,metalness:0,sheen:.25,sheenRoughness:.6,sheenColor:new w(`#3c3c3c`),...r?{normalMap:o(`granulado`),normalScale:new Zt(.22,.22)}:{}}),disco:()=>r?new R({color:`#b6b9bd`,roughness:1,metalness:1,roughnessMap:o(`rugosidadeDisco`),anisotropy:.8,anisotropyRotation:Math.PI/2,alphaMap:o(`furacaoDisco`),alphaTest:.5,side:2}):new z({color:`#babdc1`,roughness:.28,metalness:1,alphaMap:o(`furacaoDisco`),alphaTest:.5,side:2}),raiosAlfa:()=>new z({color:`#c9ccd0`,roughness:.4,metalness:.55,alphaMap:o(`raios`),alphaTest:.5,side:2}),lenteFarol:()=>new R({color:`#dfe4ea`,roughness:.02,metalness:0,transparent:!0,opacity:.09,ior:1.49,clearcoat:1,clearcoatRoughness:.02,depthWrite:!1}),ledFarol:()=>new z({color:`#dfe5ec`,roughness:.2,metalness:.3,emissive:`#eef4ff`,emissiveIntensity:0}),lanterna:()=>new R({color:`#7a0808`,roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.04,emissive:`#ff1208`,emissiveIntensity:0,flatShading:r}),pisca:()=>new R({color:`#d08a2a`,roughness:.25,metalness:0,clearcoat:1,emissive:`#ff8c00`,emissiveIntensity:0}),placa:()=>new z({color:`#d8d8d3`,roughness:.6,metalness:0}),vao:()=>new z({color:`#040404`,roughness:1,metalness:0,envMapIntensity:.1}),painel:()=>new z({color:`#07090b`,roughness:.12,metalness:.2,emissive:`#d4eaff`,emissiveMap:o(`painel`),emissiveIntensity:0}),grafismoEscuro:()=>new z({color:i.grafismo.escuro,roughness:.38,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),grafismoClaro:()=>new R({color:i.grafismo.acento,roughness:.3,metalness:.35,clearcoat:1,clearcoatRoughness:.05,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),grafismoPrata:()=>new R({color:i.grafismo.letreiro,map:o(`letreiros`),transparent:!0,alphaTest:.05,depthWrite:!1,roughness:.32,metalness:.45,clearcoat:1,clearcoatRoughness:.05,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),adesivo:()=>new z({color:l(i.painel),transparent:!0,depthWrite:!1,roughness:.82,metalness:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),corrente:()=>new z({color:`#3a3c40`,roughness:.3,metalness:.85}),correnteFita:()=>(c=o(`corrente`).clone(),c.needsUpdate=!0,new z({map:c,roughness:.5,metalness:.7}))};for(let e of n){if(s.has(e))continue;let t=p[e];if(!t)continue;let n=t();n.name=e,s.set(e,n)}for(let e of s.values())e.vertexColors=!0;let m=Is();for(let[e,t]of s)Gs(t,m,{movel:!0,achatar:xl.has(e),poeira:bl.has(e),ladoPisca:e===`pisca`});let h=Ks(m);return{porChave:s,pintura:d,painel:f,correnteMapa:c,uniformes:m,profundidadeMovel:h,aplicarCor:e=>{let t=ks(e);d.color.set(t.hex),d.metalness=t.metalica?.55:.02,d.roughness=t.metalica?.32:.3,f&&(f.color.set(t.painel),f.metalness=t.painelMetalico?.5:.02,f.roughness=t.painelMetalico?.34:.3);let n=[[`grafismoClaro`,t.grafismo.acento],[`grafismoEscuro`,t.grafismo.escuro],[`grafismoPrata`,t.grafismo.letreiro],[`adesivo`,l(t.painel)]];for(let[e,t]of n)s.get(e)?.color.set(t)},dispose(){for(let e of s.values())e.dispose();h.dispose(),s.clear(),c?.dispose();for(let e of a)eo(e);a.length=0}}}var wl=.9,Tl=.65,El={entra:28,sai:22},Dl={x:0,y:0,z:ps.z-.04},Ol=.45;function kl(e){return e.pontoPoeira instanceof un}function Al(e,t,n,r,i,a){for(let[o,s]of e.estaticas){let e=t.porChave.get(o);if(!e)continue;let c=new ge(s,e);c.name=o,c.castShadow=o!==`lenteFarol`,c.receiveShadow=r,a&&(c.customDepthMaterial=t.profundidadeMovel),n.add(c),i.push(c)}for(let a of e.instancias){let e=t.porChave.get(a.chave);if(!e)continue;let o=new Vt(a.geometria,e,a.matrizes.length);a.matrizes.forEach((e,t)=>o.setMatrixAt(t,e)),o.instanceMatrix.needsUpdate=!0,o.computeBoundingSphere(),o.name=a.nome,o.castShadow=!0,o.receiveShadow=r,n.add(o),i.push(o)}}function jl(e,t,n,r){let i=new un;return i.name=e,i.position.set(t,n,r),i}var Ml=null;function Nl(){if(!Ml){let e=new Uint8Array(4096);for(let t=0;t<32;t++)for(let n=0;n<32;n++){let r=Math.min(1,Math.hypot((n+.5)/32-.5,(t+.5)/32-.5)*2);e[(t*32+n)*4+3]=Math.round((1-r)**1.6*255)}let t=new _e(e,32,32,Dt);t.magFilter=ct,t.minFilter=ct,t.needsUpdate=!0,Ml={tex:t,usos:0}}return Ml.usos++,Ml.tex}function Pl(){Ml&&(Ml.usos--,Ml.usos<=0&&(Ml.tex.dispose(),Ml=null))}function Fl(e={}){let t=Ca(e.qualidade),n=vl(t),r=o(e.cor),i=Cl(t,r.chave===`livre`?r.base:r.chave,n.chaves),a=i.uniformes,s=t===`alta`,c=[],l=to(e.identificacao),u=i.porChave.get(`adesivo`),d=u?ho(l):null;u&&d&&(u.map=d.textura,u.needsUpdate=!0);let f=i.porChave.get(`placa`),p=f?xo(l):null;f&&p&&(f.map=p.textura,f.needsUpdate=!0);let m=i.porChave.get(`raiosAlfa`);s&&m&&(m.color.set(`#6f7276`),m.roughness=.35,m.metalness=.8,m.alphaToCoverage=!0);let h=new He;h.name=`motoBros`,h.userData.qualidade=t,h.userData.triangulos=n.triangulos;let g=new He;g.name=`apoio`,h.add(g);let _=new He;_.name=`rolagem`,g.add(_);let v=new He;v.name=`chassi`,_.add(v);let y=new He;y.name=`corpo`,v.add(y),Al(n.corpo,i,y,s,c,!0);let b=new He;b.name=`balanca`,v.add(b);let x=new He;x.name=`rodaTraseira`,x.position.set(0,ps.y,ps.z);let S=new He;S.name=`giroTraseira`,x.add(S),b.add(x),Al(n.rodaTraseira,i,S,s,c,!1);let T=new W(0,xs.y,xs.z),E=new He;E.name=`direcaoBase`,E.position.copy(T),E.rotation.x=-ms;let D=new He;D.name=`direcaoGiro`;let O=new He;O.name=`direcaoConteudo`,O.rotation.x=ms,O.position.copy(T.clone().applyAxisAngle(new W(1,0,0),ms).negate()),E.add(D),D.add(O),v.add(E),Al(n.direcao,i,O,s,c,!0);let k=new He;k.name=`garfoInferior`,O.add(k);let A=new He;A.name=`rodaDianteira`,A.position.set(0,fs.y,fs.z);let j=new He;j.name=`giroDianteira`,A.add(j),k.add(A),Al(n.rodaDianteira,i,j,s,c,!1);let M=[],N=[];for(let e of[j,S]){if(!s)continue;let t=e.getObjectByName(`raiosAlfa`);t&&(t.visible=!1,t.castShadow=!1,M.push(t));for(let t of[`raios`,`cravos`]){let n=e.getObjectByName(t);n&&N.push(n)}}let P=null,F=[];if(n.elo){let e=i.porChave.get(`corrente`);P=new Vt(n.elo,e,n.caminho.elos),P.name=`corrente`,Ns(n.caminho,0,F),F.forEach((e,t)=>P.setMatrixAt(t,e)),P.instanceMatrix.needsUpdate=!0,P.computeBoundingSphere(),P.castShadow=!0,b.add(P),c.push(P)}else if(n.fita){let e=new ge(n.fita,i.porChave.get(`correnteFita`));e.name=`corrente`,e.castShadow=!0,b.add(e),c.push(e)}let I=Ds,ee={assento:jl(`encaixeAssento`,I.assento.x,I.assento.y,I.assento.z),guidaoEsquerdo:jl(`encaixeGuidaoEsquerdo`,I.manopla.x,I.manopla.y,I.manopla.z),guidaoDireito:jl(`encaixeGuidaoDireito`,-I.manopla.x,I.manopla.y,I.manopla.z),pedaleiraEsquerda:jl(`encaixePedaleiraEsquerda`,I.pedaleira.x,I.pedaleira.y,I.pedaleira.z),pedaleiraDireita:jl(`encaixePedaleiraDireita`,-I.pedaleira.x,I.pedaleira.y,I.pedaleira.z)};v.add(ee.assento,ee.pedaleiraEsquerda,ee.pedaleiraDireita),O.add(ee.guidaoEsquerdo,ee.guidaoDireito);let te=jl(`pontoPoeira`,Dl.x,Dl.y,Dl.z);te.userData={larguraPneuM:os.pneuTraseiro.largura,raioRodaM:cs},_.add(te);let ne=null;if(s){let e=e=>new Ie(.11,.24).rotateX(-Math.PI/2).translate(0,.0015,e),t=Ht([e(ps.z),e(fs.z)]),n=new yt({color:`#000000`,map:Nl(),transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4});n.name=`sombraPneus`,ne=new ge(t,n),ne.name=`sombraPneus`,ne.castShadow=!1,ne.receiveShadow=!1,ne.renderOrder=-1,h.add(ne)}let re=new C().set(NaN,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),ie=()=>{re.equals(h.matrixWorld)||(re.copy(h.matrixWorld),a.uRaizInversa.value.copy(h.matrixWorld).invert())};for(let e of c)e.onBeforeRender=ie;let L=`normal`,ae=0,oe=0,se=0,ce=!1,le=!1,ue=Eo({entreEixosM:os.entreEixos,casterRad:ms,inclinacaoDescansoRad:xc.inclinacaoRad});h.userData.animacao=ue.estado;let de=new yt({colorWrite:!1});de.name=`profundidadeSemSinal`;let R=new Map(c.map(e=>[e,e.castShadow])),fe=[];function pe(e){if(e&&fe.length===0)for(let e of c){if(!(e instanceof ge)||!e.parent||!e.visible||z.get(e.material)?.transparente)continue;let t;if(e instanceof Vt){let n=new Vt(e.geometry,de,e.count);n.instanceMatrix=e.instanceMatrix,n.boundingSphere=e.boundingSphere,t=n}else t=new ge(e.geometry,de);t.name=`profundidade`,t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.scale.copy(e.scale),t.renderOrder=0,t.castShadow=!1,t.receiveShadow=!1,e.parent.add(t),fe.push(t)}else if(!e&&fe.length){for(let e of fe)e.removeFromParent();fe=[]}for(let t of c)t.renderOrder=+!!e,t.castShadow=e?!1:R.get(t)??!0;ne&&(ne.visible=!e)}let me=[...i.porChave.values()].filter(e=>`color`in e),z=new Map;for(let e of me)z.set(e,{cor:e.color.clone(),emissivo:`emissive`in e?e.emissive.clone():void 0,opacidade:e.opacity,transparente:e.transparent,gravaProfundidade:e.depthWrite});let he=e=>i.porChave.get(e);function B(){let e=ue.estado,t=he(`ledFarol`);t&&(t.emissiveIntensity=(s?Sl.farol:Sl.farolMedia)*e.farol);let n=he(`lanterna`);n&&(n.emissiveIntensity=Sl.lanterna*e.farol+Sl.freio*e.freio);let r=he(`painel`);r&&(r.emissiveIntensity=Sl.painel*Math.min(1,e.farol*1.6));let i=he(`pisca`);i&&(i.emissiveIntensity=e.piscaAceso?Sl.pisca:0,a.uPiscaEsq.value=+(e.pisca===`alerta`||e.pisca===`esquerdo`),a.uPiscaDir.value=+(e.pisca===`alerta`||e.pisca===`direito`))}function _e(){let e=L===`semSinal`,t=new w;for(let n of me){let r=z.get(n),i=r.cor;if(e){let e=i.r*.2126+i.g*.7152+i.b*.0722;t.setRGB(e,e,e),n.color.copy(i).lerp(t,.85).lerp(new w(.55,.55,.55),.15),n.transparent=!0,n.opacity=r.opacidade*.55,n.depthWrite=!1}else n.color.copy(i),n.transparent=r.transparente,n.opacity=r.opacidade,n.depthWrite=r.gravaProfundidade;n.needsUpdate=!0}pe(e),B()}_e();let ve=os.entreEixos,ye=Tc(),be=new W(0,Math.cos(ms),-Math.sin(ms)),xe=new W(0,Ss.y,Ss.z),Se=new W(...xc.pivo),Ce=new U().setFromUnitVectors(new W(...xc.recolhido),new W(...xc.apoiado)),we=new U,Te=new U,Ee=new C,De=new C,Oe=new W(1,1,1),ke=new W,Ae=0;function je(){let e=ue.estado,t=e.compressaoDianteira,n=e.compressaoTraseira,r=-(t+n)/2+e.vibracao,i=(t-n)/ve;v.position.y=r,v.rotation.x=i;let o=Math.cos(i),s=Math.sin(i),c=fs.y,l=fs.z,u=be.y*o-be.z*s,d=(ss-r-c*o+l*s)/u;d=Math.min(.09,Math.max(-.03,d)),k.position.copy(be).multiplyScalar(d),a.uMovel.value[Fs.garfoInferior].makeTranslation(k.position.x,k.position.y,k.position.z);let f=Ec.fim-Ec.inicio,p=Math.max(.3,(f-d)/f);Ee.makeTranslation(0,Ec.fim,0).multiply(De.makeScale(1,p,1)).multiply(new C().makeTranslation(0,-Ec.fim,0)),a.uMovel.value[Fs.sanfona].copy(ye).multiply(Ee).multiply(De.copy(ye).invert());let m=ps.y-xe.y,h=ps.z-xe.z,_=e=>{let t=xe.y+m*Math.cos(e)-h*Math.sin(e),n=xe.z+m*Math.sin(e)+h*Math.cos(e);return r+t*o-n*s-cs};for(let e=0;e<3;e++){let e=_(Ae),t=(_(Ae+1e-4)-e)/1e-4;if(Math.abs(t)<1e-9)break;Ae-=e/t}Ae=Math.min(.2,Math.max(-.2,Number.isFinite(Ae)?Ae:0)),b.rotation.x=Ae,b.position.copy(xe).sub(xe.clone().applyAxisAngle(new W(1,0,0),Ae)),b.updateMatrix(),a.uMovel.value[Fs.balanca].copy(b.matrix),we.copy(Te).slerp(Ce,e.descanso),Ee.compose(ke,we,Oe),a.uMovel.value[Fs.descanso].makeTranslation(Se.x,Se.y,Se.z).multiply(Ee).multiply(De.makeTranslation(-Se.x,-Se.y,-Se.z)),g.rotation.z=e.inclinacaoApoioRad}return je(),{raiz:h,comprimentoM:os.comprimento,encaixes:ee,pontoPoeira:te,animar(e){let t=Math.min(Math.max(Number.isFinite(e.dt)?e.dt:0,0),.25),r=Number.isFinite(e.velocidadeMs)?e.velocidadeMs:0;if(r!==0&&t>0){let e=Math.PI*2;ae=(ae+r/ss*t)%e,oe=(oe+r/cs*t)%e,j.rotation.x=ae,S.rotation.x=oe}let a=Number.isFinite(e.inclinacaoRad)?e.inclinacaoRad:0,o=Number.isFinite(e.estercoRad)?e.estercoRad:0;if(_.rotation.z=Math.min(wl,Math.max(-.9,a)),D.rotation.y=-Math.min(Tl,Math.max(-.65,o)),r!==0&&t>0){if(se=(se+r/cs*ws.raio*t)%n.caminho.comprimento,P){Ns(n.caminho,se,F);for(let e=0;e<F.length;e++)P.setMatrixAt(e,F[e]);P.instanceMatrix.needsUpdate=!0}i.correnteMapa&&(i.correnteMapa.offset.x=-(se/(n.caminho.passo*2))%1)}ue.passo({velocidadeMs:r,inclinacaoRad:a,estercoRad:o,dt:t,ligado:e.ligado===!0},L),je(),B()},definirCor(e){if(typeof e!=`string`)return;let t=o(e);r=t,i.aplicarCor(t.chave===`livre`?t.base:t.chave);for(let e of me)z.get(e)?.cor.copy(e.color);_e()},pintura(){return r.chave},definirSujeira(e){a.uPoeira.value=Number.isFinite(e)?Math.min(1,Math.max(0,e)):0},definirDistanciaCamera(e){if(!s||!Number.isFinite(e))return;let t=le?e>El.sai:e>El.entra;if(t!==le){le=t;for(let e of M)e.visible=le;for(let e of N)e.visible=!le}},estadoAnimacao(){return ue.estado},animando(){return ue.animando()},definirIdentificacao(e){ce||(l=to(e),d?.atualizar(l),p?.atualizar(l))},identificacao(){return{...l}},definirEstado(e){e!==L&&(L=e,_e())},dispose(){if(!ce){ce=!0,pe(!1),de.dispose();for(let e of c)e instanceof Vt&&e.dispose();ne&&(ne.geometry.dispose(),ne.material.dispose(),Pl()),h.removeFromParent(),h.clear(),d?.dispose(),p?.dispose(),i.dispose(),yl(t)}}}}function Il(e){let t=new Map,n=new Map,r=e.clone();return Ll(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Ll(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Ll(e.children[r],t.children[r],n)}var Rl=class extends an{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Gl(e)}),this.register(function(e){return new Kl(e)}),this.register(function(e){return new ql(e)}),this.register(function(e){return new nu(e)}),this.register(function(e){return new ru(e)}),this.register(function(e){return new iu(e)}),this.register(function(e){return new Yl(e)}),this.register(function(e){return new Xl(e)}),this.register(function(e){return new Zl(e)}),this.register(function(e){return new Ql(e)}),this.register(function(e){return new Wl(e)}),this.register(function(e){return new $l(e)}),this.register(function(e){return new Jl(e)}),this.register(function(e){return new tu(e)}),this.register(function(e){return new eu(e)}),this.register(function(e){return new Hl(e)}),this.register(function(e){return new au(e,Vl.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new au(e,Vl.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new ou(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=ke.extractUrlBase(e);a=ke.resolveURL(t,this.path)}else a=ke.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new j(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===su){try{a[Vl.KHR_BINARY_GLTF]=new uu(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Vl.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Iu(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Vl.KHR_MATERIALS_UNLIT:a[t]=new Ul;break;case Vl.KHR_DRACO_MESH_COMPRESSION:a[t]=new du(i,this.dracoLoader);break;case Vl.KHR_TEXTURE_TRANSFORM:a[t]=new fu;break;case Vl.KHR_MESH_QUANTIZATION:a[t]=new pu;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function zl(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Bl(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Vl={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Hl=class{constructor(e){this.parser=e,this.name=Vl.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new w(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],sn);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new we(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new N(s),o.distance=c;break;case`spot`:o=new Ot(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Ou(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Ul=class{constructor(){this.name=Vl.KHR_MATERIALS_UNLIT}getMaterialType(){return yt}extendParams(e,t,n){let r=[];e.color=new w(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],sn),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,M))}return Promise.all(r)}},Wl=class{constructor(e){this.parser=e,this.name=Vl.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Bl(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Gl=class{constructor(e){this.parser=e,this.name=Vl.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bl(this.parser,e,this.name)===null?null:R}extendMaterialParams(e,t){let n=Bl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Zt(e,e)}return Promise.all(r)}},Kl=class{constructor(e){this.parser=e,this.name=Vl.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Bl(this.parser,e,this.name)===null?null:R}extendMaterialParams(e,t){let n=Bl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},ql=class{constructor(e){this.parser=e,this.name=Vl.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bl(this.parser,e,this.name)===null?null:R}extendMaterialParams(e,t){let n=Bl(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Jl=class{constructor(e){this.parser=e,this.name=Vl.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bl(this.parser,e,this.name)===null?null:R}extendMaterialParams(e,t){let n=Bl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Yl=class{constructor(e){this.parser=e,this.name=Vl.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bl(this.parser,e,this.name)===null?null:R}extendMaterialParams(e,t){let n=Bl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new w(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],sn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,M)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Xl=class{constructor(e){this.parser=e,this.name=Vl.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bl(this.parser,e,this.name)===null?null:R}extendMaterialParams(e,t){let n=Bl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Zl=class{constructor(e){this.parser=e,this.name=Vl.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bl(this.parser,e,this.name)===null?null:R}extendMaterialParams(e,t){let n=Bl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new w().setRGB(i[0],i[1],i[2],sn),Promise.all(r)}},Ql=class{constructor(e){this.parser=e,this.name=Vl.KHR_MATERIALS_IOR}getMaterialType(e){return Bl(this.parser,e,this.name)===null?null:R}extendMaterialParams(e,t){let n=Bl(this.parser,e,this.name);return n===null?Promise.resolve():(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3),Promise.resolve())}},$l=class{constructor(e){this.parser=e,this.name=Vl.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bl(this.parser,e,this.name)===null?null:R}extendMaterialParams(e,t){let n=Bl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new w().setRGB(i[0],i[1],i[2],sn),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,M)),Promise.all(r)}},eu=class{constructor(e){this.parser=e,this.name=Vl.EXT_MATERIALS_BUMP}getMaterialType(e){return Bl(this.parser,e,this.name)===null?null:R}extendMaterialParams(e,t){let n=Bl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},tu=class{constructor(e){this.parser=e,this.name=Vl.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bl(this.parser,e,this.name)===null?null:R}extendMaterialParams(e,t){let n=Bl(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},nu=class{constructor(e){this.parser=e,this.name=Vl.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},ru=class{constructor(e){this.parser=e,this.name=Vl.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},iu=class{constructor(e){this.parser=e,this.name=Vl.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},au=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},ou=class{constructor(e){this.name=Vl.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==_u.TRIANGLES&&e.mode!==_u.TRIANGLE_STRIP&&e.mode!==_u.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new C,n=new W,a=new U,s=new W(1,1,1),c=new Vt(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Kt(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new on,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Kt(t.array,t.itemSize,t.normalized))}un.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},su=`glTF`,cu=12,lu={JSON:1313821514,BIN:5130562},uu=class{constructor(e){this.name=Vl.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,cu),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==su)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-cu,i=new DataView(e,cu),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===lu.JSON){let r=new Uint8Array(e,cu+a,t);this.content=n.decode(r)}else if(r===lu.BIN){let n=cu+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},du=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Vl.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Su[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Su[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=vu[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,sn,n)})})}},fu=class{constructor(){this.name=Vl.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},pu=class{constructor(){this.name=Vl.KHR_MESH_QUANTIZATION}},mu=class extends Wt{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},hu=new U,gu=class extends mu{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return hu.fromArray(i).normalize().toArray(i),i}},_u={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vu={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yu={9728:A,9729:ct,9984:le,9985:Qt,9986:te,9987:Ge},bu={33071:Ae,33648:be,10497:Te},xu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Su={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Cu={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},wu={CUBICSPLINE:void 0,LINEAR:St,STEP:$e},Tu={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Eu(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new z({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Du(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Ou(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function ku(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Au(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function ju(e){let t,n=e.extensions&&e.extensions[Vl.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Mu(n.attributes):e.indices+`:`+Mu(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Mu(e.targets[n]);return t}function Mu(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Nu(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Pu(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Fu=new C,Iu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new zl,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new pt(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new nt(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new j(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Du(i,a,r),Ou(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Vl.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(ke.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=xu[r.type],t=vu[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Xt(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=xu[r.type],o=vu[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Je(f,u/s),t.cache.add(n,c)),p=new Mt(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Xt(f,a,d);if(r.sparse!==void 0){let t=xu.SCALAR,n=vu[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Xt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=yu[n.magFilter]||1006,t.minFilter=yu[n.minFilter]||1008,t.wrapS=bu[n.wrapS]||1e3,t.wrapT=bu[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Bt(e);t.needsUpdate=!0,n(t)}),t.load(ke.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),Ou(e,a),e.userData.mimeType=a.mimeType||Pu(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Vl.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Vl.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Vl.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Lt,tn.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Pt,tn.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return z}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Vl.KHR_MATERIALS_UNLIT]){let e=r[Vl.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new w(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],sn),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,M)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Tu.OPAQUE;if(l===Tu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Tu.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==yt&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new Zt(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==yt&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==yt){let e=i.emissiveFactor;o.emissive=new w().setRGB(e[0],e[1],e[2],sn)}return i.emissiveTexture!==void 0&&a!==yt&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,M)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Ou(n,i),t.associations.set(n,{materials:e}),i.extensions&&Du(r,n,i),n})}createUniqueName(e){let t=ie.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Vl.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Ru(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=ju(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Vl.KHR_DRACO_MESH_COMPRESSION]?i(o):Ru(new on,o,t),o.mode===_u.TRIANGLE_STRIP?e=e.then(e=>qt(e,1)):o.mode===_u.TRIANGLE_FAN&&(e=e.then(e=>qt(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Eu(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],f,p=o[n];if(u.mode===_u.TRIANGLES||u.mode===_u.TRIANGLE_STRIP||u.mode===_u.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),f=e&&t?new d(l,p):new ge(l,p),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(u.mode===_u.LINES)f=new dt(l,p);else if(u.mode===_u.LINE_STRIP)f=new at(l,p);else if(u.mode===_u.LINE_LOOP)f=new Tt(l,p);else if(u.mode===_u.POINTS)f=new oe(l,p);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(f.geometry.morphAttributes).length>0&&Au(f,i),f.name=t.createUniqueName(i.name||`mesh_`+e),Ou(f,i),u.extensions&&Du(r,f,u),t.assignFinalMaterial(f),c.push(f)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Du(r,c[0],i),c[0];let l=new He;i.extensions&&Du(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn(`THREE.GLTFLoader: Missing camera parameters.`);return}return n.type===`perspective`?t=new F(Me.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new _(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ou(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new C;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Se(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new rt(i,void 0,l);return Ou(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Fu)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new W().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new lt:t.length>1?new He:t.length===1?t[0]:new un,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Ou(o,i),i.extensions&&Du(n,o,i),i.matrix!==void 0){let e=new C;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new He;n.name&&(i.name=r.createUniqueName(n.name)),Ou(i,n),n.extensions&&Du(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(Il(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof tn||e instanceof Bt)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Cu[i.path]===Cu.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Cu[i.path]){case Cu.weights:l=Ee;break;case Cu.rotation:l=ze;break;case Cu.translation:case Cu.scale:l=rn;break;default:switch(n.itemSize){case 1:l=Ee;break;default:l=rn}}let u=r.interpolation===void 0?St:wu[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Cu[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Nu(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof ze?gu:mu)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Lu(e,t,n){let r=t.attributes,i=new ot;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new W(t[0],t[1],t[2]),new W(a[0],a[1],a[2])),e.normalized){let t=Nu(vu[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new W,t=new W;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Nu(vu[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new tt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Ru(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Su[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return x.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${x.workingColorSpace}" not supported.`),Ou(e,t),Lu(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:ku(e,t.targets,n)})}var zu={raiz:`motoBros`,direcao:`direcao`,garfoDeslizante:`garfoDeslizante`,rodaDianteira:`rodaDianteira`,rodaTraseira:`rodaTraseira`,balanca:`balanca`,descanso:`descanso`,encaixeAssento:`encaixeAssento`,encaixeGuidaoEsquerdo:`encaixeGuidaoEsquerdo`,encaixeGuidaoDireito:`encaixeGuidaoDireito`,encaixePedaleiraEsquerda:`encaixePedaleiraEsquerda`,encaixePedaleiraDireita:`encaixePedaleiraDireita`,pontoPoeira:`pontoPoeira`},Bu={pintura:`pintura`,painel:`painel`,grafismo:`grafismo`,letreiro:`letreiro`,adesivo:`adesivo`,farol:`farol`,lanterna:`lanterna`,luzFreio:`luzFreio`,piscaDianteiroEsq:`piscaDianteiroEsq`,piscaDianteiroDir:`piscaDianteiroDir`,piscaTraseiroEsq:`piscaTraseiroEsq`,piscaTraseiroDir:`piscaTraseiroDir`,painelInstrumentos:`painelInstrumentos`,placa:`placa`},Vu=[`borracha`,`borrachaCravo`,`borrachaFlancoD`,`borrachaFlancoT`],Hu=[`pintura`,`plasticoPreto`,`quadro`,`aluminioFundido`,`borracha`,`borrachaCravo`,`borrachaFlancoD`,`borrachaFlancoT`,`escapeFosco`,`metalEscuro`];function Uu(e,t=Wu()){return`${t.endsWith(`/`)?t:t+`/`}modelos/moto/moto-bros-${e}.glb`}function Wu(){try{return`./`}catch{return`/`}}function Gu(e){let t=e.material;return t?Array.isArray(t)?t:[t]:[]}function Ku(e){let t=new Map,n=new Map;e.traverse(e=>{e.name&&!t.has(e.name)&&t.set(e.name,e);for(let t of Gu(e)){let e=n.get(t.name)??[];e.includes(t)||e.push(t),n.set(t.name,e)}});let r={},i=[];for(let n of Object.keys(zu)){let a=zu[n],o=e.name===a?e:t.get(a);o?r[n]=o:i.push(`nó `+a)}for(let e of Object.keys(Bu))n.has(Bu[e])||i.push(`material `+Bu[e]);return{nos:r,materiais:n,faltando:i}}function qu(e){let t=new Map;return e.traverse(e=>{let n=e;if(!n.material)return;let r=e=>{let n=t.get(e);return n||(n=e.clone(),n.name=e.name,t.set(e,n)),n};n.material=Array.isArray(n.material)?n.material.map(r):r(n.material)}),[...t.values()]}var Ju={garfoMin:-.03,garfoMax:.09,balanca:.2};function Yu(e,t,n=0,r=0){let i=os.entreEixos,a=e=>Number.isFinite(e)?e:0;e=a(e),t=a(t);let o=-(e+t)/2+a(n),s=(e-t)/i,c=Math.cos(s),l=Math.sin(s),u=Math.cos(ms),d=-Math.sin(ms),f=u*c-d*l,p=(ss-o-fs.y*c+fs.z*l)/f;p=Math.min(Ju.garfoMax,Math.max(Ju.garfoMin,Number.isFinite(p)?p:0));let m=ps.y-Ss.y,h=ps.z-Ss.z,g=e=>{let t=Ss.y+m*Math.cos(e)-h*Math.sin(e),n=Ss.z+m*Math.sin(e)+h*Math.cos(e);return o+t*c-n*l-cs},_=a(r);for(let e=0;e<4;e++){let e=g(_),t=(g(_+1e-4)-e)/1e-4;if(Math.abs(t)<1e-9)break;_-=e/t}let v=Ju.balanca;return _=Math.min(v,Math.max(-v,Number.isFinite(_)?_:0)),{chassiY:o,chassiRotX:s,garfo:p,balanca:_}}var Xu=.9,Zu=.65,Qu=8*Math.PI/180,$u={entra:28,sai:22},ed={farol:2.4,farolMedia:1.2,lanterna:1.4,freio:5.5,painel:1.1,pisca:3.2};function td(){let e=new W(.1,.3,-.08),t=.3,n=new W(.04,.04,-.28).normalize(),r=-.02,i=Math.tan(Qu),a=e.x,o=e.x+t;for(let n=0;n<60;n++){let n=(a+o)/2;Math.hypot(n-e.x,n*i-e.y,r-e.z)>t?o=n:a=n}let s=(a+o)/2;return{recolhido:n,apoiado:new W(s,s*i,r).sub(e).normalize()}}var nd=null;function rd(){if(!nd){let e=new Uint8Array(4096);for(let t=0;t<32;t++)for(let n=0;n<32;n++){let r=Math.min(1,Math.hypot((n+.5)/32-.5,(t+.5)/32-.5)*2);e[(t*32+n)*4+3]=Math.round((1-r)**1.6*255)}let t=new _e(e,32,32,Dt);t.magFilter=ct,t.minFilter=ct,t.needsUpdate=!0,nd={tex:t,usos:0}}return nd.usos++,nd.tex}function id(){nd&&(nd.usos--,nd.usos<=0&&(nd.tex.dispose(),nd=null))}function ad(e,t,n,r){if(!n&&!r)return;let i=e;i.onBeforeCompile=e=>{e.uniforms.uPoeira=t.uPoeira,e.uniforms.uRaizInversa=t.uRaizInversa,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform mat4 uRaizInversa;
varying float vAlturaRaiz;`).replace(`#include <begin_vertex>`,r?`#include <begin_vertex>
{
  // achatamento do pneu no chão (no espaço da moto, então funciona com a roda girando)
  mat4 paraRaiz = uRaizInversa * modelMatrix;
  vec4 r = paraRaiz * vec4(transformed, 1.0);
  if (r.y < 0.012) {
    float k = 1.0 - r.y / 0.012;
    r.x *= 1.0 + 0.06 * k;
    r.y *= 0.3;
    transformed = (inverse(paraRaiz) * r).xyz;
  }
}`:`#include <begin_vertex>`).replace(`#include <project_vertex>`,`#include <project_vertex>
vAlturaRaiz = (uRaizInversa * modelMatrix * vec4(transformed, 1.0)).y;`),e.fragmentShader=n?e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uPoeira;
varying float vAlturaRaiz;`).replace(`#include <color_fragment>`,`#include <color_fragment>
float mPo = uPoeira * (1.0 - smoothstep(0.06, 0.55, vAlturaRaiz));
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.60, 0.51, 0.40), mPo);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.92, mPo);`):e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vAlturaRaiz;`)},i.customProgramCacheKey=()=>`motoBlender:${+!!n}${+!!r}`,e.needsUpdate=!0}function od(e){return`color`in e&&e.color instanceof w}function sd(e,t={}){let n=Ca(t.qualidade),r=n===`alta`,i=qu(e),a=Ku(e),s=a.nos,c=e=>(a.materiais.get(e)??[]).filter(od),u=new He;u.name=`motoBlender`,u.userData.qualidade=n,u.userData.origem=`blender`,a.faltando.length&&(u.userData.faltando=a.faltando);let d=new He;d.name=`apoio`;let f=new He;f.name=`rolagem`;let p=new He;p.name=`chassi`,u.add(d),d.add(f),f.add(p),e.position.set(0,0,0),e.quaternion.identity(),p.add(e);let m=e=>{let t=new He;return t.name=e,t},h=s.pontoPoeira??m(`pontoPoeira`);s.pontoPoeira||h.position.set(0,0,ps.z-.04),f.add(h),h.userData={larguraPneuM:os.pneuTraseiro.largura,raioRodaM:cs};let g={assento:s.encaixeAssento??m(`encaixeAssento`),guidaoEsquerdo:s.encaixeGuidaoEsquerdo??m(`encaixeGuidaoEsquerdo`),guidaoDireito:s.encaixeGuidaoDireito??m(`encaixeGuidaoDireito`),pedaleiraEsquerda:s.encaixePedaleiraEsquerda??m(`encaixePedaleiraEsquerda`),pedaleiraDireita:s.encaixePedaleiraDireita??m(`encaixePedaleiraDireita`)},_=new Map;for(let e of[s.direcao,s.garfoDeslizante,s.rodaDianteira,s.rodaTraseira,s.balanca,s.descanso])e&&_.set(e,{q:e.quaternion.clone(),p:e.position.clone()});let v={uPoeira:{value:0},uRaizInversa:{value:new C}},y=new C().set(NaN,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),b=()=>{y.equals(u.matrixWorld)||(y.copy(u.matrixWorld),v.uRaizInversa.value.copy(u.matrixWorld).invert())},x=[];e.traverse(e=>{if(e.isMesh){let t=e;t.castShadow=!0,t.receiveShadow=r,t.onBeforeRender=b,x.push(t)}});let S=x.filter(e=>e.material.name===`raiosAlfa`),T=r&&S.length?x.filter(e=>[`raios`,`borrachaCravo`].includes(e.material.name)):[];if(r)for(let e of S)e.visible=!1,e.castShadow=!1;let E=!1,D=new Set(Vu),O=new Set(Hu);for(let e of i)ad(e,v,O.has(e.name),r&&D.has(e.name));for(let e of[Bu.adesivo,Bu.letreiro,`lenteFarol`,`lentePisca`])for(let t of a.materiais.get(e)??[])t.transparent=!0,t.depthWrite=!1,t.polygonOffset=!0,t.polygonOffsetFactor=-2,t.polygonOffsetUnits=-2;let k=to(t.identificacao),A=[],j=(e,t)=>{let n=c(e);if(!n.length)return null;let r=t(k);r.textura.flipY=!1,r.textura.needsUpdate=!0;for(let e of n)e.map=r.textura,e.needsUpdate=!0;return A.push(r),r},M=j(Bu.adesivo,ho),N=j(Bu.placa,xo);N&&(N.textura.center.set(.5,.5),N.textura.rotation=Math.PI);for(let e of c(Bu.placa))e.color.set(`#ffffff`);for(let e of c(Bu.painelInstrumentos))e.emissiveMap=e.map,e.emissive.set(`#ffffff`),e.needsUpdate=!0;let P={[Bu.farol]:`#fff6e8`,[Bu.lanterna]:`#ff1a10`,[Bu.luzFreio]:`#ff2010`,[Bu.piscaDianteiroEsq]:`#ff9a18`,[Bu.piscaDianteiroDir]:`#ff9a18`,[Bu.piscaTraseiroEsq]:`#ff9a18`,[Bu.piscaTraseiroDir]:`#ff9a18`};for(let[e,t]of Object.entries(P))for(let n of c(e))n.emissive.set(t);let F=null;if(r){let e=e=>new Ie(.11,.24).rotateX(-Math.PI/2).translate(0,.0015,e),t=Ht([e(ps.z),e(fs.z)]),n=new yt({color:`#000000`,map:rd(),transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4});n.name=`sombraPneus`,F=new ge(t,n),F.name=`sombraPneus`,F.renderOrder=-1,u.add(F)}let I=`normal`,ee=o(t.cor),te=0,ne=0,re=0,ie=!1,L=Eo({entreEixosM:os.entreEixos,casterRad:ms,inclinacaoDescansoRad:Qu});u.userData.animacao=L.estado;let ae=new Map,oe=i.filter(od),se=()=>{for(let e of oe)ae.set(e,{cor:e.color.clone(),opacidade:e.opacity,transparente:e.transparent,gravaProfundidade:e.depthWrite})};function ce(e){for(let t of c(Bu.pintura))t.color.set(e.base),t.metalness=e.baseMetalica?.55:0,t.roughness=e.baseMetalica?.3:.32;for(let t of c(Bu.painel))t.color.set(e.painel),t.metalness=e.painelMetalico?.75:.02,t.roughness=e.painelMetalico?.34:.3;for(let t of c(Bu.grafismo))t.color.set(e.grafismo.acento);for(let t of c(Bu.letreiro))t.color.set(e.grafismo.letreiro);for(let t of c(Bu.adesivo))t.color.set(l(e.painel))}let le=new yt({colorWrite:!1});le.name=`profundidadeSemSinal`;let ue=[];function de(e){if(e&&ue.length===0)for(let e of x){if(!e.parent||!e.visible)continue;let t=e.material;if(ae.get(t)?.transparente)continue;let n=new ge(e.geometry,le);n.name=`profundidade`,n.position.copy(e.position),n.quaternion.copy(e.quaternion),n.scale.copy(e.scale),n.renderOrder=0,e.parent.add(n),ue.push(n)}else if(!e&&ue.length){for(let e of ue)e.removeFromParent();ue=[]}for(let t of x)t.renderOrder=+!!e,t.castShadow=!e&&!S.includes(t);F&&(F.visible=!e)}let R=e=>c(e);function fe(){let e=L.estado,t=(r?ed.farol:ed.farolMedia)*e.farol;for(let e of R(Bu.farol))e.emissiveIntensity=t;for(let t of R(Bu.lanterna))t.emissiveIntensity=ed.lanterna*e.farol;for(let t of R(Bu.luzFreio))t.emissiveIntensity=ed.lanterna*.5*e.farol+ed.freio*e.freio;for(let t of R(Bu.painelInstrumentos))t.emissiveIntensity=ed.painel*Math.min(1,e.farol*1.6);let n=e.piscaAceso&&(e.pisca===`esquerdo`||e.pisca===`alerta`),i=e.piscaAceso&&(e.pisca===`direito`||e.pisca===`alerta`);for(let e of[Bu.piscaDianteiroEsq,Bu.piscaTraseiroEsq])for(let t of R(e))t.emissiveIntensity=n?ed.pisca:0;for(let e of[Bu.piscaDianteiroDir,Bu.piscaTraseiroDir])for(let t of R(e))t.emissiveIntensity=i?ed.pisca:0}function pe(){let e=I===`semSinal`,t=new w;for(let n of oe){let r=ae.get(n);if(r){if(e){let e=r.cor.r*.2126+r.cor.g*.7152+r.cor.b*.0722;t.setRGB(e,e,e),n.color.copy(r.cor).lerp(t,.85).lerp(new w(.55,.55,.55),.15),n.transparent=!0,n.opacity=r.opacidade*.55,n.depthWrite=!1}else n.color.copy(r.cor),n.transparent=r.transparente,n.opacity=r.opacidade,n.depthWrite=r.gravaProfundidade;n.needsUpdate=!0}}de(e),fe()}ce(ee),se(),pe();let{recolhido:me,apoiado:z}=td(),he=new U().setFromUnitVectors(me,z),B=new U,_e=new U,ve=new U,ye=new W(1,0,0),be=new W(0,1,0),xe=(e,t,n)=>{if(!e)return;let r=_.get(e);e.quaternion.copy(r.q).multiply(_e.setFromAxisAngle(t,n))};function Se(){let e=L.estado,t=Yu(e.compressaoDianteira,e.compressaoTraseira,e.vibracao,re);if(re=t.balanca,p.position.y=t.chassiY,p.rotation.x=t.chassiRotX,s.garfoDeslizante){let e=_.get(s.garfoDeslizante);s.garfoDeslizante.position.copy(e.p).addScaledVector(be,t.garfo)}xe(s.balanca,ye,re),s.descanso&&(B.copy(ve).slerp(he,e.descanso),s.descanso.quaternion.copy(_.get(s.descanso).q).multiply(B)),d.rotation.z=e.inclinacaoApoioRad}return Se(),{raiz:u,comprimentoM:os.comprimento,encaixes:g,pontoPoeira:h,animar(e){if(ie)return;let t=Math.min(Math.max(Number.isFinite(e.dt)?e.dt:0,0),.25),n=Number.isFinite(e.velocidadeMs)?e.velocidadeMs:0;if(n!==0&&t>0){let e=Math.PI*2;te=(te+n/ss*t)%e,ne=(ne+n/cs*t)%e,xe(s.rodaDianteira,ye,te),xe(s.rodaTraseira,ye,ne)}let r=Number.isFinite(e.inclinacaoRad)?e.inclinacaoRad:0,i=Number.isFinite(e.estercoRad)?e.estercoRad:0;f.rotation.z=Math.min(Xu,Math.max(-.9,r)),xe(s.direcao,be,-Math.min(Zu,Math.max(-.65,i))),L.passo({velocidadeMs:n,inclinacaoRad:r,estercoRad:i,dt:t,ligado:e.ligado===!0},I),Se(),fe()},definirCor(e){typeof e!=`string`||ie||(ee=o(e),ce(ee),se(),pe())},pintura(){return ee.chave},definirEstado(e){e===I||ie||(I=e,pe())},definirIdentificacao(e){ie||(k=to(e),M?.atualizar(k),N?.atualizar(k))},identificacao(){return{...k}},definirSujeira(e){v.uPoeira.value=Number.isFinite(e)?Math.min(1,Math.max(0,e)):0},definirDistanciaCamera(e){if(!r||!S.length||!Number.isFinite(e))return;let t=E?e>$u.sai:e>$u.entra;if(t!==E){E=t;for(let e of S)e.visible=E;for(let e of T)e.visible=!E}},estadoAnimacao(){return L.estado},animando(){return L.animando()},dispose(){if(!ie){ie=!0,de(!1),le.dispose(),F&&(F.geometry.dispose(),F.material.dispose(),id());for(let e of A)e.dispose();for(let e of i)e.dispose();u.removeFromParent(),u.clear()}}}}var cd=new Map;function ld(e=`alta`,t=Uu(e)){let n=cd.get(t);if(!n){let e=new Rl;e.setMeshoptDecoder(Sa),n=e.loadAsync(t).then(e=>{let t=e.scene.getObjectByName(`motoBros`)??e.scene;return t.removeFromParent(),t}),n.catch(()=>cd.delete(t)),cd.set(t,n)}return n}async function ud(e={},t){let n=Ca(e.qualidade);return sd((await ld(n,t??Uu(n))).clone(!0),e)}function dd(e){let t=new He;t.name=`motoVazia`;let n=(e,n,r)=>{let i=new He;return i.position.set(e,n,r),t.add(i),i},{assento:r,manopla:i,pedaleira:a}=Ds,o={fase:`parada`},s=to(e.identificacao);return{raiz:t,comprimentoM:ft.moto,encaixes:{assento:n(r.x,r.y,r.z),guidaoEsquerdo:n(i.x,i.y,i.z),guidaoDireito:n(-i.x,i.y,i.z),pedaleiraEsquerda:n(a.x,a.y,a.z),pedaleiraDireita:n(-a.x,a.y,a.z)},pontoPoeira:n(0,0,ps.z),animar:()=>{},definirCor:()=>{},definirEstado:()=>{},definirIdentificacao:e=>{s=to(e)},identificacao:()=>s,pintura:()=>``,definirSujeira:()=>{},definirDistanciaCamera:()=>{},estadoAnimacao:()=>o,animando:()=>!1,dispose:()=>{t.removeFromParent()}}}function fd(e={},t=e=>ud(e)){let n=new He;n.name=`motoComReserva`;let r=e.reserva===!1,i=r?dd(e):Fl(e),a=`codigo`;n.add(i.raiz);let o=e.cor,s=`normal`,c=e.identificacao,l=0,u=!1,d=(e,t)=>{let n=new He;return n.name=e,t.add(n),n},f={assento:d(`encaixeAssento`,i.encaixes.assento),guidaoEsquerdo:d(`encaixeGuidaoEsquerdo`,i.encaixes.guidaoEsquerdo),guidaoDireito:d(`encaixeGuidaoDireito`,i.encaixes.guidaoDireito),pedaleiraEsquerda:d(`encaixePedaleiraEsquerda`,i.encaixes.pedaleiraEsquerda),pedaleiraDireita:d(`encaixePedaleiraDireita`,i.encaixes.pedaleiraDireita)},p=d(`pontoPoeira`,i.pontoPoeira);p.userData={...i.pontoPoeira.userData};let m=(e,t=`blender`)=>{o!==void 0&&e.definirCor(o),c&&e.definirIdentificacao(c),e.definirEstado(s),e.definirSujeira(l);for(let t of Object.keys(f))e.encaixes[t].add(f[t]);e.pontoPoeira.add(p),p.userData={...e.pontoPoeira.userData};let r=i;i=e,a=t,n.add(e.raiz),r.dispose()},h=t(e).then(e=>u?(e.dispose(),!1):(m(e),!0),t=>(typeof console<`u`&&console.warn(`[motoBlender] GLB não carregou; fica a moto em código.`,t),r&&!u&&m(Fl(e),`codigo`),!1));return{raiz:n,comprimentoM:i.comprimentoM,encaixes:f,pontoPoeira:p,pronto:h,origem:()=>a,animar:e=>i.animar(e),definirCor(e){o=e,i.definirCor(e)},definirEstado(e){s=e,i.definirEstado(e)},definirIdentificacao(e){c=e,i.definirIdentificacao(e)},identificacao:()=>i?i.identificacao():to(c),pintura:()=>i.pintura(),definirSujeira(e){l=e,i.definirSujeira(e)},definirDistanciaCamera:e=>i.definirDistanciaCamera(e),estadoAnimacao:()=>i.estadoAnimacao(),animando:()=>i.animando(),dispose(){u||(u=!0,i.dispose(),n.removeFromParent(),n.clear())}}}var pd=e=>fd(e),md=Math.PI/180;function hd(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function gd(e,t,n,r){return e+(t-e)*(1-Math.exp(-r/Math.max(1e-4,n)))}var _d=class{x=0;v=0;w;z;constructor(e,t){this.w=e,this.z=t}passo(e,t){let n=t;for(;n>1e-6;){let t=Math.min(n,1/120);this.v+=(this.w*this.w*(e-this.x)-2*this.z*this.w*this.v)*t,this.x+=this.v*t,n-=t}return this.x}};function vd(e){let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}function yd(){let e=0,t=0,n=!0,r=new _d(7,.55),i=new _d(7,.55),a=new _d(11,.32),o=1.2,s=0,c={inclina:0,avanco:0,solavanco:0,respiraFundo:0,giroTronco:0,olharEmVolta:0,acenoPainel:0,aceleracao:0,passo(l,u,d,f,p,m){if(l<=0)return;let h=Math.max(0,Number.isFinite(u)?Math.abs(u):0);n&&=(e=t=h,!1),e=gd(e,h,.12,l);let g=(e-t)/l;t=e,c.aceleracao=gd(c.aceleracao,g,.25,l);let _=hd(.5,2.5,c.aceleracao),v=hd(.8,3.5,-c.aceleracao);c.inclina=r.passo((7*_+9*v)*md,l),c.avanco=i.passo(.024*v-.006*_,l);let y=Math.min(1.2,h/16);m>=o&&(s++,o=m+1.3+vd(s)*2.2,y>.05&&(a.v+=(.08+.12*vd(s+77))*y));let b=(Math.sin(m*Math.PI*2*7.3)*.5+Math.sin(m*Math.PI*2*11.1+1.7)*.3+Math.sin(m*Math.PI*2*4.1+.4)*.2)*.0013*y;c.solavanco=a.passo(0,l)+b;let x=hd(3.5,5.5,f),S=(Math.sin(m*.7)*.6+Math.sin(m*.31+2)*.4)*.55*x;c.olharEmVolta=gd(c.olharEmVolta,S,.6,l),c.giroTronco=gd(c.giroTronco,S*.22,.8,l),c.respiraFundo=gd(c.respiraFundo,x*1.6*Math.sin(m*Math.PI*2*.2),.3,l);let C=m%3.2,w=p===`alerta`?Math.exp(-(((C-.6)/.32)**2)):0;c.acenoPainel=gd(c.acenoPainel,.3*w,.1,l)}};return c}var q={bacia:0,lombar:1,peito:2,pescoco:3,cabeca:4,bracoE:5,antebracoE:6,maoE:7,bracoD:8,antebracoD:9,maoD:10,coxaE:11,canelaE:12,peE:13,coxaD:14,canelaD:15,peD:16,viseira:17},bd=[`bacia`,`lombar`,`peito`,`pescoco`,`cabeca`,`bracoE`,`antebracoE`,`maoE`,`bracoD`,`antebracoD`,`maoD`,`coxaE`,`canelaE`,`peE`,`coxaD`,`canelaD`,`peD`,`viseira`],xd=bd.length,Sd=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15,4],Cd=[0,1,2,3,4,8,9,10,5,6,7,14,15,16,11,12,13,17],wd=.3,Td=.255,Ed=.425,Dd=.415,Od=.185,kd=.088,Ad={centro:[0,.065,.015],a:.132,b:.135,bBaixo:.16,frente:.152,tras:.17,queixeira:.028,borda:-60,janela:{phi:66,psiCentro:-8,psi:22},pivo:{phi:100,psi:-1},botao:{phi:114,psi:-21},aberturaMax:62,foto:{mPorPx:885e-6,cx:220,cy:207}};function jd(e,t){let n=Math.cos(t)*Math.sin(e),r=Math.sin(t),i=Math.cos(t)*Math.cos(e),a=Ad,o=i>=0?a.frente:a.tras,s=r>=0?a.b:a.bBaixo,c=Math.min(1,Math.max(0,-r/.6)),l=2+.75*c*c*(3-2*c);return(Math.abs(n/a.a)**l+Math.abs(r/s)**l+Math.abs(i/o)**l)**(-1/l)}function Md(){let e=Ad.pivo.phi*Math.PI/180,t=Ad.pivo.psi*Math.PI/180,n=jd(e,t);return[0,Ad.centro[1]+n*Math.sin(t),Ad.centro[2]+n*Math.cos(t)*Math.cos(e)]}var Nd=[[0,0,0],[0,.1,0],[0,.2,0],[0,.23,-.01],[0,.14,.015],[Od,.19,0],[0,wd,0],[0,Td,0],[-.185,.19,0],[0,wd,0],[0,Td,0],[kd,0,0],[0,Ed,0],[0,Dd,0],[-.088,0,0],[0,Ed,0],[0,Dd,0],Md()],Pd=[0,.065,-.03],Fd=[0,.115,-.105],Id=[0,.115,-.121],Ld={bacia:[0,.095,.03],inclinacaoBacia:6,inclinacaoLombar:3,inclinacaoPeito:2,inclinacaoPescoco:-4,olharParaBaixo:3,manoplaEsquerda:[.342,.28,.432],pedaleiraEsquerda:[.215,-.466,.13]},Rd=[.35,-.75,-.45],zd=[.15,.25,1],Bd={bicoParaBaixo:4,bicoParaFora:6},Vd={paraFora:.12,paraFrente:.07,bicoParaBaixo:28,bicoParaFora:12,baciaParaOLado:.05,baciaDesce:.02,rolagemBaciaGraus:-6,velocidadeParado:.3,segundosAtePorOPe:.6,velocidadeRecolhe:.5},Hd=.945,Ud={faixa:{laranja:.022,cinza:.026},faixaTronco:.23,faixaManga:.15,logo:{largura:.058,proporcao:747/209,altura:.385,lateral:.09},punho:.033},Wd={mescla:`#a7a8aa`,marinho:`#1c2539`,laranja:`#ff7414`,refletivo:`#c8ccd0`,logo:`#0e0e0e`,pele:`#a8765a`,luva:`#141414`,couro:`#111111`,borracha:`#0c0c0c`,rigido:`#161618`,viseira:`#14171c`,tira:`#17181a`,capacete:`#121214`},Gd=Math.PI/180;function Kd(){return{p:Array.from({length:xd},()=>new W),q:Array.from({length:xd},()=>new U)}}var qd=e=>new W(e[0],e[1],e[2]),Jd=Nd.map(qd),Yd=qd(Pd),Xd=new C,Zd=new W,Qd=new W,$d=new W;function ef(e,t,n){return Qd.copy(t).normalize(),Zd.copy(e).addScaledVector(Qd,-e.dot(Qd)),Zd.lengthSq()<1e-12&&(Zd.set(1,0,0).addScaledVector(Qd,-Qd.x),Zd.lengthSq()<1e-8&&Zd.set(0,0,1).addScaledVector(Qd,-Qd.z)),Zd.normalize(),$d.crossVectors(Zd,Qd),Xd.makeBasis(Zd,Qd,$d),n.setFromRotationMatrix(Xd)}function tf(e,t,n=new U){return n.setFromAxisAngle(e,t*Gd)}var nf=new W(1,0,0),rf=new W(0,1,0),af=new W(0,0,1),of=new W,sf=new W;function cf(e,t,n,r,i,a){of.subVectors(t,e);let o=of.length();o<1e-9?(of.set(0,-1,0),o=1e-9):of.divideScalar(o);let s=n+r-1e-6,c=Math.abs(n-r)+1e-6;a.esticado=o>s,o=Math.min(s,Math.max(c,o));let l=Math.min(1,Math.max(-1,(n*n+o*o-r*r)/(2*n*o))),u=Math.sqrt(1-l*l);return sf.copy(i).addScaledVector(of,-i.dot(of)),sf.lengthSq()<1e-10&&(sf.set(0,0,1).addScaledVector(of,-of.z),sf.lengthSq()<1e-8&&sf.set(1,0,0).addScaledVector(of,-of.x)),sf.normalize(),a.meio.copy(e).addScaledVector(of,n*l).addScaledVector(sf,n*u),a.fim.copy(e).addScaledVector(of,o),a.n.crossVectors(sf,of).normalize(),a}function lf(){let e=()=>({pegada:new W,eixo:new W(1,0,0),polo:new W,extensao:0}),t=()=>({ponto:new W,orientacao:new U,marco:new W,polo:new W});return{baciaP:new W,baciaQ:new U,lombarQ:new U,peitoQ:new U,pescocoQ:new U,cabecaQ:new U,aberturaViseira:0,maos:[e(),e()],pes:[t(),t()]}}var uf=new U,df={meio:new W,fim:new W,n:new W,esticado:!1},ff=new W,pf=new W,mf=new W,hf=new W,gf=new W,_f=new W;function vf(e,t,n){let r=Sd[t];e.p[t].copy(Jd[t]).applyQuaternion(e.q[r]).add(e.p[r]),e.q[t].multiplyQuaternions(e.q[r],n)}var yf={esquerda:0,direita:0,pernaEsquerda:0};function bf(e,t){t.p[q.bacia].copy(e.baciaP),t.q[q.bacia].copy(e.baciaQ),vf(t,q.lombar,e.lombarQ),vf(t,q.peito,e.peitoQ),vf(t,q.pescoco,e.pescocoQ),t.p[q.cabeca].copy(Jd[q.cabeca]).applyQuaternion(t.q[q.pescoco]).add(t.p[q.pescoco]),t.q[q.cabeca].copy(e.cabecaQ),t.p[q.viseira].copy(Jd[q.viseira]).applyQuaternion(t.q[q.cabeca]).add(t.p[q.cabeca]),t.q[q.viseira].copy(t.q[q.cabeca]).multiply(uf.setFromAxisAngle(nf,-e.aberturaViseira));let n=[[q.bracoE,q.antebracoE,q.maoE],[q.bracoD,q.antebracoD,q.maoD]];for(let r=0;r<2;r++){let[i,a,o]=n[r],s=e.maos[r],c=t.p[i].copy(Jd[i]).applyQuaternion(t.q[q.peito]).add(t.p[q.peito]);mf.copy(s.eixo).negate(),ff.subVectors(s.pegada,c),ff.addScaledVector(mf,-ff.dot(mf)).normalize(),pf.crossVectors(mf,ff);let l=s.extensao*Gd;hf.copy(ff).multiplyScalar(Math.cos(l)).addScaledVector(pf,Math.sin(l)),ef(mf,hf,t.q[o]),gf.copy(Yd).applyQuaternion(t.q[o]).negate().add(s.pegada),cf(c,gf,wd,Td,s.polo,df),ef(df.n,_f.subVectors(df.meio,c),t.q[i]),t.p[a].copy(df.meio),ef(df.n,_f.subVectors(df.fim,df.meio),t.q[a]),t.p[o].copy(df.fim);let u=gf.distanceTo(df.fim);r===0?yf.esquerda=u:yf.direita=u}let r=[[q.coxaE,q.canelaE,q.peE],[q.coxaD,q.canelaD,q.peD]];for(let n=0;n<2;n++){let[i,a,o]=r[n],s=e.pes[n],c=t.p[i].copy(Jd[i]).applyQuaternion(t.q[q.bacia]).add(t.p[q.bacia]);t.q[o].copy(s.orientacao),gf.copy(s.marco).applyQuaternion(s.orientacao).negate().add(s.ponto),cf(c,gf,Ed,Dd,s.polo,df),ef(df.n,_f.subVectors(df.meio,c),t.q[i]),t.p[a].copy(df.meio),ef(df.n,_f.subVectors(df.fim,df.meio),t.q[a]),t.p[o].copy(df.fim),n===0&&(yf.pernaEsquerda=gf.distanceTo(df.fim))}return t}var xf=new U;function Sf(e,t){for(let n=0;n<xd;n++){let r=Sd[n];r<0?t[n].copy(e.q[n]):t[n].copy(xf.copy(e.q[r]).invert()).multiply(e.q[n])}}function Cf(e,t,n,r,i,a){let o=new W().copy(e).addScaledVector(t,-e.dot(t)).normalize();o.applyAxisAngle(t,n*i*Gd);let s=new W().crossVectors(o,t).normalize();return ef(s,o.clone().applyAxisAngle(s,-r*Gd),a)}function wf(e=lf()){let t=Ld;e.baciaP.set(t.bacia[0],t.bacia[1],t.bacia[2]),tf(nf,t.inclinacaoBacia,e.baciaQ),tf(nf,t.inclinacaoLombar,e.lombarQ),tf(nf,t.inclinacaoPeito,e.peitoQ),tf(nf,t.inclinacaoPescoco,e.pescocoQ),tf(nf,t.olharParaBaixo,e.cabecaQ);let n=t.manoplaEsquerda,r=t.pedaleiraEsquerda;for(let t=0;t<2;t++){let i=t===0?1:-1,a=e.maos[t];a.pegada.set(i*n[0],n[1],n[2]),a.eixo.set(1,0,0),a.polo.set(i*Rd[0],Rd[1],Rd[2]),a.extensao=20;let o=e.pes[t];o.ponto.set(i*r[0],r[1],r[2]),Cf(af,rf,i,Bd.bicoParaBaixo,Bd.bicoParaFora,o.orientacao),o.marco.set(Id[0],Id[1],Id[2]),o.polo.set(i*zd[0],zd[1],zd[2])}return e}function Tf(e=lf()){e.baciaP.set(0,Hd,0),e.baciaQ.identity(),e.lombarQ.identity(),e.peitoQ.identity(),e.pescocoQ.identity(),e.cabecaQ.identity();for(let t=0;t<2;t++){let n=t===0?1:-1,r=e.maos[t];r.pegada.set(n*.215,Hd-.115,.03),r.eixo.set(0,0,-n),r.polo.set(n*.2,0,-1),r.extensao=0;let i=e.pes[t];i.ponto.set(n*.1,0,Fd[1]),Cf(af,rf,n,0,7,i.orientacao),i.marco.set(Fd[0],Fd[1],Fd[2]),i.polo.set(n*.1,0,1)}return e}var Ef=null;function Df(){if(!Ef){let e=bf(wf(),Kd()),t=new W(1,1,1);Ef={pose:e,inversas:e.p.map((n,r)=>new C().compose(n,e.q[r],t).invert())}}return Ef}function Of(e,t=1){let n=new w(e);return[n.r*t,n.g*t,n.b*t]}function kf(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Af(e,t){let n=e/t;return Math.exp(-n*n)}function jf(e,t,n){return n<=1e-4?[e,e,0]:n>=.9999?[t,t,0]:[e,t,n]}var Mf=class e{pos=[];nor=[];uv=[];uvd=[];dob=[];cor=[];si=[];sw=[];ind=[];get vertices(){return this.pos.length/3}get triangulos(){return this.ind.length/3}vert(e,t,n,r,i,a,o=0,s=0,c=0){this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.uv.push(n,r),this.uvd.push(o,s),this.dob.push(c),this.cor.push(a[0],a[1],a[2]),this.si.push(i[0],i[1],0,0);let l=i[0]===i[1]?0:i[2];return this.sw.push(1-l,l,0,0),this.vertices-1}tri(e,t,n){this.ind.push(e,t,n)}anexar(e){let t=this.vertices,n=(e,t)=>{for(let n=0;n<t.length;n++)e.push(t[n])};n(this.pos,e.pos),n(this.nor,e.nor),n(this.uv,e.uv),n(this.uvd,e.uvd),n(this.dob,e.dob),n(this.cor,e.cor),n(this.si,e.si),n(this.sw,e.sw);for(let n of e.ind)this.ind.push(n+t)}espelhada(){let t=new e;t.pos=this.pos.map((e,t)=>t%3==0?-e:e),t.nor=this.nor.map((e,t)=>t%3==0?-e:e),t.uv=this.uv.slice(),t.uvd=this.uvd.slice(),t.dob=this.dob.slice(),t.cor=this.cor.slice(),t.si=this.si.map((e,t)=>t%4<2?Cd[e]:e),t.sw=this.sw.slice();for(let e=0;e<this.ind.length;e+=3)t.ind.push(this.ind[e],this.ind[e+2],this.ind[e+1]);return t}comEspelho(){let t=new e;return t.anexar(this),t.anexar(this.espelhada()),t}geometria(){let e=new on;return e.setAttribute(`position`,new L(this.pos,3)),e.setAttribute(`normal`,new L(this.nor,3)),e.setAttribute(`uv`,new L(this.uv,2)),e.setAttribute(`uvDobra`,new L(this.uvd,2)),e.setAttribute(`dobra`,new L(this.dob,1)),e.setAttribute(`color`,new L(this.cor,3)),e.setAttribute(`skinIndex`,new Ut(this.si,4)),e.setAttribute(`skinWeight`,new L(this.sw,4)),e.setIndex(this.ind),e.computeBoundingBox(),e.computeBoundingSphere(),e}},Nf=new W,Pf=new W,Ff=new W,If=new W;function Lf(e,t,n,r,i={}){let a=t.length,o=t[0].length,s=[],c=0;for(let e=0;e<a;e++){let r=[];for(let s=0;s<o;s++){let l=n?(s+1)%o:Math.min(o-1,s+1),u=n?(s-1+o)%o:Math.max(0,s-1);Nf.subVectors(t[e][l].p,t[e][u].p);let d=Math.min(a-1,e+1),f=Math.max(0,e-1);if(Pf.subVectors(t[d][s].p,t[f][s].p),Ff.crossVectors(Pf,Nf),Ff.lengthSq()<1e-18){let n=e===0?1:e-1;Nf.subVectors(t[n][l].p,t[n][u].p),Ff.crossVectors(Pf,Nf)}Ff.normalize();let p=i.centros?i.centros[e]:i.centro;p&&(c+=If.subVectors(t[e][s].p,p).dot(Ff)>=0?1:-1),r.push(Ff.clone())}s.push(r)}let l=i.inverter?c>=0:c<0,u=e.vertices,d=n?o+1:o;for(let c=0;c<a;c++)for(let a=0;a<d;a++){let u=a%o,d=t[c][u],f=s[c][u];l&&f.negate();let p=n&&a===o?i.uFechamento??1:d.u;e.vert(d.p,f,p,d.v,d.osso,d.cor??r,d.ud??0,d.vd??0,d.dobra??0),l&&f.negate()}for(let t=0;t<a-1;t++)for(let n=0;n<d-1;n++){if(i.pular?.(t,n))continue;let r=u+t*d+n,a=r+1,o=r+d,s=o+1;l?(e.tri(r,a,o),e.tri(a,s,o)):(e.tri(r,o,a),e.tri(a,o,s))}}function Rf(e,t){return Math.sign(e)*Math.abs(e)**+t}var zf=class{caminho;secao;osso;sIni;sFim;q={c:new W,t:new W,ex:new W,ey:new W};constructor(e,t,n,r,i){this.caminho=e,this.secao=t,this.osso=n,this.sIni=r,this.sFim=i}ponto(e,t,n,r){let i=this.caminho(e,this.q),a=this.secao(e),o=2/a.e,s=Math.cos(t),c=Math.sin(t),l=(a.rx+n)*Rf(s,o),u=((c>=0?a.ryP:a.ryN)+n)*Rf(c,o);return r.copy(i.c).addScaledVector(i.ex,l).addScaledVector(i.ey,u)}normal(e,t,n){let r=.002,i=this.ponto(e,t+r,0,new W),a=this.ponto(e,t-r,0,new W),o=this.ponto(Math.min(this.sFim,e+r),t,0,new W),s=this.ponto(Math.max(this.sIni,e-r),t,0,new W);Nf.subVectors(i,a),Pf.subVectors(o,s),n.crossVectors(Pf,Nf).normalize();let c=this.caminho(e,this.q);return n.dot(If.subVectors(i,c.c))<0&&n.negate(),n}pontoNormal(e,t,n,r){this.ponto(e,t,0,r);let i=this.normal(e,t,new W);return r.addScaledVector(i,n)}anguloVoltadoPara(e,t){let n=this.caminho(e,this.q);return Math.atan2(t.dot(n.ey),t.dot(n.ex))}perimetro(e){let t=0,n=new W,r=new W;this.ponto(e,0,0,r);for(let i=1;i<=48;i++)this.ponto(e,i/48*Math.PI*2,0,n),t+=n.distanceTo(r),r.copy(n);return t}};function Bf(e,t,n){let r=n.thIni!==void 0&&n.thFim!==void 0,i=n.volta,a=r?i+1:i,o=n.thIni??0,s=r?(n.thFim-o)/i:Math.PI*2/i,c=t.perimetro((n.passos[0]+n.passos[n.passos.length-1])/2),l=r?c*Math.abs(n.thFim-o)/(Math.PI*2):c,u=n.escalaDobra??.12,d=n.desloc??0,f=[],p=[],m={c:new W,t:new W,ex:new W,ey:new W},h=n.osso??(e=>t.osso(e)),g=(e,r,c)=>{let f=[];t.caminho(e,m);let g=m.c.clone(),_=m.t.clone();for(let p=0;p<a;p++){let a=o+p*s,m=n.relevo?n.relevo(e,a):0,v=t.ponto(e,a,d+m,new W);r!==1&&v.sub(g).multiplyScalar(r).add(g),c!==0&&v.addScaledVector(_,c);let y=p/i*l;f.push({p:v,u:y,v:e+c,osso:h(e),ud:y/u,vd:e/u,dobra:n.dobra?Math.min(1,Math.max(0,n.dobra(e,a))):0})}return p.push(g.clone().addScaledVector(_,c)),f},_=(e,t,n)=>{let r=[];for(let i=1;i<=5;i++){let a=i/5*(Math.PI/2)*.985;r.push(g(e,Math.cos(a),n*t*Math.sin(a)))}return r};if(n.tampaIni!==void 0&&!r){let e=_(n.passos[0],n.tampaIni,-1).reverse(),t=p.splice(0).reverse();f.push(...e),p.push(...t)}for(let e of n.passos)f.push(g(e,1,0));n.tampaFim!==void 0&&!r&&f.push(..._(n.passos[n.passos.length-1],n.tampaFim,1)),Lf(e,f,!r,n.cor,{uFechamento:l,centros:p})}function Vf(e,t,n){let r=Math.max(1,Math.ceil(Math.abs(t-e)/n));return Array.from({length:r+1},(n,i)=>e+(t-e)*i/r)}function Hf(...e){let t=e.flat().sort((e,t)=>e-t),n=[];for(let e of t)(!n.length||e-n[n.length-1]>1e-5)&&n.push(e);return n}function Uf(e,t,n,r,i){let a=new W().subVectors(t,e),o=a.length();a.divideScalar(o);let s=new W().subVectors(n,t),c=s.length();s.divideScalar(c);let l=Math.min(r,o*.45,c*.45),u=t.clone().addScaledVector(a,-l),d=t.clone().addScaledVector(s,l),f=[0],p=(e,n)=>{let r=(1-e)*(1-e),i=2*(1-e)*e,a=e*e;return n.set(0,0,0).addScaledVector(u,r).addScaledVector(t,i).addScaledVector(d,a)},m=new W,h=new W;p(0,h);for(let e=1;e<=32;e++)p(e/32,m),f.push(f[e-1]+m.distanceTo(h)),h.copy(m);let g=f[32],_=o-l,v=_+g,y=v+(c-l),b=i.clone().normalize();return{caminho:(n,r)=>{if(n<=_)r.c.copy(e).addScaledVector(a,n),r.t.copy(a);else if(n>=v)r.c.copy(d).addScaledVector(s,n-v),r.t.copy(s);else{let e=n-_,i=1;for(;i<32&&f[i]<e;)i++;let a=(i-1+(e-f[i-1])/Math.max(1e-9,f[i]-f[i-1]))/32;p(a,r.c),r.t.subVectors(t,u).multiplyScalar(2*(1-a)).addScaledVector(new W().subVectors(d,t),2*a).normalize()}return r.ex.copy(b).addScaledVector(r.t,-b.dot(r.t)).normalize(),r.ey.crossVectors(r.ex,r.t).normalize(),r},total:y,sJunta:_+g/2,sCantoIni:_,sCantoFim:v}}function Wf(e){return t=>{let n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let r=0;for(;r<n-2&&e[r+1][0]<t;)r++;let i=e[r][0],a=e[r+1][0],o=(t-i)/(a-i),s=e[Math.max(0,r-1)][1],c=e[r][1],l=e[r+1][1],u=e[Math.min(n-1,r+2)][1],d=o*o,f=d*o;return .5*(2*c+(-s+l)*o+(2*s-5*c+4*l-u)*d+(-s+3*c-3*l+u)*f)}}function Gf(e){let t=Wf(e.map(e=>[e[0],e[1]])),n=Wf(e.map(e=>[e[0],e[2]])),r=Wf(e.map(e=>[e[0],e[3]])),i=Wf(e.map(e=>[e[0],e[4]]));return e=>({rx:t(e),ryP:n(e),ryN:r(e),e:i(e)})}function Kf(e,t,n,r,i,a,o=!1){let s=t.length,c=t.map((e,n)=>{let r=t[o?(n+1)%s:Math.min(s-1,n+1)],i=t[o?(n-1+s)%s:Math.max(0,n-1)];return new W().subVectors(r,i).normalize()}),l=Math.abs(c[0].y)<.9?new W(0,1,0):new W(1,0,0),u=[],d=[],f=0,p=o?s+1:s;for(let e=0;e<p;e++){let a=e%s;e>0&&(f+=t[a].distanceTo(t[(e-1)%s]));let o=c[a],p=l.clone().addScaledVector(o,-l.dot(o)).normalize();l=p.clone();let m=new W().crossVectors(o,p),h=[];for(let e=0;e<r;e++){let o=e/r*Math.PI*2;h.push({p:t[a].clone().addScaledVector(p,Math.cos(o)*n).addScaledVector(m,Math.sin(o)*n),u:e/r*n*Math.PI*2,v:f,osso:i(a)})}u.push(h),d.push(t[a])}Lf(e,u,!0,a,{uFechamento:n*Math.PI*2,centros:d})}function qf(e,t,n,r,i,a){let o=t.length,s=t.map((e,n)=>new W().subVectors(t[Math.min(o-1,n+1)],t[Math.max(0,n-1)]).normalize()),c=Math.abs(s[0].y)<.9?new W(0,1,0):new W(1,0,0),l=[],u=[],d=0;for(let e=0;e<o;e++){e>0&&(d+=t[e].distanceTo(t[e-1]));let a=s[e],o=c.clone().addScaledVector(a,-c.dot(a)).normalize();c=o.clone();let f=new W().crossVectors(a,o),p=[];for(let a=0;a<r;a++){let s=a/r*Math.PI*2;p.push({p:t[e].clone().addScaledVector(o,Math.cos(s)*n[e]).addScaledVector(f,Math.sin(s)*n[e]),u:a/r*n[e]*Math.PI*2,v:d,osso:i(e)})}l.push(p),u.push(t[e])}Lf(e,l,!0,a,{uFechamento:n[0]*Math.PI*2,centros:u})}function Jf(e,t,n,r,i,a,o,s){let c=[];for(let e=0;e<=a;e++){let s=-Math.PI/2+e/a*Math.PI,l=[];for(let c=0;c<i;c++){let u=c/i*Math.PI*2,d=t.clone().addScaledVector(n[0],Math.cos(s)*Math.cos(u)*r[0]).addScaledVector(n[2],Math.cos(s)*Math.sin(u)*r[2]).addScaledVector(n[1],Math.sin(s)*r[1]);l.push({p:d,u:c/i*.1,v:e/a*.1,osso:o})}c.push(l)}Lf(e,c,!0,s,{uFechamento:.1,centro:t})}function Yf(e,t,n,r,i,a,o,s,c=4){let l=2/c,u=[];for(let e=0;e<=a;e++){let s=-Math.PI/2+e/a*Math.PI,c=[];for(let u=0;u<i;u++){let d=u/i*Math.PI*2,f=Rf(Math.cos(s),l),p=t.clone().addScaledVector(n[0],f*Rf(Math.cos(d),l)*r[0]).addScaledVector(n[2],f*Rf(Math.sin(d),l)*r[2]).addScaledVector(n[1],Rf(Math.sin(s),l)*r[1]);c.push({p,u:u/i*.1,v:e/a*.1,osso:o})}u.push(c)}Lf(e,u,!0,s,{uFechamento:.1,centro:t})}function Xf(e,t,n,r,i,a,o,s){let c=n.clone().normalize(),l=new W(1,0,0);Math.abs(c.x)>.9&&l.set(0,1,0),l.addScaledVector(c,-l.dot(c)).normalize();let u=new W().crossVectors(c,l),d=i/2,f=Math.min(r*.25,i*.45);Lf(e,[[r*.02,d],[r*.55,d],[r-f,d],[r-f*.3,d-f*.3],[r,d-f],[r,-d+f*.5],[r-f*.5,-d],[r*.02,-d]].map(([e,n])=>{let i=[];for(let s=0;s<a;s++){let d=s/a*Math.PI*2;i.push({p:t.clone().addScaledVector(l,Math.cos(d)*e).addScaledVector(u,Math.sin(d)*e).addScaledVector(c,n),u:.5+.5*Math.cos(d)*(e/r),v:.5+.5*Math.sin(d)*(e/r),osso:o})}return i}),!0,s,{centro:t,uFechamento:1})}function Zf(e){return e<.12?jf(q.bacia,q.lombar,kf(-.02,.12,e)):e<.42?jf(q.lombar,q.peito,kf(.14,.32,e)):jf(q.peito,q.pescoco,kf(.53,.6,e))}function Qf(){let{pose:e}=Df(),t=new W(0,1,0).applyQuaternion(e.q[q.bacia]),n=[e.p[q.bacia].clone().addScaledVector(t,-.2),e.p[q.bacia].clone(),e.p[q.lombar].clone(),e.p[q.peito].clone(),e.p[q.pescoco].clone(),e.p[q.cabeca].clone()],r=[-.2];for(let e=1;e<n.length;e++)r.push(r[e-1]+n[e].distanceTo(n[e-1]));let i=(e,t)=>{let i=0;for(;i<n.length-2&&r[i+1]<e;)i++;let a=(e-r[i])/(r[i+1]-r[i]);return t.copy(n[i]).lerp(n[i+1],a)},a=new W,o=new W,s=new W(1,0,0);return(e,t)=>(i(e,t.c),i(e+.05,a),i(e-.05,o),t.t.subVectors(a,o).normalize(),t.ex.copy(s).addScaledVector(t.t,-s.dot(t.t)).normalize(),t.ey.crossVectors(t.ex,t.t).normalize(),t)}function $f(e,t,n,r,i,a){let{pose:o}=Df(),s=o.p[e],c=o.p[t],l=o.p[n],u=Uf(s,c,l,r,new W(1,0,0).applyQuaternion(o.q[e])),d=new W().subVectors(c,s).normalize(),f=new W().subVectors(l,c).normalize(),p=new W().subVectors(d,f).normalize();return{forma:new zf(u.caminho,Gf(i(u.sJunta,u.total)),a(u.sJunta,u.total),-.08,u.total+.05),sJunta:u.sJunta,total:u.total,convexo:p,concavo:p.clone().negate(),u1:d,u2:f}}var ep=null;function tp(){if(ep)return ep;let{pose:e}=Df(),t=Qf(),n=new zf(t,Gf([[-.1,.13,.05,.085,3],[-.085,.165,.082,.118,2.7],[-.05,.181,.098,.13,2.4],[0,.181,.104,.122,2.3],[.06,.171,.101,.11,2.3],[.12,.161,.097,.1,2.3],[.17,.155,.095,.097,2.3]]),Zf,-.1,.17),r=new zf(t,Gf([[0,.187,.115,.129,2.4],[.05,.181,.112,.119,2.4],[.12,.17,.108,.108,2.4],[.18,.167,.11,.104,2.5],[.25,.173,.118,.104,2.6],[.33,.18,.125,.108,2.7],[.4,.182,.121,.11,2.7],[.455,.176,.107,.104,2.6],[.495,.158,.09,.092,2.5],[.525,.118,.073,.078,2.3],[.548,.079,.063,.065,2.1],[.57,.066,.058,.058,2]]),Zf,0,.57),i=$f(q.bracoE,q.antebracoE,q.maoE,.075,(e,t)=>[[-.02,.057,.056,.056,2.1],[.04,.058,.058,.056,2.1],[.12,.054,.053,.052,2],[.2,.05,.049,.049,2],[e-.03,.047,.047,.047,2],[e+.03,.047,.047,.047,2],[e+.1,.045,.044,.044,2],[e+.17,.04,.038,.038,2],[t-.035,.036,.034,.034,2],[t,.033,.031,.031,2]],(e,t)=>n=>n<.05?jf(q.peito,q.bracoE,kf(-.07,.05,n)):n<e+.09?jf(q.bracoE,q.antebracoE,kf(e-.07,e+.07,n)):n<t-.02?[q.antebracoE,q.antebracoE,0]:jf(q.antebracoE,q.maoE,kf(t-.02,t+.03,n))),a=$f(q.coxaE,q.canelaE,q.peE,.09,(e,t)=>[[-.03,.09,.088,.088,2.1],[.05,.09,.089,.09,2.1],[.15,.084,.083,.084,2.1],[.28,.072,.07,.07,2],[e-.05,.063,.061,.061,2],[e+.04,.061,.06,.059,2],[e+.14,.058,.062,.055,2],[t-.22,.05,.051,.048,2],[t-.14,.041,.041,.04,2],[t,.036,.036,.036,2]],(e,t)=>n=>n<.07?jf(q.bacia,q.coxaE,kf(-.06,.07,n)):n<e+.09?jf(q.coxaE,q.canelaE,kf(e-.07,e+.07,n)):n<t-.03?[q.canelaE,q.canelaE,0]:jf(q.canelaE,q.peE,kf(t-.03,t+.03,n))),o=e.p[q.pescoco],s=e.p[q.cabeca].clone().addScaledVector(new W(0,1,0).applyQuaternion(e.q[q.cabeca]),.05),c=new W().subVectors(s,o),l=c.length();c.normalize();let u=new W(1,0,0),d=new zf((e,t)=>(t.c.copy(o).addScaledVector(c,e),t.t.copy(c),t.ex.copy(u).addScaledVector(c,-u.dot(c)).normalize(),t.ey.crossVectors(t.ex,t.t),t),Gf([[-.05,.06,.062,.062,2],[.06,.053,.057,.058,2],[l,.05,.055,.056,2]]),e=>jf(q.pescoco,q.cabeca,kf(.04,.14,e)),-.05,l),f=t=>({p:e.p[t].clone(),q:e.q[t].clone()});return ep={camisa:r,calca:n,braco:i,perna:a,pescoco:d,mao:f(q.maoE),pe:f(q.peE),cabeca:f(q.cabeca),canela:f(q.canelaE)},ep}function np(e,t,n,r,i=new W){return i.set(t,n,r).applyQuaternion(e.q).add(e.p)}var rp={alta:{alta:!0,volta:26,voltaTronco:44,passo:.02,voltaFina:6},media:{alta:!1,volta:8,voltaTronco:12,passo:.075,voltaFina:4}},ip=class{detalhe;centro=new Map;esquerda=new Map;constructor(e){this.detalhe=e}c(e){let t=this.centro.get(e);return t||this.centro.set(e,t=new Mf),t}e(e){let t=this.esquerda.get(e);return t||this.esquerda.set(e,t=new Mf),t}cor(e){return this.detalhe.alta&&e!==`rigido`&&e!==`colete`&&e!==`borracha`?[1,1,1]:ap[e]}},ap={camisa:Of(Wd.mescla,.62),calca:Of(Wd.marinho),faixaLaranja:Of(Wd.laranja),faixaRefletiva:Of(Wd.refletivo),logo:Of(Wd.logo),pele:Of(Wd.pele),mao:[1,1,1],coturno:Of(Wd.couro),borracha:Of(Wd.borracha),casco:[1,1,1],rigido:Of(Wd.rigido),viseira:Of(Wd.viseira),tiras:Of(Wd.tira),colete:Of(Wd.rigido),coleteTiras:Of(Wd.tira),tecido:[1,1,1]},op={c:new W,t:new W,ex:new W,ey:new W};function sp(e,t,n,r=new W){let i=e.caminho(t,op);return r.copy(i.ex).multiplyScalar(Math.cos(n)).addScaledVector(i.ey,Math.sin(n))}function cp(e,t,n){let r=e.secao(t),i=Math.max(-1,Math.min(1,n/r.rx));return Math.acos(Math.sign(i)*Math.abs(i)**(r.e/2))}function lp(e,t){let n=e.detalhe;Bf(e.c(`calca`),t.calca,{volta:n.voltaTronco,passos:Vf(-.1,.17,n.passo),cor:e.cor(`calca`),tampaIni:0,dobra:(e,t)=>Af(e-.03,.05)*Math.max(0,Math.sin(t))*.9+Af(e+.06,.04)*Math.max(0,Math.sin(t))*.5});let r=Ud.faixaTronco,i=(Ud.faixa.laranja*2+Ud.faixa.cinza)/2;Bf(e.c(`camisa`),t.camisa,{volta:n.voltaTronco,passos:Hf(Vf(0,.57,n.passo),n.alta?[r-i,r+i]:[]),cor:e.cor(`camisa`),dobra:(e,t)=>Af(e-.15,.05)*Math.max(0,Math.sin(t))*.75+Af(e-.43,.04)*Math.max(0,Math.abs(Math.cos(t))-.55)*1.2+Af(e-.1,.05)*Math.max(0,-Math.sin(t))*.35}),up(e,t.camisa,r,n.voltaTronco,.0012)}function up(e,t,n,r,i){let{laranja:a,cinza:o}=Ud.faixa,s=a+o/2,c=[[n-s,n-o/2,`faixaLaranja`],[n-o/2,n+o/2,`faixaRefletiva`],[n+o/2,n+s,`faixaLaranja`]];for(let[n,a,o]of c)Bf(t===tp().camisa?e.c(o):e.e(o),t,{volta:r,passos:e.detalhe.alta?[n,(n+a)/2,a]:[n,a],cor:e.cor(o),desloc:i})}function dp(e,t){let n=t.camisa,r=e.cor(`camisa`),i=.22,a=.548,o=[],s=[];for(let e=0;e<=34;e++){let t=Math.PI/2+i+e/34*(Math.PI*2-2*i),r=Math.max(0,Math.sin(t)),c=.584-r*r*.008,l=.522-.034*r**3,u=[];for(let e=0;e<=3;e++)u.push([a+(c-a)*e/3,.001]);u.push([c+.0025,.0035]);let d=e=>.0048+.0032*Math.min(1,Math.max(0,(e-.53)/.03));for(let e=0;e<=5;e++){let t=c-(c-l)*e/5;u.push([t,d(t)+.0012])}for(let e=5;e>=1;e--){let t=c-(c-l)*e/5;u.push([t,d(t)-.0012])}for(let e=3;e>=0;e--)u.push([a+(c-a)*e/3-(e===3?.002:0),.0034]);let f=[],p=[],m=0,h=null;u.forEach(([r,i])=>{let a=n.pontoNormal(r,t,i,new W);h&&(m+=a.distanceTo(h)),h=a,f.push({p:a,u:e/34*.45,v:m,osso:Zf(r)}),p.push(new Zt(i*20,r))}),o.push(f),s.push(p)}let c=e.c(`camisa`);Lf(c,o,!0,r,{uFechamento:.45});for(let[e,t]of[[0,1],[34,-1]]){let n=s[e],i=Re.triangulateShape(n,[]),a=o[e],l=new W().subVectors(o[Math.min(34,e+1)][0].p,o[Math.max(0,e-1)][0].p).normalize().multiplyScalar(-t),u=a.map(e=>c.vert(e.p,l,e.u,e.v,e.osso,r));for(let[e,t,n]of i){let r=a[e].p;new W().subVectors(a[t].p,r).cross(new W().subVectors(a[n].p,r)).dot(l)>=0?c.tri(u[e],u[t],u[n]):c.tri(u[e],u[n],u[t])}}}function fp(e,t){let n=t.camisa,r=e.cor(`camisa`),i=[];for(let e=0;e<=8;e++){let t=.43+e/8*(.556-.43),r=[];for(let e=0;e<=3;e++){let i=-.0165+e/3*.033,a=cp(n,t,i),o=e===0||e===3?6e-4:.0019;r.push({p:n.pontoNormal(t,a,o,new W),u:i+.0165,v:t,osso:Zf(t)})}i.push(r)}Lf(e.c(`camisa`),i,!1,r,{centro:n.ponto(.5,Math.PI/2,-.05,new W)});for(let t of[.522,.478]){let i=Math.PI/2,a=n.normal(t,i,new W),o=n.pontoNormal(t,i,.0034,new W),s=new W(1,0,0),c=new W().crossVectors(a,s).normalize();Jf(e.c(`camisa`),o,[s,a,c],[.0056,.0017,.0056],12,4,Zf(t),r)}}function pp(e,t){let n=t.camisa,r=Ud.logo,i=r.largura/r.proporcao,a=r.altura-i/2,o=r.lateral-r.largura/2,s=[];for(let e=0;e<=4;e++){let t=a+e/4*i,c=[];for(let i=0;i<=16;i++){let a=cp(n,t,o+i/16*r.largura);c.push({p:n.pontoNormal(t,a,9e-4,new W),u:i/16,v:e/4,osso:Zf(t)})}s.push(c)}Lf(e.c(`logo`),s,!1,e.cor(`logo`),{centro:n.ponto(r.altura,Math.PI/2,-.08,new W)})}function mp(e,t,n){let r=new W;return(i,a)=>(sp(e.forma,i,a,r),Af(i-e.sJunta,t)*(n+(1-n)*Math.max(0,r.dot(e.concavo))))}function hp(e,t){let n=e.detalhe,r=t.braco,i=Ud.faixaManga,a=(Ud.faixa.laranja*2+Ud.faixa.cinza)/2,o=mp(r,.065,.25);Bf(e.e(`camisa`),r.forma,{volta:n.volta,passos:Hf(Vf(-.02,r.total-.028,n.passo),n.alta?[i-a,i+a]:[]),cor:e.cor(`camisa`),tampaIni:.05,dobra:(e,t)=>o(e,t)+Af(e-.02,.05)*.25}),up(e,r.forma,i,n.volta,.0012),n.alta&&Bf(e.e(`camisa`),r.forma,{volta:56,passos:Vf(r.total-Ud.punho,r.total+.002,.009),cor:e.cor(`camisa`),desloc:.0024,relevo:(e,t)=>7e-4*Math.cos(t*28)*kf(r.total-Ud.punho,r.total-Ud.punho+.006,e)*(1-kf(r.total-.006,r.total,e))})}function gp(e,t){let n=e.detalhe,r=t.perna,i=mp(r,.075,.2),a=new W(0,1,0),o=new W;Bf(e.e(`calca`),r.forma,{volta:n.volta,passos:Vf(-.03,r.total,n.passo),cor:e.cor(`calca`),tampaIni:.05,dobra:(e,t)=>(sp(r.forma,e,t,o),i(e,t)+Af(e-.05,.06)*Math.max(0,o.dot(a))*.9+Af(e-(r.total-.21),.04)*.55)})}function _p(e,t){let n=e.detalhe;Bf(e.c(`pele`),t.pescoco,{volta:Math.max(10,Math.round(n.volta*.6)),passos:Vf(-.05,t.pescoco.sFim,.03),cor:e.cor(`pele`)})}function vp(e){let t=tp();lp(e,t),hp(e,t),gp(e,t),e.detalhe.alta&&(dp(e,t),fp(e,t),pp(e,t),_p(e,t))}var yp=[.95,.5],bp=Of(`#1c1c1e`),xp=Of(`#45484c`),Sp=Of(`#202123`);function Cp(e,t,n,r){return Math.min(t*r,(1-t)*r,(1-Math.abs(e))*(n/2))}function wp(e,t,n){return n*(1-kf(t*.65,t*1.05,e))*kf(0,t*.25,e)}function Tp(e,t,n,r,i,a,o,s){let c=s.cor??e.cor(t),l=[],u=[],d=[],f=new W,p=0;for(let t=0;t<=o;t++){let n=t/o,m=[],h=[],g=[];for(let t=0;t<=a;t++){let o=t/a*2-1,{s:l,th:u,d}=i.onde(o,n),_=r.pontoNormal(l,u,d,new W),[v,y]=i.uv?i.uv(o,n):yp,b=i.osso(l);m.push({p:_,u:v,v:y,osso:b}),s.espuma&&h.push({p:r.pontoNormal(l,u,d-.0045,new W),u:yp[0],v:yp[1],osso:b,cor:e.detalhe.alta?bp:c}),g.push(r.pontoNormal(l,u,s.afastamentoBorda??.003,new W)),f.add(r.ponto(l,u,-.03,new W)),p++}l.push(m),u.push(h),d.push(g)}if(f.divideScalar(p),Lf(n,l,!1,c,{centro:f}),s.espuma&&Lf(n,u,!1,c,{centro:f}),!s.borda)return;let m=[];for(let e=0;e<=a;e++)m.push([0,e,1,e]);for(let e=1;e<=o;e++)m.push([e,a,e,a-1]);for(let e=a-1;e>=0;e--)m.push([o,e,o-1,e]);for(let e=o-1;e>=1;e--)m.push([e,0,e,1]);let h=[[],[],[],[]],g=new W;for(let[e,t,n,r]of m){let i=l[e][t],a=d[e][t];g.subVectors(i.p,l[n][r].p).normalize(),[i.p.clone(),i.p.clone().lerp(a,.3).addScaledVector(g,.0016),i.p.clone().lerp(a,.7).addScaledVector(g,.0012),a.clone()].forEach((e,t)=>h[t].push({p:e,u:yp[0],v:yp[1],osso:i.osso}))}Lf(n,h,!0,c,{centro:f,uFechamento:yp[0]})}function Ep(e,t,n,r,i,a,o,s=.0042){let c=n.normal(r,i,new W);Xf(t,n.pontoNormal(r,i,a,new W),c,s,.0024,e.detalhe.alta?14:6,o,e.detalhe.alta?xp:e.cor(`rigido`))}function Dp(e,t,n,r,i,a,o,s){let c=e=>s?s.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t,s[0]):e,l=c(n),u=Math.max(c(n+r),l+.008),d=s?[l,...s.filter(e=>e>l+1e-6&&e<u-1e-6),u]:[n,n+r/2,n+r];if(Bf(e.e(`tiras`),t,{volta:e.detalhe.volta,passos:d,cor:e.cor(`tiras`),desloc:i,osso:o,tampaIni:.003,tampaFim:.003}),!e.detalhe.alta)return;let f=n+r/2,p=t.normal(f,a,new W),m=t.pontoNormal(f,a+.18,i+.0022,new W),h=t.caminho(f,{c:new W,t:new W,ex:new W,ey:new W}),g=new W().crossVectors(p,h.t).normalize();Yf(e.e(`tiras`),m,[g,p,h.t.clone()],[.026,.0018,r*.46],12,4,o(f),Sp,4)}function Op(e,t){let n=e.detalhe.alta,r=t.camisa,i=(e,t,n,r)=>kf(0,1,Math.min(t/n,(1-t)/n,(1-Math.abs(e))/r,1)),a=1.22;Tp(e,`colete`,e.c(`colete`),r,{onde(e,t){let n=Math.abs(e),r=.279+.03*n**1.6,o=r+t*(.506+.036*kf(.1,.5,n)-.012*kf(.75,1,n)-r),s=e*.2,c=t*.24,l=.017;l+=wp(Cp(e,t,.4,.24),.014,.0042),l+=.008*Math.exp(-((s/.018)**2))*kf(.1,.4,t),l+=.01*Math.exp(-(((Math.abs(s)-.085)/.05)**2+((c-.15)/.06)**2));let u=Math.abs(Math.abs(s)*.9-(c-.13));return c>.13&&c<.2&&Math.abs(s)<.07&&(l+=.0028*(1-kf(.004,.008,u))),l-=.0028*Math.exp(-(((c-.115)/.006)**2))*(1-kf(.1,.16,Math.abs(s))),l-=.006*(1-i(e,t,.05,.035)),{s:o,th:Math.PI/2+e*a,d:l}},uv:(e,t)=>[.1+(e+1)/2*.39,t],osso:Zf},n?40:8,n?30:5,{espuma:n,borda:n}),Tp(e,`colete`,e.c(`colete`),r,{onde(e,t){let n=.305+.02*e*e,r=n+t*(.53+.008*(1-e*e)-n),a=.013+.005*Math.exp(-((e/.1)**2))+.004*Math.exp(-(((Math.abs(e)-.5)/.2)**2)-((t-.5)/.35)**2);return a+=wp(Cp(e,t,.33,.22),.013,.0038),a-=.005*(1-i(e,t,.06,.05)),{s:r,th:-Math.PI/2-e*1,d:a}},uv:(e,t)=>[.1+(e+1)/2*.39,t],osso:Zf},n?30:6,n?20:4,{espuma:n,borda:n});let o=t.braco,s=new W(.55,.85,.05).normalize(),c=o.forma.anguloVoltadoPara(.03,s),l=jf(q.peito,q.bracoE,.6),u=jf(q.peito,q.bracoE,.9);for(let[t,r,a,s,d]of[[-.03,.08,1.35,l,.0135],[.062,.14,1.12,u,.0105]])Tp(e,`colete`,e.e(`colete`),o.forma,{onde(e,n){let o=t+n*(r-t),s=d+.006*Math.exp(-((e/.5)**2)-((n-.45)/.4)**2);return s+=wp(Cp(e,n,a*.12,r-t),.008,.0026),s-=.005*(1-i(e,n,.1,.08)),{s:o,th:c+e*a,d:s}},osso:()=>s},n?20:5,n?12:3,{espuma:!1,borda:n});if(!n)return;for(let t of[-1,1])Ep(e,e.e(`colete`),o.forma,.072,c+t*.85,.0175,u);Ep(e,e.e(`colete`),o.forma,.072,c,.0195,u),Bf(e.e(`coleteTiras`),r,{volta:14,passos:[.293,.311,.329],thIni:-Math.PI/2+1-.06,thFim:Math.PI/2-a+.06,cor:e.cor(`coleteTiras`),desloc:.0035});let d=.02,f=r.pontoNormal(.311,d,.0064,new W),p=r.normal(.311,d,new W),m=new W(0,1,0),h=new W().crossVectors(m,p).normalize();Yf(e.e(`colete`),f,[h,p,m],[.019,.0034,.015],14,5,Zf(.311),e.cor(`colete`),4),Ep(e,e.e(`colete`),r,.3,Math.PI/2-a+.08,.0175,Zf(.3)),Ep(e,e.e(`colete`),r,.52,Math.PI/2-a*.55,.019,Zf(.52))}function kp(e,t){let n=e.detalhe,r=n.alta,i=t.braco,a=i.sJunta,o=i.forma.anguloVoltadoPara(a,i.convexo),s=Vf(-.02,i.total-.028,n.passo),c=(e,t)=>s.reduce((n,r)=>(t<0?r<=e:r>=e)&&Math.abs(r-e)<Math.abs(n-e)?r:n,t<0?-1:9),l=(e,t)=>s.filter(n=>n>=c(e,-1)-1e-6&&n<=c(t,1)+1e-6),u=e=>i.forma.osso(e);if(Bf(e.e(`tiras`),i.forma,{volta:n.volta,passos:r?l(a-.085,a+.15):[a-.085,a+.15],cor:e.cor(`tiras`),desloc:.0055,tampaIni:.005,tampaFim:.005}),Tp(e,`rigido`,e.e(`rigido`),i.forma,{onde(e,t){let n=a-.065+t*.125,r=.012+.008*Math.exp(-((e/.55)**2)-((t-.42)/.3)**2);return r+=wp(Cp(e,t,.15,.125),.007,.0022),r-=.005*(1-kf(0,1,Math.min(t/.1,(1-t)/.1,(1-Math.abs(e))/.1,1))),{s:n,th:o+e*1.1,d:r}},uv:(e,t)=>[.755+(e+1)/2*.14,t*.5],osso:u},r?16:5,r?12:3,{espuma:r,borda:r,afastamentoBorda:.006}),Tp(e,`rigido`,e.e(`rigido`),i.forma,{onde(e,t){let n=a+.035+t*.105,r=.0095+.0028*Math.exp(-((e/.2)**2));return r+=wp(Cp(e,t,.11,.105),.006,.002),r-=.004*(1-kf(0,1,Math.min(t/.1,(1-t)/.1,(1-Math.abs(e))/.1,1))),{s:n,th:o+e*.92,d:r}},uv:(e,t)=>[.755+(e+1)/2*.14,.5+t*.5],osso:u},r?12:4,r?10:3,{espuma:r,borda:r,afastamentoBorda:.006}),!r)return;for(let t of[-1,1])Ep(e,e.e(`rigido`),i.forma,a+.045,o+t*.82,.0155,u(a+.045));let d=new W(1,0,0);for(let t of[a-.082,a+.122])Dp(e,i.forma,t,.022,.0085,i.forma.anguloVoltadoPara(t,d),u,s)}function Ap(e,t){let n=e.detalhe,r=n.alta,i=t.perna,a=i.sJunta,o=e=>e<a-.03?jf(q.coxaE,q.canelaE,kf(a-.075,a-.03,e)):[q.canelaE,q.canelaE,0],s=e=>i.forma.anguloVoltadoPara(e,i.convexo),c=Vf(-.03,i.total,n.passo);if(r&&Tp(e,`tiras`,e.e(`tiras`),i.forma,{onde(e,t){let n=a-.095+t*.32,r=1.42-.3*kf(.35,.9,t),i=.0065+.0035*Math.exp(-((e/.7)**2));return i-=.004*(1-kf(0,1,Math.min(t/.05,(1-t)/.05,(1-Math.abs(e))/.06,1))),{s:n,th:s(n)+e*r,d:i}},osso:o},18,22,{espuma:!1,borda:!0,afastamentoBorda:.002,cor:e.cor(`tiras`)}),Tp(e,`rigido`,e.e(`rigido`),i.forma,{onde(e,t){let n=a-.075+t*.15,r=.0135+.0075*Math.exp(-((e/.65)**2)-((t-.5)/.32)**2);return r+=wp(Cp(e,t,.15,.15),.008,.0025),r-=.005*(1-kf(0,1,Math.min(t/.08,(1-t)/.08,(1-Math.abs(e))/.08,1))),{s:n,th:s(n)+e*1.15,d:r}},uv:(e,t)=>[.505+(e+1)/2*.24,t*.5],osso:o},r?18:5,r?16:4,{espuma:r,borda:r,afastamentoBorda:.008}),Tp(e,`rigido`,e.e(`rigido`),i.forma,{onde(e,t){let n=a+.05+t*.165,r=1.02-.12*t,i=.0105+.0036*Math.exp(-((e/.16)**2));return i+=wp(Cp(e,t,.13,.165),.007,.0022),i-=.0045*(1-kf(0,1,Math.min(t/.07,(1-t)/.07,(1-Math.abs(e))/.08,1))),{s:n,th:s(n)+e*r,d:i}},uv:(e,t)=>[.505+(e+1)/2*.24,.5+t*.5],osso:o},r?14:4,r?16:4,{espuma:r,borda:r,afastamentoBorda:.0065}),!r)return;for(let t of[-1,1])Ep(e,e.e(`rigido`),i.forma,a+.06,s(a+.06)+t*.92,.0165,o(a+.06));let l=new W(1,0,0),u=e=>i.forma.anguloVoltadoPara(e,l);Dp(e,i.forma,a-.128,.028,.0062,u(a-.11),o,c),Dp(e,i.forma,a+.115,.028,.0062,u(a+.13),o,c),Dp(e,i.forma,a+.19,.024,.0062,u(a+.2),o,c)}function jp(e){let t=tp();Op(e,t),kp(e,t),Ap(e,t)}var Mp=Math.PI/180;function Np(e,t){let n=e.detalhe,r=t.cabeca,i=[q.cabeca,q.cabeca,0],a=[q.viseira,q.viseira,0],o=Ad,s=new W(o.centro[0],o.centro[1],o.centro[2]),c=(e,t,n=new W)=>n.set(Math.cos(t)*Math.sin(e),Math.sin(t),Math.cos(t)*Math.cos(e)),l=(e,t)=>jd(e,t)+o.queixeira*kf(.3,.92,Math.cos(e))*kf(-.2,-.7,Math.sin(t)),u=e=>o.borda*Mp,d=(e,t,n)=>c(e,t).multiplyScalar(l(e,t)+n).add(s),f=e=>np(r,e.x,e.y,e.z),p=f(s),m=e=>e.clone().applyQuaternion(r.q),h=(e,t)=>[(e+Math.PI)/(Math.PI*2),(t+Math.PI/2)/Math.PI],g={phi:o.janela.phi*Mp,psiC:o.janela.psiCentro*Mp,psi:o.janela.psi*Mp},_=(e,t)=>(e/g.phi)**4+((t-g.psiC)/g.psi)**4,v=(e,t=1)=>{let n=Math.cos(e),r=Math.sin(e),i=(n**4+r**4)**-.25;return[i*n*g.phi*t,g.psiC+i*r*g.psi*t]},y=n.alta?88:16,b=n.alta?36:7,x=[],S=[];for(let e=0;e<=b;e++){let t=[],r=[],a=e/b;for(let e=0;e<y;e++){let o=-Math.PI+e/y*Math.PI*2,s=u(o)+a**.92*(90*Mp-u(o)),c=n.alta&&_(o,s)<1;if(c){let e=o/g.phi,t=(s-g.psiC)/g.psi,n=(e**4+t**4)**-.25;o=n*e*g.phi,s=g.psiC+n*t*g.psi}r.push(c);let[l,p]=h(o,s);t.push({p:f(d(o,s,0)),u:e===0?0:l,v:p,osso:i})}S.push(t),x.push(r)}if(Lf(e.c(`casco`),S,!0,e.cor(`casco`),{centro:p,uFechamento:1,pular:(e,t)=>{let n=(t+1)%y;return x[e][t]&&x[e][n]&&x[e+1][t]&&x[e+1][n]}}),!n.alta){let t=[];for(let e=0;e<=2;e++){let n=[];for(let t=0;t<12;t++){let[r,a]=v(t/12*Math.PI*2,e===0?.02:e/2);n.push({p:f(d(r,a,.003)),u:0,v:0,osso:i})}t.push(n)}Lf(e.c(`viseira`),t,!0,e.cor(`viseira`),{centro:p});return}let C=Of(`#1d1d1e`),w=Of(`#24190f`),T=e.cor(`borracha`),E=(e,t,n)=>-.16*l(e,t)-.012*(1-n*n),D=[];for(let e=0;e<=5;e++){let t=e===0?.02:e/5,n=[];for(let e=0;e<40;e++){let[r,a]=v(e/40*Math.PI*2,t*1.04),o=kf(.62,.95,t);n.push({p:f(d(r,a,E(r,a,t))),u:0,v:0,osso:i,cor:[w[0]+(C[0]-w[0])*o,w[1]+(C[1]-w[1])*o,w[2]+(C[2]-w[2])*o]})}D.push(n)}Lf(e.c(`borracha`),D,!0,T,{centro:p});let O=[0,.5,1].map(e=>{let t=[];for(let n=0;n<40;n++){let[r,a]=v(n/40*Math.PI*2,1+.04*e);t.push({p:f(d(r,a,-.002+e*E(r,a,1))),u:0,v:0,osso:i,cor:C})}return t});Lf(e.c(`borracha`),O,!0,T,{centro:f(d(0,g.psiC,-.06)),inverter:!0});let k=[];for(let e=0;e<48;e++){let[t,n]=v(e/48*Math.PI*2);k.push(f(d(t,n,.001)))}Kf(e.c(`borracha`),k,.0056,n.voltaFina,()=>i,T,!0);let A=[[13,-5e-4],[12,.0035],[10,.0068],[6.5,.0088],[3,.0082],[.8,.0052],[-.6,8e-4],[-1.2,-.0045],[-.8,-.009]].map(([e,t])=>{let n=[];for(let r=0;r<72;r++){let a=r/72*Math.PI*2;n.push({p:f(d(a,u(a)+e*Mp,t)),u:r/72*.95,v:e*.0026,osso:i})}return n});Lf(e.c(`borracha`),A,!0,T,{centro:p,uFechamento:.95});let j=[];for(let e=0;e<=4;e++){let t=[];for(let n=0;n<48;n++){let r=n/48*Math.PI*2,a=u(r)+e/4*26*Mp;t.push({p:f(d(r,a,-.012-e/4*.01)),u:0,v:0,osso:i,cor:C})}j.push(t)}Lf(e.c(`borracha`),j,!0,T,{centro:p,inverter:!0});let M=(o.pivo.phi-1)*Mp,N=e=>(32-26*kf(30,o.pivo.phi,Math.abs(e)/Mp))*Mp,P=e=>(-34+26*kf(28,o.pivo.phi,Math.abs(e)/Mp)-2.6*Math.exp(-((e/(7*Mp))**2)))*Mp,F=[];for(let e=0;e<=8;e++){let t=[];for(let n=0;n<=44;n++){let r=-M+n/44*2*M,i=P(r)+e/8*(N(r)-P(r));t.push({p:f(d(r,i,.0058)),u:n/44,v:e/8,osso:a})}F.push(t)}Lf(e.c(`viseira`),F,!1,[1,1,1],{centro:p});let I=[[-2.6,.0062],[-2.2,.0098],[0,.0112],[.5,.0066]].map(([e,t])=>{let n=e===-2.6?-8.6:e===-2.2?-8.1:e,r=[];for(let e=0;e<=44;e++){let i=-M+2*Mp+e/44*2*(M-2*Mp),o=1+.4*(1-kf(.25,.9,Math.abs(i)/M)),s=N(i)+(n<0?n*o:n)*Mp,c=f(d(i,s,t));r.push({p:c,u:e/44*.42,v:(n+8.6)*.0026,osso:a})}return r});Lf(e.c(`borracha`),I,!1,T,{centro:p});let ee=(t,n,r,i,a,o,s)=>{let l=m(c(t,n));Xf(e.c(`rigido`),f(d(t,n,o)),l,r,i,24,s,a)};for(let t of[1,-1])ee(t*o.pivo.phi*Mp,o.pivo.psi*Mp,.0195,.0042,e.cor(`rigido`),.0095,a),ee(t*o.pivo.phi*Mp,o.pivo.psi*Mp,.005,.0018,Of(`#3c3f43`),.0125,a),ee(t*o.botao.phi*Mp,o.botao.psi*Mp,.0068,.0042,Of(`#d0201c`),.0012,i)}function Pp(e,t){let n=e.detalhe,r=t.pe,i=[q.peE,q.peE,0],a=new W(1,0,0).applyQuaternion(r.q),o=new W(0,1,0).applyQuaternion(r.q),s=new W(0,0,1).applyQuaternion(r.q),c=-.077,l=[[-.075,.02],[-.06,.045],[-.03,.056],[0,.056],[.04,.042],[.09,.014],[.14,-.006],[.185,-.02],[.215,-.031],[.235,-.041]],u=[.027,.036,.04,.041,.044,.049,.051,.047,.04,.031],d=l.map(([e,t],n)=>{let r=(t-c)/2;return[e,u[n],r,r,2.5]}),f=e=>{let t=0;for(;t<l.length-2&&l[t+1][0]<e;)t++;let n=Math.min(1,Math.max(0,(e-l[t][0])/(l[t+1][0]-l[t][0])));return(l[t][1]+(l[t+1][1]-l[t][1])*n+c)/2},p=e=>(t,n)=>(np(r,0,t,e(t),n.c),n.t.copy(o),n.ex.copy(a),n.ey.copy(s),n),m=new zf(p(f),Gf(d),()=>i,-.075,.235);Bf(e.e(`coturno`),m,{volta:n.alta?20:8,passos:Vf(-.075,.235,n.alta?.016:.08),cor:e.cor(`coturno`),tampaIni:.006,tampaFim:.01});let h=e=>kf(-.005,.02,e)*(1-kf(.06,.085,e)),g=new zf(p(e=>-.0915+.0035*h(e)),e=>{let t=m.secao(Math.min(.235,Math.max(-.075,e))),n=.0145-.0035*h(e);return{rx:t.rx+.0045,ryP:n,ryN:n,e:5}},()=>i,-.08,.24);Bf(e.e(`borracha`),g,{volta:n.alta?20:8,passos:Vf(-.078,.238,n.alta?.016:.1),cor:e.cor(`borracha`),tampaIni:.004,tampaFim:.006});let _=t.canela,v=new W(0,-1,0).applyQuaternion(_.q),y=new W(1,0,0).applyQuaternion(_.q),b=r.p,x=new zf((e,t)=>(t.c.copy(b).addScaledVector(v,e),t.t.copy(v),t.ex.copy(y).addScaledVector(v,-y.dot(v)).normalize(),t.ey.crossVectors(t.ex,t.t).normalize(),t),Gf([[-.03,.041,.05,.05,2.2],[.02,.042,.049,.053,2.2],[.08,.043,.047,.055,2.2],[.14,.047,.05,.057,2.2],[.19,.051,.054,.06,2.2],[.205,.052,.055,.061,2.2]]),e=>e<.08?jf(q.peE,q.canelaE,kf(-.01,.08,e)):[q.canelaE,q.canelaE,0],-.03,.205);if(Bf(e.e(`coturno`),x,{volta:n.alta?24:8,passos:Vf(-.03,.205,n.alta?.02:.12),cor:e.cor(`coturno`)}),!n.alta)return;let S=[];for(let e=0;e<28;e++)S.push(x.ponto(.2,e/28*Math.PI*2,.0022,new W));Kf(e.e(`coturno`),S,.0062,n.voltaFina,()=>[q.canelaE,q.canelaE,0],e.cor(`coturno`),!0);let C=[],w=Math.PI/2;for(let e of[.085,.055,.025]){let t=.36;C.push({l:m.pontoNormal(e,w-t,.0018,new W),r:m.pontoNormal(e,w+t,.0018,new W),nl:m.normal(e,w-t,new W),nr:m.normal(e,w+t,new W),osso:i})}for(let e of[.02,.055,.09,.125,.16,.19]){let t=.34;C.push({l:x.pontoNormal(e,w-t,.002,new W),r:x.pontoNormal(e,w+t,.002,new W),nl:x.normal(e,w-t,new W),nr:x.normal(e,w+t,new W),osso:x.osso(e)})}let T=(t,n,r,i,a)=>{let o=t.clone().add(n).multiplyScalar(.5).addScaledVector(r.clone().add(i).normalize(),.0028);Kf(e.e(`tiras`),[t,o,n],.0021,5,()=>a,e.cor(`tiras`))},E=(t,n,r)=>{let i=Math.abs(n.dot(o))<.8?o:s,a=new W().crossVectors(n,i).normalize(),c=new W().crossVectors(a,n).normalize();Jf(e.e(`rigido`),t.clone().addScaledVector(n,-6e-4),[a,n,c],[.0042,.0014,.0042],6,2,r,e.cor(`rigido`))};T(C[0].l,C[0].r,C[0].nl,C[0].nr,C[0].osso);for(let e=0;e<C.length;e++){let t=C[e];if(E(t.l,t.nl,t.osso),E(t.r,t.nr,t.osso),e+1<C.length){let n=C[e+1];T(t.l,n.r,t.nl,n.nr,t.osso),T(t.r,n.l,t.nr,n.nl,t.osso)}}}function Fp(e,t){let n=e.detalhe,r=t.mao,i=[q.maoE,q.maoE,0],a=new W(1,0,0).applyQuaternion(r.q),o=new W(0,1,0).applyQuaternion(r.q),s=new W(0,0,1).applyQuaternion(r.q),c=e=>.003*kf(-.01,.04,e),l=new zf((e,t)=>(np(r,0,e,c(e),t.c),t.t.copy(o),t.ex.copy(a),t.ey.copy(s),t),Gf([[-.035,.032,.026,.026,2.2],[-.012,.03,.023,.022,2.2],[.015,.037,.019,.017,2.4],[.045,.042,.017,.015,2.6],[.07,.043,.016,.0145,2.6],[.08,.041,.015,.014,2.6]]),e=>e<0?jf(q.antebracoE,q.maoE,kf(-.04,-.005,e)):i,-.035,.08);Bf(e.e(`mao`),l,{volta:n.alta?18:8,passos:Vf(-.035,.08,n.alta?.013:.06),cor:e.cor(`mao`),tampaFim:.008});let u=(e,t,n)=>np(r,e,t,n);if(!n.alta){Jf(e.e(`mao`),u(0,.07,-.03),[a,s,o],[.042,.03,.026],8,4,i,e.cor(`mao`));return}let d=.0305,f=(e,t)=>u(e,.065+d*Math.sin(t*Mp),-.03+d*Math.cos(t*Mp)),p=Of(`#2a2a2c`),m=[{x:.027,r:.0093,falanges:[.042,.025,.019]},{x:.009,r:.0097,falanges:[.046,.028,.02]},{x:-.0095,r:.0092,falanges:[.044,.026,.019]},{x:-.027,r:.0082,falanges:[.034,.02,.017]}];for(let t of m){let n=[],r=10;n.push({p:f(t.x,r),ang:r});for(let e of t.falanges)r+=e/d*(180/Math.PI),n.push({p:f(t.x*(1-.04*n.length),r),ang:r});let c=[u(t.x,.058,-.002)],l=[t.r];for(let e=0;e<n.length-1;e++){let r=n[e].p,i=n[e+1].p,a=1-.06*e;for(let e of[0,.25,.5,.75])c.push(r.clone().lerp(i,e)),l.push(t.r*a*(e===0?1.07:e===.5?.97:1))}c.push(n[n.length-1].p.clone()),l.push(t.r*.86),qf(e.e(`mao`),c,l,9,()=>i,e.cor(`mao`)),Jf(e.e(`mao`),c[c.length-1],[a,o,s],[t.r*.86,t.r*.86,t.r*.86],9,4,i,e.cor(`mao`));for(let r=0;r<2;r++){let a=n[r].p,o=n[r+1].p,s=a.clone().lerp(o,.5),c=new W().subVectors(o,a).normalize(),l=u(t.x,.065,-.03),d=s.clone().sub(l);d.addScaledVector(c,-d.dot(c)).normalize();let f=new W().crossVectors(c,d).normalize(),m=a.distanceTo(o);Yf(e.e(`rigido`),s.clone().addScaledVector(d,t.r*.92),[f,d,c],[t.r*.62,.0022,m*.32],10,4,i,p,3)}}let h=[u(.034,.008,-.004),u(.041,.03,-.024),u(.044,.048,-.056),u(.034,.068,-.059),u(.022,.08,-.055)];qf(e.e(`mao`),h,[.0112,.0108,.0104,.0098,.0092],9,()=>i,e.cor(`mao`)),Jf(e.e(`mao`),h[h.length-1],[a,o,s],[.0092,.0092,.0092],9,4,i,e.cor(`mao`)),Yf(e.e(`rigido`),u(0,.064,.0172),[a,s,o],[.037,.0032,.0075],16,5,i,p,3);for(let t of m)Yf(e.e(`rigido`),u(t.x,.071,.0145),[a,s,o],[.0072,.0042,.0075],10,5,i,p,2.6);Yf(e.e(`mao`),u(0,.032,.0185),[a,s,o],[.03,.0028,.018],14,5,i,e.cor(`mao`),3),Yf(e.e(`mao`),u(0,.007,.0232),[a,s,o],[.03,.0026,.0085],12,4,i,e.cor(`mao`),4),Yf(e.e(`rigido`),u(.032,.007,.019),[s,a,o],[.0035,.0055,.0075],8,4,i,p,3)}function Ip(e){let t=tp();Np(e,t),Pp(e,t),Fp(e,t),jp(e)}var Lp={camisa:`tecido`,calca:`tecido`,faixaLaranja:`tecido`,faixaRefletiva:`tecido`,logo:null,pele:null,mao:`mao`,coturno:`rigido`,borracha:`rigido`,casco:`casco`,rigido:`rigido`,viseira:`rigido`,tiras:`rigido`,colete:`colete`,coleteTiras:null,tecido:`tecido`},Rp=[`camisa`,`calca`,`tecido`,`faixaLaranja`,`faixaRefletiva`,`logo`,`pele`,`mao`,`coturno`,`borracha`,`casco`,`rigido`,`colete`,`tiras`,`coleteTiras`,`viseira`];function zp(e){let t=new ip(rp[e]);vp(t),Ip(t);let n=new Map,r=t=>{let r=e===`alta`?t:Lp[t];if(!r)return null;let i=n.get(r);return i||n.set(r,i=new Mf),i},i=[];for(let[e,n]of t.centro)i.push({papel:e,peca:n});for(let[e,n]of t.esquerda)i.push({papel:e,peca:n}),i.push({papel:e,peca:n.espelhada()});e===`alta`&&Gp(i);for(let e of i)r(e.papel)?.anexar(e.peca);let a=new Map,o=0,s=0;for(let e of Rp){let t=n.get(e);if(!t||t.triangulos===0)continue;let r=t.geometria();r.name=`condutor:${e}`,a.set(e,r),o+=t.triangulos,(e===`colete`||e===`coleteTiras`)&&(s+=t.triangulos)}return{qualidade:e,porPapel:a,triangulos:o,triangulosColete:s}}var Bp=new Map;function Vp(e){let t=Bp.get(e);return t||(t={geo:zp(e),usos:0},Bp.set(e,t)),t.usos++,t.geo}function Hp(e){let t=Bp.get(e);if(t&&(t.usos--,t.usos<=0)){for(let e of t.geo.porPapel.values())e.dispose();Bp.delete(e)}}var Up=new Set([`camisa`,`calca`,`faixaLaranja`,`faixaRefletiva`,`logo`,`pele`,`mao`,`coturno`,`tiras`,`coleteTiras`]),Wp=new Set([`faixaLaranja`,`faixaRefletiva`,`logo`,`viseira`]);function Gp(e){let t=.03,n=.04,r=new Map,i=(e,n,r)=>`${Math.floor(e/t)},${Math.floor(n/t)},${Math.floor(r/t)}`;e.forEach((e,t)=>{if(Wp.has(e.papel))return;let n=e.peca.pos;for(let e=0;e<n.length;e+=3){let a=i(n[e],n[e+1],n[e+2]),o=r.get(a);o||r.set(a,o=[]),o.push({g:t,x:n[e],y:n[e+1],z:n[e+2]})}}),e.forEach((e,i)=>{if(!Up.has(e.papel))return;let{pos:a,cor:o}=e.peca;for(let e=0;e<a.length;e+=3){let s=a[e],c=a[e+1],l=a[e+2],u=Math.floor(s/t),d=Math.floor(c/t),f=Math.floor(l/t),p=n*n;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let a=r.get(`${u+e},${d+t},${f+n}`);if(a)for(let e of a){if(e.g===i)continue;let t=(e.x-s)**2+(e.y-c)**2+(e.z-l)**2;t<p&&(p=t)}}let m=Math.min(1,Math.max(0,(Math.sqrt(p)-.003)/.037)),h=.45+.55*m*m*(3-2*m);o[e]*=h,o[e+1]*=h,o[e+2]*=h}})}function Kp(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function qp(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Jp(e,t,n,r,i=!0){let a=new _e(e,t,n,Dt,Jt);return a.wrapS=a.wrapT=i?Te:Ae,a.magFilter=ct,a.minFilter=Ge,a.generateMipmaps=!0,a.anisotropy=8,r&&(a.colorSpace=M),a.needsUpdate=!0,a}function Yp(e,t,n,r,i=!0){let a=new Uint8Array(t*n*4),o=(r,a)=>i?e[(a+n)%n*t+(r+t)%t]:e[Math.min(n-1,Math.max(0,a))*t+Math.min(t-1,Math.max(0,r))];for(let e=0;e<n;e++)for(let n=0;n<t;n++){let i=-(o(n+1,e)-o(n-1,e))*r,s=-(o(n,e+1)-o(n,e-1))*r,c=Math.hypot(i,s,1),l=(e*t+n)*4;a[l]=(i/c*.5+.5)*255,a[l+1]=(s/c*.5+.5)*255,a[l+2]=(1/c*.5+.5)*255,a[l+3]=255}return a}function Xp(){let e=new Float32Array(16384);for(let t=0;t<128;t++)for(let n=0;n<128;n++){let r=Math.floor(t/16),i=n+r%2*8,a=i%16/16-.5,o=t%16/16-.5,s=1-qp(.28,.48,Math.abs(a)*1.1+Math.abs(o)*.9);s+=.18*Math.abs(Math.sin(i/16*Math.PI*4+Math.abs(o)*3)),e[t*128+n]=s}return Jp(Yp(e,128,128,2.2),128,128,!1)}function Zp(){let e=Kp(9198),t=new Float32Array(65536);for(let n=0;n<5200;n++){let n=Math.floor(e()*256),r=Math.floor(e()*256),i=3+Math.floor(e()*10),a=(e()<.5?-1:1)*(8+e()*22);for(let e=0;e<i;e++){let o=Math.sin(e/i*Math.PI);t[r*256+(n+e)%256]+=a*o}}let n=new Uint8Array(262144);for(let r=0;r<65536;r++){let i=152+t[r]+(e()-.5)*9;n[r*4]=Math.max(0,Math.min(255,i-1)),n[r*4+1]=Math.max(0,Math.min(255,i)),n[r*4+2]=Math.max(0,Math.min(255,i+2)),n[r*4+3]=255}return Jp(n,256,256,!0)}function Qp(){let e=Kp(42),t=new Float32Array(4096);for(let n=0;n<64;n++)for(let r=0;r<64;r++)t[n*64+r]=.5+.5*Math.sin((r+n)/8*Math.PI*2)+(e()-.5)*.25;return Jp(Yp(t,64,64,1.4),64,64,!1)}function $p(){let e=Kp(7),t=[];for(let n=0;n<220;n++)t.push([e()*128,e()*128]);let n=new Float32Array(16384);for(let r=0;r<128;r++)for(let i=0;i<128;i++){let a=1e9,o=1e9;for(let[e,n]of t){let t=Math.abs(i-e),s=Math.abs(r-n);t>64&&(t=128-t),s>64&&(s=128-s);let c=t*t+s*s;c<a?(o=a,a=c):c<o&&(o=c)}n[r*128+i]=qp(0,3.2,Math.sqrt(o)-Math.sqrt(a))+(e()-.5)*.15}return Jp(Yp(n,128,128,1.1),128,128,!1)}function em(){let e=new Float32Array(4096);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=Math.abs(Math.sin(n/4*Math.PI)),i=Math.abs(Math.sin(t/4*Math.PI)),a=(Math.floor(n/4)+Math.floor(t/4))%2==0;e[t*64+n]=a?r*.8+.2:i*.8+.2}return Jp(Yp(e,64,64,1.6),64,64,!1)}function tm(){let e=Kp(58),t=new Float32Array(4096),n=58*Math.PI/180;for(let r=0;r<64;r++)for(let i=0;i<64;i++){let a=i*Math.cos(n)+r*Math.sin(n);t[r*64+i]=Math.abs(Math.sin(a/3.2*Math.PI))**.6+(e()-.5)*.12}return Jp(Yp(t,64,64,1.8),64,64,!1)}function nm(){let e=Kp(15292),t=new Uint8Array(16384);for(let n=0;n<4096;n++){let r=175+e()*80;t[n*4]=t[n*4+1]=t[n*4+2]=r,t[n*4+3]=255}for(let n=0;n<420;n++){let n=Math.floor(e()*64),r=(Math.floor(e()*64)*64+n)*4;t[r]=t[r+1]=t[r+2]=60+e()*40}return Jp(t,64,64,!1)}function rm(){let e=new Float32Array(16384),t=Math.PI*2;for(let n=0;n<128;n++)for(let r=0;r<128;r++){let i=r/128,a=n/128,o=Math.sin(t*(3*a+.22*Math.sin(t*(i+.3*Math.sin(t*a))))),s=Math.sin(t*(5*a+.35*Math.sin(t*2*i)+.1)),c=Math.sin(t*(2*i+.5*Math.sin(t*2*a)));e[n*128+r]=(.5+.5*o)**1.6*.75+(.5+.5*s)**2*.35+c*.08}return Jp(Yp(e,128,128,7),128,128,!1)}function im(e,t,n,r,i,a,o){let s=Math.cos(o),c=Math.sin(o),l=(e-n)*s+(t-r)*c,u=-(e-n)*c+(t-r)*s,d=Math.max(0,Math.abs(l)-(i-a)/2);return Math.hypot(d,u)-a/2}function am(e,t,n){let r=Math.abs(e),i=Math.abs(t),a=Math.sqrt(3)/2;return Math.max(r*a+i*.5,i)-n*a}function om(e,t,n,r){let i=Math.sqrt(3)/2*n,a=Math.round(t/i),o=1;for(let s of[a-1,a,a+1]){let a=(s%2+2)%2*(n/2),c=Math.round((e-a)/n);for(let l of[c-1,c,c+1])o=Math.min(o,am(e-(l*n+a),t-s*i,r))}return o}function sm(e,t){if(e>=.1&&e<.495){let n=((e-.1)/.39*2-1)*.2,r=t*.24,i=Math.abs(n),a=1;i>.026&&i<.13-.25*Math.max(0,r-.1)&&r>.024&&r<.142&&(a=Math.min(a,om(i,r,.0078,.0026)));for(let e=0;e<3;e++)a=Math.min(a,im(i,r,.112+e*.021,.152+e*.012,.03,.0068,1.05));return a=Math.min(a,im(i,r,.032,.17,.04,.006,Math.PI/2-.25)),a}if(e>=.5&&e<.75){let n=(e-.505)/.24*2-1;if(t<.5){let e=n*.075,r=t*.3;return Math.abs(n)>.72||r<.022||r>.128?1:om(e,r,.0135,.0047)}let r=n*.065,i=(t-.5)*.33,a=1;for(let e of[-.03,.03])for(let t=0;t<4;t++)a=Math.min(a,im(r,i,e,.03+t*.03,.02,.0058,Math.PI/2));return a}if(e>=.75&&e<.9){let n=(e-.755)/.14*2-1,r=n*.075;if(Math.abs(n)>.7)return 1;let i=.0165;if(t<.5){let e=t*.25;if(e<.02||e>.105)return 1;let n=Math.round(r/i),a=Math.abs(n)%2*i*.5,o=Math.round((e-a)/i);return Math.hypot(r-n*i,e-o*i-a)-.0034}let a=(t-.5)*.21;if(a<.02||a>.085||Math.abs(r)<.012)return 1;let o=Math.round(r/i),s=Math.round(a/i);return Math.hypot(r-o*i,a-s*i)-.003}return 1}var cm=[{x0:180,y0:92,x1:410,y1:172,w:32,curva:12},{x0:210,y0:140,x1:412,y1:228,w:32,curva:8},{x0:250,y0:270,x1:412,y1:240,w:30,curva:-14},{x0:215,y0:104,x1:362,y1:112,w:14,curva:-4}],lm=[{x0:168,y0:78,x1:400,y1:150,w:26,curva:14},{x0:198,y0:125,x1:410,y1:205,w:30,curva:10},{x0:262,y0:286,x1:408,y1:262,w:30,curva:-16},{x0:160,y0:62,x1:330,y1:62,w:16,curva:-6},{x0:232,y0:160,x1:300,y1:150,w:14,curva:-4}],um=[{x0:188,y0:100,x1:305,y1:98,w:12,curva:-5},{x0:298,y0:82,x1:352,y1:100,w:9,curva:-3},{x0:338,y0:122,x1:378,y1:130,w:6,curva:0},{x0:378,y0:164,x1:404,y1:178,w:6,curva:0},{x0:380,y0:236,x1:406,y1:250,w:6,curva:0}],dm=[{cx:318,cy:194,meioComp:30,meioLarg:16,angGraus:-10},{cx:318,cy:252,meioComp:18,meioLarg:7,angGraus:-6},{cx:210,cy:163,meioComp:22,meioLarg:8,angGraus:-4}];function fm(e){let t=(e.x0+e.x1)/2,n=(e.y0+e.y1)/2,r=e.x1-e.x0,i=e.y1-e.y0,a=Math.hypot(r,i)||1,o=t+-i/a*e.curva*2,s=n+r/a*e.curva*2,c=[];for(let t=0;t<=20;t++){let n=t/20,r=(1-n)*(1-n),i=2*(1-n)*n,a=n*n;c.push([r*e.x0+i*o+a*e.x1,r*e.y0+i*s+a*e.y1])}let l=c.map(e=>e[0]),u=c.map(e=>e[1]),d=e.w/2+2;return{pts:c,w:e.w,caixa:[Math.min(...l)-d,Math.min(...u)-d,Math.max(...l)+d,Math.max(...u)+d]}}function pm(e,t,n){let[r,i,a,o]=n.caixa;if(e<r||e>a||t<i||t>o)return 0;let s=1e9,c=0,l=n.pts.length-1;for(let r=0;r<l;r++){let[i,a]=n.pts[r],[o,u]=n.pts[r+1],d=o-i,f=u-a,p=Math.max(0,Math.min(1,((e-i)*d+(t-a)*f)/(d*d+f*f||1))),m=Math.hypot(e-i-d*p,t-a-f*p);m<s&&(s=m,c=(r+p)/l)}let u=n.w/2*(1-c)**.75;return 1-qp(u-.7,u+.7,s)}function mm(e,t,n){let r=n.angGraus*Math.PI/180,i=(e-n.cx)*Math.cos(r)+(t-n.cy)*Math.sin(r),a=-(e-n.cx)*Math.sin(r)+(t-n.cy)*Math.cos(r),o=Math.max(0,Math.abs(i)-(n.meioComp-n.meioLarg)),s=n.meioLarg*(i<0?1:1-.25*Math.min(1,i/n.meioComp));return 1-qp(s-.7,s+.7,Math.hypot(o,a))}var hm=cm.map(fm),gm=lm.map(fm),_m=um.map(fm);function vm(e,t){let n=Math.PI/180,r=Math.sin(t*n),i=Math.cos(t*n)*Math.cos(e*n),a=jd(e*n,t*n),o=Ad.foto;return[o.cx-a*i/o.mPorPx,o.cy-a*r/o.mPorPx]}var ym={grafite:[62,64,68],prata:[150,153,158],vermelho:[200,26,26],gota:[214,215,212]},bm=[0,0,0,0];function xm(e,t){let[n,r]=vm(e,t),i=0,a=0,o=0,s=0,c=(e,t)=>{t<=0||(i+=(e[0]-i)*t,a+=(e[1]-a)*t,o+=(e[2]-o)*t,s+=(1-s)*t)};if(n>150&&r>40&&r<305){for(let e of hm)c(ym.grafite,pm(n,r,e));for(let e of gm)c(ym.prata,pm(n,r,e));for(let e of _m)c(ym.vermelho,pm(n,r,e));for(let e of dm)c(ym.gota,mm(n,r,e))}return bm[0]=i,bm[1]=a,bm[2]=o,bm[3]=s*255,bm}function Sm(){let e=1024,t=new Uint8Array(e*512*4);for(let n=0;n<512;n++){let r=(n+.5)/512*180-90;if(!(r<-72))for(let i=e/2;i<e;i++){let a=xm((i+.5)/e*360-180,r);if(a[3]<=0)continue;let o=1023-i;for(let r of[i,o]){let i=(n*e+r)*4;t[i]=a[0],t[i+1]=a[1],t[i+2]=a[2],t[i+3]=a[3]}}}let n=Jp(t,e,512,!0,!1);return n.wrapS=Te,n}function Cm(){let e=1024,t=new Uint8Array(e*512*4);for(let n=0;n<512;n++)for(let r=0;r<e;r++){let i=sm((r+.5)/e,(n+.5)/512),a=Math.round(qp(-6e-4,6e-4,i)*255),o=(n*e+r)*4;t[o]=t[o+1]=t[o+2]=a,t[o+3]=255}return Jp(t,e,512,!1,!1)}var wm={piquet:Xp,mescla:Zp,sarja:Qp,couro:$p,trama:em,bordado:tm,contas:nm,dobras:rm,furacao:Cm,grafismo:Sm},Tm=new Map;function Em(e){let t=Tm.get(e);t||(t=wm[e](),Tm.set(e,t));let n=t.clone();return n.needsUpdate=!0,n}function Dm(e){if(typeof document>`u`)return null;let t=Math.max(8,Math.round(512*e.height/e.width)),n=document.createElement(`canvas`);n.width=512,n.height=t;let r=null;try{r=n.getContext(`2d`)}catch{r=null}if(!r)return null;r.drawImage(e,0,0,512,t);let i=r.getImageData(0,0,512,t).data,a=new Float32Array(512*t);for(let e=0;e<t;e++)for(let n=0;n<512;n++)a[(t-1-e)*512+n]=i[(e*512+n)*4+3]/255;let o=(e,n)=>{let r=new Float32Array(512*t),i=new Float32Array(512*t);for(let i=0;i<t;i++)for(let t=0;t<512;t++){let a=0;for(let r=-n;r<=n;r++)a+=e[i*512+Math.min(511,Math.max(0,t+r))];r[i*512+t]=a/(2*n+1)}for(let e=0;e<t;e++)for(let a=0;a<512;a++){let o=0;for(let i=-n;i<=n;i++)o+=r[Math.min(t-1,Math.max(0,e+i))*512+a];i[e*512+a]=o/(2*n+1)}return i},s=o(o(a,2),2),c=new Float32Array(512*t),l=58*Math.PI/180;for(let e=0;e<t;e++)for(let t=0;t<512;t++){let n=t*Math.cos(l)+e*Math.sin(l),r=Math.abs(Math.sin(n/2.6*Math.PI))**.7*.22;c[e*512+t]=Math.sqrt(s[e*512+t])+r*a[e*512+t]}return Jp(Yp(c,512,t,2.4,!1),512,t,!1,!1)}var Om=``+new URL(`logo-locks-preto-SrD-3Wbw.png`,import.meta.url).href,km={piquet:.012,mescla:.06,sarja:.009,couro:.03,trama:.006,bordado:.004,contas:.008};function Am(e,t,n){e.onBeforeCompile=e=>{e.uniforms.mapaDobras={value:t},e.uniforms.forcaDobras={value:n},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 uvDobra;
attribute float dobra;
varying vec2 vUvDobra;
varying float vDobra;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vUvDobra = uvDobra;
vDobra = dobra;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D mapaDobras;
uniform float forcaDobras;
varying vec2 vUvDobra;
varying float vDobra;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
#if defined( USE_NORMALMAP_TANGENTSPACE ) && ! defined( USE_TANGENT )
if ( vDobra > 0.002 ) {
  mat3 tbnDobra = getTangentFrame( - vViewPosition, normal, vUvDobra );
  vec3 nDobra = texture2D( mapaDobras, vUvDobra ).xyz * 2.0 - 1.0;
  nDobra.xy *= vDobra * forcaDobras;
  normal = normalize( tbnDobra * nDobra );
}
#endif`)},e.customProgramCacheKey=()=>`condutorDobras`}function jm(e){e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#ifdef USE_MAP
  vec4 grafismo = texture2D( map, vMapUv );
  diffuseColor.rgb = mix( diffuseColor.rgb, grafismo.rgb, grafismo.a );
#endif`)},e.customProgramCacheKey=()=>`condutorCascoGrafismo`}function Mm(e){return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`float raspao = pow( 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ), 3.0 );
diffuseColor.a = mix( diffuseColor.a, 0.85, raspao );
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`condutorViseira`,e}function Nm(e,t,n,r){let i=e.onBeforeCompile,a=e.customProgramCacheKey();e.onBeforeCompile=(a,o)=>{i.call(e,a,o),a.uniforms.freqGrao={value:t},a.uniforms.forcaGrao={value:n},a.uniforms.variaGrao={value:r},a.vertexShader=a.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPosGrao;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPosGrao = position;`),a.fragmentShader=a.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vPosGrao;
uniform float freqGrao;
uniform float forcaGrao;
uniform float variaGrao;
float hashGrao( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
float ruidoGrao( vec3 x ) {
  vec3 i = floor( x ); vec3 f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( mix( hashGrao( i ), hashGrao( i + vec3( 1, 0, 0 ) ), f.x ), mix( hashGrao( i + vec3( 0, 1, 0 ) ), hashGrao( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
              mix( mix( hashGrao( i + vec3( 0, 0, 1 ) ), hashGrao( i + vec3( 1, 0, 1 ) ), f.x ), mix( hashGrao( i + vec3( 0, 1, 1 ) ), hashGrao( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z );
}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp( roughnessFactor * ( 1.0 + variaGrao * ( ruidoGrao( vPosGrao * freqGrao * 0.18 ) - 0.5 ) ), 0.02, 1.0 );`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{
  vec3 pg = vPosGrao * freqGrao;
  float some = 1.0 - smoothstep( 0.35, 0.7, length( fwidth( pg ) ) );
  if ( some > 0.0 ) {
    float hg = ruidoGrao( pg ) * 0.7 + ruidoGrao( pg * 2.3 ) * 0.3;
    vec3 sx = dFdx( - vViewPosition );
    vec3 sy = dFdy( - vViewPosition );
    vec3 r1 = cross( sy, normal );
    vec3 r2 = cross( normal, sx );
    float det = dot( sx, r1 ) * faceDirection;
    vec3 grad = sign( det ) * ( dFdx( hg ) * r1 + dFdy( hg ) * r2 );
    normal = normalize( abs( det ) * normal - grad * forcaGrao * some );
  }
}`)},e.customProgramCacheKey=()=>`${a}|grao`}function Pm(e,t){return e.repeat.set(1/t,1/t),e}function Fm(e){let t=[],n=!0,r=(e,n)=>{let r=Em(e);return n&&Pm(r,n),t.push(r),r},i=new Map,a=[],o=(e,t)=>(e.name=`condutor:${t}`,a.push(e),e),s,c;if(e===`alta`){let e=r(`dobras`),a=o(new R({color:`#d2d2d2`,vertexColors:!0,map:r(`mescla`,km.mescla),normalMap:r(`piquet`,km.piquet),normalScale:new Zt(.6,.6),roughness:.88,sheen:.22,sheenRoughness:.6,sheenColor:new w(`#7c7c7c`)}),`camisa`);Am(a,e,.6);let l=o(new R({color:Wd.marinho,vertexColors:!0,normalMap:r(`sarja`,km.sarja),normalScale:new Zt(.45,.45),roughness:.82,sheen:.45,sheenRoughness:.6,sheenColor:new w(`#5a6a8c`)}),`calca`);Am(l,e,.9);let u=r(`trama`,km.trama);i.set(`camisa`,a),i.set(`calca`,l),i.set(`faixaLaranja`,o(new R({color:Wd.laranja,vertexColors:!0,roughness:.72,normalMap:u,normalScale:new Zt(.25,.25),emissive:`#ff5a00`,emissiveIntensity:.09,sheen:.3,sheenColor:new w(`#ffb070`)}),`faixaLaranja`)),i.set(`faixaRefletiva`,o(new R({color:Wd.refletivo,vertexColors:!0,metalness:.6,roughness:.34,roughnessMap:r(`contas`,km.contas),clearcoat:.35,clearcoatRoughness:.25,envMapIntensity:1.25}),`faixaRefletiva`));let d=o(new R({color:Wd.logo,roughness:.48,sheen:.5,sheenRoughness:.4,sheenColor:new w(`#555555`),alphaTest:.45,normalMap:r(`bordado`,km.bordado),normalScale:new Zt(.6,.6),polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),`logo`);Im(d,()=>n,e=>t.push(e)),i.set(`logo`,d),c=o(new R({color:Wd.pele,vertexColors:!0,roughness:.55,sheen:.25,sheenColor:new w(`#f0c0a0`)}),`pele`),i.set(`pele`,c),s=o(new R({color:Wd.luva,vertexColors:!0,roughness:.62,normalMap:u,normalScale:new Zt(.3,.3),sheen:.4,sheenColor:new w(`#3a3a3a`)}),`luva`),i.set(`coturno`,o(new R({color:Wd.couro,vertexColors:!0,roughness:.46,normalMap:r(`couro`,km.couro),normalScale:new Zt(.5,.5),clearcoat:.3,clearcoatRoughness:.42}),`coturno`)),i.set(`borracha`,o(new z({color:`#ffffff`,vertexColors:!0,roughness:.88,metalness:0,normalMap:r(`couro`,.012),normalScale:new Zt(.6,.6)}),`borracha`));let f=o(new R({color:`#ffffff`,vertexColors:!0,roughness:.4,metalness:0,clearcoat:.35,clearcoatRoughness:.3,alphaMap:r(`furacao`),alphaTest:.5}),`rigido`);Nm(f,900,4e-5,.12),i.set(`rigido`,f),i.set(`colete`,f),i.set(`viseira`,o(Mm(new R({color:`#f4f7fa`,roughness:.02,metalness:0,transparent:!0,opacity:.16,clearcoat:1,clearcoatRoughness:.01,specularIntensity:1,envMapIntensity:1.6,depthWrite:!1})),`viseira`));let p=o(new z({color:Wd.tira,vertexColors:!0,roughness:.86,metalness:0,normalMap:u,normalScale:new Zt(.5,.5)}),`tiras`);i.set(`tiras`,p),i.set(`coleteTiras`,p)}else{i.set(`tecido`,o(new z({vertexColors:!0,roughness:.85,metalness:0}),`tecido`));let e=o(new z({vertexColors:!0,roughness:.45,metalness:0}),`rigido`);i.set(`rigido`,e),i.set(`colete`,e),s=o(new z({color:Wd.luva,roughness:.65}),`luva`),c=o(new z({color:Wd.pele,roughness:.6}),`pele`)}let l=o(new z({color:`#a3a9b0`,roughness:.7,metalness:0,transparent:!0,opacity:.42,depthWrite:!1}),`fantasma`),u=o(new yt({colorWrite:!1}),`profundidade`),d=null,f=new Map;return{kit:{qualidade:e,porPapel:i,luva:s,pele:c,fantasma:l,profundidade:u,casco(t,n=!0){let i=new w(t).getHexString()+(n?`:g`:``),a=f.get(i);if(!a){let o=`#${new w(t).getHexString()}`,s;if(e===`alta`){let e=new R({color:o,roughness:.56,metalness:0,clearcoat:.22,clearcoatRoughness:.5});n&&(d??=r(`grafismo`),e.map=d,jm(e)),Nm(e,700,3e-5,.12),s=e}else s=new z({color:o,roughness:.55,metalness:0});s.name=`condutor:casco${i}`,a={m:s,usos:0},f.set(i,a)}return a.usos++,a.m},liberarCasco(e,t=!0){let n=new w(e).getHexString()+(t?`:g`:``),r=f.get(n);r&&(r.usos--,r.usos<=0&&(r.m.dispose(),f.delete(n)))}},usos:0,dispose(){n=!1;for(let e of a)e.dispose();for(let e of t)e.dispose();for(let e of f.values())e.m.dispose();f.clear(),i.clear()}}}function Im(e,t,n){if(e.visible=!1,typeof window>`u`||typeof Image>`u`||/jsdom/i.test(navigator.userAgent))return;let r=new Image;r.decoding=`async`,r.onload=()=>{if(!t())return;let i=new Bt(r);i.colorSpace=M,i.minFilter=Ge,i.anisotropy=8,i.needsUpdate=!0,n(i),e.map=i;let a=Dm(r);a&&(n(a),e.normalMap=a,e.normalScale.set(1,1)),e.visible=!0,e.needsUpdate=!0},r.src=Om}var Lm=new Map;function Rm(e){let t=Lm.get(e);return t||(t=Fm(e),Lm.set(e,t)),t.usos++,t.kit}function zm(e){let t=Lm.get(e);t&&(t.usos--,t.usos<=0&&(t.dispose(),Lm.delete(e)))}var Bm=Math.PI/180,Vm=.9,Hm=.65;function Um(e,t){return Math.min(t,Math.max(-t,Number.isFinite(e)?e:0))}function Wm(e){let t=Math.min(1,Math.max(0,e));return t*t*t*(t*(t*6-15)+10)}var Gm=new tt(new W(0,.45,.05),1.5);function Km(e={}){let t=Ca(e.qualidade),n=Vp(t),r=Rm(t),i=e.corCapacete??Wd.capacete,a=e.grafismoCapacete??!0,o=r.casco(i,a),s=e.luvas??!0,c=e.colete??!0,l=+!!e.viseiraAberta,u=l,f=!1,p=new He;p.name=`condutor`,p.userData.qualidade=t;let m=bd.map(e=>{let t=new lt;return t.name=`osso:${e}`,t});for(let e=0;e<xd;e++){let t=Nd[e];m[e].position.set(t[0],t[1],t[2]),Sd[e]<0?p.add(m[e]):m[Sd[e]].add(m[e])}let{inversas:h}=Df(),g=new Se(m,h.map(e=>e.clone())),_=new Map,v=new C;for(let[e,i]of n.porPapel){let n=e===`casco`?o:e===`mao`?s?r.luva:r.pele:r.porPapel.get(e);if(!n)continue;let a=new d(i,n);a.name=`condutor:${e}`,a.bind(g,v),a.boundingSphere=Gm.clone(),a.castShadow=e!==`viseira`,a.receiveShadow=t===`alta`,e===`viseira`&&(a.renderOrder=2),(e===`colete`||e===`coleteTiras`)&&(a.visible=c),p.add(a),_.set(e,a)}let y=(e,t,n)=>{let r=new He;return r.name=e,r.position.set(n[0],n[1],n[2]),m[t].add(r),r},b={pegadaEsquerda:y(`pegadaEsquerda`,q.maoE,Pd),pegadaDireita:y(`pegadaDireita`,q.maoD,Pd),apoioPeEsquerdo:y(`apoioPeEsquerdo`,q.peE,Id),apoioPeDireito:y(`apoioPeDireito`,q.peD,Id),solaEsquerda:y(`solaEsquerda`,q.peE,Fd),solaDireita:y(`solaDireita`,q.peD,Fd),topoCranio:y(`topoCranio`,q.cabeca,[0,.165,0])},x=lf(),S=Kd(),w=Array.from({length:xd},()=>new U);function T(){Sf(S,w);for(let e=0;e<xd;e++)m[e].quaternion.copy(w[e]);m[q.bacia].position.copy(S.p[q.bacia])}function E(){Tf(x),x.aberturaViseira=u*Ad.aberturaMax*Bm,bf(x,S),T()}E();let D=null,O=0,k=0,A=0,j=0,M=0,N=0,P=0,F=0,I=yd(),ee=`normal`,te=new C,ne=new U,re=new U,ie=new U,L=new U,ae=new U,oe=new U,se=new U,ce=new W,le=new W,ue=new W,de=new W,R=new W,fe=new W,pe=new W,me=new W,z=new W,he=new W,B=new W,ge=new W,_e=new W,ve=new W,ye=new W,be=new W;function xe(e,t){return t.setFromMatrixPosition(e.matrixWorld).applyMatrix4(te)}function Ce(e){let t=D,n=t.encaixes;t.raiz.updateWorldMatrix(!0,!0),te.copy(p.matrixWorld).invert(),p.matrixWorld.decompose(be,ne,ye),t.raiz.matrixWorld.decompose(be,re,ye),ie.copy(ne).invert().multiply(re),xe(n.guidaoEsquerdo,ce),xe(n.guidaoDireito,le),xe(n.pedaleiraEsquerda,ue),xe(n.pedaleiraDireita,de),R.subVectors(ce,le).normalize(),n.pedaleiraEsquerda.matrixWorld.decompose(be,L,ye),ae.copy(ne).invert().multiply(L),fe.copy(af).applyQuaternion(ae),pe.copy(rf).applyQuaternion(ae),me.copy(af).applyQuaternion(ie),z.copy(rf).applyQuaternion(ie);let r=Um(e.inclinacaoRad,Vm),i=Um(e.estercoRad,Hm),a=Number.isFinite(e.velocidadeMs)?Math.abs(e.velocidadeMs):0,o=Math.min(1,a/12),s=Wm(j),c=Math.sin(O*Math.PI*2*.24)*.5,l=Math.sin(O*Math.PI*2*.37+.6)*(.5+.7*o),d=(Math.sin(O*23.1)*.6+Math.sin(O*37.7+1.3)*.4)*.0018*o,f=Ld.bacia,m=()=>{x.baciaP.set(f[0]+Vd.baciaParaOLado*s+F*.55,f[1]-Vd.baciaDesce*s-F*.8+d+I.solavanco*.6,f[2]+I.avanco),x.baciaQ.setFromAxisAngle(nf,Ld.inclinacaoBacia*Bm).multiply(L.setFromAxisAngle(af,(Vd.rolagemBaciaGraus*s+l*.4)*Bm));let e=-.3*i+P;x.lombarQ.setFromAxisAngle(nf,(Ld.inclinacaoLombar+1.5*o+c*.4+I.respiraFundo*.5)*Bm+N*.6+I.inclina*.6-I.solavanco*1.5).multiply(L.setFromAxisAngle(rf,e*.4+I.giroTronco)).multiply(ae.setFromAxisAngle(af,.05*r-Vd.rolagemBaciaGraus*Bm*.6*s)),x.peitoQ.setFromAxisAngle(nf,(Ld.inclinacaoPeito+c*.3-I.respiraFundo*.6)*Bm+N*.4+I.inclina*.4).multiply(L.setFromAxisAngle(rf,e*.6)).multiply(ae.setFromAxisAngle(af,(-Vd.rolagemBaciaGraus*.4*s-l*.3)*Bm)),x.pescocoQ.setFromAxisAngle(nf,Ld.inclinacaoPescoco*Bm)};m(),x.aberturaViseira=u*Ad.aberturaMax*Bm;let h=-Um(.5*i+.3*r,.5)+I.olharEmVolta;x.cabecaQ.setFromAxisAngle(rf,h).multiply(L.setFromAxisAngle(af,-.45*r)).multiply(ae.setFromAxisAngle(nf,(Ld.olharParaBaixo+c*.5)*Bm+I.acenoPainel-I.inclina*.7+I.solavanco*1.2));for(let e=0;e<2;e++){let t=e===0?1:-1,n=x.maos[e];n.pegada.copy(e===0?ce:le),n.eixo.copy(R),n.polo.set(t*Rd[0],Rd[1],Rd[2]),n.extensao=20}let g=x.pes[1];g.ponto.copy(de),Cf(fe,pe,-1,Bd.bicoParaBaixo,Bd.bicoParaFora,g.orientacao),g.marco.set(Id[0],Id[1],Id[2]),g.polo.set(-zd[0],zd[1],zd[2]),Cf(fe,pe,1,Bd.bicoParaBaixo,Bd.bicoParaFora,oe),ge.set(Id[0],Id[1],Id[2]).applyQuaternion(oe).negate().add(ue);let _=x.pes[0];s>5e-4?(n.pedaleiraEsquerda.getWorldPosition(he),t.raiz.worldToLocal(he),B.set(he.x+Math.sign(he.x||1)*Vd.paraFora,0,he.z+Vd.paraFrente),t.raiz.localToWorld(B).applyMatrix4(te),Cf(me,z,1,Vd.bicoParaBaixo,Vd.bicoParaFora,se),_e.set(Fd[0],Fd[1],Fd[2]).applyQuaternion(se).negate().add(B),ve.copy(z).cross(me).normalize(),_.ponto.copy(ge).lerp(_e,s).addScaledVector(ve,.06*Math.sin(Math.PI*s)),_.orientacao.copy(oe).slerp(se,s)):(_.ponto.copy(ge),_.orientacao.copy(oe)),_.marco.set(0,0,0),_.polo.set(zd[0]+.15*s,zd[1]-.15*s,zd[2]),bf(x,S);for(let e=0;e<5;e++){let e=yf.esquerda+yf.direita,t=s>5e-4?yf.pernaEsquerda:0;if(e<3e-4&&t<3e-4)break;N=Math.min(.35,N+e*1.6),P=Um(P+(yf.direita-yf.esquerda)*2.2,.5),F=Math.min(.06,F+t*1.1),m(),bf(x,S)}T()}function we(e){let t=Math.exp(-e*1.5);N*=t,P*=t,F*=t}let Te=[],Ee=new Map;function De(e){if(e&&Te.length===0)for(let[e,t]of _){Ee.set(t,t.material);let n=new d(t.geometry,r.profundidade);n.name=`condutor:profundidade:${e}`,n.bind(g,v),n.boundingSphere=Gm.clone(),n.visible=t.visible,n.renderOrder=0,p.add(n),Te.push(n),t.material=r.fantasma,t.renderOrder=1,t.castShadow=!1}else if(!e&&Te.length){for(let e of Te)e.removeFromParent();Te=[];for(let[e,t]of _)t.material=Ee.get(t)??t.material,t.renderOrder=e===`viseira`?2:0,t.castShadow=e!==`viseira`;Ee.clear()}}function Oe(e,t){Te.length?Ee.set(e,t):e.material=t}return{raiz:p,qualidade:t,marcadores:b,get triangulos(){return c?n.triangulos:n.triangulos-n.triangulosColete},get peNoChao(){return j},montarNa(e){if(!e.encaixes)throw Error(`Este modelo de veículo não tem encaixes para o condutor.`);D=e,e.encaixes.assento.add(p),p.position.set(0,0,0),p.quaternion.identity(),p.scale.set(1,1,1),Ce({velocidadeMs:1,inclinacaoRad:0,estercoRad:0,dt:0,ligado:!1})},desmontar(){p.removeFromParent(),D=null,j=M=A=0,k=0,E()},animar(e){if(f)return;let t=Math.min(Math.max(Number.isFinite(e.dt)?e.dt:0,0),.25);if(O+=t,u!==l&&(u+=(l-u)*(1-Math.exp(-t*9)),Math.abs(u-l)<.002&&(u=l),D||E()),!D)return;let n=Number.isFinite(e.velocidadeMs)?Math.abs(e.velocidadeMs):0;n<Vd.velocidadeParado?k+=t:k=0,k>Vd.segundosAtePorOPe&&(A=1),n>Vd.velocidadeRecolhe&&(A=0);let r=6.5,i=t;for(;i>1e-6;){let e=Math.min(i,1/120);M+=(r*r*(A-j)-2*r*M)*e,j+=M*e,j<0?(j=0,M=0):j>1&&(j=1,M=0),i-=e}we(t),I.passo(t,n,Number.isFinite(e.estercoRad)?e.estercoRad:0,k,ee,O),Ce(e)},definirCorCapacete(e,t){if(f)return;let n=t??a,s=r.casco(e,n);r.liberarCasco(i,a),i=e,a=n,o=s;let c=_.get(`casco`);c&&Oe(c,s)},definirLuvas(e){s=e;let t=_.get(`mao`);t&&Oe(t,s?r.luva:r.pele)},definirEstado(e){f||e===ee||(ee=e,De(e===`semSinal`))},definirViseira(e){l=+!!e},definirColete(e){c=e;for(let t of[`colete`,`coleteTiras`]){let n=_.get(t);n&&(n.visible=e)}for(let t of Te)(t.name.endsWith(`:colete`)||t.name.endsWith(`:coleteTiras`))&&(t.visible=e)},dispose(){if(!f){f=!0,De(!1),p.removeFromParent();for(let e of _.values())e.removeFromParent();_.clear(),g.dispose(),p.clear(),r.liberarCasco(i,a),zm(t),Hp(t),D=null}}}}var qm={alta:`./modelos/condutor/condutor-alta.glb`,media:`./modelos/condutor/condutor-media.glb`},Jm={pilotando:`pilotando`,parado:`parado_pe_no_chao`,olhar:`olhar_em_volta`,arrancada:`arrancada`,frenagem:`frenagem`,curvaEsquerda:`curva_esquerda`,curvaDireita:`curva_direita`,buraco:`buraco`,descer:`descer`,emPe:`em_pe`},Ym=Object.values(Jm),Xm={quadril:`quadril`,coluna:`coluna`,peito:`peito`,pescoco:`pescoco`,cabeca:`cabeca`,viseira:`viseira`};function Zm(e,t){return`${e}_${t}`}var Qm={pegada:e=>`pegada_${e}`,apoioPe:e=>`apoio_pe_${e}`,sola:e=>`sola_${e}`,topoCranio:`topo_cranio`},$m={corpo:`corpo`,colete:`colete`,protecoes:`protecoes`,capacete:`capacete`,viseira:`viseira_lente`},eh={casco:`capacete_casco`,viseira:`viseira`},th=.3,nh=.3,rh=-.884,ih=[.65,-.3,-.6],ah=[.18,.25,1],oh=.5,sh={velocidadeParado:.3,velocidadeRecolhe:.5,segundosAtePorOPe:.6,segundosAteOlhar:4,segundosAteDescer:3,aceleracao:.5,desaceleracao:.8,velocidadeMontar:1},ch={paraFora:.12,paraFrente:.07},lh={descer:2.5,buraco:.7},uh=new Map;function dh(e){return qm[e]}function fh(){let e=new Rl;return e.setMeshoptDecoder(Sa),e}function ph(e){let t=uh.get(e);if(!t){let n={usos:0,promessa:Promise.resolve(null)};n.promessa=fh().loadAsync(dh(e)).then(e=>(n.gltf=e,e)).catch(t=>{throw uh.get(e)===n&&uh.delete(e),t instanceof Error?t:Error(String(t))}),uh.set(e,n),t=n}let n=t;n.usos++;let r=!1;return{promessa:n.promessa,liberar(){r||(r=!0,n.usos--,n.usos<=0&&(uh.get(e)===n&&uh.delete(e),n.gltf&&gh(n.gltf)))}}}function mh(e){return Il(e.scene)}function hh(e){let t=e.geometry;return Math.round((t.index?t.index.count:t.attributes.position?.count??0)/3)}function gh(e){let t=new Set;e.scene.traverse(e=>{let n=e;if(!n.isMesh)return;n.geometry.dispose();let r=n.material;for(let e of Array.isArray(r)?r:[r])t.add(e)});for(let e of t){for(let t of Object.values(e))t&&t.isTexture&&t.dispose();e.dispose()}}var _h=.25;function vh(e,t,n){return Math.min(n,Math.max(t,e))}function yh(e,t,n){let r=vh((n-e)/(t-e),0,1);return r*r*(3-2*r)}function bh(e){let t=vh(e,0,1);return t*t*t*(t*(t*6-15)+10)}function xh(e){let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}function Sh(e,t,n,r,i=3){let a=e+(t-e)*(1-Math.exp(-r/Math.max(1e-4,n))),o=i*r;return e+vh(a-e,-o,o)}function Ch(){let e={};for(let t of Ym)e[t]=0;return e}function wh(e={}){let t=e.buracoAutomatico??!0,n=Math.max(.2,e.duracaoDescerS??lh.descer),r=Math.max(.2,e.duracaoBuracoS??lh.buraco),i={pesos:Ch(),progressoDescer:0,progressoBuraco:0,emPe:0,ik:{maoE:1,maoD:1,peD:1,peEPedal:1,peEChao:0},fase:`sentado`,dominante:Jm.pilotando,aceleracao:0,tempoParado:0};i.pesos[Jm.pilotando]=1;let a=0,o=!0,s=0,c=0,l=0,u=0,d=0,f=!1,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=!1,S=-1,C=6,w=0,T=!1;function E(e){let E=vh(Number.isFinite(e.dt)?e.dt:0,0,_h),D=Number.isFinite(e.velocidadeMs)?Math.abs(e.velocidadeMs):0,O=Number.isFinite(e.inclinacaoRad)?e.inclinacaoRad:0,k=Number.isFinite(e.estercoRad)?e.estercoRad:0;if(E<=0)return i;a+=E,o&&=(s=c=D,!1),s+=(D-s)*(1-Math.exp(-E/.12));let A=(s-c)/E;c=s,l+=(A-l)*(1-Math.exp(-E/.25)),D<sh.velocidadeParado?f=!0:D>sh.velocidadeRecolhe&&(f=!1),f?u+=E:u=0,(e.estado===`desligado`||!e.ligado)&&f?d+=E:d=0,x=(e.fase===void 0?d>sh.segundosAteDescer:e.fase===`estacionada`||e.condutorPodeDescer===!0)&&D<sh.velocidadeMontar,b=x?Math.min(1,b+E/n):Math.max(0,b-E/n);let j=+(b>0&&b<1),M=+(b>=1);v=Sh(v,j,.12,E,4),y=Sh(y,M,.12,E,4);let N=v+y;N>1&&(v/=N,y/=N);let P=vh(1-v-y,0,1);p=Sh(p,f&&u>sh.segundosAtePorOPe?1:0,.25,E),m=Sh(m,f&&u>sh.segundosAteOlhar?1:0,.5,E),h=Sh(h,yh(sh.aceleracao,2.5,l),.15,E),g=Sh(g,yh(sh.desaceleracao,3.5,-l),.15,E);let F=Math.abs(O/.3)>=Math.abs(k/.45)?O/.3:k/.45;_=Sh(_,vh(F,-1,1),.2,E);let I=1-p,ee=Math.max(0,-_),te=Math.max(0,_),ne=h,re=g,ie=ne+re+ee+te;if(ie>.9){let e=.9/ie;ne*=e,re*=e,ee*=e,te*=e}let L=1-ne-re-ee-te;S>=0&&(S+=E,S>=r&&(S=-1));let ae=P>.95&&b===0;if(t&&ae&&D>4&&p<.2&&S<0&&a>=C){S=0,w++;let e=vh(D/12,.4,1.5);C=a+(4+xh(w)*6)/e}T&&(T=!1,ae&&S<0&&(S=0));let oe=S<0?0:vh(S/r,0,1),se=.7*(S<0?0:yh(0,.4,oe)*(1-yh(.5,1,oe)))*P,ce=P-se,le=i.pesos;le[Jm.pilotando]=ce*I*L,le[Jm.arrancada]=ce*I*ne,le[Jm.frenagem]=ce*I*re,le[Jm.curvaEsquerda]=ce*I*ee,le[Jm.curvaDireita]=ce*I*te,le[Jm.parado]=ce*p*(1-m),le[Jm.olhar]=ce*p*m,le[Jm.buraco]=se,le[Jm.descer]=v,le[Jm.emPe]=y;let ue=Jm.pilotando;for(let e of Ym){let t=le[e];Number.isFinite(t)||(le[e]=0),le[e]>le[ue]&&(ue=e)}return i.dominante=ue,i.progressoDescer=b,i.progressoBuraco=oe,i.emPe=bh(b),i.ik.maoE=P,i.ik.maoD=P,i.ik.peD=P,i.ik.peEChao=P*p,i.ik.peEPedal=P*(1-p),i.fase=b>=1?`em_pe`:b<=0?`sentado`:x?`descendo`:`montando`,i.aceleracao=l,i.tempoParado=u,i}return{passo:E,solavanco(){T=!0},definirDuracoes(e,t){e>.2&&(n=e),t>.2&&(r=t)},saida:i}}function Th(){return{meio:new W,fim:new W,normal:new W(1,0,0),esticado:!1,dobrado:!1}}var Eh=new W,Dh=new W,Oh=new W,kh=new W,Ah=new W,jh=1e-5;function Mh(e,t){let n=Math.abs(e.x),r=Math.abs(e.y),i=Math.abs(e.z);return n<=r&&n<=i?Ah.set(1,0,0):r<=i?Ah.set(0,1,0):Ah.set(0,0,1),t.crossVectors(e,Ah).normalize()}function Nh(e,t,n,r,i,a=Th()){let o=Math.max(1e-6,r),s=Math.max(1e-6,i);Eh.subVectors(t,e);let c=Eh.length();c>1e-7&&Number.isFinite(c)?Dh.copy(Eh).divideScalar(c):Dh.set(0,-1,0);let l=Math.abs(o-s)+jh,u=o+s-jh,d=Math.min(u,Math.max(l,Number.isFinite(c)?c:u));a.esticado=c>u,a.dobrado=c<l,Oh.subVectors(n,e),kh.copy(Oh).addScaledVector(Dh,-Oh.dot(Dh)),kh.lengthSq()<1e-10?Mh(Dh,kh):kh.normalize();let f=(o*o-s*s+d*d)/(2*d),p=Math.sqrt(Math.max(0,o*o-f*f));return a.meio.copy(e).addScaledVector(Dh,f).addScaledVector(kh,p),a.fim.copy(e).addScaledVector(Dh,d),a.normal.crossVectors(Dh,kh).negate().normalize(),a}var Ph=new W,Fh=new W,Ih=new W,Lh=new C,Rh=new U,zh=new U;function Bh(e,t,n=new U){return Fh.copy(e),Fh.lengthSq()<1e-12&&Fh.set(0,1,0),Fh.normalize(),Ph.copy(t).addScaledVector(Fh,-t.dot(Fh)),Ph.lengthSq()<1e-10?Mh(Fh,Ph):Ph.normalize(),Ih.crossVectors(Ph,Fh),Lh.makeBasis(Ph,Fh,Ih),n.setFromRotationMatrix(Lh)}function Vh(e,t,n,r,i,a){return Bh(e,t,Rh),a&&Rh.multiply(a),i&&i.copy(Rh),zh.copy(n).invert(),r.copy(zh).multiply(Rh)}function Hh(e,t,n,r=new U){return Bh(e,t,Rh),r.copy(Rh).invert().multiply(n)}var Uh=Math.PI/180,Wh=new W(1,0,0),Gh=class{osso;base=new U;escrito=new U;constructor(e){this.osso=e,this.base.copy(e.quaternion),this.escrito.copy(e.quaternion)}ler(){return this.osso.quaternion.equals(this.escrito)||this.base.copy(this.osso.quaternion),this.base}escrever(e){this.osso.quaternion.copy(e),this.escrito.copy(e)}},Kh=[`rodando`,`parada`,`estacionando`,`estacionada`,`saindo`];function qh(e){let t=e,n=typeof t.estadoAnimacao==`function`?t.estadoAnimacao():e.raiz.userData.animacao;if(!n||typeof n!=`object`)return{};let r=n;return{fase:Kh.find(e=>e===r.fase),condutorPodeDescer:typeof r.condutorPodeDescer==`boolean`?r.condutorPodeDescer:void 0}}var Jh=`
#ifdef USE_MAP
  vec4 sampledDiffuseColor = texture2D( map, vMapUv );
  diffuseColor.rgb = mix( uCorBase, sampledDiffuseColor.rgb, sampledDiffuseColor.a * uGrafismo );
#else
  diffuseColor.rgb = uCorBase;
#endif
`;function Yh(e={}){let t=Ca(e.qualidade),n=new He;n.name=`condutor`,n.userData.qualidade=t;let r=!1,i=e.colete??!0,a=+!!e.viseiraAberta,o=a,s=`normal`,c=null,l=null,u=null,f=0,p=0,m={value:new w(e.corCapacete??`#121214`)},h={value:e.grafismoCapacete??!0?1:0},g=wh(),_=new W,v=new U,y=!1,x=null,S=new un,T=new C,E=new C,D=new C,O=new C,k=new C,A=new W,j=new U,M=new W,N=new U,P=new W,F=new U,I=new W,ee=new U,te=new W,ne=new W,re=new W,ie=new W,L=new U,ae=new U,oe=new U,se=new U,ce=new U,le=new U,ue=new U,de=new W,R=new W,fe=new U,pe=new W,me=new U,he=Th(),B=ph(t);function ge(e){let r=mh(e);r.name=`condutor:${t}`,n.add(r),n.updateMatrixWorld(!0);let a=new Map,o=[];r.traverse(e=>{e.isBone&&a.set(e.name,e);let n=e;n.isSkinnedMesh&&(o.push(n),n.frustumCulled=!1,n.castShadow=n.name!==$m.viseira,n.receiveShadow=t===`alta`,n.name===$m.viseira&&(n.renderOrder=2),n.name===$m.colete&&(n.visible=i))});let s=null;for(let e of o){let t=(Array.isArray(e.material)?e.material:[e.material]).map(e=>e.name===eh.casco?(s??=_e(e),s):e);e.material=Array.isArray(e.material)?t:t[0]}let c=[...a.values()].map(e=>({osso:e,p:e.position.clone(),q:e.quaternion.clone(),s:e.scale.clone()})),l=e=>r.getObjectByName(e)??void 0,u={pegadaEsquerda:l(Qm.pegada(`E`)),pegadaDireita:l(Qm.pegada(`D`)),apoioPeEsquerdo:l(Qm.apoioPe(`E`)),apoioPeDireito:l(Qm.apoioPe(`D`)),solaEsquerda:l(Qm.sola(`E`)),solaDireita:l(Qm.sola(`D`)),topoCranio:l(Qm.topoCranio)},d=new Nt(r),f={},p={};for(let t of Ym){let n=e.animations.find(e=>e.name===t);if(!n)continue;let r=d.clipAction(n);r.setLoop(b,1/0),r.play(),r.setEffectiveWeight(0),(t===Jm.descer||t===Jm.buraco)&&(r.paused=!0),f[t]=r,p[t]=n.duration}let m=e=>{let t=a.get(e);return t?new Gh(t):null},h={objeto:r,mixer:d,acoes:f,duracao:p,malhas:o,repouso:c,membros:null,cabeca:m(Xm.cabeca),viseira:m(Xm.viseira),marcadores:u,casco:s};return h.membros=ve(h,a),h}function _e(e){let t=e.clone();return t.name=eh.casco,t.transparent=!1,t.alphaTest=0,t.depthWrite=!0,t.onBeforeCompile=e=>{e.uniforms.uCorBase=m,e.uniforms.uGrafismo=h,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uCorBase;
uniform float uGrafismo;`).replace(`#include <map_fragment>`,Jh)},t.customProgramCacheKey=()=>`condutor-blender-casco-v1`,t}function ve(e,t){n.updateMatrixWorld(!0);let r=new C().copy(n.matrixWorld).invert(),i=new U;n.matrixWorld.decompose(A,j,M),i.copy(j).invert();let a=e=>new W().setFromMatrixPosition(e.matrixWorld).applyMatrix4(r),o=e=>{let t=new U;return e.matrixWorld.decompose(A,t,M),t.premultiply(i)},s=(n,r)=>{let[i,s,c]=n===`braco`?[`braco`,`antebraco`,`mao`]:[`coxa`,`canela`,`pe`],l=t.get(Zm(i,r)),u=t.get(Zm(s,r)),d=t.get(Zm(c,r)),f=e.marcadores[n===`braco`?r===`E`?`pegadaEsquerda`:`pegadaDireita`:r===`E`?`apoioPeEsquerdo`:`apoioPeDireito`];if(!l||!u||!d||!f||!l.parent)return null;let p=a(l),m=a(u),h=a(d),g=new W().subVectors(m,p),_=new W().subVectors(h,m),v=g.length(),y=_.length();if(v<1e-4||y<1e-4)return null;let b=g.clone().normalize(),x=_.clone().normalize(),S=new W().crossVectors(b,x),w=o(l);S.lengthSq()<1e-6&&S.copy(Wh).applyQuaternion(w),S.normalize();let T=Hh(b,S,w),E=Hh(x,S,o(u)),D=new C().copy(d.matrixWorld).invert(),O=e=>{let t=new C().multiplyMatrices(D,e.matrixWorld),n=new W,r=new U;return t.decompose(n,r,new W),{p:n,q:r}},k=O(f),A=n===`perna`?e.marcadores[r===`E`?`solaEsquerda`:`solaDireita`]:void 0;return{lado:r===`E`?1:-1,sup:new Gh(l),inf:new Gh(u),fim:new Gh(d),paiSup:l.parent,l1:v,l2:y,corrSup:T,corrInf:E,marcPos:k.p,marcQuat:k.q,marcador:f,solaPos:A?O(A).p:new W,rel:new C}},c=s(`braco`,`E`),l=s(`braco`,`D`),u=s(`perna`,`E`),d=s(`perna`,`D`);return!c||!l||!u||!d?(console.warn(`[condutorBlender] ossos ou marcadores do GLB incompletos: o IK fica desligado e só os clipes tocam.`),null):{bracoE:c,bracoD:l,pernaE:u,pernaD:d}}function ye(e){for(let t of e.repouso)t.osso.position.copy(t.p),t.osso.quaternion.copy(t.q),t.osso.scale.copy(t.s)}function be(e){e.raiz.updateWorldMatrix(!0,!0),E.copy(e.raiz.matrixWorld).invert(),T.multiplyMatrices(E,e.encaixes.assento.matrixWorld),T.decompose(_,v,M),y=!0,n.position.copy(_),n.quaternion.copy(v),n.scale.set(1,1,1)}function xe(e,t){if(!t.membros)return;ye(t),n.position.copy(_),n.quaternion.copy(v),n.updateMatrixWorld(!0),D.copy(n.matrixWorld).invert();let r=e.encaixes,i=(e,t)=>{O.multiplyMatrices(D,t.matrixWorld),k.multiplyMatrices(D,e.marcador.matrixWorld),e.rel.copy(O).invert().multiply(k)};i(t.membros.bracoE,r.guidaoEsquerdo),i(t.membros.bracoD,r.guidaoDireito),i(t.membros.pernaE,r.pedaleiraEsquerda),i(t.membros.pernaD,r.pedaleiraDireita),x=e}let Se=B.promessa.then(e=>{if(r)return;let t=ge(e);l=t,g.definirDuracoes(t.duracao.descer??0,t.duracao.buraco??0),c&&y&&xe(c,t),s===`semSinal`&&De(!0)},e=>{throw u=e instanceof Error?e:Error(String(e)),u});Se.catch(()=>void 0);let Ce=[],we=new Map,Te=null,Ee=null;function De(e){if(l){if(e&&Ce.length===0){Te??=new yt({colorWrite:!1,depthWrite:!0}),Ee??=new z({color:`#9db4bd`,roughness:.7,metalness:0,transparent:!0,opacity:.4,depthWrite:!1});for(let e of l.malhas){we.set(e,e.material);let t=new d(e.geometry,Te);t.name=`profundidade:${e.name}`,t.bind(e.skeleton,e.bindMatrix),t.position.copy(e.position),t.quaternion.copy(e.quaternion),t.scale.copy(e.scale),t.frustumCulled=!1,t.visible=e.visible,t.renderOrder=0,e.parent?.add(t),Ce.push({irma:t,origem:e}),e.material=Ee,e.renderOrder=1,e.castShadow=!1}}else if(!e&&Ce.length){for(let{irma:e}of Ce)e.removeFromParent();Ce=[];for(let e of l.malhas)e.material=we.get(e)??e.material,e.renderOrder=e.name===$m.viseira?2:0,e.castShadow=e.name!==$m.viseira;we.clear()}}}function Oe(){for(let{irma:e,origem:t}of Ce)e.visible=t.visible}function ke(e,t){return t.setFromMatrixPosition(e.matrixWorld).applyMatrix4(D)}function Ae(e,t){return e.matrixWorld.decompose(de,t,M),t.premultiply(N)}function je(e,t,n,r){O.multiplyMatrices(D,t.matrixWorld),k.multiplyMatrices(O,e.rel),k.decompose(P,F,M),r.copy(F).multiply(ue.copy(e.marcQuat).invert()),n.copy(P).sub(de.copy(e.marcPos).applyQuaternion(r))}function Me(e,t,n,r,i){let a=Math.min(1,i);a>.002&&(ke(e.sup.osso,te),ne.set(e.lado*r[0],r[1],r[2]).multiplyScalar(oh).add(te),Nh(te,t,ne,e.l1,e.l2,he),re.subVectors(he.meio,te).normalize(),ie.subVectors(he.fim,he.meio).normalize(),Ae(e.paiSup,L),Vh(re,he.normal,L,ae,ce,e.corrSup),Vh(ie,he.normal,ce,oe,le,e.corrInf),se.copy(le).invert().multiply(n),e.sup.escrever(ue.copy(e.sup.ler()).slerp(ae,a)),e.inf.escrever(ue.copy(e.inf.ler()).slerp(oe,a)),e.fim.escrever(ue.copy(e.fim.ler()).slerp(se,a)))}function V(e,t,r){let i=t.membros;if(!i||x!==e||r.ik.maoE+r.ik.peD+r.ik.peEPedal+r.ik.peEChao<.002)return;let a=e.encaixes;D.copy(n.matrixWorld).invert(),n.matrixWorld.decompose(de,j,M),N.copy(j).invert(),je(i.bracoE,a.guidaoEsquerdo,I,ee),Me(i.bracoE,I,ee,ih,r.ik.maoE),je(i.bracoD,a.guidaoDireito,I,ee),Me(i.bracoD,I,ee,ih,r.ik.maoD),je(i.pernaD,a.pedaleiraDireita,I,ee),Me(i.pernaD,I,ee,ah,r.ik.peD);let o=r.ik.peEPedal,s=r.ik.peEChao,c=o+s;if(c>.002){let t=i.pernaE;je(t,a.pedaleiraEsquerda,R,fe);let n=s/c,r=R,o=fe;n>.001&&(de.setFromMatrixPosition(a.pedaleiraEsquerda.matrixWorld),e.raiz.worldToLocal(de),de.set(de.x+Math.sign(de.x||1)*ch.paraFora,0,de.z+ch.paraFrente),e.raiz.localToWorld(de).applyMatrix4(D),Ae(t.fim.osso,me),pe.copy(de).sub(de.copy(t.solaPos).applyQuaternion(me)),r=R.lerpVectors(R,pe,n),o=fe.slerp(me,n)),Me(t,r,o,ah,c)}}function Ne(e){let t=l,n=0;for(let r of Ym)t.acoes[r]&&(n+=e.pesos[r]);let r=n>1e-6?1/n:0;for(let n of Ym){let i=t.acoes[n];i&&(i.setEffectiveWeight(e.pesos[n]*r),n===Jm.descer?i.time=e.progressoDescer*(t.duracao.descer??0):n===Jm.buraco&&(i.time=e.progressoBuraco*(t.duracao.buraco??0)))}}function Pe(e,t){e.raiz.updateWorldMatrix(!0,!0),E.copy(e.raiz.matrixWorld).invert(),T.multiplyMatrices(E,e.encaixes.assento.matrixWorld),T.decompose(A,j,M),y&&t>0&&(A.lerp(_,t),j.slerp(v,t)),n.position.copy(A),n.quaternion.copy(j),n.scale.set(1,1,1)}function Fe(e,t,n){o!==a&&(o+=(a-o)*(1-Math.exp(-t/(th/3))),Math.abs(o-a)<.002&&(o=a)),e.viseira&&(ue.setFromAxisAngle(Wh,-1*o*60*Uh),e.viseira.escrever(e.viseira.ler().clone().multiply(ue)));let r=f%3.2,i=s===`alerta`?Math.exp(-(((r-.6)/.32)**2)):0;p+=(nh*i*n-p)*(1-Math.exp(-t/.1)),e.cabeca&&Math.abs(p)>1e-4&&(ue.setFromAxisAngle(Wh,1*p),e.cabeca.escrever(e.cabeca.ler().clone().multiply(ue)))}function H(e){if(r||!l)return;let t=l,i=Math.min(Math.max(Number.isFinite(e.dt)?e.dt:0,0),.25);if(f+=i,!c||!c.encaixes){for(let e of Ym)t.acoes[e]?.setEffectiveWeight(+(e===Jm.emPe||!t.acoes[Jm.emPe]&&e===Jm.pilotando));t.mixer.update(i),Fe(t,i,0);return}let a=qh(c),o=g.passo({velocidadeMs:e.velocidadeMs,inclinacaoRad:e.inclinacaoRad,estercoRad:e.estercoRad,dt:i,ligado:e.ligado,estado:s,fase:a.fase,condutorPodeDescer:a.condutorPodeDescer});Ne(o),Pe(c,o.emPe),t.mixer.update(i),n.updateMatrixWorld(!0),V(c,t,o),Fe(t,i,o.ik.maoE),n.updateMatrixWorld(!0)}let Ie=e=>l?.marcadores[e]??S;return{raiz:n,qualidade:t,marcadores:{get pegadaEsquerda(){return Ie(`pegadaEsquerda`)},get pegadaDireita(){return Ie(`pegadaDireita`)},get apoioPeEsquerdo(){return Ie(`apoioPeEsquerdo`)},get apoioPeDireito(){return Ie(`apoioPeDireito`)},get solaEsquerda(){return Ie(`solaEsquerda`)},get solaDireita(){return Ie(`solaDireita`)},get topoCranio(){return Ie(`topoCranio`)}},pronto:Se,get erro(){return u},get carregado(){return l!==null},get triangulos(){let e=0;for(let t of l?.malhas??[])t.visible&&(e+=hh(t));return e},get peNoChao(){let e=g.saida.ik,t=e.peEChao+e.peEPedal;return t>.001?e.peEChao/t:0},montarNa(e){if(!e.encaixes)throw Error(`Este modelo de veículo não tem encaixes para o condutor.`);c=e,e.raiz.add(n),be(e),l&&xe(e,l)},desmontar(){n.removeFromParent(),c=null,x=null,n.position.set(0,-rh,0),n.quaternion.identity()},animar:H,definirCorCapacete(e,t){r||(m.value.set(e),t!==void 0&&(h.value=+!!t))},definirLuvas(){},definirColete(e){i=e;for(let t of l?.malhas??[])t.name===$m.colete&&(t.visible=e);Oe()},definirViseira(e){a=+!!e},definirEstado(e){r||e===s||(s=e,De(e===`semSinal`))},solavanco(){g.solavanco()},diagnostico(){let e=g.saida;return{dominante:e.dominante,pesos:e.pesos,fase:e.fase,emPe:e.emPe,ik:e.ik,aceleracao:e.aceleracao}},dispose(){if(!r){if(r=!0,De(!1),Te?.dispose(),Ee?.dispose(),n.removeFromParent(),l){l.mixer.stopAllAction(),l.mixer.uncacheRoot(l.objeto);for(let e of l.malhas)e.skeleton.dispose();l.casco?.dispose(),n.remove(l.objeto),l=null}n.clear(),c=null,x=null,B.liberar()}}}}function Xh(e){let t=e|0;return t=Math.imul(t^t>>>16,73244475),t=Math.imul(t^t>>>16,73244475),(t^t>>>16)>>>0}function Zh(e,t){return Xh(Math.imul(e|0,668265261)^Xh(t))/4294967296}function Qh(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function $h(e){let t=Xh(e^2654435769),n=()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};return{proximo:n,entre:(e,t)=>e+(t-e)*n(),chance:e=>n()<e,sinal:()=>n()<.5?-1:1}}var eg=class{semente;i=NaN;a=0;b=0;c=0;d=0;constructor(e){this.semente=e}ler(e){let t=Math.floor(e);t!==this.i&&(this.i=t,this.a=Zh(t-1,this.semente),this.b=Zh(t,this.semente),this.c=Zh(t+1,this.semente),this.d=Zh(t+2,this.semente));let n=e-t,r=n*n,i=r*n;return((this.a*(1-3*n+3*r-i)+this.b*(4-6*r+3*i)+this.c*(1+3*n+3*r-3*i)+this.d*i)/6*2-1)*1.55}},tg=class{grave;agudo;constructor(e){this.grave=new eg(e),this.agudo=new eg(e+101)}ler(e){return .72*this.grave.ler(e)+.28*this.agudo.ler(e*2.37+11.3)}},J=Math.PI/180,ng=9.81;function Y(e,t,n){return e<t?t:e>n?n:e}function rg(e,t){return Number.isFinite(e)?e:t}function X(e,t,n){return e+(t-e)*n}function Z(e,t,n){return Y((e-t)/(n-t),0,1)}function Q(e){let t=Y(e,0,1);return t*t*(3-2*t)}function ig(e){let t=Y(e,0,1);return t*t*t*(t*(6*t-15)+10)}function ag(e,t,n,r,i){return Q(Z(e,t,n))*(1-Q(Z(e,r,i)))}function og(e,t){return t*Math.tanh(e/t)}function sg(e,t){let n=e/t;return n>30?e:n<-30?0:t*Math.log1p(Math.exp(n))}function cg(e,t){return t>0?1-Math.exp(-e/t):1}var lg=class{x;v=0;constructor(e=0){this.x=e}passo(e,t,n,r,i=0){return this.v+=(t*t*(e-this.x)-2*n*t*this.v+i)*r,this.x+=this.v*r,this.x}ir(e){this.x=e,this.v=0}},ug=.055,dg=class{u;taxa=0;constructor(e=0){this.u=e}passo(e,t,n){let r=e===0?0:e/Math.max(.05,t-ug);return this.taxa+=(r-this.taxa)*cg(n,ug),this.u+=this.taxa*n,this.u>=1?(this.u=1,this.taxa>0&&(this.taxa=0)):this.u<=0&&(this.u=0,this.taxa<0&&(this.taxa=0)),this.u}ir(e){this.u=e,this.taxa=0}},fg={velocidadeMs:45,aceleracao:4.5,frenagem:8.5,inclinacaoRad:48*J,taxaInclinacao:1.5,estercoRad:40*J,curvatura:.35},pg={ganho:.042,maximoRad:1.5*J,deMs:4,ateMs:8};function mg(e,t,n){let r=e.velocidadeFisicaMs,i=typeof r==`number`&&Number.isFinite(r)?r:rg(e.velocidadeMs,t.velocidade);return n.velocidade=Y(Math.abs(i),0,fg.velocidadeMs),n.inclinacao=Y(rg(e.inclinacaoRad,t.inclinacao),-fg.inclinacaoRad,fg.inclinacaoRad),n.esterco=Y(rg(e.estercoRad,t.esterco),-fg.estercoRad,fg.estercoRad),n}var hg=class{vDados=0;v=0;a=0;distancia=0;inclinacao=0;taxaInclinacao=0;esterco=0;contraesterco=0;curvatura=0;curvaturaAntecipada=0;entreEixos;ritmo=25;inclPossivel=0;rastro=new lg;inclRapida=new lg;inclLenta=new lg;estercoMola=new lg;curvaMola=new lg;contra=new lg;constructor(e){this.entreEixos=e}iniciar(e){this.vDados=e.velocidade,this.v=e.velocidade,this.a=0,this.rastro.ir(e.velocidade),this.inclPossivel=e.inclinacao,this.inclRapida.ir(e.inclinacao),this.inclLenta.ir(e.inclinacao),this.estercoMola.ir(e.esterco),this.curvaMola.ir(this.curvaturaBruta(e.inclinacao,e.esterco)),this.contra.ir(0),this.inclinacao=e.inclinacao,this.taxaInclinacao=0,this.esterco=e.esterco,this.contraesterco=0,this.curvatura=this.curvaMola.x,this.curvaturaAntecipada=this.curvaMola.x}curvaturaBruta(e,t){let n=ng*Math.tan(e)/Math.max(4,this.v*this.v);return og(X(Math.tan(Y(t/.6,-.9,.9))/this.entreEixos,n,Q(Z(this.v,2,5)))*Q(this.v/.6),fg.curvatura)}passo(e,t){this.vDados+=(e.velocidade-this.vDados)*cg(t,.035),this.vDados<.001&&e.velocidade===0&&(this.vDados=0),this.distancia+=this.vDados*t;let n=this.vDados-this.v,r=1+Math.max(0,Math.abs(n)-6)/5;this.v+=Y(n,-fg.frenagem*r*t,fg.aceleracao*r*t);let i=this.v<.02&&this.rastro.v<-.2;this.ritmo+=((i?42:25)-this.ritmo)*cg(t,i?.02:.15),this.rastro.passo(this.v,this.ritmo,.95,t),this.a=og(this.rastro.v,10.5);let a=fg.taxaInclinacao*t;this.inclPossivel+=Y(e.inclinacao-this.inclPossivel,-a,a),this.inclRapida.passo(this.inclPossivel,26,1,t),this.inclLenta.passo(this.inclPossivel,13,1,t),this.inclinacao=this.inclLenta.x,this.taxaInclinacao=this.inclLenta.v,this.esterco=this.estercoMola.passo(e.esterco,20,1,t);let o=-og(this.inclRapida.v*pg.ganho,pg.maximoRad)*Q(Z(this.v,pg.deMs,pg.ateMs));this.contraesterco=this.contra.passo(o,45,1,t),this.curvaMola.passo(this.curvaturaBruta(this.inclRapida.x,this.estercoMola.x),13,1,t),this.curvatura=this.curvaMola.x,this.curvaturaAntecipada=og(this.curvaMola.x+.5*this.curvaMola.v,fg.curvatura)}},gg={troncoHz:1.9,troncoZeta:.5,cedeFreio:.0315,bracosSeguram:.33,cedePiso:.0019,cedeAceleracao:.0105,contrapesoMs:20/3.6,acompanhaMs:35/3.6,parteContrapeso:.4,cabecaCompensa:.71,ventoMs:[17.8,22.5],aliviaMs:25/3.6},_g=class{s={troncoArfagemRad:0,troncoRolagemRad:0,troncoGuinadaRad:0,baciaLateralM:0,baciaVerticalM:0,baciaFrenteM:0,olharGuinadaRad:0,olharArfagemRad:0,cabecaRolagemRad:0,cabecaBalancoRad:0,respiracao:0,pesoLateral:0,apertoJoelhoE:0,apertoJoelhoD:0,dedosEmbreagem:0,dedosFreio:0,preparaCambio:0,maoNaCoxa:0,alivioM:0,relaxamento:0};sorteio;ruidoAr;ruidoArfagem;ruidoRolagem;saidaRad;ventoRad;quadrilPe;arfagem=new lg;postura=new lg;rolagem=new lg;guinada=new lg;lateral=new lg;frente=new lg;balanco=new lg;rolCabeca=new lg;joelhoE=new lg;joelhoD=new lg;alivio=new lg;braco=0;faseAr=0;amplitudeAr=1;pesoDe=0;pesoPara=0;pesoT=1;pesoDuracao=1.2;pesoFica=4;relax=0;constructor(e,t){this.sorteio=e,this.ruidoAr=new tg(t+41),this.ruidoArfagem=new tg(t+51),this.ruidoRolagem=new tg(t+61),this.saidaRad=e.entre(4.6,6.4)*J,this.ventoRad=e.entre(2.2,3.8)*J,this.quadrilPe=e.entre(.026,.044),this.faseAr=e.proximo(),this.pesoFica=e.entre(2,9)}iniciar(e){let t=1-e.foraDaMoto;this.lateral.ir(this.alvoLateral(e)*t),this.rolagem.ir(this.alvoRolagem(e)*t),this.rolCabeca.ir(e.inclinacaoCurva*(1-gg.cabecaCompensa));let n=this.ventoRad*Q(Z(e.v,gg.ventoMs[0],gg.ventoMs[1]));this.postura.ir(n),this.arfagem.ir(n);let r=this.s;r.troncoArfagemRad=this.arfagem.x,r.troncoRolagemRad=this.rolagem.x,r.baciaLateralM=this.lateral.x,r.cabecaRolagemRad=this.rolCabeca.x}alvoLateral(e){let t=Q(Z(e.v,gg.contrapesoMs,gg.acompanhaMs)),n=og(e.inclinacaoCurva*X(-.035,.035,t),.014);return-this.quadrilPe*e.peEsquerdoNoChao*(1-e.peDireitoNoChao*.75)+.024*e.peDireitoNoChao*(1-e.peEsquerdoNoChao*.8)+n+this.s.pesoLateral*.012}alvoRolagem(e){let t=Q(Z(e.v,gg.contrapesoMs,gg.acompanhaMs)),n=e.inclinacaoCurva,r=n+og(n*.17,4*J);return X(gg.parteContrapeso*n,r,t)+.3*e.inclinacaoPernas+.3*e.inclinacaoDescanso+this.s.pesoLateral*1.1*J*(1-Z(e.v,.5,4)*.7)}passoAr(e,t){let n=this.faseAr;this.faseAr+=(.25+.05*Y(this.ruidoAr.ler(e*.06),-1,1))*t,Math.floor(this.faseAr)!==Math.floor(n)&&(this.amplitudeAr=this.sorteio.entre(.86,1.06));let r=this.faseAr-Math.floor(this.faseAr),i=(r<.4?ig(r/.4):1-ig(Z(r,.4,.88)))*2*this.amplitudeAr-1;this.s.respiracao+=(i-this.s.respiracao)*cg(t,.08)}passoPeso(e,t){let n=this.sorteio;if(this.pesoT<1?this.pesoT=Math.min(1,this.pesoT+t/this.pesoDuracao):this.pesoFica-=t,this.pesoT>=1&&this.pesoFica<=0){this.pesoDe=this.pesoPara;let t=e.v>1?.45:1,r=this.pesoPara===0?n.sinal():-Math.sign(this.pesoPara);this.pesoPara=n.chance(.22)?0:r*n.entre(.45,1)*t,this.pesoT=0,this.pesoDuracao=n.entre(.95,1.7),this.pesoFica=n.entre(6,14)-this.pesoDuracao}this.s.pesoLateral=X(this.pesoDe,this.pesoPara,ig(this.pesoT))}passo(e,t){let n=this.s;this.passoAr(e.tempo,t),this.passoPeso(e,t);let r=e.fase===`parado`&&e.tempoNaFase>8&&e.marcha===0;this.relax+=(+!!r-this.relax)*cg(t,r?1.3:.3),n.relaxamento=this.relax;let i=1-e.foraDaMoto,a=e.fase===`saindo`||e.largada<1.6?Q(Z(e.a,.1,1.2))*Q(Z(e.largada,2.4,1.2)):0,o=this.saidaRad*a*(1-.15*this.relax)+1.1*J*Z(e.a,.6,3)*(1-a)+this.ventoRad*Q(Z(e.v,gg.ventoMs[0],gg.ventoMs[1]))-2*J*this.relax;this.postura.passo(o,6.5,1,t);let s=og(-e.a*(e.a<0?gg.cedeFreio:gg.cedeAceleracao),15*J);this.braco+=(Math.max(0,s)*gg.bracosSeguram-this.braco)*cg(t,.2);let c=s-this.braco+og(e.aceleracaoVertical*gg.cedePiso,2.2*J)*(1-.6*Z(this.s.alivioM,0,.03)),l=.28*J*this.ruidoArfagem.ler(e.tempo*.33),u=2*Math.PI*gg.troncoHz;this.arfagem.passo((this.postura.x+c+l)*i,u,gg.troncoZeta,t),n.troncoArfagemRad=this.arfagem.x,n.troncoRolagemRad=this.rolagem.passo(this.alvoRolagem(e)*i+.25*J*this.ruidoRolagem.ler(e.tempo*.27),2*Math.PI*1.6,.78,t);let d=.34*(Math.max(0,Math.abs(e.olharGuinada)-15*J)*Math.sign(e.olharGuinada))+.22*Y(e.esterco,-.5,.5)+og(e.curvaturaAntecipada*.9,5*J);n.troncoGuinadaRad=this.guinada.passo(d,6.2,.95,t),n.baciaLateralM=this.lateral.passo(this.alvoLateral(e)*i,2*Math.PI*1.5,.9,t),n.baciaFrenteM=this.frente.passo((.015*Z(-e.a,1.5,6)-.015*Z(e.a,1,4))*i,2*Math.PI*1.7,.8,t),n.baciaVerticalM=Y(e.relativoBanco,-.022,.07);let f=e.v>gg.aliviaMs&&e.impacto>.017&&(e.fase===`rodando`||e.fase===`saindo`);n.alivioM=Math.max(0,this.alivio.passo(f?X(.022,.05,Z(e.impacto,.017,.045)):0,f?12:8,1,t)),n.cabecaRolagemRad=this.rolCabeca.passo(e.inclinacaoCurva-og(e.inclinacaoCurva*gg.cabecaCompensa,40*J),14,1,t),n.cabecaBalancoRad=this.balanco.passo((og(-e.a*.0075,4*J)-og(e.aceleracaoVertical*9e-4,1*J))*i,2*Math.PI*2.5,.45,t);let p=Q(Z(-e.a,.9,5)),m=e.inclinacaoCurva,h=Q(Z(e.v,4,9)),g=.16*Z(e.v,2,14),_=Q(Z(Math.abs(m),5*J,22*J))*h*.75;n.apertoJoelhoE=Y(this.joelhoE.passo(Math.min(1,g+p+(m>0?_:0)),11,.9,t),0,1.1),n.apertoJoelhoD=Y(this.joelhoD.passo(Math.min(1,g+p+(m<0?_:0)),11,.9,t),0,1.1),n.maoNaCoxa=ig(e.mao)}},vg={duracaoS:[2.75,3.3],pesoEsquerda:[0,.2],soltaPeDireito:.09,cruzaPeDireito:[.28,.47],pousaPeDireito:.63,soltaMaoDireita:.67,soltaMaoEsquerda:.76,passoEsquerdo:[.79,.95]},yg={duracaoS:[3.1,3.6],passoEsquerdo:[.02,.17],pegaManoplaEsquerda:.22,pegaManoplaDireita:.31,soltaPeDireito:.33,cruzaPeDireito:[.47,.63],pousaPeDireito:.86,senta:.76},bg={descer:vg.soltaMaoEsquerda+.035,montar:yg.pegaManoplaEsquerda+.015};function xg(e,t){return e===`descer`?1-Q(Z(t,.05,.3)):e===`montar`?Q(Z(t,yg.senta-.08,yg.senta+.08)):1}function Sg(e,t){return e===`descer`?ig(Z(t,.1,vg.pousaPeDireito)):e===`montar`?1-ig(Z(t,yg.soltaPeDireito,yg.senta)):0}var Cg={esperaDescansoS:2.5,esperaLigadoS:.35,neutroS:[7.2,9],pePedaleiraS:.7,apoiarS:1.05,levantarS:1,guidaoS:.95,maoNaCoxaS:.95},wg={saiMs:1.2,tocaMs:.2,soltaM:[.06,.08],soltaMs:.3,soltaLimiteM:.1,passoM:.13,arrastoMaximoM:.12},Tg=.05,Eg=.35,Dg=class{de;para;percurso=new dg;versao=0;constructor(e){this.de=e,this.para=e}ir(e){this.de=e,this.para=e,this.percurso.ir(0),this.versao++}get em(){return this.de===this.para||this.percurso.u<=0?this.de:this.percurso.u>=1?this.para:null}avanco(e){return this.em===e?1:this.para===e?this.percurso.u:this.de===e?1-this.percurso.u:0}passo(e,t,n,r=!1){let i=this.em;if(i!==null){if(i===e)return!0;this.de=i,this.para=e,this.percurso.ir(0),this.versao++}return r?(this.percurso.passo(0,t,n),!1):(this.para===e?this.percurso.passo(1,t,n):this.de===e?this.percurso.passo(-1,t,n):this.percurso.passo(this.percurso.u>.5?1:-1,t*.75,n),this.em===e)}},Og=class{fase=`parado`;tempoNaFase=0;peE=new Dg(`chao`);peD=new Dg(`pedaleira`);descanso=new dg;apoio=new dg;guidao=new dg;corpo=new dg;mao=new dg;toque=new dg;coreografia=`nenhuma`;versaoCoreografia=0;andando=!1;inclinacaoPernas=0;pedeNeutro=!1;sorteio;molaPernas=new lg;tDesligado=0;tLigado=0;tParadoDados=0;arrasto=0;soltou=!1;soltaM=.07;duracaoPe=.62;inclinacaoParado=3*J;duracaoCorpo=3;tNeutro=8;etapaNeutro=0;tEtapa=0;tMao=10;maoFica=0;constructor(e){this.sorteio=e,this.sortearParada()}sortearParada(){let e=this.sorteio;this.soltaM=e.entre(wg.soltaM[0],wg.soltaM[1]),this.duracaoPe=e.entre(.56,.7),this.inclinacaoParado=e.entre(2.2,3.8)*J,this.tNeutro=e.entre(Cg.neutroS[0],Cg.neutroS[1]),this.tMao=e.entre(3,9)}mudar(e){e!==this.fase&&(e===`parado`&&this.fase===`parando`&&(this.arrasto=0),this.fase=e,this.tempoNaFase=0,(e===`parado`||e===`parando`)&&this.sortearParada(),e===`saindo`&&(this.soltou=this.peE.em!==`chao`),e!==`parado`&&(this.etapaNeutro=0))}comecarCoreografia(e){this.coreografia=e,this.corpo.ir(0),this.versaoCoreografia++;let t=e===`descer`?vg.duracaoS:yg.duracaoS;this.duracaoCorpo=this.sorteio.entre(t[0],t[1])}iniciar(e,t){this.tempoNaFase=0,this.descanso.ir(0),this.apoio.ir(0),this.guidao.ir(0),this.corpo.ir(0),this.mao.ir(0),this.toque.ir(0),this.coreografia=`nenhuma`,this.versaoCoreografia++,this.etapaNeutro=0,this.tDesligado=0,this.tLigado=0,this.arrasto=0,this.andando=e>.14,this.sortearParada(),e>.5?(this.fase=`rodando`,this.peE.ir(`pedaleira`),this.peD.ir(`pedaleira`),this.molaPernas.ir(0)):t?(this.fase=`parado`,this.peE.ir(`chao`),this.peD.ir(`pedaleira`),this.molaPernas.ir(-this.inclinacaoParado)):(this.fase=`emPe`,this.peE.ir(`chao`),this.peD.ir(`pedaleira`),this.descanso.ir(1),this.apoio.ir(1),this.guidao.ir(1),this.coreografia=`descer`,this.corpo.ir(1),this.tDesligado=Cg.esperaDescansoS,this.molaPernas.ir(0)),this.inclinacaoPernas=this.molaPernas.x}get foraDaMoto(){return Sg(this.coreografia,this.corpo.u)}get carga(){return xg(this.coreografia,this.corpo.u)*(1-Eg*ig(this.apoio.u))}get naMoto(){return this.coreografia===`nenhuma`}get progressoFase(){switch(this.fase){case`parando`:return this.peE.avanco(`chao`);case`saindo`:return this.soltou?this.peE.avanco(`pedaleira`):0;case`baixandoDescanso`:return Y(.25*this.peD.avanco(`chao`)+.2*(this.descanso.u>0?1:this.peE.avanco(`descanso`))+.55*this.descanso.u,0,1);case`recolhendoDescanso`:return Y(.25*(this.descanso.u<1?1:this.peE.avanco(`descanso`))+.75*(1-this.descanso.u),0,1);case`apoiandoMoto`:return this.apoio.u;case`levantandoMoto`:return 1-this.apoio.u;case`descendo`:return this.corpo.u;case`montando`:return this.coreografia===`descer`?1-this.corpo.u:this.corpo.u;default:return 0}}passo(e,t){this.tempoNaFase+=t,this.pedeNeutro=!1,this.andando=e.vDados>(this.andando?.06:.14);let n=this.andando;this.tDesligado=e.ligado||e.semSinal?0:this.tDesligado+t,this.tLigado=e.ligado?this.tLigado+t:0,this.tParadoDados=n?0:this.tParadoDados+t,this.arrasto=this.peE.em===`chao`?this.arrasto+e.vDados*t:0,this.fase===`parado`&&e.vDados<.12&&this.arrasto>wg.passoM&&(this.arrasto=0);let r=n||this.tLigado>=Cg.esperaLigadoS,i=!n&&this.tDesligado>=Cg.esperaDescansoS,a=1+2*Q(Z(e.vDados,.6,5)),o=e.vDados>1.2,s=0,c=4.4;switch(this.fase){case`rodando`:{this.peD.passo(`pedaleira`,.55,t);let n=e.a<-.3?(e.v-wg.tocaMs)/-e.a:99,r=e.v<wg.saiMs&&e.a<.15,i=e.v<3.6&&e.a<-1.2&&n<.52;(r||i)&&!(e.peOcupado&&n>.2)&&this.mudar(`parando`);break}case`parando`:{this.peD.passo(`pedaleira`,.55,t);let r=this.peE.avanco(`chao`),i=e.a<-.2?Math.max(0,e.v-wg.tocaMs)/-e.a:99,a=e.v+Math.min(0,e.a)*.2,o=e.v*e.v/(2*Math.max(.05,-e.a)),c=r>.7&&(a>.36||o>wg.arrastoMaximoM&&e.v>.16),l=(1-r)/Math.max(.02,i),u=i<90?1/Y(l,1/.95,1/.4):this.duracaoPe;this.peE.passo(`chao`,u,t,c);let d=this.peE.em===`chao`;s=-this.inclinacaoParado*Q(Z(r,.75,1)),e.v>1.75&&e.a>.1||e.vDados>.9&&e.a>.5||this.arrasto>wg.arrastoMaximoM?this.mudar(`saindo`):d&&e.v<.06&&!n&&this.mudar(`parado`);break}case`parado`:s=this.passoParado(e,i,t);break;case`saindo`:if(!this.soltou){s=-this.inclinacaoParado*(1-Q(Z(e.vDados,.15,.9)));let t=this.arrasto+e.vDados*Tg;t>=this.soltaM&&e.vDados>=wg.soltaMs||t>=wg.soltaLimiteM?this.soltou=!0:this.tParadoDados>.3&&e.v<.08&&this.mudar(`parado`)}if(this.peD.em!==`pedaleira`&&this.peD.passo(`pedaleira`,X(.55,.42,Z(e.v,1,5)),t),this.soltou){c=6;let n=this.peE.passo(`pedaleira`,Cg.pePedaleiraS/(1+.5*Z(e.v,3,8)),t);n&&this.peD.em===`pedaleira`?this.mudar(`rodando`):!n&&e.v<.95&&e.a<-.4&&this.mudar(`parando`)}break;case`baixandoDescanso`:if(s=this.descanso.u>=1?-1.2*J:1.3*J*Q(Z(this.peD.avanco(`chao`),.5,1)),r){this.mudar(`recolhendoDescanso`);break}if(!this.peD.passo(`chao`,.72,t))break;if(this.descanso.u<1){if(this.molaPernas.x>-.3*J||this.descanso.u>0){let e=this.prepararToque(0,t);this.peE.passo(`descanso`,.55,t)&&e&&this.descanso.passo(1,.62,t)}}else this.peE.passo(`chao`,.5,t)&&this.mudar(`apoiandoMoto`);break;case`apoiandoMoto`:{if(s=-1.2*J*(1-ig(this.apoio.u)),r){this.mudar(`levantandoMoto`);break}let e=this.apoio.passo(1,Cg.apoiarS,t)>=1,n=this.apoio.u>.08&&this.peD.passo(`pedaleira`,.78,t);e&&n&&this.tempoNaFase>Cg.apoiarS+.3&&(this.comecarCoreografia(`descer`),this.mudar(`descendo`));break}case`descendo`:if(r&&this.corpo.u<.44){this.mudar(`montando`);break}this.corpo.passo(1,r?this.duracaoCorpo/(1.5*a):this.duracaoCorpo,t)>=1&&this.mudar(`emPe`);break;case`emPe`:r&&(this.comecarCoreografia(`montar`),this.mudar(`montando`));break;case`montando`:{let r=!n&&!e.ligado&&this.tDesligado>.8&&!e.semSinal;if(this.coreografia===`descer`){if(r){this.mudar(`descendo`);break}this.corpo.passo(-1,this.duracaoCorpo/(1.15*a),t)<=0&&this.terminarCoreografia(`levantandoMoto`)}else{let e=r&&this.corpo.u<.35;this.corpo.passo(e?-1:1,this.duracaoCorpo/a,t),e&&this.corpo.u<=0?this.mudar(`emPe`):this.corpo.u>=1&&this.terminarCoreografia(`levantandoMoto`)}n&&this.desapoiar(.85/a,t);break}case`levantandoMoto`:{if(i){this.mudar(`apoiandoMoto`);break}s=.9*J*ig(1-this.apoio.u),this.desapoiar(Cg.levantarS/a,t);let e=n?this.peD.passo(`pedaleira`,.5,t):this.apoio.u<.6&&this.peD.passo(`chao`,.62,t);this.apoio.u<=0&&this.guidao.u<=.02&&e&&this.mudar(`recolhendoDescanso`);break}case`recolhendoDescanso`:if(s=.9*J,i){this.mudar(`baixandoDescanso`);break}if(o)this.descanso.passo(-1,.4,t);else if(this.descanso.u>0){let e=this.prepararToque(1,t);this.peE.passo(`descanso`,.46/a,t)&&e&&this.descanso.passo(-1,.52/a,t)}this.descanso.u<=0&&(n?this.mudar(`saindo`):this.peE.passo(`chao`,.46,t)&&this.mudar(`parado`))}this.fase===`emPe`||this.coreografia===`descer`&&this.corpo.u>bg.descer||this.coreografia===`montar`&&this.corpo.u<bg.montar?this.guidao.passo(1,Cg.guidaoS,t):this.guidao.passo(-1,Cg.guidaoS*.85/a,t),(this.fase!==`parado`||n)&&this.mao.passo(-1,.36,t),this.inclinacaoPernas=this.molaPernas.passo(s,c,1,t)}terminarCoreografia(e){this.coreografia=`nenhuma`,this.versaoCoreografia++,this.corpo.ir(0),this.mudar(e)}prepararToque(e,t){return this.peE.avanco(`descanso`)<=0?this.toque.ir(e):this.toque.passo(e===1?1:-1,.42,t),this.toque.u===e}desapoiar(e,t){this.apoio.passo(-1,e,t)}passoParado(e,t,n){let r=-this.inclinacaoParado;if(this.andando)return this.mudar(`saindo`),r;let i=this.sorteio;return this.tEtapa+=n,this.etapaNeutro===0?this.peE.em===`chao`?this.peD.em===`pedaleira`?e.ligado&&e.marcha===1&&this.tempoNaFase>this.tNeutro&&this.etapa(1):this.peD.passo(`pedaleira`,.6,n,this.molaPernas.x>-.9*J):this.peE.passo(`chao`,.5,n):!e.ligado||e.semSinal?this.peE.passo(`chao`,.45,n)?this.etapa(0):r=2*J:this.etapaNeutro===1?(this.peD.avanco(`chao`)>.6&&(r=2.1*J),this.peD.passo(`chao`,.68,n)&&this.molaPernas.x>.6*J&&this.etapa(2)):this.etapaNeutro===2?(r=2.1*J,this.peE.passo(`pedaleira`,.62,n)&&this.tEtapa>.75&&(this.pedeNeutro=!0,this.etapa(3))):this.etapaNeutro===3&&(r=2.1*J,this.tEtapa>.55&&this.peE.passo(`chao`,.62,n)&&this.etapa(0)),this.tMao-=n,e.ligado&&!e.semSinal&&e.marcha===0&&this.etapaNeutro===0?this.maoFica>0?(this.mao.passo(1,Cg.maoNaCoxaS,n)>=1&&(this.maoFica-=n),this.maoFica<=0&&(this.tMao=i.entre(9,22))):(this.mao.passo(-1,Cg.maoNaCoxaS,n),this.tMao<=0&&this.mao.u<=0&&(i.chance(.7)?this.maoFica=i.entre(3,6):this.tMao=i.entre(6,14))):(this.mao.passo(-1,.6,n),this.maoFica=0,this.tMao=Math.max(this.tMao,2)),t&&this.etapaNeutro===0&&this.peE.em===`chao`&&this.mao.u<=0&&this.mudar(`baixandoDescanso`),r}etapa(e){this.etapaNeutro=e,this.tEtapa=0}get guidaoEstacionado(){return ig(this.guidao.u)}static noChao(e){let t=ig(e.percurso.u),n=+(e.de===`chao`),r=+(e.para===`chao`);return e.de===e.para?n:X(n,r,t)}},kg={movimentoS:[.25,.45],pausaS:[.7,2.2],retrovisorS:[8,20],painelS:[14,34],alertaS:[2.6,3.4],limiteRad:78*J},Ag=.07,jg=class{guinada=0;arfagem=5*J;sorteio;alvo=`estrada`;alvoG=0;alvoA=5*J;deG=0;deA=5*J;embaloG=0;embaloA=0;desde=1;t=1;duracao=.3;fica=1;ateRetrovisor=10;atePainel=20;ateAlerta=1;faseAnterior=`parado`;olhouChao=!1;lado=1;estradaG=0;estradaPossivel=0;filtroEstrada=new lg;filtroG=new lg;filtroA=new lg(5*J);constructor(e){this.sorteio=e,this.ateRetrovisor=e.entre(3,kg.retrovisorS[1]),this.atePainel=e.entre(6,kg.painelS[1]),this.lado=e.sinal()}passoEstrada(e,t){let n=Y(e.v*1.7,5,38),r=og(e.curvaturaAntecipada*n*.95,56*J),i=3.4*t;this.estradaPossivel+=Y(r-this.estradaPossivel,-i,i),this.estradaG=this.filtroEstrada.passo(this.estradaPossivel,16,1,t)}estradaA(e){return X(9,4,Z(e.v,2,14))*J}olhar(e,t,n,r,i){this.deG=this.filtroG.x,this.deA=this.filtroA.x,this.embaloG=this.filtroG.v*Ag,this.embaloA=this.filtroA.v*Ag,this.desde=0,this.alvo=e,this.alvoG=t,this.alvoA=n;let a=t+(e===`estrada`?this.estradaG:0),o=n+(e===`estrada`?this.estradaA(i):0),s=Math.hypot(a-this.deG,o-this.deA);this.duracao=X(kg.movimentoS[0],kg.movimentoS[1],Z(s,4*J,62*J))*this.sorteio.entre(.94,1.06),this.t=0,this.fica=r}sortearAndando(e){let t=this.sorteio,n=Math.abs(e.curvaturaAntecipada)<.02;if(this.ateRetrovisor<=0&&n&&e.v>2.5)this.ateRetrovisor=t.entre(kg.retrovisorS[0],kg.retrovisorS[1]),this.lado=t.chance(.7)?-this.lado:this.lado,this.olhar(`fixo`,this.lado*t.entre(27,33)*J,t.entre(6,10)*J,t.entre(.36,.6),e);else if(this.atePainel<=0&&n)this.atePainel=t.entre(kg.painelS[0],kg.painelS[1]),this.olhar(`fixo`,t.entre(-2,2)*J,t.entre(25,30)*J,t.entre(.32,.5),e);else{let n=X(1,.5,Z(Math.abs(e.curvaturaAntecipada),0,.05));this.olhar(`estrada`,t.entre(-5.5,5.5)*n*J,t.entre(-1.5,3)*J,t.entre(.9,kg.pausaS[1]),e)}}sortearParado(e){let t=this.sorteio,n=t.proximo(),r=t.entre(kg.pausaS[0],kg.pausaS[1]);n<.3?this.olhar(`fixo`,t.entre(-9,9)*J,t.entre(1,7)*J,r,e):n<.72?(this.lado=t.chance(.75)?-this.lado:this.lado,this.olhar(`fixo`,this.lado*t.entre(22,62)*J,t.entre(-1,7)*J,r,e)):n<.84?this.olhar(`fixo`,t.sinal()*t.entre(28,34)*J,t.entre(8,12)*J,t.entre(.7,1.2),e):this.olhar(`fixo`,t.entre(-4,4)*J,t.entre(24,32)*J,t.entre(.7,1.5),e)}sortearEmPe(e){let t=this.sorteio,n=t.proximo(),r=t.entre(kg.pausaS[0]+.2,kg.pausaS[1]);n<.28?this.olhar(`fixo`,t.entre(-22,2)*J,t.entre(0,7)*J,r,e):n<.48?this.olhar(`fixo`,t.entre(38,62)*J,t.entre(18,30)*J,r,e):n<.86?(this.lado=t.chance(.75)?-this.lado:this.lado,this.olhar(`fixo`,(this.lado*t.entre(18,52)-8)*J,t.entre(-3,7)*J,r,e)):this.olhar(`fixo`,t.entre(-20,8)*J,t.entre(18,30)*J,t.entre(.8,1.6),e)}passo(e,t){let n=this.sorteio;this.t=Math.min(1,this.t+t/this.duracao),this.desde+=t,this.passoEstrada(e,t),this.t>=1&&(this.fica-=t),this.ateRetrovisor-=t,this.atePainel-=t,this.ateAlerta-=t;let r=e.fase!==this.faseAnterior;this.faseAnterior=e.fase;let i=e.fase,a=e.progressoCoreografia;i!==`parando`&&i!==`parado`&&(this.olhouChao=!1),e.semSinal?(this.alvo!==`estrada`||this.alvoG!==0)&&this.olhar(`estrada`,0,0,99,e):i===`parando`&&!this.olhouChao&&e.peAteChao>.12?(this.olhouChao=!0,n.chance(.6)&&this.olhar(`fixo`,n.entre(-30,-20)*J,n.entre(24,32)*J,n.entre(.25,.45),e)):i===`baixandoDescanso`||i===`recolhendoDescanso`?(r||this.fica<=0&&this.t>=1)&&this.olhar(`fixo`,n.entre(-44,-34)*J,n.entre(36,46)*J,n.entre(.9,1.6),e):i===`apoiandoMoto`||i===`levantandoMoto`?r?this.olhar(`fixo`,n.entre(-14,-4)*J,n.entre(16,24)*J,.9,e):this.fica<=0&&this.t>=1&&this.olhar(`fixo`,n.entre(-30,0)*J,n.entre(8,26)*J,n.entre(.6,1.1),e):i===`descendo`||i===`montando`?(r||this.fica<=0&&this.t>=1)&&(i===`descendo`?a<.2?this.olhar(`fixo`,n.entre(-34,-24)*J,n.entre(36,44)*J,.35,e):a<.6?this.olhar(`fixo`,n.entre(-12,2)*J,n.entre(22,30)*J,.5,e):a<.8?this.olhar(`fixo`,n.entre(4,14)*J,n.entre(24,32)*J,.3,e):this.olhar(`fixo`,n.entre(-24,-10)*J,n.entre(4,10)*J,.6,e):a<.3?this.olhar(`fixo`,n.entre(14,26)*J,n.entre(30,38)*J,.5,e):a<.7?this.olhar(`fixo`,n.entre(-4,10)*J,n.entre(24,32)*J,.5,e):this.olhar(`fixo`,n.entre(-6,6)*J,n.entre(12,22)*J,.5,e)):e.alerta&&this.ateAlerta<=0&&this.t>=1?(this.ateAlerta=n.entre(kg.alertaS[0],kg.alertaS[1]),i===`emPe`?this.olhar(`fixo`,n.entre(40,50)*J,n.entre(24,30)*J,n.entre(.6,.9),e):this.olhar(`fixo`,0,n.entre(25,30)*J,n.entre(.45,.8),e)):i===`rodando`||i===`saindo`||i===`parando`?r&&i===`saindo`||this.alvo===`fixo`&&e.v>3&&this.fica>.7?this.olhar(`estrada`,0,0,n.entre(.8,1.6),e):this.fica<=0&&this.t>=1&&this.sortearAndando(e):this.fica<=0&&this.t>=1&&(i===`emPe`?this.sortearEmPe(e):this.sortearParado(e));let o=ig(this.t),s=1-Math.exp(-this.desde/Ag),c=this.alvoG+(this.alvo===`estrada`?this.estradaG:0),l=this.alvoA+(this.alvo===`estrada`?this.estradaA(e):0);this.guinada=this.filtroG.passo(og(X(this.deG+this.embaloG*s,c,o),kg.limiteRad*1.4),34,1,t),this.arfagem=this.filtroA.passo(X(this.deA+this.embaloA*s,l,o),34,1,t)}},Mg=[{onda:5.2,amplitude:.0062},{onda:2.1,amplitude:.0034},{onda:.82,amplitude:.0013},{onda:.36,amplitude:45e-5}],Ng=.36,Pg=.3,Fg=2.6;function Ig(e,t,n=1){if(e<1||Zh(e*5+1,t)>=Ng*n)return null;let r=Zh(e*5+2,t),i=Zh(e*5+3,t),a=r<.5?`buraco`:r<.82?`lombada`:`costela`,o=a===`buraco`?X(.32,.55,i):a===`lombada`?X(.45,.9,i):X(1.8,3,i),s=Zh(e*5+4,t),c=a===`buraco`?-X(.018,.042,s):a===`lombada`?X(.022,.05,s):X(.006,.011,s);return{tipo:a,centro:(e+X(.15,.85,Zh(e*5+5,t)))*46,meio:o,altura:c}}function Lg(e,t){let n=Math.abs(t-e.centro)/e.meio;if(n>=1)return 0;if(e.tipo===`costela`){let r=(t-e.centro)/.62;return e.altura*ig((1-n)*2.2)*Math.sin(2*Math.PI*r)}return e.altura*ig(Z(n,1,.12))}var Rg=class{rugosidade=1;obstaculos=1;semente;leitores;decididos=new Map;constructor(e){this.semente=e,this.leitores=[0,1,2].map(()=>({numero:NaN,perto:[null,null,null],camadas:Mg.map((t,n)=>new eg(e+17*(n+1))),qualidade:new eg(e+7)}))}carregar(e,t){if(t!==e.numero){e.numero=t;for(let n=0;n<3;n++)e.perto[n]=this.obstaculo(t-1+n);if(this.decididos.size>24)for(let e of this.decididos.keys())e<t-6&&this.decididos.delete(e)}}obstaculo(e){let t=this.decididos.get(e);return t===void 0&&(t=Ig(e,this.semente,this.obstaculos),this.decididos.set(e,t)),t}presenca(e){return Q(Z(e,Pg,Fg))}altura(e,t=2){let n=this.leitores[t],r=0;for(let t=0;t<Mg.length;t++)r+=Mg[t].amplitude*n.camadas[t].ler(e/(Mg[t].onda*.5));r*=X(.55,1.35,.5+.5*Y(n.qualidade.ler(e/38),-1,1))*this.rugosidade,this.carregar(n,Math.floor(e/46));for(let t=0;t<3;t++){let i=n.perto[t];i&&(r+=Lg(i,e))}return r}impactoAFrente(e,t){let n=this.leitores[1];this.carregar(n,Math.floor(e/46));let r=0;for(let i=0;i<3;i++){let a=n.perto[i];if(!a)continue;let o=a.centro-a.meio,s=a.centro+a.meio;o<e+t&&s>e&&(r=Math.max(r,a.tipo===`costela`?a.altura*2.2:Math.abs(a.altura)))}return r}},zg={massaChassi:112,massaPiloto:60,massaRodaD:13,massaRodaT:16,inerciaArfagem:27,alturaCentroM:.63,parteTraseira:.56,bancoAtrasM:.2,molaD:6900,molaT:17200,progressaoD:2.2,progressaoT:2.8,compressaoD:430,retornoD:900,compressaoT:820,retornoT:1750,molaPneu:135e3,amortecimentoPneu:420,forcaMaximaPneu:9e3,batente:26e6,folgaBatenteM:.02,batenteMaximo:7e3,sagD:.29,sagT:.3,subidaMaximaPiso:4,arfagemLivre:.17,molaArfagem:26e3,amortecimentoArfagem:900,hzBanco:3,zetaBanco:.5,hzPernas:1.7,zetaPernas:.75,antiAfundamento:.5},Bg=4,Vg=class{y=0;vy=0;ang=0;w=0;yD=0;vD=0;yT=0;vT=0;yP=0;vP=0;aceleracaoVertical=0;compressaoD=0;compressaoT=0;contatoD=!0;contatoT=!0;cursoD;cursoT;frente;tras;sagD;sagT;pesoD;pesoT;massaTotal;entreEixos;pisoDAnt=0;pisoTAnt=0;constructor(e,t,n){let r=zg;this.entreEixos=e,this.cursoD=t,this.cursoT=n,this.frente=e*r.parteTraseira,this.tras=e-this.frente,this.sagD=t*r.sagD,this.sagT=n*r.sagT;let i=r.massaChassi+r.massaPiloto;this.massaTotal=i+r.massaRodaD+r.massaRodaT,this.pesoD=(i*(1-r.parteTraseira)+r.massaRodaD)*ng,this.pesoT=(i*r.parteTraseira+r.massaRodaT)*ng}get centroZ(){return this.entreEixos/2-this.frente}get alturaNaOrigem(){return this.y+this.centroZ*this.ang}get alturaBanco(){return this.y+zg.bancoAtrasM*this.ang}get relativoBanco(){return this.yP-this.alturaBanco}iniciar(e){if(this.y=this.vy=this.ang=this.w=0,this.yD=this.vD=this.yT=this.vT=0,this.yP=this.vP=0,this.pisoDAnt=this.pisoTAnt=0,this.compressaoD=this.compressaoT=0,e<1){let t={pisoD:0,pisoT:0,aceleracao:0,carga:e,alivio:0,apoio:1-e};for(let e=0;e<960;e++)this.passo(t,1/240)}}forca(e,t,n){let r=zg,i=n?r.molaD:r.molaT,a=n?r.progressaoD:r.progressaoT,o=t>0?n?r.compressaoD:r.compressaoT:n?r.retornoD:r.retornoT,s=n?this.sagD:this.sagT,c=n?this.cursoD:this.cursoT,l=i*e*(1+a*Math.max(0,e))+o*t/(1+Math.abs(t)*.9),u=c-s-r.folgaBatenteM;e>u&&(l+=Math.min(r.batenteMaximo,r.batente*(e-u)*(e-u)+45e3*(e-u)*Y(t,0,3)));let d=-s+r.folgaBatenteM;return e<d&&(l-=Math.min(r.batenteMaximo,r.batente*(d-e)*(d-e)-45e3*(d-e)*Y(t,-3,0))),l}segurarCurso(e){let t=zg,n=e?-this.frente:this.tras,r=e?this.sagD:this.sagT,i=e?this.cursoD:this.cursoT,a=1/(e?t.massaRodaD:t.massaRodaT),o=a+1/t.massaChassi+n*n/t.inerciaArfagem,s=(e?this.yD:this.yT)-(this.y+n*this.ang),c=s>i-r?s-(i-r):s<-r?s+r:0;if(c===0)return;let l=(e?this.vD:this.vT)-(this.vy+n*this.w),u=c/o,d=l*c>0?l/o:0;e?(this.yD-=u*a,this.vD-=d*a):(this.yT-=u*a,this.vT-=d*a),this.y+=u/t.massaChassi,this.vy+=d/t.massaChassi,this.ang+=u*n/t.inerciaArfagem,this.w+=d*n/t.inerciaArfagem}passo(e,t){let n=zg,r=t/Bg,i=n.subidaMaximaPiso*t,a=this.pisoDAnt+Y(e.pisoD-this.pisoDAnt,-i,i),o=this.pisoTAnt+Y(e.pisoT-this.pisoTAnt,-i,i),s=(a-this.pisoDAnt)/t,c=(o-this.pisoTAnt)/t,l=Y(e.carga,0,1),u=Z(e.alivio,0,.03),d=n.hzBanco+(n.hzPernas-n.hzBanco)*u,f=n.zetaBanco+(n.zetaPernas-n.zetaBanco)*u,p=n.massaPiloto*(2*Math.PI*d)**2,m=2*f*Math.sqrt(p*n.massaPiloto),h=e.aceleracao,g=-this.massaTotal*h*n.alturaCentroM*(h>0?1-n.antiAfundamento:1),_=n.massaPiloto*ng*(1-l),v=Q(e.apoio)*(1-l)*60,y=0;for(let t=0;t<Bg;t++){let i=(t+1)/Bg,u=this.pisoDAnt+(a-this.pisoDAnt)*i,d=this.pisoTAnt+(o-this.pisoTAnt)*i,f=this.yD-(this.y-this.frente*this.ang),h=this.yT-(this.y+this.tras*this.ang),b=this.vD-(this.vy-this.frente*this.w),x=this.vT-(this.vy+this.tras*this.w),S=this.forca(f,b,!0),C=this.forca(h,x,!1),w=this.y+n.bancoAtrasM*this.ang,T=this.vy+n.bancoAtrasM*this.w,E=(p*(w+e.alivio-this.yP)+m*(T-this.vP))*l,D=-n.massaPiloto*ng*l;E=D+sg(E-D,25);let O=n.molaPneu*(u-this.yD)+n.amortecimentoPneu*(s-this.vD),k=n.molaPneu*(d-this.yT)+n.amortecimentoPneu*(c-this.vT);this.contatoD=O>-this.pesoD,this.contatoT=k>-this.pesoT,O=Y(O,-this.pesoD,n.forcaMaximaPneu),k=Y(k,-this.pesoT,n.forcaMaximaPneu);let A=Math.abs(this.ang)-n.arfagemLivre,j=A>0?-Math.sign(this.ang)*n.molaArfagem*A-n.amortecimentoArfagem*this.w:0,M=(S+C-E+_+v)/n.massaChassi,N=(-this.frente*S+this.tras*C-n.bancoAtrasM*(E-_)+g+j)/n.inerciaArfagem;y+=M,this.vy+=M*r,this.w+=N*r,this.vD+=(O-S)/n.massaRodaD*r,this.vT+=(k-C)/n.massaRodaT*r,this.vP+=E/n.massaPiloto*r,this.y+=this.vy*r,this.ang+=this.w*r,this.yD+=this.vD*r,this.yT+=this.vT*r,this.yP+=this.vP*r,this.segurarCurso(!0),this.segurarCurso(!1)}if(l<1){let e=(1-l)*Math.min(1,t*30);this.yP+=(this.alturaBanco-this.yP)*e,this.vP+=(this.vy-this.vP)*e}this.aceleracaoVertical+=(y/Bg-this.aceleracaoVertical)*Math.min(1,t*60),this.pisoDAnt=a,this.pisoTAnt=o,this.compressaoD=Y(this.yD-(this.y-this.frente*this.ang),-this.sagD,this.cursoD-this.sagD),this.compressaoT=Y(this.yT-(this.y+this.tras*this.ang),-this.sagT,this.cursoT-this.sagT)}},Hg=[15,28,42,58],Ug=[10,22,34,48],Wg=70*Math.PI/180,Gg={referenciaS:.48,fecha:[0,.13],puxa:[.04,.16],pe:[.13,.2,.225,.32],engata:.2,solta:[.23,.43],abre:[.31,.48]},Kg={subir:.44,reduzir:.46},qg=.2,Jg=1.2,Yg={vai:.5,volta:.52},Xg=[0,290,185,136,108,91],Zg=1400,Qg=2,$g=.8,e_=.55,t_=class{marcha=0;rpm=0;acelerador=0;embreagem=0;freioDianteiro=0;freioTraseiro=0;cambio=0;prepara=0;dedosEmbreagem=0;dedosFreio=0;tranco=0;largada=99;sorteio;ruidoPunho;ruidoMotor;etapa=`livre`;sentido=1;tEtapa=0;duracao=Gg.referenciaS;descanso=0;desvio=0;aNaTroca=0;clique=99;segura=.1;soltura=new dg(1);baseAcelerador=new lg;mAcelerador=new lg;mEmbreagem=new lg;mFreioD=new lg;mFreioT=new lg;mCambio=new lg;mPrepara=new lg;mTranco=new lg;dedosE=new dg;dedosF=new dg;constructor(e,t){this.sorteio=e,this.ruidoPunho=new eg(t+3),this.ruidoMotor=new eg(t+5),this.sortearDesvio(),this.segura=e.entre(.04,.16)}iniciar(e,t){let n=e*3.6,r=1;for(let e=0;e<Hg.length;e++)n>(Hg[e]+Ug[e])/2&&(r=e+2);this.marcha=r,this.soltura.ir(+(e>Qg||!t)),this.embreagem=e>Qg||!t?0:1,this.mEmbreagem.ir(this.embreagem),this.dedosE.ir(this.embreagem),this.dedosEmbreagem=this.embreagem,this.rpm=t?this.rpmEngatada(e):0,this.etapa=`livre`,this.largada=99;let i=t&&e>1?this.demanda(e,0):0;this.baseAcelerador.ir(i),this.mAcelerador.ir(i),this.acelerador=i}get peOcupado(){return this.etapa===`trocando`?this.tEtapa<this.duracao*.6:this.etapa===`preparando`||this.clique<.32}get trocando(){return this.etapa===`trocando`}cliqueNeutro(){this.marcha===1&&this.clique>.4&&(this.clique=0)}sortearDesvio(){this.desvio=this.sorteio.entre(-1.2,1.4)}rpmEngatada(e){return Math.max(Zg,e*3.6*Xg[this.marcha])}demanda(e,t){let n=.15+.0022*e*e,r=Math.max(0,t+n);return Y(.055+.05*r+.0035*e*r,0,.62)*Z(t,-.5,-.12)}passo(e,t){let n=e.motorLigado&&e.naMoto,r=e.andando||e.v>.4;this.descanso=Math.max(0,this.descanso-t),this.clique+=t,this.clique-t<.15&&this.clique>=.15&&this.marcha===1&&(this.marcha=0);let i=e.a<-2.5&&this.marcha===2?X(.56,1.02,Z(e.a,-2.5,-5)):.56,a=(e.v+Y(e.a,-6,4)*i)*3.6,o=this.marcha>=1&&this.marcha<5&&e.a>-.25&&a>Hg[this.marcha-1]+this.desvio&&this.soltura.u>=1,s=e.a<-.3?e.v/-e.a:1/0,c=this.marcha>1&&s>Jg&&a<Ug[this.marcha-2]+this.desvio*.7;if(this.etapa===`livre`&&this.descanso<=0&&r&&e.peEsquerdoNaPedaleira&&e.naMoto&&e.maoEsquerdaNaManopla&&(o||c)&&(this.etapa=`preparando`,this.sentido=c?-1:1,this.tEtapa=0),this.etapa===`preparando`){this.tEtapa+=t;let n=this.sentido>0?Kg.subir:Kg.reduzir,r=this.sentido>0?o:c;!e.peEsquerdoNaPedaleira||!r&&this.tEtapa<n*.5&&n_(a,this.marcha,this.sentido)?(this.etapa=`livre`,this.descanso=.3):this.tEtapa>=n&&(this.etapa=`trocando`,this.tEtapa=0,this.duracao=this.sentido<0&&e.a<-4?this.sorteio.entre(.4,.43):this.sorteio.entre(.41,.54),this.aNaTroca=e.a)}let l=1,u=0,d=0,f=0;if(this.etapa===`trocando`){let n=this.duracao/Gg.referenciaS,r=this.tEtapa/n;this.tEtapa+=t;let i=this.tEtapa/n;if(r<Gg.engata&&i>=Gg.engata&&(this.marcha=Y(this.marcha+this.sentido,1,5)),l=1-Q(Z(i,Gg.fecha[0],Gg.fecha[1]))+Q(Z(i,Gg.abre[0],Gg.abre[1])),u=Q(Z(i,Gg.puxa[0],Gg.puxa[1]))-this.volta(Z(i,Gg.solta[0],Gg.solta[1])),d=this.sentido*ag(i,Gg.pe[0],Gg.pe[1],Gg.pe[2],Gg.pe[3]),this.sentido>0){let e=Y(this.aNaTroca+.5,.5,2.6);f=-.85*e*ag(i,.03,.11,.3,.42)+.35*e*ag(i,.38,.44,.45,.5)}else f=.25*ag(i,.04,.12,.16,.26)-.75*ag(i,.27,.36,.4,.5);if(i>=Gg.referenciaS){this.etapa=`livre`;let t=this.sentido>0;this.sortearDesvio(),this.descanso=t?this.sorteio.entre(.7,1.1):e.a<-2.5?.05:this.sorteio.entre(.25,.5),!t&&e.a<-2.5&&s>1&&this.marcha>1&&e.peEsquerdoNaPedaleira&&a<Ug[this.marcha-2]&&(this.etapa=`preparando`,this.tEtapa=Kg.reduzir*.6)}}this.clique<.34&&(d+=.5*ag(this.clique,.02,.14,.17,.3)),this.cambio=Y(this.mCambio.passo(d,75,1,t),-1,1);let p=this.etapa===`preparando`&&this.tEtapa>=(this.sentido>0?Kg.subir:Kg.reduzir)-qg||this.etapa===`trocando`&&this.tEtapa<this.duracao*.68?this.sentido:+(this.clique<.25);this.prepara=Y(this.mPrepara.passo(p,p===0?19:21,1,t),-1,1),!r&&this.marcha>1&&this.soltura.u<=0&&(this.marcha=1),!e.naMoto&&!e.motorLigado&&!r&&(this.marcha=1);let m=e.andando&&!e.parando,h=e.naMoto&&e.maoEsquerdaNaManopla,g=!1;n&&h&&(this.marcha===0?g=m:r?e.v+Y(e.a,-6,0)*.45<Qg&&(g=e.parando||e.a<-.35&&this.largada>1.5):g=!0,this.marcha===0&&g&&this.soltura.u<=.02&&(this.marcha=1)),!g&&this.soltura.u<1&&e.naMoto&&r&&this.marcha>0&&n&&(this.largada>90||this.soltura.u<=0)&&(this.largada=0),this.largada+=t,this.soltura.passo(g?-1:1,g?.2:n&&r?$g:.9,t);let _=1-this.perfilSoltura(this.soltura.u);this.embreagem=Y(this.mEmbreagem.passo(Math.max(_,u),80,1,t),0,1);let v=0;if(n&&r&&this.marcha>0&&!e.parando&&(v=this.demanda(e.v,e.a)+.012*this.ruidoPunho.ler(e.tempo*.8)*Z(e.a,-.3,0),this.largada<1.4&&e.a>.1)){let t=X(.25,.47,Z(e.a,.6,3.6));v=Math.max(v,t*ag(this.largada,-.1,.15,.95,1.4))}this.baseAcelerador.passo(v,v<this.baseAcelerador.x?15:9,1,t),this.acelerador=Y(this.mAcelerador.passo(Math.max(0,this.baseAcelerador.x)*l,80,1,t),0,1);let y=r?Math.max(0,-e.a-e_):0,b=X(.45,.75,Z(y,.3,6)),x=Y(1.35*b*y/6.5,0,1),S=Y(2.4*(1-b)*y/6.5,0,1);!r&&e.naMoto&&e.motorLigado&&(S=.34,x=this.segura),e.peDireitoNoPedal||(S=0),e.naMoto||(x=0);let C=e.naMoto&&(y>.08||e.v<5&&e.a<-.15||!r&&e.motorLigado);this.dedosF.passo(C?1:-1,C?Yg.vai:Yg.volta,t),this.dedosFreio=this.dedosF.u,this.freioDianteiro=Y(this.mFreioD.passo(x*Q(Z(this.dedosF.u,.7,1)),x>this.mFreioD.x?24:18,1,t),0,1),this.freioTraseiro=Y(this.mFreioT.passo(S,S>this.mFreioT.x?20:14,1,t),0,1);let w=h&&(this.etapa!==`livre`||this.soltura.u<.98||n&&e.v<3&&this.marcha>0||g);this.dedosE.passo(w?1:-1,w?Yg.vai:Yg.volta,t),this.dedosEmbreagem=this.dedosE.u;let T=Zg+this.acelerador*3800,E=X(this.marcha>0?this.rpmEngatada(e.v):T,T,Q(this.embreagem*1.15));E+=28*this.ruidoMotor.ler(e.tempo*1.7),e.motorLigado||(E=0),this.rpm+=(E-this.rpm)*cg(t,e.motorLigado?.09:.32),!e.motorLigado&&this.rpm<5&&(this.rpm=0),this.tranco=this.mTranco.passo(f,42,.9,t)}volta(e){return .45*Q(e*1.7)+.55*Q(Z(e,.3,1))}perfilSoltura(e){return .4*Q(e*2.6)+.6*ig(Z(e,.22,1))}};function n_(e,t,n){return n>0?t>=5||e<Hg[t-1]-4:t<=1||e>Ug[t-2]+4}var r_=1/240,i_=.25,a_=-25*J,o_=.35,s_=class{cin;piso;susp;trans;fases;olhar;corpo;tempo=0;pisoD=0;pisoT=0;inclinacao=0;taxa=0;esterco=0;aTotal=0;jerk=0;motorLigado=!1;rugosidadeAlvo=1;descansoRad=0;op;ruidos;apoioMola=new lg;eFases={vDados:0,v:0,a:0,ligado:!1,semSinal:!1,peOcupado:!1,marcha:0};eTrans={tempo:0,v:0,a:0,motorLigado:!1,andando:!1,parando:!1,naMoto:!0,peEsquerdoNaPedaleira:!1,peDireitoNoPedal:!0,maoEsquerdaNaManopla:!0};eSusp={pisoD:0,pisoT:0,aceleracao:0,carga:1,alivio:0,apoio:0};eOlhar={fase:`parado`,tempoNaFase:0,v:0,curvaturaAntecipada:0,alerta:!1,semSinal:!1,peAteChao:0,progressoCoreografia:0};eCorpo={tempo:0,fase:`parado`,tempoNaFase:0,v:0,a:0,inclinacaoCurva:0,inclinacaoPernas:0,inclinacaoDescanso:0,curvaturaAntecipada:0,esterco:0,largada:99,olharGuinada:0,aceleracaoVertical:0,relativoBanco:0,impacto:0,peEsquerdoNoChao:0,peDireitoNoChao:0,foraDaMoto:0,mao:0,marcha:0,motorLigado:!1};constructor(e,t){this.op=e,this.ruidos=[71,72,73,74].map(e=>new tg(t+e)),this.cin=new hg(e.entreEixosM),this.piso=new Rg(t),this.susp=new Vg(e.entreEixosM,e.cursoDianteiroM,e.cursoTraseiroM),this.trans=new t_($h(t+1),t),this.fases=new Og($h(t+2)),this.olhar=new jg($h(t+3)),this.corpo=new _g($h(t+4),t),this.cin.distancia=$h(t+5).entre(0,30)}iniciar(e,t,n){this.cin.iniciar(e),this.motorLigado=t,this.fases.iniciar(e.velocidade,n),this.trans.iniciar(e.velocidade,t),this.susp.iniciar(this.fases.carga),this.apoioMola.ir(ig(this.fases.apoio.u)),this.atualizarAngulos(0),this.prepararCorpo(),this.corpo.iniciar(this.eCorpo),this.completarCorpo()}completarCorpo(){let e=this.corpo.s;e.olharGuinadaRad=this.olhar.guinada,e.olharArfagemRad=this.olhar.arfagem,e.dedosEmbreagem=this.trans.dedosEmbreagem,e.dedosFreio=this.trans.dedosFreio,e.preparaCambio=this.trans.prepara}atualizarAngulos(e){let t=this.fases,n=this.cin;e>0&&this.apoioMola.passo(ig(t.apoio.u),17,.56,e);let r=Y(this.apoioMola.x,-.05,1.08);if(this.descansoRad=this.op.inclinacaoDescansoRad,this.op.limiteDescanso&&t.apoio.u>0){let e=this.op.limiteDescanso(this.susp.alturaNaOrigem,this.susp.ang);Number.isFinite(e)&&(this.descansoRad=Y(e,0,25*J))}let i=this.piso.presenca(n.v)*Math.min(2,this.piso.rugosidade),a=n.inclinacao*(1-Y(r,0,1))+t.inclinacaoPernas-this.descansoRad*r+.4*J*i*this.ruidos[2].ler(n.distancia/8);e>0&&(this.taxa+=((a-this.inclinacao)/e-this.taxa)*cg(e,.02)),this.inclinacao=a;let o=Q(Z(n.v,.15,.7))*(1-Q(Z(n.v,2.4,5))),s=(1-Q(Z(n.v,0,.5)))*(1-r),c=1.15*J*o*this.ruidos[0].ler(this.tempo*1.25)+.8*J*s*this.ruidos[1].ler(this.tempo*.11)+.38*J*i*this.ruidos[3].ler(n.distancia/2.6);this.esterco=n.esterco+n.contraesterco+c+a_*t.guidaoEstacionado}prepararCorpo(){let e=this.fases,t=this.eCorpo,n=this.cin;t.tempo=this.tempo,t.fase=e.fase,t.tempoNaFase=e.tempoNaFase,t.v=n.v,t.a=this.aTotal,t.inclinacaoCurva=n.inclinacao*(1-Y(this.apoioMola.x,0,1)),t.inclinacaoPernas=e.inclinacaoPernas,t.inclinacaoDescanso=-this.descansoRad*this.apoioMola.x,t.curvaturaAntecipada=n.curvaturaAntecipada,t.esterco=this.esterco,t.largada=this.trans.largada,t.olharGuinada=this.olhar.guinada,t.aceleracaoVertical=this.susp.aceleracaoVertical,t.relativoBanco=this.susp.relativoBanco,t.peEsquerdoNoChao=Og.noChao(e.peE),t.peDireitoNoChao=Og.noChao(e.peD),t.foraDaMoto=e.foraDaMoto,t.mao=e.mao.u,t.marcha=this.trans.marcha,t.motorLigado=this.motorLigado}passo(e,t,n,r){this.tempo+=r,this.motorLigado=t;let i=this.cin,a=this.fases,o=this.trans,s=n===`semSinal`;i.passo(e,r),this.piso.rugosidade+=(this.rugosidadeAlvo-this.piso.rugosidade)*cg(r,.8);let c=this.eFases;c.vDados=i.vDados,c.v=i.v,c.a=i.a,c.ligado=t,c.semSinal=s,c.peOcupado=o.peOcupado,c.marcha=o.marcha,a.passo(c,r),a.pedeNeutro&&o.cliqueNeutro();let l=this.eTrans;l.tempo=this.tempo,l.v=i.v,l.a=i.a,l.motorLigado=t,l.andando=a.andando,l.parando=a.fase===`parando`,l.naMoto=a.naMoto&&a.fase!==`apoiandoMoto`&&a.fase!==`levantandoMoto`,l.peEsquerdoNaPedaleira=a.peE.em===`pedaleira`,l.peDireitoNoPedal=a.peD.em===`pedaleira`,l.maoEsquerdaNaManopla=a.mao.u<=.02,o.passo(l,r);let u=this.aTotal;this.aTotal=i.a+o.tranco*Q(Z(i.v,.5,2)),this.jerk+=((this.aTotal-u)/r-this.jerk)*cg(r,.018);let d=this.op.entreEixosM/2,f=this.piso.presenca(i.v);this.pisoD=f>0?f*this.piso.altura(i.distancia+d,0):0,this.pisoT=f>0?f*this.piso.altura(i.distancia-d,1):0;let p=this.eSusp;p.pisoD=this.pisoD,p.pisoT=this.pisoT,p.aceleracao=this.aTotal,p.carga=a.carga,p.alivio=this.corpo.s.alivioM,p.apoio=Y(this.apoioMola.x,0,1),this.susp.passo(p,r),this.atualizarAngulos(r);let m=this.eOlhar;m.fase=a.fase,m.tempoNaFase=a.tempoNaFase,m.v=i.v,m.curvaturaAntecipada=i.curvaturaAntecipada,m.alerta=n===`alerta`,m.semSinal=s,m.peAteChao=a.peE.avanco(`chao`),m.progressoCoreografia=a.corpo.u,this.olhar.passo(m,r),this.prepararCorpo(),this.eCorpo.impacto=i.v>5?this.piso.impactoAFrente(i.distancia-d,d*2+i.v*.5):0,this.corpo.passo(this.eCorpo,r),this.completarCorpo()}};function c_(){let e=()=>({preso:!1,x:0,z:0,giro:0,passo:0,deX:0,deZ:0,deGiro:0});return{raiz:{valida:!1,x:0,y:0,z:0,giro:0,escala:1,tempo:0},peEsquerdo:e(),peDireito:e()}}function l_(e){let t=e=>({de:e,para:e,u:0});return{tempo:0,fase:`parado`,tempoNaFase:0,progressoFase:0,motorLigado:!1,rpm:0,velocidadeMs:0,aceleracaoLongitudinal:0,aceleracaoLateral:0,trancoLongitudinal:0,curvatura:0,inclinacaoRad:0,taxaInclinacaoRad:0,estercoRad:0,comandos:{acelerador:0,embreagem:0,freioDianteiro:0,freioTraseiro:0,cambio:0,marcha:0},piso:{dianteira:0,traseira:0},suspensao:{dianteira:0,traseira:0},corpo:{verticalM:0,arfagemRad:0,aceleracaoVertical:0},peEsquerdoNoChao:1,peDireitoNoChao:0,descanso:0,apoio:0,foraDaMoto:0,semente:e,distanciaM:0,alturaPisoEm:()=>0,pes:{esquerdo:t(`chao`),direito:t(`pedaleira`)},coreografia:`nenhuma`,progressoCoreografia:0,toqueDescanso:0,cargaPiloto:1,piloto:{troncoArfagemRad:0,troncoRolagemRad:0,troncoGuinadaRad:0,baciaLateralM:0,baciaVerticalM:0,baciaFrenteM:0,olharGuinadaRad:0,olharArfagemRad:5*J,cabecaRolagemRad:0,cabecaBalancoRad:0,respiracao:0,pesoLateral:0,apertoJoelhoE:0,apertoJoelhoD:0,dedosEmbreagem:0,dedosFreio:0,preparaCambio:0,maoNaCoxa:0,alivioM:0,relaxamento:0},ajustes:{rugosidade:1,obstaculos:1},memoriaPiloto:c_()}}var u_=Object.keys(l_(0).piloto),d_=34+u_.length;function f_(){return{fase:`parado`,progressoFase:0,marcha:0,motorLigado:!1,deE:`chao`,paraE:`chao`,versaoE:0,deD:`pedaleira`,paraD:`pedaleira`,versaoD:0,coreografia:`nenhuma`,versaoC:0}}function p_(e,t){let n=e.fases;t.fase=n.fase,t.progressoFase=n.progressoFase,t.marcha=e.trans.marcha,t.motorLigado=e.motorLigado,t.deE=n.peE.de,t.paraE=n.peE.para,t.versaoE=n.peE.versao,t.deD=n.peD.de,t.paraD=n.peD.para,t.versaoD=n.peD.versao,t.coreografia=n.coreografia,t.versaoC=n.versaoCoreografia}function m_(e,t){let n=e.cin,r=e.trans,i=e.susp,a=e.fases,o=0;t[o++]=e.tempo,t[o++]=a.tempoNaFase,t[o++]=r.rpm,t[o++]=n.v,t[o++]=e.aTotal,t[o++]=n.v*n.v*n.curvatura,t[o++]=e.jerk,t[o++]=n.curvatura,t[o++]=e.inclinacao,t[o++]=e.taxa,t[o++]=e.esterco,t[o++]=r.acelerador,t[o++]=r.embreagem,t[o++]=r.freioDianteiro,t[o++]=r.freioTraseiro,t[o++]=r.cambio,t[o++]=e.pisoD,t[o++]=e.pisoT,t[o++]=i.compressaoD,t[o++]=i.compressaoT,t[o++]=i.alturaNaOrigem,t[o++]=i.ang,t[o++]=i.aceleracaoVertical,t[o++]=Og.noChao(a.peE),t[o++]=Og.noChao(a.peD),t[o++]=ig(a.descanso.u),t[o++]=a.foraDaMoto,t[o++]=n.distancia,t[o++]=a.carga,t[o++]=a.peE.percurso.u,t[o++]=a.peD.percurso.u,t[o++]=a.corpo.u;for(let n of u_)t[o++]=e.corpo.s[n];t[o++]=ig(a.apoio.u),t[o++]=a.toque.u}var h_=e=>{let t=Math.trunc(rg(e.semente??1,1)),n={entreEixosM:Y(rg(e.entreEixosM,1.356),.5,4),cursoDianteiroM:Y(rg(e.cursoDianteiroM,.18),.04,.4),cursoTraseiroM:Y(rg(e.cursoTraseiroM,.15),.04,.4),inclinacaoDescansoRad:Y(Math.abs(rg(e.inclinacaoDescansoRad,10*J)),0,20*J),limiteDescanso:e.limiteDescanso,semente:t},r=l_(t),i=new Float64Array(d_),a=new Float64Array(d_),o={velocidade:0,inclinacao:0,esterco:0},s={velocidade:0,inclinacao:0,esterco:0},c={velocidade:0,inclinacao:0,esterco:0},l=new s_(n,t),u=!1,d=0,f=f_(),p=f_();r.alturaPisoEm=e=>{let t=l.piso.presenca(r.velocidadeMs);return t>0?t*l.piso.altura(r.distanciaM+rg(e,0)):0};let m=0,h=1;function g(){let e=i[m];return e+(a[m++]-e)*h}function _(e){return e?g():i[m++]}function v(e){let t=e>=1?p:f;m=0,h=e,r.tempo=g();let n=g();r.tempoNaFase=p.fase===f.fase?n:i[1],r.rpm=g(),r.velocidadeMs=g(),r.aceleracaoLongitudinal=g(),r.aceleracaoLateral=g(),r.trancoLongitudinal=g(),r.curvatura=g(),r.inclinacaoRad=g(),r.taxaInclinacaoRad=g(),r.estercoRad=g();let a=r.comandos;a.acelerador=g(),a.embreagem=g(),a.freioDianteiro=g(),a.freioTraseiro=g(),a.cambio=g(),a.marcha=t.marcha,r.piso.dianteira=g(),r.piso.traseira=g(),r.suspensao.dianteira=g(),r.suspensao.traseira=g(),r.corpo.verticalM=g(),r.corpo.arfagemRad=g(),r.corpo.aceleracaoVertical=g(),r.peEsquerdoNoChao=g(),r.peDireitoNoChao=g(),r.descanso=g(),r.foraDaMoto=g(),r.distanciaM=g(),r.cargaPiloto=g();let o=r.pes,s=e>=1;o.esquerdo.de=t.deE,o.esquerdo.para=t.paraE,o.esquerdo.u=_(s||p.versaoE===f.versaoE),o.direito.de=t.deD,o.direito.para=t.paraD,o.direito.u=_(s||p.versaoD===f.versaoD),r.coreografia=t.coreografia,r.progressoCoreografia=_(s||p.versaoC===f.versaoC);for(let e of u_)r.piloto[e]=g();r.apoio=g(),r.toqueDescanso=g(),r.fase=t.fase,r.progressoFase=t.progressoFase,r.motorLigado=t.motorLigado}function y(e,t){l.iniciar(s,e,t),m_(l,a),p_(l,p),i.set(a),p_(l,f),d=0,o.velocidade=s.velocidade,o.inclinacao=s.inclinacao,o.esterco=s.esterco,v(1)}return{estado:r,passo(e,t){let n=e.ligado===!0&&t!==`semSinal`&&t!==`desligado`;if(!u&&!Number.isFinite(e.velocidadeMs))return;mg(e,o,s);let m=l.fases.fase,h=u&&l.tempo<o_&&(m===`parado`||m===`emPe`)&&s.velocidade>2.5;(!u||h)&&(u=!0,y(n,e.ligado===!0&&t!==`desligado`));let g=Y(rg(e.dt,0),0,i_);if(!(g>0))return;l.rugosidadeAlvo=Y(rg(r.ajustes.rugosidade,1),0,6),l.piso.obstaculos=Y(rg(r.ajustes.obstaculos,1),0,3),l.tempo===0&&(l.piso.rugosidade=l.rugosidadeAlvo);let _=d;d+=g;let b=Math.floor(d/r_+1e-9);d=Math.max(0,d-b*r_);for(let e=1;e<=b;e++){let r=Y((e*r_-_)/g,0,1);c.velocidade=X(o.velocidade,s.velocidade,r),c.inclinacao=X(o.inclinacao,s.inclinacao,r),c.esterco=X(o.esterco,s.esterco,r),e===b&&(b>1?m_(l,i):i.set(a),p_(l,f)),l.passo(c,n,t,r_)}b>0&&(m_(l,a),p_(l,p)),o.velocidade=s.velocidade,o.inclinacao=s.inclinacao,o.esterco=s.esterco,v(d/r_)},reiniciar(){let e={...r.ajustes};l=new s_(n,t),u=!1,d=0,i.fill(0),a.fill(0);let o=l_(t),{alturaPisoEm:s}=r;Object.assign(r,o,{alturaPisoEm:s,ajustes:e})}}},g_=.3,__=1.15,v_=`
#ifdef USE_MAP
  // o alfa do mapa só marca as lentes: a moto continua opaca
  diffuseColor.a = opacity;
#endif
`,y_=`
#ifdef USE_ROUGHNESSMAP
  if ( usarPintura > 0.5 ) {
    // tira a marca da cor do material (ela só serve para a chave do lote)
    diffuseColor.rgb /= max( diffuse, vec3( 1e-3 ) );
    float r = texture2D( roughnessMap, vRoughnessMapUv ).r;
    float pintura = smoothstep( 0.5, 0.9, r );
    float lum = dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
    // letras: só dentro do retângulo da arte, pelo branco da própria arte (antes de pintar)
    vec2 uvA = vMapUv;
    float dentro = step( artE.x, uvA.x ) * step( uvA.x, artE.z ) * step( artE.y, uvA.y ) * step( uvA.y, artE.w )
                 + step( artD.x, uvA.x ) * step( uvA.x, artD.z ) * step( artD.y, uvA.y ) * step( uvA.y, artD.w );
    // o painel tem ~0,15 de luminância linear e as letras ~1: o limite baixo pega também o traço fino
    float letra = min( dentro, 1.0 ) * smoothstep( 0.24, 0.5, lum );
    diffuseColor.rgb = mix( diffuseColor.rgb, corPintura * ( lum / brilhoBase ), pintura * ( 1.0 - letra ) );
    diffuseColor.rgb = mix( diffuseColor.rgb, corLetra, letra );
  }
#endif
`,b_=`
#ifdef USE_LUZES_MOTO
  vLuz = _luz;
#endif
`,x_=`
vec3 emissaoDaLente = vec3( 0.0 );
#if defined( USE_LUZES_MOTO ) && defined( USE_MAP )
  {
    float lente = 1.0 - smoothstep( 0.4, 0.85, sampledDiffuseColor.a );
    float pisca = clamp( vLuz.b * luzPiscaE + ( 1.0 - vLuz.a ) * luzPiscaD, 0.0, 2.0 );
    float claro = dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
    // a lente clara do pisca fica âmbar com a lâmpada acesa
    diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 1.0, 0.62, 0.18 ), lente * min( pisca, 1.0 ) );
    emissaoDaLente = lente * (
        vLuz.r * luzFarol * vec3( 1.0, 0.97, 0.9 ) * ( 0.06 + diffuseColor.rgb )
      + vLuz.g * luzLanterna * vec3( 1.0, 0.05, 0.03 ) * ( 0.08 + diffuseColor.r )
      + pisca * vec3( 1.0, 0.42, 0.03 ) * ( 0.12 + claro ) );
    totalEmissiveRadiance += emissaoDaLente;
  }
#endif
`,S_=`
#if defined( USE_LUZES_MOTO ) && defined( USE_MAP )
  {
    // só a luz é cortada: a lente nunca fica mais escura que apagada
    vec3 semLuz = outgoingLight - emissaoDaLente;
    float picoSem = max( max( semLuz.r, semLuz.g ), semLuz.b );
    float pico = max( max( outgoingLight.r, outgoingLight.g ), outgoingLight.b );
    float teto = max( ${__.toFixed(3)}, picoSem );
    float k = pico > teto ? clamp( ( teto - picoSem ) / max( pico - picoSem, 1e-4 ), 0.0, 1.0 ) : 1.0;
    outgoingLight = semLuz + k * emissaoDaLente;
  }
#endif
`,C_={farol:1,lanterna:.5,freio:1.4,pisca:1.6},w_=class extends z{isMaterialMoto=!0;defaultAttributeValues={_luz:[0,0,0,1]};pintura={corPintura:{value:new w(1,1,1)},corLetra:{value:new w(1,1,1)},usarPintura:{value:0},brilhoBase:{value:g_},artE:{value:new Ye(2,2,-1,-1)},artD:{value:new Ye(2,2,-1,-1)}};luzes={luzFarol:{value:0},luzLanterna:{value:0},luzPiscaE:{value:0},luzPiscaD:{value:0}};get comLuzes(){return this.defines?.USE_LUZES_MOTO!==void 0}ligarLuzes(){this.defines={...this.defines,USE_LUZES_MOTO:``}}acender(e,t,n,r){let i=this.luzes;i.luzFarol.value=e,i.luzLanterna.value=t,i.luzPiscaE.value=n,i.luzPiscaD.value=r}constructor(e){super(e),this.onBeforeCompile=e=>{Object.assign(e.uniforms,this.pintura,this.luzes),e.vertexShader=e.vertexShader.replace(`void main() {`,`#ifdef USE_LUZES_MOTO
attribute vec4 _luz;
varying vec4 vLuz;
#endif
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+b_),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`#ifdef USE_LUZES_MOTO
varying vec4 vLuz;
uniform float luzFarol;
uniform float luzLanterna;
uniform float luzPiscaE;
uniform float luzPiscaD;
#endif
void main() {`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+x_).replace(`#include <opaque_fragment>`,S_+`#include <opaque_fragment>`).replace(`uniform vec3 diffuse;`,`uniform vec3 diffuse;
uniform vec3 corPintura;
uniform vec3 corLetra;
uniform float usarPintura;
uniform float brilhoBase;
uniform vec4 artE;
uniform vec4 artD;`).replace(`#include <map_fragment>`,`#include <map_fragment>
`+v_+y_)}}customProgramCacheKey(){return`moto-pintura-2`}copy(e){super.copy(e);let t=e.pintura;return t&&(this.pintura.corPintura.value.copy(t.corPintura.value),this.pintura.corLetra.value.copy(t.corLetra.value),this.pintura.usarPintura.value=t.usarPintura.value,this.pintura.brilhoBase.value=t.brilhoBase.value,this.pintura.artE.value.copy(t.artE.value),this.pintura.artD.value.copy(t.artD.value)),this}definirPintura(e){let t=!!e&&/^#?[0-9a-f]{6}$/i.test(e);if(this.pintura.usarPintura.value=+!!t,!t){this.color.setRGB(1,1,1);return}let n=this.pintura.corPintura.value.set(e.startsWith(`#`)?e:`#${e}`),r=n.clone().convertLinearToSRGB(),i=e=>(240+Math.round(Math.min(1,Math.max(0,e))*15))/255;this.color.setRGB(i(r.r),i(r.g),i(r.b),`srgb`);let a=.2126*n.r+.7152*n.g+.0722*n.b;this.pintura.corLetra.value.setRGB(a>.35?.02:1,a>.35?.02:1,a>.35?.02:1)}};function T_(e){return e.length>0&&e.every(e=>e.userData?.mascaraPintura===1)}function E_(e,t){return t&&e.mascaraPintura?t.toLowerCase():``}function D_(e,t){let n=E_(e,t),r=e.copiasLivres.get(n)?.pop();if(r)return r;let i=n?k_(e,n):e.materiais,a=new Map,o=e=>{let t=e.clone();return e.comLuzes&&t.ligarLuzes(),t};for(let[t,n]of e.materiais){let e=i.get(t)??n;a.set(t,{opaco:o(e.opaco),translucido:o(e.translucido)})}return a}function O_(e,t,n){for(let e of n.values())for(let t of[e.opaco,e.translucido])t.acender?.(0,0,0,0);let r=E_(e,t),i=e.copiasLivres.get(r);i?i.includes(n)||i.push(n):e.copiasLivres.set(r,[n])}function k_(e,t){let n=t.toLowerCase(),r=e.pinturas.get(n);if(!r){r=new Map;for(let[t,i]of e.materiais){let e=i.opaco.clone(),a=i.translucido.clone();for(let[t,n]of[[i.opaco,e],[i.translucido,a]])t.comLuzes&&n.ligarLuzes();e.definirPintura?.(n),a.definirPintura?.(n),r.set(t,{opaco:e,translucido:a})}e.pinturas.set(n,r)}return r}var A_=`malha_elo_`,j_=.42,M_=15e3,N_=()=>({BASE_URL:`./`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1,VITE_COA_MISSOES_URL:`https://34-28-129-150.sslip.io/missoes-api`,VITE_COA_SUPABASE_ANON_KEY:`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBrYXhiaXRzcXhqeGpsd25oamhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUyNTM2MzQsImV4cCI6MjEwMDgyOTYzNH0.XAxLopSqYef5vfW5sY6Pbv-EOoFdqwSeJpXwnqi9m8Q`,VITE_COA_SUPABASE_URL:`https://pkaxbitsqxjxjlwnhjhd.supabase.co`,VITE_COA_TRACKER_WS_URL:`wss://34-28-129-150.sslip.io/coa`,VITE_COA_WEB:`1`}).BASE_URL??`/`;function P_(e){return`${N_()}modelos/real/moto-${e}.glb`}function F_(e){let t=e;t.side=2,t.transparent=!1,t.blending=0,t.forceSinglePass=!0;let n=t.clone();return t.comLuzes&&n.ligarLuzes(),n.name=`${t.name}-translucido`,n.transparent=!0,n.blending=1,n.opacity=j_,{opaco:t,translucido:n}}var I_=e=>{let t=new Rl;return t.setMeshoptDecoder(Sa),t.loadAsync(e).then(e=>e.scene)};function L_(e,t,n){e.updateMatrixWorld(!0);let r=[],i=new Map,a=new Map,o=null,s=0;if(e.traverse(e=>{let t=e;if(!t.isMesh)return;let c=t.parent;for(;c&&!n.has(c.name);)c=c.parent;if(!c)return;let l=new C().copy(c.matrixWorld).invert().multiply(t.matrixWorld),u=t.material,d=a.get(u);d||(d=new w_().copy(u),d.pintura.brilhoBase.value=u.userData?.brilhoPintura??.3,u.userData?.mascaraLuzes===1&&d.ligarLuzes(),a.set(u,d)),o??=t.userData?.adesivo??null;let f=Object.keys(t.morphTargetDictionary??{})[0]??null,p=t.name.startsWith(A_),m=p?`-elos`:f?`-deforma`:``,h=d.name+m;for(let e of R_(d))e.anisotropy=4;if(!i.has(h)){let e=m?d.clone():d;m&&d.comLuzes&&e.ligarLuzes(),e.name=h,i.set(h,F_(e))}let g=t.geometry,_=(g.index?g.index.count:g.getAttribute(`position`).count)/3;r.push({nome:t.name,no:c.name,geometria:g,material:h,matriz:l,deformacao:f,elo:p,triangulos:_}),p||(s+=_)}),r.length===0)throw Error(`o GLB da moto não tem as malhas esperadas`);let c=o;if(c)for(let e of i.values())for(let t of[e.opaco,e.translucido])t.pintura.artE.value.fromArray(c.esquerdo),t.pintura.artD.value.fromArray(c.direito);let l=T_([...a.keys()]),u=[...a.values()].some(e=>e.comLuzes);return{qualidade:t,malhas:r,materiais:i,triangulos:s,pinturas:new Map,mascaraPintura:l,luzes:u,copiasLivres:new Map}}function R_(e){let t=e;return[t.map,t.normalMap,t.roughnessMap,t.metalnessMap,t.emissiveMap,t.aoMap].filter(e=>!!e)}function z_(e){for(let t of e.malhas)t.geometria.dispose();let t=new Set;for(let t of e.pinturas.values())for(let e of t.values())for(let t of[e.opaco,e.translucido])t.dispose();e.pinturas.clear();for(let t of e.copiasLivres.values())for(let e of t)for(let t of e.values())for(let e of[t.opaco,t.translucido])e.dispose();e.copiasLivres.clear();for(let n of e.materiais.values())for(let e of[n.opaco,n.translucido]){for(let n of R_(e))t.add(n);e.dispose()}for(let e of t){e.dispose();let t=e.source?.data;typeof ImageBitmap<`u`&&t instanceof ImageBitmap&&t.close()}}var B_=class{entradas=new Map;nos;buscar;esperaMs;constructor(e,t=I_,n=M_){this.nos=e,this.buscar=t,this.esperaMs=n}get tamanho(){return this.entradas.size}usos(e){return this.entradas.get(e)?.usos??0}pegar(e){let t=this.entradas.get(e);if(!t){let n={usos:0,pacote:null,espera:null,promessa:Promise.resolve(null)};n.promessa=this.buscar(P_(e)).then(t=>(n.pacote=L_(t,e,this.nos),n.pacote)),n.promessa.then(()=>this.talvezLiberar(e,n),()=>{this.entradas.get(e)===n&&this.entradas.delete(e)}),this.entradas.set(e,n),t=n}let n=t;n.espera&&=(clearTimeout(n.espera),null),n.usos++;let r=!1;return{pacote:n.promessa,soltar:()=>{r||(r=!0,n.usos--,this.talvezLiberar(e,n))}}}limpar(){for(let[e,t]of[...this.entradas])t.usos===0&&t.pacote&&this.liberar(e,t)}talvezLiberar(e,t){if(!(t.usos>0||!t.pacote||t.espera||this.entradas.get(e)!==t)){if(this.esperaMs<=0){this.liberar(e,t);return}t.espera=setTimeout(()=>{t.espera=null,t.usos===0&&this.liberar(e,t)},this.esperaMs),t.espera.unref?.()}}liberar(e,t){t.espera&&clearTimeout(t.espera),t.espera=null,this.entradas.get(e)===t&&this.entradas.delete(e),t.pacote&&z_(t.pacote),t.pacote=null}},V_={comprimentoM:2.067,larguraM:.8502,alturaM:1.3463,entreEixosM:1.3431,rodaDianteira:{eixo:[0,.3332,.6716],raioM:.3332,perfil:[[0,.3332],[.004,.3324],[.008,.3311],[.012,.3296],[.016,.3278],[.02,.3258],[.024,.3232],[.028,.322],[.032,.3217],[.036,.3195],[.04,.3094],[.044,.3078],[.048,.3067]]},rodaTraseira:{eixo:[0,.3196,-.6716],raioM:.3196,perfil:[[0,.3196],[.004,.3194],[.008,.3186],[.012,.3175],[.016,.317],[.02,.3163],[.024,.3149],[.028,.312],[.032,.3086],[.036,.3082],[.04,.3069],[.044,.3043],[.048,.2987],[.052,.292],[.056,.2905],[.06,.2889],[.064,.2864]]},direcao:{pivo:[0,.9,.3008],eixo:[0,.8876,-.4607],maximoRad:.698132},garfo:{eixo:[0,.8999,-.436],cursoM:.18,comprimeM:.13,estendeM:.05},balanca:{pivo:[0,.404,-.163],cursoM:.15,comprimeM:.105,estendeM:.045},descanso:{pivo:[.105,.265,-.17],abreRad:1.9029,inclinacaoRad:.1831,sapataAberta:[.25,.018,-.1]},manetes:{embreagemRad:.418879,freioRad:.296706},pedais:{cambioRad:.15708,freioRad:.139626}},$={elos:118,passo:.0127,dentesCoroa:50,raioCoroa:.10112991654791996,coroa:[.3195972143798637,-.6715611767060937],xCoroa:.0688,dentesPinhao:21,raioPinhao:.04260536398778333,pinhao:[.4056,-.1595],xPinhao:.095,pivo:[.404,-.163],arco:[.347,-.2255],raioArco:.1,barrigaCima:.0168,fimCima:-.158,fimBaixo:-.132,elosAMostra:111,largo:1.3333333333333335},H_=[{nome:`chassi`,pai:`motoReal`,pos:[0,0,0],rot:[0,0,0,1]},{nome:`direcao`,pai:`chassi`,pos:[0,.9,.300768],rot:[-.237092,0,0,.971487]},{nome:`maneteEmbreagem`,pai:`direcao`,pos:[.274,.209397,.01464],rot:[.254732,-.006787,-.030522,.966506]},{nome:`maneteFreio`,pai:`direcao`,pos:[-.274,.208536,.015432],rot:[.008876,-.255313,.966265,-.03268]},{nome:`manoplaAcelerador`,pai:`direcao`,pos:[-.3012,.243129,-.045142],rot:[.042502,.942663,.22587,.241997]},{nome:`garfoDeslizante`,pai:`direcao`,pos:[0,-.673872,.068011],rot:[.013788,0,0,.999905]},{nome:`rodaDianteira`,pai:`garfoDeslizante`,pos:[0,0,0],rot:[0,0,0,1]},{nome:`balanca`,pai:`chassi`,pos:[0,.404,-.163],rot:[0,0,0,1]},{nome:`rodaTraseira`,pai:`balanca`,pos:[0,-.084403,-.508561],rot:[0,0,0,1]},{nome:`descanso`,pai:`chassi`,pos:[.105,.265,-.17],rot:[-.285847,.953133,.06741,.072693]},{nome:`pedalFreio`,pai:`chassi`,pos:[-.15,.295,-.09],rot:[0,0,0,1]},{nome:`pedalCambio`,pai:`chassi`,pos:[.15,.335,-.055],rot:[0,0,0,1]},{nome:`enc_assento`,pai:`chassi`,pos:[0,.8574,-.345],rot:[0,0,0,1]},{nome:`enc_manopla_E`,pai:`direcao`,pos:[.3364,.251353,-.062506],rot:[.237092,0,0,.971487]},{nome:`enc_manopla_D`,pai:`direcao`,pos:[-.3364,.250728,-.062604],rot:[.237092,0,0,.971487]},{nome:`enc_manete_embreagem`,pai:`direcao`,pos:[.315,.206981,.014738],rot:[.237092,0,0,.971487]},{nome:`enc_manete_freio`,pai:`direcao`,pos:[-.315,.206537,.014508],rot:[.237092,0,0,.971487]},{nome:`enc_dedos_embreagem`,pai:`maneteEmbreagem`,pos:[.041079,24e-6,6e-6],rot:[-.018318,.01383,.028043,.999343]},{nome:`enc_dedos_freio`,pai:`maneteFreio`,pos:[.041097,4e-5,3e-6],rot:[.016371,-.018939,.999247,.029643]},{nome:`enc_pedaleira_E`,pai:`chassi`,pos:[.205,.3105,-.117],rot:[0,0,0,1]},{nome:`enc_pedaleira_D`,pai:`chassi`,pos:[-.205,.3105,-.117],rot:[0,0,0,1]},{nome:`enc_pedal_cambio`,pai:`chassi`,pos:[.191,.324,.08],rot:[0,0,0,1]},{nome:`enc_pedal_freio`,pai:`chassi`,pos:[-.21,.284,.0475],rot:[0,0,0,1]},{nome:`enc_descanso_pe`,pai:`descanso`,pos:[-.030005,-52e-6,.182803],rot:[-.285847,.953133,.06741,-.072693]},{nome:`enc_descanso_chao`,pai:`descanso`,pos:[9e-6,-33e-6,.29479],rot:[-.285847,.953133,.06741,-.072693]},{nome:`pontoPoeira`,pai:`chassi`,pos:[0,0,-.6716],rot:[0,0,0,1]}],U_=Math.PI/180,W_=61,G_=3*U_,K_=class{raioM;tabela=new Float64Array(W_);constructor(e){this.raioM=e.raioM;let t=t=>{let n=Math.cos(t),r=Math.abs(Math.sin(t)),i=0;for(let[t,a]of e.perfil)i=Math.max(i,a*n+t*r);return i};for(let n=0;n<W_;n++){let r=n*U_,i=0,a=0;for(let n=-9;n<=9;n++){let o=r+n*G_/3,s=Math.exp(-.5*(n/3)**2);i+=s*(t(Math.abs(o))-e.raioM*Math.cos(o)),a+=s}this.tabela[n]=i/a}let n=this.tabela[0];for(let e=0;e<W_;e++)this.tabela[e]=Math.max(0,this.tabela[e]-n)}folga(e){let t=Math.min(Math.abs(e)/U_,59.9999),n=Math.floor(t);return this.tabela[n]+(this.tabela[n+1]-this.tabela[n])*(t-n)}altura(e){return this.raioM*Math.cos(e)+this.folga(e)}raioRolamento(e){let t=.004,n=Math.abs(e),r=(this.altura(n+t)-this.altura(Math.max(0,n-t)))/(n+t-Math.max(0,n-t));return this.altura(n)*Math.cos(n)-r*Math.sin(n)}},q_=new K_(V_.rodaDianteira),J_=new K_(V_.rodaTraseira);function Y_(){return{inclinacaoRad:0,alturaM:0,verticalM:0,arfagemRad:0,estercoRad:0,garfoM:0,balancaRad:0,planoDianteira:0,planoTraseira:0,vaoDianteira:0,vaoTraseira:0}}var X_=V_.direcao,Z_=V_.rodaDianteira.eixo,Q_=V_.rodaTraseira.eixo,$_=V_.balanca.pivo,ev=V_.garfo.eixo,tv=.012,nv=8*Math.PI/180,rv=Math.hypot(Q_[1]-$_[1],Q_[2]-$_[2]),iv=(V_.balanca.comprimeM+tv)/rv,av=-(V_.balanca.estendeM+tv)/rv,ov=V_.garfo.comprimeM+tv,sv=-(V_.garfo.estendeM+tv);function cv(e,t,n,r,i){let a=Math.cos(r),o=Math.sin(r),[s,c,l]=X_.eixo,u=(s*e+c*t+l*n)*(1-a);i[0]=e*a+(c*n-l*t)*o+s*u,i[1]=t*a+(l*e-s*n)*o+c*u,i[2]=n*a+(s*t-c*e)*o+l*u}var lv=new Float64Array(3),uv=new Float64Array(3),dv=new Float64Array(3),fv=new Float64Array(3),pv=H_.find(e=>e.nome===`descanso`),mv=H_.find(e=>e.nome===`enc_descanso_chao`);function hv(e,t,n){let[r,i,a,o]=e,s=2*(i*t[2]-a*t[1]),c=2*(a*t[0]-r*t[2]),l=2*(r*t[1]-i*t[0]);n[0]=t[0]+o*s+i*l-a*c,n[1]=t[1]+o*c+a*s-r*l,n[2]=t[2]+o*l+r*c-i*s}function gv(e,t){let[n,r,i]=mv.pos,a=Math.cos(e),o=Math.sin(e);lv[0]=n,lv[1]=r*a-i*o,lv[2]=r*o+i*a,hv(pv.rot,lv,t);for(let e=0;e<3;e++)t[e]+=pv.pos[e]}var _v=e=>Number.isFinite(e)?e:0,vv=(e,t,n)=>Math.min(n,Math.max(t,e));function yv(e){return(q_.folga(e)+J_.folga(e))/2}function bv(e,t,n,r,i,a){gv(n,fv);let o=Math.cos(t),s=Math.sin(t),c=e+fv[1]*o-fv[2]*s,l=fv[1]*s+fv[2]*o,u=V_.entreEixosM/2,d=i+(r-i)*(l+u)/(2*u),f=a;for(let e=0;e<6;e++){let e=Math.sin(f)*fv[0]+Math.cos(f)*c+yv(f)-d,t=Math.cos(f)*fv[0]-Math.sin(f)*c;if(Math.abs(t)<1e-6)break;f-=e/t}return f}function xv(e,t){return-bv(vv(_v(e),-.2,.25),vv(_v(t),-.35,.35),V_.descanso.abreRad,0,0,-V_.descanso.inclinacaoRad)}function Sv(e,t){let n=vv(_v(e.estercoRad),-X_.maximoRad,X_.maximoRad),r=vv(_v(e.arfagemRad),-.35,.35),i=vv(_v(e.verticalM),-.2,.25),a=_v(e.pisoDianteira),o=_v(e.pisoTraseira),s=vv(_v(e.inclinacaoRad),-.95,.95),c=Math.cos(r),l=Math.sin(r),u=vv(_v(e.apoio),0,1);if(u>0){let t=vv(bv(i,r,_v(e.descansoRad),a,o,s)-s,-nv,nv),n=vv((u-.9)/.1,0,1);s+=t>0?t:t*n*n*(3-2*n)}let d=Math.cos(s),f=Math.sin(s),p=yv(s),m=d*c,h=-d*l,g=p+d*i,_=Math.abs(Math.asin(vv(f,-1,1))),v=Q_[1]-$_[1],y=Q_[2]-$_[2],b=g+m*$_[1]+h*$_[2],x=m*v+h*y,S=-m*y+h*v,C=o+J_.altura(_),w=Math.hypot(x,S),T=Math.atan2(S,x),E=Math.acos(vv((C-b)/w,-1,1)),D=T-E,O=T+E,k=vv(Math.abs(D)<Math.abs(O)?D:O,av,iv),A=b+x*Math.cos(k)+S*Math.sin(k);cv(1,0,0,-n,lv),cv(Z_[0]-X_.pivo[0],Z_[1]-X_.pivo[1],Z_[2]-X_.pivo[2],-n,uv),cv(ev[0],ev[1],ev[2],-n,dv);let j=f*lv[0]+m*lv[1]+h*lv[2],M=Math.abs(Math.asin(vv(j,-1,1))),N=g+f*(X_.pivo[0]+uv[0])+m*(X_.pivo[1]+uv[1])+h*(X_.pivo[2]+uv[2]),P=f*dv[0]+m*dv[1]+h*dv[2],F=a+q_.altura(M),I=vv((F-N)/(Math.abs(P)>.1?P:.1),sv,ov);return t.inclinacaoRad=s,t.alturaM=p,t.verticalM=i,t.arfagemRad=r,t.estercoRad=n,t.garfoM=I,t.balancaRad=k,t.planoDianteira=M,t.planoTraseira=_,t.vaoDianteira=N+I*P-F,t.vaoTraseira=A-C,t}var Cv=Math.PI*2,wv=Cv/$.dentesCoroa,Tv=Cv/$.dentesPinhao,Ev=34,Dv=(e,t,n,r)=>$.pivo[0]+(e-$.pivo[0])*r-(t-$.pivo[1])*n,Ov=(e,t,n,r)=>$.pivo[1]+(e-$.pivo[0])*n+(t-$.pivo[1])*r,kv=e=>(e%Cv+Cv)%Cv;function Av(e,t){let n=t/e;return e*(1+8/3*n*n-32/5*n**4)}function jv(e,t,n,r){let i=-4*r*n/(t*t);return e-i*e*(1-e)*(1-i*(1-2*e))}var Mv=(()=>{let e=Math.PI/2,t=Math.PI/2,n=0,r=0,i=0,a=0;for(let o=0;o<60;o++){n=$.coroa[0]+$.raioCoroa*Math.sin(e),r=$.coroa[1]+$.raioCoroa*Math.cos(e),i=$.arco[0]+$.raioArco*Math.sin(t),a=$.arco[1]+$.raioArco*Math.cos(t);let o=a-r,s=(i-n)/o;e=Math.PI/2+Math.atan(s-4*$.barrigaCima/o),t=Math.PI/2+Math.atan(s+4*$.barrigaCima/o)}let o=Math.hypot(i-n,a-r);return{phi:e,psi:t,wy:n,wz:r,sy:i,sz:a,corda:o,desnivel:i-n,passos:Av(o,$.barrigaCima)/$.passo}})(),Nv=class{folga=0;total=0;giro=NaN;cy=0;cz=0;arcoY=0;arcoZ=0;saiCoroaY=0;saiCoroaZ=0;chegaY=0;chegaZ=0;quedaY=-1;quedaZ=0;phiSai=0;phiEntra=0;psiChega=0;normal=0;saiArcoY=0;saiArcoZ=0;entraPinhaoY=0;entraPinhaoZ=0;saiPinhaoY=0;saiPinhaoZ=0;entraCoroaY=0;entraCoroaZ=0;cordaBaixo=1;pCoroa=0;pArco=0;pReto=0;pPinhao=0;pBaixo=0;ajustar(e){if(e===this.giro)return;this.giro=e;let t=Math.sin(e),n=Math.cos(e);this.cy=Dv($.coroa[0],$.coroa[1],t,n),this.cz=Ov($.coroa[0],$.coroa[1],t,n),this.arcoY=Dv($.arco[0],$.arco[1],t,n),this.arcoZ=Ov($.arco[0],$.arco[1],t,n),this.saiCoroaY=Dv(Mv.wy,Mv.wz,t,n),this.saiCoroaZ=Ov(Mv.wy,Mv.wz,t,n),this.chegaY=Dv(Mv.sy,Mv.sz,t,n),this.chegaZ=Ov(Mv.sy,Mv.sz,t,n),this.quedaY=-n,this.quedaZ=-t,this.phiSai=Mv.phi-e,this.psiChega=Mv.psi-e;let r=$.pinhao[0]-this.arcoY,i=$.pinhao[1]-this.arcoZ,a=Math.atan2(r,i)+Math.acos(($.raioArco-$.raioPinhao)/Math.hypot(r,i));this.normal=a,this.saiArcoY=this.arcoY+$.raioArco*Math.sin(a),this.saiArcoZ=this.arcoZ+$.raioArco*Math.cos(a),this.entraPinhaoY=$.pinhao[0]+$.raioPinhao*Math.sin(a),this.entraPinhaoZ=$.pinhao[1]+$.raioPinhao*Math.cos(a),this.pArco=$.raioArco*(this.psiChega-a)/$.passo,this.pReto=Math.hypot(this.entraPinhaoY-this.saiArcoY,this.entraPinhaoZ-this.saiArcoZ)/$.passo;let o=2e-4,s=.08;for(let e=0;e<Ev;e++){let e=(o+s)/2;this.somar(e)<$.elos?o=e:s=e}this.folga=(o+s)/2,this.total=this.somar(this.folga)}somar(e){let t=-Math.PI/2,n=-Math.PI/2;for(let r=0;r<12;r++){this.saiPinhaoY=$.pinhao[0]+$.raioPinhao*Math.sin(t),this.saiPinhaoZ=$.pinhao[1]+$.raioPinhao*Math.cos(t),this.entraCoroaY=this.cy+$.raioCoroa*Math.sin(n),this.entraCoroaZ=this.cz+$.raioCoroa*Math.cos(n);let r=this.saiPinhaoZ-this.entraCoroaZ,i=(this.saiPinhaoY-this.entraCoroaY)/r;t=Math.atan2(-1,i+4*e/r),n=Math.atan2(-1,i-4*e/r)}return this.cordaBaixo=Math.hypot(this.saiPinhaoY-this.entraCoroaY,this.saiPinhaoZ-this.entraCoroaZ),this.pBaixo=Av(this.cordaBaixo,e)/$.passo,this.pPinhao=kv(this.normal-t)/Tv,this.pCoroa=kv(n-this.phiSai)/wv,this.phiEntra=n,this.pCoroa+Mv.passos+this.pArco+this.pReto+this.pPinhao+this.pBaixo}get anguloEntrada(){return this.phiEntra}fase(e){let t=(this.phiEntra+this.giro+e)/wv-.5;return t-2*Math.floor(t/2)}ponto(e,t){let n=e-this.total*Math.floor(e/this.total);if(n<this.pCoroa){let e=this.phiEntra-n*wv;t.y=this.cy+$.raioCoroa*Math.sin(e),t.z=this.cz+$.raioCoroa*Math.cos(e);return}if(n-=this.pCoroa,n<Mv.passos){let e=jv(n/Mv.passos,Mv.corda,Mv.desnivel,$.barrigaCima),r=4*$.barrigaCima*e*(1-e);t.y=this.saiCoroaY*(1-e)+this.chegaY*e+this.quedaY*r,t.z=this.saiCoroaZ*(1-e)+this.chegaZ*e+this.quedaZ*r;return}if(n-=Mv.passos,n<this.pArco){let e=this.psiChega-n*$.passo/$.raioArco;t.y=this.arcoY+$.raioArco*Math.sin(e),t.z=this.arcoZ+$.raioArco*Math.cos(e);return}if(n-=this.pArco,n<this.pReto){let e=n/this.pReto;t.y=this.saiArcoY*(1-e)+this.entraPinhaoY*e,t.z=this.saiArcoZ*(1-e)+this.entraPinhaoZ*e;return}if(n-=this.pReto,n<this.pPinhao){let e=this.normal-n*Tv;t.y=$.pinhao[0]+$.raioPinhao*Math.sin(e),t.z=$.pinhao[1]+$.raioPinhao*Math.cos(e);return}let r=this.entraCoroaY-this.saiPinhaoY,i=jv((n-this.pPinhao)/this.pBaixo,this.cordaBaixo,r,this.folga);t.y=this.saiPinhaoY*(1-i)+this.entraCoroaY*i-4*this.folga*i*(1-i),t.z=this.saiPinhaoZ*(1-i)+this.entraCoroaZ*i}x(e){let t=(e-this.cz)/($.pinhao[1]-this.cz);return $.xCoroa+($.xPinhao-$.xCoroa)*(t<0?0:t>1?1:t)}},Pv={y:0,z:0},Fv={y:0,z:0};function Iv(e,t,n,r){let i=n.elements,a=e.fase(t),o=Math.floor(r.length/16),s=0;e.ponto(a,Pv);let c=e.x(Pv.z);for(let t=0;t<$.elos&&s<o;t++){let n=Pv.y,o=Pv.z;e.ponto(t+1+a,Fv);let l=e.x(Fv.z),u=Fv.y,d=Fv.z;Pv.y=u,Pv.z=d;let f=c;if(c=l,Math.min(o,d)>=(n+u>2*$.pinhao[0]?$.fimCima:$.fimBaixo))continue;let p=l-f,m=u-n,h=d-o,g=Math.hypot(p,m,h);p/=g,m/=g,h/=g;let _=Math.sqrt(1-p*p),v=_,y=-p*m/_,b=-p*h/_,x=m*b-h*y,S=h*v-p*b,C=p*y-m*v,w=t%2==0?1:$.largo,T=g/$.passo,E=s*16;for(let e=0;e<4;e++){let t=i[e*4]*w,n=i[e*4+1],a=i[e*4+2]*T;r[E+e*4]=v*t+x*n+p*a,r[E+e*4+1]=y*t+S*n+m*a,r[E+e*4+2]=b*t+C*n+h*a,r[E+e*4+3]=0}r[E+12]+=(f+l)/2,r[E+13]+=(n+u)/2,r[E+14]+=(o+d)/2,r[E+15]=1,s++}return s}var Lv=null,Rv=null;function zv(){let e=new Map([[`motoReal`,new C]]);for(let t of H_){let n=new C().compose(new W(...t.pos),new U(...t.rot),new W(1,1,1));e.set(t.nome,e.get(t.pai).clone().multiply(n))}return e}function Bv(e,t,n,r,i,a){let o=new U().setFromUnitVectors(new W(0,1,0),i.clone().normalize()),s=new C().compose(r,o,new W(1,1,1));return{no:t,geometria:n,matriz:e.get(t).clone().invert().multiply(s),material:a}}function Vv(){if(Lv)return Lv;let e=zv(),t=new W(0,1,0),n=new W(1,0,0),r=new W(0,0,1),i=V_.rodaDianteira,a=V_.rodaTraseira,o=e=>new qe(e-.045,.045,8,24).rotateY(Math.PI/2),s=new W(...i.eixo),c=new W(...a.eixo),l=new W(...V_.direcao.eixo).normalize(),u=new mt(.022,.022,.55,8),d=new W(0,.404,-.163),f=c.clone().sub(d);Lv=[{no:`rodaDianteira`,geometria:o(i.raioM),matriz:e.get(`rodaDianteira`).clone().invert().multiply(new C().setPosition(s)),material:`preto`},{no:`rodaTraseira`,geometria:o(a.raioM),matriz:e.get(`rodaTraseira`).clone().invert().multiply(new C().setPosition(c)),material:`preto`},Bv(e,`garfoDeslizante`,u,s.clone().addScaledVector(l,.275).setX(.09),l,`metal`),Bv(e,`garfoDeslizante`,u,s.clone().addScaledVector(l,.275).setX(-.09),l,`metal`),Bv(e,`direcao`,new mt(.012,.012,.76,8),new W(0,1.1,.2),n,`preto`),Bv(e,`direcao`,new Ue(.2,.18,.12),new W(0,.97,.47),t,`pintura`),Bv(e,`chassi`,new Ue(.3,.26,.62),new W(0,.78,.08),t,`pintura`),Bv(e,`chassi`,new Ue(.26,.08,.66),new W(0,.86,-.42),t,`preto`),Bv(e,`chassi`,new Ue(.24,.3,.36),new W(0,.44,.06),t,`metal`),Bv(e,`chassi`,new Ue(.16,.08,.38),new W(0,.74,-.82),t,`pintura`),Bv(e,`balanca`,new Ue(.05,.05,f.length()),d.clone().addScaledVector(f,.5).setX(.08),t,`preto`),Bv(e,`balanca`,new Ue(.05,.05,f.length()),d.clone().addScaledVector(f,.5).setX(-.08),t,`preto`)];let p=new U().setFromUnitVectors(r,f.clone().normalize());for(let t of[10,11]){let n=Lv[t],r=new W().setFromMatrixPosition(e.get(`balanca`).clone().multiply(n.matriz));Lv[t]={...n,matriz:e.get(`balanca`).clone().invert().multiply(new C().compose(r,p,new W(1,1,1)))}}return Lv}function Hv(){return Rv??={pintura:F_(new z({name:`reserva-pintura`,color:`#8d9196`,roughness:.5,metalness:.2})),preto:F_(new z({name:`reserva-preto`,color:`#1e2023`,roughness:.75,metalness:.05})),metal:F_(new z({name:`reserva-metal`,color:`#b9bdc2`,roughness:.3,metalness:.8}))},Rv}var Uv={centro:[0,.6867,-1.015],inclinacaoRad:.5098},Wv=.045,Gv=[.035,.055],Kv=(()=>{let e=new Ie(go.largura/1e3,go.altura/1e3),t=new Ue(go.largura/1e3-.012,go.altura/1e3-.012,Wv).translate(0,0,-.045/2-5e-4),n=(e,t)=>e.setAttribute(`color`,new L(Array(e.getAttribute(`position`).count*3).fill(t),3));n(e,1),n(t,.035);let r=t.getAttribute(`uv`);for(let e=0;e<r.count;e++)r.setXY(e,Gv[0],Gv[1]);let i=t.groups.find(e=>e.materialIndex===4),a=Array.from(t.index.array);return a.splice(i.start,i.count),t.setIndex(a),t.clearGroups(),Ht([e,t])})();function qv(e){let t=(e??``).trim();if(!t||t===`frota`)return``;if(/^#?[0-9a-f]{6}$/i.test(t))return(t.startsWith(`#`)?t:`#${t}`).toLowerCase();let n=s(t);return n&&/^#[0-9a-f]{6}$/i.test(n)?n.toLowerCase():``}var Jv=new B_(new Set([`motoReal`,...H_.map(e=>e.nome)])),Yv=new W(1,0,0),Xv=new W(0,1,0),Zv=new W(0,0,1),Qv=Math.PI*2,$v=.1,ey=.25,ty=new ot(new W(.055,.14,-.8),new W(.108,.56,-.15)),ny=ty.getBoundingSphere(new tt),ry={rodando:`rodando`,parando:`rodando`,parado:`parada`,baixandoDescanso:`estacionando`,apoiandoMoto:`estacionando`,descendo:`estacionada`,emPe:`estacionada`,montando:`estacionada`,levantandoMoto:`saindo`,recolhendoDescanso:`saindo`,saindo:`rodando`},iy=`motoReal`,ay=1,oy=null;function sy(){oy||(oy=new Ue(V_.larguraM,V_.alturaM,V_.comprimentoM),oy.translate(0,V_.alturaM/2,-.028));let e=new un;return e.name=`caixaMedida`,e.geometry=oy,e}function cy(e={}){let t=e.qualidade??`alta`,n=e.cache??Jv,r=new He;r.name=`motoReal`;let i=new Map([[`motoReal`,r]]);for(let e of H_){let t=e.nome.startsWith(`enc_`)||e.nome===`pontoPoeira`?new un:new He;t.name=e.nome,t.position.fromArray(e.pos),t.quaternion.fromArray(e.rot).normalize(),i.get(e.pai).add(t),i.set(e.nome,t)}let a=e=>i.get(e),o=sy();r.add(o);let s=a(`chassi`),c=a(`direcao`),l=a(`garfoDeslizante`),u=a(`rodaDianteira`),d=a(`rodaTraseira`),f=a(`balanca`),p=a(`descanso`),m=a(`pedalFreio`),h=a(`pedalCambio`),g=a(`maneteEmbreagem`),_=a(`maneteFreio`),v=a(`manoplaAcelerador`),y=a(`pontoPoeira`),b={assento:a(`enc_assento`),guidaoEsquerdo:a(`enc_manopla_E`),guidaoDireito:a(`enc_manopla_D`),pedaleiraEsquerda:a(`enc_pedaleira_E`),pedaleiraDireita:a(`enc_pedaleira_D`)},x=c.quaternion.clone(),S=p.quaternion.clone(),C=g.quaternion.clone(),w=_.quaternion.clone(),T=v.quaternion.clone(),E=l.position.clone(),D=new W().fromArray(V_.garfo.eixo).applyQuaternion(x.clone().invert()),O=e.memoria?.[iy],k=e.semente??(e.id===void 0?ay++*7919:Qh(e.id)),A=O??{pilotagem:e.pilotagem??(e.criarPilotagem??h_)({semente:k,entreEixosM:V_.entreEixosM,cursoDianteiroM:V_.garfo.cursoM,cursoTraseiroM:V_.balanca.cursoM,inclinacaoDescansoRad:V_.descanso.inclinacaoRad,limiteDescanso:xv}),luzes:Eo({entreEixosM:V_.entreEixosM,casterRad:Math.atan2(-V_.direcao.eixo[2],V_.direcao.eixo[1]),inclinacaoDescansoRad:V_.descanso.inclinacaoRad}),giroD:0,giroT:0,iniciada:!1};e.memoria&&(e.memoria[iy]=A);let{pilotagem:j,luzes:M}=A,N={...M.estado};r.userData.pilotagem=j.estado,r.userData.animacao=N;let P={inclinacaoRad:0,estercoRad:0,verticalM:0,arfagemRad:0,pisoDianteira:0,pisoTraseira:0,descansoRad:0,apoio:0},F=Y_(),I=new U,ee=[],te=null,ne=new Nv;function re(){if(!te||te.giroBalanca===F.balancaRad&&te.giroRoda===A.giroT)return;te.giroBalanca=F.balancaRad,te.giroRoda=A.giroT,ne.ajustar(F.balancaRad);let{malha:e,matriz:t}=te;e.count=Iv(ne,A.giroT,t,e.instanceMatrix.array),e.instanceMatrix.needsUpdate=!0}function ie(){let e=j.estado;P.inclinacaoRad=e.inclinacaoRad,P.estercoRad=e.estercoRad,P.verticalM=e.corpo.verticalM,P.arfagemRad=e.corpo.arfagemRad,P.pisoDianteira=e.piso.dianteira,P.pisoTraseira=e.piso.traseira,P.descansoRad=V_.descanso.abreRad*e.descanso,P.apoio=e.apoio,Sv(P,F);let t=F.inclinacaoRad;s.position.set(-Math.sin(t)*F.verticalM,F.alturaM+Math.cos(t)*F.verticalM,0),s.quaternion.setFromAxisAngle(Zv,t).multiply(I.setFromAxisAngle(Yv,F.arfagemRad)),c.quaternion.copy(x).multiply(I.setFromAxisAngle(Xv,-F.estercoRad)),l.position.copy(E).addScaledVector(D,F.garfoM),f.quaternion.setFromAxisAngle(Yv,F.balancaRad),p.quaternion.copy(S).multiply(I.setFromAxisAngle(Yv,P.descansoRad)),u.quaternion.setFromAxisAngle(Yv,A.giroD),d.quaternion.setFromAxisAngle(Yv,A.giroT),re();let n=e.comandos;g.quaternion.copy(C).multiply(I.setFromAxisAngle(Xv,V_.manetes.embreagemRad*n.embreagem)),_.quaternion.copy(w).multiply(I.setFromAxisAngle(Xv,V_.manetes.freioRad*n.freioDianteiro)),v.quaternion.copy(T).multiply(I.setFromAxisAngle(Yv,Wg*n.acelerador)),h.quaternion.setFromAxisAngle(Yv,-V_.pedais.cambioRad*n.cambio),m.quaternion.setFromAxisAngle(Yv,V_.pedais.freioRad*n.freioTraseiro);for(let e of ee){let t=e.tipo===`balanca`?F.balancaRad:F.garfoM;e.malha.morphTargetInfluences[0]=t/$v}}function L(){let e=j.estado,t=M.estado;N.fase=ry[e.fase],N.tempoNaFase=e.tempoNaFase,N.descanso=e.descanso,N.apoio=e.apoio,N.inclinacaoApoioRad=-V_.descanso.inclinacaoRad*e.apoio,N.condutorPodeDescer=e.apoio>.98,N.motorLigado=e.motorLigado,N.marchaLenta=e.motorLigado&&e.velocidadeMs<.3,N.farol=t.farol,N.freio=Math.max(e.comandos.freioDianteiro,e.comandos.freioTraseiro)>.05&&e.motorLigado?1:0,N.pisca=t.pisca,N.piscaAceso=t.piscaAceso,N.aceleracaoMs2=e.aceleracaoLongitudinal,N.curvatura=e.curvatura,N.compressaoDianteira=e.suspensao.dianteira,N.compressaoTraseira=e.suspensao.traseira,N.vibracao=0,Se()}let ae=`normal`,oe=!1,se=null,ce=[],le=n.pegar(t),ue=[],de=qv(e.cor),R=null,fe=``,pe=[],me=xo(to(e.identificacao)),he=F_(new z({name:`placa`,map:me.textura,roughness:.45,metalness:0,vertexColors:!0})),B=new ge(Kv,he.opaco);B.name=`placa`,B.position.set(...Uv.centro),B.rotation.set(Uv.inclinacaoRad,Math.PI,0),B.updateMatrix(),B.matrixAutoUpdate=!1,B.castShadow=!0,a(`chassi`).add(B);function _e(){if(ue.length||oe)return;let e=Hv();for(let t of Vv()){let n=new ge(t.geometria,e[t.material].opaco);n.name=`reserva_${t.no}`,n.userData.reserva=t.material,n.matrix.copy(t.matriz),n.matrixAutoUpdate=!1,n.castShadow=n.receiveShadow=!0,a(t.no).add(n),ue.push(n)}ye()}function ve(){for(let e of ue)e.removeFromParent();ue.length=0}function ye(){let e=ae===`semSinal`;B.material=e?he.translucido:he.opaco;let t=Hv();for(let n of ue){let r=t[n.userData.reserva];n.material=e?r.translucido:r.opaco}if(!se)return;let n=be(se);for(let t of ce){let r=n.get(t.material);t.malha.material=e?r.translucido:r.opaco}}function be(e){let t=E_(e,de);if(!e.luzes)return t?k_(e,t):e.materiais;if(!R||t!==fe){xe(),R=D_(e,t),fe=t;for(let e of R.values())pe.push(e.opaco,e.translucido);Se()}return R}function xe(){R&&se&&O_(se,fe,R),R=null,pe.length=0}function Se(){if(pe.length===0)return;let e=C_.farol*N.farol,t=C_.lanterna*N.farol+C_.freio*N.freio,n=N.pisca,r=N.piscaAceso,i=r&&(n===`esquerdo`||n===`alerta`)?C_.pisca:0,a=r&&(n===`direito`||n===`alerta`)?C_.pisca:0;for(let n of pe)n.acender(e,t,i,a)}function Ce(e){let t=se.materiais.get(e.material).opaco,n;if(e.elo){let r=new Vt(e.geometria,t,$.elosAMostra);r.count=0,r.instanceMatrix.setUsage(cn),r.boundingBox=ty.clone(),r.boundingSphere=ny.clone(),te={malha:r,matriz:e.matriz,giroBalanca:NaN,giroRoda:NaN,triangulos:e.triangulos},n=r}else n=new ge(e.geometria,t),n.matrix.copy(e.matriz),n.castShadow=!0;n.name=e.nome,n.matrixAutoUpdate=!1,n.receiveShadow=!0,a(e.no).add(n),ce.push({malha:n,material:e.material}),e.deformacao&&ee.push({malha:n,tipo:e.deformacao})}let we=le.pacote.then(e=>{if(oe)return!1;ve(),se=e;for(let t of e.malhas)Ce(t);return ye(),ie(),!0},e=>!oe&&(typeof console<`u`&&console.warn(`[motoReal] o GLB não carregou; entra a moto simples de código.`,e),_e(),!1));return e.reserva!==!1&&_e(),L(),ie(),{raiz:r,qualidade:t,comprimentoM:V_.comprimentoM,encaixes:b,pontoPoeira:y,pilotagem:j,pose:F,pronto:we,get usandoReserva(){return ue.length>0},get continuaDaMemoria(){return e.memoria!==void 0&&e.memoria[iy]===A},get carregado(){return se!==null},get triangulos(){return se?se.triangulos+(te?te.triangulos*te.malha.count:0):0},estadoAnimacao:()=>N,animando:()=>{let e=j.estado;return e.fase!==`emPe`&&e.fase!==`parado`||Math.abs(e.taxaInclinacaoRad)>.001||e.progressoFase>0&&e.progressoFase<1||M.animando()},animar(e){if(oe)return;let t=Number.isFinite(e.dt)?Math.min(Math.max(e.dt,0),ey):0,n=A.iniciada||j.estado.tempo>0;if(t>0||!n){j.passo(e,ae),M.passo(e,ae);let n=Number.isFinite(e.velocidadeMs)?e.velocidadeMs:0;A.giroD=(A.giroD+n*t/q_.raioRolamento(F.planoDianteira))%Qv,A.giroT=(A.giroT+n*t/J_.raioRolamento(F.planoTraseira))%Qv,Number.isFinite(e.velocidadeMs)&&(A.iniciada=!0)}L(),ie()},definirCor(e){let t=qv(e);t!==de&&(de=t,ye())},definirEstado(e){if(e===ae)return;let t=e===`semSinal`!=(ae===`semSinal`);ae=e,t&&ye()},definirIdentificacao(e){me.atualizar(to(e))},definirSujeira(){},definirDistanciaCamera(){},dispose(){if(!oe){oe=!0;for(let e of ce)e.malha.removeFromParent();ce.length=0,ve(),B.removeFromParent(),he.opaco.dispose(),he.translucido.dispose(),me.dispose(),te?.malha.dispose(),te=null,ee=[],xe(),se=null,r.removeFromParent(),le.soltar()}}}}var ly=new U,uy=new U,dy=new U,fy=new U,py=new U,my=new W,hy=new W;function gy(e,t){return t.copy(e.q0inv).multiply(e.q)}function _y(e,t,n){n.set(0,e.y,0,e.w);let r=Math.hypot(n.y,n.w);r<1e-5?n.identity():n.set(0,n.y/r,0,n.w/r),t&&t.copy(e).multiply(py.copy(n).invert())}function vy(e,t,n){e.q.copy(e.q0).multiply(py.slerpQuaternions(ly,t,n))}function yy(e,t){if(e.joelho&&vy(e.joelho,gy(e.canela,uy),.5),e.cotovelo&&vy(e.cotovelo,gy(e.antebraco,uy),.5),e.virilha&&vy(e.virilha,gy(e.coxa,uy),.5),e.concha||e.bracoTorcao){let t=e.concha??e.braco;uy.copy(t.q0inv).multiply(e.ombro.q).multiply(e.braco.q),_y(uy,dy,fy),e.concha&&(vy(e.concha,dy,.4),my.copy(e.braco.p0).applyQuaternion(e.ombro.q).add(e.ombro.p0),hy.copy(e.braco.p0).applyQuaternion(e.ombro.q0).add(e.ombro.p0),e.concha.p.copy(e.concha.p0).addScaledVector(my.sub(hy),.7)),e.bracoTorcao&&vy(e.bracoTorcao,fy.invert(),.65)}t||(e.coxaTorcao&&(_y(gy(e.coxa,uy),null,fy),vy(e.coxaTorcao,fy.invert(),.65)),e.antebracoTorcao&&(uy.copy(e.mao.q).multiply(e.mao.q0inv),_y(uy,null,fy),vy(e.antebracoTorcao,fy,.6)))}function by(e,t){yy(e.E,t),yy(e.D,t)}var xy=180/Math.PI;function Sy(e,t,n){let r=e?.corretivos;if(!Array.isArray(r))return[];let i=[];for(let e of r){let r=[];for(let t of n){let n=t.morphTargetDictionary?.[e.nome];n!==void 0&&r.push({malha:t,indice:n})}if(!r.length)continue;let a=(e.fatores?.length??0)>0,o=(e.fatores??[]).map(e=>{let n=(e.ossos??[]).map(e=>t.ossos.get(e)),r=e.curva===void 0||e.curva===`linear`||e.curva===`quadrada`;return(!n.length||n.includes(void 0)||!r||e.medida!==`dobraX`&&e.medida!==`flexaoQuadril`)&&(a=!1),{ossos:n,quadril:e.medida===`flexaoQuadril`,de:e.de,ate:e.ate,quadrada:e.curva===`quadrada`,maximo:e.maximo??1}});a?i.push({nome:e.nome,alvos:r,fatores:o,peso:0}):console.warn(`[pilotoReal] não sei calcular o corretivo "${e.nome}": ele fica desligado.`)}return i}function Cy(e){let t=e*xy;return t>180?t-360:t<-180?t+360:t}function wy(e){for(let t of e){let e=1;for(let n of t.fatores){let t=0;for(let e of n.ossos)gy(e,uy),n.quadril?(_y(uy,dy,fy),t+=Cy(-2*Math.atan2(dy.x,dy.w))):t+=Cy(2*Math.atan2(uy.x,uy.w));let r=(t-n.de)/(n.ate-n.de);r=r<0?0:r>n.maximo?n.maximo:r,e*=n.quadrada?r*r:r}t.peso=e;for(let n of t.alvos){let t=n.malha.morphTargetInfluences;t&&(t[n.indice]=e)}}}var Ty={entreEixos:1.3431,matrizDoGlbOriginal:[0,0,-1.08540402,0,0,1.08540402,0,0,1.08540402,0,0,0,0,.6700199,-.02906712,1],encaixes:{enc_assento:{pos:[0,.8574,-.345],dir:[0,.9808,.195]},enc_manopla_E:{pos:[.3364,1.0943,.1295],dir:[.877,-.0309,-.4795]},enc_manopla_D:{pos:[-.3364,1.0937,.1297],dir:[-.8793,-.0332,-.4752]},enc_manete_embreagem:{pos:[.315,1.0905,.2185],dir:[.998,-.055,.035]},enc_manete_freio:{pos:[-.315,1.09,.2185],dir:[-.998,-.055,.035]},enc_dedos_embreagem:{pos:[.315,1.0903,.2184],dir:[-.0287,-.0358,.9989]},enc_dedos_freio:{pos:[-.315,1.0897,.2197],dir:[.0338,-.0369,.9987]},enc_pedaleira_E:{pos:[.205,.3105,-.117],dir:[0,1,0]},enc_pedaleira_D:{pos:[-.205,.3105,-.117],dir:[0,1,0]},enc_pedal_cambio:{pos:[.191,.324,.08],dir:[1,0,0]},enc_pedal_freio:{pos:[-.21,.284,.0475],dir:[0,1,0]},enc_descanso_pe:{pos:[.1481,.3121,-.3439],dir:[.826,.5351,.1771],posAberto:[.2197,.1279,-.1213]},enc_descanso_chao:{pos:[.1345,.3151,-.459],posAberto:[.25,.018,-.1]},pontoPoeira:{pos:[0,0,-.6716]}},direcao:{pos:[0,.9,.3008],dir:[0,.8876,-.4607],casterGraus:27.43},eixoDianteiro:[0,.3332,.6716],eixoTraseiro:[0,.3196,-.6716],raioDianteiro:.3332,raioTraseiro:.3196,raioManopla:.0177,cambio:{pivo:[.15,.335,-.055],cursoGraus:9,raio:.0085},freio:{pivo:[-.15,.295,-.09],cursoGraus:8},descanso:{pivo:[.105,.265,-.17],eixo:[-.826,-.5351,-.1771],abreRad:1.9029,inclinacaoRad:.1831},cursoDianteiro:.18,cursoTraseiro:.15,perfilBanco:[[.9636,-.72],[.9614,-.7],[.9589,-.68],[.9567,-.66],[.9543,-.64],[.9517,-.62],[.9496,-.6],[.9473,-.58],[.9443,-.56],[.9419,-.54],[.9383,-.52],[.9329,-.5],[.9205,-.48],[.906,-.46],[.8924,-.44],[.8823,-.42],[.8736,-.4],[.8666,-.38],[.8608,-.36],[.8563,-.34],[.8536,-.32],[.8523,-.3],[.8518,-.28],[.8519,-.26],[.8531,-.24],[.8563,-.22],[.8634,-.2],[.8721,-.18],[.8803,-.16],[.896,-.14],[.9096,-.12],[.9242,-.1],[.9345,-.08],[.953,-.06],[.9719,-.04],[.9881,-.02],[1.0017,0],[1.0124,.02],[1.0166,.04],[1.0176,.06],[1.0168,.08],[1.0154,.1],[1.0134,.12],[1.011,.14],[1.0074,.16],[1,.18],[.9932,.2],[.9829,.22],[.9838,.24],[.9971,.26]],meiaLarguraTanque:.1584,alturaTanque:1.0176,bagageiro:[[-1,1.008,.057],[-.95,1.0136,.0751],[-.9,1.0076,.0885],[-.85,1.0006,.0991],[-.8,.994,.1032],[-.75,.9853,.0942],[-.7,.9616,.0948]],piscaTraseiro:[.2545,.9253,-.8]},Ey={subirGraus:-35,fechada:{indicador:[42,65,31],medio:[49,50,29.5],anelar:[48,41,35.5],minimo:[44,35,34],polegar:[-36.5,1.5,9,39.5,35.5]},manete:{indicador:[-10,2,5],medio:[-10,0,5],anelar:[48,41,35.5],minimo:[44,35,34],polegar:[-36.5,1.5,9,39.5,35.5]},maneteApertado:{indicador:[-12,48,29],medio:[-7,26,14],anelar:[48,41,35.5],minimo:[44,35,34],polegar:[-36.5,1.5,9,39.5,35.5]}},Dy={E:[{nome:`coxaBaixa`,osso:`coxa`,a:[.0145,.284,-.0083],b:[.0315,.392,-.0308],raioA:.1065,raioB:.114},{nome:`joelho`,osso:`canela`,a:[.0155,-.021,-.0203],b:[.0145,.009,.0152],raioA:.0974,raioB:.0914},{nome:`joelhoFrente`,osso:`canela`,a:[-.0012,-.024,-.0425],b:[.0078,.107,-.035],raioA:.0695,raioB:.0625},{nome:`canelaAlta`,osso:`canela`,a:[.0555,.0455,.0027],b:[.0335,.185,-3e-4],raioA:.1225,raioB:.1},{nome:`canelaBaixa`,osso:`canela`,a:[.0307,.2025,.0044],b:[.0222,.3645,.0034],raioA:.0991,raioB:.0731}],D:[{nome:`coxaBaixa`,osso:`coxa`,a:[-.0245,.2875,-.0113],b:[-.0265,.393,-.0323],raioA:.1165,raioB:.1095},{nome:`joelho`,osso:`canela`,a:[-.0055,-.021,-.0253],b:[.0015,.009,.0227],raioA:.0869,raioB:.0774},{nome:`joelhoFrente`,osso:`canela`,a:[8e-4,-.023,-.037],b:[-.0092,.106,-.0355],raioA:.072,raioB:.0625},{nome:`canelaAlta`,osso:`canela`,a:[-.051,.0455,-2e-4],b:[-.0345,.185,.0013],raioA:.1167,raioB:.1007},{nome:`canelaBaixa`,osso:`canela`,a:[-.0329,.197,.0026],b:[-.0174,.3645,.0051],raioA:.0999,raioB:.0714}]},Oy={versao:1,comoCalcular:{D:`D(osso) = inv(rotacaoLocal) * quaternion (rotacaoLocal vem de esqueleto-piloto.json)`,dobraX:`soma, em graus, de 2 * atan2(D.x, D.w) dos ossos listados`,flexaoQuadril:`D = S * T, com T = normalizar(0, D.y, 0, D.w); medida = -2 * atan2(S.x, S.w), em graus`,sinal:`q e -q são o mesmo giro: cada medida vale entre -180 e 180 graus (se w < 0, troque o sinal do quatérnio antes da conta)`,peso:`produto dos fatores; fator = curva(limitar((medida - de) / (ate - de), 0, 1)); curva: linear = t, quadrada = t * t`,implementacao:`docs/tresD/real/roteiros/piloto/rig.js (pesoDoCorretivo)`},corretivos:[{nome:`corrPerna_E`,fatores:[{medida:`flexaoQuadril`,ossos:[`coxa_E`],de:8,ate:58.7,curva:`linear`}],efeito:`barra da polo por cima da coxa, virilha e fundilho`},{nome:`corrJoelho_E`,fatores:[{medida:`dobraX`,ossos:[`canela_E`],de:5,ate:87.9,curva:`quadrada`}],efeito:`volume atrás e em volta do joelho`},{nome:`corrBraco_E`,fatores:[{medida:`dobraX`,ossos:[`antebraco_E`],de:5,ate:70,curva:`quadrada`}],efeito:`volume do cotovelo`},{nome:`corrMao_E`,fatores:[{medida:`dobraX`,ossos:[`anelar1_E`,`anelar2_E`],de:30,ate:89,curva:`linear`}],efeito:`palma e base do polegar assentadas na manopla`},{nome:`corrPerna_D`,fatores:[{medida:`flexaoQuadril`,ossos:[`coxa_D`],de:8,ate:58.7,curva:`linear`}],efeito:`barra da polo por cima da coxa, virilha e fundilho`},{nome:`corrJoelho_D`,fatores:[{medida:`dobraX`,ossos:[`canela_D`],de:5,ate:87.9,curva:`quadrada`}],efeito:`volume atrás e em volta do joelho`},{nome:`corrBraco_D`,fatores:[{medida:`dobraX`,ossos:[`antebraco_D`],de:5,ate:70,curva:`quadrada`}],efeito:`volume do cotovelo`},{nome:`corrMao_D`,fatores:[{medida:`dobraX`,ossos:[`anelar1_D`,`anelar2_D`],de:30,ate:89,curva:`linear`}],efeito:`palma e base do polegar assentadas na manopla`}],poseDeReferencia:{descricao:`pilotagem: giros D de cada osso [x, y, z, w]; o cotovelo do corrBraco usa 70°`,D:{quadril:[-.017453,0,0,.999848],coluna1:[.036121,0,0,.999347],coluna2:[.034114,0,0,.999418],peito:[.030103,0,0,.999547],pescoco:[-.028498,0,0,.999594],cabeca:[-.039349,0,0,.999226],ombro_E:[.008445,.009814,-.086652,.996154],braco_E:[.193025,-.278539,.184973,.922465],antebraco_E:[.270436,0,0,.962738],mao_E:[-.203017,.468699,-.019379,.859494],indicador1_E:[.358368,0,0,.93358],indicador2_E:[.5373,0,0,.843391],indicador3_E:[.267238,0,0,.96363],medio1_E:[.414693,0,0,.909961],medio2_E:[.422618,0,0,.906308],medio3_E:[.254602,0,0,.967046],anelar1_E:[.406737,0,0,.913546],anelar2_E:[.350207,0,0,.936672],anelar3_E:[.304864,0,0,.952396],minimo1_E:[.374607,0,0,.927184],minimo2_E:[.300706,0,0,.953717],minimo3_E:[.292372,0,0,.956305],polegar1_E:[-.311196,.036961,.078593,.946369],polegar2_E:[.337917,0,0,.941176],polegar3_E:[.304864,0,0,.952396],coxa_E:[-.50579,-.14372,-.104779,.844122],canela_E:[.693974,0,0,.72],pe_E:[-.160179,.052096,.096397,.980987],ombro_D:[.008445,-.009814,.086656,.996154],braco_D:[.1943,.279511,-.184272,.922044],antebraco_D:[.267768,0,0,.963483],mao_D:[-.2004,-.469197,.015036,.859923],indicador1_D:[.358368,0,0,.93358],indicador2_D:[.5373,0,0,.843391],indicador3_D:[.267238,0,0,.96363],medio1_D:[.414693,0,0,.909961],medio2_D:[.422618,0,0,.906308],medio3_D:[.254602,0,0,.967046],anelar1_D:[.406737,0,0,.913546],anelar2_D:[.350207,0,0,.936672],anelar3_D:[.304864,0,0,.952396],minimo1_D:[.374607,0,0,.927184],minimo2_D:[.300706,0,0,.953717],minimo3_D:[.292372,0,0,.956305],polegar1_D:[-.311196,-.036961,-.078593,.946369],polegar2_D:[.337917,0,0,.941176],polegar3_D:[.304864,0,0,.952396],coxa_D:[-.50579,.14372,.104779,.844122],canela_D:[.693974,0,0,.72],pe_D:[-.160179,-.052096,-.096397,.980987]}}},ky=[`E`,`D`],Ay=e=>e===`E`?1:-1,jy=[`indicador`,`medio`,`anelar`,`minimo`],My=class{nome;no;pai;p0=new W;q0=new U;q0inv=new U;posLig=new W;rotLig=new U;p=new W;q=new U;mp=new W;mq=new U;constructor(e,t,n){this.nome=e,this.no=t,this.pai=n,this.p0.copy(t.position),this.q0.copy(t.quaternion).normalize(),this.q0inv.copy(this.q0).invert(),this.p.copy(this.p0),this.q.copy(this.q0),n?(this.rotLig.copy(n.rotLig).multiply(this.q0),this.posLig.copy(this.p0).applyQuaternion(n.rotLig).add(n.posLig)):(this.rotLig.copy(this.q0),this.posLig.copy(this.p0)),this.mq.copy(this.rotLig),this.mp.copy(this.posLig)}atualizar(){let e=this.pai;e&&(this.mq.copy(e.mq).multiply(this.q),this.mp.copy(this.p).applyQuaternion(e.mq).add(e.mp))}atualizarPosicao(){let e=this.pai;e&&this.mp.copy(this.p).applyQuaternion(e.mq).add(e.mp)}definirRotacao(e){this.mq.copy(e),this.pai?this.q.copy(this.pai.mq).invert().multiply(e):this.q.copy(e)}girarDaLigacao(e){this.mq.copy(e).multiply(this.rotLig),this.pai?this.q.copy(this.pai.mq).invert().multiply(this.mq):this.q.copy(this.mq)}},Ny=[`quadril`,`coluna1`,`coluna2`,`peito`,`pescoco`,`cabeca`],Py=`ombro.braco.bracoTorcao.antebraco.cotovelo.antebracoTorcao.mao.concha.polegar1.polegar2.polegar3.indicador1.indicador2.indicador3.medio1.medio2.medio3.anelar1.anelar2.anelar3.minimo1.minimo2.minimo3.coxa.virilha.coxaTorcao.canela.joelho.pe.ponta`.split(`.`);function Fy(e){let t=new Map;e.traverse(e=>{t.has(e.name)||t.set(e.name,e)});let n=new Set(Ny);for(let e of ky)for(let t of Py)n.add(`${t}_${e}`);let r=new Map,i=[],a=t.get(`quadril`);if(!a)throw Error(`piloto: o modelo não tem o osso "quadril"`);let o=(e,t)=>{let a=t;n.has(e.name)&&!r.has(e.name)&&(a=new My(e.name,e,t),r.set(e.name,a),i.push(a));for(let t of e.children)o(t,a)};o(a,null);let s=e=>{let t=r.get(e);if(!t)throw Error(`piloto: o modelo não tem o osso "${e}"`);return t},c=(e,n)=>{let r=t.get(e);if(!r)throw Error(`piloto: o modelo não tem o marcador "${e}"`);if(r.parent!==n.no)throw Error(`piloto: o marcador "${e}" não está no osso "${n.nome}"`);return{osso:n,pos:r.position.clone(),rot:r.quaternion.clone().normalize(),no:r}},l=e=>{let t=t=>s(`${t}_${e}`),n=t=>r.get(`${t}_${e}`)??null,i=e=>[t(`${e}1`),t(`${e}2`),t(`${e}3`)],a=t(`pe`),o=t(`ponta`),l=t(`mao`),u=c(`planta_${e}`,a),d=c(`calcanhar_${e}`,a),f=new W().copy(d.pos).applyQuaternion(a.rotLig).add(a.posLig).y,p=new W(o.posLig.x,f,o.posLig.z).sub(a.posLig).applyQuaternion(a.rotLig.clone().invert());return{lado:e,s:Ay(e),ombro:t(`ombro`),braco:t(`braco`),antebraco:t(`antebraco`),mao:l,coxa:t(`coxa`),canela:t(`canela`),pe:a,ponta:o,polegar:i(`polegar`),dedos:{indicador:i(`indicador`),medio:i(`medio`),anelar:i(`anelar`),minimo:i(`minimo`)},concha:n(`concha`),bracoTorcao:n(`bracoTorcao`),cotovelo:n(`cotovelo`),antebracoTorcao:n(`antebracoTorcao`),virilha:n(`virilha`),coxaTorcao:n(`coxaTorcao`),joelho:n(`joelho`),pegada:c(`pegada_${e}`,l),palma:c(`palma_${e}`,l),planta:u,calcanhar:d,bico:c(`bico_${e}`,o),bola:p}},u=new U,d=new W;for(let t=a.parent;t&&t!==e.parent&&!(t===e&&!t.parent||(d.applyQuaternion(t.quaternion).add(t.position),u.premultiply(t.quaternion),t===e));t=t.parent);return{ossos:r,ordem:i,quadril:s(`quadril`),coluna1:s(`coluna1`),coluna2:s(`coluna2`),peito:s(`peito`),pescoco:s(`pescoco`),cabeca:s(`cabeca`),E:l(`E`),D:l(`D`),assento:c(`assento`,s(`quadril`)),topoCranio:t.get(`topoCranio`)??null,paiQ:u,paiQInv:u.clone().invert(),paiP:d}}var Iy=new W;function Ly(e){let t=e.quadril;t.no.position.copy(Iy.copy(t.mp).sub(e.paiP).applyQuaternion(e.paiQInv)),t.no.quaternion.copy(e.paiQInv).multiply(t.mq);for(let t=1;t<e.ordem.length;t++){let n=e.ordem[t];n.no.quaternion.copy(n.q),n.no.position.copy(n.p)}}var Ry={assinatura:`a42959364df9a170`,passo:.015,y0:.36,z0:-1.08,ny:52,nz:94,E:`AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAY6OiGZyfIKEg395hI2SlJWUko2AaGZnZ2QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAYqOjm9veoKGh4eHgYeRlJaWlpSRhmlnXmVkMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAAAAAAAAQGLjoxxcn6Gh4iIh4WIkZSWlpaUkYdpZ19iYlgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACeqqoBAQEBAAAAAAAAAAEeio+Oh3SAhoeIiIeGh5GUlZaWlJGGaWddX19ZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoKiniwEBAQEBAAAAAAErhomPj4t5gIaHh4eHg4KPk5SVlJOOgmhmXFpcWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJabk42HgAEBAQEBAS6EiIiIjI+Oe4GEh4eHhX5qho+RkpGPhWdlXUtUWFdJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAImKiIWCRQEBAYKIiIiHhIePjoR/gYSEgn1vaGmCiIiHgmZeTD5TVFVUSkUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfYOEhYWAfYaIiIiFAQEAjo6LfH+AfnpqY2ZnaGhoY2diQz85UVRTVk1IAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgoaIiYqKiIiBAQEBAIqNjHp8e3VubGdlZ2dnZkA/QkNCPQEBUFJPSEQBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQGDi4uLioYAAF9pc32CjIyEdG5vbmtnY2VjW0NEQ0NDQz8xAQFOTktDPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBi4yLi4Rud3yAg4iNj46LhnBwcHBwZGBhWUNFREJBQkJAOgEBQktLQz0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQGCjY6NioGEhYeKjJCTlZSTiIU8Pj9vcG1KNDlBRERCQkJEREM9AQFISUQ5AAAAAAAAABIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAV+IkJGPjY2PkJGUl5mbm5iWloiAdAIzOm9uS0M5P0JDQkJCRUhGQz0BQUZDNgAAAAAAAAAlHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQFZWGaLk5SUlpiZm5ueoaGhn5uYmZd0fH19fXxqbmpJQz5FRkdDQ0NJSUZBOjpDQzgAe3wAAAAALC8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAWRtc3GMlJWgoKOkpaepqqmno5yXm52ZAX1/gIB/fGxrS0VAR0pKQ0JCSElHQzw3QUJBhYiJhgAAACw2NgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBY21zeHqHk6Sqq6yvsbGwrqypppuXmp6gm3p/goKDgn5raktJQEdKSkVBQURJSUVANTxAipKVl4oAAAAAODwvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAWNtdnh2ent9kbG0t7i4trSyr62rp5mVmZ2ho557f4KDg4J+d2pMTD9GSktJQUFCSElHQTUzj5efoZqLAAAAABs+QCEAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBaXR6foCCe31+mLu+vby6uLWzsK2rqJiVl5yfo6WjnZWBgoKBfmhnTExJRElLS0NBQUdJRpSYmJulqKSejYwAAAAAPURDAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQFXd36ChIWGhoV+ur6+vr26uLazsK2sqZuWlJicoKOlpaShnZiAfnxkYEpNTUBISktGQUFCoaKhn5ukrqyjo5CQAAAAAB9ER0EAAAAAAAAAAAAAAAAAAAABAQEBAQFbZ4SFh4iIiIiGv7+/vry6uLa0sa+rqZuWlJSYm56hoqOkoqGfnZiUXzdFTU5LRElKRUKjp6empKChrq6mqKmUkwAAAAALNEpLOAAAAAAAAAAAAAAAAAABAQEBAU5eaG+IioqKiom9wMC/vry5t7azsa+sqJqVko+TlZeYmZmam5ydnZ2bmZeSi4hQTzpDTqClqamppqKgq66qq62ul5aWAAAAAB9KVFQ0AAAAAAAAAAAAAAEBAQEBAVJeaG50h4yMi4rBwcG/vbu5t7Wzsa6tppqUkIqMjo6Pj4+QkZKTlJaWl5eXk4+QkpKXnKCmqaqqpqOipaurrbCys5uamQAAAAAZNlhgXzYAAAAAAAAAAAEBAQEBS1ZhZ21ydXmMi7/BwcC+vbq4trSysK6so5ePiIODhIOEg4SFhoiIiouNjo+Qj46PkJKVmp+lqKmppqOjo6WmsbK1t7i2np0AAAAAAC1TaGpmAAAAAAAAAAEBAQFDUVlgZ2tucXV3p72/wL69u7m2tLKwq6qonZOJfHd1dnd3eHp7e3x/gIGDhYaHh4qMjY+SlpuipaempKOjoqKisbW3ury+vKKhAAAAAAAmOmdra2IAAAAAAAEBAQFIVFpfZGhrbnByuLu9vLy6t7axrqqopqadk4t/enp4dnRycW9sbW9ydHd6en6AgoWIioyPkpidoaKioqKioJ6bp7m6vb/Bw8OmpAAAAAAAAC49R2ZhSAAAAAABAQEBVFldYWRnaWuptrm6ubi3s6+rqKWjpJ2Rh396enp5d3Z0cnFvbWtpaGxwc3Z4e3+ChYiKjpKYm5yen5+em5iXmK++wMLFxsjIqqgAAAAAAAAqNT5FR0hHAAAAAQEBUlxiYWBjZaKxtLa2trWwrKqnpKKimpGGfHp6enl4d3VzcnBvbWxqaGZrb3F0d3p9f4KEiIuPkpaXl5aWlpeYmaO9w8TIycvNzK+tAAAAAAAAKS4yOEJGRkQAAAEBAVpma2pdl6evsrOzsq6rqKWjop6Wj4Z6enp5eXh2dXRycW9ubGtqaGdmZ2xvcnZ4fH+BhIaJi46Qk5SWl5iZmpusxcjLzc7R0tK2tAAAAAAAAA8uLzQ8QkZHRwABAQFha3CHnKmtr6+vq6impaOfl5KKgXt6enp5d3Z1c3Jwb25samloZmVkY2NobHBzdnl9f4OFiIuNkJKUlpeYmZqetMvO0NHT1dbX1b8AAAAAAAAAAC8yOEBFSEtPU1daZW6PoKmrrKuqqKSgmpWRi4eBenp6enl4d3VzcXBubGppZ2ZlZGNiYWFgYWhscHN2en2BhIeKjI+SlJWXmJmapsTR0tXW2drb29vbAAAAAAAuLi8vMDU9RElMUFNXW2iVoqaop6ShmJGJgYeHhoN9enp6eXh3dXRycG1raWdkYmBfX15dXV1dXV1iaGxwc3h7f4KFiYyOkZOVlpiZm6zS1tnb3N3e3+Df3wAAAAAALS0uLi8vOUNJTE9TVluVnKKim5WNh357g4aHh394eXl5eHd2dXJwbmtnYl9cWVdWVlZVVVdYWVpbW2JobHF0eHx/g4aJjI+RlJaXmaC32Nvd3+Di4+Tk5OQAAAAAACIpKywsLTA5RExPU1aLlJWOh4J8dnR7g4WFg3t2d3d3dnZ1c3Bua2ZiXVdRTUZFRUREREdKTlJVV1hYYWZrb3N4fH+Dh4qNkZKUlpinwt3g4uPl5ufo6OflAAAAAAAAAAAAAAAALThCTdHSxoF9dnFsbXR9gYODfXZ0dHR0dHRzcW9taWFbVEo5MBwAAAAAAAAAKDlFTVFUVVhgZGltcnZ8gISHioyPk5Wartff4uXn6erq6ejl4gAAAAAAAAAAAAAAMDhDS+3u6ODQimVscXd9f4B8d3BxcXFxcnJxcG5qZVtURTEAAAAAAAAAAAAAAAAAADhITU9RV11iaGtxdnp+g4aJjY+Sr8/X3ODk5+np5+bi4NwAAAAAAAAAAAAAM0NFSEz+/PXo1MJudXh7fXx3cW1tbW5ub25ubWtmYVdGIAAAAAAAAAAAAAAAAAAAAAAACUJIS05VW2BmaXF1eH2Ch4qauc/U19zf4eLi4+Hf3dvQAAAAAAAAAAAAJEJJTU33//306Na/c3Z3dnJtaWlqampqampqaWVjW1A5AAAAAAAAAAAAAAAAAAAAAAAAAAAAOUJETFNYXmRqb3N5foGgw8vQ09XW2Nrb3N3c0tDOzgAAAAAAAAAAADZDSk5OTu/v5dfCcHBuamRkZGRkZGVkZGRiYV5ZUj8TAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkNj9IT1dcYWhtc4ayvMPHycvMz9LU1M7NzczNzcQAAAAAAAAAAAA2QUhRXGFkZ2lpZmNfX19fX19fXl1cW1hWUUxEOykAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwPUZOVVxiapilsra6vL/CxsXDxMXGyMnKyMG2AAAAAAAAAAA+SlNXWl5gYF1aWFlaWlhYV1ZUUEtGPjkuJQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACs8RU5XYGmYn6SprbK2uLu+v8HExsbFwbyiAAAAAAAAADxGS09TVVVTUlBRU1VUUUw5NiwcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKT1JUlthZWuLlJqhpqqvsrS4uru6tgAAAAAAAAAAADpCRklJSEhIR0hKS0lKTExLLgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAaQElRWF1hY2RmZmZlZGBdWlJIAAAAAAAAAAAAACU5Oj1AQUJDREVGRUVEQz0MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4RU9UWFpbW1tbWVdSTDwAAAAAAAAAAAAAAAAYHDI+QEA/Pj0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA5Q0ZISUhIRkI8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==`,D:`AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGNjX4qKak2BgXCEjZKWlpaTi5SdnZ2XeGhkZV0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABjY2CKimlrg4N8jZWYmJiYl5Sdnp6erK1qYWJeAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcnRyAAAAAAAAAAAAY2N/ioppa4WFhJCXmJmZmZiXnp6enqercGVfXQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAXJ1dHFrAAAAAAAAAGNigYuLhjaGhoeSmJmZmpmYl52enp6dlm9dW1oBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBcnNyb21pAAAAAF5iiIqKjIozhoeIkZiYmZmZmJecnZ2dnJBsX1dYAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQFvb21sa2hlX1eFioqKiIyMXYaHhI6WmJiYmJiVkJmZlpF5aV1TVEgBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAWtraWdnZmOGiYqJgmGLjIWGiISKkpeXmJiWj4aAgH96aWhZV1VRAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBaGdkW4CGiIiHY2EAi4uKhIiGfYqOkpKRjod/dHBpamlTi5GPioR3XwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFjY4GFh4eDYmJcAIWKioKHhmiFhoWGhX55b2lfWpydnZyZlY6Ge25XAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACWnqOlqKquraqFhYQAAGJ4gISIiYmFh4aGjJGTkWdpdJqeoKGhoaCem5WMhXtvYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnquxtrq9v767t7KshYJyfYKFiYyRkpGHh4aGiJGWm52foaKjo6OioqGfnZuSR29vaV4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACnsbrFxcnJx8TAvLivnYOGiYuOkJGXmJaUhYaFhYaQl5yeoaOjo6OioaCenZuZfkNXYWBYAAAAAAAAABIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKq1xMrLzc3My8jCvbWrmo6Rk5SXmJudnJmYloGEhIF2iZKYm5+hoqGgn56dmpJUUURJVFpaSQAAAAAAAAAmGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAqLS/zM/Pz8/NzMjFwLeqlpeZm52pqaOjoJyam5gUhISBbmWHkJSanZ2dm5qUV1dWVVNMSVBSTToAe3wAAAAALC8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACgtL7M0dPS09LQzsvHwLmpn6Cjpaaoq6yno5yZnZ6bdX6Dg3ppV1lbXImIUVVXVzxVVlVTUEJDRUVHg4mKhgAAACQ2NgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACvu8TR09TU1NTS0M3IwbaiqKqsr7CwrqyqppuYnKChnXh6goOBamhcXl5dVlFVVlZRSlZVVVJMJUBDiZCYl4oAAAAANjszAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKq3wsfU1dTV1dXU0s/Jw7WosbS2trSysK2rqJmWm5+jpJ+Ve32CgWpqY15eXVtOVFZWVjxVVVVTTicnjJedoZuLAAAAABw+QCYAAAAAAAAAAAAAAAAAAAAAAAAAl7S/xsrX19bV1tXV087Jw7K1u7y6uLazsK2rqJmXmZyhpKalnpp8f39pamhgX15cTVNVVlZFU1ZVU5aYlpijqKSejY0AAAAAOUREAAAAAAAAAAAAAAAAAAAAAAAArLvFyc3Z2djW1tbV08/Hvq28vr68ure0sa6sqZqXlZmdoKSmpqWjn5qTZmloZF9eXVRSVFZWVEtTnqGgn5qlrqyjpJCQAAAAABpER0UAAAAAAAAAAAAAAAAAAACgt8DIzNbb29rY19fW0s7FurS/v7+9ure1sq+tqpuYlJWYm5+io6SkpKKgnpqViWZgYF5RT1NVVFGipaempJ+irq+mqamUkwAAAAADM0pMPwAAAAAAAAAAAAAAAACwvMTLztjd3NvZ2NjV0cvBsbvAwL+9ure1srCtqZuXk5CSlZiZmpqbnJyen56cmpeSi4lfW0VNV6ClqKmpp6Ogq66sq62ul5eWAAAAABxKVFU4AAAAAAAAAAAAAKi3wMnN0Nze3tza2dXU0Mi7ssDAwL68ube0sq+tpZqVkI2Mj5CQkJCQkpKUlJaXmJiXlJCRkpKWm5+lqampp6SipausrbCys5uamQAAAAAXNVlhYTcAAAAAAAAAALK8xsvP0dvf3t3a19PRysKyusDAwL27t7azsa+spJePioSFhYSFhYWFh4iKi4yNjpCQj46QkZOVmp6kp6mopaOioqaosbK0t7m1np0AAAAAAC1SaGpmAAAAAAAAALfEyc3Q09Xe393a1tPOx7uvvb+/vrq4trSyraqon5SJfnZ3d3h4eXh5fH1/gIKEhYeHiYqMjpCSlpyhpaampKOioqGisra4ur2+vaKgAAAAAAAkOmhsbGEAAAAAAKLDzdDS1NXe3t3Z1M/LwK+2u729uri2r6yqp6aelIp9eHh2dXNycG5sbm9xdHZ6e36Ag4WIioyPkpidoaGioqGhn52cp7i8vcDBw8OmpQAAAAAAAC09SGdfSQAAAAC3xtLU1dXd3tzZ087Hu6+3ubq5t7Ctqqeko5yShn55eHh3dXRzcnBubWtpaGxvcnV3e36ChYiKjZKYm5ydnp6cm5mXl7C/wMPFx8jIqqkAAAAAAAAmNT5FSUlIAAAAvMjS1dXa3NvY0srCs7O2t7e2r6uopaOim4+FfHl5eXh3dXRycXBubWtqaWZpbnF0d3l8foCDh4yPkpWXmJeVlpeXmaS+xMbIysvNzbCuAAAAAAAAJiwyOkNHSAEAALzGz9TX2trWz8W4rbK0tbStqqeko5+XjYZ5eXl5d3d2dHNxb25tbGtpZ2ZlZmtvc3V4en2Ag4aIi42PkZOUlZaXmZqsxsnMzs/Q0dK2tQAAAAAAABYsLzU+REhJSAC6wsrP1tfRyr2srbCysauop6WhmpWLgnl5eXl3dnV0c3FvbWxraWhnZmRjYmJnbXBzdnl7foGEh4qNj5GTlJWWmJqbtsvO0NPU1dfX1sAAAAAAAAAAAC8xOUJGSUxPU7rAz9HMwLSoq62tqqiinJaSjIeAeHl5eHh2dXRzcW9sa2loZ2ZlY2JiYGBfX2dscHR2enx/goWIjI6Rk5SVl5iapMLS1NbY2drb29vbAAAAAAAuLy8vMDY+RUlMT1NXusO/taWlqKiinJSNgYaHhoR8eHh4d3Z1c3Jxb2xqZ2VjYWBeXl5dXF1cXF1hZ2xwc3Z7fYGEiIuOkJKUlpeZmq3R19nb3d7f3+Dg3wAAAAAALS4uLy8xOENJTE9TV6GmnJ2gnZaPiYJ5gYaHh4B3d3h3dnV0c3Fta2pmYl5aV1dXVlVUVVZYWFlZWmBma21zdnt+g4aJjI+Rk5WXmZ652dze3+Hj4+Pk5OQAAAAAAB8pLC0uLjE4RExPU1aJkI+NhYB8eHR8g4WFg3x2dnZ1dXRycW9taWVhW1ZOSEdFREJBREZITlJUVldYX2VpbnJ2fH+Dh4qNj5GTlZeowt3g4uTm5+jo6OfmAAAAAAAAAAAAAAAALjdBTtLRyndzcW5qcHZ9gYOEfXRzc3Rzc3Jxb21qZl9aUkg8LBIAAAAAAAAAJTlGTFFTVFZeZGlucnd7f4OHiY2PkpSXr9bg4+bo6urq6ejl4gAAAAAAAAAAAAAAMzpDTOzv6d/SwGhqcnd9gIB9d3BwcHFxcXFvbmtmYllRRy0AAAAAAAAAAAAAAAAAADtHTU9QVl1iZmxwdXl9gYaJjZCTr9DY3eLl6Orq6OXj4NwAAAAAAAAAAAAAM0FGSUz+/vbp2MNudXh7fX13cG1tbW1tbW1sa2lkXlNFJwAAAAAAAAAAAAAAAAAAAAAAI0BISkpUW19lanB0eH6ChYqYuc/U2Nzf4ePj4+Hf3tvRAAAAAAAAAAAAAz9HS0xM//726NjAdHZ3d3JuaWlpaWlqaWlpaGVhWkgyAAAAAAAAAAAAAAAAAAAAAAAAAAAANz9CS1JYXWRpbnR3fIKjw8vQ1NXX2dvc3d7c0c/PzwAAAAAAAAAAADFCSEtNTerw5djDcHFua2VjY2NkZGRkZGNiYVtYT0IIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlNUFITlZcYmdtdI+xvMTHycvO0NPV1c7Ozc3OzccAAAAAAAAAAAA8Q0dTW2BjZmhoZmRgXV1dXV1dXFxbWVdVT0tBNCoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsPEVLUltiaZmmsre7vb/CxsbDxcbHyMvLyMO3AAAAAAAAAAA/SlJXWl5gYF5bWFpaWVVVVFNRTkpEPDcsHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACw8RE9XYGiZoKaprrK1uLy/wcPFxsbGwrymAAAAAAAAADxGS09TVVZUUlFSVVVUUUw2MioWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKT1JUVtgZmqNlpyip6ywtLe4ury8ugAAAAAAAAAAADpCR0lISEhISUpLTExMTU1MMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVPklQV1xhY2NlZWVjYmJeWlJFAAAAAAAAAAAAACU4Oz1AQUNERUZHR0ZEQzwhAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3RE1TVllaW1tbWVdSSzYAAAAAAAAAAAAAAAAZHDQ+P0A/PjwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQ8QkZISUlIR0I7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==`},zy={coxaBaixa:.0136,joelho:.002,joelhoFrente:.002,canelaAlta:.005,canelaBaixa:.009};function By(e){return Dy[e].flatMap(e=>[0,.5,1].map(t=>({nome:e.nome,osso:e.osso,x:e.a[0]+(e.b[0]-e.a[0])*t,y:e.a[1]+(e.b[1]-e.a[1])*t,z:e.a[2]+(e.b[2]-e.a[2])*t,raio:e.raioA+(e.raioB-e.raioA)*t,encosta:zy[e.nome]??.002})))}var Vy={E:By(`E`),D:By(`D`)},{passo:Hy,y0:Uy,z0:Wy,ny:Gy,nz:Ky}=Ry;function qy(e){let t=atob(e),n=new Float32Array(t.length);for(let e=0;e<n.length;e++)n[e]=t.charCodeAt(e)/1e3;return n}var Jy={E:qy(Ry.E),D:qy(Ry.D)},Yy=.01,Xy={E:[],D:[]};function Zy(e,t){let n=Xy[e][t];if(n)return n;let r=t*Yy,i=Jy[e],a=new Float32Array(Gy*Ky),o=Math.floor(r/Hy),s=[];for(let e=-o;e<=o;e++)for(let t=-o;t<=o;t++){let n=Math.hypot(e,t)*Hy;n<r&&s.push([e,t,Math.sqrt(r*r-n*n)])}for(let e=0;e<Gy;e++)for(let t=0;t<Ky;t++){let n=0;for(let[r,a,o]of s){let s=e+r,c=t+a;if(s<0||s>=Gy||c<0||c>=Ky)continue;let l=i[s*Ky+c];l>0&&l+o>n&&(n=l+o)}a[e*Ky+t]=n}return Xy[e][t]=a,a}function Qy(e,t,n){return t<0||t>=Gy||n<0||n>=Ky?0:e[t*Ky+n]}function $y(e,t,n,r){let i=(n-Uy)/Hy-.5,a=(r-Wy)/Hy-.5;if(!(i>-1&&i<Gy&&a>-1&&a<Ky))return 0;let o=Math.floor(t/Yy+1e-6),s=Zy(e,o),c=Math.floor(i),l=Math.floor(a),u=i-c,d=a-l,f=(Qy(s,c,l)*(1-d)+Qy(s,c,l+1)*d)*(1-u)+(Qy(s,c+1,l)*(1-d)+Qy(s,c+1,l+1)*d)*u;return f>0?f+t-o*Yy:0}function eb(){for(let e of[Vy.E,Vy.D])for(let t of e){let e=Math.floor(t.raio/Yy+1e-6);Zy(`E`,e),Zy(`D`,e)}}var tb={E:{indicador:[[-19.9,20.9,11.5],[-23.5,43.9,24.1],[-19.2,58.1,32]],medio:[[-12.6,6.7,3.7],[-19.4,36.9,20.3],[-13.7,53.7,29.5]]},D:{indicador:[[-20.1,20,11],[-24.2,37.9,20.9],[-23.7,49.9,27.5]],medio:[[-13.7,7.5,4.1],[-20.8,30.9,17],[-20.4,45.3,24.9]]}},nb=[-25,6,3],rb=[[0,.42],[.24,.68],[.24,.68]],ib=[.68,1];function ab(e,t,n,r,i,a){let[o,s,c]=tb[e][t],l=a,u=o[n]*(1-l)*(1-2*l)+s[n]*4*l*(1-l)+c[n]*l*(2*l-1),d=r+(nb[n]-r)*Q(Z(i,rb[n][0],rb[n][1]));return d+(u-d)*Q(Z(i,ib[0],ib[1]))}var ob=new W,sb=new W,cb=new W,lb=new W,ub=new W,db=new W,fb=new W,pb=new W,mb=new C,hb=new U,gb=new U,_b=class{cima;baixo;fim;l1;l2;alcance;dobra=0;falta=0;m;fase;minima;maxima;eixo=new W;constructor(e,t,n,r,i){this.cima=e,this.baixo=t,this.fim=n,this.l1=t.p0.length(),this.l2=n.p0.length(),this.minima=r,this.maxima=i;let a=new W().copy(t.p0).normalize().applyQuaternion(t.q0inv);this.m=Math.hypot(a.y,a.z),this.fase=Math.atan2(a.z,a.y),this.eixo.set(1,0,0).applyQuaternion(t.q0),this.alcance=this.distancia(r)}distancia(e){return Math.sqrt(this.l1**2+this.l2**2+2*this.l1*this.l2*this.m*Math.cos(e-this.fase))}get anguloReal(){let e=this.distancia(this.dobra),t=(e*e-this.l1**2-this.l2**2)/(2*this.l1*this.l2);return Math.acos(t>1?1:t<-1?-1:t)}distanciaReal(e){return Math.sqrt(this.l1**2+this.l2**2+2*this.l1*this.l2*Math.cos(e))}dobraPara(e){let t=(e*e-this.l1**2-this.l2**2)/(2*this.l1*this.l2*this.m),n=this.fase+Math.acos(t>1?1:t<-1?-1:t);return n<this.minima?this.minima:n>this.maxima?this.maxima:n}resolver(e,t){let{cima:n,baixo:r,fim:i}=this;lb.copy(e).sub(n.mp);let a=lb.length();a>1e-6?lb.multiplyScalar(1/a):lb.set(0,-1,0),this.dobra=this.dobraPara(a),r.q.copy(r.q0).multiply(hb.set(Math.sin(this.dobra/2),0,0,Math.cos(this.dobra/2))),pb.copy(i.p0).applyQuaternion(r.q).add(r.p0),this.falta=Math.abs(a-pb.length()),ob.copy(pb).normalize(),sb.copy(this.eixo).addScaledVector(ob,-this.eixo.dot(ob)).normalize(),cb.crossVectors(ob,sb),ub.copy(t).addScaledVector(lb,-t.dot(lb)),ub.lengthSq()<1e-8&&ub.set(Math.abs(lb.z)<.9?0:1,0,+(Math.abs(lb.z)<.9)).addScaledVector(lb,-(Math.abs(lb.z)<.9?lb.z:lb.x)),ub.normalize(),db.crossVectors(ub,lb),fb.crossVectors(lb,db),hb.setFromRotationMatrix(mb.makeBasis(ob,sb,cb)).invert(),gb.setFromRotationMatrix(mb.makeBasis(lb,db,fb)).multiply(hb),n.definirRotacao(gb),r.atualizar(),i.atualizarPosicao()}},vb={joelho:[2*J,135*J],cotovelo:[-9*J,130*J],joelhoApoiado:8*J,joelhoNoAr:24*J,cotoveloAvanca:27*J,cotoveloPegando:15*J,cotoveloSolto:30*J,tornozelo:20*J,tornozeloGira:12*J,tornozeloTomba:17*J,torcaoLivre:60*J,cotoveloGira:38*J,ombroAvanca:22*J,calcanhar:42*J,cabecaGiro:70*J,cabecaFrente:35*J,cabecaLado:30*J},yb=class{pos=new W;rot=new U;polo=new W(0,-1,0);pega=1;abre=0;manete=0;aperta=0;prende=1;copiar(e){return this.pos.copy(e.pos),this.rot.copy(e.rot),this.polo.copy(e.polo),this.pega=e.pega,this.abre=e.abre,this.manete=e.manete,this.aperta=e.aperta,this.prende=e.prende,this}},bb=class{pos=new W;contato=new W;rot=new U;polo=new W(0,0,1);bico=0;prende=1;solto=0;tornozeloExtra=0;adapta=0;desvia=0;ladoDaMoto=1},xb=class{chassi=null;bacia=new W(0,1,0);rBacia=new U;rPeito=new U;rCabeca=new U;ombroSobe=0;ombroAvanca=0;ombroParte={E:1,D:1};mao={E:new yb,D:new yb};pe={E:new bb,D:new bb}},Sb={indicador:[8,10,5],medio:[8,11,5],anelar:[9,12,6],minimo:[10,12,6],polegar:[-12,0,2,10,4]},Cb={indicador:[14,24,13],medio:[18,28,15],anelar:[22,30,16],minimo:[24,30,16],polegar:[-4,0,4,14,12]},wb=[.36,.7],Tb=7,Eb=1.5,Db=27*J,Ob=.006,kb=.06,Ab=new U,jb=new W(1,0,0),Mb=new W(0,1,0),Nb=new W(0,0,1),Pb=new U,Fb=new U,Ib=new W,Lb=new W,Rb=new W,zb=new W,Bb=new W,Vb=new W,Hb=new W,Ub=new W,Wb=new W,Gb=new U,Kb=20*J,qb=new W,Jb=new W,Yb=new Pe;function Xb(e,t,n,r){return r.setFromEuler(Yb.set(n,-e,t,`YZX`))}var Zb=class{e;perna;braco;baciaCedeu=0;troncoCedeu=0;ombroAvancou={E:0,D:0};pernaDesviou={E:0,D:0};poloFinal=new W;alcancePerna;alcanceNoAr;alcanceBraco;alcanceAvanca;alcanceSolto;avancoExtra={E:0,D:0};rPeito=new U;bacia=new W;constructor(e){this.e=e;let t=e=>new _b(e.coxa,e.canela,e.pe,vb.joelho[0],vb.joelho[1]),n=e=>new _b(e.braco,e.antebraco,e.mao,vb.cotovelo[0],vb.cotovelo[1]);this.perna={E:t(e.E),D:t(e.D)},this.braco={E:n(e.E),D:n(e.D)},this.alcancePerna=this.perna.E.distancia(vb.joelhoApoiado),this.alcanceNoAr=this.perna.E.distancia(vb.joelhoNoAr),this.alcanceBraco=this.braco.E.distanciaReal(vb.cotoveloPegando),this.alcanceAvanca=this.braco.E.distanciaReal(vb.cotoveloAvanca),this.alcanceSolto=this.braco.E.distanciaReal(vb.cotoveloSolto),eb()}resolver(e,t){let n=this.e;this.bacia.copy(e.bacia),this.rPeito.copy(e.rPeito),this.baciaCedeu=0,this.troncoCedeu=0,this.avancoExtra.E=0,this.avancoExtra.D=0,this.posarTronco(e),this.avancarOmbros(e);let r=t?2:4;for(let t=0;t<r;t++){this.posarTronco(e);let n=this.puxarBacia(e),i=this.puxarTronco(e);if(!n&&!i)break;t===r-1&&this.posarTronco(e)}this.baciaCedeu=Ib.copy(this.bacia).sub(e.bacia).length(),this.resolverPerna(e,n.E),this.resolverPerna(e,n.D),this.resolverBraco(e,n.E,t),this.resolverBraco(e,n.D,t),this.resolverCabeca(e),by(n,t)}preverTronco(e){this.bacia.copy(e.bacia),this.rPeito.copy(e.rPeito),this.avancoExtra.E=0,this.avancoExtra.D=0,this.posarTronco(e)}preverPerna(e,t){this.bacia.copy(e.bacia),this.rPeito.copy(e.rPeito),this.avancoExtra.E=0,this.avancoExtra.D=0,this.posarTronco(e),this.resolverPerna(e,this.e[t])}gravar(){Ly(this.e)}posarTronco(e){let t=this.e;t.quadril.mp.copy(this.bacia),t.quadril.girarDaLigacao(e.rBacia),t.coluna1.atualizarPosicao(),t.coluna1.girarDaLigacao(Pb.slerpQuaternions(e.rBacia,this.rPeito,wb[0])),t.coluna2.atualizarPosicao(),t.coluna2.girarDaLigacao(Pb.slerpQuaternions(e.rBacia,this.rPeito,wb[1])),t.peito.atualizarPosicao(),t.peito.girarDaLigacao(this.rPeito),this.posarOmbro(e,t.E),this.posarOmbro(e,t.D);for(let e of[t.E,t.D])e.coxa.atualizarPosicao()}posarOmbro(e,t){t.ombro.atualizarPosicao();let n=Math.min(vb.ombroAvanca,e.ombroAvanca*e.ombroParte[t.lado]+this.avancoExtra[t.lado]);this.ombroAvancou[t.lado]=n,Pb.setFromAxisAngle(Mb,-t.s*n),Fb.setFromAxisAngle(Nb,t.s*e.ombroSobe),Pb.multiply(Fb),t.ombro.mq.copy(this.rPeito).multiply(Pb).multiply(t.ombro.rotLig),t.ombro.definirRotacao(Fb.copy(t.ombro.mq)),t.braco.atualizarPosicao()}avancarOmbros(e){for(let t of[this.e.E,this.e.D]){let n=e.mao[t.lado];if(n.prende<=0)continue;let r=Ib.copy(n.pos).sub(t.braco.mp).length();this.avancoExtra[t.lado]=Tb*n.prende*sg(r-this.alcanceAvanca,.004)}}folgaParaTras(e){this.preverTronco(e);let t=1;for(let n of[this.e.E,this.e.D]){let r=e.mao[n.lado];if(r.prende<.5)continue;Ib.copy(r.pos).sub(n.braco.mp);let i=Ib.length();t=Math.min(t,(this.alcanceAvanca-i)/Math.max(.3,Ib.z/i))}return t}tornozelo(e,t,n){return Pb.copy(e.rot).multiply(t.pe.rotLig),n.copy(e.contato).applyQuaternion(Pb).negate().add(e.pos)}tornozeloAoAlcance(e,t,n){if(this.tornozelo(e,t,n),e.prende>=1)return n;Lb.copy(n).sub(t.coxa.mp);let r=Lb.length();return n.addScaledVector(Lb,-(1-e.prende)*sg(r-this.alcanceNoAr,.02)/Math.max(r,1e-6))}juntaDaCoxa(e,t,n){return n.copy(t.coxa.p0).applyQuaternion(Pb.copy(e.rBacia).multiply(this.e.quadril.rotLig)).add(e.bacia)}subirCalcanhar(e,t,n,r){let i=this.alcancePerna-Ob;this.juntaDaCoxa(e,t,Ib).sub(n).applyQuaternion(Fb.copy(r).invert()),Lb.copy(t.bola).negate().applyQuaternion(t.pe.rotLig);let a=Ib.y*Lb.y+Ib.z*Lb.z,o=Ib.z*Lb.y-Ib.y*Lb.z,s=Math.hypot(a,o);if(s<1e-9)return 0;let c=(Ib.lengthSq()+Lb.lengthSq()-i*i-2*Ib.x*Lb.x)/(2*s),l=Math.atan2(o,a)-$b(c);return Math.min(vb.calcanhar,sg(l,.03))}puxarBacia(e){Jb.set(0,0,0);let t=0;for(let n of[this.e.E,this.e.D]){let r=e.pe[n.lado];if(r.prende<=0)continue;this.tornozelo(r,n,Ib).sub(n.coxa.mp);let i=Ib.length(),a=sg(i-this.alcancePerna,.0012);a<2e-5||(Jb.addScaledVector(Ib,a*r.prende/i),t++)}return!t||Jb.lengthSq()<1e-10?!1:(this.bacia.add(Jb),!0)}puxarTronco(e){qb.set(0,0,0);let t=0,n=0;for(let r of[this.e.E,this.e.D]){let i=e.mao[r.lado];if(Lb.copy(r.braco.mp).sub(this.bacia),t+=Lb.lengthSq()/2,i.prende<=0)continue;n+=i.prende,Ib.copy(i.pos).sub(r.braco.mp);let a=Ib.length(),o=sg(a-this.alcanceBraco,.004);o<1e-5||(Ib.multiplyScalar(o*i.prende/a),qb.add(Rb.crossVectors(Lb,Ib)))}if(n<=0||qb.lengthSq()<1e-12)return!1;qb.multiplyScalar(1.7/(t*Math.max(1,n)));let r=qb.length();return this.rPeito.premultiply(Pb.setFromAxisAngle(qb.multiplyScalar(1/r),Math.min(r,.35))),this.troncoCedeu+=r,!0}dobrarPerna(e,t,n){let r=e.pe[t.lado],i=this.perna[t.lado];if(i.resolver(n,this.poloFinal.copy(r.polo)),this.pernaDesviou[t.lado]=0,r.desvia<=0||!e.chassi)return;let a=r.ladoDaMoto>=0?`E`:`D`,o=e.chassi.direcao(Bb.set(r.ladoDaMoto,0,0),Vb);for(let s=0;s<4;s++){let s=0;for(let n of Vy[t.lado]){let o=n.osso===`coxa`?t.coxa:t.canela;Ib.set(n.x,n.y,n.z).applyQuaternion(o.mq).add(o.mp),e.chassi.paraRepouso(Ib,Ib);let c=$y(a,n.raio,Ib.y,Ib.z);if(c<=0)continue;let l=tx(c-n.encosta-Ib.x*r.ladoDaMoto,.0015);if(l<=0)continue;let u=n.osso===`coxa`?n.y/i.l1:1-n.y/i.l2;s+=(l/Y(u,.4,1))**14}let c=s**(1/14)*r.desvia;if(c<1e-5)break;let l=Lb.copy(n).sub(t.coxa.mp).normalize(),u=Rb.copy(t.canela.mp).sub(t.coxa.mp);u.addScaledVector(l,-u.dot(l));let d=u.length(),f=Hb.copy(o).addScaledVector(l,-o.dot(l)),p=f.length();if(d<.001||p<.15)break;let m=Q(Z(p,.15,.4));u.multiplyScalar(1/d),f.multiplyScalar(1/p);let h=Math.acos(Y(u.dot(f),-1,1)),g=Math.acos(Y(Math.cos(h)+c*m/(d*p),-1,.98)),_=Db*Q(Z(d,.07,.17)),v=ex(this.pernaDesviou[t.lado]+h-g,_)-this.pernaDesviou[t.lado];if(v<=1e-5)break;let y=Ub.crossVectors(u,f);if(y.lengthSq()<1e-8)break;this.poloFinal.applyAxisAngle(y.normalize(),v),this.pernaDesviou[t.lado]+=v,i.resolver(n,this.poloFinal)}}resolverPerna(e,t){let n=e.pe[t.lado],r=this.tornozeloAoAlcance(n,t,Wb);if(this.dobrarPerna(e,t,r),n.solto>0){Gb.copy(n.rot);for(let i=0;i<3;i++)Pb.copy(t.canela.mq).multiply(t.pe.q0).multiply(Fb.setFromAxisAngle(jb,Kb)).multiply(Fb.copy(t.pe.rotLig).invert()),n.rot.slerpQuaternions(Gb,Pb,n.solto),this.tornozeloAoAlcance(n,t,r),this.dobrarPerna(e,t,r)}t.pe.definirRotacao(Pb.copy(n.rot).multiply(t.pe.rotLig));for(let i=0;i<2;i++){Pb.copy(t.pe.q0inv).multiply(t.pe.q);let i=sg(-vb.tornozelo-n.tornozeloExtra-Yb.setFromQuaternion(Pb,`YXZ`).x,.006+.035*(1-n.prende));if(i<.001)break;n.rot.multiply(Fb.setFromAxisAngle(jb,i*1.15)),n.bico-=i*.5,this.tornozeloAoAlcance(n,t,r),this.dobrarPerna(e,t,r),t.pe.definirRotacao(Pb.copy(n.rot).multiply(t.pe.rotLig))}for(let i=0;i<2&&n.adapta>0;i++){Yb.setFromQuaternion(Pb.copy(t.pe.q0inv).multiply(t.pe.q),`YXZ`);let i=Math.sign(Yb.y)*n.adapta*sg(Math.abs(Yb.y)-vb.tornozeloGira,.02),a=Math.sign(Yb.z)*n.adapta*sg(Math.abs(Yb.z)-vb.tornozeloTomba,.02);if(Math.abs(i)+Math.abs(a)<.002)break;Pb.setFromEuler(Yb.set(Yb.x,Yb.y-i,Yb.z-a,`YXZ`)),n.rot.copy(t.canela.mq).multiply(Fb.copy(t.pe.q0).multiply(Pb)).multiply(Pb.copy(t.pe.rotLig).invert()),this.tornozeloAoAlcance(n,t,r),this.dobrarPerna(e,t,r),t.pe.definirRotacao(Pb.copy(n.rot).multiply(t.pe.rotLig))}let i=Y(n.bico,-60*J,15*J);t.ponta.q.copy(t.ponta.q0).multiply(Pb.setFromAxisAngle(jb,i)),t.ponta.atualizar()}resolverBraco(e,t,n){let r=e.mao[t.lado],i=zb.copy(r.pos);if(r.prende<1){Lb.copy(r.pos).sub(t.braco.mp);let e=Lb.length();i.addScaledVector(Lb,-(1-r.prende)*sg(e-this.alcanceSolto,.014)/Math.max(e,1e-6))}this.braco[t.lado].resolver(i,r.polo),t.mao.definirRotacao(r.rot);let a=sg(Math.abs(this.torcaoDaMao(t))-vb.torcaoLivre,.06)*r.pega;if(a>.001){let e=Math.min(vb.cotoveloGira,a*Eb);Ib.copy(i).sub(t.braco.mp).normalize(),Lb.copy(r.polo).applyQuaternion(Pb.setFromAxisAngle(Ib,t.s*e)),this.braco[t.lado].resolver(i,Lb),t.mao.definirRotacao(r.rot)}if(n){this.maoSimples(t,r);return}for(let e of jy){let[n,i,a]=t.dedos[e],o=Cb[e],s=Sb[e],c=Ey.fechada[e];for(let l=0;l<3;l++){let u=r.manete>0&&(e===`indicador`||e===`medio`)?ab(t.lado,e,l,c[l],r.manete,r.aperta):c[l],d=X(X(o[l],u,r.pega),s[l],r.abre),f=l===0?n:l===1?i:a;rx(f.q,f.q0,d*J)}}this.polegar(t,r)}torcaoDaMao(e){return Pb.copy(e.mao.q0inv).multiply(e.mao.q),2*Math.atan2(Pb.w<0?-Pb.y:Pb.y,Math.abs(Pb.w))}polegar(e,t){let n=Cb.polegar,r=Ey.fechada.polegar,i=Sb.polegar,a=e=>X(X(n[e],r[e],t.pega),i[e],t.abre)*J,[o,s,c]=e.polegar;o.q.copy(o.q0).multiply(Pb.setFromEuler(Yb.set(a(0),e.s*a(1),e.s*a(2),`YXZ`))),rx(s.q,s.q0,a(3)),rx(c.q,c.q0,a(4))}maoSimples(e,t){for(let n of jy){let r=Cb[n],i=Ey.fechada[n];for(let a=0;a<3;a++)rx(e.dedos[n][a].q,e.dedos[n][a].q0,X(r[a],i[a],t.pega)*J)}this.polegar(e,t)}resolverCabeca(e){let t=this.e;Pb.copy(this.rPeito).invert().multiply(e.rCabeca),Yb.setFromQuaternion(Pb,`YXZ`);let n=nx(Yb.y,vb.cabecaGiro),r=nx(Yb.x,vb.cabecaFrente),i=nx(Yb.z,vb.cabecaLado);Pb.setFromEuler(Yb.set(r,n,i,`YXZ`)),Fb.slerpQuaternions(Ab,Pb,.42),t.pescoco.atualizarPosicao(),t.pescoco.girarDaLigacao(Qb.copy(this.rPeito).multiply(Fb)),t.cabeca.atualizarPosicao(),t.cabeca.girarDaLigacao(Qb.copy(this.rPeito).multiply(Pb))}},Qb=new U;function $b(e){let t=e<1?Math.acos(Math.max(-1,e)):Math.acosh(e);return Math.sqrt(sg(e<1?t*t:-t*t,.0015)+kb*kb)-kb}function ex(e,t){return e<=0||t<=0?0:e/(1+(e/t)**6)**(1/6)}function tx(e,t){return e<=0?0:e<t?e*e/(2*t):e-t/2}function nx(e,t){let n=t*.8,r=Math.abs(e);if(r<=n)return e;let i=t-n;return Math.sign(e)*(n+i*Math.tanh((r-n)/i))}function rx(e,t,n){e.copy(t).multiply(ix.set(Math.sin(n/2),0,0,Math.cos(n/2)))}var ix=new U,ax=class{dimensao;tempos;valores;constructor(e){this.dimensao=e[0].length-1,this.tempos=Float64Array.from(e,e=>e[0]),this.valores=new Float64Array(e.length*this.dimensao),e.forEach((e,t)=>{for(let n=0;n<this.dimensao;n++)this.valores[t*this.dimensao+n]=e[n+1]})}get pontos(){return this.tempos.length}definir(e,t,n,r){let i=(e<0?this.tempos.length+e:e)*this.dimensao;this.valores[i]=t,this.dimensao>1&&(this.valores[i+1]=n),this.dimensao>2&&(this.valores[i+2]=r)}inclinacao(e,t){let n=this.tempos.length;if(e<=0||e>=n-1)return 0;let r=this.dimensao,i=this.tempos,a=this.valores,o=i[e]-i[e-1],s=i[e+1]-i[e],c=(a[e*r+t]-a[(e-1)*r+t])/o,l=(a[(e+1)*r+t]-a[e*r+t])/s;if(c*l<=0)return 0;let u=2*s+o,d=s+2*o;return(u+d)/(u/c+d/l)}ler(e,t){let n=this.tempos,r=n.length,i=this.dimensao,a=this.valores;if(e<=n[0])return a[t];if(e>=n[r-1])return a[(r-1)*i+t];let o=0;for(;o<r-2&&e>=n[o+1];)o++;let s=n[o+1]-n[o],c=(e-n[o])/s,l=c*c,u=l*c;return(2*u-3*l+1)*a[o*i+t]+(u-2*l+c)*s*this.inclinacao(o,t)+(3*l-2*u)*a[(o+1)*i+t]+(u-l)*s*this.inclinacao(o+1,t)}},ox={E:{x:.72,z:-.4,giro:12*J},D:{x:.44,z:-.5,giro:-12*J},rumo:-7*J,altura:.938},sx=85*J,cx=new W(1,0,0),lx=new W,ux=new W,dx=new W,fx=new U,px=new U,mx=new Pe,hx=new C,gx=e=>new ax(e.map(([e,t,n,r])=>[e,t*J,n*J,r*J])),_x={bacia:new ax([[0,0,0,0],[.14,.298,1.038,-.304],[.28,.348,1.049,-.268],[.4,.388,1.04,-.267],[.49,.41,1.012,-.283],[.55,.423,.991,-.293],[.64,.431,.963,-.322],[.76,.43,.926,-.4],[.88,.51,.932,-.47],[1,0,0,0]]),giroBacia:gx([[0,0,0,0],[.14,14.6,-26.4,12.4],[.28,11.1,-35.3,28.4],[.4,3.3,-33.3,49.1],[.49,9,-19.1,46.1],[.555,7.8,-12.1,34.7],[.64,3.2,-3.8,19.9],[.78,2,0,9],[1,0,0,0]]),giroPeito:gx([[0,0,0,0],[.14,-7.9,-1.6,11.6],[.3,2.5,-1.8,16.5],[.46,13.5,1,16.2],[.62,10.6,-.8,19],[.78,2,0,13],[1,0,0,0]]),peD:new ax([[vg.soltaPeDireito,0,0,0],[.2,-.258,.653,-.439],[.285,-.24,1.098,-.89],[.375,.187,1.241,-1.094],[.455,.664,1.165,-1.027],[.515,.942,.868,-.741],[.57,.739,.376,-.759],[vg.pousaPeDireito,0,0,0]]),poloD:new ax([[vg.soltaPeDireito,0,0,0],[.2,-.595,.014,.714],[.285,-.408,-.131,.618],[.385,-1.021,-.111,-.038],[.455,-.55,-.756,.122],[.505,-.598,-1.386,.293],[.56,.113,-1.217,1.055],[vg.pousaPeDireito,-.05,0,1]])},vx={bacia:new ax([[0,0,0,0],[.1,.51,.934,-.47],[.22,.46,.936,-.4],[.36,.424,.99,-.302],[.47,.401,1.018,-.256],[.53,.4,1.016,-.26],[.6,.372,.992,-.263],[.69,.301,.989,-.308],[yg.senta,.259,.991,-.33],[.9,0,0,0]]),giroBacia:gx([[0,0,0,0],[.16,6,1,4],[.34,16.6,-6.5,15.5],[.44,15.8,-13.7,36.9],[.5,11.7,-27,41.6],[.58,9,-41.7,36.7],[.66,9.3,-33.8,22.9],[yg.senta,16.2,-10.2,.6],[.92,0,0,0]]),giroPeito:gx([[0,0,0,0],[.16,10,1,12],[.33,-1.5,2.3,16],[.5,20.5,.2,13.1],[.64,20,-.2,18.9],[.78,17,-7.7,12.4],[.97,0,0,0]]),peD:new ax([[yg.soltaPeDireito,0,0,0],[.395,.77,.376,-.785],[.455,.934,.825,-.68],[.515,.629,1.256,-.903],[.59,.311,1.17,-1.076],[.65,-.253,1.039,-.916],[.74,-.388,.571,-.52],[yg.pousaPeDireito,0,0,0]]),poloD:new ax([[yg.soltaPeDireito,-.05,0,1],[.405,.172,-1.117,-.029],[.462,-.354,-.157,.279],[.515,-.693,-1.584,.354],[.59,-.885,-.082,.057],[.645,-.839,-.226,.651],[.74,-.741,-.094,.998],[yg.pousaPeDireito,0,0,0]])};function yx(e,t,n){mx.setFromQuaternion(n,`YZX`),e.definir(t,-mx.y,mx.z,mx.x)}function bx(e,t,n){return Xb(e.ler(t,0),e.ler(t,1),e.ler(t,2),n)}function xx(e,t,n){return n.set(e.ler(t,0),e.ler(t,1),e.ler(t,2))}var Sx=class{e;corpo;emPe=new xb;planta=new W;bola=new W;pousoD=new xb().pe.D;constructor(e,t){this.e=e,this.corpo=t}aplicar(e,t,n){let r=e.coreografia;if(r!==`descer`&&r!==`montar`)return;let i=e.progressoCoreografia??0;this.posarEmPe(e,t,this.emPe),r===`descer`?i>=1?this.copiar(this.emPe,n):this.misturar(_x,i,n,!0):this.misturar(vx,i,n,!1)}copiar(e,t){t.bacia.copy(e.bacia),t.rBacia.copy(e.rBacia),t.rPeito.copy(e.rPeito),t.ombroSobe=e.ombroSobe,t.ombroAvanca=e.ombroAvanca;for(let n of ky)t.ombroParte[n]=1,t.mao[n].copiar(e.mao[n]),Cx(e.pe[n],t.pe[n])}misturar(e,t,n,r){let i=this.emPe,a=r?n:i,o=r?i:n,s=this.e.D,c=n.pe.D,l=r?vg.soltaPeDireito:yg.soltaPeDireito,u=r?vg.pousaPeDireito:yg.pousaPeDireito,d=r?vg.passoEsquerdo:yg.passoEsquerdo,f=ig(Z(t,d[0],d[1])),p=X(a.ombroSobe,o.ombroSobe,t),m=X(a.ombroAvanca,o.ombroAvanca,t);e.bacia.definir(0,a.bacia.x,a.bacia.y,a.bacia.z),e.bacia.definir(-1,o.bacia.x,o.bacia.y,o.bacia.z),yx(e.giroBacia,0,a.rBacia),yx(e.giroBacia,-1,o.rBacia),yx(e.giroPeito,0,a.rPeito),yx(e.giroPeito,-1,o.rPeito);let h=this.maosNaMoto;for(let e of ky)h[e].copiar(n.mao[e]);Cx(n.pe.E,this.peNaMoto.E),Cx(n.pe.D,this.peNaMoto.D),xx(e.bacia,t,n.bacia),bx(e.giroBacia,t,n.rBacia),bx(e.giroPeito,t,n.rPeito),n.ombroSobe=p,n.ombroAvanca=m+5*J*Q(Z(t,.1,.3))*(1-Q(Z(t,.6,.8))),this.plantar(n,s,this.bolaDe(i.pe.D,s,this.bola),wx(i.pe.D.rot),this.pousoD);let g=r?this.peNaMoto.D:this.pousoD,_=r?this.pousoD:this.peNaMoto.D;this.plantaDe(g,s,lx),e.peD.definir(0,lx.x,lx.y,lx.z),this.plantaDe(_,s,lx),e.peD.definir(-1,lx.x,lx.y,lx.z),e.poloD.definir(0,g.polo.x,g.polo.y,g.polo.z),e.poloD.definir(-1,_.polo.x,_.polo.y,_.polo.z);let v=g.bico,y=_.bico;if(t<=l)Cx(g,c),r&&(c.desvia*=1-Q(Z(t,0,l)));else if(t>=u)Cx(_,c),r||(c.desvia*=Q(Z(t,u,1)));else{xx(e.peD,t,this.planta),xx(e.poloD,t,c.polo),c.contato.copy(s.planta.pos),c.pos.copy(this.planta);let n=Z(t,l,u);c.rot.slerpQuaternions(g.rot,_.rot,ig(n)),c.solto=Q(Z(n,0,.14))*(1-Q(Z(n,.72,1))),c.bico=X(v,y,n),c.prende=1-Q(Z(n,0,.12))+Q(Z(n,.88,1)),c.desvia=r?_.desvia*Q(Z(n,.84,1)):g.desvia*(1-Q(Z(n,0,.16))),c.adapta=X(g.adapta,_.adapta,n),c.ladoDaMoto=n<.5?g.ladoDaMoto:_.ladoDaMoto}this.passoEsquerdo(n,r,f,t),this.levarMaos(n,r,t)}maosNaMoto={E:new xb().mao.E,D:new xb().mao.D};peNaMoto={E:new xb().pe.E,D:new xb().pe.D};plantaDe(e,t,n){return fx.copy(e.rot).multiply(t.pe.rotLig),n.copy(t.planta.pos).sub(e.contato).applyQuaternion(fx).add(e.pos)}passoEsquerdo(e,t,n,r){let i=this.e.E,a=this.peNaMoto.E,o=this.emPe.pe.E,s=e.pe.E,c=n<=0||n>=1;if(c&&(t?n<=0:n>=1)){this.plantar(e,i,this.bolaDe(a,i,this.bola),wx(a.rot),s),s.polo.lerp(a.polo,t?1-Q(Z(r,0,.16)):Q(Z(r,.82,1)));return}if(c){this.plantar(e,i,this.bolaDe(o,i,this.bola),wx(o.rot),s);return}let l=t?n:1-n;this.bolaDe(a,i,lx),this.bolaDe(o,i,ux);let u=4*l*(1-l);this.bola.lerpVectors(lx,ux,l),this.bola.y+=.07*u;let d=X(wx(a.rot),wx(o.rot),l);this.plantar(e,i,this.bola,d,s),s.rot.multiply(px.setFromAxisAngle(cx,(t?1:-1)*16*J*u*(1-2*n)+5*J*u)),s.prende=1-Q(Z(u,0,.35)),s.polo.lerp(lx.set(.18,0,1),u)}bolaDe(e,t,n){return fx.copy(e.rot).multiply(t.pe.rotLig),n.copy(t.bola).sub(e.contato).applyQuaternion(fx).add(e.pos)}plantar(e,t,n,r,i){i.rot.setFromEuler(mx.set(0,r,0,`YXZ`));let a=this.corpo.subirCalcanhar(e,t,n,i.rot);i.rot.multiply(px.setFromAxisAngle(cx,a)),i.contato.copy(t.bola),i.pos.copy(n),i.bico=-a,i.polo.set(Math.sin(r)-t.s*.05,0,Math.cos(r)),i.prende=1,i.solto=0,i.tornozeloExtra=0,i.adapta=0,i.desvia=1,i.ladoDaMoto=1}levarMaos(e,t,n){this.corpo.preverTronco(e);for(let r of ky){let i=this.e[r],a=this.maosNaMoto[r],o=e.mao[r],s;if(t){let e=r===`D`?vg.soltaMaoDireita:vg.soltaMaoEsquerda;s=Z(n,e,e+.2)}else{let e=r===`D`?yg.pegaManoplaDireita:yg.pegaManoplaEsquerda;s=1-Z(n,e-.18,e)}if(s<=0){o.copiar(a),this.girarNaManopla(i,o,t?Q(Z(n,.04,.26)):1-Q(Z(n,.78,1)));let e=t?Q(Z(n,0,.16)):1-Q(Z(n,.82,1));o.polo.lerp(ux.set(i.s*.85,-.5,-.45),e);continue}if(this.maoSolta(e,i,o),s>=1)continue;this.girarNaManopla(i,a,t?Q(Z(n,.04,.26)):1-Q(Z(n,.78,1)));let c=ig(Z(s,.2,1)),l=4*c*(1-c);lx.copy(o.pos),fx.copy(o.rot),o.pos.lerpVectors(a.pos,lx,c),o.pos.y+=.06*l,o.pos.z-=.05*l,o.rot.slerpQuaternions(a.rot,fx,c),o.polo.lerp(ux.set(i.s*.85,-.5,-.45),1-c),o.pega=1-Q(Z(s,0,.42)),o.abre=Q(Z(s,0,.34))*(1-Q(Z(s,.45,.95))),o.prende=1-Q(Z(s,0,.1)),o.manete=0,o.aperta=0}}girarNaManopla(e,t,n){if(n<=0)return;fx.copy(t.rot).multiply(e.pegada.rot);let r=lx.set(1,0,0).applyQuaternion(fx),i=ux.copy(e.pegada.pos).applyQuaternion(t.rot).add(t.pos),a=dx.copy(i).sub(e.braco.mp),o=this.planta.set(0,1,0).applyQuaternion(t.rot);if(a.addScaledVector(r,-a.dot(r)),o.addScaledVector(r,-o.dot(r)),a.lengthSq()<1e-4||o.lengthSq()<1e-4)return;let s=Math.atan2(this.bola.crossVectors(o,a).dot(r),o.dot(a)),c=n*Math.max(-sx,Math.min(sx,s-12*J*Math.sign(s)));t.rot.premultiply(fx.setFromAxisAngle(r,c)),t.pos.copy(e.pegada.pos).applyQuaternion(t.rot).negate().add(i)}maoSolta(e,t,n){let r=t.s;mx.setFromQuaternion(e.rPeito,`YZX`);let i=px.setFromEuler(mx.set(0,mx.y*.8,mx.z*.3,`YZX`));n.pos.set(r*.088,-.499,.062).applyQuaternion(i).add(t.braco.mp);let a=lx.set(r*.03,-1,.07).normalize(),o=ux.set(-r*.9,0,-.42);o.addScaledVector(a,-o.dot(a)).normalize(),n.rot.setFromRotationMatrix(hx.makeBasis(dx.crossVectors(a,o),a,o)).premultiply(i),n.polo.set(r*.45,0,-1).applyQuaternion(i),n.pega=0,n.abre=0,n.manete=0,n.aperta=0,n.prende=0}posarEmPe(e,t,n){let r=t.pesoLateral,i=t.respiracao,a=(ox.E.x+ox.D.x)/2,o=(ox.E.z+ox.D.z)/2;n.bacia.set(a-.042*r,ox.altura-.005*r*r,o-.052-.012*r),Xb((ox.rumo+.25*t.troncoGuinadaRad)*.8,-2.6*J*r,1.5*J,n.rBacia),Xb(ox.rumo+t.troncoGuinadaRad,1.7*J*r+t.troncoRolagemRad,(3-.7*i)*J,n.rPeito),n.ombroSobe=(-1.6+1*i)*J,n.ombroAvanca=(1-.5*i)*J;for(let t of ky){let r=this.e[t],i=ox[t],a=e.alturaPisoEm?e.alturaPisoEm(i.z):0;this.plantar(n,r,dx.set(i.x,a,i.z),i.giro,n.pe[t])}this.corpo.preverTronco(n);for(let e of ky)this.maoSolta(n,this.e[e],n.mao[e])}};function Cx(e,t){t.pos.copy(e.pos),t.contato.copy(e.contato),t.rot.copy(e.rot),t.polo.copy(e.polo),t.bico=e.bico,t.prende=e.prende,t.solto=e.solto,t.tornozeloExtra=e.tornozeloExtra,t.adapta=e.adapta,t.desvia=e.desvia,t.ladoDaMoto=e.ladoDaMoto}function wx(e){return mx.setFromQuaternion(e,`YXZ`).y}var Tx=new W,Ex=new W,Dx=new W,Ox=new C,kx=new U;function Ax(e,t,n,r){return Tx.subVectors(t,e).normalize(),Ex.subVectors(n,e),Dx.crossVectors(Tx,Ex).normalize(),Ex.crossVectors(Dx,Tx),r.setFromRotationMatrix(Ox.makeBasis(Tx,Ex,Dx))}var jx=e=>new W(e[0],e[1],e[2]),Mx=class{rot=new U;origem0;rot0inv=new U;origem=new W;constructor(e,t,n){this.origem0=e.clone(),this.origem.copy(e),Ax(e,t,n,this.rot0inv).invert()}atualizar(e,t,n){this.origem.copy(e),Ax(e,t,n,this.rot).multiply(this.rot0inv)}ponto(e,t,n,r){return r.set(e,t,n).sub(this.origem0).applyQuaternion(this.rot).add(this.origem)}direcao(e,t){return t.copy(e).applyQuaternion(this.rot)}paraRepouso(e,t){return t.copy(e).sub(this.origem).applyQuaternion(kx.copy(this.rot).invert()).add(this.origem0)}},Nx=Ty.encaixes,Px={mao:.006,pe:.015,peAcima:.0015},Fx=class{chassi;direcao;assento=new W;manopla={E:new W,D:new W};pedaleira={E:new W,D:new W};pega={E:new W,D:new W};apoioPe={E:new W,D:new W};descansoPe=new W;pedalCambio=new W;pedalFreio=new W;elos=[];leituras=[];manete=new W;temDescanso;cambioNoNo;freioNoNo;constructor(e){let t=e.raiz,n=new Map;t.traverse(e=>{e.name&&!n.has(e.name)&&n.set(e.name,e)});let r=e.encaixes,i=new Map,a=e=>{let n=i.get(e);if(n!==void 0)return n;let r=e.parent&&e!==t&&e.parent!==t?a(e.parent):-1;return this.elos.push({no:e,pai:r,matriz:new C}),i.set(e,this.elos.length-1),this.elos.length-1},o=(e,t,r)=>{let i=n.get(e)??t,o=Nx[e];return o&&r.copy(jx(o.pos)),i?(this.leituras.push({elo:a(i),saida:r}),!0):!1};o(`enc_assento`,r?.assento,this.assento),o(`enc_manopla_E`,r?.guidaoEsquerdo,this.manopla.E),o(`enc_manopla_D`,r?.guidaoDireito,this.manopla.D),o(`enc_pedaleira_E`,r?.pedaleiraEsquerda,this.pedaleira.E),o(`enc_pedaleira_D`,r?.pedaleiraDireita,this.pedaleira.D);let s=o(`enc_manete_embreagem`,void 0,this.manete);this.temDescanso=o(`enc_descanso_pe`,void 0,this.descansoPe);let c=(e,r)=>{for(let i=n.get(e)?.parent;i&&i!==t;i=i.parent)if(i.name===r)return!0;return!1};this.cambioNoNo=c(`enc_pedal_cambio`,`pedalCambio`)&&o(`enc_pedal_cambio`,void 0,this.pedalCambio),this.freioNoNo=c(`enc_pedal_freio`,`pedalFreio`)&&o(`enc_pedal_freio`,void 0,this.pedalFreio),this.chassi=new Mx(jx(Nx.enc_assento.pos),jx(Nx.enc_pedaleira_E.pos),jx(Nx.enc_pedaleira_D.pos)),this.temManete=s,this.direcao=new Mx(jx(Nx.enc_manopla_E.pos),jx(Nx.enc_manopla_D.pos),jx(s?Nx.enc_manete_embreagem.pos:Nx.enc_assento.pos)),this.atualizar(0)}temManete;atualizar(e,t=0,n=0){for(let e of this.elos)e.no.matrixAutoUpdate&&e.no.updateMatrix(),e.pai>=0?e.matriz.multiplyMatrices(this.elos[e.pai].matriz,e.no.matrix):e.matriz.copy(e.no.matrix);for(let e of this.leituras)e.saida.setFromMatrixPosition(this.elos[e.elo].matriz);this.chassi.atualizar(this.assento,this.pedaleira.E,this.pedaleira.D),this.direcao.atualizar(this.manopla.E,this.manopla.D,this.temManete?this.manete:this.assento),this.cambioNoNo||this.girarPedal(Nx.enc_pedal_cambio.pos,Ty.cambio,-t,this.pedalCambio),this.freioNoNo||this.girarPedal(Nx.enc_pedal_freio.pos,Ty.freio,n,this.pedalFreio);for(let e of ky){let t=e===`E`?1:-1,n=Nx[e===`E`?`enc_manopla_E`:`enc_manopla_D`].dir;this.direcao.direcao(n?Tx.set(n[0],n[1],n[2]):Tx.set(t,0,0),this.pega[e]).multiplyScalar(Px.mao).add(this.manopla[e]),this.chassi.direcao(Tx.set(t*Px.pe,Px.peAcima,0),this.apoioPe[e]).add(this.pedaleira[e])}if(!this.temDescanso){let t=Nx.enc_descanso_pe.pos,n=Nx.enc_descanso_pe.posAberto??t;this.chassi.ponto(t[0]+(n[0]-t[0])*e,t[1]+(n[1]-t[1])*e,t[2]+(n[2]-t[2])*e,this.descansoPe)}}girarPedal(e,t,n,r){let i=t.cursoGraus*Math.PI*n/180,a=Math.cos(i),o=Math.sin(i),s=e[1]-t.pivo[1],c=e[2]-t.pivo[2];this.chassi.ponto(e[0],t.pivo[1]+s*a-c*o,t.pivo[2]+s*o+c*a,r)}};function Ix(e){let t=Ty.perfilBanco;if(e<=t[0][1])return t[0][0];for(let n=1;n<t.length;n++)if(e<=t[n][1]){let r=(e-t[n-1][1])/(t[n][1]-t[n-1][1]);return t[n-1][0]+(t[n][0]-t[n-1][0])*r}return t[t.length-1][0]}var Lx=.36,Rx=.16,zx=.45,Bx=.045,Vx=.46;function Hx(e,t){return Object.assign(t.raiz,e.raiz),Object.assign(t.peEsquerdo,e.peEsquerdo),Object.assign(t.peDireito,e.peDireito),t}var Ux={dx:0,dz:0,giro:0,dt:0};function Wx(e,t,n,r){e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements,a=Math.hypot(i[0],i[1],i[2]),o=Math.atan2(i[8],i[10]),s=n.raiz;if(r.dx=0,r.dz=0,r.giro=0,r.dt=s.valida?Y(t.tempo-s.tempo,0,.25):0,s.valida&&a>1e-9){let e=(i[12]-s.x)/a,n=(i[14]-s.z)/a,c=Math.hypot(e,n),l=.3+3*Math.max(1,t.velocidadeMs)*Math.max(r.dt,1/60),u=o-s.giro;if(u>Math.PI?u-=2*Math.PI:u<-Math.PI&&(u+=2*Math.PI),c>1e-7&&c<l&&Math.abs(u)<.35){let t=Math.cos(o),i=Math.sin(o);r.dx=-(t*e-i*n),r.dz=-(i*e+t*n),r.giro=u}}return s.valida=!0,s.x=i[12],s.y=i[13],s.z=i[14],s.giro=o,s.escala=a,s.tempo=t.tempo,r}function Gx(e,t,n){if(t.dx===0&&t.dz===0&&t.giro===0)return;let r=Math.cos(-t.giro),i=Math.sin(-t.giro),a=n?e.deX:e.x,o=n?e.deZ:e.z,s=r*a+i*o+t.dx,c=-i*a+r*o+t.dz;n?(e.deX=s,e.deZ=c,e.deGiro-=t.giro):(e.x=s,e.z=c,e.giro-=t.giro)}function Kx(e,t,n,r,i,a,o,s,c){if(!e.preso||t<=0){e.x=n,e.z=r+a,e.giro=i,e.passo=0,e.preso=t>zx;return}if(s){let o=1-Q(Z(t,.9,1));Ux.dx=c.dx*(1-o),Ux.dz=c.dz*(1-o),Ux.giro=c.giro*(1-o),Gx(e,Ux,!1);let s=o*cg(c.dt,Rx);e.x+=(n-e.x)*s,e.z+=(r+a-e.z)*s,e.giro+=(i-e.giro)*s,e.passo=0;return}Gx(e,c,!1),e.passo>0?(Gx(e,c,!0),e.passo+=c.dt/Lx,e.passo>=1&&(e.passo=0)):o&&t>=1&&Math.hypot(e.x-n,e.z-r)>wg.passoM&&(e.deX=e.x,e.deZ=e.z,e.deGiro=e.giro,e.x=n,e.z=r,e.giro=i,e.passo=1e-6);let l=e.x-n,u=e.z-r,d=Math.hypot(l,u);d>Vx&&(e.x=n+l*Vx/d,e.z=r+u*Vx/d)}function qx(e,t){if(e.passo>0){let n=ig(e.passo);t.x=X(e.deX,e.x,n),t.z=X(e.deZ,e.z,n),t.giro=X(e.deGiro,e.giro,n);let r=4*e.passo*(1-e.passo);t.sobe=Bx*r*r}else t.x=e.x,t.z=e.z,t.giro=e.giro,t.sobe=0;return t}var Jx={espuma:.004,baciaArfagem:-2*J,peitoArfagem:9.5*J,ombroSobe:1*J,ombroAvanca:10*J,cotoveloNaCoxa:42*J,quadrilCai:2*J,quadrilEscorrega:.018,quadrilAlivia:.01,poloCotovelo:[.75,-.75,-.35],poloJoelho:[.38,.1,1],joelhoAperta:.15,peBico:{E:-4*J,D:-4*J},peFora:{E:9*J,D:9*J},chao:{E:{x:.36,z:-.21,fora:13*J},D:{x:.33,z:-.23,fora:12*J}},sobreAPedaleira:.065,sobreAoPousar:.08,chaoComDescanso:{x:.365,z:-.21},punhoFechado:15*J,punhoNoManete:2*J,punhoPassa:15*J,punhoAcompanha:40*J},Yx=new W(1,0,0),Xx=new W,Zx=new W,Qx=new W,$x=new W,eS=new W,tS=new U,nS=new U,rS=new Pe,iS=new C,aS={dx:0,dz:0,giro:0,dt:0},oS={x:0,z:0,giro:0,sobe:0},sS={alto:[-.0303,.2235,-.0677],sola:[-.0375,.2436,-.0135],freio:[-.0409,.231,-.0047]},cS={alto:.008,sola:6e-4,freio:.0016},lS=.06,uS=.021,dS={subir:{fora:2*J,dentro:.007,avanca:-.004,bico:0,passa:.006,vira:[.3,.72]},reduzir:{fora:3*J,dentro:.005,avanca:.024,bico:3*J,passa:.002,vira:[.42,.85]}},fS=3.5*J,pS=.003,mS=5*J;function hS(e,t,n){return Q(Z(e,0,t))*(1-Q(Z(e,t,n)))}var gS=class{planta=new W;rot=new U;contato=new W;polo=new W;bico=0;tornozeloExtra=0};function _S(e,t,n,r){return r.setFromEuler(rS.set(-t,e,n,`YXZ`))}var vS=20*J,yS=60*J;function bS(e,t){let n=t.de===`chao`;if(n===(t.para===`chao`))return e;let r=e=>(Math.cos(vS)-Math.cos(vS+yS*e))/(Math.cos(vS)-Math.cos(vS+yS));return n?r(e):1-r(1-e)}var xS=class{e;corpo;pegada0;eixo0;escorrega=0;alivia=0;de=new gS;para=new gS;bola=new W;maoLivre={pos:new W,rot:new U};constructor(e,t){this.e=e,this.corpo=t;let n={},r={},i=Ey.subirGraus*J;for(let e of ky){let t=e===`E`?1:-1,a=Ty.encaixes[`enc_manopla_${e}`].dir??[t,0,0],o=new W(a[0],a[1],a[2]).normalize(),s=new W(0,0,1).addScaledVector(o,-o.z).normalize(),c=new W().crossVectors(s,o).multiplyScalar(t).normalize(),l=s.clone().multiplyScalar(Math.cos(i)).addScaledVector(c,Math.sin(i)),u=c.clone().multiplyScalar(-Math.cos(i)).addScaledVector(s,Math.sin(i)),d=new W().crossVectors(l,u);n[e]=new U().setFromRotationMatrix(new C().makeBasis(d,l,u)),r[e]=d}this.pegada0=n,this.eixo0=r}calcular(e,t,n,r,i,a){let o=r.chassi.rot;rS.setFromQuaternion(o,`YZX`);let s=rS.z,c=rS.x,l=-rS.y,u=t.respiracao,d=e.peDireitoNoChao-e.peEsquerdoNoChao,f=Jx.quadrilCai*d;this.escorrega=Jx.quadrilEscorrega*d*(1-.7*Q(Math.abs(t.preparaCambio))),this.alivia=Jx.quadrilAlivia*Math.abs(d),Xb(l+.18*t.troncoGuinadaRad,X(s,t.troncoRolagemRad,.3)+f,Jx.baciaArfagem+.6*c+.3*t.troncoArfagemRad,a.rBacia),this.sentar(t,t.baciaFrenteM,r,a),Xb(l+t.troncoGuinadaRad,t.troncoRolagemRad,Jx.peitoArfagem+.25*c+t.troncoArfagemRad-.55*J*u,a.rPeito),Xb(l+.92*t.olharGuinadaRad,t.cabecaRolagemRad,.8*t.olharArfagemRad-3*J+t.cabecaBalancoRad+.12*t.troncoArfagemRad,a.rCabeca),a.ombroSobe=Jx.ombroSobe+.8*J*u-2.6*J*t.relaxamento,a.ombroAvanca=Jx.ombroAvanca*(1-.15*t.relaxamento)-.4*J*u,a.ombroParte.E=1-.8*Q(t.maoNaCoxa),a.ombroParte.D=1;let p=e.pes;for(let o of ky){let s=p?o===`E`?p.esquerdo:p.direito:null;s&&this.pe(e,t,n,r,i,o,s,a)}for(let n of ky)this.maoNaManopla(e,t,r,n,a.mao[n]);if(t.baciaFrenteM<0&&e.coreografia===`nenhuma`){this.sentar(t,0,r,a);let e=Math.max(0,this.corpo.folgaParaTras(a));this.sentar(t,Math.max(t.baciaFrenteM,-e),r,a)}t.maoNaCoxa>0&&this.levarMaoACoxa(t.maoNaCoxa,a)}sentar(e,t,n,r){let i=Ty.encaixes.enc_assento.pos[2],a=Ix(i+t)-Ix(i);n.chassi.direcao(Zx.set(-e.baciaLateralM-this.escorrega,a+e.baciaVerticalM-Jx.espuma+this.alivia,t),r.bacia).add(n.assento),tS.copy(r.rBacia).multiply(this.e.quadril.rotLig),r.bacia.sub(Xx.copy(this.e.assento.pos).applyQuaternion(tS))}maoNaManopla(e,t,n,r,i){let a=this.e[r];tS.copy(this.pegada0[r]);let o=Z(r===`E`?t.dedosEmbreagem:t.dedosFreio,0,1),s=X(r===`E`?0:Jx.punhoFechado,Jx.punhoNoManete,Q(Z(o,0,.36)))-Jx.punhoPassa*Q(Z(o,0,.36))*(1-Q(Z(o,.6,1)))-(r===`E`?0:og(e.comandos.acelerador*Wg,Jx.punhoAcompanha));tS.premultiply(nS.setFromAxisAngle(this.eixo0[r],s)),i.rot.copy(n.direcao.rot).multiply(tS).multiply(nS.copy(a.pegada.rot).invert()),i.pos.copy(a.pegada.pos).applyQuaternion(i.rot).negate().add(n.pega[r]);let c=Jx.poloCotovelo;i.polo.set(a.s*c[0],c[1]-.12*t.relaxamento,c[2]).applyQuaternion(n.chassi.rot),i.pega=1,i.abre=0,i.prende=1,r===`E`?(i.manete=t.dedosEmbreagem,i.aperta=e.comandos.embreagem):(i.manete=t.dedosFreio,i.aperta=e.comandos.freioDianteiro)}levarMaoACoxa(e,t){let n=this.e.E,r=t.mao.E;this.corpo.preverPerna(t,`E`),Xx.copy(n.coxa.mp),Zx.copy(n.canela.mp),Qx.subVectors(Zx,Xx).normalize(),$x.set(.18,1,.1).addScaledVector(Qx,-(.18*Qx.x+Qx.y+.1*Qx.z)).normalize();let i=Zx.copy(Qx).addScaledVector(Yx,-.28).addScaledVector($x,-.1).normalize(),a=Qx.copy($x).negate().addScaledVector(i,i.dot($x)).normalize();this.maoLivre.rot.setFromRotationMatrix(iS.makeBasis(eS.crossVectors(i,a),i,a));let o=this.corpo.braco.E.distanciaReal(Jx.cotoveloNaCoxa),s=.6;for(let e=0;e<5;e++)this.maoLivre.pos.copy(n.canela.mp).sub(n.coxa.mp).multiplyScalar(s).add(n.coxa.mp).addScaledVector($x,.093).sub(Xx.copy(n.palma.pos).applyQuaternion(this.maoLivre.rot)),s=Y(s-sg(this.maoLivre.pos.distanceTo(n.braco.mp)-o,.01)*2.2,.16,.6);let c=ig(Z(e,.08,.96)),l=4*c*(1-c);r.pos.lerp(this.maoLivre.pos,c),r.pos.y+=.055*l,r.pos.x+=.03*l,r.pos.z-=.015*l,r.rot.slerp(this.maoLivre.rot,c),r.pega=1-Q(Z(e,.02,.3)),r.abre=Q(Z(e,0,.16))*(1-Q(Z(e,.3,.7)))+.25*Q(Z(e,.75,1)),r.manete*=r.pega,r.prende=1-Q(Z(e,0,.2)),r.polo.lerp(Xx.set(.95,-.35,-.55),c)}pe(e,t,n,r,i,a,o,s){let c=s.pe[a];c.solto=0,c.tornozeloExtra=0,c.desvia=1,c.ladoDaMoto=this.e[a].s;let l=this.e[a],u=a===`E`?n.peEsquerdo:n.peDireito,d=o.de===o.para?0:o.u,f=bS(ig(d),o);c.desvia=1-(d<1&&o.de===`descanso`?1-f:0)-(d>0&&o.para===`descanso`?f:0);let p=(d<1&&o.de===`chao`?1-f:0)+(d>0&&o.para===`chao`?f:0);if(c.adapta=(1-p)*(a===`E`?1-Q(Z(Math.abs(t.preparaCambio),0,.25)):1),i||!u.preso&&p>0){let t=this.lugarNoChao(e,a,Xx),n=e.aceleracaoLongitudinal,r=e.velocidadeMs,s=r>.02&&n<-.2?Math.min(.3,r*r/(-2*n)):0;Kx(u,p,t.x,t.z,l.s*Jx.chao[a].fora,s,e.velocidadeMs<.12&&e.fase!==`saindo`&&e.coreografia===`nenhuma`,o.de===`chao`&&o.para!==`chao`&&d>0,i??aS)}if(this.apoio(e,t,n,r,l,d>=1?o.para:o.de,this.de,s),d<=0||d>=1){let e=this.de;c.rot.copy(e.rot),c.contato.copy(e.contato),c.polo.copy(e.polo),c.bico=e.bico,c.tornozeloExtra=e.tornozeloExtra,this.fixarContato(l,c,e.planta),c.prende=1;return}this.apoio(e,t,n,r,l,o.para,this.para,s);let m=this.de,h=this.para,g=4*f*(1-f),_=o.para===`chao`,v=o.de===`descanso`||o.para===`descanso`;c.rot.slerpQuaternions(m.rot,h.rot,f),c.rot.multiply(tS.setFromAxisAngle(Yx,(v?10:_?-9:7)*J*g)),c.contato.lerpVectors(m.contato,h.contato,f),Xx.lerpVectors(m.planta,h.planta,f),Xx.x+=l.s*(v?.05:.062)*g,Xx.z+=(v?0:_?.045:-.03)*g,Xx.y+=(v?.05:.02)*g+.022*Q(Z(f,0,.14))*(1-Q(Z(f,.3,.8))),v||(Xx.y+=(_?Jx.sobreAPedaleira:Jx.sobreAoPousar)*ag(_?1-f:f,.4,.78,_?.8:.88,1)),c.polo.lerpVectors(m.polo,h.polo,f),c.polo.x+=l.s*(v?.18:.22)*g,c.bico=X(m.bico,h.bico,f),c.solto=.6*g,c.prende=1-Q(Z(g,0,.75)),o.de===`chao`&&f<.5?c.prende=1-Q(Z(d,0,.24)):_&&f>.5&&(c.prende=Q(Z(d,.82,1))),this.fixarContato(l,c,Xx)}fixarContato(e,t,n){tS.copy(t.rot).multiply(e.pe.rotLig),t.pos.copy(t.contato).sub(e.planta.pos).applyQuaternion(tS).add(n)}lugarNoChao(e,t,n){let r=Jx.chao[t];if(t===`E`){let t=Q(e.descanso);return n.set(X(r.x,Jx.chaoComDescanso.x,t),0,X(r.z,Jx.chaoComDescanso.z,t))}return n.set(-r.x,0,r.z)}apoio(e,t,n,r,i,a,o,s){return a===`chao`?this.noChao(e,n,i,o,s):a===`descanso`?this.noDescanso(e,r,i,o):this.naPedaleira(e,t,r,i,o)}noChao(e,t,n,r,i){qx(n.lado===`E`?t.peEsquerdo:t.peDireito,oS),_S(oS.giro,0,0,r.rot),r.tornozeloExtra=0,r.contato.copy(n.bola);let a=e.alturaPisoEm?e.alturaPisoEm(oS.z):0;this.bola.set(oS.x,a+oS.sobe,oS.z);let o=this.corpo.subirCalcanhar(i,n,this.bola,r.rot);return r.rot.multiply(tS.setFromAxisAngle(Yx,o)),r.bico=-o,tS.copy(r.rot).multiply(n.pe.rotLig),r.planta.copy(n.planta.pos).sub(n.bola).applyQuaternion(tS).add(this.bola),r.polo.set(n.s*.34,.02,1),r}naPedaleira(e,t,n,r,i){let a=Jx.peBico[r.lado],o=Jx.peFora[r.lado];if(i.contato.copy(r.planta.pos),i.planta.copy(n.apoioPe[r.lado]),i.tornozeloExtra=0,r.lado===`D`){let t=Q(Z(e.comandos.freioTraseiro,0,lS)),s=a;if(t>0){let e=this.alturaSobreOApoio(n,r,n.pedalFreio)+cS.freio,i=this.bicoPara(r,sS.freio,e-this.subidaDaPlanta(a-this.bicoPara(r,sS.freio,e)));s=X(a,Math.min(a,i),t)}i.planta.add(n.chassi.direcao(Zx.set(0,this.subidaDaPlanta(a-s),0),Xx)),i.rot.copy(n.chassi.rot).multiply(_S(r.s*o,s,0,tS))}else t.preparaCambio===0?i.rot.copy(n.chassi.rot).multiply(_S(r.s*o,a,0,tS)):this.levarAoCambio(t.preparaCambio,e.comandos.cambio,n,r,i);let s=r.lado===`E`?t.apertoJoelhoE:t.apertoJoelhoD,c=Jx.poloJoelho,l=r.lado===`E`?Q(Math.abs(t.preparaCambio)):0;return i.polo.set(r.s*(c[0]-Jx.joelhoAperta*s+.1*t.relaxamento*(1-l)),c[1],c[2]),i.polo.applyQuaternion(n.chassi.rot),i.bico=0,i}alturaSobreOApoio(e,t,n){return Zx.copy(n).sub(e.apoioPe[t.lado]).applyQuaternion(tS.copy(e.chassi.rot).invert()).y}bicoPara(e,t,n){return Xx.set(e.s*t[0],t[1],t[2]).sub(e.planta.pos).applyQuaternion(e.pe.rotLig),Math.asin(Y(n/Math.hypot(Xx.y,Xx.z),-1,1))-Math.atan2(Xx.y,Xx.z)}subidaDaPlanta(e){return e>0?uS*Math.sin(e):0}levarAoCambio(e,t,n,r,i){let a=Math.abs(e),o=e>0,s=o?dS.subir:dS.reduzir,c=o?sS.alto:sS.sola,l=Jx.peBico[r.lado],u=Q(Z(a,s.vira[0],s.vira[1])),d=this.alturaDoPonto(r,c,l),f=this.alturaSobreOApoio(n,r,n.pedalCambio)+(o?-1:1)*(Ty.cambio.raio+(o?cS.alto:cS.sola)),p=X(X(d,o?Math.min(d,f-s.passa):Math.max(d,f+s.passa),Q(Z(a,0,s.vira[0]+.12))),f,Q(Z(a,s.vira[1]-.12,1))),m;m=o?l-sg(l-this.bicoPara(r,c,p),.004):X(l,s.bico,Q(Z(a,0,.55)))-fS*Z(-t,0,1);let h=Math.max(p-this.alturaDoPonto(r,c,m),o?0:-1)+this.subidaDaPlanta(l-m);i.rot.copy(n.chassi.rot).multiply(_S(r.s*X(Jx.peFora[r.lado],s.fora,u),m,0,tS)),i.contato.lerp(Qx.set(r.s*c[0],c[1],c[2]),Q(Z(a,.15,.9))),i.tornozeloExtra=mS*Q(Z(a,0,.5)),Zx.set(r.s*(pS*hS(a,.4,.85)-s.dentro*u),h,s.avanca*Q(Z(a,s.vira[0]*.5,s.vira[1]))),i.planta.add(n.chassi.direcao(Zx,Xx))}alturaDoPonto(e,t,n){return Xx.set(e.s*t[0],t[1],t[2]).sub(e.planta.pos).applyQuaternion(e.pe.rotLig),Math.hypot(Xx.y,Xx.z)*Math.sin(n+Math.atan2(Xx.y,Xx.z))}noDescanso(e,t,n,r){let i=Q(Y(e.descanso,0,1)),a=e.toqueDescanso??0;r.tornozeloExtra=0;let o=Q(a),s=X(-30,-20,i)*J,c=X(8,16,i)*J;return _S(n.s*X(26,18,i)*J,X(s,c,o),0,r.rot),r.contato.copy(n.planta.pos).lerp(n.calcanhar.pos,o),tS.copy(r.rot).multiply(n.pe.rotLig),r.planta.copy(n.planta.pos).sub(r.contato).applyQuaternion(tS).add(t.descansoPe),r.planta.y+=.2*o*(1-o),r.polo.set(n.s*X(.75,.55,i),.05,1),r.bico=0,r}};function SS(){let e=h_({semente:1,entreEixosM:Ty.entreEixos,cursoDianteiroM:Ty.cursoDianteiro,cursoTraseiroM:Ty.cursoTraseiro,inclinacaoDescansoRad:Ty.descanso.inclinacaoRad});return e.passo({velocidadeMs:5,inclinacaoRad:0,estercoRad:0,dt:0,ligado:!0},`normal`),e.estado}var CS=1,wS=class{id=CS++;esqueleto;corpo;alvo=new xb;corretivos;poseMoto;coreografia;encaixes=null;moto=null;reserva=null;memoriaPropria=c_();copia=c_();memoria=null;semODono=NaN;chao={dx:0,dz:0,giro:0,dt:0};constructor(e,t=[],n=Oy){this.esqueleto=Fy(e),this.corpo=new Zb(this.esqueleto),this.poseMoto=new xS(this.esqueleto,this.corpo),this.coreografia=new Sx(this.esqueleto,this.corpo),this.corretivos=Sy(n,this.esqueleto,t)}montar(e){this.moto=e,this.encaixes=new Fx(e)}desmontar(){this.soltarComando(),this.moto=null,this.encaixes=null}soltarComando(){this.memoria?.dono===this.id&&(this.memoria.dono=0),this.memoria=null,this.semODono=NaN}comandar(e,t){if(this.memoria!==e&&(this.soltarComando(),this.memoria=e),e.dono===this.id)return!0;if(!(!e.raiz.valida||t!==e.raiz.tempo))return!1;if(e.dono){let n=this.semODono===e.raiz.tempo&&this.tempoVisto!==t;if(this.semODono!==e.raiz.tempo&&(this.semODono=e.raiz.tempo,this.tempoVisto=t),!n)return!1}return e.dono=this.id,this.semODono=NaN,!0}tempoVisto=0;lerEstado(e){let t=e.raiz.userData.pilotagem;return t&&typeof t==`object`&&t.comandos&&t.piloto&&t.pes?t:(this.reserva??=SS(),this.reserva)}quadro(e,t){let{moto:n,encaixes:r}=this;if(!n||!r)return!1;let i=this.lerEstado(n),a=i.memoriaPiloto??this.memoriaPropria,o=e&&this.comandar(a,i.tempo),s=o?a:Hx(a,this.copia);r.atualizar(i.descanso,i.comandos.cambio,i.comandos.freioTraseiro);let c=o?Wx(n.raiz,i,s,this.chao):null;return this.alvo.chassi=r.chassi,this.poseMoto.calcular(i,i.piloto,s,r,c,this.alvo),this.coreografia.aplicar(i,i.piloto,this.alvo),this.corpo.resolver(this.alvo,t),wy(this.corretivos),this.corpo.gravar(),!0}},TS={alta:`./modelos/real/piloto-alta.glb`,media:`./modelos/real/piloto-media.glb`,longe:`./modelos/real/piloto-longe.glb`},ES=.42,DS=new WeakMap;function OS(e){e.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=t.material;if(Array.isArray(n)||DS.has(n))return;for(let e of kS(n))e.anisotropy=4;n.transparent=!1,n.blending=0;let r=n.clone();r.name=`${n.name}-translucido`,r.transparent=!0,r.blending=1,r.opacity=ES,DS.set(n,r)})}function kS(e){return new Set(Object.values(e).filter(e=>!!e&&e.isTexture))}function AS(e){return DS.get(e)??e}var jS=new Map,MS=e=>{let t=new Rl;return t.setMeshoptDecoder(Sa),t.loadAsync(e)};function NS(e){let t=jS.get(e);if(!t){let n={usos:0,gltf:null,promessa:Promise.resolve(null)};n.promessa=MS(e).then(e=>(n.gltf=e,OS(e),n.usos<=0&&LS(e),e),t=>{throw jS.get(e)===n&&jS.delete(e),t instanceof Error?t:Error(String(t))}),n.promessa.catch(()=>void 0),jS.set(e,n),t=n}let n=t;n.usos++;let r=!1;return{promessa:n.promessa,liberar(){r||(r=!0,n.usos--,!(n.usos>0)&&(jS.get(e)===n&&jS.delete(e),n.gltf&&LS(n.gltf)))}}}function PS(e){return NS(TS[e])}function FS(e){return Il(e.scene)}function IS(e){let t=0;return e.traverse(e=>{let n=e;if(!n.isMesh)return;let r=n.geometry;t+=Math.round((r.index?r.index.count:r.attributes.position?.count??0)/3)}),t}function LS(e){let t=new Set;e.scene.traverse(e=>{let n=e;if(n.isMesh){n.geometry.dispose();for(let e of Array.isArray(n.material)?n.material:[n.material])t.add(e)}});for(let e of t){DS.get(e)?.dispose();for(let t of kS(e))t.dispose();e.dispose()}}var RS=1.82;function zS(e={}){let t=e.qualidade??`alta`,n=e.versao??t,r=n===`longe`,i=new He;i.name=`pilotoReal:raiz`,i.userData.qualidade=t;let a=new un;a.name=`topoCranioPiloto`,a.position.set(0,RS,-.18),i.add(a);let o=!1,s=null,c=`normal`,l=null,u=null,d=[],f=0,p=PS(n),m=p.promessa.then(e=>{if(o)return;let t=FS(e),r=[];t.traverse(e=>{let t=e;if(!t.isSkinnedMesh)return;r.push(t),t.frustumCulled=!1;let i=t.geometry;i.boundingSphere||i.computeBoundingSphere(),i.boundingSphere&&(t.boundingSphere=i.boundingSphere.clone()),t.castShadow=!0,t.receiveShadow=n===`alta`,t.morphTargetInfluences&&=t.morphTargetInfluences.slice()});let u=new wS(t,r);d=r,f=IS(t),l=u,s&&u.montar(s),h(!1),i.add(t),i.updateWorldMatrix(!0,!0);let p=u.esqueleto.topoCranio;p&&(a.position.set(0,0,0),p.add(a)),c===`semSinal`&&_(!0)},e=>{if(u=e instanceof Error?e:Error(String(e)),!o)throw u});m.catch(()=>void 0);function h(e){l?.quadro(e,r)&&i.updateWorldMatrix(!0,!0)}let g=new Map;function _(e){for(let t of d){let n=g.get(t);n||(n=t.material,g.set(t,n)),t.material=e?AS(n):n,t.castShadow=!e}}function v(){let e=s?.raiz.userData.pilotagem;return e&&typeof e==`object`?e:null}return{raiz:i,qualidade:t,versao:n,pronto:m,get carregado(){return l!==null},get erro(){return u},get animador(){return l},get triangulos(){return f},get peNoChao(){return v()?.peEsquerdoNoChao??0},marcadores:{topoCranio:a},montarNa(e){o||(s=e,e.raiz.add(i),i.position.set(0,0,0),i.quaternion.identity(),i.scale.set(1,1,1),l?.montar(e),h(!1))},desmontar(){i.removeFromParent(),l?.desmontar(),s=null},animar(e){o||!s||h(!0)},definirEstado(e){o||(e===`semSinal`!=(c===`semSinal`)&&_(e===`semSinal`),c=e)},dispose(){if(o)return;o=!0,i.removeFromParent(),l?.desmontar();let e=new Set(d.map(e=>e.skeleton));for(let t of e)t.dispose();i.clear(),d=[],g.clear(),s=null,l=null,p.liberar()}}}var BS=`#b3261e`,VS=`#8d9693`,HS=.38;function US(e,t){return{pintura:t===`alta`?new R({color:e,metalness:.25,roughness:.42,clearcoat:1,clearcoatRoughness:.18}):new z({color:e,metalness:.25,roughness:.38}),vidro:new z({color:`#1d2a30`,metalness:.1,roughness:.06,envMapIntensity:1.4}),borracha:new z({color:`#1a1a1a`,metalness:0,roughness:.92}),aro:new z({color:`#b8bcbf`,metalness:.85,roughness:.32}),plastico:new z({color:`#25282a`,metalness:.05,roughness:.72}),cromo:new z({color:`#d9dcdf`,metalness:1,roughness:.18}),farol:new z({color:`#e9eef2`,emissive:new w(`#fff6dc`),emissiveIntensity:0,metalness:.2,roughness:.15}),lanterna:new z({color:`#7a1010`,emissive:new w(`#ff2a1a`),emissiveIntensity:0,metalness:.1,roughness:.3}),placa:new z({color:`#f2f2ee`,metalness:0,roughness:.6})}}var WS=class{geometrias=new Set;materiais=new Set;geo(e){return this.geometrias.add(e),e}malha(e,t,n){this.geometrias.add(e),this.materiais.add(t);let r=new ge(e,t);return n?.add(r),r}liberar(){for(let e of this.geometrias)e.dispose();for(let e of this.materiais)e.dispose();this.geometrias.clear(),this.materiais.clear()}};function GS(e,t,n,r,i,a,o,s,c){let l=e.malha(new Ue(r,i,a),t,n);return l.position.set(o,s,c),l}function KS(e,t,n,r,i){let a=new Ve;a.moveTo(t,e);for(let t of[...r].sort((e,t)=>e.z-t.z)){let n=e-t.y,r=Math.asin(Math.max(-1,Math.min(1,n/t.raio)));a.lineTo(t.z-t.raio*Math.cos(r),e),a.absarc(t.z,t.y,t.raio,Math.PI-r,r,!0)}a.lineTo(n,e);for(let[e,t]of i)a.lineTo(e,t);return a.lineTo(t,e),a}function qS(e){return new Ve(e.map(([e,t])=>new Zt(e,t)))}function JS(e,t,n,r,i){let a=Math.max(.001,n-2*r),o=new H(t,{depth:a,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:i===`alta`?3:1,curveSegments:i===`alta`?14:6});return o.rotateY(-Math.PI/2),o.translate(a/2,0,0),o.computeVertexNormals(),e.geo(o)}function YS(e,t,n){let{raio:r,largura:i,qualidade:a}=n,o=n.aro??r*.64,s=a===`alta`?28:14,c=new He,l=new He;c.add(l);let u=i/2,d=Math.min(r*.12,u*.5),f=[new Zt(o*.98,-u*.9),new Zt(r-d,-u),new Zt(r-d*.25,-u+d*.6),new Zt(r,-u+d),new Zt(r,u-d),new Zt(r-d*.25,u-d*.6),new Zt(r-d,u),new Zt(o*.98,u*.9)],p=e.geo(new Yt(f,s));p.rotateZ(Math.PI/2);let m=e.geo(new mt(o,o,i*.82,s));m.rotateZ(Math.PI/2);let h=e.geo(new mt(o*.32,o*.38,i*.9,10));h.rotateZ(Math.PI/2),e.materiais.add(t.borracha),e.materiais.add(t.aro),e.materiais.add(t.plastico);let g=r=>{let s=new ge(p,t.borracha);s.position.x=r,l.add(s);let c=new ge(m,t.aro);c.position.x=r,l.add(c);let u=new ge(h,t.plastico);if(u.position.x=r,l.add(u),a===`alta`)for(let a=0;a<5;a++){let s=e.malha(new Ue(i*.86,o*.16,o*1.7),t.plastico,l);s.position.x=r+Math.sign(n.ladoX||1)*.004,s.rotation.x=a*Math.PI/5}};return n.duplo?(g(-i*.52),g(i*.52)):g(0),c.position.set(n.ladoX,r,0),{pivo:c,giro:l,raio:r}}var XS=class{corBase;estado=`normal`;ligado=!0;opacidadeOriginal=new Map;pinturas;todos;farois;lanternas;constructor(e){this.corBase=e.cor,this.pinturas=e.pinturas,this.farois=e.farois,this.lanternas=e.lanternas,this.todos=e.todos,this.aplicar()}definirCor(e){this.corBase=e,this.aplicar()}definirEstado(e){e!==this.estado&&(this.estado=e,this.aplicar())}definirLigado(e){e!==this.ligado&&(this.ligado=e,this.aplicarLuzes())}aplicar(){let e=this.estado===`alerta`?BS:this.estado===`normal`?this.corBase:VS;for(let t of this.pinturas)t.color.set(e);let t=this.estado===`semSinal`;for(let e of this.todos())if(t)this.opacidadeOriginal.has(e)||(this.opacidadeOriginal.set(e,{opacidade:e.opacity,transparente:e.transparent,profundidade:e.depthWrite}),e.transparent=!0,e.opacity*=HS,e.depthWrite=!1,e.needsUpdate=!0);else{let t=this.opacidadeOriginal.get(e);t&&(e.opacity=t.opacidade,e.transparent=t.transparente,e.depthWrite=t.profundidade,e.needsUpdate=!0)}t||this.opacidadeOriginal.clear(),this.aplicarLuzes()}aplicarLuzes(){let e=this.ligado&&this.estado!==`desligado`&&this.estado!==`semSinal`;for(let t of this.farois)t.emissiveIntensity=e?1.8:0;for(let t of this.lanternas)t.emissiveIntensity=e?.9:.05}};function ZS(e,t,n){if(!(!(n>0)||!Number.isFinite(t)))for(let r of e)r.giro.rotation.x=(r.giro.rotation.x+t*n/r.raio)%(Math.PI*2)}function QS(e,t){for(let n of e)n.pivo.rotation.y=-t}var $S={comprimento:4.2,largura:1.73,altura:1.48,entreEixos:2.55,bitola:1.48,raioRoda:.31,larguraPneu:.19},eC=e=>{let t=Ca(e?.qualidade),n=e?.cor??`#007564`,r=new WS,i=US(n,t);for(let e of Object.values(i))r.materiais.add(e);let a=new He;a.name=`carro`;let o=new He;a.add(o);let s=$S.entreEixos/2,c=-$S.entreEixos/2,l=2.075,u=-2.125,d=KS(.3,u,2.0250000000000004,[{z:c,y:$S.raioRoda,raio:.37},{z:s,y:$S.raioRoda,raio:.37}],[[l,.4],[l,.62],[1.995,.74],[1.2,.87],[.2,.92],[-1.62,.95],[-2.02,.93],[u,.82],[u,.42]]);r.malha(JS(r,d,$S.largura,.07,t),i.pintura,o);let f=qS([[1.18,.86],[.36,1.42],[-.92,1.42],[-1.62,.94]]);r.malha(JS(r,f,1.5,.05,t),i.vidro,o);let p=qS([[.36,1.4],[.3,1.48],[-.9,1.48],[-.98,1.4]]);r.malha(JS(r,p,1.46,.04,t),i.pintura,o),GS(r,i.pintura,o,1.53,.5,.08,0,1.17,-.3),GS(r,i.plastico,o,1.66,.16,.12,0,.4,2.055),GS(r,i.plastico,o,1.66,.16,.12,0,.42,-2.105),GS(r,i.plastico,o,.86,.14,.04,0,.56,l),GS(r,i.cromo,o,.7,.02,.045,0,.62,2.077);for(let e of[-1,1]){GS(r,i.farol,o,.36,.11,.08,e*.6,.68,2.035),GS(r,i.lanterna,o,.34,.12,.05,e*.62,.76,u);let t=GS(r,i.pintura,o,.14,.1,.18,e*.93,.98,1.02);t.rotation.y=e*.2}GS(r,i.placa,o,.4,.13,.015,0,.5,2.105),GS(r,i.placa,o,.4,.13,.015,0,.6,-2.15);let m=[],h=[],g=$S.bitola/2;for(let[e,n]of[[s,!0],[c,!1]])for(let o of[-1,1]){let s=YS(r,i,{raio:$S.raioRoda,largura:$S.larguraPneu,ladoX:o*g,qualidade:t});s.pivo.position.z=e,a.add(s.pivo),m.push(s),n&&h.push(s)}let _=new XS({cor:n,pinturas:[i.pintura],farois:[i.farol],lanternas:[i.lanterna],todos:()=>r.materiais});return{raiz:a,comprimentoM:$S.comprimento,animar(e){ZS(m,e.velocidadeMs,e.dt),QS(h,e.estercoRad),o.rotation.z=Math.max(-.052,Math.min(.052,-e.inclinacaoRad*.085)),_.definirLigado(e.ligado)},definirCor(e){_.definirCor(e)},definirEstado(e){_.definirEstado(e)},dispose(){r.liberar()}}},tC={comprimento:5.33,largura:1.86,altura:1.81,entreEixos:3.08,bitola:1.56,raioRoda:.38,larguraPneu:.26},nC=e=>{let t=Ca(e?.qualidade),n=e?.cor??`#007564`,r=new WS,i=US(n,t);for(let e of Object.values(i))r.materiais.add(e);let a=new He;a.name=`picape`;let o=new He;a.add(o);let s=tC.entreEixos/2,c=-tC.entreEixos/2,l=2.44,u=-2.89,d=-.8,f=.98,p=KS(.5,u,2.38,[{z:c,y:tC.raioRoda,raio:.47},{z:s,y:tC.raioRoda,raio:.47}],[[l,.58],[l,.96],[2.34,1.08],[1.32,1.17],[.4,1.2],[d,1.22],[d,f],[u,f],[u,.6]]);r.malha(JS(r,p,tC.largura,.06,t),i.pintura,o);let m=qS([[1.3,1.15],[.3,1.76],[-.72,1.76],[-.78,1.2]]);r.malha(JS(r,m,1.64,.05,t),i.vidro,o);let h=qS([[.32,1.74],[.26,tC.altura],[-.7,tC.altura],[-.76,1.74]]);r.malha(JS(r,h,1.6,.04,t),i.pintura,o),GS(r,i.pintura,o,1.67,.56,.08,0,1.47,-.12),GS(r,i.pintura,o,1.67,.56,.1,0,1.47,-.74);let g=2.09,_=-3.6900000000000004/2,v=.26;for(let e of[-1,1])GS(r,i.pintura,o,.06,v,g,e*(tC.largura/2-.03),1.0999999999999999,_),GS(r,i.plastico,o,.09,.025,g,e*(tC.largura/2-.04),1.23,_);GS(r,i.pintura,o,tC.largura-.02,v,.06,0,1.0999999999999999,-2.8600000000000003),GS(r,i.plastico,o,tC.largura-.14,.02,1.9899999999999998,0,.992,_),GS(r,i.plastico,o,tC.largura-.16,.05,.05,0,1.68,-.92);for(let e of[-1,1]){let t=GS(r,i.plastico,o,.05,.5,.05,e*(tC.largura/2-.1),1.44,-1);t.rotation.x=.3}GS(r,i.plastico,o,1.12,.3,.05,0,.84,l),GS(r,i.cromo,o,1,.035,.05,0,.9,2.445),GS(r,i.plastico,o,tC.largura-.04,.2,.16,0,.6,2.42),GS(r,i.plastico,o,tC.largura-.06,.16,.18,0,.62,-2.91);for(let e of[-1,1]){GS(r,i.farol,o,.34,.13,.08,e*.7,.98,2.39),GS(r,i.lanterna,o,.07,.34,.06,e*(tC.largura/2-.05),1.04,-2.895),GS(r,i.plastico,o,.16,.05,1.8,e*(tC.largura/2-.02),.46,-.05);let t=GS(r,i.plastico,o,.16,.13,.2,e*1,1.3,1.18);t.rotation.y=e*.2}GS(r,i.placa,o,.4,.13,.015,0,.66,2.51),GS(r,i.placa,o,.4,.13,.015,0,.82,-2.895);let y=[],b=[];for(let[e,n]of[[s,!0],[c,!1]])for(let o of[-1,1]){let s=YS(r,i,{raio:tC.raioRoda,largura:tC.larguraPneu,ladoX:o*(tC.bitola/2),qualidade:t});s.pivo.position.z=e,a.add(s.pivo),y.push(s),n&&b.push(s)}let x=new XS({cor:n,pinturas:[i.pintura],farois:[i.farol],lanternas:[i.lanterna],todos:()=>r.materiais});return{raiz:a,comprimentoM:tC.comprimento,animar(e){ZS(y,e.velocidadeMs,e.dt),QS(b,e.estercoRad),o.rotation.z=Math.max(-.06,Math.min(.06,-e.inclinacaoRad*.1)),x.definirLigado(e.ligado)},definirCor(e){x.definirCor(e)},definirEstado(e){x.definirEstado(e)},dispose(){r.liberar()}}},rC=new W;function iC(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;rC.copy(t),rC[r]=0,rC.normalize();let l=.5*o/(o+s),u=1-rC.angleTo(e)/c;return Math.sign(rC[n])===1?u*l:s/(o+s)+l+l*(1-u)}var aC=class e extends Ue{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new W,c=new W,l=new W(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new W,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=iC(m,c,`z`,`y`,i,n),f[a+1]=1-iC(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-iC(m,c,`z`,`y`,i,n),f[a+1]=1-iC(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-iC(m,c,`x`,`z`,i,e),f[a+1]=iC(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-iC(m,c,`x`,`z`,i,e),f[a+1]=1-iC(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-iC(m,c,`x`,`y`,i,e),f[a+1]=1-iC(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=iC(m,c,`x`,`y`,i,e),f[a+1]=1-iC(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},oC={comprimento:8.6,largura:2.5,altura:3.15,entreEixos:5,bitola:2,raioRoda:.52,larguraPneu:.28,distanciaTandem:1.35},sC=e=>{let t=Ca(e?.qualidade),n=e?.cor??`#007564`,r=new WS,i=US(n,t);for(let e of Object.values(i))r.materiais.add(e);let a=new z({color:`#d9d6cf`,metalness:.35,roughness:.5}),o=new z({color:`#8f918d`,metalness:.4,roughness:.55});r.materiais.add(a),r.materiais.add(o);let s=new He;s.name=`caminhao`;let c=new He;s.add(c);let l=oC.entreEixos/2,u=-oC.entreEixos/2,d=[u+oC.distanciaTandem/2,u-oC.distanciaTandem/2],f=oC.largura,p=r.geo(new aC(f-.06,2,2.15,t===`alta`?4:2,.16));r.malha(p,i.pintura,c).position.set(0,2.08,2.7750000000000004);let m=GS(r,i.pintura,c,f-.3,.32,.9,0,3,2.4250000000000003);m.rotation.x=-.28;let h=GS(r,i.vidro,c,f-.38,.82,.04,0,2.5,3.855);h.rotation.x=-.06;for(let e of[-1,1]){GS(r,i.vidro,c,.04,.62,.95,e*(f/2-.02),2.48,3.2);let t=GS(r,i.plastico,c,.08,.42,.14,e*(f/2+.2),2.35,3.6);t.rotation.y=e*.15,GS(r,i.plastico,c,.25,.04,.04,e*(f/2+.08),2.55,3.6)}GS(r,i.plastico,c,f-.5,.62,.05,0,1.55,3.86);for(let e=0;e<4;e++)GS(r,i.cromo,c,f-.62,.03,.03,0,1.33+e*.15,3.89);GS(r,i.plastico,c,f+.02,.38,.28,0,.82,3.77);for(let e of[-1,1])GS(r,i.farol,c,.34,.16,.06,e*(f/2-.3),.86,3.915),GS(r,i.plastico,c,.06,.08,.5,e*(f/2-.02),.62,3);GS(r,i.placa,c,.4,.13,.015,0,.98,3.92);for(let e of[-1,1])GS(r,i.plastico,c,.18,.3,8.1,e*.45,.86,-.8999999999999999/2-.1);let g=r.geo(new aC(.55,.55,1.1,2,.2));r.malha(g,o,c).position.set(-.9,.82,l-1.45),r.malha(r.geo(new aC(.5,.5,.6,2,.12)),i.plastico,c).position.set(.95,.85,l-1.3);let _=6.2,v=-3.3/2,y=1.25;GS(r,o,c,f,.16,_,0,1.28,v),GS(r,i.plastico,c,f-.12,.02,6.08,0,1.37,v);for(let e of[-1,1]){GS(r,a,c,.05,y,_,e*(f/2-.025),1.985,v);for(let t=0;t<=6;t++){let n=-4.75+_*t/6;GS(r,o,c,.08,1.29,.08,e*(f/2+.005),2.005,Math.min(1.4100000000000001,Math.max(-4.71,n)))}GS(r,o,c,.1,.06,_,e*(f/2-.02),2.63,v),GS(r,i.plastico,c,.62,.05,2.6,e*(f/2-.3),1.12,u)}GS(r,a,c,f,1.6,.06,0,2.105,1.4500000000000002),GS(r,a,c,f,y,.06,0,1.985,-4.72);for(let e of[-1,1])GS(r,i.lanterna,c,.3,.12,.05,e*(f/2-.3),1.05,-4.76);GS(r,i.plastico,c,f-.3,.14,.12,0,.72,-4.65),GS(r,i.placa,c,.4,.13,.015,0,.92,-4.7);let b=[],x=[];for(let e of[-1,1]){let n=YS(r,i,{raio:oC.raioRoda,largura:oC.larguraPneu,ladoX:e*(oC.bitola/2+.04),qualidade:t,aro:.3});n.pivo.position.z=l,s.add(n.pivo),b.push(n),x.push(n)}for(let e of d)for(let n of[-1,1]){let a=t===`alta`,o=YS(r,i,{raio:oC.raioRoda,largura:a?oC.larguraPneu:oC.larguraPneu*2,ladoX:n*(oC.bitola/2-.12),qualidade:t,aro:.3,duplo:a});o.pivo.position.z=e,s.add(o.pivo),b.push(o)}let S=new XS({cor:n,pinturas:[i.pintura],farois:[i.farol],lanternas:[i.lanterna],todos:()=>r.materiais});return{raiz:s,comprimentoM:oC.comprimento,animar(e){ZS(b,e.velocidadeMs,e.dt),QS(x,e.estercoRad),c.rotation.z=Math.max(-.035,Math.min(.035,-e.inclinacaoRad*.06)),S.definirLigado(e.ligado)},definirCor(e){S.definirCor(e)},definirEstado(e){S.definirEstado(e)},dispose(){r.liberar()}}},cC=`reais`,lC={reais:{moto:cy,condutor:zS,frota:{veiculo:`media`,condutor:`media`},usaCor:!0},blender:{moto:pd,condutor:Yh,frota:{veiculo:`media`,condutor:`media`},usaCor:!0}},uC={moto:lC[cC].moto,condutor:lC[cC].condutor},dC=lC[cC].frota,fC=lC[cC].usaCor,pC=Km,mC={get moto(){return uC.moto},car:eC,picape:nC,caminhao:sC};function hC(e){return e&&e in mC?mC[e]:eC}var gC=new Set([`moto`]),_C={parado:.3,recolhe:.5},vC=.04,yC=1.55;function bC(e,t={},n={}){let r=t.tipo===void 0||gC.has(t.tipo),i=!!e.encaixes&&r,a=typeof t.condutor==`object`?{...t.condutor}:{},o=n.reserva===void 0?pC:n.reserva,s=()=>n.condutor??uC.condutor,c=i&&t.condutor!==!1,l=t.qualidadeCondutor??`alta`,u=`normal`,d=null,f=null,p=null,m=!1,h=new W;function g(e){if(!p)return;let t={...p,dt:.2};for(let n=0;n<10;n++)e.animar(t)}function _(t){t.montarNa(e),t.definirEstado(u),g(t),d=t}function v(){let e={...a,qualidade:l},t=s(),n=t(e);if(n.carregado===!1&&n.pronto&&o&&o!==t){_(o(e)),f=n;let t=()=>{f===n&&(f=null,n.dispose())};n.pronto.then(e=>{if(f!==n)return;if(e===!1)return t();f=null;let r=d;_(n),r?.dispose()},t);return}if(_(n),n.carregado===!1&&n.pronto&&!o){let t=()=>{d===n&&(n.dispose(),_(pC(e)))};n.pronto.then(e=>{e===!1&&t()},t)}}function y(){let e=[d,f];return d=null,f=null,e}return c&&v(),{veiculo:e,raiz:e.raiz,comprimentoM:e.comprimentoM,encaixes:e.encaixes,levaCondutor:i,get condutor(){return d},get condutorLigado(){return c},get qualidadeCondutor(){return l},animar(t,n){if(m)return;e.animar(t);let r=n??t;d?.animar(r),p=r},definirCor(t){m||e.definirCor(t)},definirEstado(t){m||(u=t,e.definirEstado(t),d?.definirEstado(t))},definirIdentificacao:e.definirIdentificacao?t=>{m||e.definirIdentificacao?.(t)}:void 0,definirCondutor(e){if(m)return;let t=e&&i;if(t!==c){if(c=t,c)v();else for(let e of y())e?.dispose()}},definirQualidadeCondutor(e){if(m||e===l||(l=e,!c))return;let t=y();v();for(let e of t)e?.dispose()},alturaCondutorM(){let t=d;if(!t)return 0;let n=t.marcadores?.topoCranio;return n?(e.raiz.updateWorldMatrix(!0,!0),n.getWorldPosition(h),e.raiz.worldToLocal(h),Number.isFinite(h.y)&&h.y>.5?h.y+vC:yC):yC},async arquivosProntos(){let t=e.pronto;await Promise.allSettled([t instanceof Promise?t:void 0,(f??d)?.pronto]),await Promise.resolve()},condutorAnimando(){if(m)return!1;if(f)return!0;let e=d,t=e?.peNoChao;if(!e||t===void 0||!p)return!1;if(t>.002&&t<.998)return!0;let n=Math.abs(Number.isFinite(p.velocidadeMs)?p.velocidadeMs:0);return n<_C.parado?t<.998:n>_C.recolhe&&t>.002},dispose(){if(!m){m=!0;for(let e of y())e?.dispose();e.dispose()}}}}function xC(e,t={},n={}){let{condutor:r,qualidadeCondutor:i,...a}=t;return bC((n.veiculo??hC(e))(a),{tipo:e??``,condutor:r,qualidadeCondutor:i??a.qualidade??`alta`},n)}function SC(e){let t=e>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}var CC=256;function wC(e){return e*e*e*(e*(e*6-15)+10)}function TC(e){let t=SC(e),n=new Float32Array(CC*CC);for(let e=0;e<n.length;e++)n[e]=t();function r(e,t){let r=Math.floor(e),i=Math.floor(t),a=wC(e-r),o=wC(t-i),s=r&255,c=i&255,l=s+1&255,u=c+1&255,d=n[c*CC+s],f=n[c*CC+l],p=n[u*CC+s],m=n[u*CC+l];return d+(f-d)*a+(p-d)*o+(d-f-p+m)*a*o}function i(e,t,n=5){let i=0,a=.5,o=0,s=1;for(let c=0;c<n;c++)i+=a*r(e*s+c*17.3,t*s-c*9.1),o+=a,a*=.5,s*=2.03;return i/o}return{valor:r,fbm:i}}var EC=1.5,DC=5/2,OC={alta:320,media:160},kC={x:-.62,z:-.28},AC=.5,jC=.15,MC=.9,NC=.45,PC=.2,FC=.2,IC=[`#e9dbc6`,`#e0cdb3`,`#f0e6d6`,`#dac4a8`,`#e6d5bd`];function LC(e){return e>1?Math.min(6,Math.sqrt(e)):1}function RC(e){return e>4?Math.min(1,(e-4)/36)**.8:0}function zC(e,t,n=1,r=0){return t/DC*HC(e,r)*Math.max(0,n)}var BC=1.5;function VC(e){return Number.isFinite(e)?Math.min(1,Math.max(0,(Math.abs(e)-BC)/2)):0}function HC(e,t=0){let n=RC(e);return e>2?Math.max(n,.45*Math.min(1,Math.max(0,t))):n}function UC(e){return!(e>=0)||e>=1?0:WC(0,.04,e)*(1-WC(.22,1,e))}function WC(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function GC(e,t,n){return e+(t-e)*(1-Math.exp(-Math.max(0,n)/NC))}var KC=class{capacidade;px;py;pz;vx;vy;vz;ex;ez;idade;vida;tam0;tam1;rot;vrot;alfa;cr;cg;cb;quadro;escala;fase;emissor;chao;proximo=0;contagem=0;tempo=0;constructor(e){this.capacidade=Math.max(1,Math.floor(e));let t=this.capacidade;this.px=new Float32Array(t),this.py=new Float32Array(t),this.pz=new Float32Array(t),this.vx=new Float32Array(t),this.vy=new Float32Array(t),this.vz=new Float32Array(t),this.ex=new Float32Array(t),this.ez=new Float32Array(t),this.idade=new Float32Array(t),this.vida=new Float32Array(t),this.tam0=new Float32Array(t),this.tam1=new Float32Array(t),this.rot=new Float32Array(t),this.vrot=new Float32Array(t),this.alfa=new Float32Array(t),this.cr=new Float32Array(t),this.cg=new Float32Array(t),this.cb=new Float32Array(t),this.quadro=new Uint8Array(t),this.escala=new Float32Array(t),this.fase=new Float32Array(t),this.emissor=new Int16Array(t).fill(-1),this.chao=new Float32Array(t)}get vivas(){return this.contagem}viva(e){return this.vida[e]>0&&this.idade[e]<this.vida[e]}nascer(){let e=this.proximo;return this.proximo=(this.proximo+1)%this.capacidade,this.viva(e)||this.contagem++,e}limpar(){this.vida.fill(0),this.idade.fill(0),this.emissor.fill(-1),this.contagem=0}deslocar(e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t)||e===0&&t===0))for(let n=0;n<this.capacidade;n++)this.vida[n]>0&&(this.px[n]+=e,this.pz[n]+=t)}soltarEmissor(e){for(let t=0;t<this.capacidade;t++)this.emissor[t]===e&&(this.emissor[t]=-1)}tamanho(e){return GC(this.tam0[e],this.tam1[e],this.idade[e])*this.escala[e]}opacidade(e){return this.alfa[e]*UC(this.idade[e]/this.vida[e])}avancar(e,t=kC,n){if(!(e>0))return;if(this.contagem===0){this.tempo+=e;return}let r=Math.min(e,1),i=0;for(;r>1e-6&&i<20;){let e=Math.min(r,.05);this.passo(e,t,n),r-=e,i++}}passo(e,t,n){this.tempo+=e;let r=this.tempo,i=1-Math.exp(-e/AC),a=Math.exp(-e/MC),o=Math.exp(-e/3),s=0;for(let c=0;c<this.capacidade;c++){if(!(this.vida[c]>0))continue;let l=this.idade[c]+e;if(l>=this.vida[c]){this.vida[c]=0,this.emissor[c]=-1;continue}this.idade[c]=l,s++;let u=this.emissor[c];n&&u>=0&&u<n.length&&n[u]>0&&(this.escala[c]=n[u]);let d=this.escala[c],f=this.px[c]/d,p=this.py[c]/d,m=this.pz[c]/d,h=this.fase[c],g=Math.sin(.9*m+1.3*r+h)+.5*Math.sin(1.7*p-.7*r+2*h),_=Math.sin(.8*f-1.1*r+3*h)+.5*Math.sin(1.9*p+.9*r+h),v=.6*Math.sin(1.1*f+.8*r+h)+.4*Math.sin(1.3*m-.6*r),y=FC*d,b=l/this.vida[c],x=t.x*d+g*y,S=t.z*d+_*y,C=PC*d*(1-.6*b)+v*y*.5;this.vx[c]+=(x-this.vx[c])*i,this.vy[c]+=(C-this.vy[c])*i,this.vz[c]+=(S-this.vz[c])*i,this.px[c]+=(this.vx[c]+this.ex[c])*e,this.py[c]+=this.vy[c]*e,this.pz[c]+=(this.vz[c]+this.ez[c])*e,this.ex[c]*=a,this.ez[c]*=a;let w=.06*d;this.py[c]<w&&(this.py[c]=w,this.vy[c]<0&&(this.vy[c]=0)),this.rot[c]+=this.vrot[c]*e,this.vrot[c]*=o}this.contagem=s}};function qC(e){return{indice:e,acumulado:0,xAnt:null,zAnt:null,escala:1,vAnt:null,aceleracao:0}}var JC=.45,YC=60,XC=IC.map(e=>{let t=parseInt(e.slice(1),16),n=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[n(t>>16&255),n(t>>8&255),n(t&255)]});function ZC(e,t,n,r){t.escala=LC(n.escala);let i=t.escala,a=t.xAnt,o=t.zAnt;t.xAnt=n.x,t.zAnt=n.z;let s=Math.max(0,Number.isFinite(n.velocidadeMs)?n.velocidadeMs:0);if(n.dt>0){if(t.vAnt!==null){let e=(s-t.vAnt)/n.dt;t.aceleracao+=(e-t.aceleracao)*(1-Math.exp(-n.dt/JC))}t.vAnt=s}if(n.ativo===!1||!(n.dt>0))return t.acumulado=0,0;let c=s*3.6,l=VC(t.aceleracao),u=zC(c,n.orcamento,n.densidade??1,l);if(u<=0)return t.acumulado=0,0;if(a===null||o===null)return 0;if(Math.hypot(n.x-a,n.z-o)>YC*n.dt+3*i)return t.acumulado=0,0;t.acumulado+=u*n.dt;let d=Math.min(Math.floor(t.acumulado),Math.ceil(n.orcamento*.25));if(t.acumulado-=Math.floor(t.acumulado),d<=0)return 0;let f=HC(c,l),p=s,m=n.frenteX,h=n.frenteZ,g=-h,_=m;for(let s=0;s<d;s++){let c=e.nascer(),l=(s+r())/d,u=(1-l)*n.dt,v=r()<.5?-1:1,y=r()*.22*i,b=v*r()*.18*i,x=a+(n.x-a)*l-m*y+g*b,S=o+(n.z-o)*l-h*y+_*b,C=v*(.3+r()*.7)*(.5+.6*f)*i,w=(.45+r()*.8)*(.6+.5*f)*i,T=p*(jC+r()*.25);e.vx[c]=g*C,e.vz[c]=_*C,e.vy[c]=w,e.ex[c]=m*T,e.ez[c]=h*T,e.px[c]=x+(e.vx[c]+e.ex[c])*u,e.py[c]=(.06+r()*.12)*i+w*u,e.pz[c]=S+(e.vz[c]+e.ez[c])*u,e.idade[c]=u,e.vida[c]=(EC+r()*2)*(1+.6*(1-f)),e.tam0[c]=.22+r()*.16,e.tam1[c]=(1.5+r()*1.2)*(.85+.15*f),e.rot[c]=r()*Math.PI*2,e.vrot[c]=(r()-.5)*.7,e.alfa[c]=(.38+r()*.14)*(.75+.25*f);let E=XC[Math.floor(r()*XC.length)],D=XC[Math.floor(r()*XC.length)],O=r(),k=.92+r()*.14;e.cr[c]=(E[0]+(D[0]-E[0])*O)*k,e.cg[c]=(E[1]+(D[1]-E[1])*O)*k,e.cb[c]=(E[2]+(D[2]-E[2])*O)*k,e.quadro[c]=Math.floor(r()*4)&3,e.escala[c]=i,e.fase[c]=r()*Math.PI*2,e.emissor[c]=t.indice,e.chao[c]=Number.isFinite(n.y)?n.y:0}return d}function QC(e=4211){return SC(e)}var $C=1307;function ew(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var tw=new Map;function nw(e=128,t=2,n=$C){let r=`${e}|${t}|${n}`,i=tw.get(r);if(i)return i;let a=e*t,o=new Uint8Array(a*a*4),s=new Float32Array(e*e),c=new Float32Array(e*e),l=2/e;for(let r=0;r<t*t;r++){let i=TC(n+r*101),u=SC(n*7+r*13),d=[{x:(u()-.5)*.12,y:(u()-.5)*.12,rx:.5+u()*.08,ry:.42+u()*.08,ang:u()*Math.PI,peso:1}],f=2+Math.floor(u()*2);for(let e=0;e<f;e++){let e=u()*Math.PI*2,t=.18+u()*.2;d.push({x:Math.cos(e)*t,y:Math.sin(e)*t,rx:.26+u()*.12,ry:.2+u()*.1,ang:u()*Math.PI,peso:.55+u()*.35})}let p=u()*40,m=u()*40;for(let t=0;t<e;t++){let n=(t+.5)/e*2-1;for(let r=0;r<e;r++){let a=(r+.5)/e*2-1,o=a+(i.fbm(a*1.6+p,n*1.6+m,3)-.5)*.42,l=n+(i.fbm(a*1.6+m+7.1,n*1.6+p-3.7,3)-.5)*.42,u=0;for(let e of d){let t=Math.cos(e.ang),n=Math.sin(e.ang),r=o-e.x,i=l-e.y,a=(r*t+i*n)/e.rx,s=(-r*n+i*t)/e.ry;u+=e.peso*Math.exp(-1.4*(a*a+s*s))}let f=i.fbm(a*3.1+p*.5,n*3.1+m*.5,5),h=1-Math.exp(-1.7*u),g=ew(1,.8,Math.hypot(a,n)/.96),_=Math.max(0,h*(.3+1.25*f)-.08)*g;c[t*e+r]=Math.min(1,_),s[t*e+r]=h*.55+(f-.5)*.05}}let h=r%t,g=Math.floor(r/t);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=s[t*e+Math.max(0,n-1)],i=s[t*e+Math.min(e-1,n+1)],u=s[Math.max(0,t-1)*e+n],d=s[Math.min(e-1,t+1)*e+n],f=-(i-r)/(2*l)*.9,p=-(d-u)/(2*l)*.9,m=1,_=Math.hypot(f,p,m);f/=_,p/=_,m/=_;let v=((g*e+t)*a+h*e+n)*4;o[v]=Math.round((f*.5+.5)*255),o[v+1]=Math.round((p*.5+.5)*255),o[v+2]=Math.round((m*.5+.5)*255),o[v+3]=Math.round(c[t*e+n]*255)}}return tw.set(r,o),o}function rw(){let e=new _e(nw(),256,256,Dt);return e.name=`atlasPoeira`,e.wrapS=Ae,e.wrapT=Ae,e.magFilter=ct,e.minFilter=Ge,e.generateMipmaps=!0,e.needsUpdate=!0,e}var iw=.65,aw=`
attribute vec4 aCentro;
attribute vec4 aDados;
attribute vec3 aCor;
uniform vec3 uDireita;
uniform vec3 uCima;
uniform float uColunas;
varying vec2 vUv;
varying vec2 vGiro;
varying vec3 vCor;
varying float vAlfa;
varying float vSombra;
varying float vProf;
void main() {
  float s = sin(aDados.y);
  float c = cos(aDados.y);
  vec2 p = position.xy;
  vec2 r = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  vec3 mundo = aCentro.xyz + (uDireita * r.x + uCima * r.y) * aDados.x;
  gl_Position = projectionMatrix * viewMatrix * vec4(mundo, 1.0);
  float q = aDados.w;
  float col = mod(q, uColunas);
  float lin = floor((q + 0.5) / uColunas);
  vUv = (vec2(col, lin) + p + 0.5) / uColunas;
  vGiro = vec2(c, s);
  vCor = aCor;
  vAlfa = aDados.z;
  vSombra = aCentro.w;
  vProf = -(viewMatrix * vec4(aCentro.xyz, 1.0)).z;
}
`,ow=`
uniform sampler2D uMapa;
uniform vec3 uDireita;
uniform vec3 uCima;
uniform vec3 uParaCamera;
uniform vec3 uSol;
uniform vec3 uCorSol;
uniform vec3 uCeu;
uniform vec3 uChao;
uniform float uAmbiente;
uniform vec4 uFoco;
uniform float uMinFoco;
varying vec2 vUv;
varying vec2 vGiro;
varying vec3 vCor;
varying float vAlfa;
varying float vSombra;
varying float vProf;
void main() {
  vec4 t = texture2D(uMapa, vUv);
  float a = t.a * vAlfa;
  // Na frente do veículo em foco (mais perto da câmera que ele), rala em volta dele na tela.
  if (uFoco.z > 0.0 && vProf < uFoco.w) {
    float d = length(gl_FragCoord.xy - uFoco.xy);
    a *= mix(uMinFoco, 1.0, smoothstep(uFoco.z * 0.35, uFoco.z, d));
  }
  if (a < 0.002) discard;
  // Normal do tufo (espaço do quadrado) → girada com a partícula → cena.
  vec3 nl = t.rgb * 2.0 - 1.0;
  vec2 nxy = vec2(vGiro.x * nl.x - vGiro.y * nl.y, vGiro.y * nl.x + vGiro.x * nl.y);
  vec3 n = normalize(uDireita * nxy.x + uCima * nxy.y + uParaCamera * nl.z);
  // Luz "embrulhada": o pó espalha luz, o lado da sombra não fica preto.
  float difusa = clamp((dot(n, uSol) + 0.3) / 1.3, 0.0, 1.0);
  vec3 hemi = mix(uChao, uCeu, n.y * 0.5 + 0.5);
  // Contraluz: onde o tufo é fino e o sol está atrás dele, a borda acende.
  float contraluz = pow(clamp(dot(-uParaCamera, uSol), 0.0, 1.0), 3.0) * (1.0 - t.a) * 0.8;
  // Sol um pouco mais forte que nas peças e luz chapada menor: topo claro, barriga sombreada (lê como volume, não como mancha).
  vec3 luz = uCorSol * (difusa * 1.3 + contraluz) + hemi + vec3(uAmbiente);
  gl_FragColor = vec4(vCor * luz * vSombra, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function sw(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function cw(e={}){let t=Math.max(16,Math.floor(e.capacidade??3e3)),n=new KC(t),r=QC(e.semente),i=e.vento??kC,a=e.densidade??1,o=!0,s=!1,c=new kt;c.setAttribute(`position`,new Xt(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),c.setIndex([0,1,2,0,2,3]);let l=new Kt(new Float32Array(t*4),4),u=new Kt(new Float32Array(t*4),4),d=new Kt(new Float32Array(t*3),3);for(let e of[l,u,d])e.setUsage(cn);c.setAttribute(`aCentro`,l),c.setAttribute(`aDados`,u),c.setAttribute(`aCor`,d),c.instanceCount=0;let f=(e.direcaoSol??new W(-.196,.819,.539)).clone().normalize(),p=e.intensidadeSol??2.5,m=e.intensidadeHemisferica??1.15,h=new w(e.corSol??`#fff2dc`).multiplyScalar(p/Math.PI),g=new w(e.corCeu??`#e6eef3`).multiplyScalar(m/Math.PI),_=new w(e.corChao??`#6a5f45`).multiplyScalar(m/Math.PI),v=rw(),y=new re({name:`poeira`,uniforms:{uMapa:{value:v},uColunas:{value:2},uDireita:{value:new W(1,0,0)},uCima:{value:new W(0,1,0)},uParaCamera:{value:new W(0,0,1)},uSol:{value:f},uCorSol:{value:h},uCeu:{value:g},uChao:{value:_},uAmbiente:{value:e.ambiente??.3},uFoco:{value:new Ye(0,0,0,0)},uMinFoco:{value:iw}},vertexShader:aw,fragmentShader:ow,transparent:!0,depthWrite:!1,depthTest:!0,blending:1,side:2}),b=new ge(c,y);b.name=`poeira`,b.frustumCulled=!1,b.renderOrder=20,b.visible=!1,b.matrixAutoUpdate=!1;let x=new Map,S=[],C=[],T=null,E=new Ye,D=new Ye;function O(e,t,n){let r=y.uniforms.uFoco.value;if(!T||!(t>0)||!(n>0)||!(T.raio>0)){r.set(0,0,0,0);return}E.set(T.x,T.y,T.z,1).applyMatrix4(e.matrixWorldInverse);let i=-E.z;if(!(i>0)){r.set(0,0,0,0);return}let a=y.uniforms.uDireita.value;if(D.set(T.x+a.x*T.raio,T.y+a.y*T.raio,T.z+a.z*T.raio,1).applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix),E.applyMatrix4(e.projectionMatrix),!(E.w>0)||!(D.w>0)){r.set(0,0,0,0);return}let o=(E.x/E.w*.5+.5)*t,s=(E.y/E.w*.5+.5)*n,c=(D.x/D.w*.5+.5)*t,l=(D.y/D.w*.5+.5)*n;r.set(o,s,Math.max(8,Math.hypot(c-o,l-s)),i)}let k=new Uint32Array(t),A=new Float32Array(t),j=(e,t)=>A[e]-A[t];function M(){n.limpar();for(let e of x.values())e.acumulado=0,e.xAnt=null,e.zAnt=null;c.instanceCount=0,b.visible=!1}return{objeto:b,get ligada(){return o},definirLigada(e){e!==o&&(o=e,e||M())},definirDensidade(e){a=Number.isFinite(e)?Math.max(0,e):1},definirFoco(e){T=e&&Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z)?{...e}:null},emitir(e,t){if(s)return 0;let i=x.get(e);if(!i){let t=C.length?C.pop():S.length;if(t>32e3)return 0;i=qC(t),x.set(e,i)}let c=ZC(n,i,{...t,densidade:a,ativo:o&&t.ativo!==!1},r);return S[i.indice]=i.escala,c},removerEmissor(e){let t=x.get(e);t&&(x.delete(e),n.soltarEmissor(t.indice),S[t.indice]=0,C.push(t.indice))},avancar(e){s||n.avancar(e,i,S)},prepararDesenho(e,r=0,i=0){if(s||!o||n.vivas===0)return c.instanceCount=0,b.visible=!1,0;let a=e.matrixWorldInverse.elements,f=y.uniforms;f.uDireita.value.set(a[0],a[4],a[8]).normalize(),f.uCima.value.set(a[1],a[5],a[9]).normalize(),f.uParaCamera.value.set(a[2],a[6],a[10]).normalize(),O(e,r,i);let p=0;for(let e=0;e<t;e++)n.viva(e)&&(k[p++]=e,A[e]=a[2]*n.px[e]+a[6]*(n.py[e]+n.chao[e])+a[10]*n.pz[e]);if(p===0)return c.instanceCount=0,b.visible=!1,0;k.subarray(0,p).sort(j);let m=l.array,h=u.array,g=d.array;for(let e=0;e<p;e++){let t=k[e],r=n.escala[t];m[e*4]=n.px[t],m[e*4+1]=n.py[t]+n.chao[t],m[e*4+2]=n.pz[t],m[e*4+3]=.84+.16*sw(0,1.4*r,n.py[t]),h[e*4]=n.tamanho(t),h[e*4+1]=n.rot[t],h[e*4+2]=n.opacidade(t),h[e*4+3]=n.quadro[t];let i=.9+.14*sw(0,.55,n.idade[t]/n.vida[t]);g[e*3]=n.cr[t]*i,g[e*3+1]=n.cg[t]*i,g[e*3+2]=n.cb[t]*i}for(let[e,t]of[[l,4],[u,4],[d,3]])e.clearUpdateRanges(),e.addUpdateRange(0,p*t),e.needsUpdate=!0;return c.instanceCount=p,b.visible=!0,p},vivas(){return n.vivas},limpar:M,deslocar(e,t){if(!(s||!Number.isFinite(e)||!Number.isFinite(t))){n.deslocar(e,t);for(let n of x.values())n.xAnt!==null&&(n.xAnt+=e),n.zAnt!==null&&(n.zAnt+=t)}},dispose(){s||(s=!0,n.limpar(),x.clear(),c.dispose(),y.dispose(),v.dispose(),b.removeFromParent())}}}function lw(e,t){let n=(t??``).trim();return e===`moto`?n||`frota`:/^#[0-9a-f]{6}$/i.test(n)?n:s(n)??`#007564`}var uw=.62,dw=1.16,fw=.07,pw=class{malha;constructor(e,t,n,r){this.malha=this.criar(e,t,32),this.malha.renderOrder=n,this.malha.name=r}criar(e,t,n){let r=new Vt(e,t,n);return r.instanceMatrix.setUsage(cn),r.frustumCulled=!1,r.count=0,r.visible=!1,r}por(e){let t=this.malha;if(t.count>=t.instanceMatrix.count){let e=this.criar(t.geometry,t.material,t.instanceMatrix.count*2);e.instanceMatrix.array.set(t.instanceMatrix.array);let n=t.instanceMatrix;t.instanceMatrix=e.instanceMatrix,n.dispose()}t.setMatrixAt(t.count++,e)}fechar(){this.malha.visible=this.malha.count>0,this.malha.visible&&(this.malha.instanceMatrix.needsUpdate=!0)}},mw=class{raiz=new He;sombra;sombraFraca;haloAlerta;alerta;haloSelecao;disco;selecao;todas;sol;m=new C;q=new U;p=new W;s=new W;eixoY=new W(0,1,0);constructor(e,t){this.sol=t,this.raiz.name=`basesDaFrota`,this.sombra=new pw(e.sombra,e.matSombra,0,`sombras`),this.sombraFraca=new pw(e.sombra,e.matSombraFraca,0,`sombrasFracas`),this.haloAlerta=new pw(e.halo,e.matHalo,1,`halosAlerta`),this.haloSelecao=new pw(e.halo,e.matHalo,1,`haloSelecao`),this.disco=new pw(e.disco,e.matDisco,1,`discoSelecao`),this.alerta=new pw(e.anel,e.matAlerta,2,`aneisAlerta`),this.selecao=new pw(e.anel,e.matSelecao,2,`anelSelecao`),this.todas=[this.sombra,this.sombraFraca,this.haloAlerta,this.haloSelecao,this.disco,this.alerta,this.selecao];for(let e of this.todas)this.raiz.add(e.malha)}desenhar(e){for(let e of this.todas)e.malha.count=0;for(let t of e){let e=t.escala;this.q.setFromAxisAngle(this.eixoY,t.rotacaoY);let n=t.comprimento*fw*e;if(this.m.compose(this.p.set(t.x-this.sol.x*n,(t.y??0)+.02*e,t.z-this.sol.z*n),this.q,this.s.set(t.largura*1.55*e,e,t.comprimento*1.22*e)),(t.fraca?this.sombraFraca:this.sombra).por(this.m),!t.alerta&&!t.selecionado)continue;let r=Math.max(t.comprimento,t.largura)*uw*e;this.p.set(t.x,(t.y??0)+.04*e,t.z),t.selecionado&&(this.m.compose(this.p,this.q,this.s.setScalar(r)),this.haloSelecao.por(this.m),this.disco.por(this.m),this.selecao.por(this.m)),t.alerta&&(this.m.compose(this.p,this.q,this.s.setScalar(r*dw)),this.haloAlerta.por(this.m),this.alerta.por(this.m))}for(let e of this.todas)e.fechar()}contagem(){return{sombras:this.sombra.malha.count+this.sombraFraca.malha.count,alertas:this.alerta.malha.count,selecionados:this.selecao.malha.count}}dispose(){for(let e of this.todas)e.malha.dispose();this.raiz.removeFromParent(),this.raiz.clear()}},hw={entra:110,sai:90},gw={entra:40,sai:32},_w=1.2,vw=2;function yw(e,t,n,r){return n>0?1.5*r*e*t/n:0}function bw(e,t,n){let r=e=>e.tamanhoPx*(t.has(e.id)?_w:1),i=e.reduce((e,t)=>e+ +!!t.naTela,0),a=i<=n,o=i<=n+vw,s=e=>{let n=t.has(e.id),r=e.prioridade===1||a||n&&o?gw:hw;return n?r.sai:r.entra};return e.filter(e=>e.prioridade===2||e.naTela&&e.tamanhoPx>=s(e)).sort((e,t)=>t.prioridade-e.prioridade||r(t)-r(e)).filter((e,t)=>e.prioridade===2||t<n).map(e=>e.id)}var xw=.85;function Sw(e,t,n){let r=e.length-1;if(r<0)return 0;let i=(t,r=1)=>e[t]<=n*r,a=Math.max(0,Math.min(r,t));for(let e=0;e<r;e++)if(i(e,e<a?xw:1))return e;return r}function Cw(){let e=globalThis.scheduler;return typeof e?.postTask==`function`?e.postTask(()=>{},{priority:`user-visible`}):typeof MessageChannel<`u`?new Promise(e=>{let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),e()},t.port2.postMessage(null)}):new Promise(e=>setTimeout(e,0))}var ww=class{desde=performance.now();pausa;constructor(e=Cw){this.pausa=e}get acabou(){return performance.now()-this.desde>=8}async descansar(){await this.pausa(),this.desde=performance.now()}},Tw=(function(){var e=`b9H79Tebbbe:6eO9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9Gluuuub9GiuuueuiLQdilvorlwDiqkxmPszbHHbelve9Weiiviebeoweuecj:Gdkr:Bdxo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbxQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bmX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbs59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9Wbzl79IV9RbHDwebcekdCXq;y;WeQdbk;r:herYue99iuY99Xue9:D998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkdnamcdGTmbalcrfci4cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd1:H:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:tjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd:m:H:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbhLasc:Cefasyd;8egecdtfaLBdbasaLBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:H:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:H:cjbHjjjjbbhOasc:Cefasyd;8egHcdtfaOBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhQasc:Cefasyd;8egHcdtfaQBdbasaHcefBd;8eaOaQaialavazasc:Cefz:djjjbalcbyd1:H:cjbHjjjjbbhYasc:Cefasyd;8egHcdtfaYBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8ea3cbyd1:H:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaHcFeaez:tjjjbh5aAcFeaez:tjjjbh8EdnalTmbindnaLa8AgAcefg8AcdtfydbgCaLaAcdtgefydbgHSmbaCaH9Rh8FaEaHcitfhaa8Eaefhha5aefhKcbhCindndnaaaCcitfydbgXaA9hmbaKaABdbahaABdbxekdnaLaXcdtggfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheinaeydbaASmdaecwfheaHcufgHmbkka8EagfgeaAaXaeydbcuSEBdbaKaXaAaKydbcuSEBdbkaCcefgCa8F9hmbkka8Aal9hmbkaOhHaQhAa5hXa8EhCcbheindndnaeaHydbgK9hmbdnaeaAydbgK9hmbaXydbhKdnaCydbg8Fcu9hmbaKcu9hmbaYaefcb86bbxikdna8FcuSmbaKcuSmbaea8FSmbaOa8FcdtfydbaOaKcdtfydb9hmbaYaefcd86bbxikaYaefhadnaea8FSmbaeaKSmbaace86bbxikaacl86bbxdkdnaeaQaKcdtg8Ffydb9hmbdnaCydbgacuSmbaeaaSmbaXydbggcuSmbaeagSmba8Ea8FfydbghcuSmbahaKSmba5a8Ffydbg8FcuSmba8FaKSmbdnaOaacdtfydbgKaOa8Fcdtfydb9hmbaKaOagcdtfydbg8FSmba8FaOahcdtfydb9hmbaYaefcd86bbxlkaYaefcl86bbxikaYaefcl86bbxdkaYaefcl86bbxekaYaefaYaKfRbb86bbkaHclfhHaAclfhAaXclfhXaCclfhCalaecefge9hmbkdnamcaGTmbcbh8JindndnaYa8Jfg8KRbbg8Lc9:fPibebekdndndnaOa8Jcdtfydbgea8J9hmbdnaqmbcbh8FxdkdnazTmbcbh8Fa8JheinaqazaecdtgefydbfRbbce4a8FVceGh8FaQaefydbgea8J9hmbxikkcbh8Fa8JheinaqaefRbbce4a8FVceGh8FaQaecdtfydbgea8J9hmbxdkkaYaefRbbhexeka8JheindnaLaecdtg8AfgeclfydbgHaeydbgeSmbaHae9RhgaEaecitfhhaOa8AfhacbhKinahaKcitfydbgXhednindnaLaecdtgCfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheaaydbhAdninaOaeydbcdtfydbaASmeaecwfheaHcufgHTmdxbkkcbhexdkaQaCfydbgeaX9hmbkceheka8FaeVh8FaKcefgKag9hmbkkaQa8Afydbgea8J9hmbka8Lcia8FceGEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaOhHalhAindnaqaeydbfRbbceGTmbaYaHydbfcl86bbkaeclfheaHclfhHaAcufgAmbxdkkaqheaOhHalhAindnaeRbbceGTmbaYaHydbfcl86bbkaecefheaHclfhHaAcufgAmbkkaOhealhAaYhHindnaYaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaAcufgAmbkkamceGTmbaYhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbh8Mcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh8Nasc:Cefasyd;8egecdtfa8NBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Naialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhCxekcbhCawhecbhHindnaeIdbJbbbb9ETmbasaCcdtfaHBdbaCcefhCkaeclfheaDaHcefgH9hmbkcuaCal2gecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaCmbcbhCxekarcd4hgdnazTmbaCcdthhcbh8Fa8Phainaoaza8Fcdtfydbag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbxdkkaCcdthhcbh8Fa8Phainaoa8Fag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbkkcualc8S2gHalc;D;O;f8U0EgXcbyd1:H:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaHz:tjjjbhIcbh8RcbhgdnaCTmbcbh8MaXcbyd1:H:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaHz:tjjjb8AcuaCal2gecltgHaecFFFFb0Ecbyd1:H:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaHz:tjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:H:cjbHjjjjbbh8Masc:Cefasyd;8egHcdtfa8MBdbasaHcefBd;8ea8Mcbaez:tjjjb8AkdnadTmbcbhKabhHina8NaHclfydbg8Fcx2fgeIdba8NaHydbgacx2fgAIdbg8S:tgRa8NaHcwfydbghcx2fgXIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaXIdba8S:tg8XN:tg8Ya8YNa8WaXIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaOaacdtfydbgXc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaOa8Fcdtfydbg8Fc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaOahcdtfydbgac8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8MTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8MaXcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8Ma8Fcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8Maacltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaHcxfhHaKcifgKad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhHaOhXazhKaIhea8NhAindnaHaXydb9hmbaHh8FdnazTmbaKydbh8Fka80hRdnaqTmbJbbjZa80aqa8FfRbbclGEhRkaecxfg8Fa8FIdbJbbbbMUdbaeczfg8Fa8FIdbJbbbbMUdbaecCfg8Fa8FIdbJbbbbMUdbaeaRaecyfg8FIdbg8YNgRaeIdbMUdbaeclfgaaRaaIdbMUdbaecwfgaaRaaIdbMUdbaecKfgaaaIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgaaaIdbaRaAclfIdbg8XN:tUdbaecafgaaaIdbaRa8VN:tUdbaec8KfgaIdbh81a8Fa8YaRMUdbaaa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaXclfhXaKclfhKaec8SfheaAcxfhAalaHcefgH9hmbkkdnadTmbcbh8Aabhainaba8Acdtfh8FcbhHinaYa8FaHc:G:G:cjbfydbcdtfydbgAfRbbhedndnaYaaaHfydbgXfRbbgKc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaKcufcFeGce0mba5aXcdtfydbaA9hmekdnaecufcFeGce0mba8EaAcdtfydbaX9hmekJbbacJbbacJbbbZaecFeGceSEaKcFeGceSEhUdna8Na8FaHc:K:G:cjbfydbcdtfydbcx2fgeIdwa8NaXcx2fgKIdwg86:tg8Sa8NaAcx2fghIdwa86:tg8Xa8XNahIdbaKIdbg8U:tg80a80NahIdlaKIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaeIdba8U:tg83a80Na8VaeIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaOaXcdtfydbc8S2fgeaeIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaea8Wa8XaRa8XNg8SNMg83aeIdlMUdlaea8Ya81aRa81Ng8WNMg8YaeIdwMUdwaeaca8Va8SNMg8SaeIdxMUdxaeaZa8Wa8VNMgUaeIdzMUdzaea8:a8Xa8WNMg8WaeIdCMUdCaea87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaeIdKMUdKaea89a8XaRNMg8XaeId3MUd3aea85a81aRNMg81aeIdaMUdaaea88a86aRN:tgRaeId8KMUd8KaeaBaeIdyMUdyaIaOaAcdtfydbc8S2fgea80aeIdbMUdbaea83aeIdlMUdlaea8YaeIdwMUdwaea8SaeIdxMUdxaeaUaeIdzMUdzaea8WaeIdCMUdCaea8VaeIdKMUdKaea8XaeId3MUd3aea81aeIdaMUdaaeaRaeId8KMUd8KaeaBaeIdyMUdykaHclfgHcx9hmbkaacxfhaa8Acifg8Aad6mbkaCTmbcbhainJbbbbh80a8Nabaacdtfgeclfydbg8Fcx2fgHIdwa8Naeydbghcx2fgAIdwg8Z:tg8Va8VNaHIdbaAIdbg83:tg8Wa8WNaHIdlaAIdlg85:tg8Xa8XNMMg8Sa8Naecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8PahaC2g8JcdtfhHa8Pa8AaC2gDcdtfhAa8Pa8FaC2g8KcdtfhXa8Z:mh9ca85:mhJa83:mh9eascjdfheaChKJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aXIdbaHIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRa9ca8VNaJa8WNa8Ya9ea8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aHclfhHaXclfhXaAclfhAaeczfheaKcufgKmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Fc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8Jcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8Ra8Kcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8RaDcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbkaacifgaad6mbkkcbhAdndnamcwGgTmbJbbbbh8ScbhScbh9hcbh9ixekcbhSa3cbyd1:H:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ecua9ialabadaOz:fjjjbgXcltaXcjjjjiGEcbyd1:H:cjbHjjjjbbh9hasc:Cefasyd;8egecdtfa9hBdbasaecefBd;8ea9haXa9ia8Nalz:gjjjbJFFuuh8SaXTmba9hheaXhHinaeIdbgRa8Sa8SaR9EEh8SaeclfheaHcufgHmbkaXhSkdnalTmbaLclfheaLydbhXaYhHalhKcbhAincbaeydbg8FaX9RaHRbbcpeGEaAfhAaHcefhHaeclfhea8FhXaKcufgKmbkaAce4hAkcuadaA9Rcifg6cx2a6c;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ecua6cdta6cFFFFi0Ecbyd1:H:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ea3cbyd1:H:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ealcbyd1:H:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8eaxaxNayJbbjZamclGEgZaZN:vh87JbbbbhUdnadak9nmbdna6ci6mbaCclth9oa9kcwfh9pJbbbbh85JbbbbhUinascNefabadalaOz:cjjjbabh8Acbh9qcbh9rinaba9rcdtfhDcbheindnaOa8AaefydbgAcdtghfydbgXaOaDaec:W:G:cjbfydbcdtfydbgHcdtg8JfydbgKSmbaYaHfRbbgacv2aYaAfRbbg8FfRb;a:G:cjbg8La8Fcv2aafg8KRb;a:G:cjbg3VcFeGTmbdnaKaX9nmba8KRb;G:G:cjbcFeGmekdna8FcufcFeGce0mbaaTmba5ahfydbaH9hmekdna8FTmbaacufcFeGce0mba8Ea8JfydbaA9hmeka9ka9qcx2fgXaHaAa3cFeGgKEBdlaXaAaHaKEBdbaXaKa8LGcb9hBdwa9qcefh9qkaeclfgecx9hmbkdna9rcifg9rad9pmba8Acxfh8Aa9qcifa69nmekka9qTmdcbh8KinaIaOa9ka8Kcx2fghydbgKcdtgXfydbg8Ac8S2fgeIdwa8Nahydlg8Fcx2fgHIdwg8WNaeIdzaHIdbg8XNaeIdaMgRaRMMa8WNaeIdlaHIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8VdndnahydwgDmbJFFuuh86xekJbbbbJbbjZaIaOa8Fcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8NaKcx2fgHIdwg81NaeIdzaHIdbg80NaeIdaMgBaBMMa81NaeIdlaHIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNh86ka8VaRNhBdnaCTmbagaKc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8FaC2gacdtfhHa8RaKaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8Vxekaga8Fc8S2fgAIdwa8NaKcx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8RaacltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86dndndnaYaKfRbbc9:fPddbekaQaXfydbgXaKSmbaOa8Fcdtfydbh8Jindndna5aXcdtgafydbgecuSmbaOaecdtfydba8JSmekdna8EaafydbgecuSmbaOaecdtfydba8JSmeka8FhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkaBaR:lMhBaQaafydbgXaK9hmbkkaYa8FfRbbci9hmeaDTmeaQa8FcdtfydbgXa8FSmeindndna5aXcdtgafydbgecuSmbaOaecdtfydba8ASmekdna8EaafydbgecuSmbaOaecdtfydba8ASmekaKhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbka86aR:lMh86aQaafydbgXa8F9hmbxdkkdna8Ea5a5aXfydba8FSEaQaXfydbgacdtfydbgXcu9hmbaQa8FcdtfydbhXkagaac8S2fgAIdwa8NaXcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaXaC2g8AcdtfhHa8RaaaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8VxekagaXc8S2fgAIdwa8Naacx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8Ra8AcltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86kaha86aBa86aB9DgeEUdwahaKa8FaeaDcb9hGgeEBdlaha8FaKaeEBdba8Kcefg8Ka9q9hmbkascjdfcbcj;qbz:tjjjb8Aa9phea9qhHinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgAydbhXaAaHBdbaXaHfhHaeclfgecj;qb9hmbkcbhea9phHinascjdfaHydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba0aAcdtfaeBdbaHcxfhHa9qaecefge9hmbkadak9RgAci9Uh9sdnalTmbcbhea9mhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9ta9ncbalz:tjjjbh3aAcO9Uh9ua9sce4h9rcbh8Lcbh8Kdnina9ka0a8Kcdtfydbcx2fg8JIdwgRa879Emea8La9s9pmeJFFuuh8Vdna9ra9q9pmba9ka0a9rcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9u0mdkdna3aOa8JydlgDcdtg9vfg8AydbgAfg9wRbba3aOa8Jydbghcdtg9xfydbgefg9yRbbVmbaYahfRbbh9zdndnaLaecdtfgHclfydbgXaHydbgHSmbaXaH9RhXa8NaAcx2fh8Fa8Naecx2fhaaEaHcitfheindna9maeydbcdtfydbgHaASmba9maeclfydbcdtfydbgKaASmbaHaKSmba8NaKcx2fgKIdba8NaHcx2fgHIdbg8W:tgRaaIdlaHIdlg8X:tg80NaKIdla8X:tg8VaaIdba8W:tgBN:tg8YaRa8FIdla8X:tg86Na8Va8FIdba8W:tg8UN:tg8XNa8VaaIdwaHIdwg81:tg8ZNaKIdwa81:tg8Wa80N:tg80a8Va8FIdwa81:tg83Na8Wa86N:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaXcufgXmbkkdndndndna9zc9:fPdebdkahheina8AydbhAdndna5aecdtgHfydbgecuSmbaOaecdtfydbaASmekdna8EaHfydbgecuSmbaOaecdtfydbaASmekaDheka9maHfaeBdbaQaHfydbgeah9hmbxikkdna8Ea5a5a9xfydbaDSEaQa9xfydbghcdtfydbgecu9hmbaQa9vfydbheka9ma9xfaDBdbaehDka9mahcdtfaDBdbka9yce86bba9wce86bba8JIdwgRaUaUaR9DEhUa9tcefh9tcecda9zceSEa8Lfh8Lxeka9rcefh9rka8Kcefg8Ka9q9hmbkka9tTmddnalTmbcbh8Fcbhhindna9mahcdtgefydbgAahSmbaOaAcdtfydbh8AdnahaOaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya8MTmba8Ma8Acltfgea8MahcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxkaCTmbagaAc8S2fgeagahc8S2gDfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9oaA2haa8RhHaChXinaHaafgeaHa8FfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8JmbJbbbbJbbjZaIaDfgeIdygR:vaRJbbbb9BEaeIdwa8Na8Acx2fgHIdwgRNaeIdzaHIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaHIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85ka8Fa9ofh8Fahcefghal9hmbkcbhHa5heindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa5aXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkcbhHa8EheindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa8EaXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkka85aUaCEh85cbhHabhecbhAindnaOa9maeydbcdtfydbg8FcdtfydbgXaOa9maeclfydbcdtfydbgacdtfydbgKSmbaXaOa9maecwfydbcdtfydbg8AcdtfydbghSmbaKahSmbabaHcdtfgXa8FBdbaXcwfa8ABdbaXclfaaBdbaHcifhHkaecxfheaAcifgAad6mbkdndnaTmbaHhdxekdnaHak0mbaHhdxekdna8Sa859FmbaHhdxekJFFuuh8ScbhdabhecbhAindna9ha9iaeydbgXcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9AabadcdtfgKaXBdbaKclfa9A83dbaRa8Sa8SaR9EEh8SadcifhdkaecxfheaAcifgAaH6mbkkadak0mbxdkkascNefabadalaOz:cjjjbkdndnadak0mbadhaxekdnaTmbadhaxekdna8Sa879FmbadhaxekcehKina8SJbb;aZNgRa87aRa879DEh8WJbbbbhRdnaSTmba9hheaShHinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaHcufgHmbkkJFFuuh8ScbhaabhecbhHindna9ha9iaeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9AabaacdtfgXaABdbaXclfa9A83dba8Va8Sa8Sa8V9EEh8SaacifhakaecxfheaHcifgHad6mbkdnaKaaad9hVceGmbadhaxdkaRaUaUaR9DEhUaaak9nmecbhKaahda8Sa879FmbkkdnamcjjjjdGTmba9ncbalz:tjjjbh8AdnaaTmbabheaahHina8AaeydbgAfce86bba8AaOaAcdtfydbfce86bbaeclfheaHcufgHmbkkascNefabaaalaOz:cjjjbdndnalTmbcbhXindna8AaXfRbbTmbdnaYaXfRbbgecl0mbceaetcQGmekdnaOaXcdtg8FfydbgeaXSmba8NaXcx2fgHa8Naecx2fgeydwBdwaHae8Pdb83dbxekaIaXc8S2fgKIdygcacJL:3;rUNgRMh87aKIdwg9BaRMh8SaKIdlg9CaRMh8UaKIdbg9DaRMh81aKIdag9EaRa8NaXcx2fg8JIdwg88N:th8ZaKId3g9FaRa8JIdlg89N:th83aKIdKg9Ga8JIdbg8:aRN:th80JbbbbhnaKIdCg9HJbbbbMh85aKIdzg9IJbbbbMhBaKIdxg9JJbbbbMh86dndnaCTmbaXhAinJbbbba87agaAc8S2fgHIdygR:vaRJbbbb9BEhRa8RaAaC2cltfheaHIdaa87Na8ZMh8ZaHId3a87Na83Mh83aHIdKa87Na80Mh80aHIdCa87Na85Mh85aHIdza87NaBMhBaHIdxa87Na86Mh86aHIdwa87Na8SMh8SaHIdla87Na8UMh8UaHIdba87Na81Mh81aChHina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaHcufgHmbkaQaAcdtfydbgAaX9hmbka8MTmba8MaXcltfgeIdxhxaeIdwh9caeIdlhJaeIdbhRxekJbbbbhxJbbbbh9cJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83a9caRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vg9c:mhJdnJbbbbaRaRa81:vg9eN:ta86a9cN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80Nax:tMMa86:vhnka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:manNa8W:ma8ZanNa83aB:vMgBNa8V:maJanNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aLa8FfgeclfydbgHaeydbge9RhhaEaecitfh8FJbbbbhRdnaHaeSgDmbJbbbbhRa8FheahhAina8Naeclfydbcx2fgHIdwa88:tg8Va8VNaHIdba8::tg8Va8VNaHIdla89:tg8Va8VNMMg8Va8Naeydbcx2fgHIdwa88:tg8Wa8WNaHIdba8::tg8Wa8WNaHIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaKId8KhndnaDmbina8Na8Fclfydbcx2fgeIdba8Na8Fydbcx2fgHIdbg8W:tgRa89aHIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aHIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9Fmda8Fcwfh8FahcufghmbkkJbbbbJbbjZac:vacJbbbb9BEgRa9BaBNa9Ia87Na9EMg8Va8VMMaBNa9Ca85Na9HaBNa9FMg8Va8VMMa85Na9Da87Na9Ja85Na9GMg8Va8VMMa87NanMMM:lNaRa9Ba88Na9Ia8:Na9EMg8Va8VMMa88Na9Ca89Na9Ha88Na9FMg8Va8VMMa89Na9Da8:Na9Ja89Na9GMg8Va8VMMa8:NanMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaXcefgXal9hmbkdnaCmbcbhCxdkcbhXindna8AaXfRbbTmbaOaXcdtgefydbaX9hmbaYaXfhhaQaefh8Ja8NaXcx2fhAa8PaXaC2cdtfhDcbhEincuhLdnahRbbci9hmbaXhLa8JydbgeaXSmba8PaEcdtgHfhKaDaHfIdbhRaXhLinaLhHcuhLdnaKaeaC2cdtfIdbaR9CmbaHcuSmbaHhLagaec8S2fIdyagaHc8S2fIdy9ETmbaehLkaQaecdtfydbgeaX9hmbkka8PaEcdtfhKa8RaEcltfh8FaXheinaKaeaC2cdtfJbbbbJbbjZagaeaLaLcuSEgHc8S2fIdygR:vaRJbbbb9BEa8FaHaC2cltfgHIdwaAIdwNaHIdbaAIdbNaHIdlaAIdlNMMaHIdxMNUdbaQaecdtfydbgeaX9hmbkaEcefgEaC9hmbkkaXcefgXal9hmbxdkkaCmbcbhCkaiavaoarawaCala8Na8Pazasayasc1efaYa8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaaTmbabhecbhLinaYaeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna5aAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8EaOcdtfydbaASEhCkaeaQaCVaAVBdbaYaOfRbbc3th8Fcjjjj94hCcjjjj94hQdna5aOcdtfydbaHSmbcjjjj94cba8EaHcdtfydbaOSEhQkaKa8FaQVaOVBdbaYaHfRbbc3thOdna5aHcdtfydbaASmbcjjjj94cba8EaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaa6mbkkdnazTmbaaTmbaaheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPaZaU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd:m:H:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8Kjjjjbaak;Yieouabydlhvabydbclfcbaicdtz:tjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:H:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:tjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:H:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:tjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbclSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbclSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbclSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbclSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:g8Koque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:tjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:H:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgYavcFFFFi0Ecbyd1:H:cjbHjjjjbbgKBdCaqciBd2aqamcbyd1:H:cjbHjjjjbbgzBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxikkaKcFeaYz:tjjjb8AcbhPcbhvxdkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaKcFeaYz:tjjjbhravcufhocbhPcbhYindndndnaraiaYcdtgKfydbgAcm4aA7c:v;t;h;Ev2gvcs4av7aoGgHcdtfgXydbgOcuSmbcehvinaiaOcdtgOfydbaASmdaHavfhOavcefhvaraOaoGgHcdtfgXydbgOcu9hmbkkaXaYBdbaPhvaPcefhPxekazaOfydbhvkazaKfavBdbaYcefgYal9hmbkcuaPc8S2gOaPc;D;O;f8U0EhvkcbhXaqavcbyd1:H:cjbHjjjjbbgvBd3aqcvBd2avcbaOz:tjjjbhOdnadTmbaehiinaxaiclfydbgrcx2fgvIdbaxaiydbgocx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaocdtfydbgvazarcdtfydbgASavazaYcdtfydbgrSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOarc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiaXcifgXad6mbkkcbhAaqcuaPcdtgvaPcFFFFi0Egicbyd1:H:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd1:H:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:tjjjbhYdnalTmbazhHinJbbbbJbbjZaOaHydbgXc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaYaXcdtgvfgXydbcuSmbaiavfIdbaw9ETmekaXaABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaPmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaPcufgPmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd1:H:cjbHjjjjbbgHBdyaHcFeaiz:tjjjbhXdnadTmbavcufhrcbhPcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaYavcdtfydbhAdndnaYaOcdtfydbgvaYaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabaPcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavaPBdbaPcefhPkaxcifgxad6mbkaPci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd:m:H:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:H:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd1:H:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:H:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd:m:H:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk:WCoDud99vue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:tjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:H:cjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:H:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhCcbhXadhQcbhLinaeaCcufgiaeai9iEaPcefaeaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMgK:lJbbb9p9DTmbaK:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbh3cbh5indnaEaxa5cdtfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbaeaYSmbcehiinaEamaifaAGgmcdtfg8AydbgecuSmeaicefhiaeaY9hmbkka8AaYBdba3aecuSfh3a5cefg5ad9hmbxdkkazcFeasz:tjjjb8Acbh3kdnaQ:ZgKaH:taD:YgOaC:Y:tg8ENaX:Zg8Fa3:Zga:tNa8FaH:taOaP:Y:tghNaaaK:tNMggJbbbb9BmbaKa8F:taha8EaaaH:tNNNag:vaOMhOkaPaDa3ar0giEhPaXa3aiEhXdna3arSmbaDaCaiEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPaCfcd9Theka3aQaiEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekcbhiawakcbyd1:H:cjbHjjjjbbg5BdKawclBd2aPcuf:YhKdndnadTmbaqhiaxheadhmindndnaiIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbhDcbh3indndndnaEaxa3cdtgCfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbcehiinaxaecdtgefydbaYSmdamaifheaicefhiaEaeaAGgmcdtfg8Aydbgecu9hmbkka8Aa3BdbaDhiaDcefhDxeka5aefydbhika5aCfaiBdba3cefg3ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:tjjjb8AcbhDcbhekawaecbyd1:H:cjbHjjjjbbgeBd3awcvBd2aecbaiz:tjjjbh8Aavcd4hxdnadTmbdnalTmbaxcdthEa5hYaqhealhmadhAina8AaYydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaYclfhYaecxfheamaEfhmaAcufgAmbxdkka5hmaqheadhYina8Aamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaYcufgYmbkkdnaDTmba8AhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhYawcuaDcdtgCaDcFFFFi0Egicbyd1:H:cjbHjjjjbbgeBdaawcoBd2awaicbyd1:H:cjbHjjjjbbgEBd8KaecFeaCz:tjjjbh3dnadTmbaoJbbjZJbbjZaK:vaPceSENgOaONhKaxcdthxalheinaKaec;8:G:cjbalEgmIdwa8Aa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna3aAcdtgifgmydbcuSmbaEaifIdbaO9ETmekamaYBdbaEaifaOUdbka5clfh5aqcxfhqaeaxfheadaYcefgY9hmbkkaba3aCzMjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd:m:H:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:tjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:tjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd1:H:cjbHjjjjbbgvBdxavcFeaoz:tjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd:m:H:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd:q:H:cjbgeabcifc98GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:H:cjbgeabcrfc94GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:q:H:cjbge9Rcifc98GaefgbBd:q:H:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk:Kedbcj:Gdk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1:Hdkxebbbdbbb:G:qbb`,t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n,r=WebAssembly.instantiate(i(e),{}).then(function(e){n=e.instance,n.exports.__wasm_call_ctors()});function i(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function a(e){if(!e)throw Error(`Assertion failed`)}function o(e){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}function s(e,t,r,i){var a=n.exports.sbrk,s=a(r*4),c=a(r*i*4),l=new Uint8Array(n.exports.memory.buffer);l.set(o(t),c),e(s,c,r,i*4),l=new Uint8Array(n.exports.memory.buffer);var u=new Uint32Array(r);return new Uint8Array(u.buffer).set(l.subarray(s,s+r*4)),a(s-a(0)),u}function c(e,t,r){var i=n.exports.sbrk,a=i(t.length*4),s=i(r*4),c=new Uint8Array(n.exports.memory.buffer),l=o(t);c.set(l,a);var u=e(s,a,t.length,r);c=new Uint8Array(n.exports.memory.buffer);var d=new Uint32Array(r);new Uint8Array(d.buffer).set(c.subarray(s,s+r*4)),i(a-i(0));for(var f=0;f<t.length;++f)t[f]=d[t[f]];return[d,u]}function l(e){for(var t=0,n=0;n<e.length;++n){var r=e[n];t=t<r?r:t}return t}function u(e,t,r,i,a,s,c,l,u){var d=n.exports.sbrk,f=d(4),p=d(r*4),m=d(a*s),h=d(r*4),g=new Uint8Array(n.exports.memory.buffer);g.set(o(i),m),g.set(o(t),h);var _=e(p,h,r,m,a,s,c,l,u,f);g=new Uint8Array(n.exports.memory.buffer);var v=new Uint32Array(_);o(v).set(g.subarray(p,p+_*4));var y=new Float32Array(1);return o(y).set(g.subarray(f,f+4)),d(f-d(0)),[v,y[0]]}function d(e,t,r,i,a,s,c,l,u,d,f,p,m){var h=n.exports.sbrk,g=h(4),_=h(r*4),v=h(a*s),y=h(a*l),b=h(u.length*4),x=h(r*4),S=d?h(a):0,C=new Uint8Array(n.exports.memory.buffer);C.set(o(i),v),C.set(o(c),y),C.set(o(u),b),C.set(o(t),x),d&&C.set(o(d),S);var w=e(_,x,r,v,a,s,y,l,b,u.length,S,f,p,m,g);C=new Uint8Array(n.exports.memory.buffer);var T=new Uint32Array(w);o(T).set(C.subarray(_,_+w*4));var E=new Float32Array(1);return o(E).set(C.subarray(g,g+4)),h(g-h(0)),[T,E[0]]}function f(e,t,r,i,a,s,c,l,u,d,f,p,m){var h=n.exports.sbrk,g=h(4),_=h(a*s),v=h(a*l),y=h(u.length*4),b=h(r*4),x=d?h(a):0,S=new Uint8Array(n.exports.memory.buffer);S.set(o(i),_),S.set(o(c),v),S.set(o(u),y),S.set(o(t),b),d&&S.set(o(d),x);var C=e(b,r,_,a,s,v,l,y,u.length,x,f,p,m,g);S=new Uint8Array(n.exports.memory.buffer),o(t).set(S.subarray(b,b+C*4)),o(i).set(S.subarray(_,_+a*s)),o(c).set(S.subarray(v,v+a*l));var w=new Float32Array(1);return o(w).set(S.subarray(g,g+4)),h(g-h(0)),[C,w[0]]}function p(e,t,r,i){var a=n.exports.sbrk,s=a(r*i);new Uint8Array(n.exports.memory.buffer).set(o(t),s);var c=e(s,r,i);return a(s-a(0)),c}function m(e,t,r,i,a,s,c,l){var u=n.exports.sbrk,d=u(l*4),f=u(r*i),p=a?u(r*s):0,m=new Uint8Array(n.exports.memory.buffer);m.set(o(t),f),a&&m.set(o(a),p);var h=e(d,f,r,i,p,s,c,l);m=new Uint8Array(n.exports.memory.buffer);var g=new Uint32Array(h);return o(g).set(m.subarray(d,d+h*4)),u(d-u(0)),g}function h(e,t,r,i,a,s,c,l,u){var d=n.exports.sbrk,f=d(4),p=d(r*4),m=d(a*s),h=d(r*4),g=c?d(a):0,_=new Uint8Array(n.exports.memory.buffer);_.set(o(i),m),_.set(o(t),h),c&&_.set(o(c),g);var v=e(p,h,r,m,a,s,g,l,u,f);_=new Uint8Array(n.exports.memory.buffer);var y=new Uint32Array(v);o(y).set(_.subarray(p,p+v*4));var b=new Float32Array(1);return o(b).set(_.subarray(f,f+4)),d(f-d(0)),[y,b[0]]}function g(e,t,r,i,a,s,c){var l=n.exports.sbrk,u=l(r*4),d=l(a*s),f=l(r*4),p=new Uint8Array(n.exports.memory.buffer);p.set(o(i),d),p.set(o(t),f);var m=e(u,f,r,d,a,s,c);p=new Uint8Array(n.exports.memory.buffer);var h=new Uint32Array(m);return o(h).set(p.subarray(u,u+m*4)),l(u-l(0)),h}var _={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,_InternalDebug:1<<30};return{ready:r,supported:!0,compactMesh:function(e){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0);var t=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),r=c(n.exports.meshopt_optimizeVertexFetchRemap,t,l(e)+1);if(e!==t)for(var i=0;i<t.length;++i)e[i]=t[i];return r},generatePositionRemap:function(e,t){return a(e instanceof Float32Array),a(e.length%t==0),a(t>=3),s(n.exports.meshopt_generatePositionRemap,e,e.length/t,t)},simplify:function(e,t,r,i,o,s){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i>=0&&i<=e.length),a(i%3==0),a(o>=0);for(var c=0,l=0;l<(s?s.length:0);++l)a(s[l]in _),c|=_[s[l]];var d=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),f=u(n.exports.meshopt_simplify,d,e.length,t,t.length/r,r*4,i,o,c);return f[0]=e instanceof Uint32Array?f[0]:new e.constructor(f[0]),f},simplifyWithAttributes:function(e,t,r,i,o,s,c,l,u,f){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i instanceof Float32Array),a(i.length==o*(t.length/r)),a(o>=0),a(c==null||c instanceof Uint8Array),a(c==null||c.length==t.length/r),a(l>=0&&l<=e.length),a(l%3==0),a(u>=0),a(Array.isArray(s)),a(o>=s.length),a(s.length<=32);for(var p=0;p<s.length;++p)a(s[p]>=0);for(var m=0,p=0;p<(f?f.length:0);++p)a(f[p]in _),m|=_[f[p]];var h=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),g=d(n.exports.meshopt_simplifyWithAttributes,h,e.length,t,t.length/r,r*4,i,o*4,new Float32Array(s),c,l,u,m);return g[0]=e instanceof Uint32Array?g[0]:new e.constructor(g[0]),g},simplifyWithUpdate:function(e,t,r,i,o,s,c,l,u,d){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i instanceof Float32Array),a(i.length==o*(t.length/r)),a(o>=0),a(c==null||c instanceof Uint8Array),a(c==null||c.length==t.length/r),a(l>=0&&l<=e.length),a(l%3==0),a(u>=0),a(Array.isArray(s)),a(o>=s.length),a(s.length<=32);for(var p=0;p<s.length;++p)a(s[p]>=0);for(var m=0,p=0;p<(d?d.length:0);++p)a(d[p]in _),m|=_[d[p]];var h=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),g=f(n.exports.meshopt_simplifyWithUpdate,h,e.length,t,t.length/r,r*4,i,o*4,new Float32Array(s),c,l,u,m);if(e!==h)for(var p=0;p<g[0];++p)e[p]=h[p];return g},getScale:function(e,t){return a(e instanceof Float32Array),a(e.length%t==0),a(t>=3),p(n.exports.meshopt_simplifyScale,e,e.length/t,t*4)},simplifyPoints:function(e,t,r,i,o,s){return a(e instanceof Float32Array),a(e.length%t==0),a(t>=3),a(r>=0&&r<=e.length/t),i?(a(i instanceof Float32Array),a(i.length%o==0),a(o>=3),a(e.length/t==i.length/o),m(n.exports.meshopt_simplifyPoints,e,e.length/t,t*4,i,o*4,s||0,r)):m(n.exports.meshopt_simplifyPoints,e,e.length/t,t*4,void 0,0,0,r)},simplifySloppy:function(e,t,r,i,o,s){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i==null||i instanceof Uint8Array),a(i==null||i.length==t.length/r),a(o>=0&&o<=e.length),a(o%3==0),a(s>=0);var c=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),l=h(n.exports.meshopt_simplifySloppy,c,e.length,t,t.length/r,r*4,i,o,s);return l[0]=e instanceof Uint32Array?l[0]:new e.constructor(l[0]),l},simplifyPrune:function(e,t,r,i){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i>=0);var o=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),s=g(n.exports.meshopt_simplifyPrune,o,e.length,t,t.length/r,r*4,i);return s=e instanceof Uint32Array?s:new e.constructor(s),s}}})(),Ew=.35,Dw=3,Ow=.1,kw=500,Aw=256,jw=[.12,.12,.12,.45,.45,.45],Mw=[.2,.2,.2,1.5,1.5],Nw=.08,Pw=.5;function Fw(e){return!(!e||!e.visible||e.alphaTest>0||e.polygonOffset||e.transparent&&(e.map||e.alphaMap||e.opacity<Ew))}function Iw(e){let t=e;if(!t.isMeshStandardMaterial||!t.map?.image||t.vertexColors||t.transparent||t.alphaMap)return null;let n=[t.map,t.normalMap,t.roughnessMap,t.metalnessMap,t.aoMap,t.emissiveMap];return n.some(e=>e&&e.channel!==0)?null:[...n.map(e=>e?.uuid??`-`),t.color.getHexString(),t.roughness,t.metalness,t.emissive.getHexString(),t.side].join(`|`)}function Lw(e){let t=e.image,n=t?.width??0,r=t?.height??0;if(!t||!(n>0)||!(r>0))return null;if(t.data)return t.data.length===n*r*4&&(t.data instanceof Uint8Array||t.data instanceof Uint8ClampedArray)?{dados:t.data,largura:n,altura:r}:null;try{let t=Math.min(1,Aw/Math.max(n,r)),i=Math.max(1,Math.round(n*t)),a=Math.max(1,Math.round(r*t)),o=document.createElement(`canvas`);o.width=i,o.height=a;let s=o.getContext(`2d`,{willReadFrequently:!0});return s?(s.drawImage(e.image,0,0,i,a),{dados:s.getImageData(0,0,i,a).data,largura:i,altura:a}):null}catch{return null}}var Rw=Float32Array.from({length:256},(e,t)=>{let n=t/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4});function zw(e){let t=[];return e.traverseVisible(e=>{let n=e;if(!n.isMesh||!n.geometry?.getAttribute(`position`))return;let r=n.geometry.index?.count??n.geometry.getAttribute(`position`).count;if(Array.isArray(n.material))for(let e of n.geometry.groups){let i=n.material[e.materialIndex??0];Fw(i)&&t.push({malha:n,material:i,inicio:e.start,quantos:Math.min(e.count,r-e.start)})}else Fw(n.material)&&t.push({malha:n,material:n.material,inicio:0,quantos:r})}),t}function Bw(e){let t=e.malha.isInstancedMesh?e.malha.count:1;return e.quantos/3*t}function Vw(e){let t=e.reduce((e,t)=>e+Bw(t),0),n=new Map;for(let t of e){let e=t.malha.geometry.getAttribute(`uv`)&&Iw(t.material)||``,r=n.get(e);r?r.push(t):n.set(e,[t])}let r=e=>e.reduce((e,t)=>e+Bw(t),0),i=[...n].filter(([e,n])=>e!==``&&r(n)>=Math.max(kw,t*Ow)).sort((e,t)=>r(t[1])-r(e[1])).slice(0,Dw),a=new Map(i),o=[...n].filter(([e])=>!a.has(e)).flatMap(([,e])=>e);return o.length>0&&a.set(``,o),a}async function Hw(e,t,n,r){let i=new C().copy(e.matrixWorld).invert(),a=new Map,o=[],s=[],c=[],l=[],u=[],d=new C,f=new C,p=new E,m=new W,h=new W,g=new W,_=new Zt,v=new w(1,1,1),y=new w;for(let{malha:e,material:b,inicio:x,quantos:S}of t){let t=e.geometry,C=t.getAttribute(`position`),T=t.getAttribute(`normal`),E=!n&&b.vertexColors?t.getAttribute(`color`):void 0,D=b.map??null,O=n?t.getAttribute(`uv`):D?t.getAttribute(D.channel?`uv${D.channel}`:`uv`):void 0,k=null;!n&&D&&O&&(a.has(D)||(D.matrixAutoUpdate&&D.updateMatrix(),a.set(D,Lw(D))),k=a.get(D)??null);let A=D?.colorSpace===M,j=e.isSkinnedMesh?e:null,N=e.isInstancedMesh?e:null,P=b.metalnessMap?0:Math.max(0,Math.min(1,b.metalness??0)),F=new w().copy(b.color??v).multiplyScalar(1-Pw*P),I=t.index;for(let t=0;t<(N?.count??1);t++){d.multiplyMatrices(i,e.matrixWorld),N&&(N.getMatrixAt(t,f),d.multiply(f)),p.getNormalMatrix(d);let a=d.determinant()<0,v=new Int32Array(C.count).fill(-1),b=t=>{if(v[t]>=0)return v[t];e.getVertexPosition(t,m),T?(h.fromBufferAttribute(T,t),j&&(g.fromBufferAttribute(C,t).addScaledVector(h,.001),h.fromBufferAttribute(C,t),j.applyBoneTransform(t,g),j.applyBoneTransform(t,h),h.subVectors(g,h)),h.applyMatrix3(p).normalize()):h.set(0,1,0),m.applyMatrix4(d);let r=o.length/3;if(o.push(m.x,m.y,m.z),s.push(h.x,h.y,h.z),v[t]=r,n)return O?c.push(O.getX(t),O.getY(t)):c.push(0,0),r;if(y.copy(F),E&&(y.r*=E.getX(t),y.g*=E.getY(t),y.b*=E.getZ(t)),k&&D&&O){D.transformUv(_.set(O.getX(t),O.getY(t)));let e=Math.max(0,Math.min(k.largura-1,Math.floor(_.x*k.largura))),n=(Math.max(0,Math.min(k.altura-1,Math.floor(_.y*k.altura)))*k.largura+e)*4,r=k.dados;y.r*=A?Rw[r[n]]:r[n]/255,y.g*=A?Rw[r[n+1]]:r[n+1]/255,y.b*=A?Rw[r[n+2]]:r[n+2]/255}return l.push(y.r,y.g,y.b),r};for(let e=x,t=0;e+2<x+S;e+=3,t++){let n=b(I?I.getX(e):e),i=b(I?I.getX(e+1):e+1),o=b(I?I.getX(e+2):e+2);a?u.push(n,o,i):u.push(n,i,o),(t&255)==255&&r.acabou&&await r.descansar()}}}return{posicao:Float32Array.from(o),normal:Float32Array.from(s),uv:n?Float32Array.from(c):null,cor:n?null:Float32Array.from(l),indice:Uint32Array.from(u)}}var Uw=new Map,Ww=8;function Gw(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e[n],16777619);return t>>>0}async function Kw(e,t,n,r){if(!e.uv||!r)return qw(e,t,n);let i=[r,e.posicao.length,e.indice.length,Gw(e.indice),...t.map(Math.round)].join(`/`),a=Uw.get(i);return a||(a=await qw(e,t,n),Uw.set(i,a),Uw.size>Ww&&Uw.delete(Uw.keys().next().value)),a}async function qw(e,t,n){let r=e.posicao.length/3,i=[],a=e.indice,o=null,s=e.uv?2:3,c=e.uv??e.cor;for(let l of t){let t=Math.max(1,Math.round(l))*3;if(a.length>t&&Tw.supported){if(await Tw.ready,!o){o=new Float32Array(r*(3+s));for(let t=0;t<r;t++){for(let n=0;n<3;n++)o[t*(3+s)+n]=e.normal[t*3+n];for(let e=0;e<s;e++)o[t*(3+s)+3+e]=c[t*s+e]}}await n.descansar();let[i]=Tw.simplifyWithAttributes(a,e.posicao,3,o,3+s,e.uv?Mw:jw,null,t,Nw,[`Prune`,`Permissive`]);!e.uv&&i.length>t*1.6&&(i=Tw.simplifySloppy(a,e.posicao,3,null,t,1)[0]),a=i}i.push(a)}return i}async function Jw(e,t,n=new ww,r=``){let i=e.posicao.length/3,a=await Kw(e,t,n,r),o=new Int32Array(i).fill(-1),s=[],c=new Map;for(let e of a){if(c.has(e))continue;let t=new Uint32Array(e.length);for(let n=0;n<e.length;n++){let r=e[n];o[r]<0&&(o[r]=s.length,s.push(r)),t[n]=o[r]}c.set(e,t)}let l=(e,t)=>{let n=new Float32Array(s.length*t);for(let r=0;r<s.length;r++)for(let i=0;i<t;i++)n[r*t+i]=e[s[r]*t+i];return n},u=a.map(e=>c.get(e));return{posicao:l(e.posicao,3),normal:l(e.normal,3),uv:e.uv?l(e.uv,2):null,cor:e.cor?l(e.cor,3):null,indice:u[0]??new Uint32Array,niveis:u}}async function Yw(e,t){let n=new ww(t.pausa??Cw);e.updateWorldMatrix(!0,!0);let r=Vw(zw(e)),i=[];for(let[t,a]of r){let r=t!==``;i.push({chave:t,material:r?a[0].material:null,malha:await Hw(e,a,r,n)})}let a=i.reduce((e,t)=>e+t.malha.indice.length/3,0),o=[];for(let{chave:e,material:r,malha:s}of i){if(s.indice.length===0)continue;let i=s.indice.length/3/a,c=await Jw(s,t.triangulos.map(e=>e*i),n,e);o.push({material:r,chaveMaterial:e,posicao:c.posicao,normal:c.normal,uv:c.uv,cor:c.cor,niveis:c.niveis})}return{partes:o}}function Xw(e,t){return e.partes.reduce((e,n)=>e+(n.niveis[Math.min(t,n.niveis.length-1)]?.length??0)/3,0)}function Zw(e){return{position:new Xt(e.posicao,3),normal:new Xt(e.normal,3),...e.uv?{uv:new Xt(e.uv,2)}:{},...e.cor?{color:new Xt(e.cor,3)}:{}}}function Qw(e){return e.tipo===`moto`&&!fC?``:e.cor}function $w(e){return e.tipo===`moto`?`${e.tipo}|${Qw(e)}|${e.pose}|${+!!e.condutor}`:`${e.tipo}|${e.cor}`}function eT(e,t){let n=new Map;for(let{tipo:r,cor:i}of e){let e={tipo:r,cor:i,pose:`andando`,condutor:t},a=$w(e),o=n.get(a);o?o.n++:n.set(a,{a:e,n:1})}let r=[...n.values()].sort((e,t)=>t.n-e.n).map(e=>e.a),i=r.filter(e=>e.tipo===`moto`);return[...r,...i.map(e=>({...e,pose:`desligada`})),...i.map(e=>({...e,pose:`parada`}))]}var tT={moto:[26e3,13e3,7e3,3500],car:[9e3,4e3,1800,900],picape:[1e4,4500,2e3,1e3],caminhao:[12e3,5500,2400,1200]},nT=7e5,rT={andando:{n:20,dt:.1,quadro:{velocidadeMs:8,ligado:!0}},parada:{n:24,dt:.1,quadro:{velocidadeMs:0,ligado:!0}},desligada:{n:120,dt:.2,quadro:{velocidadeMs:0,ligado:!1}}},iT=3e4,aT=6e5,oT=2e4,sT=24,cT=12e4,lT=2,uT=new Map,dT=new Map,fT=new Map,pT=0,mT=null;function hT(e){for(let[t,n]of uT){if(uT.size<=e)return;n.usos>0||(uT.delete(t),n.soltar())}}function gT(){hT(0);for(let[e,t]of fT)t.assado.usos>0||(fT.delete(e),t.assado.soltar())}function _T(e,t){t.usos--,t.usos<=0&&t.malha.provisoria&&fT.get(e)?.assado!==t&&t.soltar()}function vT(e){let t=$w(e),n=uT.get(t);if(n)return Promise.resolve(n);let r=fT.get(t);if(r&&performance.now()<r.ate)return Promise.resolve(r.assado);let i=dT.get(t);return i||(i=bT(e).then(e=>{let n={malha:e.malha,usos:0,soltar:e.soltar},r=fT.get(t)?.assado;return e.malha.provisoria?fT.set(t,{assado:n,ate:performance.now()+oT}):(fT.delete(t),uT.set(t,n),hT(sT)),r&&r.usos<=0&&r.soltar(),n}).finally(()=>dT.delete(t)),dT.set(t,i)),i}async function yT(e){for(let t of e)await vT(t).catch(()=>void 0)}async function bT(e,t=Cw){let n=xC(e.tipo,{cor:lw(e.tipo,e.cor),qualidade:dC.veiculo,qualidadeCondutor:dC.condutor,condutor:e.condutor,reserva:!1,id:`lote`},{reserva:null}),r=!1,i=[n.veiculo.pronto,n.condutor?.pronto].filter(e=>e instanceof Promise),a={ok:null};Promise.allSettled(i).then(e=>{a.ok=e.every(e=>e.status===`fulfilled`&&e.value!==!1)});try{let i;await Promise.race([n.arquivosProntos(),new Promise(e=>i=setTimeout(e,iT))]),clearTimeout(i);let o=new ww(t);await o.descansar();let s=a.ok!==!0;kl(n.veiculo)&&n.veiculo.definirDistanciaCamera(4),n.definirEstado(e.pose===`desligada`?`desligado`:`normal`);let{n:c,dt:l,quadro:u}=rT[e.tipo===`moto`?e.pose:`andando`],d={...u,velocidadeFisicaMs:u.velocidadeMs,inclinacaoRad:0,estercoRad:0,dt:l};for(let e=0;e<c;e++)n.animar(d),o.acabou&&await o.descansar();let f=await Yw(n.raiz,{triangulos:tT[e.tipo],pausa:t});return s&&(f.provisoria=!0),r=f.partes.some(e=>e.material!==null),{malha:f,soltar:()=>r&&n.dispose()}}finally{r||n.dispose()}}function xT(){let e=[[0,1.1,.3],[-.62,-.9,.5],[0,-.45,.5],[.62,-.9,.5]],t=[],n=(...e)=>e.forEach(e=>t.push(...e)),r=e.map(([e,t,n])=>[e,n,t]),i=e.map(([e,t])=>[e,.05,t]);n(r[0],r[2],r[1]),n(r[0],r[3],r[2]);for(let e=0;e<4;e++){let t=(e+1)%4;n(r[e],r[t],i[t]),n(r[e],i[t],i[e])}let a=new on;a.setAttribute(`position`,new Xt(new Float32Array(t),3)),a.computeVertexNormals();let o=new Float32Array(t.length);for(let e=0;e<o.length;e+=3)o.set([0,.178,.127],e);return a.setAttribute(`color`,new Xt(o,3)),a}var ST=32,CT=class e{raiz=new He;materiais;lotes=new Map;copias=new Map;comTextura=new Map;enviadas=new WeakSet;seta;o;setaDepoisMs;novaTentativaMs;assando=!1;descartada=!1;nivel=0;semMalhaDesde=null;relogioDaSeta=null;m=new C;pos=new W;esc=new W;qY=new U;qZ=new U;static EIXO_Y=new W(0,1,0);static EIXO_Z=new W(0,0,1);constructor(e={}){this.o=e,this.setaDepoisMs=e.setaDepoisMs??1500,this.novaTentativaMs=e.novaTentativaMs??3e4,this.raiz.name=`frotaEmLote`,this.materiais={normal:new z({vertexColors:!0,roughness:.6,metalness:.08}),fantasma:new z({vertexColors:!0,roughness:.9,metalness:0,transparent:!0,opacity:.45,depthWrite:!1})},this.seta={geometrias:[xT()],materiais:this.materiais},pT++,mT&&clearTimeout(mT),mT=null;for(let e of[!1,!0])this.copiasDe(`seta`,[this.seta],e).raiz.visible=!1}pronta(e){return this.lotes.get($w(e))?.fase===`pronto`}pendentes(){let e=0;for(let t of this.lotes.values())t.fase!==`pronto`&&t.fase!==`falhou`&&t.esperando>0&&e++;return e}naPlaca(){for(let e of this.emPreparo())if(e.fase===`compilar`||e.fase===`compilando`||e.fase===`texturas`)return!0;return!1}trabalhando(){return this.assando||this.naPlaca()}comandos(){let e=0;for(let t of this.copias.values())t.raiz.visible&&(e+=t.malhas.length);return e}etapas(){return[...this.lotes.values()].map(e=>`${e.chave}:${e.fase}${e.assado?.malha.provisoria?`(provisória)`:``}${e.substituto?`→${e.substituto.fase}`:``}`).join(` `)}nivelAtual(){return this.nivel}preparar(e){let t=this.loteDe(e);t.adiantada||(t.adiantada=!0,this.seguir())}desenhar(t,n=nT){if(this.descartada)return;this.concluirTrocas();for(let e of this.copias.values())e.n=0;for(let e of this.lotes.values())e.esperando=0;let r=[0,0,0,0];for(let e of t){let{triangulos:t}=this.loteDe(e.aparencia);for(let e=0;e<r.length;e++)r[e]+=t[Math.min(e,t.length-1)]}this.nivel=Sw(r,this.nivel,n);let i=performance.now(),a=!1;for(let n of t){let t=this.loteDe(n.aparencia);t.esperando++;let r=this.parecidoPronto(t);if(!r&&(a=!0,this.semMalhaDesde??=i,t.fase!==`falhou`&&i-this.semMalhaDesde<this.setaDepoisMs))continue;let o=r?this.copiasDe(r.chave,r.partes,n.fantasma):this.copiasDe(`seta`,[this.seta],n.fantasma);this.qY.setFromAxisAngle(e.EIXO_Y,n.rotacaoY),n.inclinacaoRad!==0&&this.qY.multiply(this.qZ.setFromAxisAngle(e.EIXO_Z,n.inclinacaoRad)),this.m.compose(this.pos.set(n.x,n.y??0,n.z),this.qY,this.esc.setScalar(n.escala)).toArray(o.matrizes.array,o.n++*16)}a||(this.semMalhaDesde=null),this.marcarSeta(a,i);for(let e of this.copias.values()){e.raiz.visible=e.n>0;for(let t of e.malhas)t.count=e.n;if(e.raiz.visible){e.matrizes.needsUpdate=!0;for(let t of e.malhas){let e=t.userData.geometrias;t.geometry=e[Math.min(this.nivel,e.length-1)]}}}this.seguir()}passoDaPlaca(e,t,n){if(!this.descartada)for(let r of this.emPreparo()){if(r.fase===`compilar`){r.fase=`compilando`;let{raiz:i}=this.copiasDe(r.chave,r.partes,!1),a=()=>{this.descartada||r.fase!==`compilando`||(r.fase=`texturas`,this.o.aoMudar?.())};e.compileAsync(i,t,n).then(a,a);return}if(r.fase===`texturas`){for(let t=0;t<lT;){let n=r.texturas.pop();if(!n)break;this.enviadas.has(n)||(e.initTexture(n),this.enviadas.add(n),t++)}r.texturas.length===0&&(r.fase=`pronto`),this.o.aoMudar?.();return}}}parecidoPronto(e){if(e.fase===`pronto`)return e;let{tipo:t,condutor:n}=e.aparencia,r=Qw(e.aparencia),i=null;for(let e of this.lotes.values())if(e.fase===`pronto`&&e.aparencia.tipo===t&&Qw(e.aparencia)===r){if(e.aparencia.condutor===n)return e;i??=e}return i}marcarSeta(e,t){if(!e||this.semMalhaDesde===null){this.relogioDaSeta&&clearTimeout(this.relogioDaSeta),this.relogioDaSeta=null;return}let n=this.setaDepoisMs-(t-this.semMalhaDesde);n<=0||this.relogioDaSeta||(this.relogioDaSeta=setTimeout(()=>{this.relogioDaSeta=null,this.o.aoMudar?.()},n+20))}loteDe(e){let t=$w(e),n=this.lotes.get(t);if(!n){n=this.novoLote(t,e),this.lotes.set(t,n);let r=this.o.assar?void 0:uT.get(t);r&&this.receber(n,r)}return n}novoLote(e,t){return{chave:e,aparencia:t,fase:`falta`,assado:null,partes:[],triangulos:tT[t.tipo],texturas:[],esperando:0,adiantada:!1,refazer:!1,tentativas:0,relogio:null,substituto:null}}*emPreparo(){for(let e of this.lotes.values())yield e,e.substituto&&(yield e.substituto)}tentarDeNovo(e){if(this.descartada||e.relogio)return;let t=Math.min(aT,this.novaTentativaMs*2**e.tentativas);e.tentativas++,e.relogio=setTimeout(()=>{e.relogio=null,!this.descartada&&(e.refazer=!0,this.seguir())},t)}receberDeNovo(e,t){if(t.malha.provisoria||t.malha.partes.length===0){this.tentarDeNovo(e);return}if(e.tentativas=0,!e.assado||e.fase===`falhou`){this.receber(e,t);return}let n=this.novoLote(`${e.chave}~nova`,e.aparencia);this.receber(n,t),e.substituto=n}concluirTrocas(){for(let e of this.lotes.values()){let t=e.substituto;if(!(!t||t.fase!==`pronto`)){for(let n of[e.chave,t.chave])for(let e of[`n`,`f`]){let t=this.copias.get(`${n}|${e}`);t&&(this.descartarCopias(t),this.copias.delete(`${n}|${e}`))}for(let t of e.partes)for(let e of t.geometrias)e.dispose();e.assado&&_T(e.chave,e.assado),e.assado=t.assado,e.partes=t.partes,e.triangulos=t.triangulos,e.texturas=[],e.substituto=null}}}receber(e,t){t.usos++,e.assado=t;let n=new Set;e.partes=t.malha.partes.map(e=>{let t=Object.entries(Zw(e)),r=e.niveis.map(e=>{let n=new on;for(let[e,r]of t)n.setAttribute(e,r);return n.setIndex(new Xt(e,1)),n});if(e.material)for(let t of Object.values(e.material))t instanceof Bt&&t.image&&n.add(t);return{geometrias:r,materiais:e.material?this.materiaisDe(e.chaveMaterial,e.material):this.materiais}}),e.triangulos=[0,1,2,3].map(e=>Xw(t.malha,e)),e.texturas=[...n],e.fase=this.o.comPlaca?.()?`compilar`:`pronto`}materiaisDe(e,t){let n=this.comTextura.get(e);if(!n){let r=t.clone();r.name=`lote:${t.name}`,r.transparent=!1,r.opacity=1,r.blending=0,r.forceSinglePass=!0;let i=r.clone();i.transparent=!0,i.blending=1,i.opacity=.42,n={normal:r,fantasma:i},this.comTextura.set(e,n)}return n}copiasDe(e,t,n){let r=`${e}|${n?`f`:`n`}`,i=this.copias.get(r);if(i&&i.n<i.matrizes.count)return i;let a=i?i.matrizes.count*2:ST,o=new Kt(new Float32Array(a*16),16);o.setUsage(cn);let s=new He,c={raiz:s,malhas:t.map((e,t)=>{let i=new Vt(e.geometrias[Math.min(this.nivel,e.geometrias.length-1)],n?e.materiais.fantasma:e.materiais.normal,0);return i.name=t===0?`lote:${r}`:`lote:${r}:${t}`,i.instanceMatrix=o,i.userData.geometrias=e.geometrias,i.frustumCulled=!1,i.renderOrder=n?3:0,s.add(i),i}),matrizes:o,n:0};return i&&(o.array.set(i.matrizes.array),c.n=i.n,this.descartarCopias(i)),this.copias.set(r,c),this.raiz.add(s),c}descartarCopias(e){this.raiz.remove(e.raiz);for(let t of e.malhas)t.dispose();e.raiz.clear()}seguir(){if(this.assando||this.descartada)return;let e=null;for(let t of this.lotes.values())t.fase!==`falta`||t.esperando===0&&!t.adiantada||(!e||t.esperando>e.esperando)&&(e=t);if(!e){for(let t of this.lotes.values())if(!(!t.refazer||t.substituto||t.esperando===0&&!t.adiantada)){e=t;break}}if(!e)return;let t=e,n=t.refazer;t.refazer=!1,n||(t.fase=`assando`),this.assando=!0;let{assar:r}=this.o;(r?r(t.aparencia).then(e=>({malha:e,usos:0,soltar:()=>{}})):vT(t.aparencia)).then(e=>{if(!this.descartada){if(n)return this.receberDeNovo(t,e);e.malha.partes.length===0?t.fase=`falhou`:this.receber(t,e),e.malha.provisoria&&this.tentarDeNovo(t)}},e=>{n||(t.fase=`falhou`),console.warn(`[mapa 3D] Não foi possível preparar o modelo do lote.`,e)}).finally(()=>{this.assando=!1,!this.descartada&&(this.o.aoMudar?.(),this.seguir())})}dispose(){if(!this.descartada){this.descartada=!0,this.relogioDaSeta&&clearTimeout(this.relogioDaSeta);for(let e of this.copias.values())this.descartarCopias(e);this.copias.clear();for(let e of this.lotes.values()){e.relogio&&clearTimeout(e.relogio);for(let t of e.substituto?[e,e.substituto]:[e]){for(let e of t.partes)for(let t of e.geometrias)t.dispose();t.assado&&_T(e.chave,t.assado)}}this.lotes.clear();for(let e of this.seta.geometrias)e.dispose();for(let e of[this.materiais,...this.comTextura.values()])e.normal.dispose(),e.fantasma.dispose();this.comTextura.clear(),this.raiz.removeFromParent(),this.raiz.clear(),pT--,pT<=0&&!mT&&(mT=setTimeout(()=>{mT=null,pT<=0&&gT()},cT))}}},wT=1.5,TT=8;function ET(e,t,n){let r=1/0,i=1/0,a=-1/0,o=-1/0;for(let s of e){let e=s.raioPx*wT+TT,c=Math.max(0,s.centroX-e),l=Math.max(0,s.centroY-e),u=Math.min(t,s.centroX+e),d=Math.min(n,s.centroY+e);u>c&&d>l&&(r=Math.min(r,c),i=Math.min(i,l),a=Math.max(a,u),o=Math.max(o,d))}return a>r&&o>i?{x:r,y:i,largura:a-r,altura:o-i}:null}var DT=128,OT=e=>e.largura*e.altura*e.densidade*e.densidade;function kT(e,t,n){let r=e=>Math.max(1,Math.ceil(e/DT))*DT,i=r(e.largura),a=r(e.altura),o=!!t&&t.largura>=e.largura&&t.altura>=e.altura;if(!n.parada){if(t&&o&&OT(t)<=9e5)return t;let e={largura:i,altura:a,densidade:1};return!t&&OT(e)<=9e5&&n.desdeATroca>=1500?e:null}let s=i*a*4<=6e5?2:1,c=!!t&&t.largura<=i+256&&t.altura<=a+256;return t&&o&&c&&t.densidade===s?t:i*a<=24e5?{largura:i,altura:a,densidade:s}:null}var AT=`
precision highp float;
in vec3 position;
uniform vec4 uQuadro; // centro e meia largura/altura, de −1 a 1
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(uQuadro.xy + position.xy * uQuadro.zw, 0.0, 1.0);
}
`,jT=`
precision highp float;
precision highp sampler2D;
in vec2 vUv;
uniform sampler2D uCor;
uniform sampler2D uProfundidade;
uniform vec2 uPasso;
out vec4 cor;
void main() {
  cor = texture(uCor, vUv);
  if (cor.a < 0.004) discard;
  float p = texture(uProfundidade, vUv).r;
  p = min(p, texture(uProfundidade, vUv + uPasso * vec2(1.0, 1.0)).r);
  p = min(p, texture(uProfundidade, vUv + uPasso * vec2(-1.0, 1.0)).r);
  p = min(p, texture(uProfundidade, vUv + uPasso * vec2(1.0, -1.0)).r);
  p = min(p, texture(uProfundidade, vUv + uPasso * vec2(-1.0, -1.0)).r);
  gl_FragDepth = p;
}
`,MT=class{alvo=null;tamanho=null;trocouEm=-1/0;cena=new It;camera=new nn;geometria=new on;material;recorte=new C;projecao=new C;projecaoInversa=new C;constructor(){this.geometria.setAttribute(`position`,new Xt(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),this.geometria.setIndex([0,1,2,2,1,3]),this.material=new O({name:`veiculosSuavizados`,glslVersion:Le,vertexShader:AT,fragmentShader:jT,uniforms:{uCor:{value:null},uProfundidade:{value:null},uPasso:{value:new Zt},uQuadro:{value:new Ye(0,0,1,1)}},transparent:!0,blending:5,blendSrc:201,blendDst:205,depthTest:!0,depthWrite:!0,depthFunc:3});let e=new ge(this.geometria,this.material);e.frustumCulled=!1,this.cena.add(e),this.cena.matrixWorldAutoUpdate=!1}compilar(e){return e.compileAsync(this.cena,this.camera)}descricao(){let e=this.tamanho;return e?`${e.largura*e.densidade}×${e.altura*e.densidade} (${e.densidade}x)`:`desligada`}preparar(e,t,n){let r=kT(e,this.alvo?this.tamanho:null,{parada:t,desdeATroca:n-this.trocouEm});return r?((r!==this.tamanho||!this.alvo)&&(this.trocouEm=n,this.criarImagem(r)),!0):!1}desenhar(e,t,n,r,i,a){let o=this.tamanho,{alvo:s}=this;if(!o||!s)return;let c=(r.x+r.largura/2)/i*2-1,l=1-(r.y+r.altura/2)/a*2,u=o.largura/i,d=o.altura/a;this.projecao.copy(n.projectionMatrix),this.projecaoInversa.copy(n.projectionMatrixInverse),this.recorte.set(1/u,0,0,-c/u,0,1/d,0,-l/d,0,0,1,0,0,0,0,1),n.projectionMatrix.premultiply(this.recorte),n.projectionMatrixInverse.copy(n.projectionMatrix).invert();try{e.setRenderTarget(s),e.setClearColor(0,0),e.clear(!0,!0,!1),e.render(t,n)}finally{n.projectionMatrix.copy(this.projecao),n.projectionMatrixInverse.copy(this.projecaoInversa),e.setRenderTarget(null)}let f=this.material.uniforms;f.uCor.value=s.texture,f.uProfundidade.value=s.depthTexture,f.uPasso.value.set(1/s.width,1/s.height),f.uQuadro.value.set(c,l,u,d),e.render(this.cena,this.camera)}criarImagem(e){this.tamanho=e;let t=e.largura*e.densidade,n=e.altura*e.densidade;if(this.alvo){this.alvo.setSize(t,n);return}let r=new se(t,n,wt);r.minFilter=A,r.magFilter=A,this.alvo=new y(t,n,{samples:4,depthTexture:r,stencilBuffer:!1,generateMipmaps:!1,minFilter:ct,magFilter:ct,colorSpace:M,internalFormat:`RGBA8`}),this.alvo.isXRRenderTarget=!0}soltarImagem(){this.alvo?.depthTexture?.dispose(),this.alvo?.dispose(),this.alvo=null,this.tamanho=null}dispose(){this.soltarImagem(),this.geometria.dispose(),this.material.dispose()}};if(typeof window<`u`&&typeof Worker<`u`)try{Sa.useWorkers(1)}catch{}var NT=`#db8a06`,PT=`#d6402b`,FT=new W(-.196,.819,.539).normalize(),IT=260,LT=new Set([`moto`]),RT={moto:ps.z},zT=14,BT=120,VT=2,HT=4e3,UT=2,WT=0,GT=1,KT=2,qT=160,JT=.25,YT=8,XT={entra:300,sai:240},ZT=.4;function QT(e){return`${e?.prefixo?.trim()??``}|${e?.atSap?.trim()??``}|${e?.placa?.trim()??``}`}var $T={zenite:`#6f97c9`,horizonte:`#e3e9ec`,chao:`#6b6a4c`};function eE(e=64){let t=new Uint8Array(e*e*4),n=(e-1)/2;for(let r=0;r<e;r++)for(let i=0;i<e;i++){let a=Math.min(1,Math.hypot((i-n)/n,(r-n)/n)),o=Math.max(0,Math.min(1,(a-.25)/.75)),s=(1-o*o*(3-2*o))**1.4;t[(r*e+i)*4+3]=Math.round(s*255)}return t}function tE(o){let s=null,c=null,l=!1,d=!1,f=!0,p=0,m=!1,h=null,_=Math.max(0,o.entradaMs??260),v=o.todosCompletos??!1,b=o.nivel??{completos:4,emissores:6},x=new It,S=new nn;S.matrixAutoUpdate=!1,S.matrixWorldAutoUpdate=!1;let T=!1,E=null,D=null,O=new u(`#e6eef3`,`#6a5f45`,1.15),k=new we(`#fff2dc`,2.5);k.position.copy(FT).multiplyScalar(100);for(let e of[O,k])e.layers.enableAll();x.add(O,k,k.target);let A=o.suavizarVeiculos?new MT:null,j=eE(64),N=new _e(j,64,64,Dt);N.magFilter=ct,N.minFilter=ct,N.needsUpdate=!0;let P=new g(.91,1,96).rotateX(-Math.PI/2),F=new g(.88,1.04,96).rotateX(-Math.PI/2),I=new $t(.91,96).rotateX(-Math.PI/2),ee=new Ie(1,1).rotateX(-Math.PI/2),te=new yt({color:`#000000`,transparent:!0,opacity:.22,depthWrite:!1,side:2}),ne=new yt({color:NT,transparent:!0,opacity:.95,depthWrite:!1,side:2}),ie=new yt({color:NT,transparent:!0,opacity:.12,depthWrite:!1,side:2}),L=new yt({color:PT,transparent:!0,opacity:.95,depthWrite:!1,side:2}),ae=e=>new yt({color:`#000000`,map:N,transparent:!0,opacity:e,depthWrite:!1}),oe=ae(.55),se=ae(.18);for(let e of[te,ne,ie,L])e.polygonOffset=!0,e.polygonOffsetFactor=-2,e.polygonOffsetUnits=-6,e.forceSinglePass=!0;for(let e of[oe,se])e.polygonOffset=!0,e.polygonOffsetFactor=-1,e.polygonOffsetUnits=-4;let ce=[N,P,F,I,ee,te,ne,ie,L,oe,se],le=new mw({sombra:ee,halo:F,anel:P,disco:I,matSombra:oe,matSombraFraca:se,matHalo:te,matAlerta:L,matSelecao:ne,matDisco:ie},FT),ue=new CT({...o.frota,comPlaca:()=>s!==null,aoMudar:()=>o.aoMudar?.()});x.add(le.raiz,ue.raiz),le.raiz.traverse(e=>e.layers.set(GT));let de=cw({direcaoSol:FT,corSol:`#fff2dc`,intensidadeSol:2.5,corCeu:`#e6eef3`,corChao:`#6a5f45`,intensidadeHemisferica:1.15,densidade:o.densidadePoeira??1});de.definirLigada(o.poeira??!0),x.add(de.objeto);let R=new At(GT);x.add(R.raiz);let fe=!1,pe=!1;de.objeto.traverse(e=>e.layers.set(KT));let me=new Set,z=new W,he=new W,B=new Map,ve=new Map,ye=null,be=-1/0,xe=[],Se=[],Ce=o.condutor??!0,Te=new Map;function Ee(e){if(!e.condutor)return;let t=e.qualidadeCondutor;if(!Te.has(t))try{Te.set(t,uC.condutor({qualidade:t}))}catch{}}function De(e){l||d||(l=!0,setTimeout(()=>o.aoFalhar(e),0))}function Oe(e){let t=e.d.tipo;e.comprimento=ft[t],e.largura=Ke[t],e.alturaVeiculo=Rt[t],ke(e)}function ke(e){let t=e.atual;e.altura=t?Math.max(e.alturaVeiculo,t.montagem.alturaCondutorM()):Ce&&gC.has(e.d.tipo)?Math.max(e.alturaVeiculo,Et):e.alturaVeiculo}function Ae(e){let t={d:e,comprimento:0,largura:0,alturaVeiculo:0,altura:0,comPose:!1,x:0,z:0,y:0,rotacaoY:0,escala:1,quadro:null,selecionado:!1,semAnel:!1,distanciaM:1/0,tamanhoPx:0,naTela:!1,pertoDaTela:!0,foraDoLote:!1,memoria:{},atual:null,proximo:null,temVaga:!1,semVagaDesde:null,aVista:!1};return Oe(t),t}function je(e){let t=Math.abs(e.quadro?.velocidadeMs??0)>ZT?`andando`:e.quadro?.ligado?`parada`:`desligada`;return{tipo:e.d.tipo,cor:e.d.cor,pose:t,condutor:Ce}}function Me(e,t){let{d:n}=e,r=xC(n.tipo,{cor:lw(n.tipo,n.cor),qualidade:t,identificacao:n.identificacao,condutor:!1,qualidadeCondutor:v?`media`:t,id:n.id,memoria:e.memoria,...v?{}:{reserva:!1}},v?{}:{reserva:null}),i=r.veiculo;r.definirEstado(n.estado),kl(i)&&i.definirSujeira(Ol);let a=new He;a.name=`veiculo-${n.id}`;let o=new He;a.add(o),o.add(i.raiz),a.visible=!1,x.add(a);let s=null;LT.has(n.tipo)&&(s=kl(i)?i.pontoPoeira:i.raiz.getObjectByName(`pontoPoeira`)??null,s||(s=new un,s.name=`pontoPoeiraPadrao`,s.position.set(0,0,RT[n.tipo]??-e.comprimento*.33),o.add(s)));let c=()=>({velocidadeMs:0,velocidadeFisicaMs:0,inclinacaoRad:0,estercoRad:0,dt:0,ligado:!1});return{montagem:r,modelo:i,grupo:a,giro:o,qualidade:t,cor:n.cor,estado:n.estado,identificacao:QT(n.identificacao),pontoPoeira:s,fase:`carregando`,pecasPorEnviar:[],texturas:[],descartado:!1,quadroMoto:c(),quadroCondutor:c()}}function V(e,t){let n=new ot().setFromObject(t.modelo.raiz);if(n.isEmpty())return;let r=n.getSize(new W);e.comprimento=t.modelo.comprimentoM>0?t.modelo.comprimentoM:Math.max(1,r.z),e.largura=Math.max(.5,r.x),e.alturaVeiculo=Math.max(.5,n.max.y)}function Ne(e){!Ce||!e.montagem.levaCondutor||(e.montagem.definirCondutor(!0),Ee(e.montagem))}async function Pe(e,t){if(!e.quadro||!gC.has(e.d.tipo))return;let n=new ww,{n:r,dt:i}=rT[je(e).pose];for(let a=0;a<r&&!t.descartado;a++){let r=t.modelo.continuaDaMemoria===!0&&e.atual!==null;if(Tt(t,e.quadro,e.escala>0?e.escala:1,1),t.quadroMoto.dt=r?0:i,t.quadroCondutor.dt=r?0:i,t.montagem.animar(t.quadroMoto,t.quadroCondutor),r)return;n.acabou&&await n.descansar()}}async function Fe(e,t){await t.montagem.arquivosProntos(),!t.descartado&&(V(e,t),Ne(t),await t.montagem.arquivosProntos(),!t.descartado&&(Le(t,e.d),await Pe(e,t),!t.descartado&&(t.fase=c?`compilar`:`pronto`,be=-1/0,o.aoMudar?.())))}function H(e){e.descartado||(e.descartado=!0,x.remove(e.grupo),e.montagem.dispose())}function Le(e,t){t.cor!==e.cor&&(e.montagem.definirCor(lw(t.tipo,t.cor)),e.cor=t.cor),t.estado!==e.estado&&(e.montagem.definirEstado(t.estado),e.estado=t.estado);let n=QT(t.identificacao);n!==e.identificacao&&(e.identificacao=n,e.montagem.definirIdentificacao?.(t.identificacao??{}))}function Re(e){if(o.versao)return o.versao(e.d.id);if(v)return`alta`;if(e.d.id===ye){let t=(e.proximo??e.atual)?.qualidade;return t&&t!==`alta`&&!bt(performance.now())?t:`alta`}if(o.suavizarVeiculos)return`media`;let t=(e.proximo??e.atual)?.qualidade,n=e.tamanhoPx>=(t===`alta`?XT.sai:XT.entra)?`alta`:`media`;return n===`alta`&&t&&t!==`alta`&&!bt(performance.now())?t:n}function ze(e){if(e.atual)return;let t=Me(e,`alta`);V(e,t),Ne(t),t.fase=`pronto`,e.atual=t,e.temVaga=!0,ke(e)}function Be(e){if(v||e-be<BT)return;be=e;let t=[],n=new Set,r=0;for(let[e,i]of B){if(i.proximo?.fase===`pronto`&&(i.atual&&H(i.atual),i.atual=i.proximo,i.proximo=null,ke(i)),i.proximo&&r++,i.temVaga&&n.add(e),!i.comPose)continue;let a=e===ye;t.push({id:e,tamanhoPx:i.tamanhoPx,naTela:i.naTela,prioridade:a?2:+!!i.selecionado})}let i=bw(t,n,b.completos),a=new Set(i);for(let[t,n]of B){if(n.temVaga=a.has(t),n.temVaga){n.semVagaDesde=null;continue}!n.atual&&!n.proximo||(n.semVagaDesde??=e,!(e-n.semVagaDesde<HT)&&(n.proximo&&H(n.proximo),n.atual&&H(n.atual),n.proximo=null,n.atual=null,Oe(n)))}let o=v||!c||bt(e);for(let e of i){if(r>=VT)break;let t=B.get(e);if(!t||!o&&e!==ye&&!t.atual&&!t.proximo)continue;let n=Re(t);if((t.proximo??t.atual)?.qualidade===n||(t.proximo&&H(t.proximo),t.proximo=null,t.atual?.qualidade===n))continue;let i=Me(t,n);t.proximo=i,Fe(t,i).catch(e=>{console.warn(`[mapa 3D] Modelo completo não ficou pronto; o veículo segue no lote.`,e)});break}}function Ve(e,t){de.removerEmissor(e),me.delete(e),t.atual&&H(t.atual),t.proximo&&H(t.proximo),B.delete(e),ve.delete(e)}function U(e){if(!s)throw Error(`camada sem mapa`);c=new xa({canvas:s.getCanvas(),context:e,antialias:!0}),c.debug.checkShaderErrors=!1,c.autoClear=!1,c.info.autoReset=!1,c.outputColorSpace=M,c.toneMapping=7,c.toneMappingExposure=1,c.setPixelRatio(1);let t=new Mn(c),n=new It,r=new Gt(50,32,16),i=new re({side:1,depthWrite:!1,uniforms:{zenite:{value:new w($T.zenite)},horizonte:{value:new w($T.horizonte).multiplyScalar(1.2)},chao:{value:new w($T.chao).multiplyScalar(.45)}},vertexShader:`varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 zenite; uniform vec3 horizonte; uniform vec3 chao; varying vec3 vDir; void main() { float y = vDir.y; vec3 c = y > 0.0 ? mix(horizonte, zenite, pow(y, 0.55)) : mix(horizonte, chao, pow(min(1.0, -y * 6.0), 0.6)); gl_FragColor = vec4(c, 1.0); }`});n.add(new ge(r,i));let a=new $t(2,24),o=new yt({color:new w(`#fff2dc`).multiplyScalar(40)}),l=new ge(a,o);l.position.copy(FT).multiplyScalar(45),l.lookAt(0,0,0),n.add(l),D=t.fromScene(n,.02).texture;for(let e of[r,i,a,o])e.dispose();t.dispose(),x.environment=D,x.environmentIntensity=.8}function Ue(e){let t=()=>{m=!0,d||o.aoMudar?.()};Promise.allSettled([e.compileAsync(x,S),A?.compilar(e)]).then(t,t)}function We(e){let t=new Set;return e.traverse(e=>{let n=e.material;if(n)for(let e of Array.isArray(n)?n:[n])for(let n of Object.values(e))n instanceof Bt&&n.image&&t.add(n)}),[...t]}let Ge=new WeakSet,qe=null,Je=new It,Xe=!1;function Ze(e,t){Xe||(Xe=!0,Je.add(O.clone(),k.clone())),Je.environment=x.environment,Je.environmentIntensity=x.environmentIntensity,qe||(qe=new y(1,1,{colorSpace:M,internalFormat:`RGBA8`,depthBuffer:!1}),qe.isXRRenderTarget=!0);let n=0,r=e.getRenderTarget();e.setRenderTarget(qe);try{for(;t.pecasPorEnviar.length>0&&n<4e4;){let r=t.pecasPorEnviar.pop(),i=r.geometry;n+=(i.index?i.index.count:i.getAttribute(`position`)?.count??0)/3;let a=r.parent,o=r.visible,s=r.frustumCulled;Je.add(r),r.visible=!0,r.frustumCulled=!1,e.render(Je,S),r.visible=o,r.frustumCulled=s,a?a.add(r):Je.remove(r)}}finally{e.setRenderTarget(r)}}function Qe(e){for(let t of B.values()){let n=t.proximo;if(n){if(n.fase===`compilar`){n.fase=`compilando`;let t=()=>{n.descartado||d||(n.texturas=We(n.grupo),n.fase=`texturas`,o.aoMudar?.())};e.compileAsync(n.grupo,S,x).then(t,t);return}if(!((n.fase===`texturas`||n.fase===`enviando`)&&n.qualidade===`alta`&&!bt(performance.now()))){if(n.fase===`texturas`){for(let t=0;t<UT;){let r=n.texturas.pop();if(!r)break;if(Ge.has(r))continue;e.initTexture(r),Ge.add(r);let i=r.image;t+=(i?.width??0)*(i?.height??0)>11e5?UT:1}n.texturas.length===0&&(n.pecasPorEnviar=[],n.grupo.traverse(e=>{e.isMesh&&n.pecasPorEnviar.push(e)}),n.fase=`enviando`),o.aoMudar?.();return}if(n.fase===`enviando`){Ze(e,n),n.pecasPorEnviar.length===0&&(n.fase=`pronto`,be=-1/0),o.aoMudar?.();return}}}}}let $e=new C,et=new C,tt=new C,nt=new C,rt=new C,it={lng:0,lat:0,wrap(){return this}};function at(e,n){let r=s,a=r?.terrain;if(!r||!a)return 0;it.lng=i(e),it.lat=t(n);let o=a.getElevationForLngLatZoom(it,r.transform.tileZoom);return Number.isFinite(o)?o:0}let st=new Ye,lt={x:0,y:0};function ut(e,t,n,r,i){return st.set(e,t,n,1).applyMatrix4(rt),st.w<=1e-6?!1:(lt.x=(st.x/st.w+1)/2*r,lt.y=(1-st.y/st.w)/2*i,!0)}function dt(e,t,n,r){let i=t.escala,a=t.altura*i;if(!ut(t.x,t.y,t.z,n,r))return!1;let o=lt.x,s=lt.y;if(!ut(t.x,t.y+a/2,t.z,n,r))return!1;let c=lt.x,l=lt.y,u=Math.sin(t.rotacaoY),d=Math.cos(t.rotacaoY),f=t.comprimento*i/2,p=t.largura*i/2,m=1/0;for(let e=0;e<4;e++){let i=e&1?-p:p,o=e&2?-f:f;ut(t.x+i*d+o*u,t.y+a,t.z-i*u+o*d,n,r)&&lt.y<m&&(m=lt.y)}if(!ut(t.x,t.y+a,t.z,n,r)||!Number.isFinite(m))return!1;let h=lt.x,g=Math.max(16,Math.abs(s-m)/2);if(ut(t.x+u*f,t.y+a/2,t.z+d*f,n,r)){let e=lt.x,i=lt.y;ut(t.x-u*f,t.y+a/2,t.z-d*f,n,r)&&(g=Math.max(g,Math.hypot(e-lt.x,i-lt.y)/2))}t.naTela=c>-g&&c<n+g&&l>-g&&l<r+g;let _=g+n*JT,v=g+r*JT;t.pertoDaTela=c>-_&&c<n+_&&l>-v&&l<r+v;let y=ve.get(e);return y?(y.baseX=o,y.baseY=s,y.topoX=h,y.topoY=m,y.raioPx=g,y.centroX=c,y.centroY=l):(y={id:e,baseX:o,baseY:s,topoX:h,topoY:m,raioPx:g,centroX:c,centroY:l},ve.set(e,y)),!0}function pt(e,t){rt.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse);let n=!1;for(let[r,i]of B){if(i.comPose&&dt(r,i,e,t)){i.naTela&&i.foraDoLote&&(n=!0);continue}i.naTela=!1,i.pertoDaTela=!1,ve.delete(r)}n&&o.aoMudar?.(),o.aoProjetar?.(ve)}function mt(){return s.transform}let ht=new C,gt=new C,_t=-1/0,vt=null;function bt(e){(!ht.equals(S.matrixWorldInverse)||!gt.equals(S.projectionMatrix))&&(ht.copy(S.matrixWorldInverse),gt.copy(S.projectionMatrix),_t=e);let t=e-_t>=qT;return!t&&A&&(vt&&clearTimeout(vt),vt=setTimeout(()=>{vt=null,d||o.aoMudar?.()},180)),t}function xt(e,t,n){let r=mt();A&&b.suavizar===!1&&A.soltarImagem();let i=A&&b.suavizar!==!1?ET(ve.values(),r.width,r.height):null,a=t/r.width,o=i&&{x:i.x*a,y:i.y*a,largura:i.largura*a,altura:i.altura*a},s=performance.now(),c=bt(s);if(!A||!o||!A.preparar(o,c,s)){S.layers.enableAll(),e.render(x,S);return}S.layers.set(GT),e.render(x,S),x.matrixWorldAutoUpdate=!1;try{S.layers.set(WT),A.desenhar(e,x,S,o,t,n),S.layers.set(KT),e.render(x,S)}finally{x.matrixWorldAutoUpdate=!0,S.layers.enableAll()}}let St={id:o.id,type:`custom`,renderingMode:`3d`,onAdd(e,t){s=e,(typeof WebGL2RenderingContext>`u`||!(t instanceof WebGL2RenderingContext))&&De(`Este navegador não oferece WebGL2, que o 3D precisa.`)},render(t,n,r){if(l||d||!s)return;let i=performance.now();try{if(c||U(t),!c)return;if(!E){f&&(f=!1,Ue(c),c.resetState(),o.aoPrimeiroQuadro?.());return}if(!r?.projectionMatrix)throw Error(`MapLibre sem projectionMatrix na camada custom`);$e.fromArray(r.projectionMatrix),et.fromArray(n),tt.fromArray(e(E));let a=s.transform.elevation??0;a&&tt.multiply(nt.makeTranslation(0,-a,0)),S.projectionMatrix.copy($e),S.projectionMatrixInverse.copy($e).invert(),S.matrixWorldInverse.copy($e).invert().multiply(et).multiply(tt),S.matrixWorld.copy(S.matrixWorldInverse).invert(),T=!0;let l=mt();pt(l.width,l.height);let u=s.transform.point,d=512*2**s.getZoom();if(R.atualizar({x:u.x/d,y:u.y/d,zoom:s.getZoom(),origem:E,comRelevo:!!s.terrain,alcance:b.arvores??{perto:0,longe:0},mostrar:fe})&&o.aoMudar?.(),!fe&&!pe&&R.temArvores()){pe=!0,R.raiz.visible=!0;let e=()=>{fe=!0,pe=!1,o.aoMudar?.()};c.compileAsync(R.raiz,S,x).then(e,e),R.raiz.visible=!1}c.resetState(),f&&Ue(c),ue.naPlaca()&&ue.passoDaPlaca(c,S,x),m&&(h??=performance.now(),Qe(c),de.prepararDesenho(S,t.drawingBufferWidth,t.drawingBufferHeight),c.resetState(),c.setViewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),c.info.reset(),xt(c,t.drawingBufferWidth,t.drawingBufferHeight)),c.resetState(),p=performance.now()-i,f&&(f=!1,o.aoPrimeiroQuadro?.())}catch(e){De(e instanceof Error?e.message:String(e))}},onRemove(){Ct()}};function Ct(){if(!d){d=!0;for(let[e,t]of[...B])Ve(e,t);for(let e of Te.values())e.dispose();Te.clear(),ue.dispose(),le.dispose(),de.dispose(),R.dispose(),A?.dispose(),qe?.dispose(),vt&&clearTimeout(vt);for(let e of ce)e.dispose();D?.dispose(),c?.dispose(),c=null,s=null}}function wt(e){return _===0||v||h===null?1:1-.7*(1-Math.min(1,Math.max(0,(e-h)/_)))**3}function Tt(e,t,n,r){let i=Number.isFinite(t.velocidadeMs)?t.velocidadeMs:0,a=i/r;Object.assign(e.quadroMoto,t),e.quadroMoto.velocidadeMs=i/n,e.quadroMoto.velocidadeFisicaMs=a,Object.assign(e.quadroCondutor,t),e.quadroCondutor.velocidadeMs=a,e.quadroCondutor.velocidadeFisicaMs=a}function Ot(){let e=[];for(let[t,n]of B)if(!(!n.comPose||!LT.has(n.d.tipo))){if(v){e.push([t,1]);continue}n.escala>zT||T&&!n.naTela||Math.abs(n.quadro?.velocidadeMs??0)<ZT&&!me.has(t)||e.push([t,n.tamanhoPx*(me.has(t)?1.3:1)])}return e.sort((e,t)=>t[1]-e[1]),new Set(e.slice(0,v?e.length:b.emissores).map(([e])=>e))}function kt(e){let t=Number.isFinite(e.ritmo)&&e.ritmo>0?e.ritmo:1,n=Math.max(0,e.dt)*t;de.avancar(n);let r=Ot();for(let e of me)r.has(e)||de.removerEmissor(e);me=r;for(let e of r){let r=B.get(e);if(!r)continue;let i=r.aVista?r.atual:null,a=r.rotacaoY;if(i?.pontoPoeira)i.grupo.updateMatrixWorld(!0),i.pontoPoeira.getWorldPosition(z);else{let e=(RT[r.d.tipo]??-r.comprimento*.33)*r.escala;z.set(r.x+Math.sin(a)*e,r.y,r.z+Math.cos(a)*e)}de.emitir(e,{x:z.x,z:z.z,y:r.y,frenteX:Math.sin(a),frenteZ:Math.cos(a),velocidadeMs:(Number.isFinite(r.quadro?.velocidadeMs)?r.quadro?.velocidadeMs??0:0)/t,escala:r.escala,orcamento:OC[v||i?.qualidade===`alta`?`alta`:`media`],dt:n,ativo:r.d.estado!==`semSinal`})}}return{camada:St,cena:x,sincronizar(e){if(d)return;let t=new Set;for(let n of e){t.add(n.id);let e=B.get(n.id);e&&e.d.tipo!==n.tipo&&(Ve(n.id,e),e=void 0),e?(e.d=n,e.atual&&Le(e.atual,n),e.proximo&&e.proximo.fase!==`carregando`&&Le(e.proximo,n)):(e=Ae(n),B.set(n.id,e)),v&&ze(e)}for(let[e,n]of[...B])t.has(e)||Ve(e,n);if(!v)for(let t of eT(e,Ce).slice(0,YT))ue.preparar(t)},definirPoses(e,o){if(d)return;let c=performance.now(),l=wt(c),u=o&&Number.isFinite(o.ritmo)&&o.ritmo>0?o.ritmo:1;for(let e of B.values())e.comPose=!1;T&&he.setFromMatrixPosition(S.matrixWorld);let f=s?.transform?.height??800;for(let o of e){let e=B.get(o.id);if(!e)continue;(!E||Math.abs(o.x-E.x)/E.s>5e4||Math.abs(o.y-E.y)/E.s>5e4)&&(E=a(i(o.x),t(o.y)),de.limpar());let{X:s,Z:c}=r(o.x,o.y,E);e.comPose=!0,e.x=s,e.z=c,e.y=at(o.x,o.y),e.rotacaoY=n(o.rumoRad),e.escala=(o.escala>0?o.escala:1)*l,e.quadro=o.quadro,e.selecionado=o.selecionado,e.semAnel=o.semAnel??!1,e.distanciaM=T?he.distanceTo(z.set(s,e.y,c)):1/0,e.tamanhoPx=T?yw(e.comprimento,e.escala,e.distanciaM,f):0}Be(c),xe.length=0,Se.length=0;let p=null;for(let e of B.values()){let t=e.atual;if(!e.comPose||!e.quadro){e.aVista=!1,t&&(t.grupo.visible=!1);continue}let n=je(e);e.aVista=!!t&&(e.temVaga||!ue.pronta(n)),t&&(t.grupo.visible=e.aVista),t&&e.aVista?(t.grupo.position.set(e.x,e.y,e.z),t.grupo.scale.setScalar(e.escala),t.giro.rotation.y=e.rotacaoY,kl(t.modelo)&&t.modelo.definirDistanciaCamera(Number.isFinite(e.distanciaM)?e.distanciaM/e.escala:1e3),Tt(t,e.quadro,e.escala,u),t.montagem.animar(t.quadroMoto,t.quadroCondutor),ue.pronta(n)||ue.preparar(n)):T&&!e.pertoDaTela?e.foraDoLote=!0:(e.foraDoLote=!1,xe.push({aparencia:n,fantasma:e.d.estado===`semSinal`,x:e.x,z:e.z,y:e.y,rotacaoY:e.rotacaoY,inclinacaoRad:e.quadro.inclinacaoRad,escala:e.escala})),Se.push({x:e.x,z:e.z,y:e.y,rotacaoY:e.rotacaoY,escala:e.escala,comprimento:e.comprimento,largura:e.largura,fraca:e.d.estado===`semSinal`,alerta:e.d.estado===`alerta`,selecionado:e.selecionado&&!e.semAnel}),e.selecionado&&(p={x:e.x,y:e.y+e.altura*e.escala/2,z:e.z,raio:Math.max(e.altura,e.comprimento*.5)*e.escala*.75})}ue.desenhar(xe,b.triangulosDoLote??7e5),le.desenhar(Se),de.definirFoco(p),o&&kt(o)},comprimentoM(e){return B.get(e)?.comprimento},alturaM(e){return B.get(e)?.altura},definirFocoDetalhe(e){e!==ye&&(ye=e,be=-1/0)},definirNivel(e){b=e,be=-1/0},definirFloresta(e){R.definirDados(e),o.aoMudar?.()},definirArvores(e){R.definirLigada(e),o.aoMudar?.()},preparando(){if(l||d)return!1;if(ue.naPlaca())return!0;for(let e of B.values())if(e.proximo&&e.proximo.fase!==`carregando`)return!0;return!1},ocupada(){if(l||d)return!1;if(!m||ue.trabalhando())return!0;for(let e of B.values())if(e.proximo)return!0;return!1},animando(e){return l||d?!1:f||h!==null&&e-h<_+32?!0:this.animacaoPerto()},animacaoPerto(){if(l||d)return!1;if(de.vivas()>0)return!0;for(let e of B.values()){let t=e.aVista?e.atual:null;if(t&&(Math.abs(e.quadro?.velocidadeMs??0)>.05||kl(t.modelo)&&t.modelo.animando()||t.montagem.condutorAnimando()))return!0}return!1},projecoes(){return ve},definirPoeira(e){de.definirLigada(e)},definirDensidadePoeira(e){de.definirDensidade(e)},definirCondutor(e){if(!(d||e===Ce)){Ce=e;for(let t of B.values()){for(let n of[t.atual,t.proximo])!n||n.fase===`carregando`||!n.montagem.levaCondutor||(n.montagem.definirCondutor(e),Ee(n.montagem));ke(t)}}},montagem(e){return B.get(e)?.atual?.montagem},renderMs(){return p},diagnostico(){let e=c?.info.render,t={alta:0,media:0},n=0,r=0,i=0;for(let e of B.values())e.proximo&&r++,e.aVista?n++:e.comPose&&i++,e.atual?.montagem.condutor&&t[e.atual.montagem.qualidadeCondutor===`alta`?`alta`:`media`]++;return{particulas:de.vivas(),arvores:R.arvores(),chamadas:e?.calls??0,triangulos:e?.triangles??0,programas:c?.info.programs?.length??0,texturas:c?.info.memory.textures??0,geometrias:c?.info.memory.geometries??0,condutores:t,completos:n,preparando:r,noLote:i,comandosDoLote:ue.comandos(),detalheDoLote:ue.nivelAtual(),suavizacao:A?.descricao()??`do mapa`,etapasDoLote:ue.etapas(),aparenciasFaltando:ue.pendentes()}},poeira:de,destruir:Ct}}function nE(e,t){return e===`alerta`?PT:t?NT:null}export{$T as CEU,PT as COR_ANEL_ALERTA,NT as COR_ANEL_SELECAO,FT as DIRECAO_SOL,IT as ENTRADA_MS,XT as PX_ALTA,LT as TIPOS_COM_POEIRA,RT as Z_CONTATO_TRASEIRO_M,yT as adiantarAparencias,eT as aparenciasProvaveis,QT as chaveIdentificacao,nE as corDoAnel,lw as corParaModelo,tE as criarCamadaVeiculos,eE as dadosSombraContato};